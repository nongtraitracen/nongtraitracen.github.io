// SƠN NHÀ và SƠN QUÁN: bảng màu, bảng chọn có xem thử, tiền sơn. S.son = {home:{phần: số màu}, quan:{...}, own:{'home.tuong':[số màu đã mua]},
// kieu: id kiểu nhà đang dùng, kieus: [id đã mua], mau: {id: màu sơn lần trước của kiểu đó}} (các kiểu ở nha-skin.js)
// Màu số 0 là màu gốc. pho.js và quan-map.js nhận màu qua tham số C (homeC, quanC); không truyền thì vẽ màu gốc.
import {bistroArt} from './pho.js?v=1225180104';
import {SKINS,skinOf} from './nha-skin.js?v=1225180104';
import {quan as quanMap} from './quan-map.js?v=1225180104';
import {FURN,WALLS,FLOORS} from './furniture.js?v=1225180104';
import {openRooms,nameOf} from './rooms.js?v=1225180104';
import {MIXES,roomPic} from './goi-y.js?v=1225180104';
import {SETS} from './tttm.js?v=1225180104';
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
/** Trộn màu a với b theo tỉ lệ k. */
export const mix=(a,b,k)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const dk=(c,k=.14)=>mix(c,'#3a1f2a',k),lt=(c,k=.22)=>mix(c,'#ffffff',k);
const PART={
 home:{n:'Ngôi nhà',p:{
  tuong:['Tường',[['Kem sữa','#fff1d8',0],['Hồng phấn','#ffdce4',60],['Xanh mây','#d6ecf7',60],['Bạc hà','#d8f0dc',60],['Vàng bơ','#ffe9a3',80],['Oải hương','#e6dcf7',80],['Cam đào','#ffd2b3',100],['Trắng tuyết','#fbfbf8',120]]],
  mai:['Mái',[['Đỏ ngói','#c5523d',0],['Xanh biển','#3f78b5',100],['Xanh rêu','#4f8a52',100],['Hồng dâu','#d9608a',120],['Tím nho','#7b5fb0',120],['Nâu ca cao','#7a5140',120],['Vàng nghệ','#d99a2b',160],['Xanh đêm','#33456e',200]]],
  cua:['Cửa',[['Gỗ nâu','#a9623a',0],['Đỏ táo','#c23b45',60],['Xanh lục','#3f8a5f',60],['Xanh dương','#3f7fb8',60],['Hồng','#e07a9d',80],['Vàng','#e0a52f',80],['Tím','#8a68bd',100],['Trắng ngà','#e9dcc4',120]]]}},
 quan:{n:'Nhà hàng',p:{
  mat:['Mặt tiền',[['Cam gạch','#e8785a',0],['Hồng kẹo','#ef8fae',80],['Xanh ngọc','#5fb3a8',80],['Xanh trời','#6fa9d8',80],['Vàng mật','#eeb54f',100],['Tím khoai','#a183cc',100],['Xanh lá trà','#86b36a',120],['Kem trắng','#f2e6d2',140]]],
  mai:['Mái',[['Xanh khói','#3f5b7a',0],['Đỏ ngói','#b8483a',100],['Xanh rêu','#4b7d53',100],['Nâu ca cao','#6f4a3a',100],['Tím nho','#6d529c',120],['Hồng dâu','#c75a80',120],['Vàng nghệ','#cf9430',160],['Đen tuyền','#3a3b48',200]]],
  hien:['Mái hiên',[['Đỏ sọc','#d9483f',0],['Xanh lá sọc','#3f9a5f',60],['Xanh dương sọc','#3f84c4',60],['Hồng sọc','#ec7299',60],['Vàng sọc','#eeae36',80],['Tím sọc','#8a68bd',80],['Cam sọc','#ef8243',100],['Nâu sọc','#8a5a3f',120]]],
  tuong:['Tường trong quán',[['Vàng kem','#ffe3ba',0],['Hồng phấn','#ffd9e0',80],['Xanh bạc hà','#d3eedd',80],['Xanh mây','#d3e8f5',80],['Vàng chanh','#fbf0a8',100],['Oải hương','#e4daf5',100],['Cam đào','#ffcdaa',120],['Trắng sứ','#f7f3ea',140]]],
  san:['Sàn',[['Gỗ mật ong','#cf8c56',0],['Gỗ óc chó','#91603f',80],['Gỗ sáng','#e6bf8c',80],['Gỗ hồng','#cf8b85',100],['Gỗ xanh lam','#8fb0bd',100],['Gỗ xám','#a89f98',120],['Gỗ lục nhạt','#a3b98a',120],['Gỗ mun','#5c4650',160]]]}}};
