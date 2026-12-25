// Gọn nút trên điện thoại: nút ☰ ở trên và nút ⋯ ở dưới mở một danh sách nhỏ chứa các nút ít dùng.
// Các nút gốc vẫn nằm trong trang (chỉ ẩn bằng CSS), danh sách này bấm hộ chúng nên luật không đổi.
export const PHONE=matchMedia('(max-width:760px),(max-height:500px) and (orientation:landscape)');
export function createGon({sfx,house,mute}){
 const $=id=>document.getElementById(id),el=document.createElement('div');el.id='gon';el.hidden=true;el.setAttribute('role','menu');document.body.append(el);
 let from=null,acts=[];
 const jm=()=>document.querySelector('#jmini .jm-btn'),box=()=>document.querySelector('#jmini .jm-box');
 function close(back){if(el.hidden)return;el.hidden=true;from?.setAttribute('aria-expanded','false');if(back)from?.focus({preventScroll:true});from=null}
 /** Mở danh sách L gồm [chữ, việc làm, hình, có báo hiệu] cạnh nút b; bấm lại nút thì đóng. */
 function open(b,L){const again=from&&from.id===b.id&&from.dataset.q===b.dataset.q;close();if(again)return;from=b;acts=L.map(l=>l[1]);b.setAttribute('aria-expanded','true');
  el.innerHTML=L.map(([t,,i,d],n)=>`<button role="menuitem" data-n="${n}" class="${d?'dot':''}">${i?`<i>${i}</i>`:''}<span>${t}</span></button>`).join('');
  const r=b.getBoundingClientRect(),up=r.top>innerHeight/2;el.style.cssText=`right:${Math.max(6,innerWidth-r.right)}px;${up?`bottom:${innerHeight-r.top+8}px;max-height:${r.top-16}px`:`top:${r.bottom+8}px;max-height:${innerHeight-r.bottom-16}px`}`;el.hidden=false;sfx.pat()}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const f=acts[b.dataset.n];close();f?.()};
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!el.hidden){e.stopImmediatePropagation();close(true)}},true);
 document.addEventListener('pointerdown',e=>{if(!el.hidden&&!el.contains(e.target)&&!from?.contains(e.target))close();if(PHONE.matches&&box()&&!box().hidden&&!$('jmini').contains(e.target))jm().click()},true);
 addEventListener('resize',()=>close());
 $('menuB').onclick=()=>{const m=$('muteB'),t=$('turnB'),L=[];
  if(!house.hall&&jm())L.push(['Nhạc',()=>{if(box().hidden)jm().click()},jm().querySelector('svg').outerHTML]);
  L.push([mute()?'Bật tiếng':'Tắt tiếng',()=>m.click(),m.querySelector('svg')?.outerHTML]);
  if(!t.hidden)L.push([innerWidth>innerHeight?'Xoay dọc':'Xoay ngang',()=>t.click(),t.querySelector('svg').outerHTML]);
  L.push(['Hướng dẫn',()=>$('helpB').click(),'?']);open($('menuB'),L)};
 $('insideB').onclick=()=>open($('insideB'),[[$('viewB').textContent,()=>$('viewB').click()],['Tủ lạnh',()=>$('foodB').click()]]);
 /** Nút ⋯ của thanh quán: gom mọi nút không có lớp k. */
 const quan=(b,run)=>open(b,[...b.parentNode.querySelectorAll('button:not(.k)')].filter(x=>!x.disabled).map(x=>[x.textContent,()=>run(x.dataset.q),'',x.classList.contains('dot')]));
 return{quan,close}}
