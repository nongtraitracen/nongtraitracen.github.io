// CASINO: Poker máy. Nhận 5 lá, đổi một lần. Khung chung ở casino.js, kiểu dáng riêng ở casino-vp.css.
import {R_,boBai,dem_,sanh_,thung_,TAU,ell,SO,QUAN,TENC,la} from './casino-chung.js?v=1226154955';
// Poker máy: đôi J trở lên là được trả. Số trả tính trên tiền cược
export const PM=[['royal','Thùng phá sảnh lớn',500,[9,10,11,12,0]],['sf','Thùng phá sảnh',50,[17,18,19,20,21]],['tu','Tứ quý',25,[7,20,33,46,2]],['cu','Cù lũ',9,[8,21,34,3,16]],['thung','Thùng',6,[14,17,20,22,25]],['sanh','Sảnh',4,[4,18,32,46,8]],['ba','Ba lá giống nhau',3,[6,19,32,1,24]],['doi2','Hai đôi',2,[11,24,5,31,2]],['doi','Đôi J, Q, K hoặc A',1,[10,23,3,32,20]]],TPM=Object.fromEntries(PM.map(p=>[p[0],p[2]]));
export function hang5(L){const n=dem_(L),v=Object.values(n).sort((a,b)=>b-a),s=sanh_(L),t=thung_(L);if(s&&t)return s===14?'royal':'sf';if(v[0]===4)return'tu';if(v[0]===3&&v[1]===2)return'cu';if(t)return'thung';if(s)return'sanh';if(v[0]===3)return'ba';if(v[0]===2&&v[1]===2)return'doi2';return Object.keys(n).some(k=>n[k]===2&&(+k===0||+k>9))?'doi':''}
/** Máy gợi ý giữ lá nào (chỉ số trong bài). */
export function goiY(b){const all=[0,1,2,3,4],h=hang5(b),n=dem_(b),cao=c=>c%13===0||c%13>9,cung=f=>all.filter(i=>f(b[i]));if(h==='royal'||h==='sf')return all;
 for(let q=0;q<4;q++){const L=cung(c=>(c/13|0)===q&&(c%13===0||c%13>8));if(L.length===4)return L}
 if(['cu','thung','sanh'].includes(h))return all;if(['tu','ba','doi2'].includes(h))return cung(c=>n[c%13]>1);if(h==='doi')return cung(c=>n[c%13]===2);
 for(let q=0;q<4;q++){const L=cung(c=>(c/13|0)===q);if(L.length===4)return L}const d=cung(c=>n[c%13]===2);if(d.length)return d;
 for(let i=0;i<5;i++){const L=all.filter(j=>j!==i),r=L.map(j=>b[j]%13).sort((x,y)=>x-y);if(r[3]-r[0]===3&&r[0]>0&&new Set(r).size===4)return L}
 const C=cung(cao);for(let q=0;q<4;q++){const L=C.filter(i=>(b[i]/13|0)===q);if(L.length>1)return L}const gt=c=>c%13||13;return C.sort((x,y)=>gt(b[x])-gt(b[y])).slice(0,2)}

const mau=L=>`<span class="cs-mau">${L.map(c=>la(c)).join('')}</span>`;
export const hd={tom:'Bạn chơi một mình với máy: nhận 5 lá, được đổi lá xấu một lần, có bộ đẹp thì được trả xu.',
  buoc:['Chọn chip rồi bấm <b>Chia bài</b>. Bạn nhận 5 lá, tiền cược bị trừ ngay lúc này.','Lá nhấc lên, có chữ <b>Giữ</b>, sẽ ở lại. Lá mờ, có chữ <b>Đổi</b>, sẽ được thay. Máy đã chọn giúp bạn, muốn khác thì chạm vào lá đó.','Bấm nút vàng ở dưới, ví dụ <b>Đổi 3 lá</b>. Mỗi ván chỉ đổi được một lần.','5 lá cuối cùng tạo thành bộ nào trong bảng dưới đây thì được trả theo bộ đó. Không có bộ nào thì mất tiền cược.'],
  vd:`Cược 50 xu, nhận được hai lá K và ba lá lẻ:${mau([12,25,3,32,20])}Giữ hai lá K, đổi ba lá còn lại. May mắn có thêm một lá K:${mau([12,25,38,1,34])}Ba lá giống nhau được trả ×3, bạn nhận 150 xu, tức là lời 100 xu.`,
  tt:'Các bộ bài, từ lớn tới nhỏ',
  tra:[['<b>Thùng phá sảnh lớn</b>: 10, J, Q, K, A cùng chất','×500'],['<b>Thùng phá sảnh</b>: 5 lá liên tiếp, cùng chất','×50'],['<b>Tứ quý</b>: 4 lá cùng số hoặc cùng chữ','×25'],['<b>Cù lũ</b>: 3 lá giống nhau và một đôi','×9'],['<b>Thùng</b>: 5 lá cùng chất','×6'],['<b>Sảnh</b>: 5 lá liên tiếp, khác chất cũng được','×4'],['<b>Ba lá giống nhau</b>','×3'],['<b>Hai đôi</b>','×2'],['<b>Đôi J, Q, K hoặc A</b>','×1, lấy lại tiền cược']].map((r,i)=>[...r,PM[i][3]]),
  meo:['Chất là hình trên lá bài: ♠ bích, ♥ cơ, ♣ chuồn, ♦ rô.','Lá A đứng đầu hoặc đứng cuối sảnh đều được: A, 2, 3, 4, 5 hoặc 10, J, Q, K, A.','Đôi 10 trở xuống chưa được trả, nhưng vẫn nên giữ để chờ thành hai đôi hoặc ba lá.','Có 4 lá cùng chất mà chưa có đôi J trở lên thì giữ cả bốn, đổi lá còn lại.']};
