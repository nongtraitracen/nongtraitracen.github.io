// CÁC PHÒNG: mở theo cấp nhà, giường ngủ, đồ đạc và khay trang trí.
import {FURN,WALLS,FLOORS,ROOMS} from './furniture.js?v=1224094112';
// [số bé ở được, giá nâng lên cấp này, phòng mở thêm]
export const LEVELS=[[4,0,['hall','kitchen']],[6,200,['tea']],[8,450,['read','game']],[10,800,[]],[12,1500,['cinema']]];
export const SOLO=300; // giá một phòng ngủ thêm, sau khi nhà đủ cấp
export const DOES={hall:[0,0,.05,.2],kitchen:[0,0,.1,.1],tea:[0,0,.25,.4],read:[0,0,.3,.15],game:[0,0,.55,-.05],cinema:[0,0,.4,.15],bed:[0,0,.05,.45]}; // mỗi giây: no, sạch, vui, sức
export const SAY={hall:'Chỗ tụ tập, có Jukebox',kitchen:'Nấu ăn, có tủ lạnh',tea:'Vui và hồi sức nhanh',read:'Vui và nghỉ ngơi',game:'Vui nhiều nhất',cinema:'Xem phim, vui và nghỉ ngơi'};
const kind=id=>id.startsWith('bed')?'bed':id;
export const bedCount=S=>LEVELS[S.pen][0]/2+(S.solo||0),nameOf=id=>kind(id)==='bed'?'Phòng ngủ '+id.slice(3):ROOMS[id].n;
export const openRooms=S=>[...LEVELS.slice(0,S.pen+1).flatMap(l=>l[2]),...[...Array(bedCount(S))].map((_,i)=>'bed'+(i+1))];
/** Bổ sung dữ liệu nhà cho bản lưu mới, cũ, hoặc vừa lên cấp. Đồ đã bày thì giữ nguyên. */
export function fixRooms(S){S.furn??={};S.rooms??={};S.beds??={};S.solo??=0;S.styles??={w:[0],f:[0]};
 // Phòng nghe nhạc đã bỏ: trả đồ về kho, đưa các bé trong đó ra sảnh
 if(S.rooms.music){for(const i of S.rooms.music.items||[])if(FURN[i.k])S.furn[i.k]=(S.furn[i.k]||0)+1;delete S.rooms.music}for(const p of[...S.pets,...(S.g?.rest||[])])if(p.r==='music')p.r='hall';
 for(const id of openRooms(S)){const d=ROOMS[kind(id)];if(!S.rooms[id]?.items)S.rooms[id]={w:d.wall,f:d.floor,items:d.items.map(i=>({...i}))};const r=S.rooms[id];r.items=r.items.filter(i=>FURN[i.k]);if(!WALLS[r.w])r.w=0;if(!FLOORS[r.f])r.f=0;for(const[a,v]of[['w',r.w],['f',r.f]])if(!S.styles[a].includes(v))S.styles[a].push(v)}
 // giường: mỗi phòng tối đa 2 bé, ưu tiên phòng còn trống
 const n=bedCount(S),ids=[...S.pets,...(S.g?.rest||[])].map(p=>p.id),cnt=Array(n+1).fill(0);for(const k in S.beds)if(!ids.includes(k)||!(S.beds[k]>=1&&S.beds[k]<=n)||cnt[S.beds[k]]>=2)delete S.beds[k];else cnt[S.beds[k]]++;
 for(const p of S.pets)if(!S.beds[p.id]){let b=0;for(let i=1;i<=n;i++)if(cnt[i]<2&&(!b||cnt[i]<cnt[b]))b=i;if(b){S.beds[p.id]=b;cnt[b]++}}}
export const mates=(S,n)=>S.pets.filter(p=>S.beds[p.id]===n).map(p=>p.id);
/** Chuyển bé sang phòng n; phòng đầy thì đổi chỗ với bé thứ hai. */
export function moveBed(S,id,n){if(!(n>=1&&n<=bedCount(S))||S.beds[id]===n)return;const m=mates(S,n);if(m.length>=2)S.beds[m[1]]=S.beds[id];S.beds[id]=n}
/** Mô tả phòng cho house.js. */
export function describe(S,id){const r=S.rooms[id]||S.rooms.hall,k=kind(id),rooms=openRooms(S);return{id,kind:k,n:nameOf(id),wall:WALLS[r.w],floor:FLOORS[r.f],window:ROOMS[k].window,items:r.items,
 doors:id==='hall'?[{s:-1,n:'Bếp',to:'kitchen'},{s:1,n:'Phòng ngủ',to:'bed1'}]:[{s:-1,n:'Sảnh',to:'hall'}],juke:id==='hall'}}
/** Vị trí giường thứ i trong phòng: {x (tỉ lệ), z}. */
export function bedSpot(S,id,i){const b=(S.rooms[id]?.items||[]).filter(o=>o.k.startsWith('bed'));return b[i%Math.max(1,b.length)]||null}

