// LO ĂN UỐNG: bốn việc giao cho bé là đi chợ (cho), đầu bếp (bep), sắp bàn (ban), giao cơm (giao). Đăng ký với viec.js, bảng 'chicho'.
// Lưu ở S.an2 {chi: mức chi mỗi ngày, giu: xu luôn chừa lại, de: để dành nguyên liệu cho quán, hom:{d,c đã chi,st chi theo sở thích,l số chuyến}, nau:{d,n}, tui:[[khoá,số]] đồ mua chưa cất, so:[{d,id,k,n,c,st}]}.
// Việc đang làm dở của bé nằm ở p.la {v,b,t,...}, không lưu. Đồ ăn chỉ trừ khỏi kho lúc bày hoặc đưa tận tay, nên dừng giữa chừng không mất gì.
import {FOOD,RAW,DISH,INGR,DFAV,canCook,daNau} from './cook.js?v=1226154955';
import {CROPS,TREES,ALL,PHAN,state} from './crops.js?v=1226154955';
import {FURN} from './furniture.js?v=1226154955';
import {goods,OPEN,CLOSE} from './market.js?v=1226154955';
import {known} from './quan-them.js?v=1226154955';
import {farmOf,jobOf,nofood} from './noi-tai.js?v=1226154955';

export const CHI=[0,20,40,80,150,300,600,1200,2500],GIU=[0,100,300,600,1000,2000,5000,10000];
export const NAUMAX=20,DOI=55,VOI=.7,DE=5; // số món đầu bếp nấu mỗi ngày | no dưới mức này thì giao cơm | bàn còn chừng này phần thì bày thêm | số phần mỗi nguyên liệu để dành
const LUOT=2,MANG=12,SO=80,QUY=12; // số chuyến chợ mỗi ngày | số phần mỗi lần bưng ra bàn | số dòng sổ giữ lại | nông sản bán trên giá này là đồ quý, không bày
const so_=(v,d)=>Number.isFinite(+v)&&v!==null&&+v>=0?Math.floor(+v):d;
/** Bản lưu cũ hoặc hỏng thì về mức an toàn: chi 40 xu mỗi ngày, luôn chừa 300 xu. */
export function fixLoAn(S){const o=S.an2&&typeof S.an2==='object'&&!Array.isArray(S.an2)?S.an2:{},h=o.hom||{},n=o.nau||{},ok=k=>typeof k==='string'&&/^[fispd]:\w+$/.test(k);
 S.an2={chi:so_(o.chi,40),giu:so_(o.giu,300),de:o.de!==false,hom:{d:so_(h.d,0),c:so_(h.c,0),st:so_(h.st,0),l:so_(h.l,0)},nau:{d:so_(n.d,0),n:so_(n.n,0)},
  tui:(Array.isArray(o.tui)?o.tui:[]).filter(x=>Array.isArray(x)&&ok(x[0])&&so_(x[1],0)>0).map(x=>[x[0],so_(x[1],0)]),so:(Array.isArray(o.so)?o.so:[]).filter(e=>e&&ok(e.k)&&so_(e.n,0)>0).map(e=>({d:so_(e.d,1),id:String(e.id||''),k:e.k,n:so_(e.n,1),c:so_(e.c,0),...(e.st?{st:1}:{})})).slice(-SO)};
 return S.an2}
const tenK=key=>{const[t,k]=key.split(':');return t==='f'?FOOD[k]?.[0]:t==='s'?(TREES[k]?'Cây giống ':'Hạt ')+(ALL[k]?.n||k).toLowerCase():t==='p'?PHAN[k]?.n:t==='d'?FURN[k]?.n:INGR[k]?.n||ALL[k]?.n};
const ten=key=>tenK(key)||key.slice(2),nho=s=>s.toLowerCase();