/** Đọc bài cho người chơi: h bộ được trả, ten tên bộ, loi câu giải thích, L các lá tạo nên bộ. */
export function doc(b,c,giu){const h=hang5(b),n=dem_(b),all=[0,1,2,3,4],so=k=>Object.keys(n).filter(r=>n[r]===k).sort((x,y)=>(+y||13)-(+x||13)).map(r=>QUAN[r]),bo=k=>all.filter(i=>n[b[i]%13]>=k),co=PM.find(p=>p[0]===h);
 if(h){const ten={tu:()=>`Tứ quý ${so(4)}`,cu:()=>`Cù lũ ${so(3)} và ${so(2)}`,ba:()=>`Ba lá ${so(3)}`,doi2:()=>`Hai đôi ${so(2).join(' và ')}`,doi:()=>`Đôi ${so(2)}`}[h]?.()||co[1];return{h,ten,loi:h==='doi'?`lấy lại ${SO(c)} xu cược`:`được trả ×${co[2]}, nhận ${SO(co[2]*c)} xu`,L:['tu','ba','doi2','doi'].includes(h)?bo(2):all}}
 if(giu?.size===4){const G4=[...giu].map(i=>b[i]),t=thung_(G4);if(t)return{h,ten:`4 lá ${TENC[G4[0]/13|0]}`,loi:`thêm 1 lá ${TENC[G4[0]/13|0]} nữa là Thùng`,L:[]};
  if([...Array(13).keys()].some(r=>sanh_([...G4,r])))return{h,ten:'4 lá gần thành sảnh',loi:'đổi 1 lá, chờ đủ 5 lá liên tiếp',L:[]}}
 const d=so(2);return d.length?{h,ten:`Đôi ${d}`,loi:'chưa được trả, phải từ đôi J trở lên',L:bo(2)}:{h,ten:'Chưa có bộ nào',loi:giu?'đổi lá để tìm bộ đẹp hơn':'ván này không được trả',L:[]}}

/** C: {G, get D(){bảng đang mở}, S(), O() là S.casino, dem() như O() nhưng sang đêm mới thì xoá số thua, max() cược cao nhất, tong() tổng đang đặt trong D.cuoc, $(chọn trong bảng), hen(f,ms), chay(giây,f(t),xong),
    vao(cược thêm,trả về) trừ xu và ghi sẵn kết quả, ghi(tổng cược,trả về) khi đã trừ xu từ trước, tra() trả xu, xong(chữ) trả xu và báo kết quả, batDau(chữ), ve() vẽ lại nút} */
