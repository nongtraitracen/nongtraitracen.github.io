// ĐƯỜNG MẠNG cho phố chung, dùng Firebase Realtime Database (gói miễn phí). Luật bảo mật: nguon/database.rules.json
// pho/<mã>/tt {chu, luc} | pho/<mã>/ng/<uid> {n tên, p bé, x, y (0..1), ev 'kiểu:giá trị:số'} | qua/<uid>/<id> {tu, n, k}
// Bưu điện: hopthu/<mã hộp> {u chủ, n tên} | thu/<mã hộp>/<id> {g người gửi, tu mã hộp người gửi, tn, loi, qua, xu, at} | chan/<mã hộp>/<người bị chặn>
// Thử trên máy không cần Firebase: đặt localStorage pho-gia = 1, các thẻ cùng trình duyệt sẽ thấy nhau.
import {preload,current,signIn,ungdung} from './cloud.js?v=1226154955';
const URL_='https://nongtraitracen-default-rtdb.asia-southeast1.firebasedatabase.app',LIB='https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js';
const may=location.hostname==='localhost',gia=may&&(()=>{try{return localStorage.getItem('pho-gia')==='1'}catch{return false}})();
/** Có trên web và trên máy; artifact chặn mạng ngoài nên không có. */
export const coMang=!window.claude&&(may||location.hostname==='nongtraitracen.github.io');
const loi=(m,k)=>Object.assign(Error(m),{k});
let db=null,D=null;
async function noi(){if(D)return;await preload();const m=await import(LIB);db=m.getDatabase(ungdung(),URL_);D=m}
/** Người đang đăng nhập (null nếu chưa); dn: mở cửa sổ Google. */
export async function ai(dn){if(gia)return{id:sessionStorage.getItem('pho-uid')||(sessionStorage.setItem('pho-uid','u'+Math.random().toString(36).slice(2,9)),sessionStorage.getItem('pho-uid'))};return dn?signIn():current()}
export const san=()=>gia?Promise.resolve():preload();
const cho=(p,ms=9000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(loi('Mạng chậm quá, hoặc phố chung chưa được bật. Thử lại sau nhé.')),ms))]);
const dich=e=>/permission/i.test(e?.code||e?.message||'')?loi('Chưa vào được: máy chủ phố chung chưa cho phép. Có thể luật bảo mật chưa được dán.'):e.message?e:loi('Chưa nối được mạng.');
/** Vào phố. moi: mở phố mới. nghe: {nguoi(id,dữ liệu|null), qua(id,quà), mat(true|false)}. Trả về {gui(phần đổi), tang(uid,quà), xong(id quà), roi()} */
export async function vaoPho(ma,moi,uid,me,nghe){if(gia)return vaoGia(ma,uid,me,nghe);
 try{await cho(noi());const{ref,get,set,update,push,remove,onValue,onChildAdded,onChildChanged,onChildRemoved,onDisconnect,serverTimestamp}=D,tt=ref(db,`pho/${ma}/tt`),ng=ref(db,`pho/${ma}/ng`),toi=ref(db,`pho/${ma}/ng/${uid}`),hop=ref(db,'qua/'+uid);
  const co=(await cho(get(tt))).exists();if(!moi&&!co)throw loi('Không có phố nào mang mã này. Xem lại mã nhé.');if(moi&&co)throw loi('trung','trung');if(moi)await cho(set(tt,{chu:uid,luc:serverTimestamp()}));
  const dong=(await cho(get(ng))).size;if(dong>=20)throw loi('Phố đang đông quá, đợi có người ra nhé.');
  const ban={...me},tat=[];let het=false;const tuoi=()=>onDisconnect(toi).remove().then(()=>!het&&set(toi,ban));await cho(tuoi());
  let lan=0;tat.push(onValue(ref(db,'.info/connected'),s=>{const v=s.val();if(v&&lan++)tuoi().catch(()=>{});nghe.mat(!v)}));
  tat.push(onChildAdded(ng,s=>nghe.nguoi(s.key,s.val())),onChildChanged(ng,s=>nghe.nguoi(s.key,s.val())),onChildRemoved(ng,s=>nghe.nguoi(s.key,null)),onChildAdded(hop,s=>nghe.qua(s.key,s.val())));
  return{gui(o){Object.assign(ban,o);return update(toi,o).catch(()=>{})},tang:(u,q)=>set(push(ref(db,'qua/'+u)),q),xong:id=>remove(ref(db,`qua/${uid}/${id}`)).catch(()=>{}),roi(){het=true;tat.forEach(f=>f());onDisconnect(toi).cancel().catch(()=>{});return remove(toi).catch(()=>{})}}}
 catch(e){throw dich(e)}}
