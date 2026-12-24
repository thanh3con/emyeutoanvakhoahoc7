/* Hình cho từng bài có lời giải và từng bước ở đầu bài học. Mỗi hình vẽ đúng số liệu của chính bài đó; chỗ cần tìm ghi dấu "?".
   Cần nạp sau ly-thuyet-toan-bai-tap.js và ly-thuyet-hien-thi.js.
   NemHinh.giai("m-solid/L0.0") = hình của ví dụ 1, bài học thứ nhất; "/T0" = ví dụ của dạng 1; "/TH" = ví dụ ở phần Kiến thức chi tiết.
   NemHinh.bai("h11") = hình khối của bài tự luận; NemHinh.buoc(chủ đề, bước) = hình ở đầu bài học. */
(() => {
  const { draw, foot } = window.NemBaiTap;
  const { line, text, dot, ring, box, poly, path, at, arc, arrow, wave, slice, flow } = window.NemLyThuyet.ve;
  const I = "#0f6a9c", R = "#be123c", G = "#0b7a5a", A = "#b45309", K = "#17324d", S = "#6b8193";
  const rad = d => d * Math.PI / 180, tan = d => Math.tan(rad(d));
  const khung = (body, h = 165, alt = "Hình vẽ của bài") => `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${body}</svg>`;
  const ve = f => draw({ cao: 135, rong: 260, ...f });

  /* ---------- Góc và đường thẳng ---------- */
  // Hai đường thẳng a // b bị c cắt. deg là góc phía trên bên phải. Vị trí: 1 trên phải, 2 trên trái, 3 dưới trái, 4 dưới phải.
  const hai = (deg, tren, duoi, them = {}) => {
    const xa = them.y || 2, x = xa / tan(deg), e = 0.95, canh = { 1: ["b", "e"], 2: ["a", "e"], 3: ["a", "f"], 4: ["b", "f"] };
    const goc = (dinh, ds) => ds.map(([vt, chu]) => { const [u, w] = canh[vt]; return [dinh === "P" ? u : u === "a" ? "c" : "d", dinh, w, chu]; });
    const y = xa, p = { a: [Math.min(0, x) - 2.6, y], b: [Math.max(0, x) + 2.6, y], c: [Math.min(0, x) - 2.6, 0], d: [Math.max(0, x) + 2.6, 0], e: [x + e / tan(deg), y + e], f: [-e / tan(deg), -e], P: [x, y], Q: [0, 0] };
    const lab = goc("P", tren).concat(goc("Q", duoi)).map(g => [...g, 0, 24 + Math.max(0, String(g[3]).length - 1) * (them.y ? 3.4 : 4.4)]);
    return ve({ p, l: ["a b", "c d", "e f"], g: lab, n: [[p.a[0] + 0.15, y + 0.28, "a"], [p.c[0] + 0.15, 0.28, "b"], [p.e[0] + 0.3, p.e[1] - 0.05, "c"]], o: { P: [9, 99], Q: [9, 99] }, cao: 150, rong: 300, ...them }).replace(/<circle[^>]*\/><text[^>]*>[PQ]<\/text>/g, "");
  };
  // Tam giác biết góc B, C và cạnh đáy.
  const tg = (B, C, day = 4) => { const x = day * tan(C) / (tan(B) + tan(C)); return [x, x * tan(B)]; };
  // Tam giác biết ba cạnh a = BC, b = CA, c = AB.
  const tgc = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return [x, Math.sqrt(c * c - x * x)]; };
  const tamGiac = (B, C, them, ten = "ABC", day = 4) => { const D = tg(B, C, day); return ve({ p: { [ten[0]]: D, [ten[1]]: [0, 0], [ten[2]]: [day, 0] }, l: [`${ten[0]} ${ten[1]}`, `${ten[0]} ${ten[2]}`, `${ten[1]} ${ten[2]}`], ...them }); };
  const haiTam = (B, C, t1, t2, them) => { const D = tg(B, C, 3), s = 4.6; return ve({ rong: 310, p: { [t1[0]]: D, [t1[1]]: [0, 0], [t1[2]]: [3, 0], [t2[0]]: [D[0] + s, D[1]], [t2[1]]: [s, 0], [t2[2]]: [s + 3, 0] }, l: [t1, t2].flatMap(t => [`${t[0]} ${t[1]}`, `${t[0]} ${t[2]}`, `${t[1]} ${t[2]}`]), o: { [t1[0]]: [0, 1], [t2[0]]: [0, 1], [t1[1]]: [-1, -0.5], [t2[1]]: [-1, -0.5], [t1[2]]: [1, -0.5], [t2[2]]: [1, -0.5] }, ...them }); };
  const dieu = them => ve({ cao: 160, p: { A: [0, 2], B: [-1.5, 0.7], C: [0, -2], D: [1.5, 0.7] }, l: ["A B", "A D", "C B", "C D", "A C"], t: { 1: ["A B", "A D"], 2: ["C B", "C D"] }, ...them });
  const trungTuyen = (nhan, them = {}) => { const A = [1.6, 3], B = [0, 0], C = [5, 0], M = [2.5, 0], Gm = [(A[0] + 5) / 3, 1]; return ve({ p: { A, B, C, M, G: Gm }, l: ["A B", "A C", "B C", "A M"], t: { 1: ["B M", "M C"] }, o: { G: [1, 0.5], M: [0, -1] }, d: nhan, ...them }); };

  /* ---------- Hình khối ---------- */
  // Chiếu xiên: x sang phải, y vào trong, z lên trên. Mặt nào quay đi thì các cạnh riêng của nó vẽ nét đứt.
  const khoi = (day, day2, nhan, o = {}) => {
    const n = day.length, V = [...day, ...day2], kx = o.kx || 0.42, ky = o.ky || 0.34, P = ([x, y, z]) => [x + kx * y, z + ky * y];
    const mat = [day.map((_, i) => i), day.map((_, i) => i + n), ...day.map((_, i) => [i, (i + 1) % n, (i + 1) % n + n, i + n])];
    const tam = V.reduce((a, v) => a.map((c, i) => c + v[i] / V.length), [0, 0, 0]);
    const tru = (a, b) => a.map((c, i) => c - b[i]), cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], cham = (a, b) => a.reduce((s, c, i) => s + c * b[i], 0);
    const thay = mat.map(m => { let v = cheo(tru(V[m[1]], V[m[0]]), tru(V[m[2]], V[m[0]])); if (cham(v, tru(V[m[0]], tam)) < 0) v = v.map(c => -c); return cham(v, [-kx, 1, -ky]) < -1e-9; });
    const Q = [...V, ...(o.pts || [])].map(P), xs = Q.map(q => q[0]), ys = Q.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(230 / (x1 - x0), (o.cao || 120) / (y1 - y0)), left = (360 - (x1 - x0) * k) / 2, H = Math.round((y1 - y0) * k + 56);
    const T = v => { const q = P(v); return [+(left + (q[0] - x0) * k).toFixed(1), +(26 + (y1 - q[1]) * k).toFixed(1)]; };
    const canh = {}; mat.forEach((m, f) => m.forEach((a, i) => { const b = m[(i + 1) % m.length], key = a < b ? `${a} ${b}` : `${b} ${a}`; canh[key] = canh[key] || thay[f]; }));
    const to = mat.map((m, f) => thay[f] && !(o.ho && f === 1) ? `<polygon points="${m.map(i => T(V[i]).join(",")).join(" ")}" fill="${["#dff1fb", "#f3f9fd", "#cde9f8", "#b9def2"][f % 4]}"/>` : "").join("");
    const net = Object.entries(canh).map(([key, hien]) => { const [a, b] = key.split(" ").map(i => T(V[i])); return line(...a, ...b, I, hien || o.ho ? 2.4 : 1.8, hien || o.ho ? "" : 'stroke-dasharray="6 5"'); }).join("");
    const chu = nhan.map(([v, w, s, dx = 0, dy = 0, c = R]) => { const a = T(v), b = T(w); return text((a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy, s, c, 13.5); }).join("");
    return khung((o.truoc ? o.truoc(T) : "") + to + (o.giua ? o.giua(T) : "") + net + (o.sau ? o.sau(T) : "") + chu, H + (o.chan ? 22 : 0)).replace("</svg>", (o.chan ? text(180, H + 8, o.chan, K, 13) : "") + "</svg>");
  };
  const lang = (ds, h) => [ds.map(([x, y]) => [x, y, 0]), ds.map(([x, y]) => [x, y, h])];
  // Hình hộp: dài d, rộng r, cao c, kèm ba nhãn.
  const hop = (d, r, c, td, tr, tc, o = {}) => khoi(...lang([[0, 0], [d, 0], [d, r], [0, r]], c), [[[0, 0, 0], [d, 0, 0], td, 0, 19], [[d, 0, 0], [d, r, 0], tr, 14 + tr.length * 3, 12, G], [[0, 0, 0], [0, 0, c], tc, -12 - tc.length * 3.4, 5, A]], o);

  /* ---------- Bảng, thanh, biểu đồ ---------- */
  const bang = (dong, chan = "", cot = 74, dau = 108) => { const n = dong[0].length - 1, W = dau + n * cot, x0 = (360 - W) / 2, h = 34; return khung(dong.map((r, i) => r.map((v, j) => { const x = j ? x0 + dau + (j - 1) * cot : x0, w = j ? cot : dau; return `<rect x="${x}" y="${12 + i * h}" width="${w}" height="${h}" fill="${j ? (v === "?" ? "#fff3cf" : "#fff") : "#dff1fb"}" stroke="#8cc4e2" stroke-width="1.5"/>` + text(x + w / 2, 34 + i * h, v, v === "?" ? R : K, j ? 14 : 12.5); }).join("")).join("") + (chan ? text(180, 34 + dong.length * h, chan, G, 13) : ""), dong.length * h + (chan ? 46 : 24)); };
  const mau = [["#cde9f8", I], ["#ffe0e6", R], ["#dff5ec", G], ["#fff3cf", A]];
  // Thanh chia phần: mỗi dòng [tên, số phần, chữ bên phải].
  const thanh = (dong, chan = "", rong = 26) => khung(dong.map(([ten, n, sau], i) => text(54, 34 + i * 38, ten, mau[i % 4][1], 13) + Array.from({ length: n }, (_, j) => box(104 + j * rong, 14 + i * 38, rong - 3, 28, ...mau[i % 4], 5)).join("") + text(112 + n * rong, 34 + i * 38, sau, mau[i % 4][1], 14, "start")).join("") + (chan ? text(180, 40 + dong.length * 38, chan, K, 13) : ""), dong.length * 38 + (chan ? 54 : 20));
  // Biểu đồ quạt: [phần trăm, màu, chữ trong, chú thích]
  const quat = (ds, chan = "") => { let g = 90; return khung(ds.map(([p, c, trong]) => { const a = g, b = g + p * 3.6; g = b; const [x, y] = at(115, 82, 42, (a + b) / 2); return slice(115, 82, 66, a, b, c) + text(x, y + 5, trong, "#fff", 13); }).join("") + ds.map(([, c, , ghi], i) => `<rect x="205" y="${44 + i * 30}" width="14" height="14" rx="4" fill="${c}"/>` + text(226, 56 + i * 30, ghi, K, 12.5, "start")).join("") + (chan ? text(262, 60 + ds.length * 30, chan, R, 13) : "")); };
  const XX = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  const xucXac = (chon, chan, c = R) => khung([1, 2, 3, 4, 5, 6].map((n, i) => { const x = 22 + i * 54, on = chon.includes(n); return box(x, 26, 44, 44, on ? "#ffe0e6" : "#fff", on ? c : "#8cc4e2", 10) + XX[n].map(([a, b]) => dot(x + 22 + a * 11, 48 + b * 11, K, 3.8)).join(""); }).join("") + text(180, 100, chan, c, 13.5), 114);
  const the = (n, chon, moiDong, chan, chu = i => i) => { const w = Math.min(32, 320 / moiDong), x0 = (360 - moiDong * w) / 2, d = Math.ceil(n / moiDong); return khung(Array.from({ length: n }, (_, k) => { const x = x0 + (k % moiDong) * w, y = 14 + Math.floor(k / moiDong) * 40, on = chon.includes(k + 1); return box(x + 2, y, w - 4, 34, on ? "#ffe0e6" : "#fff", on ? R : "#8cc4e2", 6) + text(x + w / 2, y + 22, chu(k + 1), on ? R : K, 13); }).join("") + text(180, 40 + d * 40, chan, R, 13.5), 54 + d * 40); };
  const bi = (nhom, chan) => { const ds = nhom.flatMap(([n, c]) => Array(n).fill(c)), w = 30, x0 = 180 - (ds.length - 1) * w / 2; return khung(box(x0 - 24, 20, (ds.length - 1) * w + 48, 48, "#fffdf5", "#d9b77a", 22) + ds.map((c, i) => ring(x0 + i * w, 44, 11, "#17324d", 1.5, c)).join("") + text(180, 98, chan, K, 13.5), 112); };
  const DO = "#e11d48", XANH = "#2563eb", VANG = "#fbbf24";
  // Trục số có các bước nhảy.
  const truc = (tu, den, moc, nhay = [], chan = "") => { const X = v => 34 + (v - tu) * 292 / (den - tu); let b = arrow(16, 92, 348, 92, K, 2.5); for (let v = Math.ceil(tu); v <= den; v += 1) b += line(X(v), 86, X(v), 98, K, 2) + text(X(v), 116, String(v).replace("-", "−"), K, 12.5); return khung(b + nhay.map(([p, q, s, c]) => path(`M${X(p)} 84Q${(X(p) + X(q)) / 2} 34 ${X(q)} 84`, c, 2.5) + path(q > p ? `M${X(q) - 9} 78L${X(q)} 84L${X(q) + 1} 73` : `M${X(q) + 9} 78L${X(q)} 84L${X(q) - 1} 73`, c, 2.5) + text((X(p) + X(q)) / 2, 50, s, c, 14)).join("") + moc.map(([v, s, c]) => dot(X(v), 92, c, 5.5) + (s ? text(X(v), 72, s, c, 13) : "")).join("") + (chan ? text(180, 146, chan, K, 13) : ""), chan ? 160 : 128); };

  /* ---------- Hình cho ví dụ có lời giải ---------- */
  const giai = {
    "m-parallel/L0.0": () => ve({ rong: 280, p: { a: [-3, 0], b: [3, 0], O: [0, 0], c: [2 / tan(50), 2], d: [-1.4 / tan(50), -1.4] }, l: ["a b", "c d"], g: [["b", "O", "c", "O₁ = 50°", 0, 58], ["a", "O", "c", "O₂ = ?", 0, 44], ["a", "O", "d", "O₃ = ?", 0, 50]], o: { O: [0.5, -1.1] } }),
    "m-parallel/L0.1": () => ve({ p: { O: [0, 0], x: [4, 0], z: [3.2, 3.2 * tan(40)], y: [3.1 / tan(80), 3.1] }, l: ["O x", "O z", "O y"], e: [["x", "O", "z", 1], ["z", "O", "y", 1]], n: [[4.25, 0, "x"], [3.4, 2.85, "z"], [0.85, 3.1, "y"], [2.0, 0.65, "?"], [2.6, -0.45, "góc xOy = 80°"]], o: { O: [-1, -0.4] } }),
    "m-parallel/L1.0": () => hai(65, [[1, "65°"]], [[1, "65°"]]),
    "m-parallel/L1.1": () => ve({ rong: 280, p: { a: [-2.5, 2], b: [2.5, 2], c: [-2.5, 0], d: [2.5, 0], e: [0, 2.9], f: [0, -0.9], P: [0, 2], Q: [0, 0] }, l: ["a b", "c d", "e f"], r: [["b", "P", "e"], ["d", "Q", "e"]], n: [[-2.3, 2.25, "a"], [-2.3, 0.25, "b"], [0.25, 2.85, "c"]] }).replace(/<circle[^>]*\/><text[^>]*>[PQ]<\/text>/g, ""),
    "m-parallel/L2.0": () => hai(70, [[4, "A = 110°"]], [[2, "B = ?"], [1, "C = ?"]], { y: 3.2, cao: 185 }),
    "m-parallel/L3.0": () => ve({ rong: 260, p: { a: [-3, 0], b: [3, 0], O: [0, 0], c: [2.2, 1.6], d: [-2.2, -1.6] }, l: ["a b", "c d"], e: [["b", "O", "c", 1], ["a", "O", "d", 1]], n: [[1.35, 0.42, "O₁"], [-1.3, -0.42, "O₃"]], o: { O: [0.4, -1.2] } }),
    "m-parallel/L3.1": () => ve({ rong: 260, p: { a: [-3, 0], b: [3, 0], O: [0, 0], c: [2.2, 1.6], d: [-2.2, -1.6] }, l: ["a b", "c d"], e: [["b", "O", "c", 1], ["a", "O", "d", 1]], g: [["a", "O", "c", "O₂", 0, 34]], n: [[1.35, 0.42, "O₁"], [-1.3, -0.42, "O₃"]], o: { O: [0.4, -1.2] } }),
    "m-parallel/T0": () => hai(105, [[4, "A = 75°"]], [[1, "B = ?"]], { y: 3.2, cao: 185 }),
    "m-parallel/T1": () => hai(60, [[4, "120°"]], [[1, "60°"]]),
    "m-parallel/T2": () => ve({ cao: 165, p: { A: [0, 2], x: [4.6, 2], B: [3.464 - 2, -2], y: [4.6, -2], C: [3.464, 0], z: [0.4, 0] }, l: ["A x", "B y", "A C", "B C", "C z-"], g: [["x", "A", "C", "30°", 0, 40], ["y", "B", "C", "45°"], ["A", "C", "B", "?", -11, 36]], n: [[4.8, 2, "x"], [4.8, -2, "y"], [0.2, 0, "z"]], o: { A: [-1, 0], B: [-1, 0], C: [1, 0] } }),
    "m-parallel/T3": () => { const h = 2, a = h / tan(70); return ve({ p: { A: [a, h], x: [4, h], B: [0, 0], y: [4, 0], C: [h / tan(35), h] }, l: ["A x", "B y", "A B", "B C"], g: [["x", "A", "B", "110°", 0, 40], ["C", "B", "y", "", 0, 30]].slice(0, 1), e: [["A", "B", "C", 1], ["C", "B", "y", 1]], n: [[4.2, h, "x"], [4.2, 0, "y"], [2.15, 1.75, "?"]], o: { A: [-0.6, 1], B: [-1, 0], C: [0, 1] } }); },
    "m-parallel/TH": () => hai(68, [[4, "112°"]], [[1, "x"]]),

    "m-congruent/L0.0": () => tamGiac(70, 50, { g: [["B", "A", "C", "60°"], ["C", "B", "A", "70°"], ["B", "C", "A", "?"]] }),
    "m-congruent/L0.1": () => ve({ p: { a: [0, 2.5], b: [0, 0], c: [2.5 / tan(35), 0] }, l: ["a b", "b c", "a c"], r: [["a", "b", "c"]], g: [["b", "c", "a", "35°", 0, 40], ["b", "a", "c", "?"]] }),
    "m-congruent/L1.0": () => haiTam(65, 40, "ABC", "MNP", { d: [["A", "B", "5 cm", 1], ["M", "N", "?", 1]], g: [["B", "C", "A", "40°", 0, 38], ["N", "P", "M", "?", 0, 36]] }),
    "m-congruent/L1.1": () => ve({ rong: 280, p: { A: [1, 2.4], B: [4.6, 2.4], C: [3.6, 0], D: [0, 0] }, l: ["A B", "B C", "C D", "D A", "B D"], t: { 1: ["A B", "C D"], 2: ["A D", "B C"] } }),
    "m-congruent/L2.0": () => ve({ rong: 280, p: { A: [-2.4, 1.2], B: [2.4, -1.2], C: [-2, -1.3], D: [2, 1.3], O: [0, 0] }, l: ["A B", "C D", "A C", "B D"], t: { 1: ["O A", "O B"], 2: ["O C", "O D"] }, e: [["A", "O", "C", 1], ["B", "O", "D", 1]], o: { O: [0, 1.2] } }),
    "m-congruent/L2.1": () => haiTam(50, 60, "ABC", "DEF", { t: { 1: ["B C", "E F"] }, g: [["C", "B", "A", "50°"], ["B", "C", "A", "60°"], ["F", "E", "D", "50°"], ["E", "F", "D", "60°"]] }),
    "m-congruent/L3.0": () => { const M = [4, 0], g = 32, c = 4 * Math.cos(rad(g)); const P = s => [c * Math.cos(rad(g)), s * c * Math.sin(rad(g))]; return ve({ cao: 165, p: { O: [0, 0], M, A: P(1), B: P(-1), x: [4.3 * Math.cos(rad(g)), 4.3 * Math.sin(rad(g))], y: [4.3 * Math.cos(rad(g)), -4.3 * Math.sin(rad(g))] }, l: ["O x", "O y", "O M", "M A", "M B"], r: [["O", "A", "M"], ["O", "B", "M"]], e: [["x", "O", "M", 1], ["M", "O", "y", 1]], n: [[3.95, 2.4, "x"], [3.95, -2.4, "y"]], o: { A: [-0.4, 1], B: [-0.4, -1], M: [1, 0], O: [-1, 0] } }); },
    "m-congruent/L4.0": () => tamGiac(65, 65, { t: { 1: ["A B", "A C"] }, g: [["B", "A", "C", "?"], ["C", "B", "A", "65°"]] }, "ABC", 3),
    "m-congruent/L4.1": () => ve({ p: { A: [-2, 0], B: [2, 0], M: [0, 2.2], h: [0, 3], k: [0, -0.7], H: [0, 0] }, l: ["A B", "h k-", "M A", "M B"], r: [["M", "H", "B"]], t: { 1: ["A H", "H B"] }, d: [["A", "M", "4 cm", 1], ["M", "B", "?", 1]], o: { M: [1, 0.8], H: [9, 99] } }).replace(/<circle[^>]*\/><text[^>]*>H<\/text>/, ""),
    "m-congruent/T0": () => dieu(),
    "m-congruent/T1": () => dieu({ e: [["B", "A", "C", 1], ["C", "A", "D", 1]] }),
    "m-congruent/T2": () => tamGiac(50, 50, { g: [["B", "A", "C", "80°"], ["C", "B", "A", "50°"], ["B", "C", "A", "?"]] }),
    "m-congruent/T3": () => ve({ rong: 280, p: { A: [1, 2.4], B: [4.6, 2.4], C: [3.6, 0], D: [0, 0] }, l: ["A B", "B C", "C D", "D A", "A C"], t: { 1: ["A B", "C D"], 2: ["B C", "D A"] } }),
    "m-congruent/T4": () => ve({ p: { A: [-3, 0], O: [0, 0], B: [3, 0], C: [-2.4 / tan(70), 2.4] }, l: ["O A", "O B", "O C"], g: [["A", "O", "C", "70°"], ["C", "O", "B", "110°", 0, 40]], o: { O: [0, -1] } }),
    "m-congruent/T5": () => ve({ cao: 170, p: { A: [-2.3, 2], B: [1.5, 2.2], C: [0, 0], D: [2.3, -2], E: [-1.5, -2.2] }, l: ["A B-", "A D", "B E", "D E"], t: { 1: ["C A", "C D"], 2: ["C B", "C E"] }, d: [["A", "B", "?", 1], ["E", "D", "35 m", -1]], o: { C: [1.1, 0] }, nen: P => { const [x, y] = P([-0.35, 2.1]); return `<ellipse cx="${x}" cy="${y}" rx="52" ry="20" fill="#cde9f8" stroke="#8cc4e2" stroke-width="1.5"/>` + text(x, y + 16, "ao", I, 12); } }),
    "m-congruent/TH": () => tamGiac(72, 72, { t: { 1: ["A B", "A C"] }, g: [["B", "A", "C", "36°", 0, 42], ["C", "B", "A", "x"], ["B", "C", "A", "x"]] }, "ABC", 2),

    "m-triangle/L0.0": () => tamGiac(60, 40, { g: [["B", "A", "C", "80°"], ["C", "B", "A", "60°"], ["B", "C", "A", "40°", 0, 40]] }),
    "m-triangle/L0.1": () => ve({ p: { M: tgc(6, 5, 4), N: [0, 0], P: [6, 0] }, l: ["M N", "M P", "N P"], d: [["N", "M", "4", 1], ["M", "P", "5", 1], ["N", "P", "6", -1]] }),
    "m-triangle/L1.0": () => ve({ rong: 280, p: { A: [0, 3], H: [0, 0], M: [3.4, 0], a: [-1.6, 0], b: [4.6, 0] }, l: ["a b", "A H", "A M"], r: [["A", "H", "M"]], d: [["H", "A", "3 cm", 1], ["A", "M", "?", 1]], n: [[4.75, 0.25, "d"]], o: { A: [0, 1], H: [0, -1], M: [0, -1] } }),
    "m-triangle/L2.0": () => { const X = v => 40 + v * 35, l = at(X(0), 110, 105, 20), r = at(X(8), 110, 140, 162); return khung(line(X(0), 110, X(8), 110, I, 3.5) + line(X(0), 110, ...l, R, 3.5) + line(X(8), 110, ...r, G, 3.5) + dot(...l, R) + dot(...r, G) + text(180, 132, "8 cm", I, 14) + text(80, 78, "3 cm", R, 14) + text(270, 74, "4 cm", G, 14) + text(168, 52, "không chạm nhau", K, 13), 145); },
    "m-triangle/L2.1": () => ve({ p: { A: tgc(3, 7, 7), B: [0, 0], C: [3, 0] }, l: ["A B", "A C", "B C"], t: { 1: ["A B", "A C"] }, d: [["B", "A", "7 cm", 1, 26], ["A", "C", "7 cm", 1, 26], ["B", "C", "3 cm", -1]], cao: 150 }).replace(/<circle[^>]*\/><text[^>]*>[ABC]<\/text>/g, ""),
    "m-triangle/L3.0": () => trungTuyen([["A", "G", "?", 1, 14], ["G", "M", "?", 1, 14]], { n: [[4.6, 2.2, "AM = 9 cm"]] }),
    "m-triangle/L3.1": () => trungTuyen([["A", "G", "8 cm", -1, 23]], { n: [[4.6, 2.2, "AM = ?"]] }),
    "m-triangle/L4.0": () => { const P = d => [Math.cos(rad(d)), Math.sin(rad(d))]; return ve({ cao: 150, p: { O: [0, 0], A: P(75), B: P(205), C: P(335), u: [0, 1], v: [0, -1], s: [-1, 0], w: [1, 0] }, l: ["A B", "B C", "C A", "O A", "O B-", "O C-"], n: [[1.75, 0.75, "OA = 5 cm"], [-1.7, 0.75, "OB = ?"], [1.75, 0.45, "OC = ?"]], nen: (S, k) => { const [x, y] = S([0, 0]); return ring(x, y, k, "#8cc4e2", 2); }, o: { O: [0, -1.1] } }); },
    "m-triangle/L4.1": () => ve({ p: { A: [0, 0], B: [0, 2.6], C: [4, 0] }, l: ["A B", "A C", "B C"], r: [["B", "A", "C"]], n: [[-1.35, 1.3, "đường cao BA"], [2, -0.45, "đường cao CA"]], o: { A: [-1, -0.8], C: [1, 0] } }),
    "m-triangle/T0": () => ve({ p: { A: tgc(7, 7, 2), B: [0, 0], C: [7, 0] }, l: ["A B", "A C", "B C"], d: [["B", "A", "2 cm", 1, 26], ["A", "C", "x", 1], ["B", "C", "7 cm", -1]] }).replace(/<circle[^>]*\/><text[^>]*>[ABC]<\/text>/g, ""),
    "m-triangle/T1": () => { const A = [1.6, 3], C = [5, 0], N = [3.3, 1.5]; return ve({ p: { A, B: [0, 0], C, N, G: [2.2, 1] }, l: ["A B", "A C", "B C", "B N"], t: { 1: ["A N", "N C"] }, d: [["B", "G", "?", 1, 13], ["G", "N", "?", -1, 14]], n: [[5, 2.5, "BN = 15 cm"]], o: { N: [1, 0.6], G: [-0.2, 1.1] } }); },
    "m-triangle/T2": () => { const B = 70, C = 50, D = tg(B, C, 4), J = tg(35, 25, 4); return ve({ cao: 160, p: { A: D, B: [0, 0], C: [4, 0], I: J }, l: ["A B", "A C", "B C", "B I", "C I"], g: [["B", "A", "C", "60°"], ["B", "I", "C", "?", 0, 26]], e: [["C", "B", "I", 1], ["I", "B", "A", 1], ["B", "C", "I", 2], ["I", "C", "A", 2]], o: { I: [0, 1.1] } }); },
    "m-triangle/TH": () => ve({ p: { A: tgc(8, 7, 5), B: [0, 0], C: [8, 0] }, l: ["A B", "A C", "B C"], d: [["B", "A", "5 cm", 1], ["A", "C", "x", 1], ["B", "C", "8 cm", -1]] }).replace(/<circle[^>]*\/><text[^>]*>[ABC]<\/text>/g, ""),

    "m-solid/L0.0": () => hop(60, 30, 40, "60 cm", "30 cm", "40 cm"),
    "m-solid/L0.1": () => hop(5, 4, 3, "5 dm", "4 dm", "3 dm", { ho: 1, chan: "Hộp không nắp" }),
    "m-solid/L1.0": () => khoi(...lang([[0, 0], [4, 0], [0, 3]], 10), [[[0, 0, 0], [4, 0, 0], "4 cm", 0, 19], [[0, 0, 10], [0, 3, 10], "3 cm", -23, 0, G], [[4, 0, 10], [0, 3, 10], "5 cm", 22, -6, A], [[4, 0, 0], [4, 0, 10], "10 cm", 28, 5, I]], { kx: 0.6, ky: 0.5, cao: 190, sau: T => { const o = T([0, 0, 10]), a = T([0.6, 0, 10]), c = T([0.6, 0.6, 10]), b = T([0, 0.6, 10]); return path(`M${a}L${c}L${b}`, G, 1.6) + dot(...o, I, 0.1); } }),
    "m-solid/L1.1": () => khoi(...lang([[0, 0], [6, 0], [5, 3], [1, 3]], 8), [[[0, 0, 0], [6, 0, 0], "6 cm", 0, 19], [[1, 3, 8], [5, 3, 8], "4 cm", 0, -8], [[2, 0, 8], [2, 3, 8], "3 cm", 24, 6, G], [[0, 0, 0], [0, 0, 8], "8 cm", -26, 5, A]], { kx: 0.5, ky: 0.55, cao: 175, sau: T => line(...T([2, 0, 8]), ...T([2, 3, 8]), G, 2, 'stroke-dasharray="5 4"') }),
    "m-solid/T0": () => hop(8, 5, 6, "8 cm", "5 cm", "?", { chan: "Thể tích 240 cm³" }),
    "m-solid/T1": () => hop(50, 40, 32, "50 cm", "40 cm", "", { ho: 1, giua: T => { const m = (z, c, o) => `<polygon points="${[[0, 0, z], [50, 0, z], [50, 40, z], [0, 40, z]].map(v => T(v).join(",")).join(" ")}" fill="${c}" fill-opacity="${o}" stroke="#2563eb" stroke-width="1.5"/>`, d = T([24, 18, 0]); return `<polygon points="${[[0, 0, 0], [50, 0, 0], [50, 40, 0], [50, 40, 22], [50, 0, 22], [0, 0, 22]].map(v => T(v).join(",")).join(" ")}" fill="#7cc4ff" fill-opacity=".35"/>` + `<ellipse cx="${d[0]}" cy="${d[1] - 8}" rx="24" ry="14" fill="#9ca3af" stroke="#6b7280" stroke-width="2"/>` + m(16, "#7cc4ff", 0.25) + m(22, "#7cc4ff", 0.45); }, sau: T => { const a = T([0, 0, 16]), b = T([0, 0, 22]); return arrow(a[0] - 10, a[1] + 2, b[0] - 10, b[1], R, 2) + text(a[0] - 58, (a[1] + b[1]) / 2 + 4, "dâng 2 cm", R, 12.5); } }),
    "m-solid/T2": () => hop(5, 4, 3, "5 m", "4 m", "3 m", { sau: T => { const c = [[1.9, 0, 0], [3.1, 0, 0], [3.1, 0, 1.9], [1.9, 0, 1.9]].map(T); return `<polygon points="${c.map(q => q.join(",")).join(" ")}" fill="#fff3cf" stroke="${A}" stroke-width="2"/>` + text((c[0][0] + c[1][0]) / 2, (c[0][1] + c[2][1]) / 2 + 4, "cửa", A, 12); }, chan: "Cửa: 6 m² không sơn" }),
    "m-solid/TH": () => hop(5, 3, 4, "5 cm", "3 cm", "4 cm"),

    "m-data/L1.0": () => quat([[35, I, "35%", "đi xe đạp: ? bạn"], [65, "#94a3b8", "65%", "cách khác"]], "Cả lớp: 40 bạn"),
    "m-data/L1.1": () => quat([[45, "#c2410c", "45%", "phần một"], [30, G, "30%", "phần hai"], [25, "#64748b", "?", "phần còn lại"]]),
    "m-data/T0": () => quat([[40, I, "? %", "Toán: 8 bạn"], [60, "#c2410c", "", "Văn: 12 bạn"]], "Góc của Toán: ?"),
    "m-data/T1": () => quat([[15, G, "15%", "đi bộ: 9 bạn"], [85, "#94a3b8", "85%", "cách khác"]], "Cả lớp: ? bạn"),
    "m-data/T2": () => { const v = [3, 5, 5, 2].map((s, i) => [78 + i * 72, 128 - s * 19, s, i + 1]); return khung(arrow(48, 128, 345, 128) + arrow(48, 128, 48, 12) + path("M" + v.map(p => `${p[0]} ${p[1]}`).join("L"), I, 3) + v.map(p => dot(p[0], p[1], R) + text(p[0], p[1] - 10, p[2], R) + text(p[0], 146, "tháng " + p[3], K, 12)).join("") + text(86, 18, "số sách", K, 12)); },
    "m-data/TH": () => quat([[25, I, "25%", "góc ở tâm: ?"], [75, "#94a3b8", "75%", "các nhóm khác"]], "Cả hình: 360°"),

    "m-ratio/L1.1": () => khung([["x", 7, 0], ["y", 4, 1]].map(([t, n, i]) => text(40, 34 + i * 40, t, mau[i][1], 16) + Array.from({ length: n }, (_, j) => box(62 + j * 36, 14 + i * 40, 33, 28, ...mau[i], 5)).join("")).join("") + path("M208 88V96H309V88", G, 2) + text(258, 114, "hơn 3 phần = 12", G, 13.5), 124),
    "m-ratio/L2.0": () => bang([["Số quyển vở", "5", "8"], ["Tiền (nghìn đồng)", "40", "?"]], "Tỉ lệ thuận: tiền : số vở không đổi", 70, 130),
    "m-ratio/L2.1": () => bang([["x", "4", "7"], ["y", "12", "?"]], "Tỉ lệ thuận: y : x không đổi", 70, 70),
    "m-ratio/L3.0": () => bang([["Số người", "6", "15"], ["Số ngày", "10", "?"]], "Tỉ lệ nghịch: số người · số ngày không đổi"),
    "m-ratio/L3.1": () => bang([["Tốc độ (km/h)", "60", "40"], ["Thời gian (giờ)", "2", "?"]], "Tỉ lệ nghịch: tốc độ · thời gian không đổi", 70, 120),
    "m-ratio/T1": () => thanh([["Lớp thứ nhất", 3, "?"], ["Lớp thứ hai", 4, "?"], ["Lớp thứ ba", 5, "?"]], "Tất cả 12 phần = 120 cây", 34),
    "m-ratio/T2": () => bang([["", "Đội I", "Đội II", "Tổng"], ["Số ngày", "4", "6", ""], ["Số người", "x", "y", "20"]], "Tỉ lệ nghịch: 4 · x = 6 · y", 66, 86),
    "m-ratio/TH": () => thanh([["Phần 1", 2, "?"], ["Phần 2", 3, "?"], ["Phần 3", 4, "?"]], "Tất cả 9 phần = 72", 40),

    "m-probability/L0.0": () => xucXac([], "Các kết quả có thể xảy ra: 1, 2, 3, 4, 5, 6", I),
    "m-probability/L1.0": () => xucXac([4], "Mặt 4 chấm là 1 trong 6 mặt"),
    "m-probability/L1.1": () => the(10, [8, 9, 10], 10, "Các thẻ có số lớn hơn 7"),
    "m-probability/T0": () => xucXac([2, 3, 5], "Số chấm là số nguyên tố"),
    "m-probability/T1": () => bi([[5, DO], [3, XANH], [2, VANG]], "5 bi đỏ, 3 bi xanh, 2 bi vàng"),
    "m-probability/T2": () => khung([0, 1, 2, 3].map(i => box(30 + i * 76, 20, 70, 44, i ? "#fff" : "#ffe0e6", i ? "#8cc4e2" : R, 8)).join("") + text(65, 48, "ngôi sao", R, 13) + path("M30 74V82H328V74", G, 2) + text(180, 102, "20 thẻ chia thành 4 phần bằng nhau", G, 13.5), 114),
    "m-probability/TH": () => bi([[3, DO], [2, XANH]], "3 bi đỏ, 2 bi xanh"),

  };

  /* ---------- Hình khối của bài tự luận ---------- */
  const go = () => { const f = [[0, 0], [25, 0], [20, 14], [5, 14]], sau = 34; return khoi(f.map(([x, z]) => [x, 0, z]), f.map(([x, z]) => [x, sau, z]), [[[0, 0, 0], [25, 0, 0], "25 cm", 0, 19], [[5, sau, 14], [20, sau, 14], "15 cm", 0, -8], [[0, 0, 0], [5, 0, 14], "15 cm", -28, 2], [[12.5, 0, 0], [12.5, 0, 14], "14 cm", 26, 16, G], [[25, 0, 0], [25, sau, 0], "75 cm", 30, 10, A]], { kx: 0.95, ky: 0.42, cao: 130, sau: T => line(...T([12.5, 0, 0]), ...T([12.5, 0, 14]), G, 2, 'stroke-dasharray="5 4"') }); };
  const bai = {
    h11: () => hop(20, 12, 8, "20 cm", "12 cm", "8 cm"),
    h13: () => hop(20, 6, 2.5, "20 m", "6 m", "2,5 m", { ho: 1, kx: 0.7, ky: 0.55, giua: T => `<polygon points="${[[0, 0, 2.1], [20, 0, 2.1], [20, 6, 2.1], [0, 6, 2.1]].map(v => T(v).join(",")).join(" ")}" fill="#7cc4ff" fill-opacity=".5" stroke="none"/>` }),
    h15: go
  };

  /* ---------- Hình ở đầu bài học, mỗi bước một hình ---------- */
  const lt = key => () => window.NemLyThuyet.raw(key);
  const nguoi = (x, y, c) => dot(x, y - 17, c, 6) + path(`M${x} ${y - 11}V${y}M${x} ${y}L${x - 7} ${y + 12}M${x} ${y}L${x + 7} ${y + 12}M${x - 8} ${y - 3}L${x} ${y - 8}L${x + 8} ${y - 5}`, c, 2.8);
  const ngang = (x, w, ds, y = 30) => ds.map(([a, b, c], i) => text(x + i * w, y, a, c || K, 13) + text(x + i * w, y + 20, b, c || K, 13)).join("");
  const nho = (x, dau) => { // hai tam giác nhỏ, đánh dấu theo từng trường hợp bằng nhau
    const one = (ox, c) => { const P = [ox + 18, 38], Q = [ox, 88], T = [ox + 46, 88], v = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return line(mx - (b[1] - a[1]) / l * 5, my + (b[0] - a[0]) / l * 5, mx + (b[1] - a[1]) / l * 5, my - (b[0] - a[0]) / l * 5, R, 2.4); }; return poly([P, Q, T], c, I) + dau.map(d => ({ a: () => v(P, Q), b: () => v(Q, T), c: () => v(P, T), B: () => arc(...Q, 13, 0, 70, R, 2.4), C: () => arc(...T, 13, 119, 180, R, 2.4) })[d]()).join(""); };
    return one(x, "#e3f4fe") + one(x + 54, "#fff3cf");
  };
  const lo = (x, c) => `<path d="M${x - 16} 112H${x + 16}L${x + 11} 134H${x - 11}Z" fill="#c28e5c"/>` + line(x, 112, x, 78, c, 4) + `<ellipse cx="${x - 11}" cy="82" rx="12" ry="6" fill="${c}" transform="rotate(24 ${x - 11} 82)"/><ellipse cx="${x + 11}" cy="76" rx="12" ry="6" fill="${c}" transform="rotate(-24 ${x + 11} 76)"/>`;
  const namCham = (x, trai, phai) => [[trai, 0], [phai, 1]].map(([s, i]) => `<rect x="${x + i * 38}" y="0" width="38" height="26" fill="${s === "N" ? "#e11d48" : "#0f6a9c"}"/>` + text(x + i * 38 + 19, 18, s, "#fff", 14)).join("");
  const buoc = {
    "m-rational": [
      () => truc(-2, 2, [[-0.75, "−3/4", I], [0, "0", R], [2 / 3, "2/3", G]], [], "Số âm bên trái số 0, số dương bên phải số 0"),
      () => truc(-3, 4, [[2, "", G], [-1, "", R]], [[0, 2, "+2", G], [2, -1, "−3", R]], "2 + (−3) = −1: sang phải 2, rồi sang trái 3"),
      () => khung(flow(["( )", "lũy thừa", "× và :", "+ và −"], 20, "#e3f4fe") + text(180, 92, "x + 3 = 5", K, 17) + text(180, 140, "x = 5 − 3", R, 17) + text(250, 118, "chuyển vế, đổi dấu", R, 12.5) + arrow(180, 100, 180, 120, S, 2))
    ],
    "m-real": [
      () => khung(box(20, 18, 320, 52, "#e3f4fe", I) + text(92, 50, "1/3 = 0,3333…", I, 15) + text(250, 42, "vô hạn tuần hoàn:", K, 12.5) + text(250, 59, "là số hữu tỉ", K, 12.5) + box(20, 88, 320, 52, "#ffe0e6", R) + text(100, 120, "√2 = 1,414213…", R, 15) + text(252, 112, "vô hạn không tuần hoàn:", K, 12.5) + text(252, 129, "là số vô tỉ", K, 12.5)),
      () => truc(-2, 4, [[-Math.SQRT2, "−√2", R], [0.5, "0,5", G], [Math.SQRT2, "√2", R], [Math.PI, "π", A]], [], "Càng về bên phải, số càng lớn: −√2 < 0,5 < √2 < π"),
      () => khung([[49, 7, 20], [64, 8, 252]].map(([d, c, x]) => box(x, 22, 88, 88, "#e3f4fe", I, 2) + text(x + 44, 62, "diện tích", K, 12) + text(x + 44, 84, d, I, 19) + text(x + 44, 130, `cạnh ${c}`, I, 13.5)).join("") + text(180, 58, "√49 < √50 < √64", R, 14) + text(180, 84, "7 < √50 < 8", R, 16) + text(180, 154, "√a là số không âm có bình phương bằng a", K, 12.5))
    ],
    "m-parallel": [lt("angles"), lt("parallel"), null],
    "m-congruent": [
      lt("triangles"),
      () => khung(nho(12, ["a", "b", "c"]) + nho(130, ["a", "B", "b"]) + nho(248, ["B", "b", "C"]) + text(62, 118, "c.c.c", R, 15) + text(180, 118, "c.g.c", R, 15) + text(298, 118, "g.c.g", R, 15) + text(62, 138, "ba cạnh", K, 12) + text(180, 138, "góc xen giữa", K, 12) + text(298, 138, "cạnh xen giữa", K, 12)),
      null
    ],
    "m-data": [
      () => { const v = [["Toán", 12], ["Văn", 8], ["Anh", 15]]; return khung(v.map(([t, n], i) => `<rect x="18" y="${40 + i * 30}" width="66" height="30" fill="#dff1fb" stroke="#8cc4e2"/><rect x="84" y="${40 + i * 30}" width="46" height="30" fill="#fff" stroke="#8cc4e2"/>` + text(51, 60 + i * 30, t, K, 13) + text(107, 60 + i * 30, n, R, 14)).join("") + text(74, 26, "Bảng: số bạn thích", K, 12) + arrow(142, 85, 168, 85, S) + line(185, 138, 345, 138, K, 2.5) + v.map(([t, n], i) => box(200 + i * 48, 138 - n * 6.5, 34, n * 6.5, mau[i][0], mau[i][1], 3) + text(217 + i * 48, 132 - n * 6.5, n, mau[i][1], 13) + text(217 + i * 48, 155, t, K, 12.5)).join("") + text(265, 18, "Biểu đồ cột", K, 12)); },
      lt("linechart"), lt("pie")
    ],
    "m-ratio": [
      () => bang([["Số quyển vở", "1", "2", "4"], ["Tiền (nghìn đồng)", "8", "16", "32"]], "Số vở gấp đôi thì tiền gấp đôi: tỉ lệ thuận", 58, 130),
      () => bang([["Số người làm", "2", "4", "8"], ["Số ngày", "12", "6", "3"]], "Số người gấp đôi thì số ngày giảm một nửa: tỉ lệ nghịch", 58, 118),
      () => khung([["Tỉ lệ thuận", [["x", 2, 3, 5], ["y", 8, 12, 20]], "y : x = 4 không đổi", I, 14], ["Tỉ lệ nghịch", [["x", 2, 3, 6], ["y", 15, 10, 5]], "x · y = 30 không đổi", R, 190]].map(([t, b, k, c, x]) => text(x + 78, 24, t, c, 14) + b.map((r, i) => r.map((v, j) => `<rect x="${x + j * 39}" y="${38 + i * 34}" width="39" height="34" fill="${j ? "#fff" : "#eef8fe"}" stroke="#8cc4e2"/>` + text(x + j * 39 + 19.5, 60 + i * 34, v, K, 14)).join("")).join("") + text(x + 78, 132, k, c, 13)).join(""), 148)
    ],
    "m-algebra": [
      () => khung([1, 2, 3].map((x, i) => box(20, 16 + i * 44, 74, 32, "#cde9f8", I) + text(57, 37 + i * 44, `x = ${x}`, I, 15) + arrow(98, 32 + i * 44, 126, 32 + i * 44, S) + box(130, 16 + i * 44, 126, 32, "#fff3cf", A) + text(193, 37 + i * 44, `2 · ${x} + 3`, A, 15) + arrow(260, 32 + i * 44, 288, 32 + i * 44, S) + text(316, 38 + i * 44, 2 * x + 3, R, 18)).join("")),
      lt("terms"), lt("area")
    ],
    "m-probability": [
      () => xucXac([], "Gieo xúc xắc: có 6 kết quả có thể xảy ra", I), lt("chance"),
      () => khung(Array.from({ length: 20 }, (_, i) => { const n = "NSNNSSNSNNSNSSNNSNNS"[i] === "N"; return ring(45 + (i % 10) * 30, 28 + Math.floor(i / 10) * 32, 12, n ? R : S, 2, n ? "#ffe0e6" : "#fff") + text(45 + (i % 10) * 30, 33 + Math.floor(i / 10) * 32, n ? "N" : "S", n ? R : S, 12); }).join("") + text(180, 100, "Tung đồng xu 20 lần, được 11 lần ngửa (N)", K, 13) + text(180, 124, "Thực nghiệm: 11/20 = 55%", R, 14) + text(180, 148, "Lý thuyết: 1/2 = 50%", I, 14))
    ],
    "m-triangle": [
      () => tamGiac(60, 40, { cao: 125, g: [["B", "A", "C", "80°"], ["C", "B", "A", "60°"], ["B", "C", "A", "40°", 0, 40]], d: [["B", "C", "dài nhất", -1], ["B", "A", "ngắn nhất", 1, 36]] }),
      () => window.NemLyThuyet.raw("perpendicular"), lt("centroid")
    ],
    "m-solid": [
      () => { const k = 13, x = 60, y = 48, o = (a, b, w, h, s, i) => `<rect x="${x + a * k}" y="${y + b * k}" width="${w * k}" height="${h * k}" fill="${mau[i][0]}" stroke="${mau[i][1]}" stroke-width="2"/>` + text(x + (a + w / 2) * k, y + (b + h / 2) * k + 4, s, mau[i][1], 11.5); return khung(o(0, 0, 3, 4, "bên", 0) + o(3, 0, 6, 4, "trước", 1) + o(9, 0, 3, 4, "bên", 0) + o(12, 0, 6, 4, "sau", 1) + o(3, -3, 6, 3, "nắp", 2) + o(3, 4, 6, 3, "đáy", 2) + text(180, 158, "Hình khai triển của hộp: 6 mặt, từng cặp bằng nhau", K, 12.5)); },
      lt("prism"), null
    ],
    "s-methods": [
      null,
      () => khung(lo(95, G) + lo(265, "#a3b18a") + ring(40, 32, 13, A, 2, "#ffd166") + arrow(56, 42, 76, 58, A) + arrow(48, 48, 66, 68, A) + `<rect x="222" y="44" width="86" height="94" rx="6" fill="#334155" fill-opacity=".28" stroke="#334155" stroke-width="2"/>` + text(95, 154, "có ánh sáng", A, 12.5) + text(265, 154, "không có ánh sáng", K, 12.5) + text(180, 20, "Giữ giống nhau: loại cây, đất, nước", G, 13) + line(180, 34, 180, 140, "#c5dbe7", 1.5, 'stroke-dasharray="4 4"')),
      () => bang([["Cây cao thêm (cm)", "Tuần 1", "Tuần 2", "Tuần 3"], ["Có ánh sáng", "2", "3", "4"], ["Thiếu ánh sáng", "1", "1", "0"]], "Kết luận dựa vào số liệu đã ghi (ví dụ)", 62, 136)
    ],
    "s-atoms": [
      lt("atom"), null,
      () => khung([["H", 1, "Hydrogen"], ["C", 6, "Carbon"], ["O", 8, "Oxygen"], ["Na", 11, "Sodium"]].map(([k, z, t], i) => box(18 + i * 83, 20, 74, 84, mau[i][0], mau[i][1]) + text(28 + i * 83, 40, z, mau[i][1], 14, "start") + text(55 + i * 83, 74, k, K, 25) + text(55 + i * 83, 95, t, K, 11.5)).join("") + text(180, 130, "Số ở góc: số hiệu nguyên tử = số proton", R, 13.5) + text(180, 150, "Khác số proton là khác nguyên tố", K, 12.5))
    ],
    "s-molecules": [
      null,
      () => khung(ring(70, 68, 26, R, 2.5, "#ffb3c0") + ring(110, 68, 26, R, 2.5, "#ffb3c0") + text(70, 74, "O", K, 17) + text(110, 74, "O", K, 17) + ring(232, 92, 17, I, 2.5, "#bfe0fb") + ring(300, 92, 17, I, 2.5, "#bfe0fb") + ring(266, 62, 26, R, 2.5, "#ffb3c0") + text(266, 68, "O", K, 17) + text(231, 98, "H", K, 14) + text(301, 98, "H", K, 14) + text(90, 26, "O₂", R, 17) + text(266, 24, "H₂O", R, 17) + text(90, 132, "một nguyên tố: đơn chất", K, 12.5) + text(266, 132, "hai nguyên tố: hợp chất", K, 12.5)),
      () => khung(`<text x="180" y="92" text-anchor="middle" font-size="62" font-weight="700" fill="${K}">H₂O</text>` + arrow(100, 128, 156, 100, I) + arrow(262, 128, 218, 96, R) + text(92, 146, "2 nguyên tử H", I, 14) + text(270, 146, "1 nguyên tử O", R, 14) + text(270, 20, "không ghi số: hiểu là 1", S, 12))
    ],
    "s-speed": [
      () => khung([["An", 20, I, 48], ["Bình", 25, R, 112]].map(([t, s, c, y]) => line(60, y + 14, 270, y + 14, S, 2.5) + nguoi(262, y, c) + text(34, y + 6, t, c, 14) + text(156, y + 4, "100 m", K, 13) + text(316, y + 4, `${s} giây`, c, 14)).join("") + text(180, 152, "Cùng 100 m, An mất ít thời gian hơn nên nhanh hơn", K, 12.5)),
      null, lt("speedtri")
    ],
    "s-sound": [
      null, lt("waves"),
      () => khung([[20, "Xốp, vải: hấp thụ âm", "#fde7b0", A, 0], [195, "Tường gạch nhẵn: phản xạ âm", "#cbd5e1", K, 1]].map(([x, t, f, c, back]) => `<rect x="${x + 112}" y="20" width="26" height="100" rx="4" fill="${f}" stroke="${c}" stroke-width="2"/>` + arrow(x + 4, 46, x + 106, 46, I, 3) + (back ? arrow(x + 106, 92, x + 14, 92, R, 3) + text(x + 58, 84, "tiếng vang", R, 12) : arrow(x + 106, 92, x + 74, 92, "#94a3b8", 1.6) + text(x + 56, 112, "còn rất ít", S, 12)) + text(x + 72, 146, t, c, 11.5)).join(""))
    ],
    "s-light": [
      () => khung(`<rect x="22" y="62" width="70" height="34" rx="8" fill="#334155"/><path d="M92 56L112 48V110L92 102Z" fill="#475569"/>` + [66, 79, 92].map(y => arrow(116, y, 306, y, A, 2.6)).join("") + `<rect x="312" y="34" width="10" height="92" fill="#94a3b8"/>` + text(60, 118, "đèn", K, 13) + text(318, 146, "màn", K, 13) + text(208, 122, "tia sáng đi thẳng", A, 14)),
      lt("reflect"), lt("mirror")
    ],
    "s-magnet": [
      () => khung(`<g transform="translate(0 26)">${namCham(58, "S", "N")}${namCham(226, "S", "N")}</g>` + arrow(140, 39, 170, 39, G, 3) + arrow(220, 39, 190, 39, G, 3) + text(180, 74, "khác cực: hút nhau", G, 13.5) + `<g transform="translate(0 96)">${namCham(58, "S", "N")}${namCham(226, "N", "S")}</g>` + arrow(170, 109, 142, 109, R, 3) + arrow(190, 109, 218, 109, R, 3) + text(180, 146, "cùng cực: đẩy nhau", R, 13.5)),
      lt("field"), lt("electromagnet")
    ],
    "s-photosynthesis": [
      null, lt("photo"),
      () => khung(box(16, 18, 328, 54, "#dff5ec", G) + text(180, 39, "Quang hợp: tích lũy năng lượng", G, 14) + text(180, 60, "nước + CO₂ + ánh sáng → glucose + O₂", K, 13) + box(16, 92, 328, 54, "#ffe0e6", R) + text(180, 113, "Hô hấp tế bào: giải phóng năng lượng", R, 14) + text(180, 134, "glucose + O₂ → nước + CO₂ + năng lượng", K, 13))
    ],
    "s-water": [
      null, lt("plant"),
      () => khung(["Miệng", "Thực quản", "Dạ dày", "Ruột non", "Ruột già"].map((t, i) => { const x = 8 + i * 70; return box(x, 40, 62, 40, i === 3 ? "#dff5ec" : "#e3f4fe", i === 3 ? G : I) + text(x + 31, 64, t, K, 10.8) + (i < 4 ? path(`M${x + 63} 60H${x + 69}M${x + 66} 57L${x + 69} 60L${x + 66} 63`, S, 2) : ""); }).join("") + arrow(249, 84, 249, 108, G) + text(249, 126, "chất dinh dưỡng vào máu", G, 13) + text(180, 22, "Thức ăn được biến đổi dần trên đường tiêu hóa", K, 13))
    ],
    "s-living": [
      null, lt("mosquito"),
      () => khung(text(90, 22, "Sinh sản vô tính", G, 14) + ring(48, 76, 20, G, 2.5, "#dff5ec") + text(48, 81, "mẹ", G, 13) + arrow(72, 76, 104, 76, S) + ring(130, 76, 20, G, 2.5, "#dff5ec") + text(130, 81, "con", G, 13) + text(90, 130, "một cơ thể mẹ", K, 12.5) + line(180, 14, 180, 146, "#c5dbe7", 1.5, 'stroke-dasharray="4 4"') + text(270, 22, "Sinh sản hữu tính", R, 14) + ring(218, 52, 17, I, 2.5, "#cde9f8") + text(218, 57, "đực", I, 12) + ring(218, 100, 17, R, 2.5, "#ffe0e6") + text(218, 105, "cái", R, 12) + arrow(238, 58, 262, 70, S) + arrow(238, 94, 262, 82, S) + ring(282, 76, 17, A, 2.5, "#fff3cf") + text(282, 81, "hợp tử", A, 9.5) + arrow(301, 76, 317, 76, S) + ring(337, 76, 16, G, 2.5, "#dff5ec") + text(337, 81, "con", G, 12) + text(270, 138, "giao tử đực + giao tử cái", K, 12.5))
    ]
  };
  buoc["m-parallel"][2] = () => khung(hai(60, [[3, "60°"]], [[1, "60°"]]).replace(/^<svg[^>]*>|<\/svg>$/g, "") + text(180, 214, "Hai góc so le trong bằng nhau (60° = 60°)", R, 13) + text(180, 234, "nên a // b", R, 14), 242);

  const lay = (kho, key) => { try { return kho[key]?.() || ""; } catch (e) { console.error("Hình", key, e); return ""; } };
  window.NemHinh = {
    giai: key => { const svg = lay(giai, key); return svg ? `<div class="lt-figure lt-figure-nho">${svg}</div>` : ""; },
    bai: key => lay(bai, key),
    // Chữ trong hình đầu bài bị quy tắc chung của trang phóng to, nên đặt cỡ chữ thẳng vào từng chữ.
    buoc: (unit, i) => { const f = buoc[unit]?.[i], svg = f ? f() : ""; return svg && svg.replace("<svg ", `<svg class="buoc-hinh" `).replace(/font-size="([\d.]+)"/g, 'style="font-size:$1px"'); },
    ds: { giai: Object.keys(giai).filter(k => giai[k]), buoc }
  };
})();
