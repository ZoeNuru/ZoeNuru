const CACHE_NAME = "zoenuru-diagnostics-v2";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./portable.html",
  "./hub.html",
  "./nexus.html",
  "./academy.html",
  "./foundation.html",
  "./contacts.html",
  "./manifest.json",
  "./assets/zoenuru-emblem.png",
  "./assets/zoenuru-portable-diagnostics.png",
  "./assets/zoenuru-digital-hub.png",
  "./assets/zoenuru-nexus.png",
  "./assets/zoenuru-academy.png",
  "./assets/zoenuru-foundation.png",
  "./assets/zoenuru-connect.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});