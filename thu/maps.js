// CÁC MAP. Mỗi map: layout (dữ liệu), paint (nền tĩnh), live (động dưới chân bé), objects (vật xếp lớp theo y), lights, thumb.
// Thêm map mới: chép một khối bên dưới rồi thêm vào MAPS ở cuối tệp.
import {house} from './pho.js?v=1225180104';
const TAU=6.2832,FONT='"Baloo 2",sans-serif';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const grad=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const curve=(g,f,w,x0,y0,cx,cy,x1,y1)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke()};
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
const at=(g,x,y,k,f)=>{g.save();g.translate(x,y);g.scale(k,k);f(g);g.restore()};
const text=(g,s,x,y,z,f)=>{g.fillStyle=f;g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
const cloud=(g,x,y,k,f='#ffffffe0')=>{for(const[a,b,q]of[[-34,4,20],[-8,-6,28],[24,2,22]])ell(g,x+a*k,y+b*k,q*k*1.2,q*k*.8,f)};
// dãy đồi: h(x) là độ cao trên đường base
const ridge=(g,W,base,f,h)=>{g.fillStyle=f;g.beginPath();g.moveTo(0,base);for(let x=0;x<=W+8;x+=8)g.lineTo(x,base-h(x));g.lineTo(W+8,base);g.fill()};
const wave=(a,n,o)=>x=>Math.sin(x/n+o)*a+Math.sin(x/n*2.3+o)*a*.35;
const flower=(g,x,y,q,f)=>{for(let a=0;a<5;a++)ell(g,x+Math.cos(a*1.257)*q,y+Math.sin(a*1.257)*q*.75,q*.7,q*.58,f);ell(g,x,y,q*.5,q*.45,'#e59a1c')};
const tuft=(g,x,y,f)=>line(g,f,2,[x-4,y-6],[x,y],[x+1,y-8],[x,y],[x+5,y-5]);
const rock=(g,x,y,a,b,d='#6f7178',m='#9fa3a8',l='#c8ccce')=>{ell(g,x,y+b*.2,a,b,d);ell(g,x-a*.08,y-b*.1,a*.92,b*.86,m);ell(g,x-a*.25,y-b*.4,a*.5,b*.32,l)};
const inE=(x,y,o,k=1)=>((x-o.x)/(o.rx*k))**2+((y-o.y)/(o.ry*k))**2<1;
const glow=(g,x,y,r,f)=>{const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,f);q.addColorStop(1,f.slice(0,7)+'00');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
// thumb vẽ trong khung 120x80 rồi co theo cỡ thật
const mini=f=>(g,w,h)=>{g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.scale(w/120,h/80);f(g);g.restore()};

/* ================= NÔNG TRẠI (cảnh thật nằm trong game.js) ================= */
/** Kiểu nhà đang dùng, để bản đồ nhỏ vẽ đúng: game.js gán ve(g) và khoa() (đổi khi đổi kiểu, đổi màu). */
export const nhaMini={ve:null,khoa:null};
const farm={id:'farm',n:'Nông trại',price:0,say:'Sân nhà có nhà gỗ mái ngói, ao tắm, bàn ăn và lối ra vườn, ra phố.',
 thumb:mini(g=>{g.fillStyle=grad(g,0,30,'#5fbdea','#d5f1f4');g.fillRect(0,0,120,30);cloud(g,70,10,.32);ridge(g,120,30,'#7fc48b',x=>8+Math.sin(x/16)*4);
  g.fillStyle=grad(g,28,80,'#8ccb57','#5aa83f');g.fillRect(0,28,120,52);for(let i=0;i<4;i++)poly(g,'#ffffff1c',[20+i*30,28],[32+i*30,28],[26+i*38,80],[6+i*38,80]);
  for(let x=2;x<120;x+=11)rr(g,x,26,2.4,8,.6,'#fff');rr(g,0,27,120,2,1,'#fff');rr(g,0,31,120,1.6,.8,'#fff');
  g.save();g.translate(27,40);g.scale(.19,.19);(nhaMini.ve||(g=>house(g,{})))(g);g.restore();
  ell(g,94,44,20,8,'#e9d6a4');ell(g,94,44,17,6,'#58bfe8');ell(g,89,42,7,1.6,'#a6e4f7');
  line(g,'#e8d09c',5,[60,46],[72,60],[96,70],[122,72]);ell(g,58,40,15,3.6,'#ffd0de');ell(g,58,39,13,2.6,'#fff');line(g,'#7a4a22',2,[98,70],[98,54]);poly(g,'#3f9246',[86,54],[106,54],[110,57],[106,60],[86,60]);poly(g,'#e2532f',[86,62],[106,62],[110,65],[106,68],[86,68])})};

/* ================= VƯỜN CÂY ================= */
const terr=(O,x)=>Math.sin(x/O.tn+.6)*13+Math.sin(x/O.tn*2.1)*5; // độ lượn của bậc đất
const lantern=(c,x,y,h,f,t,calm)=>{const s=calm?0:Math.sin(t*1.6+x)*2;ell(c,x+3,y+1,12,4,'#2f5a2a55');rr(c,x-3,y-h,6,h+1,2,'#6d3f1b');rr(c,x-3,y-h,28,5,2,'#6d3f1b');line(c,'#4a2a12',1.5,[x+20,y-h+4],[x+20+s,y-h+12]);ell(c,x+20+s,y-h+24,11,13,f);ell(c,x+20+s,y-h+24,5,12,'#ffe08a');rr(c,x+15+s,y-h+10,10,4,1,'#4a2a12')};
const basket=(c,x,y,k,f,l)=>at(c,x,y,k,c=>{ell(c,2,1,21,6,'#2f5a2a55');for(const[a,b]of[[-11,-17],[0,-19],[11,-17],[-6,-24],[6,-24]]){ell(c,a,b,7,7,f);ell(c,a-2,b-2.5,2.6,2.2,l)}poly(c,'#b9803f',[-20,-15],[20,-15],[15,1],[-15,1]);for(let i=-12;i<=12;i+=8)line(c,'#8a5826',1.6,[i*1.2,-13],[i,0]);rr(c,-21,-17,42,5,2.5,'#dba65c')});
const orchard={id:'orchard',n:'Vườn cây',price:150,say:'Sáu hố đất trên đồi bậc thang, trồng cây hái quả quanh năm.',
 // tán cây rộng tới 135, cao tới 150: các hố cách ngang >=130, hai hàng lệch >=95, hàng sau dưới HZ+100
 layout({W,H,HZ,nar}){const D=H-HZ,P=(x,f)=>({x:W*x,y:HZ+D*f}),r=nar?36:40;
  const spots=(nar?[[.36,.3],[.78,.3],[.24,.55],[.66,.55],[.36,.82],[.78,.82]]:[[.42,.37],[.64,.37],[.86,.37],[.36,.8],[.58,.8],[.8,.8]]).map(([x,f])=>({...P(x,f),r}));
  const O={spots,house:{x:nar?W*.2:W*.16,y:HZ+44},cart:{x:nar?W*.55:W*.31,y:HZ+(nar?66:72)},hives:nar?[P(.08,.42),P(.17,.44)]:[P(.045,.45),P(.095,.47)],bask:nar?[P(.92,.62),P(.57,.95)]:[P(.47,.93),P(.965,.72)],lamp:nar?[P(.42,.12),P(.94,.44)]:[P(.53,.15),P(.75,.15)],scare:nar?P(.07,.7):P(.13,.74),mill:{x:W*(nar?.6:.55),y:HZ-34},tn:W/6.5,k:cl(HZ/190,.85,1.15)};
  O.solid=[...spots.map(o=>({x:o.x,y:o.y,rx:r+6,ry:r*.5})),{x:O.house.x,y:O.house.y,rx:112*O.k,ry:26},{x:O.cart.x,y:O.cart.y,rx:58,ry:18},...O.hives.map(o=>({...o,rx:26,ry:14})),...O.bask.map(o=>({...o,rx:26,ry:12})),{...O.scare,rx:22,ry:10}];return O},
 paint(g,{W,H,HZ,O}){const r=rng(11),D=H-HZ;
  g.fillStyle=grad(g,0,HZ,'#74cbd6','#d8efd2','#fff0c2');g.fillRect(0,0,W,HZ+4);
  glow(g,W*.36,HZ*.62,HZ*.75,'#fff6cfcc');ell(g,W*.36,HZ*.62,20,20,'#fffbe6');cloud(g,W*.14,HZ*.5,.7);cloud(g,W*.68,HZ*.42,.95);cloud(g,W*.9,HZ*.6,.7);
  ridge(g,W,HZ+4,'#bcdca0',x=>58+wave(16,170,2.2)(x));
  // đồi trồng cây thành hàng
  const h1=x=>34+wave(13,120,.4)(x),h2=x=>15+wave(8,95,2.6)(x);ridge(g,W,HZ+4,'#a3cf72',h1);
  for(let j=0;j<3;j++)for(let x=(j%2)*11-6;x<W+10;x+=22){const y=HZ-h1(x)+7+j*10;ell(g,x+2,y+4,8,3,'#6da24a');ell(g,x,y,7.5,7,j%2?'#5a9e42':'#4f9340');ell(g,x-2,y-2,4,3.4,'#83bf55')}
  // cối xay gió: cánh nằm trong live
  at(g,O.mill.x,O.mill.y,O.k,g=>{ell(g,4,8,28,6,'#5d944677');poly(g,'#fff6e2',[-17,8],[-10,-46],[10,-46],[17,8]);poly(g,'#e6d3b0',[4,-46],[10,-46],[17,8],[7,8]);poly(g,'#d8623c',[-14,-44],[0,-62],[14,-44]);poly(g,'#b2472a',[0,-62],[14,-44],[3,-44]);rr(g,-5,-8,10,16,5,'#8a4b25');rr(g,-4,-32,8,9,4,'#6fa9b8')});
  ridge(g,W,HZ+4,'#8cc152',h2);
  for(let x=-6;x<W+20;x+=30){const y=HZ-h2(x)+6+r()*4,q=11+r()*4;ell(g,x+3,y+q*.7,q,4,'#5d9440');ell(g,x,y,q,q*.95,'#4d9440');ell(g,x-q*.25,y-q*.3,q*.6,q*.5,'#74b84e');const f=r()<.5?'#ff6b4a':'#ffb03a';for(let i=0;i<4;i++)ell(g,x-7+r()*14,y-6+r()*12,2,2,f)}
  g.fillStyle=grad(g,HZ,H,'#c3dc63','#86bd45');g.fillRect(0,HZ-1,W,D+2);
  // bậc đất lượn
  for(const[f,a]of[[.2,'#b4d457'],[.52,'#a3cb4e'],[.93,'#90be46']]){const y=HZ+D*f;g.fillStyle=a;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+8;x+=8)g.lineTo(x,y+terr(O,x));g.lineTo(W+8,H);g.fill();for(const[o,w,s]of[[7,8,'#7a9a3a'],[3,6,'#a9773f'],[-1,4,'#dcee8c']]){g.strokeStyle=s;g.lineWidth=w;g.beginPath();for(let x=-8;x<=W+8;x+=8)g.lineTo(x,y+o+terr(O,x));g.stroke()}}
  // hàng cỏ cắt chạy theo bậc
  g.lineWidth=9;g.strokeStyle='#ffffff16';for(let f=.27;f<1;f+=.085){g.beginPath();for(let x=-8;x<=W+8;x+=12)g.lineTo(x,HZ+D*f+terr(O,x));g.stroke()}
  // lối đá từ nhà xuống
  const hx=O.house.x,P=[[hx+14,HZ+50],[hx+30,HZ+D*.36],[W*.3,HZ+D*.6],[W*.62,HZ+D*.56],[W*1.02,HZ+D*.64]],Q=[W*.42,HZ+D*.64];
  g.lineCap='round';for(const[w,f]of[[38,'#8fae4a'],[33,'#e3c98f'],[24,'#efdcae']]){g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(...P[0]);g.bezierCurveTo(...P[1],...P[1],...P[2]);g.bezierCurveTo(...Q,...P[3],...P[4]);g.stroke()}
  const bz=(a,b,c,d,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])};
  for(let i=0;i<34;i++){const t=i/17,[x,y]=t<1?bz(P[0],P[1],P[1],P[2],t):bz(P[2],Q,P[3],P[4],t-1),a=x+(i%2?8:-7)+r()*3,b=y+(i%3-1)*6;ell(g,a,b+2,11,5.5,'#b39a6b');ell(g,a,b,10.5,5,i%2?'#d3c3a2':'#c7b594');ell(g,a-3,b-1.5,4,1.5,'#ebdfc4')}
  for(let i=0;i<W*H/5600;i++){const x=r()*W,y=HZ+34+r()*(D-30);if(r()<.3)flower(g,x,y,3,['#fff','#ff9a76','#fff0a0','#f7b4d2'][r()*4|0]);else tuft(g,x,y,r()<.5?'#6a9f35':'#dbf08e')}
  // rào liếp gỗ
  g.fillStyle='#5d8a3055';g.fillRect(0,HZ+22,W,5);for(let x=6;x<W;x+=19){const h=26+((x*7)%5);poly(g,'#b97b42',[x,HZ+24],[x,HZ+24-h],[x+5,HZ+18-h],[x+10,HZ+24-h],[x+10,HZ+24]);g.fillStyle='#8f5a2b';g.fillRect(x+7.5,HZ+24-h,2.5,h)}
  for(const y of[HZ+2,HZ+13]){rr(g,-4,y,W+8,5,2,'#d59a5c');g.fillStyle='#8f5a2b';g.fillRect(0,y+4,W,1.8)}
  // nhà gỗ mái ngói cam
  at(g,O.house.x,O.house.y,O.k,g=>{ell(g,8,3,112,14,'#5a853877');rr(g,-84,-70,168,72,4,'#fff3d8');g.fillStyle='#ecd6a8';g.fillRect(-84,-70,168,14);g.fillStyle='#c98a4c';for(const x of[-84,-34,28,76])g.fillRect(x,-70,8,72);g.fillRect(-84,-6,168,8);
   rr(g,44,-140,18,40,2,'#b98a6a');rr(g,41,-144,24,8,2,'#8a5f45');
   poly(g,'#e2743c',[-104,-60],[-66,-122],[66,-122],[104,-60]);poly(g,'#c2572a',[-104,-60],[-98,-70],[98,-70],[104,-60]);g.strokeStyle='#c2572a';g.lineWidth=2;for(let j=0;j<4;j++)for(let i=-6;i<6;i++){const y=-116+j*12,s=1+j*.13;g.beginPath();g.arc((i+.5+(j%2)*.5)*11*s,y,5.5*s,0,3.14);g.stroke()}
   rr(g,-66,-124,132,7,3,'#f39a5e');rr(g,-18,-52,36,54,18,'#7a4a25');rr(g,-14,-48,28,50,14,'#a9693a');ell(g,8,-22,2.5,2.5,'#ffd25e');
   for(const x of[-54,54]){rr(g,x-13,-50,26,26,4,'#fff');rr(g,x-10,-47,20,20,3,'#8fd0d6');g.fillStyle='#fff';g.fillRect(x-1.5,-47,3,20);g.fillRect(x-10,-38.5,20,3);rr(g,x-16,-24,32,8,2,'#a5662f');for(let i=0;i<4;i++)flower(g,x-11+i*7.5,-27,3.5,i%2?'#ff7a8f':'#ffd25e')}
   for(const[x,y]of[[-88,-58],[-90,-44],[-84,-34],[-90,-22],[-84,-10],[-78,-62]]){ell(g,x,y,9,8,'#4d9440');ell(g,x-2,y-2,5,4,'#74b84e')}});
  // ụ đất tròn
  for(const o of O.spots){const q=o.r;ell(g,o.x,o.y+5,q+9,q*.5+7,'#6f9a38');ell(g,o.x,o.y+2,q+5,q*.5+4,'#7c4b26');ell(g,o.x,o.y-1,q+2,q*.5+1,'#a5693a');ell(g,o.x,o.y-3,q*.78,q*.34,'#8a542b');ell(g,o.x,o.y-1.5,q*.7,q*.27,'#9a6135');for(let i=0;i<9;i++){const a=i*.698+.2,x=o.x+Math.cos(a)*(q+5),y=o.y+1+Math.sin(a)*(q*.5+4);ell(g,x,y+1.5,7,4.5,'#8e8a7c');ell(g,x-.5,y,6.5,4,'#cfcab8')}}},
 live(c,{O,t,calm}){const a=calm?.4:t*.5;at(c,O.mill.x,O.mill.y-44*O.k,O.k,c=>{for(let i=0;i<4;i++){c.save();c.rotate(a+i*1.5708);rr(c,-1.5,-36,3,36,1,'#8a4b25');rr(c,1,-35,9,25,1,'#fffaf0');c.fillStyle='#d9b98a';c.fillRect(1,-27,9,1.5);c.fillRect(1,-19,9,1.5);c.restore()}ell(c,0,0,3.5,3.5,'#6d3f1b')});
  // ong bay quanh tổ
  const h=O.hives[1];for(let i=0;i<3;i++){const q=(calm?0:t*1.3)+i*2.1,x=h.x+Math.cos(q)*34,y=h.y-46+Math.sin(q*1.7)*14;ell(c,x,y-3,2.5,3,'#ffffffb0');ell(c,x,y,3.6,2.6,'#ffc42e');c.fillStyle='#4a2a12';c.fillRect(x-.7,y-2.5,1.5,5)}},
 objects(O){const L=[];
  L.push({y:O.cart.y,draw(c){const{x,y}=O.cart;ell(c,x+4,y+2,64,10,'#4f7a3055');
   for(const s of[-50,46])rr(c,x+s,y-96,5,96,2,'#8a5826');
   const cr=(a,f,l)=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++){ell(c,x+a+5+i*8.5-j*3,y-40-j*6,5.5,5.5,f);ell(c,x+a+3.5+i*8.5-j*3,y-42-j*6,2,1.8,l)}};cr(-49,'#f0503c','#ffb09a');cr(-14,'#ff9c2e','#ffd99a');cr(21,'#ffb7a2','#ffe3d6');
   rr(c,x-56,y-38,112,9,2,'#dba65c');rr(c,x-52,y-30,104,24,2,'#b9803f');c.fillStyle='#8a5826';for(const i of[-26,0,26])c.fillRect(x+i-1,y-30,2,24);
   for(const s of[-32,32]){ell(c,x+s,y-8,12,12,'#6d3f1b');ell(c,x+s,y-8,8.5,8.5,'#c98a4c');line(c,'#6d3f1b',2,[x+s-8,y-8],[x+s+8,y-8]);line(c,'#6d3f1b',2,[x+s,y-16],[x+s,y]);ell(c,x+s,y-8,3,3,'#6d3f1b')}
   for(let i=0;i<7;i++){const a=x-63+i*18;poly(c,i%2?'#fff8e8':'#f0633f',[a+3,y-116],[a+18,y-116],[a+18,y-92],[a,y-92]);c.beginPath();c.arc(a+9,y-92,9,0,3.1416);c.fill()}rr(c,x-62,y-119,126,5,2,'#fff')}});
  O.hives.forEach((o,i)=>L.push({y:o.y,draw(c){const{x,y}=o;ell(c,x+3,y+2,25,7,'#4f7a3055');for(const s of[-14,10])rr(c,x+s,y-9,5,10,1,'#6d3f1b');const f=i?['#ffd25e','#e0a92e']:['#8fd0d6','#5fa9b2'];for(const j of[0,1,2]){rr(c,x-19,y-24-j*15,38,14,2,j%2?'#fff6e2':f[0]);c.fillStyle=j%2?'#e6d3b0':f[1];c.fillRect(x+11,y-24-j*15,8,14)}rr(c,x-23,y-61,46,8,3,'#a5662f');rr(c,x-23,y-61,46,3,1.5,'#d59a5c');rr(c,x-7,y-16,14,4,2,'#4a2a12')}}));
  O.bask.forEach((o,i)=>L.push({y:o.y,draw:c=>basket(c,o.x,o.y,1.1,...(i?['#ff9c2e','#ffd99a']:['#f0503c','#ffb09a']))}));
  L.push({y:O.scare.y,draw(c,{t=0,calm}={}){const{x,y}=O.scare,s=calm?0:Math.sin(t*1.4)*.03;ell(c,x+3,y+1,20,6,'#4f7a3055');c.save();c.translate(x,y);c.rotate(s);rr(c,-3,-70,6,71,2,'#8a5826');rr(c,-36,-66,72,5,2,'#8a5826');for(const q of[-1,1])for(let i=-1;i<2;i++)line(c,'#f4cf6b',2.5,[q*34,-63],[q*42,-60+i*5]);poly(c,'#4f86c6',[-28,-71],[28,-71],[30,-57],[15,-54],[17,-26],[-17,-26],[-15,-54],[-30,-57]);rr(c,3,-46,10,10,1,'#ffd25e');poly(c,'#f4cf6b',[-16,-26],[16,-26],[11,-18],[5,-24],[0,-16],[-6,-24],[-11,-18]);ell(c,0,-84,14,14,'#f7e0b2');ell(c,-5,-85,1.8,2.2,'#4a2a12');ell(c,5,-85,1.8,2.2,'#4a2a12');c.strokeStyle='#4a2a12';c.lineWidth=1.6;c.beginPath();c.arc(0,-82,6,.4,2.7);c.stroke();ell(c,0,-94,23,5,'#c98f28');rr(c,-12,-110,24,17,7,'#e0ad42');c.fillStyle='#d8433c';c.fillRect(-12,-99,24,4);c.restore()}});
  O.lamp.forEach(o=>L.push({y:o.y,draw:(c,s={})=>lantern(c,o.x,o.y,86,'#ff8a3c',s.t||0,s.calm)}));return L},
 lights:O=>[[O.house.x-54*O.k,O.house.y-38*O.k,60],[O.house.x+54*O.k,O.house.y-38*O.k,60],...O.lamp.map(o=>[o.x+20,o.y-62,130])],
 thumb:mini(g=>{g.fillStyle=grad(g,0,30,'#74cbd6','#fff0c2');g.fillRect(0,0,120,32);ridge(g,120,32,'#a3cf72',x=>9+Math.sin(x/15)*4);
  poly(g,'#fff6e2',[61,26],[63,10],[69,10],[71,26]);poly(g,'#d8623c',[61,11],[66,5],[71,11]);for(let i=0;i<4;i++){g.save();g.translate(66,11);g.rotate(.5+i*1.571);rr(g,-.8,-12,3.6,11,.6,'#fff');g.restore()}
  g.fillStyle='#b9d65a';g.fillRect(0,28,120,52);for(const[y,f]of[[40,'#a3cb4e'],[60,'#8fbe46']]){ridge(g,120,80,f,x=>80-y+Math.sin(x/18)*2.5);g.strokeStyle='#a9773f';g.lineWidth=1.6;g.beginPath();for(let x=0;x<=124;x+=6)g.lineTo(x,y-Math.sin(x/18)*2.5);g.stroke()}
  rr(g,7,24,24,14,1,'#fff3d8');poly(g,'#e2743c',[3,26],[10,14],[28,14],[35,26]);rr(g,16,29,7,9,3,'#7a4a25');
  for(const[x,y,f]of[[50,44,'#f0382c'],[77,44,'#ff9c1e'],[104,44,'#f0382c'],[40,70,'#ff9c1e'],[68,70,'#f0382c'],[96,70,'#ff9c1e']]){ell(g,x+1,y+1,9,2.5,'#5d8a3088');rr(g,x-1.7,y-9,3.4,10,1,'#7a4a25');ell(g,x,y-13,10,8.5,'#3f8f3a');ell(g,x-2,y-15.5,6.5,4.5,'#62b04a');for(const[a,b]of[[-5,-12],[1,-17],[5,-11],[0,-9]])ell(g,x+a,y+b,2.1,2.1,f)}})};

