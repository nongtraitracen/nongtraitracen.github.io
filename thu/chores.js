// VIỆC VƯỜN CỦA CÁC BÉ: gieo hạt đang có, tưới, nhổ cỏ, bắt sâu, cuốc, hái, mang vào tủ lạnh. Ai làm, lúc nào làm do viec.js quyết.
// Bạn ra lệnh trồng giống nào (S.trong, bảng ở nong.js) thì mọi bé chỉ trồng giống đó, không hỏi.
// Không có lệnh: bé được giao việc (j.giao) tự chọn hạt trong kho; bé qua phụ chỉ tự gieo cà rốt, muốn trồng loại khác thì hỏi bạn trước.
import {TREES,ALL,plant,harvest,care,plantTree,waterTree,pick as pickTree,state} from './crops.js?v=1226154955';
import {RAW} from './cook.js?v=1226154955';
const EAGER={miyabi:1.3,ellen:.9,calstone:1.1,hikari:0.5,gummy:1.4,dream:1,tamamo:1.3,opera:0.6,lappland:0.6,aris:1.5,malfoid:.6,phibi:1.3,nuonuo:.6,miku:.9,speaki:1.7,oguri:1.6,rice:1.5,haru:1.3,mambo:1.2,doto:1.2,exusiai:1,cafe:.9,koyuki:.9,agnes:.8,goldship:.7,staygold:.5}; // độ chăm vườn
const WANT={miyabi:'watermelon',ellen:'strawberry',calstone:'corn',hikari:'sunflower',gummy:'pumpkin',dream:'sunflower',tamamo:'corn',opera:'sunflower',lappland:'pumpkin',aris:'strawberry',malfoid:'sunflower',phibi:'corn',nuonuo:'strawberry',miku:'corn',haru:'strawberry',mambo:'corn',doto:'strawberry',cafe:'sunflower',agnes:'corn',rice:'strawberry',oguri:'pumpkin',goldship:'corn',koyuki:'strawberry',exusiai:'sunflower',staygold:'corn',speaki:'pumpkin'};
const TWANT={miyabi:'peach',ellen:'orange',calstone:'apple',hikari:'orange',gummy:'apple',dream:'peach',tamamo:'orange',opera:'cherry',lappland:'cherry',aris:'peach',malfoid:'apple',phibi:'peach',nuonuo:'cherry',miku:'orange',exusiai:'apple',haru:'cherry',oguri:'peach',rice:'cherry',speaki:'peach',cafe:'orange'};
export const eager=id=>EAGER[id]??1;
const ASKT=30,OM=24; // OM: ôm đủ chừng này nông sản thì mang về kho

/** Trạng thái một ô: 'ripe' hái được, 'dry' cần tưới, 'weed' có cỏ, 'bug' có sâu, 'dead' cần cuốc, 'empty' trống, null thì không có việc. */
export function chore(S,j){
 if(j.m==='garden'){const s=state(S.plots[j.i]);return s==='grow'?null:s}
 const t=S.trees[j.i],d=TREES[t.k];if(!d)return'empty';if(t.n>=d.max)return'ripe';return t.w?null:'dry'}

