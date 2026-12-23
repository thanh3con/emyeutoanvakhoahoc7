// Trang "Sơ đồ tư duy": vẽ sơ đồ từ so-do-tu-duy-data.js, hình minh họa, trục số giá trị tuyệt đối và chế độ tự nhớ lại.
// app.js gọi NemSoDo.mount(view, ctx) khi mở trang và NemSoDo.link(unitId) trong trang bài học.
(() => {
  "use strict";
  const store = window.NEM_SO_DO;
  const COLORS = ["#c8401d", "#1277ad", "#2f7d2c", "#8a5b00", "#7a3fb0", "#b52d62", "#0b7285", "#4a56b8"];
  const wide = matchMedia("(min-width: 1041px)");
  const lab = { mode: "distance", x: -3.5, a: 1, m: 3 };
  let recall = false;
  let observer = null;

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const num = value => String(value).replace("-", "−").replace(".", ",");
  const unitOf = (data, id) => data.subjects.flatMap(s => s.units).find(u => u.id === id);
  const titleOf = (data, id) => id === "abs" ? "Giá trị tuyệt đối" : unitOf(data, id).title;
  const iconOf = id => id === "abs" ? '<svg class="gd-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M11 9v30M37 9v30"/><text x="24" y="33" font-size="25" text-anchor="middle">x</text></svg>' : window.NemGiaoDien.icon(id);
  // Giữ "x = 3", "B ≥ 0" và dấu chấm phẩy không bị ngắt giữa dòng.
  const glue = value => value.replace(/(^|[\s(])(\S{1,4}) ([=<>≤≥≠]) (?=\S{1,5}(?:\s|$))/g, "$1$2\u00a0$3\u00a0").replace(/ ;/g, "\u00a0;");
  const formatter = base => value => window.NemBaiTap ? window.NemBaiTap.rich(glue(value), base) : base(glue(value));

  /* ---------- Hình vẽ riêng của sơ đồ (nét vector, cùng font chữ với app) ---------- */
  const INK = "#17324d", RED = "#c8401d", BLUE = "#1277ad", GREEN = "#2f7d2c";
  const f1 = n => Math.round(n * 10) / 10;
  const seg = (p, q, c = INK, w = 2.5, dash = "") => `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(q[0])}" y2="${f1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const txt = (p, value, c = INK, size = 14) => `<text x="${f1(p[0])}" y="${f1(p[1])}" fill="${c}" font-size="${size}" font-weight="800" text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${value}</text>`;
  const spot = (p, c = RED, r = 5) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}"/>`;
  const tri = (...p) => `<polygon points="${p.map(q => q.map(f1).join(",")).join(" ")}" fill="#eaf6fd" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const toward = (p, q, d) => { const l = dist(p, q); return [p[0] + (q[0] - p[0]) / l * d, p[1] + (q[1] - p[1]) / l * d]; };
  const foot = (p, a, b) => { const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / dist(a, b) ** 2; return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; };
  const cross = (p, q, r, s) => { const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]), t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d; return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]; };
  // Dấu góc vuông tại v, theo hướng tới a và b.
  const right = (v, a, b, s = 9) => { const p = toward(v, a, s), q = toward(v, b, s), r = [p[0] + q[0] - v[0], p[1] + q[1] - v[1]]; return `<path d="M${p.map(f1)}L${r.map(f1)}L${q.map(f1)}" fill="none" stroke="${GREEN}" stroke-width="2"/>`; };
  // Vạch đánh dấu đoạn bằng nhau.
  const ticks = (p, q, n, c = RED) => { const m = mid(p, q), u = toward([0, 0], [q[0] - p[0], q[1] - p[1]], 1); return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 5, x = [m[0] + u[0] * o, m[1] + u[1] * o]; return seg([x[0] - u[1] * 6, x[1] + u[0] * 6], [x[0] + u[1] * 6, x[1] - u[0] * 6], c, 2.2); }).join(""); };
  const angle = (v, a, b, r = 18, c = RED) => { const p = toward(v, a, r), q = toward(v, b, r), sweep = (p[0] - v[0]) * (q[1] - v[1]) - (p[1] - v[1]) * (q[0] - v[0]) > 0 ? 1 : 0; return `<path d="M${p.map(f1)}A${r} ${r} 0 0 ${sweep} ${q.map(f1)}" fill="none" stroke="${c}" stroke-width="2.5"/>`; };
  const A = [165, 22], B = [85, 145], C = [275, 145];
  const names = txt([A[0], 15], "A") + txt([B[0] - 14, B[1] + 6], "B") + txt([C[0] + 14, C[1] + 6], "C");
  const figures = {
    bisector: ["Oz là tia phân giác: hai góc đỏ bằng nhau", 165, () => { const O = [70, 135], at = d => [O[0] + 230 * Math.cos(d * Math.PI / 180), O[1] - 230 * Math.sin(d * Math.PI / 180)].map(f1), x = at(0), z = at(28), y = [O[0] + 135 * Math.cos(56 * Math.PI / 180), O[1] - 135 * Math.sin(56 * Math.PI / 180)]; return seg(O, x) + seg(O, y) + seg(O, z, GREEN, 3) + angle(O, x, z, 40) + angle(O, z, y, 46) + txt([56, 150], "O") + txt([312, 140], "x") + txt([157, 24], "y") + txt([286, 32], "z", GREEN); }],
    threecases: ["Những yếu tố cần bằng nhau trong mỗi trường hợp", 150, () => [["c.c.c", 62], ["c.g.c", 180], ["g.c.g", 298]].map(([name, x], i) => { const p = [x - 14, 22], q = [x - 44, 105], r = [x + 44, 105]; return tri(p, q, r) + (i === 0 ? ticks(p, q, 1) + ticks(q, r, 2) + ticks(p, r, 3) : i === 1 ? ticks(p, q, 1) + ticks(q, r, 2) + angle(q, p, r) : ticks(q, r, 1) + angle(q, p, r) + angle(r, p, q)) + txt([x, 138], name, BLUE, 17); }).join("")],
    median: ["Trọng tâm G: AG gấp đôi GM", 170, () => { const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], M = mid(B, C); return tri(A, B, C) + seg(B, mid(A, C), BLUE, 2) + seg(C, mid(A, B), BLUE, 2) + seg(A, M, RED, 3) + ticks(B, M, 1, GREEN) + ticks(M, C, 1, GREEN) + spot(G) + txt([G[0] + 17, G[1] - 8], "G", RED, 16) + txt([M[0], 164], "M") + names; }],
    incenter: ["Điểm I cách đều ba cạnh: ba đoạn đỏ bằng nhau", 170, () => { const a = dist(B, C), b = dist(A, C), c = dist(A, B), I = [0, 1].map(k => (a * A[k] + b * B[k] + c * C[k]) / (a + b + c)), feet = [foot(I, B, C), foot(I, A, C), foot(I, A, B)]; return tri(A, B, C) + [A, B, C].map(p => seg(p, I, BLUE, 2)).join("") + `<circle cx="${f1(I[0])}" cy="${f1(I[1])}" r="${f1(dist(I, feet[0]))}" fill="none" stroke="${GREEN}" stroke-width="2" stroke-dasharray="5 4"/>` + feet.map(p => seg(I, p, RED, 3)).join("") + spot(I) + txt([I[0] + 9, I[1] - 16], "I", RED, 16) + names; }],
    circumcenter: ["Điểm O cách đều ba đỉnh: OA = OB = OC", 215, () => { const down = p => [p[0], p[1] + 14], P = down(A), Q = down(B), R = down(C), m1 = mid(Q, R), m2 = mid(P, R), m3 = mid(P, Q), n2 = [m2[0] - (R[1] - P[1]), m2[1] + (R[0] - P[0])], O = cross(m1, [m1[0], 0], m2, n2); return tri(P, Q, R) + `<circle cx="${f1(O[0])}" cy="${f1(O[1])}" r="${f1(dist(O, P))}" fill="none" stroke="${GREEN}" stroke-width="2" stroke-dasharray="5 4"/>` + [m1, m2, m3].map(m => seg(O, m, BLUE, 2)).join("") + right(m1, O, R) + right(m2, O, P) + right(m3, O, P) + [P, Q, R].map(p => seg(O, p, RED, 3)).join("") + spot(O) + txt([O[0] + 15, O[1] - 7], "O", RED, 16) + txt([P[0] - 8, P[1] - 12], "A") + txt([Q[0] - 14, Q[1] + 8], "B") + txt([R[0] + 14, R[1] + 8], "C"); }],
    orthocenter: ["Trực tâm H của tam giác nhọn", 170, () => { const f = [foot(A, B, C), foot(B, A, C), foot(C, A, B)], H = cross(A, f[0], B, f[1]); return tri(A, B, C) + seg(A, f[0], RED, 2.5) + seg(B, f[1], RED, 2.5) + seg(C, f[2], RED, 2.5) + right(f[0], A, C) + right(f[1], B, C) + right(f[2], C, B) + spot(H) + txt([H[0] + 24, H[1] + 6], "H", RED, 16) + names; }]
  };
  const figureHtml = key => {
    const item = figures[key];
    if (!item) return window.NemLyThuyet?.figure(key) || "";
    return `<figure class="lt-figure"><svg viewBox="0 0 360 ${item[1]}" role="img" aria-label="${esc(item[0])}">${item[2]()}</svg><figcaption>${esc(item[0])}</figcaption></figure>`;
  };

  /* ---------- Dựng sơ đồ ---------- */
  const weight = branch => branch.leaves.reduce((sum, leaf) => sum + 1 + (leaf.text.length + (leaf.eg || "").length) / 34, 1) + (branch.fig ? 5 : 0);
  function splitSides(branches) {
    const total = branches.reduce((sum, b) => sum + weight(b), 0);
    let best = 1, gap = Infinity, left = 0;
    branches.slice(0, -1).forEach((branch, i) => { left += weight(branch); const d = Math.abs(total - 2 * left); if (d < gap) { gap = d; best = i + 1; } });
    return best;
  }
  function mapHtml(center, branches, leafHtml, cls = "") {
    const cut = splitSides(branches);
    const branchHtml = (branch, i) => `<section class="sd-branch" style="--c:${COLORS[i % COLORS.length]}"><h3><button type="button" class="sd-head" data-ui="sd-fold" aria-expanded="true"><span class="sd-no">${i + 1}</span><span>${esc(branch.name)}</span></button></h3><ul class="sd-leaves">${branch.leaves.map(leafHtml).join("")}${branch.fig ? `<li class="sd-leaf sd-fig">${figureHtml(branch.fig)}<button type="button" class="sd-zoom" data-ui="sd-zoom" aria-label="Phóng to hình"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7v6M7 10h6"/></svg></button></li>` : ""}</ul></section>`;
    return `<div class="sd-map ${cls} ${recall && !cls ? "is-recall" : ""}"><svg class="sd-lines" aria-hidden="true"></svg><div class="sd-center">${center}</div><div class="sd-col is-left">${branches.slice(0, cut).map(branchHtml).join("")}</div><div class="sd-col is-right">${branches.slice(cut).map((b, i) => branchHtml(b, i + cut)).join("")}</div></div>`;
  }

  function overview(ctx) {
    const { data, subject } = ctx;
    const isMath = subject.id === "math";
    const branches = store.groups[subject.id].map(([name, ids]) => ({ name, leaves: ids.map(id => ({ id, text: titleOf(data, id) })) }));
    const leaf = ({ id }) => `<li class="sd-leaf sd-topic ${id === "abs" ? "is-star" : ""}"><button type="button" data-action="open-mindmap" data-map="${id}"><span class="sd-topic-icon">${iconOf(id)}</span><span><b>${esc(titleOf(data, id))}</b><small>${esc(store.maps[id].short)}</small></span></button></li>`;
    return `<section class="sd-view">
      <div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Tóm tắt lý thuyết</span></div>
      <div class="sd-title"><div><h1>Sơ đồ tư duy ${esc(subject.title)}</h1><p>Chạm vào một chủ đề để mở sơ đồ của chủ đề đó.</p></div>
        <div class="gd-switch" role="tablist" aria-label="Chọn môn học">${data.subjects.map(s => `<button type="button" role="tab" aria-selected="${s.id === subject.id}" class="for-${s.id}" data-action="open-mindmap" data-subject="${s.id}">${esc(s.title)}</button>`).join("")}</div></div>
      ${isMath ? `<button type="button" class="sd-banner" data-action="open-mindmap" data-map="abs"><span class="sd-banner-mark" aria-hidden="true">|x|</span><span><b>Trọng tâm: Giá trị tuyệt đối</b><small>Kéo trục số để hiểu, ${store.maps.abs.types.length} dạng bài có lời giải, ${ctx.absCount} câu luyện tập</small></span></button>` : ""}
      ${mapHtml(`<strong>${esc(subject.title)}</strong><span>${branches.length} mảng kiến thức</span>`, branches, leaf, "is-overview")}
    </section>`;
  }

  function topic(ctx) {
    const { data, subject, mapId } = ctx;
    const map = store.maps[mapId], isAbs = mapId === "abs", unitId = isAbs ? "m-real" : mapId, unit = unitOf(data, unitId), format = formatter(ctx.format);
    const order = store.groups[subject.id].flatMap(([, ids]) => ids), at = order.indexOf(mapId);
    const leaf = item => `<li class="sd-leaf"><div class="sd-text"><p>${format(item.text)}</p>${item.eg ? `<p class="sd-eg">${format(item.eg)}</p>` : ""}</div><button type="button" class="sd-cover" data-ui="sd-reveal">Chạm để xem</button></li>`;
    const step = (id, label) => id ? `<button type="button" class="outline-button" data-action="open-mindmap" data-map="${id}">${label}</button>` : "<span></span>";
    return `<section class="sd-view">
      <div class="view-back"><button type="button" class="back-button" data-action="open-mindmap" data-subject="${subject.id}">← Tất cả sơ đồ</button><span>${esc(subject.title)} <i>·</i> ${esc(unit.chapter)}</span></div>
      <div class="sd-title"><div><h1>${esc(titleOf(data, mapId))}</h1><p>${isAbs ? "Cả phần này chỉ dựa trên một ý: khoảng cách tới số 0." : "Đọc theo số thứ tự các nhánh. Dòng chữ màu dưới mỗi ý là ví dụ hoặc điều rút ra."}</p></div>
        <button type="button" class="outline-button sd-recall" data-ui="sd-recall" aria-pressed="${recall}">${recall ? "Hiện lại tất cả" : "Che đi để tự nhớ"}</button></div>
      ${isAbs ? labHtml() : ""}
      ${mapHtml(`<span class="sd-center-icon">${iconOf(mapId)}</span><strong>${esc(titleOf(data, mapId))}</strong>`, map.branches, leaf)}
      ${isAbs ? typesHtml(map.types, format) : ""}
      <div class="sd-actions">${isAbs ? `<button type="button" class="primary-button" data-action="practice-abs">Luyện ${ctx.absCount} câu giá trị tuyệt đối</button>` : `<button type="button" class="primary-button" data-action="start-unit" data-unit="${unitId}">Luyện ${unit.questions.length} câu</button>`}<button type="button" class="outline-button" data-action="open-lesson" data-unit="${unitId}">Xem bài học đầy đủ</button>${mapId === "m-real" ? '<button type="button" class="outline-button" data-action="open-mindmap" data-map="abs">Mở sơ đồ Giá trị tuyệt đối</button>' : ""}</div>
      <nav class="sd-next" aria-label="Chuyển sơ đồ">${step(order[at - 1], `← ${order[at - 1] ? esc(titleOf(data, order[at - 1])) : ""}`)}${step(order[at + 1], `${order[at + 1] ? esc(titleOf(data, order[at + 1])) : ""} →`)}</nav>
    </section>`;
  }

  /* ---------- Giá trị tuyệt đối: các dạng bài ---------- */
  function typesHtml(types, format) {
    const card = (type, i) => `<details class="sd-type" ${i === 0 ? "open" : ""}><summary><span class="sd-no">${i + 1}</span><span>${format(type.name)}</span></summary><div class="sd-type-body">
      <p class="sd-how">${format(type.how)}</p><div class="sd-worked"><p><b>Ví dụ.</b> ${format(type.task)}</p><ol>${type.steps.map(s => `<li>${format(s)}</li>`).join("")}</ol><p class="sd-answer"><b>Đáp số:</b> ${format(type.answer)}</p></div>
      <details class="sd-try"><summary><b>Em thử:</b> ${format(type.tryIt[0])}</summary><p>${format(type.tryIt[1])}</p></details></div></details>`;
    const part = hard => types.map((type, i) => type.hard === hard ? card(type, i) : "").join("");
    return `<section class="sd-types"><h2>Các dạng bài hay gặp</h2><div class="sd-type-cols"><div><h3>Cơ bản, ai cũng cần làm được</h3>${part(0)}</div><div><h3>Nâng cao, làm khi đã chắc phần cơ bản</h3>${part(1)}</div></div></section>`;
  }

  /* ---------- Giá trị tuyệt đối: trục số kéo được ---------- */
  const X = v => 180 + v * 20;
  const axis = () => `<line x1="8" y1="70" x2="352" y2="70" stroke="${INK}" stroke-width="2.5"/><path d="M345 65l8 5-8 5" fill="none" stroke="${INK}" stroke-width="2.5"/>` + Array.from({ length: 17 }, (_, i) => i - 8).map(n => seg([X(n), n % 2 ? 67 : 65], [X(n), n % 2 ? 73 : 75], INK, 1.6) + (n % 2 ? "" : txt([X(n), 91], num(n), n ? INK : RED, n ? 12 : 14))).join("");
  const span = (from, to, y, label, c) => from === to ? "" : `<path d="M${X(from)} ${y + 6}V${y - 6}M${X(to)} ${y + 6}V${y - 6}M${X(from)} ${y}H${X(to)}" stroke="${c}" stroke-width="3.5" fill="none"/>` + txt([(X(from) + X(to)) / 2, y - 10], label, c, 15);
  function labView() {
    if (lab.mode === "distance") {
      const { x } = lab, d = Math.abs(x);
      return { svg: axis() + span(0, x, 40, num(d), RED) + spot([X(0), 70], INK, 5) + spot([X(x), 70], RED, 7) + txt([X(x), 112], `x = ${num(x)}`, RED, 14),
        sum: `|${num(x)}| = ${num(d)}`,
        say: x < 0 ? `${num(x)} nằm bên trái số 0. Khoảng cách tới số 0 là ${num(d)} đơn vị. Số âm thì đổi dấu.` : x > 0 ? `${num(x)} nằm bên phải số 0. Khoảng cách tới số 0 là ${num(d)} đơn vị. Số dương thì giữ nguyên.` : "Số 0 cách chính nó 0 đơn vị." };
    }
    const { a, m } = lab, left = a - m, rightEnd = a + m, inside = a === 0 ? "x" : `x ${a > 0 ? "−" : "+"} ${Math.abs(a)}`;
    const marks = m > 0 ? span(left, a, 40, num(m), RED) + span(a, rightEnd, 40, num(m), RED) + spot([X(left), 70], RED, 7) + spot([X(rightEnd), 70], RED, 7) + txt([X(left), 112], num(left), RED, 15) + txt([X(rightEnd), 112], num(rightEnd), RED, 15) : "";
    return { svg: axis() + marks + spot([X(a), 70], m === 0 ? RED : BLUE, m === 0 ? 7 : 5) + (m > 0 ? "" : txt([X(a), 112], num(a), m === 0 ? RED : BLUE, 15)),
      sum: `|${inside}| = ${num(m)}`,
      say: m > 0 ? `Tìm các điểm cách ${num(a)} đúng ${m} đơn vị. Có hai điểm: x = ${num(rightEnd)} hoặc x = ${num(left)}.` : m === 0 ? `Khoảng cách bằng 0 nên x trùng với ${num(a)}. Chỉ có x = ${num(a)}.` : `Khoảng cách không thể bằng ${num(m)}. Không có số x nào.` };
  }
  const slider = (key, label, min, max, step) => `<label class="sd-slider"><span>${label} = <b data-lab-value="${key}">${num(lab[key])}</b></span><input type="range" min="${min}" max="${max}" step="${step}" value="${lab[key]}" data-lab="${key}"></label>`;
  function labHtml() {
    const view = labView(), tab = (mode, label) => `<button type="button" aria-pressed="${lab.mode === mode}" data-ui="sd-lab" data-mode="${mode}">${label}</button>`;
    return `<section class="sd-lab" id="sdLab"><div class="sd-lab-tabs">${tab("distance", "|x| là gì?")}${tab("solve", "Tìm x")}</div>
      <p class="sd-lab-sum" id="sdLabSum">${view.sum}</p><svg viewBox="0 0 360 120" id="sdLabSvg" role="img" aria-label="Trục số từ −8 đến 8">${view.svg}</svg><p class="sd-lab-say" id="sdLabSay" aria-live="polite">${view.say}</p>
      <div class="sd-sliders">${lab.mode === "distance" ? slider("x", "Kéo để đổi x", -8, 8, 0.5) : slider("a", "Điểm giữa", -4, 4, 1) + slider("m", "Khoảng cách", -2, 4, 1)}</div></section>`;
  }

  /* ---------- Đường nối ---------- */
  function drawLines(map) {
    const svg = map.querySelector(".sd-lines"), base = map.getBoundingClientRect();
    if (!base.width) return;
    const box = el => { const r = el.getBoundingClientRect(); return { l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top, y: (r.top + r.bottom) / 2 - base.top }; };
    const center = box(map.querySelector(".sd-center")), curve = (x1, y1, x2, y2) => `M${f1(x1)} ${f1(y1)}C${f1((x1 + x2) / 2)} ${f1(y1)} ${f1((x1 + x2) / 2)} ${f1(y2)} ${f1(x2)} ${f1(y2)}`;
    const main = [], twigs = [];
    const add = (list, d, el, w) => list.push(`<path d="${d}" stroke="${el.style.getPropertyValue("--c")}" stroke-width="${w}"/>`);
    map.querySelectorAll(".sd-branch").forEach(branch => {
      const head = box(branch.querySelector(".sd-head")), toLeft = branch.parentNode.classList.contains("is-left");
      if (wide.matches) add(main, toLeft ? curve(center.l + 6, center.y, head.r - 2, head.y) : curve(center.r - 6, center.y, head.l + 2, head.y), branch, 7);
      else { const x = center.l + 13; add(main, `M${x} ${f1(center.b - 12)}V${f1(head.y - 14)}Q${x} ${f1(head.y)} ${x + 14} ${f1(head.y)}H${f1(head.l + 4)}`, branch, 6); }
      if (branch.classList.contains("is-folded")) return;
      branch.querySelectorAll(map.classList.contains("is-recall") ? ".sd-leaf:not(.sd-fig)" : ".sd-leaf").forEach(leaf => {
        const r = box(leaf);
        if (wide.matches) add(twigs, toLeft ? curve(head.l + 2, head.y, r.r - 1, r.y) : curve(head.r - 2, head.y, r.l + 1, r.y), branch, 3);
        else { const x = head.l + 16; add(twigs, `M${f1(x)} ${f1(head.b - 4)}V${f1(r.y - 10)}Q${f1(x)} ${f1(r.y)} ${f1(x + 10)} ${f1(r.y)}H${f1(r.l + 1)}`, branch, 3); }
      });
    });
    svg.setAttribute("viewBox", `0 0 ${f1(base.width)} ${f1(base.height)}`);
    // Vẽ nhánh xa trước để mỗi đoạn thân mang màu của nhánh gần nhất.
    svg.innerHTML = twigs.join("") + main.reverse().join("");
  }

  // Cắt bớt khoảng trống quanh hình để hình to và rõ hơn trong ô nhỏ.
  function cropFigures(map) {
    map.querySelectorAll(".sd-fig .lt-figure svg").forEach(svg => {
      const b = svg.getBBox();
      if (b.width) svg.setAttribute("viewBox", [b.x - 5, b.y - 4, b.width + 10, b.height + 8].map(f1).join(" "));
    });
  }

  function mount(view, ctx) {
    observer?.disconnect();
    if (ctx.mapId && !store.maps[ctx.mapId]) ctx.mapId = "";
    view.innerHTML = ctx.mapId ? topic(ctx) : overview(ctx);
    const map = view.querySelector(".sd-map");
    cropFigures(map);
    document.fonts?.ready.then(() => { if (map.isConnected) cropFigures(map); });
    drawLines(map);
    observer = new ResizeObserver(() => drawLines(map));
    observer.observe(map);
    map.querySelectorAll(".sd-leaf").forEach(leaf => observer.observe(leaf));
  }

  // Lối tắt đặt trong trang bài học.
  function link(unitId) {
    if (!store.maps[unitId]) return "";
    const button = (id, title, note) => `<button type="button" class="sd-link" data-action="open-mindmap" data-map="${id}"><span class="sd-topic-icon">${iconOf(id)}</span><span><b>${title}</b><small>${note}</small></span></button>`;
    return `<div class="sd-links">${button(unitId, "Sơ đồ tư duy của bài này", "Tóm tắt cả chủ đề trong một hình")}${unitId === "m-real" ? button("abs", "Sơ đồ Giá trị tuyệt đối", `Trục số kéo được và ${store.maps.abs.types.length} dạng bài`) : ""}</div>`;
  }

  document.addEventListener("click", event => {
    const button = event.target.closest('[data-ui^="sd-"]');
    if (!button) return;
    const kind = button.dataset.ui, map = document.querySelector(".sd-map");
    if (kind === "sd-fold") { const folded = button.closest(".sd-branch").classList.toggle("is-folded"); button.setAttribute("aria-expanded", String(!folded)); drawLines(map); }
    else if (kind === "sd-reveal") button.closest(".sd-leaf").classList.add("is-shown");
    else if (kind === "sd-recall") {
      recall = !recall;
      map.classList.toggle("is-recall", recall);
      map.querySelectorAll(".is-shown").forEach(leaf => leaf.classList.remove("is-shown"));
      button.setAttribute("aria-pressed", String(recall)); button.textContent = recall ? "Hiện lại tất cả" : "Che đi để tự nhớ";
      drawLines(map);
    }
    else if (kind === "sd-zoom") {
      const dialog = document.createElement("dialog");
      dialog.className = "sd-dialog";
      dialog.innerHTML = `${button.parentNode.querySelector(".lt-figure").outerHTML}<form method="dialog"><button class="primary-button">Đóng</button></form>`;
      dialog.addEventListener("close", () => { dialog.remove(); button.focus(); });
      dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
      document.body.append(dialog);
      dialog.showModal();
    }
    else if (kind === "sd-lab") { lab.mode = button.dataset.mode; document.getElementById("sdLab").outerHTML = labHtml(); document.querySelector(`[data-ui="sd-lab"][data-mode="${lab.mode}"]`).focus(); }
  });
  document.addEventListener("input", event => {
    const key = event.target.dataset?.lab;
    if (!key) return;
    lab[key] = Number(event.target.value);
    const view = labView();
    document.querySelector(`[data-lab-value="${key}"]`).textContent = num(lab[key]);
    document.getElementById("sdLabSum").textContent = view.sum;
    document.getElementById("sdLabSvg").innerHTML = view.svg;
    document.getElementById("sdLabSay").textContent = view.say;
  });

  window.NemSoDo = { mount, link, figures: Object.keys(figures) };
})();
