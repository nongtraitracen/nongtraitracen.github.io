import {NV,gon,hinh,daCo,cachCo} from './avatar.js?v=1226154955';
import {canGoogle,preload,current,signIn,signOut,box} from './cloud.js?v=1226154955';
// TÀI KHOẢN: mỗi tài khoản một nông trại riêng.
// Luôn lưu localStorage trước. Thêm một bản trên mạng để theo sang máy khác: artifact dùng db của Claude, trang web dùng đăng nhập Google (cloud.js).
// Mỗi tài khoản trong danh sách: {id,name,face,nv,pin,at,sum, face và nv: avatar (avatar.js), own: người Google sở hữu, up: dấu giờ của bản trên mạng mà máy này đã biết, un: số giây chơi chưa gửi lên}
// Mã 4 số chỉ để anh em dùng chung máy khỏi vào nhầm, không phải bảo mật thật.
const KEY='thu-nong-trai-tracen-1',LIST='thu-nong-trai-tracen-acc',CUR=LIST+'-cur',slot=id=>KEY+':'+id,MAX=8,PUSH=canGoogle?30000:10000,GU=LIST+'-google';
/** Đợt làm mới: bản lưu có rs nhỏ hơn số này bị xoá, nông trại bắt đầu lại từ đầu. Tên, ảnh, mã tài khoản giữ nguyên. */
export const RS=1;
const mem={},rd=k=>{try{const v=localStorage.getItem(k);if(v!=null)return v}catch{}return mem[k]??null};
const wr=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch{}},rm=k=>{delete mem[k];try{localStorage.removeItem(k)}catch{}};
// Tài khoản đang chơi trong thẻ này: tải lại trang hay xoay màn hình thì vào thẳng, không hỏi lại mã. Đóng thẻ là hết.
const HERE='thu-nong-trai-dang-choi',here={get(){try{return sessionStorage.getItem(HERE)}catch{return null}},set(id){try{id?sessionStorage.setItem(HERE,id):sessionStorage.removeItem(HERE)}catch{}}};
const parse=s=>{try{return JSON.parse(s)}catch{return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
async function hash(id,pin){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+':'+pin));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}

