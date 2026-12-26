// CASINO trong thành phố (người dùng yêu cầu 26/12/2026): chỉ mở ban đêm, kiểu casino thật: Slot, Roulette, Blackjack, Baccarat. Chỉ dùng xu trong game.
// Mỗi trò mới một tệp: casino-vp.js, casino-tc.js, casino-cr.js, casino-big.js (kèm .css); slot, roulette, blackjack, baccarat nằm trong tệp này. Đồ dùng chung: casino-chung.js. Cách chơi: casino-hd.js.
// Cảnh bên trong ở casino-canh.js, toà nhà ngoài phố ở pho/nha-moi.js. Kiểu dáng ở casino.css (lớp cs-).
// S.casino: dem đêm nào (ngày lúc 19 giờ) | lo xu thua ròng đêm đó | n số ván | loi ván lời nhất | do{tra} ván đã có kết quả mà chưa trả (tắt game giữa chừng thì lần mở sau trả) | vp, tc, cr ván Poker máy, Three Card Poker, Craps đang dở | hd trò đã xem cách chơi | xd ván blackjack đang chơi dở (het: chỉ còn chờ lật bài)
import {HD} from './casino-hd.js';
import {R_,boBai,dem_,TAU,ell,SO,QUAN,TENC,la} from './casino-chung.js';
import * as VP from './casino-vp.js';
import * as TC from './casino-tc.js';
import * as CR from './casino-cr.js';
import * as BIG from './casino-big.js';
for(const[k,m]of Object.entries({vp:VP,tc:TC,cr:CR,big:BIG}))HD[k]=m.hd;
export {boBai};
export const CAPV=5; // cấp người chơi để được vào (người dùng yêu cầu 26/12/2026)
export const MO=19,DONG=5.75,THUA=1500,CHIP=[10,50,100,200,500]; // DONG khớp lúc phố tắt đèn (night()>.5); THUA: mỗi đêm thua tối đa chừng này
/* ---------- Luật: chỉ tính toán ---------- */
export const moCua=t=>t>=MO*60||t<DONG*60,demNao=S=>S.t<DONG*60?S.day-1:S.day;
export function fixCasino(S){const o=S.casino=S.casino&&typeof S.casino==='object'&&!Array.isArray(S.casino)?S.casino:{};for(const k of['dem','lo','n','loi'])if(!Number.isFinite(o[k]))o[k]=0;if(o.do){const x=o.do.tra;o.do=null;if(x>0){S.coins+=x;o.bu=x}}if(o.xd&&!(Array.isArray(o.xd.bo)&&Array.isArray(o.xd.b)&&Array.isArray(o.xd.n)&&o.xd.c>0))o.xd=null;const L=(a,n)=>Array.isArray(a)&&a.length>=n&&a.every(c=>Number.isInteger(c)&&c>=0&&c<52);if(o.vp&&!(o.vp.c>0&&L(o.vp.b,5)&&L(o.vp.bo,5)))o.vp=null;if(o.tc&&!(o.tc.c>0&&L(o.tc.b,3)&&L(o.tc.n,3)))o.tc=null;if(o.cr&&!(o.cr.diem>3&&(o.cr.p>0||o.cr.d>0)))o.cr=null;if(!o.hd||typeof o.hd!=='object')o.hd={};if(o.xd?.het){const x=chotBJ(o.xd);o.lo-=x;o.xd=null;S.coins+=x;o.bu=(o.bu||0)+x}return o}
/** Cược cao nhất lúc này: 500 xu, không quá 1/4 số xu, không vượt mức thua của đêm. */
export function toiDa(S,boss){const o=S.casino,lo=o.dem===demNao(S)?o.lo:0;return Math.max(0,Math.min(500,Math.floor(S.coins/40)*10,boss?500:Math.floor((THUA-lo)/10)*10))}
// Roulette châu Âu, một số 0: phần thiệt 2,7% ở mọi cửa
export const VONG=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],DO=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
export const CUA={thap:['1 tới 18',2,n=>n&&n<19],chan:['Chẵn',2,n=>n&&n%2===0],do:['Đỏ',2,n=>DO.has(n)],den:['Đen',2,n=>n&&!DO.has(n)],le:['Lẻ',2,n=>n%2===1],cao:['19 tới 36',2,n=>n>18],t1:['1 tới 12',3,n=>n&&n<13],t2:['13 tới 24',3,n=>n>12&&n<25],t3:['25 tới 36',3,n=>n>24]};
export const traRou=(cuoc,n)=>Object.entries(cuoc).reduce((a,[k,x])=>a+(k[0]==='n'?+k.slice(1)===n?x*36:0:CUA[k][2](n)?x*CUA[k][1]:0),0);
// Slot: ba trục giống nhau, w là số lần có mặt trên trục 24 hình; trả lại khoảng 95%
export const HINH=[['chanh','Chanh',8,5],['dao','Anh đào',6,10],['chuong','Chuông',4,25],['bar','BAR',3,40],['kc','Kim cương',2,60],['bay','Số 7',1,200]],TRUC=HINH.flatMap((h,i)=>Array(h[2]).fill(i));
export const traSlot=([a,b,c],x)=>a===b&&b===c?x*HINH[a][3]:[0,1].some(k=>(a===k)+(b===k)+(c===k)===2)?x:0;
export const quaySlot=R=>[0,1,2].map(()=>TRUC[R_(24,R)]);
export function diem(L){let s=0,a=0;for(const c of L){const v=c%13+1;s+=v===1?(a++,11):Math.min(10,v)}while(s>21&&a){s-=10;a--}return s}
export const bj=L=>L.length===2&&diem(L)===21;
/** Nhà cái rút tới 17. Kết quả: số xu nhận lại. */
export function chotBJ(o){const b=diem(o.b),bb=bj(o.b),nb=bj(o.n);if(b>21)return 0;if(!bb)while(diem(o.n)<17)o.n.push(o.bo.pop());const n=diem(o.n);if(bb||nb)return bb&&nb?o.c:bb?Math.floor(o.c*2.5):0;return n>21||b>n?o.c*2:b===n?o.c:0}
const bv=c=>{const v=c%13+1;return v>9?0:v};export const diemBac=L=>L.reduce((a,c)=>a+bv(c),0)%10;
export function chiaBac(R){const B=boBai(R),p=[B.pop(),B.pop()],b=[B.pop(),B.pop()],P=diemBac(p),K=diemBac(b);if(P<8&&K<8){let x=null;if(P<6){p.push(B.pop());x=bv(p[2])}if(x===null?K<6:K<3||K===3&&x!==8||K===4&&x>1&&x<8||K===5&&x>3&&x<8||K===6&&(x===6||x===7))b.push(B.pop())}const a=diemBac(p),c=diemBac(b);return{p,b,k:a>c?'p':c>a?'b':'h'}}
export const traBac=(cuoc,k)=>k==='h'?(cuoc.h||0)*9+(cuoc.p||0)+(cuoc.b||0):k==='p'?(cuoc.p||0)*2:Math.floor((cuoc.b||0)*1.95);


