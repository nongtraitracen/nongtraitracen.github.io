// NHÀ HÀNG, phần lớn dần: nâng cấp, sao của quán, sao của món, công thức ẩn, chuyện khách kể, sân khấu và mèo.
// S.quan.up {bep,ban,bien,deco,phuc,san,vip,meo: cấp} | known [món ẩn đã tìm ra] | dx {món: điểm, đủ điểm thì lên sao} | tries số lần nấu thử
import {DISH,FOOD,INGR,RAW} from './cook.js?v=1226154955';
import {ALL} from './crops.js?v=1226154955';
const TAU=6.2832;
/** Mỗi món nâng cấp: c giá từng cấp, s số sao quán cần có cho từng cấp, d(cấp) tác dụng ở cấp đó. */
export const UPS={
 rong:{n:'Mở rộng quán',i:'house',c:[1500,3500,7000],s:[2,3,4],d:l=>[`Sảnh rộng gấp rưỡi, thêm 2 bàn, thêm 1 nồi, tối đa 4 bé làm`,`Có tầng 2 với 2 bàn, thêm 1 nồi, tối đa 5 bé làm`,`Có sân thượng ngắm phố với 2 bàn, tối đa 6 bé làm`][l-1]},
 bep:{n:'Bếp',i:'pot',c:[220,480,950,1900],s:[1,1,2,3],d:l=>`Nấu nhanh hơn ${l*12}%${l>=2?', thêm 1 nồi':''}`},
 bien:{n:'Mặt tiền',i:'lamp',c:[240,560,1150,2200],s:[1,2,3,4],d:l=>`Khách ghé đều hơn ${l*7}%, mặt quán ngoài phố đẹp hơn`},
 deco:{n:'Trang trí',i:'flowers',c:[200,450,900,1700],s:[1,1,2,3],d:l=>`Quán ấm cúng hơn ${l*6} điểm`},
 phuc:{n:'Đồng phục và giày êm',i:'bagc',c:[220,520,1100],s:[1,2,3],d:l=>`Các bé làm nhanh hơn ${l*6}%, đỡ mệt hơn`},
 san:{n:'Sân khấu',i:'mic',c:[500,1100,2200],s:[2,3,4],d:l=>`Mỗi ca ${l>2?'hai lần':'một lần'} mời một bé lên diễn, khách trả thêm ${20+l*10}%`},
 meo:{n:'Mèo của quán',i:'cat',c:[600],s:[2],d:()=>'Vuốt ve thì quán ấm lên, thỉnh thoảng mèo tha đồ về'},
 dem:{n:'Quản lý ca đêm',i:'moon',c:[900,2600],s:[2,3],d:l=>`Lúc bạn tắt game, quán tích xu được tối đa ${[8,12][l-1]} giờ, sau 4 giờ đầu thì kiếm chậm lại`},
 vip:{n:'Phòng riêng',i:'gift',c:[1600],s:[4],d:()=>'Một bàn có bình phong, khách ngồi đó trả thêm 35%'}};
export const lv=(S,k)=>S.quan?.up?.[k]||0,sizeOf=S=>lv(S,'rong'),seatsOf=S=>3+sizeOf(S),FLOORS=['Tầng 1','Tầng 2','Sân thượng'],floorsOf=S=>Math.max(1,sizeOf(S)),/** Số bàn mỗi tầng: S.quan.ban. Không giới hạn theo cấp, chỉ giới hạn theo chỗ trống trên sàn. S.quan.kho: bàn đang cất. */
 tablesOf=S=>{const n=floorsOf(S);return(S.quan?.ban||[3,0,0]).map((b,f)=>f<n?b:0)},
 /** Số bàn mua thêm so với bàn có sẵn khi mở rộng; giá bàn kế tiếp tăng dần theo số này. */
 extraOf=S=>Math.max(0,(S.quan?.ban||[3]).reduce((a,b)=>a+b,0)+(S.quan?.kho||0)-3-2*sizeOf(S)),giaBan=S=>300+220*extraOf(S),
 potsOf=S=>2+(lv(S,'bep')>=2)+(sizeOf(S)>0)+(sizeOf(S)>1);
