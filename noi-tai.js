// NỘI TẠI: mỗi bé 4 thẻ cố định, theo thứ tự [độc nhất, hiếm, thường, tật]. Chỉ là số liệu, không đụng DOM.
// Mỗi thẻ: [tên, lời giới thiệu, tác dụng ở nông trại, tác dụng ở nhà hàng, {số ở nông trại}, {số ở nhà hàng}].
// Nông trại (nhân): moodUp, moodDn tốc độ vui lên, buồn đi | walk đi lại | love thân thiết | hunger, dirt, bored, tire tốc độ tụt no, sạch, vui, sức
//  pat vuốt ve | pay xu rơi | work làm vườn | rest ngủ hồi sức | food đồ ăn. Cộng: near vui lây mỗi giây | gift số lần nhặt được đồ mỗi phút | lucky xu gấp đôi | owl cú đêm | quiet, party ở chỗ vắng, chỗ đông
// Nhà hàng (nhân): move, serve, clean, take, cook | tip khách cho thêm | drink, noodle giá trà cà phê, mì cơm | sweet, night, nood tốc độ nấu bánh kem, ban đêm, mì cơm | tire mệt | keep, wait, rush tính cho cả quán: giảm ấm cúng, buồn khi chờ, khoảng cách giữa hai khách
//  Cộng: amb ấm cúng mỗi giây | great, ghost, dup, coin, lucky, again là xác suất | charm khách vui thêm | extra xu lẻ. Cờ: xem quan.js
export const JOBS={nau:'Hợp nấu',bung:'Hợp bưng bê',don:'Hợp dọn bàn',khach:'Hợp tiếp khách'};
export const TIER=['r','v','x','d'],TIERN=['Độc nhất','Hiếm','Thường','Tật'];
export const TRAITS={
 haru:{job:'bung',tags:[
  ['Lạc quan','Về bét cũng vẫn cười.','Hết buồn nhanh gấp đôi','Không khí quán giảm chậm hơn',{moodUp:2},{keep:.55}],
  ['Chân chạy','Đứng yên là ngứa chân.','Đi lại nhanh hơn 25%','Bưng món nhanh hơn 25%',{walk:1.25},{serve:1.25}],
  ['Dễ gần','Ai cũng muốn làm bạn.','Thân với bạn nhanh hơn 20%','Khách được bé phục vụ vui lên một chút',{love:1.2},{charm:8}],
  ['Chóng chán','Mê cái mới, quên cái cũ.','Mau chán hơn 25%, bù lại vuốt ve vui gấp rưỡi','Cuối ca chậm lại, vuốt ve là hăng lại ngay',{bored:1.25,pat:1.5},{late:1}]]},
 mambo:{job:'khach',tags:[
  ['Ai cũng là bạn','Gặp ai cũng bắt chuyện.','Các bé đứng gần vui lây','Khách chờ lâu vẫn vui',{near:.35},{wait:.55}],
  ['Giọng ca vui','Miệng lúc nào cũng ngân nga.','Ít thấy chán hơn 20%','Hát lúc rảnh, không khí ấm lên',{bored:.8},{amb:.1}],
  ['Nhanh nhảu','Chưa gọi đã dạ.','Đi lại nhanh hơn 12%','Nhận món nhanh hơn',{walk:1.12},{take:1.45}],
  ['Quá hăng','Vui quá là chảy máu mũi.','Mau mệt hơn 25%, bù lại làm vườn nhanh hơn','Hay phải nghỉ mệt, nghỉ xong làm nhanh hơn',{tire:1.25,work:1.2},{burst:1}]]},
 doto:{job:'don',tags:[
  ['Vấp ra xu','Ngã ở đâu có xu ở đó.','Rơi nhiều xu hơn 25%','Dọn bàn đôi khi được thêm xu',{pay:1.25},{coin:.35}],
  ['Tay lau dọn','Làm đổ nhiều nên lau rất giỏi.','Làm vườn nhanh hơn 20%','Dọn bàn nhanh gấp đôi',{work:1.2},{clean:2}],
  ['Lễ phép','Câu nào cũng có chữ ạ.','Thân với bạn nhanh hơn 15%','Khách bớt buồn khi phải chờ',{love:1.15},{wait:.8}],
  ['Hậu đậu','Chân nọ vướng chân kia.','Mau bẩn hơn 25%, bù lại tắm xong rất vui','Lâu lâu rơi đĩa, khách thương nên cho thêm',{dirt:1.25,bathfun:12},{fumble:.08}]]},
 cafe:{job:'nau',tags:[
  ['Người bạn vô hình','Ghế bên cạnh luôn có ai đó.','Ở chỗ vắng vẫn không thấy chán','Đôi khi món tự bay ra bàn',{quiet:.45},{ghost:.18}],
  ['Tay pha cà phê','Pha một tách, cả phòng thơm.','Ăn uống có tác dụng hơn 15%','Trà, cà phê bán giá cao hơn 30%',{food:1.15},{drink:1.3}],
  ['Điềm tĩnh','Trời sập cũng từ tốn.','Buồn chậm hơn 40%','Nhiều món chờ vẫn không rối',{moodDn:.6},{calm:1}],
  ['Ngại đông người','Ồn quá là trốn.','Chỗ đông mau chán, bù lại ngủ hồi sức nhanh hơn','Quán kín bàn thì chậm, vắng thì nhanh',{party:1.3,rest:1.2},{shyc:1}]]},
 agnes:{job:'nau',tags:[
  ['Thí nghiệm lạ','Đừng hỏi trong lọ có gì.','Thỉnh thoảng mang nguyên liệu về tủ lạnh','Món có thể ngon bất ngờ',{gift:.3},{great:.22}],
  ['Cú đêm','Càng khuya càng tỉnh.','Ban đêm vẫn đi làm vườn','Ca tối nấu nhanh hơn 30%',{owl:1},{night:1.3}],
  ['Hảo ngọt','Trà phải tám viên đường.','Ăn uống có tác dụng hơn 15%','Bánh và kem nấu nhanh hơn 25%',{food:1.15},{sweet:1.25}],
  ['Quên ăn ngủ','Mai ăn bù, mai ngủ bù.','Ngủ hồi sức chậm hơn, bù lại lâu đói hơn','Tốn sức hơn, bù lại nấu nhanh hơn 10%',{rest:.75,hunger:.85},{tire:1.6,cook:1.1}]]},
 rice:{job:'bung',tags:[
  ['Bông hồng xanh','Mong mọi người được hạnh phúc.','Được vuốt ve thì vui gấp đôi','Khách bé phục vụ cho thêm nhiều xu',{pat:2},{tip:1.45}],
  ['Bền bỉ','Nhỏ người mà chạy đường dài.','Lâu mệt hơn 30%','Làm cả ca ít mệt',{tire:.7},{tire:.45}],
  ['Dịu dàng','Nói khẽ, đi khẽ.','Các bé đứng gần thấy dễ chịu','Khách đang buồn thì dịu lại',{near:.2},{soothe:1}],
  ['Nhút nhát','Trốn sau rèm cho yên.','Dễ buồn hơn 25%, bù lại thân với bạn nhanh hơn','Nhận món chậm, được vuốt ve là hết ngại',{moodDn:1.25,love:1.15},{shy:1}]]},
 oguri:{job:'nau',tags:[
  ['Bụng không đáy','Ăn rồi vẫn còn chỗ.','Đồ ăn có tác dụng hơn 35%','Nếm món nên món ngon hơn',{food:1.35},{great:.18}],
  ['Tay nấu mâm lớn','Nấu là phải nấu một nồi to.','Làm vườn nhanh hơn 20%','Đôi khi nấu dư một phần miễn phí',{work:1.2},{dup:.16}],
  ['Thật thà','Nghĩ sao nói vậy.','Thân với bạn nhanh hơn 15%','Khách tin, cho thêm chút xu',{love:1.15},{tip:1.15}],
  ['Háu ăn','Bụng réo như trống.','Mau đói hơn, bù lại rơi nhiều xu hơn','Lâu lâu ăn vụng, ăn xong làm nhanh hẳn',{hunger:1.15,pay:1.15},{steal:.07}]]},
 goldship:{job:'nau',tags:[
  ['Không ai đoán nổi','Chính mình còn không biết.','Thỉnh thoảng nhặt được đồ lạ','Mỗi ca vài trò bất ngờ',{gift:.35},{prank:1}],
  ['Chủ quán mì','Mì xào Gold Ship, mại dô!','Rơi nhiều xu hơn 15%','Mì, cơm nấu nhanh và bán giá cao hơn',{pay:1.15},{nood:1.35,noodle:1.12}],
  ['Gan lì','Sợ là gì, ăn được không?','Buồn chậm hơn 40%','Nhiều món chờ vẫn không rối',{moodDn:.6},{calm:1}],
  ['Quậy phá','Yên tĩnh quá là khó chịu.','Mau chán hơn, bù lại hết buồn nhanh','Hay trốn làm đi chơi. Tìm ra thì về làm hăng gấp rưỡi',{bored:1.2,moodUp:1.4},{naughty:1,skip:.5}]]},
 koyuki:{job:'khach',tags:[
  ['Vận may trời cho','Nihaha, lại trúng rồi!','Đôi khi xu rơi gấp đôi','Có cơ hội khách trả gấp đôi',{lucky:.2},{lucky:.06}],
  ['Lanh lợi','Khoá nào cũng mở được.','Làm vườn nhanh hơn 25%','Thu tiền nhanh, được thêm xu lẻ',{work:1.25},{clean:1.35,extra:2}],
  ['Hiếu động','Ghế chưa ấm đã đi.','Đi lại nhanh hơn 20%','Đi lại trong quán nhanh hơn 15%',{walk:1.2},{move:1.15}],
  ['Khó bảo','Bảo trái là đi phải.','Khó thân hơn 10%, bù lại hết buồn nhanh','Tự chọn việc mình thích, nhưng làm nhanh',{love:.9,moodUp:1.4},{willful:1,take:1.1}]]},
 exusiai:{job:'bung',tags:[
  ['Thiên thần giao hàng','Đơn nào cũng tới nơi.','Thỉnh thoảng giao đồ về tủ lạnh','Bưng hai món một lần',{gift:.3},{carry2:1}],
  ['Chăm chỉ','Nghỉ tay là buồn.','Làm vườn nhanh hơn 35%','Xong việc là nhận việc mới ngay',{work:1.35},{dilig:1}],
  ['Mê tiệc tùng','Có nhạc là có mình.','Chỗ đông không thấy chán','Quán càng đông càng hăng',{party:.5},{party:1}],
  ['Ồn ào','Nói nhỏ là nói to.','Mau mệt hơn, bù lại các bé đứng gần vui lây','Quán vắng thì khách bớt vui, đông thì vui hơn',{tire:1.15,near:.2},{loud:1}]]},
 staygold:{job:'khach',tags:[
  ['Kẻ lang thang','Đi khắp nơi, chuyện gì cũng biết.','Đi chơi về đôi khi mang quà','Kể chuyện đường xa, kéo thêm khách',{gift:.35},{rush:.84}],
  ['Lì lợm','Nhìn ai người đó tự lùi.','Buồn chậm hơn 40%','Khách khó tính cũng chịu ngồi chờ',{moodDn:.6},{wait:.65}],
  ['Tự lập','Việc mình mình lo.','Ở chỗ vắng không thấy chán','Các bé khác đang rảnh thì làm nhanh hơn',{quiet:.5},{solo:1}],
  ['Lười biếng','Việc gì cũng để mai tính.','Làm vườn chậm hơn 20%, bù lại ngủ hồi sức nhanh gấp rưỡi','Làm chậm hơn 20%, gần như không mệt',{work:.8,rest:1.5},{move:.8,cook:.8,tire:.15}]]},
 speaki:{job:'khach',tags:[
  ['Nũng nịu có nghề','Chớp mắt một cái là xong.','Thân với bạn nhanh hơn 30%','Khách ngồi lâu, gọi thêm món',{love:1.3},{again:.22}],
  ['Đáng yêu','Bé xíu mà có võ.','Rơi nhiều xu hơn 20%','Khách hay thả tim, không khí ấm lên',{pay:1.2},{amb:.08}],
  ['Mau quen','Mới gặp đã đòi bế.','Hết buồn nhanh hơn','Khách ghé đều hơn một chút',{moodUp:1.4},{rush:.92}],
  ['Mè nheo','Nhìn em nè, nhìn em nè!','Mau chán hơn, bù lại vuốt ve vui gấp rưỡi','Hay đòi chú ý, được chiều thì cả quán vui',{bored:1.2,pat:1.5},{whine:1}]]}};
