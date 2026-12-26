// CUỘC ĐUA Ở TRƯỜNG ĐUA: chọn bé đua, các bé còn lại làm khán giả và đoán cùng người chơi, xem đua, trao cúp. Xu là tiền ảo trong game.
// S.dua: n số trận | w{bé: số lần nhất} | s{bé: số lần chạy} | cups{bé: số Cúp ngày} | cup ngày đã đua cúp | dat, trung số lần cược, trúng | loi{x,id,n} lần lời nhất | do{b,cup}: cược của trận đang chạy dở, tra: số xu sẽ nhận, tắt game giữa chừng thì lần mở sau trả đúng số này
// Công bằng: tỉ lệ ăn sinh ra từ chính xác suất dùng để bốc người thắng (tyLe, thuTu). Đường chạy trên màn hình chỉ vẽ lại kết quả đã bốc.
import {MAPS} from './maps.js?v=1226154955';
import {nenF} from './noi-tai.js?v=1226154955';
import {feelOf,annoy} from './cam-xuc.js?v=1226154955';
import {keyOf} from './social.js?v=1226154955';
import {BONDS} from './bonds.js?v=1226154955';
import {celebrate} from './gacha/effects.js?v=1226154955';
const TAU=Math.PI*2,FONT='"Baloo 2",sans-serif',cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const em=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},so=o=>o.toFixed(1).replace('.',',');
const track=MAPS.find(m=>m.id==='track');
const MAU=['#e8463f','#2f7fe0','#ffc93c','#2f9d4b','#9455cf'],CHU=['#fff','#fff','#14381f','#fff','#fff'];
export const LOI=.96,CUOC=[10,50,100,200,500],CUP=80,SUC=30; // LOI: phần trả lại người chơi; CUP: quà khi đoán trúng Cúp ngày; SUC: sức tối thiểu để đua

/* ---------- Luật: chỉ tính toán ---------- */
/** Phong độ 0..1,2 của một bé. may: may rủi của riêng trận này, -1..1. */
export function phongDo({id,s,fe='thuong',thang=0,run=.3,may=0}){const k=nenF(id),w=k.walk??1; // số gốc, không theo tình huống, để tỉ lệ đứng yên từ lúc xem tới lúc chạy
 return .30*s[3]/100+.18*s[2]/100+.12*s[0]/100+.18*cl((w-1)/.3)+.12*cl(run/.5)+.10*({hao:1,vui:.75,thuong:.5,gian:.4,buon:.2,met:0}[fe]??.5)+.06*cl(thang/10)+.13*may+(k.dua||0)}
export const mong=f=>cl(Math.round((f-.42)/.135)+1,1,5);
/** Từ phong độ ra tỉ lệ ăn (1 số lẻ) và xác suất thắng thật. Xác suất tính ngược từ tỉ lệ đã làm tròn, nên cược bé nào thì phần thiệt cũng bằng nhau: le, luôn trong 3-5%. */
export function tyLe(F){const w=F.map(f=>Math.exp(2.7*f)),t=w.reduce((a,b)=>a+b,0),o=w.map(x=>Math.round(cl(LOI*t/x,1.3,20)*10)),sum=()=>o.reduce((a,x)=>a+10/x,0);
 for(let i=0;i<400;i++){const s=sum();if(s>=1/.968&&s<=1/.952)break;const j=o.indexOf(s>1/.952?Math.min(...o.filter(x=>x>=Math.max(...o)*.5)):Math.max(...o));o[j]+=s>1/.952?1:-1}
 const s=sum();return{o:o.map(x=>x/10),p:o.map(x=>10/x/s),le:1-1/s}}
/** Bốc thứ tự về đích: người nhất theo đúng xác suất p, rồi tới các hạng sau trong số còn lại. */
export function thuTu(p,R=Math.random){const L=p.map((_,i)=>i),out=[];while(L.length){let r=R()*L.reduce((a,i)=>a+p[i],0),k=L.length-1;for(let j=0;j<L.length;j++)if((r-=p[L[j]])<0){k=j;break}out.push(L.splice(k,1)[0])}return out}
/** Cược cao nhất: 500 xu và không quá 1/4 số xu đang có, tròn chục. */
export const toiDa=xu=>Math.min(500,Math.floor(xu/40)*10);
/** Bổ sung cho bản lưu cũ; đang đua mà tắt game thì trả lại tiền cược. */
export function fixDua(S){const d=S.dua??={};d.n??=0;for(const k of['w','s','cups'])d[k]??={};d.cup??=0;d.dat??=0;d.trung??=0;d.loi??=null;if(d.do){const o=d.do;d.do=null;if(Number.isFinite(o.tra)){/* trận đã có kết quả thì trả đúng kết quả, tải lại trang không gỡ được */S.coins+=o.tra;d.n++;if(o.b){d.dat++;if(o.tra>0)d.trung++}if(o.b||o.tra)d.bu=o.tra}else{S.coins+=o.b||0;if(o.cup)d.cup=0;d.hoan=o.b||0}}return d}
/** Câu báo về trận đang chạy dở lúc tắt game, '' nếu không có; đọc xong thì xoá. */
export function baoDo(d){const s=d.hoan?`Trận đua lần trước bị dừng, đã hoàn ${d.hoan} xu cược`:Number.isFinite(d.bu)?d.bu?`Trận đua lần trước đã chạy xong, bạn đoán trúng và nhận ${d.bu} xu`:'Trận đua lần trước đã chạy xong, lần này đoán chưa trúng':'';d.hoan=0;delete d.bu;return s}

/* ---------- Tính cách trên đường đua ---------- */
const TEN={miyabi:'Miyabi',ellen:'Ellen',mambo:'Mambo',doto:'Doto',haru:'Haru',cafe:'Cafe',agnes:'Agnes',rice:'Rice',oguri:'Oguri',goldship:'Gold Ship',staygold:'Stay Gold',miku:'Miku',calstone:'Calstone',dream:'Dream',tamamo:'Tamamo',opera:'Opera O'};
// [kiểu chạy: dau dẫn sớm, giua, cuoi dồn cuối | trò: but bứt tốc, vap vấp, thang chạy thẳng quá cua, bay, hat, treu ngoái lại, cham mải việc khác | câu bé nói | lời bình]
const KIEU={
 miyabi:['giua','thang','Tâm tĩnh. Chân nhanh.','Miyabi lạc đường, vẫn rất ngầu!'],
 ellen:['dau','cham','Về đích sớm, ngủ sớm.','Ellen vừa chạy vừa ngủ gật kìa!'],
 goldship:['cuoi','but','Giờ ta mới chạy thật!','Gold Ship ngủ dậy rồi! Bứt lên từ phía sau!'],
 doto:['giua','vap','Ui da! Xin lỗi ạ!','Doto vấp chân! Không sao, đứng dậy chạy tiếp!'],
 calstone:['dau','thang','Đường thẳng mới đúng.','Calstone quên rẽ, chạy thẳng quá khúc cua!'],
 lappland:['giua','treu','Chậm thế, đuổi đi chứ!','Lappland ngoái lại cười trêu cả đoàn!'],
 dream:['cuoi','but','Xin phép vượt nhé.','Dream mỉm cười, lướt lên êm như ru.'],
 haru:['dau','hat','Vui quá đi!','Haru vừa chạy vừa cười, cả sân cười theo!'],
 mambo:['giua','hat','Hây! Hây!','Mambo tự hát cổ vũ cho mình luôn!'],
 cafe:['cuoi','but','Bạn ấy chạy trước rồi.','Cafe đang đuổi theo ai đó không ai thấy!'],
 agnes:['giua','but','Lọ số 7 có tác dụng!','Agnes vừa uống gì mà phát sáng thế kia!'],
 rice:['cuoi','but','M-mình sẽ cố!','Rice bám rất sát, không rời nửa bước!'],
 oguri:['cuoi','cham','Có mùi cơm nắm...','Oguri ngửi thấy đồ ăn, chậm lại rồi!'],
 koyuki:['dau','treu','Nihaha, đường tắt nè!','Koyuki bảo có đường tắt. Làm gì có!'],
 exusiai:['dau','but','Giao hàng hoả tốc!','Exusiai tăng tốc như đang giao đơn gấp!'],
 staygold:['cuoi','thang','Hướng này lạ đấy.','Stay Gold lại đi lạc ra mép ngoài!'],
 speaki:['giua','cham','Chờ em với mà!','Speaki chân ngắn mà guồng nhanh ghê!'],
 miku:['giua','hat','Một, hai, ba, chạy!','Miku chạy đúng từng nhịp nhạc!'],
 phibi:['giua','cham','Mũ mình! Chupi!','Gió thổi mũ Phoebe, bé quay lại giữ!'],
 nuonuo:['cuoi','cham','...Khò...','Nuo Nuo vừa chạy vừa ngủ gật kìa!'],
 hikari:['giua','hat','Đúng giờ từng giây.','Hikari chạy đều như tàu, không lệch một nhịp!'],
 gummy:['dau','cham','Ai ăn bánh không?','Gummy dừng mời bánh khán giả!'],
 tamamo:['cuoi','but','Đừng hòng qua mặt!','Tamamo nổi nóng, bốc khói luôn rồi!'],
 opera:['dau','hat','Hãy nhìn mình này!','Opera O vừa chạy vừa tạo dáng!'],
 aris:['giua','but','Kỹ năng: Tăng tốc!','Aris bật kỹ năng Tăng tốc!'],
 malfoid:['dau','but','Hạng nhì? Không đời nào!','Malfoid vung đũa, chạy nhanh hẳn!']};
