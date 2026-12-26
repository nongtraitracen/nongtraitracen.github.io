import{createGon,PHONE}from'./gon.js';
import {CASES,RARITIES,RNAME,SELL,PITY,TRADE,TRADABLE,byR,openCase,tradePlan,nextOf,randomOf} from './gacha/cases.js';
import {cardEl,openOverlay} from './gacha/open.js';
import {openMany} from './gacha/nhieu.js';
import {MAPS as BASE} from './maps.js';
import {CROPS,TREES,ALL,CICON,tickPlot,tickTree,dig,state,treeState,drawCrop,drawTree} from './crops.js';
import {createNong,fixNong,tong} from './nong.js';
import {createCongTrinh,fixCongTrinh,tuoiGieng} from './cong-trinh.js';
import {createRuong} from './ruong.js';
import {LIFE,wander,choose,EFFECT} from './life.js';
import {createBanDo} from './ban-do.js';
import {createCap,fixCap} from './cap.js';
import {TG} from './the-gioi.js';
import {createBay} from './pho/bay.js';
import {PX,OMC,TOI,CUA,chuanBi,datC,vatV,denC,trenC,buocC,nhaTai,C_} from './pho/canh.js';
import {createAccounts,RS} from './account.js';
import {VOICE} from './voice.js';
import {createHouse,NAM} from './house.js';
import {createJuke,fixJuke} from './juke.js';
import {garden as gardenMap,market as marketMap} from './places.js';
import {FOOD,RAW,DISH,INGR,DFAV,FICON,canCook,daNau} from './cook.js';
import {createNau,fixNau} from './nau.js';
import {createPho} from './pho-chung.js';
import {createThu,fixThu} from './thu.js';
import {createDua,fixDua} from './dua.js';
import {createNv,fixNv} from './nhan-vat.js';
import {ve as nvVe} from './nv-hinh.js';
import {createChores} from './chores.js';
import {createLoAn,fixLoAn} from './lo-an.js';import {createDonDep} from './don-dep.js';import {createShopAn,fixAn} from './shop-an.js';import {createKiemXu,fixKiemXu} from './kiem-xu.js';import {fixCauCa} from './cau-ca.js';
import {createViec,fixViec} from './viec.js';
import {QICON} from './quan-ly.js';
import {dongHo,createMarket} from './market.js';
import {city as cityMap} from './pho.js';
import {quan as quanMap} from './quan-map.js';
import {createVet,fixVet} from './vet.js';
import {createSon,fixSon,nhaArt,nhaVien,quanC} from './son.js';
import {createTttm,fixTttm,mall as mallMap} from './tttm.js';
import {createCasino,fixCasino} from './casino.js';
import {casino as casinoMap} from './casino-canh.js';
import {createQuan,fixQuan} from './quan.js';
import {lv,quanStar,tablesOf,potsOf,sizeOf,floorsOf,known} from './quan-them.js';
import {farmOf,danhHieu} from './noi-tai.js';
import {NEED,MAXSAO,noiSao,sao,saoHtml} from './sao.js';
import {createLab,fixLab,dungMa,sangSao} from './thi-nghiem.js';
import {FACES,FEEL,feelOf,feelTick,cheer,annoy} from './cam-xuc.js';
import {createDex} from './tu-dien.js';
import {createSocial} from './social.js';
import {createNguNhan} from './ngu-nhan.js';import {createCauCa} from './cau-ca.js';
import {createPanels} from './panels.js';
import {BAN,veBan,choAn,trungBan,denBan} from './ban-an.js';
import {createKho,fixKho} from './kho-bau.js';
import './cuon.js';
import {createHuongDan,GUIDE} from './huong-dan.js';
import {vaoKhung,duocKhung} from './khung.js';
import {LEVELS,SOLO,DU,soloOk,DOES,fixRooms,openRooms,nameOf,bedCount,mates,tuChon,describe,bedSpot,createDecor,meGame,chonPhong} from './rooms.js';import {createPhongGame,fixPhongGame} from './phong-game.js';
import {FURN,WALLS,FLOORS,GHI} from './furniture.js';
{
const $=i=>document.getElementById(i),R=Math.random,rnd=(a,b)=>a+R()*(b-a),clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),pick=a=>a[R()*a.length|0];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Dữ liệu ---------- */
// rate: tốc độ tụt chỉ số so với bình thường [no, sạch, vui, sức]; run: khả năng tự chạy nhảy
const MAPS=[BASE[0],gardenMap,cityMap,...BASE.slice(1)]; // chợ không nằm trong bản đồ vì các bé không tự đi được
const STAT=[['No','bowl'],['Sạch','drop'],['Vui','ball'],['Sức','moon']];
const UP={
 trough:['Bàn ăn dài','Bày được 12 phần thay vì 5',90]};
/** Cấp bàn ăn ngoài sân (bảng BAN và hình vẽ ở ban-an.js). */
const banC=()=>Math.min(BAN.length-1,+S.up.trough||0),banW=()=>Math.min(BAN[banC()][2],W<760?1.3:9);
const PENS=LEVELS;
const QUEST={feed:['Cho ăn 8 lần',8,45],bath:['Tắm sạch 3 lần',3,45],play:['Bắt bóng 5 lần',5,40],pat:['Vuốt ve 12 lần',12,30],harvest:['Thu hoạch 20 nông sản',20,42],care:['Tưới, nhổ cỏ, bắt sâu 12 lần',12,40],fish:['Tự câu 3 con cá',3,42],sleep:['Cho 3 bé ngủ đẫy giấc',3,45],open:['Mở 1 hòm',1,36],sell:['Bán 30 nông sản',30,38]};
const TOOLS=[['hand','Vuốt, nhấc'],['food','Cho ăn'],['soap','Tắm'],['ball','Ném bóng'],['sapling','Trồng cây']];
// Một ngày dài 20 phút: ban ngày (5 tới 20 giờ) 16 phút, ban đêm 4 phút. Kết quả: số phút trong game trôi qua mỗi giây.
const flow=()=>dongHo(S.t/60);

/* ---------- Hình vẽ dùng chung cho nút và canvas ---------- */
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ICON={...QICON,
 coin:'<circle cx="16" cy="17" r="13" fill="#d08a12"/><circle cx="16" cy="15" r="13" fill="#ffc93c"/><circle cx="16" cy="15" r="9" fill="#ffe08a"/>'+P('M16 8l2 4.600 5 .5-3.800 3.300 1.200 4.900L16 18.700l-4.400 2.600 1.200-4.900L9 13.100l5-.5z','#d08a12'),
 sun:'<circle cx="16" cy="16" r="7" fill="#ffb01f"/>'+L('M16 3v3M16 26v3M3 16h3M26 16h3M7 7l2 2M23 23l2 2M25 7l-2 2M9 23l-2 2','#ffb01f',3),
 moon:P('M21 4a13 13 0 1 0 7 17A11 11 0 0 1 21 4z','#6a63c9')+P('M23 9h5l-5 6h5','none','stroke="#6a63c9" stroke-width="2.200" stroke-linejoin="round"'),
 bag:P('M5 11h22l-2 17H7z','#fff')+L('M11 14V9a5 5 0 0 1 10 0v5','#ffd0de'),
 list:P('M6 4h20v25H6z','#ffe08a')+L('M10 11l2 2 3-4M18 11h5M10 20l2 2 3-4M18 20h5','#14381f'),
 snd:P('M4 12h6l8-7v22l-8-7H4z','#14381f')+L('M22 11q4 5 0 10M25 7q7 9 0 18','#14381f'),
 mute:P('M4 12h6l8-7v22l-8-7H4z','#14381f')+L('M22 12l7 8M29 12l-7 8','#f0487a',3),
 hand:P('M9 17V8a2.200 2.200 0 0 1 4.400 0V5a2.200 2.200 0 0 1 4.400 0v2a2.200 2.200 0 0 1 4.400 0v3a2.200 2.200 0 0 1 4.300 0v10c0 6-4 9-9 9-6 0-8-4-12-11-1-2.500 2-4 3.500-1z','#ffd9b8','stroke="#8a4b25" stroke-width="1.600"'),
 bowl:P('M3 15h26c0 8-5 13-13 13S3 23 3 15z','#e8662f')+P('M6 15q1-7 6-5 4-6 8-1 5-1 6 6z','#fff2d0'),
 drop:P('M16 3q10 12 10 17a10 10 0 0 1-20 0Q6 15 16 3z','#36a6e0')+L('M11 20a5 5 0 0 0 4 5','#c9ecff'),
 soap:P('M5 15q0-5 5-5h12q5 0 5 5v7q0 5-5 5H10q-5 0-5-5z','#ff9dbd')+L('M10 16h9','#fff')+'<circle cx="23" cy="7" r="4" fill="#d6f2ff"/><circle cx="14" cy="5" r="2.600" fill="#d6f2ff"/>',
 ball:'<circle cx="16" cy="16" r="12" fill="#f0487a"/>'+P('M5 12Q16 20 27 12a12 12 0 0 1 0 8Q16 28 5 20a12 12 0 0 1 0-8z','#fff'),
 heart:P('M16 28C2 18 4 6 11 6q4 0 5 4 1-4 5-4c7 0 9 12-5 22z','#f0487a'),
 can:P('M7 13h14v14H7z','#5b8fd6')+P('M21 17l7-7 2 2-9 11z','#3c6db0')+L('M8 13q6-12 12 0','#3c6db0'),
 carrot:P('M20 11q4 4-1 9T4 29q2-10 8-15t8-3z','#ff8a2b')+L('M12 17l3 2M9 22l3 2','#d9651a',1.800)+P('M19 13q-2-8 1-10 2 3 1 7 4-6 8-5 0 5-6 6 5 0 6 2-4 3-10 0z','#3f9b36'),
 bread:P('M4 20Q3 12 12 10t17 3q2 8-6 11T4 20z','#d98a3d')+L('M11 13l3 6M17 12l3 6M23 12l2 5','#fbd08c'),
 rice:P('M16 4q4 0 12 17 1 6-5 6H9q-6 0-5-6Q12 4 16 4z','#fff','stroke="#b9c4bb" stroke-width="1.500"')+P('M11 18h10v9H11z','#1f3b2c'),
 noodle:P('M3 16h26c0 7-5 12-13 12S3 23 3 16z','#c93a3a')+L('M6 15q3-6 6 0t6 0 7 0M9 12q4-5 8 0t7 0','#f3b34b',3)+L('M19 13L28 3M22 14l8-9','#7a4a22',1.800),
 cake:P('M4 15L26 8q3 3 3 7z','#fff')+P('M4 15h25v12H4z','#ffe3ae')+P('M4 19h25v3H4z','#f0487a')+'<circle cx="21" cy="7" r="4" fill="#e0263c"/>',
 coffee:P('M6 11h17v10q0 7-8 7t-9-7z','#fff','stroke="#8a5a3a" stroke-width="1.600"')+P('M8 13h13v3H8z','#a8693a')+L('M23 14q6 0 5 5-1 4-6 4','#8a5a3a')+L('M11 7q-2-2 0-4M17 7q-2-2 0-4','#b9a493'),
 trough:P('M3 13h26l-3 11H6z','#a5662f')+P('M5 13h22l-1 4H6z','#ffb35c')+L('M8 24v5M24 24v5','#7a451c',3),
 flowers:L('M9 28V16M23 28V16M16 28V13','#3f9b36')+'<circle cx="9" cy="13" r="5" fill="#f0487a"/><circle cx="23" cy="13" r="5" fill="#ffc93c"/><circle cx="16" cy="9" r="5" fill="#b98cf0"/>',
 lamp:L('M16 2v4','#7a451c')+P('M9 9q7-5 14 0 5 8 0 15-7 5-14 0-5-7 0-15z','#ff5a4d')+P('M13 8h6v17h-6z','#ffd25e'),
 tree:P('M14 18h4v11h-4z','#7a451c')+'<circle cx="10" cy="14" r="7" fill="#ff9dbd"/><circle cx="22" cy="14" r="7" fill="#ff9dbd"/><circle cx="16" cy="9" r="7" fill="#ffc1d5"/>',
 magnet:P('M3 14h26l-4 14H7z','#c98a45')+L('M8 14q8-18 16 0M8 19h16M9 24h14','#8a5523'),
 chest:P('M4 15h24v13H4z','#d9962b')+P('M4 15q0-10 12-10t12 10z','#ffc93c')+L('M4 15h24M9 7v21M23 7v21','#6b4410',2.600)+P('M12.500 12h7v8h-7z','#fff3c4','stroke="#6b4410" stroke-width="1.600"'),
 bagc:P('M7 5h15v21H7z','#f0487a')+P('M11 8h15v21H11z','#fff','stroke="#14381f" stroke-width="1.600"')+'<circle cx="18.500" cy="17" r="4" fill="#ffc93c"/>',
 shovel:L('M22 4l5 5M24.500 6.500L14 17','#8a5a2f',3)+P('M12 13l7 7-4 7q-7 2-10-1t-1-10z','#9fb0b8','stroke="#5e6f78" stroke-width="1.600"'),
 shell:P('M16 27L4 15q0-10 12-10t12 10z','#ffb3a0','stroke="#c96a55" stroke-width="1.600"')+L('M16 26V7M16 26L9 9M16 26l7-17M16 26L5 15M16 26l11-11','#c96a55',1.500)+P('M12 25h8v3h-8z','#ffd9cf'),
 pen:L('M3 13h26M3 20h26M8 8v18M16 8v18M24 8v18','#7aa36a',3)};
for(const k in CICON)ICON[k]??=CICON[k];
Object.assign(ICON,FICON,FACES);ICON.book=P('M4 6q6-3 12 1 6-4 12-1v20q-6-3-12 1-6-4-12-1z','#fff','stroke="#1c5a34" stroke-width="2" stroke-linejoin="round"')+L('M16 7v20M7 11q3-1 6 0M7 16q3-1 6 0M19 11q3-1 6 0','#7aa36a',1.8)+P('M19 15l5-1v8l-2.500-2-2.500 2z','#f0487a');ICON.trough=FICON.dine;
const svg=k=>`<svg class="i" viewBox="0 0 32 32" aria-hidden="true">${ICON[k]}</svg>`;
const IMG={};for(const k in ICON){const i=IMG[k]=new Image;i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 32 32">${ICON[k]}</svg>`)}
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=svg(e.dataset.i));

/* ---------- Trạng thái ---------- */
/** Bé vừa mở hòm được mà chưa lộ mặt thì giấu đi. veil là một mã hoặc cả danh sách. */
const hid=id=>Array.isArray(veil)?veil.includes(id):veil===id;
let veil=null,S,A={},pets=[],drops=[],fx=[],ball=null,tool='hand',food='carrot',sel=null,press=false,ready=false;
const newPet=(id,u=rnd(.25,.75),v=rnd(.4,.8),s=[70,75,65,80])=>({id,u,v,s,m:'farm',xp:0,pay:rnd(5,15)});
// Mở đầu: sân trống, 0 xu, một lượt mở Hòm Đồng cỏ miễn phí để có bé đầu tiên
const fresh=()=>({rs:RS,hd:0,coins:120,day:1,t:8*60,pets:[],
 food:{carrot:4,bread:2,rice:0,noodle:0,cake:0,coffee:1},table:['carrot','carrot'],plots:[...Array(12)].map((_,i)=>({p:+(i<2),g:i===0?1:i===1?.5:0,w:i===1?0:1})),seeds:{carrot:12},phan:{a:2,b:0},nong:{xp:0},up:{},pen:0,q:newQuests(),mute:false,tip:0,g:newG()});
// g: phần gacha. dup: bản trùng, ever: từng có, pity: chuỗi hòm chưa ra Sử thi, rest: bé đang nghỉ trong chuồng, free: lượt mở miễn phí
function newG(){return{dup:{},ever:[],pity:{},opened:0,free:1,rest:[],box:'starter'}}
function newQuests(){const k=Object.keys(QUEST).sort(()=>R()-.5).slice(0,4);return k.map(k=>({k,n:0,d:false}))}
noiSao(()=>S);let acts=null,booted=false,dead=false;const save=force=>{if(S&&!dead){S.luc=Math.max(S.luc<Date.now()+864e5?S.luc||0:0,Date.now())/* vặn lùi đồng hồ rồi vặn lại thì không được tính thêm */;acts?.save(S,force===true)}};
/** S.luc: lần lưu gần nhất. Vắng bao lâu (giây) thì quán bán bấy lâu, xem afk ở quan.js. */
let vang=0;const hoiAfk=()=>{const n=quan.afk(vang);vang=0;if(!n)return;if(S.hd>=0||document.querySelector('dialog[open],.case-overlay'))return quan.nhan();open('quanafk')};
/** Bỏ những bé không còn trong bảng PETS khỏi bản lưu, giữ nguyên phần còn lại. */
function clean(d){const ok=p=>p&&PETS[p.id]&&p.s?.length===4,g=d.g;d.pets=d.pets.filter(ok);if(!g)return;
 g.rest=(g.rest||[]).filter(ok);g.ever=(g.ever||[]).filter(i=>PETS[i]);for(const i in g.dup)if(!PETS[i])delete g.dup[i];if(!d.pets.length&&g.rest.length)d.pets.push(g.rest.shift())}
function valid(d){if(d&&Array.isArray(d.pets))clean(d);return d&&Array.isArray(d.pets)&&(d.pets.length||d.g)&&d.pets.every(p=>PETS[p.id]&&p.s?.length===4)&&d.plots?.length>=6&&d.food&&d.up&&d.q}
/** Nạp nông trại của một tài khoản vào sân. */
function play(d){
 if(!d.g){d.g=newG();d.g.ever=d.pets.map(p=>p.id)}if(!d.pets.length)d.g.free=Math.max(1,d.g.free);start0(d);if(acts.id==='admin')adminUp();nv.khoa();if(!booted){booted=true;return boot()}
 swap();if(!S.pets.length)hello();else tip(`Ngày ${S.day}, các bé đang chờ bạn`);hoiAfk()}
/** Admin: nhà luôn cấp cao nhất, có đủ bé mới, bé đang nghỉ ra lại sân. Chỉ khi hết chỗ thì bé cũ mới vào chuồng nghỉ. */
/** Xu của Admin luôn đầy: đọc ra VOHAN, trừ hay cộng đều không đổi. */
const VOHAN=999999;
function adminUp(){Object.defineProperty(S,'coins',{get:()=>VOHAN,set(){},enumerable:true,configurable:true});S.maps=MAPS.map(m=>m.id);S.pen=LEVELS.length-1;S.up.trough=BAN.length-1;S.nong.xp=Math.max(S.nong.xp,tong(15));for(const k in ALL)S.seeds[k]??=10;S.phan.a=Math.max(S.phan.a,10);S.phan.b=Math.max(S.phan.b,10);S.solo=Math.max(S.solo||0,DU/2);for(const id in PETS)if(!S.g.ever.includes(id)){S.g.ever.push(id);S.pets.unshift(newPet(id,.5,.5,[80,85,80,90]))}
 while(S.g.rest.length&&S.pets.length<room())S.pets.push(Object.assign(S.g.rest.shift(),{m:'farm',u:rnd(.2,.8),v:rnd(.2,.9)}));while(S.pets.length>room())S.g.rest.push(S.pets.pop());fixRooms(S)}
/** Dọn sân cũ rồi dựng lại sân theo S hiện tại. */
function swap(){cap.reset();csn.reset();lab.dong();ruong.dong(true);house.reset();juke.close();decor.close();market.reset();quan.reset();son.reset();chores.reset();viec.reset();loan.reset?.();shopan.reset();kho.reset();ngu.reset();phoc.reset();nv.reset();bay.reset();thu.reset();social.reset();cur='hall';document.body.classList.remove('atmarket','atquan');veil=null;drops=[];fx=[];ball=null;sel=null;pets=S.pets.map(mk);kiem.reset?.();pets.forEach(p=>load(p.id));canBien=false;if(TG.san)TG.khoa(S.maps);for(const p of pets)if(khungO(p.s.m)&&p.s.m!=='house'&&TG.san&&TG.tuong(p.x,p.y))setXY(p.s,...TG.cho(p.s.m));layout();camHome();tool='hand';juke.recall();ui()}
/** Bổ sung phần nhiều map và trồng cây cho bản lưu mới hoặc cũ. */
/** Lúc tắt game cây vẫn lớn, tối đa 8 giờ thật. */
function lonVang(n){n=Math.min(n,8*3600);if(n<20)return;const b=Math.max(2,n/2400),H=S.plots.map(p=>Math.min(p.h,70));for(;n>0;n-=b){tuoiGieng(S);for(const p of S.plots)tickPlot(p,Math.min(b,n));for(const p of S.trees)tickTree(p,Math.min(b,n))}S.plots.forEach((p,i)=>p.h=Math.max(p.h,H[i]))}
/** Bản lưu hỏng số hoặc sai kiểu ở phần lõi: đưa về mức an toàn để vẫn mở được. */
function chuan(d){const so=(k,a,b,m)=>{const v=d[k];d[k]=typeof v==='number'&&Number.isFinite(v)?clamp(v,a,b):m};so('day',1,1e6,1);d.day=Math.floor(d.day);so('t',0,1439.9,480);so('coins',0,1e12,0);so('pen',0,LEVELS.length-1,0);d.pen=Math.floor(d.pen);for(const k of['g','quan','juke','son','nau','dua','bien2','nong','phan','seeds','store','styles','rooms','beds','furn'])if(k in d&&(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k])))delete d[k];for(const k of['maps','trees','table'])if(k in d&&!Array.isArray(d[k]))delete d[k];d.g={...newG(),...d.g};if(d.styles)for(const k of['w','f'])if(!Array.isArray(d.styles[k]))d.styles[k]=[0];if(d.nong&&!Number.isFinite(d.nong.xp))d.nong.xp=0;d.plots=d.plots.map(p=>p&&typeof p==='object'?p:{p:0,g:0,w:0});if(d.trees)d.trees=d.trees.map(p=>p&&typeof p==='object'?p:{k:null,g:0,w:0,f:0,n:0});if(!Array.isArray(d.q)||d.q.some(q=>!q))d.q=newQuests()}
function start0(d){chuan(d);S=d;S.hd??=-1;vang=S.luc?Math.max(0,(Date.now()-S.luc)/1000):0;
 if(!Array.isArray(S.q)||S.q.some(q=>!QUEST[q.k]))S.q=newQuests();
 const ids=MAPS.map(m=>m.id);S.maps=['farm','garden','city',...(S.maps||[]).filter(i=>!['farm','garden','city'].includes(i)&&ids.includes(i))];if(!S.maps.includes(S.map))S.map='farm';for(const p of S.pets)if(ids.includes(p.m)){p.u=clamp(+p.u||0,0,1);p.v=clamp(+p.v||0,0,1)}
 S.trees??=[...Array(6)].map(()=>({k:null,g:0,w:0,f:0,n:0}));S.store??={};fixJuke(S);fixQuan(S);fixSon(S);fixTttm(S);while(S.plots.length<12)S.plots.push({p:0,g:0,w:0});S.table??=Array(Math.min(12,S.trough||0)).fill('carrot');S.table=S.table.filter(k=>FOOD[k]||RAW[k]);fixNong(S);fixLab(S);fixCongTrinh(S);fixLoAn(S);fixKiemXu(S);fixCauCa(S);lonVang(vang);S.fr??={};S.help??=true;for(const k in FOOD)S.food[k]??=0;if(S.pot&&!DISH[S.pot.k])S.pot=null;fixKho(S);fixAn(S);fixDua(S);fixCasino(S);fixNv(S);fixNau(S);fixCap(S);fixPhongGame(S);fixThu(S);fixRooms(S);fixViec(S);fixVet(S);if(!CROPS[S.seed])S.seed='carrot';if(!TREES[S.sap])S.sap=Object.keys(TREES)[0];
 for(const p of S.pets){if(p.m!=='house'&&!S.maps.includes(p.m)&&!(p.m==='resto'&&S.quan.run?.staff.includes(p.id)))p.m='farm';if(p.m==='house'&&!openRooms(S).includes(p.r))p.r='hall'}if(!S.hs){S.hs=1;S.pets.slice(S.pets.length-Math.floor(S.pets.length/3)).forEach(p=>Object.assign(p,{m:'house',r:'hall',u:.17,v:-.15}))}for(const p of S.plots){if(!CROPS[p.k])p.k='carrot'}for(const t of S.trees)if(t.k&&!TREES[t.k])dig(t)}
const mapOf=id=>id==='market'?marketMap:id==='resto'?quanMap:id==='mall'?mallMap:id==='casino'?casinoMap:MAPS.find(m=>m.id===id);
/** Lượt miễn phí chỉ dùng cho Hòm Đồng cỏ. */
/** Tài khoản admin mở hòm nào cũng miễn phí, không giới hạn. */
const coAdmin=(location.hostname!=='nongtraitracen.github.io'||location.pathname.startsWith('/thu/'))&&!!(window.claude?.use||(()=>{try{return localStorage.getItem('nong-trai-admin')==='1'}catch{return false}})()); // trang web chính không có admin
const boss=()=>acts?.id==='admin',isFree=b=>boss()||S.g.free>0&&b.id==='starter';
const level=p=>1+Math.floor(Math.sqrt(p.xp/12)),need=l=>12*(l-1)**2;
const capBan=()=>BAN[banC()][0],room=()=>PENS[S.pen][0];
const night=()=>{const h=S.t/60;return h<5||h>=20?1:h<6.500?(6.500-h)/1.500:h>=18?(h-18)/2:0};

/* ---------- Âm thanh ---------- */
let ac;
function beep(ns,type='triangle',v=.09){if(S.mute)return;try{ac??=new(window.AudioContext||webkitAudioContext);if(ac.state==='suspended')ac.resume();
 ns.forEach(([f,at,len=.12,to])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)})}catch{}}
const SFX={pat:()=>beep([[660,0,.1,880]]),coin:()=>beep([[988,0,.07],[1319,.07,.16]],'square',.035),eat:()=>beep([[240,0,.07],[200,.13,.07],[240,.26,.07]],'square',.05),
 splash:()=>beep([[500,0,.12,1100],[700,.08,.12,1500]],'sine',.06),up:()=>beep([[523,0],[659,.1],[784,.2],[1047,.3,.3]]),grab:()=>beep([[400,0,.14,760]]),no:()=>beep([[220,0,.15,170]]),dig:()=>beep([[180,0,.09,90]])};

