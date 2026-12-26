// THÀNH PHỐ (artifact từ 26/12/2026): thế giới thứ hai, đi tới bằng xe bay TRACEN. Bố cục ở bo-cuc.js, hình ở các tệp cạnh đây.
// Toạ độ trong game = toạ độ bố cục + PX theo chiều ngang, nên không bao giờ trùng với nông trại (0..3200). the-gioi.js gọi sang đây khi x >= PX.
import {BC} from './bo-cuc.js?v=1226154955';
import {M as MAU} from './mau.js?v=1226154955';
import * as VE from './ve.js?v=1226154955';
import {veXe} from './xe-bay.js?v=1226154955';
import {NHA,veNha,denCasino} from './nha-moi.js?v=1226154955';
import {DO,veDo} from './do-vat.js?v=1226154955';
import {veCho,veChoDong,vatCho,duocCho,nangCho} from './cho-choi.js?v=1226154955';
import {taoSong} from './song-dong.js?v=1226154955';
export {BC};
export const PX=4000,BEN=BC.nha.find(n=>n.id==='ben'),DAU=BEN.dau,CUA=[PX+BEN.cua.x,BEN.cua.y],TOI=[PX+BC.vao.x,BC.vao.y];
const TAU=Math.PI*2,W=BC.w,H=BC.h,O=20,LX=W/O,LY=H/O,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,kep=(v,a,b)=>Math.max(a,Math.min(b,v));
/* đồ trang trí thêm, đặt bên lề đường cho khỏi vướng lối đi */
BC.vat.push(...[['bon',1465,838],['bon',1738,838],['bon',905,945],['bon',2335,945],['co',1278,700],['co',1850,700],['tuong',985,1235],['tuong',2170,1238],['bien',1714,1500],['nuoc',2245,508],['nuoc',1445,470],['thu',2380,1085],['xedap',1215,880],['xedap',2000,890],['xedap',2690,690]].map(([hinh,x,y])=>({hinh,x,y,k:1})));
const vatC=BC.cho.flatMap(o=>(vatCho(o)||[]).map(v=>({...v,x:v.x+o.x,y:v.y+o.y}))),NHAL=BC.nha.filter(n=>n.id!=='sap'); // sạp nông sản do kiem-xu.js vẽ
/** Tên trường giống bố cục thành phố cũ, các tệp khác đọc qua OM.city. */
const nha=id=>BC.nha.find(n=>n.id===id),oN=(id,w,h)=>({x:PX+nha(id).x,y:nha(id).y,w,h});
export const OMC={rest:oN('quan',300,262),hall:oN('cho',390,235),shops:[{x:-999,y:-999,w:1},oN('mall',220,280)],casino:oN('casino',214,262),buu:oN(BC.nha.find(n=>n.nha==='buu').id,220,240),lamps:BC.vat.filter(v=>v.hinh==='den').map(v=>({x:PX+v.x,y:v.y}))};
export const KHC=[PX+820,880,PX+2400,1420];

/* ---------- Đi lại ---------- */
let RA={};const luoi=new Uint8Array(LX*LY).fill(1); // 1 là bị chặn, giống LUOI của the-gioi.js
const trongE=(x,y,e,m=0)=>((x-e.x)/(e.rx+m))**2+((y-e.y)/(e.ry+m))**2<1,ganD=(x,y,d)=>{const a=d.x2-d.x1,b=d.y2-d.y1,t=kep(((x-d.x1)*a+(y-d.y1)*b)/(a*a+b*b||1),0,1);return Math.hypot(x-d.x1-a*t,(y-d.y1-b*t)*1.2)};
const coNha=n=>n.nha?{w:NHA[n.nha].w,ay:NHA[n.nha].h}:n.id==='quan'?{w:280,ay:230}:RA[n.hinh]||{w:n.w||190,ay:n.h||140},NUOC=VE.nuoc(BC)||[];
function duoc(x,y){if(!trongE(x,y,{...BC.tam,...BC.dao},-34))return false;if(BC.cau.some(d=>ganD(x,y,d)<d.w/2-4))return true;if(trongE(x,y,{...BC.tam,...BC.be},16))return false;
 for(const n of NUOC){if(n.rx){const r=Math.hypot((x-n.x)/n.rx,(y-n.y)/n.ry);if(Math.abs(r-1)*n.rx<n.w/2+10)return false}else if(ganD(x,y,n)<n.w/2+8)return false}
 for(const n of BC.nha){const w=coNha(n).w*(n.k||1)*.44;if(Math.abs(x-n.x)<w&&y<n.y+4&&y>n.y-58)return false}if(Math.abs(x-DAU.x)<130&&y<DAU.y+8&&y>DAU.y-50)return false;
 for(const h of BC.cho)if(trongE(x,y,h,4)&&!duocCho(h,x-h.x,y-h.y))return false;
 for(const v of BC.vat)if(v.hinh==='co'?[-120,120].some(d=>Math.hypot(x-v.x-d,(y-v.y)*2)<12):Math.hypot(x-v.x,(y-v.y)*2)<(/^cay|city5|xedap|tuong/.test(v.hinh)?24:/bon/.test(v.hinh)?40:/city8/.test(v.hinh)?34:/city10/.test(v.hinh)?0:12))return false;
 return!vatC.some(v=>Math.hypot(x-v.x,(y-v.y)*2)<(v.r??18))}
