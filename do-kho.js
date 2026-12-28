/* Gắn lại nhãn độ khó cho kho câu cũ của Toán và KHTN.
   Trước đây nhiều câu chỉ cần nhớ hoặc tính một bước vẫn mang nhãn "Vận dụng", nên câu khó trong Bài hôm nay
   và đề "Thử thách nâng cao" không thật sự khó. Tệp này hạ các câu đó về đúng mức.
   Mỗi dòng là phần đầu của câu hỏi. Muốn đưa một câu trở lại mức Vận dụng thì xóa dòng của câu đó. */
(() => {
  "use strict";
  const HA = {
    "Nhận biết": {
      "m-rational": [
        "Những số nào là số hữu tỉ? Chọn tất cả đáp",
        "Chọn tất cả số hữu tỉ."
      ],
      "m-real": [
        "Với mọi số thực x, ta luôn có |x| ≥ 0."
      ],
      "m-parallel": [
        "Chọn mô tả đúng về hai góc kề bù.",
        "Trong một định lí, phần đứng sau chữ 'nếu'"
      ],
      "m-congruent": [
        "Đường trung trực của đoạn thẳng AB đi qua điểm"
      ],
      "m-data": [
        "Khi đọc một biểu đồ, những thông tin nào cần"
      ],
      "m-algebra": [
        "Chọn các cặp hạng tử đồng dạng.",
        "Chọn các đa thức một biến x."
      ],
      "m-probability": [
        "Biến cố nào là biến cố chắc chắn khi gieo một",
        "Chọn các biến cố ngẫu nhiên khi gieo một xúc",
        "Một hộp có 5 bút xanh, 3 bút đỏ, 2 bút đen."
      ],
      "m-triangle": [
        "Điểm cách đều ba đỉnh của một tam giác là giao",
        "Điểm nằm trong tam giác và cách đều ba cạnh"
      ],
      "m-solid": [
        "Với lăng trụ đứng, hãy chọn các mô tả đúng.",
        "Chọn tất cả phát biểu đúng về hình hộp chữ"
      ],
      "s-methods": [
        "Chọn việc làm an toàn trong phòng thực hành.",
        "Trước khi làm thí nghiệm với hóa chất hoặc",
        "Khi đọc thước, nhìn xiên hay nhìn vuông góc"
      ],
      "s-atoms": [
        "Chọn những hạt nằm trong hạt nhân nguyên tử.",
        "Phần lớn các nguyên tố trong bảng tuần hoàn",
        "Nguyên tố nào sau đây là phi kim?",
        "Kim loại duy nhất tồn tại ở thể lỏng ở nhiệt"
      ],
      "s-molecules": [
        "Chọn các công thức của hợp chất."
      ],
      "s-speed": [
        "Những thói quen nào giúp an toàn khi tham gia",
        "Quy tắc '3 giây' trên đường cao tốc giúp người",
        "Khi trời mưa đường trơn, khoảng cách an toàn"
      ],
      "s-sound": [
        "Chọn những cách giúp giảm tiếng ồn trong lớp",
        "Chọn các môi trường âm có thể truyền qua."
      ],
      "s-light": [
        "Vùng tối phía sau vật cản không nhận được ánh"
      ],
      "s-magnet": [
        "Chọn vật thường bị nam châm hút rõ rệt."
      ],
      "s-photosynthesis": [
        "Chọn các chất tham gia làm nguyên liệu cho",
        "Thí nghiệm thử tinh bột ở lá cây đã quang hợp"
      ],
      "s-water": [
        "Chọn tất cả chức năng phù hợp với rễ cây.",
        "Ở động vật và người, hệ cơ quan nào đảm nhiệm"
      ],
      "s-living": [
        "Chọn các ví dụ về cảm ứng ở sinh vật."
      ]
    },
    "Thông hiểu": {
      "m-rational": [
        "Tính −2,5 + 4,2. Chỉ nhập kết quả.",
        "Tìm x: −3/4 + x = 2/5.",
        "Tính (3/4) : (9/8). Nhập phân số tối giản dạng",
        "Chọn các đẳng thức lũy thừa đúng.",
        "Tính 3/4 − 5/8. Nhập phân số tối giản.",
        "Tính (−2/3)². Nhập phân số tối giản.",
        "Tìm x biết: x - 2/5 = 3/10.",
        "Giá trị của (1/2)³ là:",
        "Một bình chứa 3/4 lít nước, rót ra 1/2 lít.",
        "Kết quả của phép chia (-4/9) : (2/3) là:",
        "Tính giá trị của (-1/2)⁴ × 16.",
        "Phá dấu ngoặc biểu thức 5/4 - (1/4 - 2/3) ta",
        "Kết quả của phép tính 2⁵ : 2² là:"
      ],
      "m-real": [
        "Một hình vuông có diện tích 144 cm². Cạnh dài",
        "Số nào nằm giữa 4 và 5? Chọn tất cả đáp án",
        "Tính √196.",
        "Chọn các phát biểu đúng về căn bậc hai số học.",
        "Làm tròn √2 đến hàng phần trăm.",
        "Một hình vuông có diện tích 2,25 m². Cạnh hình",
        "Chọn các phân số viết được dưới dạng số thập",
        "Số nguyên lớn nhất nhỏ hơn √30 là:",
        "Tính giá trị biểu thức: √36 + √49 - √25.",
        "Số nguyên nhỏ nhất lớn hơn √40 là bao nhiêu?",
        "Tính giá trị biểu thức: |-3/2| + |1/2|."
      ],
      "m-parallel": [
        "Tia phân giác chia góc 74° thành hai góc. Mỗi",
        "Om là tia phân giác của góc xOy và góc xOm",
        "Chọn các quan hệ góc có thể dùng trực tiếp",
        "Góc xOy = 90°. Tia Oz nằm trong góc xOy và",
        "Hai đường thẳng cắt nhau tạo thành bốn góc,",
        "Cho a // b, đường thẳng c cắt a và b tạo ra",
        "Cho a // b, đường thẳng c cắt a tại A và b",
        "Hai đường thẳng cắt nhau tạo ra một góc nhọn"
      ],
      "m-congruent": [
        "Tam giác cân có góc ở đỉnh 36°. Mỗi góc ở đáy",
        "Những bộ dữ kiện nào là một trường hợp bằng",
        "Hai tam giác ABC và DEF bằng nhau theo thứ",
        "Chọn các dữ kiện có thể là trường hợp bằng",
        "Một tam giác có hai góc 43° và 62°. Góc ngoài",
        "Cho △ABC và △MNP có AB = MN, AC = MP. Thêm",
        "Tam giác vuông tại A có góc B = 32°. Góc C",
        "Một tam giác cân có một góc bằng 60° thì đó",
        "Cho △ABC cân tại A có AB = 9 cm, BC = 6 cm.",
        "Nếu △ABC = △DEF và góc A = 40°, góc E = 65°"
      ],
      "m-data": [
        "Một lớp có 40 bạn, 10 bạn chọn bóng rổ. Tỉ",
        "Một nhóm chiếm 40% biểu đồ quạt. Góc ở tâm",
        "Chọn biểu thức tính tỉ lệ phần trăm của một",
        "Trong biểu đồ quạt, một nhóm có góc ở tâm 144°.",
        "Khảo sát môn học yêu thích: Toán 35%, Ngữ văn",
        "Nhiệt độ lúc 6h là 22°C, lúc 12h là 31°C. Nhiệt",
        "Biểu đồ quạt có 3 phần: 45%, 35% và phần còn",
        "Bảng điểm 5 bài kiểm tra của Lan là: 8; 9;",
        "Số cốc nước một bạn uống từ thứ Hai đến thứ"
      ],
      "m-ratio": [
        "Một xe đi đều 12 km trong 2 giờ. Cùng vận tốc,",
        "Chọn các cặp đại lượng tỉ lệ thuận trong điều",
        "Cho y = −3x. Khi x = 4 thì y bằng bao nhiêu?",
        "Cho y tỉ lệ thuận với x theo hệ số tỉ lệ 5.",
        "Chọn các cặp đại lượng tỉ lệ nghịch trong điều",
        "Cho y tỉ lệ thuận với x. Khi x = 5 thì y =",
        "Nếu x và y tỉ lệ thuận với nhau và x tăng 3"
      ],
      "m-algebra": [
        "Tính giá trị 3x² − 2 khi x = 2.",
        "Tính x²−2x+1 tại x=3.",
        "Thu gọn 2x + 5x − 3. Hệ số của x trong kết",
        "Cho đa thức P(x) = 4x³ − 5x + 2. Chọn các khẳng",
        "Tính giá trị của đa thức M(x) = x² - 3x + 2",
        "Kết quả phép nhân 2x(3x - 4) là:",
        "Đa thức x² + 1 không có nghiệm thực nào.",
        "Một hình chữ nhật có chiều dài x + 3 (cm) và",
        "Kết quả phép nhân (x + 2)(x - 3) là:",
        "Thương của phép chia (6x³ - 4x²) : (2x²) là:",
        "Một taxi tính giá mở cửa 15 nghìn đồng và 12"
      ],
      "m-probability": [
        "Trong 100 lần thử, một biến cố xảy ra 40 lần.",
        "Rút ngẫu nhiên một thẻ từ hộp có bốn thẻ ghi",
        "Một cầu thủ ném trúng rổ 9 lần trong 20 lần",
        "Một hộp có 3 bi đỏ, 2 bi xanh và 5 bi vàng",
        "Gieo một con xúc xắc cân đối. Xác suất ra mặt",
        "Một vòng quay chia 8 ô bằng nhau đánh số 1",
        "Nếu tung đồng xu 4 lần đều ra mặt sấp thì lần",
        "Trong 25 lần tung đồng xu, mặt sấp xuất hiện",
        "Một lớp có 18 nam và 22 nữ. Chọn ngẫu nhiên",
        "Nếu hai biến cố có khả năng xảy ra như nhau"
      ],
      "m-triangle": [
        "Tam giác ABC có đường trung tuyến AM và BM",
        "Một tam giác có cạnh dài 5 cm và 8 cm. Những",
        "I là giao điểm ba đường phân giác của tam giác",
        "Chọn các phát biểu đúng.",
        "Trọng tâm chia trung tuyến từ đỉnh theo tỉ",
        "Chọn tất cả bộ ba độ dài có thể tạo thành tam",
        "Trực tâm của một tam giác tù luôn nằm ở bên"
      ],
      "m-solid": [
        "Hình lập phương cạnh 3 cm có thể tích bao nhiêu",
        "Một thanh gỗ hình hộp chữ nhật 2 cm × 3 cm",
        "Một hình lăng trụ đứng có đáy là tam giác đều.",
        "Hình lập phương cạnh 3 cm có diện tích toàn",
        "Lăng trụ đứng tam giác có chiều cao 10 cm.",
        "Một phòng học dạng hình hộp chữ nhật dài 8",
        "Hình hộp chữ nhật có thể tích 120 cm³, chiều",
        "Cần ít nhất bao nhiêu cm² bìa cứng để dán kín",
        "Một bể nước dài 2 m, rộng 1,5 m đang chứa nước"
      ],
      "s-methods": [
        "Một bạn đo chiều dài 3 lần được 12 cm, 13 cm",
        "Việc nào giúp phép đo đáng tin cậy hơn?",
        "Cốc rỗng có khối lượng 90 g. Cốc chứa nước",
        "Một thước có 10 khoảng bằng nhau trên đoạn",
        "Lớp em theo dõi chiều cao cây đậu trong hai",
        "Nam đo thời gian bi lăn qua 3 lần được: 2,4"
      ],
      "s-atoms": [
        "Một nguyên tử trung hòa có 11 proton. Tổng",
        "Chọn các cách biểu diễn cùng đại lượng xác",
        "Một nguyên tử có A = 35 và 17 proton. Số neutron",
        "Chọn tất cả phát biểu đúng về số hiệu nguyên",
        "Nguyên tử Magnesium (Z = 12) có cấu tạo lớp",
        "Nguyên tử Chlorine (Z = 17) có 3 lớp electron"
      ],
      "s-molecules": [
        "Có 4 phân tử O₂. Tổng cộng có bao nhiêu nguyên",
        "Hai phân tử H₂SO₄ có tổng cộng bao nhiêu nguyên",
        "Chọn phát biểu đúng về công thức hóa học.",
        "Ba phân tử CO₂ có tổng cộng bao nhiêu nguyên",
        "Năm phân tử CH₄ có tổng cộng bao nhiêu nguyên",
        "So sánh khí oxygen (O₂) và khí ozone (O₃).",
        "Trong hợp chất SO₃ (biết O có hóa trị II),",
        "Chất ion như muối ăn (NaCl) thường có đặc điểm",
        "Trong hợp chất NH₃ (biết H có hóa trị I), hóa"
      ],
      "s-speed": [
        "Xe chạy 90 km trong 1,5 giờ. Tốc độ trung bình",
        "Một bạn đi 2,4 km trong 0,5 giờ. Tốc độ trung",
        "Chọn các nhận xét đúng về đồ thị quãng đường–thời",
        "Đổi 54 km/h sang m/s.",
        "Chọn các yếu tố làm quãng đường từ lúc người",
        "Một ô tô đi với tốc độ 60 km/h trong 2,5 giờ."
      ],
      "s-sound": [
        "Một nguồn âm dao động 40 lần trong 2 giây.",
        "Một nguồn âm có tần số 50 Hz. Nguồn âm cần",
        "Một nguồn âm có tần số 25 Hz. Trong 4 giây,",
        "Trong phòng trống, tiếng nói nghe vang hơn.",
        "Con ong bay đi tìm mật đập cánh 880 lần trong",
        "Tiếng vang chỉ nghe rõ khi âm phản xạ đến tai",
        "Chọn các biện pháp hiệu quả để chống ô nhiễm",
        "Trong rạp chiếu phim, người ta làm tường gồ",
        "Một dây đàn có tần số 250 Hz. Trong 4 giây"
      ],
      "s-light": [
        "Vật cách gương 75 cm. Khoảng cách giữa vật",
        "Đặc điểm nào đúng với ảnh qua gương phẳng?",
        "Góc tới là 38°. Góc giữa tia tới và tia phản",
        "Chọn các việc có ứng dụng sự phản xạ ánh sáng",
        "Một vật cách gương phẳng 1,2 m. Khoảng cách",
        "Đặt một cây bút trước gương phẳng. Chọn các",
        "Tia tới hợp với mặt gương phẳng một góc 30°.",
        "Chiếu tia sáng vuông góc với mặt gương phẳng",
        "Nhờ hiện tượng phản xạ ánh sáng nào mà ta có",
        "Gương phẳng có thể giúp nhìn thấy vật bị khuất",
        "Góc phản xạ bằng 28°. Góc hợp bởi tia phản"
      ],
      "s-magnet": [
        "Bẻ một thanh nam châm thành 3 mảnh. Ba mảnh",
        "Trên mặt la bàn, hướng bắc ứng với 0°, hướng",
        "Chọn các mô tả đúng về đường sức từ ngoài một",
        "Đưa nam châm lại gần: đinh sắt, dây đồng, kẹp",
        "Chọn các thao tác đúng khi dùng la bàn.",
        "Trên từ phổ của thanh nam châm, nơi nào các",
        "Đưa một thanh đồng vào gần la bàn đang ổn định",
        "Khi đổi chiều dòng điện chạy qua cuộn dây của",
        "Lõi bên trong nam châm điện thường làm bằng"
      ],
      "s-photosynthesis": [
        "Để phân giải hoàn toàn 1 phân tử glucose, tế",
        "Những yếu tố nào có thể ảnh hưởng đến tốc độ",
        "Khí carbon dioxide chiếm khoảng 0,04% thể tích",
        "Chọn các vai trò của quang hợp đối với sự sống",
        "Phơi khô hạt thóc, hạt ngô trước khi cất trữ",
        "Khi trồng cây trong nhà kính hiện đại, người",
        "Tưới nước ngập úng lâu ngày dễ làm cây chết"
      ],
      "s-water": [
        "Một quả dưa hấu nặng 2 kg, trong đó nước chiếm",
        "Chọn các thói quen hỗ trợ trao đổi chất khỏe",
        "Chọn các việc giúp phòng ngộ độc thực phẩm.",
        "Nước chiếm khoảng 70% khối lượng cơ thể người.",
        "Trong nông nghiệp, nên tưới nước cho cây vào",
        "Khi bị sốt cao hoặc tiêu chảy, cơ thể mất nhiều"
      ],
      "s-living": [
        "Một cây cao từ 12 cm lên 19 cm. Chiều cao tăng",
        "Chọn các hiện tượng là cảm ứng ở thực vật.",
        "Cắt một củ khoai tây thành 4 mảnh, mỗi mảnh",
        "Chọn các ví dụ về tập tính học được.",
        "Cây con tạo ra bằng sinh sản vô tính (như chiết",
        "Lợi ích lớn nhất của sinh sản hữu tính so với",
        "Ngủ đủ giấc, ăn đủ chất và vận động hợp lí",
        "Nhiều loại quả khi chín có màu đẹp, mùi thơm"
      ]
    }
  };
  const bai = new Map((window.GRADE7?.subjects || []).flatMap(mon => mon.units).map(u => [u.id, u.questions]));
  Object.entries(HA).forEach(([muc, theoBai]) => Object.entries(theoBai).forEach(([ma, ds]) =>
    (bai.get(ma) || []).forEach(q => { if (q.level === "Vận dụng" && !q.key && ds.some(d => q.prompt.startsWith(d))) q.level = muc; })));
})();
