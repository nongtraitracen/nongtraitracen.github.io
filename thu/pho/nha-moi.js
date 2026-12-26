// NHÀ PHỐ của thành phố mới: 9 căn vẽ bằng canvas 2D, không ảnh. Gốc (0,0) là giữa đáy nhà.
// veNha(g,id,{n,mo}): n 0 ngày 1 đêm; mo bật thì bảng ở cửa ghi "Mở cửa", không thì "Sắp mở". Hình tĩnh, vẽ một lần rồi giữ lại.
// NHA[id]: ten, w rộng, h cao, cua là x của cửa so với gốc. Khi vẽ ra canvas riêng thì chừa thêm LE quanh hình cho bóng và quầng đèn.
export const LE=34;
export const NHA={
 banh:{ten:'Tiệm bánh',w:218,h:226,cua:-44},
 hoa:{ten:'Tiệm hoa',w:226,h:236,cua:0},
 sach:{ten:'Hiệu sách',w:202,h:246,cua:34},
 ao:{ten:'Thời trang',w:204,h:252,cua:0},
 phim:{ten:'Rạp phim',w:228,h:259,cua:0},
 choi:{ten:'Đồ chơi',w:240,h:242,cua:0},
 tra:{ten:'Quán trà',w:240,h:246,cua:38},
 buu:{ten:'Bưu điện',w:236,h:228,cua:0},
 casino:{ten:'Casino',w:204,h:262,cua:0}, // chỉ mở ban đêm, bảng ở cửa tự đổi theo ngày đêm
};
const TAU=6.2832,FONT='"Baloo 2",sans-serif';
/* ---- màu: ban đêm mọi màu tự ngả xanh tối; trong lòng cửa sổ sáng đèn thì gọi trong đèn() để giữ màu ấm ---- */
let N=0;const KHO=new Map();
const F=f=>{if(!N||typeof f!=='string'||f[0]!=='#')return f;const k=f+N;let v=KHO.get(k);if(v)return v;
 let h=f.slice(1);if(h.length<5)h=[...h].map(a=>a+a).join('');const a=h.slice(6);
 v='#'+[[0,.77,6],[2,.71,8],[4,.80,26]].map(([i,q,b])=>{const c=parseInt(h.slice(i,i+2),16);return Math.min(255,Math.round(c+(c*q+b-c)*N)).toString(16).padStart(2,'0')}).join('')+a;KHO.set(k,v);return v};
const den=f=>{const c=N;N=0;f();N=c};
const toi=()=>N>.4;
/* ---- nét cơ bản ---- */
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=F(f);g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=F(f);g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=F(f);g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=F(f);g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const grad=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),F(c)));return q};
const text=(g,s,x,y,z,f)=>{g.fillStyle=F(f);g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
const leafy=(g,x,y,q,d='#3f8a4c',l='#6cb85c')=>{ell(g,x,y,q,q*.88,d);ell(g,x-q*.25,y-q*.3,q*.62,q*.48,l)};
const bloom=(g,x,y,q,f)=>{for(let a=0;a<5;a++)ell(g,x+Math.cos(a*1.257)*q*.8,y+Math.sin(a*1.257)*q*.7,q*.6,q*.55,f);ell(g,x,y,q*.45,q*.42,f==='#ffd23c'?'#c9742a':'#ffd23c')};
const star=(g,x,y,r,f)=>poly(g,f,...[...Array(10)].map((_,j)=>{const a=-1.571+j*.6283,q=j%2?r*.46:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]}));
/** Hình tự do có viền: ve(g) dựng đường, f màu, v màu viền. */
const hinh=(g,f,v,lw,ve)=>{g.beginPath();ve(g);if(f){g.fillStyle=F(f);g.fill()}if(v){g.strokeStyle=F(v);g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke()}};
const box=(g,x,y,w,h,r,f,v,lw=3)=>hinh(g,f,v,lw,g=>g.roundRect(x,y,w,h,r));
const trong=(g,ve,f)=>{g.save();g.beginPath();ve(g);g.clip();f();g.restore()};
/* ---- phần nhà dùng chung ---- */
/** Tường: viền cùng tông, mép trái sáng, mép phải tối, chân đá. */
const tuong=(g,x,y,w,h,f,v,da='#cdbfb6')=>{box(g,x,y,w,-y,2,f,v);rr(g,x+2,y+2,6,h-4,1,'#ffffff55');rr(g,x+w-13,y+2,11,h-4,1,'#4a3a5a1f');if(da){rr(g,x-3,-9,w+6,10,2,da);rr(g,x-3,-9,w+6,3,2,'#ffffff55')}};
const bong=(g,w)=>{g.fillStyle=N?'#1e1a3d66':'#4a3a5a4d';g.beginPath();g.ellipse(6,3,w/2+7,11,0,0,TAU);g.fill()};
const awn=(g,x0,x1,y,h,A,B,k=16)=>{const m=Math.max(3,Math.round((x1-x0)/k)),w=(x1-x0)/m;for(let i=0;i<m;i++){const a=x0+i*w,f=i%2?B:A;poly(g,f,[a+4*(1-2*i/m),y],[a+w+4*(1-2*(i+1)/m),y],[a+w,y+h],[a,y+h]);g.fillStyle=F(f);g.beginPath();g.arc(a+w/2,y+h,w/2,0,Math.PI);g.fill()}g.fillStyle='#0000001c';g.fillRect(x0,y+h-3,x1-x0,3)};
const kinh=(g,y,h)=>{const c=N>.4,o=N;N=0;const q=c?grad(g,y,y+h,'#ffe9a0','#ffb84e'):grad(g,y,y+h,'#9ddcf0','#dff5f3');N=o;return q};
/** Cửa sổ chữ thập; hoa: màu bồn hoa hoặc không. vom: bán kính bo trên. */
const win=(g,x,y,w,h,{fr='#fff8ea',v='#b59a80',hoa=null,vom=2}={})=>{box(g,x-w/2-4,y-4,w+8,h+8,[vom+3,vom+3,3,3],fr,v,2);g.fillStyle=kinh(g,y,h);g.beginPath();g.roundRect(x-w/2,y,w,h,[vom,vom,1,1]);g.fill();
 if(!toi())poly(g,'#ffffff88',[x-w/2,y+h*.62],[x-w*.02,y+1],[x+w*.2,y+1],[x-w/2,y+h*.9]);else den(()=>{for(const s of[-1,1])poly(g,'#fff3d0aa',[x+s*w/2,y+vom*.6],[x+s*w*.14,y+1],[x+s*w/2,y+h*.8])});
 rr(g,x-1.3,y,2.6,h,0,fr);rr(g,x-w/2,y+h*.44,w,2.6,0,fr);
 if(hoa){rr(g,x-w/2-6,y+h+4,w+12,7,2,'#a5623a');for(let i=0,m=Math.round(w/7);i<=m;i++){const a=x-w/2-2+i*(w+4)/m;leafy(g,a,y+h+2,4.4);if(i%2)bloom(g,a,y+h-1,2.8,hoa[(i>>1)%hoa.length])}}};
