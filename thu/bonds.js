// QUAN HỆ GIỮA CÁC BÉ. Khoá là hai id xếp theo bảng chữ cái, nối bằng '|'. Nguồn ở nguon/quan-he.md
// t: tên quan hệ | start: điểm thân ban đầu 10..40 | scenes: 3 cảnh, mỗi cảnh 2 tới 4 câu [id,câu], mỗi câu tối đa 34 ký tự
export const BONDS={
 'agnes|cafe':{t:'Bạn học kiêm đối thủ',start:32,scenes:[
  [['agnes','Cafe, thử lọ màu tím này nhé?'],['cafe','Không.'],['agnes','Còn lọ màu xanh thì sao?'],['cafe','Cũng không.']],
  [['cafe','Đêm qua bạn lại thức trắng.'],['agnes','Khoa học đâu có biết ngủ!'],['cafe','Đi ngủ. Ngay bây giờ.'],['agnes','...Vâng.']],
  [['agnes','Trà này mới bỏ tám viên đường.'],['cafe','Cà phê của mình thì không cần.'],['agnes','Đắng thế mà uống được, lạ thật!']]]},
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
  [['mambo','Hô theo mình nhé: cố lên, hây!'],['rice','C-cố lên... hây...'],['mambo','To hơn chút là chuẩn luôn!']]]}
};