/* ================= BÃI BIỂN ================= */
const shore=(O,W,HZ,x)=>{const t=cl((x/W-.2)/.55,0,1);return HZ+O.sa+(O.sb-O.sa)*t*t*(3-2*t)+Math.sin(x/70)*4+Math.sin(x/31+1)*2};
const shorePath=(g,O,W,HZ,o)=>{for(let x=-10;x<=W+10;x+=10)g.lineTo(x,shore(O,W,HZ,x)+o)};
const palm=(c,x,y,h,d,t,calm)=>{ // d: hướng nghiêng
 const s=calm?0:Math.sin(t*1.1+x)*3,tx=x+d*h*.34+s,ty=y-h;ell(c,x+d*14,y+3,36,9,'#b98c4c77');
 const q=k=>{const u=1-k;return[u*u*x+2*u*k*(x+d*h*.02)+k*k*tx,u*u*y+2*u*k*(y-h*.62)+k*k*ty]};
 for(let i=0;i<13;i++){const[a,b]=q(i/13),[e,f]=q((i+1)/13),w=11-i*.38;poly(c,i%2?'#a9713f':'#94602f',[a-w,b+1],[a+w,b+1],[e+w-2.5,f],[e-w+2.5,f]);poly(c,'#7b4c22',[a+w*.35,b+1],[a+w,b+1],[e+w-2.5,f],[e+w*.35,f])}
 const leaf=(a,l,f,m)=>{const ex=tx+Math.cos(a)*l+s,ey=ty+Math.sin(a)*l*.62+l*.34,cx=tx+Math.cos(a)*l*.55,cy=ty+Math.sin(a)*l*.7-l*.2;c.fillStyle=f;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(cx,cy-9,ex,ey);c.quadraticCurveTo(cx-4,cy+17,tx,ty+3);c.fill();c.strokeStyle=m;c.lineWidth=2;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(cx,cy+1,ex,ey);c.stroke()};
 for(const[a,l]of[[-2.6,74],[-.5,74],[-1.9,62],[-1.2,62]])leaf(a,l,'#2f8a45','#1f6e38');
 for(const[a,l]of[[3.05,80],[.1,80],[2.5,64],[.7,64]])leaf(a,l,'#45ab4e','#8fdb6a');
 for(const[a,b]of[[-8,6],[7,7],[0,11]]){ell(c,tx+a,ty+b,7,7,'#6d3f1b');ell(c,tx+a-2,ty+b-2,2.5,2.5,'#a5714a')}
 ell(c,x,y+3,20,6,'#e6c27a');ell(c,x-3,y+1.5,14,3.5,'#f8e2a8')};
