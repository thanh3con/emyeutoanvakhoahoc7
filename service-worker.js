const CACHE = "nem-kham-pha-7-v6";
const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./content.js",
  "./enrichment.js",
  "./extra-practice.js",
  "./more-practice.js",
  "./extra-800.js",
  "./periodic-table.js",
  "./fun-hub.js",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/nem-chibi.png",
  "./assets/app-icon.svg",
  "./assets/chinh-xac.mp3",
  "./assets/chua-dung-roi.mp3"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key.startsWith("nem-kham-") && key !== CACHE).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then(hit =>
      hit || fetch(event.request).then(response => {
        if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
        return response;
      })
    )
  );
});
