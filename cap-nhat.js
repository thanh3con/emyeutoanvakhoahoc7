/* Tự cập nhật bản đã cài ra màn hình chính, giữ nguyên dữ liệu học. Dùng chung cho app lớp 3 và lớp 7.
   - Bản mới tải ngầm rồi ĐỨNG CHỜ, không chen ngang lúc đang học.
   - Chỉ thay bản khi app ở trang chủ, đã mở được một lúc và không ai chạm; nạp lại đúng một lần, hai lần cách nhau ít nhất 10 phút nên không thể lặp.
     Nếu chưa có lúc rảnh thì lần mở app sau máy tự dùng bản mới.
   - Tiến độ nằm trong localStorage, phần này không bao giờ xóa hay sửa tiến độ.
   - Ghi "nhật ký máy": lần nào trang bị tắt đột ngột thì nhớ lại màn đang mở, số giây và việc vừa làm.
     Safari chỉ hiện màn đen "sự cố xảy ra liên tục" khi trang bị tắt lần nữa trong khoảng 30 giây sau khi tự mở lại,
     nên ngay lần mở lại đó app chuyển sang chế độ nhẹ (mức 1, bị tắt tiếp thì mức 2), giữ trong 3 ngày.
   - Lúc mở app không tự làm việc gì nặng. Từ điển chỉ tải khi mở từ điển (CapNhat.taiTuDien), giọng đọc chỉ hỏi khi bấm nghe.
   app.js gọi CapNhat.chay({ ranh, man }) một lần khi khởi động. */
