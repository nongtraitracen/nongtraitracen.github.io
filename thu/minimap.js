// MINI MAP: bản nhỏ ở góc sân và bản lớn trong <dialog>. Kiểu dáng nằm ở minimap.css.
// createMinimap({root,maps,pets,onGo,onBuy}) -> {update(state),open(),close(),el,dlg}
import {nhaMini} from './maps.js?v=1225181537';
const SVG=(k,c='')=>`<svg class="mm-i ${c}" viewBox="0 0 32 32" aria-hidden="true">${P[k]}</svg>`;
const P={
 left:'<path d="M20 6 10 16l10 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
 right:'<path d="M12 6l10 10-10 10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
 coin:'<circle cx="16" cy="17" r="13" fill="#d08a12"/><circle cx="16" cy="15" r="13" fill="#ffc93c"/><circle cx="16" cy="15" r="9" fill="#ffe08a"/><path d="M16 8l2 4.6 5 .5-3.8 3.3 1.2 4.9L16 18.7l-4.4 2.6 1.2-4.9L9 13.1l5-.5z" fill="#d08a12"/>',
 fruit:'<path d="M16 11c-4-4-12-2-12 6 0 7 5 12 9 12 1.5 0 2-.7 3-.7s1.5.7 3 .7c4 0 9-5 9-12 0-8-8-10-12-6z" fill="#e8413c"/><path d="M16 11c0-4 1-6 3-8" stroke="#6b4322" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M18 8c2-4 6-5 9-4-1 4-5 6-9 4z" fill="#4f9e3c"/>',
 lock:'<path d="M9 15v-4a7 7 0 0 1 14 0v4" fill="none" stroke="#fff" stroke-width="4"/><rect x="5" y="14" width="22" height="15" rx="4" fill="#ffc93c"/><circle cx="16" cy="20" r="2.5" fill="#7a4a00"/><path d="M16 21v4" stroke="#7a4a00" stroke-width="2.5" stroke-linecap="round"/>'};

const mk=(tag,cls,parent,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;if(tag==='button')e.type='button';if(parent)parent.append(e);return e};
// Chỉ ghi vào DOM khi giá trị khác lần trước
const memo=new WeakMap;
function put(e,k,v){let m=memo.get(e);if(!m)memo.set(e,m={});if(m[k]===v)return;m[k]=v;
 if(k==='text')e.textContent=v;else if(k==='html')e.innerHTML=v;else if(k==='tf')e.style.transform=v;else if(k==='z')e.style.zIndex=v;
 else if(k==='hidden'||k==='disabled')e[k]=v;else if(k[0]==='.')e.classList.toggle(k.slice(1),v);
 else if(v==null)e.removeAttribute(k);else e.setAttribute(k,v)}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

