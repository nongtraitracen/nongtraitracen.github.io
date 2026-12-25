// Trồng cây: số liệu, luật lớn và hình vẽ. Hàm thuần, không đụng DOM.
// Luống farm: p={p,g,w,k}. Hố vườn cây: t={k,g,w,f,n}.

/* ---------- Số liệu ---------- */
// seed: giá hạt; time: giây lớn (khi đủ nước); yield: số sản phẩm; sell: giá bán một sản phẩm; waters: số lần tưới
// Lãi mỗi ô mỗi phút khi tưới ngay: 7,2 / 8,8 / 9,8 / 12 / 14
export const CROPS={
 carrot:{n:'Cà rốt',seed:0,time:50,yield:2,sell:3,waters:2,say:'Hạt miễn phí, lớn nhanh. Dùng cho ăn hoặc bán'},
 strawberry:{n:'Dâu tây',seed:4,time:75,yield:3,sell:5,waters:2,say:'Bụi thấp, mỗi lần hái được 3 quả'},
 corn:{n:'Bắp',seed:6,time:110,yield:3,sell:8,waters:2,say:'Cao và chắc, mỗi lần bẻ được 3 trái'},
 sunflower:{n:'Hướng dương',seed:10,time:150,yield:2,sell:20,waters:2,say:'Lớn chậm mà bán được giá'},
 pumpkin:{n:'Bí đỏ',seed:15,time:210,yield:2,sell:32,waters:2,say:'Lâu nhất nhưng lời nhất'}};
// time: giây tới trưởng thành; every: giây ra một quả; max: số quả treo tối đa
export const TREES={
 apple:{n:'Táo',seed:40,time:120,every:25,max:3,sell:5,say:'Dễ trồng, nhanh có quả'},
 cherry:{n:'Anh đào',seed:50,time:140,every:24,max:3,sell:6,say:'Hoa hồng nhạt, quả chín từng chùm'},
 orange:{n:'Cam',seed:70,time:170,every:28,max:3,sell:8,say:'Tán tròn xanh đậm, quả mọng nước'},
 peach:{n:'Đào',seed:90,time:200,every:32,max:3,sell:12,say:'Lớn chậm, quả ngọt và quý nhất'}};

