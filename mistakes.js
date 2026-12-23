/* Sổ câu sai và gợi ý chủ đề yếu.
   Lưu ở khóa riêng, không đụng tới sao, điểm cao và tiến độ trong app.js. */
(() => {
  "use strict";
  const STORAGE = "nem-kham-pha-7-mistakes-v1";
  const RECENT_LIMIT = 20;   // chỉ xét 20 câu khác nhau làm gần nhất của mỗi chủ đề
  const MIN_ANSWERED = 5;    // ít hơn 5 câu thì chưa đủ để kết luận
  const WEAK_BELOW = 70;     // cùng mốc "Đạt" của app
  const SESSION_SIZE = 10;

  const plainObject = value => (value && typeof value === "object" && !Array.isArray(value) ? value : {});
  let memory = { wrong: {}, recent: {} };

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE) || "null");
      if (raw) memory = { wrong: plainObject(raw.wrong), recent: plainObject(raw.recent) };
    } catch { /* Không đọc được bộ nhớ thì dùng dữ liệu của phiên này. */ }
    return memory;
  }
  function save() {
    try { localStorage.setItem(STORAGE, JSON.stringify(memory)); } catch { /* Thiết bị có thể chặn bộ nhớ cục bộ. */ }
  }

  // Khóa dựa trên nội dung câu, nên không đổi khi trộn đáp án hoặc thêm câu mới vào ngân hàng.
  function keyOf(unitId, question) {
    const text = [question.type, question.prompt, ...[...(question.options || [])].sort()].join("|");
    let hash = 5381;
    for (let i = 0; i < text.length; i += 1) hash = ((hash * 33) ^ text.charCodeAt(i)) >>> 0;
    return `${unitId}:${hash.toString(36)}`;
  }

  function units() {
    return window.GRADE7.subjects.flatMap(subject => subject.units.map(unit => ({ subject, unit })));
  }
  function toItem(subject, unit, question, index) {
    return { ...question, id: `${unit.id}-${index}`, unitId: unit.id, unitTitle: unit.title, subjectId: subject.id, subjectTitle: subject.title };
  }
  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* Ghi kết quả một câu: sai thì vào sổ, đúng thì được gỡ khỏi sổ. */
  function record(question, isCorrect) {
    if (!question?.unitId) return;
    load();
    const key = keyOf(question.unitId, question);
    if (isCorrect) delete memory.wrong[key];
    else memory.wrong[key] = { times: (memory.wrong[key]?.times || 0) + 1, last: Date.now() };
    const recent = Array.isArray(memory.recent[question.unitId]) ? memory.recent[question.unitId] : [];
    memory.recent[question.unitId] = [...recent.filter(entry => entry[0] !== key), [key, isCorrect ? 1 : 0]].slice(-RECENT_LIMIT);
    save();
  }

  /* Câu sai theo chủ đề, câu sai mới nhất đứng trước. */
  function groups() {
    const { wrong } = load();
    return units().map(({ subject, unit }) => {
      const seen = new Set();
      const items = [];
      unit.questions.forEach((question, index) => {
        const key = keyOf(unit.id, question);
        if (!wrong[key] || seen.has(key)) return;
        seen.add(key);
        items.push({ ...toItem(subject, unit, question, index), wrongTimes: wrong[key].times || 1, wrongLast: wrong[key].last || 0 });
      });
      return { subject, unit, items: items.sort((a, b) => b.wrongLast - a.wrongLast) };
    }).filter(group => group.items.length);
  }
  function count() { return groups().reduce((sum, group) => sum + group.items.length, 0); }

  function mistakeSession(unitId = "") {
    const items = groups().filter(group => !unitId || group.unit.id === unitId).flatMap(group => group.items);
    return shuffle(items.sort((a, b) => b.wrongLast - a.wrongLast).slice(0, SESSION_SIZE));
  }

  /* Luyện chủ đề yếu: câu sai của chủ đề trước, rồi thêm câu khác cho đủ. */
  function weakSession(unitId) {
    const found = units().find(({ unit }) => unit.id === unitId);
    if (!found) return [];
    const picks = mistakeSession(unitId);
    const used = new Set(picks.map(item => keyOf(unitId, item)));
    for (const item of shuffle(found.unit.questions.map((question, index) => toItem(found.subject, found.unit, question, index)))) {
      if (picks.length >= SESSION_SIZE) break;
      const key = keyOf(unitId, item);
      if (!used.has(key)) { used.add(key); picks.push(item); }
    }
    return shuffle(picks);
  }

  /* Chủ đề yếu, yếu nhất đứng trước. Chưa đủ câu mới thì dựa vào điểm cao nhất đã lưu của chủ đề. */
  function weakUnits(best = {}) {
    const { recent } = load();
    return units().map(({ subject, unit }) => {
      const entries = Array.isArray(recent[unit.id]) ? recent[unit.id] : [];
      if (entries.length >= MIN_ANSWERED) {
        const right = entries.filter(entry => entry[1]).length;
        return { subject, unit, percent: Math.round(right / entries.length * 100), reason: `Đúng ${right}/${entries.length} câu làm gần đây` };
      }
      const saved = best?.[unit.id]?.percent;
      if (Number.isFinite(saved)) return { subject, unit, percent: saved, reason: `Điểm cao nhất mới đạt ${saved}%` };
      return null;
    }).filter(item => item && item.percent < WEAK_BELOW).sort((a, b) => a.percent - b.percent);
  }

  function weakCards(list, { escape }) {
    return `<div class="weak-grid">${list.map(({ subject, unit, percent, reason }) => `
      <article class="weak-card"><div class="weak-card-top"><span>${escape(subject.title)}</span><strong>${percent}%</strong></div>
        <h3>${escape(unit.title)}</h3><p>${escape(reason)}</p><div class="weak-bar"><span style="width:${percent}%"></span></div>
        <div class="weak-actions"><button type="button" class="outline-button" data-action="open-lesson" data-unit="${unit.id}">Xem bài học</button><button type="button" class="small-primary" data-action="practice-weak" data-unit="${unit.id}">Luyện ${Math.min(SESSION_SIZE, unit.questions.length)} câu <span>→</span></button></div>
      </article>`).join("")}</div>`;
  }

  /* Khối trên trang chủ. Chưa có câu sai và chưa có chủ đề yếu thì không hiện gì. */
  function homeHtml(helpers) {
    const total = count();
    const weak = weakUnits(helpers.best).slice(0, 3);
    if (!total && !weak.length) return "";
    return `<section class="review-home">
      <div class="section-title"><div><p class="eyebrow">DỰA TRÊN BÀI EM ĐÃ LÀM</p><h2>Nên ôn lại hôm nay</h2></div></div>
      ${total ? `<div class="review-strip"><span class="review-count">${total}</span><div><h3>câu đang chờ trong sổ câu sai</h3><p>Làm đúng lại câu nào, câu đó được gỡ khỏi sổ.</p></div><div class="review-strip-actions"><button type="button" class="outline-button" data-action="open-mistakes">Mở sổ</button><button type="button" class="small-primary" data-action="practice-mistakes">Luyện ${Math.min(total, SESSION_SIZE)} câu <span>→</span></button></div></div>` : ""}
      ${weak.length ? `<h3 class="weak-heading">Chủ đề còn yếu</h3>${weakCards(weak, helpers)}` : ""}
    </section>`;
  }

  function pageHtml(helpers) {
    const { escape, format } = helpers;
    const list = groups();
    const total = list.reduce((sum, group) => sum + group.items.length, 0);
    const weak = weakUnits(helpers.best);
    const book = list.map(({ subject, unit, items }) => `
      <details class="mistake-group"><summary><span class="mistake-group-name"><small>${escape(subject.title)}</small><strong>${escape(unit.title)}</strong></span><span class="mistake-badge">${items.length} câu</span></summary>
        <ul>${items.map(item => `<li>${item.type === "tf" ? `<small class="mistake-tf">Đúng hay sai?</small>` : ""}<p>${format(item.prompt)}</p><div class="mistake-meta"><span>Sai ${item.wrongTimes} lần</span><details><summary>Xem lời giải</summary><p>${format(item.explanation)}</p></details></div></li>`).join("")}</ul>
        <button type="button" class="small-primary" data-action="practice-mistakes" data-unit="${unit.id}">Luyện ${Math.min(items.length, SESSION_SIZE)} câu chủ đề này <span>→</span></button>
      </details>`).join("");
    return `<section class="mistakes-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Sổ câu sai</span></div>
      <div class="mistakes-head"><div><p class="eyebrow">SỔ CÂU SAI</p><h1>${total ? `${total} câu cần làm lại` : "Sổ đang trống"}</h1><p>${total ? "Làm đúng lại câu nào, câu đó được gỡ khỏi sổ." : "Khi em trả lời sai, câu đó sẽ tự vào đây để luyện lại."}</p></div>${total ? `<button type="button" class="primary-button" data-action="practice-mistakes">Luyện ${Math.min(total, SESSION_SIZE)} câu <span>→</span></button>` : ""}</div>
      ${book}
      <h2 class="weak-heading">Chủ đề còn yếu</h2>
      ${weak.length ? weakCards(weak, helpers) : `<p class="weak-empty">Chưa có chủ đề nào dưới ${WEAK_BELOW}%. Mỗi chủ đề cần làm ít nhất ${MIN_ANSWERED} câu để có gợi ý.</p>`}
    </section>`;
  }

  window.NEM_MISTAKES = { record, count, mistakeSession, weakSession, weakUnits, homeHtml, pageHtml };
})();
