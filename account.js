// TÀI KHOẢN: mỗi tài khoản một nông trại riêng.
// Lưu hai nơi: localStorage (ngay lập tức) và db của artifact (data/users/<người xem>/, riêng tư, theo sang máy khác).
// Mã 4 số chỉ để anh em dùng chung máy khỏi vào nhầm, không phải bảo mật thật.
const KEY='nong-trai-tracen-1',LIST='nong-trai-tracen-acc',CUR=LIST+'-cur',slot=id=>KEY+':'+id,MAX=8,PUSH=10000;
const mem={},rd=k=>{try{const v=localStorage.getItem(k);if(v!=null)return v}catch{}return mem[k]??null};
const wr=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch{}},rm=k=>{delete mem[k];try{localStorage.removeItem(k)}catch{}};
const parse=s=>{try{return JSON.parse(s)}catch{return null}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
async function hash(id,pin){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id+':'+pin));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}

/** host: {faces:[{id,n,rare}] (rare: cấp Bí ẩn trở lên, chỉ chọn được khi đã có bé đó), valid(save), fresh(), sum(save), play(save), close(), help()} */
export function createAccounts(host){
 const SID=rid(),hasCloud=!!window.claude?.use;
 let acc=null,base=0,col=null,synced=false,dirty=false,last=0,chain=Promise.resolve(),mode=hasCloud?'wait':'local',view='list',pickId=null,note='',faceSel=host.faces[0].id;
 const list=()=>{const l=parse(rd(LIST));return Array.isArray(l)?l.filter(a=>a&&typeof a.id==='string'&&typeof a.name==='string'):[]};
 const find=id=>list().find(a=>a.id===id);
 const store=a=>{const l=list(),i=l.findIndex(b=>b.id===a.id);i<0?l.push(a):l[i]=a;wr(LIST,JSON.stringify(l))};
 const drop=id=>{wr(LIST,JSON.stringify(list().filter(a=>a.id!==id)));rm(slot(id));if(rd(CUR)===id)rm(CUR)};
 const legacy=()=>{const d=parse(rd(KEY));return host.valid(d)?d:null};
 const faceOf=id=>`style="background-image:url(pets/${host.faces.some(f=>f.id===id)?id:host.faces[0].id}-face.webp)"`;

 /** Ảnh đại diện được chọn: bé cấp Bí ẩn trở lên chỉ hiện khi bản lưu d đã sở hữu. */
 const facesOf=d=>{const has=new Set([...(d?.pets||[]),...(d?.g?.rest||[])].map(p=>p?.id));return host.faces.filter(f=>!f.rare||has.has(f.id))};
 const pickFace=(L,cur)=>`<fieldset><legend>Ảnh đại diện</legend>${L.map(f=>`<label class="ac-pick"><input type="radio" name="face" value="${f.id}" ${f.id===cur?'checked':''}><span class="ac-face" ${faceOf(f.id)}></span><b class="ac-sr">${esc(f.n)}</b></label>`).join('')}</fieldset>`;

 /* ---- Lưu ---- */
 function save(S,force){if(!acc||!S)return;
  if(!find(acc.id))return kick('Tài khoản này đã bị xoá ở nơi khác.');
  acc.at=Date.now();acc.sum=host.sum(S);wr(slot(acc.id),JSON.stringify(S));store(acc);dirty=true;
  if(synced&&(force||Date.now()-last>PUSH))push(acc.id)}
 function push(id){if(!col||!synced)return;if(acc?.id===id){dirty=false;last=Date.now()}
  chain=chain.then(async()=>{const a=find(id),data=rd(slot(id));if(!a||!data||!col)return;
   await col.doc(id).set({name:a.name,face:a.face,pin:a.pin||'',at:a.at,sum:a.sum||'',by:SID,data});
   if(acc?.id===id)base=Math.max(base,a.at);setMode('cloud')}).catch(e=>{if(acc?.id===id)dirty=true;
   if(['invalid_argument','revoked','not_granted','capability_disabled','capability_removed'].includes(e?.code)){col=null;setMode('local')}else setMode('late')})}
 const setMode=m=>{if(mode===m)return;mode=m;const e=dlg.querySelector('.ac-where');if(e)e.textContent=WHERE[m]};
 const WHERE={wait:'Đang tìm tiến độ đã lưu của bạn…',cloud:'Tiến độ được lưu theo tài khoản Claude của bạn, mở ở máy khác vẫn còn.',late:'Chưa gửi được tiến độ lên mạng. Game vẫn lưu trên máy này và sẽ tự thử lại.',local:'Tiến độ chỉ lưu trên trình duyệt này.'};

 /* ---- Nhận bản trên mạng ---- */
 function merge(docs){let kicked='';
  for(const s of docs){const id=s.id,d=s.data();if(!d)continue;const a=find(id);
   if(d.del){if(a){if(acc?.id===id)kicked='Tài khoản này đã bị xoá ở nơi khác.';drop(id)}continue}
   if(typeof d.data!=='string'||typeof d.name!=='string'||!host.valid(parse(d.data)))continue;
   const mine=d.by===SID,cur=acc?.id===id,at=+d.at||0;
   if(!a||(!mine&&at>(cur?base:a.at))){if(cur&&a)kicked='Tài khoản này vừa được mở ở nơi khác. Bấm Chơi để chơi tiếp ở đây.';
    wr(slot(id),d.data);store({id,name:d.name.slice(0,16),face:String(d.face),pin:String(d.pin||''),at,sum:String(d.sum||'')})}}
  const have=new Map(docs.map(s=>[s.id,s.data()])),first=!synced;synced=true;setMode('cloud');
  if(first)for(const a of list()){const d=have.get(a.id);if(!d||(!d.del&&(+d.at||0)<a.at))push(a.id)}
  if(kicked)kick(kicked);else if(dlg.open&&view==='list')draw()}
 const connect=async()=>{const cl=window.claude;const[db,user]=await Promise.all([cl.use('db'),cl.use('user')]),uid=await user?.id();
  if(!db||!uid){setMode('local');return}
  col=db.collection('data/users/'+uid);
  await new Promise(ok=>col.onSnapshot(q=>{if(q.metadata.fromCache)return;merge(q.docs);ok()},()=>{col=null;setMode('local');ok()}))};
 addEventListener('storage',e=>{if(acc&&e.key===slot(acc.id)&&e.newValue)kick('Tài khoản này vừa được mở ở thẻ khác. Bấm Chơi để chơi tiếp ở đây.')});

 /** Ngừng chơi ở đây mà không ghi đè bản mới hơn. */
 function kick(msg){acc=null;const go=()=>{if(acc)return;if(document.querySelector('.case-overlay'))return setTimeout(go,500);host.close();show('list',msg)};go()}
 function play(id){const a=find(id),d=parse(rd(slot(id)));if(!a)return show('list');
  if(!host.valid(d))return show('list',`Không đọc được bản lưu của ${a.name}.`);
  acc=a;base=a.at||0;a.at=Date.now();store(a);wr(CUR,id); // đóng dấu giờ mới để máy khác biết tài khoản đã mở ở đây
  dlg.close();host.play(d);badge();push(id)}
 const enter=id=>{const a=find(id);if(!a)return show('list');if(acc?.id===id)return dlg.close();if(a.pin){pickId=id;return show('pin')}leave();play(id)};
 const leave=()=>{if(acc){host.flush();push(acc.id)}acc=null};

 /* ---- Giao diện ---- */
 const dlg=document.createElement('dialog');dlg.id='who';dlg.setAttribute('aria-labelledby','whoT');document.body.append(dlg);
 dlg.addEventListener('cancel',e=>{if(!acc)e.preventDefault()});
 dlg.addEventListener('close',()=>{if(!acc&&view!=='off')queueMicrotask(()=>{if(!acc&&!dlg.open)show('list')})});
 function show(v,msg=''){view=v;note=msg;draw();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;(dlg.querySelector('input:not([type=radio])')||dlg.querySelector('[data-go]')||dlg.querySelector('button'))?.focus({preventScroll:true})}
 const pinBox=l=>`<label class="ac-f"><span>${l}</span><input name="pin" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off"></label>`;
 function draw(){const L=list().sort((a,b)=>b.at-a.at),a=pickId&&find(pickId),old=legacy();let t='Chọn tài khoản',h='';
  const err=`<p class="ac-err" role="alert">${esc(note)}</p>`;
  if(view==='list'&&!L.length)view='new';
  if(view==='list')h=err+`<ul class="ac-list">${L.map(a=>`<li><span class="ac-face" ${faceOf(a.face)}></span><p><strong>${esc(a.name)}</strong><br>${acc?.id===a.id?'Đang chơi':esc(a.sum||'')}</p><button class="buy" data-go="${esc(a.id)}">${acc?.id===a.id?'Chơi tiếp':a.pin?'Nhập mã':'Chơi'}</button><button class="buy alt" data-del="${esc(a.id)}" aria-label="Xoá tài khoản ${esc(a.name)}">Xoá</button></li>`).join('')}</ul><div class="acts">${L.length<MAX?'<button class="buy alt" data-new>Tạo tài khoản mới</button>':`<p>Đã đủ ${MAX} tài khoản.</p>`}${acc?'<button class="buy alt" data-face>Đổi ảnh đại diện</button><button class="buy alt" data-help>Hướng dẫn chơi</button>':''}</div>`;
  if(view==='new'){t='Tạo tài khoản';h=`<form novalidate>${old?`<p class="ac-keep">Nông trại bạn đang chơi (${esc(host.sum(old))}) sẽ được giữ nguyên trong tài khoản này.</p>`:''}
   <label class="ac-f"><span>Tên người chơi</span><input name="name" maxlength="16" autocomplete="off"></label>
   ${pickFace(facesOf(old),facesOf(old).some(f=>f.id===faceSel)?faceSel:faceSel=host.faces[0].id)}
   ${pinBox('Mã 4 số, bỏ trống nếu không cần')}<p class="ac-small">Mã giúp người dùng chung máy khỏi vào nhầm. Đừng dùng mã thẻ hay mật khẩu thật.</p>${err}
   <div class="acts"><button class="buy big">Tạo và chơi</button>${L.length?'<button type="button" class="buy alt" data-back>Quay lại</button>':''}</div></form>`}
  if(view==='face'&&acc){t='Đổi ảnh đại diện';const L=facesOf(parse(rd(slot(acc.id)))),more=host.faces.length-L.length;h=`<form novalidate>${pickFace(L,acc.face)}${more?`<p class="ac-small">Còn ${more} ảnh ẩn. Có được bé cấp Bí ẩn hoặc Độc nhất thì ảnh của bé sẽ mở ra ở đây.</p>`:''}${err}<div class="acts"><button class="buy big">Lưu ảnh</button><button type="button" class="buy alt" data-back>Quay lại</button></div></form>`}
  if(view==='pin'&&a){t=`Chào ${a.name}`;h=`<form novalidate>${pinBox('Nhập mã 4 số')}${err}<div class="acts"><button class="buy big">Vào chơi</button><button type="button" class="buy alt" data-back>Quay lại</button></div></form>`}
  if(view==='del'&&a){t=`Xoá ${a.name}?`;h=`<form novalidate><p>Toàn bộ xu, chibi, map và cây của ${esc(a.name)} sẽ mất, không lấy lại được.</p>${a.pin?pinBox('Nhập mã 4 số để xoá'):''}${err}<div class="acts"><button class="buy big">Xoá hẳn</button><button type="button" class="buy alt" data-back>Giữ lại</button></div></form>`}
  if(host.admin&&(view==='list'||view==='new'))h+=`<div class="ac-admin"><p><strong>Tài khoản admin</strong><br>Để thử tính năng: đủ 12 bé, mở hết map và phòng, nhiều xu. Tách riêng với các tài khoản khác.</p><button type="button" class="buy alt" data-admin>${find('admin')?'Vào admin':'Tạo admin'}</button>${find('admin')?'<button type="button" class="buy alt" data-admin="new">Làm mới</button>':''}</div>`;
  dlg.innerHTML=`<header><h2 id="whoT">${esc(t)}</h2>${acc?'<button class="x" data-x aria-label="Đóng">×</button>':''}</header><div class="body">${h}<p class="ac-where">${WHERE[mode]}</p></div>`}
 const fail=m=>{note=m;const e=dlg.querySelector('.ac-err');if(e)e.textContent=m};
 dlg.addEventListener('change',e=>{if(e.target.name==='face')faceSel=e.target.value});
 dlg.addEventListener('click',e=>{if(e.target===dlg&&acc)return dlg.close();const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if('x'in D)dlg.close();else if('admin'in D){if(acc?.id==='admin'&&D.admin!=='new')return dlg.close();if(acc?.id==='admin')acc=null;else leave();if(!find('admin')||D.admin==='new'||!host.valid(parse(rd(slot('admin'))))){const d=host.admin();wr(slot('admin'),JSON.stringify(d));store({id:'admin',name:'Admin',face:host.faces[0].id,pin:'',at:Date.now(),sum:host.sum(d)})}play('admin')}else if(D.go)enter(D.go);else if('new'in D)show('new');else if('face'in D){host.flush();show('face')}else if('back'in D)show('list');else if('help'in D){dlg.close();host.help()}else if(D.del){pickId=D.del;show('del')}});
 let busy=false;
 dlg.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;busy=true;try{const F=e.target.elements,pin=F.pin?.value.trim()||'';
  if(view==='new'){const name=F.name.value.trim().replace(/\s+/g,' ');
   if(!name){fail('Bạn chưa nhập tên.');return F.name.focus()}
   if(list().some(a=>a.name.toLowerCase()===name.toLowerCase())){fail('Tên này đã có. Hãy chọn tên khác.');return F.name.focus()}
   if(pin&&!/^\d{4}$/.test(pin)){fail('Mã phải đủ 4 chữ số.');return F.pin.focus()}
   const id='a'+rid(),p=pin?await hash(id,pin):'',old=legacy(),d=old||host.fresh();leave();
   wr(slot(id),JSON.stringify(d));store({id,name,face:faceSel,pin:p,at:Date.now(),sum:host.sum(d)});if(old&&rd(slot(id)))rm(KEY);
   play(id)}
  else if(view==='face'){if(!acc)return show('list');const f=facesOf(parse(rd(slot(acc.id)))).find(f=>f.id===F.face.value);if(f){acc.face=f.id;acc.at=Date.now();store(acc);push(acc.id);badge()}dlg.close()}
  else{const a=find(pickId);if(!a)return show('list');
   if(a.pin&&await hash(a.id,pin)!==a.pin){fail('Mã chưa đúng.');F.pin.value='';return F.pin.focus()}
   if(view==='pin'){leave();play(a.id)}
   else{const was=acc?.id===a.id;if(was)acc=null;drop(a.id);if(col)chain=chain.then(()=>col.doc(a.id).set({del:true,at:Date.now(),by:SID})).catch(()=>setMode('late'));if(was)host.close();show('list',`Đã xoá ${a.name}.`)}}
 }finally{busy=false}});
 const btn=document.getElementById('accB');btn.onclick=()=>show('list');
 function badge(){btn.hidden=!acc;if(!acc)return;btn.querySelector('.ac-face').style.backgroundImage=`url(pets/${acc.face}-face.webp)`;btn.querySelector('.ac-name').textContent=acc.name;btn.setAttribute('aria-label',`Tài khoản ${acc.name}, bấm để đổi`)}

 return{save,dlg,get id(){return acc?.id??null},
  /** Vào thẳng tài khoản chơi gần nhất, hoặc hiện màn hình chọn. h: trạng thái trang giữ lại khi artifact có bản mới. */
  async start(h){if(host.valid(h))wr(KEY,JSON.stringify(h));
   else if(h?.id&&find(h.id)&&host.valid(h.s)){wr(slot(h.id),JSON.stringify(h.s));const a=find(h.id);a.at=Math.max(a.at,h.at||0);store(a)}
   if(hasCloud){const c=connect().catch(()=>setMode('local'));await Promise.race([c,new Promise(r=>setTimeout(r,5000))])}
   if(acc)return;const id=h?.id||rd(CUR),a=id&&find(id);
   if(a&&(!a.pin||h?.id===id))play(id);else if(a){pickId=id;show('pin')}else show('list')}}}
