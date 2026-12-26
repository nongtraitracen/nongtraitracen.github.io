// CÁC BÉ CHƠI VỚI NHAU: điểm thân, trò chuyện, đuổi bắt, chia đồ ăn, dỗ dành, cảnh riêng của những cặp có quan hệ.
// Kèm món muốn ăn và ảnh/GIF hiện trong bong bóng chat.
import {known} from './quan-them.js?v=1226154955';
import {BONDS,CHAT,REPLY,COMFORT} from './bonds.js?v=1226154955';
import {FOOD,RAW,DFAV} from './cook.js?v=1226154955';
import {farmOf} from './noi-tai.js?v=1226154955';
import {createNoiTai} from './noi-tai-chay.js?v=1226154955';
import {PICS} from './chat/list.js?v=1226154955';
export const keyOf=(a,b)=>a<b?a+'|'+b:b+'|'+a;
const STEP=[0,20,50,100,180,300]; // điểm thân cần cho 0..5 tim
export function createSocial(G){
 let next=6,duo=null;const imgs=new Map;
 const pts=(a,b)=>G.S.fr[keyOf(a,b)]??BONDS[keyOf(a,b)]?.start??0,hearts=(a,b)=>{const v=pts(a,b);let i=0;while(i<5&&v>=STEP[i+1])i++;return i};
 const add=(a,b,n)=>{const h=hearts(a,b);G.S.fr[keyOf(a,b)]=pts(a,b)+n*Math.max(farmOf(a).ketban??1,farmOf(b).ketban??1)/* thẻ mau kết bạn */;if(hearts(a,b)>h)G.tip(`${G.name(a)} và ${G.name(b)} thân nhau hơn rồi`)};
 const nt=createNoiTai(G,hearts);
 /** Bạn thân nhất của một bé trong đàn: {id,h,t} hoặc null. */
 const best=id=>G.pets.filter(p=>p.id!==id).map(p=>({id:p.id,v:pts(id,p.id),h:hearts(id,p.id),t:BONDS[keyOf(id,p.id)]?.t})).filter(o=>o.v>0).sort((a,b)=>b.v-a.v)[0]||null;
 const free=p=>p.st==='idle'&&!p.sk&&!p.job&&!p.ask&&!p.outing&&!p.s.c&&!['market','resto'].includes(p.s.m)&&!G.hid(p.id);
 const place=p=>p.s.m+'/'+(p.s.m==='house'?p.s.r:'');
 function start(){const L=G.pets.filter(free),C=[];
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(place(L[i])===place(L[j]))C.push([L[i],L[j],1+hearts(L[i].id,L[j].id)*.6+(BONDS[keyOf(L[i].id,L[j].id)]?3:0)]);
  let s=C.reduce((a,c)=>a+c[2],0)*Math.random();const c=C.find(c=>(s-=c[2])<=0);if(!c)return false;let[p,q]=Math.random()<.5?[c[0],c[1]]:[c[1],c[0]];
  const B=BONDS[keyOf(p.id,q.id)],home=p.s.m==='house';if(p.s.s[2]<45&&q.s.s[2]>=45)[p,q]=[q,p];
  const food=Object.keys(RAW).find(k=>G.S.store[k]>0),kind=q.s.s[2]<45?'comfort':B&&Math.random()<.45?'scene':G.pick(['chat','chat',home?'chat':'chase',food?'share':'chat','dance']);
  return run(p,q,kind,food)}
 function run(p,q,kind,food){const B=BONDS[keyOf(p.id,q.id)];duo={p,q,t:0,i:0,kind,go:false,left:26,S:[]};q.wait=Math.max(q.wait,14);p.duo=q.duo=true;
  const say=(w,s,d=2.5)=>duo.S.push([d,()=>{G.talk(w,s,d-.15);G.go(w,'happy',d);const o=w===p?q:p;if(o.st!=='happy')G.go(o,'idle',d+1)}]),heart=()=>duo.S.push([.6,()=>{G.say(p,'heart');G.say(q,'heart')}]);
  if(kind==='scene')for(const[id,s]of G.pick(B.scenes))say(id===p.id?p:q,s,2.7);
  else if(kind==='comfort'){say(p,G.pick(COMFORT[p.id]||['Đừng buồn nha!']));duo.S.push([1.2,()=>{G.go(p,'pat',1.2);G.go(q,'pat',1.2);G.gain(q,2,18)}]);say(q,'Cảm ơn bạn nhiều!')}
  else if(kind==='share'){say(p,'Mình chia cho bạn nè!',2);duo.S.push([2,()=>{if(G.S.store[food]>0){G.S.store[food]--;for(const w of[p,q]){w.eat=food;G.go(w,'eat',2);G.gain(w,0,RAW[food]/2)}}}]);say(q,'Ngon quá đi!',2)}
  else if(kind==='chase'){say(p,'Đuổi kịp mình không?',1.6);for(let i=0;i<3;i++)duo.S.push([2.6,()=>{const[x,y]=G.spot(p.s.m);G.walk(p,x,y,true);setTimeout(()=>{if(duo&&duo.p===p)G.walk(q,x+(q.x<x?-46:46),y+4,true)},260)}]);say(q,'Bắt được rồi nhé!',2)}
  else if(kind==='dance'){duo.S.push([.2,()=>G.talk(p,'Nhảy cùng mình nào!',2)]);for(let i=0;i<3;i++)duo.S.push([1.4,()=>{G.go(p,'happy',1.5);G.go(q,'happy',1.5);G.note(i%2?p:q)}])}
  else{say(p,G.pick(CHAT[p.id]||['Chào bạn!']));say(q,G.pick(REPLY[q.id]||['Chào nha!']))}
  heart();const d=duo;G.meet(p,q,()=>{if(duo===d)d.go=true});return true}
 function stop(){if(!duo)return;const{p,q}=duo;p.duo=q.duo=false;for(const w of[p,q])if(w.st==='happy'||w.st==='idle')w.wait=Math.min(w.wait,1.5);duo=null;next=G.rnd(7,16)}
 function tickDuo(dt){const d=duo,{p,q}=d;d.left-=dt;if(!G.pets.includes(p)||!G.pets.includes(q)||place(p)!==place(q)||[p,q].some(w=>['grab','sleep','bath','work'].includes(w.st)||w.outing)||d.left<0)return stop();
  if(!d.go)return;d.t-=dt;if(d.t>0)return;const s=d.S[d.i++];if(!s){const n=d.kind==='scene'?6:4;add(p.id,q.id,n);for(const w of[p,q]){G.gain(w,2,9);G.cheer(w,5)}return stop()}d.t=s[0];s[1]()}

 /* ---------- Muốn ăn gì ---------- */
 const has=k=>(G.S.food[k]||0)+(RAW[k]?G.S.store[k]||0:0)>0;
 function wish(p){const r=Math.random(),got=Object.keys(FOOD).filter(has),me=DFAV[p.id],k=r<.4?(me&&known(G.S,me)?me:G.PETS[p.id].fav):r<.7?G.PETS[p.id].fav:got.length?G.pick(got):G.PETS[p.id].fav;p.wish={k,t:38}}
 function tickWish(p,dt){if(p.wish){if((p.wish.t-=dt)<=0)p.wish=null;return}if(p.st==='sleep'||p.s.m==='market'||p.s.m==='resto'||p.sk||p.duo||p.ask)return;if(p.s.s[0]<66&&Math.random()<dt/(p.s.s[0]<40?14:34))wish(p)}

 /* ---------- Ảnh và GIF ---------- */
 const mood=p=>{const s=p.s.s;return p.st==='sleep'?'ngu':s[0]<35?'doi':s[1]<35?'ban':s[2]<35?'buon':s[3]<30?'met':p.st==='eat'?'an':'vui'};
 function tickPic(p,dt){if(p.pic){if((p.pic.t-=dt)<=0)p.pic=null;return}if(!PICS.length||p.ask||p.wish||p.lineT>0||Math.random()>dt/28)return;const m=mood(p),L=PICS.filter(c=>(c.id===p.id||c.id==='all')&&(c.mood===m||c.mood==='chung'));if(L.length)p.pic={f:G.pick(L).f,t:5}}
 /** Đặt ảnh lên đầu các bé. head(p) trả về [x,y] theo px của khung, hoặc null nếu không thấy bé. */
 function place2(head){for(const p of G.pets){let e=imgs.get(p.id);const h=p.pic&&head(p);if(!h){if(e)e.hidden=true;continue}
  if(!e){e=document.createElement('div');e.className='chat-pic';e.append(new Image);G.root.append(e);imgs.set(p.id,e)}const i=e.firstChild,u='chat/'+p.pic.f;if(i.dataset.u!==u){i.dataset.u=u;i.alt='';i.src=u}e.hidden=false;e.style.transform=`translate(${Math.round(h[0])}px,${Math.round(h[1])}px)`}}
 function tick(dt){nt.tick(dt);for(const p of G.pets){tickWish(p,dt);tickPic(p,dt)}if(duo)tickDuo(dt);else if((next-=dt)<=0){next=start()?20:4}}
 return{tick,best,hearts,pts,run,pics:place2,has,reset(){nt.reset();duo=null;next=6;for(const e of imgs.values())e.hidden=true},get duo(){return duo}}}