/** Tủ kính: khung v, trong lòng do ve() bày, có vệt sáng. */
const tu=(g,x,y,w,h,v,ve,nen=['#fff3d6','#f6d9a8'])=>{box(g,x-4,y-4,w+8,h+8,4,v,null);trong(g,g=>g.rect(x,y,w,h),()=>{const o=N;N=0;g.fillStyle=o>.4?grad(g,y,y+h,'#ffedb0','#ffbc58'):grad(g,y,y+h,...nen);g.fillRect(x,y,w,h);ve();if(o<=.4){poly(g,'#ffffff55',[x+w*.1,y+h],[x+w*.42,y],[x+w*.56,y],[x+w*.24,y+h]);poly(g,'#ffffff44',[x+w*.3,y+h],[x+w*.62,y],[x+w*.67,y],[x+w*.35,y+h])}N=o});rr(g,x-7,y+h+2,w+14,6,2,v);rr(g,x-7,y+h+2,w+14,2,2,'#ffffff44')};
/** Cửa ra vào cao 80. */
const cua=(g,x,mo,{w=44,v='#6b3d28',f='#a8683f',vom=9,doi=false}={})=>{rr(g,x-w/2-5,-85,w+10,85,[vom+4,vom+4,0,0],v);rr(g,x-w/2,-80,w,80,[vom,vom,0,0],f);rr(g,x-w/2,-80,3.5,80,[vom,0,0,0],'#ffffff33');
 const o=(a,b)=>{g.fillStyle=kinh(g,-72,42);g.beginPath();g.roundRect(a,-72,b,40,[Math.max(2,vom-3),Math.max(2,vom-3),2,2]);g.fill();if(!toi())poly(g,'#ffffff88',[a,-44],[a+b*.6,-71],[a+b*.85,-71],[a,-34]);rr(g,a,-26,b,16,2,'#0000001c')};
 if(doi){o(x-w/2+5,w/2-8);o(x+3,w/2-8);rr(g,x-1.2,-80,2.4,80,0,v);for(const s of[-1,1])ell(g,x+s*5,-28,2.3,2.3,'#ffd23c')}else{o(x-w/2+6,w-12);ell(g,x+w/2-6,-28,2.5,2.5,'#ffd23c')}
 rr(g,x-w/2-10,-3,w+20,6,2,'#d9cbc0');rr(g,x-w/2-10,-3,w+20,2,2,'#ffffff66');
 // bảng nhỏ treo ở cửa
 const c=N;N*=.25;line(g,'#5a3428',1.3,[x-13,-55],[x,-64],[x+13,-55]);box(g,x-20,-56,40,16,4,mo?'#e3f3c8':'#fff6df',mo?'#4f8a3c':'#8a5a3a',2);text(g,mo?'Mở cửa':'Sắp mở',x,-47.2,9.6,mo?'#35682a':'#7a4326');N=c};
const bien=(g,x,y,w,h,v,f,c,s,z)=>{rr(g,x-w/2+2,y+3,w,h,8,'#4a3a5a33');const o=N;N=o*.25;box(g,x-w/2,y,w,h,8,f,v,3.5);rr(g,x-w/2+5,y+3,w-10,2.5,1,'#ffffff55');text(g,s,x,y+h/2+1.2,z,c);N=o};
/** Mái ngói vảy trong một hình bất kỳ. */
const ngoi=(g,ve,x0,x1,y0,y1,C,v,m=5)=>{trong(g,ve,()=>{rr(g,x0,y0,x1-x0,y1-y0,0,C[1]);const h=(y1-y0)/m;for(let j=0;j<=m;j++){const y=y0+j*h;for(let x=x0-8+(j%2)*8,i=0;x<x1+8;x+=16,i++){g.fillStyle=F(C[(i*7+j*3)%5===0?2:(i+j)%3?0:1]);g.beginPath();g.ellipse(x,y,8.6,h*.95,0,0,Math.PI);g.fill()}g.fillStyle='#00000014';g.fillRect(x0,y,x1-x0,1.5)}});hinh(g,null,v,3,ve)};
/** Quầng đèn ban đêm. */
const quang=(g,x,y,r,a=.34)=>{if(N<.2)return;const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,`rgba(255,214,130,${a*N})`);q.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const vung=(g,x,w)=>{if(N<.2)return;g.save();g.translate(x,4);g.scale(1,.22);quang(g,0,0,w,.5);g.restore()};
const chau=(g,x,y,k,hoa,c='#c9804f')=>{for(const[a,b]of[[-7,-19],[7,-19],[0,-25]])leafy(g,x+a*k,y+b*k,8*k);hoa.forEach((f,i)=>bloom(g,x+(i-(hoa.length-1)/2)*8*k,y-(24+(i%2)*6)*k,3.6*k,f));poly(g,c,[x-10*k,y-14*k],[x+10*k,y-14*k],[x+7*k,y],[x-7*k,y]);rr(g,x-12*k,y-17*k,24*k,5*k,2,c);rr(g,x-12*k,y-17*k,24*k,2*k,1,'#ffffff44')};

/** Chất bài: co, ro, chuon, bich; r là nửa chiều cao. */
const chat=(g,k,x,y,r,f)=>{g.save();g.translate(x,y);g.scale(r,r);g.fillStyle=F(f);g.beginPath();
 if(k==='ro'){g.moveTo(0,-1);g.lineTo(.74,0);g.lineTo(0,1);g.lineTo(-.74,0)}
 else if(k==='chuon'){for(const[a,b]of[[0,-.5],[-.48,.16],[.48,.16]]){g.moveTo(a+.44,b);g.arc(a,b,.44,0,TAU)}g.moveTo(0,-.2);g.lineTo(.34,1);g.lineTo(-.34,1)}
 else{const q=k==='co'?1:-1;g.moveTo(0,q);g.bezierCurveTo(-.5,q*.5,-.98,q*.2,-.95,q*-.35);g.bezierCurveTo(-.9,q*-1.02,-.15,q*-1.02,0,q*-.42);g.bezierCurveTo(.15,q*-1.02,.9,q*-1.02,.95,q*-.35);g.bezierCurveTo(.98,q*.2,.5,q*.5,0,q);if(q<0){g.moveTo(0,.1);g.lineTo(-.36,1);g.lineTo(.36,1)}}
 g.closePath();g.fill();g.restore()};
/** Bóng đèn quanh bảng hiệu casino, đi một vòng theo chiều kim đồng hồ (36 bóng). */
const DEN=[...[...Array(14)].map((_,i)=>[-82.5+i*12.69,-159.5]),...[1,2,3].map(i=>[82.5,-159.5+i*10.25]),...[...Array(14)].map((_,i)=>[82.5-i*12.69,-118.5]),...[1,2,3].map(i=>[-82.5,-118.5-i*10.25])].filter(p=>p[0]>-83);
/** Đêm, mỗi khung hình: bóng đèn chạy quanh bảng hiệu casino. Gốc giữa đáy nhà. t=0 thì đứng yên. */
export function denCasino(g,t){const b=Math.floor(t*6)%3;for(const[r,f]of[[4.6,'#ffb84055'],[2.5,'#fff8d2']]){g.fillStyle=f;g.beginPath();DEN.forEach(([x,y],i)=>{if((i-b+3)%3<2){g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}});g.fill()}}

