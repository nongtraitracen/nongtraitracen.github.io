// VẾT BẨN trên sàn. vet(g,k) vẽ một vết nhìn từ trên xuống, tâm (0,0), rộng khoảng 80. Trong quán: quan.js (mess). Trong nhà: S.rooms[id].ban=[{x,z,k,t}], toạ độ như đồ đạc.
import {FURN} from './furniture.js?v=1226154955';
const TAU=6.2832,el=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const KIND=[['#5d3a1e','#93633a','#c99a68'],['#a8321f','#dc5a38','#ffa27c'],['#4a3626','#6f5540','#957a60'],['#4d8a3c','#86bd58','#c5e596']]; // trà đổ, sốt, bùn, sinh tố
export const KINDS=KIND.length;
export function vet(g,k=0){const[a,b,c]=KIND[k%KINDS];
 if(k===2){for(const[x,y,r]of[[-24,12,.3],[2,-12,.1],[27,10,.4]]){g.save();g.translate(x,y);g.rotate(r);el(g,0,0,12,16,a);el(g,0,-1,9.5,13,b);el(g,0,5,4,8,a);g.restore()}for(const[x,y]of[[-6,20],[14,22],[-34,-10],[38,-12]])el(g,x,y,3.500,3,b);return}
 const P=[[0,0,27,20],[-21,7,15,12],[20,-8,16,12],[8,14,16,10],[-10,-13,14,10]];for(const[x,y,p,q]of P)el(g,x,y,p+2.500,q+2.500,a);for(const[x,y,p,q]of P)el(g,x,y,p,q,b);
 for(const[x,y,q]of[[-41,-6,5],[40,8,6],[30,20,3.500],[-32,21,4],[4,-28,4]]){el(g,x,y,q+1.500,q+1.500,a);el(g,x,y,q,q,b)}el(g,-8,-6,11,5,c,-.3);el(g,14,-10,5,2.500,c,-.2)}

const CAP=4,WAIT=70; // tối đa mỗi phòng; các bé chờ bạn bao lâu rồi mới tự lau (giây)
export const fixVet=S=>{for(const id in S.rooms){const r=S.rooms[id];r.ban=(r.ban||[]).filter(o=>Number.isFinite(o?.x)&&Number.isFinite(o.z)).slice(0,CAP).map(({x,z,k,t})=>({x,z,k:k||0,t:t||0}))}};
export function createVet(G){
 const of=id=>G.S.rooms[id]?.ban||[],inn=id=>G.pets.filter(p=>p.s.m==='house'&&p.s.r===id),free=p=>p.st==='idle'&&!p.outing&&!p.duo&&!p.s.c&&!G.hid(p.id)&&p.s.s[3]>20;
 /** Thêm một vết vào phòng, tránh nằm khuất sau đồ đạc. */
 function add(id){const r=G.S.rooms[id];if(!r)return;r.ban??=[];if(r.ban.length>=CAP)return;for(let i=0;i<14;i++){const x=G.rnd(-.62,.62),z=G.rnd(5,8.8);if(r.items.some(o=>!FURN[o.k].flat&&!FURN[o.k].wall&&Math.abs(o.x-x)<.26&&z>o.z-.9&&z<o.z+1.6)||r.ban.some(o=>Math.abs(o.x-x)<.2&&Math.abs(o.z-z)<.8))continue;const o={x,z,k:Math.random()*KINDS|0,t:0};r.ban.push(o);return o}}
 const del=(id,o)=>{const r=G.S.rooms[id];r.ban=r.ban.filter(q=>q!==o)};
 function tick(dt){for(const p of G.pets){if(p.s.m!=='house'||p.st==='sleep')continue;p.vb=(p.vb??G.rnd(50,150))-dt*(p.s.s[1]<45?2:1);if(p.vb<0){p.vb=G.rnd(90,190);add(p.s.r)}}
  for(const id in G.S.rooms){const L=of(id);if(!L.length)continue;for(const o of L){o.t+=dt;if(o.by&&(o.bt-=dt)<0)o.by=null}if(L.some(o=>o.by))continue;const o=L.find(o=>o.t>WAIT*(G.don?.coNha?.()?3:1));/* có bé dọn nhà thì để phần bé ấy */if(!o)continue;const p=inn(id).find(p=>free(p)&&!G.viec?.giu?.(p));if(!p)continue;
   o.by=p.id;o.bt=14;const done=()=>{if(!of(id).includes(o)||p.s.r!==id||p.s.m!=='house')return;p.st==='idle'&&G.go(p,'work',1.6);del(id,o);G.gain(p,2,3)};
   if(G.house.hall&&G.room===id){G.talk(p,G.pick(['Để mình lau cho!','Ai làm đổ thế này?','Lau cái là sạch liền!']));G.house.errand(p.id,o,done)}else done()}}
 /** Bạn chạm vào vết bẩn trong phòng đang xem. */
 function wipe(o){const id=G.room;if(!of(id).includes(o))return;del(id,o);G.SFX.splash();G.S.coins++;G.cap?.them?.(1,'nha');/* chỉ khi bạn tự lau */for(const p of inn(id)){G.cheer(p,2);if(p.st==='idle'&&Math.random()<.5)G.go(p,'happy',1.6)}const n=of(id).length;G.tip(n?`Sạch rồi, được 1 xu. Còn ${n} vết nữa`:'Sạch bong! Được 1 xu');G.save();G.ui()}
 return{tick,wipe,add,of,/** Xoá vết o ở phòng id (don-dep.js gọi khi bé dọn nhà lau xong). */xoa:del,count:id=>of(id).length,dirt:p=>p.s.m==='house'?1+.15*of(p.s.r).length:1}}
