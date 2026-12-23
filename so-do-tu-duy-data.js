// Nội dung sơ đồ tư duy: mỗi chủ đề là một sơ đồ gồm vài nhánh, mỗi nhánh vài ý ngắn.
// Ý viết dạng "nội dung" hoặc ["nội dung", "ví dụ"]. Dùng được [[tử//mẫu]], √{...}, ^{...}, _{...} như các tệp ly-thuyet.
// Hình (tham số thứ ba của nhánh) là tên hình trong ly-thuyet-hien-thi.js hoặc trong so-do-tu-duy.js.
(() => {
  "use strict";
  const maps = {};
  const M = (id, short, branches) => { maps[id] = { id, short, branches: branches.map(([name, leaves, fig]) => ({ name, leaves: leaves.map(leaf => Array.isArray(leaf) ? { text: leaf[0], eg: leaf[1] } : { text: leaf }), fig })) }; };

  /* ================= TOÁN ================= */
  M("m-rational", "Phân số, lũy thừa, chuyển vế", [
    ["Số hữu tỉ là gì?", [["Viết được dạng a/b, với a, b là số nguyên, b ≠ 0", "0,5 = 1/2 ; 7 = 7/1"], "Kí hiệu tập hợp: ℚ", ["Số đối: cách số 0 bằng nhau, ở hai phía", "Số đối của 3/4 là −3/4"]], "numberline"],
    ["So sánh", ["Trên trục số, số bên phải lớn hơn", "Số âm < 0 < số dương", ["Đưa về cùng mẫu dương rồi so tử", "−3/4 < −2/4 vì −3 < −2"]]],
    ["Cộng, trừ", ["Quy đồng mẫu → cộng, trừ tử → giữ mẫu", ["Trừ là cộng với số đối", "2 − (−3) = 2 + 3 = 5"]]],
    ["Nhân, chia", [["Nhân: tử nhân tử, mẫu nhân mẫu", "2/3 · 5/7 = 10/21"], ["Chia: nhân với phân số lật ngược", "2/3 : 5/7 = 2/3 · 7/5 = 14/15"]]],
    ["Lũy thừa", [["xⁿ là tích của n thừa số x", "2³ = 2 · 2 · 2 = 8"], ["Cùng cơ số: nhân thì cộng mũ, chia thì trừ mũ", "2³ · 2² = 2⁵ ; 2³ : 2² = 2¹"], ["Lũy thừa của lũy thừa: nhân hai mũ", "(2³)² = 2⁶"], "x¹ = x ; x⁰ = 1 (x ≠ 0)"]],
    ["Thứ tự phép tính", ["Lũy thừa → nhân, chia → cộng, trừ", "Ngoặc: ( ) → [ ] → { }"]],
    ["Chuyển vế, bỏ ngoặc", [["Chuyển vế thì đổi dấu", "x − 3 = 5 → x = 5 + 3"], ["Trước ngoặc có dấu trừ: đổi dấu mọi số hạng bên trong", "5 − (2 − 7) = 5 − 2 + 7"]]]
  ]);

  M("m-real", "Căn bậc hai, làm tròn, số thực", [
    ["Số thập phân", [["Hữu hạn: có điểm dừng", "3/4 = 0,75"], ["Vô hạn tuần hoàn: lặp mãi một nhóm chữ số", "1/3 = 0,333… = 0,(3)"], ["Phân số tối giản, mẫu chỉ có ước nguyên tố 2 và 5 → hữu hạn", "7/20 hữu hạn ; 5/6 tuần hoàn"]]],
    ["Căn bậc hai số học", [["√a là số không âm có bình phương bằng a (a ≥ 0)", "√25 = 5 vì 5 ≥ 0 và 5² = 25"], "Số âm không có căn bậc hai số học"], "square"],
    ["Số vô tỉ", [["Số thập phân vô hạn KHÔNG tuần hoàn", "√2 = 1,4142… ; π = 3,1415…"], ["Có dấu căn chưa chắc là vô tỉ", "√9 = 3 là số hữu tỉ"]]],
    ["Số thực", ["Số hữu tỉ và số vô tỉ gọi chung là số thực", "Kí hiệu tập hợp: ℝ", "Các số thực lấp đầy trục số"]],
    ["Làm tròn", ["Nhìn chữ số ngay bên phải hàng làm tròn", ["0 đến 4: giữ nguyên", "3,14 ≈ 3,1"], ["5 đến 9: cộng thêm 1", "3,17 ≈ 3,2"]]],
    ["Giá trị tuyệt đối", ["|a| là khoảng cách từ a đến 0", "Phần này có sơ đồ riêng, bấm nút bên dưới để mở"]]
  ]);

  M("m-parallel", "So le trong, đồng vị, tiên đề Euclid", [
    ["Góc ở vị trí đặc biệt", [["Kề bù: chung một cạnh, hai cạnh kia là hai tia đối nhau", "Tổng bằng 180°"], ["Đối đỉnh: mỗi cạnh góc này là tia đối của một cạnh góc kia", "Hai góc bằng nhau"]], "angles"],
    ["Tia phân giác", [["Nằm trong góc, chia góc thành hai góc bằng nhau", "Góc 80° → mỗi góc 40°"]], "bisector"],
    ["Một đường cắt hai đường", ["So le trong: ở giữa, hai phía (hình chữ Z)", "Đồng vị: cùng một vị trí ở hai giao điểm (hình chữ F)"], "parallel"],
    ["Dấu hiệu song song", ["Có một cặp so le trong bằng nhau → a // b", "Có một cặp đồng vị bằng nhau → a // b", "Hai đường phân biệt cùng vuông góc với đường thứ ba → song song"]],
    ["Khi đã có a // b", ["Hai góc so le trong bằng nhau", "Hai góc đồng vị bằng nhau", "Hai góc trong cùng phía có tổng 180°", "c ⊥ a thì c ⊥ b"]],
    ["Tiên đề Euclid", ["Qua một điểm nằm ngoài a, chỉ có MỘT đường thẳng song song với a"]],
    ["Định lí", ["Sau chữ “Nếu”: giả thiết (GT)", "Sau chữ “thì”: kết luận (KL)", "Mỗi bước chứng minh phải kèm lí do"]]
  ]);

  M("m-congruent", "c.c.c, c.g.c, g.c.g, tam giác cân", [
    ["Góc trong tam giác", ["Tổng ba góc bằng 180°", "Tam giác vuông: hai góc nhọn có tổng 90°", "Góc ngoài bằng tổng hai góc trong không kề với nó"]],
    ["Hai tam giác bằng nhau", ["Các cạnh tương ứng bằng nhau, các góc tương ứng bằng nhau", ["Viết tên đúng thứ tự đỉnh", "△ABC = △DEF: A ứng với D, B với E, C với F"]]],
    ["Ba trường hợp bằng nhau", ["c.c.c: ba cạnh", "c.g.c: hai cạnh và góc XEN GIỮA", "g.c.g: một cạnh và hai góc KỀ cạnh đó"], "threecases"],
    ["Tam giác vuông", ["Hai cạnh góc vuông", "Cạnh góc vuông và góc nhọn kề cạnh ấy", "Cạnh huyền và một góc nhọn", "Cạnh huyền và một cạnh góc vuông"]],
    ["Tam giác cân, đều", ["Cân tại A: AB = AC, góc B = góc C", "Có hai góc bằng nhau → tam giác cân", "Đều: ba cạnh bằng nhau, mỗi góc 60°"], "isosceles"],
    ["Đường trung trực", ["Vuông góc với đoạn thẳng tại trung điểm", "Điểm nằm trên trung trực thì cách đều hai đầu đoạn thẳng"]]
  ]);

  M("m-data", "Phân loại dữ liệu, đọc biểu đồ", [
    ["Dữ liệu là số", [["Đếm hoặc đo được (số liệu)", "Chiều cao, nhiệt độ, số anh chị em"]]],
    ["Dữ liệu không là số", [["Sắp thứ tự được", "Xếp loại: Tốt, Khá, Đạt"], ["Không sắp thứ tự được", "Màu sắc: đỏ, xanh, vàng"]]],
    ["Thu thập đúng cách", [["Dữ liệu phải có tính đại diện", "Hỏi về cả trường thì không chỉ hỏi một lớp"]]],
    ["Biểu đồ hình quạt tròn", ["Cả hình tròn là 100%", ["Số lượng = tổng · số phần trăm", "25% của 40 bạn là 10 bạn"], ["Góc = số phần trăm · 360°", "25% là 90° ; 1% là 3,6°"]], "pie"],
    ["Biểu đồ đoạn thẳng", ["Cho thấy số liệu thay đổi theo thời gian", "Dóng xuống trục ngang: thời gian", "Dóng sang trục đứng: giá trị"], "linechart"],
    ["Trước khi đọc", ["Xem tên biểu đồ", "Xem đơn vị", "Xem mỗi vạch ứng với bao nhiêu"]]
  ]);

  M("m-ratio", "Nhân chéo, tỉ lệ thuận, tỉ lệ nghịch", [
    ["Tỉ lệ thức", [["Hai tỉ số bằng nhau: a/b = c/d", "2/3 = 4/6"], ["Nhân chéo: ad = bc", "x/6 = 2/3 → x = 6 · 2 : 3 = 4"]]],
    ["Dãy tỉ số bằng nhau", [["Biết tổng: x/a = y/b = (x + y)/(a + b)", "x/2 = y/3, x + y = 50 → mỗi phần là 10"], "Biết hiệu: x/a = y/b = (x − y)/(a − b)", "x, y tỉ lệ với 2; 3 viết là x/2 = y/3"], "parts"],
    ["Tỉ lệ thuận", ["y = k · x (k ≠ 0)", "THƯƠNG y : x không đổi, bằng k", ["Cùng tăng, cùng giảm bấy nhiêu lần (khi x, y dương)", "Mua gấp đôi số vở, trả gấp đôi tiền"]]],
    ["Tỉ lệ nghịch", ["y = [[a//x]], tức là x · y = a (a ≠ 0)", "TÍCH x · y không đổi, bằng a", ["Tăng bao nhiêu lần thì đại lượng kia giảm bấy nhiêu lần", "Gấp đôi số người, còn nửa số ngày"]]],
    ["Phân biệt nhanh", [["Hỏi: cái này gấp đôi thì cái kia thế nào?", "Gấp đôi → thuận ; còn một nửa → nghịch"]]]
  ]);

  M("m-algebra", "Biểu thức, đa thức, nghiệm", [
    ["Biểu thức đại số", ["Gồm số, chữ (biến) và phép tính", ["Tính giá trị: thay chữ bằng số, số âm thì để trong ngoặc", "x = −2 → x² = (−2)² = 4"]]],
    ["Đơn thức một biến", [["Có dạng: số · xⁿ", "5x²: hệ số 5, bậc 2"], ["Cộng, trừ cùng bậc: tính hệ số, giữ nguyên phần biến", "2x² − 6x² = −4x²"]]],
    ["Đa thức một biến", ["Thu gọn rồi sắp xếp theo số mũ giảm dần", ["Bậc là số mũ lớn nhất sau khi thu gọn", "4x³ − x + 7 có bậc 3"], "Hệ số cao nhất: đi với mũ lớn nhất ; hệ số tự do: không kèm x"]],
    ["Nghiệm", [["P(a) = 0 thì a là nghiệm của P(x)", "x − 3 có nghiệm là 3"]]],
    ["Cộng, trừ đa thức", ["Bỏ ngoặc rồi gộp các hạng tử cùng bậc", ["Trừ: đổi dấu TẤT CẢ hạng tử trong ngoặc", "−(x² − 5) = −x² + 5"]], "terms"],
    ["Nhân", [["Nhân từng hạng tử với từng hạng tử rồi gộp", "(x + 1)(x + 3) = x² + 4x + 3"], ["Nhân hệ số, cộng số mũ", "2x · 3x² = 6x³"]], "area"],
    ["Chia", [["Cho đơn thức: chia từng hạng tử", "(6x³ + 4x) : 2x = 3x² + 2"], "Cho đa thức: chia hạng tử cao nhất → nhân ngược → trừ → lặp lại", "Bị chia = chia · thương + dư"]]
  ]);

  M("m-probability", "Chắc chắn, không thể, ngẫu nhiên", [
    ["Biến cố chắc chắn", [["Luôn xảy ra, xác suất bằng 1", "Gieo xúc xắc được số chấm nhỏ hơn 7"]]],
    ["Biến cố không thể", [["Không bao giờ xảy ra, xác suất bằng 0", "Gieo xúc xắc được mặt 7 chấm"]]],
    ["Biến cố ngẫu nhiên", [["Không biết trước có xảy ra hay không", "Gieo xúc xắc được mặt 6 chấm"]]],
    ["Xác suất", ["Là số từ 0 đến 1, đo khả năng xảy ra", "Càng gần 1 thì càng dễ xảy ra"], "chance"],
    ["Cách tính", [["k kết quả đồng khả năng: mỗi kết quả có xác suất [[1//k]]", "Đồng xu cân đối ra mặt ngửa: 1/2"], ["Số kết quả thuận lợi : tổng số kết quả", "Xúc xắc cân đối ra mặt chẵn (2, 4, 6): 3/6 = 1/2"]]]
  ]);

  M("m-triangle", "Cạnh, góc và bốn loại đường", [
    ["Góc và cạnh đối diện", ["Góc lớn hơn thì cạnh đối diện dài hơn", "Cạnh dài hơn thì góc đối diện lớn hơn", "Tam giác vuông: cạnh huyền dài nhất"]],
    ["Vuông góc và xiên", ["Đường vuông góc AH ngắn hơn mọi đường xiên AM", "AH là khoảng cách từ A đến đường thẳng"], "perpendicular"],
    ["Ba cạnh của tam giác", [["Hiệu hai cạnh < cạnh thứ ba < tổng hai cạnh", "Hai cạnh 3 và 5: cạnh thứ ba lớn hơn 2, nhỏ hơn 8"], ["Kiểm tra nhanh: cạnh dài nhất < tổng hai cạnh kia", "2; 3; 6 không được vì 6 > 2 + 3"]]],
    ["Ba đường trung tuyến", ["Nối đỉnh với TRUNG ĐIỂM cạnh đối diện", ["Gặp nhau tại trọng tâm G, AG = 2/3 AM", "AM = 9 cm → AG = 6 cm"]], "median"],
    ["Ba đường phân giác", ["Chia đôi các góc", "Gặp nhau tại điểm cách đều ba CẠNH"], "incenter"],
    ["Ba đường trung trực", ["Vuông góc với cạnh tại trung điểm", "Gặp nhau tại điểm cách đều ba ĐỈNH"], "circumcenter"],
    ["Ba đường cao", ["Kẻ từ đỉnh, vuông góc với cạnh đối diện", "Gặp nhau tại trực tâm H"], "orthocenter"]
  ]);

  M("m-solid", "Diện tích và thể tích", [
    ["Hình hộp chữ nhật", ["6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo", "Xung quanh = 2 · (dài + rộng) · cao", ["Thể tích = dài · rộng · cao", "5 · 4 · 3 = 60 (cm³)"]], "box"],
    ["Hình lập phương cạnh a", ["Xung quanh: 4a²", "Toàn phần: 6a²", ["Thể tích: a³", "a = 2 cm → 8 cm³"]]],
    ["Lăng trụ đứng", ["Hai đáy bằng nhau và song song", "Các mặt bên là hình chữ nhật", "Chiều cao là độ dài cạnh bên"], "prism"],
    ["Công thức lăng trụ đứng", ["Xung quanh = chu vi đáy · chiều cao", "Thể tích = diện tích đáy · chiều cao"]],
    ["Toàn phần", ["Xung quanh + diện tích hai đáy"]],
    ["Dễ nhầm", ["Lăng trụ nằm ngang: tìm hai mặt giống nhau và song song, đó là đáy", "Đổi về cùng đơn vị rồi mới tính", ["Diện tích dùng cm², thể tích dùng cm³", "1 dm³ = 1 lít"]]]
  ]);

  /* ================= KHOA HỌC TỰ NHIÊN ================= */
  M("s-methods", "Năm bước tìm hiểu, các kĩ năng", [
    ["Năm bước tìm hiểu", ["Quan sát, đặt câu hỏi", "Đưa ra dự đoán", "Lập kế hoạch kiểm tra", "Thực hiện, không khớp thì dự đoán lại", "Viết báo cáo, trình bày"], "steps"],
    ["Kĩ năng quan sát, phân loại", [["Quan sát: dùng giác quan hoặc dụng cụ", "Nhìn lá cây bằng kính lúp"], ["Phân loại: xếp nhóm theo điểm chung", "Nhóm cây có hoa, nhóm cây không có hoa"]]],
    ["Kĩ năng liên kết, dự báo", ["Liên kết: nối điều mới với điều đã biết", ["Dự báo: dựa vào số liệu để nói điều có thể xảy ra", "Mây đen kéo đến → có thể sắp mưa"]]],
    ["Kĩ năng đo", ["Ước lượng → chọn dụng cụ → đo → đọc kết quả"]],
    ["Dụng cụ đặc biệt", ["Đồng hồ đo thời gian hiện số + cổng quang điện", "Đo khoảng thời gian rất ngắn"]]
  ]);

  M("s-atoms", "Proton, electron, ô – chu kì – nhóm", [
    ["Hạt nhân", ["Proton: mang điện dương (+1)", "Neutron: không mang điện"]],
    ["Vỏ nguyên tử", ["Electron: mang điện âm (−1), xếp thành từng lớp", "Lớp 1 tối đa 2 electron, lớp 2 tối đa 8 electron", ["Đầy lớp trong rồi mới ra lớp ngoài", "Sodium có 11 electron: 2 – 8 – 1"]], "atom"],
    ["Trung hòa về điện", ["Số proton = số electron"]],
    ["Khối lượng", [["Khối lượng (amu) ≈ số proton + số neutron", "Sodium: 11 + 12 = 23 amu"]]],
    ["Nguyên tố hóa học", ["Các nguyên tử có cùng số proton", ["Kí hiệu: chữ đầu viết hoa, chữ sau viết thường", "Na, Ca, Cl, Fe"]]],
    ["Bảng tuần hoàn", ["Số thứ tự ô = số proton", "Số thứ tự chu kì = số lớp electron", ["Số thứ tự nhóm A = số electron lớp ngoài cùng (trừ helium)", "Sodium: ô 11, chu kì 3, nhóm IA"]]],
    ["Vị trí trong bảng", ["Kim loại: bên trái và ở giữa", "Phi kim: bên phải", "Khí hiếm: cột cuối cùng, nhóm VIIIA"]]
  ]);

  M("s-molecules", "Đơn chất, hợp chất, liên kết, hóa trị", [
    ["Đơn chất", [["Tạo từ MỘT nguyên tố", "O₂, N₂, Fe"]]],
    ["Hợp chất", [["Tạo từ HAI nguyên tố trở lên", "H₂O, CO₂, NaCl"]]],
    ["Khối lượng phân tử", [["Cộng khối lượng tất cả nguyên tử", "H₂O: 2 · 1 + 16 = 18 amu"]]],
    ["Vì sao nguyên tử liên kết?", [["Khí hiếm bền vì lớp ngoài cùng đã đủ electron", "Neon có 8, helium có 2"], "Nguyên tử khác nhường, nhận hoặc góp chung electron để bền như khí hiếm"]],
    ["Liên kết ion", [["Kim loại nhường electron, phi kim nhận electron", "Na⁺ và Cl⁻ hút nhau tạo NaCl"], "Thường là chất rắn, khó nóng chảy, tan trong nước thì dẫn điện"], "bond"],
    ["Liên kết cộng hóa trị", [["Hai nguyên tử góp chung electron", "H₂, H₂O"], "Rắn, lỏng hoặc khí ; thường dễ bay hơi hơn chất ion"]],
    ["Hóa trị", ["H hóa trị I, O hóa trị II", ["Chỉ số · hóa trị của hai nguyên tố bằng nhau", "H₂O: 2 · I = 1 · II"], "Lập công thức: đổi chéo hóa trị rồi rút gọn"], "valence"],
    ["Phần trăm khối lượng", [["Khối lượng nguyên tố : khối lượng phân tử · 100%", "O trong H₂O: 16 : 18 · 100% ≈ 88,9%"]]]
  ]);

  M("s-speed", "v = s : t, đồ thị, an toàn", [
    ["Công thức", ["Tốc độ: v = s : t", "Quãng đường: s = v · t", "Thời gian: t = s : v"], "speedtri"],
    ["Đổi đơn vị", [["m/s → km/h: NHÂN 3,6", "10 m/s = 36 km/h"], ["km/h → m/s: CHIA 3,6", "54 km/h = 15 m/s"]]],
    ["Đo tốc độ", ["Thước đo quãng đường, đồng hồ bấm giây đo thời gian", "Vật đi rất nhanh: đồng hồ hiện số và cổng quang điện", "Trên đường: thiết bị “bắn tốc độ”"]],
    ["Đồ thị quãng đường – thời gian", ["Đường nghiêng: đi với tốc độ không đổi", "Càng dốc: đi càng nhanh", "Nằm ngang: đứng yên"], "stgraph"],
    ["An toàn giao thông", ["Đi càng nhanh, va chạm càng nguy hiểm", ["Quy tắc 3 giây: khoảng cách ≈ tốc độ (m/s) · 3", "15 m/s → khoảng 45 m"], "Trời mưa, đường trơn: đi chậm, giữ khoảng cách xa hơn"]]
  ]);

  M("s-sound", "Dao động, tần số, biên độ, tiếng vang", [
    ["Nguồn âm", [["Vật phát ra âm đều dao động", "Mặt trống rung, dây đàn rung"]]],
    ["Âm truyền đi", ["Truyền được trong chất rắn, lỏng, khí", "KHÔNG truyền được trong chân không", "Thường nhanh nhất trong chất rắn, chậm nhất trong chất khí"]],
    ["To hay nhỏ: biên độ", [["Biên độ lớn → âm TO", "Gõ trống mạnh, tiếng to hơn"]]],
    ["Cao hay thấp: tần số", ["Tần số = số dao động trong 1 giây, đơn vị Hz", ["Tần số lớn → âm CAO", "200 dao động trong 4 giây → 50 Hz"], "Tai người thường nghe từ 20 Hz đến 20 000 Hz"], "waves"],
    ["Phản xạ âm", ["Âm dội lại khi gặp vật chắn", "Tiếng vang: âm phản xạ đến chậm hơn ít nhất 1/15 giây", ["Vật cứng, nhẵn: phản xạ tốt", "Kính, gạch, đá"], ["Vật mềm, xốp: hấp thụ âm tốt", "Rèm, mút, thảm"]]],
    ["Chống tiếng ồn", [["Giảm ở nguồn", "Vặn nhỏ loa"], ["Phân tán trên đường truyền", "Trồng cây xanh"], ["Ngăn âm đến tai", "Đóng cửa kính, đeo nút tai"]]]
  ]);

  M("s-light", "Tia sáng, phản xạ, gương phẳng", [
    ["Ánh sáng", [["Là một dạng năng lượng", "Pin mặt trời biến ánh sáng thành điện"], "Tia sáng: đường thẳng có mũi tên chỉ hướng truyền"]],
    ["Ba loại chùm sáng", ["Song song", "Hội tụ: gặp nhau", "Phân kì: loe rộng ra"]],
    ["Vùng tối", ["Nguồn sáng hẹp: chỉ có vùng tối, viền rõ nét", "Nguồn sáng rộng: thêm vùng tối không hoàn toàn, viền mờ"]],
    ["Định luật phản xạ", ["Góc tới và góc phản xạ đều đo với PHÁP TUYẾN", ["Góc phản xạ bằng góc tới: i’ = i", "Tia tới tạo với gương 30° → i = 90° − 30° = 60°"], "Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến"], "reflect"],
    ["Hai kiểu phản xạ", [["Phản xạ gương: bề mặt nhẵn, thấy ảnh", "Mặt hồ phẳng lặng"], ["Phản xạ khuếch tán: bề mặt gồ ghề, không thấy ảnh", "Tờ giấy, bức tường"]]],
    ["Ảnh qua gương phẳng", ["Ảnh ảo, không hứng được trên màn chắn", "Ảnh cao bằng vật", ["Ảnh và vật cách gương bằng nhau", "Đứng cách gương 2 m → ảnh cách em 4 m"]], "mirror"]
  ]);

  M("s-magnet", "Hai cực, từ trường, nam châm điện", [
    ["Nam châm hút gì?", [["Hút vật liệu từ: sắt, thép, cobalt, nickel", "Không hút nhôm, đồng, gỗ, nhựa"]]],
    ["Hai cực từ", ["Luôn có đủ cực Bắc (N) và cực Nam (S)", "Cùng tên đẩy nhau, khác tên hút nhau", "Hút mạnh nhất ở hai cực"]],
    ["Kim nam châm, la bàn", ["Để tự do, cực N chỉ hướng Bắc", "Trái Đất cũng có từ trường"]],
    ["Từ trường", ["Có quanh nam châm và quanh dây dẫn có dòng điện", "Từ phổ: mạt sắt càng dày thì từ trường càng mạnh", "Đường sức từ bên ngoài nam châm: ra Bắc, vào Nam"], "field"],
    ["Nam châm điện", ["Ống dây dẫn + lõi sắt non + nguồn điện", "Có dòng điện thì có từ tính, ngắt điện thì mất"], "electromagnet"],
    ["Điều khiển nam châm điện", ["Mạnh hơn: tăng dòng điện hoặc tăng số vòng dây", "Đổi chiều dòng điện: hai cực từ đổi chỗ"]],
    ["Ứng dụng nam châm điện", [["Bật thì hút, tắt thì nhả", "Cần cẩu điện nhấc sắt thép"], ["Có trong nhiều thiết bị", "Loa, chuông điện, động cơ điện"]]]
  ]);

  M("s-photosynthesis", "Quang hợp, hô hấp, trao đổi khí", [
    ["Hai quá trình nền tảng", ["Trao đổi chất: lấy chất cần, biến đổi, thải chất thừa", ["Chuyển hóa năng lượng: đổi từ dạng này sang dạng khác", "Cây xanh: quang năng → hóa năng"]]],
    ["Quang hợp", ["Nước + Carbon dioxide → Glucose + Oxygen", "Cần ánh sáng và diệp lục", "Diễn ra ở lục lạp, chủ yếu ở lá"], "photo"],
    ["Ảnh hưởng đến quang hợp", ["Ánh sáng: tăng thì tốt, quá mạnh lại giảm", "Nước: thiếu thì khí khổng đóng, CO₂ khó vào", "CO₂: tăng vừa phải thì quang hợp tăng", "Nhiệt độ: phần lớn cây hợp khoảng 25 đến 35°C"]],
    ["Hô hấp tế bào", ["Glucose + Oxygen → Carbon dioxide + Nước + Năng lượng", "Diễn ra chủ yếu ở ti thể, cả ngày lẫn đêm"]],
    ["Bảo quản nông sản", ["Làm hô hấp chậm lại, không làm ngừng hẳn", ["Phơi khô: giảm nước", "Thóc, đỗ, lạc"], ["Để lạnh: giảm nhiệt độ", "Rau, quả"]]],
    ["Trao đổi khí", ["Ở cây: chủ yếu qua khí khổng ở lá", ["Ở động vật: da, ống khí, mang, phổi", "Giun đất – châu chấu – cá – chim, thú"], "Ở người: tại phế nang, O₂ vào máu, CO₂ ra khỏi máu"]],
    ["Hai thí nghiệm cần nhớ", ["Iodine gặp tinh bột: xanh tím → lá đã quang hợp", "Nước vôi trong vẩn đục: có CO₂ → hạt đang hô hấp"]]
  ]);

  M("s-water", "Mạch gỗ, mạch rây, tiêu hóa, tuần hoàn", [
    ["Nước", ["Phân tử có tính phân cực, hòa tan được nhiều chất", "Vận chuyển chất, tham gia phản ứng, điều hòa nhiệt độ"]],
    ["Chất dinh dưỡng", [["Cây: muối khoáng", "Nitrogen, phosphorus, potassium"], "Người, động vật: carbohydrate, protein, lipid, vitamin, chất khoáng"]],
    ["Đường đi trong cây", ["Đất → lông hút → vỏ rễ → mạch gỗ → thân → lá", "Mạch gỗ: đưa nước, muối khoáng từ rễ LÊN", "Mạch rây: đưa chất hữu cơ từ lá đến các bộ phận khác"], "plant"],
    ["Thoát hơi nước ở lá", ["Tạo lực kéo nước lên", "Làm mát lá", "Khí khổng mở cho CO₂ vào", ["Nắng, nóng, gió, khô: thoát nhiều hơn", "Ngày nắng gắt phải tưới nhiều hơn"]]],
    ["Đường đi của thức ăn", ["Miệng → thực quản → dạ dày → ruột non → ruột già → hậu môn", "Hấp thụ chất dinh dưỡng chủ yếu ở ruột non"]],
    ["Hai vòng tuần hoàn", ["Vòng nhỏ: tim → phổi → tim (nhận O₂, thải CO₂)", "Vòng lớn: tim → các cơ quan → tim (giao O₂, dinh dưỡng)"], "circulation"],
    ["Bù nước", ["Mất nước qua nước tiểu, mồ hôi, hơi thở, phân", "Uống đủ nước mỗi ngày, uống thêm khi ra nhiều mồ hôi"]]
  ]);

  M("s-living", "Cảm ứng, lớn lên, sinh sản", [
    ["Cảm ứng", ["Phản ứng của sinh vật với kích thích từ môi trường", ["Ở cây: hướng sáng, hướng nước, hướng tiếp xúc", "Tua mướp cuốn quanh giàn"]]],
    ["Tập tính động vật", [["Bẩm sinh: sinh ra đã có", "Nhện giăng tơ"], ["Học được: nhờ học và rút kinh nghiệm", "Chó làm theo hiệu lệnh"]]],
    ["Sinh trưởng, phát triển", ["Sinh trưởng: tăng kích thước và khối lượng", ["Phát triển: có thêm phân hóa tế bào, cơ quan mới", "Cây ra rễ, ra lá, ra hoa"], "Mô phân sinh đỉnh: cây dài ra ; mô phân sinh bên: thân to ra"]],
    ["Vòng đời", [["Trải qua nhiều giai đoạn khác nhau", "Muỗi: trứng → ấu trùng → nhộng → muỗi trưởng thành"]], "mosquito"],
    ["Sinh sản vô tính", ["Không có giao tử đực và cái kết hợp, con giống mẹ", ["Thực vật: từ rễ, thân, lá hoặc bằng bào tử", "Giâm cành, chiết cành, ghép cây"], ["Động vật: nảy chồi, phân mảnh, trinh sản", "Thủy tức nảy chồi"]]],
    ["Sinh sản hữu tính", ["Giao tử đực kết hợp với giao tử cái thành hợp tử", "Hoa: thụ phấn → thụ tinh → tạo quả và hạt", "Noãn thành HẠT, bầu nhụy thành QUẢ"], "flower"],
    ["Yếu tố ảnh hưởng", ["Bên ngoài: nhiệt độ, ánh sáng, nước, dinh dưỡng", "Bên trong: đặc điểm của loài, tuổi, hormone"]],
    ["Cơ thể thống nhất", ["Tế bào → mô → cơ quan → hệ cơ quan → cơ thể", "Một cơ quan bị bệnh có thể ảnh hưởng cả cơ thể"]]
  ]);

  /* ================= GIÁ TRỊ TUYỆT ĐỐI ================= */
  M("abs", "Hiểu bằng khoảng cách, làm được mọi dạng", [
    ["Nghĩa là gì?", [["|a| là khoảng cách từ điểm a đến số 0 trên trục số", "|−3| = 3 vì −3 cách 0 ba đơn vị"], "Khoảng cách thì không bao giờ âm"]],
    ["Cách bỏ dấu | |", [["Số bên trong ≥ 0: giữ nguyên", "|7| = 7 ; |0| = 0"], ["Số bên trong < 0: đổi dấu", "|−7| = −(−7) = 7"]]],
    ["Tính chất", ["|a| ≥ 0 với mọi số a", ["Hai số đối nhau: |a| = |−a|", "|5| = |−5| = 5"], ["Tích: |a · b| = |a| · |b| (thương cũng vậy)", "|−2 · 3| = 2 · 3 = 6"], ["Khoảng cách giữa hai điểm a và b là |a − b|", "Từ −1 đến 4: |−1 − 4| = 5"]]],
    ["Tìm x: |A| = m", [["m > 0: A = m hoặc A = −m", "|x| = 4 → x = 4 hoặc x = −4"], ["m = 0: chỉ có A = 0", "|x| = 0 → x = 0"], ["m < 0: không có x", "|x| = −3: không có"]]],
    ["So sánh hai số âm", [["Giá trị tuyệt đối lớn hơn thì số đó NHỎ hơn", "|−5| > |−2| nên −5 < −2"]]],
    ["Dễ sai", [["Quên trường hợp âm", "|x| = 5 có HAI đáp số: 5 và −5"], ["Dấu trừ đứng ngoài thì vẫn còn", "−|−4| = −4"], ["Đổi dấu thì đổi dấu MỌI số hạng", "x < 2 → |x − 2| = −x + 2"], ["|a + b| khác |a| + |b| khi a, b trái dấu", "|−3 + 5| = 2, còn |−3| + |5| = 8"]]],
    ["Nâng cao: tìm x", [["|A| = |B|: A = B hoặc A = −B", "|x| = |x − 2| → x = 1"], ["|A| = B có chứa x: cần thêm B ≥ 0", "Tìm xong phải thử điều kiện"], ["|A| < m: A nằm giữa −m và m (m > 0)", "|x| < 2 → −2 < x < 2"], ["|A| > m: A > m hoặc A < −m (m > 0)", "|x| > 2 → x > 2 hoặc x < −2"]]],
    ["Nâng cao: lớn nhất, nhỏ nhất", [["|A| + m nhỏ nhất bằng m, khi A = 0", "|x − 3| + 5 nhỏ nhất là 5 khi x = 3"], ["m − |A| lớn nhất bằng m, khi A = 0", "7 − |x| lớn nhất là 7 khi x = 0"]]]
  ]);

  const D = (name, hard, how, task, steps, answer, tryIt) => ({ name, hard, how, task, steps, answer, tryIt });
  maps.abs.types = [
    D("Tính giá trị", 0, "Bỏ dấu | | trước, xong mới nhân, chia, cộng, trừ.", "Tính −|−2,5| + 2 · |1,5|.",
      ["|−2,5| = 2,5. Dấu trừ đứng ngoài vẫn còn, được −2,5.", "|1,5| = 1,5, nên 2 · 1,5 = 3.", "−2,5 + 3 = 0,5."], "0,5",
      ["Tính |−3/4| − |1/4|.", "3/4 − 1/4 = 2/4 = 1/2."]),
    D("Cho biết |x|, tính biểu thức", 0, "Từ |x| tìm ra hai giá trị của x, rồi thay lần lượt từng giá trị.", "Cho |x| = 2. Tính A = 3x + 1.",
      ["|x| = 2 nên x = 2 hoặc x = −2.", "Với x = 2: A = 3 · 2 + 1 = 7.", "Với x = −2: A = 3 · (−2) + 1 = −5."], "A = 7 hoặc A = −5",
      ["Cho |x| = 0,5. Tính B = 4x − 3.", "x = 0,5 thì B = 2 − 3 = −1. x = −0,5 thì B = −2 − 3 = −5."]),
    D("Tìm x: |A| = m", 0, "Nhìn m trước. m dương thì chia hai trường hợp.", "Tìm x, biết |x + 1,5| = 4.",
      ["4 > 0 nên có hai trường hợp.", "x + 1,5 = 4 thì x = 4 − 1,5 = 2,5.", "x + 1,5 = −4 thì x = −4 − 1,5 = −5,5."], "x = 2,5 hoặc x = −5,5",
      ["Tìm x, biết |x − 3/4| = 1/4.", "x − 3/4 = 1/4 thì x = 1. x − 3/4 = −1/4 thì x = 1/2."]),
    D("Đưa về dạng |A| = m", 0, "Coi cả cụm | | là một ô bí mật. Tìm ô đó trước, rồi mới bỏ dấu.", "Tìm x, biết 2 · |x − 1| + 3 = 11.",
      ["Chuyển 3 sang vế phải: 2 · |x − 1| = 11 − 3 = 8.", "Chia cho 2: |x − 1| = 4.", "x − 1 = 4 thì x = 5. x − 1 = −4 thì x = −3."], "x = 5 hoặc x = −3",
      ["Tìm x, biết 10 − |x + 2| = 3.", "|x + 2| = 10 − 3 = 7. Vậy x = 5 hoặc x = −9."]),
    D("Rút gọn khi biết điều kiện của x", 1, "Xét xem số bên trong | | âm hay không âm. Không âm thì giữ nguyên, âm thì đổi dấu mọi số hạng.", "Rút gọn P = |x − 4| + 3x, biết x < 4.",
      ["x < 4 nên x − 4 < 0, số bên trong là số âm.", "Đổi dấu cả hai số hạng: |x − 4| = −x + 4.", "P = −x + 4 + 3x = 2x + 4."], "P = 2x + 4",
      ["Rút gọn Q = |x + 1| − x, biết x ≥ −1.", "x + 1 ≥ 0 nên |x + 1| = x + 1. Vậy Q = x + 1 − x = 1."]),
    D("|A| = |B|", 1, "Hai số có giá trị tuyệt đối bằng nhau thì bằng nhau hoặc đối nhau.", "Tìm x, biết |x + 3| = |2x − 1|.",
      ["Trường hợp 1: x + 3 = 2x − 1, suy ra 3 + 1 = 2x − x, x = 4.", "Trường hợp 2: x + 3 = −(2x − 1) = −2x + 1, suy ra 3x = −2, x = −2/3."], "x = 4 hoặc x = −2/3",
      ["Tìm x, biết |x − 5| = |x + 1|.", "x − 5 = x + 1 thì −5 = 1, vô lí. x − 5 = −x − 1 thì 2x = 4, x = 2. Vậy x = 2."]),
    D("|A| = B, vế phải có x", 1, "Vế trái không âm nên vế phải cũng phải không âm. Viết điều kiện trước, tìm x xong thì thử lại. Đề chưa có dạng này thì chuyển vế để | | đứng riêng một bên.", "Tìm x, biết |x − 4| = 2x + 1.",
      ["Điều kiện: 2x + 1 ≥ 0, tức x ≥ −1/2.", "x − 4 = 2x + 1 thì x = −5, không đạt điều kiện nên loại.", "x − 4 = −(2x + 1) = −2x − 1 thì 3x = 3, x = 1, đạt điều kiện."], "x = 1",
      ["Tìm x, biết |2x| = x + 6.", "Điều kiện x ≥ −6. 2x = x + 6 thì x = 6. 2x = −x − 6 thì x = −2. Cả hai đều đạt điều kiện."]),
    D("|A| < m và |A| > m", 1, "Nghĩ bằng khoảng cách: “<” là ở gần, “>” là ở xa.", "Tìm x, biết: a) |x − 1| < 3 ; b) |x − 1| > 3.",
      ["|x − 1| là khoảng cách từ x đến 1. Hai điểm cách 1 đúng 3 đơn vị là −2 và 4.", "a) Khoảng cách nhỏ hơn 3 thì x nằm giữa hai điểm đó.", "b) Khoảng cách lớn hơn 3 thì x nằm ngoài hai điểm đó."], "a) −2 < x < 4 ; b) x < −2 hoặc x > 4",
      ["Tìm các số nguyên x, biết |x| ≤ 2.", "x cách 0 không quá 2 đơn vị: x là −2; −1; 0; 1; 2."]),
    D("Tổng các giá trị tuyệt đối bằng 0", 1, "Các số không âm cộng lại bằng 0 thì từng số phải bằng 0.", "Tìm x, y, biết |x − 1| + |y + 2| = 0.",
      ["|x − 1| ≥ 0 và |y + 2| ≥ 0.", "Tổng bằng 0 nên |x − 1| = 0 và |y + 2| = 0.", "x − 1 = 0 thì x = 1. y + 2 = 0 thì y = −2."], "x = 1 và y = −2",
      ["Có số x nào để |x − 3| + |x + 1| = 0 không?", "Phải có x − 3 = 0 và x + 1 = 0 cùng lúc, tức x vừa bằng 3 vừa bằng −1. Không thể, nên không có số x nào."]),
    D("Giá trị lớn nhất, nhỏ nhất", 1, "Bắt đầu từ |A| ≥ 0. Dấu bằng xảy ra khi A = 0.", "Tìm giá trị lớn nhất của B = 7 − |x + 2|.",
      ["|x + 2| ≥ 0 với mọi x.", "7 trừ đi một số không âm thì không vượt quá 7, nên B ≤ 7.", "B = 7 khi x + 2 = 0, tức x = −2."], "Giá trị lớn nhất của B là 7, khi x = −2",
      ["Tìm giá trị nhỏ nhất của C = |2x + 1| − 4.", "|2x + 1| ≥ 0 nên C ≥ −4. C = −4 khi 2x + 1 = 0, tức x = −1/2."])
  ];

  window.NEM_SO_DO = {
    maps,
    groups: {
      math: [["Số và Đại số", ["m-rational", "m-real", "abs", "m-ratio", "m-algebra"]], ["Hình học", ["m-parallel", "m-congruent", "m-triangle", "m-solid"]], ["Thống kê và Xác suất", ["m-data", "m-probability"]]],
      science: [["Mở đầu", ["s-methods"]], ["Hóa học", ["s-atoms", "s-molecules"]], ["Vật lí", ["s-speed", "s-sound", "s-light", "s-magnet"]], ["Sinh học", ["s-photosynthesis", "s-water", "s-living"]]]
    }
  };
})();