/* ---------- Giọng các bé ---------- */
const VB={},vcd={};let vNow=null;
const vload=id=>VB[id]??=fetch(`voice/${id}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).catch(()=>{delete VB[id];return null});
/** Phát câu thứ n của bé, dừng câu đang nói dở. */
async function speak(id,n){speak.id=null;if(S.mute||!VOICE[id])return;try{ac??=new(window.AudioContext||webkitAudioContext);if(ac.state==='suspended')ac.resume()}catch{return}
 const tk=vNow={src:null,end:ac.currentTime+3},old=speak.src;try{old?.stop()}catch{}speak.src=null;
 const b=await vload(id);if(vNow!==tk)return;if(!b||S.mute){vNow=null;return}
 const[at,len]=VOICE[id].c[n],s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=.8;s.connect(g).connect(ac.destination);speak.src=s;tk.end=ac.currentTime+len+.1;s.onended=()=>{if(vNow===tk)vNow=null};s.start(0,at,len+.08)}
/** Có nghe được bé không: chỉ khi bé ở đúng chỗ đang xem (cùng khu, cùng phòng, cùng tầng quán). */
const nghe=id=>{const p=pets.find(p=>p.id===id);if(!p)return true;if(house.hall)return p.s.m==='house'&&p.s.r===cur;return p.s.m===S.map&&(S.map!=='resto'||(p.qf||0)===quan.floor)};
/** Sang khu khác thì câu đang nói dở của bé ở lại cũng tắt. */
function hetNghe(){if(speak.src&&speak.id&&!nghe(speak.id)){try{speak.src.stop()}catch{}speak.src=null;speak.id=null;vNow=null}}
/** Nói theo việc. ep: bé đang hiện trên màn hình dù ở khu khác (mở hòm, phụ bếp). now: ngắt câu đang nói; không thì nhường, và mỗi bé nghỉ vài giây giữa hai câu. */
/** Tiếng lẻ từ một tệp (bỏ đoạn im ở đầu, âm lượng nhỏ). phat=false thì chỉ tải sẵn. */
const TF={};function tieng(u,phat,bo=.48,v=.4){try{ac??=new(window.AudioContext||webkitAudioContext);if(ac.state==='suspended')ac.resume()}catch{return}TF[u]??=fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).catch(()=>{delete TF[u];return null});if(phat&&!S.mute)TF[u].then(b=>{if(!b)return;const a=ac.createBufferSource(),g=ac.createGain();a.buffer=b;g.gain.value=v;a.connect(g).connect(ac.destination);a.start(0,bo)})}
function voice(id,ev,now,ep){if(!ep&&!nghe(id))return;const v=VOICE[id],l=v&&(v[ev]||v[{eat:'joy',wake:'tap'}[ev]]);if(!l||S.mute||document.hidden)return;const t=performance.now();
 if(!now&&((vNow&&ac&&ac.currentTime<vNow.end)||t<(vcd[id]||0)))return;vcd[id]=t+(l.length<2?7000:3500);speak(id,pick(l));speak.id=ep?null:id}

/* ---------- Bố cục sân: toạ độ logic, co giãn theo khung ---------- */
const cv=$('cv'),c=cv.getContext('2d');let W=900,H=600,Z=1,dpr=1,HZ=170,O={},bg=null;
// Điện thoại: map rộng W, màn hình chỉ thấy VW, bắt đầu từ CX. Máy tính thì VW = W và CX = 0.
let VW=900,CX=0,pan=null,glide=0,goal=null;
// Ngoài trời là một thế giới liền nhau (the-gioi.js): W, H là cỡ thế giới, màn hình thấy VW x VH từ góc CX, CY. S.map là khu đang ở giữa màn hình.
// Chợ, quán, trung tâm thương mại, lúc tìm kho báu (canBien) vẫn là màn hình riêng; WI, HI, HZI là cỡ của chúng.
let VH=600,CY=0,glideY=0,goalY=null,zu=1,canBien=false,WI=900,HI=600,HZI=170,khuT=0,zuT=1,netMax=2,cham30=0,miniT=0,zr=1; // zuT: mức phóng đang hướng tới; netMax: độ nét tối đa, tự hạ khi máy vẽ không kịp
const ngoai=m=>!!TG.KH[m],tg=()=>!canBien&&ngoai(S?.map),thay=m=>m===S.map||tg()&&ngoai(m)&&(m==='city')===pho();
/** Thành phố là thế giới thứ hai, toạ độ x bắt đầu từ PX (pho/canh.js). pho(): đang xem thành phố. gx(): mép trái của thế giới đang xem. */
const pho=()=>S?.map==='city',gx=()=>pho()?PX:0;
/** Máy quay ngoài trời được lướt quá mép phải và mép trên một đoạn (bên đó là sương mù), để bản đồ nhỏ và hàng nút không che các khu ở góc. */
let miniW=0;const lePhai=()=>(miniW+40)/Z,leTren=()=>76/Z,kepX=x=>clamp(x,gx(),gx()+Math.max(0,W-VW)+lePhai()),kepY=y=>clamp(y,-leTren(),Math.max(0,H-VH));
const cam2=(x,y)=>{CX=kepX(x);CY=kepY(y)};const LIE=matchMedia('(max-height:500px) and (orientation:landscape)'); // LIE: điện thoại nằm ngang, nút nằm cột bên phải (more.css)
const wide=()=>W-VW>1,camX=x=>CX=clamp(x,0,Math.max(0,W-VW));
/** Trượt màn hình tới chỗ x (hàm trả về toạ độ, để theo được bé đang đi). */
const camTo=(f,fy=null)=>{if(wide()||tg()){glide=glideY=0;goal=f;goalY=fy}};
/** Vừa vào map thì đứng ở chỗ hay dùng nhất. */
const camHome=()=>{glide=glideY=0;goal=pan=null;if(tg()){const p=nv.co&&nv.p&&nv.p[0]>=PX===pho()&&nv.p,d=p||TG.noiO(S.map).d;return cam2(d[0]-VW/2,d[1]-VH*.56)}CY=0;camX(({farm:W*.24,city:W*.3,garden:V.box?(V.box.x0+V.box.x1)/2:W*.55,market:W*.25,mall:W*.42,casino:VW/2}[S?.map]??W/2)-VW/2)};
function camStep(dt){if(tg())return camTG(dt);if(!wide()||pan?.on)return;
 if(drag?.on){const e=Math.min(64,VW*.16),v=drag.sx<e?drag.sx-e:drag.sx>VW-e?drag.sx-VW+e:0;if(v){camX(CX+v*7*dt);carry(drag)}return}
 if(goal){const d=clamp(goal()-VW/2,0,W-VW)-CX;if(Math.abs(d)<1.5||calm){camX(CX+d);goal=null}else camX(CX+d*(1-Math.exp(-dt*7)));return}
 if(Math.abs(glide)>8){const b=CX;camX(CX+glide*dt);glide=CX===b?0:glide*Math.exp(-dt*4.5)}}
/** Máy quay ngoài trời: lướt cả hai chiều. */
function camTG(dt){phongTG(dt);if(pan?.on||bay.on)return;
 if(drag?.on){const e=70,vx=drag.sx<e?drag.sx-e:drag.sx>VW-e?drag.sx-VW+e:0,vy=drag.sy<e?drag.sy-e:drag.sy>VH-e?drag.sy-VH+e:0;if(vx||vy){cam2(CX+vx*7*dt,CY+vy*7*dt);carry(drag)}return}
 if(goal){const k=1-Math.exp(-dt*6),x=kepX(goal()-VW/2),y=goalY?kepY(goalY()-VH*.56):CY,a=x-CX,b=y-CY;if(Math.hypot(a,b)<1.5||calm){cam2(x,y);goal=null}else cam2(CX+a*k,CY+b*k);return}
 if(Math.hypot(glide,glideY)>8){cam2(CX+glide*dt,CY+glideY*dt);const k=Math.exp(-dt*4.5);glide*=k;glideY*=k}}
/** Phóng to, thu nhỏ quanh giữa màn hình. */
function phong(k){if(tg())zuT=clamp(zuT*k,zMin(),1.7)}
/** Điện thoại được lùi ra xa hơn máy tính (người dùng yêu cầu 26/12/2026). zr là mức phóng của các màn hình riêng: quán, chợ, TTTM, casino. */
const zMin=()=>cv.width/dpr<=760||LIE.matches?.4:.62;
/** Mức phóng tiến dần tới zuT nên lăn chuột không bị giật. */
function phongTG(dt){if(zu===zuT)return;const a=CX+VW/2,b=CY+VH/2;zu=calm||Math.abs(zuT-zu)<.002?zuT:zu+(zuT-zu)*(1-Math.exp(-dt*11));coTG();cam2(a-VW/2,b-VH/2)}
/** Máy vẽ dưới 34 hình mỗi giây suốt 2 giây thì hạ độ nét một bậc: 2, 1.5, 1.25, 1. */
function doNet(ms){if(ms>200||document.hidden)return;cham30=ms>29?cham30+ms:Math.max(0,cham30-ms*1.5);if(cham30>2000&&dpr>1){cham30=0;netMax=dpr>1.5?1.5:dpr>1.25?1.25:1;layout()}}
function coTG(){const w=cv.width/dpr,h=cv.height/dpr;Z=Math.max((w<=760||LIE.matches?clamp(Math.min(w,h)/520,.62,.85):clamp(Math.min(w/1150,h/720),.62,1.35))*zu,w/TG.W,h/TG.H);VW=w/Z;VH=h/Z;W=TG.W;H=TG.H;HZ=0;K=.7}
/** Đổi khu đang xem mà không đụng máy quay. */
function datKhu(id){if(id===S.map||!S.maps.includes(id))return;S.map=id;V=OM[id];ui()}
// O: toạ độ nông trại; OM: toạ độ mọi map; V: map đang xem; VO: vật thể đứng của map đang xem
let OM={},V={},VO=[];let bgN=0; // nền đang vẽ là ngày (0) hay đêm (1)
const env=()=>({W,H,HZ,nar:W<760,O:V,n:bgN,name:S?.quan?.n||'',bien:S?lv(S,'bien'):0,sao:S?.quan?quanStar(S):1,rong:S?.quan?sizeOf(S):0,...(q=>({son:q,sonQ:q}))(quanC(S?.son?.quan))});
function layout(){if(dead)return;
 const b=$('stage').getBoundingClientRect();if(!b.width||!b.height)return;
 dpr=Math.min(devicePixelRatio||1,netMax);cv.width=b.width*dpr;cv.height=b.height*dpr;
 const mid=(CX+VW/2)/W,midY=(CY+VH/2)/H,cu=W===TG.W;
 const own=S?.map==='resto',cas=S?.map==='casino',big=!!S?.quan&&sizeOf(S)>0,mul=big?b.width<=760&&!LIE.matches?1.3:1.22:1,far=(own?.8:cas?.88:1)*zr; // far: trong quán máy quay lùi xa hơn để thấy rộng hơn
 // quán nhỏ vừa một màn hình; mở rộng rồi thì lướt ngang
 if(LIE.matches){Z=clamp(b.height/530,.6,.95)*far;VW=b.width/Z;W=own?VW*mul*zr:Math.max(900,VW*1.35*zr)}else if(b.width<=760){Z=clamp(b.height/600,.8,1.05)*far;VW=b.width/Z;W=own?VW*mul*zr:Math.max(900,VW)}else{Z=clamp(Math.min(b.width/900,b.height/600),.6,1.3)*far;VW=b.width/Z;W=own?VW*mul:VW}if(cas)W=Math.max(VW*2.1*zr,2050);W=Math.max(W,VW);H=b.height/Z;HZ=clamp(H*.27,150,240);
 const nar=W<760;
WI=W;HI=H;HZI=HZ;VH=H;O=TG.OM.farm;K=.86;
 OM={...TG.OM};OM.market=marketMap.layout({W,H,HZ,nar});OM.mall=mallMap.layout({W,H,HZ,nar});OM.casino=casinoMap.layout({W,H,HZ,nar});if(canBien)OM.beach=mapOf('beach').layout({W,H,HZ,nar});OM.resto=quanMap.layout({W,H,HZ,nar:own?VW*far<620:W<620,...(S?.quan?{big,T:tablesOf(S),pots:potsOf(S),fl:quan.floor,xep:S.quan.xep,san:lv(S,'san'),tang:floorsOf(S)}:{})});if(tg())coTG();view0();if(tg()){if(cu)cam2(mid*W-VW/2,midY*H-VH/2);else camHome()}else{CY=0;camX((cu?.5:mid)*W-VW/2)}}
function view0(){if(!S)return;V=OM[S.map]||O;const m=mapOf(S.map);VO=tg()?[]:m.objects(V,env());bg=null}
/* Đổi cảnh giống lúc ra vào nhà: lao vào cửa, đèn vàng loé lên, rồi lùi ra ở cảnh mới. Luật chơi đổi ngay, chỉ hình là chạy sau. */
let trip=null,epCam=null; // trip: {t, T1 lao vào, T2 lùi ra, im, im2 ảnh cảnh cũ thường và nét, x,y tâm cửa (0..1 của màn hình), S phóng tối đa, b cửa ngoài trời lúc lùi ra, live: cảnh cũ vẽ sống, fn gọi khi lao tới nơi}
const NETO=4,mu3=q=>q*q*q,ra3=q=>1-(1-q)**3,em3=q=>q*q*(3-2*q),lao=q=>mu3(q)*.6+em3(q)*.4,tron=(a,b,k)=>a+(b-a)*k,vuaKhit=(w,h)=>clamp(Math.max(VW/w,VH/h),2,16);
/** Cửa các toà nhà trong thành phố và hai khu trồng: tâm x, y và cỡ khe để phóng vào. */
const cuaO=k=>{const C=OM.city;return{resto:{x:C.rest.x,y:C.rest.y-39,w:82,h:77},market:{x:C.hall.x,y:C.hall.y-55,w:187,h:110},mall:{x:C.shops[1].x,y:C.shops[1].y-42,w:80,h:88},casino:{x:C.casino.x,y:C.casino.y-42,w:58,h:84},ruong:{x:RU.x,y:RU.y+4,w:220,h:120},cay:{x:640,y:385,w:200,h:110}}[k]};
const chup=e=>{epCam=e;if(e)draw();const m=document.createElement('canvas');m.width=cv.width;m.height=cv.height;m.getContext('2d').drawImage(cv,0,0);epCam=null;return m};
/** Bắt đầu đổi cảnh từ cửa d (toạ độ màn hình) của cảnh đang hiện. */
function nhayCanh(d,T1,T2,b){trip=null;const x=clamp(d.x,0,VW),y=clamp(d.y,0,VH),im=chup(),im2=calm?null:chup({s:NETO,dx:x,dy:y,px:VW/2,py:VH/2});trip={t:0,T1,T2,im,im2,x:x/VW,y:y/VH,S:vuaKhit(d.w,d.h),b,S2:b?vuaKhit(b.w,b.h):1}}
function hop(a,b){const vao=pho()&&['resto','market','mall','casino'].includes(b)?cuaO(b):null;
 if(vao){const x=vao.x-CX,y=vao.y-CY;if(x<20||x>VW-20||y<20||y>VH-20){cam2(vao.x-VW/2,vao.y-VH*.52);draw()}}/* cửa ở ngoài màn hình thì đưa máy quay tới trước */
 if(vao)return nhayCanh({x:vao.x-CX,y:vao.y-CY,w:vao.w,h:vao.h},1.05,1.2);
 const g=a==='market'||a==='mall'||a==='casino'?V.exit:V.gate,d=g?{x:g.x-CX,y:g.y-(g.h||120)*.45,w:g.w*.8,h:(g.h||120)*.7}:{x:VW*.5,y:VH*.5,w:VW/3,h:VH/3};nhayCanh(d,.65,.95,b==='city'?cuaO(a):null)}
/** Vẽ nửa đầu (cảnh cũ). Trả về true nếu chưa tới lúc vẽ cảnh mới. */
function hopOut(){if(!trip||trip.live||trip.t>=trip.T1)return false;const q=trip.t/trip.T1,e=calm?0:lao(q),s=trip.S**e,m=em3(e),X=trip.x*cv.width,Y=trip.y*cv.height,/* theo phần màn hình, vì cảnh mới có tỉ lệ khác */giu=(p,A,L)=>clamp(p,L-(L-A)*s,A*s),px=giu(tron(X,cv.width/2,m),X,cv.width),py=giu(tron(Y,cv.height/2,m),Y,cv.height);c.globalAlpha=1;
 c.setTransform(s,0,0,s,px-X*s,py-Y*s);c.drawImage(trip.im,0,0,cv.width,cv.height);if(trip.im2&&s>1.25){const k=s/NETO;c.setTransform(k,0,0,k,px-cv.width/2*k,py-cv.height/2*k);c.drawImage(trip.im2,0,0,cv.width,cv.height)}dim(em3(clamp((q-.5)/.5,0,1)));return true}
const dim=a=>{if(a<=.004)return;c.setTransform(1,0,0,1,0,0);const w=cv.width,h=cv.height,g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'#fffbe6');g.addColorStop(1,'#ffd67e');c.globalAlpha=a;c.fillStyle=g;c.fillRect(0,0,w,h);c.globalAlpha=1};
/** Đèn vàng phủ lên cảnh đang vẽ sống: sáng dần lúc lao vào, tắt dần lúc lùi ra. */
const sang=()=>dim(trip.live?em3(clamp((trip.t/trip.T1-.55)/.45,0,1)):1-em3(clamp((trip.t-trip.T1)/trip.T2*1.9,0,1)));
/** Máy quay cho cảnh vẽ sống: lùi ra khỏi cửa (ngoài trời), hoặc đứng gần rồi lùi ra (trong nhà). */
const hopCam=()=>{if(epCam)return epCam;if(!trip||calm)return null;if(trip.k){const e=lao(clamp(trip.t/trip.T1,0,1)),m=em3(e),{x,y}=trip.k;return{s:trip.S2**e,dx:x,dy:y,px:tron(x,VW/2,m),py:tron(y,VH/2,m)}}const b=trip.b,e=trip.live?lao(clamp(trip.t/trip.T1,0,1)):1-ra3(clamp((trip.t-trip.T1)/trip.T2,0,1));if(b&&tg()){const m=em3(e),x=b.x-CX,y=b.y-CY;return{s:trip.S2**e,dx:x,dy:y,px:tron(x,VW/2,m),py:tron(y,VH/2,m)}}return{s:1+1.7*e,dx:VW/2,dy:VH*.52,px:VW/2,py:VH*.52}};
/** Đi chợ từ khu trồng: khu trồng tự phóng vào rồi chợ lùi ra (choRa); về thì lao vào cổng chợ (choVe), tới nơi gọi fn để khu trồng lùi ra. */
function choRa(){if(!calm&&!house.on)trip={t:0,T1:0,T2:.95}}
function choVe(fn){const g=V.exit;if(calm||trip||house.on||S.map!=='market'||!g)return fn();const h=g.h||120;pan=drag=goal=null;glide=glideY=0;trip={t:0,T1:.8,T2:0,live:1,k:{x:g.x-CX,y:g.y-h*.45},S2:vuaKhit(g.w*.8,h*.7),fn}}
/** Lao từ bản đồ vào khu trồng k, tới nơi thì gọi fn; raKhu là lùi ra lại bản đồ. */
function vaoKhu(k,fn){if(pho())doiTG(k==='cay'?'orchard':'garden');if(calm||!tg()||house.on||trip)return fn();const b=cuaO(k);pan=drag=goal=null;glide=glideY=0;trip={t:0,T1:1.05,T2:0,live:1,b,S2:vuaKhit(b.w,b.h),fn,c0:[CX,CY]}}
function raKhu(k){if(calm||!tg()||house.on)return;const b=cuaO(k);goal=null;glide=glideY=0;cam2(b.x-VW/2,b.y-VH/2);trip={t:0,T1:0,T2:.95,b,S2:vuaKhit(b.w,b.h)}}
/** Đổi hẳn sang thế giới của khu id, không hiệu ứng. */
function doiTG(id){if(id==='city')chuanBi(night()>.5);pan=drag=goal=null;glide=glideY=0;S.map=id;V=OM[id];khuT=1;ball=null;sel=null;if(nv.co)nv.nhay(...TG.noiO(id).d);view0();camHome();ui()}
/** Mỗi khung hình: tiến đoạn đổi cảnh. */
function tripStep(dt){if(!trip)return;trip.t+=dt;if(house.on)return void(trip=null);if(trip.live){const m=em3(lao(clamp(trip.t/trip.T1,0,1))),b=trip.b;if(b)cam2(tron(trip.c0[0],b.x-VW/2,m),tron(trip.c0[1],b.y-VH/2,m));if(trip.t>=trip.T1){const f=trip.fn;trip=null;f()}}else if(trip.t>trip.T1+trip.T2)trip=null}
/** Chuyển màn hình sang map khác. */
function goMap(id){if(quan.on)return quan.leave();if(market.on)return tip('Bạn đang ở chợ. Bấm cổng Ra phố để về');if(S.maps.includes(id))showMap(id)}
/** Bấm biển hoặc bản đồ: có nhân vật thì đi bộ hoặc tới ngay, chưa có thì chỉ đưa màn hình tới. */
function toiKhu(id,cach='di'){if(quan.on)quan.leave();if(market.on)return tip('Bạn đang ở chợ. Bấm cổng Ra phố để về');if(!S.maps.includes(id))return;if(!tg())showMap(id);if((id==='city')!==pho()&&cach==='di')return bay.di(id==='city'?id:'farm',()=>{if(id!=='city'){if(nv.co)nv.di(...TG.noiO(id).d);else showMap(id)}});if(!nv.co||cach==='xem')return showMap(id);if((id==='city')!==pho())return showMap(id);const d=TG.noiO(id).d;if(cach==='ngay'){nv.nhay(...d);datKhu(id);khuT=1;camHome()}else nv.di(...d)}
function showMap(id,quick){const a=tg(),b=ngoai(id);bay.huy();if(id==='city')chuanBi(night()>.5);if(a&&b&&ready&&(id==='city')!==pho()){if(!quick&&!house.on&&!bay.on)nhayCanh({x:VW/2,y:VH/2,w:VW/3,h:VH/3},.4,.7);doiTG(id);save();return}
 if(a&&b&&ready){S.map=id;V=OM[id];khuT=3;const d=TG.noiO(id).d;if(quick)cam2(d[0]-VW/2,d[1]-VH*.56);else camTo(()=>d[0],()=>d[1]);ball=null;save();ui();return}
 if(!quick&&ready&&id!==S.map&&!house.hall)hop(S.map,id);const was=S.map;S.map=id;document.body.classList.toggle('atmarket',['market','resto','mall','casino'].includes(id));document.body.classList.toggle('atquan',id==='resto');if(a!==b||(was==='resto')!==(id==='resto'))layout();if(b&&!a&&nv.co)nv.nhay(...TG.noiO(id).d);sel=['market','resto','mall','casino'].includes(id)?null:sel;ball=null;drag=null;rub=null;view0();camHome();if(id==='city'&&!a){const d=cuaO(was);if(d){if(nv.co)nv.nhay(d.x,(was==='mall'?OM.city.shops[1].y:was==='casino'?OM.city.casino.y-24:OM.city.hall.y)+62);goal=null;glide=glideY=0;cam2(d.x-VW/2,d.y-VH*.52)}}save();ui()}
new ResizeObserver(layout).observe($('stage'));
const yardI=()=>({x0:60,x1:WI-60,y0:HZI+100,y1:HI-16}),yard=()=>tg()?{x0:gx()+40,x1:gx()+W-40,y0:40,y1:H-30}:yardI();
/** Khung quy đổi u, v của bé: ngoài trời theo khung của khu trong thế giới (đi giữa hai khu thì vượt ra ngoài 0..1), còn lại theo màn hình riêng. */
const khungO=m=>m==='beach'&&canBien?null:TG.KH[m]||(m==='house'?TG.KH.farm:null);
const X=p=>{const k=khungO(p.m);return k?k[0]+p.u*(k[2]-k[0]):p.u*WI},Y=p=>{const k=khungO(p.m),y=yardI();return k?k[1]+p.v*(k[3]-k[1]):y.y0+p.v*(y.y1-y.y0)};
const setXY=(p,x,y)=>{if(!Number.isFinite(x)||!Number.isFinite(y))return;const k=khungO(p.m),q=yardI();if(k){const g=p.m==='city'?PX:0;p.u=(clamp(x,g+20,g+TG.W-20)-k[0])/(k[2]-k[0]);p.v=(clamp(y,20,TG.H-10)-k[1])/(k[3]-k[1]);return}p.u=clamp(x,40,WI-40)/WI;p.v=clamp((y-q.y0)/(q.y1-q.y0),-.6,1)};
const inE=(x,y,o,k=1)=>((x-o.x)/(o.rx*k))**2+((y-o.y)/(o.ry*k))**2<1;
const pool=m=>OM[m]?.pond||OM[m]?.water,couch=m=>m==='city'?null:OM[m]?.rest; // chỗ nằm nghỉ, hiện chỉ suối nước nóng có
const blocked=(x,y,m)=>khungO(m)?TG.tuong(x,y):(OM[m].water&&inE(x,y,OM[m].water,1.150))||(OM[m].solid||[]).some(o=>inE(x,y,o,1.100));
function spot(m='farm'){if(khungO(m))return TG.cho(m);const y=yardI(),W=WI;for(let i=0;i<20;i++){const a=rnd(y.x0,y.x1),b=rnd(y.y0+10,y.y1);if(!blocked(a,b,m))return[a,b]}return[W*.4,(y.y0+y.y1)/2]}

/* ---------- Vẽ nền ---------- */
const ell=(g,x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const grad=(g,y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
function paintBg(){
 bg=document.createElement('canvas');bg.width=Math.round(W*Z*dpr);bg.height=cv.height;const g=bg.getContext('2d');g.scale(dpr*Z,dpr*Z);
 mapOf(S.map).paint(g,env())}
const KNHA=1.12;
/** Nhà gỗ vẽ sẵn một lần cho mỗi kiểu, màu, ngày hay đêm, để phóng to thu nhỏ không phải vẽ lại. */
let nhaK='',nhaC=null;function barn(g){const{x,y}=O.barn,k=KNHA,q=S.son?.kieu+JSON.stringify(S.son?.home||0)+bgN;if(q!==nhaK){nhaK=q;const a=document.createElement('canvas');a.width=760;a.height=620;const h=a.getContext('2d');h.scale(2,2);h.translate(190,270);nhaArt(h,{n:bgN},S.son);nhaC=a;createImageBitmap(a).then(b=>{if(nhaK===q)nhaC=b},()=>{})}g.drawImage(nhaC,x-190*k,y-270*k,380*k,310*k)}

/* ---------- Vật thể ---------- */
const ic=(k,x,y,s,g=c)=>{const i=IMG[k];if(!i.complete||!i.naturalWidth)return false;g.drawImage(i,x-s/2,y-s/2,s,s);return true};
/** Bàn ăn ngoài sân, món bày thật theo S.table. */
function drawTable(){veBan(c,{x:O.trough.x,y:O.trough.y,cap:banC(),mon:S.table,ic,t:T,calm,night:night(),rong:banW()})}
/** Một chỗ đứng quanh bàn. */
const quanhBan=()=>{const a=choAn(banC(),banW());return[O.trough.x+a.dx,O.trough.y+a.dy]};
/** Biển chỉ đường: Khu vườn và Thành phố. */
function drawSign(){const{x,y}=O.sign,o=market.isOpen();ell(c,x+4,y+3,30,7,'#2f7a3366');rr(c,x-6,y-112,12,115,3,'#7a4a22');rr(c,x-6,y-112,4,115,2,'#9a6432');poly(c,'#7a4a22',[x-9,y-110],[x,y-124],[x+9,y-110]);
 const b=(yy,t,f,d,sub)=>{poly(c,d,[x-62,yy+3],[x+46,yy+3],[x+66,yy+18],[x+46,yy+33],[x-62,yy+33]);poly(c,f,[x-62,yy],[x+46,yy],[x+66,yy+15],[x+46,yy+30],[x-62,yy+30]);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='800 17px "Baloo 2",sans-serif';c.fillText(t,x-4,yy+(sub?10:16));if(sub){c.font='700 11.500px "Baloo 2",sans-serif';c.fillText(sub,x-4,yy+23)}};
 b(y-104,'Khu vườn','#3f9246','#2b6a33');b(y-66,'Thành phố','#e2532f','#a93a1f',o?'Chợ đang mở':'Nhà hàng, chợ')}
/** Ruộng thu nhỏ trên bản đồ: từng ô nhỏ, tấm biển mời vào và dấu nhắc khi có việc. */
const RU={x:2400,y:905};
const DATM=[['#7a4a29','#5b341a'],['#a2492c','#6d2a16'],['#4a3a30','#2c211b']];
function drawPlot(o,p,t){ell(c,o.x,o.y+1,o.r*1.15,o.r*.62,DATM[p.d||0][p.w&&p.p?1:0]);if(p.p)drawCrop(c,p,o,{t,calm});if(p.x){c.strokeStyle='#b39a62';c.lineWidth=2;for(const u of[-6,0,6]){c.beginPath();c.moveTo(o.x+u,o.y);c.lineTo(o.x+u-1,o.y-5);c.stroke()}}}
/** Tấm biển mời vào khu trồng: x, y là chân biển; n việc hái, v việc chăm. */
function drawBien(x,y,m,n,v,t){c.font='800 19px "Baloo 2",sans-serif';const w=c.measureText(m).width+44;for(const u of[-w*.33,w*.33])rr(c,x+u-4,y-46,8,52,3,'#7a4a22');rr(c,x-w/2,y-60,w,40,9,'#7a4a22');rr(c,x-w/2+4,y-56,w-8,32,7,'#f4d8a8');c.textAlign='center';c.textBaseline='middle';c.fillStyle='#5b3620';c.fillText(m,x,y-39);c.textBaseline='alphabetic';if(n)bubble(x+w/2+16,y-34,'basket',.9,t);else if(v)bubble(x+w/2+16,y-34,'can',.9,t)}
const BC={x:640,y:424};function drawRuong(t){const L=S.plots.map(state);drawBien(RU.x,826,'Vào ruộng',L.filter(s=>s==='ripe').length,L.filter(s=>['dry','weed','bug','dead'].includes(s)).length,t)}
function drawVaoCay(t){const L=S.trees.map(treeState);drawBien(BC.x,BC.y,'Vào vườn cây',L.filter(s=>s==='ripe').length,L.filter(s=>s==='dry').length,t)}
const trungRuong=(x,y)=>Math.abs(x-RU.x)<168&&y>y0R&&y<1000,y0R=764;
function bubble(x,y,k,s,t){const b=calm?0:Math.sin(t*4+x)*2;c.save();c.translate(x,y+b);c.scale(s,s);poly(c,'#fff',[-6,-8],[6,-8],[0,2]);rr(c,-20,-44,40,38,14,'#fff');ic(k,0,-25,27);c.restore()}
function drawDecor(k){
 if(k==='tree'){const{x,y}=O.tree;ell(c,x+8,y,58,13,'#2f7a3366');poly(c,'#6d3f1b',[x-9,y],[x-6,y-70],[x+7,y-70],[x+12,y]);for(const[a,b,q,f]of[[-34,-84,34,'#f285a9'],[34,-86,34,'#ee7ba1'],[0,-70,34,'#ee7ba1'],[-16,-114,34,'#ffb3cb'],[20,-112,32,'#ff9dbd'],[-28,-94,18,'#ffd0de'],[6,-124,16,'#ffd0de']])ell(c,x+a,y+b,q,q*.9,f)}
 if(k==='flowers'){const{x,y}=O.flowers;rr(c,x-56,y-16,112,20,6,'#a5662f');rr(c,x-56,y-16,112,6,3,'#c98a4c');for(let i=0;i<7;i++){const a=x-46+i*15.500,b=y-28-(i%2)*9;c.strokeStyle='#3f9b36';c.lineWidth=3;c.beginPath();c.moveTo(a,y-15);c.lineTo(a,b);c.stroke();const f=['#f0487a','#ffc93c','#b98cf0','#fff'][i%4];for(let q=0;q<5;q++)ell(c,a+Math.cos(q*1.257)*5,b+Math.sin(q*1.257)*5,4.200,4.200,f);ell(c,a,b,3,3,'#e59a1c')}}}
function drawLamp(o){ell(c,o.x+3,o.y+1,12,4,'#2f7a3366');rr(c,o.x-3,o.y-92,6,93,2,'#6d3f1b');rr(c,o.x-3,o.y-92,30,5,2,'#6d3f1b');ell(c,o.x+22,o.y-70,13,16,'#ff5a4d');ell(c,o.x+22,o.y-70,6,15,'#ffd25e')}

/* ---------- Các bé ---------- */
let K=.86; // cỡ vẽ của sprite; ngoài trời nhỏ hơn cho hợp thế giới rộng (layout)
// Hình đã giải nén sẵn và vẽ thử một điểm, để lần đầu bé hiện ra không bị khựng
const am=b=>{c.save();c.globalAlpha=.01;c.drawImage(b,0,0,1,1,0,0,1,1);c.restore()};
function load(id){if(A[id])return A[id];const i=A[id]=new Image,u='pets/'+id+'.webp';let n=0;
 // Rớt mạng thì tự tải lại, thưa dần tới 15 giây một lần
 i.ok=new Promise(r=>{i.onload=()=>createImageBitmap(i).then(b=>{i.bm=b;am(b)},()=>{}).then(r);i.onerror=()=>{r();n++;if(n===1)tip('Mạng chập chờn, đang tải lại hình các bé');setTimeout(()=>{i.src=u+'?r='+n},Math.min(15000,1000*2**(n-1)))}});
 // Giải nén từ tệp thô chạy ở luồng phụ, không làm đứng màn hình như giải nén từ thẻ ảnh. Hỏng ở đâu thì quay về cách cũ.
 const ok=i.ok;i.ok=fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(createImageBitmap).then(b=>{i.bm=b;Object.defineProperty(i,'naturalWidth',{value:b.width});am(b)}).catch(()=>{i.src=u;return ok});return i}
const has=id=>S.pets.some(p=>p.id===id)||S.g.rest.some(p=>p.id===id);
/** Cho bé ra sân từ cửa chuồng. */
function enter(s){s.m='farm';S.pets.push(s);fixRooms(S);const p=mk(s);pets.push(p);load(s.id);const[a,b]=spot();setXY(s,O.barn.x,O.barn.y+20);walk(p,a,b,true,()=>go(p,'happy',2.500))}
/** Nhận một chibi: bé mới thì ra sân (hết chỗ thì nghỉ trong chuồng), bé đã có thì thành bản trùng. */
function receive(id){if(!S.g.ever.includes(id))S.g.ever.push(id);if(has(id)){S.g.dup[id]=(S.g.dup[id]||0)+1;return'dup'}const s=newPet(id,.17,.05);if(S.pets.length<room()){enter(s);return'farm'}S.g.rest.push(s);return'rest'}
/** Bản trùng tự bán ngay, trừ khi bật Giữ bản trùng (S.g.giu) để ghép, nâng sao ở phòng thí nghiệm. Bé đủ 5 sao thì bản dư luôn tự bán. Trả về số xu nhận được. */
function banTrung(id){if(S.g.giu&&!(NEED[PETS[id].r]&&sao(id)>=MAXSAO)||!(S.g.dup[id]>0))return 0;S.g.dup[id]--;const x=SELL[PETS[id].r];S.coins+=x;return x}
const mk=s=>({s,id:s.id,st:'idle',wait:rnd(1,4),at:R()*3,since:rnd(0,40),dir:'D',z:0,vz:0,foam:0,get x(){return X(s)},get y(){return Y(s)}});
const go=(p,st,w)=>{if(st==='sleep'&&p.st!=='sleep'&&ready)voice(p.id,'sleep');p.eff=null;if(p.st!==st)p.at=0;p.st=st;p.wait=w};
/** Ngoài trời thì đi theo đường tìm được, vòng qua cây, ao, vách đá; lúc chạy bù (slow<1) thì đi thẳng cho nhẹ. p.han: thời gian đi tối đa. */
const walk=(p,x,y,fast,then)=>{p.L=null;p.han=0;if(khungO(p.s.m)&&p.s.m!=='house'&&slow===1){const a=[p.x,p.y];if(!TG.thang(a,[x,y])){const L=TG.tim(a[0],a[1],x,y);if(TG.tuong(...a)){const g=TG.trongGan(...a);if(g)L.unshift(g)}const e=L[L.length-1];if(e&&Math.hypot(e[0]-x,e[1]-y)>4&&Math.hypot(e[0]-x,e[1]-y)<170)L.push([x,y]);if(L.length>1)p.L=L;else if(e)[x,y]=e}let n=0,q=a;for(const e of p.L||[[x,y]]){n+=Math.hypot(e[0]-q[0],e[1]-q[1]);q=e}if(p.L)[x,y]=p.L.shift();p.han=n/(fast?90:26)+4}p.tx=x;p.ty=y;p.fast=fast;p.then=then||null;if(fast&&ready&&p.s.m===S.map&&!hid(p.id)&&ac&&R()<.12)voice(p.id,'run');go(p,'move',12)};
function anim(p){return p.st==='eat'&&!p.fo&&SPRITES[p.id].a.eat?'eat':p.fo?'grab':{idle:'idle',grab:'grab',sleep:'sleep',happy:'happy',pat:'smile',eat:'smile',work:'smile',bath:'smile',lounge:'sleep',move:p.fast&&(p.dir==='L'||p.dir==='R')?'run'+p.dir:'walk'+p.dir}[p.st]||'idle'}
const say=(p,k)=>fx.push({k,m:p.s.m,x:p.x+rnd(-20,20),y:p.y-100-p.z,vx:rnd(-12,12),vy:-46,l:1.100,s:26});
const minStat=p=>{let i=0;p.s.s.forEach((v,j)=>{if(v<p.s.s[i])i=j});return i};
function love(p,n){const a=level(p.s);p.s.xp+=n*(farmOf(p.id).love??1);if(level(p.s)>a){cheer(p,20);const b=5+level(p.s)*2;S.coins+=b;SFX.up();for(let i=0;i<8;i++)say(p,'heart');go(p,'happy',2.500);voice(p.id,'joy',true);tip(`${PETS[p.id].n} thân thiết hơn: cấp ${a+1}, thưởng ${b} xu`)}}
function gain(p,i,n){p.s.s[i]=clamp(p.s.s[i]+n)}
function quest(k){guide.note(k);for(const q of S.q)if(q.k===k&&!q.d&&++q.n>=QUEST[k][1]){q.d=true;S.coins+=QUEST[k][2];if(k!=='sleep'&&k!=='bath')cap.them(10,'viec');SFX.up();tip(`Xong việc: ${QUEST[k][0]}. Nhận ${QUEST[k][2]} xu`)}}
function pat(p){if(p.st==='sleep'){go(p,'idle',2);voice(p.id,'wake',true);if(p.s.s[3]<55){annoy(p,22);p.feT=4}return tip(PETS[p.id].n+' đã thức dậy')}
 if(p.st==='bath'||p.st==='eat')return;SFX.pat();voice(p.id,'pat');say(p,'heart');go(p,'pat',1.300);quest('pat');if(!(p.cool>0)){const k=farmOf(p.id).pat??1;gain(p,2,9*k);cheer(p,7*k);love(p,1.500);p.cool=6;cap.them(1,'be')}}
const eatFx=(p,k)=>{const f=FOOD[k]?FOOD[k].slice(2):[RAW[k]||0,2,0];{const n=farmOf(p.id).food??1;gain(p,0,f[0]*n);gain(p,2,f[1]*n);gain(p,3,f[2]*n)}cheer(p,isFav(p.id,k)?13:4)},isFav=(id,k)=>PETS[id].fav===k||DFAV[id]===k;
/** Lấy một phần đồ ăn hoặc nguyên liệu ra khỏi kho; hết thì trả về false. */
function takeFood(k){if(S.food[k]>0){S.food[k]--;return true}if(S.store[k]>0){S.store[k]--;return true}return false}
const stash=(k,n)=>{if(FOOD[k])S.food[k]=(S.food[k]||0)+n;else S.store[k]=(S.store[k]||0)+n};
function feed(p,f){
 const n=panels.label(f);if(!panels.have(f)){SFX.no();return tip(`Hết ${n.toLowerCase()} rồi. ${DISH[f]?'Nấu thêm ở bếp':f==='carrot'?'Trồng thêm ở Khu vườn':'Mua thêm ở chợ'}`)}
 if(p.s.s[0]>=96){SFX.no();return tip(PETS[p.id].n+' no căng rồi')}
 takeFood(f);leaveJob(p);const fav=isFav(p.id,f),w=p.wish?.k===f;eatFx(p,f);if(fav)gain(p,2,20);if(w){p.wish=null;gain(p,2,16);talk(p,'Đúng món mình đang thèm!')}love(p,(fav?6:3)+(w?4:0)+(DISH[f]?2:0));p.eat=f;go(p,'eat',1.800);SFX.eat();voice(p.id,'eat',true);quest('feed');cap.them(1,'be');if(fav||w){say(p,'heart');say(p,'heart');if(fav)tip('Đúng món '+PETS[p.id].n+' thích nhất')}ui()}
function wash(p,n){if(p.st==='sleep')go(p,'idle',1);const b=p.s.s[1];if(b>=100)return;gain(p,1,n*(S.up.soap?2:1));p.foam=1.200;p.wd=(p.wd||0)+p.s.s[1]-b;if(p.s.s[1]>=100){if(p.wd>12){love(p,4);quest('bath');SFX.up();voice(p.id,'joy')}p.wd=0;cheer(p,5);gain(p,2,farmOf(p.id).bathfun||0);say(p,'heart');if(p.st!=='bath')go(p,'happy',1.500)}}
/** Đi bộ ra mép sân rồi sang map khác; tới nơi thì làm tiếp việc then. */
/** Trong nhà và ngoài sân: mỗi bé chỉ ở một nơi. p.m==='house' là đang trong nhà. */
const inside=()=>pets.filter(p=>p.s.m==='house'),roomy=()=>inside().filter(p=>p.s.r==='hall').length<cap2();
const kindOf=r=>r?.startsWith('bed')?'bed':r,cap2=()=>VW<760?4:7;
let cur='hall'; // phòng đang xem
/** Đổi phòng; fn chạy khi bé đã sang tới nơi. */
function setRoom(p,r,fn){if(p.s.r===r)return fn?.();if(p.outing)return;const f=()=>{p.outing=false;p.s.r=r;p.via='door';fn?.()};if(house.hall&&cur===p.s.r){p.outing=true;house.through(p.id,f)}else f()}
/** Từ bất cứ đâu đi về nhà, vào phòng r. */
function goHouse(p,r,fn){if(p.s.m==='house')return setRoom(p,r,fn);if(p.s.m!=='farm')return travel(p,'farm',()=>goHouse(p,r,fn));walk(p,O.barn.x+rnd(-14,14),O.barn.y+6,!!p.s.c,()=>{goHome(p,r);fn?.()});p.wait=25}
/** Về giường của mình; chưa có giường thì xem straw(). */
/** Mỗi tối từ 19 giờ các bé tự chọn phòng và bạn cùng phòng một lần; ngay: chọn liền. Bé đang ngủ thì để yên. */
function chonGiuong(ngay){if(!ngay&&(S.bedn===S.day||S.t<19*60||S.hd>=0||S.pets.length<2))return;S.bedn=S.day;const T=tuChon(S,(a,b)=>social.pts(a,b),id=>(farmOf(id).quiet??1)>1,pets.filter(p=>p.st==='sleep').map(p=>p.id));if(!T.length){if(ngay)tip('Các bé vẫn thích phòng đang ở');return}
 const i=T[0],b=mates(S,S.beds[i]).find(k=>k!==i);tip(T.length>2?`${T.length} bé vừa tự đổi phòng ngủ`:`${PETS[i].n} dọn sang phòng ngủ ${S.beds[i]}${b?`, ở cùng ${PETS[b].n}`:', ở một mình'}`);const p=pets.find(p=>p.id===i);if(p&&b&&p.s.m===S.map)talk(p,`Tối nay mình ngủ chung với ${PETS[b].n} nha!`);if(house.on)roomUi();save()}
function bedtime(p){const n=S.beds[p.id],r='bed'+n;if(!n||!S.rooms[r])return straw(p);goHouse(p,r,()=>go(p,'sleep',99))}
function leaveJob(p){if(p.job?.paid&&p.st==='work')S.seeds[p.job.k]=(S.seeds[p.job.k]||0)+1;p.job=null;p.tool=null;p.ask=false}
function goHome(p,r='hall'){p.s.m='house';p.s.r=r;p.via='';p.rw=r==='hall'?rnd(6,16):rnd(25,50);p.since=0;p.hw=rnd(70,170);p.z=p.vz=0;p.then=null;p.outing=false;p.di=0;setXY(p.s,O.barn.x,O.barn.y+14);go(p,'idle',1)}
function comeOut(p,then){if(then)p.outThen=then;if(p.outing)return;p.outing=true;house.goOut(p.id,()=>{p.outing=false;const f=p.outThen;p.outThen=null;if(p.s.m!=='house')return;p.s.m='farm';p.since=0;setXY(p.s,O.barn.x,O.barn.y+14);go(p,'idle',1);if(f)f();else walk(p,...spot(),R()<.4)})}
function travel(p,to,then){if(p.s.m==='house')return comeOut(p,then);
 const den=()=>{const x=p.x,y=p.y;p.s.m=to;p.since=0;setXY(p.s,x,y)};if(!khungO(p.s.m)||!khungO(to)){p.s.m=to;p.since=0;setXY(p.s,...spot(to));go(p,'idle',1);then?.();return}
 if((to==='city')!==(p.s.m==='city')){const[a,b]=to==='city'?TG.cuaBen:CUA;walk(p,a+rnd(-46,46),b+rnd(4,20),R()<.6||!!then,()=>{p.s.m=to;p.since=0;setXY(p.s,...(to==='city'?CUA:TG.cuaBen));const[x,y]=spot(to);walk(p,x,y,R()<.5||!!then,()=>{if(then)then();else go(p,'idle',rnd(1,3))});p.wait=25});p.wait=25;if(!then&&R()<.6)talk(p,pick(to==='city'?['Lên xe bay ra phố thôi!','Đi thành phố chơi nào!','Chờ mình với, xe sắp bay rồi!']:['Về nông trại thôi!','Bắt xe bay về nhà nào!']));return}
 const[a,b]=spot(to);walk(p,a,b,R()<.5||!!then,()=>{den();if(then)then();else go(p,'idle',rnd(1,3))});p.wait=25;if(!then&&R()<.6)talk(p,pick(LIFE[p.id].lines.travel))}
const talk=(p,txt)=>{p.line=txt;p.lineT=3.200};
/* ---------- Giãn bé: mỗi khu, mỗi phòng chỉ chứa vừa phải cho đỡ lag ---------- */
/** Số bé tối đa một khu ngoài trời, một phòng trong nhà (điện thoại ít hơn). */
const LIM=()=>PHONE.matches?5:8,LIMR=()=>PHONE.matches?3:5;
const dem=m=>pets.filter(p=>p.s.m===m&&!(p.di>0)),conCho=m=>dem(m).length<LIM(),THOI=['house','resto','market'];
/** Các phòng chơi (không tính phòng ngủ) còn chỗ. */
const phongVang=bo=>{const n={};for(const p of inside())n[p.s.r]=(n[p.s.r]||0)+1;return openRooms(S).filter(r=>kindOf(r)!=='bed'&&r!==bo&&(n[r]||0)<(r==='hall'?Math.min(cap2(),LIMR()):LIMR()))};
const khuVang=bo=>{const L=S.maps.filter(m=>m!==bo&&conCho(m)).map(m=>[m,dem(m).length+R()*2]).sort((a,b)=>a[1]-b[1]);return L[0]?.[0]};
let gianT=1;
/** Khu nào quá đông thì bé ở lâu nhất vào nhà, nhà hết chỗ thì sang khu vắng hơn. ngay: xếp luôn, không đi bộ (lúc mới vào game). */
function gian(dt,ngay){if(guide.giu||S.hd>=0)return;if(!ngay){for(const p of pets)if(p.di>0)p.di-=dt;if((gianT-=dt)>0)return;gianT=1.5}
 if(ngay){const n={};for(const p of inside())if(kindOf(p.s.r)!=='bed'&&(n[p.s.r]=(n[p.s.r]||0)+1)>LIMR()){const V=phongVang();if(V.length)p.s.r=pick(V)}}
 for(const m of new Set(pets.map(p=>p.s.m))){if(THOI.includes(m))continue;const L=dem(m);let du=L.length-LIM();if(du<=0)continue;
  const di=L.filter(p=>!viec.giu(p)&&(ngay||p.st==='idle'&&!p.job&&!p.duo&&!p.ask&&!p.s.c&&!p.sk&&!p.outing&&p.id!==sel&&!(p.s.s[0]<45&&S.table.length)&&p.s.s[1]>=22&&p.s.s[3]>=14)).sort((a,b)=>b.since-a.since);
  for(const p of ngay?di.slice(0,du):di.slice(0,2)){const V=phongVang();
   if(V.length){const r=pick(V);if(ngay){goHome(p,r);continue}p.di=40;if(m===S.map&&R()<.6)talk(p,pick(['Đông quá, mình vào nhà chơi nhé!','Mình vào nhà ngồi chút nha.','Nhường chỗ cho bạn khác nè!']));goHouse(p,r);continue}
   const k=khuVang(m);if(!k)return;if(ngay){p.s.m=k;setXY(p.s,...spot(k));continue}p.di=40;talk(p,`Đông quá, mình sang ${mapOf(k).n} nhé!`);travel(p,k,()=>{p.di=0;go(p,'idle',1)})}}}
/* ---------- Bé thích nấu ăn (thẻ có chef): rảnh thì vào bếp nấu rồi bưng ra bàn ăn ---------- */
const NAUNGAY=4; // số món một bé tự nấu mỗi ngày trong game
let bepT=3;
/** Món nấu được mà vẫn chừa 5 phần mỗi nguyên liệu; hay chọn món bé nào đó thích. */
function chonMon(){const du=i=>(S.food[i]||0)+(S.store[i]||0)-5,L=Object.keys(DISH).filter(k=>known(S,k)&&daNau(S,k)&&canCook(k,du));if(!L.length)return null;const F=L.filter(k=>pets.some(p=>isFav(p.id,k)));return pick(F.length&&R()<.7?F:L)}
function tuNau(dt){for(const p of pets)if(p.bepG){const b=p.bepG;if((b.t-=dt)<0||p.st==='grab'||p.s.m==='resto'||p.s.m==='market'){p.bepG=null;p.tray=null;if(p.tool==='pot')p.tool=null;continue}
  if(b.b===1&&p.st!=='work'){const k=b.k;p.tool=null;if(p.s.m!=='house'||p.s.r!=='kitchen'||!canCook(k,i=>(S.food[i]||0)+(S.store[i]||0))){p.bepG=null;continue}
   for(const[i,n]of Object.entries(DISH[k].need))for(let j=0;j<n;j++)takeFood(i);stash(k,1);b.b=2;b.t=70;p.tray=k;S.bep={d:S.day,n:(S.bep?.d===S.day?S.bep.n:0)+1};
   comeOut(p,()=>{walk(p,...quanhBan(),false,()=>{p.bepG=null;p.tray=null;if(S.table.length<BAN[banC()][0]&&S.food[k]>0){S.food[k]--;S.table.push(k);talk(p,pick(['Món nóng hổi đây, cả nhà ăn nào!','Mình nấu đó, ăn nhiều vào nha!','Ai đói thì lại đây nè!']));say(p,'heart');if(S.map==='farm')SFX.dig();tip(`${PETS[p.id].n} nấu ${DISH[k].n.toLowerCase()}, đã bày lên bàn ăn`);love(p,2);save();ui()}go(p,'happy',2)});p.wait=40})}}
 if((bepT-=dt)>0)return;bepT=4;if(loan.co('bep')||guide.giu||S.hd>=0||night()>.9||S.table.length>=BAN[banC()][0]||S.bep?.d===S.day&&S.bep.n>=NAUNGAY)return;
 for(const p of pets){if(!farmOf(p.id).chef||(p.bepC=(p.bepC??rnd(20,60))-4)>0)continue;if(viec.giu(p)||p.st!=='idle'||p.bepG||p.job||p.duo||p.ask||p.s.c||p.sk||p.outing||p.di>0||p.id===sel||['resto','market'].includes(p.s.m)||p.s.s[0]<50||p.s.s[3]<30||p.s.s[1]<25)continue;
  const k=chonMon();p.bepC=rnd(130,240);if(!k)continue;p.bepG={k,t:120,b:0};talk(p,pick(['Vào bếp nấu gì cho cả nhà thôi!','Hôm nay mình nấu món này nha!','Bụng cả nhà để mình lo!']));goHouse(p,'kitchen',()=>{if(!p.bepG)return;p.rw=p.hw=120;p.tool='pot';p.bepG.b=1;go(p,'work',12)})}}
/** Trẻ con tới chỗ cần, nếu map này không có thì về nông trại. */
function toBath(p){const o=pool(p.s.m);if(!o)return travel(p,'farm',()=>toBath(p));walk(p,o.x+rnd(-.3,.3)*o.rx,o.y+Math.min(20,o.ry*.4),true,()=>{go(p,'bath',7);if(p.s.m===S.map)SFX.splash()});p.wait=20}
const toBed=p=>bedtime(p);
/** Chưa có giường: vào sảnh ngủ, sảnh đông thì nằm luôn trên cỏ. */
function straw(p){if(p.s.m==='house'||!roomy())return go(p,'sleep',99);goHouse(p,'hall',()=>go(p,'sleep',99))}
function toTable(p){if(p.s.m!=='farm')return travel(p,'farm',()=>toTable(p));walk(p,...quanhBan(),false,()=>{const i=[S.table.indexOf(p.wish?.k),S.table.findIndex(k=>isFav(p.id,k)),0].find(i=>i>=0);
 if(S.table.length){const k=S.table.splice(i,1)[0];eatFx(p,k);if(p.wish?.k===k)p.wish=null;const f=isFav(p.id,k);if(f){gain(p,2,14);say(p,'heart')}p.eat=k;love(p,f?3:1);go(p,'eat',1.900);if(S.map==='farm')SFX.eat();ui()}else go(p,'idle',1)});p.wait=25}
/** Các việc riêng của từng map do life.js chọn. */
function act(p,d){const m=p.s.m,L=OM[m],len=k=>rnd(...EFFECT[k].sec);if(d.line)talk(p,d.line);
 if((d.act==='swim'||d.act==='soak')&&L.water){const o=L.water,k=d.act;walk(p,o.x+rnd(-.55,.55)*o.rx,o.y+rnd(-.1,.45)*o.ry,k==='swim',()=>{go(p,'bath',len(k));p.eff=EFFECT[k].per});p.wait=25;return}
 if(d.act==='lounge'&&L.rest){walk(p,L.rest.x+rnd(-.6,.6)*L.rest.rx,L.rest.y+rnd(-2,10),false,()=>{go(p,'lounge',len('lounge'));p.eff=EFFECT.lounge.per});p.wait=25;return}
 if(d.act==='lap'&&L.lane){const o=L.lane,n=18;let a=Math.atan2((p.y-o.y)/o.ry,(p.x-o.x)/o.rx),i=0;const f=()=>{if(i++>n)return go(p,'happy',2);walk(p,o.x+Math.cos(a)*o.rx,o.y+Math.sin(a)*o.ry,true,f);p.eff=EFFECT.lap.per;a+=6.283/n};return f()}
 if(d.act==='chat'){const q=pets.filter(q=>q!==p&&q.s.m===m&&q.st==='idle')[0];if(q){q.wait=Math.max(q.wait,6);walk(p,clamp(q.x+(p.x<q.x?-58:58),50,W-50),q.y+2,false,()=>{for(const r of[p,q])if(r.st==='idle'){go(r,'happy',len('chat'));r.eff=EFFECT.chat.per;say(r,'heart')}});p.wait=20;return}}
 if(d.act==='pickfruit'&&L.spots){const i=S.trees.map((t,i)=>t.k?i:-1).filter(i=>i>=0);if(i.length){const o=L.spots[pick(i)];walk(p,o.x+rnd(-50,50),o.y+22,false,()=>go(p,'happy',2.500));p.wait=20;return}}
 if(d.act==='idle')return go(p,'idle',rnd(3,7));if(d.act==='happy')return go(p,'happy',2.200);
 const[a,b]=spot(m);walk(p,a,b,d.act==='run')}
function throwBall(x,y){const q=here().filter(p=>['idle','move','pat','happy'].includes(p.st)&&p.s.s[3]>15&&Math.hypot(p.x-x,p.y-y)<900);ball={x:CX+VW/2,y:CY+VH,z:30,tx:x,ty:y,t:0,sx:CX+VW/2,sy:CY+VH-10,by:null};SFX.grab();
 if(!q.length){tip(!pets.length?'Sân chưa có bé nào. Mở hòm trước nhé':!here().length?'Map này chưa có bé nào ghé chơi':'Các bé đang bận hoặc quá mệt để bắt bóng');return}
 q.sort((a,b)=>(a.x-x)**2+(a.y-y)**2).slice(0,3).forEach((p,i)=>walk(p,x+(i-1)*14,y+4,true,()=>{if(!ball||ball.by)return go(p,'idle',1);ball.by=p;ball.l=1.600;gain(p,2,24);gain(p,3,-5);gain(p,0,-2);love(p,3);quest('play');cap.them(1,'be');SFX.pat();voice(p.id,'joy',true);say(p,'heart');go(p,'happy',1.600)}))}
function think(p){const s=p.s.s,d=PETS[p.id];
 if(p.s.m==='market')return market.idle(p);if(p.s.m==='resto')return quan.idle(p);if(p.sk)return quan.hide(p);if(viec.think(p))return;if(p.s.c)return chores.carry(p);
 if(guide.giu){if(s[3]<14)return go(p,'sleep',99);if(p.s.m!=='farm')return travel(p,'farm');return act(p,{act:R()<.5?'walk':'idle'})} // đang hướng dẫn: bé quanh quẩn ở sân, không đi chơi, không làm vườn hộ
 if(p.s.m==='farm'&&Math.min(...s)>45&&phongVang().length&&inside().length<pets.length*.6&&R()<(night()>.5?.16:.07)){walk(p,O.barn.x+rnd(-14,14),O.barn.y+6,false,()=>{const V=phongVang();if(V.length)goHome(p,V.includes('hall')&&R()<.4?'hall':pick(V))});p.wait=25;return}
 if(s[3]<14||(night()>.9&&s[3]<(farmOf(p.id).owl?35:75)&&R()<.6))return toBed(p);
 if(s[0]<45&&S.table.length)return toTable(p);
 if(ngu.beCau(p))return;
 const crowd={};for(const q of pets)crowd[q.s.m]=(crowd[q.s.m]||0)+1;
 const ctx={map:p.s.m,open:S.maps.filter(m=>m===p.s.m||conCho(m)),stats:s,night:night(),crowd,since:p.since,rng:R,others:crowd[p.s.m]-1,sp:S.trees.filter(t=>t.k).length};
 const to=wander(p.id,ctx);if(to&&to!==p.s.m&&S.maps.includes(to))return travel(p,to);act(p,choose(p.id,ctx)||{act:'walk'})}
const here=()=>tg()?phoc.on?[]:pets.filter(p=>ngoai(p.s.m)&&(p.s.m==='city')===pho()):pets.filter(p=>p.s.m===S.map&&(S.map!=='resto'||(p.qf||0)===quan.floor)&&!phoc.on); // chơi chung thì phố chỉ có các bé đại diện
function step(p,dt){
 const s=p.s.s,d=PETS[p.id],zz=p.st==='sleep';p.at+=dt;p.cool=(p.cool||0)-dt;p.foam=Math.max(0,p.foam-dt);p.since+=dt;if(p.lineT>0)p.lineT-=dt;if(p.eff)p.eff.forEach((v,i)=>gain(p,i,v*dt));
 feelTick(p,dt,talk);const nt=farmOf(p.id),fe=FEEL[feelOf(p)],full=pets.filter(q=>q!==p&&q.s.m===p.s.m&&(p.s.m!=='house'||q.s.r===p.s.r)).length,nr=[nt.hunger??1,(nt.dirt??1)*vet.dirt(p),(nt.bored??1)*(full<1?nt.quiet??1:full>4?nt.party??1:1),(nt.tire??1)*viec.met(p)];
 const base=[100/420,100/540,100/400,100/600],calmF=1-(S.up.flowers?.18:0)-(S.up.tree?.25:0);
 for(let i=0;i<4;i++)if(!(i===3&&zz))s[i]=clamp(s[i]-base[i]*d.rate[i]*nr[i]*dt*slow*(zz?.4:1)*(i===1&&p.s.m==='resto'?.25:1)*(i===2?calmF:1)*(i===3&&p.st==='move'&&p.fast?2.500:1));
 if(nt.near&&!zz&&full)for(const q of pets)if(q!==p&&q.s.m===p.s.m&&(p.s.m!=='house'||q.s.r===p.s.r))gain(q,2,nt.near*dt/Math.max(1,full)*1.5);
 if(nt.gift&&!zz&&!p.duo&&p.s.m!=='resto'&&R()<nt.gift*dt/60){const k=pick(Object.keys(INGR));stash(k,1);say(p,'heart');if(p.s.m===S.map||p.s.m==='house'&&house.hall){fx.push({k,m:p.s.m,x:p.x,y:p.y-110,vx:0,vy:-30,l:1.4,s:34});talk(p,pick(['Mình có quà nè!','Xem mình nhặt được gì này!']))}if(!quan.on)tip(`${PETS[p.id].n} mang về một ${INGR[k].n.toLowerCase()}`)}
 if(zz){gain(p,3,dt*(S.up.lamp?3.200:2.200)*(nt.rest??1));if(s[3]>=100){love(p,3);quest('sleep');go(p,'happy',1.500)}}
 if(p.st==='bath'&&!p.eff){wash(p,dt*16);p.foam=1;if(p.s.m==='onsen')gain(p,3,dt*2);if(s[1]>=100&&p.wait<6)dryOff(p)}

 if(p.s.m==='house')return indoors(p,dt);
 if(p.st==='grab')return;
 if(p.z>0||p.vz){p.vz-=900*dt;p.z+=p.vz*dt;if(p.z<=0){p.z=0;p.vz=0;landed(p)}return}
 p.wait-=dt;
 if(p.st==='move'){const dx=p.tx-p.x,dy=p.ty-p.y,m=Math.hypot(dx,dy),v0=(p.fast?170:52)*dt*(p.s.m==='resto'?quan.stride(p):(nt.walk??1)*fe.v*viec.nhanh(p)),v=ruong.on?ruong.ham(p,v0,dt):v0;
  if(m<=v&&p.L?.length){setXY(p.s,p.tx,p.ty);[p.tx,p.ty]=p.L.shift()}else if(m<=v||p.wait<0&&(p.han-=dt)<0){if(m<=v)setXY(p.s,p.tx,p.ty);p.L=null;const f=m<=v&&p.then;p.then=null;go(p,'idle',rnd(1,4));f&&f()}
  else{setXY(p.s,p.x+dx/m*v,p.y+dy/m*v);p.dir=Math.abs(dx)>Math.abs(dy)*.7?(dx<0?'L':'R'):dy<0?'U':'D'}}
 else if(p.wait<0&&!zz){if(p.st==='work')p.s.m==='resto'?quan.idle(p):chores.finish(p);else if(p.st==='bath')dryOff(p);else if(p.st==='idle')think(p);else go(p,'idle',rnd(1,3))}}
/** Một nhịp của bé đang ở trong nhà: hưởng tác dụng của phòng, đổi phòng, đi ngủ, hoặc ra sân khi cần. */
function indoors(p,dt){const s=p.s.s,zz=p.st==='sleep';if(!zz)DOES[kindOf(p.s.r)]?.forEach((v,i)=>v&&gain(p,i,v*dt*(i===2?meGame(p.id,p.s.r):1)));
 if(p.st!=='idle'&&!zz&&(p.wait-=dt)<0)go(p,'idle',1);if(p.outing||p.duo)return;if(p.s.c&&p.s.r==='kitchen')chores.unload(p);if(zz)return;
 if(s[0]<45&&S.table.length)return comeOut(p,()=>toTable(p));if(s[1]<22&&p.s.r!=='bath')return comeOut(p,()=>toBath(p));
 if(viec.trongNha(p,dt))return;
 if((s[3]<16||(night()>.9&&s[3]<75&&R()<dt*.25))&&S.beds[p.id]&&p.st==='idle')return bedtime(p);
 p.hw=(p.hw??rnd(30,90))-dt;if(p.hw<0&&night()<.5){if(conCho('farm'))return comeOut(p);p.hw=rnd(15,30)}if(kindOf(p.s.r)==='bed'&&p.rw>4)p.rw=4;
 if((p.rw=(p.rw??15)-dt)<0){p.rw=rnd(35,80);const L=phongVang(p.s.r);if(L.length)setRoom(p,chonPhong(p.id,L))}}
const dryOff=p=>p.s.m==='farm'?walk(p,O.pond.x-O.pond.rx-40,O.pond.y+50,true):walk(p,...spot(p.s.m),true);
function landed(p){const x=p.x,y=p.y,m=p.s.m,a=pool(m),b=couch(m);if(a&&inE(x,y,a)){go(p,'bath',7);SFX.splash();for(let i=0;i<8;i++)fx.push({k:'drop',x,y:y-10,vx:rnd(-90,90),vy:rnd(-160,-80),g:420,l:.7,s:14})}
 else if(b&&inE(x,y,b,1.150))go(p,'sleep',99);else if(m==='farm'&&Math.abs(x-O.trough.x)<75*banW()&&Math.abs(y-O.trough.y)<45){setXY(p.s,x,O.trough.y+26);toTable(p)}else{if(khungO(m)&&TG.tuong(x,y)){const g=TG.trongGan(x,y);if(g)setXY(p.s,...g)}go(p,'idle',1.500)}}
function take(d){drops=drops.filter(o=>o!==d);S.coins+=d.n;if(d.m===S.map)SFX.coin();fx.push({m:d.m,txt:'+'+d.n,x:d.x,y:d.y-16,vx:0,vy:-40,l:.9});ui()}
function drawPet(p,t){
 const sp=SPRITES[p.id],a=sp.a[anim(p)],im=A[p.id],w=sp.w*K,h=sp.h*K,x=p.x,y=p.y-(p.s.m==='city'?TG.nang(p.x,p.y):0);
 ell(c,x,y,30-Math.min(12,p.z/8),8,'#1f5a2a55');const sn=sao(p.id);
 if(sn>=5){c.strokeStyle='#ffd45e';c.lineWidth=3;c.globalAlpha=.75+(calm?0:Math.sin(t*3)*.2);c.beginPath();c.ellipse(x,y,42,14,0,0,7);c.stroke();c.globalAlpha=.22;ell(c,x,y,42,14,'#fff1a8');c.globalAlpha=1}
 if(sn>=4)for(let i=0;i<5;i++){const k=calm?.5:(t*.6+i/5)%1,a=i*2.500;c.globalAlpha=Math.sin(k*Math.PI);sangSao(c,x+Math.cos(a)*38,y+Math.sin(a)*11-k*20,5,'#ffe27a')}c.globalAlpha=1;
 if(p.id===sel){c.strokeStyle='#ffc93c';c.lineWidth=3.500;c.beginPath();c.ellipse(x,y,38,12,0,0,7);c.stroke()}
 if(!im?.naturalWidth)return;
 const dur=Math.min(a[2],a[1]*.14),f=a[0]+Math.floor((calm&&p.st==='idle'?0:p.at)/dur*a[1])%a[1],sx=f%12*(sp.w+2),sy=(f/12|0)*(sp.h+2);
 const bath=p.st==='bath',dip=bath?26:0,one=a[1]<2&&!calm?Math.sin(p.at*(p.st==='move'?14:3)):0,dy=y-sp.foot*K-p.z+dip-(p.st==='move'?Math.abs(one)*7:0),cut=bath?h-(sp.h-sp.foot)*K-dip-4:h;
 c.drawImage(im.bm||im,sx,sy,sp.w,sp.h*cut/h,x-sp.cx*K,dy,w,cut);
 const top=dy+sp.top*K;
 if(p.s.s[1]<38&&!bath){c.globalAlpha=.75;for(const[a,b,r]of[[-13,34,5],[10,44,4],[-4,58,5],[14,28,3]])ell(c,x+a,y-b*1.250-p.z,r,r*.8,'#7a5228');c.globalAlpha=1}
 if(bath){const r=clamp(sp.w*K*.36,32,62);ell(c,x,y-2,r,7+r/16,'#a6e4f7');ell(c,x,y,r*.76,4+r/24,'#58bfe8')}
 if(p.foam>0)for(let i=0;i<9;i++){const q=i*2.400,r=5+i%3*2.500;ell(c,x+Math.cos(q)*26,y-52+Math.sin(q*1.700)*38-p.z+(calm?0:Math.sin(t*5+i)*2),r,r,'#ffffffd0')}
 if(p.st==='eat'&&p.eat)ic(p.eat,x+4,y-44+(calm?0:Math.sin(t*14)*3),30);
 if(p.st==='sleep'){c.fillStyle='#fff';c.font='800 18px "Baloo 2",sans-serif';c.textAlign='center';for(let i=0;i<3;i++){const q=calm?i/3:(t*.4+i/3)%1;c.globalAlpha=1-q;c.fillText('z',x+26+q*16,y-86-q*36)}c.globalAlpha=1}
 if(p.st==='work'&&p.tool)ic(p.tool,x+(p.job&&V.plots?0:26),y-34+(calm?0:Math.sin(t*9)*4),32);else if(p.tray){ell(c,x+22,y-36,17,5,'#8a5230');ell(c,x+22,y-38,15,4,'#c98a4c');ic(p.tray,x+22,y-51,30)}else if(p.ql)ic('so',x+24,y-32-p.z,28);else if(p.s.c)ic(p.s.c[0],x+24,y-30-p.z,26);
 if(p.st!=='grab')heads(p,x,top,t)}
/** Khoảng ngang mà bong bóng được phép nằm: trong màn hình nếu bé đang ở đó. */
const span=x=>house.hall?[0,VW]:x>CX-10&&x<CX+VW+10?[CX,CX+VW]:tg()?[x-600,x+600]:[0,W];
let FN=0; // số khung hình, để biết bong bóng nào vừa được vẽ
/** Bong bóng chat trên đầu bé: ảnh, câu nói, món muốn ăn, hoặc chỉ số đang thiếu. */
function heads(p,x,y,t=T){if(trongRuong(p)){p.bh=null;return}p.hx=x;p.hy=y;p.hf=FN;p.bh=null;if(p.pic||p.st==='sleep')return;if(ngu.xin(p)){p.bh=ngu.veXin(c,p,x,y,span(x),t);return}const m=minStat(p);
 if(p.lineT>0)speech(x,y-2,p.line);
 else if(p.wish){const b=calm?0:Math.sin(t*3+x)*2,h=y-6+b,sp=span(x),q=clamp(x,sp[0]+40,sp[1]-40);c.save();poly(c,'#fff',[x-7,h-9],[x+7,h-9],[x,h+1]);rr(c,q-36,h-58,72,50,16,'#fff');ic(p.wish.k,q-13,h-33,36);c.fillStyle='#d92f63';c.font='800 13px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('muốn',q+18,h-41);c.fillText(p.wish.shop?'mua':'ăn',q+18,h-26);c.restore();p.bh=[q-38,h-60,76,62]}
 else if(p.s.s[m]<35&&!(p.feT>0))bubble(x,y+2,STAT[m][1],1,t);else if(p.feT>0)bubble(x,y+2,'f_'+(p.fo||p.fe),p.fo?1.25:.95,t)}
const wishAt=(x,y)=>pets.find(p=>p.bh&&FN-p.hf<2&&x>p.bh[0]&&x<p.bh[0]+p.bh[2]&&y>p.bh[1]&&y<p.bh[1]+p.bh[3]);
function giveWish(p){if(ngu.xinTrung(p))return;const k=p.wish.k,n=panels.label(k).toLowerCase();if(p.wish.shop)return tip(`${PETS[p.id].n} muốn ${n}. Mua ở quầy hàng nhé`);if(social.has(k))return feed(p,k);SFX.no();tip(`Chưa có ${n}. ${DISH[k]?'Nấu ở phòng bếp':k==='carrot'?'Trồng ở Khu vườn':'Mua ở chợ'} nhé`)}

/** Bong bóng lời thoại, tự nép vào trong khung. */
function speech(x,y,txt){c.font='700 15px "Baloo 2",sans-serif';const w=c.measureText(txt).width+22,sp=span(x),a=clamp(x,sp[0]+w/2+6,sp[1]-w/2-6);c.save();poly(c,'#fff',[x-6,y-9],[x+6,y-9],[x,y]);rr(c,a-w/2,y-36,w,28,13,'#fff');c.fillStyle='#14381f';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,a,y-21);c.restore()}

/* ---------- Nhà gỗ ---------- */
const touchUi=matchMedia('(hover:none)').matches;
/** Vẽ một bé, chân ở gốc toạ độ của g. h: chiều cao của bé chuẩn (150 điểm ảnh); bé nhỏ vẫn nhỏ hơn. */
function sprite(g,id,k,at,h){const im=A[id],sp=SPRITES[id],a=sp.a[k]||sp.a.idle;if(!im?.naturalWidth)return;const q=h/150,dur=Math.min(a[2],a[1]*.14),i=a[0]+Math.floor((calm&&k==='idle'?0:at)/dur*a[1])%a[1];g.drawImage(im.bm||im,i%12*(sp.w+2),(i/12|0)*(sp.h+2),sp.w,sp.h,-sp.cx*q,-sp.foot*q,sp.w*q,sp.h*q)}
/** Nhân vật của bạn trong nhà: house.js giữ chỗ đứng, nhan-vat.js lo đi và vẽ. */
const nvNha={get co(){return nv.co},moi:(x,y)=>nv.moiO(x,y),buoc:(s,dt,v)=>nv.buocO(s,dt,v),ve:(g,s,co)=>nv.veO(g,s,co,0,0),vay:s=>nv.vayO(s)};
/** Cảnh riêng đang xem mà nhân vật cũng có mặt: quán (từng tầng), chợ, TTTM, tìm kho báu. cua: chỗ bước vào, toi: chỗ đứng lúc đầu. */
function nvCanh(){if(!ready||tg()||house.on||trip&&trip.t<trip.T1)return null;const m=S.map,h=HI-HZI,trongMan=x=>clamp(x,CX+70,CX+VW-70),khung=[50,W-50,(m==='resto'&&V.front||HZI+90)+14,HI-18],co=.6*K;
 if(m==='resto'){const fl=quan.floor,g=fl?V.stairs[fl]:V.gate;return{k:m+fl,cua:[g.x,g.y+26],toi:[trongMan(g.x+(g.x>W/2?-80:80)),HZI+h*.46],khung,co}}
 if(m==='casino')return{k:m,cua:[V.exit.x,V.exit.y+16],toi:[Math.max(V.exit.x-6,CX+60),V.exit.y+78],khung,co:.46*K};
 if(m==='market'||m==='mall')return{k:m,cua:[V.exit.x,V.exit.y+16],toi:m!=='market'?[trongMan(V.exit.x+120),HZI+h*.52]:[trongMan(V.front[0].x+90),HZI+h*.86],khung,co};
 if(canBien)return{k:'bien',cua:[trongMan(CX),HZI+h*.6],toi:[trongMan(CX+VW*.3),HZI+h*.62],khung,co};return null}
const house=createHouse({calm,sprite,env:()=>({nguoi:nvNha,W:VW,H:VH,vien:nhaVien(S.son),barn:{x:O.barn.x-CX,y:O.barn.y-CY},k:KNHA,night:night(),t:T,song:S.juke.now?.n,cooking:!!S.pot,room:describe(S,cur),pad:decor.on&&!LIE.matches?Math.max(0,(decor.height-$('dock').offsetHeight)/Z):0,
  pets:inside().filter(p=>p.s.r===cur&&!hid(p.id)).map(p=>({id:p.id,st:p.st,nau:p.bepG?.b===1,via:p.via,bed:p.st==='sleep'&&kindOf(cur)==='bed'?bedSpot(S,cur,mates(S,+cur.slice(3)).indexOf(p.id)):null}))}),
 onJuke:()=>juke.open(),onStain:()=>tip('Giữ tay trên vết bẩn để lau'),onItem:k=>pg.cham(k)?0:k==='ghichu'?open('ghichu'):k==='maybien'?lab.mo('ghep'):k==='ongnuoi'?lab.mo('sao'):open(k==='fridge'?'fridge':k==='stove'||k==='counter'?'cook':'table'),onEdit:done=>{if(done)save();decor.draw()},
 onRoom(id){cur=S.rooms[id]?id:'hall';roomUi();$('labB').hidden=cur!=='lab'},chat(g,id,x,y){const p=pets.find(p=>p.id===id);if(p)heads(p,x,y)},
 onPet(id){const p=pets.find(p=>p.id===id);if(p)tool==='food'?feed(p,food):pat(p)},
 onSwitch(v){const d=$('dock');$('labB').hidden=!v||cur!=='lab';if(v&&!LIE.matches&&!S.fold)d.style.height=d.offsetHeight+'px';document.body.classList.toggle('inhouse',v);if(v){$('outB').focus({preventScroll:true});$('rooms').querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})}else d.style.height=''}});
const viewUi=()=>{$('viewB').setAttribute('aria-pressed',house.top);$('viewB').textContent=house.top?'Góc nhìn gốc':'Nhìn từ trên'};
function turn(){house.top=S.hv=!house.top;viewUi();SFX.coin();save()}
$('viewB').onclick=turn;
function goIn(r){if(!ready||house.on||!tg()||bay.on)return;if(pho())doiTG('farm');datKhu('farm');cur=typeof r==='string'?r:'hall';roomUi();house.top=!!S.hv;viewUi();select(null);tool='hand';mouse=drag=rub=null;ui();SFX.dig();camTo(()=>O.barn.x,()=>O.barn.y+60);house.enter()}
$('houseB').onclick=goIn;$('houseB').onfocus=()=>house.focus($('houseB').matches(':focus-visible'));$('houseB').onblur=()=>house.focus(false);
$('labB').onclick=()=>lab.mo();$('outB').onclick=()=>house.leave();$('rooms').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.lock)return open('home');house.goRoom(b.dataset.r)};
// Lăn chuột trên hàng phòng thì cuộn ngang
$('rooms').addEventListener('wheel',e=>{const r=$('rooms');if(r.scrollWidth>r.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();r.scrollLeft+=e.deltaY}},{passive:false});
$('decorB').onclick=()=>{if(house.mode==='hall')decor.open()};$('foodB').onclick=()=>open('fridge');
function roomUi(){const L=openRooms(S),all=[...LEVELS.flatMap(l=>l[2])];if(put('rooms',[...(cur==='lab'?['lab']:[]),...all.filter(r=>L.includes(r)),...L.filter(r=>kindOf(r)==='bed')].map(r=>{const w=kindOf(r)==='bed'?mates(S,+r.slice(3)):[];return`<button data-r="${r}" ${r===cur?'aria-current="true"':''}${w.length?` aria-label="${nameOf(r)}, phòng của ${w.map(i=>PETS[i].n).join(' và ')}" title="${w.map(i=>PETS[i].n).join(', ')}"`:''}>${nameOf(r)}${w.length?`<span class="who">${w.map(i=>`<i class="mn" style="${faceN(i)[0]}">${faceN(i)[1]}</i>`).join('')}</span>`:''}</button>`}).join('')+all.filter(r=>!L.includes(r)).map(r=>`<button data-lock="1" class="lock" aria-label="${nameOf(r)}, chưa mở">${nameOf(r)}</button>`).join('')))$('rooms').querySelector('[aria-current]')?.scrollIntoView({block:'nearest',inline:'center'})}
/** Vào thẳng một phòng từ bất cứ đâu. */
function enterRoom(r){if(house.mode==='hall')return house.goRoom(r);if(house.on||market.on||quan.on)return;if(S.map!=='farm')showMap('farm',true);cur=S.rooms[r]?r:'hall';goIn(cur)}
addEventListener('keydown',e=>{if(house.mode!=='hall'||document.querySelector('dialog[open]'))return;if(decor.on){if(e.key==='Escape')decor.close();return}if(e.key==='Escape')house.leave();else if(e.key.toLowerCase()==='v'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)turn()});

/* ---------- Uma Jukebox ---------- */
const juke=createJuke({root:$('stage'),muted:()=>S.mute,talking:()=>!!(vNow&&ac&&ac.currentTime<vNow.end),pets:PETS,state:()=>S.juke,inside:()=>inside().filter(p=>!p.outing&&!hid(p.id)).map(p=>p.id),walk:(id,fn)=>house.toJuke(id,fn),save:()=>save(),tip:m=>tip(m),sfx:k=>SFX[k]?.(),coLab:()=>!!S?.lab,oNha:()=>house.hall&&cur!=='lab',moMay:()=>lab.mo(),vaoLab:()=>enterRoom('lab'),
 /* mã bí mật gõ vào ô link YouTube: mở phòng thí nghiệm; từ đó bản trùng được giữ lại để ghép */
 onMa(u){if(!dungMa(u))return false;if(!house.hall){tip('Mã này phải dùng ở máy Jukebox trong nhà');return true}const moi=!S.lab;if(moi){S.lab=1;S.g.giu=true;fixRooms(S);save(true)}SFX.up();enterRoom('lab');tip(moi?'Bức tường sau Jukebox mở ra... Bạn tìm thấy phòng thí nghiệm!':'Vào phòng thí nghiệm');return true},
 onLike(id){const p=pets.find(p=>p.id===id);if(p&&['idle','move'].includes(p.st)&&p.s.m==='house')go(p,'happy',2);voice(id,'joy',true)}});

/* ---------- Các phần riêng: vườn, chợ, tương tác, bảng, trang trí ---------- */
/** Lên xuống tầng trong quán: lao vào cầu thang (x, y), rồi lùi ra ở tầng mới, giống lúc ra vào nhà. */
const doiTang=(x,y)=>{if(quan.on&&!trip)nhayCanh({x:x-CX,y,w:70,h:110},.65,1)};
const G={get vet(){return vet},get don(){return don},get kiem(){return kiem},get kiemxu(){return kiem},get kho(){return kho},get pg(){return pg},get shopan(){return shopan},get ct(){return ctr},doiTang,calm,danhHieu,nhanBe(id){const where=receive(id);return{where,ban:where==='dup'?banTrung(id):0}},chao:id=>setTimeout(()=>voice(id,'hi',true,true),400),tieng,get S(){return S},get viec(){return viec},get chores(){return chores},toBed,toBath,toTable,get nong(){return nong},get ruong(){return ruong},TG,vaoKhu,raKhu,img:k=>IMG[k],quest:k=>quest(k),nhap(k,n){if(k==='carrot')S.food.carrot+=n;else S.store[k]=(S.store[k]||0)+n;for(let i=0;i<n;i++)quest('harvest')},lam:(x,y)=>nv.lam(x,y),muaHat(m){if(!market.on&&!market.isOpen())return tip('Chợ đang đóng cửa, mở 6 giờ tới 11 giờ sáng');if(quan.on)quan.leave();if(house.hall)house.leave();if(!market.on&&!market.start([],m))return false;setTimeout(()=>{if(market.on)open('stall:seed')},calm?100:950);return true},choRa,choVe,choAn:p=>giveWish(p),chonGiuong:n=>chonGiuong(n),get pets(){return pets},get nv(){return nv},get OM(){return OM},hid,get room(){return cur},get house(){return house},get market(){return market},get resto(){return quan},get son(){return son},get tttm(){return tttm},get nau(){return nau},bathe(id){const p=pets.find(p=>p.id===id);if(!p)return;gain(p,1,100);p.foam=1.6;p.wd=0;cheer(p,4)},get dex(){return dex},mapName:id=>mapOf(id).n,lookAt:p=>camTo(()=>p.x,()=>p.y??CY+VH*.56),SPR:SPRITES,sprite,load:id=>load(id),voices:id=>VOICE[id],speak:(id,n)=>speak(id,n),bonds:()=>social,night:()=>night(),cheer,slow:p=>1/((farmOf(p.id).work??1)*FEEL[feelOf(p)].v),repaint(){bg=null},relayout(){layout()},get admin(){return acts?.id==='admin'},ic:(...a)=>ic(...a),bubble:(...a)=>bubble(...a),speech:(...a)=>speech(...a),shadow:(x,y)=>ell(c,x,y,22,6,'#6b3a1e44'),jukebox:()=>juke.open(),pat:p=>pat(p),PETS,root:$('stage'),walk,go,travel,talk,tip,ui:()=>ui(),save:f=>save(f),SFX,gain,love,say,svg,pick,rnd,spot,setXY,take:takeFood,stash,goHouse,leaveJob,face:id=>face(id),capBan,get cap(){return cap},moKhu:id=>moKhu(id),voice,enterRoom,
 name:id=>PETS[id].n,fx:o=>fx.push(o),drops:(o,m)=>{if(m===S.map)SFX.splash();for(let k=0;k<5;k++)fx.push({m,k:'drop',x:o.x+rnd(-20,20),y:o.y-40,vx:0,vy:40,g:200,l:.45,s:13})},note:p=>fx.push({m:p.s.m,txt:'♪',x:p.x+rnd(-16,16),y:p.y-120,vx:rnd(-10,10),vy:-40,l:1}),
 meet(p,q,fn){if(p.s.m==='house'){if(house.hall&&p.s.r===cur)house.meet(p.id,q.id,fn);else fn();return}walk(p,clamp(q.x+(p.x<q.x?-58:58),50,W-50),q.y+2,false,fn);p.wait=20},
 show:showMap,open:v=>open(v),closeDlg(){if($('dlg').open)$('dlg').close()},redraw(){memo.db='';panel(true)},row:(...a)=>row(...a),buy:(...a)=>buy(...a),stallName:id=>OM.market.stalls.find(s=>s.id===id).n,
 exportCode:()=>'NTT1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S)))),readCode(t){try{const d=JSON.parse(decodeURIComponent(escape(atob(t.replace(/^NTT1\./,'').replace(/\s+/g,'')))));return valid(d)?d:null}catch{return null}},importSave(d){const cu=JSON.stringify(S);d.rs=RS;$('dlg').close();try{start0(d);if(boss())adminUp();swap()}catch(e){console.warn('nhập mã',e);start0(JSON.parse(cu));if(boss())adminUp();swap();return tip('Mã này bị hỏng nên không nhập được. Nông trại của bạn vẫn như cũ')}save(true);tip('Đã nhập nông trại từ mã sao lưu')}};
const kho=createKho(G,{cv,drops:()=>drops,cam:()=>tg()?{CX:0,VW:WI,W:WI,H:HI,HZ:HZI,Z}:{CX,VW,W,H,HZ,Z},tg,canh(v){if(canBien===v)return;if(v)hop('beach','market');canBien=v;sel=null;drag=pan=null;layout();camHome();ui()},camX:x=>{goal=null;glide=0;camX(x)},hand(){tool='hand';mouse=null;sel=null;ui()}});
const cauca=createCauCa(G,{can:()=>ngu.can(),moi:()=>ngu.moi,xong:(ca,hh)=>ngu.nhan(ca,hh),thoat:()=>ngu.cauXong()}),ngu=createNguNhan(G,{cau:cauca});G.ngu=ngu;
const shopan=createShopAn(G);
const phoc=createPho(G,{av:()=>acts.av,ten:()=>acts.ten,vung:()=>({x0:PX+160,x1:PX+3040,y0:350,y1:1890}),chan:(x,y)=>blocked(x,y,'city'),duong:(a,b,x,y)=>TG.tim(a,b,x,y),gan:(x,y)=>TG.trongGan(x,y)});
// Nhân vật của người chơi: đi ở mọi khu ngoài trời, không vào nhà, chợ, quán, trung tâm mua sắm
const nv=createNv({S:()=>S,admin:()=>boss(),canh:nvCanh,duoc:()=>tg()&&!phoc.on&&!bay.on,TG,ngoai:()=>tg(),tip:m=>tip(m),sfx:SFX,save:()=>save(),ui:()=>ui(),xu:svg('coin'),ring:(x,y)=>fx.push({m:S.map,k:'ring',x,y,vx:0,vy:0,l:.35,s:1}),nhat(x,y){const d=drops.find(d=>ngoai(d.m)&&d.z<8&&Math.hypot(d.x-x,d.y-y)<34);if(d)take(d)},look:(f,g)=>{if(!pan?.on&&!drag)camTo(f,g)},noi:(x,y,t)=>speech(x,y,t),bong:(x,y)=>ell(c,x,y,24,7,'#1f5a2a55'),suong:()=>tip('Phía trước là sương mù. Bản đồ sẽ mở rộng thêm sau')});
// Xe bay đưa đón giữa nông trại và thành phố
const bay=createBay({TG,nv,calm,sfx:SFX,S:()=>S,dem:()=>night()>.5,cam:()=>[CX+VW/2,CY+VH/2],quay:(x,y)=>{goal=pan=drag=null;cam2(x-VW/2,y-VH/2)},doi(id){doiTG(id)},xong(id){goal=null;if(nv.co){nv.nhay(...(id==='city'?CUA:TG.cuaBen));if(id==='city')nv.di(...TOI,true);else nv.di(TG.cuaBen[0]-150,TG.cuaBen[1]+24,true)}save();ui()}});
const thu=createThu(G,{acts:()=>acts});
let moiT=0,nvK='';/** Nút mở bảng nhân vật; tài khoản chưa có nhân vật thì mời tạo một lần. */
function nvNut(){const l=S.nv.l,k=JSON.stringify(l);$('nvB').hidden=true;/* nút riêng đã gộp vào bảng avatar, 26/12/2026 */if(k===nvK)return;nvK=k;$('nvB').classList.toggle('moi',!l);$('nvB').innerHTML=(l?`<svg viewBox="50 40 220 220" aria-hidden="true">${nvVe(l).replace(/class="[^"]*"/g,'')}</svg>`:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="12" r="6" fill="#33241d"/><path d="M4 32q0-12 12-12t12 12z" fill="#33241d"/></svg>')+`<span>${l?'Nhân vật':'Tạo nhân vật'}</span>`}
const pg=createPhongGame(G),viec=createViec(G),ctr=createCongTrinh(G),nong=createNong(G),loan=createLoAn(G),don=createDonDep(G),kiem=createKiemXu(G),cap=createCap(G),lab=createLab(G),ruong=createRuong(G),nau=createNau(G),gon=createGon({sfx:SFX,house,mute:()=>S.mute}),dex=createDex(G),quan=createQuan(G),son=createSon(G),dua=createDua(G),vet=createVet(G),tttm=createTttm(G),csn=createCasino(G),guide=createHuongDan({get S(){return S},get ruong(){return ruong},get pets(){return pets},get OM(){return OM},get tool(){return tool},get small(){return PHONE.matches},touch:touchUi,house,mapName:id=>mapOf(id).n,show:id=>{if(quan.on)quan.leave();if(market.on)market.leave();if(S.map!==id)showMap(id)},enter:()=>enterRoom('hall'),look:(x,y)=>camTo(()=>x,()=>y),xy(x,y){const b=cv.getBoundingClientRect();return[(x-CX)*Z+b.left,(y-CY)*Z+b.top,Z]},/* gọi một bé về sân cho bước cần có bé */goi(){const L=pets.filter(p=>!p.sk&&!p.outing&&!['resto','market'].includes(p.s.m)),p=L.find(p=>p.s.m!=='house')||L[0];if(!p)return;if(p.s.m==='house')return comeOut(p);leaveJob(p);p.s.m='farm';p.since=0;p.then=null;p.z=p.vz=0;setXY(p.s,O.barn.x+330,O.barn.y+160);walk(p,O.barn.x+120,O.barn.y+110,true)},dongBang:()=>$('dlg').close(),hand(){tool='hand';ui()},unfold:()=>fold(false),/* bé đứng che chỗ cần chạm thì đi ra chỗ khác */away(x,y,r){for(const p of here())if(['idle','move','happy'].includes(p.st)&&Math.abs(p.x-x)<r+44&&p.y>y-r-10&&p.y<y+r+130&&!(p.st==='move'&&p.fast))walk(p,clamp(x-240,60,W-60),clamp(p.y+30,yard().y0+30,yard().y1),true)},busy:()=>!ready||!!veil||!!document.querySelector('dialog[open],.case-overlay')||!!trip||house.on&&!house.hall||decor.on,tip:m=>tip(m),save:f=>save(f),sfx:SFX,ui:()=>ui()}),chores=createChores(G),market=createMarket(G),social=createSocial(G),panels=createPanels(G),decor=createDecor(G);
G.hoiMua=o=>panels.hoi(o);

kiem.dangKy();
/* ---------- Vòng lặp ---------- */
let slow=1; // các bé đói, bẩn chậm hơn một nửa khi bạn không nhìn
let last=0,acc=0,T=0,shellT=8;
/** Nút Lấy hết: gom xu đang chờ ở sạp, suối, trường đua, bãi biển, quầy nhà hàng, tiền bán lúc đi vắng và vỏ sò trên cát. */
function xuCho(){const L=kiem.ds(),q=S.quan,vo=drops.reduce((a,d)=>a+d.n,0),v=Math.round(q.afk?.xu||0);if(q.till>0)L.push(['quan','Nhà hàng',q.till]);if(v>0)L.push(['afk','Quán lúc vắng',v]);if(vo)L.push(['vo','Vỏ sò',vo]);return L}
function layXu(){const L=xuCho(),t=L.reduce((a,o)=>a+o[2],0);if(!t)return;for(const[k,,n]of L)if(k==='quan')S.quan.till=0;else if(k==='afk')S.quan.afk=null;else if(k==='vo')drops=[];else kiem.lay(k,true);const m=L.filter(o=>['quan','afk','vo'].includes(o[0])).reduce((a,o)=>a+o[2],0);S.coins+=m;SFX.coin();
 tip(`Đã lấy ${t.toLocaleString('vi-VN')} xu${L.length>1?': '+L.map(o=>`${o[1].toLowerCase()} ${o[2]}`).join(', '):' từ '+L[0][1].toLowerCase()}`);$('coins').classList.remove('nhay');void $('coins').offsetWidth;$('coins').classList.add('nhay');save(true);ui()}
function layNut(){const b=$('layB'),t=S.hd>=0?0:xuCho().reduce((a,o)=>a+o[2],0),h=t<=0||!tg();if(b.hidden!==h)b.hidden=h;if(!h&&put('layB',`${svg('coin')}<span>Lấy hết</span><b>${t.toLocaleString('vi-VN')}</b>`))b.setAttribute('aria-label',`Lấy hết ${t} xu đang chờ`)}
$('layB').onclick=layXu;
/** Lần đầu mở bản này: lời mời giao việc (vì các bé không còn làm rơi xu). */
function ngayMoi(n=1){S.day+=n;S.q=newQuests();tip(`Ngày ${S.day}. Có việc mới trong danh sách`)}
/** Admin chỉnh giờ (bấm đồng hồ): đặt giờ trong ngày, hoặc sang ngày sau. Không lùi ngày, kẻo hỏng các thứ tính theo ngày. */
const GIOS=[[6,'Chợ, quán mở'],[11,'Chợ đóng'],[12,'Giữa trưa'],[17,'Chiều'],[19,'Trời tối'],[22,'Quán đóng']];let gioN={h:'',m:''};
const gio2=(h,m)=>`${h}:${String(m).padStart(2,'0')}`,gioDung=()=>/^\d+$/.test(gioN.h)&&+gioN.h<24&&/^\d*$/.test(gioN.m)&&+gioN.m<60;
function datGio(h,m,ngay=0){if(!boss())return;S.t=h*60+m;if(ngay)ngayMoi(ngay);SFX.up();tip(`Đã chỉnh: ngày ${S.day}, ${gio2(h,m)}`);gioN={h:String(h),m:String(m).padStart(2,'0')};save(true);ui();redrawG()}
const redrawG=()=>{memo.db='';panel(true)};
function bangGio(){return`<p>Chỉ Admin có bảng này. Gõ giờ muốn đặt, hoặc bấm một mốc có sẵn.</p><div class="mq-n gio-n"><input data-gio="h" inputmode="numeric" autocomplete="off" maxlength="2" value="${gioN.h}" aria-label="Giờ, 0 tới 23"><b>:</b><input data-gio="m" inputmode="numeric" autocomplete="off" maxlength="2" value="${gioN.m}" aria-label="Phút, 0 tới 59"></div><p class="mq-l" role="status">${gioDung()?'':'Giờ từ 0 tới 23, phút từ 0 tới 59'}</p><div class="acts"><button class="buy big" data-datgio ${gioDung()?'':'disabled'}>Đặt giờ</button><button class="buy alt" data-ngaysau>Sang ngày ${S.day+1}, 6:00</button></div><h3>Mốc có sẵn</h3><div class="gio-l">${GIOS.map(([h,n])=>`<button data-moc="${h}"><strong>${h}:00</strong><small>${n}</small></button>`).join('')}</div>`}
$('clock').onclick=()=>{if(!S||!boss())return;const m=Math.floor(S.t);gioN={h:String(m/60|0),m:String(m%60).padStart(2,'0')};open('gio')};
let giuongT=8;
let m22T=6;function moi22(dt){if(S.moi22||S.hd>=0||(m22T-=dt)>0)return;if(house.hall||trip||ruong.on||cauca.on||quan.on||market.on||document.querySelector('dialog[open],.gacha-overlay')||S.pets.length<2){m22T=3;return}S.moi22=1;open('moi22');save()}
function tick(dt){hetNghe();moi22(dt);GHI.on=!S.lab&&house.hall;
 T+=dt;S.t+=dt*flow()*(market.on?.5:quan.speed);if(S.t>=1440){S.t-=1440;ngayMoi()}
 for(const p of pets)step(p,dt);gian(dt);tuNau(dt);chores.tick(dt);ctr.tick(dt);viec.tick(dt);loan.tick(dt);kiem.tick(dt);if((giuongT-=dt)<0){giuongT=5;chonGiuong()}pg.tick(dt);market.tick();csn.tick();quan.tick(dt);social.tick(dt);vet.tick(dt);don.tick(dt);kho.tick(dt);shopan.tick(dt);ngu.tick(dt);phoc.tick(dt);phoc.hud();nv.tick(dt);bay.buoc(dt);thu.tick(dt);if(pho())buocC(dt,night()>.5?1:0,nv.on?nv.p:null);
 if(S.pot&&(S.pot.t+=dt)>=DISH[S.pot.k].time){const k=S.pot.k;S.pot=null;stash(k,1);SFX.up();tip(`Nấu xong ${DISH[k].n.toLowerCase()}, đã cất vào tủ lạnh`);save()}
 for(const p of S.plots)tickPlot(p,dt);for(const p of S.trees)tickTree(p,dt);
 if(tg()&&!house.on&&!bay.on&&(khuT-=dt)<0&&!drag){khuT=.3;const p=!phoc.on&&nv.dangDi&&nv.p,k=TG.khuTai(...(p||[CX+VW/2,CY+VH*.56]),1.050);if(k)datKhu(k)}
 if(S.maps.includes('beach')&&(shellT-=dt)<0){shellT=rnd(18,34);if(drops.filter(d=>d.k).length<5){const[x,y]=TG.cho('beach');drops.push({k:'shell',m:'beach',x,y,n:2+(R()*4|0),z:0,v:0,l:0})}}
 for(const d of[...drops]){d.l+=dt;if(d.z>0||d.v>0){d.v-=700*dt;d.z=Math.max(0,d.z+d.v*dt);if(d.z===0)d.v=0}}
 for(const f of fx){f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.g)f.vy+=f.g*dt}fx=fx.filter(f=>f.l>0);
 if(ball){if(ball.t<1){ball.t=Math.min(1,ball.t+dt*1.700);ball.x=ball.sx+(ball.tx-ball.sx)*ball.t;ball.y=ball.sy+(ball.ty-ball.sy)*ball.t;ball.z=Math.sin(ball.t*Math.PI)*110}else ball.l=(ball.l??7)-dt;if(ball.l<0)ball=null}}
function draw(){
 if(hopOut())return;if(tg())return drawTG();{const n=night()>.5?1:0;if(n!==bgN){bgN=n;bg=null}}
 if(!bg)paintBg();const D=dpr*Z,cm=house.cam()||hopCam(),s=cm?.s||1,ox=cm?D*(cm.px-cm.dx*s):0,oy=cm?D*(cm.py-cm.dy*s):0, wx=ox-CX*D*s;c.setTransform(s,0,0,s,wx,oy);c.drawImage(bg,0,0);const t=T;
 if(S.map==='farm'){c.setTransform(D*s,0,0,D*s,ox,oy);house.outside(c,g=>{g.save();g.translate(-CX,0);barn(g);g.restore()},touchUi)}c.setTransform(D*s,0,0,D*s,wx,oy);
 const farm=S.map==='farm',M=mapOf(S.map);if(!farm)M.live(c,{...env(),t,calm,q:S.map==='resto'?quan.scene(night()):null});
 if(farm&&!calm){c.strokeStyle='#ffffff88';c.lineWidth=2;for(let i=0;i<3;i++){const q=(t*.25+i/3)%1;c.globalAlpha=(1-q)*.7;c.beginPath();c.ellipse(O.pond.x+(i-1)*36,O.pond.y+4,8+q*26,3+q*9,0,0,7);c.stroke()}c.globalAlpha=1}
 kho.nen(c);
 const L=farm?[[O.trough.y,drawTable],[O.sign.y,drawSign]]:VO.filter(o=>!(o.r>0)||o.x+o.r>CX-30&&o.x-o.r<CX+VW+30).map(o=>[o.y,()=>o.draw(c,{t,calm,n:bgN&&night()})]);
 if(V.spots)V.spots.forEach((o,i)=>{const q=S.trees[i];if(q?.k)L.push([o.y,()=>{drawTree(c,q,o,{t,calm});if(treeState(q)==='dry')bubble(o.x,o.y-(q.g<.5?50:100),'can',.85,t)}])});
 if(farm){if(S.up.tree)L.push([O.tree.y,()=>drawDecor('tree')]);if(S.up.flowers)L.push([O.flowers.y,()=>drawDecor('flowers')]);if(S.up.lamp)O.lamp.forEach(o=>L.push([o.y,()=>drawLamp(o)]))}
 for(const d of drops)if(d.m===S.map)L.push([d.y,()=>{ell(c,d.x,d.y+9,10,4,'#1f5a2a55');ic(d.k||'coin',d.x,d.y-d.z-2,28)}]);
 if(ball&&!(ball.by))L.push([ball.y,()=>{ell(c,ball.x,ball.y,11,4,'#1f5a2a55');ic('ball',ball.x,ball.y-12-ball.z,28)}]);
 if(S.map==='track'){const b=dua.bang(c,t);if(b)L.push(b)}if(S.map==='resto')L.push(...quan.draws(c,t,calm));if(phoc.on)L.push(...phoc.draws(c,t));L.push(...nv.draws(c));if(S.map==='city'&&S.quan.till>0)L.push([99998,()=>bubble(V.rest.x+132,V.rest.y-88,'coin',1.1,t)]);
 for(const p of here())if(p.st!=='grab'&&!hid(p.id))L.push([p.y,()=>{drawPet(p,t);if(ball?.by===p)ic('ball',p.x,p.y-40,28)}]);
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 const n=S.map==='resto'||S.map==='mall'||S.map==='casino'?0:night()*(S.map==='city'?.5:1);if(n>0){c.fillStyle=`rgba(22,28,92,${.46*n})`;c.fillRect(0,0,W,H);const lights=farm?[[O.barn.x,O.barn.y-30,90]]:M.lights(V);if(farm&&S.up.lamp)O.lamp.forEach(o=>lights.push([o.x+22,o.y-70,140]));c.globalCompositeOperation='lighter';for(const[x,y,r]of lights){const g=c.createRadialGradient(x,y,4,x,y,r);g.addColorStop(0,`rgba(255,196,96,${.42*n})`);g.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}c.globalCompositeOperation='source-over';
  c.fillStyle='#fff';for(let i=0;i<34;i++){c.globalAlpha=n*(.35+.6*((i*37%10)/10));c.fillRect((i*197.300)%W,(i*61.700)%(HZ*.6),2.200,2.200)}c.globalAlpha=1}
 for(const p of pets)if(p.st==='grab')drawPet(p,t);
 hieuUng();
 if(drag?.timer&&!drag.on&&!drag.rub&&!drag.held)vongGiu();
 kho.tren(c);
 if(mouse&&tool!=='hand'&&!drag&&!house.on)ic(cursorIcon(),mouse[0]+14,mouse[1]+10,34);
 c.setTransform(D,0,0,D,0,0);if(house.on)house.veil(c);else{if(wide())edges();if(trip)sang()}}
/** Chữ và hình bay lên. */
function hieuUng(){
 for(const f of fx){if(f.m&&!thay(f.m))continue;c.globalAlpha=Math.min(1,f.l*2);if(f.txt){c.font='800 20px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=5;c.lineJoin='round';c.strokeStyle='#14381f';c.strokeText(f.txt,f.x,f.y);c.fillStyle='#ffe08a';c.fillText(f.txt,f.x,f.y)}else if(f.k==='ring'){const q=1-f.l/.35;c.strokeStyle='#fff6b8';c.lineWidth=5*(1-q)+1;c.beginPath();c.ellipse(f.x,f.y,34+q*18,15+q*8,0,0,7);c.stroke()}else ic(f.k,f.x,f.y,f.s)}c.globalAlpha=1;}
/** Vòng đếm khi giữ tay trên bé. */
function vongGiu(){const q=(performance.now()-drag.t0)/HOLD;if(q>.25){c.lineWidth=6;c.lineCap='round';c.strokeStyle='#14381f66';c.beginPath();c.arc(drag.x,drag.y,24,0,7);c.stroke();c.strokeStyle='#ffc93c';c.beginPath();c.arc(drag.x,drag.y,24,-1.571,-1.571+6.283*Math.min(1,q));c.stroke()}}
const veQuan=(g,x,y,k)=>TG.quan(g,{ten:S.quan.n,n:bgN,l:lv(S,'bien'),st:quanStar(S),z:sizeOf(S),C:quanC(S.son?.quan)},x,y,k);
/** Vẽ thành phố: nền, nhà, người dân ở pho/canh.js; các bé, nhân vật, sạp nông sản xếp chung theo chiều sâu. */
function drawPho(){const n=night(),dem=n>.5?1:0;bgN=dem;chuanBi(!!dem);if(!C_.nen)return;const D=dpr*Z,cm=hopCam(),s=cm?.s||1,ox=cm?D*(cm.px-cm.dx*s):0,oy=cm?D*(cm.py-cm.dy*s):0,t=T,A=[CX-20,CY-20,VW+40,VH+40],hien=(x,y)=>x>CX-170&&x<CX+VW+170&&y>CY-60&&y<CY+VH+330;
 c.setTransform(D*s,0,0,D*s,ox-CX*D*s,oy-CY*D*s);datC(c,...A,t);
 const L=vatV(c,...A,t,{quan:veQuan,xe:bay.dau});for(const d of drops)if(d.m==='city'&&hien(d.x,d.y))L.push([d.y,()=>{ell(c,d.x,d.y+9,10,4,'#1f5a2a55');ic(d.k||'coin',d.x,d.y-d.z-2,26)}]);if(ball&&!ball.by)L.push([ball.y,()=>{ell(c,ball.x,ball.y,11,4,'#1f5a2a55');ic('ball',ball.x,ball.y-12-ball.z,28)}]);
 if(phoc.on)L.push(...phoc.draws(c,t));L.push(...nv.draws(c),...kiem.draws(c,t,phoc.on),...shopan.draws(c,t));if(S.quan.till>0)L.push([99998,()=>bubble(OMC.rest.x+150,OMC.rest.y-104,'coin',1.1,t)]);if(thu.moi)L.push([99998,()=>thu.veBao(c,OMC.buu.x+74,OMC.buu.y-150,t)]);
 for(const p of here())if(p.st!=='grab'&&!hid(p.id)&&hien(p.x,p.y))L.push([p.y,()=>{drawPet(p,t);if(ball?.by===p)ic('ball',p.x,p.y-40,28)}]);
 L.sort((a,b)=>a[0]-b[0]);for(const o of L)o[1]();
 const m=n<=.5?n*.45:.1+(1-n)*.25;if(m>.004){c.fillStyle=`rgba(22,28,92,${m})`;c.fillRect(...A);if(n>.3){c.globalCompositeOperation='lighter';for(const[x,y,q]of[...denC(),...shopan.den()]){if(x+q<CX||x-q>CX+VW||y+q<CY||y-q>CY+VH)continue;const g=c.createRadialGradient(x,y,4,x,y,q);g.addColorStop(0,`rgba(255,196,96,${.26*n})`);g.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}c.globalCompositeOperation='source-over'}}
 trenC(c,...A,t);bay.tren(c,t,!!dem);for(const p of pets)if(p.st==='grab')drawPet(p,t);hieuUng();if(drag?.timer&&!drag.on&&!drag.rub&&!drag.held)vongGiu();if(mouse&&tool!=='hand'&&!drag)ic(cursorIcon(),mouse[0]+14,mouse[1]+10,34);
 bay.may(c,VW,VH,D,!!dem);c.setTransform(D,0,0,D,0,0);if(house.on)house.veil(c);else if(trip)sang()}
/** Vẽ thế giới ngoài trời. Mỗi thứ trong L ghi kèm khung chữ nhật của nó để biết cây nào đứng che. */
function drawTG(){if(pho())return drawPho();const n=night(),dem=n>.5?1:0;if(dem!==bgN)bgN=dem;const D=dpr*Z,cm=house.cam()||hopCam(),s=cm?.s||1,ox=cm?D*(cm.px-cm.dx*s):0,oy=cm?D*(cm.py-cm.dy*s):0,wx=ox-CX*D*s,wy=oy-CY*D*s,t=T,E=()=>c.setTransform(D*s,0,0,D*s,wx,wy),A=[CX-20,CY-20,VW+40,VH+40],hien=(x,y)=>x>CX-170&&x<CX+VW+170&&y>CY-60&&y<CY+VH+330;
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#f6fafd';c.fillRect(0,0,cv.width,cv.height);E();TG.dat(c,...A,t);
 OM.garden.plots.forEach((o,i)=>{if(S.plots[i]&&hien(o.x,o.y))drawPlot(o,S.plots[i],t)});
 const L=[[832,()=>drawRuong(t),2310,760,2510,832],...(S.maps.includes('orchard')?[[BC.y,()=>drawVaoCay(t),BC.x-90,BC.y-70,BC.x+110,BC.y]]:[]),[O.barn.y,()=>{barn(c);c.setTransform(D*s,0,0,D*s,ox,oy);house.outside(c,g=>{g.save();g.translate(-CX,-CY);barn(g);g.restore()},touchUi);E()},1300,500,1650,810],[O.trough.y,drawTable,1160,760,1440,980],[O.sign.y,drawSign,1620,910,1770,1040],...bay.veNgoai(c,t,!!dem,mouse&&tool==='hand'&&bay.tai(...mouse))];
 if(S.up.tree)L.push([O.tree.y,()=>drawDecor('tree'),O.tree.x-80,O.tree.y-170,O.tree.x+80,O.tree.y]);if(S.up.flowers)L.push([O.flowers.y,()=>drawDecor('flowers'),O.flowers.x-80,O.flowers.y-40,O.flowers.x+80,O.flowers.y+10]);if(S.up.lamp)O.lamp.forEach(o=>L.push([o.y,()=>drawLamp(o),o.x-10,o.y-95,o.x+40,o.y]));
 if(S.maps.includes('orchard'))OM.orchard.spots.forEach((o,i)=>{const q=S.trees[i];if(q?.k&&hien(o.x,o.y))L.push([o.y,()=>{drawTree(c,q,o,{t,calm});if(treeState(q)==='dry')bubble(o.x,o.y-(q.g<.5?50:100),'can',.85,t)},o.x-60,o.y-150,o.x+60,o.y+10])});
 for(const d of drops)if(ngoai(d.m)&&hien(d.x,d.y))L.push([d.y,()=>{ell(c,d.x,d.y+9,10,4,'#1f5a2a55');ic(d.k||'coin',d.x,d.y-d.z-2,26)},d.x-14,d.y-18,d.x+14,d.y+10]);
 if(ball&&!ball.by)L.push([ball.y,()=>{ell(c,ball.x,ball.y,11,4,'#1f5a2a55');ic('ball',ball.x,ball.y-12-ball.z,28)}]);
 if(S.maps.includes('track')){const b=dua.bang(c,t);if(b)L.push(b)}if(phoc.on)L.push(...phoc.draws(c,t));L.push(...nv.draws(c));L.push(...ngu.draws(c,t,[CX,CY,VW,VH]),...ctr.draws(c,t),...kiem.draws(c,t,phoc.on),...shopan.draws(c,t));if(S.quan.till>0||thu.moi)L.push([99998,()=>thu.moi?thu.veBao(c,TG.BN.x+110,TG.BN.y-190,t):bubble(TG.BN.x+110,TG.BN.y-190,'coin',1.1,t)]);
 for(const p of here())if(p.st!=='grab'&&!hid(p.id)&&hien(p.x,p.y))L.push([p.y,()=>{drawPet(p,t);if(ball?.by===p)ic('ball',p.x,p.y-40,28)},p.x-46,p.y-108,p.x+46,p.y+8]);
 L.sort((a,b)=>a[0]-b[0]);/* ngoài màn hình quá 160 thì khỏi vẽ */TG.vat(c,...A,L.filter(o=>o[0]<9e4&&(o.length<6||o[4]>CX-160&&o[2]<CX+VW+160&&o[5]>CY-160&&o[3]<CY+VH+160)),nv.on?nv.p:null);for(const o of L)if(o[0]>=9e4)o[1]();
 const m=n*.8;if(m>0){c.fillStyle=`rgba(22,28,92,${.46*m})`;c.fillRect(...A);c.globalCompositeOperation='lighter';for(const[x,y,q]of[[O.barn.x,O.barn.y-30,100],...[denBan(banC())].filter(Boolean).map(q=>[O.trough.x+q[0],O.trough.y+q[1],q[2]]),...(S.up.lamp?O.lamp.map(o=>[o.x+22,o.y-70,140]):[]),...TG.den(),...shopan.den()]){if(x+q<CX||x-q>CX+VW||y+q<CY||y-q>CY+VH)continue;const g=c.createRadialGradient(x,y,4,x,y,q);g.addColorStop(0,`rgba(255,196,96,${.42*m})`);g.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=g;c.fillRect(x-q,y-q,q*2,q*2)}c.globalCompositeOperation='source-over'}
 TG.tren(c,...A,t,id=>mapOf(id).n);for(const p of pets)if(p.st==='grab')drawPet(p,t);kho.tren(c);bay.tren(c,t,!!dem);hieuUng();
 if(drag?.timer&&!drag.on&&!drag.rub&&!drag.held)vongGiu();if(mouse&&tool!=='hand'&&!drag&&!house.on)ic(cursorIcon(),mouse[0]+14,mouse[1]+10,34);
 bay.may(c,VW,VH,D,!!dem);c.setTransform(D,0,0,D,0,0);if(house.on)house.veil(c);else if(trip)sang()}
/** Mép mờ và mũi tên nhỏ báo map còn rộng về phía đó. */
function edges(){for(const[k,x,d]of[[CX,0,1],[W-VW-CX,VW,-1]]){const a=clamp(k/50,0,1);if(!a)continue;c.globalAlpha=a;const g=c.createLinearGradient(x,0,x+d*30,0);g.addColorStop(0,'#14381f66');g.addColorStop(1,'#14381f00');c.fillStyle=g;c.fillRect(d>0?0:VW-30,0,30,H);c.strokeStyle='#fff';c.lineWidth=5;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(x+d*17,H*.52-10);c.lineTo(x+d*8,H*.52);c.lineTo(x+d*17,H*.52+10);c.stroke()}c.globalAlpha=1}
let uiT=0,svT=0;
/** Chạy bù khi thẻ bị ẩn, cửa sổ thu nhỏ hoặc máy vừa thức dậy: tối đa 10 phút, không vẽ. */
function catchUp(){if(!ready)return;const n=performance.now();let el=Math.max(0,(n-last)/1000);if(el>600){vang+=el-600;lonVang(el-600);setTimeout(hoiAfk,300);el=600}last=n;slow=.5;while(el>1e-3){const d=Math.min(.1,el);tick(d);juke.tick(d);el-=d;svT+=d}slow=1;if(svT>4){svT=0;save()}}
const beat=()=>{if(!dead&&performance.now()-last>400)catchUp()};
try{const w=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),200)'],{type:'text/javascript'})));w.onmessage=beat}catch{}setInterval(beat,1000);
function frame(n){if(dead)return;requestAnimationFrame(frame);if(!ready)return;n=performance.now();if(n-last>400)catchUp();doNet(n-last);const dt=Math.min(.1,(n-last)/1000||0);last=n;FN++;tick(dt);cap.tick(dt);juke.tick(dt);house.step(dt);wiping(dt);if(!house.hall&&!trip?.live)camStep(dt);tripStep(dt);if(house.hall){c.setTransform(dpr*Z,0,0,dpr*Z,0,0);house.draw(c);wipeRing(0)}else{if(ruong.on)ruong.ve(dt);if(!ruong.phu&&!dua.on&&!mini?.dlg.open&&!nv.dang)draw();if(wipe){c.setTransform(dpr*Z,0,0,dpr*Z,0,0);wipeRing(0)}}social.pics(p=>FN-p.hf<2&&(p.s.m===S.map||house.hall)?[(p.hx-(house.hall?0:CX))*Z,(p.hy-6-(house.hall?0:CY))*Z]:null);if(mini&&tg()&&!house.on&&(miniT-=dt)<0&&(miniT=.09))mini.ve([CX,CY,VW,VH],nv.co?nv.p:null);guide.frame();uiT+=dt;svT+=dt;if(uiT>.4){uiT=0;ui();nvNut();layNut();if(!S.nv.l&&!S.nv.hoi&&S.hd<0&&S.pets.length&&!house.on&&!trip&&!ruong.on&&!document.querySelector('dialog[open],.case-overlay')){if((moiT+=.4)>2.4)nv.mo()}else moiT=0}if(svT>4){svT=0;save()}}

/* ---------- Chạm và chuột ---------- */
let mvT=null,wipe=null; // mvT: ngón tay đang kéo bàn trong quán; wipe: đang giữ tay lau vết bẩn
const WIPE=.95;
/** Giữ tay đủ lâu thì vết bẩn sạch. Buông giữa chừng, lần sau lau tiếp từ chỗ đó. */
function wiping(dt){if(!wipe)return;const g=wipe,o=g.o;if(g.in?!vet.of(cur).includes(o):!quan.state.mess.includes(o)){wipe=null;return}g.t+=dt;o.p=Math.min(1,(o.p||0)+dt/WIPE);if((g.b=(g.b||0)-dt)<0){g.b=.24;SFX.splash()}if(o.p>=1){wipe=null;if(g.in)vet.wipe(o);else quan.rub(o)}}
/** Vòng tiến độ quanh ngón tay khi đang lau. */
function wipeRing(ox){if(!wipe)return;const x=wipe.sx+ox,y=wipe.y,p=wipe.o.p,s=calm?0:Math.sin(T*22)*7;c.lineWidth=8;c.lineCap='round';c.strokeStyle='#14381f55';c.beginPath();c.arc(x,y,34,0,7);c.stroke();c.strokeStyle='#6fd0f0';c.beginPath();c.arc(x,y,34,-1.571,-1.571+6.283*p);c.stroke();ic('broom',x+20+s,y-44,38)}
let mouse=null,drag=null;const HOWTO=touchUi?'Chạm vào bé để vuốt ve, giữ lâu để xem chỉ số':'Xoa quanh đầu bé để vuốt ve, giữ lâu để xem chỉ số';
const pos=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/Z,(e.clientY-b.top)/Z]};
/** Bé đang ở trong ruộng nhỏ trên bản đồ, hoặc đang chăm cây ở Vườn cây: không hiện bong bóng, không bấm trúng, để chạm là vào khu trồng (người dùng yêu cầu 26/12/2026). Vào trong mới trò chuyện, vuốt ve được. */
const trongRuong=p=>tg()&&(p.s.m==='garden'&&trungRuong(p.x,p.y-6)||p.job?.m==='orchard'&&p.s.m==='orchard')&&p.st!=='grab';
const hit=(x,y)=>here().filter(p=>!trongRuong(p)).sort((a,b)=>b.y-a.y).find(p=>Math.abs(x-p.x)<(p.st==='sleep'&&NAM.has(p.id)?76:36)&&y<p.y+8&&y>p.y-(p.st==='sleep'?100:128));
const HOLD=450; // giữ bao lâu (ms) thì mở bảng chỉ số
// Vuốt ve: rê chuột (hoặc ngón tay) qua lại quanh đầu bé. Lướt ngang một lần chưa đủ RUB nên không tính.
const RUB=170;let rub=null;
const headAt=(x,y)=>here().filter(p=>!trongRuong(p)).sort((a,b)=>b.y-a.y).find(p=>{const q=SPRITES[p.id],h=p.y-(q.foot-q.top)*K-p.z+(p.st==='bath'?26:0);return Math.abs(x-p.x)<56&&y>h-26&&y<h+68});
function stroke(p,x,y){const n=performance.now();if(!p||p.st==='sleep'||p.st==='grab'){rub=null;return}
 if(!rub||rub.p!==p||n-rub.t>500){rub={p,x,y,t:n,d:0};return}
 rub.d+=Math.hypot(x-rub.x,y-rub.y);rub.x=x;rub.y=y;rub.t=n;if(rub.d>=RUB&&!(n-(p.last||0)<650)){rub.d=0;p.last=n;pat(p)}}
cv.addEventListener('contextmenu',e=>e.preventDefault());
/* Hai ngón trên màn hình: chụm lại để nhìn rộng hơn, tách ra để phóng to. Hai ngón không kéo màn hình, chỉ một ngón mới kéo (người dùng yêu cầu 26/12/2026). Khu trồng và trong nhà có cách riêng. */
const ngon=new Map();let chum=null;
const haiNgon=()=>{const[a,b]=[...ngon.values()].map(e=>pos(e));return{d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])*Z),x:(a[0]+b[0])/2*Z,y:(a[1]+b[1])/2*Z}};
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;ngon.set(e.pointerId,e);if(ngon.size<2)return;e.stopImmediatePropagation();if(ngon.size>2||!ready||house.on||bay.on||trip||kho.dang||canBien||quan.arranging||mvT!==null)return;
 if(drag){clearTimeout(drag.timer);if(drag.on){house.hover(false);go(drag.p,'idle',1);drag.p.vz=-1}drag=null}pan=wipe=null;goal=null;glide=glideY=0;nv.theo(false);const h=haiNgon();chum={...h,z:tg()?zu:zr,wx:CX+h.x/Z,wy:CY+h.y/Z}},true);
