// BỐN CHỖ KIẾM XU: sạp nông sản ngoài phố, suối nước nóng, trường đua biểu diễn, đào kho báu ở biển.
// Mỗi chỗ có hộp tiền riêng, bấm vào chỗ đó là lấy xu. Bé được giao việc nào thì viec.js gọi lam(p) của việc đó mỗi khi bé rảnh.
// Lưu ở S.kx {hop{chỗ: xu đang chờ}, d ngày, nay{chỗ: xu hôm nay}, qua{hôm qua}, be{bé: xu hôm nay}, sap{món: [bán 0/1, số chừa lại]}}
// Đang làm dở thì ghi ở p.kx {v chỗ, b bước, i chỗ đứng, h giây còn lại, ng giây đứng không}; không lưu.
const PX=4000; // mép trái của thành phố, bằng PX trong pho/canh.js
import {GUESTS,guest} from './quan-map.js?v=1226154955';
import {farmOf,TRAITS,nofood} from './noi-tai.js?v=1226154955';
import {FEEL,feelOf} from './cam-xuc.js?v=1226154955';
import {ALL} from './crops.js?v=1226154955';
import {DISH} from './cook.js?v=1226154955';
import {cauLam} from './life.js?v=1226154955';

/* ---------- Số liệu ---------- */
export const NOI=['sap','suoi','dua','bien'];
/** m khu | tran: hộp chứa tối đa cho mỗi chỗ làm (2 chỗ thì gấp đôi) | nhip: giây giữa hai khách khi có một bé | xu(lv): một bé làm ra bao nhiêu xu mỗi phút ở cấp thân lv. Theo nguon/_gameplay/kinh-te-v22.md. */
export const LUAT={sap:{n:'Sạp nông sản',m:'city',tran:500,cho:2,ta:'Bán nông sản dư trong kho ở sạp ngoài phố.'},suoi:{n:'Suối nước nóng',m:'onsen',tran:150,nhip:21,xu:l=>5+1.5*l,cho:2,ta:'Bán vé, đưa khăn cho khách tới tắm.'},dua:{n:'Trường đua',m:'track',tran:150,nhip:15,xu:l=>6+1.7*l,cho:2,ta:'Chạy biểu diễn cho khán giả xem.'},bien:{n:'Đào kho báu',m:'beach',tran:50,le:[1,3],cho:2,ta:'Đào đồ dưới cát, bán ở tiệm bí ẩn.'}};
const PAYMAX=1.6,HAO={suoi:1.08,dua:1.14}; // HAO: bù phần khách bỏ về, đo bằng nguon/_v22/kiem-xu/thu.mjs
/** Sạp: mỗi bé bao nhiêu giây bán một cái, và phần boa cộng vào mỗi cái. */
export const giayBan=l=>12.4-.44*l,boa=k=>1+Math.min(3,Math.ceil(ALL[k].sell*.2));
const TU=6*60,TOI=22*60,CHUA=10,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),so=(v,d=0)=>Number.isFinite(+v)?Math.max(0,Math.floor(+v)):d;
/** Món nào nấu ăn được thì mặc định chừa lại 10, món chỉ để bán thì không chừa. */
const NAU=new Set(Object.values(DISH).flatMap(d=>Object.keys(d.need)));
export const macDinh=k=>[1,k==='carrot'||NAU.has(k)?CHUA:0];
/** Giá sạp trong ngày: quanh giá bán thường, mỗi món mỗi ngày một khác, từ 0,9 tới 1,1 lần, chưa kể boa. */
export function giaSap(k,day){let h=day*7919+17;for(const c of k)h=(h*31+c.charCodeAt(0))%1000003;return Math.max(1,Math.round(ALL[k].sell*(.9+(h%21)/100)))}
export function fixKiemXu(S){const d=S.kx=S.kx&&typeof S.kx==='object'?S.kx:{},O=k=>d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])?d[k]:{};
 for(const t of['hop','nay','qua']){const o=O(t);d[t]={};for(const v of NOI)d[t][v]=t==='hop'?Math.min(so(o[v]),LUAT[v].tran*4):so(o[v])}
 d.d=so(d.d);{const o=O('be');d.be={};for(const i in o)if(so(o[i]))d.be[i]=so(o[i])}
 {const o=O('sap');d.sap={};for(const k in ALL)if(Array.isArray(o[k]))d.sap[k]=[o[k][0]?1:0,Math.min(999,so(o[k][1]))]}return d}

/* ---------- Chỗ đứng trên bản đồ ---------- */
export const O={sap:{x:PX+1230,y:1510},suoi:{x:2690,y:580},dua:{x:1325,y:1502},ve:{x:1438,y:1508},bien:{x:672,y:1562}};
/** Thêm vào CHAN của the-gioi.js để không ai đi xuyên qua. */
export const CHAN_KX=[[2690,576,36,8],[1325,1494,92,14],[1438,1506,8,6],[672,1558,20,8]];
const DUNG={sap:[[-28,-24],[28,-24],[0,-26],[-52,-24]],suoi:[[8,-20],[116,-94],[170,20],[118,64]]}; // chỗ bé đứng, tính từ O
const HANG=[[-90,16],[-34,32],[24,32],[80,32]],CONG=[[PX+610,1480],[PX+1600,1765],[PX+1110,1200]]; // chỗ khách xếp hàng ở sạp, chỗ khách tới lui
const HO=[[2744,322],[2688,332],[2802,330],[2640,356],[2846,354]]; // chỗ ngâm
const GHE=[];for(let h=0;h<2;h++)for(let i=0;i<5;i++)GHE.push([(i-2)*35+(h?0:4),h?-14:-44]);
const LAN={x:1480,y:1690,rx:277,ry:126},DICH=-1.9; // đường chạy; góc dừng lại trước khán đài
const trongHo=(x,y)=>((x-2740)/150)**2+((y-360)/74)**2<1;

