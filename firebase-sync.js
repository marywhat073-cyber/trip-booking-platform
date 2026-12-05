(function () {
 "use strict";

 const db = window.TB_FIREBASE_DB;
 const statePath = "tb_platform_state_v3";
 const fxStatePath = "platform/fx";
 const FX_STATE_KEYS = [
  "liveRate", "fxMinBand", "fxMaxBand", "fxTicks",
  "fxDropHoldUntil", "fxDropHoldRate", "fxManualOverride", "fxMode",
  "fxTrendStartRate", "fxTrendTargetRate", "fxTrendStartedAt", "fxTrendEndsAt",
  "fxSpikeReturnRate"
 ];
 let preparedUid = "";
 let preparedStaff = false;
 let preparedBanned = false;
 let syncingRemote = false;
 let writeTimer = null;
 let writeRetryAttempt = 0;
 let lastWrites = new Map();
 let subscriptions = [];
 let activePresenceRef = null;
 let presenceOperationGeneration = 0;
 let latestPresence = {};
 const deletedUids = new Set();
 let initialStateResolved = false;
 let notificationBaseline = false;
 let optionalFxReadFailed = false;
 let fxWriteBlocked = false;
 let lastFxSnapshot = "";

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

 function conversationArray(value) {
  const messages = asArray(value);
  return typeof window.normalizeChatMessages === "function"
   ? window.normalizeChatMessages(messages)
   : messages;
 }

 function safeObject(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
 }

 async function readOptionalFxSnapshot() {
  try {
   return await db.ref(fxStatePath).once("value");
  } catch (error) {
   optionalFxReadFailed = true;
   setStatus("error");
   if (isPermissionDenied(error)) {
    fxWriteBlocked = true;
    console.warn("Exchange-rate settings are unavailable to this account; retaining local settings.");
   } else {
    console.error("Could not read optional Firebase exchange-rate settings; retaining the local rate:", error);
   }
   return null;
  }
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
   if (Object.prototype.hasOwnProperty.call(source, "csReadState")) {
    user.csReadState = safeObject(source.csReadState);
   }
  });
  user.firebaseUid = uid;
  user.id = user.id || `USR-${String(uid).toUpperCase()}`;
  return user;
 }

 const LOCAL_ADMIN_BALANCE_OVERRIDES_KEY = "tb_local_admin_balance_overrides_v1";

 function loadAdminBalanceOverrides() {
  try {
   const value = JSON.parse(localStorage.getItem(LOCAL_ADMIN_BALANCE_OVERRIDES_KEY) || "{}");
   return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch (error) {
   console.warn("Could not load locally preserved admin balance updates:", error);
   return {};
  }
 }

 let adminBalanceOverrides = loadAdminBalanceOverrides();

 function persistAdminBalanceOverrides() {
  try {
   if (Object.keys(adminBalanceOverrides).length) {
    localStorage.setItem(LOCAL_ADMIN_BALANCE_OVERRIDES_KEY, JSON.stringify(adminBalanceOverrides));
   } else {
    localStorage.removeItem(LOCAL_ADMIN_BALANCE_OVERRIDES_KEY);
   }
  } catch (error) {
   console.error("Could not persist locally preserved admin balance updates:", error);
  }
 }

 function recordAdminAccountOverride(user, fields) {
  const key = String(user?.firebaseUid || user?.id || "");
  if (!key || !fields || typeof fields !== "object") return false;
  const override = adminBalanceOverrides[key] || {};
  ["balance", "completedOrders", "negativeAmount"].forEach((field) => {
   if (!Object.prototype.hasOwnProperty.call(fields, field)) return;
   const value = Number(fields[field]);
   if (Number.isFinite(value)) override[field] = value;
  });
  if (!Object.prototype.hasOwnProperty.call(override, "balance")
   && !Object.prototype.hasOwnProperty.call(override, "completedOrders")
   && !Object.prototype.hasOwnProperty.call(override, "negativeAmount")) return false;
  override.updatedAt = Date.now();
  adminBalanceOverrides[key] = override;
  persistAdminBalanceOverrides();
  return true;
 }
 function recordAdminBalanceOverride(user, balance) {
  return recordAdminAccountOverride(user, { balance });
 }
 function recordAdminOrderOverride(user, completedOrders) {
  return recordAdminAccountOverride(user, { completedOrders });
 }
 window.TB_RECORD_ADMIN_BALANCE_OVERRIDE = recordAdminBalanceOverride;
 window.TB_RECORD_ADMIN_ORDER_OVERRIDE = recordAdminOrderOverride;
 window.TB_RECORD_ACCOUNT_OVERRIDE = recordAdminAccountOverride;

 function applyAdminBalanceOverride(user, uid = user?.firebaseUid) {
  const keys = [String(uid || ""), String(user?.id || "")].filter(Boolean);
  keys.reverse().forEach((key) => {
   const override = adminBalanceOverrides[key];
   if (!override) return;
   const balance = Number(override.balance);
   if (Number.isFinite(balance)) user.balance = balance;
   const completedOrders = Number(override.completedOrders);
   if (Number.isFinite(completedOrders)) user.completedOrders = completedOrders;
   const negativeAmount = Number(override.negativeAmount);
   if (Number.isFinite(negativeAmount)) user.negativeAmount = negativeAmount;
  });
  return user;
 }

 function clearSyncedAdminBalanceOverride(uid, accountState, userId = "") {
  let changed = false;
  const keys = Array.from(new Set([String(uid || ""), String(userId || "")].filter(Boolean)));
  keys.forEach((key) => {
   const override = adminBalanceOverrides[key];
   if (!override) return;
   ["balance", "completedOrders", "negativeAmount"].forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(override, field)
     && Number(override[field]) === Number(accountState?.[field])) {
     delete override[field];
     changed = true;
    }
   });
   if (!Object.prototype.hasOwnProperty.call(override, "balance")
    && !Object.prototype.hasOwnProperty.call(override, "completedOrders")
    && !Object.prototype.hasOwnProperty.call(override, "negativeAmount")) {
    delete adminBalanceOverrides[key];
   }
  });
  if (changed) {
   persistAdminBalanceOverrides();
   persistLocalState();
  }
 }

 const USER_FIELDS = {
  profile: [
   "id", "firebaseUid", "name", "phone", "phoneRegion", "phoneCountryCode", "email", "accountId", "inviteCode",
   "legacyInviteCodes", "referredBy", "avatarDataUrl", "avatarStoragePath", "boundBank", "online",
   "clientType", "clientDevice", "location", "createdAt", "lastSeenAt", "lastOfflineAt",
   "operatingContractAcceptedAt", "operatingContractVersion",
   "banned", "suspended", "suspendReason", "publicCodesReserved"
  ],
  account: [
   "balance", "negativeAmount", "profitBox", "cycleProfit", "bookingCapital", "bookingProfitTotal", "demoRewardCredits", "demoCheckin",
   "demoMarketPoints", "vipBonusCreditedMilestones", "referralBonusApplied",
   "referralRewards", "referredByUid", "referredByCode"
  ],
  orders: [
   "completedOrders", "isPlacingOrder", "catchRules", "demoMarketBets",
   "bookingCycle", "lastCompletedOrder", "orderDraft", "pendingLuckyOrder"
  ],
  verification: [
   "verificationStatus", "verificationDocuments", "verificationUpdatedAt",
   "verified", "verificationNote"
  ],
  activity: [
   "history", "depositHistory", "withdrawHistory", "profitHistory",
   "bookingProfitHistory", "txHistory", "demoRewardHistory", "notificationInbox"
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
  result.csReadState = safeObject(rest.csReadState);
  delete rest.csReadState;
  result.metadata = rest;
  return clean(result);
 }

 function platformSnapshot() {
  const value = { ...appState };
  [
   "users", "messages", "txRequests", "luckyOrderEvents", "typing",
   "currentUserId", "publicCodeMigrationVersion", "csReadState",
   ...FX_STATE_KEYS
  ].forEach((key) => delete value[key]);
  return clean(value);
 }

 function fxSnapshot() {
  const value = {};
  FX_STATE_KEYS.forEach((key) => {
   if (Object.prototype.hasOwnProperty.call(appState, key)) value[key] = appState[key];
  });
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
  const next = applyAdminBalanceOverride(toUserRecord(record || {}, uid, fallbackRecord), uid);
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
     id: `staff-message:${uid}:${key}`,
     title: "New Customer Service message",
     message: `Account ID: ${user?.accountId || "-"}\nAccount Name: ${user?.name || "User"}\n${String(message.text || "Sent an attachment").slice(0, 100)}`,
     sound: "message",
     vibrate: true,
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

 function notifyAdminAccountChanges(previousUsers, nextUsers) {
  if (!notificationBaseline || !preparedStaff || typeof window.notifyAdminUserAction !== "function") return;
  const previousByUid = new Map((Array.isArray(previousUsers) ? previousUsers : [])
   .map((user) => [String(user.firebaseUid || user.id), user]));
  (Array.isArray(nextUsers) ? nextUsers : []).forEach((user) => {
   const previous = previousByUid.get(String(user.firebaseUid || user.id));
   const previousLuckyIds = new Set(asArray(previous?.luckyOrderEvents).map((event) => event.id));
   asArray(user.luckyOrderEvents).forEach((event) => {
    if (!event?.id || previousLuckyIds.has(event.id)) return;
    window.notifyAdminUserAction(user, {
     id: event.id,
     type: "lucky_order",
     orderNum: event.orderNum
    });
   });

   const previousFinanceIds = new Set([
    ...asArray(previous?.demoFinanceOrders).map((order) => order.id),
    ...asArray(previous?.demoMarketBets).map((bet) => bet.id)
   ]);
   asArray(user.demoFinanceOrders).forEach((order) => {
    if (!order?.id || previousFinanceIds.has(order.id)) return;
    window.notifyAdminUserAction(user, {
     id: order.id,
     type: "finance_order",
     asset: order.asset,
     side: order.side,
     quantity: order.quantity,
     price: order.orderPrice
    });
   });
   asArray(user.demoMarketBets).forEach((bet) => {
    if (!bet?.id || previousFinanceIds.has(bet.id)) return;
    window.notifyAdminUserAction(user, {
     id: bet.id,
     type: "finance_order",
     asset: bet.asset,
     side: bet.prediction,
     quantity: bet.stake,
     price: bet.openPrice
    });
   });
  });
 }

 function notifyUserTransactionChanges(uid, previousRequests, nextRequests) {
  if (!notificationBaseline || uid !== preparedUid || typeof window.notifyPlatformEvent !== "function") return;
  const user = appState.users.find((item) => item.firebaseUid === uid);
  if (!user) return;
  const previousById = new Map(asArray(previousRequests).map((item) => [item.id, item]));
  asArray(nextRequests).forEach((request) => {
   if (request.status !== "approved" || previousById.get(request.id)?.status === "approved") return;
   window.notifyPlatformEvent({
    id: `user-approval:${uid}:${request.id}`,
    title: request.type === "deposit" ? "Deposit approved" : "Withdrawal approved",
    message: `${formatMoney(request.approvedAmount || request.amount)} has been approved.`,
    sound: "approved",
    vibrate: true
   });
  });
  const approvedTotal = (requests) => asArray(requests)
   .filter((request) => request.type === "deposit" && request.status === "approved")
   .reduce((total, request) => total + Math.max(0, Number(request.approvedAmount ?? request.amount) || 0), 0);
  const previousTier = window.getVipTierInfo?.(approvedTotal(previousRequests));
  const nextTier = window.getVipTierInfo?.(approvedTotal(nextRequests));
  if (previousTier && nextTier && nextTier.index > previousTier.index) {
   window.notifyPlatformEvent({
    id: `vip-level:${uid}:${nextTier.index}`,
    title: t("vip_level_up"),
    message: String(nextTier.name || nextTier.title || nextTier.label || t("vip_level_up")),
    sound: "vip",
    vibrate: true
   });
  }
 }

 function applyConversation(uid, value, staffView) {
  const user = appState.users.find((item) => item.firebaseUid === uid);
  if (!user) return;
  const before = appState.messages[user.id] || [];
  const after = conversationArray(value);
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

 function serverTimestamp() {
  return window.firebase?.database?.ServerValue?.TIMESTAMP || Date.now();
 }

 function applyPresence(value) {
  const presence = safeObject(value);
  const updates = {};
  applyRemoteUpdate(() => {
   (Array.isArray(appState.users) ? appState.users : []).forEach((user) => {
    const uid = String(user.firebaseUid || "");
    if (!uid) return;
    const connected = Object.keys(safeObject(presence[uid])).length > 0;
    const nextOnline = connected;
    if (user.online === nextOnline) return;
    const wasOnline = user.online === true;
    user.online = nextOnline;
    updates[`users/${uid}/profile/online`] = nextOnline;
    if (nextOnline) {
     user.lastSeenAt = Date.now();
     updates[`users/${uid}/profile/lastSeenAt`] = serverTimestamp();
    } else if (wasOnline) {
     user.lastOfflineAt = Date.now();
     updates[`users/${uid}/profile/lastOfflineAt`] = serverTimestamp();
    }
   });
  });
  if (Object.keys(updates).length) {
   db.ref().update(updates).catch((error) => {
    console.error("Could not sync live account presence:", error);
   });
  }
 }

 function applyPlatform(value) {
  const incoming = safeObject(value);
  if (Array.isArray(incoming.profitTiers)) {
   incoming.profitTiers = window.TB_NORMALIZE_PROFIT_TIERS
    ? window.TB_NORMALIZE_PROFIT_TIERS(incoming.profitTiers, incoming.profitTiersVersion)
    : incoming.profitTiers;
  }
  FX_STATE_KEYS.forEach((key) => delete incoming[key]);
  appState = { ...appState, ...incoming };
  appState.profitTiersVersion = Number(window.TB_PROFIT_TIERS_VERSION) || 2;
 }

 function applyFxSettings(value) {
  const incoming = safeObject(value);
  if (!FX_STATE_KEYS.some((key) => Object.prototype.hasOwnProperty.call(incoming, key))) return;
  const currentRate = Number(appState.liveRate);
  const rate = Number(incoming.liveRate);
  const liveRate = Number.isFinite(rate) && rate >= 100 && rate <= 50000
   ? Number(rate.toFixed(2))
   : Number.isFinite(currentRate) && currentRate >= 100 && currentRate <= 50000
    ? currentRate
    : 4500;
  const savedMinBand = Number(incoming.fxMinBand ?? appState.fxMinBand);
  const fxMinBand = Number.isFinite(savedMinBand) && savedMinBand >= 100 && savedMinBand < 50000
   ? savedMinBand
   : Number(window.FX_MIN_BAND) || 4490.91;
  const savedMaxBand = Number(incoming.fxMaxBand ?? appState.fxMaxBand);
  const fxMaxBand = Number.isFinite(savedMaxBand) && savedMaxBand > fxMinBand && savedMaxBand <= 50000
   ? savedMaxBand
   : Math.max(Number(window.FX_MAX_BAND) || 4799, fxMinBand + 1);
  const incomingTrendStart = Number(incoming.fxTrendStartRate);
  const incomingTrendTarget = Number(incoming.fxTrendTargetRate);
  const incomingSpikeReturn = Number(incoming.fxSpikeReturnRate);
  const fxMode = ["simulation", "custom", "auto", "trend"].includes(incoming.fxMode)
   ? incoming.fxMode
   : incoming.fxManualOverride === true ? "custom" : "simulation";
  appState = {
   ...appState,
   liveRate,
   fxMinBand,
   fxMaxBand,
   fxTicks: Array.isArray(incoming.fxTicks) ? incoming.fxTicks.slice(-75) : appState.fxTicks,
   fxDropHoldUntil: Number(incoming.fxDropHoldUntil) || 0,
   fxDropHoldRate: Number.isFinite(Number(incoming.fxDropHoldRate))
    && Number(incoming.fxDropHoldRate) >= 100 && Number(incoming.fxDropHoldRate) <= 50000
    ? Number(incoming.fxDropHoldRate)
    : null,
   fxManualOverride: incoming.fxManualOverride === true,
   fxMode,
   fxTrendStartRate: Number.isFinite(incomingTrendStart) && incomingTrendStart >= 100 && incomingTrendStart <= 50000
    ? incomingTrendStart
    : null,
   fxTrendTargetRate: Number.isFinite(incomingTrendTarget) && incomingTrendTarget >= 100 && incomingTrendTarget <= 50000
    ? incomingTrendTarget
    : null,
   fxTrendStartedAt: Math.max(0, Number(incoming.fxTrendStartedAt) || 0),
   fxTrendEndsAt: Math.max(0, Number(incoming.fxTrendEndsAt) || 0),
   fxSpikeReturnRate: Number.isFinite(incomingSpikeReturn) && incomingSpikeReturn >= 100 && incomingSpikeReturn <= 50000
    ? incomingSpikeReturn
    : null
  };
  window.FX_MIN_BAND = fxMinBand;
  window.FX_MAX_BAND = fxMaxBand;
  if (typeof window.refreshFxSeriesCache === "function") window.refreshFxSeriesCache();
  if (typeof window.updateDropHoldBanner === "function") window.updateDropHoldBanner();
 }

 function detachListeners() {
  subscriptions.forEach(({ ref, event, callback }) => ref.off(event, callback));
  subscriptions = [];
 }

 function watch(ref, callback) {
  const path = ref.toString();
  const safeCallback = (snapshot) => {
   try {
    callback(snapshot);
   } catch (error) {
    setStatus("error");
    console.error(`Firebase value listener failed at ${path}:`, error);
   }
  };
  const errorCallback = (error) => {
   setStatus("error");
   console.error(`Firebase subscription failed at ${path}:`, error);
  };
  try {
   ref.on("value", safeCallback, errorCallback);
   subscriptions.push({ ref, event: "value", callback: safeCallback });
  } catch (error) {
   setStatus("error");
   console.error(`Could not attach Firebase listener at ${path}:`, error);
   throw error;
  }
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

 function isPermissionDenied(error) {
  const code = String(error?.code || "").toLowerCase();
  const message = String(error?.message || "").toLowerCase();
  return code.includes("permission_denied") || code.includes("permission-denied") ||
   message.includes("permission_denied") || message.includes("permission-denied");
 }

 function scheduleWriteRetry(error) {
  if (!preparedUid || writeTimer || isPermissionDenied(error)) return;
  const delay = Math.min(60000, 1000 * (2 ** Math.min(writeRetryAttempt, 6)));
  writeRetryAttempt += 1;
  writeTimer = setTimeout(() => {
   writeTimer = null;
   queueWrite();
  }, delay);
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
   if (uid) updates[`conversations/${uid}`] = conversationArray(messages);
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
  const [usersSnapshot, conversationsSnapshot, transactionsSnapshot, platformSnapshotValue, platformUsersSnapshot, fxSnapshotValue] = await Promise.all([
   db.ref("users").once("value"),
   db.ref("conversations").once("value"),
   db.ref("transactions").once("value"),
   db.ref("platform/public").once("value"),
   db.ref("platform/users").once("value"),
   readOptionalFxSnapshot()
  ]);
  const platformUsers = safeObject(platformUsersSnapshot.val());
  const rawUsers = safeObject(usersSnapshot.val());
  const userUids = Array.from(new Set([...Object.keys(platformUsers), ...Object.keys(rawUsers)]));
  appState.users = userUids.map((uid) =>
   applyAdminBalanceOverride(toUserRecord(rawUsers[uid], uid, platformUsers[uid]), uid)
  );
  appState.messages = {};
  appState.txRequests = [];
  appState.luckyOrderEvents = [];
  const conversations = safeObject(conversationsSnapshot.val());
  const transactions = safeObject(transactionsSnapshot.val());
  userUids.forEach((uid) => {
   const user = appState.users.find((item) => item.firebaseUid === uid);
   if (!user) return;
   appState.messages[user.id] = conversationArray(conversations[uid]);
   appState.txRequests.push(...Object.values(safeObject(transactions[uid])).map((item) => ({
    ...item, firebaseUid: uid, userId: user.id
   })));
   const lucky = rawUsers[uid]?.orders?.luckyOrderEvents;
   if (Array.isArray(lucky)) appState.luckyOrderEvents.push(...lucky);
  });
  const publicState = safeObject(platformSnapshotValue.val());
  applyPlatform(publicState);
  if (fxSnapshotValue?.exists()) {
   applyFxSettings(fxSnapshotValue.val());
  } else {
   applyFxSettings(publicState);
  }
  lastFxSnapshot = JSON.stringify(fxSnapshot());
 }

 async function loadOwnData(firebaseUser) {
  const uid = firebaseUser.uid;
  const email = String(firebaseUser.email || "").toLowerCase();
  const localUsers = Array.isArray(appState.users) ? appState.users : [];
  const localUser = localUsers.find((item) =>
   item.firebaseUid === uid || (email && String(item.email || "").toLowerCase() === email)
  );
  const [recordSnapshot, conversationSnapshot, transactionSnapshot, platformSnapshotValue, platformUserSnapshot, fxSnapshotValue] = await Promise.all([
   db.ref(`users/${uid}`).once("value"),
   db.ref(`conversations/${uid}`).once("value"),
   db.ref(`transactions/${uid}`).once("value"),
   db.ref("platform/public").once("value"),
   db.ref(`platform/users/${uid}`).once("value"),
   readOptionalFxSnapshot()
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
  appState.messages = user ? { [user.id]: conversationArray(conversationSnapshot.val()) } : {};
  appState.txRequests = user
   ? Object.values(safeObject(transactionSnapshot.val())).map((item) => ({
      ...item, firebaseUid: uid, userId: user.id
     }))
   : [];
  appState.luckyOrderEvents = asArray(user?.luckyOrderEvents);
  const publicState = safeObject(platformSnapshotValue.val());
  applyPlatform(publicState);
  if (fxSnapshotValue?.exists()) applyFxSettings(fxSnapshotValue.val());
  else applyFxSettings(publicState);
  lastFxSnapshot = JSON.stringify(fxSnapshot());
 }

 function connectListeners(firebaseUser) {
  detachListeners();
  if (!db || !firebaseUser) return;
  const uid = firebaseUser.uid;
  if (preparedStaff) {
   watch(db.ref("users"), (snapshot) => {
    applyRemoteUpdate(() => {
     const records = safeObject(snapshot.val());
     const previousUsers = appState.users || [];
     const nextUsers = Object.entries(records).map(([key, value]) =>
      applyAdminBalanceOverride(toUserRecord(value, key), key)
     );
     notifyAdminAccountChanges(previousUsers, nextUsers);
     appState.users = nextUsers;
     appState.luckyOrderEvents = Object.values(records).flatMap((record) =>
      Array.isArray(record?.orders?.luckyOrderEvents) ? record.orders.luckyOrderEvents : []
     );
    });
    applyPresence(latestPresence);
   });
   watch(db.ref("presence"), (snapshot) => {
    latestPresence = safeObject(snapshot.val());
    applyPresence(latestPresence);
   });
   watch(db.ref("conversations"), (snapshot) => applyRemoteUpdate(() => {
    const previous = appState.messages || {};
    const incoming = safeObject(snapshot.val());
    const next = {};
    Object.entries(incoming).forEach(([ownerUid, messages]) => {
     const owner = appState.users.find((item) => item.firebaseUid === ownerUid);
     if (!owner) return;
     next[owner.id] = conversationArray(messages);
     notifyNewMessages(ownerUid, previous[owner.id], next[owner.id], true);
    });
    appState.messages = next;
   }));
   watch(db.ref("transactions"), (snapshot) => applyRemoteUpdate(() => {
    const previous = new Map((appState.txRequests || []).map((item) => [`${item.firebaseUid || ""}:${item.id}`, item]));
    const incoming = safeObject(snapshot.val());
    appState.txRequests = Object.entries(incoming).flatMap(([ownerUid, entries]) => {
     const owner = appState.users.find((item) => item.firebaseUid === ownerUid);
     return owner ? Object.values(safeObject(entries)).map((item) => ({
      ...item, firebaseUid: ownerUid, userId: owner.id
     })) : [];
    });
    appState.txRequests.forEach((item) => {
     const old = previous.get(`${item.firebaseUid || ""}:${item.id}`);
     if (notificationBaseline && !old && item.status === "pending") {
      const owner = appState.users.find((candidate) => candidate.id === item.userId);
      window.notifyAdminUserAction?.(owner, {
       id: item.id,
       type: item.type === "withdraw" ? "withdrawal_request" : "deposit_request",
       amount: item.amount
      });
     }
     if (notificationBaseline && old?.status !== "approved" && item.status === "approved" && typeof window.notifyPlatformEvent === "function") {
      window.notifyPlatformEvent({
       id: `user-approval:${item.firebaseUid || ""}:${item.id}`,
       title: item.type === "deposit" ? "Deposit approved" : "Withdrawal approved",
       message: `${formatMoney(item.approvedAmount || item.amount)} has been approved.`,
       sound: "approved",
       vibrate: true
      });
     }
    });
   }));
  } else {
   watch(db.ref(`users/${uid}`), (snapshot) => applyRemoteUpdate(() => {
    const record = snapshot.val();
    if (!record) return;
    const previous = appState.users.find((item) => item.firebaseUid === uid);
    const next = applyAdminBalanceOverride(toUserRecord(record, uid), uid);
    appState.users = [next];
    preparedBanned = Boolean(next.banned);
    appState.messages = { [next.id]: appState.messages[next.id] || [] };
    if (previous?.id !== next.id) appState.messages = { [next.id]: [] };
   }));
   watch(db.ref(`conversations/${uid}`), (snapshot) => applyRemoteUpdate(() => {
    const user = appState.users.find((item) => item.firebaseUid === uid);
    if (user) {
     const before = appState.messages[user.id] || [];
     const after = conversationArray(snapshot.val());
     appState.messages[user.id] = after;
     notifyNewMessages(uid, before, after, false);
    }
   }));
   watch(db.ref(`transactions/${uid}`), (snapshot) => applyRemoteUpdate(() => {
    const previous = (appState.txRequests || []).filter((item) => item.firebaseUid === uid);
    applyTransactions(uid, snapshot.val());
    const next = (appState.txRequests || []).filter((item) => item.firebaseUid === uid);
    notifyUserTransactionChanges(uid, previous, next);
   }));
  }
  watch(db.ref("platform/public"), (snapshot) => applyRemoteUpdate(() => applyPlatform(snapshot.val())));
  watch(db.ref(fxStatePath), (snapshot) => applyRemoteUpdate(() => {
   applyFxSettings(snapshot.val());
   lastFxSnapshot = JSON.stringify(fxSnapshot());
  }));
 }

 function purgeLocallyDeletedUser(uid) {
  const removedUsers = (Array.isArray(appState.users) ? appState.users : [])
   .filter((user) => user.firebaseUid === uid);
  const internalIds = new Set(removedUsers.map((user) => String(user.id || "")).filter(Boolean));
  internalIds.add(uid);
  const accountIds = new Set(removedUsers.map((user) => String(user.accountId || "")).filter(Boolean));
  appState.users = (appState.users || []).filter((user) => user.firebaseUid !== uid);
  Object.keys(safeObject(appState.messages)).forEach((id) => {
   if (internalIds.has(id)) delete appState.messages[id];
  });
  const isDeletedReference = (item) =>
   item?.firebaseUid === uid ||
   internalIds.has(String(item?.userId || "")) ||
   accountIds.has(String(item?.accountId || ""));
  appState.txRequests = (appState.txRequests || []).filter((item) => !isDeletedReference(item));
  appState.luckyOrderEvents = (appState.luckyOrderEvents || []).filter((item) => !isDeletedReference(item));
  Object.keys(safeObject(appState.typing)).forEach((id) => {
   if (internalIds.has(id)) delete appState.typing[id];
  });
  Object.keys(safeObject(appState.csReadState)).forEach((id) => {
   if (internalIds.has(id)) delete appState.csReadState[id];
  });
  if (internalIds.has(String(appState.currentUserId || ""))) appState.currentUserId = null;
  let savedSession = "";
  try {
   savedSession = localStorage.getItem(STORAGE_KEYS.session) || "";
  } catch (error) {
   console.warn("Could not inspect the saved account session:", error);
  }
  if (internalIds.has(String(currentSessionUserId || "")) ||
   String(currentSessionUserId || "") === uid ||
   internalIds.has(savedSession) ||
   savedSession === uid) {
   currentSessionUserId = null;
   try {
    localStorage.removeItem(STORAGE_KEYS.session);
   } catch (error) {
    console.warn("Could not clear the deleted account's saved session:", error);
   }
  }
  persistLocalState();
  if (typeof window.syncAllUI === "function") window.syncAllUI();
 }

 async function prepareUser(firebaseUser) {
  if (!db || !firebaseUser) return null;
  optionalFxReadFailed = false;
  const token = await firebaseUser.getIdTokenResult();
  preparedUid = firebaseUser.uid;
  preparedStaff = token.claims.staff === true;
  fxWriteBlocked = false;
  lastFxSnapshot = "";
  setStatus("connecting");
  if (!preparedStaff) {
   const deletedSnapshot = await db.ref(`deletedAccounts/${firebaseUser.uid}`).once("value");
   if (deletedSnapshot.exists()) {
    purgeLocallyDeletedUser(firebaseUser.uid);
    preparedUid = "";
    preparedStaff = false;
    setStatus("error");
    const error = new Error("This account has been permanently deleted.");
    error.code = "auth/user-deleted";
    if (window.TB_FIREBASE_AUTH?.currentUser?.uid === firebaseUser.uid) {
     await window.TB_FIREBASE_AUTH.signOut();
    }
    throw error;
   }
  }
  if (preparedStaff) {
   await loadStaffData();
   void hydrateAccountCreationDates();
  } else {
   await loadOwnData(firebaseUser);
  }
  const user = appState.users.find((item) => item.firebaseUid === firebaseUser.uid);
  if (user) user.firebaseUid = firebaseUser.uid;
  preparedBanned = Boolean(user?.banned && !preparedStaff);
  persistLocalState();
  setStatus(optionalFxReadFailed ? "error" : "connected");
  notificationBaseline = false;
  return user || null;
 }

 async function hydrateAccountCreationDates() {
  const missingUids = (Array.isArray(appState.users) ? appState.users : [])
   .filter((user) => user.firebaseUid && !user.createdAt)
   .map((user) => String(user.firebaseUid));
  if (!missingUids.length) return;
  const functions = window.TB_FIREBASE_FUNCTIONS;
  if (!functions) {
   console.error("Could not load exact account creation dates: Firebase Functions is unavailable.");
   return;
  }
  try {
   const lookup = functions.httpsCallable("adminGetAccountCreationDates");
   const result = await lookup({ uids: missingUids });
   const dates = safeObject(result.data?.createdAtByUid);
   applyRemoteUpdate(() => {
    (Array.isArray(appState.users) ? appState.users : []).forEach((user) => {
     const createdAt = Number(dates[user.firebaseUid]);
     if (!user.createdAt && Number.isFinite(createdAt) && createdAt > 0) user.createdAt = createdAt;
    });
   });
  } catch (error) {
   console.error("Could not load exact account creation dates:", error);
  }
 }

 function connectPresence(firebaseUser) {
  const uid = firebaseUser.uid;
  const profileRef = db.ref(`users/${uid}/profile`);
  watch(db.ref(".info/connected"), (snapshot) => {
   if (snapshot.val() !== true) {
    activePresenceRef = null;
    return;
   }
   const connectionRef = db.ref(`presence/${uid}`).push();
   activePresenceRef = connectionRef;
   Promise.all([
    connectionRef.onDisconnect().remove(),
    profileRef.onDisconnect().update({
     online: false,
     lastOfflineAt: serverTimestamp()
    })
   ]).then(() => Promise.all([
    connectionRef.set(true),
    profileRef.update({ online: true, lastSeenAt: serverTimestamp() })
   ])).catch((error) => {
    console.error("Could not register live account presence:", error);
   });
  });
 }

 function markScopedUserOffline() {
  const authUser = window.TB_FIREBASE_AUTH?.currentUser;
  if (!db || !preparedUid || !authUser || authUser.uid !== preparedUid) return Promise.resolve();
  const uid = preparedUid;
  const generation = ++presenceOperationGeneration;
  const presenceRef = activePresenceRef;
  activePresenceRef = null;
  const presenceRemoval = presenceRef
   ? presenceRef.remove().catch((error) => {
    console.warn("Could not remove the account presence record:", error);
   })
   : Promise.resolve();
  const offlineUpdate = flushWrites()
   .catch((error) => {
    console.warn("Could not synchronize account changes before updating offline status:", error);
   })
   .then(() => {
    if (
     generation !== presenceOperationGeneration ||
     preparedUid !== uid ||
     window.TB_FIREBASE_AUTH?.currentUser?.uid !== uid
    ) return;
    return db.ref(`users/${uid}/profile`).update({
     online: false,
     lastOfflineAt: serverTimestamp()
    });
   })
   .catch((error) => {
    console.warn("Could not sync account offline status:", error);
   });
  return Promise.all([presenceRemoval, offlineUpdate]).then(() => undefined);
 }

 function connect(firebaseUser) {
  presenceOperationGeneration += 1;
  connectListeners(firebaseUser);
  if (!preparedBanned) {
   connectPresence(firebaseUser);
  }
  setTimeout(() => { notificationBaseline = true; }, 1200);
 }

 function disconnect() {
  presenceOperationGeneration += 1;
  if (activePresenceRef) {
   activePresenceRef.remove().catch((error) => {
    console.error("Could not remove the account presence record:", error);
   });
   activePresenceRef = null;
  }
  detachListeners();
  latestPresence = {};
  preparedUid = "";
  preparedStaff = false;
  preparedBanned = false;
  notificationBaseline = false;
 }

 let snapshotWriteQueue = Promise.resolve();

 function persistSnapshot() {
  const write = snapshotWriteQueue.then(() => persistSnapshotNow());
  snapshotWriteQueue = write.then(() => undefined, () => undefined);
  return write;
 }

 async function persistSnapshotNow() {
  const authUser = window.TB_FIREBASE_AUTH?.currentUser;
  if (!db || !preparedUid || !authUser || syncingRemote) return false;
  if (authUser.uid !== preparedUid) return false;
  if (preparedBanned && !preparedStaff) {
   const user = (appState.users || []).find((item) => item.firebaseUid === preparedUid);
   if (!user) return false;
   const conversation = conversationArray(appState.messages?.[user.id] || []);
   const changedSnapshot = JSON.stringify(conversation);
   if (lastWrites.get(preparedUid) === changedSnapshot) return true;
   await db.ref(`conversations/${preparedUid}`).set(conversation);
   lastWrites.set(preparedUid, changedSnapshot);
   writeRetryAttempt = 0;
   setStatus("connected");
   return true;
  }

  const updates = {};
  const snapshots = new Map();
  const snapshotAccountStates = new Map();
  const users = preparedStaff
   ? (Array.isArray(appState.users) ? appState.users : [])
   : (Array.isArray(appState.users) ? appState.users.filter((item) => item.firebaseUid === preparedUid) : []);
  users.forEach((user) => {
   const uid = String(user.firebaseUid || "");
   if (!uid || deletedUids.has(uid) || (!preparedStaff && uid !== preparedUid)) return;
   const record = splitUser(user);
   const changedSnapshot = JSON.stringify({
    record,
    transactions: transactionsFor(user),
    conversation: conversationArray(appState.messages?.[user.id] || []),
    luckyOrderEvents: (appState.luckyOrderEvents || []).filter((item) => item.userId === user.id)
   });
   if (lastWrites.get(uid) === changedSnapshot) {
    clearSyncedAdminBalanceOverride(uid, user, user.id);
    return;
   }
   snapshots.set(uid, changedSnapshot);
   snapshotAccountStates.set(uid, {
    balance: Number(user.balance),
    completedOrders: Number(user.completedOrders),
    negativeAmount: Number(user.negativeAmount),
    userId: user.id
   });
   updates[`users/${uid}/profile`] = record.profile;
   updates[`users/${uid}/account`] = record.account;
   updates[`users/${uid}/orders`] = {
    ...record.orders,
    luckyOrderEvents: (appState.luckyOrderEvents || []).filter((item) => item.userId === user.id)
   };
   updates[`users/${uid}/verification`] = record.verification;
   updates[`users/${uid}/activity`] = record.activity;
   updates[`users/${uid}/metadata`] = record.metadata;
   updates[`users/${uid}/csReadState`] = record.csReadState;
   updates[`conversations/${uid}`] = conversationArray(appState.messages?.[user.id] || []);
   updates[`transactions/${uid}`] = transactionsFor(user);
  });
  if (preparedStaff) updates["platform/public"] = platformSnapshot();
  const nextFxSnapshot = JSON.stringify(fxSnapshot());
  const shouldWriteFx = preparedStaff && !fxWriteBlocked && nextFxSnapshot !== lastFxSnapshot;
  if (shouldWriteFx) updates[fxStatePath] = JSON.parse(nextFxSnapshot);
  if (!Object.keys(updates).length) return true;

  try {
   await db.ref().update(updates);
  } catch (error) {
   if (shouldWriteFx && isPermissionDenied(error)) fxWriteBlocked = true;
   throw error;
  }
  if (shouldWriteFx) lastFxSnapshot = nextFxSnapshot;
  snapshots.forEach((value, uid) => lastWrites.set(uid, value));
  snapshotAccountStates.forEach((accountState, uid) =>
   clearSyncedAdminBalanceOverride(uid, accountState, accountState.userId)
  );
  writeRetryAttempt = 0;
  setStatus("connected");
  return true;
 }

 function queueWrite() {
  if (!preparedUid || syncingRemote || !window.TB_FIREBASE_AUTH?.currentUser) return;
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
   writeTimer = null;
   persistSnapshot()
    .then((synced) => {
     if (synced === true) return;
     setStatus("error");
     scheduleWriteRetry(new Error("The scoped Firebase write could not be completed."));
    })
    .catch((error) => {
     setStatus("error");
     console.error("Scoped Firebase save failed:", error);
     scheduleWriteRetry(error);
    });
  }, 0);
 }

 async function flushWrites() {
  const authUser = window.TB_FIREBASE_AUTH?.currentUser;
  if (!db || !preparedUid || syncingRemote || !authUser || authUser.uid !== preparedUid) return false;
  clearTimeout(writeTimer);
  writeTimer = null;
  try {
   if (await persistSnapshot() !== true) {
    setStatus("error");
    scheduleWriteRetry(new Error("Scoped Firebase save was not completed."));
    return false;
   }
   return true;
  } catch (error) {
   setStatus("error");
   scheduleWriteRetry(error);
   throw error;
  }
 }

 async function appendChatMessage(uid, message) {
  const authUser = window.TB_FIREBASE_AUTH?.currentUser;
  if (!db || !uid || !message?.id || !preparedUid || !authUser || authUser.uid !== preparedUid) {
   throw new Error("Chat message sync is unavailable.");
  }
  if (!preparedStaff && uid !== preparedUid) {
   throw new Error("Cannot write to another user's chat.");
  }

  const result = await db.ref(`conversations/${uid}`).transaction((current) => {
   const messages = conversationArray(current);
   if (messages.some((item) => item.id === message.id)) return messages;
   return [...messages, message];
  });
  if (!result.committed) throw new Error("Chat message was not committed.");
  return conversationArray(result.snapshot.val());
 }

 async function deleteScopedUser(uid) {
  const authUser = window.TB_FIREBASE_AUTH?.currentUser;
  if (!db || typeof uid !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(uid) || !preparedUid || !authUser
   || authUser.uid !== preparedUid || !preparedStaff) {
   throw new Error("User deletion is unavailable for this account.");
  }
  if (uid === preparedUid) throw new Error("Staff cannot delete their own account.");
  clearTimeout(writeTimer);
  writeTimer = null;
  if (await flushWrites() !== true) {
   throw new Error("Could not synchronize pending platform changes before account deletion.");
  }

  const [userSnapshot, platformUserSnapshot, usersSnapshot, presenceSnapshot, legacySnapshot, publicSnapshot] =
   await Promise.all([
    db.ref(`users/${uid}`).once("value"),
    db.ref(`platform/users/${uid}`).once("value"),
    db.ref("users").once("value"),
    db.ref(`presence/${uid}`).once("value"),
    db.ref(statePath).once("value"),
    db.ref("platform/public").once("value")
   ]);
  const userRecord = safeObject(userSnapshot.val());
  const platformUserRecord = safeObject(platformUserSnapshot.val());
  const profile = {
   ...safeObject(platformUserRecord.profile || platformUserRecord),
   ...safeObject(userRecord.profile || userRecord)
  };
  const userId = String(profile.id || `USR-${uid.toUpperCase()}`);
  const accountId = String(profile.accountId || "");
  const internalIds = new Set([userId, uid, `USR-${uid.toUpperCase()}`]);
  const inviteCodes = new Set([
   profile.accountId,
   profile.inviteCode,
   ...(Array.isArray(profile.legacyInviteCodes) ? profile.legacyInviteCodes : [])
  ].map((code) => String(code || "").trim().toUpperCase()).filter(Boolean));
  const updates = {
   [`deletedAccounts/${uid}`]: {
    status: "deleted",
    deletedAt: Date.now(),
    deletedBy: preparedUid
   },
   [`users/${uid}`]: null,
   [`platform/users/${uid}`]: null,
   [`conversations/${uid}`]: null,
   [`transactions/${uid}`]: null
  };
  Object.keys(safeObject(presenceSnapshot.val())).forEach((connectionId) => {
   updates[`presence/${uid}/${connectionId}`] = null;
  });

  Object.entries(safeObject(usersSnapshot.val())).forEach(([otherUid, record]) => {
   if (otherUid === uid) return;
   const account = safeObject(record?.account);
   const rewards = account.referralRewards;
   if (Array.isArray(rewards)) {
    const filtered = rewards.filter((reward) => reward?.inviteeFirebaseUid !== uid);
    if (filtered.length !== rewards.length) {
     updates[`users/${otherUid}/account/referralRewards`] = filtered;
    }
   } else if (rewards && typeof rewards === "object" && Object.prototype.hasOwnProperty.call(rewards, uid)) {
    const filtered = { ...rewards };
    delete filtered[uid];
    updates[`users/${otherUid}/account/referralRewards`] = filtered;
   }
   if (account.referredByUid === uid) {
    updates[`users/${otherUid}/account/referredByUid`] = null;
    updates[`users/${otherUid}/account/referredByCode`] = null;
   }
   if (inviteCodes.has(String(record?.profile?.referredBy || "").toUpperCase())) {
    updates[`users/${otherUid}/profile/referredBy`] = null;
   }
  });

  const removeReferences = (state) => {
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
  };
  const legacyState = legacySnapshot.val();
  const publicState = publicSnapshot.val();
  if (legacyState) updates[statePath] = removeReferences(legacyState);
  if (publicState) updates["platform/public"] = removeReferences(publicState);

  try {
   await db.ref().update(updates);
  } catch (error) {
   setStatus("error");
   throw error;
  }
  deletedUids.add(uid);
  lastWrites.delete(uid);

  const errors = [];
  let storageDeleted = true;
  const storage = window.TB_FIREBASE_STORAGE;
  if (!storage) {
   storageDeleted = false;
   errors.push({
    stage: "deleting uploaded files",
    code: "storage-unavailable",
    message: "Firebase Storage is unavailable."
   });
  } else {
   const deleteStorageTree = async (reference) => {
    const listing = await reference.listAll();
    await Promise.all([
     ...listing.items.map((item) => item.delete()),
     ...listing.prefixes.map((prefix) => deleteStorageTree(prefix))
    ]);
   };
   for (const folder of ["chat", "verification", "profile"]) {
    try {
     await deleteStorageTree(storage.ref(`users/${uid}/${folder}`));
    } catch (error) {
     storageDeleted = false;
     errors.push({
      stage: `deleting uploaded ${folder} files`,
      code: String(error?.code || "unknown"),
      message: String(error?.message || error)
     });
    }
   }
  }
  setStatus("connected");
  return {
   deleted: false,
   database: true,
   storage: storageDeleted,
   authentication: false,
   errors
  };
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
 window.TB_FLUSH_SCOPED_FIREBASE_WRITES = flushWrites;
 window.TB_MARK_SCOPED_USER_OFFLINE = markScopedUserOffline;
 window.TB_APPEND_SCOPED_CHAT_MESSAGE = appendChatMessage;
 window.TB_DELETE_SCOPED_USER = deleteScopedUser;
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