export const fixSon=S=>{const q=S.son??={};for(const w in PART){q[w]??={};for(const k in PART[w].p)if(!PART[w].p[k][1][q[w][k]])q[w][k]=0}q.own??={};
 if(!Array.isArray(q.kieus))q.kieus=[];if(!q.kieus.includes('goc'))q.kieus.unshift('goc');if(!q.kieus.includes(q.kieu)||skinOf(q.kieu).id!==q.kieu)q.kieu='goc';if(!q.mau||typeof q.mau!=='object')q.mau={};for(const i in q.mau){const m=q.mau[i]=Object(q.mau[i]);for(const k in PART.home.p)if(!PART.home.p[k][1][m[k]])m[k]=0}};
const at=(w,k,c)=>PART[w].p[k][1][c?.[k]||0]?.[1],is=(c,k)=>(c?.[k]||0)>0;
/** Bộ màu cho house() trong pho.js; phần nào còn màu gốc thì để trống. */
export function homeC(c){const C={};if(is(c,'tuong')){const a=at('home','tuong',c);C.W=[a,dk(a,.1)]}if(is(c,'mai')){const a=at('home','mai',c);C.R=[lt(a,.12),a,lt(a,.3)];const b=dk(a,.3);C.R2=[lt(b,.12),b,lt(b,.26)];C.E=dk(a,.3)}if(is(c,'cua')){const a=at('home','cua',c);C.D=[a,dk(a,.24)]}return C}
/** Vẽ ngôi nhà ngoài sân theo kiểu nhà và màu sơn đang dùng. */
const veNha=(g,o,son)=>skinOf(son?.kieu).art(g,{...o,C:homeC(son?.home)});
/** Nhà vẽ tốn nhiều nét nên chỉ vẽ một lần ra ảnh riêng, đổi kiểu, màu, giờ hay cỡ thì mới vẽ lại. */
const KHO=new Map();
export function nhaArt(g,o,son){const m=g.getTransform(),z=Math.hypot(m.a,m.b)||1,c=z<=1?1:z<=2?2:3.5,n=Math.round((o.n||0)*8)/8,k=[son?.kieu,JSON.stringify(son?.home||0),n,c].join('|');let q=KHO.get(k);
 if(!q){if(typeof document==='undefined')return veNha(g,o,son);q=document.createElement('canvas');q.width=Math.ceil(330*c);q.height=Math.ceil(270*c);const h=q.getContext('2d');h.scale(c,c);h.translate(165,240);veNha(h,{...o,n},son);if(KHO.size>7)KHO.delete(KHO.keys().next().value);KHO.set(k,q)}
 g.drawImage(q,-165,-240,330,270)}
/** Viền ngoài của kiểu nhà đang dùng, để vẽ ánh sáng khi rê chuột. */
export const nhaVien=son=>skinOf(son?.kieu).v;
export function quanC(c){const C={};if(is(c,'mat')){const a=at('quan','mat',c);C.M=[a,dk(a,.1),lt(a,.3)]}if(is(c,'mai')){const a=at('quan','mai',c);C.R=[lt(a,.12),a,lt(a,.3)]}if(is(c,'hien'))C.A=at('quan','hien',c);
 if(is(c,'tuong')){const a=at('quan','tuong',c),b=dk(a,.3);C.T={a:lt(a,.25),b:a,w:b,p:lt(b,.16),q:lt(b,.06),e:dk(b,.35),d:dk(b,.5)}}if(is(c,'san')){const a=at('quan','san',c);C.F=[lt(a,.08),dk(a,.1),dk(a,.42)]}return C}

