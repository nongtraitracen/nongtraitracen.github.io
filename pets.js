// DANH SÁCH CHIBI. Thêm bé mới: chạy tools/them-chibi.py rồi thêm một dòng ở đây.
// g: tác phẩm gốc (game, phim), từ điển lọc theo đây | n: tên | r: độ hiếm (common, rare, epic, legendary, mythic, secret, chibi) | fav: món thích nhất
// rate: tốc độ tụt [no, sạch, vui, sức], 1 là bình thường | run: khả năng tự chạy nhảy 0..1 | say: một câu tính cách
const PETS={
 haru:{g:'Uma Musume',n:'Haru Urara',r:'common',fav:'carrot',rate:[1.1,1.1,.8,1.1],run:.4,say:'Lúc nào cũng muốn chạy'},
 mambo:{g:'Uma Musume',n:'Matikanetannhauser',r:'common',fav:'bread',rate:[1,1,.9,1],run:.25,say:'Vui vẻ, dễ chiều'},
 doto:{g:'Uma Musume',n:'Meisho Doto',r:'common',fav:'cake',rate:[1,1.5,1.1,1],run:.2,say:'Hậu đậu nên rất dễ lấm bẩn'},
 cafe:{g:'Uma Musume',n:'Manhattan Cafe',r:'rare',fav:'coffee',rate:[.9,.8,1,.9],run:.1,say:'Trầm tính, thích cà phê sữa'},
 agnes:{g:'Uma Musume',n:'Agnes Tachyon',r:'rare',fav:'cake',rate:[1,1.1,.9,1.2],run:.15,say:'Mê thí nghiệm, hay quên ngủ'},
 rice:{g:'Uma Musume',n:'Rice Shower',r:'rare',fav:'bread',rate:[1,.9,1.2,1],run:.15,say:'Nhút nhát, cần được vỗ về'},
 oguri:{g:'Uma Musume',n:'Oguri Cap',r:'epic',fav:'rice',rate:[1.9,.9,.8,.9],run:.2,say:'Bụng không đáy, luôn đói'},
 goldship:{g:'Uma Musume',n:'Gold Ship',r:'epic',fav:'noodle',rate:[1.1,1.2,1.5,.8],run:.5,say:'Nghịch nhất sân, chóng chán'},
 koyuki:{g:'Blue Archive',n:'Koyuki',r:'legendary',fav:'cake',rate:[1,1,1.3,1],run:.45,say:'Lém lỉnh, đứng yên không nổi'},
 exusiai:{g:'Arknights',n:'Exusiai',r:'mythic',fav:'cake',rate:[1.1,.9,.8,1],run:.3,say:'Hoạt bát, mê đồ ngọt'},
 staygold:{g:'Uma Musume',n:'Stay Gold',r:'secret',fav:'noodle',rate:[1,1.1,1,.8],run:.3,say:'Thích lang thang một mình'},
 speaki:{g:'Trickcal',n:'Speaki',r:'chibi',fav:'carrot',rate:[1.2,1,1.2,1.2],run:.35,say:'Bé xíu, hay mè nheo'}};