cv.addEventListener('pointermove',e=>{if(!ngon.has(e.pointerId))return;ngon.set(e.pointerId,e);if(!chum)return;e.stopImmediatePropagation();if(ngon.size<2)return;const h=haiNgon(),k=chum.z*h.d/chum.d;
 if(tg()){zu=zuT=clamp(k,zMin(),1.7);coTG();cam2(chum.wx-chum.x/Z,chum.wy-chum.y/Z)}else{const q=clamp(k,.68,1.25);if(Math.abs(q-zr)>.035||q!==zr&&(q===.68||q===1.25)){zr=q;layout()}}},true);
const thaNgon=e=>{if(!ngon.delete(e.pointerId))return;if(chum&&!ngon.size)chum=null};for(const n of['pointerup','pointercancel'])cv.addEventListener(n,thaNgon,true);
cv.addEventListener('pointerdown',e=>{
 if(!ready||bay.on||trip&&(trip.live||trip.t<trip.T1+.3))return;const[sx,sy]=pos(e),y=house.on?sy:sy+CY,x=house.on?sx:sx+CX;goal=null;glide=glideY=0;cham=e.pointerType!=='mouse';nv.theo(false);if(kho.xuong(e,sx,x,y)){if(canBien)nv.diTrong(x-34,y,1);return}
 if(tg()&&!house.on&&!phoc.on){const k=TG.khuTai(x,y,1.050);khuT=4;if(k)datKhu(k)}
 if(e.button===2&&!tg()&&!house.on&&nv.trong)return void nv.diTrong(x,y);
 if(e.button===2&&!house.on&&nv.on){bay.huy();nvD={id:e.pointerId,sx,y};nv.di(x,y);try{cv.setPointerCapture(e.pointerId)}catch{}return}
 // chơi chung bằng chuột: chuột phải bấm xuống là đi ngay, giữ thì đi theo con trỏ; chuột trái chỉ bấm và kéo màn hình
 if(phoc.on&&e.button===2){{phoc.di(x,y);dat={id:e.pointerId,sx,y};try{cv.setPointerCapture(e.pointerId)}catch{}}return}
 if(S.map==='resto'&&!house.on&&quan.arranging&&quan.grab(x,y)){mvT=e.pointerId;try{cv.setPointerCapture(e.pointerId)}catch{}return}
 {const o=house.on?house.stainAt(sx,y):S.map==='resto'?quan.messAt(x,y):null;if(o){house.on?house.lauToi(sx,y):nv.diTrong(x-42,y,1);wipe={o,in:house.on,id:e.pointerId,sx,x,y,t:0,cx:CX};o.p=o.p||0;try{cv.setPointerCapture(e.pointerId)}catch{}return}}{const w=!house.editing&&wishAt(x,y);if(w)return giveWish(w)}if(house.on){house.move(x,y);if(house.editing)try{cv.setPointerCapture(e.pointerId)}catch{}return house.down(x,y,cham||e.button===2)}if(e.button===2)return;try{cv.setPointerCapture(e.pointerId)}catch{}
 const d=drops.find(d=>thay(d.m)&&Math.hypot(d.x-x,d.y-y)<26);if(d)take(d);if(S.map==='resto'&&!house.on){if(!d){if(wide())pan={id:e.pointerId,sx,x,y,cx:CX,cy:CY,sy,py:sy,vy:0,on:false,fn:()=>chamO(x,y,quan.hit),px:sx,pt:performance.now(),v:0};else chamO(x,y,quan.hit)}return}
 const p=!d&&hit(x,y);
 if(p&&tool!=='ball'){if(tool==='food'){if(wide()&&e.pointerType!=='mouse'){pan={id:e.pointerId,sx,x,y,cx:CX,cy:CY,sy,py:sy,vy:0,on:false,fn:()=>feed(p,food),px:sx,pt:performance.now(),v:0};return}return feed(p,food)}const g=drag={p,x,y,sx,sy,on:false,soap:tool==='soap',touch:e.pointerType!=='mouse',head:e.pointerType!=='mouse'&&headAt(x,y)===p,t0:performance.now()};rub=null;if(g.soap){wash(p,5);SFX.splash();return}
  if(p.st==='move'){p.then=null;go(p,'idle',1.500)}g.id=e.pointerId;g.t0=e.timeStamp;g.timer=setTimeout(()=>{if(drag!==g||g.on||g.rub)return;g.held=true;SFX.pat();voice(p.id,'tap',true);select(p.id)},HOLD);return}
 // map rộng hơn màn hình: chờ nhấc tay mới biết là chạm hay vuốt
 if(wide()){pan={id:e.pointerId,sx,x,y,cx:CX,cy:CY,sy,py:sy,vy:0,on:false,done:!!d,px:sx,pt:performance.now(),v:0};return}
 if(!d)tap(x,y)});
