// CÔNG TRÌNH NÔNG TRẠI: giếng tưới tự động, bảng đơn hàng, thêm chỗ làm. Thay bốn nâng cấp cũ và giỏ gom xu.
// Lưu ở S.ct {gieng: cấp 0..3, them: {idViệc: số chỗ mua thêm}, don: {day, doi: ngày đã đổi đơn, xong: tổng đơn đã giao, L: [3 đơn]}, hoan: xu vừa hoàn, chờ báo}
// Một đơn: {ai: số thứ tự người đặt, c: cỡ 0..2, m: [{l:'n' nông sản | 'm' món | 'c' cá, k, n}], xu, a, b: bao phân, xp, be: idBé bản trùng hoặc '', han: ngày cuối, loi: câu nhắn, x: 1 là đã giao}
import {CROPS,TREES,ALL,water,waterTree} from './crops.js?v=1226154955';
import {INGR,DISH} from './cook.js?v=1226154955';
import {CA,gia as giaCa} from './ca.js?v=1226154955';
import {goods} from './market.js?v=1226154955';
import {capCua} from './nong.js?v=1226154955';
import {known} from './quan-them.js?v=1226154955';
/* PETS (pets.js) là biến chung của trang, không phải module */

/* ---------- Con số ---------- */
/* Theo nguon/_gameplay/kinh-te-v22.md */
/** Giếng: [giá, số ô ruộng, số cây]. Cứ NHIP giây tưới một lượt. */
export const GIENG=[[0,0,0],[400,12,3],[1200,24,8],[3000,48,15]],NHIP=30;
/** Chỗ làm mua thêm, chỉ cho nơi kiếm xu: [tên, khu phải mở, giá từng chỗ, hình]. */
const CHO=[600,1500];
export const THEM={ruong:['Ruộng','',CHO,'can'],cay:['Vườn cây','orchard',CHO,'apple'],bien:['Bãi biển','',CHO,'fish'],sap:['Sạp bán nông sản','',CHO,'carrot'],dua:['Trường đua','track',CHO,'ball'],suoi:['Suối nước nóng','onsen',CHO,'drop']};
/** Đơn trả gấp mấy lần giá bán thẳng; thấp hơn giá mua ở chợ (1,4 lần) nên mua về nộp không lời. */
export const TRA=1.35;
/** Giá trị hàng nhắm tới của một đơn theo cấp người chơi và cỡ đơn. */
export const nham=(lv,c)=>Math.min(250,(40+15*lv)*[.6,1,1.4][c]);
export const XP=20,HIEM=.04,XUMAX=2000; // kinh nghiệm mỗi đơn; tỉ lệ kèm bản trùng
const NGHIEP={common:45,rare:28,epic:16,legendary:8,mythic:2.5,secret:.5}; // bậc của bản trùng; Độc nhất không ra
const MUON=9*60; // sau 9 giờ thì đơn mới có hạn tới hết ngày mai, để luôn kịp một phiên chợ
const BAC={common:'bất kỳ',rare:'bậc Hiếm trở lên'},THU=['common','rare','epic','legendary','mythic'];
const HOAN=220;

