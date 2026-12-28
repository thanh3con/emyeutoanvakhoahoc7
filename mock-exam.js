/* Chế độ thi thử: có đồng hồ đếm ngược, chỉ chấm và hiện lời giải khi nộp bài hoặc hết giờ.
   app.js gọi window.NemMockExam.create(ctx) và hiển thị kết quả của template() khi state.page === "mock". */
window.NemMockExam = (() => {
  "use strict";
  const RUN_STORAGE = "nem-kham-pha-7-mock-run-v1";
  const MINUTES_PER_QUESTION = 1.5;
  const MASCOT_SRC = "./assets/nem-chibi.png";

  // Khoảng 1,5 phút mỗi câu, làm tròn đến 5 phút gần nhất.
  function minutesFor(count) { return Math.max(5, Math.round(count * MINUTES_PER_QUESTION / 5) * 5); }
  function formatClock(ms) {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  }
  function formatDuration(ms) {
    const seconds = Math.max(0, Math.round(ms / 1000));
    const minutes = Math.floor(seconds / 60);
    return minutes ? `${minutes} phút${seconds % 60 ? ` ${seconds % 60} giây` : ""}` : `${seconds} giây`;
  }
  function formatMark(score, total) {
    return (total ? Math.round(score / total * 100) / 10 : 0).toLocaleString("vi-VN", { maximumFractionDigits: 1 });
  }

  function create(ctx) {
    const { appView, escapeHtml, formatMathHtml } = ctx;
    let view = "none"; // none | intro | run | confirm | result
    let exam = null;
    let run = null;
    let timer = 0;
    let reviewAll = false;

    function findExam(id) { return ctx.exams.find(item => item.id === id); }
    function isActive() { return Boolean(run && !run.result); }
    function saveRun() {
      try { localStorage.setItem(RUN_STORAGE, JSON.stringify(run)); } catch { /* Không lưu được thì vẫn làm bài bình thường. */ }
    }
    function clearRun() {
      try { localStorage.removeItem(RUN_STORAGE); } catch { /* Bỏ qua. */ }
    }

    function open(examId) {
      exam = findExam(examId);
      if (!exam) return;
      run = null;
      view = "intro";
      ctx.showPage();
      window.scrollTo(0, 0);
    }
    function start() {
      const items = ctx.pickQuestions(exam);
      const now = Date.now();
      const limit = minutesFor(items.length) * 60000;
      run = {
        examId: exam.id, items, index: 0, startedAt: now, deadline: now + limit, limit,
        answers: items.map(() => ({ selected: null, textAnswer: "", flagged: false })), result: null
      };
      view = "run";
      reviewAll = false;
      ctx.onStart();
      saveRun();
      startTimer();
      ctx.render();
      window.scrollTo(0, 0);
    }
    // Mở lại bài đang làm dở sau khi tải lại trang. Đồng hồ vẫn chạy trong lúc đóng app.
    function resume() {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(RUN_STORAGE) || "null"); } catch { /* Bản lưu hỏng thì bỏ qua. */ }
      const valid = saved && findExam(saved.examId) && Array.isArray(saved.items) && saved.items.length &&
        Array.isArray(saved.answers) && saved.answers.length === saved.items.length && Number.isFinite(saved.deadline);
      if (!valid) { clearRun(); return false; }
      exam = findExam(saved.examId);
      run = saved;
      view = "run";
      if (Date.now() >= run.deadline) finish(true);
      else startTimer();
      return true;
    }
    // Gọi khi học sinh rời sang trang khác.
    function reset() {
      if (view === "none") return;
      stopTimer();
      clearRun();
      view = "none";
      run = null;
      exam = null;
    }

    function startTimer() {
      stopTimer();
      timer = window.setInterval(tick, 250);
    }
    function stopTimer() { window.clearInterval(timer); timer = 0; }
    function tick() {
      if (!isActive()) { stopTimer(); return; }
      const left = run.deadline - Date.now();
      if (left <= 0) { submit(true); return; }
      const clock = document.getElementById("mockClock");
      if (!clock) return;
      const text = formatClock(left);
      if (clock.textContent === text) return;
      clock.textContent = text;
      clock.parentElement.className = clockClass(left);
      const seconds = Math.ceil(left / 1000);
      if (seconds === 300 || seconds === 60) document.getElementById("mockNotice").textContent = `Còn ${seconds / 60} phút.`;
    }
    function clockClass(left) { return `mock-clock${left <= 60000 ? " is-urgent" : left <= 300000 ? " is-low" : ""}`; }

    function isAnswered(index) {
      const answer = run.answers[index];
      const question = run.items[index];
      if (ctx.english.isOwn(question)) return ctx.english.isAnswered(question, answer);
      if (question.type === "number") return Boolean(answer.textAnswer.trim());
      if (question.type === "multi") return Array.isArray(answer.selected) && answer.selected.length > 0;
      return Number.isInteger(answer.selected);
    }
    function blankCount() { return run.items.filter((_, index) => !isAnswered(index)).length; }

    function finish(timedOut) {
      const marks = run.items.map((question, index) => isAnswered(index) && ctx.evaluateAnswer(question, run.answers[index]));
      const score = marks.filter(Boolean).length;
      const total = run.items.length;
      const rate = Math.round(score / total * 100);
      run.result = {
        marks, answered: run.items.map((_, index) => isAnswered(index)), score, total, rate, timedOut, blank: blankCount(),
        stars: rate >= 90 ? 3 : rate >= 75 ? 2 : rate >= 55 ? 1 : 0,
        used: Math.min(run.limit, Date.now() - run.startedAt)
      };
      stopTimer();
      clearRun();
      view = "result";
      ctx.onFinish({ examId: run.examId, items: run.items, ...run.result });
    }
    function submit(timedOut) {
      if (!isActive()) return;
      finish(timedOut);
      ctx.render();
      window.scrollTo(0, 0);
    }

    function goTo(index) {
      run.index = Math.min(run.items.length - 1, Math.max(0, index));
      view = "run";
      saveRun();
      ctx.render();
      const card = appView.querySelector(".mock-card");
      if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
    }
    // Vẽ lại màn hình nhưng giữ vị trí bàn phím ở nút vừa bấm.
    function renderKeepingFocus(selector) {
      ctx.render();
      appView.querySelector(selector)?.focus({ preventScroll: true });
    }

    function handleClick(button) {
      const action = button.dataset.action;
      if (!action.startsWith("mock-")) return false;
      if (action === "mock-open") open(button.dataset.exam);
      else if (action === "mock-start" && view === "intro") start();
      else if (action === "mock-retry" && view === "result") open(run.examId);
      else if (action === "mock-leave") ctx.leave();
      else if (action === "mock-filter" && view === "result") { reviewAll = button.dataset.all === "1"; renderKeepingFocus(`[data-action="mock-filter"][data-all="${button.dataset.all}"]`); }
      else if (isActive()) {
        const answer = run.answers[run.index];
        if (action === "mock-answer") {
          const picked = Number(button.dataset.answer);
          if (["multi", "order"].includes(run.items[run.index].type)) {
            const current = answer.selected || [];
            answer.selected = current.includes(picked) ? current.filter(item => item !== picked) : [...current, picked];
          } else answer.selected = picked;
          saveRun();
          renderKeepingFocus(`[data-action="mock-answer"][data-answer="${picked}"]`);
        }
        else if (action === "mock-flag") { answer.flagged = !answer.flagged; saveRun(); renderKeepingFocus('[data-action="mock-flag"]'); }
        else if (action === "mock-go") goTo(Number(button.dataset.index));
        else if (action === "mock-confirm") { view = "confirm"; ctx.render(); window.scrollTo(0, 0); }
        else if (action === "mock-back") goTo(run.index);
        else if (action === "mock-submit" && view === "confirm") submit(false);
      }
      return true;
    }

    appView.addEventListener("input", event => {
      if (event.target.id !== "mockNumberInput" || !isActive()) return;
      run.answers[run.index].textAnswer = event.target.value;
      saveRun();
      const cell = appView.querySelector(`.mock-cell[data-index="${run.index}"]`);
      if (cell) { cell.className = cellClass(run.index); cell.setAttribute("aria-label", cellLabel(run.index)); }
      const count = document.getElementById("mockAnswered");
      if (count) count.textContent = String(run.items.length - blankCount());
    });
    appView.addEventListener("keydown", event => {
      if (event.target.id !== "mockNumberInput" || event.key !== "Enter" || !isActive()) return;
      event.preventDefault();
      if (run.index < run.items.length - 1) goTo(run.index + 1);
    });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && isActive()) tick(); });

    function cellClass(index) {
      return `mock-cell${isAnswered(index) ? " is-answered" : ""}${run.answers[index].flagged ? " is-flagged" : ""}${index === run.index ? " is-current" : ""}`;
    }
    function cellLabel(index) {
      return `Câu ${index + 1}, ${isAnswered(index) ? "đã trả lời" : "chưa trả lời"}${run.answers[index].flagged ? ", đánh dấu xem lại" : ""}`;
    }

    function introTemplate() {
      const size = ctx.sizeOf(exam), minutes = minutesFor(size);
      return `<section class="quiz-view"><div class="view-back"><button type="button" class="back-button" data-action="mock-leave">← Về danh sách đề</button></div>
        <div class="quiz-card mock-intro"><p class="eyebrow">Thi thử</p><h1>${escapeHtml(exam.title)}</h1>
        <div class="mock-facts"><div><strong>${size}</strong><span>câu hỏi</span></div><div><strong>${minutes}</strong><span>phút</span></div></div>
        <ul><li>Trong lúc làm bài không có gợi ý và chưa báo đúng sai.</li><li>Em có thể chuyển qua lại giữa các câu và sửa đáp án trước khi nộp.</li><li>Hết giờ, bài tự nộp với những câu em đã làm.</li><li>Đồng hồ vẫn chạy nếu em đóng app. Mở lại trước khi hết giờ là làm tiếp được.</li></ul>
        <button type="button" class="primary-button" data-action="mock-start">Bắt đầu tính giờ <span>→</span></button></div></section>`;
    }

    function headTemplate() {
      const left = run.deadline - Date.now();
      return `<div class="view-back"><button type="button" class="back-button" data-action="mock-leave">← Bỏ bài thi</button>${ctx.musicButton()}<span class="quiz-context">Thi thử</span></div>
        <div class="mock-bar"><div class="mock-bar-title"><strong>${escapeHtml(exam.title)}</strong><span>Đã trả lời <b id="mockAnswered">${run.items.length - blankCount()}</b>/${run.items.length} câu</span></div>
        <div class="${clockClass(left)}" role="timer" aria-label="Thời gian còn lại"><span id="mockClock">${formatClock(left)}</span></div>
        ${view === "confirm" ? "" : `<button type="button" class="outline-button" data-action="mock-confirm">Nộp bài</button>`}<span class="mock-sr" id="mockNotice" role="status"></span></div>`;
    }

    function runTemplate() {
      const question = run.items[run.index];
      const answer = run.answers[run.index];
      const total = run.items.length;
      const typeLabel = ctx.english.label(question) || { choice: "Chọn một đáp án", tf: "Đúng hay sai?", multi: "Chọn tất cả đáp án đúng", number: "Nhập kết quả" }[question.type];
      let controls = "";
      if (question.type === "number") {
        const fraction = ctx.expectsFraction(question);
        controls = `<div class="number-answer"><label for="mockNumberInput">Đáp án của em${fraction ? " (nhập phân số như 3/5 hoặc số thập phân)" : ""}</label><div><button type="button" class="minus-key" data-action="toggle-minus" aria-label="Thêm hoặc bỏ dấu trừ">+/−</button><input id="mockNumberInput" inputmode="${fraction ? "text" : "decimal"}" autocomplete="off" placeholder="${fraction ? "Ví dụ: 3/5 hoặc 0,6" : "Ví dụ: 12 hoặc 1,5"}" value="${escapeHtml(answer.textAnswer)}"><span>${question.unit ? escapeHtml(question.unit) : ""}</span></div></div>`;
      } else if (ctx.english.isOwn(question)) {
        controls = ctx.english.controls(question, answer, { inputId: "mockNumberInput", action: "mock-answer", disabled: false });
      } else {
        const multi = question.type === "multi";
        controls = `<div class="answer-options ${question.type === "tf" ? "tf-options" : ""} ${multi ? "multi-options" : ""}">${question.options.map((option, index) => {
          const chosen = multi ? (answer.selected || []).includes(index) : answer.selected === index;
          return `<button type="button" class="answer-choice ${chosen ? "chosen" : ""}" aria-pressed="${chosen}" data-action="mock-answer" data-answer="${index}"><span class="choice-mark">${multi ? (chosen ? "✓" : "") : String.fromCharCode(65 + index)}</span><span class="choice-text">${formatMathHtml(option)}</span></button>`;
        }).join("")}</div>`;
      }
      const cells = run.items.map((_, index) => `<button type="button" class="${cellClass(index)}" data-action="mock-go" data-index="${index}" aria-label="${cellLabel(index)}" ${index === run.index ? 'aria-current="true"' : ""}>${index + 1}</button>`).join("");
      const last = run.index === total - 1;
      return `<section class="quiz-view mock-view">${headTemplate()}
        <div class="quiz-card mock-card"><div class="question-topline"><span class="question-type">CÂU ${run.index + 1}/${total} · ${typeLabel}</span><button type="button" class="mock-flag ${answer.flagged ? "is-on" : ""}" data-action="mock-flag" aria-pressed="${answer.flagged}">${answer.flagged ? "★ Đã đánh dấu" : "☆ Xem lại sau"}</button></div>
        ${ctx.english.before(question)}<h2>${formatMathHtml(question.prompt)}</h2>${controls}
        <div class="quiz-actions"><button type="button" class="outline-button" data-action="mock-go" data-index="${run.index - 1}" ${run.index === 0 ? "disabled" : ""}>← Câu trước</button>${last ? `<button type="button" class="primary-button" data-action="mock-confirm">Nộp bài</button>` : `<button type="button" class="primary-button" data-action="mock-go" data-index="${run.index + 1}">Câu tiếp <span>→</span></button>`}</div></div>
        <nav class="mock-map" aria-label="Danh sách câu hỏi">${cells}</nav></section>`;
    }

    function confirmTemplate() {
      const blank = blankCount();
      const flagged = run.answers.filter(answer => answer.flagged).length;
      const status = blank ? `Em còn ${blank} câu chưa trả lời. Câu bỏ trống tính là sai.` : "Em đã trả lời hết các câu.";
      const firstBlank = run.items.findIndex((_, index) => !isAnswered(index));
      return `<section class="quiz-view mock-view">${headTemplate()}<div class="quiz-card mock-intro"><h1>Nộp bài bây giờ?</h1><p>${status}${flagged ? ` Có ${flagged} câu em đánh dấu để xem lại.` : ""} Nộp rồi thì không sửa được nữa.</p>
        <div class="mock-confirm-actions"><button type="button" class="outline-button" ${blank ? `data-action="mock-go" data-index="${firstBlank}"` : `data-action="mock-back"`}>${blank ? "Làm câu còn trống" : "Xem lại bài"}</button><button type="button" class="primary-button" data-action="mock-submit">Nộp bài</button></div></div></section>`;
    }

    function studentAnswer(index) {
      if (!isAnswered(index)) return "Bỏ trống";
      const question = run.items[index];
      const answer = run.answers[index];
      if (ctx.english.isOwn(question)) return ctx.english.given(question, answer);
      if (question.type === "number") return `${answer.textAnswer.trim()}${question.unit ? ` ${question.unit}` : ""}`;
      if (question.type === "multi") return [...answer.selected].sort((a, b) => a - b).map(item => question.options[item]).join("; ");
      return question.options[answer.selected];
    }
    function resultTemplate() {
      const result = run.result;
      const wrongCount = result.total - result.score;
      const showAll = reviewAll || wrongCount === 0;
      const rows = run.items.map((question, index) => ({ question, index, correct: result.marks[index] })).filter(row => showAll || !row.correct)
        .map(({ question, index, correct }) => `<li class="mock-review-item ${correct ? "is-right" : "is-wrong"}"><div class="mock-review-head"><b>Câu ${index + 1}</b><span>${correct ? "✓ Đúng" : isAnswered(index) ? "✕ Sai" : "Bỏ trống"}</span><small>${escapeHtml(question.unitTitle)}</small></div>
          <p class="mock-review-prompt">${formatMathHtml(question.prompt)}</p>${correct || !isAnswered(index) ? "" : `<p><b>Em trả lời:</b> ${formatMathHtml(studentAnswer(index))}</p>`}<p><b>Đáp án đúng:</b> ${formatMathHtml(ctx.answerText(question))}</p><p class="mock-review-explain">${formatMathHtml(question.explanation)}</p></li>`).join("");
      const filters = wrongCount ? `<div class="mock-filters"><button type="button" class="exam-subject ${showAll ? "" : "selected"}" aria-pressed="${!showAll}" data-action="mock-filter" data-all="0">Câu cần ôn (${wrongCount})</button><button type="button" class="exam-subject ${showAll ? "selected" : ""}" aria-pressed="${showAll}" data-action="mock-filter" data-all="1">Tất cả (${result.total})</button></div>` : "";
      return `<section class="result-view"><div class="view-back"><button type="button" class="back-button" data-action="mock-leave">← Về danh sách đề</button><span>Kết quả thi thử</span></div>
        <div class="result-card"><div class="result-illustration"><img src="${MASCOT_SRC}" alt="Nem" /></div><div class="result-copy"><p class="eyebrow">${result.timedOut ? "Hết giờ, bài đã tự nộp" : "Đã nộp bài"}</p><h1>${formatMark(result.score, result.total)} điểm</h1>
        <p class="result-summary">${escapeHtml(exam.title)} · đúng ${result.score}/${result.total} câu${result.blank ? ` · bỏ trống ${result.blank}` : ""} · làm trong ${formatDuration(result.used)}</p>
        <div class="result-stars">${"★".repeat(result.stars)}${"☆".repeat(3 - result.stars)}<span>${result.stars ? `+${result.stars} sao` : "Đạt từ 55% để nhận sao"}</span></div>
        <div class="result-buttons"><button type="button" class="primary-button" data-action="mock-retry">Thi đề mới</button><button type="button" class="outline-button" data-action="mock-leave">Về danh sách đề</button></div></div></div>
        <div class="mock-review"><div class="mock-review-title"><h2>Lời giải</h2>${filters}</div><ul>${rows}</ul></div></section>`;
    }

    function template() {
      if (view === "intro") return introTemplate();
      if (view === "run") return runTemplate();
      if (view === "confirm") return confirmTemplate();
      return resultTemplate();
    }

    // Câu đang chờ trả lời, để app biết lúc nào mở nhạc nền.
    function openQuestion() { return view === "run" && isActive() ? run.items[run.index] : null; }

    return { handleClick, isActive, openQuestion, reset, resume, template };
  }

  return { create, minutesFor };
})();
