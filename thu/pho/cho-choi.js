// Ba chỗ chơi trong thành phố: hồ sen (ho), vườn hoa (vuon), sân chơi (san). Canvas 2D, không ảnh.
// veCho(g,o,{n})        nền tĩnh, gốc là TÂM bầu dục, vẽ một lần rồi giữ.
// veChoDong(g,o,{n,t})  phần động nằm sát đất, vẽ sau nền và trước nhân vật.
// vatCho(o)             vật đứng [{x,y,ve(g,{n,t})}], ve có gốc (0,0) ở chân vật: tự translate tới (x,y) rồi gọi.
// duocCho(o,x,y)        chỗ này đi được không (tính từ tâm). nangCho(o,x,y): nâng chân bao nhiêu khi đứng trên cầu cong.
// Thiết kế theo khung 260 x 140, mọi thứ tự co theo rx, ry. n là 0 ngày, 1 đêm; t là giây, 0 là đứng yên.
import{M as MAU}from'./mau.js?v=1226154955';
const{sin,cos,min,max,abs,PI,round,hypot,asin,acos}=Math,TAU=PI*2,RX=260,RY=140;
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const al=(c,a)=>{const p=hex(c);return`rgba(${p[0]},${p[1]},${p[2]},${a})`};
const toi=n=>n>.5?1:0,mauN=n=>toi(n)?MAU.dem:MAU.ngay;
const T0=c=>c,T1=(c,k=.4)=>mix(c,'#1d2450',k),nhuom=n=>toi(n)?T1:T0;
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const vien=(g,x,y,a,b,f,w)=>{g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.stroke()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const net=(g,p,f,w,cap='round')=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.stroke(p)};
const doc=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const tam=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const da1=(g,x,y,a,b,d,m,l)=>{ell(g,x,y+b*.2,a,b,d);ell(g,x-a*.06,y-b*.08,a*.92,b*.86,m);ell(g,x-a*.24,y-b*.38,a*.5,b*.32,l)};
const tuft=(g,x,y,f)=>line(g,f,2,[x-4,y-6],[x,y],[x+1,y-8],[x,y],[x+5,y-5]);
const hoa=(g,x,y,q,f,nh)=>{for(let a=0;a<5;a++)ell(g,x+cos(a*1.257)*q*.8,y+sin(a*1.257)*q*.62,q*.6,q*.5,f);ell(g,x,y,q*.45,q*.38,nh)};
const la=(g,x,y,q,d,l)=>{ell(g,x,y,q,q*.86,d);ell(g,x-q*.24,y-q*.28,q*.62,q*.48,l)};

/* ---------- quầng sáng: vẽ sẵn một lần, mỗi khung hình chỉ dán lại ---------- */
let QS;const quang=(g,x,y,rx,ry,a)=>{if(!QS){const[c,k]=tam(96,96),s=MAU.dem.denSang,q=k.createRadialGradient(48,48,0,48,48,48);q.addColorStop(0,al(s,1));q.addColorStop(.4,al(s,.42));q.addColorStop(1,al(s,0));k.fillStyle=q;k.fillRect(0,0,96,96);QS=c}
 const o=g.globalAlpha;g.globalAlpha=o*a;g.drawImage(QS,x-rx,y-ry,rx*2,ry*2);g.globalAlpha=o};
/* ---------- hình vẽ sẵn, giữ riêng bản ngày và bản đêm ---------- */
const KHO=new Map(),NET=(globalThis.devicePixelRatio||1)>1?2:1.5;
function hinh(k,w,h,ax,ay,ve,n){const key=k+toi(n);let c=KHO.get(key);if(!c){let g;[c,g]=tam(w*NET,h*NET);g.scale(NET,NET);g.translate(ax,ay);ve(g,nhuom(n),mauN(n),toi(n));KHO.set(key,c)}return c}
const dan=(g,k,w,h,ax,ay,ve,n)=>g.drawImage(hinh(k,w,h,ax,ay,ve,n),-ax,-ay,w,h);

/* ================= HỒ SEN ================= */
const NUOC='M-40-94C-58-72-50-48-64-30C-104-20-200-14-200 30C-200 72-110 97-10 95C100 97 205 76 205 32C205-8 134-18 98-30C82-45 92-72 78-94C60-108-20-108-40-94Z';
const LOI='M-74-46C-150-46-231-22-231 30C-231 88-110 117 0 116C120 117 235 88 235 30C235-22 170-46 114-46';
const p2=s=>new Path2D(s);let PN,PL;const duongHo=()=>{PN??=p2(NUOC);PL??=p2(LOI)};
const CAU={x:20,l:104,y0:-64,y1:-28,h:20}; // cầu: tâm x, nửa dài, mép sau, mép trước, độ cong
const cong=x=>{const u=(x-CAU.x)/CAU.l;return abs(u)<1?CAU.h*(1-u*u):0};
function laSen(g,x,y,q,T,r=0){g.save();g.translate(x,y);g.scale(1,.56);ell(g,1,5,q,q,T('#1f6f9c')+'66');for(const[k,f]of[[1,T('#3c9a55')],[.86,T('#63bd63')]]){g.fillStyle=f;g.beginPath();g.moveTo(0,0);g.arc(0,0,q*k,r+.22,r+TAU-.22);g.closePath();g.fill()}
 g.strokeStyle=T('#8fd87f');g.lineWidth=1.5;g.beginPath();for(let i=1;i<7;i++){const a=r+i*TAU/7;g.moveTo(cos(a)*q*.15,sin(a)*q*.15);g.lineTo(cos(a)*q*.66,sin(a)*q*.66)}g.stroke();g.restore()}
function sen(g,x,y,q,T,f='#ff9dc4'){const d=mix(f,'#d9467f',.45),s=mix(f,'#ffffff',.55),C=(a,l,w,m)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=T(m,.22);g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(-w,-l*.5,0,-l);g.quadraticCurveTo(w,-l*.5,0,1);g.fill();g.restore()};
 for(const a of[-1.25,1.25])C(a,q*1.15,q*.5,d);for(const a of[-.75,.75,0])C(a,q*1.3,q*.55,mix(f,d,.35));for(const a of[-.95,.95])C(a,q*.95,q*.5,f);for(const a of[-.42,.42])C(a,q*1.02,q*.5,s);C(0,q*.86,q*.46,mix(s,'#ffffff',.4));ell(g,x,y-q*.1,q*.26,q*.16,T('#ffd34d',.15))}
