// CASINO: Three Card Poker. Theo hay bỏ. Khung chung ở casino.js, kiểu dáng riêng ở casino-tc.css.
import {boBai,dem_,sanh_,thung_,SO,QUAN,la} from './casino-chung.js?v=1226154955';
// Three Card Poker: sảnh lớn hơn thùng. diem3 càng lớn càng mạnh, phần nghìn tỉ là loại bài
export const B3=['Bài lẻ','Đôi','Thùng','Sảnh','Ba lá giống nhau','Thùng phá sảnh'],THUONG3={3:1,4:4,5:5};
export function diem3(L){const r=L.map(c=>c%13||13).map(v=>v+1).sort((a,b)=>b-a),t=thung_(L),s=sanh_(L),n=dem_(L),m=Math.max(...Object.values(n));let k=s&&t?5:m===3?4:s?3:t?2:m===2?1:0,v=r;if(k===3||k===5){if(r[0]===14&&r[1]===3)v=[3,2,1]}else if(k===1){const d=r[1];v=[d,d,r.find(x=>x!==d)]}return k*1e6+v[0]*1e4+v[1]*100+v[2]}
export const loai3=L=>Math.floor(diem3(L)/1e6);
/** Số xu nhận lại khi theo (đã góp thêm một phần bằng tiền cược). */
export function chotTC(o){const a=diem3(o.b),n=diem3(o.n),th=(THUONG3[loai3(o.b)]||0)*o.c;return n<120000?o.c*3+th:a>n?o.c*4+th:a===n?o.c*2+th:th}

export const hd={tom:'Bạn và nhà cái mỗi bên 3 lá. Bộ bài của ai lớn hơn thì thắng.',
  buoc:['Chọn chip rồi bấm <b>Chia bài</b>. Đó là phần <b>Cược đầu</b>. Bạn xem được 3 lá của mình, bài nhà cái còn úp.','Thấy bài ổn thì bấm <b>Theo</b>: góp thêm đúng bằng Cược đầu, rồi hai bên so bài.','Thấy bài yếu thì bấm <b>Bỏ bài</b>: chỉ mất Cược đầu, không phải góp thêm.','Nhà cái phải có một đôi, hoặc ít nhất một lá Q, K hay A. Không có thì bạn thắng Cược đầu và được trả lại phần Theo, dù bài bạn nhỏ hơn.','Theo với sảnh, ba lá giống nhau hoặc thùng phá sảnh thì được <b>Thưởng thêm</b>, kể cả khi thua.'],
  vd:'Cược đầu 50, bạn có đôi 8 nên theo thêm 50. Nhà cái có đôi 5. Bạn thắng, nhận lại 200 xu, tức là lời 100 xu.',
  tt:'Bộ bài, từ lớn tới nhỏ',
  tra:[['<strong>Bộ bài</strong>','Thưởng thêm'],['Thùng phá sảnh: 3 lá liên tiếp, cùng chất','5 lần Cược đầu',[18,19,20]],['Ba lá giống nhau','4 lần Cược đầu',[6,19,32]],['Sảnh: 3 lá liên tiếp','1 lần Cược đầu',[4,18,32]],['Thùng: 3 lá cùng chất','Không thưởng',[14,18,24]],['Đôi: 2 lá giống nhau','Không thưởng',[7,20,2]],['Bài lẻ: không thành bộ nào, so lá lớn nhất','Không thưởng',[11,18,1]],
   ['<strong>Cược đầu 50, theo 50, chưa tính thưởng</strong>','Nhận lại'],['Bạn thắng','200 xu'],['Nhà cái không có đôi, cũng không có Q, K, A','150 xu'],['Hai bên bằng nhau','100 xu'],['Bạn thua','0 xu'],['Bạn bỏ bài (chỉ mất 50)','0 xu']],
  meo:['Nên theo khi có đôi trở lên, có lá A hoặc K, hoặc có lá Q kèm một lá từ 7 trở lên (Q, 6, 5 và Q, 6, 4 cũng được). Yếu hơn thì nên bỏ.','A là lá lớn nhất. Riêng sảnh A, 2, 3 thì A tính là 1, nên đó là sảnh nhỏ nhất.','Bỏ bài thì không được thưởng thêm.']};

