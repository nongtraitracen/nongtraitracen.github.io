// Phần sống động của thành phố: người dân, chó con, bồ câu, bóng bay, khinh khí cầu, xe bay nhỏ, mây, đom đóm.
// Vẽ bằng canvas 2D, không ảnh. Hình tĩnh được vẽ một lần rồi giữ lại (KHO), mỗi khung hình chỉ dán.
// const s=taoSong(BC,duoc); mỗi khung: s.buoc(dt,{n,me}); s.sau(g,K,{n,t}) sau nền; s.vat(K) xếp chung với nhà cửa; s.tren(g,K,{n,t}) cuối cùng.
// n: 0 ngày, 1 đêm. me:{x,y} (có thì bồ câu bay lên khi người chơi tới gần). t=0 là đứng yên.
const TAU=Math.PI*2,FONT='"Baloo 2",sans-serif',{sin,cos,min,max,abs,hypot,floor,PI}=Math;
const kep=(v,a,b)=>max(a,min(b,v));
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const nua=(g,x,y,a,b,f,duoi)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,duoi?0:PI,duoi?PI:TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const to=(g,d,f)=>{g.fillStyle=f;g.fill(new Path2D(d))};
const BONG='#4a3a5a3d';

/* ---------- Người dân (NPC tự nghĩ ra). s da, h tóc, c áo, p quần hoặc váy, a màu nhấn ---------- */
const DAN=[
 {ten:'Bác nông dân',s:'#f1c39a',h:'#8a7a6c',c:'#f0e3c4',p:'#4f74ad',a:'#c0503a',toc:'ngan',mu:'rom',ao:'yem',cam:'gio',rau:1,v:74,dem:1,k:1.02},
 {ten:'Cô áo dài',s:'#ffdcc0',h:'#33262e',c:'#e58aa6',p:'#fff6f0',a:'#fff0f4',toc:'dai',mu:'la',ao:'dai',cam:'hoa',v:70,dem:1,den:1,k:1.03},
 {ten:'Cậu học trò',s:'#ffd8b4',h:'#4a3228',c:'#fff',p:'#3d5a94',a:'#e2574a',toc:'ngan',mu:'ket',ao:'so',cam:'cap',v:98,k:.93},
 {ten:'Bà ngoại',s:'#f6d2b4',h:'#d9d4e0',c:'#9a78bd',p:'#6d5590',a:'#ffe3a0',toc:'bui',ao:'khan',cam:'gay',kinh:1,v:52,k:.96},
 {ten:'Bé gái bóng bay',s:'#ffe2cc',h:'#8a5434',c:'#ffd45e',p:'#ffd45e',a:'#e8594a',toc:'haibim',ao:'dam',cam:'bong',v:84,k:.86},
 {ten:'Chú thợ bánh',s:'#f4cba2',h:'#6b412a',c:'#fff7ea',p:'#5a5f72',a:'#e8915a',toc:'ngan',mu:'banh',ao:'tap',ria:1,cam:'banhmi',v:80,dem:1,den:1,k:1.02},
 {ten:'Cô văn phòng',s:'#ffdfc6',h:'#5b3526',c:'#2f9a8e',p:'#2f5f66',a:'#fff',toc:'bui',ao:'vest',cam:'cafe',kinh:1,v:92,dem:1,k:1.02},
 {ten:'Anh dắt chó',s:'#e9b88c',h:'#2f2a30',c:'#f29a4a',p:'#5b6b57',a:'#ffd9a0',toc:'xoan',ao:'soc',cho:1,v:76,dem:1,den:1,k:1.03},
 {ten:'Hoạ sĩ',s:'#ffe4d0',h:'#a3563a',c:'#6a8fd0',p:'#4d4668',a:'#d9483f',toc:'dai',mu:'noi',ao:'soc',cam:'tranh',v:72,k:1},
 {ten:'Bác đưa thư',s:'#efc094',h:'#5a4030',c:'#3f79b8',p:'#2f4f7c',a:'#ffc93c',toc:'ngan',mu:'thu',ao:'so',cam:'tui',ria:1,v:96,k:1.02}];