function sayBo(g,x,y,k,T){for(const[a,h,b]of[[-9,34,-5],[-3,48,-1],[4,40,3],[10,28,7]]){line(g,T('#4f9a4a'),2.4*k,[x+a*k*.4,y],[x+a*k,y-h*k])}for(const[a,h]of[[-3,48],[4,40]]){rr(g,x+(a-2.6)*k,y-(h+13)*k,5.2*k,15*k,2.6*k,T('#8a5530'))}for(const[a,h]of[[-13,24],[13,26],[1,30]]){g.strokeStyle=T('#6fbf57');g.lineWidth=3*k;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+a*.2*k,y-h*k,x+a*k,y-h*k);g.stroke()}}
function nenHo(g,n){const T=nhuom(n),M=mauN(n),r=rng(37);duongHo();
 for(const[x,y,q]of[[-150,-88,70],[178,-84,64],[-226,60,34],[232,66,30]])ell(g,x,y,q,q*.42,al(M.coSang,.5));
 // lối đá quanh hồ, nối hai đầu cầu
 g.save();g.translate(0,3);net(g,PL,mix(M.daToi,M.vien,.35),40,'butt');g.restore();net(g,PL,M.daToi,38,'butt');net(g,PL,M.da,32,'butt');
 g.save();for(const[a,b,o,f]of[[19,117,0,M.daSang],[19,163,70,mix(M.da,M.daToi,.2)],[19,209,115,M.daSang]]){g.setLineDash([a,b]);g.lineDashOffset=-o;net(g,PL,f,30,'butt')}g.setLineDash([2,21]);g.lineDashOffset=2;net(g,PL,al(M.daToi,.5),32,'butt');g.restore();net(g,PL,al(M.daToi,.4),1.8,'butt');
 // bờ và nước
 net(g,PN,mix(M.vien,M.co,.35),17);net(g,PN,M.coSang,11);g.fillStyle=mix(M.vienToi,M.da,.15);g.fill(PN);
 g.save();g.clip(PN);g.translate(0,8);g.fillStyle=doc(g,-100,95,T('#3b93cf'),T('#4db2e2'),T('#79d3ee'));g.fill(PN);net(g,PN,T('#b9ecf7'),5);g.translate(0,3);
 ell(g,0,40,150,38,al(T('#2f86c4'),.28));ell(g,-10,42,96,22,al(T('#2873b4'),.2));
 for(const[x,y,w]of[[-120,8,34],[92,2,40],[-20,16,26],[150,54,28],[-150,56,24],[10,-12,30]])line(g,al(T('#e4faff'),.5),2.4,[x,y],[x+w,y]);g.restore();
 g.save();g.clip(PN);g.fillStyle=al('#1e3a5a',.24);g.beginPath();g.moveTo(-90,-60);g.lineTo(130,-60);g.quadraticCurveTo(132,-22,96,-20);g.quadraticCurveTo(20,-34,-58,-20);g.quadraticCurveTo(-92,-22,-90,-60);g.fill();g.restore();
 // đá kê bờ, gom cụm
 const D=[mix(M.daToi,'#5d5a72',.25),mix(M.da,M.daToi,.4),M.daSang];
 for(const[x,y,a]of[[-203,18,13],[-196,38,9],[-190,2,8],[206,24,12],[201,44,9],[196,6,7],[-122,-16,10],[-104,-20,7],[150,-13,10],[166,-7,7],[-70,92,11],[-52,97,8],[62,95,9],[78,92,12],[96,89,7]])da1(g,x,y,a,a*.66,...D);
 // sen gom ba cụm, chừa giữa hồ cho vịt
 for(const[x,y,q,a]of[[-160,24,21,.4],[-132,40,16,2.5],[-164,50,15,4],[-122,16,13,1],[-100,64,18,5.4],[-72,76,13,3],[158,30,20,2.6],[128,18,15,.3],[168,54,14,5],[128,56,17,3.7],[96,72,15,.8],[44,80,14,2],[-6,-10,12,4.4],[52,-16,14,1.2],[70,2,11,5.6]])laSen(g,x,y,q,T,a);
 for(const[x,y,q,f]of[[-146,28,15,'#ff9dc4'],[-96,60,13,'#ffe3ee'],[-168,48,9,'#ff9dc4'],[150,26,15,'#ff9dc4'],[126,54,12,'#ffb3d1'],[100,70,9,'#ffe3ee'],[54,-17,11,'#ff9dc4'],[42,78,10,'#ffb3d1']])sen(g,x,y,q,T,f);
 for(const[x,y]of[[-116,38],[146,44],[-80,62],[112,32]]){line(g,T('#4f9a4a'),2,[x,y+4],[x,y-8]);ell(g,x,y-12,3.6,6,T('#ff8fba',.22))}
 sayBo(g,-182,74,.9,T);sayBo(g,188,72,.85,T);sayBo(g,-66,-30,.6,T);
 // hoa cỏ ven lối
 for(const[x,y]of[[-200,-52],[-108,-84],[-120,-108],[216,-46],[96,-112],[140,-104],[-236,72],[-170,108],[176,108],[240,62]]){tuft(g,x,y,mix(M.co,M.vien,.55));for(let i=0;i<3;i++)hoa(g,x+(r()-.5)*30,y+(r()-.3)*14,3.6,T(['#ffffff','#ffd1e2','#ffe58a'][i],.3),T('#f0a92e',.3))}
}
const vitVe=con=>(g,T)=>{const t=con?'#ffe06a':'#ffffff',b=con?'#f2c23c':'#d9e2ee',o='#f59a2c',v=con?'#c99322':'#93a5bf';
 for(const[e,q]of[[T(v),1.5],[0,0]]){const F=e||T(t,.25);g.fillStyle=F;g.beginPath();g.ellipse(-2,-8,14+q,8.5+q,0,0,TAU);g.fill();poly(g,F,[-10,-12-q],[-20-q,-17-q],[-13,-4]);ell(g,9,-19,7.2+q,7+q,F);rr(g,4-q,-18,9+q*2,12,4,F)}
 ell(g,-4,-8,8,4.6,T(b,.3),.12);poly(g,T(o,.2),[15,-20],[23,-17],[15,-15]);ell(g,11,-20.5,1.5,1.9,'#3a2f48');ell(g,8,-16.6,1.9,1.1,T('#ffb0a8',.2));if(!con)line(g,T('#e8594a',.2),2.6,[4.5,-12.5],[13,-12.5])};
const caVe=(g,T)=>{g.globalAlpha=.75;ell(g,0,0,11,4.2,T('#ff8a4a'));poly(g,T('#ff8a4a'),[-9,0],[-17,-5],[-17,5]);ell(g,2,-.6,4.5,2.2,T('#fff2e6'));ell(g,-5,.6,2.4,1.5,T('#fff2e6'))};
const dangVe=(g,T,M,n)=>{g.fillStyle=T('#ff9dc4',.1);for(const a of[-13,-7,7,13]){g.beginPath();g.ellipse(a,-3,5.5,7,a*.05,0,TAU);g.fill()}rr(g,-8,-20,16,18,5,n?'#ffd98a':'#fff0c8');rr(g,-5,-16,10,12,4,n?'#fff6d8':'#fffaf0');for(const a of[-9,0,9])ell(g,a,-2,6,4.5,T('#ffc1da',.08))};
const vongVe=g=>vien(g,0,0,30,9.5,'#ffffff',2.4);
function dongHo(g,n,t){const D=toi(n),T=nhuom(n);
 for(let i=0;i<2;i++){const a=t*(.22+i*.05)+i*2.6,x=cos(a)*(84-i*20)*(i?-1:1),y=44+sin(a)*20,s=(cos(a+PI/2)*(i?-1:1))>0?1:-1;g.save();g.translate(x,y);g.scale(s,1);dan(g,'ca',36,14,20,7,caVe,n);g.restore()}
 g.fillStyle=al(D?'#b9c9f5':'#f2fdff',.75);for(const[x,y,w,p]of[[-60,12,24,0],[70,40,28,1.7],[-40,58,22,3.1],[20,74,20,4.4],[10,-6,18,2.3]]){const z=w*(.55+.45*sin(t*1.3+p)),q=x+sin(t*.5+p)*7;g.fillRect(q-z/2,y-1,z,2.2)}
 // chân thác: vòng gợn
 for(let i=0;i<2;i++){const u=(t*.6+i*.5)%1,k=.55+u*.8;g.globalAlpha=.55*(1-u);g.save();g.translate(20,-86+u*6);g.scale(k,k);dan(g,'vong',64,24,32,12,vongVe,n);g.restore()}g.globalAlpha=1;
 if(D)for(const[x,y,p]of[[-108,30,0],[-34,70,1.4],[84,12,2.2],[20,8,5]]){const X=x+sin(t*.3+p)*6,Y=y+sin(t*1.1+p)*1.2;quang(g,X,Y-3,36,24,.6+.08*sin(t*3+p));g.save();g.translate(X,Y);g.scale(.85,.85);dan(g,'dang',44,28,22,24,dangVe,n);g.restore()}
 // vịt mẹ và ba con
 const B=[];for(let i=0;i<4;i++){const a=t*.16-i*(i?.33:0)-(i?.16:0)+.7;B.push([cos(a)*84,40+sin(a)*17,-sin(a)>0?1:-1,i])}B.sort((a,b)=>a[1]-b[1]);
 for(const[x,y,s,i]of B){const k=i?.72:1.25,z=sin(t*2.6+i)*.9;const v=.62*k;g.globalAlpha=.5;g.save();g.translate(x-s*4*k,y);g.scale(v,v);dan(g,'vong',64,24,32,12,vongVe,n);g.restore();g.globalAlpha=1;g.save();g.translate(x,y+z+2);g.scale(s*k,k);dan(g,i?'vitcon':'vit',50,34,24,30,vitVe(i),n);g.restore()}
}
const thac=(g,T,M)=>{const d=T('#7d7489'),m=T('#a79bab'),l=T('#d3c8cd');const R=(x,y,a,b)=>da1(g,x,y,a,b,d,m,l);
 R(-34,-14,25,19);R(36,-15,26,20);R(-24,-38,21,19);R(27,-40,20,18);R(-13,-60,17,15);R(16,-62,18,15);R(1,-70,15,10);
 g.fillStyle=doc(g,-70,4,T('#d6f4fb'),T('#7fd0ee'),T('#58b6e3'));g.beginPath();g.moveTo(-9,-68);g.quadraticCurveTo(1,-75,11,-68);g.lineTo(13,-42);g.lineTo(18,-38);g.lineTo(20,2);g.lineTo(-18,2);g.lineTo(-15,-34);g.lineTo(-10,-38);g.closePath();g.fill();
 for(const x of[-6,3,9])line(g,al(T('#ffffff'),.6),2,[x,-64],[x*1.5,-6]);for(const[x,y,q]of[[-17,2,8],[-5,4,9],[8,4,9],[20,2,8]])ell(g,x,y,q,q*.6,T('#f4fdff',.25));
 for(const[x,y,q]of[[-44,-20,11],[46,-22,11],[-32,-54,9],[34,-56,8]])la(g,x,y,q,T('#3f8f4a'),T('#74bd5c'));for(const[x,y]of[[-46,-24],[-38,-18],[47,-27],[36,-58]])hoa(g,x,y,3.6,T('#ffd1e2',.3),T('#f0a92e'))};
