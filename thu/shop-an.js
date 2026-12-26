// XE HÀNG RONG BÍ ẨN (shop ẩn): cứ 2 tới 3 ngày trong game ghé một góc ngoài trời, ở lại đúng một ngày rồi đi. Bán máy dò kho báu, mua lại đồ đào được.
// S.an: may máy dò đang có 0..3 | ngay, toi ngày và phút của chuyến sắp tới (hoặc của chuyến đang ở) | o 1 là xe đang ở đây | noi {m khu, x, y} | cu khu lần trước
//  lan số chuyến đã ghé | hang [{id, gia, k, da}] ba món lạ của chuyến này | da đã xét tặng máy dò cho người chơi cũ | qua còn nợ lời báo tặng
const PX=4000; // mép trái của thành phố, bằng PX trong pho/canh.js
import {DO,IDS,BAC,MAY,bac,gia,ten,boc,fixKho,mayCua,mayHinh,hinhMon,duCua,timMua,triGia,donMoi,banMon,nhanMon} from './kho-bau.js?v=1226154955';
import {RNAME} from './gacha/cases.js?v=1226154955';
import {CROPS} from './crops.js?v=1226154955';
const TAU=6.2832,NGAY=1440,SOM=40; // SOM: số phút trong game chờ chuyến đầu tiên
const so=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d,pick=(a,R=Math.random)=>a[R()*a.length|0];
/** Từ bậc này trở lên thì hỏi lại trước khi bán. */
export const QUY=2,quy=k=>BAC.indexOf(bac(k))>=QUY;

/* ---------- Lịch, không đụng DOM ---------- */
export const luc=S=>S.day*NGAY+S.t;
const hen=(a,n)=>{n=Math.round(n);a.ngay=Math.floor(n/NGAY);a.toi=n-a.ngay*NGAY};
/** Bản lưu cũ, thiếu trường, số hỏng đều chịu được. Ai từng tìm kho báu thì được tặng máy dò cấp 1. */
export function fixAn(S){const d=fixKho(S);if(!S.an||typeof S.an!=='object'||Array.isArray(S.an))S.an={};const a=S.an;a.may=Math.floor(so(a.may,0,3,0));a.lan=Math.floor(so(a.lan,0,1e6,0));
 if(!Number.isFinite(a.ngay)||!Number.isFinite(a.toi)){a.ngay=a.toi=null;a.o=0}a.o=a.o?1:0;
 const n=a.noi;if(!n||typeof n.m!=='string'||!Number.isFinite(n.x)||!Number.isFinite(n.y))a.noi=null;
 a.hang=Array.isArray(a.hang)?a.hang.filter(h=>h&&HANG[h.id]&&h.gia>=0&&(h.id!=='hat'||CROPS[h.k])):[];
 if(!a.da){a.da=1;if(!a.may&&(d.n>0||Object.keys(d.co).length)){a.may=1;a.qua=1}}return a}
/** Một nhịp của lịch. tim(): trả {m,x,y} chỗ đứng hoặc null; giu: đang mở bảng của xe thì khoan đi. Trả về 'toi', 'di' hoặc ''. */
export function lich(S,{R=Math.random,tim,giu=false,gia0}={}){const a=S.an,n=luc(S);if(!Number.isFinite(n))return'';if(a.ngay==null){hen(a,n+SOM);return''}
 let h=a.ngay*NGAY+a.toi;
 if(a.o){if(h>n){hen(a,n);h=n}if(n>=h+NGAY&&!giu){a.o=0;a.cu=a.noi?.m;a.noi=null;a.hang=[];const k=h+NGAY*2+R()*NGAY;hen(a,k>n?k:n+NGAY*(1+R()));return'di'}if(!a.noi)a.noi=tim()||null;return''}
 if(h-n>NGAY*3+1){hen(a,n+NGAY*(1+R()));return''}
 if(n<h)return'';const v=tim();if(!v)return'';a.o=1;a.noi=v;a.lan++;hen(a,n);a.hang=chonHang(S,R,gia0);donMoi(S,R);return'toi'}