const STEP=[0,5,15,34,72];
/** Sao của món: bán được 1 điểm, nấu khéo thêm 1 điểm. */
export const dishStar=(S,k)=>{const v=S.quan?.dx?.[k]||0;let i=0;while(i<4&&v>=STEP[i+1])i++;return i+1},dishNext=(S,k)=>{const n=dishStar(S,k);return n>4?0:STEP[n]-(S.quan?.dx?.[k]||0)};
const GATE=[0,6,16,30,48];
export const points=S=>{const q=S.quan||{};return Object.values(q.up||{}).reduce((a,b)=>a+b,0)*2+Math.min(7,extraOf(S))*2+(q.known?.length||0)+Math.floor(Object.keys(q.dx||{}).reduce((a,k)=>a+dishStar(S,k)-1,0)/2)+Math.floor((q.hist?.g||0)/25)+Math.min(12,q.fame||0)};
export const quanStar=S=>{const p=points(S);let i=0;while(i<4&&p>=GATE[i+1])i++;return i+1},starNeed=S=>{const n=quanStar(S);return n>4?null:[points(S)-GATE[n-1],GATE[n]-GATE[n-1]]};
export const stars=n=>`<span class="q-st" aria-label="${n} trên 5 sao">${'★'.repeat(n)}<u>${'★'.repeat(5-n)}</u></span>`;

/* ---------- Sáng tạo món ---------- */
export const HID=Object.keys(DISH).filter(k=>DISH[k].hid),known=(S,k)=>!DISH[k]?.hid||S.quan?.known?.includes(k);
export const nameIng=k=>INGR[k]?.n||ALL[k]?.n||k,MIX=[...Object.keys(INGR),'carrot',...Object.keys(RAW).filter(k=>!['carrot','radish','potato','tomato','eggplant','watermelon'].includes(k)),'sunflower'] /* giống mới chưa có món nào dùng */;
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x)),need=k=>Object.keys(DISH[k].need);
/** Ghép các nguyên liệu L: {hit: món ra được} hoặc {near: số nguyên liệu đúng nhiều nhất}. */
export function mix(S,L){const hit=Object.keys(DISH).find(k=>same(need(k),L));if(hit)return{hit,fresh:!known(S,hit)};let near=0;for(const k of HID)if(!known(S,k)){const n=need(k),c=L.filter(x=>n.includes(x)).length;if(c>near)near=c}return{near}}
export const hint=k=>{const n=need(k);return`${n.length} nguyên liệu, trong đó có ${nameIng(n[n.length-1]).toLowerCase()}`};
export const OOPS=['Ra một cục màu tím biết phát sáng. Agnes xin mang về nghiên cứu.','Món này vừa ợ một cái. Đậy nắp lại đi!','Oguri ăn thử rồi im lặng rất lâu.','Khói bay ra hình trái tim, nhưng vị thì không.','Gold Ship bảo đây là kiệt tác. Thế là đủ hiểu.','Cứng tới mức dùng làm gạch xây chuồng được.','Cafe nhìn món này rồi lắc đầu rất khẽ.','Hình như nó vừa nhúc nhích.'];

