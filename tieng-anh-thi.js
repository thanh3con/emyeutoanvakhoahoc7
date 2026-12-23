/* Các thì trong tiếng Anh: lời giải thích, công thức, dấu hiệu, lỗi hay gặp và câu luyện. Tự biên soạn.
   core: true là bốn thì học ở lớp 7 (Global Success); các thì còn lại là phần đọc thêm cho lớp trên.
   line: hình trục thời gian. dots là việc lặp lại, bar là việc kéo dài, x là một thời điểm. */
(() => {
  "use strict";
  const T = window.NEM_TIENG_ANH;
  const { C, T: TF, M, W, O, K, add } = window.NEM_TA_SOAN;
  const tenses = [];
  const D = (id, time, kind, name, en, info) => tenses.push({ id, time, kind, name, en, questions: [], ...info });

  D("ps", "now", "simple", "Hiện tại đơn", "Present simple", {
    core: true, unit: "e-hobbies", plain: "Việc lặp đi lặp lại, sự thật luôn đúng, lịch cố định.", ask: "Việc này có lặp lại hoặc luôn đúng không?",
    line: { dots: [18, 34, 50, 66, 82] },
    uses: [["Thói quen", "I brush my teeth twice a day.", "Tớ đánh răng hai lần một ngày."], ["Sự thật luôn đúng", "Water boils at 100°C.", "Nước sôi ở 100°C."], ["Lịch, giờ cố định", "The bus leaves at 6.30.", "Xe buýt chạy lúc 6 giờ 30."], ["Tình cảm, trạng thái", "She loves her cat.", "Bạn ấy yêu con mèo của mình."]],
    forms: [["+", "S + V / V-s, V-es", "He plays chess."], ["−", "S + don’t / doesn’t + V", "He doesn’t play chess."], ["?", "Do / Does + S + V?", "Does he play chess?"]],
    be: "Với be: I am, he / she / it is, you / we / they are. Phủ định thêm not, câu hỏi đảo be lên đầu.",
    signals: ["every day", "always", "usually", "often", "sometimes", "rarely", "never", "once a week", "on Mondays"],
    rules: ["He, she, it: thêm -s. Động từ tận cùng o, s, x, ch, sh thì thêm -es: goes, watches, washes.", "Phụ âm + y: đổi y thành i rồi thêm -es: study → studies. Nguyên âm + y chỉ thêm -s: play → plays.", "Trạng từ always, often... đứng trước động từ thường nhưng đứng sau be: She often reads. She is often late."],
    mistakes: [["She go to school by bus.", "She goes to school by bus.", "She đi với động từ thêm -s, -es."], ["Does he likes tea?", "Does he like tea?", "Có does rồi thì động từ trở về nguyên mẫu."], ["I am play football every day.", "I play football every day.", "Không đặt am, is, are trước động từ nguyên mẫu."]]
  });
  D("pc", "now", "cont", "Hiện tại tiếp diễn", "Present continuous", {
    core: true, unit: "e-energy", plain: "Việc đang xảy ra ngay lúc nói hoặc đang diễn ra dạo này.", ask: "Việc này có đang xảy ra lúc nói không?",
    line: { bar: [40, 60] },
    uses: [["Đang xảy ra lúc nói", "Be quiet! The baby is sleeping.", "Yên nào! Em bé đang ngủ."], ["Đang diễn ra dạo này", "We are learning about energy this week.", "Tuần này bọn tớ đang học về năng lượng."], ["Kế hoạch đã hẹn trước", "I am meeting Lan at 5 p.m. today.", "Chiều nay 5 giờ tớ gặp Lan (đã hẹn)."]],
    forms: [["+", "S + am / is / are + V-ing", "They are cooking."], ["−", "S + am / is / are + not + V-ing", "They aren’t cooking."], ["?", "Am / Is / Are + S + V-ing?", "Are they cooking?"]],
    signals: ["now", "right now", "at the moment", "at present", "Look!", "Listen!", "today", "this week"],
    rules: ["Động từ tận cùng e câm: bỏ e rồi thêm -ing: write → writing.", "Một âm tiết, một nguyên âm và một phụ âm cuối: gấp đôi phụ âm cuối: run → running, swim → swimming.", "Tận cùng ie: đổi thành y: lie → lying.", "Động từ chỉ trạng thái (know, like, want, need, understand, believe) không chia tiếp diễn."],
    mistakes: [["She reading a book now.", "She is reading a book now.", "Thiếu động từ be."], ["I am knowing the answer.", "I know the answer.", "Know chỉ trạng thái, không dùng tiếp diễn."], ["Look! The bus comes.", "Look! The bus is coming.", "Look! báo việc đang xảy ra trước mắt."]]
  });
  D("pp", "now", "perf", "Hiện tại hoàn thành", "Present perfect", {
    plain: "Việc đã xảy ra nhưng còn liên quan đến hiện tại, không nói rõ lúc nào.", ask: "Việc đã xảy ra nhưng kết quả còn đến bây giờ?",
    line: { bar: [22, 50], x: [[22, ""]] },
    uses: [["Kết quả còn đến bây giờ", "I have lost my key.", "Tớ mất chìa khóa rồi (giờ không vào nhà được)."], ["Trải nghiệm", "She has visited Japan twice.", "Bạn ấy đã đến Nhật hai lần."], ["Kéo dài từ quá khứ đến nay", "We have lived here for ten years.", "Nhà tớ sống ở đây mười năm rồi."]],
    forms: [["+", "S + have / has + V3", "He has finished."], ["−", "S + haven’t / hasn’t + V3", "He hasn’t finished."], ["?", "Have / Has + S + V3?", "Has he finished?"]],
    signals: ["just", "already", "yet", "ever", "never", "since 2020", "for two years", "so far"],
    rules: ["V3 là cột thứ ba của bảng động từ bất quy tắc; động từ có quy tắc thì V3 là V-ed.", "Since + mốc thời gian (since 2020). For + khoảng thời gian (for two years).", "Yet đứng cuối câu phủ định và câu hỏi. Already, just đứng giữa have và V3."],
    mistakes: [["I have seen him yesterday.", "I saw him yesterday.", "Có yesterday (lúc đã qua, nói rõ) thì dùng quá khứ đơn."], ["She has went home.", "She has gone home.", "Sau has là V3: gone, không phải went."]]
  });
  D("ppc", "now", "perfc", "Hiện tại hoàn thành tiếp diễn", "Present perfect continuous", {
    plain: "Việc bắt đầu trong quá khứ và vẫn liên tục đến bây giờ, nhấn vào khoảng thời gian.", ask: "Việc này kéo dài liên tục đến lúc này?",
    line: { bar: [20, 52] },
    uses: [["Liên tục đến bây giờ", "It has been raining since morning.", "Trời mưa suốt từ sáng đến giờ."], ["Dấu vết còn thấy", "You look tired. Have you been running?", "Trông cậu mệt thế. Cậu vừa chạy à?"]],
    forms: [["+", "S + have / has + been + V-ing", "She has been waiting."], ["−", "S + haven’t / hasn’t + been + V-ing", "She hasn’t been waiting."], ["?", "Have / Has + S + been + V-ing?", "Has she been waiting?"]],
    signals: ["all day", "all morning", "for an hour", "since 7 o’clock", "How long ... ?"],
    rules: ["Muốn nhấn vào SỐ LẦN hay KẾT QUẢ thì dùng hiện tại hoàn thành; muốn nhấn vào KÉO DÀI BAO LÂU thì dùng thì này."],
    mistakes: [["I am waiting for you since 7 o’clock.", "I have been waiting for you since 7 o’clock.", "Có since nên không dùng hiện tại tiếp diễn."]]
  });

  D("pas", "past", "simple", "Quá khứ đơn", "Past simple", {
    core: true, unit: "e-community", plain: "Việc đã xảy ra và đã xong ở một lúc trong quá khứ.", ask: "Việc đã xong rồi, vào một lúc đã qua?",
    line: { x: [[26, ""]] },
    uses: [["Việc đã xong", "We planted trees last Sunday.", "Chủ nhật trước bọn tớ trồng cây."], ["Chuỗi việc trong truyện", "He opened the door, looked around and smiled.", "Cậu mở cửa, nhìn quanh rồi mỉm cười."], ["Thói quen đã hết", "My mum walked to school when she was young.", "Hồi nhỏ mẹ tớ đi bộ đến trường."]],
    forms: [["+", "S + V-ed / V2", "She visited Hue."], ["−", "S + didn’t + V", "She didn’t visit Hue."], ["?", "Did + S + V?", "Did she visit Hue?"]],
    be: "Với be: I / he / she / it was, you / we / they were. Phủ định wasn’t, weren’t.",
    signals: ["yesterday", "last night", "last week", "two days ago", "in 2020", "when I was six"],
    rules: ["Động từ có quy tắc: thêm -ed. Tận cùng e chỉ thêm -d: live → lived. Phụ âm + y: study → studied. Gấp đôi phụ âm: stop → stopped.", "Động từ bất quy tắc: dùng cột thứ hai (V2) trong bảng: go → went.", "Đuôi -ed đọc là /ɪd/ sau t, d; đọc là /t/ sau âm vô thanh như p, k, s, ch, sh; còn lại đọc là /d/."],
    mistakes: [["I didn’t went there.", "I didn’t go there.", "Có did rồi thì động từ về nguyên mẫu."], ["Did you were tired?", "Were you tired?", "Be tự đảo lên, không dùng did."], ["We buyed a cake.", "We bought a cake.", "Buy là động từ bất quy tắc."]]
  });
  D("pac", "past", "cont", "Quá khứ tiếp diễn", "Past continuous", {
    plain: "Việc đang xảy ra tại một lúc trong quá khứ.", ask: "Lúc đó việc này đang dở dang?",
    line: { bar: [14, 38], x: [[27, ""]] },
    uses: [["Đang xảy ra lúc đó", "At 8 p.m. last night, I was doing homework.", "8 giờ tối qua tớ đang làm bài tập."], ["Bị việc khác xen vào", "I was sleeping when the phone rang.", "Tớ đang ngủ thì điện thoại reo."]],
    forms: [["+", "S + was / were + V-ing", "They were playing."], ["−", "S + wasn’t / weren’t + V-ing", "They weren’t playing."], ["?", "Was / Were + S + V-ing?", "Were they playing?"]],
    signals: ["at 8 p.m. last night", "at this time yesterday", "while", "when + quá khứ đơn"],
    rules: ["Việc dài đang diễn ra: quá khứ tiếp diễn. Việc ngắn xen vào: quá khứ đơn."],
    mistakes: [["When she called, I am having dinner.", "When she called, I was having dinner.", "Bữa tối đang diễn ra thì có cuộc gọi xen vào."]]
  });
  D("pap", "past", "perf", "Quá khứ hoàn thành", "Past perfect", {
    plain: "Việc xảy ra TRƯỚC một việc khác trong quá khứ.", ask: "Trong hai việc đã qua, việc nào xảy ra trước?",
    line: { x: [[14, "1"], [34, "2"]] },
    uses: [["Việc xảy ra trước", "The film had started when we arrived.", "Khi bọn tớ đến thì phim đã chiếu rồi."]],
    forms: [["+", "S + had + V3", "The train had left."], ["−", "S + hadn’t + V3", "The train hadn’t left."], ["?", "Had + S + V3?", "Had the train left?"]],
    signals: ["before", "after", "by the time", "when + quá khứ đơn"],
    rules: ["Việc xảy ra trước dùng had + V3, việc xảy ra sau dùng quá khứ đơn."],
    mistakes: [["When I got there, the bus has left.", "When I got there, the bus had left.", "Xe đi trước, tớ đến sau."]]
  });
  D("papc", "past", "perfc", "Quá khứ hoàn thành tiếp diễn", "Past perfect continuous", {
    plain: "Việc kéo dài liên tục cho đến một lúc trong quá khứ.", ask: "Việc kéo dài bao lâu trước một mốc đã qua?",
    line: { bar: [10, 34], x: [[34, ""]] },
    uses: [["Kéo dài đến một mốc đã qua", "They had been walking for hours before they found water.", "Họ đã đi bộ nhiều giờ trước khi tìm thấy nước."]],
    forms: [["+", "S + had + been + V-ing", "He had been driving."], ["−", "S + hadn’t + been + V-ing", "He hadn’t been driving."], ["?", "Had + S + been + V-ing?", "Had he been driving?"]],
    signals: ["for hours before", "since", "until then"], rules: ["Thì này ít gặp, chủ yếu để nhấn mạnh khoảng thời gian."],
    mistakes: [["She had been wait for an hour.", "She had been waiting for an hour.", "Sau been là V-ing."]]
  });

  D("fs", "next", "simple", "Tương lai đơn", "Future simple", {
    core: true, unit: "e-travel", plain: "Dự đoán, lời hứa hoặc quyết định ngay lúc nói về tương lai.", ask: "Đây là dự đoán, lời hứa hay quyết định ngay lúc nói?",
    line: { x: [[76, ""]] },
    uses: [["Dự đoán", "People will live on Mars.", "Con người sẽ sống trên Sao Hỏa."], ["Lời hứa, đề nghị giúp", "I will help you with your homework.", "Tớ sẽ giúp cậu làm bài tập."], ["Quyết định ngay lúc nói", "It’s hot. I’ll open the window.", "Nóng quá. Để tớ mở cửa sổ."]],
    forms: [["+", "S + will + V", "It will rain."], ["−", "S + won’t + V", "It won’t rain."], ["?", "Will + S + V?", "Will it rain?"]],
    signals: ["tomorrow", "next week", "in the future", "in 2050", "soon", "I think", "perhaps", "probably"],
    rules: ["Will dùng cho mọi chủ ngữ, không thêm -s.", "Sau will luôn là động từ nguyên mẫu, kể cả be: It will be sunny.", "Won’t là viết gọn của will not."],
    mistakes: [["She will goes with us.", "She will go with us.", "Sau will là nguyên mẫu."], ["It will sunny tomorrow.", "It will be sunny tomorrow.", "Sunny là tính từ nên cần be."], ["I will to call you.", "I will call you.", "Không có to sau will."]]
  });
  D("fc", "next", "cont", "Tương lai tiếp diễn", "Future continuous", {
    plain: "Việc sẽ đang diễn ra tại một lúc trong tương lai.", ask: "Lúc đó việc này sẽ đang diễn ra?",
    line: { bar: [64, 88], x: [[76, ""]] },
    uses: [["Đang diễn ra lúc đó", "This time tomorrow, we will be flying to Da Nang.", "Giờ này ngày mai bọn tớ sẽ đang bay vào Đà Nẵng."]],
    forms: [["+", "S + will + be + V-ing", "I will be sleeping."], ["−", "S + won’t + be + V-ing", "I won’t be sleeping."], ["?", "Will + S + be + V-ing?", "Will you be sleeping?"]],
    signals: ["this time tomorrow", "at 9 a.m. tomorrow", "at this time next week"], rules: ["Có giờ cụ thể trong tương lai và việc đang dở dang thì dùng thì này."],
    mistakes: [["At 8 p.m. tomorrow, I will watching TV.", "At 8 p.m. tomorrow, I will be watching TV.", "Thiếu be."]]
  });
  D("fp", "next", "perf", "Tương lai hoàn thành", "Future perfect", {
    plain: "Việc sẽ xong TRƯỚC một lúc trong tương lai.", ask: "Đến lúc đó việc này đã xong rồi?",
    line: { x: [[68, "1"], [86, "2"]] },
    uses: [["Xong trước một mốc", "By 2030, they will have built the new bridge.", "Đến năm 2030 họ sẽ xây xong cây cầu mới."]],
    forms: [["+", "S + will + have + V3", "She will have left."], ["−", "S + won’t + have + V3", "She won’t have left."], ["?", "Will + S + have + V3?", "Will she have left?"]],
    signals: ["by 2030", "by next month", "by the time", "before next week"], rules: ["By + mốc tương lai là dấu hiệu rõ nhất."],
    mistakes: [["By next week, I will finished this book.", "By next week, I will have finished this book.", "Thiếu have."]]
  });
  D("fpc", "next", "perfc", "Tương lai hoàn thành tiếp diễn", "Future perfect continuous", {
    plain: "Tính đến một lúc trong tương lai, việc đã kéo dài được bao lâu.", ask: "Đến lúc đó việc này kéo dài được bao lâu?",
    line: { bar: [44, 80], x: [[80, ""]] },
    uses: [["Kéo dài đến một mốc", "By June, I will have been learning English for five years.", "Đến tháng Sáu là tớ học tiếng Anh được năm năm."]],
    forms: [["+", "S + will + have + been + V-ing", "He will have been working."], ["−", "S + won’t + have + been + V-ing", "He won’t have been working."], ["?", "Will + S + have + been + V-ing?", "Will he have been working?"]],
    signals: ["by June ... for five years", "by the end of the year ... for"], rules: ["Thì hiếm gặp nhất, chỉ cần nhận ra khi đọc."],
    mistakes: [["By 5 p.m., we will have been walk for six hours.", "By 5 p.m., we will have been walking for six hours.", "Sau been là V-ing."]]
  });
  D("gt", "next", "near", "Tương lai gần", "Be going to", {
    plain: "Dự định có từ trước, hoặc việc sắp xảy ra vì đã thấy dấu hiệu.", ask: "Đã định từ trước hoặc nhìn là biết sắp xảy ra?",
    line: { x: [[62, ""]], from: true },
    uses: [["Dự định có từ trước", "We are going to visit Grandma this weekend.", "Cuối tuần này nhà tớ định về thăm bà."], ["Có dấu hiệu trước mắt", "Look at those black clouds! It is going to rain.", "Nhìn mây đen kìa! Trời sắp mưa rồi."]],
    forms: [["+", "S + am / is / are + going to + V", "I am going to cook."], ["−", "S + am / is / are + not + going to + V", "I am not going to cook."], ["?", "Am / Is / Are + S + going to + V?", "Are you going to cook?"]],
    signals: ["this weekend", "tonight", "Look at ... !", "plan", "decide"], rules: ["Quyết định ngay lúc nói: will. Đã định từ trước: be going to."],
    mistakes: [["I going to buy a bike.", "I am going to buy a bike.", "Thiếu động từ be."]]
  });

  /* Những cặp hay nhầm: tên, cách phân biệt, [câu, thì, vì sao]. */
  const compare = [
    ["Hiện tại đơn hay hiện tại tiếp diễn?", "LẶP LẠI thì dùng đơn, ĐANG LÀM thì dùng tiếp diễn.", [["My dad drives to work every day.", "ps", "Every day: lặp lại."], ["My dad is driving now. Don’t call him.", "pc", "Now: đang làm."]]],
    ["Quá khứ đơn hay hiện tại hoàn thành?", "Có nói rõ LÚC NÀO thì dùng quá khứ đơn. Chỉ nói ĐÃ hay CHƯA thì dùng hoàn thành.", [["I saw that film last week.", "pas", "Last week: nói rõ lúc nào."], ["I have seen that film three times.", "pp", "Không nói lúc nào, chỉ nói số lần."]]],
    ["Quá khứ đơn hay quá khứ tiếp diễn?", "Việc NGẮN xen vào thì dùng đơn, việc DÀI đang dở thì dùng tiếp diễn.", [["The lights went out.", "pas", "Mất điện là việc ngắn."], ["We were watching TV when the lights went out.", "pac", "Đang xem dở thì mất điện."]]],
    ["Will hay be going to?", "Nghĩ ra NGAY LÚC NÓI thì dùng will, đã ĐỊNH TRƯỚC thì dùng be going to.", [["The phone is ringing. I’ll answer it.", "fs", "Nghe chuông mới quyết định."], ["I’m going to study in the library tonight.", "gt", "Đã định từ trước."]]]
  ];

  /* ---------- Câu luyện. Bốn thì của lớp 7 nằm trong Unit tương ứng nên cũng vào sổ câu sai và đề kiểm tra. ---------- */
  const put = (id, questions) => {
    const tense = tenses.find(item => item.id === id);
    const items = questions.map(question => ({ ...question, tense: id }));
    tense.questions.push(...items);
    if (tense.unit) add(tense.unit, items);
  };
  put("ps", [
    C(1, "The sun ___ in the west.", "sets", ["set", "is setting", "setting"], "Đây là điều luôn đúng.", "Sự thật luôn đúng dùng hiện tại đơn. The sun là số ít nên thêm -s: sets."),
    C(1, "We ___ English on Mondays and Thursdays.", "have", ["has", "are having", "having"], "Lịch học lặp lại hằng tuần.", "We đi với động từ nguyên mẫu: have."),
    W(1, "Viết dạng đúng: She (brush) ___ her teeth twice a day.", ["brushes"], "Brush tận cùng là sh.", "She đi với động từ thêm đuôi; tận cùng sh nên thêm -es: brushes."),
    K(1, "Ghép chủ ngữ với phần còn lại cho đúng.", [["I", "am in class 7A."], ["My brother", "is a doctor."], ["Nam and Lan", "are good friends."], ["The dog", "sleeps all day."]], "Nhìn am, is, are trước.", "I đi với am; một người đi với is; hai người đi với are; the dog là it nên sleeps."),
    C(2, "How often ___ your grandparents ___ you?", "do ... visit", ["does ... visit", "do ... visits", "are ... visit"], "Grandparents là số nhiều.", "Grandparents (they) mượn do, động từ để nguyên mẫu visit."),
    W(2, "Viết dạng đúng: The first lesson (not / start) ___ at 8 o’clock.", ["doesn't start"], "The first lesson là it.", "It mượn does ở phủ định: doesn’t start."),
    C(2, "Trạng từ đứng đúng chỗ ở câu nào?", "He never drinks coffee.", ["He drinks never coffee.", "Never he drinks coffee.", "He drinks coffee never."], "Trước động từ thường, sau be.", "Trạng từ tần suất đứng trước động từ thường: never drinks."),
    C(3, "Phần gạch chân nào SAI? My uncle <u>don’t</u> <u>work</u> <u>on</u> <u>Sundays</u>.", "don’t", ["work", "on", "Sundays"], "My uncle là he.", "My uncle đi với doesn’t: My uncle doesn’t work on Sundays."),
    W(3, "Đặt câu hỏi cho phần in đậm: Minh goes to bed <b>at 10 p.m.</b> (What time)", ["What time does Minh go to bed"], "Minh là he nên mượn does.", "What time + does + Minh + go to bed? Có does nên goes trở về go."),
    O(3, "Mẹ tớ không bao giờ uống cà phê vào buổi tối.", "My mother never drinks coffee in the evening.", "Never đứng trước động từ.", "Never mang nghĩa phủ định nên không cần doesn’t; drinks thêm -s vì my mother là she.")
  ]);
  put("pc", [
    C(1, "Listen! The birds ___.", "are singing", ["sing", "is singing", "sang"], "Listen! báo việc gì?", "Listen! báo việc đang xảy ra; the birds số nhiều nên dùng are singing."),
    C(1, "I ___ lunch at the moment.", "am having", ["have", "having", "is having"], "At the moment nghĩa là lúc này.", "At the moment đi với hiện tại tiếp diễn; I đi với am."),
    W(1, "Viết dạng -ing của “swim”.", ["swimming"], "Một nguyên âm và một phụ âm cuối.", "Swim gấp đôi m rồi thêm -ing: swimming."),
    W(1, "Viết dạng -ing của “write”.", ["writing"], "Có e câm ở cuối.", "Bỏ e rồi thêm -ing: writing."),
    C(2, "She usually walks to school, but today she ___ the bus.", "is taking", ["takes", "take", "taking"], "Usually và today khác nhau.", "Thói quen thì walks, riêng hôm nay khác thường nên dùng is taking."),
    C(2, "Câu nào ĐÚNG?", "I want some water.", ["I am wanting some water.", "I wanting some water.", "I am want some water."], "Want chỉ trạng thái.", "Want không chia ở dạng tiếp diễn, dùng hiện tại đơn: I want."),
    W(2, "Viết dạng đúng: ___ your sister (cook) ___ dinner now? Viết cả cụm: Is your sister ...", ["Is your sister cooking", "Is your sister cooking dinner now"], "Be đứng đầu, động từ thêm -ing.", "Câu hỏi: Is + your sister + cooking?"),
    C(3, "Phần gạch chân nào SAI? Look! <u>The boys</u> <u>plays</u> <u>football</u> <u>in the rain</u>.", "plays", ["The boys", "football", "in the rain"], "Look! báo việc đang xảy ra.", "Phải là are playing: Look! The boys are playing football in the rain."),
    W(3, "Chuyển sang phủ định, viết cả câu: They are watching TV.", ["They are not watching TV"], "Thêm not vào đâu?", "Thêm not ngay sau are: They are not (aren’t) watching TV."),
    O(3, "Hôm nay các bạn ấy không học ở thư viện.", "They are not studying in the library today.", "be + not + V-ing.", "Phủ định hiện tại tiếp diễn: are not studying.", ["Today they are not studying in the library."])
  ]);
  put("pas", [
    C(1, "My family ___ to Nha Trang last summer.", "went", ["go", "goes", "gone"], "Last summer là lúc đã qua.", "Quá khứ của go là went. Gone là phân từ hai, phải đi với have."),
    K(1, "Ghép động từ với dạng quá khứ của nó.", [["buy", "bought"], ["see", "saw"], ["eat", "ate"], ["teach", "taught"]], "Cả bốn đều bất quy tắc.", "Buy bought, see saw, eat ate, teach taught."),
    W(1, "Viết dạng quá khứ của “write”.", ["wrote"], "Bất quy tắc.", "Write, wrote, written."),
    C(1, "They ___ at the cinema last night.", "were", ["was", "are", "did"], "They đi với was hay were?", "They đi với were ở quá khứ."),
    W(2, "Viết dạng đúng: The bus (not / stop) ___ at our school yesterday.", ["didn't stop"], "Phủ định quá khứ mượn did.", "Didn’t + động từ nguyên mẫu: didn’t stop."),
    C(2, "___ you ___ the football match on TV last night?", "Did ... watch", ["Do ... watch", "Did ... watched", "Were ... watch"], "Có did thì động từ thế nào?", "Did + you + watch: động từ nguyên mẫu."),
    C(2, "She fell asleep because she ___ very tired.", "was", ["is", "were", "did"], "Fell là quá khứ của fall.", "Cả câu ở quá khứ; she đi với was."),
    C(3, "Phần gạch chân nào SAI? We <u>didn’t</u> <u>saw</u> <u>anyone</u> <u>in the street</u>.", "saw", ["didn’t", "anyone", "in the street"], "Nhìn động từ sau didn’t.", "Sau didn’t là nguyên mẫu: We didn’t see anyone."),
    W(3, "Viết lại thành câu hỏi: Lan bought a new bike. → Did ___?", ["Lan buy a new bike", "Did Lan buy a new bike"], "Bought trở về nguyên mẫu.", "Did Lan buy a new bike?"),
    W(3, "Đặt câu hỏi cho phần in đậm: They met <b>in 2019</b>. (When)", ["When did they meet"], "When + did + chủ ngữ + nguyên mẫu.", "Met trở về meet: When did they meet?")
  ]);
  put("fs", [
    C(1, "I think it ___ tomorrow.", "will rain", ["rains", "rained", "is raining"], "Tomorrow và I think.", "Dự đoán về tương lai dùng will + nguyên mẫu."),
    C(1, "Perhaps they ___ in a flying car in 2050.", "will travel", ["will travels", "travelled", "will to travel"], "Sau will là gì?", "Sau will là nguyên mẫu, không thêm -s, không có to."),
    W(1, "Viết gọn “will not” thành một từ.", ["won't"], "Không phải willn’t.", "Will not viết gọn là won’t."),
    TF(1, "“She will be happy” là câu đúng.", true, "Happy là tính từ.", "Trước tính từ cần be; sau will để nguyên mẫu be: will be happy."),
    C(2, "“The box is very heavy!” – “Wait, I ___ you.”", "will help", ["help", "helped", "am helping"], "Quyết định ngay lúc nói.", "Vừa thấy hộp nặng mới quyết định giúp nên dùng will help."),
    W(2, "Viết dạng đúng: Trains (not / need) ___ drivers in the future.", ["will not need"], "Phủ định của will.", "Won’t need hoặc will not need."),
    C(2, "___ robots ___ our teachers one day?", "Will ... replace", ["Do ... replaced", "Will ... replaces", "Are ... replace"], "One day nói về tương lai.", "Will + chủ ngữ + nguyên mẫu: Will robots replace ...?"),
    C(3, "Phần gạch chân nào SAI? <u>Next year</u>, my sister <u>will</u> <u>is</u> <u>a student</u> at this school.", "is", ["Next year", "will", "a student"], "Sau will là nguyên mẫu.", "Nguyên mẫu của is là be: will be a student."),
    W(3, "Chuyển thành câu hỏi: The weather will be cold tomorrow. → Will ___?", ["the weather be cold tomorrow", "Will the weather be cold tomorrow"], "Đảo will lên trước chủ ngữ.", "Will the weather be cold tomorrow?"),
    O(3, "Tớ hứa tớ sẽ không đến muộn nữa.", "I promise I won’t be late again.", "Late là tính từ, cần be.", "Lời hứa dùng will; phủ định là won’t be late.")
  ]);
  put("pp", [
    C(2, "I ___ never ___ snow.", "have ... seen", ["have ... saw", "has ... seen", "did ... seen"], "Never nói về trải nghiệm.", "I đi với have; V3 của see là seen."),
    C(2, "She has lived here ___ 2018.", "since", ["for", "in", "ago"], "2018 là mốc thời gian.", "Since đi với mốc (2018), for đi với khoảng thời gian."),
    C(2, "We have been friends ___ five years.", "for", ["since", "ago", "in"], "Five years là khoảng thời gian.", "For + khoảng thời gian."),
    W(2, "Viết dạng đúng: He has just (finish) ___ his homework.", ["finished"], "Sau has là V3.", "Finish có quy tắc nên V3 là finished."),
    C(3, "Câu nào ĐÚNG?", "I lost my phone yesterday.", ["I have lost my phone yesterday.", "I have lose my phone.", "I has lost my phone."], "Yesterday nói rõ lúc nào.", "Có yesterday nên dùng quá khứ đơn: lost."),
    W(3, "Viết dạng đúng: ___ you ever (eat) ___ sushi? Viết cả cụm: Have you ever ...", ["Have you ever eaten", "Have you ever eaten sushi", "eaten"], "V3 của eat.", "Eat, ate, eaten: Have you ever eaten sushi?")
  ]);
  put("ppc", [
    C(3, "It ___ since this morning.", "has been raining", ["is raining", "rains", "has raining"], "Mưa từ sáng đến giờ.", "Kéo dài đến hiện tại: has been + V-ing."),
    C(3, "How long ___ you ___ English?", "have ... been learning", ["are ... learning", "have ... been learn", "did ... been learning"], "How long hỏi kéo dài bao lâu.", "Have + you + been learning."),
    W(3, "Viết dạng đúng: They have been (play) ___ chess for two hours.", ["playing"], "Sau been là dạng nào?", "Sau been là V-ing: playing."),
    TF(3, "Trong câu “I have been waiting for an hour”, việc chờ kéo dài một tiếng.", true, "For + khoảng thời gian.", "For an hour: trong một tiếng, và nhấn vào việc kéo dài.")
  ]);
  put("pac", [
    C(2, "At 7 p.m. yesterday, we ___ dinner.", "were having", ["had", "are having", "was having"], "Có giờ cụ thể trong quá khứ.", "Đang xảy ra lúc 7 giờ tối qua; we đi với were."),
    C(2, "I ___ a shower when you called.", "was taking", ["took", "am taking", "were taking"], "Đang làm dở thì có điện thoại.", "Việc dài đang dở dùng was + V-ing."),
    W(2, "Viết dạng đúng: While Mum was cooking, Dad was (wash) ___ the car.", ["washing"], "Hai việc cùng diễn ra.", "Was + V-ing: was washing."),
    C(3, "While I ___ home, I ___ an old friend.", "was walking ... met", ["walked ... was meeting", "was walking ... meet", "am walking ... met"], "Việc nào dài, việc nào ngắn?", "Đi bộ là việc dài (was walking), gặp bạn là việc ngắn xen vào (met)."),
    W(3, "Viết dạng đúng: What (you / do) ___ at 9 p.m. last night? Viết: What ...", ["What were you doing", "were you doing", "What were you doing at 9 p.m. last night"], "Were đảo lên trước you.", "What were you doing at 9 p.m. last night?")
  ]);
  put("pap", [
    C(3, "When we got to the station, the train ___.", "had left", ["has left", "leaves", "was leave"], "Tàu đi trước hay mình đến trước?", "Tàu đi trước nên dùng had + V3: had left."),
    C(3, "She ___ her homework before she went to bed.", "had finished", ["has finished", "finishes", "had finish"], "Làm bài xong rồi mới đi ngủ.", "Việc xảy ra trước: had finished."),
    W(3, "Viết dạng đúng: After he had (eat) ___, he washed the dishes.", ["eaten"], "Sau had là V3.", "Eat, ate, eaten."),
    TF(3, "“The film had started when I arrived”: tôi đến trước khi phim bắt đầu.", false, "Had started xảy ra trước.", "Phim bắt đầu trước, tôi đến sau, nên tôi bị lỡ đoạn đầu.")
  ]);
  put("papc", [
    C(4, "They ___ for an hour before the bus came.", "had been waiting", ["have been waiting", "had been wait", "are waiting"], "Chờ một tiếng rồi xe mới đến.", "Kéo dài đến một mốc quá khứ: had been waiting."),
    W(4, "Viết dạng đúng: He was tired because he had been (work) ___ all day.", ["working"], "Sau been là V-ing.", "Had been working: làm việc suốt cả ngày."),
    C(4, "Câu “She had been studying for three hours when I called” nhấn mạnh điều gì?", "Việc học kéo dài ba tiếng", ["Cuộc gọi kéo dài ba tiếng", "Cô ấy học sau cuộc gọi", "Cô ấy chưa học"], "Nhìn cụm for three hours.", "Thì này nhấn vào khoảng thời gian trước một mốc đã qua.")
  ]);
  put("fc", [
    C(3, "This time tomorrow, I ___ on the beach.", "will be lying", ["will lie", "lie", "am lying"], "This time tomorrow là một lúc cụ thể.", "Việc sẽ đang diễn ra lúc đó: will be + V-ing. Lie đổi thành lying."),
    W(3, "Viết dạng đúng: At 9 a.m. tomorrow, they will be (take) ___ a test.", ["taking"], "Will be + V-ing.", "Take bỏ e thêm -ing: taking."),
    C(3, "Don’t call me at 8 tonight. I ___ dinner with my grandparents.", "will be having", ["have", "had", "will been having"], "Lúc 8 giờ tối nay việc gì đang diễn ra?", "Will be having: sẽ đang ăn tối."),
    TF(3, "Công thức tương lai tiếp diễn là will + be + V-ing.", true, "Ví dụ: will be sleeping.", "Đúng: will + be + V-ing.")
  ]);
  put("fp", [
    C(4, "By 2030, they ___ the new airport.", "will have finished", ["will finish have", "finished", "will have finish"], "By + mốc tương lai.", "Will have + V3: will have finished."),
    W(4, "Viết dạng đúng: By next Friday, I will have (write) ___ ten letters.", ["written"], "Sau have là V3.", "Write, wrote, written."),
    C(4, "“By 9 p.m., we will have left” nghĩa là gì?", "Trước 9 giờ tối bọn tớ đã đi rồi.", ["Đúng 9 giờ tối bọn tớ mới đi.", "Sau 9 giờ tối bọn tớ mới đi.", "Bọn tớ sẽ ở lại đến 9 giờ tối."], "By nghĩa là muộn nhất vào lúc.", "Tương lai hoàn thành: việc xong trước mốc đó.")
  ]);
  put("fpc", [
    C(4, "By December, she ___ here for ten years.", "will have been working", ["will be work", "has worked", "will have been work"], "Kéo dài mười năm tính đến tháng Mười hai.", "Will have been + V-ing."),
    W(4, "Viết dạng đúng: By 6 p.m., we will have been (travel) ___ for ten hours.", ["travelling", "traveling"], "Sau been là V-ing.", "Tiếng Anh Anh gấp đôi l: travelling; tiếng Anh Mỹ viết traveling."),
    TF(4, "Thì tương lai hoàn thành tiếp diễn nhấn vào khoảng thời gian kéo dài.", true, "Thường có for + khoảng thời gian.", "Đúng, ví dụ: for ten years, for ten hours.")
  ]);
  put("gt", [
    C(2, "Look at the sky! It ___ rain.", "is going to", ["will to", "goes to", "going to"], "Đã thấy dấu hiệu trước mắt.", "Có dấu hiệu rõ thì dùng is going to."),
    C(2, "I have a ticket. I ___ see the show tonight.", "am going to", ["will to", "going to", "am go to"], "Đã mua vé nghĩa là có dự định.", "Dự định từ trước: am going to."),
    W(2, "Viết dạng đúng: They are going to (build) ___ a new school here.", ["build"], "Sau going to là gì?", "Sau be going to là động từ nguyên mẫu: build."),
    C(3, "“We don’t have any milk.” – “Really? I ___ some.”", "will buy", ["am going to buy", "bought", "buy"], "Giờ mới biết là hết sữa.", "Vừa nghe xong mới quyết định nên dùng will."),
    W(3, "Chuyển thành câu hỏi: She is going to learn Japanese. → Is ___?", ["she going to learn Japanese", "Is she going to learn Japanese"], "Đảo be lên đầu.", "Is she going to learn Japanese?")
  ]);
  // Câu phải chọn giữa nhiều thì.
  const mixed = [
    C(3, "She ___ in Hue now, but she ___ in Da Nang last year.", "lives ... lived", ["lived ... lives", "is living ... lives", "lives ... is living"], "Now và last year.", "Bây giờ: lives. Năm ngoái: lived."),
    C(3, "Be quiet, please. Grandpa ___. He always ___ after lunch.", "is sleeping ... sleeps", ["sleeps ... is sleeping", "is sleeping ... slept", "slept ... sleeps"], "Một việc đang xảy ra, một việc là thói quen.", "Đang ngủ: is sleeping. Always: sleeps."),
    C(3, "We ___ the museum yesterday, and we ___ the zoo tomorrow.", "visited ... will visit", ["visit ... visited", "visited ... visit", "will visit ... visited"], "Yesterday và tomorrow.", "Hôm qua: visited. Ngày mai: will visit."),
    K(2, "Ghép dấu hiệu với thì hay đi cùng.", [["every day", "hiện tại đơn"], ["at the moment", "hiện tại tiếp diễn"], ["two days ago", "quá khứ đơn"], ["in 2050", "tương lai đơn"]], "Nghĩ xem mỗi cụm chỉ lúc nào.", "Every day: lặp lại. At the moment: đang xảy ra. Two days ago: đã qua. In 2050: chưa đến."),
    K(3, "Ghép câu với tên thì.", [["He reads a lot.", "hiện tại đơn"], ["He is reading.", "hiện tại tiếp diễn"], ["He read it last night.", "quá khứ đơn"], ["He will read it.", "tương lai đơn"]], "Nhìn is, will và last night.", "Reads: đơn; is reading: tiếp diễn; read ... last night: quá khứ; will read: tương lai."),
    W(3, "Viết dạng đúng: Water (freeze) ___ at 0°C.", ["freezes"], "Điều này luôn đúng.", "Sự thật khoa học dùng hiện tại đơn; water là it: freezes."),
    W(3, "Viết dạng đúng: Where is Mum? – She (water) ___ the flowers in the garden.", ["is watering", "'s watering"], "Lúc này mẹ đang làm gì?", "Đang xảy ra: is watering."),
    W(3, "Viết dạng đúng: My grandfather (be) ___ a pilot when he was young.", ["was"], "When he was young.", "Chuyện thời trẻ, đã qua: was."),
    C(3, "Câu nào dùng SAI thì?", "I watch TV at 8 o’clock last night.", ["I watch TV every evening.", "I am watching TV now.", "I will watch TV tonight."], "Đối chiếu động từ với dấu hiệu thời gian.", "Last night đòi hỏi quá khứ: I watched TV at 8 o’clock last night."),
    M(3, "Câu nào nói về tương lai? Chọn tất cả.", ["We will plant more trees.", "It is going to snow.", "They won’t come."], ["He cleaned his room.", "She often sings."], "Tìm will, won’t, going to.", "Will, won’t và be going to đều nói về tương lai."),
    W(3, "Viết dạng đúng: Hurry up! The bus (come) ___.", ["is coming"], "Hurry up! giống Look!", "Xe đang đến: is coming."),
    C(4, "Last week Nam ___ his leg, so now he ___ football.", "broke ... isn’t playing", ["breaks ... didn’t play", "broke ... didn’t play", "is breaking ... doesn’t play"], "Last week và now.", "Tuần trước: broke. Bây giờ: isn’t playing.")
  ].map(question => ({ ...question, tense: "mix" }));

  T.tenses = { list: tenses, compare, mixed };
})();