/* ---------- Người đặt hàng ---------- */
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const mat=(y=36,k='#3a2a22')=>E(24,y,2.8,3.6,k)+E(40,y,2.8,3.6,k)+E(25,y-1.2,1,1.2,'#fff')+E(41,y-1.2,1,1.2,'#fff')+E(18.5,y+6,3.6,2.2,'#ff8fa055')+E(45.5,y+6,3.6,2.2,'#ff8fa055');
const than=(f,g)=>P('M10 66q2-15 22-15t22 15z',f)+P('M25 52q7 6 14 0l-1.500-2h-11z',g);
/** Mỗi người: tên, nền, hình, câu đặt hàng theo loại (n nông sản, m món, c cá), câu cảm ơn. {x} là món hàng. */
export const KHACH=[
 {ten:'Bà Tư Rùa',nen:'#dff0c9',ve:than('#5f9f5a','#ffe9b8')+E(32,34,17,16,'#a9cf7a')+P('M14 27q3-15 18-15t18 15q-18-7-36 0z','#e9c46a')+P('M10 28q22-9 44 0-22-4-44 0z','#c99a3a')+mat(36)+L('M27 44q5 4 10 0','#4f6b35')+E(24,36,5.6,5.6,'none')+`<g fill="none" stroke="#8a6a3a" stroke-width="1.600"><circle cx="24" cy="36" r="6"/><circle cx="40" cy="36" r="6"/><path d="M30 36h4"/></g>`,
  n:'Bà đi chợ từ hôm qua mà giờ mới tới cổng. Thôi cháu để bà {x} nhé.',m:'Răng bà yếu rồi nhưng thèm {x} lắm cháu ơi.',c:'Bà đi câu mà con cá nào cũng bơi nhanh hơn bà. Bán bà {x} nghen.',o:'Cháu ngoan quá. Mai bà ghé, chắc mốt tới nơi.'},
 {ten:'Gấu Bột',nen:'#ffe6cc',ve:E(17,20,7,7,'#9a6236')+E(47,20,7,7,'#9a6236')+E(17,20,3.6,3.6,'#e0ae7c')+E(47,20,3.6,3.6,'#e0ae7c')+than('#fff','#f0487a')+E(32,35,18.5,17,'#b87a48')+E(32,42,8.5,6.5,'#f0d2ac')+mat(34)+E(32,39.500,3,2.1,'#4a2c1a')+L('M29 44q3 2.500 6 0','#4a2c1a',2)+P('M18 18q-4-11 6-11 8-7 16 0 10 0 6 11-14-5-28 0z','#fff','stroke="#e3d8c8" stroke-width="1.500"'),
  n:'Tiệm bánh hết sạch nguyên liệu, mà bụng gấu cũng hết sạch bánh. Cần {x} gấp!',m:'Nghe nói nhà bạn làm {x} ngon hơn tiệm mình. Mình không tin, cho mình thử.',c:'Mình định làm bánh hình cá, mà quên mất cá trông ra sao. Cho mình {x}.',o:'Tuyệt! Mình hứa chỉ ăn thử một miếng thôi. Hai miếng.'},
 {ten:'Cô giáo Cú',nen:'#dfe6fb',ve:than('#5c6bb0','#fff')+P('M13 14q9 3 12 8h14q3-5 12-8-1 9-2 12 3 24-17 25-20-1-17-25-1-3-2-12z','#8f76b8')+E(24,34,8.6,9,'#f6ecd8')+E(40,34,8.6,9,'#f6ecd8')+mat(34)+P('M29 39h6l-3 5.500z','#f0a02e')+L('M14 30h4M46 30h4','#5c4a80',2),
  n:'Hôm nay lớp học đếm. Cô cần {x}, đếm xong cả lớp ăn luôn.',m:'Bạn nào làm bài tốt cô thưởng {x}. Cả lớp tự nhiên giỏi hẳn.',c:'Tiết sinh học cần {x}. Cô hứa cho cá điểm mười.',o:'Đúng số lượng, sạch sẽ, giao sớm. Mười điểm!'},
 {ten:'Thỏ Tốc Hành',nen:'#ffe0ea',ve:P('M20 24Q10 2 19 3t9 19zM44 24Q54 2 45 3t-9 19z','#f4f0f2')+P('M21 20q-5-13-2-13t6 13zM43 20q5-13 2-13t-6 13z','#ffb3c6')+than('#3f7fd0','#ffd23c')+E(32,36,17.5,15.5,'#fbf8f9')+mat(35)+P('M29.500 40h5l-2.500 2.600z','#f0708f')+L('M27 45q2.500 2 5-1.500 2.500 3.500 5 1.500','#8a5a68',1.8)+P('M15 25q17-13 34 0l-1 4q-16-9-32 0z','#3f7fd0')+P('M29 18h6v5h-6z','#ffd23c'),
  n:'Nhanh nhanh nhanh! Cần {x}! Vừa chạy vừa nhai được luôn!',m:'Mình giao hàng cả ngày mà chưa ai giao cho mình {x} hết.',c:'Khách đặt {x}, mình lỡ hứa có trong năm phút. Năm phút trước rồi.',o:'Nhận rồi! Đi đây! Ủa quên cảm ơn! Cảm ơn!'},
 {ten:'Mèo Lười',nen:'#ffeec2',ve:P('M14 32L15 11l13 9zM50 32L49 11l-13 9z','#f0a148')+P('M17.500 24l.500-8 6 5zM46.500 24l-.500-8-6 5z','#ffd0b0')+than('#e2574c','#fff')+E(32,35,18.5,16,'#f7b45c')+L('M32 20v6M26 21l1.500 5M38 21l-1.500 5','#d9822b',2.6)+L('M20 35q4 3 8 0M36 35q4 3 8 0','#3a2a22',2.4)+E(18,41,3.4,2,'#ff8fa066')+E(46,41,3.4,2,'#ff8fa066')+P('M30 39h4l-2 2.400z','#e0607a')+L('M27 44q2.500 2 5-1.500 2.500 3.500 5 1.500','#8a4a22',1.8)+L('M9 38l8 1M9 43l8-1M55 38l-8 1M55 43l-8-1','#fff',1.4),
  n:'Mình định tự trồng, mà nằm xuống một cái là hết ngày. Cho mình {x} nha.',m:'Bếp cách giường tận ba bước chân. Xa quá, bạn nấu {x} giùm mình.',c:'Cá ơi cá, tự bơi vào bụng mình đi. Không thì cho mình {x} cũng được.',o:'Để đó đi, lát mình dậy ăn. Zzz.'},
 {ten:'Cáo Thợ May',nen:'#e4f3ee',ve:P('M12 32L12 9l15 12zM52 32L52 9 37 21z','#e2682f')+P('M16 23l0-7 6 5zM48 23l0-7-6 5z','#5a2f1c')+than('#2f8f83','#ffe08a')+P('M12 30q4-13 20-13t20 13q0 13-20 22-20-9-20-22z','#f07f3c')+P('M12 32q9 1 14 8l6 12q-19-8-20-20zM52 32q-9 1-14 8l-6 12q19-8 20-20z','#fff4e6')+mat(33)+E(32,46,3,2.3,'#3a2320')+P('M44 15q6-6 9 0-1 6-9 6-3-3 0-6z','#f0487a')+E(46.500,18,2,2,'#ffd0de'),
  n:'Mình may áo hình củ quả mà không có mẫu. Gửi mình {x} để ngắm, ngắm xong mới ăn.',m:'Khâu cả đêm hoa hết mắt. Có {x} là mình khâu tiếp được ba cái áo.',c:'Vảy cá lấp lánh quá, mình muốn học theo. Cho mình {x} nhé.',o:'Đẹp lắm! Mai mốt rách túi áo cứ tới đây.'},
 {ten:'Ếch Nhạc Sĩ',nen:'#d8f0f5',ve:E(20,20,8.5,8.5,'#6cbf55')+E(44,20,8.5,8.5,'#6cbf55')+than('#7a4ab0','#fff')+E(32,37,20,14.5,'#7fce63')+E(20,19.500,5.4,5.6,'#fff')+E(44,19.500,5.4,5.6,'#fff')+E(21,20,2.8,3.4,'#2b2320')+E(43,20,2.8,3.4,'#2b2320')+L('M19 39q13 9 26 0','#2f6b2c',2.6)+E(16,37,3.4,2.2,'#ff8fa088')+E(48,37,3.4,2.2,'#ff8fa088')+P('M27 51l-6-3v7zM37 51l6-3v7z','#f0487a')+E(32,51.500,3,2.8,'#c9305c'),
  n:'Ộp! Bài hát mới tên là "Thiếu {x}". Buồn lắm, cứu mình với.',m:'Bụng mình kêu to hơn đàn rồi. Có {x} là yên ngay.',c:'Mình với cá là hàng xóm cũ. Nhưng mà {x} thì, ộp, đói quá.',o:'Ộp ộp! Tặng bạn một nốt cao thật cao!'},
 {ten:'Vịt Du Lịch',nen:'#e8f5d2',ve:than('#f0a02e','#e2574c')+E(32,33,17,16.5,'#ffe15c')+P('M30 17q-3-8 3-9-1 4 3 4-1 3-3 5z','#ffe15c')+mat(31)+P('M21 38q11-5 22 0 1 5-11 5.500T21 38z','#f58a2a')+L('M22 39.500q10 2 20 0','#c9621a',1.6)+P('M12 24q20-9 40 0 1-4-6-5-1-9-14-9t-14 9q-7 1-6 5z','#4d9fd6')+P('M18 19.500q14-5 28 0l.300 2.800q-14-5-28.600 0z','#fff'),
  n:'Mình đi vòng quanh thế giới, mới tới đầu ngõ thì đói. Có {x} không bạn?',m:'Sách du lịch ghi: tới đây phải ăn {x}. Trang đó mình tự viết.',c:'Quà lưu niệm mình muốn là {x}. Miễn đừng rủ mình bơi.',o:'Chuyến này đáng năm sao! Tạm biệt, mai mình lại đi ngang.'}];
