/* Ba trò chơi nhỏ của mục Mẹo và đố vui: Thật hay bịa (ba môn), Thám tử bắt lỗi và Xếp chữ bí mật (Tiếng Anh).
   app.js chỉ gọi window.NemTroChoi.list và window.NemTroChoi.render(id); mô-đun tự bắt sự kiện và tự vẽ lại khung của mình. */
(() => {
  "use strict";
  const ROUND = 10;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const rich = value => esc(value).replace(/&lt;(\/?)b&gt;/g, "<$1b>");
  const shuffle = items => { const a = [...items]; for (let i = a.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SUBJECT = { math: "Toán 7", science: "KHTN 7", english: "Tiếng Anh 7" };

  /* ---------- Dữ liệu: Thật hay bịa? [môn, câu, đúng hay sai, giải thích] ---------- */
  const FACTS = [
    ["math", "Số 0 là số hữu tỉ.", true, "0 viết được thành phân số, ví dụ 0 = 0 : 1, nên 0 là số hữu tỉ."],
    ["math", "Mọi số vô tỉ đều là số âm.", false, "Số vô tỉ có cả âm lẫn dương. √2 là số vô tỉ dương, còn −√2 là số vô tỉ âm."],
    ["math", "Có những tam giác có hai góc tù.", false, "Hai góc tù đã có tổng lớn hơn 180°, trong khi cả ba góc của tam giác chỉ có tổng 180°."],
    ["math", "Một số bình phương lên có thể nhỏ hơn chính nó.", true, "Ví dụ 0,5² = 0,25 < 0,5. Mọi số nằm giữa 0 và 1 đều như vậy."],
    ["math", "Tăng giá 10% rồi giảm giá 10% thì giá trở về như cũ.", false, "100 000 đồng tăng 10% thành 110 000 đồng, giảm 10% của 110 000 đồng còn 99 000 đồng."],
    ["math", "Hai góc đối đỉnh luôn bằng nhau.", true, "Cả hai góc đều kề bù với cùng một góc, nên số đo của chúng bằng nhau."],
    ["math", "Hai góc bằng nhau thì luôn đối đỉnh.", false, "Hai góc đáy của tam giác cân bằng nhau nhưng không hề đối đỉnh."],
    ["math", "Lăng trụ đứng tam giác có 6 đỉnh, 9 cạnh và 5 mặt.", true, "Hai đáy có 3 + 3 = 6 đỉnh. Có 3 + 3 cạnh đáy và 3 cạnh bên là 9 cạnh. Có 2 đáy và 3 mặt bên là 5 mặt."],
    ["math", "Gấp đôi cạnh của hình lập phương thì thể tích cũng gấp đôi.", false, "Thể tích gấp 2³ = 8 lần. Cạnh 1 cm có thể tích 1 cm³, cạnh 2 cm có thể tích 8 cm³."],
    ["math", "Biến cố không thể có xác suất bằng 0.", true, "Ví dụ gieo một con xúc xắc thường ra 7 chấm: không bao giờ xảy ra nên xác suất là 0."],
    ["math", "Trong tam giác vuông, cạnh huyền là cạnh dài nhất.", true, "Cạnh huyền đối diện góc vuông, là góc lớn nhất, mà đối diện góc lớn hơn là cạnh lớn hơn."],
    ["math", "Đa thức x² + 1 có nghiệm là x = −1.", false, "Thay x = −1 được (−1)² + 1 = 2, khác 0. Vì x² ≥ 0 nên x² + 1 luôn dương, đa thức không có nghiệm."],
    ["math", "Trọng tâm chia mỗi đường trung tuyến theo tỉ số 2 : 1 tính từ đỉnh.", true, "Khoảng cách từ đỉnh đến trọng tâm bằng hai phần ba đường trung tuyến, phần còn lại là một phần ba."],
    ["math", "0,999... (vô hạn chữ số 9) nhỏ hơn 1 một chút.", false, "Nó bằng đúng 1. Vì 1 : 3 = 0,333..., nhân cả hai vế với 3 được 1 = 0,999..."],
    ["science", "Sét đánh không bao giờ trúng hai lần vào cùng một chỗ.", false, "Tòa nhà cao như Empire State ở New York bị sét đánh khoảng 25 lần mỗi năm."],
    ["science", "Phần lớn khối lượng của nguyên tử nằm ở hạt nhân.", true, "Proton và neutron nặng hơn electron gần 2 000 lần, nên khối lượng electron coi như không đáng kể."],
    ["science", "Con người có thể nghe thấy siêu âm nếu tập trung.", false, "Siêu âm có tần số trên 20 000 Hz, vượt giới hạn nghe của tai người. Dơi và cá heo thì nghe được."],
    ["science", "Cây xanh hô hấp cả ban ngày lẫn ban đêm.", true, "Tế bào sống luôn cần năng lượng nên hô hấp liên tục. Chỉ quang hợp mới cần ánh sáng."],
    ["science", "Trên Mặt Trăng, hai người đứng cạnh nhau có thể nói chuyện trực tiếp nếu hét thật to.", false, "Mặt Trăng gần như không có khí quyển nên âm không truyền được. Phi hành gia phải dùng sóng vô tuyến."],
    ["science", "Âm truyền trong nước nhanh hơn trong không khí.", true, "Trong nước khoảng 1 500 m/s, trong không khí chỉ khoảng 340 m/s."],
    ["science", "Bẻ đôi một nam châm sẽ được một nửa chỉ có cực Bắc và một nửa chỉ có cực Nam.", false, "Mỗi nửa lại thành một nam châm mới có đủ hai cực."],
    ["science", "Mặt giấy trắng cũng phản xạ ánh sáng, dù không soi gương được.", true, "Bề mặt giấy gồ ghề nên phản xạ khuếch tán: tia sáng hắt đi mọi hướng, vì vậy không tạo ảnh như gương."],
    ["science", "Khí oxygen O₂ là một hợp chất vì phân tử có hai nguyên tử.", false, "Hai nguyên tử đó cùng một nguyên tố nên O₂ là đơn chất. Hợp chất phải có từ hai nguyên tố trở lên."],
    ["science", "Lá cây có màu xanh vì diệp lục hấp thụ mạnh nhất ánh sáng xanh lục.", false, "Ngược lại: diệp lục hấp thụ mạnh ánh sáng đỏ và xanh tím, còn ánh sáng xanh lục bị phản xạ nhiều nên mắt ta thấy lá xanh."],
    ["science", "Cây xương rồng có gai vì lá của nó đã biến đổi thành gai.", true, "Lá biến thành gai giúp giảm thoát hơi nước. Thân cây màu xanh nhận việc quang hợp và dự trữ nước."],
    ["science", "Máu người chưa có oxygen có màu xanh dương.", false, "Máu người luôn đỏ: đỏ tươi khi giàu oxygen, đỏ sẫm khi nghèo oxygen. Mạch máu trông xanh là do cách ánh sáng đi qua da."],
    ["science", "Ếch con vừa nở ra từ trứng đã có đủ bốn chân.", false, "Trứng ếch nở thành nòng nọc có đuôi, sau đó mới mọc chân và rụng đuôi để thành ếch."],
    ["science", "Đi 100 m trong 10 giây là nhanh hơn 30 km/h.", true, "100 m trong 10 giây là 10 m/s, tức 10 × 3,6 = 36 km/h."],
    ["english", "Câu “The quick brown fox jumps over the lazy dog” chứa đủ 26 chữ cái.", true, "Câu có đủ mọi chữ cái như vậy gọi là <b>pangram</b>, hay dùng để thử phông chữ và bàn phím."],
    ["english", "“Actually” nghĩa là “hiện tại, lúc này”.", false, "<b>Actually</b> nghĩa là “thật ra”. “Hiện tại” là <b>currently</b> hoặc <b>at present</b>."],
    ["english", "Chữ k trong “knife” và “know” là chữ câm.", true, "Cụm <b>kn-</b> ở đầu từ chỉ đọc /n/: knife, knee, know, knock."],
    ["english", "“Hard” thêm -ly thành “hardly”, nghĩa là “một cách chăm chỉ”.", false, "<b>Hardly</b> nghĩa là “hầu như không”. Chăm chỉ vẫn nói <b>work hard</b>."],
    ["english", "Có thể nói “a sheep” và “two sheep” mà không thêm s.", true, "<b>Sheep</b> có dạng số ít và số nhiều giống nhau. <b>Deer</b> cũng vậy."],
    ["english", "“Library” là hiệu sách.", false, "<b>Library</b> là thư viện, nơi mượn sách. Hiệu sách là <b>bookshop</b> hoặc <b>bookstore</b>."],
    ["english", "Mọi tính từ đều thêm -ly để thành trạng từ.", false, "<b>Good</b> thành <b>well</b>, còn <b>fast</b> và <b>hard</b> giữ nguyên: run fast, work hard."],
    ["english", "“News” kết thúc bằng s nhưng đi với động từ số ít.", true, "Ta nói: The news <b>is</b> good. <b>News</b> là danh từ không đếm được."],
    ["english", "Trong tiếng Anh, đại từ “I” (tôi) luôn viết hoa, dù đứng giữa câu.", true, "Ví dụ: My sister and <b>I</b> like reading. Còn me, my thì không viết hoa giữa câu."],
    ["english", "“He is interested on music” là câu đúng.", false, "Phải là <b>interested in</b>: He is interested in music."],
    ["english", "“Chocolate” thường chỉ đọc hai âm tiết hoặc ba âm tiết, không đọc “sô-cô-la-te”.", true, "Từ này đọc /ˈtʃɒklət/, nhấn âm đầu, chữ e cuối là chữ câm."],
    ["english", "“Sympathetic” nghĩa là “dễ thương, có thiện cảm”.", false, "<b>Sympathetic</b> nghĩa là “biết thông cảm”. Người dễ mến là <b>nice</b> hoặc <b>friendly</b>."],
    ["english", "“Phone”, “photo” và “elephant” đều có âm /f/.", true, "Cụm <b>ph</b> trong các từ này đọc là /f/."],
    ["english", "Nước Úc là nơi duy nhất mà người dân nói tiếng Anh như ngôn ngữ chính.", false, "Còn có Anh, Mỹ, Canada, New Zealand, Ireland và nhiều nơi khác."]
  ];

  /* ---------- Dữ liệu: Thám tử bắt lỗi. Từ sai nằm trong ngoặc nhọn. ---------- */
  const ERRORS = [
    ["My father {go} jogging every morning.", "goes", "Chủ ngữ my father là số ít nên động từ hiện tại đơn thêm -es."],
    ["We {watches} cartoons on Sundays.", "watch", "Chủ ngữ we là số nhiều nên động từ giữ dạng gốc."],
    ["Mai enjoys {read} comics at weekends.", "reading", "Sau enjoy dùng động từ thêm -ing."],
    ["She {don’t} eat much fast food.", "doesn’t", "Với he, she, it thì phủ định là doesn’t."],
    ["Last Sunday we {clean} the beach.", "cleaned", "Last Sunday là quá khứ, động từ có quy tắc thêm -ed."],
    ["They {buyed} some old books yesterday.", "bought", "Buy là động từ bất quy tắc, quá khứ là bought."],
    ["Did you {saw} the parade last night?", "see", "Đã có did thì động từ chính về dạng gốc."],
    ["There isn’t {some} milk in the fridge.", "any", "Câu phủ định dùng any."],
    ["How {many} sugar do you need?", "much", "Sugar không đếm được nên hỏi bằng how much."],
    ["I have {a} orange in my lunch box.", "an", "Orange bắt đầu bằng nguyên âm nên dùng an."],
    ["My school is different {with} yours.", "from", "Cụm đúng là different from."],
    ["This picture is the same {like} that one.", "as", "Cụm đúng là the same as."],
    ["Our lesson starts {in} 7 o’clock.", "at", "Trước giờ dùng at."],
    ["My birthday is {at} 12th May.", "on", "Trước ngày cụ thể dùng on."],
    ["{Although} it was cold, but we went swimming.", "bỏ Although, hoặc bỏ but", "Tiếng Anh không dùng although và but trong cùng một câu. Bấm vào từ nào trong hai từ cũng được tính đúng.", "but"],
    ["The film was {bored}, so I fell asleep.", "boring", "Bộ phim gây chán nên dùng boring. Người cảm thấy chán mới dùng bored."],
    ["He {can’t} to swim very well.", "bỏ to", "Sau can và can’t là động từ gốc, không có to.", "to", "only"],
    ["People will {travelling} by flying car in the future.", "travel", "Sau will là động từ gốc."],
    ["Look! Those children {is} dancing.", "are", "Children là số nhiều của child nên đi với are."],
    ["Two {womans} are waiting at the bus stop.", "women", "Số nhiều của woman là women."],
    ["You should {to} wear a helmet.", "bỏ to", "Sau should là động từ gốc, không có to."],
    ["Solar energy is cheaper {then} coal here.", "than", "So sánh hơn dùng than. Then nghĩa là “sau đó”."],
    ["We are learning about {informations} technology.", "information", "Information không đếm được, không thêm -s."],
    ["Canada has two official {language}.", "languages", "Sau two, danh từ đếm được phải ở số nhiều."],
    ["She sings very {beautiful}.", "beautifully", "Bổ nghĩa cho động từ sings phải dùng trạng từ."],
    ["Nam is {listening} music in his room.", "listening to music", "Listen cần có to trước thứ được nghe. Bấm vào listening hay music đều được tính đúng.", "music"]
  ].map(([text, fix, why, also, only]) => {
    const words = text.split(" ");
    let wrong = words.map((word, i) => word.includes("{") ? i : -1).filter(i => i >= 0);
    if (also) wrong = [...(only ? [] : wrong), words.indexOf(also)];
    return { words: words.map(word => word.replace(/[{}]/g, "")), wrong, fix, why };
  });

  /* ---------- Trạng thái ---------- */
  const game = {};
  const make = {
    "that-hay-bia": () => {
      const bySubject = key => shuffle(FACTS.filter(fact => fact[0] === key));
      const lanes = shuffle(Object.keys(SUBJECT)).map(bySubject);
      const items = [];
      for (let i = 0; items.length < ROUND; i += 1) items.push(lanes[i % 3][Math.floor(i / 3)]);
      return { items, index: 0, score: 0, picked: null };
    },
    "bat-loi": () => ({ items: shuffle(ERRORS).slice(0, ROUND), index: 0, score: 0, picked: null }),
    "xep-chu": () => ({ items: shuffle(wordPool()).slice(0, ROUND).map(item => ({ ...item, letters: scramble(item.word) })), index: 0, score: 0, picked: null, used: [], hinted: false })
  };
  function wordPool() {
    const english = window.GRADE7.subjects.find(subject => subject.id === "english");
    const seen = new Set();
    return (english?.units || []).filter(unit => window.LichHoc.daHoc(unit.id)).flatMap(unit => (unit.vocab || []).map(item => ({ word: item.word, mean: item.mean, ipa: item.ipa, unit: `Unit ${unit.icon}: ${unit.title}` })))
      .filter(item => /^[a-z]{4,9}$/.test(item.word) && !seen.has(item.word) && seen.add(item.word));
  }
  function scramble(word) {
    let mixed = word;
    for (let i = 0; i < 20 && mixed === word; i += 1) mixed = shuffle(word.split("")).join("");
    return mixed.split("");
  }

  /* ---------- Vẽ ---------- */
  const TITLES = { "that-hay-bia": ["Ba môn · Đúng hay sai", "Thật hay bịa?"], "bat-loi": ["Tiếng Anh 7 · Ngữ pháp", "Thám tử bắt lỗi"], "xep-chu": ["Tiếng Anh 7 · Từ vựng", "Xếp chữ bí mật"] };
  const topbar = (id, g) => `<div class="game-topbar"><div><p class="eyebrow">${TITLES[id][0]}</p><h3>${TITLES[id][1]}</h3></div>
    <div class="game-badges"><span class="game-stat">Câu: <strong>${g.index + 1}/${g.items.length}</strong></span><span class="game-stat">Đúng: <strong>${g.score}</strong></span><button type="button" class="outline-button" data-tc="restart">Ván mới</button></div></div>`;
  const feedback = (g, ok, title, html) => `<div class="game-feedback ${ok ? "ok" : "no"}" role="status"><div><strong>${title}</strong><p>${html}</p></div>
    <button type="button" class="small-primary" data-tc="next">${g.index >= g.items.length - 1 ? "Xem kết quả →" : "Câu tiếp theo →"}</button></div>`;

  const draw = {
    "that-hay-bia": g => {
      const [subject, text, truth, why] = g.items[g.index];
      const answered = g.picked !== null;
      const button = (value, label, icon) => {
        const cls = !answered ? "" : value === truth ? " is-correct" : value === g.picked ? " is-wrong" : "";
        return `<button type="button" class="sprint-choice${cls}" ${answered ? "disabled" : ""} data-tc="fact" data-value="${value ? 1 : 0}"><span>${icon}</span><div>${label}</div></button>`;
      };
      const ok = g.picked === truth;
      return `<p class="game-guide"><span class="subj-pill ${subject}">${SUBJECT[subject]}</span></p><div class="sprint-prompt">${rich(text)}</div>
        <div class="sprint-choices">${button(true, "Thật", "✓")}${button(false, "Bịa", "✕")}</div>
        ${answered ? feedback(g, ok, `${ok ? "Chính xác!" : "Bị lừa rồi!"} Câu này là ${truth ? "THẬT" : "BỊA"}.`, rich(why)) : ""}`;
    },
    "bat-loi": g => {
      const item = g.items[g.index];
      const answered = g.picked !== null;
      const ok = item.wrong.includes(g.picked);
      return `<p class="game-guide">Mỗi câu có một chỗ sai. Bấm vào từ em nghi ngờ.</p>
        <div class="tc-words">${item.words.map((word, i) => {
          const cls = !answered ? "" : item.wrong.includes(i) ? " is-correct" : i === g.picked ? " is-wrong" : "";
          return `<button type="button" class="tc-word${cls}" ${answered ? "disabled" : ""} data-tc="word" data-value="${i}">${esc(word)}</button>`;
        }).join("")}</div>
        ${answered ? feedback(g, ok, ok ? "Bắt trúng lỗi rồi!" : "Chưa phải từ đó.", `Cách sửa: <b>${esc(item.fix)}</b>. ${esc(item.why)}`) : ""}`;
    },
    "xep-chu": g => {
      const item = g.items[g.index];
      const answered = g.picked !== null;
      const built = g.used.map(i => item.letters[i]);
      return `<p class="game-guide">Bấm từng chữ cái để ghép thành từ có nghĩa: <b>${esc(item.mean)}</b></p>
        <div class="tc-slots" aria-label="Từ đang ghép">${item.letters.map((_, i) => `<span class="tc-slot${built[i] ? " is-filled" : ""}">${esc(built[i] || "")}</span>`).join("")}</div>
        ${answered ? "" : `<div class="tc-words">${item.letters.map((letter, i) => `<button type="button" class="tc-word tc-letter" ${g.used.includes(i) ? "disabled" : ""} data-tc="letter" data-value="${i}">${esc(letter)}</button>`).join("")}</div>
        <div class="tc-tools"><button type="button" class="outline-button" data-tc="undo" ${g.used.length ? "" : "disabled"}>← Xóa một chữ</button><button type="button" class="outline-button" data-tc="hint" ${g.hinted ? "disabled" : ""}>Gợi ý chữ đầu</button><button type="button" class="outline-button" data-tc="reveal">Xem đáp án</button></div>
        ${g.hinted ? `<p class="game-guide">Chữ đầu tiên là <b>${esc(item.word[0].toUpperCase())}</b>. Từ này ở ${esc(item.unit)}.</p>` : ""}
        ${g.used.length === item.letters.length ? `<p class="game-guide" role="status">Chưa đúng thứ tự. Xóa bớt chữ rồi thử lại nhé.</p>` : ""}`}
        ${answered ? feedback(g, g.picked, g.picked ? "Ghép đúng rồi!" : "Đáp án đây, lần sau em sẽ nhớ.", `<b>${esc(item.word)}</b> ${esc(item.ipa)}: ${esc(item.mean)}. Từ này ở ${esc(item.unit)}.`) : ""}`;
    }
  };

  function body(id) {
    const g = game[id] || (game[id] = make[id]());
    if (g.index >= g.items.length) {
      const good = g.score / g.items.length;
      return `<div class="game-done-box"><p class="eyebrow">${TITLES[id][1]}</p><h3>Em đúng ${g.score}/${g.items.length} câu</h3>
        <p>${good >= .8 ? "Tuyệt vời, khó mà lừa được em!" : good >= .5 ? "Khá lắm! Chơi thêm ván nữa để gặp câu mới nhé." : "Không sao, mỗi câu sai là một điều mới học được. Thử lại nào!"}</p>
        <button type="button" class="primary-button" data-tc="restart">Chơi ván mới</button></div>`;
    }
    return topbar(id, g) + draw[id](g);
  }

  const LIST = [
    { id: "that-hay-bia", subj: "all", badge: "Ba môn", icon: "ask", title: "Thật hay bịa?", desc: "Đoán xem điều nào đúng, điều nào chỉ là lời đồn" },
    { id: "bat-loi", subj: "english", badge: "Tiếng Anh 7", icon: "find", title: "Thám tử bắt lỗi", desc: "Tìm từ sai trong câu tiếng Anh" },
    { id: "xep-chu", subj: "english", badge: "Tiếng Anh 7", icon: "letters", title: "Xếp chữ bí mật", desc: "Ghép chữ cái thành từ vựng trong 12 Unit" }
  ];
  const render = id => `<div class="mini-game-card game-stage-${LIST.find(item => item.id === id).subj}" data-tro-choi="${id}">${body(id)}</div>`;

  /* ---------- Sự kiện ---------- */
  document.addEventListener("click", event => {
    const button = event.target.closest?.("[data-tc]");
    const frame = button?.closest("[data-tro-choi]");
    if (!frame || button.disabled) return;
    const id = frame.dataset.troChoi;
    const g = game[id];
    const item = g.items[g.index];
    const value = Number(button.dataset.value);
    const sound = name => { try { window.NemTroChoi.onSound?.(name); } catch { /* Không có âm thanh vẫn chơi được. */ } };
    const settle = ok => { g.picked = id === "xep-chu" ? ok : g.picked; if (ok) g.score += 1; sound(ok ? "correct" : "wrong"); };
    const act = button.dataset.tc;
    if (act === "restart") { game[id] = make[id](); sound("pop"); }
    else if (act === "next") { g.index += 1; g.picked = null; if (id === "xep-chu") { g.used = []; g.hinted = false; } }
    else if (act === "fact") { g.picked = value === 1; settle(g.picked === item[2]); }
    else if (act === "word") { g.picked = value; settle(item.wrong.includes(value)); }
    else if (act === "letter") {
      g.used.push(value);
      if (g.used.map(i => item.letters[i]).join("") === item.word) settle(true); else sound("pop");
    }
    else if (act === "undo") g.used.pop();
    else if (act === "hint") g.hinted = true;
    else if (act === "reveal") { g.used = []; const pool = [...item.letters]; item.word.split("").forEach(letter => { const i = pool.indexOf(letter); g.used.push(i); pool[i] = ""; }); settle(false); }
    frame.innerHTML = body(id);
    // Giữ vị trí bàn phím sau khi vẽ lại.
    const same = act === "letter" || act === "word" || act === "fact" ? frame.querySelector('[data-tc="next"]') || frame.querySelector('[data-tc="letter"]:not([disabled])') : frame.querySelector("button:not([disabled])");
    same?.focus({ preventScroll: true });
  });

  window.NemTroChoi = { list: LIST, render, onSound: null, data: { FACTS, ERRORS, wordPool } };
})();
