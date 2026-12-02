/* B1 Study Hub — service worker: offline app shell */
const CACHE = "b1-study-hub-v1.0.7";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/icon.svg?v=1.0.7",
  "./assets/icon-192.png?v=1.0.7",
  "./assets/icon-512.png?v=1.0.7",
  "./assets/css/base.css?v=1.0.7",
  "./assets/css/pages.css?v=1.0.7",
  "./assets/css/pages2.css?v=1.0.7",
  "./assets/css/responsive.css?v=1.0.7",
  "./assets/js/data.js?v=1.0.7",
  "./assets/js/answerkeys.js?v=1.0.7",
  "./assets/js/core.js?v=1.0.7",
  "./assets/js/dashboard.js?v=1.0.7",
  "./assets/js/writing.js?v=1.0.7",
  "./assets/js/speaking.js?v=1.0.7",
  "./assets/js/skills.js?v=1.0.7",
  "./assets/js/flashcards.js?v=1.0.7",
  "./assets/js/mock.js?v=1.0.7",
  "./assets/js/stats.js?v=1.0.7",
  "./assets/js/library.js?v=1.0.7",
  "./assets/js/settings.js?v=1.0.7",
  "./assets/js/search.js?v=1.0.7",
  "./assets/js/translate.js?v=1.0.7",
  "./assets/js/app.js?v=1.0.7"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => hit);
    })
  );
});
