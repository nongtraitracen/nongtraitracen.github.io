// LƯU TRÊN MẠNG bằng Firebase (gói miễn phí), chỉ dùng ở trang web. Đăng nhập bằng Google.
// Mỗi người một ngăn: users/<uid>/farms/<mã tài khoản>. Luật bảo mật nằm trên Firebase, bản chép ở nguon/firestore.rules
// Cấu hình dưới đây là mã công khai của Firebase, không phải mật khẩu.
const CFG={apiKey:'AIzaSyDaseGCDLg70x_ZrkdiyTLD8ocxlTu7NfM',authDomain:'nongtraitracen.firebaseapp.com',projectId:'nongtraitracen',storageBucket:'nongtraitracen.firebasestorage.app',messagingSenderId:'226012094344',appId:'1:226012094344:web:ef09c40103d8c22456a43d'};
const LIB='https://www.gstatic.com/firebasejs/12.8.0/firebase-';
/** Chỉ những địa chỉ đã khai báo trên Firebase mới đăng nhập được. */
export const canGoogle=false&&!window.claude&&['nongtraitracen.github.io','localhost'].includes(location.hostname);
let au=null,app=null,auth=null,fs=null;
async function base(){if(auth)return;const[a,b]=await Promise.all([import(LIB+'app.js'),import(LIB+'auth.js')]);if(auth)return;app=a.initializeApp(CFG);au=b;auth=b.getAuth(app);auth.languageCode='vi'}
let ready=null;
/** Tải sẵn thư viện để lúc bấm nút thì cửa sổ Google mở ngay, không bị trình duyệt chặn. */
export const preload=()=>ready??=base().catch(e=>{ready=null;throw e});
/** Người đã đăng nhập từ lần trước, hoặc null. */
export async function current(){await preload();await auth.authStateReady();const u=auth.currentUser;return u&&{id:u.uid,mail:u.email||''}}
const WHY={'auth/popup-closed-by-user':'Bạn đã đóng cửa sổ đăng nhập.','auth/cancelled-popup-request':'','auth/popup-blocked':'Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên rồi bấm lại.','auth/network-request-failed':'Không có mạng, thử lại sau nhé.','auth/unauthorized-domain':'Địa chỉ này chưa được phép đăng nhập.'};
export async function signIn(){try{await preload();const p=new au.GoogleAuthProvider;p.setCustomParameters({prompt:'select_account'});const{user:u}=await au.signInWithPopup(auth,p);return{id:u.uid,mail:u.email||''}}
 catch(e){throw Error(WHY[e?.code]??'Chưa đăng nhập được. Nếu đang mở trong Zalo hoặc Facebook, hãy mở bằng Chrome hay Safari.')}}
export async function signOut(){await preload();await au.signOut(auth)}
/** Ngăn dữ liệu của một người: put ghi an toàn, watch nghe thay đổi. */
export async function box(uid){await preload();fs??=await import(LIB+'firestore.js');const db=fs.getFirestore(app),col=fs.collection(db,'users',uid,'farms');
 return{
  /** ok(bản đang có trên mạng) trả về false thì không ghi; khi đó put trả về bản đó. Mất mạng thì báo lỗi chứ không xếp hàng ghi đè về sau. */
  put(id,o,ok){const r=fs.doc(col,id);return fs.runTransaction(db,async t=>{const s=await t.get(r),d=s.exists()?s.data():null;if(d&&!ok(d))return d;t.set(r,o);return null})},
  watch(cb,err){return fs.onSnapshot(col,{includeMetadataChanges:true},q=>{if(!q.metadata.fromCache&&!q.metadata.hasPendingWrites)cb(q.docs)},err)}}}
/** Ứng dụng Firebase đã mở, cho mang.js dùng chung đăng nhập. */
export const ungdung=()=>app;