/* ---------- Biểu tượng 32x32, cùng cú pháp với ICON trong game.js ---------- */
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const petals=(n,r,a,b,f)=>[...Array(n)].map((_,i)=>`<ellipse cx="16" cy="${16-r}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${i*360/n} 16 16)"/>`).join('');
export const CICON={
 carrot:P('M20 11q4 4-1 9T4 29q2-10 8-15t8-3z','#ff8a2b')+L('M12 17l3 2M9 22l3 2','#d9651a',1.8)+P('M19 13q-2-8 1-10 2 3 1 7 4-6 8-5 0 5-6 6 5 0 6 2-4 3-10 0z','#3f9b36'),
 strawberry:P('M16 30C7 26 3 17 5 12q2-4 11-4t11 4c2 5-2 14-11 18z','#ee3148')+P('M7 12q-2 8 5 14-1-7-1-15z','#ff6f7d')+L('M12 15v1M20 15v1M16 19v1M11 21v1M21 21v1M16 25v1','#ffe08a',2)+P('M16 7q-4-4-10-1 2 2 1 5 4 1 5-1 2 1 4 4 2-3 4-4 1 2 5 1-1-3 1-5-6-3-10 1z','#3f9b36')+L('M16 8V3','#2f7a2c',2.6),
 corn:P('M16 2q7 4 7 14t-7 14q-7-4-7-14T16 2z','#ffc93c')+L('M13 7v18M19 7v18','#e59a1c',1.4)+L('M10 11h12M9.500 16h13M10 21h12','#e59a1c',1.4)+P('M16 31Q3 28 5 12q7 5 11 19z','#58a83f')+P('M16 31q13-3 11-19-7 5-11 19z','#3f8b34'),
 sunflower:petals(12,10.5,3,5,'#ffb01f')+petals(6,9.5,2.6,4.6,'#ffd84a')+C(16,16,7.2,'#6d3f1b')+C(16,16,4.6,'#8f5a2a')+C(14.5,14.5,1.2,'#c98a4c')+C(18,15.5,1.2,'#c98a4c')+C(15.8,18,1.2,'#c98a4c'),
 pumpkin:P('M15 10q-1-5 3-8l3 2q-3 2-2 6z','#3f8b34')+'<ellipse cx="9" cy="19" rx="7.500" ry="9.500" fill="#e56f12"/><ellipse cx="23" cy="19" rx="7.500" ry="9.500" fill="#e56f12"/><ellipse cx="12.500" cy="19" rx="6.500" ry="10" fill="#ff8f22"/><ellipse cx="19.500" cy="19" rx="6.500" ry="10" fill="#ff8f22"/><ellipse cx="16" cy="19.500" rx="5" ry="10" fill="#ffab45"/>'+L('M6 15q-1 3 0 6','#ffc27a',2),
 apple:P('M16 10q-5-4-9-1c-6 4-3 20 5 21q2 0 4-1 2 1 4 1c8-1 11-17 5-21q-4-3-9 1z','#e5303f')+P('M9 12q-4 4-1 11','none','stroke="#ff8d92" stroke-width="2.600" stroke-linecap="round"')+L('M16 11q0-5 2-8','#6d3f1b',2.6)+P('M18 7q3-5 9-4-2 6-9 4z','#4fae3f'),
 orange:C(16,18,12.5,'#f57f17')+C(15,17,10.5,'#ff9d2e')+L('M8.500 16q1-4 4-6','#ffd08a',2.6)+C(20,22,1,'#e56f12')+C(15,24,1,'#e56f12')+C(22,16,1,'#e56f12')+P('M16 8q2-6 10-5-2 7-10 5z','#2f8a3c')+L('M16 9V5','#6d3f1b',2.4),
 cherry:L('M10 20Q12 9 21 4M23 21Q24 11 21 4','#4c8a34',2.4)+P('M21 5q-8-4-13 1 7 4 13-1z','#58a83f')+C(9.5,23,7,'#c9163c')+C(23,24,7,'#e0264c')+L('M6 22q0-2 2-3M19.500 23q0-2 2-3','#ff9db0',2),
 peach:P('M16 9C6 4 1 14 4 21q3 8 12 10 9-2 12-10c3-7-2-17-12-12z','#ff9f7a')+P('M16 9c10-5 15 5 12 12q-3 8-12 10 6-11 0-22z','#f9707f')+L('M16 10q5 9 1 19','#d94f66',1.6)+L('M8 14q-2 3-1 6','#ffd9bd',2.6)+P('M16 9q2-7 11-6-2 8-11 6z','#5fae3a')+L('M16 10V5','#6d3f1b',2.4),
 seed:P('M8 9h16l3 18q-11 5-22 0z','#e8c98a')+P('M8 9q8 4 16 0l-1-6q-7 3-14 0z','#c98a45')+L('M9 9q7 3 14 0','#8a5523',2)+L('M16 26v-7','#2f8a2c',2.4)+P('M16 20q-6 1-7-5 7-1 7 5zM16 19q0-6 7-6 0 7-7 6z','#4fae3f'),
 sapling:P('M8 21h16l-2 9H10z','#c4622d')+P('M6 18h20v5H6z','#e07b3f')+L('M16 18V9','#7a451c',2.6)+P('M16 13Q6 14 5 6q10-1 11 7z','#4fae3f')+P('M16 11Q16 2 26 2q1 9-10 9z','#6cc24f')};
/** Tra chung mọi sản phẩm: tên, giá bán, hình (chuỗi svg con). kind: 'crop' | 'tree'. */
export const ALL=Object.fromEntries([['crop',CROPS],['tree',TREES]].flatMap(([kind,o])=>Object.entries(o).map(([k,v])=>[k,{n:v.n,sell:v.sell,icon:CICON[k],kind}])));

/* ---------- Luật luống farm ---------- */
const kind=p=>CROPS[p.k]?p.k:'carrot'; // bản lưu cũ không có k
export function plant(p,k='carrot'){if(p.p||!CROPS[k])return false;Object.assign(p,{p:1,g:0,w:0,k});return true}
export function water(p){if(state(p)!=='dry')return false;p.w=1;return true}
/** Cây chỉ lớn khi đất ướt. Đất khô lại mỗi khi qua mốc 1/waters (waters=2: mốc 0,5). Trả về true đúng lúc vừa chín. */
export function tickPlot(p,dt){
 if(!p.p||p.g>=1||!p.w)return false;
 const{time,waters}=CROPS[kind(p)],next=(Math.floor(p.g*waters)+1)/waters;p.g+=dt/time;
 if(p.g<next)return false;
 if(next<1){p.g=next;p.w=0;return false}
 p.g=1;return true}
