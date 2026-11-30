(function () {
 "use strict";

 const localHosts = new Set(["localhost", "127.0.0.1", "::1"]);
 const params = new URLSearchParams(window.location.search);
 if (!localHosts.has(window.location.hostname) || params.get("testProfiles") !== "1") return;

 const container = document.getElementById("localSampleProfiles");
 if (!container) return;

 const profiles = [
  { name: "Sample Traveler 01", accountId: "ID-990101", color: "#3b82f6", initials: "ST" },
  { name: "Sample Traveler 02", accountId: "ID-990102", color: "#16a34a", initials: "ST" },
  { name: "Sample Traveler 03", accountId: "ID-990103", color: "#9333ea", initials: "ST" }
 ];

 const avatarFor = (profile) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><rect width="96" height="96" rx="48" fill="${profile.color}"/><circle cx="48" cy="36" r="16" fill="#fff"/><path d="M18 88c2-19 13-29 30-29s28 10 30 29" fill="#fff"/><text x="48" y="52" text-anchor="middle" font-family="Arial" font-size="1" fill="transparent">${profile.initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
 };

 container.innerHTML = `
  <div class="section-head">
   <div>
    <h2>Local test profiles</h2>
    <p class="small muted">Fictional preview data only. These profiles are not accounts and are never saved to Firebase.</p>
   </div>
  </div>
  <div class="local-sample-profile-grid">
   ${profiles.map((profile) => `
    <article class="local-sample-profile">
     <img src="${avatarFor(profile)}" alt="" width="44" height="44" />
     <div><strong>${profile.name}</strong><div class="small muted">${profile.accountId}</div></div>
    </article>
   `).join("")}
  </div>`;
 container.classList.remove("hidden");
})();
