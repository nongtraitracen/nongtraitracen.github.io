// CÂU CÁ: số liệu và luật. Hàm thuần, không đụng DOM, không đụng bản lưu. Hình ở ca-hinh.js, trò chơi ở cau-ca.js, giỏ và sổ ở ngu-nhan.js.
// Con cá: {id, co:'be'|'vua'|'to'|'khong', mau:[...'lap','vang','kim','cau'], kg}. Giá luôn tính lại bằng gia(ca), không lưu.
// Số liệu đã mô phỏng: nguon/_gameplay/kinh-te-v22.md, chạy lại bằng nguon/_gameplay/thu-ca.mjs.
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* ---------- 24 loài ---------- */
// n tên | b bậc | gia giá gốc | kg [nhẹ, nặng] của cỡ thường | luc độ khó kéo 0..1 | mo câu tả | khi: 'dem' hay 'ngay' nếu chỉ ra lúc đó
export const CA={
 cacom:{n:'Cá cơm',b:'common',gia:4,kg:[.02,.06],luc:.05,mo:'Bé bằng ngón tay, đi đâu cũng đi cả lớp.'},
 catrich:{n:'Cá trích',b:'common',gia:5,kg:[.1,.3],luc:.08,mo:'Bơi nhanh mà không biết đang bơi đi đâu.'},
 cabong:{n:'Cá bống',b:'common',gia:6,kg:[.08,.25],luc:.1,mo:'Nằm im dưới cát, tưởng không ai thấy.'},
 tomtich:{n:'Tôm tích',b:'common',gia:7,kg:[.08,.2],luc:.14,mo:'Đấm rất nhanh. Đừng bắt tay.'},
 cachi:{n:'Cá chỉ vàng',b:'common',gia:8,kg:[.1,.3],luc:.14,mo:'Có một sọc vàng, khoe cả ngày.'},
 carophi:{n:'Cá rô phi',b:'common',gia:9,kg:[.3,1.2],luc:.18,mo:'Ăn gì cũng được, ở đâu cũng quen.'},
 cuabien:{n:'Cua biển',b:'common',gia:10,kg:[.3,.9],luc:.22,mo:'Đi ngang nhưng rất thẳng tính.'},
 cahong:{n:'Cá hồng',b:'common',gia:12,kg:[.5,2],luc:.24,mo:'Lúc nào cũng như đang mắc cỡ.'},
 cahe:{n:'Cá hề',b:'rare',gia:16,kg:[.05,.2],luc:.28,mo:'Kể chuyện cười dở, được cái dễ thương.'},
 catrau:{n:'Cá trâu',b:'rare',gia:19,kg:[1,4],luc:.36,mo:'Lì như trâu, kéo mãi mới chịu lên.'},
 muc:{n:'Mực ống',b:'rare',gia:22,kg:[.3,1.5],luc:.34,mo:'Giật mình là phun mực, viết được cả trang.'},
 canoc:{n:'Cá nóc',b:'rare',gia:24,kg:[.3,1.5],luc:.32,mo:'Giận là phồng. Hết giận vẫn phồng.'},
 cangua:{n:'Cá ngựa',b:'rare',gia:27,kg:[.02,.08],luc:.4,mo:'Không cưỡi được, đã hỏi rồi.'},
 bachtuoc:{n:'Bạch tuộc',b:'rare',gia:32,kg:[1,5],luc:.46,mo:'Tám tay mà vẫn làm rơi đồ.'},
 cachinh:{n:'Cá chình điện',b:'epic',gia:48,kg:[2,8],luc:.54,mo:'Sạc được đèn pin, không sạc được điện thoại.'},
 cabuom:{n:'Cá bướm',b:'epic',gia:55,kg:[.1,.5],luc:.5,khi:'ngay',mo:'Bơi như bay, chỉ ra chơi lúc có nắng.'},
 caduoi:{n:'Cá đuối',b:'epic',gia:65,kg:[8,40],luc:.6,mo:'Tấm chăn biết bơi.'},
 camattrang:{n:'Cá mặt trăng',b:'epic',gia:80,kg:[50,300],luc:.58,khi:'dem',mo:'Tròn vo, nổi lên ngắm trăng thật.'},
 cakiem:{n:'Cá kiếm',b:'legendary',gia:120,kg:[60,250],luc:.74,mo:'Hiệp sĩ của biển, chưa tìm được bao kiếm.'},
 cangu:{n:'Cá ngừ đại dương',b:'legendary',gia:145,kg:[80,350],luc:.78,mo:'Bơi suốt đời không nghỉ, kể cả lúc ngủ.'},
 longden:{n:'Cá lồng đèn',b:'legendary',gia:180,kg:[4,20],luc:.72,khi:'dem',mo:'Tự mang đèn đi học về khuya.'},
 camap:{n:'Cá mập',b:'mythic',gia:280,kg:[200,900],luc:.88,mo:'Cười rất tươi. Hơi nhiều răng.'},
 rongbien:{n:'Rồng biển',b:'mythic',gia:340,kg:[1,6],luc:.92,mo:'Trông như rong, soi kỹ thì là rồng.'},
 casao:{n:'Cá sao trời',b:'mythic',gia:400,kg:[3,12],luc:.95,khi:'dem',mo:'Mỗi vảy là một điều ước còn để dành.'}};
