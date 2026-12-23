/* Hiển thị phần "Học lại từ đầu": hình minh họa, HTML và ghi nhớ mục đang mở.
   Cách dùng trong app.js: NemLyThuyet.html(unit.id, formatMathHtml). Cần nạp sau ly-thuyet-toan.js và ly-thuyet-khtn.js. */
(() => {
  const store = window.NEM_LY_THUYET || {};
  const I = "#4f46e5", R = "#e11d48", G = "#0f8a68", A = "#b45309", K = "#1e2040", S = "#8b8fae";
  const line = (x1, y1, x2, y2, c = K, w = 2.5, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
  const text = (x, y, value, c = K, size = 13, anchor = "middle") => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="${anchor}" font-weight="700">${value}</text>`;
  const dot = (x, y, c = I, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ring = (x, y, r, c = S, w = 2, fill = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}"/>`;
  const box = (x, y, w, h, fill = "#eef0ff", c = I, rx = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
  const poly = (points, fill = "#eef0ff", c = I) => `<polygon points="${points.map(p => p.join(",")).join(" ")}" fill="${fill}" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const path = (d, c = K, w = 2.5, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const at = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)].map(v => Math.round(v * 10) / 10);
  // Cung góc, đo ngược chiều kim đồng hồ từ hướng sang phải.
  const arc = (cx, cy, r, from, to, c = R, w = 3) => { const [x1, y1] = at(cx, cy, r, from), [x2, y2] = at(cx, cy, r, to); return path(`M${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${x2} ${y2}`, c, w); };
  const arrow = (x1, y1, x2, y2, c = K, w = 2.5) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = d => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)} ${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`;
    return line(x1, y1, x2, y2, c, w) + path(`M${p(0.45)}L${x2} ${y2}L${p(-0.45)}`, c, w);
  };
  const wave = (x, y, width, amp, cycles, c) => { let d = ""; for (let i = 0; i <= 120; i += 1) d += `${i ? "L" : "M"}${(x + width * i / 120).toFixed(1)} ${(y - amp * Math.sin(cycles * 2 * Math.PI * i / 120)).toFixed(1)}`; return path(d, c); };
  const slice = (cx, cy, r, from, to, fill) => { const [x1, y1] = at(cx, cy, r, from), [x2, y2] = at(cx, cy, r, to); return `<path d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${x2} ${y2}Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`; };
  const flow = (labels, y, fill) => { const w = 320 / labels.length; return labels.map((label, i) => box(20 + i * w, y, w - 18, 38, fill) + text(20 + i * w + (w - 18) / 2, y + 24, label, K, 12) + (i < labels.length - 1 ? arrow(20 + i * w + w - 16, y + 19, 20 + (i + 1) * w - 3, y + 19, S) : "")).join(""); };

  const figures = {
    numberline: ["Trục số: càng sang phải số càng lớn", () => arrow(20, 80, 340, 80) + [-2, -1, 0, 1, 2].map((n, i) => line(60 + i * 60, 73, 60 + i * 60, 87) + text(60 + i * 60, 108, String(n).replace("-", "−"))).join("") + dot(135, 80, R) + dot(225, 80, G) + text(135, 62, "−0,75", R) + text(225, 62, "0,75", G) + text(180, 145, "Hai số đối nhau cách số 0 bằng nhau", S, 12)],
    fraction: ["Đổi 1/2 và 2/3 ra phần sáu thì mới trừ được", () => [["1/2 = 3/6", 3, 25, I], ["2/3 = 4/6", 4, 90, R]].map(([label, n, y, c]) => Array.from({ length: 6 }, (_, i) => box(120 + i * 36, y, 34, 34, i < n ? c : "#fff", c, 4)).join("") + text(62, y + 22, label, c)).join("") + text(180, 152, "Mỗi ô đều là 1/6: các miếng đã to bằng nhau", S, 12)],
    square: ["Cạnh của hình vuông là căn bậc hai của diện tích", () => Array.from({ length: 25 }, (_, i) => box(50 + (i % 5) * 24, 20 + Math.floor(i / 5) * 24, 24, 24, "#eef0ff", I, 0)).join("") + text(110, 160, "5 ô", R) + text(33, 85, "5 ô", R) + text(265, 70, "Diện tích: 25 ô") + text(265, 100, "Cạnh: √25 = 5", R, 15)],
    angles: ["O₁ và O₃ đối đỉnh; O₁ và O₂ kề bù", () => { const [a, b] = at(180, 85, 110, 50), [c, d] = at(180, 85, 110, 230); return line(40, 85, 320, 85) + line(a, b, c, d) + arc(180, 85, 32, 0, 50) + arc(180, 85, 32, 180, 230) + arc(180, 85, 24, 50, 180, G) + text(228, 70, "O₁ = 50°", R, 13, "start") + text(130, 112, "O₃ = 50°", R, 13, "end") + text(150, 50, "O₂ = 130°", G, 13, "end"); }],
    parallel: ["Cùng màu đỏ: so le trong. Hai góc ghi số 2 và 3: đồng vị", () => { const ax = 210, ay = 50, bx = ax - 75 / Math.tan(Math.PI / 3), by = 125, [tx, ty] = at(ax, ay, 45, 60), [ux, uy] = at(bx, by, 45, 240); return line(40, ay, 320, ay, I) + line(40, by, 320, by, I) + line(tx, ty, ux, uy) + arc(ax, ay, 24, 180, 240) + arc(bx, by, 24, 0, 60) + arc(ax, ay, 24, 0, 60, G) + text(176, 72, "1", R) + text(203, 112, "2", R) + text(243, 38, "3", G) + text(330, 54, "a", I) + text(330, 129, "b", I) + text(240, 12, "c"); }],
    triangles: ["Cùng số vạch là cạnh bằng nhau", () => [[30, "A", "B", "C"], [200, "D", "E", "F"]].map(([x, p, q, r]) => { const P = [x + 45, 30], Q = [x, 130], T = [x + 130, 130]; const tick = (a, b, n) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l; return Array.from({ length: n }, (_, i) => { const o = (i - (n - 1) / 2) * 5, cx = mx + ux * o, cy = my + uy * o; return line((cx - uy * 6).toFixed(1), (cy + ux * 6).toFixed(1), (cx + uy * 6).toFixed(1), (cy - ux * 6).toFixed(1), R, 2); }).join(""); }; return poly([P, Q, T]) + tick(P, Q, 1) + tick(Q, T, 2) + tick(P, T, 3) + text(P[0], 22, p) + text(Q[0] - 4, 148, q) + text(T[0] + 4, 148, r); }).join("")],
    isosceles: ["Tam giác cân tại A: hai góc ở đáy bằng nhau", () => { const h = 110, half = h / Math.tan(65 * Math.PI / 180); return poly([[180, 25], [180 - half, 135], [180 + half, 135]]) + line(180, 25, 180, 135, G, 2, 'stroke-dasharray="5 5"') + arc(180 - half, 135, 22, 0, 65) + arc(180 + half, 135, 22, 115, 180) + text(180, 17, "A") + text(120, 150, "B") + text(240, 150, "C") + text(95, 118, "65°", R) + text(265, 118, "65°", R) + text(265, 60, "đường trung trực", G, 12) + text(265, 76, "của BC", G, 12); }],
    pie: ["Cả hình tròn là 100%, tức 360°", () => slice(120, 82, 65, 90, 180, I) + slice(120, 82, 65, 180, 288, "#0f8a68") + slice(120, 82, 65, 288, 450, "#c2410c") + text(95, 65, "25%", "#fff") + text(105, 118, "30%", "#fff") + text(152, 75, "45%", "#fff") + text(275, 60, "25% là 90°", I) + text(275, 85, "30% là 108°", G) + text(275, 110, "45% là 162°", "#c2410c")],
    linechart: ["Nhiệt độ trong ngày (°C)", () => { const v = [[6, 20], [9, 24], [12, 30], [15, 28]].map(([h, t]) => [60 + (h - 6) * 28, 130 - (t - 18) * 8, h, t]); return arrow(45, 135, 340, 135) + arrow(45, 135, 45, 10) + path("M" + v.map(p => `${p[0]} ${p[1]}`).join("L"), I, 3) + v.map(p => dot(p[0], p[1], R) + text(p[0], p[1] - 10, p[3], R) + text(p[0], 153, p[2] + " giờ", K, 12)).join(""); }],
    parts: ["Chia 50 theo tỉ lệ 2 : 3, mỗi phần là 10", () => Array.from({ length: 5 }, (_, i) => box(50 + i * 52, 50, 50, 50, i < 2 ? "#dfe0ff" : "#ffe0e6", i < 2 ? I : R, 6) + text(75 + i * 52, 80, "10")).join("") + text(102, 125, "2 phần = 20", I) + text(232, 125, "3 phần = 30", R)],
    terms: ["Chỉ gộp các món cùng loại", () => box(30, 25, 90, 40, "#dfe0ff", I) + box(135, 25, 90, 40, "#ffe0e6", R) + box(240, 25, 90, 40, "#dff5ec", G) + text(75, 50, "2x² − 6x²", I) + text(180, 50, "3x − x", R) + text(285, 50, "5", G) + arrow(75, 72, 75, 100, S) + arrow(180, 72, 180, 100, S) + arrow(285, 72, 285, 100, S) + text(75, 125, "−4x²", I, 16) + text(180, 125, "+ 2x", R, 16) + text(285, 125, "+ 5", G, 16)],
    area: ["(x + 1)(x + 3): cộng diện tích bốn ô", () => box(70, 35, 80, 70, "#dfe0ff", I, 0) + box(150, 35, 90, 70, "#ffe0e6", R, 0) + box(70, 105, 80, 35, "#ffe0e6", R, 0) + box(150, 105, 90, 35, "#dff5ec", G, 0) + text(110, 26, "x") + text(195, 26, "3") + text(55, 75, "x") + text(55, 127, "1") + text(110, 75, "x²", I) + text(195, 75, "3x", R) + text(110, 127, "x", R) + text(195, 127, "3", G) + text(298, 90, "x² + 4x + 3")],
    chance: ["Xác suất nằm trong đoạn từ 0 đến 1", () => line(40, 80, 320, 80, S, 6) + dot(40, 80, R, 8) + dot(180, 80, A, 8) + dot(320, 80, G, 8) + text(40, 60, "0", R) + text(180, 60, "1/2", A) + text(320, 60, "1", G) + text(45, 108, "Không thể", R, 12) + text(180, 108, "Đồng xu ra ngửa", A, 12) + text(312, 108, "Chắc chắn", G, 12)],
    perpendicular: ["AH là đường vuông góc, ngắn hơn đường xiên AM", () => line(40, 130, 320, 130) + line(130, 30, 130, 130, G, 3) + line(130, 30, 270, 130, R, 3) + path("M130 118H142V130", G, 2) + text(130, 22, "A") + text(130, 150, "H") + text(270, 150, "M") + text(112, 85, "AH", G) + text(215, 75, "AM", R) + text(330, 134, "d")],
    centroid: ["Trọng tâm G: AG gấp đôi GM", () => { const P = [170, 22], Q = [60, 140], T = [310, 140], m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], M = m(Q, T), N = m(P, T), O = m(P, Q), g = [(P[0] + Q[0] + T[0]) / 3, (P[1] + Q[1] + T[1]) / 3]; return poly([P, Q, T]) + line(...P, ...M, R) + line(...Q, ...N, S, 2) + line(...T, ...O, S, 2) + dot(g[0], g[1], R, 6) + text(P[0], 16, "A") + text(48, 148, "B") + text(322, 148, "C") + text(M[0], 158, "M") + text(g[0] + 20, g[1] - 8, "G", R, 15); }],
    box: ["Hình hộp chữ nhật: dài, rộng, cao", () => poly([[70, 60], [230, 60], [230, 135], [70, 135]]) + poly([[70, 60], [110, 28], [270, 28], [230, 60]], "#f7f7ff") + poly([[230, 60], [270, 28], [270, 103], [230, 135]], "#dfe0ff") + text(150, 154, "dài", R) + text(265, 132, "rộng", G) + text(50, 102, "cao", A)],
    prism: ["Lăng trụ đứng tam giác: hai đáy giống nhau", () => poly([[80, 50], [200, 50], [130, 25]], "#ffe0e6", R) + poly([[80, 130], [200, 130], [130, 105]], "#ffe0e6", R) + line(80, 50, 80, 130, I) + line(200, 50, 200, 130, I) + line(130, 25, 130, 105, I, 2, 'stroke-dasharray="5 5"') + text(262, 45, "đáy", R) + text(262, 125, "đáy", R) + text(252, 88, "chiều cao", I) + line(210, 84, 218, 84, I, 2)],
    steps: ["Năm bước tìm hiểu tự nhiên", () => ["1. Quan sát, đặt câu hỏi", "2. Dự đoán", "3. Lập kế hoạch", "4. Thực hiện", "5. Báo cáo"].map((label, i) => box(70, 4 + i * 32, 190, 24, i % 2 ? "#dff5ec" : "#eef0ff", i % 2 ? G : I, 12) + text(165, 21 + i * 32, label, K, 12) + (i < 4 ? arrow(165, 28 + i * 32, 165, 35 + i * 32, S, 1.5) : "")).join("") + path("M262 112H295V48H266", R, 2) + path("M273 42L266 48L273 54", R, 2) + text(300, 84, "Chưa khớp", R, 10, "start")],
    atom: ["Nguyên tử sodium: 11 electron xếp 2 – 8 – 1", () => { const c = [125, 82]; return [28, 50, 72].map(r => ring(c[0], c[1], r)).join("") + dot(c[0], c[1], R, 16) + text(c[0], c[1] + 5, "+11", "#fff", 12) + [[2, 28], [8, 50], [1, 72]].map(([n, r]) => Array.from({ length: n }, (_, i) => { const p = at(c[0], c[1], r, 90 + i * 360 / n); return dot(p[0], p[1], I); }).join("")).join("") + text(285, 50, "Lớp 1: 2", I) + text(285, 78, "Lớp 2: 8", I) + text(285, 106, "Lớp 3: 1", I); }],
    bond: ["Cho – nhận electron (trái) và góp chung electron (phải)", () => ring(50, 75, 28, R, 2.5) + text(50, 80, "Na⁺", R) + ring(125, 75, 34, G, 2.5) + text(125, 80, "Cl⁻", G) + path("M55 40Q88 12 118 36", I, 2) + path("M109 35L118 36L116 27", I, 2) + text(86, 16, "1 electron", I, 11) + text(88, 140, "Liên kết ion") + ring(245, 75, 34, A, 2.5) + ring(292, 75, 34, A, 2.5) + text(228, 80, "H", A) + text(309, 80, "H", A) + dot(268, 67) + dot(268, 84) + text(268, 140, "Cộng hóa trị")],
    valence: ["Đổi chéo hóa trị rồi rút gọn", () => text(95, 55, "C", K, 30) + text(155, 55, "O", K, 30) + text(95, 25, "IV", I, 15) + text(155, 25, "II", R, 15) + arrow(103, 65, 162, 92, I) + arrow(147, 65, 88, 92, R) + text(88, 115, "2", R, 18) + text(162, 115, "4", I, 18) + arrow(195, 60, 235, 60, S) + text(285, 55, "C₂O₄", S, 18) + arrow(285, 68, 285, 92, S) + text(285, 118, "CO₂", G, 22)],
    speedtri: ["Che đại lượng cần tìm, phần còn lại là phép tính", () => poly([[130, 15], [50, 145], [210, 145]]) + line(90, 82, 170, 82, I) + line(130, 82, 130, 145, I) + text(130, 65, "s", R, 26) + text(102, 125, "v", I, 24) + text(158, 125, "t", G, 24) + text(280, 50, "s = v · t", R, 15) + text(280, 85, "v = s : t", I, 15) + text(280, 120, "t = s : v", G, 15)],
    stgraph: ["Đi – nghỉ – đi tiếp", () => { const p = (t, s) => [60 + t * 80, 135 - s * 2]; const v = [p(0, 0), p(1, 30), p(2, 30), p(3, 50)]; return arrow(60, 135, 340, 135) + arrow(60, 135, 60, 8) + [30, 50].map(s => line(60, 135 - s * 2, 300, 135 - s * 2, "#d5d7ea", 1.5, 'stroke-dasharray="4 4"') + text(50, 139 - s * 2, s, K, 12, "end")).join("") + path("M" + v.map(q => q.join(" ")).join("L"), I, 3.5) + v.map(q => dot(q[0], q[1], R)).join("") + [1, 2, 3].map(t => text(60 + t * 80, 153, t, K, 12)).join("") + text(80, 16, "s (km)", K, 12, "start") + text(335, 153, "t (giờ)", K, 12) + text(180, 66, "nghỉ", R); }],
    waves: ["Cao – thấp do tần số, to – nhỏ do biên độ", () => wave(20, 45, 140, 30, 3, I) + wave(200, 45, 140, 11, 3, I) + wave(20, 122, 140, 18, 6, R) + wave(200, 122, 140, 18, 2, R) + text(90, 92, "Âm to", I, 12) + text(270, 92, "Âm nhỏ", I, 12) + text(90, 158, "Âm cao", R, 12) + text(270, 158, "Âm thấp", R, 12)],
    reflect: ["Góc phản xạ i’ bằng góc tới i", () => { const [x1, y1] = at(180, 135, 120, 130), [x2, y2] = at(180, 135, 120, 50); return line(50, 135, 310, 135, K, 5) + line(180, 135, 180, 15, S, 2, 'stroke-dasharray="6 5"') + arrow(x1, y1, (x1 + 180) / 2, (y1 + 135) / 2, R, 3) + line((x1 + 180) / 2, (y1 + 135) / 2, 180, 135, R, 3) + arrow(180, 135, x2, y2, G, 3) + arc(180, 135, 42, 90, 130, R) + arc(180, 135, 42, 50, 90, G) + text(162, 82, "i", R, 15) + text(200, 82, "i’", G, 15) + text(70, 60, "Tia tới", R) + text(300, 60, "Tia phản xạ", G) + text(230, 18, "Pháp tuyến", S, 12) + text(180, 157, "Mặt gương", K, 12); }],
    mirror: ["Vật và ảnh cách đều gương", () => line(180, 15, 180, 135, K, 5) + arrow(90, 120, 90, 40, I, 4) + arrow(270, 120, 270, 40, "#a5a0f5", 4) + line(90, 128, 180, 128, R, 1.5, 'stroke-dasharray="4 4"') + line(180, 128, 270, 128, R, 1.5, 'stroke-dasharray="4 4"') + text(135, 146, "2 m", R) + text(225, 146, "2 m", R) + text(90, 30, "Vật", I) + text(270, 30, "Ảnh (ảo)", I) + text(180, 160, "Gương", K, 12)],
    field: ["Bên ngoài nam châm: ra Bắc (N), vào Nam (S)", () => `<rect x="110" y="68" width="70" height="28" fill="#e11d48"/><rect x="180" y="68" width="70" height="28" fill="#4f46e5"/>` + text(145, 88, "N", "#fff", 16) + text(215, 88, "S", "#fff", 16) + [[25, 28], [48, 8]].map(([dx, top]) => path(`M112 68C${110 - dx * 2} ${top} ${250 + dx * 2} ${top} 248 68`, S, 2) + path(`M112 96C${110 - dx * 2} ${164 - top} ${250 + dx * 2} ${164 - top} 248 96`, S, 2)).join("") + [38, 23].map(y => path(`M175 ${y - 5}L184 ${y}L175 ${y + 5}`, R, 2.5) + path(`M175 ${164 - y - 5}L184 ${164 - y}L175 ${164 - y + 5}`, R, 2.5)).join("")],
    electromagnet: ["Ống dây, lõi sắt và nguồn điện", () => `<rect x="70" y="48" width="200" height="16" rx="4" fill="#9ca3af"/>` + Array.from({ length: 9 }, (_, i) => `<ellipse cx="${115 + i * 14}" cy="56" rx="6" ry="17" fill="none" stroke="#c2410c" stroke-width="3"/>`).join("") + path("M115 73V125H150", "#c2410c") + path("M227 73V125H190", "#c2410c") + box(150, 112, 40, 26, "#dff5ec", G, 4) + text(170, 130, "Pin", G, 12) + text(170, 26, "Lõi sắt non", S) + text(285, 100, "Dây dẫn", "#c2410c", 12)],
    photo: ["Lá cây lấy nguyên liệu và thải oxygen", () => `<path d="M110 85Q180 10 250 85Q180 160 110 85Z" fill="#bfe8d4" stroke="${G}" stroke-width="3"/>` + line(110, 85, 250, 85, G, 2) + text(180, 76, "Glucose", G, 14) + text(180, 108, "được tạo ra", G, 11) + arrow(35, 55, 108, 78, I) + text(38, 45, "Nước", I) + arrow(35, 125, 108, 95, R) + text(38, 145, "CO₂", R) + arrow(252, 85, 318, 85, G) + text(325, 72, "O₂", G) + arrow(230, 8, 208, 42, A, 3) + text(275, 14, "Ánh sáng", A)],
    plant: ["Mạch gỗ đi lên (xanh), mạch rây từ lá đi xuống (đỏ)", () => `<rect x="160" y="45" width="40" height="85" fill="#f4ead8" stroke="#b08d57" stroke-width="2"/><ellipse cx="180" cy="32" rx="75" ry="20" fill="#bfe8d4" stroke="${G}" stroke-width="2"/>` + path("M165 130L135 155M180 130V158M195 130L225 155", "#b08d57", 4) + arrow(172, 125, 172, 52, I, 3) + arrow(188, 52, 188, 125, R, 3) + text(180, 36, "Lá", G) + text(95, 85, "Nước, muối khoáng", I, 11.5) + text(268, 85, "Chất hữu cơ", R, 11.5) + text(262, 152, "Rễ", "#8a6a3b")],
    circulation: ["Hai vòng tuần hoàn cùng qua tim", () => box(130, 5, 100, 28, "#dfe0ff", I) + text(180, 24, "Phổi", I) + box(140, 66, 80, 30, "#ffe0e6", R) + text(180, 86, "Tim", R) + box(120, 130, 120, 28, "#dff5ec", G) + text(180, 149, "Các cơ quan", G) + path("M142 76H105V20H124", I) + path("M116 14L124 20L116 26", I) + path("M230 20H255V76H226", R) + path("M233 70L226 76L233 82", R) + path("M220 90H275V144H246", R) + path("M253 138L246 144L253 150", R) + path("M120 144H85V90H134", I) + path("M126 84L134 90L126 96", I) + text(62, 48, "Vòng nhỏ", S, 12) + text(45, 120, "Vòng lớn", S, 12) + text(318, 60, "đỏ: giàu O₂", R, 11) + text(320, 118, "xanh: ít O₂", I, 11)],
    flower: ["Noãn thành hạt, bầu nhụy thành quả", () => `<ellipse cx="150" cy="118" rx="28" ry="26" fill="#dff5ec" stroke="${G}" stroke-width="2.5"/>` + line(150, 92, 150, 38, G, 5) + `<ellipse cx="150" cy="33" rx="14" ry="6" fill="${G}"/>` + dot(141, 118, R, 6) + dot(159, 118, R, 6) + path("M118 138Q85 95 98 58", A, 3) + path("M182 138Q215 95 202 58", A, 3) + `<ellipse cx="98" cy="50" rx="8" ry="12" fill="#fbbf24" stroke="${A}"/><ellipse cx="202" cy="50" rx="8" ry="12" fill="#fbbf24" stroke="${A}"/>` + text(150, 18, "Đầu nhụy", G, 12) + text(50, 45, "Bao phấn", A, 12) + text(262, 108, "Bầu nhụy → quả", G, 12) + text(262, 130, "Noãn → hạt", R, 12)],
    mosquito: ["Vòng đời muỗi: ba giai đoạn đầu sống trong nước", () => flow(["Trứng", "Ấu trùng", "Nhộng", "Muỗi"], 45, "#eef0ff") + path("M311 88V125H51V92", S, 2) + path("M45 99L51 91L57 99", S, 2) + text(181, 143, "Muỗi cái đẻ trứng vào nước", S, 12)]
  };

  const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const opened = new Set();
  const figureHtml = key => {
    const item = figures[key];
    if (!item) return "";
    return `<figure class="lt-figure"><svg viewBox="0 0 360 165" role="img" aria-label="${escape(item[0])}">${item[1]()}</svg><figcaption>${escape(item[0])}</figcaption></figure>`;
  };
  const isOpen = (key, fallback) => (opened.has(key) || (fallback && !opened.has(`${key}:closed`))) ? "open" : "";

  const fold = (key, tag, title, body) => `<details class="lt-lesson" data-lt-key="${key}" ${isOpen(key, false)}><summary><span class="lt-no">${tag}</span><span>${title}</span></summary><div class="lt-body">${body}</div></details>`;

  // Cách làm từng dạng bài (Toán).
  const typesHtml = (unitId, types, format, list) => types?.length ? fold(`${unitId}/types`, "Dạng bài", "Cách làm từng dạng bài", types.map((type, i) => `<div class="lt-type"><p class="lt-plain"><b>Dạng ${i + 1}. ${format(type.name)}</b></p><ul>${list(type.how)}</ul><div class="lt-example"><p class="lt-task"><b>Ví dụ</b> ${format(type.example.task)}</p><ol>${list(type.example.steps)}</ol><p class="lt-answer"><b>Đáp án:</b> ${format(type.example.answer)}</p></div></div>`).join("")) : "";

  // Bài tập tự luận có lời giải (Toán). Ý có pdf = 1 trùng dạng với bài khác nên không hiện.
  function exercisesHtml(unitId, format, list) {
    const picked = (window.NEM_BAI_TAP || []).map(item => ({ ...item, parts: item.pdf ? [] : item.parts.filter(part => !part.pdf && (part.u || item.unit) === unitId) })).filter(item => item.parts.length);
    if (!picked.length) return "";
    const sorted = [...picked.filter(item => !item.hard), ...picked.filter(item => item.hard)];
    const cards = sorted.map((item, i) => {
      const parts = item.parts.map((part, j) => {
        const key = `${unitId}/bt/${item.no}${part.label}`, label = item.parts.length > 1 ? `${"abcdef"[j]}) ` : "";
        return `<div class="lt-part">${part.task ? `<p><b>${label}</b>${format(part.task)}</p>` : ""}<details class="lt-check" data-lt-key="${key}" ${isOpen(key, false)}><summary>Xem lời giải${label ? ` ý ${label.slice(0, 1)}` : ""}</summary><ol>${list(part.steps)}</ol><p class="lt-answer"><b>Đáp án:</b> ${format(part.answer)}</p></details></div>`;
      }).join("");
      const figure = item.fig ? `<div class="lt-figure">${window.NemBaiTap.figure(item.fig)}</div>` : "";
      return `<article class="lt-exercise"><h3>Bài ${i + 1}${item.hard ? ' <span class="lt-hard">Nâng cao</span>' : ""}</h3>${item.stem ? `<p>${format(item.stem)}</p>` : ""}${figure}${parts}</article>`;
    }).join("");
    return fold(`${unitId}/exercises`, "Bài tập", `${sorted.length} bài tự luận có lời giải`, `<p>Em làm ra giấy trước, rồi mới mở lời giải để so từng bước. Câu hỏi lấy theo đề cuối học kì 1.</p>${cards}`);
  }

  // Tình huống đời sống và thí nghiệm tại nhà (KHTN).
  const lifeHtml = (unitId, life, format) => life?.length ? fold(`${unitId}/life`, "Đời sống", "Gặp ở đâu trong đời sống?", life.map(item => `<div class="lt-life"><b class="lt-no">${format(item.where)}</b><p>${format(item.what)}</p><p class="lt-why"><b>Vì sao?</b> ${format(item.why)}</p></div>`).join("")) : "";
  const homeHtml = (unitId, home, format, list) => home?.length ? fold(`${unitId}/home`, "Thí nghiệm", "Thử làm ở nhà", `<p>Xin phép người lớn trước khi làm. Đọc hết phần an toàn rồi mới bắt đầu. Không có đủ đồ thì em đọc phần kết quả vẫn hiểu bài.</p>${home.map((item, i) => {
    const key = `${unitId}/home/${i}`;
    return `<article class="lt-exercise"><h3>${i + 1}. ${format(item.name)} <span class="lt-time">${format(item.time)}</span></h3><p class="lt-safe"><b>An toàn:</b> ${format(item.safe)}</p><div><b>Cần có</b><ul>${list(item.need)}</ul></div><div><b>Cách làm</b><ol>${list(item.steps)}</ol></div><p class="lt-guess"><b>Em đoán xem:</b> ${format(item.guess)}</p><details class="lt-check" data-lt-key="${key}" ${isOpen(key, false)}><summary>Xem kết quả và giải thích</summary><p><b>Kết quả:</b> ${format(item.result)}</p><p><b>Vì sao?</b> ${format(item.why)}</p></details></article>`;
  }).join("")}`) : "";

  function html(unitId, baseFormat = escape) {
    const data = store[unitId];
    if (!data) return "";
    const format = value => window.NemBaiTap ? window.NemBaiTap.rich(value, baseFormat) : baseFormat(value);
    const list = items => items.map(item => `<li>${format(item)}</li>`).join("");
    const lessons = data.lessons.map((lesson, index) => {
      const key = `${unitId}/${index}`;
      const examples = lesson.examples.map((example, i) => `<div class="lt-example"><p class="lt-task"><b>Ví dụ ${lesson.examples.length > 1 ? i + 1 : ""}</b> ${format(example.task)}</p><ol>${list(example.steps)}</ol><p class="lt-answer"><b>Đáp án:</b> ${format(example.answer)}</p></div>`).join("");
      return `<details class="lt-lesson" data-lt-key="${key}" ${isOpen(key, index === 0)}><summary><span class="lt-no">${escape(lesson.no)}</span><span>${format(lesson.title)}</span></summary><div class="lt-body">
        <p class="lt-plain"><b>Hiểu đơn giản</b>${format(lesson.plain)}</p>${figureHtml(lesson.figure)}
        <div class="lt-points"><b>Cần nhớ</b><ul>${list(lesson.points)}</ul></div>${examples}
        <details class="lt-check"><summary>Em tự thử: ${format(lesson.check.question)}</summary><p>${format(lesson.check.answer)}</p></details>
      </div></details>`;
    }).join("");
    const mistakes = data.mistakes.map(item => `<li><p class="lt-wrong"><b>Sai:</b> ${format(item.wrong)}</p><p class="lt-right"><b>Đúng:</b> ${format(item.right)}</p><p>${format(item.why)}</p></li>`).join("");
    return `<section class="lt-section" aria-label="Học lại từ đầu"><p class="eyebrow">DÀNH CHO BẠN CẦN HỌC CHẬM MÀ CHẮC</p><h2>Học lại từ đầu, từng bài một</h2>
      <div class="lt-before"><b>Trước khi học, em cần nhớ</b><ul>${list(data.before)}</ul></div>${lessons}${typesHtml(unitId, data.types, format, list)}${exercisesHtml(unitId, format, list)}${lifeHtml(unitId, data.life, format)}${homeHtml(unitId, data.home, format, list)}
      <div class="lt-mistakes"><b>Những lỗi hay gặp</b><ul>${mistakes}</ul></div></section>`;
  }

  // App vẽ lại cả trang khi chuyển slide, nên nhớ mục nào đang mở.
  document.addEventListener("toggle", event => {
    const key = event.target.dataset?.ltKey;
    if (!key || !event.target.isConnected) return;
    if (event.target.open) { opened.add(key); opened.delete(`${key}:closed`); } else { opened.delete(key); opened.add(`${key}:closed`); }
  }, true);

  window.NemLyThuyet = { html, figures: Object.keys(figures) };
})();
