"use strict";

const { initializeApp, applicationDefault } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

const email = String(process.argv[2] || "").trim().toLowerCase();
if (!email) {
  console.error("Usage: npm run set-staff-claim -- user@example.com");
  process.exitCode = 1;
} else {
  initializeApp({ credential: applicationDefault() });
  getAuth().getUserByEmail(email)
    .then(async (user) => {
      await getAuth().setCustomUserClaims(user.uid, { ...(user.customClaims || {}), staff: true });
      console.log(`Staff access enabled for ${email}. Ask the user to sign out and sign in again.`);
    })
    .catch((error) => {
      console.error("Could not enable staff access:", error.message);
      process.exitCode = 1;
    });
}
