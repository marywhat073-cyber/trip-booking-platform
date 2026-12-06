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
  const slowdowns = Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => ({
   center: 0.08 + Math.random() * 0.84,
   width: 0.035 + Math.random() * 0.035,
   strength: 0.002 + Math.random() * 0.003
  }));
  const organicCurve = (position) => slowdowns.reduce((value, slowdown) => {
   const distance = (position - slowdown.center) / slowdown.width;
   return value - slowdown.strength * Math.exp(-distance * distance);
  }, position);
  const curveStart = organicCurve(0);
  const curveEnd = organicCurve(1);
  let lastProgress = 0;
  const updateProgress = (timestamp) => {
   const elapsed = Math.min(1, (timestamp - startedAt) / 1500);
   const progress = Math.max(lastProgress, Math.min(1, (organicCurve(elapsed) - curveStart) / (curveEnd - curveStart)));
   lastProgress = progress;
   const displayedProgress = Math.floor(progress * 100);
   if (progressFill) progressFill.style.width = `${progress * 100}%`;
   if (progressValue) progressValue.textContent = `${displayedProgress}%`;
   progressTrack?.setAttribute("aria-valuenow", String(displayedProgress));
   if (progress < 1) {
    window.requestAnimationFrame(updateProgress);
    return;
   }

   if (progressValue) progressValue.textContent = "100%";
   progressTrack?.setAttribute("aria-valuenow", "100");
   splash.classList.add("is-leaving");
   window.setTimeout(() => {
    splash.remove();
    document.documentElement.classList.remove("tb-welcome-required");
   }, 300);
  };
  window.requestAnimationFrame(updateProgress);
 }, 3000);
})();