/** Chạm trong quán, chợ, TTTM: làm việc f, rồi nhân vật chạy tới chỗ đó; chạm trúng nhân vật thì vẫy tay. */
function chamO(x,y,f){const m=S.map,ql=m==='resto',fl=ql&&quan.floor,h=f(x,y);if(S.map!==m||ql&&(quan.arranging||quan.floor!==fl))return;if(!h&&(nv.trungTrong(x,y)||!cham))return;/* chuột trái không dắt nhân vật đi */Array.isArray(h)?nv.diTrong(h[0],h[1],true):nv.diTrong(h?x-36:x,h?y+14:y,!!h)}
/** Chạm vào chỗ không có bé: nhà, biển chỉ đường, quầy hàng, ô đất, bàn ăn. */
function tap(x,y){
 if(tool==='hand'&&nv.trung(x,y))return;
 if(tg()&&ctr.trung(x,y))return;
 if(tg()&&!pho()&&house.over(x-CX,y-CY))return goIn();
 if(tg()&&TG.muO(x,y))return tip('Vùng này còn sương mù, sẽ mở thêm sau. Xem thêm trong bản đồ');
 if(S.map==='market')return void chamO(x,y,market.hit);if(S.map==='mall')return void chamO(x,y,tttm.hit);if(S.map==='casino')return void chamO(x,y,csn.hit);if(S.map==='track'&&dua.trung(x,y))return dua.mo();
 if(S.map==='farm'&&Math.abs(x-O.sign.x)<70&&y>O.sign.y-108&&y<O.sign.y-30)return toiKhu(y<O.sign.y-70?'garden':'city');
 if(phoc.on&&phoc.trung(x,y))return;
 if(tg()&&!pho()&&bay.tai(x,y))return bay.di('city');
 if(pho()){if(shopan.trung(x,y)||!phoc.on&&tool==='hand'&&kiem.trung(x,y))return;const n=nhaTai(x,y);if(n)return vaoNha(n)}
 if(V.gate&&Math.abs(x-V.gate.x)<V.gate.w/2&&y<V.gate.y+6&&y>V.gate.y-V.gate.h)return goMap('farm');
 if(phoc.on&&(shopan.trung(x,y)||cham&&phoc.di(x,y)||!cham))return;
 if(tg()&&ngu.trung(x,y))return;
 if(tg()&&(shopan.trung(x,y)||!phoc.on&&tool==='hand'&&kiem.trung(x,y)))return;
 if(tg()&&trungRuong(x,y))return ruong.mo('ruong');if(tg()&&S.maps.includes('orchard')&&(plantAt(x,y)>=0||Math.abs(x-BC.x)<92&&y<BC.y+8&&y>BC.y-66))return ruong.mo('cay');
 if(S.map==='farm'&&trungBan(banC(),x-O.trough.x,y-O.trough.y,banW()))return open('table');
 if(tool==='ball'){if(y<HZ+40)return;const q=yard();return throwBall(clamp(x,q.x0,q.x1),clamp(y,q.y0,q.y1))}
 if(tool!=='hand')tip({soap:'Giữ và chà lên người bé để tắm',food:'Chạm vào bé để cho ăn'}[tool]);else{const the=!!sel;select(null);if(cham&&!the&&y>HZ+40)nv.di(x,y)}}
