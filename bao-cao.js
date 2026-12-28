/* Sổ ghi hằng ngày và báo cáo tuần cho bố mẹ. Tệp này GIỐNG HỆT NHAU ở app lớp 3 và app lớp 7.
   Mỗi hồ sơ có một sổ: { n: { ngày: { c: { mã bài: [số câu, số đúng] }, s: sao, v: { việc: số lần } } }, w: { thứ Hai: sao cả tuần } }.
   Ngày là số ngày của lich-hoc.js. Chi tiết từng ngày giữ 12 tuần, số sao theo tuần giữ hơn 2 năm.
   App gọi ghi / viec / sao khi có chuyện xảy ra, và gọi gan({...}) một lần để báo cáo biết lấy hồ sơ ở đâu. */
window.BaoCao = (() => {
  "use strict";
  const L = window.LichHoc, GIU_NGAY = 84, GIU_TUAN = 120;
  const DU = 5, YEU = 70, VUNG = 85;   // ít hơn DU câu thì chưa kết luận về một bài
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Ghi sổ ---------- */
  function homNay(so) {
    const d = L.so(), n = so.n ||= {};
    if (!n[d]) { n[d] = {}; Object.keys(n).forEach(k => { if (Number(k) <= d - GIU_NGAY) delete n[k]; }); }
    return n[d];
  }
  function ghi(so, bai, dung) { if (!bai) return; const c = homNay(so).c ||= {}, x = c[bai] ||= [0, 0]; x[0] += 1; if (dung) x[1] += 1; }
  function viec(so, ten) { const v = homNay(so).v ||= {}; v[ten] = (v[ten] || 0) + 1; }
  function sao(so, them) {
    if (!(them > 0)) return;
    const x = homNay(so), t2 = L.thu2(L.so()), w = so.w ||= {};
    x.s = (x.s || 0) + them; w[t2] = (w[t2] || 0) + them;
    Object.keys(w).forEach(k => { if (Number(k) <= t2 - GIU_TUAN * 7) delete w[k]; });
  }

  // Đọc sổ từ bộ nhớ hoặc tệp khôi phục: chỉ giữ những số hợp lệ. Hồ sơ trống thì trả về sổ trống, không tạo ô thừa.
  function sach(x) {
    const la = v => v && typeof v === "object" && !Array.isArray(v), duong = v => Number.isFinite(v) && v > 0, ra = {};
    if (!la(x)) return ra;
    Object.entries(la(x.n) ? x.n : {}).forEach(([d, o]) => {
      if (!/^\d{5}$/.test(d) || !la(o)) return;
      const m = {};
      Object.entries(la(o.c) ? o.c : {}).forEach(([id, v]) => { if (Array.isArray(v) && duong(v[0]) && v[1] >= 0 && v[1] <= v[0]) (m.c ||= {})[id] = [v[0], v[1]]; });
      Object.entries(la(o.v) ? o.v : {}).forEach(([k, v]) => { if (duong(v)) (m.v ||= {})[k] = v; });
      if (duong(o.s)) m.s = o.s;
      if (Object.keys(m).length) (ra.n ||= {})[d] = m;
    });
    Object.entries(la(x.w) ? x.w : {}).forEach(([t, v]) => { if (/^\d{5}$/.test(t) && duong(v)) (ra.w ||= {})[t] = v; });
    return ra;
  }

  /* ---------- Cộng sổ ---------- */
  function gop(so, tu, den) {
    const ra = { cau: 0, dung: 0, sao: 0, bai: {}, viec: {}, ngay: [] };
    for (let d = tu; d <= den; d += 1) {
      const x = so.n?.[d] || {}; let cau = 0, dung = 0;
      Object.entries(x.c || {}).forEach(([id, [a, b]]) => { cau += a; dung += b; const o = ra.bai[id] ||= [0, 0]; o[0] += a; o[1] += b; });
      Object.entries(x.v || {}).forEach(([k, n]) => { ra.viec[k] = (ra.viec[k] || 0) + n; });
      ra.cau += cau; ra.dung += dung; ra.sao += x.s || 0; ra.ngay.push({ d, cau, dung, co: cau > 0 || x.s > 0 || Object.keys(x.v || {}).length > 0 });
    }
    return ra;
  }
  const hoa = s => s.charAt(0).toUpperCase() + s.slice(1);
  const pt = (a, b) => (a ? Math.round(b / a * 100) : 0);
  /* Số liệu của một tuần. hs: { ten, so, ngayHoc, nangCao, phieuLuu, yeuCu() → [{ id, p, chu }] khi sổ còn mới } */
  function tinh(hs, t2) {
    const nay = L.so(), so = hs.so, S = new Set(hs.ngayHoc || []), x = gop(so, t2, t2 + 6), truoc = gop(so, t2 - 7, t2 - 1);
    const danhDau = r => { r.ngay.forEach(n => { n.xong = S.has(L.khoa(n.d)); n.co = n.co || n.xong; }); r.soNgay = r.ngay.filter(n => n.co).length; r.soBai = r.ngay.filter(n => n.xong).length; };
    danhDau(x); danhDau(truoc);
    const mocSo = Math.min(...Object.keys(so.n || {}).map(Number)), bat = Number.isFinite(mocSo) ? mocSo : nay, dangDien = t2 <= nay && t2 + 6 >= nay;
    // Bài cần ôn: xét tuần này cùng tuần trước cho đủ câu, chỉ tính bài lớp đã học tới trong học kì của tuần đó.
    const luc = L.luc(Math.min(nay, t2 + 6)), daToi = id => { const b = L.bai(id); return Boolean(b) && (dangDien ? L.daHoc(id) : luc.pha === "he" || b.ky === luc.ky && b.tu <= luc.tuan); };
    const hai = gop(so, t2 - 7, t2 + 6).bai, cu = gop(so, t2 - 28, t2 - 1).bai;
    // Bài nào tuần này đã đủ câu thì chỉ xét tuần này, để bài vừa tiến bộ không còn bị kể là yếu.
    const du = id => (x.bai[id]?.[0] >= DU);
    const yeu = Object.entries(hai).map(([id, v]) => [id, du(id) ? x.bai[id] : v]).filter(([id, [a, b]]) => a >= DU && pt(a, b) < YEU && daToi(id)).map(([id, [a, b]]) => ({ id, a, b, p: pt(a, b), motTuan: du(id) })).sort((m, n) => m.p - n.p || n.a - m.a).slice(0, 3);
    // Sổ mới ghi chưa đủ hai tuần thì nhờ thêm kết quả gần đây mà app đã có từ trước.
    if (dangDien && bat > t2 - 7) (hs.yeuCu?.() || []).forEach(y => { if (yeu.length < 3 && !((hai[y.id] || [0])[0] >= DU)) yeu.push(y); });
    const laYeu = new Set(yeu.map(y => y.id));
    const tien = [], vung = [];
    Object.entries(x.bai).forEach(([id, [a, b]]) => {
      if (a < DU || !L.bai(id) || laYeu.has(id)) return;
      const p = pt(a, b), c = cu[id], q = c && c[0] >= DU ? pt(...c) : null;
      if (q !== null && p - q >= 15 && p >= 60) tien.push({ id, a, b, p, q }); else if (p >= VUNG) vung.push({ id, a, b, p });
    });
    const trong = t => t >= t2 && t <= t2 + 6;
    x.viec.kho = Object.values(hs.nangCao?.bai || {}).filter(b => b.s && trong(b.t)).length;
    x.viec.trum = Object.values(hs.phieuLuu?.trum || {}).filter(b => trong(b.t)).length;
    return { ...x, truoc, yeu, tien: tien.sort((m, n) => (n.p - n.q) - (m.p - m.q)).slice(0, 3), vung: vung.sort((m, n) => n.a - m.a).slice(0, 3), dangDien, conLai: Math.max(0, t2 + 6 - nay), bat };
  }

  /* ---------- Lời gợi ý ---------- */
  function goiY(hs, r) {
    const ds = [], ten = hs.ten;
    if (!r.soNgay) return [r.dangDien && r.conLai > 3 ? `Tuần mới bắt đầu. Thử hẹn ${ten} một giờ cố định, ví dụ sau bữa tối, mỗi ngày khoảng 10 phút.` : `Tuần này ${ten} chưa học trên app. Thử hẹn một giờ cố định, ví dụ sau bữa tối, chỉ làm Bài hôm nay khoảng 10 phút.`];
    if (r.yeu[0]) ds.push(`Ngồi cùng ${ten} xem lại bài "${tenBai(r.yeu[0].id)}" khoảng 10 phút, nhờ ${ten} giảng lại cho bố mẹ nghe.`);
    if (r.cau >= 15 && pt(r.cau, r.dung) < 60) ds.push(`${ten} đang sai khá nhiều. Chưa cần làm thêm câu, nên bấm Gợi ý và đọc kĩ lời giải.`);
    if (r.soNgay >= 4) ds.push(`${ten} học đều ${r.soNgay} ngày. Nên khen việc tự ngồi vào học, không chỉ khen điểm.`);
    else if (!r.dangDien || r.conLai <= 2) ds.push(`Mới học ${r.soNgay} ngày. Học 4 đến 5 ngày, mỗi ngày 10 phút, dễ nhớ hơn học dồn một buổi.`);
    if (r.cau >= 20 && pt(r.cau, r.dung) >= 90 && !r.viec.kho) ds.push(`${ten} làm đúng gần hết. Có thể rủ thử một bài ở ${H.tenKho}.`);
    if (!ds.length) ds.push(`Hỏi ${ten} hôm nay học được điều gì mới, rồi nhờ ${ten} kể lại một câu thấy khó.`);
    return ds.slice(0, 2).map(hoa);
  }

  /* ---------- Bảng báo cáo ---------- */
  /* H: { ds() → [{ id, ten, so, ngayHoc, nangCao, phieuLuu, cauSai() → [{ de, chon, dap, n, bai }] }], dang() → id đang chọn, chu(chữ) → HTML, tenKho, moBai(id hồ sơ, mã bài) } */
  let H = null, hop = null, ai = "", tuan = 0;
  const tenBai = id => L.bai(id)?.ten || id, monBai = id => window.KE_HOACH.mon[L.bai(id)?.mon]?.ten || "";
  const VIEC = [["kho", n => `${n} bài khó ở ${H.tenKho}`], ["trum", n => `Hạ ${n} trùm`], ["loivan", n => `${n} bài toán có lời văn`], ["viet", n => `Viết xong ${n} đoạn văn`], ["choi", n => `Chơi xong ${n} lượt trò chơi`]];
  const vach = p => `<span class="bc-vach" aria-hidden="true"><i style="width:${Math.max(3, p)}%"></i></span>`;
  function cot(r) {
    const cao = Math.max(10, ...r.ngay.map(n => n.cau)), nay = L.so();
    return `<ol class="bc-ngay" aria-label="Số câu đã làm mỗi ngày">${r.ngay.map((n, i) => `<li class="${n.d === nay ? "nay" : ""} ${n.d > nay ? "chua" : ""}"><b>${n.d > nay ? "" : n.d < r.bat && n.xong ? "–" : n.cau}</b><span class="bc-cot" aria-hidden="true"><i style="height:${n.cau ? Math.max(6, n.cau / cao * 100) : 0}%"></i></span><span>${["T2", "T3", "T4", "T5", "T6", "T7", "CN"][i]}</span><em>${n.xong ? '<i aria-hidden="true">✓</i><span class="lh-an">xong Bài hôm nay</span>' : ""}</em></li>`).join("")}</ol>`;
  }
  function noiDung(hs, r) {
    const ten = esc(hs.ten), p = pt(r.cau, r.dung), t = r.truoc, sai = hs.cauSai().slice(0, 3), viecs = VIEC.filter(([k]) => r.viec[k]).map(([k, f]) => esc(f(r.viec[k])));
    const cuHon = tuan + 6 < r.bat, thieu = r.ngay.some(n => n.xong && n.d < r.bat);
    const dong = (x, chu, nut) => `<li><div><b>${esc(tenBai(x.id))}</b><small>${esc(monBai(x.id))}. ${chu}</small>${vach(x.p)}</div>${nut ? `<button type="button" data-bc="bai" data-v="${esc(x.id)}">Mở bài</button>` : ""}</li>`;
    const sang = [...r.tien.map(x => dong(x, `Trước đúng ${x.q}%, tuần này ${x.p}%`)), ...r.vung.map(x => dong(x, `Đúng ${x.b}/${x.a} câu`))].slice(0, 4).join("");
    return `<p class="bc-chinh">${r.soNgay ? `${hoa(ten)} học <b>${r.soNgay} ngày</b>${r.cau ? `, làm <b>${r.cau} câu</b>, đúng <b>${p}%</b>` : ""}.` : r.dangDien ? `Tuần này ${ten} chưa học buổi nào.` : `Tuần đó ${ten} không học trên app.`}</p>
      <p>${r.soBai ? `Xong Bài hôm nay ${r.soBai} ngày. ` : ""}${t.soNgay ? `Tuần trước: ${t.soNgay} ngày${t.cau ? `, ${t.cau} câu, đúng ${pt(t.cau, t.dung)}%` : ""}.` : ""}${r.dangDien && r.conLai ? " Tuần này chưa hết." : ""}</p>
      ${cuHon ? `<p class="bc-ghi">Số câu và từng bài chỉ có từ ngày ${L.ngan(r.bat)}. Tuần này chỉ biết ngày nào xong Bài hôm nay.</p>` : thieu ? `<p class="bc-ghi">Số câu và từng bài chỉ đếm từ ngày ${L.ngan(r.bat)}.</p>` : ""}
      ${r.cau ? `<section><h3>Số câu mỗi ngày</h3>${cot(r)}<p class="bc-ghi">Dấu ✓ là ngày làm xong Bài hôm nay.</p></section>` : ""}
      ${cuHon ? "" : `<section><h3>Cần ôn thêm</h3>${r.yeu.length ? `<ul class="bc-ds">${r.yeu.map(x => dong(x, x.chu || `${x.motTuan ? "Tuần" : "Hai tuần"} ${r.dangDien ? x.motTuan ? "này" : "nay" : "đó"} đúng ${x.b}/${x.a} câu`, true)).join("")}</ul>` : `<p>${r.cau || r.truoc.cau ? `Chưa thấy bài nào yếu. Một bài cần từ ${DU} câu trở lên mới đủ để nhận xét.` : "Chưa có câu nào để nhận xét."}</p>`}</section>`}
      ${sang ? `<section><h3>Tiến bộ và làm tốt</h3><ul class="bc-ds">${sang}</ul></section>` : ""}
      ${viecs.length ? `<section><h3>Đã làm thêm</h3><p>${viecs.join(". ")}.</p></section>` : ""}
      ${sai.length && r.dangDien ? `<section><h3>Vài câu ${ten} còn sai</h3><p>Bố mẹ có thể hỏi miệng, rồi mở ra xem đáp án.</p>${sai.map(c => `<details class="bc-cau"><summary>${H.chu(c.de)}${c.chon?.length ? `<small>${c.chon.map(x => H.chu(x)).join(" · ")}</small>` : ""}</summary><p>Đáp án: <b>${H.chu(c.dap)}</b>. ${esc(tenBai(c.bai))}, đã sai ${c.n} lần.</p></details>`).join("")}</section>` : ""}
      ${r.dangDien ? `<section class="bc-goi"><h3>Bố mẹ có thể làm gì</h3><ul>${goiY(hs, r).map(g => `<li>${esc(g)}</li>`).join("")}</ul></section>` : ""}`;
  }
  function ve() {
    const ds = H.ds(), hs = ds.find(x => x.id === ai) || ds[0], nay = L.thu2(L.so()), r = tinh(hs, tuan), t = L.luc(tuan === nay ? L.so() : tuan + 4);
    const dau = Math.max(nay - GIU_NGAY + 7, Math.min(nay, L.thu2(r.bat), ...(hs.ngayHoc || []).map(k => L.thu2(L.tuKhoa(k))).filter(Number.isFinite)));
    hop.innerHTML = `<div class="bc"><header><h2 id="bcTen">Báo cáo tuần</h2><button type="button" class="lh-dong" data-bc="dong" aria-label="Đóng">×</button></header>
      ${ds.length > 1 ? `<div class="lh-ky" role="group" aria-label="Chọn bé">${ds.map(x => `<button type="button" data-bc="ai" data-v="${x.id}" aria-pressed="${x === hs}">${esc(x.ten)}</button>`).join("")}</div>` : ""}
      <nav class="bc-tuan" aria-label="Chọn tuần"><button type="button" data-bc="lui" ${tuan <= dau ? "disabled" : ""} aria-label="Tuần trước">←</button><p><b>${esc(L.chuPha(t))}</b><span>${L.ngan(tuan)} đến ${L.ngan(tuan + 6)}</span></p><button type="button" data-bc="toi" ${tuan >= nay ? "disabled" : ""} aria-label="Tuần sau">→</button></nav>
      ${noiDung(hs, r)}
      <p class="bc-ghi">Báo cáo chỉ tính phần ${esc(hs.ten)} làm trong app này, không thay cho nhận xét của thầy cô.</p></div>`;
  }
  function mo() {
    if (!hop) { hop = document.createElement("dialog"); hop.className = "lh-hop bc-hop"; hop.setAttribute("aria-labelledby", "bcTen"); document.body.append(hop); }
    ai = H.dang(); tuan = L.thu2(L.so()); ve(); if (!hop.open) hop.showModal(); hop.scrollTop = 0;
  }
  document.addEventListener("click", e => {
    const n = e.target.closest("[data-bc]"); if (!n || !H) return;
    const l = n.dataset.bc, v = n.dataset.v;
    if (l === "mo") mo();
    else if (l === "dong") hop.close();
    else if (l === "ai") { ai = v; ve(); hop.querySelector(`[data-bc=ai][data-v="${v}"]`)?.focus(); }
    else if (l === "lui" || l === "toi") { tuan += l === "lui" ? -7 : 7; ve(); const k = hop.querySelector(`[data-bc=${l}]`); (k.disabled ? hop.querySelector(`[data-bc=${l === "lui" ? "toi" : "lui"}]`) : k)?.focus({ preventScroll: true }); }
    else if (l === "bai") { hop.close(); H.moBai(ai || H.ds()[0].id, v); }
  });
  return { ghi, viec, sao, sach, tinh, gan: h => { H = h; }, mo };
})();