window.CapNhat = (() => {
  "use strict";
  const KHOA = document.currentScript?.dataset.khoa || "app", NHAT_KY = KHOA + "-nhat-ky", LAN_NAP = KHOA + "-lan-nap";
  const PHUT = 60000, bat = Date.now();
  const doc = (k, mac) => { try { return JSON.parse(localStorage.getItem(k)) ?? mac; } catch { return mac; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* máy chặn bộ nhớ thì thôi */ } };

  /* ---------- Nhật ký máy ---------- */
  const so = doc(NHAT_KY, {}); so.su = Array.isArray(so.su) ? so.su : [];
  // Phiên trước kết thúc mà trang vẫn đang hiện trên màn hình: Safari đã tắt trang đột ngột.
  if (so.phien && !so.phien.an) so.su = [{ luc: so.phien.nhip, man: so.phien.man, giay: Math.round((so.phien.nhip - so.phien.bat) / 1000), ban: so.phien.ban, nhe: so.phien.nhe || 0, viec: so.phien.viec || [] }, ...so.su].slice(0, 8);
  const gan = so.su[0], nhe = gan && bat - gan.luc < 3 * 24 * 60 * PHUT && gan.luc > (so.boQua || 0) ? (gan.nhe ? 2 : 1) : 0;
  if (nhe) document.documentElement.classList.add("che-do-nhe");
  if (nhe > 1) document.documentElement.classList.add("che-do-sieu-nhe");
  // Mốc việc vừa làm, đếm gộp các việc lặp lại: [giây, tên, số lần].
  const viec = [];
  const moc = ten => { const t = viec.find(v => v[1] === ten); if (t) t[2] += 1; else if (viec.length < 12) viec.push([Math.round((Date.now() - bat) / 1000), ten, 1]); };
  let o = { ranh: () => false, man: () => "" }, ban = 0, reg = null, lanCham = 0, lanXem = 0, dangThay = false;
  const nhip = () => { so.phien = { bat, nhip: Date.now(), man: o.man(), ban, nhe, viec, an: document.hidden }; ghi(NHAT_KY, so); };
  const ketThuc = () => { if (so.phien) { so.phien.an = true; so.phien.nhip = Date.now(); ghi(NHAT_KY, so); } };

  /* ---------- Thay bản mới ---------- */
  const dangNoi = () => Boolean(window.speechSynthesis?.speaking);
  const yen = () => !document.hidden && Date.now() - lanCham > 5000 && o.ranh() && !dangNoi() && !document.querySelector("dialog[open]");
  function thay(ep) {
    const moi = reg?.waiting; if (!moi || dangThay) return;
    if (!ep && (!yen() || Date.now() - bat < 6000 || Date.now() - Number(doc(LAN_NAP, 0)) < 10 * PHUT)) return;
    dangThay = true; ghi(LAN_NAP, Date.now());
    // Máy có thể thay chậm vài giây. Lỡ bé vừa bấm vào bài thì đợi bé về trang chủ rồi mới nạp lại.
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      let hen = 0; const nap = () => { if (!ep && !yen()) return; clearInterval(hen); ketThuc(); location.reload(); };
      hen = setInterval(nap, 3000); nap();
    }, { once: true });
    navigator.serviceWorker.controller?.postMessage("nhuong");
    moi.postMessage("cap-nhat");
  }
  function xem() { if (!reg || !navigator.onLine || Date.now() - lanXem < 5 * PHUT) return; lanXem = Date.now(); reg.update().catch(() => {}); }
  async function dangKi() {
    try { reg = await navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" }); } catch { return; }
    lanXem = Date.now();
    setInterval(() => thay(false), 4000);
    navigator.storage?.persist?.().catch(() => {}); // xin máy đừng tự dọn dữ liệu của app
  }

  // Bé mở từ điển thì mới tải kho lớn về máy để lần sau dùng không cần mạng.
  let daTai = false;
  function taiTuDien() { if (daTai || nhe || window.claude || !navigator.serviceWorker?.controller || navigator.connection?.saveData) return; daTai = true; setTimeout(() => { moc("tải từ điển"); navigator.serviceWorker.controller?.postMessage("tai-tu-dien"); }, 5000); }

  /* ---------- Bảng thông tin ở cuối trang ---------- */
  async function docBan() { try { const ds = (await caches.keys()).filter(k => k.startsWith(KHOA + "-v")).map(k => /-v(\d+)$/.exec(k)).filter(Boolean).map(m => Number(m[1])); ban = navigator.serviceWorker?.controller && ds.length ? Math.min(...ds) : Math.max(0, ...ds); } catch { ban = 0; } }
  const gio = t => new Date(t).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
  const may = () => { const m = /(?:CPU (?:iPhone )?OS|Version)[ /]([\d_.]+)/.exec(navigator.userAgent); return `Máy: ${/iP(ad|hone)/.exec(navigator.userAgent)?.[0] || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent) ? "iPad" : "máy tính")}${m ? " " + m[1].replace(/_/g, ".") : ""}, màn ${screen.width}×${screen.height}`; };
  // Vừa bị tắt đột ngột: báo ngay ở đầu trang để người lớn chụp lại.
  function baoLoi() {
    if (!nhe || so.daBao === gan.luc) return;
    const t = document.createElement("div"); t.className = "cn-tin"; t.setAttribute("role", "status");
    t.innerHTML = `<p><b>App vừa bị máy tắt đột ngột</b> và đang chạy chế độ nhẹ. Bài học và điểm vẫn còn nguyên. Bố mẹ bấm "Xem chi tiết" rồi chụp màn hình gửi người sửa app nhé.</p><button type="button" data-tin="xem">Xem chi tiết</button><button type="button" data-tin="dong">Đóng</button>`;
    t.addEventListener("click", e => { const n = e.target.dataset?.tin; if (!n) return; so.daBao = gan.luc; ghi(NHAT_KY, so); t.remove(); if (n === "xem") moBang(); });
    document.body.prepend(t);
  }
  async function moBang() {
    await docBan();
    const d = document.createElement("dialog"); d.className = "cn-bang";
    const su = so.su.map(s => `<li>${gio(s.luc)}: màn "${String(s.man).replace(/[<&"]/g, "")}", sau ${s.giay} giây, bản ${s.ban || "?"}${s.nhe ? `, chế độ nhẹ ${s.nhe}` : ""}${(s.viec || []).length ? `<br><small>${s.viec.map(v => `${Number(v[0])}s ${String(v[1]).replace(/[<&]/g, "")}${v[2] > 1 ? ` ×${Number(v[2])}` : ""}`).join(" · ")}</small>` : ""}</li>`).join("");
    d.innerHTML = `<h2>Phiên bản ${ban || "chạy trên web"}</h2><p>${reg?.waiting ? "Đã tải xong bản mới. App tự thay khi ở trang chủ và không ai chạm, hoặc bấm nút dưới đây." : "App tự tải bản mới khi có mạng. Điểm và sao của các bé luôn được giữ."}</p>${su ? `<h3>Những lần app bị tắt đột ngột</h3><ul>${su}</ul>` : "<p>Chưa ghi nhận lần nào app bị tắt đột ngột.</p>"}<p><small>${may()}${nhe ? `. Đang chạy chế độ nhẹ ${nhe}` : ""}</small></p><div>${nhe ? '<button type="button" data-cn="du">Chạy đầy đủ lại</button>' : ""}${reg?.waiting ? '<button type="button" data-cn="ngay">Cập nhật ngay</button>' : ""}<button type="button" data-cn="dong">Đóng</button></div>`;
    d.addEventListener("click", e => { const n = e.target.dataset?.cn; if (n === "ngay") { d.close(); thay(true); } else if (n === "du") { so.boQua = Date.now(); ketThuc(); ghi(NHAT_KY, so); location.reload(); } else if (n === "dong") d.close(); });
    d.addEventListener("close", () => d.remove()); document.body.append(d); d.showModal();
  }

  function chay(tuyChon) {
    o = { ...o, ...tuyChon };
    if (window.claude || location.protocol === "file:" || !("serviceWorker" in navigator)) return;
    const kieu = document.createElement("style");
    kieu.textContent = ".cn-nut{min-height:44px;white-space:nowrap;padding:6px 14px;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}.cn-bang{width:min(520px,calc(100vw - 32px));padding:24px;border:0;border-radius:24px;color:#2b2140;font-size:1rem;line-height:1.55}.cn-bang h2{margin:0 0 8px;font-size:1.4rem}.cn-bang h3{margin:14px 0 4px;font-size:1.05rem}.cn-bang p{margin:0}.cn-bang ul{margin:0;padding-left:20px}.cn-bang div{display:flex;gap:10px;margin-top:18px}.cn-bang button{min-height:46px;padding:8px 20px;border:0;border-radius:14px;background:#2b2140;color:#fff;font:inherit;font-weight:700}.cn-bang small{opacity:.8}.cn-bang li{margin-top:6px}.cn-tin{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;padding:12px 18px;background:#fff3c4;color:#2b2140;font-size:1rem;line-height:1.45}.cn-tin p{margin:0;flex:1 1 320px;max-width:760px}.cn-tin button{min-height:44px;padding:6px 16px;border:0;border-radius:14px;background:#2b2140;color:#fff;font:inherit;font-weight:700}.che-do-nhe *,.che-do-nhe *::before,.che-do-nhe *::after{animation:none!important;transition:none!important}.che-do-nhe body{background-image:none!important}.che-do-nhe .hero>svg,.che-do-nhe .hinh-nen{display:none!important}.che-do-sieu-nhe *,.che-do-sieu-nhe *::before,.che-do-sieu-nhe *::after{box-shadow:none!important;filter:none!important}";
    document.head.append(kieu);
    const nut = document.createElement("button"); nut.type = "button"; nut.className = "cn-nut"; nut.textContent = "Phiên bản app"; nut.addEventListener("click", moBang);
    document.querySelector("footer")?.append(nut);
    docBan().then(() => { if (ban) nut.textContent = `Phiên bản ${ban}`; nhip(); });
    // 40 giây đầu ghi mỗi giây vì đó là lúc dễ bị tắt nhất, sau đó 5 giây một lần.
    nhip(); let dem = 0; setInterval(() => { dem += 1; if (!document.hidden && (dem < 40 || dem % 5 === 0)) nhip(); }, 1000);
    baoLoi();
    ["pointerdown", "keydown"].forEach(t => addEventListener(t, () => { lanCham = Date.now(); }, { passive: true, capture: true }));
    addEventListener("pagehide", ketThuc);
    document.addEventListener("visibilitychange", () => { if (document.hidden) ketThuc(); else { nhip(); setTimeout(xem, 3000); } });
    const mo = () => setTimeout(() => { moc("xem bản mới"); dangKi(); }, nhe ? 35000 : 4000);
    if (document.readyState === "complete") mo(); else addEventListener("load", mo, { once: true });
  }
  return { chay, nhe, moc, taiTuDien };
})();