/** Vẽ một người, chân ở (0,0), nhìn d: 0 trước, 1 sau, 2 bên phải. f 0..1 là nhịp bước, null là đứng. */
function nguoi(g,G,d,f,{vay,nhay,cuoi}={}){
 const sw=f==null?0:sin(f*TAU),b=f==null?0:abs(sw)*2.6,S=G.s,H=G.h,ben=d===2,lung=d===1,vayD=G.ao==='dam',dai=G.ao==='dai',giay=G.cam==='cap'?'#e2574a':'#5a3d30';
 const toi='#3a254022';
 // chân
 for(const s of ben?[-1,1]:[-1,1]){const q=s*sw,cao=max(0,ben?-cos(f==null?PI/2:f*TAU)*s:q)*5,x=ben?q*9:s*7;const c=vayD?S:G.p;
  if(ben){line(g,c,dai?12:9.5,[0,-24],[x*.95,-6-cao]);if(s<0)line(g,toi,dai?12:9.5,[0,-24],[x*.95,-6-cao]);ell(g,x+2.5,-3.2-cao,7.5,4.2,giay)}
  else{rr(g,x-(dai?6:5),-25-cao*.6,dai?12:10,22,4,c);ell(g,x,-3-cao,6.6,4.2,giay)}}
 g.save();g.translate(0,-b);
 const W=ben?.76:1,X=x=>x*W;
 const tayS=(x1,y1,x2,y2)=>{const mx=(x1+x2)/2+(ben?-1.5:x1<0?-2:2),my=(y1+y2)/2+1;line(g,G.ao==='yem'||G.ao==='tap'?G.c:G.c,8.4,[x1,y1],[mx,my]);line(g,S,6.4,[mx+(x2-mx)*.5,my+(y2-my)*.5],[x2,y2])};
 // đồ sau lưng khi nhìn trước / bên
 if(G.cam==='cap'&&!lung){if(ben)rr(g,-21,-55,15,29,7,G.a);else{rr(g,-19,-55,38,28,8,G.a)}}
 // tóc dài phía sau
 const tocSau=()=>{if(G.toc==='dai'){if(ben)rr(g,-22,-86,25,48,11,H);else rr(g,-22,-86,44,lung?44:44,14,H)}if(G.toc==='haibim'&&!lung){if(ben)ell(g,-21,-68+sw,6.5,12,H,.35);else for(const s of[-1,1])ell(g,s*26,-68+s*sw,6.5,12,H,-s*.35)}};
 if(!lung)tocSau();
 // tay xa (chỉ khi nhìn bên)
 if(ben){line(g,G.c,8,[1,-50],[1-sw*7,-40]);line(g,S,6.4,[1-sw*8,-37],[1-sw*11,-32]);line(g,toi,8,[1,-50],[1-sw*9,-35])}
 // thân
 g.fillStyle=G.c;g.beginPath();const eo=vayD?22:dai?17:17;g.moveTo(X(-12),-55);g.quadraticCurveTo(0,-60,X(12),-55);g.lineTo(X(eo),vayD?-17:-20);g.quadraticCurveTo(0,vayD?-12:-15,X(-eo),vayD?-17:-20);g.fill();
 if(!vayD&&!dai){g.save();g.clip();g.fillStyle=G.p;g.fillRect(-20,-24,40,12);g.restore()}
 if(dai){const s1=ben?sw*4:0;if(ben){poly(g,G.c,[-11,-24],[-1,-22],[-6-s1,-7],[-16-s1,-8]);poly(g,G.c,[2,-24],[12,-24],[13+s1,-7],[3+s1,-6])}else{poly(g,G.c,[-14,-24],[14,-24],[12+sw*2,-7],[-12+sw*2,-7]);if(!lung){ell(g,-4,-14,2.6,2.6,G.a);ell(g,4,-18,2.2,2.2,G.a);ell(g,3,-11,1.8,1.8,'#ffd45e')}}rr(g,X(-7),-59,X(14),5,2,G.c)}
 if(G.ao==='yem'){rr(g,X(-13),-42,X(26),25,5,G.p);if(!ben)for(const s of[-1,1]){line(g,G.p,4.5,[s*8,-55],[s*9,-40]);if(!lung)ell(g,s*9,-39,1.9,1.9,'#ffd23c')}else line(g,G.p,4.5,[1,-56],[3,-40]);if(!ben&&!lung)rr(g,-6,-34,12,9,2,'#3f639b')}
 if(G.ao==='tap'){if(ben)rr(g,1,-46,13,31,4,G.a);else if(!lung){rr(g,-11,-48,22,33,5,G.a);rr(g,-6,-32,12,8,2,'#d67c46')}else{line(g,G.a,3,[-16,-31],[16,-31]);for(const s of[-1,1])ell(g,s*4.5,-31,4.5,2.8,G.a,s*.4)}}
 if(G.ao==='vest'){if(!lung&&!ben){poly(g,G.a,[-6,-57],[6,-57],[0,-40]);line(g,'#1f7a70',1.6,[0,-40],[0,-25])}else if(ben)poly(g,G.a,[5,-57],[10,-55],[9,-44])}
 if(G.ao==='soc'){g.save();g.beginPath();g.moveTo(X(-12),-55);g.lineTo(X(12),-55);g.lineTo(X(16),-24);g.lineTo(X(-16),-24);g.clip();g.fillStyle=G.a;g.globalAlpha=G.mu==='noi'?.0:.85;for(const y of[-50,-41,-32])g.fillRect(-20,y,40,4);g.globalAlpha=1;g.restore();if(G.mu==='noi'){rr(g,X(-13),-58,X(26),7,3,'#ffc93c');if(!lung)rr(g,ben?3:4,-53,6,14,2.5,'#f0b429')}}
 if(G.ao==='khan'){to(g,ben?'M-10-56Q2-61 11-55L9-39Q0-34-12-40Z':'M-14-56Q0-61 14-56L18-40Q0-30-18-40Z',G.a);if(!lung)ell(g,ben?8:0,-44,2.6,2.6,'#e8915a')}
 if(vayD){for(const[x,y]of ben?[[-6,-24],[4,-28],[8,-20],[-2,-38]]:[[-12,-23],[-4,-28],[5,-22],[12,-26],[0,-40]])ell(g,x,y,2.1,2.1,'#fff');if(!lung&&!ben)poly(g,'#fff',[-7,-57],[7,-57],[0,-49])}
 if(G.ao==='so'){if(G.mu==='thu'){if(!ben&&!lung){line(g,G.a,1.6,[0,-54],[0,-28]);poly(g,'#fff',[-5,-57],[5,-57],[0,-50])}}else if(!lung){if(ben)poly(g,G.a,[7,-55],[11,-54],[9,-40]);else{poly(g,G.a,[-3,-56],[3,-56],[4,-42],[0,-38],[-4,-42])}}}
 // cặp, túi khi nhìn sau
 if(G.cam==='cap'){if(lung){rr(g,-15,-57,30,34,8,G.a);rr(g,-10,-41,20,13,4,'#c4443a');rr(g,-5,-52,10,4,2,'#ffd45e')}else if(!ben)for(const s of[-1,1])line(g,'#c4443a',4,[s*10,-55],[s*11,-36])}
 if(G.cam==='tui'){line(g,'#8a5a2f',3.6,[X(-10),-56],[X(13),-31]);const x=ben?-4:lung?-24:8;rr(g,x,-36,17,16,3.5,'#a96c38');rr(g,x,-36,17,7,3.5,'#c98a4c');ell(g,x+8.5,-29,1.6,1.6,'#ffd977')}
 // tay gần và đồ cầm
 const P=(x,y)=>doCam(g,G,x,y,ben,lung);
 if(ben){const x=G.cam==='gay'?12+sw*3:2+sw*10,y=-31-abs(sw)*2;if(G.cam&&G.cam!=='gio')P(x,y);if(vay!=null){tayS(0,-51,14+vay*4,-76)}else tayS(0,-51,x,y);if(G.cam==='gio')P(x,y)}
 else{const s2=lung?-1:1;tayS(-13,-51,-20-sw*1.5,-31-max(0,-sw)*3);const hx=(20-sw*1.5)*s2,hy=-31-max(0,sw)*3;
  if(lung){if(vay==null)tayS(13,-51,20-sw*1.5,-31-max(0,sw)*3);else tayS(13,-51,27+vay*3,-80);P(G.cam==='gay'?-22:-20,-31)}
  else if(vay!=null){P(-20,-31);tayS(13,-51,26+vay*4,-79)}else{const sau=G.cam==='gio'||G.cam==='cafe';if(G.cam&&!sau)P(hx,hy);tayS(13,-51,hx,hy);if(sau)P(hx+(G.cam==='cafe'?3:0),hy)}}
 if(lung)tocSau();
 dau(g,G,d,nhay,cuoi,sw);g.restore()}
function doCam(g,G,x,y,ben,lung){const k=G.cam;
 if(k==='gio'){line(g,'#a9713a',2.4,[x-10,y+8],[x-7,y-1],[x+7,y-1],[x+10,y+8]);if(G.rau){for(const[a,c]of[[-6,'#5fb04e'],[0,'#f08a3c'],[6,'#e8594a']])ell(g,x+a,y+7,4.6,4.8,c);line(g,'#4f9a42',2,[x,y+4],[x-2,y-1])}to(g,`M${x-12} ${y+8}H${x+12}L${x+9} ${y+20}H${x-9}Z`,'#d59a55');line(g,'#b67c3c',1.8,[x-10,y+13],[x+10,y+13])}
 else if(k==='hoa'){for(const[a,b,c]of[[-5,-10,'#ffc93c'],[4,-12,'#fff'],[0,-6,'#f7a6bd'],[7,-5,'#ffc93c']]){line(g,'#4f9a42',1.8,[x,y+4],[x+a,y+b]);ell(g,x+a,y+b,4,4,c);ell(g,x+a,y+b,1.4,1.4,'#e8915a')}poly(g,'#fff1d8',[x-6,y-2],[x+7,y-2],[x+1,y+10])}
 else if(k==='gay'){line(g,'#8a5a2f',3.4,[x+3,-1],[x+3,y-3]);g.strokeStyle='#8a5a2f';g.lineWidth=3.4;g.beginPath();g.arc(x-1,y-4,4,PI,TAU);g.stroke()}
 else if(k==='banhmi'){g.save();g.translate(x,y);g.rotate(ben?.35:.3*(lung?-1:1));rr(g,-7,-16,14,26,3,'#f7e6c4');for(const a of[-3.5,3.5]){rr(g,a-3.2,-29,6.4,20,3.2,'#d99648');for(let i=0;i<3;i++)line(g,'#f3c883',1.4,[a-1.5,-25+i*5],[a+1.5,-23+i*5])}rr(g,-7,-12,14,22,3,'#fff1d8');g.restore()}
 else if(k==='cafe'){rr(g,x-4,y-10,9,13,2,'#fff');rr(g,x-4,y-6,9,5,0,'#b9782f');rr(g,x-5,y-12,11,3.4,1.5,'#6b4630')}
 else if(k==='tranh'){g.save();g.translate(x,y+2);g.rotate(.08);rr(g,-13,-10,26,21,2.5,'#a9713a');rr(g,-10.5,-7.5,21,16,1,'#bfe6f0');ell(g,-4,-2,3,3,'#ffc93c');poly(g,'#6fb85a',[-10.5,8.5],[-10.5,4],[-3,1],[4,5],[10.5,2],[10.5,8.5]);g.restore()}}