// CHAT: câu mở lời chung | REPLY: câu đáp chung. Hợp với bất cứ bạn nào.
export const CHAT={
 haru:['Hôm nay mình vui lắm luôn á!','Lát nữa chạy cùng mình nha!','Trời đẹp thế này phải chạy thôi!','Mình vừa thấy bươm bướm to lắm!'],
 mambo:['Mình mới nghĩ ra điệu hát nè!','Hôm nay chơi kéo co không?','Bình thường mà vui ghê ha!','Có gì vui kể mình nghe với!'],
 doto:['Mình đứng đây có phiền không ạ?','Hôm nay mình mới ngã hai lần ạ!','Trời lạnh, choàng khăn chung nhé?','Mình muốn giúp gì đó cho bạn ạ.'],
 cafe:['Gió hôm nay êm thật.','Uống chút gì ấm không?','Bạn có nghe tiếng bước chân kia?','Mình biết một chuyện ma hay lắm.'],
 agnes:['Bạn đến đúng lúc cần mẫu thử!','Mình có một giả thuyết mới đây.','Cho mình đo nhịp tim bạn nhé?','Trà phải thật ngọt mới ngon.'],
 rice:['M-mình nói chuyện chút được không?','Mình vừa thấy bông hoa xanh...','Mình đang đọc truyện tranh này.','Hôm nay bạn có vui không ạ?'],
 oguri:['Bạn ăn gì chưa?','Mình ngửi thấy mùi thơm đâu đây.','Lát nữa đi ăn chung nhé.','Mình vừa ăn. Giờ lại đói.'],
 goldship:['Này, làm thuyền viên của ta không?','Ta vừa đấu cờ với con cua!','Đố biết trong túi ta có gì!','Bí mật nhé: mây ăn được đấy!'],
 koyuki:['Nihaha, đoán xem mình vừa làm gì!','Chơi may rủi một ván không?','Suỵt, đừng nói mình ở đây nha!','Mình mở được mọi ổ khoá đó!'],
 exusiai:['Bánh táo mới ra lò đây!','Tối nay mở tiệc, tới nhé!','Mình vừa nghe bài này cháy lắm!','Có gì cần giao không nào?'],
 staygold:['Mình vừa đi xa về.','Bạn từng tới bên kia đồi chưa?','Đồng vàng này là giả đấy.','Chỗ này ngủ trưa được đấy.'],
 speaki:['Nhìn em nè, nhìn em nè!','Bạn chơi với em nha, nha?','Hôm nay em cao thêm rồi đó!','Em có kẹo quế, thơm lắm luôn!']
};
export const REPLY={
 haru:['Oa, thích quá đi!','Hihi, nghe vui ghê á!','Thật hả? Tuyệt quá!','Có bạn ở đây là mình vui rồi!'],
 mambo:['Hay quá ta!','Nghe là muốn hát theo luôn!','Hây hây! Mình thích đó!','Có bạn nói chuyện là vui rồi!'],
 doto:['V-vâng ạ!','Bạn giỏi thật đó ạ.','Bạn nói chuyện với mình, vui quá!','Xin lỗi, mình hồi hộp quá ạ!'],
 cafe:['...Vậy à.','Nghe cũng thú vị.','Ừm. Mình đang nghe đây.','Bạn ấy cũng gật đầu kìa.'],
 agnes:['Ồ, thú vị thật đấy!','Để mình ghi lại đã.','Dữ liệu quý đây, nói tiếp đi!','Hừm, đáng nghiên cứu lắm!'],
 rice:['V-vâng, mình nghe đây ạ.','Bạn tốt bụng thật đó...','Hihi... vui quá ạ.','Cảm ơn bạn đã bắt chuyện ạ.'],
 oguri:['Ừm. Nghe hay đấy.','Nghe xong thấy đói.','Ra vậy. Mình nhớ rồi.','Vừa ăn vừa nói tiếp nhé.'],
 goldship:['Ha! Đúng ý ta rồi đấy!','Ta đã đoán trước từ kiếp trước!','Nghe được! Phong bạn làm phó tàu!','Khoan, râu ta vừa rung lên kìa!'],
 koyuki:['Nihaha, vui ghê!','Ơ, thật không đó?','Mình không làm gì đâu nha!','Hay đó, tính cả mình vào nha!'],
 exusiai:['Tuyệt, vậy phải mở tiệc thôi!','Chuẩn luôn, đập tay nào!','Haha, bạn vui tính ghê!','Để mình lấy bánh rồi nói tiếp!'],
 staygold:['Hừm. Cũng thú vị.','Ừ, sao cũng được.','Mình sẽ nhớ chuyện này trên đường.','Bạn cũng lạ thật đấy.'],
 speaki:['Em cũng thế, em cũng thế!','Oa! Em thích lắm!','Bạn khen em đi rồi nói tiếp!','Hì hì, em ngồi gần bạn nha!']
};
// COMFORT: câu dỗ bạn đang buồn
export const COMFORT={
 haru:['Đừng buồn, mình ở đây với bạn nè!','Nắm tay mình, chạy cho hết buồn!'],
 mambo:['Để mình hát cho bạn vui nha!','Mai sẽ khá hơn, mình tin đó!'],
 doto:['Mình ngồi cạnh bạn được không ạ?','Mình vụng, nhưng mình ôm bạn nhé.'],
 cafe:['Mình ngồi đây. Không cần nói gì.','Uống chút ấm đi, rồi sẽ ổn.'],
 agnes:['Kê đơn: một cái ôm, hai viên kẹo.','Buồn thì cứ buồn, mình trông cho.'],
 rice:['Mình hiểu mà... mình ở lại nhé.','Tặng bạn bông hoa xanh này ạ.'],
 oguri:['Phần cơm này nhường bạn đấy.','Ăn no rồi sẽ đỡ buồn hơn.'],
 goldship:['Ai làm bạn buồn? Ta xử nỗi buồn!','Lên vai ta, đi ngắm biển nào!'],
 koyuki:['Để mình làm trò cho bạn cười nha!','Cùng trốn nỗi buồn đi, suỵt!'],
 exusiai:['Miếng bánh to nhất là của bạn!','Có mình đây, cười lên chút nào!'],
 staygold:['Đi dạo không? Khỏi cần nói gì.','Đường nào rồi cũng qua thôi.'],
 speaki:['Em ôm bạn nè, hết buồn nha!','Cho bạn viên kẹo quế của em đó.']
};