/** Bé đang được nhấc đi theo ngón tay. */
function carry(g){const x=g.sx+CX,y=g.sy+CY,p=g.p;g.home=tg()&&house.over(g.sx,g.sy);house.hover(g.home);const fy=clamp(y+66,HZ+34,H-10);if(tg()){const k=TG.khuTai(x,fy);if(k&&k!==p.s.m&&S.maps.includes(k))p.s.m=k}setXY(p.s,x,fy);p.z=Math.max(6,p.y-(y+66)+6)}
let cham=false,nvD=null; // cham: chạm bằng ngón tay; nvD: đang giữ chuột phải dắt nhân vật
const thaNv=e=>{if(nvD?.id===e.pointerId)nvD=null};cv.addEventListener('pointerup',thaNv);cv.addEventListener('pointercancel',thaNv);
/** Trong phố chung, chỗ này là toà nhà hay xe hàng rong: để tap() lo, không dắt bé đi. */
/** Chạm một toà nhà trong thành phố. Nhà hàng, TTTM, chợ, bưu điện, casino (ban đêm), bến xe dùng được; các tiệm còn lại đang phục vụ người dân (người dùng yêu cầu 26/12/2026). */
function vaoNha(n){if(n.id==='quan')return quan.enter();if(n.id==='cho')return open('trip');if(n.id==='mall')return tttm.enter();if(n.id==='casino')return csn.enter();if(n.id==='ben')return bay.di('farm');if(n.nha==='buu')return thu.mo();if(n.id==='thap'){SFX.pat();return tip(`Tháp đồng hồ: ${gio2(S.t/60|0,Math.floor(S.t%60))}`)}SFX.pat();tip(`${n.ten} đang phục vụ người dân. Bạn có thể sử dụng sau nhé`)}
let dat=null; // đang giữ chuột dắt bé trong phố chung
const thaDat=e=>{if(dat?.id===e.pointerId)dat=null};cv.addEventListener('pointerup',thaDat);cv.addEventListener('pointercancel',thaDat);
cv.addEventListener('pointermove',e=>{
 if(nvD){if(e.pointerId!==nvD.id||!(e.buttons&2))nvD=null;else{const[sx,b]=pos(e),y=b+CY;if(Math.hypot(sx-nvD.sx,y-nvD.y)>10){nvD.sx=sx;nvD.y=y;nv.di(sx+CX,y,true)}return}}
 if(dat){if(e.pointerId!==dat.id||!(e.buttons&2)){dat=null}else{const[sx,b]=pos(e),y=b+CY;if(Math.hypot(sx-dat.sx,y-dat.y)>12){dat.sx=sx;dat.y=y;phoc.di(sx+CX,y,true)}return}}
 if(kho.dang){const[sx,y]=pos(e);if(kho.keo(e,sx,y))return}const[sx,sy]=pos(e),y=house.on?sy:sy+CY;if(mvT!==null){if(e.pointerId===mvT){if(wide()){if(sx<36)camX(CX-7);else if(sx>VW-36)camX(CX+7)}quan.drag(sx+CX,y)}return}
 if(wipe){if(e.pointerId!==wipe.id)return;const d=Math.hypot(sx-wipe.sx,y-wipe.y);if(d>58){const g=wipe;wipe=null;if(!g.in&&wide())pan={id:g.id,sx,x:g.x,y,cx:CX,cy:CY,sy,py:sy,vy:0,on:true,done:true,px:sx,pt:performance.now(),v:0}}return}if(house.on){cv.style.cursor=house.move(sx,y)?'pointer':'default';return}
 if(pan){if(e.pointerId!==pan.id)return;const n=performance.now(),dx=sx-pan.sx;if(!pan.on&&Math.hypot(dx,sy-pan.sy)>10){pan.on=true;pan.sx=pan.px=sx;pan.sy=pan.py=sy;pan.pt=n;return}
  if(pan.on){tg()?cam2(pan.cx-dx,pan.cy-(sy-pan.sy)):camX(pan.cx-dx);const dt=(n-pan.pt)/1000;if(dt>.008){pan.v=pan.v*.4+(pan.px-sx)/dt*.6;pan.vy=pan.vy*.4+(pan.py-sy)/dt*.6;pan.px=sx;pan.py=sy;pan.pt=n}}return}
 const x=sx+CX;
 mouse=e.pointerType==='mouse'?[x,y]:null;const nh=ready&&!!mouse&&!drag&&tg()&&!pho()&&house.over(sx,sy)&&!hit(x,y),np=ready&&!!mouse&&tg()&&!nh&&(pho()?!!nhaTai(x,y):bay.tai(x,y));house.hover(nh);cv.style.cursor=nh||np&&!drag?'pointer':drag?'grabbing':tool==='hand'&&ready&&hit(x,y)?'grab':'default';if(!drag){if(ready&&tool==='hand'&&mouse)stroke(headAt(x,y),x,y);return}const p=drag.p;
 if(drag.soap){const h=hit(x,y);if(h){const m=Math.hypot(x-drag.x,y-drag.y);if(m>14){const w=h.wd||0;wash(h,m*.09);if(w>10&&!h.wd)cap.them(1,'be');drag.x=x;drag.y=y}}return}
 // Map vuốt được mà vuốt ngay khi vừa chạm bé: lướt map. Giữ khoảng 1/4 giây rồi kéo mới là nhấc bé hoặc xoa đầu.
 if(drag.touch&&!drag.ready&&!drag.on&&wide()&&!(drag.ready=e.timeStamp-drag.t0>240)){if(Math.hypot(sx-drag.sx,y-drag.y)>9){clearTimeout(drag.timer);pan={id:e.pointerId,sx,x,y,cx:CX,cy:CY,sy,py:sy,vy:0,on:true,done:true,px:sx,pt:performance.now(),v:0};drag=null}return}
 // cảm ứng không có rê chuột: chạm vào đầu rồi xoa là vuốt ve, kéo hẳn ra xa mới là nhấc bé
 const far=Math.hypot(x-drag.x,y-drag.y);if(drag.head&&!drag.on&&far>9){drag.rub=true;if(far<=70){stroke(p,x,y);return}}
 if(!drag.on&&far>9){{const n=performance.now();p.gr=(p.gr||[]).filter(t=>n-t<30000);p.gr.push(n);if(p.gr.length>3){annoy(p,25);p.feT=4;p.gr=[]}}drag.on=true;go(p,'grab',99);p.then=null;SFX.grab();voice(p.id,'grab',true)}
 if(drag.on){drag.sx=sx;drag.sy=sy;carry(drag)}});