function dau(g,G,d,nhay,cuoi,sw){const S=G.s,H=G.h,ben=d===2,lung=d===1,den='#3b2219';g.save();g.translate(0,-79);
 if(G.toc==='bui'){ell(g,ben?-15:0,ben?-19:-25,10,9,H);ell(g,ben?-17:-2,ben?-22:-28,4,2.6,'#ffffff30')}
 if(G.toc==='xoan')for(let i=0;i<9;i++){const a=PI*.92+i/8*PI*1.16;ell(g,cos(a)*20,sin(a)*18-4,8.5,8.5,H)}
 ell(g,0,-2,25,23,H);
 if(lung){ell(g,0,1,23.5,21,H);if(G.toc==='haibim'){line(g,'#ffffff44',1.6,[0,-24],[0,18]);for(const s of[-1,1])ell(g,s*26,11+s*sw,6.5,12,H,-s*.35)}if(G.toc!=='dai')rr(g,-7,16,14,7,3,S);if(G.toc==='dai')line(g,'#ffffff22',5,[-9,-12],[-10,20])}
 else if(ben){ell(g,4.5,2.5,19.5,18.5,S);ell(g,23,5,2.6,2.4,S);
  // mái và tóc bên
  to(g,'M-22 6Q-26-25 2-26Q22-25 23-7Q15-7 10-13Q6-5-1-5Q0 7-6 14Q-18 15-22 6Z',H);ell(g,-3.5,5,4.2,5.4,S);ell(g,-3.2,5.4,2,3,'#d98a6a66');
  if(nhay)line(g,den,2.2,[11,4],[17,4]);else if(cuoi){g.strokeStyle=den;g.lineWidth=2.3;g.lineCap='round';g.beginPath();g.arc(14,5,3.4,3.5,5.9);g.stroke()}else{ell(g,14,3.5,2.9,4.6,den);ell(g,14.8,1.7,1.2,1.4,'#fff')}
  ell(g,9.5,10,4,2.4,'#ff8f8f80');if(cuoi)nua(g,17,10.5,3.6,4,'#a8453a',true);else{g.strokeStyle='#8a3a2e';g.lineWidth=1.9;g.lineCap='round';g.beginPath();g.arc(17,9,3,.6,2.3);g.stroke()}
  if(G.ria)ell(g,18,8.6,5.4,2.6,H,.15)}
 else{for(const s of[-1,1])ell(g,s*22.5,3,4,5.2,S);ell(g,0,2.5,22,19.5,S);
  for(const s of[-1,1]){const x=s*8.6;if(cuoi){g.strokeStyle=den;g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.arc(x,5,3.6,3.5,5.9);g.stroke()}else if(nhay)line(g,den,2.2,[x-3,4.5],[x+3,4.5]);else{ell(g,x,3.8,3.3,4.7,den);ell(g,x-1,2,1.3,1.5,'#fff')}ell(g,s*14.5,10.3,4,2.4,'#ff8f8f80')}
  if(cuoi)nua(g,0,10,5,5.4,'#a8453a',true);else{g.strokeStyle='#8a3a2e';g.lineWidth=1.9;g.lineCap='round';g.beginPath();g.arc(0,9,3.8,.4,2.7);g.stroke()}
  if(G.ria)for(const s of[-1,1])ell(g,s*4.6,8.8,5.2,2.6,H,s*-.25);
  to(g,G.toc==='bui'?'M-23 3Q-25-26 0-26Q25-26 23 3Q18-10 6-15Q-10-10-23 3Z':G.toc==='dai'?'M-23 12Q-27-26 0-26Q27-26 23 12Q19 2 17-7Q8-6 1-14Q-6-6-17-7Q-19 2-23 12Z':'M-23 2Q-25-26 0-26Q25-26 23 2Q19-8 13-9Q8-4 2-9Q-6-3-12-9Q-19-7-23 2Z',H)}
 if(G.toc==='haibim')for(const s of ben?[-1]:[-1,1]){const x=ben?-17:s*22,y=-2;for(const q of[-1,1])ell(g,x+q*5,y-2,5,3.6,G.a,q*.4);ell(g,x,y-2,2.4,2.4,'#b7302f')}
 if(G.kinh&&!lung){g.strokeStyle='#5a4a6a';g.lineWidth=1.8;for(const x of ben?[14]:[-8.6,8.6]){g.beginPath();g.ellipse(x,4,ben?5:6.6,6.6,0,0,TAU);g.stroke()}line(g,'#5a4a6a',1.7,...ben?[[9,3.5],[-2,3]]:[[-2,4],[2,4]])}
 // mũ
 if(G.mu==='rom'){ell(g,0,-12,34,9.5,'#d9a233');ell(g,0,-13.5,34,8.5,'#eebb4e');nua(g,0,-14,20,18,'#f4c964');rr(g,-20,-19,40,6,2,G.a);line(g,'#d9a233',1.3,[-9,-28],[8,-29])}
 if(G.mu==='la'){if(!ben&&!lung)for(const s of[-1,1])line(g,'#e8594a',1.8,[s*20,-8],[s*17,12],[s*7,20]);to(g,'M-36-5Q0 4 36-5L4-35Q0-38-4-35Z','#f3dfae');to(g,'M-36-5Q0 4 36-5L31-9Q0-1-31-9Z','#dcbf80');line(g,'#dcbf80',1.3,[-22,-16.500],[0,-13],[22,-16.500]);line(g,'#dcbf80',1.3,[-12,-26],[0,-24],[12,-26])}
 if(G.mu==='ket'){nua(g,0,-9,25,19,G.a);if(!lung){if(ben)rr(g,8,-13,27,6,3,'#b83c32');else rr(g,-16,-13,32,7,3.5,'#b83c32')}else{nua(g,0,-9,8,6,H);rr(g,-9,-10,18,3,1.5,'#b83c32')}ell(g,0,-28,3,2.4,'#fff')}
 if(G.mu==='banh'){for(const[a,q]of[[-11,9],[11,9],[0,11]])ell(g,a,-31,q,q*.85,'#fff');rr(g,-16,-30,32,16,4,'#fff');rr(g,-16,-18,32,4,1.5,G.a)}
 if(G.mu==='noi'){ell(g,ben?-4:-3,-20,24,10,G.a,-.12);ell(g,ben?-9:-9,-23,9,3.4,'#ffffff33',-.12);line(g,'#b7302f',3,[-3,-29],[-1,-33])}
 if(G.mu==='thu'){nua(g,0,-12,24,16,G.c);rr(g,-24,-15,48,6,3,G.p);if(!lung){if(ben)rr(g,10,-12,22,4.5,2.2,'#24395c');else{rr(g,-15,-12,30,4.5,2.2,'#24395c');rr(g,-5,-25,10,8,2,G.a)}}}
 g.restore()}

/* ---------- Chó con ---------- */
function choCon(g,f,ngoi){const sw=f==null?0:sin(f*TAU),N='#d99a5b',K='#fff1de';if(!ngoi)for(const[x,s]of[[-10,1],[-6,-1],[8,-1],[12,1]])line(g,s>0?N:'#b87d42',5,[x,-12],[x+s*sw*5,-2]);else{line(g,N,5,[10,-14],[11,-2]);ell(g,-7,-5,9,5,N)}
 line(g,N,5,[-14,-19],[-21,-27+sw*2]);g.save();if(ngoi){g.translate(1,-2);g.rotate(-.42)}ell(g,0,-17,16,9,N);ell(g,4,-13,10,5,K);g.restore();const y=ngoi?-34:-28;ell(g,15,y,11,10,N);ell(g,22,y+3.5,6.5,5,K);ell(g,27,y+1.5,2.4,2,'#3b2219');ell(g,17,y-1,1.9,2.6,'#3b2219');ell(g,8,y,4.2,8,'#a86c36',.25);rr(g,6,y+8,14,4,2,'#e8594a');if(ngoi)ell(g,23,y+9,2.2,3.4,'#f58a9a')}

/* ---------- Đồ bay ---------- */
const MAUBONG=['#e8594a','#ffc93c','#58b8d8','#f28ab0','#7cc257'];
function quaBong(g,m){ell(g,0,-16,13,15.5,m);poly(g,m,[-3.5,1.5],[3.5,1.5],[0,-3]);ell(g,-4.5,-22,3.4,5,'#ffffff80',.5)}
function xeNho(g,k,n){const kinh=n?'#ffe39a':'#c4ebf5';
 if(k===0){ell(g,0,-5,30,6,n?'#8cf0ff':'#7fe0f0');rr(g,-40,-30,80,25,12,'#ffc93c');g.fillStyle=kinh;g.beginPath();g.ellipse(2,-28,25,21,0,PI,TAU);g.fill();line(g,'#e0a01f',3,[2,-48],[2,-29]);poly(g,'#ffffff88',[10,-44],[15,-41],[11,-31],[7,-31]);rr(g,-40,-20,80,6,0,'#fff');for(let i=0;i<8;i++)rr(g,-38+i*10,-20,5,6,0,'#4a3f55');rr(g,-8,-55,20,8,3,'#e8594a');ell(g,38,-24,4,4.5,'#fff6d0');to(g,'M-38-28L-52-40Q-55-34-49-22Z','#e0a01f');ell(g,-16,-7,8,4,'#4a5f68');ell(g,18,-7,8,4,'#4a5f68')}
 else{ell(g,0,-4,24,5,n?'#8cf0ff':'#7fe0f0');rr(g,-34,-25,66,20,10,'#2f9a8e');rr(g,-34,-15,66,4,0,'#fff1d8');to(g,'M6-24Q8-44 20-42Q32-38 32-20H6Z',kinh);rr(g,-32,-45,34,22,3,'#f2a7bd');rr(g,-18,-45,6,22,0,'#fff');for(const s of[-1,1])ell(g,-15+s*6,-48,6,4,'#e8594a',s*.45);ell(g,32,-18,3.6,4,'#fff6d0');ell(g,-14,-6,7,3.6,'#3f5560');ell(g,16,-6,7,3.6,'#3f5560')}}