/** Mạng giả giữa các thẻ của một trình duyệt, để thử. */
function vaoGia(ma,uid,me,nghe){const b=new BroadcastChannel('pho-'+ma),ban={...me},all=()=>b.postMessage({t:'len',u:uid,d:{...ban}});b.onmessage=({data:m})=>{if(m.t==='hoi')all();if(m.t==='len'||m.t==='hoi')nghe.nguoi(m.u,m.d);if(m.t==='roi')nghe.nguoi(m.u,null);if(m.t==='qua'&&m.den===uid)nghe.qua(Math.random().toString(36),m.d)};
 b.postMessage({t:'hoi',u:uid,d:{...ban}});nghe.nguoi(uid,ban);nghe.mat(false);const di=()=>b.postMessage({t:'roi',u:uid});addEventListener('pagehide',di);
 return{async gui(o){Object.assign(ban,o);all();nghe.nguoi(uid,{...ban})},async tang(den,d){b.postMessage({t:'qua',den,d})},async xong(){},async roi(){di();removeEventListener('pagehide',di);b.close()}}}
/** Bưu điện trên web. Trả về null nếu chưa đăng nhập Google; không thì {uid, dangKy(mã,tên), tim(mã) tên hoặc null, nghe(mã,cb(id,thư,xoá)) → hàm tắt, gui(mã,id,thư), chan(mã,người gửi)}. */
export async function moThu(){if(gia)return thuGia((await ai()).id);const u=await ai(false);if(!u)return null;await cho(noi());const{ref,get,set,remove,onChildAdded}=D,r=p=>ref(db,p),w=p=>cho(p,12000).catch(e=>{throw dich(e)});
 return{uid:u.id,dangKy:(ma,n)=>w(set(r('hopthu/'+ma),{u:u.id,n})),tim:async ma=>(await w(get(r('hopthu/'+ma)))).val()?.n||null,nghe:(ma,cb)=>onChildAdded(r('thu/'+ma),s=>cb(s.key,s.val(),()=>remove(r(`thu/${ma}/${s.key}`))),()=>{}),/* quá giờ thì báo 'cham': thư vẫn nằm hàng đợi, có mạng là tới, nên thu.js không trả đồ lại */gui:(den,id,o)=>Promise.race([set(r(`thu/${den}/${id}`),{...o,g:u.id}).catch(e=>{throw dich(e)}),new Promise((_,x)=>setTimeout(()=>x(Error('cham')),12000))]),chan:(ma,x)=>w(set(r(`chan/${ma}/${x}`),true))}}
/** Bưu điện giả để thử trên máy: các thẻ của một trình duyệt dùng chung localStorage 'thu-gia'. */
function thuGia(uid){const K='thu-gia',doc=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch{return{}}},sua=f=>{const o=doc();for(const k of['h','t','c'])o[k]??={};f(o);localStorage.setItem(K,JSON.stringify(o))};
 return{uid,async dangKy(ma,n){sua(o=>o.h[ma]={u:uid,n})},async tim(ma){return doc().h?.[ma]?.n||null},nghe(ma,cb){const da=new Set,f=()=>{for(const[id,d]of Object.entries(doc().t?.[ma]||{}))if(!da.has(id)){da.add(id);cb(id,d,()=>sua(o=>{delete o.t[ma]?.[id]}))}},i=setInterval(f,400);return()=>clearInterval(i)},async gui(den,id,d){if(doc().c?.[den]?.[uid])throw Error('chan');sua(o=>(o.t[den]??={})[id]={...d,g:uid})},async chan(ma,x){sua(o=>(o.c[ma]??={})[x]=true)}}}
