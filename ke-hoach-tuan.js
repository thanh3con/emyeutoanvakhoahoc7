/* Kế hoạch dạy theo tuần, lớp 7. Sửa số tuần ở đây nếu trường dạy khác hẳn; lệch ít tuần thì chỉnh ngay trong app.
   Mỗi dòng: [mã chặng, tên ngắn, tuần bắt đầu, tuần kết thúc]. Tuần 1 đến 18 là học kì I, 19 đến 35 là học kì II.
   Toán: đổi từ số tiết mỗi chương (4 tiết một tuần), dạy lần lượt theo sách. KHTN: theo số tiết khi dạy lần lượt
   Hóa, Lí, Sinh. Tiếng Anh: theo bảng tuần 3 tiết một tuần của Global Success. Đây là kế hoạch mẫu, không phải lịch của trường. */
window.KE_HOACH = {
  app: "nem-kham-pha-7", tienTo: "nem-kham-pha-7-", khoa: "nem-kham-pha-7-lich-v1", khoaChinh: "nem-kham-pha-7-progress-v1",
  mon: {
    math: { ten: "Toán", bai: [
      ["m-rational", "Số hữu tỉ", 1, 4], ["m-real", "Số thực", 4, 6], ["m-parallel", "Góc, đường thẳng song song", 7, 9], ["m-congruent", "Tam giác bằng nhau", 10, 13], ["m-data", "Thu thập, biểu diễn dữ liệu", 14, 17],
      ["m-ratio", "Tỉ lệ thức, đại lượng tỉ lệ", 19, 21], ["m-algebra", "Biểu thức đại số, đa thức", 22, 25], ["m-probability", "Biến cố và xác suất", 26, 27], ["m-triangle", "Quan hệ trong tam giác", 28, 30], ["m-solid", "Hình khối thực tiễn", 31, 34]
    ] },
    science: { ten: "KHTN", bai: [
      ["s-methods", "Phương pháp tìm hiểu tự nhiên", 1, 2], ["s-atoms", "Nguyên tử, nguyên tố", 3, 6], ["s-molecules", "Phân tử, liên kết", 7, 9], ["s-speed", "Tốc độ", 10, 12], ["s-sound", "Âm thanh", 13, 14], ["s-light", "Ánh sáng", 15, 17],
      ["s-magnet", "Từ", 19, 20], ["s-photosynthesis", "Quang hợp, hô hấp", 21, 25], ["s-water", "Trao đổi nước, dinh dưỡng", 26, 29], ["s-living", "Cảm ứng, sinh trưởng, sinh sản", 30, 34]
    ] },
    english: { ten: "Tiếng Anh", bai: [
      ["e-hobbies", "Unit 1", 1, 3], ["e-health", "Unit 2", 3, 5], ["e-community", "Unit 3", 5, 7], ["e-music", "Unit 4", 9, 11], ["e-food", "Unit 5", 11, 13], ["e-school", "Unit 6", 14, 17],
      ["e-traffic", "Unit 7", 19, 20], ["e-films", "Unit 8", 20, 22], ["e-festivals", "Unit 9", 22, 24], ["e-energy", "Unit 10", 26, 28], ["e-travel", "Unit 11", 28, 30], ["e-countries", "Unit 12", 31, 33]
    ] }
  }
};
