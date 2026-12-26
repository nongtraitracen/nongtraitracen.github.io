// NGƯ NHÂN Ở BÃI BIỂN (26/12/2026): Bác Vảy ngồi trong thùng gỗ cạnh bến câu. Tặng cần, bán cá, nâng cần, nhiệm vụ săn cá, sổ cá, cần cho bé.
// Lưu ở S.ca = {can -1..4 (-1 chưa có cần), be{bé: cấp cần, từ 1}, gio[con cá, k:1 là đang khoá], so{loài:{n,max,bd[]}}, nv{day,L[nhiệm vụ của nvNgay, thêm nhan]}, xin{day,L[bé đã xin hôm nay]}, bn{day,n,m{bé: số con}, moi}, moi{co[4 loại mồi đang có], chon -1..3 (-1 không mồi), day, ban[đã mua hôm nay], bao ngày đã báo có sứa}}
// Bé thích câu (THICH) mà chưa có cần thì hiện bong bóng xin, bấm là mua. Có cần thì lúc rảnh tự ra bến câu; bé đang được giao việc thì không đi.
// Lõi gọi: tick, draws, trung, view, click, reset; think -> beCau; heads -> xin, veXin; giveWish -> xinTrung. Trò câu gọi nhan(ca,hoanhao).
import * as C from './ca.js?v=1226154955';
import {cauLam} from './life.js?v=1226154955';
import {MOI,hangMoi,hinhMoi} from './moi.js?v=1226154955';
import {veCa,caAnh,canAnh,dauCan,veCan as veCanH} from './ca-hinh.js?v=1226154955';
const TAU=Math.PI*2,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const BAC=C.BACCA,TB=C.TENBAC,MB={common:'#6fae58',rare:'#3f96d8',epic:'#a05be0',legendary:'#f09a1a',mythic:'#ec3f78'};
const TCO={be:'Bé xíu',vua:'Vừa',to:'To',khong:'Khổng lồ'},TMAU={lap:'Lấp lánh',vang:'Vàng',kim:'Kim cương',cau:'Cầu vồng'},BD=['be','to','khong','lap','vang','kim','cau'];
/** Sức chứa của giỏ. Đang câu dở mà đầy thì người chơi vẫn được nhận tới GIOX con cho khỏi mất cá hiếm. */
export const GIO=60,GIOX=90;
const TRAN=24,TRANBE=8,CUNG=3; // cả nhóm bắt tối đa mỗi ngày, mỗi bé tối đa, số bé câu cùng lúc
/** Bé thích câu cá và câu nói khi ra bến. Bé không có ở đây thì không thích. */
export const THICH={
 miyabi:'Ngồi câu cũng là tu luyện.',
 ellen:'Đồng loại ơi, cắn câu lẹ giùm.',
 staygold:'Ngồi câu một mình, yên tĩnh thật.',goldship:'Hôm nay ta câu cá mập cho xem!',cafe:'Nghe sóng, chờ phao động...',rice:'Mình ngồi im là cá tới gần đó.',
 mambo:'Đi câu thôi, vui ghê!',agnes:'Thử nghiệm mồi mới nào.',hikari:'Ngồi câu cũng là làm việc nhé.',dream:'Kiên nhẫn chút, cá sẽ tới.',
 exusiai:'Ngắm kỹ rồi thả câu, trúng liền!',phibi:'Chupi! Cá ơi ra đây nào!',nuonuo:'...Suỵt. Cá đang tới.',gummy:'Câu cá về chia cả nhà nha!',aris:'Nhiệm vụ câu cá, bắt đầu!'};
const DUOC=['Dính rồi, dính rồi!','Xem mình câu được gì nè!','Cá cắn câu rồi!'],HUT=['Ơ, nó chạy mất rồi.','Tiếc ghê, hụt rồi!','Cá khôn quá đi.'];
/* Chỗ đứng trong thế giới. Bến từ mép cát chạy ra biển rồi loe ngang; bác ngồi trên cát bên trái bến, chỗ mà mới vào khu là thấy và không bị nút tìm kho báu che. */
export const BAC_VAY={x:540,y:1726},BEN={x:650,y0:1744,y1:1944,w:66,ry:1878,rw:184};
/** Chỗ này nằm trên mặt bến (the-gioi.js dùng để cho đi lên bến). */
export const trenBen=(x,y,m=0)=>Math.abs(x-BEN.x)<BEN.w/2-6+m&&y>BEN.y0-m&&y<BEN.ry+10||Math.abs(x-BEN.x)<BEN.rw/2-6+m&&y>BEN.ry-m&&y<BEN.y1-4+m;
const CHO=[{x:580,y:1912,be:-1,px:498,py:1936},{x:720,y:1912,be:1,px:792,py:2002},{x:650,y:1927,be:-1,px:600,py:2010}];
const CAT=[{x:450,y:1682,be:-1,px:380,py:1740},{x:610,y:1764,be:-1,px:540,py:1822},{x:690,y:1812,be:-1,px:604,py:1868}]; // dự phòng khi bến chưa cho đi lên

const so=n=>Math.round(n).toLocaleString('vi-VN'),kg=n=>(n<1?Math.round(n*1000)+' g':n<10?n.toFixed(1).replace('.',',')+' kg':so(n)+' kg'),bacCa=id=>C.CA[id]?.b||'common',giaCa=c=>Math.max(1,Math.round(C.gia(c))||1);
const CANB=()=>C.CANBE,nhip=(cap,k)=>rnd(...C.CANBE[cl(cap-1,0,C.CANBE.length-1)].nhip)*k;
/** Các biến dị của một con cá, cỡ vừa thì không tính. */
export const bienDi=c=>[...(c.co&&c.co!=='vua'?[c.co]:[]),...(c.mau||[])];
const tenDai=c=>C.tenCa(c);
/** Sửa bản lưu cũ, thiếu hoặc hỏng. */
export function fixCa(S){const ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},nn=v=>Number.isFinite(v)&&v>0?v:0,d=S.ca=ob(S.ca);
 d.can=Number.isInteger(d.can)?cl(d.can,-1,4):-1;d.be=ob(d.be);const mx=Math.max(1,CANB().length);for(const k in d.be)if(!(d.be[k]>0))delete d.be[k];else d.be[k]=cl(Math.floor(d.be[k]),1,mx);
 d.gio=(Array.isArray(d.gio)?d.gio:[]).filter(c=>c&&C.CA[c.id]).slice(0,GIOX);for(const c of d.gio){c.co=TCO[c.co]?c.co:'vua';c.mau=(Array.isArray(c.mau)?c.mau:[]).filter((k,i,a)=>TMAU[k]&&a.indexOf(k)===i);c.kg=nn(c.kg)||C.CA[c.id].kg?.[0]||1}
 d.so=ob(d.so);for(const k in d.so){const o=ob(d.so[k]);if(!C.CA[k]||!nn(o.n)){delete d.so[k];continue}d.so[k]={n:Math.floor(o.n),max:nn(o.max),bd:(Array.isArray(o.bd)?o.bd:[]).filter((b,i,a)=>BD.includes(b)&&a.indexOf(b)===i)}}
 d.nv=ob(d.nv);if(!Array.isArray(d.nv.L)||d.nv.L.some(q=>!q||typeof q!=='object'))d.nv={day:-1,L:[]};d.nv.L=d.nv.L.filter(q=>nn(q.so)&&q.t);d.nv.L.forEach(q=>{q.da=nn(q.da);q.xu=nn(q.xu);q.xp=nn(q.xp)});
 d.xin=ob(d.xin);if(!Array.isArray(d.xin.L))d.xin={day:-1,L:[]};d.bn=ob(d.bn);d.bn.day??=-1;d.bn.n=nn(d.bn.n);d.bn.m=ob(d.bn.m);d.bn.moi=nn(d.bn.moi);
 const m=d.moi=ob(d.moi),bon=a=>MOI.map((_,i)=>Math.floor(nn(a?.[i])));m.co=bon(m.co);m.ban=bon(m.ban);m.day=nn(m.day);m.bao=nn(m.bao);if(!(m.co[m.chon]>0))m.chon=-1;return d}

