"use strict";

const { initializeApp } = require("firebase-admin/app");
const { getDatabase } = require("firebase-admin/database");
const { HttpsError, onCall } = require("firebase-functions/v2/https");

initializeApp();

const REFERRAL_BONUS = 18;

function normalizeContact(value, kind) {
  const text = String(value || "").trim().toLowerCase();
  return kind === "phone" ? text.replace(/\D/g, "") : text;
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
