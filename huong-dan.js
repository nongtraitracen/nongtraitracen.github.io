// HƯỚNG DẪN TỪNG BƯỚC cho tài khoản mới, bỏ qua được bất cứ lúc nào. S.hd: số bước đang làm, -1 là đã xong hoặc đã bỏ qua.
// Mỗi bước: t tiêu đề, s lời dẫn (chuỗi hoặc hàm), map khu phải đứng (''= ở đâu cũng được), at() chỗ cần chạm {x,y,r} theo toạ độ map hoặc {el}, ev việc báo qua note() là xong, ok() điều kiện xong, info chỉ đọc rồi bấm Tiếp.
export const THUONG=50;
export function createHuongDan(H){
 const S=()=>H.S,first=()=>H.pets.find(p=>p.s.m===S().map&&p.st!=='grab')||null,O=()=>H.OM.farm,plots=()=>S().plots;let base=null;
 const STEP=[
  {t:'Vuốt ve bé',s:()=>H.touch?'Chạm vào bé để vuốt ve. Bé vui thì hay làm rơi xu, chạm vào xu để nhặt.':'Rê chuột qua lại quanh đầu bé, không cần bấm. Bé vui thì hay làm rơi xu, bấm vào xu để nhặt.',map:'farm',at:()=>{const p=first();return p&&{x:p.x,y:p.y-62,r:58}},ev:'pat'},
  {t:'Cho bé ăn',s:()=>H.tool==='food'?'Giờ chạm vào bé để cho ăn.':'Bấm nút Cho ăn.',map:'farm',top:1,at:()=>{if(H.tool!=='food')return{el:'#tools [data-t=food]'};const p=first();return p&&{x:p.x,y:p.y-62,r:58}},ev:'feed'},
  {t:'Sang khu vườn',free:1,s:'Chạm biển Khu vườn để ra chỗ trồng cây.',map:'farm',at:()=>({x:O().sign.x,y:O().sign.y-88,r:54}),ok:()=>S().map==='garden'},
  {t:'Thu hoạch cà rốt',s:'Có củ cà rốt chín rồi. Chạm vào để hái.',map:'garden',skip:()=>!plots().some(p=>p.p&&p.g>=1),at:()=>{const i=plots().findIndex(p=>p.p&&p.g>=1),o=H.OM.garden.plots[i];return o&&{x:o.x,y:o.y-10,r:46}},ev:'harvest'},
  {t:'Gieo hạt và tưới',s:()=>plots().some((p,i)=>p.p&&!p.w&&p.g<1&&base?.has(i))?'Thấy hình bình nước là cây khát. Chạm lần nữa để tưới.':'Chạm một ô đất trống để gieo cà rốt. Cà rốt không tốn tiền giống.',map:'garden',begin:()=>{base=new Set(plots().map((p,i)=>p.p?-1:i))},at:()=>{let i=plots().findIndex((p,i)=>p.p&&!p.w&&p.g<1&&base?.has(i));if(i<0)i=plots().findIndex(p=>!p.p);const o=H.OM.garden.plots[i];return o&&{x:o.x,y:o.y-8,r:46}},ok:()=>plots().some((p,i)=>p.p&&p.w&&base?.has(i))},
  {t:'Bán lấy xu',s:'Mở Cửa hàng, rồi bấm Bán 1 hoặc Bán hết ở dòng cà rốt. Xong thì đóng bảng lại.',map:'',skip:()=>!(S().food.carrot>0),at:()=>({el:'#shopB'}),ev:'sell'},
  {t:'Vào nhà',free:1,s:'Chạm vào ngôi nhà để vào trong.',map:'farm',at:()=>({x:O().barn.x,y:O().barn.y-60,r:84}),ok:()=>H.house.hall},
  {t:'Trong nhà',s:'Đổi phòng ở hàng tên phòng. Bếp để nấu ăn, Trang trí để bày đồ và có sẵn gợi ý. Sàn bẩn thì giữ tay để lau.',house:1,info:1,at:()=>({el:'#rooms'})},
  {t:'Ra thành phố',free:1,s:()=>H.house.hall?'Bấm Ra sân, rồi chạm biển Thành phố.':'Chạm biển Thành phố.',map:'farm',out:1,at:()=>H.house.hall?{el:'#outB'}:{x:O().sign.x,y:O().sign.y-50,r:54},ok:()=>S().map==='city'},
  {t:'Mở nhà hàng',s:'Chạm nhà hàng khi muốn bán. Chọn vài bé sạch sẽ, bấm Mở quán, có nguyên liệu gì quán bán món đó. Các bé tự làm, bạn giúp thêm cho vui.',map:'city',info:1,at:()=>({x:H.OM.city.rest.x,y:H.OM.city.rest.y-70,r:96})},
  {t:'Chợ và mua sắm',s:'Chợ sáng mở từ 6 tới 11 giờ, bán nguyên liệu và hạt giống. Toà TTTM bên cạnh bán bàn, ghế, đèn.',map:'city',info:1,at:()=>({x:H.OM.city.shops[1].x,y:H.OM.city.shops[1].y-70,r:84})},
  {t:'Nhận thêm bé',s:'Có đủ xu thì bấm rương vàng để mở hòm. Quyển sách bên cạnh là từ điển các bé.',map:'',info:1,at:()=>({el:'#pets .add'})},
  {t:'Xong rồi!',s:()=>`Tặng bạn ${THUONG} xu làm vốn. Muốn xem lại thì ${H.small?'bấm ảnh của bạn ở góc trên trái, chọn Hướng dẫn chơi':'bấm dấu ? ở góc trên phải'}.`,map:'',info:1,end:1}];
 const el=document.createElement('div');el.id='hd';el.hidden=true;el.innerHTML='<i class="hd-r"></i><section class="hd-c" role="status" aria-label="Hướng dẫn"><header><b></b><small></small></header><p></p><footer><button class="hd-x">Bỏ qua hướng dẫn</button><button class="hd-n buy"></button></footer></section>';document.body.append(el);
 const ring=el.firstChild,card=el.querySelector('.hd-c'),T=card.querySelector('b'),N=card.querySelector('small'),P=card.querySelector('p'),next=card.querySelector('.hd-n');let cur=-9,looked=0,seen=0; // looked: đã đưa màn hình tới đích nào
 const on=()=>!!S()&&S().hd>=0&&S().pets.length>0,set=(e,v)=>{if(e.textContent!==v)e.textContent=v};
 function go(i){const s=S();s.hd=i;H.hand();while(STEP[s.hd]?.skip?.())s.hd++;cur=-9;H.save()}
 function finish(all){const s=S();s.hd=-1;el.hidden=true;document.body.classList.remove('hd');if(all&&!s.hdq){s.hdq=1;s.coins+=THUONG;H.sfx.up();H.tip(`Nhận ${THUONG} xu. Chúc bạn chơi vui!`)}else H.tip(all?'Xem xong hướng dẫn rồi':H.small?'Đã bỏ qua. Xem lại: bấm ảnh của bạn ở góc trên trái, chọn Hướng dẫn chơi':'Đã bỏ qua. Xem lại: bấm dấu ? ở góc trên phải');H.save(true);H.ui()}
 card.querySelector('.hd-x').onclick=()=>finish(false);
 next.onclick=()=>{const st=STEP[S().hd];if(!st)return;H.sfx.coin();if(next.dataset.go){if(H.house.hall)H.house.leave();else H.show(st.map);return}if(st.house&&!H.house.hall){H.enter();return}st.end?finish(true):go(S().hd+1)};
 /** Game báo người chơi vừa làm việc k (cùng tên với việc hôm nay). */
 function note(k){if(on()&&STEP[S().hd]?.ev===k){const i=S().hd;setTimeout(()=>{if(on()&&S().hd===i){H.sfx.up();go(i+1)}},650);}}
 /** Mỗi khung hình: đặt vòng sáng và thẻ lời dẫn. */
 function frame(){const hide=!on()||H.busy();if(el.hidden!==hide){el.hidden=hide;document.body.classList.toggle('hd',!hide)}if(hide)return;
  const s=S(),st=STEP[s.hd];if(!st)return finish(false);if(cur!==s.hd){cur=s.hd;looked=0;if(s.fold)H.unfold();st.begin?.();if(!st.begin)base??=new Set}
  if(st.ok?.()){H.sfx.up();return go(s.hd+1)}
  const lost=st.house?!H.house.hall:!!st.map&&(s.map!==st.map||H.house.hall&&!st.out);
  set(T,st.t);set(N,`${s.hd+1}/${STEP.length}`);set(P,lost?st.house?'Vào nhà để xem tiếp nhé.':`Quay lại ${H.mapName(st.map).toLowerCase()} để làm tiếp nhé.`:typeof st.s==='function'?st.s():st.s);
  next.hidden=!(lost||st.info);if(lost&&!st.house)next.dataset.go=1;else delete next.dataset.go;set(next,lost?'Đưa tôi tới':st.end?'Nhận quà':'Tiếp');if(st.end&&s.hdq)set(next,'Xong');card.querySelector('.hd-x').hidden=!!st.end;
  let q=lost?null:st.at?.(),b=null;const VW=innerWidth,VH=innerHeight;
  if(q?.el){const e=document.querySelector(q.el),r=e?.getBoundingClientRect();if(r?.width){if(looked!==q.el){looked=q.el;e.scrollIntoView?.({block:'nearest',inline:'center'})}b=[r.left+r.width/2,r.top+r.height/2,Math.min(VW*.46,r.width/2+8),r.height/2+8]}}
  else if(q){const[x,y,z]=H.xy(q.x,q.y),n=performance.now();if(looked!=='map'||(x<24||x>VW-24)&&n-seen>2500){looked='map';seen=n;H.look(q.x)}if(st.free)H.away(q.x,q.y,q.r);b=[Math.max(20,Math.min(VW-20,x)),y,q.r*z,q.r*z]}
  ring.hidden=!b;if(b)ring.style.cssText=`left:${b[0]-b[2]}px;top:${b[1]-b[3]}px;width:${b[2]*2}px;height:${b[3]*2}px;border-radius:${b[2]>b[3]*1.6||b[3]>b[2]*1.6?'20px':'50%'}`;
  const h=card.offsetHeight,top=st.top||!b||b[1]-b[3]>h+84;card.classList.toggle('duoi',!top)}
 return{frame,note,get on(){return on()},start(){const s=S();go(0);H.tip('Bắt đầu hướng dẫn')},skip(){S().hd=-1},steps:STEP.length}}
