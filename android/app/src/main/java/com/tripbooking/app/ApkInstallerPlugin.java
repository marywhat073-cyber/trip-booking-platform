package com.tripbooking.app;

import android.app.DownloadManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "ApkInstaller")
public class ApkInstallerPlugin extends Plugin {

    private static final String APK_URL = "https://tripbookingapp.com/tripbook.apk";
    private static final String APK_MIME = "application/vnd.android.package-archive";
    private static final String PREFERENCES_NAME = "trip_booking_apk_download";
    private static final String PENDING_DOWNLOAD_ID = "pending_download_id";

    private final Handler downloadHandler = new Handler(Looper.getMainLooper());
    private Runnable downloadPoll;

    @com.getcapacitor.PluginMethod
    public void downloadAndInstall(PluginCall call) {
        String apkUrl = call.getString("url");
        if (apkUrl == null || apkUrl.trim().isEmpty()) apkUrl = APK_URL;
        if (!isSupportedApkUrl(apkUrl)) {
            call.reject("The Android installer URL is invalid or untrusted.");
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            && !getContext().getPackageManager().canRequestPackageInstalls()) {
            Intent settingsIntent = new Intent(
                Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                Uri.parse("package:" + getContext().getPackageName())
            );
            startActivityForResult(call, settingsIntent, "onInstallPermissionResult");
            return;
        }
        enqueueOrResumeDownload(call, apkUrl);
    }

