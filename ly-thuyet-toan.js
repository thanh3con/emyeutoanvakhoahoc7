/* Lý thuyết củng cố Toán 7 (Kết nối tri thức), viết cho học sinh cần học lại từ nền.
   Nội dung tự biên soạn. Mỗi chủ đề có: before (cần nhớ trước), lessons (từng bài SGK), mistakes (sai → đúng). */
(() => {
  const E = (task, steps, answer) => ({ task, steps, answer });
  const Q = (question, answer) => ({ question, answer });
  const L = (no, title, plain, points, examples, check, figure = "") => ({ no, title, plain, points, examples, check, figure });
  const X = (wrong, right, why) => ({ wrong, right, why });
  const store = window.NEM_LY_THUYET = window.NEM_LY_THUYET || {};

  store["m-rational"] = {
    before: ["Quy đồng: nhân cả tử và mẫu với cùng một số để hai phân số có mẫu giống nhau. Ví dụ 1/2 = 3/6.", "Cộng hai số khác dấu: lấy số lớn trừ số bé (bỏ dấu ra), rồi đặt dấu của số có phần số lớn hơn. Ví dụ −9 + 10 = 1; −9 + 4 = −5.", "Nhân, chia: hai số cùng dấu cho kết quả dương, hai số khác dấu cho kết quả âm."],
    lessons: [
      L("Bài 1", "Tập hợp các số hữu tỉ", "Số hữu tỉ là số viết được thành phân số. Em cứ thử viết số đó thành “số nguyên trên số nguyên”: viết được thì nó là số hữu tỉ.",
        ["Số hữu tỉ có dạng a/b, với a, b là số nguyên và b ≠ 0. Tập hợp số hữu tỉ kí hiệu là ℚ.", "Số nguyên, số thập phân như 0,5 và hỗn số đều là số hữu tỉ: 7 = 7/1; 0,5 = 1/2.", "Trên trục số, số nằm bên phải lớn hơn. Số âm < 0 < số dương.", "Hai số đối nhau nằm ở hai phía của số 0 và cách 0 một khoảng bằng nhau: số đối của 3/4 là −3/4."],
        [E("Vì sao −0,25 là số hữu tỉ?", ["0,25 nghĩa là 25 phần trăm nên −0,25 = −25/100.", "Rút gọn, chia cả tử và mẫu cho 25, được −1/4.", "Tử −1 và mẫu 4 đều là số nguyên, mẫu khác 0."], "−0,25 = −1/4 nên là số hữu tỉ."),
         E("So sánh −3/4 và −2/3.", ["Quy đồng mẫu 12: −3/4 = −9/12 và −2/3 = −8/12.", "Hai mẫu đều là 12 (dương) nên chỉ cần so tử: −9 < −8."], "−3/4 < −2/3.")],
        Q("Số đối của −5/8 là số nào? Số −5/8 nằm bên trái hay bên phải số 0?", "Số đối là 5/8. Vì −5/8 là số âm nên nó nằm bên trái số 0."), "numberline"),
      L("Bài 2", "Cộng, trừ, nhân, chia số hữu tỉ", "Hãy nghĩ tới bánh pizza: muốn cộng các miếng bánh thì các miếng phải to bằng nhau, tức là phải cùng mẫu. Còn khi nhân thì không cần quy đồng.",
        ["Cộng, trừ: quy đồng về cùng mẫu, rồi cộng hoặc trừ tử, giữ nguyên mẫu.", "Trừ một số là cộng với số đối: 2 − (−3) = 2 + 3 = 5.", "Nhân: tử nhân tử, mẫu nhân mẫu.", "Chia cho một phân số: giữ số đầu, đổi chia thành nhân, lật ngược phân số thứ hai."],
        [E("Tính 1/2 − 2/3.", ["Mẫu chung của 2 và 3 là 6.", "Quy đồng: 1/2 = 3/6 và 2/3 = 4/6.", "Trừ tử, giữ mẫu: 3 − 4 = −1."], "1/2 − 2/3 = −1/6."),
         E("Tính (−3/5) : (9/10).", ["Lật ngược 9/10 thành 10/9 và đổi chia thành nhân: (−3/5) · (10/9).", "Nhân tử với tử, mẫu với mẫu: −30/45.", "Rút gọn, chia cả hai cho 15."], "Kết quả là −2/3."),
         E("Một chai có 3/4 lít sữa. An uống 1/8 lít. Còn lại bao nhiêu?", ["“Còn lại” nên dùng phép trừ: 3/4 − 1/8.", "Mẫu chung là 8: 3/4 = 6/8.", "6 − 1 = 5, giữ mẫu 8."], "Còn 5/8 lít sữa.")],
        Q("Tính −1/4 + 1/2.", "1/2 = 2/4, nên −1/4 + 2/4 = 1/4."), "fraction"),
      L("Bài 3", "Lũy thừa với số mũ tự nhiên", "Lũy thừa là cách viết gọn của phép nhân nhiều số giống nhau. Số mũ cho biết có mấy số đem nhân.",
        ["xⁿ là tích của n thừa số x. Ví dụ 2³ = 2 · 2 · 2 = 8 (không phải 2 · 3 = 6).", "Quy ước: x¹ = x và x⁰ = 1 (x ≠ 0).", "Cùng cơ số: nhân thì cộng số mũ, chia thì trừ số mũ.", "Lũy thừa của lũy thừa: nhân hai số mũ. (2³)² = 2⁶.", "Số âm mũ chẵn ra số dương; số âm mũ lẻ ra số âm."],
        [E("Tính (−1/2)³.", ["Số mũ 3 nên viết ra 3 thừa số: (−1/2) · (−1/2) · (−1/2).", "Phần số: 2 · 2 · 2 = 8 ở mẫu, tử là 1.", "Có 3 dấu trừ (số lẻ) nên kết quả âm."], "(−1/2)³ = −1/8."),
         E("Viết 3⁵ · 3² thành một lũy thừa.", ["Hai lũy thừa có cùng cơ số 3.", "Nhân thì cộng số mũ: 5 + 2 = 7.", "Kiểm tra: có 5 số 3 nhân thêm 2 số 3, tất cả là 7 số 3."], "3⁵ · 3² = 3⁷.")],
        Q("Tính 5⁶ : 5⁴.", "Chia thì trừ số mũ: 6 − 4 = 2. Vậy 5⁶ : 5⁴ = 5² = 25.")),
      L("Bài 4", "Thứ tự phép tính. Quy tắc chuyển vế", "Làm tính cũng có luật nhường đường như giao thông. Còn khi tìm x, dấu “=” giống chiếc cân: số nào bước qua dấu “=” thì phải đổi dấu.",
        ["Không có ngoặc: lũy thừa → nhân, chia → cộng, trừ. Cùng mức thì làm từ trái sang phải.", "Có ngoặc: làm trong ngoặc trước, theo thứ tự ( ) → [ ] → { }.", "Chuyển vế: + đổi thành −, − đổi thành +.", "Bỏ ngoặc có dấu trừ đứng trước: đổi dấu mọi số bên trong."],
        [E("Tính 10 − 2 · 3².", ["Lũy thừa trước: 3² = 9.", "Nhân tiếp: 2 · 9 = 18.", "Trừ sau cùng: 10 − 18 = −8."], "Kết quả là −8."),
         E("Tìm x, biết x + 1/3 = 5/6.", ["Chuyển +1/3 sang vế phải thành −1/3: x = 5/6 − 1/3.", "Quy đồng: 1/3 = 2/6.", "x = 5/6 − 2/6 = 3/6 = 1/2.", "Thử lại: 1/2 + 1/3 = 3/6 + 2/6 = 5/6, đúng."], "x = 1/2.")],
        Q("Tìm x, biết x − 4 = −9.", "Chuyển −4 sang vế phải thành +4: x = −9 + 4 = −5."))
    ],
    mistakes: [X("1/2 + 1/3 = 2/5", "1/2 + 1/3 = 5/6", "Phải quy đồng: 3/6 + 2/6. Không bao giờ cộng mẫu với mẫu."), X("−3² = 9", "−3² = −9, còn (−3)² = 9", "Không có ngoặc thì số mũ chỉ thuộc về số 3, dấu trừ đứng ngoài."), X("2³ + 2² = 2⁵", "2³ + 2² = 8 + 4 = 12", "Chỉ cộng số mũ khi NHÂN, không áp dụng khi cộng.")]
  };

  store["m-real"] = {
    before: ["Bình phương của một số là số đó nhân với chính nó: 7² = 7 · 7 = 49.", "Nên thuộc: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 là bình phương của 1 đến 10.", "Các hàng sau dấu phẩy theo thứ tự: phần mười, phần trăm, phần nghìn."],
    lessons: [
      L("Bài 5", "Số thập phân vô hạn tuần hoàn. Làm tròn", "Khi chia 1 cho 3, em được 0,333… và số 3 lặp mãi. Đó là số thập phân vô hạn tuần hoàn, phần lặp lại gọi là chu kì.",
        ["Số thập phân hữu hạn thì dừng lại: 3/4 = 0,75.", "Số thập phân vô hạn tuần hoàn thì lặp mãi: 1/3 = 0,(3). Số trong ngoặc là chu kì.", "Muốn biết phân số thuộc loại nào: rút gọn trước, rồi phân tích mẫu. Mẫu chỉ có thừa số 2 và 5 thì hữu hạn; có thừa số khác thì vô hạn tuần hoàn.", "Làm tròn: nhìn chữ số ngay bên phải hàng cần làm tròn. Từ 0 đến 4 thì giữ nguyên, từ 5 đến 9 thì cộng thêm 1.", "Làm tròn đến hàng nào thì độ chính xác bằng nửa đơn vị của hàng đó: hàng phần mười ứng với 0,05; hàng chục ứng với 5."],
        [E("Phân số 6/15 viết được thành số thập phân loại nào?", ["Rút gọn trước: chia cả tử và mẫu cho 3 được 2/5.", "Mẫu là 5, chỉ có thừa số 5.", "Vậy đây là số thập phân hữu hạn. Kiểm tra: 2 : 5 = 0,4."], "Hữu hạn: 6/15 = 0,4."),
         E("Làm tròn 12,3482 đến hàng phần trăm.", ["Hàng phần trăm là chữ số 4 (chữ số thứ hai sau dấu phẩy).", "Chữ số ngay bên phải là 8.", "Vì 8 ≥ 5 nên tăng 4 thành 5, bỏ các chữ số phía sau."], "12,3482 ≈ 12,35.")],
        Q("Viết 0,121212… gọn lại bằng cách dùng chu kì.", "Cụm 12 lặp lại nên viết là 0,(12).")),
      L("Bài 6", "Số vô tỉ. Căn bậc hai số học", "Căn bậc hai trả lời câu hỏi: “Số không âm nào nhân với chính nó thì ra số này?”. Hình vuông có diện tích 25 thì cạnh là √25 = 5.",
        ["Với a ≥ 0, √a là số KHÔNG ÂM có bình phương bằng a.", "√a không bao giờ âm. Số âm không có căn bậc hai số học.", "Số vô tỉ là số thập phân vô hạn KHÔNG tuần hoàn, không viết được thành phân số. Ví dụ √2 = 1,4142…; π = 3,1415…", "Có dấu căn chưa chắc là số vô tỉ: √9 = 3 là số hữu tỉ."],
        [E("Tính √0,36.", ["Nghĩ: số nào nhân với chính nó ra 0,36?", "6 · 6 = 36, nên thử 0,6 · 0,6 = 0,36."], "√0,36 = 0,6."),
         E("√20 nằm giữa hai số nguyên liên tiếp nào?", ["Tìm hai số chính phương ở hai bên 20: 16 và 25.", "16 < 20 < 25 nên √16 < √20 < √25.", "√16 = 4 và √25 = 5."], "√20 nằm giữa 4 và 5.")],
        Q("Trong các số √49, √5, 0,(6), số nào là số vô tỉ?", "Chỉ có √5. Vì √49 = 7 và 0,(6) = 2/3 đều là số hữu tỉ."), "square"),
      L("Bài 7", "Số thực. Giá trị tuyệt đối", "Gộp tất cả số hữu tỉ và số vô tỉ lại, ta được số thực. Giá trị tuyệt đối là khoảng cách từ số đó đến số 0, mà khoảng cách thì không âm.",
        ["Tập hợp số thực kí hiệu là ℝ. Các số thực lấp đầy trục số.", "|a| = a nếu a ≥ 0. |a| = −a (đổi dấu) nếu a < 0.", "Hai số đối nhau có cùng giá trị tuyệt đối: |5| = |−5| = 5.", "So sánh hai số thực: viết cả hai dưới dạng số thập phân rồi so."],
        [E("Tính |−7,5| + |2|.", ["−7,5 cách số 0 là 7,5 đơn vị nên |−7,5| = 7,5.", "2 là số dương nên |2| = 2.", "Cộng lại: 7,5 + 2 = 9,5."], "Kết quả là 9,5."),
         E("Tìm x, biết |x| = 3.", ["Tìm các số cách số 0 đúng 3 đơn vị.", "Bên phải số 0 là số 3, bên trái là số −3."], "x = 3 hoặc x = −3."),
         E("So sánh √10 và 3,2.", ["Cả hai đều dương nên so bình phương.", "Bình phương của √10 là 10; 3,2² = 10,24.", "10 < 10,24."], "√10 < 3,2.")],
        Q("Có số x nào thỏa mãn |x| = −2 không?", "Không có. Giá trị tuyệt đối là khoảng cách nên không thể âm."))
    ],
    mistakes: [X("√16 = 8", "√16 = 4", "Căn không phải là chia đôi. Thử lại: 4 · 4 = 16."), X("√25 = ±5", "√25 = 5", "Căn bậc hai số học chỉ lấy số không âm."), X("Làm tròn 2,449 đến phần mười được 2,5", "2,449 ≈ 2,4", "Chỉ nhìn đúng một chữ số ngay bên phải, là số 4. Không làm tròn dồn từ cuối lên.")]
  };

  store["m-parallel"] = {
    before: ["Góc vuông bằng 90°, góc bẹt bằng 180°.", "Hai tia đối nhau có chung gốc và tạo thành một đường thẳng.", "Kí hiệu a // b đọc là a song song với b; a ⊥ b đọc là a vuông góc với b."],
    lessons: [
      L("Bài 8", "Góc ở vị trí đặc biệt. Tia phân giác", "Mở một cái kéo ra: hai góc đối diện nhau ở chỗ đinh ốc luôn bằng nhau, đó là hai góc đối đỉnh. Hai góc nằm cạnh nhau ghép thành đường thẳng là hai góc kề bù.",
        ["Hai góc kề bù có một cạnh chung, hai cạnh còn lại là hai tia đối nhau. Tổng của chúng bằng 180°.", "Hai góc đối đỉnh: mỗi cạnh của góc này là tia đối của một cạnh góc kia. Chúng bằng nhau.", "Tia phân giác nằm trong góc và chia góc thành hai góc bằng nhau, giống như gấp đôi góc lại."],
        [E("Hai đường thẳng cắt nhau tạo góc O₁ = 50°. Góc O₂ kề bù với O₁, góc O₃ đối đỉnh với O₁. Tính O₂ và O₃.", ["O₂ kề bù với O₁ nên O₂ = 180° − 50° = 130°.", "O₃ đối đỉnh với O₁ nên O₃ = O₁ = 50°."], "O₂ = 130°, O₃ = 50°."),
         E("Góc xOy bằng 80°, Oz là tia phân giác. Tính góc xOz.", ["Tia phân giác chia góc thành hai phần bằng nhau.", "80° : 2 = 40°."], "Góc xOz = 40°.")],
        Q("Góc xOz bằng 35° và Oz là tia phân giác của góc xOy. Góc xOy bằng bao nhiêu?", "Góc xOy gồm hai góc 35° ghép lại: 35° · 2 = 70°."), "angles"),
      L("Bài 9", "Hai đường thẳng song song và dấu hiệu nhận biết", "Hai đường ray tàu hỏa không bao giờ gặp nhau: chúng song song. Ta không thể kéo dài mãi để kiểm tra, nên dùng góc để nhận biết.",
        ["Cho một đường thẳng c cắt hai đường thẳng a và b, tại hai giao điểm có 8 góc.", "Hai góc so le trong: nằm GIỮA a và b, ở HAI phía khác nhau của c (nhìn thấy hình chữ Z).", "Hai góc đồng vị: ở CÙNG một vị trí tại hai giao điểm (nhìn thấy hình chữ F).", "Dấu hiệu: một cặp so le trong bằng nhau, hoặc một cặp đồng vị bằng nhau, thì a // b.", "Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song."],
        [E("Đường thẳng c cắt a tạo góc 65° và cắt b tạo góc 65°. Hai góc này ở vị trí đồng vị. Hỏi a và b có song song không?", ["Tìm vị trí hai góc: đồng vị.", "So sánh số đo: 65° = 65°, bằng nhau.", "Có một cặp góc đồng vị bằng nhau, đúng dấu hiệu."], "a // b."),
         E("Biết a ⊥ c và b ⊥ c (a khác b). Vì sao a // b?", ["a tạo với c góc 90°, b cũng tạo với c góc 90°.", "Hai góc 90° ở vị trí đồng vị và bằng nhau."], "a // b vì cùng vuông góc với c.")],
        Q("Một cặp góc so le trong là 70° và 75°. Hai đường thẳng có song song không?", "Không, vì hai góc so le trong không bằng nhau."), "parallel"),
      L("Bài 10", "Tiên đề Euclid. Tính chất hai đường thẳng song song", "Bài 9 đi từ góc đến song song. Bài này đi chiều ngược lại: biết song song rồi thì suy ra góc.",
        ["Tiên đề Euclid: qua một điểm nằm ngoài đường thẳng a, chỉ có MỘT đường thẳng song song với a.", "Nếu a // b thì hai góc so le trong bằng nhau và hai góc đồng vị bằng nhau.", "Từ đó: hai góc trong cùng phía có tổng bằng 180°.", "Nếu a // b và c ⊥ a thì c ⊥ b."],
        [E("Cho a // b, đường thẳng c cắt a tạo góc A = 110°. Góc B so le trong với A, góc C kề bù với B. Tính B và C.", ["Vì a // b nên hai góc so le trong bằng nhau: B = A = 110°.", "C kề bù với B nên C = 180° − 110° = 70°."], "B = 110°, C = 70°.")],
        Q("Qua điểm M ngoài đường thẳng a, bạn Bình nói vẽ được hai đường thẳng khác nhau cùng song song với a. Đúng hay sai?", "Sai. Theo tiên đề Euclid chỉ vẽ được một đường thẳng như vậy."), "parallel"),
      L("Bài 11", "Định lí và chứng minh định lí", "Định lí là một câu khẳng định đúng, thường viết dạng “Nếu … thì …”. Chứng minh là giải thích từng bước vì sao câu đó đúng, mỗi bước đều có lí do.",
        ["Phần sau chữ “Nếu” là giả thiết (GT): điều đã cho.", "Phần sau chữ “thì” là kết luận (KL): điều phải chứng tỏ.", "Mỗi dòng chứng minh nên có dạng: điều em viết ra, kèm lí do trong ngoặc."],
        [E("Viết GT, KL của định lí: “Nếu hai góc đối đỉnh thì hai góc đó bằng nhau”.", ["Sau “Nếu”: hai góc đối đỉnh. Đây là giả thiết.", "Sau “thì”: hai góc bằng nhau. Đây là kết luận."], "GT: hai góc đối đỉnh. KL: hai góc bằng nhau."),
         E("Chứng minh hai góc đối đỉnh O₁ và O₃ bằng nhau.", ["O₁ + O₂ = 180° (hai góc kề bù).", "O₃ + O₂ = 180° (hai góc kề bù).", "Hai tổng bằng nhau, cùng có O₂, nên bỏ O₂ đi thì O₁ = O₃."], "O₁ = O₃, điều phải chứng minh.")],
        Q("Tìm giả thiết của câu: “Nếu hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì chúng song song”.", "Giả thiết: hai đường thẳng (phân biệt) cùng vuông góc với đường thẳng thứ ba."))
    ],
    mistakes: [X("Hai góc so le trong thì luôn bằng nhau", "Chỉ bằng nhau khi hai đường thẳng song song", "“So le trong” chỉ là tên vị trí, không nói gì về số đo."), X("Hai góc có tổng 180° là hai góc kề bù", "Hai góc đó bù nhau; muốn kề bù còn phải kề nhau", "Hai góc ở hai hình khác nhau cũng có thể có tổng 180°."), X("Hai góc bằng nhau thì đối đỉnh", "Đối đỉnh thì bằng nhau, chiều ngược lại chưa chắc", "Hai góc ở đáy tam giác cân bằng nhau nhưng không đối đỉnh.")]
  };

  store["m-congruent"] = {
    before: ["Tam giác có 3 cạnh, 3 góc, 3 đỉnh.", "Góc xen giữa hai cạnh AB và AC là góc A (chữ chung của hai cạnh).", "Hai góc kề cạnh BC là góc B và góc C (hai đầu của cạnh)."],
    lessons: [
      L("Bài 12", "Tổng các góc trong một tam giác", "Cắt một tam giác bằng giấy, xé rời ba góc rồi ghép cạnh nhau: ba góc luôn xếp thành một đường thẳng, tức là 180°.",
        ["Tổng ba góc của mọi tam giác bằng 180°.", "Tam giác vuông: hai góc nhọn có tổng bằng 90°.", "Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó."],
        [E("Tam giác ABC có A = 60°, B = 70°. Tính góc C.", ["Cộng hai góc đã biết: 60° + 70° = 130°.", "Lấy 180° trừ đi: 180° − 130° = 50°."], "C = 50°."),
         E("Tam giác vuông có một góc nhọn 35°. Tính góc nhọn còn lại.", ["Hai góc nhọn có tổng 90°.", "90° − 35° = 55°."], "Góc còn lại bằng 55°.")],
        Q("Tam giác có hai góc 50° và 60°. Góc ngoài tại đỉnh thứ ba bằng bao nhiêu?", "Góc ngoài bằng tổng hai góc trong không kề: 50° + 60° = 110°.")),
      L("Bài 13", "Hai tam giác bằng nhau. Trường hợp cạnh – cạnh – cạnh", "Hai tam giác bằng nhau khi đặt chồng lên nhau thì khít hoàn toàn. Nếu ba cạnh của chúng bằng nhau từng đôi thì chắc chắn chồng khít.",
        ["Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.", "Viết tên phải đúng thứ tự: △ABC = △DEF nghĩa là A ứng với D, B ứng với E, C ứng với F.", "Trường hợp c.c.c: ba cạnh của tam giác này bằng ba cạnh của tam giác kia."],
        [E("Cho △ABC = △MNP, AB = 5 cm, góc C = 40°. Tìm cạnh và góc tương ứng của △MNP.", ["Xếp hai tên thẳng hàng: A–M, B–N, C–P.", "Cạnh AB ứng với cạnh MN nên MN = 5 cm.", "Góc C ứng với góc P nên P = 40°."], "MN = 5 cm, P = 40°."),
         E("Tứ giác ABCD có AB = CD, AD = BC. Chứng minh △ABD = △CDB.", ["Xét △ABD và △CDB có: AB = CD (giả thiết).", "AD = CB (giả thiết).", "BD là cạnh chung, tự nó bằng chính nó."], "△ABD = △CDB (c.c.c).")],
        Q("Cho △ABC = △DEF. Cạnh nào bằng cạnh BC?", "B ứng với E, C ứng với F nên BC = EF."), "triangles"),
      L("Bài 14", "Trường hợp cạnh – góc – cạnh và góc – cạnh – góc", "Không cần biết hết 6 yếu tố. Chỉ cần 3 yếu tố đặt đúng chỗ là đủ, nhưng chữ ở giữa phải thật sự nằm “ở giữa”.",
        ["c.g.c: hai cạnh và góc XEN GIỮA hai cạnh đó bằng nhau.", "g.c.g: một cạnh và hai góc KỀ cạnh đó bằng nhau.", "Mẹo tìm yếu tố thứ ba: cạnh chung, góc chung, hai góc đối đỉnh, hai góc so le trong khi có song song."],
        [E("Hai đoạn thẳng AB và CD cắt nhau tại trung điểm O của mỗi đoạn. Chứng minh △OAC = △OBD.", ["OA = OB (O là trung điểm của AB).", "Góc AOC = góc BOD (hai góc đối đỉnh). Góc này nằm giữa hai cạnh đang xét.", "OC = OD (O là trung điểm của CD)."], "△OAC = △OBD (c.g.c), suy ra AC = BD."),
         E("△ABC và △DEF có B = E = 50°, BC = EF, C = F = 60°. Chúng bằng nhau theo trường hợp nào?", ["Cạnh đã biết là BC và EF.", "Góc B, C ở hai đầu cạnh BC; góc E, F ở hai đầu cạnh EF.", "Đúng là một cạnh và hai góc kề cạnh đó."], "△ABC = △DEF (g.c.g).")],
        Q("△ABC và △DEF có AB = DE, AC = DF, góc B = góc E. Đã đủ kết luận theo c.g.c chưa?", "Chưa. Góc xen giữa AB và AC phải là góc A, không phải góc B.")),
      L("Bài 15", "Các trường hợp bằng nhau của tam giác vuông", "Tam giác vuông đã có sẵn một cặp góc 90° bằng nhau, nên chỉ cần thêm hai yếu tố nữa, trong đó có ít nhất một cạnh.",
        ["Cạnh huyền là cạnh đối diện góc vuông và là cạnh dài nhất.", "Hai cạnh góc vuông bằng nhau.", "Một cạnh góc vuông và góc nhọn kề cạnh đó bằng nhau.", "Cạnh huyền và một góc nhọn bằng nhau.", "Cạnh huyền và một cạnh góc vuông bằng nhau."],
        [E("Điểm M nằm trên tia phân giác của góc xOy. Kẻ MA ⊥ Ox, MB ⊥ Oy. Chứng minh MA = MB.", ["Xét △OAM vuông tại A và △OBM vuông tại B.", "OM là cạnh huyền chung.", "Góc AOM = góc BOM (OM là tia phân giác)."], "Hai tam giác bằng nhau (cạnh huyền – góc nhọn), nên MA = MB.")],
        Q("Tam giác ABC vuông tại A. Cạnh nào là cạnh huyền?", "Cạnh BC, vì BC đối diện với góc vuông A.")),
      L("Bài 16", "Tam giác cân. Đường trung trực", "Gấp đôi một mảnh giấy rồi cắt chéo, mở ra em được một tam giác cân: hai bên giống hệt nhau, nếp gấp chính là đường trung trực của đáy.",
        ["Tam giác cân tại A: AB = AC, và hai góc ở đáy B = C.", "Ngược lại, tam giác có hai góc bằng nhau là tam giác cân.", "Tam giác đều: ba cạnh bằng nhau, mỗi góc bằng 60°.", "Đường trung trực của đoạn thẳng: vuông góc với đoạn thẳng tại trung điểm của nó.", "Điểm nằm trên đường trung trực thì cách đều hai đầu đoạn thẳng, và ngược lại."],
        [E("Tam giác ABC cân tại A, góc B = 65°. Tính góc A.", ["Hai góc ở đáy bằng nhau: C = B = 65°.", "Tổng hai góc đáy: 65° + 65° = 130°.", "A = 180° − 130° = 50°."], "A = 50°."),
         E("M nằm trên đường trung trực của AB, MA = 4 cm. Tính MB.", ["Điểm trên đường trung trực cách đều hai đầu A và B.", "Nên MB = MA."], "MB = 4 cm.")],
        Q("Tam giác cân có một góc 60° là tam giác gì?", "Là tam giác đều, vì khi đó cả ba góc đều bằng 60°."), "isosceles")
    ],
    mistakes: [X("Ba góc bằng nhau nên hai tam giác bằng nhau", "Cần có ít nhất một cặp cạnh bằng nhau", "Tam giác đều cạnh 1 cm và cạnh 5 cm có góc giống nhau nhưng to nhỏ khác nhau."), X("△ABC = △DEF nên AB = EF", "AB = DE", "Đọc đúng thứ tự: A–D, B–E."), X("Dùng c.g.c với góc không nằm giữa", "Kiểm tra góc phải là chữ chung của hai cạnh", "Hai cạnh AB, AC có chữ chung A nên góc xen giữa là góc A.")]
  };

  store["m-data"] = {
    before: ["Phần trăm nghĩa là “trên một trăm”: 30% = 30/100 = 0,3.", "Tìm 30% của 50: lấy 50 · 0,3 = 15.", "Cả hình tròn là 360°, tương ứng 100%."],
    lessons: [
      L("Bài 17", "Thu thập và phân loại dữ liệu", "Dữ liệu là những thông tin em ghi lại được: số, chữ, hình ảnh… Muốn kết luận về cả trường thì phải hỏi đủ kiểu bạn, không chỉ hỏi nhóm bạn thân.",
        ["Dữ liệu là số (số liệu): chiều cao, số anh chị em, nhiệt độ.", "Dữ liệu không là số: màu yêu thích, tên nước, xếp loại.", "Dữ liệu không là số lại có loại sắp thứ tự được (Tốt, Khá, Đạt) và loại không sắp thứ tự được (đỏ, xanh, vàng).", "Dữ liệu phải có tính đại diện thì kết luận mới đáng tin."],
        [E("Phân loại: (a) cân nặng các bạn trong tổ; (b) môn thể thao yêu thích; (c) mức hài lòng: rất hài lòng, hài lòng, không hài lòng.", ["(a) Cân nặng ghi bằng số nên là số liệu.", "(b) Tên môn thể thao không phải số, cũng không có môn nào đứng trước.", "(c) Không phải số nhưng xếp được từ cao xuống thấp."], "(a) số liệu; (b) không là số, không sắp thứ tự được; (c) không là số, sắp thứ tự được.")],
        Q("Muốn biết học sinh toàn trường thích món gì, bạn Lan chỉ hỏi lớp mình. Dữ liệu có tính đại diện không?", "Không, vì các khối lớp khác chưa được hỏi. Nên chọn ngẫu nhiên học sinh ở nhiều lớp.")),
      L("Bài 18", "Biểu đồ hình quạt tròn", "Hình tròn như một chiếc bánh. Mỗi miếng bánh là một nhóm, miếng càng to thì nhóm đó chiếm càng nhiều phần trăm.",
        ["Cả hình tròn là 100%.", "Nửa hình tròn là 50%, một phần tư là 25%.", "Muốn biết số lượng: lấy tổng nhân với số phần trăm.", "Góc của miếng bánh = số phần trăm · 360°. Vì vậy 1% ứng với 3,6°."],
        [E("Lớp có 40 bạn, 35% đi xe đạp. Có bao nhiêu bạn đi xe đạp?", ["Đổi 35% = 0,35.", "Lấy tổng nhân phần trăm: 40 · 0,35 = 14."], "14 bạn đi xe đạp."),
         E("Biểu đồ có ba phần: 45%, 30% và phần còn lại. Tính phần còn lại.", ["Tổng cả hình tròn là 100%.", "45% + 30% = 75%.", "100% − 75% = 25%."], "Phần còn lại là 25%.")],
        Q("Miếng 20% có góc ở tâm bằng bao nhiêu độ?", "0,2 · 360° = 72°."), "pie"),
      L("Bài 19", "Biểu đồ đoạn thẳng", "Biểu đồ đoạn thẳng cho thấy một đại lượng thay đổi theo thời gian. Đường đi lên là tăng, đi xuống là giảm, nằm ngang là không đổi.",
        ["Trục ngang thường ghi thời gian, trục đứng ghi giá trị.", "Đọc một điểm: dóng thẳng xuống trục ngang để biết thời gian, dóng sang trục đứng để biết giá trị.", "Trước khi đọc, xem tên biểu đồ, đơn vị và mỗi vạch ứng với bao nhiêu."],
        [E("Nhiệt độ lúc 6 giờ là 20°C, 9 giờ là 24°C, 12 giờ là 30°C, 15 giờ là 28°C. Nhiệt độ tăng nhiều nhất trong khoảng nào?", ["Từ 6 đến 9 giờ: 24 − 20 = 4.", "Từ 9 đến 12 giờ: 30 − 24 = 6.", "Từ 12 đến 15 giờ: giảm, vì 28 < 30."], "Tăng nhiều nhất từ 9 đến 12 giờ, tăng 6°C.")],
        Q("Đoạn thẳng nối hai điểm nằm ngang cho biết điều gì?", "Giá trị ở hai thời điểm đó bằng nhau, không tăng cũng không giảm."), "linechart")
    ],
    mistakes: [X("Miếng 25% có góc 25°", "Miếng 25% có góc 90°", "Cả hình tròn là 360° nên 25% là 0,25 · 360°."), X("Từ 20 tăng lên 30 là tăng 30", "Tăng thêm 10 đơn vị", "Tăng thêm = giá trị sau − giá trị đầu."), X("Dữ liệu ghi bằng số thứ tự lớp (7A1, 7A2) là số liệu", "Đó là tên gọi, không phải số liệu", "Số liệu phải đo hoặc đếm được, cộng trừ có ý nghĩa.")]
  };

  store["m-ratio"] = {
    before: ["Tỉ số của a và b là a : b, cũng viết a/b.", "Tìm thừa số chưa biết: lấy tích chia cho thừa số đã biết. Nếu 3 · x = 12 thì x = 12 : 3 = 4.", "Phải đổi về cùng đơn vị trước khi lập tỉ số."],
    lessons: [
      L("Bài 20", "Tỉ lệ thức", "Pha 1 cốc nước cam cần 2 thìa đường, pha 3 cốc cần 6 thìa thì vị vẫn như nhau, vì 1/2 = 3/6. Hai tỉ số bằng nhau như vậy gọi là tỉ lệ thức.",
        ["Tỉ lệ thức là đẳng thức của hai tỉ số: a/b = c/d.", "Tính chất quan trọng nhất là nhân chéo: ad = bc.", "Ngược lại, từ ad = bc (các số khác 0) ta lập được tỉ lệ thức."],
        [E("Tìm x, biết x/6 = 5/3.", ["Nhân chéo: 3 · x = 6 · 5.", "3 · x = 30.", "x = 30 : 3 = 10.", "Thử lại: 10/6 = 5/3, đúng."], "x = 10."),
         E("Hai tỉ số 4/6 và 10/15 có lập thành tỉ lệ thức không?", ["Nhân chéo: 4 · 15 = 60.", "6 · 10 = 60.", "Hai tích bằng nhau."], "Có: 4/6 = 10/15.")],
        Q("Tìm x, biết 2/x = 4/10.", "Nhân chéo: 4 · x = 2 · 10 = 20, nên x = 5.")),
      L("Bài 21", "Tính chất của dãy tỉ số bằng nhau", "Chia kẹo theo tỉ lệ 2 : 3 nghĩa là bạn thứ nhất lấy 2 phần, bạn thứ hai lấy 3 phần, các phần to bằng nhau. Tìm giá trị một phần là xong bài.",
        ["Nếu x/a = y/b thì mỗi tỉ số đó cũng bằng (x + y)/(a + b).", "Đề cho hiệu thì dùng trừ: (x − y)/(a − b).", "Giá trị chung của dãy tỉ số chính là giá trị “một phần”.", "“x, y tỉ lệ với 2; 3” viết là x/2 = y/3."],
        [E("Hai bạn góp 50 nghìn đồng theo tỉ lệ 2 : 3. Mỗi bạn góp bao nhiêu?", ["Gọi số tiền là x, y (nghìn đồng): x/2 = y/3 và x + y = 50.", "Số phần: 2 + 3 = 5. Một phần: 50 : 5 = 10.", "x = 2 · 10 = 20; y = 3 · 10 = 30.", "Thử lại: 20 + 30 = 50, đúng."], "Hai bạn góp 20 nghìn đồng và 30 nghìn đồng."),
         E("Tìm x, y biết x/7 = y/4 và x − y = 12.", ["Đề cho hiệu nên lấy hiệu số phần: 7 − 4 = 3.", "Một phần: 12 : 3 = 4.", "x = 7 · 4 = 28; y = 4 · 4 = 16."], "x = 28, y = 16.")],
        Q("Chia 60 quyển vở theo tỉ lệ 1 : 2 : 3. Mỗi phần có bao nhiêu quyển?", "Tổng số phần là 6, một phần là 60 : 6 = 10. Ba phần là 10, 20 và 30 quyển."), "parts"),
      L("Bài 22", "Đại lượng tỉ lệ thuận", "Mua càng nhiều vở thì tiền càng nhiều. Mua gấp 3 số vở thì trả gấp 3 số tiền: đó là tỉ lệ thuận.",
        ["y tỉ lệ thuận với x khi y = k · x, k là hằng số khác 0, gọi là hệ số tỉ lệ.", "THƯƠNG y : x không đổi và bằng k.", "x tăng bao nhiêu lần thì y tăng bấy nhiêu lần."],
        [E("5 quyển vở giá 40 nghìn đồng. 8 quyển như thế giá bao nhiêu?", ["Số vở và số tiền tỉ lệ thuận.", "Giá một quyển: 40 : 5 = 8 (nghìn đồng).", "8 quyển: 8 · 8 = 64 (nghìn đồng)."], "64 nghìn đồng."),
         E("y tỉ lệ thuận với x, khi x = 4 thì y = 12. Tìm y khi x = 7.", ["Hệ số k = y : x = 12 : 4 = 3, vậy y = 3x.", "Thay x = 7: y = 3 · 7 = 21."], "y = 21.")],
        Q("y = 5x. Khi x tăng gấp đôi thì y thay đổi thế nào?", "y cũng tăng gấp đôi.")),
      L("Bài 23", "Đại lượng tỉ lệ nghịch", "Cùng một đống gạch, càng nhiều người chuyển thì càng nhanh xong. Số người gấp 2 thì thời gian còn một nửa: đó là tỉ lệ nghịch.",
        ["y tỉ lệ nghịch với x khi y = a/x, tức là x · y = a (a khác 0).", "TÍCH x · y không đổi.", "x tăng bao nhiêu lần thì y giảm bấy nhiêu lần."],
        [E("6 người làm xong việc trong 10 ngày. 15 người làm thì mất mấy ngày? (năng suất như nhau)", ["Cùng một công việc: số người và số ngày tỉ lệ nghịch.", "Tích không đổi: 6 · 10 = 60 (ngày công).", "Số ngày: 60 : 15 = 4."], "4 ngày."),
         E("Xe đi 60 km/h thì hết 2 giờ. Nếu đi 40 km/h thì hết bao lâu?", ["Quãng đường không đổi: 60 · 2 = 120 (km).", "Thời gian: 120 : 40 = 3 (giờ)."], "3 giờ.")],
        Q("x và y tỉ lệ nghịch, khi x = 3 thì y = 8. Tìm y khi x = 6.", "Tích là 3 · 8 = 24, nên y = 24 : 6 = 4."))
    ],
    mistakes: [X("Nhiều người làm hơn thì mất nhiều ngày hơn", "Nhiều người hơn thì ít ngày hơn", "Cùng công việc thì đây là tỉ lệ nghịch: dùng TÍCH, không dùng thương."), X("Chia 50 theo tỉ lệ 2 : 3 được 25 và 25", "Được 20 và 30", "Phải chia cho tổng số phần là 5, không chia đôi."), X("x tăng thì y tăng nên chắc chắn tỉ lệ thuận", "Phải kiểm tra thương y : x không đổi", "Tuổi và chiều cao cùng tăng nhưng không tỉ lệ thuận.")]
  };

  store["m-algebra"] = {
    before: ["Chữ trong biểu thức đứng thay cho một số chưa biết. 3x nghĩa là 3 · x.", "Nhân phân phối: a · (b + c) = a · b + a · c.", "Lũy thừa cùng cơ số: x² · x³ = x⁵; x⁵ : x² = x³."],
    lessons: [
      L("Bài 24", "Biểu thức đại số", "Một vé xem phim 50 nghìn đồng. Mua x vé hết 50 · x nghìn đồng. Chỉ một biểu thức mà dùng được cho mọi số vé.",
        ["Biểu thức đại số gồm số, chữ (biến) và các phép tính.", "Tính giá trị biểu thức: thay chữ bằng số, thêm ngoặc nếu là số âm, rồi tính theo đúng thứ tự."],
        [E("Tính giá trị của 2x² − 3x + 1 tại x = −2.", ["Thay x bằng (−2), nhớ đặt ngoặc: 2 · (−2)² − 3 · (−2) + 1.", "Lũy thừa: (−2)² = 4, nên 2 · 4 = 8.", "Nhân: −3 · (−2) = 6.", "Cộng: 8 + 6 + 1 = 15."], "Giá trị là 15."),
         E("Viết biểu thức chu vi hình chữ nhật dài x (cm), rộng 5 cm.", ["Chu vi = 2 · (dài + rộng).", "Thay vào: 2 · (x + 5)."], "2(x + 5) cm, hay 2x + 10 cm.")],
        Q("Tính 4x − 7 tại x = 3.", "4 · 3 − 7 = 12 − 7 = 5.")),
      L("Bài 25", "Đa thức một biến", "Đơn thức như một món hàng: 5x² là 5 “món loại x²”. Đa thức là giỏ có nhiều món. Chỉ gộp được những món cùng loại.",
        ["Đơn thức một biến có dạng số · xⁿ. Trong 5x²: hệ số là 5, bậc là 2.", "Cộng các đơn thức cùng bậc: cộng hệ số, giữ nguyên phần biến.", "Thu gọn đa thức: gộp các hạng tử cùng bậc. Sau đó sắp xếp theo số mũ giảm dần.", "Bậc của đa thức thu gọn khác 0 là số mũ lớn nhất. Hệ số cao nhất đi với số mũ đó. Hệ số tự do là số không kèm x.", "Nghiệm của đa thức P(x) là số a làm cho P(a) = 0."],
        [E("Thu gọn và tìm bậc của 3x + 2x² − x + 5 − 6x².", ["Gộp x²: 2x² − 6x² = −4x².", "Gộp x: 3x − x = 2x.", "Số tự do: 5.", "Sắp xếp số mũ giảm dần."], "−4x² + 2x + 5, bậc 2, hệ số cao nhất −4, hệ số tự do 5."),
         E("x = 3 có là nghiệm của P(x) = x² − 9 không?", ["Thay x = 3: 3² − 9 = 9 − 9 = 0.", "Kết quả bằng 0 nên đúng là nghiệm."], "Có. (x = −3 cũng là nghiệm.)")],
        Q("Tìm nghiệm của 2x − 8.", "2x − 8 = 0, suy ra 2x = 8, x = 4."), "terms"),
      L("Bài 26", "Cộng và trừ đa thức một biến", "Giống như gộp hai giỏ hàng: xếp món cùng loại vào một chỗ rồi đếm.",
        ["Cộng: bỏ ngoặc giữ nguyên dấu, rồi gộp hạng tử cùng bậc.", "Trừ: ĐỔI DẤU tất cả hạng tử của đa thức bị trừ đi (trong ngoặc sau dấu trừ), rồi gộp.", "Có thể đặt tính theo cột, các hạng tử cùng bậc thẳng cột nhau."],
        [E("Tính (x² + 3x − 1) + (2x² − 5x + 4).", ["x²: 1 + 2 = 3, được 3x².", "x: 3 − 5 = −2, được −2x.", "Số: −1 + 4 = 3."], "3x² − 2x + 3."),
         E("Tính (4x² − x + 2) − (x² − 3x + 5).", ["Đổi dấu cả ngoặc sau: 4x² − x + 2 − x² + 3x − 5.", "x²: 4 − 1 = 3, được 3x².", "x: −1 + 3 = 2, được 2x.", "Số: 2 − 5 = −3."], "3x² + 2x − 3.")],
        Q("Tính (5x + 1) − (2x − 3).", "5x + 1 − 2x + 3 = 3x + 4.")),
      L("Bài 27", "Phép nhân đa thức một biến", "Tưởng tượng mỗi hạng tử ở ngoặc thứ nhất phải bắt tay đủ mọi hạng tử ở ngoặc thứ hai, không bỏ sót ai.",
        ["Đơn thức nhân đơn thức: nhân hệ số, cộng số mũ. 2x · 3x² = 6x³.", "Đơn thức nhân đa thức: nhân lần lượt với từng hạng tử.", "Đa thức nhân đa thức: nhân từng hạng tử với từng hạng tử, rồi gộp."],
        [E("Tính 2x(x² − 3x + 4).", ["2x · x² = 2x³.", "2x · (−3x) = −6x².", "2x · 4 = 8x."], "2x³ − 6x² + 8x."),
         E("Tính (x + 2)(x − 5).", ["x nhân cả ngoặc sau: x² − 5x.", "2 nhân cả ngoặc sau: 2x − 10.", "Gộp: −5x + 2x = −3x."], "x² − 3x − 10.")],
        Q("Tính (x + 1)(x + 3).", "x² + 3x + x + 3 = x² + 4x + 3."), "area"),
      L("Bài 28", "Phép chia đa thức một biến", "Chia đa thức làm giống chia số tự nhiên ở tiểu học: chia, nhân ngược lại, trừ, rồi lặp lại.",
        ["Đơn thức chia đơn thức: chia hệ số, trừ số mũ. 12x⁵ : 3x² được hiểu là (12x⁵) : (3x²) = 4x³.", "Đa thức chia đơn thức: chia từng hạng tử.", "Đa thức chia đa thức: lấy hạng tử cao nhất chia hạng tử cao nhất, nhân ngược, trừ; lặp lại đến khi bậc của dư nhỏ hơn bậc của đa thức chia.", "Kiểm tra: số bị chia = số chia · thương + dư."],
        [E("Tính (6x³ − 9x² + 3x) : (3x).", ["6x³ : 3x = 2x².", "−9x² : 3x = −3x.", "3x : 3x = 1 (đừng bỏ mất số 1 này)."], "2x² − 3x + 1."),
         E("Tính (x² + 5x + 7) : (x + 2).", ["x² : x = x. Nhân ngược: x(x + 2) = x² + 2x.", "Trừ: (x² + 5x + 7) − (x² + 2x) = 3x + 7.", "3x : x = 3. Nhân ngược: 3(x + 2) = 3x + 6.", "Trừ: (3x + 7) − (3x + 6) = 1. Dư 1 có bậc 0, nhỏ hơn bậc 1 nên dừng."], "Thương x + 3, dư 1.")],
        Q("Tính (8x⁴ − 4x²) : (2x²).", "8x⁴ : 2x² = 4x² và −4x² : 2x² = −2, nên kết quả là 4x² − 2."))
    ],
    mistakes: [X("2x + 3x² = 5x³", "Không gộp được, để nguyên 3x² + 2x", "x và x² là hai “loại” khác nhau."), X("5 − (x − 2) = 5 − x − 2", "5 − (x − 2) = 5 − x + 2 = 7 − x", "Dấu trừ trước ngoặc đổi dấu MỌI hạng tử bên trong."), X("x · x = 2x", "x · x = x², còn x + x = 2x", "Nhân thì cộng số mũ; cộng thì cộng hệ số.")]
  };

  store["m-probability"] = {
    before: ["Xúc xắc có 6 mặt: 1, 2, 3, 4, 5, 6 chấm.", "Số chẵn trên xúc xắc: 2, 4, 6. Số nguyên tố: 2, 3, 5.", "Phân số bằng 1 khi tử bằng mẫu.", "Nhớ lại lớp 6: xác suất thực nghiệm = số lần biến cố xảy ra : tổng số lần thử. Tung đồng xu 20 lần, ngửa 9 lần thì xác suất thực nghiệm là 9/20."],
    lessons: [
      L("Bài 29", "Làm quen với biến cố", "Biến cố là một sự việc có thể xảy ra hay không khi ta làm thử. Ngày mai mặt trời mọc: chắc chắn. Gieo một xúc xắc được 7 chấm: không thể. Ngày mai có mưa: chưa biết trước được.",
        ["Biến cố chắc chắn: luôn xảy ra.", "Biến cố không thể: không bao giờ xảy ra.", "Biến cố ngẫu nhiên: không biết trước có xảy ra hay không.", "Cách làm: liệt kê mọi kết quả có thể, rồi xem biến cố xảy ra với tất cả, không kết quả nào, hay chỉ một số kết quả."],
        [E("Gieo một xúc xắc. Phân loại: A “số chấm nhỏ hơn 7”; B “số chấm bằng 0”; C “số chấm là số chẵn”.", ["Các kết quả: 1, 2, 3, 4, 5, 6.", "A đúng với cả 6 kết quả.", "B không đúng với kết quả nào.", "C chỉ đúng với 2, 4, 6."], "A chắc chắn; B không thể; C ngẫu nhiên.")],
        Q("Túi chỉ có bi đỏ. Biến cố “lấy được bi xanh” là loại nào?", "Biến cố không thể, vì trong túi không có bi xanh.")),
      L("Bài 30", "Làm quen với xác suất của biến cố", "Xác suất là con số từ 0 đến 1 cho biết biến cố dễ hay khó xảy ra. Càng gần 1 càng dễ xảy ra.",
        ["Biến cố không thể có xác suất 0. Biến cố chắc chắn có xác suất 1 (100%).", "Các biến cố đồng khả năng: khả năng xảy ra như nhau, ví dụ mặt sấp và mặt ngửa của đồng xu cân đối.", "Có k kết quả đồng khả năng và luôn xảy ra đúng một kết quả thì mỗi kết quả có xác suất 1/k.", "Tổng quát hơn: lấy số kết quả thuận lợi chia cho tổng số kết quả đồng khả năng."],
        [E("Gieo xúc xắc cân đối. Tính xác suất được mặt 4 chấm.", ["Có 6 mặt, khả năng như nhau.", "Mặt 4 chấm là một trong 6 mặt."], "Xác suất là 1/6."),
         E("Hộp có 10 thẻ ghi số 1 đến 10, rút ngẫu nhiên một thẻ. Tính xác suất rút được số lớn hơn 7.", ["Tất cả có 10 kết quả.", "Các số lớn hơn 7: 8, 9, 10, có 3 kết quả.", "Lấy 3 chia 10."], "Xác suất là 3/10 = 30%.")],
        Q("Tung đồng xu cân đối, xác suất được mặt ngửa là bao nhiêu?", "Có 2 mặt đồng khả năng nên xác suất là 1/2."), "chance")
    ],
    mistakes: [X("Tung đồng xu đã 3 lần ra sấp nên lần sau chắc chắn ra ngửa", "Lần sau xác suất ra ngửa vẫn là 1/2", "Đồng xu không “nhớ” các lần tung trước."), X("Có 2 loại bi đỏ và xanh nên xác suất mỗi loại là 1/2", "Phải đếm số viên mỗi loại", "Túi 3 đỏ, 1 xanh thì xác suất lấy được đỏ là 3/4."), X("Xác suất bằng 1,2", "Xác suất luôn từ 0 đến 1", "Tính ra số lớn hơn 1 là đã chia nhầm tử và mẫu.")]
  };

  store["m-triangle"] = {
    before: ["Cạnh đối diện góc A là cạnh không chứa chữ A, tức là BC.", "Trung điểm chia đoạn thẳng thành hai phần bằng nhau.", "Đồng quy nghĩa là cùng đi qua một điểm."],
    lessons: [
      L("Bài 31", "Quan hệ giữa góc và cạnh đối diện", "Mở kéo càng rộng (góc càng lớn) thì hai đầu mũi kéo càng xa nhau (cạnh đối diện càng dài).",
        ["Cạnh đối diện góc lớn hơn thì dài hơn.", "Góc đối diện cạnh dài hơn thì lớn hơn.", "Trong tam giác vuông, cạnh huyền là cạnh dài nhất. Trong tam giác tù, cạnh đối diện góc tù dài nhất."],
        [E("Tam giác ABC có A = 80°, B = 60°, C = 40°. Sắp xếp ba cạnh từ ngắn đến dài.", ["Nối góc với cạnh đối diện: A–BC, B–AC, C–AB.", "Xếp góc: C < B < A.", "Đổi sang cạnh đối diện, giữ nguyên thứ tự."], "AB < AC < BC."),
         E("Tam giác MNP có MN = 4, NP = 6, MP = 5. Góc nào lớn nhất?", ["Cạnh dài nhất là NP = 6.", "Góc đối diện NP là góc không có trong tên cạnh: M."], "Góc M lớn nhất.")],
        Q("Tam giác ABC có AB > AC. So sánh góc C và góc B.", "Góc đối diện AB là C, góc đối diện AC là B, nên C > B.")),
      L("Bài 32", "Đường vuông góc và đường xiên", "Muốn sang đường nhanh nhất thì đi thẳng góc với lề đường. Đi chéo luôn dài hơn.",
        ["Từ điểm A ngoài đường thẳng d, kẻ AH ⊥ d: AH là đường vuông góc, H là chân đường vuông góc.", "Nối A với điểm M khác H trên d: AM là đường xiên.", "Đường vuông góc ngắn nhất: AH < AM.", "Độ dài AH chính là khoảng cách từ A đến d."],
        [E("Từ A đến đường thẳng d có AH ⊥ d, AH = 3 cm, M nằm trên d và khác H. AM có thể bằng 2,5 cm không?", ["AM là đường xiên, AH là đường vuông góc.", "Đường xiên phải dài hơn 3 cm, mà 2,5 < 3."], "Không thể.")],
        Q("Khoảng cách từ một điểm đến đường thẳng là độ dài đoạn nào?", "Đoạn vuông góc kẻ từ điểm đó đến đường thẳng."), "perpendicular"),
      L("Bài 33", "Quan hệ giữa ba cạnh của tam giác", "Từ nhà đến trường đi thẳng luôn ngắn hơn đi vòng qua chợ. Vì vậy một cạnh luôn ngắn hơn tổng hai cạnh kia.",
        ["Tổng hai cạnh bất kì lớn hơn cạnh còn lại.", "Cạnh thứ ba nằm giữa HIỆU và TỔNG của hai cạnh kia.", "Kiểm tra nhanh: chỉ cần xem cạnh DÀI NHẤT có nhỏ hơn tổng hai cạnh còn lại không."],
        [E("Ba đoạn 3 cm, 4 cm, 8 cm có ghép thành tam giác được không?", ["Cạnh dài nhất là 8.", "Tổng hai cạnh kia: 3 + 4 = 7.", "8 > 7 nên hai đầu không chạm được nhau."], "Không ghép được."),
         E("Tam giác cân có hai cạnh 3 cm và 7 cm. Tính chu vi.", ["Cạnh thứ ba bằng 3 hoặc bằng 7.", "Nếu là 3: 3 + 3 = 6 < 7, không được.", "Nếu là 7: 3 + 7 = 10 > 7, được.", "Chu vi: 3 + 7 + 7 = 17."], "Chu vi 17 cm.")],
        Q("Ba đoạn 5 cm, 6 cm, 10 cm có tạo thành tam giác không?", "Có, vì 5 + 6 = 11 > 10.")),
      L("Bài 34", "Ba đường trung tuyến, ba đường phân giác", "Đặt tam giác bìa cứng lên đầu ngón tay đúng trọng tâm thì nó giữ thăng bằng. Trọng tâm là nơi ba đường trung tuyến gặp nhau.",
        ["Đường trung tuyến nối một đỉnh với TRUNG ĐIỂM cạnh đối diện.", "Ba trung tuyến cắt nhau tại trọng tâm G. Khoảng cách từ đỉnh đến G bằng 2/3 trung tuyến; từ G đến trung điểm bằng 1/3.", "Ba đường phân giác cắt nhau tại một điểm cách đều ba CẠNH."],
        [E("Tam giác ABC có trung tuyến AM = 9 cm, trọng tâm G. Tính AG và GM.", ["AG = 2/3 · AM: lấy 9 : 3 = 3, rồi 3 · 2 = 6.", "GM là phần còn lại: 9 − 6 = 3."], "AG = 6 cm, GM = 3 cm."),
         E("Biết AG = 8 cm, G là trọng tâm. Tính trung tuyến AM.", ["AG chiếm 2 phần trong 3 phần.", "Một phần: 8 : 2 = 4.", "AM có 3 phần: 4 · 3 = 12."], "AM = 12 cm.")],
        Q("GM = 5 cm. Tính AG.", "AG gấp đôi GM nên AG = 10 cm."), "centroid"),
      L("Bài 35", "Ba đường trung trực, ba đường cao", "Muốn đặt giếng nước cách đều ba nhà ở ba đỉnh tam giác, hãy tìm giao điểm ba đường trung trực.",
        ["Ba đường trung trực cắt nhau tại một điểm cách đều ba ĐỈNH.", "Đường cao kẻ từ đỉnh, VUÔNG GÓC với cạnh đối diện. Ba đường cao cắt nhau tại trực tâm.", "Trực tâm nằm trong tam giác nhọn, trùng đỉnh góc vuông ở tam giác vuông, nằm ngoài tam giác tù.", "Trong tam giác cân, đường trung tuyến kẻ từ đỉnh cân cũng là đường cao, đường phân giác và nằm trên trung trực của đáy."],
        [E("O là giao điểm ba đường trung trực của tam giác ABC, OA = 5 cm. Tính OB, OC.", ["O cách đều ba đỉnh.", "Vậy OA = OB = OC."], "OB = OC = 5 cm."),
         E("Trực tâm của tam giác vuông tại A là điểm nào?", ["AB ⊥ AC nên BA và CA chính là hai đường cao.", "Hai đường này gặp nhau tại A."], "Trực tâm là điểm A.")],
        Q("Điểm cách đều ba cạnh là giao của ba đường nào?", "Ba đường phân giác. (Cách đều ba đỉnh mới là ba đường trung trực.)"))
    ],
    mistakes: [X("Cạnh đối diện góc A là AB", "Cạnh đối diện góc A là BC", "Cạnh đối diện không chứa tên đỉnh của góc."), X("AG = 1/2 AM", "AG = 2/3 AM", "G nằm gần trung điểm M hơn, không nằm chính giữa."), X("2, 3, 5 là ba cạnh tam giác vì 2 + 3 = 5", "Không phải tam giác", "Tổng phải LỚN HƠN hẳn. Bằng nhau thì ba điểm nằm trên một đường thẳng.")]
  };

  store["m-solid"] = {
    before: ["Diện tích hình chữ nhật = dài · rộng.", "Diện tích tam giác = đáy · chiều cao : 2. Diện tích hình thang = (đáy lớn + đáy bé) · chiều cao : 2.", "1 m = 10 dm = 100 cm. 1 dm³ = 1 lít."],
    lessons: [
      L("Bài 36", "Hình hộp chữ nhật và hình lập phương", "Hộp bánh là hình hộp chữ nhật, viên xúc xắc là hình lập phương. Diện tích là phần giấy để bọc ngoài, thể tích là lượng nước đổ đầy bên trong.",
        ["Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo.", "Diện tích xung quanh (4 mặt bên) = 2 · (dài + rộng) · cao.", "Diện tích toàn phần = diện tích xung quanh + 2 · dài · rộng.", "Thể tích = dài · rộng · cao.", "Hình lập phương cạnh a: xung quanh 4a², toàn phần 6a², thể tích a³."],
        [E("Bể cá dài 60 cm, rộng 30 cm, cao 40 cm. Bể chứa tối đa bao nhiêu lít nước?", ["Thể tích: 60 · 30 · 40 = 72000 (cm³).", "Đổi: 1 lít = 1000 cm³.", "72000 : 1000 = 72."], "72 lít."),
         E("Hộp không nắp dài 5 dm, rộng 4 dm, cao 3 dm. Tính diện tích bìa cần dùng.", ["Xung quanh: 2 · (5 + 4) · 3 = 54 (dm²).", "Không nắp nên chỉ có MỘT đáy: 5 · 4 = 20 (dm²).", "Tổng: 54 + 20 = 74 (dm²)."], "74 dm².")],
        Q("Hình lập phương cạnh 3 cm có thể tích và diện tích toàn phần bao nhiêu?", "Thể tích 3 · 3 · 3 = 27 cm³. Toàn phần 6 · 3 · 3 = 54 cm²."), "box"),
      L("Bài 37", "Lăng trụ đứng tam giác và tứ giác", "Lều trại chữ A và thanh sô-cô-la hình tam giác là lăng trụ đứng: hai đáy giống hệt nhau, các mặt bên là hình chữ nhật.",
        ["Hai đáy là hai đa giác bằng nhau, nằm trên hai mặt phẳng song song.", "Chiều cao của lăng trụ là độ dài cạnh bên.", "Diện tích xung quanh = chu vi đáy · chiều cao.", "Thể tích = diện tích đáy · chiều cao.", "Lăng trụ có thể nằm ngang: hãy tìm hai mặt giống hệt nhau và song song, đó mới là đáy."],
        [E("Lăng trụ đứng có đáy là tam giác vuông, hai cạnh góc vuông 3 cm và 4 cm, cạnh huyền 5 cm, chiều cao 10 cm. Tính diện tích xung quanh và thể tích.", ["Chu vi đáy: 3 + 4 + 5 = 12 (cm).", "Xung quanh: 12 · 10 = 120 (cm²).", "Diện tích đáy: 3 · 4 : 2 = 6 (cm²).", "Thể tích: 6 · 10 = 60 (cm³)."], "Xung quanh 120 cm², thể tích 60 cm³."),
         E("Lăng trụ đứng có đáy hình thang: hai đáy 4 cm và 6 cm, chiều cao hình thang 3 cm. Lăng trụ cao 8 cm. Tính thể tích.", ["Diện tích đáy: (4 + 6) · 3 : 2 = 15 (cm²).", "Thể tích: 15 · 8 = 120 (cm³)."], "120 cm³.")],
        Q("Lăng trụ đứng tam giác có mấy mặt, mấy đỉnh, mấy cạnh?", "5 mặt (2 đáy và 3 mặt bên), 6 đỉnh, 9 cạnh."), "prism")
    ],
    mistakes: [X("Quên chia 2 khi đáy là tam giác", "Diện tích tam giác = đáy · cao : 2", "Tam giác chỉ bằng nửa hình chữ nhật cùng đáy và chiều cao."), X("Lấy chiều cao của tam giác đáy làm chiều cao lăng trụ", "Chiều cao lăng trụ là cạnh bên nối hai đáy", "Đây là hai chiều cao khác nhau, hãy ghi rõ lên hình."), X("Thể tích 60 cm²", "Thể tích 60 cm³", "Diện tích dùng cm², thể tích dùng cm³.")]
  };
})();