/** Câu của khán giả lúc chọn: {n} là bé được tin. */
const TIN={
 miyabi:['{n}. Bước chân không loạn.','Đặt vào {n}. Luyện vận may.'],
 ellen:['{n} đi. Chạy lẹ cho xong.','{n} thắng thì cho mình kẹo.'],
 haru:['{n} chạy vui nhất!','Cố lên {n} ơi!'],mambo:['Hây! {n} vô địch!','Mình hát cho {n}!'],doto:['Mình tin {n} ạ!','{n} đừng ngã nhé ạ!'],cafe:['{n}. Bạn ấy cũng nói thế.','Chọn {n}.'],
 agnes:['Số liệu nghiêng về {n}.','{n}, xác suất đẹp đấy.'],rice:['M-mình chọn {n} ạ...','{n} sẽ làm được mà.'],oguri:['{n}. Thắng thì chia cơm.','Mình cược một nắm cơm.'],goldship:['{n}! Sao ta bảo thế!','Tung cá, ra {n}!'],
 koyuki:['Số đỏ mách {n}, nihaha!','{n} ăn đậm nhất nè!'],exusiai:['{n} thắng là mở tiệc!','Một phiếu cho {n}!'],staygold:['{n}. Linh cảm thôi.','Hừm, {n} đi.'],speaki:['Em chọn {n} á!','{n} thắng bế em nha!'],
 miku:['Tặng {n} một bài!','{n} lên nhạc nào!'],phibi:['{n} chupi!','Chupi, {n} ơi!'],nuonuo:['...{n}.','{n}. Cược cái bánh.'],calstone:['{n}. Chạy thẳng vào!','Chọn {n}. Dứt khoát.'],
 hikari:['{n} sẽ tới ga đầu tiên.','Vé của mình: {n}.'],gummy:['{n} ăn no rồi, khoẻ lắm!','Bánh này cược {n}!'],dream:['{n}, mình đoán vậy.','Bí mật nhé, là {n}.'],tamamo:['{n} mà thua coi chừng!','Một kẹo thôi, {n} đó!'],
 opera:['{n} sáng gần bằng mình!','Vai chính là {n}!'],lappland:['{n}. Đừng làm mình chán.','Ha, {n} đi cho vui.'],aris:['Aris chọn đồng đội {n}!','{n} cấp cao nhất ạ!'],malfoid:['{n}. Đừng làm mình mất mặt!','Hừ, {n} tạm được.']};
const VUI=['Trúng rồi!','Biết ngay mà!','Kẹo về tay!','Giỏi quá đi!'],XIU=['Huhu, kẹo của mình...','Hứ, lần sau nhé!','Suýt nữa thôi mà!','Tiếc ghê á!'],HO=['Cố lên {n}!','{n}! {n}!','Nhanh nữa đi!','Sắp tới rồi!'];

/* ---------- Hình nhỏ ---------- */
const MONG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.200 20.500C2.400 15 2 3 12 3s9.600 12 6.800 17.500h-4C17.600 14.500 17 7 12 7s-5.600 7.500-2.800 13.500z"/></svg>',mongHtml=n=>`<span class="dua-mong" role="img" aria-label="Phong độ ${n} trên 5">${[1,2,3,4,5].map(i=>`<i class="${i<=n?'co':''}">${MONG}</i>`).join('')}</span>`;
const MIEN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 7l5 4L12 4l4.500 7 5-4-2 12h-15z"/></svg>';
const huy=(i,c='')=>`<b class="dua-so ${c}" style="background:${MAU[i]};color:${CHU[i]}">${i+1}</b>`;