/* ---------- Khách trò chuyện ---------- */
export const TALKS=['Sếp mình bảo tăng ca, mình bảo sếp tăng món.','Ăn xong mình chạy bộ. Ngày mai.','Mình giảm cân từ thứ Hai. Hôm nay thứ mấy ấy nhỉ?','Bụng mình vừa khen quán đấy.','Hồi trẻ bà ăn hết ba tô cơ.','Con mèo nhà mình mà biết chỗ này là mất phần.','Nghe nói đầu bếp ở đây có đuôi?','Mình định ăn một miếng thôi. Đấy là nửa tiếng trước.','Xe điện hôm nay chạy trễ, may mà có quán.','Đừng nói với vợ tôi là tôi ăn hai phần nhé.','Bài tập về nhà để mai, bánh thì không để mai được.','Mùi này làm mình nhớ nhà ghê.','Hôm qua mình mơ thấy món này. Trong mơ hết hàng.','Ghế này êm quá, cho mình thuê theo tháng được không?','Bạn mình bảo quán có ma. Ma nào mà bưng món nhanh thế.','Mình viết đánh giá năm sao rồi, bằng tương cà.','Đang ăn mà nghe nhạc này là muốn nhún chân.','Ông chủ ơi, cái nồi trên mái nhà có nấu được không?','Mình đếm rồi, trong tô có bảy phần yêu thương.','Tôi đi khắp phố, chỉ quán này nhớ tên tôi.','Cái bình hoa nháy mắt với mình thì phải.','Uống trà ở đây thấy đời chậm lại.','Mình kể bạn nghe một bí mật: mình ăn rồi mới tới.','Trời đẹp thế này mà ngồi một mình cũng vui.','Nhân viên dễ thương quá, quên cả gọi món.','Phần này nhiều hơn hôm qua, hay bụng mình nhỏ đi?','Tôi từng là vua đầu bếp. Của gia đình tôi.','Suỵt, để mình nghe tiếng nồi sôi.','Mai dẫn cả lớp tới, quán chuẩn bị tinh thần nhé!','Ăn chậm thôi, hết là tiếc lắm.','Mình thề bữa này không chụp ảnh. Thôi, một tấm.','Thư hôm nay giao trễ vì mùi thơm này đấy.','Có ai nhìn thấy cái mũ của tôi không? À, trên đầu.','Bà thích cái đèn lồng kia, đỏ như má bà hồi xưa.','Khách bàn bên ăn món gì mà cười suốt vậy?','Nếu được đặt tên món, mình sẽ đặt là Hạnh Phúc.','Trong túi mình còn đúng hai xu, may mà đã ăn no.','Hát một bài thì có được giảm giá không?','Mình tới vì món ăn, ở lại vì nhân viên.','Đi làm cả tuần chỉ chờ giây phút này.'];
export const ASKS=[['Chụp giúp mình một tấm với!','Tách! Đẹp lắm, cảm ơn nhé!'],['Cho mình xin thêm chút đá được không?','Mát lạnh, tuyệt vời!'],['Quán ơi, mình làm rơi muỗng rồi.','Cảm ơn, quán chu đáo ghê!'],['Hôm nay sinh nhật mình đấy...','Được chúc mừng, vui muốn khóc!'],['Gói giúp mình một phần mang về nhé?','Mẹ mình chắc thích lắm!'],['Bản đồ này xem sao vậy?','À, ra là cầm ngược!'],['Kể mình nghe chuyện quán đi!','Hay quá, mai mình tới nghe tiếp!'],['Ghế hơi cập kênh, kê giúp mình với.','Vững như núi rồi, cảm ơn!']];

