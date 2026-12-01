"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const outputFile = path.join(root, "language-translation-bundle.js");
const googleUnsupported = new Set(["bi", "swb", "prs", "hif", "gil", "ho", "na", "pau", "rm", "zgh", "ti", "tvl"]);
const secondaryProviderLocales = new Set(["ti"]);
const englishFallbackLocales = ["bi", "swb", "hif", "gil", "ho", "na", "rm", "zgh", "prs", "pau", "tvl"];
const maxBatchLength = 2200;
const requestDelayMs = 180;

const sleep = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

function readLanguages() {
 const source = fs.readFileSync(path.join(root, "language-catalog.js"), "utf8");
 const marker = "const languages = [";
 const markerIndex = source.indexOf(marker);
 if (markerIndex < 0) throw new Error("Could not locate the language catalog.");
 const start = markerIndex + "const languages = ".length;
 const endIndex = source.indexOf("];", start);
 if (endIndex < 0) throw new Error("Could not parse the language catalog.");
 const end = endIndex + 1;
 return Function(`return (${source.slice(start, end)})`)();
}

function readTranslationSources() {
 const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
 const marker = "const I18N = {";
 const markerIndex = appSource.indexOf(marker);
 if (markerIndex < 0) throw new Error("Could not locate the app translation table.");
 const start = markerIndex + "const I18N = ".length;
 const end = appSource.indexOf("Object.entries(window.TB_I18N_OVERRIDES", start);
 const close = appSource.lastIndexOf("};", end);
 if (end < 0 || close < start) throw new Error("Could not parse the app translation table.");

 const i18n = Function(`return (${appSource.slice(start, close + 1)})`)();
 const context = { window: {} };
 vm.runInNewContext(fs.readFileSync(path.join(root, "language-translations.js"), "utf8"), context);
 Object.entries(context.window.TB_I18N_OVERRIDES).forEach(([locale, entries]) => {
  i18n[locale] = Object.assign(i18n[locale] || {}, entries);
 });

 const strings = new Set([
  ...Object.values(i18n.en).filter((value) => typeof value === "string"),
  ...Object.keys(context.window.TB_I18N_TEXT.en)
 ]);
 const html = fs.readFileSync(path.join(root, "index.html"), "utf8")
  .replace(/<script\b[\s\S]*?<\/script>/gi, "")
  .replace(/<style\b[\s\S]*?<\/style>/gi, "")
  .replace(/<!--[\s\S]*?-->/g, "");

 const decodeHtml = (value) => value
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, "\"")
  .replace(/&#39;/g, "'");
 const addVisibleString = (value) => {
  const text = decodeHtml(value).trim();
  if (text.length > 2 && /[A-Za-z\u1000-\u109f\u0e00-\u0e7f\u4e00-\u9fff]/.test(text)) strings.add(text);
 };

 for (const match of html.matchAll(/>([^<>]+)</g)) addVisibleString(match[1]);
 for (const match of html.matchAll(/(?:^|\s)(?:placeholder|title|aria-label|alt)="([^"]*)"/g)) addVisibleString(match[1]);
 return [...strings].filter((text) => !/^trip\s*booking$/i.test(text.trim()));
}

function sourceLanguage(text) {
 if (/[\u1000-\u109f]/.test(text)) return "my";
 if (/[\u0e00-\u0e7f]/.test(text)) return "th";
 if (/[\u4e00-\u9fff]/.test(text)) return "zh-CN";
 return "en";
}

function protectSource(text) {
 const replacements = [];
 const normalized = text.replace(/\s+/g, " ").trim();
 const protectedText = normalized.replace(/Trip\s*Booking|\{[^{}]+\}/gi, (original) => {
  const token = `ZXQTBKEEP${String(replacements.length).padStart(3, "0")}QXZ`;
  replacements.push({ token, original });
  return token;
 });
 return { original: text, normalized, protectedText, replacements };
}

function restoreSource(text, replacements) {
 let restored = text;
 replacements.forEach(({ token, original }) => {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (!new RegExp(escaped, "i").test(restored)) {
   throw new Error(`Translation provider dropped a protected token in: ${original}`);
  }
  restored = restored.replace(new RegExp(escaped, "i"), original);
 });
 return restored;
}

function makeBatches(items) {
 const batches = [];
 let current = [];
 let length = 0;
 items.forEach((item) => {
  const itemLength = item.protectedText.length + 1;
  if (current.length && length + itemLength > maxBatchLength) {
   batches.push(current);
   current = [];
   length = 0;
  }
  current.push(item);
  length += itemLength;
 });
 if (current.length) batches.push(current);
 return batches;
}

async function fetchWithRetry(url, serviceName) {
 for (let attempt = 0; attempt < 6; attempt += 1) {
  const response = await fetch(url);
  if (response.ok) return response;
  if (response.status !== 429 && response.status < 500) {
   throw new Error(`${serviceName} rejected a translation request (${response.status}).`);
  }
  await sleep(Math.min(8000, 700 * (2 ** attempt)));
 }
 throw new Error(`${serviceName} did not accept a translation request after retries.`);
}