const lift=e=>{if(!pan||e.pointerId!==pan.id)return;const g=pan;pan=null;if(g.on){const k=calm||performance.now()-g.pt>90?0:1;glide=k*clamp(g.v,-1600,1600);glideY=tg()?k*clamp(g.vy,-1600,1600):0}else if(e.type==='pointerup'&&!g.done&&!house.on)g.fn?g.fn():tap(g.x,g.y)};
const unwipe=e=>{if(mvT!==null&&e.pointerId===mvT){mvT=null;quan.put();return}if(!wipe||e.pointerId!==wipe.id)return;const g=wipe;wipe=null;if(e.type!=='pointerup'||g.t>.3)return;if(g.in)house.down(g.sx,g.y);else chamO(g.x,g.y,quan.hit)};cv.addEventListener('pointerup',unwipe);cv.addEventListener('pointercancel',unwipe);
cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
cv.addEventListener('wheel',e=>{if(house.on)return;if(tg())return phong(Math.exp(-e.deltaY*.0011));if(!wide())return;goal=null;camX(CX+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)/Z)},{passive:true});
const end=()=>{if(!drag)return;const{p,on,soap,held,rub:r,timer,home,touch,x,y}=drag;drag=null;clearTimeout(timer);if(soap)return;if(!on&&!held&&!r&&tg()&&ctr.dau(x,y))return;if(on&&home){house.hover(false);p.s.m='farm';if(roomy()){goHome(p);SFX.pat();return tip(`${PETS[p.id].n} vào nhà chơi`)}tip('Trong nhà đang đông, chờ có bé ra đã nhé')}if(on){go(p,'idle',1);p.vz=-1}else if(held||r)return;else if(p.st==='sleep')pat(p);else if(touch){const n=performance.now();if(!(n-(p.last||0)<500)){p.last=n;pat(p)}}else tip(HOWTO)};
cv.addEventListener('pointerup',end);cv.addEventListener('pointerup',()=>house.up());cv.addEventListener('pointercancel',()=>house.up());cv.addEventListener('pointercancel',end);cv.addEventListener('pointerleave',()=>{mouse=null;house.hover(false)});
// trong nhà: cảnh lướt theo chuột cả khi chuột nằm trên các nút
addEventListener('pointermove',e=>{if(house.on&&e.target!==cv)house.move(...pos(e))});document.documentElement.addEventListener('pointerleave',()=>{if(house.on)house.move(null)});
/** Hố cây ăn quả nằm dưới điểm chạm, -1 nếu không có. Cây lớn thì chạm vào tán cũng được. */
const plantAt=(x,y)=>(tg()?OM.orchard.spots:[]).findIndex((o,i)=>{const t=S.trees[i],h=t.k?40+t.g*90:24;return Math.abs(x-o.x)<Math.max(34,o.r)&&y<o.y+22&&y>o.y-h});
const cursorIcon=()=>tool==='food'?food:tool;

