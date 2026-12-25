// PHÁT NHẠC cho Jukebox, chỉ lấy tiếng: link YouTube (khung phát ẩn ngoài màn hình) hoặc file nhạc trên máy.
// Trên claude.ai trình phát YouTube bị chặn, khi đó chỉ file nhạc phát được.
const DB='thu-nong-trai-nhac',ST='files';
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(m,f)=>{const d=await idb();try{return await new Promise((ok,no)=>{const q=f(d.transaction(ST,m).objectStore(ST));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}finally{d.close()}};
export const saveFile=(id,blob)=>tx('readwrite',s=>s.put(blob,id)),dropFile=id=>tx('readwrite',s=>s.delete(id)).catch(()=>{}),readFile=id=>tx('readonly',s=>s.get(id));
/** Link YouTube hoặc YouTube Music hợp lệ thì trả về mã video, không thì null. */
export function ytId(u){let x;try{x=new URL(/^https?:/i.test(u)?u:'https://'+u)}catch{return null}const h=x.hostname.replace(/^(www|m|music)\./,'');const i=h==='youtu.be'?x.pathname.slice(1):/^youtube(-nocookie)?\.com$/.test(h)?x.searchParams.get('v')||x.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1]:null;return/^[\w-]{11}$/.test(i||'')?i:null}
export const thumb=id=>`https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const WHY={2:'Link này không đúng.',5:'Video này không phát được.',100:'Video đã bị xoá hoặc để riêng tư.',101:'Chủ video không cho phát ở trang khác.',150:'Chủ video không cho phát ở trang khác.',153:'YouTube từ chối trang này.'};
function frame(id,play,from=0){const f=document.createElement('iframe'),q=new URLSearchParams({enablejsapi:1,autoplay:play?1:0,controls:0,playsinline:1,rel:0});if(/^https?:/.test(location.origin))q.set('origin',location.origin);if(from>0)q.set('start',from|0);
 f.src=`https://www.youtube.com/embed/${id}?${q}`;f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';f.title='Nhạc Jukebox';f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;left:-400px;top:0;width:320px;height:200px;opacity:0;pointer-events:none;border:0';
 const hi=()=>post(f,{event:'listening',id:'jk',channel:'widget'});f.onload=hi;f.hi=setInterval(hi,700);document.body.append(f);return f}
const post=(f,m)=>{try{f.contentWindow.postMessage(JSON.stringify(m),'*')}catch{}},cmd=(f,func,args=[])=>post(f,{event:'command',func,args,id:'jk',channel:'widget'});
const read=e=>{let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch{return null}return d&&typeof d==='object'?d:null};
const kill=f=>{if(f){clearInterval(f.hi);f.remove()}};

/** Hỏi tên thật của video. Không hỏi được thì trả về null. */
export const askTitle=async id=>{try{const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)),t=r.ok&&(await r.json()).title;if(t)return String(t).slice(0,60)}catch{}return askFrame(id)};
const askFrame=id=>new Promise(ok=>{const f=frame(id,false),end=v=>{clearTimeout(t);removeEventListener('message',on);kill(f);ok(v)},t=setTimeout(()=>end(null),9000);
 function on(e){if(e.source!==f.contentWindow)return;const d=read(e),n=d?.info?.videoData?.title;if(n)end(String(n).slice(0,60));else if(d?.event==='onError')end(null)}addEventListener('message',on)});