/* ---------- Hình ---------- */
const ell=(c,x,y,a,b,f,r=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fill()},rr=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},P=(c,d,f)=>{c.fillStyle=f;c.fill(new Path2D(d))},S_=(c,d,s,w)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
/** Bác Vảy: đầu và tay người, vảy và đuôi cá, ngồi trong thùng nước. Gốc 0,0 là đáy thùng, cao khoảng 122. */
export function veBac(c,t=0,vui=0){const s=calm?()=>0:(k,o=0)=>Math.sin(t*k+o),b=s(2)*1.2,V='#2f6f73';c.save();
 ell(c,2,0,44,10,'#7a5a2a44');
 /* đuôi vắt ra ngoài thùng, vẫy nhè nhẹ */
 c.save();c.translate(26,-36);c.rotate(s(3)*.09);S_(c,'M-6 2Q16 -14 27 3Q31 10 31 14',V,18);S_(c,'M-6 2Q16 -14 27 3Q31 10 31 14','#5fc3b6',14);S_(c,'M4 -5Q18 -9 26 5','#9be6d6',3.5);c.translate(31,16);c.rotate(.15+s(3,1)*.2);P(c,'M-4 -3Q-24 6 -21 22Q-8 21 0 11Q7 22 20 21Q23 5 4 -3z',V);P(c,'M-3 0Q-20 8 -18 19Q-7 17 0 7Q6 18 17 18Q19 6 3 0z','#ffb26b');S_(c,'M-5 6L-13 14M4 6L11 14','#e58440',2);c.restore();
 /* lòng thùng sau lưng */
 ell(c,0,-37,33,9.5,'#6d3f1b');ell(c,0,-36,29.5,7.5,'#58bfe8');
 c.save();c.translate(0,b);
 /* thân, áo phao cam */
 P(c,'M-21 -32Q-27 -56 -13 -62H13Q27 -56 21 -32Q0 -26 -21 -32z',V);P(c,'M-19 -33Q-24 -55 -12 -60H12Q24 -55 19 -33Q0 -28 -19 -33z','#5fc3b6');P(c,'M-9 -32Q-12 -52 0 -58Q12 -52 9 -32Q0 -29 -9 -32z','#fff1cf');for(const y of[-49,-42,-35])S_(c,`M-6 ${y}Q0 ${y+3} 6 ${y}`,'#ecd29c',1.8);
 for(const k of[-1,1]){c.save();c.scale(k,1);P(c,'M10 -61Q25 -56 22 -32Q15 -30 9 -31Q13 -48 6 -60z','#d9601f');P(c,'M11 -59Q23 -54 20 -34Q15 -32 11 -33Q14 -48 8 -59z','#ff8a3c');S_(c,'M13.500 -43H20','#fff3c4',3.2);c.restore()}
 /* tay trái cầm cần câu */
 c.save();c.translate(-20,-50);c.rotate(s(1.6)*.05);S_(c,'M-9 10L-30 -62','#7a4a22',4.6);S_(c,'M-9 10L-30 -62','#d9a05a',2.2);S_(c,`M-30 -62Q-40 ${-42+s(2)*2} -37 -22`,'#ffffffcc',1.4);ell(c,-37,-19,3.4,4,'#f0487a');ell(c,-37,-21,3.4,2,'#fff');S_(c,'M0 0Q-10 3 -12 -1',V,10);S_(c,'M0 0Q-10 3 -12 -1','#5fc3b6',6.6);ell(c,-13,-3,5.6,5.6,V);ell(c,-13,-3,4,4,'#7fd9ca');c.restore();
 /* tay phải vẫy chào */
 c.save();c.translate(20,-51);c.rotate(-.2+(vui?s(9)*.35:s(2.2)*.12));S_(c,'M0 0Q12 0 14 -12',V,10);S_(c,'M0 0Q12 0 14 -12','#5fc3b6',6.6);P(c,'M8 -14Q5 -25 12 -27Q15 -31 18 -26Q25 -26 22 -15Q15 -8 8 -14z',V);P(c,'M10 -15Q8 -23 13 -24.500Q15 -28 17.500 -23.500Q22 -23 20 -16Q15 -11 10 -15z','#7fd9ca');c.restore();
 /* đầu tròn như cá nóc, vây tai */
 c.translate(0,-79);c.rotate(s(1.3)*.03);for(const k of[-1,1]){c.save();c.scale(k,1);c.translate(24,3);c.rotate(s(4,k)*.1);P(c,'M-4 -8Q12 -17 17 -9Q12 -5 17 1Q11 3 13 10Q3 13 -4 8z',V);P(c,'M-2 -6Q9 -13 13 -8Q8 -4 12 0Q7 3 9 8Q3 9 -2 6z','#ffb26b');S_(c,'M0 -2L9 -7M0 1H8M0 4L6 7','#e58440',1.6);c.restore()}
 ell(c,0,1,28,23.5,V);ell(c,0,0,26,21.5,'#6fcfc0');ell(c,0,7,20,13,'#d6f5e4');for(const[x,y]of[[-17,-9],[17,-8],[-21,-1],[21,0]])S_(c,`M${x-3} ${y}Q${x} ${y+3.500} ${x+3} ${y}`,'#3fa396',1.7);
 ell(c,-17,8,5,3.2,'#ff9d9dbb');ell(c,17,8,5,3.2,'#ff9d9dbb');
 const nhay=!calm&&t%4.3>4.15;for(const k of[-1,1]){if(nhay)S_(c,`M${k*11-5} 0Q${k*11} 3 ${k*11+5} 0`,'#1d2b33',2.4);else{ell(c,k*11,-1,7.4,8,V);ell(c,k*11,-1,6.2,6.8,'#fff');ell(c,k*10,0,3.8,4.6,'#1d2b33');ell(c,k*10-1.4,-1.800,1.5,1.7,'#fff')}S_(c,`M${k*6} ${-11-vui}Q${k*12} ${-15-vui} ${k*17} ${-9-vui}`,'#fff',4.2)}
 /* ria mép trắng, miệng cười */
 P(c,vui?'M-7 12Q0 25 7 12z':'M-5 13Q0 20 5 13z','#a8324a');P(c,'M0 6Q-6 4 -11 8Q-17 12 -23 8Q-20 18 -10 16Q-3 15 0 11Q3 15 10 16Q20 18 23 8Q17 12 11 8Q6 4 0 6z','#b9d3cf');P(c,'M0 7.500Q-6 5.500 -11 9.500Q-16 13 -20 11Q-17 16 -10 14.500Q-3 13.500 0 9.500Q3 13.500 10 14.500Q17 16 20 11Q16 13 11 9.500Q6 5.500 0 7.500z','#fff');ell(c,0,6,3.6,2.6,'#f08a72');
 /* nón rơm */
 ell(c,0,-14,33,7.5,'#a8742a');ell(c,0,-15.500,31.5,6.4,'#f2cf72');P(c,'M-17 -16Q-16 -35 0 -36Q16 -35 17 -16Q0 -11 -17 -16z','#a8742a');P(c,'M-15 -17Q-14 -33 0 -34Q14 -33 15 -17Q0 -13 -15 -17z','#f7dc8a');P(c,'M-16.500 -20Q0 -14.500 16.500 -20L17 -16Q0 -10.500 -17 -16z','#e2574a');S_(c,'M-9 -29Q-4 -32 1 -31M-24 -15.500H-18M19 -16H25','#d9a94a',1.6);P(c,'M12 -21L22 -31L23 -19z','#58bfe8');P(c,'M12 -21L6 -27L4 -17z','#58bfe8');ell(c,12,-21,3,3,'#2f8fc0');
 c.restore();
 /* mặt trước thùng */
 P(c,'M-33 -37Q0 -23 33 -37L28 -3Q0 7 -28 -3z','#6d3f1b');P(c,'M-31 -34Q0 -20.500 31 -34L26.500 -4.500Q0 4.500 -26.500 -4.500z','#c98a4c');S_(c,'M-19 -29.500L-16.500 -1M-6.500 -27L-5.500 1M6.500 -27L5.500 1M19 -29.500L16.500 -1','#9a6432',1.8);S_(c,'M-24 -29L-22 -8','#e6b276',3);S_(c,'M-30 -25Q0 -12 30 -25M-28 -11Q0 1 28 -11','#5f6b78',4.2);S_(c,'M-29 -26Q0 -13 29 -26M-27 -12Q0 0 27 -12','#a9b7c4',1.6);
 if(!calm)for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;c.globalAlpha=1-q;ell(c,-20+i*17,-38-q*9,2.2-q,2.2-q,'#d8f4ff')}c.restore()}
