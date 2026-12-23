/* Từ vựng theo chủ đề và cụm từ hay đi cùng nhau (tự soạn, dùng cho trang Từ điển).
   themes: nhóm > chủ đề [id, tên, biểu tượng, các từ ngăn bằng dấu phẩy]; mọi từ đều phải có trong từ điển.
   diCung: từ gốc|cụm tiếng Anh = nghĩa; cụm khác = nghĩa... */
(function(){
"use strict";
const T = window.NEM_TIENG_ANH;
T.themes = [
  ["Con người", [
    ["body", "Cơ thể", "🖐️", "head, hair, face, forehead, eyebrow, eye, eyelash, ear, nose, cheek, mouth, lip, tooth, tongue, chin, neck, throat, shoulder, chest, back, arm, elbow, wrist, hand, finger, thumb, fingernail, stomach, waist, hip, leg, thigh, knee, calf, ankle, foot, heel, toe, skin, bone, muscle, brain, heart, lung, liver, kidney, blood"],
    ["look", "Ngoại hình", "🧑", "tall, short, slim, thin, chubby, overweight, young, elderly, beautiful, handsome, pretty, cute, bald, beard, moustache, fringe, curly, wavy, straight, blonde, freckle, dimple"],
    ["character", "Tính cách", "😊", "kind, friendly, generous, honest, hard-working, lazy, shy, confident, brave, clever, careful, careless, patient, impatient, polite, rude, sociable, talkative, helpful, selfish, stubborn, modest, creative, curious, reliable, thoughtful, optimistic, pessimistic, naughty, obedient"],
    ["feeling", "Cảm xúc", "💛", "happy, sad, angry, excited, bored, worried, nervous, surprised, scared, tired, proud, lonely, jealous, embarrassed, disappointed, relaxed, confused, grateful, homesick, annoyed, delighted, frustrated, ashamed, relieved, stressed"],
    ["family", "Gia đình", "👨‍👩‍👧", "parent, father, mother, brother, sister, sibling, twin, grandparent, grandfather, grandmother, grandson, granddaughter, uncle, aunt, cousin, nephew, niece, husband, wife, relative, father-in-law, mother-in-law, only child, baby, toddler, wedding, bride, groom"],
    ["job", "Nghề nghiệp", "👩‍🚒", "teacher, doctor, nurse, dentist, pharmacist, vet, farmer, fisherman, worker, engineer, programmer, architect, accountant, lawyer, journalist, writer, artist, actor, singer, dancer, photographer, chef, waiter, baker, butcher, tailor, hairdresser, florist, builder, carpenter, electrician, plumber, mechanic, driver, pilot, flight attendant, soldier, firefighter, police officer, security guard, scientist, astronaut, tour guide, shop assistant"]
  ]],
  ["Nhà và trường", [
    ["house", "Trong nhà", "🏠", "living room, kitchen, bedroom, bathroom, dining room, balcony, attic, cellar, garage, roof, chimney, wall, window, door, floor, ceiling, stairs, hallway, sofa, armchair, table, chair, bookshelf, lamp, carpet, curtain, cushion, bed, mattress, pillow, blanket, sheet, wardrobe, mirror"],
    ["kitchen", "Đồ dùng nhà bếp", "🍳", "stove, oven, microwave, fridge, freezer, sink, kettle, rice cooker, dishwasher, blender, toaster, pot, frying pan, saucepan, knife, chopping board, bowl, plate, chopsticks, spoon, fork, teaspoon, cup, glass, mug, jug, teapot, tray, jar, napkin"],
    ["housework", "Việc nhà", "🧹", "housework, broom, mop, bucket, sponge, soap, detergent, dustbin, vacuum cleaner, washing machine, iron, laundry, sweep, wipe, scrub, dust, make the bed, do the washing-up, do the shopping"],
    ["garden", "Vườn và dụng cụ", "🌱", "lawn, flower, seed, soil, weed, hedge, fence, rake, spade, shovel, hose, watering can, wheelbarrow, lawnmower, ladder, hammer, nail, screw, screwdriver, saw, axe, rope, drill"],
    ["classroom", "Lớp học", "✏️", "teacher, student, classmate, desk, whiteboard, chalk, marker, notebook, textbook, workbook, pencil case, pen, pencil, rubber, sharpener, ruler, compass, protractor, calculator, glue, scissors, crayon, schoolbag, uniform, timetable, break time, canteen, library, lab, schoolyard, playground"],
    ["subject", "Môn học và hình học", "📐", "maths, literature, history, geography, science, physics, chemistry, biology, music, art, addition, subtraction, multiplication, division, fraction, decimal, equation, angle, triangle, square, rectangle, circle, oval, pentagon, hexagon, cube, sphere, cone, cylinder, pyramid, diameter, radius"]
  ]],
  ["Ăn và mặc", [
    ["fruit", "Trái cây", "🍉", "apple, banana, orange, mandarin, lemon, lime, grapefruit, pomelo, mango, papaya, pineapple, watermelon, melon, coconut, grape, strawberry, blueberry, raspberry, cherry, peach, plum, pear, apricot, avocado, dragon fruit, durian, jackfruit, guava, custard apple, longan, lychee, rambutan, mangosteen, passion fruit, starfruit, kiwi, pomegranate"],
    ["vegetable", "Rau củ", "🥕", "vegetable, carrot, potato, sweet potato, tomato, onion, garlic, ginger, cabbage, cauliflower, broccoli, lettuce, spinach, morning glory, celery, asparagus, cucumber, pumpkin, eggplant, bitter melon, radish, turnip, bean, pea, corn, chilli, mushroom, herb"],
    ["food", "Món ăn", "🍜", "rice, steamed rice, sticky rice, noodles, bread, soup, porridge, spring roll, rice paper, tofu, egg, omelette, chicken, beef, pork, lamb, bacon, sausage, ham, fish, salmon, tuna, shrimp, crab, squid, lobster, cheese, butter, yogurt, salad, sandwich, hamburger, pizza, spaghetti, pancake, cake, biscuit, ice cream, popcorn"],
    ["drink", "Đồ uống và gia vị", "🧃", "water, mineral water, milk, juice, lemonade, tea, coffee, smoothie, milkshake, soda, salt, sugar, pepper, fish sauce, soy sauce, vinegar, honey, oil, sauce, flour, sweet, salty, sour, bitter, spicy, delicious"],
    ["clothes", "Quần áo", "👕", "shirt, T-shirt, trousers, jeans, shorts, skirt, dress, suit, jacket, coat, raincoat, sweater, hoodie, uniform, tracksuit, pyjamas, swimsuit, underwear, socks, shoes, boots, sandals, slipper, sneakers, high heels, hat, cap, scarf, gloves, tie, belt, sunglasses, handbag, backpack, necklace, bracelet, earring, ring"]
  ]],
  ["Thiên nhiên", [
    ["pet", "Vật nuôi và chim", "🐓", "dog, puppy, cat, kitten, rabbit, hamster, goldfish, parrot, horse, donkey, cow, bull, ox, buffalo, goat, sheep, lamb, pig, piglet, chicken, hen, rooster, chick, duck, duckling, goose, turkey, pigeon, sparrow, crow, eagle, owl, swan, peacock, ostrich, penguin, woodpecker"],
    ["wild", "Động vật hoang dã", "🦁", "lion, tiger, leopard, cheetah, elephant, rhino, hippo, giraffe, zebra, bear, polar bear, panda, wolf, fox, deer, monkey, gorilla, chimpanzee, kangaroo, koala, camel, squirrel, hedgehog, otter, bat, snake, python, cobra, crocodile, lizard, frog, toad, tortoise, turtle"],
    ["sea", "Dưới nước và côn trùng", "🐙", "fish, shark, whale, dolphin, seal, octopus, squid, jellyfish, starfish, seahorse, crab, lobster, shrimp, coral, seaweed, ant, bee, butterfly, moth, caterpillar, dragonfly, firefly, grasshopper, cricket, beetle, ladybird, mosquito, fly, cockroach, spider, snail, worm, scorpion"],
    ["plant", "Cây và hoa", "🌻", "tree, root, trunk, branch, leaf, bud, petal, thorn, stem, seed, bush, grass, fern, moss, bamboo, pine, oak, willow, palm tree, cactus, rose, lotus, sunflower, daisy, lily, orchid, violet, peach blossom, apricot blossom"],
    ["weather", "Thời tiết", "⛅", "sunny, cloudy, windy, rainy, stormy, foggy, snowy, humid, overcast, chilly, hot, cold, warm, cool, drizzle, shower, rainbow, thunder, lightning, hail, frost, temperature, forecast"],
    ["land", "Phong cảnh và thiên tai", "⛰️", "mountain, hill, valley, cliff, cave, forest, jungle, desert, waterfall, river, stream, lake, sea, ocean, beach, island, peninsula, bay, field, meadow, volcano, earthquake, flood, drought, landslide, typhoon, tornado, tsunami, wildfire"],
    ["environment", "Môi trường", "♻️", "environment, pollution, air pollution, climate change, global warming, greenhouse effect, rubbish, waste, plastic, recycle, reuse, reduce, protect, save, energy, electricity, solar panel, wildlife, habitat, endangered, extinct, rainforest, ecosystem"],
    ["space", "Vũ trụ", "🚀", "sun, moon, star, planet, Earth, Mars, Venus, Jupiter, Saturn, comet, galaxy, universe, solar system, orbit, gravity, telescope, rocket, satellite, spaceship, space station, spacesuit, astronaut, alien, eclipse"]
  ]],
  ["Đi lại và ngoài phố", [
    ["transport", "Phương tiện", "🚲", "bicycle, motorbike, scooter, car, taxi, bus, minibus, coach, tram, truck, van, train, subway, plane, helicopter, boat, ship, ferry, speedboat, submarine, ambulance, fire engine, wheel, tyre, brake, pedal, handlebar, steering wheel, seat belt, helmet"],
    ["road", "Trên đường", "🚦", "road, street, pavement, crossroads, roundabout, zebra crossing, traffic light, traffic jam, road sign, bridge, tunnel, lane, highway, bus stop, petrol station, car park, pedestrian, passenger, driver, speed, accident, fine"],
    ["town", "Thành phố", "🏙️", "school, hospital, chemist's, post office, bank, library, museum, cinema, theatre, stadium, park, zoo, amusement park, swimming pool, market, supermarket, bakery, bookshop, department store, shopping centre, restaurant, hotel, town hall, police station, fire station, railway station, airport, pagoda, church, skyscraper"],
    ["travel", "Du lịch", "🧳", "passport, visa, ticket, suitcase, luggage, map, compass, tent, sleeping bag, campfire, backpack, sunscreen, life jacket, souvenir, tourist, tour guide, destination, sightseeing, landmark, resort, hostel, boarding pass, runway, flight"]
  ]],
  ["Vui chơi và sức khỏe", [
    ["sport", "Thể thao", "🏐", "football, volleyball, basketball, badminton, table tennis, tennis, baseball, rugby, swimming, running, cycling, gymnastics, athletics, karate, boxing, skiing, surfing, windsurfing, snorkelling, weightlifting, chess, goalkeeper, referee, team, coach, match, goal, score, racket, shuttlecock, trophy, medal, champion"],
    ["hobby", "Sở thích và âm nhạc", "🎸", "reading, drawing, painting, gardening, cooking, fishing, hiking, camping, dancing, skateboard, jigsaw, puppet, piano, guitar, violin, drum, flute, trumpet, orchestra, choir, melody, rhythm, concert, audience"],
    ["festival", "Lễ hội", "🏮", "Tet, New Year, lucky money, peach blossom, apricot blossom, kumquat tree, fireworks, lion dance, Mid-Autumn Festival, lantern, mooncake, Christmas, Easter, Halloween, Thanksgiving, parade, costume, feast, candle, gift, decorate, celebrate, wish"],
    ["health", "Sức khỏe", "🩺", "healthy, fever, cough, cold, flu, headache, toothache, stomachache, sore throat, backache, earache, sneeze, runny, dizzy, allergy, rash, bruise, wound, injury, bandage, plaster, medicine, pill, prescription, injection, vaccine, thermometer, first aid, X-ray, wheelchair, crutch, vitamin, diet, exercise"],
    ["tech", "Máy tính và mạng", "💻", "computer, laptop, tablet, smartphone, screen, keyboard, mouse, printer, charger, battery, headphones, microphone, loudspeaker, app, website, password, file, folder, download, upload, click, delete, search engine, social media, video call, wireless"],
    ["film", "Phim và truyện", "🎬", "film, comedy, cartoon, horror, thriller, documentary, science fiction, fantasy, actor, actress, director, character, plot, scene, subtitle, script, review, legend, fable, novel, poem, fairy, witch, wizard, giant, dragon, ghost, mermaid, prince, princess, hero"]
  ]],
  ["Từ dùng mỗi ngày", [
    ["colour", "Màu sắc và hoa văn", "🎨", "red, orange, yellow, green, blue, navy blue, turquoise, purple, violet, pink, brown, black, white, grey, beige, silver, golden, colourful, bright, dark, plain, striped"],
    ["opposite", "Tính từ trái nghĩa", "↔️", "big, small, long, short, high, low, wide, narrow, thick, thin, heavy, light, fast, slow, hard, soft, loud, quiet, clean, dirty, full, empty, wet, dry, cheap, expensive, easy, difficult, strong, weak, rough, smooth, deep, shallow, tight, loose"],
    ["money", "Mua sắm", "🛒", "money, cash, coin, change, price, bill, receipt, discount, bargain, sale, customer, cashier, queue, trolley, basket, packet, bottle, can, box, bag, loaf, slice, dozen, bunch, kilogram, gram, litre"],
    ["phrasal", "Cụm động từ", "🔗", "get up, wake up, put on, take off, turn on, turn off, turn up, turn down, look after, look for, look up, look forward to, pick up, throw away, give up, grow up, find out, set off, set up, run out of, get on, get off, get along with, try on, fill in, write down, work out, clean up, carry on, cut down on, break down, slow down, hurry up, come back"],
    ["chunk", "Cụm từ hay gặp", "💬", "make friends, make a decision, make a mistake, make progress, make a noise, do homework, do exercise, have breakfast, have a shower, have fun, have a cold, take a photo, take a break, take part in, take care of, take place, be good at, be keen on, be interested in, be afraid of, be famous for, be proud of, be different from, be similar to, be full of, at least, at last, at once, by heart, by chance, for example, from now on, in time, on time, on foot, once upon a time, as soon as, as well as, in front of, next to, instead of, because of, thanks to, in spite of"]
  ]]
];
T.diCung = `
accident|have an accident = gặp tai nạn; cause an accident = gây tai nạn; a serious accident = tai nạn nghiêm trọng; by accident = do vô ý
advice|give advice = khuyên; ask for advice = xin lời khuyên; follow advice = làm theo lời khuyên; a piece of advice = một lời khuyên
air|fresh air = không khí trong lành; clean air = không khí sạch; by air = bằng đường hàng không
answer|give an answer = đưa ra câu trả lời; the correct answer = câu trả lời đúng; answer the phone = nghe điện thoại
ask|ask a question = đặt câu hỏi; ask for help = nhờ giúp đỡ; ask for permission = xin phép
attention|pay attention to = chú ý tới; attract attention = thu hút sự chú ý
bath|have a bath = tắm bồn; run a bath = xả nước vào bồn
bed|go to bed = đi ngủ; make the bed = dọn giường; get out of bed = ra khỏi giường; a double bed = giường đôi
bicycle|ride a bicycle = đi xe đạp; repair a bicycle = sửa xe đạp; by bicycle = bằng xe đạp
book|read a book = đọc sách; borrow a book = mượn sách; return a book = trả sách; an interesting book = cuốn sách hay
break|break a glass = làm vỡ cái cốc; break a promise = thất hứa; break the rules = phạm luật; have a break = nghỉ giải lao
breakfast|have breakfast = ăn sáng; make breakfast = làm bữa sáng; skip breakfast = bỏ bữa sáng; a healthy breakfast = bữa sáng tốt cho sức khỏe
bus|catch a bus = bắt xe buýt; miss the bus = lỡ xe buýt; get on the bus = lên xe buýt; get off the bus = xuống xe buýt; wait for a bus = chờ xe buýt
chance|have a chance = có cơ hội; miss a chance = bỏ lỡ cơ hội; a good chance = cơ hội tốt; take a chance = liều thử
choice|make a choice = lựa chọn; have no choice = không có lựa chọn; a wide choice = nhiều lựa chọn
clothes|put on clothes = mặc quần áo; take off clothes = cởi quần áo; warm clothes = quần áo ấm; wash clothes = giặt quần áo; second-hand clothes = quần áo cũ
club|join a club = tham gia câu lạc bộ; start a club = lập câu lạc bộ; a member of a club = thành viên câu lạc bộ
cold|catch a cold = bị cảm lạnh; have a bad cold = bị cảm nặng; feel cold = thấy lạnh
community|community service = hoạt động phục vụ cộng đồng; the local community = cộng đồng địa phương; help the community = giúp đỡ cộng đồng
computer|use a computer = dùng máy tính; turn on a computer = bật máy tính; a computer game = trò chơi máy tính
conversation|have a conversation = trò chuyện; start a conversation = bắt chuyện; a long conversation = cuộc trò chuyện dài
dance|do a dance = nhảy một điệu; a folk dance = điệu múa dân gian; dance to music = nhảy theo nhạc
day|have a nice day = chúc một ngày tốt lành; the other day = hôm nọ; all day = cả ngày; a rainy day = ngày mưa
decision|make a decision = ra quyết định; a difficult decision = quyết định khó; a wise decision = quyết định khôn ngoan
diet|a healthy diet = chế độ ăn lành mạnh; a balanced diet = chế độ ăn cân bằng; go on a diet = ăn kiêng
difference|make a difference = tạo ra thay đổi; tell the difference = phân biệt được; a big difference = khác biệt lớn
dinner|have dinner = ăn tối; cook dinner = nấu bữa tối; invite sb to dinner = mời ai ăn tối
dream|have a dream = có giấc mơ; a bad dream = cơn ác mộng; a dream comes true = giấc mơ thành sự thật
drink|a cold drink = đồ uống lạnh; a soft drink = nước ngọt; drink enough water = uống đủ nước
effort|make an effort = nỗ lực; put effort into = bỏ công sức vào; a great effort = nỗ lực lớn
electricity|save electricity = tiết kiệm điện; generate electricity = phát điện; use electricity = dùng điện
energy|solar energy = năng lượng mặt trời; renewable energy = năng lượng tái tạo; save energy = tiết kiệm năng lượng; a source of energy = nguồn năng lượng
environment|protect the environment = bảo vệ môi trường; harm the environment = gây hại môi trường; a clean environment = môi trường sạch
exam|take an exam = dự thi; pass an exam = thi đỗ; fail an exam = thi trượt; prepare for an exam = ôn thi
example|give an example = nêu ví dụ; a good example = ví dụ hay, tấm gương tốt; set an example = làm gương; for example = ví dụ
exercise|do exercise = tập thể dục; take exercise = tập thể dục; get enough exercise = vận động đủ; regular exercise = tập luyện đều đặn
experience|have an experience = có trải nghiệm; an unforgettable experience = trải nghiệm khó quên; gain experience = tích lũy kinh nghiệm
eye|open your eyes = mở mắt; close your eyes = nhắm mắt; keep an eye on = để mắt tới; sore eyes = đau mắt
family|start a family = lập gia đình; a large family = gia đình đông người; a family member = thành viên gia đình; the whole family = cả nhà
festival|celebrate a festival = ăn mừng lễ hội; hold a festival = tổ chức lễ hội; a traditional festival = lễ hội truyền thống; attend a festival = dự lễ hội
film|watch a film = xem phim; see a film = đi xem phim; make a film = làm phim; a gripping film = phim lôi cuốn; the main character of a film = nhân vật chính của phim
fire|catch fire = bốc cháy; put out a fire = dập lửa; make a fire = nhóm lửa; on fire = đang cháy
food|healthy food = đồ ăn lành mạnh; fast food = đồ ăn nhanh; junk food = đồ ăn vặt ít dinh dưỡng; local food = món địa phương; waste food = lãng phí thức ăn
friend|make friends = kết bạn; a close friend = bạn thân; an old friend = bạn cũ; best friend = bạn thân nhất
fun|have fun = vui chơi; great fun = rất vui; just for fun = chỉ để cho vui; make fun of = chế giễu
game|play a game = chơi trò chơi; win a game = thắng trận; lose a game = thua trận; a board game = trò chơi trên bàn cờ
goal|score a goal = ghi bàn; achieve a goal = đạt mục tiêu; set a goal = đặt mục tiêu
habit|a good habit = thói quen tốt; a bad habit = thói quen xấu; eating habits = thói quen ăn uống; break a habit = bỏ thói quen
hair|long hair = tóc dài; curly hair = tóc xoăn; brush your hair = chải tóc; have a haircut = cắt tóc
hand|shake hands = bắt tay; hold hands = nắm tay; raise your hand = giơ tay; wash your hands = rửa tay; give sb a hand = giúp ai một tay
health|good health = sức khỏe tốt; bad for your health = có hại cho sức khỏe; improve your health = cải thiện sức khỏe; health problem = vấn đề sức khỏe
help|need help = cần giúp đỡ; ask for help = nhờ giúp; offer help = đề nghị giúp; help with homework = giúp làm bài tập
hobby|have a hobby = có sở thích; take up a hobby = bắt đầu một sở thích; share a hobby = có chung sở thích; an unusual hobby = sở thích khác lạ
holiday|go on holiday = đi nghỉ; a summer holiday = kì nghỉ hè; a public holiday = ngày nghỉ lễ; spend a holiday = trải qua kì nghỉ
home|go home = về nhà; stay at home = ở nhà; leave home = rời nhà; get home = về tới nhà
homework|do homework = làm bài tập; finish homework = làm xong bài tập; hand in homework = nộp bài tập; forget your homework = quên bài tập
idea|have an idea = có ý tưởng; a good idea = ý hay; come up with an idea = nghĩ ra ý tưởng; share ideas = chia sẻ ý tưởng
information|find information = tìm thông tin; useful information = thông tin hữu ích; a piece of information = một thông tin; look for information = tìm kiếm thông tin
instrument|play an instrument = chơi nhạc cụ; a musical instrument = nhạc cụ; a traditional instrument = nhạc cụ truyền thống
job|get a job = tìm được việc; lose a job = mất việc; do a good job = làm tốt; a part-time job = việc bán thời gian; a well-paid job = việc lương cao
journey|go on a journey = đi một chuyến; a long journey = chuyến đi dài; have a safe journey = chúc đi đường bình an
language|learn a language = học một ngôn ngữ; a foreign language = ngoại ngữ; official language = ngôn ngữ chính thức; speak a language = nói một thứ tiếng
lesson|have a lesson = có tiết học; learn a lesson = rút ra bài học; teach sb a lesson = dạy ai một bài học; a piano lesson = buổi học đàn piano
letter|write a letter = viết thư; send a letter = gửi thư; get a letter = nhận thư; a capital letter = chữ in hoa
life|city life = cuộc sống thành phố; a healthy life = cuộc sống khỏe mạnh; save sb's life = cứu mạng ai; daily life = cuộc sống hằng ngày
light|turn on the light = bật đèn; turn off the light = tắt đèn; bright light = ánh sáng mạnh; a traffic light = đèn giao thông
lunch|have lunch = ăn trưa; a packed lunch = bữa trưa mang theo; a lunch break = giờ nghỉ trưa
medicine|take medicine = uống thuốc; cough medicine = thuốc ho; traditional medicine = y học cổ truyền
mistake|make a mistake = mắc lỗi; correct a mistake = sửa lỗi; learn from mistakes = học từ sai lầm; by mistake = do nhầm lẫn
money|save money = tiết kiệm tiền; spend money = tiêu tiền; earn money = kiếm tiền; raise money = gây quỹ; pocket money = tiền tiêu vặt
museum|visit a museum = thăm bảo tàng; a history museum = bảo tàng lịch sử; an art museum = bảo tàng mĩ thuật
music|listen to music = nghe nhạc; play music = chơi nhạc; loud music = nhạc to; folk music = nhạc dân gian; classical music = nhạc cổ điển
news|good news = tin vui; bad news = tin buồn; a piece of news = một mẩu tin; watch the news = xem thời sự
noise|make a noise = làm ồn; a loud noise = tiếng ồn lớn; noise pollution = ô nhiễm tiếng ồn
opinion|give an opinion = nêu ý kiến; in my opinion = theo ý tôi; ask for an opinion = hỏi ý kiến
party|have a party = mở tiệc; go to a party = đi dự tiệc; a birthday party = tiệc sinh nhật; invite sb to a party = mời ai dự tiệc
phone|answer the phone = nghe máy; use a phone = dùng điện thoại; a mobile phone = điện thoại di động; talk on the phone = nói chuyện điện thoại
photo|take a photo = chụp ảnh; a family photo = ảnh gia đình; an old photo = tấm ảnh cũ
picture|draw a picture = vẽ tranh; paint a picture = vẽ tranh màu; take a picture = chụp ảnh; hang a picture = treo tranh
plan|make a plan = lập kế hoạch; have a plan = có kế hoạch; plan a trip = lên kế hoạch chuyến đi; change your plan = đổi kế hoạch
plant|plant trees = trồng cây; water the plants = tưới cây; grow plants = trồng cây; a pot plant = cây trong chậu
plastic|a plastic bag = túi ni lông; a plastic bottle = chai nhựa; recycle plastic = tái chế nhựa; single-use plastic = nhựa dùng một lần
pollution|air pollution = ô nhiễm không khí; water pollution = ô nhiễm nước; cause pollution = gây ô nhiễm; reduce pollution = giảm ô nhiễm
present|give a present = tặng quà; open a present = mở quà; a birthday present = quà sinh nhật; wrap a present = gói quà
prize|win a prize = đoạt giải; first prize = giải nhất; give a prize = trao giải
problem|have a problem = gặp vấn đề; solve a problem = giải quyết vấn đề; a serious problem = vấn đề nghiêm trọng; cause a problem = gây ra vấn đề
progress|make progress = tiến bộ; good progress = tiến bộ tốt; slow progress = tiến bộ chậm
promise|make a promise = hứa; keep a promise = giữ lời hứa; break a promise = thất hứa
question|ask a question = đặt câu hỏi; answer a question = trả lời câu hỏi; a difficult question = câu hỏi khó
rain|heavy rain = mưa to; light rain = mưa nhỏ; pour with rain = mưa như trút; stop raining = tạnh mưa
road|cross the road = qua đường; a busy road = đường đông; a narrow road = đường hẹp; road safety = an toàn giao thông
rubbish|throw away rubbish = vứt rác; collect rubbish = nhặt rác; pick up rubbish = nhặt rác; a rubbish bin = thùng rác
rule|follow the rules = tuân theo luật; break the rules = phạm luật; obey traffic rules = tuân thủ luật giao thông; school rules = nội quy trường
school|go to school = đi học; start school = bắt đầu đi học; leave school = ra trường; after school = sau giờ học; a boarding school = trường nội trú
seat|have a seat = mời ngồi; take a seat = ngồi xuống; an empty seat = ghế trống; a seat belt = dây an toàn
shopping|go shopping = đi mua sắm; do the shopping = đi chợ; a shopping list = danh sách mua đồ; online shopping = mua hàng trên mạng
shower|have a shower = tắm vòi sen; a cold shower = tắm nước lạnh; a heavy shower = cơn mưa rào to
skin|dry skin = da khô; protect your skin = bảo vệ da; sensitive skin = da nhạy cảm
sleep|go to sleep = đi ngủ; get enough sleep = ngủ đủ giấc; fall asleep = ngủ thiếp đi; a good night's sleep = giấc ngủ ngon
smoke|heavy smoke = khói dày đặc; smoke a cigarette = hút thuốc; give up smoking = bỏ thuốc lá
song|sing a song = hát một bài; a folk song = bài dân ca; write a song = sáng tác bài hát
speed|at high speed = với tốc độ cao; the speed limit = giới hạn tốc độ; reduce speed = giảm tốc độ
sport|do sport = tập thể thao; play sports = chơi thể thao; a team sport = môn đồng đội; a sports club = câu lạc bộ thể thao
story|tell a story = kể chuyện; read a story = đọc truyện; a short story = truyện ngắn; a funny story = truyện cười
sun|the sun rises = mặt trời mọc; the sun sets = mặt trời lặn; in the sun = dưới nắng; strong sun = nắng gắt
talk|talk to a friend = nói chuyện với bạn; talk about = nói về; give a talk = thuyết trình
team|join a team = vào đội; a football team = đội bóng; work as a team = làm việc nhóm; a team leader = đội trưởng
teeth|brush your teeth = đánh răng; healthy teeth = răng khỏe; have toothache = bị đau răng
test|take a test = làm bài kiểm tra; pass a test = qua bài kiểm tra; a test tomorrow = bài kiểm tra ngày mai
time|have a good time = vui vẻ; spend time = dành thời gian; waste time = phí thời gian; save time = tiết kiệm thời gian; free time = thời gian rảnh
traffic|heavy traffic = giao thông đông đúc; a traffic jam = tắc đường; traffic rules = luật giao thông; a traffic light = đèn giao thông
train|catch a train = bắt tàu; miss a train = lỡ tàu; by train = bằng tàu hỏa; a fast train = tàu nhanh
tree|plant a tree = trồng cây; climb a tree = trèo cây; cut down a tree = chặt cây; a tall tree = cây cao
trip|go on a trip = đi chơi xa; a school trip = chuyến tham quan của trường; a day trip = chuyến đi trong ngày; have a good trip = chúc đi vui
trouble|get into trouble = gặp rắc rối; have trouble with = gặp khó khăn với; cause trouble = gây rắc rối
visit|pay a visit to = đến thăm; visit a friend = thăm bạn; a short visit = chuyến thăm ngắn
voice|a loud voice = giọng to; a soft voice = giọng nhẹ nhàng; lower your voice = nói nhỏ lại; the passive voice = thể bị động
volunteer|do volunteer work = làm tình nguyện; work as a volunteer = làm tình nguyện viên; volunteer to help = tình nguyện giúp
walk|go for a walk = đi dạo; walk to school = đi bộ đến trường; a long walk = chuyến đi bộ dài; walk the dog = dắt chó đi dạo
water|drink water = uống nước; boil water = đun nước; save water = tiết kiệm nước; clean water = nước sạch; hot water = nước nóng
way|on the way home = trên đường về; ask the way = hỏi đường; lose your way = lạc đường; in this way = bằng cách này
weather|bad weather = thời tiết xấu; good weather = thời tiết đẹp; the weather forecast = dự báo thời tiết; hot weather = trời nóng
weight|lose weight = giảm cân; gain weight = tăng cân; put on weight = tăng cân; a healthy weight = cân nặng hợp lí
wind|a strong wind = gió mạnh; a light wind = gió nhẹ; wind power = năng lượng gió
wish|make a wish = ước; best wishes = lời chúc tốt đẹp nhất; wish sb luck = chúc ai may mắn
work|go to work = đi làm; hard work = công việc vất vả; work hard = làm việc chăm chỉ; at work = ở chỗ làm; do volunteer work = làm tình nguyện
world|around the world = khắp thế giới; all over the world = khắp thế giới; travel the world = đi vòng quanh thế giới; a world record = kỉ lục thế giới
`;
})();