const lieu=(g,T)=>{const d=T('#4c8f4a'),m=T('#6bb457'),l=T('#96d46c'),r=rng(12);
 g.fillStyle=T('#7a5236');g.beginPath();g.moveTo(-13,2);g.quadraticCurveTo(-4,-40,-14,-96);g.lineTo(6,-100);g.quadraticCurveTo(3,-44,15,2);g.quadraticCurveTo(0,6,-13,2);g.fill();g.strokeStyle=T('#a0744d');g.lineWidth=3;g.beginPath();g.moveTo(-5,-4);g.quadraticCurveTo(2,-44,-5,-88);g.stroke();
 for(const[x,y,a,b]of[[-40,-118,38,30],[36,-120,38,30],[0,-140,46,32]])ell(g,x,y,a,b,d);
 const day=(x,y,h,f,w)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x*.8,y);g.quadraticCurveTo(x*1.06,y+h*.3,x*1.08,y+h);g.stroke()};
 for(let i=0;i<=13;i++){const u=i/6.5-1;day(u*72,-122-(1-u*u)*16,70+r()*26-(1-abs(u))*26,d,10)}for(let i=0;i<=12;i++){const u=i/6-1;day(u*68,-128-(1-u*u)*20,54+r()*24-(1-abs(u))*20,m,8.5)}
 for(const[x,y,a,b]of[[-34,-126,32,23],[34,-128,32,22],[0,-146,40,24]])ell(g,x,y,a,b,m);for(let i=0;i<=9;i++){const u=i/4.5-1;day(u*56,-138-(1-u*u)*14,34+r()*20,l,5)}for(const[x,y,a,b]of[[-24,-142,22,12],[20,-150,24,11]])ell(g,x,y,a,b,l)};
const mepCau=(g,o,F)=>{const L=CAU.l;g.beginPath();for(let i=0;i<=24;i++){const x=-L+i*L/12;g.lineTo(x,o-cong(CAU.x+x))}F()};
const lanCan=(g,T,k)=>{const L=CAU.l,d=T('#a8392f',.3),m=T('#e8594a',.3),s=T('#ff8d78',.3);for(const[o,f,w]of[[-13,d,4],[-27,d,7],[-28.5,m,4.5]])mepCau(g,o,()=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.stroke()});
 for(let i=0;i<=6;i++){const x=-L+4+i*(L-4)/3,y=-cong(CAU.x+x),t=i%6?0:1;rr(g,x-4-t,y-32-t*7,8+t*2,34+t*8,2.5,d);rr(g,x-3-t,y-32-t*7,4+t,33+t*7,2,m);ell(g,x,y-33-t*8,5+t*2,3.6+t*1.6,k?s:m);if(t)ell(g,x,y-43,4.2,4.2,T('#ffc93c',.2))}};
const cauSau=(g,T,M)=>{const w=CAU.y1-CAU.y0,L=CAU.l;
 for(let i=0;i<26;i++){const a=-L+i*L/13,b=a+L/13,ya=-cong(CAU.x+a),yb=-cong(CAU.x+b);poly(g,T(i%3?'#d79c62':'#c98a50'),[a,ya],[b,yb],[b,yb+w],[a,ya+w]);line(g,T('#a06a3a'),1.4,[a,ya+1],[a,ya+w])}
 g.strokeStyle=T('#8a552d');g.lineWidth=8;g.lineCap='butt';mepCau(g,w+3,()=>g.stroke());g.strokeStyle=T('#e8b982');g.lineWidth=2;mepCau(g,w-1,()=>g.stroke());lanCan(g,T,0)};
const denDa=(g,T,M,n)=>{if(n)quang(g,0,-41,46,46,.6);const d=T('#857b8c'),m=T('#b5a9b1'),l=T('#dcd1d2');rr(g,-13,-7,26,9,4,d);rr(g,-12,-9,24,8,3,m);rr(g,-5,-28,10,21,2,d);rr(g,-5,-28,6,21,2,m);rr(g,-13,-33,26,7,3,m);rr(g,-9,-50,18,18,3,d);rr(g,-6,-48,12,14,2,n?'#ffe6a6':T('#fff0c8'));line(g,d,1.6,[0,-48],[0,-34]);g.fillStyle=d;g.beginPath();g.moveTo(-20,-47);g.quadraticCurveTo(-8,-52,-4,-63);g.lineTo(4,-63);g.quadraticCurveTo(8,-52,20,-47);g.quadraticCurveTo(0,-43,-20,-47);g.fill();g.fillStyle=l;g.beginPath();g.moveTo(-15,-49.5);g.quadraticCurveTo(-6,-53,-3,-62);g.lineTo(1,-62);g.quadraticCurveTo(0,-53,-3,-49);g.fill();ell(g,0,-65,4,4.6,m)};
const choNghi=(g,T)=>{// ghế trà dưới dù đỏ
 line(g,T('#7a5236'),6,[26,0],[26,-118]);line(g,T('#a8744a'),2.4,[25,-4],[25,-116]);
 g.fillStyle=T('#b8402f',.3);g.beginPath();g.moveTo(-44,-96);g.quadraticCurveTo(26,-176,96,-96);g.quadraticCurveTo(26,-84,-44,-96);g.fill();g.fillStyle=T('#e8594a',.3);g.beginPath();g.moveTo(-40,-98);g.quadraticCurveTo(26,-172,92,-98);g.quadraticCurveTo(26,-92,-40,-98);g.fill();g.strokeStyle=T('#ffd9a0',.3);g.lineWidth=2.2;for(const x of[-14,12,40,66]){g.beginPath();g.moveTo(26,-134);g.quadraticCurveTo((x+26)/2+(x-26)*.25,-122,x,-94);g.stroke()}g.lineWidth=3;g.beginPath();g.moveTo(-26,-107);g.quadraticCurveTo(26,-122,78,-107);g.stroke();ell(g,26,-136,5,4,T('#ffc93c',.2));
 for(const x of[-40,16])rr(g,x,-14,7,16,2,T('#7a5236'));rr(g,-50,-26,84,14,4,T('#8a3a34',.3));rr(g,-50,-29,84,13,4,T('#d9544a',.3));rr(g,-50,-29,84,4,2,T('#f08a78',.3));ell(g,-14,-29,14,4,T('#7a4a2c'));ell(g,-14,-30.5,13,3.4,T('#b57a48'));for(const[x,f]of[[-20,'#ff9dc4'],[-14,'#fffaf0'],[-8,'#8ccf6a']])ell(g,x,-34,3.6,3.4,T(f,.25));rr(g,8,-38,9,9,3,T('#6fb3a0'));ell(g,12.5,-38,4.5,1.8,T('#cfe8a0'))};

