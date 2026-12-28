(() => {
  "use strict";
  const data = window.GRADE7;
  const mistakes = window.NEM_MISTAKES;
  const english = window.NemTiengAnh;
  const lich = window.LichHoc;
  const appView = document.getElementById("appView");
  const STORAGE = "nem-kham-pha-7-progress-v1";
  const DAILY_STORAGE = "nem-kham-pha-7-bai-hom-nay-v1";
  const MASCOT_SRC = "./assets/nem-chibi.png";
  const VOICE_CORRECT_SRC = "./assets/chinh-xac.mp3";
  const VOICE_WRONG_SRC = "./assets/chua-dung-roi.mp3";
  const blankProgress = () => ({ stars: 0, best: {}, completed: [], sessions: 0, sound: true, music: true, lastDay: "", examAttempts: {}, ngayHoc: [], daGap: [], nangCao: {}, phieuLuu: {}, tram: {}, nhatKy: {} });
  let progress = loadProgress();
  let saoCu = progress.stars;
  let state = {
    page: "home",
    ky: 0, // học kì đang xem trên bản đồ; 0 là kì đang học
    subjectId: "math",
    unitId: "",
    slide: 0,
    run: null,
    examFilter: "all",
    periodicQuery: "",
    periodicFamily: "all",
    periodicCoreOnly: false,
    selectedElementZ: 1,
    mapId: "",
    storyId: "",
    dictQuery: "",
    funTab: "games",
    funGame: "math-sprint",
    funKind: "all",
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
    let luu; try { luu = { ...blankProgress(), ...JSON.parse(localStorage.getItem(STORAGE) || "{}") }; } catch { luu = blankProgress(); }
    luu.nhatKy = window.BaoCao.sach(luu.nhatKy);
    return luu;
  }
  function saveProgress() {
    // Mọi chỗ cộng sao đều lưu qua đây, nên ghi số sao mới vào sổ hằng ngày tại một chỗ này.
    window.BaoCao.sao(progress.nhatKy, progress.stars - saoCu); saoCu = progress.stars;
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
    const frac = `<span class="math-frac"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;
    // Giữ dấu trừ dính liền phân số khi xuống dòng.
    return sign ? `<span class="math-signed">${signHtml}${frac}</span>` : frac;
  }

  function formatMathHtml(value) {
    let s = english.allowTags(escapeHtml(value));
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
    s = s.replace(/(^|[\s(|=:;,×·+−–-])([−-])?(\d+(?:,\d+)?)\/([−-])?(\d+(?:,\d+)?)(?=$|[\s)|.,;:!?%°º×·+−–-])/g, (match, pre, s1, num, s2, den) => {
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
  // Trộn vị trí các lựa chọn của một câu; correctSlot (nếu có) là vị trí dành cho đáp án đúng.
  // Trả về bản sao, không sửa ngân hàng câu hỏi gốc.
  function mixOptions(question, correctSlot = null) {
    if (question.type === "order") return english.question.mix(question);
    if (question.type !== "choice" && question.type !== "multi") return question;
    let order = shuffle(question.options.map((_, index) => index));
    if (question.type === "choice" && correctSlot !== null) {
      order = order.filter(index => index !== question.answer);
      order.splice(correctSlot, 0, question.answer);
    }
    return {
      ...question,
      options: order.map(index => question.options[index]),
      answer: question.type === "multi"
        ? question.answer.map(index => order.indexOf(index)).sort((a, b) => a - b)
        : order.indexOf(question.answer)
    };
  }
  // Chia đều vị trí đáp án đúng (A, B, C, D) giữa các câu chọn một đáp án trong cùng một lượt.
  // Câu Đúng/Sai giữ nguyên thứ tự quen thuộc.
  function mixRunAnswers(items) {
    const decks = {};
    return items.map(question => {
      if (question.type !== "choice") return mixOptions(question);
      const size = question.options.length;
      if (!decks[size]?.length) decks[size] = shuffle(Array.from({ length: size }, (_, index) => index));
      return mixOptions(question, decks[size].pop());
    });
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
  // Bài hôm nay tự lưu chỗ đang làm nên rời đi không cần hỏi.
  function isInActiveQuiz() { return Boolean(state.run && state.run.mode !== "daily" && (state.page === "quiz" || state.page === "exam")) || mockExam.isActive(); }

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
        ((state.page === "exams" || state.page === "mock" || (state.page === "result" && state.run?.mode === "exam")) && act === "open-exams") ||
        (state.page === "mistakes" && act === "open-mistakes") ||
        (state.page === "periodic" && act === "open-periodic") ||
        (state.page === "fun" && act === "open-fun");
      button.classList.toggle("active", active);
    });
  }

  let shownPage = "";
  function render() {
    document.body.dataset.page = state.page;
    document.body.dataset.subject = state.subjectId;
    document.body.dataset.unit = state.unitId;
    // Đổi trang thì về đầu trang; vẽ lại cùng trang thì giữ nguyên chỗ đang xem.
    const pageKey = `${state.page}:${state.page === "lesson" ? state.unitId : state.page === "mindmap" ? state.mapId : state.page === "story" ? state.storyId : ""}`;
    if (shownPage && shownPage !== pageKey) window.scrollTo(0, 0);
    shownPage = pageKey;
    english.leave();
    if (state.page !== "mock") mockExam.reset();
    setHeader();
    if (state.page === "home") appView.innerHTML = homeTemplate();
    else if (state.page === "lesson" && selectedUnit()?.english) mountEnglish("unit");
    else if (["stories", "story", "dict", "tenses", "tense", "verbs", "dich"].includes(state.page)) mountEnglish(state.page);
    else if (state.page === "lesson") appView.innerHTML = lessonTemplate();
    else if (state.page === "quiz" || state.page === "exam") appView.innerHTML = quizTemplate();
    else if (state.page === "exams") appView.innerHTML = examsTemplate();
    else if (state.page === "mock") appView.innerHTML = mockExam.template();
    else if (state.page === "mistakes") appView.innerHTML = mistakes.pageHtml({ escape: escapeHtml, format: formatMathHtml, best: progress.best });
    else if (state.page === "periodic") appView.innerHTML = periodicTemplate();
    else if (state.page === "fun") appView.innerHTML = funTemplate();
    else if (state.page === "result") appView.innerHTML = resultTemplate();
    else if (state.page === "proofs") mountProofs();
    else if (state.page === "nang-cao") mountNangCao();
    else if (state.page === "phieu-luu") mountPhieuLuu();
    else if (state.page === "tram") mountTram();
    else if (state.page === "labs") window.NemThiNghiem.mount(appView, { data, unitId: state.labUnit, format: formatMathHtml });
    else if (state.page === "mindmap") window.NemSoDo.mount(appView, { data, subject: selectedSubject(), mapId: state.mapId, format: formatMathHtml, absCount: absQuestions().length });
    updateMusic();
    appView.focus({ preventScroll: true });
  }

  // Nhạc nền chỉ chạy khi câu hỏi đang chờ trả lời; câu nghe Tiếng Anh thì để yên lặng.
  function updateMusic() {
    const run = state.run;
    let question = null;
    if (state.page === "mock") question = mockExam.openQuestion();
    else if (run && !run.checked && (state.page === "quiz" || state.page === "exam")) question = run.items[run.index];
    music.update(Boolean(question) && !question.say, question?.id);
  }

  function mountProofs() {
    data.proofLab.mount(appView, {
      goHome: () => { state.page = "home"; render(); },
      playTone,
      addStars: count => { progress.stars += count; saveProgress(); setHeader(); }
    });
  }

  // Phần dùng chung của Đấu trường, truyện, trùm và trạm.
  const khungChung = {
    luu: saveProgress, dinhDang: formatMathHtml, nut: ["primary-button", "outline-button"], phim: "text", ngayHoc: () => progress.ngayHoc || [],
    tenNha: "Quay lại hành trình", veNha: () => { state.page = "home"; render(); window.scrollTo(0, 0); },
    congSao: n => { progress.stars += n; saveProgress(); setHeader(); },
    am: k => playTone(k === "xong" ? "complete" : k === "dung")
  };
  function mountNangCao() { window.NangCao.mount(appView, { ...khungChung, kho: () => (progress.nangCao ||= {}) }); }
  // Truyện dài kì và trùm cuối tuần (phieu-luu.js).
  function mountPhieuLuu() {
    const trang = state.moTrang; state.moTrang = "";
    window.PhieuLuu.mount(appView, { ...khungChung, kho: () => (progress.phieuLuu ||= {}), lamBai: 'data-action="start-daily"' }, trang || undefined);
  }
  // Trạm thám hiểm và thẻ nhà khoa học (tram.js).
  function mountTram() {
    window.Tram.mount(appView, {
      ...khungChung, kho: () => (progress.tram ||= {}), sao: () => progress.stars, trumDaHa: () => window.PhieuLuu.trumDaHa(progress.phieuLuu ||= {}),
      chu: v => window.NangCao.muon({ dinhDang: formatMathHtml }, () => window.NangCao.chu(v)), moBai: id => `data-action="open-lesson" data-unit="${id}"`
    });
    window.scrollTo(0, 0);
  }

  function mountEnglish(kind) {
    english.mount(appView, kind, { unitId: state.unitId, storyId: state.storyId, tenseId: state.tenseId, query: state.dictQuery, dichUnit: state.dichUnit, levels: progress.englishLevels || {}, tone: playTone });
  }

  function homeTemplate() {
    return window.NemGiaoDien.home({
      data, progress, subject: selectedSubject(), format: formatMathHtml, ky: state.ky || lich.luc().ky, dailyDone: dailyDone(), dailyOpen: Boolean(savedDaily()),
      reviewHtml: mistakes.homeHtml({ escape: escapeHtml, format: formatMathHtml, best: progress.best })
    });
  }

  /* ---------- Bài hôm nay ---------- */
  const today = () => lich.khoa(lich.so());
  const dailyDone = () => (progress.ngayHoc || []).includes(today());
  function savedDaily() {
    try { const saved = JSON.parse(localStorage.getItem(DAILY_STORAGE) || "null"); return saved?.day === today() && saved.run?.items?.[saved.run.index] ? saved.run : null; }
    catch { return null; }
  }
  function saveDaily(run) {
    try { if (run) localStorage.setItem(DAILY_STORAGE, JSON.stringify({ day: today(), run })); else localStorage.removeItem(DAILY_STORAGE); } catch { /* Không lưu được thì vẫn làm bài bình thường. */ }
  }
  // Chỉ lấy câu của bài lớp đã học tới trong học kì này. Bài đọc dài để dành cho phần luyện đọc.
  function dailyItems() {
    const seen = new Set();
    const wrap = question => ({ id: mistakes.keyOf(question.unitId, question), mon: question.subjectId, tu: lich.bai(question.unitId).tu, kho: /^Vận dụng/.test(question.level || ""), q: question });
    const kho = allBank().filter(question => lich.daHoc(question.unitId) && !question.passage).map(wrap).filter(item => !seen.has(item.id) && seen.add(item.id));
    const picks = lich.lapBai({ kho, on: mistakes.due().map(wrap), daGap: progress.daGap });
    // Nhớ các câu đã giao để hôm sau ưu tiên câu mới; đi hết kho thì tự quay vòng.
    progress.daGap = [...(progress.daGap || []), ...picks.map(item => item.id)].slice(-Math.min(600, Math.floor(kho.length * .7)));
    return picks.map(item => ({ ...item.q, vai: item.vai }));
  }
  function startDaily() {
    if (dailyDone()) { state.page = "home"; state.run = null; render(); return; }
    const saved = savedDaily();
    if (saved) { state.run = saved; state.page = "quiz"; render(); return; }
    startRun(dailyItems(), "daily", "Bài hôm nay");
    saveDaily(state.run);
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
      ? `<button type="button" class="outline-button" data-action="open-periodic">Mở bảng tuần hoàn</button>`
      : "";
    const proofLink = unit.id === "m-congruent" ? `<button type="button" class="outline-button" data-action="open-proofs">Luyện chứng minh</button>` : "";
    return `<section class="lesson-view">
      <div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>${selectedSubject().title} <i>·</i> ${escapeHtml(unit.chapter)}</span></div>
      <div class="lesson-heading"><div><p class="eyebrow">${escapeHtml(unit.chapter)}</p><h1>${escapeHtml(unit.title)}</h1><p>${formatMathHtml(unit.goal)}</p></div></div>
      <div class="slide-layout"><aside class="slide-aside"><div class="slide-aside-top"><span class="eyebrow">Xem từng bước</span><span>${state.slide + 1} / ${unit.slides.length}</span></div><div class="slide-steps">${steps}</div><h2>${formatMathHtml(slide.title)}</h2><p>${formatMathHtml(slide.text)}</p><span class="slide-label">${formatMathHtml(slide.label)}</span><div class="slide-controls"><button type="button" class="circle-button" data-action="slide-prev" ${state.slide === 0 ? "disabled" : ""} aria-label="Slide trước">←</button><button type="button" class="circle-button next" data-action="slide-next" ${state.slide === unit.slides.length - 1 ? "disabled" : ""} aria-label="Slide tiếp">→</button></div></aside><div class="visual-stage" data-step="${state.slide}"><div class="visual-stage-head"><span class="visual-stage-label">${escapeHtml(unit.title)}</span><span class="visual-step-pill">Bước ${state.slide + 1}/${unit.slides.length} · ${escapeHtml(slide.label)}</span></div>${visualFor(unit, state.slide)}<div class="visual-caption">${formatMathHtml(slide.title)} — dùng nút mũi tên để chuyển bước.</div></div></div>
      <div class="remember-card"><span class="remember-mark">✓</span><div><p class="eyebrow">Nem nhắc nhẹ</p><p>${formatMathHtml(unit.remember)}</p></div></div>
      ${window.NemSoDo?.link(unit.id) || ""}
      ${window.NemLyThuyet?.html(unit.id, formatMathHtml) || ""}
      <section class="knowledge-section"><div class="knowledge-heading"><div><p class="eyebrow">Ôn tập từng bước</p><h2>Kiến thức chi tiết & cách làm</h2></div><span>${theory.concepts.length} ý trọng tâm · ví dụ giải mẫu</span></div><p class="knowledge-intro">${formatMathHtml(theory.intro)}</p><div class="knowledge-grid">
        <article class="knowledge-card core-card"><div class="knowledge-card-title"><span>01</span><h3>Hiểu và nhớ</h3></div><ul>${concepts}</ul></article>
        <article class="knowledge-card example-card"><div class="knowledge-card-title"><span>02</span><h3>Ví dụ giải từng bước</h3></div><p class="example-task">${formatMathHtml(theory.example.task)}</p>${window.NemHinh?.giai(`${unit.id}/TH`) || ""}<ol class="worked-steps">${workedSteps}</ol><div class="example-result"><b>Kết luận</b><span>${formatMathHtml(theory.example.answer)}</span></div></article>
        <article class="knowledge-card tips-card"><div class="knowledge-card-title"><span>03</span><h3>Mẹo làm bài</h3></div><ul>${tips}</ul></article>
        <article class="knowledge-card trap-card"><div class="knowledge-card-title"><span>!</span><h3>Lỗi dễ nhầm</h3></div><p>${formatMathHtml(theory.trap)}</p></article>
      </div></section>
      <div class="lesson-bottom"><p>Chủ đề có <strong>${unit.questions.length} câu thực hành</strong>: trắc nghiệm, đúng/sai, chọn nhiều và nhập kết quả. Có lời giải chi tiết sau mỗi câu.</p><div class="lesson-bottom-actions">${periodicLink}${proofLink}<button type="button" class="outline-button" data-action="open-fun">Xem mẹo và đố vui</button><button type="button" class="primary-button" data-action="start-unit" data-unit="${unit.id}">Luyện ${unit.questions.length} câu <span>→</span></button></div></div>
    </section>`;
  }

  function visualFor(unit, stepIndex = 0) {
    const rieng = window.NemHinh?.buoc(unit.id, stepIndex);
    if (rieng) return rieng;
    const common = `role="img" class="diagram-svg step-${stepIndex}" aria-label="Hình minh họa ${escapeHtml(unit.title)}"`;
    const defs = `<defs>
      <filter id="dShadow" x="-12%" y="-12%" width="128%" height="132%"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#17324d" flood-opacity="0.14"/></filter>
      <linearGradient id="gIndigo" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4db2e6"/><stop offset="100%" stop-color="#1482bd"/></linearGradient>
      <linearGradient id="gCoral" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff8ea3"/><stop offset="100%" stop-color="#f04b6e"/></linearGradient>
      <linearGradient id="gTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4fd1a5"/><stop offset="100%" stop-color="#0f9f78"/></linearGradient>
      <linearGradient id="gAmber" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffd166"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient>
      <linearGradient id="gSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7cc4ff"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
      <linearGradient id="gSoftCard" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#eef8fe"/></linearGradient>
    </defs>`;
    const diagrams = {
      method: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M115 148h390" stroke="#a9d8f1" stroke-width="6" stroke-dasharray="10 9" stroke-linecap="round"/><g filter="url(#dShadow)"><circle cx="120" cy="148" r="46" fill="url(#gIndigo)"/><circle cx="310" cy="148" r="46" fill="url(#gCoral)"/><circle cx="500" cy="148" r="46" fill="url(#gTeal)"/></g><text x="120" y="159" text-anchor="middle" fill="#fff" font-size="30">?</text><text x="310" y="159" text-anchor="middle" fill="#fff" font-size="28">✓</text><text x="500" y="159" text-anchor="middle" fill="#fff" font-size="28">↗</text><text x="120" y="226" text-anchor="middle">Câu hỏi</text><text x="310" y="226" text-anchor="middle">Thử nghiệm</text><text x="500" y="226" text-anchor="middle">Bằng chứng</text><rect x="178" y="42" width="264" height="36" rx="18" fill="#e3f4fe" stroke="#a9d8f1"/><text x="310" y="65" text-anchor="middle" fill="#0f6a9c">đo · ghi · so sánh · kết luận</text></svg>`,
      numberline: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="52" y="138" width="516" height="32" rx="16" fill="#e9f5fc"/><path class="diagram-axis" d="M68 154H548"/><path class="diagram-tick" d="M130 138v32m110-32v32m110-32v32m110-32v32"/><path class="diagram-arrow" d="m542 146 13 8-13 8"/><g filter="url(#dShadow)"><circle cx="268" cy="154" r="13" fill="url(#gIndigo)" stroke="#fff" stroke-width="3"/><circle cx="350" cy="154" r="13" fill="url(#gCoral)" stroke="#fff" stroke-width="3"/><circle cx="423" cy="154" r="13" fill="url(#gTeal)" stroke="#fff" stroke-width="3"/></g><text x="130" y="211" text-anchor="middle">−2</text><text x="240" y="211" text-anchor="middle">−1</text><text x="350" y="211" text-anchor="middle">0</text><text x="460" y="211" text-anchor="middle">1</text><text x="246" y="106" text-anchor="middle" fill="#0f6a9c">−</text><text x="268" y="96" text-anchor="middle" fill="#0f6a9c">3</text><line x1="257" y1="102" x2="279" y2="102" stroke="#0f6a9c" stroke-width="2.2"/><text x="268" y="119" text-anchor="middle" fill="#0f6a9c">4</text><text x="350" y="110" text-anchor="middle" fill="#e11d48">0</text><text x="423" y="96" text-anchor="middle" fill="#0f9f78">2</text><line x1="412" y1="102" x2="434" y2="102" stroke="#0f9f78" stroke-width="2.2"/><text x="423" y="119" text-anchor="middle" fill="#0f9f78">3</text></svg>`,
      root: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><rect x="98" y="48" width="154" height="154" rx="6" fill="#e3f4fe" stroke="#1482bd" stroke-width="4"/></g><text x="175" y="120" text-anchor="middle" fill="#0f6a9c">Diện tích</text><text x="175" y="146" text-anchor="middle" fill="#0f6a9c" font-size="26">81</text><text x="175" y="226" text-anchor="middle" fill="#0f6a9c">cạnh 9, vì 9 × 9 = 81</text><path d="M134 262l5 -3 4 11 8 -24h19" fill="none" stroke="#17324d" stroke-width="2.8" stroke-linecap="square"/><text x="161" y="268" text-anchor="middle" fill="#17324d" font-size="19">81</text><text x="178" y="268" text-anchor="start" fill="#17324d" font-size="19">= 9</text><path d="M340 150H580" stroke="#6b8193" stroke-width="5" stroke-linecap="round"/><path d="M360 138v24M560 138v24" stroke="#6b8193" stroke-width="4"/><circle cx="442.8" cy="150" r="11" fill="url(#gCoral)" stroke="#fff" stroke-width="3"/><text x="360" y="190" text-anchor="middle" fill="#17324d">1</text><text x="560" y="190" text-anchor="middle" fill="#17324d">2</text><path d="M424 106l5 -3 4 11 8 -24h19" fill="none" stroke="#b45309" stroke-width="2.8" stroke-linecap="square"/><text x="451" y="112" text-anchor="middle" fill="#b45309" font-size="19">2</text><text x="460" y="226" text-anchor="middle" fill="#b45309">1 &lt; √2 &lt; 2, √2 ≈ 1,41</text></svg>`,
      parallel: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="75" y="62" width="470" height="176" rx="22" fill="#f3f9fd"/><g filter="url(#dShadow)"><path d="M95 95h425M95 205h425" stroke="#1482bd" stroke-width="6" stroke-linecap="round"/><path d="M210 255 400 42" stroke="#f43f5e" stroke-width="6" stroke-linecap="round"/></g><path d="M314.7 95.0A38 38 0 0 0 327.4 123.4" fill="none" stroke="#0f9f78" stroke-width="6"/><path d="M292.6 205.0A38 38 0 0 0 279.9 176.6" fill="none" stroke="#0f9f78" stroke-width="6"/><text x="108" y="86" text-anchor="middle" fill="#0f6a9c">a</text><text x="108" y="196" text-anchor="middle" fill="#0f6a9c">b</text><text x="412" y="52" text-anchor="middle" fill="#e11d48">d</text><text x="301" y="127" text-anchor="end" fill="#0f9f78">góc 1</text><text x="305" y="184" text-anchor="start" fill="#0f9f78">góc 2</text><text x="310" y="280" text-anchor="middle" fill="#0f9f78">a // b thì hai góc so le trong bằng nhau: góc 1 = góc 2</text></svg>`,
      triangles: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M130 66 70 228H260z" fill="#d9effb" stroke="#1482bd" stroke-width="5" stroke-linejoin="round"/><path d="M91.6 143.9L108.4 150.1" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><path d="M185.5 149.5L199.5 138.2M190.5 155.8L204.5 144.5" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><path d="M157.0 237.0L157.0 219.0M165.0 237.0L165.0 219.0M173.0 237.0L173.0 219.0" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><text x="130" y="52" text-anchor="middle" fill="#17324d">A</text><text x="66" y="252" text-anchor="middle" fill="#17324d">B</text><text x="264" y="252" text-anchor="middle" fill="#17324d">C</text><path d="M420 66 360 228H550z" fill="#fff1d6" stroke="#f59e0b" stroke-width="5" stroke-linejoin="round"/><path d="M381.6 143.9L398.4 150.1" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><path d="M475.5 149.5L489.5 138.2M480.5 155.8L494.5 144.5" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><path d="M447.0 237.0L447.0 219.0M455.0 237.0L455.0 219.0M463.0 237.0L463.0 219.0" stroke="#f43f5e" stroke-width="4" stroke-linecap="round"/><text x="420" y="52" text-anchor="middle" fill="#17324d">D</text><text x="356" y="252" text-anchor="middle" fill="#17324d">E</text><text x="554" y="252" text-anchor="middle" fill="#17324d">F</text><text x="310" y="284" text-anchor="middle" fill="#0f6a9c">AB = DE, AC = DF, BC = EF nên △ABC = △DEF (c.c.c)</text></svg>`,
      triangle: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M290 48 160 238H480z" fill="url(#gSoftCard)" stroke="#1482bd" stroke-width="5" stroke-linejoin="round"/></g><path d="M290 48V238M160 238 320 78M480 238 262 88.9" stroke="#f43f5e" stroke-width="4" stroke-dasharray="9 7"/><path d="M290 222h16v16M308.7 89.3l11.3 11.3 11.3-11.3M275.2 97.9l-9 13.2-13.2-9" fill="none" stroke="#0f9f78" stroke-width="3"/><circle cx="290" cy="108" r="9" fill="url(#gCoral)" stroke="#fff" stroke-width="3"/><text x="290" y="38" text-anchor="middle" fill="#17324d">A</text><text x="144" y="254" text-anchor="middle" fill="#17324d">B</text><text x="496" y="254" text-anchor="middle" fill="#17324d">C</text><text x="420" y="112" text-anchor="start" fill="#e11d48">H: trực tâm</text><path d="M414 108H304" stroke="#f43f5e" stroke-width="2"/><text x="310" y="284" text-anchor="middle" fill="#e11d48">Ba đường cao cùng đi qua trực tâm H</text></svg>`,
      data: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M93 245V55M93 245h452" class="diagram-axis"/><g filter="url(#dShadow)"><rect x="136" y="192" width="64" height="48" rx="10" fill="url(#gSky)"/><rect x="235" y="148" width="64" height="92" rx="10" fill="url(#gIndigo)"/><rect x="334" y="106" width="64" height="134" rx="10" fill="url(#gTeal)"/><rect x="433" y="70" width="64" height="170" rx="10" fill="url(#gAmber)"/></g><path d="m168 184 99-44 99-42 99-36" fill="none" stroke="#f43f5e" stroke-width="5" stroke-linecap="round"/><circle cx="168" cy="184" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><circle cx="267" cy="140" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><circle cx="366" cy="98" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><circle cx="465" cy="62" r="8" fill="#f43f5e" stroke="#fff" stroke-width="3"/><text x="310" y="282" text-anchor="middle">thời gian</text><text x="32" y="164" transform="rotate(-90 32 164)" text-anchor="middle">giá trị</text></svg>`,
      ratio: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="82" y="46" width="212" height="236" rx="20" fill="#e9f5fc"/><rect x="324" y="46" width="212" height="236" rx="20" fill="#fff2f4"/><path d="M104 235h168M104 235V82M346 235h168M346 235V82" class="diagram-axis"/><path d="M104 235 264 92" stroke="url(#gIndigo)" stroke-width="6" stroke-linecap="round"/><path d="M374 95.7L382 126.7L390 146.4L398 160.0L406 170.0L414 177.6L422 183.7L430 188.6L438 192.6L446 196.0L454 198.9L462 201.4L470 203.5L478 205.5L486 207.1L494 208.6L502 210.0L510 211.2" fill="none" stroke="url(#gCoral)" stroke-width="6" stroke-linecap="round"/><circle cx="184" cy="163.5" r="9" fill="#1482bd" stroke="#fff" stroke-width="3"/><circle cx="406" cy="170" r="9" fill="#f43f5e" stroke="#fff" stroke-width="3"/><text x="188" y="70" text-anchor="middle" fill="#0f6a9c">Tỉ lệ thuận y = kx</text><text x="430" y="70" text-anchor="middle" fill="#e11d48">Tỉ lệ nghịch xy = a</text><text x="188" y="268" text-anchor="middle">x tăng → y tăng</text><text x="430" y="268" text-anchor="middle">x tăng → y giảm</text></svg>`,
      algebra: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><rect x="96" y="76" width="428" height="160" rx="24" fill="url(#gSoftCard)" stroke="#a9d8f1" stroke-width="3"/><rect x="136" y="122" width="120" height="72" rx="16" fill="url(#gIndigo)"/><rect x="278" y="122" width="120" height="72" rx="16" fill="url(#gAmber)"/><rect x="420" y="122" width="76" height="72" rx="16" fill="url(#gTeal)"/></g><text x="196" y="166" text-anchor="middle" fill="#fff" font-size="24">2x²</text><text x="338" y="166" text-anchor="middle" fill="#fff" font-size="24">+ 3x</text><text x="458" y="166" text-anchor="middle" fill="#fff" font-size="24">− 5</text><text x="310" y="56" text-anchor="middle" fill="#0f6a9c">Đa thức một biến · bậc 2 · hệ số tự do −5</text><text x="310" y="272" text-anchor="middle">Cộng / trừ các hạng tử cùng bậc với nhau</text></svg>`,
      probability: `<svg ${common} viewBox="0 0 620 300">${defs}<text x="310" y="48" text-anchor="middle" fill="#0f6a9c">Gieo một con xúc xắc cân đối: 6 kết quả đồng khả năng</text><g filter="url(#dShadow)"><rect x="62" y="82" width="66" height="66" rx="14" fill="#fff" stroke="#1482bd" stroke-width="4"/><rect x="148" y="82" width="66" height="66" rx="14" fill="#ffe0e6" stroke="#e11d48" stroke-width="4"/><rect x="234" y="82" width="66" height="66" rx="14" fill="#fff" stroke="#1482bd" stroke-width="4"/><rect x="320" y="82" width="66" height="66" rx="14" fill="#ffe0e6" stroke="#e11d48" stroke-width="4"/><rect x="406" y="82" width="66" height="66" rx="14" fill="#fff" stroke="#1482bd" stroke-width="4"/><rect x="492" y="82" width="66" height="66" rx="14" fill="#ffe0e6" stroke="#e11d48" stroke-width="4"/></g><circle cx="95" cy="115" r="5.5" fill="#17324d"/><circle cx="167" cy="101" r="5.5" fill="#17324d"/><circle cx="195" cy="129" r="5.5" fill="#17324d"/><circle cx="253" cy="101" r="5.5" fill="#17324d"/><circle cx="267" cy="115" r="5.5" fill="#17324d"/><circle cx="281" cy="129" r="5.5" fill="#17324d"/><circle cx="339" cy="101" r="5.5" fill="#17324d"/><circle cx="367" cy="101" r="5.5" fill="#17324d"/><circle cx="339" cy="129" r="5.5" fill="#17324d"/><circle cx="367" cy="129" r="5.5" fill="#17324d"/><circle cx="425" cy="101" r="5.5" fill="#17324d"/><circle cx="453" cy="101" r="5.5" fill="#17324d"/><circle cx="439" cy="115" r="5.5" fill="#17324d"/><circle cx="425" cy="129" r="5.5" fill="#17324d"/><circle cx="453" cy="129" r="5.5" fill="#17324d"/><circle cx="511" cy="101" r="5.5" fill="#17324d"/><circle cx="539" cy="101" r="5.5" fill="#17324d"/><circle cx="511" cy="115" r="5.5" fill="#17324d"/><circle cx="539" cy="115" r="5.5" fill="#17324d"/><circle cx="511" cy="129" r="5.5" fill="#17324d"/><circle cx="539" cy="129" r="5.5" fill="#17324d"/><text x="310" y="196" text-anchor="middle" fill="#e11d48">Biến cố “số chấm là số chẵn” xảy ra với 3 kết quả: 2, 4, 6</text><text x="262" y="247" text-anchor="middle" fill="#17324d">Xác suất =</text><text x="326" y="236" text-anchor="middle" fill="#17324d">3</text><line x1="312" y1="242" x2="340" y2="242" stroke="#17324d" stroke-width="2.2"/><text x="326" y="260" text-anchor="middle" fill="#17324d">6</text><text x="356" y="247" text-anchor="middle" fill="#17324d">=</text><text x="384" y="236" text-anchor="middle" fill="#17324d">1</text><line x1="370" y1="242" x2="398" y2="242" stroke="#17324d" stroke-width="2.2"/><text x="384" y="260" text-anchor="middle" fill="#17324d">2</text></svg>`,
      solid: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M170 100 240 50H470L400 100z" fill="#b4dcf2" stroke="#0f6a9c" stroke-width="4" stroke-linejoin="round"/><path d="M170 100H400V225H170z" fill="#e3f4fe" stroke="#0f6a9c" stroke-width="4" stroke-linejoin="round"/><path d="M400 100 470 50V175L400 225z" fill="#cde9f8" stroke="#0f6a9c" stroke-width="4" stroke-linejoin="round"/></g><path d="M170 225 240 175H470M240 175V50" fill="none" stroke="#0f6a9c" stroke-width="2.5" stroke-dasharray="7 7"/><text x="285" y="250" text-anchor="middle" fill="#e11d48">chiều dài</text><text x="446" y="216" fill="#0f9f78">chiều rộng</text><text x="156" y="168" text-anchor="end" fill="#b45309">chiều cao</text><text x="310" y="284" text-anchor="middle" fill="#0f6a9c">Thể tích = dài × rộng × cao</text></svg>`,
      atom: `<svg ${common} viewBox="0 0 620 300">${defs}<circle cx="230" cy="142" r="66" fill="none" stroke="#8fcdef" stroke-width="3"/><circle cx="230.0" cy="76.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="230.0" cy="208.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="230" cy="142" r="116" fill="none" stroke="#8fcdef" stroke-width="3"/><circle cx="230.0" cy="26.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="129.5" cy="84.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="129.5" cy="200.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="230.0" cy="258.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="330.5" cy="200.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><circle cx="330.5" cy="84.0" r="10" fill="#2563eb" stroke="#fff" stroke-width="3"/><g filter="url(#dShadow)"><circle cx="230" cy="142" r="32" fill="url(#gCoral)"/></g><text x="230" y="149" text-anchor="middle" fill="#fff" font-size="20">+8</text><text x="400" y="92" text-anchor="start" fill="#e11d48">Hạt nhân: 8 proton (+)</text><text x="400" y="118" text-anchor="start" fill="#e11d48">và các neutron</text><text x="400" y="156" text-anchor="start" fill="#2563eb">Lớp 1: 2 electron (−)</text><text x="400" y="186" text-anchor="start" fill="#2563eb">Lớp 2: 6 electron (−)</text><text x="310" y="290" text-anchor="middle" fill="#17324d">Mô hình nguyên tử oxygen: số electron = số proton = 8</text></svg>`,
      molecule: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M310 112 214 186M310 112l96 74" stroke="#0f6a9c" stroke-width="18" stroke-linecap="round"/><g filter="url(#dShadow)"><circle cx="310" cy="108" r="54" fill="url(#gCoral)"/><circle cx="214" cy="186" r="36" fill="url(#gSky)"/><circle cx="406" cy="186" r="36" fill="url(#gSky)"/></g><text x="310" y="118" text-anchor="middle" fill="#fff" font-size="28">O</text><text x="214" y="195" text-anchor="middle" fill="#fff" font-size="24">H</text><text x="406" y="195" text-anchor="middle" fill="#fff" font-size="24">H</text><text x="310" y="270" text-anchor="middle" fill="#17324d">2 nguyên tử H + 1 nguyên tử O → H₂O</text></svg>`,
      speed: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M96 242V52M96 242h448" class="diagram-axis"/><path d="M96 242 486 70" fill="none" stroke="url(#gCoral)" stroke-width="7" stroke-linecap="round"/><g filter="url(#dShadow)"><circle cx="96" cy="242" r="10" fill="url(#gIndigo)" stroke="#fff" stroke-width="3"/><circle cx="486" cy="70" r="10" fill="url(#gTeal)" stroke="#fff" stroke-width="3"/></g><text x="420" y="196" text-anchor="middle" fill="#e11d48">độ dốc = tốc độ (v = s / t)</text><text x="315" y="280" text-anchor="middle">thời gian (s)</text><text x="35" y="162" transform="rotate(-90 35 162)" text-anchor="middle">quãng đường (m)</text></svg>`,
      sound: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><path d="M68 152h76l64-60v120l-64-60z" fill="url(#gIndigo)"/></g><path d="M262 110q35 42 0 84m42-122q68 80 0 160m44-198q100 118 0 236" fill="none" stroke="url(#gTeal)" stroke-width="9" stroke-linecap="round"/><path d="M225 56v192" stroke="#f43f5e" stroke-width="5" stroke-dasharray="8 8"/><text x="145" y="278" text-anchor="middle" fill="#0f6a9c">nguồn âm dao động</text><text x="492" y="278" text-anchor="middle" fill="#0f9f78">sóng âm lan truyền</text></svg>`,
      light: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M110 232H510" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/><path d="M130 238l-12 13M154 238l-12 13M178 238l-12 13M202 238l-12 13M226 238l-12 13M250 238l-12 13M274 238l-12 13M298 238l-12 13M322 238l-12 13M346 238l-12 13M370 238l-12 13M394 238l-12 13M418 238l-12 13M442 238l-12 13M466 238l-12 13M490 238l-12 13" stroke="#93b4e8" stroke-width="3"/><path d="M310 226V46" stroke="#1482bd" stroke-width="4" stroke-dasharray="8 7"/><path d="M130 76 310 226M310 226 490 76" stroke="#f43f5e" stroke-width="6" stroke-linecap="round"/><path d="M215.2 138.9L220.0 151.0L207.2 148.5" fill="none" stroke="#f43f5e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M396.2 146.0L409.0 143.5L404.2 155.6" fill="none" stroke="#f43f5e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M310.0 168.0A58 58 0 0 0 265.4 188.9M0 0" fill="none" stroke="#0f9f78" stroke-width="4"/><path d="M354.6 188.9A58 58 0 0 0 310.0 168.0" fill="none" stroke="#0f9f78" stroke-width="4"/><text x="284" y="156" text-anchor="middle" fill="#0f9f78" font-size="20">i</text><text x="338" y="156" text-anchor="middle" fill="#0f9f78" font-size="20">i’</text><text x="150" y="136" text-anchor="middle" fill="#e11d48">tia tới</text><text x="480" y="136" text-anchor="middle" fill="#e11d48">tia phản xạ</text><text x="320" y="58" text-anchor="start" fill="#0f6a9c">pháp tuyến</text><text x="310" y="282" text-anchor="middle" fill="#2563eb">gương phẳng · góc phản xạ i’ bằng góc tới i</text></svg>`,
      magnet: `<svg ${common} viewBox="0 0 620 300">${defs}<path d="M226 134C162 62 458 62 394 134" fill="none" stroke="#0f9f78" stroke-width="3.5"/><path d="M303 72.0l13 8-13 8" fill="none" stroke="#0f9f78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M226 166C162 238 458 238 394 166" fill="none" stroke="#0f9f78" stroke-width="3.5"/><path d="M303 212.0l13 8-13 8" fill="none" stroke="#0f9f78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M226 134C74 14 546 14 394 134" fill="none" stroke="#0f9f78" stroke-width="3.5"/><path d="M303 36.0l13 8-13 8" fill="none" stroke="#0f9f78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M226 166C74 286 546 286 394 166" fill="none" stroke="#0f9f78" stroke-width="3.5"/><path d="M303 248.0l13 8-13 8" fill="none" stroke="#0f9f78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g filter="url(#dShadow)"><rect x="220" y="122" width="90" height="56" rx="8" fill="url(#gCoral)"/><rect x="310" y="122" width="90" height="56" rx="8" fill="url(#gSky)"/></g><text x="265" y="160" text-anchor="middle" fill="#fff" font-size="26">N</text><text x="355" y="160" text-anchor="middle" fill="#fff" font-size="26">S</text><text x="310" y="292" text-anchor="middle" fill="#0f9f78">Bên ngoài nam châm, đường sức từ đi ra từ cực N, đi vào cực S</text></svg>`,
      photosynthesis: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><circle cx="308" cy="58" r="30" fill="url(#gAmber)"/></g><path d="M300 238V130" stroke="#0f9f78" stroke-width="11" stroke-linecap="round"/><g filter="url(#dShadow)"><path d="M300 166q-102-112-156-34 54 84 156 46m0 4q106-118 158-38-54 84-158 49" fill="url(#gTeal)" stroke="#0d7a5c" stroke-width="3"/></g><path d="M60 112h82m318 0h88" stroke="#1482bd" stroke-width="4" stroke-dasharray="8 7"/><path d="m132 104 12 8-12 8m404-16 12 8-12 8" fill="none" stroke="#1482bd" stroke-width="4"/><text x="64" y="100" fill="#0f6a9c">CO₂ đi vào</text><path d="M326 244v-34m-7 9 7-10 7 10" fill="none" stroke="#2563eb" stroke-width="4"/><text x="342" y="236" fill="#2563eb">nước từ rễ</text><text x="454" y="100" fill="#0f9f78">O₂ thoát ra</text><text x="310" y="280" text-anchor="middle" fill="#0d7a5c">ánh sáng → chất hữu cơ + oxygen</text></svg>`,
      water: `<svg ${common} viewBox="0 0 620 300">${defs}<rect x="74" y="224" width="472" height="44" rx="14" fill="#c28e5c"/><path d="M296 222V104" stroke="#0f9f78" stroke-width="12" stroke-linecap="round"/><g filter="url(#dShadow)"><path d="M296 144q-72-78-126-34 42 66 126 42m0 0q76-88 134-40-40 70-134 48" fill="url(#gTeal)" stroke="#0d7a5c" stroke-width="3"/></g><path d="M296 222q-14 28-74 34M296 222q14 28 74 34M296 222v38" fill="none" stroke="#f4e3cc" stroke-width="6" stroke-linecap="round"/><path d="M296 176V104" stroke="#2563eb" stroke-width="5" stroke-dasharray="7 7"/><path d="m286 112 10-13 10 13" fill="none" stroke="#2563eb" stroke-width="4"/><text x="296" y="290" text-anchor="middle" fill="#8a5a30">rễ hút nước và muối khoáng</text><text x="310" y="74" text-anchor="middle" fill="#2563eb">mạch gỗ đưa nước lên lá</text><text x="456" y="198" fill="#0f9f78">thoát hơi nước</text></svg>`,
      living: `<svg ${common} viewBox="0 0 620 300">${defs}<g filter="url(#dShadow)"><circle cx="110" cy="80" r="34" fill="url(#gAmber)"/></g><path d="M158 96 268 122M152 116 252 154" stroke="#f59e0b" stroke-width="4" stroke-dasharray="9 7"/><path d="M400 214C402 160 372 118 312 104" fill="none" stroke="#0f9f78" stroke-width="11" stroke-linecap="round"/><g filter="url(#dShadow)"><path d="M314 104q-10-48-58-44 4 46 58 44m0 0q-46 12-40 58 42-10 40-58M382 140q18-46 66-36-14 46-66 36" fill="url(#gTeal)" stroke="#0d7a5c" stroke-width="3" stroke-linejoin="round"/><path d="M352 212h96l-14 44h-68z" fill="#c28e5c" stroke="#8a5a30" stroke-width="3" stroke-linejoin="round"/></g><text x="110" y="146" text-anchor="middle" fill="#b45309">ánh sáng</text><text x="110" y="168" text-anchor="middle" fill="#b45309">(kích thích)</text><text x="478" y="160" text-anchor="start" fill="#0d7a5c">ngọn cong</text><text x="478" y="182" text-anchor="start" fill="#0d7a5c">về phía sáng</text><text x="478" y="204" text-anchor="start" fill="#0d7a5c">(phản ứng)</text><text x="310" y="288" text-anchor="middle" fill="#e11d48">Cảm ứng: sinh vật trả lời kích thích từ môi trường</text></svg>`
    };
    return diagrams[unit.visual] || diagrams.data;
  }

  function kaprekarSteps(rawInput) {
    const digits = String(rawInput || "").replace(/\D/g, "").slice(0, 4);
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
    { prompt: "Tính: (-2)³ = ?", choices: ["-8", "8", "-6", "6"], answer: 0, explain: "Lũy thừa bậc lẻ của số âm cho kết quả âm: (-2)·(-2)·(-2) = -8." },
    { prompt: "Tìm x biết tỉ lệ thức: x/4 = 3/2", choices: ["6", "8", "1,5", "12"], answer: 0, explain: "Nhân chéo: 2x = 12 nên x = 6." },
    { prompt: "Giá trị của √(4/9) là:", choices: ["2/3", "4/3", "2/9", "1/3"], answer: 0, explain: "Vì (2/3)² = 4/9 và 2/3 > 0 nên √(4/9) = 2/3." },
    { prompt: "Tính nhanh: (-3/5) × (5/3) = ?", choices: ["-1", "1", "-9/25", "0"], answer: 0, explain: "Nhân tử với tử, mẫu với mẫu: (-3 × 5)/(5 × 3) = -15/15 = -1." },
    { prompt: "Giá trị của √144 - √25 là:", choices: ["7", "17", "11", "9"], answer: 0, explain: "√144 = 12 và √25 = 5, nên 12 - 5 = 7." },
    { prompt: "Tính: 5/6 - 1/3 = ?", choices: ["1/2", "4/3", "2/3", "1/6"], answer: 0, explain: "Quy đồng: 5/6 - 2/6 = 3/6 = 1/2." },
    { prompt: "Cho 3² × 3³ = 3ⁿ. Số n bằng:", choices: ["5", "6", "9", "1"], answer: 0, explain: "Nhân hai lũy thừa cùng cơ số ta cộng số mũ: 2 + 3 = 5." },
    { prompt: "Tổng ba góc trong một tam giác luôn bằng:", choices: ["180°", "90°", "360°", "120°"], answer: 0, explain: "Định lí tổng ba góc của một tam giác luôn bằng 180°." },
    { prompt: "Bậc của đa thức 4x³ - 2x + 7 là:", choices: ["3", "4", "7", "1"], answer: 0, explain: "Số mũ lớn nhất của biến x trong đa thức thu gọn là 3." },
    { prompt: "Tìm x biết: 2x - 5 = 9", choices: ["7", "2", "14", "-7"], answer: 0, explain: "2x = 14 nên x = 7." },
    { prompt: "Tính: √0,49 = ?", choices: ["0,7", "0,07", "7", "0,245"], answer: 0, explain: "Vì 0,7² = 0,49 nên √0,49 = 0,7." },
    { prompt: "Số đối của -5/7 là:", choices: ["5/7", "-7/5", "7/5", "-5/7"], answer: 0, explain: "Hai số đối nhau có tổng bằng 0, nên số đối của -5/7 là 5/7." },
    { prompt: "Nếu đại lượng y tỉ lệ thuận với x theo hệ số k = 3 và x = -4 thì y bằng:", choices: ["-12", "12", "-7", "-4/3"], answer: 0, explain: "y = k·x = 3·(-4) = -12." }
  ];

  // Câu bổ sung soạn trong fun-hub.js.
  MATH_SPRINT_POOL.push(...(data.funHub?.sprintExtra || []));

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
    { z: 15, name: "Photpho (Phosphorus)", sym: "P", hint: "Có ở vỏ bao diêm, chỗ quẹt" },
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
    air: { label: "Không khí (khoảng 15°C)", speed: 340, color: "#0f6a9c", scene: "Vách núi / sân trường" },
    water: { label: "Nước biển (Sonar)", speed: 1500, color: "#0284c7", scene: "Tàu đo độ sâu đáy biển" },
    steel: { label: "Đường ray thép", speed: 6100, color: "#0f766e", scene: "Âm truyền qua chất rắn" }
  };

  const LAB_CHALLENGES = [
    { prompt: "Tàu phát siêu âm xuống đáy biển (v = 1500 m/s), sau 2 giây nhận được âm phản xạ. Độ sâu đáy biển là:", choices: ["1500 m", "3000 m", "750 m", "6000 m"], answer: 0, explain: "Âm đi xuống rồi phản xạ lên nên h = (v · t)/2 = (1500 · 2)/2 = 1500 m." },
    { prompt: "Một bạn hét trước vách núi trong không khí (v = 340 m/s) và nghe thấy tiếng vang sau 1 giây. Vách núi cách bạn bao xa?", choices: ["170 m", "340 m", "680 m", "85 m"], answer: 0, explain: "Khoảng cách đến vách núi là s = (340 · 1)/2 = 170 m." },
    { prompt: "Một xe đạp đi quãng đường 18 km trong 1,5 giờ. Tốc độ trung bình của xe là:", choices: ["12 km/h", "27 km/h", "15 km/h", "9 km/h"], answer: 0, explain: "Áp dụng v = s/t = 18/1,5 = 12 km/h." },
    { prompt: "Để nghe thấy tiếng vang tách biệt trong không khí (v = 340 m/s), khoảng cách tối thiểu tới vật cản xấp xỉ:", choices: ["11,3 m", "34 m", "5 m", "170 m"], answer: 0, explain: "Cần thời gian t ≥ 1/15 s, nên d ≥ (340 · 1/15)/2 ≈ 11,3 m." },
    { prompt: "Thấy tia chớp, sau 3 giây mới nghe tiếng sấm (v = 340 m/s). Nơi sét đánh cách người quan sát khoảng:", choices: ["1020 m", "510 m", "340 m", "680 m"], answer: 0, explain: "Ánh sáng truyền gần như tức thời, âm thanh đi 1 chiều: s = v · t = 340 · 3 = 1020 m." },
    { prompt: "Đổi tốc độ 36 km/h sang đơn vị m/s ta được:", choices: ["10 m/s", "3,6 m/s", "100 m/s", "12 m/s"], answer: 0, explain: "Chia cho 3,6: 36 : 3,6 = 10 m/s." }
  ];

  LAB_CHALLENGES.push(...(data.funHub?.labExtra || []));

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

  const GAMES = [
    { id: "math-sprint", subj: "math", badge: "Toán 7", icon: "bolt", title: "Đua tính nhẩm nhanh", desc: "Phân số, căn bậc hai, lũy thừa, tỉ lệ thức" },
    { id: "chem-match", subj: "science", badge: "KHTN 7", icon: "flask", title: "Ghép cặp Nguyên tố", desc: "Nối tên nguyên tố với kí hiệu hóa học" },
    { id: "sound-lab", subj: "science", badge: "KHTN 7", icon: "wave", title: "Phòng lab Tốc độ & Âm", desc: "Kéo thanh trượt đo tiếng vang & thử thách nhanh" },
    { id: "kaprekar", subj: "math", badge: "Toán 7", icon: "spiral", title: "Hố đen Kaprekar 6174", desc: "Khám phá con số kì diệu mọi số 4 chữ số đều rơi về" }
  ];
  // Trò chơi thêm nằm trong mô-đun riêng (window.NemTroChoi); chưa có mô-đun đó thì vẫn chạy với các trò ở trên.
  const moreGames = window.NemTroChoi;
  const allGames = () => [...GAMES, ...(moreGames?.list || [])];
  if (moreGames) moreGames.onSound = kind => playTone(kind);
  const SUBJECT_SHORT = { math: "Toán 7", science: "KHTN 7", english: "Tiếng Anh 7" };
  const subjectPill = id => `<span class="subj-pill ${id}">${SUBJECT_SHORT[id] || "Cả ba môn"}</span>`;

  function renderGamesHtml() {
    if (!state.mathSprint) state.mathSprint = createMathSprint();
    if (!state.chemMatch) state.chemMatch = createChemMatch();
    if (!state.soundLab.challenge) state.soundLab.challenge = nextLabChallenge("");

    const gameList = allGames();

    const switcherHtml = `<div class="game-switcher">${gameList.map(g => `
      <button type="button" class="game-pill game-${g.subj} ${state.funGame === g.id ? "active" : ""}" data-action="fun-game" data-game="${g.id}">
        <span class="game-pill-icon">${window.NemGiaoDien.art(g.icon)}</span>
        <span class="game-pill-text"><small>${g.badge}</small><strong>${g.title}</strong><em>${g.desc}</em></span>
      </button>`).join("")}</div>`;

    let stageHtml = "";
    if (moreGames?.list.some(game => game.id === state.funGame)) {
      stageHtml = moreGames.render(state.funGame);
    } else if (state.funGame === "math-sprint") {
      const ms = state.mathSprint;
      if (ms.done) {
        stageHtml = `<div class="mini-game-card game-stage-math">
          <div class="game-done-box">
            <p class="eyebrow">Toán 7 · Xong một lượt đua</p>
            <h3>Bạn đạt ${ms.score}/${ms.items.length} câu đúng!</h3>
            <p>Chuỗi đúng dài nhất: <strong>${ms.bestStreak} câu liên tiếp</strong>. Luyện thêm 1 lượt để phá kỉ lục nhé!</p>
            <button type="button" class="primary-button" data-action="sprint-restart">Chơi lượt mới</button>
          </div>
        </div>`;
      } else {
        const q = ms.items[ms.index];
        const answered = ms.picked !== null;
        const isCorrect = answered && ms.picked === q.answer;
        stageHtml = `<div class="mini-game-card game-stage-math">
          <div class="game-topbar">
            <div><p class="eyebrow">Toán 7 · Đua tính nhẩm nhanh</p><h3>Câu ${ms.index + 1}/${ms.items.length}</h3></div>
            <div class="game-badges">
              <span class="game-stat">Đúng: <strong>${ms.score}</strong></span>
              <span class="game-stat">Chuỗi: <strong>${ms.streak}</strong></span>
              <button type="button" class="outline-button" data-action="sprint-restart">Đổi bộ câu</button>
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
          <div><p class="eyebrow">KHTN 7 · Ghép cặp nguyên tố</p><h3>Nối tên nguyên tố với kí hiệu chuẩn</h3></div>
          <div class="game-badges">
            <span class="game-stat">Đã ghép: <strong>${cm.matched.length}/6</strong></span>
            <span class="game-stat">Lượt thử: <strong>${cm.moves}</strong></span>
            <button type="button" class="outline-button" data-action="chem-restart">Ván mới</button>
          </div>
        </div>
        <p class="game-guide">${done ? `Tuyệt vời! Bạn đã ghép xong cả 6 cặp nguyên tố chỉ sau ${cm.moves} lượt thử!` : escapeHtml(cm.message)}</p>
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
      const dist = Math.round(med.speed * lab.time * 5) / 10;
      const echoClear = lab.time >= 1 / 15;
      const timeText = lab.time.toFixed(2).replace(".", ",");
      const wallX = Math.min(540, Math.max(190, Math.round(160 + (lab.time / 4) * 380)));
      const ch = lab.challenge;
      const chPicked = lab.feedback !== null;
      const chRight = chPicked && lab.feedback === ch.answer;
      stageHtml = `<div class="mini-game-card game-stage-science">
        <div class="game-topbar">
          <div><p class="eyebrow">KHTN 7 · Phòng thí nghiệm mini</p><h3>Mô phỏng Tốc độ truyền âm & Tiếng vang</h3></div>
          <div class="game-badges">
            <button type="button" class="${lab.mode === "explore" ? "small-primary" : "outline-button"}" data-action="lab-mode" data-mode="explore">Khám phá</button>
            <button type="button" class="${lab.mode === "challenge" ? "small-primary" : "outline-button"}" data-action="lab-mode" data-mode="challenge">Thử thách nhanh</button>
          </div>
        </div>
        ${lab.mode === "explore" ? `
          <div class="lab-controls">
            <div class="lab-media">${Object.entries(SOUND_MEDIA).map(([k, v]) => `<button type="button" class="exam-subject ${lab.medium === k ? "selected" : ""}" data-action="lab-medium" data-medium="${k}">${v.label} · ${v.speed} m/s</button>`).join("")}</div>
            <label class="lab-slider-row"><span>Thời gian nghe tiếng vang <b>t = ${timeText} s</b></span><input id="labTimeSlider" type="range" min="0.05" max="4" step="0.05" value="${lab.time.toFixed(2)}"></label>
          </div>
          <div class="lab-visual">
            <svg viewBox="0 0 600 150" role="img" aria-label="Sơ đồ sóng âm phản xạ">
              <rect x="8" y="10" width="584" height="130" rx="18" fill="#f8faff" stroke="#d5e4ec" stroke-width="2"/>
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
            <div class="lab-formula">${formatMathHtml(`Khoảng cách tới vật cản: d = (v · t)/2 = (${med.speed} · ${timeText})/2 = ${dist.toLocaleString("vi-VN")} m`)}</div>
            <p class="lab-note">${echoClear ? `✓ Vì t = ${timeText} s ≥ 1/15 s nên tai người phân biệt rõ tiếng vang (${med.scene}).` : `Vì t = ${timeText} s < 1/15 s nên âm phản xạ hòa lẫn với âm trực tiếp, tai không nghe thấy tiếng vang.`}</p>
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
          <div><p class="eyebrow">Toán 7 · Hằng số 6174</p><h3>Thử thách hố đen Kaprekar</h3><p>Nhập bất kì số 4 chữ số nào (không giống hệt nhau) — xem bao nhiêu bước rơi đúng vào <strong>6174</strong>!</p></div>
          <div class="mini-game-input"><input id="kaprekarInput" type="text" inputmode="numeric" maxlength="4" value="${escapeHtml(state.kaprekarInput)}" placeholder="Ví dụ: 2026"><button type="button" class="small-primary" data-action="kaprekar-random">Số ngẫu nhiên</button></div>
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
      { id: "games", icon: "open-fun", label: "Trò chơi" },
      { id: "stories", icon: "book", label: "Câu chuyện vui" },
      { id: "riddles", icon: "bulb", label: "Mẹo và đố vui" },
      { id: "reallife", icon: "e-countries", label: "Tình huống thực tế" },
      { id: "troubleshoot", icon: "knot", label: "Góc gỡ rối" }
    ];
    const subjFilters = [
      { id: "all", label: "Cả ba môn" },
      { id: "math", label: "Toán 7" },
      { id: "science", label: "Khoa học tự nhiên 7" },
      { id: "english", label: "Tiếng Anh 7" }
    ];
    const matchSubj = item => state.funSubject === "all" || item.subject === state.funSubject;
    let bodyHtml = "";

    if (state.funTab === "games") {
      bodyHtml = renderGamesHtml();
    } else if (state.funTab === "stories") {
      const items = hub.stories.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.length ? "" : `<p class="empty-exams">Chưa có mục nào cho lựa chọn này.</p>`}${items.map(st => `
        <article class="fun-card fun-${st.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(st.tag)}</span></div>
          <h3>${formatMathHtml(st.title)}</h3>
          <p class="fun-summary">${formatMathHtml(st.summary)}</p>
          <p class="fun-detail">${formatMathHtml(st.detail)}</p>
          <div class="fun-card-foot"><button type="button" class="outline-button" data-action="open-lesson" data-unit="${st.lessonUnit}">${escapeHtml(st.lessonLabel)} →</button></div>
        </article>`).join("")}</div>`;
    } else if (state.funTab === "riddles") {
      const items = hub.tipsAndRiddles.filter(item => matchSubj(item) && (state.funKind === "all" || item.kind.startsWith(state.funKind)));
      bodyHtml = `<div class="fun-grid">${items.length ? "" : `<p class="empty-exams">Chưa có mục nào cho lựa chọn này.</p>`}${items.map(item => {
        const shown = Boolean(state.revealedRiddles[item.id]);
        return `<article class="fun-card riddle-card fun-${item.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(item.kind)}</span>${subjectPill(item.subject)}</div>
          <h3>${formatMathHtml(item.title)}</h3>
          <p class="fun-summary">${formatMathHtml(item.question)}</p>
          ${shown ? `<div class="riddle-reveal"><strong>Đáp án: ${formatMathHtml(item.answer)}</strong><p>${formatMathHtml(item.explain)}</p></div>` : ""}
          <div class="fun-card-foot"><button type="button" class="${shown ? "outline-button" : "small-primary"}" data-action="toggle-riddle" data-riddle="${item.id}">${shown ? "Ẩn đáp án" : "Xem đáp án"}</button></div>
        </article>`;
      }).join("")}</div>`;
    } else if (state.funTab === "reallife") {
      const items = hub.realLife.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.length ? "" : `<p class="empty-exams">Chưa có mục nào cho lựa chọn này.</p>`}${items.map(item => `
        <article class="fun-card real-card fun-${item.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(item.badge)}</span></div>
          <h3>${formatMathHtml(item.title)}</h3>
          <p class="real-scene"><b>Tình huống:</b> ${formatMathHtml(item.scenario)}</p>
          <p class="fun-detail"><b>Giải mã kiến thức:</b> ${formatMathHtml(item.scienceLink)}</p>
          <div class="real-takeaway"><span>✦</span><p>${formatMathHtml(item.takeaway)}</p></div>
        </article>`).join("")}</div>`;
    } else {
      const items = hub.troubleshoot.filter(matchSubj);
      bodyHtml = `<div class="fun-grid">${items.length ? "" : `<p class="empty-exams">Chưa có mục nào cho lựa chọn này.</p>`}${items.map(item => `
        <article class="fun-card ts-card fun-${item.subject}">
          <div class="fun-card-head"><span class="fun-badge">${escapeHtml(item.topic)}</span>${subjectPill(item.subject)}</div>
          <div class="ts-box ts-wrong"><span>✕ Dễ nhầm</span><p>${formatMathHtml(item.wrong)}</p></div>
          <div class="ts-box ts-right"><span>✓ Hiểu đúng</span><p>${formatMathHtml(item.right)}</p></div>
          <div class="ts-tip"><b>Mẹo nhớ:</b> ${formatMathHtml(item.tip)}</div>
        </article>`).join("")}</div>`;
    }

    return `<section class="fun-view">
      <div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Mẹo và đố vui</span></div>
      <div class="fun-hero">
        <div><h1>Học vui hơn khi chơi cùng Nem</h1><p>${allGames().length} trò chơi, chuyện vui, mẹo giải nhanh, tình huống đời sống và góc gỡ rối cho cả ba môn Toán, Khoa học tự nhiên và Tiếng Anh.</p></div>
        <img src="${MASCOT_SRC}" alt="Nem khám phá mẹo và đố vui" />
      </div>
      <div class="fun-tabs" role="tablist">${tabs.map(t => `<button type="button" role="tab" aria-selected="${state.funTab === t.id}" class="fun-tab ${state.funTab === t.id ? "active" : ""}" data-action="fun-tab" data-tab="${t.id}">${window.NemGiaoDien.art(t.icon)}<span>${t.label}</span></button>`).join("")}</div>
      ${state.funTab !== "games" ? `<div class="subject-picker"><span class="eyebrow">Lọc môn</span>${subjFilters.map(f => `<button type="button" class="exam-subject ${state.funSubject === f.id ? "selected" : ""}" data-action="fun-subject" data-subject="${f.id}">${f.label}</button>`).join("")}</div>` : ""}
      ${state.funTab === "riddles" ? `<div class="subject-picker"><span class="eyebrow">Lọc loại</span>${[["all", "Tất cả"], ["Đố", "Đố vui"], ["Mẹo", "Mẹo"]].map(([id, label]) => `<button type="button" class="exam-subject ${state.funKind === id ? "selected" : ""}" aria-pressed="${state.funKind === id}" data-action="fun-kind" data-kind="${id}">${label}</button>`).join("")}</div>` : ""}
      ${bodyHtml || ""}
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
      <div class="lesson-heading"><div><h1>Bảng tuần hoàn các nguyên tố hóa học</h1><p>Bấm vào từng ô nguyên tố để xem số proton, chu kì, nhóm và phân loại kim loại / phi kim / khí hiếm.</p></div></div>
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
    const filters = [{ id: "all", label: "Tất cả bộ đề" }, { id: "stage", label: "Giữa kì & cuối kì" }, { id: "math", label: "Toán" }, { id: "science", label: "Khoa học tự nhiên" }, { id: "english", label: "Tiếng Anh" }, { id: "mixed", label: "Liên môn" }];
    const visibleExams = data.exams.filter(exam => state.examFilter === "all" || (state.examFilter === "stage" ? Boolean(exam.stage) : state.examFilter === "mixed" ? exam.subjectIds.length > 1 : exam.subjectIds.length === 1 && exam.subjectIds[0] === state.examFilter));
    const history = progress.examAttempts || {};
    const now = lich.luc();
    const card = (exam, index) => {
      const units = examUnits(exam), scope = examScope(exam), ahead = exam.stage && examTerm(exam) === now.ky && now.pha !== "he" && !units.every(lich.daHoc);
      // Đầu học kì, đề trộn có thể ít câu hơn hoặc chưa có câu nào: đếm thử để ghi đúng số câu.
      const size = scope.length < units.length ? (scope.length ? pickExamQuestions(exam).length : 0) : exam.count;
      const note = scope.length && !size ? "Các bài đã học trong kì này chưa có câu dạng này" : !scope.length ? `Mở từ tuần ${Math.min(...units.map(lich.bai).filter(item => item.ky === now.ky).map(item => item.tu))}, khi lớp học tới` : ahead ? "Có phần lớp chưa học tới" : scope.length < units.length ? "Chỉ lấy phần lớp đã học trong kì này" : "";
      const record = history[exam.id];
      const mockRecord = progress.mockAttempts?.[exam.id];
      const subjectsLabel = exam.subjectIds.length > 1 ? "Toán + Khoa học tự nhiên" : data.subjects.find(subject => subject.id === exam.subjectIds[0]).title;
      return `<article class="exam-card exam-tone-${index % 4}"><div class="exam-card-top"><span class="exam-index">${String(index + 1).padStart(2, "0")}</span><span class="exam-duration">${size ? `${size} câu` : "Chưa mở"}</span></div><p class="exam-category">${escapeHtml(exam.category)}</p><h2>${escapeHtml(exam.title)}</h2><p>${escapeHtml(exam.description)}</p>${note ? `<p class="lh-ghi">${note}</p>` : ""}<div class="exam-card-foot"><span>${subjectsLabel}${record ? ` · Đã làm ${record.attempts} lượt · tốt nhất ${record.bestPercent}%` : " · Chưa làm"}${mockRecord ? ` · Thi thử tốt nhất ${mockRecord.bestPercent}%` : ""}</span>${size ? `<div class="exam-card-actions"><button type="button" class="outline-button" data-action="mock-open" data-exam="${exam.id}">Thi thử ${window.NemMockExam.minutesFor(size)} phút</button><button type="button" class="small-primary" data-action="start-exam" data-exam="${exam.id}">Luyện đề <span>→</span></button></div>` : ""}</div></article>`;
    };
    const grid = list => `<div class="exam-grid">${list.map(card).join("")}</div>`;
    const other = now.ky === 1 ? 2 : 1, summer = now.pha === "he";
    const mine = visibleExams.filter(exam => summer || [now.ky, "chung"].includes(examTerm(exam)));
    const later = summer ? [] : visibleExams.filter(exam => examTerm(exam) === other), year = summer ? [] : visibleExams.filter(exam => examTerm(exam) === "nam");
    const fold = (title, list) => list.length ? `<details class="lh-gap"><summary>${title} <span>${list.length} đề</span></summary>${grid(list)}</details>` : "";
    const cards = visibleExams.length && `<h2 class="lh-dau-de">${summer ? "Ôn hè cả năm" : `${lich.tenKy(now.ky)} (đang học)`}</h2>${mine.length ? grid(mine) : '<p class="empty-exams">Mục này chưa có đề trong học kì đang học.</p>'}${fold(`${lich.tenKy(other)} (${other === 2 ? "chưa học" : "đã học xong"})`, later)}${fold("Tổng ôn cả năm, dành cho hè", year)}`;
    return `<section class="exams-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>${data.exams.length} bộ đề · ${allBank().length} câu hỏi</span></div><div class="exams-hero"><div><h1>Mỗi ngày, một lượt vững kiến thức.</h1><p>Chọn đề theo môn, chương hoặc học kì. Mỗi lượt tự trộn câu từ ngân hàng ${allBank().length} câu; <b>Luyện đề</b> cho gợi ý và lời giải sau từng câu, <b>Thi thử</b> tính giờ và chỉ chấm khi nộp bài.</p></div><img src="${MASCOT_SRC}" alt="Nem đồng hành khi ôn tập" /></div>
      <div class="subject-picker"><span class="eyebrow">Lọc bộ đề</span>${filters.map(filter => `<button type="button" data-action="exam-filter" data-filter="${filter.id}" aria-pressed="${state.examFilter === filter.id}" class="exam-subject ${state.examFilter === filter.id ? "selected" : ""}">${filter.label}</button>`).join("")}</div>
      ${cards || `<div class="empty-exams">Chưa có bộ đề trong mục này.</div>`}
      <div class="exam-mix-note"><span>✦</span><div><strong>Câu hỏi và cách làm đa dạng</strong><p>Trắc nghiệm, đúng/sai, chọn nhiều đáp án, tính toán nhập số (nhận cả phân số và số thập phân). Tiếng Anh có thêm câu nghe, gõ từ, sắp xếp câu và bài đọc.</p></div></div></section>`;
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
    const typeLabel = english.question.label(q) || { choice: "Chọn một đáp án", tf: "Đúng hay sai?", multi: "Chọn tất cả đáp án đúng", number: "Nhập kết quả" }[q.type];
    let controls = "";
    if (q.type === "number") {
      const isFrac = expectsFraction(q);
      controls = `<div class="number-answer"><label for="numberInput">Đáp án của em${isFrac ? " (nhập phân số như 3/5 hoặc số thập phân)" : ""}</label><div><button type="button" class="minus-key" data-action="toggle-minus" aria-label="Thêm hoặc bỏ dấu trừ" ${answered ? "disabled" : ""}>+/−</button><input id="numberInput" inputmode="${isFrac ? "text" : "decimal"}" autocomplete="off" placeholder="${isFrac ? "Ví dụ: 3/5 hoặc 0,6" : "Ví dụ: 12 hoặc 1,5"}" value="${escapeHtml(run.textAnswer)}" ${answered ? "disabled" : ""}><span>${q.unit ? escapeHtml(q.unit) : ""}</span></div></div>`;
    } else if (english.question.isOwn(q)) {
      controls = english.question.controls(q, run, { inputId: "numberInput", action: "select-answer", disabled: answered });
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
    return `<section class="quiz-view"><div class="view-back"><button type="button" class="back-button" data-action="leave-quiz">← ${run.mode === "exam" ? "Thoát đề" : "Về hành trình"}</button>${music.buttonHtml()}<span class="quiz-context">${escapeHtml(q.subjectTitle)} ${q.unitTitle ? `· ${escapeHtml(q.unitTitle)}` : ""}</span></div><div class="quiz-progress-head"><div><p class="eyebrow">${run.mode === "exam" ? "Luyện đề" : run.mode === "daily" ? "Mỗi ngày một ít" : run.mode === "review" ? "Luyện lại" : "Luyện tập theo chủ đề"}</p><h1>${escapeHtml(run.title)}</h1></div><span class="question-count">Câu <strong>${run.index + 1}</strong> / ${total}</span></div><div class="progress-track"><span style="width:${progressPercent}%"></span></div>
      <div class="gd-play">${window.NemGiaoDien.mate(run, answered, correct)}<div class="quiz-card"><div class="question-topline"><span class="question-type">${typeLabel}</span><span class="level-tag">${escapeHtml(q.level || "Tổng hợp")}</span>${run.mode === "daily" && q.vai !== "tron" ? `<span class="lh-vai">${q.vai === "on" ? "Ôn lại câu cũ" : "Câu khó hôm nay"}</span>` : ""}</div>${english.question.before(q)}<h2>${formatMathHtml(q.prompt)}</h2>${controls}${hint}${feedback}<div class="quiz-actions">${!answered ? `<button type="button" class="hint-button" data-action="toggle-hint">${run.showHint ? "Ẩn gợi ý" : "✦ Xem gợi ý"}</button><button type="button" class="primary-button" data-action="check-answer" ${canCheck(q, run) ? "" : "disabled"}>Chốt đáp án <span>→</span></button>` : `<button type="button" class="primary-button" data-action="next-question">${run.index === total - 1 ? "Xem kết quả" : "Câu tiếp theo"} <span>→</span></button>`}</div></div></div><div class="quiz-footline"><span>✦ Trả lời xong sẽ hiện lời giải từng bước.</span><span>${run.score} câu đúng tính đến lúc này</span></div></section>`;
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
    if (/^-?\d+(\.\d+)?%$/.test(clean)) return Number(clean.slice(0, -1)) / 100;
    if (/^-?\d+(\.\d+)?$/.test(clean)) return Number(clean);
    return NaN;
  }
  // Bỏ phần học sinh hay gõ thêm: "x =", đơn vị trùng với đề, dấu chấm ngăn hàng nghìn.
  function cleanTypedAnswer(question, text) {
    const plainUnit = value => String(value ?? "").toLowerCase().replace(/\s+/g, "").replace(/²/g, "2").replace(/³/g, "3").replace(/độ/g, "°");
    let clean = plainUnit(text).replace(/^[a-zà-ỹ]=/, "");
    const unit = plainUnit(question.unit);
    if (unit && clean.endsWith(unit)) clean = clean.slice(0, -unit.length);
    else if (/^[−–—+-]?\d[\d.,/]*%$/.test(clean)) {
      const inPercent = !unit && /%|phần trăm/i.test(question.prompt);
      clean = inPercent ? clean.slice(0, -1) : clean;
    } else if (!unit) {
      const tail = clean.match(/^[−–—+-]?\d[\d.,/]*([a-zà-ỹ°].*)$/)?.[1];
      if (tail && plainUnit(question.prompt).includes(tail)) clean = clean.slice(0, -tail.length);
    }
    if (/^[−–—+-]?\d{1,3}(\.\d{3})+,\d+$/.test(clean)) clean = clean.replace(/\./g, "");
    return clean;
  }
  function matchesNumber(question, text) {
    const userNorm = normalizeNumber(text);
    const userVal = parseNumericValue(text);
    return question.answer.some(answer => {
      if (normalizeNumber(answer) === userNorm) return true;
      const ansVal = parseNumericValue(answer);
      return Number.isFinite(userVal) && Number.isFinite(ansVal) && Math.abs(userVal - ansVal) <= 1e-6;
    });
  }
  function evaluateAnswer(question, run) {
    if (english.question.isOwn(question)) return english.question.evaluate(question, run);
    if (question.type === "number") {
      const typed = cleanTypedAnswer(question, run.textAnswer);
      // "1.700" có thể là một nghìn bảy trăm hoặc 1,7: đúng theo cách đọc nào cũng được chấm đúng.
      const readings = /^[−–—+-]?\d{1,3}(\.\d{3})+$/.test(typed) ? [typed, typed.replace(/\./g, "")] : [typed];
      return readings.some(reading => matchesNumber(question, reading));
    }
    if (question.type === "multi") {
      return question.answer.length === run.selected.length &&
        [...question.answer].sort((a, b) => a - b).every((value, i) => value === [...run.selected].sort((a, b) => a - b)[i]);
    }
    return question.answer === run.selected;
  }
  function answerText(question) {
    if (english.question.isOwn(question)) return english.question.answerText(question);
    if (question.type === "number") {
      const shown = [...new Set(question.answer.map(answer => String(answer).replace(".", ",").replace("-", "−")))].join(" hoặc ");
      return `${shown}${question.unit ? `${/^[°%]$/.test(question.unit) ? "" : " "}${question.unit}` : ""}`;
    }
    if (question.type === "multi") return question.answer.map(index => question.options[index]).join("; ");
    return question.options[question.answer];
  }
  function canCheck(question, run) {
    if (english.question.isOwn(question)) return english.question.isAnswered(question, run);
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
    return `<section class="result-view">${result.stars ? window.NemGiaoDien.confetti() : ""}<div class="view-back"><button type="button" class="back-button" data-action="home">← Về hành trình</button><span>Kết quả của em</span></div><div class="result-card"><div class="result-illustration"><img src="${MASCOT_SRC}" alt="Nem chúc mừng kết quả học tập" /></div><div class="result-copy"><p class="eyebrow">Đã làm xong ${run.mode === "exam" ? "đề kiểm tra" : "lượt luyện"}</p><h1>${title}</h1><p class="result-summary">${escapeHtml(run.title)} · ${result.score}/${result.total} câu đúng</p>${run.mode === "daily" ? `<p class="result-summary">Hôm nay thế là đủ rồi, mai gặp lại nhé! Chuỗi của em: <b>${lich.chuoi(progress.ngayHoc).dem} ngày</b>.${result.wrong?.length ? " Câu sai sẽ quay lại vào ngày mai." : ""}</p>` : ""}<div class="score-ring" style="--score:${rate}%"><div><strong>${rate}%</strong><span>kết quả</span></div></div><div class="result-stars">${"★".repeat(result.stars || 0)}${"☆".repeat(3 - (result.stars || 0))}<span>${result.stars ? `+${result.stars} sao` : "Đạt từ 55% để nhận sao"}</span></div><div class="result-buttons">${run.mode === "level" ? `<button type="button" class="primary-button" data-action="open-lesson" data-unit="${run.items[0].unitId}">Về trang bài học</button>` : ""}${run.mode === "daily" ? `<button type="button" class="primary-button" data-action="open-truyen">${window.PhieuLuu.truyen(progress.phieuLuu ||= {}, progress.ngayHoc).moi ? "Đọc đoạn mới" : "Đọc truyện"}</button><button type="button" class="outline-button" data-action="open-tram">Vào trạm</button><button type="button" class="outline-button" data-action="home">Về hành trình</button>` : `<button type="button" class="${run.mode === "level" ? "outline-button" : "primary-button"}" data-action="retry-run">Làm lại lượt này</button><button type="button" class="outline-button" data-action="home">Về hành trình</button>`}</div></div></div>${wrongList}</section>`;
  }

  // Các câu có giá trị tuyệt đối trong ngân hàng Toán, dùng cho nút luyện ở sơ đồ tư duy.
  function absQuestions() {
    return allBank().filter(q => q.subjectId === "math" && /\|[^|]+\||giá trị tuyệt đối/i.test([q.prompt, ...(q.options || [])].join(" ")));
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
    state.run = { items: mixRunAnswers(items), mode, title, examId, index: 0, selected: [], textAnswer: "", checked: false, showHint: false, score: 0, wrong: [], stars: 0 };
    state.page = mode === "exam" ? "exam" : "quiz";
    progress.sessions += 1; saveProgress(); render();
  }
  /* Đề thuộc học kì nào: 1, 2, "chung" (lấy bài của cả hai kì) hoặc "nam" (tổng ôn cả năm). */
  const examUnits = exam => exam.unitIds || data.subjects.filter(subject => exam.subjectIds.includes(subject.id)).flatMap(subject => subject.units.map(unit => unit.id));
  function examTerm(exam) {
    if (exam.id === "math-full") return "nam";
    const terms = [...new Set(examUnits(exam).map(id => lich.bai(id).ky))];
    return terms.length === 1 ? terms[0] : "chung";
  }
  /* Bài được phép ra trong đề. Đề ôn của kì đang học chỉ lấy bài lớp đã học tới; đề giữa kì, cuối kì giữ nguyên phạm vi. */
  function examScope(exam) {
    const now = lich.luc(), term = examTerm(exam), units = examUnits(exam);
    if (now.pha === "he" || term === "nam" || exam.stage || (term !== "chung" && term !== now.ky)) return units;
    return units.filter(lich.daHoc);
  }
  // Đề cố định (có questionKeys) lấy đúng danh sách câu; các đề khác trộn mới mỗi lượt.
  function pickExamQuestions(source) {
    const exam = { ...source, unitIds: examScope(source) };
    if (exam.questionKeys?.length) {
      const byKey = new Map(allBank().filter(question => question.key).map(question => [question.key, question]));
      const fixed = exam.questionKeys.map(key => byKey.get(key)).filter(Boolean);
      if (fixed.length === exam.count) return fixed;
    }
    if (exam.english) return english.pickExam(exam, allBank());
    if (exam.levels?.length) return pickByLevel(exam);
    return pickBalanced(data.subjects.filter(subject => exam.subjectIds.includes(subject.id)), exam.count, exam.unitIds);
  }
  // Đề chỉ lấy một số mức độ (ví dụ vận dụng): chia lượt qua từng chủ đề, chủ đề nào cũng có câu.
  function pickByLevel(exam) {
    const pool = shuffle(allBank().filter(question => exam.subjectIds.includes(question.subjectId) && exam.levels.includes(question.level) && exam.unitIds.includes(question.unitId)));
    const lanes = shuffle([...new Set(pool.map(question => question.unitId))]).map(unitId => {
      const lane = pool.filter(question => question.unitId === unitId);
      // Khoảng một nửa số chủ đề bắt đầu bằng câu ở mức khó nhất.
      const hardest = exam.levels[exam.levels.length - 1];
      return Math.random() < 0.5 ? lane.sort((a, b) => (a.level === hardest) - (b.level === hardest)) : lane;
    });
    const picks = [];
    while (picks.length < exam.count && lanes.some(lane => lane.length)) {
      for (const lane of lanes) if (lane.length && picks.length < exam.count) picks.push(lane.pop());
    }
    return shuffle(picks);
  }
  function openExam(examId) {
    const exam = data.exams.find(item => item.id === examId);
    if (!exam) return;
    const items = pickExamQuestions(exam);
    if (items.length) startRun(items, "exam", `${exam.title} · ${items.length} câu`, exam.id);
  }
  // Ghi một câu trả lời: vào sổ câu sai và sổ hằng ngày của báo cáo tuần.
  function ghiCau(question, isRight) { mistakes.record(question, isRight); window.BaoCao.ghi(progress.nhatKy, question.unitId || "khac", isRight); }
  function finishRun() {
    const run = state.run;
    const rate = percent(run.score, run.items.length);
    run.stars = rate >= 90 ? 3 : rate >= 75 ? 2 : rate >= 55 ? 1 : 0;
    run.result = { score: run.score, total: run.items.length, stars: run.stars, wrong: [...run.wrong] };
    if (run.mode === "daily") { run.stars = run.result.stars = Math.max(1, run.stars); progress.ngayHoc = lich.themNgay(progress.ngayHoc); saveDaily(null); }
    progress.stars += run.stars;
    if (run.mode === "unit") {
      const unitId = run.items[0]?.unitId;
      if (unitId) {
        if (rate >= 70) progress.completed = [...new Set([...progress.completed, unitId])];
        const prior = progress.best[unitId];
        if (!prior || rate > prior.percent) progress.best[unitId] = { score: run.score, total: run.items.length, percent: rate };
      }
    }
    // Tiếng Anh luyện theo bậc: đủ bốn bậc từ 70% thì qua chặng, điểm chặng là trung bình bốn bậc.
    if (run.mode === "level") {
      const { unitId, level } = run.items[0];
      progress.englishLevels ||= {};
      const levels = progress.englishLevels[unitId] ||= {};
      levels[level] = Math.max(levels[level] || 0, rate);
      const done = english.levels.map(name => levels[name]);
      if (done.every(value => value >= 70)) {
        progress.completed = [...new Set([...progress.completed, unitId])];
        const average = Math.round(done.reduce((sum, value) => sum + value, 0) / done.length);
        const total = selectedSubject().units.find(unit => unit.id === unitId)?.questions.length || run.items.length;
        if (average > (progress.best[unitId]?.percent || 0)) progress.best[unitId] = { score: Math.round(total * average / 100), total, percent: average };
      }
    }
    if (run.mode === "exam" && run.examId) {
      progress.examAttempts ||= {};
      const previous = progress.examAttempts[run.examId] || { attempts: 0, bestPercent: 0 };
      progress.examAttempts[run.examId] = { attempts: previous.attempts + 1, bestPercent: Math.max(previous.bestPercent, rate), latestPercent: rate };
    }
    progress.lastDay = today();
    playTone("complete");
    saveProgress(); state.page = "result"; render();
  }

  const music = window.NemNhacNen.create({
    isOn: () => progress.sound && progress.music,
    toggle: () => {
      // Âm thanh chung đang tắt mà em bật nhạc thì mở lại cả hai.
      const turnOn = !(progress.sound && progress.music);
      progress.music = turnOn;
      if (turnOn) progress.sound = true;
      saveProgress(); setHeader();
    }
  });
  const mockExam = window.NemMockExam.create({
    musicButton: music.buttonHtml,
    appView, exams: data.exams, escapeHtml, formatMathHtml, evaluateAnswer, answerText, expectsFraction, render, english: english.question,
    sizeOf: exam => pickExamQuestions(exam).length,
    pickQuestions: exam => mixRunAnswers(pickExamQuestions(exam)),
    showPage: () => { state.run = null; state.page = "mock"; render(); },
    leave: () => requestLeaveIfNeeded(() => { state.run = null; state.page = "exams"; render(); }),
    onStart: () => { progress.sessions += 1; saveProgress(); },
    onFinish: result => {
      pendingLeaveAction = null;
      document.getElementById("confirmDialog")?.close();
      // Câu bỏ trống không ghi vào sổ câu sai vì chưa biết em có làm được không.
      result.items.forEach((question, index) => { if (result.answered[index]) ghiCau(question, result.marks[index]); });
      progress.stars += result.stars;
      progress.mockAttempts ||= {};
      const previous = progress.mockAttempts[result.examId] || { attempts: 0, bestPercent: 0 };
      progress.mockAttempts[result.examId] = { attempts: previous.attempts + 1, bestPercent: Math.max(previous.bestPercent, result.rate), latestPercent: result.rate };
      progress.lastDay = today();
      playTone("complete");
      saveProgress();
    }
  });

  appView.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (mockExam.handleClick(button)) return;
    if (action === "home") { state.page = "home"; state.run = null; render(); }
    else if (action === "open-exams") { state.page = "exams"; state.run = null; render(); }
    else if (action === "open-proofs") { state.page = "proofs"; state.run = null; render(); window.scrollTo(0, 0); }
    else if (action === "open-periodic") { state.page = "periodic"; state.run = null; render(); }
    else if (action === "open-nang-cao") { window.NangCao.veDau(); state.page = "nang-cao"; state.run = null; render(); }
    else if (action === "open-truyen" || action === "open-trum") { state.page = "phieu-luu"; state.moTrang = action.slice(5); state.run = null; render(); }
    else if (action === "open-tram") { state.page = "tram"; state.run = null; render(); }
    else if (action === "open-labs") { state.page = "labs"; state.labUnit = button.dataset.unit || ""; state.run = null; render(); }
    else if (action === "open-mindmap") {
      const id = button.dataset.map || "";
      const unitId = id === "abs" ? "m-real" : id;
      const subjectId = button.dataset.subject || data.subjects.find(item => item.units.some(unit => unit.id === unitId))?.id;
      if (subjectId) state.subjectId = subjectId;
      state.page = "mindmap"; state.mapId = id; state.run = null; render();
    }
    else if (action === "practice-abs") startRun(shuffle(absQuestions()), "review", "Luyện giá trị tuyệt đối");
    else if (action === "open-mistakes") { state.page = "mistakes"; state.run = null; render(); }
    else if (action === "practice-mistakes" || action === "practice-weak") {
      const unitId = button.dataset.unit || "";
      const items = action === "practice-weak" ? mistakes.weakSession(unitId) : mistakes.mistakeSession(unitId);
      if (items.length) startRun(items, "review", action === "practice-weak" ? items[0].unitTitle : "Luyện lại câu sai");
    }
    else if (action === "open-fun") { state.page = "fun"; state.run = null; render(); }
    else if (action === "fun-tab") { state.funTab = button.dataset.tab; render(); }
    else if (action === "fun-kind") { state.funKind = button.dataset.kind; render(); }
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
    else if (action === "exam-filter") { state.examFilter = button.dataset.filter; state.page = "exams"; render(); }
    else if (action === "periodic-family") { state.periodicFamily = button.dataset.family; render(); }
    else if (action === "toggle-core-elements") { state.periodicCoreOnly = !state.periodicCoreOnly; render(); }
    else if (action === "select-element") { state.selectedElementZ = Number(button.dataset.z); playTone("pop"); render(); }
    else if (action === "select-ky") { state.ky = Number(button.dataset.ky); render(); }
    else if (action === "select-subject") { state.subjectId = button.dataset.subject; state.page = "home"; render(); }
    else if (action === "open-lesson") openUnit(button.dataset.unit, "lesson");
    else if (action === "start-unit") {
      const subject = data.subjects.find(item => item.units.some(unit => unit.id === button.dataset.unit));
      const unit = subject?.units.find(item => item.id === button.dataset.unit);
      if (!unit) return;
      const items = unit.questions.map((question, index) => ({ ...question, id: `${unit.id}-${index}`, unitId: unit.id, unitTitle: unit.title, subjectId: subject.id, subjectTitle: subject.title }));
      state.subjectId = subject.id; state.unitId = unit.id;
      startRun(unit.english ? english.easyFirst(items) : shuffle(items), "unit", unit.title);
    }
    else if (action === "start-level") {
      const { unit: unitId, level } = button.dataset;
      const items = allBank().filter(question => question.unitId === unitId && question.level === level);
      const subject = data.subjects.find(item => item.units.some(unit => unit.id === unitId));
      state.subjectId = subject.id; state.unitId = unitId;
      startRun(english.easyFirst(items), "level", `${items[0].unitTitle}: ${level}`);
    }
    else if (action === "open-dict") { state.page = "dict"; state.dictQuery = ""; state.run = null; render(); }
    else if (action === "open-stories") { state.page = "stories"; state.run = null; render(); }
    else if (action === "open-story") { state.page = "story"; state.storyId = button.dataset.story; state.run = null; render(); window.scrollTo(0, 0); }
    else if (action === "open-tenses" || action === "open-verbs") { state.page = action.slice(5); state.run = null; render(); window.scrollTo(0, 0); }
    else if (action === "open-dich") { state.page = "dich"; state.dichUnit = button.dataset.unit || ""; state.run = null; render(); window.scrollTo(0, 0); }
    else if (action === "open-tense") { state.page = "tense"; state.tenseId = button.dataset.tense; state.run = null; render(); window.scrollTo(0, 0); }
    else if (action === "start-tense") {
      const { tense } = button.dataset, found = window.NEM_TIENG_ANH.tenses.list.find(item => item.id === tense);
      state.subjectId = "english";
      startRun(english.tenseItems(tense, allBank()), "tense", found ? `Thì ${found.name.toLowerCase()}` : "Luyện trộn các thì");
    }
    else if (action === "start-verbs") { state.subjectId = "english"; startRun(english.verbItems(button.dataset.set), "tense", "Động từ bất quy tắc"); }
    else if (action === "slide-prev" && state.slide > 0) { state.slide -= 1; render(); }
    else if (action === "slide-next" && state.slide < selectedUnit().slides.length - 1) { state.slide += 1; render(); }
    else if (action === "slide-to") { state.slide = Number(button.dataset.slide); render(); }
    else if (action === "start-daily") startDaily();
    else if (action === "start-exam") openExam(button.dataset.exam);
    else if (action === "select-answer" && state.run && !state.run.checked) {
      const q = state.run.items[state.run.index]; const index = Number(button.dataset.answer);
      if (q.type === "multi" || q.type === "order") state.run.selected = state.run.selected.includes(index) ? state.run.selected.filter(item => item !== index) : [...state.run.selected, index];
      else state.run.selected = index;
      render();
    }
    else if (action === "toggle-minus") {
      // Bàn phím số trên iPhone không có dấu trừ.
      const input = button.parentElement.querySelector("input");
      const value = input.value.trim();
      input.value = /^[−–—-]/.test(value) ? value.slice(1) : `-${value}`;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    }
    else if (action === "toggle-hint" && state.run) { state.run.showHint = !state.run.showHint; render(); }
    else if (action === "check-answer" && state.run && canCheck(state.run.items[state.run.index], state.run)) {
      const run = state.run; const question = run.items[run.index]; run.checked = true;
      const isRight = evaluateAnswer(question, run);
      ghiCau(question, isRight); saveProgress();
      run.streak = isRight ? (run.streak || 0) + 1 : 0;
      if (isRight) { run.score += 1; playTone(true); }
      else { run.wrong.push(question); playTone(false); }
      if (run.mode === "daily") saveDaily(run);
      render();
    }
    else if (action === "next-question" && state.run) {
      if (state.run.index >= state.run.items.length - 1) finishRun();
      else { state.run.index += 1; state.run.selected = []; state.run.textAnswer = ""; state.run.checked = false; state.run.showHint = false; if (state.run.mode === "daily") saveDaily(state.run); render(); }
    }
    else if (action === "leave-quiz") {
      requestLeaveIfNeeded(() => { state.page = "home"; state.run = null; render(); });
    }
    else if (action === "retry-run" && state.run) {
      const { mode, title, examId, items } = state.run;
      if (mode === "exam" && examId) openExam(examId);
      else startRun(items[0]?.subjectId === "english" ? english.easyFirst(items) : shuffle(items), mode, title);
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
      state.soundLab.time = Math.max(0.05, Math.min(4, Number(event.target.value) || 1));
      // Chỉ vẽ lại hình và số, giữ nguyên thanh trượt để ngón tay kéo liền mạch.
      const fresh = document.createElement("div");
      fresh.innerHTML = renderGamesHtml();
      [".lab-slider-row b", ".lab-visual", ".lab-readout"].forEach(selector => appView.querySelector(selector)?.replaceWith(fresh.querySelector(selector)));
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
      else if (target === "open-mistakes") state.page = "mistakes";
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

  document.getElementById("soundToggle").addEventListener("click", () => { progress.sound = !progress.sound; saveProgress(); setHeader(); music.refresh(); if (progress.sound) playTone("pop"); });
  document.getElementById("installButton").addEventListener("click", async () => {
    if (installPrompt) { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; setHeader(); }
    else document.getElementById("installDialog").showModal();
  });
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; setHeader(); });
  window.addEventListener("appinstalled", () => { installPrompt = null; installed = true; setHeader(); });
  // Tự cập nhật bản cài trên máy: xem cap-nhat.js.
  if (!window.__NEM_STANDALONE_PREVIEW__) window.CapNhat?.chay({ man: () => state.page, ranh: () => state.page === "home" });
  // Đổi lịch học, hoặc mở lại app khi đã sang ngày mới, thì vẽ lại trang có nội dung theo lịch.
  let shownDay = today();
  const refresh = () => { shownDay = today(); if (["home", "exams", "mistakes"].includes(state.page)) render(); };
  window.KE_HOACH.veLai = () => { state.ky = 0; refresh(); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden && shownDay !== today()) refresh(); });
  // Báo cáo tuần cho bố mẹ (bao-cao.js).
  window.BaoCao.gan({
    tenKho: "Đấu trường", dang: () => "nem", chu: formatMathHtml,
    ds: () => [{
      id: "nem", ten: "con", so: progress.nhatKy, ngayHoc: progress.ngayHoc, nangCao: progress.nangCao, phieuLuu: progress.phieuLuu,
      yeuCu: () => mistakes.weakUnits().map(({ unit, percent, reason }) => ({ id: unit.id, p: percent, chu: reason })),
      cauSai: () => mistakes.oftenWrong().slice(0, 3).map(item => ({ de: item.prompt, chon: item.options, dap: answerText(item), n: item.wrongTimes, bai: item.unitId }))
    }],
    moBai: (_ai, id) => { openUnit(id, "lesson"); window.scrollTo(0, 0); }
  });
  if (mockExam.resume()) state.page = "mock";
  render();
})();