function khiCau(g){const M=['#e8594a','#fff1d8','#ffc93c','#fff1d8','#e8594a'];for(const s of[-1,1])line(g,'#8a6248',2,[s*22,-62],[s*12,-24]);g.save();const p=new Path2D('M0-190C46-190 66-156 62-124C58-96 34-78 24-58H-24C-34-78-58-96-62-124C-66-156-46-190 0-190Z');g.clip(p);g.fillStyle='#e8594a';g.fill(p);for(const[r,c]of[[46,M[1]],[27,M[2]],[9,M[1]]]){g.fillStyle=c;g.beginPath();g.ellipse(0,-124,r,72,0,0,TAU);g.fill()}g.fillStyle='#2f9a8e';g.fillRect(-70,-104,140,9);g.fillStyle='#4a3a5a1f';g.beginPath();g.ellipse(46,-112,34,90,0,0,TAU);g.fill();g.restore();ell(g,-32,-152,8,17,'#ffffff66',.5);rr(g,-25,-62,50,6,3,'#c0453a');rr(g,-15,-26,30,24,5,'#b9782f');rr(g,-17,-28,34,6,3,'#d99f5a');line(g,'#96602a',1.6,[-14,-14],[14,-14])}
function may(g,k,n){const c=n?'#8d86bd':'#f4fbff',t=n?'#7771a8':'#d8edf7',B=[[[-60,0,34],[-22,-18,44],[26,-12,40],[64,2,28]],[[-44,2,28],[-6,-12,38],[38,0,30]],[[-80,4,26],[-44,-12,38],[4,-24,46],[50,-8,38],[86,5,24]]][k];for(const[x,y,r]of B)ell(g,x,y+7,r,r*.66,t);for(const[x,y,r]of B)ell(g,x,y,r,r*.66,c)}
function boCau(g,k){const X='#a9b3c8',D='#7f8aa6',T='#e9edf5';if(k<2){for(const x of[-1,3])line(g,'#e8915a',1.6,[x,-4],[x+1,0]);poly(g,D,[-16,-9],[-6,-13],[-6,-6]);ell(g,0,-9,10,6.4,X,-.15);ell(g,-3,-10,7,4,D,-.1);if(k){ell(g,11,-7,4.6,4.4,X);poly(g,'#f0a43c',[14,-6],[17,-2],[12,-4]);ell(g,12,-8,1,1,'#2b2430');ell(g,8,-9,3.4,3.6,'#6fae9f')}else{ell(g,9,-17,4.8,4.6,X);poly(g,'#f0a43c',[13,-18],[18,-16],[13,-15]);ell(g,10.5,-18,1,1,'#2b2430');ell(g,7,-13,3.4,3.6,'#6fae9f')}}
 else{poly(g,D,[-17,-10],[-6,-13],[-6,-8]);ell(g,0,-10,10,5,X);ell(g,10,-12,4.4,4.2,X);poly(g,'#f0a43c',[13,-13],[18,-11],[13,-10]);const u=[-1,-.35,.65][k-2];poly(g,T,[-6,-12],[5,-12],[-4,-12+u*18]);poly(g,D,[-6,-12],[-1,-12],[-7,-12+u*18])}}

/* ---------- Kho hình đã vẽ sẵn ---------- */
const KHO=new Map(),TOI='#1a2058';
function hinh(k,l,t,w,h,q,toi,f){let o=KHO.get(k);if(o){return o}const e=document.createElement('canvas');e.width=Math.ceil(w*q);e.height=Math.ceil(h*q);const g=e.getContext('2d');g.scale(q,q);g.translate(-l,-t);f(g);if(toi){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=toi;g.fillStyle=TOI;g.fillRect(0,0,e.width,e.height)}
 o={e,l,t,w,h};KHO.set(k,o);if(KHO.size>190)KHO.delete(KHO.keys().next().value);return o}
const dan=(g,o,x,y,s=1,sy=s)=>g.drawImage(o.e,x+o.l*s,y+o.t*sy,o.w*s,o.h*sy);
const quang=(m,k)=>hinh('q'+k,-64,-64,128,128,.5,0,g=>{const q=g.createRadialGradient(0,0,2,0,0,64);q.addColorStop(0,m+'b0');q.addColorStop(.35,m+'50');q.addColorStop(1,m+'00');g.fillStyle=q;g.fillRect(-64,-64,128,128)});

/* ---------- Lời nói ---------- */
const LOI={quan:['Thơm quá đi mất!','Hôm nay ăn món gì nhỉ?','Quán này ngon lắm!'],mall:['Ngắm đồ mới chút nào','Cái ghế kia xinh ghê!'],cho:['Rau hôm nay tươi quá!','Mua thêm ít cà rốt nào'],sap:['Cà rốt giòn ngọt đây rồi!','Các bé bán hàng dễ thương ghê'],xe:['Hôm nay có món gì lạ?'],casino:['Toà nhà này sang ghê!','Đồng chip trên nóc to thật','Nghe nói tối mới mở cửa','Mình đứng ngắm thôi nha','Thảm đỏ đẹp quá!'],ben:['Xe bay sắp tới chưa nhỉ?','Đi xe bay thích lắm!'],thap:['Ôi, mấy giờ rồi ta?'],ho:['Vịt con kìa!','Gió hồ mát ghê'],vuon:['Hoa nở đẹp quá!','Thơm mùi hoa ghê'],san:['Muốn chơi xích đu quá!'],
 sap_mo:['Tiệm này sắp mở rồi!','Mong tới ngày mở ghê'],
 ngay:['Trời hôm nay đẹp ghê!','La la la...','Đi dạo một vòng nào','Chào bạn nha!','Phố mình vui thật','Mây trắng xinh quá'],dem:['Đêm nay mát ghê','Nhiều sao quá!','Đèn phố đẹp ghê','Về nhà thôi nào','Đi dạo tối thích thật'],
 chao:[['Chào bạn nha!','A, chào bạn!'],['Đi đâu đó?','Mình đi dạo thôi!'],['Ăn cơm chưa?','Mình ăn rồi nè!'],['Hôm nay vui ghê!','Ừ, vui thật!'],['Áo đẹp quá!','Hihi, cảm ơn nha!']]};