/* ================= VƯỜN HOA ================= */
/** Một luống góc phần tư, s: dấu x, v: dấu y. */
const LX=205,LY=106,TX=80,TY=43;
function luong(s,v,e=0){const p=new Path2D,a0=asin((19+e)/LY),a1=acos((36+e)/LX),b0=asin((19+e)/TY),b1=acos((36+e)/TX);for(let i=0;i<=20;i++){const a=a0+(a1-a0)*i/20;p.lineTo(s*cos(a)*(LX-e),v*sin(a)*(LY-e*.6))}for(let i=0;i<=8;i++){const a=b1+(b0-b1)*i/8;p.lineTo(s*cos(a)*(TX+e),v*sin(a)*(TY+e*.6))}p.closePath();return p}
const bong1={tulip(g,x,y,f,T){line(g,T('#4f9a4a'),2.2,[x,y],[x,y-13]);g.strokeStyle=T('#6fbf57');g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-5,y-4,x-5.5,y-10);g.stroke();const d=mix(f,'#7a2350',.28);g.fillStyle=T(d,.32);g.beginPath();g.moveTo(x-5.6,y-22);g.quadraticCurveTo(x-6.5,y-11,x,y-11);g.quadraticCurveTo(x+6.5,y-11,x+5.6,y-22);g.lineTo(x+2.6,y-18.5);g.lineTo(x,y-23);g.lineTo(x-2.6,y-18.5);g.closePath();g.fill();ell(g,x-.6,y-16,3,4.6,T(f,.32))},
 oai(g,x,y,f,T){line(g,T('#5fa352'),1.8,[x,y],[x,y-9]);for(let i=0;i<4;i++)ell(g,x+(i%2?1.2:-1.2),y-9-i*4,3.7-i*.55,2.9,T(i%2?f:mix(f,'#ffffff',.3),.32))},
 cuc(g,x,y,f,T){line(g,T('#4f9a4a'),2,[x,y],[x,y-6]);hoa(g,x,y-9,5.4,T(f,.32),T('#ffb52e',.25))},
 hong(g,x,y,f,T){la(g,x,y-5,8,T('#3f8f4a'),T('#5fae52'));ell(g,x,y-10,5.6,5,T(mix(f,'#8a1f48',.3),.32));ell(g,x-.8,y-10.8,4.2,3.6,T(f,.32));ell(g,x-1.4,y-11.4,1.9,1.5,T(mix(f,'#ffffff',.55),.32))}};
const LUONG=[[-1,-1,'tulip',['#ff7fb0','#fff0f5','#f0567f','#ffb3cf']],[1,-1,'tulip',['#ffc93c','#ff8a4a','#fff3c4','#ffb03a']],[-1,1,'oai',['#a37be0','#8a63cf','#b896ea','#8a63cf']],[1,1,'hong',['#e8455a','#ffffff','#ff8fa8','#e8455a']]];
function nenVuon(g,n){const T=nhuom(n),M=mauN(n),r=rng(91),nau=T('#7a4f38');
 // sân sỏi tròn
 ell(g,2,6,257,138,mix(M.co,M.vien,.6));ell(g,0,2,256,136,M.daToi);ell(g,0,0,251,132,mix(M.da,'#fff0cc',toi(n)?0:.35));
 const soi=mix(M.da,'#fff0cc',toi(n)?0:.35);for(let i=0;i<340;i++){const a=r()*TAU,q=r()**.5,x=cos(a)*246*q,y=sin(a)*128*q;ell(g,x,y,2+r()*2.4,1.2+r()*1.2,r()<.55?mix(soi,'#ffffff',toi(n)?.14:.5):mix(soi,M.daToi,.28))}
 vien(g,0,0,232,120.5,al(M.daToi,.35),2);
 for(const[s,v,kieu,C]of LUONG){const p=luong(s,v),q=luong(s,v,5);g.save();g.translate(0,7);net(g,p,al('#4a3a5a',.22),12);g.restore();
  g.save();g.translate(0,4);net(g,p,mix(M.vienToi,M.nhan1,.18),10);g.restore();net(g,p,mix(M.beVien,M.daSang,.25),10);net(g,p,mix(M.beVien,M.daSang,.6),4);g.fillStyle=nau;g.fill(p);g.save();g.clip(p);g.translate(0,3);g.fillStyle=T('#96694a');g.fill(q);g.restore();
  const L=[];for(let y=-LY;y<LY;y+=kieu=='hong'?11:9){let i=0;for(let x=-LX;x<LX;x+=kieu=='oai'?8:kieu=='hong'?15:12,i++){const X=x+(r()-.5)*4+((round(y/9)&1)?5:0),Y=y+(r()-.5)*3;if(X*s<44||Y*v<(v<0?21:33)||hypot(X/(LX-11),Y/(LY-7))>1||hypot(X/(TX+11),Y/(TY+7))<1)continue;const h=hypot(X/LX,Y/LY),k=min(3,max(0,((h-.42)/.145)|0));L.push([X,Y,C[k]])}}
  L.sort((a,b)=>a[1]-b[1]);for(const[x,y]of L)ell(g,x,y+1,6.5,3.6,T('#4f9a4a'));for(const[x,y,f]of L)bong1[kieu](g,x,y+3,f,T)}
 // bồn giữa
 ell(g,0,7,52,28,al('#4a3a5a',.22));ell(g,0,4,50,27,mix(M.vienToi,M.nhan1,.18));ell(g,0,0,50,27,mix(M.beVien,M.daSang,.5));ell(g,0,0,44,23,T('#4f9a4a'));for(let i=0;i<22;i++){const a=i*TAU/22+.1;hoa(g,cos(a)*36,sin(a)*18.5-2,5,T(['#ffffff','#ffd84d','#ff9dc4'][i%3],.32),T('#f0a92e',.3))}
 for(const[x,y]of[[-222,-88],[222,-86],[-206,104],[150,124],[-90,-134],[92,-134]]){tuft(g,x,y,mix(M.co,M.vien,.55));tuft(g,x+12,y+4,M.coSang)}
}
const vom=(g,T,M,n)=>{const r=rng(5);const sp=(x,o)=>line(g,o?T('#fffaf0',.3):T('#c9ad92',.35),o?6:9,[x,0],[x,-126]);for(const x of[-74,-58,58,74]){sp(x,0);sp(x,1)}
 for(const y of[-22,-46,-70,-94,-118])for(const s of[-1,1])line(g,T('#efe2d4',.3),3.4,[s*58,y],[s*74,y]);
 for(const[R,f,w]of[[74,T('#c9ad92',.35),9],[74,T('#fffaf0',.3),6],[58,T('#c9ad92',.35),9],[58,T('#fffaf0',.3),6]]){g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.ellipse(0,-124,R,R*.82,0,PI,TAU);g.stroke()}
 const P=[];for(let i=0;i<=30;i++){const a=PI+i*PI/30;P.push([cos(a)*67,-124+sin(a)*55])}for(const s of[-1,1])for(let y=-118;y<0;y+=9)P.push([s*(66+(r()-.5)*10),y]);
 for(const[x,y]of P)la(g,x+(r()-.5)*7,y+(r()-.5)*7,9+r()*4,T('#3f8f4a'),T('#6dbb58'));
 P.forEach(([x,y],i)=>{if(i%2)return;const f=['#ff7fa5','#ffd1e2','#f0567f'][i/2%3|0],X=x+(r()-.5)*12,Y=y+(r()-.5)*8,q=5+r()*2.4;ell(g,X,Y,q,q*.92,T(mix(f,'#8a1f48',.25),.3));ell(g,X-1,Y-1,q*.72,q*.62,T(f,.3));ell(g,X-1.6,Y-1.8,q*.32,q*.26,T('#fff0f5',.3))});
 for(const s of[-1,1])denLong(g,s*92,-104,T,n,.8);for(const s of[-1,1])line(g,T('#7a5236'),2.6,[s*70,-128],[s*92,-128],[s*92,-120])};