/** host: {faces:[{id,n,rare}] mặt các bé (rare: cấp Bí ẩn trở lên, chưa có thì giấu mặt), valid(save), fresh(), sum(save), play(save), close(), help(), nhanVat() mở bảng nhân vật} */
const GI='<svg viewBox="0 0 48 48" aria-hidden="true" style="background:#fff;border-radius:50%;padding:3px;width:24px;height:24px"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
/** Người Google được mở tài khoản Admin trên trang web. Chỉ ghi mã băm, không ghi địa chỉ thư vì kho mã là công khai. Đây là khoá cho vui, không phải bảo mật. */
const QUYEN=['d100f1a6b480518a7117972c1d15b5d6de87a9506b519e81e132f5c1e8b22fe8'];
const bam=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(x=>x.toString(16).padStart(2,'0')).join('');
const KHOA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 11V8a4.500 4.500 0 0 1 9 0v3" fill="none" stroke="#fff" stroke-width="2.600"/><rect x="5" y="10.500" width="14" height="10" rx="3" fill="#fff"/><circle cx="12" cy="15.500" r="1.700" fill="#33502f"/></svg>';
export function createAccounts(host){
 let quyen=false;const ad=()=>host.admin||(quyen?host.adminG:null);
 const xetQuyen=async()=>{const u=me,h=u?.mail?await bam('nongtrai:'+u.mail.trim().toLowerCase()):'';if(u===me)quyen=QUYEN.includes(h);return quyen};
 const hasCloud=!!window.claude?.use,DEV=rd(LIST+'-may')||rid(),SID=canGoogle?DEV+':'+rid():rid();if(canGoogle)wr(LIST+'-may',DEV);
 const sameDev=by=>by===SID||(canGoogle&&String(by).startsWith(DEV+':'));
 let me=canGoogle?parse(rd(GU)):null,off=null,busyG=false; // me: {id,mail} người Google đang đăng nhập
 let acc=null,base=0,col=null,synced=false,dirty=false,last=0,chain=Promise.resolve(),mode=hasCloud||me?'wait':'local',view='list',pickId=null,note='',ke='',anhK='',anhC=null;
 const all=()=>{const l=parse(rd(LIST));return Array.isArray(l)?l.filter(a=>a&&typeof a.id==='string'&&typeof a.name==='string'):[]};
 /** Chỉ thấy tài khoản chung của máy và tài khoản của người Google đang đăng nhập. */
 const list=()=>all().filter(a=>(!a.own||a.own===me?.id)&&(a.id!=='admin'||ad()));
 const find=id=>list().find(a=>a.id===id);
 const patch=(id,o)=>{const a=all().find(a=>a.id===id);if(!a)return;store(Object.assign(a,o));if(acc?.id===id)Object.assign(acc,o)};
 const store=a=>{const l=all(),i=l.findIndex(b=>b.id===a.id);i<0?l.push(a):l[i]=a;wr(LIST,JSON.stringify(l))};
 const drop=id=>{wr(LIST,JSON.stringify(all().filter(a=>a.id!==id)));rm(slot(id));if(rd(CUR)===id)rm(CUR);if(here.get()===id)here.set()};
 const old=d=>!(d?.rs>=RS),renew=id=>{const d=id==='admin'&&ad()?ad()():host.fresh();d.lai=1;return d};
 /** Xoá bản lưu cũ của mọi tài khoản trên máy này. Giữ nguyên dấu giờ để bản mới hơn ở máy khác vẫn được nhận. */
 const wipe=()=>{if(old(parse(rd(KEY))))rm(KEY);for(const a of all()){const d=parse(rd(slot(a.id)));if(d&&old(d)){const n=renew(a.id);wr(slot(a.id),JSON.stringify(n));a.sum=host.sum(n);store(a)}}};
 const legacy=()=>{const d=parse(rd(KEY));return host.valid(d)?d:null};
 const faceOf=a=>`style="background-image:url(${hinh(a)})"`;
 /** Chỉnh avatar của tài khoản a theo bản lưu d: chép bộ đồ nhân vật, bé chưa sở hữu thì về mặt nhân vật. Admin dùng được mọi bé. */
 const gan=(a,d)=>{a.nv=gon(d?.nv?.l);if(a.face!==NV&&!(host.faces.some(f=>f.id===a.face)&&(a.id==='admin'||daCo(d).has(a.face))))a.face=NV;return a};
 const ganHet=()=>{for(const a of all()){const d=parse(rd(slot(a.id)));if(!Array.isArray(d?.pets))continue;const k=JSON.stringify([a.face,a.nv]);gan(a,d);if(JSON.stringify([a.face,a.nv])!==k)store(a)}};

 /* ---- Lưu ---- */
 function save(S,force){if(!acc||!S)return;
  if(!find(acc.id)){const a=all().find(a=>a.id===acc.id);if(!a)return kick('Tài khoản này đã bị xoá ở nơi khác.');
   // vẫn còn, chỉ là thẻ khác vừa gắn nó với Google: lưu nốt phần đang chơi rồi mời đăng nhập, đừng báo là bị xoá
   if(a.at<=acc.at){wr(slot(a.id),JSON.stringify(S));store(gan({...a,at:Date.now(),sum:host.sum(S)},S))}
   return kick(a.own?'Nông trại này đã được gắn với một tài khoản Google. Bấm Đăng nhập bằng Google để chơi tiếp, không mất gì cả.':'Trang này không có tài khoản admin.')}
  const t=Date.now();acc.un=(acc.un||0)+Math.min(10,Math.max(0,t-acc.at)/1000);acc.at=t;acc.sum=host.sum(S);wr(slot(acc.id),JSON.stringify(S));gan(acc,S);store(acc);badge();dirty=true;
  if(synced&&(force||Date.now()-last>PUSH))push(acc.id)}
 function push(id){if(!col||!synced||(canGoogle&&id==='admin'))return;if(acc?.id===id){dirty=false;last=Date.now()}
  const c=col;chain=chain.then(async()=>{const a=find(id),data=rd(slot(id));if(!a||!data||col!==c)return;
   const newer=await c.put(id,{name:a.name,face:a.face,pin:a.pin||'',at:a.at,sum:a.sum||'',by:SID,data},d=>sameDev(d.by)||(a.up!=null?d.at===a.up:(+d.at||0)<=a.at));
   if(col!==c)return;if(newer)return merge([{id,data:()=>newer}]);
   if(canGoogle)patch(id,{up:a.at,un:0});if(acc?.id===id)base=Math.max(base,a.at);setMode('cloud')}).catch(e=>{if(col!==c)return;if(acc?.id===id)dirty=true;
   if(['invalid_argument','revoked','not_granted','capability_disabled','capability_removed'].includes(e?.code)){col=null;setMode('local')}else setMode('late')})}
 const setMode=m=>{if(mode===m)return;mode=m;const e=dlg.querySelector('.ac-where');if(e)e.textContent=where()};
 const WHERE={wait:'Đang tìm tiến độ đã lưu của bạn…',cloud:'Tiến độ được lưu theo tài khoản Claude của bạn, mở ở máy khác vẫn còn.',late:'Chưa gửi được tiến độ lên mạng. Game vẫn lưu trên máy này và sẽ tự thử lại.',local:'Tiến độ chỉ lưu trên trình duyệt này.',again:'Google cần bạn đăng nhập lại. Trong lúc đó tiến độ vẫn lưu trên máy này.'};
 const where=()=>mode==='cloud'&&me?'Tiến độ được lưu theo Google của bạn, mở ở máy khác vẫn còn.':WHERE[mode];

 /** Chép nông trại a trên máy này thành tài khoản mới, để không mất phần chơi lúc mất mạng. */
 function keep(a){const id='a'+rid(),d=rd(slot(a.id));if(!d)return;const n=(a.name.slice(0,9)+' (2)');wr(slot(id),d);store({id,name:n,face:a.face,nv:a.nv,pin:'',at:Date.now(),sum:a.sum,own:me?.id});queueMicrotask(()=>push(id));return n}

 /* ---- Nhận bản trên mạng ---- */
 function merge(docs){let kicked='',kept='';const redo=[];
  for(const s of docs){const id=s.id,d=s.data();if(!d)continue;const a=find(id);
   if(d.del){if(a){if(acc?.id===id)kicked='Tài khoản này đã bị xoá ở nơi khác.';drop(id)}continue}
   if(typeof d.data!=='string'||typeof d.name!=='string'||!host.valid(parse(d.data)))continue;
   if(old(parse(d.data))){ // trên mạng còn bản cũ: thay bằng nông trại mới
    const at=Math.max(+d.at||0,a?.at||0)+1;let n=a&&parse(rd(slot(id)));if(!n||old(n)){n=renew(id);wr(slot(id),JSON.stringify(n))}store(gan({...(a||{id,name:d.name.slice(0,16),face:String(d.face),pin:String(d.pin||'')}),at,sum:host.sum(n),...(canGoogle?{own:me.id,up:+d.at||0,un:0}:{})},n));if(acc?.id===id){acc.at=at;base=at}redo.push(id);continue}
   const mine=sameDev(d.by),cur=acc?.id===id,at=+d.at||0,known=canGoogle&&a?.up!=null;
   if(a&&canGoogle&&mine&&at<=a.at&&a.up!==at&&at>(a.up||0))patch(id,{up:at});
   if(!a||(!mine&&(known?at!==a.up:at>(cur?base:a.at)))){
    if(canGoogle&&a&&(a.un||0)>300)kept=keep(a); // máy này còn hơn 5 phút chơi chưa gửi lên: giữ lại thành một bản riêng
if(cur&&a)kicked='Tài khoản này vừa được mở ở nơi khác. Bấm Chơi để chơi tiếp ở đây.';
    wr(slot(id),d.data);store(gan({id,name:d.name.slice(0,16),face:String(d.face),pin:String(d.pin||''),at,sum:String(d.sum||''),...(canGoogle?{own:me.id,up:at,un:0}:{})},parse(d.data)))}}
  const have=new Map(docs.map(s=>[s.id,s.data()])),first=!synced;synced=true;setMode('cloud');
  if(first)for(const a of list()){const d=have.get(a.id);if(canGoogle&&a.id!=='admin'&&!a.own)patch(a.id,{own:me.id});if(!d||(!d.del&&(+d.at||0)<a.at))push(a.id)}
  for(const id of redo)push(id);
  if(kept)kicked+=` Phần chơi lúc mất mạng trên máy này được giữ ở tài khoản ${kept}.`;
  if(kicked)kick(kicked.trim());else if(dlg.open&&view==='list')draw()}
 const connect=async()=>{const cl=window.claude;const[db,user]=await Promise.all([cl.use('db'),cl.use('user')]),uid=await user?.id();
  if(!db||!uid){setMode('local');return}
  const k=db.collection('data/users/'+uid);col={put:async(id,o)=>{await k.doc(id).set(o);return null}};
  await new Promise(ok=>k.onSnapshot(q=>{if(q.metadata.fromCache)return;merge(q.docs);ok()},()=>{col=null;setMode('local');ok()}))};

 /* ---- Google (chỉ trên trang web) ---- */
 const again=()=>{off?.();off=null;col=null;synced=false;setMode('again');if(dlg.open&&view==='list')draw()};
 /** Nối với ngăn dữ liệu của người đang đăng nhập; xong khi đã nhận bản đầu tiên. */
 async function link(){const u=me;if(!u)return;setMode('wait');const c=await box(u.id);if(me!==u)return;off?.();synced=false;col=c;
  await new Promise(ok=>{off=c.watch(q=>{if(col===c)merge(q);ok()},()=>{if(col===c)again();ok()})})}
 async function resume(){let u;try{u=await current()}catch{setMode('late');return setTimeout(()=>{if(me&&!col)resume()},30000)}
  if(!me)return;if(u?.id!==me.id)return again();try{await link()}catch{setMode('late');setTimeout(()=>{if(me&&!col)resume()},30000)}}
 async function google(){if(busyG)return; // bấm lại trong lúc cửa sổ Google còn treo thì mở cửa sổ mới
  let u;try{u=await signIn()}catch(e){if(e.message&&!busyG){note=e.message;if(dlg.open)draw()}return}
  if(busyG)return;busyG=true;try{
  if(me&&me.id!==u.id)hide();me=u;wr(GU,JSON.stringify(u));note='Đang lấy nông trại của bạn…';await xetQuyen();if(dlg.open)draw();
  try{await link();note=''}catch{note='Đã đăng nhập nhưng chưa nối được mạng, game sẽ tự thử lại.';setMode('late');setTimeout(()=>{if(me&&!col)resume()},15000)}
  if(dlg.open)show('list',note)}finally{busyG=false}}
 const hide=()=>{off?.();off=null;col=null;synced=false;if(acc?.own||acc?.id==='admin'&&!host.admin){acc=null;here.set();host.close()}me=null;quyen=false;rm(GU)};
 async function logout(){if(busyG)return;busyG=true;try{if(acc){host.flush();push(acc.id)}await Promise.race([chain,new Promise(r=>setTimeout(r,6000))]);hide();setMode('local');signOut().catch(()=>{});show('list','Đã đăng xuất. Đăng nhập lại Google là thấy nông trại của bạn.')}finally{busyG=false}}
 addEventListener('storage',e=>{if(acc&&e.key===slot(acc.id)&&e.newValue)kick('Tài khoản này vừa được mở ở thẻ khác. Bấm Chơi để chơi tiếp ở đây.')});

 /** Ngừng chơi ở đây mà không ghi đè bản mới hơn. */
 function kick(msg){acc=null;here.set();const go=()=>{if(acc)return;if(document.querySelector('.case-overlay'))return setTimeout(go,500);host.close();show('list',msg)};go()}
 function play(id){const a=find(id),d=parse(rd(slot(id)));if(!a)return show('list');
  if(!host.valid(d))return show('list',`Không đọc được bản lưu của ${a.name}.`);
  acc=gan(a,d);base=a.at||0;a.at=Date.now();store(a);wr(CUR,id);here.set(id); // đóng dấu giờ mới để máy khác biết tài khoản đã mở ở đây
  dlg.close();host.play(d);badge();push(id)}
 const enter=id=>{const a=find(id);if(!a)return show('list');if(acc?.id===id)return dlg.close();if(a.pin){pickId=id;return show('pin')}leave();play(id)};
 const leave=()=>{if(acc){host.flush();push(acc.id)}acc=null};
 const gBox=()=>!canGoogle?'':me&&mode!=='again'?`<div class="ac-admin"><p><strong>Đã đăng nhập Google</strong><br>${esc(me.mail)}</p><button type="button" class="buy alt" data-out>Đăng xuất</button></div>`:`<div class="ac-admin"><p><strong>Chơi trên nhiều máy</strong><br>Đăng nhập Google thì máy nào cũng mở đúng nông trại của bạn. Miễn phí, không bắt buộc.</p><button type="button" class="buy" data-google>${GI}Đăng nhập bằng Google</button></div>`;

 /* ---- Giao diện ---- */
 const dlg=document.createElement('dialog');dlg.id='who';dlg.setAttribute('aria-labelledby','whoT');document.body.append(dlg);
 dlg.addEventListener('cancel',e=>{if(!acc)e.preventDefault()});
 dlg.addEventListener('close',()=>{if(!acc&&view!=='off')queueMicrotask(()=>{if(!acc&&!dlg.open)show('list')})});
 function show(v,msg=''){view=v;note=msg;draw();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;(dlg.querySelector('input:not([type=radio])')||dlg.querySelector('[data-go]')||dlg.querySelector('button'))?.focus({preventScroll:true})}
 const pinBox=l=>`<label class="ac-f"><span>${l}</span><input name="pin" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off"></label>`;
 function draw(){const L=list().sort((a,b)=>b.at-a.at),a=pickId&&find(pickId),old=legacy();let t='Chọn tài khoản',h='';
  const err=`<p class="ac-err" role="alert">${esc(note)}</p>`;
  if(view==='list'&&!L.length)view='new';
  if(view==='list')h=err+`<ul class="ac-list">${L.map(a=>`<li><span class="ac-face" ${faceOf(a)}></span><p><strong>${esc(a.name)}</strong><br>${acc?.id===a.id?'Đang chơi':esc(a.sum||'')}</p><button class="buy" data-go="${esc(a.id)}">${acc?.id===a.id?'Chơi tiếp':a.pin?'Nhập mã':'Chơi'}</button><button class="buy alt" data-del="${esc(a.id)}" aria-label="Xoá tài khoản ${esc(a.name)}">Xoá</button></li>`).join('')}</ul><div class="acts">${L.length<MAX?'<button class="buy alt" data-new>Tạo tài khoản mới</button>':`<p>Đã đủ ${MAX} tài khoản.</p>`}${acc?'<button class="buy alt" data-toi>Đổi avatar</button><button class="buy alt" data-help>Hướng dẫn chơi</button>':''}</div>`;
  if(view==='new'){t='Tạo tài khoản';h=`<form novalidate>${old?`<p class="ac-keep">Nông trại bạn đang chơi (${esc(host.sum(old))}) sẽ được giữ nguyên trong tài khoản này.</p>`:''}
   <label class="ac-f"><span>Tên người chơi</span><input name="name" maxlength="16" autocomplete="off"></label>
   <details class="ac-ma"><summary>Đặt mã 4 số, không bắt buộc</summary>${pinBox('Mã 4 số')}<p class="ac-small">Mã giúp người dùng chung máy khỏi vào nhầm. Đừng dùng mã thẻ hay mật khẩu thật.</p></details>${err}
   <div class="acts"><button class="buy big">Tạo và chơi</button>${L.length?'<button type="button" class="buy alt" data-back>Quay lại</button>':''}</div></form>`}
  if(view==='toi'&&acc){t='Avatar của bạn';const co=daCo(parse(rd(slot(acc.id)))),mo=f=>acc.id==='admin'||co.has(f.id),F=[...host.faces].sort((x,y)=>mo(y)-mo(x)),n=F.filter(mo).length;
   const o=(id,ten,g,khoa)=>`<button type="button" class="av-o${khoa?' khoa':''}" data-av="${id}" aria-pressed="${acc.face===id}"${khoa?` aria-label="${esc(ten)}, chưa mở"`:''}>${g}<b>${esc(ten)}</b></button>`;
   h=`<div class="av-dau"><span class="ac-face" ${faceOf(acc)}></span><p><strong>${esc(acc.name)}</strong><span role="status" id="avBao">${esc(note)||'Bấm một hình để đổi avatar.'}</span></p></div><div class="acts av-n">${host.nhanVat?`<button type="button" class="buy" data-nv>${acc.nv?'Sửa nhân vật':'Tạo nhân vật'}</button>`:''}<button type="button" class="buy alt" data-back>Đổi tài khoản</button><button type="button" class="buy alt" data-help>Hướng dẫn chơi</button></div>
   <div class="av-l">${o(NV,'Nhân vật',`<span class="ac-face" ${faceOf({face:NV,nv:acc.nv})}></span>`)}${F.map(f=>{const k=!mo(f);return o(f.id,k&&f.rare?'???':f.n,k&&f.rare?`<span class="ac-face an">?${KHOA}</span>`:`<span class="ac-face" ${faceOf({face:f.id})}>${k?KHOA:''}</span>`,k)}).join('')}</div><p class="ac-small">Đã mở ${n}/${F.length} bé.</p>`}
  if(view==='pin'&&a){t=`Chào ${a.name}`;h=`<form novalidate>${pinBox('Nhập mã 4 số')}${err}<div class="acts"><button class="buy big">Vào chơi</button><button type="button" class="buy alt" data-back>Quay lại</button></div></form>`}
  if(view==='del'&&a){t=`Xoá ${a.name}?`;h=`<form novalidate><p>Toàn bộ xu, chibi, map và cây của ${esc(a.name)} sẽ mất, không lấy lại được.</p>${a.pin?pinBox('Nhập mã 4 số để xoá'):''}${err}<div class="acts"><button class="buy big">Xoá hẳn</button><button type="button" class="buy alt" data-back>Giữ lại</button></div></form>`}
  if(view==='list'||view==='new')h+=gBox();
  if(ad()&&(view==='list'||view==='new'))h+=`<div class="ac-admin"><p><strong>Tài khoản admin</strong><br>Để thử tính năng: đủ mọi bé, mở hết map và phòng, nhiều xu, mở hòm miễn phí không giới hạn. Tách riêng với các tài khoản khác.</p><button type="button" class="buy alt" data-admin>${find('admin')?'Vào admin':'Tạo admin'}</button>${find('admin')?'<button type="button" class="buy alt" data-admin="new">Làm mới</button>':''}</div>`;
  dlg.innerHTML=`<header><h2 id="whoT">${esc(t)}</h2>${acc?'<button class="x" data-x aria-label="Đóng">×</button>':''}</header><div class="body">${h}<p class="ac-where">${where()}</p></div>`}
 const fail=m=>{note=m;const e=dlg.querySelector('.ac-err');if(e)e.textContent=m};
 dlg.addEventListener('click',e=>{if(e.target===dlg&&acc)return dlg.close();const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if('x'in D)dlg.close();else if('admin'in D){if(acc?.id==='admin'&&D.admin!=='new')return dlg.close();if(acc?.id==='admin')acc=null;else leave();if(!find('admin')||D.admin==='new'||!host.valid(parse(rd(slot('admin'))))){const d=ad()();wr(slot('admin'),JSON.stringify(d));store({id:'admin',name:'Admin',face:NV,pin:'',at:Date.now(),sum:host.sum(d)})}play('admin')}else if(D.go)enter(D.go);else if('google'in D)google();else if('out'in D)logout();else if('new'in D)show('new');else if('toi'in D)moAv();else if('nv'in D){dlg.close();host.nhanVat()}else if(D.av)chonAv(D.av);else if('back'in D)show('list');else if('help'in D){dlg.close();host.help()}else if(D.del){pickId=D.del;show('del')}});
 let busy=false;
 dlg.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;busy=true;try{const F=e.target.elements,pin=F.pin?.value.trim()||'';
  if(view==='new'){const name=F.name.value.trim().replace(/\s+/g,' ');
   if(!name){fail('Bạn chưa nhập tên.');return F.name.focus()}
   if(list().some(a=>a.name.toLowerCase()===name.toLowerCase())){fail('Tên này đã có. Hãy chọn tên khác.');return F.name.focus()}
   if(pin&&!/^\d{4}$/.test(pin)){fail('Mã phải đủ 4 chữ số.');return F.pin.focus()}
   const id='a'+rid(),p=pin?await hash(id,pin):'',old=legacy(),d=old||host.fresh();leave();
   wr(slot(id),JSON.stringify(d));store({id,name,face:NV,pin:p,at:Date.now(),sum:host.sum(d),...(me?{own:me.id}:{})});if(old&&rd(slot(id)))rm(KEY);
   play(id)}
  else{const a=find(pickId);if(!a)return show('list');
   if(a.pin&&await hash(a.id,pin)!==a.pin){fail('Mã chưa đúng.');F.pin.value='';return F.pin.focus()}
   if(view==='pin'){leave();play(a.id)}
   else{const was=acc?.id===a.id;if(was)acc=null;drop(a.id);if(col)chain=chain.then(()=>col.put(a.id,{del:true,at:Date.now(),by:SID},()=>true)).catch(()=>setMode('late'));if(was)host.close();show('list',`Đã xoá ${a.name}.`)}}
 }finally{busy=false}});
 /* ---- Avatar ---- */
 function moAv(){if(!acc)return show('list');host.flush();if(acc)show('toi')}
 function chonAv(id){if(!acc)return show('list');const f=host.faces.find(f=>f.id===id);if(id!==NV&&!f)return;
  if(f&&acc.id!=='admin'&&!daCo(parse(rd(slot(acc.id)))).has(id)){note=cachCo(PETS[id]);const e=document.getElementById('avBao');if(e)e.textContent=note;return}
  if(acc.face!==id){acc.face=id;acc.at=Date.now();store(acc);push(acc.id);badge()}
  note=f?`Đang dùng mặt ${f.n}.`:acc.nv?'Đang dùng mặt nhân vật của bạn.':'Chưa có nhân vật nên tạm dùng mầm cây.';const y=dlg.scrollTop;draw();dlg.scrollTop=y;dlg.querySelector(`[data-av="${id}"]`)?.focus({preventScroll:true})}
 const btn=document.getElementById('accB');btn.onclick=moAv;
 /** Vẽ lại nút góc trên trái, chỉ khi có gì đổi (save gọi liên tục). */
 function badge(){btn.hidden=!acc;if(!acc)return;const u=hinh(acc),k=acc.name+u;if(k!==ke){ke=k;btn.querySelector('.ac-face').style.backgroundImage=`url(${u})`;btn.querySelector('.ac-name').textContent=acc.name;btn.setAttribute('aria-label',`${acc.name}, bấm để đổi avatar hoặc tài khoản`)}
  if(u!==anhK){anhK=u;const i=new Image;i.onload=()=>{if(anhK!==u)return;const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,96,96);anhC=c};i.src=u}}

 return{save,dlg,/** Các tài khoản thấy được ở máy này, cho sổ địa chỉ của Bưu điện. */ds:()=>list().map(a=>({id:a.id,n:a.name,anh:hinh(a)})),get id(){return acc?.id??null},get ten(){return acc?.name||''},
  /** Avatar đang dùng: 'nv' hoặc id của bé; anh là hình vuông 96 điểm cho bản đồ nhỏ. */
  get av(){return acc?.face||NV},get anh(){return anhC},moAv,
  /** Ngừng hẳn ở trang này vì game chạy tiếp trong khung xoay (khung.js). */
  stop(){acc=null;col=null;synced=false},
  /** Vào thẳng tài khoản chơi gần nhất, hoặc hiện màn hình chọn. h: trạng thái trang giữ lại khi artifact có bản mới. */
  async start(h){if(me)await xetQuyen().catch(()=>{});if(host.valid(h))wr(KEY,JSON.stringify(h));
   else if(h?.id&&find(h.id)&&host.valid(h.s)){wr(slot(h.id),JSON.stringify(h.s));const a=find(h.id);a.at=Math.max(a.at,h.at||0);store(a)}
   wipe();ganHet();if(hasCloud){const c=connect().catch(()=>setMode('local'));await Promise.race([c,new Promise(r=>setTimeout(r,5000))])}
   else if(me){const c=resume();await Promise.race([c,new Promise(r=>setTimeout(r,4000))])}
   else if(canGoogle)setTimeout(()=>preload().catch(()=>{}),1200);
   if(acc)return;const id=h?.id||rd(CUR),a=id&&find(id);
   if(a&&(!a.pin||h?.id===id||here.get()===id||Date.now()-a.at<15000))play(id);else if(a){pickId=id;show('pin')}else show('list')}}}
