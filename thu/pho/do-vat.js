// Đồ trang trí đường phố, vẽ bằng mã. Gốc (0,0) là giữa đáy, n: 0 ngày .. 1 đêm, t: giây (0 là đứng yên).
// Mọi nét, kể cả quầng đèn, nằm gọn trong khung x -w/2..w/2, y -h..DUOI: giữ hình tĩnh thì cắt đúng khung này là không bị xén.
// dong:true gọi mỗi khung hình; phần đứng yên của nó đã được giữ sẵn bên trong nên rất rẻ.
import{M}from'./mau.js?v=1226154955';
export const DUOI=20;
export const DO={
  den:{w:208,h:190,dong:false,sang:[[-32,-119],[32,-119]]},
  cay0:{w:152,h:154,dong:false},
  cay1:{w:128,h:166,dong:false},
  cay2:{w:172,h:146,dong:false},
  dao:{w:176,h:152,dong:true},
  ghe:{w:108,h:58,dong:false},
  bon:{w:120,h:66,dong:false},
  rao:{w:120,h:46,dong:false},   // xếp liền nhau cách đúng 120 là nối khít
  bien:{w:124,h:138,dong:false},
  thu:{w:60,h:92,dong:false},
  tuong:{w:112,h:136,dong:false},
  xedap:{w:128,h:92,dong:false},
  co:{w:268,h:206,dong:true},    // hai cột ở x -120 và 120, người đi lọt bên dưới
  nuoc:{w:68,h:66,dong:true}
};
const TAU=Math.PI*2;
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const hinh=(g,f,d)=>{g.fillStyle=f;g.fill(new Path2D(d))};
const net=(g,f,w,d)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))};
const h2=v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0');
const so=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const pha=(a,b,q)=>{const x=so(a),y=so(b);return'#'+x.map((v,i)=>h2(v+(y[i]-v)*q)).join('')};
// Màu ban đêm: tối dịu, ngả chàm, vẫn còn nhận ra màu gốc.
const NHO=new Map;
const dem=(c,n)=>{if(!n)return c;const k=c+n;let v=NHO.get(k);if(!v){const[r,g,b]=so(c);v=pha(c,'#'+h2(r*.7+12)+h2(g*.71+10)+h2(b*.72+26),n);NHO.set(k,v)}return v};
const bong=(g,n,x,y,a,b)=>ell(g,x+a*.09,y,a,b,n>.5?M.dem.bong:M.ngay.bong);
const quang=(g,x,y,r,a,c='255,214,130')=>{const q=g.createRadialGradient(x,y,0,x,y,r);for(const[p,k]of[[0,1],[.15,.78],[.35,.42],[.6,.15],[.82,.035],[1,0]])q.addColorStop(p,`rgba(${c},${a*k})`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const ngau=s=>()=>((s=Math.imul(s^s>>>15,2246822507)+0x6D2B79F5|0)>>>0)/4294967296;
// Tán lá: mỗi chùm có lớp tối, lớp giữa, lớp sáng, đốm sáng; f = [tối, vừa, tươi, sáng]
const tan=(g,C,L,f,hat,sao=26)=>{f=f.map(C);
  for(const[x,y,r]of L)ell(g,x+1,y+3,r+2,r*.92+2,f[0]);
  for(const[x,y,r]of L){ell(g,x+1,y+1,r+.5,r*.9,f[0]);ell(g,x,y-r*.13,r*.95,r*.8,f[1]);ell(g,x-r*.08,y-r*.27,r*.74,r*.57,f[2]);ell(g,x-r*.2,y-r*.46,r*.31,r*.2,f[3])}
  const R=ngau(hat);g.lineWidth=1.5;g.lineCap='round';
  for(let i=0;i<sao;i++){const[x,y,r]=L[R()*L.length|0],a=R()*TAU,q=.3+R()*.36,X=x+Math.cos(a)*r*q,Y=y+r*.08+Math.sin(a)*r*q*.7;g.strokeStyle=f[i%3?0:3];g.globalAlpha=i%3?.5:.8;g.beginPath();g.moveTo(X-3,Y-1);g.quadraticCurveTo(X-1.5,Y+2,X,Y);g.quadraticCurveTo(X+1.5,Y+2,X+3,Y-1);g.stroke()}
  g.globalAlpha=1};
const hoa=(g,x,y,r,c,nh)=>{for(let i=0;i<5;i++){const a=i/5*TAU-.3;ell(g,x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.58,r*.5,r*.48,c)}ell(g,x,y,r*.34,r*.32,nh)};
const cot=(g,C,x,top,w=6)=>{rr(g,x-w/2,top,w,-top,w/2,C('#3f5560'));rr(g,x-w/2+1,top+2,w*.3,-top-6,1,C('#6b8490'));rr(g,x-w-1,-7,w*2+2,8,3,C('#2f424c'));rr(g,x-w*.8,-11,w*1.6,5,2,C('#3f5560'))};
const co3=(g,C,x,y,q=1)=>{for(const[a,h]of[[-5,7],[0,10],[5,6]])hinh(g,C(a?'#4f9a48':'#6cb857'),`M${x+a*q-2*q} ${y}Q${x+a*q} ${y-h*q*.6} ${x+a*q*1.5} ${y-h*q}Q${x+a*q+2*q} ${y-h*q*.5} ${x+a*q+2*q} ${y}Z`)};

const VE={
den(g,C,n){g.scale(1.35,1.35);bong(g,n,1,1,19,5.5);cot(g,C,0,-106,7);rr(g,-5,-34,10,4,2,C('#2f424c'));
  net(g,C('#3f5560'),3.6,'M0 -101C-8 -113 -24 -113 -24 -101M0 -101C8 -113 24 -113 24 -101');net(g,C('#3f5560'),2,'M-2 -86Q-13 -88 -13 -98M2 -86Q13 -88 13 -98');
  ell(g,0,-108,4.6,4.6,C('#ffc93c'));ell(g,-1.3,-109.5,1.5,1.3,C('#fff0b0'));
  for(const s of[-1,1]){const x=s*24;if(n)quang(g,x,-88,51,.68*n);
    hinh(g,n>.4?'#ffd980':'#ffedbd',`M${x-8.5} -98H${x+8.5}L${x+6} -79Q${x} -76 ${x-6} -79Z`);hinh(g,n>.4?'#fff6d2':'#fffaf0',`M${x-5} -96H${x}L${x-1} -80H${x-3.6}Z`);
    hinh(g,C('#2f424c'),`M${x-11} -97Q${x-9} -104 ${x} -105Q${x+9} -104 ${x+11} -97Z`);rr(g,x-6.5,-80,13,3.6,1.8,C('#2f424c'))}},
cay0(g,C,n){bong(g,n,2,1,50,12);
  hinh(g,C('#7a4c2c'),'M-9 -46L-10 -8Q-11 0 -17 3Q0 6 17 3Q11 0 10 -8L9 -46Z');hinh(g,C('#a87042'),'M-8 -46L-9 -8Q-9 0 -13 2.4Q-6 3 -4 -4L-3 -46Z');
  tan(g,C,[[0,-117,31],[-27,-95,29],[27,-94,29],[-42,-62,29],[43,-61,28],[1,-70,33],[-18,-52,25],[21,-51,25]],['#1f6b47','#2f8f5a','#57b56a','#93dd88'],7,34)},
cay1(g,C,n){bong(g,n,2,1,35,9.5);
  hinh(g,C('#80533a'),'M-6 -60L-7 -7Q-8 0 -13 2.4Q0 5 13 2.4Q8 0 7 -7L6 -60Z');hinh(g,C('#b27e5a'),'M-5 -60L-6 -7Q-6 0 -10 2Q-4 2.6 -2.6 -4L-1.6 -60Z');line(g,C('#80533a'),4,[2,-36],[15,-50]);
  tan(g,C,[[0,-144,17],[-10,-122,22],[13,-120,22],[-21,-94,25],[23,-91,25],[1,-98,24],[-27,-64,22],[28,-62,21],[0,-62,27]],['#1d6a68','#2b8f83','#4fb79c','#9be3c2'],19,28)},
cay2(g,C,n){bong(g,n,2,1,55,12);
  net(g,C('#8a5a34'),9,'M0 -24Q-6 -40 -26 -54M1 -24Q8 -40 28 -54');
  hinh(g,C('#8a5a34'),'M-8 -34L-9 -7Q-10 0 -17 3Q0 6 17 3Q10 0 9 -7L8 -34Z');hinh(g,C('#b98550'),'M-7 -30L-8 -7Q-8 0 -13 2.4Q-5 3 -3.4 -4L-3 -28Z');
  const L=[[-14,-106,28],[20,-102,29],[-46,-80,27],[50,-77,26],[2,-80,32],[-31,-61,24],[33,-59,24]];
  tan(g,C,L,['#4c8a35','#74ad3f','#a2cf55','#dcf08f'],31,26);
  for(const[x,y]of[[-52,-72],[-25,-94],[-28,-56],[4,-68],[13,-103],[38,-84],[56,-66],[33,-50]]){ell(g,x+.6,y+1.4,6.4,6.2,C('#c65a24'));ell(g,x,y,5.9,5.6,C('#ff9130'));ell(g,x-1.8,y-1.8,1.9,1.5,C('#ffd49a'));ell(g,x+2.4,y-6,3.4,1.7,C('#4c8a35'),-.5)}},
dao(g,C,n){bong(g,n,2,1,54,12);
  net(g,C('#6f4639'),7.5,'M-1 -30Q-8 -50 -36 -62M2 -34Q12 -52 38 -62M0 -36L2 -76');
  hinh(g,C('#6f4639'),'M-7 -44Q-4 -24 -9 -7Q-11 0 -18 3Q0 6 17 3Q10 0 8 -8Q5 -24 7 -44Z');hinh(g,C('#9c6a54'),'M-5 -42Q-2 -24 -7 -7Q-8 0 -13 2.4Q-6 3 -4 -4Q0 -24 -1 -42Z');
  tan(g,C,[[-3,-118,26],[-30,-101,26],[27,-103,27],[-55,-77,24],[55,-78,24],[-2,-87,30],[-29,-68,23],[29,-67,23]],['#c9739a','#e892b4','#ffb7cf','#ffe6ef'],43,18);
  const R=ngau(5);for(let i=0;i<13;i++){const a=R()*TAU,q=.25+R()*.7;hoa(g,Math.cos(a)*66*q,-90+Math.sin(a)*36*q,3.8,C('#fff1f6'),C('#e8688f'))}
  for(const[x,y]of[[-42,4],[-24,9],[14,10],[33,5],[50,8],[-55,9]])ell(g,x,y,3,1.6,C('#ffc4d8'),x)},
ghe(g,C,n){bong(g,n,2,1,46,7);
  for(const s of[-1,1]){net(g,C('#3f5560'),4,`M${s*37} -50Q${s*39} -36 ${s*37} -22V0M${s*37} -22H${s*41}V1`);net(g,C('#2f424c'),3.4,`M${s*37} -32Q${s*45} -34 ${s*45} -24V1`)}
  for(let i=0;i<3;i++){rr(g,-44,-51+i*8.6,88,7,3,C('#b06f3c'));rr(g,-44,-51+i*8.6,88,5,2.5,C(i%2?'#d8995c':'#e2a768'))}
  rr(g,-47,-25,94,10,3.5,C('#96592f'));rr(g,-47,-25,94,3.4,1.7,C('#eab679'));rr(g,-47,-21,94,3.4,1.7,C('#cf8d50'));
  for(const s of[-1,1])for(let i=0;i<3;i++)ell(g,s*34,-47.8+i*8.6,1.3,1.3,C('#8a522b'))},
bon(g,C,n){bong(g,n,2,1,52,9.5);
  hinh(g,C('#a48a84'),'M-50 -23Q-49 -4 -40 0Q0 10 40 0Q49 -4 50 -23Z');hinh(g,C('#dccabf'),'M-50 -23Q-49 -7 -41 -3Q0 6 41 -3Q49 -7 50 -23Z');hinh(g,C('#efe2d4'),'M-50 -23Q-49 -7 -41 -3Q-30 0 -20 1L-25 -20Z');
  for(const x of[-13,17])net(g,C('#bba59d'),1.6,`M${x} -13L${x*.95} 1.6`);
  ell(g,0,-23,54,12,C('#a48a84'));ell(g,0,-25.5,54,12,C('#efe2d4'));ell(g,0,-25.5,47,8.6,C('#6e4a3a'));
  for(const[x,y,r]of[[-32,-31,14],[33,-31,14],[-13,-38,16],[15,-38,16],[0,-30,17]]){ell(g,x,y+1,r,r*.8,C('#2f7f4a'));ell(g,x-1,y-2,r*.8,r*.56,C('#57b05c'))}
  const m=['#e8594a','#ffc93c','#ff9fc0','#fff6ee','#b88ade'];
  [[-41,-31],[-27,-40],[-31,-26],[-13,-50],[-11,-35],[3,-44],[1,-25],[17,-51],[17,-34],[30,-41],[32,-26],[42,-33]].forEach(([x,y],i)=>hoa(g,x,y,6.4,C(m[i%5]),C(i%5==1?'#c9782a':'#ffd95a')))},
rao(g,C,n){g.fillStyle=n>.5?M.dem.bong:M.ngay.bong;g.fillRect(-60,-1.5,120,5);
  for(const y of[-29,-14]){g.fillStyle=C('#c9a888');g.fillRect(-60,y,120,6);g.fillStyle=C('#ead2b4');g.fillRect(-60,y,120,4)}
  for(let i=0;i<6;i++){const x=-50+i*20;hinh(g,C('#c4a082'),`M${x-6} 1V-34Q${x-6} -41 ${x} -42Q${x+6} -41 ${x+6} -34V1Z`);hinh(g,C('#fff3df'),`M${x-6} -1V-34Q${x-6} -41 ${x} -42Q${x+4} -41 ${x+4} -34V-1Z`);ell(g,x-1,-26,1.2,1.2,C('#c4a082'));ell(g,x-1,-11,1.2,1.2,C('#c4a082'))}
  co3(g,C,-40,2,.9);co3(g,C,20,2,.9);hoa(g,-34,-5,4,C('#ff9fc0'),C('#ffd95a'));hoa(g,27,-4,4,C('#ffffff'),C('#ffc93c'))},
bien(g,C,n){bong(g,n,1,1,21,6);
  rr(g,-5,-118,10,119,3,C('#8a5a34'));rr(g,-4,-116,3.4,115,1.5,C('#b98550'));
  hinh(g,C('#a48a84'),'M-17 2Q-19 -8 -8 -9Q0 -13 9 -9Q19 -8 17 2Q0 6 -17 2Z');hinh(g,C('#dccabf'),'M-15 0Q-16 -7 -7 -7.6Q0 -11 6 -7.6Q11 -7 10 0Q0 3 -15 0Z');co3(g,C,-19,3);co3(g,C,19,3);
  const chu=(s,x,y,c,k=15)=>{g.font=`800 ${k}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)};
  const mui=(y,s,c,v,ten)=>{const p=`M${-s*38} ${y-11}H${s*40}L${s*54} ${y}L${s*40} ${y+11}H${-s*38}Q${-s*42} ${y+11} ${-s*42} ${y+7}V${y-7}Q${-s*42} ${y-11} ${-s*38} ${y-11}Z`;g.save();g.translate(0,3);hinh(g,C(v),p);g.restore();hinh(g,C(c),p);net(g,C(v),2,p);ell(g,-s*35,y,1.8,1.8,C(v));chu(ten,s*4,y+1.5,n>.5?'#fff0cc':'#fffaf0')};
  mui(-73,-1,'#e8594a','#a83a34','Quán');mui(-44,1,'#2f9a8e','#1f6b66','Chợ');
  rr(g,-49,-110,98,24,9,C('#8a5a34'));rr(g,-49,-113,98,24,9,C('#b9782f'));rr(g,-46,-110,92,18,6.5,n>.5?'#e9c987':'#ffe9b0');chu('Thành phố',0,-99.8,n>.5?'#4e2f26':'#6e4027',15.5);
  hinh(g,C('#4f9a48'),'M-1 -122Q-9 -128 -8 -134Q-2 -132 0 -126Q2 -134 8 -134Q8 -127 2 -122Z');hinh(g,C('#ff8a2b'),'M-7 -122Q0 -126 7 -122Q8 -117 5 -113H-5Q-8 -117 -7 -122Z')},
thu(g,C,n){bong(g,n,1,1,24,6.5);
  hinh(g,C('#8f2f33'),'M-21 -7H21V0Q0 6 -21 0Z');rr(g,-21,-11,42,9,3,C('#c94640'));
  hinh(g,C('#b93c3a'),'M-18 -66H18V-10Q0 -5 -18 -10Z');hinh(g,C('#e8594a'),'M-18 -66H10V-8Q-6 -6 -18 -10Z');hinh(g,C('#f58372'),'M-15 -64H-10V-12L-15 -13Z');
  hinh(g,C('#b93c3a'),'M-22 -64Q-22 -86 0 -86Q22 -86 22 -64Q0 -57 -22 -64Z');hinh(g,C('#e8594a'),'M-22 -65Q-21 -86 0 -86Q14 -86 17 -65Q-2 -60 -22 -65Z');ell(g,-9,-78,5,2.8,C('#ffa895'),-.6);
  net(g,C('#ffc93c'),3,'M-21.4 -63Q0 -56 21.4 -63');rr(g,-12,-53,24,6,3,C('#5c2430'));rr(g,-13,-55,26,3,1.5,C('#ffc93c'));
  rr(g,-12,-41,24,17,2.5,n>.5?'#e2cfb4':'#fff6e6');net(g,C('#c98a4c'),1.7,'M-11 -39.5L0 -31L11 -39.5');ell(g,0,-31.5,2.6,2.6,C('#e8594a'));co3(g,C,-23,3,.9)},
tuong(g,C,n){bong(g,n,3,2,48,11);
  if(n)quang(g,0,-72,54,.3*n);
  hinh(g,C('#a48a84'),'M-42 -11V1Q0 14 42 1V-11Z');hinh(g,C('#c3aea6'),'M-42 -11V-1Q0 11 42 -1V-11Z');ell(g,0,-11,42,10,C('#efe2d4'));
  hinh(g,C('#b39a93'),'M-28 -37V-12Q0 -4 28 -12V-37Z');hinh(g,C('#dccabf'),'M-28 -37V-12Q-8 -6 12 -8V-37Z');ell(g,0,-37,32,8.4,C('#a48a84'));ell(g,0,-40,32,8.4,C('#efe2d4'));ell(g,0,-40,25,5.6,C('#cbb8ae'));
  rr(g,-14,-27,28,13,3,C('#b9782f'));rr(g,-12,-25,24,9,2,C('#ffc93c'));for(const y of[-22.5,-18.8])line(g,C('#b9782f'),1.3,[-8,y],[8,y]);
  const la=[['#2f7f4a','M-3 -99Q-24 -104 -24 -122Q-8 -120 -1 -101Z'],['#2f7f4a','M3 -99Q24 -104 24 -122Q8 -120 1 -101Z'],['#57b05c','M-6 -98Q-12 -120 0 -132Q12 -120 6 -98Z']];for(const[c,d]of la)hinh(g,C(c),d);net(g,C('#93dd88'),1.8,'M0 -103V-122M-6 -104L-17 -115M6 -104L17 -115');
  hinh(g,C('#d9641f'),'M-23 -86Q-23 -101 0 -101Q23 -101 23 -86Q21 -58 5 -39Q0 -35 -5 -39Q-21 -58 -23 -86Z');hinh(g,C('#ff8a2b'),'M-23 -86Q-23 -101 0 -101Q15 -101 16 -86Q14 -58 1 -38Q-3 -37 -5 -39Q-21 -58 -23 -86Z');hinh(g,C('#ffb160'),'M-17 -85Q-17 -95 -7 -96Q-11 -84 -8 -64Q-16 -73 -17 -85Z');
  net(g,C('#d9641f'),2,'M23 -80Q16 -76 10 -78M-21 -72Q-14 -69 -9 -71M15 -61Q9 -58 5 -60M-12 -53Q-8 -51 -5 -52');
  for(const[x,y,c]of[[-35,-9,'#ff9fc0'],[-26,-4,'#fff6ee'],[34,-9,'#ffc93c'],[25,-4,'#ff9fc0']]){ell(g,x,y+3,7,4,C('#3f8f4e'));hoa(g,x,y-1,5,C(c),C(c=='#ffc93c'?'#c9782a':'#ffd95a'))}},
xedap(g,C,n){bong(g,n,2,1,54,6.5);
  const X=36,Y=-20,b=C('#3d4a57');for(const s of[-1,1]){const x=s*X;g.strokeStyle=b;g.lineWidth=4.2;g.beginPath();g.arc(x,Y,18.5,0,TAU);g.stroke();g.strokeStyle=C('#fff0cc');g.lineWidth=1.8;g.beginPath();g.arc(x,Y,15.6,0,TAU);g.stroke();g.strokeStyle=C('#b9c4c9');g.lineWidth=1;g.beginPath();for(let i=0;i<5;i++){const a=i/5*Math.PI+.2;g.moveTo(x-Math.cos(a)*15,Y-Math.sin(a)*15);g.lineTo(x+Math.cos(a)*15,Y+Math.sin(a)*15)}g.stroke();ell(g,x,Y,3,3,b)}
  const x=C('#2f9a8e'),d=C('#1f6b66');net(g,d,4.6,'M-36 -20L-3 -19L-17 -50Z');net(g,x,4.6,'M-3 -19L25 -53M-17 -48Q4 -38 25 -53M36 -20L24 -62');net(g,C('#7fd0c0'),1.5,'M-1 -23L22 -51');
  net(g,b,3.2,'M-17 -50L-20 -60M24 -62Q22 -71 11 -71');line(g,C('#96592f'),4.4,[16,-71.5],[9,-71]);
  hinh(g,C('#7c4a2c'),'M-34 -62Q-34 -68 -24 -67L-7 -64Q-6 -60 -12 -60Q-24 -58 -34 -62Z');hinh(g,C('#b0703f'),'M-33 -63.5Q-33 -67.6 -24 -66.6L-9 -64.2Q-22 -62 -33 -63.5Z');
  net(g,d,3,'M-19 -23Q-24 -44 -40 -43Q-55 -42 -59 -27');net(g,d,3,'M20 -37Q34 -46 49 -37');ell(g,-3,-19,6,6,b);ell(g,-3,-19,2.6,2.6,C('#ffc93c'));line(g,b,2.6,[-3,-19],[3,-9]);line(g,b,3.4,[-1,-8.5],[8,-8.5]);line(g,b,2.6,[-10,-18],[-15,1]);
  for(const[a,c,r]of[[34,-75,8],[46,-76,8],[40,-81,8]])ell(g,a,c,r,r*.8,C('#4b9f55'));hoa(g,33,-78,6,C('#ff9fc0'),C('#ffd95a'));hoa(g,47,-78,6,C('#fff6ee'),C('#ffc93c'));hoa(g,40,-84,6,C('#ffc93c'),C('#c9782a'));
  hinh(g,C('#a8723f'),'M26 -73H55L51 -51Q40 -48 30 -51Z');hinh(g,C('#d9a463'),'M26 -73H50L46 -50.4Q38 -49 30 -51Z');net(g,C('#a8723f'),1.3,'M28 -66H53M29.6 -59H52M34 -72L36 -51M41 -72V-50M48 -72L46 -51');rr(g,24,-76,33,5,2.5,C('#eabb7c'));
},
co(g,C,n){for(const s of[-1,1]){bong(g,n,s*120+1,1,11,4);const x=s*120;rr(g,x-3.5,-192,7,192,3,C('#b9782f'));rr(g,x-2.5,-190,2.4,186,1.2,C('#e5ad62'));for(let y=-182;y<-14;y+=22)poly(g,C('#fff0cc'),[x-3.5,y+7],[x+3.5,y],[x+3.5,y+6],[x-3.5,y+13]);rr(g,x-8,-8,16,9,3,C('#8a5a34'));ell(g,x,-195,6,6,C('#c9782a'));ell(g,x-.8,-195.8,5,5,C('#ffc93c'));ell(g,x-2.4,-197.6,1.7,1.4,C('#fff0b0'))}},
nuoc(g,C,n){bong(g,n,1,1,21,6);ell(g,24,6,8.5,3.2,C('#5fbadb'));ell(g,22.6,5.4,5,1.6,C('#a9e4f2'));
  const v=C('#ffc93c'),t=C('#d9912a'),x=C('#2f9a8e'),xd=C('#1f6b66');
  hinh(g,xd,'M-18 -6H18V1Q0 6 -18 1Z');rr(g,-18,-9,36,7,3,x);hinh(g,t,'M-13 -42H13V-8Q0 -4 -13 -8Z');hinh(g,v,'M-13 -42H6V-6Q-6 -5 -13 -8Z');hinh(g,C('#fff0a8'),'M-10 -39H-6.4V-10L-10 -11Z');
  rr(g,-22,-34,10,11,3,t);rr(g,-25,-36,6,15,2.5,x);rr(g,12,-34,10,11,3,t);rr(g,19,-36,6,15,2.5,xd);
  hinh(g,xd,'M-16 -42Q-15 -56 0 -57Q15 -56 16 -42Q0 -37 -16 -42Z');hinh(g,x,'M-16 -43Q-15 -56 0 -57Q9 -56 10 -42Q-6 -39 -16 -43Z');ell(g,-7,-50,3.6,2.2,C('#8fe0d0'),-.6);rr(g,-4.5,-62,9,7,2.5,v);
  ell(g,0,-26,7.6,7.6,xd);ell(g,-.6,-26.6,6.4,6.4,x);ell(g,-.6,-26.6,2.6,2.6,v)}
};

// Phần động, vẽ đè lên hình tĩnh
const DAY=Array.from({length:11},(_,i)=>i),MC=['#e8594a','#ffc93c','#2f9a8e','#ff9fc0','#6fb4e8'];
const DONG={
dao(g,C,n,t){if(!t)return;const c=C('#ffc4d8');for(let i=0;i<4;i++){const q=(t*.13+i*.27)%1,x=[-44,-12,26,52][i]+Math.sin(t*1.3+i*2)*8+q*9;g.globalAlpha=Math.min(1,q*6,(1-q)*5);ell(g,x,-62+q*68,3.4,2,c,t*1.2+i)}g.globalAlpha=1},
co(g,C,n,t){const y=u=>-189+27*(1-u*u)+(t?Math.sin(t*1.1+u*2)*1.4*(1-u*u):0);
  g.strokeStyle=C('#8a5a34');g.lineWidth=2;g.beginPath();for(let i=0;i<=16;i++){const u=i/8-1;i?g.lineTo(u*117,y(u)):g.moveTo(u*117,y(u))}g.stroke();
  for(const i of DAY){const u=(i-5)/5.6,x=u*117,Y=y(u),d=t?Math.sin(t*1.9+i*.8)*2.4:0;const c=C(MC[i%5]);poly(g,c,[x-8.5,Y],[x+8.5,Y],[x+d,Y+20]);poly(g,pha(c,'#ffffff',.28),[x-8.5,Y],[x-2,Y],[x+d,Y+20])}
  if(n)for(let i=0;i<10;i++){const u=(i-4.5)/5.6,x=u*117,Y=y(u)+4;g.fillStyle='#ffd27a';g.globalAlpha=.2*n;g.beginPath();g.arc(x,Y,9,0,TAU);g.fill();g.globalAlpha=.3*n;g.beginPath();g.arc(x,Y,5.6,0,TAU);g.fill();g.globalAlpha=1;ell(g,x,Y,2.9,3.3,'#fff0b8')}},
nuoc(g,C,n,t){if(!t)return;const q=t*.7%1;if(q<.6){const p=q/.6;ell(g,24,-20+p*p*25,1.6,2.3,C('#7fd0ea'))}else{const p=(q-.6)/.4;g.globalAlpha=1-p;g.strokeStyle=C('#e6fbff');g.lineWidth=1.3;g.beginPath();g.ellipse(24,5.6,2+p*6,1+p*2,0,0,TAU);g.stroke();g.globalAlpha=1}}
};

// Giữ hình tĩnh của đồ động theo độ nét đang vẽ
const KHO=new Map;
const tinh=(g,id,n)=>{const m=g.getTransform(),q=Math.min(4,Math.max(1,Math.ceil(Math.hypot(m.a,m.b)*2)/2)),k=id+q+'_'+n;let a=KHO.get(k);const{w,h}=DO[id];
  if(!a){a=document.createElement('canvas');a.width=Math.ceil(w*q);a.height=Math.ceil((h+DUOI)*q);const c=a.getContext('2d');c.setTransform(q,0,0,q,w/2*q,h*q);VE[id](c,x=>dem(x,n),n);if(KHO.size>40)KHO.clear();KHO.set(k,a)}
  g.drawImage(a,-w/2,-h,a.width/q,a.height/q)};
export function veDo(g,id,{n=0,t=0}={}){const v=VE[id];if(!v)return;n=Math.round(n*8)/8;const C=x=>dem(x,n);g.save();if(DO[id].dong)tinh(g,id,n);else v(g,C,n);DONG[id]?.(g,C,n,t);g.restore()}
