// MỞ NHIỀU HÒM MỘT LÚC: rương nổ một lần, các thẻ úp hiện ra, chạm từng thẻ để lật hoặc Lật hết. Thẻ Độc nhất úp y như Bí ẩn, vào Vòng quay Bí ẩn mới biết.
import {h} from './dom.js?v=1226154955';
import {confetti,celebrate} from './effects.js?v=1226154955';
import {chestEl,playChest} from './chest.js?v=1226154955';
import {cardEl,setSoundOn,reelEl,spin} from './open.js?v=1226154955';
import {unlockSound,playOpen,playTick,playReveal,playSecretStart,revealHit} from './sound.js?v=1226154955';
import {RNAME,RARITIES,SELL} from './cases.js?v=1226154955';
const motionOn=()=>!!globalThis.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),rank=r=>RARITIES.indexOf(r);
/** Cỡ thẻ lớn nhất để n thẻ nằm gọn trong w x hh, tối đa 170px. lb: chiều cao dòng chữ dưới thẻ. */
export function fit(n,w,hh,lb=0,g=10){let best={w:0,c:1};for(let c=1;c<=n;c++){const r=Math.ceil(n/c),x=Math.min((w-g*(c-1))/c,((hh-g*(r-1))/r-lb)*.75,170);if(x>best.w+.5)best={w:Math.floor(x),c}}if(best.w<62)best={w:Math.min(92,Math.floor((w-g*3)/4)),c:4};return best}
/**
 * o = { pets, sound, box, n, roll() -> [{id,rarity,moi,ban,reel2,win2}] hoặc null (ban: xu đã tự bán bản trùng), price() -> chữ trên nút hoặc null, short(), sell([id]) -> xu, onOpen(), onClose() }
 * roll() phải ghi mọi kết quả vào bản lưu ngay, nên đóng giữa chừng không mất bé nào.
 */