/** Bảng Hướng dẫn: gom theo nhóm, bấm để mở. */
export const GUIDE=[
 ['Bắt đầu',['Vuốt ve: rê chuột quanh đầu bé, không cần bấm. Trên điện thoại chỉ cần chạm vào bé.','Xem chỉ số: giữ lâu vào bé, hoặc bấm khuôn mặt bé ở thanh dưới. Bấm từng chỉ số trên thẻ để chăm nhanh.','Nhấc bé: bấm vào bé rồi kéo đi. Trên điện thoại thì giữ một chút rồi kéo.','Map rộng hơn màn hình thì vuốt ngang để xem hết.','Bé được chăm tốt sẽ làm rơi xu. Chạm vào xu để nhặt.','Thu gọn thanh dưới bằng nút mũi tên, hoặc vuốt thanh xuống. Trên điện thoại có nút tròn để xoay ngang màn hình.']],
 ['Chăm các bé',['Bong bóng trên đầu cho biết bé đang thiếu gì. Bong bóng có hình món ăn là món bé đang thèm, bấm vào để cho ăn luôn.','Thả bé xuống ao để tắm, vào nhà để nghỉ, cạnh bàn ăn để ăn. Bé đang ngủ thì chạm để gọi dậy.','Bày đồ lên bàn ăn để bé đói tự tới ăn. Món nấu trong bếp ngon hơn đồ sống.','Bé có 6 cảm xúc và 4 thẻ nội tại. Xem trong từ điển, hình quyển sách ở thanh dưới.','Mở hòm ở rương vàng để nhận thêm bé. Bé chưa có chỉ hiện bóng đen trong từ điển.','Các bé chơi với nhau nhiều sẽ thân hơn. Vài cặp có chuyện riêng để nói.']],
 ['Trồng trọt và nấu ăn',['Ra Khu vườn, chọn Trồng cây, chọn giống rồi chạm vào ô đất. Cà rốt không tốn tiền giống.','Thấy bình nước thì tưới, chín thì hái. Bán ở Cửa hàng hoặc để nấu ăn.','Các bé tự trồng, tưới, hái cà rốt. Muốn trồng loại khác, bé sẽ hỏi bạn trước.','Nấu ăn ở phòng Bếp. Món xong nằm trong tủ lạnh.']],
 ['Ngôi nhà',['Lên cấp nhà để thêm phòng và chỗ ở, trong Cửa hàng.','Bấm Trang trí để kéo thả đồ. Lười thì mở thẻ Gợi ý: xếp giúp bằng đồ đang có, hoặc chọn phong cách trọn phòng.','Sơn nhà: mở Cửa hàng, bấm Sơn nhà. Sơn được bên ngoài, từng phòng hoặc mọi phòng, có sẵn kiểu phối.','Sàn bẩn thì giữ tay khoảng một giây để lau. Để lâu các bé tự lau.']],
 ['Thành phố, chợ, mua sắm',['Chạm biển Thành phố ở sân, hoặc bấm bản đồ nhỏ góc trên phải. Bản đồ cũng là chỗ mở thêm khu mới.','Chợ mở từ 6 tới 11 giờ trong game, dẫn theo tối đa 3 bé. Hàng đổi mỗi ngày.','TTTM bán bàn, ghế, đèn kiểu mới cho nhà và bộ bàn ghế cho nhà hàng.']],
 ['Nhà hàng: bán hàng',['Chạm nhà hàng, bấm Mở quán, chọn các bé. Mỗi ngày một ca. Bé phải sạch từ 60%, có nút Tắm ngay ở bảng chọn.','Có đủ nguyên liệu món nào là quán bán món đó.','Các bé tự làm. Bạn chạm vào khách, nồi, món ăn, xu, đĩa bẩn để làm cùng.','Bé mệt thì bé khác tự vào thay, hoặc bấm Thay ca. Còn chỗ trống thì bấm Thêm bé để gọi thêm bé vào làm. Vết bẩn trên sàn thì giữ tay để lau.','Tiền nằm ở quầy thu ngân, chạm quầy để lấy về túi.','Khách có nhãn Vội, Sành ăn, Đi nhóm, Phê bình cần phục vụ khác nhau, xem trong Sổ quán. Nút Có chuyện! là có tình huống cần bạn chọn.']],
 ['Nhà hàng: phát triển quán',['Nâng cấp để thêm bàn, nồi, tầng 2, sân thượng, sân khấu.','Sáng tạo món để tìm món bí mật. Món bán nhiều thì lên sao, bán được giá hơn.','Sổ quán có khách quen, quà của khách và việc tuần.','Xếp bàn lúc chưa mở ca: kéo bàn, hoặc bấm Gợi ý. Sơn quán có kiểu phối sẵn.']]];
