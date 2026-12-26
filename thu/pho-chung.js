// PHỐ CHUNG: gặp bạn bè ở Thành phố. Mỗi người một bé đại diện, vào cùng phố bằng mã. Đường mạng ở mang.js.
// Chỉ gửi điểm đến, tên, bé và lời chào; xu, đồ đạc vẫn ở nông trại từng người. S.pc: {d ngày, g số quà đã tặng, n số quà đã nhận}
import {FOOD,DISH,INGR} from './cook.js?v=1226154955';
import {ALL} from './crops.js?v=1226154955';
import {coMang,ai,san,vaoPho} from './mang.js?v=1226154955';
const CX_=['f_hao','heart','f_vui','f_buon','f_gian','f_met'],CXN=['Hào hứng','Yêu quá','Vui','Buồn','Dỗi','Buồn ngủ'];
export const NOI=['Chào cả nhà!','Ra đài phun nước chơi đi!','Đi ăn ở quán không?','Đua một trận nhé?','Bé của bạn xinh ghê!','Hôm nay hái được nhiều lắm!','Đợi mình chút nha!','Cảm ơn nhiều nhé!','Haha, vui quá!','Đi theo mình nè!','Mình về nông trại đây!','Hẹn gặp lại nha!'];
const TANG=5,NHAN=15,KEY='pho-chung',CHU='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const nho=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}},ghi=o=>{try{localStorage.setItem(KEY,JSON.stringify({...nho(),...o}))}catch{}};
export const chuanMa=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
/** X: {ten() tên người chơi, vung() khung đi được, chan(x,y) chỗ bị vật cản} */
export function createPho(G,X){
 let on=false,dang=false,mang=null,uid=null,ma='',me=null,mat=false,nguoi=new Map(),so=0,chon=null,be=nho().p||null,bao='',mo_='',choDi=null,xa=0,guiT=0,evT=0,quaCho=new Set();
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,el=document.createElement('section');el.id='pc';el.hidden=true;el.setAttribute('aria-label','Phố chung');
 el.innerHTML=`<button class="pc-vao" data-pc="sanh">${G.svg('talk')}<b>Chơi chung</b></button><button class="pc-ten" data-pc="sanh"></button><div class="pc-the" hidden></div><div class="pc-noi" hidden>${NOI.map((t,i)=>`<button data-pcn="${i}">${t}</button>`).join('')}</div><div class="pc-bar">${CX_.map((k,i)=>`<button data-pce="${i}" aria-label="${CXN[i]}" title="${CXN[i]}">${G.svg(k)}</button>`).join('')}<button class="pc-n" data-pc="noi">${G.svg('talk')}<span>Nói</span></button></div>`;
 G.root.append(el);const $=s=>el.querySelector(s);
 const px=e=>{const v=X.vung();return[v.x0+e.x*(v.x1-v.x0),v.y0+e.y*(v.y1-v.y0)]},tile=(x,y)=>{const v=X.vung();return[+cl((x-v.x0)/(v.x1-v.x0),0,1).toFixed(4),+cl((y-v.y0)/(v.y1-v.y0),0,1).toFixed(4)]};
 /** Đường vòng qua vật cản, mỗi máy tự tính; mạng chỉ gửi điểm đến. Toạ độ L là 0..1 như e.x, e.y. */
 const di_=(e,x,y)=>{e.tx=x;e.ty=y;const v=X.vung(),L=X.duong(...px(e),...px({x,y}));e.L=L.slice(0,-1).map(([a,b])=>[(a-v.x0)/(v.x1-v.x0),(b-v.y0)/(v.y1-v.y0)])};
 const ngay=()=>{const d=G.S.pc??={};if(d.d!==G.S.day)Object.assign(d,{d:G.S.day,g:0,n:0});return d};
 /** Bé đi cùng: bé đã chọn, chưa chọn thì lấy bé đang làm avatar, không có nữa thì bé đầu tiên. */
 const beO=()=>[be,X.av?.()].find(i=>i&&G.pets.some(q=>q.id===i))||G.pets[0]?.id;
 const oPho=()=>G.S?.map==='city'&&!G.house.on;

 /* ---------- Nhận từ mạng ---------- */
 const nghe={
  nguoi(id,d){if(!d){const e=nguoi.get(id);if(e&&e!==me){nguoi.delete(id);if(on)G.tip(`${e.n} đã rời phố`);if(chon===id)the(null)}return hud()}
   const p=G.PETS[d.p]?d.p:'haru',x=cl(+d.x||0,0,1),y=cl(+d.y||0,0,1);let e=nguoi.get(id);
   if(!e){e={id,n:String(d.n||'Bạn').slice(0,16),p,x,y,tx:x,ty:y,dir:'D',st:'idle',at:Math.random()*2,ev:d.ev,line:'',lt:0,ic:'',it:0};nguoi.set(id,e);G.load(p);if(id===uid)me=e;else if(on&&Date.now()-so>2500){G.tip(`${e.n} vừa vào phố`);G.SFX.pat()}return hud()}
   if(e.p!==p){e.p=p;G.load(p)}if(id!==uid&&(e.tx!==x||e.ty!==y))di_(e,x,y);if(d.ev&&d.ev!==e.ev){e.ev=d.ev;if(id!==uid)dien(e,d.ev)}},
  qua(id,q){if(quaCho.has(id))return;quaCho.add(id);const d=ngay(),k=String(q?.k||'');mang?.xong(id);if(!hopLe(k)||d.n>=NHAN)return;d.n++;G.stash(k,1);G.SFX.up();G.tip(`${String(q.n||'Bạn').slice(0,16)} tặng bạn ${ten(k)}`);const e=[...nguoi.values()].find(e=>e.id===q.tu);if(e)tim(e);if(me)tim(me);G.save();G.ui()},
  mat(v){if(mat!==v){mat=v;if(on)G.tip(v?'Mất mạng, đang nối lại…':'Đã nối lại phố chung');hud()}}};
 const hopLe=k=>!!(FOOD[k]||ALL[k]||INGR[k]),ten=k=>(FOOD[k]?.[0]||ALL[k]?.n||INGR[k]?.n||DISH[k]?.n||k).toLowerCase();
 const tim=e=>{const[x,y]=px(e);for(let i=0;i<4;i++)G.fx({m:'city',k:'heart',x:x+G.rnd(-18,18),y:y-90-i*8,vx:G.rnd(-12,12),vy:-50,l:1,s:22})};
 /** Diễn một việc: cx cảm xúc, noi câu nói, chao chào ai đó. */
 function dien(e,ev){const[k,v]=String(ev).split(':');if(k==='cx'&&CX_[v]){e.ic=CX_[v];e.it=3.2;if(v<3)vui(e)}else if(k==='noi'&&NOI[v]){e.line=NOI[v];e.lt=4.2}else if(k==='chao'){e.line='Chào bạn!';e.lt=3;vui(e);if(v===uid){tim(e);G.SFX.coin();G.tip(`${e.n} chào bạn`)}}}
 const vui=e=>{if(e.st!=='move'){e.st='happy';e.het=1.6;e.at=0}};
 function gui(k,v){if(!on||performance.now()-evT<700)return false;evT=performance.now();const ev=`${k}:${v}:${Date.now()%1e6}`;me.ev=ev;mang.gui({ev});dien(me,ev);return true}

 /* ---------- Vào, ra ---------- */
 async function vao(moi,m){if(dang)return;const p=beO();if(!p)return loi_('Bạn cần có ít nhất một bé để đi chơi phố.');m=chuanMa(m);if(!moi&&m.length<5)return loi_('Mã phố có 6 chữ và số.');
  dang=true;loi_('');try{let u=await ai(false);if(!u){loi_('Đang mở cửa sổ đăng nhập Google…');u=await ai(true)}loi_('Đang vào phố…');uid=u.id;nguoi=new Map();me=null;so=Date.now();
   let x,y;const cho_=()=>[x,y]=[.5+Math.random()*.1,.6+Math.random()*.1].map(v=>+v.toFixed(3));cho_();for(let i=0;i<30&&X.chan(...px({x,y}));i++)cho_();const toi={n:(X.ten()||'Bạn').slice(0,16),p,x,y,ev:'vao:0:0'};
   for(let i=0;;i++){ma=moi?Array.from({length:6},()=>CHU[Math.random()*CHU.length|0]).join(''):m;try{mang=await vaoPho(ma,moi,uid,toi,nghe);break}catch(e){if(e.k!=='trung'||i>4)throw e}}
   if(!me)nghe.nguoi(uid,toi);on=true;be=p;ghi({ma,p,mo:1});loi_('');G.closeDlg();if(G.S.map!=='city')G.show('city');G.lookAt({get x(){return me?px(me)[0]:0},get y(){return me?px(me)[1]:0}});G.SFX.up();G.tip(moi?`Phố ${ma} đã mở. Gửi mã này cho bạn bè nhé`:`Đã vào phố ${ma}`)}
  catch(e){loi_(e.message||'Chưa vào được phố.')}finally{dang=false;hud()}}
 function roi(im){if(!on)return;on=false;mang?.roi();mang=null;nguoi=new Map();me=null;chon=null;the(null);$('.pc-noi').hidden=true;if(!im){ghi({mo:0});G.tip('Đã rời phố chung')}hud()}
 const loi_=t=>{bao=t;const e=document.getElementById('pcBao');if(e)e.textContent=t};

 /* ---------- Chạm ---------- */
 const tren=(x,y)=>[...nguoi.values()].filter(e=>e!==me).sort((a,b)=>b.y-a.y).find(e=>{const[a,b]=px(e);return Math.abs(x-a)<38&&y<b+10&&y>b-140});
 function trung(x,y){if(!on)return false;$('.pc-noi').hidden=true;const e=tren(x,y);the(e?e.id:null);return!!e}
 function di(x,y,im){if(!on||!me)return false;const v=X.vung();if(y<v.y0-30||y>v.y1+60||x<v.x0-60||x>v.x1+60)return true;let[a,b]=[cl(x,v.x0,v.x1),cl(y,v.y0,v.y1)];const q=X.chan(a,b)&&X.gan(a,b);if(q)[a,b]=q;di_(me,...tile(a,b));choDi=[me.tx,me.ty];if(!im)G.fx({m:'city',k:'ring',x:a,y:b,vx:0,vy:0,l:.35,s:1});G.lookAt({get x(){return me?px(me)[0]:0},get y(){return me?px(me)[1]:0}});return true}
 function the(id){chon=id;const b=$('.pc-the'),e=id&&nguoi.get(id);b.hidden=!e;if(e)b.innerHTML=`<span class="ac-face" style="${G.face(e.p)}"></span><p><strong>${esc(e.n)}</strong><br>${esc(G.name(e.p))}</p><button data-pcc="chao">Chào</button><button data-pcc="qua">Tặng quà</button><button data-pcc="x" aria-label="Đóng">×</button>`}
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;G.SFX.pat();if(D.pc==='sanh')G.open('pho');else if(D.pc==='noi')$('.pc-noi').hidden=!$('.pc-noi').hidden;else if(D.pce)gui('cx',D.pce);else if(D.pcn){if(gui('noi',D.pcn))$('.pc-noi').hidden=true}
  else if(D.pcc==='x')the(null);else if(D.pcc==='qua')G.open('phoqua');else if(D.pcc==='chao'){const q=nguoi.get(chon);if(q&&gui('chao',chon)){me.line=`Chào ${q.n}!`;me.lt=3;tim(q)}the(null)}});
 async function tang(k){const d=ngay(),e=nguoi.get(chon);if(!e)return G.closeDlg();if(d.g>=TANG||!G.take(k))return;d.g++;const id=chon;G.closeDlg();the(null);try{await mang.tang(id,{tu:uid,n:me.n,k});tim(e);G.SFX.coin();G.tip(`Đã tặng ${e.n} ${ten(k)}`)}catch{d.g--;G.stash(k,1);G.tip('Chưa gửi được quà, đã trả lại vào kho')}G.save();G.ui()}

 /* ---------- Mỗi khung hình ---------- */
 let roi_=false;/* vừa ở trong nhà, quán, chợ */const theo_=()=>G.lookAt({get x(){return me?px(me)[0]:0},get y(){return me?px(me)[1]:0}});
 function tick(dt){if(!on)return;if(oPho()){if(roi_)theo_();xa=0;roi_=false}else if(roi_||=G.house.on||!G.TG.KH[G.S.map],(xa+=dt)>3&&xa-dt<=3&&G.tip('Phố chung còn giữ chỗ cho bạn hơn một phút nữa'),xa>90){G.tip('Bạn đi lâu quá nên đã rời phố chung');return roi(true)}const v=X.vung(),w=v.x1-v.x0,h=v.y1-v.y0;for(const e of nguoi.values()){e.at+=dt;if(e.lt>0)e.lt-=dt;if(e.it>0)e.it-=dt;const q=e.L?.[0]||[e.tx,e.ty],dx=(q[0]-e.x)*w,dy=(q[1]-e.y)*h,m=Math.hypot(dx,dy),con=Math.hypot((e.tx-e.x)*w,(e.ty-e.y)*h);
   if(m<=2&&e.L?.length)e.L.shift();else if(m>2){const k=Math.min(1,(con>420?330:170)*dt/m);e.x+=(q[0]-e.x)*k;e.y+=(q[1]-e.y)*k;e.st='move';e.nhanh=con>420;e.dir=Math.abs(dx)>Math.abs(dy)*.8?(dx<0?'L':'R'):dy<0?'U':'D'}else if(e.st==='move'){e.st='idle';e.at=0}else if(e.st==='happy'&&(e.het-=dt)<0)e.st='idle'}
  if((guiT-=dt)<0&&choDi){guiT=.3;mang.gui({x:choDi[0],y:choDi[1]});choDi=null}}
 const hinh=e=>e.st==='move'?(e.nhanh&&(e.dir==='L'||e.dir==='R')?'run':'walk')+e.dir:e.st;
 /** Các bé trong phố, xếp chung theo chiều sâu với cảnh. */
 function draws(c,t){if(!on)return[];const L=[];for(const e of nguoi.values()){const[x,y]=px(e);L.push([y,()=>{G.shadow(x,y);c.save();c.translate(x,y);G.sprite(c,e.p,hinh(e),e.at,129);c.restore()},x-50,y-125,x+50,y+8])}
  L.push([99997,()=>{for(const e of nguoi.values()){const[x,y]=px(e),t0=y-138;c.font='800 14px "Baloo 2",sans-serif';const w=c.measureText(e.n).width+18;c.fillStyle='#14381f55';c.beginPath();c.roundRect(x-w/2,t0-9,w,23,11);c.fill();c.fillStyle=e===me?'#ffc93c':'#fff';c.beginPath();c.roundRect(x-w/2,t0-11,w,23,11);c.fill();c.fillStyle='#14381f';c.textAlign='center';c.textBaseline='middle';c.fillText(e.n,x,t0+1.5);c.textBaseline='alphabetic';if(e.lt>0)G.speech(x,t0-14,e.line);else if(e.it>0)G.bubble(x,t0-12,e.ic,1.15,t)}}]);return L}
 let k0='';function hud(){const o=coMang&&oPho(),b=document.body.classList;if(b.contains('phochung')!==(o&&on))b.toggle('phochung',o&&on);if(el.hidden===o)el.hidden=!o;if(!o)return;const k=[on,nguoi.size,ma,mat].join();if(k===k0)return;k0=k;el.classList.toggle('on',on);$('.pc-ten').innerHTML=`Phố <b>${ma}</b><span>${mat?'đang nối lại…':nguoi.size+' người'}</span>`}

 /* ---------- Bảng ---------- */
 function view(v){if(v==='phoqua'){const e=nguoi.get(chon),d=ngay(),S=G.S;if(!e)return{t:'Tặng quà',h:'<p>Bạn ấy vừa rời phố rồi.</p>'};const L=[...new Set([...Object.keys(S.food),...Object.keys(S.store)])].filter(k=>hopLe(k)&&(S.food[k]||0)+(S.store[k]||0)>0);
   return{t:`Tặng quà cho ${esc(e.n)}`,h:`<p>Mỗi ngày trong game tặng được ${TANG} món, hôm nay còn ${TANG-d.g}. Quà vào thẳng tủ lạnh của bạn ấy.</p><div class="pc-q">${L.map(k=>`<button data-pq="${k}" ${d.g>=TANG?'disabled':''}>${G.svg(k)}<b>${ten(k)}</b><small>Có ${(S.food[k]||0)+(S.store[k]||0)}</small></button>`).join('')||'<p>Tủ lạnh đang trống, chưa có gì để tặng.</p>'}</div>`}}
  if(v!=='pho')return null;
  if(on)return{t:`Phố ${ma}`,h:`<div class="pc-ma"><p>Gửi mã này cho bạn bè để vào cùng phố</p><strong>${ma}</strong><button class="buy" data-pp="chep">Chép mã</button></div><h3>Đang ở phố (${nguoi.size})</h3>${[...nguoi.values()].map(e=>G.row('@'+e.p,esc(e.n)+(e===me?' (bạn)':''),esc(G.name(e.p)),'<span></span>')).join('')}<div class="acts"><button class="buy alt" data-pp="roi">Rời phố</button></div>`};
  if(!san_){san_=true;san().catch(()=>{san_=false})}
  const cu=nho().ma||'',p=beO();return{t:'Chơi chung ở Thành phố',h:`<p>Gặp bạn bè ở phố: đi dạo, chào nhau, tặng quà. Mọi người trong phố thấy tên người chơi và bé bạn chọn. Cần đăng nhập Google, thư của bạn không hiện cho ai.</p><h3>Bé nào đi cùng bạn?</h3><div class="pc-be">${G.pets.map(q=>`<button data-pb="${q.id}" aria-pressed="${q.id===p}"><span class="ac-face" style="${G.face(q.id)}"></span>${G.name(q.id)}</button>`).join('')}</div>
   <div class="pc-2"><div><h3>Vào phố của bạn bè</h3><p><input id="pcMa" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Mã phố" aria-label="Mã phố" value="${esc(mo_||cu)}"><button class="buy" data-pp="vao">Vào phố</button></p></div><div><h3>Chưa có mã?</h3><p><button class="buy big" data-pp="moi">Mở phố mới</button></p></div></div><p id="pcBao" role="status">${esc(bao)}</p>`}}
 let san_=false;
 function click(D){if(D.pb){be=D.pb;ghi({p:be});mo_=document.getElementById('pcMa')?.value||'';G.redraw();return true}if(D.pq){tang(D.pq);return true}if(!D.pp)return false;const m=document.getElementById('pcMa')?.value;if(D.pp==='vao')vao(false,m);else if(D.pp==='moi')vao(true);else if(D.pp==='roi'){roi();G.closeDlg()}else if(D.pp==='chep')navigator.clipboard?.writeText(ma).then(()=>G.tip('Đã chép mã '+ma),()=>G.tip('Mã phố là '+ma));return true}
 addEventListener('pagehide',()=>{if(on)mang?.roi()});let an=0;document.addEventListener('visibilitychange',()=>{clearTimeout(an);if(document.hidden&&on)an=setTimeout(()=>roi(true),180000)});
 return{tick,draws,hud,trung,di,view,click,get on(){return on&&oPho()},get trong(){return on},ds:()=>[...nguoi.values()],reset(){roi(true)}}}
