// CASINO: Craps. Gieo hai xúc xắc. Khung chung ở casino.js, kiểu dáng riêng ở casino-cr.css.
import {R_,boBai,dem_,sanh_,thung_,TAU,ell,SO,QUAN,TENC,la} from './casino-chung.js?v=1226154955';
// Craps: gieo hai xúc xắc. cr {p Pass, d Don't, diem} là phần còn treo từ lượt trước
export function gieo(cr,cuoc,s){let t=0,f=cuoc.field||0,p=cr?.p||cuoc.pass||0,d=cr?.d||cuoc.dont||0;if(f)t+=s===2?f*3:s===12?f*4:[3,4,9,10,11].includes(s)?f*2:0;let kq='';
 if(!cr){if(s===7||s===11){t+=p*2;kq='pass'}else if(s<4){t+=d*2;kq='dont'}else if(s===12){t+=d;kq='12'}else if(p||d)return{t,cr:{p,d,diem:s},kq:'diem'};return{t,cr:null,kq}}
 if(s===cr.diem)return{t:t+p*2,cr:null,kq:'pass'};if(s===7)return{t:t+d*2,cr:null,kq:'dont'};return{t,cr,kq:'tiep'}}

export const hd={tom:'Gieo hai viên xúc xắc rồi cộng lại. Bạn đoán lượt gieo này thắng hay thua.',
  buoc:['Chọn chip, chạm vào <b>Pass</b> (tin là thắng) hoặc <b>Don\'t Pass</b> (tin là thua), rồi bấm <b>Gieo</b>.','Lần gieo đầu có thể xong ngay:<br>Ra <b>7, 11</b>: Pass thắng, Don\'t Pass thua.<br>Ra <b>2, 3</b>: Pass thua, Don\'t Pass thắng.<br>Ra <b>12</b>: Pass thua, Don\'t Pass được trả lại tiền.','Ra <b>4, 5, 6, 8, 9, 10</b> thì chưa ai thắng. Số đó thành <b>điểm</b>, cục ON nằm lên số đó. Tiền cược giữ nguyên trên bàn.','Bấm <b>Gieo tiếp</b> tới khi gặp một trong hai số: ra lại đúng điểm thì Pass thắng, ra 7 thì Don\'t Pass thắng. Số khác không tính.','<b>Field</b> là cược riêng, chỉ tính một lần gieo và đặt được trước mọi lần gieo. Ra 2, 3, 4, 9, 10, 11, 12 thì trúng, ra 5, 6, 7, 8 thì trượt.'],
  vd:'Bạn đặt Pass 50 xu. Lần đầu ra 8, vậy điểm là 8. Gieo tiếp ra 5, không sao. Gieo nữa ra 8: Pass thắng, bạn nhận 100 xu, tức là lời 50. Nếu số 7 ra trước số 8 thì bạn mất 50 xu.',
  tt:'Trúng được bao nhiêu (đã gồm tiền cược)',
  tra:[['Pass thắng','×2'],['Don\'t Pass thắng','×2'],['Don\'t Pass, lần đầu ra 12','×1'],['Field ra 3, 4, 9, 10, 11','×2'],['Field ra 2','×3'],['Field ra 12','×4']],
  meo:['Mới chơi thì cứ đặt Pass.','Số 7 dễ ra nhất: khoảng 6 lần gieo có 1 lần.','Điểm 6 và 8 dễ gặp lại hơn điểm 4 và 10.']};

/** C: {G, get D(){bảng đang mở}, S(), O() là S.casino, dem() như O() nhưng sang đêm mới thì xoá số thua, max() cược cao nhất, tong() tổng đang đặt trong D.cuoc, $(chọn trong bảng), hen(f,ms), chay(giây,f(t),xong),
    vao(cược thêm,trả về) trừ xu và ghi sẵn kết quả, ghi(tổng cược,trả về) khi đã trừ xu từ trước, tra() trả xu, xong(chữ) trả xu và báo kết quả, batDau(chữ), ve() vẽ lại nút} */