export function createSon(G){
 // who: home (ngoài nhà), quan, hoặc phong (tường và sàn của phòng room; room '*' là mọi phòng, màu lưu ở S.rooms, đã mua ở S.styles)
 let who='home',room='hall',draft=null,pics={};
 const IN={tuong:['Tường',WALLS.map(w=>[w.n,w.a,w.price])],san:['Sàn',FLOORS.map(f=>[f.n,f.c[0],f.price])]},KEY={tuong:'w',san:'f'};
 const part=()=>who==='phong'?IN:PART[who].p,now=()=>{if(who!=='phong')return who==='quan'?{...G.S.son.quan,bo:G.S.quan.bo}:{...G.S.son.home,kieu:G.S.son.kieu};const r=G.S.rooms[room]||G.S.rooms.hall;return{tuong:r.w,san:r.f}};
 const has=(k,i)=>who==='phong'?G.S.styles[KEY[k]].includes(i):!i||(G.S.son.own[who+'.'+k]||[]).includes(i),price=d=>Object.keys(part()).reduce((a,k)=>a+(has(k,d[k])?0:part()[k][1][d[k]][2]),0)+(d.bo&&!G.S.quan.bos.includes(d.bo)?SETS[d.bo][1]:0)+(d.kieu&&!G.S.son.kieus.includes(d.kieu)?skinOf(d.kieu).price:0),cost=()=>price(draft),mixOf=m=>{const d={};Object.keys(part()).forEach((k,i)=>d[k]=m[i+1]);if(who==='quan')d.bo=m[6];return d},
  // màu số 0 của nhà là màu riêng của từng kiểu nhà
  hue=(k,i)=>who==='home'&&!i?skinOf(draft.kieu).c[['tuong','mai','cua'].indexOf(k)]:part()[k][1][i][1],hueN=(k,i)=>who==='home'&&!i&&draft.kieu!=='goc'?'Màu gốc':part()[k][1][i][0],same=()=>who==='phong'&&room==='*'?openRooms(G.S).every(id=>G.S.rooms[id].w===draft.tuong&&G.S.rooms[id].f===draft.san):Object.entries(now()).every(([k,v])=>draft[k]===v);
 const moi=()=>who==='home'&&!G.S.son.kieus.includes(draft.kieu);
 const inside=g=>roomPic(g,WALLS[draft.tuong],FLOORS[draft.san],(G.S.rooms[room]||G.S.rooms.hall).items);
 /** Hình nhỏ của một kiểu nhà, vẽ một lần. */
 const nho={},thumb=s=>nho[s.id]??=cv(300,240,g=>{g.translate(154,220);g.scale(.98,.98);s.art(g,{})});
 const cv=(w,h,f)=>{const q=document.createElement('canvas');q.width=w;q.height=h;f(q.getContext('2d'));return q.toDataURL()};
 /** Ảnh xem thử theo màu đang chọn. */
 function shot(){const key=who+room+JSON.stringify(draft);if(pics.k===key)return pics.h;let h;
  if(who==='phong')h=`<img class="sn-p" alt="Xem thử trong phòng" src="${cv(560,380,inside)}">`;
  else if(who==='home')h=`<img class="sn-p sn-nha" alt="Xem thử ngôi nhà" src="${cv(560,380,g=>{const s=g.createLinearGradient(0,0,0,300);s.addColorStop(0,'#8fd3f0');s.addColorStop(1,'#e2f5ee');g.fillStyle=s;g.fillRect(0,0,560,380);g.fillStyle='#7fc05a';g.fillRect(0,310,560,70);g.translate(290,335);g.scale(1.42,1.42);nhaArt(g,{},{kieu:draft.kieu,home:draft})})}">`;
  else h=`<div class="sn-2"><img class="sn-p" alt="Xem thử mặt tiền" src="${cv(460,380,g=>{const s=g.createLinearGradient(0,0,0,300);s.addColorStop(0,'#8fd3f0');s.addColorStop(1,'#fff0d8');g.fillStyle=s;g.fillRect(0,0,460,380);g.fillStyle='#e3d1c5';g.fillRect(0,325,460,55);g.translate(230,345);g.scale(1.42,1.42);bistroArt(g,G.S.quan.n,0,{C:quanC(draft)})})}"><img class="sn-p" alt="Xem thử trong quán" src="${cv(460,380,g=>{const e={W:575,H:475,HZ:205},O=quanMap.layout({...e,nar:false,T:[3,0,0],pots:2});g.scale(.8,.8);O.tables=O.tables.slice(0,3);quanMap.paint(g,{...e,O,son:quanC(draft)});quanMap.live(g,{...e,O,t:0,calm:true,q:{name:G.S.quan.n,bo:draft.bo}});quanMap.objects(O)[0].draw(g);O.tables.forEach(t=>G.resto.tableArt(g,t,draft.bo))})}"></div>`;
  pics={k:key,h};return h}
 /** Bảng được dựng lại thì hàng tên phòng giữ nguyên chỗ đang cuộn; seen: cuộn tới phòng đang chọn. */
 let left=0;const keep=()=>requestAnimationFrame(()=>{const t=document.querySelector('.sn-t');if(t&&!t.dataset.k){t.dataset.k=1;t.scrollLeft=left;t.addEventListener('scroll',()=>left=t.scrollLeft,{passive:true})}}),seen=()=>requestAnimationFrame(()=>{const t=document.querySelector('.sn-t'),b=t?.querySelector('[aria-pressed=true]');if(b){const x=b.offsetLeft-t.offsetLeft;t.scrollLeft=left=Math.max(0,x-(t.clientWidth-b.offsetWidth)/2)}});
 function view(v){if(v!=='son')return null;keep();draft??=now();const c=cost(),S=G.S,tab=(w,r,n)=>`<button data-son="${w}" ${r?`data-rm="${r}"`:''} aria-pressed="${who===w&&(!r||room===r)}">${n}</button>`,tabs=who==='quan'?'':`<div class="dx-f sn-t">${tab('home','','Bên ngoài')}${tab('phong','*','Mọi phòng')}${openRooms(S).map(id=>tab('phong',id,nameOf(id))).join('')}</div>`;
  return{t:`Sơn ${who==='quan'?'nhà hàng':'nhà'}, bạn có ${S.coins} xu`,h:`${tabs}${shot()}<div class="acts sn-a"><button class="buy big" data-snok ${same()||S.coins<c?'disabled':''}>${same()?who==='home'?'Đang dùng':'Đang dùng màu này':c?`${moi()?'Mua':'Sơn'} ${G.svg('coin')}${c}`:who==='home'&&draft.kieu!==S.son.kieu?'Đổi nhà, miễn phí':'Sơn, miễn phí'}</button>${same()?'':'<button class="buy alt" data-snx>Trả lại như cũ</button>'}</div>${!same()&&S.coins<c?`<p>Còn thiếu ${c-S.coins} xu.</p>`:who==='phong'?`<p>${room==='*'?'Sơn một lần cho tất cả các phòng đang mở. ':''}Mua một màu là dùng được cho mọi phòng.</p>`:who==='home'?`<p>${skinOf(draft.kieu).s} Bấm để xem thử, ưng rồi mới trả tiền. Đã mua thì đổi lại miễn phí.</p>`:'<p>Bấm màu để xem thử, ưng rồi mới trả tiền. Màu đã mua thì đổi lại miễn phí.</p>'}${who==='home'?`<h3>Kiểu nhà</h3><div class="sn-k">${SKINS.map(s=>{const co=S.son.kieus.includes(s.id);return`<button data-snk="${s.id}" aria-pressed="${draft.kieu===s.id}"><img alt="" src="${thumb(s)}"><b>${s.n}</b><small>${s.id===S.son.kieu?'Đang dùng':co?'Đã có':G.svg('coin')+s.price}</small></button>`}).join('')}</div>`:''}<h3>Gợi ý phối sẵn</h3><div class="sn-g">${MIXES[who].map((m,i)=>{const d=mixOf(m),p=price(d),on=Object.entries(d).every(([k,v])=>draft[k]===v);return`<button data-snm="${i}" aria-pressed="${on}"><span>${Object.keys(part()).slice(0,3).map(k=>`<i style="background:${hue(k,d[k])}"></i>`).join('')}</span><b>${m[0]}</b><small>${p?p+' xu':'Miễn phí'}</small></button>`}).join('')}<button data-snm="r"><span class="sn-q">?</span><b>Ngẫu nhiên</b><small>Bấm thử xem</small></button></div>${who==='quan'?`<h3>Bộ bàn, ghế, đèn</h3><div class="dx-f">${['',...Object.keys(SETS)].map(k=>`<button data-snb="${k}" aria-pressed="${draft.bo===k}">${k?SETS[k][0]:'Bộ gốc'}<small>${!k||S.quan.bos.includes(k)?'Đã có':SETS[k][1]+' xu'}</small></button>`).join('')}</div>`:''}${Object.entries(part()).map(([k,[n,L]])=>`<h3>${n}: ${hueN(k,draft[k]).toLowerCase()}</h3><div class="sn-l">${L.map(([,,p],i)=>`<button data-sn="${k}.${i}" aria-pressed="${draft[k]===i}" aria-label="${hueN(k,i)}${has(k,i)?', đã có':`, ${p} xu`}"><i style="background:${hue(k,i)}"></i><small>${has(k,i)?'Đã có':p}</small></button>`).join('')}</div>`).join('')}`}}
 function click(D){if('son'in D){who=D.son;if(D.rm)room=D.rm;draft=null;G.open('son');seen();return true}if(D.sn){const[k,i]=D.sn.split('.');draft[k]=+i;G.redraw();return true}if('snx'in D){draft=null;G.redraw();return true}if(D.snk){const s=G.S.son,k=skinOf(D.snk).id;draft=k===s.kieu?now():{tuong:0,mai:0,cua:0,...s.mau[k],kieu:k};G.redraw();document.getElementById('dlg').scrollTop=0;return true}if('snb'in D){draft.bo=D.snb;G.redraw();return true}if(D.snm){if(D.snm==='r')for(const k in part())draft[k]=Math.random()*part()[k][1].length|0;else Object.assign(draft,mixOf(MIXES[who][+D.snm]));G.redraw();document.getElementById('dlg').scrollTop=0;return true}
  if('snok'in D){const c=cost(),S=G.S;if(S.coins<c||same())return true;S.coins-=c;if(who==='phong'){for(const k in draft)if(!has(k,draft[k]))S.styles[KEY[k]].push(draft[k]);for(const id of room==='*'?openRooms(S):[room])Object.assign(S.rooms[id],{w:draft.tuong,f:draft.san});G.SFX.up();G.save(true);G.tip(room==='*'?'Cả nhà vừa sơn lại, phòng nào cũng mới':`${nameOf(room)} vừa sơn lại xong`);G.redraw();G.ui();return true}for(const k in part())if(!has(k,draft[k]))(S.son.own[who+'.'+k]??=[]).push(draft[k]);if(who==='quan'){if(draft.bo&&!S.quan.bos.includes(draft.bo))S.quan.bos.push(draft.bo);S.quan.bo=draft.bo}const nha=who==='home'&&draft.kieu!==S.son.kieu;{const{bo,kieu,...c}=draft;if(who==='home'){S.son.mau[S.son.kieu]=S.son.home;if(!S.son.kieus.includes(kieu))S.son.kieus.push(kieu);S.son.kieu=kieu}S.son[who]=c}G.SFX.up();G.repaint();G.save(true);G.closeDlg();G.tip(nha?`${skinOf(S.son.kieu).n} đã dựng xong, các bé thích lắm!`:who==='home'?'Nhà mới sơn xong, nhìn khác hẳn!':'Quán mới sơn xong, khách nào cũng ngoái nhìn');G.ui();return true}return false}
 return{view,click,open(w,r){who=w;if(r)room=r;draft=null;G.open('son');seen()},reset(){draft=null;pics={}}}}