const ADD=new Set(['near','gift','lucky','owl','amb','great','ghost','dup','coin','again','charm','extra','bathfun','soothe','late','burst','fumble','calm','shyc','shy','steal','prank','naughty','skip','willful','carry2','dilig','loud','solo','whine']);
const sum=(id,i)=>{const o={};for(const t of TRAITS[id]?.tags||[])for(const[k,v]of Object.entries(t[i])){const add=ADD.has(k)||(i===5&&(k==='party'));o[k]=add?(o[k]||0)+v:(o[k]??1)*v}return o},F={},K={};
/** Số gộp của cả 4 thẻ; thiếu khoá nào thì dùng giá trị mặc định khi đọc. */
export const farmOf=id=>F[id]??=sum(id,4),quanOf=id=>K[id]??=sum(id,5);
export const jobOf=id=>TRAITS[id]?.job||'bung';
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
/** Bảng thẻ bấm được; sel là thẻ đang xem. attr: thuộc tính của nút, có chỗ cho số thứ tự. */
export const tagsHtml=(id,sel,attr='data-tag')=>`<div class="tg">${(TRAITS[id]?.tags||[]).map((t,i)=>`<button class="t ${TIER[i]}" ${attr}="${i}" aria-pressed="${sel===i}">${esc(t[0])}</button>`).join('')}</div>${sel>=0&&TRAITS[id]?(t=>`<div class="tg-i"><strong>${esc(t[0])}</strong> <small>${TIERN[sel]}</small><p>${esc(t[1])}</p><p><b>Nông trại</b>${esc(t[2])}</p><p class="q"><b>Nhà hàng</b>${esc(t[3])}</p></div>`)(TRAITS[id].tags[sel]):'<p class="tg-h">Chạm vào một thẻ để xem tác dụng.</p>'}`;
export const dots=id=>`<span class="tg-d">${TIER.map(c=>`<i class="t ${c}"></i>`).join('')}</span>`;