/* ---------- Hình ---------- */
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
/** Mèo tam thể, chân ở (0,0). st: walk, sit, sleep, purr. */
export function cat(c,o,t,calm){const w=o.st==='walk',b=calm?0:w?Math.abs(Math.sin(t*9))*2:0,tl=calm?0:Math.sin(t*2.2)*7,d=o.dir<0?-1:1;c.save();c.translate(o.x,o.y);c.scale(d,1);ell(c,0,1,20,5,'#6b3a1e44');c.translate(0,-b);
 if(o.st==='sleep'){ell(c,0,-9,21,11,'#fff6ea');ell(c,-8,-13,10,6,'#f0a04a');ell(c,9,-12,7,5,'#5a4038');ell(c,14,-9,9,8,'#fff6ea');poly(c,'#f0a04a',[8,-14],[10,-21],[15,-16]);poly(c,'#5a4038',[15,-16],[20,-20],[21,-13]);line(c,'#5a4038',1.5,[11,-8],[14,-7]);line(c,'#5a4038',1.5,[17,-7],[20,-8]);line(c,'#fff6ea',5,[-18,-7],[-10,-2],[4,-1]);if(!calm){c.fillStyle='#fff';c.font='800 13px "Baloo 2",sans-serif';c.fillText('z',20+t*6%8,-22-t*6%8)}c.restore();return}
 line(c,'#f0a04a',5,[-14,-14],[-23,-20],[-24+tl*.4,-32]);if(w){const s=calm?0:Math.sin(t*9)*4;for(const x of[-10,-4,6,12])line(c,'#fff6ea',5,[x,-8],[x+(x%4?s:-s),-1]);ell(c,0,-14,16,9,'#fff6ea');ell(c,-6,-17,8,5,'#f0a04a');ell(c,5,-18,5,3.5,'#5a4038')}else{ell(c,-2,-12,12,13,'#fff6ea');ell(c,-8,-13,6,8,'#f0a04a');for(const x of[1,7])line(c,'#fff6ea',5,[x,-10],[x,-1])}
 const y=w?-24:-29;c.translate(9,y);ell(c,0,0,12.5,11,'#fff6ea');poly(c,'#f0a04a',[-11,-4],[-10,-17],[-1,-9]);poly(c,'#5a4038',[11,-4],[11,-17],[2,-9]);poly(c,'#ffb9c4',[-9,-7],[-8.500,-13],[-4,-9]);ell(c,-5,-6,6,4,'#f0a04a',-.3);
 if(o.st==='purr'){for(const s of[-1,1]){c.strokeStyle='#3b2219';c.lineWidth=1.8;c.beginPath();c.arc(s*4.500,1,2.6,3.5,5.9);c.stroke()}}else for(const s of[-1,1]){ell(c,s*4.500,.5,2,2.6,'#3b2219');ell(c,s*4.500-.6,-.5,.7,.8,'#fff')}ell(c,0,4,1.6,1.2,'#f07b93');for(const s of[-1,1]){line(c,'#c9b8a8',1,[s*6,4],[s*13,2.500]);line(c,'#c9b8a8',1,[s*6,5.500],[s*13,6])}c.restore()}
/** Bục sân khấu tròn; on: đang có bé diễn. */
export function stage(c,o,l,on,t,calm){c.save();c.translate(o.x,o.y);ell(c,0,5,o.r+5,17,'#6b3a1e55');ell(c,0,3,o.r+3,16,'#7a2f4a');ell(c,0,-3,o.r+3,16,'#b0476a');ell(c,0,-3,o.r-4,13,l>1?'#e2889f':'#d9738f');const n=14;for(let i=0;i<n;i++){const a=i/n*TAU,q=on&&!calm?(Math.sin(t*6+i)+1)/2:.4;c.globalAlpha=.55+q*.45;ell(c,Math.cos(a)*(o.r+1),1+Math.sin(a)*14,2.6,2.4,['#ffe08a','#fff'][i%2])}c.globalAlpha=1;
 if(l>2)for(let i=0;i<5;i++){const a=-1.571+i*1.257;ell(c,Math.cos(a)*13,-3+Math.sin(a)*4.500,3,1.8,'#ffd45e')}if(!on){line(c,'#5a4a5a',2.400,[0,-3],[0,-40]);ell(c,0,-44,4.500,5.500,'#4b4f5e');ell(c,-1,-45.500,1.6,2,'#c3c6cf');ell(c,0,-2,8,2.6,'#5a4a5a')}c.restore()}
