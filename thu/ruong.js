// KHU TRỒNG: hai màn hình riêng, Ruộng (kh='ruong', 48 ô, 4 thửa) và Vườn cây (kh='cay', 15 hố), dùng chung mã này. Đất rộng hơn màn hình: kéo để lướt, lăn chuột hoặc chụm tay để phóng.
// Vào Ruộng bằng cách chạm ruộng thu nhỏ trên bản đồ, vào Vườn cây bằng cách chạm cây hoặc tấm biển ở Vườn cây; nút Trồng cây vào khu đang đứng. Luật lớn ở crops.js, cấp và phân ở nong.js.
// Chọn món ở khay dưới (tay, hạt, phân, cuốc) rồi chạm hoặc vuốt qua các ô. S.plots có 12 ô lúc đầu, mở thêm tới MOT; S.trees 6 hố, thêm tới MOTC.
import {CROPS,TREES,DAT,PHAN,TEN,plant,bon,phaBo,harvest,care,state,conLai,doan,drawCrop,drawHai,plantTree,waterTree,pick,dig,treeState,drawTree} from './crops.js?v=1226154955';
import {OPEN,toi,lau} from './market.js?v=1226154955';
import {tong} from './nong.js?v=1226154955';
import HINH from './the-gioi-hinh.js?v=1226154955';
export const MOT=48,DAU=12,MOTC=15;
/** Giá và cấp để mở ô thứ n+1 khi đang có n ô; giá mở hố cây thứ n+1. */
export const giaO=n=>200+150*(n-DAU),capO=n=>2+Math.floor((n-DAU)*.35),giaC=n=>400+300*(n-6);
const TAU=Math.PI*2,mau=[['#a8703f','#7d4a26','#6b3d1e'],['#c05a34','#8f3a1f','#7a2f18'],['#5d4a3e','#3a2c24','#2e221c']],uot=['#7a4a29','#8d3d22','#3b2e27'];
const dem=s=>{s=Math.ceil(s);return s>=3600?`${s/3600|0}h${String((s%3600)/60|0).padStart(2,'0')}`:`${s/60|0}:${String(s%60).padStart(2,'0')}`};
// Mỗi khu một cảnh riêng cỡ w x h, tâm nhìn x, y; ô ruộng tw x th, hố cây cách nhau cw.
const tw=190,th=100,cw=300,CANH={ruong:{w:1860,h:1400,x:910,y:770,ten:'Ruộng'},cay:{w:1860,h:1240,x:930,y:640,ten:'Vườn cây'}};
/** Ruộng: 4 thửa, mỗi thửa 3 cột 4 hàng so le. Thửa đầu là 12 ô có sẵn. */
const o=[],oc=[];for(const[X,Y]of[[210,470],[985,470],[210,850],[985,850]])for(let v=0;v<4;v++)for(let u=0;u<3;u++)o.push({x:X+u*204+(v%2?102:0)+65,y:Y+v*57,r:63});
for(let v=0;v<3;v++)for(let u=0;u<5;u++)oc.push({x:270+u*cw+(v%2?90:0),y:500+v*228});
export function createRuong(G){
 const el=document.createElement('section');el.id='ruong';el.hidden=true;el.setAttribute('aria-label','Vườn trồng');
 el.innerHTML='<header><button class="rg-ra" data-ra>Ra ngoài</button><h2></h2><div class="rg-lv"></div><span class="rg-xu"></span><button data-giup></button><button data-so>Sổ nông dân</button></header><div class="rg-san"><canvas></canvas><button class="rg-lenh" data-lenh></button><p class="rg-tip" role="status"></p><div class="rg-zu"><button data-zu="1" aria-label="Phóng to">+</button><button data-zu="-1" aria-label="Thu nhỏ">−</button></div><div class="rg-the" hidden></div></div><footer class="rg-khay"></footer>';document.body.append(el);
 const q=s=>el.querySelector(s),cv=q('canvas'),c=cv.getContext('2d'),san=q('.rg-san'),khay=q('.rg-khay'),the=q('.rg-the'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let on=false,phu=false,kh='ruong',cu='tay',W=0,H=0,D=1,nen={},SW=1860,SH=1400,t=0,uiT=0,fx=[],xem=-1,mua=false,hoi=-1,tipT=0,keo=null,memo={},cam={x:900,y:700,z:1},zMin=.4,zDich=0,zDiem=null,ngon=new Map,chum=null,glX=0,glY=0;
 const S=()=>G.S,P=()=>S().plots,cap=()=>G.nong.cap(),kep=(v,a,b)=>Math.max(a,Math.min(b,v)),daiChu=()=>kep(15/cam.z,22,34);
 const ell=(x,y,a,b,f,g=c)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()},rr=(x,y,w,h,r,f,g=c)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},ic=(k,x,y,s)=>{const i=G.img(k);if(i?.complete&&i.naturalWidth)c.drawImage(i,x-s/2,y-s/2,s,s)};
 const thoi=(x,y,w,h,f,g=c)=>{g.fillStyle=f;g.beginPath();g.moveTo(x,y-h/2);g.lineTo(x+w/2,y);g.lineTo(x,y+h/2);g.lineTo(x-w/2,y);g.closePath();g.fill()};
 function xep(){const r=san.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);zMin=Math.max(W/SW,H/SH);cam.z=Math.max(cam.z,zMin);giu()}
 /** Giữ máy quay trong đất vườn. */
 function giu(){cam.z=kep(cam.z,zMin,Math.max(1.6,zMin));const a=W/2/cam.z,b=H/2/cam.z;cam.x=kep(cam.x,a,SW-a);cam.y=kep(cam.y,b,SH-b)}
 /* ---------- Nền vườn: vẽ một lần ---------- */
 const NEN=1.25,anh={};let cho=0;function nap(){if(cho)return;cho=1;const K=['kinh','gian','garden1','garden2','garden3','garden4','garden6','garden7','orchard0','orchard1','orchard2','orchard3','orchard4','orchard5'];Promise.all(K.map(k=>{const i=new Image;i.src=HINH[k][0];anh[k]={i,w:HINH[k][1],h:HINH[k][2],ax:HINH[k][3],ay:HINH[k][4]};return i.decode().catch(()=>{})})).then(()=>{nen={}})}
 function veNen(k=kh){if(nen[k])return nen[k];const{w:SW,h:SH}=CANH[k],R=k==='ruong',nn=nen[k]=document.createElement('canvas');nn.width=SW*NEN;nn.height=SH*NEN;const g=nn.getContext('2d');g.scale(NEN,NEN);let s=R?11:29;const r=()=>(s=s*16807%2147483647)/2147483647;
  g.fillStyle='#8fce62';g.fillRect(0,0,SW,SH);for(let i=0;i<150;i++){const a=50+r()*130;ell(r()*SW,r()*SH,a,a*.5,r()<.5?'#a3dc7230':'#6fb84c2c',g)}
  // lối đi: ruộng thì chia bốn thửa, vườn cây thì một lối ngang và cổng ra
  const LOI=R?[[[912,SH+40],[912,330]],[[60,784],[SW-60,784]],[[60,330],[SW-60,330]],[[60,1190],[SW-60,1190]]]:[[[70,1090],[SW-70,1090]],[[930,1090],[930,SH+40]]];g.lineCap=g.lineJoin='round';for(const[w,f]of[[74,'#6fae4a'],[64,'#c99d5e'],[53,'#ecd39c']])for(const L of LOI){g.strokeStyle=f;g.lineWidth=w;g.beginPath();L.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}
  for(let i=0;i<420;i++){const L=LOI[r()*LOI.length|0],k=r(),x=L[0][0]+(L[1][0]-L[0][0])*k+(r()-.5)*42,y=L[0][1]+(L[1][1]-L[0][1])*k+(r()-.5)*42;ell(x,y,2.5+r()*3,1.8,r()<.5?'#d3b277':'#fae9bf',g)}
  const tren=(x,y)=>LOI.some(L=>x>Math.min(L[0][0],L[1][0])-44&&x<Math.max(L[0][0],L[1][0])+44&&y>Math.min(L[0][1],L[1][1])-44&&y<Math.max(L[0][1],L[1][1])+44);
  for(let i=0;i<1700;i++){const x=r()*SW,y=r()*SH;if(tren(x,y))continue;if(r()<.8){g.strokeStyle=r()<.5?'#5aa844':'#b6e58a';g.lineWidth=2.2;g.beginPath();g.moveTo(x-3,y-6);g.lineTo(x,y);g.lineTo(x+4,y-7);g.stroke()}else{const f=['#fff','#ffe173','#ffc1d5','#c9b6ff'][r()*4|0];for(let a=0;a<5;a++)ell(x+Math.cos(a*1.257)*3.6,y+Math.sin(a*1.257)*2.8,2.4,2.1,f,g);ell(x,y,1.9,1.7,'#e59a1c',g)}}
  if(R){for(const p of o)thoi(p.x,p.y+8,tw*1.17,th*1.2,'#5f9f42',g);for(const p of o)thoi(p.x,p.y+5,tw*1.1,th*1.12,'#8a5a34',g)}else for(const p of oc)ell(p.x,p.y+3,92,40,'#5f9f42',g);
  const cot=(x,y)=>{rr(x-5,y-30,11,38,4,'#8f5a2e',g);rr(x-5,y-30,5,38,2,'#cf9254',g)},rao=(x0,x1,y)=>{for(const d of[-21,-8])rr(x0,y+d,x1-x0,6,3,'#c98a4c',g);for(let x=x0;x<=x1+1;x+=58)cot(x,y)};
  const cay=(x,y,k)=>{const L=G.TG.cay,a=L[(r()*L.length)|0];if(a)g.drawImage(a,x-70*k,y-136*k,140*k,150*k)};
  for(let x=-20;x<SW+60;x+=78)cay(x+r()*26,118+r()*22,.95+r()*.25);for(let x=20;x<SW+60;x+=84)cay(x+r()*26,178+r()*20,.85+r()*.2);rao(26,SW-26,232);
  const dung=(k,x,y,z=1)=>{const a=anh[k];if(a?.i.naturalWidth)g.drawImage(a.i,x-a.ax*z,y-a.ay*z,a.w*z,a.h*z)};
  const cayS=L=>{for(const[x,y]of L)cay(x,y,.95+r()*.2)};
  if(R){dung('kinh',330,322,1.2);dung('gian',650,318,1.15);dung('garden1',1220,312,1.1);dung('garden7',1090,304,1.1);dung('garden4',1480,318,1.1);dung('garden4',1530,330,.95);dung('garden3',1340,316,1.1);dung('garden3',1700,318,1.1);dung('garden2',74,700,1.1);dung('garden6',92,1010,1.2);dung('orchard5',1785,700,1.1);dung('garden6',1776,1060,1.1);
   for(const[a,b,f]of[[186,58,'#5f9f42'],[176,53,'#b9824a'],[162,46,'#4fb3da'],[140,36,'#7fd0ea']])ell(420,1304,a,b,f,g);for(const[x,y]of[[340,1306],[470,1290],[500,1322]]){ell(x,y,17,8,'#4f9f4a',g);ell(x-3,y-2,11,5,'#74c463',g)}cayS([[720,1320],[830,1350],[1060,1318],[1210,1350],[1400,1312],[1550,1345],[1700,1318],[1800,1350],[160,1330],[60,1300]])}
  else{dung('orchard1',170,330,1.2);dung('orchard2',232,344,1.2);dung('orchard3',330,336,1.3);dung('orchard0',1640,350,1.2);dung('orchard4',1500,338,1.3);dung('orchard3',1420,344,1.3);dung('garden2',90,760,1.1);dung('garden7',620,318,1.2);dung('orchard5',1790,980,1.1);dung('orchard4',120,1010,1.3);dung('orchard3',1770,620,1.3);dung('orchard2',1720,1020,1.1);cayS([[120,1190],[250,1215],[420,1185],[600,1212],[760,1190],[1100,1192],[1260,1216],[1450,1188],[1610,1214],[1770,1190]])}
  rao(26,(R?912:930)-60,SH-18);rao((R?912:930)+60,SW-26,SH-18);
  const bien=(x,y,m)=>{for(const u of[-52,52])rr(x+u-5,y-48,10,58,4,'#7a4a22',g);rr(x-82,y-66,164,46,11,'#7a4a22',g);rr(x-77,y-61,154,36,8,'#f4d8a8',g);g.font='800 25px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5b3620';g.fillText(m,x,y-41)};bien(R?910:930,R?300:340,CANH[k].ten);return nn}
 function veO(i){const p=P()[i],{x,y}=o[i],w=tw*.95,h=th*.95,day=tw*.06;
  if(!p){const ke=i===P().length;thoi(x,y,w,h,ke?'#b6e58a':'#9ad66d');c.save();c.setLineDash([7,6]);c.lineWidth=2.5;c.strokeStyle=ke?'#fff':'#ffffff77';c.beginPath();c.moveTo(x,y-h/2);c.lineTo(x+w/2,y);c.lineTo(x,y+h/2);c.lineTo(x-w/2,y);c.closePath();c.stroke();c.restore();
   if(ke){const k=tw/120;rr(x-3*k,y-14*k,6*k,24*k,2,'#8a5a30');rr(x-37*k,y-40*k,74*k,34*k,7*k,'#8a5230');rr(x-34*k,y-37*k,68*k,28*k,5*k,'#f4d8a8');chu('Mở ô',x,y-28*k,12*k,'#5b3620');ic('coin',x-17*k,y-16*k,13*k);chu(giaO(P().length),x+6*k,y-16*k,12.5*k,'#5b3620')}else ic('khoa',x,y,tw*.16);return}
  const M=mau[p.d||0],f=p.w&&p.p?uot[p.d||0]:M[0];c.fillStyle=M[1];c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x,y+h/2);c.lineTo(x,y+h/2+day);c.lineTo(x-w/2,y+day);c.fill();c.fillStyle=M[2];c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x,y+h/2);c.lineTo(x,y+h/2+day);c.lineTo(x+w/2,y+day);c.fill();thoi(x,y,w,h,f);
  c.strokeStyle='#00000022';c.lineWidth=Math.max(1.5,tw*.022);for(const k of[.2,.4,.6,.8]){c.beginPath();c.moveTo(x-w/2+w/2*k+w*.03,y-h/2*k+h*.03);c.lineTo(x+w/2*k-w*.03,y+h/2-h/2*k-h*.03);c.stroke()}c.strokeStyle='#ffffff30';c.lineWidth=1.5;c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x,y-h/2);c.lineTo(x+w/2,y);c.stroke()}
 const chu=(m,x,y,s,f,v)=>{c.font=`800 ${s}px "Baloo 2",sans-serif`;c.textAlign='center';c.textBaseline='middle';if(v){c.lineWidth=s*.28;c.lineJoin='round';c.strokeStyle=v;c.strokeText(m,x,y+s*.06)}c.fillStyle=f;c.fillText(m,x,y+s*.06)};
 /** Thanh tiến độ lớn của một ô: phần đã lớn và thời gian còn lại; chín thì hiện nhãn Hái. */
 function veThanh(i){const p=P()[i];if(!p?.p)return;const{x}=o[i],y=o[i].y+th*.27,b=Math.max(56,tw*.56),h=daiChu(),s=h*.76;
  if(p.g>=1){const n=calm?0:Math.sin(t*4+i)*1.5;rr(x-b*.4,y-h*.62+n,b*.8,h*1.24,h,'#fff');rr(x-b*.4+2.5,y-h*.62+2.5+n,b*.8-5,h*1.24-5,h,'#ffc93c');return chu('Chín',x,y+n,s,'#5b3620')}
  rr(x-b/2-2,y-h/2-2,b+4,h+4,h,'#fff');rr(x-b/2,y-h/2,b,h,h,'#2c4a33');c.save();c.beginPath();c.roundRect(x-b/2,y-h/2,b,h,h);c.clip();c.fillStyle=p.b||p.c?'#f08a3a':p.w?'#5cc04a':'#4fa8dc';c.fillRect(x-b/2,y-h/2,b*Math.max(.04,p.g),h);c.fillStyle='#ffffff40';c.fillRect(x-b/2,y-h/2,b*Math.max(.04,p.g),h*.4);c.restore();chu(dem(conLai(p)),x,y,s,'#fff','#1d3324cc')}
 /** Hình việc cần làm: gắn ở đầu trái thanh của chính ô đó; gốc khô thì nằm giữa ô. */
 function veHinh(i){const p=P()[i];if(!p)return;const k={dry:'can',weed:'weed',bug:'bug',dead:'hoe'}[state(p)];if(!k)return;const n=calm?0:Math.sin(t*5+i)*1.5,s=Math.max(28,tw*.2),x=o[i].x-(p.x?0:Math.max(56,tw*.56)/2),y=p.x?o[i].y+n:o[i].y+th*.27-s*.12+n;ell(x,y,s*.62,s*.62,'#14381f');ell(x,y,s*.56,s*.56,'#fff');ic(k,x,y,s*.84)}

 /** Hố và cây ăn quả ở khu Vườn cây. */
 function veHo(i){const p=S().trees[i],{x,y}=oc[i];if(p){ell(x,y+3,76,32,'#7d4a26');ell(x,y,69,27,p.w&&p.k?'#7a4a29':'#a8703f');return}
  const ke=i===S().trees.length;ell(x,y,74,31,ke?'#b6e58a':'#9ad66d');c.save();c.setLineDash([8,7]);c.lineWidth=2.5;c.strokeStyle=ke?'#fff':'#ffffff77';c.beginPath();c.ellipse(x,y,74,31,0,0,TAU);c.stroke();c.restore();if(ke){const k=1.5;rr(x-3*k,y-14*k,6*k,22*k,2,'#8a5a30');rr(x-37*k,y-40*k,74*k,34*k,7*k,'#8a5230');rr(x-34*k,y-37*k,68*k,28*k,5*k,'#f4d8a8');chu('Mở hố',x,y-28*k,12*k,'#5b3620');ic('coin',x-17*k,y-16*k,13*k);chu(giaC(i),x+6*k,y-16*k,12.5*k,'#5b3620')}else ic('khoa',x,y,28)}
 function thanhCay(i){const p=S().trees[i];if(!p?.k)return;const d=TREES[p.k],{x}=oc[i],y=oc[i].y+34,b=112,h=daiChu(),s=h*.76;let k,m;
  if(p.n>=d.max){const n=calm?0:Math.sin(t*4+i)*1.5;rr(x-46,y-h*.62+n,92,h*1.24,h,'#fff');rr(x-43.5,y-h*.62+2.5+n,87,h*1.24-5,h,'#ffc93c');return chu('Chín',x,y+n,s,'#5b3620')}
  if(p.g<1){k=p.g;m=p.w?dem((1-p.g)*d.time):'Khát nước'}else{k=(p.n+p.f)/d.max;m=p.n?`Hái ${p.n}/${d.max}`:p.w?dem((1-p.f)*d.every):'Khát nước'}
  rr(x-b/2-2,y-h/2-2,b+4,h+4,h,'#fff');rr(x-b/2,y-h/2,b,h,h,'#2c4a33');c.save();c.beginPath();c.roundRect(x-b/2,y-h/2,b,h,h);c.clip();c.fillStyle=!p.w&&!p.n?'#4fa8dc':p.g<1?'#5cc04a':'#f0a52e';c.fillRect(x-b/2,y-h/2,b*Math.max(.04,k),h);c.fillStyle='#ffffff40';c.fillRect(x-b/2,y-h/2,b*Math.max(.04,k),h*.4);c.restore();chu(m,x+(p.w||p.n?0:8),y,s,'#fff','#1d3324cc');
  if(!p.w&&!p.n){const u=36,z=x-b/2,v=y-4+(calm?0:Math.sin(t*5+i)*1.5);ell(z,v,u*.62,u*.62,'#14381f');ell(z,v,u*.56,u*.56,'#fff');ic('can',z,v,u*.84)}}
 /* ---------- Các bé đang ở khu này: hiện nguyên người, đi giữa các ô và làm việc ----------
    Bé thật vẫn đi và làm trên bản đồ (chores.js); ở đây mỗi bé có một bóng g đi theo cho khớp nhịp: bé thật đi được mấy phần đường thì bóng cũng đi mấy phần. */
 const beO=new Map,NHANH=320;let beK='',beMoi=false;
 const map_=()=>kh==='cay'?'orchard':'garden',cong=()=>[kh==='ruong'?912:930,SH+70];
 /** Chỗ của bé rảnh: đổi chỗ đứng trên bản đồ ra chỗ trong khu. */
 function choRanh(p){const[a,d,b,e]=G.TG.KH[map_()];return[kep(120+(p.x-a)/(b-a)*(SW-240),90,SW-90),kep(400+(p.y-d)/(e-d)*(SH-600),340,SH-130)]}
 /** Đường còn lại của bé thật trên bản đồ. */
 const conDuong=p=>{let x=p.x,y=p.y,n=0;for(const[a,b]of[[p.tx,p.ty],...(p.L||[])]){n+=Math.hypot(a-x,b-y);x=a;y=b}return n};
 function diBe(dt){const m=map_();if(beK!==kh){beK=kh;beO.clear();beMoi=true}
  for(const p of G.pets){if(p.s.m!==m||p.st==='grab'||G.hid(p.id))continue;let g=beO.get(p.id);const j=p.job?.m===m?p.job:null,z=j&&(kh==='cay'?oc:o)[j.i];G.load(p.id);
   if(!g){const[x,y]=beMoi?z?[z.x-90,z.y+20]:choRanh(p):cong();beO.set(p.id,g={x,y,at:Math.random()*2,k:'idle',d:'D',v:0,job:null})}
   g.p=p;g.ra=false;let gx,gy,max=260;g.lam=false;
   if(z){if(g.o!==j.i||!g.job){g.o=j.i;g.job=1;g.x0=g.x;g.y0=g.y;g.d0=0;g.s=g.x<z.x?-1:1}const tx=z.x+g.s*(kh==='cay'?84:60),ty=z.y+(kh==='cay'?30:16);max=NHANH*1.3;
    if(p.st==='move'){const c=conDuong(p);if(!(g.d0>=c)){g.d0=c;g.x0=g.x;g.y0=g.y}const u=g.d0>1?1-c/g.d0:1;gx=g.x0+(tx-g.x0)*u;gy=g.y0+(ty-g.y0)*u}else{gx=tx;gy=ty;g.lam=p.st==='work'}}
   else{g.job=null;if(p.st==='move')[gx,gy]=choRanh(p);else{gx=g.x;gy=g.y}}
   toi(g,gx,gy,max,dt)}
  for(const[id,g]of beO){if(G.pets.includes(g.p)&&g.p.s.m===m&&g.p.st!=='grab')continue;g.ra=true;g.lam=false;g.job=null;const[x,y]=cong();if(g.y>SH+40||!G.pets.includes(g.p)||g.p.st==='grab'){beO.delete(id);continue}toi(g,Math.abs(g.x-x)>30&&g.y<SH-150?x:g.x,g.y+400,300,dt)}beMoi=false}
 function toi(g,x,y,max,dt){const a=x-g.x,b=y-g.y,n=Math.hypot(a,b),v=Math.min(n,max*dt);g.at+=dt;if(n>.01){g.x+=a/n*v;g.y+=b/n*v}g.v=g.v*.75+(dt?v/dt:0)*.25;
  if(g.v>12&&n>.5){g.d=Math.abs(a)>Math.abs(b)*.7?a<0?'L':'R':b<0?'U':'D';g.k=(g.v>230&&(g.d==='L'||g.d==='R')?'run':'walk')+g.d}else{const s=g.p.st;g.k=s==='sleep'||s==='happy'?s:s==='work'||s==='pat'||s==='eat'?'smile':'idle'}}
 /* Nhân vật của người chơi: đi từ mép dưới màn hình vào, chạy tới ô vừa làm */
 let nvS=null;
 function diNv(dt){const N=G.nv;if(!N?.co)return void(nvS=null);if(!nvS){const b=H/2/cam.z;nvS=N.moiO(kep(cam.x+30,60,SW-60),Math.min(SH+60,cam.y+b+70));nvS.L=[[nvS.x,kep(cam.y+b*.72,340,SH-110)]]}N.buocO(nvS,dt,nvS.L.length&&Math.hypot(nvS.L[0][0]-nvS.x,nvS.L[0][1]-nvS.y)>420?760:430)}
 const nvToi=(x,y,viec)=>{if(nvS){nvS.L=[[kep(x,60,SW-60),kep(y,300,SH-60)]];nvS.viec=viec?1:0}},nvO=i=>{const z=o_(i);if(z&&nvS)nvToi(z.x+(nvS.x<z.x?-1:1)*(kh==='cay'?88:64),z.y+20,1)};
 const caoBe=()=>kh==='cay'?140:122;
 function veBe(g){if(g.nv){const s=nvS;ell(s.x,s.y,24,7,'#1f5a2a55');return G.nv.veO(c,s,.6*caoBe()/150)}const p=g.p,h=caoBe(),{x,y}=g,lam=g.lam&&g.v<40,w=lam?Math.sin(t*(p.tool==='hoe'?8:6)):0,s=g.s||1;ell(x,y,h*.2,h*.055,'#1f5a2a55');c.save();c.translate(x,y);
  if(lam&&!calm)c.rotate(-s*(.05+.05*w));if(!calm&&/^(walk|run)/.test(g.k)&&(G.SPR[p.id]?.a[g.k]?.[1]??2)<2)c.translate(0,-Math.abs(Math.sin(g.at*14))*6);G.sprite(c,p.id,g.k,g.at,h);c.restore();
  if(lam&&p.tool){const u=h*.36;c.save();c.translate(x-s*h*.3,y-h*.3);c.scale(s,1);if(!calm)c.rotate(p.tool==='can'?-.35+w*.12:p.tool==='hoe'?w*.55:w*.2);ic(p.tool,0,p.tool==='weed'||p.tool==='bug'?w*5:0,u);c.restore();
   if(p.tool==='can'&&!calm&&(g.giot=(g.giot||0)-1)<0){g.giot=5;fx.push({k:'drop',x:x-s*h*.46+(Math.random()-.5)*16,y:y-h*.24,l:.32,s:15,v:-120})}}
  else if(p.s.c)ic(p.s.c[0],x+h*.2,y-h*.3,h*.27)}
 /** Bé dưới điểm chạm: 'an' là chạm bong bóng muốn ăn, 'be' là chạm người bé. */
 function beTai(x,y){const[u,v]=cs(x,y),h=caoBe(),L=[...beO.values()].sort((a,b)=>b.y-a.y),a=L.find(g=>g.bh&&u>g.bh[0]&&u<g.bh[0]+g.bh[2]&&v>g.bh[1]&&v<g.bh[1]+g.bh[3]);if(a)return[a,'an'];const b=L.find(g=>!g.ra&&Math.abs(u-g.x)<h*.26&&v<g.y+4&&v>g.y-h);return b?[b,'be']:null}
 function veLoi(g){if(g.nv){if(!(nvS.lt>0))return;const y=nvS.y-caoBe()*1.4;return chu(nvS.line,nvS.x,y,kep(15/cam.z,17,26),'#fff','#14381f')}const p=g.p,h=caoBe(),y=g.y-h-4;g.bh=null;if(p.wish&&!p.wish.shop&&!(p.lineT>0)&&p.st!=='sleep'){const s=kep(1/cam.z,1.05,1.7),w=84*s,k=48*s,n=calm?0:Math.sin(t*3+g.x)*2,Y=y-8*s-k+n;c.fillStyle='#fff';c.beginPath();c.moveTo(g.x-7*s,Y+k-1);c.lineTo(g.x+7*s,Y+k-1);c.lineTo(g.x,Y+k+8*s);c.fill();rr(g.x-w/2,Y,w,k,15*s,'#fff');ic(p.wish.k,g.x-19*s,Y+k/2,34*s);chu('muốn',g.x+19*s,Y+k*.32,13.5*s,'#d92f63');chu('ăn',g.x+19*s,Y+k*.68,13.5*s,'#d92f63');g.bh=[g.x-w/2,Y,w,k+8*s];return}if(p.st==='sleep')return chu('z z',g.x+20,y+20,22,'#fff','#14381f');if(!(p.lineT>0)||!p.line)return;const s=kep(15/cam.z,17,26);c.font=`700 ${s}px "Baloo 2",sans-serif`;const w=c.measureText(p.line).width+s*1.4,a=W/2/cam.z,x=w>a*2?g.x:kep(g.x,cam.x-a+w/2+4,cam.x+a-w/2-4);
  c.fillStyle='#fff';c.beginPath();c.moveTo(g.x-7,y-10);c.lineTo(g.x+7,y-10);c.lineTo(g.x,y);c.fill();rr(x-w/2,y-8-s*1.7,w,s*1.7,s*.8,'#fff');c.textAlign='center';c.textBaseline='middle';c.fillStyle='#14381f';c.fillText(p.line,x,y-8-s*.8)}
 /** Thanh, nhãn ở chỗ này có đang nằm sau lưng một bé không. */
 const khuat=(x,y,yo)=>{const h=caoBe();for(const g of beO.values())if(g.y>yo&&Math.abs(g.x-x)<h*.52&&y<g.y-4&&y>g.y-h)return true;return!!nvS&&nvS.y>yo&&Math.abs(nvS.x-x)<h*.4&&y<nvS.y-4&&y>nvS.y-h};
 /** Bé vừa làm xong một ô (chores.js gọi): hiện nước, nông sản bay lên cho thấy. */
 function beXong(j,w,r){if(!on||j.m!==map_())return;if(w==='ripe'&&r?.n){bay(j.i,r.k,Math.min(4,r.n));ghi(j.i,'+'+r.n)}else if(w==='dry')for(let k=0;k<5;k++)fx.push({k:'drop',x:o_(j.i).x+(Math.random()-.5)*76,y:o_(j.i).y-50,l:.45,s:20,v:-110});else bay(j.i,w==='empty'?(kh==='cay'?'sapling':'seed'):w==='dead'?'hoe':w)}
 function mayQuay(dt){
  if(zDich){const z=cam.z+(zDich-cam.z)*(1-Math.exp(-dt*12)),[a,b]=zDiem,x=cam.x+(a-W/2)/cam.z,y=cam.y+(b-H/2)/cam.z;cam.z=Math.abs(z-zDich)<.002?zDich:z;cam.x=x-(a-W/2)/cam.z;cam.y=y-(b-H/2)/cam.z;if(cam.z===zDich)zDich=0;giu()}
  if(!keo&&(glX||glY)){cam.x-=glX*dt;cam.y-=glY*dt;const k=Math.exp(-dt*5);glX*=k;glY*=k;if(Math.hypot(glX,glY)<12)glX=glY=0;giu()}
  if(keo?.v&&keo.lam){const m=44,a=keo.x<m?-1:keo.x>W-m?1:0,b=keo.y<m?-1:keo.y>H-m?1:0;if(a||b){cam.x+=a*420*dt/cam.z;cam.y+=b*420*dt/cam.z;giu();qua(keo.x,keo.y)}}}
 /** Đặt máy quay ở chỗ đang trồng của khu này. */
 function den(){const v=CANH[kh],n=kh==='ruong'?P().length:0,z=kep(Math.min(W/(kh==='cay'?W<700?690:1420:W<700?690:1050),H/(kh==='cay'?640:520)),Math.max(.52,zMin),1.25);let{x,y}=v;if(kh==='ruong'&&n<=24||kh==='cay'&&S().trees.length<=10){const L=kh==='cay'?oc.slice(0,W<700?2:5):o.slice(0,n),a=L.map(p=>p.x),b=L.map(p=>p.y);x=(Math.min(...a)+Math.max(...a))/2;y=(Math.min(...b)+Math.max(...b))/2+(kh==='cay'?80:10)}cam={x,y,z};giu();zDich=0;glX=glY=0}
 function phong(k,a=W/2,b=H/2){zDich=kep((zDich||cam.z)*k,zMin,1.6);zDiem=[a,b]}
 function ve(dt){if(!on)return;t+=dt;const r=san.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1)xep();if(W<10)return;nap();const nn=veNen();mayQuay(dt);const[pz,sg]=doan2(dt);if(!on)return;const z=cam.z*pz,vx=cam.x-W/2/z,vy=cam.y-H/2/z,vw=W/z,vh=H/z,thay=(x,y,m=150)=>x>vx-m&&x<vx+vw+m&&y>vy-60&&y<vy+vh+m+60;
  c.setTransform(1,0,0,1,0,0);c.imageSmoothingQuality='low';c.drawImage(nn,vx*NEN,vy*NEN,vw*NEN,vh*NEN,0,0,cv.width,cv.height);c.setTransform(D*z,0,0,D*z,-vx*D*z,-vy*D*z);
  const L=[];if(kh==='ruong')for(let i=0;i<MOT;i++)if(thay(o[i].x,o[i].y))L.push(i);L.sort((a,b)=>o[a].y-o[b].y);const C=[];if(kh==='cay')for(let i=0;i<MOTC;i++)if(thay(oc[i].x,oc[i].y,240))C.push(i);
  for(const i of L)veO(i);for(const i of C)veHo(i);
  if(xem>=0){c.strokeStyle='#ffc93c';c.lineWidth=5;c.lineJoin='round';c.beginPath();if(kh==='cay')c.ellipse(oc[xem].x,oc[xem].y,80,35,0,0,TAU);else{const{x,y}=o[xem];c.moveTo(x,y-th*.475);c.lineTo(x+tw*.475,y);c.lineTo(x,y+th*.475);c.lineTo(x-tw*.475,y);c.closePath()}c.stroke()}
  diBe(dt);diNv(dt);const B=[...beO.values(),...(nvS?[{nv:1,x:nvS.x,y:nvS.y}]:[])].filter(g=>thay(g.x,g.y,200)).sort((a,b)=>a.y-b.y);let bi=0;const truoc=y=>{while(bi<B.length&&B[bi].y<y)veBe(B[bi++])};
  for(const i of L){const p=P()[i];truoc(o[i].y+10);if(!p)continue;const z={x:o[i].x,y:o[i].y+th*.06,r:o[i].r};if(p.p)drawCrop(c,p,z,{t,calm});if(p.x||p.c||p.b)drawHai(c,p,z,{t,calm})}
  for(const i of C){const p=S().trees[i];truoc(oc[i].y+8);if(p?.k){c.save();c.translate(oc[i].x,oc[i].y);c.scale(1.5,1.5);drawTree(c,p,{x:0,y:0,r:38},{t:t+i,calm});c.restore()}}
  truoc(1e9);
  const n=G.night()*.36;if(n>0){c.fillStyle=`rgba(22,28,92,${n})`;c.fillRect(vx-2,vy-2,vw+4,vh+4)}
  for(const i of L)if(!khuat(o[i].x,o[i].y+th*.27,o[i].y+10)){veThanh(i);veHinh(i)}for(const i of C)if(!khuat(oc[i].x,oc[i].y+34,oc[i].y+8))thanhCay(i);for(const g of B)veLoi(g);
  for(const f of fx){f.l-=dt;f.y-=(f.v||60)*dt;c.globalAlpha=Math.max(0,Math.min(1,f.l*2.5));f.m?chu(f.m,f.x,f.y,27,f.c||'#ffe08a','#14381f'):ic(f.k,f.x,f.y,f.s)}c.globalAlpha=1;fx=fx.filter(f=>f.l>0);
  if(sg>.004){c.setTransform(1,0,0,1,0,0);const w=cv.width,h=cv.height,g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,Math.max(w,h)*.7);g.addColorStop(0,'#fffbe6');g.addColorStop(1,'#ffd67e');c.globalAlpha=sg;c.fillStyle=g;c.fillRect(0,0,w,h);c.globalAlpha=1}
  if(tipT>0&&(tipT-=dt)<=0)q('.rg-tip').classList.remove('on');if((uiT-=dt)<0){uiT=.4;ui()}}
 const put=(k,e,h)=>{if(memo[k]!==h){memo[k]=h;e.innerHTML=h}};
 function ui(){if(!on)return;const s=S(),l=cap(),a=tong(l),b=tong(l+1),m=G.admin||l>=15,B=kh==='cay'?TREES:CROPS,L=Object.keys(B).filter(k=>s.seeds[k]>0),mo=G.market.isOpen();
  if(cu.startsWith('hat:')&&!L.includes(cu.slice(4))||cu.startsWith('phan:')&&(kh==='cay'||!(s.phan[cu.slice(5)]>0)))cu='tay';
  put('ten',q('h2'),CANH[kh].ten);
  put('lv',q('.rg-lv'),`<b>Cấp ${l}</b><span class="prog"><b style="width:${m?100:Math.round((s.nong.xp-a)/(b-a)*100)}%"></b></span>`);put('xu',q('.rg-xu'),`${G.svg('coin')}${G.admin?'∞':s.coins}`);put('giup',q('[data-giup]'),s.help?'Bé giúp: bật':'Bé giúp: tắt');
  const lt=G.nong.lenh(kh==='cay'?'orchard':'garden');put('lenh',q('.rg-lenh'),`<span>Bé trồng:</span>${lt.length?lt.slice(0,3).map(k=>G.svg(k)).join('')+(lt.length>3?`<b>+${lt.length-3}</b>`:lt.length===1?`<b>${B[lt[0]].n}</b>`:''):'<b>Tự chọn</b>'}`);
  const nut=(k,i,n)=>`<button data-cu="${k}" aria-pressed="${cu===k}">${G.svg(i)}<strong>${n}</strong></button>`;
  put('khay',khay,`<div class="rg-cd">${nut('tay','hand','Chăm, hái')}</div><div class="rg-hat">${L.map(k=>nut('hat:'+k,k,B[k].n).replace('</button>',`<em>${s.seeds[k]}</em></button>`)).join('')||`<p>${kh==='cay'?'Chưa có cây giống':'Hết hạt giống'}. Mua ở quầy Hạt giống trong chợ nhé.</p>`}</div><div class="rg-cd">${kh==='cay'?'':Object.keys(PHAN).filter(k=>s.phan[k]>0).map(k=>nut('phan:'+k,'phan'+k,k==='a'?'Phân':'Phân xịn').replace('</button>',`<em>${s.phan[k]}</em></button>`)).join('')}${nut('xoi',kh==='cay'?'shovel':'hoe',kh==='cay'?'Nhổ cây':'Phá bỏ')}<button data-cho class="cho ${mo?'':'tat'}">${G.svg('basket')}<strong>${mo?'Mua giống':'Chợ đóng'}</strong></button></div>`);
  veThe()}
 /** Thẻ thông tin một ô, một cây, hoặc thẻ mở thêm. */
 function veThe(){const s=S(),nut=(d,m,off,k='buy')=>`<button class="${k}" ${d} ${off?'disabled':''}>${m}</button>`,dongB='<button class="x" data-dongthe aria-label="Đóng">×</button>',can=(x,l)=>l&&cap()<l?`Cần cấp nông dân ${l}`:s.coins<x?`Còn thiếu ${x-s.coins} xu`:'';let h='';
  if(mua&&kh==='cay'){{const n=s.trees.length,x=giaC(n);if(n<MOTC)h=`<div><strong>Mở hố cây thứ ${n+1}</strong><br>${can(x)||`Tối đa ${MOTC} hố`}</div>${nut('data-moo',`Mở ${G.svg('coin')}${x}`,s.coins<x)}${dongB}`}}
  else if(mua){const n=P().length,x=giaO(n),l=capO(n);if(n<MOT)h=`<div><strong>Mở ô thứ ${n+1}</strong><br>${can(x,l)||`Tối đa ${MOT} ô`}</div>${nut('data-moo',`Mở ${G.svg('coin')}${x}`,cap()<l||s.coins<x)}${dongB}`}
  else if(xem>=0&&kh==='cay'){const p=s.trees[xem];if(!p?.k)xem=-1;else{const d=TREES[p.k];h=`${G.svg(p.k)}<div><strong>${d.n}</strong><br>${p.g<1?`Đã lớn ${Math.floor(p.g*100)}%`:`Đang có ${p.n}/${d.max} quả`}. ${p.w?'Đất đủ nước':'Đất khô, cần tưới'}</div>${dongB}`}}
  else if(xem>=0){const p=P()[xem];if(!p?.p)xem=-1;else{const d=CROPS[p.k],n=(p.d||0)+1,x=DAT[n];h=`${G.svg(p.k)}<div><strong>${d.n}, ${TEN(p.g).toLowerCase()}</strong>${d.vu?` vụ ${p.v+1}/${d.vu}`:''}<br>Đã lớn ${Math.floor(p.g*100)}%, khoẻ ${Math.round(p.h)}%. ${DAT[p.d||0].n}${x&&cap()<x.lv?`. ${x.n} mở ở cấp ${x.lv}`:''}</div>${x?nut('data-dat2',`Lên ${x.n.toLowerCase()} ${G.svg('coin')}${x.gia}`,cap()<x.lv||s.coins<x.gia,'buy alt'):''}${dongB}`}}
  the.hidden=!h;put('the',the,h)}
 function bao(m){const e=q('.rg-tip');e.textContent=m;e.classList.add('on');tipT=3}
 const vt=i=>kh==='cay'?{x:oc[i].x,y:oc[i].y-60}:o[i],bay=(i,k,n=1)=>{for(let j=0;j<n;j++)fx.push({k,x:vt(i).x+(Math.random()-.5)*76,y:vt(i).y-38-j*9,l:.8,s:40})},ghi=(i,m)=>fx.push({m,x:vt(i).x,y:vt(i).y-88,l:1,v:40}),giot=i=>{G.SFX.splash();for(let j=0;j<5;j++)fx.push({k:'drop',x:o_(i).x+(Math.random()-.5)*76,y:o_(i).y-56,l:.45,s:20,v:-110})},o_=i=>kh==='cay'?oc[i]:o[i];
 const nhay=()=>{khay.classList.remove('nhay');void khay.offsetWidth;khay.classList.add('nhay')};
 /** Làm việc ở ô i bằng món đang cầm. n: gom số việc khi vuốt. */
 function lam(i,n){if((kh==='cay'?S().trees:P())[i])nvO(i);if(kh==='cay')return lamCay(i,n);const s=S(),p=P()[i],vuot=!!n.v;if(!p){if(!vuot){if(i===P().length){mua=true;xem=-1;G.SFX.pat();veThe()}else bao('Mở lần lượt từng ô, bắt đầu từ ô có biển giá')}return}
  mua=false;let st=state(p);
  if(cu==='xoi'){if(st==='dead'){care(p);G.nong.them(2);G.SFX.dig();n.dead=(n.dead||0)+1}else if(p.p&&!vuot){if(hoi!==i){hoi=i;return bao(`Chạm lần nữa để phá ${CROPS[p.k].n.toLowerCase()}`)}hoi=-1;phaBo(p);G.SFX.dig();bao('Đã phá bỏ cây')}return}
  if(cu.startsWith('phan:')&&p.p&&p.g<1){const k=cu.slice(5);if(!(s.phan[k]>0))return;if(!bon(p,k)){if(!vuot){G.SFX.no();bao('Giai đoạn này bón rồi, đợi cây lớn thêm nhé')}return}s.phan[k]--;G.nong.them(1);G.SFX.up();bay(i,'phan'+k);ghi(i,`+${PHAN[k].them*100}%`);n.phan=(n.phan||0)+1;return}
  if(st==='ripe'){const r=harvest(p);G.nhap(r.k,r.n);G.nong.them(r.xp);G.cap?.them(Math.ceil((r.xp||0)/2),'hai');G.SFX.up();bay(i,r.k,Math.min(4,r.n));ghi(i,'+'+r.n);n.ripe=(n.ripe||0)+r.n;xem=-1;return}
  if(['dry','weed','bug','dead'].includes(st)){let k=0;while(k++<4&&['dry','weed','bug','dead'].includes(st=state(p))){if(!care(p,st))break;G.nong.them(2);if(st!=='dead')G.cap?.them(1,'cham');G.quest('care');n[st]=(n[st]||0)+1;if(st==='dry')giot(i);else{bay(i,st==='dead'?'hoe':st);st==='dead'?G.SFX.dig():G.SFX.pat()}}if(!(cu.startsWith('hat:')&&state(p)==='empty'))return;st='empty'}
  if(st==='empty'){if(cu.startsWith('hat:')){const k=cu.slice(4);if(s.seeds[k]>0&&plant(p,k)){s.seeds[k]--;s.seed=k;G.nong.them(1);G.SFX.dig();bay(i,'seed');n.gieo=(n.gieo||0)+1;n.k=k;if(!s.seeds[k]){bao(`Hết hạt ${CROPS[k].n.toLowerCase()} rồi`);n.het=1}}}else if(!vuot){bao(Object.keys(CROPS).some(k=>s.seeds[k]>0)?'Chọn hạt ở khay dưới rồi chạm ô để gieo':'Hết hạt giống rồi, mua ở chợ nhé');nhay()}return}
  if(st==='grow'&&!vuot){xem=xem===i?-1:i;G.SFX.pat()}}

 /** Làm việc ở hố cây i. */
 function lamCay(i,n){const s=S(),vuot=!!n.v,p=s.trees[i];if(!p){if(!vuot){if(i===s.trees.length){mua=true;xem=-1;G.SFX.pat();veThe()}else bao('Mở lần lượt từng hố, bắt đầu từ hố có biển giá')}return}
  mua=false;const st=treeState(p);
  if(cu==='xoi'){if(p.k&&!vuot){if(hoi!==i){hoi=i;return bao(`Chạm lần nữa để nhổ cây ${TREES[p.k].n.toLowerCase()}`)}hoi=-1;dig(p);G.SFX.dig();bao('Đã nhổ cây')}return}
  if(st==='ripe'){const k=p.k,r=pick(p);G.nhap(k,r.n);G.nong.them(3);G.cap?.them(2,'hai');G.SFX.up();bay(i,k,r.n);ghi(i,'+'+r.n);n.ripe=(n.ripe||0)+r.n;xem=-1;return}
  if(st==='dry'){waterTree(p);giot(i);G.nong.them(1);G.cap?.them(1,'cham');G.quest('care');n.dry=(n.dry||0)+1;return}
  if(st==='empty'){if(cu.startsWith('hat:')){const k=cu.slice(4);if(s.seeds[k]>0&&plantTree(p,k)){s.seeds[k]--;s.sap=k;G.nong.them(1);G.SFX.dig();bay(i,'sapling');n.gieo=(n.gieo||0)+1;n.k=k;if(!s.seeds[k]){bao(`Hết cây giống ${TREES[k].n.toLowerCase()} rồi`);n.het=1}}}else if(!vuot){bao(Object.keys(TREES).some(k=>s.seeds[k]>0)?'Chọn cây giống ở khay dưới rồi chạm hố đất':'Chưa có cây giống, mua ở chợ nhé');nhay()}return}
  if(!vuot){xem=xem===i?-1:i;G.SFX.pat()}}
 /* ---------- Chạm, kéo, phóng ---------- */
 const oTai=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]},cs=(x,y)=>[cam.x+(x-W/2)/cam.z,cam.y+(y-H/2)/cam.z];
 /** Ô hoặc hố dưới điểm chạm, -1 nếu không có. */
 function tim(x,y){const[u,v]=cs(x,y);if(kh==='ruong')return o.findIndex(p=>Math.abs(u-p.x)/(tw/2)+Math.abs(v-p.y)/(th/2)<=1);for(let i=MOTC-1;i>=0;i--){const p=oc[i],q=S().trees[i],h=q?.k?50+q.g*140:32;if(Math.abs(u-p.x)<84&&v<p.y+48&&v>p.y-h)return i}return-1}
 /** Vuốt từ đây có phải để làm việc không; không thì là lướt đất. */
 function coViec(i){if(i<0)return false;const hat=cu.startsWith('hat:');if(kh==='cay'){const p=S().trees[i];if(!p||cu==='xoi')return false;const st=treeState(p);return st==='empty'?hat:st!=='grow'}const p=P()[i];if(!p)return false;const st=state(p);if(cu==='xoi')return st==='dead';return st==='empty'?hat:st==='grow'?cu.startsWith('phan:'):true}
 function qua(x,y){const i=tim(x,y);if(i>=0&&i!==keo.da){keo.da=i;lam(i,keo.n)}}
 function xong(){G.save();ui()}
 cv.addEventListener('pointerdown',e=>{if(!phu||ph&&(!ph.vao||ph.t<.35))return;const[x,y]=oTai(e);ngon.set(e.pointerId,[x,y]);try{cv.setPointerCapture(e.pointerId)}catch{}zDich=0;glX=glY=0;
  if(ngon.size===2){keo=null;const[a,b]=[...ngon.values()];chum={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:cam.z,p:cs((a[0]+b[0])/2,(a[1]+b[1])/2)};return}if(ngon.size>2)return;
  const k=tim(x,y);keo={id:e.pointerId,x,y,x0:x,y0:y,k,da:-1,v:false,n:{},lam:!e.button&&coViec(k),nut:e.button,ngon:e.pointerType!=='mouse',tg:performance.now()}});
 cv.addEventListener('pointermove',e=>{const[x,y]=oTai(e);if(ngon.has(e.pointerId))ngon.set(e.pointerId,[x,y]);if(chum&&ngon.size>=2){const[a,b]=[...ngon.values()],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];cam.z=kep(chum.z*Math.hypot(a[0]-b[0],a[1]-b[1])/chum.d,zMin,1.6);cam.x=chum.p[0]-(m[0]-W/2)/cam.z;cam.y=chum.p[1]-(m[1]-H/2)/cam.z;return giu()}
  if(!keo||e.pointerId!==keo.id)return;if(!keo.v){if(Math.hypot(x-keo.x0,y-keo.y0)<10)return;keo.v=true;xem=-1;mua=false;hoi=-1;if(keo.lam){keo.n.v=true;keo.da=keo.k;lam(keo.k,keo.n)}}
  if(keo.lam){const m=Math.max(1,Math.ceil(Math.hypot(x-keo.x,y-keo.y)/9));for(let k=1;k<=m;k++)qua(keo.x+(x-keo.x)*k/m,keo.y+(y-keo.y)*k/m)}
  else{const n=performance.now(),d=Math.max(8,n-keo.tg)/1000;keo.tg=n;cam.x-=(x-keo.x)/cam.z;cam.y-=(y-keo.y)/cam.z;glX=glX*.6+(x-keo.x)/cam.z/d*.4;glY=glY*.6+(y-keo.y)/cam.z/d*.4;giu()}keo.x=x;keo.y=y});
 const nha=e=>{ngon.delete(e.pointerId);if(chum){if(ngon.size<2)chum=null;keo=null;return}const k=keo;if(!k||k.id!==e.pointerId)return;keo=null;if(e.type==='pointercancel')return;if(k.v&&!k.lam&&performance.now()-k.tg>70)glX=glY=0;if(k.nut){if(!k.v){const[u,v]=cs(k.x,k.y);nvToi(u,v)}return}
  if(!k.v){const b=beTai(k.x,k.y);if(b&&(b[1]==='an'||!k.lam&&cu==='tay')){const p=b[0].p;if(b[1]==='an')G.choAn(p);else{G.pat(p);for(let i=0;i<3;i++)fx.push({k:'heart',x:b[0].x+(i-1)*24,y:b[0].y-caoBe()-6*i,l:.9,s:26,v:50})}return}if(k.k>=0)lam(k.k,k.n);else{xem=-1;mua=false;hoi=-1;const[u,v]=cs(k.x,k.y);if(nvS&&Math.abs(u-nvS.x)<30&&v<nvS.y+4&&v>nvS.y-caoBe()*1.3)G.nv.vayO(nvS);else if(k.ngon)nvToi(u,v)/* chuột thì chỉ chuột phải mới đi */}return xong()}
  if(!k.lam)return;const n=k.n,L=[],d=kh==='cay'?'cây':'ô';if(n.ripe)L.push(`hái ${n.ripe} phần`);if(n.gieo)L.push(kh==='cay'?`trồng ${n.gieo} cây ${TREES[n.k].n.toLowerCase()}`:`gieo ${n.gieo} ô ${CROPS[n.k].n.toLowerCase()}`);if(n.dry)L.push(`tưới ${n.dry} ${d}`);if(n.weed)L.push(`nhổ cỏ ${n.weed} ô`);if(n.bug)L.push(`bắt sâu ${n.bug} ô`);if(n.dead)L.push(`cuốc ${n.dead} ô`);if(n.phan)L.push(`bón ${n.phan} ô`);if(L.length)bao('Đã '+L.join(', ')+(n.het?'. Hết giống rồi':''));xong()};
 cv.addEventListener('pointerup',nha);cv.addEventListener('pointercancel',nha);cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('wheel',e=>{e.preventDefault();if(phu)phong(Math.exp(-kep(e.deltaY,-240,240)*.0016),...oTai(e))},{passive:false});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset,s=S();
  if('ra'in D)return dong();if('so'in D)return G.open('sonong');if('lenh'in D)return G.open('betrong');if('giup'in D){s.help=!s.help;bao(s.help?'Các bé sẽ tự tưới, nhổ cỏ, bắt sâu, hái và trồng cây':'Các bé thôi làm vườn, để bạn tự chăm');return xong()}
  if(D.zu)return phong(+D.zu>0?1.35:1/1.35);
  if(D.cu){cu=D.cu;hoi=-1;xem=-1;mua=false;G.SFX.pat();const k=cu.slice(4),d=CROPS[k]||TREES[k];bao(cu==='tay'?kh==='cay'?'Chạm hoặc vuốt qua các cây để tưới, hái':'Chạm hoặc vuốt để tưới, nhổ cỏ, bắt sâu, cuốc, hái':cu==='xoi'?'Chạm cây muốn bỏ':cu.startsWith('phan')?`Chạm cây đang lớn, lớn thêm ngay ${PHAN[cu.slice(5)].them*100}%`:TREES[k]?`${d.n}: lớn ${dem(d.time)}, rồi ra quả mãi, bán ${d.sell} xu một quả`:`${d.n}: lớn ${dem(d.time)}, hái ${d.yield} cái${d.vu?`, ${d.vu} vụ`:''}, bán ${d.sell} xu một cái`);return ui()}
  if('cho'in D){if(!G.market.isOpen())return bao(`Chợ mở 6 giờ tới 11 giờ sáng, còn khoảng ${lau(toi(s.t,OPEN))} nữa`);const v=kh==='cay'?'orchard':'garden';return dong(false,()=>{if(!G.muaHat(v))G.raKhu(kh)})}
  if('moo'in D){if(kh==='cay'){const n=s.trees.length,x=giaC(n);if(n>=MOTC||s.coins<x)return;s.coins-=x;s.trees.push({k:null,g:0,w:0,f:0,n:0});G.SFX.up();ghi(n,'Hố mới!');bao(`Đã mở hố cây thứ ${n+1}`);if(n+1>=MOTC)mua=false;return xong()}
   const n=P().length,x=giaO(n);if(n>=MOT||s.coins<x||cap()<capO(n))return;s.coins-=x;s.plots.push({p:0,g:0,w:0,h:100,e:0,v:0,f:-1,d:0});G.SFX.up();ghi(n,'Ô mới!');if(P().length>=MOT)mua=false;bao(`Đã mở ô thứ ${n+1}`);return xong()}
  if('dat2'in D){const p=P()[xem],x=DAT[(p?.d||0)+1];if(!p||!x||s.coins<x.gia||cap()<x.lv)return;s.coins-=x.gia;p.d=(p.d||0)+1;G.SFX.up();bao(`Ô này đã thành ${x.n.toLowerCase()}`);return xong()}
  if('dongthe'in D){xem=-1;mua=false;return veThe()}});
 addEventListener('keydown',e=>{if(on&&e.key==='Escape'&&!document.querySelector('dialog[open]'))dong()});
 /* ---------- Vào, ra giống ra vào nhà: bản đồ lao vào cổng (G.vaoKhu), đèn vàng, rồi lùi ra ở đây; lúc ra thì ngược lại ---------- */
 let ph=null,sap=false; // ph: đoạn hình lúc vào hoặc ra {vao, t}; sap: bản đồ đang lao tới, chưa hiện khu trồng
 /** Mở khu k. ngay: mở luôn, không qua đoạn lao vào của bản đồ; lui: vẫn lùi ra (vừa đi chợ về). */
 function mo(k='ruong',ngay,lui){if(on||sap)return;const hien=()=>{if(!sap&&!ngay)return;sap=false;on=phu=true;kh=k;({w:SW,h:SH}=CANH[k]);cu='tay';xem=hoi=-1;mua=false;memo={};fx=[];tipT=0;keo=chum=null;ngon.clear();cam.z=0;nvS=null;q('.rg-tip').classList.remove('on');el.hidden=false;document.body.classList.add('oruong');xep();den();ph=ngay&&!lui||calm?null:{vao:1,t:0};ui()};G.SFX.up();if(ngay)return hien();sap=true;nap();veNen(k);G.vaoKhu(k,hien)}
 function het(){on=phu=false;beK='';ph=null;el.hidden=true;document.body.classList.remove('oruong');G.ui()}
 /** xong: gọi khi đã phóng hết, thay cho việc lùi ra bản đồ (đi thẳng qua chợ). */function dong(ngay,xong){sap=false;if(!on)return;if(ph&&!ph.vao&&!ngay)return;keo=chum=null;zDich=0;G.save();if(ngay||calm){het();return xong?.()}ph={t:0,xong}}
 /** Mức phóng thêm và độ sáng của đoạn vào, ra. */
 function doan2(dt){if(!ph)return[1,0];ph.t+=dt;if(ph.vao){const b=kep(ph.t/1.3,0,1);if(b>=1)ph=null;const e=(1-b)**3,k=kep(b*1.9,0,1);return[1+2.2*e,1-k*k*(3-2*k)]}
  const b=kep(ph.t/.65,0,1),e=b**3*.6+b*b*(3-2*b)*.4;if(b>=1){const k=kh,x=ph.xong;het();x?x():G.raKhu(k);return[1,0]}return[1+3*e,e*e*(3-2*e)]}
 return{beXong,/** Đang xem khu trồng thì bé đi vừa mắt: đường trong này dài hơn trên bản đồ nên giảm bước của bé thật cho khớp. */ham(p,v,dt){const g=beO.get(p.id);if(!g?.job||p.job?.w!=='walk')return v;const z=(kh==='cay'?oc:o)[p.job.i],c=conDuong(p),f=z?Math.hypot(z.x-g.x,z.y-g.y):0;return c>1&&f>1?Math.min(v,NHANH*dt*c/f):v},/** Hai ô cách nhau bao xa trong màn này, quy ra cỡ đường trên bản đồ. */xa(m,a,b){const L=m==='orchard'?oc:o,p=L[a],q=L[b];return p&&q?Math.hypot(p.x-q.x,p.y-q.y)/5:0},/** Để thử. */get _be(){return beO},/** Vẽ sẵn nền để lúc vào không bị khựng. */chuan(){nap();setTimeout(()=>veNen('ruong'),900);if(S().maps.includes('orchard'))setTimeout(()=>veNen('cay'),2200)},mo,dong,ve,bao,den,get on(){return on},get phu(){return phu},get kh(){return kh},get cam(){return cam},get cu(){return cu},/** Chỗ một ô trên màn hình, cho phần hướng dẫn: [x, y, nửa rộng, nửa cao]. */vung(i,k='ruong'){const b=cv.getBoundingClientRect(),p=(k==='cay'?oc:o)[i],z=cam.z;return p&&phu?[b.left+W/2+(p.x-cam.x)*z,b.top+H/2+(p.y-(k==='cay'?0:12)-cam.y)*z,76*z,62*z]:null}}}