/* ---------- Hình trên máy slot ---------- */
function veHinh(g,k){g.lineJoin=g.lineCap='round';g.lineWidth=4;const v=(f,s='#4a1626')=>{g.fillStyle=f;g.fill();g.strokeStyle=s;g.stroke()};
 if(k==='chanh'){g.rotate(-.4);g.beginPath();g.moveTo(-36,0);g.quadraticCurveTo(-28,-4,-24,-12);g.bezierCurveTo(-12,-30,14,-30,25,-11);g.quadraticCurveTo(28,-4,36,0);g.quadraticCurveTo(28,4,24,12);g.bezierCurveTo(12,30,-14,30,-25,11);g.quadraticCurveTo(-28,4,-36,0);v('#ffd93b','#9a6a08');ell(g,-8,-11,11,5,'#fff6b8',-.3)}
 else if(k==='dao'){g.strokeStyle='#3f7d3a';g.lineWidth=5;g.beginPath();g.moveTo(-15,8);g.quadraticCurveTo(-10,-20,10,-30);g.moveTo(17,10);g.quadraticCurveTo(20,-12,10,-30);g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(10,-30);g.quadraticCurveTo(28,-38,34,-22);g.quadraticCurveTo(20,-18,10,-30);v('#5fb457','#2c5f2a');for(const[x,y]of[[-16,16],[17,18]]){g.beginPath();g.arc(x,y,15,0,TAU);v('#e6283f');ell(g,x-5,y-5,4,5.5,'#ffb0b8',.5)}}
 else if(k==='chuong'){g.beginPath();g.arc(0,24,8,0,TAU);v('#b5701a');g.beginPath();g.moveTo(-32,20);g.quadraticCurveTo(-20,10,-20,-6);g.bezierCurveTo(-20,-32,20,-32,20,-6);g.quadraticCurveTo(20,10,32,20);g.closePath();v('#ffc52e','#8a5208');ell(g,-8,-8,4,12,'#fff2b0',.15)}
 else if(k==='bar'){for(const[y,f]of[[-22,'#b3203c'],[0,'#2b2436'],[22,'#b3203c']]){g.beginPath();g.roundRect(-36,y-10,72,19,5);v(f,'#ffcf4a');g.fillStyle='#fff';g.font='800 16px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BAR',0,y+.5)}}
 else if(k==='kc'){g.beginPath();g.moveTo(-34,-10);g.lineTo(-18,-28);g.lineTo(18,-28);g.lineTo(34,-10);g.lineTo(0,32);g.closePath();v('#7fe0f5','#1f6d8c');g.fillStyle='#d9f8ff';g.beginPath();g.moveTo(-18,-28);g.lineTo(-10,-10);g.lineTo(-34,-10);g.fill();g.fillStyle='#b4effb';g.beginPath();g.moveTo(-10,-10);g.lineTo(10,-10);g.lineTo(0,32);g.fill();g.strokeStyle='#1f6d8c';g.lineWidth=2;g.beginPath();g.moveTo(-34,-10);g.lineTo(34,-10);g.moveTo(-18,-28);g.lineTo(-10,-10);g.lineTo(0,32);g.lineTo(10,-10);g.lineTo(18,-28);g.stroke()}
 else{g.beginPath();g.moveTo(-26,-30);g.lineTo(28,-30);g.lineTo(28,-17);g.quadraticCurveTo(6,2,5,32);g.lineTo(-15,32);g.quadraticCurveTo(-12,4,6,-13);g.lineTo(-13,-13);g.lineTo(-15,-6);g.lineTo(-26,-6);g.closePath();v('#e6283f','#ffcf4a')}}

