# Nem khám phá 7 · Toán, Khoa học tự nhiên & Tiếng Anh (PWA)

Ứng dụng web học Toán 7 và Khoa học tự nhiên 7 (bám sát bộ sách *Kết nối tri thức với cuộc sống*), hỗ trợ dùng ngoại tuyến (PWA) trên máy tính, iPad và điện thoại.

## Nội dung chính
- **Tiếng Anh 7** (12 Unit, theo thứ tự sách Global Success, các tệp `tieng-anh*`): 264 từ vựng có phiên âm và ví dụ, phát âm, ngữ pháp, 12 sơ đồ tư duy, 606 câu luyện theo 4 bậc từ dễ đến khó (chọn đáp án, đúng/sai, nghe, gõ từ, sắp xếp câu, ghép cặp, đọc hiểu), 9 đề ôn và kiểm tra, 30 truyện song ngữ viết liền mạch, trang 13 thì có bộ chia thử, bảng 117 động từ bất quy tắc, từ điển Anh Việt khoảng 60.000 từ (5.000 mục tự soạn và kho mở rộng), 40 chủ đề, 469 cụm từ hay đi cùng nhau, dùng khi mất mạng.
- **Luyện dịch Anh Việt** (`tieng-anh-dich.js`): 144 câu dịch hai chiều và 12 đoạn văn theo 12 Unit. Câu Việt sang Anh được chấm theo nhiều cách viết đúng; câu Anh sang Việt được dò đủ ý; đoạn văn thì tự so với bản mẫu. Thêm cách viết đúng bằng dấu `[a|b]` trong tệp này.
- **Giọng đọc**: mọi chỗ đọc thành tiếng dùng chung hàm `speak` trong `tieng-anh.js`, ưu tiên giọng nữ có sẵn trên máy. Đổi giọng ở mục “Giọng đọc” cuối trang Từ điển và Luyện dịch.
  - Từ vựng, ngữ pháp, sơ đồ: `tieng-anh-data.js`; câu hỏi: `tieng-anh-cau-hoi.js`, `tieng-anh-cau-hoi-them.js`; các thì: `tieng-anh-thi.js`; động từ bất quy tắc: `tieng-anh-dong-tu.js`; đề: `tieng-anh-de.js`; truyện và hình: `tieng-anh-truyen.js`, `tieng-anh-truyen-them.js`, `tieng-anh-hinh.js`; từ điển: `tieng-anh-tu-dien.js`, chủ đề và cụm từ: `tieng-anh-chu-de.js`, kho mở rộng: `tieng-anh-kho.js` và thư mục `tu-dien` (dữ liệu mở, giấy phép riêng ở `tu-dien/GIAY-PHEP.txt`); hiển thị: `tieng-anh.js`, `tieng-anh.css`.
  - Tiến độ theo bậc nằm ở `englishLevels` trong tiến độ chung; sổ từ và truyện đã đọc lưu ở khóa riêng `nem-kham-pha-7-tieng-anh-v1`.
  - Nút nghe dùng giọng đọc có sẵn của máy. Phiên âm lấy từ Britfone và ipa-dict (giấy phép MIT, xem `GIAY-PHEP-TU-DIEN.txt`); nghĩa tiếng Việt, truyện và bài tập tự soạn.
