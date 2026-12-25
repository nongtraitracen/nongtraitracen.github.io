// GỢI Ý CHO NGƯỜI LƯỜI: phối màu sẵn (son.js dùng), xếp đồ trong phòng (rooms.js dùng), xếp bàn quán (quan.js dùng TABLES).
import {FURN,WALLS,FLOORS,ROOMS} from './furniture.js?v=1225181537';
/** Phối màu sẵn: số màu theo thứ tự trong son.js. quan có thêm bộ bàn ghế ở cuối; phong là [tường, sàn] theo WALLS, FLOORS. */
export const MIXES={
 home:[['Cổ tích',1,3,4],['Biển xanh',2,1,7],['Đồng quê',0,2,2],['Nắng vàng',4,6,1],['Mộng mơ',5,4,6],['Tuyết trắng',7,7,3]],
 quan:[['Kẹo ngọt',1,5,3,1,2,'keo'],['Trà quán',6,3,7,2,1,'tra'],['Biển mát',3,0,2,3,4,'go'],['Hoàng gia',5,4,5,5,7,'sang'],['Nhà gỗ',0,3,6,6,1,'go'],['Nắng sớm',4,6,4,4,2,'']],
 phong:[['Kẹo ngọt',1,10],['Rừng xanh',6,8],['Đêm sao',11,11],['Hoàng gia',10,1],['Biển mát',2,3],['Nắng ấm',8,2],['Mộng mơ',7,6],['Tối giản',9,7]]};
/** Phong cách trọn phòng: màu và món thay cho món gốc cùng chỗ. */
const all=(ks,v)=>Object.fromEntries(ks.map(k=>[k,v])),RUG=['rugpink','rugblue','ruggreen','thamsao'],BEDS=['bedpink','bedblue','bedgreen'],SEAT=['armchair','readchair','ghedoc'];
export const THEMES=[
 {n:'Kẹo ngọt',w:1,f:10,m:{...all(SEAT,'gluoi'),...all(RUG,'rugpink'),...all(BEDS,'bedpink'),table:'tkeo',lamp:'dnam',painting:'dsao',bonsai:'teddy'}},
 {n:'Rừng xanh',w:6,f:8,m:{...all(SEAT,'gbap'),...all(RUG,'ruggreen'),...all(BEDS,'bedgreen'),table:'tgo',lamp:'dgiay',vase:'plant'}},
 {n:'Đêm sao',w:11,f:11,m:{...all(SEAT,'gtrung'),...all(RUG,'rugblue'),thamsao:'thamsao',...all(BEDS,'bedblue'),table:'tkinh',lamp:'dtrang',painting:'dsao'}},
 {n:'Hoàng gia',w:10,f:1,m:{...all(SEAT,'gnhung'),...all(RUG,'rugpink'),table:'tdao',vase:'bonsai'}}];
const EXTRA={hall:[{k:'lamp',x:-.44,z:8.6,wide:true}],kitchen:[{k:'lamp',x:-.93,z:9.4,wide:true}],game:[{k:'lamp',x:-.93,z:9.3,wide:true}],bath:[{k:'lamp',x:-.93,z:9.5,wide:true}],sun:[{k:'lamp',x:.95,z:8.4,wide:true}],lib:[{k:'vase',x:-.5,z:10.2,wide:true}],star:[{k:'vase',x:.93,z:10.2,wide:true}]};
const slots=kind=>[...ROOMS[kind].items,...(EXTRA[kind]||[])];
export const themeItems=(t,kind)=>slots(kind).map(o=>({...o,k:t.m[o.k]||o.k}));
/** Các món dùng thay cho nhau được. */
const LIKE=[['armchair','readchair','ghedoc','gluoi','gtrung','gbap','gnhung'],['sofa','cinemasofa','nemsao'],['table','tkeo','tkinh','tgo','tdao'],['lamp','dnam','dtrang','dgiay'],['plant','vase','bonsai','teddy','guitar','caucanh'],RUG,BEDS,['painting','clock','trophies','dsao','dartboard','pantry','giotreo'],['bookcase','kesach','wardrobe','teacabinet','gameshelf','aquarium','piano','kekhan','kehoa'],['dining','teatable','gametable','bandoc']];
const like=k=>LIKE.find(l=>l.includes(k))||[k],shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const FREE={floor:[[-.93,9.3],[.93,9.5],[-.36,10.1],[.38,10.1],[-.9,5.4],[.9,5.4]],wall:[[-.3,11],[.3,11],[.62,11],[-.62,11]]};
/** Xếp phòng bằng đồ đang có. here: đồ đang ở trong phòng, bag: kho {món: số}. Món trong phòng được ưu tiên; món thừa đặt vào chỗ trống, hết chỗ thì về kho. */
export function autoItems(kind,here,bag){
 const mine=here.map(o=>o.k),stock={...bag},take=k=>{const i=mine.indexOf(k);if(i>=0){mine.splice(i,1);return k}if(stock[k]>0){stock[k]--;return k}return null},out=[];
 for(const o of slots(kind)){const alt=shuf(like(o.k)),k=take(alt.find(a=>mine.includes(a))||'')||take(o.k)||take(alt.find(a=>stock[a]>0)||'');if(k)out.push({...o,k})}
 const hit=(x,z,wall)=>out.some(o=>!FURN[o.k].flat&&!!FURN[o.k].wall===wall&&Math.abs(o.x-x)<(wall?.24:.2)&&Math.abs(o.z-z)<1.3)||!wall&&kind==='hall'&&Math.abs(x)<.2;
 for(const k of[...mine]){const F=FURN[k];if(F.flat||k.startsWith('bed'))continue;const p=FREE[F.wall?'wall':'floor'].find(([x,z])=>!hit(x,z,!!F.wall));if(p)out.push({k,x:p[0],z:p[1]})}
 return out.slice(0,26)}
