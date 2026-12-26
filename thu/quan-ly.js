// QUẢN LÝ NHÓM VIỆC: mỗi nhóm (xu, an, don) có một ghế quản lý, là một việc trong viec.js với id qlxu, qlan, qldon.
// Bé ngồi ghế không làm việc thường, đi vòng quanh chỗ làm của nhóm để cổ vũ, chỉ việc. Cả nhóm nhanh hơn, thu nhiều hơn, lâu mệt hơn; ai vừa được ghé thì hăng thêm một lúc.
// Lưu ở S.ql {xp:{bé: số ngày đã quản lý}, tu: tự điều bé rảnh, roi:{bé: ngày bạn cho nghỉ}, tin: ngày đã báo thiếu người, nay, qua: {d, v:{việc: làm được bao nhiêu}, g:{nhóm: {id, t, w, n}}}}.
// Lúc chạy: p.ql {q bé đang tìm, b: di | co, t, lan}, p.hang giây còn hăng. Không lưu.
import * as NT from './noi-tai.js?v=1226154955';
import {cauLam} from './life.js?v=1226154955';

export const GHE=['qlxu','qlan','qldon'],NHOMQL={qlxu:'xu',qlan:'an',qldon:'don'};
export const NGAY=[0,1,2,4,6,9,12,16,20,25]; // số ngày quản lý cần có để lên cấp 1..10
/** Sức của quản lý cấp l: toc nhanh hơn, thu nhiều hơn, met đỡ mệt, ghe thêm khi vừa được ghé. */
export const SUC=l=>{const k=(l-1)/9;return{toc:.15+.15*k,thu:.08+.07*k,met:.15+.15*k,ghe:.1+.05*k}};
export const TOIDA={toc:.45,thu:.22,met:.4,ghe:.15},LOI=3; // trần khi bé giỏi quản lý | nhóm có từ chừng này bé làm thì cử quản lý mới lời
const HANG=60,GAN=170,CO=3.2,NGHI=32; // giây còn hăng | một lần ghé thì bé đứng trong khoảng này cũng nghe | giây đứng cổ vũ | sức dưới mức này thì nhắc đi nghỉ
const TEN={xu:'kiếm xu',an:'lo ăn uống',don:'dọn dẹp'},TIENG={xu:['Khách sắp tới, cố lên!','Làm khéo lắm, thêm chút nữa nha!','Nhóm mình hôm nay giỏi ghê!'],an:['Thơm quá, cả nhà đang chờ đó!','Bày đẹp lắm, làm tiếp nha!','Bếp núc gọn gàng quá!'],don:['Sạch bong rồi, giỏi quá!','Còn góc kia nữa là xong!','Lau đều tay nha!']};
const VIECTIENG={ruong:['Hàng này tưới trước nha!','Cà rốt lên đẹp quá!'],cay:['Quả chín cây kia kìa!','Hái nhẹ tay thôi nha!'],sap:['Mời khách to lên nào!','Bày hàng đẹp ghê!'],suoi:['Khách cần khăn kìa!','Nước ấm vừa rồi đó!'],dua:['Giữ nhịp, giữ nhịp!','Khán giả đang vỗ tay kìa!'],bien:['Đào chỗ cát ướt thử xem!'],quan:['Cả quán cố lên nha!','Ca này đông vui quá!'],bep:['Nhỏ lửa lại chút nha!'],nha:['Lau phòng này trước nha!']};
const DAP=['Dạ, làm liền!','Hăng lên rồi!','Yên tâm, để mình!','Cảm ơn quản lý!','Nhanh tay lên nào!'];
/** Tên cho báo cáo: việc nào làm ra thứ gì. */
const RA={ruong:'nông sản',cay:'trái cây',bep:'món nấu',ban:'phần bày ra bàn',giao:'phần cơm giao tận tay',cho:'món mua về',nha:'vết bẩn đã lau'},XU=['sap','suoi','dua','bien','quan'];
/** Hình vẽ sổ và còi, chèn vào ICON của game.js. */
export const QICON={
 so:'<path d="M7 5h17q2 0 2 2v19q0 2-2 2H7z" fill="#c98a4c"/><path d="M10 7h14v18H10z" fill="#fffdf4"/><path d="M12 3h9v5h-9z" fill="#8a9aa6"/><path d="M13 12.500l1.500 1.500 2.500-3M13 19l1.500 1.500 2.500-3" fill="none" stroke="#2f7d2b" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 13h3.500M19 19.500h3.500" stroke="#9aa79c" stroke-width="1.800" stroke-linecap="round"/>',
 coi:'<path d="M4 11h15a8 8 0 1 1-8 9v-3H4z" fill="#ffc93c"/><path d="M4 11h15q3 0 5 2H4z" fill="#ffe08a"/><circle cx="19" cy="19.500" r="3.600" fill="#8a5a12"/><path d="M8 11V8h5v3" fill="none" stroke="#d08a12" stroke-width="2.200"/><path d="M25 5l1.500-2.500M28 8l2.500-1.500M21.500 5l-.5-3" stroke="#e8463f" stroke-width="2" stroke-linecap="round"/>'};

