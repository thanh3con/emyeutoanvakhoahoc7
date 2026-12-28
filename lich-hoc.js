/* Lịch học, chuỗi ngày, hẹn ôn lại và sao lưu tiến độ. Tệp này GIỐNG HỆT NHAU ở app lớp 3 và app lớp 7.
   Phần riêng của từng lớp (bài nào học tuần nào) nằm ở ke-hoach-tuan.js, nạp trước tệp này.
   Quy tắc chính: học kì I là tuần 1 đến 18, học kì II là tuần 19 đến 35. Đang ở kì nào thì chỉ lấy bài của kì đó. */
window.LichHoc = (() => {
  "use strict";
  const K = window.KE_HOACH, NGAY = 86400000, CUOI_K1 = 18, CUOI_NAM = 35;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Ngày: đếm theo giờ trên máy, không theo giờ quốc tế ---------- */
  const so = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / NGAY);
  const khoa = n => new Date(n * NGAY).toISOString().slice(0, 10);
  const tuKhoa = s => (/^\d{4}-\d{2}-\d{2}$/.test(s || "") ? Math.round(Date.parse(s + "T00:00:00Z") / NGAY) : NaN);
  const thu2 = n => n - ((n + 3) % 7);           // số 0 là thứ Năm 1/1/1970
  const ngan = n => { const d = new Date(n * NGAY); return `${d.getUTCDate()}/${d.getUTCMonth() + 1}`; };

  /* ---------- Năm học ---------- */
  // Mồng 1 Tết. Năm chưa có trong bảng thì bố mẹ tự nhập ngày nghỉ.
  const MONG_1 = { 2026: "2026-02-17", 2027: "2027-02-06", 2028: "2028-01-26", 2029: "2029-02-13", 2030: "2030-02-03", 2031: "2031-01-23" };
  let cai = {};
  function doc() { try { cai = JSON.parse(localStorage.getItem(K.khoa) || "{}") || {}; } catch { cai = {}; } if (typeof cai !== "object") cai = {}; return cai; }
  function ghi() { try { localStorage.setItem(K.khoa, JSON.stringify(cai)); } catch { /* máy chặn bộ nhớ thì dùng tạm trong phiên này */ } }
  doc();
  const namHoc = n => { const d = new Date(n * NGAY); return d.getUTCMonth() >= 7 ? d.getUTCFullYear() : d.getUTCFullYear() - 1; };
  function moc(nam) {
    const khaiGiang = tuKhoa(`${nam}-09-05`), w1 = thu2(khaiGiang + 6), c = cai[nam] || {}, tet = tuKhoa(MONG_1[nam + 1]);
    const macDinh = { hk2: w1 + 133, tet0: tet ? thu2(tet - 3) : NaN, tet1: tet ? thu2(tet - 3) + 13 : NaN };
    const lay = (k) => { const v = tuKhoa(c[k]); return Number.isFinite(v) ? v : macDinh[k]; };
    return { w1, hk2: lay("hk2"), tet0: lay("tet0"), tet1: lay("tet1"), macDinh };
  }
  const laTuanNghi = (t2, m) => { let c = 0; for (let i = 0; i < 5; i += 1) if (t2 + i >= m.tet0 && t2 + i <= m.tet1) c += 1; return c >= 3; };
  /* pha: truoc (sắp khai giảng), hoc, on (tuần đệm sau tuần 18), tet, he */
  function luc(n = so()) {
    const nam = namHoc(n), m = moc(nam), t2 = thu2(n), ra = (ky, tuan, pha) => ({ nam, ky, tuan, pha, t2 });
    if (n >= m.hk2) {
      let dem = 0;
      for (let t = thu2(m.hk2); t <= t2; t += 7) if (!laTuanNghi(t, m)) dem += 1;
      if (n >= m.tet0 && n <= m.tet1 || laTuanNghi(t2, m)) return ra(2, Math.max(CUOI_K1 + 1, CUOI_K1 + dem), "tet");
      return CUOI_K1 + dem > CUOI_NAM ? ra(2, CUOI_NAM, "he") : ra(2, CUOI_K1 + dem, "hoc");
    }
    if (n < m.w1) return ra(1, 1, "truoc");
    const tuan = Math.floor((t2 - m.w1) / 7) + 1;
    return tuan > CUOI_K1 ? ra(1, CUOI_K1, n >= m.tet0 && n <= m.tet1 ? "tet" : "on") : ra(1, tuan, "hoc");
  }
  const kyCua = tuan => (tuan > CUOI_K1 ? 2 : 1);
  const tenKy = ky => (ky === 2 ? "Học kì II" : "Học kì I");

  /* ---------- Bài học theo tuần ---------- */
  const bai = new Map();
  Object.entries(K.mon).forEach(([mon, x]) => x.bai.forEach(([id, ten, tu, den]) => bai.set(id, { id, ten, mon, tu, den, ky: kyCua(tu) })));
  const cua = (mon, ky) => [...bai.values()].filter(b => b.mon === mon && (!ky || b.ky === ky));
  // Tuần của riêng một môn: lớp học nhanh hay chậm hơn thì bố mẹ chỉnh, nhưng không vượt sang kì khác.
  function tuanMon(mon) {
    const t = luc(); if (t.pha === "he") return CUOI_NAM;
    const lech = cai[t.nam]?.lech?.[t.ky]?.[mon] || 0;
    return Math.min(t.ky === 1 ? CUOI_K1 : CUOI_NAM, Math.max(t.ky === 1 ? 1 : CUOI_K1 + 1, t.tuan + lech));
  }
  // Tuần này đã học tới một nội dung chưa. Nghỉ hè thì ôn cả năm, còn lại chỉ tính trong kì đang học.
  function daToi(mon, tuan) { const t = luc(); return t.pha === "he" || (kyCua(tuan) === t.ky && tuan <= tuanMon(mon)); }
  const daHoc = id => { const b = bai.get(id); return Boolean(b) && daToi(b.mon, b.tu); };
  // Bài lớp đang học: bài bắt đầu gần nhất tính tới tuần này.
  function dangHoc(mon) { const w = tuanMon(mon), ds = cua(mon, luc().ky); return ds.filter(b => b.tu <= w).sort((a, b) => b.tu - a.tu)[0] || ds[0]; }
  // Chặng nên học tiếp: bài lớp đang học, rồi bài cũ còn bỏ dở, rồi bài sắp tới trong cùng kì.
  function nenHoc(mon, xong, ky = luc().ky) {
    const ds = cua(mon, ky).sort((a, b) => a.tu - b.tu), con = ds.filter(b => !xong.includes(b.id));
    if (ky !== luc().ky) return con[0] || ds[0];
    const nay = dangHoc(mon);
    return con.find(b => b.id === nay.id) || con.find(b => daHoc(b.id)) || con[0] || nay;
  }
  const nhan = id => { const b = bai.get(id); return b ? (b.tu === b.den ? `Tuần ${b.tu}` : `Tuần ${b.tu} đến ${b.den}`) : ""; };

  /* ---------- Hẹn ôn lại: câu sai quay lại sau 1, 3, 7, 21 ngày ---------- */
  const GIAN = [1, 3, 7, 21];
  // Trả về lịch hẹn mới của câu; null nghĩa là đã nhớ chắc, câu rời sổ. Làm đúng trước hẹn thì hẹn giữ nguyên.
  function hen(cu, dung) {
    const n = so();
    if (!dung) return { buoc: 0, hen: n + GIAN[0] };
    if (Number.isFinite(cu.hen) && cu.hen > n) return { buoc: cu.buoc || 0, hen: cu.hen };
    const b = (cu.buoc || 0) + 1;
    return b >= GIAN.length ? null : { buoc: b, hen: n + GIAN[b] };
  }
  const denHen = c => !Number.isFinite(c.hen) || c.hen <= so();
  const chuHen = c => { const d = Number.isFinite(c.hen) ? c.hen - so() : 0; return d <= 0 ? "Đến hẹn hôm nay" : d === 1 ? "Hẹn ngày mai" : `Hẹn sau ${d} ngày`; };

  /* ---------- Chuỗi ngày: mỗi tuần được nghỉ 2 ngày, nghỉ Tết không tính ---------- */
  const NGHI = 2;
  function chuoi(ds) {
    const S = new Set((ds || []).map(tuKhoa).filter(Number.isFinite)), nay = so(), t2 = thu2(nay), dau = Math.min(...S), hut = {};
    let dem = 0;
    for (let n = nay; n >= dau; n -= 1) {
      if (S.has(n)) { dem += 1; continue; }
      if (n === nay) continue;
      const m = moc(namHoc(n)); if (n >= m.tet0 && n <= m.tet1) continue;
      const w = thu2(n); hut[w] = (hut[w] || 0) + 1;
      if (hut[w] > NGHI) break;
    }
    return { dem, xong: S.has(nay), tuan: ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((ten, i) => ({ ten, co: S.has(t2 + i), nay: t2 + i === nay })) };
  }
  const themNgay = ds => [...new Set([...(ds || []), khoa(so())])].sort().slice(-400);
  // Hồ sơ cũ chỉ lưu "số ngày liên tiếp" và ngày cuối: dựng lại danh sách ngày để không mất chuỗi.
  const ngayTuChuoi = (dem, cuoi) => { const n = tuKhoa(cuoi); return Number.isFinite(n) ? Array.from({ length: Math.min(400, Math.max(1, dem || 1)) }, (_, i) => khoa(n - i)).reverse() : []; };

  /* ---------- Bài hôm nay ----------
     kho: các câu ĐÃ học tới trong kì, mỗi câu { id, mon, tu, kho, q }. on: câu sai đến hẹn, cùng dạng.
     Trả về tối đa 3 câu ôn, 5 câu trộn giữa các bài, 1 câu khó để cuối; thiếu câu ôn thì bù câu trộn. */
  const SO_ON = 3, SO_CAU = 9;
  const xao = ds => { const c = [...ds]; for (let i = c.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
  function lapBai({ kho, on, daGap }) {
    const dung = new Set(), gap = new Set(daGap || []), lay = (x, vai) => { dung.add(x.id); return { ...x, vai }; };
    const chuaGapTruoc = ds => { const c = xao(ds.filter(x => !dung.has(x.id))); return [...c.filter(x => !gap.has(x.id)), ...c.filter(x => gap.has(x.id))]; };
    const phanOn = on.slice(0, SO_ON).map(x => lay(x, "on"));
    // Câu khó lấy từ bài đã học xong; tuần đầu kì chưa có bài nào xong thì lấy bài đang học.
    const cuTu = x => x.tu < (dangHoc(x.mon)?.tu ?? 0);
    const dsKho = kho.filter(x => x.kho), khoCu = dsKho.filter(cuTu);
    const mon = xao([...new Set(kho.map(x => x.mon))]);
    const kh = chuaGapTruoc((khoCu.length ? khoCu : dsKho).filter(x => x.mon === mon[0]))[0] || chuaGapTruoc(khoCu.length ? khoCu : dsKho)[0];
    const phanKho = kh ? [lay(kh, "kho")] : [];
    const lan = mon.map(m => {
      const ds = kho.filter(x => x.mon === m && !x.kho), moi = chuaGapTruoc(ds.filter(x => !cuTu(x))), cu = chuaGapTruoc(ds.filter(cuTu)), ra = [];
      while (moi.length || cu.length) { if (moi.length) ra.push(moi.shift()); if (cu.length) ra.push(cu.shift()); }
      return ra;
    });
    const phanTron = [], can = SO_CAU - phanOn.length - phanKho.length;
    while (phanTron.length < can && lan.some(l => l.length)) for (const l of lan) if (l.length && phanTron.length < can) phanTron.push(lay(l.shift(), "tron"));
    // Xen câu ôn vào giữa các câu trộn, câu khó để cuối cùng.
    const ra = []; phanTron.forEach((x, i) => { ra.push(x); if (i % 2 === 0 && phanOn.length) ra.push(phanOn.shift()); });
    return [...ra, ...phanOn, ...phanKho];
  }

  /* ---------- Khối lịch trên trang chủ ---------- */
  const chuPha = t => t.pha === "he" ? "Nghỉ hè: ôn lại cả năm" : t.pha === "tet" ? `Nghỉ Tết · ${tenKy(t.ky)}` : t.pha === "on" ? "Ôn cuối học kì I" : t.pha === "truoc" ? "Sắp vào năm học" : `Tuần ${t.tuan} · ${tenKy(t.ky)}`;
  function theHtml({ ngayHoc, dangDo, nut }) {
    const t = luc(), c = chuoi(ngayHoc);
    const loi = c.xong ? "Bài hôm nay xong rồi. Mai gặp lại nhé!" : dangDo ? "Em đang làm dở, vào làm nốt nhé." : `${SO_CAU} câu, khoảng 10 phút: câu cần nhớ lại, câu đang học và một câu khó.`;
    return `<section class="lh" aria-label="Lịch học và bài hôm nay">
      <div class="lh-lich"><h2>${chuPha(t)}</h2><p>${ngan(t.t2)} đến ${ngan(t.t2 + 6)}</p>
        <ul>${Object.entries(K.mon).map(([mon, x]) => { const b = dangHoc(mon); return `<li><span>${esc(x.ten)}</span><b>${t.pha === "he" ? "Cả năm" : esc(b.ten)}</b></li>`; }).join("")}</ul>
        <div class="lh-bome"><button type="button" class="lh-chinh" data-bc="mo">Báo cáo tuần cho bố mẹ</button><button type="button" class="lh-chinh" data-lich="mo">Chỉnh lịch, sao lưu</button></div></div>
      <div class="lh-nay"><h2>Bài hôm nay</h2><p>${loi}</p>
        <ol class="lh-tuan" aria-label="Các ngày đã học trong tuần">${c.tuan.map(d => `<li class="${d.co ? "co" : ""} ${d.nay ? "nay" : ""}"><i aria-hidden="true">${d.co ? "✓" : ""}</i><span>${d.ten}</span>${d.co ? '<em class="lh-an">đã học</em>' : ""}</li>`).join("")}</ol>
        <p class="lh-chuoi">${c.dem ? `<b>${c.dem} ngày</b> trong chuỗi. ` : ""}Mỗi tuần được nghỉ ${NGHI} ngày mà chuỗi vẫn giữ.</p>
        ${c.xong ? "" : nut}</div></section>`;
  }

  /* ---------- Bảng chỉnh lịch và sao lưu ---------- */
  let hop = null, baoLoi = "";
  function moHop() {
    if (!hop) { hop = document.createElement("dialog"); hop.className = "lh-hop"; hop.setAttribute("aria-labelledby", "lhTen"); document.body.append(hop); }
    veHop(); if (!hop.open) hop.showModal();
  }
  function veHop() {
    const t = luc(), m = moc(t.nam), o = (id, n) => `<input type="date" id="${id}" value="${Number.isFinite(n) ? khoa(n) : ""}">`;
    hop.innerHTML = `<form method="dialog"><header><h2 id="lhTen">Lịch học ${t.nam}–${t.nam + 1}</h2><button type="button" class="lh-dong" data-lich="dong" aria-label="Đóng">×</button></header>
      <p>App chỉ giao bài lớp đã học tới, trong đúng học kì. Lịch dưới đây là ước tính, bố mẹ sửa theo thông báo của trường.</p>
      <fieldset><legend>Ngày trong năm học</legend><label>Học kì II bắt đầu ${o("lhHk2", m.hk2)}</label><label>Nghỉ Tết từ ${o("lhTet0", m.tet0)}</label><label>đến hết ${o("lhTet1", m.tet1)}</label></fieldset>
      ${t.pha === "he" ? "" : `<fieldset><legend>Lớp đang học tới bài nào? (${tenKy(t.ky)})</legend>${Object.entries(K.mon).map(([mon, x]) => { const nay = dangHoc(mon); return `<label>${esc(x.ten)} <select id="lhMon-${mon}">${cua(mon, t.ky).map(b => `<option value="${b.id}" ${b === nay ? "selected" : ""}>${esc(b.ten)}</option>`).join("")}</select></label>`; }).join("")}</fieldset>`}
      <div class="lh-nut"><button type="button" class="chinh" data-lich="luu">Lưu lịch</button><button type="button" data-lich="goc">Về lịch mặc định</button></div>
      <fieldset><legend>Sao lưu tiến độ</legend>${trongTrang() ? `<p>${window.claude ? "Tiến độ được lưu chung trong trang này, mở ở máy khác cũng thấy." : "Đây là bản xem trước nên không lưu ra tệp được. Muốn sao lưu thì mở app đã cài trên máy."}</p></fieldset>` : `<p>Tiến độ nằm trong máy này. Lưu ra tệp để phòng khi đổi máy hoặc xóa dữ liệu trình duyệt.</p>
        <div class="lh-nut"><button type="button" data-lich="xuat">Lưu tiến độ ra tệp</button><button type="button" data-lich="nhap">Khôi phục từ tệp</button><input type="file" id="lhTep" accept=".json,application/json" hidden></div></fieldset>`}<p class="lh-bao" role="status">${esc(baoLoi)}</p><div class="lh-nut lh-hoi" hidden><button type="button" class="chinh" data-lich="thay">Thay tiến độ</button><button type="button" data-lich="giu">Giữ tiến độ hiện tại</button></div></form>`;
  }
  const bao = s => { baoLoi = s; const p = hop?.querySelector(".lh-bao"); if (p) { p.textContent = s; if (s) { const h = hop.querySelector(".lh-hoi"); (h && !h.hidden ? h : p).scrollIntoView({ block: "nearest" }); } } };
  function luuLich() {
    const t = luc(), v = id => hop.querySelector("#" + id).value, a = tuKhoa(v("lhHk2")), b = tuKhoa(v("lhTet0")), c = tuKhoa(v("lhTet1")), m = moc(t.nam);
    if (!Number.isFinite(a) || a <= m.w1 + 84 || a > m.w1 + 182) { bao("Ngày bắt đầu học kì II chưa hợp lí. Ngày này thường ở cuối tháng 12 đến tháng 2."); return; }
    if (Number.isFinite(b) !== Number.isFinite(c) || c < b || c - b > 40) { bao("Ngày nghỉ Tết chưa hợp lí. Bố mẹ xem lại ngày bắt đầu và ngày kết thúc."); return; }
    const chon = {}; if (t.pha !== "he") Object.keys(K.mon).forEach(mon => { chon[mon] = [dangHoc(mon).id, v("lhMon-" + mon)]; });
    const c0 = cai[t.nam] ||= {};
    Object.assign(c0, { hk2: khoa(a), tet0: v("lhTet0"), tet1: v("lhTet1") });
    // Chỉ ghi độ lệch khi bố mẹ đổi bài, tính theo tuần của lịch mới.
    const moi = luc();
    if (moi.ky === t.ky && moi.pha !== "he") Object.entries(chon).forEach(([mon, [cu, id]]) => { if (cu === id) return; const x = bai.get(id); ((c0.lech ||= {})[t.ky] ||= {})[mon] = (x.tu > moi.tuan ? x.tu : Math.min(x.den, moi.tuan)) - moi.tuan;
      // Hai bài gối tuần nhau: lùi về đúng tuần mà bài được chọn là bài mới nhất.
      while (dangHoc(mon).id !== id && dangHoc(mon).tu > x.tu && c0.lech[t.ky][mon] > -CUOI_NAM) c0.lech[t.ky][mon] -= 1; });
    ghi(); hop.close(); K.veLai?.();
  }
  /* Sao lưu: gom mọi khóa của app trong bộ nhớ máy vào một tệp .json */
  const cuaApp = k => k.startsWith(K.tienTo), cuaMay = k => /-(nhat-ky|lan-nap)$/.test(k); // nhật ký của cap-nhat.js là chuyện riêng từng máy
  const trongTrang = () => Boolean(window.claude || window.__NEM_STANDALONE_PREVIEW__); // trang Claude không cho lưu tệp
  function goi() { const duLieu = {}; for (let i = 0; i < localStorage.length; i += 1) { const k = localStorage.key(i); if (cuaApp(k) && !cuaMay(k)) duLieu[k] = localStorage.getItem(k); } return { app: K.app, ban: 1, luc: new Date().toISOString(), duLieu }; }
  async function xuat() {
    const ten = `${K.app}-tien-do-${khoa(so())}.json`, tep = new File([JSON.stringify(goi())], ten, { type: "application/json" });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [tep] })) { try { await navigator.share({ files: [tep], title: ten }); bao("Đã mở bảng chia sẻ. Chọn Lưu vào Tệp để giữ bản sao."); } catch (e) { bao(e.name === "AbortError" ? "Chưa lưu tệp." : "Máy không mở được bảng chia sẻ."); } return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(tep); a.download = ten; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    bao(`Đã tạo tệp ${ten} trong thư mục Tải xuống.`);
  }
  // Kiểm tra tệp trước khi ghi; trả về danh sách [khóa, giá trị] hoặc null.
  function docTep(chu) {
    let x; try { x = JSON.parse(chu); } catch { return null; }
    if (!x || x.app !== K.app || typeof x.duLieu !== "object" || !x.duLieu) return null;
    const ds = Object.entries(x.duLieu).filter(([k]) => !cuaMay(k)); if (!ds.length || ds.some(([k, v]) => !cuaApp(k) || typeof v !== "string")) return null;
    return ds.some(([k]) => k === K.khoaChinh) ? { ds, luc: x.luc } : null;
  }
  let choThay = null;
  const hoi = co => { const h = hop?.querySelector(".lh-hoi"); if (h) h.hidden = !co; };
  async function nhap(tep) {
    const x = docTep(await tep.text()); choThay = null; hoi(false);
    if (!x) { bao("Tệp này không phải bản sao lưu của app. Tiến độ trên máy vẫn giữ nguyên."); return; }
    choThay = x; hoi(true); bao(`Thay tiến độ trên máy này bằng bản lưu ngày ${ngan(so(new Date(x.luc)))}? Tiến độ hiện tại sẽ bị thay.`);
  }
  function thay() {
    const x = choThay; if (!x) return;
    const cu = goi().duLieu;
    try { Object.keys(cu).forEach(k => localStorage.removeItem(k)); x.ds.forEach(([k, v]) => localStorage.setItem(k, k === K.khoaChinh && K.sauNhap ? K.sauNhap(v) : v)); }
    catch { x.ds.forEach(([k]) => localStorage.removeItem(k)); Object.entries(cu).forEach(([k, v]) => localStorage.setItem(k, v)); bao("Không khôi phục được. Tiến độ cũ đã được trả lại như trước."); return; }
    location.reload();
  }
  document.addEventListener("click", e => {
    const n = e.target.closest("[data-lich]"); if (!n) return;
    const l = n.dataset.lich;
    if (l === "mo") { baoLoi = ""; moHop(); }
    else if (l === "dong") hop.close();
    else if (l === "luu") luuLich();
    else if (l === "goc") { delete cai[luc().nam]; ghi(); veHop(); bao("Đã về lịch mặc định."); K.veLai?.(); }
    else if (l === "xuat") xuat();
    else if (l === "nhap") hop.querySelector("#lhTep").click();
    else if (l === "thay") thay();
    else if (l === "giu") { choThay = null; hoi(false); bao("Đã giữ nguyên tiến độ hiện tại."); }
  });
  document.addEventListener("change", e => { if (e.target.id === "lhTep" && e.target.files[0]) { nhap(e.target.files[0]); e.target.value = ""; } });

  return { luc, moc, so, khoa, tuKhoa, thu2, ngan, chuPha, kyCua, tenKy, bai: id => bai.get(id), cua, tuanMon, daToi, daHoc, dangHoc, nenHoc, nhan, hen, denHen, chuHen, chuoi, themNgay, ngayTuChuoi, lapBai, theHtml, docTep, goi, SO_CAU, moHop };
})();