/** Chưa chín thì n=0 và luống giữ nguyên. */
export function harvest(p){const k=kind(p);if(state(p)!=='ripe')return{k,n:0};Object.assign(p,{p:0,g:0,w:0});return{k,n:CROPS[k].yield}}
export function state(p){return!p.p?'empty':p.g>=1?'ripe':p.w?'grow':'dry'}

/* ---------- Luật cây ăn quả ---------- */
export function plantTree(t,k){if(TREES[t.k]||!TREES[k])return false;Object.assign(t,{k,g:0,w:0,f:0,n:0});return true}
/** Tưới được cả khi còn quả trên cây, miễn đất đang khô và cây còn việc để lớn. */
export function waterTree(t){const d=TREES[t.k];if(!d||t.w||t.n>=d.max)return false;t.w=1;return true}
/** Lớn: tưới lúc đầu và ở mốc 0,5. Trưởng thành: đất ướt thì ra quả tới max. Trả về số quả vừa chín. */
export function tickTree(t,dt){
 const d=TREES[t.k];if(!d||!t.w)return 0;
 if(t.g<1){const next=t.g<.5?.5:1;t.g+=dt/d.time;if(t.g<next)return 0;dt=(t.g-next)*d.time;t.g=next;if(next<1){t.w=0;return 0}}
 if(t.n>=d.max)return 0;
 t.f+=dt/d.every;let r=0;while(t.f>=1-1e-9&&t.n<d.max){t.f=Math.max(0,t.f-1);t.n++;r++}
 if(t.n>=d.max)t.f=0;return r}
/** Hái hết quả chín. Hái xong đất khô, phải tưới lại; quả non đang lớn vẫn giữ. */
export function pick(t){const n=TREES[t.k]?t.n:0;if(n){t.n=0;t.w=0}return{k:t.k,n}}
export function dig(t){Object.assign(t,{k:null,g:0,w:0,f:0,n:0})}
export function treeState(t){return!TREES[t.k]?'empty':t.n>0?'ripe':t.w?'grow':'dry'}

/* ---------- Bút vẽ ---------- */
const TAU=Math.PI*2;
const ell=(c,x,y,a,b,f,q=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,q,0,TAU);c.fill()};
const line=(c,f,w,x,y,...q)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);q.length>2?c.quadraticCurveTo(...q):c.lineTo(...q);c.stroke()};
const poly=(c,f,...p)=>{c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill()};
/** Lá nhọn mọc từ (x,y), góc a (0 = hướng lên), dài l, rộng w. */
function leaf(c,x,y,a,l,w,f,rib){const s=Math.sin(a),k=-Math.cos(a),X=x+s*l,Y=y+k*l,mx=x+s*l*.45,my=y+k*l*.45;c.fillStyle=f;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(mx-k*w,my+s*w,X,Y);c.quadraticCurveTo(mx+k*w,my-s*w,x,y);c.fill();if(rib)line(c,rib,1.2,x,y,x+s*l*.75,y+k*l*.75)}
function flower(c,x,y,r,f,m){for(let i=0;i<5;i++)ell(c,x+Math.sin(i*TAU/5)*r*.62,y-Math.cos(i*TAU/5)*r*.62,r*.5,r*.5,f);ell(c,x,y,r*.36,r*.36,m)}
/** Lá dài cong rủ của cây bắp. */
function blade(c,x,y,dx,h,f){c.fillStyle=f;c.beginPath();c.moveTo(x,y+2);c.quadraticCurveTo(x+dx*.5,y-h*1.9,x+dx,y-h*.1);c.quadraticCurveTo(x+dx*.5,y-h*.7,x,y-4);c.fill()}
const lerp=(a,b,q)=>a+(b-a)*q;
/** Giai đoạn 0..3 và độ lớn 0..1 bên trong giai đoạn. */
const phase=g=>g>=1?[3,1]:g>=.62?[2,(g-.62)/.38]:g>=.28?[1,(g-.28)/.34]:[0,g/.28];

