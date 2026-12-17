/* Bổ sung bộ luyện tập tự biên soạn: thêm 8 câu cho mỗi chủ đề. */
(() => {
  const C = (prompt, options, answer, hint, explanation, level = "Thông hiểu") => ({ type: "choice", prompt, options, answer, hint, explanation, level });
  const T = (prompt, answer, hint, explanation, level = "Nhận biết") => ({ type: "tf", prompt, options: ["Đúng", "Sai"], answer: answer ? 0 : 1, hint, explanation, level });
  const N = (prompt, answer, hint, explanation) => ({ type: "number", prompt, answer: [String(answer)], hint, explanation, level: "Vận dụng" });
  const M = (prompt, options, answer, hint, explanation) => ({ type: "multi", prompt, options, answer, hint, explanation, level: "Vận dụng" });
  const extra = {
    "m-rational": [
      C("Tính −5/6 + 1/3.", ["−1/2", "−7/6", "1/2", "−1/3"], 0, "Quy đồng mẫu số trước khi cộng.", "1/3 = 2/6 nên −5/6 + 2/6 = −3/6 = −1/2."),
      C("Tính (−3/5) × 10/9.", ["−2/3", "2/3", "−1/3", "−6/5"], 0, "Rút gọn chéo trước khi nhân.", "(−3/5)×(10/9) = −30/45 = −2/3."),
      C("Kết quả của 2 − (1/2 : 1/4) là", ["0", "1", "2", "4"], 0, "Thực hiện phép chia trong ngoặc trước.", "1/2 : 1/4 = 2, do đó 2 − 2 = 0."),
      T("(−3/4) nhỏ hơn (−2/5).", true, "Đặt hai số lên trục số hoặc đổi sang số thập phân.", "−3/4 = −0,75 và −2/5 = −0,4 nên −0,75 < −0,4."),
      T("Chia một số hữu tỉ khác 0 cho 0 vẫn được một số hữu tỉ.", false, "Phép chia cho 0 có được xác định không?", "Phép chia cho 0 không xác định."),
      N("Tính 3/4 − 5/8. Nhập phân số tối giản.", "1/8", "Đổi 3/4 về mẫu số 8.", "3/4 − 5/8 = 6/8 − 5/8 = 1/8."),
      N("Tính (−2/3)². Nhập phân số tối giản.", "4/9", "Bình phương cả tử và mẫu.", "(−2/3)² = (−2)²/3² = 4/9."),
      M("Chọn tất cả số hữu tỉ.", ["√9", "−0,45", "π", "7/11"], [0, 1, 3], "Số hữu tỉ viết được thành thương của hai số nguyên, mẫu khác 0.", "√9 = 3; −0,45 = −45/100; 7/11 đã là phân số. π vô tỉ.")
    ],
    "m-real": [
      C("Căn bậc hai số học của số nào nằm giữa 6 và 7?", ["√40", "√25", "√64", "√16"], 0, "So sánh số dưới dấu căn với 6² và 7².", "36 < 40 < 49 nên 6 < √40 < 7."),
      C("Làm tròn 12,745 đến hàng phần trăm được", ["12,75", "12,74", "12,7", "13"], 0, "Xem chữ số hàng phần nghìn.", "Chữ số hàng phần nghìn là 5 nên hàng phần trăm tăng từ 4 lên 5."),
      C("Số nào là số vô tỉ?", ["√7", "√49", "0,125", "−3/8"], 0, "Căn của số chính phương là số hữu tỉ.", "√7 không biểu diễn được thành phân số; các lựa chọn khác là số hữu tỉ."),
      T("√0,09 = 0,3.", true, "Bình phương 0,3 để kiểm tra.", "0,3² = 0,09 và căn bậc hai số học không âm."),
      T("√36 = −6.", false, "Kí hiệu căn bậc hai số học lấy giá trị không âm.", "√36 = 6; phương trình x² = 36 mới có hai nghiệm ±6."),
      N("Làm tròn √2 đến hàng phần trăm.", "1.41", "√2 xấp xỉ 1,4142.", "Chữ số hàng phần nghìn là 4 nên √2 làm tròn đến hàng phần trăm là 1,41."),
      N("Một hình vuông có diện tích 2,25 m². Cạnh hình vuông dài bao nhiêu mét?", "1.5", "Cạnh là căn bậc hai số học của diện tích.", "√2,25 = 1,5 m."),
      M("Chọn tất cả số vô tỉ.", ["√7", "π", "√64", "0,125"], [0, 1], "Tìm số thập phân vô hạn không tuần hoàn hoặc căn của số không chính phương.", "√7 và π là số vô tỉ; √64 = 8 và 0,125 là số hữu tỉ.")
    ],
    "m-parallel": [
      C("Hai góc đối đỉnh có số đo lần lượt là 112° và x°. Tìm x.", ["112°", "68°", "56°", "248°"], 0, "Hai góc đối đỉnh có quan hệ gì về số đo?", "Hai góc đối đỉnh bằng nhau nên x = 112°."),
      C("Hai đường thẳng song song bị cắt bởi một đường thẳng. Hai góc trong cùng phía là 70° và x°. x bằng", ["110°", "70°", "20°", "290°"], 0, "Hai góc trong cùng phía bù nhau.", "x + 70° = 180° nên x = 110°."),
      C("Một góc kề bù với góc 137°. Số đo góc đó là", ["43°", "53°", "137°", "223°"], 0, "Tổng hai góc kề bù bằng 180°.", "180° − 137° = 43°."),
      T("Nếu hai đường thẳng song song bị cắt bởi một đường thẳng thì các góc đồng vị bằng nhau.", true, "Đây là tính chất góc tạo bởi hai đường thẳng song song.", "Các cặp góc đồng vị trong trường hợp này bằng nhau."),
      T("Nếu hai góc trong cùng phía bù nhau thì có thể kết luận hai đường thẳng song song.", true, "Đây là một dấu hiệu nhận biết hai đường thẳng song song.", "Tổng hai góc trong cùng phía bằng 180° là dấu hiệu song song."),
      N("Tia phân giác chia góc 118° thành hai góc. Mỗi góc bằng bao nhiêu độ?", "59", "Chia số đo góc thành hai phần bằng nhau.", "118° : 2 = 59°."),
      N("Một góc kề bù với góc 137°. Tìm số đo góc còn lại theo độ.", "43", "Hai góc kề bù có tổng 180°.", "180 − 137 = 43°."),
      M("Chọn tất cả quan hệ góc dùng được làm dấu hiệu nhận biết hai đường thẳng song song.", ["So le trong bằng nhau", "Đồng vị bằng nhau", "Trong cùng phía bù nhau", "Đối đỉnh bằng nhau tại một giao điểm"], [0, 1, 2], "Xét các cặp góc tạo bởi cùng một đường cắt hai đường thẳng.", "Ba quan hệ đầu là dấu hiệu song song; góc đối đỉnh chỉ cho biết hai đường cắt nhau.")
    ],
    "m-congruent": [
      C("Tam giác cân có hai góc ở đáy bằng 52°. Góc ở đỉnh bằng", ["76°", "52°", "128°", "104°"], 0, "Tổng ba góc trong một tam giác bằng 180°.", "180° − 52° − 52° = 76°."),
      C("Hai tam giác ABC và XYZ bằng nhau theo thứ tự ABC = XYZ. Góc Q không có; góc B tương ứng với góc nào?", ["Góc Y", "Góc X", "Góc Z", "Không xác định"], 0, "Đối chiếu vị trí thứ hai trong hai tên tam giác.", "Theo thứ tự đã cho, A↔X, B↔Y, C↔Z."),
      C("Nếu hai tam giác bằng nhau thì chu vi của chúng", ["bằng nhau", "luôn gấp đôi nhau", "chỉ bằng nhau khi cân", "không liên quan"], 0, "Các cạnh tương ứng của hai tam giác bằng nhau.", "Tổng ba cạnh tương ứng bằng nhau nên hai chu vi bằng nhau."),
      T("Ba góc tương ứng bằng nhau luôn đủ để kết luận hai tam giác bằng nhau.", false, "Ba góc chỉ xác định hình dạng, chưa xác định kích thước.", "Ba góc bằng nhau có thể cho hai tam giác đồng dạng nhưng khác kích thước."),
      T("Trong trường hợp cạnh–góc–cạnh, góc đã biết phải xen giữa hai cạnh đã biết.", true, "Tên trường hợp nêu vị trí của ba dữ kiện.", "CGC yêu cầu góc xen giữa hai cạnh tương ứng."),
      N("Một tam giác có hai góc 43° và 62°. Góc ngoài tại đỉnh còn lại bằng bao nhiêu độ?", "105", "Góc ngoài bằng tổng hai góc trong không kề với nó.", "43° + 62° = 105°."),
      N("Tam giác ABC và DEF bằng nhau theo thứ tự ABC = DEF. Nếu góc E = 71°, góc B bằng bao nhiêu độ?", "71", "Tìm đúng hai đỉnh tương ứng.", "B tương ứng với E nên góc B = góc E = 71°."),
      M("Chọn tất cả trường hợp bằng nhau của tam giác.", ["Ba cạnh tương ứng bằng nhau", "Hai cạnh và góc xen giữa tương ứng bằng nhau", "Một cạnh và hai góc kề cạnh ấy tương ứng bằng nhau", "Ba góc tương ứng bằng nhau"], [0, 1, 2], "Các trường hợp cần đủ dữ kiện xác định kích thước.", "CCC, CGC, GCG là trường hợp bằng nhau; ba góc chỉ cho biết đồng dạng.")
    ],
    "m-data": [
      C("Có 15 bạn trong lớp 40 bạn chọn bóng rổ. Tỉ lệ phần trăm là", ["37,5%", "25%", "15%", "40%"], 0, "Lấy số bạn chọn bóng rổ chia tổng số bạn rồi nhân 100%.", "15/40 × 100% = 37,5%."),
      C("Một nhóm chiếm 15% biểu đồ quạt tròn. Góc ở tâm là", ["54°", "15°", "45°", "90°"], 0, "Tính 15% của 360°.", "0,15 × 360° = 54°."),
      C("Trên biểu đồ đoạn thẳng, điểm (4; 18) cho biết khi thời gian bằng 4 thì giá trị là", ["18", "4", "22", "14"], 0, "Đọc hoành độ trước, sau đó đọc tung độ.", "Tung độ của điểm (4;18) là 18."),
      T("Tổng các tỉ lệ phần trăm trong biểu đồ quạt tròn của một toàn thể là 100%.", true, "Các phần ghép lại thành toàn bộ dữ liệu.", "Tổng các phần của một toàn thể là 100%."),
      T("Biểu đồ đoạn thẳng phù hợp để quan sát dữ liệu thay đổi theo thời gian.", true, "Các điểm theo thời gian nối lại giúp nhìn xu hướng.", "Biểu đồ đoạn thẳng thường dùng để thể hiện sự thay đổi theo thời gian."),
      N("Tính 20% của 150.", "30", "Đổi 20% thành 0,2 rồi nhân với 150.", "0,2 × 150 = 30."),
      N("Trong biểu đồ quạt, một nhóm có góc ở tâm 144°. Nhóm đó chiếm bao nhiêu phần trăm?", "40", "Lấy góc chia 360° rồi nhân 100%.", "144/360 × 100% = 40%."),
      M("Chọn thông tin cần xem trước khi so sánh hai cột dữ liệu.", ["Tên biểu đồ và nội dung", "Đơn vị trên trục", "Thang chia", "Màu đậm nhất rồi đoán nguyên nhân"], [0, 1, 2], "Dựa vào thông tin đo lường được, không suy đoán theo màu.", "Tiêu đề, đơn vị và thang chia giúp đọc số liệu đúng.")
    ],
    "m-ratio": [
      C("Bản đồ có tỉ lệ 1 : 10 000. Đoạn đường dài 3 cm trên bản đồ ứng với", ["300 m", "30 m", "3 km", "3 000 m"], 0, "1 cm trên bản đồ ứng với bao nhiêu cm ngoài thực tế?", "3 cm × 10 000 = 30 000 cm = 300 m."),
      C("6 kg táo giá 90 000 đồng. Cùng đơn giá, 4 kg táo giá", ["60 000 đồng", "45 000 đồng", "75 000 đồng", "90 000 đồng"], 0, "Tính giá một ki-lô-gam trước.", "90 000 : 6 = 15 000 đồng/kg; 4 kg giá 60 000 đồng."),
      C("Cho y = 4x. Khi x = 7 thì y bằng", ["28", "11", "3", "49"], 0, "Thay x = 7 vào công thức.", "y = 4 × 7 = 28."),
      T("Nếu y = −2x thì y tỉ lệ thuận với x.", true, "Dạng tỉ lệ thuận có thể có hệ số k âm.", "y = kx với k = −2 nên là tỉ lệ thuận."),
      T("Nếu xy không đổi và x tăng gấp 3 thì y giảm còn một phần ba.", true, "Tích hai đại lượng giữ nguyên.", "Để xy không đổi, khi x nhân 3 thì y phải chia 3."),
      N("5 công nhân làm xong một việc trong 12 ngày. Nếu có 10 công nhân cùng năng suất, cần bao nhiêu ngày?", "6", "Số công nhân và số ngày tỉ lệ nghịch.", "5 × 12 = 10 × t, suy ra t = 6 ngày."),
      N("Chia 84 theo tỉ lệ 3 : 4. Phần ứng với 3 phần bằng bao nhiêu?", "36", "Tổng số phần là 7.", "Mỗi phần bằng 84 : 7 = 12; phần thứ nhất là 3 × 12 = 36."),
      M("Chọn các cặp đại lượng tỉ lệ nghịch trong điều kiện nêu.", ["Số người và thời gian làm cùng một việc", "Tốc độ và thời gian đi cùng một quãng đường", "Số món và tổng tiền khi đơn giá cố định", "Số giờ và tiền công theo giờ cố định"], [0, 1], "Tìm cặp có tích không đổi.", "Cùng công việc hoặc cùng quãng đường, tăng đại lượng thứ nhất làm đại lượng kia giảm; hai cặp còn lại tỉ lệ thuận.")
    ],
    "m-algebra": [
      C("Thu gọn 5x − (2x − 3).", ["3x + 3", "7x − 3", "3x − 3", "7x + 3"], 0, "Dấu trừ trước ngoặc đổi dấu cả hai hạng tử bên trong.", "5x − 2x + 3 = 3x + 3."),
      C("Bậc của đa thức 4x³ − x + 9 là", ["3", "4", "9", "1"], 0, "Bậc là số mũ lớn nhất có hệ số khác 0.", "Số mũ lớn nhất của biến là 3."),
      C("Tại x = −2, giá trị của 2x² + x là", ["6", "10", "−6", "4"], 0, "Thay số âm vào trong ngoặc trước khi bình phương.", "2×(−2)² + (−2) = 8 − 2 = 6."),
      T("4x và 7x là hai hạng tử đồng dạng.", true, "Hai hạng tử có cùng phần biến và số mũ.", "Cả hai có phần biến x nên có thể cộng hệ số."),
      T("x² + 2x + 1 = (x + 1)².", true, "Khai triển bình phương tổng để kiểm tra.", "(x + 1)² = x² + 2x + 1."),
      N("Tính 3x² − 4x khi x = 2.", "4", "Thay x = 2 rồi thực hiện lũy thừa trước.", "3×2² − 4×2 = 12 − 8 = 4."),
      N("Thu gọn 2x + 5x − 3. Hệ số của x trong kết quả là bao nhiêu?", "7", "Cộng hệ số của các hạng tử đồng dạng.", "2x + 5x − 3 = 7x − 3 nên hệ số của x là 7."),
      M("Chọn tất cả biểu thức là đa thức một biến x.", ["3x² − 2x + 1", "5 − x³", "x⁻¹ + 2", "2xy + 1"], [0, 1], "Số mũ của biến phải là số nguyên không âm và chỉ có một biến.", "Hai biểu thức đầu là đa thức một biến x; hai biểu thức sau không thỏa điều kiện.")
    ],
    "m-probability": [
      C("Trong 20 lần thử, biến cố A xảy ra 7 lần. Xác suất thực nghiệm là", ["7/20", "20/7", "7/13", "1/20"], 0, "Lấy số lần A xảy ra chia tổng số lần thử.", "Xác suất thực nghiệm bằng 7/20."),
      C("Gieo một xúc xắc sáu mặt. Biến cố nào là không thể?", ["Ra số 8", "Ra số chẵn", "Ra số nhỏ hơn 7", "Ra số 1"], 0, "Các mặt xúc xắc có số chấm từ 1 đến 6.", "Không có mặt 8 chấm nên biến cố đó không thể xảy ra."),
      C("Gieo một đồng xu cân đối hai lần. Số kết quả có thể là", ["4", "2", "3", "6"], 0, "Liệt kê NN, NS, SN, SS.", "Có bốn kết quả có thể: ngửa-ngửa, ngửa-sấp, sấp-ngửa, sấp-sấp."),
      T("Trong một phép thử, xác suất của toàn bộ các kết quả có thể cộng lại bằng 1.", true, "Các kết quả bao phủ toàn bộ khả năng của phép thử.", "Tổng xác suất trên toàn bộ không gian mẫu bằng 1."),
      T("Nếu một biến cố có xác suất 0 thì biến cố ấy chắc chắn xảy ra.", false, "Xác suất 0 biểu thị điều gì?", "Xác suất 0 biểu thị biến cố không thể xảy ra."),
      N("Một cầu thủ ném trúng rổ 9 lần trong 20 lần ném. Xác suất thực nghiệm theo phần trăm là bao nhiêu?", "45", "Tính 9/20 rồi nhân 100%.", "9/20 × 100% = 45%."),
      N("Trong 30 lượt thử, đèn xanh bật sáng 18 lượt. Viết xác suất thực nghiệm dưới dạng phân số tối giản.", "3/5", "Rút gọn phân số 18/30.", "18/30 rút gọn bằng 3/5."),
      M("Chọn các biến cố ngẫu nhiên khi rút một thẻ đánh số từ 1 đến 6.", ["Rút được số chẵn", "Rút được số lớn hơn 4", "Rút được số 1 hoặc 6", "Rút được số 9"], [0, 1, 2], "Biến cố ngẫu nhiên có thể xảy ra nhưng không chắc chắn.", "Ba biến cố đầu có thể xảy ra hoặc không; rút số 9 là không thể.")
    ],
    "m-triangle": [
      C("Trong tam giác ABC, góc A = 38° và góc B = 71°. Góc C bằng", ["71°", "109°", "38°", "121°"], 0, "Tổng ba góc trong tam giác bằng 180°.", "180° − 38° − 71° = 71°."),
      C("Hai cạnh của tam giác dài 5 cm và 8 cm. Độ dài nào có thể là cạnh thứ ba?", ["6 cm", "13 cm", "2 cm", "14 cm"], 0, "Cạnh thứ ba phải lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia.", "3 < x < 13 nên trong các lựa chọn chỉ 6 cm thỏa."),
      C("Trong một tam giác, góc lớn nhất đối diện với", ["cạnh dài nhất", "cạnh ngắn nhất", "cạnh trung bình", "mọi cạnh bằng nhau"], 0, "So sánh góc với cạnh đối diện.", "Cạnh đối diện góc lớn hơn thì dài hơn."),
      T("Đoạn vuông góc từ một điểm đến một đường thẳng là đoạn ngắn nhất.", true, "Đây là khoảng cách từ điểm đến đường thẳng.", "Đoạn vuông góc ngắn hơn mọi đường xiên kẻ từ điểm đó."),
      T("Ba đường trung tuyến trong tam giác đồng quy tại một điểm.", true, "Điểm đồng quy được gọi là trọng tâm.", "Ba đường trung tuyến cùng đi qua trọng tâm."),
      N("Hai góc trong không kề với một góc ngoài của tam giác là 42° và 83°. Góc ngoài bằng bao nhiêu độ?", "125", "Góc ngoài bằng tổng hai góc trong không kề.", "42° + 83° = 125°."),
      N("Trọng tâm chia trung tuyến từ đỉnh theo tỉ số AG : GM = 2 : 1. Nếu GM = 4 cm thì AG bằng bao nhiêu cm?", "8", "Đoạn từ đỉnh đến trọng tâm dài gấp đôi đoạn còn lại.", "AG = 2 × GM = 8 cm."),
      M("Chọn tất cả bộ ba độ dài có thể tạo thành tam giác.", ["4 cm, 5 cm, 6 cm", "3 cm, 4 cm, 8 cm", "6 cm, 6 cm, 10 cm", "2 cm, 3 cm, 5 cm"], [0, 2], "Tổng độ dài hai cạnh bất kì phải lớn hơn cạnh còn lại.", "Bộ 4–5–6 và 6–6–10 thỏa bất đẳng thức tam giác; hai bộ còn lại có tổng bằng hoặc nhỏ hơn cạnh lớn nhất.")
    ],
    "m-solid": [
      C("Hình lập phương cạnh 6 cm có thể tích", ["216 cm³", "36 cm³", "72 cm³", "216 cm²"], 0, "Thể tích bằng cạnh nhân cạnh nhân cạnh.", "V = 6³ = 216 cm³."),
      C("Lăng trụ đứng có đáy là tam giác có bao nhiêu mặt?", ["5", "4", "6", "3"], 0, "Hai mặt đáy và ba mặt bên.", "Lăng trụ tam giác có 2 mặt đáy + 3 mặt bên = 5 mặt."),
      C("Hình hộp chữ nhật có kích thước 3 cm, 4 cm, 7 cm. Thể tích bằng", ["84 cm³", "42 cm³", "14 cm³", "84 cm²"], 0, "Nhân ba kích thước.", "V = 3 × 4 × 7 = 84 cm³."),
      T("Thể tích lăng trụ đứng bằng diện tích đáy nhân với chiều cao.", true, "Chiều cao là khoảng cách giữa hai mặt đáy.", "V = S đáy × h."),
      T("Diện tích xung quanh hình hộp chữ nhật gồm cả hai đáy.", false, "Phân biệt diện tích xung quanh và toàn phần.", "Diện tích xung quanh chỉ tính các mặt bên."),
      N("Hình hộp chữ nhật kích thước 3 cm × 4 cm × 7 cm có thể tích bao nhiêu cm³?", "84", "Nhân dài, rộng và cao.", "3 × 4 × 7 = 84 cm³."),
      N("Hình lập phương cạnh 3 cm có diện tích toàn phần bao nhiêu cm²?", "54", "Có 6 mặt vuông bằng nhau.", "S = 6 × 3² = 54 cm²."),
      M("Chọn tất cả phát biểu đúng về hình hộp chữ nhật.", ["Có 6 mặt", "Có 8 đỉnh", "Các mặt đối diện bằng nhau", "Có 10 cạnh"], [0, 1, 2], "Đếm các mặt, đỉnh và cạnh trên hình hộp.", "Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh; các mặt đối diện bằng nhau.")
    ],
    "s-methods": [
      C("Ống đong có các vạch cách nhau 1 ml. Độ chia nhỏ nhất là", ["1 ml", "10 ml", "100 ml", "không xác định"], 0, "Độ chia nhỏ nhất ứng với khoảng giữa hai vạch liền nhau.", "Hai vạch liền nhau cách 1 ml nên độ chia nhỏ nhất là 1 ml."),
      C("Khi đọc thể tích chất lỏng trong ống đong, mắt nên đặt", ["ngang mặt khum", "cao hơn miệng ống", "thấp hơn đáy", "nhìn từ trên xuống"], 0, "Đặt mắt cùng độ cao với vạch cần đọc.", "Đặt mắt ngang mặt khum giúp hạn chế sai số thị sai."),
      C("Trong thí nghiệm xem cây cần bao nhiêu ánh sáng, số giờ chiếu sáng là", ["yếu tố thay đổi có chủ đích", "kết quả đo", "kết luận", "dụng cụ đo"], 0, "Phân biệt biến thay đổi với kết quả quan sát.", "Nếu khảo sát ảnh hưởng ánh sáng thì thời gian chiếu là yếu tố thay đổi có chủ đích."),
      T("Khi so sánh hai điều kiện thí nghiệm, nên chỉ thay đổi yếu tố đang khảo sát.", true, "Các yếu tố khác cần được giữ giống nhau.", "Cách làm này giúp biết yếu tố nào tạo ra khác biệt."),
      T("Kết quả đo cần ghi kèm đơn vị.", true, "Con số sẽ khó hiểu nếu không biết đơn vị.", "Đơn vị giúp diễn giải và so sánh số đo đúng cách."),
      N("Ba lần đo một vật được 8 cm, 10 cm và 12 cm. Giá trị trung bình là bao nhiêu cm?", "10", "Cộng các số đo rồi chia cho 3.", "(8 + 10 + 12) : 3 = 10 cm."),
      N("Một thước có 10 khoảng bằng nhau trên đoạn từ 0 cm đến 5 cm. Mỗi khoảng ứng với bao nhiêu cm?", "0.5", "Chia chiều dài 5 cm cho 10 khoảng.", "5 : 10 = 0,5 cm mỗi khoảng."),
      M("Chọn việc nên làm để số liệu thí nghiệm dễ kiểm tra.", ["Ghi kết quả ngay sau khi đo", "Ghi đơn vị", "Lặp lại phép đo", "Bỏ số liệu không giống dự đoán"], [0, 1, 2], "Giữ lại bằng chứng đầy đủ, kể cả khi kết quả khác dự đoán.", "Ghi số liệu trung thực, có đơn vị và đo lặp giúp kiểm tra độ tin cậy.")
    ],
    "s-atoms": [
      C("Nguyên tố có số hiệu nguyên tử Z = 13 có bao nhiêu proton?", ["13", "26", "14", "3"], 0, "Số hiệu nguyên tử chính là số proton.", "Z = 13 nên hạt nhân có 13 proton."),
      C("Nguyên tử trung hòa có 17 proton thì có bao nhiêu electron?", ["17", "34", "16", "18"], 0, "Trong nguyên tử trung hòa, proton bằng electron.", "Số electron = số proton = 17."),
      C("Nguyên tử có số khối A = 23 và Z = 11 có số neutron là", ["12", "11", "23", "34"], 0, "Số neutron bằng A − Z.", "23 − 11 = 12 neutron."),
      T("Hai nguyên tử có cùng số proton thuộc cùng một nguyên tố.", true, "Số proton xác định nguyên tố hóa học.", "Cùng số proton nghĩa là cùng số hiệu nguyên tử."),
      T("Mọi nguyên tử đều có ít nhất một neutron.", false, "Hãy nhớ nguyên tử hydrogen phổ biến nhất.", "Hydrogen-1 có một proton và không có neutron."),
      N("Nguyên tử trung hòa có Z = 20. Số electron là bao nhiêu?", "20", "Nguyên tử trung hòa có số electron bằng proton.", "Có 20 proton nên có 20 electron."),
      N("Một nguyên tử có A = 35 và 17 proton. Số neutron bằng bao nhiêu?", "18", "Lấy số khối trừ số proton.", "35 − 17 = 18 neutron."),
      M("Chọn tất cả phát biểu đúng về số hiệu nguyên tử Z.", ["Z bằng số proton", "Z xác định nguyên tố", "Nguyên tử trung hòa có số electron bằng Z", "Z luôn bằng số neutron"], [0, 1, 2], "Liên hệ Z với proton; chỉ với nguyên tử trung hòa mới suy ra electron.", "Z bằng số proton; nguyên tử trung hòa có electron bằng proton. Số neutron có thể thay đổi.")
    ],
    "s-molecules": [
      C("Nguyên tố calcium hóa trị II kết hợp với chlorine hóa trị I tạo công thức", ["CaCl₂", "Ca₂Cl", "CaCl", "Ca₂Cl₂"], 0, "Đổi chéo hóa trị rồi rút gọn tỉ lệ nếu cần.", "Một Ca hóa trị II kết hợp với hai Cl hóa trị I: CaCl₂."),
      C("Một phân tử oxygen O₂ gồm", ["2 nguyên tử oxygen", "2 nguyên tố khác nhau", "1 nguyên tử oxygen", "3 nguyên tử oxygen"], 0, "Chỉ số nhỏ phía dưới cho biết số nguyên tử.", "O₂ có hai nguyên tử oxygen liên kết với nhau."),
      C("Phân tử CO₂ có tổng cộng bao nhiêu nguyên tử?", ["3", "2", "1", "4"], 0, "Đếm một nguyên tử C và hai nguyên tử O.", "1 + 2 = 3 nguyên tử."),
      T("2H₂O gồm 4 nguyên tử hydrogen và 2 nguyên tử oxygen.", true, "Hệ số 2 nhân với toàn bộ công thức H₂O.", "Hai phân tử nước có 2×2 = 4 H và 2×1 = 2 O."),
      T("Nếu thay chỉ số trong công thức hóa học thì thành phần phân tử có thể thay đổi.", true, "Chỉ số cho biết số nguyên tử của từng nguyên tố.", "Đổi chỉ số làm thay đổi tỉ lệ nguyên tử và có thể tạo chất khác."),
      N("Ba phân tử CO₂ có tổng cộng bao nhiêu nguyên tử oxygen?", "6", "Mỗi CO₂ có hai nguyên tử oxygen.", "3 × 2 = 6 nguyên tử oxygen."),
      N("Bốn phân tử NH₃ có tổng cộng bao nhiêu nguyên tử?", "16", "Một NH₃ có một N và ba H.", "Mỗi phân tử có 4 nguyên tử; 4 × 4 = 16."),
      M("Chọn các hợp chất gồm nguyên tử của hai nguyên tố khác nhau.", ["H₂O", "CO₂", "O₂", "Fe"], [0, 1], "Hợp chất chứa từ hai nguyên tố trở lên.", "H₂O và CO₂ có hai nguyên tố; O₂ và Fe là đơn chất.")
    ],
    "s-speed": [
      C("Một bạn chạy 5 m trong 2 s. Tốc độ trung bình là", ["2,5 m/s", "10 m/s", "3 m/s", "0,4 m/s"], 0, "Tốc độ bằng quãng đường chia thời gian.", "v = 5 : 2 = 2,5 m/s."),
      C("Một xe đi 180 m với tốc độ 6 m/s. Thời gian đi là", ["30 s", "1 080 s", "186 s", "24 s"], 0, "Thời gian bằng quãng đường chia tốc độ.", "t = 180 : 6 = 30 s."),
      C("Đổi 36 km/h sang m/s.", ["10 m/s", "36 m/s", "12,96 m/s", "3,6 m/s"], 0, "Chia giá trị km/h cho 3,6.", "36 : 3,6 = 10 m/s."),
      T("Trên đồ thị quãng đường–thời gian, đoạn nằm ngang biểu thị vật đứng yên.", true, "Thời gian tăng nhưng quãng đường không đổi.", "Quãng đường không tăng nên vật đang đứng yên."),
      T("36 km/h bằng 10 m/s.", true, "Dùng quy tắc chia cho 3,6.", "36 : 3,6 = 10 m/s."),
      N("Một xe đi 300 m trong 50 s. Tốc độ trung bình là bao nhiêu m/s?", "6", "Chia quãng đường cho thời gian.", "300 : 50 = 6 m/s."),
      N("Đổi 54 km/h sang m/s.", "15", "Chia cho 3,6.", "54 : 3,6 = 15 m/s."),
      M("Chọn hành vi giúp an toàn giao thông.", ["Đi đúng tốc độ", "Quan sát trước khi sang đường", "Đội mũ bảo hiểm phù hợp khi đi xe máy", "Dùng điện thoại khi đang điều khiển xe"], [0, 1, 2], "Chọn hành vi giúp nhìn rõ, bảo vệ cơ thể và có đủ thời gian phản ứng.", "Ba lựa chọn đầu tăng an toàn; dùng điện thoại làm người điều khiển mất tập trung.")
    ],
    "s-sound": [
      C("Âm nào có độ cao lớn hơn: 120 Hz hay 240 Hz?", ["240 Hz", "120 Hz", "Hai âm cao bằng nhau", "Không thể so sánh"], 0, "Tần số càng lớn thì âm càng cao.", "240 Hz lớn hơn 120 Hz nên âm đó cao hơn."),
      C("Một dây đàn được gảy ngắn hơn nhưng căng như cũ. Âm thường nghe", ["cao hơn", "thấp hơn", "nhỏ hơn vì hết dao động", "không đổi tần số"], 0, "Dây ngắn dao động nhanh hơn dây dài.", "Dây ngắn rung nhanh hơn, tần số lớn hơn nên âm cao hơn."),
      C("Muốn giảm tiếng vang trong phòng, có thể dùng", ["rèm vải dày", "tường kính nhẵn", "gạch men bóng", "tấm kim loại"], 0, "Vật liệu mềm, xốp thường hấp thụ âm tốt hơn.", "Rèm vải dày hấp thụ một phần âm, giúp giảm phản xạ."),
      T("Tăng biên độ dao động thường làm âm nghe to hơn.", true, "Biên độ liên quan đến độ to của âm.", "Dao động có biên độ lớn thường tạo âm to hơn."),
      T("Tăng biên độ dao động làm âm cao hơn trong mọi trường hợp.", false, "Độ cao phụ thuộc chủ yếu vào tần số.", "Biên độ ảnh hưởng độ to; tần số quyết định độ cao."),
      N("Nguồn âm dao động 75 lần trong 5 giây. Tần số bằng bao nhiêu Hz?", "15", "Tần số bằng số dao động chia thời gian.", "75 : 5 = 15 Hz."),
      N("Một nguồn âm có tần số 25 Hz. Trong 4 giây, nguồn dao động bao nhiêu lần?", "100", "Số dao động bằng tần số nhân thời gian.", "25 × 4 = 100 lần."),
      M("Chọn vật liệu phù hợp để giảm âm phản xạ trong phòng.", ["Mút xốp", "Rèm dày", "Thảm", "Tấm kính phẳng"], [0, 1, 2], "Bề mặt mềm, xốp thường hấp thụ âm; bề mặt cứng nhẵn phản xạ âm.", "Mút, rèm và thảm hấp thụ âm tốt hơn tấm kính phẳng.")
    ],
    "s-light": [
      C("Góc tới bằng 28°. Góc phản xạ bằng", ["28°", "62°", "56°", "152°"], 0, "Hai góc được đo với pháp tuyến.", "Theo định luật phản xạ ánh sáng, góc phản xạ bằng góc tới."),
      C("Một vật đặt cách gương phẳng 2 m. Khoảng cách giữa vật và ảnh là", ["4 m", "2 m", "1 m", "0 m"], 0, "Ảnh cách gương một khoảng bằng khoảng cách từ vật đến gương.", "Vật và ảnh ở hai phía gương, mỗi bên 2 m; tổng là 4 m."),
      C("Góc phản xạ được đo giữa tia phản xạ và", ["pháp tuyến", "mặt gương", "tia tới", "mặt bàn"], 0, "Đường vuông góc với mặt gương tại điểm tới gọi là gì?", "Góc phản xạ là góc giữa tia phản xạ và pháp tuyến."),
      T("Ảnh qua gương phẳng là ảnh ảo và bằng vật.", true, "Ảnh không hứng được trên màn như ảnh thật.", "Gương phẳng tạo ảnh ảo, cùng chiều và bằng vật."),
      T("Góc tới được đo giữa tia tới và mặt gương.", false, "Xác định đường chuẩn dùng để đo góc.", "Góc tới được đo giữa tia tới và pháp tuyến."),
      N("Góc tới bằng 55°. Góc phản xạ bằng bao nhiêu độ?", "55", "Góc tới và góc phản xạ bằng nhau.", "r = i = 55°."),
      N("Một vật cách gương phẳng 1,2 m. Khoảng cách từ vật đến ảnh là bao nhiêu mét?", "2.4", "Khoảng cách này bằng hai lần khoảng cách vật–gương.", "1,2 + 1,2 = 2,4 m."),
      M("Chọn các tính chất đúng của ảnh qua gương phẳng.", ["Ảnh ảo", "Ảnh bằng vật", "Ảnh cách gương bằng khoảng cách vật đến gương", "Ảnh luôn hứng được trên màn"], [0, 1, 2], "So sánh vị trí, kích thước và loại ảnh.", "Ảnh gương phẳng ảo, bằng vật và đối xứng qua mặt gương.")
    ],
    "s-magnet": [
      C("Đưa cực Nam lại gần cực Nam của nam châm khác. Hai cực sẽ", ["đẩy nhau", "hút nhau", "không tương tác", "đổi tên"], 0, "Hai cực cùng tên có tính chất gì?", "Hai cực cùng tên đẩy nhau."),
      C("Từ trường của nam châm thanh thường mạnh nhất ở", ["gần hai cực", "chính giữa thanh", "rất xa nam châm", "mọi vị trí như nhau"], 0, "Quan sát nơi đường sức từ dày hơn.", "Từ trường thường mạnh hơn ở vùng gần các cực nam châm."),
      C("Một kim nam châm nhỏ đặt trong từ trường sẽ", ["định hướng theo từ trường", "mất từ tính ngay", "luôn nằm vuông góc với đường sức", "tan chảy"], 0, "La bàn dựa trên tác dụng của từ trường lên kim nam châm.", "Kim quay đến khi định hướng theo từ trường tại vị trí đặt nó."),
      T("Đường sức từ bên ngoài nam châm thanh có chiều từ cực Bắc đến cực Nam.", true, "Theo chiều mũi tên quy ước trên đường sức.", "Bên ngoài nam châm, đường sức đi từ Bắc đến Nam."),
      T("Đảo chiều dòng điện trong cuộn dây không làm thay đổi cực của nam châm điện.", false, "Chiều dòng điện quyết định chiều từ trường của cuộn dây.", "Đảo chiều dòng điện làm đổi chiều từ trường và đổi vị trí hai cực."),
      N("Một cuộn dây có 40 vòng. Tăng lên 60 vòng thì số vòng tăng bao nhiêu phần trăm so với ban đầu?", "50", "Lấy phần tăng chia số vòng ban đầu rồi nhân 100%.", "(60 − 40) : 40 × 100% = 50%."),
      N("Nam châm hút được 8 trong 10 chiếc kẹp thép thử nghiệm. Có bao nhiêu chiếc không bị hút?", "2", "Lấy tổng số kẹp trừ số kẹp bị hút.", "10 − 8 = 2 chiếc."),
      M("Chọn tất cả cách làm tăng lực từ của nam châm điện trong giới hạn an toàn.", ["Tăng số vòng dây", "Tăng dòng điện phù hợp", "Thêm lõi sắt thích hợp", "Ngắt nguồn điện"], [0, 1, 2], "Từ trường cuộn dây phụ thuộc số vòng, dòng điện và lõi.", "Tăng vòng dây, dòng điện hoặc thêm lõi sắt có thể làm nam châm điện mạnh hơn; ngắt điện làm mất từ trường cuộn dây.")
    ],
    "s-photosynthesis": [
      C("Quang hợp giúp cây chuyển năng lượng ánh sáng thành", ["năng lượng hóa học tích trữ trong chất hữu cơ", "âm thanh", "năng lượng từ nam châm", "chỉ nhiệt"], 0, "Sản phẩm hữu cơ giữ lại năng lượng cho sinh vật sử dụng.", "Quang hợp tích trữ năng lượng dưới dạng hóa năng trong chất hữu cơ."),
      C("Nguyên liệu của quang hợp là", ["carbon dioxide và nước", "oxygen và nitrogen", "glucose và oxygen", "muối ăn và oxygen"], 0, "Cây lấy khí từ không khí và nước.", "Cây dùng carbon dioxide và nước; ánh sáng cung cấp năng lượng."),
      C("Lục lạp là nơi chủ yếu diễn ra", ["quang hợp", "tiêu hóa thức ăn", "truyền âm", "phản xạ ánh sáng"], 0, "Lục lạp chứa diệp lục ở tế bào thực vật.", "Quang hợp chủ yếu diễn ra trong lục lạp."),
      T("Thực vật hô hấp cả ban ngày lẫn ban đêm.", true, "Hô hấp giải phóng năng lượng trong tế bào sống.", "Hô hấp tế bào diễn ra liên tục, không chỉ khi tối."),
      T("Quang hợp tạo chất hữu cơ và giải phóng oxygen.", true, "Cây sử dụng carbon dioxide và nước khi có ánh sáng.", "Đây là sản phẩm chính của quang hợp trong mô hình lớp 7."),
      N("Một mô hình có 4 lá, mỗi lá tạo 3 đơn vị oxygen trong một giờ. Tổng lượng oxygen là bao nhiêu đơn vị?", "12", "Nhân số lá với lượng oxygen mỗi lá tạo ra.", "4 × 3 = 12 đơn vị."),
      N("Một cây hấp thụ 8 đơn vị CO₂ buổi sáng và 6 đơn vị buổi chiều. Tổng lượng hấp thụ là bao nhiêu đơn vị?", "14", "Cộng hai lượng hấp thụ.", "8 + 6 = 14 đơn vị."),
      M("Chọn tất cả điều kiện có thể ảnh hưởng đến quang hợp.", ["Cường độ ánh sáng", "Nồng độ carbon dioxide", "Nhiệt độ", "Màu của nhãn chậu"], [0, 1, 2], "Xem xét điều kiện ảnh hưởng hoạt động của lá và enzyme.", "Ánh sáng, CO₂, nhiệt độ và nước có thể ảnh hưởng; màu nhãn chậu không phải yếu tố sinh học trực tiếp.")
    ],
    "s-water": [
      C("Mạch gỗ ở thực vật vận chuyển chủ yếu", ["nước và muối khoáng từ rễ lên", "đường từ lá xuống", "âm thanh đến rễ", "ánh sáng đến thân"], 0, "Theo dõi đường đi của nước sau khi rễ hút vào.", "Mạch gỗ vận chuyển nước và ion khoáng từ rễ lên các bộ phận phía trên."),
      C("Lỗ khí khổng ở lá giúp cây", ["trao đổi khí và thoát hơi nước", "hấp thụ ánh sáng trực tiếp vào rễ", "tạo đất", "vận chuyển âm thanh"], 0, "Các lỗ nhỏ này nối bên trong lá với không khí.", "Khí khổng là nơi trao đổi khí và thoát hơi nước chủ yếu."),
      C("Khi đặt túi trong suốt quanh một nhánh lá, giọt nước xuất hiện bên trong túi gợi ý rằng", ["lá đã thoát hơi nước", "lá đã hút đất", "rễ tạo oxygen trong túi", "cây không cần nước"], 0, "Hơi nước có thể ngưng tụ thành giọt trên túi.", "Nước thoát qua lá dạng hơi rồi ngưng tụ trên mặt trong túi."),
      T("Mạch rây vận chuyển các chất hữu cơ do lá tạo ra đến các cơ quan khác.", true, "Phân biệt mạch rây với mạch gỗ.", "Mạch rây đưa chất hữu cơ đến nơi sử dụng hoặc dự trữ."),
      T("Thoát hơi nước ở lá có thể góp phần kéo dòng nước đi lên trong mạch gỗ.", true, "Nước bay hơi khỏi lá tạo lực kéo liên tục.", "Thoát hơi nước góp phần tạo lực kéo nước từ rễ lên lá."),
      N("Trong mô hình, một nhánh lá thoát 25 ml nước mỗi giờ. Sau 3 giờ thoát bao nhiêu ml?", "75", "Nhân lượng mỗi giờ với số giờ.", "25 × 3 = 75 ml."),
      N("Rễ hấp thụ 320 ml nước trong một ngày. Hôm sau hấp thụ 280 ml. Ngày đầu nhiều hơn bao nhiêu ml?", "40", "Lấy lượng ngày đầu trừ lượng ngày sau.", "320 − 280 = 40 ml."),
      M("Chọn tất cả chức năng phù hợp với rễ cây.", ["Hấp thụ nước", "Hấp thụ ion khoáng", "Giữ cây bám vào đất", "Tạo ánh sáng mặt trời"], [0, 1, 2], "Nghĩ về những việc bộ phận nằm trong đất thực hiện.", "Rễ hút nước, ion khoáng và giúp cây bám đất; cây không tự tạo ánh sáng.")
    ],
    "s-living": [
      C("Khi chạm vào vật nóng, người rụt tay lại. Đây là", ["cảm ứng", "quang hợp", "hô hấp của cây", "sự ngưng tụ"], 0, "Cơ thể đang phản ứng trước kích thích nào?", "Rụt tay là phản ứng của cơ thể trước kích thích nóng."),
      C("Một cây cao 15 cm, mỗi tuần tăng đều 2 cm. Sau 3 tuần cây cao", ["21 cm", "18 cm", "20 cm", "6 cm"], 0, "Tính phần tăng trong 3 tuần rồi cộng chiều cao ban đầu.", "15 + 2 × 3 = 21 cm."),
      C("Quá trình bướm chuyển từ sâu non sang nhộng rồi thành bướm là", ["phát triển", "chỉ là tăng khối lượng", "hô hấp", "quang hợp"], 0, "Cơ thể thay đổi hình thái qua các giai đoạn.", "Các thay đổi hình thái qua vòng đời là biểu hiện phát triển."),
      T("Cảm ứng là phản ứng của sinh vật trước kích thích từ môi trường.", true, "Hãy nghĩ đến cây hướng sáng hoặc lá trinh nữ cụp lại.", "Cảm ứng giúp sinh vật phản ứng trước thay đổi xung quanh."),
      T("Sinh sản vô tính luôn cần sự kết hợp giao tử đực và cái.", false, "Sự kết hợp giao tử thuộc hình thức sinh sản nào?", "Sinh sản vô tính không có sự kết hợp giao tử."),
      N("Một cây cao từ 18 cm lên 26 cm. Chiều cao tăng thêm bao nhiêu cm?", "8", "Lấy chiều cao sau trừ chiều cao ban đầu.", "26 − 18 = 8 cm."),
      N("Cây tăng 3 cm mỗi tuần. Trong 5 tuần, chiều cao tăng thêm bao nhiêu cm?", "15", "Nhân mức tăng mỗi tuần với số tuần.", "3 × 5 = 15 cm."),
      M("Chọn tất cả ví dụ thể hiện cảm ứng ở sinh vật.", ["Chồi cây hướng về ánh sáng", "Lá trinh nữ cụp khi chạm", "Người rụt tay khi đau", "Viên đá lăn xuống dốc"], [0, 1, 2], "Cảm ứng là phản ứng của sinh vật, không phải mọi chuyển động.", "Ba ví dụ đầu là phản ứng của sinh vật trước kích thích; viên đá không phải sinh vật.")
    ]
  };

  for (const subject of window.GRADE7.subjects) {
    for (const unit of subject.units) unit.questions.push(...(extra[unit.id] || []));
  }
})();
