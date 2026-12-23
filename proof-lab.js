// Góc luyện chứng minh hình học. Tự vẽ màn hình trong phần tử được app.js giao cho, không đụng tới state của app.
(() => {
  "use strict";
  const { problems, cases } = window.GRADE7.proofs;
  const STORAGE = "nem-kham-pha-7-proofs-v1";
  const LEVELS = { 1: "Khởi động", 2: "Vận dụng", 3: "Thử thách" };
  const MODES = { reason: "Chọn lý do", order: "Sắp xếp các bước", solution: "Xem lời giải" };
  const STARS = 2;

  let root = null;
  let host = {};
  let view = { page: "list", problem: null, mode: "reason", work: null };

  const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE) || "{}") || {}; } catch { return {}; } };
  const save = data => { try { localStorage.setItem(STORAGE, JSON.stringify(data)); } catch { /* Bộ nhớ có thể bị chặn. */ } };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rich = value => esc(value).replace(/\{([A-Za-z]{3})\}/g, '<span class="pf-hat" role="img" aria-label="góc $1">$1</span>');
  const shuffle = items => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
    return copy;
  };
  const reasonOf = step => step.kind === "conclude" ? `(${step.reason})` : step.reason ? `(${step.reason})` : "";
  const isDone = (id, mode) => Boolean(load()[id]?.[mode]);

  /* ---------- Hình vẽ ---------- */
  function angleGeometry(points, name, radius) {
    const [a, v, b] = [...name].map(key => points[key]);
    const from = Math.atan2(a[1] - v[1], a[0] - v[0]);
    let sweep = Math.atan2(b[1] - v[1], b[0] - v[0]) - from;
    while (sweep > Math.PI) sweep -= 2 * Math.PI;
    while (sweep < -Math.PI) sweep += 2 * Math.PI;
    const at = (angle, r = radius) => `${(v[0] + r * Math.cos(angle)).toFixed(1)} ${(v[1] + r * Math.sin(angle)).toFixed(1)}`;
    return { v, from, to: from + sweep, flag: sweep > 0 ? 1 : 0, at };
  }
  const arcPath = (points, name, r) => { const g = angleGeometry(points, name, r); return `M${g.at(g.from)} A${r} ${r} 0 0 ${g.flag} ${g.at(g.to)}`; };
  const sectorPath = (points, name, r) => { const g = angleGeometry(points, name, r); return `M${g.v[0]} ${g.v[1]} L${g.at(g.from)} A${r} ${r} 0 0 ${g.flag} ${g.at(g.to)}Z`; };
  function rightPath(points, name) {
    const g = angleGeometry(points, name, 13);
    return `M${g.at(g.from)} L${g.at((g.from + g.to) / 2, 13 * Math.SQRT2)} L${g.at(g.to)}`;
  }
  function tickPath(points, seg, count) {
    const [a, b] = [...seg].map(key => points[key]);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    let d = "";
    for (let i = 0; i < count; i += 1) {
      const off = (i - (count - 1) / 2) * 5;
      const x = (a[0] + b[0]) / 2 + u[0] * off, y = (a[1] + b[1]) / 2 + u[1] * off;
      d += `M${(x - u[1] * 6).toFixed(1)} ${(y + u[0] * 6).toFixed(1)}L${(x + u[1] * 6).toFixed(1)} ${(y - u[0] * 6).toFixed(1)}`;
    }
    return d;
  }
  const same = (x, y) => [...x].sort().join("") === [...y].sort().join("");

  function figure(problem, claims, active) {
    const P = problem.points;
    const line = ([a, b], cls) => `<line class="${cls}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`;
    const poly = (tri, cls) => `<polygon class="${cls}" points="${[...tri].map(k => P[k].join(",")).join(" ")}"/>`;
    const segs = [], angs = [], rights = new Set();
    claims.filter(Boolean).forEach(claim => {
      if (claim.seg && !same(claim.seg[0], claim.seg[1]) && !segs.some(s => same(s[0], claim.seg[0]) || same(s[0], claim.seg[1]))) segs.push(claim.seg);
      if (claim.right) claim.right.forEach(name => rights.add(name));
      else if (claim.ang && !angs.some(s => s[0][1] === claim.ang[0][1] && s[1][1] === claim.ang[1][1] && (s[0][1] !== s[1][1] || s[0] === claim.ang[0]))) angs.push(claim.ang);
    });
    const marks = segs.map((pair, i) => pair.map(seg => `<path class="pf-tick" d="${tickPath(P, seg, i + 1)}"/>`).join("")).join("")
      + angs.map((pair, i) => pair.map(name => Array.from({ length: i + 1 }, (_, k) => `<path class="pf-arc" d="${arcPath(P, name, 21 + k * 4)}"/>`).join("")).join("")).join("")
      + [...rights].map(name => `<path class="pf-arc" d="${rightPath(P, name)}"/>`).join("");
    const glow = active ? [
      ...(active.seg || []).map(seg => line([...seg], "pf-glow-line")),
      ...(active.ang || active.right || []).map(name => `<path class="pf-glow-angle" d="${sectorPath(P, name, 30)}"/>`)
    ].join("") : "";
    const dots = Object.entries(problem.labels).map(([k, off]) => `<circle class="pf-dot" cx="${P[k][0]}" cy="${P[k][1]}" r="3.2"/><text x="${P[k][0] + off[0]}" y="${P[k][1] + off[1]}">${k}</text>`).join("");
    const names = (problem.names || []).map(([t, x, y]) => `<text class="pf-line-name" x="${x}" y="${y}">${t}</text>`).join("");
    return `<svg class="pf-figure" viewBox="0 0 360 270" role="img" aria-label="Hình vẽ bài ${esc(problem.title)}">${poly(problem.tri[0], "pf-tri-one")}${poly(problem.tri[1], "pf-tri-two")}${(problem.thin || []).map(s => line(s, "pf-thin")).join("")}${glow}${problem.lines.map(s => line([...s], "pf-line")).join("")}${marks}${dots}${names}</svg>`;
  }

  /* ---------- Bắt đầu một lượt ---------- */
  function start(problem, mode) {
    view = { page: "problem", problem, mode, work: null };
    if (mode === "reason") {
      const queue = problem.steps.filter(step => step.kind !== "xet");
      view.work = { queue, index: 0, options: queue.map(step => shuffle([step.reason, ...step.wrong])), tried: [], hint: false, solved: false, clean: 0, done: false };
    } else if (mode === "order") {
      let pool = shuffle(problem.steps);
      while (firstMisplaced(problem, pool) < 0) pool = shuffle(problem.steps);
      view.work = { pool, answer: [], message: "", bad: -1, checks: 0, hint: "", done: false };
    }
  }
  // Mỗi bước chỉ cần đứng sau những bước mà nó dựa vào, nên ba yếu tố bằng nhau có thể đổi chỗ cho nhau.
  function firstMisplaced(problem, list) {
    const seen = new Set();
    for (let i = 0; i < list.length; i += 1) {
      if (list[i].needs.some(id => !seen.has(id))) return i;
      seen.add(list[i].id);
    }
    return -1;
  }
  function finish(mode) {
    const data = load();
    const first = !data[view.problem.id]?.[mode];
    data[view.problem.id] = { ...data[view.problem.id], [mode]: true };
    save(data);
    view.work.earned = first ? STARS : 0;
    if (first) host.addStars?.(STARS);
    host.playTone?.("complete");
  }

  /* ---------- Màn hình ---------- */
  function listTemplate() {
    const total = problems.length * 2;
    const done = problems.reduce((sum, p) => sum + isDone(p.id, "reason") + isDone(p.id, "order"), 0);
    const cards = problems.map((p, i) => {
      const chip = mode => `<span class="pf-chip ${isDone(p.id, mode) ? "is-done" : ""}">${isDone(p.id, mode) ? "✓ " : ""}${MODES[mode]}</span>`;
      return `<article class="pf-card"><div class="pf-card-art">${figure(p, p.marks)}</div><div class="pf-card-body"><p class="eyebrow">BÀI ${i + 1} · ${LEVELS[p.level].toUpperCase()}</p><h2>${esc(p.title)}</h2><div class="pf-chips">${chip("reason")}${chip("order")}</div><button type="button" class="small-primary" data-pf="open" data-id="${p.id}">Luyện bài này <span>→</span></button></div></article>`;
    }).join("");
    return `<div class="view-back"><button type="button" class="back-button" data-pf="home">← Quay lại hành trình</button><span>${done}/${total} lượt đã hoàn thành</span></div>
      <header class="pf-hero"><p class="eyebrow">TOÁN 7 · TAM GIÁC BẰNG NHAU</p><h1>Luyện chứng minh hình học</h1><p>Mỗi bài có hai cách luyện: chọn lý do cho từng bước, hoặc tự sắp xếp các bước thành một bài chứng minh hoàn chỉnh.</p></header>
      <div class="pf-grid">${cards}</div>
      <details class="pf-cases"><summary>Bảy trường hợp bằng nhau cần nhớ</summary><div><section><h3>Tam giác thường</h3><ul><li><b>${cases.ccc.name} (c.c.c):</b> ba cặp cạnh bằng nhau.</li><li><b>${cases.cgc.name} (c.g.c):</b> hai cặp cạnh và góc xen giữa bằng nhau.</li><li><b>${cases.gcg.name} (g.c.g):</b> một cặp cạnh và hai góc kề cạnh ấy bằng nhau.</li></ul></section><section><h3>Tam giác vuông</h3><ul><li><b>${cases.haicgv.name}:</b> hai cặp cạnh góc vuông bằng nhau.</li><li><b>${cases.cgvgn.name}:</b> một cạnh góc vuông và góc nhọn kề cạnh ấy.</li><li><b>${cases.chgn.name}:</b> cạnh huyền và một góc nhọn.</li><li><b>${cases.chcgv.name}:</b> cạnh huyền và một cạnh góc vuông.</li></ul></section></div></details>`;
  }

  const proofLine = (step, extra = "") => `<li class="pf-line-item kind-${step.kind} ${extra}"><span>${rich(step.text)}</span>${step.reason ? `<em>${rich(reasonOf(step))}</em>` : ""}</li>`;

  function reasonTemplate() {
    const { problem, work } = view;
    const current = work.queue[work.index];
    const position = problem.steps.indexOf(current);
    const shown = problem.steps.slice(0, work.done ? problem.steps.length : position + (work.solved ? 1 : 0));
    const written = `<ol class="pf-proof">${shown.map(step => proofLine(step)).join("")}</ol>`;
    if (work.done) return `${written}${doneTemplate(`Em chọn đúng ngay lần đầu ${work.clean}/${work.queue.length} bước.`)}`;
    const options = work.options[work.index].map((option, i) => {
      const wrong = work.tried.includes(option), right = work.solved && option === current.reason;
      return `<button type="button" class="pf-option ${wrong ? "is-wrong" : ""} ${right ? "is-right" : ""}" data-pf="pick" data-index="${i}" ${wrong || work.solved ? "disabled" : ""}><span aria-hidden="true">${right ? "✓" : wrong ? "×" : "ABCD"[i]}</span><b>${rich(option)}</b></button>`;
    }).join("");
    const question = current.kind === "conclude" ? "Hai tam giác bằng nhau theo trường hợp nào?" : "Vì sao có điều này?";
    const feedback = work.solved ? `<div class="pf-feedback good"><strong>Đúng rồi!</strong> ${rich(current.explain)}</div>`
      : work.tried.length ? `<div class="pf-feedback retry"><strong>Chưa đúng, em thử lại nhé.</strong> ${rich(current.hint)}</div>`
      : work.hint ? `<div class="pf-feedback hint"><strong>Gợi ý:</strong> ${rich(current.hint)}</div>` : "";
    return `${shown.length ? written : ""}
      <div class="pf-current"><p class="eyebrow">BƯỚC ${work.index + 1}/${work.queue.length}</p>${work.solved ? "" : `<p class="pf-statement">${rich(current.text)}</p>`}<p class="pf-question">${work.solved ? "Lý do của bước này:" : question}</p><div class="pf-options">${options}</div><div aria-live="polite">${feedback}</div>
      <div class="pf-actions">${work.solved ? `<button type="button" class="primary-button" data-pf="next">${work.index === work.queue.length - 1 ? "Hoàn thành" : "Bước tiếp theo"} <span>→</span></button>` : !work.hint && !work.tried.length ? `<button type="button" class="outline-button" data-pf="hint">Gợi ý</button>` : ""}</div></div>`;
  }

  function orderTemplate() {
    const { problem, work } = view;
    if (work.done) return `<ol class="pf-proof">${work.answer.map(step => proofLine(step)).join("")}</ol>${doneTemplate(work.checks === 1 ? "Em xếp đúng ngay lần kiểm tra đầu tiên." : `Em xếp đúng sau ${work.checks} lần kiểm tra.`)}`;
    const item = (step, i, action, bad) => `<button type="button" class="pf-block ${bad ? "is-wrong" : ""}" data-pf="${action}" data-index="${i}"><span class="pf-block-mark" aria-hidden="true">${action === "take" ? "+" : i + 1}</span><span class="pf-block-text">${rich(step.text)}${step.reason ? ` <em>${rich(reasonOf(step))}</em>` : ""}</span>${action === "drop" ? `<span class="pf-block-remove" aria-label="Bỏ ra">×</span>` : ""}</button>`;
    return `<p class="pf-guide">Chạm vào từng bước theo đúng thứ tự em sẽ viết trong bài. Chạm vào bước đã xếp để bỏ ra.</p>
      <div class="pf-answer"><p class="eyebrow">BÀI CHỨNG MINH CỦA EM</p>${work.answer.length ? work.answer.map((s, i) => item(s, i, "drop", i === work.bad)).join("") : `<p class="pf-empty">Chưa có bước nào. Hãy chọn bước đầu tiên.</p>`}</div>
      ${work.pool.length ? `<div class="pf-pool"><p class="eyebrow">CÁC BƯỚC ĐANG BỊ XÁO TRỘN</p>${work.pool.map((s, i) => item(s, i, "take", false)).join("")}</div>` : ""}
      <div aria-live="polite">${work.message ? `<div class="pf-feedback retry">${rich(work.message)}</div>` : work.hint ? `<div class="pf-feedback hint"><strong>Gợi ý:</strong> ${rich(work.hint)}</div>` : ""}</div>
      <div class="pf-actions"><button type="button" class="primary-button" data-pf="check" ${work.pool.length ? "disabled" : ""}>Kiểm tra</button><button type="button" class="outline-button" data-pf="order-hint">Gợi ý</button>${work.answer.length ? `<button type="button" class="outline-button" data-pf="reset">Xếp lại</button>` : ""}</div>`;
  }

  function doneTemplate(line) {
    const { problem, mode, work } = view;
    const index = problems.indexOf(problem);
    const other = mode === "reason" ? "order" : "reason";
    const next = problems[index + 1];
    return `<div class="pf-done"><h2>Hoàn thành bài chứng minh!</h2><p>${line}${work.earned ? ` Em nhận ${work.earned} sao.` : ""}</p><p><strong>Nem nhắc:</strong> ${rich(problem.tip)}</p><div class="pf-actions">${isDone(problem.id, other) ? "" : `<button type="button" class="primary-button" data-pf="mode" data-mode="${other}">${MODES[other]} <span>→</span></button>`}${next ? `<button type="button" class="${isDone(problem.id, other) ? "primary-button" : "outline-button"}" data-pf="open" data-id="${next.id}">Bài tiếp theo <span>→</span></button>` : ""}<button type="button" class="outline-button" data-pf="list">Danh sách bài</button></div></div>`;
  }

  function solutionTemplate() {
    const { problem } = view;
    return `<ol class="pf-proof">${problem.steps.map(step => proofLine(step)).join("")}</ol><div class="pf-explain"><h2>Vì sao từng bước đúng?</h2>${problem.steps.filter(s => s.explain).map(s => `<p><b>${rich(s.text)}</b><br>${rich(s.explain)}</p>`).join("")}</div><div class="pf-feedback hint"><strong>Nem nhắc:</strong> ${rich(problem.tip)}</div>`;
  }

  function problemTemplate() {
    const { problem, mode, work } = view;
    let active = null, claims = [...problem.marks];
    if (mode === "reason") {
      const current = work.queue[work.index];
      if (!work.done) active = current.claim;
      work.queue.slice(0, work.done ? work.queue.length : work.index + (work.solved ? 1 : 0)).forEach(step => { if (step.kind !== "corollary") claims.push(step.mark); });
    } else if (mode === "solution") problem.steps.forEach(step => { if (step.kind !== "corollary") claims.push(step.mark); });
    const body = mode === "reason" ? reasonTemplate() : mode === "order" ? orderTemplate() : solutionTemplate();
    const list = items => items.map(item => `<li>${rich(item)}</li>`).join("");
    return `<div class="view-back"><button type="button" class="back-button" data-pf="list">← Danh sách bài</button><span>Bài ${problems.indexOf(problem) + 1}/${problems.length} · ${LEVELS[problem.level]}</span></div>
      <div class="pf-layout"><aside class="pf-side"><h1>${esc(problem.title)}</h1><p class="pf-task">${rich(problem.task)}</p>${figure(problem, claims, active)}
        <p class="pf-legend"><span class="one"></span>Δ${problem.tri[0]} <span class="two"></span>Δ${problem.tri[1]}</p>
        <table class="pf-gtkl"><tbody><tr><th scope="row"><abbr title="Giả thiết">GT</abbr></th><td><ul>${list(problem.given)}</ul></td></tr><tr><th scope="row"><abbr title="Kết luận">KL</abbr></th><td><ul>${list(problem.prove)}</ul></td></tr></tbody></table></aside>
      <section class="pf-work"><div class="pf-modes" role="group" aria-label="Cách luyện">${Object.entries(MODES).map(([key, label]) => `<button type="button" class="${key === mode ? "selected" : ""}" aria-pressed="${key === mode}" data-pf="mode" data-mode="${key}">${label}</button>`).join("")}</div>${body}</section></div>`;
  }

  function draw(focus) {
    root.innerHTML = view.page === "list" ? listTemplate() : problemTemplate();
    if (focus) root.querySelector(focus)?.focus({ preventScroll: true });
  }

  function misplacedMessage(list, index) {
    const step = list[index];
    const before = new Set(list.slice(0, index).map(s => s.id));
    const missing = view.problem.steps.find(s => step.needs.includes(s.id) && !before.has(s.id));
    return `Bước ${index + 1} đang đứng quá sớm. Nó cần có “${missing.text.replace(/:$/, "")}” ở phía trước.`;
  }

  const actions = {
    home: () => host.goHome?.(),
    list: () => { view = { page: "list" }; draw(); scrollTo(0, 0); },
    open: button => { start(problems.find(p => p.id === button.dataset.id), "reason"); draw(); scrollTo(0, 0); },
    mode: button => { start(view.problem, button.dataset.mode); draw(`[data-mode="${button.dataset.mode}"]`); },
    pick: button => {
      const { work } = view, current = work.queue[work.index], choice = work.options[work.index][Number(button.dataset.index)];
      if (work.solved || work.tried.includes(choice)) return;
      if (choice === current.reason) { work.solved = true; if (!work.tried.length) work.clean += 1; host.playTone?.(true); draw('[data-pf="next"]'); }
      else { work.tried.push(choice); host.playTone?.(false); draw(".pf-option:not(:disabled)"); }
    },
    hint: () => { view.work.hint = true; draw(".pf-option"); },
    next: () => {
      const { work } = view;
      if (work.index === work.queue.length - 1) { work.done = true; finish("reason"); draw(".pf-done button"); return; }
      Object.assign(work, { index: work.index + 1, tried: [], hint: false, solved: false });
      draw(".pf-option");
    },
    take: button => { const { work } = view; work.answer.push(...work.pool.splice(Number(button.dataset.index), 1)); Object.assign(work, { message: "", hint: "", bad: -1 }); draw(work.pool.length ? '[data-pf="take"]' : '[data-pf="check"]'); },
    drop: button => { const { work } = view; work.pool.push(...work.answer.splice(Number(button.dataset.index), 1)); Object.assign(work, { message: "", hint: "", bad: -1 }); draw('[data-pf="take"]'); },
    reset: () => { const { work } = view; Object.assign(work, { pool: shuffle([...work.pool, ...work.answer]), answer: [], message: "", hint: "", bad: -1 }); draw('[data-pf="take"]'); },
    "order-hint": () => {
      const { work, problem } = view, bad = firstMisplaced(problem, work.answer);
      if (bad >= 0) { work.bad = bad; work.hint = misplacedMessage(work.answer, bad); }
      else {
        const next = problem.steps.find(step => !work.answer.includes(step));
        work.hint = next ? `Các bước đã xếp đều ổn. Bước tiếp theo có thể là “${next.text.replace(/:$/, "")}”.` : "Em đã xếp đủ các bước, hãy bấm Kiểm tra.";
      }
      work.message = ""; draw('[data-pf="order-hint"]');
    },
    check: () => {
      const { work, problem } = view;
      if (work.pool.length) return;
      work.checks += 1;
      work.bad = firstMisplaced(problem, work.answer);
      if (work.bad < 0) { work.done = true; finish("order"); draw(".pf-done button"); }
      else { work.message = misplacedMessage(work.answer, work.bad); work.hint = ""; host.playTone?.(false); draw('[data-pf="check"]'); }
    }
  };

  // app.js gọi mount(phần tử, { goHome, playTone, addStars }) mỗi khi mở trang này.
  function mount(container, callbacks = {}) {
    host = callbacks;
    view = { page: "list" };
    root = document.createElement("section");
    root.className = "pf-view";
    root.addEventListener("click", event => {
      const button = event.target.closest("[data-pf]");
      if (button && !button.disabled) actions[button.dataset.pf]?.(button);
    });
    container.replaceChildren(root);
    draw();
  }
  window.GRADE7.proofLab = { mount, count: problems.length };
})();
