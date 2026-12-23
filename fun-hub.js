(() => {
  window.GRADE7 = window.GRADE7 || {};
  window.GRADE7.funHub = {
    stories: [
      {
        id: "st-gauss",
        subject: "math",
        tag: "Toán học · Giai thoại thiên tài",
        title: "Cậu bé Gauss cộng từ 1 đến 100 trong nháy mắt",
        summary: "Giai thoại kể rằng thầy giáo giao bài cộng 1 + 2 + 3 + ... + 100 để cả lớp làm thật lâu, nhưng cậu bé Carl Friedrich Gauss gần như ngay lập tức nộp kết quả: 5 050!",
        detail: "Thay vì cộng từng số một, Gauss phát hiện ra nếu ghép cặp đầu – cuối: (1 + 100) = 101, (2 + 99) = 101, (3 + 98) = 101... Có đúng 50 cặp như vậy nên tổng bằng 50 × 101 = 5 050! Thay vì 99 phép cộng, cậu chỉ cần một phép nhân.",
        lessonUnit: "m-rational",
        lessonLabel: "Gắn với bài: Số hữu tỉ & tính hợp lí"
      },
      {
        id: "st-chess",
        subject: "math",
        tag: "Toán học · Lũy thừa kinh ngạc",
        title: "Bàn cờ vua 64 ô và phần thưởng cả vương quốc không trả nổi",
        summary: "Truyền thuyết kể rằng người phát minh cờ vua chỉ xin nhà vua thưởng 1 hạt thóc ở ô đầu tiên, rồi mỗi ô sau gấp đôi ô trước. Nhà vua cười khẩy vì tưởng quá ít — nhưng rồi choáng váng!",
        detail: "Tổng số hạt thóc trên 64 ô là 1 + 2 + 2² + ... + 2⁶³ = 2⁶⁴ − 1 ≈ 18,4 tỷ tỷ hạt thóc — lớn hơn tổng sản lượng lúa gạo của cả thế giới cộng lại trong hàng trăm năm! Riêng ô cuối cùng đã có 2⁶³ hạt, nhiều hơn tổng của cả 63 ô trước cộng lại 1 hạt.",
        lessonUnit: "m-rational",
        lessonLabel: "Gắn với bài: Lũy thừa của số hữu tỉ"
      },
      {
        id: "st-mendeleev",
        subject: "science",
        tag: "Hóa học · Lịch sử",
        title: "Giấc mơ vẽ nên Bảng tuần hoàn của Mendeleev",
        summary: "Nhà hóa học người Nga Dmitri Mendeleev từng loay hoay nhiều ngày xếp 63 nguyên tố lên các tấm thẻ bài, rồi bất ngờ thấy toàn bộ bố cục hiện ra trong giấc mơ.",
        detail: "Tỉnh dậy, ông chép ngay ra giấy và thậm chí mạnh dạn để trống các ô cho những nguyên tố chưa được tìm thấy — rồi dự đoán chính xác tính chất của chúng trước khi chúng lần lượt được phát hiện trong những năm sau đó! (Chuyện giấc mơ là giai thoại được kể lại.)",
        lessonUnit: "s-atoms",
        lessonLabel: "Gắn với bài: Nguyên tử & bảng tuần hoàn"
      },
      {
        id: "st-pizza",
        subject: "math",
        tag: "Toán học · Vui nhộn",
        title: "Công thức bí mật ẩn ngay trong chữ PIZZA",
        summary: "Một chiếc bánh hình trụ có bán kính z và chiều cao a sẽ có thể tích bằng bao nhiêu? Chính là Pi · z · z · a!",
        detail: "Thể tích hình trụ bằng diện tích đáy (π × r²) nhân chiều cao (h). Đặt r = z và h = a, công thức viết ra thành Pi · z · z · a — đọc lên y hệt chữ PIZZA! Một cách nhớ vui vừa nhắc số vô tỉ π ≈ 3,14 vừa gợi nhớ hình khối.",
        lessonUnit: "m-solid",
        lessonLabel: "Gắn với bài: Hình khối & Số thực"
      },
      {
        id: "st-kaprekar",
        subject: "math",
        tag: "Toán học · Số học kì diệu",
        title: "Hằng số hố đen 6174 của Kaprekar",
        summary: "Chọn bất kì số có 4 chữ số nào (không giống hệt nhau cả 4 chữ số), ghép các chữ số thành số lớn nhất và số nhỏ nhất rồi trừ, lặp lại — tối đa 7 bước luôn rơi vào 6174!",
        detail: "Ví dụ chọn 2026: 6220 − 0226 = 5994 → 9954 − 4599 = 5355 → ... → 6174. Từ đó 7641 − 1467 = 6174 mãi mãi! Bạn có thể thử ngay ở trò chơi nhỏ trong tab Trò chơi tương tác.",
        lessonUnit: "m-real",
        lessonLabel: "Gắn với bài: Số thực & quy luật"
      },
      {
        id: "st-cow",
        subject: "math",
        tag: "Toán học · Cười ra nước mắt",
        title: "Anh dân Toán đếm đàn bò trong 3 giây",
        summary: "Thấy đàn bò hàng nghìn con trên đồng cỏ, anh bạn dân Toán phán ngay: 'Đúng 2 428 con!' — làm sao anh đếm nhanh vậy?",
        detail: "Hỏi bí quyết, anh dân Toán tỉnh bơ đáp: 'Dễ ợt, tớ đếm hết số chân rồi chia 4 là xong!'. Buồn cười ở chỗ công thức thì đúng, vì số chân tỉ lệ thuận với số bò theo hệ số 4, nhưng đếm 9 712 cái chân còn lâu hơn đếm 2 428 con bò. Đúng công thức chưa đủ, còn phải chọn cách làm ngắn.",
        lessonUnit: "m-ratio",
        lessonLabel: "Gắn với bài: Tỉ lệ thức & đại lượng tỉ lệ"
      },
      {
        id: "st-birthday",
        subject: "math",
        tag: "Toán học · Xác suất bất ngờ",
        title: "Nghịch lí sinh nhật: Chỉ cần 23 bạn cùng lớp!",
        summary: "Một năm có 365 ngày, vậy cần bao nhiêu người trong phòng để khả năng có ít nhất 2 người trùng ngày sinh vượt quá 50%?",
        detail: "Trực giác thường đoán tầm 180 người, nhưng xác suất chứng minh chỉ cần 23 người là tỉ lệ trùng sinh nhật đã hơn 50%, và với lớp học 40 học sinh thì khả năng có cặp trùng sinh nhật lên tới gần 89%!",
        lessonUnit: "m-probability",
        lessonLabel: "Gắn với bài: Biến cố & xác suất"
      },
      {
        id: "st-bee",
        subject: "science",
        tag: "Vật lí · Sinh học",
        title: "Vì sao tiếng muỗi nghe cao hơn tiếng ong?",
        summary: "Ong và muỗi không hề kêu bằng miệng khi bay. Tiếng vo ve là do cánh chúng dao động, và mỗi loài có một nốt riêng.",
        detail: "Ong mật đập cánh khoảng 230 lần mỗi giây, tức tần số khoảng 230 Hz. Muỗi cái đập cánh nhanh hơn, thường khoảng 400 đến 500 lần mỗi giây. Tần số lớn hơn thì âm cao hơn, nên tiếng muỗi nghe the thé, còn tiếng ong trầm hơn.",
        lessonUnit: "s-sound",
        lessonLabel: "Gắn với bài: Sóng âm & tiếng ồn"
      },
      {
        id: "st-einstein",
        subject: "science",
        tag: "Vật lí · Khám phá",
        title: "Cậu bé Einstein muốn đuổi theo tia sáng",
        summary: "Năm 16 tuổi, Albert Einstein tự hỏi: nếu mình chạy nhanh bằng ánh sáng, đuổi theo một tia sáng thì sẽ nhìn thấy gì?",
        detail: "Ông kể lại rằng câu hỏi ấy theo ông nhiều năm và góp phần dẫn tới thuyết tương đối năm 1905, khi ông 26 tuổi. Theo thuyết này, không vật nào có khối lượng đuổi kịp được ánh sáng. Ánh sáng đi khoảng 300 000 km mỗi giây, nhanh hơn âm thanh trong không khí gần 900 000 lần.",
        lessonUnit: "s-light",
        lessonLabel: "Gắn với bài: Ánh sáng & phản xạ"
      },
      {
        id: "st-sunlight",
        subject: "science",
        tag: "Vật lí · Vũ trụ",
        title: "Mỗi khi ngắm Mặt Trời, em đang nhìn thấy quá khứ 8 phút trước!",
        summary: "Ánh sáng đi cực nhanh, nhưng Mặt Trời cách Trái Đất tới ~150 triệu km nên tia nắng vẫn cần thời gian để bay tới mắt em.",
        detail: "Lấy quãng đường chia tốc độ: 150 000 000 km / 300 000 km/s = 500 giây ≈ 8 phút 20 giây. Nghĩa là nếu Mặt Trời đột ngột tắt đi, phải hơn 8 phút sau Trái Đất mới tối sầm lại!",
        lessonUnit: "s-speed",
        lessonLabel: "Gắn với bài: Tốc độ & chuyển động"
      },
      {
        id: "st-octopus",
        subject: "science",
        tag: "Sinh học · Kì thú",
        title: "Loài bạch tuộc có tới 3 trái tim và máu màu xanh dương",
        summary: "Con người chỉ có 1 trái tim, nhưng bạch tuộc cần hẳn 3 trái tim để đưa máu đi khắp thân mình và tám xúc tu.",
        detail: "Hai trái tim bơm máu qua hai mang để trao đổi khí, còn trái tim thứ ba bơm máu đi khắp cơ thể. Điều thú vị nữa là máu bạch tuộc chứa đồng (Cu) thay vì sắt (Fe) như người nên có màu xanh dương!",
        lessonUnit: "s-water",
        lessonLabel: "Gắn với bài: Trao đổi chất ở sinh vật"
      },
      {
        id: "st-mercury",
        subject: "science",
        tag: "Hóa học · Kì thú",
        title: "Thủy ngân (Hg) — kim loại 'nổi loạn' chảy thành giọt ở nhiệt độ phòng",
        summary: "Nhắc đến kim loại ai cũng nghĩ tới sắt, đồng cứng rắn — riêng thủy ngân lại long lanh ở thể lỏng ngay ở nhiệt độ bình thường.",
        detail: "Nhờ tính chất giãn nở đều theo nhiệt độ, thủy ngân từng được dùng trong nhiệt kế thủy tinh. Tuy nhiên hơi thủy ngân rất độc nên nếu làm vỡ nhiệt kế, tuyệt đối không chạm tay trần mà phải báo người lớn xử lí an toàn.",
        lessonUnit: "s-atoms",
        lessonLabel: "Gắn với bài: Nguyên tử & bảng tuần hoàn"
      },
      {
        id: "st-compass",
        subject: "science",
        tag: "Vật lí · Lịch sử",
        title: "Trái Đất thực chất là một thanh nam châm khổng lồ bị 'đặt ngược'",
        summary: "Tại sao cực Bắc (N) của kim la bàn luôn chỉ về hướng Bắc địa lí trong khi hai cực cùng tên phải đẩy nhau?",
        detail: "Vì khác tên mới hút nhau! Nếu coi Trái Đất là một thanh nam châm thì đầu nằm gần Bắc địa lí phải có tính chất của cực Nam (S), nên nó mới hút cực Bắc (N) của kim la bàn. Lưu ý cách gọi trong sách: nơi đó vẫn được gọi là “cực Bắc địa từ” vì nằm ở phía bắc.",
        lessonUnit: "s-magnet",
        lessonLabel: "Gắn với bài: Nam châm & từ trường"
      },
      {
        id: "st-mpemba",
        subject: "science",
        tag: "Khoa học · Bí ẩn đời thường",
        title: "Hiệu ứng Mpemba: Nước nóng đôi khi đóng băng nhanh hơn nước lạnh?",
        summary: "Năm 1963, cậu học sinh Tanzania Erasto Mpemba làm kem ở trường và thấy hỗn hợp còn nóng của mình đông trước hỗn hợp đã nguội của bạn!",
        detail: "Lúc đầu cậu bị cười, nhưng vẫn kiên trì hỏi và sau đó cùng một thầy giáo vật lí đại học công bố thí nghiệm. Hiện tượng mang tên cậu. Đến nay các nhà khoa học vẫn tranh luận: có nhóm đo thấy, có nhóm làm lại rất cẩn thận mà không thấy. Vì vậy thí nghiệm cần được lặp lại nhiều lần, trong điều kiện giống nhau, rồi mới kết luận.",
        lessonUnit: "s-methods",
        lessonLabel: "Gắn với bài: Phương pháp tìm hiểu tự nhiên"
      }
    ],
    tipsAndRiddles: [
      {
        id: "tr-cats",
        subject: "math",
        kind: "Đố vui tư duy",
        title: "5 con mèo bắt 5 con chuột trong 5 phút",
        question: "Nếu 5 con mèo bắt được 5 con chuột trong 5 phút, cần bao nhiêu con mèo để bắt 100 con chuột trong 100 phút?",
        answer: "Vẫn chỉ cần 5 con mèo!",
        explain: "Mỗi con mèo bắt 1 con chuột mất 5 phút. Trong 100 phút, 1 con mèo bắt được 100/5 = 20 con chuột → 5 con mèo bắt đủ 5 × 20 = 100 con chuột."
      },
      {
        id: "tr-rope",
        subject: "math",
        kind: "Đố vui tư duy",
        title: "Đo đúng 5 phút bằng sợi dây cháy không đều",
        question: "Có một sợi dây cháy hết trong đúng 10 phút nhưng chỗ cháy nhanh, chỗ cháy chậm (không đồng nhất). Làm sao đo đúng 5 phút chỉ với một chiếc bật lửa?",
        answer: "Đốt đồng thời cả hai đầu sợi dây cùng lúc!",
        explain: "Hai ngọn lửa gặp nhau ở một điểm, chia dây thành hai phần cháy hết trong cùng một khoảng thời gian T. Nếu chỉ đốt một đầu, lửa phải cháy lần lượt hết cả hai phần, mất T + T = 10 phút. Vậy T = 5 phút, dù dây cháy không đều."
      },
      {
        id: "tr-age720",
        subject: "math",
        kind: "Đố vui đơn vị",
        title: "Ông gấp 720 lần tuổi cháu?",
        question: "Bố 45 tuổi, con 15 tuổi nên bố gấp 3 lần tuổi con. Có tình huống thực tế nào trong một gia đình mà ông gấp tới 720 lần tuổi cháu không?",
        answer: "Ông 60 tuổi và em bé vừa tròn 1 tháng tuổi!",
        explain: "Đồng nhất đơn vị đo: 60 năm = 60 × 12 = 720 tháng. Vậy tuổi ông gấp 720 lần tuổi cháu tính theo tháng."
      },
      {
        id: "tr-cloth",
        subject: "math",
        kind: "Đố vui tư duy",
        title: "Bác thợ may cắt tấm vải 10 mét",
        question: "Bác thợ may có tấm vải dài 10 m, mỗi ngày cắt ra 1 mảnh dài 2 m. Sau mấy ngày bác cắt xong toàn bộ tấm vải?",
        answer: "Chỉ 4 ngày (không phải 5 ngày)!",
        explain: "10 m chia thành 5 mảnh dài 2 m, nhưng nhát cắt thứ 4 ở ngày thứ 4 đã tự tách phần còn lại thành mảnh thứ 4 và mảnh thứ 5."
      },
      {
        id: "tr-fish",
        subject: "math",
        kind: "Đố vui chữ số",
        title: "Người đi câu được 6 không đầu, 8 một nửa, 9 không đuôi",
        question: "Một người đi câu về khoe: 'Tôi câu được 6 con không đầu, 8 con có một nửa và 9 con không có đuôi'. Hỏi anh ta câu được bao nhiêu con cá?",
        answer: "0 con cá!",
        explain: "Số 6 bỏ phần đầu thành số 0; số 8 cắt một nửa thành số 0; số 9 bỏ phần đuôi cũng thành số 0."
      },
      {
        id: "tr-orange",
        subject: "math",
        kind: "Đố vui logic",
        title: "Chia 4 quả cam cho 4 người mà trong hộp vẫn còn 1 quả",
        question: "Có 4 người và 1 chiếc hộp đựng 4 quả cam. Làm sao chia cho mỗi người 1 quả cam mà trong hộp vẫn còn 1 quả?",
        answer: "Chia 3 quả cho 3 người, người thứ tư nhận cả hộp đựng quả cam cuối cùng!",
        explain: "Tư duy vượt ra khỏi khuôn mẫu: quả cam vẫn nằm trong hộp nhưng đồng thời thuộc về người thứ tư."
      },
      {
        id: "tr-bridge",
        subject: "math",
        kind: "Đố vui mẹo",
        title: "Chiếc xe tải 12 tấn qua cây cầu trọng tải 10 tấn",
        question: "Cây cầu chịu tối đa 10 tấn. Chiếc xe tải nặng 8 tấn chở 4 tấn hàng (tổng 12 tấn). Làm sao bác tài qua cầu mà không được bớt hàng?",
        answer: "Bác tài xuống xe đi bộ qua cầu, còn xe để lại!",
        explain: "Câu hỏi hỏi 'làm sao bác tài qua cầu' chứ không hỏi 'làm sao lái xe qua cầu' — bài học quý về việc đọc thật kĩ từng chữ của đề bài!"
      },
      {
        id: "tr-ducks",
        subject: "math",
        kind: "Đố vui logic",
        title: "Đàn vịt đi hàng dọc",
        question: "2 con vịt đi trước 2 con vịt, 2 con vịt đi sau 2 con vịt, 2 con vịt đi giữa 2 con vịt. Hỏi ít nhất có bao nhiêu con vịt?",
        answer: "Chỉ cần 4 con vịt xếp thành một hàng dọc!",
        explain: "Xếp 4 con 1–2–3–4: con (1,2) đi trước (3,4); con (3,4) đi sau (1,2); con (2,3) đi giữa con 1 và con 4."
      },
      {
        id: "tr-ratio-trick",
        subject: "math",
        kind: "Mẹo giải nhanh",
        title: "Mẹo 3 giây tìm x trong tỉ lệ thức a/b = c/d",
        question: "Làm sao không bao giờ nhầm khi giải x/6 = 10/15 hay 4/x = 2/9?",
        answer: "Nhân hai số nằm chéo nhau đã biết, rồi chia cho số nằm chéo với x!",
        explain: "Với x/6 = 10/15: x = (6×10)/15 = 4. Với 4/x = 2/9: x = (4×9)/2 = 18."
      },
      {
        id: "tr-sqrt-trick",
        subject: "math",
        kind: "Mẹo giải nhanh",
        title: "Mẹo kẹp nhanh giá trị căn bậc hai không cần máy tính",
        question: "Muốn ước lượng nhanh √50 hay √30 nằm giữa hai số nguyên nào?",
        answer: "Kẹp giữa hai số chính phương gần nhất!",
        explain: "Nhớ dãy số chính phương: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169. Vì 49 < 50 < 64 nên 7 < √50 < 8."
      },
      {
        id: "tr-abs-trick",
        subject: "math",
        kind: "Mẹo giải nhanh",
        title: "Mẹo 3 bước giải nhanh bài toán |A(x)| = k",
        question: "Gặp bài tìm x chứa dấu giá trị tuyệt đối như |x - 2| = 5, nên kiểm tra gì đầu tiên?",
        answer: "Nhìn ngay dấu của k: âm → không có x, bằng 0 → chỉ giải A(x) = 0, dương → 2 nhánh!",
        explain: "Ví dụ |x - 2| = 5: k = 5 > 0 nên x - 2 = 5 hoặc x - 2 = -5, được x = 7 hoặc x = -3. Còn |x - 2| = 0 chỉ có x = 2, và |x - 2| = -1 thì không có x nào."
      },
      {
        id: "tr-brackets",
        subject: "math",
        kind: "Mẹo ghi nhớ",
        title: "Thần chú phá dấu ngoặc không bao giờ sai dấu",
        question: "Làm sao tránh mất điểm oan khi cộng trừ số hữu tỉ và đa thức có nhiều dấu ngoặc?",
        answer: "Trước ngoặc dấu (+) giữ nguyên tất cả; trước ngoặc dấu (−) lật ngược tất cả!",
        explain: "Ví dụ: 5 - (2x - 3) = 5 - 2x + 3. Hãy gạch chân dấu trừ trước ngoặc bằng bút màu khi làm nháp."
      },
      {
        id: "tr-speed36",
        subject: "science",
        kind: "Mẹo giải nhanh",
        title: "Con số thần kì 3,6 khi đổi đơn vị tốc độ",
        question: "Đổi giữa km/h và m/s lúc nào nhân 3,6, lúc nào chia 3,6 cho khỏi nhầm?",
        answer: "km/h → m/s: CHIA 3,6 (số nhỏ đi); m/s → km/h: NHÂN 3,6 (số to lên)!",
        explain: "Nhớ mốc quen thuộc: 36 km/h = 10 m/s và 72 km/h = 20 m/s. Nhìn mốc là biết ngay chiều chia hay nhân."
      },
      {
        id: "tr-thunder",
        subject: "science",
        kind: "Mẹo thực tế",
        title: "Mẹo 'chia 3' đo khoảng cách tia sét",
        question: "Thấy tia chớp lóe lên, em đếm nhẩm '1, 2, 3...' đến khi nghe tiếng sấm. Làm sao tính nhanh cơn giông cách nhà bao xa?",
        answer: "Lấy số giây đếm được chia cho 3 là ra số ki-lô-mét (xấp xỉ)!",
        explain: "Âm thanh đi ~340 m/s ≈ 1/3 km mỗi giây. Đếm được 6 giây → sét cách nhà khoảng 6/3 = 2 km."
      },
      {
        id: "tr-echo",
        subject: "science",
        kind: "Mẹo ghi nhớ",
        title: "Con số vàng 1/15 giây và 11,3 mét của tiếng vang",
        question: "Vì sao hét trong phòng ngủ không có tiếng vang, còn hét trước vách núi lại vang vọng?",
        answer: "Tường phải cách người ít nhất ~11,3 m để âm dội về chậm hơn 1/15 giây!",
        explain: "Trong 1/15 s, âm thanh đi được 340 × 1/15 ≈ 22,67 m (cả đi lẫn về). Chia 2 ra khoảng cách tối thiểu ~11,3 m."
      },
      {
        id: "tr-xylem",
        subject: "science",
        kind: "Mẹo ghi nhớ",
        title: "Câu vần nhớ ngay Mạch gỗ vs Mạch rây",
        question: "Rất dễ lộn mạch nào dẫn nước đi lên, mạch nào dẫn chất hữu cơ đi xuống. Có mẹo nhớ nào không?",
        answer: "'Gỗ gánh nước LÊN — Rây rải đường XUỐNG'!",
        explain: "Mạch gỗ dẫn nước và muối khoáng từ rễ lên thân, lá. Mạch rây vận chuyển chất hữu cơ do lá tạo ra đến những nơi cần dùng hoặc dự trữ: chủ yếu đi xuống thân, rễ, củ, nhưng cũng đi tới ngọn, hoa và quả."
      },
      {
        id: "tr-valence",
        subject: "science",
        kind: "Mẹo giải nhanh",
        title: "Quy tắc 'bắt chéo' lập nhanh công thức hóa học",
        question: "Cho Al hóa trị III và O hóa trị II, làm sao viết nhanh công thức của chúng?",
        answer: "Đưa hóa trị nguyên tố này xuống làm chỉ số nguyên tố kia (rồi rút gọn tối giản)!",
        explain: "Al(III) và O(II) → bắt chéo thành Al₂O₃. Nếu là C(IV) và O(II) → C₂O₄ rút gọn chia 2 thành CO₂!"
      },
      {
        id: "tr-metal-liquid",
        subject: "science",
        kind: "Đố vui khoa học",
        title: "Kim loại nào không chịu ở thể rắn?",
        question: "Kim loại nào ở thể lỏng ngay ở nhiệt độ phòng, và kim loại nào tan chảy từ từ khi em cầm trong lòng bàn tay?",
        answer: "Thủy ngân (Hg) lỏng ở nhiệt độ phòng; Gali (Ga) nóng chảy ngay ở ~30°C!",
        explain: "Nhiệt độ cơ thể người là ~37°C nên một cục kim loại Gali (Ga, Z = 31) cầm trên tay sẽ từ từ chảy lỏng như sô-cô-la!"
      }
    ],
    realLife: [
      {
        id: "rl-bedroom",
        subject: "science",
        badge: "Sinh học · Quang hợp & Hô hấp",
        title: "Để cây xanh trong phòng ngủ ban đêm có hại không?",
        scenario: "Nhiều gia đình mang hết chậu cây ra ngoài trước khi đi ngủ vì sợ cây “giành” oxygen của người.",
        scienceLink: "Ban đêm cây ngừng quang hợp nhưng vẫn hô hấp: lấy O₂ và thải CO₂. Điều đó đúng, nhưng một vài chậu cây thải ra ít CO₂ hơn rất nhiều so với một người đang ngủ. Phòng đóng kín bị bí chủ yếu là do chính người trong phòng thở.",
        takeaway: "Vài chậu cây nhỏ không đáng lo. Điều quan trọng là phòng thoáng khí, và tránh để hoa có mùi quá nồng cạnh giường."
      },
      {
        id: "rl-sonar",
        subject: "science",
        badge: "Vật lí · Sóng âm",
        title: "Tàu biển đo độ sâu đại dương và dơi săn mồi trong đêm tối bằng cách nào?",
        scenario: "Dưới đáy biển sâu hàng ki-lô-mét tối đen không thể thả thước dây; loài dơi bay vút trong hang tối mà không va vách đá.",
        scienceLink: "Cả tàu đo sâu (sonar) và dơi đều phát sóng siêu âm rồi đo thời gian t từ lúc phát đến khi thu sóng phản xạ. Vì sóng đi hai lượt nên độ sâu h = (v × t)/2.",
        takeaway: "Trong nước biển v ≈ 1 500 m/s: nếu sóng phản xạ về sau 2 giây thì đáy biển sâu (1 500 × 2)/2 = 1 500 m."
      },
      {
        id: "rl-traffic",
        subject: "science",
        badge: "Vật lí · Tốc độ & An toàn",
        title: "Chạy xe 60 km/h — chỉ 2 giây lơ đãng xe đã lao đi bao xa?",
        scenario: "Nhiều người nghĩ liếc điện thoại 2 giây khi đi xe không đáng kể, nhưng phép tính vật lí sẽ khiến bạn giật mình.",
        scienceLink: "Đổi 60 km/h = 60 : 3,6 ≈ 16,7 m/s. Chỉ trong 2 giây mất tập trung, xe đã di chuyển hơn 33 mét (dài hơn 2 chiếc xe buýt) trước khi kịp đạp phanh!",
        takeaway: "Luôn giữ khoảng cách an toàn tối thiểu và áp dụng quy tắc '3 giây' trên đường lớn."
      },
      {
        id: "rl-cinema",
        subject: "science",
        badge: "Vật lí · Chống tiếng ồn",
        title: "Tại sao rạp chiếu phim và phòng thu âm luôn bọc nỉ, lót mút gai sần sùi?",
        scenario: "Nếu bước vào một căn phòng trống tường bê tông trơn, tiếng vỗ tay sẽ dội ầm ĩ; nhưng vào rạp chiếu phim âm thanh lại cực kì êm và rõ.",
        scienceLink: "Tường phẳng cứng phản xạ âm mạnh gây tiếng vang chồng lấn. Mút xốp, rèm vải dày và bề mặt gồ ghề hấp thụ âm tốt, triệt tiêu âm phản xạ thừa.",
        takeaway: "Ở nhà gần mặt đường ồn ào, lắp cửa kính 2 lớp, treo rèm dày và trồng cây xanh ban công giúp giảm ồn rõ rệt."
      },
      {
        id: "rl-mirror",
        subject: "science",
        badge: "Vật lí · Ánh sáng",
        title: "Vì sao chữ 'AMBULANCE' (Xe cứu thương) trước mũi xe thường in ngược?",
        scenario: "Nếu nhìn trực tiếp trước đầu xe cứu thương, bạn sẽ thấy hàng chữ in ngược rất lạ mắt.",
        scienceLink: "Ảnh tạo bởi gương phẳng (gương chiếu hậu trong xe phía trước) đối xứng trái – phải với vật. Khi tài xế xe trước nhìn vào gương chiếu hậu, chữ in ngược sẽ lật lại thành chữ đọc xuôi bình thường để nhường đường ngay lập tức!",
        takeaway: "Thử ngay: viết tên em lên giấy rồi soi gương, chữ sẽ bị lật trái phải. Muốn đọc xuôi trong gương thì phải viết ngược trên giấy."
      },
      {
        id: "rl-profit",
        subject: "math",
        badge: "Toán 7 · Tỉ lệ thức",
        title: "Chia tiền lãi hội chợ trường công bằng bằng dãy tỉ số bằng nhau",
        scenario: "Ba nhóm học sinh góp vốn làm gian hàng theo tỉ lệ 3 : 4 : 5 và thu về 2 400 000 đồng tiền lãi.",
        scienceLink: "Áp dụng x/3 = y/4 = z/5 = (x+y+z)/(3+4+5) = 2 400 000 : 12 = 200 000 → ba nhóm nhận lần lượt 600 000 đ, 800 000 đ và 1 000 000 đ.",
        takeaway: "Tỉ lệ thức là công cụ chia thưởng, pha chế công thức nấu ăn và tính bản đồ tỉ lệ cực chính xác."
      },
      {
        id: "rl-discount",
        subject: "math",
        badge: "Toán 7 · Số hữu tỉ & Phần trăm",
        title: "Giảm giá 20% rồi giảm tiếp 10% có phải là giảm tổng cộng 30% không?",
        scenario: "Cửa hàng treo biển 'Giảm 20%, khách hàng thành viên giảm thêm 10%'. Nhiều người nhẩm ngay là giảm 30%!",
        scienceLink: "Với món đồ 100 000 đ: giảm 20% còn 80 000 đ; giảm tiếp 10% của 80 000 đ là giảm thêm 8 000 đ → còn 72 000 đ. Thực tế chỉ giảm 28% (tức còn 4/5 × 9/10 = 18/25 = 72%), không phải 30%!",
        takeaway: "Biết nhân phân số và phần trăm giúp em mua sắm thông minh, không bị nhầm khuyến mãi."
      },
      {
        id: "rl-garden",
        subject: "science",
        badge: "Sinh học · Nước & Khoáng",
        title: "Tại sao đánh cây đi trồng nơi khác phải tỉa bớt lá và tưới ẩm gốc?",
        scenario: "Khi chuyển một cây ăn quả sang chậu mới, nếu giữ nguyên cả tán lá sum suê, cây rất dễ héo rũ sau một buổi nắng.",
        scienceLink: "Lúc đào cây, nhiều tế bào lông hút ở rễ bị đứt nên khả năng hút nước giảm mạnh, trong khi lá vẫn thoát hơi nước liên tục. Tỉa bớt lá giúp cân bằng lượng nước vào – ra.",
        takeaway: "Hiểu cơ chế thoát hơi nước giúp em chăm cây cảnh và vườn rau sống khỏe hơn hẳn."
      },
      {
        id: "rl-dragonfruit",
        subject: "science",
        badge: "Sinh học · Cảm ứng & Sinh trưởng",
        title: "Vì sao nông dân thắp sáng hàng nghìn bóng đèn ban đêm ở vườn thanh long?",
        scenario: "Ban đêm đi qua các vùng trồng thanh long như Bình Thuận (nay thuộc tỉnh Lâm Đồng) hay Long An (nay thuộc tỉnh Tây Ninh), em có thể thấy cả cánh đồng thanh long sáng rực như thành phố thu nhỏ.",
        scienceLink: "Thanh long là cây ngày dài, cần đủ số giờ chiếu sáng mới kích thích ra hoa. Thắp đèn ban đêm vào mùa đông giúp điều khiển cây ra hoa kết trái trái vụ, bán được giá cao hơn.",
        takeaway: "Ứng dụng kiến thức về ảnh hưởng của ánh sáng tới sinh trưởng – phát triển mang lại giá trị kinh tế rất lớn."
      },
      {
        id: "rl-survey",
        subject: "math",
        badge: "Toán 7 · Thống kê",
        title: "Đọc biểu đồ quảng cáo không bị 'đánh lừa' thị giác",
        scenario: "Một biểu đồ cột quảng cáo cho thấy cột sản phẩm A cao gấp 3 lần sản phẩm B, dù thực tế điểm đánh giá chỉ là 92 so với 88.",
        scienceLink: "Khi trục đứng bị cắt bỏ phần dưới (bắt đầu từ 86 thay vì 0), hai cột chỉ còn cao 6 và 2 phần, nên chênh lệch nhỏ 4 điểm trông như gấp 3 lần.",
        takeaway: "Luôn nhìn kĩ gốc trục số, đơn vị đo và cỡ mẫu khảo sát trước khi tin một biểu đồ!"
      },
      {
        id: "rl-salt",
        subject: "science",
        badge: "Hóa học · Liên kết ion",
        title: "Vì sao nước cất không dẫn điện, nhưng pha thêm muối ăn lại dẫn điện mạnh?",
        scenario: "Cả nước tinh khiết và dung dịch nước muối nhìn bề ngoài đều trong suốt giống hệt nhau.",
        scienceLink: "Nước cất là chất cộng hóa trị không chứa ion tự do nên hầu như không dẫn điện. Muối ăn (NaCl) là hợp chất ion: khi tan trong nước tạo ra các ion Na⁺ và Cl⁻ chuyển động tự do giúp dẫn điện.",
        takeaway: "Đây cũng là lí do tay ướt (có muối mồ hôi) cực kì nguy hiểm khi chạm vào ổ cắm điện!"
      },
      {
        id: "rl-aquarium",
        subject: "math",
        badge: "Toán 7 · Hình khối thực tiễn",
        title: "Tính lượng nước và diện tích kính khi tự đóng bể cá mini",
        scenario: "Gia đình muốn đặt một bể cá hình hộp chữ nhật dài 60 cm, rộng 30 cm, cao 40 cm (không nắp).",
        scienceLink: "Diện tích kính cần dùng = Sxq + 1 đáy = 2×(60+30)×40 + 60×30 = 9 000 cm² (0,9 m²). Thể tích tối đa = 60×30×40 = 72 000 cm³ = 72 lít nước.",
        takeaway: "Tính đúng diện tích toàn phần (trừ nắp) và thể tích giúp ước lượng chi phí vật liệu và cân nặng bể nước chính xác."
      }
    ],
    troubleshoot: [
      {
        id: "ts-sqrt",
        subject: "math",
        topic: "Số thực & Căn bậc hai",
        wrong: "Viết √9 = ±3 hoặc √(-9) = -3",
        right: "√9 = 3 (chỉ lấy giá trị không âm); số âm không có căn bậc hai số học.",
        tip: "Phân biệt: 'Tìm x biết x² = 9' có 2 đáp số x = 3 hoặc x = -3; còn kí hiệu √9 chỉ một số duy nhất là 3."
      },
      {
        id: "ts-pow",
        subject: "math",
        topic: "Số hữu tỉ & Lũy thừa",
        wrong: "Nghĩ -3² bằng (-3)² và cùng ra 9",
        right: "-3² = -(3×3) = -9, còn (-3)² = (-3)×(-3) = 9.",
        tip: "Không có ngoặc thì dấu trừ đứng ngoài cuộc; chỉ khi dấu trừ nằm trong ngoặc như (-3)² mới được bình phương."
      },
      {
        id: "ts-abs",
        subject: "math",
        topic: "Giá trị tuyệt đối",
        wrong: "Giải |x - 2| = 5 chỉ lấy mỗi x - 2 = 5 ⇒ x = 7 rồi dừng",
        right: "Phải tách đủ 2 trường hợp: x - 2 = 5 (x = 7) hoặc x - 2 = -5 (x = -3).",
        tip: "Cứ thấy |biểu thức| = số dương là vẽ ngay 2 nhánh mũi tên để không bao giờ sót nghiệm âm!"
      },
      {
        id: "ts-bracket",
        subject: "math",
        topic: "Phá dấu ngoặc & Đa thức",
        wrong: "Viết 7 - (x - 4) = 7 - x - 4 = 3 - x",
        right: "7 - (x - 4) = 7 - x + 4 = 11 - x.",
        tip: "Dấu trừ trước ngoặc giống như phép nhân với (-1): phải đổi dấu TẤT CẢ các số hạng bên trong, không chỉ số đầu tiên."
      },
      {
        id: "ts-prop",
        subject: "math",
        topic: "Tỉ lệ thuận & Tỉ lệ nghịch",
        wrong: "Nhầm bài toán 'nhiều máy làm nhanh hơn' thành tỉ lệ thuận rồi nhân chéo sai",
        right: "Tỉ lệ thuận: y = k·x, x gấp đôi thì y gấp đôi. Tỉ lệ nghịch: x·y = a, x gấp đôi thì y giảm một nửa.",
        tip: "Đặt câu hỏi thực tế trước khi tính: 'Tăng gấp đôi số người thì thời gian xong tăng hay giảm?' → Giảm là tỉ lệ nghịch!"
      },
      {
        id: "ts-tri",
        subject: "math",
        topic: "Tam giác bằng nhau",
        wrong: "Kết luận △ABC = △DEF theo trường hợp góc – góc – góc (g.g.g)",
        right: "Ba góc bằng nhau chỉ giúp hai tam giác giống hình dạng (đồng dạng), chưa chắc bằng kích thước.",
        tip: "Muốn chứng minh hai tam giác bằng nhau bắt buộc phải có ít nhất 1 cạnh bằng nhau (c.c.c, c.g.c hoặc g.c.g)."
      },
      {
        id: "ts-avgspeed",
        subject: "science",
        topic: "Tốc độ trung bình",
        wrong: "Đi nửa đường đầu 40 km/h, nửa sau 60 km/h rồi lấy trung bình cộng (40+60)/2 = 50 km/h",
        right: "Tốc độ trung bình = Tổng quãng đường / Tổng thời gian. Kết quả đúng là 48 km/h!",
        tip: "Vì đi chậm 40 km/h mất nhiều thời gian hơn đi nhanh 60 km/h nên tuyệt đối không lấy trung bình cộng hai tốc độ!"
      },
      {
        id: "ts-angle",
        subject: "science",
        topic: "Ánh sáng & Gương phẳng",
        wrong: "Lấy góc hợp bởi tia tới và mặt gương (30°) làm góc tới i",
        right: "Góc tới i là góc giữa tia tới và đường pháp tuyến (vuông góc mặt gương) → i = 90° − 30° = 60°.",
        tip: "Luôn vẽ đường pháp tuyến nét đứt vuông góc với gương trước khi đo góc tới i và góc phản xạ i'."
      },
      {
        id: "ts-atom",
        subject: "science",
        topic: "Nguyên tử & Phân tử",
        wrong: "Nhầm đơn chất O₂ là hợp chất vì thấy có số 2 ở chân",
        right: "O₂ chỉ gồm 1 nguyên tố hóa học là Oxygen nên là đơn chất; H₂O gồm 2 nguyên tố (H và O) mới là hợp chất.",
        tip: "Đếm xem có mấy kí hiệu nguyên tố khác nhau, không đếm tổng số nguyên tử. Co là một nguyên tố (cobalt), còn CO là hai nguyên tố (C và O)!"
      },
      {
        id: "ts-valence",
        subject: "science",
        topic: "Quy tắc hóa trị",
        wrong: "Viết công thức của S(VI) và O(II) là S₂O₆ mà quên rút gọn",
        right: "Tỉ lệ 2 : 6 phải rút gọn thành 1 : 3 → công thức đúng là SO₃.",
        tip: "Sau khi bắt chéo hóa trị, luôn kiểm tra xem hai chỉ số có chia hết cho cùng một số hay không!"
      },
      {
        id: "ts-resp",
        subject: "science",
        topic: "Quang hợp & Hô hấp tế bào",
        wrong: "Nghĩ cây chỉ quang hợp ban ngày và chỉ hô hấp ban đêm",
        right: "Cây quang hợp khi có ánh sáng, còn hô hấp tế bào diễn ra cả ngày lẫn đêm.",
        tip: "Tế bào sống lúc nào cũng cần năng lượng nên hô hấp không nghỉ. Khi trời đủ sáng, quang hợp mạnh hơn hô hấp nên tính chung cây thải ra O₂."
      },
      {
        id: "ts-echo-div2",
        subject: "science",
        topic: "Sóng âm & Tiếng vang",
        wrong: "Tính khoảng cách vách núi hoặc độ sâu đáy biển bằng s = v·t mà quên chia 2",
        right: "Âm phản xạ đi từ nguồn đến vật chắn rồi quay lại tai (2 lần khoảng cách) nên d = (v·t)/2.",
        tip: "Bài có 'tiếng vang' / 'âm phản xạ' → NHỚ CHIA 2! Bài 'tia chớp – tiếng sấm' truyền 1 chiều → KHÔNG chia 2."
      },
      {
        id: "ts-magnet-cut",
        subject: "science",
        topic: "Nam châm & Từ trường",
        wrong: "Nghĩ bẻ đôi thanh nam châm sẽ tách riêng được nửa cực Bắc và nửa cực Nam",
        right: "Mỗi nửa sau khi bẻ lại trở thành một nam châm mới có đủ cả 2 cực Bắc (N) và Nam (S).",
        tip: "Nam châm luôn có hai cực đi kèm nhau — dù cắt nhỏ đến mấy vẫn còn đủ N và S."
      },
      {
        id: "ts-growth",
        subject: "science",
        topic: "Sinh trưởng & Phát triển",
        wrong: "Gộp chung sinh trưởng và phát triển là một",
        right: "Sinh trưởng là tăng kích thước/khối lượng; phát triển bao gồm sinh trưởng, phân hóa tế bào và hình thành cơ quan/chức năng mới (như ra hoa, mọc cánh).",
        tip: "Nhớ nhanh: 'Sinh trưởng = lớn lên về lượng', 'Phát triển = biến đổi hoàn thiện về chất'."
      }
    ]
  };

  /* ===== PHẦN BỔ SUNG BA MÔN =====
     Mỗi dòng là một thẻ. Chỉ thêm vào cuối, không đổi id đã có. */
  const hub = window.GRADE7.funHub;
  const story = (id, subject, tag, title, summary, detail, lessonUnit, lesson) => hub.stories.push({ id, subject, tag, title, summary, detail, lessonUnit, lessonLabel: `Gắn với bài: ${lesson}` });
  const tip = (id, subject, kind, title, question, answer, explain) => hub.tipsAndRiddles.push({ id, subject, kind, title, question, answer, explain });
  const real = (id, subject, badge, title, scenario, scienceLink, takeaway) => hub.realLife.push({ id, subject, badge, title, scenario, scienceLink, takeaway });
  const fix = (id, subject, topic, wrong, right, tipText) => hub.troubleshoot.push({ id, subject, topic, wrong, right, tip: tipText });

  /* ---------- Câu chuyện vui: Toán ---------- */
  story("st-eratosthenes", "math", "Toán học · Đo cả hành tinh", "Đo Trái Đất chỉ bằng một cái bóng",
    "Hơn 2 200 năm trước, Eratosthenes ở Ai Cập đã tính được chu vi Trái Đất mà không cần đi vòng quanh nó.",
    "Trưa ngày hạ chí, ở Syene nắng chiếu thẳng xuống đáy giếng, còn ở Alexandria tia nắng lệch 7,2° so với cây cọc thẳng đứng. Coi các tia nắng song song thì góc lệch này bằng góc ở tâm Trái Đất giữa hai thành phố, vì là hai góc so le trong. 7,2° bằng 1/50 của 360°, nên chu vi Trái Đất gấp 50 lần khoảng cách giữa hai nơi.",
    "m-parallel", "Góc & đường thẳng song song");
  story("st-hippasus", "math", "Toán học · Truyền thuyết", "Con số làm trường phái Pythagoras hoảng hốt",
    "Người theo Pythagoras tin rằng mọi độ dài đều viết được thành phân số. Rồi đường chéo của hình vuông cạnh 1 xuất hiện.",
    "Đường chéo ấy dài √2 = 1,41421356..., phần thập phân kéo dài mãi mà không tuần hoàn, nên không phân số nào bằng đúng nó. Truyền thuyết kể rằng người đầu tiên tiết lộ bí mật này đã chết đuối ngoài biển, và đời sau thường gán chuyện đó cho Hippasus. Các sách cổ kể mỗi nơi một khác nên chuyện này chưa chắc có thật, nhưng √2 là số vô tỉ thì chắc chắn đúng.",
    "m-real", "Số thực & căn bậc hai");
  story("st-coin", "math", "Toán học · Kiên nhẫn", "Người tung đồng xu 24 000 lần",
    "Đầu thế kỉ 20, nhà thống kê Karl Pearson tung một đồng xu tới 24 000 lần, chỉ để đếm xem mỗi mặt ra bao nhiêu lần.",
    "Kết quả là một mặt ra 12 012 lần, tức tỉ lệ 12 012 : 24 000 = 0,5005, rất sát xác suất 1/2. Nếu chỉ tung 10 lần, em có thể gặp 7 ngửa 3 sấp là chuyện thường. Tung càng nhiều, tỉ lệ thường càng gần 1/2.",
    "m-probability", "Biến cố & xác suất");
  story("st-nightingale", "math", "Toán học · Biểu đồ cứu người", "Cô y tá dùng biểu đồ để cứu lính",
    "Trong Chiến tranh Crimea (1853–1856), Florence Nightingale ghi lại nguyên nhân tử vong của binh lính và thấy một điều gây sốc.",
    "Phần lớn lính chết vì bệnh lây trong bệnh viện bẩn, không phải vì vết thương ngoài mặt trận. Bà vẽ số liệu thành một biểu đồ tròn nhiều màu để người không giỏi số cũng nhìn ra ngay. Biểu đồ ấy góp phần thuyết phục nước Anh cải thiện vệ sinh bệnh viện.",
    "m-data", "Thu thập & biểu diễn dữ liệu");
  story("st-algebra", "math", "Toán học · Nguồn gốc tên gọi", "Một nhà toán học, hai từ cả thế giới dùng",
    "“Algebra” (đại số) và “algorithm” (thuật toán) đều dính tới một người sống ở Baghdad khoảng năm 820: al-Khwarizmi.",
    "“Algebra” lấy từ chữ al-jabr trong tên cuốn sách của ông, chỉ việc chuyển số hạng bị trừ sang vế kia thành số hạng được cộng, đúng như em chuyển vế khi tìm x. Còn “algorithm” là cách người châu Âu đọc chệch tên ông.",
    "m-algebra", "Biểu thức đại số & đa thức");

  /* ---------- Câu chuyện vui: KHTN ---------- */
  story("st-willow", "science", "Sinh học · Thí nghiệm 5 năm", "Cây liễu nặng thêm hơn 70 kg, đất chỉ hụt một nhúm",
    "Thế kỉ 17, Jan van Helmont trồng một cây liễu nhỏ trong chậu đất đã cân sẵn, rồi suốt 5 năm chỉ tưới nước.",
    "Cây nặng thêm khoảng 74 kg, còn đất khô chỉ nhẹ đi chừng 57 g. Vậy cây không “ăn đất” để lớn. Ông kết luận tất cả đến từ nước, nhưng mới đúng một phần: cây còn lấy khí CO₂ trong không khí để quang hợp, điều mà thời ông chưa ai biết.",
    "s-photosynthesis", "Quang hợp & hô hấp tế bào");
  story("st-oersted", "science", "Vật lí · Phát hiện trên bục giảng", "Kim la bàn bỗng quay khi thầy bật điện",
    "Năm 1820, thầy giáo Đan Mạch Oersted cho dòng điện chạy qua một sợi dây và thấy kim la bàn đặt gần đó lệch đi.",
    "Trước đó người ta tưởng điện và từ là hai chuyện riêng. Thí nghiệm cho thấy quanh dây dẫn có dòng điện cũng có từ trường. Nhờ vậy sau này mới có nam châm điện, chuông điện, loa và động cơ điện.",
    "s-magnet", "Nam châm & từ trường");
  story("st-boyle-bell", "science", "Vật lí · Tiếng động biến mất", "Chuông vẫn rung mà tai không nghe thấy",
    "Thế kỉ 17, Robert Boyle đặt một chiếc chuông trong bình thủy tinh rồi hút dần không khí ra ngoài.",
    "Không khí càng loãng, tiếng càng nhỏ, đến khi gần như im bặt dù chuông vẫn rung. Cho không khí vào lại thì tiếng trở về. Thí nghiệm chứng tỏ âm cần môi trường để truyền đi, còn ánh sáng thì không, vì mắt vẫn nhìn thấy chuông bên trong bình.",
    "s-sound", "Sóng âm & tiếng ồn");
  story("st-darwin-hat", "science", "Sinh học · Chiếc mũ tí hon", "Darwin đội mũ cho mầm cỏ",
    "Để biết cây “nhìn” ánh sáng bằng bộ phận nào, Charles Darwin và con trai Francis đội mũ che sáng cho từng mầm cỏ.",
    "Mầm bị che phần đỉnh thì mọc thẳng, còn mầm để hở đỉnh vẫn cong về phía sáng, dù chỗ cong nằm bên dưới đỉnh. Vậy đỉnh mầm nhận kích thích rồi truyền tín hiệu xuống dưới. Tín hiệu đó sau này được tìm ra là hormone auxin.",
    "s-living", "Cảm ứng, sinh trưởng & sinh sản");
  story("st-helium", "science", "Hóa học · Tìm từ Mặt Trời", "Nguyên tố được thấy trên Mặt Trời trước khi thấy ở Trái Đất",
    "Năm 1868, khi phân tích ánh sáng Mặt Trời, các nhà khoa học gặp một vạch màu vàng không khớp với nguyên tố nào đã biết.",
    "Họ đặt tên nguyên tố lạ là helium, theo chữ helios nghĩa là Mặt Trời trong tiếng Hy Lạp. Mãi tới năm 1895 người ta mới tách được khí helium trên Trái Đất. Helium có Z = 2, là khí hiếm và nhẹ hơn không khí nên bóng bay chứa nó bay lên được.",
    "s-atoms", "Nguyên tử & bảng tuần hoàn");

  /* ---------- Câu chuyện vui: Tiếng Anh ---------- */
  story("st-ok", "english", "Tiếng Anh · Từ một câu đùa", "OK sinh ra từ một lỗi chính tả cố ý",
    "Từ được dùng khắp thế giới lại bắt đầu bằng trò viết sai cho vui trên một tờ báo ở Boston, Mỹ, năm 1839.",
    "Hồi đó có mốt viết tắt những cụm từ cố tình sai chính tả. <b>All correct</b> (đúng hết) bị viết thành <b>oll korrect</b>, rồi rút lại còn <b>o.k.</b> Năm 1840, phe ủng hộ Tổng thống Van Buren lập các “OK Club” vì ông có biệt danh Old Kinderhook, thế là chữ OK nổi tiếng hẳn.",
    "e-school", "Unit 6 · A Visit to a School");
  story("st-goodbye", "english", "Tiếng Anh · Từ rút gọn", "Goodbye từng là cả một lời chúc",
    "Goodbye không ghép từ “good” và “bye” như nhiều bạn đoán.",
    "Ngày xưa người Anh chia tay bằng câu <b>God be with ye</b> (Chúa ở cùng bạn). Nói nhanh mãi, câu này co lại thành một từ. Chữ God dần đổi thành good vì giống các lời chào <b>good day</b>, <b>good night</b>. Còn <b>bye</b> là dạng rút ngắn thêm lần nữa.",
    "e-community", "Unit 3 · Community Service");
  story("st-sandwich", "english", "Tiếng Anh · Đồ ăn mang tên người", "Bánh sandwich mang tên một bá tước",
    "Thế kỉ 18, John Montagu là Bá tước vùng Sandwich của nước Anh. Tên vùng đất ấy nay nằm trên thực đơn khắp thế giới.",
    "Chuyện kể rằng ông mải chơi bài nên bảo người hầu kẹp thịt vào giữa hai lát bánh mì, vừa ăn vừa chơi. Phần chơi bài có thể chỉ là lời đồn: người viết tiểu sử của ông cho rằng ông không mê cờ bạc đến vậy. Còn việc món ăn mang tên ông thì rất có khả năng đúng: <b>a sandwich</b>, số nhiều là <b>sandwiches</b>.",
    "e-food", "Unit 5 · Food and Drink");
  story("st-cow-beef", "english", "Tiếng Anh · Lịch sử trong đĩa thịt", "Con bò là cow, sao thịt bò lại là beef?",
    "Pig mà thịt là pork, sheep mà thịt là mutton. Tiếng Việt chỉ cần thêm chữ “thịt”, tiếng Anh lại đổi hẳn từ.",
    "Năm 1066, người Norman nói tiếng Pháp chiếm nước Anh. Tên con vật vẫn là từ tiếng Anh cũ: <b>cow, pig, sheep</b>, còn tên món thịt lấy từ tiếng Pháp: <b>beef, pork, mutton</b>. Nhiều người giải thích là nông dân nuôi con vật, quý tộc nói tiếng Pháp mới được ăn thịt, nhưng các nhà ngôn ngữ còn tranh cãi điều này. Riêng <b>chicken</b> và <b>fish</b> dùng cho cả con vật lẫn món ăn.",
    "e-food", "Unit 5 · Food and Drink");
  story("st-soccer", "english", "Tiếng Anh · Thể thao", "Soccer là từ do chính người Anh đặt ra",
    "Người Mỹ gọi bóng đá là soccer, người Anh gọi là football. Nhiều người tưởng soccer là từ của Mỹ.",
    "Thế kỉ 19, bóng đá ở Anh có tên đầy đủ là <b>association football</b>. Sinh viên lấy khúc <b>soc</b> trong a<b>ssoc</b>iation rồi thêm đuôi -er cho vui thành <b>soccer</b>. Ở Mỹ, <b>football</b> là môn bóng bầu dục kiểu Mỹ nên người ta giữ từ soccer để khỏi lẫn.",
    "e-health", "Unit 2 · Healthy Living");
  story("st-thursday", "english", "Tiếng Anh · Thần thoại trong lịch", "Thần Sấm Thor trốn trong tờ lịch của em",
    "Thursday nghĩa gốc là “ngày của Thor”, vị thần cầm búa trong thần thoại Bắc Âu.",
    "<b>Wednesday</b> là ngày của Woden (Odin), <b>Friday</b> là ngày của nữ thần Frigg. <b>Sunday</b> là ngày Mặt Trời, <b>Monday</b> là ngày Mặt Trăng. Nhớ gốc Woden thì em sẽ không quên chữ d câm trong We<b>d</b>nesday, đọc là /ˈwenzdeɪ/.",
    "e-festivals", "Unit 9 · Festivals Around the World");
  story("st-robot", "english", "Tiếng Anh · Từ sân khấu", "Robot xuất hiện trong kịch trước khi có thật",
    "Từ robot ra đời năm 1920 trong vở kịch R.U.R. của nhà văn Séc Karel Čapek.",
    "Nó lấy từ tiếng Séc <b>robota</b>, nghĩa là lao động khổ sai. Trong vở kịch, robot là những người nhân tạo làm việc thay con người. Mấy chục năm sau, các nhà máy mới có robot thật, và tiếng Anh dùng luôn từ này: <b>a robot, two robots</b>.",
    "e-travel", "Unit 11 · Travelling in the Future");
  story("st-kangaroo", "english", "Tiếng Anh · Giải oan một từ", "Kangaroo có phải nghĩa là “tôi không biết”?",
    "Có chuyện kể: nhà thám hiểm hỏi tên con vật, người bản địa đáp “kangaroo”, tức “tôi không biết”. Chuyện rất vui, nhưng sai.",
    "Năm 1770, đoàn của thuyền trưởng Cook nghe từ này từ người Guugu Yimithirr ở Úc. Trong tiếng của họ, <b>gangurru</b> đúng là tên một loại kangaroo lớn. Chuyện “tôi không biết” đã bị bác bỏ từ những năm 1970. Bài học: chuyện hay chưa chắc là chuyện thật.",
    "e-countries", "Unit 12 · English-Speaking Countries");
  story("st-ghoti", "english", "Tiếng Anh · Trò đùa phát âm", "Ghoti đọc là... fish?",
    "Có người đùa rằng từ bịa “ghoti” hoàn toàn có thể đọc là fish, vì cách viết tiếng Anh quá rắc rối.",
    "Lấy <b>gh</b> đọc /f/ như trong enou<b>gh</b>, <b>o</b> đọc /ɪ/ như trong w<b>o</b>men, <b>ti</b> đọc /ʃ/ như trong na<b>ti</b>on, ghép lại thành /fɪʃ/. Thật ra không ai đọc vậy: gh đứng đầu từ luôn đọc /ɡ/ như <b>ghost</b>. Trò đùa nhắc ta học từ mới phải học cả cách đọc.",
    "e-school", "Unit 6 · A Visit to a School");
  story("st-piano", "english", "Tiếng Anh · Âm nhạc", "Tên thật của đàn piano là “nhỏ to”",
    "Piano là tên gọi tắt. Tên đầy đủ của nó trong tiếng Ý là pianoforte.",
    "<b>Piano</b> nghĩa là nhẹ, <b>forte</b> nghĩa là mạnh. Đàn harpsichord trước đó gần như không thay đổi được độ to theo lực tay. Trên piano, gõ phím mạnh thì dây dao động với biên độ lớn hơn nên âm to hơn. Một cái tên gói cả bài học về âm to, âm nhỏ.",
    "e-music", "Unit 4 · Music and Arts");
  story("st-film", "english", "Tiếng Anh · Phim ảnh", "Film ban đầu là một lớp màng mỏng",
    "Trước khi có rạp chiếu bóng, tiếng Anh đã có từ film với nghĩa là lớp màng mỏng.",
    "Ngày xưa hình được ghi trên cuộn nhựa phủ một lớp chất nhạy sáng rất mỏng, nên cuộn ấy gọi là <b>film</b>, rồi cả bộ phim cũng gọi là film. Ngày nay nghĩa cũ vẫn còn: <b>a film of oil</b> là một lớp dầu mỏng. Người Mỹ hay nói <b>movie</b>, rút từ moving picture (hình chuyển động).",
    "e-films", "Unit 8 · Films");
  story("st-electric", "english", "Tiếng Anh · Khoa học", "Từ electricity bắt đầu ở một cục nhựa cây",
    "Từ này có gốc là chữ Hy Lạp elektron, nghĩa là hổ phách, một loại nhựa cây đã hóa đá.",
    "Người Hy Lạp cổ thấy cọ hổ phách vào lông thú thì nó hút được sợi rơm. Vì vậy hiện tượng này được đặt tên theo hổ phách. Cả họ từ đi cùng nhau: <b>electric</b> (chạy bằng điện), <b>electricity</b> (điện), <b>electrician</b> (thợ điện), và cả <b>electron</b> em gặp trong bài nguyên tử.",
    "e-energy", "Unit 10 · Energy Sources");

  /* ---------- Mẹo và đố vui: Toán ---------- */
  tip("tr-coins", "math", "Đố vui tư duy", "Tìm đồng xu giả trong hai lần cân",
    "Có 8 đồng xu giống hệt nhau, trong đó 1 đồng giả nhẹ hơn. Chỉ được dùng cân thăng bằng 2 lần, làm sao tìm ra nó?",
    "Chia thành ba nhóm 3, 3, 2 rồi cân hai nhóm 3 với nhau.",
    "Nếu lệch: đồng giả ở nhóm nhẹ hơn, lấy 2 trong 3 đồng của nhóm đó cân với nhau. Bên nào nhẹ là giả, còn thăng bằng thì đồng thứ ba là giả. Nếu lần đầu thăng bằng: cân hai đồng của nhóm 2, bên nhẹ là giả.");
  tip("tr-snail", "math", "Đố vui tư duy", "Ốc sên leo cột",
    "Một con ốc sên leo cột cao 10 m. Ban ngày leo được 3 m, ban đêm tụt xuống 2 m. Ngày thứ mấy nó lên tới đỉnh?",
    "Ngày thứ 8, không phải ngày thứ 10.",
    "Sau mỗi ngày đêm, ốc lên được 3 − 2 = 1 m. Sau 7 ngày đêm nó ở độ cao 7 m. Ngày thứ 8 leo thêm 3 m là chạm đỉnh 10 m, không còn bị tụt nữa.");
  tip("tr-handshake", "math", "Đố vui đếm", "Mười bạn bắt tay nhau",
    "Trong phòng có 10 bạn, hai bạn bất kì bắt tay nhau đúng một lần. Có tất cả bao nhiêu cái bắt tay?",
    "45 cái bắt tay.",
    "Mỗi bạn bắt tay 9 bạn còn lại, được 10 × 9 = 90 lượt. Nhưng mỗi cái bắt tay bị đếm hai lần (một lần cho mỗi người), nên có 90 : 2 = 45.");
  tip("tr-sum-product", "math", "Đố vui chữ số", "Cộng hay nhân cũng ra một kết quả",
    "Tìm ba số nguyên dương khác nhau mà tổng của chúng bằng đúng tích của chúng.",
    "Đó là 1, 2 và 3.",
    "1 + 2 + 3 = 6 và 1 × 2 × 3 = 6. Đây là bộ ba duy nhất: nếu số lớn nhất là c thì tổng luôn nhỏ hơn 3c, nên tích hai số nhỏ phải bé hơn 3, tức chỉ có thể là 1 × 2. Khi đó 1 + 2 + c = 2c, nên c = 3.");
  tip("tr-last-digit", "math", "Đố vui lũy thừa", "Chữ số cuối của một số khổng lồ",
    "Số 2²⁰²⁶ có hơn 600 chữ số. Không tính ra số đó, em có biết chữ số tận cùng của nó không?",
    "Chữ số tận cùng là 4.",
    "Chữ số cuối của 2¹, 2², 2³, 2⁴, 2⁵... lần lượt là 2, 4, 8, 6, 2..., lặp lại sau mỗi 4 số. Vì 2026 = 4 × 506 + 2 nên 2²⁰²⁶ có chữ số cuối giống 2², tức là 4.");
  tip("tr-socks", "math", "Đố vui tư duy", "Lấy tất trong bóng tối",
    "Ngăn kéo có 10 chiếc tất đen và 10 chiếc tất trắng để lẫn lộn. Phòng tối om, phải lấy ít nhất mấy chiếc để chắc chắn có một đôi cùng màu?",
    "Chỉ cần 3 chiếc.",
    "Có hai màu mà lấy ba chiếc thì ít nhất hai chiếc phải cùng màu. Lấy hai chiếc chưa đủ, vì có thể được một đen một trắng.");
  tip("tr-fold", "math", "Đố vui lũy thừa", "Gấp giấy cao ngang bàn tay",
    "Một tờ giấy dày 0,1 mm. Nếu gấp đôi được liên tiếp 10 lần thì xấp giấy dày bao nhiêu?",
    "102,4 mm, tức hơn 10 cm.",
    "Mỗi lần gấp, độ dày nhân 2. Sau 10 lần là 0,1 × 2¹⁰ = 0,1 × 1024 = 102,4 mm. Trên thực tế, một tờ giấy vở thường chỉ gấp được khoảng 6 đến 7 lần vì nó dày lên quá nhanh.");
  tip("tr-bear", "math", "Đố vui hình học", "Con gấu màu gì?",
    "Từ lều, bạn đi thẳng về phía nam 1 km, rồi về phía đông 1 km, rồi về phía bắc 1 km thì lại về đúng lều. Trước lều có một con gấu. Nó màu gì?",
    "Màu trắng, vì lều ở Bắc Cực và đó là gấu trắng.",
    "Trên mặt phẳng, ba đoạn đường này không thể khép kín. Trên mặt cầu thì khác: từ Bắc Cực đi hướng nào cũng là hướng nam, và cứ đi về hướng bắc là quay lại cực. Gần Nam Cực cũng có vài điểm như vậy, nhưng ở đó không có gấu.");
  tip("tr-times11", "math", "Mẹo tính nhẩm", "Nhân với 11 không cần đặt tính",
    "Làm sao nhẩm ngay 34 × 11 và 87 × 11?",
    "Tách hai chữ số ra, viết tổng của chúng vào giữa.",
    "34 × 11: 3 + 4 = 7, viết 7 vào giữa được 374. Nếu tổng từ 10 trở lên thì nhớ 1 sang trái: 87 × 11 có 8 + 7 = 15, viết 5 vào giữa và cộng 1 vào 8, được 957.");
  tip("tr-square5", "math", "Mẹo tính nhẩm", "Bình phương số có tận cùng là 5",
    "Có cách nào tính 35² hay 6,5² trong đầu không?",
    "Lấy phần đứng trước số 5 nhân với số liền sau nó, rồi viết 25 vào cuối.",
    "35²: 3 × 4 = 12, viết thêm 25 được 1225. Với 6,5²: tính 65² có 6 × 7 = 42, được 4225, rồi lùi dấu phẩy hai chữ số thành 42,25.");
  tip("tr-compare-pow", "math", "Mẹo giải nhanh", "So sánh hai lũy thừa khổng lồ",
    "Số nào lớn hơn: 2³⁰ hay 3²⁰?",
    "3²⁰ lớn hơn. Hãy đưa cả hai về cùng số mũ.",
    "30 và 20 cùng chia hết cho 10, nên 2³⁰ = (2³)¹⁰ = 8¹⁰ và 3²⁰ = (3²)¹⁰ = 9¹⁰. Vì 8 < 9 nên 8¹⁰ < 9¹⁰.");
  tip("tr-tri-ineq", "math", "Mẹo giải nhanh", "Ba độ dài có ghép được thành tam giác?",
    "Bất đẳng thức tam giác có tới ba điều kiện. Làm sao chỉ cần kiểm tra một lần?",
    "Chỉ so tổng hai cạnh ngắn với cạnh dài nhất.",
    "Ba độ dài 5, 7, 10: 5 + 7 = 12 > 10 nên ghép được. Ba độ dài 3, 4, 8: 3 + 4 = 7 < 8 nên không ghép được. Hai điều kiện còn lại luôn đúng, vì cạnh dài nhất cộng thêm một cạnh nữa chắc chắn lớn hơn cạnh kia.");
  tip("tr-recurring", "math", "Mẹo giải nhanh", "Đổi số thập phân tuần hoàn ra phân số",
    "Làm sao viết 0,(3) và 0,(27) thành phân số mà không phải đoán?",
    "Chu kì nằm ngay sau dấu phẩy: lấy chu kì làm tử, mẫu có bấy nhiêu chữ số 9.",
    "0,(3) = 3/9 = 1/3. Chu kì 27 có hai chữ số nên 0,(27) = 27/99 = 3/11. Thử lại bằng phép chia: 3 : 11 = 0,272727...");
  tip("tr-zfu", "math", "Mẹo ghi nhớ", "Ba chữ cái Z, F, U của hai đường thẳng song song",
    "So le trong, đồng vị, trong cùng phía: làm sao tìm nhanh trên hình?",
    "Tìm chữ Z cho so le trong, chữ F cho đồng vị, chữ U cho trong cùng phía.",
    "Khi hai đường thẳng song song: hai góc ở hai khuỷu chữ Z bằng nhau, hai góc nằm dưới hai nét ngang của chữ F bằng nhau, còn hai góc trong lòng chữ U có tổng 180°. Chữ có thể bị xoay hoặc lật ngược.");
  tip("tr-percent-swap", "math", "Mẹo tính nhẩm", "Đổi chỗ phần trăm cho dễ tính",
    "Tính nhẩm 16% của 25 hơi khó. Có cách nào dễ hơn?",
    "Đổi thành 25% của 16, được ngay 4.",
    "a% của b luôn bằng b% của a, vì cả hai đều bằng a × b : 100. Mà 25% chính là một phần tư, nên 25% của 16 là 16 : 4 = 4.");

  /* ---------- Mẹo và đố vui: KHTN ---------- */
  tip("tr-space-boom", "science", "Đố vui âm thanh", "Vụ nổ ngoài vũ trụ kêu to cỡ nào?",
    "Trong phim, tàu vũ trụ nổ nghe đùng đoàng. Nếu em đang bay cách đó 1 km ngoài không gian thì em nghe thấy gì?",
    "Không nghe thấy gì cả, chỉ nhìn thấy ánh sáng.",
    "Âm truyền nhờ các hạt của chất rắn, lỏng, khí dao động. Khoảng không ngoài vũ trụ gần như là chân không nên âm không truyền được. Ánh sáng thì truyền được trong chân không.");
  tip("tr-mirror-clock", "science", "Đố vui ánh sáng", "Đồng hồ trong gương",
    "Nhìn đồng hồ kim không có số qua gương treo tường, em thấy 3 giờ đúng. Thật ra lúc đó là mấy giờ?",
    "9 giờ đúng.",
    "Ảnh qua gương phẳng bị đổi trái thành phải. Kim giờ thật chỉ sang trái (số 9) thì trong gương lại chỉ sang phải, trông như số 3. Mẹo: lấy 12 giờ trừ đi giờ nhìn thấy: 12 − 3 = 9.");
  tip("tr-mirror-half", "science", "Đố vui ánh sáng", "Cần chiếc gương cao bao nhiêu?",
    "Bạn An cao 1,6 m muốn soi được từ đầu đến chân. Gương phẳng treo thẳng đứng phải cao ít nhất bao nhiêu?",
    "0,8 m, bằng nửa chiều cao, miễn là treo đúng vị trí.",
    "Tia sáng từ chân phản xạ tới mắt tại điểm nằm giữa độ cao của chân và mắt. Tia từ đỉnh đầu cũng vậy, tại điểm giữa đỉnh đầu và mắt. Khoảng cách hai điểm đó đúng bằng một nửa chiều cao, dù An đứng gần hay xa.");
  tip("tr-mosquito", "science", "Đố vui âm thanh", "Muỗi thì vo ve, bồ câu thì không",
    "Cả hai đều đập cánh khi bay. Vì sao em nghe tiếng muỗi vo ve mà không nghe tiếng vo ve từ cánh chim bồ câu?",
    "Vì cánh muỗi đập hàng trăm lần mỗi giây, còn cánh bồ câu chỉ đập vài lần mỗi giây.",
    "Tai người nghe được âm có tần số từ khoảng 20 Hz đến 20 000 Hz. Cánh muỗi dao động vài trăm Hz nên tạo ra âm cao nghe được. Cánh bồ câu dao động dưới 20 Hz, tai không nghe thành tiếng vo ve, chỉ có thể nghe tiếng phành phạch khi lông cánh va vào không khí.");
  tip("tr-diamond", "science", "Đố vui nguyên tố", "Họ hàng của ruột bút chì",
    "Ruột bút chì mềm và đen. Một loại đá quý cứng và trong suốt cũng được tạo từ đúng nguyên tố ấy. Đó là đá gì, nguyên tố gì?",
    "Kim cương, và nguyên tố carbon (C).",
    "Than chì trong ruột bút chì và kim cương đều là đơn chất của carbon. Chúng khác nhau vì các nguyên tử carbon liên kết với nhau theo cách khác nhau. Ruột bút chì thật còn trộn thêm đất sét.");
  tip("tr-water-fire", "science", "Đố vui hợp chất", "Hai chất khí hợp lại thành thứ dập lửa",
    "Một khí cháy được, một khí giúp sự cháy. Hai nguyên tố ấy liên kết với nhau lại tạo ra chất dùng để dập lửa. Chất gì?",
    "Nước, H₂O.",
    "Hydrogen cháy được, oxygen duy trì sự cháy, nhưng nước lại không cháy. Hợp chất có tính chất khác hẳn các đơn chất tạo ra nó.");
  tip("tr-impossible-avg", "science", "Đố vui tốc độ", "Đi bù có kịp không?",
    "Đoạn đường dài 2 km. Ki-lô-mét đầu xe chạy 30 km/h. Ki-lô-mét sau phải chạy bao nhiêu để tốc độ trung bình cả đoạn là 60 km/h?",
    "Không thể được, dù chạy nhanh đến mấy.",
    "Muốn trung bình 60 km/h thì 2 km phải đi hết trong 2 phút. Nhưng riêng ki-lô-mét đầu với 30 km/h đã mất đúng 2 phút rồi, không còn giây nào cho ki-lô-mét sau.");
  tip("tr-which-magnet", "science", "Đố vui nam châm", "Thanh nào là nam châm?",
    "Có hai thanh giống hệt nhau, một thanh sắt và một thanh nam châm. Không dùng thêm vật gì, làm sao phân biệt?",
    "Đưa đầu thanh này chạm vào giữa thanh kia.",
    "Nam châm thẳng hút mạnh nhất ở hai đầu và rất yếu ở chính giữa. Nếu thấy hút mạnh thì thanh đưa đầu vào là nam châm. Nếu gần như không hút thì thanh được chạm vào giữa mới là nam châm.");
  tip("tr-pot-side", "science", "Đố vui cây xanh", "Chậu cây bị đổ nằm ngang",
    "Một chậu cây non bị đổ nằm ngang trong phòng tối suốt mấy ngày. Ngọn cây và rễ cây sẽ mọc về đâu?",
    "Ngọn cong lên trên, rễ cong xuống dưới.",
    "Trong phòng tối không có ánh sáng dẫn hướng, nhưng cây vẫn cảm nhận được trọng lực. Rễ mọc theo chiều trọng lực, thân mọc ngược chiều trọng lực. Đó là tính hướng đất (hướng trọng lực).");
  tip("tr-pne", "science", "Mẹo ghi nhớ", "Nhìn chữ cái đầu là nhớ hạt nào mang điện gì",
    "Proton, neutron, electron: hạt nào dương, hạt nào âm, hạt nào không mang điện?",
    "P là Plus (+), N là Neutral (trung hòa), còn lại electron mang điện âm (−).",
    "Proton và neutron ở trong hạt nhân, electron chuyển động quanh hạt nhân. Nguyên tử trung hòa về điện vì số proton bằng số electron.");
  tip("tr-288", "science", "Mẹo ghi nhớ", "Xếp electron vào lớp bằng dãy 2, 8, 8",
    "Làm sao xếp nhanh electron của 20 nguyên tố đầu vào các lớp?",
    "Lấp từ trong ra ngoài: lớp 1 tối đa 2, lớp 2 tối đa 8, lớp 3 nhận 8 rồi mới sang lớp 4.",
    "Natri có 11 electron: 2, 8, 1. Có 3 lớp nên ở chu kì 3, lớp ngoài cùng có 1 electron nên ở nhóm IA. Calcium có 20 electron: 2, 8, 8, 2, nên ở chu kì 4, nhóm IIA.");
  tip("tr-honc", "science", "Mẹo ghi nhớ", "Bốn chữ HONC, bốn hóa trị 1, 2, 3, 4",
    "Có mẹo nào nhớ hóa trị thường gặp của bốn nguyên tố H, O, N, C không?",
    "Đọc theo thứ tự H, O, N, C rồi đếm I, II, III, IV.",
    "Kiểm tra bằng công thức quen: H₂O có O hóa trị II, NH₃ (ammonia) có N hóa trị III, CH₄ (methane) có C hóa trị IV. Lưu ý N và C còn có hóa trị khác, ví dụ C hóa trị II trong CO.");
  tip("tr-loud-high", "science", "Mẹo ghi nhớ", "Âm to và âm cao khác nhau thế nào",
    "Biên độ và tần số, cái nào quyết định âm to, cái nào quyết định âm cao?",
    "“Biên thì to, tần thì cao”: biên độ lớn thì âm to, tần số lớn thì âm cao.",
    "Gảy mạnh một dây đàn: dây rung rộng hơn, âm to hơn nhưng vẫn là nốt cũ. Vặn dây căng hơn: dây rung nhanh hơn, âm cao hơn. Tiếng muỗi cao mà nhỏ, tiếng trống trầm mà to.");
  tip("tr-two-i", "science", "Mẹo giải nhanh", "Tính góc giữa tia tới và tia phản xạ",
    "Tia tới tạo với mặt gương phẳng góc 30°. Góc giữa tia tới và tia phản xạ là bao nhiêu?",
    "120°. Tìm góc tới trước, rồi nhân đôi.",
    "Góc tới i = 90° − 30° = 60°. Góc phản xạ bằng góc tới nên góc giữa hai tia là 2 × 60° = 120°. Cách kiểm tra: 30° + 120° + 30° = 180°, đúng bằng góc bẹt của mặt gương.");
  tip("tr-photo-resp", "science", "Mẹo ghi nhớ", "Học một phương trình, được hai",
    "Phương trình quang hợp và hô hấp tế bào dễ lẫn. Nhớ thế nào cho gọn?",
    "Nhớ quang hợp, rồi đọc ngược lại là hô hấp.",
    "Quang hợp: carbon dioxide + nước → glucose + oxygen, cần ánh sáng và diệp lục. Hô hấp tế bào: glucose + oxygen → carbon dioxide + nước, giải phóng năng lượng. Chất tham gia của quá trình này là sản phẩm của quá trình kia.");
  tip("tr-pollen", "science", "Mẹo ghi nhớ", "Từ hoa thành quả: ai biến thành gì?",
    "Thụ phấn, thụ tinh, noãn, bầu nhụy: thứ tự ra sao và cuối cùng thành gì?",
    "Phấn đến trước, tinh diễn ra sau. Noãn thành hạt, bầu thành quả.",
    "Thụ phấn là hạt phấn rơi lên đầu nhụy. Thụ tinh là giao tử đực kết hợp với giao tử cái (trứng) bên trong noãn. Nhớ theo vị trí: noãn nằm trong bầu, cũng như hạt nằm trong quả.");
  tip("tr-molmass", "science", "Mẹo giải nhanh", "Tính khối lượng phân tử không sót nguyên tử",
    "Tính khối lượng phân tử của CaCO₃ thế nào để khỏi nhầm?",
    "Viết từng nguyên tố một dòng: số nguyên tử nhân khối lượng nguyên tử, rồi cộng lại.",
    "CaCO₃: Ca là 1 × 40 = 40, C là 1 × 12 = 12, O là 3 × 16 = 48. Tổng 40 + 12 + 48 = 100 amu. Chỉ số 3 chỉ thuộc về O đứng ngay trước nó, không thuộc về C.");
  tip("tr-graph", "science", "Mẹo giải nhanh", "Đọc đồ thị quãng đường, thời gian trong 3 giây",
    "Nhìn đồ thị quãng đường theo thời gian, làm sao biết ngay xe nào nhanh, lúc nào xe đứng yên?",
    "Đoạn dốc hơn là đi nhanh hơn, đoạn nằm ngang là đứng yên.",
    "Đoạn nằm ngang nghĩa là thời gian vẫn trôi mà quãng đường không đổi. Để tính tốc độ một đoạn, lấy quãng đường tăng thêm chia cho thời gian của đoạn đó. Nếu quãng đường tăng từ 10 km lên 40 km trong 1 giờ thì tốc độ là 30 km/h.");

  /* ---------- Mẹo và đố vui: Tiếng Anh ---------- */
  tip("tr-e-clock", "english", "Đố vui tiếng Anh", "Có tay mà không vỗ được",
    "<b>What has hands but can’t clap?</b> (Cái gì có “tay” mà không vỗ tay được?)",
    "A clock (cái đồng hồ).",
    "Kim đồng hồ trong tiếng Anh gọi là <b>hand</b>: the hour hand là kim giờ, the minute hand là kim phút. Câu đố chơi trên hai nghĩa “bàn tay” và “kim đồng hồ”.");
  tip("tr-e-towel", "english", "Đố vui tiếng Anh", "Càng lau khô càng ướt",
    "<b>What gets wetter the more it dries?</b> (Cái gì càng làm khô lại càng ướt?)",
    "A towel (cái khăn tắm).",
    "<b>Dry</b> vừa là tính từ “khô”, vừa là động từ “lau khô”. Khăn lau khô thứ khác nên tự nó ướt dần. Câu này còn có mẫu the more..., tức là “càng...”.");
  tip("tr-e-piano", "english", "Đố vui tiếng Anh", "Nhiều chìa mà không mở được cửa",
    "<b>What has many keys but can’t open a door?</b> (Cái gì có nhiều “key” mà không mở được cửa?)",
    "A piano (đàn piano).",
    "<b>Key</b> có nhiều nghĩa: chìa khóa, phím đàn, phím máy tính, và cả “đáp án” trong answer key. Đáp án a keyboard (bàn phím) cũng được tính là đúng.");
  tip("tr-e-shorter", "english", "Đố vui chơi chữ", "Thêm chữ mà lại ngắn hơn",
    "<b>Which word becomes shorter when you add two letters to it?</b> (Từ nào thêm hai chữ cái thì trở thành “ngắn hơn”?)",
    "Short: thêm -er thành shorter.",
    "Từ dài thêm hai chữ cái nhưng nghĩa lại là “ngắn hơn”. Tính từ ngắn thêm -er khi so sánh hơn: short, <b>shorter</b>; tall, <b>taller</b>.");
  tip("tr-e-letter-m", "english", "Đố vui chơi chữ", "Một lần trong một phút, hai lần trong khoảnh khắc",
    "<b>What comes once in a minute, twice in a moment, but never in a thousand years?</b> (Cái gì đến một lần trong a minute, hai lần trong a moment, mà không bao giờ có trong a thousand years?)",
    "The letter M (chữ cái M).",
    "Đừng nghĩ về thời gian, hãy đếm chữ cái: <b>m</b>inute có một chữ m, <b>m</b>o<b>m</b>ent có hai, còn a thousand years không có chữ m nào. <b>Once</b> là một lần, <b>twice</b> là hai lần, từ ba trở đi nói three times.");
  tip("tr-e-28days", "english", "Đố vui mẹo", "Tháng nào có 28 ngày?",
    "<b>How many months have 28 days?</b> (Có bao nhiêu tháng có 28 ngày?)",
    "All twelve months (cả 12 tháng).",
    "Tháng nào cũng có ngày 28. Câu hỏi không nói <b>only</b> 28 days (chỉ 28 ngày). Trong tiếng Anh, thiếu một chữ only là nghĩa khác hẳn, nên đọc đề phải kĩ.");
  tip("tr-e-teapot", "english", "Đố vui chơi chữ", "Bắt đầu bằng T, kết thúc bằng T, bên trong có T",
    "<b>What starts with T, ends with T, and has T in it?</b>",
    "A teapot (ấm trà).",
    "Chữ cái <b>T</b> và từ <b>tea</b> (trà) đọc giống hệt nhau: /tiː/. Vậy teapot bắt đầu bằng t, kết thúc bằng t, và bên trong có... trà. Những từ đọc giống nhau mà nghĩa khác nhau gọi là <b>homophones</b>.");
  tip("tr-e-wrong", "english", "Đố vui mẹo", "Từ nào trong từ điển cũng viết “sai”?",
    "<b>Which word is spelled wrong in every dictionary?</b>",
    "Chính là từ “wrong”.",
    "Câu hỏi có thể hiểu là “từ nào được viết là w-r-o-n-g?”. Nhân tiện nhớ luôn: chữ <b>w</b> trong <b>wr-</b> là chữ câm, như <b>write</b>, <b>wrist</b>, <b>wrong</b> đều đọc bắt đầu bằng /r/.");
  tip("tr-e-queue", "english", "Đố vui phát âm", "Bỏ đi bốn chữ cái mà đọc vẫn y nguyên",
    "<b>Which five-letter word sounds the same when you take away its last four letters?</b> (Từ năm chữ cái nào bỏ bốn chữ cuối mà đọc vẫn không đổi?)",
    "Queue (hàng người chờ).",
    "<b>Queue</b> đọc là /kjuː/, giống hệt tên chữ cái <b>Q</b>. Bốn chữ u, e, u, e như đang xếp hàng chờ sau lưng Q. Người Anh nói <b>stand in a queue</b>, người Mỹ nói <b>stand in line</b>.");
  tip("tr-e-flies", "english", "Đố vui tiếng Anh", "Bốn bánh và biết... flies",
    "<b>What has four wheels and flies?</b> (Cái gì có bốn bánh và flies?)",
    "A garbage truck (xe chở rác).",
    "Em tưởng <b>flies</b> là động từ “bay” ư? Ở đây nó là danh từ số nhiều của <b>fly</b>, con ruồi. Xe rác có bốn bánh và có ruồi! Người Anh gọi rác là <b>rubbish</b>, người Mỹ gọi là <b>garbage</b>.");
  tip("tr-e-789", "english", "Đố vui phát âm", "Vì sao số 6 sợ số 7?",
    "<b>Why is six afraid of seven?</b>",
    "Because seven eight nine!",
    "Số <b>eight</b> đọc là /eɪt/, giống hệt <b>ate</b> (đã ăn). Nghe lên thành “seven ate nine”: số 7 đã ăn thịt số 9! <b>Ate</b> là quá khứ của <b>eat</b>. Ở Anh nhiều người còn đọc ate là /et/.");
  tip("tr-e-listen", "english", "Đố vui xếp chữ", "Đảo chữ của LISTEN",
    "Xếp lại đúng sáu chữ cái của <b>LISTEN</b> (lắng nghe) thành một từ khác, chỉ điều em cần làm khi lắng nghe.",
    "Silent (im lặng).",
    "Hai từ dùng cùng sáu chữ cái e, i, l, n, s, t gọi là <b>anagrams</b>. Chữ <b>t</b> trong listen là chữ câm, đọc /ˈlɪsn/, còn silent đọc đủ chữ t: /ˈsaɪlənt/. Thử thêm: <b>heart</b> đảo thành <b>earth</b>.");
  tip("tr-e-startling", "english", "Đố vui xếp chữ", "Từ chín chữ cái bỏ dần vẫn có nghĩa",
    "Từ <b>startling</b> (gây giật mình) có 9 chữ cái. Mỗi lần bỏ đi một chữ sao cho vẫn là một từ có nghĩa, tới khi còn một chữ. Em làm được không?",
    "startling, starting, staring, string, sting, sing, sin, in, I.",
    "Lần lượt bỏ l, t, a, r, t, g, s, n. Nghĩa: gây giật mình, đang bắt đầu, đang nhìn chằm chằm, sợi dây, đốt (ong, kiến), hát, tội lỗi, trong, tôi.");
  tip("tr-e-alphabet", "english", "Đố vui mẹo", "Có bao nhiêu chữ cái trong “the alphabet”?",
    "<b>How many letters are there in “the alphabet”?</b> Khoan trả lời 26!",
    "11 chữ cái.",
    "Có dấu ngoặc kép, nên ta đếm chữ cái của cụm từ ấy: t-h-e có 3 chữ, a-l-p-h-a-b-e-t có 8 chữ, tổng 11. Nếu hỏi về bảng chữ cái tiếng Anh thì mới là 26.");
  tip("tr-e-ed", "english", "Mẹo phát âm", "Đọc đuôi -ed bằng cách sờ cổ họng",
    "Đuôi -ed có ba cách đọc: /t/, /d/, /ɪd/. Làm sao biết đọc cách nào?",
    "Kết thúc bằng âm t hoặc d thì đọc /ɪd/. Còn lại: cổ họng không rung thì /t/, có rung thì /d/.",
    "Đặt tay lên cổ và đọc âm cuối của động từ gốc. Không rung: <b>helped, watched, laughed</b> đọc /t/. Có rung: <b>played, cleaned, loved</b> đọc /d/. Âm cuối t hoặc d: <b>wanted, needed</b> đọc /ɪd/. Xét âm đọc chứ không xét chữ viết: laugh kết thúc bằng âm /f/.");
  tip("tr-e-s", "english", "Mẹo phát âm", "Ba cách đọc đuôi -s và -es",
    "Vì sao <b>books</b>, <b>pens</b> và <b>boxes</b> có đuôi đọc khác nhau?",
    "Sau âm “xì” đọc /ɪz/; còn lại, sau âm không rung đọc /s/, sau âm rung đọc /z/.",
    "Âm “xì” là /s/, /z/, /ʃ/, /tʃ/, /ʒ/, /dʒ/: <b>boxes, watches, oranges</b> đọc /ɪz/. Sau /p/, /t/, /k/, /f/, /θ/: <b>maps, cats, books</b> đọc /s/. Các âm còn lại, gồm mọi nguyên âm: <b>pens, dogs, trees</b> đọc /z/.");
  tip("tr-e-inonat", "english", "Mẹo ngữ pháp", "Cái phễu IN, ON, AT cho thời gian",
    "Dùng in, on hay at trước tháng, thứ và giờ?",
    "Càng cụ thể càng đi xuống đáy phễu: IN (rộng), ON (ngày), AT (giờ).",
    "<b>in</b> 2026, <b>in</b> May, <b>in</b> summer; <b>on</b> Monday, <b>on</b> 2nd September; <b>at</b> 7 o’clock, <b>at</b> noon. Phải nhớ riêng: <b>in</b> the morning nhưng <b>at</b> night, còn <b>on</b> Sunday morning vì đã có tên ngày.");
  tip("tr-e-aan", "english", "Mẹo ngữ pháp", "Chọn a hay an bằng tai, không bằng mắt",
    "Vì sao nói <b>an hour</b> mà lại nói <b>a university</b>?",
    "Xét âm đầu tiên khi đọc: nguyên âm thì dùng an, phụ âm thì dùng a.",
    "<b>Hour</b> có h câm, đọc /ˈaʊə/ nên dùng an. <b>University</b> bắt đầu bằng âm /j/ giống chữ y trong yes, là phụ âm, nên dùng a. Tương tự: <b>an</b> honest boy, <b>a</b> uniform, <b>a</b> European country.");
  tip("tr-e-although", "english", "Mẹo ngữ pháp", "Although và however: nhìn dấu phẩy và dấu chấm",
    "Cả hai đều nói về điều trái ngược. Khi nào dùng từ nào?",
    "Although nối hai vế trong một câu; however thường mở đầu câu mới và có dấu phẩy theo sau.",
    "<b>Although</b> it was raining, we played football. / It was raining. <b>However</b>, we played football. Một mẹo nữa: đã có although thì không thêm but, dù tiếng Việt nói “tuy... nhưng...”.");
  tip("tr-e-someany", "english", "Mẹo ngữ pháp", "Some hay any?",
    "Bao giờ dùng some, bao giờ dùng any?",
    "Câu khẳng định thường dùng some; câu phủ định và câu hỏi thường dùng any.",
    "I have <b>some</b> milk. I don’t have <b>any</b> milk. Do you have <b>any</b> milk? Ngoại lệ hay gặp: khi mời hoặc xin lịch sự thì câu hỏi dùng some: Would you like <b>some</b> tea? Can I have <b>some</b> water?");
  tip("tr-e-double", "english", "Mẹo chính tả", "Khi nào gấp đôi phụ âm cuối?",
    "Vì sao viết <b>stopping, running</b> mà lại viết <b>reading, visiting</b>?",
    "Từ một âm tiết, có đúng một nguyên âm rồi một phụ âm ở cuối thì gấp đôi phụ âm.",
    "<b>Stop, run, swim</b> khớp mẫu nên thành stopping, running, swimming. <b>Read</b> có hai chữ nguyên âm nên không gấp. <b>Visit</b> có hai âm tiết và trọng âm rơi vào âm đầu nên không gấp. Không bao giờ gấp đôi w, x, y: <b>playing, fixing</b>.");
  tip("tr-e-yies", "english", "Mẹo chính tả", "Chữ y đổi hay giữ?",
    "Vì sao <b>study</b> thành <b>studies</b> mà <b>play</b> chỉ thành <b>plays</b>?",
    "Nhìn chữ đứng ngay trước y: phụ âm thì đổi y thành ies, nguyên âm thì chỉ thêm s.",
    "Trước y là phụ âm: stu<b>d</b>y, studies; f<b>l</b>y, flies; ci<b>t</b>y, cities. Trước y là a, e, o, u: pl<b>a</b>y, plays; k<b>e</b>y, keys; b<b>o</b>y, boys. Tên người thì không đổi: the Kennedys.");
  tip("tr-e-record", "english", "Mẹo phát âm", "Một từ, hai trọng âm, hai nghĩa",
    "Từ <b>record</b> khi là danh từ và khi là động từ đọc khác nhau. Khác ở đâu?",
    "Danh từ thường nhấn âm đầu, động từ thường nhấn âm sau.",
    "a <b>RE</b>cord (kỉ lục, đĩa nhạc) nhưng to re<b>CORD</b> (ghi âm). Tương tự: a <b>PRE</b>sent (món quà) và to pre<b>SENT</b> (trình bày). Không phải từ nào cũng vậy: <b>answer</b> và <b>visit</b> luôn nhấn âm đầu.");
  tip("tr-e-fulless", "english", "Mẹo từ vựng", "Đuôi -ful là đầy, đuôi -less là thiếu",
    "Biết một từ <b>care</b>, làm sao đoán được <b>careful</b> và <b>careless</b>?",
    "-ful là “có nhiều”, -less là “không có”.",
    "<b>careful</b> cẩn thận, <b>careless</b> bất cẩn; <b>useful</b> hữu ích, <b>useless</b> vô dụng; <b>colourful</b> nhiều màu, <b>colourless</b> không màu. Coi chừng <b>priceless</b>: không phải “vô giá trị” mà là “vô giá”, quý đến mức không định giá được.");
  tip("tr-e-because", "english", "Mẹo chính tả", "Bảy con voi giúp em viết đúng because",
    "Because hay bị viết sai thành “becuase”. Nhớ thứ tự chữ cái thế nào?",
    "Big Elephants Can Always Understand Small Elephants.",
    "Chữ cái đầu của bảy từ ghép lại đúng thành B-E-C-A-U-S-E. Câu này nghĩa là “voi to luôn hiểu được voi nhỏ”. Em có thể tự đặt câu cho những từ mình hay viết sai.");
  tip("tr-e-dessert", "english", "Mẹo chính tả", "Desert và dessert: món nào có hai chữ s?",
    "Một từ là sa mạc, một từ là món tráng miệng. Làm sao khỏi nhầm?",
    "Dessert có hai chữ s vì đồ ngọt ai cũng muốn ăn thêm phần thứ hai.",
    "<b>Desert</b> /ˈdezət/ là sa mạc, nhấn âm đầu. <b>Dessert</b> /dɪˈzɜːt/ là món tráng miệng, nhấn âm sau. Viết nhầm một chữ s là mời bạn ăn... sa mạc đấy!");
  tip("tr-e-teen", "english", "Mẹo phát âm", "Nghe 13 hay 30?",
    "<b>Thirteen</b> và <b>thirty</b> nghe rất giống nhau. Phân biệt bằng cách nào?",
    "Nghe chỗ nhấn: thirTEEN nhấn và kéo dài âm sau, THIRty nhấn âm đầu.",
    "Các số đuôi -teen kết thúc bằng âm /iːn/ dài và có âm n. Các số đuôi -ty kết thúc bằng âm ngắn /ti/. Khi đọc số điện thoại hay giá tiền mà sợ nhầm, người bản xứ nói rõ từng chữ số: one three hoặc three zero.");
  tip("tr-e-plural", "english", "Mẹo từ vựng", "Những số nhiều không chịu thêm -s",
    "Vì sao không có “foots”, “tooths” hay “mouses” (con chuột)?",
    "Chúng đổi nguyên âm ở giữa thay vì thêm s.",
    "oo thành ee: f<b>oo</b>t, f<b>ee</b>t; t<b>oo</b>th, t<b>ee</b>th; g<b>oo</b>se, g<b>ee</b>se. Đổi kiểu khác: man, men; woman, women; mouse, mice; child, children. Đừng suy diễn: book vẫn là books, house vẫn là houses.");
  tip("tr-e-tooeither", "english", "Mẹo giao tiếp", "“Tớ cũng vậy” có hai cách nói",
    "Bạn nói “I like music” và bạn khác nói “I don’t like fish”. Muốn nói “tớ cũng vậy” thì dùng too hay either?",
    "Câu khẳng định dùng too, câu phủ định dùng either.",
    "I like music, <b>too</b>. I don’t like fish, <b>either</b>. Nói ngắn hơn: <b>Me too!</b> cho câu khẳng định và <b>Me neither!</b> cho câu phủ định.");

  /* ---------- Tình huống thực tế: Toán ---------- */
  real("rl-map", "math", "Toán 7 · Tỉ lệ thức", "Đo trên bản đồ 4 cm, ngoài đời đi bao xa?",
    "Nhóm em chuẩn bị đi dã ngoại. Trên bản đồ tỉ lệ 1 : 50 000, từ trường tới khu cắm trại đo được 4 cm.",
    "Tỉ lệ 1 : 50 000 nghĩa là 1 cm trên bản đồ ứng với 50 000 cm = 500 m ngoài đời. Vậy quãng đường là 4 × 500 = 2 000 m = 2 km.",
    "Đổi 1 cm trên bản đồ ra mét trước, rồi mới nhân. Cách này ít nhầm số 0 hơn là nhân thẳng với 50 000.");
  real("rl-truss", "math", "Toán 7 · Tam giác bằng nhau", "Vì sao cầu, cần cẩu và mái nhà đầy hình tam giác?",
    "Nhìn khung cầu thép hay cần cẩu tháp, em thấy các thanh thép ghép thành rất nhiều tam giác, hiếm khi để hình chữ nhật trống.",
    "Theo trường hợp cạnh – cạnh – cạnh, biết ba cạnh thì tam giác có hình dạng cố định, không thể xô lệch. Hình chữ nhật thì khác: giữ nguyên bốn cạnh vẫn bị đẩy nghiêng thành hình bình hành.",
    "Giá sách ở nhà bị lung lay? Đóng thêm một thanh chéo để chia khung thành hai tam giác là nó vững lại.");
  real("rl-taxi", "math", "Toán 7 · Biểu thức đại số", "Nhẩm trước tiền taxi bằng một biểu thức",
    "Giả sử một hãng taxi tính 12 000 đồng khi mở cửa, sau đó 15 000 đồng cho mỗi ki-lô-mét.",
    "Đi x km thì phải trả 12 000 + 15 000x (đồng). Với x = 8, số tiền là 12 000 + 15 000 × 8 = 132 000 đồng. Đây là đa thức một biến bậc 1, có hệ số tự do 12 000 chính là tiền mở cửa.",
    "Viết biểu thức một lần rồi chỉ cần thay x. Em có thể so hai hãng xe bằng cách thay cùng một x vào hai biểu thức.");
  real("rl-rain", "math", "Toán 7 · Xác suất", "Dự báo mưa 70% mà trời vẫn nắng, dự báo có sai không?",
    "App thời tiết báo khả năng mưa 70%. Em mang áo mưa cả ngày mà không có giọt nào.",
    "Xác suất 70% không phải lời hứa chắc chắn. Nó nghĩa là trong nhiều ngày có điều kiện tương tự, khoảng 7 trên 10 ngày có mưa, còn 3 ngày không mưa. Hôm nay có thể rơi vào 3 ngày đó.",
    "Muốn biết dự báo có tốt hay không, phải xem nhiều ngày, không thể kết luận từ một ngày.");
  real("rl-shortest", "math", "Toán 7 · Đường vuông góc", "Đi qua đường thế nào là ngắn nhất?",
    "Nhiều bạn băng chéo qua đường vì tưởng nhanh hơn. Thật ra khi đi chéo, em ở dưới lòng đường lâu hơn.",
    "Trong các đoạn thẳng nối một điểm với một đường thẳng, đoạn vuông góc là ngắn nhất. Đi thẳng góc sang lề bên kia nghĩa là quãng đường trên mặt đường, và thời gian gặp xe cộ, đều ít nhất.",
    "Sang đường ở vạch kẻ cho người đi bộ, đi thẳng góc, không băng chéo.");
  real("rl-cleanup", "math", "Toán 7 · Tỉ lệ nghịch", "Thêm hai bạn trực nhật thì xong sớm bao nhiêu?",
    "Tổ em có 6 bạn dọn sân mất 40 phút. Hôm nay có thêm 2 bạn cùng làm, giả sử ai cũng làm nhanh như nhau.",
    "Số người và thời gian tỉ lệ nghịch nên tích không đổi: 6 × 40 = 240. Với 8 bạn, thời gian là 240 : 8 = 30 phút, xong sớm hơn 10 phút.",
    "Người tăng thì thời gian giảm, nhưng tích giữ nguyên. Tuy vậy đừng thêm quá đông: sân chật, chổi thiếu thì công thức không còn đúng.");

  /* ---------- Tình huống thực tế: KHTN ---------- */
  real("rl-fridge-veg", "science", "Sinh học · Hô hấp tế bào", "Vì sao rau để tủ lạnh tươi lâu hơn?",
    "Bó rau cải để trên bàn bếp một ngày đã vàng héo, còn bó để ngăn mát thì mấy hôm sau vẫn xanh.",
    "Rau hái rồi vẫn sống và vẫn hô hấp, tức là tiêu dần chất hữu cơ dự trữ. Nhiệt độ thấp làm hô hấp tế bào chậm lại, đồng thời vi khuẩn và nấm cũng phát triển chậm hơn.",
    "Để rau ở ngăn mát, không để ngăn đá: nước trong tế bào đóng băng sẽ làm hỏng tế bào, rau rã đông bị nhũn.");
  real("rl-crane", "science", "Vật lí · Nam châm điện", "Cần cẩu nhấc cả đống sắt vụn mà không cần móc",
    "Ở bãi phế liệu, một đĩa tròn hạ xuống đống sắt vụn, nhấc bổng lên, rồi thả rơi đúng chỗ.",
    "Đĩa đó là nam châm điện: cuộn dây quấn quanh lõi sắt. Có dòng điện thì nó hút sắt thép, ngắt điện thì từ trường gần như mất và sắt rơi xuống. Nam châm vĩnh cửu không tắt được như vậy.",
    "Nam châm điện còn giúp tách sắt thép ra khỏi nhôm, đồng và nhựa khi tái chế rác, vì ba loại này không bị hút.");
  real("rl-prune", "science", "Sinh học · Sinh trưởng", "Vì sao bà ngắt ngọn bầu, ngọn bí?",
    "Giàn bí đang vươn dài thì bà lại ngắt ngọn. Tưởng cây sẽ hỏng, ai ngờ ít hôm sau nó đâm thêm nhiều nhánh.",
    "Ngọn cây có mô phân sinh đỉnh giúp thân dài ra và tạo chất kìm hãm chồi bên. Khi mất ngọn, chồi bên phát triển thành nhánh mới, cây có thêm hoa, thêm quả.",
    "Cây lấy hoa, quả hoặc lá thì bấm ngọn. Cây lấy gỗ thì ngược lại: giữ ngọn và tỉa cành để thân cao, thẳng.");
  real("rl-earphone", "science", "Vật lí · Độ to của âm", "Đeo tai nghe thế nào để không hỏng tai?",
    "Trên xe buýt ồn, em vặn nhạc to để át tiếng xe. Tháo tai nghe ra thì tai ù một lúc lâu.",
    "Âm càng to thì biên độ dao động truyền vào tai càng lớn. Nghe to trong thời gian dài làm hỏng các tế bào nghe ở tai trong, và chúng không mọc lại được. Tiếng ù là dấu hiệu tai đã bị quá sức.",
    "Để âm lượng không quá 60% mức lớn nhất, nghe chừng một tiếng thì cho tai nghỉ. Nếu người bên cạnh nghe được nhạc của em thì đã quá to.");

  /* ---------- Tình huống thực tế: Tiếng Anh ---------- */
  real("rl-e-signs", "english", "Tiếng Anh · Biển báo", "Ở sân bay và trung tâm thương mại, những chữ này nghĩa là gì?",
    "Em đi cùng bố mẹ ở sân bay, xung quanh toàn biển tiếng Anh và cả nhà nhờ em đọc giúp.",
    "<b>Exit</b>: lối ra. <b>No entry</b>: cấm vào. <b>Staff only</b>: chỉ dành cho nhân viên. <b>Restroom</b> hoặc <b>Toilet</b>: nhà vệ sinh. <b>Caution: wet floor</b>: cẩn thận sàn ướt. <b>Out of order</b>: đang hỏng.",
    "Out of order không phải “hết hàng để đặt”. Hết hàng là <b>out of stock</b> hoặc <b>sold out</b>.");
  real("rl-e-food-label", "english", "Tiếng Anh · Nhãn thực phẩm", "Use by và Best before khác nhau ở đâu?",
    "Em cầm hộp sữa nhập khẩu có dòng Use by, còn gói bánh lại ghi Best before.",
    "<b>Use by</b> là hạn an toàn: qua ngày đó thì không dùng nữa. <b>Best before</b> là hạn ngon nhất: qua ngày đó có thể kém giòn, kém thơm. Vài từ khác nên biết: <b>ingredients</b> thành phần, <b>contains milk</b> có chứa sữa, <b>keep refrigerated</b> giữ lạnh.",
    "Ai bị dị ứng thì tìm dòng <b>contains</b> và <b>may contain</b> (có thể chứa) trước khi ăn.");
  real("rl-e-order", "english", "Tiếng Anh · Gọi món", "Gọi món mà không bị nghe như ra lệnh",
    "Vào quán, nếu nói “Give me a pizza” thì người bán vẫn hiểu, nhưng nghe khá cộc.",
    "Hãy nói <b>Can I have a pizza, please?</b> hoặc <b>I’d like a pizza, please.</b> Hỏi giá: <b>How much is it?</b> cho một món, <b>How much are they?</b> cho nhiều món. Xin hóa đơn: <b>Can I have the bill, please?</b>",
    "Chỉ thêm <b>please</b> và đổi câu mệnh lệnh thành câu hỏi là đã lịch sự hơn hẳn.");
  real("rl-e-directions", "english", "Tiếng Anh · Chỉ đường", "Khách nước ngoài hỏi đường, trả lời sao?",
    "Một du khách hỏi em: “Excuse me, how can I get to the museum?”",
    "Dùng ba mảnh ghép: <b>Go straight</b> (đi thẳng), <b>Turn left / Turn right at the traffic lights</b> (rẽ trái, rẽ phải ở đèn giao thông), <b>It’s next to / opposite the bank</b> (nó ở cạnh, đối diện ngân hàng). Ví dụ: Go straight, then turn left. It’s opposite the park.",
    "Không biết đường thì nói: <b>Sorry, I’m not sure.</b> Đi cùng người lớn, chỉ đường tại chỗ, đừng tự dẫn người lạ đi.");
  real("rl-e-date", "english", "Tiếng Anh · Ngày tháng", "04.05.2026 là ngày nào?",
    "Bạn qua thư ở Mỹ hẹn gọi video vào 04.05.2026. Em chờ đến ngày 4 tháng 5 thì đã lỡ hẹn gần một tháng.",
    "Người Anh viết ngày trước, tháng sau, giống Việt Nam. Người Mỹ viết tháng trước, ngày sau, nên với họ đó là ngày 5 tháng 4. Tiếng Anh viết đủ là <b>5 April 2026</b> (kiểu Anh) hoặc <b>April 5, 2026</b> (kiểu Mỹ).",
    "Hẹn với người nước ngoài thì viết tháng bằng chữ, không bao giờ nhầm.");
  real("rl-e-form", "english", "Tiếng Anh · Điền tên", "First name là họ hay là tên?",
    "Bạn Nguyễn Minh Anh đăng ký một cuộc thi quốc tế và gặp hai ô First name, Last name.",
    "<b>First name</b> (hay given name) là tên gọi. <b>Last name</b> (hay surname, family name) là họ. Người Việt viết họ trước nên dễ điền ngược. Đúng là: First name: Minh Anh. Last name: Nguyen.",
    "Mẹo nhớ: người Anh, Mỹ viết tên trước (first), họ sau cùng (last). Ô <b>Date of birth</b> là ngày sinh.");
  real("rl-e-ukus", "english", "Tiếng Anh · Anh và Mỹ", "Cùng một thứ, hai cách gọi",
    "Trong phim Mỹ, nhân vật gọi khoai tây chiên là fries, còn trong truyện Anh lại là chips.",
    "Anh và Mỹ: <b>chips</b> và <b>fries</b> (khoai tây chiên), <b>lift</b> và <b>elevator</b> (thang máy), <b>autumn</b> và <b>fall</b> (mùa thu), <b>trousers</b> và <b>pants</b> (quần dài), <b>colour</b> và <b>color</b> (màu sắc). Ở Anh, pants thường là quần lót!",
    "Cả hai đều đúng. Khi viết một bài, hãy chọn một kiểu và dùng cho cả bài.");
  real("rl-e-energy-label", "english", "Tiếng Anh · Đồ điện tử", "Những chữ trên máy và trong trò chơi",
    "Trên quạt, máy giặt, điện thoại và trò chơi của em có vô số chữ tiếng Anh quen mặt mà chưa chắc hiểu hết.",
    "<b>Power</b>: nguồn. <b>Settings</b>: cài đặt. <b>Update</b>: cập nhật. <b>Battery low</b>: pin yếu. <b>Turn on / Turn off</b>: bật, tắt. <b>Volume up / down</b>: tăng, giảm âm lượng. <b>Are you sure you want to delete?</b>: bạn có chắc muốn xóa không?",
    "Đổi ngôn ngữ một app quen thuộc sang tiếng Anh trong một tuần. Em đã biết nút nào ở đâu nên sẽ học từ rất nhanh.");

  /* ---------- Góc gỡ rối: Toán ---------- */
  fix("ts-neg-compare", "math", "So sánh số hữu tỉ âm", "Thấy 3/4 > 1/2 nên viết luôn -3/4 > -1/2",
    "Với số âm thì ngược lại: -3/4 < -1/2.",
    "Nghĩ tới trục số hoặc nhiệt độ: càng âm càng nằm bên trái, càng lạnh. −0,75 °C lạnh hơn −0,5 °C.");
  fix("ts-pow-div", "math", "Chia hai lũy thừa cùng cơ số", "Viết 2⁶ : 2² = 2³ vì lấy 6 : 2",
    "Chia hai lũy thừa cùng cơ số thì trừ số mũ: 2⁶ : 2² = 2⁴ = 16.",
    "Thử bằng số thật: 64 : 4 = 16, đúng bằng 2⁴. Còn 2³ chỉ bằng 8. Quên công thức thì viết ra: sáu số 2 bỏ đi hai số 2, còn bốn số 2.");
  fix("ts-like-terms", "math", "Cộng các hạng tử của đa thức", "Viết 2x + 3x² = 5x³",
    "2x + 3x² đã gọn rồi, không cộng được, vì x và x² khác bậc.",
    "Coi x là quả táo, x² là quả cam: 2 táo và 3 cam không thành 5 quả “táo cam”. Chỉ cộng khi phần chữ giống hệt nhau: 2x² + 3x² = 5x².");
  fix("ts-ratio-sum", "math", "Dãy tỉ số bằng nhau", "Từ x/2 = y/3 và x + y = 10 suy ra x = 10/2 = 5",
    "Mẫu cũng phải cộng: x/2 = y/3 = (x + y)/(2 + 3) = 10/5 = 2, nên x = 4 và y = 6.",
    "Tử cộng thế nào thì mẫu cộng y như thế. Luôn thử lại: 4 + 6 = 10 và 4 : 2 = 6 : 3.");
  fix("ts-coin-memory", "math", "Xác suất", "Tung đồng xu ba lần đều sấp nên lần thứ tư chắc sẽ ngửa",
    "Lần thứ tư, khả năng ra ngửa vẫn là 1/2 nếu đồng xu cân đối.",
    "Đồng xu không có trí nhớ, nó không biết ba lần trước ra gì. Mỗi lần tung là một lần bắt đầu lại.");
  fix("ts-parallel-first", "math", "Góc tạo bởi một đường cắt hai đường thẳng", "Thấy hai góc so le trong là kết luận ngay chúng bằng nhau",
    "Hai góc so le trong chỉ bằng nhau khi hai đường thẳng song song.",
    "Trong bài làm, luôn viết lí do đủ hai phần: “Vì a // b nên hai góc so le trong bằng nhau”. Chưa có a // b thì chưa được dùng.");
  fix("ts-prism", "math", "Thể tích lăng trụ đứng tam giác", "Đáy là tam giác vuông có hai cạnh góc vuông 3 cm, 4 cm, cao 10 cm mà tính V = 3 × 4 × 10 = 120 cm³",
    "Diện tích đáy là 3 × 4 : 2 = 6 cm², nên V = 6 × 10 = 60 cm³.",
    "Thể tích bằng diện tích đáy nhân chiều cao. Đáy là hình gì thì dùng công thức diện tích của hình đó: tam giác thì phải chia 2.");

  /* ---------- Góc gỡ rối: KHTN ---------- */
  fix("ts-mirror-size", "science", "Ảnh qua gương phẳng", "Nghĩ đứng càng xa gương phẳng thì ảnh càng nhỏ đi",
    "Ảnh luôn lớn bằng vật và cách gương một khoảng bằng khoảng cách từ vật tới gương.",
    "Ta thấy ảnh nhỏ hơn vì nó ở xa mắt hơn, giống như nhìn bạn mình ở cuối sân trường. Bạn ấy đâu có bé lại!");
  fix("ts-unit-compare", "science", "So sánh tốc độ khác đơn vị", "Nói 20 m/s chậm hơn 50 km/h vì 20 < 50",
    "20 m/s = 20 × 3,6 = 72 km/h, nhanh hơn 50 km/h.",
    "Khác đơn vị thì chưa được so sánh. Đổi về cùng đơn vị trước, rồi mới nhìn số nào lớn hơn.");
  fix("ts-metal-magnet", "science", "Vật liệu từ", "Nghĩ nam châm hút được mọi kim loại",
    "Nam châm chỉ hút mạnh một số kim loại như sắt, thép, nickel, cobalt. Nhôm, đồng, vàng, bạc không bị hút.",
    "Đem nam châm tủ lạnh thử với lon nhôm, dây đồng, cái đinh sắt: chỉ đinh sắt dính. Ghi nhớ: “là kim loại” chưa đủ để “bị hút”.");
  fix("ts-ion", "science", "Ion và liên kết ion", "Nghĩ ion Na⁺ mang điện dương vì nhận thêm proton",
    "Na⁺ hình thành khi nguyên tử Na nhường 1 electron: còn 11 proton (+) nhưng chỉ còn 10 electron (−).",
    "Khi tạo liên kết, số proton trong hạt nhân không đổi, chỉ electron di chuyển. Mất điện âm thì thành dương, nhận điện âm thì thành âm.");
  fix("ts-transpiration", "science", "Thoát hơi nước ở lá", "Nghĩ thoát hơi nước chỉ làm cây phí nước",
    "Thoát hơi nước tạo lực kéo nước và muối khoáng từ rễ lên lá, làm mát lá, và nhờ khí khổng mở mà CO₂ vào được để quang hợp.",
    "Hình dung lá đang hút nước bằng ống hút. Chỉ khi rễ hút không kịp lượng nước mất đi thì cây mới héo.");
  fix("ts-asexual", "science", "Sinh sản vô tính và hữu tính", "Nghĩ cây mọc từ mắt củ khoai tây cũng là sinh sản hữu tính vì có cây con",
    "Đó là sinh sản vô tính: cây con mọc từ một phần của cây mẹ, không có sự kết hợp giao tử đực và giao tử cái.",
    "Hỏi một câu: “Có thụ tinh không?”. Có thì hữu tính, không thì vô tính. Giâm cành, chiết cành, mọc từ củ, từ lá đều là vô tính.");

  /* ---------- Góc gỡ rối: Tiếng Anh ---------- */
  fix("ts-e-am-go", "english", "Hiện tại đơn", "<b>I am go</b> to school every day.",
    "<b>I go</b> to school every day.",
    "Mỗi câu hiện tại đơn chỉ cần một động từ chính. Đã có go thì bỏ am. Chỉ dùng am, is, are khi sau nó là danh từ, tính từ, nơi chốn, hoặc V-ing.");
  fix("ts-e-she-dont", "english", "Phủ định ở hiện tại đơn", "She <b>don’t likes</b> milk.",
    "She <b>doesn’t like</b> milk.",
    "Chỉ có một chữ s được chia ra. Khi does đã giữ chữ s rồi thì động từ chính trở về dạng gốc: like, không phải likes.");
  fix("ts-e-very-like", "english", "Vị trí của very much", "I <b>very like</b> music.",
    "I <b>like</b> music <b>very much</b>. Hoặc: I <b>really like</b> music.",
    "Tiếng Việt nói “rất thích”, tiếng Anh lại để very much ở cuối câu. Very chỉ đứng trước tính từ và trạng từ: very good, very fast.");
  fix("ts-e-there-have", "english", "There is và there are", "<b>There have</b> 40 students in my class.",
    "<b>There are</b> 40 students in my class.",
    "“Có” mang hai nghĩa. Có ở một nơi nào đó: there is, there are. Ai đó sở hữu: have, has. So sánh: My class <b>has</b> 40 students cũng đúng.");
  fix("ts-e-go-home", "english", "Giới từ sau go", "After school I <b>go to home</b>.",
    "After school I <b>go home</b>.",
    "Home ở đây là trạng từ, đã có sẵn nghĩa “về nhà” nên không cần to. Nhưng vẫn nói go <b>to</b> school, go <b>to</b> the park.");
  fix("ts-e-listen-to", "english", "Động từ cần giới từ", "I often <b>listen music</b> before bed.",
    "I often <b>listen to music</b> before bed.",
    "Listen luôn cần to trước thứ được nghe. Học cả cụm một lần: listen to, look at, wait for. Riêng hear thì không cần to: I hear a noise.");
  fix("ts-e-uncount", "english", "Danh từ không đếm được", "She gave me many useful <b>informations</b>.",
    "She gave me <b>a lot of</b> useful <b>information</b>.",
    "Information, homework, furniture, advice, money không thêm -s dù tiếng Việt đếm được. Muốn đếm thì mượn từ: a <b>piece of</b> advice, two <b>pieces of</b> furniture.");
  fix("ts-e-many-much", "english", "How many và how much", "<b>How many</b> water do you drink every day?",
    "<b>How much</b> water do you drink every day?",
    "Thêm số đếm vào trước thử xem: “three waters” nghe không ổn nên dùng much; “three apples” ổn nên dùng many. Muốn dùng many thì đếm cốc: How many <b>glasses of water</b>...?");
  fix("ts-e-enjoy", "english", "Động từ sau enjoy", "My brother <b>enjoys to play</b> chess.",
    "My brother <b>enjoys playing</b> chess.",
    "Sau enjoy luôn là V-ing. Like, love, hate thì đi với V-ing hoặc to V đều được, nên nếu phân vân cứ dùng V-ing là an toàn với cả bốn từ.");
  fix("ts-e-agree", "english", "Agree là động từ", "<b>I am agree</b> with you.",
    "<b>I agree</b> with you.",
    "“Đồng ý” trong tiếng Anh là một động từ thường như like, play. Phủ định là <b>I don’t agree</b> hoặc <b>I disagree</b>, không phải I am not agree.");
  fix("ts-e-past-did", "english", "Quá khứ đơn với did", "<b>Did</b> you <b>went</b> to the zoo yesterday?",
    "<b>Did</b> you <b>go</b> to the zoo yesterday?",
    "Did đã mang dấu quá khứ cho cả câu, động từ chính được nghỉ ngơi ở dạng gốc. Câu phủ định cũng vậy: I didn’t <b>go</b>.");
  fix("ts-e-ed-ing", "english", "Tính từ -ed và -ing", "The film was long and <b>I was boring</b>.",
    "The film was long and <b>I was bored</b>.",
    "-ing tả thứ gây ra cảm xúc: the film was <b>boring</b>. -ed tả người mang cảm xúc: I was <b>bored</b>. Nói “I’m boring” tức là “tớ là người nhạt nhẽo” đấy!");
  fix("ts-e-borrow", "english", "Borrow và lend", "Can you <b>borrow me</b> your pen?",
    "Can you <b>lend me</b> your pen? Hoặc: Can I <b>borrow</b> your pen?",
    "Borrow là mượn vào, lend là cho mượn ra. Nhìn chủ ngữ: I thì hay đi với borrow, you thì hay đi với lend trong câu nhờ vả.");
  fix("ts-e-different", "english", "Different và same", "My bag is <b>different with</b> yours, but it is <b>same</b> size.",
    "My bag is <b>different from</b> yours, but it is <b>the same</b> size.",
    "Học thành cặp: <b>different from</b>, <b>the same as</b>. Same gần như luôn có the đứng trước.");

  /* ---------- Câu thêm cho trò Đua tính nhẩm và Phòng lab ---------- */
  const quick = (prompt, right, others, explain) => ({ prompt, choices: [right, ...others], answer: 0, explain });
  hub.sprintExtra = [
    quick("Tính nhanh: 25 × 17 × 4 = ?", "1700", ["425", "680", "1070"], "Ghép 25 × 4 = 100 trước, rồi 100 × 17 = 1700."),
    quick("Số nào lớn nhất?", "-1/5", ["-1/2", "-1/3", "-1/4"], "Với số âm, số nào gần 0 nhất thì lớn nhất. Đó là -1/5."),
    quick("Tính: (1/2)³ = ?", "1/8", ["1/6", "3/2", "3/8"], "(1/2)³ = (1 × 1 × 1)/(2 × 2 × 2) = 1/8."),
    quick("Viết 0,75 thành phân số tối giản:", "3/4", ["7/5", "4/3", "1/4"], "0,75 = 75/100 = 3/4."),
    quick("Tính: (2³)² = ?", "64", ["32", "128", "12"], "Lũy thừa của lũy thừa thì nhân số mũ: 2⁶ = 64."),
    quick("Tính: 5⁸ : 5⁶ = ?", "25", ["1", "5", "10"], "Trừ số mũ: 5² = 25."),
    quick("Số nào là số vô tỉ?", "√5", ["√4", "0,(3)", "-7/2"], "√5 = 2,236... không tuần hoàn. √4 = 2, còn 0,(3) = 1/3 đều là số hữu tỉ."),
    quick("√40 nằm giữa hai số nguyên liên tiếp nào?", "6 và 7", ["5 và 6", "7 và 8", "20 và 21"], "36 < 40 < 49 nên 6 < √40 < 7."),
    quick("Có bao nhiêu số x thỏa mãn |x| = 4?", "2", ["1", "0", "4"], "x = 4 hoặc x = -4."),
    quick("Có bao nhiêu số x thỏa mãn |x| = -4?", "0", ["1", "2", "4"], "Giá trị tuyệt đối không bao giờ âm nên không có số nào."),
    quick("Bỏ ngoặc: 8 - (3 - x) = ?", "5 + x", ["5 - x", "11 - x", "11 + x"], "Trước ngoặc có dấu trừ nên đổi dấu cả hai số hạng: 8 - 3 + x = 5 + x."),
    quick("Biết x và y tỉ lệ nghịch, x = 4 thì y = 6. Khi x = 3 thì y = ?", "8", ["4,5", "2", "7"], "Tích không đổi: 4 × 6 = 24, nên y = 24 : 3 = 8."),
    quick("Tam giác cân có góc ở đỉnh 40°. Mỗi góc ở đáy bằng:", "70°", ["40°", "140°", "50°"], "(180° - 40°) : 2 = 70°."),
    quick("Bộ ba nào là độ dài ba cạnh của một tam giác?", "4; 5; 8", ["2; 3; 5", "1; 4; 6", "3; 3; 7"], "4 + 5 = 9 > 8. Ba bộ còn lại có tổng hai cạnh ngắn không lớn hơn cạnh dài nhất."),
    quick("Thu gọn: 5x² - 2x² + x = ?", "3x² + x", ["4x²", "3x³", "7x² + x"], "Chỉ cộng trừ các hạng tử cùng bậc: 5x² - 2x² = 3x²."),
    quick("Giá trị của x² - 3x tại x = -1 là:", "4", ["-2", "2", "-4"], "(-1)² - 3·(-1) = 1 + 3 = 4."),
    quick("Số nào là nghiệm của đa thức 2x - 6?", "3", ["-3", "6", "0"], "2·3 - 6 = 0."),
    quick("Gieo một con xúc xắc cân đối. Xác suất ra mặt 6 chấm là:", "1/6", ["1/2", "6", "1/36"], "Có 6 kết quả đồng khả năng, chỉ một kết quả là mặt 6 chấm."),
    quick("Hình lập phương cạnh 3 cm có thể tích:", "27 cm³", ["9 cm³", "54 cm³", "12 cm³"], "V = 3 × 3 × 3 = 27 cm³. Còn 54 là số cm² của diện tích toàn phần."),
    quick("Làm tròn 3,146 đến hàng phần trăm:", "3,15", ["3,14", "3,1", "3,2"], "Chữ số hàng phần nghìn là 6 ≥ 5 nên tăng 4 thành 5.")
  ];
  hub.labExtra = [
    quick("Đổi 15 m/s sang km/h:", "54 km/h", ["4,2 km/h", "45 km/h", "150 km/h"], "Từ m/s sang km/h thì nhân 3,6: 15 × 3,6 = 54."),
    quick("Bạn Lan đi bộ 600 m hết 10 phút. Tốc độ của Lan là:", "1 m/s", ["60 m/s", "6 m/s", "0,6 m/s"], "10 phút = 600 giây, nên v = 600 : 600 = 1 m/s."),
    quick("Một vật dao động 60 lần trong 3 giây. Tần số của nó là:", "20 Hz", ["180 Hz", "60 Hz", "63 Hz"], "Tần số là số dao động trong 1 giây: 60 : 3 = 20 Hz."),
    quick("Âm truyền nhanh nhất trong môi trường nào?", "Thép", ["Không khí", "Nước", "Chân không"], "Thường âm truyền nhanh nhất trong chất rắn, rồi đến chất lỏng, chậm nhất trong chất khí. Trong chân không âm không truyền được."),
    quick("Gõ trống mạnh hơn thì âm phát ra thay đổi thế nào?", "To hơn", ["Cao hơn", "Trầm hơn", "Truyền nhanh hơn"], "Gõ mạnh làm mặt trống dao động với biên độ lớn hơn, nên âm to hơn."),
    quick("Dây đàn dao động với tần số lớn hơn thì âm:", "Cao hơn", ["To hơn", "Trầm hơn", "Nhỏ hơn"], "Tần số quyết định độ cao, biên độ quyết định độ to."),
    quick("Tàu hỏa chạy 54 km/h trong 40 phút thì đi được:", "36 km", ["2160 km", "13,5 km", "94 km"], "40 phút = 2/3 giờ, nên s = 54 × 2/3 = 36 km."),
    quick("Dơi phát siêu âm (v = 340 m/s), sau 0,1 giây nhận được âm phản xạ. Con mồi cách dơi:", "17 m", ["34 m", "3,4 m", "170 m"], "Âm đi rồi về nên d = (340 × 0,1) : 2 = 17 m."),
    quick("Vật nào phản xạ âm kém nhất?", "Tấm xốp mềm", ["Tường gạch nhẵn", "Mặt kính", "Tấm thép phẳng"], "Vật mềm, xốp hấp thụ âm tốt nên phản xạ kém."),
    quick("Một xe đi 30 km trong 0,5 giờ rồi 60 km trong 1,5 giờ. Tốc độ trung bình cả đường là:", "45 km/h", ["50 km/h", "60 km/h", "40 km/h"], "Tổng quãng đường 90 km, tổng thời gian 2 giờ: 90 : 2 = 45 km/h.")
  ];

  /* Xếp xen kẽ ba môn, để khi chọn “Cả 3 môn” môn nào cũng có mặt ngay từ đầu. */
  const mixSubjects = items => {
    const lanes = ["math", "science", "english"].map(subject => items.filter(item => item.subject === subject));
    const mixed = [];
    for (let i = 0; mixed.length < items.length; i += 1) lanes.forEach(lane => { if (lane[i]) mixed.push(lane[i]); });
    return mixed;
  };
  ["stories", "tipsAndRiddles", "realLife", "troubleshoot"].forEach(key => { hub[key] = mixSubjects(hub[key]); });
})();