function lamLuoi(){const D=new Uint8Array(LX*LY);for(let j=0;j<LY;j++)for(let i=0;i<LX;i++)D[j*LX+i]=duoc(i*O+10,j*O+10)?1:0;
 /* chỉ giữ chỗ đi tới được từ bến */const s=(BC.vao.y/O|0)*LX+(BC.vao.x/O|0),q=[s];luoi.fill(1);if(D[s])luoi[s]=0;while(q.length){const k=q.pop();for(const d of[1,-1,LX,-LX]){const n=k+d;if(n>=0&&n<D.length&&D[n]&&luoi[n]&&Math.abs(n%LX-k%LX)<2){luoi[n]=0;q.push(n)}}}}
export const chan=(x,y)=>{const i=(x-PX)/O|0,j=y/O|0;return x<PX||i>=LX||j<0||j>=LY||!!luoi[j*LX+i]};
/** Đứng trên cầu ở hồ thì nhấc hình lên một đoạn. */
export const nang=(x,y)=>{if(x<PX)return 0;const o=BC.cho[0];return trongE(x-PX,y,o)?nangCho(o,x-PX-o.x,y-o.y)||0:0};
const ngoaiHo=(x,y)=>!trongE(x-PX,y,BC.cho[0],20);
export function choC(){const q=KHC;for(let i=0;i<80;i++){const x=q[0]+Math.random()*(q[2]-q[0]),y=q[1]+Math.random()*(q[3]-q[1]);if(!chan(x,y)&&ngoaiHo(x,y))return[x,y]}return[...TOI]}

/* ---------- Dựng ---------- */
const anh=d=>new Promise(r=>{const i=new Image;i.onload=()=>createImageBitmap(i).then(r,()=>r(i));i.onerror=()=>r(null);i.src=d}),tao=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return e};
let san=false,song=null,nen=null,nho=null,giu={};
export async function dungC(){try{const J=await(await fetch('pho/hinh.json')).json();await Promise.all(Object.entries(J).map(async([k,o])=>{const im=await anh(o.d);if(im)RA[k]={w:o.w,h:o.h,ax:o.ax,ay:o.ay,im}}))}catch(e){console.warn('hình thành phố',e)}lamLuoi();san=true}
/** Vẽ nền ngày hoặc đêm ra một ảnh lớn rồi cắt ô cho nhẹ. Gọi trước lúc vào thành phố (mất khoảng nửa giây). */
export function chuanBi(dem){if(!san||nen?.dem===dem)return;const e=tao(W,H),g=e.getContext('2d'),M=MAU[dem?'dem':'ngay'];VE.veNen(g,BC,M);for(const o of BC.cho){g.save();g.translate(o.x,o.y);veCho(g,o,{n:dem?1:0});g.restore()}
 const m=nen={dem,cv:e,L:null};giu={};song??=taoSong(BC,(x,y)=>!chan(x+PX,y));
 nho=tao(460,316);{const q=nho.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(e,0,0,460,316);q.scale(460/W,316/H);for(const o of[...NHAL,...BC.vat].sort((a,b)=>a.y-b.y))NHAL.includes(o)?veNhaO(q,o,0,null):veDoO(q,o,0)}
 const V=[];for(let y=0;y<H;y+=512)for(let x=0;x<W;x+=512){const w=Math.min(514,W-x),h=Math.min(514,H-y);V.push(createImageBitmap(e,x,y,w,h).then(b=>[x,y,w,h,b]))}
 Promise.all(V).then(L=>{const v=[[0,0,3,H],[W-3,0,3,H]].map(a=>createImageBitmap(e,...a));return Promise.all(v).then(me=>{m.L=L;m.me=me;if(m===nen){e.width=e.height=1}})}).catch(()=>{})}
