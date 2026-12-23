/* 18 truyện song ngữ kể lại từ truyện ngụ ngôn Aesop, truyện dân gian Việt Nam và cổ tích thế giới.
   Lời kể tiếng Anh và bản dịch đều tự viết. Mỗi đoạn: [Anh, Việt]. Câu hỏi: [hỏi, đúng, [sai], giải thích]. */
(() => {
  "use strict";
  const N = (id, group, level, title, vi, lesson, paragraphs, questions) => window.NEM_TIENG_ANH.stories.push({ id: `t-${id}`, group, level, title, vi, lesson, art: id, parts: paragraphs.map(pair => [pair]), questions });

  /* ---------- Ngụ ngôn Aesop ---------- */
  N("hare", "fable", 1, "The Hare and the Tortoise", "Thỏ và rùa", "Chậm mà đều đặn thì vẫn về đích.", [
    ["A hare lived near a big green hill. He was very fast, and he talked about it every day. “Nobody can beat me!” he said. The other animals were tired of listening to him.",
      "Có một chú thỏ sống gần ngọn đồi xanh. Thỏ chạy rất nhanh và ngày nào cũng khoe chuyện đó. “Chẳng ai thắng được tớ!” thỏ nói. Các con vật khác nghe mãi phát chán."],
    ["One morning, the tortoise looked up and said, “I will race you.” The hare laughed so hard that he fell over. “You? You need an hour to cross the road!” But the tortoise only smiled. The fox drew a line on the ground, and the race began.",
      "Một buổi sáng, rùa ngẩng lên nói: “Tớ sẽ chạy đua với cậu.” Thỏ cười đến ngã lăn ra đất. “Cậu á? Cậu qua đường còn mất cả tiếng!” Nhưng rùa chỉ mỉm cười. Cáo vạch một đường trên mặt đất, và cuộc đua bắt đầu."],
    ["The hare ran like the wind. After five minutes, he looked back and saw nobody. “I have a lot of time,” he thought. He lay down under a tree, closed his eyes and fell asleep. The tortoise walked and walked. She did not stop to eat, to drink or to talk.",
      "Thỏ chạy nhanh như gió. Được năm phút, thỏ ngoái lại thì chẳng thấy ai. “Mình còn khối thời gian,” thỏ nghĩ. Thỏ nằm xuống gốc cây, nhắm mắt rồi ngủ thiếp đi. Còn rùa cứ bước, bước mãi. Rùa không dừng lại để ăn, để uống hay để nói chuyện."],
    ["When the hare woke up, the sun was low. He jumped up and ran as fast as he could, but it was too late. The tortoise was already at the finish line, and all the animals were cheering. “Well done,” said the hare quietly. After that day, he never laughed at slow animals again.",
      "Khi thỏ tỉnh dậy thì mặt trời đã xuống thấp. Thỏ bật dậy, chạy nhanh hết sức, nhưng đã quá muộn. Rùa đã ở vạch đích, và mọi con vật đang reo hò. “Cậu giỏi lắm,” thỏ nói khẽ. Từ hôm đó, thỏ không bao giờ cười nhạo những con vật chậm chạp nữa."]
  ], [
    ["Why did the hare stop running?", "He thought he had a lot of time.", ["He hurt his leg.", "He was hungry.", "He lost his way."], "Thỏ nghĩ: “I have a lot of time” rồi nằm ngủ."],
    ["What did the tortoise do during the race?", "She walked without stopping.", ["She slept under a tree.", "She talked to the fox.", "She took a short way."], "She did not stop to eat, to drink or to talk."],
    ["How did the hare feel at the end?", "He respected the tortoise.", ["He was angry with the fox.", "He wanted to sleep more.", "He thought the race was boring."], "Thỏ khen “Well done” và không cười nhạo ai nữa."]
  ]);

  N("lion", "fable", 1, "The Lion and the Mouse", "Sư tử và chuột nhắt", "Người bạn nhỏ bé cũng có thể giúp ta việc lớn.", [
    ["A lion was sleeping in the forest when a little mouse ran over his nose. The lion woke up and caught the mouse in his big paw. “Please don’t eat me!” cried the mouse. “One day I will help you.”",
      "Sư tử đang ngủ trong rừng thì một chú chuột nhắt chạy ngang qua mũi. Sư tử tỉnh dậy, chộp lấy chuột trong bàn chân to tướng. “Xin đừng ăn thịt tôi!” chuột kêu lên. “Một ngày nào đó tôi sẽ giúp ngài.”"],
    ["The lion laughed. “How can a tiny mouse help the king of the forest?” But he was not hungry, and the mouse was very brave, so he let her go. The mouse said thank you and disappeared into the grass.",
      "Sư tử phá lên cười. “Một con chuột tí hon thì giúp gì được vua của rừng xanh?” Nhưng sư tử không đói, mà chuột lại rất gan dạ, nên sư tử thả cho đi. Chuột cảm ơn rồi biến mất trong đám cỏ."],
    ["A few weeks later, some hunters put a net between two trees. The lion walked into it. He pulled and bit the ropes, but the net only got tighter. He roared, and the whole forest shook.",
      "Vài tuần sau, mấy người thợ săn giăng lưới giữa hai cái cây. Sư tử bước vào và mắc lưới. Sư tử giật, cắn dây thừng, nhưng lưới càng siết chặt hơn. Sư tử gầm lên, cả khu rừng rung chuyển."],
    ["The mouse heard him and ran to the net. “Don’t move,” she said. She cut the ropes with her small, sharp teeth, one after another. Soon there was a hole, and the lion climbed out. “I was wrong,” he said. “You are small, but you are a great friend.”",
      "Chuột nghe thấy liền chạy đến chỗ chiếc lưới. “Ngài đừng cử động,” chuột nói. Chuột dùng hàm răng nhỏ và sắc cắn đứt từng sợi dây. Chẳng mấy chốc lưới thủng một lỗ, và sư tử chui ra ngoài. “Ta đã nhầm,” sư tử nói. “Bạn nhỏ bé, nhưng là một người bạn lớn.”"]
  ], [
    ["Why did the lion let the mouse go?", "He wasn’t hungry and she was brave.", ["She bit his paw.", "The hunters came.", "She gave him food."], "But he was not hungry, and the mouse was very brave, so he let her go."],
    ["What did the hunters use?", "a net", ["a dog", "a hole in the ground", "a boat"], "Some hunters put a net between two trees: thợ săn giăng lưới."],
    ["How did the mouse save the lion?", "She cut the ropes with her teeth.", ["She called the other lions.", "She fought the hunters.", "She pulled him out by his tail."], "She cut the ropes with her small, sharp teeth."]
  ]);

  N("crow", "fable", 1, "The Fox and the Crow", "Cáo và quạ", "Lời khen quá ngọt có khi là một cái bẫy.", [
    ["A crow found a big piece of cheese on a kitchen window. She took it in her beak and flew to a tall tree. It was the best breakfast of the week.",
      "Quạ tìm thấy một miếng pho mát to trên bậu cửa sổ nhà bếp. Quạ ngậm miếng pho mát rồi bay lên một cái cây cao. Đó là bữa sáng ngon nhất trong tuần."],
    ["A fox was walking under the tree. He could smell the cheese, but he couldn’t climb. So he sat down and looked up with a sweet smile. “Good morning, beautiful Crow,” he said. “Your feathers shine like the night sky. Your eyes are brighter than stars.”",
      "Một con cáo đi ngang dưới gốc cây. Cáo ngửi thấy mùi pho mát nhưng không biết trèo. Thế là cáo ngồi xuống, ngước lên với nụ cười ngọt ngào. “Chào buổi sáng, chị Quạ xinh đẹp,” cáo nói. “Bộ lông của chị óng ánh như bầu trời đêm. Đôi mắt chị sáng hơn cả sao.”"],
    ["The crow felt very proud. Nobody ever said such nice things to her. “There is only one thing I don’t know,” the fox went on. “Is your voice as lovely as your feathers? If it is, you must be the queen of all birds.”",
      "Quạ thấy hãnh diện lắm. Chưa ai từng nói với quạ những lời hay như thế. “Chỉ có một điều tôi chưa biết,” cáo nói tiếp. “Giọng hát của chị có đẹp như bộ lông không? Nếu có thì chị hẳn là nữ hoàng của các loài chim.”"],
    ["The crow wanted to show him. She opened her beak and sang, “Caw! Caw!” The cheese fell down, and the fox caught it before it touched the ground. “Thank you for breakfast,” he said. “Your voice is fine, but be careful with people who say only sweet words.”",
      "Quạ muốn cho cáo thấy. Quạ há mỏ hát: “Quạ! Quạ!” Miếng pho mát rơi xuống, và cáo đớp lấy trước khi nó chạm đất. “Cảm ơn chị về bữa sáng nhé,” cáo nói. “Giọng chị cũng được, nhưng hãy cẩn thận với những ai chỉ nói toàn lời ngọt ngào.”"]
  ], [
    ["Where did the crow find the cheese?", "on a kitchen window", ["under a tree", "in the fox’s house", "at the market"], "A crow found a big piece of cheese on a kitchen window."],
    ["Why did the fox say nice things?", "He wanted the crow to open her beak.", ["He was in love with her.", "He wanted to learn to sing.", "He was sorry for her."], "Quạ há mỏ hát thì miếng pho mát mới rơi xuống."],
    ["What should the crow learn?", "Don’t believe every sweet word.", ["Never eat cheese.", "Always sing in the morning.", "Foxes are good friends."], "Cáo dặn: be careful with people who say only sweet words."]
  ]);

  N("ant", "fable", 1, "The Ant and the Grasshopper", "Kiến và châu chấu", "Lo trước khi còn thuận lợi, đến lúc khó khăn sẽ không phải hối tiếc.", [
    ["All summer long, a grasshopper played his violin in the warm grass. He sang in the morning, he danced in the afternoon, and he slept under the stars. Life was easy.",
      "Suốt cả mùa hè, châu chấu kéo đàn vi-ô-lông trên bãi cỏ ấm áp. Buổi sáng nó hát, buổi chiều nó nhảy múa, đêm thì ngủ dưới trời sao. Cuộc sống thật dễ dàng."],
    ["Every day he saw an ant walking past with a grain of corn on her back. “Why do you work so hard?” he asked. “Come and sing with me!” The ant put down the corn for a moment. “Winter is coming,” she said. “I am saving food, and you should do the same.” The grasshopper only laughed.",
      "Ngày nào châu chấu cũng thấy một chị kiến đi ngang, trên lưng vác một hạt ngô. “Sao chị làm việc vất vả thế?” nó hỏi. “Lại đây hát với tôi!” Kiến đặt hạt ngô xuống một lát. “Mùa đông sắp đến rồi,” kiến nói. “Tôi đang để dành thức ăn, anh cũng nên làm thế.” Châu chấu chỉ cười."],
    ["Then the leaves fell, and the snow came. The grasshopper couldn’t find anything to eat. His violin was cold, and so were his feet. At last he knocked on the ant’s little door. “Please help me,” he said. “I am so hungry.”",
      "Rồi lá rụng, và tuyết rơi. Châu chấu chẳng tìm được gì để ăn. Cây đàn của nó lạnh ngắt, mà chân nó cũng lạnh cóng. Cuối cùng nó gõ cánh cửa nhỏ của nhà kiến. “Xin hãy giúp tôi,” nó nói. “Tôi đói quá.”"],
    ["The ant looked at him for a long time. Then she opened the door. “Come in,” she said. “You can share our soup, and you can play for us tonight. But next summer, you will carry corn with me.” The grasshopper kept his promise. He still sang the next summer, but he sang while he was working.",
      "Kiến nhìn nó một lúc lâu. Rồi kiến mở cửa. “Vào đi,” kiến nói. “Anh có thể ăn súp cùng chúng tôi, và tối nay anh chơi đàn cho cả nhà nghe. Nhưng hè sang năm, anh phải vác ngô với tôi.” Châu chấu đã giữ lời hứa. Hè năm sau nó vẫn hát, nhưng vừa làm vừa hát."]
  ], [
    ["What did the ant do in summer?", "She saved food for winter.", ["She played the violin.", "She slept under the stars.", "She built a boat."], "I am saving food: kiến để dành thức ăn cho mùa đông."],
    ["When did the grasshopper ask for help?", "when it snowed", ["in the morning", "at the start of summer", "when he lost his violin"], "The leaves fell, and the snow came. Khi đó nó mới đi xin giúp."],
    ["What was different the next summer?", "He sang and worked at the same time.", ["He stopped singing.", "The ant played the violin.", "He moved to the city."], "He sang while he was working: vừa làm vừa hát."]
  ]);

  N("wolf", "fable", 2, "The Boy Who Cried Wolf", "Cậu bé kêu sói", "Nói dối nhiều lần thì đến khi nói thật cũng chẳng ai tin.", [
    ["Peter was a young shepherd. Every day he took the village sheep up the hill, and every day was the same. The sheep ate grass, the clouds moved slowly, and nothing happened. Peter was bored.",
      "Peter là một cậu bé chăn cừu. Ngày nào cậu cũng lùa đàn cừu của làng lên đồi, và ngày nào cũng y như nhau. Cừu ăn cỏ, mây lững lờ trôi, chẳng có chuyện gì xảy ra. Peter thấy buồn chán."],
    ["One afternoon he had an idea. He ran down the hill and shouted, “Wolf! Wolf! A wolf is eating the sheep!” The farmers dropped their tools and ran up the hill with sticks. There was no wolf. There was only Peter, and he was laughing. “It was a joke!” he said.",
      "Một buổi chiều, cậu nảy ra một ý. Cậu chạy xuống đồi, hét to: “Sói! Sói! Sói đang ăn thịt cừu!” Các bác nông dân bỏ cả đồ nghề, cầm gậy chạy lên đồi. Chẳng có con sói nào cả. Chỉ có Peter đang cười khanh khách. “Cháu đùa thôi mà!” cậu nói."],
    ["A few days later, he did it again. Again the farmers ran up the hill, and again there was no wolf. This time nobody smiled. “Don’t cry wolf when there is no wolf,” said an old man.",
      "Vài ngày sau, cậu lại làm thế. Các bác nông dân lại chạy lên đồi, và lại chẳng có con sói nào. Lần này không ai cười cả. “Đừng kêu sói khi không có sói,” một ông cụ nói."],
    ["That evening, a real wolf came out of the forest. Peter was terrified. “Wolf! Wolf! Please help!” he shouted. The farmers heard him, but they went on eating their dinner. “It’s only Peter,” they said. When the boy came home, he was crying, and many sheep were gone. “We didn’t believe you,” said the old man softly, “because you taught us not to.”",
      "Tối hôm ấy, một con sói thật bước ra khỏi rừng. Peter sợ hết hồn. “Sói! Sói! Cứu cháu với!” cậu hét lên. Các bác nông dân có nghe thấy, nhưng họ vẫn ăn tối tiếp. “Lại thằng Peter thôi,” họ bảo. Khi cậu bé về đến nhà, cậu khóc nức nở, còn đàn cừu thì đã mất nhiều con. “Mọi người không tin cháu,” ông cụ nói nhẹ nhàng, “vì chính cháu đã dạy mọi người như thế.”"]
  ], [
    ["Why did Peter shout “Wolf!” the first time?", "He was bored and wanted some fun.", ["He saw a wolf.", "He was hungry.", "A farmer told him to."], "Peter was bored: cậu thấy chán nên bày trò đùa."],
    ["How many times did Peter lie?", "twice", ["once", "three times", "never"], "Lần một buổi chiều, lần hai vài ngày sau. Lần thứ ba là sói thật."],
    ["Why didn’t the farmers help him in the end?", "They thought he was lying again.", ["They were afraid of wolves.", "They didn’t hear him.", "They lost their sticks."], "“It’s only Peter”: họ tưởng cậu lại đùa."]
  ]);

  N("goose", "fable", 2, "The Goose That Laid Golden Eggs", "Con ngỗng đẻ trứng vàng", "Tham lam quá thì mất cả những gì đang có.", [
    ["A poor farmer and his wife had one goose. One morning, the farmer found a strange egg in her nest. It was yellow, and it was as heavy as a stone. He took it to the market, and the goldsmith’s eyes grew wide. “This is real gold!” he said.",
      "Hai vợ chồng người nông dân nghèo có một con ngỗng. Một buổi sáng, người chồng thấy trong ổ ngỗng một quả trứng lạ. Quả trứng màu vàng và nặng như đá. Ông mang ra chợ, và người thợ kim hoàn tròn xoe mắt. “Đây là vàng thật!” ông ta nói."],
    ["From then on, the goose laid one golden egg every morning. The couple bought new clothes, a bigger house and two horses. They were rich, but they were not happy. “One egg a day is too slow,” said the wife. “I want a palace now.”",
      "Từ đó, mỗi sáng ngỗng đẻ một quả trứng vàng. Hai vợ chồng mua quần áo mới, một ngôi nhà to hơn và hai con ngựa. Họ giàu có, nhưng họ không thấy vui. “Mỗi ngày một quả thì chậm quá,” người vợ nói. “Tôi muốn có cung điện ngay bây giờ.”"],
    ["The farmer thought about it all night. “If she lays golden eggs, she must be full of gold inside,” he said. “We can have it all at once!” So the next morning, he killed the goose.",
      "Người chồng nghĩ ngợi suốt đêm. “Nó đẻ được trứng vàng thì trong bụng nó hẳn phải đầy vàng,” ông nói. “Mình có thể lấy hết một lần!” Thế là sáng hôm sau, ông giết con ngỗng."],
    ["There was no gold inside. She was just like any other goose. The farmer and his wife sat down on the kitchen floor and looked at each other. They wanted everything, and now they had nothing. The next morning, the nest was empty.",
      "Trong bụng ngỗng chẳng có chút vàng nào. Nó cũng giống hệt mọi con ngỗng khác. Hai vợ chồng ngồi phịch xuống sàn bếp nhìn nhau. Họ muốn có tất cả, và bây giờ họ chẳng còn gì. Sáng hôm sau, chiếc ổ trống không."]
  ], [
    ["How often did the goose lay a golden egg?", "every morning", ["once a week", "twice a day", "every month"], "The goose laid one golden egg every morning."],
    ["Why did the farmer kill the goose?", "He thought there was gold inside her.", ["He wanted to eat her.", "She stopped laying eggs.", "She was ill."], "She must be full of gold inside: ông tưởng trong bụng ngỗng đầy vàng."],
    ["Which word best describes the couple?", "greedy", ["generous", "patient", "careful"], "Greedy là tham lam: đã giàu mà vẫn muốn có tất cả ngay."]
  ]);

  N("wind", "fable", 2, "The North Wind and the Sun", "Gió bấc và mặt trời", "Nhẹ nhàng thường thuyết phục hơn dùng sức mạnh.", [
    ["The North Wind and the Sun were having an argument in the sky. “I am stronger than you,” said the Wind. “I can break trees and sink ships.” The Sun smiled. “Being strong is not only about breaking things,” she said.",
      "Gió bấc và mặt trời đang tranh cãi trên bầu trời. “Tôi mạnh hơn cô,” gió nói. “Tôi có thể bẻ gãy cây và nhấn chìm tàu.” Mặt trời mỉm cười. “Mạnh đâu chỉ là phá đồ đạc,” mặt trời đáp."],
    ["Just then, a traveller came along the road. He was wearing a thick brown coat. “Let’s have a competition,” said the Sun. “The winner is the one who makes that man take off his coat.” “Easy!” said the Wind.",
      "Đúng lúc ấy, một người lữ hành đi tới trên đường. Ông mặc một chiếc áo khoác nâu dày cộp. “Mình thi nhé,” mặt trời nói. “Ai làm cho ông kia cởi áo khoác ra thì người đó thắng.” “Dễ ợt!” gió nói."],
    ["The Wind took a deep breath and blew. Leaves flew everywhere. The traveller’s hat rolled away, and his face turned red. But the harder the Wind blew, the more tightly the man held his coat. After ten minutes, the Wind was out of breath.",
      "Gió hít một hơi thật sâu rồi thổi. Lá bay tứ tung. Mũ của người lữ hành lăn đi mất, mặt ông đỏ ửng. Nhưng gió thổi càng mạnh thì ông càng giữ chặt áo. Mười phút sau, gió hết cả hơi."],
    ["Then it was the Sun’s turn. She came out from behind a cloud and shone gently. The birds began to sing. The man felt warm. He opened one button, then another. Soon he took off his coat and sat down happily in the shade of a tree. “You see,” said the Sun kindly, “a warm smile can do more than a cold storm.”",
      "Rồi đến lượt mặt trời. Mặt trời ló ra sau đám mây và tỏa nắng dịu dàng. Chim bắt đầu hót. Người lữ hành thấy ấm. Ông mở một chiếc cúc, rồi một chiếc nữa. Chẳng mấy chốc ông cởi áo khoác và vui vẻ ngồi xuống dưới bóng cây. “Anh thấy đấy,” mặt trời ôn tồn nói, “một nụ cười ấm áp có thể làm được nhiều hơn một cơn bão lạnh.”"]
  ], [
    ["What was the competition?", "to make the man take off his coat", ["to break a tree", "to sink a ship", "to make the man run"], "The winner is the one who makes that man take off his coat."],
    ["What happened when the Wind blew harder?", "The man held his coat more tightly.", ["The man took off his coat.", "The man fell asleep.", "The Sun went away."], "The harder the Wind blew, the more tightly the man held his coat."],
    ["Who won, and how?", "The Sun, by being gentle.", ["The Wind, by blowing hard.", "The man, by running away.", "Nobody won."], "Mặt trời tỏa nắng dịu dàng (shone gently) nên ông tự cởi áo."]
  ]);

  N("mice", "fable", 2, "The Town Mouse and the Country Mouse", "Chuột thành phố và chuột đồng", "Sống giản dị mà yên ổn còn hơn giàu sang mà lo sợ.", [
    ["Two mice were cousins. One lived in a field, and the other lived in a big house in town. One weekend, the Town Mouse visited the country. Her cousin gave her the best food she had: some beans, a few nuts and cool water. “How can you eat this every day?” said the Town Mouse. “Come to town with me. You will eat like a queen!”",
      "Có hai chị em họ nhà chuột. Một cô sống ngoài đồng, còn cô kia sống trong một ngôi nhà lớn ở thành phố. Một dịp cuối tuần, chuột thành phố về quê chơi. Cô em mời chị những món ngon nhất mình có: ít đậu, vài hạt dẻ và nước mát. “Sao ngày nào em cũng ăn mấy thứ này được nhỉ?” chuột thành phố nói. “Lên phố với chị đi. Em sẽ được ăn như nữ hoàng!”"],
    ["So they travelled all night. The house was beautiful. On the dining table there were cakes, cheese, grapes and chocolate. The Country Mouse couldn’t believe her eyes. She picked up a piece of cake.",
      "Thế là hai chị em đi suốt đêm. Ngôi nhà đẹp tuyệt. Trên bàn ăn có bánh ngọt, pho mát, nho và sô-cô-la. Chuột đồng không tin nổi vào mắt mình. Cô cầm lên một miếng bánh."],
    ["Suddenly, the door opened. “Run!” shouted the Town Mouse. A huge cat jumped onto the table. The two mice hid in a tiny hole and waited. An hour later, they came out again, but then a dog ran in, and they had to hide once more.",
      "Bỗng cánh cửa bật mở. “Chạy đi!” chuột thành phố hét. Một con mèo to đùng nhảy phốc lên bàn. Hai chị em trốn vào một cái lỗ bé xíu và chờ. Một tiếng sau, họ lại mò ra, nhưng rồi một con chó chạy vào, và họ lại phải trốn lần nữa."],
    ["The Country Mouse picked up her little bag. “Are you leaving already?” asked her cousin. “Yes,” she said. “You have cakes and chocolate, but you are always afraid. I have only beans, but I eat them in peace. Goodbye, and come to see me when you want to sleep well.”",
      "Chuột đồng xách chiếc túi nhỏ lên. “Em về luôn à?” chị họ hỏi. “Vâng,” cô nói. “Chị có bánh ngọt với sô-cô-la, nhưng lúc nào chị cũng nơm nớp lo sợ. Em chỉ có đậu, nhưng em được ăn trong yên bình. Tạm biệt chị, khi nào muốn ngủ ngon thì về chơi với em nhé.”"]
  ], [
    ["What did the Country Mouse give her cousin?", "beans, nuts and water", ["cakes and cheese", "grapes and chocolate", "rice and fish"], "Some beans, a few nuts and cool water."],
    ["Why did they have to hide?", "A cat and a dog came in.", ["It was raining.", "The owner was angry.", "They broke a plate."], "Đầu tiên là a huge cat, sau đó là a dog."],
    ["Why did the Country Mouse go home?", "She preferred a simple, safe life.", ["She didn’t like cake.", "She missed the bus.", "Her cousin was unkind."], "I have only beans, but I eat them in peace."]
  ]);

  /* ---------- Dân gian Việt Nam ---------- */
  N("starfruit", "vietnam", 2, "The Starfruit Tree", "Cây khế", "Ở hiền gặp lành, tham quá thì mất.", [
    ["Two brothers lost their parents. The older brother took the house, the rice fields and all the money. He gave his younger brother only a small hut and a starfruit tree. The younger brother didn’t complain. He and his wife watered the tree every day, and soon it was full of sweet, golden fruit.",
      "Có hai anh em mồ côi cha mẹ. Người anh chiếm hết nhà cửa, ruộng vườn và tiền bạc. Anh ta chỉ cho em một túp lều nhỏ và một cây khế. Người em không than phiền. Hai vợ chồng ngày ngày tưới cây, và chẳng bao lâu cây sai trĩu quả ngọt, vàng óng."],
    ["One day, a giant bird landed on the tree and began to eat. “Please don’t eat all of it,” said the wife. “We are poor, and this tree is all we have.” The bird answered, “For every fruit, I will pay you with gold. Make a bag, three hand spans long, and come with me.”",
      "Một hôm, có con chim khổng lồ đậu xuống cây và bắt đầu ăn khế. “Xin chim đừng ăn hết,” người vợ nói. “Nhà tôi nghèo, chỉ có mỗi cây khế này.” Chim đáp: “Ăn một quả, trả cục vàng. May túi ba gang, mang đi mà đựng.”"],
    ["The younger brother climbed on the bird’s back. They flew over the sea to an island of gold and diamonds. He filled his small bag, thanked the bird and went home. He and his wife became rich, but they were still kind. They shared their rice with every poor family in the village.",
      "Người em trèo lên lưng chim. Chim bay qua biển đến một hòn đảo đầy vàng và kim cương. Anh cho đầy chiếc túi nhỏ, cảm ơn chim rồi trở về. Hai vợ chồng trở nên giàu có nhưng vẫn tốt bụng. Họ chia gạo cho mọi nhà nghèo trong làng."],
    ["When the older brother heard the story, he wanted the tree. He gave his brother everything he had for it. The bird came and made the same promise, but the greedy man made a bag twelve hand spans long. On the way home, the bird was tired. “Throw away some gold!” she cried. He held the bag even more tightly. A strong wind came, the bird turned over, and the man and his gold fell into the deep blue sea.",
      "Nghe chuyện, người anh đòi lấy cây khế. Anh ta đổi cho em toàn bộ gia tài. Chim đến và cũng hứa như trước, nhưng kẻ tham lam may hẳn chiếc túi mười hai gang. Trên đường về, chim mỏi cánh. “Vứt bớt vàng đi!” chim kêu. Anh ta lại càng ôm chặt cái túi. Một cơn gió mạnh ập đến, chim chao nghiêng, và cả người lẫn vàng rơi xuống biển xanh sâu thẳm."]
  ], [
    ["What did the younger brother get from his family?", "a hut and a starfruit tree", ["the house", "the rice fields", "a bag of gold"], "He gave his younger brother only a small hut and a starfruit tree."],
    ["How big was the bag the bird asked for?", "three hand spans", ["twelve hand spans", "one metre", "as big as a house"], "Chim dặn túi ba gang (three hand spans). Mười hai gang là túi của người anh."],
    ["Why did the older brother fall into the sea?", "His bag was too heavy and he kept all the gold.", ["The bird didn’t like him.", "He was asleep.", "He jumped to swim."], "Chim bảo vứt bớt vàng nhưng anh ta ôm chặt hơn."]
  ]);

  N("watermelon", "vietnam", 2, "The Gift From the Birds", "Sự tích dưa hấu", "Có bàn tay chăm chỉ thì ở đâu cũng sống được.", [
    ["Long ago, King Hung had an adopted son called Mai An Tiem. He was clever and hard-working. One day he said, “A gift is only a gift. The things we make with our own hands are worth more.” Somebody told the King, and the King was angry. “Let’s see how he lives with only his hands!” he said.",
      "Ngày xưa, vua Hùng có một người con nuôi tên là Mai An Tiêm. Chàng thông minh và chăm chỉ. Một hôm chàng nói: “Quà tặng thì cũng chỉ là quà tặng. Thứ tự tay mình làm ra mới đáng quý hơn.” Có người tâu lại với vua, và vua nổi giận. “Để xem nó sống bằng hai bàn tay thế nào!” vua phán."],
    ["Soldiers took An Tiem, his wife and their children to an empty island. There was only sand, wind and waves. His wife was afraid. “Don’t worry,” he said. “We still have our hands.” They built a hut, caught fish and collected wild plants.",
      "Lính đưa An Tiêm cùng vợ con ra một hòn đảo hoang. Ở đó chỉ có cát, gió và sóng. Vợ chàng lo sợ. “Nàng đừng lo,” chàng nói. “Ta vẫn còn đôi bàn tay.” Họ dựng lều, bắt cá và hái rau dại."],
    ["One morning, some birds dropped black seeds on the sand. “If birds can eat it, we can eat it too,” thought An Tiem. He planted the seeds and watered them. A few months later, big green fruits covered the ground. Inside, they were red, sweet and full of water.",
      "Một buổi sáng, mấy con chim đánh rơi những hạt đen xuống cát. “Chim ăn được thì chắc người cũng ăn được,” An Tiêm nghĩ. Chàng gieo hạt và tưới nước. Vài tháng sau, những quả xanh to tròn phủ kín mặt đất. Bên trong ruột đỏ, ngọt và mọng nước."],
    ["An Tiem wrote his name on some of the fruits and dropped them into the sea. Sailors found them and came to the island to trade rice and clothes. One of the watermelons even reached the palace. The King tasted it, read the name and was quiet for a long time. “I was wrong,” he said, and he sent a ship to bring the family home.",
      "An Tiêm khắc tên mình lên vài quả rồi thả xuống biển. Các thủy thủ vớt được, tìm đến đảo để đổi gạo và quần áo. Có một quả dưa trôi đến tận hoàng cung. Vua nếm thử, đọc cái tên và lặng đi hồi lâu. “Ta đã sai rồi,” vua nói, rồi sai thuyền ra đón cả nhà trở về."]
  ], [
    ["Why was the King angry?", "An Tiem said handmade things were worth more than gifts.", ["An Tiem stole a ship.", "An Tiem ate his fruit.", "An Tiem was lazy."], "Chàng nói thứ tự tay làm ra đáng quý hơn quà được cho."],
    ["Where did the seeds come from?", "Birds dropped them.", ["The King sent them.", "Sailors sold them.", "His wife brought them."], "Some birds dropped black seeds on the sand."],
    ["Why did An Tiem put fruits into the sea?", "so that people could find them", ["to wash them", "because they were bad", "to feed the fish"], "Chàng khắc tên rồi thả xuống biển để người ta biết đến."]
  ]);

  N("tiger", "vietnam", 2, "How the Tiger Got His Stripes", "Trí khôn của ta đây", "Trí khôn mạnh hơn cơ bắp.", [
    ["In the old days, the tiger had plain golden fur. One day, he was hiding behind some bamboo when he saw a strange thing. A big, strong buffalo was pulling a plough, and a small farmer was walking behind and giving orders.",
      "Ngày xưa, hổ có bộ lông vàng trơn. Một hôm, hổ nấp sau bụi tre và thấy một chuyện lạ. Một con trâu to khỏe đang kéo cày, còn một bác nông dân bé nhỏ đi phía sau ra lệnh."],
    ["At lunchtime, the tiger went to the buffalo. “You are much bigger than him,” he said. “Why do you obey?” The buffalo went on eating. “He is small, but he has wisdom,” he answered. “What is wisdom? What colour is it?” asked the tiger. “I don’t know,” said the buffalo. “You should ask him.”",
      "Đến trưa, hổ lại gần trâu. “Anh to hơn hắn nhiều,” hổ nói. “Sao anh phải nghe lời?” Trâu vẫn nhai cỏ. “Người bé nhưng người có trí khôn,” trâu đáp. “Trí khôn là gì? Nó màu gì?” hổ hỏi. “Tôi không biết,” trâu nói. “Anh đi mà hỏi người.”"],
    ["So the tiger asked the farmer politely, “Can you show me your wisdom?” The farmer was frightened, but he thought quickly. “I left it at home,” he said. “I can go and get it, but you will eat my buffalo while I am away. Let me tie you to this tree first.” The tiger wanted wisdom so much that he agreed.",
      "Thế là hổ lễ phép hỏi bác nông dân: “Bác cho tôi xem trí khôn được không?” Bác sợ lắm nhưng nghĩ rất nhanh. “Trí khôn tôi để ở nhà,” bác nói. “Tôi về lấy cũng được, nhưng tôi đi thì anh ăn mất trâu của tôi. Để tôi trói anh vào gốc cây này đã.” Hổ thèm có trí khôn đến mức đồng ý ngay."],
    ["The farmer tied him with strong ropes. Then he put dry straw around the tree and lit a fire. “Here is my wisdom!” he shouted. The tiger pulled and pulled. At last the ropes burned through, and he ran back to the forest. The burns left long black marks on his golden fur, and all tigers have worn them ever since. The buffalo laughed so hard that he hit his mouth on a rock and lost his top front teeth!",
      "Bác nông dân lấy dây thừng chắc trói hổ lại. Rồi bác chất rơm khô quanh gốc cây và châm lửa. “Trí khôn của ta đây!” bác hô to. Hổ vùng vẫy mãi. Cuối cùng dây cháy đứt, và hổ chạy thẳng về rừng. Vết cháy để lại những vằn đen dài trên bộ lông vàng, và từ đó con hổ nào cũng mang vằn. Còn trâu thì cười ngặt nghẽo, đập miệng vào đá, gãy hết răng cửa hàm trên!"]
  ], [
    ["What surprised the tiger?", "A big buffalo obeyed a small man.", ["The bamboo was very tall.", "The farmer had no lunch.", "The buffalo had no teeth."], "Trâu to khỏe mà lại nghe lời bác nông dân bé nhỏ."],
    ["Why did the tiger let the farmer tie him?", "He wanted to see wisdom.", ["He was sleepy.", "He was afraid of the buffalo.", "He wanted to play."], "The tiger wanted wisdom so much that he agreed."],
    ["What does this folk tale explain?", "why tigers have stripes", ["why farmers grow rice", "why bamboo is green", "why buffaloes are strong"], "Vết dây cháy để lại vằn đen trên lông hổ."]
  ]);

  N("toad", "vietnam", 2, "The Toad Who Went to Heaven", "Cóc kiện trời", "Đoàn kết và dũng cảm thì việc khó mấy cũng làm được.", [
    ["One year there was no rain at all. The rivers were empty, the ground was hard, and the trees had no leaves. “Somebody must talk to the King of Heaven,” said the little brown toad, and he started walking.",
      "Có một năm trời không mưa giọt nào. Sông cạn khô, đất nứt nẻ, cây cối trụi lá. “Phải có ai đó lên nói với Ngọc Hoàng,” chú cóc nâu bé nhỏ nói, rồi lên đường."],
    ["On the way, he met a crab, a bear, a tiger, some bees and a fox. “Where are you going?” they asked. “To heaven, to ask for rain,” said the toad. Everybody was thirsty, so everybody joined him.",
      "Dọc đường, cóc gặp cua, gấu, cọp, đàn ong và cáo. “Bạn đi đâu thế?” chúng hỏi. “Lên trời, đòi mưa,” cóc đáp. Ai cũng khát, nên ai cũng đi cùng."],
    ["At the gate of heaven there was a huge drum. The toad looked around and gave orders like a general. “Crab, hide in the water jar. Bees, wait behind the door. Fox, Bear and Tiger, stand on both sides.” Then he jumped up and beat the drum: boom, boom, boom!",
      "Trước cổng trời có một chiếc trống lớn. Cóc nhìn quanh rồi ra lệnh như một vị tướng. “Anh cua nấp vào chum nước. Các chị ong đợi sau cánh cửa. Cáo, gấu và cọp đứng hai bên.” Rồi cóc nhảy lên đánh trống: tùng, tùng, tùng!"],
    ["The King saw only a toad and laughed. He sent a rooster, but the fox caught it. He sent a dog, but the bear hit it. He sent the Thunder God, but the bees stung him, the crab pinched him, and the tiger roared at him. The King stopped laughing. “Uncle Toad,” he said politely, “it will rain today. Next time, you don’t need to come. Just grind your teeth, and I will hear you.” So when you hear a toad, take your umbrella!",
      "Ngọc Hoàng thấy chỉ có một con cóc thì bật cười. Ngài sai gà trống ra, nhưng cáo tóm gọn. Ngài sai chó ra, nhưng gấu quật ngã. Ngài sai Thần Sét ra, nhưng ong đốt, cua kẹp, cọp thì gầm lên. Ngọc Hoàng thôi cười. “Cậu Cóc à,” ngài lịch sự nói, “hôm nay trời sẽ mưa. Lần sau cậu không cần lên tận đây. Chỉ cần nghiến răng là ta nghe thấy.” Thế nên khi nghe tiếng cóc, em nhớ mang ô nhé!"]
  ], [
    ["Why did the toad go to heaven?", "to ask for rain", ["to see the King’s drum", "to run away from the tiger", "to find his family"], "“To heaven, to ask for rain,” said the toad."],
    ["Where did the crab hide?", "in the water jar", ["behind the door", "under the drum", "in the river"], "Crab, hide in the water jar: cua nấp trong chum nước."],
    ["What do people think when a toad grinds its teeth?", "It is going to rain.", ["It is hungry.", "A tiger is coming.", "Summer is over."], "Just grind your teeth, and I will hear you: cóc nghiến răng thì trời mưa."]
  ]);

  N("giong", "vietnam", 3, "The Boy From Giong Village", "Thánh Gióng", "Khi đất nước cần, người nhỏ bé cũng có thể trở thành anh hùng.", [
    ["In Giong village, an old couple had a baby boy. He was a beautiful child, but he was very strange. At the age of three, he still couldn’t walk, talk or smile.",
      "Ở làng Gióng, có hai vợ chồng già sinh được một cậu con trai. Cậu bé khôi ngô nhưng rất lạ. Đã lên ba tuổi mà cậu vẫn chưa biết đi, chưa biết nói, cũng chẳng biết cười."],
    ["Then enemies from the north attacked the country. The King sent messengers to every village to look for a hero. When a messenger came to Giong, the silent boy suddenly sat up. “Mother,” he said, “please invite him in.” To the messenger he said, “Ask the King to make me an iron horse, iron armour and an iron stick. I will fight for our country.”",
      "Thế rồi giặc phương Bắc sang xâm lược. Vua cho sứ giả đi khắp các làng tìm người tài. Khi sứ giả đến làng Gióng, cậu bé vẫn im lặng bấy lâu bỗng ngồi dậy. “Mẹ ơi,” cậu nói, “mẹ mời sứ giả vào đây cho con.” Cậu bảo sứ giả: “Ông về tâu vua làm cho ta một con ngựa sắt, một bộ áo giáp sắt và một cây gậy sắt. Ta sẽ đánh giặc cứu nước.”"],
    ["From that day, the boy grew and grew. He ate pots of rice, and his shirts became too small in a single night. His parents didn’t have enough food, so the whole village cooked for him. When the iron horse arrived, he stood up, and he was as tall as a house.",
      "Từ hôm đó, cậu bé lớn nhanh như thổi. Cậu ăn hết nồi cơm này đến nồi cơm khác, áo vừa mặc qua một đêm đã chật. Cha mẹ không đủ gạo nuôi, nên cả làng cùng góp gạo thổi cơm cho cậu. Khi ngựa sắt được đưa đến, cậu đứng dậy, và cậu cao bằng cả ngôi nhà."],
    ["He jumped on the horse, and it breathed fire. They flew at the enemy like a storm. When his iron stick broke, he pulled up bamboo by the roadside and went on fighting. The enemy ran away. On Soc Mountain, Giong took off his armour, looked back at his village one last time, and rode up into the sky. People say that bamboo in that area is yellow because of the fire from his horse.",
      "Cậu nhảy lên lưng ngựa, ngựa phun ra lửa. Người và ngựa lao vào quân giặc như vũ bão. Khi gậy sắt gãy, cậu nhổ những bụi tre bên đường mà đánh tiếp. Giặc tan chạy. Trên núi Sóc, Gióng cởi áo giáp, ngoái nhìn làng quê lần cuối, rồi cưỡi ngựa bay lên trời. Người ta kể rằng tre ở vùng ấy có màu vàng là vì lửa từ con ngựa của Gióng."]
  ], [
    ["When did the boy speak for the first time?", "when the King’s messenger came", ["when he was one year old", "when he saw the horse", "after the war"], "When a messenger came to Giong, the silent boy suddenly sat up."],
    ["How did the villagers help?", "They cooked rice for him.", ["They made his horse.", "They fought with him.", "They hid him in a house."], "The whole village cooked for him: cả làng góp gạo nuôi."],
    ["What did he use when his stick broke?", "bamboo", ["his armour", "a rock", "a tree branch from Soc Mountain"], "He pulled up bamboo by the roadside: nhổ tre bên đường."]
  ]);

  N("cakes", "vietnam", 3, "The Prince Who Made Rice Cakes", "Bánh chưng, bánh giầy", "Món quà quý nhất là món quà làm bằng tấm lòng.", [
    ["King Hung was old, and he had more than twenty sons. “At New Year, bring me a special dish for our ancestors,” he told them. “The prince with the most meaningful dish will be the next king.”",
      "Vua Hùng đã già, và ngài có hơn hai mươi người con trai. “Đến Tết, các con hãy dâng một món ăn đặc biệt để cúng tổ tiên,” ngài bảo. “Ai có món ăn ý nghĩa nhất sẽ được nối ngôi.”"],
    ["The princes travelled far away to find rare food from the mountains and the sea. Only Lang Lieu stayed at home. His mother was dead, and he was the poorest of the brothers. He had only rice, beans and pigs from his own farm.",
      "Các hoàng tử đi khắp nơi tìm sơn hào hải vị trên rừng dưới biển. Chỉ có Lang Liêu ở nhà. Mẹ chàng đã mất, và chàng nghèo nhất trong các anh em. Chàng chỉ có gạo, đậu và lợn do tự tay mình nuôi trồng."],
    ["One night, he had a dream. An old man said to him, “Nothing is more valuable than rice. People can eat it every day and never get tired of it. Use it to make your cakes.” When Lang Lieu woke up, he knew what to do.",
      "Một đêm, chàng nằm mơ. Một cụ già bảo chàng: “Trong trời đất không gì quý bằng hạt gạo. Người ta ăn hằng ngày mà không bao giờ chán. Con hãy dùng gạo mà làm bánh.” Khi tỉnh dậy, Lang Liêu hiểu mình phải làm gì."],
    ["He wrapped sticky rice, green beans and pork in green leaves and made a square cake. It was the Earth. Then he cooked more rice, pounded it until it was smooth and made a round white cake. It was the Sky.",
      "Chàng gói gạo nếp, đậu xanh và thịt lợn trong lá xanh thành một chiếc bánh vuông. Đó là Đất. Rồi chàng đồ thêm xôi, giã thật nhuyễn và nặn thành chiếc bánh tròn trắng. Đó là Trời."],
    ["On New Year’s Day, the King walked past plates of expensive food and stopped in front of the two simple cakes. He listened to their story and tasted them slowly. “These cakes come from our land and from your own hands,” he said. “They remind us of our parents, the Earth and the Sky.” Lang Lieu became king, and Vietnamese families still make banh chung and banh giay every Tet.",
      "Ngày mồng một Tết, vua đi ngang qua những mâm cỗ đắt tiền và dừng lại trước hai chiếc bánh giản dị. Ngài nghe kể ý nghĩa rồi chậm rãi nếm thử. “Bánh này làm từ đất đai của ta và từ chính bàn tay con,” ngài nói. “Nó nhắc ta nhớ đến công ơn cha mẹ, trời đất.” Lang Liêu lên nối ngôi, và các gia đình Việt Nam đến nay vẫn làm bánh chưng, bánh giầy mỗi dịp Tết."]
  ], [
    ["What did the King want?", "the most meaningful dish", ["the most expensive dish", "the biggest cake", "food from the sea"], "The prince with the most meaningful dish will be the next king."],
    ["What does the square cake mean?", "the Earth", ["the Sky", "the Sun", "the King"], "Bánh vuông là Đất (the Earth), bánh tròn là Trời (the Sky)."],
    ["Why didn’t Lang Lieu travel to find food?", "He was poor and had only his farm.", ["He was lazy.", "He was ill.", "The King told him to stay."], "He was the poorest of the brothers. He had only rice, beans and pigs."]
  ]);

  N("bamboo", "vietnam", 3, "The Hundred-Knot Bamboo", "Cây tre trăm đốt", "Lừa dối người khác, có ngày chính mình mắc kẹt.", [
    ["Khoai was a poor young man who worked for a rich landowner. “Work hard for me for three years,” said the landowner, “and you can marry my daughter.” Khoai believed him. He got up before the sun, and he went to bed after the moon was high.",
      "Khoai là chàng trai nghèo đi làm thuê cho một lão nhà giàu. “Con chịu khó làm cho ta ba năm,” lão nói, “rồi ta gả con gái cho.” Khoai tin lời. Chàng dậy trước khi mặt trời mọc và đi ngủ khi trăng đã lên cao."],
    ["Three years passed, and the landowner became richer than ever. But he secretly promised his daughter to another rich man. To send Khoai away, he said, “I need a bamboo tree with one hundred knots for the wedding chopsticks. Find it, and the wedding is yours.”",
      "Ba năm trôi qua, lão nhà giàu lại càng giàu thêm. Nhưng lão lén hứa gả con gái cho một nhà giàu khác. Để đuổi khéo Khoai, lão bảo: “Ta cần một cây tre trăm đốt để vót đũa cưới. Con tìm được thì ta cho cưới.”"],
    ["Khoai looked in the forest all day. The tallest bamboo had only forty knots. He sat down and cried. Suddenly an old man with a white beard stood in front of him. “Cut one hundred knots,” he said, “put them in a line, and say, ‘Join together!’” Khoai did so, and the pieces became one very long bamboo! It was too long to carry, so the old man taught him two more words: “Come apart!”",
      "Khoai tìm trong rừng suốt cả ngày. Cây tre cao nhất cũng chỉ có bốn mươi đốt. Chàng ngồi xuống khóc. Bỗng một cụ già râu tóc bạc phơ hiện ra trước mặt. “Con chặt đủ một trăm đốt tre,” cụ nói, “xếp thành hàng rồi hô: ‘Khắc nhập, khắc nhập!’” Khoai làm theo, và các đốt tre dính lại thành một cây tre dài thật dài! Cây dài quá không vác nổi, nên cụ già dạy thêm: “Khắc xuất, khắc xuất!”"],
    ["When Khoai came back, the house was full of guests. The wedding had started without him. He quietly put the bamboo pieces on the ground. The landowner came closer to laugh at him. “Join together!” said Khoai, and the old man was stuck to the bamboo! The groom’s father tried to pull him off, and he was stuck too. “Please, let us go!” they cried. “I will keep my promise!” Khoai smiled and said, “Come apart!” So he married the girl, and nobody in that house told a lie again.",
      "Khi Khoai về đến nơi, trong nhà đã đầy khách. Đám cưới bắt đầu mà không có chàng. Chàng lặng lẽ xếp các đốt tre xuống đất. Lão nhà giàu lại gần để cười nhạo. “Khắc nhập!” Khoai hô, và lão dính chặt vào cây tre! Ông bố nhà trai chạy ra gỡ, thế là cũng dính luôn. “Xin con thả ra!” họ kêu. “Ta sẽ giữ lời hứa!” Khoai mỉm cười hô: “Khắc xuất!” Thế là chàng cưới được cô gái, và từ đó trong nhà ấy không ai nói dối nữa."]
  ], [
    ["Why did the landowner ask for the bamboo?", "He wanted to send Khoai away.", ["He needed a new house.", "He loved bamboo.", "His daughter asked for it."], "To send Khoai away: để đuổi khéo Khoai đi."],
    ["What happened after “Join together!”?", "The pieces became one long bamboo.", ["The bamboo burned.", "The old man left.", "The guests danced."], "The pieces became one very long bamboo."],
    ["Why did the landowner finally agree?", "He was stuck to the bamboo.", ["Khoai gave him gold.", "The King told him to.", "He liked the chopsticks."], "Lão dính vào cây tre nên phải hứa giữ lời."]
  ]);

  /* ---------- Cổ tích thế giới ---------- */
  N("turnip", "world", 1, "The Enormous Turnip", "Củ cải khổng lồ", "Sức nhỏ góp lại thành việc lớn.", [
    ["An old man planted a turnip. “Grow big and sweet,” he told it every day. The turnip grew bigger than a chair, then bigger than a cow. It was enormous!",
      "Một ông lão trồng một cây củ cải. “Lớn nhanh và ngọt nhé,” ngày nào ông cũng nói với nó. Củ cải lớn hơn cái ghế, rồi lớn hơn cả con bò. Nó to khổng lồ!"],
    ["One autumn morning, he tried to pull it up. He pulled and pulled, but the turnip didn’t move. He called his wife. She held the old man, and they pulled together. Nothing happened. They called their granddaughter. Nothing happened. They called the dog, and then they called the cat. The turnip still sat in the ground.",
      "Một sáng mùa thu, ông định nhổ củ cải lên. Ông kéo mãi, kéo mãi mà củ cải không nhúc nhích. Ông gọi bà. Bà ôm lưng ông, và hai ông bà cùng kéo. Chẳng ăn thua. Họ gọi cháu gái. Chẳng ăn thua. Họ gọi chó, rồi gọi cả mèo. Củ cải vẫn nằm yên dưới đất."],
    ["Then a tiny mouse came out of the house. “Can I help?” she asked. The cat laughed. “You? You are smaller than my ear!” But the old man said, “Everybody can help.” So the mouse held the cat, the cat held the dog, the dog held the girl, the girl held the old woman, and the old woman held the old man.",
      "Khi ấy một chú chuột nhắt từ trong nhà đi ra. “Cháu giúp được không ạ?” chuột hỏi. Mèo cười. “Mày á? Mày còn bé hơn cái tai tao!” Nhưng ông lão bảo: “Ai cũng giúp được cả.” Thế là chuột ôm mèo, mèo ôm chó, chó ôm cháu gái, cháu gái ôm bà, và bà ôm ông."],
    ["“One, two, three, pull!” POP! The turnip flew out of the ground, and everybody fell over. That night they had hot turnip soup, and the mouse got the biggest bowl.",
      "“Một, hai, ba, kéo!” BỤP! Củ cải bật khỏi mặt đất, và mọi người ngã lăn ra. Tối hôm đó cả nhà ăn súp củ cải nóng hổi, và chuột nhắt được bát to nhất."]
  ], [
    ["Who was the last to help?", "the mouse", ["the cat", "the dog", "the granddaughter"], "Chuột nhắt là người cuối cùng tham gia."],
    ["What did the cat think about the mouse?", "She was too small to help.", ["She was very strong.", "She was dangerous.", "She was beautiful."], "“You are smaller than my ear!”: mèo chê chuột bé."],
    ["What did they eat that night?", "turnip soup", ["cheese", "turnip cake", "fish"], "That night they had hot turnip soup."]
  ]);

  N("stone", "world", 2, "Stone Soup", "Món súp đá", "Mỗi người góp một chút, cả làng cùng no.", [
    ["A hungry traveller came to a small village one winter evening. He knocked on every door, but everybody said, “Sorry, we have no food.” They were not telling the truth. They were just afraid to share.",
      "Một tối mùa đông, có người lữ hành đói bụng đến một ngôi làng nhỏ. Ông gõ cửa từng nhà, nhưng nhà nào cũng bảo: “Xin lỗi, nhà tôi không còn gì ăn.” Họ không nói thật. Họ chỉ ngại chia sẻ mà thôi."],
    ["The traveller made a fire in the village square. He filled a big pot with water and took a smooth round stone from his bag. “Tonight,” he said loudly, “I am making stone soup. It’s delicious!” Windows opened. Children came out to look.",
      "Người lữ hành nhóm lửa giữa sân làng. Ông đổ đầy nước vào chiếc nồi to rồi lấy trong túi ra một viên đá tròn nhẵn. “Tối nay,” ông nói to, “tôi nấu súp đá. Ngon tuyệt!” Các cửa sổ mở ra. Trẻ con ùa ra xem."],
    ["He tasted the water. “Mmm, very good. Of course, it is better with a carrot.” A woman remembered that she had one carrot. “Excellent! Last time, we added a little cabbage, too.” A farmer brought a cabbage. Then somebody brought onions, somebody brought potatoes, and the butcher brought a piece of beef.",
      "Ông nếm thử nước. “Ừm, ngon đấy. Tất nhiên có thêm củ cà rốt thì ngon hơn.” Một bà chợt nhớ ra mình còn một củ cà rốt. “Tuyệt vời! Lần trước chúng tôi còn cho thêm ít bắp cải nữa.” Một bác nông dân mang bắp cải ra. Rồi người mang hành, người mang khoai tây, còn bác hàng thịt mang đến một miếng thịt bò."],
    ["Soon the whole village was sitting around the fire, eating, laughing and telling stories. “It’s wonderful,” said an old lady. “And it is made from only a stone!” The next morning, the traveller gave the stone to the children. “Remember,” he said, “the stone is not magic. You are.”",
      "Chẳng mấy chốc cả làng ngồi quây quần bên bếp lửa, vừa ăn vừa cười nói, kể chuyện. “Ngon tuyệt,” một bà cụ khen. “Mà lại chỉ nấu từ một viên đá thôi đấy!” Sáng hôm sau, người lữ hành tặng viên đá cho bọn trẻ. “Nhớ nhé,” ông nói, “viên đá không có phép màu đâu. Phép màu là ở các cháu.”"]
  ], [
    ["Why did the villagers say they had no food?", "They were afraid to share.", ["They were really hungry.", "They didn’t understand him.", "They were cooking."], "They were just afraid to share."],
    ["What was the first thing people added?", "a carrot", ["a cabbage", "beef", "onions"], "Người phụ nữ mang cà rốt ra đầu tiên."],
    ["What does “You are” mean at the end?", "The magic comes from people sharing.", ["The children are stones.", "The soup is bad.", "The children must cook."], "The stone is not magic. You are (magic): phép màu là sự chia sẻ."]
  ]);

  N("emperor", "world", 3, "The Emperor’s New Clothes", "Bộ quần áo mới của hoàng đế", "Dám nói thật là một điều dũng cảm.", [
    ["There was once an emperor who loved new clothes more than anything in the world. He had a different coat for every hour of the day. One day, two strangers arrived in the city. “We can make the finest cloth in the world,” they said, “and it is magic. Stupid people cannot see it.” They were not weavers. They were thieves.",
      "Ngày xưa có một vị hoàng đế mê quần áo mới hơn mọi thứ trên đời. Mỗi giờ trong ngày ngài lại mặc một chiếc áo khác. Một hôm, có hai kẻ lạ mặt đến kinh thành. “Chúng tôi dệt được thứ vải đẹp nhất thế gian,” họ nói, “mà lại là vải thần. Kẻ ngu ngốc không thể nhìn thấy nó.” Họ chẳng phải thợ dệt. Họ là quân lừa đảo."],
    ["The Emperor gave them gold and silk. The two men put it all in their bags and sat in front of an empty loom. They moved their hands in the air all day. The Emperor sent his oldest minister to look. “I can see nothing!” thought the minister. “Am I stupid? Nobody must know.” So he said, “It’s beautiful!”",
      "Hoàng đế ban cho họ vàng và tơ lụa. Hai gã nhét hết vào túi rồi ngồi trước khung cửi trống không. Suốt ngày họ khua tay trong không khí. Hoàng đế sai vị quan già nhất đến xem. “Ta chẳng thấy gì cả!” viên quan nghĩ. “Chẳng lẽ ta ngu ngốc? Không được để ai biết.” Thế là ông nói: “Đẹp tuyệt!”"],
    ["At last the clothes were “ready”. The Emperor looked in the mirror and saw only his underwear. But all his men were clapping, so he clapped too. Then he walked through the streets in a grand parade. “What lovely colours!” people shouted. Nobody wanted to look stupid.",
      "Cuối cùng bộ quần áo cũng “xong”. Hoàng đế soi gương và chỉ thấy mỗi bộ đồ lót của mình. Nhưng các quan đều vỗ tay, nên ngài cũng vỗ tay theo. Rồi ngài đi diễu qua các con phố trong một cuộc rước linh đình. “Màu sắc mới đẹp làm sao!” dân chúng hô vang. Chẳng ai muốn mình trông ngu ngốc cả."],
    ["Suddenly, a small child laughed. “But he isn’t wearing any clothes!” Everything went quiet. Then one person whispered it, then ten, then the whole city. The Emperor’s face turned red. He knew the child was right. He walked on to the end of the parade, but from that day he asked for the truth more often than he asked for new coats.",
      "Bỗng một đứa trẻ bật cười. “Nhưng ông ấy có mặc quần áo gì đâu!” Mọi thứ lặng im. Rồi một người thì thầm nhắc lại, rồi mười người, rồi cả thành phố. Mặt hoàng đế đỏ bừng. Ngài biết đứa bé nói đúng. Ngài vẫn đi hết cuộc rước, nhưng từ hôm ấy ngài đòi nghe sự thật nhiều hơn là đòi áo mới."]
  ], [
    ["What did the two men say about the cloth?", "Stupid people couldn’t see it.", ["It was very cheap.", "It could fly.", "It was made of gold."], "Stupid people cannot see it."],
    ["Why did the minister lie?", "He didn’t want to look stupid.", ["He liked the two men.", "He couldn’t see well.", "The Emperor paid him."], "“Am I stupid? Nobody must know.”"],
    ["Who told the truth?", "a small child", ["the oldest minister", "the two men", "the Emperor"], "A small child laughed: “But he isn’t wearing any clothes!”"]
  ]);
})();
