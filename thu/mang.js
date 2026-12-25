// ĐƯỜNG MẠNG cho phố chung, dùng Firebase Realtime Database (gói miễn phí). Luật bảo mật: nguon/database.rules.json
// pho/<mã>/tt {chu, luc} | pho/<mã>/ng/<uid> {n tên, p bé, x, y (0..1), ev 'kiểu:giá trị:số'} | qua/<uid>/<id> {tu, n, k}
// Thử trên máy không cần Firebase: đặt localStorage pho-gia = 1, các thẻ cùng trình duyệt sẽ thấy nhau.
import {preload,current,signIn,ungdung} from './cloud.js?v=1225180104';
const URL_='https://nongtraitracen-default-rtdb.asia-southeast1.firebasedatabase.app',LIB='https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js';
const may=location.hostname==='localhost',gia=may&&(()=>{try{return localStorage.getItem('pho-gia')==='1'}catch{return false}})();
/** Đang chạy thử nên trên web chỉ mở ở trang thu/. Xong thì bỏ điều kiện thu/. */
export const coMang=!window.claude&&(may||location.hostname==='nongtraitracen.github.io'&&location.pathname.startsWith('/thu/'));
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
