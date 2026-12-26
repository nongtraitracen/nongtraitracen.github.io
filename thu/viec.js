// VIỆC CỦA CẢ NHÀ: giao bé vào từng chỗ làm, giờ làm 6 tới 22 giờ trong game. Lưu ở S.viec = {idBé: idViệc}.
// Các tệp khác đăng ký chỗ làm bằng G.viec.dangKy({...}):
//  id, n tên, nhom 'xu' | 'an' | 'don', mo một câu tả việc, cho() số chỗ gốc (chỗ thêm lấy ở G.ct.them), lam(p) bắt đầu một việc nhỏ, trả false nếu chưa có gì làm
//  không bắt buộc: mo_() dùng được chưa, khoa() lý do chưa mở, cam(id) lý do bé không được làm, hop(id) lời khen hợp việc, thoi(p) gọi khi bé rời tay (đổi việc, đi ăn, tan làm),
//  ql: ghế quản lý (quan-ly.js), diem(id) điểm xếp hạng riêng,
//  tin() một dòng tình hình, hinh tên hình, khu nơi đứng chờ khi chưa có việc, phu() trả true khi cần bé rảnh qua phụ (không có thì tính theo chỗ trống), bang tên bảng chi tiết
import * as NT from './noi-tai.js?v=1226154955';
import {FEEL,feelOf} from './cam-xuc.js?v=1226154955';
import {createQuanLy,fixQuanLy,GHE,LOI} from './quan-ly.js?v=1226154955';
import {eager} from './chores.js?v=1226154955';
const {nofood,farmOf}=NT;
export const VIEC=[];
export const TU=6,DEN=22; // giờ làm
const IDS=[...GHE,'ruong','cay','bien','suoi','dua','sap','quan','cho','bep','ban','giao','lao','nha'];
const NHOM=[['xu','Kiếm xu','coin'],['an','Lo ăn uống','bowl'],['don','Dọn dẹp','soap']];
const HINH={ruong:'carrot',cay:'apple',bien:'shell',suoi:'drop',dua:'ball',sap:'magnet',quan:'pot',cho:'bagc',bep:'rice',ban:'trough',giao:'bread',lao:'soap',nha:'home'};
/* Nơi bé đứng chờ khi chỗ làm chưa có việc. */
const KHU={ruong:'garden',cay:'orchard',bien:'beach',suoi:'onsen',dua:'track',sap:'city',quan:'city',lao:'city',cho:'farm',ban:'farm',giao:'farm',bep:'house',nha:'house'};
const BANG={bien:'kiemxu',suoi:'kiemxu',dua:'kiemxu',sap:'kiemxu'};
/* Bé rảnh không phụ các việc này: bếp, đi chợ, quán tự lo ca. */
const KHONGPHU=['bep','cho','quan'];
/* Tự xếp không động tới việc đi chợ vì việc đó tiêu xu của người chơi. */
const TUXEP=['ruong','ban','bep','nha','sap','cay','giao','bien','quan','lao','suoi','dua'];
const DOI=45,BAN=22,MET=20,LA=10,CHAN=18; // no, sạch, sức dưới mức này thì đi lo thân trước; LA là đói lả; CHAN là chán quá

/** Bản lưu cũ chưa có việc nào; bỏ bé không còn, việc lạ. */
export function fixViec(S){const v=S.viec&&typeof S.viec==='object'&&!Array.isArray(S.viec)?S.viec:{},co=new Set((S.pets||[]).map(p=>p.id));S.viec={};for(const id in v)if(co.has(id)&&IDS.includes(v[id]))S.viec[id]=v[id];fixQuanLy(S)}

