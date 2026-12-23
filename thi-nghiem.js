// Trang "Thí nghiệm vui ở nhà": gom mọi thí nghiệm KHTN về một chỗ. Nội dung nằm ở trường home trong ly-thuyet-khtn-thuc-te.js.
// app.js gọi NemThiNghiem.mount(view, ctx) khi mở trang và NemThiNghiem.link(unitId) trong trang bài học.
(() => {
  "use strict";
  const STORE_KEY = "nem-kham-pha-7-thi-nghiem-v1";
  const store = window.NEM_LY_THUYET || {};
  // Thí nghiệm có bước cắt, dùi, ghim nhọn hoặc pin: phải làm cùng người lớn.
  const WITH_ADULT = new Set(["s-sound/0", "s-magnet/1", "s-magnet/2", "s-photosynthesis/0", "s-water/0", "s-living/0"]);
  const GROUPS = [
    { id: "matter", title: "Đo đạc và chất", color: "#c93f1c", units: ["s-methods", "s-atoms", "s-molecules"] },
    { id: "physics", title: "Chuyển động, âm, ánh sáng, từ", color: "#1277ad", units: ["s-speed", "s-sound", "s-light", "s-magnet"] },
    { id: "life", title: "Cây xanh và cơ thể", color: "#2f7d2c", units: ["s-photosynthesis", "s-water", "s-living"] }
  ];
  const labs = GROUPS.flatMap(group => group.units.flatMap(unitId => (store[unitId]?.home || []).map((item, i) => ({
    ...item, id: `${unitId}/${i}`, unitId, group, adult: WITH_ADULT.has(`${unitId}/${i}`),
    title: item.name.replace(" (làm cùng người lớn)", ""),
    quick: /^\d+ phút$/.test(item.time) && parseInt(item.time, 10) <= 15
  }))));

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const ADULT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="6" r="3.4"/><path d="M2 21v-5q0-5 6-5 3 0 4.5 1.5"/><circle cx="17" cy="12" r="2.6"/><path d="M12.5 21v-1q0-4 4.5-4t4.5 4v1"/></svg>';
  let done = new Set();
  try { done = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || "[]")); } catch { /* máy chặn lưu trữ thì chỉ nhớ trong lúc mở trang */ }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify([...done])); } catch { /* bỏ qua */ } };
  let view = null; let ctx = null; let filter = "all"; let openId = "";

  const unitOf = id => ctx.data.subjects.flatMap(subject => subject.units).find(unit => unit.id === id);
  const format = value => window.NemBaiTap ? window.NemBaiTap.rich(value, ctx.format) : ctx.format(value);
  const picture = lab => window.NemThiNghiemHinh?.figure(lab.id, esc(lab.title)) || "";
  const matches = lab => filter === "all" || (filter === "quick" ? lab.quick : filter.startsWith("unit:") ? lab.unitId === filter.slice(5) : lab.group.id === filter);
  const tags = lab => `<span class="tn-tags"><span>${CLOCK}${esc(lab.time)}</span>${lab.adult ? `<span class="is-adult">${ADULT}Cùng người lớn</span>` : ""}</span>`;

  const card = lab => `<button type="button" class="tn-card" style="--c:${lab.group.color}" data-tn="open" data-lab="${lab.id}">
      <span class="tn-pic">${picture(lab)}${done.has(lab.id) ? '<span class="tn-done">✓ Đã làm</span>' : ""}</span>
      <small>${esc(unitOf(lab.unitId)?.title)}</small><strong>${esc(lab.title)}</strong>${tags(lab)}</button>`;

  function listHtml() {
    const shown = labs.filter(matches);
    const unit = filter.startsWith("unit:") ? unitOf(filter.slice(5)) : null;
    const chips = [["all", "Tất cả", labs.length], ["quick", "Xong trong 15 phút", labs.filter(lab => lab.quick).length], ...GROUPS.map(group => [group.id, group.title, labs.filter(lab => lab.group === group).length])];
    const sections = GROUPS.map(group => ({ group, items: shown.filter(lab => lab.group === group) })).filter(part => part.items.length)
      .map(({ group, items }) => `<section class="tn-topic" style="--c:${group.color}"><h2>${esc(unit?.title || group.title)}</h2><div class="tn-grid">${items.map(card).join("")}</div></section>`).join("");
    return `<div class="tn-view">
      <div class="view-back"><button class="back-button" type="button" ${unit ? `data-action="open-lesson" data-unit="${unit.id}">← Về bài học` : 'data-action="home">← Quay lại hành trình'}</button><span>Khoa học tự nhiên 7</span></div>
      <header class="tn-head"><div><h1>Thí nghiệm vui ở nhà</h1><p>${labs.length} thí nghiệm Khoa học tự nhiên 7, dùng đồ có sẵn trong nhà.</p></div>
        <div class="tn-count"><b>${labs.filter(lab => done.has(lab.id)).length}/${labs.length}</b><span>em đã làm</span></div></header>
      <p class="tn-rule"><b>Trước khi làm:</b> xin phép người lớn và đọc hết phần an toàn. Thí nghiệm có nhãn “Cùng người lớn” thì em không tự làm một mình.</p>
      <div class="tn-chips" role="group" aria-label="Lọc thí nghiệm">${chips.map(([id, name, count]) => `<button type="button" data-tn="filter" data-filter="${id}" aria-pressed="${filter === id}">${esc(name)} <b>${count}</b></button>`).join("")}</div>
      ${unit ? `<p class="tn-only">Đang xem các thí nghiệm của bài <b>${esc(unit.title)}</b>. Chọn “Tất cả” để xem thêm.</p>` : ""}
      ${sections}</div>`;
  }

  function labHtml(lab) {
    const near = labs.filter(matches);
    const next = near[(near.indexOf(lab) + 1) % near.length];
    const unit = unitOf(lab.unitId);
    const drawn = window.NemThiNghiemHinh?.result(lab.id, esc(lab.title)) || "";
    const list = items => items.map(item => `<li>${format(item)}</li>`).join("");
    return `<article class="tn-view tn-one" style="--c:${lab.group.color}">
      <div class="view-back"><button class="back-button" type="button" data-tn="list">← Các thí nghiệm khác</button><span>Khoa học tự nhiên 7</span></div>
      <header class="tn-top"><div class="tn-pic">${picture(lab)}</div><div><p class="eyebrow">${esc(unit?.title)}</p><h1>${esc(lab.title)}</h1>${tags(lab)}</div></header>
      <p class="tn-safe"><b>An toàn trước đã</b>${format(lab.safe)}</p>
      <div class="tn-body"><section class="tn-need"><h2>Cần có</h2><p>Chạm để đánh dấu món đã chuẩn bị xong.</p>${lab.need.map(item => `<label><input type="checkbox"><span>${format(item)}</span></label>`).join("")}</section>
        <section class="tn-steps"><h2>Cách làm</h2><ol>${list(lab.steps)}</ol></section></div>
      <section class="tn-guess"><h2>Em đoán xem</h2><p>${format(lab.guess)}</p>
        <button type="button" class="primary-button" data-tn="reveal" aria-expanded="false" aria-controls="tnResult">Xem kết quả và giải thích</button>
        <div id="tnResult" class="tn-result" hidden>${drawn ? `<div class="tn-pic">${drawn}</div>` : ""}<p><b>Kết quả</b>${format(lab.result)}</p><p><b>Vì sao?</b>${format(lab.why)}</p></div></section>
      <div class="tn-actions"><button type="button" class="outline-button tn-mark" data-tn="done" aria-pressed="${done.has(lab.id)}">${done.has(lab.id) ? "✓ Em đã làm" : "Đánh dấu em đã làm"}</button>
        <button type="button" class="outline-button" data-action="open-lesson" data-unit="${lab.unitId}">Xem bài học</button>
        ${next !== lab ? `<button type="button" class="outline-button" data-tn="open" data-lab="${next.id}">Tiếp: ${esc(next.title)}</button>` : ""}</div></article>`;
  }

  function draw(top) {
    const lab = labs.find(item => item.id === openId);
    view.innerHTML = lab ? labHtml(lab) : listHtml();
    if (top) window.scrollTo(0, 0);
  }
  function mount(target, context) {
    view = target; ctx = context; openId = "";
    filter = labs.some(lab => lab.unitId === context.unitId) ? `unit:${context.unitId}` : "all";
    draw(false);
  }

  let listScroll = 0;
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-tn]");
    if (!button || !view?.contains(button)) return;
    const kind = button.dataset.tn;
    if (kind === "open") { if (!openId) listScroll = window.scrollY; openId = button.dataset.lab; draw(true); view.focus({ preventScroll: true }); }
    else if (kind === "list") { const back = openId; openId = ""; draw(false); window.scrollTo(0, listScroll); view.querySelector(`[data-lab="${back}"]`)?.focus({ preventScroll: true }); }
    else if (kind === "filter") { filter = button.dataset.filter; draw(false); view.querySelector(`[data-filter="${filter}"]`)?.focus({ preventScroll: true }); }
    else if (kind === "reveal") {
      const box = document.getElementById("tnResult");
      box.hidden = !box.hidden;
      button.setAttribute("aria-expanded", String(!box.hidden));
      button.textContent = box.hidden ? "Xem kết quả và giải thích" : "Che kết quả lại";
    }
    else if (kind === "done") {
      if (done.has(openId)) done.delete(openId); else done.add(openId);
      save();
      button.setAttribute("aria-pressed", String(done.has(openId)));
      button.textContent = done.has(openId) ? "✓ Em đã làm" : "Đánh dấu em đã làm";
    }
  });

  const link = unitId => {
    const items = labs.filter(lab => lab.unitId === unitId);
    return items.length ? `<button type="button" class="tn-link" data-action="open-labs" data-unit="${unitId}"><span class="tn-pic">${picture(items[0])}</span><span><b>Thí nghiệm vui của bài này</b><small>${items.map(lab => esc(lab.title)).join(" · ")}</small></span></button>` : "";
  };

  window.NemThiNghiem = { mount, link, count: labs.length };
})();
