/* Khu nâng cao: Đỉnh Mây (lớp 3) và Đấu trường Nem (lớp 7). Tệp này GIỐNG HỆT NHAU ở hai app.
   Bài nằm ở nang-cao-bai.js. Lịch học lấy từ lich-hoc.js: nội dung lớp chưa học thì chưa mở.
   Mỗi bài: { t: tầng 1–3, de, dap, goi: [hướng nghĩ, bước đầu], giai: [từng dòng], dv, hinh, tu }
   dap: số hoặc "a/b" (gõ đáp số); { tap: [..] } (gõ nhiều số); ["đúng", "sai", …] (chọn, đáp án đúng đứng đầu);
   { cm: [[khẳng định, lí do đúng, lí do sai, …], …] } (chứng minh từng bước). */
window.NangCao = (() => {
  "use strict";
  const D = window.NANG_CAO, L = window.LichHoc, TANG = ["", "Khởi động", "Leo núi", "Lên đỉnh"], MO_TANG = 3;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const bai = new Map();
  // Mã bài là tên dạng kèm số thứ tự, nên thêm bài mới thì viết ở cuối danh sách của dạng.
  D.dang.forEach(d => d.bai.forEach((b, i) => { b.id = `${d.id}-${i + 1}`; b.dang = d; bai.set(b.id, b); }));

  let goc = null, H = {}, xem = { trang: "chinh" }, dongHo = 0;
  const luuTru = () => { const s = H.kho(); s.bai ||= {}; s.lan ||= {}; s.thi ||= []; return s; };
  const cua = id => luuTru().bai[id] || {};
  const ghi = (id, x) => { const s = luuTru(); s.bai[id] = { ...s.bai[id], ...x }; H.luu(); };

  /* ---------- Lịch học ---------- */
  const he = () => L.luc().pha === "he";
  function daToi(b) {
    const tu = b.tu || b.dang.tu || 0; if (!tu || he()) return true;
    const ky = L.kyCua(tu), nay = L.luc().ky; return ky < nay || (ky === nay && L.tuanMon(b.dang.mon) >= tu);
  }
  const moDuoc = d => d.bai.filter(daToi), sao = id => cua(id).s || 0;
  const cungKy = d => he() || !d.ky || d.ky === L.luc().ky;

  /* ---------- Tầng ---------- */
  const trongTang = (d, t) => moDuoc(d).filter(b => b.t === t);
  function tangMo(d, t) { if (t === 1) return true; const ds = trongTang(d, t - 1); return tangMo(d, t - 1) && ds.filter(b => sao(b.id)).length >= Math.min(MO_TANG, ds.length); }
  const conThieu = (d, t) => { const ds = trongTang(d, t - 1); return Math.max(0, Math.min(MO_TANG, ds.length) - ds.filter(b => sao(b.id)).length); };
  const khoaHomNay = id => { const c = cua(id); return !c.s && c.xem === L.so(); };
  // Bài nên làm tiếp: đổi dạng sau mỗi bài; dạng vừa phải xem lời giải thì quay về tầng dễ hơn.
  function baiTiep(chi) {
    const s = luuTru(), ds = (chi ? [chi] : D.dang.filter(d => cungKy(d))).filter(d => moDuoc(d).length);
    const ung = ds.map(d => {
      const con = [3, 2, 1].filter(t => tangMo(d, t)).map(t => trongTang(d, t).find(b => !sao(b.id) && !khoaHomNay(b.id))).filter(Boolean);
      return con.length ? { d, b: s.lan[d.id]?.kho ? con[con.length - 1] : con[0] } : null;
    }).filter(Boolean);
    ung.sort((x, y) => (s.lan[x.d.id]?.n || 0) - (s.lan[y.d.id]?.n || 0));
    return ung[0]?.b || null;
  }

  /* ---------- Chữ và số ---------- */
  const chu = v => H.dinhDang(v).replace(/\^\{([^{}]*)\}/g, "<sup>$1</sup>").replace(/\^(\d+|[a-z])/g, "<sup>$1</sup>")
    .replace(/_\{([^{}]*)\}/g, "<sub>$1</sub>").replace(/\[\[(.+?)\/\/(.+?)\]\]/g, '<span class="nc-ps"><span>$1</span><span>$2</span></span>').replace(/\{([A-Za-z]{3})\}/g, '<span class="nc-mu">$1</span>');
  const soVn = v => typeof v === "string" ? v.replace("-", "−") : (v < 0 ? "−" : "") + (Number.isInteger(v) ? String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : String(Math.abs(v)).replace(".", ","));
  // Đọc số học sinh gõ. "1.250" có thể là 1250 hoặc 1,25 nên trả về mọi cách đọc.
  function docSo(t) {
    const s = String(t).replace(/[−–—]/g, "-").replace(/[\s\u00a0]/g, "").replace(/^[a-zA-Z]=/, "").replace(/^\+/, "");
    const mot = x => { if (/^-?\d{1,3}(\.\d{3})+$/.test(x)) return [Number(x.replace(/\./g, "")), Number(x.split(".").length === 2 ? x : NaN)]; const y = x.replace(",", "."); return /^-?\d+(\.\d+)?$/.test(y) ? [Number(y)] : []; };
    const p = s.split("/"); if (p.length === 2) return mot(p[0]).flatMap(a => mot(p[1]).filter(Boolean).map(b => a / b));
    return p.length === 1 ? mot(s) : [];
  }
  const gan = (a, b) => Math.abs(a - b) < 1e-6, giaTri = v => typeof v === "number" ? v : docSo(v)[0];
  // Bỏ đơn vị nếu em gõ kèm
  const boDv = (b, t) => { const dv = String(b.dv || "").trim(); let s = String(t).trim(); if (dv && s.toLowerCase().endsWith(dv.toLowerCase())) s = s.slice(0, -dv.length); return s.replace(/[°%]$/, ""); };
  function kieu(b) { return Array.isArray(b.dap) ? "chon" : b.dap?.tap ? "tap" : b.dap?.cm ? "cm" : "so"; }
  function docTap(t) { return String(t).split(/\s*(?:;|và|hoặc)\s*/).filter(Boolean).map(x => docSo(x)[0]); }
  function dung(b, tl) {
    const k = kieu(b); if (k === "chon") return tl === 0;
    if (k === "tap") { const g = docTap(tl), d = b.dap.tap; return g.length === d.length && d.every(x => g.some(y => gan(x, y))) && g.every(y => d.some(x => gan(x, y))); }
    return docSo(boDv(b, tl)).some(x => gan(x, giaTri(b.dap)));
  }
  // Đề bảo viết phân số tối giản mà em để phân số chưa rút gọn thì nhắc, không trừ sao.
  function chuaGon(b, tl) { const p = /tối giản/.test(b.de) && docSo(tl).length === 1 && String(tl).replace(/\s/g, "").match(/^[-−]?(\d+)\/[-−]?(\d+)$/); if (!p) return false; let [a, c] = [Number(p[1]), Number(p[2])]; while (c) [a, c] = [c, a % c]; return a > 1; }
  const hopLe = (b, tl) => { const k = kieu(b); return k === "chon" ? tl >= 0 : k === "tap" ? docTap(tl).length > 0 && docTap(tl).every(Number.isFinite) : docSo(boDv(b, tl)).some(Number.isFinite); };
  const dapChu = b => { const k = kieu(b); return k === "chon" ? chu(b.dap[0]) : k === "tap" ? b.dap.tap.map(soVn).join("; ") : k === "cm" ? "Đã chứng minh xong" : chu(typeof b.dap === "string" ? b.dap.replace("-", "−") : soVn(b.dap)) + (b.dv ? (/^[°%]/.test(b.dv) ? "" : " ") + esc(b.dv) : ""); };
  // Trộn đáp án theo mã bài: mở lại bài vẫn thấy đúng thứ tự cũ.
  function tron(id, n) { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ---------- Hình ---------- */
  const SAO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.500 2.900 6.200 6.800.8-5 4.600 1.300 6.700-6-3.400-6 3.400 1.300-6.700-5-4.600 6.800-.8z"/></svg>';
  const ngoiSao = n => `<span class="nc-sao" role="img" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => `<i class="${i <= n ? "co" : ""}">${SAO}</i>`).join("")}</span>`;
  const KHOA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z"/></svg>';
  const NUI = `<svg class="nc-nui" viewBox="0 70 1200 290" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><path class="n1" d="M420 360 640 190l90 60 170-130 190 150 110-40v130z"/><path class="tuyet" d="m900 120 64 50.500-26-8-24 20-28-18-30 14-26-4z"/><path class="n2" d="M300 360q170-120 360-70t300-30 240 20v80z"/><path class="duong" d="M560 336q90-10 120-50t90-44 60-40 66-70"/><g class="trai"><path d="m560 334 26-34 26 34z"/><path d="m752 250 20-27 20 27z"/></g><path class="co" d="M900 122V84l30 10-30 10"/><g class="may"><path d="M1040 136a18 18 0 0 1 34-8 22 22 0 0 1 40 6 14 14 0 0 1-2 28h-70a13 13 0 0 1-2-26zM560 128a14 14 0 0 1 26-6 17 17 0 0 1 32 4 11 11 0 0 1-2 22h-54a10 10 0 0 1-2-20z"/></g></svg>`;

  /* ---------- Trang chính ---------- */
  const lui = (v, ten) => `<button type="button" class="nc-lui" data-nc="${v}">← ${ten}</button>`;
  function tongKet() { const ds = D.dang.filter(cungKy).flatMap(moDuoc); return { ds: ds.length, xong: ds.filter(b => sao(b.id)).length, sao: [...bai.keys()].reduce((s, id) => s + sao(id), 0) }; }
  function theDang(d) {
    const mo = moDuoc(d), khoa = !mo.length;
    return `<button type="button" class="nc-the" data-nc="dang" data-v="${d.id}" ${khoa ? "disabled" : ""} style="--c:${d.mau}"><svg class="nc-bt" viewBox="0 0 48 48" aria-hidden="true">${d.bt}</svg><b>${esc(d.ten)}</b><span>${esc(d.mo)}</span>${khoa ? `<em>${KHOA} Mở từ tuần ${d.tu}, khi lớp học tới</em>` : `<span class="nc-tang">${[1, 2, 3].map(t => { const ds = trongTang(d, t), x = ds.filter(b => sao(b.id)).length; return `<i class="${tangMo(d, t) ? "" : "khoa"}">${TANG[t]} <b>${x}/${ds.length}</b></i>`; }).join("")}</span>`}</button>`;
  }
  const phutChu = p => p >= 60 && p % 60 === 0 ? `${p / 60} giờ` : `${p} phút`;
  function theDe(e) {
    const lan = luuTru().thi.filter(x => x.de === e.id), nhat = lan.reduce((m, x) => Math.max(m, x.diem / x.tong), 0), dang = luuTru().deDo?.de === e.id, ds = dang ? luuTru().deDo.ids : chonDe(e);
    return `<article class="nc-de"><h3>${esc(e.ten)}</h3><p>${ds.length} bài, ${phutChu(e.phut)}. ${esc(e.mo)}</p>${lan.length ? `<p class="nc-cao">Đã thi ${lan.length} lần, cao nhất ${Math.round(nhat * 100)}%</p>` : ""}<button type="button" class="${H.nut[1]}" data-nc="thi" data-v="${e.id}">${dang ? "Thi tiếp" : "Vào thi"}</button></article>`;
  }
  function chinh() {
    const t = tongKet(), tiep = baiTiep(), nay = D.dang.filter(d => cungKy(d)), khac = D.dang.filter(d => !cungKy(d)), ky = L.luc().ky;
    const nhom = (ten, ds) => ds.length ? `<h2 class="nc-nhom">${ten}</h2><div class="nc-luoi">${ds.map(theDang).join("")}</div>` : "";
    return `<header class="nc-dau">${NUI}<div><h1>${esc(D.ten)}</h1><p>${esc(D.mo)}</p>
        <p class="nc-dem"><b>${t.xong}/${t.ds}</b> bài đã giải <span>${SAO}<b>${t.sao}</b></span></p>
        ${tiep ? `<button type="button" class="${H.nut[0]}" data-nc="bai" data-v="${tiep.id}">${t.xong ? "Bài tiếp theo" : "Thử bài đầu tiên"}: ${esc(tiep.dang.ten)}</button>` : "<p><b>Em đã giải hết các bài đang mở. Giỏi quá!</b></p>"}</div></header>
      ${D.nhom.map(([k, ten]) => nhom(ten, nay.filter(d => d.nhom === k))).join("")}
      <h2 class="nc-nhom">Thi thử</h2><div class="nc-luoi de">${D.de.filter(e => chonDe(e).length >= 4).map(theDe).join("")}</div>
      ${khac.length ? `<details class="lh-gap"><summary>${L.tenKy(3 - ky)} (${ky === 1 ? "chưa học" : "đã học xong"}) <span>${khac.length} dạng</span></summary><div class="nc-luoi">${khac.map(theDang).join("")}</div></details>` : ""}
      <p class="nc-ghi">Bài và lời giải do app tự soạn. Bài tính được đã kiểm lại bằng máy; bố mẹ hoặc thầy cô nên xem qua trước khi dùng để đánh giá.</p>`;
  }

  /* ---------- Trang một dạng ---------- */
  function trangDang() {
    const d = D.dang.find(x => x.id === xem.dang), sau = d.bai.filter(b => !daToi(b));
    return `${lui("chinh", D.ten)}<header class="nc-dau2" style="--c:${d.mau}"><svg class="nc-bt" viewBox="0 0 48 48" aria-hidden="true">${d.bt}</svg><div><h1>${esc(d.ten)}</h1><p>${esc(d.mo)}</p></div></header>
      <section class="nc-meo"><h2>Cách nghĩ</h2><ul>${d.meo.map(m => `<li>${chu(m)}</li>`).join("")}</ul></section>
      ${[1, 2, 3].map(t => { const ds = trongTang(d, t), mo = tangMo(d, t); if (!ds.length) return "";
        return `<section class="nc-bac ${mo ? "" : "khoa"}"><h2>${TANG[t]}</h2><p>${mo ? ["", "Làm quen với cách nghĩ.", "Cần hai, ba bước.", "Bài khó nhất, nghĩ lâu là chuyện bình thường."][t] : `${KHOA} Giải thêm ${conThieu(d, t)} bài ${TANG[t - 1]} để mở.`}</p><div>${ds.map((b, i) => { const c = cua(b.id); return `<button type="button" class="nc-so ${c.s ? "xong" : ""}" data-nc="bai" data-v="${b.id}" ${mo ? "" : "disabled"} aria-label="Bài ${i + 1}, ${c.s ? c.s + " sao" : "chưa giải"}"><b>${i + 1}</b>${c.s ? ngoiSao(c.s) : `<small>${c.xem ? "làm lại" : c.g || c.sai ? "đang làm" : ""}</small>`}</button>`; }).join("")}</div></section>`; }).join("")}
      ${sau.length ? `<p class="nc-ghi">Còn ${sau.length} bài sẽ mở khi lớp học tới (từ tuần ${Math.min(...sau.map(b => b.tu || d.tu))}).</p>` : ""}`;
  }

  /* ---------- Trang một bài ---------- */
  function moBai(id) {
    const b = bai.get(id), c = cua(id), laiNgayKhac = c.xem && c.xem !== L.so() && !c.s;
    // Bài đã xem lời giải thì hôm khác làm lại từ đầu, được nhiều nhất 2 sao.
    if (laiNgayKhac) ghi(id, { g: 0, sai: 0, loai: [], xem: 0, lai: 1 });
    xem = { trang: "bai", bai: id, dang: b.dang.id, tl: kieu(b) === "chon" ? -1 : "", xong: false, noi: "", buoc: 0, loaiB: [], saiB: 0, chamXem: false, loiGiai: khoaHomNay(id) };
  }
  const oNhap = (b, v) => `<label class="nc-o"><span>${kieu(b) === "tap" ? "Đáp số (nhiều số thì cách nhau bằng dấu ;)" : "Đáp số"}</span><span class="nc-o2"><input id="ncO" type="text" autocomplete="off" inputmode="${kieu(b) === "tap" ? "text" : H.phim}" value="${esc(v)}">${b.dv ? `<b>${esc(b.dv)}</b>` : ""}</span></label>`;
  const nutChon = (b, chon, { loai = [], khoa = false, hien = false } = {}) => `<div class="nc-chon">${tron(b.id, b.dap.length).map((k, i) => `<button type="button" data-nc="chon" data-v="${k}" class="${chon === k ? "duoc" : ""} ${hien && k === 0 ? "dung" : ""} ${loai.includes(k) || (hien && chon === k && k) ? "sai" : ""}" aria-pressed="${chon === k}" ${khoa || loai.includes(k) ? "disabled" : ""}><i>${"ABCDE"[i]}</i><span>${chu(b.dap[k])}</span></button>`).join("")}</div>`;
  const deBai = b => `<div class="nc-debai"><p>${chu(b.de)}</p>${H.docNut ? H.docNut(b.de) : ""}${b.hinh ? `<figure class="nc-hinh">${b.hinh}</figure>` : ""}${b.gt ? `<table class="nc-gtkl"><tbody><tr><th scope="row"><abbr title="Giả thiết">GT</abbr></th><td>${b.gt.map(chu).join("<br>")}</td></tr><tr><th scope="row"><abbr title="Kết luận">KL</abbr></th><td>${chu(b.kl)}</td></tr></tbody></table>` : ""}</div>`;
  const loiGiai = b => `<section class="nc-giai"><h2>Lời giải</h2><ol>${(b.dap?.cm ? [...b.dap.cm.map(x => `${x[0]} (${x[1]})`), ...(b.giai || [])] : b.giai).map(g => `<li>${chu(g)}</li>`).join("")}</ol>${kieu(b) === "cm" ? "" : `<p class="nc-ds">Đáp số: <b>${dapChu(b)}</b></p>`}</section>`;
  function buocCm(b, X, khoa) {
    const cm = b.dap.cm, da = cm.slice(0, X.buoc), nay = cm[X.buoc];
    return `<ol class="nc-cm">${da.map(x => `<li>${chu(x[0])} <em>(${chu(x[1])})</em></li>`).join("")}</ol>${nay && !khoa ? `<div class="nc-buoc"><p>Bước ${X.buoc + 1}/${cm.length}</p><h2>${chu(nay[0])}</h2><p>Vì sao?</p><div class="nc-chon">${tron(b.id + X.buoc, nay.length - 1).map((k, i) => `<button type="button" data-nc="lido" data-v="${k}" class="${X.loaiB.includes(k) ? "sai" : ""}" ${X.loaiB.includes(k) ? "disabled" : ""}><i>${"ABCDE"[i]}</i><span>${chu(nay[k + 1])}</span></button>`).join("")}</div></div>` : ""}`;
  }
  function trangBai() {
    const b = bai.get(xem.bai), c = cua(b.id), d = b.dang, k = kieu(b), g = c.g || 0, het = xem.xong || xem.loiGiai, daGiai = c.s && !xem.xong, ds = trongTang(d, b.t);
    const toiDa = Math.max(1, Math.min(c.lai ? 2 : 3, 3 - g - (k === "chon" || k === "cm" ? Math.min(2, c.sai || 0) : 0)));
    const tiep = xem.xong || xem.loiGiai ? baiTiep() : null;
    const nho = b.goi.map((t, i) => i < g ? `<li><b>${["Hướng nghĩ", "Bước đầu"][i]}:</b> ${chu(t)}</li>` : "").join("");
    return `${lui("dang", esc(d.ten))}<article class="nc-bai" style="--c:${d.mau}"><header><p>${TANG[b.t]} · Bài ${ds.indexOf(b) + 1}/${ds.length}</p>${het ? "" : daGiai ? `<p>Em đã giải, được ${c.s} sao</p>` : `<p>Giải được bây giờ: ${ngoiSao(toiDa)}</p>`}</header>
      ${deBai(b)}
      ${nho && !xem.loiGiai ? `<ul class="nc-goi">${nho}</ul>` : ""}
      ${k === "cm" ? buocCm(b, xem, het) : k === "chon" ? nutChon(b, xem.tl, { loai: het ? [] : c.s ? [] : c.loai || [], khoa: het, hien: het }) : het ? "" : oNhap(b, xem.tl)}
      <div class="nc-noi" aria-live="polite">${xem.noi ? `<p class="${xem.xong ? "tot" : "lai"}">${xem.noi}</p>` : ""}</div>
      ${het ? `${loiGiai(b)}<div class="nc-nut">${tiep ? `<button type="button" class="${H.nut[0]}" data-nc="bai" data-v="${tiep.id}">Bài tiếp theo: ${esc(tiep.dang.ten)}</button>` : ""}<button type="button" class="${H.nut[1]}" data-nc="dang" data-v="${d.id}">Xem dạng này</button></div>`
        : `<div class="nc-nut">${k === "cm" ? "" : `<button type="button" class="${H.nut[0]}" data-nc="kiem" ${hopLe(b, xem.tl) ? "" : "disabled"}>Kiểm tra</button>`}${g < b.goi.length ? `<button type="button" class="${H.nut[1]}" data-nc="goi">Gợi ý ${g + 1}/${b.goi.length}</button>` : xem.chamXem ? "" : `<button type="button" class="${H.nut[1]}" data-nc="hoi-giai">Xem lời giải</button>`}</div>
      ${xem.chamXem ? `<div class="nc-hoi"><p>${c.s ? "Xem lại lời giải của bài này?" : "Xem lời giải thì hôm nay bài này chưa có sao. Từ mai em làm lại được, tối đa 2 sao."}</p><div class="nc-nut"><button type="button" class="${H.nut[1]}" data-nc="giai">Xem lời giải</button><button type="button" class="${H.nut[0]}" data-nc="nghi-tiep">Em nghĩ thêm</button></div></div>` : ""}`}</article>`;
  }
  function ghiLan(b, kho) { const s = luuTru(); s.n = (s.n || 0) + 1; s.lan[b.dang.id] = { n: s.n, kho: kho ? 1 : 0 }; }
  function traoSao(b, n) { const cu = sao(b.id); ghi(b.id, { s: Math.max(cu, n), t: L.so() }); if (n > cu) H.congSao(n - cu); return Math.max(0, n - cu); }
  function xongBai(b) {
    const c = cua(b.id), k = kieu(b), g = c.g || 0, phat = k === "chon" || k === "cm" ? Math.min(2, c.sai || 0) : 0, truoc = c.s || 0;
    const n = Math.max(1, Math.min(c.lai ? 2 : 3, 3 - g - phat)), moTruoc = [2, 3].filter(t => tangMo(b.dang, t)).length;
    ghiLan(b, g >= 2); const them = truoc ? 0 : traoSao(b, n); H.luu();
    const moSau = [2, 3].filter(t => tangMo(b.dang, t)).length;
    xem.xong = true; xem.noi = `<b>Đúng rồi!</b> ${truoc ? "Em vẫn nhớ cách làm." : `Em được ${them} sao.`}${moSau > moTruoc ? ` Tầng ${TANG[moSau + 1]} đã mở!` : ""}`; H.am("dung"); if (moSau > moTruoc) H.mung?.();
  }
  const NHAC = ["Chưa đúng. Em đọc lại đề, xem còn dữ kiện nào chưa dùng.", "Chưa đúng. Thử với số nhỏ hơn hoặc vẽ hình ra giấy xem sao.", "Vẫn chưa đúng. Em mở gợi ý thử nhé, không sao đâu."];

  /* ---------- Thi thử ---------- */
  function chonDe(e) {
    const s = luuTru(), daThi = new Set(s.thi.slice(-3).flatMap(x => x.ids || [])), ra = [];
    const kho = D.dang.filter(d => (!e.nhom || e.nhom === d.nhomDe) && cungKy(d)).flatMap(moDuoc);
    const thu = (ds, n) => {
      // Ưu tiên bài chưa gặp, rồi rải đều các dạng.
      const con = ds.filter(b => !ra.includes(b)).sort((a, b) => (sao(a.id) ? 2 : 0) + (daThi.has(a.id) ? 1 : 0) - (sao(b.id) ? 2 : 0) - (daThi.has(b.id) ? 1 : 0) || tronSo(a.id) - tronSo(b.id));
      for (let i = 0; i < n && con.length; i += 1) { const dem = d => ra.filter(x => x.dang === d).length, muc = b => (sao(b.id) ? 2 : 0) + (daThi.has(b.id) ? 1 : 0); let tot = 0; con.forEach((b, j) => { if (muc(b) * 3 + dem(b.dang) < muc(con[tot]) * 3 + dem(con[tot].dang)) tot = j; }); ra.push(con.splice(tot, 1)[0]); }
    };
    e.lay.forEach((n, i) => thu(kho.filter(b => b.t === i + 1 && kieu(b) !== "cm"), n));
    if (e.cm) thu(kho.filter(b => kieu(b) === "cm"), 1);
    return ra.map(b => b.id);
  }
  // Thứ tự ngẫu nhiên nhưng giữ nguyên trong một ngày, để số bài ghi trên thẻ khớp với đề khi vào thi.
  const tronSo = id => { let h = L.so() + luuTru().thi.length * 97; for (const c of id) h = (h * 33 + c.charCodeAt(0)) >>> 0; return (h * 2654435761) >>> 0; };
  const deDang = () => { const x = luuTru().deDo; return x && x.ids.every(id => bai.has(id)) ? x : null; };
  const diemCua = (e, b) => kieu(b) === "cm" ? e.cm : e.diem[b.t - 1];
  function vaoThi(id) {
    const e = D.de.find(x => x.id === id), s = luuTru();
    if (!deDang() || s.deDo.de !== id) { s.deDo = { de: id, ids: chonDe(e), tl: {}, i: 0, het: Date.now() + e.phut * 60000 }; H.luu(); }
    xem = { trang: "thi" }; chayDongHo();
  }
  const conLai = () => Math.max(0, Math.ceil(((deDang()?.het || 0) - Date.now()) / 1000));
  const gio = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  function chayDongHo() {
    clearInterval(dongHo);
    dongHo = setInterval(() => {
      if (!goc?.querySelector(".nc") || xem.trang !== "thi" || !deDang()) { clearInterval(dongHo); return; }  // đã sang trang khác thì thôi, đề vẫn được giữ
      const o = goc.querySelector(".nc-gio"); if (o) o.textContent = gio(conLai());
      if (!conLai()) nop();
    }, 1000);
  }
  const daLam = (b, tl) => kieu(b) === "cm" ? (tl?.buoc || 0) >= b.dap.cm.length : tl !== undefined && hopLe(b, tl);
  function trangThi() {
    const x = deDang(), e = D.de.find(y => y.id === x.de), b = bai.get(x.ids[x.i]), tl = x.tl[b.id], k = kieu(b), xongB = x.ids.filter(id => daLam(bai.get(id), x.tl[id])).length;
    const than = xem.hoiNop ? `<div class="nc-hoi"><h2>Nộp bài bây giờ?</h2><p>${xongB < x.ids.length ? `Em còn ${x.ids.length - xongB} bài chưa làm.` : "Em đã làm hết các bài."}</p><div class="nc-nut"><button type="button" class="${H.nut[0]}" data-nc="nop">Nộp bài</button><button type="button" class="${H.nut[1]}" data-nc="lam-tiep">Làm tiếp</button></div></div>`
      : `<article class="nc-bai" style="--c:${b.dang.mau}"><header><p>Bài ${x.i + 1}/${x.ids.length}</p><p>${soVn(diemCua(e, b))} điểm</p></header>${deBai(b)}
        ${k === "cm" ? buocCm(b, { buoc: 0, loaiB: [], ...tl }, false) + (daLam(b, tl) ? "<p><b>Em đã làm xong bài chứng minh.</b></p>" : "") : k === "chon" ? nutChon(b, tl ?? -1) : oNhap(b, tl ?? "")}
        <div class="nc-nut"><button type="button" class="${H.nut[1]}" data-nc="toi" data-v="${x.i - 1}" ${x.i ? "" : "disabled"}>← Bài trước</button>${x.i < x.ids.length - 1 ? `<button type="button" class="${H.nut[0]}" data-nc="toi" data-v="${x.i + 1}">Bài sau →</button>` : `<button type="button" class="${H.nut[0]}" data-nc="hoi-nop">Nộp bài</button>`}</div></article>`;
    return `<div class="nc-thanh">${lui("chinh", "Tạm ra ngoài")}<h1>${esc(e.ten)}</h1><p>Còn <b class="nc-gio" role="timer">${gio(conLai())}</b></p></div>
      <nav class="nc-ds-bai" aria-label="Các bài trong đề">${x.ids.map((id, i) => `<button type="button" data-nc="toi" data-v="${i}" class="${daLam(bai.get(id), x.tl[id]) ? "roi" : ""}" ${i === x.i && !xem.hoiNop ? 'aria-current="true"' : ""} aria-label="Bài ${i + 1}, ${daLam(bai.get(id), x.tl[id]) ? "đã làm" : "chưa làm"}">${i + 1}</button>`).join("")}<button type="button" class="nop" data-nc="hoi-nop">Nộp bài</button></nav>${than}`;
  }
  function nop() {
    const x = deDang(); if (!x) return; clearInterval(dongHo);
    const e = D.de.find(y => y.id === x.de), s = luuTru(); let diem = 0, tong = 0;
    const kq = x.ids.map(id => {
      const b = bai.get(id), tl = x.tl[id], toi = diemCua(e, b); tong += toi; let ty = 0;
      if (kieu(b) === "cm") ty = Math.max(0, (tl?.buoc || 0) - (tl?.sai || 0)) / b.dap.cm.length; else ty = tl !== undefined && dung(b, tl) ? 1 : 0;
      const d = Math.round(toi * ty * 4) / 4; diem += d;
      return { id, d, toi, tl: kieu(b) === "cm" ? null : tl };
    });
    let them = 0; kq.forEach(k => { const b = bai.get(k.id); if (k.d === k.toi) { const cu = sao(b.id); if (cu < 3) { ghi(b.id, { s: 3, t: L.so() }); them += 3 - cu; } } else if (!sao(b.id)) ghi(b.id, { xem: L.so() }); });
    s.thi = [...s.thi, { de: e.id, t: L.so(), diem, tong, ids: x.ids }].slice(-40); s.deDo = null; H.luu(); if (them) H.congSao(them);
    xem = { trang: "ket", e, kq, diem, tong, them }; H.am(diem / tong >= .5 ? "dung" : "xong"); ve(true);
  }
  function trangKet() {
    const { e, kq, diem, tong, them } = xem, pt = diem / tong;
    return `${lui("chinh", D.ten)}<header class="nc-ket"><h1>${esc(e.ten)}</h1><p class="nc-diem"><b>${soVn(diem)}</b>/${soVn(tong)} điểm</p><p>${pt >= .8 ? "Xuất sắc! Em đã sẵn sàng cho đề khó hơn." : pt >= .5 ? "Tốt lắm! Đây là đề khó, được từng này là rất đáng khen." : "Đề này khó thật. Xem lời giải từng bài, lần sau em sẽ khác."}${them ? ` Em nhận thêm ${them} sao.` : ""}</p></header>
      <div class="nc-xem">${kq.map((k, i) => { const b = bai.get(k.id), het = k.d === k.toi; return `<details ${het ? "" : "class=\"chua\""}><summary><i>${het ? "✓" : "×"}</i><span>Bài ${i + 1}. ${esc(b.dang.ten)}</span><b>${soVn(k.d)}/${soVn(k.toi)}</b></summary>${deBai(b)}${kieu(b) === "cm" ? "" : `<p>Em trả lời: <b>${k.tl === undefined || k.tl === -1 || k.tl === "" ? "bỏ trống" : kieu(b) === "chon" ? chu(b.dap[k.tl]) : esc(k.tl)}</b></p>`}${loiGiai(b)}</details>`; }).join("")}</div>
      <div class="nc-nut"><button type="button" class="${H.nut[0]}" data-nc="chinh">Về ${esc(D.ten)}</button></div>`;
  }

  /* ---------- Vẽ và bấm ---------- */
  function ve(len) {
    if (!goc) return;
    if (xem.trang === "thi" && !deDang()) xem = { trang: "chinh" };
    goc.innerHTML = `<div class="nc">${xem.trang === "chinh" ? `${lui("nha", H.tenNha)}` + chinh() : xem.trang === "dang" ? trangDang() : xem.trang === "bai" ? trangBai() : xem.trang === "thi" ? trangThi() : trangKet()}</div>`;
    if (len) scrollTo(0, 0);
  }
  const giuO = () => { const o = goc?.querySelector("#ncO"); if (!o) return; if (xem.trang === "bai") xem.tl = o.value; else if (xem.trang === "thi") { const x = deDang(); if (o.value.trim()) x.tl[x.ids[x.i]] = o.value; else delete x.tl[x.ids[x.i]]; H.luu(); } };
  function kiem() {
    const b = bai.get(xem.bai); if (!hopLe(b, xem.tl) || xem.xong) return;
    if (dung(b, xem.tl) && chuaGon(b, xem.tl)) { xem.noi = "Giá trị đúng rồi. Em rút gọn phân số nữa là xong."; ve(); goc.querySelector("#ncO")?.select(); return; }
    if (dung(b, xem.tl)) { xongBai(b); ve(); goc.querySelector(".nc-noi")?.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    const c = cua(b.id), n = c.s ? (xem.saiLai = (xem.saiLai || 0) + 1) : (c.sai || 0) + 1;
    if (!c.s) ghi(b.id, { sai: n, ...(kieu(b) === "chon" ? { loai: [...(c.loai || []), xem.tl] } : {}) });
    xem.noi = NHAC[Math.min(n, 3) - 1]; if (kieu(b) === "chon") xem.tl = -1; H.am("sai"); ve(); goc.querySelector("#ncO")?.select();
  }
  const VIEC = {
    nha: () => H.veNha(), chinh: () => { xem = { trang: "chinh" }; ve(true); }, dang: v => { xem = { trang: "dang", dang: v || xem.dang }; ve(true); },
    bai: v => { moBai(v); ve(true); }, kiem,
    chon: v => { if (xem.trang === "thi") { const x = deDang(); x.tl[x.ids[x.i]] = Number(v); H.luu(); } else xem.tl = Number(v); ve(); goc.querySelector(`[data-nc=chon][data-v="${v}"]`)?.focus({ preventScroll: true }); },
    lido: v => {
      const k = Number(v), thi = xem.trang === "thi", x = thi && deDang(), b = bai.get(thi ? x.ids[x.i] : xem.bai), X = thi ? (x.tl[b.id] = { buoc: 0, loaiB: [], sai: 0, ...x.tl[b.id] }) : xem;
      if (k === 0) { X.buoc += 1; X.loaiB = []; if (!thi) { xem.noi = ""; if (X.buoc >= b.dap.cm.length) xongBai(b); else H.am("dung"); } }
      else if (thi) { X.sai += 1; X.buoc += 1; X.loaiB = []; }  // khi thi, chọn sai thì mất điểm bước đó và đi tiếp
      else { X.loaiB.push(k); if (!sao(b.id)) ghi(b.id, { sai: (cua(b.id).sai || 0) + 1 }); xem.noi = "Lí do này chưa đúng. Em nhìn lại giả thiết và các bước đã có."; H.am("sai"); }
      if (thi) H.luu(); ve();
    },
    goi: () => { const c = cua(xem.bai); ghi(xem.bai, { g: (c.g || 0) + 1 }); ve(); goc.querySelector(".nc-goi li:last-child")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); },
    "hoi-giai": () => { xem.chamXem = true; ve(); }, "nghi-tiep": () => { xem.chamXem = false; ve(); },
    giai: () => { const b = bai.get(xem.bai); if (!sao(b.id)) { ghi(b.id, { xem: L.so() }); ghiLan(b, true); H.luu(); } xem.loiGiai = true; xem.noi = ""; ve(); goc.querySelector(".nc-giai")?.scrollIntoView({ block: "start", behavior: "smooth" }); },
    thi: v => { vaoThi(v); if (conLai()) ve(true); else nop(); }, toi: v => { const x = deDang(); if (x.ids[v]) x.i = Number(v); xem.hoiNop = false; H.luu(); ve(true); },
    "hoi-nop": () => { xem.hoiNop = true; ve(true); }, "lam-tiep": () => { xem.hoiNop = false; ve(true); }, nop
  };
  document.addEventListener("click", e => { const n = e.target.closest?.("[data-nc]"); if (!n || !goc?.contains(n)) return; giuO(); if (xem.trang === "thi" && !conLai()) { nop(); return; } VIEC[n.dataset.nc]?.(n.dataset.v); });
  document.addEventListener("input", e => { if (e.target.id !== "ncO" || !goc?.contains(e.target)) return; giuO(); if (xem.trang === "bai") { const k = goc.querySelector("[data-nc=kiem]"); if (k) k.disabled = !hopLe(bai.get(xem.bai), xem.tl); } });
  document.addEventListener("keydown", e => { if (e.key !== "Enter" || e.target.id !== "ncO" || !goc?.contains(e.target)) return; e.preventDefault(); giuO(); if (xem.trang === "bai") kiem(); else { const x = deDang(); if (x && x.i < x.ids.length - 1) VIEC.toi(x.i + 1); } });

  /* H: { kho() → chỗ lưu tiến độ, luu(), congSao(n), am("dung"|"sai"|"xong"), mung(), dinhDang(chữ) → HTML, docNut, nut: [lớp nút chính, lớp nút phụ], phim, tenNha, veNha() } */
  let khoCu = null;
  function mount(o, h) {
    // Đổi sang hồ sơ của bé khác thì về trang đầu, không để lại bài của bé trước.
    const k = h.kho(); if (khoCu !== k) { khoCu = k; xem = { trang: "chinh" }; }
    goc = o; H = { dinhDang: esc, nut: ["", ""], phim: "text", tenNha: "Trang chủ", am() {}, ...h }; if (xem.trang === "thi") chayDongHo(); ve(); }
  const veDau = () => { xem = { trang: "chinh" }; };
  // Thẻ mời vào khu nâng cao trên trang chủ.
  function theNha(kho, nut) {
    const cu = H; H = { ...H, kho: () => kho, luu() {} }; const t = tongKet(), b = baiTiep(); H = cu;
    return `<section class="nc-moi">${NUI}<div><h2>${esc(D.ten)}</h2><p>${esc(D.mo)}</p><p class="nc-dem"><b>${t.xong}/${t.ds}</b> bài đã giải <span>${SAO}<b>${t.sao}</b></span></p>${nut(b ? (t.xong ? "Leo tiếp" : "Vào thử sức") : "Xem lại")}</div></section>`;
  }
  // Cho phieu-luu.js mượn cách viết chữ, số và đáp án.
  const muon = (h, viec) => { const cu = H; H = { ...cu, ...h }; try { return viec(); } finally { H = cu; } };
  return { mount, veDau, theNha, bai, dung, kieu, hopLe, docSo, chonDe, soBai: bai.size, muon, chu, dapChu, tron };
})();
