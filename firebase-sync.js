(function () {
 "use strict";

 const db = window.TB_FIREBASE_DB;
 const statePath = "tb_platform_state_v3";
 let preparedUid = "";
 let preparedStaff = false;
 let syncingRemote = false;
 let writeTimer = null;
 let writeQueue = Promise.resolve();
 let lastWrites = new Map();
 let subscriptions = [];
 let initialStateResolved = false;
 let notificationBaseline = false;

 function setStatus(status) {
  window.TB_FIREBASE_SYNC_STATUS = status;
 }

 function clean(value) {
  return JSON.parse(JSON.stringify(value));
 }

 function asArray(value) {
  if (Array.isArray(value)) return value;
  return value && typeof value === "object"
   ? Object.keys(value).sort((a, b) => Number(a) - Number(b)).map((key) => value[key])
   : [];
 }

 function safeObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
 }

 function toUserRecord(record, uid, fallbackRecord = null) {
  const user = {};
  const sections = ["profile", "account", "orders", "verification", "activity", "metadata"];
  [fallbackRecord, record].forEach((value) => {
   const source = safeObject(value);
   if (sections.some((section) => Object.prototype.hasOwnProperty.call(source, section))) {
    sections.forEach((section) => Object.assign(user, safeObject(source[section])));
   } else {
    Object.assign(user, source);
   }
  });
  user.firebaseUid = uid;
  user.id = user.id || `USR-${String(uid).toUpperCase()}`;
  return user;
 }

 const USER_FIELDS = {
  profile: [
   "id", "firebaseUid", "name", "phone", "phoneRegion", "phoneCountryCode", "email", "accountId", "inviteCode",
   "legacyInviteCodes", "referredBy", "avatarDataUrl", "avatarStoragePath", "boundBank", "online",
   "banned", "suspended", "suspendReason", "publicCodesReserved"
  ],
  account: [
   "balance", "negativeAmount", "profitBox", "cycleProfit", "demoRewardCredits",
   "demoMarketPoints", "vipBonusCreditedMilestones", "referralBonusApplied",
   "referralRewards", "referredByUid", "referredByCode"
  ],
  orders: [
   "completedOrders", "isPlacingOrder", "catchRules", "demoMarketBets",
   "bookingCycle", "lastCompletedOrder", "orderDraft"
  ],
  verification: [
   "verificationStatus", "verificationDocuments", "verificationUpdatedAt",
   "verified", "verificationNote"
  ],
  activity: [
   "history", "depositHistory", "withdrawHistory", "profitHistory",
   "bookingProfitHistory", "txHistory", "demoRewardHistory"
  ]
 };

 function splitUser(user) {
  const rest = { ...user };
  const result = {};
  Object.keys(USER_FIELDS).forEach((group) => {
   result[group] = {};
   USER_FIELDS[group].forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(rest, key)) {
     result[group][key] = rest[key];
     delete rest[key];
    }
   });
  });
  result.metadata = rest;
  return clean(result);
 }

 function platformSnapshot() {
  const value = { ...appState };
  [
   "users", "messages", "txRequests", "luckyOrderEvents", "typing",
   "currentUserId", "publicCodeMigrationVersion"
  ].forEach((key) => delete value[key]);
  return clean(value);
 }

 function transactionsFor(user) {
  return (Array.isArray(appState.txRequests) ? appState.txRequests : [])
   .filter((item) => item && (item.firebaseUid === user.firebaseUid || item.userId === user.id))
   .reduce((map, item) => {
    const id = String(item.id || "");
    if (id) map[id] = item;
    return map;
   }, {});
 }

 function applyUserRecord(uid, record, fallbackRecord = null) {
  const next = toUserRecord(record || {}, uid, fallbackRecord);
  const existingIndex = appState.users.findIndex((item) => item.firebaseUid === uid || item.id === next.id);
  if (existingIndex >= 0) appState.users[existingIndex] = next;
  else appState.users.push(next);
  return next;
 }

 function notifyNewMessages(uid, before, after, staffView) {
  if (!notificationBaseline || typeof window.notifyPlatformEvent !== "function") return;
  const oldKeys = new Set((Array.isArray(before) ? before : []).map((item) =>
   String(item.id || `${item.sender}|${item.time}|${item.text}`)
  ));
  const user = appState.users.find((item) => item.firebaseUid === uid);
  (Array.isArray(after) ? after : []).forEach((message) => {
   const key = String(message.id || `${message.sender}|${message.time}|${message.text}`);
   if (oldKeys.has(key)) return;
   if (staffView && message.sender === "user") {
    window.notifyPlatformEvent({
     id: `staff-message:${key}`,
     title: "New Customer Service message",
     message: `${user?.name || "User"}: ${String(message.text || "Sent an attachment").slice(0, 100)}`,
     sound: "message",
     onClick: () => {
      activeAdminCsUserId = user?.id || "";
      showPage("adminPage");
      switchAdminTab("cs");
      renderAdminCsAll();
     }
    });
   } else if (!staffView && uid === preparedUid && message.sender === "admin") {
    window.notifyPlatformEvent({
     id: `user-cs:${key}`,
     title: "Customer Service replied",
     message: String(message.text || "New support reply").slice(0, 120),
     sound: "message",
     onClick: () => showPage("supportPage")
    });
   }
  });
 }

 function applyConversation(uid, value, staffView) {
  const user = appState.users.find((item) => item.firebaseUid === uid);
  if (!user) return;
  const before = appState.messages[user.id] || [];
  const after = Array.isArray(value) ? value : [];
  appState.messages[user.id] = after;
  notifyNewMessages(uid, before, after, staffView);
 }

 function applyTransactions(uid, value) {
  const user = appState.users.find((item) => item.firebaseUid === uid);
  if (!user) return;
  const incoming = Object.values(safeObject(value)).map((item) => ({
   ...item,
   firebaseUid: uid,
   userId: user.id
  }));
  const others = (Array.isArray(appState.txRequests) ? appState.txRequests : [])
   .filter((item) => item.firebaseUid !== uid && item.userId !== user.id);
  appState.txRequests = [...others, ...incoming];
 }

 function applyPlatform(value) {
  const incoming = safeObject(value);
  appState = { ...appState, ...incoming };
 }

 function detachListeners() {
  subscriptions.forEach(({ ref, event, callback }) => ref.off(event, callback));
  subscriptions = [];
 }

 function watch(ref, callback) {
  ref.on("value", callback);
  subscriptions.push({ ref, event: "value", callback });
 }

 function persistLocalState() {
  try {
   if (typeof removePlaintextPasswordsFromUsers === "function") {
    removePlaintextPasswordsFromUsers(appState.users);
   }
   localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(appState));
  } catch (error) {
   console.error("Could not cache the current account state:", error);
  }
 }

 function applyRemoteUpdate(update) {
  syncingRemote = true;
  try {
   update();
   persistLocalState();
   if (typeof window.syncAllUI === "function") window.syncAllUI();
  } finally {
   syncingRemote = false;
  }
 }

 async function migrateLegacyState() {
  if (!preparedStaff) return;
  const markerRef = db.ref("platform/migrations/scopedUsersV1");
  const marker = await markerRef.once("value");
  if (marker.exists()) return;

  const legacySnapshot = await db.ref(statePath).once("value");
  const legacy = legacySnapshot.val();
  if (!legacy || !Array.isArray(legacy.users)) {
   await markerRef.set(Date.now());
   return;
  }

  if (typeof window.removePlaintextPasswordsFromUsers === "function") {
   window.removePlaintextPasswordsFromUsers(legacy.users);
  }
  const usersById = new Map();
  const updates = {};
  legacy.users.forEach((user) => {
   if (!user || !user.firebaseUid) return;
   usersById.set(user.id, user.firebaseUid);
   const record = splitUser(user);
   updates[`users/${user.firebaseUid}/profile`] = record.profile;
   updates[`users/${user.firebaseUid}/account`] = record.account;
   updates[`users/${user.firebaseUid}/orders`] = record.orders;
   updates[`users/${user.firebaseUid}/verification`] = record.verification;
   updates[`users/${user.firebaseUid}/activity`] = record.activity;
   updates[`users/${user.firebaseUid}/metadata`] = record.metadata;
  });
  Object.entries(safeObject(legacy.messages)).forEach(([internalId, messages]) => {
   const uid = usersById.get(internalId);
   if (uid) updates[`conversations/${uid}`] = messages;
  });
  const groupedTransactions = {};
  asArray(legacy.txRequests).forEach((request) => {
   const uid = request?.firebaseUid || usersById.get(request?.userId);
   if (!uid) return;
   groupedTransactions[uid] = groupedTransactions[uid] || {};
   const id = String(request.id || `TX-${Date.now()}-${Object.keys(groupedTransactions[uid]).length}`);
   groupedTransactions[uid][id] = request;
  });
  Object.entries(groupedTransactions).forEach(([uid, requests]) => {
   updates[`transactions/${uid}`] = requests;
  });
  const groupedLuckyEvents = {};
  asArray(legacy.luckyOrderEvents).forEach((event) => {
   const uid = event?.firebaseUid || usersById.get(event?.userId);
   if (!uid) return;
   groupedLuckyEvents[uid] = groupedLuckyEvents[uid] || [];
   groupedLuckyEvents[uid].push(event);
  });
  Object.entries(groupedLuckyEvents).forEach(([uid, events]) => {
   updates[`users/${uid}/orders/luckyOrderEvents`] = events;
  });
  const platform = { ...legacy };
  ["users", "messages", "txRequests", "luckyOrderEvents", "typing"].forEach((key) => delete platform[key]);
  updates["platform/public"] = platform;
  if (Object.keys(updates).length) await db.ref().update(updates);
  await db.ref(statePath).remove();
  await markerRef.set(Date.now());
 }

 async function loadStaffData() {
  await migrateLegacyState();
  const [usersSnapshot, conversationsSnapshot, transactionsSnapshot, platformSnapshotValue, platformUsersSnapshot] = await Promise.all([
   db.ref("users").once("value"),
   db.ref("conversations").once("value"),
   db.ref("transactions").once("value"),
   db.ref("platform/public").once("value"),
   db.ref("platform/users").once("value")
  ]);
  const platformUsers = safeObject(platformUsersSnapshot.val());
  const rawUsers = safeObject(usersSnapshot.val());
  const userUids = Array.from(new Set([...Object.keys(platformUsers), ...Object.keys(rawUsers)]));
  appState.users = userUids.map((uid) => toUserRecord(rawUsers[uid], uid, platformUsers[uid]));
  appState.messages = {};
  appState.txRequests = [];
  appState.luckyOrderEvents = [];
  const conversations = safeObject(conversationsSnapshot.val());
  const transactions = safeObject(transactionsSnapshot.val());
  userUids.forEach((uid) => {
   const user = appState.users.find((item) => item.firebaseUid === uid);
   if (!user) return;
   appState.messages[user.id] = asArray(conversations[uid]);
   appState.txRequests.push(...Object.values(safeObject(transactions[uid])).map((item) => ({
    ...item, firebaseUid: uid, userId: user.id
   })));
   const lucky = rawUsers[uid]?.orders?.luckyOrderEvents;
   if (Array.isArray(lucky)) appState.luckyOrderEvents.push(...lucky);
  });
  applyPlatform(platformSnapshotValue.val());
 }

 async function loadOwnData(firebaseUser) {
  const uid = firebaseUser.uid;
  const email = String(firebaseUser.email || "").toLowerCase();
  const localUsers = Array.isArray(appState.users) ? appState.users : [];
  const localUser = localUsers.find((item) =>
   item.firebaseUid === uid || (email && String(item.email || "").toLowerCase() === email)
  );
  const [recordSnapshot, conversationSnapshot, transactionSnapshot, platformSnapshotValue, platformUserSnapshot] = await Promise.all([
   db.ref(`users/${uid}`).once("value"),
   db.ref(`conversations/${uid}`).once("value"),
   db.ref(`transactions/${uid}`).once("value"),
   db.ref("platform/public").once("value"),
   db.ref(`platform/users/${uid}`).once("value")
  ]);
  const record = recordSnapshot.val();
  const platformRecord = platformUserSnapshot.val();
  appState.users = [];
  if (record || platformRecord) {
   applyUserRecord(uid, record || {}, platformRecord);
  } else if (localUser) {
   localUser.firebaseUid = uid;
   appState.users = [localUser];
  }
  const user = appState.users[0];
  appState.messages = user ? { [user.id]: asArray(conversationSnapshot.val()) } : {};
  appState.txRequests = user
   ? Object.values(safeObject(transactionSnapshot.val())).map((item) => ({
      ...item, firebaseUid: uid, userId: user.id
     }))
   : [];
  appState.luckyOrderEvents = asArray(user?.luckyOrderEvents);
  applyPlatform(platformSnapshotValue.val());
 }

 function connectListeners(firebaseUser) {
  detachListeners();
  if (!db || !firebaseUser) return;
  const uid = firebaseUser.uid;
  if (preparedStaff) {
   watch(db.ref("users"), (snapshot) => applyRemoteUpdate(() => {
    const records = safeObject(snapshot.val());
    appState.users = Object.entries(records).map(([key, value]) => toUserRecord(value, key));
    appState.luckyOrderEvents = Object.values(records).flatMap((record) =>
     Array.isArray(record?.orders?.luckyOrderEvents) ? record.orders.luckyOrderEvents : []
    );
   }));
   watch(db.ref("conversations"), (snapshot) => applyRemoteUpdate(() => {
    const previous = appState.messages || {};
    const incoming = safeObject(snapshot.val());
    const next = {};
    Object.entries(incoming).forEach(([ownerUid, messages]) => {
     const owner = appState.users.find((item) => item.firebaseUid === ownerUid);
     if (!owner) return;
     next[owner.id] = Array.isArray(messages) ? messages : [];
     notifyNewMessages(ownerUid, previous[owner.id], next[owner.id], true);
    });
    appState.messages = next;
   }));
   watch(db.ref("transactions"), (snapshot) => applyRemoteUpdate(() => {
    const previous = new Map((appState.txRequests || []).map((item) => [item.id, item]));
    const incoming = safeObject(snapshot.val());
    appState.txRequests = Object.entries(incoming).flatMap(([ownerUid, entries]) => {
     const owner = appState.users.find((item) => item.firebaseUid === ownerUid);
     return owner ? Object.values(safeObject(entries)).map((item) => ({
      ...item, firebaseUid: ownerUid, userId: owner.id
     })) : [];
    });
    appState.txRequests.forEach((item) => {
     const old = previous.get(item.id);
     if (old?.status !== "approved" && item.status === "approved" && typeof window.notifyPlatformEvent === "function") {
      window.notifyPlatformEvent({
       id: `user-approval:${item.id}`,
       title: item.type === "deposit" ? "Deposit approved" : "Withdrawal approved",
       message: `${formatMoney(item.approvedAmount || item.amount)} has been approved.`,
       sound: "approved"
      });
     }
    });
   }));
  } else {
   watch(db.ref(`users/${uid}`), (snapshot) => applyRemoteUpdate(() => {
    const record = snapshot.val();
    if (!record) return;
    const previous = appState.users.find((item) => item.firebaseUid === uid);
    const next = toUserRecord(record, uid);
    appState.users = [next];
    appState.messages = { [next.id]: appState.messages[next.id] || [] };
    if (previous?.id !== next.id) appState.messages = { [next.id]: [] };
   }));
   watch(db.ref(`conversations/${uid}`), (snapshot) => applyRemoteUpdate(() => {
    const user = appState.users.find((item) => item.firebaseUid === uid);
    if (user) {
     const before = appState.messages[user.id] || [];
     const after = asArray(snapshot.val());
     appState.messages[user.id] = after;
     notifyNewMessages(uid, before, after, false);
    }
   }));
   watch(db.ref(`transactions/${uid}`), (snapshot) => applyRemoteUpdate(() => {
    applyTransactions(uid, snapshot.val());
   }));
  }
  watch(db.ref("platform/public"), (snapshot) => applyRemoteUpdate(() => applyPlatform(snapshot.val())));
 }

 async function prepareUser(firebaseUser) {
  if (!db || !firebaseUser) return null;
  const token = await firebaseUser.getIdTokenResult();
  preparedUid = firebaseUser.uid;
  preparedStaff = token.claims.staff === true;
  setStatus("connecting");
  if (preparedStaff) await loadStaffData();
  else await loadOwnData(firebaseUser);
  const user = appState.users.find((item) => item.firebaseUid === firebaseUser.uid);
  if (user) user.firebaseUid = firebaseUser.uid;
  persistLocalState();
  setStatus("connected");
  notificationBaseline = false;
  return user || null;
 }

 function connect(firebaseUser) {
  connectListeners(firebaseUser);
  if (!preparedStaff) {
   db.ref(`users/${firebaseUser.uid}/profile/online`).onDisconnect().set(false)
    .catch((error) => console.error("Could not register online presence cleanup:", error));
  }
  setTimeout(() => { notificationBaseline = true; }, 1200);
 }

 function disconnect() {
  detachListeners();
  preparedUid = "";
  preparedStaff = false;
  notificationBaseline = false;
 }

 async function persistSnapshot() {
  if (!db || !preparedUid || !window.TB_FIREBASE_AUTH?.currentUser || syncingRemote) return;
  const authUser = window.TB_FIREBASE_AUTH.currentUser;
  if (authUser.uid !== preparedUid) return;

  const updates = {};
  const snapshots = new Map();
  const users = preparedStaff
   ? (Array.isArray(appState.users) ? appState.users : [])
   : (Array.isArray(appState.users) ? appState.users.filter((item) => item.firebaseUid === preparedUid) : []);
  users.forEach((user) => {
   const uid = String(user.firebaseUid || "");
   if (!uid || (!preparedStaff && uid !== preparedUid)) return;
   const record = splitUser(user);
   const changedSnapshot = JSON.stringify({
    record,
    transactions: transactionsFor(user),
    conversation: appState.messages?.[user.id] || [],
    luckyOrderEvents: (appState.luckyOrderEvents || []).filter((item) => item.userId === user.id)
   });
   if (lastWrites.get(uid) === changedSnapshot) return;
   snapshots.set(uid, changedSnapshot);
   updates[`users/${uid}/profile`] = record.profile;
   updates[`users/${uid}/account`] = record.account;
   updates[`users/${uid}/orders`] = {
    ...record.orders,
    luckyOrderEvents: (appState.luckyOrderEvents || []).filter((item) => item.userId === user.id)
   };
   updates[`users/${uid}/verification`] = record.verification;
   updates[`users/${uid}/activity`] = record.activity;
   updates[`users/${uid}/metadata`] = record.metadata;
   updates[`conversations/${uid}`] = appState.messages?.[user.id] || [];
   updates[`transactions/${uid}`] = transactionsFor(user);
  });
  if (preparedStaff) updates["platform/public"] = platformSnapshot();
  if (!Object.keys(updates).length) return;

  await db.ref().update(updates);
  snapshots.forEach((value, uid) => lastWrites.set(uid, value));
  setStatus("connected");
 }

 function queueWrite() {
  if (!preparedUid || syncingRemote || !window.TB_FIREBASE_AUTH?.currentUser) return;
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
   writeQueue = writeQueue
    .catch(() => {})
    .then(persistSnapshot)
    .catch((error) => {
     setStatus("error");
     console.error("Scoped Firebase save failed:", error);
    });
  }, 400);
 }

 function installSaveHook() {
  const original = window.saveState;
  if (typeof original !== "function" || original.__tbScopedFirebaseHooked) return;
  const wrapped = function (...args) {
   const result = original.apply(this, args);
   queueWrite();
   return result;
  };
  wrapped.__tbScopedFirebaseHooked = true;
  window.saveState = wrapped;
 }

 window.TB_PREPARE_SCOPED_USER = prepareUser;
 window.TB_CONNECT_SCOPED_USER = connect;
 window.TB_DISCONNECT_SCOPED_USER = disconnect;
 window.TB_SCOPED_FIREBASE_READY = Boolean(db);

 installSaveHook();
 document.addEventListener("DOMContentLoaded", () => {
  setStatus(db ? "waiting" : "local");
  if (typeof window.TB_RESOLVE_PLATFORM_STATE === "function" && !initialStateResolved) {
   initialStateResolved = true;
   window.TB_RESOLVE_PLATFORM_STATE();
  }
 });
})();