/* ---------- Nét vẽ ---------- */
const TAU=6.2832,ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const chu=(g,s,x,y,z,f='#fff')=>{g.fillStyle=f;g.font=`800 ${z}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
const khan=(g,x,y,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);rr(g,-13,-7,26,14,4,'#d5e3ea');rr(g,-13,-8,26,12,4,'#fff');rr(g,-13,-4,26,3,1,'#ff9dbd');g.restore()};
/** Sạp: phần sau (cột, mái) vẽ trước bé, phần quầy vẽ sau bé. L: 5 món đang bày. */
function sapSau(g){ell(g,4,2,84,12,'#6b4a3a44');for(const x of[-68,62])rr(g,x,-168,6,168,2,'#8a5a2f');rr(g,-66,-60,132,30,4,'#6d3f1b')}
function sapMai(g){const y=-184;rr(g,-82,y,164,10,5,'#7a4a22');for(let i=0;i<8;i++){const x=-80+i*20,f=i%2?'#fff6e4':'#4faa55';poly(g,f,[x+3-(i-4)*.6,y+6],[x+23-(i-3)*.6,y+6],[x+20,y+30],[x,y+30]);g.fillStyle=f;g.beginPath();g.arc(x+10,y+30,10,0,Math.PI);g.fill()}g.fillStyle='#00000012';g.fillRect(-80,y+24,160,6);
 rr(g,-56,y-20,112,27,9,'#7a4a22');rr(g,-52,y-17,104,21,7,'#ffe3a0');chu(g,'NÔNG SẢN',0,y-6,16,'#6b3a14')}
function sapQuay(g,L,ic){rr(g,-74,-40,148,42,5,'#8a5226');for(let i=0;i<7;i++)rr(g,-72+i*21,-34,18,34,3,i%2?'#c98a4c':'#d99a5c');rr(g,-78,-46,156,10,4,'#a9672f');rr(g,-78,-46,156,4,2,'#e8b273');
 for(let i=0;i<5;i++){const x=-60+i*30;poly(g,'#7a4a22',[x-14,-55],[x+14,-55],[x+12,-41],[x-12,-41]);poly(g,'#a96c38',[x-12,-53],[x+12,-53],[x+10,-43],[x-10,-43]);if(L[i]){ic(L[i],x-5,-57,16);ic(L[i],x+5,-57,16);ic(L[i],x,-63,16)}}
 rr(g,-24,-28,48,20,5,'#fff6e4');chu(g,L.length?'Tươi ngon':'Hết hàng',0,-17,10.5,'#8a4a1c')}
function quaySuoi(g){ell(g,3,2,50,9,'#2f6b2a55');rr(g,-44,-126,6,126,2,'#7a4a22');rr(g,-60,-132,50,46,6,'#7a4a22');rr(g,-57,-129,44,40,5,'#e8463f');chu(g,'VÉ',-35,-117,16,'#ffe98f');chu(g,'TẮM',-35,-100,15)}
function quaySuoi2(g){rr(g,-34,-34,72,36,5,'#7a4a22');for(let i=0;i<4;i++)rr(g,-32+i*17.500,-29,15,29,3,i%2?'#c98a4c':'#d99a5c');rr(g,-38,-40,80,9,4,'#a9672f');rr(g,-38,-40,80,3.500,2,'#e8b273');for(let i=0;i<3;i++)khan(g,24,-44-i*7,.8);rr(g,-30,-54,24,15,3,'#c94a3f');rr(g,-30,-54,24,5,3,'#e8705f');rr(g,-23,-52,10,2,1,'#5a1a16')}
function hopVe(g){ell(g,2,2,14,5,'#2f6b2a55');rr(g,-3,-34,6,35,2,'#7a4a22');rr(g,-15,-58,30,27,5,'#2f5fb0');rr(g,-15,-58,30,8,4,'#5b8fe0');rr(g,-7,-55,14,2.500,1,'#12284e');chu(g,'VÉ',0,-41,13,'#ffe98f')}
function ruong(g,day){ell(g,3,3,30,8,'#b0925a88');rr(g,-24,-24,48,26,4,'#a9672f');rr(g,-24,-24,48,7,3,'#c98a4c');for(const x of[-20,14])rr(g,x,-24,6,26,1,'#6b4410');if(day){ell(g,0,-26,20,7,'#ffc93c');ell(g,-6,-29,7,5,'#ffe08a');ell(g,7,-28,6,4,'#ffe08a')}poly(g,'#8a5226',[-24,-27],[24,-27],[20,-46],[-20,-46]);poly(g,'#d99a5c',[-21,-30],[21,-30],[18,-43],[-18,-43]);if(!day)rr(g,-24,-34,48,11,3,'#8a5226');rr(g,-5,-22,10,10,2,'#ffe08a')}

export function createKiemXu(G){
 const S=()=>G.S,D=()=>S().kx||fixKiemXu(S()),R=Math.random,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0],calm=G.calm;
 let K={sap:[],suoi:[],dua:[]},den={sap:3,suoi:3,dua:3},bay=[],T=0;
 const mo=v=>S().maps.includes(LUAT[v].m),soCho=v=>G.viec?.soCho?.(v)||LUAT[v].cho,tran=v=>LUAT[v].tran*cl(soCho(v),1,4),day=v=>D().hop[v]>=tran(v),coMay=()=>(S().an?.may|0)>0,gioLam=()=>S().t>=TU&&S().t<TOI;
 /* sạp: món nào bán được và còn bao nhiêu sau khi chừa */
 const chinh=k=>D().sap[k]||macDinh(k),kho=k=>k==='carrot'?S().food.carrot||0:S().store[k]||0,ban=k=>{const[b,g]=chinh(k);return b?Math.max(0,kho(k)-g):0},hang=()=>Object.keys(ALL).filter(k=>ban(k)>0);
 /** Bé làm ra nhiều hay ít: nội tại, cảm xúc; đôi khi gấp đôi. */
 const heSo=p=>{const f=farmOf(p.id);return Math.min(PAYMAX,(f.pay??1)*FEEL[feelOf(p)].pay)*(R()<(f.lucky||0)?2:1)};
 /* tốc độ và phần thu thêm: nội tại theo việc, đồng đội, quản lý (viec.js) */
 const toc=p=>G.viec?.toc?.(p.id)??1,loiQ=p=>G.viec?.loi?.(p.id)??1,cham=p=>G.viec?.cham?.(p)??G.slow(p),tbToc=W=>W.length?W.reduce((a,p)=>a+toc(p),0)/W.length:1;
 const level=p=>Math.min(10,1+Math.floor(Math.sqrt((p.s.xp||0)/12)));
 /** Một khách trả bao nhiêu: tổng xu mỗi phút của các bé đang làm chia cho số khách mỗi phút. */
 const traKhach=v=>{const W=truc(v);return W.reduce((a,p)=>a+LUAT[v].xu(level(p))*(v==='dua'?hut(p):1),0)*nhip0(v)/60*HAO[v]}; /* tính theo nhịp gốc, nên khách tới nhanh hơn thì thu được nhiều hơn */
 /** Độ hút khách của bé khi chạy biểu diễn: đi nhanh thì hơn; cấp thân đã tính trong xu(lv). */
 const hut=p=>cl((farmOf(p.id).walk??1)*FEEL[feelOf(p)].v,.8,1.5);
 function them(v,n,p,x,y){n=Math.floor(n)+(R()<n%1?1:0);const d=D();n=Math.min(n,tran(v)-d.hop[v]);if(n<=0)return;d.hop[v]+=n;d.nay[v]+=n;G.viec?.ghi?.(v,n);if(p)d.be[p.id]=(d.be[p.id]||0)+n;if(x!=null)G.fx({m:LUAT[v].m,txt:'+'+n,x,y,vx:0,vy:-36,l:1})}

 /* ---------- Bé ---------- */
 const dang=v=>G.pets.filter(p=>p.kx?.v===v),truc=v=>dang(v).filter(p=>p.kx.b!=='di');
 function bo(p){p.kx=null;p.tool=null;if(p.st==='work')G.go(p,'idle',.5)}
 const xong=p=>{p.kx=null;p.tool=null;G.go(p,'idle',.4)};
 /** Tới khu m rồi đi tới (x,y), xong thì gọi fn. Bé đang trong nhà thì ra sân trước. */
 function toi(p,m,x,y,fast,fn){const k=p.kx;if(p.s.m!==m)return G.travel(p,m,()=>{if(p.kx===k)toi(p,m,x,y,fast,fn)});if(x==null)return fn();G.walk(p,x,y,fast,()=>{if(p.kx===k)fn()});p.wait=25}
 const ban_=p=>p.kx||['market','resto'].includes(p.s.m)||p.st==='grab';
 const choTrong=v=>{const L=new Set(dang(v).map(p=>p.kx.i));let i=0;while(L.has(i))i++;return i};
 function vaoCa(v,p){const i=choTrong(v),q=DUNG[v][i%DUNG[v].length];p.kx={v,b:'di',i,h:90,ng:0};toi(p,LUAT[v].m,O[v].x+q[0],O[v].y+q[1],false,()=>{p.kx.b='truc';p.kx.h=rnd(26,40);giu(p)});return true}
 const lamSap=p=>{if(p.kx)return true;if(ban_(p)||!hang().length||day('sap'))return false;return vaoCa('sap',p)};
 const lamSuoi=p=>{if(p.kx)return true;if(ban_(p)||!mo('suoi')||day('suoi'))return false;return vaoCa('suoi',p)};
 function lamDua(p){if(p.kx)return true;if(ban_(p)||!mo('dua')||day('dua'))return false;p.kx={v:'dua',b:'di',i:choTrong('dua'),h:90,ng:0};
  toi(p,'track',null,0,false,()=>{const k=p.kx,n=18,lech=k.i*.1;let a=Math.atan2((p.y-LAN.y)/LAN.ry,(p.x-LAN.x)/LAN.rx),i=0;k.b='chay';k.h=60;
   const f=()=>{const g=((a-DICH)%TAU+TAU)%TAU;if(i>n&&g<TAU/n||i>n*2.3){k.b='chao';k.h=6;G.go(p,'happy',3.2);p.dir='D';for(let j=0;j<3;j++)G.say(p,'heart');if(R()<.4)G.talk(p,pick(['Cảm ơn mọi người!','Mình chạy có đẹp không?','Thêm vòng nữa nha!']));return}
    i++;toi(p,'track',LAN.x+Math.cos(a)*LAN.rx*(1-lech),LAN.y+Math.sin(a)*LAN.ry*(1-lech),true,f);a+=TAU/n};f()});return true}
 /** Số món bé đã đào trong ngày, kho-bau.js đếm. */
 const daDao=p=>{const b=S().bien2?.be;return b?.d===S().day?b.m?.[p.id]||0:0};
 function lamBien(p){if(p.kx)return true;if(ban_(p)||!mo('bien')||!coMay()||!G.kho?.beDao||!G.kho?.duocDao?.(p))return false;p.kx={v:'bien',b:'di',i:0,h:90,ng:0};
  toi(p,'beach',null,0,false,()=>{const n=daDao(p);p.kx=null;if(!G.kho.beDao(p))return;p.kx={v:'bien',b:'dao',i:0,h:60,ng:0,n}});return true}
 /** Giữ bé đứng ở chỗ trực. Trạng thái work không có đồ nghề chỉ là đứng cười; chờ luôn trên 3 giây để lõi không cho là làm vườn xong. */
 function giu(p){if(p.st==='idle'||p.st==='work'){if(p.st!=='work')G.go(p,'work',9);p.wait=9;p.dir='D'}}
 const OK=['idle','move','work','happy','pat'];
 function nhipBe(p,dt){const k=p.kx;k.h-=dt;if(!OK.includes(p.st)||p.z>0)return k.b==='dao'?void(p.kx=null):bo(p);
  k.ng=p.st==='idle'&&!p.outing?k.ng+dt:0;
  if(k.b==='dao'){if(k.ng>1||k.h<0){p.kx=null;if(daDao(p)>k.n&&!day('bien')){const[a,b]=LUAT.bien.le;them('bien',rnd(a,b+.99)*heSo(p)*loiQ(p),p,p.x,p.y-110)}}return}
  if(k.b==='chao'){if(k.ng>0||k.h<0)xong(p);return}
  if(k.b==='di'||k.b==='chay'||k.b==='khan'){if(k.ng>3||k.h<0)bo(p);return}
  /* đang trực: hết ca ngắn, quá giờ, mệt hoặc hết hàng thì thôi, viec.js sẽ giao tiếp nếu còn việc */
  giu(p);if(k.g)return phucVu(p,k,dt);
  if(k.h<0||!gioLam()||Math.min(...p.s.s)<16||day(k.v)||k.v==='sap'&&!hang().length)return xong(p);
  const g=K[k.v].find(g=>g.st==='cho'&&!g.p&&g.toi);if(g&&!(k.v==='suoi'&&k.i&&truc('suoi').some(q=>q!==p&&!q.kx.i&&q.kx.b==='truc'&&!q.kx.g))){g.p=p;k.g=g;k.t=(k.v==='sap'?2.6:1.8)*cl(cham(p),.4,1.6);p.tool=k.v==='sap'?g.k:'list';return}
  if(k.v==='suoi'){const g=K.suoi.find(g=>g.xin>0&&!g.nhan);if(g){g.nhan=p;k.b='khan';k.h=26;k.kh=1;toi(p,'onsen',cl(g.x,2650,2830),468,true,()=>dua_(p,g))}}}
 function dua_(p,g){const k=p.kx;k.kh=0;if(g.st==='tam'){bay.push({a:[p.x,p.y-60],b:[g.x,g.y-52],q:0});G.go(p,'happy',1.2);p.dir='U';g.xin=0;g.vui=3;g.co=1;them('suoi',traKhach('suoi')*.4*heSo(p)*loiQ(p),p,g.x,g.y-70)}
  const q=DUNG.suoi[k.i%DUNG.suoi.length];k.cho=1;G.walk(p,O.suoi.x+q[0],O.suoi.y+q[1],false,()=>{if(p.kx===k){k.b='truc';giu(p)}});p.wait=25}
 function phucVu(p,k,dt){const g=k.g;if(!K[k.v].includes(g)){k.g=null;p.tool=null;return}if((k.t-=dt)>0)return;k.g=null;p.tool=null;g.p=null;
  if(k.v==='suoi'){them('suoi',traKhach('suoi')*.6*heSo(p)*loiQ(p),p,O.suoi.x+20,O.suoi.y-96);G.go(p,'happy',.9);if(R()<.2)G.talk(p,cauLam(p.id,'suoi')||'Mời vào ngâm nước ạ!');return vaoHo(g)}
  let n=Math.min(g.n,ban(g.k));if(!n){const L=hang();if(L.length){g.k=pick(L);g.n=muaMay();n=Math.min(g.n,ban(g.k))}}if(!n)return ve_(g,true);
  if(g.k==='carrot')S().food.carrot-=n;else S().store[g.k]-=n;them('sap',n*(giaSap(g.k,S().day)+boa(g.k)*heSo(p)*loiQ(p)),p,O.sap.x,O.sap.y-120);g.mang=g.k;g.vui=1.6;G.go(p,'happy',1);if(R()<.12)G.talk(p,R()<.7&&cauLam(p.id,'sap')||pick(['Cảm ơn quý khách!','Rau mới hái đó ạ!','Mai lại ghé nha!']));ve_(g)}

 /* ---------- Khách ---------- */
 const muaMay=()=>1+(R()*2|0);
 const khach=(v,x,y)=>{const n=GUESTS.map((_,i)=>i).filter(i=>!K[v].some(g=>g.i===i)),g={i:pick(n.length?n:[0]),x,y,L:[],st:'den',t:0,mo:0,d:1,r:R()*9,v:rnd(54,66)};K[v].push(g);return g};
 const di=(g,...L)=>{g.L=L;g.toi=false};
 function ve_(g,buon){g.st='ve';g.buon=buon;g.p=null;di(g,...g.ra)}
 function vaoHo(g){const L=HO.filter(q=>!K.suoi.some(h=>h!==g&&h.cho===q));if(!L.length)return ve_(g,true);g.cho=L[0];g.st='vao';di(g,[2745,470],[2745,420],g.cho)}
 function moiKhach(v){const W=truc(v),n=W.length;if(!n||day(v)||!gioLam())return;
  if(v==='sap'){const L=hang();if(!L.length||K.sap.filter(g=>g.st!=='ve').length>=HANG.length)return;const c=pick(CONG),g=khach('sap',...c);g.k=pick(L);g.n=muaMay();g.ra=[pick(CONG)]}
  else if(v==='suoi'){if(K.suoi.filter(g=>g.st!=='ve').length>=HO.length)return;const g=khach('suoi',2832,700);g.st='cho';g.ra=[[2745,470],[2790,600],[2832,700]];di(g,[2778,612],[O.suoi.x+58,O.suoi.y+22])}
  else{const L=GHE.filter(q=>!K.dua.some(g=>g.cho===q));if(!L.length)return;const g=khach('dua',1442,1352);g.cho=L.length>5&&R()<.7?pick(L.filter(q=>q[1]<-20).length?L.filter(q=>q[1]<-20):L):pick(L);g.ra=[[O.ve.x-26,1524],[1472,1484],[1442,1352]];di(g,[1470,1480],[O.ve.x-4,1524])}}
 /** Trung bình bao nhiêu giây có một khách. Nhiều bé thì đông hơn nhưng không gấp đôi. */
 const nhip0=v=>LUAT[v].nhip/Math.max(1,truc(v).length)**.7,nhip=v=>{const W=truc(v);if(!W.length)return 9;if(v==='sap')return 1.5/W.reduce((a,p)=>a+toc(p)/giayBan(level(p)),0);return nhip0(v)/tbToc(W)};
 function buoc(g,dt){g.mo=Math.min(1,g.mo+dt*2);if(g.vui>0)g.vui-=dt;const q=g.L[0];if(!q){g.toi=true;return}const x=q[0]-g.x,y=q[1]-g.y,m=Math.hypot(x,y),v=g.v*dt*(trongHo(g.x,g.y)?.6:1);if(Math.abs(x)>3)g.d=x<0?-1:1;if(m<=v){g.x=q[0];g.y=q[1];g.L.shift();if(!g.L.length)g.toi=true}else{g.x+=x/m*v;g.y+=y/m*v}}
 function nhipKhach(dt){
  /* sạp: đứng vào hàng theo thứ tự tới */
  {let i=0;for(const g of K.sap)if(g.st==='den'||g.st==='cho'){const q=HANG[Math.min(i++,HANG.length-1)],x=O.sap.x+q[0],y=O.sap.y+q[1];if(g.hx!==x){g.hx=x;di(g,[x,y])}if(g.toi&&g.st==='den')g.st='cho';if(g.toi)g.d=x<O.sap.x-50?1:0;if(g.st==='cho'&&!g.p&&(g.t+=dt)>24)ve_(g,true)}}
  for(const g of K.suoi){if(g.st==='cho'&&g.toi){g.d=-1;if(!g.p&&(g.t+=dt)>24)ve_(g,true)}
   if(g.st==='vao'&&g.toi){g.st='tam';g.t=rnd(38,54)/Math.max(1,truc('suoi').length)**.6/Math.max(1,tbToc(truc('suoi')));/* đông bé thì quay vòng nhanh hơn */g.goi=g.t*rnd(.2,.45);g.d=0}
   if(g.st==='tam'){g.t-=dt;if(!g.co&&!(g.xin>0)&&g.goi>0&&(g.goi-=dt)<=0)g.xin=16;else if(g.xin>0&&(g.xin-=dt)<=0){g.nhan=null;g.co=0}if(g.t<0&&!(g.xin>0)){g.cho=null;ve_(g)}}}
  const chay=truc('dua');for(const g of K.dua){if(g.st==='den'&&g.toi){if((g.t+=dt)>.7){const p=pick(chay.length?chay:[null]);if(p)them('dua',traKhach('dua')*heSo(p)*loiQ(p),p,O.ve.x,O.ve.y-76);g.st='len';g.t=0;di(g,[O.dua.x+g.cho[0],1524])}}
   else if(g.st==='len'&&g.toi){g.st='xem';g.t=rnd(38,60)/Math.max(1,tbToc(chay));g.d=0}
   else if(g.st==='xem'){g.t-=dt*(chay.length?1:3);const p=chay.find(p=>p.kx.b==='chao'||p.y<1610&&Math.abs(p.x-O.dua.x)<230);g.vui=p?.3:0;const q=p||chay[0];g.d=q?cl((q.x-O.dua.x-g.cho[0])/150,-1,1):0;if(g.t<0){g.cho=null;g.y=1524;ve_(g)}}}
  for(const v in K){for(const g of K[v])if(g.st!=='xem'&&g.st!=='tam')buoc(g,dt);else if(g.vui>0&&g.st==='tam')g.vui-=dt;K[v]=K[v].filter(g=>!(g.st==='ve'&&g.toi&&(g.mo-=dt*4)<0))}}
 function tick(dt){const d=D();T+=dt;if(d.d!==S().day){if(d.d)d.qua={...d.nay};d.nay={sap:0,suoi:0,dua:0,bien:0};d.be={};d.d=S().day}
  for(const p of G.pets)if(p.kx)nhipBe(p,dt);
  for(const v in K){if(!mo(v)){K[v]=[];continue}if((den[v]-=dt)<0){moiKhach(v);den[v]=nhip(v)*rnd(.6,1.4)}}
  nhipKhach(dt);for(const b of bay)b.q+=dt*1.8;bay=bay.filter(b=>b.q<1)}

 /* ---------- Hộp tiền ---------- */
 function lay(v,im){const d=D(),n=d.hop[v];if(!n)return 0;d.hop[v]=0;S().coins+=n;if(!im){G.SFX.coin();const o=noiXu(v);G.fx({m:LUAT[v].m,txt:'+'+n,x:o[0],y:o[1]-20,vx:0,vy:-46,l:1.2});G.tip(`Lấy ${n} xu từ ${LUAT[v].n.toLowerCase()}`);G.save();G.ui()}return n}
 function layHet(){let t=0;for(const v of NOI)t+=lay(v,true);if(t){G.SFX.coin();G.tip(`Đã lấy ${t} xu`);G.save();G.ui()}return t}
 const noiXu=v=>v==='sap'?[O.sap.x+58,O.sap.y-204]:v==='suoi'?[O.suoi.x-35,O.suoi.y-134]:v==='dua'?[O.ve.x,O.ve.y-64]:[O.bien.x,O.bien.y-50];
 const VUNG={sap:[-84,-206,84,8],suoi:[-62,-134,44,6],dua:[-96,-120,96,8],bien:[-32,-52,32,8]};
 /** Chạm trúng một chỗ: có xu thì lấy, chưa có thì mở bảng. */
 function trung(x,y){for(const v of NOI){if(!mo(v)||v==='bien'&&!coMay())continue;const o=O[v],q=VUNG[v],b=noiXu(v),n=D().hop[v];
   if(n>0&&Math.abs(x-b[0])<26&&y<b[1]+6&&y>b[1]-50||x>o.x+q[0]&&x<o.x+q[2]&&y>o.y+q[1]&&y<o.y+q[3]||v==='dua'&&Math.abs(x-O.ve.x)<22&&y<O.ve.y+8&&y>O.ve.y-64){if(n>0)lay(v);else G.open('kiemxu');return true}}return false}

 /* ---------- Vẽ ---------- */
 const nho={};/** Vẽ sẵn ra canvas một lần cho mỗi khoá. (ax, ay) là gốc trong khung w x h. */
 function dan(c,k,x,y,w,h,ax,ay,ve){let a=nho[k];if(!a){a=nho[k]=document.createElement('canvas');a.width=w*2;a.height=h*2;const g=a.getContext('2d');g.scale(2,2);g.translate(ax,ay);ve(g)}c.drawImage(a,x-ax,y-ay,w,h)}
 let bayHang='',LH=[];function mon(){const L=hang().sort((a,b)=>ban(b)-ban(a)).slice(0,5),k=L.join();if(k!==bayHang){bayHang=k;LH=L}return LH}
 const NG=new Map,nguoi=g=>{let o=NG.get(g.i);if(!o)NG.set(g.i,o={...GUESTS[g.i],c:GUESTS[g.i].s,p:GUESTS[g.i].s});return o};
 function veKhach(c,g,t,k=.86){c.save();c.globalAlpha*=cl(g.mo,0,1);const nuoc=trongHo(g.x,g.y)&&g.st!=='den';
  if(nuoc){c.save();c.beginPath();c.rect(g.x-50,g.y-130,100,130);c.clip();c.translate(g.x,g.y+40*k);c.scale(k,k);guest(c,nguoi(g),{t:t+g.r,calm,sit:1,happy:g.vui>0,dir:g.d});c.restore();if(g.co)khan(c,g.x+g.d,g.y-64*k,.72);ell(c,g.x,g.y,27,7,'#b4f0e6');ell(c,g.x,g.y+1,20,4,'#79d3cf')}
  else{ell(c,g.x,g.y,20,6,'#1f3a2a44');c.translate(g.x,g.y);c.scale(k,k);guest(c,GUESTS[g.i],{t:t+g.r,calm,walk:!g.toi,happy:g.vui>0,sad:g.buon,dir:g.d});if(g.mang)G.ic(g.mang,24,-32,24)}c.restore();
  if(g.st==='cho'&&g.toi&&g.k)G.bubble(g.x,g.y-104*k,g.k,.8,t);
  if(g.xin>0){const y=g.y-88+(calm?0:Math.sin(t*4+g.x)*2);poly(c,'#fff',[g.x-6,y-8],[g.x+6,y-8],[g.x,y+1]);rr(c,g.x-20,y-34,40,28,12,'#fff');khan(c,g.x,y-20,.9)}}
 function veDai(c,t){const o=O.dua;c.save();c.translate(o.x,o.y);
  dan(c,'dai0',0,0,220,170,110,150,g=>{ell(g,4,4,104,13,'#2f6b2a55');for(const x of[-96,90]){rr(g,x,-112,6,112,2,'#7a4a22');poly(g,x<0?'#ff5a4d':'#4a90d9',[x+6,-112],[x+30,-103],[x+6,-94])}rr(g,-94,-54,188,54,6,'#6d3f1b');rr(g,-92,-60,184,11,4,'#c98a4c');rr(g,-92,-60,184,4,2,'#e8b273')});
  const ngoi=h=>{for(const g of K.dua)if(g.st==='xem'&&(g.cho[1]>-20)===h){c.save();c.translate(g.cho[0],g.cho[1]);c.scale(.74,.74);guest(c,GUESTS[g.i],{t:t+g.r,calm,sit:1,happy:g.vui>0,dir:g.d});c.restore()}};ngoi(false);
  dan(c,'dai1',0,0,220,170,110,150,g=>{rr(g,-98,-33,196,35,6,'#7a4a22');rr(g,-96,-30,192,10,4,'#c98a4c');rr(g,-96,-30,192,4,2,'#e8b273')});ngoi(true);
  dan(c,'dai2',0,0,220,170,110,150,g=>{rr(g,-100,-20,200,22,5,'#2f6fd0');rr(g,-100,-20,200,5,3,'#6ba0ea');chu(g,'KHÁN ĐÀI',0,-7,14)});c.restore()}
 /** Các thứ động cho drawTG: [y, hàm vẽ, x0, y0, x1, y1]. an: đang ở phố chung thì ẩn khách và bé ở sạp. */
 function draws(c,t,an){const m=c.getTransform(),x0=-m.e/m.a-60,x1=(c.canvas.width-m.e)/m.a+60,y0=-m.f/m.d-60,y1=(c.canvas.height-m.f)/m.d+220,hien=(x,y)=>x>x0-100&&x<x1+100&&y>y0&&y<y1,L=[],them_=(y,f,...b)=>L.push([y,f,...b]);
  if(hien(O.sap.x,O.sap.y)){const{x,y}=O.sap,q=mon();them_(y-34,()=>dan(c,'sap0',x,y,200,220,100,212,g=>sapSau(g)),x-90,y-206,x+90,y);
   them_(y-.5,()=>{dan(c,'mai',x,y,200,220,100,212,g=>sapMai(g));c.save();c.translate(x,y);sapQuay(c,q,G.ic);c.restore()},x-90,y-206,x+90,y+6)}
  if(mo('suoi')&&hien(O.suoi.x,O.suoi.y)){const{x,y}=O.suoi;them_(y-26,()=>dan(c,'suoi0',x,y,150,160,75,145,quaySuoi),x-66,y-136,x+44,y);them_(y-.5,()=>dan(c,'suoi1',x,y,150,160,75,145,quaySuoi2),x-40,y-70,x+44,y+4)}
  if(mo('dua')&&hien(O.dua.x,O.dua.y)){const{x,y}=O.dua;them_(y,()=>veDai(c,t),x-110,y-150,x+110,y+8);them_(O.ve.y,()=>dan(c,'ve',O.ve.x,O.ve.y,50,80,25,68,hopVe),O.ve.x-18,O.ve.y-60,O.ve.x+18,O.ve.y+4)}
  if(mo('bien')&&coMay()&&hien(O.bien.x,O.bien.y)){const{x,y}=O.bien,d=D().hop.bien>0?1:0;them_(y,()=>dan(c,'ruong'+d,x,y,80,70,40,56,g=>ruong(g,d)),x-34,y-50,x+34,y+8)}
  for(const v in K)if(!(an&&v==='sap'))for(const g of K[v])if(g.st!=='xem'&&hien(g.x,g.y))them_(g.y,()=>veKhach(c,g,t),g.x-32,g.y-110,g.x+32,g.y+8);
  for(const p of G.pets)if(p.kx?.kh&&p.st==='move')them_(p.y+.5,()=>khan(c,p.x+22,p.y-40,1),p.x,p.y-60,p.x+44,p.y);
  for(const b of bay)L.push([99990,()=>{const q=b.q;khan(c,b.a[0]+(b.b[0]-b.a[0])*q,b.a[1]+(b.b[1]-b.a[1])*q-Math.sin(q*Math.PI)*40,.9)}]);
  for(const v of NOI)if(mo(v)&&!(an&&v==='sap')&&D().hop[v]>0){const q=noiXu(v);if(hien(...q))L.push([99997,()=>G.bubble(q[0],q[1],'coin',day(v)?1.25:1.02,t)])}
  return L}

 /* ---------- Bảng ---------- */
 const HINH={sap:'<path d="M5 15h22v13H5z" fill="#c98a4c"/><path d="M3 8h26l-2 8H5z" fill="#4faa55"/><path d="M9.500 8h6l-.5 8h-6zM22 8h7l-2 8h-5z" fill="#fff6e4"/><circle cx="11" cy="21" r="3" fill="#ff8a2b"/><circle cx="17" cy="21" r="3" fill="#f0487a"/><circle cx="23" cy="21" r="3" fill="#ffc93c"/>',
  suoi:'<ellipse cx="16" cy="23" rx="13" ry="6.500" fill="#8a8f96"/><ellipse cx="16" cy="22" rx="10.500" ry="4.600" fill="#79d3cf"/><path d="M10 16q-3-3 0-6t0-6M16 16q-3-3 0-6t0-6M22 16q-3-3 0-6t0-6" fill="none" stroke="#e8705f" stroke-width="2.400" stroke-linecap="round"/>',
  dua:'<path d="M9 5h14v8q0 7-7 7t-7-7z" fill="#ffc93c"/><path d="M9 7H4q0 7 6 8M23 7h5q0 7-6 8" fill="none" stroke="#d08a12" stroke-width="2.200"/><path d="M14 19h4v5h-4zM9 24h14v4H9z" fill="#d08a12"/>',
  bien:'<path d="M4 15h24v13H4z" fill="#a9672f"/><path d="M4 15q0-10 12-10t12 10z" fill="#d99a5c"/><path d="M4 15h24M9 7v21M23 7v21" stroke="#6b4410" stroke-width="2.400" fill="none"/><path d="M13 12h6v7h-6z" fill="#ffe08a"/>'};
 const pic=v=>`<svg class="i" viewBox="0 0 32 32" aria-hidden="true">${HINH[v]}</svg>`;
 const lyDo=v=>!mo(v)?`Mở khu ${G.mapName?.(LUAT[v].m)||''} thì dùng được`:v==='bien'&&!coMay()?'Cần máy dò, mua ở tiệm bí ẩn':'';
 function dangGi(v){const L=G.viec?.ds?.(v)||dang(v).map(p=>p.id);if(day(v)&&v!=='bien')return'Hộp đầy rồi, lấy xu để làm tiếp';if(!L.length)return'Chưa có bé nào làm ở đây';if(!gioLam())return'Các bé làm từ 6 giờ tới 22 giờ';if(v==='sap'&&!hang().length)return'Hết hàng để bán';
  const n=truc(v).length,k=v==='bien'?0:K[v].filter(g=>g.st!=='ve').length;return n?`${n} bé đang làm${v==='bien'?'':`, ${k} khách`}`:'Bé đang nghỉ hoặc đang tới'}
 const mat=L=>L.length?`<span class="kx-m">${L.slice(0,8).map(id=>`<i style="${G.face(id)}" title="${G.name(id)}"></i>`).join('')}</span>`:'';
 const V={
  kiemxu(){const d=D(),t=NOI.reduce((a,v)=>a+d.nay[v],0),q=NOI.reduce((a,v)=>a+d.qua[v],0),h=NOI.reduce((a,v)=>a+d.hop[v],0),xu=G.svg('coin');
   return{t:'Chỗ kiếm xu',h:`<div class="kx-dau"><p><strong>Hôm nay làm ra ${t} xu</strong><br>${q?`Hôm qua ${q} xu`:'Giao bé vào việc rồi quay lại lấy xu'}</p><button class="buy" data-kxl="*" ${h?'':'disabled'}>Lấy hết ${xu}${h}</button></div>
    ${NOI.map(v=>{const l=lyDo(v),n=d.hop[v],m=tran(v),L=G.viec?.ds?.(v)||[];return`<section class="kx-o${l?' tat':''}">${pic(v)}<div><h3>${LUAT[v].n}</h3><p>${l||dangGi(v)}</p>${l?'':mat(L)}</div>${l?'':`<div class="kx-h"><span class="prog${n>=m?' day':''}"><b style="width:${n/m*100}%"></b></span><small>Hộp ${n}/${m}, hôm nay ${d.nay[v]}</small></div><div class="kx-n">${v==='sap'?'<button class="buy alt" data-v="kxsap">Chọn hàng bán</button>':''}<button class="buy" data-kxl="${v}" ${n?'':'disabled'}>Lấy ${xu}${n}</button></div>`}</section>`}).join('')}
    ${Object.keys(d.be).length?`<h3>Bé kiếm được hôm nay</h3><ul class="kx-be">${Object.entries(d.be).filter(([i])=>G.PETS[i]).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([i,n])=>`<li><i style="${G.face(i)}"></i><span>${G.name(i)}</span><b>${n}</b></li>`).join('')}</ul>`:''}
    <div class="acts"><button class="buy big" data-v="viec">Giao việc cho bé</button></div>`}},
  kxsap(){const s=S(),L=Object.keys(ALL).filter(k=>kho(k)>0||d_(k)).sort((a,b)=>(kho(b)>0)-(kho(a)>0));function d_(k){return D().sap[k]}
   return{t:'Hàng ở sạp',h:`<p>Chọn món bé được bán. Mỗi món luôn chừa lại đúng số bạn đặt để nấu ăn. Bán ở sạp được hơn bán ở Cửa hàng vì có boa.</p><div class="acts"><button class="buy alt" data-kxt="1">Bật tất cả</button><button class="buy alt" data-kxt="0">Tắt tất cả</button></div>
    ${L.length?L.map(k=>{const[b,g]=chinh(k),q=giaSap(k,s.day),p=q+boa(k),e=ALL[k].sell;return`<div class="kx-s${b?'':' tat'}"><button class="kx-b" data-kxb="${k}" role="switch" aria-checked="${!!b}" aria-label="Bán ${ALL[k].n.toLowerCase()}"><i></i></button>${G.svg(k)}<p><strong>${ALL[k].n}</strong><br>Có ${kho(k)}, giá ${p} xu${q>e?' <em class="len">được giá</em>':q<e?' <em class="xuong">hơi rẻ</em>':''}</p><div class="kx-g"><span>Chừa lại</span><button data-kxg="${k}" data-n="-5" aria-label="Bớt 5" ${g?'':'disabled'}>−</button><b>${g}</b><button data-kxg="${k}" data-n="5" aria-label="Thêm 5">+</button></div></div>`}).join(''):'<p>Kho chưa có nông sản nào. Hái ở Ruộng hoặc Vườn cây trước nhé.</p>'}
    <div class="acts"><button class="buy alt" data-v="kiemxu">Quay lại</button></div>`}}};
 function click(q){if(q.kxl){q.kxl==='*'?layHet():lay(q.kxl);G.redraw();return true}
  if(q.kxb&&ALL[q.kxb]){const c=chinh(q.kxb);D().sap[q.kxb]=[c[0]?0:1,c[1]];G.save();G.redraw();return true}
  if(q.kxg&&ALL[q.kxg]){const c=chinh(q.kxg);D().sap[q.kxg]=[c[0],cl(c[1]+ +q.n,0,995)];G.save();G.redraw();return true}
  if(q.kxt){for(const k in ALL)D().sap[k]=[+q.kxt?1:0,chinh(k)[1]];G.save();G.redraw();return true}return false}

 /* ---------- Đăng ký việc ---------- */
 const f=id=>farmOf(id),khachGioi=id=>TRAITS[id]?.job==='khach';
 const loi=id=>(f(id).lucky?'Hay gặp may':(f(id).pay??1)>1?'Làm ra nhiều xu':'');
 const VIECX=[
  {id:'sap',n:'Bán nông sản',lam:lamSap,hop:id=>loi(id)||(khachGioi(id)?'Khéo mời khách':'')},
  {id:'suoi',n:'Tiếp khách ở suối',lam:lamSuoi,hop:id=>loi(id)||(khachGioi(id)?'Khéo tiếp khách':'')},
  {id:'dua',n:'Chạy biểu diễn',lam:lamDua,hop:id=>(f(id).walk??1)>1?'Chạy nhanh, đông khách':loi(id)},
  {id:'bien',n:'Đào kho báu',lam:lamBien,hop:id=>f(id).gift?'Khéo nhặt đồ':f(id).lucky?'Hay gặp may':''}];
 /** Gọi một lần sau khi có G.viec. */
 function dangKy(){for(const v of VIECX)G.viec?.dangKy({nhom:'xu',mo:LUAT[v.id].ta,khoa:()=>lyDo(v.id),cho:()=>LUAT[v.id].cho,mo_:()=>!lyDo(v.id),cam:id=>v.id==='sap'&&nofood(id)?`${G.name(id)} đụng vào đồ ăn là ăn hết, nên không giao việc này`:'',thoi:p=>{if(p.kx?.v===v.id)bo(p)},tin:()=>lyDo(v.id)||dangGi(v.id),...v})}
 return{tick,view:v=>V[v]?.()||null,click,draws,trung,lay,layHet,/* xu từng chỗ, cho nút Lấy hết của game.js */ds:()=>NOI.map(v=>[v,LUAT[v].n,D().hop[v]]).filter(o=>o[2]>0),dangKy,bo,/* có xu đang chờ ở đâu không, cho nút ngoài màn hình */get cho(){return NOI.reduce((a,v)=>a+D().hop[v],0)},reset(){K={sap:[],suoi:[],dua:[]};den={sap:3,suoi:3,dua:3};bay=[];bayHang='';for(const p of G.pets)p.kx=null},get K(){return K},lamCua:id=>VIECX.find(v=>v.id===id).lam}}
