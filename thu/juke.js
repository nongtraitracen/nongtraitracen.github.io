import {createPlayer,askTitle,ytId,thumb,saveFile,dropFile} from './player.js?v=1226154955';
// UMA JUKEBOX: màn hình yêu cầu bài hát, danh sách bài, hàng chờ, lịch sử. Chỉ phát tiếng, hiện ảnh bìa của video.
// Lưu trong S.juke: vol, loop (0 không lặp, 1 lặp một bài, 2 lặp cả danh sách), songs [{n,url,file,k,auto}] (k: số lần được khen, file: mã file nhạc trong trình duyệt, auto: chờ lấy tên thật), now {n,by,at,t,like}, q [{n,by}], h [{n,by,at}], lk [{n,by,at}], on (nghe yêu cầu của các bé).
// last {n,by,pos,at}: bài đang nghe dở lúc tắt game (chỉ nhớ một bài), lần sau vào thì hỏi nghe tiếp từ giây pos. now.pos: đang nghe tới giây mấy.
// by: id của bé, hoặc null là bạn.
const LEN=40,QMAX=6,HMAX=40; // bài không có nguồn phát thì giữ bao nhiêu giây; số bài chờ; số dòng lịch sử
const FIRST=['Umapyoi Legend','Make debut!','GIRLS\' LEGEND U','Never Looking Back','Bakushin Bakushin Bakushinshin','Special Record!'];
const SAY={
 miyabi:['Nhịp này hợp để vung kiếm.','Nghe nhạc cũng là luyện tai.'],
 ellen:['Bài này ru ngủ tốt đấy.','Đuôi tự lắc thôi, không phải mình.'],
 haru:['Nghe bài này là chân muốn chạy!','Hát cùng nha, sai lời cũng vui!'],
 mambo:['Có mambo là có niềm vui!','Bài này gõ nhịp thích lắm nè!'],
 doto:['M-mình bấm nhầm... mà hay lắm ạ!','Mong là máy không hỏng vì mình...'],
 cafe:['Bài này hợp với một tách cà phê.','Bạn ấy cũng thích giai điệu này.'],
 agnes:['Nhạc này làm tim đập nhanh ghê!','Thí nghiệm âm thanh, bật to lên!'],
 rice:['Bài này... làm mình can đảm hơn ạ.','Mong ai nghe xong cũng thấy vui ạ.'],
 oguri:['Nghe xong bài này là đói ngay.','Bài hay. Có gì ăn kèm không?'],
 goldship:['Bài này lên là cả sân phải nhảy!','Ta chọn bừa đấy, hay đúng không?'],
 koyuki:['Nihaha! Bài này là nhất!','Bấm bừa mà trúng bài hay nè!'],
 exusiai:['Mở tiệc thôi nào!','Có nhạc, có bánh táo là đủ vui!'],
 staygold:['Nghe tạm bài này đi.','Hừ, cũng không tệ.'],
 speaki:['Em chọn đó! Nghe đi, nghe đi!','Bài này mở cho bạn bí ngô nghe đó!'],
 miku:['Bài này để mình hát chính nha!','Bật lên nào, cả sân vẫy tay nhé!'],
 phibi:['Chupi! Bài này nghe như mây trôi!','Phoebe chọn đó, chupi chupi!'],
 nuonuo:['...Bài này đúng nhịp.','Im nào. Nghe đoạn này.'],
 calstone:['Nhịp đều, không chệch. Bài tốt.','Nghe bài này lau nhà rất nhanh.'],
 hikari:['Nhạc chờ tàu hôm nay đây.','Bài này nghe lúc trốn việc là hợp.'],
 gummy:['Vừa nghe vừa nhào bột là nhất nha!','Nghe giòn như bánh mới nướng luôn!'],
 dream:['Bài này hợp với một chuyến đi dài.','Vì sao chọn bài này? Bí mật nhé.'],
 tamamo:['Nghe miễn phí hả? Thêm bài nữa!','Bài này không nhún thì phí quá!'],
 opera:['Nhạc cho mình bước ra đây rồi!','Nhắm mắt lại, bạn sẽ thấy mình!'],
 lappland:['To nữa lên, cho cả đồi nghe nào!','Bài này nghe lúc nửa đêm mới đã.'],
 aris:['Đây là nhạc đánh trùm phải không?','Aris nghe xong cộng mười sức mạnh!'],
 malfoid:['Hừm, bài này tạm nghe được.','Gu của mình đấy, biết chưa?']};