/* ---------- Món lạ mỗi chuyến ---------- */
/** Không bán xẻng: xẻng ra xu nên sẽ thành đường đổi xu lấy xu. gia(S): giá; ko(S): lý do chưa mua được; dung(G,S,h,R): dùng ngay, trả lời báo. */
const HANG={
 tui:{n:'Túi vải buộc chặt',d:'Có một món kho báu bên trong. Món gì thì người bán không nói.',gia:()=>60,dung(G,S,h,R){const k=boc({gio:S.t/60,co:S.bien2.co,tile:MAY[2].tile,uot:R()<.3},R),moi=nhanMon(S,k);h.k=k;h.moi=moi?1:0;return`Trong túi là ${ten(k).toLowerCase()}${moi?`, món mới! Thưởng ${gia(k)} xu`:''}`}},
 hat:{n:'Gói hạt không nhãn',d:'6 hạt giống bạn trồng được. Mở ra mới biết.',gia:0,dung(G,S,h){S.seeds??={};S.seeds[h.k]=(S.seeds[h.k]||0)+6;return`Được 6 hạt ${CROPS[h.k].n.toLowerCase()}`}},
 phan:{n:'Phân ủ đêm trăng',d:'3 bao phân xịn, rẻ hơn ngoài chợ.',gia:()=>45,dung(G,S){S.phan??={a:0,b:0};S.phan.b=(S.phan.b||0)+3;return'Được 3 bao phân xịn'}},
 keo:{n:'Kẹo chuông leng keng',d:'Mọi bé vui lên hẳn.',gia:()=>50,ko:S=>S.pets?.length?'':'Chưa có bé nào',dung(G){for(const p of G.pets){G.gain(p,2,35);G.cheer(p,6)}return'Bé nào cũng được một viên, vui quá!'}}};
/** Ba món khác nhau. mo(k): giống k đã mở theo cấp nông dân chưa. */
function chonHang(S,R,mo=k=>CROPS[k].lv<=1){const L=Object.keys(HANG),r=[];while(r.length<3)r.push(...L.splice(R()*L.length|0,1));return r.map(id=>{if(id!=='hat')return{id,gia:HANG[id].gia(S)};const C=Object.keys(CROPS).filter(mo);if(!C.length)C.push('carrot');return{id,k:pick(C,R),gia:Math.max(6,Math.round(C.reduce((a,k)=>a+CROPS[k].seed,0)/C.length*4))}})}

/* ---------- Chỗ đứng ---------- */
/** Những chỗ có đồ phải bấm: xe không được đứng che. [x0,y0,x1,y1] */
const TRANH=[[1280,520,1660,830],[1140,860,1450,1000],[1600,900,1790,1060],[2220,740,2580,1010],[1930,1200,2320,1470],[2380,1220,2850,1470],[1520,1370,1710,1500],[540,340,740,450],[1370,1590,1590,1900],[640,1640,800,1810],[2560,1580,2850,1810],[2620,480,2780,600],[1220,1380,1500,1520],[630,1480,720,1590],[1335,930,1480,1070],[1710,930,1830,1070]];
/** Một góc ngẫu nhiên đi tới được: trong khu đã mở, lệch khỏi giữa khu, đủ rộng cho xe, không bị cây đứng che. */
const CHOXE=[[PX+1330,1345],[PX+2030,1290],[PX+1380,1800],[PX+1000,1160]];
export function timGoc(TG,maps,{R=Math.random,bo,tranh=[]}={}){const K=TG.NOI.filter(n=>maps.includes(n.id)),T=[...TRANH,...tranh],trong=(n,d)=>{for(let i=0;i<140;i++){const a=R()*TAU,q=.55+R()*.42,x=Math.round(n.x+Math.cos(a)*q*n.rx),y=Math.round(n.y+Math.sin(a)*q*n.ry);if(TG.khuTai(x,y)!==n.id||Math.hypot(x-n.d[0],y-n.d[1])<110||((x-1480)/360)**2+((y-1690)/186)**2<1/* đường đua */)continue;
   if(T.some(o=>x+78>o[0]&&x-78<o[2]&&y+16>o[1]&&y-140<o[3]))continue;let ok=true;for(let u=-70;u<=70&&ok;u+=20)for(const v of d?[-14,4,24,44,64]:[-6,14,30])if(TG.tuong(x+u,y+v)){ok=false;break}if(ok)return{m:n.id,x,y}}return null};
 {/* thành phố có chỗ đỗ riêng */const c=K.find(n=>n.id==='city');if(c&&K.length>1){K.splice(K.indexOf(c),1);const o=CHOXE.filter(([x,y])=>!TG.tuong(x,y));if(bo!=='city'&&o.length&&R()<1/(K.length+1)){const[x,y]=o[R()*o.length|0];return{m:'city',x,y}}}}
 for(const d of[true,false]){const L=K.filter(n=>n.id!==bo||K.length<2);while(L.length){const v=trong(L.splice(R()*L.length|0,1)[0],d);if(v)return v}}
 const n=K.find(n=>n.id==='farm')||K[0],p=n&&TG.trongGan(n.x+n.rx*.6,n.y+n.ry*.6);return p?{m:n.id,x:p[0],y:p[1]}:null}