/* ---------- Giao diện ---------- */
let tt;function tip(m){if(ruong.on)ruong.bao(m);$('tip').textContent=m;$('tip').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('tip').classList.remove('on'),3200)}
/** Khuôn mặt bé làm nền cho nút, ô. Từ Thần thoại trở lên có viền chạy vòng, mỗi bậc một màu: Thần thoại cầu vồng, Bí ẩn đen trắng, Độc nhất vàng kim và đỏ ruby. */
const LAP={mythic:['#ff4d7d,#ffc93c,#7be08a,#4fd0f0,#b18cff,#ff4d7d','lap-glow',3],secret:['#0b0b0d,#fff,#0b0b0d 25%,#fff,#0b0b0d 50%,#fff,#0b0b0d 75%,#fff,#0b0b0d','lap-white',4],chibi:['#ffd21f,#fff7c2,#ff9d00,#c4122f,#ffd21f 50%,#fff7c2,#ff9d00,#c4122f,#ffd21f','lap-gold',2.2]};
/** Mặt bé ở chỗ luôn hiện trên màn hình (dải dưới, tên phòng): vòng màu .vx và quầng sáng .vq là lớp riêng, chỉ xoay và mờ dần nên không bắt trình duyệt tính lại kiểu mỗi khung hình. Trả về [style, ruột]. */
const faceN=id=>{const r=LAP[PETS[id].r];if(!r)return[face(id),''];const w=PETS[id].r==='chibi'?4:3;return[`background:url(pets/${id}-face.webp) center/cover padding-box,linear-gradient(#cfe8b5,#cfe8b5) padding-box;border:${w}px solid transparent`,`<u class="vq ${r[1]}" style="inset:-${w}px"></u><u class="vx" style="inset:-${w}px;--w:${w}px;background:conic-gradient(${r[0]});animation-duration:${r[2]}s"></u>`]};
const face=id=>{const r=LAP[PETS[id].r];return r?`background:url(pets/${id}-face.webp) center/cover padding-box,linear-gradient(#cfe8b5,#cfe8b5) padding-box,conic-gradient(from var(--spin,0deg),${r[0]}) border-box;border:${PETS[id].r==='chibi'?4:3}px solid transparent;animation:mythic-spin ${r[2]}s linear infinite,${r[1]} 1.1s ease-in-out infinite alternate`:`background-image:url(pets/${id}-face.webp)`};
const memo={};function put(id,h){if(memo[id]===h)return false;memo[id]=h;$(id).innerHTML=h;return true}
/** Đưa màn hình tới chỗ một bé. */
function follow(id){const p=pets.find(p=>p.id===id);if(p&&thay(p.s.m)){khuT=3;camTo(()=>p.x,()=>p.y)}else if(p&&tg()&&ngoai(p.s.m))tip(p.s.m==='city'?`${PETS[id].n} đang ở Thành phố`:`${PETS[id].n} đang ở ${mapOf(p.s.m).n}`)}
let hearN=-1;function select(id){if(id!==sel)hearN=-1;sel=id;ui()}
function ui(){
 if(!S)return;$('coins').textContent=boss()?'∞':S.coins;$('clock').classList.toggle('chinh',boss());const m=Math.floor(S.t/10)*10,h=m/60|0;$('time').textContent=`Ngày ${S.day}, ${h}:${String(m%60).padStart(2,'0')}`;$('gift').hidden=S.pets.length>0||!S.g.free;put('capB',cap.huyHieu());put('sky',svg(night()>.5?'moon':'sun'));put('muteB',svg(S.mute?'mute':'snd'));
 if(put('pets',`<button class="add" data-add aria-label="Mở hòm chibi${S.g.free||boss()?', có lượt miễn phí':''}">${svg('chest')}${S.g.free||boss()?'<b>Free</b>':S.coins>=CASES[0].price?'<b>Mở</b>':''}</button><button class="add dexb" data-dex aria-label="Từ điển chibi" title="Từ điển chibi">${svg('book')}</button>`+S.pets.filter(p=>!hid(p.id)).map(p=>`<button data-p="${p.id}" class="mn" style="${faceN(p.id)[0]}" aria-label="${PETS[p.id].n}${viec.ban(p.id)?', đang làm: '+viec.ban(p.id):''}">${faceN(p.id)[1]}${viec.ban(p.id)?`<i class="vj">${svg(viec.trangThai(p.id).hinh)}</i>`:''}</button>`).join('')));
 for(const b of $('pets').children){const p=S.pets.find(p=>p.id===b.dataset.p);if(p){b.classList.toggle('sel',sel===p.id);b.classList.toggle('need',Math.min(...p.s)<35);b.classList.toggle('in',p.m==='house');b.classList.toggle('wk',p.m==='resto')}}
 put('tools',TOOLS.map(([k,n])=>`<button data-t="${k}" aria-pressed="${tool===k}" aria-label="${n}">${svg(k==='food'?food:k)}<span>${n}</span></button>`).join(''));
 $('foods').hidden=tool!=='food';
 put('foods',Object.keys(FOOD).filter(k=>!DISH[k]||S.food[k]>0).map(k=>`<button data-f="${k}" aria-pressed="${food===k}" aria-label="${FOOD[k][0]}, còn ${S.food[k]}" title="${FOOD[k][0]}" ${S.food[k]?'':'disabled'}>${svg(k)}${S.food[k]}</button>`).join(''));
 const p=S.pets.find(p=>p.id===sel);$('card').hidden=!p||(!$('foods').hidden&&(innerWidth<=760||LIE.matches));
 if(p){const l=level(p),q=PETS[p.id],a=Math.round((p.xp-need(l))/(need(l+1)-need(l))*100);
  if(!$('card').firstChild||memo.cid!==p.id+sao(p.id)){memo.cid=p.id+sao(p.id);memo.cf='';$('card').innerHTML=`<header><button class="cdx" data-dex aria-label="Xem trang của ${q.n}"><h2>${q.n}<i id="cf"></i></h2>${sao(p.id)>1?`<small>${saoHtml(sao(p.id))}${sao(p.id)>=5?' '+danhHieu(p.id):''}</small>`:''}<small id="cl"></small></button>${VOICE[sel]?`<button class="hear" data-hear aria-label="Nghe giọng ${q.n}" title="Nghe từng câu của bé">${svg('snd')}</button>`:''}<button class="x" data-close aria-label="Đóng">×</button></header><button class="cviec" data-viec id="cviec"></button><div class="bars">${STAT.map(([n,k],i)=>`<button class="bar" data-s="${i}">${svg(k)}<span>${n}</span><i><b></b></i></button>`).join('')}</div>`}
  $('cl').textContent=`Thân thiết cấp ${l}, ${a}%. ${p.m==='house'?'Đang ở '+nameOf(p.r||'hall').toLowerCase():p.m==='market'?'Đang đi chợ':p.m==='resto'?'Đang làm ở quán':(b=>b?`Thân nhất với ${PETS[b.id].n}${b.h?' '+'♥'.repeat(b.h):''}`:q.say)(social.best(p.id))}`;if(house.hall)roomUi();
  {const t=viec.trangThai(p.id);memo.cviec=$('cviec').innerHTML?memo.cviec:'';put('cviec',`${svg(t.hinh||'hand')}<span><strong>${t.ten}</strong><small>${t.nay}</small></span><b>${t.v||t.hinh==='pot'?'Đổi việc':'Giao việc'}</b>`)}
  put('cf',svg('f_'+(pets.find(q=>q.id===p.id)?.fe||'thuong')));
  [...$('card').querySelectorAll('.bar')].forEach((e,i)=>{const v=Math.round(p.s[i]);e.classList.toggle('low',v<35);e.querySelector('b').style.width=v+'%';e.setAttribute('aria-label',`${STAT[i][0]} ${v}%. ${['Cho ăn','Đưa đi tắm','Vuốt ve','Cho đi ngủ'][i]}`);e.title=['Cho ăn','Đưa đi tắm','Vuốt ve','Cho đi ngủ'][i]})}
 dua.ui();strip();if(house.hall)for(const b of $('rooms').children)b.classList.toggle('vb',!!b.dataset.r&&vet.count(b.dataset.r)>0);if($('dlg').open&&!press&&!document.activeElement?.matches?.('[data-sl],[data-gio],[data-thu]'))panel();
 {const m=document.querySelector('.bd-mini');if(tg()&&m?.offsetWidth)miniW=m.offsetWidth;const t=(m&&!m.hidden&&m.offsetHeight?m.offsetTop+m.offsetHeight+10:64)+'px',j=$('jmini');if(m?.offsetHeight&&j.style.top!==t)j.style.top=t}
 if(mini){const on={},ripe={garden:S.plots.filter(p=>state(p)==='ripe').length,orchard:S.trees.filter(t=>treeState(t)==='ripe').length};for(const d of drops)on[d.m]=(on[d.m]||0)+d.n;
  quan.ui();if(!(press&&mini.dlg.open)&&!['market','resto','mall','casino'].includes(S.map))mini.update({cur:S.map,open:S.maps,coins:S.coins,pets:S.pets.filter(p=>!hid(p.id)&&p.m!=='resto'&&p.m!=='market'&&p.id!==quan.lost()?.id).map(p=>({id:p.id,m:p.m==='house'?'farm':['market','resto'].includes(p.m)?'city':p.m,x:X(p),y:Y(p),nha:p.m==='house',need:Math.min(...p.s)<35})),coinsOn:on,ripe})}}
let mini=null;

/* ---------- Thu gọn thanh dưới ---------- */
/** Dải mỏng lúc thu gọn: đang dùng gì, bao nhiêu bé cần chăm, quán đang ra sao. */
function strip(){const f=!!S.fold;if(document.body.classList.contains('fold')!==f){document.body.classList.toggle('fold',f);$('dock').style.height=''}
 const b=$('foldB');if(b.dataset.f!==String(f)){b.dataset.f=f;b.setAttribute('aria-expanded',!f);b.setAttribute('aria-label',f?'Mở thanh dưới':'Thu gọn thanh dưới');b.title=f?'Mở thanh':'Thu gọn'}
 if(!f)return;let h;if(house.hall||house.on)h=`<button data-out>Ra sân</button><b>${nameOf(cur)}</b>`;
 else if(quan.on)h=`<b>${svg('coin')}${quan.till}</b>${quan.till?'<button data-till>Lấy tiền</button>':`<span>${quan.sub()}</span>`}`;
 else{const n=S.pets.filter(p=>Math.min(...p.s)<35).length,q=TOOLS.find(t=>t[0]===tool);h=`<b>${svg(tool==='food'?food:tool)}<span>${q?.[1]||''}</span></b>${n?`<em><i>!</i>${n} bé<span> cần chăm</span></em>`:'<span class="ok">Các bé đều ổn</span>'}`}put('strip',h)}
function fold(v){if(!S||!!S.fold===v)return;S.fold=v;SFX.pat();save();ui()}
$('foldB').onclick=()=>fold(!S.fold);$('strip').onclick=e=>{const b=e.target.closest('button');if(!b)return fold(false);if('out'in b.dataset)return house.leave();if('till'in b.dataset)return quan.collect()};
// Vuốt thanh xuống để thu, vuốt dải mỏng lên để mở; điện thoại nằm ngang thì vuốt sang phải, sang trái
{let g=null,eat=0;const d=$('dock');d.addEventListener('pointerdown',e=>{g=e.pointerType==='mouse'?null:{x:e.clientX,y:e.clientY,id:e.pointerId}});
 d.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y,[a,b]=LIE.matches?[dx,dy]:[dy,dx];if(Math.abs(b)>18&&Math.abs(b)>Math.abs(a)){g=null;return}if(Math.abs(a)>30&&Math.abs(a)>Math.abs(b)*1.6){g=null;eat=performance.now()+400;fold(a>0)}});
 for(const n of['pointerup','pointercancel'])d.addEventListener(n,()=>g=null);d.addEventListener('click',e=>{if(performance.now()<eat){eat=0;e.stopPropagation();e.preventDefault()}},true)}
// Hàng mặt các bé trên máy tính: lăn chuột hoặc kéo ngang
{const r=$('pets');let g=null,eat=false;const more=()=>{r.classList.toggle('more',r.scrollWidth-r.clientWidth-r.scrollLeft>6);r.classList.toggle('less',r.scrollLeft>6)};r.addEventListener('scroll',more,{passive:true});new ResizeObserver(more).observe(r);new MutationObserver(more).observe(r,{childList:true});
 r.addEventListener('wheel',e=>{if(r.scrollWidth>r.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();r.scrollLeft+=e.deltaY}},{passive:false});
 r.addEventListener('pointerdown',e=>{eat=false;if(e.pointerType==='mouse'&&e.button===0)g={x:e.clientX,s:r.scrollLeft}});addEventListener('pointermove',e=>{if(!g)return;const d=e.clientX-g.x;if(Math.abs(d)>6)eat=true;if(eat)r.scrollLeft=g.s-d});addEventListener('pointerup',()=>g=null);
 r.addEventListener('click',e=>{if(eat){eat=false;e.stopPropagation();e.preventDefault()}},true)}
/** Mở một khu khi đủ cấp người chơi (cap.js gọi). */
function moKhu(id){const m=mapOf(id);if(!m||S.maps.includes(id))return false;S.maps.push(id);TG.khoa(S.maps);save(true);ui();return true}
$('pets').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('add'in b.dataset)return open('chest');if('dex'in b.dataset)return dex.open();const id=b.dataset.p,q=S.pets.find(p=>p.id===id);if(q&&quan.lost()?.id===id)return tip(`${PETS[id].n} đang trốn ở đâu đó. Đi các khu tìm thử xem`);if(q&&q.m==='resto'){tip(`${PETS[id].n} đang làm ở ${S.quan.n}`);return select(sel===id?null:id)}if(q&&q.m!=='house'&&q.m!=='market'&&q.m!==S.map){if(!tg())goMap(q.m);select(id);return follow(id)}select(sel===id?null:id);if(sel)follow(id)};
/** Nút Trồng cây: vào vườn, ở khu gần chỗ đang xem hơn. */
function moTrong(){if(house.hall)house.leave();ruong.mo(S.map==='orchard'?'cay':'ruong')}
$('tools').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='sapling')return moTrong();tool=b.dataset.t;if(tool==='food'&&!S.food[food])food=Object.keys(FOOD).find(k=>S.food[k])||food;ui();const m={food:'Chọn món rồi chạm vào bé',soap:'Giữ và chà lên người bé để tắm',ball:'Chạm vào sân để ném bóng'}[tool];if(m)tip(m);$('tools').querySelector(`[data-t=${tool}]`).focus({preventScroll:true})};
$('foods').onclick=e=>{const b=e.target.closest('button');if(!b)return;food=b.dataset.f;ui()};
$('card').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('close'in b.dataset)return select(null);if('dex'in b.dataset)return dex.open(sel);if('viec'in b.dataset)return viec.moBe(sel);if('hear'in b.dataset){if(S.mute)return tip('Đang tắt tiếng. Bấm loa ở góc trên để bật');const n=VOICE[sel].c.length;hearN=(hearN+1)%n;tip(`Câu ${hearN+1} trên ${n}`);return speak(sel,hearN)}const p=pets.find(p=>p.id===sel);if(!p||p.st==='grab')return;if(p.s.m==='market')return tip('Bé đang đi chợ cùng bạn');const i=+b.dataset.s;
 if(i===0){const f=[p.wish?.k,DFAV[p.id],PETS[p.id].fav,...Object.keys(FOOD)].find(k=>S.food[k]>0||(RAW[k]&&S.store[k]>0));f?feed(p,f):feed(p,'carrot')}else if(i===1)p.s.s[1]>=98?tip('Bé đang sạch bong'):toBath(p);else if(i===2)pat(p);else p.st==='sleep'?pat(p):p.s.s[3]>=96?tip('Bé đang rất khoẻ'):toBed(p);ui()};