- **20 bài học tương tác** (10 bài Toán 7 + 10 bài KHTN 7) kèm hình vẽ SVG có chiều sâu, thẻ kiến thức trọng tâm và ví dụ minh họa từng bước.
- **Học lại từ đầu**: mỗi chủ đề có lý thuyết theo từng bài SGK (37 bài Toán, 42 bài KHTN), giải thích đơn giản, 140 ví dụ giải từng bước, câu tự thử, lỗi hay gặp và 33 hình (các tệp `ly-thuyet*`).
- **Cách làm từng dạng bài** (Toán, 43 dạng) và **bài tập tự luận có lời giải từng bước** theo đề cuối học kì 1, có hình vẽ (`ly-thuyet-toan-dang-bai.js`, `ly-thuyet-toan-bai-tap.js`).
- **Gặp ở đâu trong đời sống?** (48 tình huống) cho 10 chủ đề KHTN (`ly-thuyet-khtn-thuc-te.js`).
- **Đầu trang chung** (`giao-dien.js`, hàm `dress`, và khối "Cảnh mở đầu" trong `giao-dien.css`): mọi trang bên trong mở đầu bằng cùng bầu trời, đồi và biểu tượng tròn như trang chủ. Màu đất và hình của từng trang nằm ở bảng `LANDS`; trang mới chỉ cần thêm một dòng vào đó và dùng lớp đầu trang có trong `HEADS`.
- **Thí nghiệm vui ở nhà** (`thi-nghiem.js`, `thi-nghiem-hinh.js`, `thi-nghiem.css`): trang riêng gồm 21 thí nghiệm KHTN an toàn, có hình, bộ lọc, đánh dấu đã làm (khóa `nem-kham-pha-7-thi-nghiem-v1`). Nội dung nằm ở trường `home` trong `ly-thuyet-khtn-thuc-te.js`.
- **Sơ đồ tư duy** (`so-do-tu-duy-data.js`, `so-do-tu-duy.js`, `so-do-tu-duy.css`): 21 sơ đồ tóm tắt lý thuyết Toán và KHTN, hình vẽ nét vector, chế độ che để tự nhớ; riêng Giá trị tuyệt đối có trục số kéo được và 10 dạng bài có lời giải.
- **1120 câu hỏi luyện tập** (mỗi bài từ 47 câu trở lên) + **15 đề ôn** trộn mới mỗi lượt + **16 đề kiểm tra theo giai đoạn** (giữa và cuối mỗi học kì, Toán và KHTN, mỗi giai đoạn 2 đề cố định, tệp `stage-exams.js`).
- **Trộn vị trí đáp án mỗi lượt làm bài**: câu chọn một đáp án được chia đều giữa A, B, C, D; câu chọn nhiều được trộn ngẫu nhiên; câu Đúng/Sai giữ nguyên thứ tự.
- **Biểu diễn toán học chuẩn SGK**: phân số tử trên – mẫu dưới, dấu căn có nét móc và gạch ngang trên toàn bộ biểu thức dưới căn.
- **Bảng tuần hoàn 118 nguyên tố hóa học** tương tác (tìm kiếm, lọc nhóm, chế độ 20 nguyên tố trọng tâm lớp 7).
- **Mẹo và đố vui cho cả ba môn**: 7 trò chơi (Đua tính nhẩm nhanh, Hố đen Kaprekar 6174, Ghép cặp Nguyên tố, Phòng lab Tốc độ & Âm, Thật hay bịa, Thám tử bắt lỗi, Xếp chữ bí mật), 36 câu chuyện, 80 mẹo và câu đố, 30 tình huống thực tế, 41 thẻ gỡ rối. Nội dung ở `fun-hub.js`, ba trò chơi mới ở `tro-choi-ba-mon.js`.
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

## Âm thanh

- `assets/chinh-xac.mp3`, `assets/chua-dung-roi.mp3`: tiếng khi trả lời đúng, sai.
- `assets/nhac-suy-nghi.mp3`: nhạc nền khi suy nghĩ câu hỏi, bật tắt bằng nút "Nhạc nền" ở trang làm bài (`nhac-nen.js`, `nhac-nen.css`).
- Muốn đổi tiếng: thay tệp cùng tên, rồi tăng số CACHE trong `service-worker.js`.

## Lịch học và bài hôm nay

- `ke-hoach-tuan.js`: tuần học của từng chặng. Tuần 1 đến 18 là học kì I, 19 đến 35 là học kì II. Trường dạy khác hẳn thì sửa số tuần ở đây; lệch ít tuần thì bố mẹ chỉnh ngay trong app, nút "Chỉnh lịch, sao lưu".
- `lich-hoc.js`, `lich-hoc.css`: tính tuần học, chọn 9 câu mỗi ngày, hẹn câu sai quay lại (1, 3, 7, 21 ngày), chuỗi ngày (mỗi tuần được nghỉ 2 ngày, Tết không tính), lưu và khôi phục tiến độ. Hai tệp này dùng chung cho app lớp 3 và lớp 7, sửa một bên thì chép sang bên kia.
- Kế hoạch tuần lấy theo kế hoạch dạy học mẫu, một số tuần là ước tính, không phải lịch của trường. Ngày bắt đầu học kì II và ngày nghỉ Tết là mặc định, cần sửa theo thông báo của trường.

## Đấu trường Nem (khu nâng cao)

