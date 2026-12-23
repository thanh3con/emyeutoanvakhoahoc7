/* KHTN 7: "Gặp ở đâu trong đời sống?" và "Thử làm ở nhà". Nạp sau ly-thuyet-khtn.js. Nội dung tự biên soạn.
   Quy tắc an toàn khi thêm thí nghiệm: không lửa, không điện ổ cắm, không nước sôi, không trộn hóa chất tẩy rửa; bước cắt, dùi hoặc dùng pin ghi "làm cùng người lớn". */
(() => {
  const V = (where, what, why) => ({ where, what, why });
  const N = (name, time, need, steps, guess, result, why, safe) => ({ name, time, need, steps, guess, result, why, safe });
  const data = {
    "s-methods": {
      life: [
        V("Trong bếp", "Lần đầu nấu nồi cơm mới bị nhão, lần sau người nấu bớt một ít nước, giữ nguyên lượng gạo.", "Đó là cách làm thí nghiệm: chỉ đổi một yếu tố (nước), giữ nguyên yếu tố khác (gạo, nồi), rồi so sánh kết quả."),
        V("Ở nhà", "Quạt không quay. Ta kiểm tra lần lượt: phích cắm đã cắm chưa, các đồ khác trong nhà có điện không, rồi mới nghĩ là quạt hỏng.", "Mỗi lần kiểm tra là một dự đoán được thử. Dự đoán sai thì loại đi và thử dự đoán tiếp theo. Phần bên trong quạt để người lớn xử lí."),
        V("Ở chợ", "Người bán đặt đĩa cân trống lên và bấm cho cân về 0 rồi mới cân hàng.", "Cân chưa về 0 thì mọi lần đo đều lệch cùng một lượng. Đưa dụng cụ về 0 giúp kết quả đúng hơn."),
        V("Khi bị ốm", "Sờ trán thấy nóng, người nhà vẫn lấy nhiệt kế đo lại.", "Tay chỉ cho cảm giác, mỗi người một khác. Nhiệt kế cho con số để so sánh và theo dõi.")
      ],
      home: [
        N("Đo bề dày một tờ giấy", "10 phút", ["Một xấp giấy cùng loại, đếm đủ 100 tờ", "Thước chia đến mm"], ["Xếp 100 tờ cho bằng mép, ép chặt.", "Đo bề dày cả xấp, tính bằng mm.", "Lấy số đo chia cho 100. Đo lại 3 lần rồi lấy trung bình."], "Bề dày một tờ giấy lớn hơn hay nhỏ hơn 1 mm?", "Nhỏ hơn nhiều. Ví dụ xấp dày 10 mm thì mỗi tờ dày 10 : 100 = 0,1 mm.", "Thước không đo nổi một tờ. Đo nhiều tờ cùng lúc rồi chia giúp ta biết được độ dày rất nhỏ.", "Mép giấy có thể làm xước tay, vuốt nhẹ thôi."),
        N("Viên đá tan nhanh hơn ở đâu?", "20 phút", ["2 viên đá to bằng nhau", "1 đĩa kim loại (inox, nhôm) và 1 thớt gỗ hoặc đĩa nhựa", "Đồng hồ"], ["Để đĩa và thớt cùng trong phòng khoảng 1 giờ cho nóng lạnh như nhau.", "Đặt cùng lúc mỗi nơi một viên đá.", "Cứ 2 phút nhìn và ghi lại một lần."], "Sờ vào đĩa kim loại thấy mát hơn. Vậy đá trên đĩa kim loại tan chậm hơn phải không?", "Ngược lại, viên đá trên đĩa kim loại tan nhanh hơn.", "Kim loại truyền nhiệt tốt nên đưa nhiệt từ xung quanh vào viên đá nhanh hơn gỗ, nhựa. Dự đoán theo cảm giác có thể sai, nên phải thử.", "Lau khô nước đá tan để khỏi trượt chân.")
      ]
    },
    "s-atoms": {
      life: [
        V("Trong bếp", "Trên gói muối ăn thường ghi có thêm iodine.", "Cơ thể cần nguyên tố iodine với lượng rất nhỏ để tuyến giáp ở cổ hoạt động tốt. Thiếu iodine lâu ngày có thể bị bướu cổ."),
        V("Hộp sữa", "Nhãn sữa ghi hàm lượng calcium (Ca).", "Nguyên tố calcium có nhiều trong xương và răng, nên tuổi đang lớn cần ăn đủ."),
        V("Hộp bút", "Ruột bút chì không phải là chì mà là than chì trộn với đất sét.", "Than chì được tạo từ nguyên tố carbon (C). Tên gọi quen miệng không cho biết đúng nguyên tố, phải xem thành phần."),
        V("Bóng bay", "Bóng bơm khí helium bay lên, bóng thổi bằng miệng thì rơi xuống.", "Nguyên tử helium có khối lượng rất nhỏ (4 amu). Khí helium nhẹ hơn không khí nên nâng được quả bóng."),
        V("Bữa ăn", "Người thiếu máu do thiếu sắt được khuyên ăn thịt bò, trứng, rau xanh đậm.", "Các món đó chứa nguyên tố sắt (Fe). Cơ thể cần sắt để tạo hồng cầu, tế bào chở oxygen đi khắp nơi.")
      ],
      home: [
        N("Nặn mô hình nguyên tử carbon", "25 phút", ["Đất nặn 3 màu, hoặc 3 loại hạt (đậu đỏ, đậu xanh, gạo)", "Một tờ giấy to, bút, một cái bát để vẽ vòng tròn"], ["Carbon có 6 proton, 6 neutron, 6 electron. Chuẩn bị mỗi loại 6 viên, mỗi loại một màu.", "Đặt proton và neutron chung một cụm ở giữa: đó là hạt nhân.", "Vẽ hai vòng quanh hạt nhân. Đặt 2 electron ở vòng trong, 4 electron ở vòng ngoài."], "Vì sao không đặt cả 6 electron vào vòng trong?", "Mô hình có hạt nhân 12 hạt và hai lớp electron: 2 và 4.", "Lớp thứ nhất chỉ chứa tối đa 2 electron nên 4 electron còn lại nằm ở lớp thứ hai. Có 6 proton và 6 electron nên nguyên tử trung hòa về điện. Ngoài thực tế hạt nhân nhỏ hơn mô hình rất nhiều.", "Không cho em nhỏ chơi hạt đậu một mình vì có thể nuốt hoặc nhét vào mũi."),
        N("Săn nguyên tố trên nhãn hàng", "20 phút", ["Vỏ hộp sữa, chai nước khoáng, gói muối, gói bánh", "Bảng tuần hoàn trong app"], ["Đọc phần thành phần trên nhãn.", "Ghi lại tên nguyên tố thấy được, ví dụ: calcium, sodium, potassium, magnesium, iron, zinc.", "Tìm từng nguyên tố trong bảng tuần hoàn, ghi kí hiệu, số thứ tự và nhóm."], "Trong các nguyên tố em tìm được, kim loại nhiều hơn hay phi kim nhiều hơn?", "Thường gặp nhiều nguyên tố kim loại: Ca, Na, K, Mg, Fe, Zn.", "Phần lớn nguyên tố trong bảng tuần hoàn là kim loại. Trên nhãn, chúng nằm trong hợp chất nên không sáng bóng như miếng kim loại.", "Chỉ đọc nhãn, không nếm các gói lạ, không mở chai chất tẩy rửa.")
      ]
    },
    "s-molecules": {
      life: [
        V("Trong bếp", "Muối ăn tạo từ sodium và chlorine. Sodium phản ứng rất mạnh với nước, chlorine là khí độc, vậy mà muối ăn được.", "Khi liên kết với nhau, chúng tạo ra chất mới là sodium chloride (NaCl). Tính chất của hợp chất khác hẳn tính chất của các đơn chất ban đầu."),
        V("Trong nhà", "Mở lọ dầu gió ở góc phòng, một lúc sau ở góc kia cũng ngửi thấy.", "Các phân tử luôn chuyển động nên lan dần trong không khí và tới mũi ta."),
        V("Bình gas", "Khí gas vốn hầu như không mùi, nhà sản xuất thêm chất có mùi hôi vào.", "Phân tử của chất tạo mùi lan nhanh giúp phát hiện rò rỉ. Ngửi thấy mùi gas thì không bật tắt điện, không bật lửa; mở cửa, ra ngoài và báo người lớn."),
        V("Ngoài đường", "Oxygen (O₂) để thở và ozone (O₃) có trong tầng cao khí quyển đều chỉ gồm nguyên tố oxygen.", "Cả hai là đơn chất, nhưng số nguyên tử trong phân tử khác nhau nên tính chất khác nhau."),
        V("Tủ thuốc", "Gói oresol pha với nước để bù nước khi tiêu chảy, phải pha đúng lượng nước ghi trên gói.", "Trong gói có các muối (hợp chất ion) và đường glucose (hợp chất cộng hóa trị) tan trong nước. Pha đặc hay loãng quá đều có hại.")
      ],
      home: [
        N("Màu lan trong nước mát và nước ấm", "15 phút", ["2 cốc trong suốt giống nhau", "Nước mát và nước ấm vừa tay (như nước tắm)", "Màu thực phẩm hoặc siro có màu"], ["Rót hai cốc lượng nước bằng nhau, để yên 1 phút cho nước lặng.", "Nhỏ vào mỗi cốc đúng 1 giọt màu, cùng lúc. Không khuấy.", "Quan sát sau 1, 3 và 5 phút."], "Cốc nào có màu lan đều trước?", "Cốc nước ấm có màu lan đều nhanh hơn.", "Ở nhiệt độ cao hơn, các phân tử chuyển động nhanh hơn nên màu lan nhanh hơn. Trong cốc mát, màu vẫn lan nhưng chậm.", "Chỉ dùng nước ấm vừa tay, không dùng nước sôi. Màu có thể dính quần áo."),
        N("Ghép mô hình phân tử", "25 phút", ["Đất nặn 3 màu cho H, O, C", "Tăm hoặc que nhựa ngắn"], ["Mỗi que là một liên kết. H cắm 1 que, O cắm 2 que, C cắm 4 que: đó là hóa trị.", "Ghép H₂O, rồi CH₄, rồi CO₂, sao cho không hạt nào thừa hay thiếu que.", "Với CO₂, giữa C và mỗi O phải dùng 2 que."], "Vì sao một nguyên tử O giữ được hai nguyên tử H?", "H₂O có 2 que, CH₄ có 4 que, CO₂ có 4 que (mỗi bên 2 que).", "O có hóa trị II nên nối được với hai H hóa trị I. C có hóa trị IV nên nối với bốn H, hoặc hai O.", "Đầu tăm nhọn, có thể bẻ bớt đầu nhọn trước khi chơi.")
      ]
    },
    "s-speed": {
      life: [
        V("Đi học", "Nhà cách trường 3 km, em đạp xe đều 12 km/h. Mấy phút thì tới?", "Thời gian = quãng đường : tốc độ = 3 : 12 = 0,25 giờ = 15 phút. Nhờ vậy em biết nên ra khỏi nhà lúc mấy giờ."),
        V("Bản đồ trên điện thoại", "Ứng dụng báo “còn 8 phút nữa tới nơi”, gặp chỗ đông xe thì con số tăng lên.", "Ứng dụng lấy quãng đường còn lại chia cho tốc độ dự tính. Đường đông làm tốc độ giảm nên thời gian tăng."),
        V("Trên xe máy", "Kim đồng hồ tốc độ lên xuống liên tục, còn cả chuyến đi chỉ tính ra một con số.", "Đồng hồ cho biết tốc độ tại lúc đang nhìn. Lấy cả quãng đường chia cho cả thời gian thì được tốc độ trung bình."),
        V("Trời mưa", "Đường ướt, xe phanh rồi vẫn trượt thêm một đoạn dài hơn khi đường khô.", "Mặt đường ướt làm bánh xe bám kém. Vì vậy trời mưa cần đi chậm và giữ khoảng cách xa hơn.")
      ],
      home: [
        N("Đo tốc độ đi bộ của em", "20 phút", ["Thước dây, hoặc biết trước độ dài một viên gạch lát", "Đồng hồ bấm giây trên điện thoại", "Phấn để vạch đích"], ["Vạch một đoạn thẳng dài 10 m ở sân hoặc hành lang.", "Đi bình thường, người khác bấm giờ từ vạch đầu đến vạch cuối.", "Làm 3 lần, lấy thời gian trung bình rồi tính v = s : t."], "Em đi được mấy mét trong một giây?", "Thường khoảng 1 đến 1,5 m/s. Ví dụ 10 m hết 8 giây: 10 : 8 = 1,25 m/s, tức 1,25 · 3,6 = 4,5 km/h.", "Tốc độ là quãng đường đi được trong một đơn vị thời gian. Đo nhiều lần giúp giảm sai số do bấm sớm hay muộn.", "Làm ở sân, không làm ngoài lòng đường. Sàn phải khô."),
        N("Vẽ đồ thị chuyến đi của em", "25 phút", ["Đồng hồ", "Phấn hoặc vật nhỏ để đánh dấu", "Giấy kẻ ô, thước"], ["Em đi đều trên sân. Cứ 2 giây người nhà hô một lần, em đặt một dấu xuống.", "Đến giữa sân thì đứng yên 4 giây rồi đi tiếp, chậm hơn trước.", "Đo khoảng cách từ vạch đầu tới từng dấu, ghi bảng rồi vẽ đồ thị quãng đường – thời gian."], "Lúc em đứng yên, đồ thị sẽ trông thế nào?", "Đoạn đi nhanh dốc nhiều, đoạn đi chậm dốc ít, lúc đứng yên là đoạn nằm ngang.", "Nằm ngang nghĩa là thời gian vẫn trôi mà quãng đường không tăng. Càng dốc thì mỗi giây đi được càng xa.", "Nhặt hết vật đánh dấu sau khi làm để không ai vấp.")
      ]
    },
    "s-sound": {
      life: [
        V("Trời dông", "Thấy tia chớp trước, vài giây sau mới nghe tiếng sấm.", "Ánh sáng truyền nhanh hơn âm rất nhiều. Âm đi trong không khí khoảng 340 m mỗi giây, nên sấm tới sau 3 giây thì nơi có sét cách ta chừng 1 km. Nghe sấm là phải vào nhà ngay."),
        V("Trong bếp", "Rót nước vào phích, tiếng nước nghe cao dần lên khi phích gần đầy.", "Cột không khí trong phích ngắn dần nên dao động nhanh hơn, tần số tăng, âm cao hơn."),
        V("Buổi tối", "Tiếng muỗi vo ve nghe cao, tiếng cánh ong bay nghe trầm hơn.", "Cánh muỗi vỗ nhiều lần hơn trong một giây so với cánh ong. Tần số lớn hơn thì âm cao hơn."),
        V("Nhà mới xây", "Phòng trống nói nghe vang, kê tủ, treo rèm, trải thảm xong thì hết vang.", "Tường nhẵn và cứng phản xạ âm tốt. Rèm, thảm, đệm mềm và xốp nên hấp thụ âm."),
        V("Bệnh viện", "Bác sĩ siêu âm để nhìn thấy em bé trong bụng mẹ.", "Máy phát siêu âm có tần số trên 20000 Hz, tai người không nghe được. Sóng phản xạ lại từ các phần cơ thể và máy dựng thành hình.")
      ],
      home: [
        N("Điện thoại bằng cốc giấy", "20 phút", ["2 cốc giấy", "Khoảng 5 m chỉ hoặc dây dù mảnh", "2 cái ghim giấy"], ["Nhờ người lớn dùi một lỗ nhỏ ở đáy mỗi cốc.", "Luồn dây qua lỗ, buộc đầu dây vào ghim giấy ở trong cốc để giữ dây.", "Hai người kéo dây thật căng. Một người nói nhỏ vào cốc, người kia áp cốc vào tai.", "Thử lại khi dây chùng, và khi có người chạm tay vào dây."], "Dây căng hay dây chùng thì nghe rõ hơn?", "Dây căng nghe rõ. Dây chùng hoặc bị chạm tay thì gần như không nghe được.", "Giọng nói làm đáy cốc rung, dây căng truyền rung động tới cốc bên kia. Âm truyền được trong chất rắn. Dây chùng không truyền rung động tốt.", "Dùi lỗ cùng người lớn. Không quấn dây quanh cổ, không căng dây ngang lối đi. Không hét to vào cốc khi bạn đang áp tai."),
        N("Cây thước biết hát", "10 phút", ["Thước nhựa dẻo 20 đến 30 cm", "Mặt bàn chắc"], ["Giữ chặt một đầu thước trên mép bàn, để thừa ra ngoài 15 cm rồi gảy nhẹ.", "Rút ngắn phần thừa còn 10 cm, rồi 5 cm, gảy lại.", "Giữ nguyên phần thừa, gảy nhẹ rồi gảy mạnh hơn."], "Phần thừa ngắn lại thì âm cao lên hay thấp xuống?", "Phần thừa càng ngắn, thước rung càng nhanh, âm càng cao. Gảy mạnh hơn thì âm to hơn.", "Rung nhanh là tần số lớn, cho âm cao. Gảy mạnh làm thước lệch xa hơn, biên độ lớn, cho âm to.", "Không để mặt gần đầu thước. Không gảy thước quá mạnh vì có thể gãy và văng.")
      ]
    },
    "s-light": {
      life: [
        V("Ngoài đường", "Chữ ở đầu xe cứu thương thường được in ngược trái phải.", "Người lái xe phía trước nhìn qua gương. Ảnh trong gương đổi bên trái phải nên chữ in ngược lại đọc thành xuôi."),
        V("Buổi trưa", "Bóng của em buổi sáng dài, giữa trưa ngắn lại, chiều lại dài ra.", "Ánh sáng truyền thẳng. Mặt Trời thấp thì tia sáng xiên nhiều, bóng dài. Mặt Trời lên cao thì bóng ngắn."),
        V("Đi đêm", "Áo của công nhân làm đường có những dải sáng rực lên khi đèn xe chiếu vào.", "Dải vải đó phản xạ ánh sáng trở về phía đèn xe, nên người lái nhìn thấy từ xa."),
        V("Trên mái nhà", "Tấm pin mặt trời làm ra điện, máy tính bỏ túi có ô pin nhỏ chạy dưới đèn.", "Ánh sáng mang năng lượng. Tấm pin biến năng lượng ánh sáng thành điện."),
        V("Góc học tập", "Người thuận tay phải nên đặt đèn bên trái, thuận tay trái thì đặt bên phải.", "Như vậy bóng của bàn tay không đổ lên chỗ đang viết.")
      ],
      home: [
        N("Ảnh trong gương cách gương bao xa?", "15 phút", ["Một gương phẳng có đế, hoặc dựa thẳng vào chồng sách", "Giấy kẻ ô, bút", "2 vật giống nhau, ví dụ 2 quân cờ"], ["Đặt gương đứng thẳng dọc theo một đường kẻ trên giấy.", "Đặt quân cờ thứ nhất cách gương 5 ô.", "Nhìn vào gương, nhờ người khác đặt quân cờ thứ hai phía sau gương sao cho trùng với chỗ em thấy ảnh.", "Đếm số ô từ quân cờ thứ hai tới gương. Làm lại với 8 ô."], "Đưa vật ra xa gương thì ảnh có nhỏ đi so với vật không?", "Quân cờ thứ hai luôn cách gương đúng bằng quân cờ thứ nhất: 5 ô và 5 ô, 8 ô và 8 ô. Hai quân cờ to bằng nhau.", "Ảnh của vật qua gương phẳng là ảnh ảo, lớn bằng vật, cách gương một khoảng bằng khoảng cách từ vật đến gương.", "Dùng gương có viền, không dùng mảnh gương vỡ. Không dùng gương chiếu nắng vào mắt người khác."),
        N("Sân khấu bóng tay", "15 phút", ["Đèn pin nhỏ", "Bức tường sáng màu, phòng tối", "Một miếng bìa"], ["Chiếu đèn vào tường, đứng cách tường khoảng 2 m.", "Đưa miếng bìa vào giữa đèn và tường, xem bóng.", "Di chuyển miếng bìa lại gần đèn, rồi lại gần tường, so sánh."], "Muốn bóng to hơn thì đưa bìa lại gần đèn hay gần tường?", "Lại gần đèn thì bóng to ra và viền nhòe hơn. Lại gần tường thì bóng nhỏ và nét.", "Ánh sáng truyền thẳng và tỏa ra từ đèn. Vật ở gần đèn chắn nhiều tia sáng hơn nên bóng lớn hơn.", "Không chiếu đèn pin hay tia laser vào mắt. Không nhìn thẳng vào Mặt Trời.")
      ]
    },
    "s-magnet": {
      life: [
        V("Trong bếp", "Cửa tủ lạnh đẩy nhẹ là tự hít kín.", "Viền cao su quanh cửa có nam châm bên trong, hút vào khung bằng thép."),
        V("Bãi phế liệu", "Cần cẩu nhấc cả đống sắt vụn rồi thả xuống đúng chỗ.", "Đó là nam châm điện. Cho dòng điện chạy thì hút, ngắt điện thì mất từ tính và sắt rơi ra."),
        V("Loa và tai nghe", "Bên trong loa có một nam châm và một cuộn dây.", "Dòng điện thay đổi trong cuộn dây làm nam châm hút rồi đẩy nó liên tục. Màng loa rung theo và phát ra âm."),
        V("Hộp đồ nghề", "Tua vít có đầu nhiễm từ giữ được con ốc nhỏ không rơi.", "Đầu tua vít bằng thép giữ được từ tính lâu nên hút ốc thép."),
        V("Đi rừng", "La bàn để cạnh điện thoại hoặc dao sắt thì chỉ sai hướng.", "Điện thoại có nam châm trong loa, còn sắt làm từ trường xung quanh thay đổi. Vì vậy phải để la bàn xa những vật này.")
      ],
      home: [
        N("Nam châm hút những gì?", "15 phút", ["1 nam châm tủ lạnh loại to", "Ghim giấy, chìa khóa, vỏ lon nước ngọt, thìa inox, giấy bạc, tẩy, đồng xu, que gỗ"], ["Kẻ bảng hai cột: hút và không hút. Ghi dự đoán trước khi thử.", "Đưa nam châm lại gần từng vật.", "Đặt một tờ giấy, rồi một quyển vở mỏng, giữa nam châm và ghim giấy. Thử lại."], "Có phải mọi kim loại đều bị nam châm hút không?", "Ghim giấy bằng thép bị hút. Vỏ lon nhôm, giấy bạc, tẩy, gỗ không bị hút. Thìa inox có loại hút, có loại không. Nam châm vẫn hút được qua lớp giấy mỏng.", "Nam châm hút mạnh sắt, thép, cobalt, nickel. Nhôm, đồng cũng là kim loại nhưng không bị hút rõ rệt. Từ trường tác dụng được qua giấy, càng xa thì càng yếu.", "Không dùng nam châm viên nhỏ, tuyệt đối không ngậm nam châm: nuốt phải rất nguy hiểm. Để nam châm xa thẻ ngân hàng và đồng hồ kim."),
        N("Tự làm la bàn nổi", "20 phút", ["1 ghim giấy bằng thép duỗi thẳng", "1 nam châm", "1 miếng xốp mỏng bằng đồng xu, hoặc một chiếc lá", "Bát nhựa hoặc bát sứ đựng nước"], ["Vuốt một cực của nam châm dọc theo ghim, luôn theo một chiều, khoảng 40 lần. Mỗi lần nhấc nam châm lên cao rồi mới quay lại đầu ghim.", "Đặt ghim nằm ngang lên miếng xốp, thả nổi giữa bát nước.", "Cất nam châm ra xa, đợi ghim đứng yên. Xoay nhẹ rồi thả ra, xem nó có quay về hướng cũ không."], "Ghim sẽ dừng ở hướng bất kì hay luôn quay về một hướng?", "Ghim luôn quay về gần đúng hướng Bắc – Nam. Có thể so với la bàn trên điện thoại đặt cách xa bát.", "Vuốt một chiều làm ghim thép nhiễm từ, trở thành nam châm nhỏ. Trái Đất có từ trường nên định hướng chiếc ghim.", "Đầu ghim nhọn, duỗi ghim cùng người lớn. Không dùng bát sắt. Cất nam châm sau khi làm."),
        N("Nam châm điện từ đinh sắt (làm cùng người lớn)", "20 phút", ["1 pin tiểu 1,5 V", "1 đinh sắt dài khoảng 7 cm", "Khoảng 1 m dây đồng có vỏ bọc cách điện, hai đầu đã tuốt vỏ", "Vài ghim giấy"], ["Quấn dây quanh đinh 20 vòng, các vòng sát nhau, cùng một chiều.", "Người lớn giữ hai đầu dây chạm hai cực của pin trong khoảng 3 giây. Đưa đầu đinh lại gần ghim giấy, đếm số ghim hút được rồi nhấc dây ra ngay.", "Đợi pin và dây nguội hẳn. Quấn thêm thành 40 vòng, thử lại."], "Nhiều vòng dây hơn thì hút được nhiều ghim hơn hay ít hơn?", "Quấn nhiều vòng hơn thì thường hút được nhiều ghim hơn. Nhấc dây khỏi pin thì gần hết ghim rơi xuống.", "Dòng điện chạy trong cuộn dây sinh ra từ trường, lõi sắt làm từ trường mạnh lên. Hết dòng điện thì gần như hết từ tính.", "Phải có người lớn làm cùng. Chỉ dùng một pin tiểu 1,5 V, tuyệt đối không dùng điện ổ cắm, pin sạc hay ắc quy. Dây nóng lên rất nhanh, chỉ nối vài giây; thấy nóng thì buông ra ngay.")
      ]
    },
    "s-photosynthesis": {
      life: [
        V("Bể cá cảnh", "Người ta trồng thêm rong và bật đèn cho bể cá.", "Có ánh sáng, rong quang hợp và thải oxygen vào nước cho cá thở. Ban đêm tắt đèn, rong chỉ hô hấp và cũng lấy oxygen, nên bể đông cá vẫn cần máy sục khí."),
        V("Ao cá", "Sáng sớm trời oi, cá nổi lên mặt nước đớp không khí.", "Cả đêm cá và thực vật dưới nước cùng hô hấp lấy oxygen mà không có quang hợp bù lại. Nước ít oxygen nên cá phải ngoi lên."),
        V("Sân thể thao", "Chạy một vòng sân xong, em thở nhanh, tim đập mạnh và người nóng lên.", "Cơ bắp cần nhiều năng lượng nên hô hấp tế bào tăng. Cơ thể lấy nhiều oxygen hơn, thải nhiều carbon dioxide hơn và tỏa ra nhiệt."),
        V("Nhà kính trồng rau", "Có nơi thắp đèn cho rau vào ban đêm.", "Thêm thời gian chiếu sáng giúp cây quang hợp lâu hơn và tạo ra nhiều chất hữu cơ hơn. Chỉ có lợi khi cây vẫn đủ nước, carbon dioxide và nhiệt độ phù hợp."),
        V("Làm bánh mì", "Bột trộn men để một lúc thì phồng lên.", "Men là sinh vật rất nhỏ. Chúng phân giải đường và thải ra khí carbon dioxide, khí này làm bột nở.")
      ],
      home: [
        N("Đếm bọt khí của rong", "30 phút", ["Vài nhánh rong đuôi chó tươi (mua ở tiệm cá cảnh)", "Cốc trong suốt đựng nước để qua đêm", "Chỗ có nắng nhẹ hoặc đèn bàn LED", "Hộp giấy để che"], ["Cho rong ngập trong nước, đầu gốc hướng lên trên, đặt ở chỗ sáng khoảng 15 phút. Nếu chưa thấy bọt, nhờ người lớn cắt bớt vài mm ở gốc.", "Đếm số bọt khí bay lên từ một nhánh trong 1 phút.", "Úp hộp giấy che kín 15 phút, mở ra đếm lại ngay trong 1 phút."], "Che tối thì bọt khí nhiều lên hay ít đi?", "Ở chỗ sáng có nhiều bọt khí hơn. Sau khi che tối, bọt khí ít hẳn đi hoặc không còn.", "Có ánh sáng, rong quang hợp và thải oxygen, tạo thành bọt. Thiếu ánh sáng thì quang hợp yếu đi hoặc dừng lại.", "Để đèn cách xa cốc nước, không chạm tay ướt vào đèn hay ổ điện. Rửa tay sau khi chạm vào rong."),
        N("Nhịp thở trước và sau vận động", "10 phút", ["Đồng hồ bấm giây", "Giấy bút"], ["Ngồi nghỉ 3 phút, đếm số lần thở trong 1 phút. Một lần hít vào và thở ra tính là một.", "Chạy tại chỗ nhẹ nhàng 1 phút, rồi đếm lại ngay trong 1 phút.", "Nghỉ 3 phút, đếm lần nữa."], "Sau khi chạy, nhịp thở tăng khoảng bao nhiêu lần?", "Nhịp thở tăng rõ sau khi chạy, rồi giảm dần về mức lúc đầu khi nghỉ. Con số mỗi người khác nhau.", "Khi vận động, tế bào cơ cần nhiều năng lượng nên hô hấp mạnh hơn, cần thêm oxygen và phải thải thêm carbon dioxide. Cơ thể thở nhanh hơn để đáp ứng.", "Bạn bị hen, bệnh tim hoặc đang mệt thì không làm, có thể đếm giúp người khác. Chóng mặt thì dừng ngay.")
      ]
    },
    "s-water": {
      life: [
        V("Rổ rau", "Rau hơi héo, ngâm vào nước mát một lúc thì tươi trở lại.", "Tế bào rau hút nước vào, căng lên nên lá cứng và giòn lại. Rau đã hỏng thì ngâm cũng không cứu được."),
        V("Trồng cây", "Khi chuyển cây to đi trồng nơi khác, người ta cắt bớt cành lá.", "Rễ bị đứt nhiều nên hút nước kém. Bớt lá thì cây thoát hơi nước ít hơn, đỡ bị héo."),
        V("Buổi trưa nắng", "Người trồng rau thường tưới vào sáng sớm hoặc chiều mát.", "Giữa trưa nước bay hơi nhanh, phần lớn mất đi trước khi rễ kịp hút."),
        V("Bón phân", "Bón quá nhiều phân một lúc, cây có thể bị héo, cháy lá.", "Đất quá đậm đặc chất khoáng làm rễ khó hút nước, thậm chí mất nước ra ngoài. Phải bón đúng lượng và tưới đủ nước."),
        V("Bữa sáng", "Nhịn ăn sáng, đến tiết 3 thấy mệt và khó tập trung.", "Chất dinh dưỡng từ thức ăn được máu đưa đi nuôi cơ thể. Não cần glucose đều đặn để làm việc.")
      ],
      home: [
        N("Nhuộm màu hoa trắng", "1 ngày", ["2 cành hoa trắng (cúc hoặc hồng) hoặc cọng cần tây còn lá", "2 cốc nước", "Màu thực phẩm xanh hoặc đỏ"], ["Nhờ người lớn cắt vát chân cành.", "Cốc 1 pha màu đậm, cốc 2 để nước thường. Cắm mỗi cốc một cành.", "Xem lại sau 2 giờ, 6 giờ và 24 giờ. Cắt ngang cọng để nhìn mặt cắt."], "Màu sẽ lên tới cánh hoa hay dừng ở thân?", "Cánh hoa ở cốc 1 có các vệt màu, mặt cắt cọng có những chấm màu. Hoa ở cốc 2 vẫn trắng.", "Nước mang theo màu đi lên trong mạch gỗ. Lá và cánh hoa thoát hơi nước tạo lực kéo nước lên. Cốc 2 để so sánh, cho biết màu đến từ nước chứ không tự có.", "Người lớn dùng dao kéo. Không ăn hoa và cần tây đã nhuộm."),
        N("Hứng hơi nước từ lá", "3 giờ", ["Một chậu cây nhỏ nhiều lá, đã tưới nước", "2 túi nylon trong và khô", "Dây buộc"], ["Trùm một túi quanh một cành nhiều lá, buộc kín miệng túi.", "Túi thứ hai để trống, buộc kín, đặt cạnh cây.", "Để ngoài chỗ sáng 2 đến 3 giờ rồi so sánh hai túi."], "Nước có đọng trong túi trống không?", "Túi có lá đọng nhiều giọt nước bên trong. Túi trống gần như khô.", "Lá thoát hơi nước qua khí khổng. Hơi nước gặp thành túi mát hơn thì đọng thành giọt. Túi trống chứng tỏ nước đến từ lá.", "Túi nylon có thể gây ngạt: không trùm lên đầu, không để em nhỏ chơi. Tháo túi khỏi cây sau khi làm.")
      ]
    },
    "s-living": {
      life: [
        V("Bậu cửa sổ", "Chậu cây đặt cạnh cửa sổ nghiêng hẳn về phía có nắng.", "Đó là tính hướng sáng. Vài ngày xoay chậu một lần thì cây mọc thẳng và đều hơn."),
        V("Nuôi thú cưng", "Nghe tiếng mở hộp thức ăn là mèo chạy tới.", "Đó là tập tính học được: nhiều lần nghe tiếng đó rồi được ăn nên mèo ghi nhớ."),
        V("Bản thân em", "Ngày nào cũng dậy lúc 6 giờ, một thời gian sau gần giờ đó em tự tỉnh.", "Thói quen là tập tính học được, hình thành nhờ lặp lại. Muốn bỏ thói quen xấu cũng cần lặp lại việc tốt thay vào."),
        V("Quanh nhà", "Mọi người đổ bỏ nước đọng trong lốp xe, chậu cây để phòng sốt xuất huyết.", "Muỗi đẻ trứng vào nước và con non lớn lên trong nước. Không còn nước đọng thì vòng đời của muỗi bị cắt đứt."),
        V("Vườn dưa", "Người trồng dưa trong nhà lưới dùng chổi mềm quét phấn từ hoa này sang hoa khác.", "Nhà lưới ít ong bướm nên con người phải thụ phấn giúp. Có thụ phấn và thụ tinh thì mới đậu quả có hạt.")
      ],
      home: [
        N("Cây đậu tìm ánh sáng", "7 ngày", ["1 cốc nhựa đựng đất ẩm, 3 hạt đậu xanh", "1 hộp giấy có nắp, khoét một lỗ to bằng đồng xu ở một bên"], ["Gieo đậu, tưới ẩm, chờ cây cao khoảng 3 cm.", "Đặt cốc vào hộp, đậy nắp. Quay lỗ về phía cửa sổ sáng.", "Mỗi ngày mở ra một lần, tưới ít nước, chụp ảnh từ cùng một phía."], "Ngọn cây sẽ mọc thẳng đứng hay cong về phía lỗ?", "Sau vài ngày, ngọn cây cong về phía lỗ sáng.", "Phần thân phía tối dài ra nhanh hơn phía sáng nên ngọn cong về nơi có ánh sáng. Đây là tính hướng sáng của thân.", "Người lớn khoét lỗ giúp. Đất chỉ cần ẩm, tưới nhiều hạt sẽ thối."),
        N("Trồng rau từ cành cắm nước", "7 đến 10 ngày", ["Vài cành rau muống hoặc húng còn tươi, dài khoảng 15 cm, có mắt lá", "Cốc nước trong suốt"], ["Ngắt lá ở nửa dưới của cành.", "Cắm sao cho ít nhất một mắt lá ngập trong nước, để nơi sáng, tránh nắng gắt.", "Thay nước 2 ngày một lần. Ghi ngày thấy rễ đầu tiên và đo độ dài rễ."], "Rễ sẽ mọc ra từ đâu?", "Sau vài ngày, rễ trắng mọc ra, nhiều nhất ở chỗ mắt lá. Khi rễ dài 2 đến 3 cm có thể trồng vào đất.", "Đây là sinh sản vô tính: cây mới mọc từ một phần cơ thể cây mẹ, không cần hạt và mang đặc điểm giống cây mẹ.", "Thay nước đều để không có muỗi đẻ trứng. Rửa tay sau khi làm.")
      ]
    }
  };
  const store = window.NEM_LY_THUYET = window.NEM_LY_THUYET || {};
  for (const id in data) if (store[id]) Object.assign(store[id], data[id]);
})();
