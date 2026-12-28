/* Truyện dài kì và trùm cuối tuần. Tệp này GIỐNG HỆT NHAU ở app lớp 3 và app lớp 7.
   Truyện nằm ở phieu-luu-truyen.js, trùm nằm ở phieu-luu-trum.js. Chấm đáp án dùng chung với nang-cao.js.
   Truyện: em có sẵn đoạn đầu, mỗi ngày làm xong Bài hôm nay thì mở thêm một đoạn. Nghỉ bao lâu cũng không mất đoạn nào.
   Trùm: tới vào thứ Sáu, ở lại tới hết thứ Năm tuần sau, thử lại bao nhiêu lần cũng được. Trùm cũ vẫn chơi lại được trong sổ trùm.
   Mỗi trùm: { id, mon, tu: tuần học tới nội dung, ten, mo, q: [thân, màu, số mắt, đầu], vong: [{ de, dap, dv, goi, giai, hinh }] } */
window.PhieuLuu = (() => {
  "use strict";
  const L = window.LichHoc, N = window.NangCao, T = window.TRUYEN_KY, B = window.TRUM_TUAN;
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const MOI = 5, doan = T.chuong.flatMap((c, i) => c.doan.map((d, j) => ({ c: i, j, d })));   // 5 đoạn một chương
  const dauChuong = T.chuong.map((_, i) => doan.findIndex(x => x.c === i));
  let goc = null, H = {}, xem = { trang: "truyen" };
  const luuTru = (k = H.kho()) => { k.trum ||= {}; k.doc ||= 0; return k; };
  // Số có dấu cách ngăn lớp ("12 500") thì giữ liền một dòng.
  const chu = v => N.muon({ dinhDang: H.dinhDang || esc }, () => N.chu(v)).replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");
  const lui = (v, ten) => `<button type="button" class="nc-lui" data-pl="${v}">← ${ten}</button>`;

  /* ---------- Truyện dài kì ---------- */
  const daMo = ngayHoc => Math.min(doan.length, (ngayHoc || []).length + 1);
  const tenBan = k => (k.ten || "").trim() || T.ban.macDinh;
  const thay = (s, k) => s.replace(/\{ban\}/g, tenBan(k));
  function trangThaiTruyen(kho, ngayHoc) {
    const mo = daMo(ngayHoc), doc = Math.min(kho.doc || 0, mo), moi = mo - doc, x = doan[moi ? doc : mo - 1];
    return { mo, doc, moi, tong: doan.length, c: x.c, chuong: T.chuong[x.c], het: mo >= doan.length };
  }
  const huy = (c, lop = "") => `<svg class="pl-huy ${lop}" viewBox="0 0 120 100" aria-hidden="true" style="--c:${c.mau}">${c.hinh}</svg>`;
  function mucLuc() {
    const k = luuTru(), t = trangThaiTruyen(k, H.ngayHoc()), conChuong = T.chuong.length - T.chuong.filter((_, i) => dauChuong[i] < t.mo).length;
    return `${lui("nha", H.tenNha)}<header class="pl-dau"><div><h1>${esc(T.ten)}</h1><p>${esc(T.mo)}</p><p>Mỗi ngày làm xong Bài hôm nay, em mở thêm một đoạn. Nghỉ vài hôm cũng không mất đoạn nào.</p>
      <p class="pl-dem"><b>${t.mo}/${t.tong}</b> đoạn đã mở</p>${`<button type="button" class="${H.nut[0]}" data-pl="chuong" data-v="${t.c}">${t.moi ? `Đọc ${t.moi > 1 ? `${t.moi} đoạn mới` : "đoạn mới"}` : "Đọc lại chương này"}</button>`}</div>${huy(t.chuong, "to")}</header>
      <div class="pl-chuong">${T.chuong.map((c, i) => { const co = Math.max(0, Math.min(MOI, t.mo - dauChuong[i])); return co ? `<button type="button" data-pl="chuong" data-v="${i}">${huy(c)}<span><small>Chương ${i + 1}</small><b>${esc(c.ten)}</b><i>${co < MOI ? `Đã mở ${co}/${MOI} đoạn` : t.doc >= dauChuong[i] + MOI ? "Đọc xong rồi" : "Đã mở cả chương"}</i></span></button>` : ""; }).join("")}</div>
      ${conChuong ? `<p class="nc-ghi">Còn ${conChuong} chương nữa đang chờ em ở phía trước.</p>` : ""}
      ${t.mo > T.dat ? `<form class="pl-ten" data-pl-ten><label>${esc(T.ban.nhan)}<input name="ten" maxlength="14" autocomplete="off" value="${esc(tenBan(k))}"></label><button type="submit" class="${H.nut[1]}">Lưu tên</button></form>` : ""}`;
  }
  function trangChuong() {
    const k = luuTru(), i = xem.c, c = T.chuong[i], mo = daMo(H.ngayHoc()), dau = dauChuong[i], co = Math.min(MOI, mo - dau), xongNay = H.ngayHoc().includes(L.khoa(L.so())), het = co === MOI;
    const than = c.doan.slice(0, co).map((d, j) => {
      const so = dau + j, ds = thay(d, k).split("\n"), khoa = `tk-${so}-${tenBan(k).replace(/[^\p{L}\p{N}]/gu, "")}`, ke = H.ke && H.ke(khoa, { ten: j ? "" : c.ten, doan: ds });
      const datTen = so === T.dat - 1 ? `<form class="pl-ten noi" data-pl-ten><label>${esc(T.ban.hoi)}<input name="ten" maxlength="14" autocomplete="off" placeholder="${esc(T.ban.macDinh)}" value="${esc(k.ten || "")}"></label><button type="submit" class="${H.nut[0]}">${k.ten ? "Đổi tên" : "Đặt tên"}</button></form>` : "";
      return `<section class="pl-doan ${so >= xem.moiTu ? "moi" : ""}" ${so === xem.moiTu ? 'id="plMoi"' : ""}><p class="pl-so">${so >= xem.moiTu ? "Đoạn mới" : `Đoạn ${j + 1}`}</p>${ke ? ke.nut : ""}${ds.map((p, n) => `<p>${ke ? ke.chu(n) : esc(p)}</p>`).join("")}${datTen}</section>`;
    }).join("");
    const cuoi = mo >= doan.length && i === T.chuong.length - 1 ? "<b>Hết phần một.</b> Phần hai còn đang được viết, em hẹn gặp lại nhé!"
      : het && mo > dau + MOI ? "Hết chương này rồi." : het ? `Hết chương ${i + 1} rồi. Chương ${i + 2} mở sau Bài hôm nay${xongNay ? " của ngày mai" : ""}.` : xongNay ? "Đoạn tiếp theo sẽ mở sau Bài hôm nay của ngày mai." : "Làm xong Bài hôm nay là đoạn tiếp theo mở ra ngay.";
    return `${lui("truyen", T.ten)}<article class="pl-truyen" style="--c:${c.mau}"><header>${huy(c, "to")}<p>Chương ${i + 1}</p><h1>${esc(c.ten)}</h1></header>${than}<footer><p>${cuoi}</p><div class="nc-nut">
      ${het && mo > dau + MOI ? `<button type="button" class="${H.nut[0]}" data-pl="chuong" data-v="${i + 1}">Chương ${i + 2}: ${esc(T.chuong[i + 1].ten)}</button>` : !xongNay && mo < doan.length && H.lamBai ? `<button type="button" class="${H.nut[0]}" ${H.lamBai}>Làm Bài hôm nay</button>` : ""}
      ${i ? `<button type="button" class="${H.nut[1]}" data-pl="chuong" data-v="${i - 1}">Chương trước</button>` : ""}<button type="button" class="${H.nut[1]}" data-pl="nha">${H.tenNha}</button></div></footer></article>`;
  }
  function moChuong(i) {
    const k = luuTru(), mo = daMo(H.ngayHoc()); i = Math.max(0, Math.min(i, doan[mo - 1].c));
    xem = { trang: "chuong", c: i, moiTu: k.doc };
    const toi = Math.min(mo, dauChuong[i] + MOI); if (toi > k.doc && k.doc >= dauChuong[i]) { k.doc = toi; H.luu(); }
  }
  function datTen(v) { const k = luuTru(), t = String(v).replace(/\s+/g, " ").trim().slice(0, 14); k.ten = t || T.ban.macDinh; H.luu(); H.am("dung"); }

  /* ---------- Trùm nào đang tới ---------- */
  // Tuần học tính tại thứ Sáu gần nhất; môn nào bố mẹ chỉnh nhanh, chậm thì trùm theo môn đó.
  function moc() {
    const n = L.so(), thu = (n + 3) % 7, t6 = n - (thu + 3) % 7, nay = L.luc(), a = L.luc(t6);
    return { nay, a, t6, he: nay.pha === "he", tuan: mon => a.tuan + (nay.pha === "he" ? 0 : L.tuanMon(mon) - nay.tuan) };
  }
  // Trùm đã tới: của kì trước thì mở hết, của kì này thì tính tới thứ Sáu gần nhất.
  const daDen = (b, m = moc()) => m.he || L.kyCua(b.tu) < m.nay.ky || (L.kyCua(b.tu) === m.nay.ky && m.a.ky === m.nay.ky && b.tu <= m.tuan(b.mon));
  function trumNay() { const m = moc(); return m.he ? null : B.trum.filter(b => L.kyCua(b.tu) === m.nay.ky && daDen(b, m)).sort((x, y) => y.tu - x.tu)[0] || null; }
  const cuaTrum = (id, k = luuTru()) => k.trum[id] || {};
  const daHa = (b, k) => (cuaTrum(b.id, k).v || 0) >= b.vong.length;
  // Thứ Sáu gần nhất sắp tới có trùm mới (số ngày), 0 nếu từ giờ tới hè không còn trùm nào.
  function ngayTrumMoi() {
    const m = moc(); if (m.he) return 0;
    const con = B.trum.filter(b => L.kyCua(b.tu) >= m.nay.ky && !daDen(b, m));
    for (let n = m.t6 + 7; n < m.t6 + 7 * 45; n += 7) { const a = L.luc(n); if (a.pha === "he") return 0; if (con.some(b => L.kyCua(b.tu) === a.ky && b.tu <= a.tuan + (b.mon && a.ky === m.nay.ky ? L.tuanMon(b.mon) - m.nay.tuan : 0))) return n; }
    return 0;
  }
  const ngayThang = n => L.khoa(n).split("-").slice(1).reverse().map(Number).join("/");
  const trumMoi = () => { const n = ngayTrumMoi(); return n ? `Trùm mới tới vào thứ Sáu ${ngayThang(n)}` : "Trùm mới tới vào năm học sau"; };
  // Hết học kì thì trùm của kì đó cũng rời đi.
  const hanTrum = () => { const n = ngayTrumMoi(), ky = L.luc().ky; let c = n - 1; while (n && c > L.so() && L.luc(c).ky !== ky) c--; const d = c - L.so(); return !n ? "Trùm ở lại tới hết năm học" : d === 0 ? "Trùm ở lại hết hôm nay" : d === 1 ? "Trùm ở lại tới hết ngày mai" : d < 7 ? "Trùm ở lại tới hết thứ Năm" : `Trùm ở lại tới hết ngày ${ngayThang(c)}`; };

  /* ---------- Vẽ trùm ---------- */
  const TOI = "#2b2440", TRANG = "#fff";
  const gai = Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 56 : 76, a = i * Math.PI / 12; return `${(100 + r * Math.sin(a)).toFixed(1)},${(108 - r * Math.cos(a)).toFixed(1)}`; }).join(" ");
  const THAN = {
    tron: '<path d="M100 40c44 0 66 34 66 72s-26 62-66 62-66-24-66-62 22-72 66-72z"/>', vuong: '<rect x="38" y="48" width="124" height="124" rx="28"/>',
    nui: '<path d="M100 34q14 0 24 22l44 92q10 26-16 26H48q-26 0-16-26l44-92q10-22 24-22z"/>', cao: '<path d="M100 28c36 0 50 26 50 60v66c0 18-10 24-20 14l-8-8-12 11q-10 8-20 0l-12-11-8 8c-10 10-20 4-20-14V88c0-34 14-60 50-60z"/>',
    may: '<path d="M60 166a33 33 0 0 1-9-65 35 35 0 0 1 40-46 40 40 0 0 1 60 23 34 34 0 0 1-3 88z"/>', gai: `<polygon points="${gai}" stroke-linejoin="round" stroke-width="14"/>`
  };
  const DAU = {
    sung: c => `<path d="M62 62Q40 50 44 22q18 8 34 28zM138 62q22-12 18-40-18 8-34 28z" fill="${TRANG}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`, tai: c => `<path d="M58 70 44 22l38 26zM142 70l14-48-38 26z" fill="${c}"/>`,
    angten: c => `<path d="M80 52 68 22M120 52l12-30" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="67" cy="18" r="9" fill="#ffc93c"/><circle cx="133" cy="18" r="9" fill="#ffc93c"/>`, la: () => '<path d="M100 50V28" stroke="#2f8f55" stroke-width="6" stroke-linecap="round"/><path d="M100 30c-6-18-24-20-34-16 4 14 18 22 34 16zM100 30c6-18 24-20 34-16-4 14-18 22-34 16z" fill="#45ad6b"/>',
    mien: () => '<path d="M66 52V16l18 16 16-22 16 22 18-16v36z" fill="#ffc93c" stroke="#c98a00" stroke-width="4" stroke-linejoin="round"/>', toc: c => `<path d="M84 50Q74 30 82 16M100 46V12M116 50q10-20 2-34" stroke="${c}" stroke-width="8" stroke-linecap="round" fill="none"/>`
  };
  function quai(b, ban, lop = "") {
    const [than, mau, mat, dau] = b.q, y = than === "nui" ? 104 : than === "may" ? 106 : 96, xs = mat === 1 ? [100] : mat === 3 ? [66, 100, 134] : [78, 122], r = mat === 1 ? 26 : mat === 3 ? 15 : 19;
    const nhin = xs.map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="${TRANG}"/><circle cx="${x + (ban ? 0 : 3)}" cy="${y + 3}" r="${r * .48}" fill="${TOI}"/><circle cx="${x + 5}" cy="${y - 2}" r="${r * .17}" fill="${TRANG}"/>`).join("");
    const may = ban ? "" : mat === 1 ? `<path d="M74 ${y - 26}l52-8" stroke="${TOI}" stroke-width="8" stroke-linecap="round"/>` : `<path d="M${xs[0] - r} ${y - r - 12}l${r * 1.7} 10M${xs[xs.length - 1] + r} ${y - r - 12}l-${r * 1.7} 10" stroke="${TOI}" stroke-width="7" stroke-linecap="round"/>`;
    const mieng = ban ? `<path d="M78 134q22 26 44 0z" fill="${TOI}"/><path d="M90 145q10 6 20 0" stroke="#ff8fa3" stroke-width="5" stroke-linecap="round" fill="none"/>` : `<path d="M76 146q24-22 48 0" fill="none" stroke="${TOI}" stroke-width="7" stroke-linecap="round"/><path d="m86 139 5 10 6-13zM114 139l-5 10-6-13z" fill="${TRANG}"/>`;
    return `<svg class="pl-quai ${lop}" viewBox="0 0 200 196" aria-hidden="true"><ellipse cx="100" cy="184" rx="58" ry="8" fill="${TOI}" opacity=".18"/><path d="${ban ? "M40 118Q16 106 14 82M160 118q24-12 26-36" : "M42 122Q18 134 22 156M158 122q24 12 20 34"}" stroke="${mau}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M78 164v18M122 164v18" stroke="${mau}" stroke-width="14" stroke-linecap="round"/>${DAU[dau](mau)}<g fill="${mau}" stroke="${mau}">${THAN[than]}</g><g fill="${TRANG}" opacity=".22"><circle cx="66" cy="136" r="8"/><circle cx="138" cy="66" r="6"/><circle cx="134" cy="140" r="9"/></g>${nhin}${may}${mieng}</svg>`;
  }
  const mau = (b, v) => `<span class="pl-mau" role="img" aria-label="Đã qua ${v} trên ${b.vong.length} vòng">${b.vong.map((_, i) => `<i class="${i < b.vong.length - v ? "con" : ""}"></i>`).join("")}</span>`;

  /* ---------- Sổ trùm ---------- */
  function soTrum() {
    const nay = trumNay(), m = moc(), k = luuTru(), ds = B.trum.filter(b => daDen(b, m)), cu = ds.filter(b => b !== nay), kyNay = m.he ? 0 : m.nay.ky, ha = ds.filter(b => daHa(b)).length;
    const the = b => { const v = cuaTrum(b.id).v || 0, x = daHa(b); return `<button type="button" class="pl-the ${x ? "ban" : ""}" data-pl="trum" data-v="${b.id}" style="--c:${b.q[1]}">${quai(b, x)}<b>${esc(b.ten)}</b><span>${x ? B.daHa : v ? `Còn ${b.vong.length - v} vòng` : "Chưa thử"}</span></button>`; };
    const nhom = (ten, ds2) => ds2.length ? `<h2 class="nc-nhom">${ten}</h2><div class="pl-luoi">${ds2.map(the).join("")}</div>` : "";
    return `${lui("nha", H.tenNha)}<header class="pl-dau trum"><div><h1>Trùm cuối tuần</h1><p>${esc(B.mo)}</p><p>Trùm tới vào thứ Sáu. Em thử bao nhiêu lần cũng được, không mất gì cả.</p><p class="pl-dem"><b>${ha}/${ds.length}</b> ${esc(B.dem)}</p></div></header>
      ${nay ? theLon(nay) : `<p class="pl-cho">${m.he ? "Đang nghỉ hè nên không có trùm mới. Em chọn lại trùm nào mình thích nhé." : `${trumMoi()}, khi lớp đã học tới.`}</p>`}
      ${m.he ? nhom("Học kì I", ds.filter(b => L.kyCua(b.tu) === 1)) + nhom("Học kì II", ds.filter(b => L.kyCua(b.tu) === 2)) : nhom("Trùm đã qua", cu.filter(b => L.kyCua(b.tu) === kyNay)) + (cu.some(b => L.kyCua(b.tu) !== kyNay) ? `<details class="lh-gap"><summary>Trùm của Học kì I <span>${cu.filter(b => L.kyCua(b.tu) !== kyNay).length} trùm</span></summary><div class="pl-luoi">${cu.filter(b => L.kyCua(b.tu) !== kyNay).map(the).join("")}</div></details>` : "")}`;
  }
  function theLon(b) {
    const v = cuaTrum(b.id).v || 0, x = daHa(b);
    return `<section class="pl-san" style="--c:${b.q[1]}">${quai(b, x, "to")}<div><h2>${esc(b.ten)}</h2><p>${esc(x ? b.thua : b.mo)}</p>${x ? "" : mau(b, v)}<p class="pl-han">${x ? `${B.daHa}. ${trumMoi()}.` : hanTrum()}</p><button type="button" class="${H.nut[0]}" data-pl="trum" data-v="${b.id}">${x ? "Xem lại trận đấu" : v ? `Đấu tiếp vòng ${v + 1}` : "Vào đấu"}</button></div></section>`;
  }

  /* ---------- Trận đấu ---------- */
  const NHAC = ["Chưa trúng. Em đọc lại đề, để ý từng con số nhé.", "Trùm lắc đầu. Em thử vẽ hình hoặc lập bảng ra giấy xem.", "Vẫn chưa đúng, nhưng em đang tới gần. Xem gợi ý bên dưới rồi thử lại nhé."];
  const giai = g => g.map(x => `<li>${chu(x)}</li>`).join("");
  const dapSo = q => N.muon({ dinhDang: H.dinhDang || esc }, () => N.dapChu(q));
  const deBai = q => `<div class="nc-debai"><p>${chu(q.de)}</p>${H.docNut ? H.docNut(q.de) : ""}${q.hinh ? `<figure class="nc-hinh">${q.hinh}</figure>` : ""}</div>`;
  function trangTrum() {
    const b = B.trum.find(x => x.id === xem.id), c = cuaTrum(b.id), v = c.v || 0, x = daHa(b), q = b.vong[v], nay = trumNay() === b, sai = c.sai || 0;
    const qua = b.vong.slice(0, v).map((o, i) => `<details class="pl-qua" ${i === xem.moi ? "open" : ""}><summary><i>✓</i><span>Vòng ${i + 1}</span><b>${dapSo(o)}</b></summary>${deBai(o)}<div class="nc-giai"><h2>Cách làm</h2><ol>${giai(o.giai)}</ol></div></details>`).join("");
    const nhapChon = q && N.kieu(q) === "chon", loai = c.loai || [];
    const oNhap = !q ? "" : nhapChon ? `<div class="nc-chon">${N.tron(b.id + v, q.dap.length).map((k, i) => `<button type="button" data-pl="chon" data-v="${k}" class="${xem.tl === k ? "duoc" : ""} ${loai.includes(k) ? "sai" : ""}" aria-pressed="${xem.tl === k}" ${loai.includes(k) ? "disabled" : ""}><i>${"ABCDE"[i]}</i><span>${chu(q.dap[k])}</span></button>`).join("")}</div>`
      : `<label class="nc-o"><span>${N.kieu(q) === "tap" ? "Đáp số (nhiều số thì cách nhau bằng dấu ;)" : "Đáp số"}</span><span class="nc-o2"><input id="plO" type="text" autocomplete="off" inputmode="${N.kieu(q) === "tap" ? "text" : H.phim}" value="${esc(xem.tl === -1 ? "" : xem.tl)}">${q.dv ? `<b>${esc(q.dv)}</b>` : ""}</span></label>`;
    const goi = q && (sai >= 2 || xem.goi) ? q.goi.slice(0, sai >= 4 || xem.goi > 1 ? 2 : 1) : [];
    return `${lui("so-trum", "Sổ trùm")}<section class="pl-san ${xem.rung ? "rung" : ""} ${xem.trung ? "trung" : ""}" style="--c:${b.q[1]}">${quai(b, x, "to")}<div><h1>${esc(b.ten)}</h1><p>${esc(x ? b.thua : v ? B.noi[Math.min(v, B.noi.length) - 1] : b.mo)}</p>${x ? "" : `${mau(b, v)}<p class="pl-han">${nay ? hanTrum() : "Trùm này đã qua tuần, em vẫn đấu được."}</p>`}</div></section>
      <div class="nc-noi" aria-live="polite">${xem.noi ? `<p class="${xem.trung ? "tot" : "lai"}">${xem.noi}</p>` : ""}</div>
      ${qua ? `<div class="pl-cacvong">${qua}</div>` : ""}
      ${x ? `<div class="nc-nut pl-xong"><button type="button" class="${H.nut[0]}" data-pl="nha">${H.tenNha}</button><button type="button" class="${H.nut[1]}" data-pl="so-trum">Xem sổ trùm</button></div>` : `<article class="nc-bai" style="--c:${b.q[1]}"><header><p>Vòng ${v + 1}/${b.vong.length}</p><p>${v === b.vong.length - 1 ? "Vòng cuối: 2 sao" : "Qua vòng: 1 sao"}</p></header>${deBai(q)}
        ${goi.length ? `<ul class="nc-goi">${goi.map((g, i) => `<li><b>${["Hướng nghĩ", "Bước đầu"][i]}:</b> ${chu(g)}</li>`).join("")}</ul>` : ""}${oNhap}
        <div class="nc-nut"><button type="button" class="${H.nut[0]}" data-pl="danh" ${N.hopLe(q, xem.tl) ? "" : "disabled"}>Ra đòn</button>${goi.length < q.goi.length ? `<button type="button" class="${H.nut[1]}" data-pl="goi">${goi.length ? "Gợi ý thêm" : "Xin gợi ý"}</button>` : !nay && !xem.hoi ? `<button type="button" class="${H.nut[1]}" data-pl="hoi">Xem lời giải</button>` : ""}</div>
        ${xem.hoi ? `<div class="nc-hoi"><p>Xem lời giải thì vòng này không có sao, em qua luôn vòng sau. Em chắc chưa?</p><div class="nc-nut"><button type="button" class="${H.nut[1]}" data-pl="giai">Xem lời giải</button><button type="button" class="${H.nut[0]}" data-pl="thoi">Em nghĩ thêm</button></div></div>` : ""}
        ${goi.length >= q.goi.length && nay ? `<p class="nc-ghi">Lời giải mở sau khi trùm rời đi. Còn nhiều thời gian, em nghỉ một lát rồi quay lại cũng được.</p>` : ""}</article>`}`;
  }
  const moTran = id => { const b = B.trum.find(x => x.id === id); xem = { trang: "trum", id, tl: b.vong[cuaTrum(id).v || 0] && N.kieu(b.vong[cuaTrum(id).v || 0]) === "chon" ? -1 : "", moi: -1 }; };
  function quaVong(b, saoVong) {
    const k = luuTru(), c = cuaTrum(b.id), v = c.v || 0, cuoi = v === b.vong.length - 1;
    k.trum[b.id] = { ...c, v: v + 1, sai: 0, loai: [], ...(cuoi ? { t: L.so() } : {}) };
    const n = saoVong ? (cuoi ? 2 : 1) : 0; moTran(b.id); xem.moi = v; xem.trung = true;
    xem.noi = cuoi ? `<b>${esc(B.thang)}</b> ${n ? `Em được thêm ${n} sao.` : ""}` : saoVong ? `<b>Trúng rồi!</b> Em được 1 sao. Vòng ${v + 2} đã mở.` : `Em đọc cách làm ở vòng ${v + 1}, rồi sang vòng ${v + 2} nhé.`;
    if (n) H.congSao(n); H.luu(); H.am(cuoi ? "xong" : "dung"); if (cuoi) H.mung?.();
  }
  function danh() {
    const b = B.trum.find(x => x.id === xem.id), c = cuaTrum(b.id), q = b.vong[c.v || 0]; if (!q || !N.hopLe(q, xem.tl)) return;
    if (N.dung(q, xem.tl)) { quaVong(b, true); ve(); goc.querySelector(".pl-san").scrollIntoView({ block: "start", behavior: "smooth" }); return; }
    const sai = (c.sai || 0) + 1; luuTru().trum[b.id] = { ...c, sai, lan: (c.lan || 0) + 1, ...(N.kieu(q) === "chon" ? { loai: [...(c.loai || []), xem.tl] } : {}) }; H.luu();
    xem.noi = NHAC[Math.min(sai, 3) - 1]; xem.rung = true; xem.trung = false; if (N.kieu(q) === "chon") xem.tl = -1; H.am("sai"); ve(); xem.rung = false;
    goc.querySelector(".nc-noi").scrollIntoView({ block: "nearest", behavior: "smooth" }); goc.querySelector("#plO")?.select();
  }

  /* ---------- Vẽ và bấm ---------- */
  function ve(len) {
    if (!goc) return;
    goc.innerHTML = `<div class="nc pl">${xem.trang === "truyen" ? mucLuc() : xem.trang === "chuong" ? trangChuong() : xem.trang === "so-trum" ? soTrum() : trangTrum()}</div>`;
    H.sauVe?.();
    if (len) { const o = xem.trang === "chuong" && xem.moiTu > dauChuong[xem.c] && goc.querySelector("#plMoi"); if (o) o.scrollIntoView({ block: "start" }); else scrollTo(0, 0); }
  }
  const VIEC = {
    nha: () => H.veNha(), truyen: () => { xem = { trang: "truyen" }; ve(true); }, chuong: v => { moChuong(Number(v)); ve(true); }, "so-trum": () => { xem = { trang: "so-trum" }; ve(true); }, trum: v => { moTran(v); ve(true); },
    danh, chon: v => { xem.tl = Number(v); ve(); goc.querySelector(`[data-pl=chon][data-v="${v}"]`)?.focus({ preventScroll: true }); },
    goi: () => { const c = cuaTrum(xem.id); xem.goi = Math.min(2, Math.max(xem.goi || 0, c.sai >= 4 ? 2 : c.sai >= 2 ? 1 : 0) + 1); ve(); },
    hoi: () => { xem.hoi = true; ve(); }, thoi: () => { xem.hoi = false; ve(); }, giai: () => { quaVong(B.trum.find(x => x.id === xem.id), false); ve(true); }
  };
  document.addEventListener("click", e => { const n = e.target.closest?.("[data-pl]"); if (n && goc?.contains(n)) VIEC[n.dataset.pl]?.(n.dataset.v); });
  document.addEventListener("input", e => { if (e.target.id !== "plO" || !goc?.contains(e.target)) return; xem.tl = e.target.value; const b = B.trum.find(x => x.id === xem.id), k = goc.querySelector("[data-pl=danh]"); if (k) k.disabled = !N.hopLe(b.vong[cuaTrum(b.id).v || 0], xem.tl); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "plO" && goc?.contains(e.target)) { e.preventDefault(); danh(); } });
  document.addEventListener("submit", e => { const f = e.target.closest?.("[data-pl-ten]"); if (!f || !goc?.contains(f)) return; e.preventDefault(); datTen(f.elements.ten.value); ve(); });

  /* H: như nang-cao.js, thêm { ngayHoc() → mảng ngày đã học, ke(khoá, {ten, doan}) → { nut, chu(i) } nếu app biết đọc to, lamBai: thuộc tính của nút mở Bài hôm nay, sauVe() } */
  let khoCu = null;
  function mount(o, h, trang) {
    const k = h.kho(); goc = o; H = { nut: ["", ""], phim: "text", tenNha: "Trang chủ", am() {}, ...h };
    if (trang === "truyen") { const t = trangThaiTruyen(luuTru(), H.ngayHoc()); if (t.moi) moChuong(t.c); else xem = { trang: "truyen" }; }
    else if (trang === "trum") { const b = trumNay(); if (b && !daHa(b)) moTran(b.id); else xem = { trang: "so-trum" }; }
    else if (khoCu !== k) xem = { trang: ["trum", "so-trum"].includes(xem.trang) ? "so-trum" : "truyen" };   // đổi sang hồ sơ của bé khác
    khoCu = k; ve(Boolean(trang));
  }

  /* ---------- Trên trang chủ và sau Bài hôm nay ---------- */
  // Ba thẻ: truyện, trùm và góc riêng của từng app (khu vườn hoặc trạm). moc(trang) trả về thuộc tính của nút.
  function theNha({ kho, ngayHoc, nut, rieng }) {
    const k = luuTru(kho), t = trangThaiTruyen(k, ngayHoc), xongNay = (ngayHoc || []).includes(L.khoa(L.so())), b = trumNay(), v = b ? cuaTrum(b.id, k).v || 0 : 0, ha = b && daHa(b, k);
    const the = (trang, hinh, ten, dong, nhan, mauC, them = "") => `<button type="button" class="pl-o" ${nut(trang)} style="--c:${mauC}"><span class="pl-o-hinh">${hinh}</span><span class="pl-o-chu"><b>${ten}</b><span>${dong}</span>${them}</span>${nhan ? `<em>${nhan}</em>` : ""}</button>`;
    return `<section class="pl-ba" aria-label="Phiêu lưu mỗi ngày">
      ${the("truyen", huy(t.chuong), esc(T.ten), t.moi ? `Chương ${t.c + 1}: ${esc(t.chuong.ten)}` : t.het ? "Em đã đọc hết phần một" : xongNay ? "Mai có đoạn mới" : "Làm Bài hôm nay để mở đoạn mới", t.moi ? (t.moi > 1 ? `${t.moi} đoạn mới` : "Đoạn mới") : "", t.chuong.mau)}
      ${b ? the("trum", quai(b, ha), esc(b.ten), ha ? `${B.daHa}. ${trumMoi()}` : v ? `Đang đấu, còn ${b.vong.length - v} vòng` : hanTrum(), ha || v ? "" : "Trùm tới", b.q[1], ha ? "" : mau(b, v)) : the("trum", quai(B.trum[0], true), "Sổ trùm", moc().he ? "Đấu lại trùm em thích" : trumMoi(), "", "#5b6b86")}
      ${the(rieng.trang, rieng.hinh, rieng.ten, rieng.dong, rieng.nhan, rieng.mau)}</section>`;
  }
  const trumDaHa = kho => B.trum.filter(b => daHa(b, luuTru(kho)));
  return { mount, theNha, truyen: trangThaiTruyen, trumNay, trumDaHa, quai, daMo, soDoan: doan.length, chuongXong: kho => Math.floor((kho.doc || 0) / MOI), esc };
})();