function decodeGoogleBatch(payload, batch) {
 const segments = payload?.[0];
 if (!Array.isArray(segments)) throw new Error("Google Translate returned an invalid response.");
 const translatedBatch = segments.map((segment) => segment?.[0] || "").join("");
 const translations = translatedBatch.split("\n");
 if (translations.length !== batch.length) {
  throw new Error(`Google Translate returned ${translations.length} text segments for a batch of ${batch.length}.`);
 }
 return batch.map((item, index) => {
  try {
   return restoreSource(translations[index], item.replacements);
  } catch (error) {
   if (!item.replacements.length) throw error;
   console.warn(`Keeping protected brand text unchanged for: ${item.original}`);
   return item.original;
  }
 });
}

async function translateGoogleBatch(locale, sourceCode, batch) {
 const url = new URL("https://translate.googleapis.com/translate_a/single");
 url.searchParams.set("client", "gtx");
 url.searchParams.set("sl", sourceCode);
 url.searchParams.set("tl", locale);
 url.searchParams.set("dt", "t");
 url.searchParams.set("q", batch.map((item) => item.protectedText).join("\n"));
 const response = await fetchWithRetry(url, "Google Translate");
 const payload = await response.json();
 return decodeGoogleBatch(payload, batch);
}

async function translateMyMemoryBatch(locale, batch) {
 const url = new URL("https://api.mymemory.translated.net/get");
 url.searchParams.set("q", batch.map((item) => item.protectedText).join("\n"));
 url.searchParams.set("langpair", `en|${locale}`);
 const response = await fetchWithRetry(url, "MyMemory");
 const payload = await response.json();
 const translatedText = payload.responseData?.translatedText;
 if (payload.responseStatus !== 200 || typeof translatedText !== "string") {
  return batch.map((item) => item.original);
 }
 const lines = translatedText.split(/\r?\n/);
 if (lines.length !== batch.length) return batch.map((item) => item.original);
 return lines.map((line, index) => {
  if (/<x\s+id=|<\/?[a-z][^>]*>/i.test(line)) return batch[index].original;
  try {
   return restoreSource(line, batch[index].replacements);
  } catch {
   return batch[index].original;
  }
 });
}

async function translateLocale(locale, sources) {
 const dictionary = {};
 const groups = new Map();
 sources.forEach((source) => {
  const item = protectSource(source);
  const language = sourceLanguage(source);
  groups.set(language, [...(groups.get(language) || []), item]);
 });

 for (const [sourceCode, group] of groups) {
  for (const batch of makeBatches(group)) {
   let translations;
   try {
    if (sourceCode === locale || (locale === "zh" && sourceCode === "zh-CN")) {
     translations = batch.map((item) => item.original);
    } else {
     translations = await translateGoogleBatch(locale, sourceCode, batch);
    }
   } catch (error) {
    if (!secondaryProviderLocales.has(locale)) throw error;
    translations = sourceCode === "en"
     ? await translateMyMemoryBatch(locale, batch)
     : batch.map((item) => item.original);
   }
   batch.forEach((item, index) => {
    if (translations[index]) {
     dictionary[item.original] = translations[index];
     dictionary[item.normalized] = translations[index];
    }
   });
   await sleep(requestDelayMs);
  }
 }
 return dictionary;
}

async function main() {
 const languages = readLanguages();
 const sources = readTranslationSources();
 const dictionaries = {};
 const failures = [];

 for (const language of languages) {
  const locale = language.code;
  if (englishFallbackLocales.includes(locale)) continue;
  if (googleUnsupported.has(locale) && !secondaryProviderLocales.has(locale)) continue;

  try {
   const localeSources = locale === "en"
    ? sources.filter((source) => sourceLanguage(source) !== "en")
    : sources;
   dictionaries[locale] = localeSources.length ? await translateLocale(locale, localeSources) : {};
  } catch (error) {
   failures.push({ locale, error: error.message });
  }
 }

 if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  throw new Error("One or more locale bundles could not be generated.");
 }

 const sameLanguageSources = Object.fromEntries(languages.map(({ code }) => [code,
  sources.filter((source) => sourceLanguage(source) === code || (code === "zh" && sourceLanguage(source) === "zh-CN"))
 ]));
 const output = `(function () {\n "use strict";\n const bundle = ${JSON.stringify(dictionaries)};\n const sameLanguage = ${JSON.stringify(sameLanguageSources)};\n const dictionaries = window.TB_I18N_TEXT || (window.TB_I18N_TEXT = {});\n Object.entries(bundle).forEach(([locale, entries]) => {\n  const target = dictionaries[locale] || (dictionaries[locale] = {});\n  Object.entries(entries).forEach(([source, translated]) => {\n   if (sameLanguage[locale]?.includes(source) || target[source] === undefined || target[source] === source) target[source] = translated;\n  });\n });\n window.TB_I18N_ENGLISH_FALLBACKS = ${JSON.stringify(englishFallbackLocales)};\n})();\n`;
 fs.writeFileSync(outputFile, output, "utf8");
 console.log(`Generated ${Object.keys(dictionaries).length} locale bundles for ${sources.length} source strings.`);
 console.log(`English fallback locales: ${englishFallbackLocales.join(", ")}.`);
 console.log(`Output size: ${fs.statSync(outputFile).size} bytes.`);
}

main().catch((error) => {
 console.error(error);
 process.exitCode = 1;
});