export const CAID=Object.keys(CA),BACCA=['common','rare','epic','legendary','mythic'],TENBAC={common:'Thường',rare:'Hiếm',epic:'Sử thi',legendary:'Huyền thoại',mythic:'Thần thoại'};

/* ---------- Cỡ và biến dị ---------- */
export const HESO={be:.6,vua:1,to:1.8,khong:3,lap:2,vang:5,kim:12,cau:25},TRANHESO=100; // nhân với nhau, tối đa 100 lần giá gốc
export const CO=['be','vua','to','khong'],MAUCA=['lap','vang','kim','cau'];
export const TENCO={be:'Bé xíu',vua:'',to:'To',khong:'Khổng lồ'},TENMAU={lap:'Lấp lánh',vang:'Vàng',kim:'Kim cương',cau:'Cầu vồng'};
const NANG={be:.5,vua:1,to:1.6,khong:2.8}; // cỡ làm con cá nặng thêm mấy lần
const tron=k=>k<1?Math.round(k*1000)/1000:k<100?Math.round(k*100)/100:Math.round(k);
/** Tên đủ: "Cá hề To, Lấp lánh, Vàng". */
export const tenCa=ca=>{const x=[TENCO[ca.co],...(ca.mau||[]).map(m=>TENMAU[m])].filter(Boolean);return CA[ca.id].n+(x.length?' '+x.join(', '):'')};
/** Tổng hệ số của một con: cỡ x các biến dị x nặng nhẹ trong cỡ (0,9 tới 1,1), tối đa 100. */
export function heSo(ca){const d=CA[ca.id];let h=HESO[ca.co]||1;for(const m of new Set(ca.mau||[]))h*=MAUCA.includes(m)?HESO[m]:1;
 const k=(+ca.kg||0)/(NANG[ca.co]||1),t=d&&k>0?cl((k-d.kg[0])/(d.kg[1]-d.kg[0])):.5;return Math.min(TRANHESO,h*(.9+.2*t))}
export const gia=ca=>CA[ca?.id]?Math.max(1,Math.round(CA[ca.id].gia*heSo(ca))):0;

/* ---------- Cần câu ---------- */
// thanh: bề dài thanh giữ cá, phần của cả rãnh | nhanh: chia thời gian chờ cá cắn | may: may mắn | keo: thanh tiến độ đầy nhanh mấy lần
export const CAN=[
 {n:'Cần tre',gia:0,thanh:.30,nhanh:1,may:1,keo:1,mo:'Ngư nhân tặng. Nhẹ, bền, hơi cong.'},
 {n:'Cần gỗ sồi',gia:500,thanh:.34,nhanh:1.12,may:1.6,keo:1.08,mo:'Chắc tay hơn, cá hiếm chịu ghé.'},
 {n:'Cần san hô',gia:1800,thanh:.38,nhanh:1.25,may:2.6,keo:1.16,mo:'Cá tưởng là nhà nên tự tới.'},
 {n:'Cần bạc',gia:4500,thanh:.43,nhanh:1.4,may:4.2,keo:1.26,mo:'Kéo được cả những con to đầu.'},
 {n:'Cần ánh trăng',gia:10000,thanh:.48,nhanh:1.6,may:6.5,keo:1.38,mo:'Thả xuống là mặt biển sáng lên.'}];
