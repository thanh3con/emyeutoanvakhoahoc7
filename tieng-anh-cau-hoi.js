/* Cách viết gọn cho câu hỏi Tiếng Anh. Nạp trước hai tệp câu hỏi. */
(() => {
  "use strict";
  const LEVELS = ["Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"];
  const base = (level, type, prompt, hint, explanation) => ({ type, prompt, hint, explanation, level: LEVELS[level - 1] });
  const C = (level, prompt, right, wrong, hint, why) => ({ ...base(level, "choice", prompt, hint, why), options: [right, ...wrong], answer: 0 });
  const S = (level, prompt, say, right, wrong, hint, why) => ({ ...C(level, prompt, right, wrong, hint, why), say });
  const T = (level, prompt, truth, hint, why) => ({ ...base(level, "tf", prompt, hint, why), options: ["Đúng", "Sai"], answer: truth ? 0 : 1 });
  const M = (level, prompt, right, wrong, hint, why) => ({ ...base(level, "multi", prompt, hint, why), options: [...right, ...wrong], answer: right.map((_, i) => i) });
  const W = (level, prompt, answer, hint, why) => ({ ...base(level, "text", prompt, hint, why), answer });
  const O = (level, meaning, sentence, hint, why, others = []) => ({ ...base(level, "order", `Sắp xếp thành câu: “${meaning}”`, hint, why), options: sentence.replace(/[.?!]$/, "").split(" "), answer: [sentence, ...others] });
  // Ghép cặp: chọn lần lượt vế phải cho từng vế trái. Chấm như câu sắp xếp nên app.js không cần biết loại này.
  const K = (level, prompt, pairs, hint, why) => ({ ...base(level, "order", prompt, hint, why), left: pairs.map(pair => pair[0]), options: pairs.map(pair => pair[1]), answer: [pairs.map(pair => pair[1]).join(" ")] });
  // Bài đọc: mọi câu của bài mang theo đoạn văn.
  const R = (title, text, questions) => questions.map(question => ({ ...question, passage: { title, text } }));
  const add = (id, questions) => window.NEM_TIENG_ANH.units.find(unit => unit.id === id).questions.push(...questions);
  window.NEM_TA_SOAN = { C, S, T, M, W, O, K, R, add };
})();
/* Câu hỏi Tiếng Anh 7, Unit 1 đến 6. Tự biên soạn. Đáp án đúng viết trước, app tự trộn khi làm bài.
   Mức: 1 nhận biết, 2 thông hiểu, 3 vận dụng, 4 vận dụng cao. */
