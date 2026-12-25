// Màn hình quay hòm, theo js/ui/screens-cases.js: rương nổ, dải thẻ chạy, ô ??? mở vòng quay thứ hai, lộ mặt.
import {h} from './dom.js?v=1225180104';
import {confetti,celebrate} from './effects.js?v=1225180104';
import {chestEl,playChest,popIn,playSecretHit,playSecretReveal} from './chest.js?v=1225180104';
import {setSoundOn,unlockSound,playOpen,playTick,playSecretStart,playReveal,revealHit,revealBeats} from './sound.js?v=1225180104';
import {RNAME} from './cases.js?v=1225180104';
const motionOn=()=>!!globalThis.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,motionOn()?ms:0));
/** Một thẻ chibi. mystery: hiện ??? thay cho mặt thật. */
export function cardEl(id,p,{size='md',mystery=false,locked=false}={}){
 if(mystery)return h('div',{class:`tcard tcard-${size} rarity-secret mystery`,'aria-label':'Chưa biết'},h('div',{class:'tcard-art'},'???'),h('div',{class:'tcard-name'},'???'));
 return h('div',{class:`tcard tcard-${size} rarity-${p.r}${locked?' locked':''}`},h('div',{class:'tcard-art'},h('img',{class:'tcard-img',src:`pets/${id}-card.webp`,alt:''})),h('div',{class:'tcard-name'+(p.n.length>14?' long':'')},p.n),size==='sm'?null:h('div',{class:'tcard-sub'},RNAME[p.r]))}
export function reelEl(items){const strip=h('div',{class:'reel-strip'},items);return{strip,windowEl:h('div',{class:'reel-window','aria-hidden':'true'},strip,h('div',{class:'reel-marker'}))}}
export function spin(win,strip,index,duration){
 const[a,b]=strip.children,step=b.offsetLeft-a.offsetLeft,final=-(index*step+a.offsetWidth/2-win.clientWidth/2)+(Math.random()-.5)*step*.6;
 return new Promise(done=>{if(!motionOn()){strip.style.transform=`translateX(${final}px)`;return done()}
  const mid=win.clientWidth/2-a.offsetLeft;let last=Math.floor(mid/step);
  gsap.fromTo(strip,{x:0},{x:final,duration,ease:'power4.out',onComplete:done,onUpdate(){const at=Math.floor((mid-gsap.getProperty(strip,'x'))/step);if(at!==last){last=at;playTick()}}})})}
/**
 * Mở khung quay. o = { pets, sound, box, roll() -> kết quả hoặc null, note(kết quả) -> chữ, price() -> chữ trên nút hoặc null, onClose() }
 * roll() phải ghi kết quả vào bản lưu ngay, nên đóng trang giữa chừng không mất chibi.
 */
export function openOverlay(o){
 setSoundOn(o.sound);let spinning=false;const stage=h('div',{class:'case-stage big'}),close=h('button',{type:'button',class:'overlay-close','aria-label':'Đóng',onClick:()=>dlg.close()},'×');
 const dlg=h('dialog',{class:'case-overlay','aria-label':'Mở hòm'},close,stage);
 dlg.addEventListener('cancel',e=>{if(spinning)e.preventDefault()});// Trình duyệt vẫn cho thoát bằng Esc lần hai: dừng hẳn chuyển động, phần thưởng thì đã được lưu từ trước
 dlg.addEventListener('close',()=>{dlg.remove();globalThis.gsap?.globalTimeline.clear();o.onClose()});
 document.body.append(dlg);dlg.showModal();const card=(id,x)=>cardEl(id,o.pets[id],x);
 async function run(){
  unlockSound();const res=o.roll();if(!res)return dlg.close();
  spinning=true;dlg.classList.add('spinning');const size=innerWidth<560?'md':'lg';
  const items=res.reel.map(id=>card(id,{size,mystery:['secret','chibi'].includes(o.pets[id].r)})),first=reelEl(items),status=h('p',{class:'case-status',role:'status'},'Đang mở khoá');
  const unlock=playOpen();
  if(motionOn()){const chest=chestEl(o.box.theme,true);first.windowEl.style.cssText='position:absolute;visibility:hidden;left:0;right:0';stage.replaceChildren(status,chest,first.windowEl);chest.style.minHeight=first.windowEl.offsetHeight+'px';first.windowEl.remove();first.windowEl.style.cssText='';await playChest(chest)}
  else if(unlock>0)await wait(unlock*1000);
  status.textContent='Đang quay';stage.replaceChildren(status,first.windowEl);if(motionOn())popIn(first.windowEl);
  await spin(first.windowEl,first.strip,res.win,5.2);items[res.win].classList.add('winner');
  let lastCard=items[res.win],lastFrame=first.windowEl;
  if(res.reel2){
   const pause=playSecretStart();if(motionOn())await playSecretHit(lastCard,lastFrame);else await wait(Math.max(900,pause*1000));
   const two=res.reel2.map(id=>card(id,{size,mystery:o.pets[id].r==='chibi'})),second=reelEl(two);second.windowEl.classList.add('secret');
   stage.replaceChildren(h('p',{class:'case-status secret-title',role:'status'},'Vòng quay Bí ẩn'),second.windowEl);if(motionOn())popIn(second.windowEl);
   await spin(second.windowEl,second.strip,res.win2,4.6);two[res.win2].classList.add('winner');lastCard=two[res.win2];lastFrame=second.windowEl}
  if(!dlg.isConnected)return;const hit=revealHit(res.rarity);
  if(hit>0&&res.reel2&&motionOn()){playReveal(res.rarity);await playSecretReveal(lastCard,lastFrame,revealBeats())}
  else if(hit>0){playReveal(res.rarity);await wait(hit*1000)}else{await wait(500);playReveal(res.rarity)}
  if(!dlg.isConnected)return;spinning=false;dlg.classList.remove('spinning');
  const p=o.price(),again=h('button',{type:'button',class:'again',disabled:!p,onClick:run},p||o.short()),back=h('button',{type:'button',onClick:()=>dlg.close()},'Về nông trại');
  stage.replaceChildren(h('div',{class:`case-result rarity-${res.rarity}`,role:'status'},h('p',{class:'case-rarity'},RNAME[res.rarity]),card(res.id,{size:innerHeight<620?'lg':'xl'}),h('p',{class:'case-got'},'Bạn nhận được ',h('strong',{},o.pets[res.id].n)),h('p',{},o.note(res)),h('div',{class:'actions'},again,back)));
  if(res.rarity==='chibi')[0,600,1200,1800].forEach(t=>setTimeout(celebrate,t));else if(res.rarity==='secret'){celebrate();setTimeout(celebrate,700)}else if(['legendary','mythic'].includes(res.rarity))celebrate();else if(res.rarity==='epic')confetti({count:70});
  (p?again:back).focus({preventScroll:true});dlg.scrollTop=stage.scrollTop=0}
 run()}
export{setSoundOn};
