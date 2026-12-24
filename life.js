// NẾP SỐNG CỦA TỪNG BÉ giữa các map. Chỉ tính toán, không đụng DOM.
// home: map theo thứ tự thích | roam: hay đi lang thang 0..1 | shy: ngại chỗ đông 0..1
// acts: hệ số sở thích cho từng việc (không ghi = 1) | lines: 2 câu mỗi map và lúc lên đường
// need: câu nói khi chỉ số thấp, theo thứ tự [no, sạch, vui, sức]
export const LIFE={
 haru:{home:['track','farm','beach','orchard','onsen'],roam:.5,shy:0,acts:{run:2.2,lap:2.6,happy:1.5,idle:.6,soak:.7,lounge:.5},lines:{
  farm:['Chạy quanh chuồng một vòng nào!','Hôm nay vui ghê á!'],
  orchard:['Chạy đua với bươm bướm nè!','Cây ơi, mau lớn nha!'],
  beach:['Cát mềm quá, chạy thích ghê!','Sóng đuổi theo mình kìa!'],
  onsen:['Ngâm xong là chạy tiếp được!','Nước ấm ấm, thích quá!'],
  track:['Về bét cũng vui, chạy nữa nha!','Lần này mình sẽ về nhất!'],
  travel:['Đi chỗ mới thôi, nhanh nào!','Ai chạy cùng mình không?']},
  need:['Đói rồi, có cà rốt không ạ?','Hihi, mình lấm lem hết rồi.','Chơi với mình một chút đi!','Chân hết chạy nổi rồi...']},
 mambo:{home:['farm','beach','track','orchard','onsen'],roam:.4,shy:0,acts:{happy:1.7,chat:1.8},lines:{
  farm:['Ở nhà mình là vui nhất!','Bình thường mà vui, thế là đủ!'],
  orchard:['Lá rung nghe như trống ấy!','Hát cho cây nghe một bài nhé?'],
  beach:['Nhảy theo nhịp sóng nào!','Vỏ sò này giống cái kèn ghê.'],
  onsen:['Ngâm nước mà hát thì hết ý!','Ơ, mũi mình không sao đâu!'],
  track:['Cố lên, mình cổ vũ cho!','Hạng ba cũng oách mà!'],
  travel:['Mình qua bên kia chơi nhé!','Vừa đi vừa hát nào!']},
  need:['Bụng mình đang gõ trống nè.','Mình cần tắm một chút rồi.','Hết nhạc rồi, buồn ghê...','Cho mình nghỉ một nhịp nha.']},
 doto:{home:['orchard','farm','onsen','beach','track'],roam:.3,shy:.5,acts:{walk:1.3,idle:1.2,run:.6,lap:.6,swim:.7,pickfruit:1.4},lines:{
  farm:['Mình có dẫm lên luống không ạ?','Xin lỗi, mình lại vấp rồi!'],
  orchard:['Đứng dưới tán cây thấy yên tâm.','Mình sẽ không làm gãy cành đâu!'],
  beach:['Ui, sóng cuốn mất dép rồi!','Mình ngã xuống cát, êm ghê...'],
  onsen:['Sàn trơn quá, cẩn thận ạ!','Ấm quá, đỡ run hẳn luôn.'],
  track:['Mình chạy sau cùng cũng được ạ.','Lần này mình không ngã đâu!'],
  travel:['Đường này đúng không ạ?','Chờ mình với, đừng bỏ mình!']},
  need:['Xin lỗi, mình đói rồi ạ...','Mình lại ngã vào bùn rồi...','Có phải tại mình nên buồn không?','Mình mệt, xin lỗi nhiều ạ.']},
 cafe:{home:['onsen','orchard','farm','beach','track'],roam:.2,shy:.7,acts:{idle:1.8,run:.3,happy:.4,chat:.5,lap:.5,swim:.4,soak:1.4,lounge:1.7},lines:{
  farm:['Ở đây hơi ồn một chút.','Một tách ấm thì tốt biết mấy.'],
  orchard:['Có ai đó sau gốc cây kia...','Bóng cây ở đây dễ chịu.'],
  beach:['Tiếng sóng nghe cũng được.','Bạn ấy đang đi trên mặt nước.'],
  onsen:['Yên tĩnh thế này là vừa đẹp.','Hơi nước giống khói cà phê.'],
  track:['Người bạn kia vẫn chạy trước.','Mình chỉ xem thôi.'],
  travel:['Mình đi tìm chỗ yên hơn.','Bạn ấy đang vẫy mình qua.']},
  need:['Có gì nóng để uống không?','Lông mình bám bụi rồi.','Hôm nay hơi trống vắng.','Cần một tách cà phê đậm.']},
 agnes:{home:['onsen','track','orchard','farm','beach'],roam:.35,shy:.2,acts:{idle:1.5,walk:1.2,run:.6,chat:1.5,pickfruit:1.6,swim:.6,lap:.8},lines:{
  farm:['Ai uống thử lọ này không?','Cà rốt này phát sáng được đấy.'],
  orchard:['Thu mẫu lá, ghi chép lại nào.','Giả thuyết: quả này rất ngọt.'],
  beach:['Độ mặn hôm nay thật thú vị.','Cát lún, bước chạy đổi ra sao?'],
  onsen:['Suối này pha thuốc được đấy.','Đo nhiệt độ lần thứ mười hai.'],
  track:['Số liệu vòng này đẹp quá!','Chạy đi, mình bấm giờ cho.'],
  travel:['Đổi địa điểm thí nghiệm thôi.','Cần thêm dữ liệu ở bên kia.']},
  need:['Thiếu đường, não chạy chậm lại.','Mẫu vật bẩn nhất chính là mình.','Thí nghiệm này chán quá đi.','Mấy đêm chưa ngủ rồi nhỉ?']},
 rice:{home:['orchard','onsen','farm','beach','track'],roam:.35,shy:1,acts:{idle:1.4,walk:1.4,run:.6,happy:.7,chat:.5,pickfruit:1.6,lap:.8},lines:{
  farm:['Mình đứng nép ở đây được không?','Hoa ven rào xinh quá...'],
  orchard:['Chỗ này vắng, dễ thở hơn...','Mong cây ra thật nhiều hoa.'],
  beach:['Sóng ơi, nhẹ nhẹ thôi nhé...','Mình nhặt được vỏ sò xanh nè.'],
  onsen:['Ấm quá, như được ôm vậy.','Mình ngồi góc này thôi ạ.'],
  track:['Mình... mình sẽ cố thêm chút.','Không ai nhìn thì mình chạy.'],
  travel:['Mình tìm chỗ vắng hơn nhé...','Đi khẽ thôi, kẻo phiền ai đó.']},
  need:['Mình đói... chút bánh thôi ạ.','Áo mình bẩn mất rồi...','Xoa đầu mình một cái được không?','Mình buồn ngủ quá ạ...']},
 oguri:{home:['farm','orchard','onsen','track','beach'],roam:.15,shy:.1,acts:{idle:1.3,run:.6,pickfruit:2.6,lap:1.2,swim:.6},lines:{
  farm:['Máng đầy chưa nhỉ?','Luống kia sắp ăn được chưa?'],
  orchard:['Mình canh cây này cho.','Bao giờ thì chín vậy?'],
  beach:['Cát này không ăn được. Tiếc.','Dưới biển chắc nhiều món ngon.'],
  onsen:['Trứng luộc suối nóng, ở đâu?','Ngâm xong lại đói.'],
  track:['Chạy một vòng đổi một tô cơm.','Mình chạy được, vừa ăn xong.'],
  travel:['Ngửi thấy mùi gì đó bên kia.','Đi xem bên đó có gì ăn.']},
  need:['Đói. Rất đói.','Bùn này không phải sốt đâu.','Ăn một mình hơi buồn.','Hết sức rồi. Cần cơm và ngủ.']},
 goldship:{home:['track','beach','farm','onsen','orchard'],roam:.9,shy:0,acts:{run:1.8,happy:1.8,lap:2,swim:1.6,chat:1.4,idle:.5,lounge:.5},lines:{
  farm:['Chuồng này sẽ là tàu vũ trụ!','Ai giấu râu của ta rồi?'],
  orchard:['Cây ơi, đấu vật không?','Ta trồng mì xào ở đây được chứ?'],
  beach:['Kho báu dưới cát là của ta!','Căng buồm! À, chưa có thuyền.'],
  onsen:['Ta là con cá trê suối nóng!','Thi nín thở, ta thắng trước rồi!'],
  track:['Chạy ngược chiều mới là nghệ!','Vạch đích ơi, ta tới đây!'],
  travel:['Nhổ neo! Hướng nào cũng được!','Chán rồi, đi quậy chỗ khác!']},
  need:['Nạp mì cho thuyền trưởng mau!','Lớp bùn này là áo giáp đấy.','Chán quá, sắp hoá đá rồi!','Tàu hết nhiên liệu... phịch.']},
 koyuki:{home:['beach','track','farm','orchard','onsen'],roam:.8,shy:0,acts:{run:1.7,happy:1.7,chat:1.6,swim:1.5,idle:.4,lounge:.5,soak:.8},lines:{
  farm:['Mình không nghịch gì hết nha!','Đoán xem mình giấu gì nào?'],
  orchard:['Đếm lá nhanh hơn mình không?','Trốn sau cây này là khỏi thấy!'],
  beach:['Lâu đài cát, có mật mã hẳn hoi!','Ai té nước mình trước đấy?'],
  onsen:['Ngồi yên năm giây... thua rồi!','Tạt nước một cái thôi mà!'],
  track:['Cược không? Mình về trước nhé!','Mình biết đường tắt đó, hihi.'],
  travel:['Chuồn thôi, đừng ai tìm nha!','Bên kia chắc vui hơn nhiều!']},
  need:['Đói rồi, bánh đâu bánh đâu?','Vết bẩn này không phải tại mình!','Chán chán chán quá đi mất!','Pin yếu rồi, sắp tắt máy...']},
 exusiai:{home:['beach','orchard','track','farm','onsen'],roam:.6,shy:0,acts:{happy:2,chat:2,run:1.3,swim:1.5,idle:.7},lines:{
  farm:['Mở tiệc ngoài sân đi mọi người!','Giao bánh tận chuồng đây!'],
  orchard:['Bánh táo mọc từ đây phải không?','Dưới cây này bày tiệc là đẹp!'],
  beach:['Tiệc bãi biển, ai tham gia nào?','Biển ơi, chào nhé!'],
  onsen:['Ngâm nước, ăn bánh, tuyệt vời!','Vầng sáng của mình mờ hơi rồi!'],
  track:['Ngắm trúng vạch đích rồi nhé!','Giao hàng tốc độ cao đây!'],
  travel:['Có đơn hàng bên kia, đi thôi!','Điểm hẹn tiếp theo ở đâu nào?']},
  need:['Hết bánh rồi, cứu mình với!','Cánh dính bùn thì bay sao đây?','Thiếu tiệc là mình héo luôn á.','Giao nốt đơn này rồi ngủ nha.']},
 staygold:{home:['track','beach','onsen','orchard','farm'],roam:1,shy:.6,acts:{walk:1.9,chat:.4,run:1.2,happy:.6,lap:1.4},lines:{
  farm:['Ghé qua một lát rồi đi.','Hàng rào này thấp quá.'],
  orchard:['Đi xuyên vườn sẽ tới đâu nhỉ?','Gió ở đây dễ chịu đấy.'],
  beach:['Bên kia biển còn đường không?','Đường chân trời xa thật.'],
  onsen:['Nghỉ chân thôi, chưa về đâu.','Ngâm chút cho giãn gân cốt.'],
  track:['Đường vòng mãi vẫn chưa tới nơi.','Đừng bám theo, mình chạy riêng.'],
  travel:['Mình đi đây. Đừng chờ.','Đường còn dài, đi tiếp thôi.']},
  need:['Đường xa, bụng rỗng rồi.','Bụi đường bám đầy người.','Đứng một chỗ mãi thì chán.','Mỏi chân. Nghỉ một chút.']},
 speaki:{home:['farm','beach','orchard','onsen','track'],roam:.4,shy:.2,acts:{happy:1.4,chat:2,run:1.2,lap:.7},lines:{
  farm:['Bế em đi, bế em đi mà!','Em đứng đây nè, thấy chưa?'],
  orchard:['Cây cao quá, em với không tới!','Quả đầu tiên là của em nha!'],
  beach:['Sóng to quá, nắm tay em đi!','Em xây nhà cát bé xíu nè.'],
  onsen:['Nước tới cằm em rồi nè!','Nóng nóng, em nhúng chân thôi.'],
  track:['Chân em ngắn, chờ em với!','Em chạy hết một vòng, khen đi!'],
  travel:['Đi chơi, đi chơi, cho em theo!','Đường xa quá, cõng em đi!']},
  need:['Em đói, đói, đói lắm rồi!','Em bẩn rồi, tắm cho em đi!','Không ai chơi với em hết hả?','Em buồn ngủ, ru em đi mà.']}
};

