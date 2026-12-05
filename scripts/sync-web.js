"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const webDir = path.join(root, "www");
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
      if (!rootWebExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    }
    fs.copyFileSync(sourcePath, destinationPath);
  }
}

copyDirectory(root, webDir, true);
console.log(`Synced web assets to ${path.relative(root, webDir)}.`);