/** Bé tính xem mua gì. o: {quy: xu được tiêu, thich: xu được tiêu theo sở thích, ban: khoá => đã mua hôm nay, moGiong: giống => đã mở khoá, de: có để dành cho quán, fav: món thích}. Trả về [{key,n,price,st?}], tổng tiền không quá quy. */
export function keHoach(S,id,o){
 const day=S.day,H=['grocer','seed','food','decor'].flatMap(q=>goods(day,q)),con=k=>(S.food[k]||0)+(S.store[k]||0),L=[];let quy=Math.max(0,Math.floor(o.quy)||0);
 const hang=key=>H.find(g=>g.key===key),conLai=g=>Math.max(0,g.max-(o.ban(g.key)||0));
 const can={},hoc=Object.keys(DISH).some(k=>known(S,k)&&daNau(S,k));/* ưu tiên nguyên liệu của món đã biết nấu; chưa biết món nào thì mua đủ loại để còn tập nấu */for(const k in DISH)if(known(S,k)&&(!hoc||daNau(S,k)))for(const i in DISH[k].need)can[i]=1;
 for(const g of H){const[t,k]=g.key.split(':');if(t==='i'&&can[k])L.push({g,co:con(k),dich:(INGR[k]?12:8)+(o.de?DE:0),w:g.price/40/* món đắt để sau, kẻo bí đỏ ăn hết tiền chợ */})}
 /* hạt: chỉ mua bù số ô trống chưa có hạt, chọn giống lời nhất vừa túi tiền */
 const trong=S.plots.filter(p=>state(p)==='empty').length,lenh=S.trong?.garden||[],muonT=S.trong?.orchard||[],hat=(lenh.length?lenh:Object.keys(CROPS)).reduce((a,k)=>a+(S.seeds[k]||0),0);/* có lệnh trồng giống nào thì chỉ mua giống đó */
 if(trong>hat){const C=H.filter(g=>g.key[0]==='s'&&CROPS[g.key.slice(2)]&&o.moGiong(g.key.slice(2))&&(lenh.length?lenh.includes(g.key.slice(2))&&g.price<=quy:g.price<=Math.max(4,quy/5))).map(g=>{const k=g.key.slice(2),d=CROPS[k];return[g,(d.yield*d.sell*(d.vu||1)-g.price)/(d.time+(d.re||0)*((d.vu||1)-1))*(can[k]&&con(k)<6?1.6:1)]}).sort((a,b)=>b[1]-a[1]).slice(0,3);
  if(C.length){const g=C[(day+id.length)%C.length][0];L.push({g,co:hat,dich:Math.min(trong,hat+12),w:.1})}}
 if(S.maps.includes('orchard')){const ho=S.trees.filter(t=>!TREES[t.k]).length,cay=(muonT.length?muonT:Object.keys(TREES)).reduce((a,k)=>a+(S.seeds[k]||0),0);if(ho>cay){const g=H.filter(g=>g.key[0]==='s'&&TREES[g.key.slice(2)]&&(muonT.length?muonT.includes(g.key.slice(2))&&g.price<=quy:g.price<=quy/2)).sort((a,b)=>a.price-b.price)[0];if(g)L.push({g,co:0,dich:1,w:.6})}}
 /* đồ ăn được ngay trong kho và trên bàn ít hơn 2 phần mỗi bé thì mua thêm đồ ăn sẵn, loại no nhất trên mỗi xu */
 {const an=Object.keys(FOOD).reduce((a,k)=>a+(S.food[k]||0),0)+(S.table?.length||0),dich=(S.pets?.length||0)*2,no=g=>FOOD[g.key.slice(2)][2]/g.price,g=H.filter(g=>g.key[0]==='f'&&!DISH[g.key.slice(2)]&&g.price>0).sort((a,b)=>no(b)-no(a))[0];if(g&&an<dich)L.push({g,co:an,dich,w:.2})}
 {const g=hang('p:a');if(g)L.push({g,co:S.phan?.a||0,dich:3,w:.3})}
 const out=[],them=(g,st)=>{let e=out.find(e=>e.key===g.key&&!e.st===!st);if(!e)out.push(e={key:g.key,n:0,price:g.price,...(st?{st:1}:{})});e.n++;quy-=g.price},daLay=g=>out.reduce((a,e)=>a+(e.key===g.key?e.n:0),0);
 /* mỗi vòng mua một cái của thứ đang thiếu nhất; số vòng bị chặn bởi đích của từng món */
 for(let v=0;v<400;v++){let b=null;for(const x of L)if(x.co<x.dich&&x.g.price>0&&x.g.price<=quy&&daLay(x.g)<conLai(x.g)&&(!b||x.co/x.dich+x.w<b.co/b.dich+b.w))b=x;if(!b)break;them(b.g);b.co++}
 let thich=Math.min(quy,Math.max(0,Math.floor(o.thich)||0));const muon=[],mua=(key,n)=>{const g=key&&hang(key);if(g)muon.push([g,n])};
 mua('f:'+o.fav,3);mua('f:'+DFAV[id],1);for(const i in DISH[DFAV[id]]?.need||{})mua('i:'+i,2);
 const r=(day*7+[...id].reduce((a,c)=>a+c.charCodeAt(0),0))%97,la=H.filter(g=>g.key[0]==='f'),nha=H.filter(g=>g.key[0]==='d'&&!(S.furn?.[g.key.slice(2)]>0));if(r%3===0&&nha.length)muon.push([nha[r%nha.length],1]);if(la.length)muon.push([la[r%la.length],1]);
 for(const[g,n]of muon)for(let i=0;i<n&&g.price>0&&g.price<=thich&&daLay(g)<conLai(g);i++){them(g,true);thich-=g.price}
 return out}

