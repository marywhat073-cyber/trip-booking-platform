"use strict";

const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getDatabase } = require("firebase-admin/database");
const { getStorage } = require("firebase-admin/storage");
const { HttpsError, onCall } = require("firebase-functions/v2/https");

const firebaseApp = initializeApp();

const REFERRAL_BONUS = 18;
const DEFAULT_STORAGE_BUCKET = "trip-boooking-b0cd2.firebasestorage.app";

function getAccountStorageBucket() {
  let runtimeConfig = {};
  if (process.env.FIREBASE_CONFIG) {
    try {
      runtimeConfig = JSON.parse(process.env.FIREBASE_CONFIG);
    } catch (error) {
      throw new Error(`FIREBASE_CONFIG is not valid JSON: ${error.message || error}`);
    }
  }
  const bucketName = String(
    process.env.FIREBASE_STORAGE_BUCKET ||
    runtimeConfig.storageBucket ||
    firebaseApp.options.storageBucket ||
    DEFAULT_STORAGE_BUCKET
  ).trim();
  if (!bucketName) throw new Error("No Firebase Storage bucket is configured.");
  return getStorage(firebaseApp).bucket(bucketName);
}

function normalizeContact(value, kind) {
  const text = String(value || "").trim().toLowerCase();
  return kind === "phone" ? text.replace(/\D/g, "") : text;
}

function throwAccountDeletionError(stage, error) {
  const causeCode = String(error?.code || error?.errorInfo?.code || "unknown");
  const causeMessage = String(error?.message || error?.errorInfo?.message || error || "Unknown error").slice(0, 500);
  console.error(`Account deletion failed during ${stage}:`, causeCode, causeMessage);
  throw new HttpsError(
    "internal",
    `Account deletion failed during ${stage}: ${causeMessage}`,
    { stage, causeCode, causeMessage }
  );
}

async function applyReferralToAccount(uid, field, event) {
  const accountRef = getDatabase().ref(`users/${uid}/account`);
  const result = await accountRef.transaction((account) => {
    if (!account || typeof account !== "object") return;

    if (field === "referralRewards") {
      const rewards = account.referralRewards && typeof account.referralRewards === "object"
        ? account.referralRewards
        : {};
      if (rewards[event.inviteeUid]) return;
      return {
        ...account,
        balance: Number(((Number(account.balance) || 0) + REFERRAL_BONUS).toFixed(2)),
        referralRewards: {
          ...rewards,
          [event.inviteeUid]: { amount: REFERRAL_BONUS, createdAt: event.createdAt }
        }
      };
    }

    if (account.referralBonusApplied === true) return;
    return {
      ...account,
      balance: Number(((Number(account.balance) || 0) + REFERRAL_BONUS).toFixed(2)),
      referralBonusApplied: true,
      referredByUid: event.inviterUid,
      referredByCode: event.code
    };
  }, undefined, false);

  const account = result.snapshot.val();
  if (field === "referralRewards") {
    return Boolean(account?.referralRewards?.[event.inviteeUid]);
  }
  return account?.referralBonusApplied === true;
}

async function appendReferralHistory(uid, eventId, text, createdAt) {
  const historyRef = getDatabase().ref(`users/${uid}/activity/history`);
  await historyRef.transaction((history) => {
    const list = Array.isArray(history) ? history : [];
    if (list.some((item) => item && item.id === eventId)) return;
    return [{ id: eventId, ts: new Date(createdAt).toISOString(), text }, ...list].slice(0, 500);
  }, undefined, false);
}