/** Bảng đang mở thì giữ yên chỗ từng bé: xếp L theo thứ tự đã nhớ T, ai mới thêm thì đứng cuối. Số liệu vẫn chạy, chỉ không đổi chỗ. */
export const yenCho=(L,T,id=x=>x.id)=>{for(const x of L)if(!T.includes(id(x)))T.push(id(x));return[...L].sort((a,b)=>T.indexOf(id(a))-T.indexOf(id(b)))};
export function createViec(G){
 VIEC.length=0;
 const {pick,rnd}=G,S=()=>G.S,V=()=>S().viec??={},R=Math.random,cua=id=>V()[id]||'',tim=id=>VIEC.find(v=>v.id===id),pet=id=>G.pets.find(p=>p.id===id);
 const ds=v=>S().pets.filter(p=>V()[p.id]===v).map(p=>p.id),mo=v=>!!v&&(!v.mo_||!!v.mo_()),soCho=v=>Math.max(0,Math.floor(v.cho?.()||0))+(G.ct?.them?.(v.id)||0);
 const gio=()=>{const h=S().t/60;return h>=TU&&h<DEN},dangHD=()=>S().hd>=0;
 /** Lý do bé không được giữ việc này; '' là được. Bé bị cấm đồ ăn thì cấm mọi việc nhóm ăn. */
 const cam=(v,id)=>v.nhom==='an'&&nofood(id)?'Bị cấm đụng vào đồ ăn, kẻo ăn hết':v.cam?.(id)||'';
 /** Việc đang có hiệu lực của bé (đã mở khoá), không có thì undefined. */
 const lamGi=p=>{const v=tim(cua(p.id));return mo(v)?v:undefined};
 function dangKy(v){const i=VIEC.findIndex(o=>o.id===v.id);if(i<0)VIEC.push(v);else VIEC[i]=v;VIEC.sort((a,b)=>IDS.indexOf(a.id)-IDS.indexOf(b.id))}
 /* ---------- Tốc độ: riêng bé x đồng đội x quản lý ---------- */
 const dang=p=>p&&(p.giup?.v||cua(p.id))||'',/** Các bé cùng làm một chỗ, kể cả bé qua phụ. */cung=v=>G.pets.filter(q=>dang(q)===v);
 const rieng=(id,v)=>NT.viecOf?.(id,v)??farmOf(id).work??1;
 /** Đồng đội có thẻ team thì cả chỗ nhanh hơn, tối đa 30%; làm một mình một chỗ thì tính solo2. */
 function dongDoi(id,v){const L=cung(v),n=L.filter(q=>q.id!==id);return n.length?1+Math.min(.3,n.reduce((a,q)=>a+(farmOf(q.id).team||0),0)):1+(farmOf(id).solo2||0)}
 /** Hệ số tốc độ cuối cùng của bé ở việc đang giữ; chưa có việc thì chỉ tính riêng bé. */
 function toc(id){const p=pet(id),v=dang(p);if(!v||tim(v)?.ql)return farmOf(id).work??1;return Math.min(2,rieng(id,v)*dongDoi(id,v)*ql.toc(p))}
 /** Hệ số thu được của bé nhờ quản lý. */
 const loi=id=>ql.thu(pet(id));
 /** Một việc của bé kéo dài gấp mấy lần: tốc độ và cảm xúc. */
 const cham=p=>1/(toc(p.id)*FEEL[feelOf(p)].v);
 /** Nhà hàng có quản lý: cả quán nhanh hơn chừng này. Cho id thì tính đúng bé đó, kể cả lúc vừa được ghé. */
 const tocQuan=id=>{if(id)return ql.toc(pet(id));const L=cung('quan');return L.length?L.reduce((a,p)=>a+ql.toc(p),0)/L.length:1};
 /** Làm được n, thu thêm nhờ quản lý; phần lẻ thì tính bằng may rủi. */
 const themLoi=(id,n)=>{const x=n*loi(id);return Math.floor(x)+(R()<x%1?1:0)};
 /** Báo cho việc cũ là bé rời tay. */
 function buong(p){const v=p&&p.vl&&tim(p.vl);if(!p)return;p.vl='';v?.thoi?.(p)}
 function nghi(id){if(!cua(id))return false;const p=pet(id);buong(p);delete V()[id];ql.quen();if(p){p.giup=null;p.phuT=rnd(40,90)}return true}
 /** Giao bé id vào việc vid; trả false nếu không được (chưa mở, bị cấm, hết chỗ). */
 function giao(id,vid){const v=tim(vid);if(!mo(v)||!S().pets.some(p=>p.id===id)||cam(v,id))return false;if(cua(id)===vid)return true;if(ds(vid).length>=soCho(v))return false;
  nghi(id);V()[id]=vid;ql.quen();const p=pet(id);if(p){buong(p);p.giup=null;if(p.st==='idle'&&!p.ask&&!p.duo)p.wait=Math.min(p.wait,.6)}return true}
 /** Đi tới khu k (kể cả đang ở trong nhà) rồi mới làm fn. */
 function den(p,k,fn){if(p.s.m===k)return fn();G.travel(p,k,()=>den(p,k,fn))}

 /* ---------- Một lượt nghĩ của bé ---------- */
 /** Chưa có việc thì đứng ở chỗ làm mà chờ, không đi chơi. */
 function choViec(p,v){const k=v.khu||KHU[v.id]||'farm';
  if(k==='house'){const r=v.id==='bep'?'kitchen':'hall';if(p.s.m!=='house')return G.goHouse(p,r);if(v.id==='bep'&&p.s.r!==r)return G.goHouse(p,r);return G.go(p,R()<.15?'happy':'idle',rnd(3,6))}
  if(p.s.m!==k){if(k==='farm'||S().maps.includes(k)||k==='city')return G.travel(p,k,()=>G.go(p,'idle',1));return G.go(p,'idle',4)}
  if(R()<.35){const[x,y]=G.spot(k);return G.walk(p,p.x+(x-p.x)*.4,p.y+(y-p.y)*.4,false)}G.go(p,'idle',rnd(3,6))}
 /** Tan làm: ăn, tắm, rồi về phòng mình. */
 function veNghi(p){const s=p.s.s,n=S().beds?.[p.id];buong(p);if(p.s.c||p.s.m==='house')return false;if(s[0]<DOI&&S().table.length)return G.toTable?(G.toTable(p),true):false;if(s[1]<BAN&&G.toBath)return G.toBath(p),true;if(s[3]<85&&G.toBed)return G.toBed(p),true;G.goHouse(p,n&&S().rooms?.['bed'+n]?'bed'+n:'hall');return true}
 /** Gọi trong think() của lõi. true: đã lo cho bé; false: để luật cũ lo. */
 function think(p){if(dangHD()||['resto','market'].includes(p.s.m)||p.sk)return false;const v=lamGi(p),s=p.s.s;
  if(!v)return chuaGiao(p);if(!gio())return veNghi(p);if(p.job&&!p.ask)G.leaveJob(p);
  if(s[3]<MET||ql.nenNghi(p)){buong(p);if(!G.toBed)return false;G.toBed(p);return true}
  if(s[0]<DOI&&S().table.length){buong(p);if(!G.toTable)return false;G.toTable(p);return true}
  if(s[1]<BAN){buong(p);if(!G.toBath)return false;G.toBath(p);return true}
  if(s[0]<LA&&v.nhom!=='an'/* bé lo cơm mà đứng nghỉ thì cả nhà kẹt */){buong(p);if(R()<.4)G.talk(p,'Đói quá, bàn ăn hết đồ rồi!');G.go(p,'idle',5);return true}
  if(s[2]<CHAN){buong(p);if(R()<.5)G.talk(p,pick(['Nghỉ tay một chút nha!','Ngồi thở cái đã.']));G.go(p,'happy',3);p.eff=[0,0,6,0];return true}
  if(p.vl!==v.id){buong(p);p.vl=v.id}if(p.s.c&&!v.om)return false;
  if(!v.lam(p))choViec(p,v);return true}

 /* ---------- Bé chưa giao việc: đi chơi là chính, lâu lâu qua phụ ---------- */
 const canPhu=v=>v.phu?v.phu():ds(v.id).length<soCho(v),dangPhu=id=>G.pets.filter(p=>p.giup?.v===id).length;
 function chuaGiao(p){const s=p.s.s;if(p.s.c||s[3]<MET||s[1]<BAN||s[0]<DOI&&S().table.length)return false;return phu(p)}
 /** Phụ một việc nhỏ. Được vài việc thì thôi, đi chơi tiếp. */
 function phu(p){if(cua(p.id)&&lamGi(p)||dangHD())return false;
  if(p.giup){const v=tim(p.giup.v);if(gio()&&S().help!==false&&mo(v)&&p.giup.n-->0&&v.lam(p))return true;p.giup=null;buong(p);p.phuT=rnd(30,70)/eager(p.id);return false}
  if(!gio()||S().help===false||p.phuT>0||Math.min(...p.s.s)<38)return false;p.phuT=rnd(15,35);
  const L=VIEC.filter(v=>!v.ql&&!KHONGPHU.includes(v.id)&&mo(v)&&!cam(v,p.id)&&canPhu(v)&&dangPhu(v.id)<Math.max(1,soCho(v)-ds(v.id).length)).map(v=>[v,R()*(p.s.m===(v.khu||KHU[v.id])?2:1)*(v.hop?.(p.id)?1.4:1)]).sort((a,b)=>b[1]-a[1]).slice(0,3);
  for(const[v]of L){p.giup={v:v.id,n:2+(R()*3|0),t:150};if(!v.lam(p)){p.giup=null;continue}p.vl=v.id;if(R()<.6)G.talk(p,pick(['Để mình qua phụ một tay!','Đang thiếu người hả, có mình đây!','Mình giúp chút rồi đi chơi nha.']));return true}return false}

 /** Bé đang ở trong nhà, gọi mỗi khung hình từ indoors() của lõi. true: việc lo rồi, luật trong nhà bỏ qua. */
 function trongNha(p,dt){if(dangHD())return false;const v=lamGi(p);if(!v&&!p.giup)return false;
  if(!gio()){buong(p);p.giup=null;if(v){p.hw=Math.max(p.hw||0,20);if(p.s.c&&p.st==='idle'&&p.s.r!=='kitchen'){G.goHouse(p,'kitchen');return true}}return false}
  if(p.st!=='idle')return true;if(p.vNgay!==S().day){p.vNgay=S().day;if(S().t<TU*60+15)p.wait=rnd(0,14)/* sáng ra lần lượt cho đỡ kẹt cửa */}
  if((p.wait-=dt)>0)return true;p.wait=1;if(p.s.c&&!v?.om){G.goHouse(p,'kitchen');return true}return think(p)}
 /** Bé đang giữ việc trong giờ làm: lõi không kéo đi chỗ khác, không bắt đi nấu, đi chơi. */
 const giu=p=>!dangHD()&&(gio()&&(!!lamGi(p)||!!p.giup));

 /* ---------- Nhịp chung ---------- */
 let donT=0,cu=null;
 function donDep(){const s=S(),co=new Set(s.pets.map(p=>p.id));for(const id in V())if(!co.has(id)||!IDS.includes(V()[id]))delete V()[id];
  for(const v of VIEC){const L=ds(v.id);for(const id of L)if(cam(v,id))nghi(id);if(mo(v))for(const id of ds(v.id).slice(soCho(v)))nghi(id)}}
 function tick(dt){ql.tick(dt);for(const p of G.pets){if(p.phuT===undefined)p.phuT=rnd(5,40);else if(p.phuT>0)p.phuT-=dt;if(p.giup&&(p.giup.t-=dt)<0){p.giup=null;buong(p)}}
  if((donT-=dt)>0)return;donT=2;donDep();const g=gio();if(cu===true&&!g&&Object.keys(V()).length&&!dangHD())G.tip(`${DEN} giờ rồi, các bé tan làm về nghỉ`);cu=g}

 /* ---------- Tự xếp ---------- */
 const diem=(v,id)=>(v.hop?.(id)?30:0)+(S().pets.find(p=>p.id===id)?.s[3]||0)*.1+(pet(id)?.s.m==='resto'?v.id==='quan'?40:-60:0);
 /** Xếp bé đang rảnh vào chỗ trống, mỗi vòng mỗi việc một bé. Không động tới bé đã có việc. Trả về số bé vừa xếp. */
 function tuXep(){let n=0,co=true;while(co){co=false;for(const id of TUXEP){const v=tim(id);if(!mo(v)||ds(id).length>=soCho(v))continue;const L=S().pets.filter(p=>!cua(p.id)&&!cam(v,p.id)).sort((a,b)=>diem(v,b.id)-diem(v,a.id));if(L[0]&&giao(L[0].id,id)){n++;co=true}}}return n}

 /* ---------- Bảng ---------- */
 let chon=null,cuon=0; // chon {v, id}: đang chọn bé cho việc v, thay bé id nếu có
 const dlg=()=>document.getElementById('dlg'),mat=id=>`<span class="vi-f" style="${G.face(id)}"></span>`,muc=x=>Math.round(x/5)*5;
 const hienViec=p=>{const v=tim(cua(p.id)),q=pet(p.id);if(p.m==='resto'&&v?.id!=='quan'&&v?.id!=='lao')return v?`${v.n}, xong ca ở quán sẽ qua làm`:'Đang trong ca ở quán';return v?v.n:q?.giup?'Đang phụ một tay':'Đang đi chơi'};
 const dangLam=id=>{const p=pet(id);if(!p)return'';return p.st==='sleep'?'Đang ngủ':!gio()?'Đã tan làm':p.st==='eat'?'Đang ăn':p.st==='bath'?'Đang tắm':p.s.m==='market'?'Đi chợ':p.s.s[3]<MET?'Mệt rồi':p.s.s[0]<LA?'Đói quá':''};
 /** Bé đang làm gì, để hiện ở mọi nơi: {v: việc được giao, hinh, ten, nay: ngay lúc này}. */
 const oDau=p=>p.s.m==='house'?'trong nhà':'ở '+(G.mapName(p.s.m)||'nông trại').toLowerCase();
 function trangThai(id){const p=pet(id),v=tim(cua(id)),q=p?.s.m==='resto';if(!p)return{ten:'Đang nghỉ trong chuồng',nay:'',hinh:'moon'};
  const lam=v&&gio()&&mo(v)&&(p.vl===v.id||q);return{v:v?.id||'',hinh:v?v.hinh||HINH[v.id]:q?'pot':p.giup?'heart':'',ten:v?v.n:q?'Làm ở nhà hàng':'Chưa có việc',nay:(dangLam(id)||(v&&!q&&(v.id==='quan'||v.id==='lao')?'Chờ quán mở cửa':v?.ql&&gio()&&mo(v)&&p.vl===v.id?ql.nayDangLam(p)||'Đang xem cả nhóm làm':v&&!q&&gio()&&KHU[v.id]&&!['giao','cho','ban'].includes(v.id)&&p.s.m!==KHU[v.id]?'Đang đi tới chỗ làm':lam||q?'Đang làm':p.giup?`Đang phụ ${tim(p.giup.v)?.n.toLowerCase()||'một tay'}`:v?'Đang đi tới chỗ làm':'Đang đi chơi'))+', '+oDau(p)}}
 /** Tên việc bé đang giữ, '' là không vướng gì. */
 const ban=id=>{const v=tim(cua(id));return v?v.n:pet(id)?.s.m==='resto'?'Làm ở nhà hàng':''};
 /** Hỏi lại trước khi đổi việc. moi: tên việc mới; dong: làm khi đồng ý; lui: bảng quay về. */
 let cauHoi=null;
 function hoi(id,moi,dong,lui='viec',them=''){cauHoi={id,moi,dong,lui,them};G.open('viechoi')}
 function bangHoi(){const h=cauHoi;if(!h)return bang();const t=trangThai(h.id),n=G.name(h.id);return{t:'Đổi việc cho bé?',h:`<div class="vi vi-hoi">${mat(h.id)}<p><strong>${n} đang làm việc: ${ban(h.id)||t.ten}</strong><small>${t.nay}</small></p><p>Bạn chắc muốn đổi bé sang <strong>${h.moi}</strong> chứ?</p>${h.them?`<p><small>${h.them}</small></p>`:''}<div class="acts"><button class="buy big" data-vico>Đổi việc</button><button class="buy alt" data-vikhong>Thôi, để bé làm tiếp</button></div></div>`}}
 /** Lời khen hợp việc: của riêng việc đó, không có thì xem bé làm việc này nhanh hơn bao nhiêu. */
 const khen=(v,id)=>v.hop?.(id)||(NT.viecOf&&!v.ql&&NT.viecOf(id,v.id)>1.04?`Làm việc này nhanh hơn ${Math.round((NT.viecOf(id,v.id)-1)*100)}%`:'');
 function oViec(v){const L=ds(v.id),n=soCho(v),m=mo(v);
  return`<article class="vi-v${m?'':' khoa'}"><header>${G.svg(v.hinh||HINH[v.id])}<p><strong>${v.n}</strong><small>${m?v.tin?.()||v.mo||'':v.khoa?.()||'Chưa mở'}</small></p>${m&&(v.bang||BANG[v.id])?`<button class="vi-x" data-v="${v.bang||BANG[v.id]}" aria-label="Xem ${v.n}">Xem</button>`:''}${m?`<b class="${L.length<n?'thieu':''}">${L.length}/${n}</b>`:''}</header>${m?`<div class="vi-o">${L.map(id=>`<button data-vichon="${v.id}" data-vibe="${id}" aria-label="${G.name(id)}, ${v.n}. Bấm để đổi">${mat(id)}<span>${G.name(id)}</span><small>${dangLam(id)}</small></button>`).join('')}${Array(Math.max(0,n-L.length)).fill(`<button class="trong" data-vichon="${v.id}" aria-label="Thêm bé vào ${v.n}"><i>+</i><span>Chọn bé</span></button>`).join('')}</div>`:''}</article>`}
 /* Hai cách xem: theo chỗ làm, theo từng bé */
 let kieu=0,ai='',ttBe=null; // ttBe: thứ tự bé ở bảng Ai đang làm gì, đóng bảng thì xếp lại
 const thanhKieu=()=>`<div class="dx-f vi-k"><button data-vikieu="0" aria-pressed="${!kieu}">Theo chỗ làm</button><button data-vikieu="1" aria-pressed="${!!kieu}">Ai đang làm gì</button></div>`;
 const theoBe=P=>`<div class="vi-c">${yenCho([...P].sort((a,b)=>(ban(b.id)?1:0)-(ban(a.id)?1:0)),ttBe=dlg()?.open&&ttBe||[]).map(p=>{const t=trangThai(p.id);return`<button data-viai="${p.id}">${mat(p.id)}<span><strong>${G.name(p.id)}</strong><em class="${t.v||t.hinh==='pot'?'':'ranh'}">${t.hinh?G.svg(t.hinh):''}${t.ten}</em><small>${t.nay}</small></span><span class="vi-d">${t.v||t.hinh==='pot'?'Đổi việc':'Giao việc'}</span></button>`}).join('')||'<p>Chưa có bé nào. Mở hòm để nhận bé nhé.</p>'}</div>`;
 /** Chọn việc cho một bé. */
 function bangBe(){if(!S().pets.some(p=>p.id===ai))return bang();const t=trangThai(ai),c=cua(ai);return{t:G.name(ai),h:`<div class="vi"><div class="vi-n">${mat(ai)}<p><strong>${t.ten}</strong><small>${t.nay}</small></p>${c?`<button class="buy alt" data-vinghi="${ai}">Cho nghỉ</button>`:''}</div>${NHOM.map(([k,n,h])=>`<h3>${G.svg(h)}${n}</h3><div class="vi-c">${VIEC.filter(v=>v.nhom===k).map(v=>{const L=ds(v.id),m=mo(v),day=L.length>=soCho(v),x=c===v.id?'Đang làm việc này':!m?v.khoa?.()||'Chưa mở':cam(v,ai)||(day?`Đủ bé rồi: ${L.map(G.name).join(', ')}`:''),o=x?'':khen(v,ai);return`<button data-vicho="${v.id}" ${x?'disabled':''}>${G.svg(v.hinh||HINH[v.id])}<span><strong>${v.n}</strong><small>${x||v.mo||''}</small>${o?`<em>${o}</em>`:''}</span>${m?`<b class="vi-s">${L.length}/${soCho(v)}</b>`:''}</button>`}).join('')}</div>`).join('')}<div class="acts"><button class="buy alt" data-vilui>Quay lại</button></div></div>`}}
 function bang(){const P=S().pets,n=P.filter(p=>cua(p.id)).length,trong=VIEC.reduce((a,v)=>a+(mo(v)&&TUXEP.includes(v.id)?Math.max(0,soCho(v)-ds(v.id).length):0),0);
  if(kieu)return{t:'Giao việc',h:`<div class="vi">${thanhKieu()}${theoBe(P)}</div>`};
  return{t:'Giao việc',h:`<div class="vi">${thanhKieu()}<p class="vi-t"><strong>${n} bé có việc, ${P.length-n} bé đi chơi.</strong> ${gio()?`Đang giờ làm, tới ${DEN} giờ thì nghỉ.`:`Ngoài giờ làm, ${TU} giờ sáng các bé tự đi làm lại.`}</p><div class="acts"><button class="buy big" data-vitu ${trong&&n<P.length?'':'disabled'}>Tự xếp giúp</button><button class="buy alt" data-vigiup>Bé rảnh phụ việc: ${S().help===false?'tắt':'bật'}</button>${ql.nut()}</div>
   ${NHOM.map(([k,t,h])=>{const L=VIEC.filter(v=>v.nhom===k&&!v.ql);return L.length?`<h3>${G.svg(h)}${t}</h3>${ql.o(k)}<div class="vi-l">${L.map(oViec).join('')}</div>`:''}).join('')}<p>Bé có việc thì chỉ làm việc đó. Bé tự đi ăn, tắm, ngủ rồi quay lại làm. Quản lý không làm việc thường mà giúp cả nhóm nhanh hơn, đáng nhất khi nhóm có từ ${LOI} bé làm trở lên.</p></div>`}}
 function bangChon(){const v=tim(chon?.v);if(!v||!mo(v))return bang();const ten=chon.id&&cua(chon.id)===v.id?chon.id:'';
  const L=yenCho(S().pets.filter(p=>p.id!==ten&&cua(p.id)!==v.id).map(p=>{const c=cam(v,p.id),h=c?'':khen(v,p.id);return{p,c,h,d:(c?-1000:0)+(v.diem?v.diem(p.id):h?30:0)-(cua(p.id)?200:0)-(p.m==='resto'?60:0)+p.s[3]*.1}}).sort((a,b)=>b.d-a.d),chon.tt??=[],x=>x.p.id);
  const thanh=(k,x,t)=>`<i class="${x<30?'thap':''}" title="${t}">${G.svg(k)}<u><b style="width:${muc(x)}%"></b></u></i>`;
  return{t:v.n,h:`<div class="vi">${ten?`<div class="vi-n">${mat(ten)}<p><strong>${G.name(ten)}</strong><small>${dangLam(ten)||v.n}</small></p><button class="buy alt" data-vinghi="${ten}">Cho nghỉ</button></div><h3>Đổi bé khác</h3>`:`<p class="vi-t">${v.mo||''} Chọn một bé, bé hợp nhất đứng đầu.</p>`}${v.ql?`<p class="ql-k">Bé mới quản lý: ${ql.taSuc('').toLowerCase()}. Làm càng nhiều ngày càng giỏi, tới cấp 10. Đáng nhất khi nhóm có từ ${LOI} bé làm trở lên.</p>`:''}
   <div class="vi-c">${L.map(({p,c,h})=>`<button data-vigiao="${p.id}" ${c?'disabled':''}>${mat(p.id)}<span><strong>${G.name(p.id)}</strong><small>${hienViec(p)}</small>${c?`<em class="cam">${c}</em>`:h?`<em>${h}</em>`:''}</span><span class="vi-b">${thanh('moon',p.s[3],'Sức')}${thanh('bowl',p.s[0],'No')}</span></button>`).join('')||'<p>Không còn bé nào khác. Mở hòm để nhận thêm bé nhé.</p>'}</div><div class="acts"><button class="buy alt" data-vilui>Quay lại</button></div></div>`}}
 const view=v=>v==='viec'?bang():v==='viecchon'?bangChon():v==='viecbe'?bangBe():v==='viechoi'?bangHoi():null;
 const ve=()=>{chon=null;G.open('viec');const d=dlg();if(d)d.scrollTop=cuon},xong=()=>{G.SFX.up();G.save(true);G.ui()};
 function click(D){if(ql.click(D))return true;
  if('vichon'in D){cuon=dlg()?.scrollTop||0;chon={v:D.vichon,id:D.vibe||''};G.open('viecchon');return true}
  if('vilui'in D){ve();return true}
  if('vinghi'in D){const id=D.vinghi;if(nghi(id)){ql.roi(id);G.tip(`${G.name(id)} được nghỉ, đi chơi thôi`);xong()}ve();return true}
  if('vikieu'in D){kieu=+D.vikieu;ttBe=null;G.redraw();return true}
  if('viai'in D){cuon=dlg()?.scrollTop||0;ai=D.viai;G.open('viecbe');return true}
  if('vico'in D){const h=cauHoi;cauHoi=null;if(h){const x=h.dong();if(x!==false&&view(h.lui)===null)G.open(h.lui)}return true}
  if('vikhong'in D){const h=cauHoi;cauHoi=null;G.open(h?.lui||'viec');return true}
  if('vicho'in D){const v=tim(D.vicho),id=ai;if(!v)return true;const lam=()=>{if(giao(id,v.id)){G.tip(`${G.name(id)} nhận việc: ${v.n}`);xong()}else{G.SFX.no();G.tip(cam(v,id)||'Chỗ này đủ bé rồi')}ve()};if(ban(id)&&!(cua(id)===''&&v.id==='quan'))hoi(id,v.n,lam,'viecbe');else lam();return true}
  if('vigiao'in D&&!D.vichac&&ban(D.vigiao)&&cua(D.vigiao)!==chon?.v){const id=D.vigiao,c={...chon},v=tim(c.v),cu=c.id&&cua(c.id)===c.v?c.id:'';if(!v)return true;hoi(id,v.n,()=>{chon=c;click({vigiao:id,vichac:1})},'viecchon',cu?`${G.name(cu)} sẽ thôi làm ${v.n.toLowerCase()} và đi chơi.`:'');return true}
  if('vigiao'in D){const v=tim(chon?.v),id=D.vigiao,cu=chon?.id;if(!v)return true;const thay=cu&&cua(cu)===v.id&&cu!==id&&!cam(v,id)&&mo(v);if(thay)nghi(cu);if(giao(id,v.id)){G.tip(`${G.name(id)} nhận việc: ${v.n}`);xong()}else{if(thay)giao(cu,v.id);G.SFX.no();G.tip(cam(v,id)||'Chỗ này đủ bé rồi')}ve();return true}
  if('vitu'in D){const n=tuXep();G.tip(n?`Đã xếp việc cho ${n} bé`:'Không còn chỗ trống hoặc bé rảnh nào');if(n)xong();G.redraw();return true}
  if('vigiup'in D){S().help=S().help===false;G.tip(S().help?'Bé rảnh sẽ qua phụ chỗ thiếu người':'Bé rảnh chỉ đi chơi');G.save();G.redraw();return true}
  return false}

 /* ---------- Hai việc trồng trọt ---------- */
 const vuon=(m,L)=>{const n=L().length,dem=k=>L().filter((_,i)=>G.chores.can(m,i)===k).length,hat=()=>G.nong.hatBe(m).reduce((a,k)=>a+S().seeds[k],0);
  const chin=dem('ripe'),kho=dem('dry'),trong=dem('empty'),h=hat();return`${n} ${m==='garden'?'ô':'hố'}${chin?`, ${chin} chín`:''}${kho?`, ${kho} cần tưới`:''}. ${h?`Còn ${h} ${m==='garden'?'hạt':'cây giống'}`:trong?'Hết giống, mua ở chợ':'Đã trồng kín'}${G.nong.lenh(m).length?`. Đang trồng: ${G.nong.lenh(m).map(k=>G.nong.ten(k)).join(', ')}`:''}`};
 const hopVuon=id=>{const w=rieng(id,'ruong');return w>1.04?`Hợp trồng trọt, nhanh hơn ${Math.round((w-1)*100)}%`:eager(id)>=1.3?'Rất thích làm vườn':''};
 const ruongCay=(id,n,m,L,mo,them)=>dangKy({id,n,nhom:'xu',mo,om:true/* bé vẫn làm tiếp khi đang ôm giỏ */,hop:hopVuon,lam:p=>G.chores.lam(p,m,cua(p.id)===id),tin:()=>vuon(m,L),phu:()=>G.chores.dem(m)>ds(id).length*4,...them});
 ruongCay('ruong','Ruộng','garden',()=>S().plots,'Trồng, tưới, nhổ cỏ, bắt sâu, hái rồi mang vào kho.',{cho:()=>1+Math.ceil(S().plots.length/12)});
 ruongCay('cay','Vườn cây','orchard',()=>S().trees,'Trồng cây ăn quả, tưới và hái quả mang vào kho.',{cho:()=>Math.max(1,Math.ceil(S().trees.length/8)),mo_:()=>S().maps.includes('orchard'),khoa:()=>`Mở ở cấp ${G.cap?.MO?.orchard||3}`});

 /* ---------- Quản lý ---------- */
 const ql=createQuanLy(G,{VIEC,dangKy,tim,cua,ds,mo,soCho,cam,giao,gio,dang,trangThai,diem:(v,id)=>diem(v,id)+rieng(id,v.id)*20});ql.dangKy();

 return{ql,toc,loi,cham,tocQuan,themLoi,dang,/** Đi lại nhanh hơn, đỡ mệt hơn nhờ quản lý: nhân vào step() của lõi. */nhanh:p=>ql.toc(p),met:p=>ql.met(p),ghi:ql.ghi,trangThai,hoi,ban,/** Mở bảng chọn việc cho một bé. */moBe(id){ai=id;G.open('viecbe')},VIEC,dangKy,cua,ds,giao,nghi,gio,think,phu,trongNha,giu,den,tick,view,click,tuXep,soCho:id=>{const v=tim(id);return v?soCho(v):0},co:id=>!!cua(id)&&cua(id)!=='quan',open:()=>G.open('viec'),reset(){chon=cauHoi=null;donT=0;cu=null;ql.reset()}}}