/** Đèn rọi xuống sân khấu lúc đang diễn. */
export function spot(c,o,t,calm){for(const[a,f]of[[-60,'255,150,190'],[0,'255,240,170'],[60,'150,210,255']]){const s=calm?0:Math.sin(t*1.6+a)*9,g=c.createLinearGradient(0,0,0,o.y);g.addColorStop(0,`rgba(${f},.42)`);g.addColorStop(1,`rgba(${f},.08)`);poly(c,g,[o.x+a-6,14],[o.x+a+6,14],[o.x+34+s,o.y+4],[o.x-34+s,o.y+4])}}
/** Đồ trang trí theo cấp, vẽ trên tường. */
export function deco(c,l,{W,HZ,nar},t,calm){if(!l)return;const F=['#e8483f','#ffc93c','#2fa58f','#fff','#6a68d0','#ff9dbd'];
 {const n=nar?2:4,w=W/n;for(let j=0;j<n;j++){const y=q=>18+4*20*q*(1-q);c.strokeStyle='#8a5a3a';c.lineWidth=1.500;c.beginPath();for(let i=0;i<=10;i++)c.lineTo(j*w+w*i/10,y(i/10));c.stroke();const m=Math.round(w/25);for(let i=0;i<m;i++){const q=(i+.5)/m,x=j*w+w*q,s=calm?0:Math.sin(t*2+i+j)*1.500;poly(c,F[(i+j)%6],[x-7,y(q)],[x+7,y(q)],[x+s,y(q)+13])}}}
 if(l>1)for(const[x,f]of nar?[[.655,0]]:[[.625,0],[.02,1]]){const a=W*x+(nar?0:14),y=HZ-84;rr(c,a-17,y,34,40,3,'#c98a4c');rr(c,a-13,y+4,26,32,2,f?'#cfeaf2':'#ffe3ea');if(f){ell(c,a,y+26,11,6,'#6cbf5a');ell(c,a+5,y+12,4,4,'#ffd23c')}else{ell(c,a-4,y+17,5.500,5.500,'#f0487a');ell(c,a+4,y+17,5.500,5.500,'#f0487a');poly(c,'#f0487a',[a-9,y+19],[a+9,y+19],[a,y+30])}}
 if(l>2){const m=Math.round(W/24);for(let i=0;i<=m;i++){const q=calm?.8:(Math.sin(t*3+i*1.7)+1)/2;c.globalAlpha=.5+q*.5;ell(c,i*24,HZ-14+((i%2)*3)-2,3,3.400,['#ffe08a','#ffb4c8','#bfe8ff'][i%3])}c.globalAlpha=1}
 if(l>3){const x=W*(nar?.5:.72),s=calm?0:Math.sin(t*1.1)*2;line(c,'#b8862a',2.400,[x,14],[x+s,44]);c.save();c.translate(x+s,50);ell(c,0,0,30,6,'#d9a233');for(const a of[-26,-13,0,13,26]){rr(c,a-2.500,-13,5,12,1,'#fff8e6');ell(c,a,-16,2.800,4.400,'#ffb93c');poly(c,'#cfeaf2',[a-3,5],[a+3,5],[a,14])}c.restore();const g=c.createRadialGradient(x,44,4,x,44,150);g.addColorStop(0,'rgba(255,226,150,.34)');g.addColorStop(1,'rgba(255,210,120,0)');c.fillStyle=g;c.fillRect(x-150,0,300,200)}}
export function screenBack(c,o){c.save();c.translate(o.x,o.y-20);for(let i=0;i<4;i++){const x=-o.r-14+i*(o.r+14)/2;rr(c,x,-104+(i%2)*4,(o.r+14)/2-1.500,98,2,'#8a3a4a');rr(c,x+3,-100+(i%2)*4,(o.r+14)/2-7.500,90,1,'#ffe9d2');ell(c,x+(o.r+14)/4,-62,6,6,'#ff9dbd');line(c,'#8a5a3a',2,[x+(o.r+14)/4-6,-20],[x+(o.r+14)/4,-56])}c.restore()}