/* ---------- Hình xe và người bán, gốc toạ độ ở giữa chân xe ---------- */
const V='#3a2140';
export function veXe(c,x,y,{t=0,calm=false}={}){const nhun=calm?0:Math.sin(t*2.2)*1.3,lac=calm?0:Math.sin(t*2.7)*.22;c.save();c.translate(x,y);c.lineJoin=c.lineCap='round';
 const ell=(x,y,a,b,f,s,w=2.5)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}},hop=(x,y,w,h,r,f,s=V)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=2.5;c.stroke()}},net=(P,m,w=2.5)=>{c.beginPath();P.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.strokeStyle=m;c.lineWidth=w;c.stroke()},hinh=(d,f,s=V,w=2.5)=>{const p=new Path2D(d);c.fillStyle=f;c.fill(p);if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}};
 const sao=(x,y,r,f)=>{c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,k=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k)}c.closePath();c.fillStyle=f;c.fill()};
 ell(6,2,76,13,'#1f3a2a44');
 /* cột, mái */
 for(const a of[-42,56])hop(a-3,-104,6,70,2,'#8a5a34');
 /* thùng xe */
 hop(-50,-50,114,36,7,'#a8653a');for(const a of[-22,8,38])net([[a,-47],[a,-17]],'#7d4526',2);hop(-55,-57,124,11,5,'#d99556');hop(-9,-40,34,19,5,'#5b3a86');sao(8,-30,7.500,'#ffd76a');
 /* bánh xe */
 for(const a of[-26,42]){ell(a,-12,14.500,14.500,'#7d4526',V);ell(a,-12,9.500,9.500,'#e2b27a',V,2);for(let i=0;i<3;i++){const q=i*TAU/6+.3;net([[a-Math.cos(q)*9,-12-Math.sin(q)*9],[a+Math.cos(q)*9,-12+Math.sin(q)*9]],V,2)}ell(a,-12,3.500,3.500,'#ffd76a',V,2)}
 /* hàng bày trên quầy */
 hinh('M36-58q-2-17 12-18 12 1 11 18z','#ffc7b8');net([[47,-75],[43,-60]],'#d9786a',2);net([[48,-75],[53,-60]],'#d9786a',2);
 hop(11,-73,20,15,3,'#c98a2e');hinh('M10-72q0-11 11-11t11 11z','#e2a93a');ell(21,-68,2.500,3,'#5a3410');
 ell(1,-65,7,7.500,'#a9e4ef',V,2.2);ell(-1.500,-67.500,2,2.500,'#fff');hop(-5,-60,12,4,2,'#8a5a34',V);
 /* mái vải sọc */
 hinh('M-60-100Q-54-126-32-130H46Q68-126 74-100z','#6a3f9c');for(const[a,b,d,e]of[[-37,-14,-20,-4],[9,30,8,20],[53,74,34,46]]){c.beginPath();c.moveTo(a,-100);c.quadraticCurveTo((a+d)/2-1,-120,d,-129);c.lineTo(e,-129);c.quadraticCurveTo((b+e)/2+2,-120,b,-100);c.closePath();c.fillStyle='#f6e4c3';c.fill()}
 net([[-60,-100],[-54,-114],[-46,-124],[-32,-130],[46,-130],[60,-124],[68,-114],[74,-100]],V);for(let i=0;i<6;i++){const a=-60+i*22.330;c.beginPath();c.moveTo(a,-101);c.quadraticCurveTo(a+1,-87,a+11.200,-87);c.quadraticCurveTo(a+21.300,-87,a+22.330,-101);c.closePath();c.fillStyle=i%2?'#f6e4c3':'#7d50b4';c.fill();c.strokeStyle=V;c.lineWidth=2.5;c.stroke()}
 /* chuông leng keng và cờ */
 for(const[i,a]of[[0,-15.300],[1,29.300],[2,74]]){c.save();c.translate(a,-99);c.scale(.8,.8);c.rotate(calm?0:Math.sin(t*3.1+i*1.300)*.32);net([[0,0],[0,5]],V,2);hinh('M-6 15q1-10 6-10t6 10z','#ffc93c',V,2.2);ell(0,16.500,2.200,2.200,'#a86a08');c.restore()}
 net([[7,-130],[7,-146]],V,3);hinh(calm?'M8-146l19 5-19 6z':`M8-146q9 ${(Math.sin(t*3)*3).toFixed(1)} 19 5-10 ${(Math.sin(t*3+1)*2).toFixed(1)}-19 6z`,'#ff7da4',V,2.2);
 /* đèn lồng bên phải */
 net([[72,-99],[80,-94]],V,2.5);c.save();c.translate(80,-93);c.rotate(lac*.6);{const g=c.createRadialGradient(0,13,2,0,13,30);g.addColorStop(0,'#ffd97acc');g.addColorStop(1,'#ffd97a00');c.fillStyle=g;c.fillRect(-32,-19,64,64)}hop(-8,3,16,20,6,'#ffe08a');net([[-8,9],[8,9]],'#e0962e',1.6);net([[-8,17],[8,17]],'#e0962e',1.6);hop(-5,0,10,4,2,'#8a5a34',V);hop(-5,22,10,4,2,'#8a5a34',V);c.restore();
 /* người bán đội mũ trùm, đứng trước xe bên trái */
 c.translate(-52,nhun*.4);ell(0,3-nhun*.4,25,6.500,'#1f3a2a44');
 hinh('M-24 1Q-25-26-12-40H12Q25-26 24 1Q12 6 0 3-12 6-24 1z','#4b2f7c');hinh('M-6 2Q-7-20-3-36H3Q7-20 6 2z','#5d3d96','');for(const[a,b,r]of[[-15,-8,3],[15,-12,3],[-11,-22,2.200]])sao(a,b,r,'#ffd76a');
 c.save();c.translate(0,nhun);
 hinh('M-29-45Q-31-74-9-85-3-95 11-93 5-88 9-84 31-73 29-45 26-31 0-30-26-31-29-45z','#5d3d96');hinh('M-21-46Q-21-69 0-70 21-69 21-46 19-35 0-35-19-35-21-46z','#26142f',V,2);
 const cham=!calm&&t%4.300<.14;for(const a of[-8.500,8.500]){if(cham)net([[a-4,-51],[a+4,-51]],'#ffe27a',2.500);else{ell(a,-51,5,6.300,'#ffd84f');ell(a,-50.500,2.300,3.800,'#5a2f10');ell(a-1.500,-53,1.500,1.700,'#fff')}}ell(-14.500,-43.500,3.500,2.200,'#ff8fb0aa');ell(14.500,-43.500,3.500,2.200,'#ff8fb0aa');
 c.beginPath();c.arc(0,-44.500,3.300,.25,2.900);c.strokeStyle='#ffe27a';c.lineWidth=2;c.stroke();sao(0,-77,4.500,'#ffd76a');c.restore();
 hinh('M-17-36Q0-26 17-36L18-29Q0-19-18-29z','#22b3a4');hinh('M7-28l8 14-9 2-5-14z','#1b9488');
 /* tay vẫy */
 c.save();c.translate(-19,-25);c.rotate(calm?-.5:-.5+Math.sin(t*4)*.18);hinh('M4 5Q-7 5-13-5l7-6Q-1-3 7-4z','#5d3d96');ell(-11,-9.500,5,5,'#ffe3cf',V,2.2);c.restore();ell(21,-18,5,5,'#ffe3cf',V,2.2);c.restore()}