const so=(v,d=0)=>Number.isFinite(+v)&&v!==null&&+v>=0?+v:d,vat=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
/** Bản lưu cũ chưa có, thiếu hoặc hỏng thì về mặc định: chưa ai có ngày quản lý, tự điều bé tắt. */
export function fixQuanLy(S){const o=vat(S.ql),xp={},roi={};for(const id in vat(o.xp))if(so(o.xp[id]))xp[id]=Math.min(9999,so(o.xp[id]));for(const id in vat(o.roi))if(so(o.roi[id]))roi[id]=so(o.roi[id]);
 const ngay=x=>{x=vat(x);const v={},g={};for(const k in vat(x.v))if(so(x.v[k]))v[k]=so(x.v[k]);for(const k of['xu','an','don']){const a=vat(vat(x.g)[k]);if(so(a.w))g[k]={id:String(a.id||''),t:so(a.t),w:so(a.w),n:so(a.n)}}return{d:so(x.d),v,g}};
 return S.ql={xp,roi,tu:o.tu===true||o.tu===1,tin:so(o.tin),nay:ngay(o.nay),qua:ngay(o.qua)}}
export const capCua=d=>{let l=1;while(l<10&&d>=NGAY[l])l++;return l};

/** V: những hàm trong viec.js mà quản lý cần. */
export function createQuanLy(G,V){
 const S=()=>G.S,Q=()=>S().ql&&S().ql.nay?S().ql:fixQuanLy(S()),R=Math.random,pick=L=>L[R()*L.length|0],pet=id=>G.pets.find(p=>p.id===id),pt=x=>Math.round(x*100);
 const cap=id=>capCua(Q().xp[id]||0),boss=id=>Math.max(.5,Math.min(2,NT.farmOf(id).boss||1)),ai=k=>V.ds('ql'+k)[0]||'';
 /** Các bé đang giữ việc, hoặc đang qua phụ, trong nhóm k. */
 const doi=k=>G.pets.filter(p=>nhomCua(p)===k),nhomCua=p=>{const v=V.tim(V.dang(p));return v&&!v.ql?v.nhom:''};
 /** Quản lý mệt hay ngủ thì đỡ được ít hơn. */
 const luc=p=>!p||!V.gio()?0:p.st==='sleep'?.4:['resto','market'].includes(p.s.m)?.5:p.s.s[3]<30?.7:1;
 let nho={},nhoT=0;
 /** Sức đang có của nhóm k, tính lại mỗi nửa giây. null là chưa có quản lý. */
 function suc(k){if(k in nho)return nho[k];const id=ai(k),p=id&&pet(id);if(!p)return nho[k]=null;const c=SUC(cap(id)),b=boss(id),l=luc(p),n=x=>Math.min(TOIDA[x],c[x]*b);return nho[k]={id,p,l,cap:cap(id),toc:n('toc')*l,thu:n('thu')*l,met:n('met')*l,ghe:n('ghe'),du:{toc:n('toc'),thu:n('thu'),met:n('met'),ghe:n('ghe')}}}
 const cua=p=>{const k=p&&nhomCua(p);return k?suc(k):null},hang=p=>p.hang>0?Math.min(1,p.hang/20):0;
 /** Ba hệ số của một bé nhờ quản lý. */
 const toc=p=>{const s=cua(p);return s?1+s.toc+s.ghe*hang(p):1},thu=p=>1+(cua(p)?.thu||0),met=p=>1-(cua(p)?.met||0);
 /** Bé mệt thì nhắc đi nghỉ sớm một chút, nhưng mỗi chỗ làm chỉ một bé nghỉ một lúc. */
 function nenNghi(p){const s=cua(p);if(!s||s.l<.7||p.s.s[3]>=NGHI)return false;const v=V.dang(p);return!G.pets.some(q=>q!==p&&V.dang(q)===v&&q.st==='sleep')}

 /* ---------- Bé quản lý đi vòng ---------- */
 const noi=q=>q.s.m==='resto'?'city':q.s.m,cho=q=>{if(q.s.m!=='resto')return[q.x,q.y];const o=G.OM.city?.rest;return o?[o.x,o.y+34]:G.spot('city')};
 const thay=(p,q)=>p.s.m==='house'?q.s.m==='house'&&p.s.r===q.s.r:noi(q)===p.s.m&&Math.hypot(p.x-cho(q)[0],p.y-cho(q)[1])<GAN;
 const duoc=q=>!['sleep','bath','grab'].includes(q.st)&&q.s.m!=='market'&&!q.outing&&!q.sk&&q.st!=='eat'&&(q.s.m==='resto'||!!q.vl)/* chỉ ghé bé đang ở chỗ làm */;
 function thoi(p){if(p.ql){p.ql=null;if(p.tool==='so'||p.tool==='coi')p.tool=null}}
 /** Ghé bé lâu chưa được ghé nhất, tiện đường thì ghé trước. */
 function chon(p,k){let b=null,top=25;for(const q of doi(k)){if(q===p||!duoc(q))continue;const v=HANG-(q.hang||0)+(noi(q)===p.s.m?14:0)-(q.gheN>0?60:0)+R()*6;if(v>top){top=v;b=q}}return b}
 /** Một lượt của bé quản lý; false là cả nhóm vừa được ghé hoặc chưa ai làm. */
 function lam(p,k){if(p.ql?.b==='co')return true;const q=chon(p,k);if(!q)return false;p.ql={q,b:'di',t:70,lan:0};toi(p,k);return true}
 function toi(p,k){const a=p.ql;if(!a)return;const q=a.q,tiep=()=>{if(p.ql===a)toi(p,k)};if(!G.pets.includes(q)||!duoc(q)||nhomCua(q)!==k){thoi(p);return G.go(p,'idle',1)}
  if(thay(p,q))return co(p,k);if(++a.lan>7){q.gheN=40;thoi(p);return G.go(p,'idle',1)}
  if(q.s.m==='house')return G.goHouse(p,q.s.r,tiep);const m=noi(q);if(p.s.m!==m)return G.travel(p,m,tiep);
  const[x,y]=cho(q);G.walk(p,x+(p.x<x?-56:56),y+6,Math.hypot(p.x-x,p.y-y)>260,tiep);p.wait=Math.max(p.wait||0,25)}
 function co(p,k){const a=p.ql,v=V.dang(a.q);a.b='co';a.t=CO;a.L=doi(k).filter(q=>q!==p&&duoc(q)&&(thay(p,q)||q.s.m==='resto'&&a.q.s.m==='resto'));if(!a.L.includes(a.q))a.L.push(a.q);for(const q of a.L)q.hang=HANG;
  const g=nhom(k);g.n++;p.tool=R()<.5?'coi':'so';G.go(p,'work',CO+6);p.dir='D';G.talk(p,p.s.s[3]<30?'Mình hơi mệt, nhưng cả nhóm cố lên nha!':R()<.45&&cauLam(p.id,'ql')||pick(R()<.6&&VIECTIENG[v]||TIENG[k]))}
 function nhip(p,k,dt){const a=p.ql;if(!a)return;if(a.b==='di'){if((a.t-=dt)<0||['sleep','grab','eat','bath'].includes(p.st))thoi(p);return}
  if(p.st!=='work')return thoi(p);p.wait=9;a.t-=dt;if(!a.dap&&a.t<CO-1.3){a.dap=1;const q=a.q;if(q.st!=='sleep'&&q.s.m!=='resto')G.talk(q,pick(DAP));for(const q of a.L){G.say(q,'heart');G.gain(q,2,1.5)}}
  if(a.t<=0){thoi(p);G.love(p,.5);G.gain(p,2,2);G.go(p,'idle',G.rnd(.8,2))}}

 /* ---------- Sổ sách ---------- */
 /** Phần ghi hôm nay; sang ngày mới thì hôm nay thành hôm qua. */
 function nay(){const q=Q();if(q.nay.d!==S().day){if(q.nay.d)q.qua=q.nay;q.nay={d:S().day,v:{},g:{}};for(const id in q.roi)if(q.roi[id]<S().day)delete q.roi[id]}return q.nay}
 const nhom=k=>nay().g[k]??={id:ai(k),t:0,w:0,n:0};
 /** Các tệp khác báo: việc v vừa làm ra n. */
 const ghi=(v,n)=>{if(n>0){const o=nay().v;o[v]=(o[v]||0)+n}};
 /** Số chỗ trống theo từng việc của nhóm. */
 const thieu=k=>V.VIEC.filter(v=>v.nhom===k&&!v.ql&&V.mo(v)&&v.id!=='cho').map(v=>[v,V.soCho(v)-V.ds(v.id).length]).filter(o=>o[1]>0);
 const quanMo=()=>!!(G.resto?.mo||S().quan?.lien);
 /** Đưa một bé đang rảnh vào chỗ trống của nhóm k. Không bao giờ động tới bé đã có việc, bé bạn vừa cho nghỉ hôm nay, hay việc tiêu xu. */
 function dieu(k){const L=thieu(k).filter(([v])=>!['quan','lao'].includes(v.id)||quanMo()).sort((a,b)=>(V.ds(a[0].id).length>0)-(V.ds(b[0].id).length>0)||b[1]-a[1]);
  for(const[v]of L){const B=S().pets.filter(s=>!V.cua(s.id)&&!V.cam(v,s.id)&&!(Q().roi[s.id]>=S().day)&&!['resto','market'].includes(s.m)&&s.s[1]>=22&&s.s[3]>20&&!pet(s.id)?.sk).sort((a,b)=>V.diem(v,b.id)-V.diem(v,a.id));
   if(B[0]&&V.giao(B[0].id,v.id)){const m=pet(ai(k)),q=pet(B[0].id);if(m&&m.st!=='sleep')G.talk(m,`${G.name(q.id)} qua ${v.n.toLowerCase()} giúp nha!`);if(S().map!=='resto')G.tip(`Quản lý ${G.name(ai(k))} xếp ${G.name(q.id)} vào ${v.n.toLowerCase()}`);G.save();G.ui();return true}}return false}
 let cuT=null,dieuT=6;
 function tick(dt){if((nhoT-=dt)<=0){nhoT=.5;nho={}}nay();const t=S().t,ph=cuT===null?0:Math.max(0,Math.min(20,(t-cuT+1440)%1440)),gio=V.gio();cuT=t;
  for(const p of G.pets){if(p.hang>0)p.hang-=dt;if(p.gheN>0)p.gheN-=dt;if(p.ql&&(!gio||!NHOMQL[V.cua(p.id)])){thoi(p);if(p.st==='work')G.go(p,'idle',1)}}
  const xet=(dieuT-=dt)<=0;if(xet)dieuT=8;
  for(const k of['xu','an','don']){const s=suc(k);if(!s||!gio)continue;nhip(s.p,k,dt);const L=doi(k);if(!L.length&&!xet)continue;
   if(L.length){const g=nhom(k);g.id=s.id;for(const q of L){g.t+=(toc(q)-1)*dt;g.w+=dt}
    if(s.l===1){const l=cap(s.id);Q().xp[s.id]=(Q().xp[s.id]||0)+ph/960;if(cap(s.id)>l){nho={};G.tip(`${G.name(s.id)} lên quản lý cấp ${l+1}`);G.talk(s.p,'Mình quản lý giỏi hơn rồi nè!');G.save()}}}
   if(xet&&s.l>=.7){if(Q().tu)dieu(k);else if(Q().tin!==S().day&&t>390&&S().map!=='resto'){const T=thieu(k);if(T.length&&S().pets.some(p=>!V.cua(p.id))){Q().tin=S().day;G.tip(`Quản lý ${G.name(s.id)} báo thiếu người: ${T.slice(0,2).map(([v,n])=>`${v.n.toLowerCase()} ${n} chỗ`).join(', ')}`)}}}}}

 /* ---------- Bảng ---------- */
 const nho_=x=>x.charAt(0).toLowerCase()+x.slice(1);
 /** Một câu về sức của quản lý id. */
 const taSuc=id=>{const c=SUC(cap(id)),b=boss(id),n=x=>pt(Math.min(TOIDA[x],c[x]*b));return`Nhanh hơn ${n('toc')}%, thu thêm ${n('thu')}%, lâu mệt hơn ${n('met')}%`};
 const hop=id=>{const b=boss(id),l=cap(id),d=Q().xp[id]||0;return[b>1.04?`Khéo quản lý, mạnh hơn ${pt(b-1)}%`:'',d>=1?`Quản lý cấp ${l}`:''].filter(Boolean).join(', ')};
 const diem=id=>boss(id)*SUC(cap(id)).toc*200-(NT.farmOf(id).work||1)*10;
 /** Báo cáo của một ngày: nhóm làm được gì, nhanh hơn bao nhiêu nhờ quản lý. */
 function baoCao(k,x){const v=o=>Math.round(x.v[o]||0),xu=k==='xu'?XU.reduce((a,o)=>a+v(o),0):0,L=[xu?`${xu} xu`:'',...Object.keys(RA).filter(o=>V.tim(o)?.nhom===k&&v(o)).map(o=>`${v(o)} ${RA[o]}`)].filter(Boolean),g=x.g[k];
  return[L.length?`Làm được ${L.join(', ')}.`:'',g?.w>5&&g.id?`Nhanh hơn ${pt(g.t/g.w)}% nhờ ${G.PETS&&!G.PETS[g.id]?'quản lý':G.name(g.id)}, ghé ${g.n} lần.`:L.length?'Chưa có quản lý.':''].filter(Boolean).join(' ')}
 const nayDangLam=p=>{const a=p.ql;return a?a.b==='co'?`Đang cổ vũ ${G.name(a.q.id)}`:`Đang tới chỗ ${G.name(a.q.id)}`:''};
 function o(k){const v=V.tim('ql'+k);if(!v)return'';const id=ai(k),p=id&&pet(id),n=doi(k).length,T=thieu(k),q=Q(),s=id&&suc(k),d=q.xp[id]||0,l=id&&cap(id),nay_=baoCao(k,nay()),qua=q.qua.d?baoCao(k,q.qua):'';
  const khuyen=n<LOI?`Nhóm đang có ${n} bé làm. Từ ${LOI} bé trở lên thì cử quản lý mới lời, ít hơn thì để bé đó làm việc sẽ hơn.`:id?'':`Nhóm đang có ${n} bé làm, cử một bé quản lý là có lời.`;
  return`<article class="ql-o"><button class="ql-g${id?'':' trong'}" data-vichon="${v.id}" data-vibe="${id}" aria-label="${id?`${G.name(id)} quản lý nhóm ${TEN[k]}. Bấm để đổi`:`Chọn quản lý cho nhóm ${TEN[k]}`}">${id?`<span class="vi-f" style="${G.face(id)}"></span>`:'<i>+</i>'}<span><strong>${id?`${G.name(id)}, quản lý cấp ${l}`:'Chọn quản lý'}</strong><small>${id?p?V.trangThai(id).nay:'Đang nghỉ trong chuồng':`Đi vòng quanh cổ vũ nhóm ${TEN[k]}`}</small></span>${G.svg('coi')}</button>
   ${id?`<p>${taSuc(id)}. Vừa được ghé thì nhanh thêm ${pt(s?s.du.ghe:0)}% trong một phút.${s&&V.gio()&&s.l<1?` <b class="ql-m">${s.l<=.5?'Quản lý đang nghỉ':'Quản lý đang mệt'}, sức còn ${pt(s.l)}%.</b>`:''}</p><div class="ql-c"><span class="prog"><b style="width:${l>=10?100:Math.min(100,(d-NGAY[l-1])/(NGAY[l]-NGAY[l-1])*100)}%"></b></span><small>${l>=10?'Đã tới cấp cao nhất':`Còn ${Math.max(.1,NGAY[l]-d).toFixed(1).replace('.',',').replace(',0','')} ngày làm nữa lên cấp ${l+1}`}</small></div>`:''}
   ${khuyen?`<p class="ql-k">${khuyen}</p>`:''}${id&&T.length?`<p><b>Còn thiếu người:</b> ${T.map(([v,n])=>`${nho_(v.n)} ${n} chỗ`).join(', ')}.</p>`:''}${nay_?`<p><b>Hôm nay:</b> ${nay_}</p>`:''}${qua?`<p><b>Hôm qua:</b> ${qua}</p>`:''}</article>`}
 const nut=()=>['xu','an','don'].some(ai)?`<button class="buy alt" data-qltu aria-pressed="${Q().tu}">Quản lý tự xếp bé rảnh: ${Q().tu?'bật':'tắt'}</button>`:'';
 function click(D){if(!('qltu'in D))return false;Q().tu=!Q().tu;dieuT=1;G.tip(Q().tu?'Quản lý sẽ đưa bé rảnh vào chỗ trống. Bé bạn đã giao việc thì giữ nguyên':'Quản lý chỉ báo chỗ thiếu người, không tự xếp');G.save();G.redraw();return true}
 /** Đăng ký ba ghế với viec.js. */
 function dangKy(){for(const g of GHE){const k=NHOMQL[g];V.dangKy({id:g,n:`Quản lý ${TEN[k]}`,nhom:k,ql:true,hinh:'coi',mo:`Đi vòng quanh cổ vũ, chỉ việc cho nhóm ${TEN[k]}. Bé không làm việc khác.`,cho:()=>1,hop,diem,lam:p=>lam(p,k),thoi,phu:()=>false,khu:k==='an'?'farm':k==='don'?'house':'garden',tin:()=>''})}}
 return{dangKy,tick,toc,thu,met,nenNghi,suc,ghi,o,nut,click,cap,boss,hop,diem,taSuc,thieu,dieu,baoCao,nay,nayDangLam,thoi,quen(){nho={}},/** Bạn tự tay cho bé nghỉ: hôm nay quản lý không gọi bé nữa. */roi(id){Q().roi[id]=S().day},reset(){nho={};cuT=null;dieuT=6;for(const p of G.pets){p.ql=null;p.hang=p.gheN=0}}}}