/* ---------- Chữ: tên bộ bài, gợi ý, kết quả ---------- */
const bac=c=>c%13||13,lon=v=>QUAN[v%13]; // bac: 1 (lá 2) tới 13 (A)
const dauDiem=L=>Math.floor(diem3(L)%1e6/1e4)-1; // lá lớn nhất, hoặc lá của đôi, của ba lá giống nhau
/** Xếp bài từ nhỏ tới lớn cho dễ nhìn (chỉ để vẽ, không đổi ván đã lưu). Sảnh A 2 3 thì A đứng đầu. */
const xep=L=>{const a=[...L].sort((x,y)=>bac(x)-bac(y));if(loai3(L)%2&&loai3(L)>1&&bac(a[2])===13&&bac(a[0])===1)a.unshift(a.pop());return a};
const tenB=L=>{const k=loai3(L),d=lon(dauDiem(L));return k===1?`đôi ${d}`:k===4?`ba lá ${d}`:B3[k].toLowerCase()},hoa_=s=>s[0].toUpperCase()+s.slice(1);
const nhan=L=>loai3(L)?hoa_(tenB(L)):`Bài lẻ, lớn nhất ${lon(dauDiem(L))}`;
export function goiY(o){const k=loai3(o.b),d=dauDiem(o.b),th=(THUONG3[k]||0)*o.c;
 if(th)return`Bạn có ${tenB(o.b)}, rất mạnh! Nên theo: chắc chắn được thưởng thêm ${SO(th)} xu.`;
 if(k)return`Bạn có ${tenB(o.b)}. Nên theo, vì nhà cái thường chỉ có bài lẻ.`;
 if(diem3(o.b)>=120604)return`Bài lẻ nhưng có lá ${lon(d)} khá lớn. Nên theo, vì về lâu dài đỡ mất hơn bỏ.`;
 return d===11?'Có lá Q nhưng hai lá kia nhỏ quá. Nên bỏ, theo dễ mất thêm một phần nữa.':`Lá lớn nhất chỉ là ${lon(d)}. Nên bỏ, theo dễ mất thêm một phần nữa.`}
/** Câu báo kết quả, khung chung tự nối thêm "Bạn lời/mất bao nhiêu". */
export function ketTC(o,theo){const a=diem3(o.b),n=diem3(o.n);if(!theo)return`Bạn bỏ bài. Nhà cái có ${loai3(o.n)?tenB(o.n):`bài lẻ, lớn nhất ${lon(dauDiem(o.n))}`}.`;
 const ka=loai3(o.b),kn=loai3(o.n),th=(THUONG3[ka]||0)*o.c,t=th?` Có ${tenB(o.b)} nên được thưởng thêm ${SO(th)} xu.`:'';
 if(n<120000)return'Nhà cái không có đôi hay lá Q trở lên, phần Theo được trả lại.'+t;if(a===n)return'Hai bên bằng nhau.'+t;
 const[A,N]=a>n?[o.b,o.n]:[o.n,o.b],[x,y]=a>n?['bạn','nhà cái']:['nhà cái','bạn'],p=dauDiem(A),q=dauDiem(N);
 return(ka!==kn||p!==q&&(ka===1||ka===4)?`${hoa_(tenB(A))} của ${x} thắng ${tenB(N)} của ${y}.`:ka===0?p!==q?`Lá ${lon(p)} của ${x} lớn hơn lá ${lon(q)} của ${y}.`:`Cùng có lá ${lon(p)}, nhưng các lá sau của ${x} lớn hơn.`:ka===1?`Cùng đôi ${lon(p)}, nhưng lá còn lại của ${x} lớn hơn.`:`Cùng là ${B3[ka].toLowerCase()}, nhưng bài của ${x} lớn hơn.`)+t}

/** C: {G, get D(){bảng đang mở}, S(), O() là S.casino, dem() như O() nhưng sang đêm mới thì xoá số thua, max() cược cao nhất, tong() tổng đang đặt trong D.cuoc, $(chọn trong bảng), hen(f,ms), chay(giây,f(t),xong),
    vao(cược thêm,trả về) trừ xu và ghi sẵn kết quả, ghi(tổng cược,trả về) khi đã trừ xu từ trước, tra() trả xu, xong(chữ) trả xu và báo kết quả, batDau(chữ), ve() vẽ lại nút} */
