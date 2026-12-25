// VIỆC VƯỜN CỦA CÁC BÉ: tự gieo cà rốt, tưới, hái, mang vào tủ lạnh. Muốn trồng loại khác thì hỏi bạn trước.
import {CROPS,TREES,ALL,plant,water,harvest,plantTree,waterTree,pick as pickTree,state} from './crops.js?v=1225180104';
const EAGER={calstone:1.1,hikari:0.5,gummy:1.4,dream:1,tamamo:1.3,opera:0.6,lappland:0.6,aris:1.5,malfoid:.6,phibi:1.3,nuonuo:.6,miku:.9,speaki:1.7,oguri:1.6,rice:1.5,haru:1.3,mambo:1.2,doto:1.2,exusiai:1,cafe:.9,koyuki:.9,agnes:.8,goldship:.7,staygold:.5}; // độ chăm vườn
const WANT={calstone:'corn',hikari:'sunflower',gummy:'pumpkin',dream:'sunflower',tamamo:'corn',opera:'sunflower',lappland:'pumpkin',aris:'strawberry',malfoid:'sunflower',phibi:'corn',nuonuo:'strawberry',miku:'corn',haru:'strawberry',mambo:'corn',doto:'strawberry',cafe:'sunflower',agnes:'corn',rice:'strawberry',oguri:'pumpkin',goldship:'corn',koyuki:'strawberry',exusiai:'sunflower',staygold:'corn',speaki:'pumpkin'};
const TWANT={calstone:'apple',hikari:'orange',gummy:'apple',dream:'peach',tamamo:'orange',opera:'cherry',lappland:'cherry',aris:'peach',malfoid:'apple',phibi:'peach',nuonuo:'cherry',miku:'orange',exusiai:'apple',haru:'cherry',oguri:'peach',rice:'cherry',speaki:'peach',cafe:'orange'};
const ASKT=30;

/** Trạng thái một ô: 'ripe' hái được, 'dry' cần tưới, 'empty' trống, null thì không có việc. */
export function chore(S,j){
 if(j.m==='garden'){const s=state(S.plots[j.i]);return s==='grow'?null:s}
 const t=S.trees[j.i],d=TREES[t.k];if(!d)return'empty';if(t.n>=d.max)return'ripe';return t.w?null:'dry'}