// Ảnh hưởng mỗi giây, CỘNG THÊM vào mức tụt tự nhiên (khoảng .24 no, .19 sạch, .25 vui, .17 sức).
// Cố ý nhẹ: chỉ làm chậm việc tụt, bé vẫn cần được chăm.
export const EFFECT={
 swim:{per:[-.05,.35,.25,-.12],sec:[6,10]},
 soak:{per:[-.03,.4,.05,.25],sec:[8,14]},
 lounge:{per:[0,0,.05,.3],sec:[8,14]},
 lap:{per:[-.08,-.06,.4,-.2],sec:[7,12]},
 chat:{per:[0,0,.3,0],sec:[3,5]}};

/** Bốc một khoá theo trọng số; null nếu mọi trọng số đều bằng 0. */
function pickW(w,rng){let s=0;for(const k in w)s+=w[k];if(!(s>0))return null;let r=rng()*s,l=null;for(const k in w)if(w[k]>0){l=k;if((r-=w[k])<0)return k}return l}

const LIKE=[3,1.9,1.2,.8,.5]; // độ thích theo thứ hạng trong home
const FULL=.6; // không kéo thêm bé vào map đã giữ quá tỉ lệ này
const like=(l,m)=>LIKE[l.home.indexOf(m)]??.5;

