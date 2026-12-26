// PHÒNG CHƠI GAME (phòng 'arcade' trong nhà): bảng chọn trò, ba trò nhỏ dưới một phút, thú bông, kỷ lục và câu nói của các bé.
// Đồ trong phòng vẽ ở furniture.js, chỗ ngồi và đồ cầm tay ở house.js, độ vui ở rooms.js.
// S.pg: {day ngày đang tính, ve số vé tặng đã dùng, xu xu thưởng đã nhận, xp số lượt đã tính kinh nghiệm trong ngày, kl{gap,dap,nhay:[3 bài]} kỷ lục, bong{id bé: số con}, ds[id mới gắp ở cuối], lan số lượt đã chơi}
import {FURN,BONG,MAUT,thubong,muiten,chuotchui} from './furniture.js?v=1226154955';
export const VE=3,GIA=15,TRAN=60,LUOTXP=5; // vé tặng mỗi ngày, giá một lượt khi hết vé, trần xu thưởng mỗi ngày, số lượt có kinh nghiệm mỗi ngày
const THUONG=[2,6,11,18],KN=[1,3,5,8],TRUNG=6; // xu và kinh nghiệm theo số sao; xu cho thú bông đã có
const TAU=Math.PI*2,kep=(v,a=0,b=1)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],so=v=>Number.isFinite(+v)&&+v>0?Math.floor(+v):0;
export function fixPhongGame(S){const o=S.pg&&typeof S.pg==='object'&&!Array.isArray(S.pg)?S.pg:{},k=o.kl&&typeof o.kl==='object'?o.kl:{},b={};if(o.bong&&typeof o.bong==='object'&&!Array.isArray(o.bong))for(const i in o.bong)if(so(o.bong[i]))b[i]=so(o.bong[i]);
 const ds=(Array.isArray(o.ds)?o.ds:[]).filter((i,n,L)=>b[i]&&L.indexOf(i)===n);for(const i in b)if(!ds.includes(i))ds.unshift(i);
 return S.pg={day:so(o.day),ve:Math.min(VE,so(o.ve)),xu:so(o.xu),xp:so(o.xp),kl:{gap:so(k.gap),dap:so(k.dap),nhay:[0,1,2].map(i=>Math.min(100,so(k.nhay?.[i])))},bong:b,ds,lan:so(o.lan)}}
/** Sang ngày mới trong game thì có vé mới. */
export const ngayPg=S=>{const o=S.pg||fixPhongGame(S);if(o.day!==S.day){o.day=S.day;o.ve=o.xu=o.xp=0}return o};
/** Trả một lượt chơi: dùng vé tặng trước, hết vé thì trả xu. Không đủ thì false. */
export function traLuot(S){const o=ngayPg(S);if(o.ve<VE)o.ve++;else if(S.coins>=GIA)S.coins-=GIA;else return false;o.lan++;return true}
/** Cộng xu thưởng, không vượt trần trong ngày. Trả về số thật sự được cộng. */
export function nhanXu(S,n){const o=ngayPg(S),x=Math.max(0,Math.min(n,TRAN-o.xu));o.xu+=x;S.coins+=x;return x}

/* ---------- Bài nhạc tự viết, tính theo hạt giống nên lần nào cũng giống nhau ---------- */
export const BAI=[{n:'Kẹo dẻo',s:'Dễ',bpm:96,g:7,day:.12,doi:0,roi:2.1,m:[0,2,4,2,5,4,2,0]},{n:'Phố đêm',s:'Vừa',bpm:116,g:23,day:.3,doi:.04,roi:1.75,m:[0,3,4,6,4,3,2,-1]},{n:'Sao băng',s:'Khó',bpm:136,g:41,day:.42,doi:.14,roi:1.45,m:[0,4,3,7,5,4,2,5]}];
const THANG=[0,2,4,7,9],not=n=>392*2**((THANG[(n%5+5)%5]+12*Math.floor(n/5))/12);
export function taoBai(b){let h=b.g;const R=()=>(h=(h*16807)%2147483647)/2147483647;for(let i=0;i<5;i++)R();const nh=60/b.bpm,N=[],dai=34;let cu=-1;for(let i=0;i*nh/2<dai;i++){const le=i%2,t=1.6+i*nh/2;if(le?R()>b.day:i%8===6&&R()<.35)continue;let d;do d=R()*4|0;while(d===cu&&R()<.75);cu=d;const p=b.m[(i>>1)%8]+(le?1:0)+((i>>4)%3===2?2:0);N.push({t,d,p,q:null});if(!le&&R()<b.doi)N.push({t,d:(d+1+(R()*3|0))%4,p:p+2,q:null})}return{N,nh,het:N.at(-1).t+1.1}}

/* ---------- Câu nói khi ở trong phòng ---------- */
const CAU={chung:['Tới lượt mình chơi nè!','Thêm một ván nữa thôi!','Suýt thắng rồi!','Ai chơi đôi với mình không?','Đèn màu đẹp ghê!'],
 haru:['Mình về bét nữa rồi, vui quá!'],mambo:['Hạng ba! Bình thường mà vui!'],doto:['Xin lỗi, mình lỡ bấm nhầm nút...'],cafe:['Bạn ấy cũng muốn cầm tay cầm.'],agnes:['Phản xạ tăng hai phần trăm, ghi lại nào.'],rice:['Mình chơi góc này thôi ạ...'],oguri:['Gắp được đồ ăn không nhỉ?'],goldship:['Máy này ta phá đảo rồi, đổi máy khác!'],
 koyuki:['Lần này chắc chắn trúng! Nihaha!','Ơ, lại hụt? Chơi nữa!','Máy này mình phá mã được đó nha!'],exusiai:['Thắng là mở tiệc bánh táo nhé!'],staygold:['Thắng rồi, quà này cho bạn nè.'],speaki:['Nhìn mình bắt chước nhân vật nè!'],miku:['Máy nhảy có nhạc kìa, hát theo thôi!'],phibi:['Chupi! Qua màn rồi!'],nuonuo:['...Thắng rồi. Bánh kếp đâu?'],
 calstone:['Phải thắng cho đúng luật.'],hikari:['Trò lái tàu... mình chơi giỏi lắm...'],gummy:['Ai thua thì ăn bánh với Gummy!'],dream:['Mình nhường bạn đó, thật mà.'],tamamo:['Chơi lại! Ván vừa rồi không tính!'],opera:['Điểm cao nhất phải là của ta!'],lappland:['Loạn nữa lên, vui đấy!'],
 aris:['Aris nhận nhiệm vụ: phá đảo!','Dũng sĩ lên cấp rồi!','Có vật phẩm hiếm kìa!'],malfoid:['Máy này gian lận chắc luôn!'],ellen:['Chơi ngồi thôi, đỡ tốn sức.'],miyabi:['Chơi game cũng là tu luyện.']};