const denLong=(g,x,y,T,n,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);rr(g,-9,-20,18,5,2,T('#8a552d'));ell(g,0,0,17,16,n?'#e8694f':'#d94a3e');ell(g,0,0,12.5,15,n?'#ff9a62':'#ee6a55');ell(g,0,0,6.5,14.4,n?'#ffdf96':'#ff9478');rr(g,-9,14,18,5,2,T('#8a552d'));line(g,'#ffc93c',2.4,[0,19],[0,28]);g.restore()};
const tho=(g,T)=>{const d=T('#3f8a48'),m=T('#5aa950'),l=T('#86ca66'),r=rng(8),B=[[0,-24,30,25],[0,-62,23,21],[-10,-94,7.5,20],[11,-93,7.5,20],[-20,-8,12,9],[20,-8,12,9]];
 for(const[x,y,a,b]of B)ell(g,x,y,a+2,b+2,d);for(const[x,y,a,b]of B)ell(g,x-1,y-1,a-1,b-1,m);for(const[x,y,a,b]of B.slice(0,2))ell(g,x-a*.25,y-b*.35,a*.55,b*.4,l);
 for(let i=0;i<56;i++){const[x,y,a,b]=B[i%4],q=r()*TAU,z=r()**.5*.86;ell(g,x+cos(q)*a*z,y+sin(q)*b*z,2.8,2,r()<.5?l:d)}
 ell(g,-10,-94,3,13,T('#ff9dc4',.3));ell(g,11,-93,3,13,T('#ff9dc4',.3));for(const s of[-1,1]){ell(g,s*8,-63,2.8,3.6,T('#2c3b33'));ell(g,s*8-.8,-64.4,1,1.2,'#fff');ell(g,s*14,-56,3.6,2.3,T('#ff9dc4',.3))}ell(g,0,-57,2.6,2,T('#ff7fa5',.3));
 poly(g,T('#e8594a',.3),[0,-42],[-13,-49],[-13,-35]);poly(g,T('#e8594a',.3),[0,-42],[13,-49],[13,-35]);ell(g,0,-42,4,4,T('#ffc93c',.25))};
const huong=(g,T)=>{for(const[x,h,q]of[[-27,60,11],[27,64,11],[-11,82,13],[13,76,12],[0,50,10]]){g.strokeStyle=T('#4f9a4a');g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(x*.6,0);g.quadraticCurveTo(x*.7,-h*.6,x,-h);g.stroke();for(const s of[-1,1])ell(g,x*.75+s*8,-h*.42-s*4,8,4.4,T(s>0?'#6dbb58':'#58a84e'),-s*.5);
 for(let i=0;i<12;i++){const a=i*TAU/12;ell(g,x+cos(a)*q,-h+sin(a)*q,q*.46,q*.27,T(i%2?'#ffc93c':'#ffb02e',.3),a)}ell(g,x,-h,q*.68,q*.68,T('#7a4a2c'));ell(g,x-1,-h-1,q*.44,q*.44,T('#9a653c'))}for(const[x,q]of[[-22,12],[0,13],[22,12]])la(g,x,-5,q,T('#3f8f4a'),T('#6dbb58'))};
const xeHoa=(g,T)=>{line(g,T('#8a552d'),5,[14,-16],[46,-26]);line(g,T('#8a552d'),4.4,[16,-10],[22,1]);const P=[[-20,-27],[-10,-31],[2,-33],[13,-30],[22,-26],[-4,-25],[9,-24]];for(const[x,y]of P)la(g,x,y+2,9,T('#3f8f4a'),T('#6dbb58'));P.forEach(([x,y],i)=>hoa(g,x,y-3,6.2,T(['#ff7fa5','#ffffff','#ffd84d','#b896ea'][i%4],.3),T('#f0a92e',.3)));
 poly(g,T('#1f7a70'),[-32,-25],[30,-25],[19,-5],[-19,-5]);poly(g,T('#2f9a8e'),[-29,-23],[27,-23],[18,-9],[-18,-9]);rr(g,-34,-28,66,5.5,2.5,T('#5fc0b2'));ell(g,-22,-6,9.5,9.5,T('#5a4650'));ell(g,-22,-6,5.4,5.4,T('#e9d6bd'));ell(g,-22,-6,2,2,T('#5a4650'))};
const denThap=(g,T,M,n)=>{rr(g,-7,-5,14,7,3,T('#5b4a68'));rr(g,-2.6,-34,5.2,31,2,T('#5b4a68'));rr(g,-8.5,-52,17,19,5,T('#5b4a68'));rr(g,-6,-50,12,15,3.5,n?'#ffeab4':'#fff3cf');g.fillStyle=T('#5b4a68');g.beginPath();g.moveTo(-12,-50);g.quadraticCurveTo(0,-54,0,-61);g.quadraticCurveTo(0,-54,12,-50);g.closePath();g.fill()};
const BUOM=[['#ff8fc0','#ffd1e6'],['#ffc93c','#fff0b0'],['#7fb8ff','#d6ebff'],['#ffffff','#ffe0b8']];
function buom(g,x,y,i,t,k,T){const v=t?.35+.65*abs(sin(t*9+i*1.7)):.85,[a,b]=BUOM[i%4];g.save();g.translate(x,y);g.scale(k,k);g.rotate(sin(t*1.3+i)*.25);for(const s of[-1,1]){ell(g,s*5.4*v,-3.4,5.4*v,5.6,T(a,.2));ell(g,s*4.4*v,3.4,4.2*v,4,T(a,.2));ell(g,s*5.2*v,-3.2,2.6*v,2.8,b)}rr(g,-1.2,-6,2.4,12,1.2,'#5a4152');g.restore()}