const tiki=(c,x,y,t,calm)=>{ell(c,x+2,y+1,10,3.5,'#b98c4c77');rr(c,x-3,y-70,6,71,2,'#a5714a');for(const i of[-54,-36,-18])rr(c,x-4,y+i,8,3,1,'#7b4c22');poly(c,'#d9a55a',[x-9,y-84],[x+9,y-84],[x+5,y-66],[x-5,y-66]);const f=calm?0:Math.sin(t*9+x)*2;poly(c,'#ff8a2b',[x-7,y-84],[x+f,y-106],[x+7,y-84]);ell(c,x,y-86,7,6,'#ff8a2b');ell(c,x+f*.3,y-87,4,6,'#ffe173')};
const beach={id:'beach',n:'Bãi biển',price:400,say:'Cát vàng, hàng dừa và vịnh nước ấm cho các bé bơi thoả thích.',
 layout({W,H,HZ,nar}){const D=H-HZ,P=(x,f)=>({x:W*x,y:HZ+D*f});
  const O={sa:D*.13,sb:D*.4,water:{x:W*(nar?.735:.71),y:HZ+D*(nar?.185:.2),rx:W*(nar?.225:.25),ry:D*.115},
   palms:nar?[{...P(.1,.36),h:176,d:1},{...P(.94,.68),h:168,d:-1}]:[{...P(.04,.42),h:190,d:1},{...P(.965,.88),h:178,d:-1}],
   shade:nar?P(.4,.4):P(.36,.47),boards:nar?P(.26,.28):P(.185,.36),castle:nar?P(.66,.6):P(.63,.7),tower:nar?P(.8,.5):P(.8,.51),
   tiki:nar?[P(.24,.66),P(.56,.9)]:[P(.27,.7),P(.76,.9)],ball:nar?P(.52,.52):P(.5,.62),pier:{x:W*(nar?.12:.265)},light:{x:W*(nar?.36:.4),y:HZ-8},
   // chỗ gợi ý để game rải vỏ sò nhặt được (nền không vẽ sẵn)
   shells:(nar?[[.3,.5],[.5,.7],[.78,.8],[.36,.82],[.64,.46],[.86,.58]]:[[.3,.36],[.46,.5],[.6,.52],[.72,.6],[.42,.84],[.9,.9]]).map(([x,f])=>P(x,f)),k:cl(HZ/190,.85,1.15)};
  O.solid=[...O.palms.map(p=>({x:p.x,y:p.y,rx:24,ry:12})),{x:O.shade.x+8,y:O.shade.y,rx:78,ry:22},{...O.boards,rx:42,ry:12},{...O.castle,rx:42,ry:16},{...O.tower,rx:42,ry:16},...O.tiki.map(p=>({...p,rx:12,ry:8}))];return O},
 paint(g,{W,H,HZ,O}){const r=rng(23),D=H-HZ,sy=HZ-26;
  g.fillStyle=grad(g,0,sy,'#2ea8e6','#8fdcf2','#e2faf3');g.fillRect(0,0,W,sy+4);
  glow(g,W*.56,HZ*.42,HZ*.6,'#fffbd6cc');ell(g,W*.56,HZ*.42,21,21,'#fffef0');
  // mây tầng sát biển
  for(const[x,k]of[[.06,1.1],[.2,.8],[.47,.7],[.74,1.2],[.93,1]])for(const[a,b,q]of[[-46,0,18],[-22,-12,24],[6,-20,28],[34,-8,22],[56,0,15]])ell(g,x*W+a*k,sy-4+b*k,q*k,q*k*.9,'#fffffff0');
  g.fillStyle=grad(g,sy,HZ+O.sb,'#1787c4','#2cb3d8','#66dcd8','#b4f3e2');g.fillRect(0,sy,W,H-sy);
  g.fillStyle='#ffffff55';g.fillRect(0,sy,W,2);
  // đảo xa + hải đăng
  ridge(g,W,sy+3,'#6fb7a0',x=>{const a=x/W;return Math.max(0,20*Math.exp(-(((a-.87)/.05)**2))+13*Math.exp(-(((a-.94)/.05)**2))-2)});
  at(g,O.light.x,O.light.y,O.k,g=>{ell(g,0,5,50,7,'#ffffff66');for(const[a,b,q,h]of[[-24,-2,20,11],[18,-2,24,12],[-2,-7,26,15]])rock(g,a,b,q,h,'#5d6b73','#8d9aa0','#b9c4c6');ell(g,-6,-17,20,6,'#5aae5a');
   poly(g,'#fff',[-10,-18],[-7,-72],[7,-72],[10,-18]);for(const y of[-62,-40])poly(g,'#e8463f',[-7.7,y],[7.7,y],[8.5,y+11],[-8.5,y+11]);poly(g,'#00000018',[3,-72],[7,-72],[10,-18],[4,-18]);rr(g,-11,-75,22,4,1,'#3b4b57');rr(g,-6,-86,12,12,1,'#ffe173');poly(g,'#e8463f',[-9,-85],[0,-96],[9,-85])});
  // vệt nước
  for(let i=0;i<W/11;i++){const x=r()*W,f=r(),y=sy+6+f*(shore(O,W,HZ,x)-sy-14);ell(g,x,y,6+f*22,1+f*1.6,f<.4?'#ffffff30':'#ffffff4a')}
  ell(g,O.water.x,O.water.y,O.water.rx,O.water.ry,'#8ff0e63a');ell(g,O.water.x-10,O.water.y+4,O.water.rx*.7,O.water.ry*.62,'#c9fff038');
  // bãi cát
  for(const[o,f]of[[-7,'#d9fbf0'],[0,'#c99f5e'],[3,'#deb877'],[20,'#ecca8a']]){g.fillStyle=f;g.beginPath();g.moveTo(-10,H+10);shorePath(g,O,W,HZ,o);g.lineTo(W+10,H+10);g.fill()}
  g.fillStyle=grad(g,HZ+O.sa,H,'#fbe8b4','#f6d793','#ecc27a');g.beginPath();g.moveTo(-10,H+10);shorePath(g,O,W,HZ,28);g.lineTo(W+10,H+10);g.fill();
  // gợn cát do gió
  for(let i=0;i<W*D/9000;i++){const x=r()*W,y=HZ+O.sa+30+r()*(D-O.sa-30);if(y<shore(O,W,HZ,x)+36)continue;const l=26+r()*46;curve(g,'#e2b86d',2.5,x,y,x+l*.5,y-7,x+l,y);curve(g,'#fff4cf',2,x+2,y+3,x+l*.5,y-4,x+l-2,y+3)}
  for(let i=0;i<W*D/2600;i++){const x=r()*W,y=HZ+O.sa+30+r()*(D-O.sa-30);if(y>shore(O,W,HZ,x)+30)ell(g,x,y,1.7,1.2,r()<.5?'#d8a95e':'#fff8e0')}
  // dấu chân đi dọc bờ
  for(let i=0;i<15;i++){const x=W*(.34+i*.037),y=shore(O,W,HZ,x)+48+(i%2)*9;ell(g,x,y,4.5,2.6,'#d5a65b',.4);ell(g,x-.5,y-.8,3.5,1.7,'#e0b56c',.4)}
  // sao biển
  const star=(x,y,k,f,l)=>at(g,x,y,k,g=>{for(const[o,s,u]of[[2,1,'#c9964c'],[0,1,f],[-1,.55,l]]){g.fillStyle=u;g.beginPath();for(let i=0;i<10;i++){const a=i*.6283-1.571,q=(i%2?4.5:12)*s;g.lineTo(Math.cos(a)*q,Math.sin(a)*q*.7+o)}g.fill()}});
  star(W*.46,shore(O,W,HZ,W*.46)+34,1,'#ff7d5c','#ffb199');star(W*.9,shore(O,W,HZ,W*.9)+30,.9,'#ff9d4a','#ffd09a');star(W*.17,HZ+D*.66,1,'#f2668b','#ffb0c4');
  // cầu gỗ
  const px=O.pier.x,p1=shore(O,W,HZ,px)+30,p0=sy+22,hw=y=>20+(y-p0)/(p1-p0)*16;poly(g,'#0e6f9f55',[px-hw(p0)+8,p0+8],[px+hw(p0)+10,p0+8],[px+hw(p1)+12,p1-14],[px-hw(p1)+10,p1-14]);
  for(let y=p0+6;y<p1-6;y+=20)for(const s of[-1,1]){const x=px+s*(hw(y)-3);rr(g,x-3,y,6,17,1,'#6d3f1b');ell(g,x,y+17,8,2.5,'#ffffff66')}
  let i=0;for(let y=p0;y<p1;){const h=6+(y-p0)/(p1-p0)*5;poly(g,['#cf9a5b','#c08a4b','#d9a96b'][i++%3],[px-hw(y),y],[px+hw(y),y],[px+hw(y+h),y+h-1.5],[px-hw(y+h),y+h-1.5]);g.fillStyle='#8a5826';g.fillRect(px-hw(y+h),y+h-1.5,hw(y+h)*2,1.5);y+=h}
  for(const y of[p0+2,(p0+p1)/2,p1-4])for(const s of[-1,1]){const x=px+s*hw(y);rr(g,x-3,y-19,6,22,2,'#8a5826');ell(g,x,y-19,4,2.5,'#d9a96b')}
  for(const s of[-1,1])for(const[a,b]of[[p0+2,(p0+p1)/2],[(p0+p1)/2,p1-4]])curve(g,'#f3e2b8',2.5,px+s*hw(a),a-14,px+s*hw((a+b)/2),(a+b)/2-4,px+s*hw(b),b-14);
  // khăn trải dưới dù
  const{x,y}=O.shade;g.save();g.translate(x+34,y+4);g.transform(1,0,-.35,1,0,0);rr(g,-34,-9,84,25,3,'#c9964c88');rr(g,-36,-12,84,25,3,'#fff');for(let i=0;i<4;i++)rr(g,-31+i*21,-12,11,25,0,'#f0668b');g.restore();
  // bụi cỏ biển ở mép trước
  for(const[bx,by]of[[8,H-8],[W-14,H-4],[W*.33,H-4]])for(let i=0;i<13;i++){const a=-2.6+i*.17;curve(g,i%3?'#7fae4a':'#b5d06a',3.5,bx+i*3-18,by,bx+Math.cos(a)*18,by-22,bx+Math.cos(a)*44,by-24+Math.abs(a+1.571)*16-(i%2)*9)}},
 live(c,{W,HZ,O,t,calm}){const q=calm?.8:t,a=Math.sin(q*.8)*.5+.5,foam=x=>shore(O,W,HZ,x)+a*14+Math.sin(x/38+q)*2.5;
  // sóng liếm bờ
  c.lineJoin='round';c.lineCap='round';c.fillStyle='#c5f7ea88';c.beginPath();shorePath(c,O,W,HZ,-8);for(let x=W+10;x>=-10;x-=10)c.lineTo(x,foam(x));c.fill();
  c.strokeStyle='#ffffffee';c.lineWidth=4.5;c.beginPath();for(let x=-10;x<=W+10;x+=10)c.lineTo(x,foam(x));c.stroke();
  for(let i=0;i<2;i++){const f=(q*.09+i*.5)%1;c.globalAlpha=Math.sin(f*3.1416)*.65;c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();for(let x=W*.2;x<=W+10;x+=12)c.lineTo(x,shore(O,W,HZ,x)-(1-f)*O.sb*.45-8+Math.sin(x/26+i*3)*2.5);c.stroke()}c.globalAlpha=1;
  // thuyền buồm
  const bx=W*.6+(calm?0:Math.sin(t*.06)*W*.09),by=HZ-12+Math.sin(q)*1.5;at(c,bx,by,O.k,c=>{ell(c,0,5,28,3,'#ffffff77');c.rotate(Math.sin(q*.9)*.03);rr(c,-1.2,-46,2.4,46,1,'#7b4c22');poly(c,'#fff',[2,-45],[24,-9],[2,-9]);poly(c,'#ff7d5c',[-3,-39],[-19,-9],[-3,-9]);poly(c,'#e8463f',[-25,-5],[27,-5],[18,6],[-17,6]);poly(c,'#fff',[-25,-5],[27,-5],[25,-2],[-23,-2])});
  // hải âu
  c.strokeStyle='#fff';c.lineWidth=2.6;for(let i=0;i<3;i++){const x=calm?W*(.2+i*.09):((t*14+i*70)%(W+80))-40,y=HZ*.5+i*13+Math.sin(q+i)*5,w=4+Math.sin(q*4+i)*3;c.beginPath();c.moveTo(x-10,y-w);c.quadraticCurveTo(x-4,y-w-2,x,y);c.quadraticCurveTo(x+4,y-w-2,x+10,y-w);c.stroke()}},
 objects(O){const L=O.palms.map(p=>({y:p.y,draw:(c,s={})=>palm(c,p.x,p.y,p.h,p.d,s.t||0,s.calm)}));
  L.push({y:O.boards.y,draw(c){const{x,y}=O.boards;ell(c,x+4,y+2,44,7,'#b98c4c77');[[-26,'#ffc93c','#f07b3a',-.08],[0,'#46c3d6','#fff',.02],[26,'#f0668b','#ffe173',.1]].forEach(([a,f,l,q])=>{c.save();c.translate(x+a,y);c.rotate(q);ell(c,1.5,-46,13,50,'#00000022');ell(c,0,-47,12,49,f);c.beginPath();c.ellipse(0,-47,12,49,0,0,TAU);c.save();c.clip();c.fillStyle=l;c.fillRect(-2.5,-100,5,110);c.fillRect(-14,-64,28,7);c.restore();ell(c,-6,-66,2,16,'#ffffff77');c.restore()});ell(c,x,y+3,46,6,'#f3d592')}});
  // dù: chân ở mép sau khăn để bé nằm khăn vẫn ở trước
  L.push({y:O.shade.y-8,draw(c,{t=0,calm}={}){const{x,y}=O.shade;ell(c,x+16,y+2,66,14,'#b98c4c66');c.save();c.translate(x-8,y-8);c.rotate(.09+(calm?0:Math.sin(t*1.2)*.012));rr(c,-3,-124,6,125,2,'#f4f0e6');c.fillStyle='#c9c2b0';c.fillRect(1,-120,2,120);
   const n=6,w=74;for(let i=0;i<n;i++){const a=-w+i*2*w/n,b=a+2*w/n;c.fillStyle=i%2?'#fff':'#ff6a55';c.beginPath();c.moveTo(0,-140);c.quadraticCurveTo(a*.86,-134,a,-98);c.quadraticCurveTo((a+b)/2,-90,b,-98);c.quadraticCurveTo(b*.86,-134,0,-140);c.fill()}c.fillStyle='#00000016';c.beginPath();c.moveTo(0,-140);c.quadraticCurveTo(w*.86,-134,w,-98);c.quadraticCurveTo(w*.8,-92,w*.667,-98);c.quadraticCurveTo(w*.55,-134,0,-140);c.fill();ell(c,0,-141,4,4,'#ffc93c');c.restore()}});
  L.push({y:O.castle.y,draw(c){const{x,y}=O.castle;ell(c,x+4,y+3,48,11,'#b98c4c77');ell(c,x,y,44,10,'#dcae66');const tw=(a,w,h)=>{rr(c,x+a-w/2,y-h,w,h,2,'#e9c27c');rr(c,x+a+w*.18,y-h,w*.32,h,2,'#d3a157');for(let i=0;i<3;i++)rr(c,x+a-w/2+i*w*.38,y-h-6,w*.25,8,1,'#f3d592')};tw(0,30,46);tw(-26,20,32);tw(26,20,32);rr(c,x-7,y-17,14,19,7,'#a9783a');ell(c,x-26,y-20,2.6,3.5,'#a9783a');ell(c,x+24,y-20,2.6,3.5,'#a9783a');rr(c,x-1,y-74,2,24,0,'#7b4c22');poly(c,'#e8463f',[x+1,y-74],[x+17,y-68],[x+1,y-62]);
   poly(c,'#46c3d6',[x+42,y-14],[x+62,y-14],[x+58,y+5],[x+46,y+5]);rr(c,x+40,y-17,24,5,2,'#8fe6ee')}});
  L.push({y:O.tower.y,draw(c){const{x,y}=O.tower;ell(c,x+4,y+2,48,10,'#b98c4c77');for(const s of[-1,1]){line(c,'#d8d2c4',6,[x+s*34,y],[x+s*22,y-72]);line(c,'#fff',4,[x+s*35,y],[x+s*23,y-72])}line(c,'#e9e4d8',4,[x-32,y-14],[x+25,y-58]);line(c,'#e9e4d8',4,[x+32,y-14],[x-25,y-58]);for(const b of[-22,-42])line(c,'#fff',4.5,[x-30-b*.12,y+b],[x+30+b*.12,y+b]);
   rr(c,x-32,y-78,64,9,2,'#fff');rr(c,x-32,y-72,64,3,1,'#c9c2b0');rr(c,x-24,y-112,48,34,3,'#e8463f');c.fillStyle='#fff';c.fillRect(x-24,y-101,48,8);rr(c,x+14,y-112,10,34,3,'#00000018');for(const s of[-28,24])rr(c,x+s,y-142,4,66,1,'#e9e4d8');
   for(let i=0;i<6;i++){const a=x-38+i*12.7;poly(c,i%2?'#fff':'#ff6a55',[a+2,y-152],[a+13,y-152],[a+12.7,y-138],[a,y-138]);c.beginPath();c.arc(a+6.35,y-138,6.35,0,3.1416);c.fill()}
   c.lineWidth=7;c.strokeStyle='#fff';c.beginPath();c.arc(x-20,y-52,11,0,TAU);c.stroke();c.strokeStyle='#e8463f';c.lineCap='butt';for(let i=0;i<4;i++){c.beginPath();c.arc(x-20,y-52,11,i*1.571,i*1.571+.75);c.stroke()}}});
  L.push({y:O.ball.y,draw(c){const{x,y}=O.ball;ell(c,x+3,y+1,15,5,'#b98c4c77');ell(c,x,y-14,15,15,'#fff');c.save();c.beginPath();c.arc(x,y-14,15,0,TAU);c.clip();['#e8463f','#ffc93c','#2f97cf'].forEach((f,i)=>{c.fillStyle=f;c.beginPath();c.moveTo(x-3,y-20);c.arc(x-3,y-20,26,i*2.094,i*2.094+1.047);c.fill()});c.restore();ell(c,x-3,y-20,3,2.5,'#fff')}});
  O.tiki.forEach(p=>L.push({y:p.y,draw:(c,s={})=>tiki(c,p.x,p.y,s.t||0,s.calm)}));return L},
 lights:O=>[[O.light.x,O.light.y-80*O.k,110],...O.tiki.map(p=>[p.x,p.y-90,140])],
 thumb:mini(g=>{g.fillStyle=grad(g,0,24,'#2ea8e6','#d6f7f3');g.fillRect(0,0,120,24);ell(g,64,9,5,5,'#fffbd0');cloud(g,100,18,.3);g.fillStyle=grad(g,22,58,'#1787c4','#36bcd8','#a4f0e0');g.fillRect(0,22,120,58);
  poly(g,'#fff',[78,31],[78,14],[89,31]);poly(g,'#ff7d5c',[76,31],[76,17],[69,31]);poly(g,'#e8463f',[66,32],[91,32],[86,37],[70,37]);
  const s=x=>{const t=cl((x/120-.15)/.6,0,1);return 36+20*t*t*(3-2*t)};for(const[o,f]of[[-3,'#fff'],[0,'#e3bf80'],[4,'#f9e0a4']]){g.fillStyle=f;g.beginPath();g.moveTo(-2,82);for(let x=-2;x<=122;x+=5)g.lineTo(x,s(x)+o);g.lineTo(122,82);g.fill()}
  curve(g,'#94602f',4,14,60,13,40,24,24);for(const[a,b,f]of[[4,24,'#2f8a45'],[44,24,'#2f8a45'],[9,36,'#45ab4e'],[40,37,'#45ab4e'],[24,13,'#2f8a45']]){g.fillStyle=f;g.beginPath();g.moveTo(24,23);g.quadraticCurveTo((24+a)/2,b-13,a,b);g.quadraticCurveTo((24+a)/2,b-4,24,26);g.fill()}
  rr(g,57,46,1.8,24,.5,'#fff');for(let i=0;i<4;i++){g.fillStyle=i%2?'#fff':'#ff5a45';g.beginPath();g.moveTo(58,42);g.quadraticCurveTo(43+i*7.5,44,42+i*8,55);g.lineTo(50+i*8,55);g.quadraticCurveTo(50+i*7,44,58,42);g.fill()}
  rr(g,60,68,20,5,1,'#f0668b');ell(g,98,71,5,5,'#fff');poly(g,'#e8463f',[98,71],[98,66],[103,70]);poly(g,'#2f97cf',[98,71],[94,74],[99,76])})};