/* ---------- Module ---------- */
/** X.tranh(): các ô [x0,y0,x1,y1] mà module khác đang dùng, xe sẽ không đứng che. */
export function createShopAn(G,X={}){
 const S=()=>G.S,A=()=>S().an,o=()=>!!(A()?.o&&A().noi),coin=()=>G.svg('coin');let T=0,cho=0,hoi=null,mo=null,bao=20,anh='',keuT=0,ac=null;
 const mua=(d,g,off,cls='buy')=>`<button class="${cls}" ${d} ${S().coins<g?'disabled':''}>${coin()}${g}</button>`;
 function chuong(am=.06){if(S().mute)return;try{ac??=new(window.AudioContext||webkitAudioContext);if(ac.state==='suspended')ac.resume();[[1760,0],[2217,.16],[1760,.42],[2637,.58]].forEach(([f,a])=>{const w=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+a;w.type='sine';w.frequency.value=f;g.gain.setValueAtTime(am,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);w.connect(g).connect(ac.destination);w.start(t);w.stop(t+.55)})}catch{}}
 const dangMo=()=>!!document.querySelector('.sa-dau'),tim=()=>timGoc(G.TG,S().maps,{bo:A().cu,tranh:X.tranh?.()||[]});
 const xong=(m,k='coin')=>{hoi=null;G.SFX[k]?.();G.save(true);G.ui();G.tip(m);G.redraw();return true};
 function tick(dt){const s=S();if(!s)return;T+=dt;if((cho-=dt)>0)return;cho=.5;if(!s.an)fixAn(s);const a=s.an;if(s.hd>=0||!G.TG?.san)return;
  if(a.qua&&!document.querySelector('dialog[open],.case-overlay')){a.qua=0;G.tip('Bạn từng đi tìm kho báu nên được tặng máy dò gỉ sét. Cứ ra Bãi biển dò tiếp nhé');G.save()}
  if(a.noi&&(!s.maps.includes(a.noi.m)||(a.noi.m==='city')!==a.noi.x>=PX||G.TG.tuong(a.noi.x,a.noi.y)))a.noi=null;
  const k=lich(s,{tim,giu:dangMo(),gia0:k=>G.nong?.mo?G.nong.mo(k):CROPS[k].lv<=1});
  if(k==='toi'){mo=hoi=null;bao=25;chuong();G.tip('Leng keng... Nghe như tiếng chuông xe ở đâu đó');G.save()}
  else if(k==='di'){mo=hoi=null;G.tip('Tiếng chuông xe xa dần. Vài hôm nữa lại nghe thấy thôi');G.save()}
  /* đang ở cùng khu: thỉnh thoảng leng keng, một bé nghe thấy thì nói */
  if(o()&&s.map===a.noi.m&&!G.house.on&&!document.querySelector('dialog[open]')&&(bao-=.5)<0){bao=50+Math.random()*30;chuong(.03);const p=G.pets.find(p=>p.s.m===a.noi.m&&p.st==='idle'&&!p.wish&&!(p.lineT>0)&&!G.hid(p.id));if(p)G.talk(p,pick(['Nghe leng keng gần đây nè!','Ai đội mũ trùm đi ngang qua đó?','Có mùi đồ cổ quanh đây!']))}}
 const hop=()=>{const{x,y}=A().noi;return[x-84,y-150,x+94,y+12]};
 function draws(c,t){if(!o())return[];const{x,y}=A().noi;return[[y,()=>veXe(c,x,y,{t,calm:G.calm}),...hop()]]}
 const tren=(x,y)=>{if(!o())return false;const b=hop();return!(x<b[0]+12||x>b[2]-6||y<b[1]+14||y>b[3])};
 function trung(x,y){if(!tren(x,y))return false;hoi=mo=null;chuong(.04);G.open('shopan');return true}
 /** Ánh đèn lồng ban đêm: [x, y, bán kính]. */
 const den=()=>o()?[[A().noi.x+70,A().noi.y-76,120]]:[];
 const chan=()=>{if(anh)return anh;const k=document.createElement('canvas');k.width=540;k.height=480;const c=k.getContext('2d');c.scale(3,3);veXe(c,84,152,{calm:true});return anh=k.toDataURL()};
 const loi=()=>{const a=A(),n=IDS.reduce((s,k)=>s+duCua(S(),k),0);return!a.may?'Suỵt... Muốn tìm đồ dưới cát thì phải có cái này. Tôi để giá mềm cho.':n?'Hê hê, trong túi bạn có gì lấp lánh kìa. Cho tôi xem với!':a.may<3?'Máy của bạn vẫn kêu tốt chứ? Tôi có cái nghe xa hơn đấy.':'Bạn cầm cái máy tốt nhất rồi đó. Đào được gì nhớ mang cho tôi nhé.'};
 function banHtml(){const s=S(),L=IDS.filter(k=>duCua(s,k)>0).sort((a,b)=>gia(b)-gia(a)),tim=timMua(s),tong=a=>a.reduce((t,k)=>t+triGia(s,k,duCua(s,k)),0),Q=L.filter(quy),th=L.filter(k=>!quy(k));
  let h='<h3>Bán đồ đào được</h3>'+(tim.length?`<div class="sa-tim"><p><strong>Chuyến này tôi đang tìm,</strong> trả gấp rưỡi:</p>${tim.map(o=>`<span>${hinhMon(o.k)}<b>${ten(o.k)}<small>nhận ${o.con} cái</small></b></span>`).join('')}</div>`:'');
  if(!L.length)return h+'<p>Bạn chưa có đồ trùng. Bản đầu của mỗi món luôn được giữ trong sổ, từ cái thứ hai là bán được.</p>';
  h+=hoi?.het?`<div class="sa-hoi"><p><strong>Có ${Q.reduce((t,k)=>t+duCua(s,k),0)} món hiếm trong túi:</strong> ${Q.map(k=>ten(k).toLowerCase()).join(', ')}. Bán luôn chứ?</p><div class="acts"><button class="buy" data-sahet="ca">Bán hết ${coin()}${tong(L)}</button>${th.length?`<button class="buy alt" data-sahet="thuong">Chừa đồ hiếm ${coin()}${tong(th)}</button>`:''}<button class="buy alt" data-sathoi>Thôi</button></div></div>`:`<div class="acts"><button class="buy big" data-sahet="">Bán hết đồ trùng ${coin()}${tong(L)}</button></div>`;
  return h+L.map(k=>{const n=duCua(s,k);if(hoi?.k===k)return`<div class="sa-hoi">${hinhMon(k)}<p><strong>${ten(k)} là đồ ${RNAME[bac(k)]}.</strong> Bán ${hoi.n} cái lấy ${triGia(s,k,hoi.n)} xu nhé? Bản trong sổ vẫn còn.</p><div class="acts"><button class="buy" data-saban="${k}" data-san="${hoi.n}" data-sachac="1">Bán ${coin()}${triGia(s,k,hoi.n)}</button><button class="buy alt" data-sathoi>Giữ lại</button></div></div>`;
   return`<div class="row kb-r rarity-${bac(k)}"><div class="pic">${hinhMon(k)}</div><p><strong>${ten(k)}</strong><br><span class="rarity-dot"></span> ${RNAME[bac(k)]}, dư ${n} cái, mỗi cái ${gia(k)} xu${tim.some(o=>o.k===k)?' <b class="sa-can">Đang tìm</b>':''}</p><div class="two">${n>1?`<button class="buy alt" data-saban="${k}" data-san="1">Bán 1</button>`:''}<button class="buy" data-saban="${k}" data-san="${n}">${n>1?'Bán hết':'Bán'} ${coin()}${triGia(s,k,n)}</button></div></div>`}).join('')}
 function mayHtml(){const a=A();return'<h3>Máy dò kho báu</h3>'+[1,2,3].map(l=>{const m=MAY[l],co=a.may>=l;return`<div class="row${co&&a.may>l?' off':''}"><div class="pic">${mayHinh(l)}</div><p><strong>${m.n}</strong><br>${m.d}<span class="sa-ts"><i>Dò xa ${l===1?'vừa':`+${Math.round((m.xa-1)*100)}%`}</i><i>Sử thi trở lên ${Math.round(BAC.slice(2).reduce((a,b)=>a+m.tile[b],0)/10)}%</i><i>${m.hoi} giây một xẻng</i></span></p>${co?`<button class="buy" disabled>${a.may===l?'Đang dùng':'Đã có'}</button>`:mua(`data-samay="${l}"`,m.gia)}</div>`}).join('')}
 function hangHtml(){const s=S(),L=A().hang;if(!L.length)return'';return'<h3>Đồ lạ chuyến này</h3>'+L.map((h,i)=>{const m=HANG[h.id],ko=m.ko?.(s)||'';return`<div class="row${h.da?' off':''}"><div class="pic">${h.da&&h.id==='tui'&&DO[h.k]?hinhMon(h.k):HINH[h.id]}</div><p><strong>${m.n}</strong><br>${h.da&&h.id==='tui'&&DO[h.k]?`Bên trong là ${ten(h.k).toLowerCase()}, ${RNAME[bac(h.k)]}.${h.moi?' Món mới!':''}`:h.da&&h.id==='hat'?`Là hạt ${CROPS[h.k].n.toLowerCase()}.`:m.d}</p>${h.da||ko?`<button class="buy" disabled>${h.da?'Đã mua':ko}</button>`:mua(`data-sahang="${i}"`,h.gia)}</div>`}).join('')}
 function view(v){if(v!=='shopan')return null;const s=S(),t=`Xe hàng rong, bạn có ${G.admin?'∞':s.coins} xu`;if(!o())return{t:'Xe hàng rong',h:'<p>Xe đã đi mất rồi. Vài ngày nữa nghe tiếng chuông thì đi tìm nhé.</p>'};
  const con=Math.max(0,A().ngay*NGAY+A().toi+NGAY-luc(s)),h=Math.ceil(con/60),B=[banHtml(),mayHtml(),hangHtml()];if(!A().may)B.unshift(...B.splice(1,1));
  return{t,h:`<div class="sa-dau"><img src="${chan()}" alt="Người bán đội mũ trùm đứng cạnh xe hàng"><p>${loi()}<small>${con<=60?'Xe sắp đi rồi':`Xe ở lại khoảng ${h} giờ nữa trong game`}</small></p></div>`+B.join('')}}
 function click(q){const s=S();if(!Object.keys(q).some(k=>k.startsWith('sa')))return false;if(!o()){G.redraw();return true}const a=A();
  if('sathoi'in q){hoi=null;G.redraw();return true}
  if(q.samay){const l=+q.samay,m=MAY[l];if(!m||a.may>=l||s.coins<m.gia)return true;s.coins-=m.gia;a.may=l;return xong(`Đã có ${m.n.toLowerCase()}. Ra Bãi biển dò thử nhé`,'up')}
  if(q.sahang){const h=a.hang[+q.sahang],m=h&&HANG[h.id];if(!h||h.da||m.ko?.(s)||s.coins<h.gia)return true;s.coins-=h.gia;h.da=1;return xong(m.dung(G,s,h,Math.random),'up')}
  if(q.saban){const k=q.saban,n=+q.san||1;if(!DO[k])return true;if(quy(k)&&!q.sachac){hoi={k,n:Math.min(n,duCua(s,k))};G.redraw();return true}const x=banMon(s,k,n);return x?xong(`Bán được ${x} xu`):true}
  if('sahet'in q){const L=IDS.filter(k=>duCua(s,k)>0);if(!q.sahet&&L.some(quy)){hoi={het:1};G.redraw();return true}let x=0;for(const k of L)if(q.sahet!=='thuong'||!quy(k))x+=banMon(s,k,duCua(s,k));return x?xong(`Bán được ${x} xu`):true}
  return true}
 return{tick,draws,trung,tren,den,view,click,get o(){return o()},reset(){hoi=mo=null;cho=0;bao=20},/* để thử: cho xe tới ngay */thu(m){const a=A();a.o=0;a.noi=null;hen(a,luc(S()));const r=lich(S(),{tim:()=>timGoc(G.TG,m?[m]:S().maps,{tranh:X.tranh?.()||[]}),gia0:k=>G.nong?.mo?.(k)});return[r,a.noi]}}}