/* ================= SÂN CHƠI ================= */
function nenSan(g,n){const T=nhuom(n),M=mauN(n),r=rng(23),cat=toi(n)?'#a08c96':'#f6e0ae';
 ell(g,2,7,255,137,mix(M.co,M.vien,.6));ell(g,0,0,250,132,cat);
 for(let i=0;i<230;i++){const a=r()*TAU,q=r()**.5;ell(g,cos(a)*240*q,sin(a)*125*q,1.6+r()*1.6,1.1+r(),r()<.5?mix(cat,'#ffffff',.35):mix(cat,'#a8713c',.3))}
 // thảm êm dưới xích đu, cầu trượt, ngựa nhún
 const th=(x,y,a,b,f)=>{ell(g,x,y+3,a,b,mix(f,'#4a3a5a',.35));ell(g,x,y,a,b,f);vien(g,x,y,a-8,b-5,mix(f,'#ffffff',.4),2.6)};
 th(-124,-36,102,42,T('#7cc9c0'));th(116,-34,108,44,T('#f3a08e'));th(-110,76,88,27,T('#b7a2d0'));th(-4,16,40,20,T('#ffd571'));
 // hộp cát
 const X=128,Y=76;ell(g,X,Y+6,76,33,al('#4a3a5a',.2));for(let i=0;i<20;i++){const a=i*TAU/20;}ell(g,X,Y+4,72,31,T('#a86a38'));ell(g,X,Y,72,31,T('#d9995a'));ell(g,X,Y,63,25.5,T('#a86a38'));ell(g,X,Y+2.5,62,23.5,T('#ffeec4'));for(const[a,b,w]of[[-34,8,22],[6,14,30],[28,2,18],[-8,-10,26]]){g.strokeStyle=T('#ecd094');g.lineWidth=2.4;g.lineCap='round';g.beginPath();g.moveTo(X+a-w/2,Y+b);g.quadraticCurveTo(X+a,Y+b-5,X+a+w/2,Y+b);g.stroke()}
 // ô nhảy lò cò
 const O=[[0,56,1],[0,72,2],[0,88,1],[0,105,2]];const C=['#e8594a','#2f9a8e','#ffb52e','#8a63cf'];O.forEach(([x,y,k],i)=>{for(let j=0;j<k;j++){const w=26+i*1.4,h=13,x0=k>1?(j?1.5:-w-1.5):-w/2;rr(g,x0,y-h/2,w,h,3,T('#fffaf0',.3));g.strokeStyle=T(C[i],.3);g.lineWidth=2.6;g.beginPath();g.roundRect(x0+1.3,y-h/2+1.3,w-2.6,h-2.6,2.4);g.stroke()}});
 // viền cọc gỗ màu, chừa cửa phía trước
 const m=68,mc=['#e8594a','#ffc93c','#2f9a8e','#fff0cc'];const Q=[];for(let i=0;i<m;i++){const a=i*TAU/m;if(abs(a-PI/2)<.2)continue;Q.push([cos(a)*250,sin(a)*131,i])}Q.sort((a,b)=>a[1]-b[1]);for(const[x,y,i]of Q){const f=T(mc[i%4],.34);rr(g,x-9.5,y-9,19,17,6,mix(f,'#4a3a5a',.32));rr(g,x-9.5,y-11,19,12,6,f);ell(g,x-1.5,y-7.6,5,2,mix(f,'#ffffff',.42))}
 for(const s of[-1,1]){ell(g,s*52,129,13,8,al('#4a3a5a',.2));rr(g,s*52-9,102,18,26,8,T('#b8402f',.3));rr(g,s*52-9,99,18,24,8,T('#e8594a',.3));ell(g,s*52,99,11,10,T('#ffc93c',.25));ell(g,s*52-3,95.5,4,3,T('#fff0b8',.25))}
}
const xdKhung=(g,T)=>{const d=T('#1f7a70'),m=T('#2f9a8e'),l=T('#6cc7ba');for(const s of[-1,1]){line(g,d,9,[s*72,-138],[s*88,-10]);line(g,m,5.5,[s*72,-138],[s*88,-10]);line(g,d,9,[s*72,-138],[s*62,8]);line(g,m,5.5,[s*72,-138],[s*62,8]);line(g,l,2,[s*71,-130],[s*61,4]);line(g,d,5,[s*67,-58],[s*82,-60])}line(g,T('#c98a1e',.35),12,[-82,-139],[82,-139]);line(g,T('#ffc93c',.3),8,[-82,-140],[82,-140]);line(g,T('#ffe9a0',.3),2.4,[-80,-142],[80,-142]);for(const s of[-1,1])ell(g,s*84,-140,7,7,T('#e8594a',.3))};
function xichDu(g,n,t){const T=nhuom(n),[d,f,l]=toi(n)?['#5d5a80','#a84a50','#d0706a']:['#7b7390','#e8594a','#ff9a86'];for(const[x,p,v]of[[-32,0,1.75],[32,1.9,1.6]]){const a=t?sin(t*v+p)*.42:.12,Y=-138+100*cos(a)+sin(a)*38,k=1+sin(a)*.12,w=17*k;g.strokeStyle=d;g.lineWidth=2.4;g.beginPath();for(const s of[-1,1]){g.moveTo(x+s*15,-136);g.lineTo(x+s*w,Y)}g.stroke();rr(g,x-w-4,Y-2,w*2+8,9*k,4,mix(f,'#4a2a4a',.35));rr(g,x-w-4,Y-4,w*2+8,7*k,3.5,x<0?f:T('#ffc93c'));rr(g,x-w,Y-3,w*2-6,2,1,x<0?l:T('#ffe9a0'))}}
const truot=(g,T,M,n)=>{const go=T('#d79c62'),goT=T('#a06a3a'),v=T('#ffc93c',.3),vT=T('#c98a1e',.35),R=T('#e8594a',.3),RT=T('#b8402f',.3);
 for(const x of[4,66]){rr(g,x-4,-128,8,122,3,goT)}// cột sau
 rr(g,-4,-104,76,24,3,T('#8a552d'));for(let i=0;i<6;i++)rr(g,-1+i*12.4,-103,8,24,2,go);
 poly(g,goT,[-8,-80],[76,-80],[80,-68],[-12,-68]);poly(g,go,[-8,-80],[76,-80],[80,-73],[-12,-73]);
 // thang bên phải
 for(const x of[44,72]){line(g,goT,7,[x+16,4],[x,-72]);line(g,go,3.6,[x+15.5,3],[x-.5,-72])}for(let i=0;i<5;i++){const y=-6-i*14.5,x=15-(i*3.05);line(g,T('#1f7a70'),6,[44+x,y],[72+x,y]);line(g,T('#4fb5a8'),3,[44+x,y-1],[72+x,y-1])}
 for(const x of[-6,74]){rr(g,x-5,-132,10,136,4,goT);rr(g,x-4,-132,5.5,135,3,go)}
 // vách trước có cửa tròn
 rr(g,36,-108,36,30,5,T('#1f7a70'));rr(g,38,-108,32,27,4,T('#4fb5a8'));ell(g,54,-95,8,8,T('#d5f2ea'));
 // máng trượt, uốn về bên trái phía trước
 const m=(dx,dy)=>{g.moveTo(-2+dx,-80+dy);g.bezierCurveTo(-34+dx,-76+dy,-52+dx,-18+dy,-104+dx,-3+dy)};g.lineCap='butt';g.lineJoin='round';
 g.fillStyle=vT;g.beginPath();m(0,0);g.lineTo(-104,20);g.bezierCurveTo(-46,12,-22,-36,24,-60);g.closePath();g.fill();
 g.fillStyle=v;g.beginPath();m(0,2);g.lineTo(-104,13);g.bezierCurveTo(-48,4,-26,-46,22,-68);g.closePath();g.fill();
 g.fillStyle=T('#ffe48f',.3);g.beginPath();g.moveTo(4,-76);g.bezierCurveTo(-30,-66,-50,-12,-98,2);g.lineTo(-98,8);g.bezierCurveTo(-46,-2,-28,-50,12,-71);g.closePath();g.fill();
 g.lineCap='round';g.strokeStyle=RT;g.lineWidth=8;g.beginPath();g.moveTo(-104,14);g.bezierCurveTo(-48,5,-26,-44,24,-68);g.stroke();g.strokeStyle=R;g.lineWidth=5;g.stroke();g.strokeStyle=RT;g.lineWidth=7;g.beginPath();m(0,-2);g.stroke();g.strokeStyle=R;g.lineWidth=4.4;g.stroke();
 // mái
 poly(g,RT,[-22,-126],[34,-176],[90,-126]);for(let i=0;i<6;i++){const a=-20+i*18,b=a+18;poly(g,i%2?T('#fffaf0',.3):R,[34,-174],[b,-130],[a,-130])}for(let i=0;i<6;i++){const a=-20+i*18;g.fillStyle=i%2?T('#efe2d4',.3):RT;g.beginPath();g.moveTo(a,-131);g.lineTo(a+18,-131);g.lineTo(a+18,-126);g.quadraticCurveTo(a+9,-116,a,-126);g.fill()}
 line(g,T('#8a552d'),3,[34,-174],[34,-198]);poly(g,v,[35,-198],[58,-191],[35,-184])};
