const CACHE = "nem-kham-pha-7-v26";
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
  "./tro-choi-ba-mon.js",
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
  "./hinh-bai-giai.js",
  "./thi-nghiem.css",
  "./thi-nghiem-hinh.js",
  "./thi-nghiem.js",
  "./so-do-tu-duy.css",
  "./so-do-tu-duy-data.js",
  "./so-do-tu-duy.js",
  "./tieng-anh.css",
  "./tieng-anh-data.js",
  "./tieng-anh-cau-hoi.js",
  "./tieng-anh-truyen.js",
  "./tieng-anh-tu-dien.js",
  "./tieng-anh-dich.js",
  "./tieng-anh-hinh.js",
  "./tieng-anh-de.js",
  "./tieng-anh-cau-hoi-them.js",
  "./tieng-anh-thi.js",
  "./tieng-anh-truyen-them.js",
  "./tieng-anh-dong-tu.js",
  "./tieng-anh-chu-de.js",
  "./tieng-anh-kho.js",
  "./tieng-anh.js",
  "./giao-dien.css",
  "./giao-dien.js",
  "./assets/fonts/baloo-2-latin-wght-normal.woff2",
  "./assets/fonts/baloo-2-latin-ext-wght-normal.woff2",
  "./assets/fonts/baloo-2-vietnamese-wght-normal.woff2",
  "./assets/fonts/nunito-latin-wght-normal.woff2",
  "./assets/fonts/nunito-latin-ext-wght-normal.woff2",
  "./assets/fonts/nunito-vietnamese-wght-normal.woff2",
  "./nhac-nen.css",
  "./nhac-nen.js",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/nem-chibi.png",
  "./assets/app-icon.svg",
  "./assets/icon-180.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/chinh-xac.mp3",
  "./assets/chua-dung-roi.mp3",
  "./assets/nhac-suy-nghi.mp3"
];
// Kho từ điển lớn (khoảng 13 MB) để riêng: tải ngầm sau khi app đã chạy, và không phải tải lại mỗi lần app có bản mới.
// Khi sửa dữ liệu trong thư mục tu-dien thì tăng số của DICT.
const DICT = "nem-tu-dien-1";
const DICT_FILES = ["tu-1", "tu-2", "tu-3", ..."abcdefghijklmnopqrstuvwxyz".split("").map(letter => `vi-du-${letter}`)].map(name => `./tu-dien/${name}.js`);
const isDict = url => url.pathname.includes("/tu-dien/");
async function saveDict() {
  const cache = await caches.open(DICT);
  for (const file of DICT_FILES) if (!(await cache.match(file))) await cache.add(new Request(file, { cache: "reload" }));
}
self.addEventListener("message", event => { if (event.data === "tai-tu-dien") event.waitUntil(saveDict().catch(() => {})); });
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: "reload" })))));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => (key.startsWith("nem-kham-") || key.startsWith("nem-tu-dien-")) && key !== CACHE && key !== DICT).map(key => caches.delete(key)))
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
        if (response.status === 200) { const copy = response.clone(); event.waitUntil(caches.open(isDict(url) ? DICT : CACHE).then(cache => cache.put(event.request, copy))); }
        return response;
      })
    )
  );
});
