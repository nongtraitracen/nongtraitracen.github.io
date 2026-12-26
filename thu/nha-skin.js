// KIỂU NHÀ ngoài sân (mua bằng xu trong bảng Sơn nhà). Mỗi kiểu: id, n tên, s một câu, price giá, c ba màu gốc (tường, mái, cửa) để hiện ở ô màu số 0,
// v viền ngoài (cho ánh sáng khi rê chuột), art(g,{n,t,calm,C}) vẽ với chân giữa ở (0,0). n: 0 ngày, 1 đêm. C là màu sơn từ homeC (son.js), thiếu phần nào thì dùng màu riêng.
// Khung cửa mọi kiểu phải ở -40..40, -66..2 vì house.js vẽ ánh đèn và phóng to đúng chỗ đó. Thêm kiểu mới: thêm một dòng ở SKINS.
import {ell,rr,poly,line,grad,rng,leafy,bloom,roof,win,house} from './pho.js?v=1226154955';
const P=(g,d,f)=>{g.fillStyle=f;g.fill(new Path2D(d))},L=(g,d,f,w)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d))},within=(g,d,fn)=>{g.save();g.clip(new Path2D(d));fn();g.restore()};
const ground=(g,f='#2f7a3377')=>ell(g,8,3,132,15,f);
const glow=(g,x,y,r,n,a=.5)=>{if(n<=.3)return;const q=g.createRadialGradient(x,y,1,x,y,r);q.addColorStop(0,`rgba(255,214,120,${a*n})`);q.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const smoke=(g,x,y,t,calm)=>{for(const[a,b,q,o]of[[0,0,5,.7],[5,-10,7,.5],[1,-21,8,.3]]){g.globalAlpha=o;ell(g,x+a+(calm?0:Math.sin(t+b)*2),y+b,q,q*.85,'#fff')}g.globalAlpha=1};
/** Cửa chính: khung fr, lòng cửa, hai cánh mở; leaf(x) vẽ thêm lên cánh có tâm x. */
function door(g,n,[a,b],fr,leaf){rr(g,-46,-72,92,74,[13,13,2,2],fr);const o=f=>{g.fillStyle=f;g.beginPath();g.roundRect(-40,-66,80,68,[10,10,0,0]);g.fill()};o(grad(g,-66,2,'#2c1512','#6d3a26'));if(n>.3){g.globalAlpha=n;o(grad(g,-66,2,'#ffe3a0','#ffb64c'));g.globalAlpha=1}
 for(const s of[-1,1]){const x=s*30.5;rr(g,x-9.5,-65,19,66,s<0?[9,3,1,1]:[3,9,1,1],a);if(leaf)leaf(x,s);else{rr(g,x-6,-56,12,20,[5,5,1,1],n>.5?'#ffd98a':'#a9e0ee');rr(g,x-6,-30,12,22,2,b)}ell(g,x-s*6.5,-27,1.8,1.8,'#ffd23c')}}
/** Cửa sổ tròn. */
function round(g,x,y,r,n,fr='#fff8ea'){ell(g,x,y,r+4,r+4,fr);g.fillStyle=n>.5?grad(g,y-r,y+r,'#ffe9a0','#ffb84e'):grad(g,y-r,y+r,'#9ddcf0','#dff5f3');g.beginPath();g.arc(x,y,r,0,7);g.fill();if(n<=.5)ell(g,x-r*.35,y-r*.4,r*.4,r*.22,'#ffffffa0',-.6);g.fillStyle=fr;g.fillRect(x-1.2,y-r,2.4,r*2);g.fillRect(x-r,y-1.2,r*2,2.4)}
const steps=(g,a='#cbbdad',b='#b9a99a')=>{rr(g,-50,1,100,6,3,a);rr(g,-42,6,84,6,3,b)};
const pot=(g,x,f=['#ff7aa8','#fff','#ffcf4a'],c='#c9683f',d='#e08355')=>{poly(g,c,[x-9,-9],[x+9,-9],[x+6,5],[x-6,5]);rr(g,x-10,-12,20,5,2,d);leafy(g,x-5,-17,7);leafy(g,x+5,-18,7);leafy(g,x,-24,7);bloom(g,x-6,-21,3.4,f[0]);bloom(g,x+5,-24,3.4,f[1]);bloom(g,x+1,-16,3,f[2])};
const tuft=(g,x,y,q=1)=>{for(const[a,h]of[[-5,8],[-2,12],[2,10],[5,7]])line(g,a%2?'#4f9e3c':'#6cbf5a',2.4*q,[x+a*.5*q,y],[x+a*q,y-h*q])};

/* ---------- Nhà nấm ---------- */
function nam(g,{n=0,t=0,calm=true,C={}}={}){
 const W=C.W||['#fff3dc','#ecd5ae'],R=C.R||['#e4594e','#cf3f3b','#f28478'],Q=C.R2||['#f3ad4e','#e0923a','#f9cb80'],D=C.D||['#a9623a','#8f4f2c'];ground(g);
 rr(g,56,-206,18,44,3,'#c9ab90');rr(g,56,-206,6,44,2,'#dcc3aa');rr(g,52,-211,26,8,4,'#a5836a');smoke(g,66,-219,t,calm);
 const than='M-86,3 C-76,-22 -80,-66 -70,-94 L74,-94 C84,-66 80,-22 92,3 Q0,9 -86,3Z';P(g,than,W[0]);
 within(g,than,()=>{P(g,'M92,6 C80,-22 84,-66 74,-94 L56,-94 C68,-60 62,-20 74,6Z',W[1]);P(g,'M-100,-98 H110 V-76 Q0,-60 -100,-76Z','#5a2f2a30');for(const[a,b]of[[-62,-30],[-58,-52],[62,-8],[70,-14]])L(g,`M${a},${b} q2,8 -1,15`,W[1],2.4)});
 // phiến nấm dưới mũ rồi tới mũ
 P(g,'M-124,-88 Q-4,-104 118,-88 Q-4,-60 -124,-88Z','#e9c9a0');for(let i=-9;i<=9;i++)L(g,`M${i*7-3},-88 L${i*11.500-3},${-75-Math.abs(i)*1.05}`,'#c99f74',1.6);
 const mu='M-131,-86 C-134,-150 -76,-202 -4,-202 C70,-202 128,-150 124,-86 Q122,-80 112,-82 Q-4,-98 -120,-82 Q-130,-80 -131,-86Z';P(g,mu,R[1]);
 within(g,mu,()=>{ell(g,-16,-160,112,66,R[0]);g.globalAlpha=.55;ell(g,-46,-182,56,20,R[2],-.35);g.globalAlpha=1;P(g,'M-140,-100 Q-4,-116 140,-100 V-70 H-140Z','#3a1f2a22');
  for(const[x,y,a,b,r]of[[-84,-124,17,14,-.5],[-48,-168,15,10,-.35],[24,-187,14,7,.1],[66,-150,18,14,.5],[104,-111,10,12,.3],[-117,-99,7,8,0],[48,-108,10,7.500,.1],[-46,-110,9,6.500,-.1],[-14,-196,8,3,0]]){ell(g,x+1,y+2.500,a,b,'#3a1f2a26',r);ell(g,x,y,a,b,'#fff6e6',r);ell(g,x-a*.2,y-b*.25,a*.55,b*.45,'#ffffff',r)}});
 // cửa sổ gác có mái che nhỏ
 ell(g,0,-128,21,21,R[1]);round(g,0,-127,13,n);L(g,'M-21,-128 A21,21 0 0 1 21,-128',R[2],5);
 round(g,67,-47,10,n,'#a9713f');leafy(g,59,-31,4.4);leafy(g,67,-30,4.8);leafy(g,75,-31,4.4);bloom(g,62,-33,2.5,'#ff7aa8');bloom(g,72,-33,2.5,'#fff');
 // nấm con bên trái
 const t2='M-121,3 C-114,-14 -118,-34 -114,-48 L-86,-48 C-82,-34 -84,-14 -76,3 Q-98,8 -121,3Z';P(g,t2,W[0]);within(g,t2,()=>{P(g,'M-76,6 C-84,-14 -82,-34 -86,-48 L-94,-48 C-90,-30 -92,-12 -88,6Z',W[1]);P(g,'M-130,-52 H-70 V-38 Q-100,-30 -130,-38Z','#5a2f2a30')});
 const m2='M-139,-43 C-139,-72 -122,-90 -100,-90 C-78,-90 -61,-72 -61,-43 Q-63,-39 -70,-41 Q-100,-49 -130,-41 Q-138,-39 -139,-43Z';P(g,m2,Q[1]);within(g,m2,()=>{ell(g,-105,-72,32,25,Q[0]);g.globalAlpha=.6;ell(g,-114,-81,14,6,Q[2],-.4);g.globalAlpha=1;for(const[x,y,a,b]of[[-122,-60,7,6],[-101,-75,9,6],[-78,-60,7,7],[-100,-54,5,3.500]])ell(g,x,y,a,b,'#fff6e6')});round(g,-99,-22,8,n,'#a9713f');
 door(g,n,D,'#b97a48');L(g,'M-46,-60 Q-45,-72 -33,-72 H33 Q45,-72 46,-60','#d69a62',2.4);
 for(const[x,k]of[[-54,1]]){line(g,'#7a4c30',2,[x-k*5,-66],[x+k*2,-66],[x+k*2,-60]);rr(g,x+k*2-4.500,-60,9,12,3,'#ffcf5a');rr(g,x+k*2-5.500,-62,11,3.500,1.5,'#7a4c30');glow(g,x+k*2,-54,30,n)}
 steps(g);tuft(g,-72,4);tuft(g,94,4,1.2);tuft(g,-128,5);
 for(const[x,y,q,f]of[[108,4,1,R],[120,6,.7,Q],[78,6,.6,R]]){rr(g,x-3*q,y-13*q,6*q,14*q,2,'#fff3dc');P(g,`M${x-11*q},${y-11*q} Q${x},${y-32*q} ${x+11*q},${y-11*q}Z`,f[1]);ell(g,x-3*q,y-17*q,2.4*q,1.8*q,'#fff');ell(g,x+4*q,y-14*q,1.7*q,1.4*q,'#fff')}
}

/* ---------- Nhà bí ngô ---------- */
const gourd=(g,x,y,q,A,face,n=0)=>{for(const[a,w]of[[-.62,.42],[.62,.42],[-.3,.46],[.3,.46],[0,.42]]){ell(g,x+a*q,y-q*.72,q*w,q*.74,A[1]);ell(g,x+a*q-q*.05,y-q*.76,q*w*.74,q*.64,A[0])}L(g,`M${x},${y-q*1.4} q${q*.05},${-q*.25} ${q*.28},${-q*.34}`,'#5f7d35',q*.2);if(face){const f=n>.5?'#ffe27a':'#5a2a1c';for(const s of[-1,1])poly(g,f,[x+s*q*.42-q*.18,y-q*.78],[x+s*q*.42+q*.18,y-q*.78],[x+s*q*.38,y-q*1.08]);P(g,`M${x-q*.55},${y-q*.58} Q${x},${y-q*.36} ${x+q*.55},${y-q*.58} Q${x},${y-q*.02} ${x-q*.55},${y-q*.58}Z`,f);glow(g,x,y-q*.6,q*2,n,.45)}};
function bi(g,{n=0,t=0,calm=true,C={}}={}){
 const W=C.W||['#f6963a','#de7424'],R=C.R||['#6fae4a','#4f8f3a','#97cd6c'],D=C.D||['#8f5a34','#744425'],dam=C.W?'#3a1f2a30':'#a2461a66';ground(g);
 // cuống làm ống khói
 smoke(g,-30,-218,t,calm);const cu='M-17,-146 C-15,-170 -22,-184 -42,-194 L-26,-212 C-2,-200 13,-180 17,-146Z';P(g,cu,'#8a7a3c');within(g,cu,()=>{P(g,'M2,-146 C0,-176 -12,-194 -32,-206 L-20,-216 C6,-200 18,-180 22,-146Z','#6b5e2c');L(g,'M-9,-146 C-8,-172 -18,-188 -36,-198','#a5954f',3)});ell(g,-34,-203,12,6,'#4d4420',.85);
 // các múi: ngoài trước, giữa sau
 for(const[x,a,b]of[[-84,33,60],[86,33,60],[-58,41,70],[60,41,70],[-28,42,77],[30,42,77],[1,36,79]]){ell(g,x,-72,a,b,W[1]);ell(g,x-3,-75,a*.84,b*.92,W[0]);g.globalAlpha=.2;ell(g,x-a*.28,-98,a*.2,b*.4,'#fff',.12);g.globalAlpha=1}
 for(const[x,k]of[[-72,-20],[-43,-13],[-15,-5],[17,5],[46,13],[75,20]])L(g,`M${x*.42},-146 C${x+k*.4},-130 ${x+k},-60 ${x},-6`,dam,2.6);
 // mũ lá
 const la='M-70,-120 Q-52,-134 -38,-124 Q-34,-112 -24,-106 Q-14,-122 0,-126 Q15,-122 25,-106 Q36,-112 40,-124 Q54,-134 74,-120 Q62,-150 18,-157 L-16,-157 Q-58,-150 -70,-120Z';P(g,la,R[1]);within(g,la,()=>{P(g,'M-76,-124 Q-56,-160 0,-164 Q58,-160 80,-124 L60,-138 Q30,-150 0,-150 Q-32,-150 -58,-136Z',R[0]);L(g,'M-10,-156 Q-22,-134 -24,-110 M12,-156 Q24,-134 25,-110 M-14,-154 Q-44,-146 -64,-124 M16,-154 Q46,-146 68,-124',R[2],2)});P(g,'M-19,-153 Q0,-162 19,-153 Q16,-146 0,-146 Q-16,-146 -19,-153Z','#6b5e2c');
 round(g,0,-107,11,n,'#fff1cf');
 // cửa sổ hai mắt
 for(const s of[-1,1]){const x=s*78,p=[[x-17,-46],[x+17,-46],[x-s*3,-79]];line(g,'#fff1cf',9,...p,p[0]);poly(g,n>.5?'#ffd369':'#a9e0ee',...p);if(n<=.5)poly(g,'#ffffff80',[x-9,-49],[x-2,-49],[x-s*3+1,-70]);line(g,'#fff1cf',2.6,[x-s*3,-76],[x-s*2,-47]);line(g,'#fff1cf',2.6,[x-9,-58],[x+9,-58]);glow(g,x,-56,34,n,.3)}
 door(g,n,D,'#fff1cf');
 roof(g,-62,62,-72,-48,48,-91,R,2);rr(g,-63,-74,126,5,2,'#6f4226');for(const s of[-1,1]){rr(g,s*55-3.500,-70,7,72,2,'#8f5a35');line(g,'#5a3a28',1.6,[s*49,-70],[s*49,-62]);gourd(g,s*48,-50,7,['#ffb04a','#ef8a2c'],0);glow(g,s*48,-55,30,n)}steps(g);
 // dây leo và bí nhỏ
 L(g,'M-108,-20 C-128,-34 -120,-56 -108,-60 C-98,-64 -98,-80 -106,-84 M104,2 C120,-16 124,-40 108,-52 C100,-58 102,-72 110,-78','#5c9440',3.4);for(const[x,y,q]of[[-117,-30,8],[-119,-48,7],[-104,-64,8],[-105,-84,6],[116,-18,8],[118,-38,7],[105,-56,8],[110,-78,6]])leafy(g,x,y,q,'#3f8b48','#7cc45e');for(const[x,y]of[[-111,-40],[112,-28],[-109,-74]])bloom(g,x,y,3.6,'#ffd84e');
 gourd(g,-116,6,16,['#ffa446','#e9822c'],1,n);gourd(g,-92,8,10,['#ffc56a','#eba23e'],0);gourd(g,82,8,11,['#fff0d2','#e6cfa6'],0);gourd(g,108,7,16,['#ff9a3c','#e07626'],1,n);tuft(g,-70,6);tuft(g,64,7,.8);
}

/* ---------- Nhà gỗ tuyết phủ ---------- */
const XM=['#ff5a5a','#ffd84e','#5fd08a','#6ab8ff','#ff8fd0'];
function pine(g,x,y,q,n){ell(g,x+3,y+1,22*q,6*q,'#4a6a7a40');rr(g,x-4*q,y-14*q,8*q,15*q,2,'#7a4c30');for(const[b,w,h]of[[-10,25,30],[-30,20,27],[-49,14,25]]){P(g,`M${x-w*q},${y+b*q} Q${x},${y+(b+7)*q} ${x+w*q},${y+b*q} L${x},${y+(b-h)*q}Z`,'#2f7d55');P(g,`M${x-w*.5*q},${y+(b-h*.5)*q} q${w*.2*q},${5*q} ${w*.36*q},0 q${w*.2*q},${6*q} ${w*.34*q},0 q${w*.16*q},${3*q} ${w*.3*q},0 L${x},${y+(b-h)*q}Z`,'#fff')}
 [[-12,-14],[4,-12],[15,-15],[-6,-32],[9,-34],[0,-52]].forEach(([a,b],i)=>{ell(g,x+a*q,y+b*q,2.8*q,2.8*q,XM[i%5]);glow(g,x+a*q,y+b*q,9*q,n,.6)});g.fillStyle='#ffd23c';g.beginPath();for(let i=0;i<10;i++){const r=(i%2?3:7)*q,a=i*.6283-1.5708;g.lineTo(x+Math.cos(a)*r,y-76*q+Math.sin(a)*r)}g.fill();glow(g,x,y-76*q,16*q,n,.7)}
function tuyet(g,{n=0,t=0,calm=true,C={}}={}){
 const W=C.W||['#c08350','#a86d40'],R=C.R||['#c4504a','#a83c3a','#dc7a6c'],D=C.D||['#3f8a5f','#2f6e4a'];ground(g,'#2f5a5a66');P(g,'M-140,6 Q-128,-9 -96,-4 Q0,-10 92,-4 Q118,-9 128,6 Q110,17 0,16 Q-122,17 -140,6Z','#f7fbff');P(g,'M-140,6 Q-122,17 0,16 Q110,17 128,6 Q90,12 0,12 Q-100,12 -140,6Z','#d3e4f2');
 // ống khói đá
 rr(g,50,-184,24,60,2,'#a89a92');for(let j=0;j<6;j++)for(let i=0;i<2;i++)rr(g,51+i*12-(j%2)*3,-181+j*10,10,8.500,3,(i+j)%2?'#c2b5ab':'#8f827b');P(g,'M45,-182 Q46,-195 62,-195 Q79,-195 79,-182 Q74,-176 70,-181 Q64,-174 58,-181 Q50,-176 45,-182Z','#fff');smoke(g,64,-202,t,calm);
 // tường gỗ tròn
 for(let i=0;i<8;i++){const y=-88+i*11;rr(g,-94,y,188,11.500,5,W[1]);rr(g,-94,y,188,7.500,4,W[0]);rr(g,-90,y+1.5,180,2,1,'#ffffff2e');for(const s of[-1,1]){ell(g,s*94,y+5.500,6.500,5.800,W[1]);ell(g,s*94,y+5.500,4.600,4,'#ecc795');ell(g,s*94,y+5.500,2,1.700,'#c99762')}}
 // đầu hồi ván đứng
 const hoi='M-98,-80 L0,-184 L98,-80Z';P(g,hoi,W[0]);within(g,hoi,()=>{for(let i=-9;i<=9;i++){g.fillStyle=i%2?W[1]:'#ffffff14';g.fillRect(i*11,-190,i%2?11:11,112)}g.fillStyle='#3a1f2a2a';for(let i=-9;i<=10;i++)g.fillRect(i*11-.7,-190,1.4,112);P(g,'M0,-184 L-98,-80 L-80,-80 L0,-162 L80,-80 L98,-80Z','#3a1f2a30')});rr(g,-94,-84,188,6,2,'#6f4226');
 // mái dốc: diềm ngói màu, tuyết dày phía trên
 for(const s of[-1,1]){const x=a=>s*a,ng=`M0,-206 L${x(126)},-80 L${x(112)},-68 L0,-180Z`;P(g,ng,R[1]);within(g,ng,()=>{for(let i=0;i<13;i++)for(let j=0;j<3;j++)ell(g,x(2+i*9.8-j*5),-190+i*9.9+j*5-4,6.8,6,R[(i+j)%3?0:2])});line(g,'#6f4226',3,[0,-179],[x(112),-68]);
  P(g,`M0,-215 Q${x(5)},-215 ${x(12)},-208 L${x(128)},-92 Q${x(136)},-80 ${x(125)},-76 Q${x(117)},-75 ${x(115)},-86 Q${x(107)},-80 ${x(102)},-93 Q${x(94)},-104 ${x(88)},-101 Q${x(80)},-98 ${x(77)},-115 Q${x(68)},-128 ${x(62)},-125 Q${x(54)},-121 ${x(50)},-140 Q${x(40)},-154 ${x(34)},-151 Q${x(27)},-148 ${x(23)},-167 Q${x(12)},-181 0,-180Z`,'#fff');L(g,`M${x(6)},-205 L${x(122)},-89`,'#dcebf7',3)}
 L(g,'M-20,-172 Q0,-188 20,-172','#fff',8);
 // dây đèn màu
 for(const s of[-1,1]){let p=[0,-172];for(let i=1;i<=6;i++){const q=[s*i*17.500,-172+i*17.2];L(g,`M${p} Q${(p[0]+q[0])/2-s*2},${(p[1]+q[1])/2+8} ${q}`,'#2f5a40',1.6);const x=(p[0]+q[0])/2-s*.5,y=(p[1]+q[1])/2+6;ell(g,x,y,3,3.800,XM[(i+(s>0?2:0))%5]);ell(g,x-1,y-1.4,1,1.2,'#fff');glow(g,x,y,13,n,.75);p=q}}
 // cửa sổ gác trong vòng lá
 for(let i=0;i<14;i++){const a=i*.4488;leafy(g,Math.cos(a)*18,-124+Math.sin(a)*18,5.600,'#2f7d55','#55ac6c')}for(let i=0;i<7;i++){const a=i*.8976+.3;ell(g,Math.cos(a)*18.500,-124+Math.sin(a)*18.500,2.3,2.3,'#e8404f')}round(g,0,-124,11,n);poly(g,'#e8404f',[0,-105],[-9,-110],[-9,-100]);poly(g,'#e8404f',[0,-105],[9,-110],[9,-100]);ell(g,0,-105,3,3,'#ff7a7a');
 for(const s of[-1,1]){win(g,s*74,-58,21,27,n,false);P(g,`M${s*74-17},-25 Q${s*74-15},-33 ${s*74},-31 Q${s*74+15},-33 ${s*74+17},-25 Q${s*74},-21 ${s*74-17},-25Z`,'#fff');P(g,`M${s*74-15},-60 Q${s*74},-70 ${s*74+15},-60 Q${s*74},-63 ${s*74-15},-60Z`,'#fff')}
 door(g,n,D,'#7a4c30');for(const s of[-1,1]){const x=s*30.500;for(let i=0;i<9;i++){const a=i*.698;ell(g,x+Math.cos(a)*6,-46+Math.sin(a)*6,2.8,2.8,'#2f7d55')}ell(g,x,-39.500,2.4,2.4,'#e8404f')}
 // hiên phủ tuyết
 roof(g,-64,64,-72,-52,52,-88,R,2);rr(g,-65,-74,130,5,2,'#6f4226');P(g,'M-60,-82 Q-54,-96 -40,-94 Q0,-99 40,-94 Q54,-96 60,-82 Q54,-76 48,-82 Q40,-74 30,-83 Q20,-76 10,-83 Q0,-75 -12,-83 Q-22,-76 -30,-83 Q-40,-75 -48,-82 Q-55,-76 -60,-82Z','#fff');for(const x of[-58,-46,-32,30,44,57])poly(g,'#d6eefc',[x-2.4,-69],[x+2.4,-69],[x,-59-(x*x)%5]);
 for(const s of[-1,1]){rr(g,s*56-4,-70,8,72,3,'#8f5a35');rr(g,s*56-4,-70,3,72,1.5,'#a9713f');for(let i=0;i<6;i++)line(g,i%2?'#fff':'#e8404f',2.4,[s*56-4,-60+i*10],[s*56+4,-64+i*10])}
 rr(g,-50,1,100,6,3,'#cbbdad');rr(g,-42,6,84,6,3,'#b9a99a');rr(g,-51,-1,18,5,3,'#fff');rr(g,33,-1,18,5,3,'#fff');
 pine(g,-115,5,1,n);
 // người tuyết và quà
 ell(g,112,-6,15,13,'#e3eff8');ell(g,110.500,-7.500,13,11,'#fff');ell(g,111,-24,10.500,9.500,'#e3eff8');ell(g,110,-25,9.200,8.300,'#fff');rr(g,102,-18,18,4.500,2,'#e8404f');rr(g,114,-17,5,12,2,'#e8404f');ell(g,107,-27,1.3,1.5,'#33343f');ell(g,113.500,-27,1.3,1.5,'#33343f');poly(g,'#ff9440',[109.500,-25.500],[109.500,-22.500],[102,-23]);rr(g,100,-34,21,3.500,1.5,'#33343f');rr(g,104,-45,13,12,2,'#33343f');rr(g,104,-37,13,3,0,'#e8404f');ell(g,110,-9,1.4,1.4,'#33343f');ell(g,110,-3,1.4,1.4,'#33343f');line(g,'#7a4c30',2,[99,-14],[90,-23]);
 for(const[x,y,w,h,a,b]of[[70,5,17,14,'#5fb3e0','#ffd84e'],[-88,7,16,13,'#e8505f','#fff']]){rr(g,x,y-h,w,h,2,a);rr(g,x+w/2-2,y-h,4,h,0,b);rr(g,x-1,y-h-2,w+2,4,1.5,b);ell(g,x+w/2-3.500,y-h-4,3.500,2.4,b,.5);ell(g,x+w/2+3.500,y-h-4,3.500,2.4,b,-.5)}
}

/* ---------- Nhà Nhật hoa anh đào ---------- */
const paper=(g,x,y,w,h,n,k=3,m=3)=>{rr(g,x-3,y-3,w+6,h+6,1.5,'#5a3a2c');g.fillStyle=n>.5?grad(g,y,y+h,'#fff0b8','#ffc766'):grad(g,y,y+h,'#fffdf4','#f1ead8');g.fillRect(x,y,w,h);g.fillStyle='#7a5340';for(let i=1;i<k;i++)g.fillRect(x+w*i/k-.8,y,1.6,h);for(let i=1;i<m;i++)g.fillRect(x,y+h*i/m-.8,w,1.6)};
function curl(g,e,y0,a,y1,R){const m=(y0+y1)/2,d=`M${-e},${y0-9} Q${-e*.74},${y0-9} ${-a},${y1} L${a},${y1} Q${e*.74},${y0-9} ${e},${y0-9} L${e-3},${y0+1} Q${e*.6},${y0-1} 0,${y0-1} Q${-e*.6},${y0-1} ${-e+3},${y0+1}Z`;P(g,d,R[1]);
 within(g,d,()=>{const N=Math.round(e/8);for(let i=-N;i<=N;i++){const u=i/N;L(g,`M${u*a},${y1} Q${u*(a*.45+e*.55)},${m+3} ${u*e*1.03},${y0}`,i%2?R[0]:R[2],3)}for(let j=1;j<4;j++)L(g,`M${-e},${y1+(y0-y1)*j/4} H${e}`,'#1c1a3022',1.6);P(g,`M${-e},${y0-7} Q0,${y0-4} ${e},${y0-7} V${y0+4} H${-e}Z`,'#1c1a3033')});
 for(let i=-Math.floor(e/9);i<=Math.floor(e/9);i++){const x=i*9*.96;ell(g,x,y0-1-Math.max(0,Math.abs(x)/e-.7)*9,3.2,3.2,R[1]);ell(g,x,y0-1-Math.max(0,Math.abs(x)/e-.7)*9,1.7,1.7,R[2])}
 for(const s of[-1,1])L(g,`M${s*(e-9)},${y0-9} Q${s*(e+2)},${y0-9} ${s*(e+5)},${y0-16}`,R[1],5)}
function sakura(g,x,y,seed,L0,q0){const r=rng(seed);for(const[a,b,q]of L0){ell(g,x+a,y+b,q,q*.84,'#ec92b4')}for(const[a,b,q]of L0)ell(g,x+a-q*.12,y+b-q*.16,q*.84,q*.68,'#f9b6cd');for(const[a,b,q]of L0){ell(g,x+a-q*.3,y+b-q*.34,q*.46,q*.34,'#ffd9e6');for(let i=0;i<q0;i++){const u=r()*6.28,v=Math.sqrt(r())*q*.85;ell(g,x+a+Math.cos(u)*v,y+b+Math.sin(u)*v*.8,2.1,1.8,['#fff','#ffe6ee','#e8799f'][i%3])}}}
function nhat(g,{n=0,C={}}={}){
 const W=C.W||['#fbf4e4','#e9dcc2'],R=C.R||['#56688c','#445577','#7387ad'],D=C.D||['#a8713f','#8a5830'],T='#5a3a2c',T2='#7a5340';ground(g);
 // cây anh đào phía sau
 L(g,'M112,3 C104,-30 118,-60 104,-96 C98,-116 104,-130 96,-146','#7a5148',11);L(g,'M108,-66 C120,-84 118,-98 124,-108 M106,-98 C90,-116 84,-124 74,-132','#7a5148',6);L(g,'M108,2 C101,-30 114,-60 101,-94','#98695c',3);
 sakura(g,96,-150,7,[[-28,2,20],[24,4,20],[-8,-20,22],[14,-22,18],[2,6,24],[24,26,16],[-34,-14,14]],7);
 // tầng trên
 rr(g,-56,-150,112,40,1,W[0]);g.fillStyle=W[1];g.fillRect(-56,-142,112,8);for(const x of[-34,-1,32])paper(g,x-12+1,-134,22,17,n,3,2);for(const x of[-56,-20,16,52])rr(g,x,-146,4.500,38,1,T);
 curl(g,90,-137,44,-180,R);rr(g,-50,-187,100,9,3,R[1]);rr(g,-50,-187,100,3.500,2,R[2]);for(const s of[-1,1])P(g,`M${s*44},-183 Q${s*46},-196 ${s*56},-199 Q${s*53},-191 ${s*55},-181Z`,'#e9b53c');ell(g,0,-184,5.500,5.500,'#e9b53c');bloom(g,0,-184,2.600,'#fff3c8');
 // tầng dưới
 rr(g,-92,-80,184,82,1,W[0]);g.fillStyle=W[1];g.fillRect(-92,-76,184,10);for(const s of[-1,1]){rr(g,s*71-20,-19,40,21,1,T2);for(let i=0;i<5;i++)rr(g,s*71-19+i*8,-18,6.600,19,1,i%2?'#8f6450':'#86594a')}
 for(const x of[-92,-54,49,87])rr(g,x,-78,5,80,1,T);rr(g,-92,-66,184,4,1,T);for(const s of[-1,1]){paper(g,s*71-12.500,-57,25,32,n,3,4);glow(g,s*71,-42,34,n,.25)}
 curl(g,126,-75,64,-110,R);rr(g,-68,-115,136,7,3,R[1]);rr(g,-68,-115,136,2.600,2,R[2]);
 // đầu hồi cong trên cửa
 P(g,'M-62,-72 C-34,-73 -30,-101 0,-101 C30,-101 34,-73 62,-72 L58,-65 C32,-66 27,-90 0,-90 C-27,-90 -32,-66 -58,-65Z',R[1]);P(g,'M-54,-67 C-32,-68 -27,-90 0,-90 C27,-90 32,-68 54,-67Z',W[0]);L(g,'M-60,-71 C-33,-72 -30,-100 0,-100 C30,-100 33,-72 60,-71',R[2],2.600);L(g,'M-54,-67 C-32,-68 -27,-89 0,-89 C27,-89 32,-68 54,-67',T2,2.4);bloom(g,0,-80,5,'#f49ab9');
 // cửa lùa, rèm
 rr(g,-46,-70,92,72,2,T);door(g,n,D,T,x=>{g.fillStyle=n>.5?'#ffdf94':'#fffaf0';g.fillRect(x-7,-60,14,40);g.fillStyle=D[1];for(const a of[-2.600,2])g.fillRect(x+a,-60,1.4,40);for(const y of[-51,-41,-31])g.fillRect(x-7,y,14,1.4);rr(g,x-7,-15,14,12,1,D[1])});
 for(const x of[-40,-20,0,20]){P(g,`M${x+.6},-66 H${x+19.4} V-50 Q${x+10},-47 ${x+.6},-50Z`,'#d2495a');P(g,`M${x+.6},-66 H${x+4} V-49 Q${x+2},-48.500 ${x+.6},-50Z`,'#ffffff30')}for(const x of[-30,-10,10,30])bloom(g,x,-57,2.700,'#fff');rr(g,-44,-68,88,3.500,1.5,'#8f5a35');
 for(const s of[-1,1]){line(g,T,1.6,[s*50,-66],[s*50,-60]);rr(g,s*50-4,-61,8,3,1,'#33343f');ell(g,s*50,-51,7,8.500,n>.5?'#ff7a4e':'#e8505a');for(const y of[-55,-51,-47])L(g,`M${s*50-6},${y} q6,2 12,0`,'#b8323f',1);rr(g,s*50-4,-43.500,8,3,1,'#33343f');glow(g,s*50,-51,32,n,.55)}
 // hiên gỗ và bậc đá
 for(const s of[-1,1]){rr(g,s*76-28,-5,56,6,2,'#a9764c');rr(g,s*76-28,-5,56,2.2,1,'#c9966a');for(const x of[52,76,100])rr(g,s*x-2,1,4,6,1,T)}steps(g,'#c9c5c0','#aeaaa6');
 // đèn đá, bụi hoa, hoa rơi
 rr(g,-128,0,22,6,2,'#9d9c98');rr(g,-121,-20,8,21,1,'#b9b8b3');rr(g,-127,-25,20,5,2,'#9d9c98');rr(g,-125,-38,16,14,1.5,'#c6c5c0');rr(g,-121.500,-36,9,10,1,n>.5?'#ffd98a':'#6e6a68');P(g,'M-133,-37 Q-121,-42 -117,-51 Q-113,-42 -101,-37Z','#9d9c98');ell(g,-117,-52,3,3.500,'#b9b8b3');glow(g,-117,-31,26,n,.6);
 for(const[x,q]of[[-98,8],[-88,10],[-78,7],[84,8],[94,10]]){leafy(g,x,6-q*.5,q,'#3f8b48','#6cbf5a');bloom(g,x-2,3-q*.8,2.600,x<0?'#f49ab9':'#fff')}
 const r=rng(23);for(let i=0;i<26;i++)ell(g,30+r()*100-(i%4?0:120),8-r()*10+(i%3),2.3,1.4,['#ffd0df','#f9a9c4'][i%2],r()*3);for(const[x,y]of[[66,-100],[118,-86],[126,-52],[98,-62],[-30,-120],[42,-150]])ell(g,x,y,2.4,1.5,'#ffc4d7',x);
}

/* ---------- Nhà bánh kẹo ---------- */
const KEO=['#ff6b8f','#ffd84e','#6fd3b0','#6ab8ff','#b98cf0','#fff'];
const drip=(g,x0,x1,y,f,s=5,k=11)=>{const r=rng(s);let d=`M${x0},${y-6} H${x1} V${y}`;const m=Math.round((x1-x0)/k),w=(x1-x0)/m;for(let i=m-1;i>=0;i--){const a=x0+i*w,h=i%2?2:6+r()*7;d+=` Q${a+w},${y+h} ${a+w/2},${y+h} Q${a},${y+h} ${a},${y}`}P(g,d+'Z',f)};
const lolly=(g,x,y,h,q,a,b)=>{line(g,'#fff',4,[x,y],[x,y-h]);line(g,'#e3d3da',1.4,[x+1.4,y],[x+1.4,y-h]);ell(g,x,y-h-q*.5,q+1.5,q+1.5,b);ell(g,x,y-h-q*.5,q,q,'#fff');g.save();g.beginPath();g.arc(x,y-h-q*.5,q,0,7);g.clip();for(let i=0;i<6;i++){const u=i*1.0472;P(g,`M${x},${y-h-q*.5} Q${x+Math.cos(u)*q*.7},${y-h-q*.5+Math.sin(u)*q*.7} ${x+Math.cos(u+.7)*q*1.3},${y-h-q*.5+Math.sin(u+.7)*q*1.3} L${x+Math.cos(u+1.2)*q*1.3},${y-h-q*.5+Math.sin(u+1.2)*q*1.3} Q${x+Math.cos(u+.6)*q*.6},${y-h-q*.5+Math.sin(u+.6)*q*.6} ${x},${y-h-q*.5}Z`,a)}g.restore();ell(g,x-q*.35,y-h-q*.95,q*.3,q*.18,'#ffffffcc',-.6)};
const gum=(g,x,y,q,f)=>{P(g,`M${x-q},${y} Q${x-q},${y-q*1.9} ${x},${y-q*1.9} Q${x+q},${y-q*1.9} ${x+q},${y}Z`,f);ell(g,x-q*.35,y-q*1.2,q*.22,q*.36,'#ffffffa8',.4)};
function keo(g,{n=0,C={}}={}){
 const W=C.W||['#d39a62','#bd8048'],R=C.R||['#ff9fc0','#f27fa8','#ffc9da'],D=C.D||['#8a4f32','#6b3822'],r=rng(31);ground(g);
 // tháp kem ốc quế úp ngược
 const th='M-120,-84 H-60 V3 Q-90,8 -120,3Z';P(g,th,'#fff6f0');within(g,th,()=>{for(let i=0;i<5;i++)g.fillStyle='#a6e3cf',g.fillRect(-120+i*13,-90,6.500,100);P(g,'M-60,-90 V8 H-74 V-90Z','#3a1f2a18');g.fillStyle='#3a1f2a22';g.fillRect(-120,-90,60,22)});
 const oc='M-126,-84 Q-90,-76 -54,-84 L-86,-182 Q-90,-187 -94,-182Z';P(g,oc,'#e5ac66');within(g,oc,()=>{for(let i=-9;i<12;i++){line(g,'#c4853f',2.2,[-140+i*13,-70],[-90+i*13,-190]);line(g,'#c4853f',2.2,[-140+i*13,-190],[-90+i*13,-70])}P(g,'M-54,-80 L-86,-186 L-90,-186 L-78,-80Z','#3a1f2a20');P(g,'M-126,-80 L-94,-186 L-91,-186 L-112,-80Z','#ffffff26')});
 rr(g,-131,-96,82,15,7.500,R[0]);drip(g,-129,-51,-83,R[0],3,13);rr(g,-126,-94,60,4,2,R[2]);round(g,-90,-46,10,n,'#fff');for(let i=0;i<8;i++){const a=i*.785;ell(g,-90+Math.cos(a)*14,-46+Math.sin(a)*14,3.200,3.200,KEO[i%2?0:1])}ell(g,-90,-186,5,5,'#e8404f');ell(g,-91.500,-188,1.5,1.2,'#fff');
 // thân bánh gừng
 rr(g,-60,-94,162,97,6,W[0]);rr(g,88,-94,14,97,[1,6,6,1],W[1]);g.fillStyle='#3a1f2a26';g.fillRect(-60,-92,162,18);for(let i=0;i<30;i++)ell(g,-52+r()*146,-66+r()*62,1.3,1,W[1]);
 {let d='M-60,-6';for(let i=0;i<20;i++)d+=` q4.050,-9 8.100,0`;L(g,d,'#fff',3.400)}for(let i=0;i<8;i++)ell(g,97,-70+i*8,2,2,'#fff');
 // kem xoáy làm mái
 const cx=20;for(const[y,h,w,k]of[[-122,38,100,3],[-150,37,76,-3],[-175,33,51,3],[-194,27,28,-2]]){const d=`M${cx-w},${y+h*.55+k} C${cx-w-6},${y+4+k} ${cx-w*.7},${y+k} ${cx-w*.45},${y+1} L${cx+w*.45},${y-1} C${cx+w*.7},${y-k} ${cx+w+6},${y+4-k} ${cx+w},${y+h*.55-k} C${cx+w-3},${y+h-k} ${cx+w*.6},${y+h} ${cx},${y+h} C${cx-w*.6},${y+h} ${cx-w+3},${y+h+k} ${cx-w},${y+h*.55+k}Z`;P(g,d,R[1]);within(g,d,()=>{ell(g,cx-6,y+h*.38,w*.98,h*.5,R[0],-k*.012);g.globalAlpha=.85;ell(g,cx-w*.42,y+h*.3,w*.4,h*.13,R[2],-.06);g.globalAlpha=1})}
 drip(g,cx-92,cx+90,-90,R[1],9,12);rr(g,cx-90,-98,170,9,4,R[1]);
 for(let i=0;i<46;i++){const y=-184+r()*88,w=(y+214)*.78,x=cx+(r()*2-1)*w*.86;if(Math.hypot(x-cx,y+126)<24)continue;g.save();g.translate(x,y);g.rotate(r()*3);rr(g,-3.600,-1.300,7.200,2.600,1.300,KEO[i%6]);g.restore()}
 // dâu cherry
 L(g,`M${cx},-203 Q${cx+3},-213 ${cx+12},-216`,'#5f8d3a',2.400);ell(g,cx,-198,10,9.500,'#d92f45');ell(g,cx-3.500,-201,3,2.200,'#ffffffc0',-.5);
 // cửa sổ bánh vòng
 ell(g,cx,-125,23,22,'#3a1f2a22');ell(g,cx,-127,22,21,'#d99a58');ell(g,cx,-128,20.500,19.500,'#7d452c');for(let i=0;i<13;i++){const a=i*.4833;g.save();g.translate(cx+Math.cos(a)*15.500,-128+Math.sin(a)*14.500);g.rotate(a*2.3);rr(g,-2.600,-1,5.200,2,1,KEO[i%6]);g.restore()}round(g,cx,-127.500,7.500,n,'#fff3e0');
 win(g,78,-57,22,27,n,false,'#fff');drip(g,63,93,-60,'#fff',4,7.500);for(let i=0;i<4;i++)gum(g,67+i*7.400,-20,3.600,KEO[i]);
 // cửa thanh sô cô la, mái bánh quy, cột kẹo gậy
 door(g,n,D,'#fff3e0',x=>{for(let i=0;i<4;i++)for(const s of[-1,1]){rr(g,x+s*4.200-3.500,-59+i*15,7,12.500,1.5,D[1]);rr(g,x+s*4.200-3.500,-59+i*15,7,2.200,1,'#ffffff30')}});
 rr(g,-64,-88,128,16,7,'#e5ac66');rr(g,-64,-78,128,6,3,'#c4853f');drip(g,-60,60,-82,'#fff',8,10);rr(g,-61,-91,122,8,4,'#fff');for(let i=0;i<9;i++)ell(g,-52+i*13,-87,3.400,3.200,KEO[i%5]);
 for(const s of[-1,1]){const x=s*55;rr(g,x-4.500,-72,9,75,4,'#fff');within(g,`M${x-4.500},-72 h9 V3 h-9Z`,()=>{for(let i=0;i<8;i++)poly(g,'#ee4f68',[x-5,-66+i*11],[x+5,-73+i*11],[x+5,-68+i*11],[x-5,-61+i*11])});rr(g,x-4.500,-72,2.400,75,1,'#ffffff66')}
 if(n>.3)for(const s of[-1,1]){ell(g,s*49,-64,3,3,'#ffe08a');glow(g,s*49,-64,30,n)}
 rr(g,-50,1,100,6,3,'#f4d7b4');rr(g,-42,6,84,6,3,'#e2b98d');for(let i=0;i<9;i++)ell(g,-40+i*10,4,1,1,'#b98656');
 lolly(g,113,5,46,14,'#ff7fa6','#f2a8bf');lolly(g,94,8,15,8,'#6fd3b0','#a8e4d0');lolly(g,-130,5,30,10,'#b98cf0','#d2b8f4');for(const[x,q,f]of[[-112,7,0],[-98,6,1],[-84,7,2],[-71,5.500,3],[68,6,4],[80,5.500,1],[125,5.500,2]])gum(g,x,6,q,KEO[f]);
}

/* ---------- Lâu đài nhỏ ---------- */
function cone(g,x,w,yb,yt,R){const d=`M${x-w},${yb} Q${x-w*.35},${yb-(yb-yt)*.42} ${x},${yt} Q${x+w*.35},${yb-(yb-yt)*.42} ${x+w},${yb} Q${x},${yb+11} ${x-w},${yb}Z`;P(g,d,R[1]);within(g,d,()=>{const m=Math.round((yb-yt)/9);for(let j=m;j>=0;j--)for(let i=-6;i<=6;i++)ell(g,x+i*9+(j%2)*4.500,yb-j*9+5-Math.abs(i)*.8,5,7,R[(i*3+j*5+40)%7===0?2:(i+j)%2?0:1]);P(g,`M${x},${yt} Q${x+w*.12},${yb-(yb-yt)*.4} ${x+w*.3},${yb+12} H${x+w+4} V${yb-20}Z`,'#1c1a3024');P(g,`M${x},${yt} Q${x-w*.3},${yb-(yb-yt)*.4} ${x-w*.72},${yb+8} L${x-w*.5},${yb+9} Q${x-w*.12},${yb-(yb-yt)*.4} ${x},${yt}Z`,'#ffffff30')});L(g,`M${x-w},${yb} Q${x},${yb+11} ${x+w},${yb}`,'#1c1a3040',2)}
const flag=(g,x,y,f,s=1)=>{line(g,'#8a6a3a',2,[x,y],[x,y-17]);P(g,`M${x+1},${y-17} q6,-3 11,0 t9,-1 l-4,5 l4,5 q-5,2 -9,0 t-11,1Z`,f);ell(g,x,y-18,2,2,'#ffd23c')};
const arch=(g,x,y,w,h,n)=>{const d=(a,b)=>`M${x-w/2-a},${y+h+b} V${y+w/2} A${w/2+a},${w/2+a} 0 0 1 ${x+w/2+a},${y+w/2} V${y+h+b}Z`;P(g,d(4,3),'#a89a94');P(g,d(0,0),n>.5?'#ffd36b':'#a9e0ee');if(n<=.5)within(g,d(0,0),()=>poly(g,'#ffffff80',[x-w/2,y+h*.7],[x+w*.1,y],[x+w*.35,y],[x-w/2,y+h]));g.fillStyle='#fff8ea';g.fillRect(x-.9,y,1.8,h);g.fillRect(x-w/2,y+h*.5,w,1.8);rr(g,x-w/2-6,y+h+1,w+12,4.500,1.5,'#bfb2aa');glow(g,x,y+h*.5,h,n,.25)};
function lau(g,{n=0,t=0,calm=true,C={}}={}){
 const W=C.W||['#f3ece2','#dacdc0'],R=C.R||['#6a92d4','#4f77bd','#93b3e8'],D=C.D||['#a9623a','#7f4527'],dam='#5a3a4a22',G='#f0bb3c';ground(g);
 const tower=(x,w,y)=>{rr(g,x-w/2,y,w,3-y,1,W[0]);g.fillStyle=W[1];g.fillRect(x+w*.18,y,w*.32,3-y);g.fillStyle='#ffffff70';g.fillRect(x-w*.42,y,w*.14,3-y);const r=rng(Math.round(x+400));for(let i=0;i<13;i++){const a=x-w/2+2+r()*(w-15),b=y+16+r()*(-y-24);rr(g,a,b,9+r()*4,5,1.5,dam)}},crown=(x0,x1,y,k)=>{rr(g,x0,y,x1-x0,9,1.5,W[1]);rr(g,x0,y,x1-x0,3.500,1,W[0]);const w=(x1-x0)/(k*2-1);for(let i=0;i<k;i++){rr(g,x0+i*2*w,y-9,w,11,1.5,W[0]);rr(g,x0+i*2*w+w*.72,y-8,w*.28,10,1,W[1])}};
 // tháp giữa phía sau
 flag(g,0,-196,'#ff7f9d');rr(g,-27,-156,54,60,1,W[0]);g.fillStyle=W[1];g.fillRect(12,-156,15,60);cone(g,0,36,-150,-199,R);arch(g,0,-137,13,18,n);
 // thân chính
 rr(g,-78,-106,152,109,1,W[0]);g.fillStyle=W[1];g.fillRect(-78,-97,152,7);{const r=rng(77);for(let i=0;i<26;i++){const a=-72+r()*132,b=-86+r()*78;rr(g,a,b,11+r()*4,5.500,1.5,dam)}}crown(-80,76,-106,8);
 // hai tháp tròn
 tower(-99,46,-124);rr(g,-126,-128,54,8,3,W[1]);rr(g,-126,-128,54,3,2,W[0]);flag(g,-99,-184,G);cone(g,-99,33,-125,-187,R);arch(g,-99,-104,12,18,n);arch(g,-99,-58,12,18,n);
 tower(95,42,-102);rr(g,70,-106,50,8,3,W[1]);rr(g,70,-106,50,3,2,W[0]);flag(g,95,-157,G);cone(g,95,30.500,-103,-160,R);arch(g,95,-80,12,18,n);
 // cờ rủ hai bên cổng
 for(const x of[-64,62]){rr(g,x-10,-85,20,3,1.5,'#8a6a3a');P(g,`M${x-8},-83 h16 v40 l-8,-7 l-8,7Z`,R[1]);P(g,`M${x-8},-83 h4 v36 l-4,4Z`,R[2]);g.fillStyle=G;g.beginPath();for(let i=0;i<10;i++){const q=i%2?2:4.800,a=i*.6283-1.5708;g.lineTo(x+1+Math.cos(a)*q,-68+Math.sin(a)*q)}g.fill()}
 // cổng vòm đá
 P(g,'M-53,3 V-62 Q-52,-97 0,-98 Q52,-97 53,-62 V3Z','#a89a94');for(let i=0;i<11;i++){const a=Math.PI*(1+(i+.5)/11);g.save();g.translate(Math.cos(a)*48,-62+Math.sin(a)*31);g.rotate(a+Math.PI/2);rr(g,-6.500,-4.500,13,9,2,i%2?'#cfc3ba':'#bcaea5');g.restore()}for(const s of[-1,1])for(let i=0;i<6;i++)rr(g,s*49.500-4,-61+i*10.500,8,9.500,2,i%2?'#cfc3ba':'#bcaea5');P(g,'M-45,-60 Q-44,-88 0,-89 Q44,-88 45,-60Z','#8c7b76');
 P(g,'M-9,-88 h18 v9 q0,8 -9,12 q-9,-4 -9,-12Z',G);P(g,'M-6.500,-85.500 h13 v7 q0,6 -6.500,9 q-6.500,-3 -6.500,-9Z','#d9485a');ell(g,0,-79,2.600,2.600,'#fff3c8');
 door(g,n,D,'#8c7b76',(x,s)=>{for(let i=0;i<3;i++)rr(g,x-8.500+i*6,-63,5,62,1,i%2?D[0]:D[1]);for(const y of[-54,-34,-14]){rr(g,x-9.500,y,19,3.400,1,'#4a4552');for(const a of[-6,0,6])ell(g,x+a,y+1.700,1.1,1.1,'#c9c4cf')}});P(g,'M-9,-88 h18 v9 q0,8 -9,12 q-9,-4 -9,-12Z',G);P(g,'M-6.500,-85.500 h13 v7 q0,6 -6.500,9 q-6.500,-3 -6.500,-9Z','#d9485a');ell(g,0,-79,2.600,2.600,'#fff3c8');
 // đuốc
 for(const x of[-64,62]){line(g,'#6a4a34',3.400,[x,-24],[x,-33]);rr(g,x-4,-36,8,4.500,1,'#4a4552');P(g,`M${x-4},-36 Q${x-5},-43 ${x},-49 Q${x+5},-43 ${x+4},-36Z`,'#ff9440');P(g,`M${x-2},-36 Q${x-2.500},-40 ${x},-43 Q${x+2.500},-40 ${x+2},-36Z`,'#ffe27a');glow(g,x,-41,32,n,.6)}
 steps(g,'#d5cac0','#b9aca3');
 // dây leo, bụi tròn, hoa
 const r=rng(19);for(let i=0;i<24;i++){const y=2-r()*62;leafy(g,111+Math.sin(i*1.9)*5+(y<-40?3:0),y,4+r()*3,'#3f8b48','#6cbf5a')}for(let i=0;i<5;i++)bloom(g,108+r()*9,-8-i*11,2.800,['#ff9dbd','#fff'][i%2]);
 for(const[x,q]of[[-118,10],[-103,12],[-86,10],[-70,8],[70,8],[84,11],[100,9]])leafy(g,x,7-q*.8,q);for(const[x,y,f]of[[-114,-4,0],[-102,-7,1],[-88,-3,2],[-72,-1,0],[72,-1,1],[84,-6,2],[98,-2,0]])bloom(g,x,y,3,['#ff7aa8','#fff','#ffcf4a'][f]);
}

/* ---------- Trường phép thuật ---------- */
/** Mái nón ngói đá, chóp lệch k như mũ phù thuỷ, đuôi mái hơi xoè. */
function non(g,x,w,yb,yt,k,R){const h=yb-yt,d=`M${x-w},${yb} Q${x-w*.52},${yb-h*.22} ${x-w*.36+k*.2},${yb-h*.52} Q${x-w*.12+k*.3},${yb-h*.86} ${x+k},${yt} Q${x+w*.2+k*.5},${yb-h*.84} ${x+w*.4+k*.2},${yb-h*.5} Q${x+w*.56},${yb-h*.2} ${x+w},${yb} Q${x},${yb+w*.3} ${x-w},${yb}Z`;P(g,d,R[1]);
 within(g,d,()=>{const m=Math.ceil(h/8);for(let j=0;j<=m;j++){const y=yb-j*8+4;for(let i=-5;i<=5;i++){const a=x+i*8+(j%2)*4+k*j/m*.6;rr(g,a-3.600,y-Math.abs(i)*.9-5,7.200,8,[0,0,3,3],(i*5+j*3+60)%8===0?R[2]:(i+j*2+20)%3?R[0]:R[1])}line(g,'#14182a2e',1.200,[x-w,y-w*.1],[x,y+w*.12],[x+w,y-w*.1])}
  P(g,`M${x+k},${yt-2} Q${x+w*.05},${yb-h*.4} ${x+w*.24},${yb+w*.3} H${x+w+4} V${yt}Z`,'#14182a38');P(g,`M${x+k},${yt} Q${x-w*.2},${yb-h*.4} ${x-w*.7},${yb+4} L${x-w*.48},${yb+6} Q${x-w*.06},${yb-h*.4} ${x+k},${yt}Z`,'#ffffff2c')});L(g,`M${x-w},${yb} Q${x},${yb+w*.3} ${x+w},${yb}`,'#14182a55',2.200)}
/** Ngôi sao bốn cánh. */
const sao4=(g,x,y,q,f='#ffd75a')=>P(g,`M${x},${y-q} Q${x+q*.18},${y-q*.18} ${x+q*.8},${y} Q${x+q*.18},${y+q*.18} ${x},${y+q} Q${x-q*.18},${y+q*.18} ${x-q*.8},${y} Q${x-q*.18},${y-q*.18} ${x},${y-q}Z`,f);
/** Cửa sổ kính vòm nhọn, lúc nào cũng ánh vàng. */
const nhon=(g,x,y,w,h,n,vien='#efe5d4')=>{const d=(a,b)=>`M${x-w/2-a},${y+h+b} V${y+w*.75} Q${x-w/2-a},${y+w*.2-a*.4} ${x},${y-a*1.500} Q${x+w/2+a},${y+w*.2-a*.4} ${x+w/2+a},${y+w*.75} V${y+h+b}Z`;P(g,d(3.400,2),vien);P(g,d(0,0),n>.5?grad(g,y,y+h,'#fff2b8','#ffb648'):grad(g,y,y+h,'#ffe9ac','#f3b95c'));
 within(g,d(0,0),()=>{for(let i=-6;i<8;i++){line(g,'#8a5a3a66',.8,[x-w,y+i*6],[x+w,y+i*6+w*1.600]);line(g,'#8a5a3a66',.8,[x+w,y+i*6],[x-w,y+i*6+w*1.600])}if(n<=.5)poly(g,'#ffffff66',[x-w/2,y+h*.75],[x+w*.05,y],[x+w*.32,y],[x-w/2,y+h])});rr(g,x-w/2-5,y+h+1,w+10,3.600,1.500,vien);glow(g,x,y+h*.5,h*1.250,n,.6)};
/** Cờ rủ hai màu, đuôi én. */
const coRu=(g,x,y,w,h,a,b)=>{rr(g,x-w/2-3,y-3,w+6,3,1.500,'#7a5230');for(const s of[-1,1])ell(g,x+s*(w/2+3),y-1.500,2,2,'#f0c04a');const d=`M${x-w/2},${y} h${w} v${h} l${-w/2},${-w*.45} l${-w/2},${w*.45}Z`;P(g,d,a);within(g,d,()=>{g.fillStyle=b;g.fillRect(x-w/2,y+h*.14,w,3);P(g,`M${x-w/2},${y+h} l${w/2},${-w*.45} l${w/2},${w*.45} v-4 l${-w/2},${-w*.45} l${-w/2},${w*.45}Z`,b);g.fillStyle='#00000020';g.fillRect(x+w*.22,y,w*.3,h)});sao4(g,x,y+h*.46,w*.36,b)};
const nen=(g,x,y,q,n)=>{rr(g,x-2.600*q,y,5.200*q,13*q,1.500,'#fff6df');rr(g,x+.8*q,y+1,1.800*q,12*q,1,'#e6d3ae');ell(g,x-1.300*q,y+3*q,1.300*q,2.600*q,'#fffdf4');P(g,`M${x-2.200*q},${y-2*q} Q${x-2.400*q},${y-5*q} ${x},${y-9*q} Q${x+2.400*q},${y-5*q} ${x+2.200*q},${y-2*q} Q${x},${y+.5*q} ${x-2.200*q},${y-2*q}Z`,'#ff9c3a');ell(g,x,y-3*q,1.100*q,2*q,'#fff0a0');glow(g,x,y-3*q,26*q,n,1)};
const cu=(g,x,y,q)=>{g.save();g.translate(x,y);g.scale(q,q);for(const s of[-1,1])poly(g,'#f7f4ee',[s*7.500,-19],[s*7.800,-26],[s*2,-22]);P(g,'M-8.500,-15 C-10,-24 10,-24 8.500,-15 C11,-8 8,0 0,0 C-8,0 -11,-8 -8.500,-15Z','#fbfaf6');P(g,'M8.600,-13 C12,-7 8,-1 2.500,-1 C6,-5 7,-9 8.600,-13Z M-8.600,-13 C-12,-7 -8,-1 -2.500,-1 C-6,-5 -7,-9 -8.600,-13Z','#dcd8d4');for(const[a,b]of[[-2,-8],[2,-8],[0,-5.500]])ell(g,a,b,.9,.7,'#b9b2b0');for(const s of[-1,1]){ell(g,s*3.600,-16.500,3.400,3.500,'#fff');ell(g,s*3.500,-16.300,2.500,2.600,'#ffc93d');ell(g,s*3.300,-16.300,1.500,1.700,'#2a2230');ell(g,s*3.300-.5,-17,.5,.5,'#fff');ell(g,s*2.600,0,2,1.200,'#e8a53c')}poly(g,'#e8963a',[-1.500,-14.500],[1.500,-14.500],[0,-11.800]);g.restore()};
function phep(g,{n=0,t=0,calm=true,C={}}={}){
 const W=C.W||['#d3c7b6','#ab9d8f'],R=C.R||['#3c6673','#2c4f5e','#6796a0'],D=C.D||['#8c5733','#6b3f25'],dam='#4a384028',sang='#ffffff38',vien='#efe5d4',da='#8f8178';ground(g);
 const gach=(x0,x1,y0,y1,s,k)=>{const r=rng(s),p=k*95/((x1-x0)*(y1-y0));for(let j=0,y=y0;y<y1-6;j++,y+=7.800)for(let x=x0-(j%2)*6;x<x1;x+=12.400){const a=Math.max(x0,x),b=Math.min(x1,x+11.200),q=r();if(q<p&&b-a>4)rr(g,a,y,b-a,6.400,1.800,q<p*.3?sang:dam)}};
 const than=(x,w,y,s,k,y1=3)=>{rr(g,x-w/2,y,w,y1-y,1,W[0]);g.fillStyle=W[1];g.fillRect(x+w*.2,y,w*.3,y1-y);g.fillStyle='#ffffff40';g.fillRect(x-w*.44,y,w*.1,y1-y);gach(x-w/2+1,x+w/2-1,y+8,y1,s,k)};
 const dai=(x,w,y)=>{rr(g,x-w/2,y,w,6,2,W[1]);rr(g,x-w/2,y,w,2.600,1.300,vien)};
 // tháp chính cao nhất và tháp mảnh, đứng sau
 than(-40,36,-160,301,22,-80);dai(-40,42,-162);non(g,-40,27,-160,-207,-5,R);sao4(g,-45,-209,7);nhon(g,-40,-144,11,20,n);
 than(47,25,-140,87,12,-80);dai(47,30,-142);non(g,47,20,-140,-184,4,R);sao4(g,51,-185,6);nhon(g,47,-129,8,15,n);
 // nhà ngang có mái ngói
 rr(g,-84,-88,166,91,1,W[0]);gach(-82,80,-80,3,55,30);
 {const m='M-88,-84 L-76,-114 H74 L86,-84Z';P(g,m,R[1]);within(g,m,()=>{for(let j=4;j>=0;j--)for(let i=-12;i<=12;i++)rr(g,i*8+(j%2)*4-3.600,-91-j*7,7.200,9,[0,0,3,3],(i*5+j*3+80)%9===0?R[2]:(i+j*2+20)%3?R[0]:R[1]);P(g,'M-90,-84 V-90 H90 V-84Z','#14182a30')})}rr(g,-88,-86,174,4,2,'#14182a40');rr(g,-78,-116,154,4,2,R[2]);
 // tháp trái và tháp treo nhỏ
 than(-101,44,-112,19,26);dai(-101,51,-114);non(g,-101,33,-111,-168,6,R);sao4(g,-95,-169,6.500);nhon(g,-101,-99,11,19,n);
 P(g,'M-134,-58 h20 v8 q-2,14 -10,20 q-8,-6 -10,-20Z',W[1]);rr(g,-134,-82,20,28,1,W[0]);g.fillStyle=W[1];g.fillRect(-120,-82,6,28);dai(-124,24,-56);non(g,-124,15,-81,-113,-3,R);nhon(g,-124,-75,6,11,n);
 // tháp thiên văn: vòm mái mở khe, kính viễn vọng
 than(100,42,-122,71,26);P(g,'M79,-112 L71,-124 H129 L121,-112Z',W[1]);
 {const v='M76,-134 C76,-172 124,-172 124,-134Z';P(g,v,R[1]);within(g,v,()=>{ell(g,93,-144,20,24,R[0]);g.globalAlpha=.5;ell(g,86,-150,6,11,R[2],.4);g.globalAlpha=1;for(const a of[-16,-8,0,8])L(g,`M100,-164 Q${100+a*1.500},-154 ${100+a*1.500},-132`,'#14182a30',1.200)});P(g,'M101,-163 C113,-162 119,-150 119,-134 H107 C107,-148 105,-156 101,-163Z',n>.5?'#ffcf6a':'#26304a');glow(g,112,-146,24,n,.4);
  g.save();g.translate(110,-144);g.rotate(-.72);rr(g,-8,-4,22,8,2,'#c98f2e');rr(g,10,-5,18,10,2,'#e8b548');rr(g,26,-6.500,5,13,2,'#a8701f');rr(g,-8,-4,22,2.600,1,'#f3cf78');rr(g,10,-5,18,3,1,'#ffe2a0');ell(g,31,0,1.800,5,'#bfe9f5');g.restore()}
 rr(g,71,-136,58,4,2,vien);for(let i=0;i<8;i++)rr(g,73+i*7.300,-133,3.200,9,1,i>5?W[1]:W[0]);rr(g,70,-126,60,5,2,vien);nhon(g,100,-105,11,19,n);
 // đầu hồi giữa có cửa sổ lớn
 P(g,'M-57,3 V-94 L0,-164 L57,-94 V3Z',W[0]);within(g,'M-57,3 V-94 L0,-164 L57,-94 V3Z',()=>{gach(-56,56,-146,3,203,46);g.fillStyle='#3a1f2a1c';g.fillRect(47,-120,12,125)});
 for(const s of[-1,1]){line(g,R[1],9,[s*63,-90],[0,-167]);line(g,R[0],5,[s*62,-92],[0,-168]);line(g,R[2],1.600,[s*61,-95],[0,-170])}sao4(g,0,-174,9);ell(g,0,-174,1.600,1.600,'#fff6cf');
 nhon(g,0,-145,20,38,n);for(const s of[-1,1])nhon(g,s*23,-121,9,18,n);
 // cổng vòm nhọn
 P(g,'M-54,3 V-60 Q-52,-84 0,-99 Q52,-84 54,-60 V3Z',da);for(const s of[-1,1]){for(let i=0;i<6;i++)rr(g,s*50-4.500,-59+i*10.400,9,9.200,2,i%2?'#d8ccbd':'#c2b5a7');for(let i=0;i<5;i++){const u=(i+.5)/5,a=1-u,x=a*a*50+2*a*u*47+0,y=a*a*-61+2*a*u*-83+u*u*-94;g.save();g.translate(s*x,y);g.rotate(s*(1.250-u*.95));rr(g,-6.200,-4.500,12.400,9,2,i%2?'#c2b5a7':'#d8ccbd');g.restore()}}rr(g,-6,-101,12,13,3,vien);sao4(g,0,-94.500,5);
 P(g,'M-45,-60 Q-42,-76 0,-88 Q42,-76 45,-60Z','#6f625d');
 door(g,n,D,'#6f625d',(x,s)=>{for(let i=0;i<3;i++)rr(g,x-8.500+i*6,-63,5,62,1,i%2?D[0]:D[1]);for(const y of[-53,-33,-13]){rr(g,x-9.500,y,19,3.600,1,'#3f3b48');P(g,`M${x-s*3},${y-3} q${s*5},4.800 0,9.600 q${-s*2},-4.800 0,-9.600Z`,'#3f3b48');for(const a of[-6,0,6])ell(g,x+a,y+1.800,1.100,1.100,'#c9c4cf')}});
 // cờ bốn màu
 coRu(g,-101,-66,17,44,'#b8303a','#f2bf3e');coRu(g,-68,-74,15,31,'#2f7d4e','#dfe5e8');coRu(g,68,-74,15,31,'#2f5fa8','#cf8f4f');coRu(g,101,-72,17,44,'#f0c23c','#38333c');
 steps(g,'#cfc3b6','#b0a397');
 // chổi bay dựng cạnh cửa
 g.save();g.translate(63,5);g.rotate(.13);g.scale(.84,.8);line(g,'#6b4022',3.600,[0,-12],[0,-56]);line(g,'#a8703c',1.400,[-.8,-14],[-.8,-55]);P(g,'M-3,-17 C-10,-10 -9,-3 -7,1 H7 C9,-3 10,-10 3,-17Z','#d99c43');for(const a of[-5,-2,1,4])line(g,'#a86d28',1.200,[a*.4,-15],[a,0]);rr(g,-4,-19,8,4,1.500,'#8f2f36');g.restore();
 // cú trắng, nến lơ lửng, sao nhỏ
 cu(g,70,-87,1);
 // vạc thuốc sủi bọt
 for(const s of[-1,1])line(g,'#2b2933',3,[-65+s*6,-2],[-65+s*8,5]);ell(g,-65,-6,11.500,10,'#3d3a48');ell(g,-69,-8,3.600,5,'#5d596b',.4);ell(g,-65,-14,10.500,3.400,'#2b2933');ell(g,-65,-14.400,8.600,2.300,'#8be07a');for(const[a,b,q]of[[-68,-17,2.600],[-63,-18,3.200],[-60,-24,2],[-66,-27,1.500]]){ell(g,a,b,q,q,'#9fea8c');ell(g,a-q*.3,b-q*.3,q*.35,q*.35,'#fff')}if(n>.3){const q=g.createRadialGradient(-65,-16,1,-65,-16,20);q.addColorStop(0,`rgba(140,240,120,${.5*n})`);q.addColorStop(1,'rgba(140,240,120,0)');g.fillStyle=q;g.fillRect(-85,-36,40,40)}
 for(const[x,y,q]of[[-70,-134,1],[-13,-190,.9],[22,-182,1],[73,-176,.9],[-134,-134,.85]])nen(g,x,y,q,n);
 for(const[x,y,q,f]of[[-72,-186,5],[-128,-160,4,'#fff3c0'],[90,-186,4.500,'#fff3c0'],[134,-196,5],[8,-208,4,'#fff3c0']])sao4(g,x,y,q,f);
 // dây leo, bụi cỏ
 const r=rng(29);for(let i=0;i<22;i++){const y=1-r()*32;leafy(g,-121+Math.sin(i*1.700)*4+(y<-30?3:0),y,3.600+r()*3,'#35704a','#5fa85e')}
 for(const[x,q]of[[-112,10],[-98,9],[-85,8],[86,9],[99,11],[115,10]])leafy(g,x,7-q*.8,q,'#35704a','#5fa85e');for(const[x,y,f]of[[-108,-3,0],[-94,-1,1],[-85,-1,2],[87,-1,2],[100,-5,0],[114,-3,1]])bloom(g,x,y,2.900,['#b99af0','#fff','#ffcf4a'][f]);
}

export const SKINS=[
 {id:'goc',n:'Nhà gốc',s:'Ngôi nhà ấm áp từ ngày đầu.',price:0,c:['#fff1d8','#c5523d','#a9623a'],v:[[-119,4],[-119,-58],[-129,-61],[-114,-95],[-68,-96],[0,-176],[24,-147],[47,-147],[47,-182],[75,-182],[75,-147],[96,-147],[119,-93],[106,-91],[106,4]],art:house},
 {id:'nam',n:'Nhà nấm',s:'Cây nấm đỏ chấm trắng, có nấm con bên cạnh.',price:800,c:['#fff3dc','#cf3f3b','#a9623a'],v:[[-121,4],[-117,-41],[-139,-43],[-130,-72],[-128,-110],[-100,-165],[-50,-196],[0,-202],[52,-196],[54,-211],[78,-211],[78,-184],[108,-148],[124,-86],[80,-80],[92,4]],art:nam},
 {id:'bi',n:'Nhà bí ngô',s:'Quả bí khổng lồ, hai cửa sổ như đôi mắt.',price:1200,c:['#f6963a','#4f8f3a','#8f5a34'],v:[[-95,4],[-117,-60],[-108,-110],[-70,-140],[-18,-157],[-42,-194],[-26,-212],[8,-186],[18,-157],[72,-140],[110,-110],[119,-60],[98,4]],art:bi},
 {id:'tuyet',n:'Nhà gỗ tuyết',s:'Nhà gỗ Giáng sinh, đèn màu và người tuyết.',price:1800,c:['#c08350','#a83c3a','#3f8a5f'],v:[[-98,4],[-98,-76],[-132,-80],[-12,-208],[0,-215],[12,-208],[46,-174],[46,-195],[79,-195],[79,-142],[132,-80],[98,-76],[98,4]],art:tuyet},
 {id:'nhat',n:'Nhà Nhật',s:'Mái cong hai tầng dưới cây anh đào.',price:2600,c:['#fbf4e4','#445577','#a8713f'],v:[[-92,4],[-92,-74],[-131,-91],[-66,-114],[-56,-136],[-95,-153],[-50,-186],[-56,-199],[56,-199],[60,-176],[96,-190],[136,-150],[126,-108],[131,-91],[92,-74],[92,4]],art:nhat},
 {id:'keo',n:'Nhà bánh kẹo',s:'Bánh gừng, kem xoáy và tháp ốc quế.',price:3600,c:['#d39a62','#f27fa8','#8a4f32'],v:[[-120,4],[-120,-80],[-131,-90],[-92,-190],[-58,-104],[-32,-172],[8,-206],[32,-206],[72,-172],[122,-106],[116,-86],[102,-80],[102,4]],art:keo},
 {id:'lau',n:'Lâu đài nhỏ',s:'Tháp cao cờ bay, cổng vòm đá.',price:5500,c:['#f3ece2','#4f77bd','#a9623a'],v:[[-122,4],[-122,-120],[-132,-125],[-99,-187],[-66,-125],[-36,-116],[-36,-150],[0,-199],[36,-150],[36,-116],[64,-106],[95,-160],[126,-103],[116,-98],[116,4]],art:lau},
 {id:'phep',n:'Trường phép thuật',s:'Tháp nhọn lô nhô, nến bay, cú trắng và đài thiên văn.',price:7000,c:['#d3c7b6','#2c4f5e','#8c5733'],v:[[-123,4],[-134,-50],[-139,-81],[-127,-113],[-98,-168],[-66,-116],[-67,-160],[-45,-207],[-13,-160],[0,-168],[27,-140],[51,-184],[67,-140],[76,-136],[88,-160],[108,-163],[132,-171],[136,-162],[124,-136],[130,-122],[121,-110],[121,4]],art:phep}];
/** Kiểu nhà theo id, id lạ thì về nhà gốc. */
export const skinOf=id=>SKINS.find(k=>k.id===id)||SKINS[0];