exports.applyReferralBonus = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in before redeeming an invite code.");
  }

  const inviteeUid = request.auth.uid;
  const code = String(request.data?.inviteCode || "").trim().toUpperCase();
  if (!/^TP-\d{4,12}$/.test(code)) {
    throw new HttpsError("invalid-argument", "The invite code is not valid.");
  }

  const db = getDatabase();
  const [reservationSnapshot, inviteeSnapshot] = await Promise.all([
    db.ref(`tb_public_code_reservations/inviteCodes/${code}`).get(),
    db.ref(`users/${inviteeUid}`).get()
  ]);
  const reservation = reservationSnapshot.val();
  const invitee = inviteeSnapshot.val();
  const inviterUid = String(reservation?.uid || "");
  const inviterSnapshot = inviterUid ? await db.ref(`users/${inviterUid}/profile`).get() : null;
  const inviterProfile = inviterSnapshot?.val();
  const inviteeProfile = invitee?.profile;

  if (!inviterUid || !inviterProfile || !inviteeProfile || !invitee?.account) {
    throw new HttpsError("not-found", "The invite code or account could not be found.");
  }
  if (inviterUid === inviteeUid) {
    throw new HttpsError("failed-precondition", "You cannot use your own invite code.");
  }
  const currentCode = String(inviterProfile.inviteCode || "").trim().toUpperCase();
  const legacyCodes = Array.isArray(inviterProfile.legacyInviteCodes)
    ? inviterProfile.legacyInviteCodes.map((item) => String(item).trim().toUpperCase())
    : [];
  if (currentCode !== code && !legacyCodes.includes(code)) {
    throw new HttpsError("failed-precondition", "The invite code is no longer active.");
  }
  if (
    normalizeContact(inviterProfile.email, "email") &&
    normalizeContact(inviterProfile.email, "email") === normalizeContact(inviteeProfile.email, "email")
  ) {
    throw new HttpsError("failed-precondition", "You cannot refer the same account.");
  }
  if (
    normalizeContact(inviterProfile.phone, "phone") &&
    normalizeContact(inviterProfile.phone, "phone") === normalizeContact(inviteeProfile.phone, "phone")
  ) {
    throw new HttpsError("failed-precondition", "You cannot refer the same account.");
  }

  const redemptionRef = db.ref(`referralRedemptions/${inviteeUid}`);
  const createdAt = Date.now();
  const redemption = await redemptionRef.transaction((existing) => {
    if (existing) return;
    return { inviterUid, code, createdAt };
  }, undefined, false);
  const redemptionData = redemption.snapshot.val();
  if (!redemptionData || redemptionData.inviterUid !== inviterUid || redemptionData.code !== code) {
    throw new HttpsError("already-exists", "This account has already used an invite code.");
  }

  const event = { inviteeUid, inviterUid, code, createdAt: redemptionData.createdAt || createdAt };
  await applyReferralToAccount(inviterUid, "referralRewards", event);
  await applyReferralToAccount(inviteeUid, "referralBonusApplied", event);
  await appendReferralHistory(inviterUid, `REFERRAL-${inviteeUid}`, "Referral bonus received: $18.00.", event.createdAt);
  await appendReferralHistory(inviteeUid, `REFERRAL-${inviteeUid}`, "Referral signup bonus: $18.00.", event.createdAt);

  const profileRef = db.ref(`users/${inviteeUid}/profile`);
  await profileRef.update({ referredBy: code });
  return { credited: true, amount: REFERRAL_BONUS };
});

exports.adminGetAccountCreationDates = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in before viewing account metadata.");
  }
  if (request.auth.token.staff !== true) {
    throw new HttpsError("permission-denied", "Staff access is required.");
  }

  const uids = Array.isArray(request.data?.uids)
    ? [...new Set(request.data.uids.map((uid) => String(uid || "").trim()))]
    : [];
  if (uids.length > 1000 || uids.some((uid) => !/^[A-Za-z0-9_-]{1,128}$/.test(uid))) {
    throw new HttpsError("invalid-argument", "The account list is invalid.");
  }

  const createdAtByUid = {};
  const auth = getAuth();
  for (let offset = 0; offset < uids.length; offset += 100) {
    const batch = await auth.getUsers(uids.slice(offset, offset + 100).map((uid) => ({ uid })));
    batch.users.forEach((user) => {
      const createdAt = Date.parse(user.metadata.creationTime);
      if (Number.isFinite(createdAt)) createdAtByUid[user.uid] = createdAt;
    });
  }
  return { createdAtByUid };
});

