(() => {
  "use strict";
  const data = window.GRADE7;
  const appView = document.getElementById("appView");
  const STORAGE = "nem-kham-pha-7-progress-v1";
  const MASCOT_SRC = "./assets/nem-chibi.png";
  const VOICE_CORRECT_SRC = "./assets/chinh-xac.mp3";
  const VOICE_WRONG_SRC = "./assets/chua-dung-roi.mp3";
  const blankProgress = () => ({ stars: 0, best: {}, completed: [], sessions: 0, sound: true, lastDay: "", examAttempts: {} });
  let progress = loadProgress();
  let state = {
    page: "home",
    subjectId: "math",
    unitId: "",
    slide: 0,
    run: null,
    examFilter: "all",
    periodicQuery: "",
    periodicFamily: "all",
    periodicCoreOnly: false,
    selectedElementZ: 1,
    funTab: "games",
    funGame: "math-sprint",
    funSubject: "all",
    revealedRiddles: {},
    kaprekarInput: "2026",
    mathSprint: null,
    chemMatch: null,
    soundLab: { medium: "air", time: 1.2, mode: "explore", challenge: null, feedback: null }
  };
  let installPrompt = null;
  let installed = false;
  let pendingLeaveAction = null;

  const FAMILY_META = {
    all: { label: "Tất cả", group: "Tất cả" },
    nonmetal: { label: "Phi kim", group: "Phi kim" },
    noble: { label: "Khí hiếm", group: "Khí hiếm" },
    alkali: { label: "Kim loại kiềm", group: "Kim loại" },
    alkaline: { label: "Kim loại kiềm thổ", group: "Kim loại" },
    metalloid: { label: "Á kim", group: "Á kim" },
    halogen: { label: "Halogen", group: "Phi kim" },
    metal: { label: "Kim loại khác", group: "Kim loại" },
    transition: { label: "KL chuyển tiếp", group: "Kim loại" },
    lanthanoid: { label: "Lanthanoid", group: "Kim loại" },
    actinoid: { label: "Actinoid", group: "Kim loại" }
  };

  const UNICODE_FRACS = { "½": ["1", "2"], "⅓": ["1", "3"], "⅔": ["2", "3"], "¼": ["1", "4"], "¾": ["3", "4"], "⅕": ["1", "5"], "⅖": ["2", "5"], "⅗": ["3", "5"], "⅘": ["4", "5"], "⅙": ["1", "6"], "⅚": ["5", "6"], "⅛": ["1", "8"], "⅜": ["3", "8"], "⅝": ["5", "8"], "⅞": ["7", "8"] };

  function loadProgress() {
    try { return { ...blankProgress(), ...JSON.parse(localStorage.getItem(STORAGE) || "{}") }; }
    catch { return blankProgress(); }
  }
  function saveProgress() {
    try { localStorage.setItem(STORAGE, JSON.stringify(progress)); } catch { /* Thiết bị có thể chặn bộ nhớ cục bộ. */ }
  }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function renderSqrtHtml(inner) {
    return `<span class="math-sqrt"><svg class="sqrt-hook" viewBox="0 0 14 22" preserveAspectRatio="none" aria-hidden="true"><path d="M1 12.8 L4.2 11.2 L7.2 20 L12.6 1.6 L14 1.6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" stroke-linejoin="miter"/></svg><span class="sqrt-body">${inner}</span></span>`;
  }
  function renderFracHtml(sign, num, den) {
    const signHtml = sign ? `<span class="frac-sign">${sign === "-" ? "−" : sign}</span>` : "";
    return `${signHtml}<span class="math-frac"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
  }

  function formatMathHtml(value) {
    let s = escapeHtml(value);
    // 1. Replace Unicode fractions like ¾, ⅔
    s = s.replace(/([−-])?([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])/g, (_, sign, ch) => {
      const pair = UNICODE_FRACS[ch];
      return pair ? renderFracHtml(sign || "", pair[0], pair[1]) : (sign || "") + ch;
    });
    // 2. Replace √(expr) including fractions inside sqrt like √(9/16)
    s = s.replace(/√\(([^()]+)\)/g, (_, inner) => {
      const formattedInner = inner.replace(/(^|[^A-Za-z0-9_])([−-])?(\d+(?:[.,]\d+)?|[a-zA-Z][²³ⁿ]?)\/(\d+(?:[.,]\d+)?|[a-zA-Z][²³ⁿ]?)(?![A-Za-z0-9_/])/g,
        (m, pre, sign, n, d) => `${pre}${renderFracHtml(sign || "", n, d)}`);
      return renderSqrtHtml(formattedInner);
    });
    // 3. Replace √number or √x like √81, √2, √1,44
    s = s.replace(/√(\d+(?:[.,]\d+)?|[a-zA-Z])/g, (_, inner) => renderSqrtHtml(inner));
    // 4. Replace parenthesized fractions like (a+b)/2 or (v × t)/2
    s = s.replace(/\(([^()]{1,22})\)\/(\d+|[a-zA-Z]|\([^()]{1,12}\))/g, (_, num, den) => renderFracHtml("", num, den.replace(/^\(|\)$/g, "")));
    // 5. Replace numeric fractions like -3/4, 2/3, 1/15, 3/-4 (avoiding HTML tags, units, or dates like 24/24)
    s = s.replace(/(^|[\s(=:;,×·+−–-])([−-])?(\d+)\/([−-])?(\d+)(?=$|[\s).,;:!?%°º×·+−–-])/g, (match, pre, s1, num, s2, den) => {
      if (num === "24" && den === "24") return match;
      const neg = Boolean(s1) !== Boolean(s2);
      return `${pre}${renderFracHtml(neg ? "−" : "", num, den)}`;
    });
    // 6. Replace short algebraic fractions like a/b, x/3, y/5, x/y (avoiding km/h, m/s, cm/s, g/cm, d/s, p/s)
    s = s.replace(/(^|[\s(=:;,])([a-z])\/(\d+|[a-z])(?=$|[\s).,;:!?])/g, (match, pre, num, den) => {
      if ((num === "m" && den === "s") || (num === "l" && den === "s")) return match;
      return `${pre}${renderFracHtml("", num, den)}`;
    });
    return s;
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function selectedSubject() { return data.subjects.find(subject => subject.id === state.subjectId) || data.subjects[0]; }
  function selectedUnit() { return selectedSubject().units.find(unit => unit.id === state.unitId); }
  function questionCount(subject) { return subject.units.reduce((sum, unit) => sum + unit.questions.length, 0); }
  function allBank() {
    return data.subjects.flatMap(subject =>
      subject.units.flatMap(unit =>
        unit.questions.map((question, index) => ({
          ...question,
          id: `${unit.id}-${index}`,
          unitId: unit.id,
          unitTitle: unit.title,
          subjectId: subject.id,
          subjectTitle: subject.title
        }))
      )
    );
  }
  function percent(score, total) { return total ? Math.round(score / total * 100) : 0; }
  function isInActiveQuiz() { return Boolean(state.run && (state.page === "quiz" || state.page === "exam")); }

  function requestLeaveIfNeeded(actionFn) {
    if (!isInActiveQuiz()) { actionFn(); return; }
    const dialog = document.getElementById("confirmDialog");
    if (dialog && typeof dialog.showModal === "function") {
      pendingLeaveAction = actionFn;
      dialog.showModal();
    } else {
      actionFn();
    }
  }

  function setHeader() {
    document.getElementById("starCount").textContent = String(progress.stars);
    document.getElementById("soundIcon").textContent = progress.sound ? "♫" : "♪";
    document.getElementById("soundLabel").textContent = progress.sound ? "Âm thanh" : "Đã tắt";
    document.getElementById("soundToggle").setAttribute("aria-label", progress.sound ? "Tắt âm thanh" : "Bật âm thanh");
    document.getElementById("installButton").hidden = installed;
    document.querySelectorAll(".nav-link").forEach(button => {
      const act = button.dataset.action;
      const active =
        (state.page === "home" && act === "home") ||
        ((state.page === "exams" || (state.page === "result" && state.run?.mode === "exam")) && act === "open-exams") ||
        (state.page === "periodic" && act === "open-periodic") ||
        (state.page === "fun" && act === "open-fun");
      button.classList.toggle("active", active);
    });
  }

  function render() {
    setHeader();
    if (state.page === "home") appView.innerHTML = homeTemplate();
    else if (state.page === "lesson") appView.innerHTML = lessonTemplate();
    else if (state.page === "quiz" || state.page === "exam") appView.innerHTML = quizTemplate();
    else if (state.page === "exams") appView.innerHTML = examsTemplate();
    else if (state.page === "periodic") appView.innerHTML = periodicTemplate();
    else if (state.page === "fun") appView.innerHTML = funTemplate();
    else if (state.page === "result") appView.innerHTML = resultTemplate();
    appView.focus({ preventScroll: true });
  }

  function homeTemplate() {
    const subject = selectedSubject();
    const unitDone = progress.completed.length;
    const totalUnits = data.subjects.reduce((sum, item) => sum + item.units.length, 0);
    const totalQuestions = data.subjects.reduce((sum, item) => sum + questionCount(item), 0);
    const bestScores = Object.values(progress.best);
    const bestPercent = bestScores.length ? Math.max(...bestScores.map(item => item.percent || 0)) : 0;
    const allModules = subject.units.map((unit, index) => {
      const best = progress.best[unit.id];
      const isDone = progress.completed.includes(unit.id);
      const badge = best
        ? `<span class="${isDone ? "best-tag done-tag" : "best-tag"}">${isDone ? "✓ Đạt" : "Tốt nhất"} ${best.percent}%</span>`
        : `<span class="unit-order">Bài ${index + 1}/${subject.units.length}</span>`;
      return `
      <article class="unit-card ${subject.id === "science" ? "science-card" : "math-card"}">
        <div class="unit-card-top"><span class="unit-icon">${escapeHtml(unit.icon)}</span><span class="chapter-tag">${escapeHtml(unit.chapter)}</span></div>
        <h3>${escapeHtml(unit.title)}</h3><p>${formatMathHtml(unit.goal)}</p>
        <div class="unit-meta"><span class="q-pill">${unit.questions.length} câu · 4 dạng</span>${badge}</div>
        <div class="unit-actions"><button type="button" class="outline-button" data-action="open-lesson" data-unit="${unit.id}">Xem bài học</button><button type="button" class="small-primary" data-action="start-unit" data-unit="${unit.id}">Luyện tập <span>→</span></button></div>
      </article>`;
    }).join("");
    return `
      <section class="hero-panel">
        <div class="hero-copy"><p class="eyebrow">CHÀO MỪNG ĐẾN GÓC HỌC CỦA NEM</p><h1>Mỗi câu hỏi mở ra<br><em>một điều thú vị.</em></h1><p class="hero-lede">Học bằng hình minh họa sống động, khám phá bảng tuần hoàn, giải đố vui thực tế và luyện ${totalQuestions} bài tập bám sát lớp 7.</p>
          <div class="hero-actions"><button class="primary-button" type="button" data-action="start-daily">Bắt đầu 10 phút học <span>→</span></button><button class="secondary-pill" type="button" data-action="open-exams">Ngân hàng 15 bộ đề</button></div>
          <div class="hero-note"><span class="pulse-dot"></span> ${totalQuestions} câu hỏi · 15 bộ đề · 118 nguyên tố · Góc Mẹo & Đố vui.</div>
        </div>
        <div class="hero-art"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><span class="floating-chip chip-a">${formatMathHtml("√81 = 9")}</span><span class="floating-chip chip-b">H₂O</span><span class="floating-chip chip-c">${formatMathHtml("3/5")}</span><img src="${MASCOT_SRC}" alt="Nem, nhân vật chibi đồng hành học tập" /></div>
        <div class="stats-rail"><div><strong>${progress.stars}</strong><span>sao tích lũy</span></div><div><strong>${unitDone}<small>/${totalUnits}</small></strong><span>chủ đề hoàn thành (≥70%)</span></div><div><strong>${bestPercent}<small>%</small></strong><span>điểm cao nhất</span></div></div>
      </section>

      <section class="feature-spotlight">
        <button type="button" class="spotlight-card spot-periodic" data-action="open-periodic">
          <div class="spot-icon">⚛</div>
          <div class="spot-copy"><span class="spot-eyebrow">TRA CỨU KHTN 7</span><h3>Bảng tuần hoàn 118 nguyên tố</h3><p>Tìm nhanh theo tên, kí hiệu, lọc nhóm và chế độ 20 nguyên tố trọng tâm lớp 7.</p></div>
          <span class="spot-arrow">→</span>
        </button>
        <button type="button" class="spotlight-card spot-fun" data-action="open-fun">
          <div class="spot-icon">★</div>
          <div class="spot-copy"><span class="spot-eyebrow">TƯ DUY & LIÊN HỆ ĐỜI SỐNG</span><h3>Mẹo & trò chơi nhỏ gắn với kiến thức nền</h3><p>Chuyện vui 2 môn, mẹo giải nhanh, bài đố vui, tình huống thực tế và góc gỡ rối kiến thức khó.</p></div>
          <span class="spot-arrow">→</span>
        </button>
      </section>

      <section class="dashboard-row">
        <div class="section-title"><div><p class="eyebrow">CHỌN HÀNH TRÌNH THEO MÔN</p><h2>Hôm nay mình học gì?</h2></div><span class="section-aside">${questionCount(subject)} câu hỏi đang chờ em</span></div>
        <div class="subject-switch" role="tablist" aria-label="Chọn môn học">${data.subjects.map(item => `<button type="button" role="tab" aria-selected="${item.id === state.subjectId}" class="subject-tab ${item.id === state.subjectId ? "selected" : ""} ${item.theme}" data-action="select-subject" data-subject="${item.id}"><span class="tab-symbol">${item.icon}</span><span><strong>${item.title}</strong><small>${item.subtitle} · ${questionCount(item)} câu</small></span><span class="tab-arrow">↗</span></button>`).join("")}</div>
        <div class="unit-band ${subject.id === "science" ? "band-science" : "band-math"}">
          <div class="unit-heading"><div><span class="eyebrow">${subject.id === "math" ? "TOÁN 7 · TỪ SỐ HỮU TỈ ĐẾN HÌNH KHỐI" : "KHOA HỌC TỰ NHIÊN 7 · TỪ NGUYÊN TỬ ĐẾN SINH VẬT"}</span><h2>${subject.title}</h2></div><button type="button" class="text-button" data-action="open-exams">Mở ngân hàng đề <span>→</span></button></div>
          <div class="unit-grid">${allModules}</div>
        </div>
      </section>
      <section class="exam-strip"><div class="exam-strip-mark">✎</div><div><p class="eyebrow">ÔN TẬP CÓ CHỌN LỌC</p><h2>Đề ngắn, đề theo môn và thử thách liên môn</h2><p>Đề tự trộn từ ${totalQuestions} câu hỏi. Mỗi lượt đổi thứ tự câu và tập trung nhiều chủ đề khác nhau.</p></div><button type="button" class="primary-button" data-action="open-exams">Chọn đề <span>→</span></button></section>
      <section class="source-footnote"><span>✦</span><p>Khung chủ đề bám theo SGK Toán 7 và Khoa học tự nhiên 7 bộ Kết nối tri thức. Câu hỏi và hình minh họa được biên soạn riêng; cần giáo viên xác minh nội dung theo kế hoạch dạy học của trường.</p></section>`;
  }

  function lessonTemplate() {
    const unit = selectedUnit();
    if (!unit) { state.page = "home"; return homeTemplate(); }
    const slide = unit.slides[state.slide];
    const theory = unit.theory || { intro: "", concepts: [], example: { task: "", steps: [], answer: "" }, tips: [], trap: "" };
    const steps = unit.slides.map((item, i) => `<button type="button" class="slide-step ${i === state.slide ? "active" : ""} ${i < state.slide ? "done" : ""}" data-action="slide-to" data-slide="${i}" aria-label="Slide ${i + 1}: ${escapeHtml(item.title)}"><span>${i < state.slide ? "✓" : `0${i + 1}`}</span></button>`).join("");
    const concepts = theory.concepts.map(item => `<li>${formatMathHtml(item)}</li>`).join("");
    const tips = theory.tips.map(item => `<li>${formatMathHtml(item)}</li>`).join("");
    const workedSteps = theory.example.steps.map((item, index) => `<li><span>${index + 1}</span><p>${formatMathHtml(item)}</p></li>`).join("");
    const periodicLink = (unit.id === "s-atoms" || unit.id === "s-molecules")
      ? `<button type="button" class="outline-button" data-action="open-periodic">⚛ Mở bảng tuần hoàn tương tác</button>`
      : "";
    return `<section class="lesson-view">
      <div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>${selectedSubject().title} <i>·</i> ${escapeHtml(unit.chapter)}</span></div>
      <div class="lesson-heading"><div><p class="eyebrow">${escapeHtml(unit.chapter)}</p><h1>${escapeHtml(unit.title)}</h1><p>${formatMathHtml(unit.goal)}</p></div><span class="lesson-big-icon ${selectedSubject().id === "science" ? "is-sci" : "is-math"}">${escapeHtml(unit.icon)}</span></div>
      <div class="slide-layout"><aside class="slide-aside"><div class="slide-aside-top"><span class="eyebrow">SLIDE TƯƠNG TÁC</span><span>${state.slide + 1} / ${unit.slides.length}</span></div><div class="slide-steps">${steps}</div><h2>${formatMathHtml(slide.title)}</h2><p>${formatMathHtml(slide.text)}</p><span class="slide-label">${formatMathHtml(slide.label)}</span><div class="slide-controls"><button type="button" class="circle-button" data-action="slide-prev" ${state.slide === 0 ? "disabled" : ""} aria-label="Slide trước">←</button><button type="button" class="circle-button next" data-action="slide-next" ${state.slide === unit.slides.length - 1 ? "disabled" : ""} aria-label="Slide tiếp">→</button></div></aside><div class="visual-stage" data-step="${state.slide}"><div class="visual-stage-head"><span class="visual-stage-label">${escapeHtml(unit.title)}</span><span class="visual-step-pill">Bước ${state.slide + 1}/${unit.slides.length} · ${escapeHtml(slide.label)}</span></div>${visualFor(unit, state.slide)}<div class="visual-caption">${formatMathHtml(slide.title)} — dùng nút mũi tên để chuyển bước.</div></div></div>
      <div class="remember-card"><span class="remember-mark">✓</span><div><p class="eyebrow">NEM NHẮC NHẸ</p><p>${formatMathHtml(unit.remember)}</p></div></div>
      <section class="knowledge-section"><div class="knowledge-heading"><div><p class="eyebrow">ÔN TẬP TỪNG BƯỚC</p><h2>Kiến thức chi tiết & cách làm</h2></div><span>${theory.concepts.length} ý trọng tâm · ví dụ giải mẫu</span></div><p class="knowledge-intro">${formatMathHtml(theory.intro)}</p><div class="knowledge-grid">
        <article class="knowledge-card core-card"><div class="knowledge-card-title"><span>01</span><h3>Hiểu và nhớ</h3></div><ul>${concepts}</ul></article>
        <article class="knowledge-card example-card"><div class="knowledge-card-title"><span>02</span><h3>Ví dụ giải từng bước</h3></div><p class="example-task">${formatMathHtml(theory.example.task)}</p><ol class="worked-steps">${workedSteps}</ol><div class="example-result"><b>Kết luận</b><span>${formatMathHtml(theory.example.answer)}</span></div></article>
        <article class="knowledge-card tips-card"><div class="knowledge-card-title"><span>03</span><h3>Mẹo làm bài</h3></div><ul>${tips}</ul></article>
        <article class="knowledge-card trap-card"><div class="knowledge-card-title"><span>!</span><h3>Lỗi dễ nhầm</h3></div><p>${formatMathHtml(theory.trap)}</p></article>
      </div></section>
      <div class="lesson-bottom"><p>Chủ đề có <strong>${unit.questions.length} câu thực hành</strong>: trắc nghiệm, đúng/sai, chọn nhiều và nhập kết quả. Có lời giải chi tiết sau mỗi câu.</p><div class="lesson-bottom-actions">${periodicLink}<button type="button" class="outline-button" data-action="open-fun">★ Xem mẹo & đố vui</button><button type="button" class="primary-button" data-action="start-unit" data-unit="${unit.id}">Luyện ${unit.questions.length} câu <span>→</span></button></div></div>
    </section>`;
  }

  function visualFor(unit, stepIndex = 0) {
    const common = `role="img" class="diagram-svg step-${stepIndex}" aria-label="Hình minh họa ${escapeHtml(unit.title)}"`;
    const defs = `<defs>
      <filter id="dShadow" x="-12%" y="-12%" width="128%" height="132%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#2b2758" flood-opacity="0.14"/></filter>
      <linearGradient id="gIndigo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8b83ff"/><stop offset="100%" stop-color="#584ce8"/></linearGradient>
      <linearGradient id="gCoral" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff8ea3"/><stop offset="100%" stop-color="#f04b6e"/></linearGradient>
      <linearGradient id="gTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4fd1a5"/><stop offset="100%" stop-color="#0f9f78"/></linearGradient>
      <linearGradient id="gAmber" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffd166"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
      <linearGradient id="gSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7cc4ff"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
      <linearGradient id="gSoftCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f2f4ff"/></linearGradient>
    </defs>`;
    const diagrams = {
      method: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M115 148h390" stroke="#c4c0f8" stroke-width="6" stroke-dasharray="10 9" stroke-linecap="round"/><g filter="url(#dShadow)"><circle cx="120" cy="148" r="46" fill="url(#gIndigo)"/><circle cx="310" cy="148" r="46" fill="url(#gCoral)"/><circle cx="500" cy="148" r="46" fill="url(#gTeal)"/></g><text x="120" y="159" text-anchor="middle" fill="#fff" font-size="30">?</text><text x="310" y="159" text-anchor="middle" fill="#fff" font-size="28">✓</text><text x="500" y="159" text-anchor="middle" fill="#fff" font-size="28">↗</text><text x="120" y="226" text-anchor="middle">Câu hỏi</text><text x="310" y="226" text-anchor="middle">Thử nghiệm</text><text x="500" y="226" text-anchor="middle">Bằng chứng</text><rect x="178" y="42" width="264" height="36" rx="18" fill="#eef0ff" stroke="#c8c4f8"/><text x="310" y="65" text-anchor="middle" fill="#4f46e5">đo · ghi · so sánh · kết luận</text></svg>`,
      numberline: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="52" y="138" width="516" height="32" rx="16" fill="#f1f4ff"/><path class="diagram-axis" d="M68 154H548"/><path class="diagram-tick" d="M130 138v32m110-32v32m110-32v32m110-32v32"/><path class="diagram-arrow" d="m542 146 13 8-13 8"/><g filter="url(#dShadow)"><circle cx="268" cy="154" r="13" fill="url(#gIndigo)" stroke="#fff" stroke-width="3"/><circle cx="350" cy="154" r="13" fill="url(#gCoral)" stroke="#fff" stroke-width="3"/><circle cx="423" cy="154" r="13" fill="url(#gTeal)" stroke="#fff" stroke-width="3"/></g><text x="130" y="211" text-anchor="middle">−2</text><text x="240" y="211" text-anchor="middle">−1</text><text x="350" y="211" text-anchor="middle">0</text><text x="460" y="211" text-anchor="middle">1</text><text x="246" y="106" text-anchor="middle" fill="#4f46e5">−</text><text x="268" y="96" text-anchor="middle" fill="#4f46e5">3</text><line x1="257" y1="102" x2="279" y2="102" stroke="#4f46e5" stroke-width="2.2"/><text x="268" y="119" text-anchor="middle" fill="#4f46e5">4</text><text x="350" y="110" text-anchor="middle" fill="#e11d48">0</text><text x="423" y="96" text-anchor="middle" fill="#0f9f78">2</text><line x1="412" y1="102" x2="434" y2="102" stroke="#0f9f78" stroke-width="2.2"/><text x="423" y="119" text-anchor="middle" fill="#0f9f78">3</text></svg>`,
      root: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><rect x="88" y="64" width="194" height="154" rx="20" fill="url(#gSoftCard)" stroke="#635bff" stroke-width="4"/><circle cx="436" cy="142" r="82" fill="#fff7e6" stroke="#f59e0b" stroke-width="4"/></g><rect x="108" y="84" width="154" height="114" rx="12" fill="#edeaff" stroke="#a5a0f5" stroke-dasharray="6 6" stroke-width="2"/><text x="185" y="149" text-anchor="middle" font-size="34" fill="#4f46e5">9 × 9</text><path d="M126 260 l6 -3 l5 13 l10 -28 h30" fill="none" stroke="#312e81" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/><text x="162" y="264" text-anchor="middle" font-size="21" fill="#312e81">81</text><text x="208" y="264" font-size="21" fill="#312e81">= 9</text><path d="M436 142l54-54m-54 54h-68" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><path d="M412 146 l5 -3 l4 11 l8 -24 h19" fill="none" stroke="#b45309" stroke-width="2.8" stroke-linecap="square"/><text x="439" y="150" text-anchor="middle" font-size="20" fill="#b45309">2</text><text x="380" y="264" font-size="19" fill="#b45309">1 &lt;</text><path d="M416 260 l5 -3 l4 11 l8 -23 h18" fill="none" stroke="#b45309" stroke-width="2.6" stroke-linecap="square"/><text x="441" y="264" text-anchor="middle" font-size="19" fill="#b45309">2</text><text x="462" y="264" font-size="19" fill="#b45309">&lt; 2</text></svg>`,
      parallel: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="75" y="76" width="470" height="145" rx="22" fill="#f7f8ff"/><g filter="url(#dShadow)"><path d="M95 95h425M95 205h425" stroke="url(#gIndigo)" stroke-width="6" stroke-linecap="round"/><path d="M210 255 400 42" stroke="url(#gCoral)" stroke-width="6" stroke-linecap="round"/></g><path d="M254 96a48 48 0 0 0 34 33M353 204a48 48 0 0 1 35-33" fill="none" stroke="#0f9f78" stroke-width="5"/><text x="115" y="80" fill="#4f46e5">a // b</text><text x="115" y="192" fill="#4f46e5">b</text><text x="308" y="84" fill="#0f9f78">so le trong</text><text x="275" y="274" fill="#e11d48">đường thẳng d cắt a, b</text></svg>`,
      triangles: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M88 238 192 66l140 172z" fill="#e8e6ff" stroke="#584ce8" stroke-width="5" stroke-linejoin="round"/><path d="M292 238 396 66l140 172z" fill="#fff1d6" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/></g><path d="M122 202l18 10m-8-31 18 10m280-11 18 10m-8-31 18 10" stroke="#f43f5e" stroke-width="5" stroke-linecap="round"/><path d="M178 96l12 18m204-18 12 18" stroke="#0f9f78" stroke-width="5" stroke-linecap="round"/><text x="200" y="276" text-anchor="middle" fill="#4f46e5">△ABC</text><text x="404" y="276" text-anchor="middle" fill="#b45309">△DEF</text></svg>`,
      triangle: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M122 238 302 52l190 186z" fill="url(#gSoftCard)" stroke="#584ce8" stroke-width="5" stroke-linejoin="round"/></g><path d="M302 52v186" stroke="#f43f5e" stroke-width="5" stroke-dasharray="9 7"/><path d="M288 220h28v18" fill="none" stroke="#0f9f78" stroke-width="4"/><circle cx="302" cy="178" r="10" fill="url(#gCoral)" stroke="#fff" stroke-width="3"/><text x="302" y="278" text-anchor="middle" fill="#e11d48">đường cao & trực tâm</text><text x="108" y="265">B</text><text x="498" y="265">C</text><text x="302" y="42" text-anchor="middle">A</text></svg>`,
      data: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M93 245V55M93 245h452" class="diagram-axis"/><g filter="url(#dShadow)"><rect x="136" y="192" width="64" height="48" rx="10" fill="url(#gSky)"/><rect x="235" y="148" width="64" height="92" rx="10" fill="url(#gIndigo)"/><rect x="334" y="106" width="64" height="134" rx="10" fill="url(#gTeal)"/><rect x="433" y="70" width="64" height="170" rx="10" fill="url(#gAmber)"/></g><path d="m168 184 99-44 99-42 99-36" fill="none" stroke="#f43f5e" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy="184" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><circle cx="267" cy="140" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><circle cx="366" cy="98" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><circle cx="465" cy="62" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><text x="310" y="282" text-anchor="middle">thời gian</text><text x="32" y="164" transform="rotate(-90 32 164)" text-anchor="middle">giá trị</text></svg>`,
      ratio: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="82" y="46" width="212" height="236" rx="20" fill="#f3f2ff"/><rect x="324" y="46" width="212" height="236" rx="20" fill="#fff2f4"/><path d="M104 235h168M104 235V82M346 235h168M346 235V82" class="diagram-axis"/><path d="M114 224 264 92" stroke="url(#gIndigo)" stroke-width="6" stroke-linecap="round"/><path d="M358 94 Q420 198 508 224" fill="none" stroke="url(#gCoral)" stroke-width="6" stroke-linecap="round"/><circle cx="192" cy="154" r="9" fill="#584ce8" stroke="#fff" stroke-width="3"/><circle cx="430" cy="176" r="9" fill="#f43f5e" stroke="#fff" stroke-width="3"/><text x="188" y="70" text-anchor="middle" fill="#4f46e5">Tỉ lệ thuận y = kx</text><text x="430" y="70" text-anchor="middle" fill="#e11d48">Tỉ lệ nghịch xy = a</text><text x="188" y="268" text-anchor="middle">x tăng → y tăng</text><text x="430" y="268" text-anchor="middle">x tăng → y giảm</text></svg>`,
      algebra: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><rect x="96" y="76" width="428" height="160" rx="24" fill="url(#gSoftCard)" stroke="#c7c4f8" stroke-width="3"/><rect x="136" y="122" width="120" height="72" rx="16" fill="url(#gIndigo)"/><rect x="278" y="122" width="120" height="72" rx="16" fill="url(#gAmber)"/><rect x="420" y="122" width="76" height="72" rx="16" fill="url(#gTeal)"/></g><text x="196" y="166" text-anchor="middle" fill="#fff" font-size="24">2x²</text><text x="338" y="166" text-anchor="middle" fill="#fff" font-size="24">+ 3x</text><text x="458" y="166" text-anchor="middle" fill="#fff" font-size="24">− 5</text><text x="310" y="56" text-anchor="middle" fill="#4f46e5">Đa thức một biến · bậc 2 · hệ số tự do −5</text><text x="310" y="272" text-anchor="middle">Cộng / trừ các hạng tử cùng bậc với nhau</text></svg>`,
      probability: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><circle cx="240" cy="152" r="106" fill="#fff" stroke="#584ce8" stroke-width="5"/><path d="M240 152V46a106 106 0 0 1 92 53z" fill="url(#gCoral)"/><path d="M240 152 332 99a106 106 0 0 1-33 132z" fill="url(#gAmber)"/><path d="M240 152 299 231a106 106 0 0 1-118-6z" fill="url(#gTeal)"/><path d="M240 152 181 225a106 106 0 0 1-43-127z" fill="url(#gIndigo)"/><path d="M240 152 138 98a106 106 0 0 1 102-52z" fill="url(#gSky)"/></g><circle cx="240" cy="152" r="11" fill="#24243b" stroke="#fff" stroke-width="3"/><rect x="384" y="88" width="184" height="132" rx="18" fill="#f7f8ff" stroke="#d5d3f8"/><text x="404" y="122">20 lần quay</text><text x="404" y="154" fill="#e11d48">7 lần ô đỏ</text><text x="404" y="194" fill="#4f46e5">Pₜₙ =</text><text x="476" y="182" text-anchor="middle" fill="#4f46e5">7</text><line x1="460" y1="188" x2="492" y2="188" stroke="#4f46e5" stroke-width="2.2"/><text x="476" y="206" text-anchor="middle" fill="#4f46e5">20</text></svg>`,
      solid: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M174 96 330 54l130 54-156 45z" fill="#c7c3ff" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round"/><path d="M174 96v130l130 56V153z" fill="url(#gIndigo)" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round"/><path d="M304 153v129l156-66V108z" fill="#eef0ff" stroke="#4f46e5" stroke-width="4" stroke-linejoin="round"/></g><text x="232" y="196" text-anchor="middle" fill="#fff">dài</text><text x="382" y="194" text-anchor="middle" fill="#4f46e5">rộng</text><text x="328" y="242" fill="#e11d48">cao</text><text x="470" y="280" text-anchor="middle" fill="#4f46e5">V = dài × rộng × cao</text></svg>`,
      atom: `<svg ${common} viewBox="0 0 620 300">${defs}<ellipse cx="300" cy="148" rx="168" ry="58" fill="none" stroke="#635bff" stroke-width="4"/><ellipse cx="300" cy="148" rx="168" ry="58" fill="none" stroke="#f43f5e" stroke-width="4" transform="rotate(60 300 148)"/><ellipse cx="300" cy="148" rx="168" ry="58" fill="none" stroke="#0f9f78" stroke-width="4" transform="rotate(-60 300 148)"/><g filter="url(#dShadow)"><circle cx="300" cy="148" r="36" fill="url(#gAmber)"/><circle cx="300" cy="148" r="16" fill="url(#gCoral)"/><circle cx="448" cy="92" r="12" fill="url(#gIndigo)" stroke="#fff" stroke-width="3"/><circle cx="166" cy="182" r="12" fill="url(#gTeal)" stroke="#fff" stroke-width="3"/><circle cx="368" cy="212" r="12" fill="url(#gSky)" stroke="#fff" stroke-width="3"/></g><text x="300" y="252" text-anchor="middle" fill="#b45309">Hạt nhân (p⁺, n)</text><text x="474" y="70" fill="#4f46e5">electron (e⁻)</text></svg>`,
      molecule: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M212 146h90M328 146h90" stroke="#4f46e5" stroke-width="18" stroke-linecap="round"/><g filter="url(#dShadow)"><circle cx="176" cy="146" r="48" fill="url(#gSky)"/><circle cx="310" cy="146" r="44" fill="url(#gCoral)"/><circle cx="444" cy="146" r="48" fill="url(#gSky)"/></g><text x="176" y="156" text-anchor="middle" fill="#fff" font-size="26">H</text><text x="310" y="156" text-anchor="middle" fill="#fff" font-size="26">O</text><text x="444" y="156" text-anchor="middle" fill="#fff" font-size="26">H</text><text x="310" y="254" text-anchor="middle" fill="#312e81">2 nguyên tử H + 1 nguyên tử O → H₂O</text></svg>`,
      speed: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M96 242V52M96 242h448" class="diagram-axis"/><path d="M125 222 486 70" fill="none" stroke="url(#gCoral)" stroke-width="7" stroke-linecap="round"/><g filter="url(#dShadow)"><circle cx="125" cy="222" r="10" fill="url(#gIndigo)" stroke="#fff" stroke-width="3"/><circle cx="486" cy="70" r="10" fill="url(#gTeal)" stroke="#fff" stroke-width="3"/></g><path d="M125 222v20m0-20h90" stroke="#635bff" stroke-width="3" stroke-dasharray="6 5"/><text x="315" y="172" text-anchor="middle" fill="#e11d48">độ dốc = tốc độ (v = s / t)</text><text x="315" y="280" text-anchor="middle">thời gian (s)</text><text x="35" y="162" transform="rotate(-90 35 162)" text-anchor="middle">quãng đường (m)</text></svg>`,
      sound: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M68 152h76l64-60v120l-64-60z" fill="url(#gIndigo)"/></g><path d="M262 110q35 42 0 84m42-122q68 80 0 160m44-198q100 118 0 236" fill="none" stroke="url(#gTeal)" stroke-width="9" stroke-linecap="round"/><path d="M225 56v192" stroke="#f43f5e" stroke-width="5" stroke-dasharray="8 8"/><text x="145" y="278" text-anchor="middle" fill="#4f46e5">nguồn âm dao động</text><text x="412" y="278" text-anchor="middle" fill="#0f9f78">sóng âm lan truyền</text></svg>`,
      light: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="464" y="48" width="16" height="206" rx="6" fill="url(#gSky)"/><path d="M120 222 330 112 462 222" fill="none" stroke="url(#gCoral)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M330 112v130" stroke="#635bff" stroke-width="4" stroke-dasharray="7 7"/><text x="196" y="154" fill="#e11d48">tia tới</text><text x="404" y="154" fill="#e11d48">tia phản xạ</text><text x="344" y="236" fill="#4f46e5">pháp tuyến (i = i')</text><text x="470" y="278" text-anchor="middle" fill="#2563eb">gương phẳng</text></svg>`,
      magnet: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M248 96v96q0 70 62 70t62-70V96h-50v96q0 22-12 22t-12-22V96z" fill="url(#gCoral)" stroke="#312e81" stroke-width="4"/><path d="M248 96h50v46h-50zm74 0h50v46h-50z" fill="url(#gSky)"/></g><text x="273" y="126" text-anchor="middle" fill="#fff">N</text><text x="347" y="126" text-anchor="middle" fill="#fff">S</text><path d="M180 116c-90 15-90 119 0 132m261-132c89 15 89 119 0 132M206 80c-119-30-155 208 0 230m207-230c119-30 155 208 0 230" fill="none" stroke="#0f9f78" stroke-width="3.5" stroke-dasharray="8 8"/><text x="310" y="52" text-anchor="middle" fill="#0f9f78">đường sức từ: ra Bắc (N) · vào Nam (S)</text></svg>`,
      photosynthesis: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><circle cx="308" cy="58" r="30" fill="url(#gAmber)"/></g><path d="M300 238V130" stroke="#0f9f78" stroke-width="11" stroke-linecap="round"/><g filter="url(#dShadow)"><path d="M300 166q-102-112-156-34 54 84 156 46m0 4q106-118 158-38-54 84-158 49" fill="url(#gTeal)" stroke="#0d7a5c" stroke-width="3"/></g><path d="M88 112h102m232-2h110" stroke="#635bff" stroke-width="4" stroke-dasharray="8 7"/><text x="64" y="100" fill="#4f46e5">CO₂ + nước</text><text x="454" y="100" fill="#0f9f78">O₂ thoát ra</text><text x="310" y="280" text-anchor="middle" fill="#0d7a5c">ánh sáng → chất hữu cơ + oxygen</text></svg>`,
      water: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="74" y="224" width="472" height="44" rx="14" fill="#c28e5c"/><path d="M296 222V104" stroke="#0f9f78" stroke-width="12" stroke-linecap="round"/><g filter="url(#dShadow)"><path d="M296 144q-72-78-126-34 42 66 126 42m0 0q76-88 134-40-40 70-134 48" fill="url(#gTeal)" stroke="#0d7a5c" stroke-width="3"/></g><path d="M296 223q-48-41-97 0m97 0q41-42 84 0" fill="none" stroke="#584ce8" stroke-width="6"/><path d="M296 176V104" stroke="#2563eb" stroke-width="5" stroke-dasharray="7 7"/><path d="m286 112 10-13 10 13" fill="none" stroke="#2563eb" stroke-width="4"/><text x="158" y="286" text-anchor="middle">rễ hút nước</text><text x="310" y="74" text-anchor="middle" fill="#2563eb">mạch gỗ đưa nước lên lá</text><text x="456" y="198" fill="#0f9f78">thoát hơi nước</text></svg>`,
      living: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><circle cx="118" cy="76" r="32" fill="url(#gAmber)"/></g><path d="M214 244V136" stroke="#0f9f78" stroke-width="11" stroke-linecap="round"/><path d="M214 174q-70-70-118-22 30 62 118 35m0-9q68-78 122-30-30 66-122 39" fill="url(#gTeal)" stroke="#0d7a5c" stroke-width="3"/><g filter="url(#dShadow)"><path d="M342 204q68-60 144 0v38H342z" fill="url(#gCoral)"/><circle cx="462" cy="156" r="34" fill="url(#gCoral)"/></g><path d="M284 112h72" stroke="#635bff" stroke-width="5" stroke-dasharray="8 6"/><path d="m348 103 14 9-14 9" fill="none" stroke="#635bff" stroke-width="4"/><text x="424" y="276" text-anchor="middle" fill="#e11d48">kích thích → phản ứng thích nghi</text></svg>`
    };
    return diagrams[unit.visual] || diagrams.data;
  }

  function kaprekarSteps(rawInput) {
    const digits = String(rawInput || "").replace(/\D/g, "").slice(0, 4).padStart(4, "0");
    if (digits.length < 4 || /^(\d)\1{3}$/.test(digits)) {
      return { valid: false, message: "Hãy nhập số có 4 chữ số không giống hệt nhau (ví dụ: 2026, 1783, 3524)." };
    }
    const steps = [];
    let cur = digits;
    for (let i = 0; i < 8; i++) {
      const desc = cur.split("").sort((a, b) => b - a).join("");
      const asc = cur.split("").sort((a, b) => a - b).join("");
      const diff = Number(desc) - Number(asc);
      const next = String(diff).padStart(4, "0");
      steps.push({ desc, asc, next });
      if (next === "6174") break;
      cur = next;
    }
    return { valid: true, start: digits, steps };
  }

  const MATH_SPRINT_POOL = [
    { prompt: "Tính nhanh: 3/4 + 1/4 = ?", choices: ["1", "4/8", "3/8", "2"], answer: 0, explain: "Cùng mẫu 4 nên cộng tử: (3 + 1)/4 = 4/4 = 1." },
    { prompt: "Giá trị của √81 là bao nhiêu?", choices: ["9", "-9", "8", "18"], answer: 0, explain: "Căn bậc hai số học của 81 là số không âm có bình phương bằng 81, tức 9." },
    { prompt: "Tính nhanh: |-7| + 3 = ?", choices: ["10", "-4", "4", "-10"], answer: 0, explain: "|-7| = 7, do đó 7 + 3 = 10." },
    { prompt: "Tính: (-2)^3 = ?", choices: ["-8", "8", "-6", "6"], answer: 0, explain: "Lũy thừa bậc lẻ của số âm cho kết quả âm: (-2).(-2).(-2) = -8." },
    { prompt: "Tìm x biết tỉ lệ thức: x/4 = 3/2", choices: ["6", "8", "1,5", "12"], answer: 0, explain: "Nhân chéo: 2x = 12 nên x = 6." },
    { prompt: "Giá trị của √(4/9) là:", choices: ["2/3", "4/3", "2/9", "1/3"], answer: 0, explain: "Vì (2/3)^2 = 4/9 và 2/3 > 0 nên √(4/9) = 2/3." },
    { prompt: "Tính nhanh: (-3/5) × (5/3) = ?", choices: ["-1", "1", "-15/15", "0"], answer: 0, explain: "Hai số đối nghịch đảo nhân nhau bằng -1." },
    { prompt: "Giá trị của √144 - √25 là:", choices: ["7", "17", "11", "9"], answer: 0, explain: "√144 = 12 và √25 = 5, nên 12 - 5 = 7." },
    { prompt: "Tính: 5/6 - 1/3 = ?", choices: ["1/2", "4/3", "2/3", "1/6"], answer: 0, explain: "Quy đồng: 5/6 - 2/6 = 3/6 = 1/2." },
    { prompt: "Cho 3^2 × 3^3 = 3^n. Số n bằng:", choices: ["5", "6", "9", "1"], answer: 0, explain: "Nhân hai lũy thừa cùng cơ số ta cộng số mũ: 2 + 3 = 5." },
    { prompt: "Tổng ba góc trong một tam giác luôn bằng:", choices: ["180°", "90°", "360°", "120°"], answer: 0, explain: "Định lí tổng ba góc của một tam giác luôn bằng 180°." },
    { prompt: "Bậc của đa thức 4x^3 - 2x + 7 là:", choices: ["3", "4", "7", "1"], answer: 0, explain: "Số mũ lớn nhất của biến x trong đa thức thu gọn là 3." },
    { prompt: "Tìm x biết: 2x - 5 = 9", choices: ["7", "2", "14", "-7"], answer: 0, explain: "2x = 14 nên x = 7." },
    { prompt: "Tính: √0,49 = ?", choices: ["0,7", "0,07", "7", "0,245"], answer: 0, explain: "Vì 0,7^2 = 0,49 nên √0,49 = 0,7." },
    { prompt: "Số đối của -5/7 là:", choices: ["5/7", "-7/5", "7/5", "-5/7"], answer: 0, explain: "Hai số đối nhau có tổng bằng 0, nên số đối của -5/7 là 5/7." },
    { prompt: "Nếu đại lượng y tỉ lệ thuận với x theo hệ số k = 3 và x = -4 thì y bằng:", choices: ["-12", "12", "-7", "-4/3"], answer: 0, explain: "y = k·x = 3·(-4) = -12." }
  ];

  function createMathSprint() {
    const items = shuffle(MATH_SPRINT_POOL).slice(0, 10).map(item => {
      const indexed = item.choices.map((text, idx) => ({ text, isRight: idx === item.answer }));
      const mixed = shuffle(indexed);
      return {
        prompt: item.prompt,
        choices: mixed.map(c => c.text),
        answer: mixed.findIndex(c => c.isRight),
        explain: item.explain
      };
    });
    return { items, index: 0, score: 0, streak: 0, bestStreak: 0, picked: null, done: false };
  }

  const CHEM_PAIRS_POOL = [
    { z: 1, name: "Hiđrô (Hydrogen)", sym: "H", hint: "Nhẹ nhất vũ trụ" },
    { z: 6, name: "Cacbon (Carbon)", sym: "C", hint: "Kim cương & than chì" },
    { z: 7, name: "Nitơ (Nitrogen)", sym: "N", hint: "Chiếm ~78% không khí" },
    { z: 8, name: "Oxi (Oxygen)", sym: "O", hint: "Duy trì sự sống & sự cháy" },
    { z: 11, name: "Natri (Sodium)", sym: "Na", hint: "Có trong muối ăn NaCl" },
    { z: 12, name: "Magie (Magnesium)", sym: "Mg", hint: "Cháy sáng trắng rực rỡ" },
    { z: 13, name: "Nhôm (Aluminium)", sym: "Al", hint: "Kim loại nhẹ làm vỏ máy bay" },
    { z: 15, name: "Photpho (Phosphorus)", sym: "P", hint: "Có ở đầu que diêm" },
    { z: 16, name: "Lưu huỳnh (Sulfur)", sym: "S", hint: "Chất rắn màu vàng" },
    { z: 17, name: "Clo (Chlorine)", sym: "Cl", hint: "Khử trùng nước sạch" },
    { z: 19, name: "Kali (Potassium)", sym: "K", hint: "Giàu trong quả chuối" },
    { z: 20, name: "Canxi (Calcium)", sym: "Ca", hint: "Giúp xương & răng chắc khỏe" },
    { z: 26, name: "Sắt (Iron)", sym: "Fe", hint: "Bị nam châm hút mạnh" },
    { z: 29, name: "Đồng (Copper)", sym: "Cu", hint: "Lõi dây dẫn điện màu đỏ nâu" },
    { z: 30, name: "Kẽm (Zinc)", sym: "Zn", hint: "Mạ chống gỉ cho tôn, thép" },
    { z: 47, name: "Bạc (Silver)", sym: "Ag", hint: "Dẫn điện tốt nhất" },
    { z: 79, name: "Vàng (Gold)", sym: "Au", hint: "Kim loại quý không bị gỉ" },
    { z: 80, name: "Thủy ngân (Mercury)", sym: "Hg", hint: "Kim loại lỏng ở nhiệt độ phòng" }
  ];

  function createChemMatch() {
    const picked = shuffle(CHEM_PAIRS_POOL).slice(0, 6);
    return {
      names: shuffle(picked.map(p => ({ z: p.z, name: p.name, hint: p.hint }))),
      symbols: shuffle(picked.map(p => ({ z: p.z, sym: p.sym }))),
      matched: [],
      selectedName: null,
      selectedSym: null,
      moves: 0,
      wrongPair: null,
      message: "Chọn 1 tên nguyên tố bên trái và 1 kí hiệu hóa học tương ứng bên phải."
    };
  }

  const SOUND_MEDIA = {
    air: { label: "Không khí (20°C)", speed: 340, color: "#4f46e5", scene: "Vách núi / sân trường" },
    water: { label: "Nước biển (Sonar)", speed: 1500, color: "#0284c7", scene: "Tàu đo độ sâu đáy biển" },
    steel: { label: "Đường ray thép", speed: 6100, color: "#0f766e", scene: "Âm truyền qua chất rắn" }
  };

  const LAB_CHALLENGES = [
    { prompt: "Tàu phát siêu âm xuống đáy biển (v = 1500 m/s), sau 2 giây nhận được âm phản xạ. Độ sâu đáy biển là:", choices: ["1500 m", "3000 m", "750 m", "6000 m"], answer: 0, explain: "Âm đi xuống rồi phản xạ lên nên h = (v · t)/2 = (1500 · 2)/2 = 1500 m." },
    { prompt: "Một bạn hét trước vách núi trong không khí (v = 340 m/s) và nghe thấy tiếng vang sau 1 giây. Vách núi cách bạn bao xa?", choices: ["170 m", "340 m", "680 m", "85 m"], answer: 0, explain: "Khoảng cách đến vách núi là s = (340 · 1)/2 = 170 m." },
    { prompt: "Một xe đạp đi quãng đường 18 km trong 1,5 giờ. Tốc độ trung bình của xe là:", choices: ["12 km/h", "27 km/h", "15 km/h", "9 km/h"], answer: 0, explain: "Áp dụng v = s/t = 18/1,5 = 12 km/h." },
    { prompt: "Để nghe thấy tiếng vang tách biệt trong không khí (v = 340 m/s), khoảng cách tối thiểu tới vật cản xấp xỉ:", choices: ["11,3 m", "34 m", "5 m", "170 m"], answer: 0, explain: "Cần thời gian t ≥ 1/15 s, nên d ≥ (340 · 1/15)/2 ≈ 11,3 m." },
    { prompt: "Thấy tia chớp, sau 3 giây mới nghe tiếng sấm (v = 340 m/s). Nơi sét đánh cách người quan sát khoảng:", choices: ["1020 m", "510 m", "340 m", "680 m"], answer: 0, explain: "Ánh sáng truyền gần như tức thời, âm thanh đi 1 chiều: s = v · t = 340 · 3 = 1020 m." },
    { prompt: "Đổi tốc độ 36 km/h sang đơn vị m/s ta được:", choices: ["10 m/s", "3,6 m/s", "100 m/s", "12 m/s"], answer: 0, explain: "Chia cho 3,6: 36 / 3,6 = 10 m/s." }
  ];

  function nextLabChallenge(excludePrompt) {
    const pool = LAB_CHALLENGES.filter(c => c.prompt !== excludePrompt);
    const base = pool[Math.floor(Math.random() * pool.length)] || LAB_CHALLENGES[0];
    const mixed = shuffle(base.choices.map((text, idx) => ({ text, isRight: idx === base.answer })));
    return {
      prompt: base.prompt,
      choices: mixed.map(c => c.text),
      answer: mixed.findIndex(c => c.isRight),
      explain: base.explain
    };
  }

  function renderGamesHtml() {
    if (!state.mathSprint) state.mathSprint = createMathSprint();
    if (!state.chemMatch) state.chemMatch = createChemMatch();
    if (!state.soundLab.challenge) state.soundLab.challenge = nextLabChallenge("");

    const gameList = [
      { id: "math-sprint", subj: "math", badge: "TOÁN 7", icon: "⚡", title: "Đua tính nhẩm nhanh", desc: "Phân số, căn bậc hai, lũy thừa, tỉ lệ thức" },
      { id: "chem-match", subj: "science", badge: "KHTN 7", icon: "🧪", title: "Ghép cặp Nguyên tố", desc: "Nối nhanh 20 nguyên tố với kí hiệu hóa học" },
      { id: "sound-lab", subj: "science", badge: "KHTN 7", icon: "📡", title: "Phòng lab Tốc độ & Âm", desc: "Kéo thanh trượt đo tiếng vang & thử thách nhanh" },
      { id: "kaprekar", subj: "math", badge: "TOÁN 7", icon: "🌀", title: "Hố đen Kaprekar 6174", desc: "Khám phá con số kì diệu mọi số 4 chữ số đều rơi về" }
    ];

    const switcherHtml = `<div class="game-switcher">${gameList.map(g => `
      <button type="button" class="game-pill game-${g.subj} ${state.funGame === g.id ? "active" : ""}" data-action="fun-game" data-game="${g.id}">
        <span class="game-pill-icon">${g.icon}</span>
        <span class="game-pill-text"><small>${g.badge}</small><strong>${g.title}</strong><em>${g.desc}</em></span>
      </button>`).join("")}</div>`;

    let stageHtml = "";
    if (state.funGame === "math-sprint") {
      const ms = state.mathSprint;
      if (ms.done) {
        stageHtml = `<div class="mini-game-card game-stage-math">
          <div class="game-done-box">
            <p class="eyebrow">HOÀN THÀNH ĐUA TÍNH NHẨM · TOÁN 7</p>
            <h3>Bạn đạt ${ms.score}/${ms.items.length} câu đúng!</h3>
            <p>Chuỗi đúng dài nhất: <strong>${ms.bestStreak} câu liên tiếp</strong>. Luyện thêm 1 lượt để phá kỉ lục nhé!</p>
            <button type="button" class="primary-button" data-action="sprint-restart">Chơi lượt mới ⚡</button>
          </div>
        </div>`;
      } else {
        const q = ms.items[ms.index];
        const answered = ms.picked !== null;
        const isCorrect = answered && ms.picked === q.answer;
        stageHtml = `<div class="mini-game-card game-stage-math">
          <div class="game-topbar">
            <div><p class="eyebrow">TOÁN 7 · ĐUA TÍNH NHẨM NHANH</p><h3>Câu ${ms.index + 1}/${ms.items.length}</h3></div>
            <div class="game-badges">
              <span class="game-stat">Đúng: <strong>${ms.score}</strong></span>
              <span class="game-stat">Chuỗi: <strong>🔥 ${ms.streak}</strong></span>
              <button type="button" class="outline-button" data-action="sprint-restart">Đổi bộ câu 🔀</button>
            </div>
          </div>
          <div class="sprint-prompt">${formatMathHtml(q.prompt)}</div>
          <div class="sprint-choices">${q.choices.map((c, idx) => {
            let cls = "sprint-choice";
            if (answered) {
              if (idx === q.answer) cls += " is-correct";
              else if (idx === ms.picked) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" ${answered ? "disabled" : ""} data-action="sprint-pick" data-choice="${idx}"><span>${["A","B","C","D"][idx]}</span><div>${formatMathHtml(c)}</div></button>`;
          }).join("")}</div>
          ${answered ? `<div class="game-feedback ${isCorrect ? "ok" : "no"}">
            <div><strong>${isCorrect ? "✓ Chính xác!" : "✕ Chưa đúng rồi!"}</strong><p>${formatMathHtml(q.explain)}</p></div>
            <button type="button" class="small-primary" data-action="sprint-next">${ms.index >= ms.items.length - 1 ? "Xem kết quả →" : "Câu tiếp theo →"}</button>
          </div>` : ""}
        </div>`;
      }
    } else if (state.funGame === "chem-match") {
      const cm = state.chemMatch;
      const done = cm.matched.length === cm.names.length;
      stageHtml = `<div class="mini-game-card game-stage-science">
        <div class="game-topbar">
          <div><p class="eyebrow">KHTN 7 · GHÉP CẶP NGUYÊN TỐ HÓA HỌC</p><h3>Nối tên nguyên tố với kí hiệu chuẩn</h3></div>
          <div class="game-badges">
            <span class="game-stat">Đã ghép: <strong>${cm.matched.length}/6</strong></span>
            <span class="game-stat">Lượt thử: <strong>${cm.moves}</strong></span>
            <button type="button" class="outline-button" data-action="chem-restart">Ván mới 🔀</button>
          </div>
        </div>
        <p class="game-guide">${done ? `🎉 Tuyệt vời! Bạn đã ghép xong cả 6 cặp nguyên tố chỉ sau ${cm.moves} lượt thử!` : escapeHtml(cm.message)}</p>
        <div class="match-board">
          <div class="match-col">
            <p class="match-col-title">Tên nguyên tố & gợi ý</p>
            ${cm.names.map(item => {
              const isMatched = cm.matched.includes(item.z);
              const isSel = cm.selectedName === item.z;
              const isWrong = cm.wrongPair && cm.wrongPair.name === item.z;
              return `<button type="button" class="match-card ${isMatched ? "is-matched" : ""} ${isSel ? "is-selected" : ""} ${isWrong ? "is-wrong" : ""}" ${isMatched ? "disabled" : ""} data-action="chem-pick-name" data-z="${item.z}"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.hint)}</small></button>`;
            }).join("")}
          </div>
          <div class="match-col">
            <p class="match-col-title">Kí hiệu hóa học</p>
            ${cm.symbols.map(item => {
              const isMatched = cm.matched.includes(item.z);
              const isSel = cm.selectedSym === item.z;
              const isWrong = cm.wrongPair && cm.wrongPair.sym === item.z;
              return `<button type="button" class="match-card match-sym-card ${isMatched ? "is-matched" : ""} ${isSel ? "is-selected" : ""} ${isWrong ? "is-wrong" : ""}" ${isMatched ? "disabled" : ""} data-action="chem-pick-sym" data-z="${item.z}"><strong>${escapeHtml(item.sym)}</strong><small>Z = ${item.z}</small></button>`;
            }).join("")}
          </div>
        </div>
      </div>`;
    } else if (state.funGame === "sound-lab") {
      const lab = state.soundLab;
      const med = SOUND_MEDIA[lab.medium] || SOUND_MEDIA.air;
      const dist = Math.round((med.speed * lab.time) / 2);
      const echoClear = lab.time >= 0.07;
      const wallX = Math.min(540, Math.max(190, Math.round(160 + (lab.time / 4) * 380)));
      const ch = lab.challenge;
      const chPicked = lab.feedback !== null;
      const chRight = chPicked && lab.feedback === ch.answer;
      stageHtml = `<div class="mini-game-card game-stage-science">
        <div class="game-topbar">
          <div><p class="eyebrow">KHTN 7 · PHÒNG THÍ NGHIỆM MINI</p><h3>Mô phỏng Tốc độ truyền âm & Tiếng vang</h3></div>
          <div class="game-badges">
            <button type="button" class="${lab.mode === "explore" ? "small-primary" : "outline-button"}" data-action="lab-mode" data-mode="explore">🔬 Khám phá</button>
            <button type="button" class="${lab.mode === "challenge" ? "small-primary" : "outline-button"}" data-action="lab-mode" data-mode="challenge">🎯 Thử thách nhanh</button>
          </div>
        </div>
        ${lab.mode === "explore" ? `
          <div class="lab-controls">
            <div class="lab-media">${Object.entries(SOUND_MEDIA).map(([k, v]) => `<button type="button" class="exam-subject ${lab.medium === k ? "selected" : ""}" data-action="lab-medium" data-medium="${k}">${v.label} · ${v.speed} m/s</button>`).join("")}</div>
            <label class="lab-slider-row"><span>Thời gian nghe tiếng vang <b>t = ${lab.time.toFixed(1)} s</b></span><input id="labTimeSlider" type="range" min="0.1" max="4.0" step="0.1" value="${lab.time.toFixed(1)}"></label>
          </div>
          <div class="lab-visual">
            <svg viewBox="0 0 600 150" role="img" aria-label="Sơ đồ sóng âm phản xạ">
              <rect x="8" y="10" width="584" height="130" rx="18" fill="#f8faff" stroke="#dbe2f5" stroke-width="2"/>
              <circle cx="62" cy="75" r="24" fill="${med.color}"/>
              <text x="62" y="80" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">Nguồn</text>
              <line x1="92" y1="62" x2="${wallX - 16}" y2="62" stroke="${med.color}" stroke-width="4" stroke-dasharray="9 6"/>
              <path d="M${wallX - 24} 54 L${wallX - 10} 62 L${wallX - 24} 70" fill="none" stroke="${med.color}" stroke-width="4" stroke-linecap="round"/>
              <line x1="${wallX - 12}" y1="88" x2="96" y2="88" stroke="#f97316" stroke-width="4" stroke-dasharray="9 6"/>
              <path d="M106 80 L92 88 L106 96" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
              <rect x="${wallX}" y="26" width="22" height="98" rx="6" fill="#475569"/>
              <text x="${Math.round((90 + wallX) / 2)}" y="46" text-anchor="middle" fill="${med.color}" font-size="13" font-weight="700">Âm đi (v = ${med.speed} m/s)</text>
              <text x="${Math.round((90 + wallX) / 2)}" y="114" text-anchor="middle" fill="#ea580c" font-size="13" font-weight="700">Âm phản xạ · d = ${dist.toLocaleString("vi-VN")} m</text>
            </svg>
          </div>
          <div class="lab-readout">
            <div class="lab-formula">${formatMathHtml(`Khoảng cách tới vật cản: h = (v · t)/2 = (${med.speed} · ${lab.time.toFixed(1)})/2 = ${dist.toLocaleString("vi-VN")} m`)}</div>
            <p class="lab-note">${echoClear ? `✓ Vì t = ${lab.time.toFixed(1)} s ≥ 1/15 s nên tai người phân biệt rõ tiếng vang (${med.scene}).` : "Thời gian quá ngắn nên âm phản xạ hòa lẫn với âm trực tiếp."}</p>
          </div>
        ` : `
          <div class="sprint-prompt">${formatMathHtml(ch.prompt)}</div>
          <div class="sprint-choices">${ch.choices.map((c, idx) => {
            let cls = "sprint-choice";
            if (chPicked) {
              if (idx === ch.answer) cls += " is-correct";
              else if (idx === lab.feedback) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" ${chPicked ? "disabled" : ""} data-action="lab-pick" data-choice="${idx}"><span>${["A","B","C","D"][idx]}</span><div>${formatMathHtml(c)}</div></button>`;
          }).join("")}</div>
          ${chPicked ? `<div class="game-feedback ${chRight ? "ok" : "no"}">
            <div><strong>${chRight ? "✓ Chính xác!" : "✕ Chưa đúng rồi!"}</strong><p>${formatMathHtml(ch.explain)}</p></div>
            <button type="button" class="small-primary" data-action="lab-next">Câu thử thách khác →</button>
          </div>` : ""}
        `}
      </div>`;
    } else {
      const kap = kaprekarSteps(state.kaprekarInput);
      stageHtml = `<div class="mini-game-card game-stage-math">
        <div class="mini-game-head">
          <div><p class="eyebrow">TOÁN 7 · HẰNG SỐ 6174</p><h3>Thử thách hố đen Kaprekar</h3><p>Nhập bất kì số 4 chữ số nào (không giống hệt nhau) — xem bao nhiêu bước rơi đúng vào <strong>6174</strong>!</p></div>
          <div class="mini-game-input"><input id="kaprekarInput" type="text" inputmode="numeric" maxlength="4" value="${escapeHtml(state.kaprekarInput)}" placeholder="Ví dụ: 2026"><button type="button" class="small-primary" data-action="kaprekar-random">Số ngẫu nhiên 🎲</button></div>
        </div>
        ${kap.valid
          ? `<div class="kap-steps">${kap.steps.map((s, idx) => `<span class="kap-step ${s.next === "6174" ? "is-hit" : ""}"><b>B${idx + 1}:</b> ${s.desc} − ${s.asc} = <strong>${s.next}</strong></span>`).join("")}</div>`
          : `<p class="kap-err">${escapeHtml(kap.message)}</p>`}
      </div>`;
    }

    return `${switcherHtml}${stageHtml}`;
  }

  function funTemplate() {
    const hub = data.funHub || { stories: [], tipsAndRiddles: [], realLife: [], troubleshoot: [] };
    const tabs = [
      { id: "games", icon: "🎮", label: "Trò chơi tương tác" },
      { id: "stories", icon: "📖", label: "Câu chuyện vui" },
      { id: "riddles", icon: "⚡", label: "Mẹo & Đố vui" },
      { id: "reallife", icon: "🌍", label: "Tình huống thực tế" },
      { id: "troubleshoot", icon: "🧩", label: "Góc gỡ rối" }
    ];
    const subjFilters = [
      { id: "all", label: "Cả 2 môn" },
      { id: "math", label: "Toán 7" },
      { id: "science", label: "Khoa học tự nhiên 7" }
    ];
    const matchSubj = item => state.funSubject === "all" || item.subject === state.funSubject;
    let bodyHtml = "";

    if (state.funTab === "games") {
      bodyHtml = renderGamesHtml();
    } else if (state.funTab === "stories") {
      const items = hub.stories.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.map(st => `
        <article class="fun-card fun-${st.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(st.tag)}</span></div>
          <h3>${formatMathHtml(st.title)}</h3>
          <p class="fun-summary">${formatMathHtml(st.summary)}</p>
          <p class="fun-detail">${formatMathHtml(st.detail)}</p>
          <div class="fun-card-foot"><button type="button" class="outline-button" data-action="open-lesson" data-unit="${st.lessonUnit}">${escapeHtml(st.lessonLabel)} →</button></div>
        </article>`).join("")}</div>`;
    } else if (state.funTab === "riddles") {
      const items = hub.tipsAndRiddles.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.map(item => {
        const shown = Boolean(state.revealedRiddles[item.id]);
        return `<article class="fun-card riddle-card fun-${item.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(item.kind)}</span><span class="subj-pill ${item.subject}">${item.subject === "math" ? "Toán 7" : "KHTN 7"}</span></div>
          <h3>${formatMathHtml(item.title)}</h3>
          <p class="fun-summary">${formatMathHtml(item.question)}</p>
          ${shown ? `<div class="riddle-reveal"><strong>Đáp án: ${formatMathHtml(item.answer)}</strong><p>${formatMathHtml(item.explain)}</p></div>` : ""}
          <div class="fun-card-foot"><button type="button" class="${shown ? "outline-button" : "small-primary"}" data-action="toggle-riddle" data-riddle="${item.id}">${shown ? "Ẩn đáp án" : "✦ Xem mẹo & đáp án"}</button></div>
        </article>`;
      }).join("")}</div>`;
    } else if (state.funTab === "reallife") {
      const items = hub.realLife.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.map(item => `
        <article class="fun-card real-card fun-${item.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(item.badge)}</span></div>
          <h3>${formatMathHtml(item.title)}</h3>
          <p class="real-scene"><b>Tình huống:</b> ${formatMathHtml(item.scenario)}</p>
          <p class="fun-detail"><b>Giải mã kiến thức:</b> ${formatMathHtml(item.scienceLink)}</p>
          <div class="real-takeaway"><span>✦</span><p>${formatMathHtml(item.takeaway)}</p></div>
        </article>`).join("")}</div>`;
    } else {
      const items = hub.troubleshoot.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.map(item => `
        <article class="fun-card ts-card fun-${item.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(item.topic)}</span><span class="subj-pill ${item.subject}">${item.subject === "math" ? "Toán 7" : "KHTN 7"}</span></div>
          <div class="ts-box ts-wrong"><span>✕ Dễ nhầm</span><p>${formatMathHtml(item.wrong)}</p></div>
          <div class="ts-box ts-right"><span>✓ Hiểu đúng</span><p>${formatMathHtml(item.right)}</p></div>
          <div class="ts-tip"><b>Mẹo nhớ:</b> ${formatMathHtml(item.tip)}</div>
        </article>`).join("")}</div>`;
    }

    return `<section class="fun-view">
      <div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Kiến thức nền · Tư duy & Đời sống</span></div>
      <div class="fun-hero">
        <div><p class="eyebrow">MẸO & TRÒ CHƠI NHỎ GẮN VỚI KIẾN THỨC NỀN</p><h1>Học vui hơn khi chơi cùng Toán & Khoa học.</h1><p>Trải nghiệm 4 trò chơi tương tác cho cả 2 môn, đọc chuyện vui, khám phá mẹo giải nhanh, tình huống đời sống và góc gỡ rối kiến thức khó lớp 7.</p></div>
        <img src="${MASCOT_SRC}" alt="Nem khám phá mẹo và đố vui" />
      </div>
      <div class="fun-tabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" aria-selected="${state.funTab === t.id}" class="fun-tab ${state.funTab === t.id ? "active" : ""}" data-action="fun-tab" data-tab="${t.id}"><span>${t.icon}</span> ${t.label}</button>`).join("")}</div>
      ${state.funTab !== "games" ? `<div class="subject-picker"><span class="eyebrow">LỌC MÔN</span>${subjFilters.map(f => `<button type="button" class="exam-subject ${state.funSubject === f.id ? "selected" : ""}" data-action="fun-subject" data-subject="${f.id}">${f.label}</button>`).join("")}</div>` : ""}
      ${bodyHtml}
    </section>`;
  }

  function periodicTemplate() {
    const elements = data.elements || [];
    const q = state.periodicQuery.trim().toLowerCase();
    const matches = el => {
      if (state.periodicCoreOnly && el.atomicNumber > 20) return false;
      if (state.periodicFamily !== "all" && el.family !== state.periodicFamily) return false;
      if (!q) return true;
      return String(el.atomicNumber) === q ||
        el.symbol.toLowerCase().includes(q) ||
        el.name.toLowerCase().includes(q) ||
        (el.viName && el.viName.toLowerCase().includes(q));
    };
    const matchedIds = new Set(elements.filter(matches).map(el => el.atomicNumber));
    const selected = elements.find(el => el.atomicNumber === state.selectedElementZ) || elements[0];
    const famInfo = FAMILY_META[selected?.family] || { label: selected?.family || "", group: "" };
    const filterKeys = ["all", "nonmetal", "noble", "alkali", "alkaline", "metalloid", "halogen", "metal", "transition", "lanthanoid", "actinoid"];
    const filterBtns = filterKeys.map(key => `<button type="button" class="exam-subject ${state.periodicFamily === key ? "selected" : ""}" data-action="periodic-family" data-family="${key}">${FAMILY_META[key].label}</button>`).join("");
    const cells = elements.map(el => {
      const dim = !matchedIds.has(el.atomicNumber);
      const active = selected && el.atomicNumber === selected.atomicNumber;
      return `<button type="button" class="el-cell fam-${el.family} ${active ? "is-selected" : ""} ${dim ? "is-dim" : ""}" style="grid-column:${el.col};grid-row:${el.row}" data-action="select-element" data-z="${el.atomicNumber}" title="${escapeHtml(`${el.atomicNumber}. ${el.name}${el.viName ? ` (${el.viName})` : ""}`)}"><span class="el-z">${el.atomicNumber}</span><strong class="el-sym">${escapeHtml(el.symbol)}</strong><span class="el-name">${escapeHtml(el.name)}</span></button>`;
    }).join("");
    const detail = selected ? `
      <div class="el-detail-card fam-${selected.family}">
        <div class="el-detail-badge"><span>Z = ${selected.atomicNumber}</span><strong>${escapeHtml(selected.symbol)}</strong><small>${escapeHtml(famInfo.label)}</small></div>
        <div class="el-detail-body">
          <h2>${escapeHtml(selected.name)}${selected.viName && selected.viName.toLowerCase() !== selected.name.toLowerCase() ? ` <em>(${escapeHtml(selected.viName)})</em>` : ""}</h2>
          <div class="el-detail-grid">
            <div><span>Số hiệu nguyên tử</span><strong>${selected.atomicNumber}</strong></div>
            <div><span>Số proton / electron</span><strong>${selected.atomicNumber} p · ${selected.atomicNumber} e</strong></div>
            <div><span>Chu kì</span><strong>Chu kì ${selected.period}</strong></div>
            <div><span>Nhóm</span><strong>${selected.group ? `Nhóm ${selected.group}` : "Họ " + (selected.atomicNumber <= 71 ? "Lanthanoid" : "Actinoid")}</strong></div>
            <div><span>Phân loại</span><strong>${escapeHtml(famInfo.group)} (${escapeHtml(famInfo.label)})</strong></div>
            <div><span>Trọng tâm lớp 7</span><strong>${selected.atomicNumber <= 20 ? "Nên nhớ (Z ≤ 20)" : "Tham khảo mở rộng"}</strong></div>
          </div>
        </div>
        <div class="el-detail-cta"><button type="button" class="small-primary" data-action="open-lesson" data-unit="s-atoms">Học bài Nguyên tử →</button></div>
      </div>` : "";
    return `<section class="periodic-view">
      <div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>${matchedIds.size} / ${elements.length} nguyên tố đang khớp</span></div>
      <div class="lesson-heading"><div><p class="eyebrow">TRA CỨU KHOA HỌC TỰ NHIÊN 7</p><h1>Bảng tuần hoàn các nguyên tố hóa học</h1><p>Bấm vào từng ô nguyên tố để xem số proton, chu kì, nhóm và phân loại kim loại / phi kim / khí hiếm.</p></div><span class="lesson-big-icon is-sci">⚛</span></div>
      ${detail}
      <div class="periodic-toolbar">
        <input id="periodicSearch" class="periodic-search" type="search" placeholder="Tìm theo kí hiệu (O, Fe), tên (Carbon, Sắt) hoặc số hiệu (1–118)..." value="${escapeHtml(state.periodicQuery)}" autocomplete="off">
        <button type="button" class="exam-subject ${state.periodicCoreOnly ? "selected" : ""}" data-action="toggle-core-elements">✦ Chỉ 20 nguyên tố đầu (Lớp 7)</button>
      </div>
      <div class="subject-picker periodic-filters">${filterBtns}</div>
      <div class="periodic-grid-wrap"><div class="periodic-grid" role="grid" aria-label="Bảng tuần hoàn 118 nguyên tố">${cells}</div></div>
    </section>`;
  }

  function examsTemplate() {
    const filters = [{ id: "all", label: "Tất cả bộ đề" }, { id: "math", label: "Toán" }, { id: "science", label: "Khoa học tự nhiên" }, { id: "mixed", label: "Liên môn" }];
    const visibleExams = data.exams.filter(exam => state.examFilter === "all" || (state.examFilter === "mixed" ? exam.subjectIds.length > 1 : exam.subjectIds.length === 1 && exam.subjectIds[0] === state.examFilter));
    const history = progress.examAttempts || {};
    const cards = visibleExams.map((exam, index) => {
      const record = history[exam.id];
      const subjectsLabel = exam.subjectIds.length > 1 ? "Toán + Khoa học tự nhiên" : data.subjects.find(subject => subject.id === exam.subjectIds[0]).title;
      return `<article class="exam-card exam-tone-${index % 4}"><div class="exam-card-top"><span class="exam-index">${String(index + 1).padStart(2, "0")}</span><span class="exam-duration">${exam.duration}</span></div><p class="exam-category">${escapeHtml(exam.category)}</p><h2>${escapeHtml(exam.title)}</h2><p>${escapeHtml(exam.description)}</p><div class="exam-card-foot"><span>${subjectsLabel}${record ? ` · Đã làm ${record.attempts} lượt · tốt nhất ${record.bestPercent}%` : " · Chưa làm"}</span><button type="button" class="small-primary" data-action="start-exam" data-exam="${exam.id}">Bắt đầu <span>→</span></button></div></article>`;
    }).join("");
    return `<section class="exams-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>${data.exams.length} bộ đề · ${allBank().length} câu hỏi</span></div><div class="exams-hero"><div><p class="eyebrow">ÔN TẬP MỖI NGÀY CÙNG NEM</p><h1>Mỗi ngày, một lượt vững kiến thức.</h1><p>Chọn đề theo môn, chương hoặc học kì. Mỗi lượt tự trộn câu từ ngân hàng ${allBank().length} câu; em nhận gợi ý và lời giải sau khi trả lời.</p></div><img src="${MASCOT_SRC}" alt="Nem đồng hành khi ôn tập" /></div>
      <div class="subject-picker"><span class="eyebrow">LỌC BỘ ĐỀ</span>${filters.map(filter => `<button type="button" data-action="exam-filter" data-filter="${filter.id}" aria-pressed="${state.examFilter === filter.id}" class="exam-subject ${state.examFilter === filter.id ? "selected" : ""}">${filter.label}</button>`).join("")}</div>
      <div class="exam-grid">${cards || `<div class="empty-exams">Chưa có bộ đề trong mục này.</div>`}</div>
      <div class="exam-mix-note"><span>✦</span><div><strong>Câu hỏi và cách làm đa dạng</strong><p>Trắc nghiệm, đúng/sai, chọn nhiều đáp án, tính toán nhập số (hỗ trợ cả phân số và số thập phân), câu nhận biết–thông hiểu–vận dụng.</p></div></div></section>`;
  }

  function expectsFraction(question) {
    return question.type === "number" && Array.isArray(question.answer) && question.answer.some(ans => String(ans).includes("/"));
  }

  function quizTemplate() {
    const run = state.run;
    if (!run) { state.page = "home"; return homeTemplate(); }
    const q = run.items[run.index];
    const answered = run.checked;
    const total = run.items.length;
    const progressPercent = Math.round((run.index + (answered ? 1 : 0)) / total * 100);
    const typeLabel = { choice: "CHỌN MỘT ĐÁP ÁN", tf: "ĐÚNG HAY SAI?", multi: "CHỌN TẤT CẢ ĐÁP ÁN ĐÚNG", number: "NHẬP KẾT QUẢ" }[q.type];
    let controls = "";
    if (q.type === "number") {
      const isFrac = expectsFraction(q);
      controls = `<div class="number-answer"><label for="numberInput">Đáp án của em${isFrac ? " (nhập phân số như 3/5 hoặc số thập phân)" : ""}</label><div><input id="numberInput" inputmode="${isFrac ? "text" : "decimal"}" autocomplete="off" placeholder="${isFrac ? "Ví dụ: 3/5 hoặc 0,6" : "Ví dụ: 12 hoặc 1,5"}" value="${escapeHtml(run.textAnswer)}" ${answered ? "disabled" : ""}><span>${q.unit ? escapeHtml(q.unit) : ""}</span></div></div>`;
    } else {
      controls = `<div class="answer-options ${q.type === "tf" ? "tf-options" : ""} ${q.type === "multi" ? "multi-options" : ""}">${q.options.map((option, index) => {
        const chosen = q.type === "multi" ? run.selected.includes(index) : run.selected === index;
        let cls = chosen ? "chosen" : "";
        if (answered && isCorrectChoice(q, index)) cls += " correct";
        if (answered && chosen && !isCorrectChoice(q, index)) cls += " incorrect";
        return `<button type="button" class="answer-choice ${cls}" data-action="select-answer" data-answer="${index}" ${answered ? "disabled" : ""}><span class="choice-mark">${q.type === "multi" ? (chosen ? "✓" : "") : String.fromCharCode(65 + index)}</span><span class="choice-text">${formatMathHtml(option)}</span></button>`;
      }).join("")}</div>`;
    }
    const correct = answered && evaluateAnswer(q, run);
    const feedback = answered ? `<div class="feedback-box ${correct ? "is-correct" : "needs-review"}"><strong>${correct ? "Chính xác!" : "Mình cùng xem cách làm nhé."}</strong><p>${formatMathHtml(q.explanation)}</p>${!correct ? `<p class="answer-reveal"><b>Đáp án:</b> ${formatMathHtml(answerText(q))}</p>` : ""}</div>` : "";
    const hint = run.showHint && !answered ? `<div class="hint-box"><span>Gợi ý</span><div>${formatMathHtml(q.hint)}</div></div>` : "";
    return `<section class="quiz-view"><div class="view-back"><button type="button" class="back-button" data-action="leave-quiz">← ${run.mode === "exam" ? "Thoát đề" : "Về hành trình"}</button><span class="quiz-context">${escapeHtml(q.subjectTitle)} ${q.unitTitle ? `· ${escapeHtml(q.unitTitle)}` : ""}</span></div><div class="quiz-progress-head"><div><p class="eyebrow">${run.mode === "exam" ? "PHIÊN KIỂM TRA" : run.mode === "daily" ? "THỬ THÁCH HẰNG NGÀY" : "LUYỆN TẬP THEO CHỦ ĐỀ"}</p><h1>${escapeHtml(run.title)}</h1></div><span class="question-count">Câu <strong>${run.index + 1}</strong> / ${total}</span></div><div class="progress-track"><span style="width:${progressPercent}%"></span></div>
      <div class="quiz-card"><div class="question-topline"><span class="question-type">${typeLabel}</span><span class="level-tag">${escapeHtml(q.level || "Tổng hợp")}</span></div><h2>${formatMathHtml(q.prompt)}</h2>${controls}${hint}${feedback}<div class="quiz-actions">${!answered ? `<button type="button" class="hint-button" data-action="toggle-hint">${run.showHint ? "Ẩn gợi ý" : "✦ Xem gợi ý"}</button><button type="button" class="primary-button" data-action="check-answer" ${canCheck(q, run) ? "" : "disabled"}>Chốt đáp án <span>→</span></button>` : `<button type="button" class="primary-button" data-action="next-question">${run.index === total - 1 ? "Xem kết quả" : "Câu tiếp theo"} <span>→</span></button>`}</div></div><div class="quiz-footline"><span>✦ Trả lời xong sẽ hiện lời giải từng bước.</span><span>${run.score} câu đúng tính đến lúc này</span></div></section>`;
  }

  function isCorrectChoice(question, index) {
    return question.type === "multi" ? question.answer.includes(index) : question.answer === index;
  }
  function normalizeNumber(value) {
    return String(value).trim().toLowerCase().replace(/\s+/g, "").replace(/[−–—]/g, "-").replace(/,/g, ".").replace(/[°º]/g, "").replace(/^\+/, "");
  }
  function parseNumericValue(str) {
    const clean = normalizeNumber(str);
    if (!clean) return NaN;
    if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(clean)) {
      const [num, den] = clean.split("/").map(Number);
      return den === 0 ? NaN : num / den;
    }
    if (/^-?\d+(\.\d+)?$/.test(clean)) return Number(clean);
    return NaN;
  }
  function evaluateAnswer(question, run) {
    if (question.type === "number") {
      const userNorm = normalizeNumber(run.textAnswer);
      const userVal = parseNumericValue(run.textAnswer);
      return question.answer.some(answer => {
        if (normalizeNumber(answer) === userNorm) return true;
        const ansVal = parseNumericValue(answer);
        return Number.isFinite(userVal) && Number.isFinite(ansVal) && Math.abs(userVal - ansVal) <= 1e-6;
      });
    }
    if (question.type === "multi") {
      return question.answer.length === run.selected.length &&
        [...question.answer].sort((a, b) => a - b).every((value, i) => value === [...run.selected].sort((a, b) => a - b)[i]);
    }
    return question.answer === run.selected;
  }
  function answerText(question) {
    if (question.type === "number") return `${question.answer.join(" hoặc ")}${question.unit ? ` ${question.unit}` : ""}`;
    if (question.type === "multi") return question.answer.map(index => question.options[index]).join("; ");
    return question.options[question.answer];
  }
  function canCheck(question, run) {
    return question.type === "number" ? Boolean(run.textAnswer.trim())
      : question.type === "multi" ? run.selected.length > 0
      : Number.isInteger(run.selected) && run.selected >= 0;
  }

  function resultTemplate() {
    const run = state.run;
    if (!run) { state.page = "home"; return homeTemplate(); }
    const result = run.result || { score: run.score, total: run.items.length, stars: run.stars, wrong: run.wrong || [] };
    const rate = percent(result.score, result.total);
    const title = rate >= 90 ? "Em làm thật xuất sắc!" : rate >= 70 ? "Tiến bộ rất rõ rồi!" : "Mỗi lần thử là thêm một lần hiểu.";
    const wrongList = result.wrong?.length ? `<details class="wrong-review"><summary>Xem lại ${result.wrong.length} câu cần ôn</summary><ul>${result.wrong.map(question => `<li><b>${escapeHtml(question.unitTitle)}:</b> ${formatMathHtml(question.prompt)}<br><span>${formatMathHtml(question.explanation)}</span></li>`).join("")}</ul></details>` : `<div class="perfect-note">Không có câu nào cần xem lại. Tuyệt lắm!</div>`;
    return `<section class="result-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Về hành trình</button><span>Kết quả của em</span></div><div class="result-card"><div class="result-illustration"><img src="${MASCOT_SRC}" alt="Nem chúc mừng kết quả học tập" /></div><div class="result-copy"><p class="eyebrow">HOÀN THÀNH ${run.mode === "exam" ? "ĐỀ KIỂM TRA" : "CHẶNG HỌC"}</p><h1>${title}</h1><p class="result-summary">${escapeHtml(run.title)} · ${result.score}/${result.total} câu đúng</p><div class="score-ring" style="--score:${rate}%"><div><strong>${rate}%</strong><span>kết quả</span></div></div><div class="result-stars">${"★".repeat(result.stars || 0)}${"☆".repeat(3 - (result.stars || 0))}<span>${result.stars ? `+${result.stars} sao` : "Đạt từ 55% để nhận sao"}</span></div><div class="result-buttons"><button type="button" class="primary-button" data-action="retry-run">Làm lại lượt này</button><button type="button" class="outline-button" data-action="home">Về hành trình</button></div></div></div>${wrongList}</section>`;
  }

  function openUnit(id, page) {
    const subject = data.subjects.find(item => item.units.some(unit => unit.id === id));
    if (!subject) return;
    state.subjectId = subject.id; state.unitId = id; state.slide = 0; state.run = null; state.page = page;
    render();
  }
  function pickBalanced(subjects, count, unitIds = null) {
    const lanes = shuffle(subjects).map(subject => ({ subject, units: shuffle(subject.units.filter(unit => !unitIds || unitIds.includes(unit.id))) }));
    const picks = [];
    let laneIndex = 0;
    while (picks.length < count) {
      let added = false;
      for (const lane of lanes) {
        const unit = lane.units[laneIndex];
        if (!unit || picks.length >= count) continue;
        const questionIndex = Math.floor(Math.random() * unit.questions.length);
        const q = unit.questions[questionIndex];
        if (q) { picks.push({ ...q, id: `${unit.id}-${questionIndex}`, unitId: unit.id, unitTitle: unit.title, subjectId: lane.subject.id, subjectTitle: lane.subject.title }); added = true; }
      }
      if (!added) break;
      laneIndex += 1;
    }
    const pool = subjects.flatMap(subject => subject.units.filter(unit => !unitIds || unitIds.includes(unit.id)).flatMap(unit => unit.questions.map((question, index) => ({ ...question, id: `${unit.id}-${index}`, unitId: unit.id, unitTitle: unit.title, subjectId: subject.id, subjectTitle: subject.title }))));
    const selectedIds = new Set(picks.map(item => item.id));
    const rest = shuffle(pool.filter(item => !selectedIds.has(item.id)));
    for (const question of rest) { if (picks.length >= count) break; picks.push(question); }
    return shuffle(picks.slice(0, count));
  }
  function startRun(items, mode, title, examId = "") {
    state.run = { items, mode, title, examId, index: 0, selected: [], textAnswer: "", checked: false, showHint: false, score: 0, wrong: [], stars: 0 };
    state.page = mode === "exam" ? "exam" : "quiz";
    progress.sessions += 1; saveProgress(); render();
  }
  function openExam(examId) {
    const exam = data.exams.find(item => item.id === examId);
    if (!exam) return;
    const subjects = data.subjects.filter(subject => exam.subjectIds.includes(subject.id));
    startRun(pickBalanced(subjects, exam.count, exam.unitIds), "exam", `${exam.title} · ${exam.count} câu`, exam.id);
  }
  function finishRun() {
    const run = state.run;
    const rate = percent(run.score, run.items.length);
    run.stars = rate >= 90 ? 3 : rate >= 75 ? 2 : rate >= 55 ? 1 : 0;
    run.result = { score: run.score, total: run.items.length, stars: run.stars, wrong: [...run.wrong] };
    progress.stars += run.stars;
    if (run.mode === "unit") {
      const unitId = run.items[0]?.unitId;
      if (unitId) {
        if (rate >= 70) progress.completed = [...new Set([...progress.completed, unitId])];
        const prior = progress.best[unitId];
        if (!prior || rate > prior.percent) progress.best[unitId] = { score: run.score, total: run.items.length, percent: rate };
      }
    }
    if (run.mode === "exam" && run.examId) {
      progress.examAttempts ||= {};
      const previous = progress.examAttempts[run.examId] || { attempts: 0, bestPercent: 0 };
      progress.examAttempts[run.examId] = { attempts: previous.attempts + 1, bestPercent: Math.max(previous.bestPercent, rate), latestPercent: rate };
    }
    progress.lastDay = new Date().toISOString().slice(0, 10);
    playTone("complete");
    saveProgress(); state.page = "result"; render();
  }

  appView.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "home") { state.page = "home"; state.run = null; render(); }
    else if (action === "open-exams") { state.page = "exams"; state.run = null; render(); }
    else if (action === "open-periodic") { state.page = "periodic"; state.run = null; render(); }
    else if (action === "open-fun") { state.page = "fun"; state.run = null; render(); }
    else if (action === "fun-tab") { state.funTab = button.dataset.tab; render(); }
    else if (action === "fun-subject") { state.funSubject = button.dataset.subject; render(); }
    else if (action === "toggle-riddle") { const id = button.dataset.riddle; state.revealedRiddles[id] = !state.revealedRiddles[id]; if (state.revealedRiddles[id]) playTone("pop"); render(); }
    else if (action === "fun-game") { state.funGame = button.dataset.game; playTone("pop"); render(); }
    else if (action === "sprint-pick" && state.mathSprint && state.mathSprint.picked === null) {
      const idx = Number(button.dataset.choice);
      const q = state.mathSprint.items[state.mathSprint.index];
      state.mathSprint.picked = idx;
      if (idx === q.answer) {
        state.mathSprint.score += 1;
        state.mathSprint.streak += 1;
        state.mathSprint.bestStreak = Math.max(state.mathSprint.bestStreak, state.mathSprint.streak);
        playTone(true);
      } else {
        state.mathSprint.streak = 0;
        playTone(false);
      }
      render();
    }
    else if (action === "sprint-next" && state.mathSprint) {
      if (state.mathSprint.index >= state.mathSprint.items.length - 1) {
        state.mathSprint.done = true;
        playTone("complete");
      } else {
        state.mathSprint.index += 1;
        state.mathSprint.picked = null;
      }
      render();
    }
    else if (action === "sprint-restart") { state.mathSprint = createMathSprint(); playTone("pop"); render(); }
    else if (action === "chem-pick-name" && state.chemMatch) {
      const z = Number(button.dataset.z);
      state.chemMatch.wrongPair = null;
      state.chemMatch.selectedName = z;
      if (state.chemMatch.selectedSym !== null) {
        state.chemMatch.moves += 1;
        if (state.chemMatch.selectedSym === z) {
          state.chemMatch.matched.push(z);
          state.chemMatch.selectedName = null;
          state.chemMatch.selectedSym = null;
          state.chemMatch.message = "Chính xác! Tiếp tục ghép cặp tiếp theo nhé.";
          playTone(true); if (state.chemMatch.matched.length === state.chemMatch.names.length) window.setTimeout(() => playTone("complete"), 700);
        } else {
          state.chemMatch.wrongPair = { name: z, sym: state.chemMatch.selectedSym };
          state.chemMatch.selectedName = null;
          state.chemMatch.selectedSym = null;
          state.chemMatch.message = "Chưa đúng rồi! Hãy xem kĩ tên và kí hiệu hóa học rồi thử lại.";
          playTone(false);
        }
      }
      render();
    }
    else if (action === "chem-pick-sym" && state.chemMatch) {
      const z = Number(button.dataset.z);
      state.chemMatch.wrongPair = null;
      state.chemMatch.selectedSym = z;
      if (state.chemMatch.selectedName !== null) {
        state.chemMatch.moves += 1;
        if (state.chemMatch.selectedName === z) {
          state.chemMatch.matched.push(z);
          state.chemMatch.selectedName = null;
          state.chemMatch.selectedSym = null;
          state.chemMatch.message = "Chính xác! Tiếp tục ghép cặp tiếp theo nhé.";
          playTone(true); if (state.chemMatch.matched.length === state.chemMatch.names.length) window.setTimeout(() => playTone("complete"), 700);
        } else {
          state.chemMatch.wrongPair = { name: state.chemMatch.selectedName, sym: z };
          state.chemMatch.selectedName = null;
          state.chemMatch.selectedSym = null;
          state.chemMatch.message = "Chưa đúng rồi! Hãy xem kĩ tên và kí hiệu hóa học rồi thử lại.";
          playTone(false);
        }
      }
      render();
    }
    else if (action === "chem-restart") { state.chemMatch = createChemMatch(); playTone("pop"); render(); }
    else if (action === "lab-mode") { state.soundLab.mode = button.dataset.mode; playTone("pop"); render(); }
    else if (action === "lab-medium") { state.soundLab.medium = button.dataset.medium; playTone("pop"); render(); }
    else if (action === "lab-pick" && state.soundLab.feedback === null) {
      const idx = Number(button.dataset.choice);
      state.soundLab.feedback = idx;
      playTone(idx === state.soundLab.challenge.answer);
      render();
    }
    else if (action === "lab-next") {
      state.soundLab.challenge = nextLabChallenge(state.soundLab.challenge?.prompt || "");
      state.soundLab.feedback = null;
      playTone("pop");
      render();
    }
    else if (action === "kaprekar-random") {
      let n = 1111;
      while (/^(\d)\1{3}$/.test(String(n))) n = Math.floor(1000 + Math.random() * 9000);
      state.kaprekarInput = String(n);
      playTone("pop");
      render();
    }
    else if (action === "exam-filter") { state.examFilter = button.dataset.filter; render(); }
    else if (action === "periodic-family") { state.periodicFamily = button.dataset.family; render(); }
    else if (action === "toggle-core-elements") { state.periodicCoreOnly = !state.periodicCoreOnly; render(); }
    else if (action === "select-element") { state.selectedElementZ = Number(button.dataset.z); playTone("pop"); render(); }
    else if (action === "select-subject") { state.subjectId = button.dataset.subject; state.page = "home"; render(); }
    else if (action === "open-lesson") openUnit(button.dataset.unit, "lesson");
    else if (action === "start-unit") {
      const subject = data.subjects.find(item => item.units.some(unit => unit.id === button.dataset.unit));
      const unit = subject?.units.find(item => item.id === button.dataset.unit);
      if (unit) startRun(shuffle(unit.questions.map((question, index) => ({ ...question, id: `${unit.id}-${index}`, unitId: unit.id, unitTitle: unit.title, subjectId: subject.id, subjectTitle: subject.title }))), "unit", unit.title);
    }
    else if (action === "slide-prev" && state.slide > 0) { state.slide -= 1; render(); }
    else if (action === "slide-next" && state.slide < selectedUnit().slides.length - 1) { state.slide += 1; render(); }
    else if (action === "slide-to") { state.slide = Number(button.dataset.slide); render(); }
    else if (action === "start-daily") startRun(pickBalanced(data.subjects, 10), "daily", "Thử thách 10 phút");
    else if (action === "start-exam") openExam(button.dataset.exam);
    else if (action === "select-answer" && state.run && !state.run.checked) {
      const q = state.run.items[state.run.index]; const index = Number(button.dataset.answer);
      if (q.type === "multi") state.run.selected = state.run.selected.includes(index) ? state.run.selected.filter(item => item !== index) : [...state.run.selected, index];
      else state.run.selected = index;
      render();
    }
    else if (action === "toggle-hint" && state.run) { state.run.showHint = !state.run.showHint; render(); }
    else if (action === "check-answer" && state.run && canCheck(state.run.items[state.run.index], state.run)) {
      const run = state.run; const question = run.items[run.index]; run.checked = true;
      if (evaluateAnswer(question, run)) { run.score += 1; playTone(true); }
      else { run.wrong.push(question); playTone(false); }
      render();
    }
    else if (action === "next-question" && state.run) {
      if (state.run.index >= state.run.items.length - 1) finishRun();
      else { state.run.index += 1; state.run.selected = []; state.run.textAnswer = ""; state.run.checked = false; state.run.showHint = false; render(); }
    }
    else if (action === "leave-quiz") {
      requestLeaveIfNeeded(() => { state.page = "home"; state.run = null; render(); });
    }
    else if (action === "retry-run" && state.run) {
      const { mode, title, examId, items } = state.run;
      if (mode === "exam" && examId) openExam(examId);
      else if (mode === "daily") startRun(pickBalanced(data.subjects, 10), mode, title);
      else startRun(shuffle(items), mode, title);
    }
  });

  appView.addEventListener("input", event => {
    if (event.target.id === "numberInput" && state.run) {
      state.run.textAnswer = event.target.value;
      const check = appView.querySelector('[data-action="check-answer"]');
      if (check) check.disabled = !canCheck(state.run.items[state.run.index], state.run);
    } else if (event.target.id === "periodicSearch") {
      state.periodicQuery = event.target.value;
      const pos = event.target.selectionStart;
      render();
      const input = document.getElementById("periodicSearch");
      if (input) { input.focus(); input.setSelectionRange(pos, pos); }
    } else if (event.target.id === "kaprekarInput") {
      state.kaprekarInput = event.target.value.replace(/\D/g, "").slice(0, 4);
      const pos = event.target.selectionStart;
      render();
      const input = document.getElementById("kaprekarInput");
      if (input) { input.focus(); input.setSelectionRange(pos, pos); }
    } else if (event.target.id === "labTimeSlider") {
      state.soundLab.time = Math.max(0.1, Math.min(4.0, Number(event.target.value) || 1.0));
      render();
      const slider = document.getElementById("labTimeSlider");
      if (slider) slider.focus();
    }
  });

  appView.addEventListener("keydown", event => {
    if (event.target.id === "numberInput" && event.key === "Enter") {
      event.preventDefault();
      appView.querySelector('[data-action="check-answer"]')?.click();
    }
  });

  document.querySelectorAll(".top-nav [data-action]").forEach(button => button.addEventListener("click", () => {
    const target = button.dataset.action;
    requestLeaveIfNeeded(() => {
      state.run = null;
      if (target === "home") state.page = "home";
      else if (target === "open-periodic") state.page = "periodic";
      else if (target === "open-fun") state.page = "fun";
      else state.page = "exams";
      render();
    });
  }));

  document.querySelector(".brand")?.addEventListener("click", event => {
    event.preventDefault();
    requestLeaveIfNeeded(() => { state.page = "home"; state.run = null; render(); });
  });

  const confirmDialog = document.getElementById("confirmDialog");
  document.getElementById("confirmStay")?.addEventListener("click", () => { pendingLeaveAction = null; confirmDialog?.close(); });
  document.getElementById("confirmCancelX")?.addEventListener("click", () => { pendingLeaveAction = null; confirmDialog?.close(); });
  document.getElementById("confirmLeave")?.addEventListener("click", () => {
    const fn = pendingLeaveAction;
    pendingLeaveAction = null;
    confirmDialog?.close();
    if (fn) fn();
  });

  let sharedAudioCtx = null;
  let voiceCorrect = null;
  let voiceWrong = null;
  function getVoiceClip(isCorrect) {
    try {
      if (isCorrect) {
        if (!voiceCorrect) { voiceCorrect = new Audio(VOICE_CORRECT_SRC); voiceCorrect.preload = "auto"; voiceCorrect.volume = 1.0; }
        return voiceCorrect;
      }
      if (!voiceWrong) { voiceWrong = new Audio(VOICE_WRONG_SRC); voiceWrong.preload = "auto"; voiceWrong.volume = 1.0; }
      return voiceWrong;
    } catch { return null; }
  }
  function getAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx || sharedAudioCtx.state === "closed") sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume().catch(() => {});
    return sharedAudioCtx;
  }
  function playSynth(kind) {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime + 0.01;
      const playVoice = (freq, start, dur, peak, type = "triangle", shimmer = true) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(peak, start + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
        if (shimmer) {
          const over = ctx.createOscillator();
          const og = ctx.createGain();
          over.type = "sine";
          over.frequency.setValueAtTime(freq * 2, start);
          og.gain.setValueAtTime(0.0001, start);
          og.gain.exponentialRampToValueAtTime(peak * 0.34, start + 0.012);
          og.gain.exponentialRampToValueAtTime(0.0001, start + dur * 0.78);
          over.connect(og);
          og.connect(ctx.destination);
          over.start(start);
          over.stop(start + dur + 0.02);
        }
      };
      if (kind === "correct") {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playVoice(f, now + i * 0.068, 0.22, 0.2, "triangle", true));
      } else if (kind === "wrong") {
        [392, 329.63].forEach((f, i) => playVoice(f, now + i * 0.11, 0.2, 0.14, "triangle", false));
      } else if (kind === "pop") {
        playVoice(783.99, now, 0.1, 0.13, "sine", true);
        playVoice(1046.5, now + 0.055, 0.14, 0.14, "triangle", true);
      } else {
        const melody = [523.25, 659.25, 783.99, 1046.5, 1318.51];
        melody.forEach((f, i) => playVoice(f, now + i * 0.085, i === melody.length - 1 ? 0.45 : 0.22, 0.22, "triangle", true));
        [523.25, 659.25, 783.99, 1046.5].forEach(f => playVoice(f, now + 0.44, 0.55, 0.1, "sine", false));
      }
    } catch {}
  }
  function playTone(result) {
    if (!progress.sound) return;
    if (result === true || result === "correct" || result === false || result === "wrong") {
      const isRight = result === true || result === "correct";
      try {
        if (voiceCorrect) { voiceCorrect.pause(); voiceCorrect.currentTime = 0; }
        if (voiceWrong) { voiceWrong.pause(); voiceWrong.currentTime = 0; }
        const clip = getVoiceClip(isRight);
        if (clip) {
          clip.currentTime = 0;
          const p = clip.play();
          if (p && typeof p.catch === "function") p.catch(() => playSynth(isRight ? "correct" : "wrong"));
          return;
        }
      } catch {}
      playSynth(isRight ? "correct" : "wrong");
      return;
    }
    playSynth(result === "pop" ? "pop" : "complete");
  }

  document.getElementById("soundToggle").addEventListener("click", () => { progress.sound = !progress.sound; saveProgress(); setHeader(); if (progress.sound) playTone("pop"); });
  document.getElementById("installButton").addEventListener("click", async () => {
    if (installPrompt) { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; setHeader(); }
    else document.getElementById("installDialog").showModal();
  });
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; setHeader(); });
  window.addEventListener("appinstalled", () => { installPrompt = null; installed = true; setHeader(); });
  if ("serviceWorker" in navigator && location.protocol !== "file:" && !window.__NEM_STANDALONE_PREVIEW__) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
  }
  render();
})();
