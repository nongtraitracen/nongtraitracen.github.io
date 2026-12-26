// QUAN HỆ GIỮA CÁC BÉ. Khoá là hai id xếp theo bảng chữ cái, nối bằng '|'. Nguồn ở nguon/quan-he.md
// t: tên quan hệ | start: điểm thân ban đầu 10..40 | scenes: 3 cảnh, mỗi cảnh 2 tới 4 câu [id,câu], mỗi câu tối đa 34 ký tự
export const BONDS={
 'ellen|miyabi':{t:'Người tu luyện, người ngủ đông',start:22,scenes:[
  [['miyabi','Bạn ngủ đứng. Luyện lâu chưa?'],['ellen','Khò... hả? Luyện gì cơ?'],['miyabi','Quên cả mình đang luyện. Giỏi.']],
  [['ellen','Kẹo này vị dưa lưới, ăn không?'],['miyabi','Ba phần dưa. Bảy phần đường.'],['ellen','Ăn thôi mà cũng chấm điểm...']],
  [['miyabi','Một nhát là xong.'],['ellen','Một kéo là xong.'],['miyabi','Vậy còn nửa ngày. Luyện tiếp.'],['ellen','Không. Ngủ.']]]},
 'miyabi|oguri':{t:'Người đãi, người ăn hết',start:28,scenes:[
  [['miyabi','Mình mua hết bánh của tiệm rồi.'],['oguri','Mình ăn hết bánh của tiệm rồi.'],['miyabi','Nhanh. Đáng nể.']],
  [['oguri','Dưa này ngọt lắm.'],['miyabi','Bạn nếm được mấy phần dưa?'],['oguri','Mười phần. Mình ăn cả quả.']],
  [['miyabi','Tô mì này cay. Là thử thách.'],['oguri','Thêm mười tô thử thách nữa nhé.'],['miyabi','...Mình còn phải luyện nhiều.']]]},
 'agnes|cafe':{t:'Bạn học kiêm đối thủ',start:32,scenes:[
  [['agnes','Cafe, thử lọ màu tím này nhé?'],['cafe','Không.'],['agnes','Còn lọ màu xanh thì sao?'],['cafe','Cũng không.']],
  [['cafe','Đêm qua bạn lại thức trắng.'],['agnes','Khoa học đâu có biết ngủ!'],['cafe','Đi ngủ. Ngay bây giờ.'],['agnes','...Vâng.']],
  [['agnes','Trà này phải thật nhiều đường.'],['cafe','Cà phê của mình thì không cần.'],['agnes','Đắng thế mà uống được, lạ thật!']]]},
 'cafe|rice':{t:'Bạn leo núi',start:26,scenes:[
  [['cafe','Hôm nào mình lại leo núi nhé.'],['rice','Vâng! Mình sẽ nắm cơm mang theo.'],['cafe','Mình mang bình cà phê ấm.']],
  [['rice','Trời mưa, mình thấy buồn buồn...'],['cafe','Nhìn cửa kính này. Mình vẽ mèo.'],['rice','A, dễ thương quá!']],
  [['cafe','Bạn ấy cũng đang ngồi cạnh Rice.'],['rice','Ơ... b-bạn nào cơ ạ?'],['cafe','Đừng sợ. Bạn ấy hiền lắm.']]]},
 'doto|haru':{t:'Bạn tiếp thêm niềm vui',start:28,scenes:[
  [['doto','Mình lại vấp ngã nữa rồi...'],['haru','Đứng dậy được là giỏi lắm đó!'],['doto','Nghe vậy mình đỡ buồn hẳn ạ.']],
  [['haru','Doto ơi, chạy đua không nào?'],['doto','Mình chậm lắm, có sao không ạ?'],['haru','Không sao, cùng chạy là vui rồi!']],
  [['doto','Haru lúc nào cũng tươi ghê.'],['haru','Vì có Doto chơi cùng mà!'],['doto','M-mình cũng có ích sao ạ?'],['haru','Có chứ, nhiều ơi là nhiều!']]]},
 'doto|rice':{t:'Bạn đi lễ đầu năm',start:18,scenes:[
  [['doto','Mình rút được quẻ tốt, sợ quá!'],['rice','Hít sâu nào, tốt là vui mà.'],['doto','Hít vào... thở ra... Hắt xì!']],
  [['rice','Hôm nay mình lại hơi xui...'],['doto','Mình cũng thế, đi chung nhé ạ?'],['rice','Có bạn thì đỡ sợ hơn hẳn.']],
  [['doto','Xin lỗi, mình đứng chắn lối ạ?'],['rice','K-không, là lỗi của mình ạ!'],['doto','Vậy... mình cùng xin lỗi nhé?'],['rice','Hihi, vâng ạ.']]]},
 'goldship|oguri':{t:'Chủ quán mì và khách',start:22,scenes:[
  [['goldship','Mì xào Gold Ship đây, mại dô!'],['oguri','Cho mình hết chỗ đó.'],['goldship','Hết là hết cả chảo hả?!']],
  [['goldship','Thi ăn đi! Lần này ta thắng!'],['oguri','Thi à? Mình tưởng là bữa phụ.'],['goldship','Thôi, ta xin đầu hàng ạ...']],
  [['goldship','Đoán xem trong mì có gì nào?'],['oguri','Có mì.'],['goldship','Chuẩn! Thưởng thêm một đĩa!'],['oguri','Mình đoán tiếp được không?']]]},
 'goldship|rice':{t:'Đồng đội Sirius',start:26,scenes:[
  [['rice','Có người bảo mình là kẻ xấu...'],['goldship','Ai? Để ta ném cá vào họ!'],['rice','Đ-đừng ném, tội con cá ạ...']],
  [['goldship','Rice, sáng nay ăn gì thế?'],['rice','Bánh mì ạ...'],['goldship','Tên là gạo mà lại ăn bánh mì!'],['rice','Đ-đừng nói to thế ạ!']],
  [['goldship','Cười lên, thuyền viên Rice!'],['rice','Thế này... được chưa ạ?'],['goldship','Đẹp! Cả tàu sáng rực luôn!']]]},
 'goldship|staygold':{t:'Cùng phòng, cha con thật',start:38,scenes:[
  [['goldship','Lão đại về rồi! Quà đâu quà đâu?'],['staygold','Một hòn đá. Nhặt ở xa lắm.'],['goldship','Báu vật! Ta sẽ đặt tên cho nó!']],
  [['staygold','Sao giường mình đầy cát thế?'],['goldship','Ta mang biển về cho đỡ nhớ!'],['staygold','Ừ. Cũng được.']],
  [['goldship','Mai lên đường cho ta theo với!'],['staygold','Không có bản đồ đâu đấy.'],['goldship','Càng tốt! Lạc mới là phiêu lưu!'],['staygold','Hừm. Giống mình thật.']]]},
 'haru|rice':{t:'Bạn thân trái tính',start:36,scenes:[
  [['haru','Rice ơi, đi hội với mình nha!'],['rice','Mình đi cùng có xui không ạ?'],['haru','Có Rice đi cùng là may nhất!']],
  [['rice','Mình vẽ Haru đang chạy nè...'],['haru','Oa, vẽ thêm Rice bên cạnh đi!'],['rice','V-vâng, vẽ hai đứa nắm tay nhé.']],
  [['haru','Hôm nay mình lại về bét nè!'],['rice','Haru không buồn sao ạ?'],['haru','Chạy vui mà! Mai chạy tiếp!'],['rice','Mình muốn được như Haru.']]]},
 'mambo|rice':{t:'Bạn và đối thủ',start:28,scenes:[
  [['mambo','Rice, lần tới mình thắng nhé!'],['rice','M-mình cũng sẽ cố hết sức ạ.'],['mambo','Hứa rồi đó, ngoéo tay nào!']],
  [['rice','Mũi bạn chảy máu kìa!'],['mambo','Hăng quá thôi, không sao đâu!'],['rice','Khăn đây ạ, ngồi nghỉ chút đi.']],
  [['mambo','Hô theo mình nhé: cố lên, hây!'],['rice','C-cố lên... hây...'],['mambo','To hơn chút là chuẩn luôn!']]]},
 'mambo|miku':{t:'Bạn song ca',start:28,scenes:[
  [['mambo','Mình bè cho nha!'],['miku','Một, hai, ba, hát!'],['mambo','Hây hây! Hợp quá trời!']],
  [['miku','Đoạn này lên cao lắm đó.'],['mambo','Lên không nổi thì mình hô!'],['miku','Hô cũng thành bài hát mà!']],
  [['mambo','Hát bình thường có sao không?'],['miku','Hát vui là hay nhất rồi!'],['mambo','Vậy mình hát cả ngày luôn!']]]},
 'exusiai|miku':{t:'Bạn mở tiệc',start:26,scenes:[
  [['exusiai','Tiệc thiếu mỗi ca sĩ thôi!'],['miku','Có mình đây! Bật nhạc lên!'],['exusiai','Thế thì bánh táo tới liền!']],
  [['miku','Loa để góc này được không?'],['exusiai','Được! To hết cỡ luôn nhé!'],['miku','Cả vườn sẽ thức mất thôi!']],
  [['exusiai','Đơn giao gấp: một ca sĩ!'],['miku','Ký nhận ở đâu vậy?'],['exusiai','Ký lên bánh này nè!']]]},
 'koyuki|miku':{t:'Ca sĩ và fan hàng đầu',start:24,scenes:[
  [['koyuki','Quay trăm lượt mới ra một vé!'],['miku','Vậy bài này tặng bạn nhé!'],['koyuki','Đáng lắm! Mai mình quay tiếp!']],
  [['miku','Ai đổi danh sách bài hát rồi?'],['koyuki','Đ-đâu phải mình đâu nha!'],['miku','Toàn bài bạn thích luôn đó.']],
  [['koyuki','Mật mã của mình là 3939 đó!'],['miku','Suỵt, nói ra mất rồi kìa!'],['koyuki','Ơ... thôi chết!']]]},
 'nuonuo|phibi':{t:'Bạn thân nhất',start:38,scenes:[
  [['phibi','Nuo Nuo ơi, chupi!'],['nuonuo','...Ừ. Chupi.'],['phibi','Oa! Bạn nói chupi rồi kìa!']],
  [['nuonuo','Bánh kếp. Phần bạn đây.'],['phibi','Mình chia đôi nha, chupi!'],['nuonuo','...Nửa to cho bạn.']],
  [['phibi','Gió thổi mũ mình bay rồi!'],['nuonuo','Đứng yên. Mình nhặt cho.'],['phibi','Nuo Nuo là nhất luôn!']]]},
 'phibi|speaki':{t:'Nói mỗi bạn một kiểu',start:24,scenes:[
  [['phibi','Chupi chupi?'],['speaki','Em cũng thích bí ngô!'],['phibi','Chupi! Hiểu nhau ghê!']],
  [['speaki','Nhìn em nè, nhìn em nè!'],['phibi','Mình đang nhìn nè, chupi!'],['speaki','Cho em đội thử mũ đi mà!']],
  [['speaki','Em là Phoebe nè, chupi!'],['phibi','Chupi! Giống như soi gương luôn!'],['speaki','Vậy bạn làm Speaki đi, tới lượt!']]]},
 'oguri|phibi':{t:'Bạn chia bánh',start:22,scenes:[
  [['phibi','Hôm nay là ngày bánh, chupi!'],['oguri','Mình ngửi thấy từ sáng rồi.'],['phibi','Vậy mình cắt đôi nha!']],
  [['oguri','Nửa của bạn... ăn chưa?'],['phibi','Chưa, bạn ăn nữa hả?'],['oguri','Mình chỉ hỏi thôi. Thật đó.']],
  [['phibi','Mây kia giống cái bánh!'],['oguri','Đừng nói nữa, mình đói.'],['phibi','Chupi! Đi kiếm bánh thôi!']]]},
 'phibi|rice':{t:'Bạn ngắm mây',start:20,scenes:[
  [['rice','Mây kia... giống bông hồng.'],['phibi','Chupi! Giống thật nè!'],['rice','M-may quá, bạn cũng thấy.']],
  [['phibi','Ngồi dưới mũ mình cho mát!'],['rice','Chật cho bạn mất...'],['phibi','Mũ to lắm, vừa hai đứa!']],
  [['rice','Mình hái được hoa này.'],['phibi','Cài lên mũ nha, chupi!'],['rice','Đẹp quá... mình vui lắm.']]]},
 'nuonuo|oguri':{t:'Đầu bếp và khách ruột',start:28,scenes:[
  [['nuonuo','Một cái. Hoàn hảo.'],['oguri','Mình ăn một miếng hết rồi.'],['nuonuo','...Để mình làm tiếp.']],
  [['oguri','Có thể thêm một trăm cái không?'],['nuonuo','...Hết bột trước đã.'],['oguri','Vậy chín mươi chín cũng được.']],
  [['nuonuo','Ngon không?'],['oguri','Ngon. Bát nữa... à, đĩa nữa.'],['nuonuo','Ừ. Mình biết mà.']]]},
 'cafe|nuonuo':{t:'Hội ít nói',start:30,scenes:[
  [['cafe','...'],['nuonuo','...'],['cafe','Hôm nay nói chuyện vui thật.']],
  [['nuonuo','Bánh kếp. Hợp cà phê.'],['cafe','Bạn ấy cũng muốn một miếng.'],['nuonuo','Ừ. Mình làm ba phần.']],
  [['cafe','Chỗ này yên tĩnh.'],['nuonuo','Ừ. Đừng nói cho Mambo.'],['cafe','...Bạn ấy đang hát kìa.']]]},
 'mambo|nuonuo':{t:'Ca sĩ và nhạc trưởng',start:22,scenes:[
  [['mambo','Một, hai, hây!'],['nuonuo','Lệch nửa nhịp.'],['mambo','Lệch mà vui là được mà!']],
  [['nuonuo','Nhìn đũa mình này.'],['mambo','Ủa, đang khuấy bột mà?'],['nuonuo','...Vừa khuấy vừa chỉ huy.']],
  [['mambo','Bạn cười một cái coi nào!'],['nuonuo','Mình đang cười đấy.'],['mambo','Hây! Vậy là vui dữ lắm rồi!']]]},
 'oguri|tamamo':{t:'Bạn thân kiêm người lo cơm',start:36,scenes:[
  [['tamamo','Lại ăn hết nồi rồi hả?!'],['oguri','Còn cái nồi thôi.'],['tamamo','Đừng có nhìn cái nồi!']],
  [['oguri','Tama ăn ít quá.'],['tamamo','No rồi! Phần này cho bạn đó.'],['oguri','Bạn là người tốt nhất.']],
  [['tamamo','Lần này mình chạy thắng nhé!'],['oguri','Ừ. Ai thua thì nấu cơm.'],['tamamo','Kiểu gì mình cũng phải nấu!']]]},
 'doto|opera':{t:'Ngôi sao và người hâm mộ',start:36,scenes:[
  [['opera','Doto, hôm nay mình đẹp cỡ nào?'],['doto','Đ-đẹp chói mắt luôn ạ!'],['opera','Nhắm mắt cũng thấy đúng không!']],
  [['doto','Mình làm đổ phông màn rồi ạ...'],['opera','Tuyệt! Màn mở bất ngờ quá!'],['doto','Ơ... vậy là được ạ?']],
  [['opera','Vai chính còn lại là của bạn.'],['doto','M-mình vấp giữa sân khấu mất!'],['opera','Thì mình đỡ. Thế mới là kịch!']]]},
 'exusiai|gummy':{t:'Hội bếp và tiệc',start:30,scenes:[
  [['gummy','Bánh sắp chín, đừng mở lò nha!'],['exusiai','Mình hé một tí xíu thôi mà!'],['gummy','Xẹp mất rồi! Đền mình đi!']],
  [['exusiai','Tiệc tối nay mấy người ăn?'],['gummy','Mình nấu cho hai mươi người!'],['exusiai','Mới mời ba, để mời thêm!']],
  [['gummy','Súp nóng đây, giao giúp nhé!'],['exusiai','Có mặt! Không đổ một giọt!'],['gummy','Về nhanh, phần bạn còn nóng!']]]},
 'exusiai|lappland':{t:'Người quen lắm chuyện',start:22,scenes:[
  [['lappland','Cười hoài không mỏi à?'],['exusiai','Bạn cũng đang cười mà!'],['lappland','Ha! Bị bắt quả tang rồi.']],
  [['exusiai','Tới dự tiệc đi, có ghế trống!'],['lappland','Mình tới là loạn đấy nhé.'],['exusiai','Loạn mới đúng là tiệc!']],
  [['lappland','Đua giao hàng không, tóc đỏ?'],['exusiai','Chơi! Thua thì rửa bát!'],['lappland','Găng tay rửa bát đâu? Hỏi thôi.']]]},
 'aris|koyuki':{t:'Bạn chơi game cùng trường',start:32,scenes:[
  [['koyuki','Mình biết mã gian lận đó!'],['aris','Anh hùng không gian lận đâu ạ!'],['koyuki','...Mã nhặt thêm kẹo thôi mà.']],
  [['aris','Koyuki là nghề đạo tặc ạ?'],['koyuki','Này! Là thiên tài mở khoá!'],['aris','Aris ghi vào sổ: đạo tặc giỏi.']],
  [['koyuki','Rút thăm hộp này đi, may lắm!'],['aris','Aris được... một tờ giấy trắng!'],['koyuki','Hiếm gì, mình toàn bốc trúng nó!']]]},
 'hikari|koyuki':{t:'Hội trốn việc',start:24,scenes:[
  [['koyuki','Giấu mình với, họ đang tìm!'],['hikari','Toa ba. Có gối đấy.'],['koyuki','Bạn chuẩn bị sẵn luôn hả?!']],
  [['hikari','Hôm nay bạn phải làm việc mà.'],['koyuki','Bạn cũng thế còn gì!'],['hikari','Suỵt. Hai ta chưa gặp nhau.']],
  [['koyuki','Đoán số vé, thua mất bánh nha!'],['hikari','Vé trong tay mình đây này.'],['koyuki','Ăn gian! ...Dạy mình đi!']]]},
 'aris|hikari':{t:'Trưởng tàu và hành khách',start:20,scenes:[
  [['aris','Tàu này đi tới lâu đài quỷ ạ?'],['hikari','Tới chợ thôi. Có bán kem.'],['aris','Kem! Còn hơn cả kho báu!']],
  [['hikari','Cho xem vé nào.'],['aris','Aris đưa chiếc lá may mắn!'],['hikari','...Hợp lệ. Mời lên tàu.']],
  [['aris','Còi tàu là phép triệu hồi ạ?'],['hikari','Ừ. Thổi là có người chạy tới.'],['aris','Người đó đang giận kìa!'],['hikari','Vậy ta chạy thôi.']]]},
 'dream|staygold':{t:'Học trò và đàn chị',start:36,scenes:[
  [['dream','Chị đi đâu, em xách túi cho.'],['staygold','Không cần. ...Cầm bản đồ đi.'],['dream','Bản đồ này trắng tinh ạ.']],
  [['staygold','Lại đi theo đấy à?'],['dream','Em chỉ tình cờ cùng đường thôi.'],['staygold','Ba ngày liền tình cờ nhỉ.']],
  [['dream','Tới cuối đường thì có gì ạ?'],['staygold','Chưa biết. Nên mới đi.'],['dream','Vậy em đi cùng tới đó.']]]},
 'dream|goldship':{t:'Hội ăn vặt',start:28,scenes:[
  [['goldship','Bỏ rong biển vào kem đi!'],['dream','Mời Gold Ship nếm trước nhé.'],['goldship','...Cười thế là có bẫy rồi!']],
  [['dream','Gói bánh của mình đâu nhỉ?'],['goldship','Con cua lấy! Ta thấy rõ!'],['dream','Con cua dính vụn bánh ở mép kìa.']],
  [['goldship','Bí mật của bạn là gì, khai mau!'],['dream','Mình khai một nửa thôi nhé.'],['goldship','Nửa nào? Nửa nào hả?!']]]},
 'cafe|dream':{t:'Hai tách cà phê',start:24,scenes:[
  [['dream','Mình pha hơi đậm, bạn thử nhé.'],['cafe','Vừa miệng. Cảm ơn.'],['dream','Tách thứ ba mời bạn kia ạ.']],
  [['cafe','Bạn cười mà mắt không cười.'],['dream','Ồ, bị nhìn ra mất rồi.'],['cafe','Mình không nói với ai đâu.']],
  [['dream','Đêm nay sương dày nhỉ.'],['cafe','Bạn ấy bảo đường vẫn an toàn.'],['dream','Thế thì ta đi dạo một vòng.']]]},
 'calstone|goldship':{t:'Thẳng gặp cong',start:24,scenes:[
  [['goldship','Đố bạn đi hình con cua đấy!'],['calstone','Không. Mình đi thẳng.'],['goldship','Đâm vào thùng nước rồi kìa!']],
  [['calstone','Râu bạn vẽ bị lệch.'],['goldship','Lệch mới có hồn chứ!'],['calstone','Đứng yên. Mình lấy thước.']],
  [['goldship','Ta nắn thẳng sợi mì cho nè!'],['calstone','...Đẹp quá. Mình xúc động.'],['goldship','Đừng khóc vào bát mì chứ!']]]},
 'calstone|doto':{t:'Đội lau dọn',start:26,scenes:[
  [['doto','Mình làm đổ nước nữa rồi ạ!'],['calstone','Tốt. Sàn đang cần lau.'],['doto','B-bạn không giận ạ?']],
  [['calstone','Bạn ngã theo đường thẳng.'],['doto','Vậy là tốt hay xấu ạ?'],['calstone','Rất tốt. Hiếm người làm được.']],
  [['doto','Mình lau bên này nhé ạ?'],['calstone','Ừ. Gặp nhau ở giữa phòng.'],['doto','Á, cụng đầu rồi ạ!']]]},
 'calstone|haru':{t:'Bạn chạy thẳng',start:22,scenes:[
  [['haru','Đua tới hàng rào không nào?'],['calstone','Được. Đường đó thẳng.'],['haru','Oa, bạn chạy vèo cái luôn!']],
  [['calstone','Bạn chạy vòng vèo quá.'],['haru','Tại có bướm bay ngang mà!'],['calstone','Lý do chấp nhận được.']],
  [['haru','Vẽ mặt trời với mình nha!'],['calstone','Mình chỉ vẽ tia nắng thôi.'],['haru','Hợp ghê, tia nào cũng thẳng!']]]},
 'gummy|oguri':{t:'Đầu bếp gặp bụng to',start:30,scenes:[
  [['gummy','Ăn từ từ thôi, còn nhiều mà!'],['oguri','Còn nhiều là bao nhiêu?'],['gummy','Ơ... hết thật rồi nè!']],
  [['oguri','Mùi súp. Mình đi theo mùi tới.'],['gummy','Bạn ở tận đường đua mà!'],['oguri','Gió thuận.']],
  [['gummy','Món mới đó, chấm mấy điểm?'],['oguri','Mười. Cho mình chấm lại nhé.'],['gummy','Chấm lại là thêm bát chứ gì!']]]},
 'gummy|nuonuo':{t:'Hai cái chảo',start:24,scenes:[
  [['gummy','Lật bánh kiểu tung cao nè!'],['nuonuo','...Nó dính trên trần rồi.'],['gummy','Chờ tí, nó sẽ rơi xuống mà!']],
  [['nuonuo','Lửa to quá.'],['gummy','To thì mới mau chín chứ!'],['nuonuo','...Cháy cũng mau.']],
  [['gummy','Mình làm mặt gấu lên bánh nha!'],['nuonuo','Tai lệch. Để mình sửa.'],['gummy','Bạn khéo tay ghê luôn á!']]]},
 'gummy|lappland':{t:'Bát súp cho sói',start:26,scenes:[
  [['lappland','Không sợ mình à, gấu con?'],['gummy','Sợ gì, bạn đang đói mà!'],['lappland','...Ha. Thêm một bát nữa.']],
  [['gummy','Rửa tay rồi mới được ăn nha!'],['lappland','Dám ra lệnh cho mình cơ đấy.'],['gummy','Ngoan, có phần thịt to nè!']],
  [['lappland','Bỏ hết lọ ớt này vào nhé?'],['gummy','Khoan! Mọi người khóc mất!'],['lappland','Thế mới là bữa tối đáng nhớ.']]]},
 'lappland|malfoid':{t:'Kẻ trêu và người đỏ mặt',start:20,scenes:[
  [['lappland','Mặt đỏ rồi kìa, tiểu thư.'],['malfoid','Tại nắng! Nắng gắt lắm!'],['lappland','Mặt trời núp sau mây rồi mà.']],
  [['malfoid','Đuôi bạn quệt vào áo mình!'],['lappland','Đuôi nó quý bạn đấy.'],['malfoid','V-vậy thì... tạm tha.']],
  [['lappland','Đi dạo đêm không, hay sợ?'],['malfoid','Ai sợ! Mình cầm đèn đi trước!'],['lappland','Bạn đang nắm tay áo mình đó.']]]},
 'miku|opera':{t:'Hai ngôi sao một sân khấu',start:26,scenes:[
  [['opera','Đèn này chiếu mình hay bạn?'],['miku','Chiếu cả hai cho sáng gấp đôi!'],['opera','Ý hay! Gần bằng ý của mình!']],
  [['miku','Bạn hát lời, mình lo giai điệu!'],['opera','Lời bài này: mình thật đẹp!'],['miku','Ơ, còn đoạn sau thì sao?'],['opera','Đoạn sau: vẫn rất đẹp!']],
  [['opera','Khán giả xin thêm màn nữa!'],['miku','Đó là con vịt kêu mà.'],['opera','Vịt cũng biết thưởng thức chứ!']]]},
 'goldship|tamamo':{t:'Người bày trò, người mắng',start:26,scenes:[
  [['goldship','Ta bán gió đóng lọ, mua không?'],['tamamo','Lọ rỗng mà đòi tiền hả?!'],['goldship','Giảm nửa giá cho người lùn!']],
  [['tamamo','Ai dán râu lên mặt mình?!'],['goldship','Hợp lắm, trông như ông chủ!'],['tamamo','Ông chủ sẽ đuổi việc bạn!']],
  [['goldship','Diễn hài đi, ta ngốc, bạn mắng!'],['tamamo','Ngày nào chẳng thế rồi!'],['goldship','Ha! Câu mở màn quá chuẩn!']]]},
 'opera|tamamo':{t:'Diễn viên và khán giả khó',start:22,scenes:[
  [['opera','Vé xem mình cười: miễn phí!'],['tamamo','Miễn phí thì xem một tí.'],['opera','Khán giả đầu tiên đây rồi!']],
  [['tamamo','Áo choàng dài thế, vấp chết!'],['opera','Vấp cũng phải vấp cho đẹp!'],['tamamo','Đưa đây mình khâu lên cho.']],
  [['opera','Bạn nhỏ mà giọng vang ghê!'],['tamamo','Nhỏ cái gì! Nói lại coi!'],['opera','Đấy, vang tới tận khán đài!']]]},
 'doto|malfoid':{t:'Tiểu thư và bạn vụng',start:20,scenes:[
  [['malfoid','Lại ngã à? Vướng lối quá đi.'],['doto','X-xin lỗi ạ...'],['malfoid','...Khăn đây. Đừng hiểu lầm!']],
  [['doto','Mình làm bẩn áo choàng rồi...'],['malfoid','Áo này đắt lắm đấy nhé!'],['malfoid','...Mà bạn có đau không?']],
  [['doto','Bạn đợi mình ạ?'],['malfoid','Ai đợi! Mình đứng ngắm mây.'],['doto','Cảm ơn bạn nhiều lắm ạ!']]]},
 'goldship|malfoid':{t:'Kỳ phùng địch thủ',start:18,scenes:[
  [['malfoid','Bố mình sẽ biết chuyện này!'],['goldship','Hay! Rủ bác ấy ăn mì luôn!'],['malfoid','Ý mình không phải thế!']],
  [['goldship','Cho mượn đũa phép gắp mì!'],['malfoid','Bỏ ra! Đó không phải đũa ăn!'],['goldship','Gắp dính ghê, phép xịn thật!']],
  [['malfoid','Lần này mình thắng nhé!'],['goldship','Mình đang thi ngủ mà?'],['malfoid','...Vậy mình cũng ngủ thắng luôn!']]]},
 'exusiai|malfoid':{t:'Hội bánh táo',start:26,scenes:[
  [['exusiai','Bánh táo mới ra lò đây!'],['malfoid','Hừm, tạm được thôi.'],['exusiai','Bạn ăn ba miếng rồi mà!']],
  [['malfoid','Táo xanh mới đúng kiểu.'],['exusiai','Táo đỏ ngọt hơn chứ!'],['malfoid','...Thì làm cả hai đi.']],
  [['exusiai','Chừa cho bạn miếng to nè!'],['malfoid','M-mình có xin đâu!'],['exusiai','Mặt đỏ hơn táo rồi kìa!']]]},
 'agnes|calstone':{t:'Hai kẻ mê tốc độ',start:26,scenes:[
  [['agnes','Chiếu đèn thẳng vào đây giúp mình!'],['calstone','Ánh sáng đi thẳng. Mình rất ưng.'],['agnes','Trợ lý hợp nhất từ trước tới nay!']],
  [['calstone','Giấc mơ của mình có lạ không?'],['agnes','Chạy nhanh nhất? Quá hợp lý!'],['calstone','Cảm ơn. Ta chạy thử luôn.']],
  [['agnes','Uống lọ này là chạy nhanh hơn!'],['calstone','Mình phát sáng rồi.'],['agnes','Tuyệt! Chạy như tia sáng luôn!']]]},
 'agnes|goldship':{t:'Đồng đội tiếp sức',start:20,scenes:[
  [['agnes','Uống thử lọ này đi, Gold Ship!'],['goldship','Ta uống rồi, từ hôm qua cơ!'],['agnes','Hôm qua mình đã pha đâu?!']],
  [['goldship','Ta trộn mì xào vào lọ của bạn!'],['agnes','Ồ? Kết quả ra sao?'],['goldship','Nó biết sủi bọt và hơi mặn!']],
  [['agnes','Nhịp tim bạn không theo quy luật.'],['goldship','Quy luật của ta đổi liên tục mà!'],['agnes','Đối tượng khó đo nhất sân này!']]]},
 'agnes|opera':{t:'Người trao dây, người về đích',start:22,scenes:[
  [['opera','Trao dây cho mình, trao thật đẹp!'],['agnes','Mình trao theo góc tối ưu thôi.'],['opera','Tối ưu tức là đẹp! Mình hiểu mà!']],
  [['agnes','Lọ này làm người ta phát sáng đấy.'],['opera','Mình sáng sẵn rồi, cần gì nữa?'],['agnes','Hừm... giả thuyết đáng kiểm tra.']],
  [['opera','Đo xem mình rực rỡ cỡ nào đi!'],['agnes','Máy đo kêu tít tít rồi hỏng luôn.'],['opera','Đến máy cũng choáng ngợp mà!']]]},
 'cafe|goldship':{t:'Người kể ma và kẻ săn ma',start:20,scenes:[
  [['goldship','Cafe! Dẫn ta đi xem ma với!'],['cafe','Bạn ấy đang đứng sau bạn đấy.'],['goldship','Đâu? Chào nhé, ăn mì không?']],
  [['goldship','Hôm qua ta đi theo bạn cả buổi!'],['cafe','Hôm qua mình ở trong phòng mà.'],['goldship','...Thế ta đi theo ai?!']],
  [['cafe','Kể bạn nghe chuyện hành lang nhé.'],['goldship','Kể đi! Ta không sợ... chút nào...'],['cafe','Bạn đang núp sau cái chảo kìa.']]]},
 'haru|opera':{t:'Ngôi sao và người tin sái cổ',start:28,scenes:[
  [['opera','Mặt trời mọc là để ngắm mình đấy!'],['haru','Thật hả? Mặt trời siêng ghê!'],['opera','Bạn đúng là khán giả tuyệt vời!']],
  [['haru','Mình về bét mà vẫn vẫy tay nè!'],['opera','Màn chào đẹp lắm, vỗ tay nào!'],['haru','Hihi, lần sau vẫy hai tay luôn!']],
  [['haru','Quay đuôi là chạy nhanh hơn á?'],['opera','Dĩ nhiên! Và phải cười thật tươi!'],['haru','Mình quay chóng mặt luôn rồi...']]]},
 'miku|nuonuo':{t:'Ca sĩ gặp nhạc trưởng',start:26,scenes:[
  [['miku','Sao giọng tụi mình giống ghê ta?'],['nuonuo','...Trùng hợp thôi.'],['miku','Nghe như mình hát bè với mình!']],
  [['nuonuo','Hát lại. Từ nốt thứ ba.'],['miku','Lần thứ mười rồi đó!'],['nuonuo','...Lần này đẹp. Nghỉ ăn bánh.']],
  [['miku','Sắp diễn rồi, tay mình run quá!'],['nuonuo','Nhìn tay mình. Đừng nhìn ai khác.'],['miku','Ừ! Có bạn giữ nhịp là yên tâm!']]]},
 'oguri|opera':{t:'Đàn chị và bá vương',start:24,scenes:[
  [['opera','Đàn chị, hãy cho mình lời khuyên!'],['oguri','Ăn no rồi hãy chạy.'],['opera','Sâu sắc quá! Mình sẽ ghi vào kịch!']],
  [['oguri','Bạn sáng thật. Như bát cơm mới.'],['opera','Lời khen đẹp nhất mình từng nghe!'],['oguri','Ừ. Giờ mình đói rồi.']],
  [['opera','Mình muốn thắng chị một lần!'],['oguri','Được. Mình sẽ chạy hết sức.'],['opera','Vậy mới xứng làm màn kết chứ!']]]},
 'oguri|rice':{t:'Bạn cùng đội, bạn cùng cơm',start:24,scenes:[
  [['rice','Mình... lỡ ăn hai bát rồi ạ.'],['oguri','Mình mười bát. Bạn cứ ăn tiếp.'],['rice','V-vậy cho mình thêm một bát ạ!']],
  [['oguri','Tên bạn là gạo. Tên hay thật.'],['rice','Đ-đừng nhìn mình như bát cơm ạ!'],['oguri','Xin lỗi. Mình đang đói.']],
  [['rice','Tại mình mà trời mưa mất rồi...'],['oguri','Mưa thì lúa tốt. Cảm ơn bạn.'],['rice','Ơ... hihi, vậy thì tốt quá ạ.']]]},
 'opera|staygold':{t:'Bá vương và kẻ về muộn',start:20,scenes:[
  [['opera','Hôm nay ta lại so tài nhé!'],['staygold','Bạn cứ về trước. Mình tới sau.'],['opera','Mình sẽ giữ màn nhung chờ bạn!']],
  [['staygold','Quà đây. Tượng gấu, ở xa lắm.'],['opera','Con gấu này cũng mê mình kìa!'],['staygold','Nó nhìn ai cũng thế thôi.']],
  [['opera','Nghe giọng mình, bạn thấy gì?'],['staygold','Toàn lời thật. Lạ thế đấy.'],['opera','Vì mình đẹp thật mà!']]]}
};