/** Bé có muốn sang map khác không: null là ở lại, còn lại là id map đích. */
export function wander(id,{map,open,stats:s,night=0,crowd={},since=0,rng=Math.random}){
 const l=LIFE[id],to=l?open.filter(m=>m!==map):[];if(!to.length||since<25)return null;
 let all=0;for(const m of open)all+=crowd[m]||0;
 const share=m=>all?(crowd[m]||0)/all:0,fair=1/open.length;
 // Ý muốn đi: tăng dần theo thời gian đã ở, giảm nếu đang ở chỗ ưa thích, tăng nếu đông
 let p=(.055+.0011*(since-25))*(.75+.6*l.roam)*(1.35-.17*like(l,map));
 if(all>3)p*=1+Math.max(0,share(map)-fair)*(1.5+4*l.shy);
 p*=1-.35*night;
 if(s[3]<25)p*=map==='onsen'||map==='farm'?.4:1.3; // mệt: ở lại chỗ nghỉ được
 if(s[0]<35)p*=map==='farm'?.5:1.3; // đói: quanh quẩn gần máng ăn
 if(rng()>=p)return null;
 const w={};
 for(const m of to){
  if(all>3&&((crowd[m]||0)+1)/all>FULL)continue;
  let v=like(l,m)*Math.exp(-Math.max(0,share(m)-fair*.6)*(3+5*l.shy));
  if(m==='farm')v*=(s[0]<35?3:1)*(s[3]<25?2:1)*(1+night);
  if(m==='onsen')v*=(s[3]<40?2:1)*(s[1]<40?2:1)*(1+.5*night);
  if(m==='beach')v*=(s[1]<40&&s[3]>30?1.5:1)*(1-.5*night);
  if(m==='track')v*=s[3]<40?.2:1-.5*night;
  w[m]=v}
 return pickW(w,rng)}