export function createChores(G){const say=m=>{if(G.S.map!=='resto')G.tip(m)}; // đang bán hàng thì không báo việc vườn
 let ask=null,box=null;
 const pos=j=>(j.m==='garden'?G.OM.garden.plots:G.OM.orchard.spots)?.[j.i],busy=(p,j)=>G.pets.some(q=>q!==p&&q.job&&q.job.m===j.m&&q.job.i===j.i);
 const cost=k=>G.S.seeds[k]>0?0:(CROPS[k]||TREES[k]).seed;
 /** Trả tiền hoặc dùng giống mua sẵn ở chợ. */
 function paySeed(k){const S=G.S;if(S.seeds[k]>0){S.seeds[k]--;return true}const c=cost(k);if(S.coins<c)return false;S.coins-=c;return true}
 function find(p){const S=G.S;if(S.help===false)return null;const L=[];
  const add=(m,n)=>{for(let i=0;i<n;i++){const j={m,i},w=chore(S,j);if(w&&!busy(p,j)&&!(w==='empty'&&m==='orchard'&&(ask||p.tcool>0)))L.push([j,({ripe:5,dry:4,empty:m==='garden'?2:.6})[w]*(p.s.m===m?2.5:1)])}};
  add('garden',S.plots.length);if(S.maps.includes('orchard'))add('orchard',S.trees.length);
  let s=L.reduce((a,q)=>a+q[1],0)*Math.random();for(const[j,w]of L)if((s-=w)<=0)return j;return null}
 /** Có nên đi làm vườn lúc này không. */
 const willing=(p,night)=>!(p.gcool>0)&&Math.min(...p.s.s)>38&&night<.5&&Math.random()<.34*(EAGER[p.id]??1);
 function start(p,j){
  if(p.s.m!==j.m)return G.travel(p,j.m,()=>{if(chore(G.S,j)&&!busy(p,j))start(p,j);else G.go(p,'idle',1)});
  const o=pos(j);if(!o)return G.go(p,'idle',1);const side=p.x<o.x?-1:1;
  G.walk(p,o.x+side*6,o.y+(j.m==='garden'?38:24),false,()=>{const w=chore(G.S,j);if(!w||busy(p,j))return G.go(p,'idle',1);
   p.job={...j,w,k:null};if(w==='empty')return choose(p);act(p)});p.job={...j,w:'walk'};p.wait=25}
 function act(p){const w=p.job.w;G.go(p,'work',(w==='ripe'?1.4:1.8)*G.slow(p));p.tool=w==='ripe'?'basket':w==='dry'?'can':p.job.k&&TREES[p.job.k]?'sapling':'seed'}
 function choose(p){const j=p.job,S=G.S,tree=j.m==='orchard';let k=tree?TWANT[p.id]||G.pick(Object.keys(TREES)):Math.random()<.45?'carrot':Math.random()<.6?WANT[p.id]:G.pick(Object.keys(CROPS));
  if(k==='carrot'){j.k=k;return act(p)}
  if(ask||p.acool>0||!G.S.pets.length||S.coins<cost(k)){if(tree){p.tcool=90;return drop(p)}j.k='carrot';return act(p)}
  ask={p,k,t:ASKT};G.go(p,'idle',ASKT+2);p.job=j;p.ask=true;G.talk(p,`Cho mình trồng ${ALL[k].n.toLowerCase()} nhé?`,ASKT);show()}
 const drop=p=>{p.job=null;p.ask=false;p.lineT=0;G.go(p,'idle',1)};
 function answer(yes){const a=ask;if(!a)return;ask=null;show();const{p,k}=a,j=p.job;p.ask=false;p.lineT=0;if(!j||!G.pets.includes(p)||p.st!=='idle')return;
  if(yes&&!paySeed(k)){say('Không đủ xu mua giống');yes=false}
  if(yes){j.k=k;j.paid=true;G.talk(p,G.pick(['Cảm ơn nha!','Mình sẽ chăm thật kỹ!','Yay, để mình trồng!']));G.gain(p,2,8);G.save();return act(p)}
  p.acool=70;if(j.m==='orchard'){p.tcool=120;G.talk(p,'Để lần khác vậy.');return drop(p)}
  G.talk(p,'Vậy mình trồng cà rốt nhé.');j.k='carrot';act(p)}
 /** Làm xong động tác: áp luật thật vào ô đất. */
 function finish(p){const j=p.job,S=G.S,o=j&&pos(j);p.tool=null;if(!j||!o||chore(S,j)!==j.w){if(j?.paid)S.seeds[j.k]=(S.seeds[j.k]||0)+1;return drop(p)}
  const g=j.m==='garden',see=G.S.map===j.m;
  if(j.w==='empty'){g?plant(S.plots[j.i],j.k):plantTree(S.trees[j.i],j.k);if(see)G.SFX.dig()}
  else if(j.w==='dry'){g?water(S.plots[j.i]):waterTree(S.trees[j.i]);G.drops(o,j.m)}
  else{const r=g?harvest(S.plots[j.i]):pickTree(S.trees[j.i]);if(r.n){const c=p.s.c;if(c&&c[0]!==r.k)G.stash(c[0],c[1]);p.s.c=[r.k,r.n+(c&&c[0]===r.k?c[1]:0)];for(let i=0;i<r.n;i++)G.fx({m:j.m,k:r.k,x:o.x+G.rnd(-16,16),y:o.y-20-i*8,vx:0,vy:-60,l:.9,s:34});if(see)G.SFX.up()}}
  G.gain(p,2,5);G.gain(p,3,-1.5);G.love(p,1);p.gcool=G.rnd(8,24);p.job=null;if(p.st==='work')G.go(p,'happy',1.1);G.save()}
 /** Mang nông sản đang ôm về nhà, cất vào tủ lạnh. */
 const carry=p=>G.goHouse(p,'kitchen');
 function unload(p){const c=p.s.c;if(!c)return;p.s.c=null;G.stash(c[0],c[1]);say(`${G.name(p.id)} cất ${c[1]} ${ALL[c[0]].n.toLowerCase()} vào ${c[0]==='sunflower'?'kho':'tủ lạnh'}`);G.save()}
 function show(){if(!box){box=document.createElement('section');box.id='ask';box.setAttribute('role','status');G.root.append(box);box.onclick=e=>{const b=e.target.closest('button');if(b)answer('yes'in b.dataset)}}
  box.hidden=!ask;if(!ask){box.innerHTML='';return}const c=cost(ask.k),n=ALL[ask.k].n;
  box.innerHTML=`<span class="ask-f" style="background-image:url(pets/${ask.p.id}-face.webp)"></span><p><strong>${G.name(ask.p.id)} muốn trồng ${n.toLowerCase()}</strong><br>${c?`Tiền giống ${c} xu, bạn có ${G.S.coins}`:'Dùng giống có sẵn, không tốn xu'}</p>${G.svg(ask.k)}<button class="buy" data-yes>Đồng ý</button><button class="buy alt" data-no>Để sau</button><i class="ask-t"><b></b></i>`}
 function tick(dt){for(const p of G.pets){if(p.gcool>0)p.gcool-=dt;if(p.acool>0)p.acool-=dt;if(p.tcool>0)p.tcool-=dt}
  if(ask){const p=ask.p;if(!G.pets.includes(p)||!p.job||!p.ask||p.st!=='idle'){const q=ask.p;q.ask=false;q.lineT=0;if(q.st!=='work')q.job=null;ask=null;return show()}
   ask.t-=dt;const b=box.querySelector('b');if(b)b.style.width=Math.max(0,ask.t/ASKT*100)+'%';if(ask.t<=0)answer(false)}}
 return{find,willing,start,finish,carry,unload,tick,answer,cost,paySeed,reset(){ask=null;if(box)show()},get asking(){return ask}}}