/* ---------- Cây ruộng: gốc ở (0,0), vẽ theo ô r=37 ---------- */
const DRAW={
 // lá mảnh như lông chim, chín thì vai củ cam nhô khỏi đất
 carrot(c,s,q,w){
  const h=[lerp(7,13,q),lerp(16,23,q),lerp(26,32,q),34][s],tuft=(x,k)=>{for(const a of s?[-.8,.8,-.4,.4,0]:[-.45,.45]){const X=x+a*h*.72*k+w,Y=-3-h*k*(1-Math.abs(a)*.32),f=!s?(a<0?'#6cc24f':'#4fae3f'):a<0?'#4fae3f':a?'#2f8a2c':'#6cc24f';line(c,f,s?2.6:2.4,x,-2,x+a*5,-h*.6*k,X,Y);if(s)for(const u of[.5,.75]){const m=x+(X-x)*u,n=Y*u-2;line(c,f,2.2,m,n,m-4,n-4);line(c,f,2.2,m,n,m+4,n-4)}ell(c,X,Y,s?2.8:2.2,s?2.8:2.2,f)}};
  if(s<3){tuft(0,1);if(s===2)ell(c,0,-1,6,3.5,'#f08a3a');return}
  for(const x of[-12,12]){tuft(x,.86);ell(c,x,0,9.5,7.5,'#d9651a');ell(c,x,-1.5,9,7,'#ff8a2b');ell(c,x-3,-4,3.4,2,'#ffb978');line(c,'#d9651a',1.5,x+2,0,x+6,-1);line(c,'#d9651a',1.5,x-5,2.5,x-1,2.5)}},
 // bụi thấp lá chẻ ba, hoa trắng, quả đỏ to nằm mép trước
 strawberry(c,s,q,w){
  const tri=(x,y,r,f,g)=>{line(c,'#5a9a3a',2,x*.25,0,x*.7,y*.9,x,y);ell(c,x-r*.8,y+r*.1,r*.82,r*.7,f);ell(c,x+r*.8,y+r*.1,r*.82,r*.7,f);ell(c,x,y-r*.6,r*.82,r*.85,g);line(c,'#2f7a2c',1,x,y+r*.2,x,y-r*.9)};
  if(!s){const r=lerp(2.6,4.6,q);tri(-6,-6-q*3,r,'#3f9b36','#58b548');tri(6,-7-q*3,r,'#3f9b36','#58b548');return}
  const r=[0,lerp(5,7,q),7.6,8][s],k=[0,lerp(.75,1,q),1.05,1.1][s];
  for(const[x,y]of[[-9,-20],[10,-21],[-20,-10],[20,-10],[0,-13]])tri(x*k+w*.5,y*k,r,'#35883a','#4aa544');
  if(s===2){for(const[x,y]of[[-13,-17],[14,-18],[1,-24]])flower(c,x+w*.5,y,5.6,'#fff','#ffc93c');for(const x of[-8,9])ell(c,x,-2,3+q*2,4+q*2,'#dff0a8')}
  if(s===3)for(const[x,y,z]of[[0,-8,1],[-17,-2,1],[17,-2,1]]){c.fillStyle='#e8263f';c.beginPath();c.moveTo(x,y+10*z);c.bezierCurveTo(x-13,y+2,x-9,y-9,x,y-7);c.bezierCurveTo(x+9,y-9,x+13,y+2,x,y+10*z);c.fill();ell(c,x-3.5,y-3,2.2,3,'#ff7f8b');for(const[a,b]of[[3,-2],[-1,1.5],[3,3.5],[-4,2.5]])ell(c,x+a,y+b,.9,1.1,'#ffe08a');for(const a of[-1.1,0,1.1])leaf(c,x,y-5,a*1.25,6.5,3,'#6cc24f')}},
 // thân đứng cao nhất, lá dài rủ, bắp vàng bóc vỏ
 corn(c,s,q,w){
  if(!s){const h=lerp(6,14,q);leaf(c,0,0,.12,h+3,3.6,'#7fce4e');leaf(c,0,-1,-.75,h*.75,2.8,'#4fae3f');if(q>.5)leaf(c,0,-1,.95,h*.7,2.8,'#4fae3f');return}
  const h=[0,lerp(18,30,q),lerp(40,48,q),50][s];
  for(const[x,k]of s===1?[[0,1]]:[[-10,.94],[11,1]]){const H=h*k,X=x+w;line(c,'#3f8b34',4,x,0,x,-H*.5,X,-H);line(c,'#7fce4e',1.4,x-1,-1,x-1,-H*.5,X-1,-H+2);
   blade(c,x,-H*.12,-19,13,'#2f8a3c');blade(c,x,-H*.22,19,14,'#3f9b36');blade(c,x+w*.4,-H*.5,-18,14,'#4fae3f');blade(c,x+w*.6,-H*.62,17,13,'#6cc24f');
   if(s===1){leaf(c,X,-H+3,.1,11,3.6,'#7fce4e')}
   else for(const a of[-.7,-.25,.25,.7])line(c,'#e2b84e',2.2,X,-H+2,X+a*13,-H-9+Math.abs(a)*4)}
  const ear=(x,y,a,z)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(z,z);
   if(s===2){ell(c,0,-7,4.6,9.5,'#7fc24a');line(c,'#4a8f35',1.2,0,0,0,-13);for(const d of[-3,0,3])line(c,'#e58aa0',1.6,0,-15,d,-20)}
   else{ell(c,0,-10,6,11.5,'#e59a1c');ell(c,-.6,-10.5,5.2,10.8,'#ffcf3f');for(const v of[-16,-12.5,-9,-5.5])line(c,'#e8a526',1.1,-4.6,v,4.4,v);line(c,'#e8a526',1.1,-1.8,-20,-1.8,-2);line(c,'#e8a526',1.1,1.8,-20,1.8,-2);leaf(c,0,2,-.5,15,6,'#58a83f');leaf(c,0,2,.5,15,6,'#7fc24a')}
   c.restore()};
  if(s>1){const z=s===2?lerp(.65,1,q):1;ear(-13,-14,-.35,z);ear(15,-13,.35,z);if(s===3)ear(1,-19,0,z);else ear(1,-17,.1,z*.9)}},
 // bò sát đất, lá tròn to, bí cam rất to
 pumpkin(c,s,q,w){
  const pad=(x,y,r,f,g)=>{ell(c,x-r*.5,y+r*.1,r*.62,r*.5,f);ell(c,x+r*.5,y+r*.1,r*.62,r*.5,f);ell(c,x,y-r*.3,r*.7,r*.52,f);ell(c,x,y,r*.55,r*.36,g);for(const a of[-.6,0,.6])line(c,'#a6d873',1.1,x,y+r*.35,x+a*r,y-r*.35)};
  if(!s){const r=lerp(4.5,7.5,q),h=lerp(4,9,q);line(c,'#7fc24a',3,0,0,0,-h);ell(c,-r*.95,-h-1,r,r*.6,'#58b548',.35);ell(c,r*.95,-h-1,r,r*.6,'#7fce4e',-.35);return}
  const k=s===1?lerp(.6,.9,q):1;
  line(c,'#4a8f35',3.2,-26*k,-3,0,-14,26*k,-2);
  c.strokeStyle='#7fc24a';c.lineWidth=1.8;c.beginPath();c.arc(29*k,-6,3.4,1.5,6.5);c.stroke();
  for(const[x,y,r]of s===3?[[-25,-15,11],[25,-15,11],[0,-23,12]]:[[-21,-8,12],[21,-8,12],[-8,-17,12],[10,-16,11]])pad(x*k+w*.3,y*k,r*k,'#2f7f3a','#4fa04a');
  if(s===2){for(const[x,y]of[[-15,-20],[20,-17]]){for(let i=0;i<5;i++)leaf(c,x,y,i*TAU/5,8.5,4.4,'#ffb01f');ell(c,x,y,2.6,2.6,'#e5820f')}gourd(c,2,-3,lerp(5,10,q),'#6fae3c','#8cc653','#a9db70')}
  if(s===3){gourd(c,-13,-6,13.5,'#d9620c','#f5821f','#ffa53d');gourd(c,13,-3,15,'#d9620c','#ff8a22','#ffb04a')}},
 // thân thẳng, nụ xanh rồi hai đĩa hoa vàng
 sunflower(c,s,q,w){
  if(!s){const h=lerp(5,15,q);line(c,'#9ccf5a',2.6,0,0,0,-h);leaf(c,0,-h,-1.05,8+q*2,4.4,'#4fae3f');leaf(c,0,-h,1.05,8+q*2,4.4,'#6cc24f');if(q<.6)ell(c,0,-h-1,2.4,3.4,'#4a3a30');return}
  const h=[0,lerp(18,30,q),lerp(34,42,q),42][s];
  for(const[x,k]of s===1?[[0,1]]:[[-12,.8],[12,1.04]]){const H=h*k,X=x*1.12+w;line(c,'#3f8b34',3.6,x*.6,0,x*.7,-H*.6,X,-H);
   leaf(c,x*.7,-H*.3,-1.15,15,7,'#3f9b36','#7fc24a');leaf(c,x*.7,-H*.38,1.15,15,7,'#4fae3f','#8ed06a');
   if(s===1){leaf(c,X,-H*.7,-.8,12,6,'#4fae3f');leaf(c,X,-H*.7,.8,12,6,'#6cc24f');leaf(c,X,-H+3,0,10,5,'#7fce4e')}
   if(s===2){const r=lerp(5.5,8.5,q);for(let i=-2;i<3;i++)leaf(c,X,-H+3,i*.5,r+7,3.4,i%2?'#ffcf3f':'#6cb544');ell(c,X,-H,r,r*.9,'#58a83f');ell(c,X-1.5,-H-1.5,r*.55,r*.45,'#86c95c')}
   if(s===3){for(let i=0;i<12;i++)leaf(c,X,-H,i*TAU/12+.26,17,4.6,'#f59a12');for(let i=0;i<12;i++)leaf(c,X,-H,i*TAU/12,16,4.4,'#ffd033');ell(c,X,-H,8,8,'#6d3f1b');ell(c,X,-H,5.2,5.2,'#8f5a2a');for(let i=0;i<5;i++)ell(c,X+Math.sin(i*1.257)*3,-H-Math.cos(i*1.257)*3,1,1,'#d9a05a')}}}};