export function createLoAn(G){
 const S=()=>G.S,A=()=>S().an2&&S().an2.hom?S().an2:fixLoAn(S()),gio=()=>S().t/60,con=k=>(S().food[k]||0)+(S().store[k]||0),rnd=(a,b)=>a+Math.random()*(b-a),pick=L=>L[Math.random()*L.length|0];
 const hom=()=>{const a=A();if(a.hom.d!==S().day)a.hom={d:S().day,c:0,st:0,l:0};return a.hom},nauN=()=>{const a=A();if(a.nau.d!==S().day)a.nau={d:S().day,n:0};return a.nau};
 const daMua=k=>{const m=S().mk;return m&&m.d===S().day?m.sold?.[k]||0:0},fav=(id,k)=>G.PETS[id]?.fav===k||DFAV[id]===k,cua=p=>G.viec?.cua?.(p.id)||'',/* giữ việc v, hoặc bé rảnh đang qua phụ việc v */coViec=(p,v)=>cua(p)===v||p.giup?.v===v,lamGio=()=>G.viec?.gio?G.viec.gio():gio()>=6&&gio()<22;
 const ds=v=>G.pets.filter(p=>cua(p)===v),bay=p=>p.s.m==='house'&&p.s.r==='kitchen',ban=()=>G.OM.farm.trough,gan=(p,x,y,r=30)=>Math.hypot(p.x-x,p.y-y)<r;
 /** Xu còn được tiêu hôm nay: không quá mức chi, không đụng phần chừa lại. Tính theo sổ nên xu vô hạn của Admin cũng không vượt mức. */
 const quy=()=>Math.max(0,Math.min(A().chi-hom().c,S().coins-A().giu)),quyThich=()=>Math.max(0,Math.floor(A().chi/4)-hom().st);
 const dinhMua=id=>keHoach(S(),id,{quy:quy(),thich:quyThich(),de:A().de,ban:daMua,moGiong:k=>!G.nong||G.nong.mo(k),fav:G.PETS[id]?.fav});

 /* ---------- Chọn đồ ăn ---------- */
 /** Số phần được phép đem ra: nông sản chừa lại để nấu, món ẩn chừa một phần, nông sản quý và nguyên liệu sống thì không. */
 const duBay=k=>DISH[k]?con(k)-(DISH[k].hid?1:0):k==='carrot'||RAW[k]?ALL[k].sell>QUY?0:con(k)-DE:FOOD[k]?con(k):0;
 const anDuoc=()=>[...Object.keys(FOOD),...Object.keys(RAW).filter(k=>!FOOD[k])].filter(k=>duBay(k)>0),no=k=>FOOD[k]?FOOD[k][2]:RAW[k]||0;
 /** Món bày tiếp theo: món đã nấu trước, trên bàn đang ít thì ưu tiên, có bé thích thì cộng thêm. */
 function monBay(){const T=S().table;let b=null,t=-1e9;for(const k of anDuoc()){const v=(DISH[k]?40:FOOD[k]&&k!=='carrot'?25:0)+(G.pets.some(p=>fav(p.id,k))?10:0)-T.filter(x=>x===k).length*8-(no(k)<20?15:0);if(v>t){t=v;b=k}}return b}
 /** Món giao cho bé q: món bé thích trước, rồi tới món vừa bụng, tránh món no quá mức cần. Kho hết thì lấy trên bàn. */
 function monGiao(q){const thieu=105-q.s.s[0],cham=k=>(fav(q.id,k)?60:0)+(DISH[k]?12:0)+Math.min(no(k),thieu)-Math.max(0,no(k)-thieu)*2,L=anDuoc(),n=(L.length?L:[...new Set(S().table)]).sort((a,b)=>cham(b)-cham(a));return n[0]||null}
 function layMon(k){if(duBay(k)>0&&G.take(k))return true;const T=S().table,i=T.indexOf(k);if(i>=0){T.splice(i,1);return true}return false}
 /** Món sẽ nấu: đủ nguyên liệu sau khi chừa phần của quán; trong kho đang ít món nào thì nấu món đó. */
 function monNau(){const du=i=>con(i)-(A().de?DE:0),L=Object.keys(DISH).filter(k=>known(S(),k)&&daNau(S(),k)&&canCook(k,du));let b=null,t=1e9;for(const k of L){const v=con(k)*3-(G.pets.some(p=>fav(p.id,k))?2:0)+Math.random();if(v<t){t=v;b=k}}return b}
 /* bé chỉ bày tối đa 12 phần cho mỗi bé trong nhà, để bàn lớn không hút hết kho; muốn đầy hơn thì bạn tự bày */
 const capB=()=>Math.min(G.capBan(),Math.max(12,12*S().pets.length));
 const monSan=()=>Object.keys(DISH).reduce((a,k)=>a+Math.max(0,duBay(k)),0)+S().table.length,duMon=()=>monSan()>=capB()+6;

 const cham=p=>G.viec?.cham?.(p)??G.slow(p),toc=p=>G.viec?.toc?.(p.id)??1,themLoi=(p,n)=>G.viec?.themLoi?.(p.id,n)??n,ghi=(v,n)=>G.viec?.ghi?.(v,n);
 /* ---------- Từng bước của mỗi việc: gọi lại lúc nào cũng được, tự xem bé đang ở đâu để đi tiếp ---------- */
 const dat=(p,v,o)=>{p.la={v,b:'di',t:v==='cho'?170:v==='giao'?130:90,r:0,n:0,...o};p.laT=0};
 function thoi(p){const a=p.la;if(!a)return;p.la=null;if(a.tray&&p.tray===a.tray)p.tray=null;if(p.tool==='pot'&&a.v==='bep')p.tool=null}
 const xong=(p,nghi=2)=>{thoi(p);p.laN=nghi},bung=(p,k)=>{p.la.tray=p.tray=k};
 const tiep=p=>{const a=p.la;return()=>{if(p.la===a)buoc(p)}};
 function buoc(p){const a=p.la;if(!a)return false;if((a.buoc=(a.buoc||0)+1)>90){xong(p,20);return false}a.r=0;if(p.s.m!=='house')p.di=30;B[a.v](p,a);return true}
 const B={
  cho(p,a){const o=G.OM.city.hall;
   if(a.b==='di'){if(gio()>=CLOSE||gio()<OPEN){G.talk(p,'Chợ đóng cửa mất rồi!');xong(p,20);return G.go(p,'idle',1)}
    if(p.s.m!=='city')return G.travel(p,'city',tiep(p));if(!gan(p,o.x,o.y+34))return G.walk(p,o.x,o.y+34,true,tiep(p));a.b='mua';a.n=4/toc(p);G.talk(p,pick(['Mua gì trước ta?','Cô ơi, bán con cái này!','Để mình chọn đồ tươi nha.']))}
   if(a.b==='mua')return G.go(p,'happy',a.n+.5);
   if(bay(p))return catTui(p);bung(p,'basket');G.goHouse(p,'kitchen',tiep(p))},
  bep(p,a){if(!bay(p))return G.goHouse(p,'kitchen',tiep(p));p.rw=p.hw=120;if(a.b==='di'){const k=nauN().n<NAUMAX&&!duMon()&&monNau();if(!k){xong(p,15);return G.go(p,'idle',2)}a.b='nau';a.k=k;a.n=DISH[k].time*cham(p)*(farmOf(p.id).chef||jobOf(p.id)==='nau'?.75:1);if(Math.random()<.35)G.talk(p,pick(['Nấu món này nha!','Nêm thêm chút xíu nữa...','Thơm chưa nè!']))}
   p.tool='pot';G.go(p,'work',a.n+1)},
  ban(p,a){const o=ban();if(a.b==='di'){if(!bay(p))return G.goHouse(p,'kitchen',tiep(p));const k=monBay();if(!k){xong(p,20);return G.go(p,'idle',1)}a.b='bay';bung(p,k)}
   if(p.s.m!=='farm')return G.travel(p,'farm',tiep(p));if(!gan(p,o.x+a.dx,o.y+26))return G.walk(p,o.x+a.dx,o.y+26,false,tiep(p));
   const mang=themLoi(p,Math.max(MANG,G.capBan()*.06|0)*Math.max(1,toc(p)));let n=0;while(n<mang&&S().table.length<capB()){const k=monBay();if(!k||!G.take(k))break;S().table.push(k);n++}
   xong(p,3);if(n){ghi('ban',n);if(S().map==='farm')G.SFX.dig();G.say(p,'heart');G.gain(p,2,3);G.love(p,1);if(Math.random()<.5)G.talk(p,pick(['Bày xong rồi, mời cả nhà!','Bàn đầy ắp luôn!','Ai đói thì lại đây nè!']));G.save();G.ui()}G.go(p,'happy',1.6)},
  giao(p,a){const q=a.q;if(!nhanDuoc(q,p)){const t=doiAi(p);if(t&&a.b!=='di'&&a.con>0){a.q=t;a.k=monGiao(t);a.w=0;if(a.k){bung(p,a.k);return buoc(p)}}xong(p,3);return G.go(p,'idle',1)}
   if(a.b==='di'){if(!anDuoc().length){const o=ban();if(p.s.m!=='farm')return G.travel(p,'farm',tiep(p));if(!gan(p,o.x,o.y+26,70))return G.walk(p,o.x+30,o.y+26,true,tiep(p))}else if(!bay(p))return G.goHouse(p,'kitchen',tiep(p));
    a.k=monGiao(q);if(!a.k){xong(p,20);return G.go(p,'idle',1)}a.b='toi';bung(p,a.k)}
   if(!denCho(p,q))return;a.b='doi';G.go(p,'idle',3)}};
 /** Đi tới chỗ bé q; tới nơi rồi thì trả về true. Bé ở quán thì đứng ngoài cửa quán đưa vào. */
 function denCho(p,q){const a=p.la,m=q.s.m;
  if(m==='house'){if(p.s.m==='house'&&p.s.r===q.s.r)return true;G.goHouse(p,q.s.r,tiep(p));return false}
  if(m==='resto'){const o=G.OM.city.rest;if(p.s.m!=='city'){G.travel(p,'city',tiep(p));return false}if(gan(p,o.x,o.y+34))return true;G.walk(p,o.x,o.y+34,true,tiep(p));return false}
  if(p.s.m!==m){G.travel(p,m,tiep(p));return false}if(gan(p,q.x,q.y,75))return true;a.tx=q.x;a.ty=q.y;G.walk(p,q.x+(p.x<q.x?-44:44),q.y+4,true,tiep(p));return false}
 const vang=()=>(G.resto?.state?.guests?.length||0)<=2;
 /** Bé q có nhận cơm được không: đang trong giờ làm, đang đói, không ngủ, không tắm, chưa ai mang tới. Quán đông khách thì khỏi vào. */
 function nhanDuoc(q,p){if(!q||q===p||!G.pets.includes(q)||q.s.s[0]>=DOI||q.laG>0||['sleep','bath','eat','grab'].includes(q.st)||q.sk||q.outing||q.duo||q.s.m==='market'||G.hid?.(q.id)||q.la?.v==='cho')return false;
  if(q.s.m==='resto'){if(!vang())return false}else if(!q.job&&!cua(q))return false;return!G.pets.some(r=>r!==p&&r.la?.v==='giao'&&r.la.q===q)}
 const doiAi=p=>lamGio()?G.pets.filter(q=>nhanDuoc(q,p)).sort((a,b)=>a.s.s[0]-b.s.s[0])[0]:null;
 /** Bé q ăn tại chỗ. dung: đang rảnh tay thì dừng lại ăn; bận quá lâu thì vừa làm vừa ăn để khỏi hỏng việc đang dở. */
 function an(q,k,dung){const f=FOOD[k]?FOOD[k].slice(2):[RAW[k]||0,2,0],n=farmOf(q.id).food??1,y=fav(q.id,k);f.forEach((v,i)=>v&&G.gain(q,[0,2,3][i],v*n));if(y)G.gain(q,2,14);G.cheer(q,y?13:4);G.love(q,y?3:1);G.say(q,'heart');q.eat=k;q.laG=40;if(dung)G.go(q,'eat',1.9);if(q.wish?.k===k)q.wish=null}
 function trao(p,a,dung){const q=a.q;if(!layMon(a.k)){const k=monGiao(q);if(!k||!layMon(k)){xong(p,20);return G.go(p,'idle',1)}a.k=k}
  an(q,a.k,dung);ghi('giao',1);G.talk(q,pick(['Cảm ơn nha, đang đói!','Ngon quá, làm tiếp thôi!','Có cơm rồi, hoan hô!']));G.talk(p,pick(['Cơm tới rồi nè!','Ăn đi cho nóng!','Nghỉ tay ăn chút nha!']));G.love(p,1);G.gain(p,2,3);if(q.s.m===S().map)G.SFX.eat?.();G.save();
  /* còn phần trong giỏ thì đi tiếp cho bé khác, khỏi về bếp */
  a.con--;const t=a.con>0&&doiAi(p),k=t&&monGiao(t);if(k){a.q=t;a.k=k;a.w=0;a.b='toi';bung(p,k);a.t=130;return G.go(p,'happy',1.2)}xong(p,3);G.go(p,'happy',1.4)}

 /* ---------- Đi chợ ---------- */
 function muaHang(p){const s=S(),a=A(),h=hom();h.l++;let tong=0;
  if(gio()<CLOSE&&gio()>=OPEN)for(const e of dinhMua(p.id)){const g=['grocer','seed','food','decor'].flatMap(q=>goods(s.day,q)).find(g=>g.key===e.key);if(!g||!(g.price>0))continue;
   const n=Math.min(e.n,g.max-daMua(e.key),Math.floor(quy()/g.price),e.st?Math.floor(quyThich()/g.price):1e9);if(!(n>0))continue;const c=n*g.price;if(s.coins<c)continue;
   s.coins-=c;h.c+=c;if(e.st)h.st+=c;tong+=c;if(!s.mk||s.mk.d!==s.day)s.mk={d:s.day,sold:{}};s.mk.sold[e.key]=daMua(e.key)+n;{/* có quản lý thì mặc cả khéo, đôi khi được cho thêm; không tốn xu */const m=e.key[0]==='d'?n:themLoi(p,n);a.tui.push([e.key,m]);ghi('cho',m)}a.so.push({d:s.day,id:p.id,k:e.key,n,c,...(e.st?{st:1}:{})})}
  if(a.so.length>SO)a.so.splice(0,a.so.length-SO);return tong}
 /** Cất hết đồ trong giỏ vào kho. Trả về lời kể ngắn. */
 function cat(){const s=S(),T=A().tui;if(!T.length)return'';const L=T.splice(0),n={};for(const[key,m]of L){const[t,k]=key.split(':');if(t==='f'||t==='i')G.stash(k,m);else{const o=t==='s'?s.seeds:t==='p'?s.phan??={a:0,b:0}:s.furn??={};o[k]=(o[k]||0)+m}n[key]=(n[key]||0)+m}
  const R=Object.entries(n).map(([k,m])=>`${m} ${nho(ten(k))}`);G.save();G.ui();return R.slice(0,3).join(', ')+(R.length>3?` và ${R.length-3} món nữa`:'')}
 function catTui(p){const c=p.la.c||0,m=cat();xong(p,4);if(m){if(!G.resto?.on)G.tip(`${G.name(p.id)} đi chợ về: ${m}. Hết ${c} xu`);G.talk(p,pick(['Mình đi chợ về rồi nè!','Đồ tươi đây, cất tủ lạnh thôi!']));G.gain(p,2,6);G.love(p,1)}G.go(p,'happy',1.8)}

 /* ---------- Nhận việc ---------- */
 const khoe=p=>p.s.s[1]>=15&&p.s.s[3]>=18,ranh=p=>p.st==='idle'&&!p.duo&&!p.ask&&!p.sk&&!p.outing&&!p.bepG&&!p.job&&!p.s.c&&!['resto','market'].includes(p.s.m);
 let dangDay=false;
 const NHAN={
  cho:()=>gio()>=OPEN&&gio()<CLOSE-.6&&hom().l<LUOT&&quy()>0,
  bep:()=>nauN().n<NAUMAX&&!duMon()&&!!monNau(),
  ban(){const n=S().table.length,c=capB();if(n>=c)dangDay=false;else if(n<=c*VOI)dangDay=true;return dangDay&&!!monBay()},
  giao:p=>!!(p.laQ=doiAi(p))&&!!monGiao(p.laQ)};
 function lam(v,p){if(p.la){if(p.la.v===v)return p.outing?true:buoc(p);thoi(p)}if(nofood(p.id)||S().hd>=0||!ranh(p))return false;if(p.laN>0)return false;if(!NHAN[v](p))return false;
  if(v==='cho'){const L=dinhMua(p.id);if(!L.length||hom().l&&!L.some(e=>!e.st)){p.laN=30;return false}G.talk(p,'Mình xách giỏ đi chợ đây!')}
  dat(p,v,v==='giao'?{q:p.laQ,con:themLoi(p,3),w:0}:v==='ban'?{dx:rnd(-40,40)}:{});return buoc(p)}
 const V4=['cho','bep','ban','giao'];
 function tin(v){if(v==='cho'){const h=hom();return A().chi?`Hôm nay đã chi ${h.c}/${A().chi} xu`:'Mức chi đang là 0 nên bé không mua'}if(v==='bep')return!Object.keys(DISH).some(k=>daNau(S(),k))?'Bạn chưa tự nấu món nào nên bé chưa biết nấu':`Hôm nay nấu ${nauN().n}/${NAUMAX} món`;if(v==='ban')return`Bàn ăn có ${S().table.length}/${G.capBan()} phần`;const n=G.pets.filter(q=>nhanDuoc(q)).length;return n?`${n} bé đang đợi cơm`:'Chưa bé nào đang làm mà đói'}
 const cam=id=>nofood(id)?`${G.name(id)} đụng vào đồ ăn là ăn hết, nên không giao việc này`:'';
 const KHEN={cho:id=>jobOf(id)==='khach'?'Khéo nói, hợp đi chợ':'',bep:id=>farmOf(id).chef?'Mê nấu ăn, nấu nhanh hơn 25%':jobOf(id)==='nau'?'Hợp nấu, nấu nhanh hơn 25%':'',ban:id=>jobOf(id)==='bung'?'Hợp bưng bê':'',giao:id=>jobOf(id)==='bung'?'Hợp bưng bê':(farmOf(id).walk??1)>1.05?'Chân nhanh, giao cơm lẹ':''};
 const TEN={cho:['Đi chợ','Sáng nào cũng đi chợ mua thứ đang thiếu. Bạn đặt mức chi'],bep:['Đầu bếp',`Ở trong bếp nấu ăn, mỗi ngày tới ${NAUMAX} món`],ban:['Sắp bàn','Bàn ăn vơi thì lấy đồ trong kho bày đầy'],giao:['Giao cơm','Mang đồ ăn tới bé đang làm việc mà đói']};
 let daGhi=null;function dangKy(){const w=G.viec;if(!w?.dangKy||daGhi===w)return;daGhi=w;for(const v of V4)w.dangKy({id:v,n:TEN[v][0],nhom:'an',mo:TEN[v][1],cho:()=>1,mo_:()=>true,cam,hop:KHEN[v],lam:p=>lam(v,p),thoi,tin:()=>tin(v),bang:'chicho'})}

 let nhip=0;
 function tick(dt){dangKy();nhip-=dt;const goi=nhip<=0;if(goi)nhip=1.2;let coTui=false;
  for(const p of G.pets){if(p.laN>0)p.laN-=dt;if(p.laG>0)p.laG-=dt;const a=p.la;
   if(!a){/* viec.js bắt bé đói lả đứng nghỉ; bàn trống thì chính bé này phải đi lo cơm, không thì cả nhà kẹt */
    if(goi&&lamGio()&&V4.includes(cua(p))&&ranh(p)&&khoe(p)&&(p.s.s[0]<12&&!S().table.length||p.s.m==='house'&&!G.viec.trongNha))lam(cua(p),p);continue}
   if(a.v==='cho'&&a.b==='ve')coTui=true;
   if((a.t-=dt)<0||p.st==='grab'||p.st==='sleep'||['resto','market'].includes(p.s.m)||S().hd>=0||!coViec(p,a.v)){xong(p,5);continue}
   if(p.outing||p.duo)continue;
   if(a.v==='cho'&&a.b==='mua'){if((a.n-=dt)<=0){a.c=muaHang(p);if(!a.c){xong(p,30);G.go(p,'idle',1);continue}a.b='ve';coTui=true;G.SFX.coin?.();buoc(p);continue}}
   else if(a.v==='bep'&&a.b==='nau'){if(!bay(p)){xong(p,5);continue}if(p.st==='work'&&(a.n-=dt)<=0){nauXong(p,a);continue}}
   else if(a.v==='giao'&&a.b!=='di'){a.w+=dt;if((a.g=(a.g||0)-dt)<=0){a.g=1;const q=a.q;if(!nhanDuoc(q,p)){buoc(p);continue}
     if(a.b==='doi'){if(q.s.m==='house'?p.s.m!=='house'||p.s.r!==q.s.r:q.s.m!=='resto'&&(p.s.m!==q.s.m||!gan(p,q.x,q.y,95))){a.b='toi';buoc(p);continue}
      a.d=(a.d||0)+1;const r=(q.st==='idle'||q.st==='happy')&&!q.w&&!q.ask&&!q.tray&&!q.la&&!q.then;if(r||a.d>10){a.d=0;trao(p,a,r);continue}}
     else if(p.st==='move'&&p.s.m===q.s.m&&q.s.m!=='house'&&a.tx!=null&&Math.hypot(q.x-a.tx,q.y-a.ty)>70){buoc(p);continue}}
    if(a.b==='doi')continue}
   /* bị ngắt giữa chừng (vuốt ve, nói chuyện...) thì đứng yên một lúc rồi đi tiếp */
   if(p.st==='idle'){if((a.r+=dt)>2.5)buoc(p)}else a.r=0}
  if(!coTui&&S().an2?.tui?.length)cat()}
 function nauXong(p,a){const k=a.k,du=i=>con(i)-(A().de?DE:0);if(canCook(k,du)&&nauN().n<NAUMAX){for(const[i,n]of Object.entries(DISH[k].need))for(let j=0;j<n;j++)G.take(i);{const m=themLoi(p,1);G.stash(k,m);ghi('bep',m)}nauN().n++;G.say(p,'heart');G.gain(p,2,3);G.gain(p,3,-1);G.love(p,.5);if(Math.random()<.4)G.talk(p,`Xong món ${nho(FOOD[k][0])} rồi!`);G.save();G.ui()}xong(p,rnd(5,11)/toc(p));p.rw=p.hw=60;G.go(p,'happy',1.4)}

 /* ---------- Bảng Chi tiêu và bếp núc ---------- */
 const nut=(d,t,off,n)=>`<button class="buy alt" ${d} aria-label="${n}" ${off?'disabled':''}>${t}</button>`,buocSo=(L,v,d)=>d>0?L.find(x=>x>v)??v:[...L].reverse().find(x=>x<v)??v;
 const chinh=(k,t,m,v,L)=>`<div class="la-c"><p><strong>${t}</strong><br>${m}</p><div class="la-n">${nut(`data-la${k}="-1"`,'−',v<=L[0],`Giảm ${nho(t)}`)}<b>${v}${G.svg('coin')}</b>${nut(`data-la${k}="1"`,'+',v>=L[L.length-1],`Tăng ${nho(t)}`)}</div></div>`;
 const hinh=key=>{const[t,k]=key.split(':');return t==='p'?'phan'+k:t==='d'?'home':k};
 function ai(){return`<div class="la-ai">${V4.map(v=>{const L=ds(v);return`<div><span class="la-m" ${L[0]?`style="${G.face(L[0].id)}"`:''}>${L[0]?'':'?'}</span><p><strong>${TEN[v][0]}</strong><br>${L.length?L.map(p=>G.name(p.id)).join(', '):'Chưa giao ai'}</p></div>`}).join('')}</div>`}
 function lyDo(){const a=A(),h=hom();if(!a.chi)return'Mức chi đang là 0 nên bé không đi chợ.';if(h.c>=a.chi)return'Hôm nay đã chi hết mức.';if(S().coins<=a.giu)return`Bạn có ${S().coins} xu, chưa hơn số chừa lại nên bé không mua gì.`;if(!ds('cho').length)return'Giao một bé đi chợ thì bé sẽ tự mua mỗi sáng.';if(h.l>=LUOT)return'Hôm nay bé đi đủ hai chuyến rồi.';return gio()>=CLOSE-.6?'Chợ mở lại lúc 6 giờ sáng mai.':`Bé còn được tiêu ${Math.floor(quy())} xu hôm nay.`}
 function so(){const L=A().so,D=[...new Set(L.map(e=>e.d))].sort((a,b)=>b-a).slice(0,7);if(!D.length)return'<p>Chưa mua gì. Bé đi chợ về sẽ ghi vào đây.</p>';
  return D.map((d,i)=>{const E=L.filter(e=>e.d===d),c=E.reduce((a,e)=>a+e.c,0);return`<details class="la-so" ${i?'':'open'}><summary><span>${d===S().day?'Hôm nay':'Ngày '+d}</span><b>${c}${G.svg('coin')}</b></summary>${E.map(e=>`<div class="la-d">${G.svg(hinh(e.k))}<p>${ten(e.k)} × ${e.n}${e.st?'<small>Bé thích</small>':''}</p><span>${G.PETS[e.id]?G.name(e.id):''}</span><b>${e.c}</b></div>`).join('')}</details>`}).join('')}
 function view(v){if(v!=='chicho')return null;const a=A(),h=hom();
  return{t:'Đi chợ và bếp núc',h:`${ai()}<div class="acts"><button class="buy alt" data-v="viec">Giao việc, đổi bé</button></div><h3>Đi chợ</h3>${chinh('c','Mức chi mỗi ngày','Bé không bao giờ tiêu quá số này',a.chi,CHI)}${chinh('g','Luôn chừa lại','Còn chừng này xu là bé thôi mua',a.giu,GIU)}
   <div class="la-t"><p>Hôm nay đã chi <b>${h.c}/${a.chi}</b> xu</p><span class="prog"><b style="width:${a.chi?Math.min(100,h.c/a.chi*100):0}%"></b></span><p>${lyDo()}</p></div><p>Bé mua thứ đang thiếu trước: nguyên liệu, đồ ăn, hạt giống, phân. Còn dư mới mua theo ý thích, tối đa ${Math.floor(a.chi/4)} xu.</p>
   <h3>Đầu bếp</h3><div class="q-au"><p><strong>Để dành cho nhà hàng: ${a.de?'bật':'tắt'}</strong><br>${a.de?`Chừa lại ${DE} phần mỗi nguyên liệu, không nấu hết.`:'Có bao nhiêu nấu bấy nhiêu.'}</p><button class="buy alt" data-lade>${a.de?'Tắt':'Bật'}</button></div><p>${tin('bep')}. ${tin('ban')}.</p>
   <h3>Sổ chi tiêu</h3>${so()}`}}
 function click(D){const a=A();if(D.lac)a.chi=buocSo(CHI,a.chi,+D.lac);else if(D.lag)a.giu=buocSo(GIU,a.giu,+D.lag);else if('lade'in D)a.de=!a.de;else return false;for(const p of ds('cho'))if(!p.la)p.laN=0;G.SFX.pat?.();G.save();G.ui();G.redraw();return true}
 dangKy();
 return{tick,view,click,dangKy,thoi,tin,quy,dinhMua,lam,/** Đã có bé giữ việc này chưa; tuNau trong game.js nhường khi có đầu bếp. */co:v=>ds(v).length>0,reset(){dangDay=false;for(const p of G.pets){thoi(p);p.laN=p.laG=0}}}}