export const chanDung=i=>{const k=KHACH[i]||KHACH[0];return`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${k.nen}"/>${k.ve}</svg>`};
const HG=`<svg class="i" viewBox="0 0 32 32" aria-hidden="true">${P('M4 12L16 3l12 9z','#e2574c')+L('M8 12v8M24 12v8','#7a451c',3)+P('M5 19h22v8q-11 5-22 0z','#a9b3bd')+E(16,19,11,3.4,'#dfe6ec')+E(16,19,8,2.2,'#3f9fd6')+L('M16 8v6','#c98a45',1.8)+P('M13 13h6l-1 4h-4z','#c98a45')}</svg>`;
const HB=`<svg class="i" viewBox="0 0 32 32" aria-hidden="true">${L('M7 10v20M25 10v20','#7a451c',3)+P('M3 8h26v16H3z','#c98a45')+P('M1 9l15-7 15 7-2 3H3z','#8a5523')+P('M6 13h6v8H6zM13.500 12h6v8h-6zM21 13h5v8h-5z','#fff')+L('M8 16h2M15.500 15h2M23 16h1.500','#f0487a',2)}</svg>`;
const HC=`<svg class="i" viewBox="0 0 32 32" aria-hidden="true">${E(12,11,5.5,5.5,'#ffb35c')+P('M2 28q0-11 10-11t10 11z','#4f9e3c')+L('M25 8v12M19 14h12','#f0487a',4)}</svg>`;

/* ---------- Luật, không đụng DOM ---------- */
const so=(v,a,b,d=0)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.floor(+v))):d;
/** Gọi trong start0, TRƯỚC lonVang. Lần đầu: hoàn xu giỏ gom xu. Bốn trang trí cũ thành có sẵn cho mọi người, giữ nguyên tác dụng. */
export function fixCongTrinh(S){
 S.up??={};if(!S.ct||typeof S.ct!=='object'||Array.isArray(S.ct)){S.ct={};if(S.up.magnet){S.coins=(+S.coins||0)+HOAN;S.ct.hoan=HOAN}}
 delete S.up.magnet;for(const k of['soap','flowers','lamp','tree'])S.up[k]=1;
 const c=S.ct;c.gieng=so(c.gieng,0,GIENG.length-1);const t=c.them&&typeof c.them==='object'?c.them:{};c.them={};for(const k in THEM){const n=so(t[k],0,THEM[k][2].length);if(n)c.them[k]=n}
 const d=c.don&&typeof c.don==='object'?c.don:{};c.don={day:so(d.day,0,1e9),doi:so(d.doi,0,1e9),xong:so(d.xong,0,1e9),L:(Array.isArray(d.L)?d.L:[]).filter(o=>tot(o,S.day)).slice(0,3)};
 if(c.don.day>S.day)c.don.day=0;if(c.don.doi>S.day)c.don.doi=0}