async function performAdminDeleteUserAccount(request) {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in before deleting an account.");
  }
  if (request.auth.token.staff !== true) {
    throw new HttpsError("permission-denied", "Staff access is required.");
  }

  const uid = String(request.data?.uid || "").trim();
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) {
    throw new HttpsError("invalid-argument", "A valid account ID is required.");
  }
  if (uid === request.auth.uid) {
    throw new HttpsError("failed-precondition", "Staff cannot delete their own account.");
  }

  let db;
  try {
    db = getDatabase();
  } catch (error) {
    throwAccountDeletionError("initializing Realtime Database", error);
  }
  try {
    await db.ref(`deletedAccounts/${uid}`).set({
      deletedAt: Date.now(),
      deletedBy: request.auth.uid
    });
  } catch (error) {
    throwAccountDeletionError("blocking account access", error);
  }

  let userSnapshot;
  let platformUserSnapshot;
  let allUsersSnapshot;
  let legacySnapshot;
  let platformSnapshot;
  let redemptionsSnapshot;
  let reservationSnapshot;
  try {
    [
      userSnapshot,
      platformUserSnapshot,
      allUsersSnapshot,
      legacySnapshot,
      platformSnapshot,
      redemptionsSnapshot,
      reservationSnapshot
    ] = await Promise.all([
      db.ref(`users/${uid}`).get(),
      db.ref(`platform/users/${uid}`).get(),
      db.ref("users").get(),
      db.ref("tb_platform_state_v3").get(),
      db.ref("platform/public").get(),
      db.ref("referralRedemptions").get(),
      db.ref("tb_public_code_reservations").get()
    ]);
  } catch (error) {
    throwAccountDeletionError("loading account records", error);
  }
  const userRecord = userSnapshot.val() || {};
  const platformUserRecord = platformUserSnapshot.val() || {};
  const profile = {
    ...(platformUserRecord.profile || platformUserRecord),
    ...(userRecord.profile || userRecord)
  };
  const userId = String(profile.id || `USR-${uid.toUpperCase()}`);
  const accountId = String(profile.accountId || "");
  const internalIds = new Set([userId, uid, `USR-${uid.toUpperCase()}`]);
  const codes = new Set([
    profile.accountId,
    profile.inviteCode,
    ...(Array.isArray(profile.legacyInviteCodes) ? profile.legacyInviteCodes : [])
  ].map((code) => String(code || "").trim().toUpperCase()).filter(Boolean));
  let storageDeleted = false;
  let storageError = null;
  try {
    const bucket = getAccountStorageBucket();
    if (!bucket.name) {
      throw new Error("The configured Firebase Storage bucket has no name.");
    }
    await bucket.deleteFiles({ prefix: `users/${uid}/`, force: true, ignoreNotFound: true });
    storageDeleted = true;
  } catch (error) {
    storageError = error;
    console.error(
      "Account deletion failed during deleting uploaded files:",
      error?.code || "unknown",
      String(error?.message || error).slice(0, 500)
    );
  }

  const updates = {
    [`users/${uid}`]: null,
    [`platform/users/${uid}`]: null,
    [`presence/${uid}`]: null,
    [`conversations/${uid}`]: null,
    [`transactions/${uid}`]: null
  };
  Object.entries(reservationSnapshot.val() || {}).forEach(([namespace, entries]) => {
    if (!/^[A-Za-z0-9_-]+$/.test(namespace)) return;
    Object.entries(entries || {}).forEach(([code, reservation]) => {
      if (/^[A-Za-z0-9_-]+$/.test(code) && reservation?.uid === uid) {
        updates[`tb_public_code_reservations/${namespace}/${code}`] = null;
      }
    });
  });

  const redemptions = redemptionsSnapshot.val() || {};
  Object.entries(redemptions).forEach(([inviteeUid, redemption]) => {
    if (inviteeUid === uid || redemption?.inviterUid === uid) {
      updates[`referralRedemptions/${inviteeUid}`] = null;
    }
  });

  Object.entries(allUsersSnapshot.val() || {}).forEach(([otherUid, record]) => {
    if (otherUid === uid) return;
    const account = record?.account || {};
    const rewards = account.referralRewards;
    if (rewards && typeof rewards === "object") {
      if (Array.isArray(rewards)) {
        const filtered = rewards.filter((reward) => reward?.inviteeFirebaseUid !== uid);
        if (filtered.length !== rewards.length) {
          updates[`users/${otherUid}/account/referralRewards`] = filtered;
        }
      } else if (Object.prototype.hasOwnProperty.call(rewards, uid)) {
        const filtered = { ...rewards };
        delete filtered[uid];
        updates[`users/${otherUid}/account/referralRewards`] = filtered;
      }
    }
    if (account.referredByUid === uid) {
      updates[`users/${otherUid}/account/referredByUid`] = null;
      updates[`users/${otherUid}/account/referredByCode`] = null;
    }
    if (codes.has(String(record?.profile?.referredBy || "").toUpperCase())) {
      updates[`users/${otherUid}/profile/referredBy`] = null;
    }
  });

  function removeReferences(state) {
    if (!state || typeof state !== "object") return state;
    const next = { ...state };
    const belongsToDeletedAccount = (item) =>
      item?.firebaseUid === uid ||
      internalIds.has(String(item?.userId || "")) ||
      Boolean(accountId && item?.accountId === accountId);
    if (Array.isArray(next.users)) {
      next.users = next.users.filter((item) =>
        item?.firebaseUid !== uid &&
        !internalIds.has(String(item?.id || "")) &&
        !(accountId && item?.accountId === accountId)
      );
    }
    ["txRequests", "luckyOrderEvents"].forEach((key) => {
      if (Array.isArray(next[key])) next[key] = next[key].filter((item) => !belongsToDeletedAccount(item));
    });
    ["messages", "typing", "csReadState"].forEach((key) => {
      if (!next[key] || typeof next[key] !== "object" || Array.isArray(next[key])) return;
      next[key] = { ...next[key] };
      internalIds.forEach((id) => delete next[key][id]);
    });
    return next;
  }

  const legacyState = legacySnapshot.val();
  if (legacyState) updates.tb_platform_state_v3 = removeReferences(legacyState);
  const publicState = platformSnapshot.val();
  if (publicState) updates["platform/public"] = removeReferences(publicState);

  let databaseDeleted = false;
  let databaseError = null;
  try {
    // Commit database cleanup before deleting Auth so failures leave a retryable account.
    await db.ref().update(updates);
    databaseDeleted = true;
  } catch (error) {
    databaseError = error;
    console.error(
      "Account deletion failed during removing Realtime Database records:",
      error?.code || "unknown",
      String(error?.message || error).slice(0, 500)
    );
  }

  if (!storageDeleted || !databaseDeleted) {
    const errors = [];
    if (storageError) errors.push({
      stage: "deleting uploaded files",
      code: String(storageError.code || "unknown"),
      message: String(storageError.message || storageError).slice(0, 500)
    });
    if (databaseError) errors.push({
      stage: "removing Realtime Database records",
      code: String(databaseError.code || "unknown"),
      message: String(databaseError.message || databaseError).slice(0, 500)
    });
    return {
      deleted: false,
      database: databaseDeleted,
      storage: storageDeleted,
      authentication: false,
      errors
    };
  }

  let authenticationDeleted = false;
  try {
    await getAuth().deleteUser(uid);
    authenticationDeleted = true;
  } catch (error) {
    if (error.code === "auth/user-not-found") {
      authenticationDeleted = true;
    } else {
      console.error(
        "Account deletion failed during deleting the Firebase Authentication user:",
        error?.code || "unknown",
        String(error?.message || error).slice(0, 500)
      );
      return {
        deleted: false,
        database: true,
        storage: true,
        authentication: false,
        errors: [{
          stage: "deleting the Firebase Authentication user",
          code: String(error.code || "unknown"),
          message: String(error.message || error).slice(0, 500)
        }]
      };
    }
  }

  return {
    deleted: authenticationDeleted,
    database: true,
    storage: true,
    authentication: authenticationDeleted,
    errors: []
  };
}

exports.adminDeleteUserAccount = onCall({ timeoutSeconds: 300 }, async (request) => {
  try {
    return await performAdminDeleteUserAccount(request);
  } catch (error) {
    if (error instanceof HttpsError) throw error;
    throwAccountDeletionError("processing account deletion", error);
  }
});