function gourd(c,x,y,r,a,b,d){ell(c,x-r*.62,y,r*.6,r*.78,a);ell(c,x+r*.62,y,r*.6,r*.78,a);ell(c,x-r*.34,y,r*.5,r*.84,b);ell(c,x+r*.34,y,r*.5,r*.84,b);ell(c,x,y+.4,r*.36,r*.84,d);line(c,'#3f7a2c',r*.26,x,y-r*.75,x,y-r,x+r*.28,y-r*1.22)}
export function drawCrop(c,p,o,{t=0,calm=false}={}){
 if(!p.p)return;const[s,q]=phase(p.g),k=o.r/37,dry=p.g<1&&!p.w;
 c.save();c.lineCap='round';c.lineJoin='round';c.translate(o.x,o.y-2);c.scale(k,k*(dry?.92:1)); // khô thì hơi rũ xuống
 DRAW[kind(p)](c,s,q,calm?0:Math.sin(t*1.8+o.x)*(s?1.6:.8));c.restore()}

/* ---------- Cây ăn quả: gốc ở (0,0), cao tối đa ~145 ---------- */
// trunk: [cao, nửa rộng gốc]; blobs: các cụm lá [x,y,rx,ry,màu 0 tối 1 vừa 2 sáng]; slots: chỗ treo quả; bloom: chỗ nở hoa
const LOOK={
 apple:{col:['#2f7a38','#419443','#67b653'],bark:['#6d3f1b','#8f5a2a'],trunk:[62,9],
  blobs:[[-30,-66,27,23,0],[30,-66,27,23,0],[0,-60,32,22,0],[-22,-92,29,25,1],[23,-91,29,25,1],[0,-111,28,23,1],[-26,-99,14,10,2],[8,-119,16,10,2],[27,-96,11,8,2]],
  slots:[[-27,-70],[26,-73],[0,-95]],bloom:[[-36,-82],[-12,-108],[14,-102],[37,-84],[-8,-72],[14,-66]],flower:['#fff','#ffb3cb']},
 cherry:{col:['#4b8f3c','#66ab49','#8fca62'],bark:['#5c2f2a','#87504a'],trunk:[88,7],
  blobs:[[-36,-70,21,14,0],[37,-78,21,14,0],[-22,-88,24,17,1],[22,-96,24,17,1],[0,-80,20,15,0],[-10,-112,22,17,1],[8,-129,17,14,1],[-27,-93,12,7,2],[19,-102,12,7,2],[4,-134,9,6,2],[-38,-73,10,5,2]],
  slots:[[-32,-66],[31,-73],[-2,-88]],bloom:[[-44,-74],[-26,-94],[-8,-116],[10,-132],[22,-102],[42,-82],[2,-96],[-18,-78],[16,-84]],flower:['#ffb3cb','#f0487a']},
 orange:{col:['#1f6b3a','#2c8446','#4fa556'],bark:['#7a5230','#a07445'],trunk:[46,8],
  blobs:[[0,-70,42,39,0],[-3,-74,38,35,1],[-19,-90,15,10,2],[4,-100,14,8,2],[20,-84,10,7,2]],
  slots:[[-22,-64],[21,-68],[-1,-84]],bloom:[[-28,-80],[-8,-98],[18,-92],[30,-68],[0,-62],[-20,-54]],flower:['#fff','#ffe173']},
 peach:{col:['#5f9a35','#7fb542','#a9d25c'],bark:['#7a4a34','#a56a4a'],trunk:[56,8],fork:1,
  blobs:[[-40,-78,24,20,0],[40,-80,24,20,0],[0,-78,26,17,0],[-31,-97,25,20,1],[31,-99,25,20,1],[0,-101,24,19,1],[-36,-104,13,8,2],[29,-107,13,8,2],[-2,-108,11,7,2]],
  slots:[[-36,-78],[36,-80],[0,-86]],bloom:[[-52,-86],[-34,-108],[-12,-100],[12,-108],[34,-104],[52,-86],[-20,-80],[20,-84]],flower:['#ff8fb8','#c9264f']}};
