// NỘI TẠI: mỗi bé có 2 tới 6 thẻ theo tính cách, thẻ đầu là thẻ chính (sao.js làm mạnh thẻ này). Chỉ là số liệu, không đụng DOM.
// Mỗi thẻ: [tên, lời giới thiệu, tác dụng ở nông trại, tác dụng ở nhà hàng, {số ở nông trại}, {số ở nhà hàng}, bậc r|v|x|d]. Lời để '' thì không hiện bên đó.
// Bảng thẻ sinh từ nguon/_v31/noi-tai/the.txt bằng ghep.py; bài thử nguon/_v31/noi-tai/thu.mjs (mỗi khoá không quá 4 bé, thẻ chính phải có khoá riêng).
// NÔNG TRẠI. Nhân: moodUp, moodDn vui lên, buồn đi | walk đi lại | work mọi việc | viec:{id việc: hệ số} | love thân thiết | hunger, dirt, bored, tire tốc độ tụt no, sạch, vui, sức | pat vuốt ve | pay xu làm ra | rest ngủ hồi sức | food đồ ăn | boss giỏi quản lý | quiet, party mau chán ở chỗ vắng, chỗ đông
//  Cộng: near vui lây | gift lần nhặt đồ mỗi phút | lucky xu gấp đôi | owl thức khuya | chef tự nấu | bathfun | team đồng đội nhanh hơn | solo2 làm một mình nhanh hơn | dao tài đào kho báu | dua phong độ đua
//  Tình huống, làm và đi nhanh hơn (nhân, noi-tai-chay.js): sang, chieu, toi theo giờ | nuoc, pho theo khu | than có bạn thân | khangia từ 3 bạn | vangb không có ai | sach | hung hào hứng | lieu sắp mệt | thidua cùng việc | anxong vừa ăn | nung vừa được vuốt
//   thêm: ngay (6 tới 18 giờ), nang (11 tới 15 giờ ở ruộng, vườn), codon không có ai (dưới 1 là sợ ở một mình), kho lúc đói dưới 60, cap:{id bạn: hệ số} khi bạn đó cùng khu
//  Hụt (đào trượt, đua thua): hutmay lần sau dễ trúng hơn, hutlon đủ 3 lần thì trúng lớn, huthang (nhân) việc sau nhanh, cay càng thua càng nhanh rồi phá đảo
//  Đi và việc: xa đi càng lâu càng nhanh | luyen một việc lặp lại càng nhanh, đổi việc thì tính lại | nham (nhân) việc dọn dẹp lặp nhiều thì chậm | tich đủ 6 việc thì chăm n ô | quet xác suất chăm luôn 3 ô | phep xác suất xong ngay | gom giao cơm thêm n phần một chuyến | re bớt giá khi đi chợ
//  Quanh bé: kyluat không ai trốn việc, bạn làm nhanh hơn | khien (nhân) bạn lâu mệt | muon mượn sở trường của bạn | doithu (nhân) đối thủ trong ngày | gocca bạn câu được thêm | vong ngủ trưa | nuong nướng bánh | donho lau cho bạn bẩn | quaypha | conbi chăm ô bí đỏ | tron bỏ việc đi chơi | mauMui nghỉ một nhịp | timkinh | nga vấp nhiều thành khoẻ | dom | vengu xong n việc thì đi ngủ | anngot (nhân) ăn đồ ngọt | yhay
//  Mỗi sáng thêm: hanhly (nhân), langhoa, tuan
//  Hành vi (cộng, noi-tai-chay.js): chuoi làm liền tay | xongvui, xongkhoe, day, ru, doi, bongma, diem, nhathat khi xong việc | haiThem | vap | hat | hoisuc | anui | gonglai | dulich, chao khi sang khu | chiaan | caudoi | mỗi sáng: luong, thuoc (nhân), batngo, chuong | ketban (nhân, social.js)
// NHÀ HÀNG (quan.js). Nhân: move, serve, clean, take, cook | tip, tipnhom, tipvoi, tipsanh | drink, noodle giá trà cà phê, mì cơm | sweet, night, nood, nong, mat tốc độ nấu | dau, cuoi ba phút đầu, cuối ca | tang ở tầng trên | tuoi cây lâu khô | tire mệt | tính cho cả quán: keep, wait, rush, gon (đổ bẩn), nhipq (các bé khác)
//   thêm: loan khi quán rối, cap:{id}
//  Cộng: meo thấy mèo là chạy tới | kyluat không ai trốn |
//   amb | great, ghost, dup, coin, lucky, again, niu, tiet, ruong là xác suất | charm, chaoq, soothe khách vui | extra, kyten xu lẻ | chuoiq | tiepsuc | lauq | quen | ve10 | phe | flair. Cờ: xem quan.js
import {sao,thuong,THE5} from './sao.js?v=1226154955';
/** Danh hiệu khi đủ 5 sao, lấy theo thẻ chính. */
export const danhHieu=id=>`Bậc thầy ${TRAITS[id]?.tags[0][0]||''}`.trim();
export const JOBS={nau:'Hợp nấu',bung:'Hợp bưng bê',don:'Hợp dọn bàn',khach:'Hợp tiếp khách'};
export const TIER=['r','v','x','d'],TIERN=['Độc nhất','Hiếm','Thường','Tật'];
export const TRAITS={
 haru:{job:'bung',tags:[
  ['Hụt thì thử lại','Về bét vẫn cười, vẫn vẫy tay.','Đào hụt hay đua thua thì lần đào sau dễ trúng hơn, cộng dồn tới khi trúng','Khách chờ lâu định về, bé níu lại được một nửa số lần',{hutmay:.12},{niu:.5},'r'],
  ['Người quen khu phố','Cô bán rau nào cũng gọi tên bé.','Đi chợ được bớt 10%, ở Thành phố làm gì cũng nhanh hơn 20%','Khách chờ lâu vẫn vui',{re:.1,pho:1.2},{wait:.75},'v'],
  ['Vẫy tay lên khán đài','Làm xong là quay lại vẫy liền.','Bé làm xong việc nào, các bạn quanh đó vui lên','Bưng món nhanh hơn 20%',{xongvui:2.5},{serve:1.2},'x'],
  ['Chạy hoài không chán','Không nhanh đâu, nhưng thích lắm.','Lâu chán hơn 30%, đi lại nhanh hơn 15%','',{bored:.7,walk:1.15},{},'x'],
  ['Dễ xao nhãng','Ơ, chuồn chuồn kìa!','Đôi khi bỏ việc chạy chơi, có Rice ở gần thì tập trung và nhanh hơn 25%','Cuối ca chậm lại, vuốt ve là hăng lại ngay',{tron:.08,cap:{rice:1.25}},{late:1},'d']]},
 mambo:{job:'khach',tags:[
  ['Suýt được thì lại hụt','Chảy máu mũi đúng lúc quan trọng.','Lâu lâu phải nghỉ một nhịp, hụt xong thì làm nhanh hơn 35% một lúc','Hay phải nghỉ mệt, nghỉ xong làm nhanh hơn',{huthang:1.35,mauMui:.1},{burst:1},'r'],
  ['Ngày nào cũng chăm','Bình thường mà đều thì cũng thành giỏi.','Làm mãi một việc thì mỗi lần nhanh thêm 3%, tới mười lần','Bưng liền tay thì mỗi món nhanh thêm 3%',{luyen:.03},{chuoiq:.03},'v'],
  ['Con nhà quán ăn','Lau bàn, chào khách từ bé.','Tiếp khách ở suối nhanh hơn 30%','Nhận món nhanh hơn 40%, khách mau thành khách quen',{viec:{suoi:1.3}},{take:1.4,quen:1},'x'],
  ['Hô một tiếng lấy sức','Cả đội cùng cố nào!','Bạn đứng gần đang mệt thì được bé hồi sức cho','Bưng xong là tiếp sức cho bạn mệt nhất',{hoisuc:5},{tiepsuc:3},'x']]},
 doto:{job:'don',tags:[
  ['Ngã rồi lại đứng dậy','Ngã lần thứ mười vẫn phủi áo đi tiếp.','Hay vấp, mà mỗi lần vấp khoẻ thêm 4% tới hết ngày','Lâu lâu rơi đĩa, xin lỗi thật thà nên khách thương',{nga:.04},{fumble:.1},'r'],
  ['Theo chân thần tượng','Bạn ấy cười, mình cũng tập cười.','Có Opera O cùng khu thì làm nhanh hơn 40%','Làm chung ca với Opera O nhanh hơn 30%',{cap:{opera:1.4}},{cap:{opera:1.3}},'v'],
  ['Bạn của loài vật','Nhìn mắt là biết bạn ấy nghĩ gì.','Thỉnh thoảng được thú nhỏ tặng đồ','Quán có mèo thì chạy ra vuốt, xong làm hăng hơn',{gift:.45},{meo:1},'x'],
  ['Khách lạ cũng hiểu','Nói chậm, nhưng nói được nhiều thứ tiếng.','','Khách sành ăn cho thêm gấp rưỡi, ai cũng đỡ buồn khi chờ',{},{tipsanh:1.6,wait:.75},'x'],
  ['Càng giúp càng đổ','Để mình phụ cho... ối!','Mau bẩn hơn 25%, đứng một mình thì rụt rè, chậm hơn 15%','Sàn dễ bẩn hơn, bù lại khách cho thêm xu',{dirt:1.25,codon:.85},{gon:1.3,tip:1.25},'d']]},
 cafe:{job:'nau',tags:[
  ['Người bạn vô hình','Ghế bên cạnh luôn có ai đó.','Bé xong việc, đôi khi ở ruộng có một ô tự được chăm','Đôi khi món tự bay ra bàn',{bongma:.25},{ghost:.18},'r'],
  ['Pha từng giọt','Vội một chút là hỏng cả tách.','Làm đầu bếp nhanh hơn 30%','Trà, cà phê bán giá cao hơn 35%',{viec:{bep:1.3}},{drink:1.35},'v'],
  ['Bạn của bóng tối','Nắng gắt quá, đợi chiều đã.','Từ 18 giờ làm nhanh hơn 30%, trưa nắng làm vườn chậm hơn 20%','Trời tối nấu nhanh hơn 20%',{toi:1.3,nang:.8},{night:1.2},'x'],
  ['Rành cá biển sâu','Con này ở dưới một nghìn mét.','Đi câu đôi khi được thêm một con','',{caudoi:.3},{},'x'],
  ['Trông chừng Tachyon','Để đó, đừng uống.','Có Tachyon cùng khu thì nhanh hơn 20%','Làm chung ca với Tachyon nhanh hơn 15%',{cap:{agnes:1.2}},{cap:{agnes:1.15}},'x'],
  ['Bụng yếu, thích yên','Ăn chậm thôi.','Đồ ăn kém tác dụng 15%','Quán kín bàn thì chậm, vắng thì nhanh',{food:.85},{shyc:1},'d']]},
 agnes:{job:'khach',tags:[
  ['Ai uống thử không','Phát sáng một chút thôi mà.','Mỗi sáng cho một bạn uống thử: phát sáng và nhanh hơn, lâu lâu lọ hỏng','Món bé nấu có thể ngon bất ngờ',{thuoc:1.4},{great:.28},'r'],
  ['Số liệu trong đầu','Lần trước lệch ba giây.','Làm mãi một việc thì mỗi lần nhanh thêm 4%, tới mười lần','',{luyen:.04},{},'v'],
  ['Hảo ngọt','Trà phải thật nhiều đường.','Ăn đồ ngọt xong làm nhanh hơn 35% suốt hai phút','Đồ ngọt nấu nhanh hơn 35%',{anngot:1.35},{sweet:1.35},'x'],
  ['Phòng thí nghiệm chung','Bên trái của mình, bên phải của bạn.','Có Cafe hoặc Calstone cùng khu thì nhanh hơn 30%, có Cafe thì lọ không hỏng','Làm chung ca với Cafe nhanh hơn 25%',{cap:{cafe:1.3,calstone:1.3}},{cap:{cafe:1.25}},'x'],
  ['Đói là đòi cơm','Ai nấu cho mình với!','Mau đói hơn 15%, dọn nhà và làm bếp chậm hơn 25%','Nấu chậm hơn 10%, bù lại trà bán giá cao hơn 25%',{hunger:1.15,viec:{nha:.75,bep:.75}},{cook:.9,drink:1.25},'d']]},
 rice:{job:'bung',tags:[
  ['Bông hồng xanh','Mong mọi người được hạnh phúc.','Bé làm xong việc nào, các bạn quanh đó vui hẳn lên','Khách đang buồn thì dịu lại, còn cho thêm xu',{xongvui:3},{soothe:1,tip:1.3},'r'],
  ['Bám sát bóng lưng','Không vượt được thì không rời.','Có bạn làm cùng việc thì đuổi theo, nhanh hơn 25%','Càng về cuối càng bền: ba phút cuối ca nhanh hơn 25%',{thidua:1.25},{cuoi:1.25},'v'],
  ['Đường dài mới quen','Mòn đôi này còn đôi khác.','Lâu mệt hơn 20%','Làm cả ca ít mệt',{tire:.8},{tire:.6},'x'],
  ['Túi đồ phòng xa','Có khăn, có nước, có cả băng dán.','Bạn đứng gần đang mệt thì được bé hồi sức cho','Có khăn sẵn nên sàn bớt bẩn 30%',{hoisuc:5},{gon:.7},'x'],
  ['Chắc tại mình','Xin lỗi cả cái đèn đỏ.','Dễ buồn hơn 25%, bù lại vuốt ve xong làm nhanh hơn 30%','Nhận món chậm, được vuốt ve là hết ngại',{moodDn:1.25,nung:1.3},{shy:1},'d']]},
 oguri:{job:'don',tags:[
  ['Bụng không đáy','Ăn rồi vẫn còn chỗ.','Vừa ăn xong làm nhanh hơn 30%, đồ ăn có tác dụng hơn 25%','Khách nhìn bé là thèm ăn, ghé quán đều hơn',{anxong:1.3,food:1.25},{rush:.86},'r'],
  ['Chạy vì người cổ vũ','Nghe gọi tên là chân tự nhanh.','Có từ ba bạn ở cạnh thì làm nhanh hơn 25%','Khách quý bé nên chờ lâu cũng đỡ buồn',{khangia:1.25},{wait:.8},'v'],
  ['Lì tới cùng','Mệt thì mệt, còn vạch đích thì còn chạy.','Sức dưới 40% lại làm nhanh hơn 30%','Dọn bàn nhanh hơn 60%',{lieu:1.3},{clean:1.6},'x'],
  ['Hiền khô','Bị trêu mà không biết là bị trêu.','Buồn chậm hơn 30%, có Tamamo cùng khu thì nhanh hơn 20%','',{moodDn:.7,cap:{tamamo:1.2}},{},'x'],
  ['Chăm chỉ, sợ nước','Ruộng thì được, biển thì thôi.','Làm ruộng nhanh hơn 35%, ở biển và suối chậm hơn 20%','Xong việc là nhận việc mới ngay. Cấm nấu và bưng món, kẻo bé ăn hết',{viec:{ruong:1.35},nuoc:.8},{dilig:1,nofood:1},'d']]},
 goldship:{job:'nau',tags:[
  ['Lúc hứng lúc ì','Chính mình còn không đoán nổi mình.','Lên cơn hứng thì nhanh hơn 40%, hết hứng thì ì. Vuốt ve là hứng lại','Mỗi ca vài trò bất ngờ',{con:1},{prank:1},'r'],
  ['Chủ quán mì','Mì xào nóng, mại dô!','Bán nông sản ở sạp nhanh hơn 35%','Mì, cơm nấu nhanh và bán giá cao hơn',{viec:{sap:1.35}},{nood:1.35,noodle:1.12},'v'],
  ['Bênh bạn ra mặt','Ai làm bạn ta buồn?','Thấy bạn nào buồn là chạy lại chọc cho cười','Quán có chuyện thì bé tự đứng ra giải quyết',{anui:13},{xuly:1},'x'],
  ['Bứt tốc phút chót','Ngủ đủ rồi, giờ mới chạy.','Phong độ đua tốt hơn hẳn','Ba phút cuối ca nhanh hơn 30%',{dua:.07},{cuoi:1.3},'x'],
  ['Nể ông già vàng','Có Stay Gold là ngoan liền.','Có Stay Gold cùng khu thì không trốn việc, nhanh hơn 20%','Làm chung ca với Stay Gold thì không trốn, nhanh hơn 15%',{cap:{staygold:1.2}},{cap:{staygold:1.15}},'x'],
  ['Chóng chán','Việc này làm rồi mà!','Đôi khi bỏ việc đi chơi, dọn dẹp lặp lại thì chậm hơn 25%','Hay trốn làm đi chơi. Tìm ra thì về làm hăng gấp rưỡi',{tron:.1,nham:.75},{naughty:1,skip:.5},'d']]},
 koyuki:{job:'khach',tags:[
  ['Xui mà lì','Lần này chắc chắn... lại trượt.','Đào hay hụt, nhưng hụt đủ ba lần là lần sau trúng lớn','Có cơ hội khách trả gấp đôi',{hutlon:1},{lucky:.05},'r'],
  ['Khoá nào cũng mở','Mật mã này để trẻ con giải.','Đi chợ được bớt 15%, đào kho báu dễ ra đồ hơn','Dọn bàn được thêm xu lẻ',{re:.15,dao:.15},{extra:3},'v'],
  ['Nhốt không nổi','Cửa này mở từ trong ra được mà.','Đi lại nhanh hơn 30%','Đi lại trong quán nhanh hơn 20%',{walk:1.3},{move:1.2},'x'],
  ['Được tin thì nhớ mãi','Cho mình thật hả? Không nhầm chứ?','Thân nhanh hơn 25%, vuốt ve xong làm nhanh hơn 35%','',{love:1.25,nung:1.35},{},'x'],
  ['Ghét việc lặp lại','Buồn ngủ quá, đổi việc đi.','Dọn dẹp lặp lại nhiều lần thì chậm hơn 25%','Tự chọn việc mình thích, nhưng nhận món nhanh hơn 20%',{nham:.75},{willful:1,take:1.2},'d']]},
 exusiai:{job:'bung',tags:[
  ['Thiên thần giao hàng','Đơn nào cũng tới nơi.','Giao cơm nhanh hơn 50%','Bưng hai món một lần',{viec:{giao:1.5}},{carry2:1},'r'],
  ['Bánh táo trong lò','Chết, quên tắt lò!','Lâu lâu nướng một mẻ bánh, cả khu cùng no và vui','Đồ ngọt nấu nhanh hơn 25%',{nuong:16},{sweet:1.25},'v'],
  ['Tới đâu tiệc tới đó','Có nhạc chưa? Có mình rồi nè.','Chỗ đông rất lâu chán, các bé đứng gần vui lây','Quán càng đông càng hăng',{party:.5,near:.25},{party:1},'x'],
  ['Ngắm là trúng','Một mắt nhắm, một mắt mở.','Đào kho báu hay trúng, đi câu đôi khi được thêm một con','',{dao:.2,caudoi:.25},{},'x'],
  ['Chơi là phải thắng','Ván này không nhường đâu.','Có bạn làm cùng việc là đua, nhanh hơn 25%','Khách vội thấy vui, cho thêm gấp rưỡi',{thidua:1.25},{tipvoi:1.5},'x'],
  ['Rộng tay, lơ đãng','Tiền đi đâu hết rồi ta?','Kiếm ít xu hơn 10% nhưng mau thân, dọn dẹp lặp lại thì chậm hơn 20%','Quán vắng thì bớt ấm cúng, đông thì ấm hẳn lên',{pay:.9,ketban:1.6,nham:.8},{loud:1},'d']]},
 staygold:{job:'khach',tags:[
  ['Kẻ lang thang','Đi mãi rồi cũng về, có quà.','Sang khu khác là hay mang quà dọc đường về','Kể chuyện đường xa, kéo thêm nhiều khách',{dulich:.5},{rush:.8},'r'],
  ['Đại ca không cần gọi','Chẳng nói gì mà ai cũng theo.','Quản lý rất giỏi, bạn làm chung chỗ nhanh hơn 10%','Lườm một cái là yên: quán có chuyện bé tự lo',{boss:1.4,team:.1},{xuly:1},'v'],
  ['Mắt nhìn vàng','Đồng này giả.','Đào kho báu hay trúng hơn','Khách sành ăn nể, cho thêm gấp rưỡi',{dao:.2},{tipsanh:1.5},'x'],
  ['Hai đứa em phiền phức','Ồn thật. Nhưng cũng vui.','Có Gold Ship hoặc Dream Journey cùng khu thì nhanh hơn 20%','Làm chung ca với hai bạn ấy nhanh hơn 15%',{cap:{goldship:1.2,dream:1.2}},{cap:{goldship:1.15,dream:1.15}},'x'],
  ['Võng ngủ trưa','Chỗ này mắc võng được.','Buổi trưa tự hồi sức, bạn nằm gần cũng được nghỉ ké','Làm cả ca ít mệt',{vong:5},{tire:.5},'x'],
  ['Không đặt báo thức','Muộn rồi à? Ừ.','Buổi sáng làm chậm hơn 15%','Đầu ca chậm hơn 15%, ba phút cuối nhanh hơn 35%',{sang:.85},{dau:.85,cuoi:1.35},'d']]},
 speaki:{job:'khach',tags:[
  ['Chuyên gia bắt chước','Em là bạn đó, nhìn giống chưa?','Đứng cạnh bạn nào thì giỏi luôn việc bạn đó giỏi','Diễn hay quá, khách ngồi lại gọi thêm món',{muon:1.2},{again:.3},'r'],
  ['Mẹ của ruộng bí','Bí nè, hôm nay em kể chuyện gì?','Làm ruộng nhanh hơn 40%, tự chăm bí đỏ. Thấy ai ăn món bí là oà khóc','Khách bé phục vụ vui thêm, cho thêm chút xu',{viec:{ruong:1.4},conbi:1},{charm:12},'v'],
  ['Đóng vai quản lý','Quán này của em ạ.','','Khách tin sái cổ, chờ lâu vẫn vui',{},{wait:.7},'x'],
  ['Lục là ra đồ','Cái này ai bỏ, em xin nha.','Lao công nhanh hơn 35%, làm vườn đôi khi nhặt được hạt giống','Dọn bàn được thêm xu lẻ',{viec:{lao:1.35},nhathat:.08},{extra:4},'x'],
  ['Coi như xin lỗi rồi','Em có buồn đâu, thật đó.','Hết buồn nhanh gấp rưỡi','',{moodUp:1.5},{},'x'],
  ['Ăn vạ có nghề','Á, đau quá đi mất!','Mau chán hơn 20%, bù lại vuốt ve vui hơn 60%','Hay đòi chú ý, được chiều thì cả quán vui',{bored:1.2,pat:1.6},{whine:1},'d']]},
 miku:{job:'khach',tags:[
  ['Hát cho mọi người','Một bài thôi, cả vườn cùng nhảy.','Lâu lâu mở buổi diễn nhỏ, cả khu nhảy theo và vui lên','Hát cho quán ấm lên, khách còn xin chữ ký và trả thêm',{hat:14},{amb:.16,kyten:14},'r'],
  ['Càng đông càng hay','Có người nghe là giọng sáng hẳn.','Có từ ba bạn đứng xem là làm nhanh hơn 35%','Quán càng đông càng hăng',{khangia:1.35},{party:1},'v'],
  ['Tập quên cả nghỉ','Thêm một lần nữa thôi!','Làm liền tay thì mỗi việc nhanh thêm 4%, tới tám lần','Bưng liền tay thì mỗi món nhanh thêm 4%',{chuoi:.04},{chuoiq:.04},'x'],
  ['Bài hát cho bạn buồn','Ngồi đây, bài này của bạn.','Thấy bạn nào buồn là hát riêng cho nghe','Bưng xong là tiếp sức cho bạn mệt nhất',{anui:15},{tiepsuc:3},'x'],
  ['Hồi hộp trước giờ diễn','Tay mình run nè, thấy không?','Quên nghỉ nên ngủ hồi sức chậm hơn 15%','Đầu ca luống cuống, chậm hơn 10%',{rest:.85},{dau:.9},'d']]},
 phibi:{job:'khach',tags:[
  ['Phoebe chupi!','Nói mỗi câu đó mà ai cũng cười.','Tới khu nào chào một tiếng là cả khu vui lên','Khách được bé chào thì vui hẳn, quán ấm lên',{chao:8},{amb:.12,chaoq:12},'r'],
  ['Ngày pizza','Bánh ngon nhất là bánh chia đôi.','Đang ăn thì chia cho bạn đói nhất gần đó','Nhóm bạn đi ăn cho thêm 45%',{chiaan:16},{tipnhom:1.45},'v'],
  ['Biết chỗ cá bơi','Chỗ kia kìa, đông lắm!','Đứng ở biển thì bạn câu gần đó hay được thêm một con','Món mát làm nhanh hơn 25%',{gocca:1},{mat:1.25},'x'],
  ['Bạn của thú nhỏ','Con gì cũng muốn đi theo.','Thỉnh thoảng được tặng đồ','Quán có mèo thì chạy ra chơi, xong làm hăng hơn',{gift:.35},{meo:1},'x'],
  ['Chị lớn của Nuo Nuo','Ai bắt nạt em mình đó?','Có Nuo Nuo cùng khu thì nhanh hơn 25%','Làm chung ca với Nuo Nuo nhanh hơn 20%',{cap:{nuonuo:1.25}},{cap:{nuonuo:1.2}},'x'],
  ['Không phải mình đâu','Cái bình tự đổ đó, thật mà.','Hay làm bẩn mình, nhưng cả khu nhìn là bật cười','Sàn dễ bẩn hơn, lâu lâu rơi đĩa mà khách vẫn thương',{quaypha:.8},{gon:1.25,fumble:.08},'d']]},
 nuonuo:{job:'nau',tags:[
  ['Nhạc trưởng mặt đơ','Phất tay một cái, ai cũng vào nhịp.','Bạn làm chung chỗ nhanh hơn 18%','Mọi bé khác trong ca làm nhanh hơn 9%',{team:.18},{nhipq:1.09},'r'],
  ['Lặng lẽ dọn theo','...Lại đổ nữa rồi.','Thấy bạn nào lấm lem là tới lau cho','Đi sau lau trước, sàn bớt bẩn một nửa',{donho:20},{gon:.5},'v'],
  ['Làm lại cho tròn','Méo một chút. Làm lại.','Biết chờ nên đi câu đôi khi được thêm một con','Nấu chậm hơn 10%, bù lại món hay ngon bất ngờ',{caudoi:.35},{cook:.9,great:.25},'x'],
  ['Thua quen rồi','Không sao. Mai làm tiếp.','Rất lâu chán, xong việc là khoẻ lại chút','Nhiều món chờ vẫn không rối',{bored:.6,xongkhoe:2},{calm:1},'x'],
  ['Đi đâu cũng theo chị','Chị đâu rồi...','Có Phoebe cùng khu thì nhanh hơn 30%','Làm chung ca với Phoebe nhanh hơn 20%',{cap:{phibi:1.3}},{cap:{phibi:1.2}},'x'],
  ['Ghét phải chạy','Tới nơi chưa?','Đi lại chậm hơn 15%','Đi lại trong quán chậm hơn 12%',{walk:.85},{move:.88},'d']]},
 calstone:{job:'don',tags:[
  ['Cứ thẳng mà đi','Đường cong chỉ là đường đi vòng.','Đi càng xa càng nhanh, việc ở Trường đua nhanh hơn 35%','Đi thẳng tới bàn: bưng món nhanh hơn 20%',{xa:.6,viec:{dua:1.35}},{serve:1.2},'r'],
  ['Lau một đường','Sàn soi được gương mới thôi.','Dọn nhà và lao công nhanh hơn 40%','Dọn bàn nhanh hơn 70%, lau sàn xong quán ấm lên',{viec:{lao:1.4,nha:1.4}},{clean:1.7,lauq:4},'v'],
  ['Dậy đúng 6 giờ','Hai kim đồng hồ thẳng hàng, đẹp.','Trước 11 giờ sáng làm gì cũng nhanh hơn 20%','',{sang:1.2},{},'x'],
  ['Mơ về tốc độ ánh sáng','Tachyon bảo tính được đấy.','Có Tachyon cùng khu thì nhanh hơn 20%','',{cap:{agnes:1.2}},{},'x'],
  ['Vội quá, lại có mèo','Khoan, có tiếng mèo.','Giao cơm hay quên đồ, chậm hơn 20%','Quán có mèo là bỏ việc chạy tới, xong thì hăng. Lâu lâu rơi đĩa',{viec:{giao:.8}},{meo:1,fumble:.05},'d']]},
 hikari:{job:'bung',tags:[
  ['Chuyến tàu siêu tốc','Gom đủ khách rồi mới chạy.','Giao cơm mang thêm 3 phần một chuyến, đua cũng khoẻ','Bưng món nhanh hơn 35%',{gom:3,dua:.05},{serve:1.35},'r'],
  ['Ngồi xem kiến','Phe bên trái sắp thắng.','Làm vườn đôi khi nhặt được hạt giống','',{nhathat:.08},{},'v'],
  ['Khen đi nào','Chưa làm gì, nhưng cứ khen trước.','Vuốt ve xong là làm nhanh hơn 35% một lúc','Khách bé phục vụ vui thêm, cho thêm chút xu',{nung:1.35},{charm:8},'x'],
  ['Mê đồ ngọt','Miếng cuối. Miếng cuối thật.','Ăn đồ ngọt xong làm nhanh hơn 25% suốt hai phút','Lâu lâu nếm hết cả phần, no rồi làm nhanh hẳn',{anngot:1.25},{steal:.06},'x'],
  ['Soát vé tận cửa','Mời quý khách lên tàu.','','Khách được bé chào thì vui hẳn, quán ấm lên',{},{chaoq:10},'x'],
  ['Hôm nay tàu nghỉ','Treo biển rồi đó, đừng gọi.','Đôi khi bỏ việc đi chơi, nghỉ xong làm nhanh hơn','Cuối ca chậm lại, vuốt ve là hăng lại ngay',{tron:.1},{late:1},'d']]},
 gummy:{job:'nau',tags:[
  ['Đói chưa?','Hỏi cho có, tay đã bưng bát ra rồi.','Tự nấu mang ra bàn ăn, mỗi ngày tới 4 món. Đang ăn thì chia cho bạn đói nhất','Đôi khi nấu dư một phần miễn phí',{chef:1,chiaan:12},{dup:.12},'r'],
  ['Khiên của gấu','Đứng sau mình là an toàn.','Bạn đứng gần lâu mệt hơn 15%','Nấu nhanh hơn 15%',{khien:.85},{cook:1.15},'v'],
  ['Cười cho bạn vui','Mình cười trước, bạn cười theo nha.','Thấy bạn nào buồn là chạy lại dỗ','Khách bé phục vụ vui thêm, cho thêm chút xu',{anui:11},{charm:8},'x'],
  ['Khoẻ mà ghìm tay','Nhấc nhẹ thôi, kẻo gãy.','Làm Vườn cây nhanh hơn 30%','Món nóng nấu nhanh hơn 25%',{viec:{cay:1.3}},{nong:1.25},'x'],
  ['Không thích ở một mình','Có ai ở đây không?','Đứng một mình thì chậm hơn 20%, có bạn thân ở gần thì nhanh hơn 25%','',{codon:.8,than:1.25},{},'d']]},
 dream:{job:'khach',tags:[
  ['Hành lý đủ cả','Đi xa hay gần cũng phải xếp túi.','Mỗi sáng xếp túi cho một bạn: cả ngày đi nhanh hơn 30%, hay mang đồ về','Chỉ đường khéo, khách ghé quán đều hơn',{hanhly:1.3},{rush:.88},'r'],
  ['Trưởng ban viễn chinh','Lịch trình có ba phương án.','Quản lý rất giỏi, ai cũng nghe','Bưng xong là tiếp sức cho bạn mệt nhất',{boss:1.4},{tiepsuc:3},'v'],
  ['Trà trước giờ ngủ','Uống một ngụm cho ấm.','Bạn đứng gần đang mệt thì được bé hồi sức cho','Trà, cà phê bán giá cao hơn 25%',{hoisuc:5},{drink:1.25},'x'],
  ['Đuổi theo vệt vàng','Chị ấy vừa ở đây, đúng không?','Có Stay Gold cùng khu thì nhanh hơn 30%','Làm chung ca với Stay Gold nhanh hơn 20%',{cap:{staygold:1.3}},{cap:{staygold:1.2}},'x'],
  ['Đừng chạm vào tai','Cười thì cười, chạm thì không.','Vuốt ve kém vui hơn 30%, bù lại buồn chậm hơn 35%','Đi lại chậm hơn 8%, bù lại khách cho thêm xu',{pat:.7,moodDn:.65},{move:.92,tip:1.25},'d']]},
 tamamo:{job:'bung',tags:[
  ['Không thua cái nghèo','Thiếu thì thiếu, chạy vẫn chạy.','Bụng đói lại làm nhanh hơn 30%, đi chợ trả giá bớt được 25%','Đứng bếp thì hay dành lại được nguyên liệu',{kho:1.3,re:.25},{tiet:.25},'r'],
  ['Tính tiền như chớp','Thối lại ba xu, đếm đi!','Bán nông sản ở sạp nhanh hơn 35%','Nhận món nhanh hơn 45%, dọn bàn được thêm xu lẻ',{viec:{sap:1.35}},{take:1.45,extra:2},'v'],
  ['Chị cả','Ăn chưa? Ngủ chưa? Tắm chưa?','Quản lý khá giỏi, đang ăn thì chia cho bạn đói nhất','',{boss:1.25,chiaan:12},{},'x'],
  ['Đỡ lời cho Oguri','Khoan, câu đó sai chỗ nào biết không!','Có Oguri cùng khu thì nhanh hơn 25%','Làm chung ca với Oguri nhanh hơn 20%',{cap:{oguri:1.25}},{cap:{oguri:1.2}},'x'],
  ['Chớp giật cuối đường','Để dành tới khúc này đó.','Phong độ đua tốt hơn','Ba phút cuối ca nhanh hơn 25%',{dua:.05},{cuoi:1.25},'x'],
  ['Nóng mau nguội','Ai lùn? Nói lại coi!','Hết buồn nhanh gấp rưỡi, nhưng khó thân hơn 10%','Hăng quá phải nghỉ mệt, nghỉ xong làm nhanh hơn',{moodUp:1.5,love:.9},{burst:1},'d']]},
 opera:{job:'khach',tags:[
  ['Đời là sân khấu','Đèn chưa bật mà mình đã sáng.','Mỗi sáng tặng hoa một bạn. Có từ ba bạn đứng xem thì làm nhanh hơn 35%','Quán ấm lên, lên sân khấu thì hay hơn hẳn',{langhoa:20,khangia:1.35},{amb:.12,flair:1.2},'r'],
  ['Chê cũng thành khen','Chê khéo thế, cảm ơn nhé!','Buồn chậm hơn một nửa','Không khí quán giảm chậm hơn',{moodDn:.5},{keep:.65},'v'],
  ['Bạn cũng toả sáng mà','Đứng thẳng lên, ánh đèn của bạn đó.','Xong việc thì bạn quanh đó vui lên, có Doto cùng khu thì nhanh hơn 20%','Làm chung ca với Doto nhanh hơn 20%',{xongvui:2.5,cap:{doto:1.2}},{cap:{doto:1.2}},'x'],
  ['Bị vây mới hay','Đông thế này mới xứng.','','Quán càng đông càng hăng',{},{party:1},'x'],
  ['Không ai xem thì chán','Lau nhà? Khán giả đâu?','Dọn dẹp lặp lại thì chậm hơn 30%, bù lại vuốt ve vui hơn 40%','',{nham:.7,pat:1.4},{},'d']]},
 lappland:{job:'khach',tags:[
  ['Càng loạn càng vui','Yên quá, ai làm gì đi chứ.','Mỗi ngày chọn một bạn làm đối thủ, ở cùng khu thì cả hai nhanh hơn 25%','Quán đông, đơn dồn hoặc có chuyện thì nhanh hơn 30%',{doithu:1.25},{loan:1.3},'r'],
  ['Sói đầu đàn','Đi theo hay không tuỳ bạn.','Bạn làm chung chỗ nhanh hơn 15%','Nhiều món chờ vẫn không rối',{team:.15},{calm:1},'v'],
  ['Cá một ván không','Thua thì mới hết màn một.','Đôi khi kiếm được gấp đôi xu','Có cơ hội khách trả gấp đôi',{lucky:.15},{lucky:.05},'x'],
  ['Quầy nước đêm khuya','Tối nay uống gì, kể nghe.','Từ 18 giờ làm nhanh hơn 25%','Trà, cà phê bán giá cao hơn 30%',{toi:1.25},{drink:1.3},'x'],
  ['Nhìn một lúc là ra','Chỗ yếu nằm ở kia.','Đào kho báu hay trúng hơn','',{dao:.2},{},'x'],
  ['Chẳng nghe ai','Bảo trái thì mình đi thẳng.','Ở một mình mau chán, có Exusiai cùng khu thì nhanh hơn 20%','Tự chọn việc mình thích',{quiet:1.4,cap:{exusiai:1.2}},{willful:1},'d']]},
 aris:{job:'don',tags:[
  ['Lục rương, tích chiêu','Bốn việc... năm... sáu! Phóng!','Đủ sáu việc thì tung chiêu, chăm xong 3 ô một lúc','Dọn bàn đôi khi nhặt được nguyên liệu',{tich:3},{ruong:.35},'r'],
  ['Lên cấp từng chút','Thêm một điểm nữa là đầy thanh.','Làm mãi một việc thì mỗi lần nhanh thêm 3%, việc vườn thêm điểm nông dân','Xong việc là nhận việc mới ngay',{luyen:.03,diem:1},{dilig:1},'v'],
  ['Tổ đội là nhất','Đi một mình thì ai chữa thương?','Bạn làm chung chỗ nhanh hơn 10%, có Koyuki cùng khu thì nhanh hơn 25%','Làm chung ca với Koyuki nhanh hơn 20%',{team:.1,cap:{koyuki:1.25}},{cap:{koyuki:1.2}},'x'],
  ['Khoẻ không ngờ','Người nhỏ mà cái gì cũng nhấc nổi.','Làm ruộng và lao công nhanh hơn 30%','Dọn bàn nhanh hơn 45%',{viec:{ruong:1.3,lao:1.3}},{clean:1.45},'x'],
  ['Đồ bỏ cũng là báu vật','Cái này chắc là vật phẩm hiếm!','Hay lục bới nên mau bẩn hơn 20%, bù lại đôi khi nhặt được hạt giống','Quán có mèo là bỏ việc ra vuốt, xong làm hăng hơn',{dirt:1.2,nhathat:.06},{meo:1},'d']]},
 malfoid:{job:'khach',tags:[
  ['Quà nhà gửi tới','Ăn không hết thôi, đừng hiểu lầm!','Mỗi sáng cú mang tới 20 xu cho nhà mình','Khách cho thêm nhiều xu, nhà phê bình chấm thêm một sao',{luong:20},{tip:1.45,phe:1},'r'],
  ['Phẩy đũa là xong','Tay mình không để cầm chổi.','Đôi khi một việc xong ngay bằng phép','Đôi khi món tự bay ra bàn',{phep:.18},{ghost:.15},'v'],
  ['Phải đứng nhất','Hạng nhì là không chấp nhận được.','Có bạn làm cùng việc là đua, nhanh hơn 30%','Ba phút đầu ca nhanh hơn 25%',{thidua:1.3},{dau:1.25},'x'],
  ['Ai thèm để ý cậu ta','Nhìn gì? Mình nhìn cái cây.','Có Opera O cùng khu thì nhanh hơn 25%','Làm chung ca với Opera O nhanh hơn 20%',{cap:{opera:1.25}},{cap:{opera:1.2}},'x'],
  ['Việc của người hầu','Bùn dính giày rồi kìa!','Ruộng, lao công, dọn nhà chậm hơn 25%. Tiếp khách ở suối, bán ở sạp nhanh hơn 35%','',{viec:{ruong:.75,lao:.75,nha:.75,suoi:1.35,sap:1.35}},{},'d'],
  ['Kiêu mà dễ đỏ mặt','Ai cho vuốt... thêm chút đi.','Khó thân hơn 15%, bù lại vuốt ve vui hơn 60%','Nhận món chậm, được vuốt ve là hết ngại',{love:.85,pat:1.6},{shy:1},'d']]},
 miyabi:{job:'bung',tags:[
  ['Việc gì cũng là luyện','Gọt dưa cũng phải đúng một đường.','Làm mãi một việc thì mỗi lần nhanh thêm 4,5%. Đôi khi một nhát xong luôn 3 ô','Bưng liền tay thì mỗi món nhanh thêm 5%',{luyen:.045,quet:.18},{chuoiq:.05},'r'],
  ['Tâm không động','Ồn ở ngoài, yên ở trong.','Lâu chán hơn 40%','Nhiều món chờ vẫn không rối, đồ ngọt nấu nhanh hơn 30%',{bored:.6},{calm:1,sweet:1.3},'v'],
  ['Mua hết vì bạn thích','Bạn thích thì mua cả tiệm.','Bé làm xong việc, các bạn quanh đó thân với bạn hơn','Bưng xong là tiếp sức cho bạn mệt nhất',{day:1.5},{tiepsuc:4},'x'],
  ['Lời hứa che chở','Đứng sau tôi.','Bạn đứng gần lâu mệt hơn 25%, có bạn thân ở gần thì nhanh hơn 30%','',{khien:.75,than:1.3},{},'x'],
  ['Trốn họp','Phòng họp ở tầng mấy?','Bán ở sạp và tiếp khách ở suối chậm hơn 25%','',{viec:{sap:.75,suoi:.75}},{},'d']]},
 ellen:{job:'bung',tags:[
  ['Làm nhanh để về ngủ','Xong sớm, ngủ sớm.','Trước 11 giờ nhanh hơn 55%. Xong 14 việc là tự đi ngủ một giấc','Ba phút đầu ca nhanh hơn 45%, cuối ca chậm lại',{sang:1.55,vengu:14},{dau:1.45,late:1},'r'],
  ['Kéo làm vườn','Cành này thừa.','Làm Vườn cây nhanh hơn 45%','Dọn bàn nhanh hơn 60%',{viec:{cay:1.45}},{clean:1.6},'v'],
  ['Kẹo luôn trong miệng','Hết kẹo là hết pin.','Ăn đồ ngọt xong làm nhanh hơn 35% suốt hai phút','Đồ ngọt nấu nhanh hơn 30%',{anngot:1.35},{sweet:1.3},'x'],
  ['Đuôi quẫy nước','Vẫy một cái là nước dạt ra.','Ở biển và suối làm gì cũng nhanh hơn 35%','Món mát làm nhanh hơn 35%',{nuoc:1.35},{mat:1.35},'x'],
  ['Không tăng ca','Hết giờ. Ai gọi cũng không nghe.','Từ 18 giờ làm chậm hơn 25%, bù lại ngủ hồi sức nhanh hơn 40%','',{toi:.75,rest:1.4},{},'d']]}};