/** on: {end(), title(tên), fail(lý do, chặn hẳn?)} */
export function createPlayer(on){
 let f=null,ready=false,t0=0,au=null,url='',cur=null,had='',ps=null,rt=0,tw=0,asked=false,vol=.6,sent=-1,tap=false,state='off',want=false,sec=0,start0=0; // sec: đang nghe tới giây thứ mấy
 const set=s=>{if(s==='wait')tw=performance.now();if(state!==s){state=s;on.state?.(s)}};
 addEventListener('message',e=>{if(!f||e.source!==f.contentWindow)return;const d=read(e);if(!d)return;
  if(['onReady','initialDelivery','infoDelivery'].includes(d.event)&&!ready){ready=true;rt=performance.now();clearInterval(f.hi);sent=-1;for(const n of['onStateChange','onError'])cmd(f,'addEventListener',[n])}
  const s=d.event==='onStateChange'?d.info:d.info?.playerState;if(typeof s==='number')ps=s;if(cur&&ps===1&&d.info?.currentTime>0)sec=d.info.currentTime;
  // YouTube chèn quảng cáo: video chưa bắt đầu (-1) mà đồng hồ vẫn chạy
  if(cur&&ps===-1&&d.info?.currentTime>.6&&!(d.info.currentTime>=start0-1&&start0))set('ad');
  if(d.info?.videoData?.title&&cur?.yt&&d.info.videoData.video_id===cur.yt)on.title(String(d.info.videoData.title).slice(0,60));
  if(s===1)set('play');else if(s===2&&want&&state==='play')cmd(f,'playVideo');else if(s===0&&cur&&state!=='wait'){cur=null;set('off');on.end()}
  if(d.event==='onError'&&cur){cur=null;want=false;had='';set('off');on.fail(WHY[d.info]||'YouTube báo lỗi '+d.info,false)}});
 const touch=()=>{tap=true;if(want&&state==='wait'){if(f)cmd(f,'playVideo');au?.play().catch(()=>{})}};for(const n of['pointerdown','keydown'])addEventListener(n,touch,true);
 function stop(){want=false;cur=null;had='';ps=null;kill(f);f=null;ready=false;if(au){au.pause();au.src='';au=null}if(url){URL.revokeObjectURL(url);url=''}set('off')}
 /** src: {yt} hoặc {file}; from: phát từ giây thứ mấy. Trả về false nếu bài không có nguồn phát. */
 function play(src,from=0){sec=start0=from=Math.max(0,+from||0);
  // Giữ một trình phát cho mọi bài: lặp thì tua về đầu, bài khác thì nạp vào chính nó
  if(src?.yt&&f&&ready){const same=had===src.yt;cur=src;had=src.yt;want=asked=true;ps=null;t0=performance.now();set('wait');if(same){cmd(f,'seekTo',[from,true]);cmd(f,'playVideo')}else{cmd(f,'cueVideoById',[src.yt,from|0]);asked=false;rt=performance.now()+400}return true} // nạp chờ rồi tick mới ra lệnh phát, như bài đầu
  stop();if(!src?.yt&&!src?.file)return false;cur=src;want=true;sent=-1;set('wait');
  if(src.yt){had=src.yt;asked=false;f=frame(src.yt,false,from); // nạp ở trạng thái chờ rồi mới ra lệnh phát trong tick, như game Đấu Trường Tinh Vân
   t0=performance.now();return true}
  readFile(src.file).then(b=>{if(cur!==src)return;if(!b)throw 0;url=URL.createObjectURL(b);au=new Audio(url);au.volume=vol;if(from)au.onloadedmetadata=()=>{if(from<au.duration-2)au.currentTime=from};au.onended=()=>{if(cur===src){cur=null;set('off');on.end()}};au.onplaying=()=>set('play');au.onerror=()=>{if(cur===src){cur=null;set('off');on.fail('File nhạc này không phát được.',false)}};return au.play().catch(()=>{})}).catch(()=>{if(cur===src){cur=null;set('off');on.fail('Không tìm thấy file nhạc trên máy này.',false)}});return true}
 /** level: 0..1, đã tính tắt tiếng và nhường giọng các bé. */
 function tick(level){vol=level;if(au)au.volume=Math.min(1,level);if(!f)return;
  if(!ready){if(performance.now()-t0>9000&&cur){const w=cur;stop();on.fail('Trang này chặn trình phát YouTube. Bài có file nhạc thì vẫn nghe được.',true,w)}return}
  if(want&&!asked&&performance.now()-rt>250){asked=true;t0=performance.now();cmd(f,'playVideo')}
  // Bài kẹt mãi không phát, YouTube cũng không báo lỗi: bỏ qua (chưa bấm vào trang lần nào thì là do trình duyệt, cứ chờ)
  if(cur?.yt&&want&&tap&&state==='wait'&&performance.now()-tw>15000){cur=null;want=false;had='';set('off');on.fail('Bài này không phát được ở đây, thử link khác nhé.',false);return}
  const v=Math.round(level*100);if(v!==sent){sent=v;cmd(f,'setVolume',[v]);v?cmd(f,'unMute'):cmd(f,'mute')}if(want&&state==='wait'&&tap&&performance.now()-t0>1500){t0=performance.now();cmd(f,'playVideo')}}
 return{play,stop,tick,get state(){return state},get playing(){return state==='play'},get sec(){return au?au.currentTime||sec:sec}}}