const HANG={n:ALL,m:DISH,c:BAC},duong=v=>Number.isFinite(v)&&v>=0;
function tot(o,day){return!!o&&!!KHACH[o.ai]&&[0,1,2].includes(o.c)&&Array.isArray(o.m)&&o.m.length>0&&o.m.length<3&&o.m.every(x=>x&&Object.hasOwn(HANG,x.l)&&Object.hasOwn(HANG[x.l],x.k)&&Number.isInteger(x.n)&&x.n>0&&x.n<500)&&[o.xu,o.a,o.b,o.xp,o.han].every(duong)&&o.xu<=XUMAX&&o.a<=9&&o.b<=9&&o.xp<=99&&o.han<=(+day||0)+1&&(!o.be||Object.hasOwn(PETS,o.be))}
/** Giếng tưới những ô, những cây đầu tiên đang khô. Chỉ tưới: cỏ, sâu, gốc khô vẫn phải làm tay. Trả về [chỉ số ruộng, chỉ số cây] vừa tưới. */
export function tuoiGieng(S){const g=GIENG[S.ct?.gieng||0],a=[],b=[];if(!g[1])return[a,b];
 for(let i=0;i<Math.min(g[1],S.plots.length);i++)if(water(S.plots[i]))a.push(i);for(let i=0;i<Math.min(g[2],S.trees.length);i++)if(waterTree(S.trees[i]))b.push(i);return[a,b]}
/** Đang có bao nhiêu món này trong nhà. */
const ton=(S,x)=>x.l==='m'?S.food[x.k]||0:x.l==='c'?hopCa(S,x.k).length:x.k==='carrot'?S.food.carrot||0:S.store?.[x.k]||0;
/** Cá trong giỏ hợp với bậc cần, con rẻ nhất đứng trước để không mất con quý. */
function hopCa(S,b){const q=THU.indexOf(b);return(S.ca?.gio||[]).filter(f=>CA[f?.id]&&THU.indexOf(CA[f.id].b)>=q).sort((a,b)=>giaCa(a)-giaCa(b))}
const giaMon=k=>Math.round(Object.entries(DISH[k].need).reduce((a,[i,n])=>a+(INGR[i]?.price??ALL[i]?.sell??4)*n,0)*1.5+(DISH[k].hid?16:6)); // cùng công thức priceOf trong quan.js
const giaBac=b=>{const L=Object.values(CA).filter(f=>f.b===b);return L.length?L.reduce((a,f)=>a+f.gia,0)/L.length:8};
/** Giá bán thẳng một cái. giaQuan: hàm giá thật của quán, tính cả sao món. */
export const giaTri=(x,giaQuan)=>x.l==='n'?ALL[x.k].sell:x.l==='m'?Math.max(giaMon(x.k),giaQuan?.(x.k)||0):giaBac(x.k);

/** Kho tính trước khi ra đơn: phần các đơn đang treo đã cần thì trừ ra, xu mua thêm cũng trừ dần, để các đơn không giành nhau. */
function kho(S,cap,khac,han){
 const con={},ngay=goods(han,'grocer').filter(g=>g.key[0]==='i').map(g=>({k:g.key.slice(2),price:g.price,max:g.max}));let xu=+S.coins||0,o=S.plots.length;
 const co=k=>con[k]??=k==='carrot'?S.food.carrot||0:S.store?.[k]||0,hat={...S.seeds};
 /** Lo đủ n cái k: lấy trong kho, thiếu thì trồng, hái, hoặc mua ở phiên chợ tới. Không lo nổi thì trả về false. */
 const lo=(k,n)=>{const a=Math.min(co(k),n);con[k]-=a;n-=a;if(!n)return true;
  if(CROPS[k]){const u=Math.ceil(n/CROPS[k].yield);if(CROPS[k].lv>cap||u>o)return false;const h=Math.min(hat[k]||0,u),t=(u-h)*CROPS[k].seed;if(t>xu)return false;hat[k]=(hat[k]||0)-h;xu-=t;o-=u;return true}
  if(TREES[k])return S.maps?.includes('orchard')&&n<=6*(S.trees||[]).filter(t=>t.k===k).length;
  const g=ngay.find(g=>g.k===k);if(!g||n>g.max||n*g.price>xu)return false;xu-=n*g.price;return true};
 const thu=x=>{if(x.l==='n')return lo(x.k,x.n);if(x.l==='c')return ton(S,x)>=x.n||x.k==='common'&&(S.ca?.can??-1)>=0||x.k==='rare'&&(S.ca?.can??-1)>=1;
  const a=Math.min(con['m:'+x.k]??=S.food[x.k]||0,x.n);con['m:'+x.k]-=a;const n=x.n-a;return!n||known(S,x.k)&&Object.entries(DISH[x.k].need).every(([k,m])=>lo(k,m*n))};
 /** Thử trọn một đơn; không được thì trả kho về như cũ. */
 const giu=m=>{const c={...con},h={...hat},x=xu,q=o;if(m.every(thu))return true;for(const k in con)delete con[k];Object.assign(con,c);for(const k in hat)delete hat[k];Object.assign(hat,h);xu=x;o=q;return false};
 for(const d of khac)if(!d.x)giu(d.m);return{giu}}