// CHAT: câu mở lời chung | REPLY: câu đáp chung. Hợp với bất cứ bạn nào.
export const CHAT={
 miyabi:['Bạn có muốn luyện cùng không?','Đoán xem kẹo này mấy phần dưa.','Mình cao tính cả tai. Nhớ nhé.','Đừng nói mình ở đây. Đang có họp.'],
 ellen:['Có kẹo mút không? Vị gì cũng được.','Oáp... nói đi, mình nghe.','Đổi ca với mình không?','Nhìn thôi, đừng sờ đuôi.'],
 haru:['Hôm nay mình vui lắm luôn á!','Lát nữa chạy cùng mình nha!','Trời đẹp thế này phải chạy thôi!','Mình vừa thấy bươm bướm to lắm!'],
 mambo:['Mình mới đặt tên cho cái ghế nè!','Hôm nay chơi kéo co không?','Bình thường mà vui ghê ha!','Có gì vui kể mình nghe với!'],
 doto:['Mình đứng đây có phiền không ạ?','Hôm nay mình mới ngã hai lần ạ!','Trời lạnh, choàng khăn chung nhé?','Mình muốn giúp gì đó cho bạn ạ.'],
 cafe:['Nắng gắt quá. Vào bóng râm đi.','Uống chút gì ấm không?','Bạn có nghe tiếng bước chân kia?','Mình biết một chuyện ma hay lắm.'],
 agnes:['Bạn đến đúng lúc cần mẫu thử!','Mình có một giả thuyết mới đây.','Cho mình đo nhịp tim bạn nhé?','Trà phải thật ngọt mới ngon.'],
 rice:['M-mình nói chuyện chút được không?','Mình vừa thấy bông hoa xanh...','Mình đang đọc truyện tranh này.','Hôm nay bạn có vui không ạ?'],
 oguri:['Bạn ăn gì chưa?','Mình ngửi thấy mùi thơm đâu đây.','Lát nữa đi ăn chung nhé.','Mình vừa ăn. Giờ lại đói.'],
 goldship:['Này, làm thuyền viên của ta không?','Ta vừa đấu cờ với con cua!','Đố biết trong túi ta có gì!','Bí mật nhé: mây ăn được đấy!'],
 koyuki:['Nihaha, đoán xem mình vừa làm gì!','Chơi may rủi một ván không?','Suỵt, đừng nói mình ở đây nha!','Mình mở được mọi ổ khoá đó!'],
 exusiai:['Bánh táo mới ra lò đây!','Tối nay mở tiệc, tới nhé!','Mình vừa nghe bài này cháy lắm!','Có gì cần giao không nào?'],
 staygold:['Mình vừa đi xa về. Quà đây.','Bạn từng tới bên kia đồi chưa?','Đồng vàng này là giả đấy.','Chỗ này ngủ trưa được đấy.'],
 speaki:['Nhìn em nè, nhìn em nè!','Suỵt, em đang giả làm người khác!','Đoán xem hôm nay em là ai nào!','Em có kẹo quế, thơm lắm luôn!'],
 miku:['Đừng kể ai nha... ơ, lỡ nói rồi!','Mình vừa nghĩ ra điệu mới nè!','Ba chín là số may của mình đó!','Hát chung một đoạn không?'],
 phibi:['Phoebe chupi!','Bạn thấy đám mây kia chưa?','Mũ này cho bạn đội thử nè!','Hôm nay gió hiền ghê, chupi!'],
 nuonuo:['...Bạn đói không?','Bánh phải thật tròn.','Đừng ồn. Mình đang nghe gió.','Mình không buồn ngủ. Thật.'],
 calstone:['Từ đây tới đó là một đường thẳng.','Giày bạn dính bụi. Mình lau nhé.','Mình có thước. Bạn cần đo gì?','Hỏi thẳng nhé: bạn khoẻ không?'],
 hikari:['Mời bạn ngồi, tàu còn lâu mới tới.','Mình đang trực. Trực kiểu nằm ấy.','Bạn thích ngồi cạnh cửa sổ không?','Có chuyến đêm ngắm sao, đi nhé?'],
 gummy:['Há miệng ra, nếm thử món này nè!','Hôm nay bạn thèm món gì, kể đi!','Mình gói bánh hình tai gấu đó!','Ăn chung vui hơn ăn một mình nha!'],
 dream:['Bạn đang có chuyện vui, đúng chứ?','Mình biết chỗ ngắm hoàng hôn đẹp.','Trời trở gió, bạn mặc ấm nhé.','Nghe nửa đầu một bí mật không?'],
 tamamo:['Này, hôm nay chợ giảm giá đó!','Ăn uống đủ chưa đấy hả?','Ai bảo mình lùn? Bạn hả?','Nhặt được một xu, hên cả ngày!'],
 opera:['Chỗ bạn đứng ngắm mình đẹp nhất!','Vỗ tay đi, mình sắp bước vào này!','Hôm nay mình lại đẹp hơn hôm qua.','Muốn chữ ký không? Có sẵn đây.'],
 lappland:['Bạn hiền thế, trêu được không?','Đêm nay trăng tròn, ra ngoài đi.','Đoán xem mình vừa giấu gì của bạn?','Đừng lùi thế, mình có cắn đâu.'],
 aris:['Bạn có dấu chấm than trên đầu kìa!','Aris vừa lên cấp! Bạn cấp mấy rồi?','Bạn vào tổ đội của Aris nhé?','Aris nhặt được viên đá phát sáng!'],
 malfoid:['Nhìn gì? Áo mình đẹp chứ gì!','Bạn được phép đứng cạnh mình đó.','Bố mình sẽ biết chuyện này!','Mình đâu có đợi bạn đâu nhé!']
};
export const REPLY={
 miyabi:['Ừm. Mình sẽ suy ngẫm.','Lời hay. Như dưa chín.','Đã hiểu. Chắc là hiểu.','Vậy ta luyện thêm chút nữa.'],
 ellen:['Ờ... nghe cũng hay.','Phiền ghê. Mà thôi, được.','Ừm... hả? Mình có ngủ đâu.','Rồi rồi, mình giúp cho lẹ.'],
 haru:['Oa, thích quá đi!','Hihi, nghe vui ghê á!','Thật hả? Mình tin liền luôn á!','Có bạn ở đây là mình vui rồi!'],
 mambo:['Ồ, mình cũng phải cố như vậy!','Nghe là muốn hát theo luôn!','Hây hây! Mình thích đó!','Có bạn nói chuyện là vui rồi!'],
 doto:['V-vâng ạ!','Bạn giỏi thật đó ạ.','Bạn nói chuyện với mình, vui quá!','Xin lỗi, mình hồi hộp quá ạ!'],
 cafe:['...Vậy à.','Nghe cũng thú vị.','Ừm. Mình đang nghe đây.','Bạn ấy cũng gật đầu kìa.'],
 agnes:['Ồ, thú vị thật đấy!','Để mình ghi lại đã.','Dữ liệu quý đây, nói tiếp đi!','Hừm, đáng nghiên cứu lắm!'],
 rice:['V-vâng, mình nghe đây ạ.','Bạn tốt bụng thật đó...','Hihi... vui quá ạ.','Cảm ơn bạn đã bắt chuyện ạ.'],
 oguri:['Ừm. Nghe hay đấy.','Nghe xong thấy đói.','Ra vậy. Mình nhớ rồi.','Vừa ăn vừa nói tiếp nhé.'],
 goldship:['Ha! Đúng ý ta rồi đấy!','Ta đã đoán trước từ kiếp trước!','Nghe được! Phong bạn làm phó tàu!','Khoan, râu ta vừa rung lên kìa!'],
 koyuki:['Nihaha, vui ghê!','Ơ, thật không đó?','Mình không làm gì đâu nha!','Hay đó, tính cả mình vào nha!'],
 exusiai:['Tuyệt, vậy phải mở tiệc thôi!','Chuẩn luôn, đập tay nào!','Haha, bạn vui tính ghê!','Để mình lấy bánh rồi nói tiếp!'],
 staygold:['Hừm. Cũng thú vị.','Ừ, sao cũng được.','Mình sẽ nhớ chuyện này trên đường.','Bạn cũng lạ thật đấy.'],
 speaki:['Em cũng thế, em cũng thế!','Oa! Em thích lắm!','Bạn khen em đi rồi nói tiếp!','Để em nói y chang cho bạn coi!'],
 miku:['Hay quá, viết thành bài hát nhé!','Nghe như có nhạc ấy!','Ừ ừ, kể tiếp đi!','Có bạn nghe là mình vui rồi!'],
 phibi:['Chupi!','Thật hả? Kể nữa đi, chupi!','Mình cũng nghĩ y như vậy!','Hì hì, bạn dễ thương ghê!'],
 nuonuo:['...Ừ.','Nghe cũng được.','Bạn nói tiếp đi.','...Hiểu rồi.'],
 calstone:['Rõ. Ngắn gọn, mình thích.','Đúng. Không có gì để thêm.','Khoan, câu này hơi vòng vo.','Mình đồng ý. Đồng ý thật.'],
 hikari:['Ừaa, nghe rồi... xoa đầu mình đi.','Hừm, để chuyến sau mình tính nhé.','Nghe êm tai như tiếng đường ray.','Ừ, mình nghe. Mắt nhắm thôi mà.'],
 gummy:['Hay ghê! Vừa ăn vừa kể nha!','Hi hi, nghe mà ấm cả bụng!','Thế thì phải nấu món ăn mừng thôi!','Ừa ừa, mình hiểu bạn mà!'],
 dream:['Ra là vậy, thú vị thật đấy.','Mình sẽ giữ kín chuyện này nhé.','Bạn kể khéo quá, mình nghe nữa.','Ồ... mình đoán đúng một nửa rồi.'],
 tamamo:['Gì cơ?! Kể lại từ đầu coi!','Ha ha, bạn nói nghe được đó!','Thôi đi ông tướng, tin sao nổi!','Được, vụ này để mình lo cho!'],
 opera:['Lời thoại hay! Mình diễn lại nhé!','Bạn vừa khen mình phải không?','Xúc động quá, mời cả nhà vỗ tay!','Chuyện này xứng đáng có hồi hai!'],
 lappland:['Ha ha! Bạn thú vị hơn mình nghĩ.','Ồ? Nói tiếp, đừng dừng chứ.','Nghe nguy hiểm đấy. Mình tham gia.','Mặt bạn lúc kể buồn cười ghê.'],
 aris:['Aris lưu vào nhật ký hành trình!','Tin quan trọng! Aris hiểu rồi!','Bạn là người dẫn chuyện giỏi nhất!','Aris chọn đáp án: đồng ý ạ!'],
 malfoid:['Hừm, chuyện thường thôi.','Đ-đâu có! Mình đâu có thích!','Bạn nói cũng... không tệ.','Mình biết trước rồi nhé!']
};
// COMFORT: câu dỗ bạn đang buồn
export const COMFORT={
 miyabi:['Đứng sau mình. Có mình đây.','Nửa quả dưa này là của bạn.'],
 ellen:['Kẹo cuối cùng đấy. Cho bạn.','Ngủ một giấc đi, mình canh cho.'],
 haru:['Đừng buồn, mình ở đây với bạn nè!','Nắm tay mình, chạy cho hết buồn!'],
 mambo:['Hô với mình nào: cố lên, hây!','Mai sẽ khá hơn, mình tin đó!'],
 doto:['Mình ngồi cạnh bạn được không ạ?','Mình vụng, nhưng mình ôm bạn nhé.'],
 cafe:['Mình ngồi đây. Không cần nói gì.','Uống chút ấm đi, rồi sẽ ổn.'],
 agnes:['Kê đơn: một cái ôm, hai viên kẹo.','Buồn thì cứ buồn, mình trông cho.'],
 rice:['Mình hiểu mà... mình ở lại nhé.','Tặng bạn bông hoa xanh này ạ.'],
 oguri:['Phần cơm này nhường bạn đấy.','Ăn no rồi sẽ đỡ buồn hơn.'],
 goldship:['Ai làm bạn buồn? Ta xử nỗi buồn!','Lên vai ta, đi ngắm biển nào!'],
 koyuki:['Để mình làm trò cho bạn cười nha!','Cùng trốn nỗi buồn đi, suỵt!'],
 exusiai:['Miếng bánh to nhất là của bạn!','Có mình đây, cười lên chút nào!'],
 staygold:['Đi dạo không? Khỏi cần nói gì.','Đường nào rồi cũng qua thôi.'],
 speaki:['Em ôm bạn nè, hết buồn nha!','Cho bạn viên kẹo quế của em đó.'],
 miku:['Mình hát nhỏ cho bạn nghe nhé.','Bài này viết riêng cho bạn đó.'],
 phibi:['Chupi... mình ngồi đây với bạn.','Trốn dưới mũ mình một lát nhé.'],
 nuonuo:['...Ăn bánh đi. Còn nóng.','Mình ở đây. Không cần nói gì.'],
 calstone:['Khóc xong thì đi thẳng tiếp nhé.','Để mình lau nước mắt. Lau rất kỹ.'],
 hikari:['Ngồi đây đi, chuyến buồn sắp qua.','Tựa vai mình này, tới ga mình gọi.'],
 gummy:['Bát súp này nấu riêng cho bạn nè!','Lại đây, mình ôm kiểu gấu cho nha!'],
 dream:['Không cần kể, mình ngồi cạnh thôi.','Khăn tay đây, bạn cứ giữ lấy nhé.'],
 tamamo:['Ai làm bạn khóc? Chỉ mình coi!','Thôi nín đi, mình bao một bát mì!'],
 opera:['Màn buồn nào rồi cũng hạ thôi!','Ngắm mình đi, buồn mấy cũng tan!'],
 lappland:['Muốn đi phá cái gì đó cho đỡ buồn?','Đừng xị mặt, trêu chẳng vui nữa.'],
 aris:['Aris dùng phép hồi phục cho bạn!','Thua ván này thì chơi ván mới nhé!'],
 malfoid:['Ai làm bạn buồn? Nói mình biết!','Đây, khăn của mình. Khỏi trả.']
};