// Cần của bé, cấp 0 tới 2. nhip: [ít, nhiều] giây thật giữa hai con
export const CANBE=[
 {n:'Cần nhỏ',gia:150,may:1,nhip:[70,110]},
 {n:'Cần nhỏ sơn màu',gia:600,may:1.6,nhip:[60,95]},
 {n:'Cần nhỏ gắn chuông',gia:1800,may:2.6,nhip:[50,80]}];

/* ---------- Quay một con ---------- */
const NEN={common:700,rare:235,epic:52,legendary:11,mythic:2},MU={common:0,rare:.55,epic:.9,legendary:1.15,mythic:1.3}; // tỉ lệ gốc trên 1000, may mắn tác động mạnh hơn ở bậc cao
const BD={lap:.05,vang:.012,kim:.003,cau:.0008},COP={be:.2,to:.14,khong:.018}; // xác suất gốc từng biến dị và từng cỡ
const canCua=(can,be)=>{const L=be?CANBE:CAN;return L[cl(Math.floor(+can||0),0,L.length-1)]};
/** Đêm là từ 19 giờ tới 5 giờ. gio: giờ trong game 0..24; lớn hơn 24 thì hiểu là phút trong ngày. Không ghi thì tính là ban ngày. */
export const laDem=gio=>{const h=gio==null?12:gio>24?gio/60:+gio;return h>=19||h<5};
export const dangCo=(id,gio)=>!CA[id].khi||CA[id].khi===(laDem(gio)?'dem':'ngay');
/** Xác suất, dùng chung cho quay, nhiệm vụ và bảng tỉ lệ: {bac:{...}, mau:{...}, co:{...}}. luc: độ đẹp của cú quăng 0..1. hut: sức hút của mồi (moi.js), chỉ đổi bậc cá. */
export function tiLe({can=0,luc=0,be=false,hut=1}={}){
 const m=canCua(can,be).may*(1+.3*cl(+luc||0)),W=BACCA.map(b=>NEN[b]*(m*hut)**MU[b]),t=W.reduce((a,b)=>a+b,0),nua=be?.5:1,bac={};
 BACCA.forEach((b,i)=>bac[b]=W[i]/t*(i?nua:1));bac.common=1-BACCA.slice(1).reduce((a,b)=>a+bac[b],0);
 const mau={};for(const k of MAUCA)mau[k]=be&&k==='cau'?0:BD[k]*m**.55*nua;
 const to=COP.to*m**.25*nua,khong=COP.khong*m**.45*nua;return{bac,mau,co:{be:COP.be,to,khong,vua:1-COP.be-to-khong}}}
const boc=(o,R)=>{let r=R(),c;for(const k in o){c=k;if((r-=o[k])<0)break}return c};
export function quay({can=0,luc=0,gio,be=false,hut=1,R=Math.random}={}){
 const T=tiLe({can,luc,be,hut}),b=boc(T.bac,R),L=CAID.filter(id=>CA[id].b===b&&dangCo(id,gio)),id=L[Math.floor(R()*L.length)]||L[0],co=boc(T.co,R),mau=MAUCA.filter(k=>R()<T.mau[k]);
 const[a,z]=CA[id].kg,u=R();return{id,co,mau,kg:tron((a+(z-a)*u)*NANG[co])}}

/* ---------- Kinh nghiệm người chơi ---------- */
export const XPCA={common:3,rare:5,epic:9,legendary:16,mythic:30};
/** Chỉ cho cá tự tay câu. hoanhao: kéo không để cá ra khỏi thanh lần nào. */
export const xpCa=(ca,hoanhao=false)=>Math.round(((XPCA[CA[ca.id]?.b]||0)+2*(ca.mau?.length||0)+(ca.co==='khong'?2:0))*(hoanhao?1.5:1));