export function tao(C){const{G,S,O,dem,max,tong,$,hen,chay,vao,ghi,tra,xong,batDau,ve}=C;
 /* Craps */
 const DP="Don't Pass",TRUNG=[2,3,4,9,10,11,12],so=n=>n.toLocaleString('vi-VN');
 // Khối xúc xắc: sáu mặt, tổng hai mặt đối nhau là 7. MAT: chỗ dán mặt n, QUAY: xoay khối để mặt n quay ra trước
 const MAT=['','rotateY(0deg)','rotateX(90deg)','rotateY(90deg)','rotateY(-90deg)','rotateX(-90deg)','rotateY(180deg)'],QUAY=['','rotateY(0deg)','rotateX(-90deg)','rotateY(-90deg)','rotateY(90deg)','rotateX(90deg)','rotateY(180deg)'];
 const XX=()=>`<i class="cs-bong"></i><div class="cs-x" role="img">${[1,2,3,4,5,6].map(n=>`<span data-n="${n}" style="transform:${MAT[n]} translateZ(calc(var(--s)/2))">${'<i></i>'.repeat(n)}</span>`).join('')}</div>`;
 /** Đặt viên i (0, 1) lên bàn: x lệch ngang và h độ cao tính theo cạnh xúc xắc, xoay là góc còn phải lăn. */
 const dat=(i,n,x=0,h=0,xoay=0,z=i?7:-8)=>{const e=$('.cs-hx').children,b=e[i*2],k=e[i*2+1],X=`calc(var(--s)*${(i?.85:-.85)+x})`;b.style.transform=`translateX(${X}) scale(${1+h*.22})`;b.style.opacity=1/(1+h*.9);k.style.transform=`translate3d(${X},calc(var(--s)*${-h}),0) rotate3d(.7,${i?.9:-.8},.5,${xoay}deg) rotateX(-17deg) rotateY(${i?-15:15}deg) rotateZ(${z}deg) ${QUAY[n]}`;if(!xoay)k.setAttribute('aria-label',`Xúc xắc ${n}`)};
 const nay=t=>t<.36?1-(t/.36)**2:t<.66?.5*(1-((t-.51)/.15)**2):t<.86?.2*(1-((t-.76)/.1)**2):t<1?.05*(1-((t-.93)/.07)**2):0;
 const xoay=(t,i)=>(1-(1-(1-t)**2.2))*(i?-1080:1260);
 const tongXX=(a,b)=>{$('.cs-tg').innerHTML=a?`<span>${a} + ${b} =</span><b>${a+b}</b>`:''};
 /** Dải điểm, luật thắng thua ngay trong từng ô, và câu chỉ dẫn. Đang gieo thì giữ nguyên để không lộ kết quả. */
 const dsach=L=>L.join(', '),T=n=>`<b class="cr-t">${n}</b>`,X=n=>`<b class="cr-x">${n}</b>`;
 function chi(){if(!C.D||C.D.ban||!$('.cs-chi'))return;const c=O().cr,q=C.D.cuoc,p=c?c.p:q.pass,d=c?c.d:q.dont,f=q.field;
  for(const e of $('.cs-dai').children)e.toggleAttribute('data-on',+e.dataset.so===(c?.diem||0));
  const L={pass:c?[c.diem,7]:['7, 11','2, 3, 12'],dont:c?[7,c.diem]:['2, 3','7, 11'],field:[dsach(TRUNG),'5, 6, 7, 8']};for(const k in L)$(`[data-o=${k}] .cs-lu`).innerHTML=`<span class="cr-t">Thắng: ${L[k][0]}</span><span class="cr-x">Thua: ${L[k][1]}</span>`;
  let t='';if(c)t=p&&d?`Ra ${T(c.diem)} thì Pass thắng, ra ${T(7)} thì ${DP} thắng. Số khác thì gieo tiếp.`:p?`Cần ra ${T(c.diem)} để thắng. Ra ${X(7)} là thua. Số khác thì gieo tiếp.`:`Cần ra ${T(7)} để thắng. Ra ${X(c.diem)} là thua. Số khác thì gieo tiếp.`;
  else if(p&&d)t=`Ra ${T('7, 11')}: Pass thắng. Ra ${T('2, 3')}: ${DP} thắng. Ra ${X(12)}: Pass thua.`;
  else if(p)t=`Cần ra ${T('7, 11')} để thắng ngay. Ra ${X('2, 3, 12')} là thua. Số khác thành điểm.`;
  else if(d)t=`Cần ra ${T('2, 3')} để thắng ngay. Ra ${X('7, 11')} là thua, 12 là hoà. Số khác thành điểm.`;
  if(f)t=t?`${t} <span>Field thua nếu ra ${X('5, 6, 7, 8')}.</span>`:`Cần ra ${T(dsach(TRUNG))} để trúng Field. Ra ${X('5, 6, 7, 8')} là thua.`;
  $('.cs-chi').innerHTML=t||(C.D.cu?'Đặt cược cho lượt mới, hoặc bấm Đặt lại.':'Chọn chip rồi chạm vào ô muốn đặt. Mới chơi thì chọn Pass.')}
 function gieo_(){const q=O(),cu=q.cr,x=tong();if(!x&&!cu||x>max()&&x)return;const a=1+R_(6),b=1+R_(6),s=a+b,D=C.D,f=D.cuoc.field||0,p=cu?.p||D.cuoc.pass||0,d=cu?.d||D.cuoc.dont||0,r=gieo(cu,D.cuoc,s),treo=(cu?.p||0)+(cu?.d||0);if(!cu)D.cu={...D.cuoc};q.cr=r.cr;vao(x,r.t);D.x=x+(r.cr?0:treo);batDau('Đang gieo…');ve();
  // ve() đọc q.cr đã đổi: trả chip treo và chữ trên nút về như lúc chưa gieo để không lộ kết quả
  $('[data-c=gieo_]').textContent='Đang gieo…';if(cu)for(const[k,v]of[['pass',p],['dont',d]])if(v&&!$(`[data-o=${k}] .cs-dc`))$(`[data-o=${k}]`).insertAdjacentHTML('beforeend',`<span class="cs-dc">${v>999?v/1000+'k':v}</span>`);
  D.dlg.querySelectorAll('.trung,.truot').forEach(e=>e.classList.remove('trung','truot'));tongXX();const h=$('.cs-hx'),z=[R_(25)-12,R_(25)-12],lx=[-R_(30)/100,R_(30)/100],xa=h.offsetWidth/2/(h.querySelector('.cs-x').offsetWidth||60)+1;h.classList.add('lac');let cham=0;
  chay(1.5,t=>{for(const i of[0,1]){const u=Math.min(1,Math.max(0,(t/1.5-i*.06)/.94)),e=1-(1-u)**2.2;dat(i,i?b:a,lx[i]+(1-e)*xa,nay(u)*1.5,xoay(u,i),z[i])}const n=[.36,.66,.86].filter(k=>t/1.5>k).length;if(n>cham){cham=n;G.SFX.pat()}},()=>{h.classList.remove('lac');tongXX(a,b);D.cuoc={};
   const trF=TRUNG.includes(s),K=[];if(!r.cr){if(p)K.push(['pass',r.kq==='pass'?1:-1]);if(d)K.push(['dont',r.kq==='dont'?1:r.kq==='12'?0:-1])}if(f)K.push(['field',trF?1:-1]);
   if(r.cr){tra();const l=r.t-f;$('.cs-kq').textContent=`${r.kq==='diem'?`Ra ${s}. Số ${s} thành điểm.`:`Ra ${s}, chưa thắng chưa thua.`}${f?trF?` Field trúng, lời ${so(l)} xu.`:` Field trượt, mất ${so(f)} xu.`:''}`;(l>0?G.SFX.coin:G.SFX.pat)();ve()}
   else{const l=r.t-D.x,TEN={pass:'Pass',dont:DP,field:'Field'};xong('');$('.cs-kq').textContent=`${cu?s===7?`Ra 7 trước khi gặp lại ${cu.diem}.`:`Ra đúng điểm ${s}!`:`Ra ${s}.`} ${K.map(([k,v])=>`${TEN[k]} ${v>0?k==='field'?'trúng':'thắng':v?k==='field'?'trượt':'thua':'hoà, được trả lại tiền'}.`).join(' ')} ${l>0?`Bạn lời ${so(l)} xu!`:l<0?`Bạn mất ${so(-l)} xu.`:K.length>1||K[0]?.[1]?'Tính chung không lời không lỗ.':''}`.trim()}
   for(const[k,v]of K)if(v)$(`[data-o=${k}]`).classList.add(v>0?'trung':'truot')})}
 return{ban(b){const c=O().cr;b.innerHTML=`<div class="cs-dai"><div data-so="0"><small>Điểm</small><u>OFF</u></div>${[4,5,6,8,9,10].map(n=>`<div data-so="${n}">${n}<u>ON</u></div>`).join('')}</div><div class="cs-xx"><div class="cs-hx">${XX()}${XX()}</div><div class="cs-tg"></div></div><p class="cs-chi" aria-live="polite"></p><div class="cs-cua">${[['pass','Pass','được gấp 2'],['dont',DP,'được gấp 2'],['field','Field','gấp 2, ra 2 gấp 3, ra 12 gấp 4']].map(([k,n,g])=>`<button data-o="${k}"><strong>${n}</strong><em>${g}</em><span class="cs-lu"></span></button>`).join('')}</div>`;
   dat(0,3);dat(1,4);$(".cs-kq").textContent=c?`Lượt trước còn dở, điểm là ${c.diem}. Bấm Gieo tiếp.`:"";
   // Khung chung vẽ lại .cs-dat mỗi lần đặt, bỏ cược hay xong ván: nhân đó cập nhật câu chỉ dẫn
   new MutationObserver(()=>{chi();if(!C.D||C.D.ban||!tong())return;C.D.dlg.querySelectorAll('.trung,.truot').forEach(e=>e.classList.remove('trung','truot'));if(!O().cr){$('.cs-kq').textContent='';tongXX()}}).observe($('.cs-dat'),{childList:true})},nut:{gieo_}}}
