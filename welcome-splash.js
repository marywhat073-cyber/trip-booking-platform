(function () {
 "use strict";

 const splash = document.getElementById("welcomeSplash");
 if (!splash) return;
 if (window.TB_WELCOME_SPLASH_SHOULD_SHOW !== true) {
  splash.remove();
  return;
 }

 const capacitor = window.Capacitor;
 const nativePlatform = typeof capacitor?.isNativePlatform === "function"
  && capacitor.isNativePlatform();
 const platformName = typeof capacitor?.getPlatform === "function"
  ? capacitor.getPlatform()
  : "";
 const isApp = nativePlatform
  || (typeof platformName === "string" && platformName.length > 0 && platformName.toLowerCase() !== "web");
 const badge = document.getElementById("welcomePlatformLabel");
 if (badge) {
  const label = isApp ? "International App" : "International platform";
  badge.setAttribute("aria-label", label);
  const fragment = document.createDocumentFragment();
  const offsets = [
   { x: -34, y: 0 },
   { x: 34, y: 0 },
   { x: 0, y: -28 },
   { x: 0, y: 28 }
  ];
  Array.from(label).forEach((character, index) => {
   const letter = document.createElement("span");
   const offset = offsets[index % offsets.length];
   letter.className = "welcome-platform-letter";
   letter.setAttribute("aria-hidden", "true");
   letter.textContent = character === " " ? "\u00a0" : character;
   letter.style.setProperty("--welcome-x", `${offset.x}px`);
   letter.style.setProperty("--welcome-y", `${offset.y}px`);
   letter.style.setProperty("--welcome-delay", `${index * 7}ms`);
   fragment.appendChild(letter);
  });
  badge.replaceChildren(fragment);
 }

 const logo = document.getElementById("welcomeSplashLogo");
 if (logo) {
  logo.addEventListener("error", () => {
   const fallback = logo.getAttribute("data-fallback-src");
   if (fallback && logo.getAttribute("src") !== fallback) {
    logo.setAttribute("src", fallback);
    return;
   }
   console.error("Could not load either Tripbooking welcome logo.");
  });
 }

 const loading = document.getElementById("welcomeLoading");
 const progressTrack = document.getElementById("welcomeProgressTrack");
 const progressFill = document.getElementById("welcomeProgressFill");
 const progressValue = document.getElementById("welcomeProgressValue");
 window.setTimeout(() => {
  splash.classList.add("is-loading");
  loading?.setAttribute("aria-hidden", "false");
  const startedAt = performance.now();
  const updateProgress = (timestamp) => {
   const progress = Math.min(100, ((timestamp - startedAt) / 1500) * 100);
   const displayedProgress = Math.floor(progress);
   if (progressFill) progressFill.style.width = `${progress}%`;
   if (progressValue) progressValue.textContent = `${displayedProgress}%`;
   progressTrack?.setAttribute("aria-valuenow", String(displayedProgress));
   if (progress < 100) {
    window.requestAnimationFrame(updateProgress);
    return;
   }

   splash.classList.add("is-leaving");
   window.setTimeout(() => {
    splash.remove();
    document.documentElement.classList.remove("tb-welcome-required");
   }, 300);
  };
  window.requestAnimationFrame(updateProgress);
 }, 3000);
})();