const NUT={gap:['Gắp thú bông','mgap','Dừng cần gắp ngay trên đầu thú bông rồi bấm Gắp. Mỗi lượt được 3 lần thả.'],nhay:['Nhảy theo nhịp','mnhay','Mũi tên rơi tới vạch thì bấm đúng cột đó. Có 3 bài, từ dễ tới khó.'],dap:['Đập chuột chũi','mdap','Chuột ló lên thì đập ngay, chuột vàng được nhiều điểm. Đừng đập trúng các bé.']};
const MAY={mgap:'gap',mnhay:'nhay',mdap:'dap'};
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z"/></svg>';

export function createPhongGame(G){
 const S=()=>G.S,O=()=>ngayPg(S()),IM={},anh={};let D=null,noi=rnd(5,9);
 BONG.im=id=>IM[id]??=(()=>{const i=new Image;i.src=`pets/${id}-face.webp`;return i})();
 const dongBo=()=>{const L=(S().pg||fixPhongGame(S())).ds;if(BONG.L!==L)BONG.L=L};
 const ban=k=>anh[k]??=(()=>{const q=document.createElement('canvas');q.width=220;q.height=220;const g=q.getContext('2d'),s=k==='mdap'?1.15:.9;g.translate(110,k==='mdap'?196:210);g.scale(s,s);try{FURN[k].front(g,1,{calm:true,night:0});return q.toDataURL()}catch{return''}})();
 const name=id=>G.PETS[id]?.n||'',vePhi=()=>{const o=O(),c=VE-o.ve;return c>0?`Chơi, còn ${c} vé`:`${G.svg('coin')}Chơi, ${GIA} xu`},du=()=>O().ve<VE||S().coins>=GIA;
 const bongHtml=id=>`<span class="pg-b"><svg viewBox="-40 -40 80 44" aria-hidden="true"><ellipse cx="-22" cy="-24" rx="9" ry="14" fill="#f28bb0"/><ellipse cx="22" cy="-24" rx="9" ry="14" fill="#f28bb0"/><ellipse cy="-20" rx="22" ry="21" fill="#ffb3cf"/><ellipse cy="-15" rx="12" ry="12" fill="#fff6ea"/><ellipse cx="-14" cy="-3" rx="12" ry="7" fill="#f28bb0"/><ellipse cx="14" cy="-3" rx="12" ry="7" fill="#f28bb0"/></svg><img src="pets/${id}-face.webp" alt=""></span>`;
 /** Trong phòng có ai thì mời bé đó, không thì bé bất kỳ đang ở ngoài. */
 const baiBe=()=>{const L=G.pets,r=L.filter(p=>p.s.m==='house'&&p.s.r==='arcade'),q=r.length?r:L;return q.length?pick(q).id:null};

 /* ---------- Bảng chọn trò ---------- */
 function view(v){if(v!=='phonggame')return null;const o=O(),kl=o.kl,ids=Object.keys(o.bong).filter(i=>G.PETS[i]),ky={gap:kl.gap?`Kỷ lục ${kl.gap} con một lượt`:'Chưa có kỷ lục',nhay:kl.nhay.some(Boolean)?'Kỷ lục '+kl.nhay.map((n,i)=>n?`${BAI[i].n} ${n}%`:'').filter(Boolean).join(', '):'Chưa có kỷ lục',dap:kl.dap?`Kỷ lục ${kl.dap} điểm`:'Chưa có kỷ lục'};
  return{t:'Phòng chơi game',h:`<p class="pg-ve"><b>${VE-o.ve}/${VE} vé hôm nay</b><span>Hết vé thì ${GIA} xu một lượt. Xu thưởng hôm nay ${o.xu}/${TRAN}.</span></p><div class="pg-l">${Object.entries(NUT).map(([k,[n,m,d]])=>`<div class="pg-i"><img src="${ban(m)}" alt=""><div><strong>${n}</strong><p>${d}</p><small>${ky[k]}</small></div><button class="buy" data-pg="${k}">Chơi</button></div>`).join('')}</div>
   <h3>Thú bông đã gắp: ${ids.length}/${Object.keys(G.PETS).length}</h3>${ids.length?`<div class="pg-t">${[...o.ds].reverse().filter(i=>G.PETS[i]).map(i=>`<figure>${bongHtml(i)}<figcaption>${name(i)}${o.bong[i]>1?`<b>x${o.bong[i]}</b>`:''}</figcaption></figure>`).join('')}</div><p class="pg-nho">8 con mới nhất được bày trên kệ thú bông trong phòng.</p>`:'<p>Chưa có con nào. Gắp trúng thì thú bông được bày lên kệ trong phòng.</p>'}`}}
 function click(d){if(!('pg'in d))return false;G.closeDlg();mo(d.pg);return true}
 /** Chạm một máy trong phòng (k là món đồ). Trả về false nếu không phải máy chơi. */
 function cham(k){if(!FURN[k]?.choi)return false;if(MAY[k])mo(MAY[k]);else G.open('phonggame');return true}

 /* ---------- Tiếng: tự tạo, tắt tiếng thì thôi ---------- */
 let ac=null,on=null;
 const loa=()=>{if(S().mute)return null;try{ac??=new(window.AudioContext||window.webkitAudioContext);if(ac.state==='suspended')ac.resume();return ac}catch{return null}};
 function tong(f,len,type='triangle',v=.08,to){const a=loa();if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+len+.02)}catch{}}
 function xi(v=.03,len=.05){const a=loa();if(!a)return;try{if(!on){on=a.createBuffer(1,a.sampleRate*.12,a.sampleRate);const d=on.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=a.createBufferSource(),g=a.createGain(),t=a.currentTime;s.buffer=on;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(g);g.connect(a.destination);s.start(t);s.stop(t+len)}catch{}}
 const sfx=k=>{try{G.SFX[k]?.()}catch{}};

 /* ---------- Khung chung của ba trò ---------- */
 function mo(k){if(D||!NUT[k])return false;const dlg=document.createElement('dialog');dlg.className='pg';dlg.dataset.k=k;dlg.setAttribute('aria-label',NUT[k][0]);
  dlg.innerHTML=`<canvas tabindex="0" aria-label="${NUT[k][0]}"></canvas><header class="pg-tren"><h2>${NUT[k][0]}</h2><span class="pg-d" role="status"></span><span class="pg-g"></span><button type="button" class="pg-x" data-n="thoi" aria-label="Thôi chơi">×</button></header><p class="pg-chu" aria-live="polite"></p><div class="pg-nut" hidden><button type="button" data-g="-1" aria-label="Sang trái">◀</button><button type="button" class="to" data-g="0">Gắp</button><button type="button" data-g="1" aria-label="Sang phải">▶</button></div><section class="pg-the"></section>`;
  const cv=dlg.querySelector('canvas'),ab=new AbortController,nghe=(e,t,f)=>e.addEventListener(t,f,{signal:ab.signal});
  D={k,dlg,cv,g:cv.getContext('2d'),ab,pha:'the',T:0,last:0,raf:0,tro:null,fx:[],bai:0,be:baiBe(),q:s=>dlg.querySelector(s),cam:matchMedia('(pointer:coarse)').matches};if(D.be)G.load?.(D.be);
  const xy=e=>{const r=cv.getBoundingClientRect();let x=e.clientX-r.left,y=e.clientY-r.top;return[x*D.W/r.width,y*D.H/r.height]};
  nghe(cv,'pointerdown',e=>{if(e.button)return;e.preventDefault();cv.focus({preventScroll:true});if(D.pha==='choi')D.tro.down?.(...xy(e),e.pointerId)});
  nghe(cv,'pointermove',e=>{if(D.pha==='choi')D.tro.move?.(...xy(e),e.pointerId)});for(const t of['pointerup','pointercancel'])nghe(cv,t,e=>D.tro?.up?.(e.pointerId));nghe(dlg,'contextmenu',e=>e.preventDefault());
  for(const b of dlg.querySelectorAll('[data-g]')){const v=+b.dataset.g;nghe(b,'pointerdown',e=>{e.preventDefault();if(D.pha!=='choi')return;if(v){try{b.setPointerCapture(e.pointerId)}catch{}D.tro.lai(v)}else D.tro.tha()});for(const t of['pointerup','pointercancel','lostpointercapture'])nghe(b,t,()=>v&&D.tro?.lai?.(0));nghe(b,'click',e=>{if(e.detail===0&&!v&&D.pha==='choi')D.tro.tha()})}
  nghe(dlg,'click',e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n;if(n==='thoi')D.pha==='choi'?het():dong();else if(n==='choi')batDau();else if(n==='bai'){D.bai=+b.dataset.i;the()}else if(n==='bang'){dong();G.open('phonggame')}});
  nghe(dlg,'keydown',e=>{if(e.key==='Escape')return;if(D.pha!=='choi'||e.target.closest?.('.pg-x')&&[' ','Enter'].includes(e.key))return;if(D.tro.phim?.(e,true))e.preventDefault()});nghe(dlg,'keyup',e=>{if(D.pha==='choi')D.tro.phim?.(e,false)});
  nghe(dlg,'cancel',e=>{e.preventDefault();D.pha==='choi'?het():dong()});nghe(dlg,'close',()=>dong());nghe(window,'resize',coMan);nghe(window,'blur',()=>{D?.tro?.lai?.(0)});nghe(document,'visibilitychange',()=>{if(D){D.last=performance.now();D.tro?.lai?.(0)}});
  document.body.append(dlg);dlg.showModal();coMan();the();D.last=performance.now();D.raf=requestAnimationFrame(khung);return true}
 function dong(){if(!D)return;const d=D;D=null;cancelAnimationFrame(d.raf);d.ab.abort();if(d.dlg.open)d.dlg.close();d.dlg.remove();dongBo();G.save(true);G.ui()}
 function coMan(){if(!D)return;const W=D.dlg.clientWidth,H=D.dlg.clientHeight,d=Math.min(W*H>1.2e6?1.5:2,devicePixelRatio||1);D.cv.width=W*d;D.cv.height=H*d;Object.assign(D,{W,H,d,doc:H>W,thap:H<480,nen:null});D.tro?.co?.()}
 const chu=s=>{const e=D.q('.pg-chu');if(e.textContent!==s)e.textContent=s};
 const cach=()=>({gap:D.cam?'Giữ mũi tên, hoặc kéo ngón tay trên máy, để đưa cần gắp. Chờ cần hết lắc rồi bấm Gắp.':'Giữ phím trái, phải hoặc rê chuột để đưa cần gắp. Chờ cần hết lắc rồi bấm phím cách.',nhay:D.cam?'Mũi tên chạm vạch sáng thì chạm vào cột đó.':'Mũi tên chạm vạch sáng thì bấm phím mũi tên cùng hướng, hoặc bấm chuột vào cột đó.',dap:D.cam?'Chạm vào chuột chũi. Chạm trúng bé thì bị trừ điểm.':'Bấm vào chuột chũi, hoặc dùng phím Q W E, A S D, Z X C. Trúng bé thì bị trừ điểm.'})[D.k];
 const nutChoi=(t='')=>`<button type="button" class="buy big" data-n="choi" ${du()?'':'disabled'}>${t&&O().ve<VE?`${t}, còn ${VE-O().ve} vé`:vePhi()}</button>`;
 /** Thẻ trước khi chơi. */
 function the(){D.pha='the';D.dlg.dataset.pha='the';const e=D.q('.pg-the'),kl=O().kl;D.q('.pg-nut').hidden=true;D.q('.pg-d').textContent=D.q('.pg-g').textContent='';chu('');const r=D.k==='nhay'?kl.nhay[D.bai]:kl[D.k];
  e.innerHTML=`<img src="${ban(NUT[D.k][1])}" alt=""><div><h3>${NUT[D.k][0]}</h3><p>${cach()}</p>${D.k==='nhay'?`<div class="pg-bai" role="group" aria-label="Chọn bài">${BAI.map((b,i)=>`<button type="button" data-n="bai" data-i="${i}" aria-pressed="${D.bai===i}"><b>${b.n}</b><small>${b.s}</small></button>`).join('')}</div>`:''}<p class="pg-nho">${r?`Kỷ lục: ${r}${D.k==='gap'?' con':D.k==='nhay'?'%':' điểm'}`:'Chưa có kỷ lục'}${O().ve>=VE?`. Bạn có ${S().coins.toLocaleString('vi-VN')} xu`:''}</p></div><div class="acts">${nutChoi()}<button type="button" class="buy alt" data-n="thoi">Để sau</button></div>`;e.hidden=false;e.querySelector(D.dangChon?'[aria-pressed=true]':'[data-n=choi]')?.focus({preventScroll:true});D.dangChon=D.k==='nhay'}
 function batDau(){if(D.pha==='choi'||!traLuot(S())){sfx('no');return}loa();sfx('coin');G.save(true);G.ui();D.q('.pg-the').hidden=true;D.fx=[];D.nen=null;D.tro=TRO[D.k]();D.pha='choi';D.dlg.dataset.pha='choi';D.dem=2.1;D.demN=0;D.q('.pg-nut').hidden=D.k!=='gap';D.tro.co?.();D.cv.focus({preventScroll:true})}
 /** Hết lượt: chấm sao, trao xu, kinh nghiệm, kỷ lục. */
 function het(){const o=O(),{sao,diem,chuDiem,them=''}=D.tro.kq(),cu=D.k==='nhay'?o.kl.nhay[D.bai]:o.kl[D.k],moi=diem>cu;if(moi){if(D.k==='nhay')o.kl.nhay[D.bai]=diem;else o.kl[D.k]=diem}
  const xu=nhanXu(S(),THUONG[sao]+(D.tro.xuThem||0));let kn=0;if(o.xp<LUOTXP){o.xp++;kn=G.cap?.them?.(KN[sao],'game')||0}for(const p of G.pets)if(p.s.m==='house'&&p.s.r==='arcade')G.gain(p,2,4);
  D.pha='kq';D.dlg.dataset.pha='kq';D.q('.pg-nut').hidden=true;chu('');sao>1?sfx('up'):sfx('pat');G.save(true);G.ui();const e=D.q('.pg-the');
  e.innerHTML=`<div class="pg-kq"><span class="pg-sao" role="img" aria-label="${sao} trên 3 sao">${[0,1,2].map(i=>`<i class="${i<sao?'co':''}">${STAR}</i>`).join('')}</span><h3>${chuDiem}</h3>${moi&&diem?'<b class="pg-moi">Kỷ lục mới!</b>':''}${them}<p>${xu?`Được <b>${xu} xu</b>${kn?` và ${kn} kinh nghiệm`:''}`:'Hôm nay đã nhận đủ xu thưởng, chơi tiếp cho vui nhé'}</p></div><div class="acts">${nutChoi('Chơi nữa')}<button type="button" class="buy alt" data-n="bang">Trò khác</button><button type="button" class="buy alt" data-n="thoi">Nghỉ</button></div>`;
  e.hidden=false;(e.querySelector('[data-n=choi]:enabled')||e.querySelector('[data-n=thoi]')).focus({preventScroll:true})}
 function khung(n){if(!D)return;D.raf=requestAnimationFrame(khung);const dt=kep((n-D.last)/1000,0,.1);D.last=n;D.T+=dt;if(D.dlg.clientWidth!==D.W||D.dlg.clientHeight!==D.H)coMan();
  if(D.pha==='choi'){if(D.dem>0){const c=Math.ceil(D.dem/.7);if(c!==D.demN){D.demN=c;tong(520,.09,'square',.03)}if((D.dem-=dt)<=0)tong(880,.2,'square',.035)}else{D.tro.tick(dt);if(D&&D.tro.xong)het()}}
  if(!D)return;for(const f of D.fx){f.l-=dt;f.x+=(f.vx||0)*dt;f.y+=(f.vy||0)*dt;if(f.g)f.vy+=f.g*dt}D.fx=D.fx.filter(f=>f.l>0);ve()}
 function ve(){const{g,d,W,H}=D;g.setTransform(d,0,0,d,0,0);if(!D.nen){D.nen=document.createElement('canvas');D.nen.width=W*d;D.nen.height=H*d;const c=D.nen.getContext('2d');c.scale(d,d);nenPhong(c,W,H)}g.drawImage(D.nen,0,0,W,H);
  (D.tro||(D.xem??=TRO[D.k]())).ve(g);for(const f of D.fx){g.globalAlpha=kep(f.l*2.5);if(f.s)vchu(g,f.s,f.x,f.y,f.z||24,f.c||'#fff');else{g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,f.r,0,TAU);g.fill()}}g.globalAlpha=1;
  if(D.pha==='choi'&&D.dem>0){const k=1-(D.dem/.7)%1;vchu(g,String(Math.ceil(D.dem/.7)),W/2,H*.46,90+(G.calm?0:(1-k)*40),'#ffe14d')}}
 /** Nền phòng tối, đèn màu hắt từ góc. */
 function nenPhong(g,W,H){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2b1d63');q.addColorStop(1,'#160f38');g.fillStyle=q;g.fillRect(0,0,W,H);for(const[x,y,c]of[[0,.15,'255,79,154'],[1,.1,'63,224,255'],[.5,1.05,'157,107,255']]){const r=Math.max(W,H)*.6,l=g.createRadialGradient(x*W,y*H,0,x*W,y*H,r);l.addColorStop(0,`rgba(${c},.34)`);l.addColorStop(1,`rgba(${c},0)`);g.fillStyle=l;g.fillRect(0,0,W,H)}
  for(let i=0;i<40;i++){g.fillStyle=['#ff4f9a','#3fe0ff','#ffe14d','#5dff9b'][i%4]+'55';g.beginPath();g.arc((i*173.3)%W,(i*97.7)%H,1.5+i%3,0,TAU);g.fill()}}
 function vchu(g,s,x,y,z,c='#fff',al='center'){g.font=`800 ${z}px "Baloo 2",sans-serif`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.26;g.strokeStyle='#160f38';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
 const hop=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},tron=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
 const no=(x,y,n,L)=>{for(let i=0,m=G.calm?n/3:n;i<m;i++){const a=Math.random()*TAU,v=rnd(60,190);D.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:380,r:rnd(2.5,5.5),c:pick(L),l:rnd(.35,.7)})}};
 const bay=(s,x,y,c,z=26)=>D.fx.push({s,x,y,vy:-46,c,z,l:.75});
 const diem=(a,b)=>{const p=D.q('.pg-d'),q=D.q('.pg-g');if(p.textContent!==a)p.textContent=a;if(q.textContent!==b)q.textContent=b};

 /* ---------- Trò 1: gắp thú bông. Ô ảo rộng 360, cao 400, gốc ở góc trên trái ---------- */
 function troGap(){const o=O(),all=Object.keys(G.PETS),coi=all.filter(i=>G.pets.some(p=>p.id===i)||!['secret','chibi'].includes(G.PETS[i].r)),xao=L=>[...L].sort(()=>Math.random()-.5),chua=xao(coi.filter(i=>!o.bong[i])).slice(0,4),L=xao([...chua,...xao(coi.filter(i=>!chua.includes(i))).slice(0,7-chua.length)]);
  const B=L.map((id,i)=>({id,x:122+i*34+rnd(-5,5),y:i%2?352:372,r:rnd(-.16,.16),f:i%2?0:1,vy:0,v:0}));let s=1,X=0,Y=0,x=60,vx=0,go=0,dich=null,lac=0,vl=0,day=0,p='chay',t=0,giu=null,truot=0,lan=3,gio=42,trung=[],keu=0;const Dy=74,LO=52;
  const q={xong:false,xuThem:0,xem:()=>({x,lac,vx,p,B,lan}),/* cho bài thử */co(){const tr=D.thap?46:D.doc?122:112,du=D.doc?128:D.thap?8:112;s=Math.min((D.W-16)/376,(D.H-tr-du)/420);X=(D.W-360*s)/2;Y=tr+(D.H-tr-du-420*s)/2+8*s},
   lai(v){go=v;if(v)dich=null},tha(){if(p==='chay'&&lan>0){p='xuong';t=0;lan--;go=0;dich=null;tong(500,.25,'square',.025,240)}},down(a){dich=(a-X)/s},move(a,b,i){if(!D.cam||dich!=null)dich=(a-X)/s},up(){if(D.cam)dich=null},
   phim(e,v){const k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A'){q.lai(v?-1:0);return true}if(k==='ArrowRight'||k==='d'||k==='D'){q.lai(v?1:0);return true}if((k===' '||k==='Enter'||k==='ArrowDown')){if(v&&!e.repeat)q.tha();return true}},
   tick(dt){gio-=dt;t+=dt;const tx=x+lac;let a=0;
    if(p==='chay'){if(dich!=null){const m=kep(dich,46,336)-x;vx+=(kep(m*6,-150,150)-vx)*Math.min(1,dt*10)}else vx+=(go*135-vx)*Math.min(1,dt*9);const cu=x;x=kep(x+vx*dt,46,336);if(x===cu)vx=0;if(Math.abs(vx)>20&&(keu-=dt)<0){keu=.12;tong(150,.04,'square',.012)}if(gio<=0&&lan>0){lan=1;q.tha()}}
    else if(p==='xuong'){vx*=1-Math.min(1,dt*9);day+=230*dt;const cham=B.filter(b=>!b.mat&&Math.abs(b.x-tx)<30).sort((m,n)=>Math.abs(m.x-tx)-Math.abs(n.x-tx))[0],san=(cham?cham.y-78:328)-Dy-22;if(day>=san){day=san;p='kep';t=0;giu=null;if(cham){const e=Math.abs(cham.x-tx);if(e<=13||e<=24){giu=cham;truot=e>13&&Math.random()<.5?rnd(.35,.75):0;giu.lech=cham.x-tx}else cham.v=(cham.x-tx>0?1:-1)*60}tong(300,.09,'square',.03)}}
    else if(p==='kep'){if(t>.4){p='len';t=0}}
    else if(p==='len'){const h0=250;day-=150*dt;if(giu&&truot&&day<h0*(1-truot)){giu.vy=0;giu.roi=1;giu.san=giu.f?372:352;giu=null;truot=0;chu('Ôi, tuột mất rồi!');sfx('no')}if(day<=0){day=0;t=0;p=giu?'ve':lan?'chay':'xongg';if(p==='chay')chu(`Còn ${lan} lần thả`)}}
    else if(p==='ve'){const m=LO-x;vx=kep(m*5,-170,170);x+=vx*dt;if(Math.abs(m)<2){p='nha';t=0;giu.roi=2;giu.vy=0;giu.san=470;giu=null}}
    else if(p==='nha'){vx=0;if(t>.75){t=0;p=lan?'chay':'xongg';if(lan)chu(`Còn ${lan} lần thả`)}}
    else if(p==='xongg'&&t>.6)q.xong=true;
    a=-vx*.09;vl+=((a-lac)*42-vl*2.6)*dt;lac+=vl*dt;if(G.calm){lac=0;vl=0}
    for(const b of B){if(b.v){b.x=kep(b.x+b.v*dt,112,334);b.v*=1-Math.min(1,dt*5);if(Math.abs(b.v)<2)b.v=0}if(b===giu){b.x=x+lac+b.lech*.6;b.y=Dy+day+22+78}else if(b.roi){b.vy+=900*dt;b.y+=b.vy*dt;if(b.y>=b.san){if(b.roi===2){b.mat=true;b.roi=0;an(b)}else{b.y=b.san;b.roi=0;tong(140,.1,'sine',.08)}}}}
    diem(`Đã gắp ${trung.length}`,p==='chay'?`${Math.max(0,Math.ceil(gio))} giây`:'')},
   ve(g){g.save();g.translate(X,Y);g.scale(s,s);hop(g,-12,-14,384,436,22,'#8f1d55');hop(g,-8,-10,376,428,19,'#ff5fa2');hop(g,-8,384,376,34,12,'#c42a6b');hop(g,0,0,360,384,12,'#a9e2fa');g.save();g.beginPath();g.roundRect(0,0,360,384,12);g.clip();hop(g,0,0,360,150,0,'#c9effc');for(let i=0;i<6;i++){g.fillStyle='#ffffff50';g.beginPath();g.moveTo(i*72,0);g.lineTo(i*72+24,0);g.lineTo(i*72-60,384);g.lineTo(i*72-84,384);g.fill()}
    hop(g,0,338,360,60,0,'#ff9dc4');hop(g,0,338,360,7,0,'#ffc6dd');/* ống trả thú */hop(g,8,300,88,90,8,'#3b1530');for(const b of B)if(b.roi===2)thubong(g,b.id,b.x,b.y,.82,b.r);hop(g,8,306,88,90,8,'#ffe08aee');hop(g,4,298,96,14,7,'#f0b429');vchu(g,'Ra đây',52,350,17,'#fff');
    for(const f of[0,1])for(const b of B)if(!b.mat&&b.roi!==2&&b.f===f&&b!==giu)thubong(g,b.id,b.x,b.y,.86,b.r);
    if(p==='chay'&&D.pha==='choi'){g.strokeStyle='#ff4f9a99';g.lineWidth=3;g.setLineDash([7,8]);g.beginPath();g.moveTo(x+lac,Dy+34);g.lineTo(x+lac,286);g.stroke();g.setLineDash([])}
    hop(g,0,12,360,9,0,'#7d8ba3');hop(g,0,12,360,3,0,'#b8c4d4');const a=x+lac,y=Dy+day;hop(g,x-24,6,48,20,6,'#4c5a75');hop(g,x-24,6,48,6,3,'#7d8ba3');g.strokeStyle='#4c5a75';g.lineWidth=5;g.beginPath();g.moveTo(x,26);g.lineTo(a,y-14);g.stroke();
    if(giu)thubong(g,giu.id,giu.x,giu.y,.86,lac*.006);const mo=p==='kep'?1-kep(t/.3):(p==='len'||p==='ve')?0:p==='nha'?kep(t*4):1;for(const k of[-1,1]){g.save();g.translate(a+k*8,y);g.rotate(-k*mo*.5);g.lineCap='round';for(const[w,c]of[[10,'#4c5a75'],[5,'#dfe7ee']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(k*26,16,k*13,44);g.stroke()}g.restore()}g.lineCap='butt';tron(g,a,y-4,19,14,'#4c5a75');tron(g,a,y-6,16,11,'#c9d2da');tron(g,a-5,y-9,5,3,'#fff');
    g.fillStyle='#ffffff44';g.beginPath();g.moveTo(18,0);g.lineTo(64,0);g.lineTo(20,300);g.lineTo(0,300);g.lineTo(0,60);g.fill();g.restore();for(let i=0;i<3;i++)tron(g,300+i*22,401,7,7,i<lan?'#ffe14d':'#7a1642');for(let i=0;i<9;i++)tron(g,10+i*42.5,-4,3.4,3.4,(i+(D.T*3|0))%2||G.calm?'#ffe14d':'#fff');g.restore()},
   kq(){const n=trung.length;return{sao:n,diem:n,chuDiem:n?`Gắp được ${n} con!`:'Lần sau sẽ trúng mà!',them:n?`<div class="pg-t">${trung.map(b=>`<figure>${bongHtml(b.id)}<figcaption>${name(b.id)}<b>${b.moi?'Mới':`+${TRUNG} xu`}</b></figcaption></figure>`).join('')}</div>`:''}}};
  function an(b){const moi=!o.bong[b.id];o.bong[b.id]=(o.bong[b.id]||0)+1;o.ds=o.ds.filter(i=>i!==b.id);o.ds.push(b.id);if(!moi)q.xuThem+=TRUNG;trung.push({id:b.id,moi});chu(moi?`Thú bông ${name(b.id)} mới!`:`Thêm một bé ${name(b.id)}`);sfx('up');no(X+52*s,Y+310*s,22,['#ffe14d','#ff4f9a','#3fe0ff','#fff']);dongBo();G.save()}
  if(D.pha!=='choi')chu('');q.co();return q}

 /* ---------- Trò 2: nhảy theo nhịp ---------- */
 function troNhay(){const b=BAI[D.bai],{N,nh,het:cuoi}=taoBai(b);let t=0,combo=0,max=0,nhip=-1,an=[0,0,0,0],lx=0,cw=80,y0=0,y1=0,dang=null,dt_=0,bx=0,by=0,bh=0;const C1=.085,C2=.17;
  const q={xong:false,xem:()=>({N,t}),co(){const{W,H,doc,thap}=D;cw=doc?Math.min(92,(W-20)/4):Math.min(92,W*.1,H*.21);const cx=doc?W/2:W*.6;lx=cx-cw*2;y1=H-(thap?48:doc?120:104);if(doc){bh=Math.min(170,H*.2);by=118+bh;bx=W/2;y0=by+16}else{bh=Math.min(300,H*.52);bx=W*.24;by=H*.8;y0=thap?48:76}},
   an(d){an[d]=.16;const n=N.filter(n=>n.q==null&&n.d===d&&Math.abs(n.t-t)<=C2).sort((a,c)=>Math.abs(a.t-t)-Math.abs(c.t-t))[0],x=lx+cw*(d+.5);dang=[d,.38];if(!n){tong(180,.05,'sine',.03);return}const e=Math.abs(n.t-t);n.q=e<=C1?1:.6;combo++;max=Math.max(max,combo);tong(not(n.p),.26,'triangle',.1);tong(not(n.p)*2,.12,'sine',.03);bay(n.q===1?'Tuyệt!':'Tốt',x,y1-cw*.7,n.q===1?'#8dff7a':'#ffe14d',22);no(x,y1,n.q===1?12:6,[MAUT[d],'#fff'])},
   down(x,y){const d=Math.floor((x-lx)/cw);if(d>-2&&d<5)q.an(kep(d,0,3))},phim(e,v){const k={ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3,a:0,s:1,w:2,d:3,A:0,S:1,W:2,D:3}[e.key];if(k==null)return false;if(v&&!e.repeat)q.an(k);return true},
   tick(dt){t+=dt;an=an.map(a=>Math.max(0,a-dt));if(dang&&(dang[1]-=dt)<=0)dang=null;for(const n of N)if(n.q==null&&t-n.t>C2){n.q=0;combo=0;bay('Lỡ',lx+cw*(n.d+.5),y1-cw*.7,'#c9bff0',20)}
    const i=Math.floor((t-1.6)/(nh/2)+1e-6);if(i>nhip&&t<cuoi-.8){nhip=i;const a=((i%8)+8)%8,ba=[0,-3,-2,-1][((i>>4)%4+4)%4];if(a%4===0)tong(130,.13,'sine',.2,48);if(a%4===2)xi(.045,.09);xi(.014,.03);if(a%2===0)tong(not(ba-5)/2,.16,'triangle',.07)}
    if(t>=cuoi)q.xong=true;diem(combo>1?`Liên tiếp ${combo}`:'',`${Math.max(0,Math.ceil(cuoi-t))} giây`)},
   ve(g){const{W,H}=D,p=Math.max(0,1-((t-1.6)/nh%1+1)%1*2.2)*(G.calm?0:1);/* sân khấu và bé */{const r=bh*.62;for(const k of[-1,1]){g.fillStyle=k<0?'#ff4f9a26':'#3fe0ff26';g.beginPath();g.moveTo(bx+k*r*1.3,by-bh*1.5);g.lineTo(bx-r*.8,by+4);g.lineTo(bx+r*.8,by+4);g.fill()}tron(g,bx,by+5,r*1.02,r*.24,'#120b2e');tron(g,bx,by,r,r*.22,'#6a4fd0');tron(g,bx,by-1,r*.84,r*.17,'#8d74ea');for(let i=0;i<4;i++)if(!D.doc)muiten(g,bx+(i-1.5)*r*.4,by,r*.12,i,an[i]>0?'#fff':MAUT[i]);
     if(D.be){const d=dang?.[0],k=D.pha!=='choi'?'smile':d===0?'walkL':d===3?'walkR':d===2?'happy':d===1?'smile':'idle';g.save();g.translate(bx+(d===0?-r*.3:d===3?r*.3:0),by-(d===2?r*.22:0)-p*7+(d===1?4:0));if(d===1)g.scale(1.06,.92);try{G.sprite(g,D.be,k,d===0||d===3?.15:D.T,bh)}catch{}g.restore()}}
    /* bốn cột */for(let i=0;i<4;i++){const x=lx+cw*i,l=g.createLinearGradient(0,y0,0,y1+cw*.6);l.addColorStop(0,MAUT[i]+'00');l.addColorStop(1,MAUT[i]+(an[i]>0?'88':'3a'));g.fillStyle=l;g.fillRect(x+2,y0,cw-4,y1-y0+cw*.6)}
    hop(g,lx-4,y1-cw*.5,cw*4+8,cw,16,'#120b2ecc');g.strokeStyle=p>.3?'#fff':'#ffffff88';g.lineWidth=3;g.beginPath();g.roundRect(lx-4,y1-cw*.5,cw*4+8,cw,16);g.stroke();
    for(let i=0;i<4;i++)muiten(g,lx+cw*(i+.5),y1,cw*(.36+(an[i]>0?.05:0)),i,an[i]>0?'#fff':'#3a2c70',an[i]>0?MAUT[i]:'#8d7ccf');
    for(let i=N.length-1;i>=0;i--){const n=N[i],k=(n.t-t)/b.roi;if(n.q>0||k>1||k<-.14)continue;const y=y1-(y1-y0)*k;g.globalAlpha=n.q===0?.35:kep((1-k)*6);muiten(g,lx+cw*(n.d+.5),y,cw*.36,n.d,MAUT[n.d],'#fff')}g.globalAlpha=1;
    if(D.pha==='choi'&&combo>=5&&!D.doc)vchu(g,`${combo}`,bx,by-bh*1.28,Math.min(60,H*.13),'#ffe14d')},
   kq(){const c=Math.round(N.reduce((a,n)=>a+(n.q||0),0)/N.length*100);return{sao:c>=85?3:c>=60?2:c>=25?1:0,diem:c,chuDiem:`Đúng nhịp ${c}%`,them:`<p class="pg-nho">Bài ${b.n}, liên tiếp dài nhất ${max}</p>`}}};q.co();return q}

 /* ---------- Trò 3: đập chuột chũi, 9 lỗ ---------- */
 function troDap(){const DAI=30,L=[...Array(9)].map(()=>null),bes=G.pets.map(p=>p.id);let t=0,cho=.3,d=0,combo=0,trat=0,s=1,X=0,Y=0,bua=null,n=0;const O_=i=>[70+i%3*110,112+(i/3|0)*98];for(const i of bes.slice(0,6))G.load?.(i);
  const q={xong:false,xem:()=>({L}),co(){const tr=D.thap?48:D.doc?118:104,du=D.thap?6:16;s=Math.min((D.W-16)/376,(D.H-tr-du)/360);X=(D.W-360*s)/2;Y=tr+(D.H-tr-du-352*s)/2},
   dap(i){const[x,y]=O_(i),o=L[i],a=X+x*s,b=Y+y*s;bua={i,t:.2};if(!o||o.u||o.h<.25){combo=0;tong(120,.06,'sine',.08);return}o.u=1;o.t=Math.max(o.t,o.d);if(o.k==='be'){d=Math.max(0,d-15);combo=0;bay('Ui da! -15',a,b-70*s,'#ff9dbd',24*s+4);sfx('no')}else{combo++;const v=(o.k==='vang'?30:10)+Math.min(5,combo-1);d+=v;bay('+'+v,a,b-70*s,o.k==='vang'?'#ffe14d':'#fff',24*s+4);no(a,b-34*s,o.k==='vang'?18:9,o.k==='vang'?['#ffe14d','#fff']:['#c98a5a','#fff','#8de0a0']);tong(o.k==='vang'?880:330,.12,'square',.04,o.k==='vang'?1500:180)}},
   down(x,y){const a=(x-X)/s,b=(y-Y)/s;let m=-1,e=1e9;for(let i=0;i<9;i++){const[p,r]=O_(i),k=Math.hypot(a-p,(b-(r-26))*1.05);if(k<e){e=k;m=i}}if(e<62)q.dap(m)},
   phim(e,v){if(!v)return false;const c=e.code||'';let i='QWEASDZXC'.indexOf(c.replace('Key',''));if(!c.startsWith('Key'))i=-1;if(i<0&&/^Numpad[1-9]$/.test(c)){const k=+c[6]-1;i=(2-(k/3|0))*3+k%3}if(i<0&&/^Digit[1-9]$/.test(c))i=+c[5]-1;if(i<0)return false;if(!e.repeat)q.dap(i);return true},
   tick(dt){t+=dt;const u=kep(t/DAI);if(bua&&(bua.t-=dt)<=0)bua=null;for(let i=0;i<9;i++){const o=L[i];if(!o)continue;o.t+=dt;o.h=o.t<.14?o.t/.14:o.t<o.d?1:1-(o.t-o.d-(o.u?.22:0))/.16;o.h=Math.min(1,o.h);if(o.t>o.d&&o.h<=0){if(!o.u&&o.k!=='be')combo=0;L[i]=null}}
    if((cho-=dt)<=0&&t<DAI-.7){cho=(.86-.4*u)*rnd(.8,1.15);const tr=L.map((o,i)=>o?-1:i).filter(i=>i>=0);if(tr.length>3){n++;const r=Math.random(),k=bes.length&&n>3&&r<.18?'be':r>.9?'vang':'thuong';L[pick(tr)]={k,id:k==='be'?pick(bes):null,t:0,h:0,d:(k==='vang'?.8:1.2)-.35*u,u:0}}}
    if(t>=DAI)q.xong=true;diem(`${d} điểm`,`${Math.max(0,Math.ceil(DAI-t))} giây`)},
   ve(g){g.save();g.translate(X,Y);g.scale(s,s);hop(g,-8,6,376,350,26,'#0b5e46');hop(g,-8,0,376,344,26,'#17a578');hop(g,2,10,356,324,20,'#4ecb7c');for(let i=0;i<26;i++){g.strokeStyle='#35a862';g.lineWidth=3;const x=14+(i*67)%332,y=26+(i*41)%296;g.beginPath();g.moveTo(x-4,y-7);g.lineTo(x,y);g.lineTo(x+4,y-8);g.stroke()}
    for(let i=0;i<9;i++){const[x,y]=O_(i),o=L[i];tron(g,x,y+3,43,16,'#2c8a52');tron(g,x,y,39,13,'#5a3a22');tron(g,x,y+2,35,10,'#2b1a10');if(o){if(o.k==='be'){const h=kep(o.h);g.save();g.beginPath();g.rect(x-60,y-120,120,120);g.ellipse(x,y,35,10,0,0,TAU);g.clip();g.translate(x,y+22+(1-h)*96);try{G.sprite(g,o.id,o.u?'grab':'smile',D.T,108)}catch{}g.restore();if(!o.u&&h>.8){g.save();g.translate(x+30,y-70);tron(g,0,0,13,13,'#fff');tron(g,0,1,10,10,'#ff4f7a');g.fillStyle='#fff';g.fillRect(-6,-1,12,4);g.restore()}}else chuotchui(g,x,y+1,1.28,kep(o.h),o.k==='vang',o.u)}
     g.fillStyle='#4ecb7c';g.beginPath();g.ellipse(x,y+4,43,16,0,.12,Math.PI-.12);g.ellipse(x,y,39,12,0,Math.PI-.12,.12,true);g.fill();if(!D.cam&&D.pha==='choi'){hop(g,x-10,y+17,20,17,6,'#0b5e4699');g.font='800 12px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('QWEASDZXC'[i],x,y+26)}}
    if(bua){const[x,y]=O_(bua.i),k=kep(bua.t/.2);g.save();g.translate(x+44,y-34);g.rotate(-.5+(1-k)*-.2+k*.5);hop(g,-5,-6,10,64,4,'#c98a4c');hop(g,-34,-28,62,34,12,'#e0486a');hop(g,-34,-28,16,34,8,'#ff9dbd');hop(g,12,-28,16,34,8,'#ff9dbd');g.restore()}g.restore();if(combo>=3&&D.pha==='choi')vchu(g,`Liên tiếp ${combo}`,X+180*s,Y+20*s,20*s+3,'#ffe14d')},
   kq(){return{sao:d>=400?3:d>=230?2:d>=80?1:0,diem:d,chuDiem:`${d} điểm`}}};q.co();return q}
 const TRO={gap:troGap,nhay:troNhay,dap:troDap};

 /* ---------- Các bé trong phòng nói chuyện ---------- */
 function tick(dt){dongBo();if((noi-=dt)>0||D)return;noi=rnd(9,16);if(!G.house?.hall||G.room!=='arcade')return;const L=G.pets.filter(p=>p.s.m==='house'&&p.s.r==='arcade'&&p.st==='idle'&&!(p.lineT>0)&&!p.duo);if(!L.length)return;const p=pick(L),c=CAU[p.id];G.talk(p,pick(c&&Math.random()<.7?c:CAU.chung))}
 setTimeout(()=>['haru','cafe','aris','rice','mambo','koyuki'].forEach(BONG.im),5000);
 return{view,click,cham,mo,tick,dong,get on(){return!!D},get phien(){return D}}}