export function createMinimap({root,maps,pets,onGo,onBuy,more=[]}){
 let S=null,shown=null,guard=0;
 const at=id=>maps.findIndex(m=>m.id===id),name=id=>pets[id]?.n||id;
 const isOpen=id=>S.open.includes(id);
 // Tranh thu nhỏ: vẽ một lần cho mỗi cỡ rồi giữ lại
 let nhaK='';const paintThumb=(cv,m,w,h)=>{const r=2;cv.width=w*r;cv.height=h*r;const g=cv.getContext('2d');g.scale(r,r);m.thumb(g,w,h);return cv};
 const face=(cls,id,parent,tag)=>{const e=mk(tag,cls,parent);e.style.backgroundImage=`url("pets/${id}-face.webp")`;return e};

 // ---------- (1) Bản nhỏ ----------
 const el=mk('section','mm-mini');el.hidden=true;el.setAttribute('aria-label','Bản đồ nhỏ');
 const view=mk('button','mm-view',el);view.setAttribute('aria-haspopup','dialog');
 const pic=mk('span','mm-pic',view),dots=mk('span','mm-dots',view),label=mk('span','mm-name',view);
 const bang=mk('span','mm-bang',view,'!');
 const nav=mk('div','mm-nav',el),arrows=[-1,1].map(d=>{const b=mk('button','mm-arrow',nav,SVG(d<0?'left':'right')+'<i class="mm-dot"></i>');b.onclick=()=>{const t=next(d);if(t)onGo(t.id)};return b});
 view.onclick=()=>open();
 // Đứng ngay sau #top để câu nhắc #tip và thẻ chỉ số vẫn nằm trên
 const hud=root.querySelector('#top');hud?hud.after(el):root.append(el);
 const small={},dotOf=new Map;
 const next=d=>{for(let i=at(S.cur)+d;maps[i];i+=d)if(isOpen(maps[i].id))return maps[i];return null};

 function mini(){
  const cur=maps[at(S.cur)];if(!cur)return;
  const nk=nhaMini.khoa?.()||'';if(nk!==nhaK){nhaK=nk;delete small.farm;drawn=false;shown=null}
  if(shown!==cur.id){shown=cur.id;pic.replaceChildren(small[cur.id]||=paintThumb(mk('canvas','mm-cv'),cur,150,100));dots.replaceChildren();dotOf.clear()}
  const here=S.pets.filter(p=>p.m===cur.id),need=S.pets.filter(p=>p.need),ids=new Set(here.map(p=>p.id));
  for(const [id,e] of dotOf)if(!ids.has(id)){e.remove();dotOf.delete(id)}
  for(const p of here){let e=dotOf.get(p.id);if(!e)dotOf.set(p.id,e=face('mm-pip',p.id,dots,'span'));
   const x=Math.round(clamp(p.u,.07,.93)*100),y=Math.round(clamp(.45+.5*p.v,.32,.9)*100);
   put(e,'tf',`translate(${x}cqw,${y}cqh) translate(-50%,-50%)`);put(e,'z',p.need?200+y:y);put(e,'.mm-need',!!p.need)}
  put(label,'text',cur.n);put(bang,'hidden',!need.length);
  const by=maps.map(m=>[m,need.filter(p=>p.m===m.id)]).filter(a=>a[1].length);
  put(view,'aria-label',`Mở bản đồ. Đang ở ${cur.n}, ${here.length} bé ở đây.`+(by.length?' Cần chăm: '+by.map(([m,a])=>a.map(p=>name(p.id)).join(', ')+' ở '+m.n).join('; ')+'.':''));
  put(nav,'hidden',S.open.length<2);
  [-1,1].forEach((d,i)=>{const b=arrows[i],t=next(d),n=need.filter(p=>(at(p.m)-at(cur.id))*d>0).length;
   put(b,'aria-disabled',t?null:'true');put(b,'.mm-need',!!t&&n>0);
   const s=t?`Sang ${t.n}`+(n?`, có ${n} bé cần chăm phía này`:''):'Hết map phía này';put(b,'aria-label',s);put(b,'title',s)})
 }

 // ---------- (2) Bản lớn ----------
 const dlg=mk('dialog','mm-dlg',document.body);dlg.setAttribute('aria-label','Bản đồ các map');
 const head=mk('header','',dlg,'<h2>Bản đồ</h2>'),purse=mk('span','mm-purse',head,SVG('coin')+'<b></b>');
 const x=mk('button','x',head,'×');x.setAttribute('aria-label','Đóng');x.onclick=()=>close();
 dlg.onclick=e=>{if(e.target===dlg)close()};
 if(more.length){const box=mk('div','mm-more',dlg);for(const[h,f]of more)mk('button','buy',box,h).onclick=f}
 const list=mk('ol','mm-trail',dlg),big=new Map;let drawn=false;
 const chip=(box,k)=>{const e=mk('span','mm-chip mm-'+k,box,SVG(k)+'<b></b>');return{e,b:e.lastChild}};
 for(const m of maps){
  const li=mk('li','mm-card',list),art=mk('div','mm-art',li),cv=mk('canvas','mm-cv',art),lock=mk('div','mm-lock',art,SVG('lock')+`<b>${m.price} xu</b>`);
  const chips=mk('div','mm-chips',art),coin=chip(chips,'coin'),fruit=chip(chips,'fruit'),mark=mk('span','mm-bang',art,'!');
  const h=mk('h3','mm-title',li);h.textContent=m.n;const note=mk('p','mm-note',li),faces=mk('div','mm-faces',li),btn=mk('button','buy mm-act',li);
  art.onclick=()=>{if(isOpen(m.id))go(m.id)};
  btn.onclick=()=>{if(performance.now()<guard)return; // bấm đúp khi mua không được tính thành "Tới đây"
   if(isOpen(m.id))return go(m.id);if(S.coins<m.price)return;guard=performance.now()+600;onBuy(m.id)};
  big.set(m.id,{m,li,cv,lock,coin,fruit,mark,note,faces,btn,was:null})}
 const faceOf=new Map;
 function go(id){const same=id===S.cur;close();if(!same)onGo(id)}

 function full(){
  put(purse.lastChild,'text',String(S.coins));put(purse,'aria-label',`Bạn có ${S.coins} xu`);
  // Khuôn mặt: mỗi bé một nút, đi map nào thì chuyển nút sang thẻ đó và giữ nguyên focus
  const ids=new Set(S.pets.map(p=>p.id));
  for(const [id,f] of faceOf)if(!ids.has(id)){const had=f.e===document.activeElement;f.e.remove();faceOf.delete(id);if(had)x.focus({preventScroll:true})}
  for(const p of S.pets){const c=big.get(p.m);let f=faceOf.get(p.id);
   if(!f){f={e:face('mm-face',p.id,null,'button'),m:null};f.e.onclick=()=>f.m&&go(f.m);faceOf.set(p.id,f)}
   if(f.m!==p.m){const had=f.e===document.activeElement,top=dlg.scrollTop;f.m=c?p.m:null;if(c)c.faces.append(f.e);else f.e.remove();
    if(had){(c?f.e:x).focus({preventScroll:true});dlg.scrollTop=top}}
   if(!c)continue;
   put(f.e,'.mm-need',!!p.need);const s=name(p.id)+(p.need?', cần chăm':'')+(p.m===S.cur?', đang ở đây':`, tới ${c.m.n}`);put(f.e,'aria-label',s);put(f.e,'title',s)}
  for(const [id,c] of big){
   const ok=isOpen(id),cur=id===S.cur,here=S.pets.filter(p=>p.m===id),n=here.filter(p=>p.need).length,co=ok&&S.coinsOn?.[id]||0,fr=ok&&S.ripe?.[id]||0,miss=c.m.price-S.coins;
   put(c.li,'.mm-locked',!ok);put(c.li,'.mm-cur',cur);put(c.li,'aria-current',cur?'location':null);
   if(c.was===false&&ok)c.li.classList.add('mm-new');c.was=ok;
   put(c.lock,'hidden',ok);put(c.mark,'hidden',!n);put(c.faces,'hidden',!ok);
   put(c.coin.e,'hidden',!co);put(c.coin.b,'text',String(co));put(c.coin.e,'title',`${co} xu đang rơi`);
   put(c.fruit.e,'hidden',!fr);put(c.fruit.b,'text',String(fr));put(c.fruit.e,'title',`${fr} cây chín`);
   put(c.note,'.mm-warn',n>0);put(c.note,'text',!ok?c.m.say:n?`${n} bé cần chăm`:here.length?`${here.length} bé đang chơi`:'Chưa có bé nào');
   put(c.btn,'disabled',!ok&&miss>0);put(c.btn,'.mm-stay',cur);put(c.btn,'.mm-pay',!ok);
   put(c.btn,'text',cur?'Đang ở đây':ok?'Tới đây':miss>0?`Còn thiếu ${miss} xu`:`Mở, ${c.m.price} xu`);
   put(c.btn,'aria-label',cur?`Đang ở ${c.m.n}, đóng bản đồ`:ok?`Tới ${c.m.n}`+(co?`, ${co} xu chờ nhặt`:'')+(fr?`, ${fr} cây chín`:''):miss>0?`${c.m.n} giá ${c.m.price} xu, còn thiếu ${miss} xu`:`Mở ${c.m.n}, ${c.m.price} xu`)}
 }

 function open(){if(!S||dlg.open)return;
  if(!drawn){drawn=true;for(const c of big.values())paintThumb(c.cv,c.m,240,160)}
  full();for(const c of big.values())c.li.classList.remove('mm-new');
  dlg.showModal();dlg.scrollTop=0;big.get(S.cur)?.btn.focus()}
 function close(){if(dlg.open)dlg.close()}
 function update(state){S=state;el.hidden&&(el.hidden=false);mini();if(dlg.open)full()}
 return{update,open,close,el,dlg};
}
