(() => {
  window.GRADE7 = window.GRADE7 || {};
  window.GRADE7.funHub = {
    stories: [
      {
        id: "st-gauss",
        subject: "math",
        tag: "Toán học · Giai thoại thiên tài",
        title: "Cậu bé Gauss cộng từ 1 đến 100 trong 10 giây",
        summary: "Năm 10 tuổi, thầy giáo giao bài cộng 1 + 2 + 3 + ... + 100 để cả lớp làm lâu, nhưng cậu bé Carl Friedrich Gauss đã giơ tay đọc ngay kết quả: 5 050!",
        detail: "Thay vì cộng từng số một, Gauss phát hiện ra nếu ghép cặp đầu – cuối: (1 + 100) = 101, (2 + 99) = 101, (3 + 98) = 101... Có đúng 50 cặp như vậy nên tổng bằng 50 × 101 = 5 050! Một tư duy ghép nhóm thông minh giúp tiết kiệm 99% công sức.",
        lessonUnit: "m-rational",
        lessonLabel: "Gắn với bài: Số hữu tỉ & tính hợp lí"
      },
      {
        id: "st-chess",
        subject: "math",
        tag: "Toán học · Lũy thừa kinh ngạc",
        title: "Bàn cờ vua 64 ô và lời hứa làm phá sản cả vương quốc",
        summary: "Người phát minh cờ vua chỉ xin nhà vua thưởng 1 hạt thóc ở ô đầu tiên, rồi mỗi ô sau gấp đôi ô trước. Nhà vua cười khẩy vì tưởng quá ít — nhưng rồi choáng váng!",
        detail: "Tổng số hạt thóc trên 64 ô là 1 + 2 + 2² + ... + 2⁶³ = 2⁶⁴ − 1 ≈ 18,4 tỷ tỷ hạt thóc — lớn hơn tổng sản lượng lúa gạo của cả thế giới cộng lại trong hàng trăm năm! Câu chuyện nổi tiếng này cho thấy sức mạnh bùng nổ khủng khiếp của lũy thừa.",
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
        detail: "Khi bạn tròn mắt hỏi bí quyết, anh dân Toán tỉnh bơ đáp: 'Dễ ợt, tớ đếm hết số chân rồi chia 4 là xong!'. Câu chuyện châm biếm vui nhắc ta rằng chọn đúng mô hình tỉ lệ đơn giản quan trọng hơn nhiều việc đếm thủ công.",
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
        title: "Nghe tiếng ong vo ve biết ngay ong đang đi tìm mật hay chở đầy mật",
        summary: "Tại sao tiếng ong bay đi tìm mật nghe thanh hơn, còn lúc bay về tổ lại trầm hơn?",
        detail: "Khi đi tìm mật, ong nhẹ mình nên đập cánh khoảng 880 lần trong 2 giây (tần số 440 Hz — âm bổng hơn). Lúc chở đầy mật về tổ, thân nặng hơn nên chỉ đập khoảng 600 lần trong 2 giây (300 Hz — âm trầm hơn).",
        lessonUnit: "s-sound",
        lessonLabel: "Gắn với bài: Sóng âm & tiếng ồn"
      },
      {
        id: "st-einstein",
        subject: "science",
        tag: "Vật lí · Khám phá",
        title: "Giấc mơ trượt tuyết cùng tia sáng của Einstein",
        summary: "Khi còn trẻ, Albert Einstein từng mơ mình cưỡi xe trượt tuyết lao nhanh gần bằng tốc độ ánh sáng và thấy mọi màu sắc hòa làm một.",
        detail: "Câu hỏi 'Chuyện gì xảy ra nếu đuổi kịp tia sáng?' đã theo ông suốt đời. Ở lớp 7, em học ánh sáng truyền thẳng với tốc độ khổng lồ ~300 000 km/s — nhanh hơn âm thanh gần 1 triệu lần!",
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
        summary: "Con người chỉ có 1 trái tim, nhưng bạch tuộc cần hẳn 3 trái tim để bơm máu giàu oxygen nuôi cơ thể dưới biển sâu.",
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
        detail: "Chính vì khác tên mới hút nhau! Điều đó chứng tỏ gần cực Bắc địa lí của Trái Đất thực chất là cực từ Nam của 'nam châm Trái Đất', còn gần cực Nam địa lí là cực từ Bắc.",
        lessonUnit: "s-magnet",
        lessonLabel: "Gắn với bài: Nam châm & từ trường"
      },
      {
        id: "st-mpemba",
        subject: "science",
        tag: "Khoa học · Bí ẩn đời thường",
        title: "Hiệu ứng Mpemba: Nước nóng đôi khi đóng băng nhanh hơn nước lạnh?",
        summary: "Một học sinh trung học người Tanzania tên Erasto Mpemba phát hiện hỗn hợp kem nóng của cậu đông đá nhanh hơn kem nguội trong tủ lạnh!",
        detail: "Ban đầu chẳng ai tin cậu học sinh, nhưng khi thí nghiệm lại trong những điều kiện nhất định (bốc hơi, đối lưu nhiệt, ít khí hòa tan), hiện tượng đó thực sự xảy ra và được đặt tên là hiệu ứng Mpemba — bài học lớn về tinh thần quan sát khoa học!",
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
        explain: "Khi đốt cả hai đầu cùng lúc, hai ngọn lửa tiến về phía nhau với tổng tốc độ gấp đôi → sợi dây cháy hết sau đúng 10/2 = 5 phút."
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
        answer: "Nhân chéo hai số đã biết, rồi chia cho số đối diện x!",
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
        answer: "Nhìn ngay dấu của k: âm → vô nghiệm, 0 → 1 nghiệm, dương → 2 nhánh!",
        explain: "Nếu k < 0: kết luận ngay không có x. Nếu k = 0: A(x) = 0. Nếu k > 0: tách A(x) = k hoặc A(x) = -k."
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
        explain: "Mạch gỗ (G) dẫn nước và muối khoáng từ rễ lên lá; mạch rây (R) vận chuyển chất hữu cơ từ lá xuống nuôi thân, rễ, quả."
      },
      {
        id: "tr-valence",
        subject: "science",
        kind: "Mẹo giải nhanh",
        title: "Quy tắc 'bắt chéo' lập nhanh công thức hóa học",
        question: "Cho Al hóa trị III và O hóa trị II, làm sao viết ngay Al₂O₃ trong 2 giây?",
        answer: "Đưa hóa trị nguyên tố này xuống làm chỉ số nguyên tố kia (rồi rút gọn tối giản)!",
        explain: "Al(III) và O(II) → bắt chéo thành Al₂O₃. Nếu là C(IV) và O(II) → C₂O₄ rút gọn chia 2 thành CO₂!"
      },
      {
        id: "tr-metal-liquid",
        subject: "science",
        kind: "Đố vui khoa học",
        title: "Kim loại nào chạm tay vào đã thấy... lỏng như nước?",
        question: "Trong 118 nguyên tố hóa học, kim loại nào tồn tại ở thể lỏng ở nhiệt độ phòng, và kim loại nào tan chảy ngay trong lòng bàn tay ấm?",
        answer: "Thủy ngân (Hg) lỏng ở nhiệt độ phòng; Gali (Ga) nóng chảy ngay ở ~30°C!",
        explain: "Nhiệt độ cơ thể người là ~37°C nên một cục kim loại Gali (Ga, Z = 31) cầm trên tay sẽ từ từ chảy lỏng như sô-cô-la!"
      }
    ],
    realLife: [
      {
        id: "rl-bedroom",
        subject: "science",
        badge: "Sinh học · Quang hợp & Hô hấp",
        title: "Vì sao ban đêm không nên đặt nhiều cây xanh trong phòng ngủ đóng kín?",
        scenario: "Ban ngày cây xanh giúp không khí trong lành, nhưng nhiều gia đình lại mang chậu hoa ra ngoài hành lang trước khi đi ngủ.",
        scienceLink: "Ban đêm không có ánh sáng, cây ngừng quang hợp nhưng vẫn hô hấp tế bào liên tục 24/24 giờ: lấy vào O₂ và thải ra CO₂. Trong phòng kín nhiều cây, lượng O₂ giảm còn CO₂ tăng dễ gây bí thở.",
        takeaway: "Áp dụng ngay: Giữ phòng ngủ thoáng khí; nếu để cây trong phòng chỉ nên đặt 1 chậu nhỏ."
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
        takeaway: "Tính đối xứng của ảnh qua gương phẳng cứu sống rất nhiều người mỗi ngày."
      },
      {
        id: "rl-profit",
        subject: "math",
        badge: "Toán 7 · Tỉ lệ thức",
        title: "Chia tiền lãi hội chợ trường công bằng bằng dãy tỉ số bằng nhau",
        scenario: "Ba nhóm học sinh góp vốn làm gian hàng theo tỉ lệ 3 : 4 : 5 và thu về 2 400 000 đồng tiền lãi.",
        scienceLink: "Áp dụng x/3 = y/4 = z/5 = (x+y+z)/(3+4+5) = 2 400 000/12 = 200 000 → ba nhóm nhận lần lượt 600 000 đ, 800 000 đ và 1 000 000 đ.",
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
        scenario: "Đi qua Bình Thuận hay Long An vào ban đêm, bạn sẽ thấy cả cánh đồng thanh long sáng rực như thành phố thu nhỏ.",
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
        tip: "Phân biệt: 'Tìm x biết x² = 9' có 2 đáp số x = 3 hoặc x = -3; còn kí hiệu √9 luôn chỉ duy nhất số dương 3."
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
        right: "Tỉ lệ thuận: y/x = k (cùng tăng). Tỉ lệ nghịch: x·y = a (cái này tăng thì cái kia giảm).",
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
        tip: "Đếm số loại chữ cái in hoa (số nguyên tố), không đếm tổng số nguyên tử!"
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
        tip: "Tế bào sống cần năng lượng 24/24 giờ nên phải hô hấp liên tục; ban ngày quang hợp mạnh hơn hô hấp nên vẫn thải nhiều O₂."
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
})();
