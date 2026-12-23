/* Ngân hàng câu hỏi Tiếng Anh bổ sung: ghép cặp, tìm từ khác loại, trọng âm, tìm lỗi gạch chân, viết lại câu,
   cấu tạo từ, nghe câu, biển báo, hội thoại và điền đoạn văn. Dạng bài tham khảo từ sách bài tập bổ trợ và đề kiểm tra
   lớp 7; mọi câu đều tự biên soạn. Thêm vào CUỐI ngân hàng của từng Unit để không đổi số thứ tự câu cũ. */
(() => {
  "use strict";
  const { C, S, T, M, W, O, K, R, add } = window.NEM_TA_SOAN;
  const ODD = "Từ nào KHÁC NHÓM với ba từ còn lại?";

  add("e-hobbies", [
    K(1, "Ghép sở thích với đồ dùng cần có.", [["gardening", "flowers and water"], ["making models", "cardboard and glue"], ["horse riding", "a horse"], ["cooking", "a pan and a pot"]], "Nghĩ xem mỗi việc cần gì.", "Làm vườn cần hoa và nước, làm mô hình cần bìa và keo, cưỡi ngựa cần ngựa, nấu ăn cần chảo và nồi."),
    C(1, `${ODD} (Sở thích)`, "cardboard", ["jogging", "yoga", "gardening"], "Ba từ là hoạt động.", "Cardboard là bìa các-tông, một đồ vật. Ba từ kia là hoạt động."),
    C(2, "Từ nào có trọng âm rơi vào âm tiết thứ HAI?", "collect", ["hobby", "insect", "stamp book"], "Đọc to từng từ.", "Collect đọc /kəˈlekt/, nhấn âm hai. Hobby và insect nhấn âm một."),
    S(2, "Nghe câu rồi chọn ý đúng.", "My brother likes collecting coins, but he doesn’t like fishing.", "He likes collecting coins.", ["He likes fishing.", "He hates coins.", "He collects fish."], "Chú ý phần trước but.", "Câu nói: thích sưu tầm tiền xu nhưng không thích câu cá."),
    K(2, "Ghép câu hỏi với câu trả lời.", [["What’s your hobby?", "It’s making models."], ["Do you like yoga?", "No, I don’t."], ["Who do you share it with?", "With my cousin."], ["How often do you go jogging?", "Three times a week."]], "Nhìn từ để hỏi.", "What hỏi cái gì, Do ... trả lời Yes/No, Who hỏi người, How often hỏi số lần."),
    C(3, "Phần gạch chân nào SAI? My parents <u>enjoys</u> <u>watching</u> <u>films</u> <u>at weekends</u>.", "enjoys", ["watching", "films", "at weekends"], "My parents là số nhiều.", "My parents là they nên dùng enjoy, không thêm -s."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: My grandpa is a keen ___. (GARDEN)", ["gardener"], "Cần một từ chỉ người.", "Garden thêm -er thành gardener: người làm vườn."),
    W(3, "Viết lại, giữ nguyên nghĩa: Lan likes to draw. → Lan enjoys ___.", ["drawing", "Lan enjoys drawing"], "Sau enjoy là V-ing.", "Like to draw và enjoy drawing đều là thích vẽ."),
    O(3, "Sở thích của bố tớ là chụp ảnh vào cuối tuần.", "My dad’s hobby is taking photos at weekends.", "My dad’s hobby + is + V-ing.", "Taking photos là chụp ảnh; at weekends đứng cuối câu."),
    C(3, "Câu nào gần nghĩa nhất với “Cooking is my favourite hobby”?", "I like cooking the most.", ["I never cook.", "I cook better than you.", "I don’t like my hobby."], "Favourite nghĩa là thích nhất.", "Favourite hobby là sở thích thích nhất: like ... the most.")
  ].concat(R("A Paper World", "Hung is thirteen, and he (1) ___ paper animals. His hobby is called origami, and it comes from Japan. He doesn’t need scissors or (2) ___. He only needs square paper and time. Every Sunday, he (3) ___ his little sister to make birds and frogs. Hung says that origami makes him more (4) ___, because he must do everything slowly.", [
    C(4, "Điền vào chỗ (1).", "makes", ["make", "making", "to make"], "Chủ ngữ là he.", "He đi với makes, hiện tại đơn."),
    C(4, "Điền vào chỗ (2).", "glue", ["paper", "Japan", "time"], "Thứ dùng để dán.", "Không cần kéo hay keo dán (glue). Paper và time thì cần."),
    C(4, "Điền vào chỗ (3).", "teaches", ["learns", "belongs", "collects"], "Teach somebody to do something.", "Teach somebody to do something: dạy ai làm gì."),
    C(4, "Điền vào chỗ (4).", "patient", ["popular", "tired", "unusual"], "Làm việc chậm rãi cần tính gì?", "Phải làm mọi thứ chậm rãi nên thành kiên nhẫn hơn: patient.")])));

  add("e-health", [
    K(1, "Ghép vấn đề với lời khuyên.", [["sunburn", "Wear a hat and suncream."], ["chapped lips", "Use lip balm."], ["red eyes", "Use eyedrops."], ["acne", "Wash your face twice a day."]], "Mỗi vấn đề ở một chỗ trên cơ thể.", "Cháy nắng: đội mũ, bôi kem chống nắng. Nứt môi: dùng son dưỡng. Mắt đỏ: nhỏ mắt. Mụn: rửa mặt."),
    C(1, `${ODD} (Sức khỏe)`, "suncream", ["acne", "sunburn", "cold"], "Ba từ là vấn đề sức khỏe.", "Suncream là kem chống nắng, ba từ kia là vấn đề sức khỏe."),
    C(2, "Từ nào có trọng âm rơi vào âm tiết thứ HAI?", "avoid", ["healthy", "tofu", "breakfast"], "Đọc to từng từ.", "Avoid /əˈvɔɪd/ nhấn âm hai, các từ kia nhấn âm một."),
    S(2, "Nghe câu rồi chọn lời khuyên em nghe được.", "Don’t eat too many sweets, and drink more water.", "Uống nhiều nước hơn", ["Ăn nhiều kẹo hơn", "Uống ít nước hơn", "Đi ngủ sớm"], "Chú ý sau and.", "Drink more water: uống nhiều nước hơn."),
    C(2, "Biển báo “NO SMOKING” nghĩa là gì?", "You can’t smoke here.", ["You can smoke here.", "Smoking is healthy.", "There is a fire here."], "No + V-ing là cấm.", "No smoking: cấm hút thuốc."),
    C(3, "Phần gạch chân nào SAI? <u>Eating</u> <u>less</u> <u>vegetables</u> is good for <u>your health</u>.", "less", ["Eating", "vegetables", "your health"], "Ăn ít rau có tốt không?", "Phải là more: Eating more vegetables is good for your health."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Eating too much fast food is ___. (HEALTHY)", ["unhealthy"], "Thêm tiền tố mang nghĩa không.", "Unhealthy: không lành mạnh."),
    W(3, "Nối thành MỘT câu đơn: My father drinks tea. My mother drinks tea. → My father and mother ___.", ["drink tea", "My father and mother drink tea"], "Chủ ngữ bây giờ là hai người.", "Hai người là they nên drink không thêm -s."),
    O(3, "Trẻ em nên ngủ tám tiếng mỗi đêm.", "Children should sleep eight hours every night.", "should + nguyên mẫu.", "Should sleep; eight hours đứng ngay sau sleep."),
    K(3, "Ghép hai nửa thành câu đơn đúng.", [["My sister", "does exercise every morning."], ["Carrots and tomatoes", "have a lot of vitamins."], ["Too much salt", "is bad for you."], ["We", "are drinking orange juice."]], "Xem chủ ngữ số ít hay số nhiều.", "My sister does; carrots and tomatoes have; salt is; we are.")
  ].concat(R("Nurse Lien’s Tips", "Nurse Lien visits our school every month. Today she talked about eyes. “Many students can’t see the board,” she said, “because they (1) ___ too much time on their phones.” She gave us three tips. First, read in (2) ___ light. Second, after twenty minutes of reading, look at something far (3) ___ twenty seconds. Third, eat (4) ___ and green vegetables. My friend Nam now eats one every day, like a rabbit!", [
    C(4, "Điền vào chỗ (1).", "spend", ["spends", "take", "give"], "Spend time on something.", "Spend time on: dành thời gian cho. They nên không thêm -s."),
    C(4, "Điền vào chỗ (2).", "bright", ["dim", "red", "no"], "Đọc sách cần ánh sáng thế nào?", "Bright light: ánh sáng đủ sáng. Dim là lờ mờ, hại mắt."),
    C(4, "Điền vào chỗ (3).", "for", ["at", "in", "since"], "Twenty seconds là khoảng thời gian.", "For + khoảng thời gian."),
    C(4, "Điền vào chỗ (4).", "carrots", ["sweets", "sausages", "crisps"], "Thỏ thích ăn gì?", "Nam ăn mỗi ngày một củ như thỏ, nên là cà rốt: carrots.")])));

  add("e-community", [
    K(1, "Ghép động từ với cụm đi sau.", [["pick up", "litter"], ["donate", "old clothes"], ["plant", "trees"], ["tutor", "young children"]], "Mỗi cụm là một việc tốt.", "Pick up litter: nhặt rác; donate clothes: quyên góp quần áo; plant trees: trồng cây; tutor children: dạy kèm trẻ nhỏ."),
    C(1, `${ODD} (Quá khứ)`, "teach", ["went", "gave", "helped"], "Ba từ ở dạng quá khứ.", "Teach là nguyên mẫu (quá khứ là taught). Went, gave, helped đều là quá khứ."),
    K(2, "Ghép động từ với cách đọc đuôi -ed.", [["watched", "/t/"], ["cleaned", "/d/"], ["planted", "/ɪd/"]], "Nhìn âm cuối trước -ed.", "Sau /tʃ/ đọc /t/, sau /n/ đọc /d/, sau /t/ đọc /ɪd/."),
    S(2, "Nghe câu rồi chọn ý đúng.", "Last month, we collected two hundred books for children in the mountains.", "Họ quyên góp sách tháng trước.", ["Họ bán sách tháng trước.", "Họ sẽ quyên góp sách.", "Họ đọc hai trăm quyển sách."], "Nghe từ chỉ thời gian ở đầu câu.", "Last month + collected: tháng trước đã thu gom 200 quyển sách."),
    C(2, "People who are old are called ___ people.", "elderly", ["homeless", "young", "rural"], "Từ lịch sự hơn old.", "Elderly people là người cao tuổi."),
    C(3, "Phần gạch chân nào SAI? <u>Two weeks ago</u>, our class <u>visit</u> <u>an</u> <u>orphanage</u>.", "visit", ["Two weeks ago", "an", "orphanage"], "Two weeks ago là lúc đã qua.", "Phải là visited."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: The ___ gave out free meals. (VOLUNTARY)", ["volunteers", "volunteer"], "Cần danh từ chỉ người.", "Volunteer là tình nguyện viên; đứng sau the nên dùng được số ít hoặc số nhiều."),
    W(3, "Viết lại dùng quá khứ đơn: We help old people every week. → We ___ last week.", ["helped old people", "We helped old people last week"], "Help có quy tắc.", "Last week nên help thành helped."),
    O(3, "Các bạn ấy đã dạy tiếng Anh cho trẻ em nghèo.", "They taught English to poor children.", "teach something to somebody.", "Teach có quá khứ là taught."),
    K(3, "Ghép câu hỏi với câu trả lời.", [["Where did you go?", "To a nursing home."], ["What did you do there?", "We sang for the old people."], ["When was that?", "Last Saturday."], ["Were they happy?", "Yes, they were."]], "Where, What, When, Were.", "Where hỏi nơi, What did you do hỏi việc, When hỏi lúc, Were trả lời Yes/No.")
  ].concat(R("The Clean River Team", "Two years ago, the river near our school (1) ___ very dirty. There were bottles and plastic bags everywhere. Our teacher, Mr Phong, asked for help, and forty students (2) ___ him. Every Saturday morning, we (3) ___ up rubbish and put it into big bags. Then we planted flowers by the water. After six months, the fish came (4) ___. Now people walk along the river every evening.", [
    C(4, "Điền vào chỗ (1).", "was", ["is", "were", "did"], "Two years ago; the river số ít.", "Quá khứ, số ít nên dùng was."),
    C(4, "Điền vào chỗ (2).", "joined", ["join", "joining", "joins"], "Câu chuyện kể ở quá khứ.", "Asked ... and joined: cùng ở quá khứ đơn."),
    C(4, "Điền vào chỗ (3).", "picked", ["gave", "looked", "grew"], "___ up rubbish.", "Pick up: nhặt lên. Picked up rubbish: nhặt rác."),
    C(4, "Điền vào chỗ (4).", "back", ["away", "off", "down"], "Cá trở lại sông.", "Come back: quay trở lại.")])));

  add("e-music", [
    K(1, "Ghép người với nơi làm việc.", [["singer", "stage"], ["painter", "studio"], ["composer", "piano"], ["photographer", "camera"]], "Gắn người với thứ họ hay dùng nhất.", "Ca sĩ với sân khấu, họa sĩ với xưởng vẽ, nhà soạn nhạc với đàn piano, nhiếp ảnh gia với máy ảnh."),
    C(1, `${ODD} (Nghệ thuật)`, "gallery", ["composer", "singer", "painter"], "Ba từ chỉ người.", "Gallery là phòng tranh, một nơi. Ba từ kia chỉ người."),
    C(2, "Từ nào có trọng âm rơi vào âm tiết thứ HAI?", "guitar", ["concert", "music", "portrait"], "Đọc to từng từ.", "Guitar /ɡɪˈtɑː/ nhấn âm hai, các từ kia nhấn âm một."),
    S(2, "Nghe câu rồi chọn ý đúng.", "This painting is not as expensive as that one.", "Bức kia đắt hơn.", ["Bức này đắt hơn.", "Hai bức bằng giá.", "Cả hai đều miễn phí."], "Not as ... as nghĩa là không bằng.", "Bức này không đắt bằng bức kia, tức là bức kia đắt hơn."),
    C(2, "My taste in music is ___ my brother’s. We both love rock.", "the same as", ["different from", "as same as", "like as"], "We both love rock.", "Cùng sở thích nên là the same as."),
    C(3, "Phần gạch chân nào SAI? This song <u>is</u> not <u>as</u> <u>sadder</u> <u>as</u> that one.", "sadder", ["is", "as", "that one"], "Giữa as ... as là dạng nào?", "Giữa as ... as để tính từ nguyên: as sad as."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: My aunt is a famous ___. (MUSIC)", ["musician"], "Cần danh từ chỉ người.", "Music thêm -ian thành musician: nhạc sĩ, nhạc công."),
    W(3, "Viết lại, giữ nguyên nghĩa: Hoa sings better than Mai. → Mai doesn’t sing as ___.", ["well as Hoa", "Mai doesn't sing as well as Hoa"], "Better là dạng so sánh hơn của well ở đây.", "Mai không hát hay bằng Hoa: as well as Hoa."),
    O(3, "Múa rối nước khác với múa rối thông thường.", "Water puppetry is different from normal puppetry.", "different đi với from.", "Be different from: khác với."),
    K(3, "Ghép lời rủ hoặc câu hỏi với câu đáp.", [["Let’s go to the concert.", "Great idea!"], ["What time does it start?", "At half past seven."], ["Who is singing?", "My favourite band."], ["How much is a ticket?", "It’s 50,000 dong."]], "Nhìn What time, Who, How much.", "Lời rủ đáp bằng Great idea; giờ, người và giá tiền đáp đúng loại thông tin.")
  ].concat(R("Two Sisters, Two Songs", "Linh and Chi are twins. They look (1) ___, but their taste in music is very different. Linh likes loud pop songs. Chi prefers folk music, and she can play the dan tranh (2) ___ well as her teacher. Last month, their school had a talent show. The sisters couldn’t agree on a song, so they put two songs together. Linh sang the pop part, and Chi (3) ___ the folk part on her instrument. The hall was silent, and then everyone (4) ___ up and clapped.", [
    C(4, "Điền vào chỗ (1).", "the same", ["same", "as", "different from"], "Hai chị em sinh đôi trông thế nào?", "Look the same: trông giống nhau. Same luôn đi với the."),
    C(4, "Điền vào chỗ (2).", "as", ["so", "like", "more"], "___ well as.", "As well as: giỏi bằng."),
    C(4, "Điền vào chỗ (3).", "played", ["plays", "play", "drew"], "Chuyện tháng trước.", "Last month nên dùng quá khứ: played."),
    C(4, "Điền vào chỗ (4).", "stood", ["stand", "sat", "standed"], "Stand là động từ bất quy tắc.", "Stood up: đứng dậy. Quá khứ của stand là stood.")])));

  add("e-food", [
    K(1, "Ghép từ chỉ lượng với thức ăn, đồ uống.", [["a bottle of", "mineral water"], ["a slice of", "bread"], ["a bowl of", "beef noodle soup"], ["a carton of", "milk"]], "Bottle là chai, slice là lát, bowl là bát, carton là hộp giấy.", "Chai nước khoáng, lát bánh mì, bát phở bò, hộp sữa."),
    C(1, `${ODD} (Đồ ăn)`, "lemonade", ["beef", "pork", "chicken"], "Ba từ là thịt.", "Lemonade là nước chanh, ba từ kia là các loại thịt."),
    M(1, "Danh từ nào KHÔNG đếm được? Chọn tất cả.", ["butter", "salt", "water"], ["egg", "onion"], "Thử nói một cái, hai cái.", "Butter, salt, water không đếm từng cái được. Egg và onion đếm được."),
    S(2, "Nghe câu rồi chọn ý đúng.", "We need three eggs and some flour, but we don’t need any sugar.", "Không cần đường.", ["Không cần trứng.", "Cần ba túi bột.", "Cần nhiều đường."], "Nghe phần sau but.", "Don’t need any sugar: không cần chút đường nào."),
    K(2, "Ghép câu hỏi với câu trả lời.", [["How much is it?", "45,000 dong."], ["How many oranges do you want?", "Six, please."], ["What would you like to drink?", "Some green tea, please."], ["Is there any fish left?", "Yes, there is some."]], "How much hỏi giá, How many hỏi số lượng.", "Giá tiền, số quả, đồ uống và câu Yes/No với there is."),
    C(3, "Phần gạch chân nào SAI? <u>How much</u> <u>apples</u> <u>are</u> there <u>in the fridge</u>?", "How much", ["apples", "are", "in the fridge"], "Apples đếm được.", "Apples đếm được số nhiều nên dùng How many."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: This curry is really ___. (TASTE)", ["tasty"], "Cần tính từ.", "Taste bỏ e thêm y thành tasty: ngon."),
    W(3, "Viết lại, giữ nguyên nghĩa: There isn’t any milk in the bottle. → There is no ___.", ["milk in the bottle", "There is no milk in the bottle", "milk"], "Not any bằng no.", "Isn’t any milk = is no milk."),
    O(3, "Cậu có muốn ăn thêm chút cơm không?", "Would you like some more rice?", "Câu mời dùng some.", "Would you like + some more rice?"),
    C(3, "Sắp xếp đúng thứ tự làm trứng ốp lết: (a) Pour the eggs into the pan. (b) Beat the eggs. (c) Heat the oil.", "b, c, a", ["a, b, c", "c, a, b", "a, c, b"], "Phải đánh trứng trước.", "Đánh trứng, đun nóng dầu, rồi đổ trứng vào chảo.")
  ].concat(R("Lunch at a Small Shop", "My favourite place for lunch is a small shop near the market. The owner, Mrs Tam, gets up at 4 a.m. to make (1) ___ soup from beef bones. She doesn’t use (2) ___ sugar, because the bones are sweet enough. A bowl of noodles costs (3) ___ 40,000 dong, and you can have as many herbs as you like. There (4) ___ only six tables, so come early!", [
    C(4, "Điền vào chỗ (1).", "the", ["a", "an", "many"], "Món nước dùng của quán đó.", "Soup ở đây không đếm được và là món cụ thể của quán, nên dùng the."),
    C(4, "Điền vào chỗ (2).", "any", ["some", "many", "a"], "Câu phủ định.", "Trong câu phủ định dùng any: doesn’t use any sugar."),
    C(4, "Điền vào chỗ (3).", "about", ["at", "with", "of"], "Khoảng 40.000 đồng.", "About + con số: khoảng."),
    C(4, "Điền vào chỗ (4).", "are", ["is", "has", "have"], "Six tables là số nhiều.", "There are + danh từ số nhiều.")])));

  add("e-school", [
    K(1, "Ghép nơi trong trường với việc làm ở đó.", [["library", "borrow books"], ["canteen", "have lunch"], ["gym", "do exercise"], ["laboratory", "do experiments"]], "Mỗi phòng có một việc chính.", "Thư viện mượn sách, căng tin ăn trưa, phòng thể dục tập luyện, phòng thí nghiệm làm thí nghiệm."),
    K(1, "Ghép giới từ với cụm thời gian.", [["at", "7 a.m."], ["on", "Monday"], ["in", "September"]], "Giờ, ngày, tháng.", "At + giờ, on + ngày, in + tháng."),
    C(1, `${ODD} (Nơi chốn)`, "teacher", ["library", "canteen", "gym"], "Ba từ là phòng.", "Teacher là người, ba từ kia là nơi trong trường."),
    S(2, "Nghe câu rồi chọn ý đúng.", "The computer room is on the second floor, next to the library.", "Phòng máy ở cạnh thư viện.", ["Phòng máy ở tầng một.", "Thư viện ở cạnh cổng trường.", "Phòng máy ở đối diện thư viện."], "Next to nghĩa là gì?", "Next to the library: ở cạnh thư viện."),
    C(2, "Biển trước cửa phòng ghi “KEEP QUIET. EXAM IN PROGRESS”. Em nên làm gì?", "Walk past without talking.", ["Go in and say hello.", "Sing in front of the door.", "Turn on some music."], "Exam in progress: đang thi.", "Đang có thi nên giữ yên lặng, đi qua không nói chuyện."),
    C(3, "Phần gạch chân nào SAI? Our school <u>festival</u> <u>is</u> <u>in</u> <u>20th November</u>.", "in", ["festival", "is", "20th November"], "Có ngày cụ thể.", "Có ngày cụ thể thì dùng on: on 20th November."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Our school has a good ___ in sports. (EDUCATE)", ["education"], "Sau a good cần danh từ.", "Educate bỏ e thêm -ion thành education."),
    W(3, "Viết lại, giữ nguyên nghĩa: The library is behind the gym. → The gym is in ___ the library.", ["front of", "The gym is in front of the library"], "Trái nghĩa với behind.", "Behind là phía sau, ngược lại là in front of."),
    O(3, "Lớp tớ có tiết tin học vào sáng thứ Tư.", "My class has computer science on Wednesday morning.", "Có tên thứ thì dùng on.", "On Wednesday morning, dù morning một mình thì dùng in."),
    K(3, "Ghép câu hỏi với câu trả lời.", [["Where is your school?", "In the centre of the town."], ["When was it built?", "In 1995."], ["How many classes are there?", "Twenty-four."], ["What do you like about it?", "The big playground."]], "Where, When, How many, What.", "Nơi chốn, thời gian, số lượng, điều yêu thích.")
  ].concat(R("The School on the Water", "In some villages in the Mekong Delta, the river comes up (1) ___ autumn, and roads disappear. Children there go to school (2) ___ boat. My cousin Diem studies at one of these schools. Her classroom is on the first floor, so it stays dry. Classes begin (3) ___ 8 a.m., an hour later than usual, because the trip takes longer. “We never (4) ___ late,” says Diem. “The boat driver is also our maths teacher!”", [
    C(4, "Điền vào chỗ (1).", "in", ["on", "at", "by"], "Autumn là mùa.", "Trước mùa dùng in."),
    C(4, "Điền vào chỗ (2).", "by", ["on", "in", "with"], "Đi bằng phương tiện gì.", "By + phương tiện: by boat."),
    C(4, "Điền vào chỗ (3).", "at", ["on", "in", "for"], "8 a.m. là giờ.", "At + giờ."),
    C(4, "Điền vào chỗ (4).", "arrive", ["arrives", "arriving", "to arrive"], "Chủ ngữ là we.", "We never arrive: hiện tại đơn, không thêm -s.")])));

  add("e-traffic", [
    K(1, "Ghép động từ với phương tiện.", [["ride", "a bike"], ["drive", "a car"], ["fly", "a plane"], ["sail", "a boat"]], "Mỗi phương tiện có động từ riêng.", "Ride a bike, drive a car, fly a plane, sail a boat."),
    C(1, `${ODD} (Giao thông)`, "pavement", ["plane", "boat", "train"], "Ba từ là phương tiện.", "Pavement là vỉa hè, ba từ kia là phương tiện."),
    K(2, "Ghép biển báo với ý nghĩa.", [["NO PARKING", "Don’t leave your car here."], ["SLOW DOWN", "Drive more slowly."], ["SCHOOL AHEAD", "Children may cross the road."], ["NO ENTRY", "You can’t go in here."]], "No là cấm.", "Cấm đỗ xe; đi chậm lại; phía trước có trường học; cấm vào."),
    S(2, "Nghe câu rồi chọn ý đúng.", "It’s about five kilometres from my house to the station.", "Từ nhà đến ga khoảng 5 km.", ["Từ nhà đến ga mất 5 phút.", "Từ nhà đến trường khoảng 5 km.", "Nhà cách ga 15 km."], "Nghe con số và địa điểm.", "Five kilometres, from my house to the station."),
    C(2, "You ___ look left and right before you cross the street.", "should", ["shouldn’t", "don’t", "can’t"], "Đây là việc nên làm.", "Should + nguyên mẫu: nên nhìn trái, nhìn phải."),
    C(3, "Phần gạch chân nào SAI? You <u>shouldn’t</u> <u>riding</u> your bike <u>on</u> <u>the pavement</u>.", "riding", ["shouldn’t", "on", "the pavement"], "Sau shouldn’t là dạng nào?", "Sau shouldn’t là nguyên mẫu: shouldn’t ride."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Please drive ___ on wet roads. (CAREFUL)", ["carefully"], "Từ bổ nghĩa cho động từ drive.", "Cần trạng từ: careful thêm -ly thành carefully."),
    W(3, "Viết lại, giữ nguyên nghĩa: It isn’t a good idea to text while driving. → You ___ while driving.", ["shouldn't text", "You shouldn't text while driving"], "Không nên làm gì.", "Not a good idea = shouldn’t: You shouldn’t text while driving."),
    O(3, "Từ trường cậu đến công viên bao xa?", "How far is it from your school to the park?", "Hỏi khoảng cách.", "How far is it from ... to ...?"),
    K(3, "Ghép câu hỏi với câu trả lời.", [["How do you go to school?", "On foot."], ["How far is it?", "Only 300 metres."], ["How long does it take?", "Five minutes."], ["Who do you go with?", "My neighbour Nam."]], "Phân biệt how, how far, how long.", "Cách đi, khoảng cách, thời gian, người đi cùng.")
  ].concat(R("The Zebra Man", "Every morning, an old man in a black and white jacket stands near our school gate. Everyone (1) ___ him the Zebra Man. He stops the traffic so that students can (2) ___ the road safely. “Drivers should slow down near a school,” he says, “and students (3) ___ run or play on the road.” Ten years ago, his grandson had an accident at this corner. The boy is fine now, but the old man (4) ___ to help other children.", [
    C(4, "Điền vào chỗ (1).", "calls", ["call", "calling", "names is"], "Everyone đi với động từ số ít.", "Everyone là số ít nên thêm -s: calls."),
    C(4, "Điền vào chỗ (2).", "cross", ["crosses", "drive", "to cross"], "Sau can là nguyên mẫu.", "Cross the road: băng qua đường."),
    C(4, "Điền vào chỗ (3).", "shouldn’t", ["should", "must", "will"], "Chạy nhảy trên đường có nên không?", "Shouldn’t: không nên."),
    C(4, "Điền vào chỗ (4).", "decided", ["decides", "decide", "is deciding"], "Chuyện mười năm trước.", "Kể việc đã qua: decided to help.")])));

  add("e-films", [
    K(1, "Ghép loại phim với mô tả.", [["comedy", "It makes you laugh."], ["horror film", "It is frightening."], ["documentary", "It shows real life."], ["fantasy", "It has magic and dragons."]], "Nghĩ đến phim em đã xem.", "Hài thì buồn cười, kinh dị thì đáng sợ, tài liệu kể chuyện thật, giả tưởng có phép thuật."),
    C(1, `${ODD} (Khen chê phim)`, "dull", ["gripping", "enjoyable", "moving"], "Ba từ là lời khen.", "Dull là buồn tẻ, lời chê. Ba từ kia là lời khen."),
    K(2, "Ghép hai nửa câu.", [["Although it was late,", "we watched another film."], ["The film was funny.", "However, it was too short."], ["I like the story,", "but I don’t like the music."]], "Although nối hai mệnh đề, However mở câu mới.", "Although đứng đầu mệnh đề, However viết hoa sau dấu chấm, but sau dấu phẩy."),
    S(2, "Nghe câu rồi chọn ý đúng.", "Although the tickets were cheap, the cinema was almost empty.", "Rạp gần như không có khách.", ["Vé rất đắt.", "Rạp rất đông.", "Vé đã bán hết."], "Empty nghĩa là gì?", "Almost empty: gần như trống không, dù vé rẻ."),
    C(2, "The film was so ___ that I fell asleep.", "boring", ["bored", "gripping", "excited"], "Phim khiến người ta chán.", "Phim gây chán: boring. Người thấy chán: bored."),
    C(3, "Phần gạch chân nào SAI? <u>Although</u> <u>the film is old</u>, <u>but</u> it is <u>popular</u>.", "but", ["Although", "the film is old", "popular"], "Hai từ nối cùng nghĩa.", "Đã có although thì không dùng but."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: The film has a ___ ending. (SURPRISE)", ["surprising"], "Cái kết gây bất ngờ.", "Tính từ -ing tả vật gây cảm xúc: surprising."),
    W(3, "Nối hai câu bằng ALTHOUGH, viết cả câu: He was tired. He finished the film.", ["Although he was tired, he finished the film", "He finished the film although he was tired"], "Although + mệnh đề trái ý.", "Although he was tired, he finished the film."),
    O(3, "Bộ phim nói về một cậu bé và chú chó của cậu.", "The film is about a boy and his dog.", "be about: nói về.", "The film is about ...: phim nói về ..."),
    K(3, "Ghép câu hỏi với câu trả lời.", [["Who is in it?", "Two young actors."], ["What is it about?", "A trip to the Moon."], ["Is it worth seeing?", "Yes, it’s a must-see."], ["Where is it on?", "At the Galaxy Cinema."]], "Who, What about, Where.", "Diễn viên, nội dung, lời khuyên và nơi chiếu.")
  ].concat(R("My First Film", "Last summer, I made a film with my phone. It was only eight minutes (1) ___, and it was about my grandma’s cat. My friends were the actors. (2) ___ we had no money, we had a lot of ideas. We used a lamp for the moon and a blanket for the sea. The cat didn’t follow the script. (3) ___, she was the best actor of all! When we showed the film to the family, Grandma laughed until she (4) ___.", [
    C(4, "Điền vào chỗ (1).", "long", ["length", "longer", "far"], "Con số + minutes + tính từ.", "Eight minutes long: dài tám phút."),
    C(4, "Điền vào chỗ (2).", "Although", ["However", "Because", "So"], "Không có tiền nhưng nhiều ý tưởng.", "Although nối hai mệnh đề trái ý trong một câu."),
    C(4, "Điền vào chỗ (3).", "However", ["Although", "But", "Because"], "Đứng đầu câu, sau có dấu phẩy.", "However, ... mở đầu câu mới."),
    C(4, "Điền vào chỗ (4).", "cried", ["cry", "cries", "crying"], "Laughed cùng thì với từ cần điền.", "Quá khứ của cry là cried.")])));

  add("e-festivals", [
    K(1, "Ghép lễ hội với hình ảnh đặc trưng.", [["Mid-Autumn Festival", "lanterns and mooncakes"], ["Easter", "painted eggs"], ["Thanksgiving", "a turkey dinner"], ["Christmas", "a tree with lights"]], "Nghĩ đến món ăn, đồ trang trí.", "Trung thu có đèn lồng, bánh trung thu; Phục sinh có trứng; Tạ ơn có gà tây; Giáng sinh có cây thông."),
    C(1, `${ODD} (Lễ hội)`, "Easter", ["parade", "fireworks", "costume"], "Một từ là tên lễ.", "Easter là tên một ngày lễ, ba từ kia là thứ có trong lễ hội."),
    K(2, "Ghép câu hỏi Yes/No với câu trả lời ngắn.", [["Do you like parades?", "Yes, I do."], ["Is the festival in May?", "No, it isn’t."], ["Did they dance?", "Yes, they did."], ["Can she sing?", "No, she can’t."]], "Từ đứng đầu câu hỏi quay lại trong câu trả lời.", "Do trả lời do, Is trả lời is, Did trả lời did, Can trả lời can."),
    S(2, "Nghe câu rồi chọn ý đúng.", "Did your family watch the fireworks at home on New Year’s Eve?", "Hỏi về việc xem pháo hoa", ["Hỏi về việc nấu ăn", "Hỏi về việc mua quà", "Hỏi về việc đi du lịch"], "Nghe động từ sau your family.", "Watch the fireworks: xem pháo hoa."),
    C(2, "Từ nào có trọng âm rơi vào âm tiết thứ HAI?", "parade", ["feature", "turkey", "lantern"], "Đọc to từng từ.", "Parade /pəˈreɪd/ nhấn âm hai."),
    C(3, "Phần gạch chân nào SAI? <u>Do</u> <u>your sister</u> <u>like</u> <u>the Flower Festival</u>?", "Do", ["your sister", "like", "the Flower Festival"], "Your sister là she.", "Your sister đi với Does."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: The village holds a big ___ after the harvest. (CELEBRATE)", ["celebration"], "Sau a big cần danh từ.", "Celebrate bỏ e thêm -ion thành celebration."),
    W(3, "Chuyển thành câu hỏi Yes/No, viết cả câu: They decorate their house at Tet.", ["Do they decorate their house at Tet"], "They đi với do.", "Do they decorate their house at Tet?"),
    O(3, "Lễ hội diễn ra vào tháng Ba hằng năm.", "The festival takes place in March every year.", "take place: diễn ra.", "The festival là it nên takes place; in March, every year ở cuối."),
    C(3, "Câu nào gần nghĩa nhất với “The festival takes place every four years”?", "People hold the festival once in four years.", ["The festival lasts four years.", "There are four festivals a year.", "The festival is four years old."], "Every four years: bốn năm một lần.", "Once in four years: bốn năm một lần. Lasts four years là kéo dài bốn năm.")
  ].concat(R("The Buffalo Race", "In An Giang, the Khmer people have a festival with an unusual race. It (1) ___ place in autumn, after the rice harvest. Two buffaloes pull a wooden board, and a farmer (2) ___ on it. The field is full of water, so everybody gets wet, and that is the fun part! Did I (3) ___ the race when I was there? Yes, I did, and I shouted until I lost my voice. The winner’s buffaloes become very (4) ___, and nobody will ever sell them.", [
    C(4, "Điền vào chỗ (1).", "takes", ["take", "makes", "has"], "___ place: diễn ra.", "Take place, chủ ngữ it nên takes."),
    C(4, "Điền vào chỗ (2).", "stands", ["stand", "standing", "stood up"], "A farmer là he.", "Hiện tại đơn, số ít: stands."),
    C(4, "Điền vào chỗ (3).", "enjoy", ["enjoyed", "enjoying", "enjoys"], "Câu hỏi có Did.", "Sau did + chủ ngữ là nguyên mẫu: enjoy."),
    C(4, "Điền vào chỗ (4).", "famous", ["wet", "wooden", "empty"], "Trâu thắng cuộc thì thế nào?", "Famous: nổi tiếng, nên không ai bán chúng.")])));

  add("e-energy", [
    K(1, "Ghép nguồn năng lượng với nơi lấy.", [["solar energy", "the sun"], ["wind energy", "moving air"], ["hydro energy", "moving water"], ["coal", "under the ground"]], "Solar liên quan đến mặt trời.", "Solar: mặt trời; wind: không khí chuyển động; hydro: nước chảy; coal: than dưới lòng đất."),
    C(1, `${ODD} (Năng lượng)`, "coal", ["solar", "wind", "hydro"], "Ba nguồn tái tạo được.", "Coal (than) không tái tạo được, ba nguồn kia tái tạo được."),
    C(2, "Từ nào có trọng âm rơi vào âm tiết thứ HAI?", "produce", ["energy", "solar", "natural"], "Động từ hai âm tiết hay nhấn âm hai.", "Produce (động từ) /prəˈdjuːs/ nhấn âm hai."),
    S(2, "Nghe câu rồi chọn ý đúng.", "Dad is putting solar panels on the roof, so we are helping him.", "Bố đang lắp pin mặt trời.", ["Bố đang sửa mái nhà.", "Bố đã lắp pin tuần trước.", "Bố đang ngủ."], "Nghe từ sau is putting.", "Is putting solar panels on the roof: đang lắp pin mặt trời lên mái."),
    K(2, "Ghép câu hỏi với câu trả lời.", [["What are you doing?", "I’m turning off the lights."], ["Why?", "To save electricity."], ["What does your fridge use?", "Electricity."], ["Is the heater on?", "No, it’s off now."]], "Phân biệt đang làm gì, vì sao, dùng gì.", "Đang tắt đèn; để tiết kiệm điện; dùng điện; máy sưởi đang tắt."),
    C(3, "Phần gạch chân nào SAI? At the moment, <u>engineers</u> <u>build</u> <u>a</u> <u>wind farm</u> near the sea.", "build", ["engineers", "a", "wind farm"], "At the moment.", "Đang diễn ra nên dùng are building."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Wind is a ___ source of energy. (RENEW)", ["renewable"], "Thêm đuôi mang nghĩa có thể.", "Renew thêm -able thành renewable: tái tạo được."),
    W(3, "Viết dạng đúng: Dad usually cycles to work, but this week he (walk) ___.", ["is walking"], "This week khác với usually.", "Việc tạm thời trong tuần này: is walking."),
    O(3, "Bọn tớ đang tìm hiểu cách tiết kiệm nước.", "We are learning how to save water.", "how to + nguyên mẫu.", "Are learning + how to save water."),
    C(3, "Biển cạnh công tắc ghi “LAST ONE OUT, LIGHTS OUT”. Biển này nhắc điều gì?", "The last person to leave should turn off the lights.", ["The lights are broken.", "Nobody can leave the room.", "The first person should turn on the lights."], "Last one out: người ra cuối cùng.", "Người ra khỏi phòng cuối cùng hãy tắt đèn.")
  ].concat(R("Energy From a Playground", "In a village in Africa, there is a very special playground. When children (1) ___ on the roundabout, it pulls clean water up from under the ground! Right now, in this photo, six children are (2) ___ on it, and their mothers (3) ___ filling their bottles. The idea is simple: children have a lot of energy, so why not use it? It is clean, it is free, and it never (4) ___ out, or at least not before dinner time!", [
    C(4, "Điền vào chỗ (1).", "play", ["plays", "playing", "are play"], "Children là số nhiều, nói việc thường xảy ra.", "Hiện tại đơn, số nhiều: play."),
    C(4, "Điền vào chỗ (2).", "spinning", ["spin", "spins", "spun"], "Right now ... are ___.", "Are + V-ing: spinning (đang xoay)."),
    C(4, "Điền vào chỗ (3).", "are", ["is", "do", "have"], "Their mothers là số nhiều.", "Hiện tại tiếp diễn: are filling."),
    C(4, "Điền vào chỗ (4).", "runs", ["run", "goes in", "takes"], "Cụm nghĩa là cạn kiệt.", "Run out: cạn, hết. It nên runs out.")])));

  add("e-travel", [
    K(1, "Ghép tính từ sở hữu với đại từ sở hữu.", [["my", "mine"], ["her", "hers"], ["our", "ours"], ["their", "theirs"]], "Đại từ sở hữu đứng một mình.", "My mine, her hers, our ours, their theirs."),
    C(1, `${ODD} (Đại từ)`, "your", ["mine", "hers", "theirs"], "Từ nào phải có danh từ phía sau?", "Your đứng trước danh từ. Mine, hers, theirs đứng một mình."),
    K(2, "Ghép phương tiện tương lai với mô tả.", [["driverless car", "It moves without a driver."], ["bamboo-copter", "You wear it on your head and fly."], ["solar-powered ship", "It uses the sun to sail."], ["hyperloop", "It travels very fast in a tube."]], "Tìm từ gợi ý trong tên.", "Driverless: không người lái; copter: bay; solar: mặt trời; hyperloop: chạy trong ống."),
    S(2, "Nghe câu rồi chọn ý đúng.", "People won’t need driving licences because cars will drive themselves.", "Người ta sẽ không cần bằng lái.", ["Người ta sẽ cần thêm bằng lái.", "Xe sẽ không còn nữa.", "Ai cũng phải học lái."], "Nghe won’t need.", "Won’t need driving licences: sẽ không cần bằng lái."),
    C(2, "“Whose helmet is this?” – “It’s ___.”", "his", ["him", "he", "he’s"], "Trả lời của ai.", "His vừa là tính từ vừa là đại từ sở hữu: của cậu ấy."),
    C(3, "Phần gạch chân nào SAI? This isn’t <u>my bag</u>. <u>My</u> <u>is</u> <u>blue</u>.", "My", ["my bag", "is", "blue"], "Từ nào đứng một mình?", "Không có danh từ phía sau nên phải là Mine is blue."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Electric cars are more ___ friendly. (ENVIRONMENT) – Điền trạng từ.", ["environmentally"], "Thêm -al rồi -ly.", "Environmentally friendly: thân thiện với môi trường."),
    W(3, "Viết lại dùng đại từ sở hữu: That is their boat. → That boat is ___.", ["theirs", "That boat is theirs"], "Bỏ danh từ phía sau.", "Their boat = theirs."),
    O(3, "Tàu hỏa có chạy nhanh hơn máy bay trong tương lai không?", "Will trains go faster than planes in the future?", "Will đứng đầu câu hỏi.", "Will + trains + go faster than planes ...?"),
    K(3, "Ghép câu hỏi với câu trả lời.", [["Will it be expensive?", "Yes, it probably will."], ["How will it work?", "It will use solar energy."], ["Who will use it?", "Everybody, even children."], ["When will we have it?", "Maybe in 2050."]], "How, Who, When.", "Câu Yes/No, cách hoạt động, người dùng, thời gian.")
  ].concat(R("A Letter to 2060", "Dear Me in 2060, Today my class wrote letters to the future. Our teacher (1) ___ keep them in a box for many years. I think you will (2) ___ to work in a small flying car. It (3) ___ make any noise, and it will run on solar energy. My friend Khoa says that his flying car will be faster than (4) ___! Please remember one thing: don’t forget to visit Mum by bike sometimes. She likes slow things. Love, Thu.", [
    C(4, "Điền vào chỗ (1).", "will", ["is", "was", "does"], "For many years, nói về tương lai.", "Will + keep: sẽ giữ."),
    C(4, "Điền vào chỗ (2).", "travel", ["travels", "travelled", "travelling"], "Sau will.", "Will + nguyên mẫu: travel."),
    C(4, "Điền vào chỗ (3).", "won’t", ["doesn’t to", "isn’t", "wasn’t"], "Xe chạy êm.", "Won’t make any noise: sẽ không gây tiếng ồn."),
    C(4, "Điền vào chỗ (4).", "mine", ["my", "me", "I"], "Nhanh hơn xe CỦA TỚ.", "Mine = my car.")])));

  add("e-countries", [
    K(1, "Ghép nước với thủ đô.", [["the UK", "London"], ["Australia", "Canberra"], ["Canada", "Ottawa"], ["New Zealand", "Wellington"]], "Thủ đô của Australia không phải Sydney.", "London, Canberra, Ottawa, Wellington."),
    K(1, "Điền a, an, the hoặc không điền gì.", [["___ island", "an"], ["___ castle", "a"], ["___ Moon", "the"], ["___ Viet Nam", "(không điền)"]], "Island bắt đầu bằng nguyên âm.", "An island, a castle, the Moon (duy nhất), Viet Nam không cần mạo từ."),
    C(1, `${ODD} (Đất nước)`, "Scottish", ["Canada", "Australia", "New Zealand"], "Ba từ là tên nước.", "Scottish là tính từ (thuộc Scotland), ba từ kia là tên nước."),
    S(2, "Nghe câu rồi chọn ý đúng.", "New Zealand is an island country, and it is famous for its beautiful mountains.", "New Zealand nổi tiếng về núi đẹp.", ["New Zealand không có núi.", "New Zealand nổi tiếng về lâu đài.", "New Zealand là một thành phố."], "Nghe sau famous for.", "Famous for its beautiful mountains: nổi tiếng vì núi đẹp."),
    C(2, "My aunt is ___ engineer in ___ USA.", "an ... the", ["a ... the", "an ... (không điền)", "the ... an"], "Engineer bắt đầu bằng nguyên âm.", "An engineer; the USA luôn có the."),
    C(3, "Phần gạch chân nào SAI? <u>The</u> <u>London Bridge</u> is <u>an</u> old <u>bridge</u>.", "The", ["London Bridge", "an", "bridge"], "Tên cầu có tên thành phố đứng trước.", "London Bridge không dùng the ở trước."),
    W(3, "Dùng dạng đúng của từ trong ngoặc: Kangaroos are ___ animals. (AUSTRALIA)", ["Australian"], "Cần tính từ chỉ nước.", "Australia thêm -n thành Australian."),
    W(3, "Điền mạo từ: We saw a kangaroo. ___ kangaroo had a baby.", ["the"], "Nhắc đến lần thứ hai.", "Lần đầu dùng a, nhắc lại dùng the."),
    O(3, "Tháp Big Ben là biểu tượng nổi tiếng của London.", "Big Ben is a famous symbol of London.", "Big Ben không cần the.", "A famous symbol of London: một biểu tượng nổi tiếng của London."),
    C(3, "Câu nào gần nghĩa nhất với “Canada is larger than Australia”?", "Australia is not as large as Canada.", ["Australia is larger than Canada.", "Canada is as large as Australia.", "Canada is not as large as Australia."], "Đảo hai vế, dùng not as ... as.", "Australia không rộng bằng Canada: not as large as.")
  ].concat(R("The Country With More Sheep", "New Zealand is (1) ___ country with fewer people than Ha Noi, but it has more than twenty million sheep! Most people live on (2) ___ North Island. The Maori people were the first to live there, and visitors can still watch their (3) ___ dance, the haka. The national rugby team performs it before every match. The dancers hit their legs and stick out their tongues. If you visit, don’t (4) ___ your camera!", [
    C(4, "Điền vào chỗ (1).", "a", ["an", "the", "some"], "Country bắt đầu bằng phụ âm, nhắc lần đầu.", "A country: một đất nước."),
    C(4, "Điền vào chỗ (2).", "the", ["a", "an", "one"], "Tên đảo cụ thể: Đảo Bắc.", "The North Island: chỉ có một Đảo Bắc."),
    C(4, "Điền vào chỗ (3).", "traditional", ["tradition", "traditionally", "traditions"], "Đứng trước danh từ dance.", "Cần tính từ: traditional dance."),
    C(4, "Điền vào chỗ (4).", "forget", ["forgot", "forgets", "forgetting"], "Sau don’t là nguyên mẫu.", "Don’t forget: đừng quên.")])));
})();
