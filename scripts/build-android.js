"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const androidDir = path.join(root, "android");
const androidWebAssets = path.join(androidDir, "app", "src", "main", "assets", "public");

function run(command, args, cwd) {
  const isWindowsScript = process.platform === "win32" && /\.(cmd|bat)$/i.test(command);
  const executable = isWindowsScript ? process.env.ComSpec || "cmd.exe" : command;
  const commandArgs = isWindowsScript
    ? ["/d", "/c", [command, ...args].join(" ")]
    : args;
  const result = spawnSync(executable, commandArgs, { cwd, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`${command} exited with status ${result.status}.`);
  }
}

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const gradle = process.platform === "win32" ? ".\\gradlew.bat" : "./gradlew";

run(process.execPath, [path.join(root, "scripts", "sync-web.js")], root);
run(npx, ["cap", "sync", "android"], root);

for (const installer of ["tripbook.app", "tripbook.apk"]) {
  fs.rmSync(path.join(androidWebAssets, installer), { force: true });
}

run(gradle, ["assembleDebug"], androidDir);

const builtApk = path.join(androidDir, "app", "build", "outputs", "apk", "debug", "app-debug.apk");
const publishedApk = path.join(root, "tripbook.apk");
fs.copyFileSync(builtApk, publishedApk);
fs.copyFileSync(builtApk, path.join(root, "tripbook.app"));
fs.copyFileSync(builtApk, path.join(root, "www", "tripbook.apk"));
fs.copyFileSync(builtApk, path.join(root, "www", "tripbook.app"));

console.log(`Built installable debug APK: ${path.relative(root, publishedApk)}`);
