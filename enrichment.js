/* Bản bổ sung do ứng dụng tự biên soạn: tóm tắt mở rộng, ví dụ mẫu, mẹo và câu hỏi mới.
   Mạch học đối chiếu với SGK Kết nối tri thức; không sao chép nguyên văn các trang tham khảo. */
(() => {
  const C = (prompt, options, answer, hint, explanation, level = "Thông hiểu") => ({ type: "choice", prompt, options, answer, hint, explanation, level });
  const T = (prompt, answer, hint, explanation, level = "Nhận biết") => ({ type: "tf", prompt, options: ["Đúng", "Sai"], answer: answer ? 0 : 1, hint, explanation, level });
  const N = (prompt, answer, hint, explanation, level = "Vận dụng") => ({ type: "number", prompt, answer: [String(answer)], hint, explanation, level });
  const M = (prompt, options, answer, hint, explanation, level = "Vận dụng") => ({ type: "multi", prompt, options, answer, hint, explanation, level });

  const theory = {
    "m-rational": {
      intro: "Số hữu tỉ xuất hiện trong phân số, số thập phân hữu hạn hoặc số thập phân vô hạn tuần hoàn. Khi biến một bài toán thành phép tính, hãy giữ dấu ngoặc để không nhầm dấu âm.",
      concepts: ["Q là tập hợp các số viết được dưới dạng a/b, trong đó a, b là số nguyên và b ≠ 0. Mỗi số hữu tỉ có vô số cách viết phân số bằng nhau.", "So sánh hai phân số: quy đồng mẫu dương, hoặc nhân chéo đúng chiều. Trên trục số, số ở bên phải lớn hơn; số âm có giá trị tuyệt đối lớn hơn lại nhỏ hơn.", "Cộng/trừ: cùng mẫu thì cộng/trừ tử; khác mẫu thì quy đồng. Nhân: tử nhân tử, mẫu nhân mẫu. Chia cho phân số là nhân với phân số nghịch đảo.", "Lũy thừa: aᵐ·aⁿ = aᵐ⁺ⁿ; aᵐ:aⁿ = aᵐ⁻ⁿ (a ≠ 0); (aᵐ)ⁿ = aᵐⁿ. Các quy tắc này không áp dụng cho phép cộng hai lũy thừa."],
      example: { task: "Tính −3/4 + 5/6.", steps: ["Mẫu chung nhỏ nhất của 4 và 6 là 12.", "−3/4 = −9/12; 5/6 = 10/12.", "Cộng tử số: (−9 + 10)/12 = 1/12."], answer: "Kết quả: 1/12." },
      tips: ["Viết ngoặc quanh số âm trước khi nâng lũy thừa hoặc nhân chia.", "Rút gọn phân số ở đầu hoặc cuối phép tính để số nhỏ hơn.", "Trước khi tính dài, ước lượng dấu và độ lớn để phát hiện kết quả vô lí."],
      trap: "Không cộng mẫu số; không bỏ ngoặc: (−2)² = 4 nhưng −2² = −4 theo thứ tự phép tính."
    },
    "m-real": {
      intro: "Tập số thực R gồm số hữu tỉ và số vô tỉ. Số thực có thể biểu diễn bằng một điểm trên trục số; căn bậc hai số học giúp mô tả độ dài không phải lúc nào cũng là số hữu tỉ.",
      concepts: ["Số thập phân hữu hạn hoặc vô hạn tuần hoàn là số hữu tỉ. Số thập phân vô hạn không tuần hoàn là số vô tỉ, ví dụ √2 và π.", "Với a ≥ 0, √a là số không âm có bình phương bằng a. Vì vậy √a không có giá trị âm; phương trình x² = a có thể có hai nghiệm ±√a khi a > 0.", "Nếu m² < a < n² thì m < √a < n với m, n không âm. Cách này cho biết vị trí gần đúng của căn trên trục số.", "Làm tròn đến hàng nào thì xem chữ số liền bên phải: 0–4 giữ nguyên, 5–9 tăng chữ số hàng làm tròn thêm 1; bỏ các chữ số phía sau."],
      example: { task: "Làm tròn 8,376 đến hàng phần mười.", steps: ["Hàng phần mười là 3; chữ số liền sau ở hàng phần trăm là 7.", "Vì 7 ≥ 5, tăng 3 thành 4; bỏ các chữ số phía sau."], answer: "Kết quả: 8,4." },
      tips: ["Kiểm tra căn bằng cách bình phương kết quả.", "Muốn so sánh √a với số dương b, có thể so sánh a với b².", "Ghi rõ hàng cần làm tròn và đừng làm tròn giữa chừng trong bài nhiều bước."],
      trap: "√(a + b) thường không bằng √a + √b. Chẳng hạn √(9 + 16) = 5, còn √9 + √16 = 7."
    },
    "m-parallel": {
      intro: "Hình học góc và song song cần cả hình vẽ lẫn lập luận. Hãy đánh dấu dữ kiện trước, xác định cặp góc bằng nhau hoặc bù nhau, rồi mới kết luận.",
      concepts: ["Hai góc đối đỉnh bằng nhau. Hai góc kề bù có một cạnh chung, hai cạnh còn lại là hai tia đối nhau và tổng số đo bằng 180°.", "Tia phân giác nằm trong một góc và chia góc đó thành hai góc bằng nhau. Nếu ∠xOy = 2a thì mỗi góc do tia phân giác tạo ra bằng a.", "Khi một đường cắt hai đường thẳng, các cặp góc so le trong bằng nhau, đồng vị bằng nhau hoặc trong cùng phía bù nhau là dấu hiệu nhận biết hai đường thẳng song song.", "Qua một điểm nằm ngoài một đường thẳng, chỉ có một đường thẳng song song với đường thẳng đó (tiên đề Euclid). Trong chứng minh, nêu rõ cặp góc và dấu hiệu đang sử dụng."],
      example: { task: "Hai đường thẳng bị cắt tạo một cặp góc trong cùng phía 112° và x. Tìm x nếu hai đường thẳng song song.", steps: ["Với hai đường thẳng song song, hai góc trong cùng phía bù nhau.", "x + 112° = 180°; suy ra x = 180° − 112°."], answer: "x = 68°." },
      tips: ["Dùng bút chì đánh cùng một ký hiệu cho các góc bằng nhau.", "Viết theo chuỗi: góc A = góc B (vì …); suy ra a // b (theo dấu hiệu …).", "Khi góc lớn hơn 90°, kiểm tra xem đó có phải góc kề bù với góc đã biết không."],
      trap: "Hai góc có tổng 180° chưa đủ để gọi là kề bù; chúng còn phải kề nhau và hai cạnh không chung là hai tia đối nhau."
    },
    "m-congruent": {
      intro: "Tam giác bằng nhau là nền tảng để suy ra những đoạn thẳng và góc chưa biết. Thứ tự tên tam giác rất quan trọng vì chỉ ra đỉnh nào tương ứng với đỉnh nào.",
      concepts: ["Tổng ba góc trong một tam giác là 180°. Góc ngoài bằng tổng hai góc trong không kề với nó.", "Các trường hợp bằng nhau: ba cạnh tương ứng bằng nhau (CCC); hai cạnh và góc xen giữa bằng nhau (CGC); một cạnh và hai góc kề cạnh ấy bằng nhau (GCG).", "Với tam giác vuông, có thể dùng hai cạnh góc vuông; cạnh huyền và một cạnh góc vuông; hoặc cạnh huyền và một góc nhọn tương ứng.", "Sau khi chứng minh hai tam giác bằng nhau mới suy ra các cạnh và góc tương ứng bằng nhau. Tam giác cân có hai góc ở đáy bằng nhau; đường từ đỉnh xuống đáy đồng thời có thể là trung tuyến, phân giác và đường cao."],
      example: { task: "Tam giác ABC cân tại A, ∠A = 36°. Tính hai góc ở đáy.", steps: ["Hai góc ở đáy bằng nhau; gọi mỗi góc là x.", "36° + x + x = 180°; 2x = 144°."], answer: "Mỗi góc ở đáy bằng 72°." },
      tips: ["Viết đúng thứ tự đỉnh tương ứng khi ghi kết luận hai tam giác bằng nhau.", "Với CGC, góc đã biết phải nằm giữa hai cạnh đã biết.", "Nếu đề yêu cầu chứng minh hai đoạn bằng nhau, hãy tìm hai tam giác chứa hai đoạn ấy."],
      trap: "Ba góc tương ứng bằng nhau chỉ cho biết hai tam giác đồng dạng, chưa đủ kết luận chúng bằng nhau."
    },
    "m-data": {
      intro: "Dữ liệu cần được thu thập đúng câu hỏi, ghi đơn vị và chọn biểu đồ phù hợp. Đọc tiêu đề và thang chia trước khi so sánh hoặc rút ra kết luận.",
      concepts: ["Dữ liệu định tính mô tả loại/nhóm; dữ liệu định lượng được biểu diễn bằng số đo hoặc số đếm. Mẫu khảo sát nên đại diện cho nhóm cần tìm hiểu.", "Biểu đồ đoạn thẳng thường diễn tả xu hướng theo thời gian. Đọc hoành độ và tung độ của từng điểm, không suy diễn ngoài khoảng số liệu.", "Biểu đồ quạt tròn mô tả tỉ lệ các phần của một toàn thể. Cả hình tròn là 360°; góc của nhóm = tỉ lệ phần trăm × 360°.", "Muốn đổi góc thành tỉ lệ phần trăm, tính góc/360° × 100%. Kiểm tra tổng các góc bằng 360° hoặc tổng tỉ lệ bằng 100%."],
      example: { task: "Một nhóm chiếm 25% biểu đồ quạt. Tính góc ở tâm của nhóm.", steps: ["Đổi 25% thành 0,25.", "Tính 0,25 × 360° = 90°.", "Kiểm tra 90°/360° = 25%."], answer: "Góc ở tâm bằng 90°." },
      tips: ["Ghi đơn vị lên mỗi trục; chú ý thang có bắt đầu từ 0 hay không.", "Khi cần so sánh, đổi số liệu về cùng đơn vị trước.", "Phân biệt ‘tăng thêm bao nhiêu’ với ‘tăng lên bao nhiêu lần’."],
      trap: "Một biểu đồ chỉ thể hiện thông tin được thu thập; tương quan không tự chứng minh nguyên nhân."
    },
    "m-ratio": {
      intro: "Tỉ lệ thức và đại lượng tỉ lệ giúp chia phần, tìm giá trị chưa biết và giải bài toán thực tế. Bước quan trọng nhất là nhận ra đại lượng tăng cùng chiều hay ngược chiều.",
      concepts: ["Tỉ lệ thức a/b = c/d (b, d ≠ 0) tương đương ad = bc. Tính chất dãy tỉ số bằng nhau cho phép phân chia một tổng theo các tỉ số đã cho.", "Tỉ lệ thuận: y = kx, tỉ số y/x không đổi. Nếu x tăng gấp r lần thì y cũng tăng gấp r lần.", "Tỉ lệ nghịch: xy = a, tích không đổi. Nếu x tăng gấp r lần thì y giảm còn 1/r lần.", "Đơn giá không đổi thì tổng tiền tỉ lệ thuận với số món. Cùng khối lượng việc, số người và thời gian thường tỉ lệ nghịch nếu năng suất mỗi người như nhau."],
      example: { task: "Chia 72 theo tỉ lệ 2 : 3 : 4.", steps: ["Tổng các phần tỉ lệ: 2 + 3 + 4 = 9.", "Mỗi phần ứng với 72/9 = 8.", "Các phần lần lượt là 2×8, 3×8, 4×8."], answer: "Kết quả: 16, 24 và 32." },
      tips: ["Lập bảng gồm cặp giá trị tương ứng; đánh dấu đại lượng cố định.", "Thử nhân đôi một đại lượng: đại lượng kia cũng nhân đôi thì thuận, giảm một nửa thì nghịch.", "Kiểm tra đơn vị và tổng các phần sau khi chia."],
      trap: "Không kết luận tỉ lệ nghịch chỉ vì một đại lượng tăng và đại lượng kia giảm; tích của chúng phải không đổi."
    },
    "m-algebra": {
      intro: "Biểu thức đại số mô tả quy tắc tính bằng chữ. Đa thức một biến là tổng các hạng tử có biến với số mũ nguyên không âm, cùng các hạng tử tự do.",
      concepts: ["Thay giá trị của biến bằng số rồi tính theo thứ tự phép tính. Viết ngoặc quanh số âm khi thay vào biểu thức có lũy thừa.", "Hạng tử đồng dạng có cùng phần biến và cùng số mũ. Cộng/trừ đa thức bằng cách nhóm hạng tử đồng dạng.", "Khi trừ một đa thức, đổi dấu tất cả hạng tử trong ngoặc thứ hai rồi bỏ ngoặc.", "Nhân đơn thức với đa thức: nhân đơn thức với từng hạng tử. Nhân hai đa thức: nhân mỗi hạng tử của đa thức thứ nhất với từng hạng tử của đa thức thứ hai rồi thu gọn."],
      example: { task: "Thu gọn 2(3x − 4) − (x + 5).", steps: ["Phân phối 2: 6x − 8 − (x + 5).", "Bỏ ngoặc có dấu trừ: 6x − 8 − x − 5.", "Gộp hạng tử đồng dạng."], answer: "5x − 13." },
      tips: ["Xếp các hạng tử theo lũy thừa giảm dần để dễ soát.", "Khoanh ngoặc thứ hai trước khi thực hiện phép trừ đa thức.", "Thay x = 1 vào biểu thức đầu và biểu thức đã thu gọn để kiểm tra nhanh."],
      trap: "Không gộp 2x và 2x²; phần biến có số mũ khác nhau nên không đồng dạng."
    },
    "m-probability": {
      intro: "Xác suất diễn tả mức độ có thể xảy ra của một biến cố trong phép thử ngẫu nhiên. Có thể ước lượng bằng kết quả thử nhiều lần hoặc tính khi các kết quả đồng khả năng.",
      concepts: ["Biến cố chắc chắn luôn xảy ra, biến cố không thể không xảy ra, biến cố ngẫu nhiên có thể xảy ra hoặc không.", "Khi các kết quả đồng khả năng, xác suất bằng số kết quả thuận lợi chia tổng số kết quả có thể.", "Xác suất thực nghiệm = số lần biến cố xảy ra / tổng số lần thử. Có thể đổi sang phần trăm.", "Xác suất luôn từ 0 đến 1. Mẫu thử càng nhỏ thì tỉ lệ thực nghiệm có thể dao động nhiều so với xác suất lý thuyết."],
      example: { task: "Một hộp có 3 bi đỏ và 2 bi xanh. Tính xác suất lấy ngẫu nhiên được bi đỏ, nếu các viên bi có khả năng như nhau.", steps: ["Tổng số kết quả có thể: 3 + 2 = 5 viên.", "Kết quả thuận lợi là lấy một trong 3 viên đỏ.", "Lấy số thuận lợi chia tổng số kết quả."], answer: "P(đỏ) = 3/5 = 0,6 = 60%." },
      tips: ["Liệt kê các kết quả có thể trước khi đếm kết quả thuận lợi.", "Kiểm tra tổng xác suất của các kết quả loại trừ nhau có bằng 1 không.", "Không nhầm xác suất lý thuyết với tỉ lệ xuất hiện ở vài lượt thử."],
      trap: "Sau 5 lần tung đồng xu, không bắt buộc phải xuất hiện đúng số lần ngửa bằng số lần sấp."
    },
    "m-triangle": {
      intro: "Các định lí về quan hệ cạnh, góc, đường vuông góc và những đường đặc biệt giúp suy luận trong tam giác. Vẽ đúng chân đường cao hoặc trung điểm trước khi dùng tính chất.",
      concepts: ["Trong tam giác, cạnh đối diện góc lớn hơn thì dài hơn; góc đối diện cạnh lớn hơn thì lớn hơn.", "Tổng độ dài hai cạnh bất kỳ lớn hơn cạnh còn lại. Với cạnh thứ ba x và hai cạnh a, b: |a−b| < x < a+b.", "Từ một điểm đến một đường thẳng, đoạn vuông góc ngắn hơn mọi đường xiên; các đường xiên có hình chiếu lớn hơn thì dài hơn.", "Ba trung tuyến đồng quy tại trọng tâm; ba phân giác tại tâm nội tiếp; ba đường trung trực tại tâm ngoại tiếp; ba đường cao tại trực tâm."],
      example: { task: "Hai cạnh tam giác dài 5 cm và 8 cm. Tìm khoảng giá trị nguyên có thể của cạnh thứ ba x.", steps: ["Dùng bất đẳng thức tam giác: |8−5| < x < 8+5.", "Suy ra 3 < x < 13.", "Liệt kê số nguyên thỏa điều kiện."], answer: "x ∈ {4, 5, 6, 7, 8, 9, 10, 11, 12} cm." },
      tips: ["Với góc và cạnh đối diện, vẽ mũi tên từ góc lớn đến cạnh đối diện để tránh đảo.", "Kiểm tra cả hai điều kiện tổng và hiệu khi tìm cạnh thứ ba.", "Ghi rõ trung điểm, vuông góc hoặc tia phân giác trên hình trước khi suy luận."],
      trap: "Đẳng thức tổng hai cạnh bằng cạnh thứ ba tạo thành một đường gấp khúc, không phải tam giác."
    },
    "m-solid": {
      intro: "Hình khối có thể được nhận diện qua các mặt, cạnh, đỉnh và hình khai triển. Diện tích đo phần mặt ngoài, còn thể tích đo phần không gian mà vật chiếm.",
      concepts: ["Hình hộp chữ nhật có 6 mặt chữ nhật; các mặt đối diện bằng nhau. Hình lập phương là trường hợp đặc biệt khi mọi cạnh bằng nhau.", "V hình hộp chữ nhật = dài × rộng × cao. S toàn phần = 2(dài×rộng + dài×cao + rộng×cao).", "Lăng trụ đứng có hai đáy song song, bằng nhau; cạnh bên vuông góc với đáy và các mặt bên là hình chữ nhật.", "V lăng trụ đứng = diện tích đáy × chiều cao. Chiều cao là khoảng cách giữa hai mặt đáy; diện tích xung quanh = chu vi đáy × chiều cao."],
      example: { task: "Hình hộp dài 5 cm, rộng 3 cm, cao 4 cm. Tính thể tích và diện tích toàn phần.", steps: ["V = 5×3×4 = 60 cm³.", "S = 2(5×3 + 5×4 + 3×4).", "Cộng diện tích ba cặp mặt đối diện."], answer: "V = 60 cm³; S = 94 cm²." },
      tips: ["Vẽ hình hộp và ghi ba kích thước ở đúng cạnh.", "Trước khi tính diện tích, xác định có tính hai đáy hay chỉ các mặt bên.", "Kiểm tra đơn vị: diện tích có số mũ 2, thể tích có số mũ 3."],
      trap: "Diện tích toàn phần và diện tích xung quanh khác nhau; xung quanh không tính hai đáy."
    },
    "s-methods": {
      intro: "Khoa học tự nhiên phát triển từ câu hỏi có thể kiểm tra bằng quan sát hoặc thí nghiệm. Dữ liệu cần có đơn vị, cách đo rõ ràng và kết luận vừa đủ với bằng chứng.",
      concepts: ["Quan sát dùng giác quan hoặc dụng cụ; đo đạc cần chọn dụng cụ có giới hạn đo và độ chia phù hợp.", "Trong thí nghiệm công bằng, chỉ thay đổi yếu tố đang khảo sát; giữ các điều kiện khác như nhau và có nhóm đối chứng khi phù hợp.", "Lặp lại phép đo giúp phát hiện sai số ngẫu nhiên. Ghi cả số đo, đơn vị và điều kiện thực hiện.", "An toàn phòng thực hành: đọc nhãn, đeo bảo hộ phù hợp, không nếm hóa chất, không tự ý trộn chất và báo giáo viên khi có sự cố."],
      example: { task: "Tìm xem lượng ánh sáng ảnh hưởng đến chiều cao cây như thế nào.", steps: ["Dùng cây cùng loài và độ tuổi tương tự.", "Thay đổi lượng ánh sáng; giữ đất, nước, chậu và thời gian quan sát như nhau.", "Đo chiều cao định kỳ bằng cùng một thước, ghi cm, lặp lại trên vài cây."], answer: "So sánh số đo giữa các nhóm rồi kết luận dựa trên dữ liệu." },
      tips: ["Trước khi bắt đầu, viết ra biến thay đổi, biến đo lường và điều kiện cần giữ ổn định.", "Đọc ngang tầm vạch chia để giảm sai số thị sai.", "Nếu số liệu lệch nhiều, đo lại và ghi chú thay vì tự xóa số đo bất tiện."],
      trap: "Không thay đổi cùng lúc nhiều yếu tố nếu muốn biết yếu tố nào gây ra kết quả."
    },
    "s-atoms": {
      intro: "Nguyên tử là hạt rất nhỏ cấu tạo nên chất. Bảng tuần hoàn sắp xếp nguyên tố theo số hiệu nguyên tử và cho biết nhiều thông tin để dự đoán tính chất cơ bản.",
      concepts: ["Hạt nhân gồm proton mang điện dương và neutron không mang điện; electron mang điện âm ở lớp vỏ.", "Số proton Z là số hiệu nguyên tử và xác định nguyên tố. Nguyên tử trung hòa có số electron bằng số proton.", "Số khối A = số proton + số neutron. Hai nguyên tử cùng số proton nhưng khác neutron là các đồng vị của cùng nguyên tố.", "Trong bảng tuần hoàn, số thứ tự ô bằng số hiệu nguyên tử; các hàng là chu kì, các cột là nhóm. Nguyên tố cùng nhóm thường có một số tính chất hóa học gần nhau."],
      example: { task: "Một nguyên tử trung hòa có Z = 12 và số khối A = 24. Tìm số proton, electron, neutron.", steps: ["Proton = Z = 12.", "Nguyên tử trung hòa nên electron = 12.", "Neutron = A − Z = 24 − 12."], answer: "12 proton, 12 electron, 12 neutron." },
      tips: ["Đọc đúng chú giải ô nguyên tố; không nhầm số hiệu nguyên tử với nguyên tử khối tương đối.", "Với nguyên tử trung hòa, proton bằng electron; neutron không quyết định nguyên tố.", "Dùng A − Z để tìm số neutron khi đề cho số khối."],
      trap: "Ion có thể có số electron khác proton; quy tắc bằng nhau chỉ áp dụng với nguyên tử trung hòa."
    },
    "s-molecules": {
      intro: "Công thức hóa học biểu diễn thành phần phân tử hoặc đơn chất. Hóa trị giúp xác định tỉ lệ số nguyên tử trong hợp chất; chỉ số nhỏ là số nguyên tử, hệ số đứng trước là số phân tử.",
      concepts: ["Đơn chất chỉ gồm nguyên tử của một nguyên tố; hợp chất có từ hai nguyên tố khác nhau trở lên.", "Phân tử là hạt đại diện cho chất, gồm một số nguyên tử liên kết với nhau. Với chất ion, công thức cho biết tỉ lệ ion trong đơn vị công thức.", "Hóa trị biểu thị khả năng liên kết của nguyên tử/nhóm nguyên tử trong hợp chất. Công thức trung hòa phải cân bằng tổng hóa trị của các thành phần.", "Quy tắc hóa trị: nếu A hóa trị a, B hóa trị b thì lập chỉ số sao cho x·a = y·b; rút gọn chỉ số về tỉ lệ tối giản."],
      example: { task: "Lập công thức hợp chất giữa Al hóa trị III và O hóa trị II.", steps: ["Viết AlᵃOᵇ với a = III, b = II.", "Đổi chéo trị số làm chỉ số: Al₂O₃.", "Kiểm tra: 2×III = 3×II = 6."], answer: "Công thức: Al₂O₃." },
      tips: ["Nếu chỉ có một nguyên tử của nguyên tố, không ghi chỉ số 1.", "Hệ số 2H₂O có hai phân tử, tổng cộng bốn H và hai O.", "Kiểm tra công thức bằng tổng hóa trị hoặc điện tích bằng nhau."],
      trap: "Không nhầm hệ số với chỉ số: 2H₂O và H₄O₂ biểu diễn số hạt khác nhau."
    },
    "s-speed": {
      intro: "Tốc độ mô tả quãng đường đi được trong một đơn vị thời gian. Muốn đo chính xác cần đo đồng thời quãng đường và thời gian, rồi đổi về hệ đơn vị thống nhất.",
      concepts: ["v = s/t; suy ra s = v·t và t = s/v. Đơn vị thường gặp: m/s, km/h.", "1 m/s = 3,6 km/h; 1 km/h = 1/3,6 m/s. Đổi đơn vị trước khi thay số vào công thức.", "Khi dùng cổng quang điện, lấy thời điểm vật qua cổng sau trừ thời điểm qua cổng trước để tìm khoảng thời gian chuyển động.", "Trên đồ thị quãng đường–thời gian, đường nằm ngang biểu thị đứng yên; đường thẳng đi lên đều biểu thị chuyển động đều. Độ dốc lớn hơn tương ứng tốc độ lớn hơn."],
      example: { task: "Một xe đi 90 km trong 1,5 giờ. Tính tốc độ trung bình.", steps: ["Dùng v = s/t vì đã biết quãng đường và thời gian.", "v = 90/1,5 = 60.", "Đơn vị là km/h vì km chia cho giờ."], answer: "60 km/h." },
      tips: ["Tóm tắt s, t, v trước khi chọn công thức.", "Gạch dưới đơn vị và đổi phút sang giờ hoặc cm sang m khi cần.", "Tốc độ trung bình tính từ tổng quãng đường chia tổng thời gian, không phải luôn là trung bình cộng các tốc độ."],
      trap: "Không so sánh số đo tốc độ nếu chưa đổi về cùng đơn vị."
    },
    "s-sound": {
      intro: "Âm là dao động cơ lan truyền trong môi trường. Độ to, độ cao và hiện tượng phản xạ âm gắn với những đặc điểm khác nhau của dao động và môi trường truyền.",
      concepts: ["Nguồn âm dao động. Âm truyền được qua chất rắn, lỏng, khí; không truyền được trong chân không.", "Biên độ dao động lớn thường tạo âm to hơn. Tần số f = số dao động/thời gian; tần số lớn cho âm cao hơn.", "Âm phản xạ khi gặp vật cản. Tiếng vang nghe tách biệt khi âm phản xạ đến tai đủ muộn so với âm trực tiếp.", "Vật cứng, nhẵn phản xạ âm tốt; vật mềm, xốp hấp thụ âm tốt. Giảm tiếng ồn bằng cách giảm âm tại nguồn, ngăn đường truyền hoặc bảo vệ người nghe."],
      example: { task: "Một dây đàn dao động 120 lần trong 3 giây. Tính tần số.", steps: ["Tần số là số dao động trong một giây.", "f = 120/3."], answer: "40 Hz." },
      tips: ["Nhớ cặp phân biệt: biên độ ↔ độ to; tần số ↔ độ cao.", "Mô tả đường truyền âm theo chuỗi: nguồn dao động → môi trường → tai.", "Khi đề hỏi chống ồn, nêu rõ biện pháp tác động vào nguồn, đường truyền hay người nghe."],
      trap: "Âm to không đồng nghĩa với âm cao; hai đại lượng phụ thuộc vào đặc điểm dao động khác nhau."
    },
    "s-light": {
      intro: "Tia sáng giúp mô tả đường truyền của ánh sáng. Khi ánh sáng gặp gương phẳng, định luật phản xạ và tính đối xứng giải thích hướng đi của tia và vị trí ảnh.",
      concepts: ["Trong môi trường trong suốt, đồng tính, ánh sáng truyền theo đường thẳng. Vật cản tạo vùng bóng tối và vùng nửa tối.", "Góc tới là góc giữa tia tới và pháp tuyến; góc phản xạ là góc giữa tia phản xạ và pháp tuyến. Góc phản xạ bằng góc tới.", "Tia tới, tia phản xạ và pháp tuyến tại điểm tới cùng nằm trong một mặt phẳng.", "Ảnh qua gương phẳng là ảnh ảo, cùng chiều, có kích thước bằng vật; ảnh cách gương bằng khoảng cách vật đến gương và đối xứng qua mặt gương."],
      example: { task: "Vật cách gương 0,8 m. Tìm khoảng cách giữa vật và ảnh.", steps: ["Ảnh cách gương 0,8 m ở phía sau gương.", "Khoảng cách vật–ảnh = 0,8 + 0,8."], answer: "1,6 m." },
      tips: ["Vẽ pháp tuyến vuông góc gương trước khi đo góc tới và góc phản xạ.", "Đo góc từ pháp tuyến, không đo từ mặt gương.", "Khi dựng ảnh, lấy điểm ảnh ở phía sau gương và đối xứng qua gương."],
      trap: "Góc tới 30° không có nghĩa tia tới tạo góc 30° với mặt gương; với mặt gương, góc đó là 60°."
    },
    "s-magnet": {
      intro: "Nam châm tạo từ trường và tác dụng lực từ lên một số vật liệu. Nam châm điện biến đổi điện năng thành từ trường, nên có thể điều khiển bằng dòng điện.",
      concepts: ["Nam châm có hai cực Bắc và Nam; cực cùng tên đẩy nhau, khác tên hút nhau.", "Từ trường là vùng không gian có lực từ. Đường sức từ bên ngoài nam châm đi từ cực Bắc đến cực Nam; nơi đường dày hơn có từ trường mạnh hơn.", "Kim nam châm nhỏ định hướng theo từ trường; la bàn hoạt động dựa trên từ trường Trái Đất.", "Nam châm điện gồm cuộn dây có dòng điện và lõi sắt. Tăng số vòng dây hoặc cường độ dòng điện thường làm nam châm điện mạnh hơn."],
      example: { task: "Một nam châm điện có 50 vòng dây được tăng lên 75 vòng, dòng điện giữ nguyên. Tính phần trăm tăng số vòng.", steps: ["Số vòng tăng thêm: 75 − 50 = 25.", "Tỉ lệ tăng = 25/50 × 100%."], answer: "Tăng 50% số vòng dây." },
      tips: ["Mô tả lực từ bằng cặp: hút/đẩy và cực nào đang đối diện nhau.", "Khi vẽ đường sức, các đường không cắt nhau và chiều bên ngoài là Bắc → Nam.", "Trong thí nghiệm nam châm điện, chỉ thay đổi một yếu tố mỗi lần để so sánh."],
      trap: "Đưa cực Bắc lại gần cực Bắc thì chúng đẩy nhau, không hút nhau."
    },
    "s-photosynthesis": {
      intro: "Quang hợp tích lũy năng lượng ánh sáng thành năng lượng hóa học trong chất hữu cơ. Hô hấp tế bào phân giải chất hữu cơ để giải phóng năng lượng cho hoạt động sống.",
      concepts: ["Quang hợp chủ yếu diễn ra ở lục lạp có diệp lục; dùng nước và carbon dioxide khi có ánh sáng để tạo chất hữu cơ, đồng thời giải phóng oxygen.", "Ánh sáng, nồng độ CO₂, nước, nhiệt độ và trạng thái lá ảnh hưởng tốc độ quang hợp; yếu tố thiếu hụt có thể giới hạn quá trình.", "Hô hấp tế bào diễn ra trong tế bào sống, phân giải chất hữu cơ và thường sử dụng oxygen, tạo carbon dioxide, nước và năng lượng.", "Thực vật vừa quang hợp khi đủ điều kiện ánh sáng, vừa hô hấp cả ngày lẫn đêm; quang hợp và hô hấp không phải một quá trình."],
      example: { task: "Cây đặt trong hộp tối lâu ngày. Dự đoán ảnh hưởng đến quang hợp và giải thích.", steps: ["Thiếu ánh sáng làm giảm điều kiện cung cấp năng lượng cho quang hợp.", "Quang hợp giảm mạnh; cây vẫn hô hấp và sử dụng chất hữu cơ dự trữ.", "Nếu kéo dài, cây suy yếu do không tích lũy đủ chất hữu cơ."], answer: "Quang hợp giảm vì thiếu ánh sáng; hô hấp vẫn diễn ra." },
      tips: ["Dùng sơ đồ mũi tên: nguyên liệu → quá trình → sản phẩm.", "Khi so sánh, hỏi quá trình nào tích lũy năng lượng, quá trình nào giải phóng.", "Trong thí nghiệm quang hợp, che một phần lá hoặc thay ánh sáng, giữ các điều kiện khác ổn định."],
      trap: "Không kết luận cây chỉ hô hấp ban đêm; hô hấp diễn ra liên tục khi tế bào sống."
    },
    "s-water": {
      intro: "Trao đổi nước và chất dinh dưỡng liên kết cơ quan thành hệ thống. Ở cây, đường đi của nước khác đường đi của chất hữu cơ; ở động vật, tiêu hóa và vận chuyển giúp tế bào nhận nguyên liệu.",
      concepts: ["Lông hút của rễ hấp thụ nước và ion khoáng từ đất. Mạch gỗ vận chuyển nước và muối khoáng lên thân, lá.", "Nước thoát qua khí khổng ở lá tạo lực hút, góp phần kéo dòng nước trong mạch gỗ; thoát hơi nước còn giúp điều hòa nhiệt độ lá.", "Mạch rây vận chuyển chất hữu cơ do lá tạo ra đến cơ quan cần sử dụng hoặc dự trữ.", "Ở động vật, thức ăn được tiêu hóa thành chất dinh dưỡng đơn giản để hấp thụ; máu vận chuyển chúng cùng các chất khác đến tế bào. Nước tham gia các phản ứng và điều hòa cơ thể."],
      example: { task: "Cắm cành cần tây vào nước màu. Dự đoán đường màu đi lên và cách kiểm tra.", steps: ["Nước màu được rễ/cắt hút vào mạch gỗ.", "Mạch gỗ chạy trong thân đưa nước lên lá.", "Cắt ngang thân hoặc quan sát gân lá để thấy vị trí màu."], answer: "Màu xuất hiện trong mạch gỗ và gân lá." },
      tips: ["Vẽ mũi tên riêng cho nước–muối khoáng và chất hữu cơ.", "Khi giải thích vận chuyển nước, nêu vai trò rễ, mạch gỗ và lá.", "Trong câu hỏi về dinh dưỡng động vật, phân biệt tiêu hóa, hấp thụ và vận chuyển."],
      trap: "Mạch gỗ chủ yếu đưa nước và muối khoáng từ rễ lên; không nhầm với mạch rây vận chuyển chất hữu cơ."
    },
    "s-living": {
      intro: "Sinh vật liên tục tiếp nhận kích thích, sinh trưởng, phát triển và duy trì nòi giống. Hiểu đúng từng khái niệm giúp tránh gọi mọi thay đổi là ‘sinh trưởng’.",
      concepts: ["Cảm ứng là phản ứng của sinh vật trước kích thích môi trường. Thực vật có hướng động; động vật có phản xạ và tập tính.", "Sinh trưởng là tăng kích thước và khối lượng. Phát triển gồm các biến đổi về cấu trúc, chức năng qua vòng đời; hai quá trình có liên hệ.", "Nhân tố ảnh hưởng gồm di truyền, nhiệt độ, ánh sáng, nước, chất dinh dưỡng và điều kiện sống. Biện pháp chăm sóc cần phù hợp từng loài và giai đoạn.", "Sinh sản vô tính không có sự kết hợp giao tử, thường từ một cơ thể mẹ; sinh sản hữu tính có sự kết hợp giao tử đực và cái, tạo biến dị tổ hợp."],
      example: { task: "Phân biệt cây tăng chiều cao và cây ra hoa.", steps: ["Chiều cao tăng là thay đổi kích thước, khối lượng.", "Ra hoa là biến đổi giai đoạn và chức năng trong vòng đời.", "Xếp quá trình thứ nhất vào sinh trưởng, quá trình thứ hai vào phát triển."], answer: "Tăng chiều cao: sinh trưởng; ra hoa: phát triển." },
      tips: ["Hỏi ‘cơ thể lớn lên?’ để nhận ra sinh trưởng; hỏi ‘thay đổi giai đoạn/chức năng?’ để nhận ra phát triển.", "Khi nêu ví dụ cảm ứng, chỉ rõ kích thích và phản ứng.", "Trong sinh sản, tìm xem có giao tử và thụ tinh hay không."],
      trap: "Nảy mầm là phát triển của cây non; không phải mọi trường hợp tạo cá thể mới đều là sinh sản hữu tính."
    }
  };

  const questions = {
    "m-rational": [
      C("So sánh −5/8 và −2/3.", ["−5/8 > −2/3", "−5/8 < −2/3", "Hai số bằng nhau", "Không so sánh được"], 0, "So sánh số thập phân tương ứng hoặc nhân chéo.", "−5/8 = −0,625; −2/3 ≈ −0,667 nên −5/8 lớn hơn."),
      C("Tìm x: −3/4 + x = 2/5.", ["23/20", "−7/20", "7/20", "−23/20"], 0, "Chuyển −3/4 sang vế phải thành +3/4.", "x = 2/5 + 3/4 = 8/20 + 15/20 = 23/20.", "Vận dụng"),
      T("(−2/5)³ = −8/125.", true, "Lũy thừa bậc lẻ giữ dấu âm.", "(−2)³/(5³) = −8/125."),
      T("2³ × 2⁴ = 2¹².", false, "Nhân hai lũy thừa cùng cơ số thì cộng số mũ.", "2³×2⁴ = 2⁷, không phải 2¹²."),
      N("Tính (3/4) : (9/8). Nhập phân số tối giản dạng a/b.", "2/3", "Nhân 3/4 với nghịch đảo 8/9.", "3/4 × 8/9 = 24/36 = 2/3."),
      M("Chọn các đẳng thức lũy thừa đúng.", ["aᵐ·aⁿ = aᵐ⁺ⁿ", "(aᵐ)ⁿ = aᵐⁿ", "aᵐ + aⁿ = aᵐ⁺ⁿ", "aᵐ:aⁿ = aᵐ⁻ⁿ (a ≠ 0)"], [0, 1, 3], "Chỉ dùng quy tắc cùng cơ số cho phép nhân/chia và lũy thừa của lũy thừa.", "Ba quy tắc được chọn là đúng; phép cộng lũy thừa không gộp số mũ.")
    ],
    "m-real": [
      C("Làm tròn 12,487 đến hàng phần trăm được", ["12,49", "12,48", "12,5", "12,4"], 0, "Xem chữ số hàng phần nghìn.", "Hàng phần nghìn là 7 nên tăng hàng phần trăm từ 8 lên 9."),
      C("Số nào nằm giữa 1,4 và 1,5?", ["√2", "√3", "√4", "√1"], 0, "√2 ≈ 1,414.", "√2 xấp xỉ 1,414 nên nằm giữa 1,4 và 1,5."),
      T("π là một số vô tỉ.", true, "Số thập phân của π vô hạn và không tuần hoàn.", "π không biểu diễn được thành phân số hai số nguyên."),
      T("√25 = ±5.", false, "Kí hiệu căn bậc hai số học chỉ giá trị không âm.", "√25 = 5; phương trình x²=25 mới có hai nghiệm ±5."),
      N("Tính √196.", "14", "Tìm số không âm bình phương bằng 196.", "14² = 196."),
      M("Chọn các phát biểu đúng về căn bậc hai số học.", ["√a xác định khi a ≥ 0", "√a luôn không âm", "√(ab)=√a·√b khi a,b ≥ 0", "√(a+b)=√a+√b với mọi a,b ≥ 0"], [0, 1, 2], "Phát biểu cuối không đúng nói chung; thử a=b=1.", "Ba phát biểu đầu đúng trong điều kiện nêu; √2 ≠ √1+√1.")
    ],
    "m-parallel": [
      C("Góc kề bù với góc 123° bằng", ["57°", "67°", "123°", "237°"], 0, "Hai góc kề bù có tổng 180°.", "180° − 123° = 57°."),
      C("Một cặp góc đồng vị bằng nhau. Hai đường thẳng bị cắt", ["song song", "vuông góc", "trùng nhau", "chắc chắn cắt nhau"], 0, "Góc đồng vị bằng nhau là dấu hiệu nhận biết song song.", "Nếu một cặp góc đồng vị bằng nhau thì hai đường thẳng song song."),
      T("Qua một điểm ở ngoài một đường thẳng, có duy nhất một đường thẳng song song với đường thẳng ấy.", true, "Đây là tiên đề Euclid về đường thẳng song song.", "Trong hình học Euclid, chỉ có một đường thẳng song song đi qua điểm ngoài đường thẳng."),
      T("Hai góc đối đỉnh luôn là hai góc kề nhau.", false, "Hai góc đối đỉnh nằm đối diện qua đỉnh.", "Góc đối đỉnh không có cạnh chung nên không kề nhau."),
      N("Tia phân giác chia góc 96° thành hai góc. Mỗi góc bằng bao nhiêu độ?", "48", "Chia số đo góc làm hai phần bằng nhau.", "96° : 2 = 48°."),
      M("Chọn các quan hệ góc có thể dùng trực tiếp làm dấu hiệu để kết luận hai đường thẳng song song.", ["Một cặp góc so le trong bằng nhau", "Một cặp góc đồng vị bằng nhau", "Một cặp góc trong cùng phía bù nhau", "Một cặp góc đối đỉnh bằng nhau tại giao điểm thứ nhất"], [0, 1, 2], "Ba dấu hiệu thường dùng đều liên hệ góc tạo bởi đường cắt hai đường thẳng.", "So le trong bằng nhau, đồng vị bằng nhau hoặc trong cùng phía bù nhau đều là dấu hiệu song song.")
    ],
    "m-congruent": [
      C("Tam giác có hai góc 85° và 47°. Góc còn lại bằng", ["48°", "58°", "95°", "132°"], 0, "Tổng ba góc của tam giác là 180°.", "180° − 85° − 47° = 48°."),
      C("Trong trường hợp cạnh-góc-cạnh, góc đã biết phải là góc", ["xen giữa hai cạnh đã biết", "đối diện cạnh lớn nhất", "bất kỳ trong tam giác", "ngoài tam giác"], 0, "Tên trường hợp cho biết thứ tự dữ kiện.", "CGC yêu cầu góc nằm giữa hai cạnh tương ứng."),
      T("Trong tam giác cân, đường phân giác từ đỉnh đồng thời là đường cao xuống đáy.", true, "Hai cạnh bên bằng nhau tạo trục đối xứng.", "Đường từ đỉnh cân xuống đáy đồng thời là phân giác, trung tuyến và đường cao."),
      T("Hai tam giác có ba góc tương ứng bằng nhau thì chắc chắn bằng nhau.", false, "Ba góc chỉ xác định hình dạng, không xác định kích thước.", "Chúng có thể đồng dạng nhưng khác kích thước."),
      N("Hai tam giác ABC và DEF bằng nhau theo thứ tự ABC=DEF. Biết góc D=62°. Tính góc A.", "62", "Đối chiếu đúng thứ tự các đỉnh tương ứng.", "Theo thứ tự bằng nhau, A ứng với D nên góc A = góc D = 62°.", "Vận dụng"),
      M("Chọn các dữ kiện có thể là trường hợp bằng nhau của hai tam giác vuông.", ["Hai cạnh góc vuông tương ứng bằng nhau", "Cạnh huyền và một cạnh góc vuông tương ứng bằng nhau", "Cạnh huyền và một góc nhọn tương ứng bằng nhau", "Chỉ hai góc nhọn tương ứng bằng nhau"], [0, 1, 2], "Tìm các trường hợp đủ xác định kích thước tam giác vuông.", "Ba trường hợp đầu là các trường hợp bằng nhau trong tam giác vuông; hai góc nhọn chỉ cho đồng dạng.")
    ],
    "m-data": [
      C("Một nhóm chiếm 20% biểu đồ quạt tròn. Góc ở tâm là", ["72°", "20°", "90°", "144°"], 0, "Tính 20% của 360°.", "0,2 × 360° = 72°."),
      C("Biểu đồ đoạn thẳng có các điểm (1;6) và (3;10). Giá trị tăng trung bình mỗi đơn vị thời gian là", ["2", "4", "6", "8"], 0, "Lấy độ tăng của giá trị chia độ tăng thời gian.", "(10−6)/(3−1)=2 đơn vị giá trị mỗi đơn vị thời gian."),
      T("Tổng số đo các góc ở tâm trong biểu đồ quạt tròn là 360°.", true, "Các phần ghép lại thành một hình tròn.", "Một vòng tròn có 360° nên tổng góc biểu đồ bằng 360°."),
      T("Dữ liệu ‘màu sắc yêu thích’ là dữ liệu định lượng.", false, "Đây là tên nhóm, không phải số đo.", "Màu sắc là dữ liệu định tính."),
      N("Một nhóm chiếm 40% biểu đồ quạt. Góc ở tâm là bao nhiêu độ?", "144", "Tính 0,4 × 360°.", "0,4 × 360° = 144°."),
      M("Chọn biểu thức tính tỉ lệ phần trăm của một nhóm trong biểu đồ quạt khi biết góc ở tâm.", ["Góc ở tâm : 360° × 100%", "360° : góc ở tâm × 100%", "Góc ở tâm × 360°", "100% : tổng số nhóm"], [0], "Một vòng tròn ứng với 100%.", "Tỉ lệ phần trăm = góc ở tâm chia 360° rồi nhân 100%."),
    ],
    "m-ratio": [
      C("5 quyển vở giá 40 000 đồng. Cùng đơn giá, 8 quyển giá", ["64 000 đồng", "45 000 đồng", "60 000 đồng", "80 000 đồng"], 0, "Tìm đơn giá một quyển rồi nhân 8.", "Đơn giá 8 000 đồng; 8×8 000 = 64 000 đồng."),
      C("Chia 90 thành ba phần tỉ lệ 2:3:4. Phần lớn nhất là", ["40", "30", "20", "15"], 0, "Tổng số phần là 9; tính giá trị một phần trước.", "90 : 9 = 10; phần lớn nhất gồm 4 phần nên bằng 40."),
      T("Nếu x và y tỉ lệ nghịch, x tăng gấp đôi thì y giảm còn một nửa.", true, "Tích xy không đổi.", "Với xy=a, khi x nhân 2 thì y phải chia 2."),
      T("Nếu y tỉ lệ nghịch với x thì tỉ số y/x không đổi.", false, "Tỉ số không đổi là đặc điểm của tỉ lệ thuận.", "Tỉ lệ nghịch có tích xy không đổi."),
      N("Cho y = −3x. Khi x = 4 thì y bằng bao nhiêu?", "-12", "Thay x=4 vào biểu thức.", "y = −3×4 = −12."),
      M("Chọn các ví dụ thể hiện tỉ lệ thuận.", ["Tổng tiền và số món khi đơn giá cố định", "Quãng đường và thời gian khi tốc độ không đổi", "Số máy và thời gian làm cùng một việc cố định", "Số lít xăng và quãng đường khi mức tiêu thụ cố định"], [0, 1, 3], "Kiểm tra đại lượng nào tăng cùng hệ số với số món/thời gian/quãng đường.", "Tổng tiền, quãng đường, lượng xăng tỉ lệ thuận; tăng số máy làm thời gian giảm.")
    ],
    "m-algebra": [
      C("Thu gọn 3(2x−1)−(4x−5).", ["2x+2", "10x−8", "2x−8", "10x+2"], 0, "Phân phối 3 rồi đổi dấu mọi hạng tử trong ngoặc có dấu trừ.", "6x−3−4x+5 = 2x+2."),
      C("Khai triển (x+3)(x+2) được", ["x²+5x+6", "x²+6", "2x+5", "x²+5x+5"], 0, "Nhân từng hạng tử của ngoặc thứ nhất với ngoặc thứ hai.", "x²+2x+3x+6=x²+5x+6."),
      T("3x² và −5x² là hai hạng tử đồng dạng.", true, "Phần biến và số mũ giống nhau.", "Cùng phần biến x² nên cộng/trừ được hệ số."),
      T("Đa thức 2x³−7x+1 có bậc bằng 7.", false, "Bậc là số mũ lớn nhất của biến có hệ số khác 0.", "Đa thức có bậc 3."),
      N("Tính x²−2x+1 tại x=3.", "4", "Thay x=3 rồi tính lũy thừa.", "9−6+1=4."),
      M("Chọn các đa thức một biến x.", ["5x³−2x+1", "4−x²", "x⁻¹+1", "2xy+3"], [0, 1], "Số mũ của biến phải là số nguyên không âm và chỉ có một biến.", "Hai biểu thức đầu là đa thức một biến x; x⁻¹ có số mũ âm, 2xy có hai biến.")
    ],
    "m-probability": [
      C("Hộp có 3 bi đỏ và 2 bi xanh. Lấy ngẫu nhiên một viên. Xác suất lấy bi đỏ là", ["3/5", "2/5", "1/5", "3/2"], 0, "Số kết quả thuận lợi chia tổng số viên.", "Có 3 viên đỏ trong 5 viên nên P=3/5."),
      M("Chọn các biến cố ngẫu nhiên khi gieo một xúc xắc sáu mặt.", ["Ra số chẵn", "Ra số lớn hơn 4", "Ra 1 hoặc 6", "Ra số 8"], [0, 1, 2], "Các kết quả ấy có thể xảy ra nhưng không phải lượt gieo nào cũng cho kết quả đó.", "Ra số chẵn, số lớn hơn 4 hoặc 1/6 đều là các biến cố ngẫu nhiên; ra 8 là biến cố không thể."),
      T("Nếu các kết quả đồng khả năng, xác suất bằng số kết quả thuận lợi chia tổng số kết quả có thể.", true, "Đây là cách tính xác suất lý thuyết cơ bản.", "Tỉ số giữa số kết quả thuận lợi và toàn bộ kết quả là xác suất."),
      T("Sau 6 lần tung đồng xu, chắc chắn có đúng 3 lần ngửa.", false, "Mỗi lượt tung là ngẫu nhiên; không bảo đảm cân bằng ở mẫu nhỏ.", "Có thể có số lần ngửa khác 3."),
      N("Trong 100 lần thử, một biến cố xảy ra 40 lần. Xác suất thực nghiệm theo phần trăm là bao nhiêu?", "40", "Tính 40/100 × 100%.", "Tỉ lệ thực nghiệm là 40%."),
      M("Chọn các biến cố chắc chắn khi gieo một xúc xắc sáu mặt.", ["Ra số chẵn", "Ra số lớn hơn 4", "Ra 1 hoặc 6", "Ra số từ 1 đến 6"], [3], "Chỉ một mô tả luôn đúng với mọi kết quả của xúc xắc.", "Xúc xắc luôn cho số từ 1 đến 6; các kết quả còn lại chỉ có thể xảy ra ở một số lượt."),
    ],
    "m-triangle": [
      C("Một tam giác có các cạnh 6 cm, 8 cm và 11 cm. Góc lớn nhất đối diện cạnh", ["11 cm", "8 cm", "6 cm", "không xác định"], 0, "Cạnh lớn nhất đối diện góc lớn nhất.", "Cạnh 11 cm dài nhất nên góc đối diện nó lớn nhất."),
      C("Trọng tâm G nằm trên trung tuyến AM. Tỉ số AG:GM bằng", ["2:1", "1:2", "1:1", "3:1"], 0, "Trọng tâm chia trung tuyến theo tỉ số tính từ đỉnh.", "AG = 2/3 AM và GM=1/3 AM, nên AG:GM=2:1."),
      T("Mọi điểm trên đường trung trực của đoạn thẳng cách đều hai đầu mút đoạn thẳng đó.", true, "Đây là tính chất của đường trung trực.", "Khoảng cách đến hai đầu mút bằng nhau."),
      T("Ba đoạn dài 4 cm, 5 cm, 10 cm có thể là ba cạnh của một tam giác.", false, "Kiểm tra tổng hai cạnh nhỏ nhất.", "4+5=9<10 nên không thể tạo thành tam giác."),
      N("Tam giác có hai góc 43° và 72°. Góc còn lại bằng bao nhiêu độ?", "65", "Tổng ba góc trong tam giác là 180°.", "180−43−72=65°."),
      M("Chọn các phát biểu đúng.", ["Đường trung tuyến nối đỉnh với trung điểm cạnh đối diện", "Ba đường trung tuyến đồng quy", "Đường vuông góc từ điểm đến đường thẳng là đường ngắn nhất", "Ba đường trung tuyến song song đôi một"], [0, 1, 2], "Nhớ định nghĩa trung tuyến và tính chất đường vuông góc.", "Ba phát biểu đầu đúng; ba trung tuyến đồng quy chứ không song song.")
    ],
    "m-solid": [
      C("Lăng trụ đứng có diện tích đáy 18 cm² và chiều cao 7 cm. Thể tích bằng", ["126 cm³", "25 cm³", "126 cm²", "18 cm³"], 0, "Thể tích bằng diện tích đáy nhân chiều cao.", "V = 18 × 7 = 126 cm³."),
      C("Hình lập phương cạnh 5 cm có diện tích toàn phần", ["150 cm²", "125 cm²", "100 cm²", "25 cm²"], 0, "Có sáu mặt vuông, mỗi mặt có diện tích cạnh nhân cạnh.", "S = 6 × 5² = 150 cm²."),
      T("Các mặt bên của lăng trụ đứng là hình chữ nhật.", true, "Cạnh bên vuông góc với hai đáy.", "Lăng trụ đứng có các mặt bên là hình chữ nhật."),
      T("Hình hộp chữ nhật kích thước 2 cm × 3 cm × 4 cm có thể tích 24 cm³.", true, "Nhân ba kích thước của hình hộp.", "V = 2 × 3 × 4 = 24 cm³."),
      N("Hình hộp chữ nhật kích thước 2 cm × 3 cm × 6 cm có thể tích bao nhiêu cm³?", "36", "Nhân ba kích thước.", "2×3×6=36 cm³."),
      M("Chọn các đặc điểm đúng của lăng trụ đứng.", ["Hai mặt đáy song song và bằng nhau", "Cạnh bên vuông góc mặt đáy", "Mặt bên là hình chữ nhật", "Chỉ có một mặt đáy"], [0, 1, 2], "Phân biệt lăng trụ với hình chóp.", "Lăng trụ đứng có hai đáy bằng nhau, song song, các cạnh bên vuông góc đáy.")
    ],
    "s-methods": [
      C("Độ chia nhỏ nhất của ống đong là", ["khoảng thể tích giữa hai vạch liên tiếp", "tổng thể tích chất lỏng", "giới hạn lớn nhất của dụng cụ", "số lần lặp phép đo"], 0, "Quan sát khoảng cách giữa hai vạch chia liền nhau.", "Độ chia nhỏ nhất là thể tích ứng với khoảng cách giữa hai vạch liên tiếp."),
      C("Trong thí nghiệm so sánh cây ở hai mức ánh sáng, điều nào cần giữ giống nhau?", ["Loài cây và lượng nước", "Chỉ chiều cao cây cuối cùng", "Lượng ánh sáng", "Không cần giữ điều kiện nào"], 0, "Chỉ thay đổi yếu tố đang khảo sát.", "Giữ loại cây, nước, đất và thời gian như nhau để đánh giá tác động ánh sáng."),
      T("Lặp lại phép đo vài lần giúp kiểm tra độ tin cậy của kết quả.", true, "So sánh các số đo lặp lại.", "Các phép đo lặp giúp nhận ra sai số ngẫu nhiên."),
      T("Nếu kết quả không giống dự đoán, có thể bỏ số liệu đó.", false, "Kết luận khoa học dựa vào bằng chứng, không phải mong muốn.", "Cần ghi dữ liệu trung thực, kiểm tra quy trình rồi giải thích sự khác biệt."),
      N("Trong bốn lần đo, một đoạn dài lần lượt 12 cm, 14 cm, 13 cm và 15 cm. Giá trị trung bình là bao nhiêu cm?", "13.5", "Cộng bốn số đo rồi chia cho 4.", "(12 + 14 + 13 + 15) : 4 = 13,5 cm."),
      M("Chọn việc làm an toàn trong phòng thực hành.", ["Đeo kính bảo hộ khi có nguy cơ bắn tóe", "Đọc nhãn và làm theo hướng dẫn", "Tự nếm một hóa chất chưa rõ", "Báo giáo viên khi dụng cụ bị vỡ"], [0, 1, 3], "Ưu tiên bảo vệ mắt, làm theo hướng dẫn và báo sự cố.", "Không nếm hóa chất; các lựa chọn còn lại là hành vi an toàn.")
    ],
    "s-atoms": [
      C("Nguyên tố có số hiệu nguyên tử 17 có", ["17 proton", "17 neutron chắc chắn", "17 lớp electron", "17 phân tử"], 0, "Số hiệu nguyên tử chính là số proton.", "Z=17 nên có 17 proton."),
      C("Nguyên tử có 11 proton và 12 neutron có số khối", ["23", "12", "11", "1"], 0, "Số khối bằng proton cộng neutron.", "A=11+12=23."),
      T("Bảng tuần hoàn hiện đại sắp xếp nguyên tố theo chiều tăng dần của số hiệu nguyên tử.", true, "Số hiệu nguyên tử là số proton.", "Các ô nguyên tố được sắp theo Z tăng dần."),
      T("Hai nguyên tử cùng nguyên tố có thể có số neutron khác nhau.", true, "Đó là các đồng vị của nguyên tố ấy.", "Cùng số proton nhưng khác neutron vẫn là cùng nguyên tố."),
      C("Các nguyên tố nằm trong cùng một chu kì của bảng tuần hoàn có cùng", ["số lớp electron", "số proton", "số neutron", "số hiệu nguyên tử"], 0, "Quan sát vị trí theo hàng ngang trong bảng tuần hoàn.", "Các nguyên tố trong cùng một chu kì có cùng số lớp electron."),
      M("Chọn các cách biểu diễn cùng đại lượng xác định nguyên tố.", ["Số proton", "Số neutron", "Số hiệu nguyên tử Z", "Số khối A"], [0, 2], "Số proton cũng chính là số hiệu nguyên tử.", "Số proton trong hạt nhân, tức số hiệu nguyên tử Z, xác định nguyên tố.")
    ],
    "s-molecules": [
      C("Al hóa trị III kết hợp với O hóa trị II tạo công thức", ["Al₂O₃", "AlO", "Al₃O₂", "AlO₂"], 0, "Đổi chéo trị số rồi rút gọn nếu cần.", "Al₂O₃ thỏa 2×III = 3×II."),
      C("Bốn phân tử NH₃ có tổng cộng bao nhiêu nguyên tử?", ["16", "12", "8", "4"], 0, "Mỗi phân tử NH₃ có một N và ba H.", "Một phân tử NH₃ có 4 nguyên tử; 4 × 4 = 16 nguyên tử."),
      T("Trong công thức 3NH₃, số 3 là hệ số chỉ ba phân tử ammonia.", true, "Phân biệt hệ số đứng trước và chỉ số nhỏ.", "Hệ số 3 chỉ ba phân tử; chỉ số H₃ chỉ ba nguyên tử H trong mỗi phân tử."),
      T("O₂ là hợp chất vì có hai nguyên tử oxygen.", false, "Đơn chất vẫn có thể gồm nhiều nguyên tử cùng một nguyên tố.", "O₂ chỉ gồm một nguyên tố oxygen nên là đơn chất."),
      N("Ba phân tử NH₃ có tổng cộng bao nhiêu nguyên tử?", "12", "Mỗi NH₃ có 1 N và 3 H.", "Mỗi phân tử có 4 nguyên tử; 3×4=12."),
      M("Chọn phát biểu đúng về công thức hóa học.", ["Chỉ số nhỏ cho biết số nguyên tử của nguyên tố trong phân tử", "Hệ số đứng trước cho biết số phân tử", "Không ghi chỉ số nghĩa là có một nguyên tử", "Chỉ số có thể thay đổi tùy ý mà chất vẫn giữ nguyên thành phần"], [0, 1, 2], "Đọc vị trí của hệ số và chỉ số.", "Chỉ số 1 được lược bỏ; đổi chỉ số sẽ làm thay đổi thành phần chất.")
    ],
    "s-speed": [
      C("Đổi 72 km/h sang m/s.", ["20 m/s", "25,9 m/s", "72 m/s", "3,6 m/s"], 0, "Chia km/h cho 3,6.", "72/3,6=20 m/s."),
      C("Một vật đi 150 m trong 30 s. Tốc độ là", ["5 m/s", "30 m/s", "120 m/s", "4 m/s"], 0, "Dùng v=s/t.", "150/30=5 m/s."),
      T("Trên đồ thị quãng đường–thời gian, đoạn nằm ngang biểu thị vật đứng yên.", true, "Quãng đường không đổi khi thời gian tăng.", "s không đổi nên vật đang đứng yên."),
      T("Tốc độ trung bình bằng trung bình cộng tốc độ ở mọi thời điểm trong mọi trường hợp.", false, "Công thức sử dụng tổng quãng đường và tổng thời gian.", "v trung bình = tổng quãng đường / tổng thời gian."),
      N("Một bạn đi 2,4 km trong 0,5 giờ. Tốc độ trung bình là bao nhiêu km/h?", "4.8", "Chia quãng đường cho thời gian.", "2,4/0,5=4,8 km/h."),
      M("Chọn các nhận xét đúng về đồ thị quãng đường–thời gian.", ["Độ dốc lớn hơn biểu thị tốc độ lớn hơn", "Đoạn nằm ngang là đứng yên", "Đường thẳng đi lên đều có thể biểu thị chuyển động đều", "Trục tung luôn biểu diễn thời gian"], [0, 1, 2], "Kiểm tra ý nghĩa hai trục và độ tăng quãng đường.", "Trục tung thường là quãng đường, trục hoành là thời gian.")
    ],
    "s-sound": [
      C("Hai âm có tần số 500 Hz và 250 Hz. Âm cao hơn là", ["500 Hz", "250 Hz", "hai âm cao bằng nhau", "không xác định được"], 0, "Tần số lớn hơn cho âm cao hơn.", "500 Hz > 250 Hz nên âm 500 Hz cao hơn."),
      C("Muốn âm phát ra to hơn, yếu tố nào thường cần tăng?", ["Biên độ dao động", "Thời gian truyền âm", "Bước sóng ánh sáng", "Khối lượng tai nghe"], 0, "Độ to liên hệ với biên độ.", "Biên độ dao động lớn hơn thường tạo âm to hơn."),
      T("Tiếng vang là âm phản xạ nghe được tách biệt với âm trực tiếp.", true, "Âm phản xạ đến tai sau âm phát trực tiếp.", "Tiếng vang là âm phản xạ nghe tách biệt."),
      T("Âm có tần số 30 000 Hz thuộc vùng siêu âm.", true, "Siêu âm có tần số lớn hơn ngưỡng nghe của người.", "30 000 Hz lớn hơn 20 000 Hz nên là siêu âm."),
      N("Nguồn âm dao động 120 lần trong 3 giây. Tần số bằng bao nhiêu Hz?", "40", "Tần số bằng số dao động chia thời gian.", "120/3=40 Hz."),
      M("Chọn các môi trường âm có thể truyền qua.", ["Không khí", "Nước", "Thép", "Chân không"], [0, 1, 2], "Âm cần môi trường vật chất.", "Âm truyền qua chất khí, lỏng, rắn nhưng không truyền qua chân không.")
    ],
    "s-light": [
      C("Góc tới bằng 42°. Góc phản xạ bằng", ["42°", "48°", "84°", "138°"], 0, "Góc phản xạ bằng góc tới.", "r=i=42°."),
      C("Vật cách gương phẳng 1,5 m. Khoảng cách từ vật đến ảnh là", ["3 m", "1,5 m", "0,75 m", "6 m"], 0, "Ảnh cách gương bằng khoảng cách vật đến gương.", "Vật và ảnh ở hai phía, mỗi bên 1,5 m; tổng là 3 m."),
      T("Tia tới, tia phản xạ và pháp tuyến tại điểm tới cùng nằm trong một mặt phẳng.", true, "Đây là một nội dung của định luật phản xạ ánh sáng.", "Ba đường nằm trong mặt phẳng tới."),
      T("Trong môi trường trong suốt đồng tính, ánh sáng truyền theo đường cong.", false, "Đường truyền ánh sáng trong môi trường đó là gì?", "Ánh sáng truyền theo đường thẳng."),
      N("Góc tới là 38°. Góc phản xạ bằng bao nhiêu độ?", "38", "Hai góc đo với pháp tuyến bằng nhau.", "Góc phản xạ bằng 38°."),
      M("Chọn các tính chất đúng của ảnh qua gương phẳng.", ["Ảnh ảo", "Ảnh bằng vật", "Ảnh cách gương bằng khoảng cách vật đến gương", "Ảnh hứng được trên màn trong mọi trường hợp"], [0, 1, 2], "Phân biệt ảnh ảo và ảnh thật.", "Ảnh qua gương phẳng là ảnh ảo, bằng vật, đối xứng qua gương.")
    ],
    "s-magnet": [
      C("Đưa cực Bắc của nam châm A gần cực Nam của nam châm B. Hai cực sẽ", ["hút nhau", "đẩy nhau", "không có lực", "đổi thành cùng cực"], 0, "Hai cực khác tên có tính chất gì?", "Cực Bắc và Nam khác tên nên hút nhau."),
      C("Nơi các đường sức từ dày hơn thường có từ trường", ["mạnh hơn", "yếu hơn", "bằng không", "không đổi trong mọi trường hợp"], 0, "Mật độ đường sức biểu thị độ mạnh tương đối.", "Đường sức dày hơn cho thấy từ trường mạnh hơn."),
      T("Kim nam châm nhỏ có thể định hướng theo từ trường tại vị trí đặt nó.", true, "La bàn dựa trên tính chất này.", "Kim nam châm quay theo hướng của từ trường."),
      T("Đảo chiều dòng điện trong cuộn dây làm hai cực nam châm điện giữ nguyên vị trí.", false, "Chiều từ trường phụ thuộc chiều dòng điện.", "Đảo chiều dòng điện làm đảo chiều từ trường, hai cực đổi chỗ."),
      N("Số vòng dây tăng từ 50 lên 75. Số vòng tăng bao nhiêu phần trăm?", "50", "Tính phần tăng thêm chia số ban đầu rồi nhân 100%.", "(75−50)/50×100%=50%."),
      M("Chọn các mô tả đúng về đường sức từ ngoài một thanh nam châm.", ["Đường sức đi từ cực Bắc đến cực Nam", "Các đường sức không cắt nhau", "Nơi đường sức dày hơn thường có từ trường mạnh hơn", "Đường sức có thể giao nhau tại một điểm"], [0, 1, 2], "Đọc chiều mũi tên và mật độ đường sức từ.", "Ngoài thanh nam châm, đường sức hướng Bắc đến Nam, không cắt nhau; nơi dày hơn biểu thị từ trường mạnh hơn."),
    ],
    "s-photosynthesis": [
      C("Sản phẩm chính của quang hợp gồm", ["chất hữu cơ và oxygen", "carbon dioxide và nước", "nitrogen và muối ăn", "chỉ có nhiệt"], 0, "Cây sử dụng CO₂ và nước khi có ánh sáng.", "Quang hợp tạo chất hữu cơ và giải phóng oxygen."),
      C("Bào quan có diệp lục, nơi chủ yếu diễn ra quang hợp là", ["lục lạp", "ti thể", "nhân", "ribosome"], 0, "Hãy tìm bào quan màu xanh ở tế bào thực vật.", "Lục lạp chứa diệp lục hấp thụ ánh sáng."),
      T("Tế bào thực vật vẫn hô hấp khi trời tối.", true, "Hô hấp diễn ra liên tục trong tế bào sống.", "Thực vật hô hấp cả ngày lẫn đêm."),
      T("Quang hợp chỉ xảy ra vào ban đêm.", false, "Quang hợp cần năng lượng ánh sáng.", "Quang hợp diễn ra khi có điều kiện ánh sáng phù hợp."),
      N("Trong mô hình, 3 lá mỗi lá giải phóng 2 mg oxygen mỗi giờ. Tổng lượng oxygen mỗi giờ là bao nhiêu mg?", "6", "Nhân số lá với lượng mỗi lá.", "3×2=6 mg mỗi giờ."),
      M("Chọn các chất tham gia làm nguyên liệu cho quang hợp.", ["Carbon dioxide", "Nước", "Oxygen", "Glucose"], [0, 1], "Cây sử dụng khí từ không khí và nước khi có ánh sáng.", "Carbon dioxide và nước là nguyên liệu; quang hợp tạo chất hữu cơ và giải phóng oxygen."),
    ],
    "s-water": [
      C("Lông hút của rễ có vai trò chính là", ["hấp thụ nước và ion khoáng", "tạo oxygen", "vận chuyển chất hữu cơ xuống quả", "tạo ánh sáng"], 0, "Lông hút tăng diện tích tiếp xúc với đất.", "Rễ hấp thụ nước và muối khoáng từ đất."),
      C("Mạch rây vận chuyển chủ yếu", ["chất hữu cơ do lá tạo ra", "nước từ đất vào rễ", "ánh sáng đến lá", "âm thanh trong thân"], 0, "Phân biệt dòng nước trong mạch gỗ và dòng chất hữu cơ.", "Mạch rây vận chuyển chất hữu cơ đến các cơ quan sử dụng/dự trữ."),
      T("Thoát hơi nước qua lá góp phần tạo lực kéo dòng nước trong mạch gỗ.", true, "Nước mất qua khí khổng làm dòng nước tiếp tục đi lên.", "Thoát hơi nước góp phần kéo nước từ rễ lên lá."),
      T("Thức ăn được hấp thụ vào máu khi vẫn còn nguyên miếng lớn.", false, "Cần có quá trình biến đổi thức ăn trước hấp thụ.", "Tiêu hóa biến thức ăn thành chất đơn giản để hấp thụ."),
      N("Trong mô hình, lá thoát hơi nước 30 ml mỗi giờ. Sau 4 giờ, lượng nước thoát qua lá là bao nhiêu ml?", "120", "Nhân lượng nước mỗi giờ với số giờ.", "30 × 4 = 120 ml."),
      M("Chọn các hoạt động hỗ trợ sức khỏe và trao đổi chất.", ["Uống nước phù hợp", "Ăn đa dạng, đủ nhóm chất", "Bỏ bữa thường xuyên", "Giữ vệ sinh thực phẩm"], [0, 1, 3], "Chọn cách cung cấp nước, dinh dưỡng và giảm nguy cơ bệnh.", "Uống đủ nước, ăn đa dạng và giữ vệ sinh hỗ trợ sức khỏe.")
    ],
    "s-living": [
      C("Khi chạm vào lá cây trinh nữ, lá cụp lại. Tác nhân kích thích là gì?", ["Sự tiếp xúc", "Ánh sáng", "Nước", "Trọng lực"], 0, "Xác định tác động xảy ra ngay trước phản ứng của lá.", "Lá trinh nữ cụp lại để phản ứng với kích thích tiếp xúc."),
      C("Một cây con cao 15 cm và mỗi tuần tăng đều 2 cm. Sau 3 tuần cây cao bao nhiêu?", ["21 cm", "20 cm", "18 cm", "17 cm"], 0, "Tính phần tăng sau 3 tuần rồi cộng với chiều cao ban đầu.", "Cây tăng 2 × 3 = 6 cm; chiều cao mới là 15 + 6 = 21 cm."),
      T("Biến thái của bướm là một quá trình phát triển.", true, "Cơ thể thay đổi hình thái qua các giai đoạn sống.", "Vòng đời trứng–sâu–nhộng–bướm là quá trình phát triển."),
      T("Thủy tức nảy chồi là sinh sản hữu tính.", false, "Nảy chồi không cần sự kết hợp giao tử.", "Thủy tức nảy chồi là sinh sản vô tính."),
      N("Khối lượng cây tăng từ 120 g lên 180 g. Cây tăng bao nhiêu gam?", "60", "Lấy giá trị sau trừ giá trị đầu.", "180−120=60 g."),
      M("Chọn các ví dụ về cảm ứng.", ["Lá cây trinh nữ cụp khi chạm", "Người rụt tay khi chạm vật nóng", "Viên đá rơi xuống đất", "Chồi cây hướng về ánh sáng"], [0, 1, 3], "Cảm ứng là phản ứng của sinh vật trước kích thích.", "Ba ví dụ đầu/ cuối liên quan phản ứng sinh vật; viên đá không phải sinh vật.")
    ]
  };

  const exams = [
    { id: "daily-math", title: "Toán · Ôn hằng ngày", duration: "15 câu", description: "Đề mới mỗi lượt, rút đều các chương và dạng bài.", subjectIds: ["math"], unitIds: null, category: "Ôn hằng ngày" },
    { id: "math-numbers", title: "Toán · Số và phép tính", duration: "20 câu", description: "Số hữu tỉ, số thực, lũy thừa, căn và làm tròn.", subjectIds: ["math"], unitIds: ["m-rational", "m-real"], category: "Theo chủ đề" },
    { id: "math-geometry-1", title: "Toán · Góc và tam giác", duration: "20 câu", description: "Song song, chứng minh tam giác, góc và đường đặc biệt.", subjectIds: ["math"], unitIds: ["m-parallel", "m-congruent", "m-triangle"], category: "Theo chủ đề" },
    { id: "math-algebra", title: "Toán · Tỉ lệ và đại số", duration: "20 câu", description: "Tỉ lệ thức, đại lượng tỉ lệ, biểu thức và đa thức.", subjectIds: ["math"], unitIds: ["m-ratio", "m-algebra"], category: "Theo chủ đề" },
    { id: "math-data", title: "Toán · Dữ liệu và xác suất", duration: "15 câu", description: "Đọc biểu đồ, phân loại dữ liệu và xác suất.", subjectIds: ["math"], unitIds: ["m-data", "m-probability"], category: "Theo chủ đề" },
    { id: "math-sem1", title: "Toán · Ôn tập học kì I", duration: "25 câu", description: "Bao quát năm chương đầu của Toán 7.", subjectIds: ["math"], unitIds: ["m-rational", "m-real", "m-parallel", "m-congruent", "m-data"], category: "Ôn học kì" },
    { id: "math-sem2", title: "Toán · Ôn tập học kì II", duration: "25 câu", description: "Tỉ lệ, đại số, xác suất, tam giác và hình khối.", subjectIds: ["math"], unitIds: ["m-ratio", "m-algebra", "m-probability", "m-triangle", "m-solid"], category: "Ôn học kì" },
    { id: "math-full", title: "Toán · Tổng ôn cả năm", duration: "30 câu", description: "Đề tổng hợp từ mọi chương, có câu vận dụng thực tế.", subjectIds: ["math"], unitIds: null, category: "Tổng ôn" },
    { id: "daily-science", title: "KHTN · Ôn hằng ngày", duration: "15 câu", description: "Đề mới mỗi lượt, cân bằng Hóa học, Vật lí, Sinh học.", subjectIds: ["science"], unitIds: null, category: "Ôn hằng ngày" },
    { id: "science-chem", title: "KHTN · Hóa học", duration: "18 câu", description: "Phương pháp, nguyên tử, nguyên tố, phân tử và hóa trị.", subjectIds: ["science"], unitIds: ["s-methods", "s-atoms", "s-molecules"], category: "Theo chủ đề" },
    { id: "science-physics", title: "KHTN · Vật lí", duration: "24 câu", description: "Tốc độ, âm thanh, ánh sáng, nam châm và tình huống thực tế.", subjectIds: ["science"], unitIds: ["s-speed", "s-sound", "s-light", "s-magnet"], category: "Theo chủ đề" },
    { id: "science-biology", title: "KHTN · Sinh học", duration: "24 câu", description: "Quang hợp, hô hấp, nước, cảm ứng và sinh trưởng.", subjectIds: ["science"], unitIds: ["s-photosynthesis", "s-water", "s-living"], category: "Theo chủ đề" },
    { id: "science-sem", title: "KHTN · Ôn tập học kì", duration: "30 câu", description: "Đề liên kết kiến thức Hóa học, Vật lí, Sinh học.", subjectIds: ["science"], unitIds: null, category: "Ôn học kì" },
    { id: "mixed-20", title: "Liên môn · Luyện tổng hợp", duration: "20 câu", description: "Toán và KHTN cùng xuất hiện trong một lượt.", subjectIds: ["math", "science"], unitIds: null, category: "Liên môn" },
    { id: "mixed-challenge", title: "Liên môn · Thử thách nâng cao", duration: "30 câu", description: "Nhiều bài toán tình huống và câu vận dụng.", subjectIds: ["math", "science"], unitIds: null, category: "Liên môn" }
  ];

  for (const subject of window.GRADE7.subjects) {
    for (const unit of subject.units) {
      if (theory[unit.id]) unit.theory = theory[unit.id];
      unit.questions.push(...(questions[unit.id] || []));
    }
  }
  for (const exam of exams) exam.count = Number(exam.duration.match(/(\d+)\s*câu/i)?.[1] || 0);
  window.GRADE7.exams = exams;
})();