const MOC=[0,.2,.45,.7,1];
export function createDua(G){
 const it=matchMedia('(prefers-reduced-motion:reduce)').matches,ten=id=>TEN[id]||G.name(id),N=()=>G.S.dua?.w?G.S.dua:fixDua(G.S);
 let D=null;
 /** Vì sao bé không đua được, '' là đua được. */
 const ban=p=>G.hid(p.id)?'Chưa ra mắt':p.s.m==='resto'?'Đang ở quán':p.s.m==='market'?'Đang đi chợ':p.sk?'Đang trốn':p.st==='sleep'?'Đang ngủ':p.s.s[3]<SUC?'Mệt, cần nghỉ':p.s.s[0]<15?'Đói quá':p.st==='grab'||p.outing?'Đang bận':'';
 const xem=p=>!G.hid(p.id)&&!['resto','market'].includes(p.s.m)&&!p.sk&&p.st!=='sleep';
 const vua=()=>{const w=N().w,L=Object.keys(w).filter(i=>w[i]>=3&&G.PETS[i]).sort((a,b)=>w[b]-w[a]);return L[0]||null};

 /* ---------- Tiếng ---------- */
 let ac=null,dam=null;
 const am=()=>{if(G.S.mute)return null;try{ac??=new(window.AudioContext||window.webkitAudioContext);if(ac.state==='suspended')ac.resume();return ac}catch{return null}};
 const on=()=>{const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b};
 /** Tiếng đám đông: tiếng ồn lọc lại, to dần theo muc 0..1. */
 function hoReo(muc){if(!am()||muc==null){if(dam){try{dam.s.stop()}catch{}dam=null}return}if(!dam){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=on();s.loop=true;f.type='bandpass';f.frequency.value=900;f.Q.value=.8;g.gain.value=0;s.connect(f).connect(g).connect(ac.destination);s.start();dam={s,g,f}}dam.g.gain.setTargetAtTime(.006+muc*.05,ac.currentTime,.25);dam.f.frequency.setTargetAtTime(800+muc*700,ac.currentTime,.3)}
 function bip(L,type='triangle',v=.07){if(!am())return;for(const[f,at,len,to]of L){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}}
 const KEU={dem:()=>bip([[523,0,.16]]),chay:()=>bip([[784,0,.12],[1047,.1,.35]],'square',.04),vo:()=>bip([[150,0,.05,80]],'triangle',.045),vap:()=>bip([[420,0,.22,140]]),but:()=>bip([[320,0,.3,960]],'sawtooth',.025),ken:()=>bip([[523,0,.14],[659,.13,.14],[784,.26,.14],[1047,.4,.5],[784,.4,.5]],'square',.035)};

 /* ---------- Mở, đóng ---------- */
 function mo(){if(D)return;N();const dlg=document.createElement('dialog');dlg.className='dua';
  dlg.innerHTML=`<canvas class="dua-cv" aria-hidden="true"></canvas><header class="dua-tren"><h2>Trường đua</h2><span class="dua-xu">${G.svg('coin')}<b></b></span><button type="button" class="dua-n" data-d="tich">Thành tích</button><button type="button" class="dua-n tron" data-d="ra" aria-label="Đóng">×</button></header>
  <section class="dua-sanh"></section><section class="dua-hud" hidden><div class="dua-thanh"><i class="dich"></i></div><ol class="dua-hang"></ol><p class="dua-binh" role="status"></p><button type="button" class="dua-tua" data-d="tua" aria-pressed="false">Tua nhanh</button></section><div class="dua-to" aria-live="assertive"></div><section class="dua-ket" hidden></section><section class="dua-phu" hidden></section>`;
  const cv=dlg.querySelector('canvas');D={S:G.S,dlg,cv,g:cv.getContext('2d'),pha:'sanh',may:{},R:[],K:[],xu:0,tin:null,T:0,cam:{x:0,y:0,k:1},hat:[],last:performance.now(),noiT:1,ds:null};
  dlg.addEventListener('cancel',e=>{e.preventDefault();ra()});dlg.addEventListener('close',dep);dlg.addEventListener('click',bam);addEventListener('resize',coMan);
  document.body.append(dlg);dlg.showModal();sanh();D.raf=requestAnimationFrame(khung)}
 function ra(){if(!D)return;const f=q('.dua-phu');if(!f.hidden)return dongPhu();if(D.pha==='dem'||D.pha==='chay')return ketQua();D.dlg.close()}
 function dep(){const d=D;if(!d)return;if((d.pha==='dem'||d.pha==='chay')&&!d.tra&&d.S===G.S)trao();cancelAnimationFrame(d.raf);removeEventListener('resize',coMan);hoReo(null);d.dlg.remove();D=null;if(d.tra&&d.S===G.S)veSan(d);G.save(true);G.ui()}
 const q=s=>D.dlg.querySelector(s);

 /* ---------- Sảnh ---------- */
 /** Chọn bé đua. ids: danh sách người chơi tự chọn. */
 function xep(ids){if(D.tam)for(const k of D.tam.keys())if(k[0]==='R')D.tam.delete(k);const L=G.pets.filter(p=>!ban(p)),n=G.pets.length>=7&&L.length>=5?5:3;let R=ids?ids.map(i=>L.find(p=>p.id===i)).filter(Boolean):[...L].sort(()=>Math.random()-.5).slice(0,n);if(R.length<3)R=[];
  const w=N().w;D.R=R.map((p,i)=>{const f=phongDo({id:p.id,s:p.s.s,fe:feelOf(p),thang:w[p.id]||0,run:G.PETS[p.id].run,may:D.may[p.id]??=rnd(-1,1)});return{p,id:p.id,i,f,m:mong(f),at:rnd(0,3),u:0,k:0,z:0,noi:null}});
  if(R.length){const t=tyLe(D.R.map(r=>r.f));D.R.forEach((r,i)=>{r.o=t.o[i];r.x=t.p[i]});D.le=t.le}
  D.K=R.length?G.pets.filter(p=>xem(p)&&!R.includes(p)).map(khan):[];D.tin=D.R.some(r=>r.id===D.tin)?D.tin:null;xepKhan()}
 /** Một khán giả chọn bé mình tin: thân ai tin người đó, cộng phong độ và tính nết. */
 function khan(p){const b=G.bonds(),id=p.id;let m=-9,r=D.R[0];for(const x of D.R){const v=b.hearts(id,x.id)*.9+(BONDS[keyOf(id,x.id)]?1:0)+x.f*(id==='agnes'?7:id==='goldship'?0:2.6)+(id==='koyuki'?x.o*.35:0)+rnd(0,1.7);if(v>m){m=v;r=x}}
  return{p,id,r,keo:1+(Math.random()*3|0),at:rnd(0,3),dir:0,act:'idle',noi:null}}
 function xepKhan(){if(!D.O)return;const n=D.K.length,h=n>11?2:1,a=Math.ceil(n/h),W=D.W*(D.doc?.82:.8);D.K.forEach((k,i)=>{const j=h>1&&i>=a?1:0,m=j?n-a:a,c=i-(j?a:0);k.x=D.W/2+(m>1?(c-(m-1)/2)*Math.min(82,W/(a-.5)):0)+(j?-1:h>1?1:0)*Math.min(20,W/a/4);k.y=D.HZ+(j?46:70)})}
 function sanh(){D.pha='sanh';D.dlg.dataset.pha='sanh';D.may={};D.tra=null;D.xu=Math.min(D.xu||0,toiDa(G.S.coins));D.cup=N().cup!==G.S.day;q('.dua-hud').hidden=q('.dua-ket').hidden=true;q('.dua-sanh').hidden=false;xep();hoReo(null);veSanh();coMan();
  const bd=baoDo(D.S.dua);if(bd){D.bao=bd+'.';veSanh()}}
 function veSanh(){const e=q('.dua-sanh'),max=toiDa(G.S.coins),v=vua(),cur=document.activeElement?.dataset;q('.dua-xu b').textContent=G.S.coins;
  if(!D.R.length){const n=G.pets.length;e.innerHTML=`<div class="dua-trong"><h3>Chưa đủ bé để đua</h3><p>${n<3?'Cần ít nhất 3 bé. Mở thêm hòm để có bạn đua nhé.':'Cần 3 bé đang rảnh và còn sức. Cho các bé ngủ hoặc ăn một chút rồi quay lại nhé.'}</p>${n>=3?`<div class="dua-ly">${G.pets.filter(p=>!G.hid(p.id)).map(p=>`<span><i class="mat" style="${G.face(p.id)}"></i>${ban(p)||'Sẵn sàng'}</span>`).join('')}</div>`:''}<button type="button" class="dua-di" data-d="ra">Để sau</button></div>`;return coMan()}
  const r=D.R.find(r=>r.id===D.tin);
  e.innerHTML=`<div class="dua-dau">${D.cup?`<p class="cup">${MIEN}<span><b>Cúp ngày</b> Đoán trúng được tặng thêm ${CUP} xu</span></p>`:'<p><b>Bé nào sẽ về nhất?</b></p>'}<button type="button" data-d="doi">Đổi danh sách</button><button type="button" data-d="chon">Tự chọn</button></div>${D.bao?`<p class="dua-bao">${D.bao}</p>`:''}
  <div class="dua-the" style="--n:${D.R.length}">${D.R.map(r=>{const K=D.K.filter(k=>k.r===r);return`<button type="button" data-be="${r.id}" aria-pressed="${r.id===D.tin}" aria-label="Số ${r.i+1}, ${G.name(r.id)}, phong độ ${r.m} trên 5, tỉ lệ ăn ${so(r.o)}, ${K.length} bé tin" style="--m:${MAU[r.i]}">${huy(r.i)}<i class="mat" style="${G.face(r.id)}"></i>${r.id===v?`<span class="vua" title="Vua tốc độ">${MIEN}</span>`:''}<strong>${ten(r.id)}</strong>${mongHtml(r.m)}<span class="an">×${so(r.o)}</span><span class="fan">${K.length?`<span class="bay">${K.slice(0,4).map(k=>`<i style="${G.face(k.id)}"></i>`).join('')}</span>${K.length} bé tin`:'Chưa ai tin'}</span></button>`}).join('')}</div>
  <div class="dua-dat"><div class="dua-xus" role="group" aria-label="Số xu cược"><button type="button" data-xu="0" aria-pressed="${!D.xu}">Chỉ xem</button>${CUOC.map(x=>`<button type="button" data-xu="${x}" aria-pressed="${D.xu===x}" ${x>max?'disabled':''}>${G.svg('coin')}${x}</button>`).join('')}</div>
  <p class="dua-loi">${loiSanh(r,max)}</p><button type="button" class="dua-di" data-d="chay" ${D.xu&&!r?'disabled':''}>${D.xu?'Cược và đua':'Bắt đầu đua'}</button></div>`;
  if(cur&&(cur.be||cur.xu||cur.d))[...e.querySelectorAll('button:enabled')].find(b=>b.dataset.be===cur.be&&b.dataset.xu===cur.xu&&b.dataset.d===cur.d)?.focus({preventScroll:true});coMan()}
 const loiSanh=(r,max)=>D.xu?r?`${ten(r.id)} về nhất thì bạn nhận <b>${Math.round(D.xu*r.o)} xu</b>.`:'Chạm vào bé bạn tin sẽ về nhất.':r?`Bạn cổ vũ cho <b>${ten(r.id)}</b>${D.cup?`, trúng được ${CUP} xu`:''}.`:max?`Chọn một bé rồi chọn số xu. Cược được tới ${max} xu.`:'Có từ 40 xu là cược được. Giờ cứ chọn bé để cổ vũ nhé.';

 /* ---------- Bảng phụ: tự chọn, thành tích ---------- */
 function dongPhu(){const f=q('.dua-phu');f.hidden=true;f.innerHTML='';D.ds=null}
 function moChon(){D.ds??=D.R.map(r=>r.id);const f=q('.dua-phu'),n=D.ds.length;f.hidden=false;const y=f.querySelector('.cuon')?.scrollTop||0;
  f.innerHTML=`<div class="hop"><h3>Chọn 3 đến 5 bé vào đua</h3><div class="cuon dua-chon">${G.pets.filter(p=>!G.hid(p.id)).map(p=>{const b=ban(p);return`<button type="button" data-ch="${p.id}" aria-pressed="${D.ds.includes(p.id)}" ${b?'disabled':''}><i class="mat" style="${G.face(p.id)}"></i><strong>${ten(p.id)}</strong><small>${b||'Sức '+Math.round(p.s.s[3])+'%'}</small></button>`}).join('')}</div><div class="nut"><button type="button" class="dua-di" data-d="xongchon" ${n<3?'disabled':''}>${n<3?`Chọn thêm ${3-n} bé`:`Cho ${n} bé vào đua`}</button><button type="button" class="phu" data-d="dongphu">Thôi</button></div></div>`;f.querySelector('.cuon').scrollTop=y}
 function moTich(){const d=N(),v=vua(),f=q('.dua-phu'),L=Object.keys(d.s).filter(i=>G.PETS[i]).sort((a,b)=>(d.w[b]||0)-(d.w[a]||0)||d.s[a]-d.s[b]).slice(0,30);f.hidden=false;
  f.innerHTML=`<div class="hop"><h3>Thành tích</h3><div class="cuon">${v?`<div class="dua-vua"><i class="mat" style="${G.face(v)}"></i><p><small>${MIEN}Vua tốc độ</small><strong>${G.name(v)}</strong><br>Về nhất ${d.w[v]} trận</p></div>`:`<p>Bé đầu tiên về nhất 3 trận sẽ thành <b>Vua tốc độ</b>.</p>`}
  <ul class="dua-tk"><li><b>${d.n}</b>trận đã đua</li><li><b>${d.trung}/${d.dat}</b>lần cược trúng</li><li><b>${d.loi?'+'+d.loi.x:0}</b>${d.loi?`xu, lời nhất nhờ ${ten(d.loi.id)}`:'xu, lần lời nhất'}</li></ul>
  ${L.length?`<ol class="dua-bang">${L.map(i=>`<li><i class="mat" style="${G.face(i)}"></i><strong>${ten(i)}</strong><span>Nhất ${d.w[i]||0}/${d.s[i]} trận${d.cups[i]?`, ${d.cups[i]} cúp`:''}</span></li>`).join('')}</ol>`:'<p>Chưa có trận nào. Đua thử một trận nhé!</p>'}</div><div class="nut"><button type="button" class="dua-di" data-d="dongphu">Đóng</button></div></div>`}

 /* ---------- Bấm nút ---------- */
 function bam(e){const b=e.target.closest('button');if(!b||!D)return;const d=b.dataset;
  if(d.be){D.tin=D.tin===d.be&&!D.xu?null:d.be;G.SFX.pat();if(D.tin)G.voice(d.be,'tap',true,true);return veSanh()}
  if('xu'in d){D.xu=+d.xu;d.xu>0?G.SFX.coin():G.SFX.pat();return veSanh()}
  if(d.ch){const i=D.ds.indexOf(d.ch);if(i>=0)D.ds.splice(i,1);else if(D.ds.length<5)D.ds.push(d.ch);else return G.SFX.no();G.SFX.pat();return moChon()}
  const f={ra,tich:moTich,doi(){D.bao='';xep();veSanh()},chon:moChon,dongphu:dongPhu,xongchon(){const L=D.ds;dongPhu();D.bao='';xep(L);veSanh()},chay:batDau,tua(){D.tua=!D.tua;b.setAttribute('aria-pressed',D.tua);b.textContent=D.tua?'Chạy thường':'Tua nhanh'},tiep:sanh,ve(){D.dlg.close()}}[d.d];if(f){if(d.d!=='chay')G.SFX.pat();f()}}

 /* ---------- Vào đua ---------- */
 function batDau(){const S=G.S,xu=D.xu,n=N();if(D.R.some(r=>!G.pets.includes(r.p)||ban(r.p))){D.bao='Có bé vừa bận mất rồi, danh sách đã đổi.';xep();return veSanh()}
  if(xu&&(!D.tin||xu>toiDa(S.coins)))return veSanh();S.coins-=xu;n.do={b:xu,cup:D.cup?1:0};if(D.cup)n.cup=S.day;D.bao='';
  D.kq=thuTu(D.R.map(r=>r.x));let t=rnd(20.5,22.5);D.kq.forEach((i,h)=>{if(h)t+=h===1?rnd(.14,.8):rnd(.28,.95);const r=D.R[i];r.hang=h;r.t=t});n.do.tra=traCho(D.R[D.kq[0]]).tong;dungDuong();
  G.save(true);G.ui();q('.dua-xu b').textContent=S.coins;D.pha='dem';D.dlg.dataset.pha='chay';D.t=-3.2;D.tua=false;D.demN=null;D.bl=0;D.dau=null;D.moc={};D.vo=0;D.hat=[];q('.dua-sanh').hidden=true;q('.dua-hud').hidden=false;const b=q('.dua-tua');b.setAttribute('aria-pressed',false);b.textContent='Tua nhanh';
  q('.dua-thanh').innerHTML='<i class="dich"></i>'+D.R.map(r=>`<i class="mat${r.id===D.tin?' toi':''}" data-i="${r.i}" style="${G.face(r.id)};outline-color:${MAU[r.i]}"></i>`).join('');D.thu='';hangHtml();binh(D.cup?'Trận Cúp ngày sắp bắt đầu!':'Các bé vào vạch xuất phát!',1);
  for(const k of D.K){k.act='idle';k.noi=null}coMan();b.focus({preventScroll:true});const v=D.R.find(r=>r.id===D.tin)||pick(D.R);G.voice(v.id,'run',true,true)}
 /** Dựng đường chạy: mọi đoạn nhanh chậm, trò vui đều trả về 0 ở vạch đích nên không đổi kết quả. */
 function dungDuong(){const L=[...D.R].map(r=>({r,v:Math.random()*(['goldship','doto','calstone','lappland'].includes(r.id)?1.7:1)})).sort((a,b)=>b.v-a.v).slice(0,D.R.length>3?3:2).map(o=>o.r),moc=[.2,.4,.52].sort(()=>Math.random()-.5);for(const r of D.R)r.cach=[0];
  // Ba chặng, mỗi chặng xếp lại thứ tự và giãn cách đều nhau, để có vượt nhau mà không bé nào che mất bé nào
  for(let j=0;j<3;j++)[...D.R].map(r=>({r,v:Math.random()*1.5+(({dau:[1.2,.7,0],cuoi:[-1.2,-1,-.4]})[KIEU[r.id]?.[0]]?.[j]||0)})).sort((a,b)=>b.v-a.v).forEach((o,i)=>o.r.cach.push(((D.R.length-1)/2-i)*.023));for(const r of D.R)r.cach.push(0);
  for(const r of D.R){const k=KIEU[r.id]||['giua','but','Tới đây!',`${ten(r.id)} tăng tốc!`];r.kieu=k;r.a=[rnd(.002,.005),rnd(.001,.004)];r.b=[2+(Math.random()*2|0),4+(Math.random()*2|0)];r.s=[Math.random()<.5?1:-1,Math.random()<.5?1:-1];r.tro=null;r.lan=(r.i-(D.R.length-1)/2)/((D.R.length-1)/2)*.7;r.ph=rnd(0,6);r.max=0;r.xong=false;r.noi=null;r.at=rnd(0,1);
   if(L.includes(r))r.tro={k:k[1],a:k[1]==='thang'?.585:k[1]==='but'&&k[0]==='cuoi'?.7:moc.pop()+rnd(-.03,.03),b:0,moi:true};if(r.tro)r.tro.b=r.tro.a+({vap:.09,but:.2,thang:.12,bay:.26,hat:.16,treu:.13,cham:.12}[r.tro.k]||.12)}}
 function tienDo(r,t){const x=t/r.t;if(x<=0)return 0;if(x>=1)return 1+(1-Math.exp(-(t-r.t)*.8))/.8/r.t;const f=r.tro;
  let u=x+r.s[0]*r.a[0]*Math.sin(Math.PI*r.b[0]*x)+r.s[1]*r.a[1]*Math.sin(Math.PI*r.b[1]*x);{let i=0;while(i<3&&x>MOC[i+1])i++;u+=r.cach[i]+(r.cach[i+1]-r.cach[i])*em(MOC[i],MOC[i+1],x)}
  if(f){const y=x-f.a;if(f.k==='but')u+=f.a>.65?-.014*em(0,.3,x)*(1-em(.7,.98,x)):.03*em(0,.12,y)*(1-em(.2,1-f.a,y));else if(f.k==='vap')u-=.03*em(0,.05,y)*(1-em(.09,.36,y));else if(f.k==='cham')u-=.026*em(0,.09,y)*(1-em(.12,.4,y));else if(f.k==='thang')u-=.02*em(0,.1,y)*(1-em(.12,.38,y));else if(f.k==='bay')u+=.022*em(0,.12,y)*(1-em(.2,.46,y));else if(f.k==='treu')u+=.016*em(-.06,0,y)*(1-em(.03,.2,y))-.008*em(.05,.12,y)*(1-em(.14,.36,y))}
  return r.max=Math.max(r.max,Math.min(u,.9995))}

 /* ---------- Bố cục và máy quay ---------- */
 const nar=()=>D.doc;
 function coMan(){if(!D)return;const w=D.dlg.clientWidth,h=D.dlg.clientHeight,d=Math.min(2,devicePixelRatio||1),doc=h>w*1.05,thap=h<480;if(!w||!h)return;D.cv.width=w*d;D.cv.height=h*d;Object.assign(D,{w,h,d,doc,thap});
  const hud=doc?q('.dua-hud').offsetHeight&&D.dlg.dataset.pha==='chay'?170:170:0;D.vh=h-hud;D.z=doc?cl(w/500,.62,1.2):thap?cl(h/530,.6,.95):cl(Math.min(w/900,h/600),.6,1.7);const z=D.z,W=Math.round(doc?(it?w/z:Math.max(820,w/z)):thap?w/z:w/z),H=Math.round(D.vh/z);
  if(D.W!==W||D.H!==H||!D.nen||D.nd!==d){D.W=W;D.H=H;D.nd=d;D.tam=null;D.HZ=cl(H*.27,150,240);const E={W,H,HZ:D.HZ,nar:W<760};D.O=track.layout(E);D.vat=track.objects(D.O).filter(o=>o.y!==D.O.podium.y);D.podium=D.O.podium;const k=D.nk=Math.min(z*1.3*d,3400/W);D.nen=document.createElement('canvas');D.nen.width=W*k;D.nen.height=H*k;const g=D.nen.getContext('2d');g.scale(k,k);track.paint(g,{...E,O:D.O});cung();xepKhan()}
  mayQuay(1,true)}
 /** Bảng độ dài cung để các bé chạy đều chân trên hình bầu dục. Xuất phát ở vạch trái, về đích ở cổng phải: một vòng rưỡi. */
 function cung(){const o=D.O.lane,n=600,A=[0];for(let i=1;i<=n;i++){const a=Math.PI*(1+4*(i-1)/n),b=Math.PI*(1+4*i/n);A.push(A[i-1]+Math.hypot((Math.cos(b)-Math.cos(a))*o.rx,(Math.sin(b)-Math.sin(a))*o.ry))}D.A=A;D.dai=A[450]}
 function goc(s){const A=D.A;let a=0,b=600;while(b-a>1){const m=(a+b)>>1;A[m]<=s?a=m:b=m}return Math.PI*(1+4*(a+cl((s-A[a])/(A[b]-A[a]||1)))/600)}
 const cho=(a,k)=>[D.O.lane.x+Math.cos(a)*(D.O.lane.rx+46*k),D.O.lane.y+Math.sin(a)*(D.O.lane.ry+30*k)];
 function mayQuay(dt,nhay){const c=D.cam,{w,W,H,HZ,z}=D;let x,y,k,cy=D.vh/2,cx=w/2;
  if(D.pha==='sanh'){const top=q('.dua-sanh').offsetTop||D.h*.4;k=Math.min(z,w/(W*(D.doc?.88:.84)));if(!D.doc)k=Math.max(k,w/W);x=W/2;y=HZ+84-(top-cy)/k;Object.assign(c,{x,y,k,cx,cy});return}
  if(D.pha==='ket'){const p=D.podium,B=q('.dua-ket').firstElementChild,ngang=!D.doc;k=z*(ngang?1.18:1);if(ngang){cx=(w-(B?.offsetWidth||360)-20)/2;cy=D.h*.5;k=Math.max(k,(w-cx)/(W/2)+.01);x=p.x;y=p.y-(D.thap?62:70)}else{const t=B?.offsetTop||D.h*.55;k=Math.min(z*1.05,w/430);cy=(60+t)/2;x=p.x;y=p.y-66}nhay=nhay||it}
  else{const s=it?1:D.pha==='dem'?1.12:1+.12*em(1,4,D.t)+.22*em(.8,.93,D.dan||0);k=z*s;const L=[...D.R].sort((a,b)=>b.u-a.u),A=L.slice(0,Math.max(2,L.length-1));x=A.reduce((a,r)=>a+(r.x0||0),0)/A.length;y=A.reduce((a,r)=>a+(r.y0||0),0)/A.length-46;if((D.dan||0)>.86){const f=em(.86,.95,D.dan);x+=(D.O.gate.x-x)*f*.75;y+=(D.O.gate.y-60-y)*f*.7}if(it&&!D.doc){x=W/2;y=H/2}
   const hx=w/2/k,hy=D.vh/2/k;x=hx*2>=W?W/2:cl(x,hx,W-hx);y=hy*2>=H?H/2:cl(y,hy,H-hy)}
  const f=nhay?1:1-Math.exp(-dt*3.2);if(!c.cx)Object.assign(c,{cx,cy});for(const[n,v]of Object.entries({x,y,k,cx,cy}))c[n]+=(v-c[n])*f}

 /* ---------- Vòng lặp ---------- */
 function khung(n){if(!D)return;D.raf=requestAnimationFrame(khung);if(D.S!==G.S){D.pha='bo';return D.dlg.close()}
  let dt=Math.min(.05,(n-D.last)/1000||0);D.last=n;D.T+=dt;const that=dt;if((D.pha==='chay'||D.pha==='dem')&&D.tua)dt*=4;else if(D.pha==='chay'&&!it&&D.dan>.965&&D.sat&&!D.R[D.kq[0]].xong)dt*=.45;
  if(D.pha==='dem'||D.pha==='chay')chay(dt);if(!D)return;khanGia(that);for(const h of D.hat){h.l-=that;h.x+=h.u*that;h.y+=h.v*that;h.v+=(h.g||0)*that}D.hat=D.hat.filter(h=>h.l>0);mayQuay(that);chuanBi();ve()}
 function binh(s,ep){if(!ep&&D.bl>D.T)return false;q('.dua-binh').textContent=s;D.bl=D.T+(D.tua?.8:2.3);return true}
 function to(s){const e=q('.dua-to');e.textContent=s;if(s&&!it){e.style.animation='none';void e.offsetWidth;e.style.animation=''}}
 function hangHtml(){const L=[...D.R].sort((a,b)=>a.xong&&b.xong?a.hang-b.hang:b.u-a.u),s=L.map(r=>r.i).join();if(s===D.thu)return L;D.thu=s;q('.dua-hang').innerHTML=L.map((r,i)=>`<li class="${r.id===D.tin?'toi':''}"><em>${i+1}</em>${huy(r.i)}<span>${ten(r.id)}</span></li>`).join('');return L}
 function chay(dt){D.t+=dt;const t=D.t;
  if(D.pha==='dem'){const s=t<-2.4?'':t<-1.6?'3':t<-.8?'2':t<0?'1':'Chạy!';if(s!==D.demN){D.demN=s;to(s);if(s)s==='Chạy!'?KEU.chay():KEU.dem()}for(const r of D.R){r.at+=dt;datCho(r,0,dt)}if(t<0)return;D.pha='chay';binh('Xuất phát! Cả đoàn lao lên!',1)}
  if(t>.8&&D.demN&&(D.demN!=='x'||t>D.t0+1.4)){D.demN='';to('')}
  for(const r of D.R){r.at+=dt;const u=tienDo(r,t);r.v=(u-r.u)*D.dai/Math.max(dt,.001);r.u=u;datCho(r,t,dt);const f=r.tro,x=t/r.t;r.dang=f&&x>f.a&&x<f.b&&!r.xong;
   if(r.dang&&f.moi){f.moi=false;r.noi={s:r.kieu[2],t:2.4};binh(r.kieu[3],1);if(f.k==='vap')KEU.vap();else if(f.k==='but'){KEU.but();G.voice(r.id,'run',false,true)}}
   if(r.noi&&(r.noi.t-=dt)<=0)r.noi=null;if(!r.xong&&t>=r.t){r.xong=true;veDich(r)}
   if(!it&&!r.xong&&Math.random()<dt*(r.dang&&f.k==='but'?34:7))D.hat.push({x:r.x0+rnd(-10,10),y:r.y0-rnd(0,r.dang&&f.k==='but'?40:4),u:-r.dx*rnd(20,70),v:rnd(-40,-8),l:.5,r:rnd(2.5,6),c:r.dang&&f.k==='but'?pick(['#ff8a2b','#ffc93c','#fff3bd']):'#e9b08f'})
   if(!it&&r.dang&&f.k==='hat'&&Math.random()<dt*5)D.hat.push({x:r.x0+rnd(-20,20),y:r.y0-100,u:rnd(-14,14),v:-46,l:1,n:'♪',c:'#fff'})}
  const L=hangHtml(),a=L[0];D.dan=a.u;for(const e of D.dlg.querySelectorAll('.dua-thanh .mat')){const r=D.R[e.dataset.i],h=L.indexOf(r);e.style.left=cl(r.u)*100+'%';e.style.zIndex=9-h}
  D.sat=Math.abs(D.R[D.kq[0]].t-D.R[D.kq[1]].t)<.42;const moc=(k,c,f)=>{if(!D.moc[k]&&c&&f()!==false)D.moc[k]=1};
  if(D.dau!==a&&D.dan>.06&&!a.xong){if(D.dau==null?binh(`${ten(a.id)} dẫn đầu!`):binh(pick([`${ten(a.id)} vượt lên dẫn đầu!`,`Đổi ngôi! ${ten(a.id)} lên nhất!`,`${ten(a.id)} qua mặt ${ten(D.dau.id)} rồi!`])))D.dau=a}
  moc('nua',D.dan>.5,()=>binh(`Nửa đường rồi, ${ten(a.id)} trước ${ten(L[1].id)}.`));moc('cuoi',D.dan>.8,()=>{for(const r of D.R)if(r.kieu[0]==='cuoi'&&r.hang<2&&r.u<a.u-.002&&!r.noi)r.noi={s:'Giờ mới tới lúc!',t:1.6};return binh('Khúc cuối rồi! Ai cũng dốc hết sức!')});moc('sat',D.dan>.93&&D.sat,()=>binh(`Sát nút quá! ${ten(L[0].id)} hay ${ten(L[1].id)} đây?`,1));
  hoReo(cl(.12+.88*em(.6,1,D.dan)));if((D.vo-=dt)<0&&!D.R[D.kq[0]].xong){D.vo=D.tua?.2:.115;if(!D.tua||Math.random()<.5)KEU.vo()}
  const cuoi=D.R[D.kq[D.kq.length-1]];if(t>cuoi.t+(D.tua?1:1.5))ketQua()}
 function veDich(r){if(r.hang===0){binh(`${ten(r.id)} về nhất!`,1);D.bl+=1;to(`${ten(r.id)} về nhất!`);D.demN='x';D.t0=D.t;KEU.ken();G.voice(r.id,'joy',true,true);r.noi={s:'Mình thắng rồi!',t:3};if(!it)for(let i=0;i<46;i++)D.hat.push({x:D.O.gate.x+rnd(-70,70),y:D.O.gate.y-rnd(120,190),u:rnd(-120,120),v:rnd(-160,30),g:210,l:rnd(1,2),r:4,c:pick([...MAU,'#fff']),v4:1})}else if(r.hang<3)binh(`${ten(r.id)} về hạng ${['','nhì','ba'][r.hang]}.`)}
 /** Đặt bé lên đường chạy, tính hướng nhìn. */
 function datCho(r,t,dt){const a=goc(r.u*D.dai),f=r.tro,x=t>0?t/r.t:0;let k=r.lan*(1-.35*em(.02,.15,r.u))+Math.sin(x*13+r.ph)*.09*em(0,.1,x);r.z=0;r.xoay=0;
  if(f&&x>0&&x<1){const y=x-f.a;if(f.k==='thang')k+=(1.5-k)*em(0,.05,y)*(1-em(.065,.13,y));if(f.k==='bay')r.z=(34+Math.sin(D.T*5)*(it?0:4))*em(0,.05,y)*(1-em(.2,.26,y));if(f.k==='vap'){const v=em(0,.018,y)*(1-em(.05,.08,y));r.xoay=v*1.15;r.z=0}}
  const p=cho(a,k),b=cho(a+.02,k),d=Math.hypot(b[0]-p[0],b[1]-p[1])||1;r.x0=p[0];r.y0=p[1];r.dx=(b[0]-p[0])/d;r.dy=(b[1]-p[1])/d}
 function khanGia(dt){const dua=D.pha==='chay';for(const k of D.K){k.at+=dt;if(k.noi&&(k.noi.t-=dt)<=0)k.noi=null;if(dua)k.act=D.dan>.72||k.r===D.dau?'happy':'idle'}
  if((D.noiT-=dt)<0&&D.K.length&&D.pha!=='dem'){D.noiT=D.pha==='sanh'?1.5:D.pha==='ket'?1.1:1.7;const L=D.K.filter(k=>!k.noi&&(D.doc?Math.abs(k.x-D.cam.x)<D.w/D.cam.k/2-60:1)),k=L.length&&pick(L);if(k)k.noi={s:D.pha==='ket'?pick(k.r.hang===0?VUI:XIU):pick(dua?HO:TIN[k.id]||['Mình tin {n}!']).replaceAll('{n}',ten(k.r.id)),t:D.pha==='sanh'?3.2:2.2}}}

 /* ---------- Kết quả ---------- */
 /** Số xu nhận được khi bé r về nhất: tiền cược trúng và quà Cúp ngày. */
 function traCho(r){const trung=D.tin===r.id,tra=trung&&D.xu?Math.round(D.xu*r.o):0,cup=trung&&D.cup?CUP:0;return{trung,tra,cup,tong:tra+cup}}
 /** Trả xu, ghi thành tích, đổi tâm trạng các bé. Chỉ chạy một lần mỗi trận. */
 function trao(){if(D.tra)return;const S=G.S,n=N(),r=D.R[D.kq[0]],xu=D.xu,{trung,tra,cup}=traCho(r);D.tra={r,trung,xu,tra,cup};n.do=null;S.coins+=tra+cup;n.n++;G.cap?.them(5,'dua');if(xu){n.dat++;if(trung){n.trung++;if(!n.loi||tra-xu>n.loi.x){n.loi={x:tra-xu,id:r.id,n:S.day};D.tra.kl=true}}}
  const cu=vua();for(const x of D.R){n.s[x.id]=(n.s[x.id]||0)+1;if(x===r){n.w[x.id]=(n.w[x.id]||0)+1;if(D.cup)n.cups[x.id]=(n.cups[x.id]||0)+1}const p=x.p;if(!G.pets.includes(p))continue;G.gain(p,2,x===r?18:9);G.gain(p,0,-6);G.gain(p,3,-14);G.cheer(p,x===r?14:5);G.noiTai?.[x===r?'trung':'hut']?.(p);G.love(p,x===r?4:x.id===D.tin?3:1)}
  const v=vua();if(v!==cu)D.tra.vua=v;
  for(const k of D.K){if(!G.pets.includes(k.p))continue;const w=k.r===r,key=keyOf(k.id,k.r.id);S.fr[key]=G.bonds().pts(k.id,k.r.id)+(w?4:2);if(w){G.gain(k.p,2,8);G.cheer(k.p,9)}else{annoy(k.p,14);k.p.feT=4}}
  G.save(true);G.ui()}
 function ketQua(){trao();const T=D.tra,L=D.kq.map(i=>D.R[i]);D.pha='ket';D.dlg.dataset.pha='ket';to('');hoReo(null);D.hat=[];D.R.forEach(r=>{r.noi=null;r.u=1});D.noiT=.3;for(const k of D.K){k.noi=null;k.act=k.r===T.r?'happy':'idle'}
  q('.dua-hud').hidden=true;q('.dua-xu b').textContent=G.S.coins;const e=q('.dua-ket'),trung=D.K.filter(k=>k.r===T.r),keo=D.K.reduce((a,k)=>a+k.keo,0);e.hidden=false;
  const tin=T.xu?T.trung?`<h3 class="an">Bạn trúng ${T.tra} xu!</h3><p>Cược ${T.xu} xu, tỉ lệ ×${so(T.r.o)}, lời ${T.tra-T.xu} xu${T.kl?', <b>kỷ lục mới</b>':''}.</p>`:`<h3>Tiếc quá!</h3><p>Bạn cược ${T.xu} xu cho ${ten(D.tin)}. Bé về hạng ${D.R.find(r=>r.id===D.tin).hang+1}.</p>`:D.tin?T.trung?`<h3 class="an">Bạn đoán đúng rồi!</h3><p>${ten(T.r.id)} nghe thấy bạn cổ vũ đó.</p>`:`<h3>${ten(T.r.id)} về nhất!</h3><p>${ten(D.tin)} về hạng ${D.R.find(r=>r.id===D.tin).hang+1}, vẫn cảm ơn bạn đã cổ vũ.</p>`:`<h3>${ten(T.r.id)} về nhất!</h3><p>Trận sau thử chọn một bé để cổ vũ nhé.</p>`;
  e.innerHTML=`<div class="hop">${tin}${T.cup?`<p class="cup">${MIEN}<span>Cúp ngày: tặng thêm <b>${T.cup} xu</b></span></p>`:''}${T.vua?`<p class="cup">${MIEN}<span><b>${ten(T.vua)}</b> là Vua tốc độ mới!</span></p>`:''}
  <ol class="dua-ve">${L.map((r,i)=>`<li class="${r.id===D.tin?'toi':''}"><em>${i+1}</em><i class="mat" style="${G.face(r.id)}"></i><strong>${ten(r.id)}</strong><span>${i?'+'+(r.t-L[0].t).toFixed(2).replace('.',',')+' giây':r.t.toFixed(2).replace('.',',')+' giây'}</span></li>`).join('')}</ol>
  ${D.K.length?`<p class="nho">${trung.length?`<span class="bay">${trung.slice(0,6).map(k=>`<i style="${G.face(k.id)}"></i>`).join('')}</span> ${trung.length} bé đoán trúng, chia ${keo} viên kẹo.`:`Không bé nào đoán trúng. ${keo} viên kẹo để dành trận sau.`}</p>`:''}<div class="nut"><button type="button" class="dua-di" data-d="tiep">Đua tiếp</button><button type="button" class="phu" data-d="ve">Nghỉ đua</button></div></div>`;
  coMan();if(T.trung&&(T.xu||T.cup)){G.SFX.up();if(!it)celebrate()}else G.SFX.pat();e.querySelector('.dua-di').focus({preventScroll:true})}
 /** Đóng bảng xong thì các bé vừa đua có mặt thật ở trường đua, quanh bục. */
 function veSan(d){const o=G.OM.track?.podium;if(!o)return;d.kq.forEach((i,h)=>{const r=d.R[i],p=r.p;if(!G.pets.includes(p)||['resto','market'].includes(p.s.m)||['sleep','grab'].includes(p.st)||p.outing||p.sk||p.s.c)return;G.leaveJob(p);p.s.m='track';p.since=0;p.then=null;p.z=p.vz=0;G.setXY(p.s,o.x+[0,-74,74,-150,150][h],o.y+34+(h?8:16));G.go(p,'happy',h?2.5:4);if(!h)G.talk(p,'Mình về nhất nè!')});
  for(const k of d.K)if(k.p.s.m==='track'&&Math.random()<.5)G.talk(k.p,pick(k.r.hang===0?VUI:XIU))}

 /* ---------- Khung hình cắt sẵn ---------- */
 // Vẽ thẳng 25 tấm hình lớn mỗi khung thì trình duyệt giải nén lại liên tục, chỉ còn 1 hình/giây. Nên cắt sẵn đúng động tác cần, đúng cỡ, mỗi khung hình cắt một bé.
 const BO={K:['idle','happy'],R:['idle','runL','runR','walkU','walkD','happy','smile']};
 function catHinh(id,loai,h){const im=G.load(id);if(!im?.naturalWidth)return false;const s=G.SPR[id],q=Math.min(1,h/150*D.z*D.d*(loai==='R'?1.25:1)),w=Math.ceil(s.w*q)+2,H=Math.ceil(s.h*q)+2,L={};let n=0;
  for(const k of BO[loai]){const a=s.a[k]||s.a.idle,b=a[1]>12&&!/run|walk/.test(k)?2:1,m=Math.ceil(a[1]/b);L[k]={o:n,m,dur:Math.min(a[2],a[1]*.14),b,n:a[1]};n+=m}
  const c=Math.max(1,Math.min(n,Math.floor(2040/w))),e=document.createElement('canvas');e.width=c*w;e.height=Math.ceil(n/c)*H;const g=e.getContext('2d');
  for(const k in L){const o=L[k];for(let i=0;i<o.m;i++){const j=o.o+i;g.save();g.translate(j%c*w+1+s.cx*q,(j/c|0)*H+1+s.foot*q);G.sprite(g,id,k,(i*o.b+.5)/o.n*o.dur,150*q);g.restore()}}return{e,L,c,w,H,q}}
 function chuanBi(){const L=D.tam??=new Map;for(const[ds,k,h]of[[D.R,'R',122],[D.K,'K',KH()]])for(const o of ds){const key=k+o.id;if(L.has(key))continue;const a=catHinh(o.id,k,h);if(a){L.set(key,a);return}}}
 const KH=()=>D.doc?92:84;
 /** Vẽ bé từ hình cắt sẵn, chân ở gốc toạ độ. */
 function hinh(g,loai,id,k,at,h){const a=D.tam?.get(loai+id);if(!a)return;const o=a.L[k]||a.L.idle,j=o.o+Math.floor((it&&k==='idle'?0:at)/o.dur*o.m)%o.m,s=G.SPR[id],f=h/150,x=j%a.c*a.w,y=(j/a.c|0)*a.H,p=f/a.q;g.drawImage(a.e,x,y,a.w,a.H,-s.cx*f-p,-s.foot*f-p,a.w*p,a.H*p)}

 /* ---------- Vẽ ---------- */
 const ell=(g,x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()},rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 const chu=(g,s,x,y,z,f)=>{g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=f;g.fillText(s,x,y)};
 const dau=(id,h)=>{const s=G.SPR[id];return(s.foot-s.top)*h/150};
 /** Bong bóng lời nói, nép trong màn hình. (x,y) theo px màn hình. */
 function noi(g,x,y,s,w,tren=40){g.font=`700 14px ${FONT}`;const b=g.measureText(s).width+20,a=cl(x,b/2+6,Math.max(b/2+6,w-b/2-6));y=Math.max(y,tren);g.fillStyle='#fff';g.strokeStyle='#14381f';g.lineWidth=2;g.beginPath();g.roundRect(a-b/2,y-34,b,26,12);g.fill();g.stroke();g.beginPath();g.moveTo(x-5,y-9);g.lineTo(x,y-1);g.lineTo(x+5,y-9);g.fill();chu(g,s,a,y-20,14,'#14381f')}
 function buc(g){const{x,y}=D.podium,b=(a,h,f,l,s,w=88)=>{rr(g,x+a-w/2,y-h,w,h+3,3,f);g.fillStyle='#00000016';g.fillRect(x+a+w/2-14,y-h,14,h+3);rr(g,x+a-w/2-3,y-h-6,w+6,10,4,l);chu(g,s,x+a,y-h/2+4,h>40?30:22,'#fff')};ell(g,x,y+4,150,14,'#2f6b2a55');b(-90,36,'#8fa2b5','#dfe6ee','2');b(90,26,'#c9834a','#eab482','3');b(0,56,'#f0ab22','#ffe173','1')}
 function cup(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle='#e0a020';g.lineWidth=3.5;for(const s of[-1,1]){g.beginPath();g.ellipse(s*13,-22,6,7,0,0,TAU);g.stroke()}rr(g,-9,0,18,7,2,'#6d3f1b');rr(g,-2.5,-8,5,9,1,'#e0a020');g.fillStyle='#ffc93c';g.beginPath();g.moveTo(-14,-34);g.lineTo(14,-34);g.quadraticCurveTo(13,-8,0,-6);g.quadraticCurveTo(-13,-8,-14,-34);g.fill();ell(g,0,-34,14,3.5,'#ffe98f');g.restore()}
 function veBe(g,r){const h=122,t=D.t||0,chay=D.pha==='chay'&&(!r.xong||t-r.t<1),lac=r.dang&&r.tro.k==='treu',ngang=Math.abs(r.dx)>Math.abs(r.dy)*.7,k=D.pha==='dem'?'idle':!chay?r.hang<3?'happy':'smile':lac?'happy':ngang?(r.dx<0?'runL':'runR'):r.dy<0?'walkU':'walkD';
  if(r.id===D.tin){g.strokeStyle='#ffc93c';g.lineWidth=5;g.beginPath();g.ellipse(r.x0,r.y0,38,13,0,0,TAU);g.stroke()}ell(g,r.x0,r.y0,28,8,'#5a231455');
  g.save();g.translate(r.x0,r.y0-r.z);if(r.z>4){g.save();g.rotate(r.dx<0?.1:-.1);const s=r.dx<0?-1:1;rr(g,-46,-20,92,6,3,'#8a5a2f');g.fillStyle='#d9a55a';g.beginPath();g.moveTo(-s*40,-17);g.lineTo(-s*74,-30);g.lineTo(-s*74,-4);g.fill();g.restore()}
  if(r.xoay)g.rotate((r.dx<0?-1:1)*r.xoay);if(r.dang&&r.id==='agnes'){g.shadowColor='#5dff8a';g.shadowBlur=22}const an=G.SPR[r.id].a[k]||[0,2],one=an[1]<2&&!it?Math.abs(Math.sin(r.at*14))*7:0;g.translate(0,-one);hinh(g,'R',r.id,k,r.at*(chay&&!ngang?2:1),h);g.restore();
  const y=r.y0-r.z-dau(r.id,h)*(r.xoay?1-.5*Math.min(1,r.xoay):1)-14;ell(g,r.x0,y,12.5,12.5,'#fff');ell(g,r.x0,y,10.5,10.5,MAU[r.i]);chu(g,r.i+1,r.x0,y+1,15,CHU[r.i]);if(r.id===D.tin){g.fillStyle='#ffc93c';g.strokeStyle='#14381f';g.lineWidth=2;const b=y-20+(it?0:Math.sin(D.T*6)*3);g.beginPath();g.moveTo(r.x0-11,b-10);g.lineTo(r.x0+11,b-10);g.lineTo(r.x0,b+4);g.closePath();g.fill();g.stroke()}r.hy=y-(r.id===D.tin?34:14)}
 function veKhan(g,k){const h=KH();ell(g,k.x,k.y,20,5,'#1f5a2a55');g.save();g.translate(k.x,k.y);hinh(g,'K',k.id,k.act,k.at,h);g.restore();
  const s=k.act==='happy'&&!it?Math.sin(D.T*9+k.x)*.22:0;g.save();g.translate(k.x+20,k.y-20);g.rotate(.14+s);rr(g,-1.5,-46,3,48,1,'#7a4a22');rr(g,1,-46,23,16,2,MAU[k.r.i]);chu(g,k.r.i+1,12.5,-37.5,13,CHU[k.r.i]);g.restore();k.hy=k.y-dau(k.id,h)-6;if(D.pha==='ket'&&k.r.hang!==0&&!k.noi)G.svg&&mat(g,k.x-14,k.hy+2)}
 const mat=(g,x,y)=>{ell(g,x,y,9,9,'#a9cdf0');g.strokeStyle='#23456a';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(x-3.5,y-2.5);g.lineTo(x-3.5,y-1);g.moveTo(x+3.5,y-2.5);g.lineTo(x+3.5,y-1);g.moveTo(x-3.5,y+5);g.quadraticCurveTo(x,y+1.5,x+3.5,y+5);g.stroke()};
 function ve(){const{g,d,w,h,W,H,O}=D,c=D.cam,k=c.k*d,X=c.cx*d-c.x*k,Y=c.cy*d-c.y*k;g.setTransform(1,0,0,1,0,0);g.fillStyle='#2f86e0';g.fillRect(0,0,w*d,h*d);g.fillStyle='#2f9550';g.fillRect(0,Y+H*k-2,w*d,h*d);g.setTransform(k,0,0,k,X,Y);g.drawImage(D.nen,0,0,W,H);
  track.live(g,{O,t:D.T,calm:it});const L=D.vat.map(o=>[o.y,()=>o.draw(g,{t:D.T,calm:it})]);for(const q of D.K)L.push([q.y,()=>veKhan(g,q)]);
  if(D.pha==='chay'||D.pha==='dem')for(const r of D.R)L.push([r.y0,()=>veBe(g,r)]);
  else if(D.pha==='ket'){const p=D.podium;L.push([p.y,()=>buc(g)]);D.kq.forEach((i,n)=>{const r=D.R[i];r.x0=p.x+[0,-90,90,-190,190][n];r.y0=p.y-[56,36,26,-8,-8][n];r.z=r.xoay=0;r.dang=false;r.at+=.016;L.push([p.y+1+n,()=>veBe(g,r)]);if(!n)L.push([p.y+9,()=>cup(g,r.x0+33,r.y0-14,D.cup?1.1:.75)])})}
  L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  for(const o of D.hat){g.globalAlpha=cl(o.l*2.5);if(o.n)chu(g,o.n,o.x,o.y,24,o.c);else if(o.v4){g.fillStyle=o.c;g.fillRect(o.x-4,o.y-3,8,6)}else ell(g,o.x,o.y,o.r,o.r*.7,o.c)}g.globalAlpha=1;
  const n=G.night?.()||0;if(n>0){g.fillStyle=`rgba(22,28,92,${.26*n})`;g.fillRect(-200,-400,W+400,H+800);g.globalCompositeOperation='lighter';for(const[x,y,r]of track.lights(O)){const q=g.createRadialGradient(x,y,4,x,y,r*1.4);q.addColorStop(0,`rgba(255,214,130,${.34*n})`);q.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=q;g.fillRect(x-r*1.4,y-r*1.4,r*2.8,r*2.8)}g.globalCompositeOperation='source-over'}
  g.setTransform(d,0,0,d,0,0);const px=o=>[(X+(o.x0??o.x)*k)/d,(Y+o.hy*k)/d];for(const o of[...D.K,...(D.pha==='sanh'?[]:D.R)])if(o.noi&&o.hy!=null){const[x,y]=px(o);const dua=D.pha==='chay',kh=!!o.keo;if(x>-20&&x<w+20&&!(kh&&(y<(dua&&!D.doc?D.thap?88:112:62)+34||dua&&!D.doc&&x<(D.thap?200:240))))noi(g,x,y,o.noi.s,w,dua&&!D.doc?D.thap?116:142:40)}}

 /* ---------- Lối vào trên map Trường đua ---------- */
 const nut=document.createElement('button');nut.id='duaB';nut.type='button';nut.hidden=true;nut.innerHTML=`${MONG}<span>Vào đua</span><em hidden>Cúp ngày</em>`;nut.onclick=()=>{G.SFX.up();mo()};G.root.append(nut);
 /** Bảng Đua đứng giữa sân cỏ; lần đầu thì ghi thêm chỗ cấm để các bé không đứng đè lên. */
 function bien(O){if(!O?.lane)return null;if(!O.bangDua){const o=O.lane;O.bangDua={x:o.x+(o.ry-30<112?160:0),y:o.y+(o.ry-30)*.88};O.solid?.push({...O.bangDua,rx:80,ry:22})}return O.bangDua}
 return{mo,get on(){return!!D},get phien(){return D},
  /** Vẽ bảng: [y, hàm vẽ] để xếp lớp cùng các bé, hoặc null. */
  bang(c,t){const o=bien(G.OM.track);if(!o)return null;return[o.y,()=>{const{x,y}=o,b=it?0:Math.sin(t*2.6)*2.5,cu=N().cup!==G.S.day;ell(c,x+3,y+2,72,9,'#2f6b2a66');for(const a of[-52,44])rr(c,x+a,y-70,8,72,2,'#7a4a22');rr(c,x-76,y-106+b*.3,152,62,10,'#7a4a22');rr(c,x-71,y-101+b*.3,142,52,7,cu?'#e8463f':'#2f6fd0');chu(c,'ĐUA',x,y-82+b*.3,30,'#fff');chu(c,cu?'Hôm nay có Cúp!':'Chạm để vào',x,y-59+b*.3,14,'#ffe98f');}]},
  trung(x,y){const o=bien(G.OM.track);return!!o&&Math.abs(x-o.x)<80&&y<o.y+8&&y>o.y-112},
  ui(){const S=G.S,o=S.map==='track'&&!G.house.on;if(nut.hidden===o)nut.hidden=!o;if(o)nut.querySelector('em').hidden=N().cup===S.day;if((S.dua?.hoan||S.dua?.bu!==undefined)&&!D&&!document.querySelector('dialog[open]')){const s=baoDo(S.dua);if(s)G.tip(s)}}}}
