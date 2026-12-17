# Nem khám phá 7 · Toán & Khoa học tự nhiên (PWA)

Ứng dụng web học Toán 7 và Khoa học tự nhiên 7 (bám sát bộ sách *Kết nối tri thức với cuộc sống*), hỗ trợ dùng ngoại tuyến (PWA) trên máy tính, iPad và điện thoại.

## Nội dung chính
- **20 bài học tương tác** (10 bài Toán 7 + 10 bài KHTN 7) kèm hình vẽ SVG có chiều sâu, thẻ kiến thức trọng tâm và ví dụ minh họa từng bước.
- **800 câu hỏi luyện tập** (đúng **40 câu/bài** ở tất cả 20 bài) + **15 đề kiểm tra** trộn cân bằng.
- **Biểu diễn toán học chuẩn SGK**: phân số tử trên – mẫu dưới, dấu căn có nét móc và gạch ngang trên toàn bộ biểu thức dưới căn.
- **Bảng tuần hoàn 118 nguyên tố hóa học** tương tác (tìm kiếm, lọc nhóm, chế độ 20 nguyên tố trọng tâm lớp 7).
- **Mẹo & trò chơi nhỏ gắn với kiến thức nền**: 4 trò chơi tương tác cho cả 2 môn (Đua tính nhẩm nhanh, Hố đen Kaprekar 6174, Ghép cặp Nguyên tố hóa học, Phòng lab Tốc độ & Tiếng vang), 14 câu chuyện vui, 18 mẹo giải nhanh & đố vui, 12 tình huống thực tế và 14 thẻ gỡ rối.
- **Phông chữ Poppins + Open Sans** dễ nhìn và **âm thanh giọng nói “chính xác” / “chưa đúng rồi”** áp dụng cho toàn bộ câu hỏi và trò chơi.

## Cách đưa lên GitHub & bật GitHub Pages
1. Giải nén tệp `nem-kham-pha-7-github.zip` (toàn bộ tệp nằm gọn ở thư mục gốc, có sẵn `.nojekyll`).
2. Tạo một repository mới trên GitHub (ví dụ `nem-kham-pha-7`), chọn **Public**.
3. Tải toàn bộ tệp và thư mục `assets/` lên nhánh `main` (kéo thả trực tiếp bằng **Add file → Upload files** trên web GitHub hoặc dùng `git push`).
4. Vào **Settings → Pages → Build and deployment**:
   - **Source**: chọn `Deploy from a branch`
   - **Branch**: chọn `main` và thư mục `/ (root)` → bấm **Save**.
5. Chờ khoảng 1–2 phút, mở đường dẫn `https://<ten-tai-khoan>.github.io/<ten-repo>/` để chạy ứng dụng và cài lên màn hình chính điện thoại/iPad.

## Chạy thử cục bộ trên máy tính
```bash
python3 -m http.server 8000
```
Sau đó mở `http://localhost:8000`.
