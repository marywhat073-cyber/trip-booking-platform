// Part 4D & 4E: Pending Deposit/Withdraw Approval, Referral ?ref= Auto-Fill, CS Unread & Top-Sort, Cross-Tab & Optional Firebase Sync
(function () {
 if (window.__TB_EXTENSIONS_4DE_LOADED__) return;
 window.__TB_EXTENSIONS_4DE_LOADED__ = true;

 appState.txRequests = Array.isArray(appState.txRequests) ? appState.txRequests : [];
 appState.csReadState = appState.csReadState && typeof appState.csReadState === "object" && !Array.isArray(appState.csReadState)
  ? appState.csReadState
  : {};
 appState.csReadState.adminLastRead = appState.csReadState.adminLastRead && typeof appState.csReadState.adminLastRead === "object"
  && !Array.isArray(appState.csReadState.adminLastRead) ? appState.csReadState.adminLastRead : {};
 appState.csReadState.userLastRead = appState.csReadState.userLastRead && typeof appState.csReadState.userLastRead === "object"
  && !Array.isArray(appState.csReadState.userLastRead) ? appState.csReadState.userLastRead : {};
 let pendingTransactionSupportRequest = null;

 function ensureTxAdminUI() {
  const adminConsole = document.getElementById("adminConsole");
  if (!adminConsole || document.getElementById("adminTabTx")) return;

  const usersTab = document.getElementById("adminTabUsers");
  const tabsContainer = usersTab?.parentElement;
  if (tabsContainer) {
   const txBtn = document.createElement("button");
   txBtn.type = "button";
   txBtn.id = "adminTabTx";
   txBtn.className = "btn btn-secondary btn-sm";
   txBtn.innerHTML = 'ငွေသွင်း/ထုတ် <span id="adminTxPendingBadge" class="count-badge hidden">0</span>';
   txBtn.onclick = () => switchExtAdminTab("tx");

   const hotelsBtn = document.getElementById("adminTabHotels");
   if (hotelsBtn && hotelsBtn.parentElement === tabsContainer) {
    tabsContainer.insertBefore(txBtn, hotelsBtn);
   } else {
    tabsContainer.appendChild(txBtn);
   }
  }

  const adminPanel = document.getElementById("adminUsersTab")?.parentElement;
  if (adminPanel && !document.getElementById("adminTxTab")) {
   const txSection = document.createElement("div");
   txSection.id = "adminTxTab";
   txSection.className = "hidden";
   txSection.innerHTML = `
    <div class="section-head">
     <div>
      <h3>ငွေသွင်း / ငွေထုတ် တောင်းဆိုမှုများ (Pending Approval)</h3>
      <div class="small muted">Approve နှိပ်လျှင် ငွေသွင်းအတွက် အလိုအလျောက် ထည့်ပေးပြီး ငွေထုတ်အတွက် အလိုအလျောက် ဖြတ်ပေးပါမည်။</div>
     </div>
     <div style="display:flex;gap:8px;flex-wrap:wrap">
      <select id="adminTxFilter" class="filter-select" onchange="renderAdminTxRequests()">
       <option value="all">အားလုံး</option>
       <option value="pending">စောင့်ဆိုင်းဆဲ (Pending)</option>
       <option value="deposit">ငွေသွင်း (Deposit)</option>
       <option value="withdraw">ငွေထုတ် (Withdraw)</option>
       <option value="approved">အတည်ပြုပြီး</option>
       <option value="rejected">ငြင်းပယ်ပြီး</option>
      </select>
     </div>
    </div>
    <div class="table-wrap">
     <table>
      <thead>
       <tr>
        <th>#</th>
        <th>အသုံးပြုသူ</th>
        <th>အမျိုးအစား</th>
        <th>ပမာဏ ($)</th>
        <th>နည်းလမ်း / ဘဏ်</th>
        <th>အချိန်</th>
        <th>အခြေအနေ</th>
        <th>လုပ်ဆောင်ချက်</th>
       </tr>
      </thead>
      <tbody id="adminTxRows"></tbody>
     </table>
    </div>
   `;
   adminPanel.appendChild(txSection);
  }

  const origSwitch = window.switchAdminTab;
  window.switchAdminTab = function (tabName) {
   document.getElementById("adminTxTab")?.classList.add("hidden");
   document.getElementById("adminTabTx")?.classList.remove("btn-primary");
   document.getElementById("adminTabTx")?.classList.add("btn-secondary");
   if (typeof origSwitch === "function") {
    origSwitch(tabName);
   }
   if (tabName === "tx") {
    ["users", "cs", "banks", "tiers", "hotels"].forEach((k) => {
     const cap = k.charAt(0).toUpperCase() + k.slice(1);
     document.getElementById(`adminTab${cap}`)?.classList.remove("btn-primary");
     document.getElementById(`adminTab${cap}`)?.classList.add("btn-secondary");
     document.getElementById(`admin${cap}Tab`)?.classList.add("hidden");
    });
    document.getElementById("adminTabTx")?.classList.remove("btn-secondary");
    document.getElementById("adminTabTx")?.classList.add("btn-primary");
    document.getElementById("adminTxTab")?.classList.remove("hidden");
    renderAdminTxRequests();
   }
  };
 }

 window.switchExtAdminTab = function (tabName) {
  ensureTxAdminUI();
  window.switchAdminTab(tabName);
 };

 window.renderAdminTxRequests = function () {
  ensureTxAdminUI();
  const tbody = document.getElementById("adminTxRows");
  const badge = document.getElementById("adminTxPendingBadge");
  const list = Array.isArray(appState.txRequests) ? appState.txRequests : [];
  const pendingCount = list.filter((r) => r.status === "pending").length;

  if (badge) {
   badge.textContent = String(pendingCount);
   badge.classList.toggle("hidden", pendingCount === 0);
  }
  if (!tbody) return;

  const flt = document.getElementById("adminTxFilter")?.value || "all";
  const filtered = list.filter((r) => {
   if (flt === "pending") return r.status === "pending";
   if (flt === "deposit") return r.type === "deposit";
   if (flt === "withdraw") return r.type === "withdraw";
   if (flt === "approved") return r.status === "approved";
   if (flt === "rejected") return r.status === "rejected";
   return true;
  });

  if (!filtered.length) {
   tbody.innerHTML = `<tr><td colspan="8" class="muted" style="text-align:center">တောင်းဆိုမှု မရှိသေးပါ။</td></tr>`;
   return;
  }
 const countInfoHtml = `<tr><td colspan="8" class="small muted" style="background:var(--fb-surface);">ပြသနေသော မှတ်တမ်းအရေအတွက်: <strong>${filtered.length}</strong> / စုစုပေါင်း <strong>${list.length}</strong></td></tr>`;
 tbody.innerHTML = countInfoHtml + filtered.map((r, idx) => {
   const isDep = r.type === "deposit";
   const statusPill = r.status === "approved"
  ? `<span class="status-pill pill-online">Approved</span>`
  : r.status === "rejected"
    ? `<span class="status-pill pill-warn">Rejected</span>`
    : r.status === "partial"
      ? `<span class="status-pill pill-partial">Partial</span>`
      : `<span class="status-pill pill-offline">Pending</span>`;
   const actionsHtml = r.status === "pending"
    ? `<div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="btn btn-success btn-xs" onclick="approveTxRequest('${r.id}')">Approve</button>
        <button type="button" class="btn btn-danger btn-xs" onclick="rejectTxRequest('${r.id}')">Reject</button>
       </div>`
    : `<span class="small muted">${escapeHtml(r.decidedAt || "-")}</span>`;

   return `
    <tr>
     <td>${idx + 1}</td>
     <td><strong>${escapeHtml(r.userName)}</strong><br/><span class="small muted">${escapeHtml(r.userId)}</span></td>
     <td><strong style="color:${isDep ? "var(--fb-success)" : "var(--fb-danger)"}">${isDep ? "Deposit (ငွေသွင်း)" : "Withdraw (ငွေထုတ်)"}</strong></td>
     <td><strong>${formatMoney(r.amount)}</strong></td>
     <td class="small">${escapeHtml(r.method || "-")}</td>
     <td class="small muted">${escapeHtml(r.createdAt || "")}</td>
     <td>${statusPill}</td>
     <td>${actionsHtml}</td>
    </tr>
   `;
  }).join("");
 };

window.approveTxRequest = async function (reqId) {
 const req = (appState.txRequests || []).find((x) => x.id === reqId);
  if (!req) return;
  if (req.status === "approved" || req.status === "rejected" || req.__approvingLock) {
    showCenterRoundedAlert("အသိပေးချက်", "ဤတောင်းဆိုချက်ကို ပြီးစီးပြီးသား ဖြစ်ပါသည်", true);
    return;
  }
  req.__approvingLock = true;
  const user = appState.users.find((u) => u.id === req.userId);
  if (!user) {
    req.__approvingLock = false;
    showCenterRoundedAlert("Error", "အသုံးပြုသူ အကောင့် မတွေ့ပါ", true);
    return;
  }
  const previousApprovedDeposits = req.type === "deposit" && typeof window.getApprovedDepositTotal === "function"
    ? window.getApprovedDepositTotal(user.id)
    : 0;

  const requestedAmt = Number(req.amount) || 0;
  const labelText = req.type === "deposit" ? "အမှန်တကယ် ဝင်လာသော ငွေသွင်းပမာဏ ($)" : "အမှန်တကယ် ထုတ်ပေးသော ငွေထုတ်ပမာဏ ($)";
  const inputVal = await window.prompt(`${labelText} (တောင်းဆိုထားသည်မှာ $${requestedAmt} ဖြစ်ပါသည်):`, String(requestedAmt), {
    inputType: "number",
    inputMode: "decimal"
  });

  if (inputVal === null) {
    req.__approvingLock = false;
    return;
  }
  const amt = Number(inputVal);

  if (!Number.isFinite(amt) || amt <= 0) {
    req.__approvingLock = false;
    showCenterRoundedAlert("Error", "မှန်ကန်သော ပမာဏ (0 ထက်ကြီးသော ဂဏန်း) ရိုက်ထည့်ပါ", true);
    return;
  }

  if (amt > requestedAmt) {
    req.__approvingLock = false;
    showCenterRoundedAlert("Error", `တောင်းဆိုထားသော ပမာဏ ($${requestedAmt}) ထက် ကျော်လွန်နေပါသည်`, true);
    return;
  }

  if (req.type === "deposit") {
    user.balance = Number(((Number(user.balance) || 0) + amt).toFixed(2));
    if ((Number(user.negativeAmount) || 0) > 0) {
      const cleared = Math.min(Number(user.negativeAmount), amt);
      user.negativeAmount = Number(((Number(user.negativeAmount) || 0) - cleared).toFixed(2));
    }
    user.history = user.history || [];
    user.history.unshift({ ts: nowTimeStr(), text: `Deposit Approved: +${formatMoney(amt)} (${req.method})` });
  } else if (req.type === "withdraw") {
    const currentBal = Number(user.balance) || 0;
    if (currentBal < amt) {
      req.__approvingLock = false;
      showCenterRoundedAlert("လက်ကျန် မလုံလောက်ပါ", `${user.name} ၏ လက်ကျန်ငွေမှာ ${formatMoney(currentBal)} သာ ရှိပါသည်`, true);
      return;
    }
    user.balance = Number(((currentBal - amt).toFixed(2)));
    user.history = user.history || [];
    user.history.unshift({ ts: nowTimeStr(), text: `Withdraw Approved: -${formatMoney(amt)} (${req.method})` });
  }

  req.approvedAmount = amt;
  req.status = "approved";
  req.decidedAt = nowTimeStr();
  req.__approvingLock = false;
  const demoBonus = req.type === "deposit" && typeof window.creditVipDemoBonuses === "function"
   ? window.creditVipDemoBonuses(user, previousApprovedDeposits, previousApprovedDeposits + amt)
   : 0;
  saveState();
  syncAllUI();
  renderAdminTxRequests();
  if (typeof window.notifyPlatformEvent === "function") {
   window.notifyPlatformEvent({
    id: `admin-approval:${req.id}`,
    title: req.type === "deposit" ? "Deposit approved" : "Withdrawal approved",
    message: `${user.name} · ${formatMoney(amt)}${demoBonus ? ` · ${demoBonus.toFixed(2)} virtual VIP credits` : ""}`,
    sound: "approved",
    vibrate: true
   });
   if (currentSessionUserId === user.id) {
    window.notifyPlatformEvent({
     id: `user-approval:${req.id}`,
     title: req.type === "deposit" ? "Deposit approved" : "Withdrawal approved",
     message: `${formatMoney(amt)} has been approved.`,
     sound: "approved"
    });
   }
  }
  showCenterRoundedAlert(
    "အတည်ပြုပြီးပါပြီ",
    req.type === "deposit"
      ? `${user.name} အကောင့်ထဲ +${formatMoney(amt)} အလိုအလျောက် ထည့်သွင်းပြီးပါပြီ`
      : `${user.name} အကောင့်မှ -${formatMoney(amt)} အလိုအလျောက် ဖြတ်ယူပြီးပါပြီ`
  );
};

 window.rejectTxRequest = async function (reqId) {
  const req = (appState.txRequests || []).find((x) => x.id === reqId);
 if (!req || !["pending", "partial"].includes(req.status)) return;
  const okReject = await window.confirm(`ဤတောင်းဆိုချက်ကို ငြင်းပယ်မှာ သေချာပါသလား?\nပမာဏ: ${formatMoney(req.amount)}`, {
    title: t("dialog_confirm_title"),
    confirmLabel: t("btn_confirm"),
    variant: "danger"
  });
if (!okReject || !["pending", "partial"].includes(req.status)) return;
  const user = appState.users.find((u) => u.id === req.userId);
  if (user) {
  user.history = user.history || [];
  user.history.unshift({
    ts: nowTimeStr(),
    status: "rejected",
    text: `${req.type === "deposit" ? "Deposit" : "Withdraw"} Rejected: ${formatMoney(req.amount)} (${req.method})`
  });
}

  req.status = "rejected";
  req.decidedAt = nowTimeStr();
  saveState();
  syncAllUI();
  renderAdminTxRequests();
  showCenterRoundedAlert("ငြင်းပယ်ပြီးပါပြီ", `${req.type === "deposit" ? "ငွေသွင်း" : "ငွေထုတ်"} တောင်းဆိုချက်ကို ငြင်းပယ်လိုက်ပါသည်။`, true);
 };

 window.submitDeposit = function () {
  const user = getActiveUser();
  if (!user) {
   openAuth("login");
   return false;
  }
  const { bankType, accountNo } = getTransactionBankFields("deposit", user);
  const amt = Number(document.getElementById("depositAmount")?.value || 0);
  const errEl = document.getElementById("depositErr");

  if (!bankType || !accountNo) {
   if (errEl) errEl.textContent = "Please enter a bank type and account number.";
   return false;
  }
  if (!Number.isFinite(amt) || amt < 1) {
   if (errEl) errEl.textContent = "Please enter a valid deposit amount of at least 1 USD.";
   return false;
  }

  appState.txRequests = appState.txRequests || [];
  appState.txRequests.unshift({
   id: "TX-" + Date.now().toString(36).toUpperCase(),
   userId: user.id,
   userName: user.name,
   type: "deposit",
   amount: Number(amt.toFixed(2)),
   originalAmount: Number(amt.toFixed(2)),
   approvedAmount: 0,
   method: `${bankType} (${accountNo})`,
   bankType,
   accountNumber: accountNo,
   status: "pending",
   createdAt: nowTimeStr(),
   decidedAt: ""
  });

  user.history = user.history || [];
  user.history.unshift({ ts: nowTimeStr(), text: `Deposit requested: ${formatMoney(amt)} via ${bankType} (${accountNo}) (Pending review)` });

  const amtInp = document.getElementById("depositAmount");
  if (amtInp) amtInp.value = "";
  closeModal("depositModal");
  syncAllUI();
  renderAdminTxRequests();
  showCenterRoundedAlert("တောင်းဆိုချက် ပို့ပြီးပါပြီ", `${formatMoney(amt)} ငွေသွင်းတောင်းဆိုချက်ကို ဝန်ဆောင်မှုအဖွဲ့ အတည်ပြုရန် စောင့်ဆိုင်းနေပါသည်။`);
  window.playPlatformFeedback?.("deposit", [40, 35, 40]);
  return true;
 };

 window.submitWithdraw = async function () {
  const user = getActiveUser();
  if (!user) {
   openAuth("login");
   return false;
  }
  const amt = Number(document.getElementById("withdrawAmount")?.value || 0);
  const { bankType, accountNo } = getTransactionBankFields("withdraw", user);
  const errEl = document.getElementById("withdrawErr");

  if (!bankType || !accountNo) {
   if (errEl) errEl.textContent = "Please enter a bank type and account number.";
   return false;
  }
  if ((Number(user.negativeAmount) || 0) > 0) {
   if (errEl) errEl.textContent = "Clear negative balance before withdrawing.";
   return false;
  }
  if (!Number.isFinite(amt) || amt < 1 || amt > (Number(user.balance) || 0)) {
   if (errEl) errEl.textContent = "Invalid or insufficient balance.";
   return false;
  }

  appState.txRequests = appState.txRequests || [];
  appState.txRequests.unshift({
   id: "TX-" + Date.now().toString(36).toUpperCase(),
   userId: user.id,
   userName: user.name,
   type: "withdraw",
   amount: Number(amt.toFixed(2)),
   originalAmount: Number(amt.toFixed(2)),
   approvedAmount: 0,
   method: `${bankType} (${accountNo})`,
   bankType,
   accountNumber: accountNo,
   status: "pending",
   createdAt: nowTimeStr(),
   decidedAt: ""
  });

  user.history = user.history || [];
  user.history.unshift({ ts: nowTimeStr(), text: `Withdraw requested: ${formatMoney(amt)} -> ${bankType} (${accountNo}) (Pending review)` });

  const amtInp = document.getElementById("withdrawAmount");
  if (amtInp) amtInp.value = "";
  closeModal("withdrawModal");
  syncAllUI();
  renderAdminTxRequests();
  showCenterRoundedAlert("ငွေထုတ်တောင်းဆိုချက် ပို့ပြီးပါပြီ", `${formatMoney(amt)} ငွေထုတ်တောင်းဆိုချက်ကို ဝန်ဆောင်မှုအဖွဲ့ အတည်ပြုမှ အကောင့်ထဲမှ ဖြတ်ယူပါမည်။`);
  window.playPlatformFeedback?.("withdraw", [45, 35, 45]);
  return true;
 };

 function getRefCodeFromUrl() {
  try {
   const params = new URLSearchParams(window.location.search || "");
   const ref = (params.get("ref") || "").trim();
   if (ref) {
    sessionStorage.setItem("tb_pending_ref_code", ref);
    return ref;
   }
  } catch (_) {}
  return (sessionStorage.getItem("tb_pending_ref_code") || "").trim();
 }

 function applyRefCodeToRegisterForm() {
  const refCode = getRefCodeFromUrl();
  if (!refCode) return;
  const regInvite = document.getElementById("regInvite");
  if (regInvite && !regInvite.value.trim()) {
   regInvite.value = refCode;
  }
 }

 const origSwitchAuthMode = window.switchAuthMode;
 window.switchAuthMode = function (mode) {
  if (typeof origSwitchAuthMode === "function") {
   origSwitchAuthMode(mode);
  }
  if (mode === "register") {
   applyRefCodeToRegisterForm();
  }
 };

 function getMessageReadKey(message, index) {
  if (message?.id) return `id:${String(message.id)}`;
  const image = message?.type === "image" || message?.photoStoragePath || message?.photoDataUrl
   || message?.imageStoragePath || message?.imageData || message?.imageUrl || message?.image
   ? "image"
   : "";
  return `legacy:${index}:${message?.sender || ""}:${message?.time || ""}:${message?.text || ""}:${image}`;
 }

 function getLegacyMessageId(message, index) {
  const key = getMessageReadKey(message, index);
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
   hash ^= key.charCodeAt(i);
   hash = Math.imul(hash, 16777619);
  }
  return `LEGACY-${index}-${(hash >>> 0).toString(36)}`;
 }

 function getUserReadState(userId, create = false) {
  const user = (appState.users || []).find((item) => item.id === userId);
  if (!user) return null;
  if (!user.csReadState || typeof user.csReadState !== "object" || Array.isArray(user.csReadState)) {
   if (!create) return null;
   user.csReadState = {};
  }
  return user.csReadState;
 }

 function getUnreadCount(userId, sender, readField, legacyField) {
  const list = Array.isArray(appState.messages?.[userId]) ? appState.messages[userId] : [];
  const readIds = getUserReadState(userId)?.[readField];
  const readSet = new Set(Array.isArray(readIds) ? readIds : []);
  const hasReadIds = readSet.size > 0;
  const legacyState = appState.csReadState?.[legacyField];
  const hasLegacyIndex = Object.prototype.hasOwnProperty.call(legacyState || {}, userId);
  const lastReadIdx = hasLegacyIndex ? Number(legacyState[userId]) : -1;
  let count = 0;
  list.forEach((message, index) => {
   if (!message || message.sender !== sender) return;
   if (readSet.has(getMessageReadKey(message, index))) return;
   if (!hasReadIds && Number.isFinite(lastReadIdx) && index <= lastReadIdx) return;
   count += 1;
  });
  return count;
 }

 function getUnreadForAdminUser(userId) {
  return getUnreadCount(userId, "user", "adminReadMessageIds", "adminLastRead");
 }

 function getUnreadForCurrentUser(userId) {
  return getUnreadCount(userId, "admin", "userReadMessageIds", "userLastRead");
 }

 function markMessagesRead(userId, sender, readField) {
  if (!userId) return false;
  const list = Array.isArray(appState.messages?.[userId]) ? appState.messages[userId] : [];
  const user = (appState.users || []).find((item) => item.id === userId);
  if (!user) return false;

  let changed = false;
  list.forEach((message, index) => {
   if (message && typeof message === "object" && !message.id) {
    message.id = getLegacyMessageId(message, index);
    changed = true;
   }
  });
  const readState = getUserReadState(userId, true);
  const readIds = new Set(Array.isArray(readState[readField]) ? readState[readField] : []);
  list.forEach((message, index) => {
   if (!message || message.sender !== sender) return;
   const key = getMessageReadKey(message, index);
   if (!readIds.has(key)) {
    readIds.add(key);
    changed = true;
   }
  });
  if (changed) {
   readState[readField] = Array.from(readIds);
   saveState();
  }
  return changed;
 }

 function markAdminRead(userId) {
  return markMessagesRead(userId, "user", "adminReadMessageIds");
 }

 function markUserRead(userId) {
  return markMessagesRead(userId, "admin", "userReadMessageIds");
 }

 function updateServiceNavBadges() {
  const navServiceBtn = document.querySelectorAll(".bottom-nav button")[2];
  const adminUnreadBadge = document.getElementById("adminCsUnreadBadge");

  const totalAdminUnread = (appState.users || []).reduce((sum, u) => sum + getUnreadForAdminUser(u.id), 0);
  if (adminUnreadBadge) {
   adminUnreadBadge.textContent = String(totalAdminUnread);
   adminUnreadBadge.classList.toggle("hidden", totalAdminUnread === 0);
  }

  const activeUser = getActiveUser();
  const userUnread = activeUser ? getUnreadForCurrentUser(activeUser.id) : 0;
  const badgeCount = isAdminLoggedIn ? totalAdminUnread : userUnread;

  if (navServiceBtn) {
   let pill = navServiceBtn.querySelector(".ext-nav-unread");
   if (!pill) {
    pill = document.createElement("span");
    pill.className = "ext-nav-unread";
    pill.style.cssText = "position:absolute;top:2px;right:14px;background:#e41e3f;color:#fff;font-size:10px;font-weight:800;padding:1px 5px;border-radius:999px;line-height:1.2;";
    navServiceBtn.style.position = "relative";
    navServiceBtn.appendChild(pill);
   }
   pill.textContent = String(badgeCount);
   pill.style.display = badgeCount > 0 ? "inline-block" : "none";
  }
 }
 window.updateServiceNavBadges = updateServiceNavBadges;

 const origRenderAdminCsList = window.renderAdminCsList;
 window.renderAdminCsList = function () {
  const wrap = document.getElementById("adminCsThreads");
  if (!wrap) return;
  const q = (document.getElementById("csUserSearch")?.value || "").trim().toLowerCase();

  const sortedUsers = (appState.users || [])
   .filter((u) => !q || [
    u.name, u.phone, u.email, u.accountId, u.phoneRegion, u.phoneCountryCode
   ].some((value) => String(value || "").toLowerCase().includes(q)))
   .slice()
   .sort((a, b) => {
    const aMsgs = appState.messages?.[a.id] || [];
    const bMsgs = appState.messages?.[b.id] || [];
    const aLast = aMsgs[aMsgs.length - 1];
    const bLast = bMsgs[bMsgs.length - 1];
    const aUserLast = aLast && aLast.sender === "user" ? 1 : 0;
    const bUserLast = bLast && bLast.sender === "user" ? 1 : 0;
    if (bUserLast !== aUserLast) return bUserLast - aUserLast;
    return bMsgs.length - aMsgs.length;
   });

  if (!sortedUsers.length) {
   wrap.innerHTML = `<div class="small muted" style="padding:12px">No users found.</div>`;
   return;
  }
  if (!activeAdminCsUserId && sortedUsers[0]) {
   activeAdminCsUserId = sortedUsers[0].id;
  }

  wrap.innerHTML = sortedUsers.map((u) => {
   const unread = getUnreadForAdminUser(u.id);
   const msgs = appState.messages?.[u.id] || [];
   const lastMsg = msgs[msgs.length - 1];
   const previewText = lastMsg
    ? (lastMsg.text || (lastMsg.type === "image" || lastMsg.photoDataUrl || lastMsg.photoStoragePath
      || lastMsg.imageData || lastMsg.imageUrl || lastMsg.image ? t("chat_photo_message") : ""))
    : "";
   const phoneRegionDetails = typeof getPhoneRegionDetails === "function"
    ? getPhoneRegionDetails(u.phone, u.phoneRegion)
    : { region: "", callingCode: "" };
   const regionCode = String(u.phoneRegion || phoneRegionDetails.region || "").trim().toUpperCase();
   const regionName = regionCode && typeof getLocalizedRegionName === "function"
    ? getLocalizedRegionName(regionCode)
    : "";
   const callingCode = String(u.phoneCountryCode || phoneRegionDetails.callingCode || "").trim();
   const profileDetails = [
    u.phone,
    u.email,
    u.accountId ? `ID: ${u.accountId}` : "",
    regionName ? `${regionName}${callingCode ? ` (${callingCode})` : ""}` : callingCode
   ].map((value) => String(value || "").trim()).filter(Boolean);
   return `
    <div class="cs-thread-item ${u.id === activeAdminCsUserId ? "active" : ""}" onclick="selectAdminCsUser('${u.id}')">
     <div style="min-width:0;flex:1">
      <div style="display:flex;align-items:center;gap:6px">
       <strong>${escapeHtml(u.name || u.phone || u.email || "Traveler")}</strong>
       ${unread > 0 ? `<span class="count-badge">${unread}</span>` : ""}
      </div>
      ${previewText ? `<div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(previewText)}</div>` : ""}
      ${profileDetails.length ? `<div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(profileDetails.join(" · "))}</div>` : ""}
     </div>
     <span class="status-pill ${u.online ? "pill-online" : "pill-offline"}">${u.online ? "Online" : "Offline"}</span>
    </div>
   `;
  }).join("");
  updateServiceNavBadges();
 };

 const origSelectAdminCsUser = window.selectAdminCsUser;
 window.selectAdminCsUser = function (userId) {
  if (typeof origSelectAdminCsUser === "function") {
   origSelectAdminCsUser(userId);
  }
  markAdminRead(userId);
  renderAdminCsList();
 };
 const origRenderAdminCsMessages = window.renderAdminCsMessages;
 window.renderAdminCsMessages = function (...args) {
  const result = typeof origRenderAdminCsMessages === "function"
   ? origRenderAdminCsMessages.apply(this, args)
   : undefined;
  const adminThreadVisible = isAdminLoggedIn
   && document.getElementById("adminPage")?.classList.contains("active")
   && !document.getElementById("adminCsTab")?.classList.contains("hidden");
  if (adminThreadVisible && activeAdminCsUserId) {
   if (markAdminRead(activeAdminCsUserId)) renderAdminCsList();
  }
  updateServiceNavBadges();
  return result;
 };
 const origRenderSupportMessages = window.renderSupportMessages;
 window.renderSupportMessages = function () {
  if (typeof origRenderSupportMessages === "function") {
   origRenderSupportMessages();
  }
  const activeUser = getActiveUser();
  const supportPageActive = document.getElementById("supportPage")?.classList.contains("active");
  if (activeUser && supportPageActive) {
   markUserRead(activeUser.id);
  }
  updateServiceNavBadges();
 };
 const origShowPage = window.showPage;
 window.showPage = function (...args) {
  const result = typeof origShowPage === "function" ? origShowPage.apply(this, args) : undefined;
  if (args[0] === "supportPage") {
   const activeUser = getActiveUser();
   if (activeUser && !isAdminLoggedIn) {
    markUserRead(activeUser.id);
    if (typeof window.renderSupportMessages === "function") window.renderSupportMessages();
   }
   updateServiceNavBadges();
  }
  return result;
 };

 const origSyncAllUI = window.syncAllUI;