/* ================= SUỐI NƯỚC NÓNG ================= */
const maple=(c,x,y,k,P,t,calm)=>at(c,x,y,k,c=>{const s=calm?0:Math.sin(t*.9+x)*1.5;ell(c,8,1,56,12,'#5b465066');poly(c,'#5a3428',[-10,1],[-5,-52],[-26,-84],[-20,-87],[0,-62],[20,-92],[26,-88],[7,-50],[12,1]);poly(c,'#7b4a38',[-10,1],[-5,-52],[-1,-54],[-2,1]);
 for(const[a,b,q,i]of[[-40,-88,30,0],[40,-92,32,0],[2,-86,30,0],[-22,-116,32,1],[24,-122,32,1],[0,-140,26,1],[-34,-100,18,2],[12,-128,19,2],[36,-104,15,2]])ell(c,a+s*(1-b/140),b,q,q*.82,P[i]);
 c.fillStyle=P[3];for(let i=0;i<22;i++){const a=i*2.4,q=Math.sqrt(i/22),px=Math.cos(a)*q*62+s,py=-108+Math.sin(a)*q*40;c.beginPath();c.moveTo(px,py-4);c.lineTo(px+4,py);c.lineTo(px,py+3);c.lineTo(px-4,py);c.fill()}});
const RED=['#b8322f','#db4a34','#f2764a','#ffa95e'],GOLD=['#c97a1e','#e99a2b','#f9bf4a','#ffe08a'];
const stoneLamp=(c,x,y)=>{ell(c,x+3,y+2,22,6,'#5b465066');rr(c,x-17,y-9,34,10,3,'#7f7f88');rr(c,x-17,y-9,34,4,2,'#aeb0b6');rr(c,x-7,y-42,14,34,2,'#94959d');c.fillStyle='#74757e';c.fillRect(x+3,y-42,4,34);rr(c,x-15,y-49,30,8,2,'#aeb0b6');rr(c,x-12,y-69,24,21,2,'#85868f');rr(c,x-8,y-66,16,15,2,'#ffd777');c.fillStyle='#85868f';c.fillRect(x-1,y-66,2,15);poly(c,'#74757e',[x-25,y-67],[x-13,y-84],[x+13,y-84],[x+25,y-67]);poly(c,'#aeb0b6',[x-25,y-67],[x-13,y-84],[x+2,y-84],[x-9,y-67]);ell(c,x,y-87,5,6,'#94959d');ell(c,x-12,y-70,7,2.5,'#7fa35a')};
const onsen={id:'onsen',n:'Suối nước nóng',price:800,say:'Hồ nóng giữa rừng lá đỏ. Ngâm một lúc là vừa sạch vừa khoẻ.',
 layout({W,H,HZ,nar}){const D=H-HZ,P=(x,f)=>({x:W*x,y:HZ+D*f});
  const w=nar?{x:W*.55,y:HZ+D*.37,rx:W*.33,ry:D*.115}:{x:W*.64,y:HZ+D*.42,rx:Math.min(W*.245,290),ry:D*.165};
  const O={water:w,rest:nar?{...P(.66,.76),rx:92,ry:28}:{...P(.2,.4),rx:92,ry:26},house:{x:nar?W*.22:W*.17,y:HZ+40},
   maples:nar?[{...P(.93,.15),k:1,p:0},{...P(.08,.5),k:.9,p:1}]:[{...P(.955,.2),k:1.05,p:0},{...P(.39,.13),k:.85,p:1},{...P(.955,.86),k:1,p:0}],
   lamp:nar?[P(.1,.24),P(.94,.52),P(.3,.7)]:[P(.335,.29),P(.93,.55),P(.37,.8)],buck:{x:w.x-w.rx*.62,y:w.y+w.ry+40},spout:{x:w.x+w.rx*.62,y:w.y-w.ry-4},k:cl(HZ/190,.85,1.15)};
  O.solid=[{x:O.house.x,y:O.house.y,rx:122*O.k,ry:24},...O.maples.map(p=>({x:p.x,y:p.y,rx:26,ry:12})),...O.lamp.map(p=>({...p,rx:24,ry:11})),{...O.buck,rx:36,ry:12},{x:O.spout.x+20,y:O.spout.y,rx:34,ry:12}];return O},
 paint(g,{W,H,HZ,O}){const r=rng(37),D=H-HZ;
  g.fillStyle=grad(g,0,HZ,'#7f86cf','#d7a6cf','#ffd3bd');g.fillRect(0,0,W,HZ+4);for(const[x,y,k]of[[.4,.34,.9],[.62,.55,.7],[.84,.36,1]])cloud(g,W*x,HZ*y,k,'#ffe6ea99');
  // núi tuyết
  const mt=(x,w,h,f,d,q)=>{const b=HZ;poly(g,f,[x-w,b],[x-w*.14,b-h],[x+w*.1,b-h],[x+w,b]);poly(g,d,[x+w*.1,b-h],[x+w,b],[x+w*.2,b],[x+w*.02,b-h*.5]);poly(g,q,[x-w*.14,b-h],[x+w*.1,b-h],[x+w*.406,b-h*.66],[x+w*.22,b-h*.56],[x+w*.1,b-h*.68],[x-w*.03,b-h*.54],[x-w*.16,b-h*.67],[x-w*.45,b-h*.64])};
  mt(W*.8,W*.3,HZ*.5,'#a99bd0','#9689c2','#f3e6f4');mt(W*.52,Math.min(W*.3,270),HZ*.74,'#8f86c4','#7b72b3','#fff');
  ridge(g,W,HZ+4,'#b58fb8',x=>34+wave(10,130,1)(x));
  // rừng thu
  for(const[y,q,P]of[[-34,14,['#c9693f','#b4504a','#d98a45']],[-20,17,['#e0913a','#cf4a38','#b83a3a','#e9ad4a']]])for(let x=-8;x<W+20;x+=q*1.45){const a=HZ+y-r()*9,f=P[r()*P.length|0];ell(g,x,a+6,q,q*1.15,f);ell(g,x-q*.3,a+1,q*.55,q*.5,'#ffffff26')}
  for(let i=0;i<4;i++)ell(g,W*(.15+i*.27),HZ-24,W*.17,5,'#fff0f055');
  // sân đá phiến
  g.fillStyle=grad(g,HZ,H,'#8f8088','#776a74');g.fillRect(0,HZ-1,W,D+2);
  let y=HZ+20;while(y<H+10){const h=17+(y-HZ)/D*19;let x=-r()*60;while(x<W){const w=(38+r()*46)*(.8+(y-HZ)/D*.6),f=['#c4b8b8','#b8acb0','#cdc2bd','#bdb3ba'][r()*4|0];rr(g,x+2,y+2.5,w-4,h-3,8,'#6b5f69');rr(g,x+2,y+1,w-4,h-4,8,f);rr(g,x+7,y+2.5,w*.45,2.4,1.2,'#ffffff40');if(r()<.2)line(g,'#8f838a',1.5,[x+w*.4,y+4],[x+w*.55,y+h*.5],[x+w*.5,y+h*.75]);x+=w}y+=h}
  // mảng rêu
  const moss=(x,y,a,b)=>{for(const[o,f]of[[4,'#55663f'],[0,'#7d9a4d'],[-3,'#93b259']]){g.fillStyle=f;g.beginPath();for(let i=0;i<=72;i++){const q=i/72*TAU,k=1+Math.sin(q*3+x)*.09+Math.sin(q*7)*.05;g.lineTo(x+Math.cos(q)*a*k*(o<0?.93:1),y+o+Math.sin(q)*b*k*(o<0?.86:1))}g.fill()}for(let i=0;i<a/3;i++){const q=r()*TAU,k=Math.sqrt(r())*.85;ell(g,x+Math.cos(q)*a*k,y+Math.sin(q)*b*k,3,1.8,r()<.5?'#b3cc72':'#6b8842')}};
  for(const p of O.maples)moss(p.x,p.y+4,92*p.k,30);const w=O.water;moss(w.x,w.y+5,w.rx+48,w.ry+32);moss(W*.02,H-10,110,34);for(const p of O.lamp)moss(p.x,p.y+2,40,14);
  // rào tre
  g.fillStyle='#4a3c4655';g.fillRect(0,HZ+26,W,6);for(let i=0;i*10<W;i++){const x=i*10-4,h=48+i*13%7*.7;rr(g,x,HZ+27-h,9,h,3,i%3?'#cdb56a':'#bda257');g.fillStyle='#8f7a3c';g.fillRect(x+6.5,HZ+29-h,2.5,h-2);g.fillRect(x,HZ+4+i*7%9,9,1.6)}for(const y of[HZ-12,HZ+13]){rr(g,-4,y,W+8,6,3,'#a58a45');for(let x=16;x<W;x+=60)rr(g,x,y-2,5,10,1,'#4a3328')}
  // nhà tắm mái ngói
  at(g,O.house.x,O.house.y,O.k,g=>{ell(g,8,3,124,15,'#4a3c4677');rr(g,-94,-78,188,80,2,'#6b3f2c');g.fillStyle='#54301f';for(let x=-94;x<94;x+=17)g.fillRect(x,-78,2,80);rr(g,-100,-8,200,11,2,'#8d8a92');rr(g,-100,-8,200,4,2,'#b9b7bd');
   for(const x of[-66,66]){rr(g,x-20,-58,40,38,2,'#3b2219');rr(g,x-17,-55,34,32,1,'#ffe2a0');g.fillStyle='#6b3f2c';for(let i=-1;i<2;i++)g.fillRect(x+i*9-1,-55,2,32);g.fillRect(x-17,-40,34,2)}
   rr(g,-32,-64,64,62,2,'#2c1812');rr(g,-32,-66,64,5,2,'#d9a55a');for(let i=0;i<4;i++)rr(g,-31+i*15.7,-62,14.7,33,[0,0,3,3],'#d8433c');
   // hình hơi nước trên rèm
   for(const a of[-8,0,8])curve(g,'#fff',2.6,a,-42,a-4,-48,a,-54);g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.ellipse(0,-42,13,6,0,.3,2.84);g.stroke();
   const roof=(y,w,h,k)=>{g.fillStyle='#3d4a63';g.beginPath();g.moveTo(-w-14,y+3);g.quadraticCurveTo(-w*.72,y-6,-w*k,y-h);g.lineTo(w*k,y-h);g.quadraticCurveTo(w*.72,y-6,w+14,y+3);g.lineTo(w+4,y+9);g.lineTo(-w-4,y+9);g.fill();g.strokeStyle='#56668a';g.lineWidth=3;for(let i=-9;i<=9;i++){const a=i/9.5;g.beginPath();g.moveTo(a*w*k,y-h+2);g.quadraticCurveTo(a*w*.76,y-8,a*(w+4),y+4);g.stroke()}rr(g,-w*k-7,y-h-6,w*k*2+14,8,4,'#6f82aa');g.fillStyle='#2c364b';g.fillRect(-w-4,y+6,w*2+8,4)};
   roof(-76,104,38,.66);rr(g,-44,-132,88,20,1,'#6b3f2c');for(let i=0;i<4;i++)rr(g,-37+i*20,-128,14,12,1,'#ffe2a0');roof(-130,54,24,.6);
   for(const x of[-40,40]){ell(g,x,-50,8,10,'#ff6a4a');ell(g,x,-50,3.5,9.5,'#ffd777')}});
  // đường đá dẫn từ cửa
  const S=[[O.house.x,HZ+64],[O.house.x+34,HZ+82],[O.house.x+78,HZ+94],[O.house.x+126,HZ+100]];for(const[a,b]of S){ell(g,a,b+3,23,9,'#5b4f59');ell(g,a,b,22,8,'#e3dad4');ell(g,a-6,b-2,9,2.5,'#f7f0ea')}
  // hồ nóng: đá, nước đục màu ngọc
  ell(g,w.x,w.y+7,w.rx+20,w.ry+16,'#54484f');ell(g,w.x,w.y+2,w.rx+14,w.ry+11,'#8d8a92');ell(g,w.x,w.y,w.rx,w.ry,'#2f9c97');ell(g,w.x,w.y+5,w.rx-6,w.ry-6,'#58c4b6');ell(g,w.x,w.y+8,w.rx*.8,w.ry*.72,'#7fd9c8');ell(g,w.x-w.rx*.2,w.y+2,w.rx*.5,w.ry*.4,'#a9ecdc');ell(g,w.x-w.rx*.42,w.y-w.ry*.42,w.rx*.26,w.ry*.12,'#d6fbf0');
  const n=Math.round(w.rx/9.5);for(let i=0;i<n;i++){const a=i/n*TAU+.1,q=r();rock(g,w.x+Math.cos(a)*(w.rx+14),w.y+Math.sin(a)*(w.ry+11),14+q*9,9+q*6,...(i%3?['#5f5a66','#918d98','#c2bfc6']:['#5d5150','#a0928c','#d3c7bf']))}
  // chõng gỗ thấp: bé nằm trực tiếp lên mặt chõng
  const b=O.rest,x0=b.x-b.rx,y0=b.y-b.ry;rr(g,x0-2,y0+14,b.rx*2+12,b.ry*2+4,5,'#4a3c4666');for(const s of[-1,1])rr(g,b.x+s*(b.rx-10)-5,b.y+b.ry-4,10,17,2,'#54301f');rr(g,x0-4,y0-2,b.rx*2+8,b.ry*2+12,4,'#7a4a2f');rr(g,x0-4,y0-4,b.rx*2+8,b.ry*2+4,4,'#c98f58');rr(g,x0+4,y0+1,b.rx*2-8,b.ry*2-6,2,'#c9cf8a');g.fillStyle='#aab56b';for(let x=x0+10;x<b.x+b.rx-6;x+=6)g.fillRect(x,y0+1,1.2,b.ry*2-6);for(const q of[-.34,.34]){g.fillStyle='#4f7a4a';g.fillRect(b.x+q*b.rx*2-2,y0+1,4,b.ry*2-6)}for(const[x,f,l]of[[x0+9,'#d8433c','#f2764a'],[b.x+b.rx-33,'#4f6fb0','#7f9ad0']]){rr(g,x,b.y-10,24,17,7,f);rr(g,x,b.y-10,24,6,3,l)}
  // lá rụng
  for(let i=0;i<W*D/5200;i++){const x=r()*W,y=HZ+40+r()*(D-44),f=['#db4a34','#f2764a','#f9bf4a','#b8322f'][r()*4|0];if(inE(x,y,w)&&r()<.7)continue;if(y<O.house.y+4&&Math.abs(x-O.house.x)<130)continue;const a=r()*6;g.save();g.translate(x,y);g.scale(1,.7);g.rotate(a);g.fillStyle=f;g.beginPath();for(let k=0;k<10;k++){const u=k*.628,q=k%2?2.4:6;g.lineTo(Math.cos(u)*q,Math.sin(u)*q)}g.fill();line(g,f,1.2,[0,0],[-8,1]);g.restore()}},
 live(c,{O,t,calm}){const w=O.water,q=calm?1:t;c.lineWidth=2;c.strokeStyle='#eafff8';for(let i=0;i<4;i++){const f=calm?i/4:(t*.22+i/4)%1;c.globalAlpha=(1-f)*.6;c.beginPath();c.ellipse(w.x+(i-1.5)*w.rx*.4,w.y+(i%2*2-1)*w.ry*.25,8+f*30,3+f*10,0,0,TAU);c.stroke()}c.globalAlpha=1;
  // vịt cao su
  const dx=w.x-w.rx*.35+Math.sin(q*.3)*26,dy=w.y-w.ry*.3+Math.sin(q*1.3)*2;ell(c,dx,dy+5,15,4,'#2f9c9766');ell(c,dx,dy,12,8,'#ffc93c');ell(c,dx-9,dy-4,5,4,'#ffc93c');ell(c,dx+8,dy-9,7,7,'#ffd95e');poly(c,'#f07b3a',[dx+13,dy-10],[dx+20,dy-8],[dx+13,dy-5]);ell(c,dx+10,dy-11,1.3,1.5,'#3b2219');ell(c,dx-2,dy-1,5,3.5,'#f0ab22');
  // hơi nước sau hồ
  for(let i=0;i<7;i++){const f=calm?(i*.37)%1:(t*.11+i*.37)%1,x=w.x+Math.sin(i*2.3)*w.rx*.8+Math.sin(q*.6+i)*9;c.globalAlpha=Math.sin(f*3.1416)*.3;ell(c,x,w.y-w.ry*.3-f*96,20+f*24,12+f*16,'#fff')}c.globalAlpha=1},
 objects(O){const w=O.water,b=O.rest,L=O.maples.map(p=>({y:p.y,draw:(c,s={})=>maple(c,p.x,p.y,p.k,p.p?GOLD:RED,s.t||0,s.calm)}));
  O.lamp.forEach(p=>L.push({y:p.y,draw:c=>stoneLamp(c,p.x,p.y)}));
  // ô giấy đỏ che chõng, chân ở mép sau
  L.push({y:b.y-b.ry-2,draw(c){const x=b.x+b.rx*.7,y=b.y-b.ry-2;rr(c,x-3,y-128,6,129,2,'#54301f');c.fillStyle='#d8433c';c.beginPath();c.moveTo(x-84,y-98);c.quadraticCurveTo(x-34,y-134,x,y-144);c.quadraticCurveTo(x+34,y-134,x+84,y-98);c.quadraticCurveTo(x,y-84,x-84,y-98);c.fill();c.fillStyle='#b32f2e';c.beginPath();c.moveTo(x,y-144);c.quadraticCurveTo(x+34,y-134,x+84,y-98);c.quadraticCurveTo(x+60,y-93,x+36,y-91.5);c.fill();c.strokeStyle='#ffd9a0';c.lineWidth=3;c.beginPath();c.moveTo(x-62,y-107);c.quadraticCurveTo(x,y-97,x+62,y-107);c.stroke();c.strokeStyle='#8f2222';c.lineWidth=1.2;for(const a of[-56,-28,0,28,56]){c.beginPath();c.moveTo(x,y-144);c.quadraticCurveTo(x+a*.6,y-124,x+a,y-92-Math.abs(a)*.04);c.stroke()}ell(c,x,y-145,5,4,'#3b2219')}});
  L.push({y:O.buck.y,draw(c){const{x,y}=O.buck;ell(c,x+3,y+2,40,8,'#5b465066');const bk=(a,h)=>{poly(c,'#d9a55a',[x+a-16,y-h-20],[x+a+16,y-h-20],[x+a+13,y-h],[x+a-13,y-h]);poly(c,'#b9803f',[x+a+5,y-h-20],[x+a+16,y-h-20],[x+a+13,y-h],[x+a+4,y-h]);c.fillStyle='#7a4a2f';c.fillRect(x+a-15,y-h-14,30,2.5);c.fillRect(x+a-14,y-h-6,28,2.5);ell(c,x+a,y-h-20,16,4,'#f0c684');ell(c,x+a,y-h-20,13,2.8,'#8a5a30')};bk(-17,0);bk(17,0);bk(0,20);rr(c,x-13,y-50,26,9,4,'#fff');rr(c,x-13,y-47,26,3,1,'#8fc3e8')}});
  // ống tre rót nước nóng
  L.push({y:O.spout.y,draw(c,{t=0,calm}={}){const{x,y}=O.spout;ell(c,x+24,y+2,28,7,'#5b465066');rock(c,x+34,y-4,20,13);rr(c,x+14,y-62,8,63,3,'#8fa850');rr(c,x+19,y-62,3,63,1,'#6b8038');for(const i of[-44,-22]){c.fillStyle='#5a6b2e';c.fillRect(x+14,y+i,8,2)}c.save();c.translate(x+18,y-50);c.rotate(-.24);rr(c,-46,-6,62,11,5,'#b5cc6a');rr(c,-46,1,62,4,2,'#8fa850');c.fillStyle='#6b8038';c.fillRect(-14,-6,2,11);ell(c,-46,-.5,3,5,'#4a5a24');c.restore();
   const wy=y+22,s=calm?0:Math.sin(t*12);c.strokeStyle='#d6fbf0dd';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x-27,y-38);c.quadraticCurveTo(x-36,y-30,x-36+s,wy);c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();ell(c,x-36,wy,13,4,'#ffffffaa')}});
  // làn hơi mỏng trước hồ, phủ nhẹ lên bé đang ngâm
  L.push({y:w.y+w.ry*.7,draw(c,{t=0,calm}={}){for(let i=0;i<5;i++){const f=calm?(i*.29)%1:(t*.09+i*.29)%1;c.globalAlpha=Math.sin(f*3.1416)*.24;ell(c,w.x+(i-2)*w.rx*.36+Math.sin((calm?0:t*.5)+i*2)*12,w.y+w.ry*.3-f*80,26+f*26,11+f*14,'#fff')}c.globalAlpha=1}});return L},
 lights:O=>[[O.house.x,O.house.y-44*O.k,120],...O.lamp.map(p=>[p.x,p.y-58,115])],
 thumb:mini(g=>{g.fillStyle=grad(g,0,30,'#7f86cf','#ffc9c0');g.fillRect(0,0,120,30);poly(g,'#8f86c4',[34,30],[57,6],[65,6],[90,30]);poly(g,'#fff',[57,6],[65,6],[75,16],[67,14],[61,18],[55,13],[48,16]);for(let i=0;i<14;i++)ell(g,i*9.5,28,7,7,['#cf4a38','#e0913a','#b83a3a'][i%3]);
  g.fillStyle='#b5a9ad';g.fillRect(0,32,120,48);for(let y=38;y<80;y+=8){line(g,'#8b7e87',1,[0,y],[120,y]);for(let x=(y%16)*1.2;x<120;x+=20)line(g,'#8b7e87',1,[x,y],[x,y+8])}
  rr(g,6,22,34,18,1,'#6b3f2c');poly(g,'#3d4a63',[1,25],[12,12],[34,12],[45,25]);rr(g,11,3.5,24,9,1,'#6b3f2c');poly(g,'#3d4a63',[7,8],[15,1],[31,1],[39,8]);rr(g,17,27,12,8,1,'#d8433c');
  ell(g,78,53,35,17,'#6b6570');for(let i=0;i<16;i++){const a=i*.3927;rock(g,78+Math.cos(a)*32,53+Math.sin(a)*14.5,5.5,4)}ell(g,78,53,28,11,'#4fbfb0');ell(g,75,53,18,6,'#a9ecdc');
  g.lineCap='round';for(const x of[64,78,92]){g.strokeStyle='#ffffffee';g.lineWidth=3.4;g.beginPath();g.moveTo(x,49);g.bezierCurveTo(x-7,42,x+7,36,x,28);g.stroke()}
  rr(g,107,34,3,16,1,'#5a3428');ell(g,108,28,12,10,'#db4a34');ell(g,105,24,7,5,'#f2764a');rr(g,10,57,28,10,1.5,'#c98f58');rr(g,12,58,24,6,1,'#c9cf8a')})};