export function tao(C){const{G,S,O,dem,max,$,hen,ghi,xong,batDau,ve}=C;
 const chip=(x,l='')=>`<i class="tc-chip c${[500,200,100,50,10].find(v=>v<=x)||10}${l}">${SO(x)}</i>`;
 const oTien=(ten,k,ruot,kq='',lop='')=>`<div class="tc-o ${k} ${lop}"><span class="tc-vong">${ruot}</span><strong>${ten}</strong><em>${kq}</em></div>`;
 /** Ba ô tiền. kq: đã có kết quả, theo: đã góp phần Theo, roi: phần Theo vừa đặt xuống. */
 function oTC(o,{theo,kq,roi}={}){const c=o?o.c:C.D.chip,k=o?loai3(o.b):0,th=(THUONG3[k]||0)*c;
  const a=o&&diem3(o.b),n=o&&diem3(o.n),R=!kq?['','']:!theo?['mat','']:n<120000?['an','ve']:a>n?['an','an']:a===n?['ve','ve']:['mat','mat'],CH={an:`lời ${SO(c)}`,ve:'trả lại',mat:`mất ${SO(c)}`,'':''};
  return oTien('Cược đầu','dau',chip(c,o?'':' mo'),CH[R[0]]||(o?'đã đặt':'sẽ đặt'),R[0])+oTien('Theo','theo',theo?chip(c,roi?' roi':''):'<small>+</small>',CH[R[1]]||(theo?'đã đặt':o&&!kq?`thêm ${SO(c)}?`:kq?'không theo':'chờ xem bài'),R[1])
   +oTien('Thưởng thêm','thuong',`<small>${th?'×'+THUONG3[k]:'★'}</small>`,th?theo?`+${SO(th)}`:kq?'mất thưởng':`+${SO(th)} nếu theo`:'từ sảnh trở lên',th&&(theo||!kq)?'an':'')}
 /** Vẽ cả bàn. mo: số lá nhà cái đã lật; kq: hiện bên thắng. */
 function veTC(q={}){const D=C.D,o=O().tc||D.tcx,mo=q.mo||0,kq=q.kq,n=o&&diem3(o.n),a=o&&diem3(o.b),k=o?loai3(o.b):-1;
  const w=!kq?'':!q.theo?'n':n<120000||a>n?'b':a===n?'':'n',ben=(id,ten,L,m)=>`<div class="tc-ben ${id}${w?w===id?' thang':' thua':''}"><h3>${ten}<b>${L&&m>2?nhan(L):''}</b></h3><div class="cs-hang">${L?xep(L).map((c,i)=>la(i<m?c:-1,i,q.moi)).join(''):la(-1).repeat(3)}</div></div>`;
  $('.cs-ban').innerHTML=`<div class="tc-ni">${ben('n','Nhà cái',o?.n,mo)}<p class="tc-chu">Nhà cái cần một đôi, hoặc lá Q trở lên</p>${ben('b','Bạn',o?.b,3)}<div class="tc-tien">${oTC(o,q)}</div></div><aside class="tc-bang"><h3>Lớn tới nhỏ <span>Thưởng thêm</span></h3><ol>${MAU.map(([i,L])=>`<li${i===k?' class="co" aria-current="true"':''}><span>${B3[i]}<span class="cs-mau">${L.map(c=>la(c)).join('')}</span></span><b>${THUONG3[i]?'×'+THUONG3[i]:'–'}</b></li>`).join('')}</ol></aside>`}
 const MAU=[[5,[18,19,20]],[4,[6,19,32]],[3,[4,18,32]],[2,[14,18,24]],[1,[7,20,2]],[0,[11,18,1]]];
 function tcchia(){const x=Math.min(C.D.chip,Math.floor(max()/20)*10);if(x<10)return;const o=dem(),B=boBai();S().coins-=x;o.lo+=x;o.n++;o.tc={c:x,b:B.splice(-3),n:B.splice(-3)};C.D.tcx=null;G.save(true);G.SFX.pat();batDau(goiY(o.tc));veTC({moi:1});ve()}
 function tcXong(theo){const q=O(),o=q.tc;if(!o||theo&&S().coins<o.c)return;if(theo){S().coins-=o.c;q.lo+=o.c}const t=theo?chotTC(o):0;q.tc=null;C.D.tcx=o;ghi(theo?o.c*2:o.c,t);batDau(theo?'Bạn theo! Nhà cái lật bài…':'Bạn bỏ bài…');theo?G.SFX.coin():G.SFX.pat();veTC({theo,roi:1});ve();
  if(!theo||G.calm){hen(()=>veTC({theo,mo:3,kq:1}),500);return void hen(()=>xong(ketTC(o,theo)),theo?1300:1000)}
  // Lật từ lá nhỏ tới lá lớn, lá cuối chờ lâu hơn một chút
  const L=xep(o.n),lat=i=>{const e=$('.tc-ben.n .cs-hang');e.children[i].outerHTML=la(L[i],0,true);e.children[i].classList.add('lat');G.SFX.pat();if(i===1){e.children[2].classList.add('cho');batDau('Còn lá cuối cùng…')}};
  hen(()=>lat(0),550);hen(()=>lat(1),1100);hen(()=>lat(2),2150);hen(()=>veTC({theo,mo:3,kq:1}),2600);hen(()=>xong(ketTC(o,theo)),2850)}
 /** Đổi chip khi chưa chia: bàn trở lại lúc đầu, ô Cược đầu hiện chip mới. */
 function doiChip(){const D=C.D;if(O().tc||D.ban)return;if(D.tcx||D.dlg.dataset.r){D.tcx=null;batDau('Bấm Chia bài để chơi ván mới.')}veTC()}
 return{ban(){veTC();if(O().tc)$('.cs-kq').textContent=goiY(O().tc);C.D.dlg.addEventListener('click',e=>{if(C.D&&e.target.closest('[data-chip]'))doiChip()});hen(doiChip,0)},nut:{tcchia,tctheo:()=>tcXong(true),tcbo:()=>tcXong(false)}}}