const COVER=[['#2f8fe0','#bfe9ff','#ff5fa2'],['#ff7a3d','#ffd76a','#c61f56'],['#6a3fd0','#ff8ad8','#ffe066'],['#12a37c','#c9f7a5','#ffffff'],['#e02f62','#ffb3c8','#fff2a8'],['#1f3f94','#5fc6ff','#ffd45e']];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const hash=s=>[...s].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,7);
/** Bìa đĩa vẽ bằng mã, mỗi tên bài một màu và một kiểu cố định. */
function cover(n){
 const h=hash(n),[a,b,c]=COVER[h%COVER.length],k=(h>>>4)%3,id='c'+h.toString(36),w=n.split(/\s+/),L=[];for(const x of w){const l=L[L.length-1];l&&(l+' '+x).length<=11?L[L.length-1]+=' '+x:L.push(x)}
 const T=L.slice(0,4),z=Math.min(20,150/Math.max(...T.map(t=>t.length))),y=60-(T.length-1)*z*.52;
 const art=k===0?[...Array(12)].map((_,i)=>`<path d="M50 104L${50+Math.cos(i*.524)*120} ${104+Math.sin(i*.524)*120}L${50+Math.cos(i*.524+.26)*120} ${104+Math.sin(i*.524+.26)*120}z" fill="#fff" opacity=".22"/>`).join('')+`<path d="M4 104a46 46 0 0 1 92 0" fill="none" stroke="${c}" stroke-width="7" opacity=".85"/><path d="M13 104a37 37 0 0 1 74 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`
  :k===1?[...Array(9)].map((_,i)=>`<circle cx="${(h>>>i)%100}" cy="${(i*37+h%60)%100}" r="${5+i%4*4}" fill="#fff" opacity=".2"/>`).join('')+`<path d="M-4 84L60 -4h26L10 104h-14z" fill="${c}" opacity=".4"/>`
  :`<path d="M0 74q25-16 50 0t50 0v30H0z" fill="${c}" opacity=".6"/><path d="M0 84q25-14 50 0t50 0v20H0z" fill="#fff" opacity=".45"/><circle cx="76" cy="22" r="13" fill="#fff" opacity=".65"/>`;
 return`<svg class="jk-cover" viewBox="0 0 100 100" role="img" aria-label="Bìa bài ${esc(n)}"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M0 0h100v100H0z" fill="url(#${id})"/>${art}<g font-family="Baloo 2,sans-serif" font-weight="800" font-size="${z}" text-anchor="middle" stroke-linejoin="round" paint-order="stroke" stroke="${k===1?'#5a1236':'#17305e'}" stroke-width="4.500" fill="#fff">${T.map((t,i)=>`<text x="50" y="${y+i*z*1.04}">${esc(t)}</text>`).join('')}</g></svg>`}
/** Phần đầu máy: dãy đèn xoè hai bên, ngôi sao ở giữa. */
function top(){
 let s='';for(const d of[-1,1])for(let i=0;i<5;i++){const u=v=>200+d*v,a=[30,58,96,124,162][i],b=[58,96,124,162,200][i],k=v=>v*.78+4,red=i%2===0;
  s+=`<path d="M${u(a)} 8L${u(b)} 8L${u(k(b))} 74L${u(k(a))} 74z" fill="${red?'#8e1f2c':'#5e4a34'}" stroke="#c3cad2" stroke-width="2.500"/>`;
  if(red)for(let j=0;j<4;j++){const t=(j+.5)/4,m=(a+b)/2;s+=`<circle class="jk-bulb" style="animation-delay:${(j*.2+i*.1).toFixed(1)}s" cx="${u(m+(k(m)-m)*t)}" cy="${8+66*t}" r="4.200" fill="#ffe9b0"/>`}
  else for(let j=0;j<4;j++){const t=(j+.12)/4,q=(j+.88)/4,e=(v,t)=>v+(k(v)-v)*t;s+=`<path class="jk-bulb" style="animation-delay:${(j*.25+i*.15).toFixed(2)}s" d="M${u(e(a+4,t))} ${8+66*t}L${u(e(b-4,t))} ${8+66*t}L${u(e(b-4,q))} ${8+66*q}L${u(e(a+4,q))} ${8+66*q}z" fill="#ffe6a3"/>`}}
 return`<svg class="jk-top" viewBox="0 0 400 104" aria-hidden="true"><path d="M0 0h400v104H0z" fill="#3a1d14"/>${s}<path d="M168 8h64l-9 66h-46z" fill="#8e1f2c" stroke="#c3cad2" stroke-width="2.500"/><rect x="178" y="12" width="44" height="15" rx="4" fill="#c3cad2"/><rect x="182" y="15" width="36" height="9" rx="2" fill="#57d46d"/><path d="M182 36h36l6 38h-48z" fill="#d5dbe1" stroke="#8b949e" stroke-width="2"/><path d="M200 41l4.700 10 11 1.300-8.100 7.500 2.200 10.900-9.800-5.500-9.800 5.500 2.200-10.900-8.100-7.500 11-1.300z" fill="#2a2024"/>
 <g fill="none" stroke="#aab3bd" stroke-width="5" stroke-linecap="round"><path d="M172 100q-38 2-58-8-14-7-4-13 9-3 10 5M228 100q38 2 58-8 14-7 4-13-9-3-10 5"/></g><g fill="#c3cad2">${[-60,-30,0,30,60].map(a=>`<path d="M200 102q-9-14 0-25 9 11 0 25z" transform="rotate(${a} 200 102)"/>`).join('')}</g></svg>`}