/** Đợi ít hình rồi mới giữ: nhà và đồ vẽ bằng mã được vẽ một lần ra ảnh. */
const anhVe=(k,w,h,ve)=>giu[k]??=(()=>{const l=70,q=1.5,e=tao((w+l*2)*q,(h+l*2)*q),g=e.getContext('2d');g.scale(q,q);g.translate(w/2+l,h+l);ve(g);return{e,x:-w/2-l,y:-h-l,w:w+l*2,h:h+l*2}})(),datVe=(c,o,x,y,k=1)=>c.drawImage(o.e,x+o.x*k,y+o.y*k,o.w*k,o.h*k);
const toi=k=>giu['t'+k]??=(()=>{const o=RA[k],e=tao(o.im.width,o.im.height),g=e.getContext('2d');g.drawImage(o.im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='#1a2058';g.globalAlpha=.27;g.fillRect(0,0,e.width,e.height);return e})();
const dat=(c,k,x,y,s=1,t)=>{const o=nen.dem&&RA[k+'d']||RA[k];if(o)c.drawImage(nen.dem&&t?toi(k):o.im,x-o.ax*s,y-o.ay*s,o.w*s,o.h*s)};
function veNhaO(c,n,T,quan){const N=nen.dem?1:0;if(n.id==='quan')return quan?.(c,n.x,n.y,n.k);if(n.nha){datVe(c,anhVe('n'+n.nha,NHA[n.nha].w,NHA[n.nha].h,g=>veNha(g,n.nha,{n:N,mo:true})),n.x,n.y,n.k||1);if(N&&n.nha==='casino'){c.save();c.translate(n.x,n.y);c.scale(n.k||1,n.k||1);denCasino(c,T);c.restore()}}else if(n.hinh)dat(c,n.hinh,n.x,n.y,n.k||1);else{c.save();c.translate(n.x,n.y);VE.veVat(c,n.id,n,MAU[nen.dem?'dem':'ngay'],T);c.restore()}}
const DOI={city5:'dao',city8:'ghe'};
function veDoO(c,v,T){const k=DOI[v.hinh]||v.hinh,o=DO[k],N=nen.dem?1:0;if(!o)return dat(c,v.hinh,v.x,v.y,v.k||1,/^cay/.test(v.hinh));if(o.dong){c.save();c.translate(v.x,v.y);c.scale(v.k||1,v.k||1);veDo(c,k,{n:N,t:calm?0:T+v.x});c.restore()}else datVe(c,anhVe('d'+k,o.w,o.h,g=>veDo(g,k,{n:N,t:0})),v.x,v.y,v.k||1)}

/* ---------- Vẽ mỗi khung hình ---------- */
/** Mặt đất, nước, mây xa. X, Y: góc màn hình theo toạ độ game. */
export function datC(c,X,Y,w,h,T){const M=MAU[nen.dem?'dem':'ngay'],K={x:X-PX,y:Y,w,h},NT={n:nen.dem?1:0,t:calm?0:T};c.save();c.translate(PX,0);c.imageSmoothingQuality='low';c.fillStyle=M.nen1;c.fillRect(K.x,K.y,w,h);c.fillStyle=M.nen2;c.fillRect(K.x,H-2,w,h);
 if(nen.L){c.drawImage(nen.me[0],-1500,0,1502,H);c.drawImage(nen.me[1],W-2,0,1502,H);for(const[x,y,a,b,i]of nen.L)if(x<K.x+w&&x+a>K.x&&y<Y+h&&y+b>Y)c.drawImage(i,x,y,a,b)}else{c.drawImage(nen.cv,0,0,3,H,-1500,0,1502,H);c.drawImage(nen.cv,W-3,0,3,H,W-2,0,1502,H);c.drawImage(nen.cv,0,0)}
 if(song){c.save();c.beginPath();c.rect(K.x-50,K.y-50,w+100,h+100);c.ellipse(BC.tam.x,BC.tam.y+40,BC.dao.rx+40,BC.dao.ry+130,0,0,TAU);c.clip('evenodd');song.sau(c,K,NT);c.restore()}
 VE.veDong(c,BC,M,NT.t,K);for(const o of BC.cho)if(o.x+o.rx>K.x&&o.x-o.rx<K.x+w&&o.y+o.ry>K.y&&o.y-o.ry-120<K.y+h){c.save();c.translate(o.x,o.y);veChoDong(c,o,NT);c.restore()}c.restore()}
const trongXe=(c,f)=>()=>{c.save();c.translate(PX,0);f();c.restore()};
/** Nhà, cây, đồ và người dân: [y, hàm vẽ] để xếp chung với các bé. quan(c,x,y,k) vẽ nhà hàng theo tên, màu sơn; xe: có xe bay đậu. */
export function vatV(c,X,Y,w,h,T,{quan,xe}){const x0=X-PX,L=[],NT={n:nen.dem?1:0,t:calm?0:T},K={x:x0,y:Y,w,h},thay=(x,y,r=260)=>x>x0-r&&x<x0+w+r&&y>Y-40&&y<Y+h+r+80,t=calm?0:T,them=(y,f)=>L.push([y,trongXe(c,f)]);
 for(const n of NHAL)if(thay(n.x,n.y))them(n.y,()=>veNhaO(c,n,t,quan));for(const v of BC.vat)if(thay(v.x,v.y))them(v.y,()=>veDoO(c,v,T));for(const v of vatC)if(thay(v.x,v.y))them(v.y,()=>{c.save();c.translate(v.x,v.y);v.ve(c,NT);c.restore()});if(song)for(const v of song.vat(K))them(v.y,()=>v.ve(c,NT));
 if(xe)them(DAU.y+6,()=>veXeO(c,{x:DAU.x,y:DAU.y-6,bay:0,quay:-1},1,T));return L}
/** Đèn ban đêm: [x, y, bán kính] theo toạ độ game. */
export const denC=()=>[...BC.vat.filter(v=>v.hinh==='den').map(v=>[PX+v.x,v.y-86,110]),...BC.nha.filter(n=>n.hinh).map(n=>[PX+n.x,n.y-70,210]),[PX+nha('casino').x,nha('casino').y-20,190],[PX+BC.tam.x,BC.tam.y-40,240]];
export const trenC=(c,X,Y,w,h,T)=>{if(song){c.save();c.translate(PX,0);song.tren(c,{x:X-PX,y:Y,w,h},{n:nen.dem?1:0,t:calm?0:T});c.restore()}};
export const buocC=(dt,dem,p)=>{if(song&&!calm)song.buoc(dt,{n:dem,me:p?{x:p[0]-PX,y:p[1]}:{x:-999,y:-999}})};
/** Xe bay, dùng chung cho hai bến. o: {x,y,bay 0..1,n nghiêng,quay ±1}. */
export function veXeO(c,o,k,T,dem=nen?.dem){const M=MAU[dem?'dem':'ngay'];c.save();if(o.bay<.6){c.fillStyle=M.bong;c.globalAlpha=.8;c.beginPath();c.ellipse(o.x,o.y+66,110*k*(1-o.bay*.6),16*k*(1-o.bay*.6),0,0,TAU);c.fill();c.globalAlpha=1}c.translate(o.x,o.y+(calm?0:Math.sin(T*1.8)*6*(1-o.bay)));c.rotate(o.n||0);c.scale(k,k);veXe(c,{t:calm?0:T,n:dem?1:0,bay:o.bay,quay:o.quay||1});c.restore()}
/** Toà nhà nằm dưới điểm chạm. */
export const nhaTai=(x,y)=>[...BC.nha].sort((a,b)=>b.y-a.y).find(n=>{const u=x-PX,o=coNha(n),k=n.k||1;return n.id==='ben'?u>n.x-100&&u<DAU.x+150&&y<n.y+30&&y>n.y-170:Math.abs(u-n.x)<o.w*k*.45&&y<n.y+14&&y>n.y-o.ay*k*.95});
export const C_={get san(){return san},get nen(){return nen},get nho(){return nho},get song(){return song},luoi,MAU,W,H};