/* ================= TRƯỜNG ĐUA ================= */
const TW=46,TH=30; // nửa bề rộng đường chạy theo ngang và dọc
const arcPt=(o,k,a)=>[o.x+Math.cos(a)*(o.rx+TW*k),o.y+Math.sin(a)*(o.ry+TH*k)];
const railSeg=(g,o,k,a,b,n)=>{const h=17,P=[];for(let i=0;i<=n;i++)P.push(arcPt(o,k,a+(b-a)*i/n));line(g,'#2f6b2a55',4,...P.map(([x,y])=>[x+2,y+2]));for(let i=0;i<n;i++){const[x,y]=P[i];rr(g,x-2.5,y-h,5,h+1,1.5,'#fff');g.fillStyle='#bccbd6';g.fillRect(x+.8,y-h,1.7,h)}line(g,'#bccbd6',5,...P.map(([x,y])=>[x,y-h+1.5]));line(g,'#fff',4,...P.map(([x,y])=>[x,y-h]))};
const hedge=(c,x,y,k)=>at(c,x,y,k,c=>{ell(c,3,2,52,9,'#2f6b2a66');for(const[a,b,q]of[[-34,-12,16],[-12,-16,19],[12,-16,19],[34,-12,16]]){ell(c,a,b,q,q*.86,'#2f7f43');ell(c,a-3,b-4,q*.7,q*.5,'#4da657')}[[-40,-10],[-26,-20],[-14,-9],[0,-22],[10,-8],[24,-20],[38,-12]].forEach(([a,b],i)=>flower(c,a,b,4.2,['#ff7aa8','#fff','#ffd84a'][i%3]))});
const pole=(c,x,y,s,f)=>{ell(c,x+2,y+1,10,3.5,'#2f6b2a66');for(let i=0;i<6;i++)rr(c,x-3.5,y-78+i*13,7,13.5,1,i%2?'#fff':f);ell(c,x,y-94,17,17,'#fff');ell(c,x,y-94,14,14,f);text(c,s,x,y-93,18,'#fff')};
const track={id:'track',n:'Trường đua',price:1500,say:'Đường chạy oval, khán đài đầy cờ. Ai về đích trước nào!',
 layout({W,H,HZ,nar}){const y0=HZ+(nar?108:104),y1=H-50,x=W/2,lane={x,y:(y0+y1)/2,rx:W/2-74,ry:(y1-y0)/2},iy=lane.ry-TH,ix=lane.rx-TW;
  const O={lane,gate:{x:x+lane.rx,y:lane.y},podium:{x,y:lane.y-iy*(nar?.5:.36)},hedge:[-1,1].map(s=>({x:x+s*ix*.62,y:lane.y-iy*(nar?.28:.42)})),pole:[{x:x-ix*(nar?.72:.8),y:lane.y+iy*(nar?.3:.2),s:'4'},{x:x+ix*(nar?.66:.55),y:lane.y+iy*(nar?.42:.6),s:'2'}],cool:{x:x-ix*(nar?.3:.42),y:lane.y+iy*(nar?.8:.56)},flood:[{x:W*.045,y:HZ+30},{x:W*.955,y:HZ+30}],stand:{x:W*(nar?.5:.47),y:HZ+34,w:W*(nar?.84:.76)},k:cl(HZ/190,.85,1.15)};
  O.solid=[{...O.podium,rx:78,ry:20},...O.hedge.map(o=>({...o,rx:54,ry:16})),...O.pole.map(o=>({x:o.x,y:o.y,rx:14,ry:8})),{...O.cool,rx:44,ry:14},{x:O.gate.x-TW-7,y:O.gate.y,rx:12,ry:8},{x:O.gate.x+TW+5,y:O.gate.y,rx:12,ry:8}];return O},
 paint(g,{W,H,HZ,O}){const r=rng(53),o=O.lane;
  g.fillStyle=grad(g,0,HZ,'#2f86e0','#8fcbf5','#e3f4ff');g.fillRect(0,0,W,HZ+4);for(const[x,y,k]of[[.1,.4,.9],[.36,.26,.8],[.66,.3,1],[.92,.5,.9]])cloud(g,W*x,HZ*y,k);
  // thành phố xa
  for(let x=0;x<W;){const w=18+r()*24,h=26+r()*42;g.fillStyle=r()<.5?'#a8c8e4':'#97bbdc';g.fillRect(x,HZ-h,w,h+4);g.fillStyle='#d8eafa';for(let y=HZ-h+6;y<HZ-6;y+=9)for(let a=4;a<w-5;a+=7)g.fillRect(x+a,y,3,4);x+=w+r()*6}
  for(let x=-6;x<W+20;x+=26){const q=13+r()*5;ell(g,x,HZ+6-r()*5,q,q*1.1,'#2f7f4f');ell(g,x-4,HZ-r()*3,q*.55,q*.5,'#4fa060')}
  // cỏ ngoài đường chạy, sọc toả từ tâm
  g.fillStyle=grad(g,HZ,H,'#4fb85a','#2f9550');g.fillRect(0,HZ+4,W,H);
  g.save();g.beginPath();g.rect(0,HZ+4,W,H);g.clip();for(let i=0;i<20;i+=2){const a=i/20*TAU,b=(i+1)/20*TAU,R=W+H;poly(g,'#ffffff14',[o.x,o.y],[o.x+Math.cos(a)*R,o.y+Math.sin(a)*R],[o.x+Math.cos(b)*R,o.y+Math.sin(b)*R])}g.restore();
  // khán đài
  const s=O.stand,k=O.k,w=s.w/k;at(g,s.x,s.y,k,g=>{const L=-w/2;rr(g,L-6,0,w+18,9,3,'#1f6e3e66');
   for(let i=4;i>=0;i--){const y=-22-i*15,a=L+i*5;rr(g,a,y,w-i*10,17,1,i%2?'#dfe6ee':'#f4f7fa');g.fillStyle='#b8c5d3';g.fillRect(a,y+14,w-i*10,3);
    for(let x=a+8;x<a+w-i*10-8;x+=11){if(r()<.1)continue;const f=['#ff7a6b','#ffd25e','#6fc3f2','#f79ac2','#8fdc8a','#fff','#c4a2f0'][r()*7|0],hh=['#5a3428','#2c2c3a','#c98a4c','#e8b7c8','#8a8f9c'][r()*5|0],j=r()*2;rr(g,x-4,y+4-j,8,9,3,f);ell(g,x,y+1-j,3.8,3.8,'#ffe0c4');ell(g,x,y-.6-j,3.9,2.6,hh);if(r()<.2){poly(g,hh,[x-4,y-1-j],[x-3,y-7-j],[x-.5,y-2-j]);poly(g,hh,[x+4,y-1-j],[x+3,y-7-j],[x+.5,y-2-j])}}}
   for(const f of[.18,.5,.82]){const x=L+w*f;poly(g,'#c6d1dc',[x-9,-84],[x+9,-84],[x+15,-6],[x-15,-6]);g.fillStyle='#a9b7c6';for(let y=-78;y<-8;y+=8)g.fillRect(x-13,y,26,2)}
   rr(g,L-4,-18,w+8,20,2,'#1f5fb0');rr(g,L-4,-18,w+8,4,2,'#4f94e0');const m=Math.floor(w/120);for(let i=0;i<m;i++){const x=L+(i+.5)*w/m;text(g,'TRACEN',x,-6,13,'#fff');flower(g,x-38,-6,3.5,'#ffd25e');flower(g,x+38,-6,3.5,'#ff9dbd')}
   g.fillStyle='#8fa2b5';for(let i=0;i<=6;i++)g.fillRect(L+26+i*(w-52)/6-2,-122,4,40);
   poly(g,'#fff',[L-12,-108],[L+18,-136],[-L-18,-136],[-L+12,-108]);poly(g,'#e8463f',[L-12,-108],[-L+12,-108],[-L+10,-100],[L-10,-100]);g.fillStyle='#dce5ee';for(let i=1;i<12;i++)g.fillRect(L+i*w/12,-136,2,28);rr(g,L+14,-140,w-28,6,3,'#c6d1dc')});
  // đèn pha
  for(const f of O.flood)at(g,f.x,f.y,k,g=>{ell(g,2,1,12,4,'#1f6e3e66');poly(g,'#c6d1dc',[-6,0],[-3,-128],[3,-128],[6,0]);g.fillStyle='#8fa2b5';g.fillRect(0,-128,3,128);rr(g,-22,-150,44,26,3,'#5f7286');for(let i=0;i<6;i++){ell(g,-14+i%3*14,-143+(i/3|0)*12,5,5,'#fff7d0');ell(g,-15+i%3*14,-144+(i/3|0)*12,2.5,2.5,'#fff')}});
  // bảng quảng cáo thấp dưới khán đài
  const ay=HZ+40,cs=['#ffc93c','#ff7aa8','#35b8c9','#fff'];g.fillStyle='#1f6e3e55';g.fillRect(0,ay+15,W,5);for(let i=0;i*88<W;i++){rr(g,i*88+1,ay-4,86,20,2,cs[i%4]);g.fillStyle='#00000018';g.fillRect(i*88+1,ay+12,86,4);const x=i*88+44,q=i%4===3?'#e8463f':'#fff';if(i%2){for(let a=-2;a<3;a++)ell(g,x+a*13,ay+5,3.5,3.5,q)}else for(let a=-1;a<3;a++)poly(g,q,[x+a*14-9,ay],[x+a*14-3,ay],[x+a*14+4,ay+5],[x+a*14-3,ay+10],[x+a*14-9,ay+10],[x+a*14-2,ay+5])}
  // đường chạy
  const ring=(q,f)=>ell(g,o.x,o.y,o.rx+TW*q,o.ry+TH*q,f),cir=(q,f,lw)=>{g.strokeStyle=f;g.lineWidth=lw;g.beginPath();g.ellipse(o.x,o.y,o.rx+TW*q,o.ry+TH*q,0,0,TAU);g.stroke()};
  ell(g,o.x,o.y+5,o.rx+TW+7,o.ry+TH+5,'#237a43');ring(1.12,'#fff');ring(1,grad(g,o.y-o.ry,o.y+o.ry,'#d9774f','#c9633f'));
  for(let i=0;i<W*1.3;i++){const a=r()*TAU,q=r()*1.9-.95,[x,y]=arcPt(o,q,a);ell(g,x,y,2.2,1.1,r()<.5?'#b3533488':'#eb9a7488')}
  cir(.34,'#ffffffb8',2.2);cir(-.34,'#ffffffb8',2.2);
  // vạch đích ca rô
  const gx=O.gate.x-TW+2,gy=O.gate.y;for(let j=0;j<3;j++)for(let i=0;i<11;i++){g.fillStyle=(i+j)%2?'#2b2f3a':'#fff';g.fillRect(gx+i*8,gy-9+j*6,8,6)}
  // số làn ở vạch xuất phát bên trái
  const lx=o.x-o.rx;g.fillStyle='#fff';g.fillRect(lx-TW+2,gy-22,TW*2-4,3);['1','2','3'].forEach((t,i)=>{g.save();g.translate(lx+(i-1)*30,gy-4);g.scale(1,.65);text(g,t,0,0,24,'#ffffffdd');g.restore()});
  // sân trong ô ca rô
  ring(-1,'#fff');g.save();g.beginPath();g.ellipse(o.x,o.y,o.rx-TW-4,o.ry-TH-3,0,0,TAU);g.clip();g.fillStyle='#74cf5e';g.fillRect(0,0,W,H);const cw=W/11,ch=cw*.42;for(let j=-24;j<24;j++)for(let i=-7;i<8;i++)if((i+j)&1){g.fillStyle='#8add70';g.fillRect(o.x+i*cw,o.y+j*ch,cw+.5,ch+.5)}
  // móng ngựa cắt trên cỏ
  const hy=o.y+(o.ry-TH)*.34,hs=cl((o.ry-TH)/150,.62,1.2);g.lineCap='butt';for(const[d,f,lw]of[[2,'#4ba548',21],[0,'#d8f59a',19]]){g.strokeStyle=f;g.lineWidth=lw*hs;g.beginPath();g.ellipse(o.x,hy+d,58*hs,36*hs,0,2.2,.94+TAU);g.stroke()}for(let i=0;i<7;i++){const a=2.65+i*.687;ell(g,o.x+Math.cos(a)*58*hs,hy+Math.sin(a)*36*hs,3.6*hs,2.4*hs,'#5fb84f')}
  for(let i=0;i<W/9;i++){const x=r()*W,y=o.y+(r()*2-1)*o.ry;if(r()<.3)flower(g,x,y,2.8,['#fff','#ffe173'][r()*2|0]);else tuft(g,x,y,r()<.5?'#4ba548':'#c4f09a')}g.restore();
  railSeg(g,o,1.2,Math.PI*1.03,Math.PI*1.97,Math.round(W/26)); // rào ngoài phía sau
  railSeg(g,o,-1.1,Math.PI,TAU,Math.round(W/34)); // rào trong phía sau
  for(const[x,y]of[[26,H-34],[W-26,H-34]]){ell(g,x,y+8,22,7,'#237a43');ell(g,x,y-4,20,18,'#2f7f43');ell(g,x-4,y-9,13,9,'#4da657');for(let i=-1;i<2;i++)flower(g,x+i*13,y+16-(i?0:5),5,['#ff7aa8','#ffd84a','#fff'][i+1])}},
 live(c,{O,t,calm}){const s=O.stand,k=O.k,w=s.w/k,n=Math.max(5,Math.round(w/95)),q=calm?0:t;
  // cờ trên mái và khán giả vẫy bông
  at(c,s.x,s.y,k,c=>{for(let i=0;i<n;i++){const x=-w/2+30+i*(w-60)/(n-1),f=['#ff5a4d','#ffc93c','#35b8c9','#ff7aa8'][i%4];rr(c,x-1.2,-168,2.4,32,1,'#8fa2b5');c.fillStyle=f;c.beginPath();c.moveTo(x+1,-168);for(let a=0;a<=4;a++)c.lineTo(x+1+a*6,-168+Math.sin(q*4+a*.9+i)*a*.66+a*.7);for(let a=4;a>=0;a--)c.lineTo(x+1+a*6,-153+Math.sin(q*4+a*.9+i)*a*.66-a*.7);c.fill()}
   for(let i=0;i<9;i++){const x=-w/2+24+(i*137)%Math.max(1,w-50),y=-40-(i%4)*15,u=calm?0:Math.max(0,Math.sin(q*3+i*1.7))*5,f=i%2?'#ff7aa8':'#ffd84a';for(const s of[-1,1]){line(c,'#ffe0c4',2.5,[x+s*3,y+4],[x+s*6,y-4-u]);ell(c,x+s*6,y-6-u,3.5,3.5,f)}}})},
 objects(O){const o=O.lane,L=[],N=12;
  // rào trong phía trước, chia đoạn để xếp lớp đúng
  for(let i=0;i<N;i++){const a=Math.PI*i/N,b=Math.PI*(i+1)/N,y=Math.max(arcPt(o,-1.1,a)[1],arcPt(o,-1.1,b)[1]);L.push({y,draw:c=>railSeg(c,o,-1.1,b,a,Math.max(2,Math.round(o.rx/110)))})}
  L.push({y:O.podium.y,draw(c){const{x,y}=O.podium;ell(c,x+4,y+2,82,12,'#2f6b2a66');const bx=(a,h,f,l,s)=>{rr(c,x+a-25,y-h,50,h+2,2,f);rr(c,x+a+15,y-h,10,h+2,2,'#00000018');rr(c,x+a-27,y-h-5,54,8,3,l);text(c,s,x+a,y-h/2+2,h>30?26:18,'#fff')};bx(-50,28,'#8fa2b5','#dfe6ee','2');bx(50,20,'#c9834a','#eab482','3');bx(0,44,'#f0ab22','#ffe173','1');
   // cúp vàng
   rr(c,x-9,y-56,18,7,2,'#6d3f1b');rr(c,x-2.5,y-64,5,9,1,'#e0a020');c.strokeStyle='#e0a020';c.lineWidth=3.5;for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*13,y-78,6,7,0,0,TAU);c.stroke()}c.fillStyle='#ffc93c';c.beginPath();c.moveTo(x-14,y-90);c.lineTo(x+14,y-90);c.quadraticCurveTo(x+13,y-64,x,y-62);c.quadraticCurveTo(x-13,y-64,x-14,y-90);c.fill();ell(c,x,y-90,14,3.5,'#ffe98f');ell(c,x-6,y-79,2.5,7,'#fff3bd')}});
  O.hedge.forEach(p=>L.push({y:p.y,draw:c=>hedge(c,p.x,p.y,1)}));O.pole.forEach((p,i)=>L.push({y:p.y,draw:c=>pole(c,p.x,p.y,p.s,i?'#e8463f':'#2f6fd0')}));
  // bàn nước
  L.push({y:O.cool.y,draw(c){const{x,y}=O.cool;ell(c,x+3,y+2,46,8,'#2f6b2a66');for(const s of[-34,30])rr(c,x+s,y-26,5,27,1,'#8fa2b5');rr(c,x-42,y-34,84,8,2,'#fff');poly(c,'#35b8c9',[x-42,y-27],[x+42,y-27],[x+39,y-11],[x-39,y-11]);for(let i=0;i<4;i++)poly(c,'#fff',[x-36+i*21,y-27],[x-26+i*21,y-27],[x-31+i*21,y-19]);rr(c,x-36,y-64,28,31,5,'#ff8a2b');rr(c,x-37,y-67,30,8,3,'#fff');rr(c,x-24,y-41,5,5,1,'#fff');for(let i=0;i<3;i++){const a=x+3+i*13;rr(c,a-4,y-49,8,16,3,'#6fc3f2');rr(c,a-2.5,y-54,5,6,1,'#fff');c.fillStyle='#fff';c.fillRect(a-4,y-43,8,4)}}});
  // cổng đích chắn ngang làn bên phải
  L.push({y:O.gate.y,draw(c,{t=0,calm}={}){const{x,y}=O.gate,a=x-TW-7,b=x+TW+5;for(const p of[a,b]){ell(c,p+2,y+1,12,4,'#2f6b2a66');for(let i=0;i<8;i++)rr(c,p-4.5,y-168+i*21,9,21.5,1,i%2?'#fff':'#e8463f');c.fillStyle='#00000018';c.fillRect(p+1.5,y-168,3,168);rr(c,p-7,y-7,14,9,2,'#5f7286')}
   rr(c,a-6,y-186,b-a+12,36,5,'#c2332f');rr(c,a-6,y-188,b-a+12,34,5,'#e8463f');for(let j=0;j<2;j++)for(let i=0;i<Math.floor((b-a+4)/7);i++){c.fillStyle=(i+j)%2?'#2b2f3a':'#fff';c.fillRect(a-1+i*7,y-163+j*4.5,7,4.5)}text(c,'VỀ ĐÍCH',x-1,y-175,19,'#fff');
   for(const[p,f]of[[a,'#ffc93c'],[b-1,'#35b8c9']]){const s=calm?0:Math.sin(t*5+p)*2;rr(c,p-1.2,y-212,2.4,26,1,'#8fa2b5');poly(c,f,[p+1,y-212],[p-15,y-206+s],[p+1,y-199])}}});return L},
 lights:O=>[...O.flood.map(f=>[f.x,f.y-137*O.k,170]),[O.gate.x,O.gate.y-150,110],[O.stand.x-O.stand.w*.25,O.stand.y-50,130],[O.stand.x+O.stand.w*.25,O.stand.y-50,130]],
 thumb:mini(g=>{g.fillStyle=grad(g,0,28,'#2f86e0','#d8eeff');g.fillRect(0,0,120,30);g.fillStyle='#3fa655';g.fillRect(0,28,120,52);
  rr(g,14,14,92,17,1,'#eef2f6');const c=['#ff7a6b','#ffd25e','#6fc3f2','#f79ac2','#8fdc8a'];for(let j=0;j<3;j++)for(let i=0;i<21;i++)ell(g,18+i*4.2,17+j*4.2,1.5,1.5,c[(i*3+j*2)%5]);rr(g,12,28,96,5,1,'#1f5fb0');poly(g,'#fff',[9,13],[16,7],[104,7],[111,13]);rr(g,9,12,102,2.6,1,'#e8463f');for(let i=0;i<5;i++){const x=22+i*19;g.fillStyle='#7f93a8';g.fillRect(x,1,1,7);poly(g,c[i],[x+1,1],[x+8,3],[x+1,5.5])}
  ell(g,60,57,57,22,'#fff');ell(g,60,57,55.5,20.5,'#d26c46');for(const q of[0,1]){g.strokeStyle='#ffffffcc';g.lineWidth=.9;g.beginPath();g.ellipse(60,57,49-q*6,16.5-q*3.5,0,0,TAU);g.stroke()}ell(g,60,57,37.5,10.5,'#fff');ell(g,60,57,36,9.5,'#7fd566');
  rr(g,49,54,8,7,.5,'#a9b7c6');rr(g,56,49,8,12,.5,'#ffc93c');rr(g,63,56,8,5,.5,'#d08a50');
  for(let j=0;j<2;j++)for(let i=0;i<6;i++){g.fillStyle=(i+j)%2?'#2b2f3a':'#fff';g.fillRect(97.5+i*3,56+j*2.2,3,2.2)}rr(g,96,38,2.2,21,.5,'#fff');rr(g,115,38,2.2,21,.5,'#fff');rr(g,94.5,35,24,7,1.5,'#e8463f');for(let i=0;i<7;i++){g.fillStyle=i%2?'#2b2f3a':'#fff';g.fillRect(96+i*3,37.5,3,2.4)}})};

export const MAPS=[farm,orchard,beach,onsen,track];