/* ================= 9 CĂN ================= */
const VE={
/* Tiệm bánh: mái là ổ bánh mì */
banh(g,mo){bong(g,200);
 tuong(g,-86,-128,172,128,'#f8dfb2','#b98a52');for(const[x,y]of[[-76,-22],[70,-90],[-10,-26],[74,-30]])rr(g,x,y,13,6,1.5,'#ebc68c');
 rr(g,50,-216,24,52,2,'#b97a52');for(let j=0;j<4;j++)rr(g,53+(j%2)*8,-206+j*10,9,5,1,'#a3643f');box(g,46,-222,32,9,3,'#e5c19a','#8f5a38',2.5);
 const o=g=>{g.moveTo(-90,-122);g.bezierCurveTo(-112,-126,-110,-164,-86,-176);g.bezierCurveTo(-60,-206,60,-206,86,-176);g.bezierCurveTo(110,-164,112,-126,90,-122);g.closePath()};
 hinh(g,'#d9924a','#8f5526',4,o);trong(g,o,()=>{ell(g,-6,-186,96,32,'#e9ad62');ell(g,0,-114,118,14,'#b9743a');
  for(const x of[-66,-36,38,68]){g.save();g.translate(x,-168);g.rotate(.5);ell(g,0,0,8,23,'#b9743a');ell(g,1,-1,5.5,19.5,'#ffe2a8');g.restore()}ell(g,-58,-190,16,3.5,'#ffffff55',-.3)});
 ell(g,0,-164,20,20,'#8f5526');ell(g,0,-164,16.5,16.5,'#fff3d6');g.fillStyle=kinh(g,-177,26);g.beginPath();g.arc(0,-164,13,0,TAU);g.fill();rr(g,-1.3,-177,2.6,26,0,'#fff3d6');rr(g,-13,-165.3,26,2.6,0,'#fff3d6');
 tu(g,-2,-70,76,48,'#8f5a34',()=>{rr(g,-2,-48,76,3,0,'#c98a4c');for(let i=0;i<4;i++){ell(g,9+i*19,-54,8,6,['#d9924a','#e6b06a'][i%2]);for(const a of[-3,1,5])line(g,'#fff0c8',1.3,[7+i*19+a-1,-58],[9+i*19+a-1,-54])}
  // bánh kem ba tầng, ổ mì, bánh vòng
  rr(g,24,-33,26,11,3,'#fff6ee');rr(g,28,-41,18,9,3,'#ffc2cf');ell(g,37,-43,3,3,'#e8594a');for(let i=0;i<4;i++)ell(g,27+i*6.7,-32,3.3,3,'#ffc2cf');ell(g,11,-28,9,6,'#d9924a');ell(g,9,-30,6,2.4,'#f0bd78');ell(g,62,-29,8,7,'#a9653a');ell(g,62,-30,8,6,'#ff9dbd');ell(g,62,-30,2.6,2,'#fff0d0')});
 cua(g,-44,mo,{v:'#8f5a34',f:'#c98a52'});
 awn(g,-88,88,-106,15,'#b9743a','#fff6e4',16);bien(g,0,-131,122,27,'#7a4726','#fff0c8','#7a4326','Tiệm bánh',18);
 // biển bánh sừng bò treo bên hông
 line(g,'#7a4726',3,[86,-92],[102,-92]);line(g,'#7a4726',1.5,[96,-92],[96,-84]);g.save();g.translate(95,-74);for(const[a,b,q,r]of[[-9,3,6,.7],[-5,-3,7,.35],[2,-4,7.5,0],[8,0,6,-.6]])ell(g,a,b,q,q*.86,'#a9653a',r),ell(g,a-.6,b-1,q*.74,q*.6,'#efb465',r);g.restore();
 chau(g,-86,4,.9,['#ffd23c','#fff','#ffd23c'],'#b9743a');quang(g,36,-46,60);quang(g,-44,-52,42);quang(g,0,-164,30);vung(g,-20,96)},

/* Tiệm hoa: nhà kính */
hoa(g,mo){bong(g,208);tuong(g,-86,-112,172,112,'#f4f3e2','#8fa06c');for(let i=0;i<10;i++)rr(g,-80+i*17.5,-109,1.5,100,0,'#dfe2c4');
 const o=g=>{g.moveTo(-98,-110);g.lineTo(-78,-166);g.lineTo(0,-208);g.lineTo(78,-166);g.lineTo(98,-110);g.closePath()};
 trong(g,o,()=>{const c=toi();den(()=>{g.fillStyle=c?grad(g,-208,-110,'#ffeeb4','#ffc766'):grad(g,-208,-110,'#c5ebf2','#eef9ee');g.fillRect(-100,-210,200,102)});
  const cay=()=>{for(const[x,q]of[[-74,15],[-52,20],[-28,14],[30,15],[54,21],[76,14]]){line(g,'#4f8a3c',2.5,[x,-108],[x,-108-q]);leafy(g,x,-112-q*.8,q*.9,c?'#6f9a3e':'#6fb35c',c?'#a3bf55':'#9bd673')}for(const[x,y,f]of[[-58,-136,'#ff9dbd'],[-46,-128,'#fff'],[52,-138,'#c9a2ee'],[62,-128,'#ffd23c'],[-76,-124,'#c9a2ee'],[30,-124,'#ff9dbd']])bloom(g,x,y,4.6,f)};den(cay);
  if(!c){poly(g,'#ffffff77',[-70,-110],[-28,-195],[-14,-202],[-50,-110]);poly(g,'#ffffff55',[20,-110],[48,-184],[56,-180],[32,-110])}});
 for(const x of[-49,0,49])line(g,'#ffffff',3,[x,-110],[x,-208+Math.abs(x)*.54]);line(g,'#ffffff',3,[-78,-166],[78,-166]);line(g,'#ffffff',3,[-88,-138],[88,-138]);hinh(g,null,'#5c8f45',7,o);hinh(g,null,'#a5cf80',2,o);
 // hoa tulip trên nóc
 line(g,'#5c8f45',4,[0,-208],[0,-218]);ell(g,-7,-212,7,3,'#6cb85c',.5);ell(g,7,-212,7,3,'#6cb85c',-.5);hinh(g,'#b98be0','#7a4fa8',2.5,g=>{g.moveTo(-9,-234);g.lineTo(-4,-228);g.lineTo(0,-236);g.lineTo(4,-228);g.lineTo(9,-234);g.quadraticCurveTo(11,-216,0,-216);g.quadraticCurveTo(-11,-216,-9,-234)});
 for(const s of[-1,1])tu(g,s*56-21,-68,42,42,'#5c8f45',()=>{const x=s*56;for(const[a,b,f]of[[-12,0,'#ff9dbd'],[0,-6,'#ffd23c'],[12,0,'#c9a2ee']]){line(g,'#4f8a3c',2,[x+a,-28],[x+a,-44+b]);bloom(g,x+a,-46+b,6,s<0?f:{'#ff9dbd':'#fff','#ffd23c':'#ff8fa8','#c9a2ee':'#ffd23c'}[f]);rr(g,x+a-5,-37,10,11,2,['#8fc4de','#fff6e4','#e6a868'][(a+12)/12])}},['#e6f5e4','#fdf3da']);
 cua(g,0,mo,{v:'#5c8f45',f:'#8fbf68',vom:20});
 awn(g,-90,90,-105,13,'#a98ad6','#fbf6ff',15);bien(g,0,-130,112,26,'#5c8f45','#fbfbea','#3f6a30','Tiệm hoa',18);
 // dây leo góc trái
 for(const[x,y,q]of[[-88,-20,8],[-90,-34,7],[-86,-46,8],[-91,-60,7],[-87,-73,7],[-91,-86,6]])leafy(g,x,y,q);for(const[x,y]of[[-85,-28],[-92,-52],[-85,-80]])bloom(g,x,y,3.6,'#fff');
 // kệ xô hoa trước cửa
 for(const[x,f]of[[-94,['#ffd23c','#ffd23c','#fff']],[-66,['#ff9dbd','#fff','#ff9dbd']],[62,['#c9a2ee','#fff','#c9a2ee']],[90,['#ff9d5c','#ffd23c','#ff9d5c']]])chau(g,x,6,1,f,['#8fb4c9','#a9c4d0'][x<0?0:1]);
 quang(g,-56,-46,44);quang(g,56,-46,44);quang(g,0,-150,90,.22);vung(g,0,100)},

/* Hiệu sách: mái là quyển sách úp */
sach(g,mo){bong(g,176);
 poly(g,'#8fa9cc',[-74,-156],[0,-222],[74,-156]);tuong(g,-74,-160,148,160,'#8fa9cc','#4a6694');rr(g,-72.5,-163,145,8,0,'#8fa9cc');for(let j=0;j<16;j++)for(let i=0;i<9;i++)if((i*5+j*3)%8===0)rr(g,-68+i*16+(j%2)*6,-152+j*9,13,6,1,'#7f9ac0');
 // trang giấy rồi bìa
 for(const s of[-1,1]){poly(g,'#fff6df',[0,-226],[s*92,-154],[s*85,-141],[0,-208]);for(const k of[4,8])line(g,'#d9c6a0',1.2,[0,-223+k*1.5],[s*(90-k*.7),-153+k]);hinh(g,'#3f5f96','#2c4470',3,g=>{g.moveTo(0,-242);g.lineTo(s*98,-164);g.lineTo(s*92,-153);g.lineTo(0,-225);g.closePath()});line(g,'#ffcf5a',2,[s*8,-229],[s*88,-164])}
 rr(g,-7,-245,14,20,5,'#2c4470');rr(g,-4,-242,3,13,1,'#ffffff44');poly(g,'#ffc93c',[4,-228],[13,-222],[13,-194],[8.5,-199],[4,-196]);
 ell(g,0,-180,15,15,'#fff6df');g.fillStyle=kinh(g,-191,22);g.beginPath();g.arc(0,-180,11.5,0,TAU);g.fill();rr(g,-1.2,-191.5,2.4,23,0,'#fff6df');rr(g,-11.5,-181.2,23,2.4,0,'#fff6df');
 for(const x of[-40,40])win(g,x,-155,24,27,{v:'#4a6694'});
 tu(g,-66,-72,64,54,'#5a3f34',()=>{const M=['#e07a5a','#4f86b8','#ffcf5a','#6fae6a','#a583c9','#f2ead2','#3f5f96'];rr(g,-66,-72,64,54,0,'#e2ae6c');for(let j=0;j<3;j++){for(let x=-64,i=0;x<-5;i++){const w=4+(i*3+j)%3,h=11+(i*5+j*2)%4;rr(g,x,-56+j*18-h,w,h,.8,M[(i*3+j*2)%7]);rr(g,x+1,-56+j*18-h+3,w-2,1.2,0,'#ffffff99');x+=w+.7}rr(g,-66,-56+j*18,64,3,0,'#8f5a34')}});
 cua(g,34,mo,{v:'#5a3f34',f:'#8a6248',vom:4});
 awn(g,-76,76,-100,13,'#3f5f96','#fff6e4',15);bien(g,0,-122,112,24,'#2c4470','#ffe9b0','#2c4470','Hiệu sách',17);
 // chồng sách cạnh cửa
 for(const[i,f]of['#6fae6a','#e0a04a','#a583c9','#4f86b8'].entries()){const x=80+(i%2)*3-2,w=28-i*2;box(g,x-w/2,-7-i*8+4,w,8,2,f,'#4a3f5a',1.6);rr(g,x-w/2+4,-4.5-i*8+4,w-5,3,0,'#fff6df')}
 // giá báo bên trái
 line(g,'#5a3f34',3,[-94,4],[-86,-34]);line(g,'#5a3f34',3,[-74,4],[-82,-34]);poly(g,'#7a5a44',[-94,-2],[-74,-2],[-79,-33],[-89,-33]);for(const[y,w]of[[-12,16],[-24,12]]){rr(g,-84-w/2,y-7,w,9,1,y<-20?'#ffd98a':'#cfe3f0');rr(g,-84-w/2+2,y-5,w-4,2,0,'#e07a5a')}
 quang(g,-34,-46,54);quang(g,34,-52,42);quang(g,0,-180,28);for(const x of[-40,40])quang(g,x,-138,34,.25);vung(g,0,84)},

/* Thời trang: mái Mansard tím, móc áo trên nóc */
ao(g,mo){bong(g,190);tuong(g,-82,-158,164,158,'#ddcbee','#8e6fb0');for(let i=0;i<8;i++)rr(g,-72+i*20.5,-154,7,146,0,'#d2bce6');
 const o=g=>{g.moveTo(-94,-154);g.quadraticCurveTo(-76,-164,-70,-206);g.lineTo(70,-206);g.quadraticCurveTo(76,-164,94,-154);g.closePath()};ngoi(g,o,-96,96,-206,-154,['#8667ab','#785a9c','#9a7dbd'],'#583d7a',4);
 box(g,-76,-212,152,9,3,'#f4e6c2','#583d7a',2.5);box(g,-97,-158,194,8,3,'#fff8ee','#8e6fb0',2.5);
 for(const x of[-42,42]){hinh(g,'#fff8ee','#583d7a',2.5,g=>{g.moveTo(x-17,-160);g.lineTo(x-17,-180);g.arc(x,-180,17,Math.PI,0);g.lineTo(x+17,-160);g.closePath()});g.fillStyle=kinh(g,-192,30);g.beginPath();g.moveTo(x-11,-162);g.lineTo(x-11,-180);g.arc(x,-180,11,Math.PI,0);g.lineTo(x+11,-162);g.fill();rr(g,x-1.2,-191,2.4,29,0,'#fff8ee');rr(g,x-11,-178,22,2.4,0,'#fff8ee')}
 // móc áo và váy trên nóc
 g.strokeStyle=F('#c9963a');g.lineWidth=3;g.lineCap='round';g.beginPath();g.arc(0,-245,4.5,Math.PI,1.6);g.lineTo(0,-235);g.stroke();line(g,'#c9963a',3.5,[-18,-226],[0,-235],[18,-226]);hinh(g,'#ffc93c','#a8752a',2.5,g=>{g.moveTo(-9,-230);g.quadraticCurveTo(0,-223,9,-230);g.lineTo(13,-224);g.lineTo(8,-216);g.quadraticCurveTo(12,-206,22,-198);g.quadraticCurveTo(0,-190,-22,-198);g.quadraticCurveTo(-12,-206,-8,-216);g.lineTo(-13,-224);g.closePath()});rr(g,-8,-218,16,4,1,'#fff6df');
 for(const s of[-1,1]){rr(g,s*73-2,-136,4,14,1,'#c9963a');ell(g,s*73,-138,5.5,6.5,'#c9963a');const c=N;N=0;ell(g,s*73,-138,4,5,c>.4?'#ffe9a0':'#fff6df');N=c;quang(g,s*73,-138,26,.4)}rr(g,-81,-112,162,4,1,'#c4a8dc');
 // hai tủ kính có ma nơ canh
 const mn=(x,f,k)=>{line(g,'#8a6a5a',2.5,[x,-36],[x,-22]);ell(g,x,-21,9,2.5,'#8a6a5a');ell(g,x,-66,5,5.5,'#f0d2b0');rr(g,x-2,-62,4,5,0,'#f0d2b0');if(k)poly(g,f,[x-9,-57],[x+9,-57],[x+6,-46],[x+15,-28],[x-15,-28],[x-6,-46]);else{poly(g,f,[x-11,-57],[x+11,-57],[x+14,-42],[x+9,-41],[x+9,-34],[x-9,-34],[x-9,-41],[x-14,-42]);poly(g,'#fff',[x-4,-57],[x+4,-57],[x,-48]);rr(g,x-8,-34,16,8,0,'#5a6a9a')}rr(g,x-6,-47,12,2.5,0,'#ffffffaa')};
 tu(g,-76,-76,42,56,'#6b4a8c',()=>mn(-55,'#5fa9c9',1),['#fbf0ff','#eed9f4']);tu(g,34,-76,42,56,'#6b4a8c',()=>mn(55,'#f0b040',0),['#fbf0ff','#eed9f4']);
 cua(g,0,mo,{v:'#6b4a8c',f:'#a98ac4',vom:18});
 awn(g,-84,84,-105,13,'#7f60a6','#fff8ee',14);bien(g,0,-141,124,27,'#583d7a','#fff3d6','#583d7a','Thời trang',18);
 for(const s of[-1,1]){leafy(g,s*92,-20,10);leafy(g,s*92,-34,8);leafy(g,s*92,-45,5.5);rr(g,s*92-9,-14,18,18,2,'#fff8ee');rr(g,s*92-9,-14,18,4,1,'#c9963a')}
 for(const s of[-1,1]){quang(g,s*55,-48,46);quang(g,s*42,-178,28,.25)}quang(g,0,-52,40);vung(g,0,94)},

/* Rạp phim: mặt tiền giật cấp, bảng đèn */
phim(g,mo){bong(g,224);const c='#565c9c',v='#343866';
 tuong(g,-108,-150,216,150,c,v);box(g,-76,-186,152,60,2,c,v);box(g,-36,-222,72,90,3,'#676eb0',v);rr(g,-106,-140,212,18,0,c);rr(g,-74,-150,148,24,0,c);
 for(const[x,y,w]of[[-112,-155,40],[72,-155,40],[-80,-191,48],[32,-191,48],[-40,-227,80]]){box(g,x,y,w,8,2,'#ffcf6a',v,2.5)}
 for(const x of[-98,-88,88,98])rr(g,x-2,-145,4,40,1,'#ffcf6a');for(const x of[-62,-52,52,62])rr(g,x-2,-180,4,48,1,'#ffcf6a');
 // cuộn phim trên nóc
 ell(g,0,-196,29,29,v);ell(g,0,-196,25.5,25.5,'#fff3d6');for(let i=0;i<5;i++){const a=-1.571+i*1.2566;ell(g,Math.cos(a)*14.5,-196+Math.sin(a)*14.5,6.6,6.6,toi()?'#7a78b8':'#8b90c8')}ell(g,0,-196,4,4,v);
 star(g,0,-243,15,'#a8702a');star(g,0,-243,11.5,'#ffcf3a');
 // hộp bắp rang trên vai phải, bảng quay trên vai trái
 for(const[x,y,q]of[[83,-187,7],[92,-191,8],[101,-187,7],[88,-181,6],[97,-181,6]])ell(g,x,y,q+1.6,q+1.3,'#c9923a'),ell(g,x,y,q,q*.9,'#fff0b8');trong(g,g=>{g.moveTo(75,-182);g.lineTo(109,-182);g.lineTo(104,-155);g.lineTo(80,-155);g.closePath()},()=>{for(let i=0;i<5;i++)rr(g,75+i*7,-182,7,28,0,i%2?'#fff':'#e8706a')});
 g.save();g.translate(-92,-157);box(g,-17,-24,34,24,3,'#3a3f5c','#23263f',2);rr(g,-13,-13,26,2,0,'#fff');rr(g,-13,-8,18,2,0,'#ffffff99');g.translate(-17,-25);g.rotate(-.24);trong(g,g=>g.roundRect(0,-8,35,8,2),()=>{rr(g,0,-8,35,8,0,'#23263f');for(let i=0;i<4;i++)poly(g,'#fff',[2+i*10,-8],[7+i*10,-8],[4+i*10,0],[-1+i*10,0])});g.restore();
 bien(g,0,-158,122,28,'#343866','#ffcf4a','#4a2f5e','Rạp phim',20);
 // áp phích
 const ap=(x,A,ve)=>{box(g,x-19,-78,38,54,3,'#ffcf6a',v,2.5);den(()=>{rr(g,x-15,-74,30,46,1,A);ve(x)})};
 ap(-72,'#8fd0ea',x=>{ell(g,x,-32,17,7,'#7cc257');poly(g,'#ff8a2b',[x-6,-58],[x+6,-58],[x,-38]);for(const a of[-4,0,4])line(g,'#4f9a3c',2.5,[x,-58],[x+a,-66]);poly(g,'#fff',[x-14,-52],[x-5,-55],[x-4,-49]);poly(g,'#fff',[x+14,-52],[x+5,-55],[x+4,-49])});
 ap(72,'#4a3f7a',x=>{ell(g,x,-50,11,11,'#ffe08a');ell(g,x+4,-53,9,9,'#4a3f7a');star(g,x+7,-62,3,'#fff');star(g,x-9,-66,2.4,'#fff');poly(g,'#2f2756',[x-15,-28],[x-15,-34],[x-6,-40],[x+3,-33],[x+15,-38],[x+15,-28])});
 cua(g,0,mo,{w:62,v:'#ffcf6a',f:'#8a4a6a',vom:3,doi:true});
 // bảng đèn chiếu
 rr(g,-104,-86,208,6,2,'#0000002a');box(g,-104,-122,208,36,6,'#c98a2e','#7a4f22',3);den(()=>rr(g,-96,-115,192,22,3,'#fffaf0'));for(const y of[-111,-104,-97])line(g,'#d9cfc0',1,[-94,y+.5],[94,y+.5]);den(()=>text(g,'Hôm nay: Cà rốt bay',0,-103,15.5,'#3a3560'));
 den(()=>{for(let i=0;i<=16;i++)for(const y of[-118.5,-89.5])ell(g,-100+i*12.5,y,2.2,2.2,(i%2)?'#fff6c8':'#ffd84a')});
 // cọc dây
 for(const s of[-1,1]){for(const x of[50,92]){rr(g,s*x-2,-24,4,28,2,'#d9a233');ell(g,s*x,-25,4,4,'#ffe08a');ell(g,s*x,4,7,2.5,'#b9822a')}hinh(g,null,'#a8456a',3.5,g=>{g.moveTo(s*50,-19);g.quadraticCurveTo(s*71,-5,s*92,-19)})}
 quang(g,-60,-104,70,.3);quang(g,60,-104,70,.3);quang(g,0,-104,70,.3);quang(g,0,-50,46);quang(g,0,-196,42,.2);vung(g,0,112)},

/* Casino: chỉ mở ban đêm. Ngày thì đèn tắt, màu trầm; đêm thì viền neon, bóng đèn sáng (bóng chạy ở denCasino) */
casino(g){bong(g,200);const T=toi(),c=T?'#a8325c':'#7d2c49',c2=T?'#7a3a8c':'#5b3560',v='#3d1430',V=T?'#ffd466':'#c79a4c',V2='#7a5220';
 const neon=(f,w,...p)=>{if(T)den(()=>{line(g,f+'2e',w*4.5,...p);line(g,f+'66',w*2.4,...p);line(g,f,w,...p);line(g,'#ffffffcc',w*.35,...p)})};
 // bài xoè sau đồng chip
 for(const[a,k,s]of[[-.62,'co','#d8324a'],[.62,'bich','#2b2540'],[-.24,'ro','#d8324a'],[.24,'chuon','#2b2540']]){g.save();g.translate(0,-176);g.rotate(a);const o=N;N*=.15;box(g,-17,-74,34,56,4,T?'#fffaf0':'#e6dccd','#3d1430',2.5);chat(g,k,0,-53,9.5,s);chat(g,k,-11,-67,3.4,s);N=o;g.restore()}
 // thân giật cấp
 box(g,-66,-184,132,60,3,c2,v);rr(g,-64,-182,5,56,1,'#ffffff33');tuong(g,-98,-138,196,138,c,v,'#8d7a86');rr(g,-64,-141,128,12,0,c2);
 for(let i=0;i<7;i++)rr(g,-90+i*28,-130,12,118,0,'#ffffff0d');
 for(const[x,y,w]of[[-103,-145,40],[63,-145,40],[-71,-191,142]]){box(g,x,y,w,9,2.5,V,V2,2.5);rr(g,x+3,y+1.6,w-6,2.2,1,'#ffffff77')}
 // đồng chip lớn trên nóc
 {const y=-197,o=N;N*=.35;ell(g,0,y,28,28,v);ell(g,0,y,25.5,25.5,T?'#e23a56':'#a83a4c');for(let i=0;i<8;i++){const a=i*.7854;g.save();g.translate(0,y);g.rotate(a);rr(g,-5,-25.3,10,8,1.5,'#fff6e2');g.restore()}ell(g,0,y,17,17,V2);ell(g,0,y,15.5,15.5,'#fff3d6');ell(g,0,y,12.5,12.5,V);chat(g,'bich',0,y,8.5,'#3d1430');N=o}
 // xúc xắc trên hai vai
 const xx=(x,y,q,r,L,f,d)=>{g.save();g.translate(x,y);g.rotate(r);const o=N;N*=.3;box(g,-q,-q,q*2,q*2,q*.35,f,v,2.5);rr(g,-q+2.5,-q+2.5,q*2-5,2.4,1,'#ffffff88');for(const[a,b]of L)ell(g,a*q*.5,b*q*.5,q*.19,q*.19,d);N=o;g.restore()};
 xx(-83,-158,12,-.16,[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],T?'#fffaf0':'#e6dccd','#c02c48');xx(84,-158,12,.2,[[-1,-1],[0,0],[1,1]],T?'#ef4a62':'#a83a4c','#fff6e2');
 // cửa sổ vòm hai bên, đêm sáng hồng tím
 for(const s of[-1,1]){const x=s*69;box(g,x-15,-84,30,60,[15,15,3,3],V,V2,2);trong(g,g=>g.roundRect(x-11.5,-80.5,23,53,[11.5,11.5,1,1]),()=>{if(T)den(()=>{g.fillStyle=grad(g,-80,-28,'#ff9fd0','#ffcf7a');g.fillRect(x-12,-81,24,54);ell(g,x,-66,6,3,'#fff6c8');line(g,'#c9822a',1.2,[x,-80],[x,-68]);for(const a of[-4,0,4])ell(g,x+a,-62,1.4,2,'#fff6c8')});else{rr(g,x-12,-81,24,54,0,'#3f3a5c');poly(g,'#ffffff2e',[x-12,-44],[x+4,-81],[x+10,-81],[x-12,-32])}
   for(const a of[-1,1])hinh(g,T?'#8e2350':'#5e2440',null,0,g=>{g.moveTo(x+a*12,-81);g.lineTo(x+a*1,-81);g.quadraticCurveTo(x+a*3,-56,x+a*12,-48)})});rr(g,x-17,-25,34,5,2,V);rr(g,x-17,-25,34,1.6,1,'#ffffff77');chat(g,s<0?'co':'ro',x,-13.5,5,V)}
 // cột vàng ở hai góc
 for(const s of[-1,1]){const x=s*92;rr(g,x-5,-134,10,130,1,V2);rr(g,x-3.6,-134,7.2,130,1,V);rr(g,x-2.4,-132,1.8,126,1,'#ffffff88');box(g,x-8,-9,16,9,2,V,V2,2)}
 // thảm đỏ, cửa đôi
 poly(g,V,[-31,-3],[31,-3],[40,17],[-40,17]);poly(g,'#c22742',[-27.5,-3],[27.5,-3],[36,17],[-36,17]);poly(g,'#ffffff22',[-27.5,-3],[-20,-3],[-26,17],[-36,17]);
 rr(g,-33,-86,66,86,[6,6,0,0],V2);rr(g,-31,-84,62,84,[5,5,0,0],V);rr(g,-28,-80,56,80,[3,3,0,0],'#5a1c3a');
 for(const s of[-1,1]){const x=s<0?-24.5:3.5;box(g,x,-75,21,46,3,V,null);if(T)den(()=>{g.fillStyle=grad(g,-73,-31,'#fff0b0','#ffb04e');g.fillRect(x+2,-73,17,42)});else rr(g,x+2,-73,17,42,1,'#4a4468');chat(g,s<0?'bich':'co',x+10.5,-62,5,T?'#a8325c':'#8b7fa6');rr(g,x+2,-22,17,14,2,'#ffffff14');rr(g,s*4-1.5,-34,3,15,1.5,V)}
 rr(g,-1,-80,2,80,0,V2);
 {const o=N;N*=.2;line(g,'#5a3428',1.3,[-18,-48],[0,-58],[18,-48]);box(g,-27,-49,54,17,4,T?'#e3f3c8':'#fff6df',T?'#4f8a3c':'#8a5a3a',2);text(g,T?'Mở cửa':'Mở 19 giờ',0,-39.6,T?11:10.4,T?'#35682a':'#7a4326');N=o}
 // hai cột đỡ mái che
 for(const s of[-1,1]){const x=s*44;rr(g,x-5,-92,10,94,2,V2);rr(g,x-3.5,-92,7,94,1,V);rr(g,x-2.2,-90,1.8,90,1,'#ffffff99');box(g,x-8,-3,16,8,2,V,V2,2)}
 rr(g,-52,-86,104,6,2,'#00000030');awn(g,-54,54,-103,14,T?'#d42c4c':'#94304a',V,12);box(g,-57,-108,114,7,3,V,V2,2);rr(g,-54,-106.8,108,2,1,'#ffffff77');
 // bảng hiệu
 rr(g,-84,-158,172,46,9,'#00000033');box(g,-86,-163,172,48,9,V,V2,3);rr(g,-79,-156,158,34,5,v);if(T)den(()=>rr(g,-79,-156,158,34,5,'#4a0f3c'));
 g.save();g.letterSpacing='3px';if(T)den(()=>{g.save();g.shadowColor='#ff3f8e';g.shadowBlur=14;text(g,'CASINO',1.5,-137.4,33,'#ffe27a');g.restore();text(g,'CASINO',1.5,-137.4,33,'#fff0b0')});else text(g,'CASINO',1.5,-137.4,33,'#c7a566');g.restore();
 for(const[x,y]of DEN)T?den(()=>ell(g,x,y,2.3,2.3,'#c9762a')):ell(g,x,y,2.1,2.1,'#8f7448');
 // viền neon
 neon('#ff5fa8',2,[-100,-10],[-100,-147],[-91,-147]);neon('#ff5fa8',2,[100,-10],[100,-147],[91,-147]);neon('#5fe0ff',2,[-68,-166],[-68,-193],[-36,-193]);neon('#5fe0ff',2,[68,-166],[68,-193],[36,-193]);
 if(T)den(()=>{g.save();for(const[w,a]of[[9,.16],[5,.3],[2,1]]){g.globalAlpha=a;g.strokeStyle='#ffd84a';g.lineWidth=w;g.beginPath();g.arc(0,-197,29.5,2.98,6.44);g.stroke()}g.restore()});
 // cọc dây hai bên thảm
 for(const s of[-1,1]){for(const x of[58,94]){rr(g,s*x-2,-20,4,28,2,V2);rr(g,s*x-1.2,-20,2.4,28,1,V);ell(g,s*x,-21,4,4,V);ell(g,s*x,8,7,2.5,V2)}hinh(g,null,T?'#d42c4c':'#94304a',3.5,g=>{g.moveTo(s*58,-15);g.quadraticCurveTo(s*76,0,s*94,-15)})}
 quang(g,-60,-138,80,.3);quang(g,60,-138,80,.3);quang(g,0,-197,56,.3);for(const s of[-1,1])quang(g,s*69,-56,36,.3);quang(g,0,-46,50);vung(g,0,122)},

/* Đồ chơi: lâu đài xếp hình */
choi(g,mo){bong(g,220);
 // gấu ngồi sau lan can
 for(const s of[-1,1]){ell(g,s*17,-190,9.5,9.5,'#8a5a34');ell(g,s*17,-190,7,7,'#c98f58');ell(g,s*17,-189,4,4,'#f0cd9a')}ell(g,0,-150,30,22,'#8a5a34');ell(g,0,-150,27,20,'#c98f58');ell(g,0,-174,26,23,'#8a5a34');ell(g,0,-174,23.5,20.5,'#d9a068');ell(g,0,-167,11,8.5,'#fbe6c2');ell(g,0,-171,4,3,'#5a3428');hinh(g,null,'#5a3428',1.8,g=>{g.moveTo(-5,-165);g.quadraticCurveTo(0,-160,5,-165)});for(const s of[-1,1]){ell(g,s*10,-177,2.6,3.2,'#3f2a24');ell(g,s*10+.8,-178.2,1,1,'#fff');ell(g,s*15,-169,3.5,2.2,'#ffab9a88')}
 // thân
 tuong(g,-74,-138,148,138,'#bfe3ef','#5f94ac');for(let i=0;i<6;i++)box(g,-74+i*25.5,-152,20,17,2,['#ffd766','#bfe3ef'][i%2],'#5f94ac',2.5);rr(g,-72,-137,144,6,0,'#bfe3ef');
 for(const s of[-1,1]){ell(g,s*26,-148,9,8,'#8a5a34');ell(g,s*26,-148.5,7,6,'#d9a068')}
 // hai tháp
 for(const s of[-1,1]){const x=s*90,A=s<0?['#f2b53a','#a8752a','#ffd577']:['#7a8fdc','#4a5a9e','#a2b3f0'];tuong(g,x-21,-160,42,160,s<0?'#ffe7a8':'#d6dcf8',s<0?'#c0944a':'#7483b8');
  for(let j=0;j<7;j++)rr(g,x+(j%2?4:-15),-150+j*20,11,7,1.5,s<0?'#f7d684':'#c2cbf0');
  hinh(g,A[0],A[1],3.5,g=>{g.moveTo(x-28,-158);g.quadraticCurveTo(x-8,-180,x,-222);g.quadraticCurveTo(x+8,-180,x+28,-158);g.quadraticCurveTo(x,-150,x-28,-158)});hinh(g,A[2],null,0,g=>{g.moveTo(x-22,-159);g.quadraticCurveTo(x-7,-180,x-1,-212);g.quadraticCurveTo(x-3,-180,x-10,-156)});
  for(const[a,b]of[[4,-170],[14,-163],[3,-186]])ell(g,x+a,b,2.5,2.5,'#fff8ea');line(g,'#8a5a2a',2.5,[x,-220],[x,-240]);poly(g,s<0?'#7a8fdc':'#f2b53a',[x,-240],[x+16,-234.5],[x,-229]);
  win(g,x,-136,16,24,{vom:8,v:s<0?'#c0944a':'#7483b8'});win(g,x,-88,16,24,{vom:8,v:s<0?'#c0944a':'#7483b8'})}
 // chữ xếp hình
 [...'ĐỒ CHƠI'].forEach((s,i)=>{if(s===' ')return;const x=-55+i*20-(i>2?10:0),y=-121+(i%2?-1.5:1.5);g.save();g.translate(x,y+9);g.rotate((i%2?1:-1)*.05);const o=N;N*=.4;box(g,-9.5,-11,19,22,3.5,['#f0806a','#ffd04a','','#7fbf62','#7a8fdc','#f2a04a','#b98be0'][i],'#5a4a6a',2.2);rr(g,-7,-8,14,2.5,1,'#ffffff77');text(g,s,0,1.5,s==='Ồ'?13:15.5,'#fffdf4');N=o;g.restore()});
 // tủ kính đồ chơi
 tu(g,-68,-70,34,46,'#5f7fae',()=>{ell(g,-59,-31,7.5,7.5,'#f0806a');ell(g,-61,-33,3,3,'#ffffff88');hinh(g,'#ffffff',null,0,g=>{g.moveTo(-50,-26);g.lineTo(-50,-46);g.quadraticCurveTo(-49,-56,-44.5,-62);g.quadraticCurveTo(-40,-56,-39,-46);g.lineTo(-39,-26)});poly(g,'#7a8fdc',[-49,-52],[-44.5,-62],[-40,-52]);ell(g,-44.5,-44,3.5,3.5,'#8fd0ea');poly(g,'#f2b53a',[-50,-34],[-54,-26],[-50,-26]);poly(g,'#f2b53a',[-39,-34],[-35,-26],[-39,-26])});
 tu(g,34,-70,34,46,'#5f7fae',()=>{rr(g,34,-47,34,2.5,0,'#c98a4c');box(g,38,-60,11,13,1,'#ffd04a',null);box(g,50,-57,10,10,1,'#7fbf62',null);poly(g,'#b98be0',[60,-47],[64,-58],[68,-47]);rr(g,37,-38,17,9,2,'#7fbf62');rr(g,53,-43,10,14,2,'#f0806a');rr(g,55,-41,6,5,1,'#fff6df');rr(g,39,-43,4,6,1,'#5a4a6a');for(const x of[41,49,58])ell(g,x,-28,3.3,3.3,'#5a4a6a')});
 cua(g,0,mo,{v:'#5a6fae',f:'#f2b53a',vom:21});
 for(const[x,y,f]of[[-104,-6,'#f0806a'],[-90,-6,'#7fbf62'],[-97,-19,'#ffd04a']]){box(g,x-7,y-4,14,13,2,f,'#5a4a6a',2);star(g,x,y+2.5,4,'#ffffffcc')}
 ell(g,98,-5,12,12,'#4a5a9e');ell(g,98,-5,10,10,'#fff8ea');poly(g,'#f0806a',[98,-15],[106,-11],[98,-5]);poly(g,'#7a8fdc',[108,-5],[105,2],[98,-5]);poly(g,'#ffd04a',[98,5],[90,1],[98,-5]);poly(g,'#7fbf62',[88,-6],[91,-13],[98,-5]);
 for(const s of[-1,1]){quang(g,s*51,-46,40);quang(g,s*90,-124,28,.28);quang(g,s*90,-76,28,.28)}quang(g,0,-52,42);vung(g,0,98)},

/* Quán trà: hai tầng mái cong, ấm trà trên nóc */
tra(g,mo){bong(g,216);const go='#6e4f38';
 const mai=(b,y,h,a)=>g=>{g.moveTo(-b,y-10);g.quadraticCurveTo(-b*.8,y-h*.32,-a,y-h);g.lineTo(a,y-h);g.quadraticCurveTo(b*.8,y-h*.32,b,y-10);g.quadraticCurveTo(b*.86,y+2,b*.7,y+3);g.lineTo(-b*.7,y+3);g.quadraticCurveTo(-b*.86,y+2,-b,y-10);g.closePath()};
 const R=['#7f8a5a','#717c4e','#96a06c'],rv='#4b5533';
 // tầng trên
 tuong(g,-58,-186,116,60,'#f6e8c8',go,null);rr(g,-58,-184,116,62,0,'#f6e8c8');for(const x of[-58,-20,20,54])rr(g,x-2,-186,6,62,0,go);for(const x of[-38,38])win(g,x,-168,22,22,{fr:go,v:go});win(g,1,-168,24,22,{fr:go,v:go});
 ngoi(g,mai(84,-178,34,44),-86,86,-214,-174,R,rv,4);box(g,-50,-217,100,8,4,'#96a06c',rv,2.5);
 // ấm trà
 g.strokeStyle=F('#3f6f86');g.lineWidth=5;g.beginPath();g.arc(20,-229,7.5,-1.4,1.5);g.stroke();hinh(g,'#8fc0d0','#3f6f86',3,g=>{g.moveTo(-17,-226);g.lineTo(-31,-238);g.lineTo(-26,-240);g.lineTo(-15,-233)});hinh(g,'#8fc0d0','#3f6f86',3,g=>g.ellipse(0,-228,20,13,0,0,TAU));ell(g,-6,-232,8,4,'#c9e6ec');rr(g,-10,-242,20,4,2,'#3f6f86');ell(g,0,-243.5,3,2.5,'#3f6f86');bloom(g,3,-225,3.4,'#fff');
 // tầng dưới
 tuong(g,-88,-112,176,112,'#f6e8c8',go);for(const x of[-88,82])rr(g,x,-112,6,104,0,go);rr(g,-88,-96,176,5,0,go);
 ngoi(g,mai(118,-108,36,64),-120,120,-146,-104,R,rv,4);box(g,-68,-149,136,7,3,'#96a06c',rv,2.5);
 // cửa sổ tròn có khóm trúc
 ell(g,-36,-49,34,34,go);trong(g,g=>g.arc(-36,-49,29,0,TAU),()=>{const c=toi();den(()=>{g.fillStyle=c?grad(g,-78,-20,'#ffedb0','#ffbc58'):grad(g,-78,-20,'#fff6dc','#f3e2b4');g.fillRect(-66,-80,60,62);for(const x of[-54,-46])line(g,'#7fa85a',3.5,[x,-18],[x+2,-80]);for(const[x,y,r]of[[-44,-66,.5],[-58,-58,2.5],[-42,-52,.4]])ell(g,x+4,y,7,2.5,'#5f9048',r);rr(g,-46,-33,38,4,1,'#8a5a3a');rr(g,-20,-30,3,12,0,'#8a5a3a');ell(g,-28,-38,8,5.5,'#5fa0b4');line(g,'#5fa0b4',2.5,[-35,-38],[-40,-43]);ell(g,-28,-44,2,1.5,'#3f6f86');rr(g,-17,-38,6,5,1.5,'#fff')})});
 for(const x of[-48,-24])rr(g,x-1,-77,2.5,56,0,go);rr(g,-64,-50,56,2.5,0,go);
 cua(g,38,mo,{w:48,v:go,f:'#a57c54',vom:2});
 // rèm vải trên cửa
 for(let i=0;i<4;i++){hinh(g,i%2?'#6f9464':'#7fa572','#4b6a45',1.5,g=>g.roundRect(12+i*13,-84,13,19,[0,0,3,3]))}ell(g,38,-75,6,3.5,'#fff6df',-.6);line(g,'#6f9464',1,[34,-72.5],[42,-77.5]);
 bien(g,0,-126,108,26,'#543a28','#fff0c8','#543a28','Quán trà',18);
 // đèn lồng
 for(const x of[-100,100]){line(g,go,1.6,[x,-112],[x,-96]);const c=toi();rr(g,x-6,-97,12,4,1,go);(c?den:f=>f())(()=>{ell(g,x,-82,11,13,'#d99a3a');ell(g,x,-82,9.5,12,c?'#ffe49a':'#ffdf9a');for(const a of[-4,0,4])line(g,'#d99a3a88',1.2,[x+a,-93],[x+a*1.3,-82],[x+a,-71])});rr(g,x-6,-71,12,4,1,go);line(g,'#d99a3a',2,[x,-67],[x,-60])}
 // chậu trúc, ghế
 for(const[a,h]of[[-5,54],[2,64],[8,46]]){line(g,'#6f9a4a',3.4,[98+a,-10],[98+a*1.3,-h]);for(let y=20;y<h-6;y+=13){ell(g,98+a*1.2+6,-y-4,7,2.6,'#86b862',-.5);ell(g,98+a*1.2-6,-y-10,7,2.6,'#6fa552',.5)}}rr(g,86,-14,26,18,3,'#5f8fa4');rr(g,86,-14,26,4,2,'#8fc0d0');
 rr(g,-108,-15,36,5,2,'#a57c54');for(const x of[-104,-79])rr(g,x,-11,4,14,1,go);
 quang(g,-36,-49,52);quang(g,38,-52,42);for(const x of[-100,100])quang(g,x,-82,34,.45);for(const x of[-38,0,38])quang(g,x,-157,28,.25);vung(g,0,104)},

/* Bưu điện: nhà cột vàng, phong bì trên đầu hồi */
buu(g,mo){bong(g,222);const v='#b08a3a',tr='#fffaf0';
 const m=g=>{g.moveTo(-112,-142);g.lineTo(-84,-182);g.lineTo(84,-182);g.lineTo(112,-142);g.closePath()};ngoi(g,m,-114,114,-182,-142,['#7f97a8','#718a9c','#94aab8'],'#4d6373',4);
 tuong(g,-102,-142,204,142,'#f7d67c',v);box(g,-108,-147,216,9,2,tr,v,2.5);
 // khối giữa nhô ra, đầu hồi
 box(g,-46,-146,92,146,1,'#fbe19a',v);hinh(g,tr,v,3,g=>{g.moveTo(-60,-144);g.lineTo(0,-206);g.lineTo(60,-144);g.closePath()});poly(g,'#f7d67c',[-46,-150],[0,-197],[46,-150]);
 // phong bì
 g.save();g.translate(0,-167);box(g,-22,-14,44,29,3,'#fffdf6','#5a7890',2.5);line(g,'#5a7890',2,[-20,13],[-5,0]);line(g,'#5a7890',2,[20,13],[5,0]);hinh(g,'#e6f0f6','#5a7890',2.5,g=>{g.moveTo(-21,-13);g.lineTo(0,4);g.lineTo(21,-13)});ell(g,0,3,5.5,5.5,'#d9674f');star(g,0,3,3.3,'#fff');g.restore();
 // cờ và chim câu
 line(g,'#8a6a3a',3,[0,-206],[0,-226]);poly(g,'#4f86b8',[1,-226],[24,-220],[1,-212]);
 g.save();g.translate(64,-187);ell(g,0,0,11,7,'#6f8798');ell(g,0,-.6,9.5,5.8,'#fff');ell(g,9,-7,5.5,5.3,'#6f8798');ell(g,9,-7,4.2,4,'#fff');poly(g,'#f2a52c',[13,-8],[19,-6],[13,-5]);ell(g,10.5,-8,1,1,'#3f2a24');poly(g,'#dfe9ef',[-7,-4],[5,-2],[-3,4]);poly(g,'#fff',[-8,-1],[-19,-5],[-17,3]);rr(g,15,-5,9,7,1,'#ffe9b0');line(g,'#c9963a',1,[15,-5],[19.5,-1.5],[24,-5]);g.restore();
 for(const x of[-74,74]){win(g,x,-122,26,30,{vom:13,fr:tr,v,hoa:null});win(g,x,-74,28,46,{vom:14,fr:tr,v});rr(g,x-20,-23,40,5,2,tr)}
 rr(g,-100,-84,54,4,0,tr);rr(g,46,-84,54,4,0,tr);
 for(const x of[-38,38]){rr(g,x-7,-110,14,106,1,tr);rr(g,x+2,-110,5,106,0,'#d9cdb4');rr(g,x-10,-114,20,7,2,tr);rr(g,x-10,-8,20,9,2,'#e6dac2')}
 cua(g,0,mo,{w:46,v:'#4d6f8c',f:'#6f98b8',vom:5,doi:true});
 bien(g,0,-122,112,27,'#3f5f7a','#4f86b8','#fffaf0','Bưu điện',18.5);
 // thùng thư và kiện hàng
 g.save();g.translate(-98,4);rr(g,-3,-18,6,18,1,'#4d6373');hinh(g,'#4f86b8','#2f5576',2.5,g=>{g.moveTo(-13,-16);g.lineTo(-13,-38);g.arc(0,-38,13,Math.PI,0);g.lineTo(13,-16);g.closePath()});rr(g,-8,-38,16,4,2,'#23405a');rr(g,-7,-30,14,9,1,'#fffaf0');line(g,'#4f86b8',1.3,[-6,-29],[0,-25],[6,-29]);ell(g,-5,-45,4,2,'#ffffff66',-.5);g.restore();
 for(const[x,y,w,h]of[[86,4,30,22],[107,4,20,16],[89,-18,20,15]]){box(g,x-w/2,y-h,w,h,2,'#d9a567','#8a5f34',2.2);rr(g,x-2.5,y-h,5,h,0,'#f3dba8');rr(g,x-w/2+2,y-h+2,w-4,2,0,'#ffffff44')}
 for(const x of[-74,74]){quang(g,x,-52,42);quang(g,x,-106,32,.25)}quang(g,0,-52,44);vung(g,0,108)},
};
export function veNha(g,id,{n=0,mo=false}={}){const f=VE[id];if(!f)return;const c=N;N=Math.max(0,Math.min(1,n));g.save();g.lineJoin='round';try{f(g,!!mo)}finally{g.restore();N=c}}
