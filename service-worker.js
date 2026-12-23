const CACHE = "nem-kham-pha-7-v15";
const FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./content.js",
  "./enrichment.js",
  "./extra-practice.js",
  "./more-practice.js",
  "./extra-800.js",
  "./stage-exams.js",
  "./periodic-table.js",
  "./fun-hub.js",
  "./mistakes.js",
  "./mistakes.css",
  "./mock-exam.js",
  "./mock-exam.css",
  "./proof-lab.css",
  "./proof-data.js",
  "./proof-lab.js",
  "./ly-thuyet.css",
  "./ly-thuyet-toan.js",
  "./ly-thuyet-khtn.js",
  "./ly-thuyet-toan-dang-bai.js",
  "./ly-thuyet-toan-bai-tap.js",
  "./ly-thuyet-khtn-thuc-te.js",
  "./ly-thuyet-hien-thi.js",
  "./giao-dien.css",
  "./giao-dien.js",
  "./assets/fonts/baloo-2-latin-wght-normal.woff2",
  "./assets/fonts/baloo-2-latin-ext-wght-normal.woff2",
  "./assets/fonts/baloo-2-vietnamese-wght-normal.woff2",
  "./assets/fonts/nunito-latin-wght-normal.woff2",
  "./assets/fonts/nunito-latin-ext-wght-normal.woff2",
  "./assets/fonts/nunito-vietnamese-wght-normal.woff2",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/nem-chibi.png",
  "./assets/app-icon.svg",
  "./assets/icon-180.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/chinh-xac.mp3",
  "./assets/chua-dung-roi.mp3"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: "reload" })))));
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
        if (response.status === 200) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, copy))); }
        return response;
      })
    )
  );
});
