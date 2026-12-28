const CACHE = "nem-kham-pha-7-v30";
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
  "./do-kho.js",
  "./periodic-table.js",
  "./fun-hub.js",
  "./tro-choi-ba-mon.js",
  "./ke-hoach-tuan.js",
  "./lich-hoc.js",
  "./lich-hoc.css",
  "./nang-cao-bai.js",
  "./nang-cao.js",
  "./nang-cao.css",
  "./phieu-luu-truyen.js",
  "./phieu-luu-trum.js",
  "./phieu-luu.js",
  "./phieu-luu.css",
  "./tram.js",
  "./tram.css",
  "./bao-cao.js",
  "./bao-cao.css",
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
  "./cap-nhat.js",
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
const nghi = ms => new Promise(xong => setTimeout(xong, ms));
// Tải dần từng tệp từ điển còn thiếu, nghỉ giữa các tệp để máy không bị nặng.
let dangTai = false, nhuong = false;
async function luuTuDien() {
  if (dangTai) return; dangTai = true;
  try {
    const c = await caches.open(DICT), co = new Set((await c.keys()).map(r => new URL(r.url).pathname.split("/").pop()));
    for (const f of DICT_FILES) if (!nhuong && !co.has(f.split("/").pop())) { await c.add(new Request(f, { cache: "reload" })); await nghi(1500); }
  } finally { dangTai = false; }
}
// Lưu app theo từng nhóm nhỏ. Thiếu một tệp là bỏ cả bản mới, máy vẫn chạy bản cũ đầy đủ.
async function luuApp() {
  const c = await caches.open(CACHE), co = new Set((await c.keys()).map(r => r.url));
  // Lần trước tải dở (app bị đóng giữa chừng) thì tải tiếp phần còn thiếu.
  const thieu = FILES.filter(f => !co.has(new URL(f, self.location.href).href));
  for (let i = 0; i < thieu.length; i += 3) await c.addAll(thieu.slice(i, i + 3).map(f => new Request(f, { cache: "reload" })));
}
self.addEventListener("install", e => e.waitUntil((async () => {
  await luuApp();
  // Bản mới đứng chờ, cap-nhat.js chọn lúc thay. Riêng máy còn bản cũ hay bị tắt đột ngột (đến v27) thì thay luôn một lần.
  if ((await caches.keys()).some(k => { const m = /^nem-kham-pha-7-v(\d+)$/.exec(k); return m && Number(m[1]) <= 27; })) await self.skipWaiting();
})()));
self.addEventListener("message", e => {
  if (e.data === "cap-nhat") self.skipWaiting();
  if (e.data === "nhuong") nhuong = true; // có bản mới chờ thay thì ngừng tải từ điển, bản mới tải tiếp
  if (e.data === "tai-tu-dien") e.waitUntil(luuTuDien().catch(() => {}));
});
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("nem-") && k !== CACHE && k !== DICT).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url); if (u.origin !== self.location.origin || u.pathname.endsWith("/service-worker.js")) return;
  const trang = e.request.mode === "navigate" && /\/(index\.html)?$/.test(u.pathname), kho = u.pathname.includes("/tu-dien/") ? DICT : CACHE;
  e.respondWith((async () => {
    const c = await caches.open(kho), co = await c.match(trang ? "./index.html" : e.request); if (co) return co;
    const r = await fetch(e.request);
    if (r.status === 200) { const b = r.clone(); e.waitUntil(c.put(e.request, b).catch(() => {})); }
    return r;
  })());
});