/** Đơn này người chơi có làm nổi không, cạnh các đơn khac. */
export const lamDuoc=(S,m,cap,khac=[],han=S.day)=>kho(S,cap,khac,han).giu(m);
/** Ra một đơn mới cỡ c (0 nhỏ, 1 vừa, 2 lớn), làm được, không trùng hàng và người với các đơn khac. */
export function taoDon(S,{c=0,khac=[],cap=capCua(S.nong?.xp||0),lv=1,R=Math.random,giaQuan}={}){
 const han=S.t>MUON?S.day+1:S.day,nua=Math.max(2,Math.floor(S.plots.length/2)),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],T=nham(lv,c),K=kho(S,cap,khac,han),da=new Set(khac.flatMap(o=>o.m.map(x=>x.l+x.k)));
 /* giống mới mở được đòi nhiều hơn giống đã quen */
 const giong=Object.keys(CROPS).filter(k=>CROPS[k].lv<=cap).flatMap(k=>Array(cap-CROPS[k].lv<4?3:1).fill(k)),qua=S.maps?.includes('orchard')?Object.keys(TREES).filter(k=>S.trees?.some(t=>t.k===k)):[];
 const rau=v=>{const cay=qua.length&&R()<.25,k=pick(cay?qua:giong),n=Math.round(v/ALL[k].sell*(.85+R()*.3));return{l:'n',k,n:Math.max(1,Math.min(n,cay?6*S.trees.filter(t=>t.k===k).length:CROPS[k].yield*[Math.ceil(nua/2),nua,nua][c]))}};
 const mon=()=>({l:'m',k:pick(Object.keys(DISH).filter(k=>known(S,k))),n:1}),ca=()=>{const h=c>0&&R()<.4;return{l:'c',k:h?'rare':'common',n:h?c:[2,3,5][c]}};
 const coCa=khac.some(o=>o.m[0].l==='c');let m=null;for(let i=0;i<90&&!m;i++){const q=R(),hai=c===2&&R()<.6,x=q<.55?rau(hai?T/2:T):q<.84?mon():ca(),L=[x];if(x.l==='m'?c>0:hai&&x.l==='n'){const y=rau(x.l==='m'?Math.max(12,T-giaMon(x.k)):T/2);if(y.k!==x.k)L.push(y)}
  if(L.some(x=>da.has(x.l+x.k)||x.l==='c'&&coCa))continue;if(K.giu(L))m=L}
 /* mới chơi, ít giống, ít xu: đòi ít đi, cho trùng hàng với đơn khác nếu hết cách */
 for(const trung of[false,true])for(const u of[c+1,1,.5])for(const k of new Set(giong)){const x={l:'n',k,n:Math.ceil(CROPS[k].yield*u)};if(!m&&(trung||!da.has('n'+k))&&K.giu([x]))m=[x]}
 m??=[{l:'n',k:'carrot',n:2+c*2}]; // hết cả hạt lẫn xu: vài củ cà rốt, các bé cũng trồng ra được
 const ai=pick(KHACH.map((_,i)=>i).filter(i=>!khac.some(o=>o.ai===i))),xu=Math.min(XUMAX,Math.ceil(m.reduce((a,x)=>a+giaTri(x,giaQuan)*x.n,0)*TRA/5)*5);
 let be='';if(R()<HIEM){const D=[...S.pets,...(S.g?.rest||[])].map(p=>p.id).filter(i=>NGHIEP[PETS[i]?.r]),W=D.reduce((a,i)=>a+NGHIEP[PETS[i].r],0);let r=R()*W;for(const i of D)if((r-=NGHIEP[PETS[i].r])<=0){be=i;break}}
 return{ai,c,m,xu,a:1+c-(c===2?1:0),b:c===2?1:0,xp:XP,be,han,x:0}}
/** Sang ngày: bỏ đơn đã giao và đơn hết hạn, ra đơn mới cho đủ ba cỡ. Trả về true nếu có đổi. */
export function sangNgay(S,o={}){const d=S.ct.don;if(d.day===S.day&&d.L.length===3)return false;
 d.L=d.day===S.day?d.L:d.L.filter(o=>!o.x&&o.han>=S.day);for(const c of[0,1,2])if(!d.L.some(o=>o.c===c))d.L.push(taoDon(S,{...o,c,khac:d.L}));d.L.sort((a,b)=>a.c-b.c);d.L.length=3;d.day=S.day;return true}
export const giaoDuoc=(S,o)=>!!o&&!o.x&&o.m.every(x=>ton(S,x)>=x.n);
/** Trừ hàng trong nhà. Gọi sau khi giaoDuoc trả true. */
function truHang(S,o){for(const x of o.m){if(x.l==='m')S.food[x.k]-=x.n;else if(x.l==='n'){if(x.k==='carrot')S.food.carrot-=x.n;else S.store[x.k]-=x.n}else{const D=new Set(hopCa(S,x.k).slice(0,x.n));S.ca.gio=S.ca.gio.filter(f=>!D.has(f))}}}