/** Số món còn thiếu để bày danh sách items, khi trong phòng có here và trong kho có bag. */
export function lack(items,here,bag){const h={...bag};for(const o of here)h[o.k]=(h[o.k]||0)+1;const L=[];for(const o of items)if(h[o.k]>0)h[o.k]--;else L.push(o.k);return L}
/** Vẽ một phòng nhìn thẳng, khung 560x380. */
export function roomPic(g,w,f,items){const W=560,H=380,b=225;g.fillStyle=w.a;g.fillRect(0,0,W,b);for(let x=0;x<W;x+=48){g.fillStyle=w.b;g.fillRect(x,0,24,b)}g.fillStyle='#8a4f2a';g.fillRect(0,0,W,14);
 g.fillStyle=w.wain;g.fillRect(0,b-56,W,56);g.fillStyle=w.wainPanel;for(let x=8;x<W;x+=46){g.beginPath();g.roundRect(x,b-47,36,32,4);g.fill()}g.fillStyle=w.trim;g.fillRect(0,b-62,W,8);g.fillStyle=w.base;g.fillRect(0,b-8,W,8);
 for(let i=-12;i<12;i++){g.fillStyle=f.c[(i+12)*7%4];g.beginPath();g.moveTo(W/2+i*34,b);g.lineTo(W/2+(i+1)*34,b);g.lineTo(W/2+(i+1)*74,H);g.lineTo(W/2+i*74,H);g.fill();g.strokeStyle=f.line;g.lineWidth=1.500;g.beginPath();g.moveTo(W/2+i*34,b);g.lineTo(W/2+i*74,H);g.stroke()}
 const L=items.filter(o=>FURN[o.k]).sort((p,q)=>!!FURN[q.k].flat-!!FURN[p.k].flat||q.z-p.z);for(const o of L){const F=FURN[o.k],d=Math.max(0,Math.min(1,(11-o.z)/6)),s=.62+d*.34;g.save();g.translate(W/2+Math.max(-1,Math.min(1,o.x))*(235+d*30),F.wall?b+38:b+8+d*122);g.scale(s,s);try{F.front(g,0,{calm:true,night:0})}catch{}g.restore()}}

/** Kiểu xếp bàn quán: hàm trả về chỗ mong muốn [x,y] (0..1 trong vùng đặt bàn) cho bàn i trên n bàn; doc là màn hình dọc. */
export const TABLES=[
 ['Thẳng hàng',(i,n,doc)=>{const c=doc?2:n<4?n:Math.ceil(n/2),r=Math.ceil(n/c),k=i%c,j=i/c|0,m=j===r-1&&n%c?n%c:c;return[(k+.5)/m,r<2?.5:.12+j/(r-1)*.88]}],
 ['Vòng tròn',(i,n)=>{const a=-Math.PI/2+i/n*Math.PI*2;return[.5+Math.cos(a)*.42,.52+Math.sin(a)*.48]}],
 ['Hai bên, chừa lối giữa',(i,n,doc)=>{const h=Math.ceil(n/2),s=i%2,j=i/2|0,e=doc||h<3?0:(j%2)*.2;return[s?1-.06-e:.06+e,h<2?.5:j/(h-1)]}],
 ['Xếp dày',(i,n,doc)=>{const c=doc?n>8?3:2:Math.ceil(n/(n>6?3:2)),r=Math.ceil(n/c),k=i%c,j=i/c|0,m=j===r-1&&n%c?n%c:c;return[(k+.5)/m,r<2?.5:j/(r-1)]}],
 ['So le',(i,n,doc)=>doc?[i%2?.86:.14,n<2?.5:i/(n-1)]:[(i+.5)/n,i%2?1:.12]]];
