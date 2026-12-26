// CÁC PHÒNG: mở theo cấp nhà, giường ngủ, đồ đạc và khay trang trí.
import {FURN,WALLS,FLOORS,ROOMS} from './furniture.js?v=1226154955';
import {THEMES,themeItems,autoItems,lack,roomPic} from './goi-y.js?v=1226154955';
// [số bé ở được, giá nâng lên cấp này, phòng mở thêm]
export const LEVELS=[[4,0,['hall','kitchen']],[6,200,['tea']],[8,450,['read','game']],[10,800,[]],[12,1500,['cinema','arcade']],[14,2200,['bath']],[16,3200,['sun']],[20,4800,[]],[24,6500,['lib']],[28,8500,['star']]];
/** Số bé ở được khi nhà đủ cấp. */
export const DU=LEVELS.at(-1)[0];
export const SOLO=300; // giá một phòng ngủ thêm, bán từ nhà cấp 5
/** Xây thêm được phòng ngủ lẻ không: từ cấp 5, tới khi mỗi bé một phòng. */
export const soloOk=S=>S.pen>=4&&bedCount(S)<LEVELS[S.pen][0];
export const DOES={hall:[0,0,.05,.2],kitchen:[0,0,.1,.1],tea:[0,0,.25,.4],read:[0,0,.3,.15],game:[0,0,.55,-.05],cinema:[0,0,.4,.15],arcade:[0,0,.75,-.03],bath:[0,.8,.3,.05],sun:[0,0,.45,.35],lib:[0,0,.35,.3],star:[0,0,.6,.1],lab:[0,0,.2,.1],bed:[0,0,.05,.45]}; // mỗi giây: no, sạch, vui, sức
export const SAY={hall:'Chỗ tụ tập, có Jukebox',kitchen:'Nấu ăn, có tủ lạnh',tea:'Vui và hồi sức nhanh',read:'Vui và nghỉ ngơi',game:'Chơi cờ, rất vui',cinema:'Xem phim, vui và nghỉ ngơi',arcade:'Máy chơi game, vui rất nhanh. Bạn cũng chơi được',bath:'Tự sạch dần, vui nhẹ',sun:'Cây và nắng, hồi vui và sức',lib:'Ngồi đọc sách, vui và lại sức',star:'Ngắm sao, vui nhiều nhất',lab:'Phòng bí mật, nâng cấp các bé'};
/** Bé mê phòng chơi game: vui nhanh hơn, hay chọn phòng này hơn. */
export const MEGAME={aris:1.5,koyuki:1.5};
export const meGame=(id,r)=>r==='arcade'?MEGAME[id]||1:1;
/** Bé chọn phòng để sang chơi trong các phòng còn chỗ. */
export const chonPhong=(id,L)=>L.includes('arcade')&&MEGAME[id]&&Math.random()<.5?'arcade':L[Math.random()*L.length|0];
const kind=id=>id.startsWith('bed')?'bed':id;
export const bedCount=S=>LEVELS[S.pen][0]/2+(S.solo||0),nameOf=id=>kind(id)==='bed'?'Phòng ngủ '+id.slice(3):ROOMS[id].n;
export const openRooms=S=>[...LEVELS.slice(0,S.pen+1).flatMap(l=>l[2]),...[...Array(bedCount(S))].map((_,i)=>'bed'+(i+1))];
/** Bổ sung dữ liệu nhà cho bản lưu mới, cũ, hoặc vừa lên cấp. Đồ đã bày thì giữ nguyên. */
export function fixRooms(S){S.furn??={};S.rooms??={};S.beds??={};S.bedk=S.bedk&&typeof S.bedk==='object'?S.bedk:{};/* bé bạn đã xếp phòng tay */S.solo??=0;S.styles??={w:[0],f:[0]};
 // Phòng nghe nhạc đã bỏ: trả đồ về kho, đưa các bé trong đó ra sảnh
 if(S.rooms.music){for(const i of S.rooms.music.items||[])if(FURN[i.k])S.furn[i.k]=(S.furn[i.k]||0)+1;delete S.rooms.music}for(const p of[...S.pets,...(S.g?.rest||[])])if(p.r==='music')p.r='hall';
 for(const id of[...openRooms(S),...(S.lab?['lab']:[])]){ /* lab: phòng bí mật, không nằm trong openRooms nên các bé không tự vào */ const d=ROOMS[kind(id)];if(!S.rooms[id]?.items)S.rooms[id]={w:d.wall,f:d.floor,items:d.items.map(i=>({...i}))};const r=S.rooms[id];r.items=r.items.filter(i=>FURN[i.k]);if(!WALLS[r.w])r.w=0;if(!FLOORS[r.f])r.f=0;for(const[a,v]of[['w',r.w],['f',r.f]])if(!S.styles[a].includes(v))S.styles[a].push(v)}
 // giường: mỗi phòng tối đa 2 bé, ưu tiên phòng còn trống
 const n=bedCount(S),ids=[...S.pets,...(S.g?.rest||[])].map(p=>p.id),cnt=Array(n+1).fill(0);for(const k in S.beds)if(!ids.includes(k)||!(S.beds[k]>=1&&S.beds[k]<=n)||cnt[S.beds[k]]>=2)delete S.beds[k];else cnt[S.beds[k]]++;
 for(const p of S.pets)if(!S.beds[p.id]){let b=0;for(let i=1;i<=n;i++)if(cnt[i]<2&&(!b||cnt[i]<cnt[b]))b=i;if(b){S.beds[p.id]=b;cnt[b]++}}}