/** Bến gỗ, dựng một lần. Trả về [ảnh, x, y, rộng, cao] theo thế giới. */
let ben=null;function benAnh(){if(ben)return ben;const k=2,X=BEN.x-120,Y=BEN.y0-34,w=240,h=BEN.y1-Y+34,e=document.createElement('canvas');e.width=w*k;e.height=h*k;const c=e.getContext('2d');c.scale(k,k);c.translate(-X,-Y);const x0=BEN.x-BEN.w/2,r0=BEN.x-BEN.rw/2,x1=x0+BEN.w,r1=r0+BEN.rw,{y0,y1,ry}=BEN;
 rr(c,x0+7,y0+34,BEN.w,ry-y0-30,4,'#1f5a7a44');rr(c,r0+8,ry+12,BEN.rw,y1-ry+4,6,'#1f5a7a44');
 for(const x of[r0+8,BEN.x,r1-8]){rr(c,x-5,y1-6,10,28,4,'#5a3417');rr(c,x-5,y1-6,4,26,2,'#8a5a2f');ell(c,x,y1+21,10,3.4,'#ffffff77')}
 rr(c,x0-2,y0+2,BEN.w+4,ry-y0+6,4,'#6d3f1b');for(let y=y0,i=0;y<ry;y+=13,i++)rr(c,x0,y,BEN.w,11.5,2.5,i%2?'#c98a4c':'#d99a5c');
 rr(c,r0-3,ry-2,BEN.rw+6,y1-ry+9,5,'#6d3f1b');for(let y=ry,i=1;y<y1-3;y+=13,i++){rr(c,r0,y,BEN.rw,11.5,2.5,i%2?'#c98a4c':'#d99a5c');for(const x of[r0+5,r1-5])ell(c,x,y+6,1.3,1.3,'#7a4a24')}
 for(const x of[x0,x1])for(const y of[y0+2,y0+66]){ell(c,x,y+18,7,3,'#6b3a1e33');rr(c,x-5,y-14,10,32,4,'#7a4a22');rr(c,x-5,y-14,4,32,2,'#b57a42');ell(c,x,y-14,5,2.4,'#e0a868')}
 for(const x of[x0,x1])S_(c,`M${x} ${y0-3}Q${x} ${y0+36} ${x} ${y0+60}`,'#f0dfb4',3);
 /* xô cá để sẵn trên bến */
 {const x=r1-22,y=ry+14;ell(c,x+2,y+2,12,4,'#6b3a1e44');P(c,`M${x-11} ${y-17}H${x+11}L${x+8} ${y+1}Q${x} ${y+4} ${x-8} ${y+1}z`,'#3f8fc4');P(c,`M${x-9} ${y-15}H${x-3}L${x-3} ${y+1}L${x-7} ${y}z`,'#8fd0ee');ell(c,x,y-17,11,3.4,'#2c6d9a');P(c,`M${x-5} ${y-17}Q${x-7} ${y-27} ${x-12} ${y-30}Q${x-3} ${y-32} ${x-1} ${y-28}Q${x+4} ${y-31} ${x+6} ${y-26}Q${x+1} ${y-25} ${x+2} ${y-17}z`,'#ffb26b')}
 return ben=[e,X,Y,w,h]}
/** Cần câu trên tay bé, dây và phao. can: dính cá. */
function veCan(c,p,o,t,can){const d=o.be,W_=74,x=p.x+d*13,y=p.y-30,q=calm?0:Math.sin(t*(can?20:2.3)+p.x)*(can?.05:.03)+(can?.16:0),k=can?1:0,n=dauCan('be'),fx=o.px+(k&&!calm?Math.sin(t*22)*3:0),fy=o.py+(k?5:0)+(calm?0:Math.sin(t*2.3+p.x)*1.6);
 const ux=(.35+n.x)*W_,uy=(-.37+n.y)*W_,tx=x+d*(ux*Math.cos(q)-uy*Math.sin(q)),ty=y+ux*Math.sin(q)+uy*Math.cos(q);
 S_(c,`M${tx} ${ty}Q${(tx+fx)/2+d*6} ${(ty+fy)/2+(k?0:24)} ${fx} ${fy-4}`,'#ffffffdd',1.5);
 c.save();c.translate(x,y);c.scale(d,1);c.rotate(q);veCanH(c,'be',{x:.35*W_,y:-.37*W_,w:W_,day:false});c.restore();
 const v=calm?.5:(t*(k?1.6:.5)+p.x)%1;c.globalAlpha=1-v;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.ellipse(fx,fy+2,6+Math.max(0,v)*16,2.4+Math.max(0,v)*6,0,0,TAU);c.stroke();c.globalAlpha=1;ell(c,fx,fy,4.6,5.4,'#f0487a');ell(c,fx,fy-3,4.4,3,'#fff')}