- `nang-cao-bai.js`: 150 bài (100 Toán, 50 KHTN) và 2 đề. Mỗi dạng có ba tầng Khởi động, Leo núi, Lên đỉnh; giải 3 bài tầng dưới thì mở tầng trên.
- `nang-cao.js`, `nang-cao.css`: cách chấm, gợi ý, tính sao và bài thi. Hai tệp này giống hệt nhau ở app lớp 3 và lớp 7: sửa bên này thì chép sang bên kia.
- Thêm bài: viết vào cuối danh sách của dạng, không chèn giữa và không xóa bài cũ, vì tiến độ lưu theo số thứ tự. Ghi `tu` là tuần lớp học tới kiến thức cần dùng, để bài kì II không hiện trong kì I.
- Sao: 3 sao khi tự giải, bớt 1 cho mỗi gợi ý hoặc mỗi lần chọn sai, ít nhất còn 1. Xem lời giải thì hôm đó không có sao, từ hôm sau làm lại được tối đa 2 sao.
- `do-kho.js`: hạ nhãn các câu dễ từng mang nhãn "Vận dụng" ở kho câu Toán và KHTN.

## Truyện, trùm cuối tuần và trạm thám hiểm

- `phieu-luu.js`, `phieu-luu.css`: phần chạy của truyện dài kì và trùm. Hai tệp này giống hệt nhau ở app lớp 3 và lớp 7: sửa bên này thì chép sang bên kia.
- `phieu-luu-truyen.js`: truyện "Tín hiệu từ trạm số 7", 12 chương, mỗi chương 5 đoạn. Có sẵn đoạn đầu, mỗi ngày học xong Bài hôm nay thì mở thêm một đoạn. Viết thêm chương thì thêm vào cuối, giữ nguyên 5 đoạn mỗi chương. `{ban}` là tên rô-bốt do học sinh đặt.
- `phieu-luu-trum.js`: 22 trùm, mỗi trùm 4 vòng. `tu` là tuần lớp học tới kiến thức cần dùng. Trùm tới vào thứ Sáu và ở lại tới khi có trùm mới. Mỗi vòng 1 sao, vòng cuối 2 sao; sai không mất gì. Lời giải mở khi trùm đã rời đi.
- `tram.js`, `tram.css`: 8 khoang, mỗi khoang 3 cấp, và 28 thẻ nhà khoa học. Cứ 12 sao được 1 linh kiện nhưng sao không bị trừ. Học 2 ngày hoặc hạ 1 trùm thì được chọn 1 thẻ; học sinh tự chọn, không có quay thưởng. Thẻ của học kì II chỉ hiện trong học kì II. Thêm thẻ thì viết ở cuối danh sách.
- Tiến độ nằm ở hai mục `phieuLuu` và `tram`.

## Cập nhật bản cài trên máy

- `cap-nhat.js`: tự thay bản mới khi app ở trang chủ và không ai chạm, có chế độ nhẹ và nhật ký khi iPad tắt app đột ngột. Tệp này giống hệt nhau ở app lớp 3 và lớp 7.
- Sửa tệp nào thì tăng số của `CACHE` trong `service-worker.js`. Mọi tệp ghi trong `FILES` phải có đủ trên web, thiếu một tệp là máy không lên được bản mới.
- Tránh lỗi iPad tự tắt app: không gọi `speechSynthesis.getVoices()` lúc mở app hay trong `voiceschanged`, không đặt hoạt ảnh `infinite` ở trang chủ, chỉ tạo tiếng và tải từ điển khi cần.
- Thư mục `đưa lên github` chứa đúng những tệp khác với bản đang ở trên web. Tải hết lên kho là web thành bản mới.

## Báo cáo tuần cho bố mẹ

- `bao-cao.js`, `bao-cao.css`: sổ ghi hằng ngày (câu đã làm theo từng bài, sao, việc khác) và bảng "Báo cáo tuần cho bố mẹ" mở từ thẻ lịch ở trang chủ. Hai tệp này giống hệt nhau ở app lớp 3 và lớp 7: sửa bên này thì chép sang bên kia.
- Một bài cần từ 5 câu mới được nhận xét; dưới 70% là cần ôn, hơn trước từ 15 điểm phần trăm là tiến bộ. Chỉ nhận xét bài lớp đã học tới trong học kì của tuần đó.
- Sổ nằm ở mục `nhatKy` của tiến độ. Chi tiết giữ 12 tuần, sao theo tuần giữ hơn 2 năm.
