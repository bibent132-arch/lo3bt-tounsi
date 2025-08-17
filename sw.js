const CACHE_NAME = "lo3bt-tounsi-v1";
const FILES_TO_CACHE = [
  "/",
  "index.html",
  "style.css",
  "script.js",
  "manifest.json"
];

self.addEventListener("install", (e) => {
  e.waitU