export const ADD=new Set(['near','gift','lucky','owl','bathfun','chef','team','solo2','dao','dua','chuoi','xongvui','xongkhoe','day','ru','doi','bongma','diem','nhathat','haiThem','vap','hat','hoisuc','anui','gonglai','dulich','chao','chiaan','caudoi','luong','batngo','chuong','hutmay','hutlon','cay','xa','luyen','tich','quet','phep','gom','re','kyluat','muon','gocca','vong','nuong','donho','quaypha','conbi','tron','mauMui','timkinh','nga','dom','vengu','yhay','langhoa','tuan','meo','con',
 'amb','great','ghost','dup','coin','again','niu','tiet','ruong','charm','chaoq','soothe','extra','kyten','chuoiq','tiepsuc','lauq','quen','ve10','phe','flair','xuly','late','burst','fumble','calm','shyc','shy','steal','prank','naughty','skip','willful','carry2','dilig','nofood','loud','solo','whine']);
/* Từ 3 sao, thẻ chính (thẻ đầu) mạnh hơn 30%: số cộng nhân 1,3; hệ số nhân thì phần chênh so với 1 nhân 1,3. */
const manh=(v,add)=>add?v*1.3:Math.max(.2,1+(v-1)*1.3);
export const gop=(tags,i,n=1)=>{const o={};for(const[j,t]of tags.entries())for(let[k,v]of Object.entries(t[i])){const add=ADD.has(k)||(i===5&&k==='party'),m=!j&&n>=3;if(k==='viec'||k==='cap'){const w=o[k]??={};for(const x in v)w[x]=(w[x]??1)*(m?manh(v[x]):v[x]);continue}if(m)v=manh(v,add);o[k]=add?(o[k]||0)+v:(o[k]??1)*v;if(m&&k==='carry2')o.serve=(o.serve??1)*1.15/* cờ có hoặc không thì không mạnh thêm được, bù bằng bưng nhanh hơn */}return o};
const sum=(id,i,n)=>gop(TRAITS[id]?.tags||[],i,n),F={},K={};
/** Số gộp của mọi thẻ, chưa tính tình huống lúc này. */
export const nenF=id=>{const n=sao(id),a=F[id];return a?.n===n?a.v:(F[id]={n,v:thuong(sum(id,4,n),n,false)}).v};
/* Số đang đổi theo tình huống, noi-tai-chay.js ghi vào nửa giây một lần. */
let DONG={};
export const datDong=o=>{DONG=o};
/** Số ở nông trại lúc này (work, walk... đã tính giờ, chỗ đứng, bạn bè); thiếu khoá nào thì dùng giá trị mặc định khi đọc. */
export const farmOf=id=>DONG[id]||nenF(id),quanOf=id=>{const n=sao(id),a=K[id];return a?.n===n?a.v:(K[id]={n,v:thuong(sum(id,5,n),n,true)}).v};
/** Tốc độ của riêng bé khi làm việc vid (ruong, cay, sap, bien, suoi, dua, quan, cho, bep, ban, giao, lao, nha): work nhân số của việc đó. */
export const viecOf=(id,vid)=>{const f=farmOf(id);return(f.work??1)*(f.viec?.[vid]??1)};
/** Bé bị cấm đụng vào đồ ăn trong quán (không nấu, không bưng, không phụ bếp). */
export const nofood=id=>!!quanOf(id).nofood;
export const jobOf=id=>TRAITS[id]?.job||'bung';
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
/** Bậc của một thẻ: r, v, x, d. */
export const bacThe=t=>TIER.includes(t[6])?t[6]:'x';
const S5='9'; // số của thẻ thưởng 5 sao, nằm ngoài mọi số thứ tự thật
const ben=(a,b)=>`${a?`<p><b>Nông trại</b>${a}</p>`:''}${b?`<p class="q"><b>Nhà hàng</b>${b}</p>`:''}`;
/** Bảng thẻ bấm được, số thẻ tuỳ bé; sel là thẻ đang xem. attr: thuộc tính của nút, có chỗ cho số thứ tự. */
export function tagsHtml(id,sel,attr='data-tag'){const T=TRAITS[id]?.tags||[],n=sao(id),t=T[sel],s5=n>=5,nut=(c,i,x)=>`<button class="t ${c}" ${attr}="${i}" aria-pressed="${sel===+i}">${x}</button>`;
 return`<div class="tg">${T.map((t,i)=>nut(bacThe(t),i,esc(t[0]))).join('')}${s5?nut('s5',S5,THE5[0]):''}</div>${s5&&sel===+S5?`<div class="tg-i"><strong>${THE5[0]}</strong> <small>Thưởng 5 sao</small><p>${THE5[1]}</p>${ben(THE5[2],THE5[3])}</div>`:
  t?`<div class="tg-i"><strong>${esc(t[0])}</strong> <small>${TIERN[TIER.indexOf(bacThe(t))]}${!sel&&n>=3?', mạnh hơn 30% nhờ sao':''}</small><p>${esc(t[1])}</p>${ben(esc(t[2]),esc(t[3]))}</div>`:'<p class="tg-h">Chạm vào một thẻ để xem tác dụng.</p>'}`}
export const dots=id=>`<span class="tg-d">${(TRAITS[id]?.tags||[]).map(t=>`<i class="t ${bacThe(t)}"></i>`).join('')}</span>`;
