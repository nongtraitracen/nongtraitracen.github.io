// CHỢ: mở 6 giờ tới 11 giờ trong game. Chỉ bạn đi được, dẫn theo tối đa 3 bé. Hàng đổi mỗi ngày.
import {CROPS,TREES,ALL} from './crops.js';
import {INGR,DISH,FOOD,DFAV} from './cook.js';
import {FURN} from './furniture.js';
export const OPEN=6,CLOSE=11,MAXGO=3;
const HELLO=['Đông vui ghê!','Mùi gì thơm quá!','Mình xách giỏ cho!','Đi chợ thích thật!','Nhìn kìa, nhiều đồ quá!'];
/** Hàng của một quầy trong ngày: [{key,n,price,old?,max,icon,say}]. key: 'loại:mã'. */
export function goods(day,id){
 let s=(day*7919+id.length*131+id.charCodeAt(0)*17)%2147483647||7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5;i++)r();
 const some=(a,n)=>{a=[...a];const o=[];while(o.length<n&&a.length)o.push(a.splice(r()*a.length|0,1)[0]);return o};
 if(id==='food')return[...some(['bread','rice','noodle','cake','coffee'],4).map(k=>({key:'f:'+k,n:FOOD[k][0],price:FOOD[k][1],max:4,icon:k,say:`No +${FOOD[k][2]}${FOOD[k][3]?`, vui +${FOOD[k][3]}`:''}${FOOD[k][4]?`, sức +${FOOD[k][4]}`:''}`})),...some(Object.keys(DISH),2).map(k=>({key:'f:'+k,n:FOOD[k][0],price:Math.round((FOOD[k][2]+FOOD[k][3]+FOOD[k][4])/3.4),max:1,icon:k,say:`Món nấu sẵn. No +${FOOD[k][2]}, vui +${FOOD[k][3]}`}))];
 if(id==='grocer')return[...Object.keys(INGR).map(k=>({key:'i:'+k,n:INGR[k].n,price:INGR[k].price,max:6,icon:k,say:'Dùng để nấu ăn'})),...some(['apple','orange','peach','cherry','corn','pumpkin'],2).map(k=>({key:'i:'+k,n:ALL[k].n,price:Math.ceil(ALL[k].sell*1.4),max:3,icon:k,say:'Hàng tươi trong ngày'}))];
 if(id==='seed')return[...some(['strawberry','corn','sunflower','pumpkin'],3).map(k=>[k,CROPS[k],5]),...some(Object.keys(TREES),2).map(k=>[k,TREES[k],2])].map(([k,d,m])=>({key:'s:'+k,n:'Giống '+d.n.toLowerCase(),price:Math.max(1,Math.round(d.seed*.7)),old:d.seed,max:m,icon:k,say:TREES[k]?'Trồng ở Vườn cây':'Trồng ở Khu vườn'}));
 return some(Object.keys(FURN),4).map(k=>({key:'d:'+k,n:FURN[k].n,price:Math.round(FURN[k].price*.7),old:FURN[k].price,max:1,icon:'home',say:'Rẻ hơn 30%, bày trong nhà'}))}

export function createMarket(G){
 let trip=null; // {ids,wish:{id:key},at}
 const hour=()=>G.S.t/60,isOpen=()=>hour()>=OPEN&&hour()<CLOSE,mine=()=>G.pets.filter(p=>p.s.m==='market');
 const sold=k=>{const m=G.S.mk;return m&&m.d===G.S.day?m.sold[k]||0:0};
 function start(ids){
  if(!isOpen()||trip)return false;ids=ids.slice(0,MAXGO).filter(i=>G.pets.some(p=>p.id===i&&p.st!=='grab'));trip={ids,wish:{},at:null,back:G.S.map,day:G.S.day};
  const all=['food','grocer'].flatMap(i=>goods(G.S.day,i)),e=G.OM.market.exit;
  ids.forEach((id,n)=>{const p=G.pets.find(p=>p.id===id);G.leaveJob(p);p.s.m='market';p.then=null;p.outing=false;p.z=p.vz=0;G.setXY(p.s,e.x+(n-1)*44,e.y+40);const mid=G.OM.market.front.reduce((a,f)=>[a[0]+f.x/4,a[1]+f.y/4],[0,0]);G.walk(p,mid[0]+(n-(ids.length-1)/2)*96,mid[1]+(n%2)*26,true,()=>G.go(p,'happy',1.5));
   const love=all.filter(g=>g.key==='f:'+G.PETS[id].fav||g.key==='f:'+DFAV[id]);trip.wish[id]=(love[0]||G.pick(all)).key});
  G.show('market');G.SFX.up();return true}
 function leave(msg){if(!trip)return;const ps=mine();trip=null;for(const p of ps){p.s.m='farm';p.then=null;p.wish=null;p.since=0;const o=G.OM.farm.sign;G.setXY(p.s,o.x+G.rnd(-50,20),o.y+G.rnd(-6,10));G.go(p,'idle',.5);G.gain(p,2,10)}G.closeDlg();G.show('farm');G.tip(msg||'Đi chợ về rồi');G.save()}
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
 function tick(){if(trip&&(!isOpen()||trip.day!==G.S.day))leave('Chợ đóng cửa rồi, cả nhà về thôi')}
 function hit(x,y){const M=G.OM.market,inn=o=>Math.abs(x-o.x)<o.w/2&&y<o.y+8&&y>o.y-o.h;if(inn(M.exit)){leave();return true}const i=M.stalls.findIndex(inn);if(i>=0){visit(i);return true}return false}
 return{isOpen,start,leave,idle,buy,tick,hit,sold,wants:key=>mine().filter(p=>trip?.wish[p.id]===key).map(p=>G.name(p.id)),get on(){return!!trip},reset(){trip=null}}}
