/* Bài tập tự luận có lời giải, dạng câu hỏi lấy từ đề cuối học kì 1. Lời giải tự soạn. Nạp sau ly-thuyet-toan.js.
   B(số câu, chủ đề, đề chung, các ý, tùy chọn); mỗi ý: [nhãn, đề, các bước, đáp án, tùy chọn].
   Tùy chọn: u = chủ đề riêng của ý; pdf = 1 thì không hiện trong app vì trùng dạng; hard = 1 là câu nâng cao; fig = hình vẽ (của đề chung, hoặc của riêng một ý khi ý đó vẽ thêm).
   Ký hiệu thêm: [[tử//mẫu]], √{...}, ^{...}, _{...}. */
(() => {
  const list = [];
  const B = (no, unit, stem, parts, opt = {}) => list.push({ no, unit, stem, ...opt, parts: parts.map(([label, task, steps, answer, o = {}]) => ({ label, task, steps, answer, ...o })) });
  const R = "m-rational", T = "m-real", P = "m-ratio", G = "m-congruent", L = "m-parallel", K = "m-solid", D = "m-data";
  const real = { u: T }, ratio = { u: P };

  // ===== Chủ đề 1. Tính toán =====
  B("1.1", R, "Tính:", [
    ["a", "4/13 − 5/12 + 3/4 + 9/13 − 5/6", ["Nhóm hai số có mẫu 13: 4/13 + 9/13 = 13/13 = 1.", "Các số còn lại quy đồng mẫu 12: 3/4 − 5/12 − 5/6 = 9/12 − 5/12 − 10/12 = −6/12 = −1/2.", "Cộng lại: 1 − 1/2 = 1/2."], "1/2"],
    ["b", "17 1/5 · (−3/4) − 11 1/5 · (−3/4)", ["Cả hai tích đều có thừa số −3/4, đặt ra ngoài: (17 1/5 − 11 1/5) · (−3/4).", "Phần 1/5 giống nhau nên triệt tiêu, hiệu trong ngoặc là 17 − 11 = 6.", "6 · (−3/4) = −18/4 = −9/2."], "−9/2"],
    ["c", "(2/7 − 1) − (7/9 − 5/7)", ["Bỏ ngoặc. Ngoặc sau có dấu trừ đứng trước nên đổi dấu: 2/7 − 1 − 7/9 + 5/7.", "Nhóm: 2/7 + 5/7 = 1.", "1 − 1 − 7/9 = −7/9."], "−7/9"],
    ["d", "|−5/7| · 14/9 + √25 − (−1/3)^{2025} : (−1/3)^{2023}", ["Bỏ dấu giá trị tuyệt đối: |−5/7| = 5/7, nên 5/7 · 14/9 = 10/9.", "√25 = 5.", "Chia hai lũy thừa cùng cơ số thì trừ số mũ: 2025 − 2023 = 2, được (−1/3)² = 1/9.", "10/9 + 5 − 1/9 = 9/9 + 5 = 6."], "6", real]
  ]);
  B("1.2", R, "Tính:", [
    ["a", "4/7 + 3/7 · (−2/3)", ["Nhân trước: 3/7 · (−2/3) = −6/21 = −2/7.", "4/7 − 2/7 = 2/7."], "2/7"],
    ["b", "√(4/25) · (2/3)² − 7/9 : |−5/2| + 7/15", ["√(4/25) = 2/5 và (2/3)² = 4/9, tích bằng 8/45.", "|−5/2| = 5/2, nên 7/9 : 5/2 = 7/9 · 2/5 = 14/45.", "7/15 = 21/45.", "8/45 − 14/45 + 21/45 = 15/45 = 1/3."], "1/3", real],
    ["c", "3 : (−3/2)² + 1/9 · √36", ["(−3/2)² = 9/4, nên 3 : 9/4 = 3 · 4/9 = 4/3.", "√36 = 6, nên 1/9 · 6 = 2/3.", "4/3 + 2/3 = 6/3 = 2."], "2", real]
  ]);
  B("1.3", R, "Tính hợp lí:", [
    ["a", "5,68 + 17/12 + 4,32 − 5/12", ["Nhóm số thập phân với nhau: 5,68 + 4,32 = 10.", "Nhóm phân số với nhau: 17/12 − 5/12 = 12/12 = 1.", "10 + 1 = 11."], "11"],
    ["b", "9 · (−1/3)² − 5 · √(1/25) + 7 · |1/14|", ["9 · 1/9 = 1.", "√(1/25) = 1/5, nên 5 · 1/5 = 1.", "7 · 1/14 = 1/2.", "1 − 1 + 1/2 = 1/2."], "1/2", real]
  ]);
  B("1.4", R, "Tính:", [
    ["a", "11/6 + 5/9 + 1 1/6 − 2/9", ["Đổi hỗn số: 1 1/6 = 7/6.", "Nhóm cùng mẫu: 11/6 + 7/6 = 18/6 = 3 và 5/9 − 2/9 = 3/9 = 1/3.", "3 + 1/3 = 10/3."], "10/3"],
    ["b", "1 1/5 · (−7/11) + (−6/5) · 15/11 + 9/10", ["Đổi 1 1/5 = 6/5. Viết (−6/5) · 15/11 = 6/5 · (−15/11) để hai tích cùng có 6/5.", "Đặt 6/5 ra ngoài: 6/5 · (−7/11 − 15/11) = 6/5 · (−22/11) = 6/5 · (−2) = −12/5.", "−12/5 + 9/10 = −24/10 + 9/10 = −15/10 = −3/2."], "−3/2"],
    ["c", "9/14 · 7/15 − |2/3 − 7/5| · √(2 1/4) + 1/8 : [[1//2^{4}]]", ["9/14 · 7/15 = 63/210 = 3/10.", "2/3 − 7/5 = 10/15 − 21/15 = −11/15, giá trị tuyệt đối là 11/15.", "2 1/4 = 9/4, căn bậc hai là 3/2. Tích: 11/15 · 3/2 = 11/10.", "2^{4} = 16, nên 1/8 : 1/16 = 1/8 · 16 = 2.", "3/10 − 11/10 + 2 = −8/10 + 2 = 6/5."], "6/5", real]
  ]);
  B("1.5", R, "Tính hợp lí:", [
    ["a", "−2/5 · 15/4 + 1/3", ["−2/5 · 15/4 = −30/20 = −3/2.", "−3/2 + 1/3 = −9/6 + 2/6 = −7/6."], "−7/6"],
    ["b", "|−7/15| · 16/23 + 7/15 · 7/23 + (−1)", ["|−7/15| = 7/15, nên hai tích có thừa số chung 7/15.", "7/15 · (16/23 + 7/23) = 7/15 · 1 = 7/15.", "7/15 − 1 = −8/15."], "−8/15", real],
    ["c", "(−1/2)² − 3/25 · √25 + |−0,6|", ["(−1/2)² = 1/4.", "3/25 · 5 = 3/5.", "|−0,6| = 0,6 = 3/5.", "1/4 − 3/5 + 3/5 = 1/4."], "1/4", real]
  ]);
  B("1.6", R, "Tính giá trị biểu thức:", [
    ["a", "A = 1,5 + 2 · 1/4", ["Nhân trước: 2 · 1/4 = 1/2 = 0,5.", "1,5 + 0,5 = 2."], "A = 2"],
    ["b", "B = 31/4 : (−3/4)² + 1 7/9 · 125%", ["(−3/4)² = 9/16, nên 31/4 : 9/16 = 31/4 · 16/9 = 124/9.", "Đổi 1 7/9 = 16/9 và 125% = 5/4. Tích: 16/9 · 5/4 = 20/9.", "124/9 + 20/9 = 144/9 = 16."], "B = 16"],
    ["c", "C = [[(−1)^{2026}//√64]] − [[3//√{(−2)^{4}}]] + |3/2| − (−1/2)²", ["Số mũ 2026 chẵn nên (−1)^{2026} = 1. √64 = 8, phân số đầu là 1/8.", "(−2)^{4} = 16, căn bậc hai là 4, phân số thứ hai là 3/4.", "|3/2| = 3/2 và (−1/2)² = 1/4.", "1/8 − 3/4 + 3/2 − 1/4 = 1/8 − 6/8 + 12/8 − 2/8 = 5/8."], "C = 5/8", real]
  ]);
  B("1.7", R, "Tính:", [
    ["a", "−3/4 + 2/3 : 4/5", ["Chia trước: 2/3 : 4/5 = 2/3 · 5/4 = 10/12 = 5/6.", "−3/4 + 5/6 = −9/12 + 10/12 = 1/12."], "1/12"],
    ["b", "5/11 · 7/9 + 5/11 · 2/9 + (−5/11)", ["Đặt 5/11 ra ngoài: 5/11 · (7/9 + 2/9) − 5/11.", "Trong ngoặc bằng 1, còn 5/11 − 5/11 = 0."], "0"],
    ["c", "11/25 − 5/13 − (−7/17) − 8/13 + 10/17", ["Trừ số âm thành cộng: −(−7/17) = +7/17.", "Nhóm mẫu 13: −5/13 − 8/13 = −13/13 = −1.", "Nhóm mẫu 17: 7/17 + 10/17 = 1.", "11/25 − 1 + 1 = 11/25."], "11/25"],
    ["d", "√(4/25) + |−0,75| − 9/5 · (−1/3)² + 13/4", ["√(4/25) = 2/5 và |−0,75| = 3/4.", "9/5 · 1/9 = 1/5.", "Nhóm: (2/5 − 1/5) + (3/4 + 13/4) = 1/5 + 4 = 21/5."], "21/5", real]
  ]);
  B("1.8", R, "Tính (tính nhanh nếu được):", [
    ["a", "2 · 1/10 + (−4/5)", ["2 · 1/10 = 1/5.", "1/5 − 4/5 = −3/5."], "−3/5"],
    ["b", "−3/2 : 1/4 + 4 · |−1/2|", ["−3/2 : 1/4 = −3/2 · 4 = −6.", "4 · 1/2 = 2.", "−6 + 2 = −4."], "−4", real],
    ["c", "7/5 · (−0,3) + 7/5 · (−0,7)", ["Đặt 7/5 ra ngoài: 7/5 · (−0,3 − 0,7).", "7/5 · (−1) = −7/5."], "−7/5"],
    ["d", "2 + (−2)³ + 1 1/3 · |−3/4| − √25 : 5/6", ["(−2)³ = −8.", "1 1/3 · |−3/4| = 4/3 · 3/4 = 1.", "√25 : 5/6 = 5 · 6/5 = 6.", "2 − 8 + 1 − 6 = −11."], "−11", real]
  ]);
  B("1.9", R, "Tính:", [
    ["a", "31/17 + 27/13 + 3/17 − 14/13", ["31/17 + 3/17 = 34/17 = 2.", "27/13 − 14/13 = 13/13 = 1.", "2 + 1 = 3."], "3"],
    ["b", "13/4 · 0,86 − 5/4 · 0,86 + 0,28", ["Đặt 0,86 ra ngoài: 0,86 · (13/4 − 5/4) = 0,86 · 2 = 1,72.", "1,72 + 0,28 = 2."], "2"],
    ["c", "(−2/3)² − |−7/6| + √(25/9)", ["(−2/3)² = 4/9; |−7/6| = 7/6; √(25/9) = 5/3.", "Quy đồng mẫu 18: 8/18 − 21/18 + 30/18 = 17/18."], "17/18", real]
  ]);
  B("1.10", R, "Tính:", [
    ["a", "−5/11 + 3/17 + (−6/11) + 14/17 + 2025", ["Mẫu 11: −5/11 − 6/11 = −1.", "Mẫu 17: 3/17 + 14/17 = 1.", "−1 + 1 + 2025 = 2025."], "2025"],
    ["b", "5/9 · 1/3 + 4/9 · 1/3", ["Đặt 1/3 ra ngoài: 1/3 · (5/9 + 4/9) = 1/3 · 1 = 1/3."], "1/3"],
    ["c", "1/2 + 3/2 · 4/3 + √4", ["3/2 · 4/3 = 2 và √4 = 2.", "1/2 + 2 + 2 = 9/2."], "9/2", real]
  ]);
  B("1.11", R, "Tính hợp lí:", [
    ["a", "−2/5 + (−4/7) + (−3/5) + (−3/7)", ["Mẫu 5: −2/5 − 3/5 = −1.", "Mẫu 7: −4/7 − 3/7 = −1.", "−1 − 1 = −2."], "−2"],
    ["b", "5/8 · 17/3 − 1/4 · 17/3", ["Đặt 17/3 ra ngoài: 17/3 · (5/8 − 2/8) = 17/3 · 3/8.", "Rút gọn 3 với 3 được 17/8."], "17/8"],
    ["c", "−14/3 : (3/2 · √(25/9) − 10/3)", ["Trong ngoặc: √(25/9) = 5/3, nên 3/2 · 5/3 = 5/2.", "5/2 − 10/3 = 15/6 − 20/6 = −5/6.", "−14/3 : (−5/6) = −14/3 · (−6/5) = 84/15 = 28/5."], "28/5", real]
  ]);
  B("1.12", R, "Tính hợp lí:", [
    ["a", "2/3 : 15/22 − 7/15 : 3/2 + 1/3", ["2/3 · 22/15 = 44/45.", "7/15 · 2/3 = 14/45.", "44/45 − 14/45 = 30/45 = 2/3.", "2/3 + 1/3 = 1."], "1"],
    ["b", "−5/7 + (4,25 − 2/7) − (1,25 − 3/2)", ["Bỏ ngoặc: −5/7 + 4,25 − 2/7 − 1,25 + 3/2.", "Nhóm: −5/7 − 2/7 = −1 và 4,25 − 1,25 = 3.", "−1 + 3 + 3/2 = 7/2."], "7/2"],
    ["c", "√{2²} − 6 · |−1/3| − √9", ["√{2²} = 2.", "6 · 1/3 = 2 và √9 = 3.", "2 − 2 − 3 = −3."], "−3", real]
  ]);

  // ===== Chủ đề 2. Tìm x =====
  B("2.1", R, "Tìm x, biết:", [
    ["a", "x − 1/6 = 2/3", ["Chuyển −1/6 sang vế phải và đổi dấu: x = 2/3 + 1/6.", "x = 4/6 + 1/6 = 5/6."], "x = 5/6"],
    ["b", "|2x − 2| − 3,75 = 0,25", ["Để riêng dấu giá trị tuyệt đối: |2x − 2| = 0,25 + 3,75 = 4.", "Trường hợp 1: 2x − 2 = 4, suy ra 2x = 6, x = 3.", "Trường hợp 2: 2x − 2 = −4, suy ra 2x = −2, x = −1."], "x = 3 hoặc x = −1", real],
    ["c", "x/4 = [[36//x]]", ["Điều kiện: x khác 0. Nhân chéo: x · x = 4 · 36, tức x² = 144.", "Có hai số bình phương lên bằng 144 là 12 và −12.", "Cả hai đều khác 0 nên đều nhận."], "x = 12 hoặc x = −12", ratio]
  ]);
  B("2.2", R, "Tìm x, biết:", [
    ["a", "2x − 3/2 = 1/2", ["2x = 1/2 + 3/2 = 2.", "x = 2 : 2 = 1."], "x = 1"],
    ["b", "7,5 − 3 · |5 − 2x| = 4,5", ["3 · |5 − 2x| = 7,5 − 4,5 = 3, nên |5 − 2x| = 1.", "Trường hợp 1: 5 − 2x = 1, suy ra 2x = 4, x = 2.", "Trường hợp 2: 5 − 2x = −1, suy ra 2x = 6, x = 3."], "x = 2 hoặc x = 3", real]
  ]);
  B("2.3", R, "Tìm x, biết:", [
    ["a", "3/5 + x = 0,8", ["Đổi 0,8 = 4/5.", "x = 4/5 − 3/5 = 1/5."], "x = 1/5"],
    ["b", "|x + 0,6| − 1/5 = 3/10", ["|x + 0,6| = 3/10 + 1/5 = 0,3 + 0,2 = 0,5.", "Trường hợp 1: x + 0,6 = 0,5, suy ra x = −0,1.", "Trường hợp 2: x + 0,6 = −0,5, suy ra x = −1,1."], "x = −0,1 hoặc x = −1,1", real]
  ]);
  B("2.4", R, "Tìm mọi giá trị của x, biết:", [
    ["a", "(x + 5) : 4 = 3,25", ["x + 5 = 3,25 · 4 = 13.", "x = 13 − 5 = 8."], "x = 8"],
    ["b", "5 · (x − 1/4) + 75% = 11/5 − 0,6", ["Vế phải: 2,2 − 0,6 = 1,6. Đổi 75% = 0,75.", "5 · (x − 1/4) = 1,6 − 0,75 = 0,85.", "x − 0,25 = 0,85 : 5 = 0,17.", "x = 0,17 + 0,25 = 0,42."], "x = 0,42 (tức 21/50)"],
    ["c", "(8x³ + 1) · (5 · 2^{|x|} − 40) = 0", ["Tích bằng 0 thì có ít nhất một thừa số bằng 0.", "Nếu 8x³ + 1 = 0 thì x³ = −1/8 = (−1/2)³, nên x = −1/2.", "Nếu 5 · 2^{|x|} − 40 = 0 thì 2^{|x|} = 8 = 2³, nên |x| = 3, x = 3 hoặc x = −3."], "x = −1/2; x = 3; x = −3", real]
  ]);
  B("2.5", R, "Tìm x, biết:", [
    ["a", "2/3 − x = 3/4", ["x là số trừ: x = 2/3 − 3/4.", "x = 8/12 − 9/12 = −1/12."], "x = −1/12"],
    ["b", "4 · |x + 1| + 2/3 = 2", ["4 · |x + 1| = 2 − 2/3 = 4/3, nên |x + 1| = 4/3 : 4 = 1/3.", "Trường hợp 1: x + 1 = 1/3, suy ra x = −2/3.", "Trường hợp 2: x + 1 = −1/3, suy ra x = −4/3."], "x = −2/3 hoặc x = −4/3", real],
    ["c", "(x² + 4) · (3 − √x) = 0, với x ≥ 0", ["x² ≥ 0 nên x² + 4 luôn lớn hơn 0, không thể bằng 0.", "Vậy 3 − √x = 0, tức √x = 3.", "x = 3² = 9, thỏa mãn x ≥ 0."], "x = 9", real]
  ]);
  B("2.6", R, "Tìm x, biết:", [
    ["a", "2/3 : x = −1/6", ["x là số chia: x = 2/3 : (−1/6).", "x = 2/3 · (−6) = −4."], "x = −4"],
    ["b", "3 · (1 − x) + 1/4 = 15", ["3 · (1 − x) = 15 − 1/4 = 59/4.", "1 − x = 59/4 : 3 = 59/12.", "x = 1 − 59/12 = −47/12."], "x = −47/12"],
    ["c", "1/2 · x − 5 = 3x + 1", ["Đưa x về vế trái, số về vế phải: 1/2 · x − 3x = 1 + 5.", "(1/2 − 3) · x = 6, tức −5/2 · x = 6.", "x = 6 : (−5/2) = 6 · (−2/5) = −12/5."], "x = −12/5"],
    ["d", "x/2 = [[3//x]]", ["Điều kiện: x khác 0. Nhân chéo: x² = 2 · 3 = 6.", "6 không phải bình phương của số hữu tỉ, ta viết kết quả bằng dấu căn."], "x = √6 hoặc x = −√6", ratio]
  ]);
  B("2.7", T, "Tìm số chưa biết:", [
    ["a", "2√x + 1/3 = 4/3, với x ≥ 0", ["2√x = 4/3 − 1/3 = 1, nên √x = 1/2.", "x = (1/2)² = 1/4."], "x = 1/4"],
    ["b", "(2x − 1)² · (|x − 1/2| + 3) = 0", ["|x − 1/2| ≥ 0 nên |x − 1/2| + 3 luôn lớn hơn 0.", "Vậy (2x − 1)² = 0, tức 2x − 1 = 0.", "x = 1/2."], "x = 1/2"],
    ["c", "Tìm x, y biết 4x = 5y và 2x + y = 28", ["Từ 4x = 5y suy ra x/5 = y/4. Gọi giá trị chung là k: x = 5k, y = 4k.", "Thay vào: 2 · 5k + 4k = 14k = 28, nên k = 2.", "x = 5 · 2 = 10; y = 4 · 2 = 8.", "Thử lại: 4 · 10 = 40 và 5 · 8 = 40, đúng."], "x = 10; y = 8", ratio]
  ]);
  B("2.8", R, "Tìm x, biết:", [
    ["a", "x − 2/3 = 75%", ["75% = 3/4.", "x = 3/4 + 2/3 = 9/12 + 8/12 = 17/12."], "x = 17/12"],
    ["b", "1/5 + 4/5 · x = 3/4", ["4/5 · x = 3/4 − 1/5 = 15/20 − 4/20 = 11/20.", "x = 11/20 : 4/5 = 11/20 · 5/4 = 11/16."], "x = 11/16"],
    ["c", "5/4 − 3 · |x + 1/3| = 1/2", ["3 · |x + 1/3| = 5/4 − 1/2 = 3/4, nên |x + 1/3| = 1/4.", "Trường hợp 1: x = 1/4 − 1/3 = −1/12.", "Trường hợp 2: x = −1/4 − 1/3 = −7/12."], "x = −1/12 hoặc x = −7/12", real],
    ["d", "(3^{x} − 27) · (√{x² + 1} − 5/3) = 0", ["Xét từng thừa số bằng 0.", "Nếu 3^{x} = 27 = 3³ thì x = 3.", "Nếu √{x² + 1} = 5/3 thì x² + 1 = 25/9, suy ra x² = 16/9.", "Khi đó x = 4/3 hoặc x = −4/3."], "x = 3; x = 4/3; x = −4/3", real]
  ]);
  B("2.9", R, "Tìm x, biết:", [
    ["a", "1/6 + x = 5/6", ["x = 5/6 − 1/6 = 4/6 = 2/3."], "x = 2/3"],
    ["b", "−1/3 + 2/3 : x = 1/2", ["2/3 : x = 1/2 + 1/3 = 5/6.", "x = 2/3 : 5/6 = 2/3 · 6/5 = 4/5."], "x = 4/5"],
    ["c", "|1/3 − 2x| = 2", ["Trường hợp 1: 1/3 − 2x = 2, suy ra 2x = 1/3 − 2 = −5/3, x = −5/6.", "Trường hợp 2: 1/3 − 2x = −2, suy ra 2x = 1/3 + 2 = 7/3, x = 7/6."], "x = −5/6 hoặc x = 7/6", real],
    ["d", "(8 − √x) · (x + 1/7) = 0, với x ≥ 0", ["Nếu 8 − √x = 0 thì √x = 8, x = 64.", "Nếu x + 1/7 = 0 thì x = −1/7. Giá trị này nhỏ hơn 0 nên bị loại."], "x = 64", real]
  ]);
  B("2.10", R, "Tìm x, biết:", [
    ["a", "x + 1/5 = −0,4", ["Đổi 1/5 = 0,2.", "x = −0,4 − 0,2 = −0,6."], "x = −0,6"],
    ["b", "|3/4 + x| = 0", ["Giá trị tuyệt đối bằng 0 chỉ khi số bên trong bằng 0.", "3/4 + x = 0, nên x = −3/4."], "x = −3/4", real],
    ["c", "(x − 2)/7 = 15/6", ["Nhân cả hai vế với 7: x − 2 = 7 · 15/6 = 105/6 = 35/2.", "x = 35/2 + 2 = 39/2."], "x = 39/2", ratio]
  ]);
  B("2.11", R, "Tìm x, biết:", [
    ["a", "x − 7/8 = 0,2", ["Đổi 0,2 = 1/5.", "x = 1/5 + 7/8 = 8/40 + 35/40 = 43/40."], "x = 43/40"],
    ["b", "1/2 − (x − 4/5) = 11/15", ["Coi cả ngoặc là số trừ: x − 4/5 = 1/2 − 11/15 = 15/30 − 22/30 = −7/30.", "x = −7/30 + 4/5 = −7/30 + 24/30 = 17/30."], "x = 17/30"]
  ]);
  B("2.12", R, "Tìm x, biết:", [
    ["a", "x − 4/3 = −5/6", ["x = −5/6 + 4/3 = −5/6 + 8/6 = 3/6 = 1/2."], "x = 1/2"],
    ["b", "1/4 · x + (−3/4) = 1/2", ["1/4 · x = 1/2 + 3/4 = 5/4.", "x = 5/4 : 1/4 = 5/4 · 4 = 5."], "x = 5"],
    ["c", "|x − 1/3| − 0,75 = 1 1/4", ["|x − 1/3| = 1,25 + 0,75 = 2.", "Trường hợp 1: x = 2 + 1/3 = 7/3.", "Trường hợp 2: x = −2 + 1/3 = −5/3."], "x = 7/3 hoặc x = −5/3", real]
  ]);
  B("2.13", R, "Tìm x, biết:", [
    ["a", "3/20 − x = −4/5 + 1/10", ["Vế phải: −8/10 + 1/10 = −7/10.", "x = 3/20 − (−7/10) = 3/20 + 14/20 = 17/20."], "x = 17/20"],
    ["b", "3/4 + 1/2 : x = 2/5", ["1/2 : x = 2/5 − 3/4 = 8/20 − 15/20 = −7/20.", "x = 1/2 : (−7/20) = 1/2 · (−20/7) = −10/7."], "x = −10/7"],
    ["c", "3 · |x − 1/2| + 0,25 = 3/4", ["3 · |x − 1/2| = 3/4 − 1/4 = 1/2, nên |x − 1/2| = 1/6.", "Trường hợp 1: x = 1/2 + 1/6 = 2/3.", "Trường hợp 2: x = 1/2 − 1/6 = 1/3."], "x = 2/3 hoặc x = 1/3", real]
  ]);

  // ===== Chủ đề 3. Toán lời văn =====
  const W = { pdf: 1 };
  B("3.1", P, "Ba lớp 7A, 7B, 7C nhận chăm sóc 45 cây. Số cây của ba lớp lần lượt tỉ lệ với 4; 5; 6. Mỗi lớp chăm sóc bao nhiêu cây?", [["", "", ["Gọi số cây của ba lớp là x, y, z. Ta có x/4 = y/5 = z/6 và x + y + z = 45.", "Theo tính chất dãy tỉ số bằng nhau, giá trị chung là (x + y + z) : (4 + 5 + 6) = 45 : 15 = 3.", "x = 4 · 3 = 12; y = 5 · 3 = 15; z = 6 · 3 = 18.", "Thử lại: 12 + 15 + 18 = 45, đúng."], "7A: 12 cây; 7B: 15 cây; 7C: 18 cây"]]);
  B("3.2", P, "Ba lớp 7A, 7B, 7C trồng được 140 cây, số cây lần lượt tỉ lệ với 3; 5; 6. Mỗi lớp trồng bao nhiêu cây?", [["", "", ["Gọi số cây là x, y, z: x/3 = y/5 = z/6 và x + y + z = 140.", "Giá trị chung: 140 : (3 + 5 + 6) = 140 : 14 = 10.", "x = 3 · 10 = 30; y = 5 · 10 = 50; z = 6 · 10 = 60."], "7A: 30 cây; 7B: 50 cây; 7C: 60 cây"]], W);
  B("3.3", D, "Một bạn mở lợn đất để ủng hộ đồng bào vùng lũ và đếm được: 5 tờ 2000 đồng, 6 tờ 5000 đồng, 5 tờ 10000 đồng, 3 tờ 20000 đồng, 3 tờ 50000 đồng, 4 tờ 100000 đồng, 2 tờ 200000 đồng, 1 tờ 500000 đồng.", [
    ["a", "Tính tổng số tiền. Mệnh giá nào có nhiều tờ nhất, ít tờ nhất?", ["Tính theo nghìn đồng: 5 · 2 = 10; 6 · 5 = 30; 5 · 10 = 50; 3 · 20 = 60; 3 · 50 = 150; 4 · 100 = 400; 2 · 200 = 400; 1 · 500 = 500.", "Cộng lại: 10 + 30 + 50 + 60 + 150 + 400 + 400 + 500 = 1600 (nghìn đồng).", "So số tờ: nhiều nhất là 6 tờ, ít nhất là 1 tờ."], "1600000 đồng; nhiều tờ nhất: loại 5000 đồng; ít tờ nhất: loại 500000 đồng"],
    ["b", "Số tiền loại 100000 đồng chiếm bao nhiêu phần trăm tổng số tiền?", ["Số tiền loại này: 4 · 100 = 400 (nghìn đồng).", "400 : 1600 · 100% = 25%."], "25%"]
  ]);
  B("3.4", P, "Ba lớp 6A, 6B, 6C góp được 380 quyển vở, số vở lần lượt tỉ lệ với 5; 7; 8. Tính số vở mỗi lớp góp.", [["", "", ["Gọi số vở là x, y, z: x/5 = y/7 = z/8 và x + y + z = 380.", "Giá trị chung: 380 : (5 + 7 + 8) = 380 : 20 = 19.", "x = 5 · 19 = 95; y = 7 · 19 = 133; z = 8 · 19 = 152."], "6A: 95 quyển; 6B: 133 quyển; 6C: 152 quyển"]], W);
  B("3.5", P, "An, Bình, Cường góp kẹo theo tỉ lệ 6 : 7 : 9. Cường góp nhiều hơn An 60 viên. Tính số kẹo mỗi bạn góp.", [["", "", ["Gọi số kẹo là x, y, z: x/6 = y/7 = z/9.", "Đề cho hiệu z − x = 60 nên ta trừ: giá trị chung là (z − x) : (9 − 6) = 60 : 3 = 20.", "x = 6 · 20 = 120; y = 7 · 20 = 140; z = 9 · 20 = 180.", "Thử lại: 180 − 120 = 60, đúng."], "An: 120 viên; Bình: 140 viên; Cường: 180 viên"]]);
  B("3.6", P, "Bốn đội bóng A, B, C, D ghi tổng cộng 50 bàn, số bàn lần lượt tỉ lệ với 1; 2; 3; 4. Tính số bàn của mỗi đội.", [["", "", ["Tổng số phần: 1 + 2 + 3 + 4 = 10.", "Mỗi phần ứng với 50 : 10 = 5 (bàn).", "Số bàn: 1 · 5 = 5; 2 · 5 = 10; 3 · 5 = 15; 4 · 5 = 20."], "A: 5 bàn; B: 10 bàn; C: 15 bàn; D: 20 bàn"]]);
  B("3.7", R, "Cửa hàng giảm giá 30% mọi sản phẩm. Chị An mua một áo khoác có giá niêm yết 1250000 đồng.", [
    ["a", "Chị An phải trả bao nhiêu tiền?", ["Giảm 30% nghĩa là còn phải trả 100% − 30% = 70%.", "1250000 · 70% = 875000 (đồng)."], "875000 đồng"],
    ["b", "Chị đưa hai tờ 500000 đồng thì được trả lại bao nhiêu?", ["Số tiền đưa: 2 · 500000 = 1000000 (đồng).", "Trả lại: 1000000 − 875000 = 125000 (đồng)."], "125000 đồng"]
  ]);
  B("3.8", P, "Nhà thầu dự định mỗi chuyến xe chở 4 tấn thì cần 14 chuyến. Thực tế mỗi chuyến chỉ chở được 2,8 tấn. Cần bao nhiêu chuyến?", [["", "", ["Lượng hàng không đổi nên số chuyến tỉ lệ nghịch với khối lượng mỗi chuyến: tích của chúng không đổi.", "Tổng khối lượng: 4 · 14 = 56 (tấn).", "Số chuyến thực tế: 56 : 2,8 = 20.", "Mỗi chuyến chở ít đi thì số chuyến tăng lên, kết quả hợp lí."], "20 chuyến"]]);
  B("3.9", P, "Số bi của Minh, Hùng, Dũng tỉ lệ với 2; 4; 5. Ba bạn có tất cả 44 viên. Tính số bi của mỗi bạn.", [["", "", ["Tổng số phần: 2 + 4 + 5 = 11. Mỗi phần: 44 : 11 = 4 (viên).", "Minh: 2 · 4 = 8; Hùng: 4 · 4 = 16; Dũng: 5 · 4 = 20."], "Minh: 8 viên; Hùng: 16 viên; Dũng: 20 viên"]], W);
  B("3.10", R, "Cửa hàng nhập 100 cái áo, giá vốn mỗi cái 200000 đồng.", [
    ["a", "Bán 60 cái, mỗi cái lãi 25% so với giá vốn. Thu được bao nhiêu tiền?", ["Giá bán một cái: 200000 · 125% = 250000 (đồng).", "Thu được: 60 · 250000 = 15000000 (đồng)."], "15000000 đồng"],
    ["b", "40 cái còn lại bán lỗ 5% so với giá vốn. Bán hết 100 cái thì lãi bao nhiêu?", ["Tiền lãi 60 cái đầu: 60 · 50000 = 3000000 (đồng).", "Mỗi cái sau lỗ 200000 · 5% = 10000 (đồng), 40 cái lỗ 40 · 10000 = 400000 (đồng).", "Lãi cả lô: 3000000 − 400000 = 2600000 (đồng)."], "Lãi 2600000 đồng"]
  ]);
  B("3.11", P, "Số sách ba lớp 7A, 7B, 7C góp được tỉ lệ với 5; 6; 8. Lớp 7C góp nhiều hơn 7A 27 quyển. Tính số sách mỗi lớp.", [["", "", ["Gọi số sách là x, y, z: x/5 = y/6 = z/8 và z − x = 27.", "Giá trị chung: 27 : (8 − 5) = 27 : 3 = 9.", "x = 5 · 9 = 45; y = 6 · 9 = 54; z = 8 · 9 = 72."], "7A: 45 quyển; 7B: 54 quyển; 7C: 72 quyển"]], W);
  B("3.12", R, "Cửa hàng nhập 20 tủ lạnh, giá vốn 9 triệu đồng một chiếc. Đã bán 15 chiếc, mỗi chiếc lãi 35% so với giá vốn.", [
    ["a", "Tính số tiền thu được khi bán 15 chiếc.", ["Giá bán một chiếc: 9 · 135% = 12,15 (triệu đồng).", "15 chiếc: 15 · 12,15 = 182,25 (triệu đồng)."], "182,25 triệu đồng, tức 182250000 đồng"],
    ["b", "Muốn cả 20 chiếc lãi 20% so với tổng vốn thì mỗi chiếc còn lại phải giảm bao nhiêu phần trăm so với giá bán lúc trước (làm tròn đến hàng đơn vị)?", ["Tổng vốn: 20 · 9 = 180 (triệu đồng). Cần thu: 180 · 120% = 216 (triệu đồng).", "5 chiếc còn lại phải thu: 216 − 182,25 = 33,75 (triệu đồng), mỗi chiếc 33,75 : 5 = 6,75 (triệu đồng).", "Mỗi chiếc giảm: 12,15 − 6,75 = 5,4 (triệu đồng).", "So với giá bán: 5,4 : 12,15 · 100% ≈ 44,4%, làm tròn thành 44%."], "Giảm khoảng 44%"]
  ]);
  B("3.13", T, "", [
    ["a", "Ti vi có đường chéo 48 inch. Tính độ dài đường chéo theo cm với độ chính xác 0,05, biết 1 inch ≈ 2,54 cm.", ["48 · 2,54 = 121,92 (cm).", "Độ chính xác 0,05 nghĩa là làm tròn đến hàng phần mười.", "Chữ số hàng phần trăm là 2, nhỏ hơn 5, nên giữ nguyên chữ số 9."], "Khoảng 121,9 cm"],
    ["b", "Minh có thẻ thành viên, được giảm 20% tổng hóa đơn. Minh mua hai áo giá 350000 đồng một cái và một quần giá 200000 đồng, rồi đưa 900000 đồng. Minh được trả lại bao nhiêu?", ["Tổng hóa đơn: 2 · 350000 + 200000 = 900000 (đồng).", "Sau khi giảm còn 80%: 900000 · 80% = 720000 (đồng).", "Trả lại: 900000 − 720000 = 180000 (đồng)."], "180000 đồng", { u: R }]
  ]);
  B("3.14", P, "Số sách ba lớp 7A, 7B, 7C quyên góp tỉ lệ với 6; 7; 8. Lớp 7A góp ít hơn 7C 50 quyển. Tính số sách mỗi lớp.", [["", "", ["Gọi số sách là x, y, z: x/6 = y/7 = z/8 và z − x = 50.", "Giá trị chung: 50 : (8 − 6) = 25.", "x = 6 · 25 = 150; y = 7 · 25 = 175; z = 8 · 25 = 200."], "7A: 150 quyển; 7B: 175 quyển; 7C: 200 quyển"]], W);
  B("3.15", R, "Một điện thoại niêm yết 12000000 đồng. Cứ sau mỗi tháng, giá giảm 5% so với tháng trước. Sau hai tháng, cửa hàng bán máy đó và vẫn lãi 830000 đồng. Tính giá nhập.", [["", "", ["Sau tháng thứ nhất: 12000000 · 95% = 11400000 (đồng).", "Sau tháng thứ hai, giảm 5% của giá mới: 11400000 · 95% = 10830000 (đồng).", "Giá nhập: 10830000 − 830000 = 10000000 (đồng).", "Chú ý: không được gộp thành giảm 10%, vì hai lần giảm tính trên hai giá khác nhau."], "10000000 đồng"]]);
  B("3.16", P, "Ba lớp 7A, 7B, 7C có 40; 38; 42 học sinh, góp được 720 quyển vở. Số vở mỗi lớp tỉ lệ thuận với số học sinh. Mỗi lớp góp bao nhiêu quyển?", [["", "", ["Tổng số học sinh: 40 + 38 + 42 = 120.", "Trung bình mỗi học sinh góp: 720 : 120 = 6 (quyển). Đây là hệ số tỉ lệ.", "Số vở: 40 · 6 = 240; 38 · 6 = 228; 42 · 6 = 252.", "Thử lại: 240 + 228 + 252 = 720, đúng."], "7A: 240 quyển; 7B: 228 quyển; 7C: 252 quyển"]]);

  // ===== Chủ đề 4. Hình học =====
  B("4.1", L, "Đường thẳng c vuông góc với a tại C và vuông góc với b tại D. Đường thẳng d cắt a tại A, cắt b tại B, góc ABD = 75° (xem hình).", [
    ["a", "Vì sao a // b?", ["a ⊥ c và b ⊥ c.", "Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau."], "a // b"],
    ["b", "Tính các góc B₁, A₁, A₂.", ["Góc B₁ kề bù với góc ABD: B₁ = 180° − 75° = 105°.", "a // b nên góc A₁ bằng góc ABD (hai góc đồng vị): A₁ = 75°.", "Góc A₂ kề bù với góc A₁: A₂ = 180° − 75° = 105°."], "B₁ = 105°; A₁ = 75°; A₂ = 105°"]
  ], { fig: "h1" });
  B("4.2", G, "Tam giác ABC cân tại A, M là trung điểm của BC.", [
    ["a", "Chứng minh △ABM = △ACM.", ["Xét △ABM và △ACM có:", "AB = AC (tam giác ABC cân tại A).", "BM = CM (M là trung điểm của BC).", "AM là cạnh chung."], "△ABM = △ACM (c.c.c)"],
    ["b", "Chứng minh AM ⊥ BC.", ["Từ câu a, góc AMB = góc AMC (hai góc tương ứng).", "Hai góc này kề bù nên tổng bằng 180°, mỗi góc bằng 90°."], "AM ⊥ BC"],
    ["c", "Trên tia đối của tia MA lấy E sao cho ME = MA. Kẻ BH ⊥ AC tại H, CK ⊥ BE tại K. Chứng minh AC // BE và H, M, K thẳng hàng.", ["△MAC = △MEB (c.g.c) vì MA = ME, góc AMC = góc EMB (đối đỉnh), MC = MB.", "Suy ra góc MCA = góc MBE. Hai góc này so le trong nên AC // BE.", "Xét hai tam giác vuông BHC (vuông tại H) và CKB (vuông tại K): BC là cạnh chung, góc HCB = góc KBC (chứng minh trên). Vậy △BHC = △CKB (cạnh huyền – góc nhọn), suy ra CH = BK.", "△MHC = △MKB (c.g.c) vì MC = MB, góc MCH = góc MBK, CH = BK. Suy ra góc HMC = góc KMB.", "Ba điểm B, M, C thẳng hàng nên góc HMC + góc HMB = 180°. Thay góc HMC bằng góc KMB: góc KMB + góc HMB = 180°.", "H và K nằm ở hai phía của đường thẳng BC, nên góc HMK là góc bẹt."], "AC // BE; H, M, K thẳng hàng", { fig: "h2:c" }]
  ], { fig: "h2" });
  B("4.3", L, "Trong hình dưới đây, MN // By, góc M₁ = góc G₁ = 60°, góc N₁ = 47°.", [
    ["a", "Tính góc A₁ và góc B₁.", ["MN // By nên góc A₁ = góc M₁ = 60° (đồng vị).", "MN // By nên góc B₁ = góc N₁ = 47° (so le trong)."], "A₁ = 60°; B₁ = 47°"],
    ["b", "Chứng minh MN // GH và By // GH.", ["Góc M₁ và góc G₁ ở vị trí so le trong và cùng bằng 60°, nên MN // GH.", "By và GH cùng song song với MN nên By // GH."], "MN // GH; By // GH"],
    ["c", "Biết góc NBH = 90°, tính góc H₁.", ["Tia By nằm giữa hai tia BN và BH nên góc B₂ = góc NBH − góc B₁ = 90° − 47° = 43°.", "By // GH nên góc H₁ = góc B₂ (so le trong)."], "H₁ = 43°"]
  ], { fig: "h3" });
  B("4.4", G, "Tam giác ABC cân tại A có góc BAC nhọn, AH là tia phân giác của góc BAC (H thuộc BC).", [
    ["a", "Chứng minh △AHB = △AHC.", ["AB = AC (tam giác cân).", "Góc BAH = góc CAH (AH là tia phân giác).", "AH là cạnh chung."], "△AHB = △AHC (c.g.c)"],
    ["b", "Đường thẳng qua B vuông góc với AB cắt tia AH tại D. M là trung điểm của AD. Trên tia đối của tia MB lấy N sao cho MN = MB. Chứng minh DN = AC và DN ⊥ BD.", ["△MAB = △MDN (c.g.c) vì MA = MD, góc AMB = góc DMN (đối đỉnh), MB = MN.", "Suy ra AB = DN. Mà AB = AC nên DN = AC.", "Cũng từ hai tam giác đó, góc MAB = góc MDN. Hai góc này so le trong nên AB // DN.", "BD ⊥ AB và AB // DN nên BD ⊥ DN."], "DN = AC; DN ⊥ BD", { fig: "h4:b" }],
    ["c", "Chứng minh AD = 2CM.", ["△ABD = △NDB (c.g.c) vì AB = ND, góc ABD = góc NDB = 90°, BD là cạnh chung. Suy ra AD = NB.", "M là trung điểm của BN nên NB = 2BM. Vậy AD = 2BM.", "△AMB = △AMC (c.g.c) vì AB = AC, góc BAM = góc CAM, AM là cạnh chung. Suy ra BM = CM.", "Thay BM bằng CM: AD = 2CM."], "AD = 2CM", { fig: "h4:c" }]
  ], { fig: "h4" });
  B("4.5", L, "Đường thẳng a đi qua A, B, E; đường thẳng b đi qua C, D. Biết góc EBD = 50°, góc BDC = 50°, góc ACD = 80° (xem hình).", [
    ["a", "Vẽ lại hình.", ["Vẽ đường thẳng b, lấy C và D trên b.", "Tại D vẽ tia DB tạo với DC góc 50°, tại C vẽ tia CA tạo với CD góc 80°, cùng một phía của b.", "Qua B vẽ tia BE sao cho góc EBD = 50°, B nằm giữa A và E. Đường thẳng BE cắt tia đã vẽ từ C tại A."], "Hình như trên"],
    ["b", "Chứng tỏ a // b.", ["Góc EBD và góc BDC ở vị trí so le trong.", "Hai góc cùng bằng 50°."], "a // b"],
    ["c", "Tính góc BAC.", ["a // b nên góc BAC và góc ACD là hai góc trong cùng phía, tổng bằng 180°.", "Góc BAC = 180° − 80° = 100°."], "Góc BAC = 100°"],
    ["d", "Vẽ tia Ax // BD, Ax cắt CD tại F. Chứng tỏ Ax là tia phân giác của góc BAC.", ["Ax // BD nên góc BAF = góc EBD = 50° (đồng vị).", "Tia AF nằm giữa hai tia AB và AC, nên góc FAC = 100° − 50° = 50°.", "Góc BAF = góc FAC = 50°."], "Ax là tia phân giác của góc BAC", { fig: "h5:d" }]
  ], { fig: "h5" });
  B("4.6", G, "Tam giác ABC vuông tại A. Trên tia đối của tia AB lấy E sao cho AE = AB.", [
    ["a", "Chứng minh △ABC = △AEC và CA là tia phân giác của góc BCE.", ["AB = AE (đề cho).", "Góc BAC = góc EAC = 90° (hai góc kề bù, một góc vuông thì góc kia cũng vuông).", "AC là cạnh chung. Vậy △ABC = △AEC (c.g.c).", "Suy ra góc BCA = góc ECA, và tia CA nằm giữa hai tia CB, CE."], "△ABC = △AEC; CA là tia phân giác của góc BCE"],
    ["b", "Kẻ AH ⊥ EC tại H. Trên đoạn BC lấy K sao cho BK = EH. Chứng minh △HEA = △KBA.", ["EH = BK (cách lấy điểm K).", "Góc HEA = góc KBA (hai góc tương ứng của hai tam giác bằng nhau ở câu a).", "EA = BA."], "△HEA = △KBA (c.g.c)", { fig: "h6:b" }],
    ["c", "Chứng minh HK // EB.", ["Từ câu a, CE = CB. Mà EH = BK nên CE − EH = CB − BK, tức CH = CK.", "Tam giác CHK cân tại C nên góc CHK = (180° − góc BCE) : 2.", "Tam giác CEB cân tại C nên góc CEB = (180° − góc BCE) : 2.", "Vậy góc CHK = góc CEB. Hai góc này đồng vị."], "HK // EB", { fig: "h6:c" }]
  ], { fig: "h6" });
  B("4.7", G, "Tam giác ABC vuông tại A, AB < AC, M là trung điểm của BC. Trên tia đối của tia MA lấy E sao cho ME = MA.", [
    ["a", "Chứng minh △AMB = △EMC.", ["MA = ME (đề cho).", "Góc AMB = góc EMC (đối đỉnh).", "MB = MC (M là trung điểm của BC)."], "△AMB = △EMC (c.g.c)"],
    ["b", "Chứng minh AB = EC và AB // EC.", ["Hai cạnh tương ứng: AB = EC.", "Hai góc tương ứng: góc ABM = góc ECM. Chúng ở vị trí so le trong nên AB // EC."], "AB = EC; AB // EC"],
    ["c", "Chứng minh AM = 1/2 · BC.", ["AB ⊥ AC và AB // EC nên EC ⊥ AC.", "△ABC = △CEA (c.g.c) vì AB = CE, góc BAC = góc ECA = 90°, AC là cạnh chung.", "Suy ra BC = EA. Mà EA = 2AM nên AM = 1/2 · BC."], "AM = 1/2 · BC"],
    ["d", "Kẻ AH và EK vuông góc với BC (H, K thuộc BC). T là trung điểm của AH, tia TM cắt đoạn EK tại N. Chứng minh TN = EH.", ["△AHM = △EKM (cạnh huyền – góc nhọn) vì AM = EM, góc AMH = góc EMK (đối đỉnh). Suy ra AH = EK và HM = KM.", "△THM = △NKM (g.c.g) vì góc THM = góc NKM = 90°, HM = KM, góc TMH = góc NMK (đối đỉnh). Suy ra TH = NK.", "TH bằng nửa AH nên NK bằng nửa EK, do đó EN = NK = TH.", "AH và EK cùng vuông góc với BC nên AH // EK, suy ra góc THN = góc ENH (so le trong).", "△THN = △ENH (c.g.c) vì TH = EN, góc THN = góc ENH, HN là cạnh chung. Suy ra TN = EH."], "TN = EH", { fig: "h7:d" }]
  ], { fig: "h7" });
  B("4.8", G, "Cho tam giác ABC, M là trung điểm của BC. Trên tia đối của tia MA lấy D sao cho MD = MA.", [
    ["a", "Chứng minh △AMC = △DMB.", ["MA = MD (đề cho).", "Góc AMC = góc DMB (đối đỉnh).", "MC = MB (M là trung điểm của BC)."], "△AMC = △DMB (c.g.c)"],
    ["b", "Chứng minh AC // BD.", ["Từ câu a, góc ACM = góc DBM.", "Hai góc này ở vị trí so le trong."], "AC // BD"],
    ["c", "Kẻ AH ⊥ BC, DK ⊥ BC (H, K thuộc BC). Chứng minh AH = DK.", ["Xét hai tam giác vuông AHM và DKM: AM = DM, góc AMH = góc DMK (đối đỉnh).", "△AHM = △DKM (cạnh huyền – góc nhọn), nên AH = DK.", "Nếu H trùng M thì K cũng trùng M, khi đó AH = AM = DM = DK."], "AH = DK", { fig: "h8:c" }],
    ["d", "I là trung điểm của AC và cũng là trung điểm của BE. Chứng minh E, C, D thẳng hàng.", ["△AIB = △CIE (c.g.c) vì IA = IC, góc AIB = góc CIE (đối đỉnh), IB = IE. Suy ra góc BAI = góc ECI, so le trong, nên CE // AB.", "△AMB = △DMC (c.g.c), suy ra góc BAM = góc CDM, so le trong, nên CD // AB.", "Qua C chỉ có một đường thẳng song song với AB (tiên đề Euclid), nên CE và CD là cùng một đường thẳng."], "E, C, D thẳng hàng", { fig: "h8:d" }]
  ], { fig: "h8" });
  B("4.9", L, "Đường thẳng AH vuông góc với aa’ tại A và vuông góc với bb’ tại H. Đường thẳng cc’ cắt aa’ tại C, cắt bb’ tại D, góc D₁ = 120° (xem hình).", [
    ["a", "Chứng minh aa’ // bb’.", ["Hai đường thẳng aa’ và bb’ cùng vuông góc với AH."], "aa’ // bb’"],
    ["b", "Tính góc aCD.", ["aa’ // bb’ nên góc aCD và góc D₁ là hai góc so le trong, bằng nhau."], "Góc aCD = 120°"],
    ["c", "Ct là tia phân giác của góc aCD, cắt bb’ tại E. Tính góc CEb’.", ["Góc aCE = 120° : 2 = 60° (tính chất tia phân giác).", "aa’ // bb’ nên góc CEb’ = góc aCE (so le trong)."], "Góc CEb’ = 60°", { fig: "h9:c" }]
  ], { fig: "h9" });
  B("4.10", L, "Đường thẳng c cắt a tại A và cắt b tại B, góc A₁ = 72° (xem hình).", [
    ["a", "Tính góc A₂.", ["Góc A₂ kề bù với góc A₁.", "A₂ = 180° − 72° = 108°."], "A₂ = 108°"],
    ["b", "Biết a // b, tính góc B₃.", ["Góc A₁ và góc B₃ ở vị trí so le trong, a // b nên chúng bằng nhau."], "B₃ = 72°"]
  ], { fig: "h10" });
  B("4.11", K, "Một hộp bánh dạng hình hộp chữ nhật dài 20 cm, rộng 12 cm, cao 8 cm.", [
    ["a", "Tính diện tích xung quanh.", ["Chu vi đáy: 2 · (20 + 12) = 64 (cm).", "Diện tích xung quanh: 64 · 8 = 512 (cm²)."], "512 cm²"],
    ["b", "Tính thể tích.", ["20 · 12 · 8 = 1920 (cm³)."], "1920 cm³"]
  ], { fig: "h11" });
  B("4.12", G, "Tam giác DMN có DM = DN. Tia phân giác của góc D cắt MN tại H.", [
    ["a", "Chứng minh HM = HN.", ["△DHM = △DHN (c.g.c) vì DM = DN, góc MDH = góc NDH, DH là cạnh chung.", "Hai cạnh tương ứng bằng nhau."], "HM = HN"],
    ["b", "Chứng minh DH ⊥ MN.", ["Từ câu a, góc DHM = góc DHN.", "Hai góc kề bù và bằng nhau nên mỗi góc bằng 90°."], "DH ⊥ MN"],
    ["c", "Biết góc MDN = 60°, tính góc M.", ["Tam giác DMN cân tại D nên góc M = góc N.", "Góc M = (180° − 60°) : 2 = 60°. Đây là tam giác đều."], "Góc M = 60°", { fig: "h12c" }]
  ], { fig: "h12" });
  B("4.13", K, "Hồ bơi dạng hình hộp chữ nhật, đáy 20 m và 6 m, sâu 2,5 m.", [
    ["a", "Tính thể tích hồ.", ["20 · 6 · 2,5 = 300 (m³)."], "300 m³"],
    ["b", "Mỗi viên gạch vuông có diện tích 0,25 m². Cần bao nhiêu viên để lót các mặt xung quanh?", ["Diện tích xung quanh: 2 · (20 + 6) · 2,5 = 130 (m²).", "Số viên: 130 : 0,25 = 520."], "520 viên"]
  ], { fig: "h13" });
  B("4.14", L, "Cho góc BAx = 120° (tia Ax là tia đối của tia AC), AE là tia phân giác của góc BAx, góc ABC = 60° (xem hình).", [
    ["a", "Tính góc EAB và chứng minh AE // BC.", ["Góc EAB = 120° : 2 = 60° (tính chất tia phân giác).", "Góc EAB = góc ABC = 60°, hai góc so le trong, nên AE // BC."], "Góc EAB = 60°; AE // BC"],
    ["b", "Tính góc ACB.", ["AE là tia phân giác nên góc EAx = 60°.", "AE // BC nên góc ACB = góc EAx (đồng vị)."], "Góc ACB = 60°"],
    ["c", "Biết góc CAF = 60°. Chứng minh E, A, F thẳng hàng.", ["Góc CAF = góc ACB = 60°, hai góc so le trong, nên AF // BC.", "Theo câu a, AE // BC. Qua A chỉ có một đường thẳng song song với BC (tiên đề Euclid).", "Vậy AE và AF cùng nằm trên một đường thẳng."], "E, A, F thẳng hàng", { fig: "h14:c" }]
  ], { fig: "h14" });
  B("4.15", K, "Khúc gỗ dạng lăng trụ đứng, đáy là hình thang cân có hai đáy 15 cm và 25 cm, cạnh bên 15 cm, chiều cao hình thang 14 cm. Khúc gỗ dài 75 cm.", [
    ["a", "Tính thể tích khúc gỗ.", ["Diện tích đáy: (15 + 25) · 14 : 2 = 280 (cm²).", "Thể tích: 280 · 75 = 21000 (cm³)."], "21000 cm³"],
    ["b", "1 kg sơn sơn được 6 m². Hỏi 1 kg sơn sơn kín được nhiều nhất bao nhiêu khúc gỗ như vậy?", ["Chu vi đáy: 15 + 25 + 15 + 15 = 70 (cm). Diện tích xung quanh: 70 · 75 = 5250 (cm²).", "Cộng hai đáy: 5250 + 2 · 280 = 5810 (cm²).", "Đổi 6 m² = 60000 cm². Lấy 60000 : 5810 ≈ 10,3.", "Phải sơn kín cả khúc nên chỉ lấy phần nguyên."], "Nhiều nhất 10 khúc"]
  ], { fig: "h15" });
  B("4.16", G, "Tam giác ABC có AB = AC, AM là tia phân giác của góc BAC (M thuộc BC).", [
    ["a", "Chứng minh △ABM = △ACM.", ["AB = AC (đề cho).", "Góc BAM = góc CAM (AM là tia phân giác).", "AM là cạnh chung."], "△ABM = △ACM (c.g.c)"],
    ["b", "Chứng minh AM ⊥ BC.", ["Từ câu a, góc AMB = góc AMC.", "Hai góc kề bù và bằng nhau nên mỗi góc bằng 90°."], "AM ⊥ BC"]
  ], W);
  B("4.17", L, "Cho xy // mn, xy ⊥ zt, đường thẳng ef cắt xy tại A, cắt mn tại B, góc A₁ = 60° (xem hình).", [
    ["a", "Vì sao mn ⊥ zt?", ["zt vuông góc với xy, mà xy // mn.", "Đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng còn lại."], "mn ⊥ zt"],
    ["b", "Tính góc B₁ và góc B₂.", ["xy // mn nên góc B₁ = góc A₁ = 60° (đồng vị).", "Góc B₂ đối đỉnh với góc B₁ nên cũng bằng 60°."], "B₁ = 60°; B₂ = 60°"],
    ["c", "Tia phân giác của góc mBA cắt xy tại K. Tính góc mBK.", ["Góc mBA kề bù với góc B₁: góc mBA = 180° − 60° = 120°.", "BK là tia phân giác nên góc mBK = 120° : 2 = 60°."], "Góc mBK = 60°", { fig: "h17:c" }]
  ], { fig: "h17" });
  B("4.18", G, "Cho tam giác ABC, M là trung điểm của BC. Trên tia đối của tia MA lấy D sao cho MD = MA.", [
    ["a", "Chứng minh △AMB = △DMC.", ["MA = MD (đề cho).", "Góc AMB = góc DMC (đối đỉnh).", "MB = MC (M là trung điểm của BC)."], "△AMB = △DMC (c.g.c)", W],
    ["b", "H là một điểm trên đoạn BC (H khác M). Kẻ DK // AH, K thuộc BC. Chứng minh AH = DK.", ["AH // DK nên góc HAM = góc KDM (so le trong).", "AM = DM (đề cho) và góc AMH = góc DMK (đối đỉnh).", "△AMH = △DMK (g.c.g), suy ra AH = DK."], "AH = DK", { fig: "h18:b" }],
    ["c", "I là trung điểm của AC và cũng là trung điểm của BE. Chứng minh E, C, D thẳng hàng.", ["△AIB = △CIE (c.g.c) nên góc BAI = góc ECI, so le trong, suy ra CE // AB.", "Từ câu a, góc BAM = góc CDM, so le trong, suy ra CD // AB.", "Qua C chỉ có một đường thẳng song song với AB nên CE và CD trùng nhau."], "E, C, D thẳng hàng",{ ...W, fig: "h18:c" }]
  ], { fig: "h18" });

  // ===== Chủ đề 5. Nâng cao =====
  const H = { hard: 1 };
  B("5.1", P, "Cho a/2021 = b/2023 = c/2025. Chứng minh [[(a − c)²//2]] = (a − c)(b − c).", [["", "", ["Gọi giá trị chung là k: a = 2021k, b = 2023k, c = 2025k.", "a − c = −4k và b − c = −2k.", "Vế trái: (−4k)² : 2 = 16k² : 2 = 8k².", "Vế phải: (−4k) · (−2k) = 8k²."], "Hai vế cùng bằng 8k²"]], H);
  B("5.2", R, "Cho A = 1/3 + [[1//3³]] + [[1//3^{5}]] + … + [[1//3^{2023}]]. Chứng minh A < 3/8.", [["", "", ["Số mũ mỗi lần tăng 2, nên nhân A với 3² = 9.", "9A = 3 + 1/3 + [[1//3³]] + … + [[1//3^{2021}]].", "Lấy 9A trừ A, các số ở giữa triệt tiêu: 8A = 3 − [[1//3^{2023}]].", "Vì [[1//3^{2023}]] > 0 nên 8A < 3, suy ra A < 3/8."], "A < 3/8"]], H);
  B("5.3", P, "Cho a, b, c khác 0 và [[a + b − c//2c]] = [[b + c − a//2a]] = [[c + a − b//2b]]. Tính P = (1 + [[b//a]])(1 + [[a//c]])(1 + [[c//b]]).", [["", "", ["Cộng 1 vào mỗi tỉ số: [[a + b + c//2c]] = [[a + b + c//2a]] = [[a + b + c//2b]].", "Viết lại P = [[a + b//a]] · [[a + c//c]] · [[b + c//b]].", "Nếu a + b + c = 0 thì a + b = −c; a + c = −b; b + c = −a. Khi đó P = [[(−c)(−b)(−a)//abc]] = −1.", "Nếu a + b + c khác 0 thì 2c = 2a = 2b, tức a = b = c. Khi đó P = 2 · 2 · 2 = 8."], "P = −1 (khi a + b + c = 0) hoặc P = 8 (khi a = b = c)"]], H);
  B("5.4", R, "Các số hữu tỉ dương x, y, z thỏa mãn [[xy//x + y]] = 1/6; [[yz//y + z]] = 1/7; [[zx//z + x]] = 1/9. Chứng minh P = (4x)³ + (6y)³ + (10z)³ là bình phương của một số tự nhiên.", [["", "", ["Lấy nghịch đảo mỗi đẳng thức: [[1//x]] + [[1//y]] = 6; [[1//y]] + [[1//z]] = 7; [[1//z]] + [[1//x]] = 9.", "Cộng cả ba rồi chia 2: [[1//x]] + [[1//y]] + [[1//z]] = 22 : 2 = 11.", "Lấy 11 trừ từng đẳng thức: [[1//z]] = 5; [[1//x]] = 4; [[1//y]] = 2.", "x = 1/4; y = 1/2; z = 1/5.", "P = 1³ + 3³ + 2³ = 1 + 27 + 8 = 36 = 6²."], "P = 36 = 6²"]], H);
  B("5.5", P, "", [
    ["a", "Cho b² = ac; c² = bd; d² = ce với a, b, c, d, e khác 0. Chứng tỏ [[a//e]] = [[a^{4} + b^{4} + c^{4} + d^{4}//b^{4} + c^{4} + d^{4} + e^{4}]].", ["Từ đề bài: [[a//b]] = [[b//c]] = [[c//d]] = [[d//e]]. Gọi giá trị chung là k.", "Nâng lên lũy thừa 4: k^{4} = [[a^{4}//b^{4}]] = [[b^{4}//c^{4}]] = [[c^{4}//d^{4}]] = [[d^{4}//e^{4}]].", "Theo tính chất dãy tỉ số bằng nhau: k^{4} = [[a^{4} + b^{4} + c^{4} + d^{4}//b^{4} + c^{4} + d^{4} + e^{4}]] (mẫu dương nên khác 0).", "Mặt khác k^{4} = [[a//b]] · [[b//c]] · [[c//d]] · [[d//e]] = [[a//e]]."], "Hai vế cùng bằng k^{4}"],
    ["b", "Tìm x biết |x + [[1//1 · 3]]| + |x + [[1//3 · 5]]| + |x + [[1//5 · 7]]| + … + |x + [[1//99 · 101]]| = 100x.", ["Vế trái không âm nên 100x ≥ 0, tức x ≥ 0. Khi đó các số trong dấu giá trị tuyệt đối đều dương, bỏ dấu được.", "Các thừa số đầu là 1; 3; 5; …; 99, có 50 số, nên vế trái có 50 số x.", "Tách mỗi phân số thành hiệu, ví dụ [[1//3 · 5]] = 1/2 · (1/3 − 1/5); cộng lại thì các số ở giữa triệt tiêu.", "Tổng các phân số: [[1//1 · 3]] + … + [[1//99 · 101]] = 1/2 · (1 − 1/101) = 50/101.", "50x + 50/101 = 100x, suy ra 50x = 50/101, x = 1/101 (thỏa mãn x ≥ 0)."], "x = 1/101", real]
  ], H);
  B("5.6", P, "Trường định chia một số vở cho 7A và 7B theo tỉ lệ 7 : 6. Do có học sinh chuyển lớp, số vở đó được chia lại theo tỉ lệ 6 : 5, nên một lớp nhận ít hơn dự định 1 quyển. Tính số vở thực tế mỗi lớp nhận.", [["", "", ["Gọi tổng số vở là S. Dự định: 7A được 7/13 của S, 7B được 6/13 của S.", "Thực tế: 7A được 6/11 của S, 7B được 5/11 của S.", "Quy đồng mẫu 143: lớp 7A từ 77/143 lên 78/143 (tăng), lớp 7B từ 66/143 xuống 65/143 (giảm).", "Lớp nhận ít hơn là 7B, ít hơn 1/143 của S, bằng 1 quyển. Vậy S = 143.", "7A nhận 143 · 6/11 = 78 quyển; 7B nhận 143 · 5/11 = 65 quyển."], "7A: 78 quyển; 7B: 65 quyển"]], H);
  B("5.7", P, "", [
    ["a", "Tìm số nguyên âm n để S = [[3n − 1//n + 2]] có giá trị nguyên dương nhỏ nhất.", ["3n − 1 = 3(n + 2) − 7, nên S = 3 − [[7//n + 2]].", "S nguyên khi n + 2 là ước của 7: n + 2 bằng 1; −1; 7; −7.", "Khi đó n bằng −1; −3; 5; −9. Loại n = 5 vì n phải âm.", "n = −1 thì S = −4; n = −3 thì S = 10; n = −9 thì S = 4.", "Giá trị nguyên dương nhỏ nhất là 4."], "n = −9 (khi đó S = 4)", { u: R }],
    ["b", "Cho [[a_{1} − 1//100]] = [[a_{2} − 2//99]] = … = [[a_{100} − 100//1]] và a_{1} + a_{2} + … + a_{100} = 10100. Tính M = (a_{100} − 101^{100})(a_{99} − 101^{99})…(a_{1} − 101).", ["1 + 2 + … + 100 = 100 · 101 : 2 = 5050.", "Cộng các tử: 10100 − 5050 = 5050. Cộng các mẫu: 100 + 99 + … + 1 = 5050.", "Giá trị chung của dãy tỉ số là 5050 : 5050 = 1.", "Riêng tỉ số đầu: a_{1} − 1 = 100, nên a_{1} = 101.", "Thừa số cuối của M là a_{1} − 101 = 0, nên cả tích bằng 0."], "M = 0"]
  ], H);
  B("5.8", T, "Cho A = (2x − 5)² − (15 − 6x)² − |x − y − 1| + 2025.", [
    ["a", "Chứng tỏ A ≤ 2025 với mọi x, y.", ["15 − 6x = −3(2x − 5), nên (15 − 6x)² = 9(2x − 5)².", "A = −8(2x − 5)² − |x − y − 1| + 2025.", "(2x − 5)² ≥ 0 và |x − y − 1| ≥ 0, nên ta luôn lấy 2025 trừ đi những số không âm."], "A ≤ 2025"],
    ["b", "Tìm x, y để A = 2025.", ["Dấu bằng xảy ra khi cả hai số không âm đó đều bằng 0.", "2x − 5 = 0, nên x = 5/2.", "x − y − 1 = 0, nên y = 5/2 − 1 = 3/2."], "x = 5/2; y = 3/2"]
  ], H);
  B("5.9", R, "So sánh A = [[10^{2023} + 1//10^{2024} + 1]] và B = [[10^{2024} + 1//10^{2025} + 1]].", [["", "", ["Tính 10A = [[10^{2024} + 10//10^{2024} + 1]] = 1 + [[9//10^{2024} + 1]].", "Tính 10B = [[10^{2025} + 10//10^{2025} + 1]] = 1 + [[9//10^{2025} + 1]].", "Hai phân số cùng tử 9, mẫu nhỏ hơn thì phân số lớn hơn: [[9//10^{2024} + 1]] > [[9//10^{2025} + 1]].", "Vậy 10A > 10B."], "A > B"]], H);
  B("5.10", P, "Tìm x, y, z biết x/2 = [[y − 3//5]] = [[z + 4//7]] và x + y + z = 69.", [["", "", ["Cộng các tử và các mẫu: giá trị chung là [[x + y − 3 + z + 4//2 + 5 + 7]] = [[69 + 1//14]] = 5.", "x = 2 · 5 = 10.", "y − 3 = 5 · 5 = 25, nên y = 28.", "z + 4 = 7 · 5 = 35, nên z = 31.", "Thử lại: 10 + 28 + 31 = 69, đúng."], "x = 10; y = 28; z = 31"]], H);
  B("5.11", P, "Cho 2025 số khác 0 thỏa mãn a_{1}a_{3} = a_{2}²; a_{2}a_{4} = a_{3}²; …; a_{2023}a_{2025} = a_{2024}² và a_{2} + a_{3} + … + a_{2025} khác 0. Chứng minh [[a_{1}//a_{2025}]] = ([[a_{1} + a_{2} + … + a_{2024}//a_{2} + a_{3} + … + a_{2025}]])^{2024}.", [["", "", ["Từ đề bài: [[a_{1}//a_{2}]] = [[a_{2}//a_{3}]] = … = [[a_{2024}//a_{2025}]]. Gọi giá trị chung là k, dãy có 2024 tỉ số.", "Theo tính chất dãy tỉ số bằng nhau: k = [[a_{1} + a_{2} + … + a_{2024}//a_{2} + a_{3} + … + a_{2025}]].", "Nhân 2024 tỉ số với nhau, các số ở giữa rút gọn hết: k^{2024} = [[a_{1}//a_{2025}]]."], "Hai vế cùng bằng k^{2024}"]], H);
  B("5.12", T, "", [
    ["a", "Tìm x biết |x + 3/4| = 1/2.", ["Trường hợp 1: x = 1/2 − 3/4 = −1/4.", "Trường hợp 2: x = −1/2 − 3/4 = −5/4."], "x = −1/4 hoặc x = −5/4"],
    ["b", "Tìm giá trị lớn nhất của B = −7 + [[15//5 + |7x + 4|]].", ["|7x + 4| ≥ 0 nên mẫu 5 + |7x + 4| ≥ 5.", "Tử dương không đổi, mẫu nhỏ nhất thì phân số lớn nhất: phân số ≤ 15/5 = 3.", "B ≤ −7 + 3 = −4. Dấu bằng khi 7x + 4 = 0, tức x = −4/7."], "Giá trị lớn nhất của B là −4, khi x = −4/7"]
  ], H);
  B("5.13", P, "Cho a, b, c khác nhau và khác 0, [[a//b + c]] = [[b//a + c]] = [[c//a + b]]. Tính P = [[b + c//a]] + [[a + c//b]] + [[a + b//c]].", [["", "", ["Cộng 1 vào mỗi tỉ số: [[a + b + c//b + c]] = [[a + b + c//a + c]] = [[a + b + c//a + b]].", "Nếu a + b + c khác 0 thì b + c = a + c = a + b, suy ra a = b = c, trái với đề bài.", "Vậy a + b + c = 0: b + c = −a; a + c = −b; a + b = −c.", "P = −1 + (−1) + (−1) = −3."], "P = −3"]], H);

  // ===== Hình vẽ =====
  // p: tọa độ (trục y hướng lên); l: đoạn thẳng (thêm "-" ở cuối là nét đứt); r: góc vuông [cạnh, đỉnh, cạnh];
  // g: góc [cạnh, đỉnh, cạnh, nhãn, dịch dọc, khoảng cách]; e: hai góc bằng nhau [cạnh, đỉnh, cạnh, số cung];
  // t: vạch cạnh bằng nhau { số vạch: ["A B", …] }; d: độ dài [đầu, đầu, chữ, phía]; n: chữ [x, y, nội dung, câu]; o: hướng đặt tên điểm.
  // st: phần nào chỉ vẽ từ câu nào, để hình khớp với đề đang đọc. "c" = từ câu c, "c!" = chỉ câu c, "-c" = trước câu c.
  // Gọi "h2" là hình của đề chung, "h2:c" là hình khi làm tới câu c. Điểm viết thường là đầu mút, không hiện tên.
  const tan = d => Math.tan(d * Math.PI / 180);
  const foot = (a, b, c) => { const dx = c[0] - b[0], dy = c[1] - b[1], t = ((a[0] - b[0]) * dx + (a[1] - b[1]) * dy) / (dx * dx + dy * dy); return [b[0] + t * dx, b[1] + t * dy]; };
  const shapes = {
    h1: () => { const A = [4 - 3 / tan(75), 3], B = [4, 0]; return { p: { C: [0, 3], D: [0, 0], A, B, a: [-1.6, 3], b: [5.6, 3], c: [-1.6, 0], d: [5.6, 0], e: [0, 4], f: [0, -1], g: [4 - 4 / tan(75), 4], h: [4 + 1 / tan(75), -1] }, l: ["a b", "c d", "e f", "g h"], r: [["A", "C", "e"], ["B", "D", "C"]], g: [["D", "B", "A", "75°"], ["d", "B", "A", "1"], ["g", "A", "C", "1"], ["C", "A", "B", "2"]], n: [[-1.5, 3.25, "a"], [-1.5, 0.25, "b"], [-0.25, 3.9, "c"], [2.7, 3.9, "d"]], cung: 1, o: { C: [-1, -1], D: [-1, -1], A: [1, 1], B: [-1, -1] } }; },
    h2: () => { const A = [0, 4], B = [-2.6, 0], C = [2.6, 0], H = foot(B, A, C); return { p: { A, B, C, M: [0, 0], E: [0, -4], H, K: [-H[0], -H[1]] }, l: ["A B", "A C", "B C", "A M", "M E", "B E", "B H", "C K", "H K-"], r: [["B", "H", "A"], ["C", "K", "E"]], t: { 1: ["A B", "A C"], 2: ["B M", "M C"], 3: ["A M", "M E"] }, st: { E: "c", H: "c", K: "c", "t1": "-c", "t3": "c" }, o: { M: [0.6, -1], H: [1, 0.6], K: [-1, -0.6] } }; },
    h3: () => { const u = 4.2, v = 2.6, B = [6.5, v]; return { p: { M: [u / tan(60), u], N: [6.5 - (u - v) / tan(47), u], A: [v / tan(60), v], B, G: [0, 0], H: [6.5 - v / tan(43), 0], a: [-0.4, u], b: [7.2, u], c: [-1, v], d: [-1, 0], e: [7.2, 0], f: [4.9 / tan(60), 4.9], g: [-0.35, -0.6] }, l: ["a b", "c B", "d e", "g f", "N B", "B H"], g: [["a", "M", "A", "1"], ["c", "A", "G", "1"], ["e", "G", "A", "1"], ["b", "N", "B", "1"], ["N", "B", "A", "1"], ["A", "B", "H", "2"], ["e", "H", "B", "1"]], n: [[-0.9, v + 0.28, "y"]], cung: 1, o: { M: [-0.6, 1], N: [0.6, 1], A: [1, -0.8], B: [1, 0], G: [0.6, -1], H: [0, -1] } }; },
    h4: () => ({ p: { A: [0, 4], B: [-2, 0], C: [2, 0], H: [0, 0], D: [0, -1], M: [0, 1.5], N: [2, 3] }, l: ["A B", "A C", "B C", "A H", "H D", "B D", "B N", "D N", "C M"], r: [["A", "B", "D"]], t: { 1: ["A B", "A C"], 2: ["A M", "M D"], 3: ["B M", "M N"] }, e: [["B", "A", "H", 1], ["H", "A", "C", 1]], st: { D: "b", M: "b", N: "b", "C M": "c" }, o: { H: [1, 0.9], M: [-1, 0.4], N: [1, 0.3], D: [0, -1], C: [1, -0.4], B: [-1, 0] } }),
    h5: () => { const A = [3 / tan(80), 3], D = [6, 0], B = [6 - 3 / tan(50), 3], F = [A[0] + 3 / tan(50), 0]; return { p: { A, B, E: [5, 3], C: [0, 0], D, F, a: [-1, 3], b: [6.6, 3], c: [-1, 0], d: [6.9, 0], e: [3.9 / tan(80), 3.9], f: [-0.12, -0.7], g: [6 - 3.8 / tan(50), 3.8], h: [6.5, -0.6], x: [F[0] + 0.55, -0.55 * tan(50)] }, l: ["a b", "c d", "f e", "g h", "A x-"], g: [["E", "B", "D", "50°"], ["B", "D", "C", "50°"], ["D", "C", "A", "80°"]], n: [[-0.9, 3.28, "a"], [-0.9, 0.28, "b"], [F[0] + 0.85, -0.5, "x", "d"]], st: { F: "d", x: "d" }, o: { A: [-0.8, 1], B: [0.6, 1], E: [0, -1], C: [-0.8, 1], D: [0.8, 1], F: [-0.7, -1] } }; },
    h6: () => { const A = [0, 0], C = [0, 4], B = [3, 0], E = [-3, 0], H = foot(A, E, C); return { p: { A, B, C, E, H, K: [-H[0], H[1]] }, l: ["E B", "E C", "B C", "A C", "A H", "A K", "H K-"], r: [["C", "A", "B"], ["A", "H", "C"]], t: { 1: ["A E", "A B"], 2: ["E H", "B K"] }, st: { H: "b", K: "b", "H K-": "c" }, o: { A: [0, -1], H: [-1, 0.7], K: [1, 0.7] } }; },
    h7: () => { const x = 0.9, y = Math.sqrt(2.5 * 2.5 - x * x); return { p: { A: [-x, y], B: [-2.5, 0], C: [2.5, 0], M: [0, 0], E: [x, -y], H: [-x, 0], K: [x, 0], T: [-x, y / 2], N: [x, -y / 2] }, l: ["A B", "A C", "B C", "A E", "C E", "A H", "E K", "T N", "H E-"], r: [["B", "A", "C"], ["A", "H", "B"], ["E", "K", "C"]], t: { 1: ["A M", "M E"], 2: ["B M", "M C"], 3: ["A T", "T H"] }, st: { H: "d", K: "d", T: "d", N: "d", t1: "-d", t2: "-d" }, o: { M: [0.5, 1], H: [0, -1], K: [0.3, 1], T: [-1, 0.2], N: [1, -0.4] } }; },
    h8: () => ({ p: { A: [-1.2, 3], B: [-2.5, 0], C: [3.1, 0], M: [0.3, 0], D: [1.8, -3], H: [-1.2, 0], K: [1.8, 0], I: [0.95, 1.5], E: [4.4, 3] }, l: ["A B", "A C", "B C", "A D", "B D", "D C-", "C E-", "B E", "A H", "D K"], r: [["A", "H", "M"], ["D", "K", "M"]], t: { 1: ["A M", "M D"], 2: ["B M", "M C"], 3: ["A I", "I C"], 4: ["B I", "I E"] }, st: { H: "c!", K: "c!", I: "d", E: "d", "D C-": "d", t2: "-c", t3: "d", t4: "d" }, o: { M: [0.8, 1], H: [0, -1], K: [0.2, 1], I: [0.2, 1], E: [1, 0.5], C: [1, -0.5] } }),
    h18: () => ({ p: { A: [-1.2, 3], B: [-2.5, 0], C: [3.1, 0], M: [0.3, 0], D: [1.8, -3], H: [-0.8, 0], K: [1.4, 0], I: [0.95, 1.5], E: [4.4, 3] }, l: ["A B", "A C", "B C", "A D", "D C", "C E", "B E", "A H", "D K"], t: { 1: ["A M", "M D"], 2: ["B M", "M C"], 3: ["A I", "I C"], 4: ["B I", "I E"] }, st: { H: "b!", K: "b!", I: "c", E: "c", t2: "-b", t3: "c", t4: "c" }, o: { M: [0.4, 1], H: [0, -1], K: [0.3, 1], I: [0.2, 1], E: [1, 0.5], C: [1, -0.5] } }),
    h9: () => { const u = 2.6, w = u / tan(60); return { p: { A: [-1, u], H: [-1, 0], C: [2, u], D: [2 + w, 0], E: [2 - w, 0], a: [-2.4, u], b: [5.2, u], c: [-2.4, 0], d: [5.2, 0], e: [-1, 3.5], f: [-1, -0.8], g: [2 - 0.9 / tan(60), 3.5], h: [2 + 3.4 / tan(60), -0.8], t: [2 - 3.4 / tan(60), -0.8] }, l: ["a b", "c d", "e f", "g h", "C t-"], r: [["C", "A", "e"], ["D", "H", "A"]], g: [["d", "D", "C", "120°"]], e: [["a", "C", "E", 1], ["E", "C", "D", 1]], n: [[-2.3, u + 0.25, "a"], [5.1, u + 0.25, "a’"], [-2.3, 0.25, "b"], [5.1, 0.25, "b’"], [1.2, 3.5, "c"], [4.3, -0.75, "c’"], [2 - 3.4 / tan(60) - 0.25, -0.65, "t", "c"], [2 + w + 0.42, 0.2, "", "z"]], st: { E: "c", t: "c" }, o: { A: [-0.8, 1], H: [-0.8, 1], C: [0.8, 1], D: [-0.8, -1], E: [0.5, -1] } }; },
    h10: () => ({ p: { A: [0, 2.5], B: [2.5 / tan(72), 0], a: [-2.6, 2.5], b: [3.4, 2.5], c: [-2.6, 0], d: [3.4, 0], e: [-1.1 / tan(72), 3.6], f: [3.6 / tan(72), -1.1] }, l: ["a b", "c d", "e f"], g: [["b", "A", "B", "1"], ["b", "A", "e", "2"], ["a", "A", "e", "3"], ["a", "A", "B", "4"], ["d", "B", "f", "1"], ["d", "B", "A", "2"], ["c", "B", "A", "3"], ["c", "B", "f", "4"]], n: [[-2.4, 2.75, "a"], [-2.4, 0.25, "b"], [-0.6, 3.5, "c"]], o: { A: [-2.2, -0.9], B: [-2.2, -0.9] } }),
    h12: () => ({ p: { D: [0, 3], M: [-1.9, 0], N: [1.9, 0], H: [0, 0] }, l: ["D M", "D N", "M N", "D H"], t: { 1: ["D M", "D N"] }, e: [["M", "D", "H", 1], ["H", "D", "N", 1]], o: { H: [0, -1] } }),
    h12c: () => ({ p: { D: [0, 3], M: [-3 / tan(60), 0], N: [3 / tan(60), 0] }, l: ["D M", "D N", "M N"], t: { 1: ["D M", "D N"] }, g: [["M", "D", "N", "60°"], ["N", "M", "D", "?"]] }),
    h14: () => { const h = 1.2 * tan(60); return { p: { A: [0, 0], B: [-1.2, -h], C: [1.2, -h], E: [-2.6, 0], F: [2.6, 0], x: [-1, tan(60)] }, l: ["x C", "A B", "B C", "E A", "A F-"], g: [["A", "B", "C", "60°"], ["x", "A", "B", "120°", -11], ["C", "A", "F", "60°"]], e: [], n: [[-1.25, 1.7, "x"]], st: { F: "c" }, o: { A: [0.8, 1], E: [0, -1], F: [0, -1] } }; },
    h17: () => { const u = 2.6, w = u / tan(60); return { p: { A: [w, u], B: [0, 0], K: [-w, u], a: [-3, u], b: [5.6, u], c: [-3, 0], d: [5.6, 0], e: [3.6 / tan(60), 3.6], f: [-0.6, -1.04], g: [4.4, 3.6], h: [4.4, -1], i: [4.4, u], j: [4.4, 0] }, l: ["a b", "c d", "e f", "g h", "B K-"], r: [["b", "i", "g"]], g: [["b", "A", "e", "1"], ["d", "B", "A", "1"], ["c", "B", "f", "2"]], e: [["c", "B", "K", 1], ["K", "B", "A", 1]], n: [[-2.8, u + 0.25, "x"], [5.4, u + 0.25, "y"], [-2.8, 0.25, "m"], [5.4, 0.25, "n"], [1.8, 3.55, "e"], [-0.85, -0.9, "f"], [4.15, 3.5, "z"], [4.15, -0.9, "t"]], cung: 1, st: { K: "c" }, o: { A: [0.7, -1], B: [0.7, -1], K: [0, 1] } }; }
  };
  const draw = (f, stage = "", alt = "Hình vẽ của bài") => {
    const st = f.st || {}, seen = key => { const s = st[key]; return !s || (s[0] === "-" ? stage < s[1] : s[1] === "!" ? stage === s[0] : stage >= s); };
    const has = (...names) => names.every(seen), ends = item => item.replace("-", "").split(" ");
    const notesIn = (f.n || []).filter(q => q[2] && (!q[3] || stage >= q[3]));
    const all = [...Object.keys(f.p).filter(seen).map(k => f.p[k]), ...notesIn], xs = all.map(q => q[0]), ys = all.map(q => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((f.rong || 310) / (x1 - x0), (f.cao || 215) / (y1 - y0 || 1)), W = 360, h = Math.round((y1 - y0) * k + 50);
    const left = (W - (x1 - x0) * k) / 2, sx = v => +(left + (v - x0) * k).toFixed(1), sy = v => +(25 + (y1 - v) * k).toFixed(1);
    const S = q => [sx(q[0]), sy(q[1])], pt = name => S(f.p[name]);
    const unit = (from, to) => { const l = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1; return [(to[0] - from[0]) / l, (to[1] - from[1]) / l]; };
    const text = (x, y, s, c = "#1f2348", z = 15, st = "") => `<text x="${x.toFixed(1)}" y="${(y + z * 0.35).toFixed(1)}" text-anchor="middle" font-size="${z}" font-weight="700" fill="${c}" ${st}>${s}</text>`;
    const lines = f.l.filter(item => has(item, ...ends(item))).map(item => { const [a, b] = ends(item).map(pt); return `<path d="M${a}L${b}" stroke="#4f46e5" stroke-width="2.2" fill="none" ${item.endsWith("-") ? 'stroke-dasharray="6 5"' : ""}/>`; }).join("");
    const rights = (f.r || []).filter(q => has(...q)).map(([a, v, b]) => { const o = pt(v), u = unit(o, pt(a)), w = unit(o, pt(b)), s = 10; return `<path d="M${o[0] + u[0] * s} ${o[1] + u[1] * s}L${o[0] + (u[0] + w[0]) * s} ${o[1] + (u[1] + w[1]) * s}L${o[0] + w[0] * s} ${o[1] + w[1] * s}" stroke="#0b7a5a" stroke-width="1.8" fill="none"/>`; }).join("");
    const cung = (o, u, w, s, c) => { const sweep = u[0] * w[1] - u[1] * w[0] > 0 ? 1 : 0; return `<path d="M${(o[0] + u[0] * s).toFixed(1)} ${(o[1] + u[1] * s).toFixed(1)}A${s} ${s} 0 0 ${sweep} ${(o[0] + w[0] * s).toFixed(1)} ${(o[1] + w[1] * s).toFixed(1)}" stroke="${c}" stroke-width="2" fill="none"/>`; };
    const angles = (f.g || []).filter(q => has(q[0], q[1], q[2])).map(([a, v, b, label, lift = 0, xa = 0]) => {
      const o = pt(v), u = unit(o, pt(a)), w = unit(o, pt(b)), big = !/^\d$/.test(label), s = big ? 20 : 12;
      const m = unit([0, 0], [u[0] + w[0], u[1] + w[1]]), far = xa || (big ? 34 + Math.max(0, label.length - 4) * 3 : f.cung ? 23 : 21);
      return (big || f.cung ? cung(o, u, w, s, "#be123c") : "") + text(o[0] + m[0] * far, o[1] + m[1] * far + lift, label, "#be123c", big ? 13 : 12);
    }).join("");
    const equal = (f.e || []).filter(q => has(q[0], q[1], q[2])).map(([a, v, b, n = 1]) => { const o = pt(v), u = unit(o, pt(a)), w = unit(o, pt(b)); return Array.from({ length: n }, (_, i) => cung(o, u, w, 24 + i * 4, "#c2410c")).join(""); }).join("");
    const ticks = Object.entries(f.t || {}).filter(([n]) => seen("t" + n)).map(([n, segs]) => segs.filter(s => has(...ends(s))).map(s => { const [a, b] = ends(s).map(pt), u = unit(a, b); return Array.from({ length: +n }, (_, i) => { const off = (i - (n - 1) / 2) * 5, x = (a[0] + b[0]) / 2 + u[0] * off, y = (a[1] + b[1]) / 2 + u[1] * off; return `<path d="M${(x - u[1] * 6).toFixed(1)} ${(y + u[0] * 6).toFixed(1)}L${(x + u[1] * 6).toFixed(1)} ${(y - u[0] * 6).toFixed(1)}" stroke="#c2410c" stroke-width="2.2"/>`; }).join(""); }).join("")).join("");
    const lengths = (f.d || []).filter(q => has(q[0], q[1])).map(([a, b, label, side = 1, gap = 0]) => { const A = pt(a), B = pt(b), u = unit(A, B), g = side * (gap || 13 + Math.abs(u[1]) * label.length * 2.6); return text((A[0] + B[0]) / 2 + u[1] * g, (A[1] + B[1]) / 2 - u[0] * g, label, "#0b7a5a", 13.5); }).join("");
    const named = Object.keys(f.p).filter(name => /^[A-Z]$/.test(name) && seen(name)), mid = named.map(pt).reduce((a, q) => [a[0] + q[0] / named.length, a[1] + q[1] / named.length], [0, 0]);
    const dots = named.map(name => { const q = pt(name), o = f.o?.[name], d = o ? [o[0], -o[1]] : unit(mid, q); return `<circle cx="${q[0]}" cy="${q[1]}" r="3.5" fill="#be123c"/>` + text(q[0] + d[0] * 14, q[1] + d[1] * 14, name); }).join("");
    const notes = notesIn.map(q => text(...S(q), q[2], "#4f46e5", 14, 'font-style="italic"')).join("");
    return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${alt}">${f.nen ? f.nen(S, k) : ""}${lines}${rights}${equal}${ticks}${angles}${lengths}${dots}${notes}</svg>`;
  };
  const figure = (key, alt) => {
    const [name, stage = ""] = String(key).split(":");
    return shapes[name] ? draw(shapes[name](), stage, alt) : window.NemHinh?.bai(name) || "";
  };

  // Phân số, căn, số mũ và chỉ số dạng phức tạp mà bộ định dạng chung chưa xử lí.
  const rich = (value, format) => {
    // Số nguyên từ 5 chữ số trở lên tách nhóm ba chữ số cho dễ đọc: 1 250 000.
    let s = format(String(value).replace(/(^|[^\d,.])(\d{5,})(?![\d,])/g, (_, before, n) => before + n.replace(/\B(?=(\d{3})+$)/g, "\u00a0")));
    s = s.replace(/\^\{([^{}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^{}]*)\}/g, "<sub>$1</sub>");
    s = s.replace(/√\{([^{}]*)\}/g, (_, inner) => format("√7").replace(/7(?=<\/span><\/span>$)/, inner));
    return s.replace(/\[\[(.*?)\/\/(.*?)\]\]/g, '<span class="math-frac"><span class="frac-num">$1</span><span class="frac-den">$2</span></span>');
  };

  window.NEM_BAI_TAP = list;
  window.NemBaiTap = { figure, draw, rich, shapes, foot };
})();