window.syncAllUI = function () {
  if (typeof ensureTxAdminUI === "function") ensureTxAdminUI();
  if (typeof applyRefCodeToRegisterForm === "function") applyRefCodeToRegisterForm();
  if (typeof origSyncAllUI === "function") {
    origSyncAllUI();
  }
  if (typeof updateFxDisplay === "function") updateFxDisplay();
  if (typeof renderSupportMessages === "function") renderSupportMessages();
  if (typeof renderAdminCsMessages === "function") renderAdminCsMessages();
  if (typeof renderAdminTxRequests === "function") renderAdminTxRequests();
  if (typeof updateServiceNavBadges === "function") updateServiceNavBadges();
};

 // Cross-tab real-time sync via storage event
 window.addEventListener("storage", (e) => {
  if (window.TB_SCOPED_FIREBASE_READY) return;
  if (e.key === STORAGE_KEYS.state && e.newValue) {
   try {
    const parsed = JSON.parse(e.newValue);
    if (parsed && typeof parsed === "object") {
     if (typeof window.removePlaintextPasswordsFromUsers === "function") {
      window.removePlaintextPasswordsFromUsers(parsed.users);
     }
     appState = { ...appState, ...parsed };
     window.syncAllUI();
    }
   } catch (_) {}
  }
 });

 // Optional Firebase Realtime Database sync; local state remains available without authentication.
 let firebaseStateUrl = "";
 let firebaseSaveTimer = null;
 let firebaseWriteQueue = Promise.resolve();
 let firebaseLastSnapshot = "";
 let firebaseWriteBackoffUntil = 0;
 let firebaseLastErrorAt = 0;

 function setFirebaseSyncStatus(status) {
  window.TB_FIREBASE_SYNC_STATUS = status;
 }

 function reportFirebaseSyncError(operation, error) {
  setFirebaseSyncStatus("error");
  if (Date.now() - firebaseLastErrorAt >= 60000) {
   firebaseLastErrorAt = Date.now();
   console.error(`Firebase state ${operation} failed:`, error);
  }
 }

 function queueFirebaseStateWrite() {
  if (window.TB_SCOPED_FIREBASE_READY) return;
  const auth = window.TB_FIREBASE_AUTH;
  if (!firebaseStateUrl || !auth?.currentUser || Date.now() < firebaseWriteBackoffUntil) return;
  clearTimeout(firebaseSaveTimer);
  firebaseSaveTimer = setTimeout(() => {
   const snapshot = JSON.stringify(appState);
   if (snapshot === firebaseLastSnapshot) return;
   firebaseWriteQueue = firebaseWriteQueue.catch(() => {}).then(async () => {
    const user = window.TB_FIREBASE_AUTH?.currentUser;
    if (!user || Date.now() < firebaseWriteBackoffUntil) return;
    const token = await user.getIdToken();
    const response = await fetch(firebaseStateUrl, {
     method: "PUT",
     headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
     },
     body: snapshot
    });
    if (!response.ok) {
     if (response.status === 401 || response.status === 403) {
      firebaseWriteBackoffUntil = Date.now() + 60000;
     }
     throw new Error(`Firebase returned HTTP ${response.status}`);
    }
    firebaseLastSnapshot = snapshot;
    setFirebaseSyncStatus("connected");
   }).catch((error) => reportFirebaseSyncError("write", error));
  }, 500);
 }

 function installFirebaseSaveHook() {
  const originalSaveState = window.saveState;
  if (typeof originalSaveState !== "function" || originalSaveState.__tbFirebaseHooked) return;
  const wrappedSaveState = function (...args) {
   const result = originalSaveState.apply(this, args);
   queueFirebaseStateWrite();
   return result;
  };
  wrappedSaveState.__tbFirebaseHooked = true;
  window.saveState = wrappedSaveState;
 }

 async function initOptionalFirebaseSync() {
  if (window.TB_SCOPED_FIREBASE_READY) {
   setFirebaseSyncStatus("waiting");
   if (typeof window.TB_RESOLVE_PLATFORM_STATE === "function") window.TB_RESOLVE_PLATFORM_STATE();
   return;
  }
  const cfg = window.TB_FIREBASE_CONFIG;
  if (!cfg || !cfg.databaseURL) {
   setFirebaseSyncStatus("local");
   if (typeof window.TB_RESOLVE_PLATFORM_STATE === "function") window.TB_RESOLVE_PLATFORM_STATE();
   return;
  }

  firebaseStateUrl = `${String(cfg.databaseURL).replace(/\/+$/, "")}/tb_platform_state_v3.json`;
  installFirebaseSaveHook();
  setFirebaseSyncStatus("local");

  try {
   const authUser = window.TB_FIREBASE_AUTH?.currentUser;
   if (!authUser) return;
   const token = await authUser.getIdToken();
   const response = await fetch(firebaseStateUrl, {
    headers: { Authorization: `Bearer ${token}` }
   });
   if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
     firebaseWriteBackoffUntil = Date.now() + 60000;
    }
    throw new Error(`Firebase returned HTTP ${response.status}`);
   }
   const remoteState = await response.json();
   if (remoteState && typeof remoteState === "object") {
    if (typeof window.removePlaintextPasswordsFromUsers === "function") {
     window.removePlaintextPasswordsFromUsers(remoteState.users);
    }
    appState = { ...appState, ...remoteState };
    firebaseLastSnapshot = JSON.stringify(appState);
    saveState();
    window.syncAllUI();
   }
   setFirebaseSyncStatus("connected");
  } catch (error) {
   reportFirebaseSyncError("load", error);
  } finally {
   if (typeof window.TB_RESOLVE_PLATFORM_STATE === "function") window.TB_RESOLVE_PLATFORM_STATE();
  }
 }

 document.addEventListener("DOMContentLoaded", () => {
  applyRefCodeToRegisterForm();
  if (getRefCodeFromUrl()) {
   const regInvite = document.getElementById("regInvite");
   if (regInvite) regInvite.value = getRefCodeFromUrl();
  }
  ensureTxAdminUI();
  window.syncAllUI();
  initOptionalFirebaseSync();
 });
})();
;
// Part 4F: Firebase Live Poll Sync, Connection Status Pill & Mobile Responsive Polish
(function () {
 if (window.__TB_EXT_4F_LOADED__) return;
 window.__TB_EXT_4F_LOADED__ = true;

 const style = document.createElement("style");
 style.textContent = `
  .tb-sync-pill { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:700; }
  .tb-sync-on { background:#e7f8ee; color:#137333; border:1px solid #b7e1c4; }
  .tb-sync-off { background:#f1f3f4; color:#5f6368; border:1px solid #dadce0; }
  @media (max-width: 640px) {
   .table-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch; }
   table { min-width: 640px; }
   .section-head { flex-direction:column; align-items:flex-start !important; gap:8px; }
   #centerOrderModal .modal-card { width: min(94vw, 440px); max-height: 88vh; overflow-y: auto; }
  #bookingModalHotelImg { height: 150px !important; }
  #bookingStarGroup .btn { padding: 8px 4px; font-size: 13px; }
  #bookingPresetList .btn { text-align: left; white-space: normal; line-height: 1.35; }
  }
 `;
 document.head.appendChild(style);

 function renderFirebaseStatusBadge() {
  const adminConsole = document.getElementById("adminConsole");
  if (!adminConsole) return;
  const head = adminConsole.querySelector(".panel .section-head");
  if (!head) return;

  const hasFb = Boolean(window.TB_FIREBASE_CONFIG && window.TB_FIREBASE_CONFIG.databaseURL);
  let badge = document.getElementById("tbFirebaseStatusBadge");
  if (!badge) {
   badge = document.createElement("span");
   badge.id = "tbFirebaseStatusBadge";
   badge.className = "tb-sync-pill";
   head.appendChild(badge);
  }
  const status = window.TB_FIREBASE_SYNC_STATUS || "local";
  const isConnected = status === "connected";
  badge.className = "tb-sync-pill " + (isConnected ? "tb-sync-on" : "tb-sync-off");
  badge.textContent = !hasFb || status === "local"
   ? "Firebase Sync: Local Only"
   : isConnected
    ? "Firebase Sync: Connected"
    : status === "error"
     ? "Firebase Sync: Needs attention"
     : "Firebase Sync: Waiting for sign-in";
 }

 function getNotificationMessageKey(message) {
  return String(message?.id || `${message?.sender || ""}|${message?.time || ""}|${message?.text || ""}`);
 }

 function notifyRemoteChanges(previousState, remoteState) {
  if (!previousState || !remoteState) return;
  const previousThreads = previousState.messages && typeof previousState.messages === "object" ? previousState.messages : {};
  const remoteThreads = remoteState.messages && typeof remoteState.messages === "object" ? remoteState.messages : {};

  if (isAdminLoggedIn) {
   Object.keys(remoteThreads).forEach((userId) => {
    const previousKeys = new Set((Array.isArray(previousThreads[userId]) ? previousThreads[userId] : []).map(getNotificationMessageKey));
    const user = (Array.isArray(remoteState.users) ? remoteState.users : []).find((item) => item.id === userId);
    (Array.isArray(remoteThreads[userId]) ? remoteThreads[userId] : []).forEach((message) => {
     if (message.sender !== "user" || previousKeys.has(getNotificationMessageKey(message))) return;
     const messageId = getNotificationMessageKey(message);
     window.notifyPlatformEvent?.({
      id: `admin-message:${user?.firebaseUid || userId}:${messageId}`,
      title: "New Customer Service message",
       message: `Account ID: ${user?.accountId || "-"}\nAccount Name: ${user?.name || "User"}\n${String(message.text || "Sent an attachment").slice(0, 100)}`,
      sound: "message",
       vibrate: true,
      onClick: () => {
       activeAdminCsUserId = userId;
       showPage("adminPage");
       switchAdminTab("cs");
       renderAdminCsAll();
      }
     });
    });
   });

   const oldLuckyIds = new Set((Array.isArray(previousState.luckyOrderEvents) ? previousState.luckyOrderEvents : []).map((event) => event.id));
   (Array.isArray(remoteState.luckyOrderEvents) ? remoteState.luckyOrderEvents : []).forEach((event) => {
    if (!event.id || oldLuckyIds.has(event.id)) return;
    const user = (Array.isArray(remoteState.users) ? remoteState.users : []).find((item) => item.id === event.userId);
    if (user && typeof window.notifyAdminUserAction === "function") {
     window.notifyAdminUserAction(user, { id: event.id, type: "lucky_order", orderNum: event.orderNum });
    } else {
     window.notifyPlatformEvent?.({
      id: `admin-lucky:${event.id}`,
      title: "Lucky Order assigned",
      message: `Account ID: ${event.accountId || "-"}\nAccount Name: ${event.userName || "User"}\nOrder #${event.orderNum}`,
      sound: "lucky",
      vibrate: true
     });
    }
   });

   const previousRequests = new Map((Array.isArray(previousState.txRequests) ? previousState.txRequests : []).map((request) => [request.id, request]));
   (Array.isArray(remoteState.txRequests) ? remoteState.txRequests : []).forEach((request) => {
    if (!request?.id || previousRequests.has(request.id) || request.status !== "pending") return;
    const user = (Array.isArray(remoteState.users) ? remoteState.users : []).find((item) => item.id === request.userId);
    if (!user || typeof window.notifyAdminUserAction !== "function") return;
    window.notifyAdminUserAction(user, {
     id: request.id,
     type: request.type === "withdraw" ? "withdrawal_request" : "deposit_request",
     amount: request.amount
    });
   });

   const previousUsers = Array.isArray(previousState.users) ? previousState.users : [];
   (Array.isArray(remoteState.users) ? remoteState.users : []).forEach((user) => {
    const previousUser = previousUsers.find((item) => item.firebaseUid === user.firebaseUid || item.id === user.id);
    const previousOrderIds = new Set((Array.isArray(previousUser?.demoFinanceOrders) ? previousUser.demoFinanceOrders : []).map((order) => order.id));
    (Array.isArray(user.demoFinanceOrders) ? user.demoFinanceOrders : []).forEach((order) => {
     if (!order?.id || previousOrderIds.has(order.id)) return;
     window.notifyAdminUserAction?.(user, {
      id: order.id,
      type: "finance_order",
      asset: order.asset,
      side: order.side,
      quantity: order.quantity,
      price: order.orderPrice
     });
    });
    const previousMarketBetIds = new Set((Array.isArray(previousUser?.demoMarketBets) ? previousUser.demoMarketBets : []).map((bet) => bet.id));
    (Array.isArray(user.demoMarketBets) ? user.demoMarketBets : []).forEach((bet) => {
      if (!bet?.id || previousMarketBetIds.has(bet.id)) return;
      window.notifyAdminUserAction?.(user, {
       id: bet.id,
       type: "finance_order",
       asset: bet.asset,
       side: bet.prediction,
       quantity: bet.stake,
       price: bet.openPrice
      });
    });
   });
  } else if (currentSessionUserId) {
   const userId = currentSessionUserId;
   const previousKeys = new Set((Array.isArray(previousThreads[userId]) ? previousThreads[userId] : []).map(getNotificationMessageKey));
   (Array.isArray(remoteThreads[userId]) ? remoteThreads[userId] : []).forEach((message) => {
    if (message.sender !== "admin" || previousKeys.has(getNotificationMessageKey(message))) return;
    const messageId = getNotificationMessageKey(message);
    window.notifyPlatformEvent?.({
     id: `user-cs:${messageId}`,
     title: "Customer Service replied",
     message: String(message.text || "New support reply").slice(0, 120),
     sound: "message",
     onClick: () => showPage("supportPage")
    });
   });
  }

  if (currentSessionUserId) {
   const previousRequests = new Map((Array.isArray(previousState.txRequests) ? previousState.txRequests : []).map((request) => [request.id, request]));
   (Array.isArray(remoteState.txRequests) ? remoteState.txRequests : []).forEach((request) => {
    if (request.userId !== currentSessionUserId || request.status !== "approved" || previousRequests.get(request.id)?.status === "approved") return;
    window.notifyPlatformEvent?.({
     id: `user-approval:${request.firebaseUid || currentSessionUserId}:${request.id}`,
     title: request.type === "deposit" ? "Deposit approved" : "Withdrawal approved",
     message: `${formatMoney(request.approvedAmount || request.amount)} has been approved.`,
     sound: "approved",
     vibrate: true
    });
   });
   const previousTotal = (Array.isArray(previousState.txRequests) ? previousState.txRequests : [])
    .filter((request) => request.userId === currentSessionUserId && request.type === "deposit" && request.status === "approved")
    .reduce((sum, request) => sum + Math.max(0, Number(request.approvedAmount ?? request.amount) || 0), 0);
   const nextTotal = (Array.isArray(remoteState.txRequests) ? remoteState.txRequests : [])
    .filter((request) => request.userId === currentSessionUserId && request.type === "deposit" && request.status === "approved")
    .reduce((sum, request) => sum + Math.max(0, Number(request.approvedAmount ?? request.amount) || 0), 0);
   const previousTier = window.getVipTierInfo?.(previousTotal);
   const nextTier = window.getVipTierInfo?.(nextTotal);
   if (previousTier && nextTier && nextTier.index > previousTier.index) {
    window.notifyPlatformEvent?.({
     id: `vip-level:${currentSessionUserId}:${nextTier.index}`,
     title: t("vip_level_up"),
     message: String(nextTier.name || t("vip_level_up")),
     sound: "vip",
     vibrate: true
    });
   }
  }
 }

 let lastRemoteSnapshot = "";
 let firebasePollBackoffUntil = 0;
 let lastPollErrorAt = 0;
async function pollFirebaseState() {
 if (window.TB_SCOPED_FIREBASE_READY) return;
 const cfg = window.TB_FIREBASE_CONFIG;
 if (!cfg || !cfg.databaseURL) return;
 const authUser = window.TB_FIREBASE_AUTH?.currentUser;
 if (!authUser) {
  window.TB_FIREBASE_SYNC_STATUS = "local";
  return;
 }
 if (Date.now() < firebasePollBackoffUntil) return;

 const activeTag = document.activeElement ? document.activeElement.tagName : "";
 if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") return;

 try {
  const baseUrl = String(cfg.databaseURL).replace(/\/+$/, "");
  const token = await authUser.getIdToken();
  const res = await fetch(`${baseUrl}/tb_platform_state_v3.json`, {
   cache: "no-store",
   headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
   if (res.status === 401 || res.status === 403) firebasePollBackoffUntil = Date.now() + 60000;
   throw new Error(`Firebase returned HTTP ${res.status}`);
  }
  window.TB_FIREBASE_SYNC_STATUS = "connected";
  const remoteData = await res.json();
  if (!remoteData || typeof remoteData !== "object") return;

  const snap = JSON.stringify(remoteData);
  if (snap && snap !== lastRemoteSnapshot) {
   const hasNotificationBaseline = Boolean(lastRemoteSnapshot);
   if (hasNotificationBaseline) notifyRemoteChanges(appState, remoteData);
   lastRemoteSnapshot = snap;
   const currentSnap = JSON.stringify(appState);
   if (snap !== currentSnap) {
    appState = {
     ...appState,
     ...remoteData,
     users: Array.isArray(remoteData.users) && remoteData.users.length > 0
      ? remoteData.users
      : (Array.isArray(appState.users) ? appState.users : []),
     txRequests: Array.isArray(remoteData.txRequests)
      ? remoteData.txRequests
      : (Array.isArray(appState.txRequests) ? appState.txRequests : []),
     messages: remoteData.messages && typeof remoteData.messages === "object"
      ? Object.fromEntries(Object.entries(remoteData.messages).map(([userId, messages]) => [
       userId,
       typeof window.normalizeChatMessages === "function"
        ? window.normalizeChatMessages(messages)
        : messages
      ]))
      : (appState.messages && typeof appState.messages === "object" ? appState.messages : {})
    };
    if (typeof STORAGE_KEYS !== "undefined" && STORAGE_KEYS.state) {
     localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(appState));
    }
    if (typeof window.syncAllUI === "function") {
     window.syncAllUI();
    }
   }
  }
 } catch (error) {
  window.TB_FIREBASE_SYNC_STATUS = "error";
  if (Date.now() - lastPollErrorAt >= 60000) {
   lastPollErrorAt = Date.now();
   console.error("Firebase live state could not be refreshed:", error);
  }
 }
}

document.addEventListener("DOMContentLoaded", () => {
 if (typeof renderFirebaseStatusBadge === "function") renderFirebaseStatusBadge();
 if (window.TB_SCOPED_FIREBASE_READY) return;
 let pollingBusy = false;
 setInterval(async () => {
  if (pollingBusy) return;
  pollingBusy = true;
  try {
   if (typeof renderFirebaseStatusBadge === "function") renderFirebaseStatusBadge();
   if (typeof pollFirebaseState === "function") await pollFirebaseState();
  } finally {
   pollingBusy = false;
  }
 }, 15000);
});
})();
;
// Part 4G Complete Update: Withdraw Name/Amount Order, Bound/Temp Bank,
// Line-by-Line CS Auto-Send, 4-Button Clean History & Booking Order Modal
(function () {
 if (window.__TB_EXT_4G_COMPLETE_LOADED__) return;
 window.__TB_EXT_4G_COMPLETE_LOADED__ = true;

 document.getElementById("tb4gUserDualHistory")?.remove();

 const HOTEL_ITEMS = [
  {
   name: "Grand Horizon Sky Hotel",
   price: "$420.00",
   commission: "$18.50",
   img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80"
  },
  {
   name: "Azure Bay Resort & Spa",
   price: "$680.00",
   commission: "$29.00",
   img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
  },
  {
   name: "Imperial Heritage Palace",
   price: "$540.00",
   commission: "$23.40",
   img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80"
  },
  {
   name: "Emerald Garden Suites",
   price: "$310.00",
   commission: "$13.20",
   img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80"
  },
  {
   name: "Royal Orchid Panorama",
   price: "$790.00",
   commission: "$34.80",
   img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80"
  }
 ];
 const GOOD_REVIEWS = [
  "အခန်းသန့်ရှင်းသပ်ရပ်ပြီး ဝန်ဆောင်မှု အလွန်ကောင်းမွန်ပါသည်။",
  "တည်နေရာကောင်းမွန်ပြီး ခရီးသွားရန် အလွန်အဆင်ပြေပါသည်။",
  "ဝန်ထမ်းများ ဖော်ရွေပြီး ဘွတ်ကင်အတွေ့အကြုံ စိတ်ကျေနပ်ဖွယ် ကောင်းပါသည်။",
  "အေးချမ်းတိတ်ဆိတ်ပြီး အနားယူရန် အကောင်းဆုံး ဟိုတယ်တစ်ခု ဖြစ်ပါသည်။",
  "ဈေးနှုန်းနှင့် ဝန်ဆောင်မှု မျှတပြီး နောက်ထပ်လည်း ထပ်မံရွေးချယ်ပါမည်။"
 ];

 const style = document.createElement("style");
 style.textContent = `
  .tb-4g-toolbar { display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin:10px 0; }
  .tb-4g-input, .tb-4g-select { padding:6px 10px; border-radius:8px; border:1px solid #d0d7de; background:#fff; color:#111; font-size:13px; }
  .tb-4g-pill { display:inline-block; padding:3px 9px; border-radius:999px; font-size:11px; font-weight:700; }
  .tb-4g-partial { background:#fff4e5; color:#9a4e00; border:1px solid #f5c27b; }
  .tb-4g-approved { background:#e7f8ee; color:#137333; border:1px solid #b7e1c4; }
  .tb-4g-rejected { background:#fce8e6; color:#c5221f; border:1px solid #f6aea9; }
  .tb-4g-pending { background:#f1f3f4; color:#3c4043; border:1px solid #dadce0; }
  .tb-4g-tabs { display:flex; gap:8px; margin:8px 0 12px; flex-wrap:wrap; }
  .tb-4g-tab-btn { padding:7px 12px; border-radius:8px; border:1px solid #d0d7de; background:#f8f9fa; color:#111; cursor:pointer; font-size:13px; font-weight:600; }
  .tb-4g-tab-btn.active { background:#1a73e8; color:#fff; border-color:#1a73e8; }
  .tb-4g-box { border:1px solid #e0e4e8; border-radius:10px; padding:12px; margin-top:10px; background:#fff; color:#111; }
  .tb-4g-list-item { padding:8px 0; border-bottom:1px solid #eef1f4; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; }
  .tb-4g-list-item:last-child { border-bottom:none; }
  .tb-4g-mode-row { display:flex; gap:8px; flex-wrap:wrap; margin:8px 0; }
  .tb-4g-mode-btn { padding:7px 12px; border-radius:8px; border:1px solid #4b5563; background:#1f2937; color:#f9fafb; cursor:pointer; font-size:12px; font-weight:600; }
  .tb-4g-mode-btn.active { background:#2563eb; border-color:#2563eb; color:#fff; }
  .tb-4g-temp-fields { display:none; flex-direction:column; gap:8px; margin:8px 0; padding:10px; border-radius:8px; border:1px solid #374151; background:rgba(17,24,39,0.55); }
  .tb-4g-temp-fields.show { display:flex; }
  .tb-4g-temp-fields input, .tb-4g-temp-fields select { width:100%; box-sizing:border-box; padding:8px 10px; border-radius:8px; border:1px solid #4b5563; background:#111827; color:#fff; font-size:13px; }
  #tb4gBookingModalBackdrop { position:fixed; inset:0; z-index:9998; background:rgba(2,6,23,0.78); display:none; align-items:center; justify-content:center; padding:14px; overflow-y:auto; }
  #tb4gBookingModalBackdrop.open { display:flex; }
  .tb-4g-booking-card { width:100%; max-width:460px; border-radius:16px; background:linear-gradient(160deg,#0f172a 0%,#1e293b 55%,#172554 100%); color:#f8fafc; border:1px solid rgba(251,191,36,0.35); box-shadow:0 24px 60px rgba(0,0,0,0.65); padding:16px; }
  .tb-4g-hotel-img { width:100%; height:180px; object-fit:cover; border-radius:12px; border:1px solid rgba(255,255,255,0.14); }
  .tb-4g-hotel-meta { display:flex; justify-content:space-between; gap:10px; margin-top:10px; padding:10px 12px; border-radius:10px; background:rgba(15,23,42,0.72); border:1px solid rgba(148,163,184,0.2); font-size:13px; }
  .tb-4g-stars { display:flex; gap:8px; margin:8px 0 4px; align-items:center; }
  .tb-4g-star-btn { font-size:28px; line-height:1; background:none; border:none; cursor:pointer; color:#64748b; padding:2px 4px; transition:transform 0.12s ease, color 0.12s ease; }
  .tb-4g-star-btn.active { color:#fbbf24; transform:scale(1.08); }
  .tb-4g-reviews-box { margin-top:10px; display:flex; flex-direction:column; gap:6px; }
  .tb-4g-review-opt { text-align:left; padding:8px 10px; border-radius:9px; border:1px solid rgba(148,163,184,0.28); background:rgba(15,23,42,0.65); color:#e2e8f0; font-size:12px; cursor:pointer; }
  .tb-4g-review-opt.selected { border-color:#fbbf24; background:rgba(251,191,36,0.18); color:#fef08a; font-weight:600; }
  .tb-4g-booking-warn { margin-top:8px; font-size:12px; color:#fca5a5; min-height:18px; }
  .tb-4g-booking-actions { display:flex; gap:10px; margin-top:12px; }
  .tb-4g-btn-reject { flex:1; padding:10px 12px; border-radius:10px; border:1px solid rgba(248,113,113,0.45); background:#7f1d1d; color:#fef2f2; font-weight:700; cursor:pointer; }
  .tb-4g-btn-approve { flex:1; padding:10px 12px; border-radius:10px; border:none; background:linear-gradient(135deg,#f59e0b,#eab308); color:#0f172a; font-weight:800; cursor:pointer; }
  @media (max-width: 768px) {
   .tb-4g-toolbar, .tb-4g-tabs { flex-direction: column; align-items: stretch; }
   .tb-4g-input, .tb-4g-select, .tb-4g-tab-btn { width: 100%; box-sizing: border-box; }
   .tb-4g-box { overflow-x: auto; padding: 10px; }
   .tb-4g-box table { min-width: 600px; font-size: 12px; }
  }
 `;
 document.head.appendChild(style);

 function formatDateTimeNow() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
 }

 function safeMoney(v) {
  const n = Number(v) || 0;
  return typeof window.formatMoney === "function" ? window.formatMoney(n) : `$${n.toFixed(2)}`;
 }

 function esc(s) {
  const str = String(s ?? "");
  return typeof window.escapeHtml === "function"
   ? window.escapeHtml(str)
   : str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
 }

 function getActiveUserSafe() {
  if (typeof window.getActiveUser === "function") {
   const u = window.getActiveUser();
   if (u) return u;
  }
  return window.currentUser || window.activeUser || window.loggedInUser || (typeof getCurrentUser === "function" ? getCurrentUser() : null) || null;
 }

 function getBoundBankInfo(user) {
  if (!user || typeof user !== "object") return { bankType: "", accountNo: "", hasBound: false };
  const boundBank = user.boundBank && typeof user.boundBank === "object" ? user.boundBank : {};
  const bankType = String(
   boundBank.bankName || boundBank.bankType || user.bankType || user.bankName ||
   user.boundBankType || (typeof user.boundBank === "string" ? user.boundBank : "") ||
   user.bank?.bankType || user.bank?.name || ""
  ).trim();
  const accountNo = String(
   boundBank.accountNumber || boundBank.accountNo || user.bankAccount || user.bankAccountNo ||
   user.bankNumber || user.accountNo || user.accountNumber || user.boundAccount ||
   user.bank?.accountNo || user.bank?.number || ""
  ).trim();
  return {
   bankType,
   accountNo,
   hasBound: Boolean(bankType && accountNo)
  };
 }

 function getTransactionBankFields(kind, user = getActiveUserSafe()) {
  const modal = document.getElementById(kind === "deposit" ? "depositModal" : "withdrawModal");
  const bound = getBoundBankInfo(user);
  const mode = modal?.dataset?.tbBankMode || (bound.hasBound ? "bound" : "temp");
  if (mode === "bound" && bound.hasBound) return { mode, bankType: bound.bankType, accountNo: bound.accountNo };
  const typeId = kind === "deposit" ? "depositMethod" : "withdrawBankType";
  const accountId = kind === "deposit" ? "depositAccountNumber" : "withdrawAccountNumber";
  return {
   mode: "temp",
   bankType: String(document.getElementById(typeId)?.value || "").trim(),
   accountNo: String(document.getElementById(accountId)?.value || "").trim()
  };
 }
 window.getTransactionBankFields = getTransactionBankFields;

 function configureTransactionBankForm(kind, resetMode = false) {
  const modal = document.getElementById(kind === "deposit" ? "depositModal" : "withdrawModal");
  const modeWrap = document.getElementById(kind === "deposit" ? "depositBankMode" : "withdrawBankMode");
  const typeInput = document.getElementById(kind === "deposit" ? "depositMethod" : "withdrawBankType");
  const accountInput = document.getElementById(kind === "deposit" ? "depositAccountNumber" : "withdrawAccountNumber");
  if (!modal || !modeWrap || !typeInput || !accountInput) return;

  const bound = getBoundBankInfo(getActiveUserSafe());
  const initialMode = resetMode || !modal.dataset.tbBankMode
   ? (bound.hasBound ? "bound" : "temp")
   : modal.dataset.tbBankMode;
  const mode = bound.hasBound ? initialMode : "temp";
  modal.dataset.tbBankMode = mode;

  const boundButton = modeWrap.querySelector("[data-mode='bound']");
  const tempButton = modeWrap.querySelector("[data-mode='temp']");
  if (boundButton) {
   boundButton.hidden = !bound.hasBound;
   boundButton.classList.toggle("active", mode === "bound");
  }
  if (tempButton) tempButton.classList.toggle("active", mode === "temp");

  if (!modeWrap.dataset.bound) {
   modeWrap.dataset.bound = "1";
   modeWrap.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
     const currentBound = getBoundBankInfo(getActiveUserSafe());
     const previousMode = modal.dataset.tbBankMode || "temp";
     const nextMode = button.dataset.mode === "bound" && currentBound.hasBound ? "bound" : "temp";
     if (previousMode === "temp") {
      modal.dataset.tempBankType = typeInput.value;
      modal.dataset.tempAccountNo = accountInput.value;
     }
     if (nextMode === "temp") {
      typeInput.value = modal.dataset.tempBankType || "";
      accountInput.value = modal.dataset.tempAccountNo || "";
     }
     modal.dataset.tbBankMode = nextMode;
     configureTransactionBankForm(kind);
    });
   });
  }

  const isBound = mode === "bound" && bound.hasBound;
  if (isBound) {
   if (![...typeInput.options].some((option) => option.value === bound.bankType)) {
    typeInput.add(new Option(bound.bankType, bound.bankType));
   }
   typeInput.value = bound.bankType;
   accountInput.value = bound.accountNo;
  }
  typeInput.disabled = isBound;
  accountInput.readOnly = isBound;
 }
 window.configureTransactionBankForm = configureTransactionBankForm;

 function ensureUserHistoryArrays(user) {
  if (!user || typeof user !== "object") return;
  user.history = Array.isArray(user.history) ? user.history : [];
  user.depositHistory = Array.isArray(user.depositHistory) ? user.depositHistory : [];
  user.withdrawHistory = Array.isArray(user.withdrawHistory) ? user.withdrawHistory : [];
  user.profitHistory = Array.isArray(user.profitHistory) ? user.profitHistory : [];
  user.bookingProfitHistory = Array.isArray(user.bookingProfitHistory) ? user.bookingProfitHistory : user.profitHistory;
  user.txHistory = Array.isArray(user.txHistory) ? user.txHistory : [];

  if (user.depositHistory.length === 0 && user.withdrawHistory.length === 0 && user.profitHistory.length === 0 && user.history.length > 0) {
   user.history.forEach((h) => {
    const txt = String(h?.text || h?.label || "");
    const lower = txt.toLowerCase();
    const kind = String(h?.kind || h?.type || "").toLowerCase();
    if (kind === "deposit" || lower.includes("deposit") || txt.includes("ငွေသွင်း")) {
     user.depositHistory.push(h);
    } else if (kind === "withdraw" || lower.includes("withdraw") || txt.includes("ငွေထုတ်")) {
     user.withdrawHistory.push(h);
    } else if (kind === "profit" || kind === "booking" || lower.includes("profit") || lower.includes("booking") || lower.includes("commission") || txt.includes("အမြတ်") || txt.includes("ဘွတ်ကင်")) {
     user.profitHistory.push(h);
    }
   });
  }
 }

 function pushCategorizedLog(user, category, entry) {
  if (!user) return;
  ensureUserHistoryArrays(user);
  const item = {
   id: entry.id || ("LOG-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6)),
   ts: entry.ts || formatDateTimeNow(),
   kind: category,
   amount: Number(entry.amount) || 0,
   method: entry.method || "-",
   accountNo: entry.accountNo || "-",
   status: entry.status || (category === "profit" ? "approved" : "pending"),
   text: entry.text || ""
  };

  user.history.unshift(item);
  if (category === "deposit") {
   user.depositHistory.unshift(item);
   user.txHistory.unshift(item);
  } else if (category === "withdraw") {
   user.withdrawHistory.unshift(item);
   user.txHistory.unshift(item);
  } else {
   user.profitHistory.unshift(item);
   if (!Array.isArray(user.bookingProfitHistory)) user.bookingProfitHistory = user.profitHistory;
   if (user.bookingProfitHistory !== user.profitHistory) user.bookingProfitHistory.unshift(item);
  }
  return item;
 }

 // Change pending status ONLY when balance actually increases (deposit) or decreases (withdraw)
 function syncUserTxStatusByBalance(user) {
  if (!user) return;
  ensureUserHistoryArrays(user);
  const curBal = Number(user.balance) || 0;
  if (user.__tbLastBalance === undefined) {
   user.__tbLastBalance = curBal;
   return;
  }
  const prevTracked = Number(user.__tbLastBalance) || 0;
  const diff = Number((curBal - prevTracked).toFixed(2));
  if (Math.abs(diff) < 1e-9) return;

  if (diff > 0) {
   const pendingDep = user.depositHistory.find((it) => String(it.status || "pending").toLowerCase() === "pending");
   if (pendingDep) {
    pendingDep.status = "approved";
    pendingDep.text = `ငွေသွင်းအောင်မြင်သွားပါသည်။ (${safeMoney(pendingDep.amount || diff)})`;
   }
  } else if (diff < 0) {
   const pendingWd = user.withdrawHistory.find((it) => String(it.status || "pending").toLowerCase() === "pending");
   if (pendingWd) {
    pendingWd.status = "approved";
    pendingWd.text = `ငွေထုတ်အောင်မြင်ပါသည်။ (${safeMoney(pendingWd.amount || Math.abs(diff))})`;
   }
  }
  user.__tbLastBalance = curBal;
 }

 function formatHistoryDisplayText(item) {
  const kind = String(item?.kind || item?.type || "").toLowerCase();
  const raw = String(item?.text || item?.label || "");
  const lower = raw.toLowerCase();
  const isWithdraw = kind === "withdraw" || lower.includes("withdraw") || raw.includes("ငွေထုတ်");
  const isDeposit = kind === "deposit" || lower.includes("deposit") || raw.includes("ငွေသွင်း");
  const st = String(item?.status || "pending").toLowerCase();

  if (isDeposit) {
   if (st === "approved" || raw.includes("ငွေသွင်းအောင်မြင်သွားပါသည်။")) {
    return item?.amount ? `ငွေသွင်းအောင်မြင်သွားပါသည်။ (${safeMoney(item.amount)})` : "ငွေသွင်းအောင်မြင်သွားပါသည်။";
   }
   return "ငွေသွင်းတောင်းဆိုထားပါသည် ခေတ္တစောင့်ဆိုင်းပါ";
  }

  if (isWithdraw) {
   if (st === "approved" || raw.includes("ငွေထုတ်အောင်မြင်ပါသည်။")) {
    return item?.amount ? `ငွေထုတ်အောင်မြင်ပါသည်။ (${safeMoney(item.amount)})` : "ငွေထုတ်အောင်မြင်ပါသည်။";
   }
   return "ငွေထုတ်တောင်းဆိုထားပါသည် ခေတ္တစောင့်ဆိုင်းပါ";
  }

  return raw.replace(/\(Pending Admin\)/gi, "").replace(/Pending Admin/gi, "").trim();
 }

 function showRequestPlacedAlert(kind, amount) {
  const amtNum = Number(amount) || 0;
  const usdAmount = amtNum.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const mmDigits = "၀၁၂၃၄၅၆၇၈၉";
  const myanmarAmount = usdAmount.replace(/\d/g, (digit) => mmDigits[Number(digit)]);
  const action = kind === "withdraw" ? "ထုတ်ယူရန်" : "ပေးသွင်းရန်";
  const message = `ဒေါ်လာ ${myanmarAmount} (USD ${usdAmount}) ${action} တောင်းဆိုမှုကို ပေးပို့ထားပါသည်။`;

  window.showCenterRoundedAlert?.("ငွေပေးချေခြင်း", message);
  const statusTag = document.getElementById("centerRoundedStatusTag");
  if (statusTag) statusTag.textContent = "တောင်းဆိုချက် ပေးပို့ပြီးပါပြီ";
  document.getElementById("centerRoundedOkButton")?.classList.add("hidden");
  document.getElementById("centerRoundedContinueButton")?.classList.remove("hidden");
 }

 function configureWithdrawModalLayout() {
  configureTransactionBankForm("withdraw");
 }

 function buildFormattedRequestText({ kind = "deposit", accountName = "", bankType = "", accountNo = "", amount = "", user = {}, timestamp = formatDateTimeNow() }) {
  const header = kind === "withdraw" ? "Withdrawal Request" : "Deposit Request";
  const accName = String(accountName || user?.name || user?.fullName || user?.username || "User").trim();
  const accountId = String(user?.accountId || "-").trim();
  const cleanAmt = String(amount ?? "").trim();
  const amountNumber = Number(cleanAmt);
  const amountText = Number.isFinite(amountNumber) ? amountNumber.toFixed(2) : cleanAmt;
  const formattedAmt = /usd|\$/i.test(amountText) ? amountText : `${amountText} USD`;

  return [
   header,
   `Account Name: ${accName}`,
   `Account ID: ${accountId}`,
   `Bank Type: ${bankType || "-"}`,
   `Account Number: ${accountNo || "-"}`,
   `Amount: ${formattedAmt}`,
   String(timestamp || formatDateTimeNow())
  ].join("\n");
 }

 function appendLineByLineCsMessage(formattedMsg, user, timestamp = formatDateTimeNow()) {
  if (!formattedMsg || !user || !user.id) return;
  appState.messages = appState.messages || {};
  appState.messages[user.id] = Array.isArray(appState.messages[user.id]) ? appState.messages[user.id] : [];
  const message = {
   id: window.makePlatformEventId?.("MSG") || `MSG-${Date.now()}`,
   sender: "user",
   text: formattedMsg,
   time: timestamp
  };
  appState.messages[user.id].push(message);
  if (typeof window.renderSupportMessages === "function") window.renderSupportMessages();
  if (typeof window.renderAdminCsMessages === "function") window.renderAdminCsMessages();
  if (typeof window.renderAdminCsList === "function") window.renderAdminCsList();
  window.updateServiceNavBadges?.();
  if (isAdminLoggedIn && typeof window.notifyPlatformEvent === "function") {
   window.notifyPlatformEvent({
    id: `admin-message:${message.id}`,
    title: "New Customer Service message",
    message: `${user.name}: ${formattedMsg.split("\n")[0]}`,
    sound: "message",
    onClick: () => {
     activeAdminCsUserId = user.id;
     showPage("adminPage");
     switchAdminTab("cs");
     renderAdminCsAll();
    }
   });
  }
 }

 function continueTransactionToSupport() {
  const request = pendingTransactionSupportRequest;
  if (!request) {
   window.closeCenterRoundedAlert?.();
   return;
  }
  const user = getActiveUserSafe();
  if (!user || user.id !== request.userId) {
   window.showCenterRoundedAlert?.("Customer Service", "Please sign in with the account that submitted this request.", true);
   return;
  }

  pendingTransactionSupportRequest = null;
  window.closeCenterRoundedAlert?.();
  showPage("supportPage");
  startCustomerServiceChat();
  const timestamp = formatDateTimeNow();
  const message = buildFormattedRequestText({ ...request, user, timestamp });
  appendLineByLineCsMessage(message, user, timestamp);
 }
 window.continueTransactionToSupport = continueTransactionToSupport;

 const origSubmitDeposit = window.submitDeposit;
 window.submitDeposit = function (...args) {
  const user = getActiveUserSafe();
  const { bankType, accountNo } = getTransactionBankFields("deposit", user);
  const amt = Number(document.getElementById("depositAmount")?.value || 0);

  let res;
  window.__TB_SUPPRESS_TRANSACTION_SAVE__ = true;
  try {
   res = typeof origSubmitDeposit === "function" ? origSubmitDeposit.apply(this, args) : undefined;
  } finally {
   window.__TB_SUPPRESS_TRANSACTION_SAVE__ = false;
  }
  if (res !== true || !user) return res;

  ensureUserHistoryArrays(user);
  pushCategorizedLog(user, "deposit", {
   ts: formatDateTimeNow(),
   amount: amt,
   method: bankType,
   accountNo,
   status: "pending",
   text: "ငွေသွင်းတောင်းဆိုထားပါသည် ခေတ္တစောင့်ဆိုင်းပါ"
  });
  user.__tbLastBalance = Number(user.balance) || 0;
  pendingTransactionSupportRequest = {
   kind: "deposit",
   userId: user.id,
   bankType,
   accountNo,
   amount: amt
  };
  if (typeof window.saveState === "function") window.saveState();
  showRequestPlacedAlert("deposit", amt);
  renderDedicatedHistoryPage();
  return true;
 };

 const origSubmitWithdraw = window.submitWithdraw;
 window.submitWithdraw = async function (...args) {
  configureWithdrawModalLayout();
  const user = getActiveUserSafe();
  const { bankType, accountNo } = getTransactionBankFields("withdraw", user);
  const amt = Number(document.getElementById("withdrawAmount")?.value || 0);
  if (user) {
    const activeOrders = Number(user.completedOrders) || 0;
    if (activeOrders > 0 && activeOrders < 30) {
      const errEl = document.getElementById("withdrawErr") || wModal?.querySelector(".error-text");
      if (errEl) errEl.textContent = `Complete all 30/30 orders before withdrawing (${activeOrders}/30 completed).`;
      return false;
    }
  }
  let submitResult;
  window.__TB_SUPPRESS_TRANSACTION_SAVE__ = true;
  try {
   submitResult = typeof origSubmitWithdraw === "function" ? origSubmitWithdraw.apply(this, args) : false;
  } finally {
   window.__TB_SUPPRESS_TRANSACTION_SAVE__ = false;
  }
  const res = await submitResult;
  if (res !== true) return res;

  if (user) {
   ensureUserHistoryArrays(user);
   pushCategorizedLog(user, "withdraw", {
    ts: formatDateTimeNow(),
    amount: amt,
    method: bankType || "-",
    accountNo: accountNo || "-",
    status: "pending",
    text: "ငွေထုတ်တောင်းဆိုထားပါသည် ခေတ္တစောင့်ဆိုင်းပါ"
   });
   user.__tbLastBalance = Number(user.balance) || 0;

   pendingTransactionSupportRequest = {
    kind: "withdraw",
    userId: user.id,
    bankType: bankType || "-",
    accountNo: accountNo || "-",
    amount: amt
   };
   if (typeof window.saveState === "function") window.saveState();
   showRequestPlacedAlert("withdraw", amt);
   renderDedicatedHistoryPage();
  }
  return true;
 };

 // Booking Order Modal (Hotel Image + 1-5 Gold Stars + 5 Goode Reviews + Reject/Approve)
 function ensureBookingOrderModal() {
  if (document.getElementById("tb4gBookingModalBackdrop")) return;

  const backdrop = document.createElement("div");
  backdrop.id = "tb4gBookingModalBackdrop";
  backdrop.innerHTML = `
   <div class="tb-4g-booking-card" role="dialog" aria-modal="true">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
     <strong style="font-size:15px;">Booking Order</strong>
     <span id="tb4gBookingStepBadge" style="font-size:12px;color:#fbbf24;font-weight:700;"></span>
    </div>
    <img id="tb4gHotelImg" class="tb-4g-hotel-img" alt="Hotel" />
    <div style="margin-top:10px;font-weight:700;font-size:15px;" id="tb4gHotelName"></div>
    <div class="tb-4g-hotel-meta">
     <span>ဈေးနှုန်း: <strong id="tb4gHotelPrice"></strong></span>
     <span>ကော်မရှင်: <strong id="tb4gHotelComm" style="color:#4ade80;"></strong></span>
    </div>

    <div style="margin-top:12px;font-size:13px;font-weight:600;">ကြယ်သတ်မှတ်ချက် (၁ - ၅ ပွင့်)</div>
    <div class="tb-4g-stars" id="tb4gStarRow">
     <button type="button" class="tb-4g-star-btn" data-star="1">★</button>
     <button type="button" class="tb-4g-star-btn" data-star="2">★</button>
     <button type="button" class="tb-4g-star-btn" data-star="3">★</button>
     <button type="button" class="tb-4g-star-btn" data-star="4">★</button>
     <button type="button" class="tb-4g-star-btn" data-star="5">★</button>
    </div>

    <div style="margin-top:10px;font-size:13px;font-weight:600;">Goode Reviews (မှတ်ချက် ၅ ခုထဲမှ တစ်ခု ရွေးချယ်ပါ)</div>
    <div class="tb-4g-reviews-box" id="tb4gReviewsList"></div>

    <div class="tb-4g-booking-warn" id="tb4gBookingWarn"></div>
    <div class="tb-4g-booking-actions">
     <button type="button" id="tb4gRejectBookingBtn" class="tb-4g-btn-reject">ငြင်းပယ်မည်</button>
     <button type="button" id="tb4gApproveBookingBtn" class="tb-4g-btn-approve">အတည်ပြုပါ</button>
    </div>
   </div>
  `;
  document.body.appendChild(backdrop);

  let selectedStar = 0;
  let selectedReview = "";
  let hotelIndex = 0;

  function paintStars() {
   backdrop.querySelectorAll(".tb-4g-star-btn").forEach((b) => {
    const val = Number(b.dataset.star || 0);
    b.classList.toggle("active", selectedStar > 0 && val <= selectedStar);
   });
  }

  function populateModalContent() {
   const user = getActiveUserSafe();
   const curOrders = Number(user?.completedOrders ?? user?.ordersCompleted ?? 1);
   const targetOrders = Number(user?.totalOrders ?? 30);
   const item = HOTEL_ITEMS[hotelIndex % HOTEL_ITEMS.length];

   selectedStar = 0;
   selectedReview = "";
   paintStars();

   const badge = document.getElementById("tb4gBookingStepBadge");
   const img = document.getElementById("tb4gHotelImg");
   const nameEl = document.getElementById("tb4gHotelName");
   const priceEl = document.getElementById("tb4gHotelPrice");
   const commEl = document.getElementById("tb4gHotelComm");
   const revBox = document.getElementById("tb4gReviewsList");
   const warnEl = document.getElementById("tb4gBookingWarn");

   if (badge) badge.textContent = `${curOrders}/${targetOrders}`;
   if (img) {
    const fallbackHotel = HOTEL_ITEMS[(hotelIndex + 1) % HOTEL_ITEMS.length];
    if (typeof window.TB_SET_HOTEL_IMAGE === "function") {
     window.TB_SET_HOTEL_IMAGE(img, item.img, fallbackHotel.img);
    } else {
     img.src = item.img;
    }
   }
   if (nameEl) nameEl.textContent = item.name;
   if (priceEl) priceEl.textContent = item.price;
   if (commEl) commEl.textContent = item.commission;
   if (warnEl) warnEl.textContent = "";

   if (revBox) {
    revBox.innerHTML = GOOD_REVIEWS.map((txt, idx) =>
     `<button type="button" class="tb-4g-review-opt" data-rev-idx="${idx}">${esc(txt)}</button>`
    ).join("");

    revBox.querySelectorAll(".tb-4g-review-opt").forEach((optBtn) => {
     optBtn.addEventListener("click", () => {
      const idx = Number(optBtn.dataset.revIdx || 0);
      selectedReview = GOOD_REVIEWS[idx] || "";
      revBox.querySelectorAll(".tb-4g-review-opt").forEach((x) => x.classList.toggle("selected", x === optBtn));
      if (warnEl) warnEl.textContent = "";
     });
    });
   }
  }

  backdrop.querySelectorAll(".tb-4g-star-btn").forEach((btn) => {
   btn.addEventListener("click", () => {
    selectedStar = Number(btn.dataset.star || 0);
    paintStars();
    const warnEl = document.getElementById("tb4gBookingWarn");
    if (warnEl) warnEl.textContent = "";
   });
  });

  document.getElementById("tb4gRejectBookingBtn")?.addEventListener("click", () => {
   hotelIndex = (hotelIndex + 1) % HOTEL_ITEMS.length;
   backdrop.classList.remove("open");
  });

  document.getElementById("tb4gApproveBookingBtn")?.addEventListener("click", () => {
   const warnEl = document.getElementById("tb4gBookingWarn");
   if (!requireAuthenticatedUser()) return;
   if (!selectedStar) {
    if (warnEl) warnEl.textContent = "ကြယ် ၁ ပွင့်မှ ၅ ပွင့်အထိ ကြိုက်နှစ်သက်ရာ တစ်ခုကို ရွေးချယ်ပါ။";
    return;
   }
   if (!selectedReview) {
    if (warnEl) warnEl.textContent = "Goode Reviews မှတ်ချက် ၅ ခုထဲမှ တစ်ခုကို မဖြစ်မနေ ရွေးချယ်ပါ။";
    return;
   }

   const user = window.getActiveUser();
   const item = HOTEL_ITEMS[hotelIndex % HOTEL_ITEMS.length];
   const profitNum = Number(String(item.commission).replace(/[^0-9.]/g, "")) || 15;

   if (user) {
    const prevOrders = Number(user.completedOrders ?? user.ordersCompleted ?? 1);
    const maxOrders = Number(user.totalOrders ?? 30);
    const nextOrders = Math.min(maxOrders, prevOrders + 1);
    user.completedOrders = nextOrders;
    if (user.ordersCompleted !== undefined) user.ordersCompleted = nextOrders;

    const prevBal = Number(user.balance) || 0;
    const nextBal = Number((prevBal + profitNum).toFixed(2));
    user.balance = nextBal;
    user.cycleProfit = Number(((Number(user.cycleProfit) || 0) + profitNum).toFixed(2));
    user.__tbLastBalance = nextBal;

    pushCategorizedLog(user, "profit", {
     ts: formatDateTimeNow(),
     amount: profitNum,
     status: "approved",
     text: `အော်ဒါအမြတ် (${item.name} - ${selectedStar}★): +${safeMoney(profitNum)}`
    });
    if (typeof window.saveState === "function") window.saveState();
   }

   hotelIndex = (hotelIndex + 1) % HOTEL_ITEMS.length;
   backdrop.classList.remove("open");
   if (typeof window.syncAllUI === "function") window.syncAllUI();
   renderDedicatedHistoryPage();
  });

  window.openTb4gBookingModal = function () {
   if (!requireAuthenticatedUser()) return;
   populateModalContent();
   backdrop.classList.add("open");
  };
 }

 document.addEventListener("click", (e) => {
  const btn = e.target.closest("button, [role='button'], a");
  if (!btn) return;
  const txt = (btn.textContent || "").trim().toLowerCase();
  if (txt.includes("start booking")) {
   e.preventDefault();
   e.stopImmediatePropagation();
   ensureBookingOrderModal();
   if (typeof window.openTb4gBookingModal === "function") {
    window.openTb4gBookingModal();
   }
  }
 }, true);

 window.approveTxRequest = async function (reqId) {
  const list = Array.isArray(window.appState?.txRequests) ? window.appState.txRequests : [];
  const req = list.find((x) => x.id === reqId);
  if (!req) return;
  if (req.__approvingLock) return;
  if (req.status === "approved" || req.status === "rejected") {
   if (typeof window.showCenterRoundedAlert === "function") {
    window.showCenterRoundedAlert("အသိပေးချက်", "ဤတောင်းဆိုချက်ကို ပြီးစီးပြီးသား ဖြစ်ပါသည်", true);
   }
   return;
  }

  const user = (window.appState?.users || []).find((u) => u.id === req.userId);
  if (!user) return;

  req.__approvingLock = true;
  try {
   const totalReqAmt = Number(req.originalAmount ?? req.amount) || 0;
   const alreadyApproved = Number(req.approvedAmount) || 0;
   const remainingAmt = Number(Math.max(0, totalReqAmt - alreadyApproved).toFixed(2));
   const targetMax = remainingAmt > 0 ? remainingAmt : totalReqAmt;
   if (targetMax <= 0) return;

   const inputVal = await window.prompt(`အတည်ပြုမည့် ပမာဏ ($)\n(ကျန်ငွေ: ${safeMoney(targetMax)})`, String(targetMax), {
    inputType: "number",
    inputMode: "decimal"
   });
   if (inputVal === null) return;
   const amt = Number(inputVal);
   if (!Number.isFinite(amt) || amt <= 0 || amt > targetMax + 1e-9) return;

   const dtStr = formatDateTimeNow();
   if (req.type === "deposit") {
    user.balance = Number(((Number(user.balance) || 0) + amt).toFixed(2));
   } else if (req.type === "withdraw") {
    const curBal = Number(user.balance) || 0;
    if (curBal < amt) return;
    user.balance = Number((curBal - amt).toFixed(2));
   }

   req.originalAmount = totalReqAmt;
   req.approvedAmount = Number((alreadyApproved + amt).toFixed(2));
   req.remainingAmount = Number(Math.max(0, totalReqAmt - req.approvedAmount).toFixed(2));
   req.decidedAt = dtStr;
   req.status = req.remainingAmount > 0 ? "partial" : "approved";
   req.amount = req.remainingAmount > 0 ? req.remainingAmount : totalReqAmt;
   req.__approvingLock = false;

   syncUserTxStatusByBalance(user);
   if (typeof window.saveState === "function") window.saveState();
   if (typeof window.syncAllUI === "function") window.syncAllUI();
   renderDedicatedHistoryPage();
  } finally {
   req.__approvingLock = false;
  }
 };

 function ensureDedicatedHistoryPage() {
  let page = document.getElementById("tb4gHistoryPage");
  if (!page) {
   page = document.createElement("section");
   page.id = "tb4gHistoryPage";
   page.className = "page";
   page.style.display = "none";
   page.dataset.activeCat = "all";
   page.innerHTML = `
    <div class="tb-4g-box">
     <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
      <h3 style="margin:0;">မှတ်တမ်းစာမျက်နှာ</h3>
      <button id="tb4gBackFromHistoryBtn" type="button" class="btn btn-secondary btn-sm">ပြန်သွားရန်</button>
     </div>
     <div class="tb-4g-tabs" id="tb4gFourFilterTabs">
      <button type="button" class="tb-4g-tab-btn active" data-hist-cat="all">အားလုံး</button>
      <button type="button" class="tb-4g-tab-btn" data-hist-cat="deposit">ငွေသွင်း</button>
      <button type="button" class="tb-4g-tab-btn" data-hist-cat="withdraw">ငွေထုတ်</button>
      <button type="button" class="tb-4g-tab-btn" data-hist-cat="profit">အော်ဒါအမြတ်</button>
     </div>
     <div id="tb4gHistoryListHost"></div>
    </div>
   `;
   (document.querySelector(".main-content") || document.body).appendChild(page);

   document.getElementById("tb4gBackFromHistoryBtn")?.addEventListener("click", () => {
    page.style.display = "none";
    const acc = document.getElementById("accountPage") || document.getElementById("profilePage") || document.getElementById("mePage");
    if (acc) acc.style.display = "";
   });

   page.querySelectorAll("[data-hist-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
     page.dataset.activeCat = btn.dataset.histCat || "all";
     page.querySelectorAll("[data-hist-cat]").forEach((b) => b.classList.toggle("active", b === btn));
     renderDedicatedHistoryPage();
    });
   });
  }

  document.querySelectorAll("a, button, [role='button'], .nav-item, .tab-btn").forEach((el) => {
   if (el.dataset.tb4gHistoryHooked === "1") return;
   const t = (el.textContent || "").trim().toLowerCase();
   if (t === "history" || t.includes("မှတ်တမ်း")) {
    el.dataset.tb4gHistoryHooked = "1";
    el.addEventListener("click", () => {
     setTimeout(() => {
      const existingHistorySection = document.getElementById("historyPage");
      if (!existingHistorySection) {
       document.querySelectorAll(".page").forEach((sec) => {
        if (sec.id !== "tb4gHistoryPage") sec.style.display = "none";
       });
       page.style.display = "block";
       renderDedicatedHistoryPage();
      }
     }, 60);
    });
   }
  });
 }

 function renderDedicatedHistoryPage() {
  ensureDedicatedHistoryPage();
  const page = document.getElementById("tb4gHistoryPage");
  const listHost = document.getElementById("tb4gHistoryListHost");
  const user = getActiveUserSafe();
  if (!page || !listHost || !user) return;

  ensureUserHistoryArrays(user);
  syncUserTxStatusByBalance(user);

  const cat = page.dataset.activeCat || "all";
  let sourceItems = [];

  if (cat === "deposit") {
   sourceItems = (user.depositHistory || []).map((x) => ({ ...x, _cat: "deposit" }));
  } else if (cat === "withdraw") {
   sourceItems = (user.withdrawHistory || []).map((x) => ({ ...x, _cat: "withdraw" }));
  } else if (cat === "profit") {
   sourceItems = (user.profitHistory || []).map((x) => ({ ...x, _cat: "profit" }));
  } else {
   const dep = (user.depositHistory || []).map((x) => ({ ...x, _cat: "deposit" }));
   const wd = (user.withdrawHistory || []).map((x) => ({ ...x, _cat: "withdraw" }));
   const pr = (user.profitHistory || []).map((x) => ({ ...x, _cat: "profit" }));
   sourceItems = [...dep, ...wd, ...pr].sort((a, b) => String(b.ts || "").localeCompare(String(a.ts || "")));
  }

  if (!sourceItems.length) {
   listHost.innerHTML = `<div class="small muted">မှတ်တမ်း မရှိသေးပါ</div>`;
   return;
  }

  listHost.innerHTML = `<div>${sourceItems.map((item) => {
   const displayText = formatHistoryDisplayText(item);
   const st = String(item.status || (item._cat === "profit" ? "approved" : "pending")).toLowerCase();
   const badgeText = item._cat === "profit"
    ? "အော်ဒါအမြတ်"
    : st === "approved"
     ? "အောင်မြင်ပြီး"
     : "စောင့်ဆိုင်းဆဲ";
   const badgeClass = item._cat === "profit" || st === "approved" ? "tb-4g-approved" : "tb-4g-pending";

   return `
    <div class="tb-4g-list-item">
     <span>${esc(displayText)}</span>
     <span class="tb-4g-pill ${badgeClass}">${esc(badgeText)}</span>
    </div>
   `;
  }).join("")}</div>`;
 }

 const origSync = window.syncAllUI;
 window.syncAllUI = function (...args) {
  const res = typeof origSync === "function" ? origSync.apply(this, args) : undefined;
  configureWithdrawModalLayout();
  renderDedicatedHistoryPage();
  return res;
 };

 document.addEventListener("DOMContentLoaded", () => {
  configureWithdrawModalLayout();
  ensureBookingOrderModal();
  ensureDedicatedHistoryPage();
  renderDedicatedHistoryPage();
 function sendDepositWithdrawToCS(type, amount, note = "") {
  const activeUser =
    (typeof getActiveUserSafe === "function" && getActiveUserSafe()) ||
    (typeof appState !== "undefined" && appState && Array.isArray(appState.users)
      ? appState.users.find((u) => u.id === appState.currentUserId)
      : null);

  const userLabel =
    (activeUser && (activeUser.username || activeUser.name || activeUser.email || activeUser.id)) ||
    (typeof currentSessionUserId !== "undefined" && currentSessionUserId) ||
    "Guest";

  const actionLabel = type === "withdraw" ? "ငွေထုတ် (Withdraw)" : "ငွေသွင်း (Deposit)";
  const csMessage = `[Auto CS] ${actionLabel} - User: ${userLabel}, Amount: ${amount}${note ? ", Note: " + note : ""}`;

  if (typeof appState !== "undefined" && appState) {
    if (!appState.messages || typeof appState.messages !== "object") {
      appState.messages = {};
    }
    const threadKey = activeUser && activeUser.id ? String(activeUser.id) : "cs_auto";
    if (!Array.isArray(appState.messages[threadKey])) {
      appState.messages[threadKey] = [];
    }
    appState.messages[threadKey].push({
      id: "auto_cs_" + Date.now(),
      sender: userLabel,
      to: "cs",
      text: csMessage,
      createdAt: new Date().toISOString()
    });
    if (typeof saveState === "function") {
      saveState();
    }
  }

  if (typeof sendCsMessage === "function") {
    sendCsMessage(csMessage);
  } else if (typeof appendChatMessage === "function") {
    appendChatMessage(csMessage, "user");
  }

  if (typeof renderDedicatedHistoryPage === "function") {
    renderDedicatedHistoryPage();
  }
}
  setInterval(() => {
   configureWithdrawModalLayout();
   const u = getActiveUserSafe();
   if (u) {
    ensureUserHistoryArrays(u);
    const prev = u.__tbLastBalance !== undefined ? Number(u.__tbLastBalance) : Number(u.balance) || 0;
    const now = Number(u.balance) || 0;
    if (Math.abs(now - prev) >= 1e-9) {
     syncUserTxStatusByBalance(u);
     renderDedicatedHistoryPage();
    }
   }
  }, 2000);
 });
})();