const bbVan=(g,T)=>{rr(g,-80,-5,160,11,5,T('#5b3f94',.3));rr(g,-80,-7,160,9,4.5,T('#9a78d8',.3));rr(g,-74,-6,148,2.6,1.3,T('#c9b3f0',.3));for(const s of[-1,1]){rr(g,s*66-13,-12,26,8,4,T('#c98a1e',.35));rr(g,s*66-13,-14,26,7,3.5,T('#ffc93c',.3));line(g,T('#1f7a70'),4.4,[s*46,-6],[s*46,-24]);line(g,T('#2f9a8e'),5,[s*46-6,-25],[s*46+6,-25])}};
const bbDe=(g,T)=>{poly(g,T('#b8402f',.3),[-17,3],[17,3],[7,-21],[-7,-21]);poly(g,T('#e8594a',.3),[-13,0],[8,0],[3,-20],[-6,-20]);ell(g,0,-20,7,6,T('#b8402f',.3))};
const nguaLX=(g,T)=>{g.strokeStyle=T('#6f6885');g.lineWidth=4;g.beginPath();for(let i=0;i<4;i++){g.moveTo(-10,-2-i*5.5);g.quadraticCurveTo(0,2-i*5.5,10,-4.5-i*5.5)}g.stroke();rr(g,-14,-3,28,6,3,T('#5b4a68'))};
const nguaVe=(g,T)=>{const d=T('#a8673c'),m=T('#e0a06a'),l=T('#f5c795'),k=T('#e8594a',.3);// thú nhún hình ngựa con
 g.strokeStyle=k;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-26,-26);g.quadraticCurveTo(-40,-26,-38,-10);g.stroke();
 const th=q=>{g.beginPath();g.ellipse(-2,-22,28+q,15+q,0,0,TAU);g.fill();g.beginPath();g.moveTo(8-q,-26);g.lineTo(16-q,-54);g.lineTo(38+q,-50);g.lineTo(26+q,-16);g.closePath();g.fill();g.beginPath();g.ellipse(32,-54,16+q,11.5+q,.25,0,TAU);g.fill();g.beginPath();g.moveTo(20-q,-60);g.lineTo(22,-76-q*1.5);g.lineTo(31+q,-62);g.fill()};
 g.fillStyle=d;th(2);g.fillStyle=m;th(0);ell(g,42,-51,7.5,7,l,.2);ell(g,45,-52,1.3,1.6,d);ell(g,33,-58,2.4,3.2,'#3a2f48');ell(g,32.4,-59,.9,1.1,'#fff');ell(g,34,-50,3,2,T('#ff9d8e',.3));
 g.fillStyle=k;for(const[x,y,q]of[[22,-68,7],[15,-60,7.5],[11,-50,7.5],[8,-40,7]]){g.beginPath();g.arc(x,y,q,0,TAU);g.fill()}
 g.fillStyle=T('#2f9a8e');g.beginPath();g.ellipse(-6,-31,15,8,0,PI,TAU);g.lineTo(9,-22);g.quadraticCurveTo(-6,-16,-21,-22);g.closePath();g.fill();line(g,T('#ffc93c',.3),2.4,[-20,-23],[-6,-19.5],[8,-23]);line(g,T('#5b4a68'),4,[18,-42],[28,-42])};
const lauDai=(g,T)=>{const d=T('#d1a55e'),m=T('#edc67e'),l=T('#fbe0a6');for(const[x,h]of[[-19,24],[19,24],[0,38]]){rr(g,x-10,-h,20,h+3,3,d);rr(g,x-10,-h,14,h+2,3,m);for(const a of[-7,0,7])rr(g,x+a-2.6,-h-5,5.2,8,1.5,a<0?l:m)}g.fillStyle=T('#a8773c');g.beginPath();g.roundRect(-5,-14,10,17,[5,5,0,0]);g.fill();line(g,T('#8a552d'),2,[0,-42],[0,-58]);poly(g,T('#e8594a',.3),[1,-58],[13,-54],[1,-49]);
 poly(g,T('#1f7a70'),[36,-13],[56,-13],[53,5],[39,5]);poly(g,T('#4fb5a8'),[37,-12],[51,-12],[49,4],[40,4]);ell(g,46,-13,10,3,T('#fbe0a6'));line(g,T('#e8594a',.3),4,[60,2],[70,-12]);ell(g,59,3,5,3.4,T('#b8402f',.3))};
const BONG=[];for(let i=0;i<=14;i++){const u=i/14;BONG.push([-190+u*380,-150+sin(u*PI)*26*(1)+(i%2?5:0)])}
const dayDen=(g,T,M,n)=>{if(n)for(const[x,y]of BONG)quang(g,x,y+5,21,21,.8);for(const s of[-1,1]){rr(g,s*192-5,-158,10,160,4,T('#8a552d'));rr(g,s*192-4,-158,5,159,3,T('#d79c62'));ell(g,s*192,-160,7.5,6.5,T('#ffc93c',.25))}g.strokeStyle=T('#6b5568');g.lineWidth=2.2;g.beginPath();for(let i=0;i<=28;i++){const u=i/28;g.lineTo(-190+u*380,-154+sin(u*PI)*26)}g.stroke();
 BONG.forEach(([x,y],i)=>{const f=['#ff8a7a','#ffd45a','#7fd6c4','#c9a8ff'][i%4];rr(g,x-2.5,y-5,5,6,1.5,T('#5b4a68'));ell(g,x,y+5,5.6,6.6,n?mix(f,'#fff3cf',.55):f);ell(g,x-1.6,y+3,1.7,2.2,'#ffffffcc')})};

/* ================= GHÉP ================= */
/** Hạt bay: đom đóm ban đêm; ban ngày là chuồn chuồn ở hồ, bướm ở vườn. */
function bay(g,id,n,t){if(toi(n)){for(let i=0;i<7;i++){const p=i*2.4,x=-198+i*66+sin(t*.4+p)*26,y=-190+((i*53)%130)+sin(t*.5+p*1.7)*16,a=max(0,sin(t*1.4+i*2.1));if(t&&a<.05)continue;const k=t?a:.8;quang(g,x,y-20,13,13,k*.75);g.globalAlpha=k;ell(g,x,y-20,2,2,'#fff8d0');g.globalAlpha=1}return}
 if(id=='vuon')for(let i=0;i<5;i++){const p=i*1.9;buom(g,[-120,118,-96,124,30][i]+sin(t*.55+p)*34,[-190,-184,-92,-88,-150][i]+sin(t*.9+p*2)*12+sin(t*3+p)*3,i,t,1.05,T0)}
 if(id=='ho')for(let i=0;i<2;i++){const x=(i?96:-90)+sin(t*.6+i*2)*44,y=(i?-128:-112)+sin(t*1.1+i)*9,s=cos(t*.6+i*2)>0?1:-1;g.save();g.translate(x,y);g.scale(s,1);g.fillStyle='#e6fbffcc';const v=t?abs(sin(t*22+i)):.8;for(const a of[-1,3]){g.beginPath();g.ellipse(a,-4-v*2,3,8*(.5+v*.5),-.35,0,TAU);g.fill()}line(g,i?'#2f9a8e':'#e8594a',2.6,[-13,1],[5,0]);ell(g,6,0,2.8,2.6,i?'#1f7a70':'#b8402f');g.restore()}}
