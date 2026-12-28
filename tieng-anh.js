/* Phần Tiếng Anh: trang bài học, truyện song ngữ, từ điển, các thì, động từ bất quy tắc, luyện dịch, đọc thành tiếng và các loại câu hỏi riêng
   (gõ câu trả lời, sắp xếp từ, nghe, đọc hiểu). app.js gọi window.NemTiengAnh.
   Dữ liệu riêng (sổ từ, truyện đã đọc, câu đã dịch, giọng đọc) lưu ở khóa STORAGE, không đụng tới sao và điểm của app. */
(() => {
  "use strict";
  const T = window.NEM_TIENG_ANH;
  const STORAGE = "nem-kham-pha-7-tieng-anh-v1";
  const LEVELS = [
    ["Nhận biết", "Nhớ từ mới, nhớ công thức."],
    ["Thông hiểu", "Hiểu câu, chọn đúng dạng của từ."],
    ["Vận dụng", "Tự viết từ, sắp xếp câu, tìm lỗi sai."],
    ["Vận dụng cao", "Đọc đoạn văn rồi trả lời."]
  ];
  const POS = { n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ" };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Chỉ cho phép hai thẻ gạch chân và in đậm trong nội dung.
  const allowTags = html => html.replace(/&lt;(\/?)(u|b)&gt;/g, "<$1$2>");
  // Dấu nối từ (U+2060) giữ -s, -ing không bị ngắt giữa dòng.
  const rich = value => allowTags(esc(value).replace(/(^|[\s(,])-(?=[a-z])/g, "$1-\u2060"));
  const shuffle = items => { const a = [...items]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const unitOf = id => T.units.find(unit => unit.id === id);
  const unitNo = unit => unit.icon;

  /* ---------- Bộ nhớ riêng ---------- */
  let memory = { saved: [], stories: {}, dich: {}, voice: "" };
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE) || "null");
    if (raw) memory = { saved: Array.isArray(raw.saved) ? raw.saved : [], stories: raw.stories && typeof raw.stories === "object" ? raw.stories : {}, dich: raw.dich && typeof raw.dich === "object" ? raw.dich : {}, voice: String(raw.voice || "") };
  } catch { /* Bản lưu hỏng thì bắt đầu lại. */ }
  const save = () => { try { localStorage.setItem(STORAGE, JSON.stringify(memory)); } catch { /* Thiết bị có thể chặn bộ nhớ. */ } };
  const isSaved = word => memory.saved.includes(word);

  /* ---------- Đọc thành tiếng ---------- */
  const synth = window.speechSynthesis;
  let current = []; // giữ tham chiếu để trình duyệt không ngắt giữa chừng
  let reading = 0;
  /* App chỉ dùng giọng nữ. Trình duyệt không cho biết giọng nam hay nữ nên phải nhận ra qua tên giọng
     của Windows, Edge, Chrome, máy Apple và Android (danh sách theo github.com/readium/speech). */
  const nameSet = text => new RegExp(`\\b(${text.trim().split(/\s+/).join("|")})\\b`, "i");
  const NICE = nameSet("Sonia Libby Jenny Aria Emma EmmaMultilingual Ava AvaMultilingual Michelle Natasha Hayley Clara Heather Emily Leah Molly Neerja Yan Asilia Ezinne Rosa Luna Imani Zoe Allison Nicky Samantha Joelle Kate Stephanie Serena Martha Matilda Karen Catherine Tara Isha Sangeeta Veena Moira Tessa Fiona Susan");
  const PLAIN = nameSet("Zira Hazel Linda Heera Ana Maisie Flo Sandy Shelley Kathy Vicki Victoria Agnes Princess");
  const NOT_FEMALE = nameSet("male Andrew AndrewMultilingual Brian BrianMultilingual Guy Eric Steffan Christopher Roger Ryan Thomas William WilliamMultilingual Liam Prabhat Connor Luke Sam Chilemba Mitchell Abeo James Wayne Elimu Evan Nathan Tom Alex Aaron Jamie Oliver Daniel Arthur Lee Gordon Aman Rishi David Mark George Richard Ravi Sean Fred Ralph Junior Albert Bruce Reed Rocko Eddy Grandpa Grandma Bells Boing Bubbles Cellos Jester Organ Superstar Trinoids Whisper Wobble Zarvox News Bahh Deranged Hysterical");
  const GOOGLE_CODE = /en-(?:us-x-(?:tpc|iob|iog|tpf|sfg)|gb-x-(?:gba|gbc|gbg|fis)|au-x-(?:aua|auc|afh)|in-x-(?:ena|enc|ahp|cxx))/i;
  const GOOGLE_NO = { US: "12578", UK: "2467", Australian: "13" };
  // Trả về "nu", "nam" hoặc "" khi máy không ghi rõ.
  function voiceSex(voice) {
    const name = `${voice.name} ${voice.voiceURI || ""}`;
    if (/\bfemale\b/i.test(name)) return "nu";
    const google = voice.name.match(/^(?:Google|Chrome OS) (US|UK|Australian) English(?: (\d))?/);
    if (google?.[2]) return GOOGLE_NO[google[1]].includes(google[2]) ? "nu" : "nam";
    if (/^Google US English$/.test(voice.name) || GOOGLE_CODE.test(name)) return "nu";
    if (/en-[a-z]{2}-x-[a-z]{3}/i.test(name) || NOT_FEMALE.test(voice.name)) return "nam";
    return NICE.test(voice.name) || PLAIN.test(voice.name) ? "nu" : "";
  }
  function voiceScore(voice) {
    const natural = /natural|premium|enhanced/i.test(voice.name) ? 10 : 0;
    const accent = /^en[-_]GB/i.test(voice.lang) ? 5 : /^en[-_]US/i.test(voice.lang) ? 4 : /^en[-_](AU|IE|CA|NZ)/i.test(voice.lang) ? 2 : 0;
    return { nu: 100, "": 50, nam: 0 }[voiceSex(voice)] + natural + accent + (PLAIN.test(voice.name) ? 0 : 10);
  }
  const broken = new Set(); // giọng cần mạng mà không đọc được
  const englishVoices = () => (synth?.getVoices() || []).filter(voice => /^en/i.test(voice.lang) && !broken.has(voice.voiceURI) && (voice.localService || navigator.onLine !== false))
    .map((voice, i) => [voice, voiceScore(voice), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(item => item[0]);
  const englishVoice = () => { const list = englishVoices(); return list.find(voice => voice.voiceURI === memory.voice) || list[0] || null; };
  const noVoice = () => !synth || (synth.getVoices().length > 0 && !englishVoice());
  // iPad, iPhone: hỏi danh sách giọng làm Safari báo "giọng thay đổi"; nghe báo mà hỏi lại thì dễ thành vòng lặp. Vì vậy không hỏi lúc mở app và chỉ hỏi lại vài lần.
  const APPLE = /iP(ad|hone|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (!APPLE) synth?.getVoices(); // gọi sớm để máy nạp danh sách giọng
  let voiceEvents = 0;
  synth?.addEventListener?.("voiceschanged", () => { window.CapNhat?.moc?.("báo đổi giọng"); if ((voiceEvents += 1) > 5) return; const box = document.getElementById("taVoice"); if (box) box.innerHTML = voiceHtml(); });
  function stop() { reading += 1; synth?.cancel(); document.querySelectorAll(".ta-s.is-reading").forEach(line => line.classList.remove("is-reading")); }
  function speak(text, slow = false, done = null, waited = false) {
    if (noVoice()) { toast("Máy này chưa có giọng đọc tiếng Anh. Em xem phiên âm nhé."); return false; }
    const turn = reading;
    if (!waited && !synth.getVoices().length) { // danh sách giọng chưa nạp xong: chờ một chút kẻo máy lấy giọng mặc định
      window.setTimeout(() => { if (turn === reading) speak(text, slow, done, true); }, 400);
      return true;
    }
    synth.cancel();
    const voice = englishVoice(), clean = String(text).replace(/_+/g, "…");
    // Đoạn dài thì đọc từng câu, vì vài giọng qua mạng tự ngắt sau khoảng 15 giây.
    const parts = clean.length > 160 ? sentences(clean) : [clean];
    current = parts.map((part, i) => {
      const line = new SpeechSynthesisUtterance(part);
      if (voice) line.voice = voice;
      line.lang = voice?.lang || "en-GB";
      line.rate = slow ? 0.55 : 0.9;
      line.pitch = voice && voiceSex(voice) === "nam" ? 1.35 : 1;
      if (i === parts.length - 1) line.onend = done;
      line.onerror = event => {
        if (turn !== reading || !voice || voice.localService || !/network|synthesis|unavailable/.test(event.error)) return;
        broken.add(voice.voiceURI);
        speak(parts.slice(i).join(" "), slow, done, true);
      };
      return line;
    });
    current.forEach(line => synth.speak(line));
    return true;
  }
  // Ô chọn giọng: chỉ liệt kê giọng nữ và giọng máy không ghi rõ.
  function voiceHtml() {
    const list = englishVoices().filter(voice => voiceSex(voice) !== "nam"), now = englishVoice();
    if (!now) return "<p>Máy này chưa có giọng đọc tiếng Anh.</p>";
    const sex = voiceSex(now), label = voice => voice.name.replace(/^Microsoft /, "").replace(/ Online \(Natural\)/, "") + (/\(|English/.test(voice.name) ? "" : ` (${voice.lang.replace("_", "-")})`);
    const note = sex === "nu" ? "App đang đọc bằng giọng nữ." : sex === "nam" ? "Máy này chỉ có giọng nam nên app đã nâng giọng cao hơn. Trên Windows, em nhờ người lớn vào Cài đặt, Thời gian và ngôn ngữ, Giọng nói để thêm giọng tiếng Anh nữ." : "Máy không ghi rõ giọng nam hay nữ. Em nghe thử từng giọng rồi chọn giọng nữ mình thích.";
    return `<p>${note}</p>${list.length ? `<div class="ta-voice-row"><select data-ui="ta-voice" aria-label="Chọn giọng đọc">${list.map(voice => `<option value="${esc(voice.voiceURI)}" ${voice === now ? "selected" : ""}>${esc(label(voice))}</option>`).join("")}</select>${sayButton("Hello! Let’s learn English together.", "Nghe thử")}</div>` : ""}`;
  }
  const voiceBox = () => synth ? `<details class="ta-source"><summary>Giọng đọc</summary><div id="taVoice">${voiceHtml()}</div></details>` : "";
  function toast(text) {
    document.querySelector(".ta-toast")?.remove();
    const box = document.createElement("p");
    box.className = "ta-toast"; box.setAttribute("role", "status"); box.textContent = text;
    document.body.append(box);
    window.setTimeout(() => box.remove(), 4200);
  }

  const ICON = {
    say: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4zM16.5 9q2.4 3 0 6M19 6.5q4.4 5.5 0 11"/></svg>',
    slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a6.5 6.5 0 0 1 13 0zM18 15q3 0 3-3.2-2.6-.8-3.6 1.4M7.5 16v2.5M15.5 16v2.5M11.5 9.5V16M8 12.5h7"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 3.6 3 4.5v14q5-.9 9 1.5 4-2.4 9-1.5v-14Q16 3.6 12 6zM12 6v14"/></svg>',
    find: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M9.5 9.7 5.5 6M14.5 9.7l4-3.7M9.5 14.3l-4 3.7M14.5 14.3l4 3.7"/></svg>'
  };
  const sayButton = (text, label = "", slow = false) => `<button type="button" class="ta-say ${label ? "has-text" : ""}" data-ui="ta-say" data-say="${esc(text)}" ${slow ? 'data-slow="1"' : ""} aria-label="${slow ? "Nghe chậm" : "Nghe"}: ${esc(text)}">${slow ? ICON.slow : ICON.say}${label ? `<span>${label}</span>` : ""}</button>`;
  const starButton = word => `<button type="button" class="ta-star ${isSaved(word) ? "is-on" : ""}" data-ui="ta-star" data-word="${esc(word)}" aria-pressed="${isSaved(word)}" aria-label="Lưu ${esc(word)} vào sổ từ">${ICON.star}</button>`;
  const ipa = text => `<span class="ta-ipa">${esc(text)}</span>`;

  /* ---------- Từ điển ---------- */
  const entries = [];
  const index = new Map();
  const plain = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
  const key = text => String(text).toLowerCase().replace(/[‘’`]/g, "'").replace(/\s+/g, " ").trim();
  function addEntry(entry) {
    entry.key = key(entry.word);
    entries.push(entry);
    if (!index.has(entry.key)) index.set(entry.key, []);
    index.get(entry.key).push(entry);
  }
  T.units.forEach(unit => unit.vocab.forEach(item => addEntry({ ...item, unit: unit.id })));
  T.tuDien.trim().split("\n").forEach(line => { const [word, pos, sound, mean] = line.split("|"); addEntry({ word, pos, ipa: `/${sound}/`, mean }); });
  // Phần tìm theo nghĩa tiếng Việt chỉ chuẩn bị ở lần tìm đầu tiên, để app mở nhanh.
  const prepare = () => { if (entries[0].vi === undefined) entries.forEach(entry => { entry.vi = entry.mean.toLowerCase().normalize("NFC"); entry.viPlain = plain(entry.vi); }); };
  const IRREGULAR = T.batQuyTac.trim().split("\n").map(line => {
    const [first, past, done, sound, soundPast, soundDone, mean] = line.split("|"), common = first[0] === "*";
    return { base: first.replace("*", ""), common, past: past.split("/"), done: done.split("/"), ipa: [sound, soundPast, soundDone], mean };
  });
  const partners = new Map(T.diCung.trim().split("\n").map(line => { const [word, list] = line.split("|"); return [word, list.split("; ").map(item => item.split(" = "))]; }));
  const irregularOf = word => IRREGULAR.find(item => item.base === word);
  const FORMS = new Map([["am", ["be", "dùng với I"]], ["is", ["be", "dùng với he, she, it"]], ["are", ["be", "dùng với you, we, they"]], ["has", ["have", "dùng với he, she, it"]], ["does", ["do", "dùng với he, she, it"]], ["won't", ["will", "viết gọn của will not"]], ["can't", ["can", "viết gọn của cannot"]], ["cannot", ["can", "phủ định của can"]]]);
  IRREGULAR.forEach(({ base, past, done }) => {
    past.forEach(word => { if (word !== base) FORMS.set(word, [base, done.includes(word) ? "quá khứ và phân từ hai" : "quá khứ"]); });
    done.forEach(word => { if (word !== base && !past.includes(word)) FORMS.set(word, [base, "phân từ hai"]); });
  });
  // Kho mở rộng (tieng-anh-kho.js) chỉ tham gia sau khi đã tải; mục tự soạn luôn đứng trước.
  const KHO = window.NemKhoTu || { count: 0, ready: false, load: () => Promise.reject(new Error("không có kho")) };
  const more = word => KHO.ready ? KHO.get(word) : null;
  const pick = word => index.get(word) || more(word);
  const has = (word, ...pos) => (index.get(word) || []).some(entry => !pos.length || pos.some(p => entry.pos.split(", ").includes(p)));
  const ENDINGS = [
    [/ies$/, ["y"], ["n", "v"], "dạng thêm -s, -es"], [/es$/, ["", "e"], ["n", "v"], "dạng thêm -s, -es"], [/s$/, [""], [], "dạng thêm -s, -es"],
    [/ied$/, ["y"], ["v"], "dạng thêm -ed"], [/ed$/, ["", "e", "-2"], ["v"], "dạng thêm -ed"],
    [/ing$/, ["", "e", "-2"], ["v"], "dạng thêm -ing"],
    [/iest$/, ["y"], ["adj", "adv"], "so sánh nhất"], [/est$/, ["", "e", "-2"], ["adj", "adv"], "so sánh nhất"],
    [/ier$/, ["y"], ["adj", "adv"], "so sánh hơn"], [/er$/, ["", "e", "-2"], ["adj", "adv"], "so sánh hơn"],
    [/ily$/, ["y"], ["adj"], "trạng từ thêm -ly"], [/ly$/, [""], ["adj"], "trạng từ thêm -ly"]
  ];
  // Tra một từ, kể cả khi nó đang ở dạng biến đổi: went, studies, bigger, doesn't, Minh's.
  function lookup(text) {
    let word = key(text).replace(/^[^a-z]+|[^a-z]+$/g, "");
    if (!word) return null;
    if (index.has(word)) { const form = FORMS.get(word); return { word, list: index.get(word), also: form && index.has(form[0]) ? { base: form[0], note: form[1], list: index.get(form[0]) } : null }; }
    if (FORMS.has(word)) { const [base, note] = FORMS.get(word), list = pick(base); if (list) return { word, base, note, list }; }
    const extra = more(word);
    const near = byEnding(word, has, base => index.get(base)) || (extra && !extra[0].core && /(ed|ing)$/.test(word) ? byEnding(word, moreHas, morePos) : null);
    // studied, singing: dạng của động từ quen thuộc đứng trước, nghĩa riêng của từ đứng sau.
    if (extra && near && /(ed|ing)$/.test(word)) return { ...near, also: { base: word, own: true, list: extra } };
    if (extra) return { word, list: extra, also: near && { base: near.base, note: near.note, list: near.list } };
    if (/n't$/.test(word)) { const base = word.slice(0, -3); const found = lookup(base); return found && { ...found, word, base: found.base || base, note: `viết gọn của ${base} not` }; }
    const short = word.match(/^(.+)'(s|re|m|ll|ve|d)$/);
    if (short) { const found = lookup(short[1]); return found && { ...found, word, base: found.base || short[1], note: { s: "’s: của ai đó, hoặc viết gọn của is, has", re: "viết gọn của are", m: "viết gọn của am", ll: "viết gọn của will", ve: "viết gọn của have", d: "viết gọn của would hoặc had" }[short[2]] }; }
    word = word.replace(/'$/, "");
    if (near) return near;
    if (!KHO.ready) return null;
    if (KHO.form(word)) { const [base, note] = KHO.form(word), list = pick(base); if (list) return { word, base, note, list }; }
    return byEnding(word, moreHas, morePos);
  }
  const moreHas = (base, ...pos) => (more(base) || []).some(entry => !pos.length || pos.includes(entry.pos));
  // watered: nghĩa động từ “tưới” của water đứng trước nghĩa danh từ “nước”.
  const morePos = (base, pos) => { const list = more(base), first = list.filter(entry => pos.includes(entry.pos)); return [...first, ...list.filter(entry => !first.includes(entry))]; };
  function byEnding(word, fits, take) {
    for (const [end, tails, pos, note] of ENDINGS) {
      if (!end.test(word)) continue;
      const stem = word.replace(end, "");
      for (const tail of tails) {
        const base = tail === "-2" ? (/(.)\1$/.test(stem) ? stem.slice(0, -1) : "") : stem + tail;
        if (base.length > 1 && fits(base, ...pos)) return { word, base, note, list: take(base, pos) };
      }
    }
    return null;
  }
  const LABELS = [["informal", "thân mật"], ["formal", "trang trọng"], ["slang", "tiếng lóng"], ["old-fashioned", "cũ"], ["literary", "văn chương"], ["humorous", "hài hước"], ["disapproving", "ý chê"], ["approving", "ý khen"], ["technical", "chuyên môn"], ["UK", "Anh"], ["US", "Mỹ"], ["computing", "tin học"], ["medicine", "y học"], ["law", "luật"], ["sport", "thể thao"], ["music", "âm nhạc"], ["finance", "tài chính"], ["religion", "tôn giáo"], ["food", "ẩm thực"], ["science", "khoa học"], ["military", "quân sự"], ["business", "kinh doanh"], ["grammar", "ngữ pháp"], ["mathematics", "toán"], ["politics", "chính trị"], ["history", "lịch sử"], ["historical", "lịch sử"], ["biology", "sinh học"], ["physics", "vật lí"], ["chemistry", "hóa học"], ["astronomy", "thiên văn"], ["geology", "địa chất"], ["economics", "kinh tế"], ["linguistics", "ngôn ngữ học"], ["anatomy", "giải phẫu"], ["art", "nghệ thuật"], ["architecture", "kiến trúc"], ["philosophy", "triết học"], ["Australia", "Úc"], ["especially US", "Mỹ"], ["especially UK", "Anh"]];
  const labelName = label => label.split(", ").map(item => LABELS.find(([en]) => en === item)?.[1]).filter(Boolean).join(", ");
  const posName = pos => pos.split(", ").map(p => POS[p] || p).join(", ");
  // Nghĩa lấy từ kho mở rộng, mỗi nghĩa kèm từ loại, văn phong và câu ví dụ nếu có.
  const sensesHtml = (list, most = 12) => `<ol class="ta-senses">${list.slice(0, most).map(entry => `<li>${entry.word !== list[0].word ? `<b lang="en">${esc(entry.word)}</b> ` : ""}${entry.pos ? `<i>${esc(posName(entry.pos))}</i> ` : ""}${esc(entry.mean)}${labelName(entry.label) ? ` <small>(${esc(labelName(entry.label))})</small>` : ""}${entry.eg ? `<p class="ta-eg"><span lang="en">${esc(entry.eg)}</span><span>${esc(entry.egVi)}</span></p>` : ""}</li>`).join("")}</ol>`;
  function moreHtml(word) {
    const list = more(key(word));
    return list ? `<details class="ta-more" open><summary>Nghĩa chi tiết và ví dụ</summary><div data-kho="${esc(key(word))}">${sensesHtml(list)}</div></details>` : "";
  }
  function entryHtml(list, note = "", brief = false) {
    if (list[0].big) {
      const word = list[0].word, verb = irregularOf(key(word));
      return `<article class="ta-entry"><div class="ta-entry-top"><h3 lang="en">${esc(word)}</h3>${list[0].ipa ? ipa(list[0].ipa) : ""}<span class="ta-tools">${sayButton(word)}${sayButton(word, "", true)}${starButton(word)}</span></div>
      ${note ? `<p class="ta-note">${note}</p>` : ""}<div ${brief ? "" : `data-kho="${esc(list[0].key)}"`}>${sensesHtml(list, brief ? 4 : 12)}</div>
      ${verb ? `<p class="ta-irregular">Động từ bất quy tắc: <b lang="en">${esc(verb.base)}</b>, quá khứ <b lang="en">${verb.past.map(esc).join(" / ")}</b>, phân từ hai <b lang="en">${verb.done.map(esc).join(" / ")}</b></p>` : ""}</article>`;
    }
    const word = list[0].word;
    const sounds = [...new Set(list.map(entry => entry.ipa))];
    const verb = list.some(entry => entry.pos.split(", ").includes("v")) && irregularOf(key(word));
    const withExample = list.find(entry => entry.eg);
    const home = list.find(entry => entry.unit);
    const phrases = partners.get(key(word));
    return `<article class="ta-entry"><div class="ta-entry-top"><h3 lang="en">${esc(word)}</h3>${sounds.map(ipa).join(" ")}<span class="ta-tools">${sayButton(word)}${sayButton(word, "", true)}${starButton(word)}</span></div>
      ${note ? `<p class="ta-note">${note}</p>` : ""}
      <ul>${list.map(entry => `<li><i>${esc(posName(entry.pos))}</i> ${esc(entry.mean)}</li>`).join("")}</ul>
      ${verb ? `<p class="ta-irregular">Động từ bất quy tắc: <b lang="en">${esc(verb.base)}</b>, quá khứ <b lang="en">${verb.past.map(esc).join(" / ")}</b>, phân từ hai <b lang="en">${verb.done.map(esc).join(" / ")}</b> <button type="button" class="ta-link" data-action="open-verbs">Xem cả bảng</button></p>` : ""}
      ${withExample ? `<p class="ta-eg"><span lang="en">${esc(withExample.eg)}</span><span>${esc(withExample.egVi)}</span></p>` : ""}
      ${phrases ? `<div class="ta-with"><h4>Hay đi cùng nhau</h4><ul>${phrases.map(([en, vi]) => `<li>${sayButton(en)}<span><b lang="en">${esc(en)}</b><small>${esc(vi)}</small></span></li>`).join("")}</ul></div>` : ""}
      ${home ? `<button type="button" class="ta-link" data-action="open-lesson" data-unit="${home.unit}">Từ của Unit ${unitNo(unitOf(home.unit))}: ${esc(unitOf(home.unit).title)}</button>` : ""}${brief ? "" : moreHtml(word)}</article>`;
  }
  const alsoNote = found => found.also.own ? `Nghĩa riêng của <b lang="en">${esc(found.word)}</b>` : `<b lang="en">${esc(found.word)}</b> còn là dạng của <b lang="en">${esc(found.also.base)}</b> (${esc(found.also.note)})`;
  const noteOf = found => !found.base || found.base === found.word ? "" : /^(viết gọn|’s)/.test(found.note) ? `<b lang="en">${esc(found.word)}</b>: ${esc(found.note)}` : `<b lang="en">${esc(found.word)}</b> là dạng biến đổi của <b lang="en">${esc(found.base)}</b> (${esc(found.note)})`;
  const grouped = list => { const seen = new Set(); return list.filter(entry => !seen.has(entry.key) && seen.add(entry.key)).map(entry => index.get(entry.key)); };
  const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Gõ “hoà” hay “hòa” đều tìm như nhau.
  const TONES = Object.fromEntries("oàòa oáóa oảỏa oãõa oạọa oèòe oéóe oẻỏe oẽõe oẹọe uỳùy uýúy uỷủy uỹũy uỵụy".split(" ").map(item => [item.slice(0, 2), item.slice(2)]));
  const oldTone = text => text.replace(/(^|[^q])(o[àáảãạèéẻẽẹ]|u[ỳýỷỹỵ])(?!\p{L})/gu, (all, before, pair) => before + TONES[pair]);
  function search(query) {
    prepare();
    const raw = oldTone(query.normalize("NFC").trim().toLowerCase());
    const word = key(raw);
    if (!word) return null;
    const bare = plain(raw), hasMarks = bare !== raw;
    const exact = hasMarks ? null : lookup(word);
    const starts = hasMarks ? [] : entries.filter(entry => entry.key.startsWith(word) && entry.key !== word && entry.key !== exact?.base).sort((a, b) => a.key.length - b.key.length || a.key.localeCompare(b.key));
    let meanings = [];
    if (raw.length > 1 && /^[a-zà-ỹđ\s-]+$/i.test(raw)) {
      const field = hasMarks ? "vi" : "viPlain", target = hasMarks ? raw : bare;
      const whole = new RegExp(`(^|[^\\p{L}])${escapeRegExp(target)}(?![\\p{L}])`, "u");
      meanings = entries.filter(entry => whole.test(entry[field])).map(entry => {
        const parts = entry[field].replace(/\([^)]*\)/g, "").split(/[;,]/).map(part => part.trim());
        return { entry, rank: parts.includes(target) ? 0 : parts.some(part => part.startsWith(target)) ? 1 : 2 };
      }).sort((a, b) => a.rank - b.rank || a.entry.vi.length - b.entry.vi.length).map(item => item.entry);
    }
    const first = grouped(starts).slice(0, 12), hits = grouped(meanings).slice(0, 20);
    if (KHO.ready) {
      if (!hasMarks) KHO.starts(word, 40).filter(item => !index.has(item) && item !== exact?.base).slice(0, 24 - first.length).forEach(item => first.push(KHO.get(item)));
      if (raw.length > 1) KHO.byMeaning(hasMarks ? raw : bare, hasMarks, 60).filter(([item]) => !hits.some(list => list[0].key === item)).slice(0, 36 - hits.length).forEach(([item]) => hits.push(KHO.get(item)));
    }
    return { exact, starts: first, meanings: hits };
  }

  /* ---------- Câu hỏi: gõ, sắp xếp, nghe, đọc ---------- */
  const EXPAND = [[/\bwon't\b/g, "will not"], [/\bcan't\b/g, "cannot"], [/\bcan not\b/g, "cannot"], [/n't\b/g, " not"], [/\bi'm\b/g, "i am"], [/'re\b/g, " are"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/\b(it|he|she|that|what|there|where|who)'s\b/g, "$1 is"]];
  const normal = text => {
    let out = key(text).replace(/[“”"]/g, "").replace(/[.?!,;:]+(?=\s|$)/g, "").replace(/\s*-\s*/g, "-").replace(/\s+/g, " ").trim();
    EXPAND.forEach(([from, to]) => { out = out.replace(from, to); });
    return out;
  };
  const TYPE_LABEL = { text: "Gõ câu trả lời", order: "Sắp xếp thành câu" };
  // Câu ghép cặp là câu sắp xếp có thêm vế trái: vế phải chọn thứ mấy thì đi với vế trái thứ ấy.
  const pairText = (question, rights) => question.left.map((item, i) => `${item} = ${rights[i]}`).join("; ");
  const q = {
    isOwn: question => question.type === "text" || question.type === "order",
    label: question => question.say ? "Nghe rồi chọn" : question.left ? "Ghép cặp" : TYPE_LABEL[question.type],
    isAnswered: (question, answer) => question.type === "text" ? Boolean(answer.textAnswer.trim()) : Array.isArray(answer.selected) && answer.selected.length === question.options.length,
    evaluate(question, answer) {
      const given = normal(question.type === "text" ? answer.textAnswer : answer.selected.map(i => question.options[i]).join(" "));
      return question.answer.some(item => normal(item) === given);
    },
    answerText: question => question.left ? pairText(question, question.rights || question.options) : question.type === "text" ? question.answer.slice(0, 2).join(" hoặc ") : question.answer[0],
    given: (question, answer) => question.left ? pairText(question, answer.selected.map(i => question.options[i])) : question.type === "text" ? answer.textAnswer.trim() : answer.selected.map(i => question.options[i]).join(" "),
    // Phần đứng trước câu hỏi: đoạn đọc hoặc nút nghe.
    before(question) {
      const passage = question.passage ? `<div class="ta-passage"><div class="ta-passage-head"><b lang="en">${esc(question.passage.title)}</b>${sayButton(question.passage.text, "Nghe cả bài")}</div><p lang="en">${rich(question.passage.text)}</p></div>` : "";
      const listen = question.say ? `<div class="ta-listen">${sayButton(question.say, "Nghe")}${sayButton(question.say, "Nghe chậm", true)}<details><summary>Không nghe được? Xem lời</summary><p lang="en">${esc(question.say)}</p></details></div>` : "";
      return passage + listen;
    },
    controls(question, answer, { inputId, action, disabled }) {
      const off = disabled ? "disabled" : "";
      if (question.type === "text") return `<div class="number-answer ta-typed"><label for="${inputId}">Câu trả lời của em (không cần viết hoa)</label><div><input id="${inputId}" type="text" lang="en" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Gõ tiếng Anh ở đây" value="${esc(answer.textAnswer)}" ${off}></div></div>`;
      const picked = Array.isArray(answer.selected) ? answer.selected : [];
      const chip = (i, cls, label) => `<button type="button" class="ta-chip ${cls}" lang="en" data-action="${action}" data-answer="${i}" ${off} aria-label="${label} ${esc(question.options[i])}">${esc(question.options[i])}</button>`;
      const pool = `<div class="ta-pool">${question.options.map((_, i) => picked.includes(i) ? `<span class="ta-chip is-gone" aria-hidden="true">${esc(question.options[i])}</span>` : chip(i, "", "Chọn")).join("")}</div>`;
      if (question.left) return `<div class="ta-order"><ol class="ta-match">${question.left.map((item, i) => `<li class="${i === picked.length && !disabled ? "is-next" : ""}"><b lang="en">${esc(item)}</b>${i < picked.length ? (i === picked.length - 1 ? chip(picked[i], "is-in", "Bỏ") : `<span class="ta-chip is-in" lang="en">${esc(question.options[picked[i]])}</span>`) : `<span class="ta-slot">${i === picked.length ? "chọn ở dưới" : "?"}</span>`}</li>`).join("")}</ol>${pool}${picked.length && !disabled ? '<p class="ta-tip">Chạm vào ô vừa ghép để chọn lại.</p>' : ""}</div>`;
      return `<div class="ta-order"><div class="ta-tray" aria-label="Câu của em">${picked.length ? picked.map(i => chip(i, "is-in", "Bỏ từ")).join("") : "<span>Chạm từng từ bên dưới theo đúng thứ tự</span>"}</div>
        ${pool}${picked.length && !disabled ? '<p class="ta-tip">Chạm vào từ trong câu để bỏ ra.</p>' : ""}</div>`;
    },
    mix(question) {
      if (question.type !== "order") return question;
      const rights = question.rights || question.options, right = rights.join(" ");
      let options = shuffle(question.options);
      for (let i = 0; i < 8 && options.join(" ") === right; i += 1) options = shuffle(question.options);
      return { ...question, options, rights };
    }
  };
  // Đề Tiếng Anh: câu lẻ đi từ dễ đến khó, cuối đề là một bài đọc trọn vẹn.
  function pickExam(exam, bank) {
    const pool = bank.filter(item => exam.unitIds.includes(item.unitId) && (!exam.tense || item.tense) && (!exam.levels || exam.levels.includes(item.level)) && (!exam.types || exam.types.includes(item.type) && !item.passage && !item.left));
    const passages = shuffle([...new Set(pool.filter(item => item.passage).map(item => item.passage.title))]).slice(0, exam.passages || 0);
    const reading = passages.flatMap(title => pool.filter(item => item.passage?.title === title));
    // Đề đọc hiểu đầu học kì có thể ít bài đọc: để đề ngắn lại, không chèn câu khác loại.
    const want = exam.onlyReading ? 0 : exam.count - reading.length;
    const lanes = shuffle(exam.unitIds).map(id => shuffle(pool.filter(item => item.unitId === id && !item.passage)));
    const picks = [];
    const listening = shuffle(pool.filter(item => item.say)).slice(0, exam.listening || 0);
    picks.push(...listening);
    const used = new Set(listening.map(item => item.id));
    while (picks.length < want && lanes.some(lane => lane.length)) for (const lane of lanes) {
      let item = lane.pop();
      while (item && (used.has(item.id) || (exam.listening !== undefined && item.say))) item = lane.pop();
      if (item && picks.length < want) { used.add(item.id); picks.push(item); }
    }
    const rank = item => item.say ? -1 : LEVELS.findIndex(([name]) => name === item.level);
    return [...picks.sort((a, b) => rank(a) - rank(b)), ...reading];
  }
  const easyFirst = items => { const rank = item => LEVELS.findIndex(([name]) => name === item.level); return shuffle(items).sort((a, b) => rank(a) - rank(b) || (a.passage && b.passage ? a.passage.title.localeCompare(b.passage.title) : 0)); };

  /* ---------- Trang bài học ---------- */
  let ctx = null;
  const ui = { unitId: "", tab: "vocab", mode: "list", hide: false, cards: null, pairs: null, read: "both", storyId: "", answers: {}, query: "", dictTab: "theme", dictKey: "e-hobbies", theme: "", tenseId: "", tryVerb: "play", trySubject: 0, trySign: "+", verbSet: "common", verbQuery: "", verbHide: false };
  const TABS = [["vocab", "Từ vựng"], ["pron", "Phát âm"], ["grammar", "Ngữ pháp"], ["story", "Truyện"], ["practice", "Luyện tập"]];

  function vocabHtml(unit) {
    const modes = [["list", "Danh sách"], ["cards", "Thẻ nhớ"], ["pairs", "Ghép từ"]];
    const head = `<div class="ta-bar"><div class="ta-seg" role="group" aria-label="Cách học từ">${modes.map(([id, name]) => `<button type="button" aria-pressed="${ui.mode === id}" data-ui="ta-mode" data-mode="${id}">${name}</button>`).join("")}</div>${ui.mode === "list" ? `<button type="button" class="outline-button" data-ui="ta-hide" aria-pressed="${ui.hide}">${ui.hide ? "Hiện lại nghĩa" : "Che nghĩa để tự nhớ"}</button>` : ""}</div>`;
    if (ui.mode === "cards") return head + cardsHtml();
    if (ui.mode === "pairs") return head + pairsHtml();
    return `${head}<div class="ta-words ${ui.hide ? "is-hidden" : ""}">${unit.vocab.map(item => `<article class="ta-word"><div class="ta-word-top"><div><h3 lang="en">${esc(item.word)}</h3>${ipa(item.ipa)} <i>${esc(posName(item.pos))}</i></div><span class="ta-tools">${sayButton(item.word)}${starButton(item.word)}</span></div>
      <p class="ta-mean" data-ui="ta-peek">${esc(item.mean)}</p><p class="ta-eg"><span lang="en">${esc(item.eg)}</span><span>${esc(item.egVi)}</span></p></article>`).join("")}</div>`;
  }
  const newCards = words => { ui.cards = { words, queue: shuffle(words), total: words.length, open: false }; };
  function cardsHtml() {
    const deck = ui.cards;
    if (!deck.total) return "";
    if (!deck.queue.length) return `<div class="ta-done"><h3>Em đã nhớ cả ${deck.total} từ!</h3><p>Ngày mai mở lại một lần nữa để nhớ lâu hơn.</p><button type="button" class="primary-button" data-ui="ta-cards-again">Ôn lại từ đầu</button></div>`;
    const list = pick(key(deck.queue[0])), item = list.find(entry => entry.eg) || list[0];
    return `<div class="ta-deck"><p class="ta-count">Còn <b>${deck.queue.length}</b> trong ${deck.total} từ</p>
      <div class="ta-card ${deck.open ? "is-open" : ""}"><h3 lang="en">${esc(item.word)}</h3>${ipa(item.ipa)}${sayButton(item.word, "Nghe")}
      ${deck.open ? `<p class="ta-mean">${list.slice(0, 4).map(entry => esc(entry.mean)).join("; ")}</p>${item.eg ? `<p class="ta-eg"><span lang="en">${esc(item.eg)}</span><span>${esc(item.egVi)}</span></p>` : ""}` : `<p class="ta-ask">Từ này nghĩa là gì?</p>`}</div>
      <div class="ta-deck-actions">${deck.open ? `<button type="button" class="outline-button" data-ui="ta-card" data-ok="0">Chưa nhớ, xem lại sau</button><button type="button" class="primary-button" data-ui="ta-card" data-ok="1">Nhớ rồi</button>` : `<button type="button" class="primary-button" data-ui="ta-card-open">Xem nghĩa</button>`}</div></div>`;
  }
  function newPairs(unit) {
    const picked = shuffle(unit.vocab).slice(0, 6);
    ui.pairs = { en: shuffle(picked), vi: shuffle(picked), done: [], pick: null, wrong: null, tries: 0 };
  }
  function pairsHtml() {
    const game = ui.pairs, finished = game.done.length === game.en.length;
    const tile = (item, side) => {
      const id = item.word, cls = game.done.includes(id) ? "is-done" : game.pick?.side === side && game.pick.id === id ? "is-pick" : game.wrong?.[side] === id ? "is-wrong" : "";
      return `<button type="button" class="ta-tile ${cls}" ${side === "en" ? 'lang="en"' : ""} data-ui="ta-pair" data-side="${side}" data-id="${esc(id)}" ${cls === "is-done" ? "disabled" : ""}>${esc(side === "en" ? item.word : item.mean)}</button>`;
    };
    return `<p class="ta-count">${finished ? `Xong 6 cặp sau ${game.tries} lượt thử!` : "Chọn một từ tiếng Anh rồi chọn nghĩa đúng."}</p><div class="ta-pairs"><div>${game.en.map(item => tile(item, "en")).join("")}</div><div>${game.vi.map(item => tile(item, "vi")).join("")}</div></div><div class="ta-deck-actions"><button type="button" class="${finished ? "primary-button" : "outline-button"}" data-ui="ta-pairs-new">${finished ? "Chơi 6 từ khác" : "Đổi 6 từ khác"}</button></div>`;
  }

  function pronHtml(unit) {
    const { title, intro, sounds, tip } = unit.pron;
    return `<section class="ta-block"><h2>${rich(title)}</h2><p>${rich(intro)}</p><div class="ta-sounds">${sounds.map(([sound, how, words]) => `<article class="ta-sound"><h3>${ipa(sound)}</h3><p>${rich(how)}</p><ul>${words.map(word => { const clean = word.replace(/<[^>]+>/g, ""); const found = index.get(key(clean)); return `<li>${sayButton(clean)}<b lang="en">${rich(word)}</b>${found ? ipa(found[0].ipa) : ""}</li>`; }).join("")}</ul></article>`).join("")}</div>
      <p class="ta-memo"><b>Mẹo nhớ.</b> ${rich(tip)}</p></section>`;
  }

  function grammarHtml(unit) {
    return unit.grammar.map(part => `<section class="ta-block"><h2>${rich(part.title)}</h2><p>${rich(part.plain)}</p>
      <div class="ta-forms">${part.forms.map(([name, form, eg]) => `<div class="ta-form"><span>${rich(name)}</span><b>${rich(form)}</b><p lang="en">${rich(eg)} ${/[a-z]{2}/i.test(eg) ? sayButton(eg.replace(/<[^>]+>/g, "")) : ""}</p></div>`).join("")}</div>
      <h3>Cần nhớ</h3><ul class="ta-points">${part.points.map(point => `<li>${rich(point)}</li>`).join("")}</ul>
      <h3>Ví dụ</h3><div class="ta-examples">${part.examples.map(([en, vi, why]) => `<div class="ta-example">${sayButton(en.replace(/<[^>]+>/g, ""))}<div><p lang="en">${rich(en)}</p><p>${rich(vi)}</p><small>${rich(why)}</small></div></div>`).join("")}</div>
      <h3>Lỗi hay gặp</h3><div class="ta-mistakes">${part.mistakes.map(([bad, good, why]) => `<div class="ta-mistake"><p class="is-bad" lang="en"><span aria-label="Sai">✕</span>${rich(bad)}</p><p class="is-good" lang="en"><span aria-label="Đúng">✓</span>${rich(good)}</p><small>${rich(why)}</small></div>`).join("")}</div>
      <details class="ta-check"><summary><b>Em thử:</b> <span lang="en">${rich(part.check[0])}</span></summary><p>${rich(part.check[1])}</p></details></section>`).join("") + tenseLink(unit);
  }

  const tenseLink = unit => { const tense = T.tenses.list.find(item => item.core && item.unit === unit.id); return tense ? `<button type="button" class="ta-banner" data-action="open-tense" data-tense="${tense.id}"><b>${esc(tense.name)}</b><span>Xem trục thời gian, bộ chia thử và ${tense.questions.length} câu luyện riêng</span></button>` : ""; };

  function practiceHtml(unit) {
    const saved = ctx.levels[unit.id] || {};
    const next = LEVELS.findIndex(([name]) => !(saved[name] >= 70));
    return `<section class="ta-block"><h2>Luyện từ dễ đến khó</h2><p>Bốn bậc, mỗi bậc đạt từ 70% là lên bậc sau. Đủ cả bốn bậc thì qua chặng này trên bản đồ.</p>
      <div class="ta-levels">${LEVELS.map(([name, note], i) => { const count = unit.questions.filter(item => item.level === name).length, best = saved[name]; return `<article class="ta-level ${i === next ? "is-next" : ""} ${best >= 70 ? "is-done" : ""}"><span class="ta-level-no">${best >= 70 ? "✓" : i + 1}</span><div><h3>${name}</h3><p>${note}</p><small>${count} câu${best === undefined ? "" : `, tốt nhất ${best}%`}</small></div><button type="button" class="${i === next ? "primary-button" : "outline-button"}" data-action="start-level" data-unit="${unit.id}" data-level="${name}">${best === undefined ? "Bắt đầu" : "Làm lại"}</button></article>`; }).join("")}</div>
      <button type="button" class="outline-button ta-wide" data-action="start-unit" data-unit="${unit.id}">Làm liền ${unit.questions.length} câu, từ dễ đến khó</button></section>
      <section class="ta-block"><h2>Luyện dịch</h2><p>${T.dich.byUnit[unit.id].length} câu và một đoạn văn dùng từ vựng, ngữ pháp của Unit này. Dịch được cả hai chiều.</p><button type="button" class="primary-button ta-wide" data-action="open-dich" data-unit="${unit.id}">Dịch bài Unit ${unitNo(unit)}</button></section>`;
  }

  const EASE = ["", "Dễ", "Vừa", "Khó hơn"];
  const GROUPS = [["fable", "Truyện ngụ ngôn", "Kể lại từ truyện ngụ ngôn Ê-dốp, ngắn và có bài học ở cuối."], ["vietnam", "Dân gian Việt Nam", "Những truyện em đã biết, nay đọc bằng tiếng Anh."], ["world", "Cổ tích thế giới", "Truyện cổ của nhiều nước, dài hơn một chút."], ["", "Truyện theo từng Unit", "Dùng lại từ vựng và ngữ pháp của bài đang học."]];
  const storyOrder = GROUPS.flatMap(([id]) => T.stories.filter(story => (story.group || "") === id));
  const storyCard = story => `<button type="button" class="ta-story-card" data-action="open-story" data-story="${story.id}">${T.hinh(story.art)}<span class="ta-story-text"><small>${story.unit ? `Unit ${unitNo(unitOf(story.unit))}` : `<i class="ta-lv l${story.level}">${EASE[story.level]}</i>`}${memory.stories[story.id] === undefined ? "" : ", đã đọc ✓"}</small><b lang="en">${esc(story.title)}</b><span>${esc(story.vi)}</span></span></button>`;

  function bodyHtml(unit) {
    if (ui.tab === "pron") return pronHtml(unit);
    if (ui.tab === "grammar") return grammarHtml(unit);
    if (ui.tab === "practice") return practiceHtml(unit);
    if (ui.tab === "story") { const story = T.stories.find(item => item.unit === unit.id); return `<div class="ta-story-one">${storyCard(story)}<div><h2>Đọc truyện của Unit ${unitNo(unit)}</h2><p>Truyện viết liền mạch, có bản tiếng Việt bên cạnh, nghe cả truyện, chạm vào từ để tra nghĩa. Đọc xong trả lời ${story.questions.length} câu.</p><button type="button" class="primary-button" data-action="open-story" data-story="${story.id}">Mở truyện</button><button type="button" class="outline-button" data-action="open-stories">Xem cả ${T.stories.length} truyện</button></div></div>`; }
    return vocabHtml(unit);
  }
  function unitHtml(unit) {
    const at = T.units.indexOf(unit), step = (other, label) => other ? `<button type="button" class="outline-button" data-action="open-lesson" data-unit="${other.id}">${label}</button>` : "<span></span>";
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Tiếng Anh 7 <i>·</i> ${esc(unit.chapter)}</span></div>
      <header class="ta-head"><div><p class="eyebrow">${esc(unit.chapter)}</p><h1><span lang="en">${esc(unit.title)}</span></h1><p class="ta-head-vi">${esc(unit.vi)}</p><p>${rich(unit.goal)}</p></div>
        <div class="ta-head-links"><button type="button" class="outline-button" data-action="open-mindmap" data-map="${unit.id}">${ICON.map} Sơ đồ tư duy</button><button type="button" class="outline-button" data-action="open-dict">${ICON.find} Từ điển</button></div></header>
      <p class="ta-memo"><b>Nhớ một điều.</b> ${rich(unit.remember)}</p>
      <div class="ta-tabs" role="tablist" aria-label="Phần của bài">${TABS.map(([id, name]) => `<button type="button" role="tab" aria-selected="${ui.tab === id}" data-ui="ta-tab" data-tab="${id}">${name}</button>`).join("")}</div>
      <div id="taBody" role="tabpanel">${bodyHtml(unit)}</div>
      <nav class="ta-next" aria-label="Chuyển Unit">${step(T.units[at - 1], at ? `← Unit ${at}` : "")}${step(T.units[at + 1], `Unit ${at + 2} →`)}</nav></section>`;
  }

  /* ---------- Truyện ---------- */
  function storiesHtml() {
    const read = T.stories.filter(story => memory.stories[story.id] !== undefined).length;
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Tiếng Anh 7</span></div>
      <header class="ta-head is-plain"><div><h1>Truyện song ngữ</h1><p>${T.stories.length} truyện, đọc liền mạch cả tiếng Anh lẫn tiếng Việt. Em đã đọc ${read} truyện.</p></div></header>
      ${GROUPS.map(([id, name, note]) => { const list = storyOrder.filter(story => (story.group || "") === id); return `<section class="ta-shelf"><h2>${name} <small>${list.length} truyện</small></h2><p>${note}</p><div class="ta-stories">${list.map(storyCard).join("")}</div></section>`; }).join("")}</section>`;
  }
  // Mỗi từ là một phần tử riêng để chạm vào tra nghĩa.
  const tappable = text => esc(text).replace(/&#39;/g, "'").replace(/\d*[\p{L}][\p{L}’']*(?:-[\p{L}’']+)*/gu, word => /^\d/.test(word) ? word : `<span class="ta-w" data-ui="ta-word">${word}</span>`);
  // Tách câu lúc hiện để tô sáng câu đang đọc; trên trang, truyện vẫn là đoạn văn liền.
  const sentences = text => text.match(/[^.!?…]+[.!?…]*[”’"]*\s*/g) || [text];
  const READ = [["both", "Song song"], ["en", "Tiếng Anh"], ["vi", "Tiếng Việt"]];
  function storyHtml(story) {
    const next = storyOrder[storyOrder.indexOf(story) + 1], home = unitOf(story.unit), answered = Object.keys(ui.answers).length;
    const right = story.questions.filter((item, i) => ui.answers[i] === item[1]).length;
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="open-stories">← Tất cả truyện</button><span>${home ? `Unit ${unitNo(home)} <i>·</i> ${esc(home.title)}` : `${GROUPS.find(([id]) => id === story.group)[1]} <i>·</i> ${EASE[story.level]}`}</span></div>
      <article class="ta-reader is-${ui.read}">${T.hinh(story.art)}
        <header><h1 lang="en">${esc(story.title)}</h1><p>${esc(story.vi)}</p></header>
        <div class="ta-bar"><button type="button" class="primary-button" data-ui="ta-read-all">${ICON.say} <span>Nghe cả truyện</span></button><div class="ta-seg" role="group" aria-label="Cách xem truyện">${READ.map(([id, name]) => `<button type="button" aria-pressed="${ui.read === id}" data-ui="ta-read" data-read="${id}">${name}</button>`).join("")}</div></div>
        <p class="ta-tip">Chạm vào một từ tiếng Anh để xem nghĩa.</p>
        <div class="ta-text"><h2 class="ta-en">English</h2><h2 class="ta-vi">Tiếng Việt</h2>${story.parts.map(part => `<p class="ta-en" lang="en">${sentences(part.map(line => line[0]).join(" ")).map(text => `<span class="ta-s">${tappable(text)}</span>`).join("")}</p><p class="ta-vi">${esc(part.map(line => line[1]).join(" "))}</p>`).join("")}</div>
        <p class="ta-memo"><b>Điều truyện muốn nói.</b> ${esc(story.lesson)}</p></article>
      <section class="ta-block" id="taQuiz"><h2>Em hiểu truyện đến đâu?</h2>${story.questions.map(([ask, good, bad, why], i) => { const given = ui.answers[i], list = ui.order[i]; return `<div class="ta-ask-box"><p><b>${i + 1}.</b> <span lang="en">${rich(ask)}</span></p><div class="ta-options">${list.map(option => `<button type="button" lang="en" class="${given === undefined ? "" : option === good ? "is-good" : option === given ? "is-bad" : ""}" data-ui="ta-answer" data-i="${i}" data-value="${esc(option)}" ${given === undefined ? "" : "disabled"}>${esc(option)}</button>`).join("")}</div>${given === undefined ? "" : `<p class="ta-why ${given === good ? "is-good" : "is-bad"}"><b>${given === good ? "Đúng rồi." : `Đáp án: <span lang="en">${esc(good)}</span>`}</b> ${rich(why)}</p>`}</div>`; }).join("")}
        ${answered === story.questions.length ? `<div class="ta-done"><h3>Em trả lời đúng ${right}/${story.questions.length} câu</h3><div class="ta-deck-actions"><button type="button" class="outline-button" data-ui="ta-story-again">Trả lời lại</button>${next ? `<button type="button" class="primary-button" data-action="open-story" data-story="${next.id}">Truyện tiếp: <span lang="en">${esc(next.title)}</span></button>` : ""}</div></div>` : ""}</section></section>`;
  }

  /* ---------- Luyện dịch ---------- */
  const WAYS = [["va", "Việt sang Anh"], ["av", "Anh sang Việt"], ["doan", "Đoạn văn"]];
  const work = { unit: "e-hobbies", way: "va", i: 0, text: "", hint: false, result: null, turn: "av", ticks: new Set() };
  const dichKey = item => `${work.way}:${item.id}`;
  const paraKey = () => `${work.turn}:${work.unit}`;
  const NUMBERS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20 };
  // Hai cách viết cùng nghĩa thì đưa về một.
  const SAME = [[/\bmovie(s?)\b/g, "film$1"], [/\bbike\b/g, "bicycle"], [/\b(kilo|centi)?meter(s?)\b/g, "$1metre$2"], [/\bkm\b/g, "kilometres"], [/\bfavorite\b/g, "favourite"], [/\bharbor\b/g, "harbour"], [/\bsunscreen\b/g, "suncream"], [/\bthough\b/g, "although"], [/\bseat belt/g, "seatbelt"], [/\bspringrolls\b/g, "spring rolls"], [/(\d) ?a\.?m\.?(?= |$)/g, "$1 a.m"], [/\b(\w+)\b/g, word => NUMBERS[word] || word]];
  const loose = text => SAME.reduce((out, [from, to]) => out.replace(from, to), normal(text));
  const LATE = /^(.+?) ((?:every|last|next) (?:\w+ )?\w+|yesterday(?: morning)?|nowadays|these days|today|now|at the moment|right now|at the weekend|in the future|(?:in|by) 2050|one day|some ?day|on new year's eve)$/;
  // Thời gian và mệnh đề phụ được đứng đầu hoặc cuối câu.
  function orders(text) {
    const list = [loose(text)], late = !text.endsWith("?") && list[0].match(LATE);
    if (late) list.push(`${late[2]} ${late[1]}`);
    const front = text.match(/^(Although|If|When) (.+?), (.+)$/), back = text.match(/^([^,;]+?) (because|when|although|if|before) ([^,;]+)$/);
    if (front) list.push(loose(`${front[3].replace(/\.$/, "")} ${front[1]} ${front[2]}`));
    if (back) list.push(loose(`${back[2]} ${back[3]} ${back[1]}`));
    return list;
  }
  // Những từ của câu mẫu mà em đã viết đúng thứ tự (dãy con chung dài nhất).
  function common(a, b) {
    const grid = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i -= 1) for (let j = b.length - 1; j >= 0; j -= 1) grid[i][j] = a[i] === b[j] ? grid[i + 1][j + 1] + 1 : Math.max(grid[i + 1][j], grid[i][j + 1]);
    const hitA = new Set(), hitB = new Set();
    for (let i = 0, j = 0; i < a.length && j < b.length;) { if (a[i] === b[j]) { hitA.add(i); hitB.add(j); i += 1; j += 1; } else if (grid[i + 1][j] >= grid[i][j + 1]) i += 1; else j += 1; }
    return [hitA, hitB];
  }
  function gradeEnglish(item, text) {
    const given = loose(text), accept = item.accept;
    // “My hobby’s” cũng là “My hobby is”.
    const ways = [given, given.replace(/(\w)'s\b/g, "$1 is")];
    if (accept.some(model => orders(model).some(line => ways.includes(line)))) return { ok: true };
    const mine = given.split(" ");
    return accept.map(model => {
      const words = model.split(" "), [hit, used] = common(words.map(loose), mine);
      return { ok: false, model, words, hit, extra: mine.filter((_, j) => !used.has(j)), miss: words.length - hit.size + mine.length - used.size };
    }).reduce((best, one) => one.miss < best.miss ? one : best);
  }
  // Tiếng Việt: bỏ qua chỗ đặt dấu (hoà, hòa), i hay y (kĩ, kỹ); gõ không dấu thì so không dấu.
  const MARKS = /[\u0300\u0301\u0303\u0309\u0323]/g;
  const plainVi = text => ` ${text.normalize("NFD").toLowerCase().replace(/[^\p{L}\p{M}\d]+/gu, " ").trim().split(" ").map(word => { const tone = (word.match(MARKS) || []).join(""), base = word.replace(MARKS, ""); return (/^[hklmst]y$/.test(base) ? `${base[0]}i` : base) + tone; }).join(" ")} `;
  const bare = text => text.replace(/\p{M}/gu, "").replace(/đ/g, "d");
  function gradeViet(item, text) {
    const full = plainVi(text), noMarks = full === bare(full), form = value => noMarks ? bare(plainVi(value)) : plainVi(value);
    const has = (where, list) => list.some(idea => where.includes(form(idea)));
    const missing = item.ideas.filter(list => !has(full, list)).map(list => list[0]);
    const NOT = ["không", "chẳng", "đừng", "chưa"];
    const reversed = !/\?$/.test(item.vi) && !has(form(item.vi), NOT) && has(full, NOT);
    return { ok: !missing.length && !reversed, missing, reversed };
  }
  const dichItems = () => T.dich.byUnit[work.unit];
  const doneIn = (unit, way) => way === "doan" ? ["av", "va"].filter(turn => memory.dich[`${turn}:${unit}`] !== undefined).length : T.dich.byUnit[unit].filter(item => memory.dich[`${way}:${item.id}`]).length;
  function dichReset(i = null) {
    const next = dichItems().findIndex(item => !memory.dich[dichKey(item)]);
    Object.assign(work, { i: i ?? Math.max(0, next), text: "", hint: false, result: null, ticks: new Set() });
  }
  function dichHtml() {
    const total = Object.keys(T.dich.byUnit).length * 24;
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Tiếng Anh 7</span></div>
      <header class="ta-head is-plain"><div><h1>Luyện dịch Anh Việt</h1><p>${total / 2} câu dịch được cả hai chiều và 12 đoạn văn, đi theo từng Unit từ dễ đến khó.</p></div></header>
      <div id="taDich">${workHtml()}</div>
      <section class="ta-block"><h2>Năm bước dịch một câu</h2><ol class="ta-steps is-five">${T.dich.steps.map(([name, text]) => `<li><b>${name}</b><span>${text}</span></li>`).join("")}</ol></section>
      <section class="ta-block"><h2>Những chỗ hay dịch sai</h2><div class="ta-traps">${T.dich.traps.map(([vi, en, why]) => `<div class="ta-example">${sayButton(en)}<div><p>${esc(vi)}</p><p lang="en"><b>${esc(en)}</b></p><small>${esc(why)}</small></div></div>`).join("")}</div></section>
      ${voiceBox()}</section>`;
  }
  function workHtml() {
    const max = work.way === "doan" ? 2 : 12;
    return `<div class="ta-bar"><div class="ta-seg" role="group" aria-label="Chiều dịch">${WAYS.map(([id, name]) => `<button type="button" aria-pressed="${work.way === id}" data-ui="ta-dich-way" data-way="${id}">${name}</button>`).join("")}</div>
      <label class="ta-pick"><span>Chọn Unit</span><select data-ui="ta-dich-unit">${T.units.map(unit => `<option value="${unit.id}" ${unit.id === work.unit ? "selected" : ""}>Unit ${unitNo(unit)}: ${esc(unit.title)} (${doneIn(unit.id, work.way)}/${max})</option>`).join("")}</select></label></div>
      ${work.way === "doan" ? paraHtml() : oneHtml()}`;
  }
  function oneHtml() {
    const items = dichItems(), item = items[work.i], toEnglish = work.way === "va", { result } = work, at = T.units.findIndex(unit => unit.id === work.unit);
    const shown = result?.ok || result?.open, all = items.every(one => memory.dich[dichKey(one)]);
    const source = toEnglish ? `<p class="ta-source-line">${esc(item.vi)}</p>` : `<div class="ta-source-row"><p class="ta-source-line" lang="en">${tappable(item.en)}</p>${sayButton(item.en)}</div>`;
    const lang = toEnglish ? "en" : "vi";
    let note = "";
    if (result?.empty) note = `<div class="ta-verdict is-near"><p>Em viết câu dịch của mình trước đã nhé.</p></div>`;
    else if (result && !result.ok && !result.open) note = toEnglish
      ? `<div class="ta-verdict is-near"><b>Chưa khớp câu mẫu, xem lại chỗ trống</b><p class="ta-gaps" lang="en">${result.words.map((word, i) => result.hit.has(i) ? `<span>${esc(word)}</span>` : `<i aria-label="chỗ cần sửa">${"_".repeat(Math.min(9, Math.max(3, word.length)))}</i>`).join(" ")}</p>${result.extra.length ? `<p>Thừa hoặc viết chưa đúng: ${result.extra.map(word => `<mark lang="en">${esc(word)}</mark>`).join(" ")}</p>` : ""}</div>`
      : `<div class="ta-verdict is-near">${result.missing.length ? `<b>Bản dịch còn thiếu ý</b><p>App chưa thấy: ${result.missing.map(word => `<mark>${esc(word)}</mark>`).join(" ")} hoặc từ cùng nghĩa.</p>` : ""}${result.reversed ? "<p>Câu gốc không có nghĩa phủ định. Em xem lại chữ “không” trong bản dịch.</p>" : ""}</div>`;
    else if (shown) note = `<div class="ta-verdict ${result.ok ? "is-right" : ""}"><b>${result.ok ? (toEnglish ? "Chính xác!" : "Đủ ý rồi!") : "Câu mẫu"}</b><div class="ta-source-row"><p lang="${lang}">${esc(toEnglish ? item.en : item.vi)}</p>${toEnglish ? sayButton(item.en) : ""}</div><p>${esc(item.tip)}</p>${result.ok ? "" : `<small>${toEnglish ? "Một câu có thể có nhiều cách dịch đúng. Nếu câu của em khác mẫu, hãy hỏi thầy cô." : "Dịch khác lời mà cùng nghĩa vẫn đúng."}</small>`}</div>`;
    const hints = toEnglish ? `<p>Sắp xếp các từ này thành câu:</p><div class="ta-signals">${work.hint.map?.(word => `<span lang="en">${esc(word)}</span>`).join("") || ""}</div>` : `<p>${esc(item.tip)} Chạm vào từ tiếng Anh để xem nghĩa.</p>`;
    const next = work.i + 1 < items.length ? `<button type="button" class="${shown ? "primary-button" : "outline-button"}" data-ui="ta-dich-go" data-i="${work.i + 1}">Câu tiếp theo</button>` : shown && T.units[at + 1] ? `<button type="button" class="primary-button" data-ui="ta-dich-next">Sang Unit ${unitNo(T.units[at + 1])}</button>` : "";
    return `<section class="ta-block ta-dich"><div class="ta-dots" role="group" aria-label="Chọn câu">${items.map((one, i) => `<button type="button" class="${memory.dich[dichKey(one)] ? "is-done" : ""}" ${i === work.i ? 'aria-current="true"' : ""} data-ui="ta-dich-go" data-i="${i}" aria-label="Câu ${i + 1}${memory.dich[dichKey(one)] ? ", đã làm đúng" : ""}">${i + 1}</button>`).join("")}</div>
      <p class="ta-dich-top"><i class="ta-lv l${item.level}">${EASE[item.level]}</i> Dịch câu này sang ${toEnglish ? "tiếng Anh" : "tiếng Việt"}</p>${source}
      <textarea id="taDichText" rows="2" lang="${lang}" ${toEnglish ? 'autocapitalize="sentences" autocorrect="off" spellcheck="false"' : ""} autocomplete="off" placeholder="${toEnglish ? "Viết câu tiếng Anh" : "Viết câu tiếng Việt"}" aria-label="Bản dịch của em">${esc(work.text)}</textarea>
      ${work.hint ? `<div class="ta-memo">${hints}</div>` : ""}<div aria-live="polite">${note}</div>
      <div class="ta-deck-actions is-left">${shown ? "" : `<button type="button" class="primary-button" data-ui="ta-dich-check">Kiểm tra</button>${work.hint ? "" : '<button type="button" class="outline-button" data-ui="ta-dich-hint">Gợi ý</button>'}`}${result && !shown && !result.empty ? '<button type="button" class="outline-button" data-ui="ta-dich-open">Xem câu mẫu</button>' : ""}${shown && !result.ok ? `<button type="button" class="outline-button" data-ui="ta-dich-again">Viết lại</button>${toEnglish ? "" : '<button type="button" class="outline-button" data-ui="ta-dich-same">Em dịch đúng nghĩa rồi</button>'}` : ""}${next}</div>
      ${all ? '<p class="ta-tip">Em đã dịch đúng cả 12 câu của Unit này ở chiều này.</p>' : ""}</section>`;
  }
  function paraHtml() {
    const [en, vi, lines] = T.dich.passages[work.unit], toEnglish = work.turn === "va", best = memory.dich[paraKey()];
    const text = lines.map(line => line[toEnglish ? 1 : 0]).join(" ");
    const compare = !work.result ? "" : `<div class="ta-verdict"><b>So từng câu với bản mẫu</b><p>Khác lời mà đủ ý vẫn đúng. Đánh dấu những câu em đã dịch đúng.</p><div class="ta-pairs-list">${lines.map(([one, two], i) => `<label><input type="checkbox" data-ui="ta-dich-tick" data-i="${i}" ${work.ticks.has(i) ? "checked" : ""}><span><b lang="en">${esc(one)}</b><span>${esc(two)}</span></span></label>`).join("")}</div><p id="taTicks">${tickText(lines.length)}</p></div>`;
    return `<section class="ta-block ta-dich"><div class="ta-bar"><h2 lang="${toEnglish ? "vi" : "en"}">${esc(toEnglish ? vi : en)}</h2><div class="ta-seg" role="group" aria-label="Chiều dịch đoạn văn">${[["av", "Anh sang Việt"], ["va", "Việt sang Anh"]].map(([id, name]) => `<button type="button" aria-pressed="${work.turn === id}" data-ui="ta-dich-turn" data-turn="${id}">${name}</button>`).join("")}</div></div>
      <p class="ta-para" ${toEnglish ? "" : 'lang="en"'}>${toEnglish ? esc(text) : tappable(text)}</p>${toEnglish ? "" : `<div class="ta-deck-actions is-left">${sayButton(text, "Nghe cả đoạn")}${sayButton(text, "Nghe chậm", true)}</div><p class="ta-tip">Chạm vào một từ tiếng Anh để xem nghĩa.</p>`}
      <textarea id="taDichText" rows="6" lang="${toEnglish ? "en" : "vi"}" ${toEnglish ? 'autocorrect="off" spellcheck="false"' : ""} placeholder="Viết bản dịch của em" aria-label="Bản dịch của em">${esc(work.text)}</textarea>
      ${compare}<div class="ta-deck-actions is-left">${work.result ? '<button type="button" class="outline-button" data-ui="ta-dich-again">Dịch lại từ đầu</button>' : '<button type="button" class="primary-button" data-ui="ta-dich-check">So với bản mẫu</button>'}${best === undefined || work.result ? "" : `<span class="ta-tip">Lần tốt nhất: ${best}/${lines.length} câu</span>`}</div></section>`;
  }
  const tickText = count => `Em dịch đúng ${work.ticks.size}/${count} câu.`;
  function redrawDich(focus = "") {
    document.getElementById("taDich").innerHTML = workHtml();
    if (focus) view.querySelector(focus)?.focus({ preventScroll: true });
  }
  function dichClick(kind, data) {
    const box = document.getElementById("taDichText");
    if (box) work.text = box.value;
    if (kind === "ta-dich-way") { stop(); work.way = data.way; dichReset(); redrawDich(`[data-way="${data.way}"]`); }
    else if (kind === "ta-dich-turn") { stop(); work.turn = data.turn; dichReset(); redrawDich(`[data-turn="${data.turn}"]`); }
    else if (kind === "ta-dich-go") { stop(); dichReset(Number(data.i)); redrawDich("#taDichText"); }
    else if (kind === "ta-dich-next") { stop(); work.unit = T.units[T.units.findIndex(unit => unit.id === work.unit) + 1].id; dichReset(); redrawDich("#taDichText"); }
    else if (kind === "ta-dich-hint") { work.hint = work.way === "va" ? shuffle(dichItems()[work.i].en.replace(/[.,?!;]/g, "").split(" ")) : true; redrawDich("#taDichText"); }
    else if (kind === "ta-dich-open") { work.result.open = true; redrawDich('.ta-dich .primary-button'); }
    else if (kind === "ta-dich-again") { work.result = null; work.text = ""; work.ticks = new Set(); redrawDich("#taDichText"); }
    else if (kind === "ta-dich-same") { work.result = { ok: true }; markDich(); }
    else if (kind === "ta-dich-check") {
      if (work.way === "doan") { if (!work.text.trim()) { toast("Em viết bản dịch của mình trước đã nhé."); return; } work.result = {}; redrawDich(); return; }
      const item = dichItems()[work.i];
      work.result = !work.text.trim() ? { empty: true } : work.way === "va" ? gradeEnglish(item, work.text) : gradeViet(item, work.text);
      if (work.result.ok) markDich();
      else { if (!work.result.empty) ctx.tone(false); redrawDich("#taDichText"); }
    }
  }
  function markDich() { memory.dich[dichKey(dichItems()[work.i])] = 1; save(); ctx.tone(true); redrawDich(".ta-dich .primary-button"); }

  /* ---------- Trang từ điển ---------- */
  const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(letter => entries.some(entry => entry.key[0] === letter.toLowerCase()));
  const row = list => `<li><button type="button" data-ui="ta-look" data-word="${esc(list[0].word)}"><b lang="en">${esc(list[0].word)}</b>${list[0].ipa ? ipa(list[0].ipa) : ""}<span>${esc(list[0].big ? [...new Set(list.slice(0, 3).map(entry => entry.mean))].join("; ") : list.map(entry => entry.mean).join("; "))}</span></button></li>`;
  function resultsHtml() {
    const found = search(ui.query);
    if (!found) return browseHtml();
    const { exact, starts, meanings } = found;
    if (!exact && !starts.length && !meanings.length) return !KHO.ready && khoState !== "fail" ? `<div class="ta-done"><h3>Đang mở kho từ lớn</h3><p>Chờ một chút nhé.</p></div>` : `<div class="ta-done"><h3>Chưa có từ này trong từ điển</h3><p>Em thử bỏ đuôi -s, -ed, -ing hoặc kiểm tra lại chính tả.</p></div>`;
    const byMeaning = meanings.length ? `<h2 class="ta-group">Tìm theo nghĩa tiếng Việt</h2><ul class="ta-rows">${meanings.map(row).join("")}</ul>` : "";
    const prefix = starts.length ? `<h2 class="ta-group">Từ bắt đầu bằng “${esc(ui.query.trim())}”</h2><ul class="ta-rows">${starts.map(row).join("")}</ul>` : "";
    return `${exact ? entryHtml(exact.list, noteOf(exact)) + (exact.also ? entryHtml(exact.also.list, alsoNote(exact)) : "") : ""}
      ${exact ? prefix + byMeaning : byMeaning + prefix}`;
  }
  function browseHtml() {
    const tabs = [["theme", "Theo chủ đề"], ["unit", "Theo Unit"], ["az", "Theo chữ cái"], ["mine", `Sổ từ của em (${memory.saved.length})`]];
    const head = `<div class="ta-seg" role="group" aria-label="Cách xem">${tabs.map(([id, name]) => `<button type="button" aria-pressed="${ui.dictTab === id}" data-ui="ta-dict-tab" data-tab="${id}">${name}</button>`).join("")}</div>`;
    if (ui.dictTab === "mine") {
      const list = memory.saved.map(word => pick(key(word))).filter(Boolean);
      if (!list.length) return `${head}<div class="ta-done"><h3>Sổ từ đang trống</h3><p>Chạm vào ngôi sao cạnh một từ để lưu vào đây.</p></div>`;
      return `${head}${ui.cards ? `${cardsHtml()}<div class="ta-deck-actions"><button type="button" class="outline-button" data-ui="ta-mine-list">Về danh sách</button></div>` : `<div class="ta-deck-actions is-left"><button type="button" class="primary-button" data-ui="ta-mine-cards">Ôn bằng thẻ nhớ</button></div><ul class="ta-rows">${list.map(row).join("")}</ul>`}`;
    }
    if (ui.dictTab === "theme") {
      const theme = T.themes.flatMap(([, list]) => list).find(([id]) => id === ui.theme);
      if (!theme) return `${head}${T.themes.map(([name, list]) => `<h2 class="ta-group">${name}</h2><div class="ta-themes">${list.map(([id, title, icon, words]) => `<button type="button" data-ui="ta-theme" data-theme="${id}"><i aria-hidden="true">${icon}</i><b>${title}</b><small>${words.split(", ").length} từ</small></button>`).join("")}</div>`).join("")}`;
      const words = theme[3].split(", ");
      return `<div class="ta-deck-actions is-left"><button type="button" class="outline-button" data-ui="ta-theme" data-theme="">← Tất cả chủ đề</button>${ui.cards ? '<button type="button" class="outline-button" data-ui="ta-mine-list">Xem danh sách</button>' : '<button type="button" class="primary-button" data-ui="ta-theme-cards">Ôn bằng thẻ nhớ</button>'}</div><h2 class="ta-group"><span aria-hidden="true">${theme[2]}</span> ${theme[1]} (${words.length} từ)</h2>${ui.cards ? cardsHtml() : `<ul class="ta-rows">${words.map(word => row(index.get(key(word)))).join("")}</ul>`}`;
    }
    if (ui.dictTab === "az") {
      const letter = LETTERS.includes(ui.letter) ? ui.letter : "A";
      const list = grouped(entries.filter(entry => entry.key[0] === letter.toLowerCase()).sort((a, b) => a.key.localeCompare(b.key)));
      return `${head}<div class="ta-letters">${LETTERS.map(item => `<button type="button" aria-pressed="${item === letter}" data-ui="ta-letter" data-letter="${item}">${item}</button>`).join("")}</div><p class="ta-count">${list.length} từ cơ bản bắt đầu bằng ${letter}. Muốn tìm từ khác, em gõ vào ô tìm kiếm.</p><ul class="ta-rows">${list.map(row).join("")}</ul>`;
    }
    return `${head}<div class="ta-letters is-units">${T.units.map(unit => `<button type="button" aria-pressed="${unit.id === ui.dictKey}" data-ui="ta-dict-unit" data-unit="${unit.id}">${unitNo(unit)}. ${esc(unit.vi)}</button>`).join("")}</div><ul class="ta-rows">${unitOf(ui.dictKey).vocab.map(item => row(index.get(key(item.word)))).join("")}</ul>`;
  }
  const wordTotal = (Math.round(KHO.count / 1000) * 1000 || index.size).toLocaleString("vi-VN");
  let khoState = "";
  // Mở kho lớn nếu chưa mở; xong hay hỏng đều gọi then để vẽ lại.
  function openKho(then) {
    window.CapNhat?.taiTuDien?.();
    if (KHO.ready) return;
    khoState = "wait";
    KHO.load().then(() => { khoState = ""; then(); }, () => { khoState = "fail"; then(); });
  }
  const showKhoNote = () => { const note = document.getElementById("taKho"); if (note) note.hidden = khoState !== "fail"; };
  // Điền câu ví dụ vào các mục đang hiện, sau khi tải xong tệp ví dụ của chữ cái đó.
  function fillExamples() {
    if (KHO.ready) view.querySelectorAll("[data-kho]").forEach(box => {
      const list = KHO.get(box.dataset.kho), job = list && KHO.addExamples(list);
      if (job) job.then(() => { if (box.isConnected) box.innerHTML = sensesHtml(list); }, () => {});
    });
  }
  function dictHtml() {
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Khoảng ${wordTotal} từ, dùng được khi mất mạng</span></div>
      <header class="ta-head is-plain"><div><h1>Từ điển Anh Việt</h1><p>Gõ tiếng Anh hoặc tiếng Việt, có dấu hay không dấu đều được.</p></div></header>
      <label class="ta-search">${ICON.find}<input id="taSearch" type="search" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Ví dụ: went, healthy, giao thông" value="${esc(ui.query)}" aria-label="Tìm từ"></label>
      <p class="ta-tip" id="taKho" ${khoState === "fail" ? "" : "hidden"}>Chưa mở được kho từ lớn. Em nối mạng rồi mở lại trang này; các từ cơ bản vẫn tra được.</p>
      <div id="taResults" aria-live="polite">${resultsHtml()}</div>
      ${voiceBox()}<details class="ta-source"><summary>Nguồn của từ điển</summary><p>Các từ cơ bản do người làm app tự soạn. Phần mở rộng lấy từ <a href="https://github.com/quangnd159/eve-dictionary" target="_blank" rel="noopener">EVE dictionary</a> (nghĩa và ví dụ do AI viết), <a href="https://www.wiktionary.org" target="_blank" rel="noopener">Wiktionary</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" target="_blank" rel="noopener">CC BY-SA 4.0</a>) và <a href="https://sourceforge.net/projects/ovdp/" target="_blank" rel="noopener">Free Vietnamese Dictionary Project</a> của Hồ Ngọc Đức (GPL-2.0), đã lọc lại. Chi tiết ở tệp <a href="./tu-dien/GIAY-PHEP.txt" target="_blank" rel="noopener">GIAY-PHEP.txt</a>. Nếu thấy nghĩa chưa ổn, em hỏi thêm thầy cô.</p></details></section>`;
  }

  /* ---------- Chia động từ ---------- */
  const DOUBLE = new Set("stop plan drop shop chat clap hop jog nod rob rub skip slip step tap trap trip wrap grab beg hug hum plug pat pin dip drag fit knit travel cancel label signal prefer refer admit permit regret occur control".split(" "));
  const isVowel = letter => /[aeiou]/.test(letter);
  const DOUBLE_ING = new Set("sit get put cut run swim win begin forget dig hit let set shut spin quit bet split spit upset overrun".split(" "));
  const addS = verb => verb === "be" ? "is" : verb === "have" ? "has" : /(o|s|x|z|ch|sh)$/.test(verb) ? `${verb}es` : /[^aeiou]y$/.test(verb) ? `${verb.slice(0, -1)}ies` : `${verb}s`;
  const addIng = verb => verb === "be" ? "being" : /ie$/.test(verb) ? `${verb.slice(0, -2)}ying` : /[^eoy]e$/.test(verb) ? `${verb.slice(0, -1)}ing` : DOUBLE.has(verb) || DOUBLE_ING.has(verb) ? `${verb}${verb.slice(-1)}ing` : `${verb}ing`;
  const addEd = verb => /e$/.test(verb) ? `${verb}d` : /y$/.test(verb) && !isVowel(verb.slice(-2, -1)) ? `${verb.slice(0, -1)}ied` : DOUBLE.has(verb) ? `${verb}${verb.slice(-1)}ed` : `${verb}ed`;
  const SUBJECTS = [["I", "am", "was"], ["You", "are", "were"], ["We", "are", "were"], ["They", "are", "were"], ["He", "is", "was"], ["She", "is", "was"], ["It", "is", "was"]];
  // Trả về [từng mảnh của câu]; mảnh nào thuộc phần động từ thì là mảng một phần tử để tô màu.
  function conjugate(verb, tenseId, who, sign) {
    const [name, be, was] = SUBJECTS[who], third = who > 3, irregular = irregularOf(verb);
    const past = irregular ? (verb === "be" ? was : irregular.past[0]) : addEd(verb), done = irregular ? irregular.done[0] : addEd(verb), ing = addIng(verb);
    const have = third ? "has" : "have";
    const PLAN = {
      pc: [be, ing], pp: [have, done], ppc: [have, `been ${ing}`], pac: [was, ing], pap: ["had", done], papc: ["had", `been ${ing}`],
      fs: ["will", verb], fc: ["will", `be ${ing}`], fp: ["will", `have ${done}`], fpc: ["will", `have been ${ing}`], gt: [be, `going to ${verb}`]
    };
    let [helper, main] = PLAN[tenseId] || ["", ""];
    if (tenseId === "ps") { if (verb === "be") [helper, main] = [be, ""]; else [helper, main] = sign === "+" ? ["", third ? addS(verb) : verb] : [third ? "does" : "do", verb]; }
    if (tenseId === "pas") { if (verb === "be") [helper, main] = [was, ""]; else [helper, main] = sign === "+" ? ["", past] : ["did", verb]; }
    const subject = sign === "?" && name !== "I" ? name.toLowerCase() : name;
    if (sign === "?") return [[helper[0].toUpperCase() + helper.slice(1)], subject, ...(main ? [[main]] : [])];
    return [subject, ...(helper ? [[sign === "−" ? `${helper} not` : helper]] : []), ...(main ? [[main]] : [])];
  }
  const TRY_VERBS = ["play", "study", "watch", "go", "eat", "write", "make", "read", "swim", "stop"];
  // Phần đuôi câu để câu nghe tự nhiên hơn.
  const TRY_REST = { play: "chess", study: "English", watch: "a film", go: "to the park", eat: "an apple", write: "a letter", make: "a cake", read: "a book", swim: "in the pool", stop: "at the shop" };
  const REST_VI = { play: "chơi cờ", study: "học tiếng Anh", watch: "xem phim", go: "đi công viên", eat: "ăn táo", write: "viết thư", make: "làm bánh", read: "đọc sách", swim: "bơi ở hồ", stop: "dừng ở cửa hàng" };

  /* ---------- Các thì ---------- */
  const TIMES = [["now", "Hiện tại"], ["past", "Quá khứ"], ["next", "Tương lai"]];
  const lineHtml = (line, name) => {
    const at = x => 14 + x * 2.92, y = 34;
    return `<svg class="ta-time" viewBox="0 0 320 62" role="img" aria-label="Trục thời gian của thì ${esc(name)}"><path d="M6 ${y}H308M301 ${y - 6}l8 6-8 6"/><path class="t-now" d="M${at(50)} ${y - 13}v26"/>
      ${line.bar ? `<rect class="t-bar" x="${at(line.bar[0])}" y="${y - 7}" width="${at(line.bar[1]) - at(line.bar[0])}" height="14" rx="7"/>` : ""}${line.from ? `<path class="t-from" d="M${at(50) + 3} ${y - 14}Q${at(56)} ${y - 30} ${at(62) - 3} ${y - 13}"/>` : ""}
      ${(line.dots || []).map(x => `<circle class="t-dot" cx="${at(x)}" cy="${y}" r="7"/>`).join("")}${(line.x || []).map(([x, label]) => `<circle class="t-x" cx="${at(x)}" cy="${y}" r="9"/>${label ? `<text x="${at(x)}" y="${y + 4.5}">${label}</text>` : ""}`).join("")}
      <text class="t-label" x="${at(50)}" y="60">bây giờ</text></svg>`;
  };
  const tenseCard = tense => `<button type="button" class="ta-tense ${tense.core ? "is-core" : ""}" data-action="open-tense" data-tense="${tense.id}"><span class="ta-tense-top"><b>${esc(tense.name)}</b>${tense.core ? "<em>Lớp 7</em>" : ""}</span><small lang="en">${esc(tense.en)}</small>${lineHtml(tense.line, tense.name)}<strong lang="en">${rich(tense.forms[0][1])}</strong><span lang="en">${esc(tense.forms[0][2])}</span></button>`;
  function tensesHtml() {
    const { list, compare } = T.tenses, core = list.filter(tense => tense.core);
    const nameOf = id => list.find(tense => tense.id === id).name;
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Tiếng Anh 7</span></div>
      <header class="ta-head is-plain"><div><h1>Các thì trong tiếng Anh</h1><p>Lớp 7 cần chắc ${core.length} thì có nhãn “Lớp 7”. Các thì còn lại để đọc thêm, lên lớp trên sẽ học kĩ.</p></div></header>
      <section class="ta-block"><h2>Chọn thì trong ba bước</h2><ol class="ta-steps"><li><b>Khi nào?</b><span>Việc ở quá khứ, hiện tại hay tương lai.</span></li><li><b>Thế nào?</b><span>Lặp lại hoặc xong hẳn: đơn. Đang dở: tiếp diễn. Nối hai mốc thời gian: hoàn thành.</span></li><li><b>Dấu hiệu gì?</b><span>Tìm every day, now, yesterday, tomorrow... rồi kiểm tra lại.</span></li></ol>
        <div class="ta-deck-actions is-left"><button type="button" class="primary-button" data-action="start-tense" data-tense="mix">Luyện trộn 20 câu các thì</button><button type="button" class="outline-button" data-action="open-verbs">Bảng động từ bất quy tắc</button></div></section>
      ${TIMES.map(([id, name]) => `<section class="ta-shelf t-${id}"><h2>${name}</h2><div class="ta-tenses">${list.filter(tense => tense.time === id).map(tenseCard).join("")}</div></section>`).join("")}
      <section class="ta-block"><h2>Những cặp dễ nhầm</h2><div class="ta-compare">${compare.map(([ask, rule, examples]) => `<article><h3>${rich(ask)}</h3><p>${rich(rule)}</p>${examples.map(([en, id, why]) => `<div class="ta-example">${sayButton(en)}<div><p lang="en">${rich(en)}</p><small>${esc(nameOf(id))}. ${rich(why)}</small></div></div>`).join("")}</article>`).join("")}</div></section></section>`;
  }
  function tryHtml() {
    const tense = T.tenses.list.find(item => item.id === ui.tenseId), sign = ui.trySign, verb = ui.tryVerb;
    const pieces = conjugate(verb, tense.id, ui.trySubject, sign), end = sign === "?" ? "?" : ".";
    const text = `${pieces.flat().join(" ")} ${TRY_REST[verb]}${end}`;
    const chips = (list, name, on) => `<div class="ta-seg" role="group">${list.map(([value, label]) => `<button type="button" lang="en" aria-pressed="${on === value}" data-ui="ta-try" data-${name}="${value}">${label}</button>`).join("")}</div>`;
    return `<div class="ta-try-rows">${chips(SUBJECTS.map(([name], i) => [i, name]), "subject", ui.trySubject)}${chips(TRY_VERBS.map(item => [item, item]), "verb", verb)}${chips([["+", "Khẳng định"], ["−", "Phủ định"], ["?", "Câu hỏi"]], "sign", sign)}</div>
      <div class="ta-try-out">${sayButton(text)}<div><p lang="en">${pieces.map(piece => Array.isArray(piece) ? `<mark>${esc(piece[0])}</mark>` : esc(piece)).join(" ")} ${esc(TRY_REST[verb])}${end}</p><small>${esc(verb)} ${esc(TRY_REST[verb])}: ${esc(REST_VI[verb])}</small></div></div>`;
  }
  const redrawTry = () => { document.getElementById("taTry").innerHTML = tryHtml(); };
  function tenseHtml(tense) {
    const { list } = T.tenses, at = list.indexOf(tense), unit = tense.unit && unitOf(tense.unit);
    const step = (other, label) => other ? `<button type="button" class="outline-button" data-action="open-tense" data-tense="${other.id}">${label}</button>` : "<span></span>";
    return `<section class="ta-view t-${tense.time}"><div class="view-back"><button type="button" class="back-button" data-action="open-tenses">← Tất cả các thì</button><span>${TIMES.find(([id]) => id === tense.time)[1]}</span></div>
      <header class="ta-head is-plain"><div><p class="eyebrow" lang="en">${esc(tense.en)}</p><h1>${esc(tense.name)}</h1><p class="ta-head-vi">${rich(tense.plain)}</p>${lineHtml(tense.line, tense.name)}</div></header>
      <p class="ta-memo"><b>Tự hỏi:</b> ${rich(tense.ask)}</p>
      <section class="ta-block"><h2>Công thức</h2><div class="ta-forms">${tense.forms.map(([sign, form, eg]) => `<div class="ta-form"><span>${{ "+": "Khẳng định", "−": "Phủ định", "?": "Câu hỏi" }[sign] || esc(sign)}</span><b>${rich(form)}</b><p lang="en">${rich(eg)} ${sayButton(eg)}</p></div>`).join("")}</div>${tense.be ? `<p class="ta-note">${rich(tense.be)}</p>` : ""}</section>
      <section class="ta-block"><h2>Chia thử</h2><p>Đổi chủ ngữ, động từ, loại câu rồi xem phần tô màu thay đổi ra sao.</p><div id="taTry" aria-live="polite">${tryHtml()}</div></section>
      <section class="ta-block"><h2>Dùng khi nào?</h2><div class="ta-examples">${tense.uses.map(([when, en, vi]) => `<div class="ta-example">${sayButton(en)}<div><small>${rich(when)}</small><p lang="en"><b>${rich(en)}</b></p><p>${rich(vi)}</p></div></div>`).join("")}</div>
        <h3>Dấu hiệu hay gặp</h3><div class="ta-signals">${tense.signals.map(item => `<span lang="en">${esc(item)}</span>`).join("")}</div>
        ${tense.rules?.length ? `<h3>Cần nhớ</h3><ul class="ta-points">${tense.rules.map(rule => `<li>${rich(rule)}</li>`).join("")}</ul>` : ""}
        <h3>Lỗi hay gặp</h3><div class="ta-mistakes">${tense.mistakes.map(([bad, good, why]) => `<div class="ta-mistake"><p class="is-bad" lang="en"><span aria-label="Sai">✕</span>${rich(bad)}</p><p class="is-good" lang="en"><span aria-label="Đúng">✓</span>${rich(good)}</p><small>${rich(why)}</small></div>`).join("")}</div>
        <div class="ta-deck-actions is-left"><button type="button" class="primary-button" data-action="start-tense" data-tense="${tense.id}">Luyện ${tense.questions.length} câu</button>${unit ? `<button type="button" class="outline-button" data-action="open-lesson" data-unit="${unit.id}">Bài học Unit ${unitNo(unit)}</button>` : ""}</div></section>
      <nav class="ta-next" aria-label="Chuyển thì">${step(list[at - 1], `← ${esc(list[at - 1]?.name)}`)}${step(list[at + 1], `${esc(list[at + 1]?.name)} →`)}</nav></section>`;
  }
  // Câu luyện các thì. Câu nào nằm trong một Unit thì giữ mã của Unit đó để sổ câu sai ghi được.
  function tenseItems(id, bank) {
    const own = T.tenses.list.filter(tense => !tense.core).flatMap(tense => tense.questions).concat(T.tenses.mixed)
      .map((question, i) => ({ ...question, id: `tense-${i}`, unitTitle: "Các thì", subjectId: "english", subjectTitle: "Tiếng Anh" }));
    const all = [...bank.filter(question => question.tense), ...own];
    if (id !== "mix") return easyFirst(all.filter(question => question.tense === id));
    return easyFirst([...own.filter(question => question.tense === "mix"), ...shuffle(all.filter(question => question.tense !== "mix")).slice(0, 20)].slice(0, 20));
  }

  /* ---------- Bảng động từ bất quy tắc ---------- */
  const same = (a, b) => a.join() === b.join();
  const patternOf = ({ base, past, done }) => { const first = [base]; return same(first, past) && same(past, done) ? "aaa" : same(past, done) ? "abb" : same(first, done) ? "aba" : "abc"; };
  IRREGULAR.forEach(verb => { verb.pattern = patternOf(verb); });
  const VERB_SETS = [["common", "Hay gặp nhất"], ["all", "Tất cả"], ["aaa", "Ba dạng giống nhau"], ["abb", "V2 giống V3"], ["aba", "V1 giống V3"], ["abc", "Ba dạng khác nhau"]];
  const SET_NOTE = { common: "Học nhóm này trước: gặp nhiều nhất trong sách lớp 6 và lớp 7.", all: "Cả bảng, xếp theo chữ cái.", aaa: "Dễ nhất: cut, cut, cut.", abb: "Chỉ cần nhớ một dạng mới: buy, bought, bought.", aba: "Quá khứ đổi, phân từ hai quay về như cũ: come, came, come.", abc: "Phải nhớ đủ ba dạng. Hay có âm i, a, u: sing, sang, sung." };
  const verbList = set => IRREGULAR.filter(verb => set === "all" || (set === "common" ? verb.common : verb.pattern === set));
  function verbRowsHtml() {
    const query = plain(ui.verbQuery.trim().toLowerCase());
    const list = query ? IRREGULAR.filter(verb => [verb.base, ...verb.past, ...verb.done].some(form => form.startsWith(query)) || plain(verb.mean).includes(query)) : verbList(ui.verbSet);
    if (!list.length) return `<div class="ta-done"><h3>Không có trong bảng</h3><p>Có thể đây là động từ có quy tắc: chỉ cần thêm -ed.</p></div>`;
    const cell = (forms, sound) => `<span class="ta-vf" ${ui.verbHide ? 'data-ui="ta-form-peek"' : ""}><b lang="en">${forms.map(esc).join(" / ")}</b>${ipa(`/${sound}/`)}</span>`;
    return `<p class="ta-count">${query ? "" : `${SET_NOTE[ui.verbSet]} `}${list.length} động từ.</p><div class="ta-verbs ${ui.verbHide ? "is-hidden" : ""}"><div class="ta-verb is-head"><span>V1, nguyên mẫu</span><span>V2, quá khứ</span><span>V3, phân từ hai</span><span></span></div>${list.map(verb => `<div class="ta-verb"><span class="ta-vb"><b lang="en">${esc(verb.base)}</b>${ipa(`/${verb.ipa[0]}/`)}<small>${esc(verb.mean)}</small></span>${cell(verb.past, verb.ipa[1])}${cell(verb.done, verb.ipa[2])}${sayButton([verb.base, verb.past[0], verb.done[0]].join(", "))}</div>`).join("")}</div>`;
  }
  const redrawVerbs = () => { document.getElementById("taVerbs").innerHTML = verbRowsHtml(); };
  function verbsHtml() {
    return `<section class="ta-view"><div class="view-back"><button type="button" class="back-button" data-action="home">← Quay lại hành trình</button><span>Tiếng Anh 7</span></div>
      <header class="ta-head is-plain"><div><h1>Động từ bất quy tắc</h1><p>${IRREGULAR.length} động từ không thêm -ed ở quá khứ. V2 dùng cho quá khứ đơn, V3 dùng cho các thì hoàn thành và câu bị động.</p></div></header>
      <label class="ta-search">${ICON.find}<input id="taVerbSearch" type="search" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Ví dụ: went, buy, viết" value="${esc(ui.verbQuery)}" aria-label="Tìm động từ"></label>
      <div class="ta-letters" role="group" aria-label="Nhóm động từ">${VERB_SETS.map(([id, name]) => `<button type="button" aria-pressed="${ui.verbSet === id}" data-ui="ta-verb-set" data-set="${id}">${name} (${verbList(id).length})</button>`).join("")}</div>
      <div class="ta-deck-actions is-left"><button type="button" class="primary-button" data-action="start-verbs" data-set="common">Luyện 15 câu hay gặp</button><button type="button" class="outline-button" data-action="start-verbs" data-set="all">Luyện cả bảng</button><button type="button" class="outline-button" data-ui="ta-verb-hide" aria-pressed="${ui.verbHide}">${ui.verbHide ? "Hiện lại các dạng" : "Che để tự nhớ"}</button></div>
      <div id="taVerbs">${verbRowsHtml()}</div></section>`;
  }
  // Mỗi lượt tự sinh 15 câu: chọn V2, V3, gõ V2, V3 và ghép cặp.
  function verbItems(set) {
    const verbs = shuffle(verbList(set).filter(verb => verb.base !== "be" && verb.pattern !== "aaa")), out = [];
    const about = verb => `${verb.base}, ${verb.past.join(" / ")}, ${verb.done.join(" / ")}: ${verb.mean}.`;
    const hint = { abb: "V2 và V3 của động từ này giống nhau.", aba: "V3 quay về giống V1.", abc: "Ba dạng của động từ này khác nhau." };
    const push = (verb, question) => out.push({ level: "Thông hiểu", hint: hint[verb.pattern], explanation: about(verb), ...question });
    verbs.slice(0, 4).forEach((verb, i) => {
      const past = i % 2 === 0, good = (past ? verb.past : verb.done)[0];
      const wrong = [...new Set([addEd(verb.base), (past ? verb.done : verb.past)[0], verb.base, addIng(verb.base), addS(verb.base)])].filter(item => !verb.past.concat(verb.done).includes(item) || item !== good && !(past ? verb.past : verb.done).includes(item)).slice(0, 3);
      push(verb, { type: "choice", level: "Nhận biết", prompt: `${past ? "Quá khứ (V2)" : "Phân từ hai (V3)"} của <b>${verb.base}</b> là từ nào?`, options: [good, ...wrong], answer: 0 });
    });
    verbs.slice(4, 13).forEach((verb, i) => { const past = i % 3 !== 2; push(verb, { type: "text", prompt: `Gõ ${past ? "quá khứ (V2)" : "phân từ hai (V3)"} của <b>${verb.base}</b> (${verb.mean}).`, answer: past ? verb.past : verb.done }); });
    [verbs.slice(13, 17), verbs.slice(17, 21)].filter(group => group.length === 4).forEach(group => out.push({ type: "order", level: "Nhận biết", prompt: "Ghép động từ với dạng quá khứ (V2).", hint: "Đọc to từng cặp lên để nhớ.", explanation: group.map(verb => `${verb.base}: ${verb.past[0]}`).join("; ") + ".", left: group.map(verb => verb.base), options: group.map(verb => verb.past[0]), answer: [group.map(verb => verb.past[0]).join(" ")] }));
    return easyFirst(out.map((question, i) => ({ ...question, id: `verb-${i}`, unitTitle: "Động từ bất quy tắc", subjectId: "english", subjectTitle: "Tiếng Anh" })));
  }

  /* ---------- Ô tra nhanh khi đang đọc ---------- */
  function closePop() { document.querySelector(".ta-pop")?.remove(); document.querySelectorAll(".ta-w.is-on").forEach(item => item.classList.remove("is-on")); }
  function openPop(word) {
    closePop();
    const found = lookup(word), wait = !found && !KHO.ready && khoState !== "fail", box = document.createElement("div");
    box.className = "ta-pop"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", `Nghĩa của ${word}`);
    const extra = found?.also ? entryHtml(found.also.list, alsoNote(found), true) : "";
    box.innerHTML = `<button type="button" class="ta-pop-close" data-ui="ta-pop-close" aria-label="Đóng">×</button>${found ? entryHtml(found.list, noteOf(found), true) + extra : `<article class="ta-entry"><div class="ta-entry-top"><h3 lang="en">${esc(word)}</h3><span class="ta-tools">${sayButton(word)}</span></div><p>${/^\p{Lu}/u.test(word) ? "Đây là tên riêng." : wait ? "Đang tìm trong kho từ lớn…" : "Từ này chưa có trong từ điển."}</p></article>`}`;
    document.body.append(box);
    if (wait) openKho(() => { if (box.isConnected) openPop(word); });
  }

  /* ---------- Gắn vào trang ---------- */
  let view = null, page = "";
  function draw() {
    if (page === "unit") view.innerHTML = unitHtml(unitOf(ctx.unitId));
    else if (page === "stories") view.innerHTML = storiesHtml();
    else if (page === "story") view.innerHTML = storyHtml(T.stories.find(item => item.id === ui.storyId));
    else if (page === "tenses") view.innerHTML = tensesHtml();
    else if (page === "tense") view.innerHTML = tenseHtml(T.tenses.list.find(item => item.id === ui.tenseId));
    else if (page === "verbs") view.innerHTML = verbsHtml();
    else if (page === "dich") view.innerHTML = dichHtml();
    else view.innerHTML = dictHtml();
  }
  function mount(appView, kind, context) {
    leave();
    view = appView; page = kind; ctx = context;
    if (kind === "unit" && ui.unitId !== ctx.unitId) { ui.unitId = ctx.unitId; ui.tab = "vocab"; ui.mode = "list"; ui.hide = false; }
    if (kind === "unit" && ctx.tab) ui.tab = ctx.tab;
    if (kind === "unit" && ui.mode !== "list") { newCards(unitOf(ctx.unitId).vocab.map(item => item.word)); newPairs(unitOf(ctx.unitId)); }
    if (kind === "story") openStory(ctx.storyId);
    if (kind === "tense") ui.tenseId = ctx.tenseId;
    if (kind === "verbs") ui.verbQuery = "";
    if (kind === "dich") { if (ctx.dichUnit) work.unit = ctx.dichUnit; dichReset(); }
    if (kind === "dict") { ui.cards = null; ui.theme = ""; ui.query = ctx.query || ""; }
    draw();
    if (kind === "dict") { if (ui.query) fillExamples(); openKho(() => { if (page !== "dict" || !document.getElementById("taResults")) return; showKhoNote(); if (ui.query || ui.dictTab === "mine" && !ui.cards) redrawResults(); }); }
  }
  function openStory(id) {
    ui.storyId = id; ui.answers = {};
    ui.order = T.stories.find(item => item.id === id).questions.map(([, good, bad]) => shuffle([good, ...bad]));
  }
  function leave() { stop(); closePop(); }
  const redrawBody = () => { document.getElementById("taBody").innerHTML = bodyHtml(unitOf(ctx.unitId)); };
  const redrawResults = () => { const box = document.getElementById("taResults"); if (!box) return; box.innerHTML = resultsHtml(); if (ui.query) fillExamples(); };
  const redrawCards = () => page === "dict" ? redrawResults() : redrawBody();
  const refocus = selector => view.querySelector(selector)?.focus({ preventScroll: true });

  function setRead(mode) {
    ui.read = mode;
    view.querySelector(".ta-reader").className = `ta-reader is-${mode}`;
    view.querySelectorAll('[data-ui="ta-read"]').forEach(item => item.setAttribute("aria-pressed", String(item.dataset.read === mode)));
  }
  function readAll(button) {
    const label = button.querySelector("span");
    if (button.dataset.on) { stop(); delete button.dataset.on; label.textContent = "Nghe cả truyện"; return; }
    stop();
    const turn = reading, lines = [...view.querySelectorAll(".ta-s")];
    const finish = () => { delete button.dataset.on; if (label.isConnected) label.textContent = "Nghe cả truyện"; };
    const go = i => {
      if (turn !== reading) return;
      lines.forEach((line, n) => line.classList.toggle("is-reading", n === i));
      if (i >= lines.length) { finish(); return; }
      const rect = lines[i].getBoundingClientRect();
      if (rect.top < 120 || rect.bottom > innerHeight - 110) lines[i].scrollIntoView({ block: "center", behavior: "smooth" });
      speak(lines[i].textContent, false, () => go(i + 1));
    };
    if (noVoice()) { speak(""); return; }
    if (ui.read === "vi") setRead("both");
    button.dataset.on = "1"; label.textContent = "Dừng đọc";
    go(0);
  }

  document.addEventListener("click", event => {
    const button = event.target.closest('[data-ui^="ta-"]');
    if (!button) { if (!event.target.closest(".ta-pop")) closePop(); return; }
    const kind = button.dataset.ui, data = button.dataset;
    if (kind === "ta-say") {
      stop();
      const all = document.querySelector('[data-ui="ta-read-all"][data-on]');
      if (all) { delete all.dataset.on; all.querySelector("span").textContent = "Nghe cả truyện"; }
      speak(data.say, Boolean(data.slow));
    }
    else if (kind === "ta-star") {
      const word = data.word, on = !isSaved(word);
      memory.saved = on ? [word, ...memory.saved] : memory.saved.filter(item => item !== word);
      save();
      document.querySelectorAll('[data-ui="ta-star"]').forEach(item => { if (item.dataset.word === word) { item.classList.toggle("is-on", on); item.setAttribute("aria-pressed", String(on)); } });
      toast(on ? `Đã lưu “${word}” vào sổ từ.` : `Đã bỏ “${word}” khỏi sổ từ.`);
      const mine = document.querySelector('[data-ui="ta-dict-tab"][data-tab="mine"]');
      if (mine) mine.textContent = `Sổ từ của em (${memory.saved.length})`;
    }
    else if (kind === "ta-word") { openPop(button.textContent); button.classList.add("is-on"); }
    else if (kind.startsWith("ta-dich-")) dichClick(kind, data);
    else if (kind === "ta-pop-close") closePop();
    else if (kind === "ta-tab") {
      stop(); ui.tab = data.tab;
      view.querySelectorAll('[data-ui="ta-tab"]').forEach(item => item.setAttribute("aria-selected", String(item === button)));
      redrawBody();
    }
    else if (kind === "ta-mode") { ui.mode = data.mode; const unit = unitOf(ctx.unitId); if (ui.mode === "cards") newCards(unit.vocab.map(item => item.word)); if (ui.mode === "pairs") newPairs(unit); redrawBody(); refocus(`[data-mode="${ui.mode}"]`); }
    else if (kind === "ta-hide") { ui.hide = !ui.hide; redrawBody(); refocus('[data-ui="ta-hide"]'); }
    else if (kind === "ta-peek") button.classList.toggle("is-shown");
    else if (kind === "ta-card-open") { ui.cards.open = true; redrawCards(); refocus('[data-ok="1"]'); }
    else if (kind === "ta-card") { const word = ui.cards.queue.shift(); if (data.ok === "0") ui.cards.queue.push(word); ui.cards.open = false; redrawCards(); refocus('[data-ui="ta-card-open"], [data-ui="ta-cards-again"]'); }
    else if (kind === "ta-cards-again") { newCards(ui.cards.words); redrawCards(); }
    else if (kind === "ta-pairs-new") { newPairs(unitOf(ctx.unitId)); redrawBody(); }
    else if (kind === "ta-pair") {
      const game = ui.pairs, pick = { side: data.side, id: data.id };
      game.wrong = null;
      if (!game.pick || game.pick.side === pick.side) game.pick = pick;
      else {
        game.tries += 1;
        if (game.pick.id === pick.id) { game.done.push(pick.id); ctx.tone(game.done.length === game.en.length ? "complete" : "pop"); }
        else game.wrong = { [game.pick.side]: game.pick.id, [pick.side]: pick.id };
        game.pick = null;
      }
      if (pick.side === "en") speak(pick.id);
      redrawBody();
      refocus(`.ta-tile[data-side="${pick.side}"][data-id="${CSS.escape(pick.id)}"]`);
    }
    else if (kind === "ta-read") setRead(data.read);
    else if (kind === "ta-read-all") readAll(button);
    else if (kind === "ta-answer") {
      const story = T.stories.find(item => item.id === ui.storyId), i = Number(data.i);
      ui.answers[i] = data.value;
      ctx.tone(data.value === story.questions[i][1]);
      if (Object.keys(ui.answers).length === story.questions.length) {
        const right = story.questions.filter((item, n) => ui.answers[n] === item[1]).length;
        memory.stories[story.id] = Math.max(memory.stories[story.id] || 0, Math.round(right / story.questions.length * 100)); save();
      }
      redrawQuiz();
    }
    else if (kind === "ta-story-again") { openStory(ui.storyId); redrawQuiz(); document.getElementById("taQuiz").scrollIntoView({ block: "start" }); }
    else if (kind === "ta-look") { ui.query = data.word; document.getElementById("taSearch").value = data.word; redrawResults(); window.scrollTo(0, 0); }
    else if (kind === "ta-theme") { ui.theme = data.theme; ui.cards = null; redrawResults(); window.scrollTo(0, 0); }
    else if (kind === "ta-theme-cards") { newCards(T.themes.flatMap(([, list]) => list).find(([id]) => id === ui.theme)[3].split(", ")); redrawResults(); }
    else if (kind === "ta-dict-tab") { ui.dictTab = data.tab; ui.theme = ""; ui.cards = null; redrawResults(); refocus(`[data-tab="${data.tab}"]`); }
    else if (kind === "ta-dict-unit") { ui.dictKey = data.unit; redrawResults(); refocus(`[data-ui="ta-dict-unit"][data-unit="${data.unit}"]`); }
    else if (kind === "ta-letter") { ui.letter = data.letter; redrawResults(); refocus(`[data-letter="${data.letter}"]`); }
    else if (kind === "ta-mine-cards") { newCards(memory.saved.filter(word => pick(key(word)))); redrawResults(); }
    else if (kind === "ta-mine-list") { ui.cards = null; redrawResults(); }
    else if (kind === "ta-try") { if (data.verb) ui.tryVerb = data.verb; if (data.subject) ui.trySubject = Number(data.subject); if (data.sign) ui.trySign = data.sign; redrawTry(); }
    else if (kind === "ta-verb-set") { ui.verbSet = data.set; redrawVerbs(); view.querySelectorAll('[data-ui="ta-verb-set"]').forEach(item => item.setAttribute("aria-pressed", String(item === button))); }
    else if (kind === "ta-verb-hide") { ui.verbHide = !ui.verbHide; button.setAttribute("aria-pressed", String(ui.verbHide)); button.textContent = ui.verbHide ? "Hiện lại các dạng" : "Che để tự nhớ"; redrawVerbs(); }
    else if (kind === "ta-form-peek") button.classList.add("is-shown");
  });
  function redrawQuiz() {
    const fresh = document.createElement("div");
    fresh.innerHTML = storyHtml(T.stories.find(item => item.id === ui.storyId));
    document.getElementById("taQuiz").replaceWith(fresh.querySelector("#taQuiz"));
  }
  let typing = 0;
  document.addEventListener("input", event => { if (event.target.id === "taSearch") { ui.query = event.target.value; clearTimeout(typing); typing = setTimeout(redrawResults, KHO.ready ? 120 : 0); } else if (event.target.id === "taVerbSearch") { ui.verbQuery = event.target.value; redrawVerbs(); } });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePop();
    // Câu đơn: Enter là kiểm tra. Đoạn văn thì Enter vẫn xuống dòng.
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing && event.target.id === "taDichText" && work.way !== "doan") { event.preventDefault(); view.querySelector('[data-ui="ta-dich-check"]')?.click(); }
  });
  document.addEventListener("change", event => {
    const { ui: kind, i } = event.target.dataset || {};
    if (kind === "ta-voice") { memory.voice = event.target.value; save(); stop(); document.getElementById("taVoice").innerHTML = voiceHtml(); speak("Hello! Let’s learn English together."); }
    else if (kind === "ta-dich-unit") { stop(); work.unit = event.target.value; dichReset(); redrawDich('[data-ui="ta-dich-unit"]'); }
    else if (kind === "ta-dich-tick") {
      work.ticks[event.target.checked ? "add" : "delete"](Number(i));
      memory.dich[paraKey()] = Math.max(memory.dich[paraKey()] || 0, work.ticks.size);
      save();
      document.getElementById("taTicks").textContent = tickText(T.dich.passages[work.unit][2].length);
    }
  });

  window.NemTiengAnh = { mount, leave, stop, allowTags, question: q, pickExam, easyFirst, lookup, search, levels: LEVELS.map(([name]) => name), storyCount: T.stories.length, dichCount: Object.values(T.dich.byUnit).flat().length, dichTest: { gradeEnglish, gradeViet, englishVoice, voiceSex }, wordCount: Math.round(KHO.count / 1000) * 1000 || index.size, openKho: () => KHO.load(), verbCount: IRREGULAR.length, tenseItems, verbItems, conjugate };
})();