export const TEN={may:'Slot',rou:'Roulette',bj:'Blackjack',bac:'Baccarat',vp:'Poker máy',big:'Vòng quay may mắn',cr:'Craps',tc:'Three Card Poker'};
const LOI={may:'Ba hình giống nhau thì trúng. Hai quả chanh hoặc hai quả anh đào được trả lại tiền cược.',rou:'Chọn đồng chip rồi chạm vào số hoặc ô muốn đặt. Đặt được nhiều chỗ một lúc.',bj:'Gần 21 điểm hơn nhà cái thì thắng, quá 21 là thua. Hình tính 10, A tính 1 hoặc 11.',bac:'Đoán bên nào gần 9 điểm hơn. Hình và lá 10 tính 0, chỉ lấy hàng đơn vị.',vp:'Nhận 5 lá, giữ lá đẹp, đổi lá xấu một lần. Có đôi J trở lên là được trả.',big:'Chọn chip rồi đặt vào múi bạn đoán. Múi càng ít thì được càng nhiều.',cr:'Đặt Pass nếu tin người gieo thắng, Don\'t Pass nếu tin thua, rồi bấm Gieo.',tc:'Xem 3 lá của mình rồi quyết định theo hay bỏ. Bài lớn hơn nhà cái thì thắng.'};
export function createCasino(G){
 let D=null;const S=()=>G.S,O=()=>S().casino,boss=()=>G.admin,xuI=()=>G.svg('coin'),max=()=>toiDa(S(),boss());
 const DO_={bj:'xd',vp:'vp',tc:'tc',cr:'cr'},dangDo=()=>D&&DO_[D.k]&&O()[DO_[D.k]];
 const dem=()=>{const o=O(),d=demNao(S());if(o.dem!==d){o.dem=d;o.lo=0}return o};
 const tong=()=>Object.values(D.cuoc).reduce((a,b)=>a+b,0),$=s=>D.dlg.querySelector(s),hen=(f,t)=>{const d=D;return setTimeout(()=>{if(D===d)f()},t)};
 /** Vào cửa. */
 function enter(){const c=G.cap?.lv?.()??CAPV;if(c<CAPV){G.SFX.no();return G.tip(`Casino chỉ cho người chơi cấp ${CAPV} trở lên. Bạn đang cấp ${c}, tự tay làm việc và chơi thêm để lên cấp nhé`)}if(!moCua(S().t)){G.SFX.no();const m=Math.floor(S().t);return G.tip(`Casino chỉ mở ban đêm, từ ${MO} giờ tới 5 giờ 45 sáng. Bây giờ là ${m/60|0}:${String(m%60).padStart(2,'0')}`)}G.closeDlg();dem();G.show('casino');const o=O();G.tip(o.bu?`Ván lần trước đã xong, bạn nhận ${SO(o.bu)} xu`:(q=>q?`Bạn còn một ván ${TEN[q]} đang chơi dở`:'Chạm vào bàn hoặc máy để chơi. Lướt sang phải còn khu VIP')(Object.keys(DO_).find(k=>o[DO_[k]])));delete o.bu}
 function hit(x,y){const o=G.OM.casino,on=q=>q&&Math.abs(x-q.x)<q.w/2+4&&y<q.y+14&&y>q.y-q.h;if(on(o.exit)){G.show('city');return}for(const k of['may','vp','big','rou','cr','bac','bj','tc'])if(on(o[k])){mo(k);const q=o[k];return[q.x+(k==='may'?-30*(o.k||1):0),q.y+16]}}
 /** Gọi mỗi nhịp: trời sáng thì đóng cửa, đang dở ván thì chờ xong. */
 function tick(){if(S().map!=='casino'||moCua(S().t)||D?.ban||dangDo())return;if(D)D.dlg.close();G.show('city');G.tip(`Trời sáng rồi, casino đóng cửa. Tối nay ${MO} giờ mở lại`)}

 /* ---------- Bảng chơi ---------- */
 function mo(k){if(D)return;dem();const dlg=document.createElement('dialog');dlg.className='cs';dlg.dataset.k=k;dlg.innerHTML=`<header><h2>${TEN[k]}</h2><span class="cs-xu">${xuI()}<b></b></span><button type="button" class="cs-hoi" data-c="cach"><b>Cách chơi</b><i>?</i></button><button type="button" data-c="ra" aria-label="Đóng">×</button></header><div class="cs-ban"></div><p class="cs-kq" role="status"></p><div class="cs-dat"></div><footer></footer><section class="cs-hd" hidden></section>`;
  D={k,dlg,cuoc:{},cu:null,chip:10,ban:false,s:[5,5,5],lich:[]};dlg.addEventListener('click',bam);dlg.addEventListener('cancel',e=>{e.preventDefault();ra()});dlg.addEventListener('close',dep);document.body.append(dlg);dlg.showModal();document.activeElement?.blur();$('.cs-kq').textContent=dangDo()?{bj:'Ván này đang chơi dở. Rút thêm hay dừng?',vp:'Ván này đang chơi dở. Chọn lá muốn giữ rồi bấm Đổi.',tc:'Ván này đang chơi dở. Theo hay bỏ bài?',cr:'Ván này đang chơi dở. Bấm Gieo tiếp.'}[k]:LOI[k];D.chip=Math.min(50,Math.max(10,max()));veBan();ve();if(!O().hd[k])cach(true)}
 /** Bảng cách chơi, tự mở ở lần đầu chơi mỗi trò. */
 function cach(dau){const h=HD[D.k],e=$('.cs-hd');O().hd[D.k]=1;e.innerHTML=`<p class="cs-tom">${h.tom}</p><ol>${h.buoc.map(b=>`<li>${b}</li>`).join('')}</ol>${h.vd?`<div class="cs-vd"><strong>Ví dụ</strong><p>${h.vd}</p></div>`:''}<h3>${h.tt||'Trúng được bao nhiêu'}</h3><table>${h.tra.map(([a,b,L])=>`<tr><td>${a}${L?`<span class="cs-mau">${L.map(c=>la(c)).join('')}</span>`:''}</td><td>${b}</td></tr>`).join('')}</table>${h.meo?`<h3>Mẹo</h3><ul>${h.meo.map(b=>`<li>${b}</li>`).join('')}</ul>`:''}<button class="ch" data-c="hieu">${dau?'Hiểu rồi, chơi thôi':'Quay lại bàn'}</button>`;e.hidden=false;D.dlg.setAttribute('data-hd','');D.dlg.scrollTop=0}
 const dongCach=()=>{$('.cs-hd').hidden=true;D.dlg.removeAttribute('data-hd');D.dlg.scrollTop=0;G.save(true)};
 const ra=()=>{if(D)D.dlg.close()};
 function dep(){const d=D;if(!d)return;cancelAnimationFrame(d.raf);if(d.ban){const q=O(),o=q.xd;if(o){const t=chotBJ(o);q.lo-=t;q.xd=null;q.do={tra:t};d.x=o.c;d.t=t}tra()}D=null;d.dlg.remove();G.save(true);G.ui()}
 /** Đặt tiền: trừ xu, ghi sẵn số sẽ trả để tải lại trang không đổi được kết quả. */
 function vao(x,t){const o=dem();S().coins-=x;o.n++;o.lo+=x-t;o.do={tra:t};D.ban=true;D.x=x;D.t=t;G.save(true)}
 function tra(){const o=O(),t=o.do?.tra||0;o.do=null;D.ban=false;S().coins+=t;const l=t-D.x;if(l>o.loi)o.loi=l;G.save(true);G.ui()}
 /** Xong một ván: trả xu, báo kết quả. */
 function xong(chu){tra();const l=D.t-D.x;D.dlg.dataset.r=l>0?'an':l<0?'thua':'hoa';$('.cs-kq').textContent=`${chu} ${l>0?`Bạn lời ${SO(l)} xu!`:l<0?`Bạn mất ${SO(-l)} xu.`:'Bạn được trả lại tiền cược.'}`;l>0?G.SFX.up():l<0?G.SFX.no():G.SFX.coin();if(l>=D.x*8)mua();ve()}
 function mua(){if(G.calm)return;const b=document.createElement('div');b.className='cs-mua';b.innerHTML=Array.from({length:26},(_,i)=>`<i style="left:${i*3.9}%;animation-delay:${(i*7%13)*.07}s">${xuI()}</i>`).join('');D.dlg.append(b);hen(()=>b.remove(),2600)}

 /* ---------- Phần đặt cược và nút ---------- */
 const bao=t=>{$('.cs-kq').textContent=t;G.SFX.no()};
 function ve(){const o=O(),k=D.k,m=k==='tc'?Math.floor(max()/20)*10:max(),xd=k==='bj'&&o.xd,T=tong();$('.cs-xu b').textContent=boss()?'∞':SO(S().coins);D.dlg.toggleAttribute('data-ban',D.ban||!!D.xem);const kh=D.ban?'disabled':'';let h='';
  if(xd&&!D.ban){const b=diem(xd.b);h=`<div class="cs-nut"><button data-c="rut" class="ch">Rút thêm</button><button data-c="dung">Dừng ở ${b}</button><button data-c="doi" ${xd.b.length!==2||m<xd.c||S().coins<xd.c?'disabled':''}>Gấp đôi (${SO(xd.c)})</button></div>`}
  else if(k==='vp'&&o.vp&&!D.ban)h=`<div class="cs-nut"><button class="ch" data-c="vpdoi">${D.giu.size===5?'Giữ cả năm lá':`Đổi ${5-D.giu.size} lá`}</button></div>`;
  else if(k==='tc'&&o.tc&&!D.ban)h=`<div class="cs-nut"><button class="ch" data-c="tctheo" ${S().coins<o.tc.c?'disabled':''}>Theo, thêm ${SO(o.tc.c)} xu</button><button data-c="tcbo">Bỏ bài</button></div>`;
  else if(!D.ban&&m<10&&!(k==='cr'&&o.cr))h=`<p class="cs-het">${S().coins<40?'Bạn cần ít nhất 40 xu để chơi.':`Đêm nay bạn đã thua gần ${SO(THUA)} xu. Nghỉ thôi, tối mai chơi tiếp nhé.`}</p>`;
  else{const C=CHIP.filter(x=>k!=='may'||x<=100);if(D.chip>m||!C.includes(D.chip))D.chip=C.filter(x=>x<=m).at(-1)||10;
   h=`<div class="cs-chip" role="group" aria-label="Chọn chip">${C.map(x=>`<button data-chip="${x}" class="c${x}" aria-pressed="${D.chip===x}" ${x>m||D.ban?'disabled':''}>${x}</button>`).join('')}</div>`;
   if(k==='may')h+=`<div class="cs-nut"><button class="ch" data-c="quay" ${kh}>Quay, ${D.chip} xu</button></div>`;
   else if(k==='bj')h+=`<div class="cs-nut"><button class="ch" data-c="chia" ${kh}>Chia bài, cược ${D.chip} xu</button></div>`;
   else if(k==='vp'||k==='tc')h+=`<div class="cs-nut"><button class="ch" data-c="${k}chia" ${kh}>Chia bài, cược ${D.chip} xu</button></div>`;
   else h+=`<div class="cs-nut"><button class="ch" data-c="${{rou:'lan',bac:'mo',big:'xoay',cr:'gieo_'}[k]}" ${(T||k==='cr'&&o.cr)&&!D.ban?'':'disabled'}>${{rou:'Quay',bac:'Mở bài',big:'Quay',cr:o.cr?'Gieo tiếp':'Gieo'}[k]}${T?`, ${SO(T)} xu`:''}</button><button data-c="bo" ${T&&!D.ban?'':'disabled'}>Bỏ cược</button><button data-c="lai" ${D.cu&&!T&&!D.ban&&!(k==='cr'&&o.cr)&&Object.values(D.cu).reduce((a,b)=>a+b,0)<=m?'':'disabled'}>Đặt lại</button></div>`}
  $('.cs-dat').innerHTML=h;const lo=D.ban?null:o.lo;if(lo!==null)$('footer').textContent=(lo>0?`Đêm nay đang thua ${SO(lo)} xu`:lo<0?`Đêm nay đang lời ${SO(-lo)} xu`:'Đêm nay chưa lời chưa lỗ')+(boss()?'':`, tối đa thua ${SO(THUA)}`)+(m>=10?`. Mỗi ván cược tối đa ${SO(k==='may'?Math.min(100,m):m)}`:'');
  for(const e of D.dlg.querySelectorAll('[data-o]')){const cr=k==='cr'&&o.cr,x=D.cuoc[e.dataset.o]||cr&&{pass:cr.p,dont:cr.d}[e.dataset.o];let s=e.querySelector('.cs-dc');if(x){if(!s){s=document.createElement('span');s.className='cs-dc';e.append(s)}s.textContent=x>999?x/1000+'k':x}else s?.remove();e.disabled=D.ban||!!cr&&e.dataset.o!=='field'}}
 function veBan(){const k=D.k,b=$('.cs-ban');
  if(k==='may')b.innerHTML=`<div class="cs-may"><canvas width="600" height="340"></canvas></div><ul class="cs-bang">${[...HINH].reverse().map(([id,n,,t])=>`<li><canvas width="72" height="72" data-h="${id}"></canvas><span>${n}</span><b>×${t}</b></li>`).join('')}</ul>`,b.querySelectorAll('[data-h]').forEach(c=>{const g=c.getContext('2d');g.translate(36,36);g.scale(.8,.8);veHinh(g,c.dataset.h)}),veTruc([1,1,1]);
  else if(k==='rou'){b.innerHTML=`<div class="cs-vong"><canvas width="520" height="520"></canvas><ol class="cs-lich"></ol></div><div class="cs-so"><button data-o="n0" class="s0">0</button><div class="cs-36">${Array.from({length:36},(_,i)=>`<button data-o="n${i+1}" class="${DO.has(i+1)?'d':'e'}">${i+1}</button>`).join('')}</div><div class="cs-3">${['t1','t2','t3'].map(oC).join('')}</div><div class="cs-6">${['thap','chan','do','den','le','cao'].map(oC).join('')}</div></div>`;veVong(0,null)}
  else if(k==='bac')b.innerHTML=`<div class="cs-bai2"><div><h3>Người chơi <b data-d="p"></b></h3><div class="cs-hang" data-b="p">${la(-1)}${la(-1)}</div></div><div><h3>Nhà cái <b data-d="b"></b></h3><div class="cs-hang" data-b="b">${la(-1)}${la(-1)}</div></div></div><div class="cs-cua"><button data-o="p"><strong>Người chơi</strong>được gấp 2</button><button data-o="h"><strong>Hoà</strong>được gấp 9</button><button data-o="b"><strong>Nhà cái</strong>được gấp 1,95</button></div>`;
  else if(TRO[k])TRO[k].ban(b);else veBJ()}
 const oC=k=>`<button data-o="${k}" class="k-${k}">${CUA[k][0]}</button>`;
 function bam(e){const b=e.target.closest('button');if(!b||b.disabled||!D)return;if(D.xem)D.xem=false;const q=b.dataset;if(q.c==='ra')return ra();if(D.ban)return;if(q.c==='cach')return D.dlg.hasAttribute('data-hd')?dongCach():cach();if(q.c==='hieu'){G.SFX.pat();return dongCach()}
  if('la'in q)return TRO[D.k].nut.la(+q.la);
  if(q.chip){D.chip=+q.chip;G.SFX.pat();return ve()}
  if(q.o){const m=max(),x=Math.min(D.chip,m-tong());if(x<10)return bao(m<10?'Đêm nay chơi vậy là đủ rồi.':`Ván này cược tối đa ${SO(m)} xu.`);D.cuoc[q.o]=(D.cuoc[q.o]||0)+x;G.SFX.coin();delete D.dlg.dataset.r;return ve()}
  if(!moCua(S().t)&&!dangDo())return bao('Trời sáng rồi, casino đang đóng cửa.');
  ({quay,lan,mo:moBac,chia,...TRO[D.k]?.nut,rut:()=>rut(),dung:()=>chot(),doi,bo(){D.cuoc={};ve()},lai(){D.cuoc={...D.cu};G.SFX.coin();ve()}})[q.c]?.()}
 const batDau=t=>{delete D.dlg.dataset.r;$('.cs-kq').textContent=t};

 /* Slot */
 const anh={};const hinh=i=>anh[i]??=(()=>{const c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d');g.translate(96,96);g.scale(2.1,2.1);veHinh(g,HINH[i][0]);return c})();
 /** p: mỗi trục đã chạy tới đâu, 0..1. Dải hình dừng đúng ở kết quả D.s. */
 function veTruc(p){const g=$('.cs-may canvas').getContext('2d');g.clearRect(0,0,600,340);for(let i=0;i<3;i++){g.save();g.beginPath();g.roundRect(8+i*200,8,184,324,18);g.clip();g.fillStyle='#fff8e8';g.fillRect(8+i*200,8,184,324);const n=18+i*8,e=1-(1-p[i])**3,o=(1-e)*n,F=D.dai?.[i]||[1,D.s[i],2];const a=Math.floor(o);for(let j=-2;j<3;j++){const z=a+j,s=z===0?D.s[i]:F[((z%F.length)+F.length)%F.length],y=170+(o-z)*-150;g.drawImage(hinh(s),100+i*200-70,y-70,140,140)}const q=g.createLinearGradient(0,8,0,332);q.addColorStop(0,'#3a0a1eaa');q.addColorStop(.28,'#3a0a1e00');q.addColorStop(.72,'#3a0a1e00');q.addColorStop(1,'#3a0a1eaa');g.fillStyle=q;g.fillRect(8+i*200,8,184,324);g.restore()}g.strokeStyle='#e6283f';g.lineWidth=5;g.beginPath();g.moveTo(0,170);g.lineTo(10,170);g.moveTo(590,170);g.lineTo(600,170);g.stroke()}
 const chay=(T,f,x)=>{if(G.calm){f(T);return x()}const d=D,t0=performance.now();const k=()=>{if(D!==d)return;const t=(performance.now()-t0)/1000;f(Math.min(t,T));if(t<T)d.raf=requestAnimationFrame(k);else x()};k()};
 function quay(){const x=Math.min(D.chip,100,max());if(x<10)return;const s=quaySlot(),t=traSlot(s,x);vao(x,t);D.s=s;D.dai=[0,1,2].map(()=>Array.from({length:13},()=>TRUC[R_(24)]));batDau('Đang quay…');ve();let k=0;const T=[.9,1.4,2];chay(2,t=>{const p=T.map(a=>Math.min(1,t/a));veTruc(p);const n=p.filter(a=>a===1).length;if(n>k){k=n;G.SFX.pat()}},()=>{const[a,b,c]=s;xong(a===b&&b===c?`Ba ${HINH[a][1]}!`:t?'Trúng đôi.':'Trượt rồi.')})}

 /* Roulette */
 let banh=null;const B=TAU/37,rBanh=()=>banh??=(()=>{const c=document.createElement('canvas');c.width=c.height=520;const g=c.getContext('2d');g.translate(260,260);ell(g,0,0,258,258,'#5a2a14');ell(g,0,0,250,250,'#8a4a22');ell(g,0,0,226,226,'#e8b44e');VONG.forEach((n,i)=>{const a=i*B-TAU/4-B/2;g.fillStyle=n?DO.has(n)?'#d3263c':'#231d2b':'#1f9a5c';g.beginPath();g.moveTo(0,0);g.arc(0,0,220,a,a+B);g.fill();g.strokeStyle='#e8b44e';g.lineWidth=2;g.stroke();g.save();g.rotate(i*B);g.fillStyle='#fff';g.font='800 21px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,-200);g.restore()});g.strokeStyle='#e8b44e';g.lineWidth=3;g.beginPath();g.arc(0,0,178,0,TAU);g.stroke();ell(g,0,0,130,130,'#6b3418');ell(g,0,0,118,118,'#a35a2a');for(let i=0;i<4;i++){g.save();g.rotate(i*TAU/4+.4);g.fillStyle='#ffd873';g.beginPath();g.roundRect(-7,-86,14,86,7);g.fill();ell(g,0,-86,13,13,'#ffe9a8');g.restore()}ell(g,0,0,30,30,'#e8b44e');ell(g,-6,-7,13,11,'#fff3c4');return c})();
 function veVong(goc,bi){const g=$('.cs-vong canvas').getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,520,520);g.translate(260,260);g.save();g.rotate(goc);g.drawImage(rBanh(),-260,-260);g.restore();if(bi){const x=Math.sin(bi[0])*bi[1],y=-Math.cos(bi[0])*bi[1];ell(g,x+3,y+5,11,11,'#0005');ell(g,x,y,11,11,'#fff');ell(g,x-3,y-4,4,3,'#fff')}}
 function lan(){const x=tong();if(!x||x>max())return;const n=R_(37),t=traRou(D.cuoc,n),i=VONG.indexOf(n);vao(x,t);D.cu={...D.cuoc};batDau('Bi đang lăn…');ve();const T=4.4,v=rndV();let kt=0;chay(T,s=>{const q=s/T,e=1-(1-q)**2.4,goc=v+s*.7*(1-q*.35),rel=i*B+(1-e)*-(TAU*6);const r=q<.55?238:q<.8?238-(q-.55)/.25*84+Math.abs(Math.sin((q-.55)*50))*14*(1-(q-.55)/.25):154;veVong(goc,[goc+rel,r]);const c=Math.floor((1-e)*40);if(c!==kt){kt=c;if(q>.4)G.SFX.pat()}},()=>{D.lich.unshift(n);D.lich.length=Math.min(D.lich.length,8);$('.cs-lich').innerHTML=D.lich.map(a=>`<li class="${a?DO.has(a)?'d':'e':'s0'}">${a}</li>`).join('');D.dlg.querySelectorAll('.trung').forEach(a=>a.classList.remove('trung'));$(`[data-o=n${n}]`).classList.add('trung');D.cuoc={};D.xem=true;hen(()=>{D.xem=false;ve()},1500);xong(`Bi vào số ${n}${n?DO.has(n)?', đỏ':', đen':''}.`)})}
 const rndV=()=>Math.random()*TAU;

 /* Blackjack */
 function veBJ(moi=0,lat){const o=O().xd||D.xdx,b=$('.cs-ban');if(!o)return void(b.innerHTML=`<div class="cs-bai2 doc"><div><h3>Nhà cái</h3><div class="cs-hang">${la(-1)}${la(-1)}</div></div><div><h3>Bạn</h3><div class="cs-hang">${la(-1)}${la(-1)}</div></div></div>`);
  const kin=!lat&&!!O().xd;b.innerHTML=`<div class="cs-bai2 doc"><div><h3>Nhà cái <b>${kin?diem([o.n[0]]):diem(o.n)}</b></h3><div class="cs-hang">${o.n.map((c,i)=>la(kin&&i?-1:c,i,moi===2||lat&&i)).join('')}</div></div><div><h3>Bạn <b>${diem(o.b)}</b></h3><div class="cs-hang">${o.b.map((c,i)=>la(c,i,moi===2||moi===1&&i===o.b.length-1)).join('')}</div></div></div>`}
 function chia(){const x=Math.min(D.chip,max());if(x<10)return;const o=dem(),bo=boBai();S().coins-=x;o.lo+=x;o.n++;o.xd={c:x,b:[bo.pop(),bo.pop()],n:[bo.pop(),bo.pop()],bo};D.xdx=null;G.save(true);G.SFX.pat();batDau(`Bạn có ${diem(o.xd.b)} điểm. Rút thêm hay dừng?`);veBJ(2);ve();if(bj(o.xd.b)||bj(o.xd.n)){o.xd.het=1;G.save(true);D.ban=true;ve();hen(chot,900)}}
 function rut(){const o=O().xd;if(!o)return;o.b.push(o.bo.pop());G.save(true);G.SFX.pat();veBJ(1);const d=diem(o.b);if(d>=21){o.het=1;G.save(true);D.ban=true;ve();return hen(chot,800)}batDau(`Bạn có ${d} điểm. Rút thêm hay dừng?`);ve()}
 function doi(){const o=O().xd;if(!o||max()<o.c||S().coins<o.c)return;S().coins-=o.c;O().lo+=o.c;o.c*=2;o.b.push(o.bo.pop());o.het=1;G.save(true);G.SFX.coin();veBJ(1);D.ban=true;ve();hen(chot,900)}
 function chot(){const q=O(),o=q.xd;if(!o)return void(D.ban=false);const t=chotBJ(o);q.lo-=t;q.xd=null;q.do={tra:t};D.ban=true;D.x=o.c;D.t=t;D.xdx=o;G.save(true);veBJ(0,true);G.SFX.pat();const b=diem(o.b),n=diem(o.n);ve();hen(()=>xong(b>21?`Bạn ${b} điểm, quá 21.`:bj(o.b)&&t>o.c?'Blackjack!':bj(o.n)&&!t?'Nhà cái có Blackjack.':n>21?`Nhà cái ${n} điểm, quá 21.`:`Bạn ${b}, nhà cái ${n}.`),450+o.n.length*260)}

 /* Baccarat */
 function moBac(){const x=tong();if(!x||x>max())return;const r=chiaBac(),t=traBac(D.cuoc,r.k);vao(x,t);D.cu={...D.cuoc};batDau('Đang mở bài…');ve();const P=[],Q=[],L=[['p',r.p[0]],['b',r.b[0]],['p',r.p[1]],['b',r.b[1]],...(r.p[2]!=null?[['p',r.p[2]]]:[]),...(r.b[2]!=null?[['b',r.b[2]]]:[])];
  const ra_=()=>{for(const[k,A]of[['p',P],['b',Q]]){$(`[data-b=${k}]`).innerHTML=A.map((c,i)=>la(c,0,i===A.length-1&&k===cuoi)).join('')+(A.length<2?la(-1).repeat(2-A.length):'');$(`[data-d=${k}]`).textContent=A.length?diemBac(A):''}};let cuoi='';
  const buoc=i=>{if(i===L.length)return hen(()=>{D.cuoc={};xong(r.k==='h'?`Hoà ${diemBac(r.p)} đều.`:`${r.k==='p'?'Người chơi':'Nhà cái'} thắng, ${diemBac(r.p)} và ${diemBac(r.b)}.`)},500);const[k,c]=L[i];cuoi=k;(k==='p'?P:Q).push(c);ra_();G.SFX.pat();hen(()=>buoc(i+1),i<3?480:800)};hen(()=>buoc(0),200)}
 /** Ván đã trừ xu lúc chia, giờ biết kết quả t: ghi lại rồi chờ lật bài xong mới trả. */
 const ghi=(c,t)=>{const q=O();q.lo-=t;q.do={tra:t};D.ban=true;D.x=c;D.t=t;G.save(true)};
 const C={G,get D(){return D},S,O,dem,max,tong,$,hen,chay,vao,ghi,tra,xong,batDau,ve},TRO=Object.fromEntries(Object.entries({vp:VP,tc:TC,cr:CR,big:BIG}).map(([k,m])=>[k,m.tao(C)]));
 return{enter,hit,tick,mo,reset(){if(D){D.ban=false;D.dlg.close()}},get on(){return!!D},get d(){return D}}}