let view='shop',armed=false;
const stock=k=>k==='carrot'?S.food.carrot:S.store[k]||0;
function sell(k,n){n=Math.min(n,stock(k));if(k==='carrot')S.food.carrot-=n;else S.store[k]-=n;S.coins+=n*ALL[k].sell;for(let i=0;i<n;i++)quest('sell');return n*ALL[k].sell}
const buy=(k,cost,off)=>off?`<button class="buy" disabled>${off}</button>`:`<button class="buy" data-b="${k}" ${S.coins<cost?'disabled':''}>${svg('coin')}${cost}</button>`;
const row=(pic,t,d,b)=>`<div class="row"><div class="pic${pic[0]==='@'?' face':''}" ${pic[0]==='@'?`style="${face(pic.slice(1))}"`:''}>${pic[0]==='@'?'':svg(pic)}</div><p><strong>${t}</strong><br>${d}</p>${b}</div>`;
function panel(force){
 if(view==='data'&&!force&&memo.db)return;let h='';const px=loan.view(view)||kiem.view(view)||shopan.view(view)||ctr.view(view)||cap.view(view)||pg.view(view)||nong.view(view)||ngu.view(view)||viec.view(view)||panels.view(view)||son.view(view)||tttm.view(view)||kho.view(view)||phoc.view(view)||thu.view(view);if(px){$('dt').textContent=px.t;h=guide.loi(view)+px.h}
 if(view==='shop'){$('dt').textContent=`Cửa hàng, bạn có ${S.coins} xu`;const nx=PENS[S.pen+1];
  const st=Object.keys(S.store).filter(k=>S.store[k]>0&&ALL[k]),sum=st.reduce((a,k)=>a+S.store[k]*ALL[k].sell,0);
  h=(guide.shop&&stock('carrot')?'<div class="hd-ban"><img src="nguoi-hd.webp" alt=""><p><strong>Bấm nút Bán hết đang sáng</strong><br>để đổi cà rốt lấy xu nhé.</p></div>':'')+'<h3>Bán nông sản</h3>'+(st.length>1?`<div class="acts"><button class="buy big" data-sc="*">Bán hết trừ cà rốt ${svg('coin')}${sum}</button></div>`:'')+['carrot',...st].map(k=>{const n=stock(k);return row(k,`${ALL[k].n} (có ${n})`,`Mỗi cái ${ALL[k].sell} xu`,`<div class="two"><button class="buy alt" data-sc="${k}" data-n="1" ${n?'':'disabled'}>Bán 1</button><button class="buy" data-sc="${k}" ${n?'':'disabled'}>Bán hết ${svg('coin')}${n*ALL[k].sell}</button></div>`)}).join('')+'<p>Đồ ăn, nguyên liệu và hạt giống mua ở chợ, mở 6 giờ tới 11 giờ sáng.</p>';
  h+=kho.shop();h+='<h3>Nâng cấp nông trại</h3>'+row('home',`Ngôi nhà, cấp ${S.pen+1}`,nx?`Lên cấp ${S.pen+2}: ở được ${nx[0]} bé, mở phòng mới`:'Đã đủ cấp',`<div class="two"><button class="buy" data-v="home">Xem</button><button class="buy alt" data-son="home">Kiểu nhà, sơn</button></div>`)+Object.entries(UP).map(([k,[n,d,c]])=>{if(k==='trough'){const i=banC(),x=BAN[i+1];return row(k,`Bàn ăn, cấp ${i+1}: ${BAN[i][3]}`,x?`Đang bày được ${BAN[i][0]} phần. Lên cấp ${i+2} thành ${x[3].toLowerCase()}, được ${x[0]} phần. ${x[4]}`:`Đã lớn nhất, bày được ${BAN[i][0]} phần`,buy('u:trough',x?x[1]:0,x?'':'Đủ cấp'))}return row(k,n,d,buy('u:'+k,c,S.up[k]?'Đã có':''))}).join('')+ctr.hang()}
 if(view==='moi22'){$('dt').textContent='Có gì mới ở nông trại';h='<div class="moi22"><p><strong>Các bé kiếm xu bằng cách đi làm.</strong> Bạn giao việc cho từng bé, và có thêm nhiều chỗ để chơi.</p><ul><li><b>Giao việc:</b> chọn bé làm ruộng, bán hàng, đi chợ, nấu ăn, dọn dẹp.</li><li><b>Câu cá:</b> ra Bãi biển gặp bác ngư nhân để nhận cần câu.</li><li><b>Cấp của bạn:</b> tự tay chơi để lên cấp, khu mới tự mở.</li><li><b>Đơn hàng:</b> xem bảng gỗ trước nhà mỗi ngày.</li><li><b>Thành phố mới:</b> đi bằng xe bay, có bưu điện gửi thư, casino mở buổi tối.</li><li><b>Mở quán:</b> tự nấu 3 món khác nhau trước, bếp chỉ nấu món bạn đã nấu.</li><li><b>Đi lại:</b> máy tính bấm chuột phải, điện thoại chạm chỗ trống.</li></ul></div><div class="acts"><button class="buy big" data-v="viec">Giao việc cho bé</button><button class="buy alt" data-v="help">Xem hướng dẫn</button></div>'}
 if(view==='gio'){if(!boss())return $('dlg').close();$('dt').textContent=`Chỉnh giờ, đang là ngày ${S.day}, ${gio2(S.t/60|0,Math.floor(S.t%60))}`;h=bangGio()}
 if(view==='ghichu'){$('dt').textContent='Giấy ghi chú trên tủ lạnh';h='<div class="giay"><p>Có bài nhạc này hay lắm, nhớ mở nghe nhé!</p><p>Cách mở: bấm máy Jukebox trong nhà, chọn bài, rồi gõ dãy số này vào ô dán link YouTube:</p><strong>12092009</strong></div>'}
 if(view==='start'){$('dt').textContent='Chào mừng đến nông trại';h=`<div class="hello">${svg('chest')}<p>${S.lai?'Game vừa có bản lớn, mọi nông trại bắt đầu lại từ đầu.<br>':''}<strong>Tặng bạn một hòm miễn phí.</strong><br>Mở ra để gặp bé chibi đầu tiên. ${S.hd<0?'Sau đó chăm bé và trồng cà rốt kiếm xu để mở thêm hòm.':'Xong hòm sẽ có hướng dẫn từng bước, khoảng 3 phút.'}</p><button class="buy big" data-open>Mở hòm miễn phí</button><button class="buy alt" data-hdskip>${S.hd<0?'Bật lại hướng dẫn':'Bỏ qua hướng dẫn'}</button></div>`}
 if(view==='chest'){const b=CASES.find(c=>c.id===S.g.box)||CASES[0],left=PITY-(S.g.pity[b.id]||0),pct=w=>(w/10).toLocaleString('vi-VN',{maximumFractionDigits:2})+'%';$('dt').textContent=`Mở hòm chibi, bạn có ${S.coins} xu`;
  h=`<div class="case-picker">${CASES.map(c=>`<button class="case-tile theme-${c.theme}" data-c="${c.id}" aria-pressed="${c===b}"><span class="mini theme-${c.theme}">${svg('chest')}</span><strong>${c.n}</strong><span>${c.price} xu</span><small>${c.note}</small></button>`).join('')}</div>
  <div class="acts mo"><button class="buy big" data-open ${isFree(b)||S.coins>=b.price?'':'disabled'}>${isFree(b)?'Mở miễn phí':'<b>Mở 1 hòm</b>'+svg('coin')+b.price}</button>${[5,10].map(n=>`<button class="buy big lot" data-open="${n}" ${boss()||S.coins>=b.price*n?'':'disabled'}><b>Mở ${n} hòm</b>${boss()?'miễn phí':svg('coin')+b.price*n}</button>`).join('')}<button class="buy alt" data-v="bag">Bộ sưu tập</button></div>${epBox()}
  <p>${b.luck?'Hòm này không có bảo đảm, hoàn toàn nhờ may mắn.':left<=1?'Hòm tới chắc chắn ra Sử thi trở lên.':`Chậm nhất ${left} hòm nữa sẽ ra Sử thi trở lên.`} Sân đang có ${S.pets.length}/${room()} bé.</p>
  <h3>Trong hòm có gì</h3>${RARITIES.filter(r=>b.w[r==='chibi'?'secret':r]>0).map(r=>{const w=r==='chibi'?b.w.secret*b.chance:r==='secret'?b.w.secret*(1-b.chance):b.w[r];return`<div class="odds rarity-${r}"><p><span class="rarity-dot"></span><strong>${RNAME[r]}</strong> ${pct(w)}</p><div>${byR(PETS,r).map(i=>S.g.ever.includes(i)||RARITIES.indexOf(r)<5?`<span class="fc" style="${face(i)}" title="${S.g.ever.includes(i)?PETS[i].n:'Chưa có'}"></span>`:'<span class="fc q">?</span>').join('')}</div></div>`}).join('')}<p>${b.w.secret?'Ô ??? trong dải quay sẽ mở vòng quay thứ hai, nơi có thẻ Bí ẩn và Độc nhất.':'Thẻ Bí ẩn và Độc nhất chỉ có trong Hòm Hoàng kim.'}</p>`}
 if(view==='bag'){const n=S.g.ever.length,all=Object.keys(PETS).length;$('dt').textContent=`Bộ sưu tập ${n}/${all}`;
  h=`<div class="acts"><button class="buy big" data-v="chest">Mở hòm</button></div><p>Sân đang có ${S.pets.length}/${room()} bé. ${S.g.giu?S.lab?'Bản trùng đang được giữ lại, dùng để ghép và nâng sao ở phòng thí nghiệm.':`Bản trùng đang được giữ lại, gom ${TRADE} bản cùng độ hiếm để đổi một bé hiếm hơn.`:'Bản trùng được tự bán lấy xu ngay khi mở hòm.'}</p><div class="q-au"><p><strong>Tự bán bản trùng: ${S.g.giu?'tắt':'bật'}</strong><br>${S.g.giu?'Bật lên để khỏi phải bán tay.':S.lab?'Tắt đi nếu muốn giữ bản trùng để ghép và nâng sao.':`Tắt đi nếu muốn gom ${TRADE} bản trùng đổi bé hiếm hơn.`}</p><button class="buy alt" data-giu>${S.g.giu?'Bật':'Tắt'}</button></div>${(k=>k?`<div class="acts"><button class="buy" data-banhet>Bán hết ${k} bản trùng đang giữ ${svg('coin')}${Object.entries(S.g.dup).reduce((a,[i,n])=>a+n*SELL[PETS[i].r],0)}</button></div>`:'')(Object.values(S.g.dup).reduce((a,b)=>a+b,0))}`+RARITIES.map(r=>{const pl=TRADABLE.includes(r)&&tradePlan(PETS,S.g.dup,r);return`<h3 class="rarity-${r}"><span class="rarity-dot"></span>${RNAME[r]}${TRADABLE.includes(r)&&!S.lab?`<button class="buy alt" data-trade="${r}" ${pl?'':'disabled'}>Đổi ${TRADE} lấy 1 ${RNAME[nextOf(r)]}</button>`:''}</h3>`+byR(PETS,r).map(i=>{const p=PETS[i],d=S.g.dup[i]||0,on=S.pets.some(q=>q.id===i),rs=S.g.rest.some(q=>q.id===i);
   if(!S.g.ever.includes(i))return`<div class="row off"><div class="pic">?</div><p><strong>???</strong><br>Chưa có</p><span></span></div>`;
   return`<div class="row"><div class="pic face" style="${face(i)}"></div><p><strong>${p.n}</strong>${sao(i)>1?' '+saoHtml(sao(i)):''}<br>${on?'Đang ở ngoài sân':'Đang nghỉ trong chuồng'}${d?`, dư ${d} bản`:''}</p><div class="two">${d?`<button class="buy" data-sell="${i}" aria-label="Bán một bản ${p.n}">Bán ${svg('coin')}${SELL[r]}</button>`:''}${on?`<button class="buy alt" data-rest="${i}" ${S.pets.length<2?'disabled':''}>Vào chuồng</button>`:rs?`<button class="buy alt" data-out="${i}" ${S.pets.length<room()?'':'disabled'}>${S.pets.length<room()?'Ra sân':'Hết chỗ'}</button>`:''}</div></div>`}).join('')}).join('')}
 if(view==='quest'){$('dt').textContent='Việc hôm nay';h=S.q.map(q=>{const[n,m,c]=QUEST[q.k],v=Math.min(q.n,m);return row(q.d?'heart':'list',n,`${v}/${m}<span class="prog" style="display:block"><b style="width:${v/m*100}%"></b></span>`,`<button class="buy" disabled>${q.d?'Đã nhận':svg('coin')+c}</button>`)}).join('')+'<p>Xong việc nào nhận xu việc đó. Danh sách đổi khi sang ngày mới.</p>'}
 if(view==='help'){$('dt').textContent='Hướng dẫn';h=`<div class="hd-chao"><img src="nguoi-hd.webp" alt="Người hướng dẫn"><p>Chào bạn! Cần gì cứ mở mục bên dưới, mình chỉ cho.</p></div><div class="acts"><button class="buy big" data-hd>Xem hướng dẫn từng bước</button></div>${GUIDE.map(([n,L],i)=>`<details class="hd-g" ${i?'':'open'}><summary>${n}</summary><ul>${L.map(t=>`<li>${t}</li>`).join('')}</ul></details>`).join('')}<p>Các bé không bao giờ bị bệnh hay bỏ đi. Khi bạn đóng game, các bé đứng yên chờ bạn, còn cây trong vườn vẫn lớn. Mỗi tài khoản có một nông trại riêng, bấm tên bạn ở góc trên trái để đổi.</p><p>Hình nhân vật lấy từ <a href="https://github.com/Kritzkingvoid/Desktop_Gremlin">Desktop Gremlin</a>. Nhân vật thuộc các game Umamusume, Blue Archive, Arknights và Trickcal.</p><div class="acts"><button class="buy alt" data-data>Sao lưu, chuyển tiến độ</button></div><button id="reset" data-reset>${armed?'Bấm lần nữa để xoá nông trại này và chơi lại':'Chơi lại từ đầu'}</button>`}
 const a=document.activeElement,k=$('db').contains(a)&&JSON.stringify(a.dataset);
 if(put('db',h)&&document.activeElement===document.body)((k&&[...$('db').querySelectorAll('button:enabled')].find(b=>JSON.stringify(b.dataset)===k))||$('dx')).focus({preventScroll:true})}
// Đang nhấn nút trong cửa sổ thì chưa vẽ lại, kẻo mất cú bấm
addEventListener('pointerdown',e=>{press=!!e.target.closest?.('dialog')},true);for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>{press=false},true);
function open(v){view=v;armed=false;panels.open();memo.db='';panel(true);if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
$('dlg').addEventListener('close',()=>{dex.stop();guide.dong(view);if(view==='quanafk')quan.nhan();save()});$('dx').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
function openBox(n=1){if(n>1)return openLot(n);// veil: bé vừa trúng, giấu khỏi sân và thanh dưới tới khi thẻ lộ mặt
const box=CASES.find(c=>c.id===S.g.box)||CASES[0];let where,ban=0;$('dlg').close();
 openOverlay({pets:PETS,box,sound:!S.mute,
  roll(){if(boss());else if(isFree(box))S.g.free--;else if(S.coins>=box.price)S.coins-=box.price;else return null;const r=openCase(box,PETS,S.g,Math.random,epLay(1)[0]);where=receive(r.id);ban=where==='dup'?banTrung(r.id):0;if(where==='farm')veil=r.id;quest('open');save(true);ui();return r},
  note(r){veil=null;ui();setTimeout(()=>voice(r.id,'hi',true,true),450);return where==='farm'?'Bé mới, đang chạy ra sân.':where==='rest'?'Bé mới. Sân hết chỗ nên bé nghỉ trong chuồng.':ban?`Bạn đã có bé này, đã tự bán, nhận ${ban} xu.`:`Bạn đã có bé này. Bản trùng được giữ lại trong Bộ sưu tập.`},
  price:()=>isFree(box)?'Mở miễn phí':S.coins>=box.price?`Mở tiếp, ${box.price} xu`:null,
  short:()=>`Còn thiếu ${box.price-S.coins} xu`,onClose(){veil=null;save();ui();if(S.g.opened===1&&S.hd<0){tip(HOWTO);setTimeout(()=>tip('Trồng cà rốt để bán, ra Bãi biển câu cá, hoặc giao việc cho các bé để có xu'),3600)}}})}
/** Admin chọn sẵn bé cho lượt tới (S.g.ep, theo thứ tự). Lấy ra tối đa n bé, rải vào chỗ bất kỳ trong n hòm. */
function epLay(n){const o=Array(n).fill(undefined);if(!boss()||!S.g.ep?.length)return o;const k=o.map((_,i)=>i).sort(()=>R()-.5);S.g.ep.splice(0,n).filter(i=>PETS[i]).forEach((id,j)=>o[k[j]]=id);return o}
const epBox=()=>{if(!boss())return'';const L=S.g.ep||[];return`<div class="ep"><p><strong>Hack admin: chọn bé cho lượt tới</strong>${L.length?`<button class="buy alt" data-epx>Bỏ chọn</button>`:''}<br>${L.length?`Sẽ ra: ${L.map(i=>PETS[i].n).join(', ')}.`:'Chạm vào bé muốn ra, chọn được tối đa 10 lần. Không chọn thì quay bình thường.'}</p><div>${RARITIES.flatMap(r=>byR(PETS,r)).map(i=>{const c=L.filter(x=>x===i).length;return`<button class="fc" data-ep="${i}" style="${face(i)}" aria-label="${PETS[i].n}${c?`, đã chọn ${c}`:''}" title="${PETS[i].n}" ${c?'aria-pressed="true"':''}>${c?`<b>${c}</b>`:''}</button>`}).join('')}</div></div>`};
/** Mở n hòm cùng loại một lúc, trả bằng xu. Lượt miễn phí không dùng ở đây. */
function openLot(n){const box=CASES.find(c=>c.id===S.g.box)||CASES[0],cost=boss()?0:box.price*n;if(S.coins<cost)return;$('dlg').close();
 openMany({pets:PETS,box,n,sound:!S.mute,
  roll(){if(S.coins<cost)return null;S.coins-=cost;veil=[];const E=epLay(n),L=Array.from({length:n},(_,i)=>{const r=openCase(box,PETS,S.g,Math.random,E[i]),w=receive(r.id);if(w==='farm')veil.push(r.id);quest('open');return{id:r.id,rarity:r.rarity,moi:w!=='dup',ban:w==='dup'?banTrung(r.id):0,reel2:r.reel2,win2:r.win2}});save(true);ui();return L},
  onOpen(){veil=null;ui()},sell(L){let g=0;for(const i of L)if(S.g.dup[i]>0){S.g.dup[i]--;g+=SELL[PETS[i].r]}S.coins+=g;SFX.coin();save(true);ui();return g},
  price:()=>S.coins>=cost?`Mở tiếp ${n} hòm, ${cost?cost+' xu':'miễn phí'}`:null,short:()=>`Còn thiếu ${cost-S.coins} xu`,onClose(){veil=null;save();ui()}})}
$('db').onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if('datgio'in D){if(gioDung())datGio(+gioN.h,+gioN.m);return}if('ngaysau'in D)return datGio(6,0,1);if(D.moc)return datGio(+D.moc,0);
 if(!('v'in D)&&(loan.click(D)||kiem.click(D)||shopan.click(D)||ctr.click(D)||nong.click(D)||ngu.click(D)||viec.click(D)||son.click(D)||kho.click(D)||phoc.click(D)||thu.click(D)||pg.click(D)||tttm.click(D)||panels.click(D)))return;if(D.v){view=D.v;panels.open();panel(true);$('dlg').scrollTop=0;return}if(D.c){S.g.box=D.c;return panel()}if('open'in D)return openBox(+D.open||1);
 if(D.sc){const got=(D.sc==='*'?Object.keys(S.store).filter(k=>ALL[k]):[D.sc]).reduce((a,k)=>a+sell(k,D.n?1:1e9),0);if(!got)return;SFX.coin();save();ui();return tip(`Bán được ${got} xu`)}
 if(D.ep||'epx'in D){if(!boss())return;const L=S.g.ep??=[];if('epx'in D)L.length=0;else if(L.length<10)L.push(D.ep);else return tip('Chọn tối đa 10 bé.');SFX.coin();save();return ui()}
 if('giu'in D){S.g.giu=!S.g.giu;save();return ui()}
 if('banhet'in D){let g=0;for(const[i,n]of Object.entries(S.g.dup)){g+=n*SELL[PETS[i].r];S.g.dup[i]=0}if(!g)return;S.coins+=g;SFX.coin();save();ui();return tip(`Bán hết bản trùng, nhận ${g} xu`)}
 if(D.sell){const i=D.sell;if(!(S.g.dup[i]>0))return;S.g.dup[i]--;S.coins+=SELL[PETS[i].r];SFX.coin();save();return ui()}
 if(D.trade){const r=D.trade,pl=tradePlan(PETS,S.g.dup,r);if(!pl)return;pl.forEach(i=>S.g.dup[i]--);const id=randomOf(PETS,nextOf(r));const x=receive(id)==='dup'?banTrung(id):0;SFX.up();$('dlg').close();tip(`Đổi được ${PETS[id].n}, độ hiếm ${RNAME[nextOf(r)]}${x?`. Bé này bị trùng nên đã tự bán, nhận ${x} xu`:''}`);save();return ui()}
 if(D.rest){if(S.pets.length<2)return;const i=S.pets.findIndex(p=>p.id===D.rest);if(i<0)return;if(S.pets[i].m==='resto'||quan.lost()?.id===D.rest)return tip('Bé đang trong ca làm ở quán, xong ca rồi hãy cho nghỉ');S.g.rest.push(...S.pets.splice(i,1));const p=pets.find(p=>p.id===D.rest);pets=pets.filter(q=>q!==p);if(ball?.by===p)ball=null;if(sel===D.rest)sel=null;save();return ui()}
 if(D.out){if(S.pets.length>=room())return;const i=S.g.rest.findIndex(p=>p.id===D.out);if(i<0)return;enter(S.g.rest.splice(i,1)[0]);save();return ui()}
 if('hdskip'in D){S.hd=S.hd<0?0:-1;save();return panel(true)}if('hd'in D){if(!S.pets.length)return hello();$('dlg').close();return guide.start()}
 if('data'in D){view='data';return panel(true)}if('reset'in b.dataset){if(!armed){armed=true;return panel()}const keep=S.mute;start0(fresh());S.mute=keep;swap();$('dlg').close();save(true);return hello()}
 const[t,k]=(b.dataset.b||'').split(':');let c0;
 if(t==='f'){c0=FOOD[k][1];if(S.coins<c0)return;S.food[k]++}
 else if(t==='n'){c0=PENS[S.pen+1]?.[1];if(!c0||S.coins<c0)return;S.pen++;fixRooms(S);roomUi()}
 else if(t==='solo'){c0=SOLO;if(S.coins<c0||!soloOk(S))return;S.solo++;fixRooms(S);chonGiuong(true);roomUi()}
 else if(t==='u'&&k==='trough'){const i=banC(),x=BAN[i+1];if(!x||S.coins<x[1])return;c0=x[1];S.up.trough=i+1}
 else if(t==='u'){c0=UP[k][2];if(S.coins<c0||S.up[k])return;S.up[k]=1}
 else return;
 S.coins-=c0;SFX.coin();const q=b.dataset.b;ui();save();($('db').querySelector(`[data-b="${q}"]:not(:disabled)`)||$('dx')).focus({preventScroll:true})};
$('db').addEventListener('change',e=>panels.change(e.target.dataset,e.target.value));$('db').addEventListener('input',e=>{if(e.target.dataset.thu)return thu.input(e.target);const g=e.target.dataset.gio;if(!g)return panels.input(e.target.dataset,e.target);const v=e.target.value.replace(/\D/g,'');if(e.target.value!==v)e.target.value=v;gioN[g]=v;const ok=gioDung();$('db').querySelector('[data-datgio]').disabled=!ok;$('db').querySelector('.mq-l').textContent=ok?'':'Giờ từ 0 tới 23, phút từ 0 tới 59'});$('db').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-gio]')){e.preventDefault();if(gioDung())datGio(+gioN.h,+gioN.m);return}if(e.key==='Enter'&&e.target.matches('[data-sl]')){e.preventDefault();panels.mua()}});$('gardenB').onclick=()=>goMap('garden');$('marketB').onclick=()=>open('trip');$('quanB').onclick=()=>quan.enter();$('quanbar').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.q==='them'?gon.quan(b,q=>quan.bar(q)):quan.bar(b.dataset.q)};
// Nút xoay ngang, dọc: chỉ trên điện thoại. Artifact dùng khung.js; trang web dùng xoay.html, trang đó chứa game trong một khung rồi xoay khung đó
{const b=$('turnB'),up=(()=>{try{return parent!==window&&parent.xoayMan||null}catch{return null}})(),lie=()=>innerWidth>innerHeight,label=()=>{if(!b)return;const n=lie()?'dọc':'ngang';b.classList.toggle('lie',lie());b.setAttribute('aria-label','Xoay màn hình '+n);b.title='Xoay '+n};
 if(b&&(matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<=600)&&(up||(window.claude?duocKhung():parent===window))){b.hidden=false;label();addEventListener('resize',label);
  b.onclick=()=>{const m=lie()?'doc':'ngang';SFX.coin();if(up)return up(m);save(true);if(window.claude){dead=true;clearTimeout(tt);try{speak.src?.stop()}catch{}juke.halt();acts.stop();return vaoKhung(m)}try{localStorage.setItem('nong-trai-xoay',m)}catch{return}location.replace('xoay.html'+'?t='+Date.now())}}}
$('nvB').onclick=()=>nv.mo();$('capB').onclick=()=>open('cap');$('gift').onclick=()=>{S.g.box='starter';openBox()};$('shopB').onclick=()=>open('shop');$('questB').onclick=()=>open('quest');$('viecB').onclick=()=>viec.open();$('helpB').onclick=()=>open('help');$('muteB').onclick=()=>{S.mute=!S.mute;if(S.mute)try{speak.src?.stop()}catch{}ui();save()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)save(true)});addEventListener('pagehide',()=>save(true));

/** Lời chào kèm hòm miễn phí khi sân chưa có bé nào. */
function hello(){open('start');$('db').querySelector('[data-open]').focus()}
async function boot(){
 const the=TG.dung(S.maps);layout();pets=S.pets.map(mk);let n=0;const b=document.querySelector('#load .prog b'),all=pets.map(p=>load(p.id).ok.then(()=>b.style.width=++n/pets.length*100+'%'));
 await Promise.all([...all,the]);TG.khoa(S.maps);for(const p of pets)if(khungO(p.s.m)&&p.s.m!=='house'&&TG.tuong(p.x,p.y))setXY(p.s,...TG.cho(p.s.m));layout();gian(0,true);{const g=document.createElement('canvas').getContext('2d');barn(g);if(pho())chuanBi(night()>.5)}camHome();juke.recall();mini=createBanDo({root:$('stage'),maps:MAPS,pets:PETS,onGo:(id,k)=>toiKhu(id,k),dau:()=>acts.anh,coNv:()=>nv.co,zoom:phong,rieng:{khoa:()=>JSON.stringify([S.son?.kieu,S.son?.home,S.quan.n,S.son?.quan,lv(S,'bien'),sizeOf(S)]),ve(g){const n=bgN;bgN=0;barn(g);bgN=n}},capDo:()=>cap.lv(),onCap:()=>open('cap'),onAn:()=>ui(),more:[['Vào nhà hàng','pot',()=>{mini.close();quan.enter()}],['Đi chợ','basket',()=>{mini.close();open('trip')}],['TTTM','bag',()=>{mini.close();if(!market.on)tttm.enter()}]].map(([n,k,f])=>[svg(k)+n,f])});sel=null;ready=true;last=performance.now();$('load').hidden=true;ui();
 if(!S.pets.length)hello();else if(!S.tip&&S.hd<0){S.tip=1;tip(HOWTO)}
 setTimeout(hoiAfk,900);setTimeout(()=>ruong.chuan(),2500);
 window.farm={csn,bay,thu,pg,viec,loan,don,kiem,ngu,cauca,shopan,ctr,nong,lab,sao,ruong,TG,tg,phong,toiKhu,datKhu,get CY(){return CY},nv,guide,nau,phoc,kho,vet,dex,quan,son,tttm,chores,market,social,panels,decor,showMap,enterRoom,setRoom,bedtime,toTable,feed,takeFood,stash,catchUp,open,get cur(){return cur},house,juke,goHome,comeOut,goIn,goMap,moKhu,cap,travel,act,get OM(){return OM},get drops(){return drops},get S(){return S},get pets(){return pets},tick,get O(){return O},get Z(){return Z},get cam(){return{CX,CY,VW,VH,W,H}},camX}}
const hot=window.claude?.hot;
/** Bản lưu đầy đủ để thử tính năng, chỉ bật trên artifact. */
function adminSave(){const d=fresh();d.hd=-1;d.coins=99999;d.pen=LEVELS.length-1;d.solo=DU/2;d.tip=1;d.maps=MAPS.map(m=>m.id);d.t=6.2*60;
 d.pets=Object.keys(PETS).reverse().map(id=>Object.assign(newPet(id,rnd(.2,.8),rnd(.2,.9),[80,85,80,90]),{xp:12*81}));d.g.ever=Object.keys(PETS);d.g.opened=1;
 for(const k in FOOD)d.food[k]=DISH[k]?.hid?0:20;d.store={};for(const k of[...Object.keys(ALL),...Object.keys(INGR)])if(k!=='carrot')d.store[k]=30;d.seeds={};for(const k in ALL)d.seeds[k]=10;
 for(const k in UP)d.up[k]=1;d.furn={};for(const k in FURN)d.furn[k]=FURN[k].mall||FURN[k].lab?0:2;d.styles={w:WALLS.map((_,i)=>i),f:FLOORS.map((_,i)=>i)};return d}
acts=createAccounts({admin:coAdmin?adminSave:null,adminG:adminSave,faces:Object.keys(PETS).map(id=>({id,n:PETS[id].n,rare:RARITIES.indexOf(PETS[id].r)>=RARITIES.indexOf('secret')})),valid,fresh,play,flush:()=>save(),help:()=>open('help'),nhanVat:()=>nv.mo(),
 sum:d=>`Ngày ${d.day}, ${d.coins} xu, ${d.pets.length+(d.g?.rest?.length||0)} bé`,close(){if($('dlg').open)$('dlg').close();mini?.close()}});
hot?.snapshot?.(()=>!dead&&acts.id&&S?{id:acts.id,s:S,at:Date.now()}:{});
const start=h=>acts.start(h);
let inKhung=false;try{inKhung=parent!==window&&!!parent.xoayMan}catch{}
inKhung?start({}):hot?.ready?hot.ready(start):start(hot?.data??{});
requestAnimationFrame(frame);
}
