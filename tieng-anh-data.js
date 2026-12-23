/* Tiếng Anh 7: từ vựng, phát âm và ngữ pháp 12 Unit.
   Thứ tự và phạm vi theo mục lục sách Tiếng Anh 7 Global Success. Ví dụ, lời giải thích tự biên soạn, không chép bài trong sách.
   Mỗi dòng từ vựng: từ|từ loại|phiên âm|nghĩa|câu ví dụ|nghĩa câu ví dụ. */
(() => {
  "use strict";
  const units = [];
  const U = (id, title, vi, term, goal, remember, vocab, pron, grammar) => units.push({
    id, title, vi, icon: String(units.length + 1), chapter: `Unit ${units.length + 1} · ${term}`, goal, remember, english: true, questions: [],
    vocab: vocab.trim().split("\n").map(line => { const [word, pos, ipa, mean, eg, egVi] = line.trim().split("|"); return { word, pos, ipa, mean, eg, egVi }; }),
    pron, grammar
  });
  // Ngữ pháp: tên, hiểu đơn giản, công thức [nhãn, công thức, ví dụ], điều cần nhớ, câu mẫu [Anh, Việt, vì sao], lỗi [sai, đúng, vì sao], tự thử [hỏi, đáp].
  const G = (title, plain, forms, points, examples, mistakes, check) => ({ title, plain, forms, points, examples, mistakes, check });
  const K1 = "Học kì I", K2 = "Học kì II";

  U("e-hobbies", "Hobbies", "Sở thích", K1, "Nói về sở thích bằng thì hiện tại đơn; dùng like, love, enjoy, hate với động từ thêm -ing.",
    "He, she, it và danh từ số ít thì động từ thêm -s hoặc -es. Sau like, love, enjoy, hate dùng động từ thêm -ing.", `
hobby|n|/ˈhɒbi/|sở thích|My hobby is drawing.|Sở thích của tớ là vẽ.
gardening|n|/ˈɡɑːdnɪŋ/|việc làm vườn|Gardening makes my grandma happy.|Làm vườn khiến bà tớ vui.
horse riding|n|/ˈhɔːs raɪdɪŋ/|cưỡi ngựa|Horse riding is popular in Mongolia.|Cưỡi ngựa phổ biến ở Mông Cổ.
jogging|n|/ˈdʒɒɡɪŋ/|chạy bộ thư giãn|Dad goes jogging before breakfast.|Bố chạy bộ trước bữa sáng.
yoga|n|/ˈjəʊɡə/|môn yoga|Mum does yoga every morning.|Mẹ tập yoga mỗi sáng.
make models|v|/meɪk ˈmɒdlz/|làm mô hình|Nam makes models of old ships.|Nam làm mô hình tàu cổ.
collect|v|/kəˈlekt/|sưu tầm, thu gom|I collect stamps from many countries.|Tớ sưu tầm tem của nhiều nước.
dollhouse|n|/ˈdɒlhaʊs/|nhà búp bê|She builds a dollhouse from old boxes.|Bạn ấy làm nhà búp bê từ hộp cũ.
cardboard|n|/ˈkɑːdbɔːd/|bìa các-tông|This toy car is made of cardboard.|Chiếc ô tô đồ chơi này làm bằng bìa các-tông.
glue|n|/ɡluː/|keo dán, hồ dán|We need some glue to fix the box.|Bọn mình cần ít keo để dán lại cái hộp.
insect|n|/ˈɪnsekt/|côn trùng|A bee is a useful insect.|Ong là loài côn trùng có ích.
bug|n|/bʌɡ/|con bọ|There is a small bug on the leaf.|Có một con bọ nhỏ trên chiếc lá.
benefit|n|/ˈbenɪfɪt/|lợi ích|Reading has many benefits.|Đọc sách có nhiều lợi ích.
stress|n|/stres/|sự căng thẳng|Music reduces my stress.|Âm nhạc làm tớ bớt căng thẳng.
patient|adj|/ˈpeɪʃnt/|kiên nhẫn|You must be patient when you fish.|Khi câu cá, bạn phải kiên nhẫn.
popular|adj|/ˈpɒpjələ/|được nhiều người ưa thích|Football is popular at my school.|Bóng đá được ưa thích ở trường tớ.
unusual|adj|/ʌnˈjuːʒuəl/|khác thường|He has an unusual hobby: he collects old keys.|Cậu ấy có sở thích khác thường: sưu tầm chìa khóa cũ.
valuable|adj|/ˈvæljuəbl/|quý giá|This old coin is valuable.|Đồng xu cổ này quý giá.
responsibility|n|/rɪˌspɒnsəˈbɪləti/|sự chịu trách nhiệm|Keeping a pet teaches responsibility.|Nuôi thú cưng dạy ta tính trách nhiệm.
belong to|v|/bɪˈlɒŋ tə/|thuộc về|These books belong to my sister.|Những quyển sách này là của chị tớ.
take on|v|/teɪk ɒn/|nhận thêm (việc)|I take on more housework at weekends.|Cuối tuần tớ nhận làm thêm việc nhà.
enjoy|v|/ɪnˈdʒɔɪ/|thích, tận hưởng|They enjoy playing chess.|Các bạn ấy thích chơi cờ.`,
    { title: "Âm /ə/ và /ɜː/", intro: "Hai âm nghe giống chữ “ơ” của tiếng Việt, khác nhau ở độ dài.",
      sounds: [["/ə/", "“Ơ” ngắn, nhẹ, miệng thả lỏng. Chỉ nằm ở âm tiết không nhấn.", ["amazing", "yoga", "collect", "today"]], ["/ɜː/", "“Ơ” kéo dài, lưỡi giữ yên. Thường viết là ir, er, ur, or.", ["bird", "learn", "work", "surf"]]],
      tip: "Thấy ir, ur, er ở âm tiết được nhấn thì thường đọc /ɜː/. Chữ -er ở cuối từ (teacher) lại đọc /ə/ vì không nhấn." },
    [G("Thì hiện tại đơn", "Dùng để kể việc lặp lại nhiều lần (thói quen) và điều luôn đúng.",
      [["Khẳng định", "I / You / We / They + V · He / She / It + V-s/es", "She collects stamps."], ["Phủ định", "S + don’t / doesn’t + V", "He doesn’t like fishing."], ["Câu hỏi", "Do / Does + S + V?", "Do you play chess?"]],
      ["Thêm -es khi động từ tận cùng là o, s, x, ch, sh: go → goes, watch → watches.", "Phụ âm + y thì đổi y thành i rồi thêm -es: study → studies. Nguyên âm + y thì chỉ thêm -s: play → plays.", "Đã có does hoặc doesn’t thì động từ chính trở về nguyên mẫu.", "Dấu hiệu: every day, always, usually, often, sometimes, never. Trạng từ tần suất đứng trước động từ thường và sau be.", "Dùng cho lịch cố định: The class starts at 7 a.m.", "Have đổi thành has với he, she, it."],
      [["The sun rises in the east.", "Mặt trời mọc ở phía đông.", "Điều luôn đúng; the sun là một vật, thay bằng it nên thêm -s."], ["My brother doesn’t watch TV on Mondays.", "Em trai tớ không xem tivi vào thứ Hai.", "Đã có doesn’t nên watch không thêm -es."]],
      [["He don’t like coffee.", "He doesn’t like coffee.", "He đi với doesn’t."], ["Does she plays the piano?", "Does she play the piano?", "Does đã mang -s rồi, động từ chính để nguyên."]],
      ["My sister (go) ___ to the library every Sunday.", "goes. My sister thay bằng she; go tận cùng là o nên thêm -es."]),
    G("Động từ chỉ sự thích và không thích", "Sau like, love, enjoy, hate là một hoạt động, viết ở dạng V-ing.",
      [["Thích", "S + like / love / enjoy + V-ing", "I enjoy reading comics."], ["Không thích", "S + hate / dislike / don’t like + V-ing", "Tom hates getting up early."]],
      ["Mức độ từ thích đến ghét: love, enjoy, like, don’t like, hate.", "Bỏ e câm rồi thêm -ing: make → making, ride → riding.", "Gấp đôi phụ âm cuối: swim → swimming, jog → jogging.", "Enjoy luôn đi với V-ing, không đi với to V."],
      [["My parents love gardening.", "Bố mẹ tớ rất thích làm vườn.", "Love + V-ing."], ["She doesn’t like cooking.", "Bạn ấy không thích nấu ăn.", "Don’t/doesn’t like + V-ing."]],
      [["I enjoy to swim.", "I enjoy swimming.", "Enjoy chỉ đi với V-ing."]],
      ["Nam hates (wash) ___ the dishes.", "washing. Sau hate dùng V-ing."])]);

  U("e-health", "Healthy Living", "Sống khỏe", K1, "Nói về thói quen tốt và bệnh thường gặp; viết câu đơn đúng thứ tự.",
    "Câu đơn có một chủ ngữ và một vị ngữ. Thứ tự quen thuộc: chủ ngữ, động từ, tân ngữ, trạng ngữ.", `
healthy|adj|/ˈhelθi/|khỏe mạnh, lành mạnh|Vegetables are healthy food.|Rau là thức ăn lành mạnh.
health|n|/helθ/|sức khỏe|Sleep is good for your health.|Ngủ đủ tốt cho sức khỏe.
acne|n|/ˈækni/|mụn trứng cá|Many teenagers have acne.|Nhiều bạn tuổi teen bị mụn trứng cá.
pimple|n|/ˈpɪmpl/|nốt mụn|Don’t touch the pimple on your face.|Đừng sờ vào nốt mụn trên mặt.
avoid|v|/əˈvɔɪd/|tránh|You should avoid fast food.|Bạn nên tránh đồ ăn nhanh.
affect|v|/əˈfekt/|ảnh hưởng đến|Bad light affects your eyes.|Ánh sáng kém ảnh hưởng đến mắt.
chapped|adj|/tʃæpt/|bị nứt nẻ|My lips are chapped in winter.|Mùa đông môi tớ bị nẻ.
lip balm|n|/ˈlɪp bɑːm/|kem bôi môi|Lip balm helps dry lips.|Kem bôi môi tốt cho môi khô.
dim|adj|/dɪm/|lờ mờ, thiếu sáng|Don’t read in dim light.|Đừng đọc sách khi thiếu sáng.
eye drops|n|/ˈaɪ drɒps/|thuốc nhỏ mắt|The doctor gave me some eye drops.|Bác sĩ đưa tớ ít thuốc nhỏ mắt.
disease|n|/dɪˈziːz/|bệnh|Clean hands stop many diseases.|Tay sạch ngăn được nhiều bệnh.
virus|n|/ˈvaɪrəs/|vi-rút|The flu virus spreads quickly.|Vi-rút cúm lây nhanh.
fit|adj|/fɪt/|cân đối, khỏe khoắn|Swimming keeps you fit.|Bơi giúp bạn khỏe khoắn.
fat|n|/fæt/|chất béo, mỡ|Fried chicken has a lot of fat.|Gà rán có nhiều chất béo.
protein|n|/ˈprəʊtiːn/|chất đạm|Eggs and fish give us protein.|Trứng và cá cho ta chất đạm.
vitamin|n|/ˈvɪtəmɪn/|vitamin|Oranges have a lot of vitamin C.|Cam có nhiều vitamin C.
soybean|n|/ˈsɔɪbiːn/|đậu nành|Tofu is made from soybeans.|Đậu phụ làm từ đậu nành.
tofu|n|/ˈtəʊfuː/|đậu phụ|Tofu is cheap and healthy.|Đậu phụ rẻ và lành mạnh.
sunburn|n|/ˈsʌnbɜːn/|sự cháy nắng|Wear a hat to avoid sunburn.|Đội mũ để khỏi cháy nắng.
suncream|n|/ˈsʌnkriːm/|kem chống nắng|Put on suncream before you swim.|Bôi kem chống nắng trước khi bơi.
exercise|v, n|/ˈeksəsaɪz/|tập thể dục; bài tập|I exercise for twenty minutes a day.|Tớ tập thể dục hai mươi phút mỗi ngày.
indoors|adv|/ˌɪnˈdɔːz/|ở trong nhà|We play chess indoors when it rains.|Trời mưa thì bọn tớ chơi cờ trong nhà.`,
    { title: "Âm /f/ và /v/", intro: "Cả hai đều đặt răng trên chạm nhẹ môi dưới rồi thổi hơi. Khác nhau ở chỗ cổ họng có rung hay không.",
      sounds: [["/f/", "Chỉ có hơi, cổ họng không rung. Viết là f, ff, ph, gh.", ["food", "coffee", "photo", "laugh"]], ["/v/", "Cổ họng rung. Viết là v. Riêng từ of đọc /ɒv/.", ["vitamin", "avoid", "seven", "of"]]],
      tip: "Đặt tay lên cổ: đọc /v/ thấy rung, đọc /f/ thì không." },
    [G("Câu đơn", "Câu đơn chỉ có một ý: ai (cái gì) làm gì, hoặc như thế nào. Nó có một chủ ngữ và một vị ngữ.",
      [["S + V", "Chủ ngữ + động từ", "The baby is sleeping."], ["S + V + O", "thêm tân ngữ: làm gì, với cái gì", "Lan drinks milk."], ["S + V + O + A", "thêm trạng ngữ: khi nào, ở đâu, thế nào", "Lan drinks milk every morning."]],
      ["Chủ ngữ có thể là cụm dài hoặc gồm hai người: Nam and Hoa eat vegetables.", "Hai động từ chung một chủ ngữ vẫn là câu đơn: She gets up and washes her face.", "Tiếng Anh không bỏ chủ ngữ như tiếng Việt: It is raining.", "Trạng ngữ chỉ thời gian thường để cuối câu, có thể đưa lên đầu câu.", "Không chen trạng ngữ vào giữa động từ và tân ngữ."],
      [["My father and I ride bikes at weekends.", "Cuối tuần bố và tớ đạp xe.", "S = My father and I, V = ride, O = bikes, A = at weekends."], ["Fresh fruit is good for your skin.", "Hoa quả tươi tốt cho da.", "S = Fresh fruit, phần còn lại là vị ngữ."]],
      [["Is very hot today.", "It is very hot today.", "Câu tiếng Anh phải có chủ ngữ."], ["I drink every day water.", "I drink water every day.", "Tân ngữ đứng ngay sau động từ."]],
      ["Sắp xếp: every morning / exercises / my mother", "My mother exercises every morning. Chủ ngữ, động từ, rồi trạng ngữ."]),
    G("Khuyên bạn giữ sức khỏe", "Muốn khuyên ngắn gọn, bắt đầu bằng động từ hoặc dùng should.",
      [["Nên làm", "V + ... · You should + V", "Eat more vegetables."], ["Không nên", "Don’t + V · You shouldn’t + V", "Don’t stay up late."], ["Hãy tránh", "Avoid + N / V-ing", "Avoid eating sweets at night."]],
      ["More + danh từ: thêm; less + danh từ không đếm được: bớt.", "Câu mệnh lệnh không có chủ ngữ, động từ để nguyên mẫu.", "Keep + tính từ: giữ cho. Keep fit, keep clean."],
      [["Drink more water and less cola.", "Uống nhiều nước hơn và bớt nước ngọt.", "Water và cola không đếm được nên dùng more, less."]],
      [["Avoid to eat junk food.", "Avoid eating junk food.", "Avoid đi với V-ing."]],
      ["___ touch your face with dirty hands. (Do / Don’t)", "Don’t. Đây là lời khuyên không nên làm."])]);

  U("e-community", "Community Service", "Phục vụ cộng đồng", K1, "Kể việc tốt đã làm bằng thì quá khứ đơn.",
    "Việc đã xong trong quá khứ dùng V-ed hoặc dạng bất quy tắc. Có did hoặc didn’t thì động từ trở về nguyên mẫu.", `
community|n|/kəˈmjuːnəti/|cộng đồng|Our community has a small library.|Khu tớ ở có một thư viện nhỏ.
volunteer|v, n|/ˌvɒlənˈtɪə/|làm tình nguyện; tình nguyện viên|She volunteers at a hospital.|Chị ấy làm tình nguyện ở bệnh viện.
donate|v|/dəʊˈneɪt/|quyên góp, tặng|We donated warm clothes last winter.|Mùa đông trước bọn tớ quyên góp áo ấm.
homeless|adj|/ˈhəʊmləs/|vô gia cư|They cook for homeless people.|Họ nấu ăn cho người vô gia cư.
elderly|adj|/ˈeldəli/|cao tuổi|He helps elderly people cross the road.|Cậu ấy giúp người cao tuổi qua đường.
nursing home|n|/ˈnɜːsɪŋ həʊm/|viện dưỡng lão|We sang songs at a nursing home.|Bọn tớ hát ở một viện dưỡng lão.
orphanage|n|/ˈɔːfənɪdʒ/|trại trẻ mồ côi|The club gave books to an orphanage.|Câu lạc bộ tặng sách cho trại trẻ mồ côi.
tutor|v|/ˈtjuːtə/|dạy kèm|Hoa tutors two younger children.|Hoa dạy kèm hai em nhỏ.
plant|v|/plɑːnt/|trồng cây|We planted trees along the river.|Bọn tớ trồng cây dọc bờ sông.
pick up litter|v|/pɪk ʌp ˈlɪtə/|nhặt rác|Our class picked up litter in the park.|Lớp tớ nhặt rác trong công viên.
clean-up activity|n|/ˈkliːn ʌp ækˈtɪvəti/|hoạt động dọn dẹp|The clean-up activity started at 7 a.m.|Hoạt động dọn dẹp bắt đầu lúc 7 giờ sáng.
exchange|v|/ɪksˈtʃeɪndʒ/|trao đổi|You can exchange paper for notebooks.|Bạn có thể đổi giấy lấy vở.
recycle|v|/ˌriːˈsaɪkl/|tái chế|We recycle plastic bottles.|Bọn tớ tái chế chai nhựa.
flooded|adj|/ˈflʌdɪd/|bị ngập lụt|They sent food to flooded villages.|Họ gửi thức ăn đến các làng bị lụt.
mountainous|adj|/ˈmaʊntənəs/|thuộc vùng núi|He teaches in a mountainous area.|Thầy dạy ở vùng núi.
rural area|n|/ˈrʊərəl ˈeəriə/|vùng nông thôn|Children in rural areas need books.|Trẻ em ở nông thôn cần sách.
provide|v|/prəˈvaɪd/|cung cấp|The school provides free lunches.|Trường cung cấp bữa trưa miễn phí.
develop|v|/dɪˈveləp/|phát triển|Volunteering develops your skills.|Làm tình nguyện phát triển kĩ năng của bạn.
skill|n|/skɪl/|kĩ năng|I learned many useful skills.|Tớ học được nhiều kĩ năng có ích.
proud|adj|/praʊd/|tự hào|Mum was proud of me.|Mẹ tự hào về tớ.
teenager|n|/ˈtiːneɪdʒə/|thanh thiếu niên|Many teenagers joined the project.|Nhiều bạn tuổi teen tham gia dự án.
board game|n|/ˈbɔːd ɡeɪm/|trò chơi trên bàn cờ|We played board games with the children.|Bọn tớ chơi cờ với các em nhỏ.`,
    { title: "Đuôi -ed: /t/, /d/, /ɪd/", intro: "Đuôi -ed có ba cách đọc, tùy vào âm cuối của động từ (âm, không phải chữ cái).",
      sounds: [["/ɪd/", "Sau âm /t/ và /d/: đọc thêm một âm tiết.", ["donated", "wanted", "needed", "provided"]], ["/t/", "Sau âm không rung: /p/, /k/, /f/, /s/, /ʃ/, /tʃ/, /θ/.", ["helped", "picked", "washed", "watched"]], ["/d/", "Sau các âm còn lại.", ["cleaned", "played", "recycled", "tutored"]]],
      tip: "Laughed đọc /t/ vì gh ở đây là âm /f/. Đọc âm, đừng nhìn chữ." },
    [G("Thì quá khứ đơn", "Dùng để kể việc đã xảy ra và đã xong. Thời gian thường nói rõ: yesterday, last week, two days ago, in 2020.",
      [["Khẳng định", "S + V-ed / V2", "We planted ten trees."], ["Phủ định", "S + didn’t + V", "They didn’t go home early."], ["Câu hỏi", "Did + S + V?", "Did you join the club?"], ["Với be", "I / He / She / It was · You / We / They were", "The children were happy."]],
      ["Có quy tắc: help → helped, donate → donated, study → studied, stop → stopped.", "Bất quy tắc phải học thuộc: go → went, give → gave, buy → bought, teach → taught, make → made, see → saw, send → sent, take → took.", "Có did, didn’t thì động từ chính để nguyên mẫu.", "Was, were không dùng thêm did: She wasn’t at home. Were you tired?", "Ago đứng sau khoảng thời gian: three days ago."],
      [["Last summer, we taught English to street children.", "Hè trước bọn tớ dạy tiếng Anh cho trẻ em đường phố.", "Last summer là quá khứ; teach → taught."], ["Did Minh send the books yesterday?", "Hôm qua Minh gửi sách chưa?", "Có Did nên send để nguyên."]],
      [["We didn’t went there.", "We didn’t go there.", "Sau didn’t dùng nguyên mẫu."], ["They was tired.", "They were tired.", "They đi với were."]],
      ["Our club (give) ___ 50 notebooks to the school last month.", "gave. Last month là quá khứ; give là động từ bất quy tắc."])]);

  U("e-music", "Music and Arts", "Âm nhạc và nghệ thuật", K1, "So sánh hai người, hai vật bằng like, different from, (not) as ... as.",
    "Giống nhau: like hoặc as + tính từ + as. Khác nhau: different from. Không bằng: not as + tính từ + as.", `
musical instrument|n|/ˌmjuːzɪkl ˈɪnstrəmənt/|nhạc cụ|The dan bau is a Vietnamese musical instrument.|Đàn bầu là một nhạc cụ Việt Nam.
perform|v|/pəˈfɔːm/|biểu diễn|Our band performed on Friday.|Ban nhạc của bọn tớ biểu diễn hôm thứ Sáu.
performance|n|/pəˈfɔːməns/|buổi biểu diễn|The performance lasted two hours.|Buổi biểu diễn kéo dài hai giờ.
compose|v|/kəmˈpəʊz/|sáng tác (nhạc)|He composed this song in 1995.|Ông sáng tác bài này năm 1995.
composer|n|/kəmˈpəʊzə/|nhà soạn nhạc|Mozart was a great composer.|Mozart là nhà soạn nhạc vĩ đại.
anthem|n|/ˈænθəm/|bài quốc ca|We sing the national anthem on Mondays.|Thứ Hai bọn tớ hát quốc ca.
concert|n|/ˈkɒnsət/|buổi hòa nhạc|The concert starts at 8 p.m.|Buổi hòa nhạc bắt đầu lúc 8 giờ tối.
folk music|n|/ˈfəʊk mjuːzɪk/|nhạc dân gian|My grandfather loves folk music.|Ông tớ rất thích nhạc dân gian.
country music|n|/ˈkʌntri mjuːzɪk/|nhạc đồng quê|Country music comes from the USA.|Nhạc đồng quê có nguồn gốc từ Mĩ.
gallery|n|/ˈɡæləri/|phòng tranh|The gallery is open every day.|Phòng tranh mở cửa mỗi ngày.
exhibition|n|/ˌeksɪˈbɪʃn/|cuộc triển lãm|We saw an exhibition of children’s art.|Bọn tớ xem triển lãm tranh thiếu nhi.
portrait|n|/ˈpɔːtreɪt/|bức chân dung|She painted a portrait of her mother.|Bạn ấy vẽ chân dung mẹ.
photography|n|/fəˈtɒɡrəfi/|nhiếp ảnh|Photography is my favourite subject.|Nhiếp ảnh là môn tớ thích nhất.
sculpture|n|/ˈskʌlptʃə/|tác phẩm điêu khắc|There is a stone sculpture in the park.|Có một tác phẩm điêu khắc đá trong công viên.
puppet|n|/ˈpʌpɪt/|con rối|The puppet can move its arms.|Con rối cử động được tay.
water puppetry|n|/ˈwɔːtə ˈpʌpɪtri/|múa rối nước|Water puppetry began in northern Viet Nam.|Múa rối nước bắt đầu ở miền Bắc Việt Nam.
control|v|/kənˈtrəʊl/|điều khiển|Artists control the puppets with long poles.|Nghệ sĩ điều khiển rối bằng sào dài.
character|n|/ˈkærəktə/|nhân vật|Teu is a funny character.|Chú Tễu là nhân vật vui nhộn.
originate|v|/əˈrɪdʒɪneɪt/|bắt nguồn|This dance originated in Spain.|Điệu nhảy này bắt nguồn từ Tây Ban Nha.
prefer|v|/prɪˈfɜː/|thích hơn|I prefer drawing to singing.|Tớ thích vẽ hơn hát.
talented|adj|/ˈtæləntɪd/|có tài|She is a talented singer.|Chị ấy là ca sĩ có tài.
paint|v|/peɪnt/|vẽ bằng màu, sơn|He paints beautiful landscapes.|Chú ấy vẽ phong cảnh rất đẹp.`,
    { title: "Âm /ʃ/ và /ʒ/", intro: "Hai âm đều chu môi ra trước. /ʃ/ giống tiếng “suỵt”, /ʒ/ cũng vậy nhưng cổ họng rung.",
      sounds: [["/ʃ/", "Như “suỵt”, không rung. Viết là sh, ti, ci, ss.", ["show", "exhibition", "musician", "Russia"]], ["/ʒ/", "Chu môi và rung cổ. Hay viết là si, su.", ["pleasure", "usually", "decision", "television"]]],
      tip: "Đuôi -tion thường đọc /ʃn/ (exhibition). Đuôi -sion sau nguyên âm thường đọc /ʒn/ (television, decision)." },
    [G("Giống và khác: like, different from", "Like nghĩa là “giống như”. Different from nghĩa là “khác với”. Cả hai đứng sau be.",
      [["Giống", "S + be + like + N", "This song is like a lullaby."], ["Khác", "S + be + different from + N", "My taste is different from yours."]],
      ["Like ở đây là giới từ, không phải động từ “thích”, nên phải có be: He is like his father.", "Like cũng đi với look, sound: It sounds like rain.", "Different đi với from, không đi với with."],
      [["Your guitar is like mine.", "Đàn của cậu giống đàn của tớ.", "Be + like."], ["Folk music is different from rock.", "Nhạc dân gian khác nhạc rock.", "Different from."]],
      [["He like his father. (ý: giống)", "He is like his father.", "Like nghĩa “giống” cần có be."], ["It is different with my picture.", "It is different from my picture.", "Different đi với from."]],
      ["Her voice is different ___ her sister’s.", "from. Different luôn đi với from."]),
    G("So sánh bằng: (not) as ... as", "Hai bên bằng nhau thì dùng as + tính từ + as. Thêm not thì bên trước kém bên sau.",
      [["Bằng nhau", "S + be + as + adj + as + N", "The film is as good as the book."], ["Không bằng", "S + be + not as + adj + as + N", "The book isn’t as long as the film."]],
      ["Giữa hai chữ as là tính từ gốc: không thêm -er, không thêm more.", "A isn’t as tall as B có nghĩa là B cao hơn A.", "Với động từ thường, dùng trạng từ: She sings as well as her mother."],
      [["Hoa is as tall as Mai.", "Hoa cao bằng Mai.", "Tính từ tall giữ nguyên."], ["This painting isn’t as expensive as that one.", "Bức này không đắt bằng bức kia.", "Nghĩa là bức kia đắt hơn."]],
      [["He is as taller as me.", "He is as tall as me.", "Giữa as ... as là tính từ gốc."]],
      ["The drums are louder than the piano. = The piano isn’t ___ the drums.", "as loud as. Đàn piano không to bằng trống."])]);

  U("e-food", "Food and Drink", "Đồ ăn và thức uống", K1, "Nói về món ăn, nguyên liệu; dùng some, a lot of, lots of; hỏi số lượng với How much, How many.",
    "Danh từ đếm được có số nhiều (eggs). Danh từ không đếm được không thêm -s (rice, milk). Some, a lot of, lots of đi được với cả hai.", `
beef|n|/biːf/|thịt bò|Pho with beef is my favourite.|Phở bò là món tớ thích nhất.
pork|n|/pɔːk/|thịt lợn|Mum buys pork at the market.|Mẹ mua thịt lợn ở chợ.
shrimp|n|/ʃrɪmp/|con tôm|There are some shrimps in the soup.|Trong canh có mấy con tôm.
eel|n|/iːl/|con lươn|Eel soup is famous in Nghe An.|Súp lươn nổi tiếng ở Nghệ An.
noodles|n|/ˈnuːdlz/|mì, bún, phở|I had noodles for breakfast.|Bữa sáng tớ ăn mì.
omelette|n|/ˈɒmlət/|trứng tráng|An omelette needs two eggs.|Món trứng tráng cần hai quả trứng.
pancake|n|/ˈpænkeɪk/|bánh kếp|She put honey on the pancake.|Bạn ấy rưới mật ong lên bánh kếp.
spring roll|n|/ˌsprɪŋ ˈrəʊl/|nem rán, chả giò|We make spring rolls for Tet.|Nhà tớ làm nem rán ăn Tết.
soup|n|/suːp/|canh, súp|This soup is too salty.|Canh này mặn quá.
sauce|n|/sɔːs/|nước chấm, nước xốt|Dip it in fish sauce.|Chấm vào nước mắm đi.
butter|n|/ˈbʌtə/|bơ|I’d like some butter on my toast.|Cho tớ ít bơ lên bánh mì nướng.
flour|n|/ˈflaʊə/|bột mì|We need a lot of flour for the cake.|Cần nhiều bột cho cái bánh.
salt|n|/sɔːlt/|muối|Add a teaspoon of salt.|Cho một thìa cà phê muối.
pepper|n|/ˈpepə/|hạt tiêu|Do you want some pepper?|Cậu muốn thêm hạt tiêu không?
onion|n|/ˈʌnjən/|củ hành|Onions make me cry.|Hành làm tớ chảy nước mắt.
ingredient|n|/ɪnˈɡriːdiənt/|nguyên liệu nấu ăn|What ingredients do we need?|Bọn mình cần nguyên liệu gì?
recipe|n|/ˈresəpi/|công thức nấu ăn|This is my grandma’s recipe.|Đây là công thức của bà tớ.
lemonade|n|/ˌleməˈneɪd/|nước chanh|A glass of lemonade is great in summer.|Mùa hè uống cốc nước chanh thì tuyệt.
mineral water|n|/ˈmɪnərəl wɔːtə/|nước khoáng|Can I have a bottle of mineral water?|Cho tôi một chai nước khoáng được không?
green tea|n|/ˌɡriːn ˈtiː/|trà xanh, chè xanh|Grandpa drinks green tea every day.|Ngày nào ông cũng uống chè xanh.
fried|adj|/fraɪd/|được chiên, rán|Fried rice is easy to cook.|Cơm rang dễ nấu.
teaspoon|n|/ˈtiːspuːn/|thìa cà phê|Put in two teaspoons of sugar.|Cho hai thìa cà phê đường.`,
    { title: "Âm /ɒ/ và /ɔː/", intro: "/ɒ/ là “o” ngắn, dứt khoát. /ɔː/ là “o” kéo dài, môi tròn hơn.",
      sounds: [["/ɒ/", "Ngắn. Hay viết là o giữa hai phụ âm.", ["hot", "bottle", "pot", "soft"]], ["/ɔː/", "Dài, môi tròn. Hay viết là or, al, au, aw, our.", ["pork", "salt", "sauce", "water"]]],
      tip: "Pot (cái nồi) ngắn, port (cảng) dài. Đọc sai độ dài là thành từ khác." },
    [G("Danh từ đếm được và không đếm được", "Đếm được từng cái thì có số ít, số nhiều. Không tách ra đếm được thì không có số nhiều.",
      [["Đếm được", "an egg, two eggs", "There are three eggs."], ["Không đếm được", "rice, water, salt, milk, beef", "There is some rice."]],
      ["Không đếm được đi với is, không đi với a/an và không thêm -s.", "Muốn đếm thì mượn vật chứa: a bottle of water, two bowls of rice, a kilo of beef.", "Khi mượn vật chứa, số nhiều nằm ở vật chứa: three glasses of milk."],
      [["There is some milk in the fridge.", "Có ít sữa trong tủ lạnh.", "Milk không đếm được nên dùng is."]],
      [["I need three breads.", "I need three loaves of bread.", "Bread không đếm được, phải mượn loaf (ổ)."]],
      ["There ___ a lot of sugar in this cake. (is / are)", "is. Sugar không đếm được."]),
    G("Some, a lot of, lots of", "Some là “một ít, vài”. A lot of và lots of là “nhiều”. Không cần nói số chính xác.",
      [["Một ít", "some + N số nhiều / N không đếm được", "some onions, some salt"], ["Nhiều", "a lot of = lots of + N số nhiều / N không đếm được", "a lot of eggs, lots of water"], ["Hỏi số lượng", "How many + N số nhiều? · How much + N không đếm được?", "How many eggs? How much milk?"]],
      ["Some dùng trong câu khẳng định, và trong câu mời, câu xin: Would you like some tea?", "Any dùng trong câu phủ định và câu hỏi thông thường: There isn’t any milk.", "Động từ theo danh từ đứng sau: a lot of eggs are, a lot of milk is.", "Lots of thân mật hơn a lot of, nghĩa như nhau."],
      [["How much water do you drink a day?", "Một ngày cậu uống bao nhiêu nước?", "Water không đếm được nên dùng How much."], ["Can I have some juice, please?", "Cho tớ xin ít nước ép được không?", "Câu xin nên dùng some."]],
      [["How much eggs do you need?", "How many eggs do you need?", "Eggs đếm được."], ["There is a lot of vegetables.", "There are a lot of vegetables.", "Vegetables là số nhiều."]],
      ["How ___ tomatoes do we need for the soup?", "many. Tomatoes đếm được, số nhiều."])]);

  U("e-school", "A Visit to a School", "Thăm một ngôi trường", K1, "Giới thiệu trường học; dùng giới từ at, in, on chỉ thời gian và nơi chốn.",
    "Thời gian: at + giờ, on + ngày, in + tháng, năm, buổi. Nơi chốn: at + điểm, on + bề mặt, in + không gian bên trong.", `
lower secondary school|n|/ˌləʊə ˈsekəndri skuːl/|trường trung học cơ sở|I study at a lower secondary school.|Tớ học ở trường trung học cơ sở.
facility|n|/fəˈsɪləti/|cơ sở vật chất, tiện nghi|The school has modern facilities.|Trường có cơ sở vật chất hiện đại.
equipment|n|/ɪˈkwɪpmənt/|trang thiết bị|The gym has new equipment.|Phòng thể dục có thiết bị mới.
laboratory|n|/ləˈbɒrətri/|phòng thí nghiệm|We do experiments in the laboratory.|Bọn tớ làm thí nghiệm ở phòng thí nghiệm.
projector|n|/prəˈdʒektə/|máy chiếu|There is a projector in every classroom.|Phòng học nào cũng có máy chiếu.
entrance exam|n|/ˈentrəns ɪɡˌzæm/|kì thi đầu vào|She passed the entrance exam.|Bạn ấy đỗ kì thi đầu vào.
midterm|adj|/ˌmɪdˈtɜːm/|giữa học kì|Our midterm test is in November.|Bài kiểm tra giữa kì của bọn tớ vào tháng Mười Một.
gifted|adj|/ˈɡɪftɪd/|có năng khiếu|It is a school for gifted students.|Đó là trường cho học sinh năng khiếu.
private|adj|/ˈpraɪvət/|tư, riêng|Her brother goes to a private school.|Em trai bạn ấy học trường tư.
outdoor|adj|/ˈaʊtdɔː/|ngoài trời|We love outdoor activities.|Bọn tớ rất thích hoạt động ngoài trời.
extra|adj|/ˈekstrə/|thêm|He has extra English classes.|Cậu ấy học thêm tiếng Anh.
library|n|/ˈlaɪbrəri/|thư viện|The library is next to the gym.|Thư viện ở cạnh phòng thể dục.
playground|n|/ˈpleɪɡraʊnd/|sân chơi|Students run in the playground.|Học sinh chạy trong sân chơi.
canteen|n|/kænˈtiːn/|căng tin|We have lunch in the canteen.|Bọn tớ ăn trưa ở căng tin.
service|n|/ˈsɜːvɪs/|dịch vụ|The school bus service is free.|Dịch vụ xe buýt của trường miễn phí.
share|v|/ʃeə/|chia sẻ|We share ideas in groups.|Bọn tớ chia sẻ ý kiến theo nhóm.
celebrate|v|/ˈselɪbreɪt/|kỉ niệm, tổ chức|We celebrate Teachers’ Day in November.|Bọn tớ kỉ niệm Ngày Nhà giáo vào tháng Mười Một.
well-known|adj|/ˌwel ˈnəʊn/|nổi tiếng|Chu Van An is a well-known school.|Chu Văn An là ngôi trường nổi tiếng.
royal|adj|/ˈrɔɪəl/|thuộc hoàng gia|The king built a royal school.|Nhà vua xây một ngôi trường hoàng gia.
resource|n|/rɪˈsɔːs/|nguồn tài liệu, tài nguyên|The website has many learning resources.|Trang web có nhiều tài liệu học.
classmate|n|/ˈklɑːsmeɪt/|bạn cùng lớp|My classmates are friendly.|Các bạn cùng lớp tớ thân thiện.
education|n|/ˌedʒuˈkeɪʃn/|giáo dục|Education opens many doors.|Giáo dục mở ra nhiều cơ hội.`,
    { title: "Âm /tʃ/ và /dʒ/", intro: "/tʃ/ gần giống “ch” bật hơi mạnh. /dʒ/ có miệng y như vậy nhưng cổ họng rung.",
      sounds: [["/tʃ/", "Bật hơi, không rung. Viết là ch, tch, tu.", ["cheap", "teacher", "watch", "picture"]], ["/dʒ/", "Rung cổ. Viết là j, g trước e hoặc i, dge.", ["project", "gym", "large", "bridge"]]],
      tip: "Ch không phải lúc nào cũng là /tʃ/: school, chemistry đọc /k/; machine đọc /ʃ/." },
    [G("Giới từ chỉ thời gian: at, on, in", "Từ nhỏ đến lớn: at cho giờ, on cho ngày, in cho khoảng dài hơn ngày.",
      [["at", "giờ, noon, night, lunchtime", "at 7 o’clock, at night"], ["on", "thứ, ngày tháng, ngày lễ có chữ Day", "on Monday, on 5th May"], ["in", "tháng, mùa, năm, buổi", "in June, in 2025, in the morning"]],
      ["At night nhưng in the morning, in the afternoon, in the evening.", "Có tên thứ đứng trước buổi thì dùng on: on Monday morning.", "Không dùng giới từ trước last, next, this, every: We met last Sunday."],
      [["The meeting is at 9 a.m. on Friday.", "Cuộc họp lúc 9 giờ sáng thứ Sáu.", "Giờ dùng at, thứ dùng on."]],
      [["My birthday is in 10th May.", "My birthday is on 10th May.", "Có ngày cụ thể thì dùng on."], ["See you on next Monday.", "See you next Monday.", "Trước next không có giới từ."]],
      ["School starts ___ September.", "in. September là tháng, không có ngày cụ thể."]),
    G("Giới từ chỉ nơi chốn: at, on, in", "At là một điểm, on là trên bề mặt, in là ở bên trong.",
      [["at", "điểm, địa điểm, sự kiện", "at the bus stop, at school, at home"], ["on", "bề mặt, tầng, con đường", "on the wall, on the first floor"], ["in", "bên trong phòng, hộp, thành phố, nước", "in the classroom, in Ha Noi"]],
      ["At + số nhà: at 25 Tran Phu Street.", "On the left, on the right: bên trái, bên phải.", "In the middle: ở giữa. In front of: ở phía trước.", "Trong tiếng Anh của Anh, the first floor là tầng ngay trên tầng trệt (ground floor), tức tầng hai theo cách gọi miền Bắc."],
      [["The students are in the library.", "Học sinh đang ở trong thư viện.", "Bên trong căn phòng."], ["There is a map on the wall.", "Có tấm bản đồ trên tường.", "Bức tường là bề mặt."]],
      [["I live at Da Nang.", "I live in Da Nang.", "Thành phố dùng in."], ["The clock is in the wall.", "The clock is on the wall.", "Treo trên bề mặt tường thì dùng on."]],
      ["Let’s meet ___ the school gate.", "at. Cổng trường là điểm hẹn."])]);

  U("e-traffic", "Traffic", "Giao thông", K2, "Nói về phương tiện, biển báo, khoảng cách với It; khuyên bằng should, shouldn’t.",
    "Nói khoảng cách: It is about 2 km from A to B. Khuyên: should / shouldn’t + động từ nguyên mẫu.", `
vehicle|n|/ˈviːəkl/|xe cộ, phương tiện|Bikes and cars are vehicles.|Xe đạp và ô tô là phương tiện giao thông.
plane|n|/pleɪn/|máy bay|The plane landed at noon.|Máy bay hạ cánh lúc trưa.
passenger|n|/ˈpæsɪndʒə/|hành khách|All passengers must sit down.|Mọi hành khách phải ngồi xuống.
pedestrian|n|/pəˈdestriən/|người đi bộ|This path is for pedestrians.|Lối này dành cho người đi bộ.
pavement|n|/ˈpeɪvmənt/|vỉa hè|Walk on the pavement, please.|Xin đi trên vỉa hè.
zebra crossing|n|/ˌzebrə ˈkrɒsɪŋ/|vạch kẻ cho người đi bộ|Cross the street at the zebra crossing.|Qua đường ở vạch kẻ cho người đi bộ.
road sign|n|/ˈrəʊd saɪn/|biển báo giao thông|That road sign means “No parking”.|Biển báo đó nghĩa là “Cấm đỗ xe”.
traffic jam|n|/ˈtræfɪk dʒæm/|tắc đường|There is a traffic jam at rush hour.|Giờ cao điểm hay tắc đường.
traffic light|n|/ˈtræfɪk laɪt/|đèn giao thông|Stop when the traffic light is red.|Dừng lại khi đèn đỏ.
obey traffic rules|v|/əˈbeɪ ˈtræfɪk ruːlz/|tuân theo luật giao thông|Everyone should obey traffic rules.|Mọi người nên tuân theo luật giao thông.
seatbelt|n|/ˈsiːtbelt/|đai an toàn|Fasten your seatbelt before we go.|Thắt đai an toàn trước khi đi nhé.
helmet|n|/ˈhelmɪt/|mũ bảo hiểm|You must wear a helmet on a motorbike.|Đi xe máy phải đội mũ bảo hiểm.
handlebars|n|/ˈhændlbɑːz/|tay lái, ghi đông|Keep both hands on the handlebars.|Giữ hai tay trên ghi đông.
lane|n|/leɪn/|làn đường|Buses have their own lane.|Xe buýt có làn riêng.
signal|n|/ˈsɪɡnəl/|tín hiệu|Give a signal before you turn.|Ra tín hiệu trước khi rẽ.
safety|n|/ˈseɪfti/|sự an toàn|Safety comes first.|An toàn là trên hết.
distance|n|/ˈdɪstəns/|khoảng cách|The distance is about ten kilometres.|Khoảng cách chừng mười ki-lô-mét.
bumpy|adj|/ˈbʌmpi/|gập ghềnh, nhiều ổ gà|The road to the village is bumpy.|Đường về làng gập ghềnh.
crowded|adj|/ˈkraʊdɪd/|đông đúc|The bus is crowded in the morning.|Buổi sáng xe buýt đông.
fine|v|/faɪn/|phạt tiền|The police fined him for speeding.|Cảnh sát phạt anh ấy vì chạy quá tốc độ.
fly|v|/flaɪ/|bay, đi máy bay|We fly to Hue tomorrow.|Ngày mai nhà tớ bay vào Huế.
sail|v|/seɪl/|đi thuyền buồm|They sailed around the island.|Họ đi thuyền buồm quanh đảo.`,
    { title: "Âm /aɪ/ và /eɪ/", intro: "/aɪ/ gần như “ai” trong “cái”. /eɪ/ gần như “ây” trong “mây”.",
      sounds: [["/aɪ/", "Từ a trượt sang i. Viết là i-e, y, igh.", ["bike", "fly", "light", "sign"]], ["/eɪ/", "Từ e trượt sang i. Viết là a-e, ai, ay.", ["plane", "lane", "train", "pavement"]]],
      tip: "Chữ e câm ở cuối làm nguyên âm trước đọc như tên chữ cái: plan /æ/ thành plane /eɪ/." },
    [G("It chỉ khoảng cách", "Muốn nói từ đây đến kia bao xa, tiếng Anh mở đầu bằng It.",
      [["Hỏi", "How far is it from A to B?", "How far is it from here to the zoo?"], ["Trả lời", "It is (about) + khoảng cách + from A to B", "It’s about two kilometres."]],
      ["It ở đây không chỉ vật nào, chỉ để làm chủ ngữ.", "About nghĩa là khoảng chừng.", "From: từ. To: đến."],
      [["It is 300 metres from my house to the bus stop.", "Từ nhà tớ đến bến xe buýt là 300 mét.", "It + is + khoảng cách + from ... to ..."]],
      [["From my house to school is about 1 km.", "It is about 1 km from my house to school.", "Câu nói khoảng cách bắt đầu bằng It."]],
      ["Viết lại: The distance between Nam’s house and the park is 500 metres. → It ...", "It is 500 metres from Nam’s house to the park."]),
    G("Should và shouldn’t", "Should là nên, shouldn’t là không nên. Dùng khi khuyên ai đó.",
      [["Nên", "S + should + V", "You should wear a helmet."], ["Không nên", "S + shouldn’t + V", "He shouldn’t ride so fast."], ["Hỏi", "Should + S + V?", "Should we take a bus?"]],
      ["Should không thêm -s với he, she, it.", "Sau should là động từ nguyên mẫu, không có to.", "Muốn lời khuyên nhẹ hơn: I think you should ..."],
      [["You shouldn’t use your phone while cycling.", "Bạn không nên dùng điện thoại khi đạp xe.", "Shouldn’t + use."]],
      [["She shoulds go now.", "She should go now.", "Should không đổi theo chủ ngữ."], ["You should to stop.", "You should stop.", "Sau should không có to."]],
      ["The light is red. We ___ cross the street now.", "shouldn’t. Đèn đỏ thì không nên qua đường."])]);

  U("e-films", "Films", "Phim ảnh", K2, "Kể tên loại phim, nhận xét phim; nối hai ý trái ngược bằng although, though, however.",
    "Although, though nối hai mệnh đề trong MỘT câu. However đứng đầu câu thứ hai và có dấu phẩy theo sau.", `
comedy|n|/ˈkɒmədi/|phim hài|I laughed a lot at that comedy.|Phim hài đó làm tớ cười nhiều.
horror film|n|/ˈhɒrə fɪlm/|phim kinh dị|She never watches horror films.|Bạn ấy không bao giờ xem phim kinh dị.
documentary|n|/ˌdɒkjuˈmentri/|phim tài liệu|We watched a documentary about whales.|Bọn tớ xem phim tài liệu về cá voi.
science fiction|n|/ˌsaɪəns ˈfɪkʃn/|khoa học viễn tưởng|Science fiction often shows future life.|Phim viễn tưởng hay nói về cuộc sống tương lai.
fantasy|n|/ˈfæntəsi/|phim giả tưởng|The fantasy is about a brave wizard.|Phim giả tưởng ấy kể về một phù thủy dũng cảm.
cartoon|n|/kɑːˈtuːn/|phim hoạt hình|My little brother loves cartoons.|Em trai tớ mê phim hoạt hình.
director|n|/dəˈrektə/|đạo diễn|The director is only thirty years old.|Đạo diễn mới ba mươi tuổi.
star|v|/stɑː/|đóng vai chính|Two young actors star in this film.|Hai diễn viên trẻ đóng vai chính trong phim này.
acting|n|/ˈæktɪŋ/|diễn xuất|The acting was excellent.|Diễn xuất rất tuyệt.
review|n|/rɪˈvjuː/|bài phê bình|I read the review before buying a ticket.|Tớ đọc bài phê bình trước khi mua vé.
poster|n|/ˈpəʊstə/|áp phích quảng cáo|There is a film poster near the door.|Có tấm áp phích phim gần cửa.
survey|n|/ˈsɜːveɪ/|cuộc khảo sát|We did a survey about films.|Bọn tớ làm khảo sát về phim.
dull|adj|/dʌl/|buồn tẻ, chán|The story was dull and slow.|Câu chuyện tẻ nhạt và chậm.
confusing|adj|/kənˈfjuːzɪŋ/|khó hiểu, gây rối|The ending is confusing.|Cái kết khó hiểu.
enjoyable|adj|/ɪnˈdʒɔɪəbl/|thú vị|It was an enjoyable evening.|Đó là một buổi tối thú vị.
gripping|adj|/ˈɡrɪpɪŋ/|hấp dẫn, lôi cuốn|The film is so gripping that nobody left.|Phim hấp dẫn đến mức không ai bỏ về.
moving|adj|/ˈmuːvɪŋ/|cảm động|The last scene is very moving.|Cảnh cuối rất cảm động.
scary|adj|/ˈskeəri/|đáng sợ|The ghost looks scary.|Con ma trông đáng sợ.
frightening|adj|/ˈfraɪtnɪŋ/|làm sợ hãi|I heard a frightening noise.|Tớ nghe một tiếng động đáng sợ.
shocking|adj|/ˈʃɒkɪŋ/|gây sửng sốt|The news was shocking.|Tin đó gây sửng sốt.
violent|adj|/ˈvaɪələnt/|có nhiều cảnh bạo lực|This film is too violent for children.|Phim này quá bạo lực với trẻ em.
must-see|n|/ˌmʌst ˈsiː/|phim nên xem|This cartoon is a must-see.|Phim hoạt hình này rất nên xem.`,
    { title: "Âm /ɪə/ và /eə/", intro: "/ɪə/ gần như “ia” trong “bia”. /eə/ bắt đầu bằng “e” rồi trượt về “ơ”.",
      sounds: [["/ɪə/", "Bắt đầu từ i. Viết là ear, eer, ere.", ["ear", "near", "deer", "here"]], ["/eə/", "Bắt đầu từ e. Viết là air, are, ear.", ["hair", "scary", "bear", "where"]]],
      tip: "Cùng viết ear mà khác âm: near, hear đọc /ɪə/; bear, wear đọc /eə/. Cần nhớ từng từ." },
    [G("Although và though", "Dùng khi hai ý trái với điều ta chờ đợi: “Mặc dù ... nhưng ...”.",
      [["Đứng đầu", "Although + S + V, S + V", "Although it rained, we went out."], ["Đứng giữa", "S + V + although + S + V", "We went out although it rained."]],
      ["Though nghĩa như although, thân mật hơn.", "Tiếng Việt nói “mặc dù ... nhưng”, tiếng Anh chỉ dùng MỘT từ: có although thì bỏ but.", "Although đứng đầu câu thì có dấu phẩy ở giữa.", "Sau although phải là một mệnh đề có chủ ngữ và động từ."],
      [["Although the film is old, it is still popular.", "Mặc dù phim cũ, nó vẫn được ưa thích.", "Phim cũ thường ít người xem, nhưng ở đây ngược lại."]],
      [["Although he was tired, but he watched the film.", "Although he was tired, he watched the film.", "Đã có although thì không dùng but."]],
      ["Nối câu: The tickets were expensive. We bought two. (although)", "Although the tickets were expensive, we bought two."]),
    G("However", "However nghĩa là “tuy nhiên”. Nó nối hai CÂU, không nối hai mệnh đề trong một câu.",
      [["Hai câu", "Câu 1. However, câu 2.", "The film is long. However, it is not dull."], ["Dấu chấm phẩy", "Câu 1; however, câu 2.", "It was late; however, nobody left."]],
      ["Sau however luôn có dấu phẩy khi nó đứng đầu câu.", "But nối ngay trong câu: The film is long, but it is not dull.", "Nhìn dấu câu để chọn: dấu chấm phía trước thì However, không có thì although hoặc but."],
      [["I don’t like horror films. However, I enjoyed this one.", "Tớ không thích phim kinh dị. Tuy nhiên, phim này tớ thích.", "Hai câu riêng, trước However là dấu chấm."]],
      [["The film was short, however it was good.", "The film was short. However, it was good.", "However cần tách thành câu mới, có dấu phẩy theo sau."]],
      ["The acting is good. ___, the story is confusing. (Although / However)", "However. Phía trước là dấu chấm, phía sau là dấu phẩy."])]);

  U("e-festivals", "Festivals Around the World", "Lễ hội trên thế giới", K2, "Nói về lễ hội; đặt và trả lời câu hỏi Yes/No.",
    "Câu hỏi Yes/No: đưa be hoặc động từ khuyết thiếu lên đầu. Động từ thường thì mượn Do, Does, Did.", `
festival|n|/ˈfestɪvl/|lễ hội|The festival lasts three days.|Lễ hội kéo dài ba ngày.
Mid-Autumn Festival|n|/ˌmɪd ˈɔːtəm festɪvl/|Tết Trung thu|Children carry lanterns at the Mid-Autumn Festival.|Trẻ em rước đèn trong Tết Trung thu.
Easter|n|/ˈiːstə/|lễ Phục sinh|People paint eggs at Easter.|Người ta vẽ trứng vào lễ Phục sinh.
Thanksgiving|n|/ˌθæŋksˈɡɪvɪŋ/|lễ Tạ ơn|American families eat turkey at Thanksgiving.|Gia đình Mĩ ăn gà tây vào lễ Tạ ơn.
Christmas|n|/ˈkrɪsməs/|lễ Giáng sinh|We put stars on the Christmas tree.|Bọn tớ treo sao lên cây thông Noel.
parade|n|/pəˈreɪd/|cuộc diễu hành|The parade went along the main street.|Đoàn diễu hành đi dọc phố chính.
float|n|/fləʊt/|xe diễu hành trang trí|The floats are covered with flowers.|Các xe diễu hành phủ đầy hoa.
costume|n|/ˈkɒstjuːm/|trang phục|He wore a pirate costume.|Cậu ấy mặc trang phục cướp biển.
decorate|v|/ˈdekəreɪt/|trang trí|We decorate our house for Tet.|Nhà tớ trang trí nhà đón Tết.
decoration|n|/ˌdekəˈreɪʃn/|đồ trang trí|The decorations are red and gold.|Đồ trang trí màu đỏ và vàng.
carve|v|/kɑːv/|chạm, khắc|They carve faces into pumpkins.|Họ khắc hình khuôn mặt lên quả bí ngô.
feast|n|/fiːst/|bữa tiệc lớn|The village had a big feast.|Cả làng có bữa tiệc lớn.
candy|n|/ˈkændi/|kẹo|Children ask for candy at Halloween.|Trẻ em đi xin kẹo vào Halloween.
fireworks display|n|/ˈfaɪəwɜːks dɪˌspleɪ/|màn bắn pháo hoa|The fireworks display starts at midnight.|Màn bắn pháo hoa bắt đầu lúc nửa đêm.
folk dance|n|/ˈfəʊk dɑːns/|điệu múa dân gian|They performed a folk dance.|Họ biểu diễn một điệu múa dân gian.
take part in|v|/teɪk ˈpɑːt ɪn/|tham gia|Everyone can take part in the games.|Ai cũng có thể tham gia trò chơi.
symbol|n|/ˈsɪmbl/|biểu tượng|The rabbit is a symbol of Easter.|Con thỏ là biểu tượng của lễ Phục sinh.
prosperity|n|/prɒˈsperəti/|sự thịnh vượng|Red is the colour of luck and prosperity.|Màu đỏ là màu của may mắn và thịnh vượng.
disappointing|adj|/ˌdɪsəˈpɔɪntɪŋ/|gây thất vọng|The show was short and disappointing.|Buổi diễn ngắn và gây thất vọng.
disappointment|n|/ˌdɪsəˈpɔɪntmənt/|sự thất vọng|To my disappointment, it rained all day.|Tớ thất vọng vì trời mưa cả ngày.
Dutch|adj, n|/dʌtʃ/|thuộc về Hà Lan; tiếng Hà Lan|Tulips are popular Dutch flowers.|Tulip là loài hoa phổ biến của Hà Lan.
lantern|n|/ˈlæntən/|đèn lồng|We made a star lantern.|Bọn tớ làm một chiếc đèn ông sao.`,
    { title: "Trọng âm từ hai âm tiết", intro: "Từ hai âm tiết có một âm đọc to, rõ và dài hơn. Dấu ˈ trong phiên âm đứng ngay trước âm đó.",
      sounds: [["ˈ● ·", "Phần lớn danh từ và tính từ nhấn âm thứ nhất.", ["lantern", "costume", "happy", "candy"]], ["· ˈ●", "Phần lớn động từ nhấn âm thứ hai.", ["perform", "enjoy", "attend", "prepare"]]],
      tip: "Có ngoại lệ: parade, event, hotel là danh từ mà nhấn âm hai; visit, travel, carry là động từ mà nhấn âm một." },
    [G("Câu hỏi Yes/No", "Loại câu hỏi mà người nghe trả lời “có” hoặc “không”. Muốn hỏi thì đưa trợ động từ lên trước chủ ngữ.",
      [["Với be", "Am / Is / Are / Was / Were + S ...?", "Is Tet in winter?"], ["Động từ thường", "Do / Does / Did + S + V?", "Did you see the parade?"], ["Khuyết thiếu", "Can / Will / Should + S + V?", "Can we join the dance?"], ["Trả lời ngắn", "Yes, S + trợ động từ. · No, S + trợ động từ + not.", "Yes, I did. / No, I didn’t."]],
      ["Câu trả lời dùng lại trợ động từ của câu hỏi: Does she ...? Yes, she does.", "Có did, does rồi thì động từ chính để nguyên mẫu.", "Trả lời Yes không viết tắt: Yes, I am (không viết Yes, I’m).", "Hỏi you thì trả lời I hoặc we."],
      [["Do people eat special food at the festival?", "Ở lễ hội người ta có ăn món đặc biệt không?", "Eat là động từ thường, people là số nhiều nên mượn Do."], ["Was the festival crowded? No, it wasn’t.", "Lễ hội có đông không? Không.", "Câu hỏi có was nên trả lời bằng wasn’t."]],
      [["Did you went to the festival?", "Did you go to the festival?", "Có Did thì động từ để nguyên."], ["Do you happy?", "Are you happy?", "Happy là tính từ nên dùng be."]],
      ["Chuyển thành câu hỏi: They wore costumes.", "Did they wear costumes? Wore là quá khứ nên mượn Did, wore về wear."])]);

  U("e-energy", "Energy Sources", "Các nguồn năng lượng", K2, "Nói về nguồn năng lượng và cách tiết kiệm; dùng thì hiện tại tiếp diễn.",
    "Việc đang diễn ra: am / is / are + V-ing. Dấu hiệu: now, at the moment, at present, Look!, Listen!", `
energy|n|/ˈenədʒi/|năng lượng|Plants get energy from the sun.|Cây lấy năng lượng từ mặt trời.
source|n|/sɔːs/|nguồn|Wind is a clean energy source.|Gió là nguồn năng lượng sạch.
renewable|adj|/rɪˈnjuːəbl/|tái tạo được|Solar energy is renewable.|Năng lượng mặt trời tái tạo được.
non-renewable|adj|/ˌnɒn rɪˈnjuːəbl/|không tái tạo được|Coal and oil are non-renewable.|Than và dầu không tái tạo được.
solar|adj|/ˈsəʊlə/|thuộc mặt trời|Solar panels are on the roof.|Các tấm pin mặt trời ở trên mái.
hydro|adj|/ˈhaɪdrəʊ/|thuộc về nước|Hydro energy comes from moving water.|Thủy năng đến từ nước chảy.
nuclear|adj|/ˈnjuːkliə/|thuộc hạt nhân|Nuclear energy can be dangerous.|Năng lượng hạt nhân có thể nguy hiểm.
coal|n|/kəʊl/|than đá|Burning coal pollutes the air.|Đốt than làm ô nhiễm không khí.
natural gas|n|/ˌnætʃrəl ˈɡæs/|khí tự nhiên|Many families cook with gas.|Nhiều gia đình nấu bằng ga.
electricity|n|/ɪˌlekˈtrɪsəti/|điện|Turn off the TV to save electricity.|Tắt tivi để tiết kiệm điện.
panel|n|/ˈpænl/|tấm (pin, bảng)|One panel can light three rooms.|Một tấm có thể thắp sáng ba phòng.
produce|v|/prəˈdjuːs/|sản xuất, tạo ra|Wind turbines produce electricity.|Tua-bin gió tạo ra điện.
reduce|v|/rɪˈdjuːs/|giảm|We are trying to reduce waste.|Bọn tớ đang cố giảm rác thải.
replace|v|/rɪˈpleɪs/|thay thế|Dad is replacing the old light bulb.|Bố đang thay bóng đèn cũ.
light bulb|n|/ˈlaɪt bʌlb/|bóng đèn|This light bulb uses little energy.|Bóng đèn này tốn ít điện.
available|adj|/əˈveɪləbl/|có sẵn|Sunlight is available almost everywhere.|Ánh nắng có sẵn gần như ở mọi nơi.
limited|adj|/ˈlɪmɪtɪd/|có hạn|Oil is a limited source.|Dầu mỏ là nguồn có hạn.
overheat|v|/ˌəʊvəˈhiːt/|làm quá nóng|Don’t overheat the water.|Đừng đun nước quá nóng.
overcool|v|/ˌəʊvəˈkuːl/|làm quá lạnh|We shouldn’t overcool the room.|Không nên để phòng quá lạnh.
tap|n|/tæp/|vòi nước|Someone is turning on the tap.|Ai đó đang mở vòi nước.
warm|v|/wɔːm/|làm ấm|The sun warms the Earth.|Mặt trời sưởi ấm Trái Đất.
save|v|/seɪv/|tiết kiệm; cứu|We can save energy at home.|Bọn mình có thể tiết kiệm năng lượng ở nhà.`,
    { title: "Trọng âm từ ba âm tiết", intro: "Tìm dấu ˈ trong phiên âm. Nhìn đuôi của từ cũng đoán được chỗ nhấn.",
      sounds: [["ˈ● · ·", "Nhiều danh từ và tính từ nhấn âm thứ nhất.", ["energy", "limited", "wonderful", "holiday"]], ["· ˈ● ·", "Từ có đuôi -ic, -tion, -sion nhấn âm ngay trước đuôi.", ["fantastic", "pollution", "protection", "decision"]]],
      tip: "Từ có tiền tố re-, de-, pro- thường không nhấn ở tiền tố: reduction, producing." },
    [G("Thì hiện tại tiếp diễn", "Dùng khi việc đang xảy ra lúc nói, hoặc đang diễn ra trong thời gian này.",
      [["Khẳng định", "S + am / is / are + V-ing", "They are building a wind farm."], ["Phủ định", "S + am / is / are + not + V-ing", "She isn’t using the fan."], ["Câu hỏi", "Am / Is / Are + S + V-ing?", "Are you doing your project?"]],
      ["Thêm -ing: use → using (bỏ e), run → running (gấp đôi n), lie → lying (ie thành y).", "Phải đủ hai phần: be VÀ V-ing.", "Dấu hiệu: now, right now, at the moment, at present, today, this week, Look!, Listen!", "Like, love, know, want, need thường không dùng ở dạng tiếp diễn: I want some water."],
      [["Look! The workers are putting solar panels on the roof.", "Nhìn kìa! Các bác thợ đang lắp pin mặt trời lên mái.", "Look! cho biết việc đang diễn ra; put gấp đôi t."], ["This month our school is saving water.", "Tháng này trường tớ đang tiết kiệm nước.", "Việc kéo dài quanh thời điểm nói."]],
      [["He watching TV now.", "He is watching TV now.", "Thiếu be."], ["I am knowing the answer.", "I know the answer.", "Know không dùng dạng tiếp diễn."]],
      ["Listen! Someone (sing) ___ in the hall.", "is singing. Listen! là dấu hiệu; someone đi với is."]),
    G("Hiện tại đơn hay hiện tại tiếp diễn?", "Hỏi mình: việc này LẶP LẠI hay ĐANG diễn ra?",
      [["Lặp lại, luôn đúng", "Hiện tại đơn: every day, often", "We use coal every day."], ["Đang diễn ra", "Hiện tại tiếp diễn: now, at the moment", "We are using coal now."]],
      ["Tìm từ chỉ thời gian trước, rồi mới chia động từ.", "Một câu có thể có cả hai: He usually walks, but today he is cycling."],
      [["She often cooks with gas, but now she is cooking with electricity.", "Chị ấy thường nấu bằng ga, nhưng lúc này đang nấu bằng điện.", "Often: hiện tại đơn. Now: tiếp diễn."]],
      [["I am going to school every day.", "I go to school every day.", "Every day là thói quen."]],
      ["Water (boil) ___ at 100°C.", "boils. Đây là sự thật luôn đúng ở áp suất thường, không phải việc đang diễn ra."])]);

  U("e-travel", "Travelling in the Future", "Du hành trong tương lai", K2, "Đoán về phương tiện tương lai bằng will; dùng đại từ sở hữu mine, yours, hers...",
    "Tương lai đơn: will / won’t + động từ nguyên mẫu. Đại từ sở hữu đứng một mình, không có danh từ theo sau.", `
bamboo-copter|n|/ˌbæmˈbuː kɒptə/|chong chóng tre|With a bamboo-copter, you can fly alone.|Có chong chóng tre, bạn bay được một mình.
hyperloop|n|/ˈhaɪpəluːp/|hệ thống giao thông tốc độ cao trong ống|A hyperloop will be faster than a train.|Hyperloop sẽ nhanh hơn tàu hỏa.
teleporter|n|/ˈtelɪpɔːtə/|máy dịch chuyển tức thời|A teleporter will move you in seconds.|Máy dịch chuyển sẽ đưa bạn đi trong vài giây.
solar-powered ship|n|/ˌsəʊlə paʊəd ˈʃɪp/|tàu thủy chạy bằng năng lượng mặt trời|The solar-powered ship makes no smoke.|Tàu chạy năng lượng mặt trời không nhả khói.
solowheel|n|/ˈsəʊləʊwiːl/|xe điện một bánh|He will ride a solowheel to work.|Anh ấy sẽ đi xe một bánh đi làm.
walkcar|n|/ˈwɔːkkɑː/|ván trượt điện nhỏ gọn|You can put a walkcar in your bag.|Bạn cất được ván điện vào cặp.
skyTran|n|/ˈskaɪtræn/|tàu điện trên không|SkyTrans will run above the streets.|Tàu trên không sẽ chạy phía trên đường phố.
driverless|adj|/ˈdraɪvələs/|không người lái|Driverless cars will be common.|Xe không người lái sẽ phổ biến.
autopilot|n|/ˈɔːtəʊpaɪlət/|chế độ lái tự động|The plane is on autopilot.|Máy bay đang ở chế độ lái tự động.
eco-friendly|adj|/ˌiːkəʊ ˈfrendli/|thân thiện với môi trường|Bikes are eco-friendly.|Xe đạp thân thiện với môi trường.
economical|adj|/ˌiːkəˈnɒmɪkl/|tiết kiệm|Small cars are more economical.|Ô tô nhỏ tiết kiệm hơn.
convenient|adj|/kənˈviːniənt/|thuận tiện|The metro is fast and convenient.|Tàu điện ngầm nhanh và thuận tiện.
comfortable|adj|/ˈkʌmftəbl/|thoải mái|The seats are comfortable.|Ghế ngồi thoải mái.
fume|n|/fjuːm/|khói thải|Fumes from motorbikes are harmful.|Khói xe máy có hại.
function|n|/ˈfʌŋkʃn/|chức năng|This car has a new function.|Chiếc xe này có chức năng mới.
appear|v|/əˈpɪə/|xuất hiện|Flying cars will appear soon.|Ô tô bay sẽ sớm xuất hiện.
disappear|v|/ˌdɪsəˈpɪə/|biến mất|Petrol cars will disappear one day.|Một ngày nào đó xe xăng sẽ biến mất.
pedal|v|/ˈpedl/|đạp (xe)|You don’t need to pedal this bike.|Bạn không cần đạp chiếc xe này.
run on|v|/rʌn ɒn/|chạy bằng (nhiên liệu)|This bus runs on electricity.|Xe buýt này chạy bằng điện.
mode of travel|n|/ˌməʊd əv ˈtrævl/|phương thức đi lại|Walking is the cheapest mode of travel.|Đi bộ là cách đi lại rẻ nhất.
pollution|n|/pəˈluːʃn/|sự ô nhiễm|Electric buses cause less air pollution.|Xe buýt điện gây ít ô nhiễm không khí hơn.
fuel|n|/ˈfjuːəl/|nhiên liệu|Petrol is a common fuel.|Xăng là nhiên liệu thông dụng.`,
    { title: "Trọng âm câu", intro: "Trong câu, từ mang nghĩa được đọc to, rõ. Từ chỉ giúp nối câu được đọc lướt.",
      sounds: [["Đọc rõ", "Danh từ, động từ chính, tính từ, trạng từ, từ để hỏi, từ phủ định (won’t, not).", ["travel", "fast", "never", "where"]], ["Đọc lướt", "Mạo từ, giới từ, đại từ, trợ động từ (will, is, are).", ["the", "of", "will", "are"]]],
      tip: "WE’ll TRAvel by FLYing CAR: chỉ nhấn travel, flying, car. We’ll và by đọc nhẹ." },
    [G("Thì tương lai đơn", "Dùng để đoán về tương lai, hứa, hoặc quyết định ngay lúc nói.",
      [["Khẳng định", "S + will + V", "People will live on Mars."], ["Phủ định", "S + won’t + V", "We won’t use petrol."], ["Câu hỏi", "Will + S + V?", "Will cars fly?"]],
      ["Will giống nhau với mọi chủ ngữ, không thêm -s.", "Won’t = will not. Viết tắt khẳng định: ’ll.", "Dấu hiệu: tomorrow, next week, soon, in 2050, in the future, I think, I hope.", "Dùng there will be để nói “sẽ có”: There will be fewer traffic jams."],
      [["I think students will learn at home in the future.", "Tớ nghĩ tương lai học sinh sẽ học ở nhà.", "Lời dự đoán, có I think và in the future."], ["Will the hyperloop be expensive? Yes, it will.", "Hyperloop có đắt không? Có.", "Trả lời ngắn bằng will."]],
      [["She will goes by plane.", "She will go by plane.", "Sau will là nguyên mẫu."], ["There will have many robots.", "There will be many robots.", "“Sẽ có” là there will be."]],
      ["In 2050, people (not / drive) ___ petrol cars.", "won’t drive. In 2050 là tương lai; not + will = won’t."]),
    G("Đại từ sở hữu", "Dùng thay cho “của ai + vật” để khỏi lặp lại danh từ.",
      [["Trước danh từ", "my, your, his, her, our, their + N", "This is my bike."], ["Đứng một mình", "mine, yours, his, hers, ours, theirs", "This bike is mine."]],
      ["Mine = my + danh từ đã nhắc: Your car is red. Mine (= my car) is blue.", "Phần lớn thêm -s: your → yours, her → hers, our → ours, their → theirs. His giữ nguyên. My → mine.", "Không có dấu phẩy trên: viết yours, hers, không viết your’s, her’s."],
      [["Her ship is bigger than ours.", "Tàu của cô ấy to hơn tàu của bọn tớ.", "Ours = our ship, đứng một mình."]],
      [["This is mine phone.", "This is my phone.", "Trước danh từ dùng my."], ["That scooter is her.", "That scooter is hers.", "Đứng một mình dùng hers."]],
      ["My train is fast, but (họ) ___ is faster.", "theirs. Theirs = their train, đứng một mình."])]);

  U("e-countries", "English-Speaking Countries", "Các nước nói tiếng Anh", K2, "Giới thiệu con người, cảnh đẹp ở các nước nói tiếng Anh; dùng mạo từ a, an, the.",
    "A / an: một vật bất kì, nhắc lần đầu. The: vật đã biết, duy nhất hoặc đã nhắc rồi. Tên nước số ít thường không có the.", `
capital|n|/ˈkæpɪtl/|thủ đô|Canberra is the capital of Australia.|Canberra là thủ đô của Úc.
island country|n|/ˈaɪlənd kʌntri/|đảo quốc|New Zealand is an island country.|Niu Di-lân là một đảo quốc.
native|adj|/ˈneɪtɪv/|bản địa, gốc ở|The kiwi is native to New Zealand.|Chim kiwi có gốc ở Niu Di-lân.
local|adj|/ˈləʊkl/|thuộc địa phương|We tried the local food.|Bọn tớ thử món ăn địa phương.
culture|n|/ˈkʌltʃə/|văn hóa|Maori culture is very old.|Văn hóa Maori rất lâu đời.
landscape|n|/ˈlændskeɪp/|phong cảnh|The landscape is amazing.|Phong cảnh thật tuyệt.
coastline|n|/ˈkəʊstlaɪn/|đường bờ biển|Canada has the longest coastline in the world.|Ca-na-đa có đường bờ biển dài nhất thế giới.
castle|n|/ˈkɑːsl/|lâu đài|Scotland has hundreds of castles.|Xcốt-len có hàng trăm lâu đài.
tower|n|/ˈtaʊə/|tháp|The tower is two hundred metres high.|Tòa tháp cao hai trăm mét.
kilt|n|/kɪlt/|váy truyền thống của đàn ông Xcốt-len|Scottish men wear kilts at weddings.|Đàn ông Xcốt-len mặc kilt trong đám cưới.
tattoo|n|/təˈtuː/|hình xăm|A Maori tattoo tells a family story.|Hình xăm Maori kể câu chuyện gia đình.
penguin|n|/ˈpeŋɡwɪn/|chim cánh cụt|We watched penguins on the beach.|Bọn tớ ngắm chim cánh cụt trên bãi biển.
sunset|n|/ˈsʌnset/|lúc mặt trời lặn|We watched the sunset from the hill.|Bọn tớ ngắm hoàng hôn từ trên đồi.
ancient|adj|/ˈeɪnʃənt/|cổ, lâu đời|This is an ancient city.|Đây là một thành phố cổ.
historic|adj|/hɪˈstɒrɪk/|có tính lịch sử|Boston has many historic buildings.|Boston có nhiều tòa nhà lịch sử.
amazing|adj|/əˈmeɪzɪŋ/|tuyệt vời, đáng kinh ngạc|What an amazing view!|Cảnh tuyệt quá!
shining|adj|/ˈʃaɪnɪŋ/|chói chang, sáng chói|They walked under the shining sun.|Họ đi dưới nắng chói chang.
symbol|n|/ˈsɪmbl/|biểu tượng|The maple leaf is a symbol of Canada.|Lá phong là biểu tượng của Ca-na-đa.
tourist|n|/ˈtʊərɪst/|khách du lịch|Tourists love this old bridge.|Khách du lịch rất thích cây cầu cổ này.
attraction|n|/əˈtrækʃn/|điểm thu hút khách|Big Ben is a famous attraction.|Big Ben là điểm tham quan nổi tiếng.
the UK|n|/ðə ˌjuː ˈkeɪ/|Vương quốc Anh|London is the capital of the UK.|Luân Đôn là thủ đô Vương quốc Anh.
the USA|n|/ðə ˌjuː es ˈeɪ/|nước Mĩ, Hoa Kì|The USA has fifty states.|Nước Mĩ có năm mươi bang.`,
    { title: "Ngữ điệu câu hỏi", intro: "Lên giọng hay xuống giọng ở cuối câu tùy vào loại câu hỏi.",
      sounds: [["Lên giọng ↗", "Câu hỏi Yes/No: giọng đi lên ở cuối.", ["Is it far?", "Do you like it?"]], ["Xuống giọng ↘", "Câu hỏi có từ để hỏi: giọng đi xuống ở cuối.", ["Where is it?", "What do you see?"]]],
      tip: "Câu bắt đầu bằng What, Where, When, Why, Who, How thì xuống giọng. Bắt đầu bằng Is, Do, Can thì lên giọng." },
    [G("Mạo từ a và an", "A / an nghĩa là “một”, dùng cho danh từ đếm được số ít, khi vật đó chưa rõ là cái nào.",
      [["a", "trước âm phụ âm", "a castle, a university"], ["an", "trước âm nguyên âm", "an island, an hour"]],
      ["Xét ÂM đầu, không xét chữ cái: an hour (h câm), a university (đọc /j/).", "Dùng để nói nghề nghiệp: She is a tour guide.", "Không dùng với số nhiều và danh từ không đếm được."],
      [["Sydney is a big city.", "Sydney là một thành phố lớn.", "Nói Sydney thuộc loại nào, big bắt đầu bằng phụ âm."], ["It takes an hour to get there.", "Mất một giờ để đến đó.", "Hour đọc /ˈaʊə/, bắt đầu bằng nguyên âm."]],
      [["He is an university student.", "He is a university student.", "University bắt đầu bằng âm /j/."], ["She is teacher.", "She is a teacher.", "Nghề nghiệp số ít cần a/an."]],
      ["I saw ___ old castle and ___ huge tower.", "an old castle, a huge tower. Old bắt đầu bằng nguyên âm; huge bắt đầu bằng phụ âm /h/."]),
    G("Mạo từ the và khi không dùng mạo từ", "The nghĩa là “cái đó, bạn biết cái nào rồi”.",
      [["Đã nhắc", "a ... → the ...", "I saw a bird. The bird was blue."], ["Duy nhất", "the sun, the Earth, the capital of ...", "The sun is hot."], ["So sánh nhất", "the + -est / the most", "the longest river"], ["Tên riêng", "the UK, the USA, the Netherlands; sông, biển, dãy núi", "the Thames, the Pacific"]],
      ["Không dùng the trước phần lớn tên nước, thành phố, châu lục: Canada, London, Asia.", "Không dùng the trước tên bữa ăn, môn thể thao, môn học: have lunch, play football.", "Nhạc cụ thì có the: play the guitar.", "Nói chung cả loài thì để số nhiều, không mạo từ: Penguins can’t fly."],
      [["The Mississippi is a long river in the USA.", "Mississippi là con sông dài ở Mĩ.", "Tên sông và the USA đều có the."], ["Australia is famous for kangaroos.", "Úc nổi tiếng về chuột túi.", "Tên nước Australia không có the; kangaroos nói chung cả loài."]],
      [["I want to visit the Canada.", "I want to visit Canada.", "Tên nước số ít không có the."], ["It is most beautiful city here.", "It is the most beautiful city here.", "So sánh nhất phải có the."]],
      ["Wellington is ___ capital of ___ New Zealand.", "the capital of New Zealand. Một nước chỉ có một thủ đô nên dùng the; New Zealand không có mạo từ."])]);

  window.NEM_TIENG_ANH = { units };
  window.GRADE7.subjects.push({ id: "english", title: "Tiếng Anh 7", subtitle: "Từ vựng · ngữ pháp · đọc hiểu", icon: "Aa", theme: "english", units });

  /* ---------- Sơ đồ tư duy ---------- */
  const store = window.NEM_SO_DO;
  if (!store) return;
  const M = (id, short, branches) => { store.maps[id] = { id, short, branches: branches.map(([name, leaves]) => ({ name, leaves: leaves.map(leaf => Array.isArray(leaf) ? { text: leaf[0], eg: leaf[1] } : { text: leaf }) })) }; };
  M("e-hobbies", "Hiện tại đơn, like + V-ing", [
    ["Từ về sở thích", [["Ở nhà: gardening, yoga, making models", "làm vườn, yoga, làm mô hình"], ["Ra ngoài: jogging, horse riding", "chạy bộ, cưỡi ngựa"], ["Tính từ: patient, unusual, valuable", "kiên nhẫn, khác thường, quý giá"]]],
    ["Âm /ə/ và /ɜː/", [["/ə/ ngắn, không nhấn", "yoga, collect"], ["/ɜː/ dài: ir, er, ur, or", "bird, learn, work"]]],
    ["Hiện tại đơn", [["He, she, it: thêm -s hoặc -es", "She collects stamps."], ["Phủ định: don’t, doesn’t + V", "He doesn’t play chess."], ["Hỏi: Do, Does + S + V?", "Do you like yoga?"], "Dấu hiệu: every day, always, often, never"]],
    ["Quy tắc thêm -s, -es", [["o, s, x, ch, sh: thêm -es", "go → goes ; watch → watches"], ["Phụ âm + y: đổi thành -ies", "study → studies"], ["have đổi thành has", "She has a dog."]]],
    ["Thích và không thích", [["love, like, enjoy, hate + V-ing", "I enjoy reading."], ["Bỏ e câm; gấp đôi phụ âm cuối", "make → making ; swim → swimming"]]]]);
  M("e-health", "Câu đơn, lời khuyên sức khỏe", [
    ["Vấn đề sức khỏe", [["acne, pimple", "mụn trứng cá, nốt mụn"], ["chapped lips, sunburn", "môi nẻ, cháy nắng"], ["disease, virus", "bệnh, vi-rút"]]],
    ["Giữ sức khỏe", [["exercise, keep fit", "tập thể dục, giữ dáng khỏe"], ["protein, vitamin, tofu", "chất đạm, vitamin, đậu phụ"], ["suncream, lip balm, eye drops", "kem chống nắng, kem môi, thuốc nhỏ mắt"]]],
    ["Âm /f/ và /v/", [["/f/ không rung: f, ph, gh", "food, photo, laugh"], ["/v/ rung cổ: v", "avoid, vitamin"]]],
    ["Câu đơn", ["Một chủ ngữ và một vị ngữ", ["S + V", "The baby is sleeping."], ["S + V + O", "Lan drinks milk."], ["S + V + O + trạng ngữ", "Lan drinks milk every day."]]],
    ["Lời khuyên", [["Động từ đứng đầu câu", "Eat more vegetables."], ["Don’t + V", "Don’t stay up late."], ["Avoid + V-ing", "Avoid eating sweets."]]]]);
  M("e-community", "Quá khứ đơn, đuôi -ed", [
    ["Việc tốt cho cộng đồng", [["donate, recycle, plant trees", "quyên góp, tái chế, trồng cây"], ["pick up litter", "nhặt rác"], ["tutor, volunteer", "dạy kèm, làm tình nguyện"]]],
    ["Giúp ai, ở đâu?", [["homeless people, elderly people", "người vô gia cư, người cao tuổi"], ["nursing home, orphanage", "viện dưỡng lão, trại trẻ mồ côi"], ["rural area, mountainous area", "nông thôn, vùng núi"]]],
    ["Quá khứ đơn", [["S + V-ed hoặc dạng bất quy tắc", "We planted trees. She gave books."], ["S + didn’t + V", "They didn’t go."], ["Did + S + V?", "Did you help?"], ["was / were: không dùng did", "She was happy."], "Dấu hiệu: yesterday, last ..., ... ago, in 2020"]],
    ["Đọc đuôi -ed", [["/ɪd/ sau /t/, /d/", "donated, needed"], ["/t/ sau /p, k, f, s, ʃ, tʃ/", "helped, washed"], ["/d/ sau âm còn lại", "cleaned, played"]]],
    ["Bất quy tắc hay gặp", [["go → went ; give → gave", "đi ; cho"], ["teach → taught ; buy → bought", "dạy ; mua"], ["send → sent ; make → made", "gửi ; làm"]]]]);
  M("e-music", "Like, different from, as ... as", [
    ["Âm nhạc", [["composer, concert, anthem", "nhà soạn nhạc, hòa nhạc, quốc ca"], ["folk music, country music", "nhạc dân gian, nhạc đồng quê"], ["musical instrument", "nhạc cụ"]]],
    ["Mĩ thuật", [["portrait, sculpture, photography", "chân dung, điêu khắc, nhiếp ảnh"], ["gallery, exhibition", "phòng tranh, triển lãm"], ["puppet, water puppetry", "con rối, múa rối nước"]]],
    ["Âm /ʃ/ và /ʒ/", [["/ʃ/ như “suỵt”: sh, -tion", "show, exhibition"], ["/ʒ/ rung cổ: si, su", "television, usually"]]],
    ["Giống nhau", [["be + like + N", "He is like his father."], ["as + tính từ gốc + as", "Hoa is as tall as Mai."]]],
    ["Khác nhau", [["different from", "Rock is different from folk music."], ["not as + tính từ + as", "This film isn’t as long as that one."], "A isn’t as tall as B = B is taller than A"]]]);
  M("e-food", "Some, a lot of, How much, How many", [
    ["Món ăn", [["noodles, spring roll, omelette", "mì, nem rán, trứng tráng"], ["beef, pork, shrimp, eel", "bò, lợn, tôm, lươn"]]],
    ["Đồ uống", [["lemonade, green tea", "nước chanh, trà xanh"], ["juice, mineral water", "nước ép, nước khoáng"]]],
    ["Âm /ɒ/ và /ɔː/", [["/ɒ/ ngắn", "hot, bottle"], ["/ɔː/ dài, tròn môi", "pork, sauce"]]],
    ["Đếm được hay không?", [["Đếm được: có số nhiều, đi với are", "two eggs"], ["Không đếm được: không thêm -s, đi với is", "rice, milk, salt"], ["Mượn vật chứa để đếm", "three glasses of milk"]]],
    ["Lượng", [["some: một ít, dùng cả khi mời", "Would you like some tea?"], ["a lot of = lots of: nhiều", "a lot of eggs, lots of water"], ["any: câu phủ định, câu hỏi", "There isn’t any milk."]]],
    ["Hỏi số lượng", [["How many + số nhiều", "How many eggs?"], ["How much + không đếm được", "How much rice?"]]]]);
  M("e-school", "Giới từ at, on, in", [
    ["Trường học", [["laboratory, library, playground", "phòng thí nghiệm, thư viện, sân chơi"], ["facility, equipment, projector", "cơ sở vật chất, thiết bị, máy chiếu"], ["entrance exam, midterm test", "thi đầu vào, kiểm tra giữa kì"]]],
    ["Âm /tʃ/ và /dʒ/", [["/tʃ/: ch, tch, tu", "teacher, watch, picture"], ["/dʒ/: j, g, dge", "project, gym, bridge"]]],
    ["Thời gian", [["at + giờ", "at 7 o’clock, at night"], ["on + ngày, thứ", "on Monday, on 5th May"], ["in + tháng, năm, mùa, buổi", "in June, in the morning"], ["Trước last, next, every: không có giới từ", "last Sunday"]]],
    ["Nơi chốn", [["at + một điểm", "at the bus stop, at home"], ["on + bề mặt, tầng", "on the wall, on the first floor"], ["in + bên trong", "in the classroom, in Ha Noi"]]]]);
  M("e-traffic", "It chỉ khoảng cách, should", [
    ["Phương tiện", [["plane, bus, train, boat", "máy bay, xe buýt, tàu, thuyền"], ["ride a bike, drive a car, fly a plane, sail a boat", "mỗi loại xe đi với một động từ"]]],
    ["Trên đường", [["pavement, lane, zebra crossing", "vỉa hè, làn đường, vạch qua đường"], ["road sign, traffic light", "biển báo, đèn giao thông"], ["pedestrian, passenger", "người đi bộ, hành khách"]]],
    ["Âm /aɪ/ và /eɪ/", [["/aɪ/ như “cái”", "bike, light"], ["/eɪ/ như “mây”", "plane, train"]]],
    ["Hỏi khoảng cách", [["How far is it from A to B?", "Từ A đến B bao xa?"], ["It is about ... from A to B", "It is about 2 km."]]],
    ["Khuyên bảo", [["should + V: nên", "You should wear a helmet."], ["shouldn’t + V: không nên", "You shouldn’t run."], "Không thêm -s, không có to"]]]);
  M("e-films", "Although, though, however", [
    ["Loại phim", [["comedy, cartoon", "phim hài, hoạt hình"], ["horror film, science fiction, fantasy", "kinh dị, viễn tưởng, giả tưởng"], ["documentary", "phim tài liệu"]]],
    ["Khen", [["gripping, enjoyable", "lôi cuốn, thú vị"], ["moving", "cảm động"], ["a must-see", "phim rất nên xem"]]],
    ["Chê", [["dull, confusing", "tẻ nhạt, khó hiểu"], ["violent, shocking", "bạo lực, gây sốc"]]],
    ["Âm /ɪə/ và /eə/", [["/ɪə/: near, here", "như “ia” trong “bia”"], ["/eə/: hair, bear", "bắt đầu bằng “e”"]]],
    ["Although, though", [["Nối hai vế trong MỘT câu", "Although it rained, we went out."], "Đã có although thì không dùng but"]],
    ["However", [["Đứng đầu câu THỨ HAI, có dấu phẩy", "It is long. However, it is good."]]]]);
  M("e-festivals", "Câu hỏi Yes/No, trọng âm 2 âm tiết", [
    ["Tên lễ hội", [["Mid-Autumn Festival, Christmas", "Trung thu, Giáng sinh"], ["Easter, Thanksgiving", "Phục sinh, Tạ ơn"]]],
    ["Hoạt động", [["parade, folk dance, fireworks display", "diễu hành, múa dân gian, bắn pháo hoa"], ["decorate, carve, take part in", "trang trí, khắc, tham gia"], ["costume, lantern, feast", "trang phục, đèn lồng, tiệc"]]],
    ["Trọng âm", [["Danh từ, tính từ: thường nhấn âm 1", "ˈlantern, ˈhappy"], ["Động từ: thường nhấn âm 2", "enˈjoy, perˈform"]]],
    ["Hỏi Yes/No", [["be đứng đầu", "Is it far?"], ["Do, Does, Did + S + V", "Did you see it?"], ["Can, Will, Should + S + V", "Can we join?"]]],
    ["Trả lời ngắn", [["Dùng lại trợ động từ của câu hỏi", "Does he ...? Yes, he does."], ["Yes thì không viết tắt", "Yes, I am."]]]]);
  M("e-energy", "Hiện tại tiếp diễn", [
    ["Tái tạo được", [["solar, wind, hydro", "mặt trời, gió, nước"], "Có sẵn, sạch, không cạn"]],
    ["Không tái tạo được", [["coal, oil, natural gas", "than, dầu, khí tự nhiên"], ["nuclear", "hạt nhân"], "Có hạn, dùng mãi sẽ hết"]],
    ["Tiết kiệm", [["turn off, reduce, replace", "tắt, giảm, thay"], ["light bulb, tap, solar panel", "bóng đèn, vòi nước, pin mặt trời"]]],
    ["Hiện tại tiếp diễn", [["am / is / are + V-ing", "He is using the fan."], ["Phủ định: thêm not sau be", "They aren’t working."], ["Hỏi: đưa be lên đầu", "Are you reading?"], "Dấu hiệu: now, at the moment, Look!, Listen!"]],
    ["Phân biệt hai thì", [["Lặp lại: hiện tại đơn", "She often cooks."], ["Đang diễn ra: tiếp diễn", "She is cooking now."], ["know, like, want: không tiếp diễn", "I want some water."]]],
    ["Trọng âm 3 âm tiết", [["-tion, -ic: nhấn ngay trước đuôi", "polˈlution, fanˈtastic"], ["Nhiều danh từ nhấn âm 1", "ˈenergy"]]]]);
  M("e-travel", "Will, đại từ sở hữu", [
    ["Phương tiện tương lai", [["hyperloop, skyTran, teleporter", "tàu trong ống, tàu trên không, máy dịch chuyển"], ["bamboo-copter, solowheel, walkcar", "chong chóng tre, xe một bánh, ván điện"]]],
    ["Tính từ", [["driverless, eco-friendly", "không người lái, thân thiện môi trường"], ["convenient, economical", "thuận tiện, tiết kiệm"]]],
    ["Tương lai đơn", [["S + will + V", "Cars will fly."], ["S + won’t + V", "We won’t use petrol."], ["Will + S + V?", "Will it be fast?"], ["There will be ...: sẽ có", "There will be robots."]]],
    ["Đại từ sở hữu", [["my → mine ; your → yours", "This is mine."], ["her → hers ; his → his", "That is hers."], ["our → ours ; their → theirs", "Theirs is faster."], "Đứng một mình, không có danh từ theo sau"]],
    ["Trọng âm câu", ["Nhấn từ mang nghĩa: danh từ, động từ, tính từ", "Lướt: the, of, will, is"]]]);
  M("e-countries", "Mạo từ a, an, the", [
    ["Các nước", [["the UK, the USA", "có the"], ["Canada, Australia, New Zealand", "không có the"]]],
    ["Con người, văn hóa", [["native, local, culture", "bản địa, địa phương, văn hóa"], ["kilt, tattoo", "váy Xcốt-len, hình xăm"]]],
    ["Cảnh đẹp", [["castle, tower, landscape", "lâu đài, tháp, phong cảnh"], ["coastline, sunset", "bờ biển, hoàng hôn"]]],
    ["a / an", [["Một vật bất kì, nhắc lần đầu", "I saw a penguin."], ["an trước ÂM nguyên âm", "an island, an hour"], ["a trước âm phụ âm", "a university"]]],
    ["the", [["Đã nhắc, đã biết", "The penguin was small."], ["Duy nhất, so sánh nhất", "the sun, the longest river"], ["Sông, biển, nhạc cụ", "the Thames, play the guitar"]]],
    ["Không mạo từ", [["Tên nước, thành phố, bữa ăn, thể thao", "Canada, have lunch, play football"], ["Nói chung cả loài", "Penguins can’t fly."]]],
    ["Ngữ điệu", [["Yes/No: lên giọng", "Is it far? ↗"], ["Wh-: xuống giọng", "Where is it? ↘"]]]]);
  store.groups.english = [
    ["Các thì của động từ", ["e-hobbies", "e-community", "e-energy", "e-travel"]],
    ["Câu và cách nối câu", ["e-health", "e-films", "e-festivals"]],
    ["So sánh và số lượng", ["e-music", "e-food"]],
    ["Từ nhỏ mà quan trọng", ["e-school", "e-traffic", "e-countries"]]
  ];
  // Giữ kí hiệu âm như /ʃ/ không bị ngắt giữa dòng trong ô hẹp của sơ đồ.
  window.NEM_TIENG_ANH.units.forEach(unit => window.NEM_SO_DO.maps[unit.id].branches.forEach(branch => { branch.name = branch.name.replace(/\/([^\s/]+)\//g, "/\u2060$1\u2060/").replace(/ -(?=[a-z])/g, " -\u2060"); }));
})();