/* ---------- Trong game ---------- */
export const BANG={x:1566,y:984},GI={x:1674,y:826}; // chân bảng đơn, chân giếng, toạ độ thế giới
export function createCongTrinh(G){
 const S=()=>G.S,ct=()=>S().ct,cap=()=>G.nong?.cap?.()??capCua(S().nong?.xp||0),giaQuan=k=>G.resto?.price?.(k)||0,moi=()=>({cap:cap(),lv:+G.cap?.lv?.()||1,giaQuan});
 const ten=x=>x.l==='n'?`${x.n} ${ALL[x.k].n.toLowerCase()}`:x.l==='m'?`${x.n} phần ${DISH[x.k].n.toLowerCase()}`:`${x.n} con cá ${BAC[x.k]}`,ngan=x=>x.l==='n'?ALL[x.k].n:x.l==='m'?DISH[x.k].n:'Cá '+BAC[x.k];
 const xuS=n=>`${G.svg('coin')}${n}`,nut=(d,t,off,cls='buy')=>`<button class="${cls}" data-ct="${d}" ${off?'disabled':''}>${t}</button>`,hang1=(h,t,d,b)=>`<div class="row"><div class="pic">${h}</div><p><strong>${t}</strong><br>${d}</p>${b}</div>`;
 let nhip=0,demT=0,san=0,duL=[]; // san: số đơn giao được, duL: từng đơn; tính lại mỗi giây cho nhẹ
 const soGiao=()=>san=(duL=ct().don.L.map(o=>giaoDuoc(S(),o))).filter(Boolean).length;
 const khoaKhu=k=>THEM[k][1]&&!S().maps.includes(THEM[k][1]);

 /* Cửa hàng */
 function giengRow(){const g=ct().gieng,a=GIENG[g],b=GIENG[g+1];return hang1(HG,g?`Giếng tưới, cấp ${g}`:'Giếng tưới tự động',`${g?`Đang tự tưới ${a[1]} ô ruộng, ${a[2]} cây. `:'Tự tưới, khỏi xách nước. '}${b?`${g?`Cấp ${g+1}: `:'Cấp 1: '}${b[1]} ô, ${b[2]} cây.`:'Cỏ và sâu vẫn cần bạn.'}`,b?nut('gieng',xuS(b[0]),S().coins<b[0]):nut('','Đủ cấp',true))}
 function hang(){const n=soGiao(),L=ct().don.L,x=L.filter(o=>o.x).length,m=Object.values(ct().them).reduce((a,b)=>a+b,0);
  return giengRow()+hang1(HB,'Bảng đơn hàng',x===3?'Hôm nay giao hết rồi, mai có đơn mới.':`Hôm nay đã giao ${x} trên 3 đơn.${n?` <b class="want">${n} đơn giao được ngay.</b>`:''}`,'<button class="buy" data-v="donhang">Xem đơn</button>')+hang1(HC,'Thêm chỗ làm',`Để mỗi nơi nhận thêm bé vào làm. ${m?`Đã thêm ${m} chỗ.`:'Chưa thêm chỗ nào.'}`,'<button class="buy" data-v="cholam">Xem</button>')}

 /* Bảng */
 const mon1=x=>{const c=ton(S(),x);return`<li class="${c>=x.n?'du':''}">${G.svg(x.l==='c'?'fish':x.k)}<span>${ngan(x)}</span><b>${Math.min(c,x.n)}/${x.n}</b></li>`};
 const donHtml=(o,i)=>{const k=KHACH[o.ai],du=giaoDuoc(S(),o);
  if(o.x)return`<article class="ct-d xong"><div class="ct-a">${chanDung(o.ai)}</div><div class="ct-n"><strong>${k.ten}</strong><p>${k.o}</p></div><span class="ct-dau">Đã giao</span></article>`;
  return`<article class="ct-d${du?' du':''}"><div class="ct-a">${chanDung(o.ai)}</div><div class="ct-n"><strong>${k.ten}</strong><p>${k[o.m[0].l].replace('{x}',o.m.map(ten).join(' với '))}</p></div>
   <ul class="ct-m">${o.m.map(mon1).join('')}</ul>
   <div class="ct-t"><span>${xuS(o.xu)}</span>${o.a?`<span>${G.svg('phana')}${o.a}</span>`:''}${o.b?`<span>${G.svg('phanb')}${o.b}</span>`:''}<span class="ct-xp">+${o.xp} kinh nghiệm</span>${o.be?`<span class="ct-be"><i style="${G.face(o.be)}"></i>Bản trùng ${G.name(o.be)}</span>`:''}</div>
   <div class="ct-b"><small>${o.han>S().day?'Hạn hết ngày mai':'Hạn hết hôm nay'}</small>${nut('doi:'+i,'Đổi đơn',ct().don.doi===S().day,'buy alt')}${nut('giao:'+i,du?'Giao hàng':'Chưa đủ',!du)}</div></article>`};
 const V={
  donhang(){const d=ct().don,x=d.L.filter(o=>o.x).length;return{t:'Bảng đơn hàng',h:`<p>Mỗi ngày trong game có 3 đơn, trả cao hơn bán thẳng. ${d.doi===S().day?'Hôm nay đã đổi đơn rồi.':'Đơn nào khó thì đổi, mỗi ngày một lần.'}</p><div class="ct-l">${d.L.map(donHtml).join('')}</div>${x===3?'<p>Giao hết đơn hôm nay rồi. Mai có người đặt tiếp.</p>':''}${d.xong?`<p>Tổng cộng đã giao ${d.xong} đơn.</p>`:''}`}},
  cholam(){return{t:'Thêm chỗ làm',h:'<p>Mỗi chỗ mua thêm là một bé nữa vào làm được ở nơi đó. Mua rồi thì giữ mãi.</p>'+Object.entries(THEM).map(([k,[n,,L,h]])=>{const c=ct().them[k]||0,g=L[c],kh=khoaKhu(k),tong=G.viec?.VIEC?.find?.(v=>v.id===k)?.cho?.();
   return hang1(G.svg(h),n,`${Number.isFinite(tong)?`Đang có ${tong+c} chỗ. `:''}Đã thêm ${c} trên ${L.length}.${kh?` <b class="want">Mở ${G.mapName(THEM[k][1])} trước.</b>`:''}`,g?nut('them:'+k,xuS(g),kh||S().coins<g):nut('','Đủ chỗ',true))}).join('')}},
  congtrinh(){return{t:'Giếng và công trình',h:hang()}}};

 function giao(i){const s=S(),d=ct().don,o=d.L[i];if(!giaoDuoc(s,o))return;o.x=1;truHang(s,o);d.xong++;s.coins+=o.xu;s.phan.a+=o.a;s.phan.b+=o.b;G.cap?.them?.(o.xp,'don');
  let m=`${KHACH[o.ai].ten} nhận hàng, trả ${o.xu} xu`;if(o.be&&[...s.pets,...s.g.rest].some(p=>p.id===o.be)){const r=G.nhanBe(o.be);m+=r?.ban?`. Bản trùng ${G.name(o.be)} đã tự bán, thêm ${r.ban} xu`:`. Được một bản trùng ${G.name(o.be)}`}
  G.SFX.coin();if(d.L.every(o=>o.x))G.SFX.up();G.tip(m);xong()}
 const xong=()=>{soGiao();G.save();G.ui();G.redraw()};
 function click(D){if(!('ct'in D))return false;const s=S(),[a,k]=D.ct.split(':');
  if(a==='giao')giao(+k);
  else if(a==='doi'){const d=ct().don,o=d.L[+k];if(!o||o.x||d.doi===s.day)return true;d.doi=s.day;d.L[+k]=taoDon(s,{c:o.c,khac:d.L.filter(x=>x!==o).concat({...o,x:1}),...moi()});G.tip('Đã đổi sang đơn khác');xong()}
  else if(a==='gieng'){const b=GIENG[ct().gieng+1];if(!b||s.coins<b[0])return true;s.coins-=b[0];ct().gieng++;G.SFX.up();G.tip(`Giếng cấp ${ct().gieng}: tự tưới ${b[1]} ô ruộng và ${b[2]} cây`);nhip=0;xong()}
  else if(a==='them'){const t=THEM[k],c=ct().them[k]||0,g=t?.[2][c];if(!g||khoaKhu(k)||s.coins<g)return true;s.coins-=g;ct().them[k]=c+1;G.SFX.up();G.tip(`${t[0]} nhận thêm một bé`);xong()}
  return true}
 function tick(dt){const s=S();if(!s?.ct)return;if(s.ct.hoan){G.tip(`Giỏ gom xu đã bỏ, hoàn lại ${s.ct.hoan} xu`);delete s.ct.hoan}
  if(sangNgay(s,moi()))demT=0;if((demT-=dt)<=0){demT=1;soGiao()}
  if((nhip-=dt)>0)return;nhip=NHIP;const[a,b]=tuoiGieng(s);if(G.calm)return;
  const nuoc=(m,L,q)=>q.slice(0,4).forEach(i=>{const o=L?.[i];if(o)for(let j=0;j<4;j++)G.fx({m,k:'drop',x:o.x+(j-1.5)*9,y:o.y-34,vx:0,vy:30,g:190,l:.45,s:11})});nuoc('garden',G.OM?.garden?.plots,a);nuoc('orchard',G.OM?.orchard?.spots,b)}

 /* ---------- Hình ngoài sân ---------- */
 const ell=(c,x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()},rr=(c,x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()},poly=(c,f,...p)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()};
 function veBang(c,t){const{x,y}=BANG,L=ct().don.L;ell(c,x+4,y+2,58,9,'#2f7a3366');for(const u of[-44,38]){rr(c,x+u,y-88,8,90,3,'#6d3f1b');rr(c,x+u,y-88,3,90,2,'#9a6432')}
  rr(c,x-54,y-84,108,58,7,'#8a5523');rr(c,x-49,y-79,98,48,5,'#d9a864');c.strokeStyle='#c48f4c';c.lineWidth=1.5;for(const q of[-63,-47]){c.beginPath();c.moveTo(x-48,y+q);c.lineTo(x+48,y+q);c.stroke()}
  poly(c,'#7a2f22',[x-64,y-80],[x-50,y-100],[x+50,y-100],[x+64,y-80]);poly(c,'#e2574c',[x-62,y-84],[x-49,y-102],[x+49,y-102],[x+62,y-84]);c.strokeStyle='#f58a7a';c.lineWidth=2;c.beginPath();c.moveTo(x-47,y-98);c.lineTo(x+47,y-98);c.stroke();
  c.textAlign='center';c.textBaseline='middle';
  L.forEach((o,i)=>{const du=duL[i];c.save();c.translate(x-31+i*31,y-55);c.rotate([-.07,.04,-.03][i]);rr(c,-12,-16,26,35,2,'#5b341a44');rr(c,-13,-18,26,35,2,o.x?'#dfe8d2':du?'#fff6c8':'#fff');
   if(o.x){c.strokeStyle='#4f9e3c';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-6,1);c.lineTo(-1,7);c.lineTo(8,-6);c.stroke()}else{G.ic(o.m[0].l==='c'?'fish':o.m[0].k,0,-2,19);c.fillStyle='#5b3620';c.font='800 9.500px "Baloo 2",sans-serif';c.fillText('x'+o.m[0].n,0,12)}ell(c,0,-16,2.8,2.8,'#f0487a');c.restore()});c.textBaseline='alphabetic';
  if(san>0){const b=G.calm?0:Math.sin(t*4)*3,X=x+50,Y=y-116+b;poly(c,'#fff',[X-8,Y+12],[X+4,Y+14],[X-8,Y+25]);ell(c,X,Y,17,17,'#fff');ell(c,X,Y,13.5,13.5,'#f0487a');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='800 19px "Baloo 2",sans-serif';c.fillText(san,X,Y+1);c.textBaseline='alphabetic'}}
 function veGieng(c,t){const{x,y}=GI,g=ct().gieng,mai=['','#c98a45','#e2574c','#3f7fd0'][g],toi=['','#8a5523','#a93a2f','#28548f'][g],q=G.calm?0:t;
  ell(c,x+5,y+1,46,11,'#2f7a3366');rr(c,x-35,y-30,70,32,11,'#8894a0');ell(c,x,y-30,35,11,'#dfe6ec');
  c.fillStyle='#a9b3bd';for(const[a,b,w]of[[-30,-18,17],[-10,-15,19],[13,-18,17],[-20,-8,17],[1,-6,18]]){c.beginPath();c.roundRect(x+a,y+b,w,7,3);c.fill()}
  ell(c,x,y-30,27,7.500,'#5f6b77');ell(c,x,y-28.500,25,6,'#3f9fd6');c.strokeStyle='#bfe6f7';c.lineWidth=1.8;c.beginPath();c.ellipse(x+Math.sin(q)*3,y-28.500,11,2.400,0,.3,2.8);c.stroke();
  for(const u of[-31,25])rr(c,x+u,y-84,6,55,2,'#7a451c');rr(c,x-31,y-68,62,4,2,'#9a6432');const k=Math.sin(q*1.2)*3;c.strokeStyle='#e8d3a8';c.lineWidth=2;c.beginPath();c.moveTo(x,y-66);c.lineTo(x,y-50+k);c.stroke();poly(c,'#b9783c',[x-8,y-51+k],[x+8,y-51+k],[x+6,y-38+k],[x-6,y-38+k]);rr(c,x-8.500,y-53+k,17,4,2,'#dba05a');
  poly(c,toi,[x-46,y-78],[x-28,y-106],[x+28,y-106],[x+46,y-78]);poly(c,mai,[x-44,y-82],[x-27,y-108],[x+27,y-108],[x+44,y-82]);c.strokeStyle='#ffffff55';c.lineWidth=2;for(const u of[-14,0,14]){c.beginPath();c.moveTo(x+u,y-107);c.lineTo(x+u*1.6,y-83);c.stroke()}
  if(g>=3){/* chong chóng bơm nước */c.save();c.translate(x,y-116);rr(c,-2.500,0,5,10,2,'#6d3f1b');c.rotate(q*1.2);for(let i=0;i<4;i++){c.rotate(Math.PI/2);poly(c,i%2?'#fff':'#ffd23c',[0,0],[-5,-20],[5,-20])}ell(c,0,0,4,4,'#e2574c');c.restore()}
  if(g>=2){/* ống dẫn sang vườn */rr(c,x+33,y-14,17,7,3,'#5b8fd6');rr(c,x+46,y-14,7,14,3,'#3c6db0')}}
 const khung=(o,w,h)=>[o.x-w,o.y-h,o.x+w,o.y+8];
 return{tick,view:v=>Object.hasOwn(V,v)?V[v]():null,click,hang,them:k=>S().ct?.them?.[k]||0,soGiao,
  /** Ô ruộng (loai 'ruong') hoặc cây ('cay') thứ i có được giếng tưới không. */
  tuoi:(loai,i)=>i<GIENG[ct().gieng][loai==='cay'?2:1],
  draws:(c,t)=>S().ct?[[BANG.y,()=>veBang(c,t),...khung(BANG,66,140)],...(ct().gieng?[[GI.y,()=>veGieng(c,t),...khung(GI,56,140)]]:[])]:[],
  /** Chạm trúng số đỏ trên bảng đơn: mở bảng kể cả khi có bé đứng che. */
  dau(x,y){if(san<1||Math.hypot(x-BANG.x-50,y-BANG.y+116)>26)return false;G.open('donhang');return true},
  trung(x,y){if(Math.abs(x-BANG.x)<64&&y>BANG.y-104&&y<BANG.y+8){G.open('donhang');return true}if(ct().gieng&&Math.abs(x-GI.x)<46&&y>GI.y-110&&y<GI.y+8){G.open('congtrinh');return true}return false}}}
