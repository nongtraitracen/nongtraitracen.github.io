// CUỘN BẰNG TAY khi khung bị xoay (xem xoay.html).
// Trình duyệt tính hướng vuốt theo màn hình thật nên không cuộn được danh sách nằm trong khung xoay, phải tự cuộn.
const on=()=>{try{const t=window.frameElement?.style.transform;return!!t&&t!=='none'}catch{return false}},mark=()=>document.documentElement.classList.toggle('xoay',on());mark();addEventListener('resize',mark);
let g=null,raf=0;
const can=(e,k)=>{const s=getComputedStyle(e),o=k==='y'?s.overflowY:s.overflowX;return/auto|scroll/.test(o)&&(k==='y'?e.scrollHeight-e.clientHeight:e.scrollWidth-e.clientWidth)>1};
const find=(e,k)=>{for(;e&&e.nodeType===1;e=e.parentElement)if(can(e,k))return e;return null};
const move=(e,k,d)=>{const p=k==='y'?'scrollTop':'scrollLeft',b=e[p];e[p]=b+d;return e[p]!==b};
addEventListener('touchstart',e=>{cancelAnimationFrame(raf);g=null;if(!on()||e.touches.length!==1||e.target.closest?.('canvas#cv,input[type=range]'))return;const t=e.touches[0];g={x:t.clientX,y:t.clientY,at:e.target,el:null,k:'',v:0,t:performance.now()}},{passive:true,capture:true});
addEventListener('touchmove',e=>{if(!g||e.touches.length!==1)return;const t=e.touches[0],dx=g.x-t.clientX,dy=g.y-t.clientY;
 if(!g.k){if(Math.hypot(dx,dy)<7)return;g.k=Math.abs(dy)>=Math.abs(dx)?'y':'x';g.el=find(g.at,g.k);if(!g.el){g=null;return}}
 if(e.cancelable)e.preventDefault();const d=g.k==='y'?dy:dx,n=performance.now(),dt=Math.max(1,n-g.t);move(g.el,g.k,d);g.v=g.v*.5+d/dt*.5;g.x=t.clientX;g.y=t.clientY;g.t=n},{passive:false,capture:true});
const end=()=>{const q=g;g=null;if(!q?.el||performance.now()-q.t>80||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let v=Math.max(-3,Math.min(3,q.v)),last=performance.now(),rest=0;
 const run=n=>{const dt=Math.min(40,n-last);last=n;rest+=v*dt;const w=Math.trunc(rest);rest-=w;v*=Math.exp(-dt/280);if((w&&!move(q.el,q.k,w))||Math.abs(v)<.03)return;raf=requestAnimationFrame(run)};raf=requestAnimationFrame(run)};
addEventListener('touchend',end,{passive:true,capture:true});addEventListener('touchcancel',()=>g=null,{passive:true,capture:true});