export function createChores(G){const cham=p=>G.viec?.cham?.(p)??G.slow(p);const say=m=>{if(G.S.map!=='resto')G.tip(m)}; // đang bán hàng thì không báo việc vườn
 let ask=null,box=null,hetT=60,cat={},catT=0;const catN=new Set;
 const pos=j=>{const L=j.m==='garden'?G.OM.garden.plots:G.OM.orchard.spots;return L?.[j.i%L.length]},/* hố thứ 7 trở đi chỉ có trong màn Vườn, trên bản đồ thì bé đứng ở gốc cây sẵn có */busy=(p,j)=>G.pets.some(q=>q!==p&&q.job&&q.job.m===j.m&&q.job.i===j.i);
 /** Lấy một hạt trong kho, hết thì thôi. */
 function paySeed(k){const S=G.S;if(!(S.seeds[k]>0))return false;S.seeds[k]--;return true}
 /** Tìm một việc; o.m chỉ tìm ở khu đó, o.giao là bé được giao việc, o.w chỉ tìm loại việc này. */
 function find(p,o={}){const S=G.S;if(S.help===false&&!o.giao)return null;const L=[],het={garden:!G.nong.hatBe('garden').length,orchard:!G.nong.hatBe('orchard').length};
  if(o.m!=='orchard'&&het.garden&&hetT<=0&&S.plots.filter(p=>state(p)==='empty').length>5){hetT=400;const L=G.nong.lenh('garden');say(`Hết ${L.length?'hạt '+L.map(k=>ALL[k].n.toLowerCase()).join(', '):'hạt giống'} rồi. Mua thêm ở quầy Hạt giống trong chợ nhé`)}
  const add=(m,n)=>{for(let i=0;i<n;i++){const j={m,i,giao:!!o.giao},w=chore(S,j);if(!w||o.w&&w!==o.w||busy(p,j)||w==='empty'&&(het[m]||m==='orchard'&&!o.giao&&!G.nong.lenh(m).length&&(ask||p.tcool>0)))continue;const q=o.giao&&pos(j);
   L.push([j,({ripe:5,dry:4,weed:4.5,bug:4.5,dead:3,empty:m==='garden'?2:o.giao?2:.6})[w]*(p.s.m===m?2.5:1),q&&p.s.m===m?Math.max(Math.hypot(q.x-p.x,q.y-p.y),p.oCu?.m===m?G.ruong?.xa(m,p.oCu.i,i)||0:0):0])}};
  if(o.m!=='orchard')add('garden',S.plots.length);if(o.m!=='garden'&&S.maps.includes('orchard'))add('orchard',S.trees.length);
  /* bé chuyên việc: làm gọn ô gần nhất trước, việc gấp thì chịu đi xa hơn */
  if(o.giao)return L.length?L.reduce((a,q)=>{const d=(q[2]+30)*(.8+Math.random()*.4)/Math.sqrt(q[1]);return d<a[1]?[q[0],d]:a},[null,1e9])[0]:null;
  let s=L.reduce((a,q)=>a+q[1],0)*Math.random();for(const[j,w]of L)if((s-=w)<=0)return j;return null}
 /** Một việc vườn cho viec.js: đang ôm giỏ thì hái cho đầy rồi mang về. false là khu m chưa có gì làm. */
 function lam(p,m,giao){const c=p.s.c;if(c){const j=giao&&c[1]<OM&&find(p,{m,giao,w:'ripe'});if(!j)carry(p);else start(p,j);return true}const j=find(p,{m,giao});if(!j)return false;start(p,j);return true}
 const can=(m,i)=>chore(G.S,{m,i});
 /** Số ô đang chờ người làm ở khu m (ô trống chỉ tính khi còn hạt). */
 const dem=m=>{const L=m==='garden'?G.S.plots:G.S.trees,h=G.nong.hatBe(m).length;return L.reduce((a,_,i)=>{const w=can(m,i);return a+(w&&(w!=='empty'||h)?1:0)},0)};
 /** Luật cũ: có nên đi làm vườn lúc này không. */
 const willing=(p,night)=>!(p.gcool>0)&&Math.min(...p.s.s)>38&&night<.5&&Math.random()<.34*(EAGER[p.id]??1);
 function start(p,j){
  if(p.s.m!==j.m)return G.travel(p,j.m,()=>{if(chore(G.S,j)&&!busy(p,j))start(p,j);else G.go(p,'idle',1)});
  const o=pos(j);if(!o)return G.go(p,'idle',1);const side=p.x<o.x?-1:1;
  G.walk(p,o.x+side*6,o.y+(j.m==='garden'?12:24),j.giao&&Math.hypot(o.x-p.x,o.y-p.y)>160,()=>{const w=chore(G.S,j);if(!w||busy(p,j))return G.go(p,'idle',1);
   p.job={...j,w,k:null};p.oCu={m:j.m,i:j.i};/* để làm tiếp ô kế bên trong màn Ruộng */if(w==='empty')return choose(p);act(p)});p.job={...j,w:'walk'};p.wait=25}
 function act(p){const w=p.job.w;G.go(p,'work',(w==='ripe'?1.4:1.8)*cham(p));p.tool=w==='ripe'?'basket':w==='dry'?'can':w==='bug'?'bug':w==='weed'?'weed':w==='dead'?'hoe':p.job.k&&TREES[p.job.k]?'sapling':'seed'}
 function choose(p){const j=p.job,S=G.S,tree=j.m==='orchard',H=G.nong.hatBe(j.m),cr=H.includes('carrot'),muon=tree?TWANT[p.id]:WANT[p.id];if(!H.length)return drop(p);if(j.giao||G.nong.lenh(j.m).length){const k=H.includes(muon)&&Math.random()<.6?muon:G.pick(H);if(!paySeed(k))return drop(p);j.k=k;j.paid=true;return act(p)}
  let k=!tree&&cr&&Math.random()<.45?'carrot':H.includes(muon)&&Math.random()<.6?muon:G.pick(H);
  const gieo=()=>{if(!cr||!paySeed('carrot'))return drop(p);j.k='carrot';j.paid=true;act(p)};if(k==='carrot')return gieo();
  if(ask||p.acool>0||!G.S.pets.length){if(tree){p.tcool=90;return drop(p)}return gieo()}
  ask={p,k,t:ASKT};G.go(p,'idle',ASKT+2);p.job=j;p.ask=true;G.talk(p,`Cho mình trồng ${ALL[k].n.toLowerCase()} nhé?`,ASKT);show()}
 const drop=p=>{p.job=null;p.ask=false;p.lineT=0;G.go(p,'idle',1)};
 function answer(yes){const a=ask;if(!a)return;ask=null;show();const{p,k}=a,j=p.job;p.ask=false;p.lineT=0;if(!j||!G.pets.includes(p)||p.st!=='idle')return;
  if(yes&&!paySeed(k)){say('Hết giống này rồi');yes=false}
  if(yes){j.k=k;j.paid=true;G.talk(p,G.pick(['Cảm ơn nha!','Mình sẽ chăm thật kỹ!','Yay, để mình trồng!']));G.gain(p,2,8);G.save();return act(p)}
  p.acool=70;if(j.m==='orchard'){p.tcool=120;G.talk(p,'Để lần khác vậy.');return drop(p)}
  if(!paySeed('carrot')){G.talk(p,'Để lần khác vậy.');return drop(p)}G.talk(p,'Vậy mình trồng cà rốt nhé.');j.k='carrot';j.paid=true;act(p)}
 /** Làm xong động tác: áp luật thật vào ô đất. */
 function finish(p){const j=p.job,S=G.S,o=j&&pos(j);p.tool=null;if(!j||!o||chore(S,j)!==j.w){if(j?.paid)S.seeds[j.k]=(S.seeds[j.k]||0)+1;return drop(p)}
  const g=j.m==='garden',see=G.S.map===j.m;
  if(j.w!=='ripe')G.ruong?.beXong(j,j.w);
  if(j.w==='empty'){g?plant(S.plots[j.i],j.k):plantTree(S.trees[j.i],j.k);if(see)G.SFX.dig()}
  else if(j.w==='dry'){g?care(S.plots[j.i],'dry'):waterTree(S.trees[j.i]);G.drops(o,j.m);G.nong.them(1)}
  else if(j.w==='weed'||j.w==='bug'||j.w==='dead'){care(S.plots[j.i],j.w);G.nong.them(1);if(see)G.SFX.dig()}
  else{const r=g?harvest(S.plots[j.i]):pickTree(S.trees[j.i]);G.nong.them(r.xp||2);if(r.n){r.n=G.viec?.themLoi?.(p.id,r.n)??r.n;G.ruong?.beXong(j,'ripe',r);G.viec?.ghi?.(g?'ruong':'cay',r.n);const c=p.s.c;if(c&&c[0]!==r.k)G.stash(c[0],c[1]);p.s.c=[r.k,r.n+(c&&c[0]===r.k?c[1]:0)];for(let i=0;i<r.n;i++)G.fx({m:j.m,k:r.k,x:o.x+G.rnd(-16,16),y:o.y-20-i*8,vx:0,vy:-60,l:.9,s:34});if(see)G.SFX.up()}}
  G.gain(p,2,5);G.gain(p,3,-1.5);G.love(p,1);p.gcool=G.rnd(8,24);p.job=null;if(p.st==='work')j.giao&&Math.random()<.75?G.go(p,'idle',.4*cham(p))/* bé chuyên việc làm liền tay */:G.go(p,'happy',1.1*(j.giao?cham(p):1));G.save()}
 /** Mang nông sản đang ôm về nhà, cất vào tủ lạnh. */
 const carry=p=>G.goHouse(p,'kitchen');
 function unload(p){const c=p.s.c;if(!c)return;p.s.c=null;G.stash(c[0],c[1]);cat[c[0]]=(cat[c[0]]||0)+c[1];catN.add(p.id);if(catT<=0)catT=4;G.save()}
 /** Gom nhiều lần cất thành một câu báo, cách nhau ít nhất 40 giây. */
 function baoCat(){const L=Object.entries(cat);if(!L.length)return;say(`${catN.size===1?G.name([...catN][0]):`${catN.size} bé`} cất vào kho: ${L.map(([k,n])=>`${n} ${ALL[k].n.toLowerCase()}`).join(', ')}`);cat={};catN.clear()}
 function show(){if(!box){box=document.createElement('section');box.id='ask';box.setAttribute('role','status');G.root.append(box);box.onclick=e=>{const b=e.target.closest('button');if(b)answer('yes'in b.dataset)}}
  box.hidden=!ask;if(!ask){box.innerHTML='';return}const n=ALL[ask.k].n;
  box.innerHTML=`<span class="ask-f" style="background-image:url(pets/${ask.p.id}-face.webp)"></span><p><strong>${G.name(ask.p.id)} muốn trồng ${n.toLowerCase()}</strong><br>Bạn đang có ${G.S.seeds[ask.k]||0} hạt giống này</p>${G.svg(ask.k)}<button class="buy" data-yes>Đồng ý</button><button class="buy alt" data-no>Để sau</button><i class="ask-t"><b></b></i>`}
 function tick(dt){hetT-=dt;if((catT-=dt)<=0&&Object.keys(cat).length){baoCat();catT=40}for(const p of G.pets){if(p.gcool>0)p.gcool-=dt;if(p.acool>0)p.acool-=dt;if(p.tcool>0)p.tcool-=dt}
  if(ask){const p=ask.p;if(!G.pets.includes(p)||!p.job||!p.ask||p.st!=='idle'){const q=ask.p;q.ask=false;q.lineT=0;if(q.st!=='work')q.job=null;ask=null;return show()}
   ask.t-=dt;const b=box.querySelector('b');if(b)b.style.width=Math.max(0,ask.t/ASKT*100)+'%';if(ask.t<=0)answer(false)}}
 return{find,willing,lam,dem,can,start,finish,carry,unload,tick,answer,paySeed,reset(){ask=null;cat={};catN.clear();if(box)show()},get asking(){return ask}}}
