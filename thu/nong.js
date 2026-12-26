// Cấp nông dân và Sổ nông dân. Trồng trọt ở màn hình riêng ruong.js. Luật lớn nằm ở crops.js.
// Lưu ở S.nong {xp}, S.phan {a,b} số bao phân, S.seeds {giống: số hạt}. Hạt và phân chỉ mua ở quầy Hạt giống trong chợ.
import {CROPS,TREES,DAT} from './crops.js?v=1226154955';
export const tong=l=>40*(l-1)*l,MAXLV=15; // tổng kinh nghiệm cần để đạt cấp l
export const capCua=xp=>{let l=1;while(l<MAXLV&&xp>=tong(l+1))l++;return l};
/** Bản lưu cũ đã trồng được mọi giống thì vào thẳng cấp 8, giữ nguyên các giống cũ, tặng ít hạt cà rốt vì nay hạt nào cũng phải mua. */
export function fixNong(S){S.seeds??={};if(!S.nong){S.nong={xp:tong(8)};S.seeds.carrot=(S.seeds.carrot||0)+20;S.phan={a:3,b:0}}S.phan??={a:0,b:0};
 /* giống bạn bảo các bé trồng, rỗng là để bé tự chọn */const T=S.trong&&typeof S.trong==='object'?S.trong:{},loc=(a,B)=>(Array.isArray(a)?a:[]).filter((k,i,L)=>B[k]&&L.indexOf(k)===i);S.trong={garden:loc(T.garden,CROPS),orchard:loc(T.orchard,TREES)};
 for(const p of S.plots){p.h??=100;p.e??=2;p.v??=0;p.f??=-1;p.d??=0}}
