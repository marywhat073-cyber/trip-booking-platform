if (!window.firebase || !window.TB_FIREBASE_CONFIG) {
 throw new Error("Firebase SDK or configuration is unavailable.");
}

if (!window.firebase.apps.length) {
 window.firebase.initializeApp(window.TB_FIREBASE_CONFIG);
}

window.TB_FIREBASE_AUTH = window.firebase.auth();
window.TB_FIREBASE_DB = window.firebase.database();
window.TB_PLATFORM_STATE_READY = new Promise((resolve) => {
 window.TB_RESOLVE_PLATFORM_STATE = resolve;
});