(() => {
  const { C, S, T, M, W, O, R, add } = window.NEM_TA_SOAN;

  add("e-hobbies", [
    C(1, "“Gardening” nghĩa là gì?", "làm vườn", ["nấu ăn", "câu cá", "vẽ tranh"], "Garden là khu vườn.", "Garden (vườn) thêm -ing thành gardening: việc làm vườn."),
    C(1, "Bạn nào có sở thích “making models”?", "Bạn làm mô hình máy bay", ["Bạn chạy bộ mỗi sáng", "Bạn cưỡi ngựa", "Bạn sưu tầm tem"], "Model là mô hình.", "Make models nghĩa là làm mô hình. Chạy bộ là jogging, cưỡi ngựa là horse riding, sưu tầm là collecting."),
    S(1, "Nghe rồi chọn từ em nghe được.", "jogging", "jogging", ["gardening", "yoga", "glue"], "Âm đầu là /dʒ/.", "Từ được đọc là jogging /ˈdʒɒɡɪŋ/, nghĩa là chạy bộ thư giãn."),
    C(1, "She ___ stamps from many countries.", "collects", ["collect", "collecting", "to collect"], "Chủ ngữ là she.", "She đi với động từ thêm -s ở hiện tại đơn: collects."),
    C(1, "They ___ like horse riding.", "don’t", ["doesn’t", "isn’t", "aren’t"], "They mượn do hay does?", "They đi với do, phủ định là don’t. Like là động từ thường nên không dùng isn’t, aren’t."),
    C(1, "I enjoy ___ to music.", "listening", ["listen", "to listen", "listens"], "Sau enjoy là dạng nào?", "Enjoy luôn đi với V-ing: enjoy listening."),
    T(1, "Trong câu “He watches TV”, động từ watch thêm -es vì tận cùng là ch.", true, "Nhớ nhóm o, s, x, ch, sh.", "Động từ tận cùng là o, s, x, ch, sh thì thêm -es với he, she, it."),
    T(1, "“Patient” nghĩa là thiếu kiên nhẫn.", false, "Người câu cá cần đức tính này.", "Patient là kiên nhẫn. Thiếu kiên nhẫn là impatient."),
    M(1, "Từ nào chỉ một sở thích ở trong nhà hoặc ngoài trời? Chọn tất cả.", ["yoga", "jogging", "gardening"], ["cardboard", "insect"], "Loại những từ chỉ đồ vật, con vật.", "Yoga, jogging, gardening là hoạt động. Cardboard là bìa các-tông, insect là côn trùng."),
    W(1, "Viết dạng đúng: My dad (go) ___ fishing on Sundays.", ["goes"], "Go tận cùng là o.", "My dad là he. Go tận cùng là o nên thêm -es: goes."),

    C(2, "Từ nào có phần gạch chân đọc là /ɜː/?", "b<u>ir</u>d", ["am<u>a</u>zing", "yog<u>a</u>", "h<u>o</u>bby"], "/ɜː/ là “ơ” dài, hay viết là ir, er, ur.", "Bird đọc /bɜːd/. Amazing có /eɪ/, yoga có /ə/, hobby có /ɒ/."),
    C(2, "___ your sister play the piano?", "Does", ["Do", "Is", "Are"], "Your sister thay bằng she.", "Your sister là một người nên dùng Does; động từ play để nguyên mẫu."),
    C(2, "My brother ___ cartoons, but he loves football.", "doesn’t like", ["don’t like", "isn’t like", "doesn’t likes"], "Có does rồi thì động từ thế nào?", "My brother đi với doesn’t, sau đó là động từ nguyên mẫu like."),
    C(2, "The museum ___ at 8 a.m. every day.", "opens", ["open", "opening", "is open to"], "Đây là lịch cố định, chủ ngữ số ít.", "Lịch cố định dùng hiện tại đơn; the museum là số ít nên opens."),
    O(2, "Bà tớ thích trồng hoa.", "My grandma likes growing flowers.", "Chủ ngữ, động từ, V-ing, tân ngữ.", "My grandma + likes + growing + flowers. Sau likes dùng growing."),
    W(2, "Viết dạng đúng: Lan hates (get) ___ up early.", ["getting"], "Sau hate là V-ing; get gấp đôi phụ âm cuối.", "Hate + V-ing. Get có một nguyên âm và một phụ âm cuối nên gấp đôi t: getting."),
    W(2, "Viết dạng đúng: Nam (study) ___ English every evening.", ["studies"], "Phụ âm + y đổi thế nào?", "Study có d đứng trước y nên đổi y thành i rồi thêm -es: studies."),
    C(2, "Chọn câu trả lời đúng: “Do you like making dollhouses?”", "Yes, I do.", ["Yes, I like.", "Yes, I am.", "Yes, you do."], "Trả lời ngắn dùng lại trợ động từ của câu hỏi.", "Câu hỏi có Do you nên trả lời Yes, I do."),
    T(2, "Câu “She always is happy” đặt trạng từ always đúng chỗ.", false, "Trạng từ tần suất đứng trước hay sau be?", "Trạng từ tần suất đứng sau be: She is always happy."),
    S(2, "Nghe câu rồi chọn: Tom thích làm gì?", "Tom doesn’t like jogging, but he loves making models.", "làm mô hình", ["chạy bộ", "làm vườn", "cưỡi ngựa"], "Chú ý phần sau từ but.", "Câu đọc nói Tom không thích jogging nhưng rất thích making models, tức là làm mô hình."),

    C(3, "Tìm câu SAI.", "Does he collects coins?", ["Does he collect coins?", "He collects coins.", "He doesn’t collect coins."], "Kiểm tra động từ đứng sau does.", "Có Does thì động từ chính để nguyên: Does he collect coins?"),
    C(3, "Bea needs a hobby that costs nothing and keeps her fit. She should try ___.", "jogging", ["collecting old coins", "making expensive models", "buying dollhouses"], "Tìm hoạt động vừa miễn phí vừa vận động.", "Chạy bộ không tốn tiền và giúp cơ thể khỏe (keeps her fit). Ba việc còn lại tốn tiền và ít vận động."),
    W(3, "Tìm từ sai và viết lại cho đúng (một từ): My cousin enjoy playing chess.", ["enjoys"], "My cousin là một người.", "My cousin là số ít nên enjoy phải thêm -s: enjoys."),
    W(3, "Điền MỘT từ: These old stamps belong ___ my uncle.", ["to"], "Cụm “thuộc về”.", "Belong to: thuộc về. Những con tem này là của chú tớ."),
    O(3, "Bạn thân của cậu có đi bơi mỗi ngày không?", "Does your best friend go swimming every day?", "Câu hỏi bắt đầu bằng trợ động từ.", "Does + your best friend + go swimming + every day? Động từ go để nguyên vì đã có does."),
    W(3, "Chuyển sang phủ định, viết cả câu: He plays the guitar.", ["He doesn't play the guitar", "He does not play the guitar"], "Thêm doesn’t và sửa động từ.", "He doesn’t play the guitar. Có doesn’t nên plays trở về play."),
    M(3, "Câu nào viết đúng? Chọn tất cả.", ["Mum loves cooking.", "We don’t enjoy fishing."], ["Dad hates cook.", "She like swimming."], "Kiểm tra -s của động từ và V-ing.", "Dad hates cooking (thiếu -ing). She likes swimming (thiếu -s). Hai câu còn lại đúng."),
    C(3, "Mai: “I have a new hobby. I do yoga.” – Lan: “___”", "That sounds great! How often do you do it?", ["Yes, I do.", "No, it isn’t.", "I’m from Hue."], "Tìm câu đáp phù hợp với tin vui của Mai.", "Khen That sounds great rồi hỏi How often (bao lâu một lần) là tự nhiên. Các câu kia không đáp lại điều Mai nói."),

    W(4, "Viết lại câu bằng LIKE, giữ nguyên nghĩa: Jogging is my mother’s hobby. → My mother ___.", ["likes jogging", "My mother likes jogging"], "Bắt đầu bằng My mother, sau like là V-ing.", "My mother likes jogging. Chủ ngữ số ít nên likes; hoạt động để dạng V-ing."),
    W(4, "Đặt câu hỏi cho phần in đậm: She does yoga <b>every morning</b>. (When)", ["When does she do yoga"], "When + does + S + V?", "When does she do yoga? Động từ chính là do nên phải giữ lại sau does she."),
    ...R("Duy’s hobby", "Duy is thirteen. His hobby is making model bridges. He uses cardboard, glue and old chopsticks, so it does not cost much. He usually works on his models on Saturday afternoons. A small bridge takes him about three weeks. At first his bridges often broke, but Duy did not give up. Now he is more patient, and he can make strong bridges. His father sometimes helps him cut the cardboard. Duy wants to be an engineer.", [
      C(4, "Why is Duy’s hobby cheap?", "He uses simple and old things.", ["His father sells cardboard.", "He makes only one bridge a year.", "He buys models in shops."], "Tìm câu có “does not cost much”.", "Bài viết: He uses cardboard, glue and old chopsticks, so it does not cost much. Đó là đồ đơn giản, đồ cũ."),
      C(4, "What has the hobby taught Duy?", "to be patient", ["to cook with chopsticks", "to sell bridges", "to get up early"], "Đọc phần Now he is ...", "Bài viết: Now he is more patient. Sở thích này dạy Duy tính kiên nhẫn."),
      T(4, "Duy’s first bridges were very strong.", false, "Đọc câu bắt đầu bằng At first.", "Bài viết: At first his bridges often broke, nghĩa là lúc đầu cầu hay gãy."),
      W(4, "Điền MỘT từ lấy từ bài: Duy hopes to become an ___.", ["engineer"], "Đọc câu cuối.", "Câu cuối: Duy wants to be an engineer (kĩ sư).")])
  ]);

  add("e-health", [
    C(1, "“Sunburn” là gì?", "cháy nắng", ["nứt nẻ", "mụn", "cảm cúm"], "Sun là mặt trời, burn là cháy.", "Sun + burn = sunburn: da bị cháy nắng."),
    C(1, "My lips are dry and ___ in winter.", "chapped", ["dim", "fit", "healthy"], "Môi khô vào mùa đông thì bị gì?", "Chapped là nứt nẻ, dùng cho môi, da khô. Dim là thiếu sáng."),
    C(1, "Don’t read in ___ light. It’s bad for your eyes.", "dim", ["bright", "fresh", "clean"], "Loại ánh sáng nào hại mắt?", "Dim light là ánh sáng mờ, hại mắt. Bright là sáng rõ."),
    C(1, "Đâu là chủ ngữ trong câu “My sister drinks milk every day”?", "My sister", ["drinks", "milk", "every day"], "Ai uống sữa?", "Người thực hiện hành động là My sister. Milk là tân ngữ, every day là trạng ngữ."),
    S(1, "Nghe rồi chọn từ em nghe được.", "vitamin", "vitamin", ["virus", "avoid", "fat"], "Từ có ba âm tiết.", "Từ được đọc là vitamin /ˈvɪtəmɪn/."),
    T(1, "“Tofu” làm từ đậu nành.", true, "Đậu nành là soybean.", "Tofu là đậu phụ, làm từ soybeans (đậu nành)."),
    C(1, "Từ nào có phần gạch chân đọc là /v/?", "a<u>v</u>oid", ["co<u>ff</u>ee", "<u>ph</u>oto", "lau<u>gh</u>"], "Ff, ph, gh thường đọc /f/.", "Avoid đọc /əˈvɔɪd/. Ff, ph trong photo và gh trong laugh đều đọc /f/."),
    M(1, "Những gì tốt cho sức khỏe? Chọn tất cả.", ["eating vegetables", "doing exercise", "drinking water"], ["staying up late", "eating a lot of fast food"], "Loại thói quen xấu.", "Ăn rau, tập thể dục, uống nước là thói quen tốt. Thức khuya và ăn nhiều đồ ăn nhanh là thói quen xấu."),
    C(1, "___ more fruit and vegetables.", "Eat", ["Eating", "Eats", "To eat"], "Câu khuyên bắt đầu bằng động từ nguyên mẫu.", "Câu mệnh lệnh dùng động từ nguyên mẫu: Eat."),

    C(2, "Câu nào là câu đơn?", "My father and I ride bikes.", ["I ride a bike and my father walks.", "I was tired, so I went to bed.", "She sings but he dances."], "Đếm số cặp chủ ngữ và động từ.", "My father and I là MỘT chủ ngữ (hai người cùng làm một việc). Ba câu kia đều có hai cặp chủ ngữ, động từ."),
    O(2, "Mẹ tớ nấu bữa tối mỗi ngày.", "My mother cooks dinner every day.", "Chủ ngữ, động từ, tân ngữ, trạng ngữ.", "S: My mother, V: cooks, O: dinner, trạng ngữ: every day."),
    C(2, "Trong câu “The children play football in the park”, “in the park” là gì?", "trạng ngữ chỉ nơi chốn", ["chủ ngữ", "tân ngữ", "động từ"], "Cụm này trả lời câu hỏi “ở đâu?”.", "In the park cho biết ở đâu nên là trạng ngữ chỉ nơi chốn."),
    C(2, "You should wear a hat and ___ before going to the beach.", "put on suncream", ["take eye drops", "eat tofu", "have acne"], "Cần gì để khỏi cháy nắng?", "Suncream là kem chống nắng. Đi biển cần bôi để tránh sunburn."),
    C(2, "Avoid ___ sweets before bedtime.", "eating", ["eat", "to eat", "eats"], "Avoid đi với dạng nào?", "Avoid + V-ing: avoid eating."),
    C(2, "Drink ___ water and ___ cola.", "more ... less", ["less ... more", "more ... more", "many ... few"], "Nên thêm cái nào, bớt cái nào?", "Nước lọc tốt nên uống nhiều hơn (more), nước ngọt nên bớt (less). Hai danh từ này không đếm được nên không dùng many, few."),
    W(2, "Điền từ: Oranges have a lot of ___ C.", ["vitamin", "vitamins"], "Chất có nhiều trong cam.", "Cam có nhiều vitamin C."),
    T(2, "Câu “Is raining now.” là câu đúng.", false, "Câu tiếng Anh cần chủ ngữ.", "Thiếu chủ ngữ. Nói về thời tiết phải có It: It is raining now."),
    S(2, "Nghe rồi chọn: người nói khuyên điều gì?", "Your eyes look tired. Don’t use the computer for too long.", "Đừng dùng máy tính quá lâu", ["Hãy uống nhiều nước", "Hãy bôi kem chống nắng", "Đừng thức khuya"], "Nghe phần sau Don’t.", "Câu đọc: Don’t use the computer for too long, nghĩa là đừng dùng máy tính quá lâu."),
    C(2, "I ___ and brush my teeth before breakfast.", "wash my face", ["my face wash", "washing my face", "washes my face"], "Động từ đứng trước tân ngữ, chủ ngữ là I.", "I đi với wash (không thêm -es), tân ngữ my face đứng sau."),

    O(3, "Rau xanh cho chúng ta nhiều vitamin.", "Green vegetables give us a lot of vitamins.", "Give + ai + cái gì.", "S: Green vegetables, V: give, rồi us và a lot of vitamins."),
    W(3, "Sửa câu, viết cả câu: I eat every morning an egg.", ["I eat an egg every morning", "Every morning I eat an egg", "Every morning, I eat an egg"], "Tân ngữ đứng ngay sau động từ.", "I eat an egg every morning. Tân ngữ an egg đứng sát eat, thời gian để cuối câu."),
    C(3, "A: “I have acne on my face.” – B: “___”", "Wash your face twice a day and don’t touch it.", ["Eat more sweets and stay up late.", "You’re welcome.", "Yes, I have."], "Tìm lời khuyên hợp lí cho người bị mụn.", "Rửa mặt ngày hai lần và không sờ tay lên mặt là lời khuyên hợp lí cho người bị mụn."),
    M(3, "Câu nào là câu đơn? Chọn tất cả.", ["Tom and Ann eat breakfast at 6.30.", "She gets up and does yoga."], ["Tom eats eggs, but Ann eats noodles.", "I’m full, so I stop eating."], "Hai động từ chung một chủ ngữ vẫn là câu đơn.", "Hai câu đầu chỉ có một chủ ngữ. Hai câu có but, so nối hai mệnh đề, mỗi mệnh đề có chủ ngữ riêng."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Fast food is not ___ . (HEALTH)", ["healthy"], "Sau is not cần tính từ.", "Health là danh từ, healthy là tính từ. Sau be mô tả thức ăn cần tính từ healthy."),
    C(3, "She keeps ___ by swimming three times a week.", "fit", ["fitly", "fat", "fits"], "Keep + tính từ.", "Keep fit: giữ người khỏe khoắn. Sau keep là tính từ."),
    W(3, "Điền MỘT từ: Smoking is bad ___ your health.", ["for"], "Bad và good đi với giới từ nào khi nói về sức khỏe?", "Good for / bad for: tốt cho / hại cho."),
    C(3, "Tìm câu SAI.", "The boy tired is.", ["The boy is tired.", "The tired boy is sleeping.", "The boy looks tired."], "Be đứng trước hay sau tính từ?", "Thứ tự đúng: chủ ngữ + be + tính từ: The boy is tired."),

    W(4, "Nối thành MỘT câu đơn: Nam plays sports. Minh plays sports. → Nam and Minh ___.", ["play sports", "Nam and Minh play sports"], "Hai người là số nhiều.", "Nam and Minh play sports. Chủ ngữ là hai người nên play không thêm -s."),
    W(4, "Viết lại, giữ nguyên nghĩa: You shouldn’t stay up late. → Don’t ___.", ["stay up late", "Don't stay up late"], "Don’t + động từ nguyên mẫu.", "Don’t stay up late. Shouldn’t và Don’t đều khuyên không nên làm."),
    ...R("A tired student", "Quan is in Grade 7. Last month he often felt tired at school. He went to bed at midnight because he played games on his phone. He had no time for breakfast, and he ate instant noodles for lunch. His mother took him to see a doctor. The doctor said Quan was not ill, but his habits were bad. Now Quan goes to bed at ten. He has eggs or porridge every morning, and he walks to school with his sister. He feels much better.", [
      C(4, "Why did Quan go to bed so late?", "He played games on his phone.", ["He did a lot of homework.", "He was ill.", "He cooked noodles."], "Tìm từ because.", "Bài viết: He went to bed at midnight because he played games on his phone."),
      C(4, "What did the doctor say?", "Quan’s habits were not good.", ["Quan had a serious disease.", "Quan needed eye drops.", "Quan should stop walking."], "Đọc câu có The doctor said.", "Bác sĩ nói Quan không ốm, nhưng thói quen của bạn ấy xấu."),
      T(4, "Quan has breakfast every day now.", true, "Đọc phần từ Now.", "Bài viết: He has eggs or porridge every morning, tức là sáng nào cũng ăn."),
      C(4, "Which is the best title for the passage?", "Good habits make a difference", ["How to play phone games", "Quan’s new school", "A trip to the hospital with friends"], "Ý chính nói về điều gì thay đổi?", "Bài kể Quan mệt vì thói quen xấu và khỏe lên khi đổi thói quen, nên tiêu đề về thói quen tốt là hợp nhất.")])
  ]);

  add("e-community", [
    C(1, "“Donate” nghĩa là gì?", "quyên góp", ["trồng cây", "dạy kèm", "nhặt rác"], "Donate clothes, donate books.", "Donate là tặng, quyên góp. Trồng cây là plant trees, dạy kèm là tutor."),
    C(1, "People who have no home are ___ people.", "homeless", ["elderly", "proud", "rural"], "Đuôi -less nghĩa là “không có”.", "Home + less = homeless: không có nhà. Elderly là cao tuổi."),
    C(1, "We ___ trees last Sunday.", "planted", ["plant", "plants", "are planting"], "Last Sunday là quá khứ.", "Last Sunday chỉ quá khứ nên dùng planted."),
    C(1, "She ___ at home yesterday.", "was", ["were", "is", "did"], "She trong quá khứ đi với was hay were?", "She đi với was ở quá khứ."),
    S(1, "Nghe rồi chọn từ em nghe được.", "volunteer", "volunteer", ["community", "orphanage", "teenager"], "Từ nhấn âm cuối.", "Từ được đọc là volunteer /ˌvɒlənˈtɪə/, nhấn âm cuối."),
    W(1, "Viết dạng quá khứ của “go”.", ["went"], "Động từ bất quy tắc.", "Go là động từ bất quy tắc: go → went."),
    T(1, "Quá khứ của “teach” là “teached”.", false, "Teach là động từ bất quy tắc.", "Teach → taught, không thêm -ed."),
    C(1, "Did you ___ the club last year?", "join", ["joined", "joins", "joining"], "Đã có did rồi.", "Sau did, động từ để nguyên mẫu: join."),
    M(1, "Đâu là việc phục vụ cộng đồng? Chọn tất cả.", ["picking up litter", "tutoring younger children", "donating old books"], ["playing games at home", "buying new clothes"], "Việc nào giúp người khác hoặc môi trường?", "Nhặt rác, dạy kèm, tặng sách đều giúp cộng đồng. Hai việc còn lại chỉ cho riêng mình."),

    C(2, "Từ nào có đuôi -ed đọc là /ɪd/?", "donated", ["helped", "cleaned", "watched"], "Tìm động từ kết thúc bằng âm /t/ hoặc /d/.", "Donate kết thúc bằng âm /t/ nên -ed đọc /ɪd/. Helped, watched đọc /t/; cleaned đọc /d/."),
    C(2, "Từ nào có đuôi -ed đọc là /t/?", "picked", ["played", "needed", "recycled"], "Âm cuối nào không rung cổ?", "Pick kết thúc bằng /k/ (không rung) nên đọc /t/. Played, recycled đọc /d/; needed đọc /ɪd/."),
    C(2, "They ___ go to the nursing home last week. It was closed.", "didn’t", ["don’t", "weren’t", "wasn’t"], "Go là động từ thường, thời gian là quá khứ.", "Phủ định quá khứ của động từ thường: didn’t + go."),
    W(2, "Viết dạng đúng: The students (give) ___ warm clothes to poor families last winter.", ["gave"], "Give là động từ bất quy tắc.", "Last winter là quá khứ: give → gave."),
    W(2, "Viết dạng đúng: Our class (stop) ___ using plastic bags two years ago.", ["stopped"], "Một nguyên âm, một phụ âm cuối thì gấp đôi.", "Stop gấp đôi p rồi thêm -ed: stopped."),
    O(2, "Bọn tớ đã nhặt rác trên bãi biển.", "We picked up litter on the beach.", "Pick up litter là cụm động từ.", "We + picked up + litter + on the beach.", ["We picked litter up on the beach."]),
    C(2, "Lan ___ two children in her street. She helps them with maths.", "tutors", ["donates", "recycles", "exchanges"], "Giúp các em học toán là việc gì?", "Tutor nghĩa là dạy kèm, hợp với helps them with maths."),
    C(2, "We visited the orphanage three days ___.", "ago", ["last", "next", "since"], "Từ nào đứng sau khoảng thời gian?", "Three days ago: ba ngày trước. Last đứng trước danh từ thời gian: last week."),
    S(2, "Nghe rồi chọn: họ đã làm gì?", "Last Saturday, we cooked lunch for homeless people.", "nấu bữa trưa cho người vô gia cư", ["trồng cây trong công viên", "tặng sách cho trẻ em", "thăm viện dưỡng lão"], "Nghe động từ sau we.", "Câu đọc: we cooked lunch for homeless people, tức là nấu bữa trưa cho người vô gia cư."),
    T(2, "Câu “Were they tired after the trip?” là đúng ngữ pháp.", true, "Tired là tính từ.", "Tired là tính từ nên dùng be; they đi với were. Câu hỏi đưa Were lên đầu."),

    O(3, "Hè trước cậu có tham gia hoạt động tình nguyện nào không?", "Did you join any volunteer activities last summer?", "Bắt đầu bằng Did.", "Did + you + join + any volunteer activities + last summer? Join để nguyên vì đã có did."),
    W(3, "Chuyển sang phủ định, viết cả câu: They sent food to the village.", ["They didn't send food to the village", "They did not send food to the village"], "Sent là quá khứ của send.", "They didn’t send food to the village. Có didn’t thì sent trở về send."),
    C(3, "Tìm câu SAI.", "Did she was happy?", ["Was she happy?", "She wasn’t happy.", "Did she look happy?"], "Was, were có dùng với did không?", "Was là be nên không dùng thêm did. Câu đúng: Was she happy?"),
    W(3, "Dùng dạng đúng: We had many useful ___ last term. (ACTIVE)", ["activities"], "Cần danh từ số nhiều sau many.", "Many đi với danh từ số nhiều. Active (tính từ) → activity → activities."),
    C(3, "A: “Our club collected 200 books for village children.” – B: “___”", "Great work! You must feel proud.", ["No, thanks.", "I’m sorry to hear that.", "Never mind."], "Đây là tin tốt.", "Nghe tin tốt thì khen và chia vui. I’m sorry to hear that chỉ dùng cho tin buồn."),
    W(3, "Điền dạng đúng: When we (arrive) ___ , the children were very happy.", ["arrived"], "Vế kia dùng were.", "Vế sau ở quá khứ (were) nên arrive cũng ở quá khứ: arrived."),
    M(3, "Câu nào đúng? Chọn tất cả.", ["He taught us to swim.", "I didn’t see her."], ["We buyed a cake.", "She didn’t came."], "Kiểm tra bất quy tắc và didn’t.", "Buy → bought. Sau didn’t dùng come. Hai câu còn lại đúng."),
    C(3, "The river was full of rubbish, ___ we decided to clean it.", "so", ["but", "because", "or"], "Vế sau là kết quả.", "Sông đầy rác nên bọn tớ quyết định dọn: so chỉ kết quả."),

    W(4, "Đặt câu hỏi cho phần in đậm: They planted trees <b>last month</b>. (When)", ["When did they plant trees"], "When + did + S + V?", "When did they plant trees? Có did nên planted trở về plant."),
    W(4, "Viết lại dùng START: The project began in 2021. → The project ___ in 2021.", ["started", "The project started in 2021"], "Began là quá khứ của begin.", "Began và started cùng nghĩa “bắt đầu”, cùng ở quá khứ."),
    ...R("The Green Bottle Club", "Last year, five students at my school started the Green Bottle Club. At first, only ten people came. We asked our classmates to bring empty plastic bottles to school every Friday. We washed the bottles, cut them and made flowerpots. In May, we sold 120 flowerpots at the school fair. We used the money to buy notebooks for children in a mountainous village. We also visited the village and played board games with the children. The trip was long and we were tired, but nobody complained.", [
      C(4, "What did the club make from the bottles?", "flowerpots", ["notebooks", "board games", "schoolbags"], "Tìm câu có made.", "Bài viết: We washed the bottles, cut them and made flowerpots (chậu hoa)."),
      C(4, "How did the club get money?", "They sold things at the school fair.", ["Their parents gave it.", "They sold empty bottles.", "The village paid them."], "Đọc câu có In May.", "Họ bán 120 chậu hoa ở hội chợ của trường, không phải bán chai không."),
      T(4, "The club was large from the beginning.", false, "At first có bao nhiêu người?", "At first, only ten people came: lúc đầu chỉ có mười người."),
      C(4, "“Nobody complained” cho biết điều gì?", "Mọi người mệt nhưng vẫn vui lòng làm", ["Không ai đi chuyến đó", "Mọi người đòi về sớm", "Không ai mệt"], "Complain là phàn nàn.", "Complain là phàn nàn. Họ mệt (tired) nhưng không ai phàn nàn, tức là vẫn vui lòng.")])
  ]);

  add("e-music", [
    C(1, "“Portrait” là gì?", "bức chân dung", ["phong cảnh", "con rối", "bài quốc ca"], "Tranh vẽ mặt một người.", "Portrait là tranh hoặc ảnh chân dung một người."),
    C(1, "A person who writes music is a ___.", "composer", ["character", "puppet", "gallery"], "Người soạn nhạc.", "Composer là nhà soạn nhạc, từ động từ compose."),
    C(1, "You can see paintings in an art ___.", "gallery", ["anthem", "concert", "instrument"], "Nơi trưng bày tranh.", "Art gallery là phòng tranh. Concert là buổi hòa nhạc."),
    C(1, "Your phone is different ___ mine.", "from", ["with", "as", "like"], "Different đi với giới từ nào?", "Different luôn đi với from."),
    C(1, "Mai is as ___ as her sister.", "tall", ["taller", "tallest", "more tall"], "Giữa as ... as là tính từ gốc.", "As + tính từ gốc + as: as tall as."),
    S(1, "Nghe rồi chọn từ em nghe được.", "concert", "concert", ["compose", "control", "country"], "Từ này nhấn âm đầu.", "Từ được đọc là concert /ˈkɒnsət/, buổi hòa nhạc."),
    T(1, "“Water puppetry” là múa rối nước.", true, "Puppet là con rối.", "Water (nước) + puppetry (nghệ thuật múa rối) là múa rối nước."),
    C(1, "He is ___ his father. They both have big brown eyes.", "like", ["likes", "as", "same"], "Cần từ nghĩa là “giống như”, đứng sau is.", "Be like: giống như. Likes là động từ “thích”, không đứng sau is."),
    M(1, "Từ nào thuộc về âm nhạc? Chọn tất cả.", ["anthem", "composer", "folk music"], ["sculpture", "portrait"], "Loại từ thuộc mĩ thuật.", "Anthem (quốc ca), composer, folk music thuộc âm nhạc. Sculpture và portrait thuộc mĩ thuật."),

    C(2, "Từ nào có phần gạch chân đọc là /ʒ/?", "televi<u>si</u>on", ["exhibi<u>ti</u>on", "<u>sh</u>ow", "musi<u>ci</u>an"], "/ʒ/ rung cổ họng.", "Television đọc /ˈtelɪvɪʒn/. Exhibition, show, musician đều có /ʃ/."),
    C(2, "“This song isn’t as good as that one” nghĩa là gì?", "Bài kia hay hơn", ["Bài này hay hơn", "Hai bài hay như nhau", "Cả hai bài đều dở"], "Not as ... as: bên trước kém bên sau.", "Not as good as: không hay bằng. Vậy that one hay hơn."),
    C(2, "I prefer ___ to ___.", "drawing ... singing", ["draw ... sing", "drawing ... sing", "to draw ... to singing"], "Hai bên của prefer ... to ... phải cùng dạng.", "Prefer V-ing to V-ing: thích vẽ hơn hát."),
    O(2, "Bức tranh này đẹp bằng bức kia.", "This picture is as beautiful as that one.", "is + as + tính từ + as.", "This picture + is + as beautiful as + that one."),
    W(2, "Dùng dạng đúng: Their ___ last night was wonderful. (PERFORM)", ["performance"], "Sau their cần danh từ.", "Perform là động từ, performance là danh từ: buổi biểu diễn."),
    W(2, "Điền MỘT từ: Rock music is not the same; it is ___ from folk music.", ["different"], "Not the same nghĩa là khác.", "Not the same = different. Different from: khác với."),
    C(2, "Water puppetry ___ in the villages of northern Viet Nam.", "originated", ["performed", "composed", "preferred"], "Từ nghĩa là “bắt nguồn”.", "Originate: bắt nguồn. Múa rối nước bắt nguồn từ các làng ở miền Bắc."),
    T(2, "Câu “He is as good as at drawing his brother” đúng thứ tự.", false, "Thử đặt at drawing vào đúng chỗ.", "Câu đúng: He is as good at drawing as his brother."),
    S(2, "Nghe rồi chọn: ai hát hay hơn?", "Linh isn’t as good at singing as Hoa.", "Hoa", ["Linh", "Hai bạn như nhau", "Không ai hát được"], "Isn’t as good as: kém hơn.", "Linh isn’t as good as Hoa nghĩa là Linh hát không hay bằng Hoa, vậy Hoa hát hay hơn."),
    C(2, "The dan bau is a traditional Vietnamese musical ___.", "instrument", ["performance", "exhibition", "anthem"], "Đàn bầu là một loại nhạc ...", "Musical instrument: nhạc cụ."),

    C(3, "Tìm câu SAI.", "My bag is as heavier as yours.", ["My bag is as heavy as yours.", "My bag is like yours.", "My bag is different from yours."], "Xem tính từ nằm giữa as ... as.", "Giữa as ... as dùng tính từ gốc heavy, không dùng heavier."),
    W(3, "Viết lại, giữ nguyên nghĩa: The guitar is cheaper than the piano. → The guitar isn’t as ___ as the piano.", ["expensive"], "Trái nghĩa của cheap.", "Rẻ hơn = không đắt bằng: isn’t as expensive as."),
    O(3, "Gu âm nhạc của tớ khác của bố mẹ.", "My taste in music is different from my parents’ taste.", "Taste in music: gu âm nhạc.", "My taste in music + is different from + my parents’ taste."),
    C(3, "A: “Shall we go to the art exhibition on Sunday?” – B: “___”", "I’d love to. What time shall we meet?", ["Yes, I did.", "It was painted in 1990.", "No, it isn’t as big."], "Đây là lời rủ.", "Lời rủ Shall we ... thì đáp I’d love to rồi hỏi giờ hẹn."),
    M(3, "Câu nào có nghĩa “Hoa cao hơn Lan”? Chọn tất cả.", ["Lan isn’t as tall as Hoa.", "Hoa is taller than Lan."], ["Hoa isn’t as tall as Lan.", "Hoa is as tall as Lan."], "Not as ... as: người đứng trước thấp hơn.", "Lan isn’t as tall as Hoa: Lan thấp hơn, tức Hoa cao hơn. Câu Hoa is as tall as Lan là bằng nhau."),
    W(3, "Dùng dạng đúng: He bought a new camera because he loves ___. (PHOTO)", ["photography"], "Môn nghệ thuật chụp ảnh.", "Photography là nhiếp ảnh. Photo là một tấm ảnh."),
    C(3, "In a water puppet show, artists stand in the water behind a screen and ___ the puppets.", "control", ["compose", "prefer", "paint on"], "Họ làm gì để rối cử động?", "Control: điều khiển. Nghệ sĩ đứng sau màn và điều khiển con rối."),
    W(3, "Tìm từ sai và viết từ đúng: Her voice sounds as an angel’s.", ["like"], "“Nghe như ...” dùng từ nào?", "Sounds like + danh từ: nghe như. As cần có cặp as ... as."),

    W(4, "Viết lại bằng AS ... AS: Nam is 1.6 m tall. Phong is 1.6 m tall. → Nam is ___ Phong.", ["as tall as", "Nam is as tall as Phong"], "Hai bạn cao bằng nhau.", "Cùng cao 1,6 m nên Nam is as tall as Phong."),
    W(4, "Viết lại, giữ nguyên nghĩa: My painting is not the same as Hoa’s. → My painting is ___ Hoa’s.", ["different from", "My painting is different from Hoa's"], "Not the same as = ...", "Not the same as = different from."),
    ...R("Two sisters", "Vy and My are twins, but their hobbies are different. Vy loves music. She plays the violin and practises for an hour a day. She has performed at school three times. My is not as patient as her sister, so she gave up the piano after two weeks. However, she draws very well. Her portrait of their grandfather was in the school exhibition last month, and many people stopped to look at it. Vy says she cannot draw a cat. My says her sister’s violin sounds like a bird. They are proud of each other.", [
      C(4, "Why did My stop learning the piano?", "She was not patient enough.", ["The piano was too expensive.", "Her sister was angry.", "She had no teacher."], "Tìm câu có gave up.", "Bài viết: My is not as patient as her sister, so she gave up the piano. Cô bé thiếu kiên nhẫn."),
      C(4, "Who was in My’s portrait?", "her grandfather", ["her sister", "a cat", "a violin teacher"], "Tìm từ portrait.", "Her portrait of their grandfather: bức chân dung vẽ ông."),
      T(4, "Vy is better at drawing than My.", false, "Vy nói gì về việc vẽ mèo?", "Vy không vẽ nổi con mèo, còn My vẽ rất đẹp, nên câu này sai."),
      C(4, "What is the main idea?", "The twins are different, but they admire each other.", ["Twins always like the same things.", "Music is more useful than art.", "My wants to be like Vy."], "Đọc câu đầu và câu cuối.", "Câu đầu nói hai chị em khác nhau về sở thích, câu cuối nói họ tự hào về nhau.")])
  ]);

  add("e-food", [
    C(1, "“Beef” là loại thịt nào?", "thịt bò", ["thịt lợn", "thịt gà", "thịt cừu"], "Phở bò là pho with beef.", "Beef là thịt bò. Thịt lợn là pork."),
    C(1, "A list of ingredients and steps to cook a dish is a ___.", "recipe", ["sauce", "teaspoon", "pancake"], "Muốn nấu món mới, em cần đọc gì?", "Recipe là công thức nấu ăn, gồm nguyên liệu và các bước."),
    C(1, "There ___ some milk in the fridge.", "is", ["are", "am", "be"], "Milk đếm được không?", "Milk không đếm được nên dùng is."),
    C(1, "How ___ eggs do you need?", "many", ["much", "long", "old"], "Eggs đếm được.", "Eggs là danh từ đếm được số nhiều nên dùng How many."),
    S(1, "Nghe rồi chọn từ em nghe được.", "noodles", "noodles", ["onion", "omelette", "lemonade"], "Âm đầu là /n/.", "Từ được đọc là noodles /ˈnuːdlz/: mì, bún, phở."),
    T(1, "“Rice” là danh từ không đếm được.", true, "Có nói “two rices” khi chỉ cơm không?", "Rice (cơm, gạo) không đếm được. Muốn đếm phải nói two bowls of rice."),
    C(1, "Từ nào có nguyên âm dài /ɔː/?", "pork", ["hot", "pot", "bottle"], "Nhìn chữ or.", "Pork đọc /pɔːk/. Hot, pot, bottle đều có /ɒ/ ngắn."),
    M(1, "Từ nào chỉ đồ uống? Chọn tất cả.", ["green tea", "lemonade", "mineral water"], ["butter", "flour"], "Butter là bơ, flour là bột mì.", "Trà xanh, nước chanh, nước khoáng là đồ uống. Bơ và bột mì là nguyên liệu nấu ăn."),
    C(1, "I’d like ___ orange juice, please.", "some", ["a", "an", "many"], "Juice không đếm được.", "Juice không đếm được nên không dùng a, an, many. Some: một ít."),

    C(2, "How ___ sugar do you want in your tea?", "much", ["many", "a lot", "some"], "Sugar đếm được không?", "Sugar không đếm được nên dùng How much."),
    C(2, "There are ___ people in the restaurant tonight. We can’t find a table.", "a lot of", ["much", "a", "any"], "Đông đến mức không có bàn.", "A lot of dùng với danh từ số nhiều people. Much chỉ đi với danh từ không đếm được."),
    W(2, "Điền some hoặc any: There isn’t ___ butter left.", ["any"], "Câu phủ định.", "Câu phủ định dùng any: There isn’t any butter."),
    W(2, "Điền some hoặc any: Would you like ___ cake?", ["some"], "Đây là câu mời.", "Câu mời dùng some dù có dấu hỏi."),
    O(2, "Mẹ tớ mua hai chai dầu ăn.", "My mum bought two bottles of cooking oil.", "Mượn bottle để đếm dầu.", "Oil không đếm được nên đếm bằng bottle: two bottles of cooking oil."),
    C(2, "Heat the oil, then ___ the eggs until they are golden.", "fry", ["drink", "pour out", "freeze"], "Trứng làm nóng trong dầu là cách nấu nào?", "Fry là chiên, rán bằng dầu nóng."),
    C(2, "This soup is too ___. I need a glass of water.", "salty", ["sweetly", "salt", "recipe"], "Cần tính từ, liên quan đến khát nước.", "Salty là mặn, làm ta khát. Salt là danh từ (muối), không đứng sau too ở đây."),
    T(2, "Câu “There is a lot of tomatoes in the basket” đúng.", false, "Động từ theo danh từ tomatoes.", "Tomatoes là số nhiều nên phải dùng are: There are a lot of tomatoes."),
    S(2, "Nghe rồi chọn: cần bao nhiêu trứng?", "We need three eggs and some flour for the pancakes.", "ba quả", ["hai quả", "bốn quả", "không cần trứng"], "Nghe con số trước eggs.", "Câu đọc: We need three eggs, tức là ba quả."),
    C(2, "“What’s your favourite food?” – “___”", "Spring rolls, of course.", ["At seven o’clock.", "Two bowls.", "Yes, please."], "Câu hỏi về món yêu thích.", "What hỏi món gì nên trả lời tên món: Spring rolls."),

    C(3, "Tìm câu SAI.", "How many bread do you want?", ["How much bread do you want?", "How many loaves of bread do you want?", "I want some bread."], "Bread đếm được không?", "Bread không đếm được nên phải dùng How much, hoặc đếm bằng loaves."),
    W(3, "Điền MỘT từ: a ___ of rice (đồ đựng cơm khi ăn).", ["bowl"], "Cái bát tiếng Anh là gì?", "A bowl of rice: một bát cơm."),
    O(3, "Cần bao nhiêu nước cho món canh này?", "How much water do we need for this soup?", "How much đi liền với danh từ.", "How much water + do we need + for this soup? Water không đếm được nên dùng much."),
    W(3, "Sửa câu, viết cả câu: There are some milk on the table.", ["There is some milk on the table", "There's some milk on the table"], "Milk không đếm được.", "Milk không đếm được nên dùng is: There is some milk on the table."),
    M(3, "Chỗ trống nào điền được “a lot of”? Chọn tất cả.", ["We need ___ onions.", "She drinks ___ water."], ["I ate ___ egg.", "Is there ___ orange?"], "A lot of đi với số nhiều và danh từ không đếm được.", "Onions là số nhiều, water không đếm được nên dùng được. Egg và orange ở đây là số ít, cần an."),
    C(3, "Waiter: “Would you like anything to drink?” – You: “___”", "Can I have some lemonade, please?", ["I like beef noodles.", "It’s 30,000 dong.", "No, there isn’t."], "Người phục vụ hỏi về đồ uống.", "Lemonade là đồ uống; Can I have ... please là cách gọi món lịch sự."),
    C(3, "Which one is a possible first step for making an omelette?", "Beat two eggs in a bowl.", ["Serve it with rice.", "Fold it in half and put it on a plate.", "Eat it while it is hot."], "Việc nào phải làm trước khi rán?", "Phải đánh trứng (beat the eggs) trước. Gập lại, bày ra đĩa và ăn là các bước sau."),
    W(3, "Dùng dạng đúng: You can buy fresh ___ at the market. (TOMATO)", ["tomatoes"], "Tomato tận cùng là o.", "Số nhiều của tomato là tomatoes (thêm -es)."),

    W(4, "Đặt câu hỏi cho phần in đậm: I need <b>two kilos of</b> beef. (How)", ["How much beef do you need"], "Beef không đếm được.", "How much beef do you need? Beef không đếm được nên dùng much, dù câu trả lời có con số."),
    W(4, "Viết lại, giữ nguyên nghĩa: We have a lot of apples. → There ___ a lot of apples.", ["are", "There are a lot of apples"], "Apples là số nhiều.", "There are + danh từ số nhiều."),
    ...R("Bun cha for lunch", "On Sunday, my cousin Ben from Australia visited us in Ha Noi. My grandma wanted to cook bun cha for him. We went to the market early and bought some pork, a lot of fresh vegetables and two kilos of rice noodles. Grandma cut the pork and mixed it with fish sauce, sugar and onions. After an hour, my father grilled it outside. The smell was wonderful. Ben was not good at using chopsticks, so he used a fork. He ate three bowls and asked for the recipe. Grandma laughed and said, “The secret is good fish sauce.”", [
      C(4, "What did Grandma do first with the pork?", "She cut it.", ["She grilled it.", "She washed it with tea.", "She fried it."], "Đọc câu Grandma cut ...", "Bài viết: Grandma cut the pork and mixed it with fish sauce. Người nướng là bố."),
      C(4, "Why did Ben use a fork?", "Chopsticks were difficult for him.", ["There were no chopsticks.", "Grandma told him to.", "He didn’t like noodles."], "Tìm câu có so he used a fork.", "Ben was not good at using chopsticks: Ben dùng đũa chưa thạo."),
      T(4, "Ben enjoyed the meal.", true, "Ben ăn mấy bát?", "Ben ăn ba bát và xin công thức, chứng tỏ rất thích."),
      W(4, "Điền MỘT từ lấy từ bài: Grandma thinks good fish ___ makes the dish special.", ["sauce"], "Đọc câu nói cuối của bà.", "Bà nói: The secret is good fish sauce (nước mắm ngon).")])
  ]);

  add("e-school", [
    C(1, "“Laboratory” là phòng nào?", "phòng thí nghiệm", ["thư viện", "căng tin", "sân chơi"], "Nơi học Khoa học tự nhiên có dụng cụ.", "Laboratory (lab) là phòng thí nghiệm. Library là thư viện."),
    C(1, "You borrow books from the school ___.", "library", ["laboratory", "canteen", "gym"], "Nơi cho mượn sách.", "Library là thư viện, nơi mượn sách."),
    C(1, "The lesson starts ___ 7.15 a.m.", "at", ["on", "in", "to"], "7.15 là giờ.", "Trước giờ dùng at."),
    C(1, "We have English ___ Tuesday.", "on", ["at", "in", "by"], "Tuesday là thứ.", "Trước thứ trong tuần dùng on."),
    C(1, "My birthday is ___ June.", "in", ["on", "at", "of"], "June là tháng.", "Trước tháng dùng in. Nếu có ngày cụ thể mới dùng on."),
    S(1, "Nghe rồi chọn từ em nghe được.", "projector", "projector", ["project", "private", "playground"], "Từ có ba âm tiết.", "Từ được đọc là projector /prəˈdʒektə/: máy chiếu."),
    T(1, "“Gifted students” là học sinh có năng khiếu.", true, "Gift còn có nghĩa là năng khiếu.", "Gifted là có năng khiếu."),
    C(1, "There is a clock ___ the wall.", "on", ["in", "at", "under"], "Treo trên bề mặt tường.", "Bức tường là bề mặt nên dùng on."),
    M(1, "Đâu là nơi có trong trường học? Chọn tất cả.", ["playground", "canteen", "laboratory"], ["midterm", "projector"], "Loại từ không chỉ nơi chốn.", "Sân chơi, căng tin, phòng thí nghiệm là nơi chốn. Midterm là giữa kì, projector là máy chiếu."),

    C(2, "Từ nào có phần gạch chân đọc là /dʒ/?", "<u>g</u>ym", ["<u>g</u>ame", "tea<u>ch</u>er", "s<u>ch</u>ool"], "Tìm g đứng trước y.", "Gym đọc /dʒɪm/. Game có /ɡ/, teacher có /tʃ/, school có /k/."),
    C(2, "We don’t go to school ___ Sunday mornings.", "on", ["in", "at", "for"], "Có tên thứ đứng trước buổi.", "Buổi sáng thường dùng in, nhưng có Sunday đứng trước thì dùng on."),
    C(2, "My family lives ___ 25 Le Loi Street.", "at", ["in", "on", "to"], "Có số nhà cụ thể.", "Địa chỉ có số nhà dùng at."),
    W(2, "Điền giới từ: The students are doing an experiment ___ the lab.", ["in"], "Ở bên trong phòng.", "Phòng là không gian bên trong nên dùng in."),
    W(2, "Điền giới từ: The school was built ___ 1908.", ["in"], "1908 là năm.", "Trước năm dùng in."),
    O(2, "Phòng máy tính ở tầng một.", "The computer room is on the first floor.", "Tầng đi với on.", "On the first floor. Tầng nhà dùng giới từ on."),
    C(2, "Students must pass an ___ to study at this school.", "entrance exam", ["outdoor activity", "extra lunch", "school service"], "Cần đỗ gì để được vào trường?", "Entrance exam: kì thi đầu vào."),
    T(2, "Câu “See you on next Friday” đúng.", false, "Trước next có cần giới từ không?", "Không dùng giới từ trước next: See you next Friday."),
    S(2, "Nghe rồi chọn: buổi họp diễn ra khi nào?", "The meeting is at nine o’clock on Thursday morning.", "9 giờ sáng thứ Năm", ["9 giờ tối thứ Năm", "9 giờ sáng thứ Ba", "7 giờ sáng thứ Năm"], "Nghe giờ và tên thứ.", "At nine o’clock on Thursday morning: 9 giờ sáng thứ Năm. Thứ Ba là Tuesday."),
    C(2, "Chu Van An is one of the most ___ schools in Ha Noi. Everyone knows it.", "well-known", ["midterm", "extra", "outdoor"], "Everyone knows it nghĩa là gì?", "Ai cũng biết, tức là well-known: nổi tiếng."),

    W(3, "Điền giới từ: He was born ___ 2nd September 2013.", ["on"], "Có ngày cụ thể.", "Có ngày cụ thể thì dùng on, dù phía sau có tháng và năm."),
    C(3, "Tìm câu SAI.", "My class visited the museum in Monday.", ["We met at the school gate.", "There is a map on the wall.", "School starts in September."], "Kiểm tra giới từ trước thứ.", "Trước Monday phải dùng on: on Monday."),
    O(3, "Trường cậu có bao nhiêu học sinh?", "How many students are there in your school?", "How many + danh từ + are there.", "How many students + are there + in your school?"),
    W(3, "Dùng dạng đúng: Our school has modern ___ . (FACILITY)", ["facilities"], "Phụ âm + y khi chuyển sang số nhiều.", "Facility đổi y thành i rồi thêm -es: facilities."),
    C(3, "A: “How long does it take you to get to school?” – B: “___”", "About fifteen minutes by bike.", ["At fifteen past six.", "Two kilometres away.", "Yes, it does."], "How long hỏi về thời gian bao lâu.", "How long hỏi mất bao lâu nên trả lời khoảng thời gian: about fifteen minutes."),
    M(3, "Câu nào dùng giới từ đúng? Chọn tất cả.", ["I read at night.", "We play chess in the afternoon."], ["They arrive in noon.", "She studies on the evening."], "Nhớ: at noon, at night, in the evening.", "Noon đi với at, evening đi với in the. Hai câu còn lại đúng."),
    C(3, "The bus stop is ___ the school. You just need to cross the road.", "opposite", ["inside", "between", "under"], "Qua đường là đến.", "Opposite là đối diện. Between cần hai vật (between A and B)."),
    W(3, "Tìm từ sai và viết từ đúng: We celebrate Teachers’ Day in 20th November.", ["on"], "Có ngày cụ thể.", "20th November là ngày cụ thể nên dùng on, không dùng in."),

    W(4, "Đặt câu hỏi cho phần in đậm: The library is <b>on the second floor</b>. (Where)", ["Where is the library", "Where's the library"], "Where + is + S?", "Where is the library? Có be nên đảo is lên trước chủ ngữ."),
    W(4, "Viết lại, giữ nguyên nghĩa: Our school has 30 classrooms. → There ___.", ["are 30 classrooms in our school", "There are 30 classrooms in our school", "are thirty classrooms in our school", "There are thirty classrooms in our school"], "There are + số lượng + in ...", "There are 30 classrooms in our school. Classrooms là số nhiều nên dùng are."),
    ...R("A visit to a village school", "Last Friday, our class visited a small school in the mountains. We left at six in the morning and arrived at ten. The school has only four classrooms, but it is clean and full of flowers. There is no laboratory, so the students do simple experiments in the playground. In the library, there are about two hundred books on wooden shelves. We gave the school a projector and some English books. In the afternoon, we played tug of war together. My new friend Sua showed me his favourite place: a big tree behind the school, where he reads every day.", [
      C(4, "How long was the journey to the school?", "four hours", ["two hours", "six hours", "ten hours"], "Đi lúc sáu giờ, đến lúc mười giờ.", "Rời đi lúc 6 giờ, đến lúc 10 giờ: 10 − 6 = 4 giờ."),
      C(4, "Where do the students do experiments?", "in the playground", ["in the laboratory", "in the library", "behind the school"], "Tìm câu có experiments.", "Trường không có phòng thí nghiệm nên học sinh làm thí nghiệm ở sân chơi."),
      T(4, "Sua likes reading.", true, "Sua làm gì mỗi ngày dưới gốc cây?", "He reads every day: ngày nào Sua cũng đọc sách ở đó."),
      C(4, "Which gift helps teachers show pictures to the whole class?", "the projector", ["the English books", "the wooden shelves", "the flowers"], "Máy nào chiếu hình lên tường?", "Projector là máy chiếu, giúp cả lớp cùng xem hình.")])
  ]);
})();
/* Câu hỏi Tiếng Anh 7, Unit 7 đến 12. Cùng quy ước với phần Unit 1 đến 6. */
(() => {
  const { C, S, T, M, W, O, R, add } = window.NEM_TA_SOAN;

  add("e-traffic", [
    C(1, "“Pavement” là gì?", "vỉa hè", ["làn đường", "đường ray", "bãi đỗ xe"], "Nơi dành cho người đi bộ.", "Pavement là vỉa hè. Làn đường là lane."),
    C(1, "A person who walks in the street is a ___.", "pedestrian", ["passenger", "driver", "pilot"], "Người đi bộ.", "Pedestrian là người đi bộ. Passenger là hành khách ngồi trên xe."),
    C(1, "You must wear a ___ when you ride a motorbike.", "helmet", ["seatbelt", "lane", "signal"], "Thứ bảo vệ đầu.", "Helmet là mũ bảo hiểm. Seatbelt là đai an toàn trong ô tô."),
    C(1, "How ___ is it from your house to school?", "far", ["long", "much", "often"], "Hỏi khoảng cách.", "How far hỏi khoảng cách bao xa."),
    C(1, "___ is about 2 km from here to the zoo.", "It", ["This place", "There", "That"], "Chủ ngữ quen thuộc khi nói khoảng cách.", "Nói khoảng cách dùng It làm chủ ngữ."),
    C(1, "You should ___ carefully.", "drive", ["to drive", "driving", "drives"], "Sau should là nguyên mẫu.", "Should + động từ nguyên mẫu không to: should drive."),
    S(1, "Nghe rồi chọn từ em nghe được.", "traffic jam", "traffic jam", ["traffic light", "road sign", "train station"], "Nghe từ thứ hai.", "Cụm được đọc là traffic jam: tắc đường."),
    T(1, "Đèn đỏ thì người lái xe phải dừng lại: “Stop when the light is red.”", true, "Red là màu đỏ.", "Red là đỏ, stop là dừng. Câu nói đúng luật giao thông."),
    M(1, "Đâu là phương tiện giao thông? Chọn tất cả.", ["plane", "bus", "boat"], ["lane", "pavement"], "Lane và pavement là phần của con đường.", "Máy bay, xe buýt, thuyền là phương tiện. Lane là làn đường, pavement là vỉa hè."),

    C(2, "Từ nào có phần gạch chân đọc là /eɪ/?", "pl<u>a</u>ne", ["b<u>i</u>ke", "fl<u>y</u>", "l<u>i</u>ght"], "Âm giống “ây”.", "Plane đọc /pleɪn/. Bike, fly, light đều có /aɪ/."),
    C(2, "You ___ use your phone while you are cycling. It’s dangerous.", "shouldn’t", ["should", "do", "are"], "Dangerous là nguy hiểm.", "Việc nguy hiểm thì không nên làm: shouldn’t."),
    C(2, "Ghép động từ đúng: My uncle is a pilot. He can ___ a plane.", "fly", ["ride", "drive", "sail"], "Mỗi phương tiện đi với một động từ.", "Fly a plane, ride a bike, drive a car, sail a boat."),
    O(2, "Từ đây đến bến xe khoảng năm trăm mét.", "It is about five hundred metres from here to the bus station.", "Bắt đầu bằng It is about.", "It is about + khoảng cách + from here + to the bus station."),
    W(2, "Điền MỘT từ: It is 3 km ___ my house to the market.", ["from"], "Từ ... đến ...", "From ... to ...: từ nhà tớ đến chợ."),
    C(2, "A bumpy road is a road ___.", "with many holes", ["with no cars", "near the sea", "with many trees"], "Đi trên đường này xe xóc.", "Bumpy: gập ghềnh, nhiều ổ gà (holes) nên xe xóc."),
    T(2, "Câu “He shoulds slow down” đúng.", false, "Should có đổi theo chủ ngữ không?", "Should giữ nguyên với mọi chủ ngữ: He should slow down."),
    S(2, "Nghe rồi chọn: từ nhà ga đến khách sạn bao xa?", "It’s about four kilometres from the station to the hotel.", "khoảng 4 km", ["khoảng 5 km", "khoảng 14 km", "khoảng 400 m"], "Nghe con số trước kilometres.", "Câu đọc: about four kilometres, tức là khoảng 4 km."),
    C(2, "A red circle with a bike and a line across it means ___.", "No cycling", ["Cycle here", "Bike shop", "Slow down"], "Biển tròn viền đỏ thường là biển cấm.", "Biển tròn viền đỏ có gạch chéo hình xe đạp nghĩa là cấm xe đạp: No cycling."),
    W(2, "Điền từ: Always cross the street at the zebra ___.", ["crossing"], "Vạch kẻ cho người đi bộ.", "Zebra crossing: vạch kẻ cho người đi bộ qua đường."),

    W(3, "Đặt câu hỏi, dùng How far: It is 700 metres from my house to the park. → ___ from your house to the park?", ["How far is it", "How far is it from your house to the park"], "How far + is + it.", "How far is it from your house to the park? Đảo is lên trước it."),
    C(3, "Tìm câu SAI.", "You should to look both ways.", ["You should look both ways.", "Should we take a taxi?", "She shouldn’t run across the road."], "Sau should có to không?", "Sau should không có to: You should look both ways."),
    O(3, "Cậu không nên băng qua đường ở đây.", "You shouldn’t cross the street here.", "Shouldn’t + động từ nguyên mẫu.", "You + shouldn’t + cross + the street + here."),
    W(3, "Dùng dạng đúng: Riding without a light at night is ___. (DANGER)", ["dangerous"], "Sau is cần tính từ.", "Danger là danh từ, thêm -ous thành tính từ dangerous."),
    C(3, "A: “I always arrive late because of traffic jams.” – B: “___”", "You should leave home earlier.", ["It is 5 km long.", "Yes, you should be late.", "Buses are vehicles."], "Tìm lời khuyên hợp lí.", "Đi sớm hơn thì tránh được giờ tắc đường, nên đây là lời khuyên hợp lí."),
    M(3, "Lời khuyên nào đúng cho người đi xe đạp? Chọn tất cả.", ["Keep both hands on the handlebars.", "Use a light at night."], ["Carry three friends on your bike.", "Listen to loud music with earphones."], "Loại việc gây nguy hiểm.", "Giữ hai tay trên ghi đông và bật đèn ban đêm là an toàn. Chở ba người và đeo tai nghe đều nguy hiểm."),
    C(3, "The police ___ him because he went through a red light.", "fined", ["thanked", "obeyed", "sailed"], "Vượt đèn đỏ thì bị gì?", "Fine là phạt tiền. Vượt đèn đỏ là vi phạm nên bị phạt."),
    W(3, "Điền MỘT từ: Everyone must ___ traffic rules.", ["obey", "follow"], "Tuân theo.", "Obey (hoặc follow) traffic rules: tuân theo luật giao thông."),
    W(3, "Điền MỘT từ: I usually go to school ___ foot.", ["on"], "Đi bộ khác với by bus, by bike.", "Đi bộ là on foot. Các phương tiện khác dùng by: by bus, by bike."),

    W(4, "Viết lại, bắt đầu bằng It: The distance from Ha Noi to Hai Phong is about 120 km. → It ___.", ["is about 120 km from Ha Noi to Hai Phong", "It is about 120 km from Ha Noi to Hai Phong", "is about 120 kilometres from Ha Noi to Hai Phong", "It is about 120 kilometres from Ha Noi to Hai Phong"], "It + is about + khoảng cách + from ... to ...", "It is about 120 km from Ha Noi to Hai Phong."),
    W(4, "Viết lại bằng SHOULDN’T: It’s not good to play football in the street. → You ___ football in the street.", ["shouldn't play", "should not play"], "Không tốt = không nên.", "You shouldn’t play football in the street."),
    ...R("A safer way to school", "Last year, the road in front of my school was dangerous. In the morning, hundreds of motorbikes stopped at the gate, and small children walked between them. Many pavements were full of parked bikes. In March, the students’ club wrote a letter to the city. They suggested three things: a zebra crossing, a new traffic light and a waiting area for parents. In June, workers painted the zebra crossing. In September, parents began to wait in the small park, about 100 metres from the gate. There is no traffic light yet, but the students feel much safer.", [
      C(4, "What was the problem in the morning?", "Too many motorbikes stopped at the gate.", ["The school gate was closed.", "Buses were always late.", "There were no pavements."], "Đọc câu có hundreds of motorbikes.", "Hàng trăm xe máy dừng ở cổng, trẻ nhỏ phải đi len giữa các xe."),
      C(4, "Which suggestion has NOT happened yet?", "a new traffic light", ["a zebra crossing", "a waiting area for parents", "a letter to the city"], "Tìm cụm no ... yet.", "Câu cuối: There is no traffic light yet, tức là chưa có đèn giao thông."),
      T(4, "Parents now wait in a park near the school.", true, "Đọc câu có In September.", "Parents began to wait in the small park, cách cổng trường khoảng 100 mét."),
      C(4, "Who asked the city to make changes?", "the students’ club", ["the workers", "the drivers", "the head teacher"], "Ai viết thư?", "The students’ club wrote a letter to the city: câu lạc bộ học sinh viết thư.")])
  ]);

  add("e-films", [
    C(1, "A film that makes you laugh is a ___.", "comedy", ["horror film", "documentary", "poster"], "Laugh là cười.", "Comedy là phim hài, làm người xem cười."),
    C(1, "“Dull” có nghĩa là gì?", "buồn tẻ", ["cảm động", "đáng sợ", "hấp dẫn"], "Trái nghĩa với gripping.", "Dull là buồn tẻ, chán. Hấp dẫn là gripping."),
    C(1, "The ___ tells the actors what to do.", "director", ["poster", "survey", "ticket"], "Người chỉ đạo làm phim.", "Director là đạo diễn, người hướng dẫn diễn viên."),
    C(1, "___ it was raining, we went to the cinema.", "Although", ["However", "But", "So"], "Hai ý trái ngược nằm trong một câu.", "Although + mệnh đề, mệnh đề: mặc dù trời mưa, bọn tớ vẫn đi xem phim."),
    S(1, "Nghe rồi chọn từ em nghe được.", "documentary", "documentary", ["director", "disappointing", "comedy"], "Từ dài, nhấn ở men.", "Từ được đọc là documentary: phim tài liệu."),
    T(1, "“A must-see” là phim rất nên xem.", true, "Must là phải, see là xem.", "Must-see: thứ phải xem, tức là rất đáng xem."),
    T(1, "Sau However ở đầu câu có dấu phẩy.", true, "Nhìn lại câu mẫu trong bài học.", "However đứng đầu câu luôn có dấu phẩy theo sau: However, it was good."),
    C(1, "Từ nào có âm /eə/?", "hair", ["ear", "near", "deer"], "Âm này bắt đầu bằng “e”.", "Hair đọc /heə/. Ear, near, deer đều có /ɪə/."),
    M(1, "Từ nào dùng để khen phim? Chọn tất cả.", ["gripping", "enjoyable", "moving"], ["dull", "confusing"], "Loại từ mang nghĩa chê.", "Gripping (lôi cuốn), enjoyable (thú vị), moving (cảm động) là khen. Dull (chán), confusing (khó hiểu) là chê."),

    C(2, "The film is very long. ___, nobody feels bored.", "However", ["Although", "But", "Because"], "Phía trước có dấu chấm, phía sau có dấu phẩy.", "However nối hai câu có ý trái ngược, theo sau là dấu phẩy."),
    C(2, "I like the actor, ___ the story is boring.", "but", ["however", "so", "because"], "Chỗ trống nằm giữa câu, trước nó là dấu phẩy.", "But nối ngay trong câu sau dấu phẩy. However cần tách thành câu mới."),
    C(2, "A film about real animals in the forest is a ___.", "documentary", ["fantasy", "comedy", "horror film"], "Phim về chuyện có thật.", "Documentary là phim tài liệu, nói về người thật, việc thật."),
    C(2, "I cried at the end. The film was very ___.", "moving", ["dull", "violent", "funny"], "Vì sao người xem khóc?", "Moving: cảm động, khiến người xem khóc."),
    O(2, "Mặc dù phim cũ, tớ vẫn thích nó.", "Although the film is old, I still like it.", "Although đứng đầu, dấu phẩy ở giữa.", "Although + the film is old, + I still like it. Không thêm but."),
    W(2, "Dùng dạng đúng: The story is ___; I can’t understand it. (CONFUSE)", ["confusing"], "Tính từ mô tả vật, đuôi -ing.", "Confusing: gây khó hiểu. Đuôi -ing tả tính chất của câu chuyện."),
    T(2, "Câu “Although he was ill, but he went to school” đúng.", false, "Hai từ nối cho một ý có thừa không?", "Đã có although thì bỏ but: Although he was ill, he went to school."),
    S(2, "Nghe rồi chọn: người nói nghĩ gì về bộ phim?", "The acting was good. However, the story was too violent.", "Diễn xuất hay nhưng quá bạo lực", ["Diễn xuất dở nhưng truyện hay", "Phim rất buồn cười", "Phim quá dài"], "Nghe hai phần trước và sau However.", "Acting was good (diễn xuất hay), the story was too violent (quá bạo lực)."),
    W(2, "Điền từ: Two famous actors ___ in this film. (đóng vai chính, hiện tại đơn)", ["star"], "Từ này cũng có nghĩa là ngôi sao.", "Star in a film: đóng vai chính. Two actors là số nhiều nên star không thêm -s."),
    C(2, "“What kind of film is it?” – “___”", "It’s a science fiction film.", ["It’s on at eight.", "It’s by a young director.", "It was very good."], "Kind là thể loại.", "What kind hỏi thể loại nên trả lời tên thể loại phim."),

    W(3, "Điền although hoặc however: He didn’t sleep well ___ he was very tired.", ["although", "though"], "Không có dấu chấm ở trước chỗ trống.", "Chỗ trống nằm giữa một câu, nối hai mệnh đề nên dùng although (though)."),
    C(3, "Tìm câu SAI.", "However the film was scary, I liked it.", ["Although the film was scary, I liked it.", "The film was scary. However, I liked it.", "I liked the film though it was scary."], "However có nối hai mệnh đề trong một câu như although không?", "However không thay cho although ở đầu mệnh đề. Phải viết: The film was scary. However, I liked it."),
    O(3, "Cậu có muốn xem phim hài tối nay không?", "Would you like to watch a comedy tonight?", "Would you like to + V?", "Would you like to + watch a comedy + tonight?"),
    W(3, "Dùng dạng đúng: We were ___ with the ending. (DISAPPOINT)", ["disappointed"], "Tả cảm xúc của người, đuôi -ed.", "Người cảm thấy thất vọng: disappointed. Phim gây thất vọng: disappointing."),
    M(3, "Câu nào có nghĩa “Phim ngắn nhưng hay”? Chọn tất cả.", ["Although the film was short, it was good.", "The film was short. However, it was good."], ["The film was short because it was good.", "The film was good, so it was short."], "Tìm câu thể hiện hai ý trái ngược.", "Although và However đều nối hai ý trái ngược. Because và so chỉ nguyên nhân, kết quả."),
    C(3, "A: “What did you think of the film?” – B: “___”", "It was gripping from beginning to end.", ["It starts at seven.", "I went with my cousin.", "No, I don’t think."], "Người hỏi muốn nghe nhận xét.", "What did you think of hỏi ý kiến nên trả lời bằng nhận xét: gripping."),
    W(3, "Điền MỘT từ: I read a ___ in the newspaper. It said the film was dull. (bài phê bình)", ["review"], "Bài viết nhận xét về phim.", "Review: bài phê bình, nhận xét."),
    C(3, "Lan is easily frightened. She shouldn’t watch ___.", "horror films", ["cartoons", "comedies", "documentaries about flowers"], "Frightened là sợ hãi.", "Người dễ sợ thì không nên xem horror films (phim kinh dị)."),

    W(4, "Nối bằng ALTHOUGH, viết cả câu: The tickets were expensive. We bought them.", ["Although the tickets were expensive, we bought them", "We bought the tickets although they were expensive", "Though the tickets were expensive, we bought them", "We bought them although the tickets were expensive"], "Đặt although trước ý “vé đắt”.", "Although the tickets were expensive, we bought them. Ý sau although là điều gây cản trở."),
    W(4, "Viết lại bằng HOWEVER: Although she is young, she acts well. → She is young. ___.", ["However, she acts well", "She is young. However, she acts well"], "However, + câu thứ hai.", "She is young. However, she acts well."),
    ...R("A review of The Last Lighthouse", "The Last Lighthouse is a film about an old man, Peter, and his robot, Bim. They live on a small island and keep the light on for ships. One night, a big storm breaks the light. Peter is ill, so Bim must climb the tower alone. The film has only two main characters. However, it is never dull. The music is beautiful, and the storm looks very real. Although some parts are sad, the ending made everybody in the cinema smile. The film is ninety minutes long and is good for the whole family. I give it four stars out of five.", [
      C(4, "Why does Bim climb the tower alone?", "Peter is ill.", ["Peter is angry.", "Bim wants to see ships.", "The storm is over."], "Tìm từ so.", "Peter is ill, so Bim must climb the tower alone: vì Peter ốm."),
      C(4, "How long is the film?", "an hour and a half", ["an hour", "nine hours", "two hours"], "90 phút bằng mấy giờ?", "Ninety minutes = 90 phút = một tiếng rưỡi."),
      T(4, "The film has a sad ending.", false, "Đọc câu có the ending.", "The ending made everybody smile: cái kết làm mọi người mỉm cười."),
      C(4, "What does the writer think of the film?", "It is good, but not perfect.", ["It is dull.", "It is too violent for children.", "It is the worst film of the year."], "Người viết cho mấy sao?", "Bốn trên năm sao: hay nhưng chưa hoàn hảo.")])
  ]);

  add("e-festivals", [
    C(1, "Children carry ___ at the Mid-Autumn Festival.", "lanterns", ["turkeys", "floats", "eggs"], "Thứ phát sáng trẻ em rước đêm Trung thu.", "Lantern là đèn lồng. Trẻ em rước đèn đêm Trung thu."),
    C(1, "“Thanksgiving” là lễ gì?", "lễ Tạ ơn", ["lễ Phục sinh", "lễ Giáng sinh", "Tết Trung thu"], "Thanks là lời cảm ơn.", "Thanks + giving: lễ Tạ ơn. Phục sinh là Easter."),
    C(1, "___ you like festivals?", "Do", ["Does", "Are", "Is"], "Like là động từ thường, chủ ngữ you.", "Like là động từ thường, you mượn Do."),
    C(1, "___ the festival in October?", "Is", ["Does", "Do", "Did"], "Câu này không có động từ thường.", "Không có động từ thường nên dùng be; the festival là số ít nên Is."),
    C(1, "“Did you see the parade?” – “Yes, I ___.”", "did", ["do", "saw", "was"], "Dùng lại trợ động từ của câu hỏi.", "Câu hỏi có Did nên trả lời Yes, I did."),
    S(1, "Nghe rồi chọn từ em nghe được.", "parade", "parade", ["perform", "candy", "feast"], "Từ có hai âm tiết, nhấn âm sau.", "Từ được đọc là parade /pəˈreɪd/: cuộc diễu hành."),
    T(1, "“Costume” là trang phục (ví dụ trang phục hóa trang).", true, "Halloween mọi người mặc gì?", "Costume là trang phục mặc trong lễ hội, trên sân khấu."),
    C(1, "People paint eggs at ___.", "Easter", ["Thanksgiving", "Tet", "Christmas"], "Trứng và thỏ là biểu tượng của lễ này.", "Vẽ trứng là hoạt động của lễ Phục sinh (Easter)."),
    M(1, "Hoạt động nào thường có trong lễ hội? Chọn tất cả.", ["watching fireworks", "joining a parade", "performing folk dances"], ["taking a midterm test", "repairing a road"], "Loại việc không vui chơi.", "Xem pháo hoa, diễu hành, múa dân gian là hoạt động lễ hội. Kiểm tra và sửa đường thì không."),

    C(2, "Từ nào nhấn âm tiết thứ HAI?", "enjoy", ["lantern", "costume", "candy"], "Động từ hai âm tiết thường nhấn âm hai.", "Enjoy /ɪnˈdʒɔɪ/ nhấn âm hai. Ba từ kia là danh từ, nhấn âm một."),
    C(2, "Từ nào nhấn âm tiết thứ NHẤT?", "happy", ["perform", "attend", "prepare"], "Tính từ hai âm tiết thường nhấn âm một.", "Happy /ˈhæpi/ nhấn âm một. Perform, attend, prepare là động từ, nhấn âm hai."),
    C(2, "___ your brother take part in the show last year?", "Did", ["Does", "Was", "Do"], "Last year là quá khứ, take là động từ thường.", "Động từ thường ở quá khứ mượn Did."),
    C(2, "“Are your parents at the festival?” – “No, ___.”", "they aren’t", ["they don’t", "it isn’t", "they weren’t"], "Your parents thay bằng they, giữ nguyên be.", "Câu hỏi có Are nên trả lời they aren’t."),
    O(2, "Họ có trang trí nhà vào dịp Giáng sinh không?", "Do they decorate their house at Christmas?", "Do + S + V ...?", "Do + they + decorate + their house + at Christmas?"),
    W(2, "Dùng dạng đúng: The ___ are red and gold. (DECORATE)", ["decorations"], "Cần danh từ số nhiều vì có are.", "Decorate (động từ) → decoration (danh từ); có are nên thêm -s."),
    W(2, "Điền MỘT từ: Many tourists take part ___ the festival.", ["in"], "Cụm “tham gia”.", "Take part in: tham gia."),
    T(2, "Câu “Did they danced all night?” đúng.", false, "Động từ sau did để dạng nào?", "Có did thì động từ để nguyên mẫu: Did they dance all night?"),
    S(2, "Nghe rồi chọn: màn bắn pháo hoa bắt đầu lúc mấy giờ?", "The fireworks display starts at ten o’clock.", "10 giờ", ["2 giờ", "9 giờ", "12 giờ"], "Nghe con số trước o’clock.", "Câu đọc: at ten o’clock, tức là 10 giờ."),
    C(2, "It rained all day, so the festival was a big ___.", "disappointment", ["disappointing", "prosperity", "feast"], "Sau “a big” cần danh từ, ý buồn.", "A big + danh từ: disappointment (sự thất vọng). Disappointing là tính từ."),

    W(3, "Chuyển thành câu hỏi Yes/No: She wore a beautiful costume.", ["Did she wear a beautiful costume"], "Wore là quá khứ của wear.", "Did she wear a beautiful costume? Mượn Did, wore về wear."),
    W(3, "Chuyển thành câu hỏi Yes/No: He can play the drum.", ["Can he play the drum"], "Can là động từ khuyết thiếu.", "Đưa Can lên trước chủ ngữ: Can he play the drum?"),
    C(3, "Tìm câu SAI.", "Do the festival take place every year?", ["Does the festival take place every year?", "Did the festival take place last year?", "Is the festival popular?"], "The festival là số ít.", "The festival thay bằng it nên phải dùng Does."),
    O(3, "Hôm qua cậu có xem màn bắn pháo hoa không?", "Did you watch the fireworks display yesterday?", "Yesterday là quá khứ.", "Did + you + watch + the fireworks display + yesterday?"),
    C(3, "A: “Did you enjoy the flower festival?” – B: “___”", "Yes, it was fantastic. The floats were beautiful.", ["Yes, I do every day.", "No, it doesn’t.", "It is in Da Lat."], "Trả lời Yes/No rồi thêm lí do, ở quá khứ.", "Câu hỏi ở quá khứ. Yes, it was fantastic đáp đúng thì và nêu lí do."),
    W(3, "Dùng dạng đúng: Tet is a ___ festival in Viet Nam. (TRADITION)", ["traditional"], "Đứng trước danh từ festival cần tính từ.", "Tradition là danh từ, thêm -al thành tính từ traditional."),
    M(3, "Câu trả lời nào đúng cho “Is Mai good at carving?” Chọn tất cả.", ["Yes, she is.", "No, she isn’t."], ["Yes, she does.", "Yes, she’s."], "Yes có được viết tắt không?", "Câu hỏi có Is nên trả lời bằng is, isn’t. Câu trả lời Yes không viết tắt she’s."),
    C(3, "In Viet Nam, red is a ___ of luck.", "symbol", ["feast", "costume", "candy"], "Màu đỏ tượng trưng cho may mắn.", "A symbol of luck: biểu tượng của may mắn."),

    W(4, "Đặt câu hỏi Yes/No cho câu trả lời: “No, they didn’t. They stayed at home.” → ___ to the festival? (they / go)", ["Did they go", "Did they go to the festival"], "Câu trả lời có didn’t.", "Trả lời bằng didn’t nên câu hỏi dùng Did: Did they go to the festival?"),
    W(4, "Viết lại, giữ nguyên nghĩa: Many people joined the parade. → Many people took part ___.", ["in the parade", "Many people took part in the parade"], "Join = take part in.", "Join = take part in: Many people took part in the parade."),
    ...R("The Kite Festival", "Every April, thousands of people come to a small beach town for the Kite Festival. It lasts for two days. On the first day, artists teach children to make kites from paper and bamboo. On the second day, everyone flies their kites on the beach. Last year, the biggest kite looked like a whale. It was twenty metres long, and it needed twelve people to control it. There was no wind in the morning, so people were worried. Luckily, a strong wind came at two in the afternoon. In the evening, visitors ate seafood and danced around a fire.", [
      C(4, "What happens on the first day?", "Children learn to make kites.", ["People fly the biggest kite.", "Visitors dance around a fire.", "Artists swim with whales."], "Đọc câu có On the first day.", "On the first day, artists teach children to make kites."),
      C(4, "Why were people worried last year?", "There was no wind in the morning.", ["The kite was broken.", "It rained all day.", "There was not enough food."], "Kite cần gì để bay?", "There was no wind in the morning, so people were worried: không có gió thì diều không bay."),
      T(4, "The whale kite was easy for one person to control.", false, "Cần bao nhiêu người?", "It needed twelve people to control it: cần mười hai người."),
      C(4, "What did visitors do after flying kites?", "They had seafood and danced.", ["They went home before dark.", "They made paper lanterns.", "They cleaned the beach."], "Đọc câu có In the evening.", "In the evening, visitors ate seafood and danced around a fire.")])
  ]);

  add("e-energy", [
    C(1, "“Solar energy” là năng lượng từ đâu?", "mặt trời", ["gió", "nước", "than đá"], "Solar panel là tấm pin mặt trời.", "Solar thuộc về mặt trời. Gió là wind, nước là hydro."),
    C(1, "Coal and oil are ___ sources.", "non-renewable", ["renewable", "solar", "available for ever"], "Than, dầu dùng mãi có hết không?", "Than và dầu sẽ cạn nên là non-renewable (không tái tạo được)."),
    C(1, "Look! The boy ___ a kite.", "is flying", ["flies", "fly", "flying"], "Look! báo việc đang diễn ra.", "Look! dùng hiện tại tiếp diễn: is flying. Thiếu is thì câu sai."),
    C(1, "They ___ TV at the moment.", "are watching", ["watch", "is watching", "watches"], "At the moment, chủ ngữ they.", "They đi với are, việc đang diễn ra: are watching."),
    S(1, "Nghe rồi chọn từ em nghe được.", "electricity", "electricity", ["energy", "economical", "equipment"], "Từ có năm âm tiết.", "Từ được đọc là electricity: điện."),
    T(1, "Gió là nguồn năng lượng tái tạo được (renewable).", true, "Gió có cạn không?", "Gió luôn có nên wind energy là renewable."),
    W(1, "Viết dạng -ing của “run”.", ["running"], "Một nguyên âm, một phụ âm cuối.", "Run gấp đôi n rồi thêm -ing: running."),
    W(1, "Viết dạng -ing của “use”.", ["using"], "Bỏ e câm.", "Use bỏ e rồi thêm -ing: using."),
    M(1, "Việc nào giúp tiết kiệm năng lượng? Chọn tất cả.", ["turning off lights", "using solar panels", "walking to school"], ["leaving the TV on all night", "opening the fridge for a long time"], "Loại việc làm tốn điện.", "Tắt đèn, dùng pin mặt trời, đi bộ đều tiết kiệm. Để tivi cả đêm và mở tủ lạnh lâu thì tốn điện."),

    C(2, "Từ nào nhấn âm tiết thứ HAI?", "pollution", ["energy", "limited", "holiday"], "Đuôi -tion nhấn ngay trước đuôi.", "Pollution /pəˈluːʃn/ nhấn âm hai, ngay trước đuôi -tion. Ba từ kia nhấn âm một."),
    C(2, "Mum usually ___ rice with electricity, but today she ___ with gas.", "cooks ... is cooking", ["is cooking ... cooks", "cook ... cooking", "cooks ... cooks"], "Usually và today cho biết hai thì khác nhau.", "Usually: thói quen, hiện tại đơn. Today khác thường lệ, đang diễn ra: is cooking."),
    C(2, "I ___ the answer now.", "know", ["am knowing", "knowing", "knows"], "Know có dùng dạng tiếp diễn không?", "Know là động từ chỉ trạng thái, không dùng tiếp diễn dù có now."),
    W(2, "Viết dạng đúng: Listen! Someone (sing) ___ in the bathroom.", ["is singing"], "Listen! và someone.", "Listen! báo việc đang diễn ra; someone đi với is: is singing."),
    W(2, "Viết dạng đúng: We (not / use) ___ the air conditioner now.", ["are not using", "aren't using"], "We are + not + V-ing.", "We are not using (aren’t using). Use bỏ e thêm -ing."),
    O(2, "Họ đang xây một trang trại gió.", "They are building a wind farm.", "be + V-ing.", "They + are building + a wind farm."),
    C(2, "Wind turbines ___ electricity.", "produce", ["replace", "overheat", "warm"], "Tua-bin gió tạo ra điện.", "Produce: tạo ra, sản xuất."),
    T(2, "Câu “She cooking dinner now” đúng.", false, "Hiện tại tiếp diễn cần mấy phần?", "Thiếu is. Câu đúng: She is cooking dinner now."),
    S(2, "Nghe rồi chọn: người đàn ông đang làm gì?", "Dad is replacing the old light bulbs in the kitchen.", "thay bóng đèn", ["sửa vòi nước", "nấu bữa tối", "lắp pin mặt trời"], "Nghe động từ sau is.", "Dad is replacing the old light bulbs: bố đang thay bóng đèn cũ."),
    C(2, "Oil is ___. We can’t use it for ever.", "limited", ["renewable", "solar", "cheap"], "Không dùng mãi được nghĩa là có ...", "Limited: có hạn."),

    C(3, "Tìm câu SAI.", "The sun is rising in the east every day.", ["The sun rises in the east.", "Look! The sun is rising.", "The sun gives us energy."], "Every day và sự thật luôn đúng dùng thì nào?", "Sự thật lặp lại mỗi ngày dùng hiện tại đơn: The sun rises in the east every day."),
    W(3, "Tìm từ thiếu, viết lại cả câu: They building a new house now.", ["They are building a new house now", "They're building a new house now"], "Thiếu động từ be.", "They are building a new house now. Tiếp diễn cần đủ be và V-ing."),
    O(3, "Cậu có đang làm dự án về năng lượng không?", "Are you doing a project about energy?", "Đưa Are lên đầu.", "Are + you + doing + a project about energy?"),
    W(3, "Dùng dạng đúng: Burning coal causes air ___. (POLLUTE)", ["pollution"], "Sau air cần danh từ.", "Pollute là động từ, pollution là danh từ: air pollution, ô nhiễm không khí."),
    C(3, "A: “What are you doing with that box?” – B: “___”", "I’m making a small solar cooker.", ["I make boxes every year.", "It’s a big box.", "Yes, I am."], "Hỏi việc đang làm, không phải câu hỏi Yes/No.", "What are you doing hỏi việc đang làm nên trả lời bằng hiện tại tiếp diễn."),
    M(3, "Câu nào dùng đúng thì? Chọn tất cả.", ["He goes to work by bus every day.", "At present, we are saving water."], ["I am liking this song.", "Now she writes a letter."], "Like không tiếp diễn; now thường cần tiếp diễn.", "Đúng ra: I like this song; Now she is writing a letter. Hai câu còn lại đúng."),
    W(3, "Điền MỘT từ trái nghĩa: Don’t turn on the light. It’s sunny. Please turn it ___.", ["off"], "Turn on trái nghĩa với turn ...", "Turn off: tắt. Trời sáng thì không cần bật đèn."),
    C(3, "One disadvantage of solar energy is that ___.", "it doesn’t work well at night", ["it makes a lot of smoke", "it will run out soon", "it comes from the sun"], "Disadvantage là điểm bất lợi. Khi nào không có nắng?", "Ban đêm không có nắng nên pin mặt trời không tạo điện. Nó không nhả khói và không sớm cạn."),

    W(4, "Đặt câu hỏi cho phần in đậm: She is reading <b>a book about wind energy</b>. (What)", ["What is she reading", "What's she reading"], "What + is + S + V-ing?", "What is she reading? Đảo is lên trước she."),
    W(4, "Dùng từ gợi ý viết câu hoàn chỉnh: Look / Dad / put / solar panels / roof. → Look! Dad ___ the roof.", ["is putting solar panels on", "is putting the solar panels on"], "Look! cần tiếp diễn; mái nhà là bề mặt.", "Look! Dad is putting solar panels on the roof. Put gấp đôi t; on vì roof là bề mặt."),
    ...R("Energy Week at our school", "This week is Energy Week at our school. Every class is doing something to save energy. Class 7A is checking all the taps because hot water uses a lot of electricity. Class 7B is making posters about solar energy. My class, 7C, is counting the lights that people leave on. On Monday there were 23 lights; yesterday there were only 9. We usually have lunch in a room with air conditioners. This week, we are eating outside under the trees. Our teacher says that one school cannot change the world. However, if every school saves a little, the world will save a lot.", [
      C(4, "What is class 7C doing?", "counting lights", ["making posters", "checking taps", "planting trees"], "Tìm My class, 7C.", "My class, 7C, is counting the lights that people leave on."),
      C(4, "What does the change from 23 to 9 show?", "Students are remembering to turn off lights.", ["Many lights are broken.", "The school bought new lights.", "Fewer students came to school."], "Số đèn quên tắt giảm nghĩa là gì?", "Số đèn bị bỏ quên không tắt giảm từ 23 xuống 9, tức là mọi người nhớ tắt đèn hơn."),
      T(4, "The students always eat lunch outside.", false, "So sánh usually và this week.", "Bình thường (usually) họ ăn trong phòng có điều hòa; chỉ tuần này ăn ngoài trời."),
      C(4, "What does the teacher mean?", "Small actions by many people make a big difference.", ["One school can change the world alone.", "Saving energy is not useful.", "Only big schools should save energy."], "Đọc hai câu cuối.", "Mỗi trường tiết kiệm một ít thì cả thế giới tiết kiệm được nhiều.")])
  ]);

  add("e-travel", [
    C(1, "“Driverless car” là xe gì?", "xe không người lái", ["xe chạy nhanh", "xe nhiều chỗ", "xe đạp điện"], "Đuôi -less nghĩa là “không có”.", "Driver (người lái) + less (không có): xe không người lái."),
    C(1, "People ___ on the Moon in the future.", "will live", ["live", "lived", "are living"], "In the future.", "In the future dùng will + động từ nguyên mẫu."),
    C(1, "This bike is ___. I bought it last week.", "mine", ["my", "me", "I"], "Đứng một mình, không có danh từ theo sau.", "Mine = my bike, đứng một mình sau is."),
    C(1, "Is this ___ ticket or hers?", "your", ["yours", "you", "mine"], "Phía sau có danh từ ticket.", "Trước danh từ dùng tính từ sở hữu your."),
    C(1, "She will ___ by hyperloop.", "travel", ["travels", "travelling", "to travel"], "Sau will là nguyên mẫu.", "Will + động từ nguyên mẫu: will travel."),
    S(1, "Nghe rồi chọn từ em nghe được.", "convenient", "convenient", ["comfortable", "economical", "driverless"], "Từ nhấn âm thứ hai.", "Từ được đọc là convenient /kənˈviːniənt/: thuận tiện."),
    T(1, "“Won’t” là viết tắt của “will not”.", true, "Dạng phủ định của will.", "Will not viết tắt là won’t."),
    T(1, "“Eco-friendly” nghĩa là có hại cho môi trường.", false, "Friendly là thân thiện.", "Eco-friendly là thân thiện với môi trường."),
    M(1, "Từ nào là đại từ sở hữu đứng một mình được? Chọn tất cả.", ["hers", "theirs", "ours"], ["my", "their"], "My, their cần danh từ theo sau.", "Hers, theirs, ours đứng một mình. My và their phải có danh từ theo sau."),

    C(2, "I think there ___ flying cars in 2060.", "will be", ["will have", "is", "were"], "“Sẽ có” trong tiếng Anh.", "There will be: sẽ có. Không nói there will have."),
    C(2, "Your phone is new, but ___ is old.", "his", ["him", "he", "he’s"], "Cần từ thay cho his phone.", "His vừa đứng trước danh từ vừa đứng một mình được: his = his phone."),
    C(2, "Solar-powered ships ___ on sunlight.", "run", ["pedal", "appear", "float up"], "Chạy bằng nhiên liệu nào đó.", "Run on: chạy bằng. Tàu này chạy bằng ánh nắng."),
    O(2, "Xe không người lái sẽ phổ biến.", "Driverless cars will be popular.", "will + be + tính từ.", "Driverless cars + will be + popular."),
    W(2, "Viết dạng đúng: We (not / use) ___ petrol cars in 2070.", ["won't use", "will not use"], "In 2070 là tương lai.", "Phủ định tương lai: won’t use (will not use)."),
    W(2, "Điền đại từ sở hữu: This is our bus. It’s ___.", ["ours"], "Our + bus = ?", "Our bus = ours."),
    C(2, "Trong câu “We will travel by plane”, từ nào KHÔNG được nhấn?", "by", ["travel", "plane", "cả travel và plane"], "Giới từ có được nhấn không?", "By là giới từ nên đọc lướt. Travel và plane mang nghĩa nên được nhấn."),
    T(2, "Câu “That scooter is her’s” viết đúng.", false, "Đại từ sở hữu có dấu ’ không?", "Viết hers, không có dấu phẩy trên."),
    S(2, "Nghe rồi chọn: người nói nghĩ gì về ô tô bay?", "I think flying cars will be fast, but they won’t be cheap.", "nhanh nhưng không rẻ", ["rẻ nhưng chậm", "nhanh và rẻ", "chậm và đắt"], "Nghe phần sau but.", "Will be fast: sẽ nhanh. Won’t be cheap: sẽ không rẻ."),
    C(2, "The pilot turned on the ___, and the plane flew by itself.", "autopilot", ["fume", "pedal", "pollution"], "Chế độ tự lái.", "Autopilot là chế độ lái tự động."),

    C(3, "Tìm câu SAI.", "Will your father goes by skyTran?", ["Will your father go by skyTran?", "Your father will go by skyTran.", "Your father won’t go by skyTran."], "Động từ sau will.", "Có Will thì động từ để nguyên mẫu: go."),
    W(3, "Dùng dạng đúng: Electric cars will reduce ___. (POLLUTE)", ["pollution"], "Sau reduce cần danh từ.", "Reduce + danh từ: reduce pollution, giảm ô nhiễm."),
    O(3, "Học sinh có đến trường bằng tàu trên không trong tương lai không?", "Will students go to school by skyTran in the future?", "Will + S + V ...?", "Will + students + go to school + by skyTran + in the future?"),
    W(3, "Viết lại, thay cụm in đậm bằng MỘT từ: My bag is red and <b>her bag</b> is green. → My bag is red and ___ is green.", ["hers"], "Her + bag = ?", "Her bag = hers."),
    C(3, "A: “Will teleporters appear soon?” – B: “___”", "I don’t think so. They will be very hard to make.", ["Yes, they are.", "No, I won’t go.", "They were fast."], "Câu hỏi về dự đoán.", "I don’t think so là cách nêu ý kiến không đồng tình, sau đó dùng will để nêu lí do."),
    M(3, "Câu nào đúng? Chọn tất cả.", ["Theirs is bigger than ours.", "Will it be expensive?"], ["This is hers car.", "He wills come tomorrow."], "Hers có đứng trước danh từ không? Will có thêm -s không?", "Đúng ra: This is her car; He will come tomorrow. Hai câu còn lại đúng."),
    C(3, "I live in a crowded city and want to avoid traffic jams on the ground. The best choice is ___.", "a skyTran", ["a taxi", "a bus", "a car with more seats"], "Phương tiện nào không đi trên mặt đường?", "SkyTran chạy trên không nên không gặp tắc đường trên mặt đất."),
    W(3, "Dùng dạng đúng: The old buses will ___ from our streets. They will not be here any more. (APPEAR)", ["disappear"], "Thêm tiền tố để được nghĩa ngược lại.", "Appear là xuất hiện, thêm dis- thành disappear: biến mất."),

    W(4, "Viết lại, giữ nguyên nghĩa: This is their spaceship. → This spaceship ___.", ["is theirs", "This spaceship is theirs"], "Their + spaceship = ?", "This spaceship is theirs. Theirs đứng một mình."),
    W(4, "Đặt câu hỏi cho phần in đậm: They will travel <b>by train</b>. (How)", ["How will they travel"], "How + will + S + V?", "How will they travel? How hỏi cách thức, phương tiện."),
    ...R("My trip in 2060", "It is 2060, and I am visiting my cousin in Da Nang. In the past, my grandparents sat on a train from Ha Noi for about sixteen hours. My journey will take less than one hour, because I am going by hyperloop. The cabin has no windows, but the walls show pictures of the sea and mountains. My cousin will meet me in her driverless car. The car is not hers; twelve families in her street share it. She says sharing is cheaper, and it leaves more space for trees. Next summer, she will visit me. I hope she will not mind my grandfather’s old bicycle. He still loves it.", [
      C(4, "How is the writer travelling to Da Nang?", "by hyperloop", ["by train", "by driverless car", "by bicycle"], "Tìm câu có I am going by.", "I am going by hyperloop. Xe không người lái chỉ dùng để đón từ ga."),
      C(4, "Who owns the driverless car?", "twelve families", ["the cousin only", "the grandparents", "the hyperloop company"], "The car is not hers ...", "Twelve families in her street share it: mười hai gia đình dùng chung."),
      T(4, "Passengers can look out of the hyperloop’s windows.", false, "The cabin has no ...", "The cabin has no windows: khoang không có cửa sổ, tường chỉ chiếu hình ảnh."),
      C(4, "Why is sharing a car good, according to the cousin?", "It costs less and saves space.", ["It is faster than a train.", "It is more fun with friends.", "It never needs energy."], "Đọc câu có She says sharing.", "Sharing is cheaper (rẻ hơn) and it leaves more space for trees (có thêm chỗ cho cây).")])
  ]);

  add("e-countries", [
    C(1, "London is the ___ of the UK.", "capital", ["castle", "coastline", "culture"], "Thành phố đứng đầu một nước.", "Capital là thủ đô. Luân Đôn là thủ đô Vương quốc Anh."),
    C(1, "“Island country” là gì?", "đảo quốc", ["nước láng giềng", "vùng nông thôn", "thành phố biển"], "Island là đảo.", "Island country là đảo quốc, nước nằm trên đảo."),
    C(1, "It takes ___ hour to get to the castle.", "an", ["a", "the", "(không cần mạo từ)"], "Hour bắt đầu bằng âm gì?", "Hour có h câm, đọc /ˈaʊə/ nên dùng an."),
    C(1, "She is ___ tour guide.", "a", ["an", "the most", "(không cần mạo từ)"], "Nói nghề nghiệp của một người.", "Nghề nghiệp số ít cần a/an; tour bắt đầu bằng phụ âm nên dùng a."),
    C(1, "___ sun is shining over the beach.", "The", ["A", "An", "(không cần mạo từ)"], "Chỉ có một mặt trời.", "Vật duy nhất dùng the: the sun."),
    S(1, "Nghe rồi chọn từ em nghe được.", "penguin", "penguin", ["pencil", "passenger", "panel"], "Tên một loài chim.", "Từ được đọc là penguin /ˈpeŋɡwɪn/: chim cánh cụt."),
    T(1, "Kilt là váy truyền thống của đàn ông Xcốt-len.", true, "Trang phục kẻ ô nổi tiếng.", "Kilt là loại váy kẻ ô đàn ông Xcốt-len mặc trong dịp lễ."),
    T(1, "Canberra là thủ đô của Úc.", true, "Không phải Sydney.", "Thủ đô của Úc là Canberra. Sydney là thành phố lớn nhất."),
    M(1, "Nước nào có tiếng Anh là ngôn ngữ chính? Chọn tất cả.", ["Australia", "New Zealand", "the USA"], ["Japan", "Brazil"], "Người Nhật và người Bra-xin nói tiếng gì?", "Úc, Niu Di-lân, Mĩ dùng tiếng Anh. Nhật nói tiếng Nhật, Bra-xin nói tiếng Bồ Đào Nha."),

    C(2, "I saw a kangaroo. ___ kangaroo had a baby.", "The", ["A", "An", "(không cần mạo từ)"], "Con chuột túi này đã nhắc ở câu trước.", "Nhắc lại lần hai, người nghe đã biết con nào nên dùng the."),
    C(2, "He studies at ___ university in Canada.", "a", ["an", "(không cần mạo từ)", "any of"], "University đọc bắt đầu bằng âm /j/.", "Xét âm chứ không xét chữ: university đọc /ˌjuːnɪ.../ nên dùng a."),
    C(2, "We want to visit ___ Canada next year.", "(không cần mạo từ)", ["the", "a", "an"], "Tên nước số ít thường có mạo từ không?", "Phần lớn tên nước không có mạo từ: visit Canada. Ngoại lệ: the UK, the USA."),
    C(2, "Câu nào LÊN giọng ở cuối?", "Do you live in Scotland?", ["Where do you live?", "What is a kilt?", "How old is the castle?"], "Câu hỏi Yes/No lên giọng.", "Do you ...? là câu hỏi Yes/No nên lên giọng. Các câu có từ để hỏi thì xuống giọng."),
    O(2, "Niu Di-lân là một đảo quốc xinh đẹp.", "New Zealand is a beautiful island country.", "a + tính từ + danh từ.", "New Zealand + is + a beautiful island country. Dùng a vì beautiful bắt đầu bằng phụ âm."),
    W(2, "Điền a, an hoặc the: What ___ amazing view!", ["an"], "Amazing bắt đầu bằng nguyên âm.", "What + a/an + tính từ + danh từ! Amazing bắt đầu bằng nguyên âm nên dùng an."),
    W(2, "Điền a, an hoặc the: This is ___ oldest castle in the country.", ["the"], "So sánh nhất.", "So sánh nhất (oldest) luôn đi với the."),
    T(2, "Câu “I play the football every Sunday” đúng.", false, "Môn thể thao có the không?", "Môn thể thao không có mạo từ: play football. Nhạc cụ mới có the: play the guitar."),
    S(2, "Nghe rồi chọn: nơi này nổi tiếng về gì?", "This town is famous for its old bridge and beautiful sunsets.", "cây cầu cổ và hoàng hôn", ["lâu đài và bảo tàng", "chim cánh cụt", "món ăn địa phương"], "Nghe hai cụm sau for its.", "Old bridge là cầu cổ, sunsets là hoàng hôn."),
    C(2, "The Maori are the ___ people of New Zealand. They lived there first.", "native", ["shining", "modern", "private"], "Người sống ở đó từ đầu.", "Native people: người bản địa."),

    W(3, "Sửa mạo từ sai, viết cả câu: He is an honest man and a engineer.", ["He is an honest man and an engineer"], "Xét âm đầu của engineer.", "Engineer bắt đầu bằng nguyên âm nên dùng an. Honest có h câm nên an đã đúng."),
    C(3, "Tìm câu SAI.", "The Australia is a very large country.", ["Australia is a very large country.", "The Thames is a river in England.", "The UK has four parts."], "Tên nước nào không có the?", "Australia không đi với the. Tên sông (the Thames) và the UK thì có."),
    O(3, "Thủ đô của Niu Di-lân là gì?", "What is the capital of New Zealand?", "What is + the capital of ...", "What is + the capital + of New Zealand? Dùng the vì mỗi nước có một thủ đô."),
    W(3, "Dùng dạng đúng: The Statue of Liberty is a famous tourist ___. (ATTRACT)", ["attraction"], "Sau a famous tourist cần danh từ.", "Attract là động từ, attraction là danh từ: điểm thu hút khách."),
    C(3, "A: “Look! You can see the whole city from here.” – B: “___”", "Wow, what a view!", ["Yes, I am a tourist.", "It’s in the south.", "No, thank you."], "Tìm câu thể hiện sự ngạc nhiên thích thú.", "What a view! là câu cảm thán khen cảnh đẹp."),
    M(3, "Chỗ trống nào cần “the”? Chọn tất cả.", ["___ USA has fifty states.", "Who is ___ tallest student?"], ["I have ___ lunch at noon.", "She lives in ___ Sydney."], "Nhớ: so sánh nhất, the USA; bữa ăn và thành phố thì không.", "The USA và the tallest cần the. Have lunch và Sydney không có mạo từ."),
    C(3, "In June, it is winter in Australia because Australia is in the ___ half of the Earth.", "southern", ["northern", "western", "eastern"], "Mùa ở Úc ngược với Việt Nam.", "Úc ở Nam bán cầu (southern half) nên mùa ngược với Bắc bán cầu."),
    W(3, "Dùng dạng đúng: The scenery was so ___ that we took hundreds of photos. (AMAZE)", ["amazing"], "Tả cảnh vật, đuôi -ing.", "Amazing tả vật gây ngạc nhiên. Amazed tả người cảm thấy ngạc nhiên."),

    W(4, "Viết lại bằng câu cảm thán WHAT: The castle is very beautiful. → What ___!", ["a beautiful castle", "What a beautiful castle"], "What + a + tính từ + danh từ!", "What a beautiful castle! Bỏ is và very, thêm a."),
    W(4, "Viết lại, giữ nguyên nghĩa: No city in Australia is bigger than Sydney. → Sydney is ___ city in Australia.", ["the biggest"], "Không nơi nào lớn hơn nghĩa là lớn nhất.", "Sydney is the biggest city in Australia. So sánh nhất có the, big gấp đôi g."),
    ...R("A day in Edinburgh", "Dear diary, today we visited Edinburgh, the capital of Scotland. We began at the castle, which stands on a high rock in the middle of the city. At one o’clock, we heard a loud bang! It was the One O’Clock Gun. In the past, it helped sailors set their clocks. After that, we walked down an old street called the Royal Mile. A man in a kilt was playing the bagpipes, and my little sister danced. It rained twice, but nobody opened an umbrella. The guide said, “If you don’t like the weather, wait five minutes.” We bought some biscuits for Grandma and went back to the hotel at sunset.", [
      C(4, "What was the gun for in the past?", "to help sailors know the time", ["to stop the rain", "to welcome tourists", "to open the castle"], "Đọc câu có In the past.", "It helped sailors set their clocks: giúp thủy thủ chỉnh đồng hồ."),
      C(4, "What does the guide’s joke mean?", "The weather changes very quickly.", ["It never rains in Edinburgh.", "Tourists should buy umbrellas.", "The bus comes in five minutes."], "Đợi năm phút thì thời tiết thế nào?", "Đợi năm phút là thời tiết đã khác, ý nói thời tiết đổi rất nhanh."),
      T(4, "The castle is outside the city.", false, "Đọc cụm in the middle of.", "Lâu đài đứng trên tảng đá cao ở giữa thành phố (in the middle of the city)."),
      W(4, "Điền MỘT từ lấy từ bài: The man who played music was wearing a ___.", ["kilt"], "Tìm A man in a ...", "A man in a kilt was playing the bagpipes: người đàn ông mặc váy kilt.")])
  ]);
})();
