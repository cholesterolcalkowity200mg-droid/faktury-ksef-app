const CACHE_NAME = "faktury-ksef-cache-v2";
const BASE_PATH = self.location.pathname.replace(/\/sw\.js$/, "");
const withBase = (path) => `${BASE_PATH}${path}`;

const STATIC_FILES = [
  withBase("/"),
  withBase("/index.html"),
  withBase("/styles.css"),
  withBase("/app.js"),
  withBase("/manifest.json"),
  withBase("/icons/app-icon.svg"),
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_FILES)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match(withBase("/index.html")));
    })
  );
});
