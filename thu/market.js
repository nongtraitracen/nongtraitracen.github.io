// CHỢ: mở cả ngày. Chỉ bạn đi được, dẫn theo tối đa 3 bé. Hàng đổi mỗi ngày.
import {CROPS,TREES,ALL} from './crops.js?v=1225181537';
import {INGR,DISH,FOOD,DFAV} from './cook.js?v=1225181537';
import {FURN} from './furniture.js?v=1225181537';
export const OPEN=0,CLOSE=24,MAXGO=3; // giờ mở chợ trong game: cả ngày
const HELLO=['Đông vui ghê!','Mùi gì thơm quá!','Mình xách giỏ cho!','Đi chợ thích thật!','Nhìn kìa, nhiều đồ quá!'];
const seeded=n=>{let s=(n*48271+11)%2147483647||7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<4;i++)r();return r};
/** Lấy n món cho một ngày: đi lần lượt qua danh sách đã xáo, nên hôm sau khác hôm trước và món nào rồi cũng tới lượt. */
function turn(pool,n,day,salt){const a=deal(pool,n,day,salt),b=deal(pool,n,day-1,salt);if(a.length<pool.length&&a.every(x=>b.includes(x)))a[n-1]=pool.find(x=>!b.includes(x));return a}
function deal(pool,n,day,salt){const L=pool.length,k=Math.floor(day*n/L),deck=c=>{const r=seeded(c*97+salt),a=[...pool];for(let i=L-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const out=[],a=deck(k),b=deck(k+1);for(let i=day*n%L;i<L&&out.length<n;i++)out.push(a[i]);for(const x of b)if(out.length<n&&!out.includes(x))out.push(x);return out}
const FRESH=['apple','orange','peach','cherry','corn','pumpkin','strawberry'];
/** Món giảm giá trong ngày: mỗi ngày một quầy có một món rẻ hơn. */
const dealOf=day=>{const r=seeded(day*131+5);return{stall:turn(['food','grocer','seed','decor'],1,day,71)[0],at:r()}};
/** Hàng của một quầy trong ngày: [{key,n,price,old?,deal?,max,icon,say}]. key: 'loại:mã'. */
export function goods(day,id){
 let L;
 if(id==='food')L=[...turn(['bread','rice','noodle','cake','coffee'],2,day,1).map(k=>({key:'f:'+k,n:FOOD[k][0],price:FOOD[k][1],max:8,icon:k,say:`No +${FOOD[k][2]}${FOOD[k][3]?`, vui +${FOOD[k][3]}`:''}${FOOD[k][4]?`, sức +${FOOD[k][4]}`:''}`})),...turn(Object.keys(DISH).filter(k=>!DISH[k].hid),3,day,2).map(k=>({key:'f:'+k,n:FOOD[k][0],price:Math.round((FOOD[k][2]+FOOD[k][3]+FOOD[k][4])/3.4),max:1,icon:k,say:`Món nấu sẵn. No +${FOOD[k][2]}, vui +${FOOD[k][3]}`}))];
 else if(id==='grocer')L=[...turn(Object.keys(INGR),3,day,3).map(k=>({key:'i:'+k,n:INGR[k].n,price:INGR[k].price,max:16,icon:k,say:'Dùng để nấu ăn'})),...turn(FRESH,3,day,4).map(k=>({key:'i:'+k,n:ALL[k].n,price:Math.ceil(ALL[k].sell*1.4),max:8,icon:k,say:'Hàng tươi trong ngày'}))];
 else if(id==='seed')L=turn(['strawberry','corn','sunflower','pumpkin',...Object.keys(TREES)],3,day,5).map(k=>[k,CROPS[k]||TREES[k],TREES[k]?3:10]).map(([k,d,m])=>({key:'s:'+k,n:'Giống '+d.n.toLowerCase(),price:Math.max(1,Math.round(d.seed*.7)),old:d.seed,max:m,icon:k,say:TREES[k]?'Trồng ở Vườn cây':'Trồng ở Khu vườn'}));
 else L=turn(Object.keys(FURN).filter(k=>!FURN[k].mall),6,day,6).map(k=>({key:'d:'+k,n:FURN[k].n,price:Math.round(FURN[k].price*.7),old:FURN[k].price,max:1,icon:'home',say:'Bày trong nhà'}));
 const d=dealOf(day);if(d.stall===id){const g=L[d.at*L.length|0];g.old??=g.price;const k=g.key.split(':')[1];g.price=Math.max(1,g.key[0]==='i'&&ALL[k]?.sell||0,Math.round(g.price*.6)); // nông sản không rẻ hơn giá bán ở cửa hàng
  g.deal=true;L=[g,...L.filter(x=>x!==g)]}
 return L}

export function createMarket(G){
 let trip=null; // {ids,wish:{id:key},at}
 const hour=()=>G.S.t/60,isOpen=()=>hour()>=OPEN&&hour()<CLOSE,mine=()=>G.pets.filter(p=>p.s.m==='market');
 const sold=k=>{const m=G.S.mk;return m&&m.d===G.S.day?m.sold[k]||0:0};
 function start(ids){
  if(!isOpen()||trip)return false;ids=ids.slice(0,MAXGO).filter(i=>G.pets.some(p=>p.id===i&&p.st!=='grab'&&p.s.m!=='resto'&&!p.sk));trip={ids,wish:{},at:null,back:G.S.map,day:G.S.day};
  const all=['food','grocer'].flatMap(i=>goods(G.S.day,i)),e=G.OM.market.exit;
  ids.forEach((id,n)=>{const p=G.pets.find(p=>p.id===id);G.leaveJob(p);p.s.m='market';p.then=null;p.outing=false;p.z=p.vz=0;G.setXY(p.s,e.x+(n-1)*44,e.y+40);const mid=G.OM.market.front.reduce((a,f)=>[a[0]+f.x/4,a[1]+f.y/4],[0,0]);G.walk(p,mid[0]+(n-(ids.length-1)/2)*96,mid[1]+(n%2)*26,true,()=>G.go(p,'happy',1.5));
   const love=all.filter(g=>g.key==='f:'+G.PETS[id].fav||g.key==='f:'+DFAV[id]);trip.wish[id]=(love[0]||G.pick(all)).key});
  G.show('market');G.SFX.up();return true}
 function leave(msg){if(!trip)return;const ps=mine();trip=null;for(const p of ps){p.s.m='city';p.then=null;p.wish=null;p.since=0;const o=G.OM.city.hall;G.setXY(p.s,o.x+G.rnd(-60,60),o.y+G.rnd(34,60));G.go(p,'idle',.5);G.gain(p,2,10)}G.closeDlg();G.show('city');G.tip(msg||'Đi chợ về rồi');G.save()}
 /** Các bé theo bạn tới trước quầy, xong thì mở bảng mua. */
 function visit(i){if(!trip)return;const f=G.OM.market.front[i],s=G.OM.market.stalls[i];trip.at=s.id;mine().forEach((p,n)=>{if(p.st!=='grab')G.walk(p,f.x+(n-1)*46,f.y+(n%2)*12,true,()=>G.go(p,'happy',1.6))});G.open('stall:'+s.id)}
 function idle(p){const i=trip?.at?G.OM.market.stalls.findIndex(s=>s.id===trip.at):-1,f=i<0?null:G.OM.market.front[i],k=trip?.wish[p.id];
  if(k&&!p.wish&&Math.random()<.5){p.wish={k:k.split(':')[1],t:14,shop:true};return G.go(p,'idle',4)}
  if(Math.random()<.3)G.talk(p,G.pick(HELLO));if(Math.random()<.5)return G.go(p,Math.random()<.4?'happy':'idle',G.rnd(2,4));
  const[x,y]=f?[f.x+G.rnd(-80,80),f.y+G.rnd(-6,26)]:G.spot('market');G.walk(p,x,y,false)}
 function buy(key,id){const S=G.S,g=goods(S.day,id).find(g=>g.key===key);if(!g||!trip||S.coins<g.price||sold(key)>=g.max)return false;
  S.coins-=g.price;if(!S.mk||S.mk.d!==S.day)S.mk={d:S.day,sold:{}};S.mk.sold[key]=sold(key)+1;const[t,k]=key.split(':');
  const bag=t==='f'?S.food:t==='i'?S.store:t==='s'?S.seeds:S.furn;bag[k]=(bag[k]||0)+1;
  for(const p of mine())if(trip.wish[p.id]===key){delete trip.wish[p.id];p.wish=null;G.love(p,5);G.gain(p,2,22);G.say(p,'heart');G.talk(p,'Oa, cảm ơn bạn nhiều!');G.go(p,'happy',2.2);G.voice(p.id,'joy',true)}
  G.SFX.coin();G.save();return true}
 function tick(){if(trip&&trip.day!==G.S.day){trip.day=G.S.day;trip.wish={};G.tip('Sang ngày mới, chợ vừa đổi hàng')}}
 function hit(x,y){const M=G.OM.market,inn=o=>Math.abs(x-o.x)<o.w/2&&y<o.y+8&&y>o.y-o.h;if(inn(M.exit)){leave();return true}const i=M.stalls.findIndex(inn);if(i>=0){visit(i);return true}return false}
 return{isOpen,start,leave,idle,buy,tick,hit,sold,wants:key=>mine().filter(p=>trip?.wish[p.id]===key).map(p=>G.name(p.id)),get on(){return!!trip},reset(){trip=null}}}
