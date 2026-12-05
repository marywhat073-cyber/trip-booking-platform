"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const webDir = path.join(root, "www");
const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const version = String(packageJson.version || "");
const versionMatch = version.match(/^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/);
if (!versionMatch) {
  throw new Error("package.json version must use major.minor.patch format.");
}
const versionParts = versionMatch.slice(1).map(Number);
if (versionParts[1] > 999 || versionParts[2] > 999) {
  throw new Error("Android version mapping supports minor and patch values up to 999.");
}
const androidVersionCode = versionParts[0] * 1000000 + versionParts[1] * 1000 + versionParts[2];
if (androidVersionCode < 1 || androidVersionCode > 2100000000) {
  throw new Error("The generated Android versionCode is outside the supported range.");
}
const githubRepository = "marywhat073-cyber/trip-booking-platform";
const appVersionMetadata = {
  version,
  androidVersionCode,
  androidPackageName: "com.tripbooking.app",
  githubRepository,
  githubReleaseApiUrl: `https://api.github.com/repos/${githubRepository}/releases?per_page=100`,
  githubReleasesUrl: `https://github.com/${githubRepository}/releases/latest`,
  apkAssetName: "tripbook.apk",
  iosInstallUrl: "https://tripbookingapp.com/"
};
fs.writeFileSync(
  path.join(root, "app-version.json"),
  `${JSON.stringify(appVersionMetadata, null, 2)}\n`,
  "utf8"
);
const excludedDirectories = new Set([
  ".git",
  "android",
  "functions",
  "node_modules",
  "scripts",
  "www",
  ".vscode"
]);
const rootWebExtensions = new Set([
  ".app",
  ".apk",
  ".avif",
  ".css",
  ".gif",
  ".htm",
  ".html",
  ".ico",
  ".jpeg",
  ".jpg",
  ".js",
  ".mjs",
  ".mp3",
  ".mp4",
  ".otf",
  ".png",
  ".svg",
  ".ttf",
  ".wav",
  ".webmanifest",
  ".webm",
  ".webp",
  ".woff",
  ".woff2"
]);
const excludedRootFiles = new Set(["set-staff.js"]);
const includedRootFiles = new Set(["app-version.json"]);

if (path.dirname(webDir) !== root || path.basename(webDir) !== "www") {
  throw new Error("Refusing to sync outside the project www directory.");
}

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });

function copyDirectory(sourceDir, destinationDir, isProjectRoot = false) {
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const destinationPath = path.join(destinationDir, entry.name);

    if (entry.isDirectory()) {
      if (isProjectRoot && excludedDirectories.has(entry.name)) continue;
      fs.mkdirSync(destinationPath, { recursive: true });
      copyDirectory(sourcePath, destinationPath);
      continue;
    }

    if (!entry.isFile()) continue;
    if (isProjectRoot) {
      if (excludedRootFiles.has(entry.name)) continue;
      if (!rootWebExtensions.has(path.extname(entry.name).toLowerCase())
        && !includedRootFiles.has(entry.name)) continue;
    }
    fs.copyFileSync(sourcePath, destinationPath);
  }
}

copyDirectory(root, webDir, true);
console.log(`Synced web assets to ${path.relative(root, webDir)}.`);