export const giay=s=>s>=90?`${Math.round(s/60)} phút`:`${Math.max(1,Math.ceil(s))} giây`;
export function createNong(G){
 const S=()=>G.S,cap=()=>G.admin?MAXLV:capCua(S().nong.xp),mo=k=>!CROPS[k]||cap()>=CROPS[k].lv;
 const btn=(d,t,off,cls='buy')=>`<button class="${cls}" ${d} ${off?'disabled':''}>${t}</button>`;
 function them(n){const s=S(),a=capCua(s.nong.xp);s.nong.xp+=n;const b=capCua(s.nong.xp);if(b>a&&!G.admin){const L=Object.keys(CROPS).filter(k=>CROPS[k].lv>a&&CROPS[k].lv<=b);for(const k of L)s.seeds[k]=(s.seeds[k]||0)+3;s.phan.a+=2;G.SFX.up();
  G.tip(`Lên cấp nông dân ${b}! ${L.length?`Mở giống ${L.map(k=>CROPS[k].n.toLowerCase()).join(', ')}, tặng 3 hạt và 2 bao phân`:'Tặng 2 bao phân'}`);G.save()}}
 const dau=()=>{const s=S(),l=cap(),a=tong(l),b=tong(l+1),m=l>=MAXLV;return`<div class="ng-lv"><b>Cấp ${l}</b><span class="prog"><b style="width:${m?100:Math.max(0,Math.min(100,(s.nong.xp-a)/(b-a)*100))}%"></b></span><small>${m?'Cao nhất':`${s.nong.xp-a}/${b-a}`}</small></div>`};
 const lenh=m=>S().trong?.[m]||[],B_=m=>m==='garden'?CROPS:TREES,hat=m=>Object.keys(B_(m)).filter(k=>S().seeds[k]>0);
 /** Bảng ra lệnh các bé trồng cây gì, mỗi khu một phần, khu đang xem đứng trước. */
 function betrong(){const s=S(),K=[['garden','Ruộng'],['orchard','Vườn cây']].filter(([m])=>m==='garden'||s.maps.includes(m));if(G.ruong?.on&&G.ruong.kh==='cay')K.reverse();
  return{t:'Các bé trồng cây gì?',h:`<p>Chọn một hoặc nhiều giống, các bé chỉ trồng đúng những giống đó và không hỏi lại. Hết hạt thì bé chờ, không trồng giống khác.</p>${s.help===false?'<p class="bt-n">Bé giúp đang tắt, nên chỉ bé được giao việc Ruộng, Vườn cây mới trồng.</p>':''}${K.map(([m,n])=>{const L=lenh(m),v=m==='garden'?'hạt':'cây giống';return`<h3>${n}</h3><div class="bt-l"><button data-bt="${m}:" aria-pressed="${!L.length}">${G.svg('heart')}<strong>Bé tự chọn</strong><small>${m==='garden'?'hay gieo cà rốt':'theo ý bé'}</small></button>${Object.entries(B_(m)).filter(([k])=>mo(k)||s.seeds[k]>0).map(([k,d])=>`<button data-bt="${m}:${k}" aria-pressed="${L.includes(k)}">${G.svg(k)}<strong>${d.n}</strong><small class="${s.seeds[k]>0?'':'het'}">${s.seeds[k]>0?`còn ${s.seeds[k]} ${v}`:`hết ${v}`}</small></button>`).join('')}</div>`}).join('')}<p>Hạt mua ở quầy Hạt giống trong chợ. Bé làm việc Đi chợ cũng sẽ mua đúng giống bạn chọn, nếu hôm đó chợ có bán và còn trong mức chi.</p>`}}
 const V={betrong,
  sonong(){const s=S(),l=cap(),nx=Object.keys(CROPS).find(k=>CROPS[k].lv>l);
   return{t:'Sổ nông dân',h:dau()+`<p>Trồng, tưới, nhổ cỏ, bắt sâu, cuốc đất và thu hoạch đều được kinh nghiệm.${nx?` Lên cấp ${CROPS[nx].lv} mở ${CROPS[nx].n.toLowerCase()}.`:''}</p>
    <div class="acts">${btn('data-giup',s.help?'Bé giúp: bật':'Bé giúp: tắt',false,'buy alt')}${btn('data-v="betrong"','Bé trồng cây gì',false,'buy alt')}</div><h3>Nâng đất</h3>${[1,2].map(q=>{const D=DAT[q],n=s.plots.filter(p=>p.d>=q).length,con=s.plots.some(p=>(p.d||0)===q-1);return G.row('hoe',`${D.n}, có ${n}/${s.plots.length} ô`,`Hái thêm ${Math.round((D.ra-1)*100)}%${D.nhanh>1?', cây lớn nhanh hơn 15%':''}${l<D.lv?`. Mở ở cấp ${D.lv}`:q===2&&!con&&n<s.plots.length?'. Cần có đất đỏ trước':''}`,n>=s.plots.length?btn('','Đủ',true):btn(`data-dat="${q}"`,`Nâng 1 ô ${G.svg('coin')}${D.gia}`,l<D.lv||!con||s.coins<D.gia))}).join('')}
    <h3>Các giống cây</h3>${Object.entries(CROPS).map(([k,d])=>G.row(k,`${d.n}${s.seeds[k]?` (có ${s.seeds[k]} hạt)`:''}`,`${l<d.lv?`<b class="want">Mở ở cấp ${d.lv}.</b> `:''}${giay(d.time)}, hái ${d.yield} cái${d.vu?` mỗi vụ, ${d.vu} vụ`:''}. Hạt ${d.seed} xu, bán ${d.sell} xu một cái`,'<span></span>')).join('')}`}}};
 return{view:v=>V[v]?.(),cap,mo,them,
  /** Còn hạt nào trồng được ở khu m không; trả về danh sách giống. */
  hat,lenh,ten:k=>(CROPS[k]||TREES[k])?.n.toLowerCase()||k,/** Giống các bé được phép trồng lúc này: theo lệnh của bạn nếu có. */hatBe:m=>{const L=lenh(m);return L.length?hat(m).filter(k=>L.includes(k)):hat(m)},
  click(D){const s=S();
   if('giup'in D){s.help=!s.help;G.tip(s.help?'Các bé sẽ tự tưới, nhổ cỏ, bắt sâu, hái và trồng cây':'Các bé thôi làm vườn, để bạn tự chăm');G.save();G.ui();return true}
   if('bt'in D){const[m,k]=D.bt.split(':'),L=s.trong[m];if(!L)return true;if(!k)L.length=0;else if(L.includes(k))L.splice(L.indexOf(k),1);else L.push(k);G.SFX.pat();G.save();G.redraw();return true}
   if(D.dat){const q=+D.dat,x=DAT[q],p=s.plots.find(p=>(p.d||0)===q-1);if(!p||s.coins<x.gia||cap()<x.lv)return true;s.coins-=x.gia;p.d=q;G.SFX.up();G.tip(`Đã nâng một ô lên ${x.n.toLowerCase()}`);G.save();G.ui();return true}
   return false}}}