const LOOPS=['Không lặp','Lặp 1 bài','Lặp tất cả'],LOOPI=n=>`<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15v-2q0-5 5-5h14M26 17v2q0 5-5 5H7"/><path d="M21 3l5 5-5 5M11 29l-5-5 5-5"/></g>${n===1?'<circle cx="16" cy="16" r="6.500" fill="currentColor"/><path d="M14.500 14l2-1.500v7" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>':n?'':'<path d="M5 28L27 4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'}</svg>`;
const THUMB='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14h6v14H4z" fill="#3f7be0"/><path d="M11 14l6-11q5 1 3 8h7q3 0 2 4l-3 10q-1 3-4 3H11z" fill="#ffd36b" stroke="#c98a1c" stroke-width="1.500" stroke-linejoin="round"/></svg>';

export function fixJuke(S){const j=S.juke??={};j.vol??=.6;if(![0,1,2].includes(j.loop))j.loop=0;j.songs??=FIRST.map(n=>({n,url:'',k:0}));j.q??=[];j.h??=[];j.lk??=[];j.on??=true;j.now??=null;j.last??=null}

/** Máy nhạc thu nhỏ cho nút ở góc màn hình. */
const MINI='<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M13 14Q9 5 14 1q7 4 6 12zM35 14q4-9-1-13-7 4-6 12z" fill="#dfe7ee" stroke="#8b98a6" stroke-width="1.500"/><path d="M14.500 11q-1-5 .5-7 3 3 2.500 7zM33.500 11q1-5-.5-7-3 3-2.500 7z" fill="#f29aa8"/><path d="M4 54V28a20 20 0 0 1 40 0v26z" fill="#7a2f24" stroke="#3d1712" stroke-width="2"/><path class="jm-tube" d="M8.500 52V28a15.500 15.500 0 0 1 31 0v24" fill="none" stroke="#43c8f2" stroke-width="4"/><path d="M13 30a11 11 0 0 1 22 0z" fill="#f4c9ad"/><path d="M17 22l7 8 7-8M24 18v12" stroke="#a63d2f" stroke-width="2.500" fill="none"/><rect x="13" y="30" width="22" height="16" rx="2" fill="#ffe3ee" stroke="#c9d2da" stroke-width="2"/><g class="jm-disc"><circle cx="24" cy="38" r="6.300" fill="#26202c"/><circle cx="24" cy="38" r="2.200" fill="#f0487a"/><path d="M24 33.500v2M24 40.500v2" stroke="#fff8" stroke-width="1"/></g><path d="M14 50h20" stroke="#e8b06a" stroke-width="3" stroke-dasharray="2 2"/></svg>';

