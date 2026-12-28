// Giao diện "Chuyến phiêu lưu của Nem": trang chủ dạng bản đồ, Nem đồng hành khi làm bài, pháo giấy ở màn kết quả.
// Tệp này chỉ dựng HTML từ dữ liệu app.js đưa sang, không tự đọc hay ghi tiến độ.
(() => {
  "use strict";
  const MASCOT = "./assets/nem-chibi.png";
  const RANKS = [[0, "Người mới lên đường"], [15, "Nhà thám hiểm"], [40, "Người mở đường"], [90, "Nhà khám phá"], [180, "Bậc thầy khám phá"]];
  let chosen = {};

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------- Biểu tượng các chủ đề, khung 48 x 48, vẽ nét trắng ---------- */
  const t = (x, y, s, text) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${text}</text>`;
  const ICONS = {
    "m-rational": t(24, 20, 17, "3") + '<path d="M13 25h22"/>' + t(24, 43, 17, "4"),
    "m-real": '<path d="m7 27 5-3 6 14L26 9h16"/>' + t(33, 34, 20, "2"),
    "m-parallel": '<path d="M6 17h36M6 32h36M15 42 33 6"/>',
    "m-congruent": '<path d="M4 34 13 13l9 21zM26 34l9-21 9 21zM7 23l4 2M29 23l4 2"/>',
    "m-data": '<path d="M8 40h33M13 40V28M22 40V20M31 40V25M39 40V10"/>',
    "m-ratio": '<path d="M24 9v31M15 40h18M9 15l30-4M9 15 4 28h10zM39 11l-5 13h10z"/>',
    "m-algebra": t(18, 33, 25, "x") + t(34, 21, 15, "2"),
    "m-probability": '<rect x="9" y="9" width="30" height="30" rx="7"/><g class="i-fill"><circle cx="17" cy="17" r="3"/><circle cx="31" cy="17" r="3"/><circle cx="24" cy="24" r="3"/><circle cx="17" cy="31" r="3"/><circle cx="31" cy="31" r="3"/></g>',
    "m-triangle": '<path d="M5 39 21 8l22 31zM21 8v31M21 33h6v6"/>',
    "m-solid": '<path d="M8 17 25 9l15 7-16 8zM8 17v16l16 8V24M40 16v17l-16 8"/>',
    "s-methods": '<circle cx="21" cy="21" r="12"/><path d="m30 30 11 11M16 21l4 4 7-8"/>',
    "s-atoms": '<ellipse cx="24" cy="24" rx="19" ry="7"/><ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(120 24 24)"/><circle class="i-fill" cx="24" cy="24" r="3.5"/>',
    "s-molecules": '<circle cx="24" cy="19" r="9"/><circle cx="10" cy="35" r="6"/><circle cx="38" cy="35" r="6"/>',
    "s-speed": '<path d="M7 35a18 18 0 1 1 34 0M24 31l8-13"/><circle class="i-fill" cx="24" cy="31" r="3.5"/>',
    "s-sound": '<path d="M7 19h7l10-8v26l-10-8H7zM31 18q5 6 0 12M36 12q10 12 0 24"/>',
    "s-light": '<circle cx="24" cy="24" r="8"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>',
    "s-magnet": '<path d="M9 8v17a15 15 0 0 0 30 0V8h-9v17a6 6 0 0 1-12 0V8zM9 16h9M30 16h9"/>',
    "s-photosynthesis": '<path d="M10 38C6 16 20 8 41 8c1 21-9 33-29 27M9 41 30 19"/>',
    "s-water": '<path d="M24 5C15 17 11 23 11 29a13 13 0 0 0 26 0c0-6-4-12-13-24zM18 30a6 6 0 0 0 6 6"/>',
    "e-hobbies": '<path d="M8 40 12 28 32 8l8 8-20 20zM12 28l8 8M27 13l8 8"/>',
    "e-health": '<path d="M24 41C10 31 6 24 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 7-4 14-18 24zM10 23h8l3-6 5 11 3-5h9"/>',
    "e-community": '<circle cx="15" cy="13" r="6"/><circle cx="33" cy="13" r="6"/><path d="M5 40V33q0-9 10-9 6 0 9 5 3-5 9-5 10 0 10 9v7"/>',
    "e-music": '<path d="M18 37V11l22-5v26M18 19l22-5"/><g class="i-fill"><ellipse cx="13" cy="37" rx="7" ry="5.5"/><ellipse cx="35" cy="32" rx="7" ry="5.5"/></g>',
    "e-food": '<path d="M6 24h36q-1 15-18 15T6 24zM17 43h14M18 18q-3-4 0-7t0-6M29 18q-3-4 0-7t0-6"/>',
    "e-school": '<path d="M5 41V22h12M43 41V22H31M17 41V17l7-6 7 6v24zM5 41h38M24 11V4h8M21 41v-8h6v8M10 29h2M36 29h2"/>',
    "e-traffic": '<rect x="15" y="4" width="18" height="35" rx="7"/><path d="M24 39v5"/><g class="i-fill"><circle cx="24" cy="12" r="3.6"/><circle cx="24" cy="21.5" r="3.6"/><circle cx="24" cy="31" r="3.6"/></g>',
    "e-films": '<rect x="6" y="19" width="36" height="22" rx="3"/><path d="M6 19 40 8M7 13l33-10 2 6L9 19zM16 10l5 5M27 7l5 5"/>',
    "e-festivals": '<path d="M24 4v6M16 10h16M16 38h16M24 38v6M16 10q-13 14 0 28M32 10q13 14 0 28M24 10v28"/>',
    "e-energy": '<path d="M27 4 10 27h13l-3 17 18-24H25z"/>',
    "e-travel": '<path d="M24 4c9 7 11 17 8 27H16C13 21 15 11 24 4zM16 24l-8 8v7l8-4M32 24l8 8v7l-8-4M20 38v5M28 38v5"/><circle cx="24" cy="18" r="4"/>',
    "e-countries": '<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6q-15 18 0 36M24 6q15 18 0 36"/>',
    "s-living": '<path d="M24 42V21M24 26C10 27 7 19 7 12c11 0 17 4 17 14zM24 21c0-10 6-14 17-14 0 9-5 15-17 14zM14 42h20"/>'
  };
  const icon = id => `<svg class="gd-icon" viewBox="0 0 48 48" aria-hidden="true">${ICONS[id] || '<circle cx="24" cy="24" r="12"/>'}</svg>`;
  const NAV_ICONS = {
    "home": '<path d="M6 14 18 8l12 6 12-6v26l-12 6-12-6-12 6zM18 8v26M30 14v26"/>',
    "open-exams": '<path d="M12 6h17l8 8v28H12zM18 21h13M18 28h13M18 35h8"/>',
    "open-mistakes": '<path d="M9 8h13q4 0 4 4v29q0-4-4-4H9zM39 8H30q-4 0-4 4v29q0-4 4-4h9z"/>',
    "open-periodic": '<path d="M19 6h10M21 6v13L9 38q-1 4 4 4h22q5 0 4-4L27 19V6M15 31h18"/>',
    "open-fun": '<path d="M15 15h18q9 0 10 13t-6 11q-4 0-7-7H18q-3 7-7 7-7 2-6-11t10-13zM15 21v7M11.5 24.5h7M33 22h.1M36 27h.1"/>'
  };

  const stars = n => `<span class="gd-stars" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}">★</i>`).join("")}</span>`;
  // Cùng mốc với cách cộng sao trong app.js.
  const starsFor = best => !best ? 0 : best.percent >= 90 ? 3 : best.percent >= 75 ? 2 : best.percent >= 55 ? 1 : 0;

  function rankOf(total) {
    let i = 0;
    while (i < RANKS.length - 1 && total >= RANKS[i + 1][0]) i += 1;
    const next = RANKS[i + 1];
    const from = RANKS[i][0];
    return { level: i + 1, name: RANKS[i][1], left: next ? next[0] - total : 0, next: next?.[1] || "", percent: next ? Math.round((total - from) / (next[0] - from) * 100) : 100 };
  }

  /* ---------- Bản đồ ---------- */
  function layout(count) {
    const perRow = 5;
    const wide = Array.from({ length: count }, (_, i) => {
      const row = Math.floor(i / perRow); const col = i % perRow;
      return [row % 2 ? 900 - col * 200 : 100 + col * 200, 118 + row * 235 + (col % 2 ? 44 : 0)];
    });
    const tall = Array.from({ length: count }, (_, i) => [[95, 265][i % 2], 85 + i * 118]);
    return { wide, tall, wideH: 118 + Math.floor((count - 1) / perRow) * 235 + 135, tallH: 85 + (count - 1) * 118 + 115 };
  }
  function trail(points) {
    let d = `M${points[0]}`;
    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[i - 1] || points[i]; const p1 = points[i]; const p2 = points[i + 1]; const p3 = points[i + 2] || p2;
      const turn = Math.abs(p1[0] - p2[0]) < 1 ? (p1[0] > 500 ? 95 : -95) : 0; // khúc cua xuống hàng dưới
      const c1 = turn ? [p1[0] + turn, p1[1] + 40] : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = turn ? [p2[0] + turn, p2[1] - 40] : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1.map(Math.round)} ${c2.map(Math.round)} ${p2}`;
    }
    return d;
  }
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="s-shade" cx="4" cy="2" rx="24" ry="6"/><path class="s-trunk" d="M-4 0V-20H4V0z"/><circle class="s-leaf" cx="0" cy="-36" r="23"/><path class="s-leaf-d" d="M0-13A23 23 0 0 0 20-47 26 26 0 0 1-14-18 23 23 0 0 0 0-13z"/></g>`;
  const peak = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="s-rock" d="M-62 0 0-92 62 0z"/><path class="s-rock-d" d="M0-92 62 0H12L-6-38z"/><path class="s-snow" d="M0-92-20-62-7-68 3-58 12-68 21-61z"/></g>`;
  const isle = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse class="s-foam" cx="0" cy="4" rx="70" ry="20"/><ellipse class="s-sand" cx="0" cy="-2" rx="56" ry="14"/><path class="s-trunk" d="M-3-4Q-9-30 5-54l5 3Q-1-28 5-4z"/><path class="s-leaf" d="M7-52Q-20-74-36-46-14-58 7-52zM7-52Q32-78 50-48 28-60 7-52zM7-52Q0-86 26-88 16-72 7-52z"/></g>`;
  const wave = (x, y) => `<path class="s-wave" d="M${x} ${y}q10-9 20 0t20 0 20 0"/>`;
  const sail = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="s-sail" d="M2-62V-10H40z"/><path class="s-sail-d" d="M-4-52V-10H-30z"/><path class="s-hull" d="M-38-5H46L34 14H-24z"/></g>`;

  const puff = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="s-puff" d="M-58 16a20 20 0 0 1 5-39 33 33 0 0 1 62-8 25 25 0 0 1 41 20 15 15 0 0 1-2 27z"/></g>`;
  const bigBen = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="s-tower" d="M-17 0V-104H17V0zM-20-104 0-146 20-104z"/><path class="s-tower-d" d="M4 0V-104H17V0zM0-146 20-104H4z"/><circle cx="0" cy="-84" r="12" fill="#fff"/><path d="M0-91v7l5 3" fill="none" stroke="#17324d" stroke-width="3" stroke-linecap="round"/></g>`;
  const redBus = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-46" y="-62" width="92" height="56" rx="9" fill="#d9431f"/><path d="M-38-54h76v14h-76zM-38-32h76v12h-76z" fill="#fff"/><path d="M-19-54v34M0-54v34M19-54v34" stroke="#d9431f" stroke-width="5"/><circle cx="-24" cy="-5" r="9" fill="#17324d"/><circle cx="24" cy="-5" r="9" fill="#17324d"/></g>`;
  const balloon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-78a34 34 0 0 1 34 34q0 20-26 40H-8q-26-20-26-40a34 34 0 0 1 34-34z" fill="#ffc933"/><path d="M0-78q16 14 16 34T5-4H-5Q-16-24-16-44T0-78z" fill="#ff8a4a"/><path d="M-7-3-5 9M7-3 5 9" stroke="#8d5a34" stroke-width="2.5"/><rect x="-8" y="8" width="16" height="12" rx="3" fill="#8d5a34"/></g>`;

  function scenery(theme, w, h, tall) {
    if (theme === "english") {
      const things = tall
        ? [puff(300, 62, .6), bigBen(310, 330, .8), balloon(60, 270, .8), puff(50, 440, .5), redBus(300, 560, .8), puff(60, 690, .5), balloon(310, 800, .8), bigBen(50, 1000, .7), puff(300, 1030, .6), redBus(60, 1230, .8), balloon(310, 1290, .8)]
        : [puff(200, 58, .7), balloon(405, 88, .8), puff(610, 62, .7), bigBen(810, 128, .8), puff(960, 60, .6), redBus(205, 330, .85), puff(505, 298, .6), balloon(705, 330, .75), puff(60, 300, .5), bigBen(300, 578, .8), puff(610, 510, .7), redBus(705, 610, .85), balloon(900, 590, .9)];
      return `<path class="s-deep" d="M0 ${h * .38}Q${w * .28} ${h * .26} ${w * .55} ${h * .42}T${w} ${h * .36}V${h}H0z"/><path class="s-deeper" d="M0 ${h * .76}Q${w * .3} ${h * .66} ${w * .6} ${h * .8}T${w} ${h * .72}V${h}H0z"/>${things.join("")}`;
    }
    if (theme === "science") {
      const things = tall
        ? [isle(300, 60, .6), wave(30, 150), sail(80, 290, .7), wave(250, 330), isle(300, 510, .6), wave(40, 560), isle(66, 765, .6), sail(290, 990, .7), wave(200, 1040), wave(60, 1090)]
        : [isle(200, 72, .75), sail(610, 78, .8), wave(400, 62), wave(800, 66), wave(60, 270), isle(500, 312, .7), wave(660, 300), sail(200, 325, .7), wave(380, 480), wave(760, 492)];
      return `<path class="s-deep" d="M0 ${h * .42}Q${w * .3} ${h * .3} ${w * .55} ${h * .46}T${w} ${h * .4}V${h}H0z"/><path class="s-deeper" d="M0 ${h * .8}Q${w * .25} ${h * .7} ${w * .6} ${h * .84}T${w} ${h * .78}V${h}H0z"/>${things.join("")}`;
    }
    const things = tall
      ? [peak(300, 88, .7), tree(60, 238, .7), tree(312, 335, .7), tree(35, 470, .7), peak(300, 570, .7), tree(60, 705, .7), tree(320, 800, .7), tree(40, 940, .8), peak(300, 1040, .6)]
      : [peak(205, 92, .75), peak(262, 92, .5), tree(395, 62, .7), peak(600, 92, .8), tree(700, 66, .8), tree(30, 312, .8), tree(305, 326, .8), tree(505, 318, .65), tree(690, 330, .8), tree(975, 60, .8), tree(200, 338, .6)];
    return `<path class="s-deep" d="M0 ${h * .36}Q${w * .25} ${h * .24} ${w * .5} ${h * .4}T${w} ${h * .34}V${h}H0z"/><path class="s-deeper" d="M0 ${h * .78}Q${w * .3} ${h * .66} ${w * .62} ${h * .82}T${w} ${h * .74}V${h}H0z"/>${things.join("")}`;
  }

  function station(unit, index, pos, ctx, nextId, currentId) {
    const best = ctx.progress.best[unit.id];
    const done = ctx.progress.completed.includes(unit.id);
    const later = !window.LichHoc.daHoc(unit.id) && ctx.ky === window.LichHoc.luc().ky, now = window.LichHoc.dangHoc(ctx.subject.id).id === unit.id;
    const cls = [done ? "is-done" : best ? "is-started" : "", later ? "is-later" : "", unit.id === nextId ? "is-next" : "", unit.id === currentId ? "is-open" : ""].join(" ");
    const style = `--x:${pos.wide[index][0] / 10}%;--y:${pos.wide[index][1] / pos.wideH * 100}%;--tx:${pos.tall[index][0] / 3.6}%;--ty:${pos.tall[index][1] / pos.tallH * 100}%`;
    return `<button type="button" class="gd-station ${cls}" style="${style}" data-ui="station" data-unit="${unit.id}" aria-pressed="${unit.id === currentId}">
      <span class="gd-stone">${icon(unit.id)}${done ? '<span class="gd-tick" aria-hidden="true">✓</span>' : ""}</span>
      ${unit.id === nextId ? `<img class="gd-here" src="${MASCOT}" alt="Nem đang ở chặng này">` : ""}
      ${best ? stars(starsFor(best)) : ""}<span class="gd-name">${esc(unit.title)}${now ? "<em>Lớp đang học</em>" : later ? `<em>Từ tuần ${window.LichHoc.bai(unit.id).tu}</em>` : ""}</span></button>`;
  }

  function panel(unit, index, total, ctx) {
    const best = ctx.progress.best[unit.id];
    const label = !best ? "Em chưa luyện chặng này" : `Điểm cao nhất ${best.percent}%`;
    return `<div class="gd-panel-icon">${icon(unit.id)}</div>
      <div class="gd-panel-text"><p class="gd-kicker">Chặng ${index + 1}/${total} · ${esc(unit.chapter)} · ${window.LichHoc.nhan(unit.id)}</p><h3>${esc(unit.title)}${unit.vi ? `<small>${esc(unit.vi)}</small>` : ""}</h3><p>${ctx.format(unit.goal)}</p>
      <p class="gd-panel-score">${best ? stars(starsFor(best)) : ""}<span>${label}</span></p></div>
      <div class="gd-panel-actions"><button type="button" class="primary-button" data-action="start-unit" data-unit="${unit.id}">Luyện ${unit.questions.length} câu</button><button type="button" class="outline-button" data-action="open-lesson" data-unit="${unit.id}">Xem bài học</button></div>`;
  }

  let lastCtx = null;
  function home(ctx) {
    lastCtx = ctx;
    const { data, subject, progress } = ctx;
    const lich = window.LichHoc, now = lich.luc(), ky = ctx.ky;
    // Bản đồ chỉ bày chặng của một học kì, không trộn hai kì.
    const units = ctx.units = subject.units.filter(unit => lich.bai(unit.id).ky === ky);
    const nextId = lich.nenHoc(subject.id, progress.completed, ky).id;
    const next = units.find(unit => unit.id === nextId) || units[0];
    const allDone = units.every(unit => progress.completed.includes(unit.id));
    const current = units.find(unit => unit.id === chosen[subject.id]) || next;
    const pos = layout(units.length);
    const rank = rankOf(progress.stars);
    const isNew = !progress.sessions;
    const doneCount = units.filter(unit => progress.completed.includes(unit.id)).length;
    const totalQuestions = data.subjects.reduce((sum, s) => sum + s.units.reduce((n, u) => n + u.questions.length, 0), 0);
    const say = ctx.dailyDone ? "Bài hôm nay xong rồi. Mai gặp lại em nhé!" : isNew ? "Chào em! Mình là Nem. Chọn một chặng rồi cùng lên đường nhé."
      : allDone ? `Em đã qua hết các chặng ${subject.title} của kì này. Thử lấy đủ 3 sao mỗi chặng xem!`
      : `Chặng tiếp theo của mình là ${next.title}. Đi thôi!`;
    const art = (w, h, points, name) => `<svg class="gd-land ${name}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${scenery(subject.id, w, h, name === "is-tall")}<path class="gd-road-edge" d="${trail(points)}"/><path class="gd-road" d="${trail(points)}"/><path class="gd-road-dash" d="${trail(points)}"/></svg>`;
    const english = window.NemTiengAnh;
    // Lối tắt của môn Tiếng Anh, chỉ hiện khi đang xem bản đồ Tiếng Anh.
    const quick = subject.id !== "english" ? "" : `<div class="gd-quick">${[["open-dict", "Từ điển", FIND], ["open-stories", "Truyện song ngữ", BOOK], ["open-dich", "Luyện dịch", SWAP], ["open-tenses", "Các thì", CLOCK], ["open-verbs", "Động từ bất quy tắc", VERBS], ["open-mindmap", "Sơ đồ tư duy", '<circle cx="24" cy="24" r="7"/><path d="M18 20 10 12M30 20l8-8M18 28l-8 8M30 28l8 8"/>'], ["exam-filter", "Đề Tiếng Anh", NAV_ICONS["open-exams"]]].map(([action, name, art]) => `<button type="button" data-action="${action}" ${action === "open-mindmap" ? 'data-subject="english"' : action === "exam-filter" ? 'data-filter="english"' : ""}><svg viewBox="0 0 48 48" aria-hidden="true">${art}</svg>${name}</button>`).join("")}</div>`;
    const labs = window.NemThiNghiem;
    // Lối vào thí nghiệm ngay trên bản đồ Khoa học tự nhiên.
    const labQuick = subject.id === "science" && labs ? `<div class="gd-quick is-one"><button type="button" data-action="open-labs"><svg viewBox="0 0 48 48" aria-hidden="true">${FLASK}</svg>${labs.count} thí nghiệm vui làm ở nhà</button></div>` : "";
    const worlds = [
      ...(labs ? [["open-labs", "Thí nghiệm vui", `${labs.count} thí nghiệm khoa học an toàn làm ở nhà`, "w-tn", FLASK]] : []),
      ...(window.NemSoDo ? [["open-mindmap", "Sơ đồ tư duy", "Tóm tắt lý thuyết cả ba môn trong một hình", "w-map", MAP]] : []),
      ["open-dict", "Từ điển Anh Việt", `Khoảng ${english.wordCount.toLocaleString("vi-VN")} từ, có phát âm, không cần mạng`, "w-dict", FIND],
      ["open-stories", "Truyện song ngữ", `${english.storyCount} truyện Anh Việt, chạm vào từ là có nghĩa`, "w-story", BOOK],
      ["open-dich", "Luyện dịch Anh Việt", `${english.dichCount} câu dịch hai chiều và 12 đoạn văn`, "w-dich", SWAP],
      ["open-tenses", "Các thì và động từ", `13 thì, bảng ${english.verbCount} động từ bất quy tắc`, "w-tense", CLOCK],
      ["open-exams", "Đề kiểm tra", `${data.exams.length} bộ đề, có thi thử tính giờ`, "w-exam", NAV_ICONS["open-exams"]],
      ["open-fun", "Trò chơi và đố vui", `${4 + (window.NemTroChoi?.list.length || 0)} trò chơi, chuyện vui, mẹo giải nhanh`, "w-fun", NAV_ICONS["open-fun"]],
      ["open-periodic", "Bảng tuần hoàn", "Tra cứu 118 nguyên tố hóa học", "w-lab", NAV_ICONS["open-periodic"]],
      ...(data.proofLab ? [["open-proofs", "Luyện chứng minh", `${data.proofLab.count} bài tam giác bằng nhau`, "w-proof", ICONS["m-triangle"]]] : [])
    ];
    return `<div class="gd-home">
      <section class="gd-hero">
        <svg class="gd-sky" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="h-sun" cx="1080" cy="86" r="50"/><g class="h-cloud"><path transform="translate(150 -38)" d="M560 96a26 26 0 0 1 50-10 30 30 0 0 1 56 8 20 20 0 0 1-4 40H562a19 19 0 0 1-2-38z"/><path transform="translate(-20 60)" d="M930 172a20 20 0 0 1 38-8 24 24 0 0 1 44 6 16 16 0 0 1-3 32H932a15 15 0 0 1-2-30z"/></g><path class="h-far" d="M0 330Q160 220 330 290T680 250 980 270 1200 230V420H0z"/><path class="h-mid" d="M0 370Q220 300 460 350T900 320 1200 340V420H0z"/><path class="h-near" d="M520 420Q760 330 980 366T1200 384V420z"/></svg>
        <div class="gd-hero-copy"><h1>${isNew ? "Lên đường cùng Nem!" : "Hôm nay mình đi tiếp nhé!"}</h1>
          <div class="gd-hero-actions">${ctx.dailyDone ? "" : `<button type="button" class="primary-button gd-go" data-action="start-daily">${ctx.dailyOpen ? "Làm tiếp bài hôm nay" : "Bài hôm nay"}</button>`}<button type="button" class="${ctx.dailyDone ? "primary-button gd-go" : "outline-button"}" data-action="${isNew ? "open-lesson" : "start-unit"}" data-unit="${next.id}">${isNew ? `Học bài: ${esc(next.title)}` : allDone ? `Luyện lại ${esc(next.title)}` : `Đi tiếp: ${esc(next.title)}`}</button>${ctx.dailyDone ? `<button type="button" class="outline-button" data-action="open-nang-cao">Thử bài khó</button>` : ""}</div>
          <div class="gd-rank"><span class="gd-rank-badge">${rank.level}</span><div><p><strong>${rank.name}</strong><span>${rank.left ? `còn ${rank.left} sao nữa lên ${rank.next}` : "Em đã đạt bậc cao nhất"}</span></p><div class="gd-meter" role="progressbar" aria-label="Tiến độ lên bậc" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${rank.percent}"><span style="width:${rank.percent}%"></span></div></div></div>
        </div>
        <div class="gd-hero-nem"><p class="gd-bubble">${esc(say)}</p><img src="${MASCOT}" alt="Nem, bạn đồng hành"></div>
      </section>

      ${lich.theHtml({ ngayHoc: progress.ngayHoc, dangDo: ctx.dailyOpen, nut: `<button type="button" class="small-primary" data-action="start-daily">${ctx.dailyOpen ? "Làm tiếp" : "Bắt đầu"}</button>` })}

      ${window.PhieuLuu.theNha({ kho: progress.phieuLuu ||= {}, ngayHoc: progress.ngayHoc, nut: trang => `data-action="open-${trang}"`, rieng: window.Tram.theNha(progress.tram ||= {}, progress.stars, progress.ngayHoc, window.PhieuLuu.trumDaHa(progress.phieuLuu)) })}

      ${window.NangCao.theNha(progress.nangCao ||= {}, ten => `<button type="button" class="primary-button" data-action="open-nang-cao">${ten}</button>`)}

      <section class="gd-map-wrap theme-${subject.id}">
        <div class="gd-map-head"><h2>Bản đồ ${esc(subject.title)}</h2><p>Đã qua ${doneCount}/${units.length} chặng. Đạt từ 70% là qua chặng.</p>
          <div class="lh-ky" role="group" aria-label="Chọn học kì">${[1, 2].map(k => `<button type="button" data-action="select-ky" data-ky="${k}" aria-pressed="${k === ky}">${lich.tenKy(k)}${now.pha === "he" ? "" : k === now.ky ? " · đang học" : k > now.ky ? " · chưa học" : " · đã qua"}</button>`).join("")}</div>
          <div class="gd-switch" role="tablist" aria-label="Chọn môn học">${data.subjects.map(item => `<button type="button" role="tab" aria-selected="${item.id === subject.id}" class="for-${item.id}" data-action="select-subject" data-subject="${item.id}">${esc(item.title)}</button>`).join("")}</div></div>
        ${quick}${labQuick}<div class="gd-map" style="--wide:1000/${pos.wideH};--mid:1000/${Math.round(pos.wideH * 1.5)};--tall:360/${pos.tallH}">${art(1000, pos.wideH, pos.wide, "is-wide")}${art(360, pos.tallH, pos.tall, "is-tall")}${units.map((unit, i) => station(unit, i, pos, ctx, next.id, current.id)).join("")}</div>
        <div class="gd-panel" id="gdPanel" aria-live="polite">${panel(current, units.indexOf(current), units.length, ctx)}</div>
      </section>

      ${ctx.reviewHtml || ""}

      <section class="gd-worlds"><h2>Khám phá thêm</h2><div>${worlds.map(([action, title, text, cls, art]) => `<button type="button" class="gd-world ${cls}" data-action="${action}"><svg viewBox="0 0 48 48" aria-hidden="true">${art}</svg><strong>${title}</strong><span>${text}</span></button>`).join("")}</div></section>
      <p class="gd-source">${totalQuestions} câu hỏi bám theo SGK Toán 7, Khoa học tự nhiên 7 (Kết nối tri thức) và Tiếng Anh 7 (Global Success). Câu hỏi và hình minh họa được biên soạn riêng, cần giáo viên xác minh theo kế hoạch dạy học của trường.</p>
    </div>`;
  }

  /* ---------- Nem đồng hành khi làm bài ---------- */
  const CHEER = ["Chuẩn luôn!", "Em làm tốt lắm!", "Đúng rồi, đi tiếp nào!", "Xuất sắc!"];
  const COMFORT = ["Không sao, xem cách làm rồi mình nhớ lâu hơn.", "Gần được rồi. Đọc lời giải cùng Nem nhé.", "Sai một câu là học thêm được một điều."];
  // Ảnh Nem đang cười to nên không hợp lúc trả lời sai; thay bằng bóng đèn "cùng tìm ra cách làm".
  const BULB = '<svg class="gd-bulb" viewBox="0 0 160 190" aria-hidden="true"><g class="b-ray"><path d="M80 6v18M18 32l13 13M142 32l-13 13M4 92h18M138 92h18"/></g><path class="b-glass" d="M80 38a50 50 0 0 0-29 91c6 5 9 11 9 19h40c0-8 3-14 9-19a50 50 0 0 0-29-91z"/><path class="b-side" d="M80 38a50 50 0 0 1 29 91c-6 5-9 11-9 19H84c30-30 32-78-4-110z"/><path class="b-wire" d="M68 146V104l12 10 12-10v42"/><path class="b-base" d="M59 152h42v12H59zM64 168h32l-8 14H72z"/></svg>';
  function mate(run, answered, correct) {
    const streak = run.streak || 0;
    const mood = !answered ? "is-think" : correct ? "is-happy" : "is-care";
    const text = !answered ? (run.showHint ? "Đọc kĩ gợi ý, em sẽ tìm ra thôi." : run.index === 0 ? "Bắt đầu nào! Cứ bình tĩnh đọc đề." : run.index === run.items.length - 1 ? "Câu cuối rồi, cố lên!" : "Em nghĩ sao về câu này?")
      : correct ? (streak >= 3 ? `${streak} câu đúng liên tiếp!` : CHEER[run.index % CHEER.length]) : COMFORT[run.index % COMFORT.length];
    return `<aside class="gd-mate ${mood}"><p class="gd-bubble">${text}</p>${mood === "is-care" ? BULB : `<img src="${MASCOT}" alt="">`}<div class="gd-mate-score"><span><b>${run.score}</b> câu đúng</span><span class="${streak >= 3 ? "is-hot" : ""}"><b>${streak}</b> liên tiếp</span></div></aside>`;
  }
  function confetti(count = 46) {
    const colors = ["#ff6b4a", "#ffc933", "#2fa8e0", "#58b947", "#ff8fb1"];
    return `<div class="gd-confetti" aria-hidden="true">${Array.from({ length: count }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${colors[i % 5]};animation-delay:${(i % 12) * .09}s;--spin:${(i % 2 ? 1 : -1) * (300 + i * 14)}deg"></i>`).join("")}</div>`;
  }

  const BOOK = '<path d="M24 13Q16 7 5 9v28q11-2 19 4 8-6 19-4V9q-11-2-19 4zM24 13v28M11 17q4 0 7 2M11 25q4 0 7 2M37 17q-4 0-7 2"/>';
  const FIND = '<path d="M10 7h22q4 0 4 4v13M10 7q-4 0-4 4v26q0 4 4 4h13M6 35q0-3 4-3h12"/><circle cx="32" cy="33" r="7"/><path d="m37 38 6 6M14 25l5-11 5 11M16 21h6"/>';
  const SWAP = '<path d="M12 14h26l-7-7M36 34H10l7 7"/><path d="m18 28 6-9 6 9M20 25h8"/>';
  const CLOCK = '<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5M24 6v3M24 39v3M6 24h3M39 24h3"/>';
  const VERBS = '<rect x="6" y="8" width="36" height="32" rx="5"/><path d="M6 18h36M18 18v22M30 18v22M10 26h4M22 26h4M34 26h4M10 33h4M22 33h4M34 33h4"/>';
  const FLASK = '<path d="M9 7h14M11 7v27a5 5 0 0 0 10 0V7M11 21h10M27 13h14M29 13v21a5 5 0 0 0 10 0V13M29 27h10"/>';
  const MAP = '<circle cx="24" cy="24" r="7"/><path d="M18 20 10 12M30 20l8-8M18 28l-8 8M30 28l8 8"/><g class="i-fill"><circle cx="8" cy="10" r="4"/><circle cx="40" cy="10" r="4"/><circle cx="8" cy="38" r="4"/><circle cx="40" cy="38" r="4"/></g>';
  // Hình nét cho thẻ, tab và trò chơi; nhận tên có sẵn, đoạn vẽ SVG (bắt đầu bằng "<") hoặc một kí tự.
  const ARTS = {
    book: BOOK, flask: FLASK, bolt: ICONS["e-energy"],
    find: FIND,
    ask: '<circle cx="24" cy="24" r="18"/><path d="M18 19a6 6 0 1 1 9 5q-3 2-3 5M24 35v.1"/>',
    letters: '<rect x="5" y="14" width="18" height="20" rx="4"/><rect x="25" y="14" width="18" height="20" rx="4"/><path d="M10 29l4-10 4 10M11.500 26h5M30 29V19h4a2.500 2.500 0 0 1 0 5h-4 5a2.500 2.500 0 0 1 0 5z"/>',
    wave: '<path d="M6 20v8M14 13v22M22 6v36M30 13v22M38 18v12M44 22v4"/>',
    spiral: '<path d="M24 24q3-4 6 0t-4 8-13-3 1-17 19-3 9 21-5 13-22 2"/>',
    bulb: '<path d="M24 5a14 14 0 0 0-8 25q3 3 3 6h10q0-3 3-6a14 14 0 0 0-8-25zM19 41h10M24 36V25l-4-4M24 25l4-4"/>',
    knot: '<path d="M8 8h13v6a4 4 0 1 0 6 0V8h13v13h-6a4 4 0 1 0 0 6h6v13H27v-6a4 4 0 1 0-6 0v6H8V27h6a4 4 0 1 0 0-6H8z"/>'
  };
  function art(name) {
    const shape = ARTS[name] || NAV_ICONS[name] || ICONS[name] || (String(name).startsWith("<") ? name : "");
    return shape ? `<svg class="gd-icon" viewBox="0 0 48 48" aria-hidden="true">${shape}</svg>` : `<span class="gd-glyph" aria-hidden="true">${esc(name)}</span>`;
  }

  /* ---------- Cảnh mở đầu của các trang bên trong ----------
     Cùng bầu trời và đồi với trang chủ; mỗi nơi có màu đất riêng, trùng màu ô ở "Khám phá thêm". */
  const LANDS = {
    math: ["#a5dd7d", ""], science: ["#74d8e8", ""], english: ["#cbb6f3", ""],
    exams: ["#ffcf4a", NAV_ICONS["open-exams"]], mistakes: ["#ffbf8f", NAV_ICONS["open-mistakes"]], periodic: ["#74d8e8", NAV_ICONS["open-periodic"]],
    fun: ["#ff9f86", NAV_ICONS["open-fun"]], proofs: ["#a5dd7d", ICONS["m-triangle"]], labs: ["#f3b6e4", FLASK], mindmap: ["", MAP],
    dict: ["#ffb8d2", FIND], stories: ["#8fc7f0", BOOK], tenses: ["#9fdfbe", CLOCK], tense: ["#9fdfbe", CLOCK], verbs: ["#9fdfbe", VERBS], dich: ["#ffd48a", SWAP]
  };
  const HEADS = ".lesson-heading, .exams-hero, .fun-hero, .pf-hero, .mistakes-head, .sd-title, .tn-head, .ta-head";
  function dress(root) {
    const head = root.querySelector(HEADS);
    if (!head || head.classList.contains("gd-scene")) return;
    const { page, subject, unit } = document.body.dataset;
    const byTopic = page === "lesson" || page === "mindmap";
    const [land, shape] = [LANDS[page]?.[0] || LANDS[subject]?.[0] || LANDS.math[0], LANDS[page]?.[1]];
    const things = !byTopic ? "" : subject === "science" ? sail(800, 178, .62) + wave(560, 214) + wave(930, 222)
      : subject === "english" ? puff(560, 60, .55) + balloon(690, 112, .62) : tree(760, 160, .62) + tree(812, 172, .46) + peak(930, 158, .62);
    head.classList.add("gd-scene");
    head.style.setProperty("--land", land);
    head.insertAdjacentHTML("afterbegin", `<svg class="gs-land" viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="h-sun" cx="1112" cy="86" r="34"/><g class="h-cloud gs-deco"><path transform="translate(500 30) scale(.62)" d="M560 96a26 26 0 0 1 50-10 30 30 0 0 1 56 8 20 20 0 0 1-4 40H562a19 19 0 0 1-2-38z"/></g><path class="gs-far" d="M0 176Q170 96 380 150T760 128 1200 150V240H0z"/><path class="gs-mid" d="M0 206Q240 150 520 190T960 172 1200 186V240H0z"/><g class="gs-deco">${things}</g><path class="gs-near" d="M0 226Q300 204 640 224T1200 214V240H0z"/></svg><span class="gs-stone">${page === "lesson" && ICONS[unit] ? icon(unit) : `<svg class="gd-icon" viewBox="0 0 48 48" aria-hidden="true">${shape || MAP}</svg>`}</span>`);
  }
  const view = document.getElementById("appView");
  // Các mô-đun tự vẽ lại trang của mình, nên theo dõi khung chính thay vì gọi từ từng nơi.
  if (view) new MutationObserver(() => dress(view)).observe(view, { childList: true });

  document.addEventListener("click", event => {
    const button = event.target.closest('[data-ui="station"]');
    if (!button || !lastCtx) return;
    const units = lastCtx.units;
    const unit = units.find(item => item.id === button.dataset.unit);
    const box = document.getElementById("gdPanel");
    if (!unit || !box) return;
    chosen[lastCtx.subject.id] = unit.id;
    document.querySelectorAll(".gd-station").forEach(item => { item.classList.toggle("is-open", item === button); item.setAttribute("aria-pressed", String(item === button)); });
    box.innerHTML = panel(unit, units.indexOf(unit), units.length, lastCtx);
    const r = box.getBoundingClientRect();
    if (r.top > innerHeight - 160) box.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  document.querySelectorAll(".top-nav [data-action]").forEach(button => {
    const art = NAV_ICONS[button.dataset.action];
    if (art) button.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 48 48" aria-hidden="true">${art}</svg>`);
  });

  window.NemGiaoDien = { home, mate, confetti, icon, art };
})();