export const mates=(S,n)=>S.pets.filter(p=>S.beds[p.id]===n).map(p=>p.id);
/** Các bé tự chọn phòng ngủ và bạn cùng phòng (người dùng yêu cầu 26/12/2026). Bé bạn đã xếp tay (S.bedk) và bé trong yen thì ở yên.
 *  diem(a,b): hai bé thân nhau bao nhiêu; rieng(id): bé thích ở một mình. Trả về các bé đã đổi phòng. */
export function tuChon(S,diem,rieng,yen=[]){for(const k in S.beds)if(!S.pets.some(p=>p.id===k))delete S.beds[k];/* bé nghỉ trong chuồng không giữ phòng */const n=bedCount(S),cu={...S.beds},giu=S.pets.map(p=>p.id).filter(i=>(S.bedk?.[i]||yen.includes(i))&&cu[i]),tu=S.pets.map(p=>p.id).filter(i=>!giu.includes(i)),o=Array.from({length:n+1},()=>[]),moi={};for(const i of giu){moi[i]=cu[i];o[cu[i]].push(i)}
 const cungCu=(a,b)=>cu[a]&&cu[a]===cu[b],v=(a,b)=>{const d=diem(a,b);return d>0?d*(cungCu(a,b)?1.3:1)+(cungCu(a,b)?6:0)-(rieng(a)?25:0)-(rieng(b)?25:0):0},L=[]; // đang ở chung thì ngại đổi
 tu.forEach((a,i)=>{for(const b of tu.slice(i+1))if(v(a,b)>0)L.push([v(a,b),a,b]);for(const b of giu)if(o[cu[b]].length<2&&v(a,b)>0)L.push([v(a,b),a,b])});L.sort((x,y)=>y[0]-x[0]);
 const trong=()=>o.map((q,i)=>i).filter(i=>i&&!o[i].length),vao=(i,r)=>{moi[i]=r;o[r].push(i)},chon=(...A)=>{const T=trong();for(const a of A)if(T.includes(cu[a]))return cu[a];return T[0]};
 for(const[,a,b]of L){if(moi[a])continue;if(giu.includes(b)){if(o[moi[b]].length<2)vao(a,moi[b])}else if(!moi[b]){const r=chon(a,b);if(!r)continue;vao(a,r);vao(b,r)}}
 const con=tu.filter(i=>!moi[i]).sort((a,b)=>rieng(b)-rieng(a));for(const i of con){let r=chon(i);if(!r){const T=o.map((q,k)=>k).filter(k=>k&&o[k].length<2);r=T.includes(cu[i])?cu[i]:T.sort((a,b)=>(o[a][0]?rieng(o[a][0]):0)-(o[b][0]?rieng(o[b][0]):0))[0]}if(r)vao(i,r)}
 if(S.pets.some(p=>!moi[p.id]&&cu[p.id]))return[];for(const i in moi)S.beds[i]=moi[i];return tu.filter(i=>moi[i]&&moi[i]!==cu[i])}