    @ActivityCallback
    private void onInstallPermissionResult(PluginCall call, ActivityResult result) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            && !getContext().getPackageManager().canRequestPackageInstalls()) {
            call.reject("Allow Trip Booking to install downloaded apps, then try again.");
            return;
        }
        String apkUrl = call.getString("url");
        if (apkUrl == null || apkUrl.trim().isEmpty()) apkUrl = APK_URL;
        if (!isSupportedApkUrl(apkUrl)) {
            call.reject("The Android installer URL is invalid or untrusted.");
            return;
        }
        enqueueOrResumeDownload(call, apkUrl);
    }

    private void enqueueOrResumeDownload(PluginCall call, String apkUrl) {
        DownloadManager manager = getDownloadManager();
        if (manager == null) {
            call.reject("Android download service is unavailable.");
            return;
        }

        long existingId = getPendingDownloadId();
        if (existingId > 0) {
            int status = getDownloadStatus(manager, existingId);
            if (status == DownloadManager.STATUS_PENDING
                || status == DownloadManager.STATUS_RUNNING
                || status == DownloadManager.STATUS_PAUSED) {
                monitorDownload(existingId);
                resolveStatus(call, "already_downloading");
                return;
            }
            if (status == DownloadManager.STATUS_SUCCESSFUL) {
                monitorDownload(existingId);
                resolveStatus(call, "download_ready");
                return;
            }
            manager.remove(existingId);
            clearPendingDownloadId();
        }

        try {
            DownloadManager.Request request = new DownloadManager.Request(Uri.parse(apkUrl))
                .setTitle("Trip Booking")
                .setDescription("Downloading the Android installer")
                .setMimeType(APK_MIME)
                .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                .setAllowedOverMetered(true)
                .setAllowedOverRoaming(false)
                .setDestinationInExternalFilesDir(
                    getContext(),
                    Environment.DIRECTORY_DOWNLOADS,
                    "tripbook-" + System.currentTimeMillis() + ".apk"
                );
            long downloadId = manager.enqueue(request);
            savePendingDownloadId(downloadId);
            monitorDownload(downloadId);
            resolveStatus(call, "download_started");
        } catch (RuntimeException error) {
            call.reject("Could not start the Android installer download.", error);
        }
    }

    private boolean isSupportedApkUrl(String value) {
        Uri uri = Uri.parse(value.trim());
        if (!"https".equalsIgnoreCase(uri.getScheme())
            || uri.getUserInfo() != null
            || (uri.getPort() != -1 && uri.getPort() != 443)
            || uri.getQuery() != null
            || uri.getFragment() != null) {
            return false;
        }
        String host = uri.getHost();
        String path = uri.getPath();
        if ("tripbookingapp.com".equalsIgnoreCase(host)) {
            return "/tripbook.apk".equals(path);
        }
        return "github.com".equalsIgnoreCase(host)
            && path != null
            && path.matches("^/marywhat073-cyber/trip-booking-platform/releases/download/[^/]+/tripbook\\.apk$");
    }

    private void monitorDownload(long downloadId) {
        if (downloadPoll != null) downloadHandler.removeCallbacks(downloadPoll);
        downloadPoll = new Runnable() {
            @Override
            public void run() {
                if (getPendingDownloadId() != downloadId) return;
                DownloadManager manager = getDownloadManager();
                if (manager == null) {
                    failDownload(downloadId, "Android download service is unavailable.");
                    return;
                }

                int status = getDownloadStatus(manager, downloadId);
                if (status == DownloadManager.STATUS_PENDING
                    || status == DownloadManager.STATUS_RUNNING
                    || status == DownloadManager.STATUS_PAUSED) {
                    downloadHandler.postDelayed(this, 1000);
                    return;
                }
                if (status == DownloadManager.STATUS_SUCCESSFUL) {
                    if (getActivity() == null || !getActivity().hasWindowFocus()) {
                        downloadHandler.postDelayed(this, 1500);
                        return;
                    }
                    openInstaller(manager, downloadId);
                    return;
                }
                failDownload(downloadId, "The Android installer could not be downloaded.");
            }
        };
        downloadHandler.post(downloadPoll);
    }

    private void openInstaller(DownloadManager manager, long downloadId) {
        Uri apkUri = manager.getUriForDownloadedFile(downloadId);
        if (apkUri == null || getActivity() == null) {
            failDownload(downloadId, "The downloaded installer could not be opened.");
            return;
        }

        Intent installIntent = new Intent(Intent.ACTION_VIEW);
        installIntent.setDataAndType(apkUri, APK_MIME);
        installIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        clearPendingDownloadId();
        try {
            getActivity().startActivity(installIntent);
        } catch (ActivityNotFoundException | SecurityException error) {
            savePendingDownloadId(downloadId);
            failDownload(downloadId, "Android could not open the package installer.");
        }
    }

    private void failDownload(long downloadId, String message) {
        if (getPendingDownloadId() == downloadId) clearPendingDownloadId();
        JSObject result = new JSObject();
        result.put("message", message);
        notifyListeners("apkDownloadFailed", result);
    }

    private DownloadManager getDownloadManager() {
        return (DownloadManager) getContext().getSystemService(Context.DOWNLOAD_SERVICE);
    }

    private int getDownloadStatus(DownloadManager manager, long downloadId) {
        try (Cursor cursor = manager.query(new DownloadManager.Query().setFilterById(downloadId))) {
            if (cursor != null && cursor.moveToFirst()) {
                return cursor.getInt(cursor.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS));
            }
        } catch (RuntimeException error) {
            android.util.Log.e("ApkInstaller", "Could not read APK download status.", error);
        }
        return -1;
    }

    private long getPendingDownloadId() {
        return getPreferences().getLong(PENDING_DOWNLOAD_ID, -1);
    }

    private void savePendingDownloadId(long downloadId) {
        getPreferences().edit().putLong(PENDING_DOWNLOAD_ID, downloadId).apply();
    }

    private void clearPendingDownloadId() {
        getPreferences().edit().remove(PENDING_DOWNLOAD_ID).apply();
    }

    private SharedPreferences getPreferences() {
        return getContext().getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
    }

    private void resolveStatus(PluginCall call, String status) {
        JSObject result = new JSObject();
        result.put("status", status);
        call.resolve(result);
    }

    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        long pendingId = getPendingDownloadId();
        if (pendingId > 0) monitorDownload(pendingId);
    }
}
