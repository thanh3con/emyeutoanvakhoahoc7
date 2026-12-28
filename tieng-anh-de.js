/* Đề Tiếng Anh. Mỗi lượt tự trộn câu mới: nghe, từ vựng, ngữ pháp, viết câu, cuối đề là bài đọc.
   passages: số bài đọc; listening: số câu nghe. */
(() => {
  "use strict";
  const ids = window.NEM_TIENG_ANH.units.map(unit => unit.id);
  const exam = (id, title, count, from, to, category, description, extra = {}) => window.GRADE7.exams.push({
    id: `english-${id}`, title: `Tiếng Anh · ${title}`, duration: `${count} câu`, count, description,
    subjectIds: ["english"], unitIds: ids.slice(from - 1, to), category, english: true, listening: 3, passages: 1, ...extra
  });
  exam("daily", "Ôn hằng ngày", 15, 1, 12, "Ôn hằng ngày", "Mỗi lượt 15 câu trộn từ các Unit lớp đã học.", { listening: 2, passages: 0 });
  exam("gk1", "Giữa học kì I", 25, 1, 3, "Kiểm tra giữa học kì I", "Unit 1 đến 3: sở thích, sức khỏe, cộng đồng. Hiện tại đơn, câu đơn, quá khứ đơn.", { stage: "gk1" });
  exam("ck1", "Cuối học kì I", 30, 1, 6, "Kiểm tra cuối học kì I", "Unit 1 đến 6, cả học kì I. Có một bài đọc và ba câu nghe.", { stage: "ck1" });
  exam("gk2", "Giữa học kì II", 25, 7, 9, "Kiểm tra giữa học kì II", "Unit 7 đến 9: giao thông, phim ảnh, lễ hội. Should, although, however, câu hỏi Yes/No.", { stage: "gk2" });
  exam("ck2", "Cuối học kì II", 30, 7, 12, "Kiểm tra cuối học kì II", "Unit 7 đến 12, cả học kì II. Có một bài đọc và ba câu nghe.", { stage: "ck2" });
  exam("reading", "Luyện đọc hiểu", 12, 1, 12, "Theo kĩ năng", "Chỉ gồm bài đọc và câu hỏi về bài đọc.", { listening: 0, passages: 3, levels: ["Vận dụng cao"], onlyReading: true });
  exam("writing", "Luyện viết câu", 20, 1, 12, "Theo kĩ năng", "Gõ dạng đúng của từ và sắp xếp từ thành câu.", { listening: 0, passages: 0, types: ["text", "order"] });
  exam("tenses", "Các thì lớp 7", 20, 1, 12, "Theo kĩ năng", "Hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, tương lai đơn, trộn lẫn.", { listening: 0, passages: 0, tense: true });
  exam("challenge", "Thử thách nâng cao", 25, 1, 12, "Nâng cao", "Câu vận dụng và vận dụng cao của các Unit đã học.", { listening: 0, passages: 2, levels: ["Vận dụng", "Vận dụng cao"] });
})();
