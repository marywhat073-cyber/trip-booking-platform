if (!window.firebase || !window.TB_FIREBASE_CONFIG) {
 throw new Error("Firebase SDK or configuration is unavailable.");
}

if (!window.firebase.apps.length) {
 window.firebase.initializeApp(window.TB_FIREBASE_CONFIG);
}

window.TB_FIREBASE_AUTH = window.firebase.auth();
window.TB_FIREBASE_AUTH_PERSISTENCE_READY = window.TB_FIREBASE_AUTH.setPersistence("local");
window.TB_FIREBASE_AUTH_PERSISTENCE_READY.catch((error) => {
 console.error("Firebase Auth local persistence setup failed:", error?.code || error, error?.message || "");
});
window.TB_FIREBASE_DB = window.firebase.database();
window.TB_FIREBASE_STORAGE = window.firebase.storage();
window.TB_FIREBASE_FUNCTIONS = window.firebase.functions();
window.TB_PLATFORM_STATE_READY = new Promise((resolve) => {
 window.TB_RESOLVE_PLATFORM_STATE = resolve;
});