/** Việc bé tự làm khi rảnh, luôn hợp với map đang đứng. Có thể kèm line để hiện bong bóng thoại. */
export function choose(id,{map,stats:s,night=0,others=0,sp=0,rng=Math.random}){
 const l=LIFE[id],a=l?.acts||{},weak=s[3]<30||s[0]<25,w={idle:2.5,walk:4};
 if(others>0)w.chat=weak?.4:1.3;
 if(!weak){w.run=1.6*(1-.6*night);if(s[2]>45)w.happy=.9}
 if(map==='orchard'&&sp>0)w.pickfruit=weak?1:2;
 if(map==='beach'&&!weak)w.swim=(s[1]<50?3.5:2.2)*(1-.6*night);
 if(map==='track'&&!weak&&s[3]>40)w.lap=3.5*(1-.5*night);
 if(map==='onsen'){w.soak=s[1]>92&&s[3]>92?.8:s[1]<50||s[3]<50?3:2;w.lounge=s[3]<50?2.5:1}
 for(const k in w)w[k]*=a[k]??1;
 if(weak){w.idle*=2;w.walk*=.6}
 const r={act:pickW(w,rng)};
 if(l&&rng()<.12){let i=0;s.forEach((v,j)=>{if(v<s[i])i=j}); // đang thiếu gì thì hay than về cái đó
  const t=l.lines[map]||(map==='garden'?['Đất thơm mùi nắng ghê!','Rau lớn nhanh lên nào!','Mình tưới cây cho nhé?']:map==='city'?['Phố đông vui ghê!','Xe điện kìa, xe điện kìa!','Có mùi thơm từ nhà hàng nè.','Đài phun nước mát quá!']:null);r.line=s[i]<35&&rng()<.7?l.need[i]:t?.[rng()*t.length|0]??l.need[i]}
 return r}