/** Một quả treo tại (x,y): m = độ lớn 0..1, chưa tới 1 là quả non. */
function fruit(c,k,x,y,m){
 const ripe=m>=1,z=ripe?1.16:.4+m*.5,G=['#7aa83a','#a9cf5a'];c.save();c.translate(x,y);c.scale(z,z);
 if(k==='cherry'){line(c,'#4c7a2c',2,0,-10,-5,-6,-7,3);line(c,'#4c7a2c',2,0,-10,5,-6,7,5);for(const[a,b]of[[-7,6],[7,8]]){ell(c,a,b,7.2,7.2,ripe?'#a80f33':G[0]);ell(c,a-.6,b-.7,6.2,6.2,ripe?'#e0264c':G[1]);ell(c,a-2.5,b-3,1.8,1.5,'#ffffffb0')}leaf(c,0,-10,1.2,10,4,'#8fca62')}
 else{line(c,'#5c3a1b',2.2,0,-8,1,-14);
  if(k==='apple'){ell(c,-3.4,0,7.4,9.4,ripe?'#c21f31':G[0]);ell(c,3.4,0,7.4,9.4,ripe?'#c21f31':G[0]);ell(c,-3,-.8,6.4,8,ripe?'#ee3b48':G[1]);ell(c,3,-.8,6.4,8,ripe?'#ee3b48':G[1]);ell(c,-5,-3.5,2,3,'#ffffff9c',.4)}
  if(k==='orange'){ell(c,0,0,10.5,10.5,ripe?'#e56f12':G[0]);ell(c,-.7,-.9,9.2,9.2,ripe?'#ff9a26':G[1]);ell(c,-4,-4,2.6,2,'#ffffff9c',-.6);ell(c,3.5,4,.9,.9,ripe?'#e0720f':G[0]);ell(c,-2,5,.9,.9,ripe?'#e0720f':G[0])}
  if(k==='peach'){ell(c,0,0,11,10.5,ripe?'#ef6474':G[0]);ell(c,-2.5,.3,8.3,9.6,ripe?'#ffb08a':G[1]);line(c,ripe?'#d14560':G[0],1.6,1,-9,6,0,1,9);ell(c,-5,-3.5,2.2,3,'#ffffff9c',.4)}
  leaf(c,0,-9,1.15,11,4.6,k==='orange'?'#5fb865':'#a4dc6a')}
 c.restore()}
