/* Lý thuyết củng cố Khoa học tự nhiên 7 (Kết nối tri thức), cùng cấu trúc với ly-thuyet-toan.js. Nội dung tự biên soạn. */
(() => {
  const E = (task, steps, answer) => ({ task, steps, answer });
  const Q = (question, answer) => ({ question, answer });
  const L = (no, title, plain, points, examples, check, figure = "") => ({ no, title, plain, points, examples, check, figure });
  const X = (wrong, right, why) => ({ wrong, right, why });
  const store = window.NEM_LY_THUYET = window.NEM_LY_THUYET || {};

  store["s-methods"] = {
    before: ["Số đo luôn gồm hai phần: con số và đơn vị, ví dụ 12 cm.", "Độ chia nhỏ nhất là khoảng cách giữa hai vạch liền nhau trên dụng cụ.", "Trung bình cộng = tổng các số đo chia cho số lần đo."],
    lessons: [
      L("Bài 1", "Phương pháp tìm hiểu tự nhiên", "Nhà khoa học làm việc giống thám tử: thấy điều lạ, đặt câu hỏi, đoán câu trả lời, tìm bằng chứng rồi mới kết luận.",
        ["Bước 1: Quan sát và đặt câu hỏi.", "Bước 2: Đưa ra dự đoán (giả thuyết).", "Bước 3: Lập kế hoạch kiểm tra dự đoán.", "Bước 4: Thực hiện kế hoạch. Nếu kết quả không khớp thì quay lại bước 2.", "Bước 5: Viết báo cáo, trình bày kết quả."],
        [E("Bạn Mai thấy cây đặt cạnh cửa sổ lớn nhanh hơn cây ở góc nhà. Hãy sắp xếp việc Mai làm theo 5 bước.", ["Quan sát, hỏi: “Ánh sáng có làm cây lớn nhanh hơn không?”", "Dự đoán: cây đủ ánh sáng lớn nhanh hơn.", "Kế hoạch: hai chậu cây giống nhau, cùng đất, cùng nước, chỉ khác ánh sáng.", "Thực hiện: đo chiều cao mỗi tuần, ghi vào bảng.", "Báo cáo: so sánh số liệu rồi kết luận."], "Chỉ thay đổi MỘT yếu tố là ánh sáng thì kết luận mới đáng tin.")],
        Q("Dự đoán đến trước hay sau khi làm thí nghiệm?", "Trước. Thí nghiệm dùng để kiểm tra xem dự đoán đúng hay sai."), "steps"),
      L("Bài 1 (tiếp)", "Các kĩ năng và dụng cụ đo", "Kĩ năng giống như bộ đồ nghề: quan sát để thu thông tin, phân loại để sắp xếp, đo để có con số, dự báo để đoán điều sắp xảy ra.",
        ["Quan sát: dùng giác quan hoặc dụng cụ để thu nhận thông tin.", "Phân loại: xếp các vật vào nhóm theo đặc điểm chung.", "Liên kết: nối thông tin mới với điều đã biết để rút ra kết luận.", "Đo: ước lượng → chọn dụng cụ phù hợp → đo → đọc kết quả.", "Dự báo: dựa vào số liệu, quy luật để nói điều có thể xảy ra.", "Đồng hồ đo thời gian hiện số dùng cùng cổng quang điện để đo khoảng thời gian rất ngắn."],
        [E("Ba lần đo chiều dài bàn: 120,1 cm; 119,9 cm; 120,0 cm. Kết quả nên ghi là bao nhiêu?", ["Cộng ba số đo: 120,1 + 119,9 + 120 = 360.", "Chia cho 3 lần đo: 360 : 3 = 120."], "120,0 cm."),
         E("Bầu trời đầy mây đen, gió mạnh. An nói: “Sắp mưa”. An dùng kĩ năng gì?", ["Mây đen, gió mạnh là điều quan sát được.", "“Sắp mưa” là điều chưa xảy ra, suy ra từ hiện tượng đã thấy."], "Kĩ năng dự báo (dựa trên quan sát).")],
        Q("Vì sao nên đo nhiều lần rồi lấy trung bình?", "Để giảm bớt ảnh hưởng của sai số trong từng lần đo."))
    ],
    mistakes: [X("Thay đổi cả ánh sáng lẫn lượng nước cùng lúc", "Mỗi lần chỉ thay đổi một yếu tố", "Thay đổi hai thứ thì không biết thứ nào gây ra kết quả."), X("Ghi kết quả là “12”", "Ghi “12 cm”", "Thiếu đơn vị thì không biết 12 cm hay 12 m."), X("Kết quả khác dự đoán nên sửa số liệu", "Giữ nguyên số liệu, xem lại dự đoán", "Dự đoán sai là chuyện bình thường trong khoa học.")]
  };

  store["s-atoms"] = {
    before: ["Mọi vật quanh ta đều được tạo nên từ những hạt vô cùng nhỏ.", "Điện tích có hai loại: dương (+) và âm (−). Một dương gặp một âm thì trung hòa nhau.", "amu là đơn vị khối lượng dùng cho hạt rất nhỏ như nguyên tử."],
    lessons: [
      L("Bài 2", "Nguyên tử", "Hãy hình dung hệ Mặt Trời thu nhỏ: hạt nhân ở giữa như Mặt Trời, các electron chuyển động xung quanh theo từng lớp.",
        ["Hạt nhân gồm proton (mang điện +1) và neutron (không mang điện).", "Vỏ gồm các electron (mang điện −1), xếp thành từng lớp từ trong ra ngoài.", "Nguyên tử trung hòa về điện: số proton = số electron.", "Lớp thứ nhất chứa nhiều nhất 2 electron, lớp thứ hai nhiều nhất 8 electron. Xếp đầy lớp trong rồi mới ra lớp ngoài.", "Khối lượng nguyên tử (amu) ≈ số proton + số neutron, vì electron rất nhẹ."],
        [E("Nguyên tử sodium có 11 proton và 12 neutron. Tìm số electron, cách xếp lớp và khối lượng.", ["Số electron = số proton = 11.", "Lớp 1 có 2, còn 11 − 2 = 9. Lớp 2 có 8, còn 9 − 8 = 1. Lớp 3 có 1.", "Khối lượng: 11 + 12 = 23."], "11 electron, xếp 2 – 8 – 1; khối lượng khoảng 23 amu.")],
        Q("Nguyên tử oxygen có 8 proton. Các electron xếp thế nào?", "Có 8 electron: lớp 1 có 2, lớp 2 có 6."), "atom"),
      L("Bài 3", "Nguyên tố hóa học", "Số proton giống như số căn cước của nguyên tố: cứ có 8 proton thì là oxygen, không thể là nguyên tố khác.",
        ["Nguyên tố hóa học là tập hợp những nguyên tử có cùng số proton.", "Kí hiệu gồm một hoặc hai chữ cái. Chữ đầu viết HOA, chữ sau viết thường: Ca, Na, Cl.", "Một số kí hiệu lấy từ tên Latin: sodium là Na, potassium là K, iron là Fe.", "Các nguyên tử cùng số proton vẫn có thể khác số neutron."],
        [E("Nguyên tử X có 6 proton, 6 neutron. Nguyên tử Y có 6 proton, 8 neutron. X và Y có cùng nguyên tố không?", ["Chỉ nhìn số proton: cả hai đều có 6.", "Số neutron khác nhau không làm đổi nguyên tố."], "Cùng nguyên tố carbon (C)."),
         E("Phân biệt cách viết Co và CO.", ["Co: chữ o viết thường, là MỘT nguyên tố, cobalt.", "CO: hai chữ hoa, là HAI nguyên tố C và O trong một phân tử."], "Co là cobalt; CO là carbon monoxide.")],
        Q("Viết kí hiệu của hydrogen, carbon, calcium.", "H, C, Ca.")),
      L("Bài 4", "Bảng tuần hoàn các nguyên tố hóa học", "Bảng tuần hoàn như khu chung cư: số ô là số nhà, chu kì là tầng (hàng ngang), nhóm là dãy (cột dọc). Biết địa chỉ là đoán được tính chất.",
        ["Các nguyên tố xếp theo điện tích hạt nhân tăng dần.", "Số thứ tự ô = số proton = số electron.", "Số thứ tự chu kì = số lớp electron.", "Số thứ tự nhóm A = số electron lớp ngoài cùng (trừ helium).", "Phần lớn nguyên tố là kim loại (bên trái, ở giữa); phi kim ở bên phải; khí hiếm ở cột cuối cùng, nhóm VIIIA."],
        [E("Nguyên tử magnesium có 12 electron, xếp 2 – 8 – 2. Tìm vị trí trong bảng tuần hoàn.", ["12 electron nên ở ô số 12.", "Có 3 lớp electron nên ở chu kì 3.", "Lớp ngoài cùng có 2 electron nên thuộc nhóm IIA."], "Ô 12, chu kì 3, nhóm IIA.")],
        Q("Nguyên tố ở chu kì 2, nhóm VIIA có mấy lớp electron, mấy electron lớp ngoài cùng?", "2 lớp, lớp ngoài cùng có 7 electron. Đó là fluorine."))
    ],
    mistakes: [X("Neutron mang điện âm", "Neutron không mang điện; electron mang điện âm", "Mẹo: neutron – “neutral” – trung hòa."), X("Viết kí hiệu calcium là CA hoặc ca", "Ca", "Chữ đầu viết hoa, chữ sau viết thường."), X("Số chu kì là số electron lớp ngoài cùng", "Số chu kì là số LỚP electron", "Hàng ngang → số lớp; cột dọc nhóm A → electron lớp ngoài cùng.")]
  };

  store["s-molecules"] = {
    before: ["Kí hiệu: H là hydrogen, O là oxygen, C là carbon, N là nitrogen, Na là sodium, Cl là chlorine.", "Khối lượng nguyên tử hay dùng (amu): H = 1; C = 12; N = 14; O = 16; Na = 23; S = 32; Cl = 35,5.", "Số nhỏ viết dưới, bên phải kí hiệu cho biết số nguyên tử: H₂O có 2 H và 1 O."],
    lessons: [
      L("Bài 5", "Phân tử – Đơn chất – Hợp chất", "Nguyên tử như viên gạch Lego. Phân tử là mô hình ghép từ các viên gạch. Chỉ dùng một loại gạch: đơn chất. Dùng từ hai loại: hợp chất.",
        ["Đơn chất tạo từ MỘT nguyên tố: O₂, N₂, Fe.", "Hợp chất tạo từ HAI nguyên tố trở lên: H₂O, CO₂, NaCl.", "Phân tử là hạt đại diện cho chất, thể hiện đầy đủ tính chất hóa học của chất.", "Khối lượng phân tử = tổng khối lượng các nguyên tử trong phân tử."],
        [E("Tính khối lượng phân tử carbon dioxide CO₂.", ["Đếm nguyên tử: 1 C và 2 O.", "1 · 12 + 2 · 16 = 44."], "44 amu."),
         E("Phân loại: O₃, NH₃, Cu.", ["O₃ chỉ có một nguyên tố O.", "NH₃ có hai nguyên tố N và H.", "Cu chỉ có một nguyên tố."], "O₃ và Cu là đơn chất; NH₃ là hợp chất.")],
        Q("Tính khối lượng phân tử nước H₂O.", "2 · 1 + 1 · 16 = 18 amu.")),
      L("Bài 6", "Giới thiệu về liên kết hóa học", "Nguyên tử “thích” có lớp ngoài cùng bền vững như khí hiếm. Có hai cách đạt được: CHO – NHẬN electron, hoặc GÓP CHUNG electron.",
        ["Khí hiếm có 8 electron lớp ngoài cùng (riêng helium có 2) nên rất bền.", "Liên kết ion: kim loại nhường electron thành ion dương, phi kim nhận electron thành ion âm, hai ion hút nhau. Ví dụ NaCl.", "Liên kết cộng hóa trị: hai nguyên tử góp chung electron. Thường gặp giữa các phi kim. Ví dụ H₂, H₂O.", "Chất ion thường là chất rắn, khó nóng chảy, khó bay hơi; tan trong nước thì dẫn điện.", "Chất cộng hóa trị có thể rắn, lỏng, khí; thường dễ nóng chảy, dễ bay hơi hơn."],
        [E("Giải thích sự tạo thành NaCl.", ["Na có 1 electron lớp ngoài cùng, nhường đi thành ion Na⁺.", "Cl có 7 electron lớp ngoài cùng, nhận thêm 1 thành ion Cl⁻ có 8 electron ngoài cùng.", "Na⁺ và Cl⁻ trái dấu nên hút nhau."], "NaCl có liên kết ion."),
         E("Trong H₂O, mỗi nguyên tử góp chung mấy electron?", ["O có 6 electron lớp ngoài cùng, cần thêm 2 để đủ 8.", "Mỗi H có 1 electron, cần thêm 1 để đủ 2.", "O góp chung với mỗi H một cặp electron."], "O góp 2 electron, mỗi H góp 1; có 2 cặp electron dùng chung.")],
        Q("Vì sao nguyên tử khí hiếm khó liên kết với nguyên tử khác?", "Vì lớp electron ngoài cùng của chúng đã bền vững."), "bond"),
      L("Bài 7", "Hóa trị và công thức hóa học", "Hóa trị giống như số “bàn tay” của nguyên tử. H có 1 tay, O có 2 tay. Các tay phải nắm hết với nhau, không tay nào thừa.",
        ["Hóa trị biểu thị khả năng liên kết của nguyên tử. H hóa trị I, O hóa trị II.", "Quy tắc: chỉ số · hóa trị của nguyên tố này = chỉ số · hóa trị của nguyên tố kia.", "Lập công thức: viết kí hiệu, đổi chéo hóa trị xuống làm chỉ số, rồi rút gọn.", "Phần trăm khối lượng = khối lượng nguyên tố trong phân tử : khối lượng phân tử · 100%."],
        [E("Lập công thức của hợp chất gồm N (hóa trị III) và H (hóa trị I).", ["Gọi công thức là NₓHᵧ.", "Quy tắc: x · III = y · I.", "Chọn x = 1 thì y = 3."], "NH₃."),
         E("Lập công thức của C (hóa trị IV) và O (hóa trị II).", ["Đổi chéo: C có chỉ số 2, O có chỉ số 4.", "Rút gọn 2 : 4 thành 1 : 2.", "Kiểm tra: 1 · 4 = 2 · 2."], "CO₂."),
         E("Tính phần trăm khối lượng của O trong H₂O.", ["Khối lượng phân tử: 2 · 1 + 16 = 18.", "Khối lượng O: 16.", "16 : 18 · 100% ≈ 88,9%."], "Khoảng 88,9%.")],
        Q("Tính hóa trị của S trong H₂S.", "2 · I = 1 · hóa trị của S, nên S có hóa trị II."), "valence")
    ],
    mistakes: [X("O₂ là hợp chất vì có 2 nguyên tử", "O₂ là đơn chất", "Đếm số NGUYÊN TỐ, không đếm số nguyên tử."), X("2O và O₂ như nhau", "2O là hai nguyên tử rời; O₂ là một phân tử gồm hai nguyên tử", "Số đứng trước là số hạt, số nhỏ dưới là số nguyên tử trong phân tử."), X("Giữ nguyên C₂O₄ cho hợp chất C (IV) và O (II)", "Rút gọn thành CO₂", "Ở bài lập công thức theo hóa trị, chọn chỉ số nhỏ nhất.")]
  };

  store["s-speed"] = {
    before: ["1 km = 1000 m; 1 giờ = 60 phút = 3600 giây.", "Đổi phút ra giờ: chia cho 60. 30 phút = 0,5 giờ; 15 phút = 0,25 giờ.", "Đọc biểu đồ: dóng xuống trục ngang và dóng sang trục đứng."],
    lessons: [
      L("Bài 8", "Tốc độ chuyển động", "Tốc độ 40 km/h nghĩa là: mỗi giờ đi được 40 km. Ai đi được nhiều hơn trong cùng một thời gian thì nhanh hơn.",
        ["Tốc độ = quãng đường : thời gian, viết là v = s : t.", "Suy ra s = v · t và t = s : v.", "Đơn vị thường dùng: m/s và km/h.", "Đổi: m/s sang km/h thì NHÂN 3,6; km/h sang m/s thì CHIA 3,6."],
        [E("Bạn An đi xe đạp 3 km hết 15 phút. Tính tốc độ ra km/h và m/s.", ["Đổi thời gian: 15 phút = 0,25 giờ.", "v = 3 : 0,25 = 12 (km/h).", "Đổi: 12 : 3,6 ≈ 3,3 (m/s)."], "12 km/h, khoảng 3,3 m/s."),
         E("Xe máy đi 40 km/h trong 1,5 giờ. Tính quãng đường.", ["Cần tìm s nên dùng s = v · t.", "40 · 1,5 = 60."], "60 km.")],
        Q("Đi 100 km với tốc độ 50 km/h hết bao lâu?", "t = 100 : 50 = 2 giờ."), "speedtri"),
      L("Bài 9", "Đo tốc độ", "Muốn biết tốc độ thì đo hai thứ: đi được bao xa và hết bao lâu. Rồi làm phép chia.",
        ["Đo quãng đường bằng thước, đo thời gian bằng đồng hồ bấm giây.", "Vật đi rất nhanh trong thời gian ngắn: dùng đồng hồ đo thời gian hiện số và cổng quang điện. Vật qua cổng thứ nhất thì đồng hồ chạy, qua cổng thứ hai thì dừng.", "Thiết bị “bắn tốc độ” dùng để kiểm tra tốc độ xe trên đường.", "Tốc độ = khoảng cách giữa hai cổng : thời gian đồng hồ ghi được."],
        [E("Hai cổng quang điện cách nhau 20 cm. Đồng hồ ghi 0,4 s. Tính tốc độ của viên bi.", ["Đổi 20 cm = 0,2 m.", "v = 0,2 : 0,4 = 0,5."], "0,5 m/s."),
         E("Camera ghi một ô tô chạy qua đoạn đường 10 m hết 0,5 s. Đường giới hạn 60 km/h. Xe có vượt quá không?", ["v = 10 : 0,5 = 20 (m/s).", "Đổi: 20 · 3,6 = 72 (km/h).", "So sánh: 72 > 60."], "Xe chạy 72 km/h, đã vượt quá giới hạn.")],
        Q("Vì sao dùng cổng quang điện chính xác hơn bấm giây bằng tay khi vật đi rất nhanh?", "Vì tay người phản ứng chậm, còn cổng quang điện tự bật và tắt đồng hồ.")),
      L("Bài 10", "Đồ thị quãng đường – thời gian", "Đồ thị kể lại chuyến đi: đường dốc lên là đang đi, đường nằm ngang là đang dừng nghỉ.",
        ["Trục ngang ghi thời gian, trục đứng ghi quãng đường.", "Đường thẳng nghiêng: chuyển động với tốc độ không đổi.", "Đường càng dốc thì đi càng nhanh.", "Đường nằm ngang: đứng yên.", "Tính tốc độ: lấy quãng đường đi thêm chia cho thời gian đi thêm."],
        [E("Đồ thị cho thấy: từ 0 đến 1 giờ đi được 30 km; từ 1 đến 2 giờ nằm ngang ở 30 km; từ 2 đến 3 giờ lên tới 50 km. Mô tả chuyến đi.", ["Giờ đầu: 30 : 1 = 30 (km/h).", "Từ 1 đến 2 giờ: quãng đường không tăng nên đứng yên.", "Từ 2 đến 3 giờ: đi thêm 50 − 30 = 20 (km), tốc độ 20 : 1 = 20 (km/h)."], "Đi 30 km/h, nghỉ 1 giờ, rồi đi tiếp 20 km/h.")],
        Q("Trên cùng một đồ thị, đường của xe A dốc hơn xe B. Xe nào nhanh hơn?", "Xe A."), "stgraph"),
      L("Bài 11", "Tốc độ và an toàn giao thông", "Xe càng nhanh thì khi phanh càng trượt xa mới dừng, và người lái càng có ít thời gian xử lí. Vì vậy phải giữ khoảng cách.",
        ["Tốc độ càng lớn thì va chạm càng nguy hiểm.", "Trong lúc người lái nhận ra nguy hiểm, xe vẫn chạy thêm một đoạn.", "“Quy tắc 3 giây”: khoảng cách an toàn (m) ≈ tốc độ (m/s) · 3 (s).", "Trời mưa, đường trơn, tầm nhìn kém: phải đi chậm và giữ khoảng cách xa hơn.", "Biển báo khoảng cách và luật giao thông luôn được ưu tiên hơn cách ước lượng này."],
        [E("Xe chạy 54 km/h. Theo quy tắc 3 giây cần cách xe trước khoảng bao nhiêu mét?", ["Đổi: 54 : 3,6 = 15 (m/s).", "Quãng đường trong 3 giây: 15 · 3 = 45 (m)."], "Khoảng 45 m."),
         E("Người lái mất 1 giây mới kịp phanh. Xe đang chạy 72 km/h thì đi thêm bao xa trong 1 giây đó?", ["Đổi: 72 : 3,6 = 20 (m/s).", "Trong 1 giây: 20 · 1 = 20 (m)."], "20 m.")],
        Q("Vì sao trời mưa phải giữ khoảng cách xa hơn?", "Đường trơn nên xe phải trượt xa hơn mới dừng, và tầm nhìn cũng kém hơn."))
    ],
    mistakes: [X("Lấy 3 km : 15 phút = 0,2 km/h", "Đổi 15 phút = 0,25 giờ trước, được 12 km/h", "Muốn ra km/h thì thời gian phải là giờ."), X("20 m/s nhỏ hơn 60 km/h vì 20 < 60", "20 m/s = 72 km/h, lớn hơn 60 km/h", "Phải đổi về cùng đơn vị rồi mới so sánh."), X("Đường nằm ngang trên đồ thị là đang đi trên đường bằng", "Đường nằm ngang là đang đứng yên", "Đồ thị không phải là hình vẽ con đường.")]
  };

  store["s-sound"] = {
    before: ["Dao động là chuyển động qua lại quanh một vị trí cân bằng, như chiếc xích đu.", "Quãng đường = tốc độ · thời gian.", "Âm truyền trong không khí với tốc độ khoảng 340 m/s."],
    lessons: [
      L("Bài 12", "Sóng âm", "Đặt tay lên cổ họng rồi nói “a…”, em thấy cổ rung lên. Mọi âm thanh đều bắt đầu từ một vật đang rung.",
        ["Vật phát ra âm gọi là nguồn âm. Nguồn âm đều dao động.", "Dao động lan truyền trong môi trường thành sóng âm.", "Âm truyền được trong chất rắn, lỏng, khí. KHÔNG truyền được trong chân không.", "Thông thường âm truyền trong chất rắn nhanh hơn chất lỏng, trong chất lỏng nhanh hơn chất khí."],
        [E("Khi gõ trống, vật nào dao động? Âm đến tai ta nhờ gì?", ["Mặt trống rung khi bị gõ, nên mặt trống là nguồn âm.", "Mặt trống làm lớp không khí bên cạnh dao động, rồi truyền tiếp đến tai."], "Mặt trống dao động; âm truyền đến tai qua không khí."),
         E("Vì sao hai phi hành gia ngoài khoảng không vũ trụ phải nói chuyện qua bộ đàm?", ["Ngoài đó gần như là chân không.", "Âm không truyền được trong chân không, còn sóng vô tuyến của bộ đàm thì truyền được."], "Vì âm không truyền được trong chân không.")],
        Q("Áp tai xuống đường ray có thể nghe tiếng tàu từ xa sớm hơn nghe qua không khí. Vì sao?", "Vì âm truyền trong thép nhanh hơn nhiều so với trong không khí. (Chỉ là ví dụ, tuyệt đối không làm thử vì rất nguy hiểm.)")),
      L("Bài 13", "Độ to và độ cao của âm", "Gảy dây đàn mạnh thì tiếng TO. Căng dây chặt hơn thì tiếng CAO (thanh) hơn. To – nhỏ và cao – thấp là hai chuyện khác nhau.",
        ["Biên độ là khoảng cách từ vị trí cân bằng đến vị trí xa nhất. Biên độ lớn → âm TO.", "Tần số là số dao động trong 1 giây, đơn vị héc (Hz). Tần số lớn → âm CAO (bổng); tần số nhỏ → âm THẤP (trầm).", "Tần số = số dao động : thời gian (giây).", "Tai người thường nghe được âm từ 20 Hz đến 20 000 Hz."],
        [E("Vật A dao động 300 lần trong 10 giây, vật B dao động 200 lần trong 5 giây. Vật nào phát âm cao hơn?", ["Tần số A: 300 : 10 = 30 (Hz).", "Tần số B: 200 : 5 = 40 (Hz).", "So sánh: 40 > 30."], "Vật B phát âm cao hơn."),
         E("Gõ trống nhẹ rồi gõ mạnh. Độ to thay đổi thế nào?", ["Gõ mạnh làm mặt trống rung với biên độ lớn hơn.", "Biên độ lớn hơn thì âm to hơn."], "Âm to hơn.")],
        Q("Giọng nữ thường cao hơn giọng nam. Đại lượng nào khác nhau?", "Tần số: giọng nữ thường có tần số lớn hơn."), "waves"),
      L("Bài 14", "Phản xạ âm. Chống ô nhiễm tiếng ồn", "Âm gặp tường thì dội lại như quả bóng đập vào tường. Tường cứng, phẳng thì dội mạnh; rèm mềm thì “nuốt” bớt âm.",
        ["Âm dội lại khi gặp vật chắn gọi là âm phản xạ.", "Tiếng vang: nghe được âm phản xạ tách riêng, chậm hơn âm trực tiếp ít nhất 1/15 giây.", "Vật cứng, bề mặt nhẵn (đá, kính, gạch) phản xạ âm tốt.", "Vật mềm, xốp, bề mặt gồ ghề (rèm, mút, thảm) phản xạ âm kém, hấp thụ âm tốt.", "Chống ồn theo ba hướng: giảm ở nguồn, phân tán trên đường truyền, ngăn không cho đến tai."],
        [E("Hét to trước vách núi, sau 2 giây nghe tiếng vang. Tính khoảng cách đến vách núi (âm truyền 340 m/s).", ["Trong 2 giây âm đi được: 340 · 2 = 680 (m).", "Quãng đường này gồm cả đi VÀ về.", "Khoảng cách: 680 : 2 = 340 (m)."], "340 m."),
         E("Nhà em ở cạnh đường lớn. Nêu ba cách giảm ồn.", ["Ở nguồn: hạn chế bóp còi.", "Trên đường truyền: trồng cây xanh, xây tường chắn.", "Trước khi đến tai: đóng cửa kính, treo rèm."], "Mỗi cách tác động vào một chặng khác nhau.")],
        Q("Vì sao phòng hát thường dán tấm xốp hoặc treo rèm nhung?", "Vì vật mềm, xốp hấp thụ âm tốt, làm giảm âm phản xạ nên nghe rõ hơn."))
    ],
    mistakes: [X("Âm cao là âm to", "Cao – thấp do TẦN SỐ; to – nhỏ do BIÊN ĐỘ", "Tiếng muỗi vo ve cao nhưng rất nhỏ."), X("Khoảng cách tới vách = tốc độ · thời gian nghe tiếng vang", "Phải chia đôi", "Âm đã đi tới vách rồi quay về."), X("Âm truyền trong không khí nhanh nhất", "Thường nhanh nhất trong chất rắn", "Các hạt trong chất rắn ở sát nhau nên truyền dao động nhanh hơn.")]
  };

  store["s-light"] = {
    before: ["Góc vuông bằng 90°.", "Hai đường vuông góc tạo thành góc 90°.", "Điểm đối xứng qua một đường thẳng: cách đều đường thẳng đó, nằm ở hai phía, và đoạn nối vuông góc với đường thẳng."],
    lessons: [
      L("Bài 15", "Năng lượng ánh sáng. Tia sáng, vùng tối", "Ánh nắng làm ấm da và làm chạy máy tính bỏ túi dùng pin mặt trời, nên ánh sáng có năng lượng. Ánh sáng đi thẳng, gặp tay em thì bị chặn lại và tạo thành bóng trên tường.",
        ["Ánh sáng là một dạng năng lượng, có thể chuyển thành nhiệt năng, điện năng…", "Tia sáng được vẽ bằng một đường thẳng có mũi tên chỉ hướng truyền.", "Có ba loại chùm sáng: song song, hội tụ (gặp nhau dần), phân kì (loe rộng ra).", "Nguồn sáng hẹp: sau vật cản chỉ có vùng tối, ranh giới rõ nét.", "Nguồn sáng rộng: có vùng tối và vùng tối không hoàn toàn (nửa tối), ranh giới mờ dần."],
        [E("Vì sao bóng của bàn tay dưới một đèn nhỏ thì sắc nét, còn dưới bóng đèn ống dài thì nhòe?", ["Đèn nhỏ là nguồn sáng hẹp: chỉ có vùng tối, ranh giới rõ.", "Đèn ống dài là nguồn sáng rộng: có thêm vùng tối không hoàn toàn quanh vùng tối."], "Do nguồn sáng rộng tạo thêm vùng nửa tối ở mép bóng.")],
        Q("Pin mặt trời chuyển năng lượng ánh sáng thành dạng năng lượng nào?", "Thành điện năng.")),
      L("Bài 16", "Sự phản xạ ánh sáng", "Ánh sáng gặp gương thì bật lại, giống quả bóng bi-a bật vào thành bàn: đến nghiêng bao nhiêu thì bật ra nghiêng bấy nhiêu.",
        ["Pháp tuyến là đường VUÔNG GÓC với gương tại điểm tới.", "Góc tới i: góc giữa tia tới và PHÁP TUYẾN. Góc phản xạ i’: góc giữa tia phản xạ và pháp tuyến.", "Định luật: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến; góc phản xạ bằng góc tới.", "Phản xạ gương (bề mặt nhẵn): các tia bật theo một hướng, nhìn thấy ảnh.", "Phản xạ khuếch tán (bề mặt gồ ghề): các tia bật nhiều hướng, không thấy ảnh."],
        [E("Tia tới tạo với MẶT GƯƠNG góc 30°. Tính góc tới và góc phản xạ.", ["Pháp tuyến vuông góc với gương: 90°.", "Góc tới: 90° − 30° = 60°.", "Góc phản xạ bằng góc tới: 60°."], "Cả hai góc đều bằng 60°."),
         E("Góc giữa tia tới và tia phản xạ là 80°. Tính góc tới.", ["Pháp tuyến nằm chính giữa hai tia.", "80° : 2 = 40°."], "Góc tới bằng 40°.")],
        Q("Tia sáng chiếu vuông góc vào gương thì bật lại theo hướng nào?", "Góc tới bằng 0° nên tia phản xạ quay ngược lại đúng đường cũ."), "reflect"),
      L("Bài 17", "Ảnh của vật qua gương phẳng", "Em lùi xa gương 1 mét thì “em trong gương” cũng lùi 1 mét. Hai bên luôn cân nhau qua mặt gương.",
        ["Ảnh ảo: nhìn thấy trong gương nhưng không hứng được trên màn chắn.", "Ảnh cao bằng vật.", "Khoảng cách từ ảnh đến gương = khoảng cách từ vật đến gương.", "Dựng ảnh của một điểm: kẻ vuông góc xuống gương, kéo dài thêm một đoạn bằng đúng đoạn đó."],
        [E("Bạn Nam cao 1,5 m đứng cách gương 2 m. Ảnh cao bao nhiêu và cách Nam bao xa?", ["Ảnh cao bằng vật: 1,5 m.", "Ảnh cách gương 2 m, ở phía bên kia.", "Khoảng cách từ Nam đến ảnh: 2 + 2 = 4 (m)."], "Ảnh cao 1,5 m, cách Nam 4 m."),
         E("Nam bước lại gần gương 0,5 m. Khi đó Nam cách ảnh bao xa?", ["Nam còn cách gương: 2 − 0,5 = 1,5 (m).", "Ảnh cũng cách gương 1,5 m.", "1,5 + 1,5 = 3 (m)."], "3 m.")],
        Q("Ảnh trong gương phẳng có hứng được lên màn không?", "Không, vì đó là ảnh ảo."), "mirror")
    ],
    mistakes: [X("Góc tới là góc giữa tia tới và mặt gương", "Góc tới là góc giữa tia tới và PHÁP TUYẾN", "Đề cho góc với mặt gương thì lấy 90° trừ đi."), X("Đứng xa gương thì ảnh nhỏ đi", "Ảnh luôn cao bằng vật", "Ta thấy nhỏ hơn chỉ vì ảnh ở xa mắt hơn."), X("Mặt giấy trắng không phản xạ ánh sáng", "Có phản xạ, nhưng là phản xạ khuếch tán", "Nhờ ánh sáng phản xạ tới mắt ta mới nhìn thấy tờ giấy.")]
  };

  store["s-magnet"] = {
    before: ["Sắt, thép, cobalt, nickel bị nam châm hút. Đồng, nhôm, gỗ, nhựa thì không.", "Mạch điện phải kín thì mới có dòng điện chạy qua.", "Bốn hướng địa lí: Bắc (N), Nam (S), Đông (E), Tây (W)."],
    lessons: [
      L("Bài 18", "Nam châm", "Nam châm có hai đầu “tính cách” khác nhau: cực Bắc (N) và cực Nam (S). Giống nhau thì đẩy, khác nhau thì hút.",
        ["Nam châm hút các vật liệu từ: sắt, thép, cobalt, nickel.", "Mỗi nam châm luôn có hai cực N và S; hút mạnh nhất ở hai cực.", "Cùng tên thì ĐẨY nhau, khác tên thì HÚT nhau.", "Để tự do, kim nam châm luôn chỉ hướng Bắc – Nam: cực N chỉ hướng Bắc.", "Bẻ đôi một nam châm: mỗi nửa vẫn có đủ hai cực."],
        [E("Một nam châm mất nhãn. Làm sao biết đầu nào là cực Bắc nếu có một nam châm khác đã ghi rõ cực?", ["Đưa cực N của nam châm đã biết lại gần một đầu của nam châm mất nhãn.", "Nếu bị ĐẨY: đầu đó cùng tên, là cực N.", "Nếu bị HÚT: đầu đó khác tên, là cực S."], "Dựa vào quy tắc cùng tên đẩy, khác tên hút."),
         E("Một thanh kim loại bị nam châm hút ở cả hai đầu. Nó có chắc là nam châm không?", ["Thanh sắt thường cũng bị hút ở mọi chỗ.", "Muốn chắc là nam châm phải thấy có đầu bị ĐẨY."], "Không chắc, có thể chỉ là thanh sắt.")],
        Q("Hai cực S đặt gần nhau thì hút hay đẩy?", "Đẩy nhau, vì cùng tên.")),
      L("Bài 19", "Từ trường", "Quanh nam châm có một vùng “vô hình” tác dụng lực lên sắt và nam châm khác. Rắc mạt sắt lên tấm bìa phía trên nam châm thì vùng đó hiện hình.",
        ["Từ trường có ở xung quanh nam châm và xung quanh dây dẫn có dòng điện.", "Từ phổ là hình ảnh mạt sắt sắp xếp quanh nam châm. Chỗ mạt sắt dày thì từ trường mạnh.", "Đường sức từ: bên ngoài nam châm đi RA từ cực Bắc, đi VÀO cực Nam.", "Trái Đất cũng có từ trường, nhờ đó la bàn chỉ được hướng.", "Cực địa từ và cực địa lí của Trái Đất ở gần nhau nhưng không trùng nhau."],
        [E("Dùng la bàn tìm hướng Đông như thế nào?", ["Đặt la bàn nằm ngang, xa nam châm và đồ bằng sắt.", "Xoay la bàn cho đầu kim chỉ Bắc trùng với chữ N trên mặt chia độ.", "Đọc hướng ghi chữ E (hoặc Đ) trên mặt chia độ."], "Hướng ghi chữ E là hướng Đông.")],
        Q("Vì sao không nên để la bàn cạnh loa hoặc điện thoại?", "Vì trong đó có nam châm, từ trường của nó làm kim la bàn lệch."), "field"),
      L("Bài 20", "Chế tạo nam châm điện đơn giản", "Quấn dây điện quanh một chiếc đinh sắt rồi nối với pin, chiếc đinh hút được ghim giấy. Ngắt điện thì ghim rơi xuống: nam châm bật – tắt được.",
        ["Nam châm điện gồm: ống dây dẫn, lõi sắt non, nguồn điện.", "Có dòng điện → có từ tính. Ngắt dòng điện → mất từ tính.", "Lực hút mạnh hơn khi tăng dòng điện hoặc tăng số vòng dây.", "Đổi chiều dòng điện (đảo cực pin) thì hai cực từ đổi chỗ cho nhau."],
        [E("Cần cẩu nam châm điện nhấc sắt vụn rồi thả xuống bằng cách nào?", ["Đóng điện: có từ trường, sắt bị hút lên.", "Di chuyển đến nơi cần thả.", "Ngắt điện: hết từ tính, sắt rơi xuống."], "Bật điện để hút, ngắt điện để thả."),
         E("Đinh quấn 20 vòng hút 4 ghim giấy. Muốn hút nhiều hơn thì làm gì?", ["Quấn thêm vòng dây trên cùng chiếc đinh, hoặc", "Tăng số pin (vừa phải, tránh dây quá nóng)."], "Tăng số vòng dây hoặc tăng dòng điện.")],
        Q("Nam châm điện có ưu điểm gì so với nam châm vĩnh cửu?", "Bật – tắt được, thay đổi được lực hút và đổi được cực."), "electromagnet")
    ],
    mistakes: [X("Nam châm hút mọi kim loại", "Chỉ hút vật liệu từ như sắt, thép, cobalt, nickel", "Nhôm và đồng là kim loại nhưng không bị hút."), X("Bẻ đôi nam châm được một nửa toàn cực Bắc", "Mỗi nửa là một nam châm đủ hai cực", "Không thể tách riêng một cực."), X("Đường sức từ bên ngoài đi từ Nam sang Bắc", "Đi từ cực Bắc sang cực Nam", "Mẹo: bên ngoài thì RA Bắc, VÀO Nam.")]
  };

  store["s-photosynthesis"] = {
    before: ["Tế bào là đơn vị nhỏ nhất cấu tạo nên cơ thể sống.", "Khí oxygen (O₂) ta hít vào; khí carbon dioxide (CO₂) ta thở ra nhiều.", "Năng lượng không tự sinh ra, nó chuyển từ dạng này sang dạng khác."],
    lessons: [
      L("Bài 21", "Trao đổi chất và chuyển hóa năng lượng", "Cơ thể như một chiếc xe: phải đổ xăng (thức ăn, nước, oxygen), đốt để chạy, rồi thải khói (chất thải).",
        ["Trao đổi chất: cơ thể lấy các chất từ môi trường, biến đổi chúng, tạo năng lượng và trả chất thải ra môi trường.", "Chuyển hóa năng lượng: biến đổi năng lượng từ dạng này sang dạng khác. Ví dụ quang năng → hóa năng ở cây xanh.", "Nhờ hai quá trình này sinh vật mới sống, lớn lên, vận động và sinh sản được."],
        [E("Sau khi ăn cơm em có sức chạy nhảy. Năng lượng đã chuyển hóa thế nào?", ["Trong cơm có hóa năng (năng lượng trong chất dinh dưỡng).", "Khi chạy, cơ bắp dùng năng lượng đó.", "Một phần thành động năng, một phần thành nhiệt nên người nóng lên."], "Hóa năng → động năng và nhiệt năng.")],
        Q("Kể tên hai chất cơ thể người lấy vào và hai chất thải ra.", "Lấy vào: oxygen, nước (hoặc thức ăn). Thải ra: carbon dioxide, nước tiểu (hoặc mồ hôi).")),
      L("Bài 22", "Quang hợp ở thực vật", "Lá cây là nhà bếp chạy bằng ánh nắng: nguyên liệu là nước và khí carbon dioxide, món ăn làm ra là glucose, còn oxygen được thả ra ngoài.",
        ["Phương trình: Nước + Carbon dioxide → Glucose + Oxygen (cần ánh sáng và diệp lục).", "Lá là cơ quan quang hợp chính. Quang hợp diễn ra ở lục lạp, nơi có diệp lục màu xanh.", "Phiến lá rộng để nhận nhiều ánh sáng; khí khổng cho khí ra vào; gân lá dẫn nước tới và đưa đường đi.", "Năng lượng: quang năng được chuyển thành hóa năng cất trong chất hữu cơ."],
        [E("Điền vào sơ đồ: … + CO₂ → … + O₂.", ["Nguyên liệu còn thiếu là nước, rễ hút lên.", "Sản phẩm còn thiếu là glucose (chất hữu cơ)."], "Nước + CO₂ → Glucose + O₂."),
         E("Vì sao trồng nhiều cây xanh làm không khí trong lành hơn?", ["Khi quang hợp, cây lấy CO₂ vào.", "Cây thải O₂ ra."], "Cây giúp giảm CO₂ và bổ sung O₂.")],
        Q("Glucose tạo ra thường được cất giữ dưới dạng chất gì?", "Tinh bột."), "photo"),
      L("Bài 23", "Yếu tố ảnh hưởng đến quang hợp", "Nhà bếp thiếu lửa, thiếu nguyên liệu hoặc quá nóng thì đều nấu chậm. Quang hợp cũng vậy.",
        ["Ánh sáng: tăng thì quang hợp tăng, nhưng quá mạnh lại giảm. Cây ưa sáng: phượng, hoa giấy. Cây ưa bóng: lá lốt, trầu không.", "Carbon dioxide: tăng trong mức vừa phải thì quang hợp tăng; quá cao cây có thể bị ngộ độc.", "Nước: thiếu nước thì khí khổng đóng, CO₂ khó vào lá, quang hợp giảm.", "Nhiệt độ: phần lớn cây quang hợp tốt ở khoảng 25 đến 35°C."],
        [E("Vì sao người ta trồng lá lốt dưới tán cây lớn?", ["Lá lốt là cây ưa bóng, chỉ cần ánh sáng yếu.", "Cây lớn nhận ánh sáng mạnh ở trên, lá lốt dùng phần ánh sáng yếu bên dưới."], "Hợp nhu cầu ánh sáng và tận dụng được đất."),
         E("Trưa hè nắng gắt, cây thiếu nước thì quang hợp tăng hay giảm?", ["Thiếu nước nên khí khổng đóng lại để giữ nước.", "Khí khổng đóng thì CO₂ khó vào lá.", "Nhiệt độ quá cao cũng gây bất lợi."], "Quang hợp giảm.")],
        Q("Ban đêm người ta bật đèn cho vườn rau trong nhà kính để làm gì?", "Để cây có thêm ánh sáng, quang hợp lâu hơn và lớn nhanh hơn.")),
      L("Bài 24", "Thực hành: chứng minh quang hợp", "Tinh bột gặp iodine thì chuyển màu xanh tím. Ta dùng “thuốc thử” này để xem chỗ nào của lá đã quang hợp.",
        ["Để cây trong bóng tối khoảng 2 ngày cho lá dùng hết tinh bột cũ.", "Bịt một phần lá bằng giấy đen, rồi đặt cây ra chỗ sáng vài giờ.", "Ngắt lá, tẩy diệp lục bằng cồn đun cách thủy, rửa sạch, rồi nhỏ iodine.", "Phần không bị che: xanh tím (có tinh bột). Phần bị che: không có màu xanh tím.", "An toàn: cồn dễ cháy, phải đun cách thủy và có giáo viên hướng dẫn."],
        [E("Vì sao phần lá bị che không chuyển màu xanh tím?", ["Phần bị che không nhận được ánh sáng.", "Không có ánh sáng thì không quang hợp, không tạo tinh bột mới.", "Không có tinh bột thì iodine không đổi sang xanh tím."], "Chứng tỏ quang hợp cần ánh sáng.")],
        Q("Vì sao phải tẩy diệp lục trước khi nhỏ iodine?", "Để màu xanh của lá không che mất màu xanh tím.")),
      L("Bài 25", "Hô hấp tế bào", "Tế bào “đốt” đường một cách êm dịu để lấy năng lượng. Đây là chiều ngược lại với quang hợp.",
        ["Phương trình: Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng.", "Diễn ra chủ yếu ở ti thể, trong mọi tế bào sống, cả ngày lẫn đêm.", "Năng lượng tạo ra ở dạng ATP cho tế bào dùng, một phần thành nhiệt.", "So sánh: quang hợp TẠO chất hữu cơ, cất năng lượng. Hô hấp PHÂN GIẢI chất hữu cơ, giải phóng năng lượng."],
        [E("Vì sao khi chạy nhanh ta thở gấp và nóng người?", ["Cơ bắp cần nhiều năng lượng hơn nên tế bào hô hấp mạnh hơn.", "Hô hấp mạnh cần nhiều O₂, thải nhiều CO₂ nên phải thở gấp.", "Một phần năng lượng thành nhiệt làm người nóng lên."], "Vì hô hấp tế bào tăng mạnh.")],
        Q("Cây xanh có hô hấp vào ban ngày không?", "Có. Hô hấp diễn ra cả ngày lẫn đêm.")),
      L("Bài 26", "Yếu tố ảnh hưởng đến hô hấp tế bào", "Hạt, rau, quả sau khi hái vẫn đang “thở” và tiêu hao chất dinh dưỡng. Muốn để lâu thì làm chúng thở chậm lại.",
        ["Nước: càng ít nước, hô hấp càng yếu → phơi khô hạt.", "Nhiệt độ: lạnh làm hô hấp chậm → để rau quả trong tủ lạnh.", "Oxygen: thiếu oxygen thì hô hấp giảm.", "Carbon dioxide: nồng độ cao ức chế hô hấp → bảo quản trong túi hoặc kho kín.", "Bảo quản là làm GIẢM hô hấp đến mức tối thiểu, không làm ngừng hẳn."],
        [E("Vì sao phải phơi thóc thật khô trước khi cất?", ["Thóc ướt có nhiều nước nên hô hấp mạnh.", "Hô hấp mạnh làm tiêu hao chất dinh dưỡng, tỏa nhiệt, dễ mọc mầm và mốc.", "Phơi khô làm giảm nước nên hô hấp yếu đi."], "Để hạt hô hấp yếu, giữ được lâu.")],
        Q("Vì sao cần làm đất tơi xốp trước khi gieo hạt?", "Để đất thoáng, có đủ oxygen cho hạt và rễ hô hấp.")),
      L("Bài 27", "Thực hành: hô hấp ở thực vật", "Hạt đang nảy mầm cần nhiều năng lượng nên hô hấp rất mạnh, dễ quan sát khí và nhiệt sinh ra.",
        ["Nước vôi trong gặp CO₂ thì vẩn đục. Đây là cách nhận ra CO₂.", "Hạt nảy mầm để trong bình kín: CO₂ sinh ra làm nước vôi trong vẩn đục.", "Hạt nảy mầm trong bình giữ nhiệt: nhiệt độ tăng lên."],
        [E("Bình A đựng hạt nảy mầm, bình B đựng hạt nảy mầm đã luộc chín. Cả hai bình kín đều có cốc nước vôi trong. Bình nào vẩn đục rõ hơn?", ["Hạt ở bình A còn sống nên có hô hấp, thải CO₂.", "Hạt ở bình B đã chết nên không hô hấp."], "Bình A.")],
        Q("Vì sao cần có bình B?", "Để so sánh (đối chứng), chứng tỏ CO₂ do hạt sống hô hấp tạo ra.")),
      L("Bài 28", "Trao đổi khí ở sinh vật", "Mỗi sinh vật có một “cửa ra vào” cho khí: cây có khí khổng, cá có mang, người có phổi.",
        ["Trao đổi khí: lấy O₂ hoặc CO₂ từ môi trường vào và thải khí kia ra, theo cơ chế khuếch tán.", "Ở cây: chủ yếu qua khí khổng ở lá. Khí khổng gồm hai tế bào hình hạt đậu, giữa là khe hở.", "Cây đủ nước: tế bào hạt đậu trương lên, khe mở. Thiếu nước: khe khép lại.", "Ở động vật: qua da (giun đất), ống khí (châu chấu), mang (cá), phổi (chim, thú, người).", "Ở người: không khí → mũi → họng → thanh quản → khí quản → phế quản → phế nang. Tại phế nang, O₂ vào máu, CO₂ từ máu ra."],
        [E("Ban ngày khi có ánh sáng, khí nào vào và khí nào ra qua khí khổng nhiều hơn?", ["Cây vừa quang hợp vừa hô hấp.", "Khi đủ sáng, quang hợp mạnh hơn hô hấp.", "Vì vậy nhìn chung CO₂ đi vào, O₂ đi ra."], "CO₂ vào, O₂ ra."),
         E("Vì sao bắt cá lên cạn một lúc thì cá chết?", ["Cá thở bằng mang.", "Trên cạn, mang bị khô và dính lại nên không trao đổi khí được."], "Cá thiếu oxygen.")],
        Q("Vì sao không nên để nhiều cây trong phòng ngủ đóng kín ban đêm?", "Ban đêm cây chỉ hô hấp, lấy O₂ và thải CO₂. Phòng kín và nhiều cây thì không khí kém trong lành."))
    ],
    mistakes: [X("Ban ngày cây quang hợp, ban đêm cây mới hô hấp", "Cây hô hấp cả ngày lẫn đêm", "Tế bào sống lúc nào cũng cần năng lượng."), X("Cây lấy thức ăn từ đất", "Rễ lấy nước và muối khoáng; chất hữu cơ do lá tự tạo nhờ quang hợp", "Đất không cung cấp glucose cho cây."), X("Quang hợp thải ra CO₂", "Quang hợp lấy CO₂, thải O₂", "Hô hấp thì ngược lại: lấy O₂, thải CO₂.")]
  };

  store["s-water"] = {
    before: ["Hòa tan: muối, đường tan được trong nước.", "Khí khổng là những lỗ rất nhỏ trên lá, đóng mở được.", "Tim bơm máu đi khắp cơ thể qua mạch máu."],
    lessons: [
      L("Bài 29", "Vai trò của nước và chất dinh dưỡng", "Nước giống như xe tải: chở chất đi khắp cơ thể. Chất dinh dưỡng là hàng hóa: vừa làm vật liệu xây dựng, vừa làm nhiên liệu.",
        ["Phân tử nước gồm 1 O liên kết với 2 H. Đầu O hơi âm, đầu H hơi dương, nên nước có tính phân cực và hòa tan được nhiều chất.", "Nước: là thành phần của tế bào, hòa tan và vận chuyển chất, tham gia phản ứng, điều hòa nhiệt độ.", "Chất dinh dưỡng cho cây: các muối khoáng như nitrogen (N), phosphorus (P), potassium (K).", "Chất dinh dưỡng cho người và động vật: carbohydrate, protein, lipid, vitamin, chất khoáng."],
        [E("Vì sao ra mồ hôi giúp ta mát hơn?", ["Mồ hôi chủ yếu là nước.", "Nước bay hơi lấy nhiệt từ da."], "Nước giúp điều hòa thân nhiệt."),
         E("Mỗi bữa ăn nên có đủ những nhóm chất nào?", ["Cơm, bánh mì: carbohydrate, cho năng lượng.", "Thịt, cá, trứng, đậu: protein, xây dựng cơ thể.", "Dầu, mỡ, lạc: lipid, dự trữ năng lượng.", "Rau, quả: vitamin và chất khoáng."], "Đủ bốn nhóm, với lượng cân đối.")],
        Q("Người bị tiêu chảy, nôn nhiều cần bù gì đầu tiên?", "Cần bù nước và chất điện giải (ví dụ oresol pha đúng hướng dẫn) vì cơ thể đang mất nước, và nên đi khám.")),
      L("Bài 30", "Trao đổi nước và dinh dưỡng ở thực vật", "Trong thân cây có hai hệ thống ống: mạch gỗ là ống đưa nước ĐI LÊN, mạch rây là ống đưa đường từ lá đi NUÔI cây.",
        ["Đường đi của nước: đất → lông hút → vỏ rễ → mạch gỗ của rễ → thân → lá.", "Mạch gỗ: chở nước và muối khoáng từ rễ lên.", "Mạch rây: chở chất hữu cơ từ lá đến rễ, củ, quả, hạt.", "Thoát hơi nước ở lá tạo lực kéo nước lên, làm mát lá, giúp khí khổng mở cho CO₂ vào.", "Ánh sáng mạnh, trời nóng, gió, không khí khô làm cây thoát nhiều nước, nên cần tưới nhiều hơn."],
        [E("Vì sao khi chuyển cây đi trồng chỗ khác người ta cắt bớt lá?", ["Khi đào lên, nhiều lông hút bị đứt nên rễ hút nước kém.", "Lá vẫn thoát hơi nước.", "Cắt bớt lá để giảm lượng nước mất đi."], "Để cây không bị héo do mất nhiều nước hơn hút vào."),
         E("Bóc một vòng vỏ cây (có mạch rây), sau vài tuần mép vỏ phía TRÊN phình to. Vì sao?", ["Mạch rây nằm ở phần vỏ, chở chất hữu cơ từ lá xuống.", "Đường xuống bị cắt nên chất hữu cơ ứ lại ở mép trên."], "Do chất hữu cơ bị ứ lại ở mép trên.")],
        Q("Vì sao đứng dưới bóng cây mát hơn dưới mái tôn?", "Vì lá thoát hơi nước lấy bớt nhiệt, lại cản ánh nắng; mái tôn thì hấp thụ nhiệt rồi tỏa xuống."), "plant"),
      L("Bài 31", "Trao đổi nước và dinh dưỡng ở động vật", "Thức ăn đi qua một “dây chuyền”: nghiền nhỏ, biến thành chất đơn giản, hấp thụ vào máu, rồi máu giao tận từng tế bào.",
        ["Đường đi của thức ăn: miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn.", "Ruột non là nơi hấp thụ chất dinh dưỡng chủ yếu. Ruột già hấp thụ thêm nước và tạo phân.", "Vòng tuần hoàn NHỎ: tim → phổi → tim (máu nhận O₂, thải CO₂).", "Vòng tuần hoàn LỚN: tim → các cơ quan → tim (máu giao O₂ và dinh dưỡng, nhận CO₂ và chất thải).", "Nước mất đi qua nước tiểu, mồ hôi, hơi thở, phân, nên phải uống bù."],
        [E("Khuyến nghị cho tuổi vị thành niên là khoảng 40 mL nước cho mỗi kg cơ thể mỗi ngày. Bạn nặng 45 kg cần bao nhiêu?", ["Lấy số kg nhân 40: 45 · 40 = 1800 (mL).", "Đổi: 1800 mL = 1,8 lít."], "Khoảng 1,8 lít mỗi ngày (gồm cả nước trong thức ăn)."),
         E("Máu rời tâm thất trái sẽ đi đâu?", ["Tâm thất trái bơm máu giàu O₂ vào vòng tuần hoàn lớn.", "Máu đến các cơ quan, giao O₂ và chất dinh dưỡng.", "Máu nhận CO₂, trở về tâm nhĩ phải."], "Đi khắp cơ thể rồi về tâm nhĩ phải.")],
        Q("Máu nhận oxygen ở cơ quan nào?", "Ở phổi, trong vòng tuần hoàn nhỏ."), "circulation"),
      L("Bài 32", "Thực hành: thân vận chuyển nước, lá thoát hơi nước", "Cắm cành hoa trắng vào nước màu, vài giờ sau cánh hoa đổi màu. Nước đã đi theo mạch gỗ lên hoa.",
        ["Thí nghiệm 1: cành cần tây hoặc hoa trắng cắm vào nước màu. Cắt ngang thân thấy các chấm màu ở mạch gỗ.", "Thí nghiệm 2: trùm túi nylon trong lên cây còn lá và cây đã ngắt hết lá. Túi ở cây còn lá có nhiều giọt nước hơn."],
        [E("Trong thí nghiệm 2, vì sao cần cây đã ngắt hết lá?", ["Hai cây chỉ khác nhau ở chỗ có lá hay không.", "Nếu túi ở cây có lá đọng nước nhiều hơn thì nước đó thoát ra chủ yếu từ lá."], "Để so sánh, chứng tỏ lá là nơi thoát hơi nước chủ yếu.")],
        Q("Cắm hoa trắng vào nước pha phẩm đỏ, hoa có thể đổi màu nhờ loại mạch nào?", "Mạch gỗ."))
    ],
    mistakes: [X("Mạch rây chở nước lên lá", "Mạch GỖ chở nước lên; mạch RÂY chở chất hữu cơ", "Mẹo: Gỗ – nước Gốc đi lên; Rây – đường từ lá Rải đi khắp cây."), X("Thoát hơi nước chỉ có hại vì làm cây mất nước", "Thoát hơi nước có lợi: kéo nước lên, làm mát lá, cho CO₂ vào", "Chỉ có hại khi mất nhiều nước hơn hút vào."), X("Chất dinh dưỡng được hấp thụ chủ yếu ở dạ dày", "Chủ yếu ở ruột non", "Dạ dày chủ yếu co bóp, nhào trộn và tiêu hóa một phần thức ăn.")]
  };

  store["s-living"] = {
    before: ["Kích thích là tác động từ môi trường: ánh sáng, nước, tiếng động, va chạm.", "Giao tử là tế bào sinh sản: tinh trùng (đực), trứng (cái).", "Hợp tử là tế bào tạo ra khi giao tử đực kết hợp với giao tử cái."],
    lessons: [
      L("Bài 33", "Cảm ứng ở sinh vật và tập tính ở động vật", "Chạm vào cây trinh nữ, lá cụp lại. Chạm vào nước nóng, em rụt tay. Đó đều là trả lời kích thích, gọi là cảm ứng.",
        ["Cảm ứng là phản ứng của sinh vật với kích thích từ môi trường, giúp sinh vật thích nghi.", "Ở cây: hướng sáng (ngọn), hướng nước (rễ), hướng tiếp xúc (tua cuốn). Thường diễn ra chậm.", "Tập tính là chuỗi phản ứng của động vật trả lời kích thích.", "Tập tính BẨM SINH: sinh ra đã có, di truyền. Ví dụ nhện giăng tơ.", "Tập tính HỌC ĐƯỢC: có được nhờ học và rút kinh nghiệm. Ví dụ dừng xe khi đèn đỏ."],
        [E("Chậu cây để cạnh cửa sổ bị cong về phía cửa. Chỉ ra kích thích và phản ứng.", ["Kích thích: ánh sáng từ một phía.", "Phản ứng: ngọn cây cong về phía sáng."], "Đây là tính hướng sáng."),
         E("Phân loại: (a) ve sầu kêu mùa hè; (b) chó ngồi xuống khi nghe lệnh.", ["(a) Ve sinh ra đã biết, không cần ai dạy.", "(b) Chó phải được huấn luyện."], "(a) bẩm sinh; (b) học được.")],
        Q("Rễ cây mọc dài về phía có nước là hình thức cảm ứng nào?", "Tính hướng nước.")),
      L("Bài 34", "Vận dụng cảm ứng vào thực tiễn", "Hiểu sinh vật thích gì, sợ gì thì ta có thể trồng trọt, chăn nuôi và tự rèn thói quen tốt hơn.",
        ["Trồng trọt: làm giàn cho bầu, bí, mướp (hướng tiếp xúc); tưới quanh gốc để rễ lan rộng (hướng nước).", "Chăn nuôi: gõ kẻng gọi cá đến ăn, huấn luyện chó giữ nhà.", "Diệt sâu hại: dùng đèn bẫy bướm đêm, bù nhìn đuổi chim.", "Con người: lặp lại đều đặn để tạo thói quen tốt, như dậy sớm, đọc sách."],
        [E("Vì sao người nuôi cá thường gõ kẻng trước khi cho ăn?", ["Lặp lại nhiều lần: có tiếng kẻng là có thức ăn.", "Cá học được mối liên hệ đó."], "Cá tự bơi đến khi nghe tiếng kẻng. Đây là tập tính học được.")],
        Q("Muốn tạo thói quen dậy sớm em nên làm gì?", "Đặt giờ cố định, lặp lại mỗi ngày, ngủ sớm và tự thưởng khi làm được.")),
      L("Bài 35", "Thực hành: cảm ứng ở sinh vật", "Tự mình làm thí nghiệm nhỏ để thấy cây “tìm” ánh sáng và nước.",
        ["Hướng sáng: đặt chậu cây non trong hộp kín có khoét một lỗ. Sau vài ngày ngọn cong về phía lỗ.", "Hướng nước: chỉ tưới ở một bên khay đất. Rễ mọc nhiều về bên ẩm.", "Hướng tiếp xúc: cắm cọc cạnh cây có tua cuốn, tua quấn quanh cọc.", "Luôn có một cây đối chứng để so sánh."],
        [E("Thí nghiệm hướng sáng nên đặt cây đối chứng thế nào?", ["Dùng cây cùng loại, cùng tuổi, cùng đất, cùng nước.", "Chỉ khác: cây đối chứng nhận ánh sáng đều từ mọi phía."], "Cây đối chứng mọc thẳng, cây trong hộp cong về phía sáng.")],
        Q("Vì sao phải theo dõi nhiều ngày?", "Vì cảm ứng ở thực vật thường diễn ra chậm.")),
      L("Bài 36", "Khái quát về sinh trưởng và phát triển", "Lớn thêm là sinh trưởng. Đổi khác, có thêm cơ quan mới hoặc khả năng mới là phát triển.",
        ["Sinh trưởng: tăng kích thước và khối lượng cơ thể, do tế bào tăng số lượng và kích thước.", "Phát triển: gồm sinh trưởng, phân hóa tế bào, hình thành cơ quan và hình thái cơ thể.", "Hai quá trình gắn liền và xen kẽ nhau.", "Mô phân sinh đỉnh (ở ngọn, đầu rễ): giúp cây DÀI ra. Mô phân sinh bên: giúp thân, cành, rễ TO ra."],
        [E("Xếp loại: (a) em bé tăng 2 kg; (b) nòng nọc mọc chân; (c) cây bưởi ra hoa.", ["(a) Chỉ tăng khối lượng.", "(b) Xuất hiện cơ quan mới.", "(c) Xuất hiện cơ quan mới là hoa."], "(a) sinh trưởng; (b) và (c) phát triển."),
         E("Bấm ngọn cây rau muống, cây còn cao lên từ ngọn đó không?", ["Ngọn có mô phân sinh đỉnh làm thân dài ra.", "Bấm ngọn là bỏ mô này đi, chất dinh dưỡng dồn cho chồi bên."], "Không. Cây ra nhiều chồi bên hơn.")],
        Q("Thân cây gỗ to ra theo năm nhờ mô nào?", "Mô phân sinh bên.")),
      L("Bài 37", "Ứng dụng sinh trưởng và phát triển vào thực tiễn", "Biết sinh vật cần gì ở từng giai đoạn, ta chăm đúng lúc và cũng biết diệt sâu hại vào lúc dễ nhất.",
        ["Yếu tố ảnh hưởng: nhiệt độ, ánh sáng, nước, chất dinh dưỡng và đặc điểm của loài.", "Trồng trọt: bón phân, tưới nước, chiếu sáng theo từng giai đoạn.", "Chăn nuôi: chống rét, chống nóng, cho ăn đủ chất.", "Vòng đời muỗi: trứng → ấu trùng (bọ gậy, còn gọi là lăng quăng) → nhộng → muỗi trưởng thành."],
        [E("Vì sao diệt muỗi bằng cách đổ hết nước đọng?", ["Trứng, ấu trùng và nhộng của muỗi sống trong nước.", "Không còn nước đọng thì chúng không lớn được."], "Cắt đứt vòng đời của muỗi ngay từ giai đoạn đầu."),
         E("Mùa đông người ta sưởi ấm cho gà con. Vì sao?", ["Trời lạnh, gà phải dùng nhiều năng lượng để giữ ấm.", "Được sưởi, năng lượng dành cho việc lớn lên."], "Để gà không bị rét và lớn nhanh hơn.")],
        Q("Sâu bướm phá hại cây ở giai đoạn nào?", "Giai đoạn sâu (ấu trùng), vì sâu ăn lá. Bướm trưởng thành thường hút mật hoa."), "mosquito"),
      L("Bài 38", "Thực hành: quan sát sinh trưởng và phát triển", "Gieo vài hạt đậu, mỗi ngày chụp một tấm ảnh và đo chiều cao. Em sẽ có “nhật kí lớn lên” của cây.",
        ["Mỗi lần quan sát ghi: ngày, chiều cao (cm), số lá, điều mới xuất hiện.", "Chiều cao tăng là dấu hiệu sinh trưởng.", "Ra rễ, ra lá, ra hoa là dấu hiệu phát triển.", "Đo từ cùng một mốc (mặt đất) bằng cùng một thước."],
        [E("Cây đậu cao 3 cm ngày thứ 5 và 11 cm ngày thứ 9. Trung bình mỗi ngày cao thêm bao nhiêu?", ["Cao thêm: 11 − 3 = 8 (cm).", "Số ngày: 9 − 5 = 4.", "8 : 4 = 2."], "2 cm mỗi ngày.")],
        Q("Hạt đậu mọc rễ mầm là dấu hiệu của sinh trưởng hay phát triển?", "Phát triển, vì có cơ quan mới xuất hiện.")),
      L("Bài 39", "Sinh sản vô tính ở sinh vật", "Cắt một đoạn dây khoai lang cắm xuống đất, nó thành cây mới giống hệt cây cũ. Chỉ cần MỘT cơ thể mẹ, không cần đực và cái.",
        ["Không có sự kết hợp giao tử đực và cái. Con giống nhau và giống mẹ.", "Ở thực vật: sinh sản sinh dưỡng (từ rễ, thân, lá) và sinh sản bằng bào tử (rêu, dương xỉ).", "Ở động vật: nảy chồi (thủy tức), phân mảnh (giun dẹp, sao biển), trinh sản (trứng không thụ tinh nở thành con, như ong đực).", "Ứng dụng: giâm cành, chiết cành, ghép cây, nuôi cấy mô."],
        [E("Phân biệt giâm cành và chiết cành.", ["Giâm: CẮT cành trước, cắm xuống đất ẩm rồi cành mới ra rễ.", "Chiết: cho cành RA RỄ trên cây mẹ trước, rồi mới cắt đem trồng."], "Khác nhau ở lúc ra rễ: sau khi cắt (giâm), trước khi cắt (chiết)."),
         E("Khoai tây mọc mầm từ củ. Đây là hình thức sinh sản nào?", ["Củ khoai tây là thân biến dạng, thuộc cơ quan sinh dưỡng.", "Cây mới mọc từ cơ quan sinh dưỡng, không cần hoa và hạt."], "Sinh sản sinh dưỡng (vô tính).")],
        Q("Vì sao muốn nhân nhanh giống cây tốt người ta dùng cách vô tính?", "Vì cây con giữ nguyên đặc điểm tốt của cây mẹ.")),
      L("Bài 40", "Sinh sản hữu tính ở sinh vật", "Có sự kết hợp của giao tử ĐỰC và giao tử CÁI, nên con mang đặc điểm của cả bố và mẹ.",
        ["Hoa: nhị là bộ phận đực (bao phấn chứa hạt phấn), nhụy là bộ phận cái (bầu nhụy chứa noãn).", "Bốn bước ở cây có hoa: tạo giao tử → thụ phấn → thụ tinh → tạo quả và hạt.", "THỤ PHẤN: hạt phấn rơi lên đầu nhụy. THỤ TINH: giao tử đực kết hợp với giao tử cái thành hợp tử.", "Sau thụ tinh: NOÃN thành HẠT, BẦU NHỤY thành QUẢ.", "Ở động vật: tạo giao tử → thụ tinh → phát triển phôi. Có loài đẻ trứng, có loài đẻ con."],
        [E("Vì sao vườn cây ăn quả thường nuôi thêm ong?", ["Ong bay từ hoa này sang hoa khác lấy mật.", "Hạt phấn dính vào ong rồi rơi lên đầu nhụy.", "Nhiều hoa được thụ phấn thì đậu nhiều quả."], "Ong giúp thụ phấn, tăng số quả."),
         E("Phân biệt thụ tinh ngoài và thụ tinh trong.", ["Ngoài: trứng gặp tinh trùng ở môi trường nước, như cá chép, ếch.", "Trong: trứng gặp tinh trùng trong cơ thể con cái, như gà, mèo."], "Khác nhau ở nơi trứng gặp tinh trùng.")],
        Q("Quả đậu có 5 hạt. Có ít nhất mấy noãn đã được thụ tinh?", "5 noãn, vì mỗi noãn được thụ tinh phát triển thành một hạt."), "flower"),
      L("Bài 41", "Yếu tố ảnh hưởng, điều khiển sinh sản", "Cây cúc nở hoa đúng dịp Tết không phải do may mắn: người trồng đã điều chỉnh ánh sáng.",
        ["Yếu tố bên ngoài: ánh sáng, nhiệt độ, độ ẩm, chất dinh dưỡng.", "Yếu tố bên trong: đặc điểm của loài, tuổi, hormone.", "Điều khiển ở cây: thụ phấn nhân tạo, chiếu sáng thêm, dùng hormone đúng cách.", "Điều khiển ở vật nuôi: chọn giống, dinh dưỡng, chiếu sáng, thụ tinh nhân tạo."],
        [E("Vì sao người trồng thanh long thắp đèn ban đêm vào mùa ngày ngắn?", ["Thanh long ra hoa thuận lợi khi ngày dài.", "Thắp đèn làm cây “tưởng” ngày dài hơn."], "Để cây ra hoa, kết quả trái vụ.")],
        Q("Vì sao người ta dùng chổi quét nhẹ lên hoa hoặc lấy phấn rắc lên nhụy?", "Đó là thụ phấn nhân tạo, giúp nhiều hoa đậu quả hơn.")),
      L("Bài 42", "Cơ thể sinh vật là một thể thống nhất", "Khi em chạy: cơ hoạt động, tim đập nhanh, phổi thở gấp, da đổ mồ hôi. Tất cả cùng phối hợp như một đội.",
        ["Các cấp: tế bào → mô → cơ quan → hệ cơ quan → cơ thể.", "Tế bào, cơ thể và môi trường liên hệ chặt chẽ với nhau.", "Trao đổi chất, cảm ứng, sinh trưởng và phát triển, sinh sản tác động qua lại lẫn nhau.", "Một cơ quan bị bệnh có thể ảnh hưởng đến cả cơ thể."],
        [E("Cây bị ngập úng lâu ngày thì lá vàng và héo. Giải thích.", ["Đất ngập nước thiếu oxygen nên rễ không hô hấp được.", "Rễ bị hỏng, không hút được nước và muối khoáng.", "Lá thiếu nước và chất khoáng nên quang hợp kém, vàng và héo."], "Rễ hỏng kéo theo lá hỏng: cơ thể là một thể thống nhất.")],
        Q("Khi chạy bộ, vì sao tim đập nhanh hơn?", "Để máu đưa O₂ và chất dinh dưỡng đến cơ nhanh hơn, đồng thời chở CO₂ đi nhanh hơn."))
    ],
    mistakes: [X("Thụ phấn và thụ tinh là một", "Thụ phấn: hạt phấn lên đầu nhụy. Thụ tinh: hai giao tử kết hợp", "Thụ phấn xảy ra trước, thụ tinh xảy ra sau."), X("Noãn phát triển thành quả", "Noãn thành hạt, bầu nhụy thành quả", "Hạt nằm trong quả, cũng như noãn nằm trong bầu nhụy."), X("Cây không có cảm ứng vì không có thần kinh", "Cây có cảm ứng, thường chậm hơn động vật", "Ngọn hướng sáng, rễ hướng nước là bằng chứng.")]
  };
})();