export function tao(C){const{G,S,O,dem,max,tong,$,hen,chay,vao,ghi,tra,xong,batDau,ve}=C;
 /* Poker máy */
 const cuoc=()=>O().vp?.c||!C.D.vpx?.cu&&C.D.vpx?.c||C.D.chip;
 /** Cột xu trong bảng thưởng theo tiền cược đang chọn. */
 function veTien(){const x=cuoc();C.D.dlg.querySelectorAll('.cs-tra em').forEach((e,i)=>e.textContent=SO(PM[i][2]*x)+' xu')}
 function veBo(d,r=''){const e=$('.vp-bo');e.dataset.r=r;e.innerHTML=`<b>${d.ten}</b><span>${d.loi}</span>`}
 const sang=h=>C.D.dlg.querySelectorAll('.cs-tra li').forEach(l=>l.classList.toggle('on',l.dataset.p===h));
 const nhan=(c,g)=>`${QUAN[c%13]} ${TENC[c/13|0]}, ${g?'đang giữ':'sẽ đổi'}`;
 /** moi: 1 vừa chia, 2 vừa đổi (lật lần lượt, chưa lộ kết quả). */
 function veVP(moi=0){const v=O().vp,o=v||C.D.vpx,e=$('.cs-nam');veTien();
  if(!o){sang();veBo({ten:'Chưa chia bài',loi:'chọn chip rồi bấm Chia bài'});return void(e.innerHTML=`<div class="cs-nl">${la(-1)}</div>`.repeat(5))}
  const d=doc(o.b,o.c,v&&C.D.giu),lat=moi===2;let k=0;
  e.innerHTML=o.b.map((c,i)=>{const g=C.D.giu.has(i),bo=!lat&&d.L.includes(i)?' bo':'';if(v)return`<button type="button" data-la="${i}" class="cs-nl${bo}" aria-pressed="${g}" aria-label="${nhan(c,g)}"><span>${g?'Giữ':'Đổi'}</span>${la(c,i,moi===1)}</button>`;
   return lat&&!g?`<div class="cs-nl lat" style="--k:${k++}">${la(c)}${la(-1)}</div>`:`<div class="cs-nl${bo}">${la(c)}</div>`}).join('');
  if(lat){sang();veBo({ten:k?'Đang lật bài…':'Giữ cả năm lá',loi:k?`${k} lá mới`:'xem kết quả'})}else{sang(d.h);veBo(d,d.h?'co':'')}}
 function vpchia(){const x=Math.min(C.D.chip,max());if(x<10)return;const o=dem(),bo=boBai();S().coins-=x;o.lo+=x;o.n++;o.vp={c:x,b:bo.splice(-5),bo};C.D.vpx=null;C.D.giu=new Set(goiY(o.vp.b));G.save(true);G.SFX.pat();batDau(C.D.giu.size===5?'Bài đẹp sẵn rồi, nên giữ cả năm lá.':C.D.giu.size?'Máy đã chọn giúp lá nên giữ. Chạm vào lá để đổi ý.':'Bài này nên đổi cả năm lá. Chạm vào lá muốn giữ.');veVP(1);ve()}
 function vpdoi(){const q=O(),o=q.vp;if(!o)return;const n=5-C.D.giu.size;o.b=o.b.map((c,i)=>C.D.giu.has(i)?c:o.bo.pop());q.vp=null;C.D.vpx=o;const h=hang5(o.b);ghi(o.c,(TPM[h]||0)*o.c);batDau(n?'Đang lật bài…':'Giữ nguyên bài.');veVP(2);ve();
  if(!G.calm)for(let i=0;i<n;i++)hen(()=>G.SFX.pat(),i*240+150);
  hen(()=>{veVP();if(!h)$('.vp-bo').dataset.r='thua';xong(h?doc(o.b,o.c).ten+'!':'Không có đôi J trở lên.');veTien()},G.calm?500:n*240+450)}
 return{ban(b){b.innerHTML='<ul class="cs-tra" aria-label="Bảng trả thưởng"></ul><div class="vp-man"><div class="vp-bo"></div><div class="cs-nam"></div></div>';b.querySelector('.cs-tra').innerHTML=PM.map(([id,n,x])=>`<li data-p="${id}"><span>${n}</span><b>×${x}</b><em></em></li>`).join('');C.D.giu=new Set(O().vp?goiY(O().vp.b):[]);veVP();hen(veTien,0);
   C.D.dlg.addEventListener('click',e=>{if(C.D&&e.target.closest('[data-chip]')&&!O().vp){if(C.D.vpx)C.D.vpx.cu=1;sang();veTien()}})},
  nut:{vpchia,vpdoi,la(i){const o=O().vp;if(!o)return;const g=!C.D.giu.has(i),e=$(`[data-la="${i}"]`);g?C.D.giu.add(i):C.D.giu.delete(i);G.SFX.pat();e.setAttribute('aria-pressed',g);e.setAttribute('aria-label',nhan(o.b[i],g));e.firstChild.textContent=g?'Giữ':'Đổi';const d=doc(o.b,o.c,C.D.giu);veBo(d,d.h?'co':'');ve()}}}}