function chamThan(c,x,y,t){const b=calm?0:Math.abs(Math.sin(t*3.2))*5;c.save();c.translate(x,y-b);P(c,'M-6 -4H6L0 6z','#f0487a');rr(c,-14,-33,28,31,14,'#f0487a');rr(c,-2.6,-28,5.2,14,2.6,'#fff');ell(c,0,-9.500,3,3,'#fff');c.restore()}
const ANH={};const anhVe=(k,w,h,f)=>ANH[k]??=(()=>{const e=document.createElement('canvas');e.width=w*2;e.height=h*2;const c=e.getContext('2d');c.scale(2,2);f(c);return e.toDataURL()})();
const anhBac=v=>anhVe('bac'+v,150,150,c=>{c.translate(70,138);c.scale(1.02,1.02);veBac(c,1,v)}),anhCan=i=>canAnh(i,72);

/** X.cau: trò câu của cau-ca.js, hoặc hàm trả về nó. */
export function createNguNhan(G,X={}){
 let cua=null,tab=0,xem=null,xinNay=null,xinC=rnd(35,60),soat=0,bao=0,vuiT=0,cauDuoc=0;const dang=new Map,noi=[];
 const D=()=>{if(cua!==G.S){cua=G.S;fixCa(cua);dang.clear();noi.length=0;xinNay=null}return cua.ca},day=()=>D().gio.length>=GIO;
 const luu=v=>{G.save(v);G.ui()},gio=()=>(G.S.t||0)/60;
 const bn=()=>{const b=D().bn;if(b.day!==G.S.day){b.day=G.S.day;b.n=0;b.m={}}return b};
 const trong=()=>G.S.maps?.includes('beach');

 /* ---------- Nhiệm vụ săn cá ---------- */
 const can=q=>q.so,xong=q=>q.da>=q.so,loi=q=>q.t;
 function traNv(q){if(q.nhan||!xong(q))return 0;q.nhan=1;const x=Math.round(q.xu||0);G.S.coins+=x;if(q.xp)G.cap?.them?.(q.xp,'cau');return x}
 function nv(){const d=D();if(d.nv.day!==G.S.day){let x=0;for(const q of d.nv.L)x+=traNv(q);if(x)G.tip(`Bác Vảy gửi thưởng săn cá hôm qua: ${so(x)} xu`);let L=[];try{L=C.nvNgay(G.S.day,null,Math.max(0,d.can))}catch(e){console.warn('nvNgay',e)}d.nv={day:G.S.day,L};if(x)luu()}return d.nv.L}
 const coThuong=()=>D().can>=0&&nv().some(q=>xong(q)&&!q.nhan);

 /* ---------- Mồi câu ---------- */
 const hangNay=()=>{const m=D().moi;if(m.day!==G.S.day){m.day=G.S.day;m.ban=MOI.map(()=>0)}return hangMoi(G.S.day).map((n,i)=>Math.max(0,n-m.ban[i]))};
 function muaMoi(i,n){const m=D().moi,o=MOI[i];if(!o)return false;n=Math.min(n,hangNay()[i]);if(n<1)return false;const x=o.gia*n;if(G.S.coins<x){G.SFX.no();G.tip(`Còn thiếu ${so(x-G.S.coins)} xu`);return false}
  G.S.coins-=x;if(!m.co.some(k=>k>0))m.chon=i;m.co[i]+=n;m.ban[i]+=n;vuiT=4;G.SFX.coin();G.tip(`Mua ${n} ${o.n.toLowerCase()}, đang có ${m.co[i]}`);luu(true);return true}
 /** Cho trò câu (cau-ca.js): xem mồi đang gắn, đổi mồi, cá ăn mất mồi. */
 const moi={get chon(){return D().moi.chon},con:i=>D().moi.co[i]||0,hut:i=>MOI[i]?.hut||1,ten:i=>MOI[i]?.n||'Không mồi',hinh:hinhMoi,
  chonMoi(i){const m=D().moi;m.chon=m.co[i]>0?i:-1;G.save()},
  /** Đổi sang loại kế tiếp đang có, hết vòng là không mồi. Trả về false nếu chưa có mồi nào. */
  ke(){const m=D().moi,L=[-1,...MOI.keys()].filter(i=>i<0||m.co[i]>0);if(L.length<2)return false;m.chon=L[(L.indexOf(m.chon)+1)%L.length];G.save();return true},
  an(i){const m=D().moi;if(!(m.co[i]>0))return;if(!--m.co[i]&&m.chon===i)m.chon=-1;G.save()}};
 /** Sáng ra có sứa thì báo một câu, để không bị lỡ. */
 function baoSua(){const m=D().moi;if(m.bao===G.S.day||D().can<0||G.S.hd>=0||!trong()||gio()<6||gio()>21)return;m.bao=G.S.day;if(hangNay()[3]>0)G.tip(`Hôm nay Bác Vảy có ${MOI[3].n}, lâu lắm mới có một hôm!`)}

 /* ---------- Nhận cá ---------- */
 /** Bỏ cá vào giỏ. Người chơi: đầy GIOX thì đổi lấy con rẻ nhất chưa khoá. idBe: bé câu được, đầy thì không nhận. Trả về {moi, ky, tha} hoặc false. */
 function nhan(ca,hoanhao,idBe){const d=D();if(!ca||!C.CA[ca.id])return false;ca={id:ca.id,co:ca.co||'vua',mau:[...(ca.mau||[])],kg:ca.kg};
  if(idBe&&day())return false;const o=d.so[ca.id],moi=!o,s=d.so[ca.id]??={n:0,max:0,bd:[]},ky=!moi&&ca.kg>s.max;s.n++;s.max=Math.max(s.max,ca.kg||0);for(const b of bienDi(ca))if(!s.bd.includes(b))s.bd.push(b);
  let tha=null;if(d.gio.length>=GIOX){let k=-1;d.gio.forEach((c,i)=>{if(!c.k&&(k<0||giaCa(c)<giaCa(d.gio[k])))k=i});if(k<0||giaCa(d.gio[k])>=giaCa(ca))tha=ca;else{tha=d.gio[k];d.gio.splice(k,1);d.gio.push(ca)}G.tip(`Giỏ chật cứng nên đã thả ${tenDai(tha).toLowerCase()}. Bán bớt cho Bác Vảy nhé`)}else{d.gio.push(ca);if(day()&&!idBe)G.tip(`Giỏ có ${d.gio.length}/${GIO} con, đầy rồi. Bán bớt cho Bác Vảy nhé`)}
  if(!idBe){let x=0;for(const q of nv())if(!xong(q)&&C.khop(q,ca)){q.da++;if(xong(q)){q.xong=true;x++}}if(x)G.tip('Xong nhiệm vụ săn cá! Tới Bác Vảy nhận thưởng');cauDuoc++;const n=C.xpCa(ca,!!hoanhao);if(n)G.cap?.them?.(n,'cau')}
  luu(true);return{moi,ky,tha}}

 /* ---------- Bé xin cần ---------- */
 const giaBe=(i=0)=>CANB()[i]?.gia??0,thich=id=>!!THICH[id],coCan=id=>D().be[id]>0;
 let nhin=null;const trongKhung=p=>G.house?.on||!nhin||p.x>nhin[0]+50&&p.x<nhin[0]+nhin[2]-50&&p.y>nhin[1]+190&&p.y<nhin[1]+nhin[3]-90;
 const thay=p=>G.house?.on?p.s.m==='house'&&p.s.r===G.room:p.s.m===G.S.map||!!(G.TG?.KH[G.S.map]&&G.TG.KH[p.s.m]);
 const cheMan=()=>!!document.querySelector('dialog[open]');
 function tickXin(dt){const d=D();if(xinNay){if(cheMan())return;const p=G.pets.find(p=>p.id===xinNay.id);if((xinNay.t-=dt)<0||!p||coCan(xinNay.id))xinNay=null;else if(['idle','happy'].includes(p.st))p.wait=Math.max(p.wait,1);return}
  if(d.can<0||G.S.hd>=0||(xinC-=dt)>0)return;xinC=12;if(cheMan())return;if(d.xin.day!==G.S.day)d.xin={day:G.S.day,L:[]};if(d.xin.L.length>=3)return;
  const L=G.pets.filter(p=>thich(p.id)&&!coCan(p.id)&&!d.xin.L.includes(p.id)&&thay(p)&&trongKhung(p)&&(['idle','happy'].includes(p.st)||p.st==='move'&&!p.then)&&!p.job&&!p.wish&&!p.duo&&!p.ask&&!p.sk&&!p.outing&&!G.hid(p.id));if(!L.length)return;
  const p=pick(L);d.xin.L.push(p.id);xinNay={id:p.id,t:45};xinC=rnd(110,220);p.L=null;G.go(p,'idle',4);G.talk(p,`Mua cho mình cần câu nha, ${so(giaBe())} xu!`)}
 /** Đang hiện bong bóng xin. 3,2 giây đầu là lúc bé nói lời xin kèm giá, chưa hiện. */
 const xin=p=>xinNay?.id===p.id&&xinNay.t<41.8;
 /** Bong bóng xin cần trên đầu bé: hình cần và giá. sp: khoảng ngang được vẽ. Trả về khung để bấm. */
 function veXin(c,p,x,y,sp,t){const b=calm?0:Math.sin(t*3+x)*2,h=y-6+b,q=cl(x,sp[0]+44,Math.max(sp[0]+44,sp[1]-44));c.save();P(c,`M${x-7} ${h-9}H${x+7}L${x} ${h+1}z`,'#fff');rr(c,q-42,h-62,84,54,16,'#ffc93c');rr(c,q-39,h-59,78,48,14,'#fff');veCanH(c,'be',{x:q-18,y:h-35,w:44});G.ic('coin',q+17,h-44,20);c.fillStyle='#14381f';c.font='800 15px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(so(giaBe()),q+18,h-24);c.restore();return[q-44,h-64,88,68]}
 /** Mua cần cho bé. Trả về true nếu mua được. */
 function mua(id){const d=D(),i=d.be[id]||0,o=CANB()[i],p=G.pets.find(p=>p.id===id);if(!o||!thich(id))return false;if(G.S.coins<o.gia){G.SFX.no();G.tip(`Cần câu cho ${G.name(id)} giá ${so(o.gia)} xu, còn thiếu ${so(o.gia-G.S.coins)} xu`);return false}
  G.S.coins-=o.gia;d.be[id]=i+1;if(xinNay?.id===id)xinNay=null;G.SFX.up();G.tip(`Đã mua ${o.n.toLowerCase()} cho ${G.name(id)}. Lúc rảnh bé sẽ tự ra bến câu`);
  if(p){p.ccau=rnd(6,20);if(['idle','move','happy','pat'].includes(p.st)&&!p.job&&!dang.has(id)&&!['market','resto'].includes(p.s.m)&&!p.outing){p.then=null;p.L=null;G.go(p,'happy',2.4)}G.talk(p,pick(['Có cần câu rồi, cảm ơn nha!','Thích quá đi! Mình ra bến liền!','Mình sẽ câu con thật to!']));G.say(p,'heart');G.say(p,'heart');G.gain(p,2,25);G.love(p,4);G.cheer(p,8);G.voice(id,'joy')}luu(true);return true}
 const xinTrung=p=>{if(!xin(p))return false;mua(p.id);return true};

 /* ---------- Bé tự câu ---------- */
 const ban=p=>!!(G.viec?.cua?.(p.id)&&G.viec.gio?.()!==false),khoe=p=>p.s.s[0]>40&&p.s.s[3]>30&&p.s.s[1]>24;
 const cho=i=>G.TG.tuong(CHO[i].x,CHO[i].y)?CAT[i]:CHO[i];
 /** think() gọi khi bé rảnh: trả về true nếu bé đi câu. */
 function beCau(p){const d=D();if(dang.has(p.id)){dang.delete(p.id);p.ccau=30;return false}
  if(!coCan(p.id)||!thich(p.id)||!trong()||G.S.hd>=0||(p.ccau??=rnd(10,60))>0||ban(p)||!khoe(p)||p.job||p.s.c||p.sk||p.ask||['market','resto','house'].includes(p.s.m)||G.night()>.9)return false;
  const b=bn();if(b.n+dang.size>=TRAN||(b.m[p.id]||0)>=TRANBE||dang.size>=CUNG)return false;if(day()){dayBao();return false}if(Math.random()>.3)return false;
  const i=[0,1,2].filter(i=>![...dang.values()].some(v=>v.i===i));if(!i.length)return false;const v={i:pick(i),b:0,t:110,n:Math.random()<.55?1:2};dang.set(p.id,v);const{x,y}=v.o=cho(v.i);G.talk(p,THICH[p.id]);
  const toi=()=>{if(dang.get(p.id)!==v)return G.go(p,'idle',1);G.walk(p,x,y,false,()=>{if(dang.get(p.id)!==v)return;v.b=1;v.t=nhip(d.be[p.id],.45);G.go(p,'pat',6)});p.wait=25};p.s.m==='beach'?toi():G.travel(p,'beach',toi);return true}
 const dayBao=()=>{if(bao>0)return;bao=150;G.tip('Giỏ cá đầy rồi nên các bé nghỉ câu. Bán bớt cho Bác Vảy nhé')};
 function thoi(p,s){dang.delete(p.id);p.ccau=s;if(p.st==='pat')G.go(p,'idle',1)}
 function tickBe(dt){if(bao>0)bao-=dt;for(const p of G.pets)if(p.ccau>0)p.ccau-=dt;for(let i=noi.length;i--;)if((noi[i].t-=dt)<0)noi.splice(i,1);
  for(const[id,v]of dang){const p=G.pets.find(p=>p.id===id);if(!p){dang.delete(id);continue}v.t-=dt;if(!v.b){if(v.t<0||!['move','idle'].includes(p.st)||p.job||p.outing)thoi(p,40);continue}
   if(!['pat','idle','happy'].includes(p.st)||p.z>0||p.s.m!=='beach'||p.job||p.duo){thoi(p,40);continue}if(ban(p)||!khoe(p)){thoi(p,90);continue}
   if(v.nghi>0){if((v.nghi-=dt)<=0){if(v.n<1||bn().n>=TRAN||(bn().m[id]||0)>=TRANBE||day()){if(day())dayBao();thoi(p,nhip(D().be[id],.6));G.go(p,'happy',1.6);continue}v.t=nhip(D().be[id],.45)}continue}
   if(p.st!=='pat')G.go(p,'pat',3);p.wait=Math.max(p.wait,1);p.dir=v.o.be<0?'L':'R';if(v.t<=0)dinh(p,v)}}
 function dinh(p,v){v.n--;v.nghi=3.4;G.gain(p,3,-4);G.gain(p,0,-2);const xem_=thay(p)&&!G.house?.on;
  if(Math.random()<.2){G.noiTai?.hut?.(p);G.go(p,'happy',3.4);p.wait=4;if(xem_)G.talk(p,pick(HUT));return}
  let ca;try{ca=C.quay({can:Math.max(0,(D().be[p.id]||1)-1),luc:rnd(.2,.8),gio:gio(),be:true,R:Math.random})}catch(e){console.warn('quay',e);return}
  const r=nhan(ca,false,p.id);if(!r){dayBao();return}const b=bn();b.n++;b.m[p.id]=(b.m[p.id]||0)+1;b.moi++;G.noiTai?.trung?.(p);G.gain(p,2,14);G.cheer(p,6);G.go(p,'happy',3.4);p.wait=4;
  if(xem_){noi.push({id:p.id,ca,t:3.3});G.talk(p,BAC.indexOf(bacCa(ca.id))>1||ca.mau.length?'Con này xịn lắm nè!':Math.random()<.6&&cauLam(p.id,'cau')||pick(DUOC));G.SFX.splash();if(BAC.indexOf(bacCa(ca.id))>1||ca.mau.length||r.moi)G.tip(`${G.name(p.id)} câu được ${tenDai(ca).toLowerCase()}${r.moi?', loài mới trong sổ!':''}`)}}

 /* ---------- Trên bản đồ ---------- */
 /** Các hình đứng ở bến: [y, hàm vẽ, x0, y0, x1, y1]. K: khung nhìn [x,y,rộng,cao], ngoài khung thì không vẽ. */
 function draws(c,t,K){nhin=K;if(!trong())return[];D();if(K&&(K[0]>800||K[0]+K[2]<360||K[1]>2030||K[1]+K[3]<1550))return[];const L=[[BEN.y0-1,()=>{const[a,x,y,w,h]=benAnh();c.drawImage(a,x,y,w,h)},BEN.x-120,BEN.y0-20,BEN.x+120,BEN.y1+24],[BAC_VAY.y,()=>{c.save();c.translate(BAC_VAY.x,BAC_VAY.y);veBac(c,t,vuiT>0?2:0);c.restore();if(D().can<0||coThuong())chamThan(c,BAC_VAY.x+2,BAC_VAY.y-124,t)},BAC_VAY.x-62,BAC_VAY.y-165,BAC_VAY.x+62,BAC_VAY.y+8]];
  for(const[id,v]of dang){const p=v.b&&!(v.nghi>0)&&G.pets.find(p=>p.id===id);if(p)L.push([p.y+.5,()=>veCan(c,p,v.o,t,v.t<1.5),Math.min(p.x,v.o.px)-10,p.y-100,Math.max(p.x,v.o.px)+10,Math.max(p.y,v.o.py)+10])}
  for(const n of noi){const p=G.pets.find(p=>p.id===n.id);if(p)L.push([99997,()=>{const k=cl((3.3-n.t)*4,0,1),y=p.y-182-(calm?0:Math.sin(t*3)*3);c.save();c.globalAlpha=cl(n.t*2,0,1);ell(c,p.x,y,34*k,28*k,'#ffffffcc');veCa(c,n.ca,{x:p.x,y,w:50*k,t});c.restore()}])}return L}
 const trungBac=(x,y)=>Math.abs(x-BAC_VAY.x)<46&&y<BAC_VAY.y+12&&y>BAC_VAY.y-134;
 /** Bấm trúng bác hoặc mặt bến thì mở bảng. */
 function trung(x,y){if(!trong()||!trungBac(x,y)&&!trenBen(x,y,8))return false;mo();return true}
 function mo(i){D();vuiT=6;tab=i??(coThuong()?3:0);G.SFX.pat();G.open('ngunhan')}
 /** Trò câu đóng lại (thoat): có bắt được cá thì mở ngay mục Bán cá. */
 function ve_(){if(cauDuoc>0){cauDuoc=0;tab=1;G.open('ngunhan')}}
 function tick(dt){D();if(vuiT>0)vuiT-=dt;tickXin(dt);tickBe(dt);if((soat-=dt)<0){soat=2;if(D().can>=0)nv();baoSua()}}

 /* ---------- Bảng ---------- */
 const TAB=['Câu cá','Bán cá','Cần câu','Nhiệm vụ','Sổ cá','Cần cho bé','Mồi câu'],XEPTAB=[0,1,6,2,3,4,5],xu=()=>G.svg('coin');
 const KHOA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4.500" y="10.500" width="15" height="10.500" rx="3" fill="currentColor"/></svg>',MO_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V7a5 5 0 0 1 9.600-2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="4.500" y="10.500" width="15" height="10.500" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
 const chip=(L)=>L.map(k=>`<i class="nn-c nn-b-${k}">${TCO[k]||TMAU[k]}</i>`).join('');
 const dau=(t)=>`<div class="nn-dau"><img src="${anhBac(1)}" alt="Bác Vảy"><p>${t}</p></div>`;
 const LOI=()=>{const d=D(),g=d.gio.length;return[g>=GIO?'Giỏ của cháu đầy ắp rồi. Bán bớt cho bác đã nhé!':G.night()>.5?'Trời tối có mấy loài chỉ ra lúc đêm đấy. Thử xem!':'Biển hôm nay êm lắm. Ra bến thả câu thôi!',g?'Ồ, tươi rói! Con nào muốn giữ thì khoá lại nhé.':'Giỏ trống trơn à? Câu con nào mang đây bác mua hết.','Cần xịn thì cá to mấy cũng kéo nổi.','Mỗi ngày bác cần ba thứ. Phải tự tay cháu câu mới tính nha.',`Cháu đã gặp ${Object.keys(d.so).length} trong ${Object.keys(C.CA).length} loài ở vùng biển này.`,'Bé nào mê câu cá thì sắm cho bé một cây. Rảnh là bé tự ra bến.',hangNay()[3]>0?`Hôm nay bác vớt được ${MOI[3].n.toLowerCase()}, lâu lắm mới có. Mua lẹ kẻo hết!`:'Mồi càng ngon cá hiếm càng dễ ghé. Mỗi ngày bác bày hàng mỗi khác.'][tab]};
 const sao=(n,v,max)=>`<li><span>${n}</span><b><u style="width:${Math.round(cl(v/max,.06,1)*100)}%"></u></b></li>`;
 /** Bốn thanh sức mạnh của cần; trường nào càng nhỏ càng tốt thì đảo lại. */
 const suManh=i=>{const L=C.CAN||[];return[['Thanh giữ cá','thanh'],['Cá cắn nhanh','nhanh'],['May mắn','may'],['Sức kéo','keo']].filter(([,k])=>L.every(o=>Number.isFinite(o[k]))).map(([n,k])=>{const a=L[0][k],z=L[L.length-1][k];return sao(n,a===z?1:.2+.8*(L[i][k]-a)/(z-a),1)}).join('')};
 const chonMoi=()=>{const m=D().moi;return`<div class="nn-mc" role="group" aria-label="Chọn mồi"><span>Mồi</span>${[-1,...MOI.keys()].filter(i=>i<0||m.co[i]>0).map(i=>`<button data-nn="moi" data-i="${i}" aria-pressed="${m.chon===i}">${hinhMoi(i)}${i<0?'Không mồi':`${MOI[i].n} <b>${m.co[i]}</b>`}</button>`).join('')}<button class="mua" data-nn="tab" data-i="6">Mua mồi</button></div>`};
 /** Hiếm trở lên và Sử thi trở lên, tính với cần đang dùng, quăng khá. */
 const phanTram=h=>{const b=C.tiLe({can:Math.max(0,D().can),luc:.67,hut:h}).bac,s=b.epic+b.legendary+b.mythic,p=x=>Math.round(x*100)+'%';return`Hiếm trở lên ${p(b.rare+s)}, Sử thi trở lên ${p(s)}`};
 const V=[
  ()=>{const d=D(),g=d.gio.length,b=bn();if(b.moi)b.moi=0;return`<div class="nn-cau"><img src="${anhCan(d.can)}" alt=""><div><strong>${C.CAN[d.can].n}</strong><span>Giỏ cá ${g}/${GIO}</span><div class="prog"><b style="width:${cl(g/GIO*100,0,100)}%"></b></div></div><button class="buy big" data-nn="cau" ${g>=GIO?'disabled':''}>${g>=GIO?'Giỏ đầy':'Ra bến câu cá'}</button></div>${chonMoi()}<ul class="nn-hd"><li><strong>Quăng:</strong> giữ để lấy lực, thả ra để quăng.</li><li><strong>Lắc:</strong> nút nào hiện lên thì bấm nút đó.</li><li><strong>Kéo:</strong> giữ và thả để cá luôn nằm trong thanh.</li></ul>${Object.keys(d.be).length?`<p class="nn-nho">Hôm nay các bé câu được ${b.n}/${TRAN} con, bỏ chung vào giỏ này.</p>`:''}`},
  ()=>{const d=D(),L=d.gio.map((c,i)=>[c,i,giaCa(c)]).sort((a,b)=>b[2]-a[2]),m=L.filter(l=>!l[0].k),t=m.reduce((a,l)=>a+l[2],0);if(!L.length)return'<p class="nn-trong">Chưa có con cá nào trong giỏ.</p><div class="acts"><button class="buy big" data-nn="tab" data-i="0">Đi câu cá</button></div>';return`<div class="nn-ban"><span>Giỏ ${L.length}/${GIO}${L.length>m.length?`, khoá ${L.length-m.length}`:''}</span><button class="buy big" data-nn="het" ${m.length?'':'disabled'}>Bán ${m.length} con ${xu()}${so(t)}</button></div><div class="nn-l">${L.map(([c,i,g])=>`<div class="nn-t${c.k?' khoa':''}" style="--rc:${MB[bacCa(c.id)]}"><img src="${caAnh(c,96)}" alt=""><strong>${C.CA[c.id].n}</strong><small>${TB[bacCa(c.id)]}, ${kg(c.kg)}</small><div class="nn-cs">${chip(bienDi(c))}</div><div class="nn-n"><button class="buy" data-nn="ban" data-i="${i}" ${c.k?'disabled':''}>${xu()}${so(g)}</button><button class="nn-k" data-nn="khoa" data-i="${i}" aria-pressed="${!!c.k}" aria-label="${c.k?'Mở khoá':'Khoá, không bán'} ${C.CA[c.id].n}">${c.k?KHOA:MO_}</button></div></div>`).join('')}</div>`},
  ()=>{const d=D();return`<div class="nn-cl">${C.CAN.map((o,i)=>`<div class="nn-cc${i===d.can?' dung':''}"><img src="${anhCan(i)}" alt=""><div><strong>${o.n}</strong><small>${o.mo}</small><ul class="nn-sm">${suManh(i)}</ul></div>${i<=d.can?`<span class="nn-co">${i===d.can?'Đang dùng':'Đã có'}</span>`:i===d.can+1?`<button class="buy" data-nn="nang" ${G.S.coins<o.gia?'disabled':''}>${xu()}${so(o.gia)}</button>`:`<span class="nn-gia">${xu()}${so(o.gia)}</span>`}</div>`).join('')}</div>${C.CAN[d.can+1]&&G.S.coins<C.CAN[d.can+1].gia?`<p class="nn-nho">Còn thiếu ${so(C.CAN[d.can+1].gia-G.S.coins)} xu để lên ${C.CAN[d.can+1].n.toLowerCase()}.</p>`:''}`},
  ()=>`<div class="nn-nv">${nv().map((q,i)=>`<div class="nn-q${q.nhan?' roi':''}"><div><strong>${loi(q)}</strong><div class="prog"><b style="width:${cl(q.da/can(q)*100,0,100)}%"></b></div><small>${Math.min(q.da,can(q))}/${can(q)}. Thưởng ${so(q.xu||0)} xu${q.xp?`, ${q.xp} kinh nghiệm`:''}</small></div>${q.nhan?'<span class="nn-co">Đã nhận</span>':`<button class="buy" data-nn="thuong" data-i="${i}" ${xong(q)?'':'disabled'}>${xong(q)?'Nhận thưởng':'Chưa đủ'}</button>`}</div>`).join('')}</div><p class="nn-nho">Sang ngày mới là có nhiệm vụ khác. Thưởng chưa nhận thì bác tự gửi cho cháu.</p>`,
  ()=>{const d=D(),ids=Object.keys(C.CA).sort((a,b)=>BAC.indexOf(bacCa(a))-BAC.indexOf(bacCa(b)));if(xem&&C.CA[xem]){const o=d.so[xem],c=C.CA[xem];return`<button class="buy alt nn-lui" data-nn="xem" data-i="">Về sổ cá</button><div class="nn-ct" style="--rc:${MB[c.b]}"><img src="${caAnh(xem,180,!o)}" alt=""><div><h3>${o?c.n:'Chưa gặp'}</h3>${o?`<p>${c.mo}</p>`:''}<p>${TB[c.b]}${c.khi?c.khi==='dem'?', chỉ ra ban đêm':', chỉ ra ban ngày':''}</p>${o?`<p>Đã bắt ${so(o.n)} con. Nặng nhất ${kg(o.max)}.<br>Giá gốc ${so(c.gia)} xu.</p>`:'<p>Bắt được một con là biết tên.</p>'}</div></div><h3>Biến dị đã gặp</h3><div class="nn-bd">${BD.map(k=>o?.bd.includes(k)?`<div><img src="${caAnh({id:xem,co:'vua',mau:TMAU[k]?[k]:[]},96)}" alt="" class="nn-i-${k}">${TCO[k]||TMAU[k]}</div>`:`<div class="chua"><span>?</span>${TCO[k]||TMAU[k]}</div>`).join('')}</div>`}
   return`<div class="nn-s">${ids.map(id=>{const o=d.so[id],c=C.CA[id];return`<button data-nn="xem" data-i="${id}" style="--rc:${MB[c.b]}" class="${o?'':'chua'}"><img src="${caAnh(id,96,!o)}" alt=""><strong>${o?c.n:'???'}</strong><small>${o?kg(o.max):c.khi==='dem'?'Chỉ ban đêm':c.khi==='ngay'?'Chỉ ban ngày':TB[c.b]}</small>${o?`<em>${o.bd.length}/${BD.length}</em>`:''}</button>`}).join('')}</div>`},
  ()=>{const d=D(),L=CANB(),b=bn(),A=G.pets.filter(p=>thich(p.id)).sort((a,b)=>(d.be[a.id]||0)-(d.be[b.id]||0)),n=G.pets.length-A.length;return`${A.map(p=>{const i=d.be[p.id]||0,o=L[i];return`<div class="row"><div class="pic face" style="${G.face(p.id)}"></div><p><strong>${G.name(p.id)}</strong><br>${i?`${L[i-1].n}. Hôm nay câu ${b.m[p.id]||0}/${TRANBE} con`:'Thích câu cá, chưa có cần'}</p>${o?`<button class="buy" data-nn="be" data-i="${p.id}" ${G.S.coins<o.gia?'disabled':''}>${i?'Nâng ':''}${xu()}${so(o.gia)}</button>`:'<span class="nn-co">Đã có cần</span>'}</div>`}).join('')||'<p class="nn-trong">Chưa có bé nào mê câu cá. Mở thêm hòm để gặp nhé.</p>'}<p class="nn-nho">${n?`${n} bé khác không thích câu cá. `:''}Bé câu thì ít gặp cá hiếm hơn cháu. Cả nhóm tối đa ${TRAN} con mỗi ngày. Bé đang được giao việc thì không bỏ việc đi câu.</p>`},
  ()=>{const m=D().moi,K=hangNay(),co=hangMoi(G.S.day);return`<p class="nn-nho nn-km">Không mồi: ${phanTram(1).toLowerCase()}.</p><div class="nn-cl">${MOI.map((o,i)=>`<div class="nn-cc nn-m${co[i]?'':' vang'}">${hinhMoi(i)}<div><strong>${o.n}</strong>${m.co[i]?` <em>Bạn có ${m.co[i]}</em>`:''}<small>${o.mo}</small><small class="tl">${phanTram(o.hut)}</small></div><div class="nn-mb">${co[i]?`<span>${K[i]?`Hôm nay còn ${K[i]}`:'Đã bán hết'}</span>${K[i]?`<button class="buy" data-nn="mmoi" data-i="${i}" aria-label="Mua ${o.n}, ${o.gia} xu một con" ${G.S.coins<o.gia?'disabled':''}>Mua ${xu()}${o.gia}</button>`:''}`:`<span>Hôm nay không bán</span><small>${o.hiem}</small>`}</div></div>`).join('')}</div><p class="nn-nho">Cá cắn câu là mất một con mồi, sổng cũng mất. Tỉ lệ ở trên tính theo ${C.CAN[Math.max(0,D().can)].n.toLowerCase()} đang dùng. Sang ngày mới bác bày hàng khác.</p>`}];
 function view(v){if(v!=='ngunhan')return null;const d=D();if(d.can<0)return{t:'Bác Vảy, ngư nhân',h:`<div class="nn-tang"><img src="${anhBac(1)}" alt="Bác Vảy, nửa người nửa cá, ngồi trong thùng nước"><div><h3>Chào cháu! Bác là Vảy.</h3><p>Bác nửa người nửa cá, nên bác không nỡ câu họ hàng. Cháu câu giúp bác nhé, con nào bác cũng mua.</p><p>Cầm lấy, bác tặng cháu cây cần đầu tiên.</p><div class="nn-qua"><img src="${anhCan(0)}" alt=""><strong>${C.CAN[0].n}</strong></div><button class="buy big" data-nn="tang">Nhận cần câu</button></div></div>`};
  return{t:'Bác Vảy, ngư nhân',h:`<div class="nn"><nav class="nn-tab" aria-label="Mục">${XEPTAB.map(i=>`<button data-nn="tab" data-i="${i}" aria-pressed="${i===tab}">${TAB[i]}${i===3&&coThuong()?'<b>!</b>':i===1&&d.gio.length?`<b>${d.gio.length}</b>`:''}</button>`).join('')}</nav>${dau(LOI())}${V[tab]()}<p class="nn-vi">Bạn có ${xu()}${so(G.S.coins)}</p></div>`}}
 const ve=()=>{G.redraw();return true};
 function click(q){const k=q.nn;if(!k)return false;const d=D(),i=q.i;
  if(k==='tang'){if(d.can<0){d.can=0;G.SFX.up();G.tip(`Đã nhận ${C.CAN[0].n.toLowerCase()}. Ra bến câu thử nhé`);nv();luu(true)}tab=0;return ve()}
  if(d.can<0)return ve();
  if(k==='tab'){tab=cl(+i||0,0,TAB.length-1);xem=null;G.SFX.pat();return ve()}
  if(k==='xem'){xem=i||null;G.SFX.pat();ve();const g=document.getElementById('dlg');if(g)g.scrollTop=0;return true}
  if(k==='cau'){if(day())return ve();G.closeDlg();const o=typeof X.cau==='function'?X.cau():X.cau;cauDuoc=0;if(o?.mo)o.mo({noi:'bien'});else G.tip('Bến câu đang sửa, quay lại sau nhé');return true}
  if(k==='khoa'){const c=d.gio[i];if(c){if(c.k)delete c.k;else c.k=1;G.SFX.pat();luu()}return ve()}
  if(k==='ban'||k==='het'){const L=k==='het'?d.gio.filter(c=>!c.k):[d.gio[i]].filter(c=>c&&!c.k);if(!L.length)return ve();const x=L.reduce((a,c)=>a+giaCa(c),0);d.gio=d.gio.filter(c=>!L.includes(c));G.S.coins+=x;vuiT=4;G.SFX.coin();G.tip(L.length>1?`Bán ${L.length} con cá được ${so(x)} xu`:`Bán ${tenDai(L[0]).toLowerCase()} được ${so(x)} xu`);luu(true);return ve()}
  if(k==='nang'){const o=C.CAN[d.can+1];if(!o)return ve();if(G.S.coins<o.gia){G.SFX.no();G.tip(`Còn thiếu ${so(o.gia-G.S.coins)} xu`);return true}G.S.coins-=o.gia;d.can++;vuiT=4;G.SFX.up();G.tip(`Đã có ${o.n.toLowerCase()}`);luu(true);return ve()}
  if(k==='thuong'){const o=nv()[i],x=o&&!o.nhan&&xong(o);if(x){const n=traNv(o);vuiT=4;G.SFX.coin();G.tip(`Nhận ${so(n)} xu thưởng săn cá`);luu(true)}return ve()}
  if(k==='moi'){moi.chonMoi(+i);G.SFX.pat();return ve()}
  if(k==='mmoi'){const m=+i,o=MOI[m];if(!o)return true;if(hangNay()[m]===1){muaMoi(m,1);return ve()}G.hoiMua({ve:'ngunhan',mua:n=>muaMoi(m,n),mon:()=>({n:o.n,gia:o.gia,con:hangNay()[m],hinh:hinhMoi(m),o:'Hôm nay',dv:'con'})});return true}
  if(k==='be'){mua(i);return ve()}return true}
 return{moi,tick,view,click,draws,trung,mo,nhan,cauXong:ve_,beCau,xin,veXin,xinTrung,mua,can:()=>D().can,day,dangCau:id=>dang.has(id),reset(){cua=null;dang.clear();noi.length=0;xinNay=null;xinC=rnd(35,60);tab=0;xem=null}}}