/** Dựng phần sống động. duoc(x,y): chỗ đi được. hat: số gieo ngẫu nhiên (để thử cho giống nhau). */
export function taoSong(BC,duoc,hat=(Date.now()&65535)){
 let sd=hat*7919+13|0;const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},rd=(a,b)=>a+R()*(b-a),chonN=L=>L[floor(R()*L.length)];
 const T=BC.tam,O=20,LX=Math.ceil(BC.w/O),LY=Math.ceil(BC.h/O),N=LX*LY,rong=new Uint8Array(N),duong=new Uint8Array(N);
 const e2=(x,y,e)=>hypot((x-T.x)/e.rx,(y-T.y)/e.ry),ganD=(x,y,d)=>{const a=d.x2-d.x1,b=d.y2-d.y1,t=kep(((x-d.x1)*a+(y-d.y1)*b)/(a*a+b*b||1),0,1);return hypot(x-d.x1-a*t,y-d.y1-b*t)};
 // vùng đi: mọi điểm quanh ô đều phải đi được; đường: chỉ phố, lối tròn, các nhánh
 const vr=(BC.vongRong||44)/2+16,P=BC.pho,laDuong=(x,y)=>{const l=e2(x,y,BC.loi);if(l<.97&&e2(x,y,BC.vong)>1+vr/BC.vong.rx)return true;if(P&&(P.ngoai&&P.trong?e2(x,y,P.ngoai)<.985&&e2(x,y,P.trong)>1.012:abs(e2(x,y,P)-1)*P.rx<P.w/2-14))return true;if(BC.cau.some(d=>ganD(x,y,d)<d.w/2-6))return true;return BC.nha.some(n=>n.cua&&hypot(x-n.cua.x,(y-n.cua.y)*1.6)<64)};
 // các ô cạnh nhau dùng chung điểm thử nên nhớ lại, đỡ gọi duoc nhiều lần
 const LD=LX*2+2,nho=new Int8Array(LD*(LY*2+2)),D=(x,y)=>{const k=y/10*LD+x/10;return(nho[k]||=duoc(x,y)?1:-1)>0};
 for(let j=0;j<LY;j++)for(let i=0;i<LX;i++){const x=i*O+10,y=j*O+10,k=j*LX+i;if(e2(x,y,BC.dao)<1&&D(x,y)&&D(x-10,y)&&D(x+10,y)&&D(x,y-10)&&D(x,y+10)&&D(x-10,y-10)&&D(x+10,y-10)&&D(x-10,y+10)&&D(x+10,y+10)){rong[k]=1;if(laDuong(x,y))duong[k]=1}}
 // ô sát mép thì thử dày hơn (5 một điểm), hỏng chỗ nào thì bỏ cả ô
 {const mep=[];for(let k=LX;k<N-LX;k++)if(rong[k]&&!(rong[k-1]&&rong[k+1]&&rong[k-LX]&&rong[k+LX]&&rong[k-LX-1]&&rong[k-LX+1]&&rong[k+LX-1]&&rong[k+LX+1]))mep.push(k);for(const k of mep){const x=k%LX*O,y=(k/LX|0)*O;for(let u=0;u<25;u++)if(!duoc(x+u%5*5,y+(u/5|0)*5)){rong[k]=duong[k]=0;break}}}
 const oT=(x,y)=>kep(y/O|0,0,LY-1)*LX+kep(x/O|0,0,LX-1);
 const thong=(L,a,b,x,y)=>{const n=Math.ceil(hypot(x-a,y-b)/3)||1;for(let i=0;i<=n;i++)if(!L[oT(a+(x-a)*i/n,b+(y-b)*i/n)])return false;return true};
 const gan=(L,x,y,xa)=>{let b=null,d=xa*xa;const c=Math.ceil(xa/O),I=x/O|0,J=y/O|0;for(let j=max(0,J-c);j<=min(LY-1,J+c);j++)for(let i=max(0,I-c);i<=min(LX-1,I+c);i++)if(L[j*LX+i]){const q=(i*O+10-x)**2+(j*O+10-y)**2;if(q<d){d=q;b={x:i*O+10,y:j*O+10}}}return b};
 // các nút: phố vòng, lối tròn, hai đầu và giữa nhánh, cửa nhà, bờ chỗ chơi
 const V=[],them=(x,y,o,L=duong,xa=70)=>{const p=L[oT(x,y)]?{x,y}:gan(L,x,y,xa);if(!p)return null;const c=V.find(v=>hypot(v.x-p.x,v.y-p.y)<26);if(c&&!o)return c;const v={...p,ke:[],...o};V.push(v);return v};
 if(P)for(let i=0;i<40;i++){const a=i/40*TAU;them(T.x+cos(a)*P.rx,T.y+sin(a)*P.ry,{vong:2,a})}
 {const m=(BC.loi.rx+BC.vong.rx+vr)/2,n=(BC.loi.ry+BC.vong.ry+vr*.54)/2;for(let i=0;i<20;i++){const a=i/20*TAU;them(T.x+cos(a)*m,T.y+sin(a)*n,{vong:1,a})}}
 for(const d of BC.cau)for(const q of[0,.25,.5,.75,1])them(d.x1+(d.x2-d.x1)*q,d.y1+(d.y2-d.y1)*q);
 for(const n of BC.nha)if(n.cua)them(n.cua.x,n.cua.y,{cua:n.id,vao:n.mo!==false&&/^(quan|mall|cho|lo\d)$/.test(n.id),mo:n.mo!==false,nx:n.x,ny:n.y});
 for(const h of BC.cho||[]){let b=null,d=1e9;for(let i=0;i<24;i++){const a=i/24*TAU,p=gan(duong,h.x+cos(a)*(h.rx+30),h.y+sin(a)*(h.ry+24),90);if(p){const q=abs(p.x-h.x)+abs(p.y-h.y)-(p.y>h.y?60:0);if(q<d){d=q;b=p}}}if(b)them(b.x,b.y,{cua:h.id,mo:true,nx:h.x,ny:h.y})}
 const noi=(a,b,q=[])=>{const d=hypot(a.x-b.x,a.y-b.y);a.ke.push({v:b,d,q});b.ke.push({v:a,d,q:[...q].reverse()})};
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],b=V[j],d=hypot(a.x-b.x,a.y-b.y);if(d<340&&thong(duong,a.x,a.y,b.x,b.y))noi(a,b)}
 // cụm nào rời thì tìm đường trên cỏ nối vào cụm lớn nhất; không nối được thì bỏ
 const cum=()=>{const C=[],m=new Map();for(const v of V)if(!m.has(v)){const c=[v];m.set(v,1);for(const x of c)for(const k of x.ke)if(!m.has(k.v)){m.set(k.v,1);c.push(k.v)}C.push(c)}return C.sort((a,b)=>b.length-a.length)};
 const doTim=(a,D)=>{const s=oT(a.x,a.y),tu=new Int32Array(N).fill(-1),Q=[s];tu[s]=s;const M=new Map(D.map(v=>[oT(v.x,v.y),v]));for(let i=0;i<Q.length;i++){const k=Q[i];if(M.has(k)){const L=[];for(let z=k;z!==s;z=tu[z])L.unshift({x:z%LX*O+10,y:(z/LX|0)*O+10});const v=M.get(k);L.push(v);const q=[];let p=a,u=0;while(u<L.length){let w=L.length-1;while(w>u&&!thong(rong,p.x,p.y,L[w].x,L[w].y))w--;q.push(p=L[w]);u=w+1}q.pop();return{v,q}}const X=k%LX;for(const[z,ok]of[[k-1,X>0],[k+1,X<LX-1],[k-LX,k>=LX],[k+LX,k<N-LX]])if(ok&&rong[z]&&tu[z]<0){tu[z]=k;Q.push(z)}}return null};
 const bo=new Set();for(let l=0;l<40;l++){const C=cum().filter(c=>!bo.has(c[0]));if(C.length<2)break;const c=C[1],r=doTim(c[0],C[0]);if(r)noi(c[0],r.v,r.q);else c.forEach(v=>bo.add(v))}
 const DS=cum()[0]||[];DS.forEach((v,i)=>v.i=i);const CUA=DS.filter(v=>v.cua),VONG=DS.filter(v=>v.vong);
 function duongDi(a,b){const D=new Float64Array(DS.length).fill(1e9),tu=[],x=new Uint8Array(DS.length);D[a.i]=0;for(;;){let k=-1,d=1e9;for(let i=0;i<D.length;i++)if(!x[i]&&D[i]<d){d=D[i];k=i}if(k<0||k===b.i)break;x[k]=1;for(const e of DS[k].ke){const q=d+e.d;if(q<D[e.v.i]-1e-6){D[e.v.i]=q;tu[e.v.i]={k,e}}}}const L=[];for(let k=b.i;k!==a.i;){const r=tu[k];if(!r)return[];L.unshift(...r.e.q,DS[k]);k=r.k}return L}

 let n0=0,nd=0,gio=0,noiCuoi=-9,daVe=false;
 const NG=DAN.map((G,i)=>({G,i,x:0,y:0,nut:null,L:[],d:0,trai:false,buoc:R(),tr:'di',cho:0,mo:1,an:false,loi:null,vay:0,cd:rd(2,9),lech:[rd(-1,1),rd(-1,1)],chieu:R()<.5?1:-1,vet:[],ket:0,nhap:R()*9}));
 /** Đi tiếp tới điểm p, lệch riêng từng người nhưng luôn thông đường tới cả p lẫn điểm sau. */
 const nhamToi=(s,p,q)=>{for(const k of[1,.5]){const x=p.x+s.lech[0]*32*k,y=p.y+s.lech[1]*20*k;if(thong(duong,s.x,s.y,x,y)&&thong(duong,x,y,p.x,p.y)&&(!q||thong(duong,x,y,q.x,q.y)))return{x,y}}return{x:p.x,y:p.y}};
 const ban=v=>NG.some(s=>s.dich===v&&!s.an);
 function chonDich(s){let v=null;const cu=s.nut;if(s.veNha){const L=CUA.filter(c=>c.vao);v=L.sort((a,b)=>hypot(a.x-s.x,a.y-s.y)-hypot(b.x-s.x,b.y-s.y))[0]||null}
  if(!v&&R()<.42){const L=CUA.filter(c=>c!==cu&&c.cua!=='thap'&&!ban(c)&&hypot(c.x-s.x,c.y-s.y)<1100);if(L.length)v=chonN(L)}
  if(!v&&VONG.length){const g0=cu.a??Math.atan2((s.y-T.y)/.54,s.x-T.x),g1=g0+s.chieu*rd(.5,1.5),u=cu.vong||(R()<.6?2:1);let d=9;for(const c of VONG)if(c!==cu&&(c.vong===u||!P)&&!ban(c)){let q=abs(((c.a-g1)%TAU+TAU*1.5)%TAU-PI);if(q<d){d=q;v=c}}if(R()<.12)s.chieu*=-1}
  v??=chonN(DS);s.dich=v;s.L=duongDi(cu,v);s.tr='di';s.ket=0;s.m=null;if(s.L.length&&!thong(rong,s.x,s.y,s.L[0].x,s.L[0].y))s.L.unshift(cu);/* đang đứng lệch: về đúng nút rồi mới đi */if(!s.L.length){s.tr='nghi';s.cho=1}}
 const huong=(s,a,b)=>{if(abs(a)>abs(b)*.9){s.d=2;s.trai=a<0}else s.d=b<0?1:0};
 const noiLoi=(s,c,tre=0,lau=3)=>{s.loi={c,t:-tre,lau}};
 function toiNoi(s){s.nut=s.dich;const v=s.dich;s.ghe=v;if(v.cua){huong(s,v.nx-s.x,(v.ny-40-s.y)*1.5);if(v.vao&&(s.veNha||!s.G.cho&&!(s.G.cam==='bong')&&R()<.45)){s.tr='vao';s.cho=.5;return}s.tr='ngam';s.cho=rd(3.5,7);s.quay=s.cho-1.8;if(R()<.6&&gio-noiCuoi>3){noiCuoi=gio;noiLoi(s,chonN(LOI[v.mo?v.cua:'sap_mo']||LOI[nd>.5?'dem':'ngay']),.5)}}
  else{if(R()<.5){chonDich(s);return}s.tr='ngam';s.cho=rd(2,4.5);s.quay=s.cho;if(R()<.55){s.vay=1.8;if(gio-noiCuoi>3){noiCuoi=gio;noiLoi(s,chonN(LOI[nd>.5?'dem':'ngay']),.2,2.6)}}}}
 function dungLen(s,v){s.nut=v;s.x=v.x;s.y=v.y;s.vet=[];s.m=null}
 if(DS.length){const B=BC.vao||T,xa=[...VONG,...CUA].sort((a,b)=>hypot(a.x-B.x,a.y-B.y)-hypot(b.x-B.x,b.y-B.y)),D=[];for(const s of NG){const L=(s.i%3===1?xa.slice(2,14):xa).filter(v=>!D.some(u=>hypot(u.x-v.x,u.y-v.y)<150)),v=chonN(L.length?L:xa);D.push(v);dungLen(s,v);chonDich(s)}}else NG.length=0;

 function buocNg(s,dt){s.cd-=dt;if(s.loi){s.loi.t+=dt;if(s.loi.t>s.loi.lau)s.loi=null}if(s.vay>0)s.vay-=dt;
  const dem=nd>.5,phaiVe=dem&&!s.G.dem;s.veNha=phaiVe;
  if(s.tr==='trong'){s.cho-=dt;if(s.cho<=0&&!phaiVe){s.tr='ra';s.an=false;s.mo=0}return}
  if(s.tr==='ra'){s.mo=min(1,s.mo+dt*2.5);s.d=0;if(s.mo>=1)chonDich(s);return}
  if(s.tr==='vao'){s.cho-=dt;if(s.cho<=0){s.mo=max(0,s.mo-dt*2.5);if(!s.mo){s.an=true;s.tr='trong';s.cho=rd(5,14);s.loi=null}}return}
  if(s.tr==='ngam'){s.cho-=dt;if(s.cho<s.quay&&s.d===1&&s.ghe){s.d=0;if(R()<.4)s.vay=1.5}if(s.cho<=0)chonDich(s);return}
  if(s.tr==='chao'||s.tr==='nghi'){s.cho-=dt;if(s.cho<=0){if(s.tr==='nghi')chonDich(s);else s.tr='di'}return}
  // đi
  if(!s.L.length){toiNoi(s);return}s.m??=nhamToi(s,s.L[0],s.L[1]);const a=s.m.x-s.x,b=s.m.y-s.y,d=hypot(a,b),v=s.G.v*dt*(1-.22*abs(b)/(d||1))*(NG.some(o=>o!==s&&!o.an&&o.tr==='di'&&o.m&&abs(o.x-s.x)<56&&abs(o.y-s.y)<26&&a*(o.x-s.x)+b*(o.y-s.y)>0&&a*(o.m.x-o.x)+b*(o.m.y-o.y)>0)?.4:1);/* sát người đi trước cùng chiều thì chậm lại */
  if(d<=v+.5){s.x=s.m.x;s.y=s.m.y;const c=s.L.shift();if(c.ke)s.nut=c;s.m=null;s.ket=0}else{s.x+=a/d*v;s.y+=b/d*v;const h=s.d,tr=s.trai;s.doi=(s.doi||0)-dt;if(s.doi<=0||(h===2&&(a<0)!==tr)){huong(s,a,b);if(s.d!==h||s.trai!==tr)s.doi=.35}s.buoc=(s.buoc+v/46)%1;s.ket+=dt;if(s.ket>14){dungLen(s,s.nut);chonDich(s)}}
  if(s.G.cho){const u=s.vet,z=u[u.length-1];if(!z||hypot(z[0]-s.x,z[1]-s.y)>5){u.push([s.x,s.y]);if(u.length>11)u.shift()}}}
 function gapNhau(){for(let i=0;i<NG.length;i++)for(let j=i+1;j<NG.length;j++){const a=NG[i],b=NG[j];if(a.an||b.an||a.tr!=='di'||b.tr!=='di'||a.cd>0||b.cd>0)continue;const x=abs(a.x-b.x),y=abs(a.y-b.y);if(x>54&&x<110&&y<34){if(gio-noiCuoi<3.5||R()<.35){a.cd=b.cd=5;continue}noiCuoi=gio+1.5;const L=chonN(LOI.chao);a.d=b.d=2;a.trai=b.x<a.x;b.trai=!a.trai;a.tr=b.tr='chao';a.cho=b.cho=4.6;a.cd=b.cd=rd(18,32);a.vay=1.5;noiLoi(a,L[0],.1,2);noiLoi(b,L[1],2.2,2.2);b.vayTre=2.2;return}}}

 /* bồ câu: một đàn mổ thóc trên phố, có người tới gần thì bay sang chỗ khác */
 const cu={L:[],tr:'dau',cho:12,x:0,y:0},choCu=()=>{for(let i=0;i<30;i++){const v=chonN(VONG.length?VONG:DS);if(!v)return null;if(!NG.some(s=>!s.an&&hypot(s.x-v.x,s.y-v.y)<190)&&hypot(v.x-cu.x,v.y-cu.y)>260)return v}return null};
 {const v=choCu();if(v){cu.x=v.x;cu.y=v.y}for(let i=0;i<5;i++){let x=cu.x,y=cu.y;for(let k=0;k<12;k++){const a=cu.x+rd(-58,58),b=cu.y+rd(-24,24);if(rong[oT(a,b)]){x=a;y=b;break}}cu.L.push({x,y,h:0,x0:x,y0:y,x1:x,y1:y,p:R()*9,q:0,trai:R()<.5,tre:i*.09})}}
 function buocCu(dt,me){if(!DS.length)return;cu.cho-=dt;if(cu.tr==='dau'){const dong=cu.cho<0||NG.some(s=>!s.an&&hypot(s.x-cu.x,(s.y-cu.y)*1.5)<96)||me&&hypot(me.x-cu.x,(me.y-cu.y)*1.5)<130;if(dong){const v=choCu();if(!v){cu.cho=3;return}cu.x=v.x;cu.y=v.y;cu.tr='bay';cu.t=0;for(const c of cu.L){c.x0=c.x;c.y0=c.y;let x=v.x,y=v.y;for(let k=0;k<12;k++){const a=v.x+rd(-58,58),b=v.y+rd(-24,24);if(rong[oT(a,b)]){x=a;y=b;break}}c.x1=x;c.y1=y;c.trai=x<c.x;c.lau=max(1.6,hypot(x-c.x,y-c.y)/330)}}}
  else{cu.t+=dt;let xong=true;for(const c of cu.L){const q=kep((cu.t-c.tre)/c.lau,0,1),m=q*q*(3-2*q);c.x=c.x0+(c.x1-c.x0)*m;c.y=c.y0+(c.y1-c.y0)*m;c.h=sin(q*PI)*190;c.q=q;if(q<1)xong=false}if(xong){cu.tr='dau';cu.cho=rd(14,30)}}}
 /* đồ bay trên trời */
 const bongs=[],xeN=[{k:0,a:rd(0,TAU),r:.86,cao:165,v:120,q:1},{k:1,a:rd(0,TAU),r:.62,cao:185,v:95,q:-1}],khi={a:-.9},mays=[0,1,2,3,4,5,6,7].map(i=>({a:i/8*TAU+rd(-.25,.25),r:rd(1.13,1.3),k:i%3,s:rd(.9,1.5),v:rd(.004,.008)*(i%2?1:.7)})),bm=[0,1].map(i=>({x:R()*BC.w,y:BC.h*(.35+i*.35),s:1.9+i*.5})),dan2={x:-1e4,y:0,t:rd(5,12),q:1},dd=[];let hBong=3;
 {const L=(BC.cho||[]).filter(h=>h.id!=='san');for(let i=0;i<12;i++){const h=L.length?L[i%L.length]:null,a=R()*TAU;dd.push(h?{x:h.x+cos(a)*h.rx*.9,y:h.y+sin(a)*h.ry*.9,p:R()*9}:{x:T.x+cos(a)*BC.dao.rx*.86,y:T.y+sin(a)*BC.dao.ry*.86,p:R()*9})}}
 const viXe=x=>({x:T.x+cos(x.a)*BC.dao.rx*x.r,y:T.y+sin(x.a)*BC.dao.ry*x.r});
 function buocTroi(dt){for(const x of xeN){const dx=sin(x.a)*BC.dao.rx*x.r,dy=cos(x.a)*BC.dao.ry*x.r;x.a+=x.q*x.v*dt/hypot(dx,dy);x.trai=-dx*x.q<0;x.t=(x.t??(x.trai?-1:1));x.t+=((x.trai?-1:1)-x.t)*min(1,dt*3)}
  khi.a-=dt*.012;for(const m of mays)m.a+=m.v*dt;for(const b of bm){b.x+=dt*16;if(b.x>BC.w+400)b.x=-400}
  hBong-=dt;if(hBong<0&&bongs.length<3){hBong=rd(9,17);const v=chonN(DS);if(v&&nd<.6)bongs.push({x:v.x,y:v.y-60,t:0,m:floor(R()*5),p:R()*9})}for(let i=bongs.length-1;i>=0;i--){const b=bongs[i];b.t+=dt;b.y-=dt*(34+min(b.t,4)*5);b.x+=dt*(8+sin(b.t*.9+b.p)*14);if(b.t>17)bongs.splice(i,1)}
  dan2.t-=dt;if(dan2.t<0&&nd<.6){if(dan2.x<-900||dan2.x>BC.w+900){dan2.q=R()<.5?1:-1;dan2.x=dan2.q>0?-200:BC.w+200;dan2.y=rd(.18,.75)*BC.h;dan2.t=rd(38,55)}else dan2.t=2}if(dan2.x>-2e3&&dan2.x<BC.w+2e3)dan2.x+=dan2.q*dt*150}
 /** Một nhịp. tt.n: độ đêm (không đưa thì lấy từ lần vẽ trước), tt.me: người chơi. */
 function buoc(dt,tt={}){dt=min(dt,.1);if(!(dt>0))return;if(tt.n!=null)n0=tt.n;gio+=dt;const nhay=abs(n0-nd)>.5;nd=n0;
  if(nhay)for(const s of NG)if(!s.G.dem){if(nd>.5){s.an=true;s.tr='trong';s.cho=rd(1,4);s.loi=null}else{const v=chonN(VONG.length?VONG:DS);s.an=false;s.mo=1;dungLen(s,v);chonDich(s)}}
  for(const s of NG){if(s.vayTre>0&&(s.vayTre-=dt)<=0)s.vay=1.5;buocNg(s,dt)}gapNhau();buocCu(dt,tt.me);buocTroi(dt)}

 /* ---------- Vẽ ---------- */
 const trongK=(K,x,y,r)=>x>K.x-r&&x<K.x+K.w+r&&y>K.y-r*.4&&y<K.y+K.h+r;
 function veNguoi(g,s,n,t){const G=s.G,dem=n>.5,di=s.tr==='di'&&t!==0,noi=s.loi&&s.loi.t>0;let k,f=null,o={};
  if(di){const i=floor(s.buoc*8)%8;f=i/8;k='w'+i}else if(s.vay>0&&s.d!==1){const i=floor(t*6)%2;o={vay:i?1:-1,cuoi:true};k='v'+i}else if(noi){k='c';o={cuoi:floor(t*3+s.i)%3>0};if(!o.cuoi)k='s'}else if((t+s.nhap)%3.6<.13){k='b';o={nhay:true}}else k='s';
  const h=hinh(`n${s.i}${s.d}${k}${dem?1:0}`,-50,-124,100,132,1.5,dem?.08:0,g=>nguoi(g,G,s.d,f,o));
  g.save();if(s.mo<1)g.globalAlpha*=s.mo;g.translate(s.x,s.y);ell(g,0,0,21*G.k,6.5*G.k,BONG);
  const lat=s.trai&&s.d===2?-1:1,tho=di||t===0?1:1+sin(t*2.2+s.nhap)*.011;
  const xach=dem&&G.den,bx=s.d===1?-1:1;
  if(xach&&s.d===1)long(g,s,lat,bx,t);if(G.cam==='bong')bongTay(g,s,lat,bx,t,dem);
  g.scale(lat*G.k,G.k);dan(g,h,0,0,1,tho);g.scale(lat/G.k,1/G.k);
  if(xach&&s.d!==1)long(g,s,lat,bx,t);g.restore()}
 const tayO=(s,lat,bx)=>s.d===2?[lat*(4+(s.tr==='di'?sin(floor(s.buoc*8)/8*TAU)*10:0))*s.G.k,-32*s.G.k]:[(s.vay>0&&s.d===0?-20:20*bx)*s.G.k,-31*s.G.k];
 /** Bóng bay bé cầm. */
 function bongTay(g,s,lat,bx,t,dem){const[x,y]=tayO(s,lat,bx),u=x+sin(t*1.5)*5-(s.tr==='di'&&s.d===2?lat*9:-6*bx),v=y-90;g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+4*bx,y-46,u,v);g.stroke();dan(g,hinh('bong0'+(dem?1:0),-16,-34,32,38,2,dem?.18:0,g=>quaBong(g,MAUBONG[0])),u,v)}
 /** Đèn lồng cầm tay ban đêm: cán tre, đèn đỏ có tua. */
 function long(g,s,lat,bx,t){const q=s.d===2?lat:-bx;/* cầm bên tay trống */const x=q*(s.d===2?17:21)*s.G.k,y=-33*s.G.k,u=x+q*17,v=y-13,l=sin(t*2.6+s.i)*.12;line(g,'#8a5a2f',3,[x-q*4,y+3],[u,v]);const e=quang('#ffb84d',1);g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.6;dan(g,e,u,v+18,.95);g.globalAlpha*=.5;dan(g,e,u,2,1.3,.4);g.restore();g.save();g.translate(u,v);g.rotate(l);dan(g,hinh('long',-14,-1,28,42,2,0,g=>{line(g,'#8a5a2f',1.4,[0,0],[0,6]);ell(g,0,17,12,11,'#f0593f');ell(g,0,17,7,11,'#ff8a4c');ell(g,0,17,2.8,11,'#ffe08a');rr(g,-6,5,12,3.4,1.5,'#ffc93c');rr(g,-6,26,12,3.4,1.5,'#ffc93c');for(const a of[-2.5,0,2.5])line(g,'#ffc93c',1.3,[a,29],[a,37])}),0,0);g.restore()}
 function veCho2(g,s,n,t){const di=s.tr==='di'&&t!==0,z=s.vet[0]||[s.x-30,s.y],i=floor(s.buoc*8)%4,dem=n>.5,tr=di&&s.vet.length>1?(abs(s.vet[1][0]-z[0])>.6?s.vet[1][0]<z[0]:s.choT):s.x<z[0];s.choT=tr;const h=hinh(`cho${di?i:'n'}${dem?1:0}`,-28,-50,60,54,1.5,dem?.08:0,g=>choCon(g,di?i/4:null,!di));
  g.save();if(s.mo<1)g.globalAlpha*=s.mo;g.strokeStyle='#e8594a';g.lineWidth=2;const q=s.trai&&s.d===2?-1:1,hx=s.x+(s.d===2?q*2:s.d?-20:20),hy=s.y-32,cx=z[0]+(tr?-13:13)*.9,cy=z[1]-22;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo((hx+cx)/2,max(hy,cy)+8,cx,cy);g.stroke();g.translate(z[0],z[1]);ell(g,0,0,18,5,BONG);g.scale(tr?-.9:.9,.9);dan(g,h,0,0);g.restore()}
 function veCu(g,c,n,t){const bay=c.h>.5&&cu.tr==='bay',k=bay?2+floor((t*11+c.p)%3):(t*.8+c.p)%3<1.1&&floor(t*5+c.p)%2?1:0;g.save();g.translate(c.x,c.y);if(bay){g.globalAlpha=max(.25,1-c.h/220);ell(g,0,0,8,2.6,BONG);g.globalAlpha=1}else ell(g,0,0,9,3,BONG);g.translate(0,-c.h);g.scale(c.trai?-1.15:1.15,1.15);dan(g,hinh('cu'+k,-20,-34,42,42,2,0,g=>boCau(g,k)),0,0);g.restore()}
 function vat(K){const L=[];for(const s of NG){if(s.an)continue;if(trongK(K,s.x,s.y,140))L.push({y:s.y,ve:(g,{n=0,t=0}={})=>{n0=n;veNguoi(g,s,n,t)}});if(s.G.cho){const z=s.vet[0]||[s.x-30,s.y];if(trongK(K,z[0],z[1],80))L.push({y:z[1]-.5,ve:(g,{n=0,t=0}={})=>veCho2(g,s,n,t)})}}
  if(nd<.6&&cu.tr==='dau')for(const c of cu.L)if(trongK(K,c.x,c.y,30))L.push({y:c.y,ve:(g,{n=0,t=0}={})=>veCu(g,c,n,t)});return L}
 /** Vẽ ngay sau nền: mây quanh đảo, bóng mây, bóng xe bay. */
 function sau(g,K,{n=0,t=0}={}){n0=n;const d=n>.5?1:0;for(const m of mays){const x=T.x+cos(m.a)*BC.dao.rx*m.r,y=T.y+sin(m.a)*BC.dao.ry*m.r+(sin(m.a)>0?90:-10);if(trongK(K,x,y,200)){g.globalAlpha=.92;dan(g,hinh('may'+m.k+d,-115,-60,230,110,1,0,g=>may(g,m.k,d)),x,y,m.s)}}g.globalAlpha=1;
  if(!d)for(const b of bm)if(trongK(K,b.x,b.y,340)&&e2(b.x,b.y,BC.dao)<.72)dan(g,hinh('bm',-128,-64,256,128,.5,0,g=>{const q=g.createRadialGradient(0,0,10,0,0,64);q.addColorStop(0,'#3a4a7024');q.addColorStop(.6,'#3a4a701c');q.addColorStop(1,'#3a4a7000');g.scale(2,1);g.fillStyle=q;g.fillRect(-64,-64,128,128)}),b.x,b.y,b.s);
  for(const x of xeN){const p=viXe(x);if(trongK(K,p.x,p.y,60))ell(g,p.x,p.y,30,8,'#4a3a5a26')}}
 const daiC=new Map();
 function bongNoi(g,s,z){const o=s.loi;if(!o||o.t<0)return;const q=kep(1/z,1,2),c=16.5*q,k=c+o.c;g.font=`700 ${c}px ${FONT}`;let w=daiC.get(k);if(!w){w=g.measureText(o.c).width;if(daiC.size>200)daiC.clear();daiC.set(k,w)}const m=min(1,o.t/.18,(o.lau-o.t)/.18),h=c*1.75,W=w+c*1.4;g.save();g.translate(s.x,s.y-(s.G.mu?121:112)*s.G.k-5);g.scale(.6+.4*m,.6+.4*m);g.globalAlpha=max(0,m);g.fillStyle='#4a3a5a33';g.beginPath();g.roundRect(-W/2,-h-7*q+3*q,W,h,h*.48);g.fill();g.fillStyle='#fffdf6';g.beginPath();g.roundRect(-W/2,-h-7*q,W,h,h*.48);g.moveTo(-6*q,-8*q);g.lineTo(6*q,-8*q);g.lineTo(0,1*q);g.fill();g.fillStyle='#4a3340';g.textAlign='center';g.textBaseline='middle';g.fillText(o.c,0,-h/2-7*q+c*.07);g.restore()}
 /** Vẽ sau cùng: chim, bóng bay, xe bay nhỏ, khinh khí cầu, đom đóm, bong bóng lời. */
 function tren(g,K,{n=0,t=0}={}){n0=n;const d=n>.5?1:0;
  {const x=T.x+cos(khi.a)*BC.dao.rx*1.1,y=T.y+sin(khi.a)*BC.dao.ry*1.1-40+sin(t*.7)*7;if(trongK(K,x,y,220)){dan(g,hinh('khi'+d,-70,-196,140,200,1.5,d?.25:0,khiCau),x,y);if(d){g.save();g.globalCompositeOperation='lighter';dan(g,quang('#ffb84d',1),x,y-66,1.5);g.restore()}}}
  if(cu.tr==='bay'&&nd<.6)for(const c of cu.L)if(trongK(K,c.x,c.y,220))veCu(g,c,n,t);
  for(const b of bongs)if(trongK(K,b.x,b.y,60)){g.globalAlpha=min(1,b.t*2,(17-b.t)/3);g.strokeStyle='#fff';g.lineWidth=1.5;g.beginPath();g.moveTo(b.x,b.y);g.quadraticCurveTo(b.x+sin(t*2+b.p)*5,b.y+14,b.x-sin(t*2+b.p)*3,b.y+27);g.stroke();dan(g,hinh('bong'+b.m+d,-16,-34,32,38,2,d?.18:0,g=>quaBong(g,MAUBONG[b.m])),b.x,b.y)}g.globalAlpha=1;
  for(const x of xeN){const p=viXe(x),y=p.y-x.cao+sin(t*1.8+x.k*2)*5;if(!trongK(K,p.x,y,90))continue;const l=abs(x.t??1)<.15?.15*Math.sign(x.t||1):x.t??1;g.save();g.translate(p.x,y);if(d){g.globalCompositeOperation='lighter';dan(g,quang('#6fe3f5',2),0,2,.8,.4);g.globalAlpha=.55;dan(g,quang('#ffe08a',3),l*48,-22,.5);g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.scale(l,1);g.rotate(sin(t*1.3+x.k)*.03);dan(g,hinh('xe'+x.k+d,-58,-60,104,64,1.6,0,g=>xeNho(g,x.k,d)),0,0);g.restore()}
  if(!d&&dan2.x>K.x-200&&dan2.x<K.x+K.w+200){g.strokeStyle='#5d6b8c';g.lineWidth=3.2;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<5;i++){const h=i?Math.ceil(i/2):0,x=dan2.x-dan2.q*h*34,y=dan2.y+(i%2?1:-1)*h*19+sin(t*1.2+i)*4,w=sin(t*8+i*.9)*6;g.moveTo(x-12,y-4-w);g.quadraticCurveTo(x-5,y-5-w*.4,x,y);g.quadraticCurveTo(x+5,y-5-w*.4,x+12,y-4-w)}g.stroke()}
  if(d){g.save();g.globalCompositeOperation='lighter';for(const p of dd){const x=p.x+sin(t*.5+p.p)*30,y=p.y-34+sin(t*.8+p.p*2)*16;if(trongK(K,x,y,30)){g.globalAlpha=max(0,.25+.75*sin(t*1.7+p.p*3))*n;dan(g,quang('#e8ff8a',4),x,y,.22)}}g.restore()}
  const z=(g.getTransform().a||1)/((typeof devicePixelRatio==='number'?min(2,devicePixelRatio):1)||1);for(const s of NG)if(s.loi&&!s.an&&trongK(K,s.x,s.y,160))bongNoi(g,s,z)}
 return{buoc,vat,tren,sau,_:{NG,DS,VONG,CUA,rong,duong,LX,LY,cu,xeN,khi,dan2,bongs,noiLoi}}}
export const _ve={DAN,nguoi,choCon,xeNho,khiCau,boCau,quaBong,may};