const den=(y,rx,a)=>(g,n)=>{if(toi(n))quang(g,0,y,rx,rx,a)};
// [tên, x, y, rộng, cao, ax, ay, hàm vẽ, bóng [dx,rx,ry]|0, phần động (g,n,t), vùng chặn [rx,ry]|0]
const VAT={
 ho:[['thac',20,-94,132,96,66,84,thac,[2,64,14],(g,n,t)=>{g.fillStyle=toi(n)?'#c9dcf5b0':'#ffffffd0';for(let i=0;i<6;i++){const u=(t*.9+i*.37)%1,y=-66+u*58;g.fillRect([-6,3,9,-2,6,0][i]*(1+u*.5)-1.3,y,2.6,min(9,-y))}},[58,10]],
  ['lieu',-158,-86,184,190,92,182,lieu,[6,58,15],0,[17,8]],['nghi',168,-82,156,160,56,146,choNghi,[4,54,12],0,[44,9]],
  ['dentrai',-96,-70,96,100,48,90,denDa,[3,18,6],0,[14,6]],['denphai',136,-70,96,100,48,90,denDa,[3,18,6],0,[14,6]],
  ['causau',CAU.x,CAU.y0,232,132,116,74,cauSau,0,0,0],['cautruoc',CAU.x,CAU.y1,232,76,116,72,(g,T)=>lanCan(g,T,1),0,0,0]],
 vuon:[['vom',0,-116,226,206,113,200,vom,[4,88,10],(g,n)=>{if(toi(n)){quang(g,-92,-104,56,56,.6);quang(g,92,-104,56,56,.6);quang(g,0,4,96,30,.35)}},0],
  ['huong',-150,-116,96,114,48,106,huong,[3,38,9],0,[34,8]],['huong',152,-116,96,114,48,106,huong,[3,38,9],0,[34,8]],
  ['tho',0,8,76,124,38,118,tho,[4,34,10],0,[48,25]],['xehoa',208,82,96,56,42,48,xeHoa,[4,38,8],0,[34,8]],
  ['dent',-50,116,32,68,16,64,denThap,[2,12,5],den(-42,44,.6),[9,5]],['dent',50,116,32,68,16,64,denThap,[2,12,5],den(-42,44,.6),[9,5]],['dent',-232,14,32,68,16,64,denThap,[2,12,5],den(-42,44,.6),[9,5]],['dent',232,14,32,68,16,64,denThap,[2,12,5],den(-42,44,.6),[9,5]]],
 san:[['dayden',0,-112,424,176,212,170,dayDen,0,0,0],
  ['xichdu',-124,-44,196,166,98,152,xdKhung,0,xichDu,[90,10]],['truot',112,-44,216,216,112,202,truot,[-8,92,15],0,[78,16]],
  ['ngualx',-4,20,36,30,18,24,nguaLX,[3,26,8],(g,n,t)=>{g.save();g.translate(0,-18);g.rotate(sin(t*2.1)*.09);dan(g,'ngua',110,92,48,82,nguaVe,n);g.restore()},[26,8]],
  ['bbde',-110,80,44,34,22,28,bbDe,[2,74,9],(g,n,t)=>{const u=t?sin(t*1.25):.8;g.save();g.translate(0,-23);g.rotate(max(-.17,min(.17,u*.26)));dan(g,'bbvan',176,46,88,34,bbVan,n);g.restore()},[78,10]],
  ['laudai',122,76,112,72,36,64,lauDai,0,0,[70,30]]]};
const co=o=>[(o.rx||RX)/RX,(o.ry||RY)/RY],coVat=o=>{const[a,b]=co(o);return max(.62,min(1.2,(a+b)/2))};
const NHO=new Map();
/** Vật đứng của một chỗ chơi, giữ lại theo cỡ nên gọi mỗi khung hình cũng được. */
export function vatCho(o){const key=o.id+'|'+o.rx+'|'+o.ry;let L=NHO.get(key);if(L)return L;const[kx,ky]=co(o),q=coVat(o);
 L=(VAT[o.id]||[]).map(([k,x,y,w,h,ax,ay,f,b,d,c])=>{const cau=k.startsWith('cau'),sx=cau?kx:q,sy=cau?ky:q;return{ten:k,x:x*kx,y:y*ky,rong:w*sx,cao:ay*sy,bong:b,chan:c,
  ve(g,{n=0,t=0,rieng}={}){g.save();g.scale(sx,sy);if(rieng){if(d)d(g,n,t);g.restore();return}if(d&&k=='bbde')d(g,n,t),dan(g,k,w,h,ax,ay,f,n);else{dan(g,k,w,h,ax,ay,f,n);if(d)d(g,n,t)}g.restore()}}});
 L.push({ten:'bay',x:0,y:RY*.98*ky,rong:RX*2*kx,cao:220*q,bong:0,chan:0,ve(g,{n=0,t=0}={}){g.save();g.scale(kx,q);bay(g,o.id,n,t);g.restore()}});
 L.sort((a,b)=>a.y-b.y);NHO.set(key,L);return L}
export function veCho(g,o,{n=0}={}){const f={ho:nenHo,vuon:nenVuon,san:nenSan}[o.id];if(!f)return;const[kx,ky]=co(o),q=coVat(o),B=mauN(n).bong;g.save();g.scale(kx,ky);f(g,n);g.restore();
 for(const v of vatCho(o))if(v.bong)ell(g,v.x+v.bong[0]*q,v.y+1,v.bong[1]*q,v.bong[2]*q,B);
 if(o.id=='san')for(const s of[-1,1])ell(g,(-124+s*74)*kx,-44*ky+1,22*q,7*q,B)}
export function veChoDong(g,o,{n=0,t=0}={}){const[kx,ky]=co(o);g.save();g.scale(kx,ky);
 if(o.id=='ho')dongHo(g,n,t);
 else if(o.id=='san'){g.fillStyle=mauN(n).bong;for(const[x,p,v]of[[-32,0,1.75],[32,1.9,1.6]]){const a=t?sin(t*v+p)*.42:.12;g.beginPath();g.ellipse(-124+x,-40+sin(a)*24,19,6,0,0,TAU);g.fill()}if(toi(n)){quang(g,-90,-70,140,60,.3);quang(g,100,-70,140,60,.3)}}
 else if(o.id=='vuon'&&toi(n))for(const[x,y]of[[-50,118],[50,118],[-232,16],[232,16]])quang(g,x,y,54,24,.45);
 g.restore()}
let DO;const trong=(p,x,y)=>{DO??=tam(1,1)[1];return DO.isPointInPath(p,x,y)};
export function duocCho(o,x,y){const[kx,ky]=co(o),X=x/kx,Y=y/ky;if(o.id=='ho'){duongHo();if(abs(X-CAU.x)<CAU.l&&Y>CAU.y0+3&&Y<CAU.y1-3)return true;if(abs(X-CAU.x)<CAU.l-8&&Y>=CAU.y0-6&&Y<=CAU.y1+6)return false;if(trong(PN,X,Y))return false}
 if(o.id=='vuon'){for(const[s,v]of LUONG)if(trong(luong(s,v),X,Y))return false;if(abs(abs(X)-66)<12&&abs(Y+116)<8)return false}
 for(const v of vatCho(o))if(v.chan&&hypot((x-v.x)/v.chan[0],(y-v.y)/v.chan[1])<coVat(o))return false;return true}
export function nangCho(o,x,y){if(o.id!='ho')return 0;const[kx,ky]=co(o),X=x/kx,Y=y/ky;return Y>CAU.y0&&Y<CAU.y1?cong(X)*ky:0}