const h=(d,f,x='')=>`<path d="${d}" fill="${f}" stroke="#3a2140" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round" ${x}/>`,H=s=>`<svg class="kb-h" viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
const HINH={
 tui:H(h('M22 20Q4 34 9 50q3 8 23 8t23-8q5-16-13-30z','#8d5fc4')+h('M20 8q6 4 12 0 6 4 12 0l-4 13H24z','#a77bdb')+h('M20 20h24v5H20z','#ffc93c')+'<text x="32" y="50" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="24" fill="#ffe48a">?</text>'),
 hat:H(h('M14 12h36l3 44q-21 5-42 0z','#f0d9ac')+h('M14 12q18 6 36 0l-3-7q-15 4-30 0z','#d9a25e')+[[24,34],[34,30],[40,40],[29,45]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="5.500" fill="#8a5a34" transform="rotate(25 ${x} ${y})"/>`).join('')),
 phan:H(h('M13 20h38l4 34q-23 6-46 0z','#cfd6ff')+h('M13 20q19 7 38 0l-4-9q-15 5-30 0z','#6a74c9')+'<path d="M38 30a11 11 0 1 0 4 15 9 9 0 0 1-4-15z" fill="#ffd76a"/>'),
 keo:H(h('M14 24L4 16l1 17zM50 40l10 8-1-17z','#ffc1d5')+'<circle cx="32" cy="32" r="18" fill="#ff7da4" stroke="#3a2140" stroke-width="2.600"/><path d="M20 24q12-12 22-6M19 37q14 3 26-10M27 47q12-1 20-12" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>')};
