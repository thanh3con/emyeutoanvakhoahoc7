/* Bài dịch Anh Việt theo 12 Unit, câu tự soạn, từ vựng và ngữ pháp bám theo từng Unit.
   Mỗi dòng câu: bậc // câu tiếng Anh // câu tiếng Việt // các ý phải có trong bản dịch tiếng Việt // mẹo.
   Trong câu tiếng Anh, [a|b] là các cách viết đều đúng, cách đầu là câu mẫu; [a|] là có hay không đều được.
   Các ý tiếng Việt cách nhau bằng dấu chấm phẩy; trong một ý, các từ thay được cho nhau cách nhau bằng dấu phẩy. */
(function () {
  "use strict";
  const T = window.NEM_TIENG_ANH;

  const sentences = {
    "e-hobbies": `
1 // My hobby is gardening. // Sở thích của tớ là làm vườn. // sở thích; làm vườn, trồng cây // “Của tớ” đứng sau trong tiếng Việt nhưng my đứng trước danh từ.
1 // [My brother|My older brother|My elder brother|My big brother] [likes|loves|enjoys] making models. // Anh trai tớ thích làm mô hình. // anh; thích, mê; làm mô hình, lắp mô hình // Sau like, love, enjoy thường dùng động từ thêm -ing.
1 // [I|We] go jogging every morning. // Sáng nào tớ cũng chạy bộ. // sáng; chạy bộ // “Sáng nào cũng” là every morning, đặt ở cuối câu tiếng Anh.
1 // She [does not like|dislikes] horse riding. // Bạn ấy không thích cưỡi ngựa. // không thích, ghét, chẳng thích; cưỡi ngựa // Chủ ngữ she thì phủ định bằng doesn’t, like không thêm -s.
2 // [Collecting stamps|Stamp collecting] is not [a popular hobby|a common hobby] [now|nowadays|these days|today|any more]. // Sưu tầm tem bây giờ không còn là một sở thích phổ biến. // sưu tầm, sưu tập; tem; không; phổ biến // Động từ thêm -ing làm được chủ ngữ và đi với is.
2 // My [sister|older sister|elder sister|big sister] builds [dollhouses|doll houses] [out of|from|with] cardboard and glue. // Chị tớ làm nhà búp bê từ bìa cứng và keo dán. // chị, em; nhà búp bê; bìa, giấy cứng, các tông; keo, hồ // Dịch theo cụm: out of cardboard là “từ bìa cứng”, không dịch từng chữ.
2 // Gardening [teaches|helps] [us|people] to be patient. // Làm vườn dạy chúng ta biết kiên nhẫn. // làm vườn; dạy, giúp; kiên nhẫn // Gardening là một việc, nên động từ thêm -s: teaches.
2 // Do you [do yoga|practise yoga|practice yoga] [at the weekend|on the weekend|at weekends|on weekends]? // Cuối tuần cậu có tập yoga không? // cuối tuần; yoga // Câu hỏi “có ... không?” với động từ thường bắt đầu bằng Do hoặc Does.
3 // Jogging [reduces|lowers] stress and makes [us|you|people] stronger. // Chạy bộ giúp giảm căng thẳng và làm chúng ta khỏe hơn. // chạy bộ; giảm; căng thẳng; khỏe // Hai động từ nối bằng and phải cùng dạng: reduces ... and makes.
3 // This old doll [belongs to|is] my [grandmother|grandma|grandmother's]. // Con búp bê cũ này là của bà tớ. // búp bê; cũ; của bà, thuộc về bà // “Là của ai” dịch bằng belong to, không dùng is of.
3 // She takes on more responsibility when she [looks after|takes care of] her garden. // Bạn ấy nhận thêm trách nhiệm khi chăm sóc khu vườn của mình. // trách nhiệm; khi, lúc; chăm sóc, chăm; vườn // Take on nghĩa là “nhận lấy”, đừng dịch là “lấy trên”.
3 // My father never watches [TV|television] because he thinks it is [boring|dull]. // Bố tớ không bao giờ xem ti vi vì bố nghĩ nó chán. // bố, ba, cha; không bao giờ, chẳng bao giờ; xem; vì; chán, nhàm // Trạng từ never đứng trước động từ thường, động từ vẫn thêm -s, -es.`,

    "e-health": `
1 // Tofu has a lot of protein. // Đậu phụ có nhiều chất đạm. // đậu phụ, đậu hũ, tàu hũ; nhiều; đạm, protein // “Có” mang nghĩa chứa bên trong thì dùng have, has.
1 // You should wear [a hat|a cap] [and|and a] suncream. // Bạn nên đội mũ và bôi kem chống nắng. // nên; mũ, nón; kem chống nắng // Wear dùng cho cả mũ, quần áo, kính, kem chống nắng; tiếng Việt thì đội, mặc, đeo, bôi.
1 // Lan [drinks|has] milk every morning. // Lan uống sữa mỗi sáng. // uống; sữa; sáng // Every morning đứng cuối câu.
1 // [My eyes are|My eyes feel] tired. // Mắt tớ mỏi. // mắt; mỏi, mệt // Tiếng Việt bỏ được “thì, là”, tiếng Anh phải có are.
2 // Do not read in [dim light|poor light|low light]. // Đừng đọc sách ở nơi thiếu ánh sáng. // đừng, không nên, không được; đọc; thiếu ánh sáng, ánh sáng yếu, ánh sáng mờ, mờ, tối // Câu khuyên “đừng” bắt đầu bằng Don’t và động từ nguyên mẫu.
2 // Fast food can [affect|harm|be bad for] your health. // Đồ ăn nhanh có thể ảnh hưởng xấu đến sức khỏe của bạn. // đồ ăn nhanh, thức ăn nhanh; có thể; ảnh hưởng, hại; sức khỏe // Affect là động từ, đi thẳng với danh từ, không thêm to.
2 // He [avoids|does not eat] [sweets|sweet food|sweet foods|candy] because he has acne. // Bạn ấy tránh đồ ngọt vì bị mụn. // tránh, không ăn, kiêng; ngọt, kẹo; vì; mụn // “Bị” một bệnh thường dịch bằng have: has acne, has a cold.
2 // My lips are chapped, so I need [some lip balm|lip balm|a lip balm]. // Môi tớ bị nẻ nên tớ cần son dưỡng môi. // môi; nẻ, khô, nứt; nên, vì vậy, vì thế; dưỡng // Trước so có dấu phẩy.
3 // Nam and Hoa [exercise|do exercise] outdoors to keep fit. // Nam và Hoa tập thể dục ngoài trời để giữ dáng khỏe mạnh. // tập; ngoài trời; để; khỏe, dáng // To đứng trước động từ còn có nghĩa “để làm gì”.
3 // We should wash [our hands|hands] often to avoid [flu|the flu]. // Chúng ta nên rửa tay thường xuyên để tránh bệnh cúm. // nên; rửa tay; thường xuyên, hay; để; tránh, phòng; cúm // Tiếng Anh nói rõ tay của ai: wash our hands.
3 // Eating too much fat is not good for [your|the] heart. // Ăn quá nhiều chất béo không tốt cho tim của bạn. // ăn; quá nhiều; béo, mỡ; không tốt; tim // Cả cụm Eating too much fat là chủ ngữ, đi với is.
3 // She [got|had] sunburn because she [stayed|was] at the beach all day. // Bạn ấy bị cháy nắng vì ở ngoài bãi biển cả ngày. // cháy nắng; vì; biển; cả ngày, suốt ngày // Chuyện đã xảy ra: đổi cả hai động từ sang quá khứ.`,

    "e-community": `
1 // We [planted|grew] ten trees last week. // Tuần trước chúng tớ đã trồng mười cây xanh. // tuần trước; trồng; mười, 10 // Last week là dấu hiệu của thì quá khứ đơn, không cần dịch chữ “đã” thành từ riêng.
1 // They [donated|gave] [old books|used books]. // Họ đã quyên góp sách cũ. // quyên góp, tặng, ủng hộ, cho; sách; cũ // Tính từ đứng trước danh từ: old books.
1 // [I did not|We did not] go home early. // Tớ đã không về nhà sớm. // không, chẳng; về; sớm // Có didn’t rồi thì go giữ nguyên, không đổi thành went.
1 // Did you join the club? // Cậu có tham gia câu lạc bộ không? // tham gia, vào; câu lạc bộ // Câu hỏi về việc đã xong: Did + chủ ngữ + động từ nguyên mẫu.
2 // [We picked|We collected] up [litter|rubbish|trash] in the park [last Sunday|on Sunday]. // Chủ nhật tuần trước chúng tớ nhặt rác trong công viên. // chủ nhật; nhặt rác, dọn rác, thu gom rác, nhặt; công viên // Tiếng Việt hay đưa thời gian lên đầu, tiếng Anh thường để cuối câu.
2 // My sister tutored [primary students|primary school students|primary children|primary pupils] last summer. // Mùa hè năm ngoái chị tớ dạy kèm học sinh tiểu học. // hè; năm ngoái, vừa rồi, trước; dạy kèm, kèm, gia sư, phụ đạo; tiểu học // Tutor vừa là danh từ (gia sư) vừa là động từ (dạy kèm).
2 // They cooked meals for [homeless people|the homeless]. // Họ đã nấu ăn cho người vô gia cư. // nấu; vô gia cư // The homeless nghĩa là cả nhóm người vô gia cư.
2 // The children were happy when we [visited|came to visit] [them|the orphanage]. // Bọn trẻ rất vui khi chúng tớ đến thăm. // trẻ, các em; vui, hạnh phúc, mừng; khi, lúc; thăm // Children là số nhiều nên đi với were.
3 // The teenagers [read books to|read to] [elderly people|the elderly|old people] in the nursing home. // Các bạn thiếu niên đọc sách cho người già ở viện dưỡng lão nghe. // thiếu niên, thanh thiếu niên, tuổi teen; đọc; già, cao tuổi, lớn tuổi; dưỡng lão // Quá khứ của read viết y hệt, chỉ đổi cách đọc thành /red/.
3 // We [exchanged|swapped] used paper for notebooks. // Chúng tớ đổi giấy đã dùng lấy vở. // đổi; giấy; dùng, cũ, qua sử dụng; vở, tập // Exchange A for B: đổi A lấy B.
3 // Volunteering [helped me develop|helped me to develop|helps me develop|helps me to develop] new skills. // Việc tình nguyện giúp tớ phát triển những kĩ năng mới. // tình nguyện; giúp; phát triển, rèn; mới; kĩ năng, kỹ năng // Help + ai + động từ nguyên mẫu, có to hay không đều được.
3 // My parents were proud of me because I helped people in [flooded areas|a flooded area|flooded places]. // Bố mẹ tự hào về tớ vì tớ đã giúp người dân ở vùng bị lũ. // bố mẹ, ba mẹ, cha mẹ; tự hào; vì; giúp; lũ, ngập, lụt // Be proud of: tự hào về, đi với of chứ không phải about.`,

    "e-music": `
1 // [I prefer|We prefer] folk music. // Tớ thích nhạc dân gian hơn. // thích; dân gian, dân ca; hơn // Prefer đã có nghĩa “thích hơn”, không thêm more.
1 // She paints [very well|well]. // Bạn ấy vẽ rất đẹp. // vẽ; đẹp, giỏi, tốt, hay // Bổ sung cho động từ thì dùng well, không dùng good hay beautiful.
1 // This song is like a lullaby. // Bài hát này giống một bài hát ru. // bài hát, bài; giống, như; ru // Có be đứng trước thì like nghĩa là “giống như”, không phải “thích”.
1 // My taste is different from yours. // Gu của tớ khác với gu của cậu. // gu, sở thích, thị hiếu; khác // Different đi với from.
2 // This [portrait|picture] is as [beautiful|nice|pretty] as that one. // Bức chân dung này đẹp bằng bức kia. // chân dung, tranh, bức; đẹp; bằng, như, ngang // As + tính từ gốc + as: “bằng”.
2 // Photography is not as [difficult|hard] as sculpture. // Nhiếp ảnh không khó bằng điêu khắc. // nhiếp ảnh, chụp ảnh; không; khó; điêu khắc // Not as ... as: “không bằng”.
2 // Water puppetry originated in [the north of Vietnam|northern Vietnam|the North of Vietnam|Northern Vietnam]. // Múa rối nước bắt nguồn từ miền Bắc Việt Nam. // rối nước; bắt nguồn, có nguồn gốc, ra đời, xuất phát; bắc // Originate là động từ thường, đi với in hoặc from.
2 // He [composed|wrote] this song [in 1944|in 1970|when he was young]. // Ông ấy sáng tác bài hát này khi còn trẻ. // sáng tác, viết; bài hát, bài; khi, năm, lúc // Composer là nhạc sĩ, compose là sáng tác.
3 // The [artists|performers|puppeteers] control the puppets under the water. // Các nghệ nhân điều khiển con rối ở dưới nước. // nghệ nhân, nghệ sĩ; điều khiển; rối; dưới nước // Tiếng Việt không có -s nhưng “các” cho biết danh từ số nhiều.
3 // Her voice is as [sweet|clear] as [a singer's voice|a singer's|a bird's]. // Giọng cô ấy ngọt như giọng ca sĩ. // giọng; ngọt, trong; như, bằng; ca sĩ, chim // So sánh giọng với giọng, nên phải là a singer’s, không phải a singer.
3 // Many people went to the gallery to see [his|the] [paintings|pictures]. // Nhiều người đến phòng tranh để xem tranh của ông ấy. // nhiều người; phòng tranh, triển lãm; để; xem, ngắm; tranh // Người đi xem tranh nói go to the gallery, không nói go to gallery.
3 // I can play [two musical instruments|two instruments], but my brother cannot play any. // Tớ chơi được hai nhạc cụ nhưng anh tớ không chơi được nhạc cụ nào. // hai, 2; nhạc cụ; nhưng, còn; anh, em; không // Sau cannot dùng any để nói “không ... nào”.`,

    "e-food": `
1 // There is [some milk|a little milk] in the fridge. // Có một ít sữa trong tủ lạnh. // có; sữa; tủ lạnh // “Có” chỉ sự tồn tại dịch là there is, there are, không dùng have.
1 // We need three eggs. // Chúng ta cần ba quả trứng. // cần; ba, 3; trứng // “Quả” là từ chỉ loại, tiếng Anh không dịch.
1 // How much [salt do you need|salt do we need]? // Cậu cần bao nhiêu muối? // cần; bao nhiêu; muối // Muối không đếm được nên dùng How much.
1 // [I would like|I want] a [glass|cup] of green tea. // Tớ muốn một cốc trà xanh. // muốn, cho tớ, cho tôi, xin; cốc, ly, tách, chén; trà xanh, chè xanh // I’d like lịch sự hơn I want.
2 // There are not any onions in the soup. // Trong món canh không có hành tây. // không; hành; canh, súp // Phủ định dùng any. Hành tây đếm được nên đi với are.
2 // How many teaspoons of sugar do [you|we] need? // Cậu cần mấy thìa đường? // mấy, bao nhiêu; thìa, muỗng; đường // Đếm thìa chứ không đếm đường, nên hỏi How many teaspoons.
2 // My [mother|mum|mom] makes [the best spring rolls|the most delicious spring rolls]. // Mẹ tớ làm nem ngon nhất. // mẹ, má; làm, nấu, rán; nem, chả giò; ngon nhất // “Ngon nhất” là the best hoặc the most delicious.
2 // [Pho|Phở] is a famous [dish|food] in Vietnam. // Phở là một món ăn nổi tiếng ở Việt Nam. // phở; món; nổi tiếng; việt nam // Dish là món ăn, food là thức ăn nói chung.
3 // Mix the flour with [the eggs|eggs] and [some butter|butter|a little butter], then add salt. // Trộn bột mì với trứng và một ít bơ, sau đó thêm muối. // trộn; bột; trứng; bơ; sau đó, rồi; muối // Công thức nấu ăn bắt đầu bằng động từ nguyên mẫu.
3 // You can fry [the shrimps|the shrimp|the prawns|shrimps|shrimp] or cook them [with|in] a sweet and sour sauce. // Bạn có thể rán tôm hoặc nấu với nước xốt chua ngọt. // rán, chiên; tôm; hoặc, hay; chua ngọt // Tiếng Anh cần them để thay cho tôm, tiếng Việt bỏ được.
3 // This recipe is easy, but it takes [a lot of|much] time. // Công thức này dễ nhưng tốn nhiều thời gian. // công thức, cách nấu; dễ; nhưng; thời gian; nhiều, lâu // “Tốn thời gian” là take time, chủ ngữ tiếng Anh không bỏ được: it takes.
3 // I usually have noodles [with beef|and beef] for breakfast, but today I am having an omelette. // Tớ thường ăn mì bò vào bữa sáng nhưng hôm nay tớ ăn trứng tráng. // thường; mì, bún, phở; bò; sáng; hôm nay; trứng // Thói quen dùng have, việc của hôm nay đang làm dùng am having.`,

    "e-school": `
1 // Our school has a big library. // Trường tớ có một thư viện lớn. // trường; thư viện; lớn, to, rộng // Tính từ big đứng trước library.
1 // The meeting [starts|begins|is] at 9 [o'clock|a.m.|o'clock in the morning]. // Cuộc họp bắt đầu lúc 9 giờ. // họp; lúc, vào, bắt đầu; 9, chín // Giờ đi với at.
1 // We have English on Monday [morning|mornings]. // Chúng tớ có tiết tiếng Anh vào sáng thứ Hai. // tiếng anh; sáng; thứ hai // Có tên thứ thì dùng on, kể cả khi có thêm morning.
1 // The students are in the playground. // Các bạn học sinh đang ở sân trường. // học sinh, các bạn; ở, trong, ngoài; sân // “Ở đâu” chỉ cần be + in, không cần thêm động từ.
2 // The [computer room|computer lab|computer laboratory] is on the second floor. // Phòng máy tính ở tầng hai. // phòng máy, phòng tin; tầng // Tầng đi với on.
2 // [We will|We are going to] visit a well-known school next week. // Tuần sau chúng tớ sẽ đến thăm một ngôi trường nổi tiếng. // tuần sau, tuần tới; thăm; trường; nổi tiếng // Next week không có giới từ đi trước.
2 // You must pass [an|the] entrance exam to study [here|at this school|there]. // Bạn phải đỗ kì thi đầu vào để học ở đây. // phải; đỗ, đậu, qua, vượt qua; thi; đầu vào, tuyển sinh; để, mới // “Đỗ kì thi” là pass an exam, còn take an exam là đi thi.
2 // The laboratory has modern equipment. // Phòng thí nghiệm có thiết bị hiện đại. // thí nghiệm; thiết bị, dụng cụ; hiện đại // Equipment không đếm được, không thêm -s.
3 // My [classmates|friends] and I [share|usually share] books and help each other. // Tớ và các bạn cùng lớp chia sẻ sách và giúp đỡ nhau. // bạn; chia sẻ, dùng chung; sách; giúp; nhau // Tiếng Anh để I đứng sau: My classmates and I.
3 // The school was built in the 20th century and has [more than|over] 1,000 students. // Ngôi trường được xây vào thế kỉ 20 và có hơn 1.000 học sinh. // trường; xây; 20, hai mươi, xx; hơn, trên; học sinh // “Được xây” là was built: vật nhận hành động.
3 // [Students|The students] [take part in|join] many outdoor activities [in|during] the summer. // Học sinh tham gia nhiều hoạt động ngoài trời vào mùa hè. // học sinh; tham gia; nhiều; hoạt động; ngoài trời; hè // Mùa đi với in. Many + danh từ số nhiều: activities.
3 // We are preparing for the midterm test, so the library is [always full|always crowded]. // Chúng tớ đang chuẩn bị cho bài kiểm tra giữa kì nên thư viện lúc nào cũng đông. // chuẩn bị, ôn; kiểm tra, thi; giữa kì, giữa kỳ; nên, vì vậy; thư viện; đông, kín, đầy // Chuẩn bị cho cái gì: prepare for.`,

    "e-traffic": `
1 // You must wear a helmet. // Bạn phải đội mũ bảo hiểm. // phải; đội; mũ bảo hiểm, nón bảo hiểm // Sau must là động từ nguyên mẫu, không có to.
1 // How far is it from [here to|here to the] school? // Từ đây đến trường bao xa? // từ đây; trường; bao xa, xa // Hỏi khoảng cách dùng How far is it.
1 // [It is|It is about] two kilometres from my house to the zoo. // Từ nhà tớ đến sở thú là hai ki-lô-mét. // nhà; sở thú, vườn thú; hai, 2 // Nói khoảng cách phải có It is ở đầu câu.
1 // He should not ride so fast. // Bạn ấy không nên đạp xe nhanh như vậy. // không nên; đạp xe, đi xe, đi, phóng, chạy; nhanh // Should not + động từ nguyên mẫu.
2 // [We|Pedestrians|People] should cross the street at the zebra crossing. // Chúng ta nên sang đường ở vạch kẻ cho người đi bộ. // nên; sang đường, qua đường, băng qua; vạch, chỗ dành cho người đi bộ // Zebra crossing là vạch đi bộ qua đường, đừng dịch là “ngựa vằn”.
2 // There was a [traffic jam|bad traffic jam] on this road [yesterday|yesterday morning]. // Hôm qua có tắc đường trên con đường này. // hôm qua; tắc đường, kẹt xe, ùn tắc, tắc; đường // Traffic jam đếm được nên có a.
2 // Passengers must [wear|fasten] their seatbelts. // Hành khách phải thắt dây an toàn. // hành khách; phải; thắt, cài, đeo; dây an toàn // Passenger là người ngồi trên xe, pedestrian là người đi bộ.
2 // [My father|My dad] [goes to work by motorbike|goes to work by motorcycle|rides his motorbike to work|rides a motorbike to work]. // Bố tớ đi làm bằng xe máy. // bố, ba, cha; đi làm; xe máy // By + phương tiện, không có a hay the.
3 // You should not use your phone [when|while] you [are riding|ride] a bicycle. // Bạn không nên dùng điện thoại khi đang đi xe đạp. // không nên; điện thoại; khi, lúc, trong khi; xe đạp // Bicycle hoặc bike đều được, app chấp nhận cả hai.
3 // The road is bumpy, so please [drive|ride] slowly. // Con đường gập ghềnh nên hãy lái xe chậm thôi. // đường; gập ghềnh, xóc, ghồ ghề, mấp mô; nên, vì vậy; chậm // Bổ sung cho động từ drive dùng slowly.
3 // If you do not [obey|follow] traffic rules, you [will|may|might] get a fine. // Nếu không tuân thủ luật giao thông, bạn sẽ bị phạt tiền. // nếu; tuân thủ, tuân theo, chấp hành; luật giao thông, luật lệ giao thông, quy tắc giao thông; phạt // Tiếng Việt bỏ “bạn” ở vế if được, tiếng Anh phải có you.
3 // Look [both ways|left and right|right and left|both left and right] before you cross the road. // Hãy nhìn cả hai bên trước khi bạn sang đường. // nhìn; hai bên, hai phía, trái, hai chiều; trước khi; sang đường, qua đường, băng qua // Before đứng trước một mệnh đề có chủ ngữ và động từ.`,

    "e-films": `
1 // This film is [very funny|really funny]. // Bộ phim này rất buồn cười. // phim; buồn cười, hài, vui, hài hước // Film hoặc movie đều được.
1 // I do not like horror films. // Tớ không thích phim kinh dị. // không thích, ghét, chẳng thích; kinh dị // Nói chung cả loại phim thì dùng số nhiều, không có the.
1 // The acting is [excellent|great|very good]. // Diễn xuất rất xuất sắc. // diễn; xuất sắc, tuyệt, hay, tốt // Acting là diễn xuất, actor là diễn viên.
1 // What [kind|type|sort] of films do you like? // Cậu thích loại phim nào? // thích; loại, thể loại, kiểu; phim // Kind of films: loại phim; What đứng đầu câu.
2 // Although it rained, we went to the cinema. // Mặc dù trời mưa, chúng tớ vẫn đi xem phim. // mặc dù, dù, tuy; mưa; xem phim, rạp // Có although thì không dùng but nữa.
2 // The film is confusing; however, the ending is [good|interesting]. // Bộ phim khó hiểu; tuy nhiên, đoạn kết hay. // phim; khó hiểu, rối; tuy nhiên, nhưng; kết; hay, thú vị // However nối hai câu, sau nó có dấu phẩy.
2 // [The story|The plot] is gripping from beginning to end. // Câu chuyện hấp dẫn từ đầu đến cuối. // chuyện, cốt truyện; hấp dẫn, lôi cuốn, cuốn hút; đầu; cuối // Gripping là hấp dẫn đến mức không rời mắt được.
2 // She cried because the film was [very moving|so moving|really moving]. // Bạn ấy khóc vì bộ phim rất cảm động. // khóc; vì, bởi; phim; cảm động, xúc động // Moving là cảm động, đừng dịch là “đang di chuyển”.
3 // Although the film is [old|very old], many people [still watch|still like|still enjoy] it. // Mặc dù bộ phim đã cũ, nhiều người vẫn xem nó. // mặc dù, dù, tuy; cũ, lâu; nhiều người; vẫn // Still (vẫn) đứng trước động từ thường.
3 // This documentary tells us about [the life of penguins|penguins' lives|penguins' life]. // Phim tài liệu này kể cho chúng ta về cuộc sống của chim cánh cụt. // tài liệu; kể, nói; cuộc sống, đời sống, cuộc đời; cánh cụt // Tell + ai + about + điều gì.
3 // The review says [that|] it is a must-see, but I found it [dull|boring]. // Bài phê bình nói đây là phim phải xem, nhưng tớ thấy nó chán. // bài phê bình, bài đánh giá, bài nhận xét, bài bình luận; phải xem, nên xem; nhưng; chán, nhàm, tẻ // Find + it + tính từ: “thấy nó thế nào”.
3 // Children should not see this film because it is too violent. // Trẻ em không nên xem phim này vì nó quá bạo lực. // trẻ, con nít; không nên; phim; vì, bởi; quá; bạo lực // Too + tính từ mang nghĩa “quá mức”, không giống very.`,

    "e-festivals": `
1 // Did you [see|watch] the parade? // Cậu có xem cuộc diễu hành không? // xem, thấy; diễu hành, diễu hành // Có Did thì see không đổi thành saw.
1 // Children carry lanterns [at|during] [the|] Mid-Autumn Festival. // Trẻ em rước đèn vào Tết Trung thu. // trẻ, thiếu nhi; rước, cầm, mang, xách; đèn; trung thu // Festival đi với at hoặc during.
1 // Is Easter in [spring|the spring]? // Lễ Phục sinh có vào mùa xuân không? // phục sinh; mùa xuân // Hỏi với be: đưa Is lên đầu, không dùng Does.
1 // We [decorate|decorated] our house [with flowers|with some flowers]. // Chúng tớ trang trí nhà bằng hoa. // trang trí, trang hoàng; nhà; hoa // Decorate ... with: trang trí bằng thứ gì.
2 // Do people wear costumes at the festival? // Mọi người có mặc trang phục hóa trang ở lễ hội không? // mặc; trang phục, đồ hóa trang, hóa trang; lễ hội // People là số nhiều nên dùng Do.
2 // We watched a fireworks display [last night|on New Year's Eve]. // Tối qua chúng tớ xem một màn bắn pháo hoa. // tối qua, đêm qua, giao thừa; xem; pháo hoa // Fireworks luôn có -s.
2 // Families have a big [feast|meal|dinner] [on|at] Thanksgiving. // Các gia đình có một bữa tiệc lớn vào Lễ Tạ ơn. // gia đình; tiệc, bữa ăn, bữa; lớn, thịnh soạn, to; tạ ơn // Family đổi thành families: y thành ies.
2 // [I was disappointed|We were disappointed] because the festival was [cancelled|canceled]. // Tớ thất vọng vì lễ hội bị hủy. // thất vọng, buồn; vì, bởi; lễ hội; hủy // Người cảm thấy thì dùng -ed: disappointed. Sự việc gây ra thì dùng -ing.
3 // [Peach blossoms|Peach flowers] are a symbol of [Tet|Tết] in northern Vietnam. // Hoa đào là biểu tượng của Tết ở miền Bắc Việt Nam. // đào; biểu tượng, tượng trưng; tết; bắc // A symbol of: biểu tượng của.
3 // Will you take part in the folk dance [with|together with] us? // Cậu sẽ tham gia điệu múa dân gian cùng chúng tớ chứ? // tham gia; múa, nhảy; dân gian, dân tộc; cùng, với // Câu hỏi tương lai: Will + chủ ngữ + động từ nguyên mẫu.
3 // Dutch people [grow|plant] [a lot of|many|lots of] tulips and have a flower festival every spring. // Người Hà Lan trồng rất nhiều hoa tulip và có lễ hội hoa vào mỗi mùa xuân. // hà lan; trồng; nhiều; tulip, uất kim hương; lễ hội; xuân // Dutch là người, tiếng Hà Lan; nước Hà Lan là the Netherlands.
3 // People [believe that|think that|believe|think] this food will bring them [prosperity|good luck|luck]. // Mọi người tin rằng món ăn này sẽ mang lại cho họ sự thịnh vượng. // tin, nghĩ, cho rằng; món, thức ăn; mang, đem; thịnh vượng, giàu có, phát đạt, may mắn // Bring + ai + cái gì: mang đến cho ai thứ gì.`,

    "e-energy": `
1 // She is [turning off|switching off] the [lights|light]. // Bạn ấy đang tắt đèn. // đang; tắt; đèn // “Đang” là dấu hiệu của thì hiện tại tiếp diễn: be + V-ing.
1 // We should save [electricity|energy|power]. // Chúng ta nên tiết kiệm điện. // nên; tiết kiệm; điện, năng lượng // Save có nghĩa tiết kiệm, cũng có nghĩa cứu; nhìn từ đi sau để chọn.
1 // Solar energy is renewable. // Năng lượng mặt trời là năng lượng tái tạo. // năng lượng; mặt trời; tái tạo // Renewable là tính từ, tiếng Việt phải nhắc lại “năng lượng” cho đủ câu.
1 // Coal is not [cheap|clean]. // Than đá không rẻ. // than; không; rẻ, sạch // Than không đếm được nên không có a.
2 // They are [putting|installing] solar panels on the roof. // Họ đang lắp tấm pin mặt trời trên mái nhà. // đang; lắp, gắn, đặt; tấm, pin; mái // Put gấp đôi chữ t khi thêm -ing: putting.
2 // What are you doing [at the moment|now|right now]? // Bây giờ cậu đang làm gì? // đang; làm gì, làm // Từ hỏi What đứng đầu, rồi đến are you doing.
2 // This [light bulb|bulb|lamp] uses less electricity than the old one. // Bóng đèn này dùng ít điện hơn bóng cũ. // bóng, đèn; ít; điện; hơn; cũ // Điện không đếm được nên dùng less, không dùng fewer.
2 // Natural gas will run out [one day|someday|some day|in the future|soon]. // Một ngày nào đó khí tự nhiên sẽ cạn kiệt. // khí; sẽ; cạn, hết // Run out là cạn, hết, đừng dịch là “chạy ra ngoài”.
3 // Many countries are replacing coal with [wind and solar energy|solar and wind energy|wind and solar power|solar and wind power]. // Nhiều nước đang thay than đá bằng năng lượng gió và mặt trời. // nhiều; nước, quốc gia; thay; than; gió; mặt trời // Replace A with B: thay A bằng B.
3 // Remember to turn off the tap when you [are brushing|brush|are cleaning|clean] your teeth. // Nhớ khóa vòi nước khi bạn đánh răng. // nhớ; khóa, tắt, vặn; vòi; khi, lúc; đánh răng // Remember to do: nhớ phải làm. Your teeth có your, tiếng Việt không cần.
3 // Hydro energy is available, but it is limited [in some places|in some countries]. // Năng lượng nước có sẵn nhưng bị hạn chế ở một số nơi. // nước, thủy điện; có sẵn, sẵn có; nhưng, tuy; hạn chế, giới hạn, có hạn; một số, vài // Hydro liên quan đến nước, hydro energy là thủy năng.
3 // [Overheating|Heating your house too much] in winter wastes energy, so wear [warm clothes|warmer clothes]. // Sưởi quá nóng vào mùa đông gây lãng phí năng lượng, vì vậy hãy mặc quần áo ấm. // nóng, sưởi; đông; lãng phí, tốn; năng lượng, điện; nên, vì vậy, vì thế; ấm // Over- đứng đầu từ nghĩa là “quá mức”: overheat, overcool.`,

    "e-travel": `
1 // [People will|We will] travel by [hyperloop|the hyperloop]. // Mọi người sẽ đi lại bằng tàu siêu tốc hyperloop. // sẽ; đi lại, di chuyển, đi; hyperloop, siêu tốc // “Sẽ” là will, động từ đi sau giữ nguyên.
1 // Will cars fly in the future? // Trong tương lai ô tô có bay không? // tương lai; ô tô, xe; bay // Câu hỏi: Will đứng đầu.
1 // This car is mine. // Chiếc xe này là của tớ. // xe, ô tô; này; của tớ, của tôi, của mình, của em // Mine đã có nghĩa “cái của tớ”, không thêm danh từ sau.
1 // The bus will not [use|need] petrol. // Xe buýt sẽ không dùng xăng. // buýt; sẽ không; xăng; dùng, cần // Will not viết tắt là won’t.
2 // There will be fewer traffic jams [in 2050|by 2050|in the future]. // Sẽ có ít vụ tắc đường hơn vào năm 2050. // sẽ; ít; tắc đường, kẹt xe, ùn tắc; 2050, tương lai // “Sẽ có” là there will be, không phải will have.
2 // [Driverless cars|Self-driving cars] will be [very convenient|really convenient]. // Ô tô không người lái sẽ rất tiện lợi. // ô tô, xe; không người lái, tự lái; tiện // Đuôi -less nghĩa là “không có”: driverless.
2 // [This ship|The ship] runs on [solar energy|solar power]. // Con tàu này chạy bằng năng lượng mặt trời. // tàu, thuyền; chạy; mặt trời // Run on: chạy bằng (nhiên liệu nào).
2 // My bike is old, but yours is new. // Xe đạp của tớ cũ nhưng xe của cậu mới. // xe; cũ; nhưng, còn; mới // Yours thay cho your bike để khỏi lặp lại.
3 // I think [that|] solar-powered ships will be [more popular than|as popular as] normal ships. // Tớ nghĩ tàu chạy bằng năng lượng mặt trời sẽ phổ biến hơn tàu thường. // nghĩ; tàu, thuyền; mặt trời; phổ biến; hơn, bằng, như // Đọc cụm danh từ tiếng Anh từ cuối lên: ships (tàu) + solar-powered.
3 // Students will not have to [go|walk] to school because they will learn [online|at home]. // Học sinh sẽ không phải đến trường vì các em sẽ học trực tuyến. // học sinh; không phải, không cần; đến trường, đi học; vì, bởi; học trực tuyến, trực tuyến, ở nhà, online, qua mạng // Must không đi sau will, phải đổi thành have to.
3 // Eco-friendly [vehicles|cars] will help [to|] reduce pollution. // Các phương tiện thân thiện với môi trường sẽ giúp giảm ô nhiễm. // phương tiện, xe; thân thiện; môi trường; giúp; giảm; ô nhiễm // Eco-friendly dịch cả cụm: thân thiện với môi trường.
3 // We will only need to sit in the car, and the autopilot will [drive|do the driving] for us. // Chúng ta sẽ chỉ cần ngồi trong xe, và chế độ lái tự động sẽ lái giúp chúng ta. // chỉ; ngồi; xe; tự động; lái // Only đứng trước động từ chính, sau will.`,

    "e-countries": `
1 // London is the capital of [England|the UK]. // Luân Đôn là thủ đô của nước Anh. // luân đôn, london; thủ đô; anh // Chỉ có một thủ đô nên dùng the.
1 // Australia is an island country. // Úc là một quốc đảo. // úc, australia, ô-xtrây-li-a; quốc đảo, đảo quốc, đất nước nằm trên đảo, nước nằm trên đảo // Island bắt đầu bằng âm nguyên âm nên dùng an.
1 // The landscape [here is|is] amazing. // Phong cảnh ở đây thật tuyệt vời. // phong cảnh, cảnh; tuyệt, đẹp // Landscape là phong cảnh, đi với is.
1 // She is a tour guide. // Cô ấy là hướng dẫn viên du lịch. // hướng dẫn // Nói nghề nghiệp phải có a hoặc an.
2 // Have you [ever visited|visited] [a castle|an old castle]? // Cậu đã từng thăm một lâu đài chưa? // thăm, đến; lâu đài // Hỏi về trải nghiệm: Have you ever + phân từ hai.
2 // Penguins live on the south coast of New Zealand. // Chim cánh cụt sống ở bờ biển phía nam của New Zealand. // cánh cụt; sống; bờ biển, ven biển; nam // Tên nước New Zealand không có the, nhưng the UK, the USA thì có.
2 // [Scottish men|Men in Scotland] wear kilts [on special days|on special occasions]. // Đàn ông Scotland mặc váy kẻ kilt vào những dịp đặc biệt. // đàn ông, nam giới; mặc; kilt, váy; đặc biệt // Kilt là trang phục riêng của Scotland, nên giữ tên gốc khi dịch.
2 // The sunset over the harbour is [beautiful|very beautiful]. // Hoàng hôn trên bến cảng rất đẹp. // hoàng hôn, mặt trời lặn; cảng; đẹp // Sunset là hoàng hôn, sunrise là bình minh.
3 // Canada is famous for its [long coastline|long coastlines] and maple trees. // Canada nổi tiếng với đường bờ biển dài và cây phong. // canada, ca-na-đa; nổi tiếng; bờ biển; dài; phong // Famous for: nổi tiếng vì, với. Its nghĩa là “của nó”, tiếng Việt thường bỏ.
3 // The Maori are [the native people|native people] of New Zealand and have [a unique culture|an interesting culture|a special culture]. // Người Maori là người bản địa của New Zealand và có một nền văn hóa độc đáo. // maori; bản địa, bản xứ, thổ dân; văn hóa; độc đáo, đặc biệt, thú vị // A unique vì unique đọc bắt đầu bằng âm /j/.
3 // Millions of tourists visit the [ancient castles|old castles|historic castles] in the UK every year. // Mỗi năm hàng triệu du khách thăm các lâu đài cổ ở Vương quốc Anh. // năm; triệu; du khách, khách du lịch; thăm, đến; lâu đài; cổ // Millions of (hàng triệu) có -s, còn two million thì không.
3 // The Statue of Liberty is one of the most famous [attractions|tourist attractions] in the USA. // Tượng Nữ thần Tự do là một trong những điểm tham quan nổi tiếng nhất ở nước Mỹ. // nữ thần tự do; một trong; nổi tiếng nhất; mỹ, mĩ, hoa kỳ, hoa kì // One of the + so sánh nhất + danh từ SỐ NHIỀU.`
  };

  // Đoạn văn ngắn: [tựa tiếng Anh, tựa tiếng Việt, [[câu Anh, câu Việt], ...]]
  const passages = {
    "e-hobbies": ["My little garden", "Khu vườn nhỏ của tớ", [["I have a small garden behind my house.", "Tớ có một khu vườn nhỏ sau nhà."], ["I grow roses and some vegetables there.", "Ở đó tớ trồng hoa hồng và một ít rau."], ["Every afternoon, I water the plants and look for insects.", "Chiều nào tớ cũng tưới cây và tìm côn trùng."], ["Gardening is not easy, but it makes me patient.", "Làm vườn không dễ nhưng nó giúp tớ kiên nhẫn."], ["When my flowers open, I feel very happy.", "Khi hoa nở, tớ thấy rất vui."]]],
    "e-health": ["Healthy habits", "Thói quen tốt cho sức khỏe", [["My family tries to live a healthy life.", "Gia đình tớ cố gắng sống lành mạnh."], ["We eat a lot of vegetables and little meat.", "Chúng tớ ăn nhiều rau và ít thịt."], ["My parents go cycling, and I play badminton after school.", "Bố mẹ tớ đạp xe, còn tớ chơi cầu lông sau giờ học."], ["We go to bed before ten o’clock.", "Cả nhà đi ngủ trước mười giờ."], ["That is why we do not often get ill.", "Vì thế chúng tớ ít khi bị ốm."]]],
    "e-community": ["A day at the nursing home", "Một ngày ở viện dưỡng lão", [["Last Saturday, our class visited a nursing home.", "Thứ Bảy tuần trước, lớp tớ đến thăm một viện dưỡng lão."], ["We cleaned the rooms and sang some songs.", "Chúng tớ dọn phòng và hát vài bài."], ["An old lady told us stories about her childhood.", "Một bà cụ kể cho chúng tớ nghe chuyện hồi nhỏ của bà."], ["She smiled and held my hand when we said goodbye.", "Bà mỉm cười và nắm tay tớ khi chúng tớ chào tạm biệt."], ["I want to go back there soon.", "Tớ muốn sớm quay lại đó."]]],
    "e-music": ["Water puppetry", "Múa rối nước", [["Water puppetry is a traditional art of Vietnam.", "Múa rối nước là một nghệ thuật truyền thống của Việt Nam."], ["The stage is a pool of water.", "Sân khấu là một hồ nước."], ["The artists stand behind a screen and control the puppets.", "Các nghệ nhân đứng sau tấm mành và điều khiển con rối."], ["The shows tell stories about life in the countryside.", "Các buổi diễn kể chuyện cuộc sống ở làng quê."], ["Many foreign visitors love it.", "Nhiều du khách nước ngoài rất thích loại hình này."]]],
    "e-food": ["Sunday pancakes", "Bánh xèo ngày Chủ nhật", [["On Sundays, my grandmother makes pancakes for us.", "Chủ nhật nào bà cũng làm bánh xèo cho chúng tớ."], ["She mixes rice flour with water and a little salt.", "Bà trộn bột gạo với nước và một chút muối."], ["Then she adds shrimp, pork and onions.", "Sau đó bà cho thêm tôm, thịt lợn và hành."], ["I wash the vegetables and make the sauce.", "Tớ rửa rau và pha nước chấm."], ["Everyone eats them hot, and there is never any left.", "Mọi người ăn khi bánh còn nóng, và chẳng bao giờ còn thừa."]]],
    "e-school": ["My school", "Trường tớ", [["My school is not very big, but I love it.", "Trường tớ không lớn lắm nhưng tớ rất yêu trường."], ["There are twenty classrooms, a library and a playground.", "Trường có hai mươi phòng học, một thư viện và một sân chơi."], ["Our lessons start at seven o’clock in the morning.", "Giờ học của chúng tớ bắt đầu lúc bảy giờ sáng."], ["On Friday afternoon, I go to the English club.", "Chiều thứ Sáu, tớ đi sinh hoạt câu lạc bộ tiếng Anh."], ["My teachers are kind, and they always help us.", "Thầy cô của tớ rất tốt bụng và luôn giúp đỡ chúng tớ."]]],
    "e-traffic": ["The way to school", "Đường đến trường", [["I live two kilometres from my school.", "Nhà tớ cách trường hai ki-lô-mét."], ["Every morning, I cycle there with my friend Nam.", "Mỗi sáng, tớ đạp xe đến đó cùng bạn Nam."], ["The road is usually crowded, so we ride carefully.", "Đường thường đông nên chúng tớ đi cẩn thận."], ["We always stop when the light turns red.", "Chúng tớ luôn dừng lại khi đèn chuyển đỏ."], ["We never ride side by side.", "Chúng tớ không bao giờ đi dàn hàng hai."]]],
    "e-films": ["A film I like", "Một bộ phim tớ thích", [["Last night, I watched a cartoon about a robot.", "Tối qua, tớ xem một bộ phim hoạt hình về một chú rô-bốt."], ["The robot lives alone and has no friends.", "Chú rô-bốt sống một mình và không có bạn."], ["One day, it meets a small dog, and they become best friends.", "Một ngày nọ, chú gặp một chú chó nhỏ và cả hai trở thành bạn thân."], ["Although the story is simple, it is very moving.", "Mặc dù câu chuyện đơn giản, nó rất cảm động."], ["I think everyone should see it.", "Tớ nghĩ ai cũng nên xem phim này."]]],
    "e-festivals": ["Mid-Autumn night", "Đêm Trung thu", [["Mid-Autumn Festival is my favourite festival.", "Tết Trung thu là lễ hội tớ thích nhất."], ["In the afternoon, my mother buys mooncakes and fruit.", "Buổi chiều, mẹ tớ mua bánh trung thu và hoa quả."], ["My brother and I make a star lantern.", "Tớ và em trai làm một chiếc đèn ông sao."], ["When the moon rises, all the children walk around the village.", "Khi trăng lên, tất cả trẻ em đi quanh làng."], ["We sing, watch the lion dance and eat cakes together.", "Chúng tớ hát, xem múa lân và cùng nhau ăn bánh."]]],
    "e-energy": ["Saving energy at home", "Tiết kiệm năng lượng ở nhà", [["My family is trying to use less electricity.", "Gia đình tớ đang cố gắng dùng ít điện hơn."], ["We turn off the lights when we leave a room.", "Chúng tớ tắt đèn khi ra khỏi phòng."], ["My father is putting solar panels on our roof this week.", "Tuần này bố tớ đang lắp tấm pin mặt trời trên mái nhà."], ["They will heat water for the whole family.", "Chúng sẽ đun nóng nước cho cả nhà."], ["If everyone saves a little, the Earth will be greener.", "Nếu mỗi người tiết kiệm một chút, Trái Đất sẽ xanh hơn."]]],
    "e-travel": ["A trip in 2060", "Một chuyến đi năm 2060", [["In 2060, I will travel to work in a flying car.", "Năm 2060, tớ sẽ đi làm bằng ô tô bay."], ["It will have an autopilot, so I will read a book on the way.", "Xe sẽ có chế độ lái tự động nên tớ sẽ đọc sách trên đường đi."], ["It will not use petrol; it will run on solar energy.", "Nó sẽ không dùng xăng; nó sẽ chạy bằng năng lượng mặt trời."], ["The air will be cleaner, and the streets will be quieter.", "Không khí sẽ sạch hơn và đường phố sẽ yên tĩnh hơn."], ["Do you want to go with me?", "Cậu có muốn đi cùng tớ không?"]]],
    "e-countries": ["A postcard from New Zealand", "Tấm bưu thiếp từ New Zealand", [["Hello from New Zealand!", "Xin chào từ New Zealand!"], ["It is a beautiful island country with green hills and white mountains.", "Đây là một quốc đảo xinh đẹp với đồi xanh và núi trắng."], ["Yesterday, we visited a Maori village and watched a traditional dance.", "Hôm qua, chúng tớ thăm một làng Maori và xem một điệu nhảy truyền thống."], ["Tomorrow, we will take a boat to see the penguins.", "Ngày mai, chúng tớ sẽ đi thuyền để ngắm chim cánh cụt."], ["I wish you were here!", "Ước gì cậu ở đây!"]]]
  };

  const all = text => {
    const found = text.match(/\[([^\]]*)\]/);
    return found ? found[1].split("|").flatMap(part => all(text.replace(found[0], part))) : [text.replace(/\s+/g, " ").replace(/ ([.,?!;])/g, "$1").trim()];
  };
  const byUnit = {};
  Object.entries(sentences).forEach(([unit, text]) => {
    byUnit[unit] = text.trim().split("\n").map((line, i) => {
      const [level, en, vi, ideas, tip] = line.split(" // ");
      return { id: `${unit}-${i + 1}`, unit, level: Number(level), get accept() { return all(en); }, en: all(en)[0], vi, ideas: ideas.split("; ").map(item => item.split(", ")), tip };
    });
  });
  T.dich = {
    byUnit, passages,
    steps: [["Đọc hết câu", "Tìm ai làm gì, ở đâu, khi nào. Chưa dịch vội."], ["Cắt thành cụm", "Dịch theo cụm từ, đừng dịch từng chữ."], ["Sắp lại trật tự", "Tính từ tiếng Anh đứng trước danh từ. Thời gian thường ở cuối câu."], ["Xem động từ", "Đã, đang, sẽ, mỗi ngày: đổi động từ cho đúng thì."], ["Đọc lại", "Câu tiếng Việt nghe có tự nhiên không? Câu tiếng Anh đã đủ chủ ngữ và động từ chưa?"]],
    traps: [
      ["Con mèo đen", "a black cat", "Tính từ đứng trước danh từ."],
      ["Trong phòng có hai cái ghế.", "There are two chairs in the room.", "“Có” chỉ sự tồn tại là there is, there are."],
      ["Trời đang mưa.", "It is raining.", "Nói về thời tiết phải có chủ ngữ It."],
      ["Tuy mệt nhưng tớ vẫn học.", "Although I am tired, I still study.", "Có although thì bỏ but."],
      ["Tớ rất thích bóng đá.", "I like football very much.", "Không nói I very like."],
      ["Cô ấy đẹp.", "She is beautiful.", "Trước tính từ phải có am, is, are."],
      ["Tớ bị cảm.", "I have a cold.", "“Bị” một bệnh thường là have."],
      ["Mẹ tớ là giáo viên.", "My mother is a teacher.", "Nói nghề nghiệp phải có a, an."]
    ]
  };
})();
