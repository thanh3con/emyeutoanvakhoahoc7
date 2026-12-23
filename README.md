# Nem khám phá 7 · Toán & Khoa học tự nhiên (PWA)

Ứng dụng web học Toán 7 và Khoa học tự nhiên 7 (bám sát bộ sách *Kết nối tri thức với cuộc sống*), hỗ trợ dùng ngoại tuyến (PWA) trên máy tính, iPad và điện thoại.

## Nội dung chính
- **20 bài học tương tác** (10 bài Toán 7 + 10 bài KHTN 7) kèm hình vẽ SVG có chiều sâu, thẻ kiến thức trọng tâm và ví dụ minh họa từng bước.
- **Học lại từ đầu**: mỗi chủ đề có lý thuyết theo từng bài SGK (37 bài Toán, 42 bài KHTN), giải thích đơn giản, 140 ví dụ giải từng bước, câu tự thử, lỗi hay gặp và 33 hình (các tệp `ly-thuyet*`).
- **Cách làm từng dạng bài** (Toán, 43 dạng) và **bài tập tự luận có lời giải từng bước** theo đề cuối học kì 1, có hình vẽ (`ly-thuyet-toan-dang-bai.js`, `ly-thuyet-toan-bai-tap.js`).
- **Gặp ở đâu trong đời sống?** (48 tình huống) và **Thử làm ở nhà** (21 thí nghiệm an toàn) cho 10 chủ đề KHTN (`ly-thuyet-khtn-thuc-te.js`).
- **1120 câu hỏi luyện tập** (mỗi bài từ 47 câu trở lên) + **15 đề ôn** trộn mới mỗi lượt + **16 đề kiểm tra theo giai đoạn** (giữa và cuối mỗi học kì, Toán và KHTN, mỗi giai đoạn 2 đề cố định, tệp `stage-exams.js`).
- **Trộn vị trí đáp án mỗi lượt làm bài**: câu chọn một đáp án được chia đều giữa A, B, C, D; câu chọn nhiều được trộn ngẫu nhiên; câu Đúng/Sai giữ nguyên thứ tự.
- **Biểu diễn toán học chuẩn SGK**: phân số tử trên – mẫu dưới, dấu căn có nét móc và gạch ngang trên toàn bộ biểu thức dưới căn.
- **Bảng tuần hoàn 118 nguyên tố hóa học** tương tác (tìm kiếm, lọc nhóm, chế độ 20 nguyên tố trọng tâm lớp 7).
- **Mẹo & trò chơi nhỏ gắn với kiến thức nền**: 4 trò chơi tương tác cho cả 2 môn (Đua tính nhẩm nhanh, Hố đen Kaprekar 6174, Ghép cặp Nguyên tố hóa học, Phòng lab Tốc độ & Tiếng vang), 14 câu chuyện vui, 18 mẹo giải nhanh & đố vui, 12 tình huống thực tế và 14 thẻ gỡ rối.
- **Giao diện bản đồ phiêu lưu** (`giao-dien.css`, `giao-dien.js`): mỗi chủ đề là một chặng trên bản đồ, có sao, bậc thám hiểm và Nem đồng hành khi làm bài.
- **Phông chữ Baloo 2 + Nunito** đi kèm trong `assets/fonts`, dùng được khi không có mạng, và **âm thanh giọng nói “chính xác” / “chưa đúng rồi”** áp dụng cho toàn bộ câu hỏi và trò chơi.

## Cách đưa lên GitHub & bật GitHub Pages
1. Chuẩn bị các tệp của app: `index.html`, tất cả tệp `.css`, `manifest.webmanifest`, `service-worker.js`, tất cả tệp `.js` và thư mục `assets/`. Không tải lên `tham khảo`, `nâng cấp` và `sao lưu` (tệp `nem-kham-pha-7-github.zip` là bản cũ, chưa trộn đáp án).
2. Tạo một repository mới trên GitHub (ví dụ `nem-kham-pha-7`), chọn **Public**.
3. Tải các tệp ở bước 1 và thư mục `assets/` lên nhánh `main` (kéo thả trực tiếp bằng **Add file → Upload files** trên web GitHub hoặc dùng `git push`).
4. Vào **Settings → Pages → Build and deployment**:
   - **Source**: chọn `Deploy from a branch`
   - **Branch**: chọn `main` và thư mục `/ (root)` → bấm **Save**.
5. Chờ khoảng 1–2 phút, mở đường dẫn `https://<ten-tai-khoan>.github.io/<ten-repo>/` để chạy ứng dụng và cài lên màn hình chính điện thoại/iPad.

## Chạy thử cục bộ trên máy tính
```bash
python3 -m http.server 8000
```
Sau đó mở `http://localhost:8000`.

## Phạm vi và nguồn tham khảo

Mạch chủ đề được đối chiếu với SGK Toán 7, SGK và sách bài tập Khoa học tự nhiên 7 trong `tham khảo`. Hai tệp Word về liên kết tham khảo được dùng để định hướng nguồn bài tập và slide. Nguồn trực tuyến gồm mục lục [Toán 7 Kết nối tri thức](https://loigiaihay.com/sgk-toan-7-ket-noi-tri-thuc-c807.html), [Khoa học tự nhiên 7 Kết nối tri thức](https://loigiaihay.com/giai-khoa-hoc-tu-nhien-7-ket-noi-tri-thuc-a110338.html), học liệu Toán 7 trên [ToanMath](https://thcs.toanmath.com/2024/10/tai-lieu-hoc-tap-mon-toan-7-bo-sach-ket-noi-tri-thuc-voi-cuoc-song.html) và nội dung đo tốc độ trên [VietJack](https://vietjack.com/khoa-hoc-tu-nhien-7-kn/khtn-lop-7-trang-51.jsp).

Câu hỏi, phần nhắc nhanh và hình minh họa được biên soạn riêng, không chép nguyên văn bài tập trong sách. Đây là học liệu ôn tập; giáo viên nên rà soát đáp án, thuật ngữ và mức độ theo tiến độ dạy học trước khi dùng làm đánh giá chính thức.