/** Chuyển bé sang phòng n; phòng đầy thì đổi chỗ với bé thứ hai. */
export function moveBed(S,id,n){if(!(n>=1&&n<=bedCount(S))||S.beds[id]===n)return;const m=mates(S,n);if(m.length>=2)S.beds[m[1]]=S.beds[id];S.beds[id]=n}
/** Mô tả phòng cho house.js. */
export function describe(S,id){const r=S.rooms[id]||S.rooms.hall,k=kind(id),rooms=openRooms(S);return{id,kind:k,n:nameOf(id),wall:WALLS[r.w],floor:FLOORS[r.f],window:ROOMS[k].window,items:r.items,ban:r.ban||[],
 doors:id==='hall'?[{s:-1,n:'Bếp',to:'kitchen'},{s:1,n:'Phòng ngủ',to:'bed1'}]:[{s:-1,n:'Sảnh',to:'hall'}],juke:id==='hall'}}
/** Vị trí giường thứ i trong phòng: {x (tỉ lệ), z}. */
export function bedSpot(S,id,i){const b=(S.rooms[id]?.items||[]).filter(o=>o.k.startsWith('bed'));return b[i%Math.max(1,b.length)]||null}

/** Khay trang trí: chọn đồ để bày, đổi tường, đổi sàn. */
export function createDecor(G){
 const el=document.createElement('section');el.id='decor';el.hidden=true;el.setAttribute('aria-label','Trang trí phòng');G.root.append(el);
 let tab='mine',html='',pics={};
 const pic=k=>{if(!pics[k]){const f=FURN[k],q=document.createElement('canvas');q.width=q.height=112;const g=q.getContext('2d'),w=Math.max(.6,f.w)*100,h=f.flat?w*.5:260,s=Math.min(100/w,f.flat?1:100/h,1.1);g.translate(56,f.flat?60:f.wall?104+(77+(f.cao||0))*s:106);g.scale(s,s);try{f.front(g,0,{calm:true,night:0})}catch{}pics[k]=q.toDataURL()}return pics[k]};
 const cur=()=>G.S.rooms[G.room];
 /* Gợi ý: xếp giúp và phong cách trọn phòng. Đồ thay ra luôn về kho, hoàn tác được một lần. */
 let undo=null;
 const shot=(k,i,t)=>pics[k+'/'+i]??=(()=>{const q=document.createElement('canvas');q.width=280;q.height=190;const g=q.getContext('2d');g.scale(.5,.5);roomPic(g,WALLS[t.w],FLOORS[t.f],themeItems(t,k));return q.toDataURL()})();
 const themeCost=t=>{const S=G.S,L=lack(themeItems(t,kind(G.room)),cur().items,S.furn);return{L,n:L.length,p:L.reduce((a,k)=>a+FURN[k].price,0)+(S.styles.w.includes(t.w)?0:WALLS[t.w].price)+(S.styles.f.includes(t.f)?0:FLOORS[t.f].price)}};
 const lay=(id,items)=>{const S=G.S,r=S.rooms[id];for(const o of r.items)S.furn[o.k]=(S.furn[o.k]||0)+1;r.items=[];for(const o of items)if(S.furn[o.k]>0){S.furn[o.k]--;r.items.push({...o})}},keep=ids=>undo=Object.fromEntries(ids.map(id=>{const r=G.S.rooms[id];return[id,{w:r.w,f:r.f,items:r.items.map(o=>({...o}))}]}));
 function auto(v){const S=G.S,ids=v==='*'?openRooms(S):[G.room];keep(ids);for(const id of ids)lay(id,autoItems(kind(id),S.rooms[id].items,ids.length>1?{}:S.furn));G.house.pick(null);G.SFX.up();G.save();G.tip(v==='*'?`Đã xếp lại ${ids.length} phòng bằng đồ của từng phòng`:'Xếp xong rồi. Chưa ưng thì bấm lại để đổi kiểu')}
 function theme(t){const S=G.S,c=themeCost(t);if(S.coins<c.p)return;keep([G.room]);S.coins-=c.p;for(const k of c.L)S.furn[k]=(S.furn[k]||0)+1;for(const[a,v]of[['w',t.w],['f',t.f]])if(!S.styles[a].includes(v))S.styles[a].push(v);lay(G.room,themeItems(t,kind(G.room)));Object.assign(cur(),{w:t.w,f:t.f});G.house.pick(null);G.SFX.up();G.save(true);G.tip(`Phòng đã theo phong cách ${t.n.toLowerCase()}`)}
 function back(){for(const id in undo)if(G.S.rooms[id]){lay(id,undo[id].items);Object.assign(G.S.rooms[id],{w:undo[id].w,f:undo[id].f})}undo=null;G.house.pick(null);G.save();G.tip('Đã trả lại như trước. Món vừa mua nằm trong kho')}
 function draw(){if(el.hidden)return;const S=G.S,r=cur(),it=G.house.picked,tb=(k,n)=>`<button data-tab="${k}" aria-pressed="${tab===k}">${n}</button>`;let h=`<div class="dc-top"><strong>${nameOf(G.room)}</strong>${tb('goi','Gợi ý')}${tb('mine','Đồ đang có')}${tb('shop','Mua đồ')}${tb('w','Tường')}${tb('f','Sàn')}<button data-paint>Sơn nhà</button><button class="dc-done" data-done>Xong</button></div>`;
  h+=it?`<div class="dc-sel"><span>${FURN[it.k].n}</span><button data-back>Cất vào kho</button></div>`:'<p class="dc-hint">Kéo đồ trong phòng để dời chỗ. Chạm một món để chọn.</p>';
  if(tab==='goi'){const k=kind(G.room);h+=`<div class="dc-list dc-goi">${undo?'<button data-undo><span class="dc-ic">↩</span><b>Hoàn tác</b><small>Trả như trước</small></button>':''}<button data-auto="1"><span class="dc-ic">${G.svg('home')}</span><b>Xếp giúp phòng này</b><small>Đồ đang có, miễn phí</small></button><button data-auto="*"><span class="dc-ic">${G.svg('home')}${G.svg('home')}</span><b>Xếp giúp mọi phòng</b><small>Đồ đang có, miễn phí</small></button>${THEMES.map((t,i)=>{const c=themeCost(t);return`<button data-theme="${i}" ${S.coins<c.p?'disabled':''}><img class="dc-w" src="${shot(k,i,t)}" alt=""><b>${t.n}</b><small>${c.p?`${c.p} xu${c.n?`, mua ${c.n} món`:', màu sơn'}`:'Miễn phí'}</small></button>`}).join('')}</div>`}
  else if(tab==='mine'){const L=Object.keys(S.furn).filter(k=>S.furn[k]>0&&FURN[k]);h+=`<div class="dc-list">${L.map(k=>`<button data-put="${k}"><img src="${pic(k)}" alt=""><b>${FURN[k].n}</b><small>Có ${S.furn[k]}</small></button>`).join('')||'<p>Kho trống. Mua thêm ở thẻ Mua đồ, hoặc mua rẻ hơn ở chợ.</p>'}</div>`}
  else if(tab==='shop')h+=`<div class="dc-list">${Object.entries(FURN).filter(([,f])=>!f.mall&&!f.lab).map(([k,f])=>`<button data-buy="${k}" ${S.coins<f.price?'disabled':''}><img src="${pic(k)}" alt=""><b>${f.n}</b><small>${f.price} xu</small></button>`).join('')}<p>Kiểu mới có ở trung tâm thương mại trong thành phố.</p></div>`;
  else{const A=tab==='w'?WALLS:FLOORS,own=S.styles[tab];h+=`<div class="dc-list">${A.map((s,i)=>`<button data-style="${i}" aria-pressed="${r[tab]===i}" ${!own.includes(i)&&S.coins<s.price?'disabled':''}><span class="dc-sw" style="background:${tab==='w'?`linear-gradient(${s.wain},${s.wain}) bottom/100% 34% no-repeat,repeating-linear-gradient(90deg,${s.a} 0 9px,${s.b} 9px 18px)`:`linear-gradient(90deg,${s.c.map((c,j)=>`${c} ${j*25}% ${j*25+25}%`).join(',')})`}"></span><b>${s.n}</b><small>${r[tab]===i?'Đang dùng':own.includes(i)?'Đã có':s.price+' xu'}</small></button>`).join('')}</div>`}
  if(h===html)return;const a=document.activeElement,f=el.contains(a)?JSON.stringify(a.dataset):null,old=el.querySelector('.dc-list'),sc=old?.scrollLeft||0,st=old?.scrollTop||0,same=el.dataset.tab===tab;html=h;el.innerHTML=h;el.dataset.tab=tab;if(same){const l=el.querySelector('.dc-list');l.scrollLeft=sc;l.scrollTop=st}
  if(f)[...el.querySelectorAll('button:enabled')].find(b=>JSON.stringify(b.dataset)===f)?.focus({preventScroll:true})}
 function put(k){const f=FURN[k],r=cur();if(r.items.length>=26)return G.tip('Phòng này nhiều đồ quá rồi');G.S.furn[k]--;const o={k,x:0,z:f.wall?10.97:7};r.items.push(o);G.house.pick(o);G.save()}
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset,S=G.S;
  if(D.tab)tab=D.tab;else if('paint'in D){close();return G.son.open('phong',G.room)}else if('done'in D)return close();else if(D.auto)auto(D.auto);else if(D.theme)theme(THEMES[+D.theme]);else if('undo'in D)back();else if('back'in D){const it=G.house.picked,r=cur(),i=r.items.indexOf(it);if(i>=0){r.items.splice(i,1);S.furn[it.k]=(S.furn[it.k]||0)+1;G.house.pick(null);G.save()}}
  else if(D.put)put(D.put);else if(D.buy){const f=FURN[D.buy];if(S.coins<f.price)return;S.coins-=f.price;S.furn[D.buy]=(S.furn[D.buy]||0)+1;G.SFX.coin();put(D.buy)}
  else if(D.style){const i=+D.style,s=(tab==='w'?WALLS:FLOORS)[i];if(!S.styles[tab].includes(i)){if(S.coins<s.price)return;S.coins-=s.price;S.styles[tab].push(i);G.SFX.coin()}cur()[tab]=i;G.save()}
  G.ui();draw()};
 function open(){tab='goi';undo=null;el.hidden=false;html='';G.house.edit(true);document.body.classList.add('decorating');draw()}
 function close(){if(el.hidden)return;el.hidden=true;G.house.edit(false);document.body.classList.remove('decorating');G.save()}
 return{open,close,draw,get on(){return!el.hidden},get height(){return el.offsetHeight}}}
