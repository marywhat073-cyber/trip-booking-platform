# Deployment and release checklist

## Firebase rules and Cloud Functions

The configured Firebase project is `trip-boooking-b0cd2` (from `.firebaserc`). Deploy the rules and function source from the repository root:

```powershell
npm.cmd install --global firebase-tools
firebase.cmd login
firebase.cmd use trip-boooking-b0cd2
firebase.cmd functions:secrets:set ADMIN_ALLOWED_EMAIL --project trip-boooking-b0cd2
firebase.cmd functions:secrets:set ADMIN_SECOND_FACTOR_PIN --project trip-boooking-b0cd2
firebase.cmd deploy --only database,storage,functions --project trip-boooking-b0cd2
```

Enter the authorized staff email and second-factor PIN only at the CLI prompts. Do not put either value in source files or command arguments. The deployment requires Cloud Functions/Secret Manager to be enabled and a Firebase plan that supports deployed Functions.

To publish Realtime Database rules only, run `firebase.cmd deploy --only database --project trip-boooking-b0cd2` from the repository root. To publish both database and storage rules, use `firebase.cmd deploy --only database,storage --project trip-boooking-b0cd2`. In the Firebase Console, the equivalent rules steps are **Realtime Database → Rules** (contents of `database.rules.json`) and **Storage → Rules** (contents of `storage.rules`), then **Publish**. Deploy Cloud Functions from the CLI; changing console rules does not deploy `functions/index.js`.

Admin account removal no longer needs a Cloud Function: the client writes a staff-authenticated `deletedAccounts/{uid}` tombstone and removes that account's Realtime Database records; eligible Storage objects are deleted directly. The Firebase Authentication user is not deleted by the app and must be removed manually in **Firebase Console → Authentication → Users** (available on Spark). Deploy the updated RTDB policy with `firebase.cmd deploy --only database --project trip-boooking-b0cd2` before using this flow. The tombstone blocks future account reads/writes; the rules permit only an active staff session to create it.

The current `firebase.json` does not configure Hosting. `npm.cmd run sync:web` prepares `www/`; it does not publish the website. Publish that directory using the hosting provider or deployment workflow configured for the live site.

Staff Realtime Database and callable-function access now requires the same unexpired `staffSessionExpiresAt` claim and `adminSessions/{uid}` expiry. Storage Rules cannot query Realtime Database, so Storage authorization still depends on the time-limited ID-token claim; an already-issued token can retain that claim until token refresh or claim expiry.

**Remaining data-integrity limitation:** user sync currently writes whole authenticated-user records, including account/order fields, and transaction requests. The current Realtime Database owner rules therefore still allow a user to write their own balance/order/transaction data. Making those fields staff-only would break booking, account sync, and request submission. A server-authoritative financial/order-write migration is required before those fields can safely be made owner-read-only. Do not treat client-side balance or order state as tamper-proof.

## Web and Android build

For each release, increment the package version without creating a Git tag, then sync and build:

```powershell
npm.cmd version patch --no-git-tag-version
npm.cmd run sync:web
npm.cmd run android:debug
```

The Android version name follows `package.json`; the default version code is derived from its major/minor/patch components. For CI or an exceptional version-code override, set `ANDROID_VERSION_CODE` and optionally `ANDROID_VERSION_NAME`. `android:debug` copies the generated APK to `tripbook.apk`, `tripbook.app`, `www/tripbook.apk`, and `www/tripbook.app`.

`npm.cmd run sync:web` also generates `app-version.json` from `package.json` and copies it into `www/`. The web app checks the configured public GitHub repository’s releases-list endpoint; an empty release list is treated as “no update” without requesting `/releases/latest`, which returns HTTP 404 when no release exists. The release must include an APK asset named exactly `tripbook.apk` for in-app Android installation. The Android installer verifies that the download URL belongs to this repository; Android still asks the user to confirm installation, and may require allowing installs from this source. Updates can only install over an existing app when the package ID, release signing certificate, and increasing version code match.

To publish an Android update, build with the production release key, create a GitHub Release tagged `v<package version>`, and attach the release-signed APK as `tripbook.apk`. Do not use a debug APK as an update for production-signed installations. The app updater was added in version 1.1.2; installations older than 1.1.2 need one manual update before they can show the in-app prompt.

Web and PWA updates still require the hosting provider to publish the current `www/` bundle. “Update now” reloads the website with a cache-busting version query; it cannot deploy files to the host. The repository has no GitHub Actions workflow or Firebase Hosting configuration that publishes the site automatically.

### iPhone and iPad installation

The website is available in Safari and other iOS browsers; an Android APK is not an iOS installer. On iPhone or iPad, open `https://tripbookingapp.com/` in Safari, tap **Share**, choose **Add to Home Screen**, then tap **Add**. The Home Screen web app uses the website and updates when the hosted site is refreshed/reloaded. Native iOS packaging is a separate release: it requires a Mac with Xcode, an iOS Capacitor project, Apple signing, and distribution through TestFlight or the App Store. This Windows project currently builds Android only; no native iOS/Xcode app is included.

## Release signing

Create and safeguard a release keystore outside source control. For example, from the repository root in PowerShell:

```powershell
New-Item -ItemType Directory -Force android\release
keytool -genkeypair -v -keystore android\release\tripbooking-upload.jks -alias tripbooking-upload -keyalg RSA -keysize 4096 -validity 10000
```

Keep the keystore and its backup private. Create the ignored local file `android/signing.properties` with:

```properties
storeFile=release/tripbooking-upload.jks
storePassword=REPLACE_LOCALLY
keyAlias=tripbooking-upload
keyPassword=REPLACE_LOCALLY
```

`signing.properties` and keystore files are git-ignored. For CI, provide the existing `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, and `ANDROID_KEY_PASSWORD` variables from the CI secret store instead of committing a properties file. Then build and publish:

```powershell
npm.cmd run sync:web
npm.cmd run android:release
```

Release builds fail if signing is not configured. Existing Android installations can be updated only when the package ID and signing certificate match and the new `versionCode` is higher. A debug-signed APK will not update an installation signed with the production release key; never replace or lose the production keystore.

## Pre-release verification

1. In a desktop and mobile browser, sign in with test accounts; check profile/header layout, booking eligibility and order progression, deposit/withdraw submission, bonus cooldown, notifications, logout cleanup, and the Home three-tap reload.
2. With a staff test account, verify second-factor login, balance increase/decrease, Save All, order reset/held-order confirmation, transaction approval, and immediate UI updates.
3. Check Firebase Console data after sync and test an intentional offline interval followed by reconnect/reload. Confirm no stale balance/order snapshot replaces a newer edit.
4. Install the **release-signed** APK on a test Android device. Exercise download/install permission, fresh install, in-place update with the same signing key, sign-in, booking, support, logout, and reconnect behavior.
5. Before deployment, run `npm.cmd run sync:web`, JavaScript syntax checks, `git diff --check`, and confirm no keystore or signing secret is staged.