export function openMany(o){
 setSoundOn(o.sound);let busy=false,L=[],cells=[],left=0,ended=false,round=0;
 const stage=h('div',{class:'case-stage big'}),dlg=h('dialog',{class:'case-overlay many','aria-label':`Mở ${o.n} hòm`},h('button',{type:'button',class:'overlay-close','aria-label':'Đóng',onClick:()=>dlg.close()},'×'),stage);
 const lock=b=>{busy=b;dlg.classList.toggle('spinning',b)},live=()=>dlg.isConnected;
 const size=()=>{const g=dlg.querySelector('.mc-grid');if(!g)return;const low=innerHeight<500,gap=low?7:10,f=fit(L.length,stage.clientWidth,innerHeight-(low?150:ended&&innerWidth<481?265:205),ended?22:0,gap);g.style.setProperty('--w',f.w+'px');g.style.setProperty('--g',gap+'px');g.style.maxWidth=f.c*(f.w+gap)-gap+1+'px'};
 addEventListener('resize',size);
 dlg.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
 dlg.addEventListener('close',()=>{removeEventListener('resize',size);dlg.remove();globalThis.gsap?.globalTimeline.clear();o.onClose()});
 document.body.append(dlg);dlg.showModal();
 const open=i=>{const c=cells[i];c.done=true;left--;c.classList.add('open');c.setAttribute('aria-label',`${o.pets[L[i].id].n}, ${RNAME[L[i].rarity]}`)};
 /** Bí ẩn và Độc nhất: quay Vòng quay Bí ẩn trước, trúng ô ??? mới lộ ra Độc nhất. */
 async function big(i){const r=L[i],z=innerWidth<560||innerHeight<520?'md':'lg',box=h('div',{class:'mc-big rarity-secret',role:'status'}),q=r.reel2.map(id=>cardEl(id,o.pets[id],{size:z,mystery:o.pets[id].r==='chibi'})),reel=reelEl(q);reel.windowEl.classList.add('secret');
  box.append(h('p',{class:'case-status secret-title'},'Vòng quay Bí ẩn'),reel.windowEl);const c=cells[i],nghi=playSecretStart(),cho=Math.max(1.3,nghi||0),no=1.180;/* thẻ rung mạnh dần theo ba tiếng còi, loé sáng đúng tiếng nổ, tiếng lắng rồi mới vào vòng quay */
  if(motionOn()){c.classList.add('rung');gsap.fromTo(c,{scale:1},{scale:1.220,duration:no,ease:'power2.in'});const o_={k:0};gsap.to(o_,{k:1,duration:no,ease:'power1.in',onUpdate(){const m=2+o_.k*9;gsap.set(c,{x:(Math.random()-.5)*m*2,y:(Math.random()-.5)*m,rotation:(Math.random()-.5)*m*1.500})}});await wait(no*1000);if(!live())return;c.classList.add('loe');gsap.to(c,{x:0,y:0,rotation:0,scale:1.080,duration:.25,ease:'back.out(3)'});await wait((cho-no)*1000);if(!live())return;c.classList.remove('rung','loe');gsap.set(c,{clearProps:'all'})}else await wait(cho*1000);if(!live())return;
  stage.append(box);await wait(motionOn()?250:0);if(!live())return;await spin(reel.windowEl,reel.strip,r.win2,3.4);if(!live())return;q[r.win2].classList.add('winner');await wait(500);if(!live())return;
  box.className=`mc-big rarity-${r.rarity}`;box.replaceChildren(h('p',{class:'case-rarity'},'???'),cardEl(r.id,o.pets[r.id],{size:z,mystery:true}));playReveal(r.rarity);
  if(motionOn())gsap.fromTo(box.children[1],{x:-3},{x:3,duration:.05,repeat:Math.round(revealHit(r.rarity)/.05),yoyo:true,ease:'none'});await wait(revealHit(r.rarity)*1000);if(!live())return;
  const card=cardEl(r.id,o.pets[r.id],{size:z});box.replaceChildren(h('p',{class:'case-rarity'},RNAME[r.rarity]),card,h('p',{class:'case-got'},'Bạn nhận được ',h('strong',{},o.pets[r.id].n)));if(motionOn())gsap.fromTo(card,{scale:.6},{scale:1,duration:.45,ease:'back.out(2)'});celebrate();
  if(r.rarity==='chibi')setTimeout(celebrate,600);open(i);await Promise.race([wait(2600),new Promise(ok=>setTimeout(()=>box.addEventListener('click',ok,{once:true}),500))]);box.remove()}
 async function flip(i,fast){const r=L[i],k=rank(r.rarity);if(cells[i].done)return;
  if(k>=5)return big(i);if(k<2){playTick();open(i);return wait(fast?110:0)}
  playReveal(r.rarity);cells[i].classList.add('shake');await wait(revealHit(r.rarity)*1000);if(!live())return;open(i);k>2?celebrate():confetti({count:50});return wait(fast?520:0)}
 async function tap(i){if(busy||cells[i].done)return;lock(true);await flip(i);if(!live())return;lock(false);if(!left)end()}
 async function all(){if(busy)return;lock(true);const q=L.map((r,i)=>i).filter(i=>!cells[i].done).sort((a,b)=>Math.min(5,rank(L[a].rarity))-Math.min(5,rank(L[b].rarity)));for(const i of q){await flip(i,true);if(!live())return}await wait(350);if(!live())return;lock(false);end()}
 /** Xong hết: xếp từ hiếm nhất, ghi Mới hoặc giá bán bản trùng. */
 function end(){ended=true;const R=[...L].sort((a,b)=>rank(b.rarity)-rank(a.rarity)||b.moi-a.moi),cu=R.filter(r=>!r.moi),dup=cu.filter(r=>!r.ban).map(r=>r.id),sum=dup.reduce((a,i)=>a+SELL[o.pets[i].r],0),nw=R.length-cu.length,got=cu.reduce((a,r)=>a+(r.ban||0),0);
  const head=h('p',{class:'case-status',role:'status'},(nw?`Có ${nw} bé mới!`:'Lần này toàn bản trùng.')+(got?` Đã tự bán ${cu.length-dup.length} bản trùng, nhận ${got} xu.`:'')),p=o.price();
  const again=h('button',{type:'button',class:'again',disabled:!p,onClick:run},p||o.short()),back=h('button',{type:'button',onClick:()=>dlg.close()},'Về nông trại');
  const sell=dup.length?h('button',{type:'button',class:'mc-sell',onClick(){const got=o.sell(dup);sell.disabled=true;sell.textContent=`Đã bán, nhận ${got} xu`;dlg.querySelectorAll('.mc-t:not(.moi)').forEach(e=>e.textContent='Đã bán');const q=o.price();again.disabled=!q;again.textContent=q||o.short();(q?again:back).focus()}},`Bán ${dup.length} bản trùng, ${sum} xu`):null;
  stage.replaceChildren(head,h('div',{class:'mc-grid done'},R.map(r=>h('div',{class:'mc-r'},cardEl(r.id,o.pets[r.id],{size:'sm'}),h('span',{class:'mc-t'+(r.moi?' moi':'')},r.moi?'Mới':r.ban?`Đã bán +${r.ban}`:`Trùng, ${SELL[o.pets[r.id].r]} xu`)))),h('div',{class:'actions'},again,sell,back));size();o.onOpen?.();(p?again:back).focus()}
 async function run(){unlockSound();L=o.roll();if(!L)return dlg.close();ended=false;left=L.length;const me=++round;lock(true);
  playOpen();const st=h('p',{class:'case-status',role:'status'},`Đang mở ${L.length} hòm`);
  if(motionOn()){const chest=chestEl(o.box.theme,true);stage.replaceChildren(st,chest);await playChest(chest)}
  if(!live()||me!==round)return;st.textContent='Chạm từng thẻ để lật';
  cells=L.map((r,i)=>h('button',{type:'button',class:`mc theme-${o.box.theme} rarity-${r.rarity==='chibi'?'secret':r.rarity}${rank(r.rarity)>1?' glow':''}`,'aria-label':`Thẻ úp số ${i+1}`,onClick:()=>tap(i)},h('span',{class:'mc-in'},h('span',{class:'mc-back','aria-hidden':'true'},'?'),h('span',{class:'mc-front','aria-hidden':'true'},cardEl(r.id,o.pets[r.id],{size:'sm'})))));
  stage.replaceChildren(st,h('div',{class:'mc-grid'},cells),h('div',{class:'actions'},h('button',{type:'button',class:'again',onClick:all},'Lật hết')));size();
  if(motionOn())gsap.from(cells,{scale:0,opacity:0,duration:.3,stagger:.04,ease:'back.out(1.8)',clearProps:'all'});await wait(motionOn()?300+L.length*40:0);if(!live())return;lock(false);stage.querySelector('.again').focus({preventScroll:true})}
 run()}