/** Khay trang trí: chọn đồ để bày, đổi tường, đổi sàn. */
export function createDecor(G){
 const el=document.createElement('section');el.id='decor';el.hidden=true;el.setAttribute('aria-label','Trang trí phòng');G.root.append(el);
 let tab='mine',html='',pics={};
 const pic=k=>{if(!pics[k]){const f=FURN[k],q=document.createElement('canvas');q.width=q.height=112;const g=q.getContext('2d'),w=Math.max(.6,f.w)*100,h=f.flat?w*.5:260,s=Math.min(100/w,f.flat?1:100/h,1.1);g.translate(56,f.flat?60:f.wall?104+140*s*.55:106);g.scale(s,s);try{f.front(g,0,{calm:true,night:0})}catch{}pics[k]=q.toDataURL()}return pics[k]};
 const cur=()=>G.S.rooms[G.room];
 function draw(){if(el.hidden)return;const S=G.S,r=cur(),it=G.house.picked,tb=(k,n)=>`<button data-tab="${k}" aria-pressed="${tab===k}">${n}</button>`;let h=`<div class="dc-top"><strong>${nameOf(G.room)}</strong>${tb('mine','Đồ đang có')}${tb('shop','Mua đồ')}${tb('w','Tường')}${tb('f','Sàn')}<button class="dc-done" data-done>Xong</button></div>`;
  h+=it?`<div class="dc-sel"><span>${FURN[it.k].n}</span><button data-back>Cất vào kho</button></div>`:'<p class="dc-hint">Kéo đồ trong phòng để dời chỗ. Chạm một món để chọn.</p>';
  if(tab==='mine'){const L=Object.keys(S.furn).filter(k=>S.furn[k]>0&&FURN[k]);h+=`<div class="dc-list">${L.map(k=>`<button data-put="${k}"><img src="${pic(k)}" alt=""><b>${FURN[k].n}</b><small>Có ${S.furn[k]}</small></button>`).join('')||'<p>Kho trống. Mua thêm ở thẻ Mua đồ, hoặc mua rẻ hơn ở chợ.</p>'}</div>`}
  else if(tab==='shop')h+=`<div class="dc-list">${Object.entries(FURN).map(([k,f])=>`<button data-buy="${k}" ${S.coins<f.price?'disabled':''}><img src="${pic(k)}" alt=""><b>${f.n}</b><small>${f.price} xu</small></button>`).join('')}</div>`;
  else{const A=tab==='w'?WALLS:FLOORS,own=S.styles[tab];h+=`<div class="dc-list">${A.map((s,i)=>`<button data-style="${i}" aria-pressed="${r[tab]===i}" ${!own.includes(i)&&S.coins<s.price?'disabled':''}><span class="dc-sw" style="background:${tab==='w'?`linear-gradient(${s.wain},${s.wain}) bottom/100% 34% no-repeat,repeating-linear-gradient(90deg,${s.a} 0 9px,${s.b} 9px 18px)`:`linear-gradient(90deg,${s.c.map((c,j)=>`${c} ${j*25}% ${j*25+25}%`).join(',')})`}"></span><b>${s.n}</b><small>${r[tab]===i?'Đang dùng':own.includes(i)?'Đã có':s.price+' xu'}</small></button>`).join('')}</div>`}
  if(h===html)return;const a=document.activeElement,f=el.contains(a)?JSON.stringify(a.dataset):null,old=el.querySelector('.dc-list'),sc=old?.scrollLeft||0,st=old?.scrollTop||0,same=el.dataset.tab===tab;html=h;el.innerHTML=h;el.dataset.tab=tab;if(same){const l=el.querySelector('.dc-list');l.scrollLeft=sc;l.scrollTop=st}
  if(f)[...el.querySelectorAll('button:enabled')].find(b=>JSON.stringify(b.dataset)===f)?.focus({preventScroll:true})}
 function put(k){const f=FURN[k],r=cur();if(r.items.length>=26)return G.tip('Phòng này nhiều đồ quá rồi');G.S.furn[k]--;const o={k,x:0,z:f.wall?10.97:7};r.items.push(o);G.house.pick(o);G.save()}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset,S=G.S;
  if(D.tab)tab=D.tab;else if('done'in D)return close();else if('back'in D){const it=G.house.picked,r=cur(),i=r.items.indexOf(it);if(i>=0){r.items.splice(i,1);S.furn[it.k]=(S.furn[it.k]||0)+1;G.house.pick(null);G.save()}}
  else if(D.put)put(D.put);else if(D.buy){const f=FURN[D.buy];if(S.coins<f.price)return;S.coins-=f.price;S.furn[D.buy]=(S.furn[D.buy]||0)+1;G.SFX.coin();put(D.buy)}
  else if(D.style){const i=+D.style,s=(tab==='w'?WALLS:FLOORS)[i];if(!S.styles[tab].includes(i)){if(S.coins<s.price)return;S.coins-=s.price;S.styles[tab].push(i);G.SFX.coin()}cur()[tab]=i;G.save()}
  G.ui();draw()};
 function open(){tab='mine';el.hidden=false;html='';G.house.edit(true);document.body.classList.add('decorating');draw()}
 function close(){if(el.hidden)return;el.hidden=true;G.house.edit(false);document.body.classList.remove('decorating');G.save()}
 return{open,close,draw,get on(){return!el.hidden},get height(){return el.offsetHeight}}}
