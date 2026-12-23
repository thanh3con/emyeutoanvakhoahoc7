// Ngân hàng bài luyện chứng minh hai tam giác bằng nhau (biên soạn riêng cho app).
// Quy ước viết: {ABC} hiển thị là góc ABC có dấu mũ. Tọa độ dùng để vẽ hình và để kiểm tra từng khẳng định.
// mark (nếu có) là phần kí hiệu vẽ lên hình khi khác claim, để các vạch không chồng nhau.
// claim của mỗi bước: seg = hai cạnh bằng nhau, ang = hai góc bằng nhau, right = các góc vuông, tri = hai tam giác bằng nhau.
(() => {
  "use strict";
  window.GRADE7 = window.GRADE7 || {};

  const foot = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
    return [a[0] + t * dx, a[1] + t * dy];
  };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const along = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  const CASES = {
    ccc: { name: "cạnh – cạnh – cạnh", short: "c.c.c" },
    cgc: { name: "cạnh – góc – cạnh", short: "c.g.c" },
    gcg: { name: "góc – cạnh – góc", short: "g.c.g" },
    haicgv: { name: "hai cạnh góc vuông", short: "hai cạnh góc vuông" },
    cgvgn: { name: "cạnh góc vuông – góc nhọn kề", short: "cạnh góc vuông – góc nhọn kề" },
    chgn: { name: "cạnh huyền – góc nhọn", short: "cạnh huyền – góc nhọn" },
    chcgv: { name: "cạnh huyền – cạnh góc vuông", short: "cạnh huyền – cạnh góc vuông" }
  };

  // Mỗi bước: [id, loại, nội dung, claim, lý do đúng, các lý do sai, gợi ý, giải thích, cần có trước]
  const step = (id, kind, text, claim, reason, wrong, hint, explain, needs = [], mark = claim) => ({ id, kind, text, claim, reason, wrong, hint, explain, needs, mark });
  const xet = (t1, t2) => step("xet", "xet", `Xét Δ${t1} và Δ${t2} có:`, null, "", [], "", "", []);

  const problems = [
    {
      id: "canh-dieu", title: "Chiếc diều", level: 1, caseId: "ccc",
      task: "Tứ giác MNPQ có MN = MQ và PN = PQ (hình chiếc diều). Chứng minh ΔMNP = ΔMQP.",
      given: ["MN = MQ", "PN = PQ"], prove: ["ΔMNP = ΔMQP"],
      points: { M: [180, 28], N: [88, 104], P: [180, 240], Q: [272, 104] },
      labels: { M: [0, -11], N: [-14, 4], P: [0, 19], Q: [14, 4] },
      lines: ["MN", "NP", "PQ", "QM", "MP"], tri: ["MNP", "MQP"],
      marks: [{ seg: ["MN", "MQ"] }, { seg: ["PN", "PQ"] }],
      steps: [
        xet("MNP", "MQP"),
        step("a", "fact", "MN = MQ", { seg: ["MN", "MQ"] }, "giả thiết", ["cạnh chung của hai tam giác", "M là trung điểm của NQ", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đọc lại đề: đề có cho sẵn hai cạnh này bằng nhau không?", "Đề bài cho sẵn MN = MQ, nên lý do là giả thiết.", ["xet"]),
        step("b", "fact", "NP = QP", { seg: ["NP", "QP"] }, "giả thiết", ["P là trung điểm của NQ", "cạnh chung của hai tam giác", "MP là tia phân giác của góc NMQ"], "Tìm hai cạnh cùng có đầu mút P trong đề bài.", "Đề bài cho PN = PQ. Viết NP = QP để đúng thứ tự đỉnh tương ứng.", ["xet"]),
        step("c", "fact", "MP = MP", { seg: ["MP", "MP"] }, "cạnh chung của hai tam giác", ["giả thiết", "M là trung điểm của NQ", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đoạn MP nằm trong tam giác nào?", "MP vừa là cạnh của ΔMNP, vừa là cạnh của ΔMQP.", ["xet"]),
        step("kl", "conclude", "Vậy ΔMNP = ΔMQP", { tri: ["MNP", "MQP"] }, "c.c.c", ["c.g.c", "g.c.g", "cạnh huyền – cạnh góc vuông"], "Đếm xem em đã có mấy cặp cạnh, mấy cặp góc bằng nhau.", "Có đủ ba cặp cạnh bằng nhau nên dùng trường hợp cạnh – cạnh – cạnh.", ["a", "b", "c"])
      ],
      tip: "Từ kết quả này còn suy ra {MNP} = {MQP}, vì đó là hai góc tương ứng."
    },
    {
      id: "hai-doan-cat-nhau", title: "Hai đoạn thẳng cắt nhau", level: 1, caseId: "cgc",
      task: "Hai đoạn thẳng AB và CD cắt nhau tại I, I là trung điểm của mỗi đoạn. Biết A, C, B, D không thẳng hàng. Chứng minh ΔIAC = ΔIBD, rồi suy ra AC = BD.",
      given: ["AB cắt CD tại I", "I là trung điểm của AB", "I là trung điểm của CD"], prove: ["ΔIAC = ΔIBD", "AC = BD"],
      points: { A: [60, 60], B: [300, 210], C: [70, 215], D: [290, 55], I: [180, 135] },
      labels: { A: [-10, -7], B: [12, 14], C: [-12, 14], D: [12, -7], I: [0, -14] },
      lines: ["AB", "CD", "AC", "BD"], tri: ["IAC", "IBD"],
      marks: [{ seg: ["IA", "IB"] }, { seg: ["IC", "ID"] }],
      steps: [
        xet("IAC", "IBD"),
        step("a", "fact", "IA = IB", { seg: ["IA", "IB"] }, "I là trung điểm của AB", ["I là trung điểm của CD", "cạnh chung của hai tam giác", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Điểm I nằm ở đâu trên đoạn AB?", "I là trung điểm của AB nên I chia AB thành hai đoạn bằng nhau IA và IB.", ["xet"]),
        step("b", "fact", "{AIC} = {BID}", { ang: ["AIC", "BID"] }, "hai góc đối đỉnh", ["hai góc so le trong", "hai góc kề bù", "góc chung của hai tam giác"], "Hai góc này có chung đỉnh I và tạo bởi hai đường thẳng cắt nhau.", "IA và IB là hai tia đối nhau, IC và ID cũng vậy, nên hai góc này đối đỉnh.", ["xet"]),
        step("c", "fact", "IC = ID", { seg: ["IC", "ID"] }, "I là trung điểm của CD", ["I là trung điểm của AB", "cạnh chung của hai tam giác", "AB song song với CD"], "Lần này hãy nhìn đoạn CD.", "I là trung điểm của CD nên IC = ID.", ["xet"]),
        step("kl", "conclude", "Vậy ΔIAC = ΔIBD", { tri: ["IAC", "IBD"] }, "c.g.c", ["c.c.c", "g.c.g", "cạnh huyền – góc nhọn"], "Góc {AIC} nằm giữa hai cạnh nào?", "Hai cặp cạnh bằng nhau và góc xen giữa chúng bằng nhau: cạnh – góc – cạnh.", ["a", "b", "c"]),
        step("sr", "corollary", "Suy ra AC = BD", { seg: ["AC", "BD"] }, "hai cạnh tương ứng của hai tam giác bằng nhau", ["giả thiết", "I là trung điểm của mỗi đoạn", "cạnh chung của hai tam giác"], "Em vừa chứng minh được điều gì về hai tam giác?", "Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau.", ["kl"])
      ],
      tip: "Trường hợp c.g.c chỉ dùng được khi góc nằm xen giữa hai cạnh."
    },
    {
      id: "song-song-bang-nhau", title: "Hai cạnh song song", level: 2, caseId: "cgc",
      task: "Tứ giác ABCD có AB ∥ CD và AB = CD. Kẻ đường chéo AC. Chứng minh ΔABC = ΔCDA.",
      given: ["Tứ giác ABCD", "AB ∥ CD", "AB = CD"], prove: ["ΔABC = ΔCDA"],
      points: { A: [105, 55], B: [320, 55], C: [255, 215], D: [40, 215] },
      labels: { A: [-6, -11], B: [8, -11], C: [8, 20], D: [-8, 20] },
      lines: ["AB", "BC", "CD", "DA", "AC"], tri: ["ABC", "CDA"],
      marks: [{ seg: ["AB", "CD"] }],
      steps: [
        step("p", "prep", "Ta có {BAC} = {DCA}", { ang: ["BAC", "DCA"] }, "AB ∥ CD, hai góc so le trong", ["hai góc đối đỉnh", "AC là tia phân giác của góc BAD", "hai góc đồng vị"], "Đường thẳng AC cắt hai đường thẳng song song AB và CD.", "AC cắt hai đường thẳng song song AB, CD; hai góc này nằm bên trong và ở hai phía của AC nên so le trong."),
        xet("ABC", "CDA"),
        step("a", "fact", "AB = CD", { seg: ["AB", "CD"] }, "giả thiết", ["cạnh chung của hai tam giác", "AB song song với CD", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đề bài cho hai điều về AB và CD. Điều nào nói về độ dài?", "Đề bài cho AB = CD. Chỉ biết AB ∥ CD thì chưa đủ để nói hai đoạn bằng nhau.", ["xet"]),
        step("b", "fact", "{BAC} = {DCA}", { ang: ["BAC", "DCA"] }, "chứng minh trên", ["góc chung của hai tam giác", "hai góc đối đỉnh", "hai góc tương ứng của hai tam giác bằng nhau"], "Em đã chỉ ra điều này ở dòng nào rồi?", "Cặp góc này đã được chứng minh ở bước đầu tiên nên chỉ cần ghi “chứng minh trên”.", ["xet", "p"]),
        step("c", "fact", "AC = CA", { seg: ["AC", "CA"] }, "cạnh chung của hai tam giác", ["giả thiết", "hai cạnh tương ứng của hai tam giác bằng nhau", "AB song song với CD"], "Đoạn AC là đường chéo, nó thuộc tam giác nào?", "AC là cạnh của cả hai tam giác.", ["xet"]),
        step("kl", "conclude", "Vậy ΔABC = ΔCDA", { tri: ["ABC", "CDA"] }, "c.g.c", ["c.c.c", "g.c.g", "hai cạnh góc vuông"], "Em có hai cặp cạnh và một cặp góc.", "Góc {BAC} xen giữa AB và AC, góc {DCA} xen giữa CD và CA: cạnh – góc – cạnh.", ["a", "b", "c"])
      ],
      tip: "Thứ tự đỉnh rất quan trọng: A ứng với C, B ứng với D, C ứng với A."
    },
    {
      id: "duong-thang-qua-trung-diem", title: "Đường thẳng qua trung điểm", level: 2, caseId: "gcg",
      task: "Cho O là trung điểm của đoạn thẳng EG. Qua E và G kẻ hai đường thẳng a, b song song với nhau (không trùng với EG). Một đường thẳng khác đi qua O cắt a tại F và cắt b tại H. Chứng minh ΔOEF = ΔOGH.",
      given: ["O là trung điểm của EG", "a ∥ b, E ∈ a, G ∈ b", "Đường thẳng qua O cắt a tại F, cắt b tại H"], prove: ["ΔOEF = ΔOGH"],
      points: { E: [80, 60], F: [245, 60], G: [280, 210], H: [115, 210], O: [180, 135], a1: [30, 60], a2: [330, 60], b1: [30, 210], b2: [330, 210] },
      labels: { E: [-6, -11], F: [8, -11], G: [8, 20], H: [-8, 20], O: [18, 4] },
      names: [["a", 336, 52], ["b", 336, 202]],
      lines: ["EG", "FH"], thin: [["a1", "a2"], ["b1", "b2"]], tri: ["OEF", "OGH"],
      marks: [{ seg: ["OE", "OG"] }],
      steps: [
        step("p", "prep", "Ta có {OEF} = {OGH}", { ang: ["OEF", "OGH"] }, "a ∥ b, hai góc so le trong", ["hai góc đối đỉnh", "hai góc kề bù", "O là trung điểm của EG"], "Đường thẳng EG cắt hai đường thẳng song song a và b.", "EG cắt hai đường thẳng song song a, b tạo ra cặp góc so le trong bằng nhau."),
        xet("OEF", "OGH"),
        step("a", "fact", "{OEF} = {OGH}", { ang: ["OEF", "OGH"] }, "chứng minh trên", ["góc chung của hai tam giác", "hai góc đối đỉnh", "hai góc tương ứng của hai tam giác bằng nhau"], "Xem lại bước đầu tiên của bài.", "Cặp góc này đã có ở bước đầu tiên.", ["xet", "p"]),
        step("b", "fact", "OE = OG", { seg: ["OE", "OG"] }, "O là trung điểm của EG", ["O là trung điểm của FH", "cạnh chung của hai tam giác", "a song song với b"], "Đề bài nói gì về điểm O?", "O là trung điểm của EG nên OE = OG.", ["xet"]),
        step("c", "fact", "{EOF} = {GOH}", { ang: ["EOF", "GOH"] }, "hai góc đối đỉnh", ["hai góc so le trong", "góc chung của hai tam giác", "hai góc kề bù"], "Hai góc này cùng có đỉnh O, là chỗ hai đường thẳng cắt nhau.", "EG và FH cắt nhau tại O nên {EOF} và {GOH} đối đỉnh.", ["xet"]),
        step("kl", "conclude", "Vậy ΔOEF = ΔOGH", { tri: ["OEF", "OGH"] }, "g.c.g", ["c.g.c", "c.c.c", "cạnh huyền – cạnh góc vuông"], "Em có một cặp cạnh và hai cặp góc kề cạnh ấy.", "Cạnh OE có hai góc kề là {OEF} và {EOF}: góc – cạnh – góc.", ["a", "b", "c"])
      ],
      tip: "Ta chưa biết O có là trung điểm của FH hay không. Điều đó chỉ suy ra được sau khi hai tam giác bằng nhau."
    },
    {
      id: "gap-doi-tam-giac-vuong", title: "Lật tam giác vuông", level: 2, caseId: "haicgv",
      task: "Cho tam giác DEF vuông tại D. Trên tia đối của tia DE lấy điểm K sao cho DK = DE. Chứng minh ΔDEF = ΔDKF, rồi suy ra tam giác FEK cân tại F.",
      given: ["ΔDEF, {EDF} = 90°", "K thuộc tia đối của tia DE", "DK = DE"], prove: ["ΔDEF = ΔDKF", "ΔFEK cân tại F"],
      points: { D: [180, 210], E: [70, 210], F: [180, 45], K: [290, 210] },
      labels: { D: [0, 20], E: [-8, 20], F: [0, -11], K: [8, 20] },
      lines: ["EK", "DF", "EF", "KF"], tri: ["DEF", "DKF"],
      marks: [{ seg: ["DE", "DK"] }, { right: ["EDF"] }],
      steps: [
        step("p", "prep", "Ta có {KDF} = 180° − {EDF} = 180° − 90° = 90°", { right: ["KDF"] }, "{EDF} và {KDF} là hai góc kề bù", ["{EDF} và {KDF} là hai góc đối đỉnh", "{EDF} và {KDF} là hai góc so le trong", "tổng ba góc trong một tam giác bằng 180°"], "E, D, K thẳng hàng. Hai góc {EDF} và {KDF} ghép lại thành góc gì?", "DE và DK là hai tia đối nhau nên hai góc này kề bù, tổng bằng 180°."),
        xet("DEF", "DKF"),
        step("a", "fact", "DE = DK", { seg: ["DE", "DK"] }, "giả thiết", ["cạnh chung của hai tam giác", "DF là tia phân giác của góc EFK", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đề bài lấy điểm K thế nào?", "Đề bài lấy K sao cho DK = DE.", ["xet"]),
        step("b", "fact", "{EDF} = {KDF} = 90°", { right: ["EDF", "KDF"], ang: ["EDF", "KDF"] }, "ΔDEF vuông tại D và chứng minh trên", ["hai góc đối đỉnh", "góc chung của hai tam giác", "hai góc so le trong"], "Một góc đề cho, góc kia em vừa tính ở bước đầu.", "{EDF} = 90° do đề bài cho, {KDF} = 90° đã chứng minh ở trên.", ["xet", "p"]),
        step("c", "fact", "DF = DF", { seg: ["DF", "DF"] }, "cạnh chung của hai tam giác", ["giả thiết", "D là trung điểm của EK", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đoạn DF nằm ở đâu so với hai tam giác?", "DF là cạnh góc vuông chung của hai tam giác.", ["xet"]),
        step("kl", "conclude", "Vậy ΔDEF = ΔDKF", { tri: ["DEF", "DKF"] }, "hai cạnh góc vuông", ["cạnh huyền – góc nhọn", "cạnh huyền – cạnh góc vuông", "c.c.c"], "Hai cặp cạnh em có đều kề với góc vuông.", "DE, DF là hai cạnh góc vuông của tam giác này; DK, DF là hai cạnh góc vuông của tam giác kia.", ["a", "b", "c"]),
        step("sr", "corollary", "Suy ra FE = FK, do đó ΔFEK cân tại F", { seg: ["FE", "FK"] }, "hai cạnh tương ứng của hai tam giác bằng nhau", ["giả thiết", "cạnh chung của hai tam giác", "D là trung điểm của EK"], "FE và FK là hai cạnh huyền của hai tam giác vừa xét.", "FE và FK là hai cạnh tương ứng. Tam giác có hai cạnh bằng nhau là tam giác cân.", ["kl"])
      ],
      tip: "“Hai cạnh góc vuông” chính là trường hợp c.g.c với góc xen giữa bằng 90°."
    },
    {
      id: "duong-cao-phan-giac", title: "Đường cao cũng là phân giác", level: 2, caseId: "cgvgn",
      task: "Tam giác MNP có MH vuông góc với NP (H thuộc cạnh NP) và MH cũng là tia phân giác của góc NMP. Chứng minh ΔMHN = ΔMHP, rồi suy ra tam giác MNP cân tại M.",
      given: ["ΔMNP, H ∈ NP", "MH ⊥ NP", "MH là tia phân giác của {NMP}"], prove: ["ΔMHN = ΔMHP", "ΔMNP cân tại M"],
      points: { M: [180, 35], N: [75, 215], P: [285, 215], H: [180, 215] },
      labels: { M: [0, -11], N: [-10, 18], P: [10, 18], H: [0, 20] },
      lines: ["MN", "NP", "PM", "MH"], tri: ["MHN", "MHP"],
      marks: [{ right: ["MHN"] }, { ang: ["NMH", "PMH"] }],
      steps: [
        xet("MHN", "MHP"),
        step("a", "fact", "{MHN} = {MHP} = 90°", { right: ["MHN", "MHP"], ang: ["MHN", "MHP"] }, "MH ⊥ NP", ["MH là tia phân giác của góc NMP", "hai góc đối đỉnh", "hai góc so le trong"], "Góc 90° xuất hiện khi hai đường thẳng có quan hệ gì?", "MH vuông góc với NP tại H nên tạo ra các góc vuông.", ["xet"]),
        step("b", "fact", "MH = MH", { seg: ["MH", "MH"] }, "cạnh chung của hai tam giác", ["giả thiết", "H là trung điểm của NP", "hai cạnh tương ứng của hai tam giác bằng nhau"], "MH thuộc cả hai tam giác.", "MH là cạnh góc vuông chung.", ["xet"]),
        step("c", "fact", "{NMH} = {PMH}", { ang: ["NMH", "PMH"] }, "MH là tia phân giác của góc NMP", ["MH ⊥ NP", "ΔMNP cân tại M", "hai góc đối đỉnh"], "Tia nào chia góc NMP thành hai phần bằng nhau?", "Tia phân giác chia góc thành hai góc bằng nhau. Không được dùng “ΔMNP cân” vì đó là điều phải chứng minh.", ["xet"]),
        step("kl", "conclude", "Vậy ΔMHN = ΔMHP", { tri: ["MHN", "MHP"] }, "cạnh góc vuông – góc nhọn kề", ["cạnh huyền – góc nhọn", "hai cạnh góc vuông", "cạnh huyền – cạnh góc vuông"], "MH là cạnh góc vuông hay cạnh huyền?", "MH là cạnh góc vuông, còn {NMH} và {PMH} là góc nhọn kề cạnh MH.", ["a", "b", "c"]),
        step("sr", "corollary", "Suy ra MN = MP, do đó ΔMNP cân tại M", { seg: ["MN", "MP"] }, "hai cạnh tương ứng của hai tam giác bằng nhau", ["giả thiết", "cạnh chung của hai tam giác", "H là trung điểm của NP"], "Dùng kết quả hai tam giác bằng nhau.", "MN và MP là hai cạnh tương ứng nên bằng nhau.", ["kl"])
      ],
      tip: "Đừng dùng điều cần chứng minh làm lý do. Đây là lỗi hay gặp nhất."
    },
    {
      id: "khoang-cach-hai-canh-ben", title: "Từ trung điểm cạnh đáy", level: 3, caseId: "chgn",
      task: "Cho tam giác PQR cân tại P, M là trung điểm của QR. Kẻ MH ⊥ PQ (H ∈ PQ) và MK ⊥ PR (K ∈ PR). Chứng minh ΔMHQ = ΔMKR, rồi suy ra MH = MK.",
      given: ["ΔPQR cân tại P", "M là trung điểm của QR", "MH ⊥ PQ (H ∈ PQ)", "MK ⊥ PR (K ∈ PR)"], prove: ["ΔMHQ = ΔMKR", "MH = MK"],
      points: (() => { const P = [180, 30], Q = [65, 220], R = [295, 220], M = mid(Q, R); return { P, Q, R, M, H: foot(M, P, Q), K: foot(M, P, R) }; })(),
      labels: { P: [0, -11], Q: [-10, 18], R: [10, 18], M: [0, 20], H: [-14, -3], K: [14, -3] },
      lines: ["PQ", "QR", "RP", "MH", "MK"], tri: ["MHQ", "MKR"],
      marks: [{ seg: ["MQ", "MR"] }, { right: ["MHQ", "MKR"] }],
      steps: [
        xet("MHQ", "MKR"),
        step("a", "fact", "{MHQ} = {MKR} = 90°", { right: ["MHQ", "MKR"], ang: ["MHQ", "MKR"] }, "MH ⊥ PQ, MK ⊥ PR", ["hai góc đối đỉnh", "ΔPQR cân tại P", "M là trung điểm của QR"], "Hãy tìm hai đường vuông góc trong đề.", "MH ⊥ PQ tại H và MK ⊥ PR tại K nên hai góc này đều bằng 90°.", ["xet"]),
        step("b", "fact", "MQ = MR", { seg: ["MQ", "MR"] }, "M là trung điểm của QR", ["ΔPQR cân tại P", "cạnh chung của hai tam giác", "MH ⊥ PQ, MK ⊥ PR"], "M nằm ở đâu trên cạnh QR?", "M là trung điểm của QR. Tam giác cân tại P chỉ cho ngay PQ = PR.", ["xet"]),
        step("c", "fact", "{HQM} = {KRM}", { ang: ["HQM", "KRM"] }, "hai góc ở đáy của ΔPQR cân tại P", ["hai góc đối đỉnh", "hai góc so le trong", "PM là đường trung tuyến"], "{HQM} chính là góc Q, {KRM} chính là góc R của tam giác PQR.", "Tam giác cân có hai góc ở đáy bằng nhau.", ["xet"]),
        step("kl", "conclude", "Vậy ΔMHQ = ΔMKR", { tri: ["MHQ", "MKR"] }, "cạnh huyền – góc nhọn", ["cạnh huyền – cạnh góc vuông", "hai cạnh góc vuông", "c.c.c"], "MQ nằm đối diện với góc vuông {MHQ}. Vậy MQ là cạnh gì?", "MQ, MR là hai cạnh huyền; {HQM}, {KRM} là hai góc nhọn.", ["a", "b", "c"]),
        step("sr", "corollary", "Suy ra MH = MK", { seg: ["MH", "MK"] }, "hai cạnh tương ứng của hai tam giác bằng nhau", ["M là trung điểm của HK", "giả thiết", "cạnh chung của hai tam giác"], "MH và MK là cạnh của hai tam giác vừa chứng minh bằng nhau.", "Hai tam giác bằng nhau thì các cạnh tương ứng bằng nhau.", ["kl"])
      ],
      tip: "Cạnh huyền luôn là cạnh đối diện với góc vuông."
    },
    {
      id: "hai-duong-vuong-goc", title: "Hai đường vuông góc gặp nhau", level: 3, caseId: "chcgv",
      task: "Cho góc nhọn xOy. Lấy A trên tia Ox, B trên tia Oy sao cho OA = OB (A, B khác O). Đường thẳng vuông góc với Ox tại A và đường thẳng vuông góc với Oy tại B cắt nhau tại M. Chứng minh ΔOAM = ΔOBM, rồi suy ra OM là tia phân giác của góc xOy.",
      given: ["{xOy} nhọn, A ∈ Ox, B ∈ Oy", "OA = OB", "AM ⊥ Ox, BM ⊥ Oy"], prove: ["ΔOAM = ΔOBM", "OM là tia phân giác của {xOy}"],
      points: (() => {
        const O = [40, 135], t = 28 * Math.PI / 180, r = 210, L = 300;
        const at = (a, d) => [O[0] + d * Math.cos(a), O[1] + d * Math.sin(a)];
        return { O, A: at(-t, r), B: at(t, r), M: [O[0] + r / Math.cos(t), O[1]], x1: at(-t, L * .86), y1: at(t, L * .86) };
      })(),
      labels: { O: [-14, 5], A: [-6, -12], B: [-6, 22], M: [15, 5] },
      names: [["x", 276, 14], ["y", 276, 264]],
      lines: ["OA", "OB", "AM", "BM", "OM"], thin: [["O", "x1"], ["O", "y1"]], tri: ["OAM", "OBM"],
      marks: [{ seg: ["OA", "OB"] }, { right: ["OAM", "OBM"] }],
      steps: [
        xet("OAM", "OBM"),
        step("a", "fact", "{OAM} = {OBM} = 90°", { right: ["OAM", "OBM"], ang: ["OAM", "OBM"] }, "AM ⊥ Ox, BM ⊥ Oy", ["OM là tia phân giác của góc xOy", "hai góc đối đỉnh", "OA = OB"], "Tìm hai đường vuông góc trong đề bài.", "AM ⊥ Ox tại A và BM ⊥ Oy tại B nên hai góc đều bằng 90°.", ["xet"]),
        step("b", "fact", "OM = OM", { seg: ["OM", "OM"] }, "cạnh chung của hai tam giác", ["giả thiết", "OM là tia phân giác của góc xOy", "hai cạnh tương ứng của hai tam giác bằng nhau"], "OM thuộc cả hai tam giác.", "OM là cạnh huyền chung, vì đối diện với hai góc vuông tại A và B.", ["xet"]),
        step("c", "fact", "OA = OB", { seg: ["OA", "OB"] }, "giả thiết", ["cạnh chung của hai tam giác", "O là trung điểm của AB", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đề bài lấy hai điểm A, B như thế nào?", "Đề bài cho OA = OB.", ["xet"]),
        step("kl", "conclude", "Vậy ΔOAM = ΔOBM", { tri: ["OAM", "OBM"] }, "cạnh huyền – cạnh góc vuông", ["cạnh huyền – góc nhọn", "hai cạnh góc vuông", "cạnh góc vuông – góc nhọn kề"], "OM là cạnh gì? OA, OB là cạnh gì?", "Hai tam giác vuông có cạnh huyền OM chung và cạnh góc vuông OA = OB.", ["a", "b", "c"]),
        step("sr", "corollary", "Suy ra {AOM} = {BOM}, do đó OM là tia phân giác của {xOy}", { ang: ["AOM", "BOM"] }, "hai góc tương ứng của hai tam giác bằng nhau", ["hai góc đối đỉnh", "giả thiết", "hai góc so le trong"], "Hai góc này nằm trong hai tam giác vừa chứng minh bằng nhau.", "{AOM} và {BOM} là hai góc tương ứng nên bằng nhau, vậy OM chia đôi góc xOy.", ["kl"])
      ],
      tip: "Ở bài này không được dùng “OM là tia phân giác” làm lý do, vì đó là điều phải suy ra."
    },
    {
      id: "hai-diem-tren-canh-ben", title: "Hai điểm trên cạnh bên", level: 3, caseId: "cgc",
      task: "Cho tam giác ABC cân tại A. Lấy điểm D trên cạnh AB, điểm E trên cạnh AC sao cho AD = AE (D khác A và B). Chứng minh ΔBDC = ΔCEB, rồi suy ra CD = BE.",
      given: ["ΔABC cân tại A", "D ∈ AB, E ∈ AC", "AD = AE"], prove: ["ΔBDC = ΔCEB", "CD = BE"],
      points: (() => { const A = [180, 28], B = [70, 220], C = [290, 220]; return { A, B, C, D: along(A, B, .42), E: along(A, C, .42) }; })(),
      labels: { A: [0, -11], B: [-10, 18], C: [10, 18], D: [-14, 0], E: [14, 0] },
      lines: ["AB", "BC", "CA", "CD", "BE"], tri: ["BDC", "CEB"],
      marks: [{ seg: ["AD", "AE"] }],
      steps: [
        step("p", "prep", "Ta có AB = AC và {ABC} = {ACB}", { seg: ["AB", "AC"], ang: ["ABC", "ACB"] }, "ΔABC cân tại A", ["AD = AE", "hai góc đối đỉnh", "D là trung điểm của AB"], "Tam giác cân có tính chất gì về cạnh bên và góc ở đáy?", "Tam giác cân tại A có hai cạnh bên bằng nhau và hai góc ở đáy bằng nhau.", [], { ang: ["ABC", "ACB"] }),
        step("q", "prep", "Mà BD = AB − AD, CE = AC − AE nên BD = CE", { seg: ["BD", "CE"] }, "AB = AC và AD = AE", ["D, E là trung điểm của AB, AC", "BC là cạnh chung", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Lấy hai đoạn bằng nhau, bớt đi hai đoạn bằng nhau thì được gì?", "Hai đoạn AB, AC bằng nhau, cùng bớt đi AD = AE thì phần còn lại BD và CE bằng nhau.", ["p"]),
        xet("BDC", "CEB"),
        step("a", "fact", "BD = CE", { seg: ["BD", "CE"] }, "chứng minh trên", ["cạnh chung của hai tam giác", "D, E là trung điểm của AB, AC", "hai cạnh tương ứng của hai tam giác bằng nhau"], "Đề bài không cho sẵn BD = CE. Vậy em có nó từ đâu?", "BD = CE đã được suy ra ở bước trên, không phải giả thiết.", ["xet", "q"]),
        step("b", "fact", "{DBC} = {ECB}", { ang: ["DBC", "ECB"] }, "ΔABC cân tại A nên {ABC} = {ACB}", ["hai góc đối đỉnh", "góc chung của hai tam giác", "hai góc so le trong"], "D nằm trên AB nên {DBC} chính là góc nào của tam giác ABC?", "{DBC} chính là {ABC}, {ECB} chính là {ACB}: hai góc ở đáy của tam giác cân.", ["xet", "p"]),
        step("c", "fact", "BC = CB", { seg: ["BC", "CB"] }, "cạnh chung của hai tam giác", ["giả thiết", "ΔABC cân tại A", "chứng minh trên"], "BC là cạnh của tam giác nào?", "BC là cạnh của cả ΔBDC và ΔCEB.", ["xet"]),
        step("kl", "conclude", "Vậy ΔBDC = ΔCEB", { tri: ["BDC", "CEB"] }, "c.g.c", ["c.c.c", "g.c.g", "cạnh huyền – góc nhọn"], "Góc {DBC} xen giữa hai cạnh BD và BC.", "Hai cặp cạnh bằng nhau và góc xen giữa bằng nhau: cạnh – góc – cạnh.", ["a", "b", "c"]),
        step("sr", "corollary", "Suy ra CD = BE", { seg: ["CD", "BE"] }, "hai cạnh tương ứng của hai tam giác bằng nhau", ["giả thiết", "cạnh chung của hai tam giác", "AD = AE"], "Dùng kết quả hai tam giác bằng nhau.", "Viết ΔBDC = ΔCEB thì cạnh DC ứng với cạnh EB.", ["kl"])
      ],
      tip: "Khi hai tam giác chồng lên nhau, em nên vẽ tách riêng từng tam giác ra nháp."
    }
  ];

  window.GRADE7.proofs = { cases: CASES, problems };
})();