/* ---------- Nhiệm vụ săn cá mỗi ngày ---------- */
export const seeded=n=>{let s=(Math.floor(n)*48271+977)%2147483647||7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<5;i++)r();return r};
/** Một con cá bất kỳ hợp với nhiệm vụ bao nhiêu phần (ban ngày hay ban đêm đều làm được, nên không ra loài có giờ riêng). */
function phan(nv,T){const tu=b=>BACCA.slice(BACCA.indexOf(b)).reduce((a,k)=>a+T.bac[k],0);
 return nv.kieu==='gi'?1:nv.kieu==='loai'?T.bac[CA[nv.gt].b]/CAID.filter(i=>CA[i].b===CA[nv.gt].b).length:nv.kieu==='bac'?tu(nv.gt):nv.kieu==='co'?(nv.gt==='be'?T.co.be:nv.gt==='to'?T.co.to+T.co.khong:T.co.khong):1-MAUCA.reduce((a,k)=>a*(1-T.mau[k]),1)}
const LOI={gi:nv=>`Câu ${nv.so} con cá bất kỳ`,loai:nv=>`Câu ${nv.so} con ${CA[nv.gt].n}`,bac:nv=>`Câu ${nv.so} con bậc ${TENBAC[nv.gt]} trở lên`,co:nv=>nv.gt==='be'?`Câu ${nv.so} con Bé xíu`:nv.gt==='to'?`Câu ${nv.so} con To trở lên`:`Câu ${nv.so} con Khổng lồ`,mau:nv=>`Câu ${nv.so} con có biến dị`};
/** Giá trung bình một con, dùng để tính thưởng. */
export function giaTb(can=0,be=false){const T=tiLe({can,luc:.5,be});let a=0;for(const b of BACCA){const L=CAID.filter(i=>CA[i].b===b&&!CA[i].khi);a+=T.bac[b]*L.reduce((s,i)=>s+CA[i].gia,0)/L.length}
 return a*CO.reduce((s,k)=>s+T.co[k]*HESO[k],0)*MAUCA.reduce((s,k)=>s*(1+T.mau[k]*(HESO[k]-1)),1)}
/** 3 nhiệm vụ của một ngày: dễ, vừa, khó. can: cấp cần đang có, để không ra việc quá sức. Cùng ngày, cùng cần thì ra giống nhau.
 *  Mỗi cái: {kieu:'gi'|'loai'|'bac'|'co'|'mau', gt, so, da:0, xu, xp, t:'câu chữ', xong:false}. Câu được con nào thì if(khop(nv,ca))nv.da++. */
export function nvNgay(day,R,can=0){R||=seeded(day);can=cl(Math.floor(+can||0),0,CAN.length-1);
 const T=tiLe({can,luc:.5}),tb=giaTb(can),out=[],UNG=[['gi',''],...CAID.filter(i=>!CA[i].khi).map(i=>['loai',i]),['bac','rare'],['bac','epic'],['bac','legendary'],['co','be'],['co','to'],['co','khong'],['mau','']];
 for(const[it,nhieu]of[[5,8],[9,14],[15,20]]){const L={};
  for(const[kieu,gt]of UNG){if(out.some(x=>x.kieu===kieu)||kieu==='gi'&&it>5)continue;const p=phan({kieu,gt},T);
   for(let so=1;so<=8;so++){const n=so/p;if(n>=it&&n<=nhieu)(L[kieu]??=[]).push({kieu,gt,so,n})}}
  const k=Object.keys(L),c=L[k[Math.floor(R()*k.length)]],v=c?c[Math.floor(R()*c.length)]:{kieu:'gi',gt:'',so:it,n:it};
  const nv={kieu:v.kieu,gt:v.gt,so:v.so,da:0,xu:Math.max(20,Math.round(v.n*tb*.5/5)*5),xp:[10,15,25][out.length],xong:false};nv.t=LOI[v.kieu](nv);out.push(nv)}
 return out}
/** Con cá này có tính cho nhiệm vụ không. */
export function khop(nv,ca){if(!nv||!CA[ca?.id])return false;const v=nv.gt;
 return nv.kieu==='gi'||nv.kieu==='loai'&&ca.id===v||nv.kieu==='bac'&&BACCA.indexOf(CA[ca.id].b)>=BACCA.indexOf(v)||nv.kieu==='co'&&(v==='to'?ca.co==='to'||ca.co==='khong':ca.co===v)||nv.kieu==='mau'&&(ca.mau?.length||0)>0}