export function createJuke({root,talking,muted,pets,state,inside,walk,save,tip,sfx,onLike,onMa,coLab,oNha,vaoLab,moMay}){
 const dlg=document.createElement('dialog');dlg.id='juke';dlg.setAttribute('aria-label','Uma Jukebox');document.body.append(dlg);
 let view='main',tab='req',ask=5,going=null,press=false,stale=false,err='';
 const J=state,name=by=>by?pets[by]?.n||'Một bé':'bạn',face=by=>by&&pets[by]?`<span class="jk-face" style="background-image:url(pets/${by}-face.webp)"></span>`:'<span class="jk-face you">Bạn</span>';
 const ago=t=>{const s=(Date.now()-t)/1000;return s<60?'vừa xong':s<3600?`${s/60|0} phút trước`:s<86400?`${s/3600|0} giờ trước`:`${s/86400|0} ngày trước`};
 const song=n=>J().songs.find(s=>s.n===n),real=s=>!!(s?.url||s?.file);
 /** Bìa: ảnh nền của video nếu lấy được, không thì bìa vẽ. */
 const art=n=>{const s=song(n),id=s?.url&&ytId(s.url);return`<span class="jk-art2">${cover(n)}${id?`<img src="${thumb(id)}" alt="" referrerpolicy="no-referrer">`:''}</span>`};
 const bad=new Set;let why='',cutoff=false,cur=null;
 const player=createPlayer({end(){cur=null;next(true)},title(n){const s=J().now&&song(J().now.n);if(s?.auto&&s.url)rename(s,n)},fail(m,block){const w=J().now;why=m;cur=null;if(block)cutoff=true;else if(w)bad.add(w.n);if(w)w.t=0;last=null;change();if(!block)tip(`${w?w.n+': ':''}${m}`)},state(){last=null;if(dlg.open&&view==='main'&&!press)draw()}});
 function rename(s,n){n=n.replace(/\s+/g,' ').trim();if(!n||n===s.n){delete s.auto;return}let m=n,i=2;while(song(m)&&song(m)!==s)m=n+' '+i++;const old=s.n,j=J();s.n=m;delete s.auto;for(const o of[j.now,j.last,...j.q,...j.h,...j.lk])if(o?.n===old)o.n=m;save();last=null;if(dlg.open)draw()}
 const playing=w=>real(song(w.n))&&!bad.has(w.n)&&!(cutoff&&!song(w.n).file);

 /* ---------- Máy nhỏ ở góc, để xem và điều khiển khi đang ở khu khác ---------- */
 const mini=document.createElement('section');mini.id='jmini';mini.setAttribute('aria-label','Jukebox thu nhỏ');
 mini.innerHTML=`<div class="jm-box" id="jmbox" hidden><div class="jm-now"><span class="jm-art"></span><div><strong></strong><p class="jm-by"></p><p class="jm-q"></p></div></div><label class="jm-vol"><span>Âm lượng</span><input type="range" min="0" max="100"></label><button class="jm-loop"></button><div class="jm-act"><button class="jm-like">${THUMB}<span>Umazed!</span></button><button class="jm-next">Bài kế</button><button class="jm-open">Mở máy</button></div><button class="jm-lab" hidden>Máy thí nghiệm</button></div><span class="jm-peek" aria-hidden="true"></span><button class="jm-btn" aria-expanded="false" aria-controls="jmbox" aria-label="Jukebox">${MINI}<b hidden></b></button>`;
 root.append(mini);const jask=document.createElement('section');jask.id='jask';jask.hidden=true;jask.setAttribute('aria-label','Nghe tiếp bài lần trước');jask.setAttribute('aria-live','polite');root.append(jask);const $m=c=>mini.querySelector('.'+c);let seen='',last=null,peekT=0;
 const fold=v=>{$m('jm-box').hidden=!v;$m('jm-btn').setAttribute('aria-expanded',v);if(v)mini.classList.remove('peek')};
 function miniUi(){const j=J(),w=j.now,k=[w?.at,w?.like,j.loop,player.state==='ad',j.q.length,j.q[0]?.n,j.on,coLab()].join('|');if(k===seen&&last===j)return;{const i=mini.querySelector('input'),v=Math.round(j.vol*100);if(document.activeElement!==i&&+i.value!==v)i.value=v}
  if(last===j&&w&&!seen.startsWith(w.at+'|')&&$m('jm-box').hidden){$m('jm-peek').textContent=w.n;mini.classList.add('peek');peekT=4.5}
  seen=k;last=j;mini.classList.toggle('on',!!w);$m('jm-art').innerHTML=w?art(w.n):'';mini.querySelector('strong').textContent=w?w.n:'Chưa có bài nào';
  $m('jm-by').textContent=w&&player.state==='ad'?'Đang có quảng cáo YouTube':w?(w.by?name(w.by)+' chọn':'Bạn chọn'):'Mở máy để chọn một bài';$m('jm-q').textContent=j.q.length?`Kế tiếp: ${j.q[0].n}`:'Hàng chờ trống';
  $m('jm-lab').hidden=!coLab();$m('jm-like').disabled=!w;$m('jm-like').setAttribute('aria-pressed',!!w?.like);$m('jm-next').disabled=!w;{const l=$m('jm-loop');l.innerHTML=LOOPI(j.loop)+LOOPS[j.loop];l.setAttribute('aria-pressed',j.loop>0)}const b=mini.querySelector('.jm-btn b');b.hidden=!j.q.length;b.textContent=j.q.length;
  $m('jm-btn').setAttribute('aria-label',`Jukebox${w?', đang phát '+w.n:''}${j.q.length?`, ${j.q.length} bài chờ`:''}`)}
 $m('jm-btn').onclick=()=>fold($m('jm-box').hidden);$m('jm-like').onclick=()=>{like();miniUi()};$m('jm-next').onclick=()=>{next();miniUi()};$m('jm-loop').onclick=()=>{turnLoop();miniUi()};$m('jm-open').onclick=()=>{fold(false);api.open()};$m('jm-lab').onclick=()=>{fold(false);moMay()}; // đã tìm ra phòng thì gọi máy từ xa, không cần vào phòng

 mini.querySelector('input').oninput=e=>{J().vol=e.target.value/100;save()};
 mini.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$m('jm-box').hidden){fold(false);$m('jm-btn').focus()}});

 /* ---------- Luật ---------- */
 const HERE='thu-nong-trai-nhac-dang',at=s=>`${s/60|0}:${String((s|0)%60).padStart(2,'0')}`;let asking=false,mark=0;
 /** Vào game: bài nghe dở lần trước thì hỏi nghe tiếp. Chỉ xoay màn hình hay tải lại trong cùng thẻ thì phát tiếp luôn. */
 function recall(){const j=J(),w=j.now,can=s=>s&&(s.file||(s.url&&!window.claude));let here='';try{here=sessionStorage.getItem(HERE)||''}catch{}cur=null;player.stop();
  if(w&&can(song(w.n))){const[id,t]=here.split('|');if(+id===w.at&&Date.now()-t<30000)return hush();j.last={n:w.n,by:w.by,pos:w.pos||0,at:w.seen||w.at};j.now=null}
  if(j.last&&!can(song(j.last.n)))j.last=null;if(!j.last)return hush();
  const l=j.last;asking=true;jask.innerHTML=`${art(l.n)}<div><p>Lần trước đang nghe dở <strong>${esc(l.n)}</strong>${l.pos>=5?`, tới ${at(l.pos)}`:''} <small>(${ago(l.at)})</small>. Nghe tiếp nhé?</p><span><button class="buy" data-yes>Nghe tiếp</button><button class="buy alt" data-no>Không</button></span></div>`;jask.hidden=false}
 const hush=()=>{asking=false;jask.hidden=true;jask.innerHTML=''};
 /** Trả lời câu hỏi nghe tiếp. Không: cất vào danh sách đã nghe. */
 function answer(yes){const j=J(),l=j?.last;hush();if(!l)return;j.last=null;
  if(yes&&song(l.n)){bad.delete(l.n);const from=l.pos>=5?l.pos:0;j.now={n:l.n,by:l.by,at:Date.now(),t:0,like:false,pos:from};return change()}
  const i=j.h.findIndex(o=>o.n===l.n),o=i<0?{n:l.n,by:l.by}:j.h.splice(i,1)[0];o.at=l.at;if(l.pos>=5)o.pos=l.pos;j.h.unshift(o);j.h.length=Math.min(j.h.length,HMAX);if(j.q.length)next();else change()}
 jask.onclick=e=>{const b=e.target.closest('button');if(b)answer('yes'in b.dataset)};
 function play(n,by,again){const j=J();j.now={n,by,at:Math.max(Date.now(),(j.now?.at||0)+1),t:0,like:!!again&&j.now?.n===n&&j.now.like};if(again)return change();j.h.unshift({n,by,at:Date.now()});j.h.length=Math.min(j.h.length,HMAX);change()}
 /** Sang bài kế. auto: hết bài tự chuyển (khi đó mới áp dụng lặp 1 bài); bấm nút thì luôn đi tiếp. */
 function next(auto){const j=J(),w=j.now,ok=s=>s&&real(s)&&!bad.has(s.n)&&!(cutoff&&!s.file);
  if(auto&&j.loop===1&&w&&(ok(song(w.n))||!real(song(w.n))))return play(w.n,w.by,true);
  const q=j.q.shift();if(q)return play(q.n,q.by);
  if(j.loop===2&&j.songs.length){const i=j.songs.findIndex(s=>s.n===w?.n),L=j.songs.map((_,k)=>j.songs[(i+1+k)%j.songs.length]),s=L.find(ok)||L[0];return play(s.n,null,true)}
  j.now=null;change()}
 const turnLoop=()=>{const j=J();j.loop=(j.loop+1)%3;tip(['Tắt lặp nhạc','Lặp lại bài đang phát','Lặp cả danh sách, bài trong hàng chờ vẫn được phát trước'][j.loop]);last=null;change()};
 /** Bạn chọn thì xếp ngay sau những bài bạn đã chọn, trước bài của các bé. */
 function request(n,by){const j=J();if(asking){if(by)return null;answer(false)}if(!j.now)return play(n,by),'now';
  if(by){if(j.q.length>=QMAX||j.q.some(q=>q.by===by))return null;j.q.push({n,by})}
  else{if(j.q.filter(q=>!q.by).length>=QMAX)return null;let i=0;while(i<j.q.length&&!j.q[i].by)i++;j.q.splice(i,0,{n,by:null})}
  change();return'queue'}
 function tick(dt){const j=J();if(!j)return;miniUi();
  {const w=j.now;if(cur&&(!w||cur!==w.at)){if(!(w&&playing(w)&&song(w.n).url&&!song(w.n).file))player.stop();cur=null}if(w&&cur!==w.at&&playing(w)){const s=song(w.n);cur=w.at;why='';player.play(s.file?{file:s.file}:{yt:ytId(s.url)},w.pos)}
   if(w&&cur===w.at&&player.playing){w.pos=player.sec;w.seen=Date.now();if((mark-=dt)<0){mark=1;try{sessionStorage.setItem(HERE,w.at+'|'+w.seen)}catch{}}}player.tick(muted()?0:j.vol*(talking()?.3:1))}if(peekT>0&&(peekT-=dt)<=0)mini.classList.remove('peek');if(j.now&&!playing(j.now)&&(j.now.t+=dt)>LEN)next(true);else if(j.now&&playing(j.now)&&player.state==='off'&&(j.now.t+=dt)>12)next(true);
  if(asking||!j.on||going||(ask-=dt)>0)return;ask=j.now?18+Math.random()*26:4+Math.random()*5;
  const can=inside().filter(id=>j.now?.by!==id&&!j.q.some(q=>q.by===id));if(!can.length||!j.songs.length||j.q.length>=QMAX)return;
  const id=can[Math.random()*can.length|0],own=j;going=id;
  // mỗi bé có một bài ruột, hay chọn lại; còn lại chọn ngẫu nhiên, tránh bài vừa phát
  const fav=j.songs[hash(id)%j.songs.length],rest=j.songs.filter(s=>s.n!==j.now?.n),n=(Math.random()<.45&&fav.n!==j.now?.n?fav:rest[Math.random()*rest.length|0]||fav).n;
  walk(id,()=>{going=null;if(J()===own&&own.on&&song(n))request(n,id)})}
 function like(){const j=J(),w=j.now;if(!w||w.like)return;w.like=true;const s=song(w.n);if(s)s.k++;j.lk.unshift({n:w.n,by:w.by,at:Date.now()});j.lk.length=Math.min(j.lk.length,HMAX);sfx('pat');if(w.by)onLike(w.by);change()}
 function change(){save();if(dlg.open&&view!=='songs')press?stale=true:draw()}

 /* ---------- Giao diện ---------- */
 const head=(t,b='')=>`<header class="jk-head"><h2>${t}</h2>${b}</header>`,back='<button class="jk-back" data-v="main" data-k="back">Quay lại</button>';
 function main(){const j=J(),w=j.now,by=w?.by,d=w&&SAY[by]?.[hash(w.n+w.at)%2];
  return`<div class="jk-case">${top()}<div class="jk-silver"><div class="jk-screen"><h2 class="jk-req">${w?`Yêu cầu của ${esc(name(by))}`:'Chưa có yêu cầu nào'}</h2>
   <div class="jk-art">${w?art(w.n):'<div class="jk-empty">Chọn một bài, hoặc chờ các bé trong nhà ra chọn</div>'}</div>
   <div class="jk-talk">${by&&pets[by]?`<img src="pets/${by}-card.webp" alt="">`:''}${w?`<p>${esc(by?d||'Mình thích bài này lắm!':'Bạn đã chọn bài này cho cả nhà cùng nghe.')}</p>`:''}</div></div>
   <div class="jk-bar"><button class="jk-like" data-like data-k="like" aria-pressed="${!!w?.like}" ${w?'':'disabled'}>${THUMB}<span>Umazed!</span></button><strong>${w?song(w.n)?.k??0:0} <small>lần</small></strong><button class="jk-white" data-v="history" data-k="history">Lịch sử</button></div></div>
   <div class="jk-vol"><label><span>Âm lượng</span><input type="range" min="0" max="100" value="${Math.round(j.vol*100)}" data-vol data-k="vol"><output>${Math.round(j.vol*100)}%</output></label><button type="button" class="jk-loop" data-loop data-k="loop" aria-pressed="${j.loop>0}">${LOOPI(j.loop)}${LOOPS[j.loop]}</button></div>${w?`<p class="jk-say">${note(w)}</p>`:''}<div class="jk-ctl"><button data-v="songs" data-k="songs">Chọn bài</button><button data-v="queue" data-k="queue">Hàng chờ (${j.q.length})</button><button data-next data-k="next" ${w?'':'disabled'}>Bài kế</button></div>
   <button class="jk-switch" role="switch" aria-checked="${j.on}" data-on data-k="on"><span>Nghe yêu cầu của các bé</span><i>${j.on?'Bật':'Tắt'}</i></button>${coLab()?`<div class="jk-labs">${oNha()?'<button class="jk-lab" data-lab data-k="lab">Vào phòng thí nghiệm</button>':''}<button class="jk-lab" data-may data-k="may">Mở máy thí nghiệm</button></div>`:''}</div>`}
 /** Một câu cho biết bài này đang phát hay vì sao im lặng. */
 const note=w=>{const s=song(w.n);return!real(s)?'Bài này chưa có link hoặc file nhạc nên không có tiếng.':bad.has(w.n)?why||'Bài này không phát được.':cutoff&&!s.file?'Trang này chặn YouTube. Bài có file nhạc thì vẫn nghe được.':muted()?'Đang tắt tiếng ở góc trên.':player.playing?'Đang phát':player.state==='ad'?'YouTube đang chèn quảng cáo, nhạc sẽ phát ngay sau đó.':'Đang tải nhạc. Nếu chưa nghe thấy, bấm vào trang một lần.'};
 const row=(n,by,sub,end='')=>`<li>${art(n)}${by===undefined?'':face(by)}<div><strong>${esc(n)}</strong>${sub}</div>${end}</li>`;
 function history(){const j=J(),l=tab==='req'?j.h:j.lk,b=(k,t)=>`<button role="tab" data-tab="${k}" data-k="tab${k}" aria-selected="${tab===k}">${t}</button>`;
  return head('Lịch sử',back)+`<div class="jk-tabs" role="tablist">${b('like','Đã khen Umazed')}${b('req','Đã yêu cầu')}</div><ul class="jk-list">${l.map(o=>row(o.n,o.by,`<p>${esc(o.by?name(o.by):'Bạn')}</p><p class="jk-when"><span>${tab==='req'?o.pos?'Nghe tới '+at(o.pos):'Yêu cầu':'Khen lúc'}</span>${ago(o.at)}</p>`)).join('')||`<li class="jk-none">${tab==='req'?'Chưa có bài nào được yêu cầu.':'Bấm Umazed! khi đang nghe để lưu bài vào đây.'}</li>`}</ul>`}
 function queue(){const j=J();return head('Hàng chờ',back)+`<ul class="jk-list">${j.now?row(j.now.n,j.now.by,'<p>Đang phát</p>'):''}${j.q.map((q,i)=>row(q.n,q.by,`<p>${i+1}. ${esc(q.by?name(q.by):'Bạn')} chọn</p>`,`<span class="jk-act"><button data-up="${i}" data-k="up${i}" aria-label="Đưa ${esc(q.n)} lên trước" ${i?'':'disabled'}>▲</button><button data-del="${i}" data-k="del${i}" aria-label="Bỏ ${esc(q.n)} khỏi hàng chờ">×</button></span>`)).join('')}${j.now||j.q.length?'':'<li class="jk-none">Hàng chờ đang trống.</li>'}</ul><p class="jk-note">Bài không có link hoặc file nhạc được giữ ${LEN} giây rồi chuyển.</p>`}
 function songs(){const j=J();return head('Chọn bài',back)+`<form class="jk-add"><label>Link YouTube hoặc YouTube Music<input name="u" maxlength="300" autocomplete="off" inputmode="url"></label><label>Tên bài, bỏ trống thì lấy tên video<input name="n" maxlength="60" autocomplete="off"></label><label class="jk-file">Hoặc chọn file nhạc trên máy (MP3)<input name="f" type="file" accept="audio/*"></label><p class="jk-err" role="alert">${esc(err)}</p><button class="jk-go">Thêm vào danh sách</button></form>
  <ul class="jk-list">${j.songs.map((s,i)=>row(s.n,undefined,`<p>${s.file?'File nhạc':s.url?'YouTube':'Chưa có nhạc'}, ${s.k} lần Umazed</p>`,`<span class="jk-act"><button class="jk-pick" data-pick="${i}" data-k="pick${i}" aria-label="Chọn ${esc(s.n)}">Chọn</button><button data-rm="${i}" data-k="rm${i}" aria-label="Xoá ${esc(s.n)} khỏi danh sách">×</button></span>`)).join('')||'<li class="jk-none">Danh sách trống. Thêm một bài ở trên.</li>'}</ul>`}
 function draw(){stale=false;const k=document.activeElement?.dataset?.k,sc=dlg.querySelector('.jk-list')?.scrollTop||0,v=dlg.dataset.view;dlg.dataset.view=view;
  dlg.innerHTML=`<button class="jk-x" data-x data-k="x" aria-label="Đóng">×</button><div class="jk-body">${({main,history,queue,songs})[view]()}</div>`;
  if(v===view){const l=dlg.querySelector('.jk-list');if(l)l.scrollTop=sc}
  if(k&&dlg.open)(dlg.querySelector(`[data-k="${k}"]:not(:disabled)`)||dlg.querySelector('[data-k=back],[data-k=x]')).focus({preventScroll:true})}
 dlg.addEventListener('pointerdown',()=>press=true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>setTimeout(()=>{press=false;if(stale&&dlg.open)draw()}),true);
 dlg.addEventListener('click',e=>{if(e.target===dlg)return dlg.close();const b=e.target.closest('button');if(!b)return;const D=b.dataset,j=J();
  if('x'in D)return dlg.close();if('lab'in D){dlg.close();return vaoLab()}if('may'in D){dlg.close();return moMay()}if(D.v){view=D.v;err='';return draw()}if(D.tab){tab=D.tab;return draw()}
  if('like'in D)return like();if('loop'in D){e.preventDefault();return turnLoop()}if('next'in D)return next();if('on'in D){j.on=!j.on;return change()}
  if(D.up){const i=+D.up;[j.q[i-1],j.q[i]]=[j.q[i],j.q[i-1]];return change()}if(D.del){j.q.splice(+D.del,1);return change()}
  if(D.pick){const s=j.songs[+D.pick],r=request(s.n,null);sfx(r?'coin':'no');if(r==='now'){view='main';return draw()}err='';b.textContent=r?'Đã xếp':'Đầy rồi';return}
  if(D.rm){const[s]=j.songs.splice(+D.rm,1);if(s.file)dropFile(s.file);j.q=j.q.filter(q=>q.n!==s.n);save();return draw()}});
 dlg.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,F=f.elements,u=F.u.value.trim(),j=J(),id=u&&ytId(u),au=F.f.files[0];let n=F.n.value.trim().replace(/\s+/g,' ');
  if(u&&onMa(u)){F.u.value='';return dlg.close()}
  err=!n&&!u&&!au?'Dán link, chọn file nhạc, hoặc nhập tên bài.':n&&song(n)?'Bài này đã có trong danh sách.':u&&!id?'Không nhận ra link YouTube này.':id&&j.songs.some(s=>s.url&&ytId(s.url)===id)?'Link này đã có trong danh sách.':au&&au.size>40e6?'File này lớn quá, chọn file dưới 40 MB.':j.songs.length>=200?'Danh sách đã đủ 200 bài.':'';
  if(err){f.querySelector('.jk-err').textContent=err;return}
  const s={n:n||(au?au.name.replace(/\.[^.]+$/,'').slice(0,60):'YouTube '+id),url:id?'https://youtu.be/'+id:'',k:0};let m=s.n,i=2;while(song(m))m=s.n+' '+i++;s.n=m;
  if(au){s.file='f'+Date.now().toString(36);try{await saveFile(s.file,au)}catch{f.querySelector('.jk-err').textContent='Trình duyệt không lưu được file này.';return}}
  if(id&&!n)s.auto=true;j.songs.unshift(s);save();sfx('coin');draw();dlg.querySelector('[name=u]').focus();
  if(s.auto&&!cutoff)askTitle(id).then(t=>{if(t&&s.auto&&J().songs.includes(s))rename(s,t)})});
 dlg.addEventListener('input',e=>{if('vol'in e.target.dataset){J().vol=e.target.value/100;e.target.nextElementSibling.textContent=e.target.value+'%';save();last=null}});
 for(const w of[dlg,mini,jask])w.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&e.target.closest('.jk-art2'))e.target.remove()},true);
 const api={halt(){player.stop()},tick,request,next,fold,recall,answer,get asking(){return asking},open(){if(!J())return;view='main';err='';draw();if(!dlg.open)dlg.showModal();dlg.querySelector('[data-k=songs]').focus({preventScroll:true})},close(){going=null;hush();fold(false);if(dlg.open)dlg.close()}};
 return api}