export function drawTree(c,t,o,{t:time=0,calm=false}={}){
 const d=TREES[t.k];if(!d)return;const A=LOOK[t.k],[c0,c1,c2]=A.col,g=t.g,dry=t.n===0&&!t.w,w=calm?0:Math.sin(time*1.3+o.x*.7);
 c.save();c.lineCap='round';c.lineJoin='round';c.translate(o.x,o.y);
 if(g<.3){ // cây giống có cọc đỡ
  const q=g/.3,h=lerp(24,38,q)*(dry?.94:1);c.scale(1.3,1.3);ell(c,4,1,15,4.5,'#2f5a2a55');line(c,'#c98a4c',4,9,1,9,-h*.85);line(c,A.bark[0],3.4,0,0,-1,-h*.5,w,-h);line(c,'#fff',2,-1,-h*.5,9,-h*.55);
  const L=lerp(11,16,q),W=t.k==='peach'?4.4:t.k==='cherry'?6:7.5;for(const[u,a]of[[.45,-1.1],[.55,1.1],[.75,-.8],[.82,.85],[.98,-.25],[.98,.35]])leaf(c,w*u,-h*u,a,L,W,a<0?c1:c2,c0)
  if(t.k==='orange')ell(c,w,-h,8+q*3,8+q*3,c1);if(t.k==='cherry')flower(c,w+2,-h-4,5,...A.flower)}
 else{
  const young=g<.65,k=young?lerp(.48,.64,(g-.3)/.35):lerp(.78,1,Math.min(1,(g-.65)/.35));c.scale(k,k*(dry?.97:1));
  ell(c,8,1,t.k==='cherry'?46:52,12,'#2f7a3366');
  const[H,b]=A.trunk,[k0,k1]=A.bark;
  if(A.fork){poly(c,k0,[-b-2,2],[-b+2,-24],[-34,-H-20],[-27,-H-23],[0,-36],[27,-H-23],[34,-H-20],[b-1,-24],[b+3,2]);line(c,k1,3,-3,-2,-4,-24,-24,-H-8)}
  else{poly(c,k0,[-b-3,2],[-b+3,-H],[b-3,-H],[b+4,2]);poly(c,k1,[-b,1],[-b+4,-H],[-b+7,-H],[-b+5,1]);line(c,k0,5,0,-H*.6,-14,-H*.8,-24,-H-6);line(c,k0,5,0,-H*.55,14,-H*.75,24,-H-8)}
  if(t.k==='cherry')for(const y of[-14,-28,-42])line(c,'#a9726a',2,-3,y,3,y-1);
  c.translate(w*1.6,0);
  // cây non: ít cụm lá hơn, tán gọn
  A.blobs.forEach(([x,y,a,e,f])=>ell(c,x,y,a,e,A.col[f]));
  if(t.k==='peach'&&!young)for(const[x,y,a]of[[-60,-74,-2],[60,-76,2],[-48,-62,-2.7],[48,-64,2.7],[-22,-112,-.6],[20,-114,.6],[-52,-95,-1],[52,-97,1],[-2,-115,-.1]])leaf(c,x*.93,y,a,15,5,y<-90?c1:c0);
  if(t.k==='orange')for(const[x,y,a]of[[-30,-58,-2],[-14,-46,2.6],[26,-52,2],[8,-72,1],[-32,-76,-1]])leaf(c,x,y,a,11,5,c2);
  // hoa: nở khi sắp trưởng thành, thưa dần khi có quả
  const n=t.n,all=A.bloom.length,b2=g<1?(young?0:Math.ceil(all*Math.min(1,(g-.65)/.25))):n>=d.max?0:n?2:t.f>.55?Math.ceil(all*.4):all;
  for(let i=0;i<b2;i++)flower(c,...A.bloom[i],t.k==='cherry'?8.5:7,...A.flower);
  if(g>=1)A.slots.forEach(([x,y],i)=>{const m=i<n?1:i===n&&t.f>.08?t.f*.99:0;if(m)fruit(c,t.k,x+(calm?0:Math.sin(time*1.7+i*2+o.x)*.8),y+4,m)})}
 c.restore()}
