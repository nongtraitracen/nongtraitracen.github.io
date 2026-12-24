// HAI KHU RIÊNG: vườn rau (garden) và chợ (market). Cùng hợp đồng với các map trong maps.js.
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
const glow=(g,x,y,r,f)=>{const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,f);q.addColorStop(1,f.slice(0,7)+'00');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
// thumb vẽ trong khung 120x80 rồi co theo cỡ thật
const mini=f=>(g,w,h)=>{g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.scale(w/120,h/80);f(g);g.restore()};
const wob=(t,calm,v,p,a)=>calm?0:Math.sin(t*v+p)*a;
const leafy=(g,x,y,q,d='#2f7d55',l='#55ac6c')=>{ell(g,x,y,q,q*.88,d);ell(g,x-q*.25,y-q*.3,q*.62,q*.48,l)};
const rose=(g,x,y,q,f,l)=>{ell(g,x,y,q,q*.92,f);ell(g,x-q*.15,y-q*.2,q*.55,q*.45,l)};

/* ================= KHU VƯỜN ================= */
const bedBox=b=>{const a=b[0],z=b[b.length-1],m=a.r+9;return{x:a.x-m,y:a.y-a.r*.5-13,w:z.x-a.x+m*2,h:a.r+25}};
export const garden={id:'garden',n:'Khu vườn',price:0,say:'Mười hai ô đất trong luống gỗ, có nhà kính và giếng nước.',
 // rộng: 2x2 luống, mỗi luống 3 ô; điện thoại: 2 cột x 3 hàng luống, mỗi luống 2 ô
 layout({W,H,HZ,nar}){const D=H-HZ,r=nar?31:37,n=nar?2:3,sx=nar?cl(W*.12,70,84):cl(W*.088,82,98),bw=(n-1)*sx+r*2+18,gap=nar?cl(W*.1,54,72):cl(W*.066,52,84),cx=W*(nar?.57:.58);
  const x0=cx-gap/2-bw,x1=cx+gap/2+bw,rows=nar?[.3,.53,.76]:[.43,.77],beds=[];
  for(const f of rows)for(const s of[0,1]){const a=(s?cx+gap/2:x0)+r+9;beds.push([...Array(n)].map((_,i)=>({x:a+i*sx,y:Math.min(HZ+D*f,H-60),r})))}
  const P=(x,f)=>({x,y:HZ+D*f}),k=cl(HZ/190,.85,1.15);
  const O={plots:beds.flat(),beds,box:{x0,x1,y0:beds[0][0].y-r*.5-13,y1:beds[beds.length-1][0].y+r*.5+20},k,
   gate:{x:Math.max(86,W*.09),y:HZ+62,w:128,h:140},house:{x:W*(nar?.47:.4),y:HZ+50},vine:{x:nar?W*.8:W*.7,y:HZ+54},
   well:nar?P(x0*.44,.36):P(x0*.42,.5),scare:nar?P(x0*.55,.6):P(x0-66,.68),barrow:nar?P(x0*.5,.82):P(x0*.42,.86),
   sun:nar?[P(W-34,.4),P(W-32,.68)]:[P(W-34,.52),P((x1+W)/2+8,.62)],pump:nar?P(W-52,.95):P(Math.max((x1+W)/2,W-46),.9),pots:nar?P(W*.42,.95):{x:W*.555,y:HZ+66}};
  O.solid=[...O.plots.map(o=>({x:o.x,y:o.y,rx:r+6,ry:r*.5})),{...O.well,rx:42,ry:17},{...O.scare,rx:22,ry:10},{...O.barrow,rx:46,ry:13},...O.sun.map(o=>({...o,rx:22,ry:10})),{...O.pump,rx:38,ry:13},{...O.pots,rx:34,ry:11}];return O},
 paint(g,{W,H,HZ,nar,O}){const r=rng(71),D=H-HZ,B=O.box;
  g.fillStyle=grad(g,0,HZ,'#ffb56b','#ffd99a','#fff3cf');g.fillRect(0,0,W,HZ+4);
  glow(g,W*.58,HZ*.5,HZ*.7,'#fffbe0dd');ell(g,W*.58,HZ*.5,22,22,'#fffdf0');for(const[x,y,k]of[[.22,.44,.8],[.76,.36,.9],[.95,.58,.7]])cloud(g,W*x,HZ*y,k,'#fff6e6cc');
  // đồi xa và ruộng nhiều màu
  ridge(g,W,HZ+4,'#e8b98c',x=>62+wave(14,190,1)(x));const h1=x=>40+wave(11,140,2.4)(x);ridge(g,W,HZ+4,'#9cc08a',h1);
  g.save();g.beginPath();g.moveTo(0,HZ+4);for(let x=0;x<=W+8;x+=8)g.lineTo(x,HZ+4-h1(x));g.lineTo(W+8,HZ+4);g.clip();
  const C=['#7fb37a','#d9cf7a','#a9c97c','#c79ac0','#8cc08c','#e6b26c'];for(let i=0,x=-60;x<W+60;i++){const w=62+r()*46;poly(g,C[i%6],[x,HZ+6],[x+34,HZ-70],[x+34+w,HZ-70],[x+w,HZ+6]);for(let j=8;j<w;j+=9)line(g,'#ffffff30',1.6,[x+j,HZ+6],[x+j+34,HZ-70]);x+=w}g.restore();
  for(let x=-8;x<W+20;x+=34){const y=HZ-16-r()*7;leafy(g,x,y,13+r()*5,'#4f9a68','#78bd7c')}
  // bãi cỏ ngọc
  g.fillStyle=grad(g,HZ,H,'#86d09a','#4fae80');g.fillRect(0,HZ-1,W,D+2);
  for(let i=0;i*64<W+D;i+=2)poly(g,'#ffffff12',[i*64-D*.4,H],[i*64,HZ],[i*64+64,HZ],[i*64+64-D*.4,H]);
  for(let i=0;i<W*H/4600;i++){const x=r()*W,y=HZ+40+r()*(D-34);if(r()<.35)flower(g,x,y,3,['#fff','#ffb3c8','#fff0a0','#d9c2ff'][r()*4|0]);else tuft(g,x,y,r()<.5?'#3a946c':'#b5ecb4')}
  // bờ giậu hoa hồng và hàng rào đan
  for(let x=-6;x<W+16;x+=20){leafy(g,x,HZ+6-r()*4,15+r()*3)}for(let x=4;x<W;x+=17+r()*16)rose(g,x,HZ-2+r()*13,3.8,r()<.6?'#f0567f':'#fff',r()<.6?'#ffa3b9':'#ffe3ea');
  g.fillStyle='#2f7d5555';g.fillRect(0,HZ+37,W,5);for(let j=0;j<4;j++){g.strokeStyle=j%2?'#c4935a':'#a87443';g.lineWidth=5.5;g.lineCap='round';g.beginPath();for(let x=-4;x<=W+6;x+=6)g.lineTo(x,HZ+18+j*5.6+Math.sin(x/9.55+j*3.1416)*1.8);g.stroke()}
  for(let x=9;x<W;x+=30){rr(g,x,HZ+8,6,32,2,'#7d512b');rr(g,x,HZ+8,2.5,30,1,'#b27a45')}
  // lối sỏi từ cổng vào sân luống
  const G=O.gate,py=nar?B.y0+20:(B.y0+B.y1)/2;for(const[w,f]of[[50,'#3f9a72'],[44,'#cf9c62'],[36,'#f0cf98']]){g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(G.x,G.y);g.bezierCurveTo(G.x,G.y+(py-G.y)*.8,G.x+20,py,B.x0+10,py);g.stroke()}
  // sân lát gạch quanh luống
  const X=B.x0-22,Y=B.y0-26,w=B.x1-B.x0+44,h=B.y1-B.y0+58;rr(g,X-4,Y+2,w+8,h+6,26,'#3f9a72');rr(g,X-3,Y-3,w+6,h+6,25,'#cf9c62');
  g.save();g.beginPath();g.roundRect(X,Y,w,h,22);g.clip();g.fillStyle='#d9ab72';g.fillRect(X,Y,w,h);for(let j=0,y=Y;y<Y+h;y+=14,j++)for(let x=X-(j%2)*17;x<X+w;x+=34)rr(g,x+1,y+1,32,12,3,['#f0cf98','#ecc78d','#f4d8a8','#e8bf86'][r()*4|0]);g.restore();
  for(let i=0;i<w/16;i++){const s=r()<.5;leafy(g,X+18+r()*(w-36),s?Y-1:Y+h+1,4+r()*3,'#3a946c','#8bd49a')}
  // luống gỗ nâng
  for(const b of O.beds){const q=bedBox(b);rr(g,q.x+3,q.y+8,q.w+5,q.h+14,5,'#8a5a3055');rr(g,q.x,q.y,q.w,q.h+13,5,'#8f5429');rr(g,q.x,q.y,q.w,q.h,5,'#d68e4e');rr(g,q.x,q.y,q.w,3,2,'#f2b878');
   rr(g,q.x+6,q.y+6,q.w-12,q.h-12,4,'#5b3620');rr(g,q.x+6,q.y+10,q.w-12,q.h-16,4,'#7d4c2c');for(let i=0;i<q.w/7;i++)ell(g,q.x+12+r()*(q.w-24),q.y+13+r()*(q.h-24),2.4,1.5,r()<.5?'#5f3820':'#a06a42');
   g.fillStyle='#6e3d1c';g.fillRect(q.x+3,q.y+q.h+6,q.w-6,1.6);for(let x=q.x+q.w/3;x<q.x+q.w-9;x+=q.w/3)g.fillRect(x,q.y+q.h,1.6,13);
   for(const a of[q.x,q.x+q.w-9]){rr(g,a,q.y-3,9,q.h+17,3,'#b06b35');rr(g,a,q.y-3,9,7,3,'#f2b878')}}
  // nhà kính
  at(g,O.house.x,O.house.y,O.k,g=>{ell(g,6,3,112,12,'#2f7d5566');rr(g,-100,-66,200,68,2,'#c9f0ec');
   for(const[x,q,f]of[[-82,15,0],[-60,20,1],[-38,15,0],[40,17,1],[62,20,0],[84,14,1]]){leafy(g,x,-24,q,'#3f9a6a','#7fcf8d');for(let i=0;i<3;i++)rose(g,x-7+i*7,-28+(i%2)*8,3.2,f?'#ff7a4d':'#f06a9b','#ffd0c0')}
   poly(g,'#a9e2e6',[-108,-64],[-76,-122],[76,-122],[108,-64]);poly(g,'#ffffff66',[-60,-64],[-34,-122],[-14,-122],[-36,-64]);poly(g,'#ffffff55',[44,-64],[36,-122],[46,-122],[58,-64]);
   for(let i=-4;i<=4;i++){line(g,'#fff',3,[i*19,-121],[i*27,-64]);if(Math.abs(i)>0)line(g,'#fff',3,[i*25,-64],[i*25,-14])}line(g,'#fff',3,[-92,-93],[92,-93]);line(g,'#fff',3,[-100,-42],[100,-42]);
   rr(g,-112,-69,224,8,3,'#fff');g.fillStyle='#bfd6d2';g.fillRect(-110,-62,220,2);rr(g,-80,-127,160,8,3,'#fff');for(const x of[-78,0,78])ell(g,x,-129,4,5,'#e98a3c');
   rr(g,-104,-16,208,18,2,'#d9764a');for(let j=0;j<2;j++)for(let x=-104+j*8;x<100;x+=16)line(g,'#f3a980',1.3,[x,-15+j*8],[x,-8+j*8]);line(g,'#f3a980',1.3,[-104,-7],[104,-7]);
   rr(g,-22,-62,44,64,3,'#fff');rr(g,-18,-58,17,56,2,'#9adbdc');rr(g,1,-58,17,56,2,'#9adbdc');poly(g,'#ffffff77',[-18,-20],[-1,-46],[-1,-34],[-18,-8]);g.fillStyle='#fff';g.fillRect(-18,-30,36,3);ell(g,4,-26,2,2,'#e98a3c')});
  // giàn dây leo, bầu và nho treo
  at(g,O.vine.x,O.vine.y,O.k,g=>{ell(g,6,3,86,10,'#2f7d5566');rr(g,-44,-22,88,6,2,'#e0a566');rr(g,-44,-16,88,3,1,'#8f5429');for(const x of[-38,32])rr(g,x,-14,6,16,1,'#8f5429');rr(g,-44,-38,88,5,2,'#e0a566');for(const x of[-36,30])rr(g,x,-38,5,18,1,'#b06b35');
   for(const x of[-76,70]){rr(g,x,-96,8,99,2,'#8f5429');rr(g,x,-96,3,97,1,'#d68e4e');for(let i=0;i<7;i++)leafy(g,x+4+(i%2?6:-5),-8-i*13,7,'#2f8a55','#6cc474')}
   rr(g,-88,-104,176,8,3,'#b06b35');rr(g,-88,-104,176,3,1,'#e0a566');for(let x=-78;x<84;x+=22)rr(g,x,-110,6,14,1,'#8f5429');
   for(let i=0;i<13;i++)leafy(g,-84+i*14,-106+(i*7)%9,11+(i%3)*2,'#2f8a55','#6cc474');
   for(const[x,y,q]of[[-54,-84,0],[-26,-80,1],[2,-86,0],[28,-80,1],[54,-85,0]]){line(g,'#3f8a4a',2,[x,-100],[x,y]);if(q)for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)ell(g,x-6+i*4+j*2,y+j*4.5,3.1,3,i%2?'#7a4fb0':'#9a70cf');else{ell(g,x,y+3,4.5,5,'#c6dd6a');ell(g,x,y+12,7.5,8,'#a9cc4f');ell(g,x-2.5,y+10,2,4,'#e6f3a8')}}
   for(const[x,y]of[[-68,-112],[-40,-104],[-12,-113],[18,-105],[44,-113],[70,-106]])flower(g,x,y,3.6,'#ffd84a')});
  // khóm hoa mép trước
  for(const[x,n]of[[W*.24,4],[W*.5,5],[W*.78,4]])for(let i=0;i<n;i++){const a=x+(i-n/2)*14,y=H-5-(i%2)*4;line(g,'#2f8a55',2.5,[a,y+6],[a,y-8]);const f=['#ff5f7e','#ffc93c','#ff9a4d'][i%3];poly(g,f,[a-5,y-17],[a-2.5,y-12],[a,y-18],[a+2.5,y-12],[a+5,y-17],[a+4,y-7],[a-4,y-7])}},
 live(c,{W,HZ,O,t,calm}){const q=calm?1:t; // bướm lượn trên luống
  for(let i=0;i<4;i++){const p=O.plots[(i*5+1)%12],x=p.x+Math.sin(q*.5+i*2)*46,y=p.y-46+Math.sin(q*.9+i)*16,w=2+Math.abs(Math.sin(q*7+i))*5,f=['#ff8fb4','#fff','#ffd84a','#a98be8'][i];ell(c,x-w*.8,y-2,w,5,f,.4);ell(c,x+w*.8,y-2,w,5,f,-.4);ell(c,x-w*.6,y+3,w*.7,3,f);ell(c,x+w*.6,y+3,w*.7,3,f);rr(c,x-.9,y-5,1.8,10,.9,'#4a2a12')}
  c.strokeStyle='#7d4a3a';c.lineWidth=2;for(let i=0;i<3;i++){const x=calm?W*(.3+i*.06):((t*11+i*46)%(W+80))-40,y=HZ*.48+i*9,w=3+Math.sin(q*5+i)*3;c.beginPath();c.moveTo(x-7,y-w);c.quadraticCurveTo(x-3,y-w,x,y);c.quadraticCurveTo(x+3,y-w,x+7,y-w);c.stroke()}},
 objects(O){const L=[],put=(o,f)=>L.push({y:o.y,draw:(c,{t=0,calm}={})=>{c.save();c.translate(o.x,o.y);f(c,t,calm);c.restore()}}),sh='#2f7d5566';
  // cổng về nông trại
  put(O.gate,(c,t,calm)=>{ell(c,4,2,62,8,sh);for(const s of[-1,1]){rr(c,s*50-6,-104,12,106,3,'#8f5429');rr(c,s*50-6,-104,4,104,2,'#d68e4e');ell(c,s*50,-105,8,5,'#e0a566')}
   for(const s of[-1,1])for(let i=0;i<3;i++){const x=s*(39-i*8)-3;rr(c,x,-46+i*3,6,46-i*2,2,'#fff6e2');c.fillStyle='#d9c39a';c.fillRect(x+4,-44+i*3,2,43-i*2)}for(const s of[-1,1])for(const y of[-34,-14])rr(c,s*31-13,y,26,4,1,'#e9d6b0');
   c.strokeStyle='#8f5429';c.lineWidth=6;c.beginPath();c.moveTo(-50,-100);c.quadraticCurveTo(0,-150,50,-100);c.stroke();
   for(let i=0;i<=12;i++){const u=i/12,x=-50+100*u,y=-100-100*u*(1-u);leafy(c,x,y-(i%2)*4,8.5);if(i%2)rose(c,x+2,y-4,4.6,i%4>2?'#f0567f':'#fff',i%4>2?'#ffb0c4':'#ffe3ea')}for(const s of[-1,1])for(let i=0;i<4;i++)leafy(c,s*51+(i%2?4:-4),-88+i*13,6.5);
   c.save();c.translate(0,-104);c.rotate(wob(t,calm,1.3,0,.02));line(c,'#7d512b',2,[-30,-8],[-30,4]);line(c,'#7d512b',2,[30,-8],[30,4]);rr(c,-46,2,92,28,6,'#7d4a25');rr(c,-43,4,86,23,5,'#ffe9bf');text(c,'Nông trại',0,16.5,17,'#7a3d14');c.restore()});
  // giếng nước
  put(O.well,(c,t,calm)=>{ell(c,5,3,46,14,sh);c.fillStyle='#8d8f9c';c.beginPath();c.moveTo(-38,-34);c.lineTo(-38,-4);c.quadraticCurveTo(0,16,38,-4);c.lineTo(38,-34);c.fill();
   for(let j=0;j<3;j++)for(let i=0;i<5;i++){const a=(i-2+(j%2)*.5)*16;if(Math.abs(a)<36)rr(c,a-7,-26+j*10-a*a*.004+3,14,8,3,(i+j)%3?'#c3c6cf':'#aeb2bf')}
   ell(c,0,-35,40,13,'#d9dbe0');ell(c,0,-35,31,9,'#33566b');ell(c,-4,-33,22,5,'#5fb8cf');for(const s of[-1,1]){rr(c,s*31-4,-92,8,58,1,'#8f5429');rr(c,s*31-4,-92,3,58,1,'#c98447')}
   line(c,'#b06b35',6,[-34,-66],[34,-66]);line(c,'#7d512b',3,[36,-66],[44,-66],[44,-56]);const s=wob(t,calm,1.5,1,2);line(c,'#f1dcae',2,[0,-66],[s,-52]);poly(c,'#d68e4e',[s-10,-52],[s+10,-52],[s+8,-36],[s-8,-36]);c.fillStyle='#7d8896';c.fillRect(s-10,-48,20,2.5);ell(c,s,-52,10,3,'#5fb8cf');
   poly(c,'#e2574a',[-48,-88],[-26,-114],[26,-114],[48,-88]);poly(c,'#b93c39',[-48,-88],[48,-88],[45,-82],[-45,-82]);for(let i=-2;i<=2;i++)line(c,'#c9463f',2,[i*12,-112],[i*19,-90]);rr(c,-29,-118,58,6,3,'#ff8a72')});
  // bù nhìn áo tím, quạ đậu tay
  put(O.scare,(c,t,calm)=>{ell(c,3,1,20,6,sh);c.save();c.rotate(wob(t,calm,1.3,2,.03));rr(c,-3,-72,6,73,2,'#8f5429');rr(c,-40,-68,80,5,2,'#8f5429');for(const q of[-1,1])for(let i=-1;i<2;i++)line(c,'#ffdc7a',2.5,[q*37,-65],[q*45,-62+i*5]);
   poly(c,'#8a62c4',[-30,-73],[30,-73],[32,-58],[16,-55],[19,-22],[-19,-22],[-16,-55],[-32,-58]);for(let i=0;i<3;i++){c.fillStyle='#b08fe0';c.fillRect(-14+i*11,-54,3,31)}rr(c,-13,-40,11,11,1,'#ffb03a');rr(c,5,-34,9,9,1,'#5fc7b5');poly(c,'#ffdc7a',[-18,-22],[18,-22],[13,-13],[6,-20],[0,-11],[-6,-20],[-13,-13]);poly(c,'#e2574a',[-13,-74],[13,-74],[8,-65],[0,-68],[-8,-65]);
   ell(c,0,-86,15,14,'#ffe2b0');ell(c,-5,-87,2,2.4,'#4a2a12');ell(c,5,-87,2,2.4,'#4a2a12');ell(c,-9,-82,3,2,'#ff9d8a');ell(c,9,-82,3,2,'#ff9d8a');poly(c,'#f07b3a',[-2,-84],[2,-84],[0,-80]);c.strokeStyle='#4a2a12';c.lineWidth=1.6;c.beginPath();c.arc(0,-83,6,.5,2.6);c.stroke();ell(c,0,-96,25,5.5,'#c98f28');poly(c,'#eebb4e',[-14,-97],[-7,-117],[4,-119],[14,-97]);poly(c,'#2fa58f',[-14,-101],[13,-102],[14,-97],[-14,-97]);
   ell(c,33,-76,8,6,'#3b3f55');ell(c,39,-82,5,5,'#3b3f55');poly(c,'#ffb03a',[43,-83],[50,-81],[43,-79]);ell(c,40.5,-83,1.2,1.4,'#fff');poly(c,'#2b2e42',[27,-77],[17,-72],[28,-72]);c.restore()});
  // xe cút kít đầy rau
  put(O.barrow,c=>{ell(c,3,2,50,9,sh);line(c,'#8f5429',5,[-52,-32],[-16,-20],[22,-10]);for(const s of[-22,-10])rr(c,s,-16,5,17,1,'#8f5429');
   for(const[x,y,q]of[[-18,-42,11],[0,-46,13],[18,-43,11]]){leafy(c,x,y,q,'#4aa35c','#a5dd7c');ell(c,x,y+1,q*.45,q*.4,'#d3f0a5')}for(const x of[-27,-9,10,25]){poly(c,'#ff8a3c',[x-4,-42],[x+4,-42],[x+1,-28]);line(c,'#3f9a5a',2,[x-3,-49],[x,-42],[x+3,-49])}
   poly(c,'#2fa58f',[-34,-36],[36,-36],[24,-12],[-22,-12]);poly(c,'#23806f',[-26,-20],[28,-20],[24,-12],[-22,-12]);rr(c,-36,-39,74,6,3,'#5fd0b8');ell(c,31,-9,11,11,'#4b4f5e');ell(c,31,-9,6.5,6.5,'#c3c6cf');ell(c,31,-9,2.5,2.5,'#4b4f5e')});
  // khóm hướng dương
  O.sun.forEach((o,i)=>put(o,(c,t,calm)=>{ell(c,3,2,24,7,sh);for(const[a,h,q]of[[-14,74,11],[13,64,10],[0,94,13]]){const s=wob(t,calm,1.1,a+i,2.5);curve(c,'#3a8f4e',4,a,0,a,-h*.5,a+s,-h);ell(c,a-8,-h*.4,9,4,'#55ac5c',.5);ell(c,a+8,-h*.55,9,4,'#6cc46a',-.5);for(let j=0;j<11;j++){const u=j*.571;ell(c,a+s+Math.cos(u)*q,-h+Math.sin(u)*q,q*.5,q*.32,j%2?'#ffc21f':'#ffdc4a',u)}ell(c,a+s,-h,q*.68,q*.68,'#7a4520');ell(c,a+s-1.5,-h-1.5,q*.36,q*.36,'#a5652f')}}));
  // bí ngô
  put(O.pump,c=>{ell(c,3,2,42,10,sh);curve(c,'#3a8f4e',3,-36,-4,-10,-34,30,-6);for(const[x,q]of[[-20,15],[20,13],[1,20]]){for(const[a,f]of[[-.62,'#e2721f'],[.62,'#e2721f'],[-.3,'#f58a2c'],[.3,'#f58a2c'],[0,'#ffa647']])ell(c,x+a*q,-q*.72,q*.5,q*.76,f);rr(c,x-2.5,-q*1.72,5,8,2,'#4f8a42')}leafy(c,-34,-6,7);leafy(c,35,-5,7)});
  // chậu hoa và bình tưới
  put(O.pots,c=>{ell(c,3,2,38,8,sh);for(const[x,q,f]of[[-22,1,'#ff7aa8'],[2,.8,'#fff']]){leafy(c,x,-26*q,12*q);for(const[a,b]of[[-7,-26],[0,-34],[7,-27],[1,-24]])flower(c,x+a*q,b*q,3.6,f);poly(c,'#d9693f',[x-12*q,-18*q],[x+12*q,-18*q],[x+8*q,1],[x-8*q,1]);rr(c,x-14*q,-21*q,28*q,6*q,2,'#f08d5c')}
   rr(c,17,-20,20,21,4,'#4a9fd8');rr(c,17,-20,6,21,3,'#8fcdf0');line(c,'#3a82b8',4,[36,-8],[46,-20]);ell(c,47,-21,4,3,'#8fcdf0');c.strokeStyle='#3a82b8';c.lineWidth=3;c.beginPath();c.arc(26,-20,9,3.2,6.2);c.stroke()});return L},
 lights:O=>[[O.house.x,O.house.y-50*O.k,150],[O.vine.x,O.vine.y-60*O.k,80],[O.gate.x,O.gate.y-70,95]],
 thumb:mini(g=>{g.fillStyle=grad(g,0,28,'#ffb56b','#fff3cf');g.fillRect(0,0,120,30);ell(g,84,10,5,5,'#fffdf0');ridge(g,120,30,'#9cc08a',x=>9+Math.sin(x/17)*3);g.fillStyle=grad(g,28,80,'#86d09a','#4fae80');g.fillRect(0,28,120,52);for(let x=0;x<124;x+=8)leafy(g,x,28,5);
  rr(g,32,13,42,19,1,'#c9f0ec');poly(g,'#a9e2e6',[29,16],[38,4],[68,4],[77,16]);for(let i=0;i<5;i++){line(g,'#fff',1.2,[40+i*6.5,4],[33+i*10,16]);line(g,'#fff',1.2,[33+i*10,16],[33+i*10,31])}rr(g,29,15,48,2,1,'#fff');rr(g,32,28,42,4,.5,'#d9764a');
  rr(g,24,38,90,40,6,'#ecc78d');for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=29+i*43,y=43+j*18;rr(g,x,y,37,13,2,'#8f5429');rr(g,x,y,37,10.5,2,'#d68e4e');rr(g,x+2,y+2,33,7,1,'#6b4026');for(let a=0;a<3;a++){leafy(g,x+7.5+a*11,y+3,4.2,'#2f8a55','#8bdc7a');ell(g,x+7.5+a*11,y+3.5,1.7,1.7,['#ff6b4a','#ffd84a','#ff8fb4','#fff'][(i+j*2+a)%4])}}
  rr(g,11,50,2,22,.5,'#8f5429');poly(g,'#8a62c4',[4,52],[20,52],[16,56],[16,65],[8,65],[8,56]);ell(g,12,47,4.4,4.2,'#ffe2b0');ell(g,12,44,7,1.6,'#c98f28');poly(g,'#eebb4e',[8,44],[11,37],[13,37],[16,44])})};

/* ================= CHỢ ================= */
// người bán: vẽ quanh (0,0) là tâm đầu
const VEN={food:{f:'#b0713f',l:'#f2d3a4',a:'#fff',ear:'bear'},grocer:{f:'#8f97a8',l:'#fff',a:'#3f9a6a',ear:'cat'},seed:{f:'#fff6ee',l:'#ffd3dc',a:'#f2a93b',ear:'rabbit'},decor:{f:'#ee7d36',l:'#fff3e2',a:'#4f7fd0',ear:'fox'}};
const vendor=(c,id,t,calm)=>{const v=VEN[id],y=wob(t,calm,2,id.length,1.2),e=v.ear,bl=!calm&&(t+id.length*.7)%3.4<.14;c.save();c.translate(0,y);
 rr(c,-20,14,40,40,14,v.f);rr(c,-14,18,28,36,7,v.a);line(c,v.a,4,[-12,20],[-16,13]);line(c,v.a,4,[12,20],[16,13]);
 if(e==='bear')for(const s of[-1,1]){ell(c,s*15,-15,8,8,v.f);ell(c,s*15,-15,4.5,4.5,v.l)}
 else if(e==='rabbit')for(const s of[-1,1]){ell(c,s*9,-25,6,15,v.f,s*.18);ell(c,s*9,-24,3,11,v.l,s*.18)}
 else for(const s of[-1,1]){poly(c,v.f,[s*20,-6],[s*18,-30],[s*3,-16]);poly(c,e==='fox'?'#5a3428':'#ffc2cc',[s*17,-13],[s*16.5,-24],[s*8,-16])}
 ell(c,0,0,22,19,v.f);if(e==='fox'){ell(c,-11,6,11,9,v.l);ell(c,11,6,11,9,v.l);ell(c,0,8,9,8,v.l)}else ell(c,0,7,11,8,e==='rabbit'?'#fff':v.l);
 if(e==='cat')for(const a of[-6,0,6])line(c,'#6a7286',2.4,[a,-17],[a*.8,-11]);
 for(const s of[-1,1]){if(bl)line(c,'#3b2219',2,[s*8-3,-1],[s*8+3,-1]);else{ell(c,s*8,-1,2.8,3.4,'#3b2219');ell(c,s*8-1,-2.4,1,1.1,'#fff')}ell(c,s*14,5,3.6,2.4,'#ff9d9dbb')}
 ell(c,0,4,3,2.2,e==='rabbit'?'#f07b93':'#3b2219');c.strokeStyle='#3b2219';c.lineWidth=1.5;c.beginPath();c.arc(-3,7,3,.2,2.9);c.stroke();c.beginPath();c.arc(3,7,3,.2,2.9);c.stroke();
 if(id==='food'){rr(c,-13,-22,26,8,2,'#fff');for(const[a,b,q]of[[-9,-27,8],[9,-27,8],[0,-31,10]])ell(c,a,b,q,q*.85,'#fff');c.fillStyle='#e3e6ee';c.fillRect(-13,-16,26,2)}
 if(id==='seed'){ell(c,0,-13,24,5,'#d9a233');rr(c,-13,-25,26,13,6,'#f2c55a');c.fillStyle='#3f9a6a';c.fillRect(-13,-17,26,3.5)}
 if(id==='grocer'){poly(c,'#3f9a6a',[-21,-9],[-15,-18],[15,-18],[21,-9]);rr(c,-21,-11,42,4,2,'#66bf8a')}
 if(id==='decor'){ell(c,12,-17,5,4,'#4f7fd0');ell(c,20,-14,5,4,'#4f7fd0');ell(c,16,-15.5,2.6,2.6,'#a9c6f5')}
 c.restore()};
const crate=(c,x,y,w,h)=>{rr(c,x,y,w,h,2,'#b9763c');for(let j=0;j<h-4;j+=8){rr(c,x,y+j,w,6.5,1,'#dc9c5a')}for(const a of[x,x+w-4])rr(c,a,y,4,h,1,'#9a5c2b')};
// hàng bày trên mặt quầy: y=-60 là mép trên mặt quầy
const GOODS={
 food(c,t,calm){ // xửng bánh bao, cơm nắm, xiên nướng, bánh mì
  for(const[x,n]of[[-62,3],[-34,2]]){for(let j=0;j<n;j++){rr(c,x-14,-70-j*10,28,10,2,'#d9a860');c.fillStyle='#a8743a';c.fillRect(x-14,-63-j*10,28,2)}const y=-70-n*10+10;ell(c,x,y,14,4,'#f3d9a5');for(const a of[-7,7,0])ell(c,x+a,y-4-(a?0:2),6,5.4,'#fff'),ell(c,x+a,y-7-(a?0:2),1.4,1.2,'#e9b8a0');for(let i=0;i<2;i++){const f=calm?.4:(t*.4+i*.5+n*.2)%1;c.globalAlpha=Math.sin(f*3.14)*.6;ell(c,x+Math.sin(f*6+i)*4,y-10-f*24,4+f*4,4+f*5,'#fff');c.globalAlpha=1}}
  rr(c,18,-64,36,5,2,'#e8edf2');for(const x of[26,37,48]){c.fillStyle='#fff';c.beginPath();c.moveTo(x-8,-64);c.quadraticCurveTo(x-6,-74,x,-79);c.quadraticCurveTo(x+6,-74,x+8,-64);c.fill();rr(c,x-3.5,-71,7,7,1,'#2f4a3c')}
  rr(c,58,-78,22,18,2,'#b9763c');for(const[x,a]of[[62,-.25],[69,0],[76,.25]]){ell(c,x,-86,5,13,'#e0923f',a);for(const b of[-92,-86,-80])line(c,'#ffd79a',1.6,[x-2,b],[x+2,b-2])}},
 grocer(c){ // cà chua, cà rốt, trứng, sữa, bột
  const box=(x,w,f)=>{f(x,w);crate(c,x-w/2,-72,w,14)};
  box(-62,34,x=>{for(let i=0;i<7;i++){const a=x-12+i%4*8+(i>3?4:0),b=-74-(i>3?7:0);ell(c,a,b,5.2,5,'#ee4b3a');ell(c,a-1.5,b-1.8,1.6,1.3,'#ffb3a0');rr(c,a-1.5,b-6,3,2,1,'#3f9a4a')}});
  box(-26,32,x=>{for(let i=0;i<4;i++){const a=x-11+i*7.3;line(c,'#4aa35c',2,[a-3,-93],[a,-84],[a+3,-93]);line(c,'#4aa35c',2,[a,-84],[a,-95]);poly(c,i%2?'#ff9a3c':'#ff8427',[a-4,-85],[a+4,-85],[a+1.5,-66],[a-1.5,-66])}});
  box(28,30,x=>{for(let i=0;i<4;i++)ell(c,x-10.5+i*7,-75,4,5.4,i%2?'#fff3e0':'#f3cfa2');for(let i=0;i<3;i++)ell(c,x-7+i*7,-80,4,5.4,i%2?'#f3cfa2':'#fff8ec')});
  rr(c,47,-81,12,21,3,'#fff');rr(c,49.5,-89,7,10,2,'#e6f0f7');rr(c,49,-91,8,4,1,'#3f8fd8');rr(c,47,-74,12,7,0,'#8fc8f2');
  poly(c,'#f6ead2',[63,-60],[82,-60],[80,-86],[65,-86]);rr(c,63,-91,19,7,2,'#e3cfa6');ell(c,72.5,-72,6,6,'#f2a93b');line(c,'#fff',1.6,[72.5,-68],[72.5,-76])},
 seed(c){ // gói hạt giống có hình, cây con, bao hạt
  [[-72,'#ff8a3c'],[-54,'#ee4b3a'],[-36,'#ffd23c']].forEach(([x,f],i)=>{rr(c,x-8,-88+i%2*2,16,28,2,'#fff');rr(c,x-8,-88+i%2*2,16,7,2,['#3f9a6a','#d9568a','#4f7fd0'][i]);ell(c,x,-70,4.6,5.2,f);line(c,'#3f9a4a',2,[x-2,-79],[x,-75],[x+2,-79])});
  for(const x of[24,42]){line(c,'#4aa35c',2.4,[x,-72],[x,-84]);ell(c,x-5,-85,5.5,3.2,'#6cc46a',.5);ell(c,x+5,-87,5.5,3.2,'#4aa35c',-.5);poly(c,'#d9693f',[x-7,-73],[x+7,-73],[x+5,-60],[x-5,-60]);rr(c,x-8,-75,16,4,1,'#f08d5c')}
  poly(c,'#cfa56a',[55,-60],[82,-60],[80,-78],[57,-78]);ell(c,68.5,-78,13,4.5,'#ecd0a0');ell(c,68.5,-79,10.5,3.5,'#7a4a25');for(let i=0;i<9;i++)ell(c,60+i*2.1,-80+(i*5)%4,1.5,1.1,i%2?'#f2dca8':'#c98a4c')},
 decor(c,t,calm){ // tranh, bình hoa, đèn, gấu bông, đồng hồ
  rr(c,-82,-89,28,29,2,'#d9a233');rr(c,-79,-86,22,23,1,'#8fd3f0');ell(c,-63,-81,3,3,'#fff3b0');poly(c,'#4aa35c',[-79,-63],[-72,-75],[-65,-66],[-61,-71],[-57,-63]);
  for(const[a,b,f]of[[-6,-88,'#ff7aa8'],[5,-91,'#ffd23c'],[0,-83,'#fff']]){line(c,'#4aa35c',2,[-38,-74],[-38+a,b]);flower(c,-38+a,b,4,f)}c.fillStyle='#4f7fd0';c.beginPath();c.moveTo(-42,-77);c.quadraticCurveTo(-52,-64,-43,-60);c.lineTo(-33,-60);c.quadraticCurveTo(-24,-64,-34,-77);c.fill();line(c,'#cfe0fb',2,[-45,-68],[-31,-68]);
  const g=.5+wob(t,calm,3,0,.12);c.globalAlpha=g;ell(c,30,-80,15,13,'#fff0a8');c.globalAlpha=1;rr(c,28.5,-76,3,14,1,'#8a5a2b');rr(c,23,-63,14,3.5,1.5,'#8a5a2b');poly(c,'#ff8f6b',[25,-90],[35,-90],[41,-75],[19,-75]);poly(c,'#ffc2a5',[25,-90],[29,-90],[26,-75],[19,-75]);
  ell(c,55,-66,8,7,'#d9a5c4');for(const s of[-1,1])ell(c,55+s*6,-84,3.5,3.5,'#d9a5c4');ell(c,55,-78,8,7.4,'#ecbfd9');ell(c,52,-79,1.2,1.5,'#3b2219');ell(c,58,-79,1.2,1.5,'#3b2219');ell(c,55,-76,2.4,1.8,'#fff');
  ell(c,75,-70,9.5,9.5,'#3fa79a');ell(c,75,-70,7,7,'#fff');line(c,'#3b2219',1.6,[75,-75],[75,-70],[79,-68])}};
const STY={food:['#e8483f','#fff3e2','#b7302f','#ffdf9a'],grocer:['#2f9a68','#f4fbe9','#1f7550','#d8f2a5'],seed:['#f2a52c','#fffbe8','#b96f12','#fff0b0'],decor:['#6a68d0','#f4efff','#4a479f','#ffd0e4']};
const stall=(c,o,t,calm)=>{const[A,B,C,E]=STY[o.id];at(c,o.x,o.y,o.w/180,c=>{ell(c,6,4,98,13,'#7a3d4a55');
 rr(c,-82,-150,164,96,2,C);c.fillStyle='#00000026';c.fillRect(-82,-150,164,96);for(let x=-70;x<80;x+=20){c.fillStyle='#ffffff10';c.fillRect(x,-150,10,96)}
 for(const s of[-1,1]){rr(c,s*84-4,-168,8,170,2,'#8a5230');rr(c,s*84-4,-168,3,168,1,'#c4834e')}
 c.save();c.translate(0,-103);vendor(c,o.id,t,calm);c.restore();
 // quầy gỗ phủ khăn
 rr(c,-86,-58,172,60,3,'#a8683a');for(let x=-86;x<86;x+=21.5){c.fillStyle='#8a5230';c.fillRect(x,-50,1.6,50)}rr(c,-86,-4,172,6,2,'#7a4526');
 for(let i=0;i<8;i++){const x=-86+i*21.5;c.fillStyle=i%2?B:E;c.beginPath();c.moveTo(x,-56);c.lineTo(x+21.5,-56);c.lineTo(x+21.5,-34);c.quadraticCurveTo(x+10.75,-22,x,-34);c.fill()}rr(c,-91,-62,182,8,3,'#f3cb94');c.fillStyle='#c98f58';c.fillRect(-90,-56,180,2);
 GOODS[o.id](c,t,calm);
 // mái bạt sọc
 const n=9,w=200/n;for(let i=0;i<n;i++){const a=-88+i*176/n,b=a+176/n,p=-100+i*w,q=p+w;poly(c,i%2?B:A,[a,-172],[b+.4,-172],[q+.4,-142],[p,-142]);c.beginPath();c.arc(p+w/2,-142.5,w/2,0,3.1416);c.fill();poly(c,'#00000014',[p,-147],[q,-147],[q,-142],[p,-142])}
 // đèn lồng hai đầu
 for(const s of[-1,1]){const g=wob(t,calm,1.6,o.x+s,1.6);line(c,'#5a3428',1.3,[s*92,-136],[s*92+g,-126]);ell(c,s*92+g,-116,8,10,s<0?'#ff6a4a':'#ffb93c');ell(c,s*92+g,-116,3.2,9,'#ffe9a8');rr(c,s*92+g-4,-127,8,3,1,'#5a3428');rr(c,s*92+g-4,-107,8,3,1,'#5a3428')}
 // biển tên
 for(const x of[-50,46])rr(c,x,-176,4,8,1,'#5a3428');rr(c,-76,-205,152,33,8,'#5a3428');rr(c,-73,-202,146,27,6,'#fff6df');rr(c,-73,-202,146,27,6,E+'66');text(c,o.n,0,-187.5,21,C)})};
const TOWN=[['#ffd1b8','#d9604f','#5a9fb0'],['#bfe3dc','#c4574a','#e98a5c'],['#fff0c4','#5f7fb8','#4f9a78'],['#f5b8c4','#7a5f9c','#fff'],['#cfd4f2','#d9774f','#d9568a'],['#d8ebb8','#a8504f','#4f7fb0']];
export const market={id:'market',n:'Chợ',price:0,say:'Phố chợ buổi sáng, bốn quầy hàng dưới mái bạt sọc.',
 // rộng: hai quầy giữa lùi sau, hai quầy bìa ra trước để né bản đồ nhỏ; điện thoại: 2 hàng x 2
 layout({W,H,HZ,nar}){const D=H-HZ,P=(x,f)=>({x:W*x,y:HZ+D*f}),w=nar?cl(W*.335,150,Math.max(150,Math.min(225,D*.42))):cl(W*.19,150,Math.max(150,Math.min(225,D*.44)));
  const at4=nar?[[.26,.45],[.74,.45],[.26,.81],[.74,.81]]:[[.135,.66],[.37,.4],[.63,.4],[.865,.66]],N=[['food','Đồ ăn sẵn'],['grocer','Nguyên liệu'],['seed','Hạt giống'],['decor','Đồ trang trí']];
  const stalls=at4.map(([x,f],i)=>({id:N[i][0],n:N[i][1],x:W*x,y:!nar&&i%3===0?Math.min(Math.max(HZ+D*f,262+w*1.15),H-62):HZ+D*f,w,h:w*207/180}));
  const O={stalls,front:stalls.map(o=>({x:o.x+(o.x<W/2?1:-1)*w*.24,y:Math.min(o.y+36,H-20)})),exit:{x:Math.max(86,W*.085),y:HZ+64,w:128,h:140},
   fount:nar?P(.5,.165):P(.5,.74),lamp:nar?[P(.5,.48),P(.5,.85)]:[P(.25,.35),P(.75,.35)],crates:nar?P(.9,.95):P(.5,.37),buck:nar?P(.13,.95):P(.3,.92),barrel:nar?P(.5,.965):P(.71,.93),k:cl(HZ/190,.85,1.15)};
  O.fk=nar?cl(W/650,.85,1)*.8:1;
  O.solid=[...stalls.map(o=>({x:o.x,y:o.y-8,rx:w*.5,ry:22})),{x:O.fount.x,y:O.fount.y-8,rx:64*O.fk,ry:22},...O.lamp.map(o=>({...o,rx:13,ry:8})),{...O.crates,rx:36,ry:12},{...O.buck,rx:38,ry:12},{...O.barrel,rx:32,ry:12}];return O},
 paint(g,{W,H,HZ,O}){const r=rng(97),D=H-HZ,k=O.k,F=O.fount;
  g.fillStyle=grad(g,0,HZ,'#86b6f0','#f3c4e0','#ffe6cc');g.fillRect(0,0,W,HZ+4);glow(g,W*.5,HZ*.6,HZ*.8,'#fff4d0cc');ell(g,W*.5,HZ*.6,20,20,'#fffbe8');for(const[x,y,q]of[[.12,.36,.9],[.34,.5,.7],[.68,.38,.9],[.9,.52,.8]])cloud(g,W*x,HZ*y,q,'#fff3f7dd');
  // mái nhà xa
  for(let x=-10;x<W;){const w=34+r()*30,h=62+r()*34;poly(g,'#d9b3d6',[x,HZ],[x,HZ-h*k],[x+w/2,HZ-(h+20)*k],[x+w,HZ-h*k],[x+w,HZ]);x+=w}
  // dãy nhà phố
  for(let i=0,x=-14;x<W;i++){const w=(84+r()*26)*k,[f,m,s]=TOWN[i%6],b=HZ+30,h=(84+r()*22)*k,y=b-h;g.fillStyle=f;g.fillRect(x,y,w,h);g.fillStyle='#00000012';g.fillRect(x+w-9,y,9,h);g.fillStyle='#ffffff55';g.fillRect(x,y,4,h);
   if(i%2){poly(g,m,[x-5,y+3],[x+w/2,y-30*k],[x+w+5,y+3]);poly(g,'#ffffff2a',[x-5,y+3],[x+w/2,y-30*k],[x+w/2,y-24*k],[x+4,y+3]);ell(g,x+w/2,y-8*k,6,6,'#fff');ell(g,x+w/2,y-8*k,4,4,'#7fb8d0')}else{poly(g,m,[x-4,y+3],[x+9,y-22*k],[x+w-9,y-22*k],[x+w+4,y+3]);g.strokeStyle='#ffffff30';g.lineWidth=2;for(let j=1;j<3;j++){g.beginPath();g.moveTo(x+9-j*4,y-22*k+j*8*k);g.lineTo(x+w-9+j*4,y-22*k+j*8*k);g.stroke()}rr(g,x+w*.7,y-36*k,11,20*k,1,'#b8766a')}
   for(const a of[.27,.73]){const q=x+w*a,z=y+13*k;rr(g,q-10,z,20,24*k,2,'#fff');rr(g,q-8,z+2,16,20*k,1,'#7fb8d0');poly(g,'#ffffff77',[q-8,z+12*k],[q+3,z+2],[q+8,z+2],[q-8,z+18*k]);g.fillStyle='#fff';g.fillRect(q-1,z,2,24*k);rr(g,q-17,z,6,24*k,1,s);rr(g,q+11,z,6,24*k,1,s);rr(g,q-12,z+23*k,24,5,1,'#9a5c3a');for(let j=0;j<4;j++)rose(g,q-9+j*6,z+22*k,3.4,j%2?'#ff6f91':'#ffcf4a','#fff0d0')}
   rr(g,x+w/2-10,b-34*k,20,34*k,[9,9,0,0],'#7a4a35');rr(g,x+w/2-7,b-31*k,14,31*k,[7,7,0,0],m);ell(g,x+w/2+4,b-14*k,1.6,1.6,'#ffe08a');x+=w}
  // thềm đá và nền gạch hồng
  g.fillStyle='#b98a94';g.fillRect(0,HZ+30,W,10);g.fillStyle='#f3e3d8';g.fillRect(0,HZ+28,W,8);for(let x=20;x<W;x+=44){g.fillStyle='#cdb3ac';g.fillRect(x,HZ+28,2,8)}
  g.fillStyle='#b9646a';g.fillRect(0,HZ+40,W,H);
  for(let y=HZ+40,j=0;y<H;j++){const p=(y-HZ)/D,h=11+p*8,w=34+p*16;for(let x=-(j%2)*w/2;x<W;x+=w)rr(g,x+1,y+1,w-2,h-2,2.5,['#e59a8c','#dd8d84','#eba898','#d98380','#f0b5a0'][r()*5|0]);y+=h}
  g.fillStyle=grad(g,HZ+40,H,'#fff0d028','#fff0d000','#8a3a5a26');g.fillRect(0,HZ+40,W,H);
  // vòng khảm quanh đài nước
  const s=O.fk,ring=(a,b,f)=>ell(g,F.x,F.y-6,a*s,b*s,f);ring(134,46,'#b9646a');ring(131,44,'#f7e6cf');ring(116,38,'#5fb0b0');for(let i=0;i<36;i++){const a=i/36*TAU;ell(g,F.x+Math.cos(a)*123*s,F.y-6+Math.sin(a)*41*s,4.5,2.6,i%2?'#d9604f':'#f2b04a')}ring(112,36,'#f3d7b8');for(let i=0;i<20;i++){const a=i/20*TAU;line(g,'#d9a98e',1.6,[F.x,F.y-6],[F.x+Math.cos(a)*112*s,F.y-6+Math.sin(a)*36*s])}
  // cánh hoa và lá rơi trên nền
  for(let i=0;i<W*D/9000;i++)ell(g,r()*W,HZ+56+r()*(D-60),3.4,1.8,['#ffe3ea','#fff','#ffd98a'][r()*3|0],r()*3)},
 live(c,{W,HZ,O,t,calm}){ // cờ dây và đèn dây giữa hai dãy nhà
  const q=calm?0:t,n=Math.max(2,Math.round(W/330)),w=W/n;for(let j=0;j<n;j++){const x0=j*w,y0=HZ-46*O.k,sag=26+Math.sin(q+j)*1.5,P=u=>[x0+w*u,y0+4*sag*u*(1-u)];c.strokeStyle='#8a5a6a';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=12;i++)c.lineTo(...P(i/12));c.stroke();
   const m=Math.round(w/24);for(let i=0;i<m;i++){const[x,y]=P((i+.5)/m),s=Math.sin(q*2.4+i+j)*2;poly(c,['#e8483f','#ffc93c','#2fa58f','#fff','#6a68d0'][(i+j)%5],[x-8,y-1],[x+8,y-1],[x+s,y+15])}}
  // bồ câu mổ thóc
  const F=O.fount;[[-96,30,1],[-70,42,1],[92,34,-1]].forEach(([a,b,d],i)=>{const x=F.x+a*O.fk,y=F.y+b*O.fk,p=calm?0:Math.max(0,Math.sin(t*2.2+i*2))*5;ell(c,x,y+1,10,3,'#7a3d4a55');ell(c,x,y-7,9,6,i==1?'#fff':'#a9b0c6');poly(c,i==1?'#e3e3ea':'#8088a5',[x-d*6,y-9],[x-d*16,y-5],[x-d*6,y-4]);ell(c,x+d*8,y-13+p,4.4,4.2,i==1?'#fff':'#7f9ab0');poly(c,'#f2a03c',[x+d*11,y-14+p],[x+d*16,y-12+p],[x+d*11,y-11+p]);ell(c,x+d*9,y-14+p,.9,1,'#3b2219');line(c,'#e8786a',1.4,[x-2,y-2],[x-2,y+1]);line(c,'#e8786a',1.4,[x+2,y-2],[x+2,y+1])})},
 objects(O){const L=[],sh='#7a3d4a55',put=(o,f,k=1)=>L.push({y:o.y,draw:(c,{t=0,calm}={})=>{c.save();c.translate(o.x,o.y);c.scale(k,k);f(c,t,calm);c.restore()}});
  for(const o of O.stalls)L.push({y:o.y,draw:(c,{t=0,calm}={})=>stall(c,o,t,calm)});
  // cổng chợ
  put(O.exit,(c,t,calm)=>{ell(c,4,2,62,8,sh);for(const s of[-1,1]){rr(c,s*50-8,-8,16,10,2,'#8d6a78');rr(c,s*50-5,-112,10,106,2,'#1f8a86');rr(c,s*50-5,-112,3.5,106,1,'#6fd0c4')}
   c.fillStyle='#d9483f';c.beginPath();c.moveTo(-68,-122);c.quadraticCurveTo(-40,-124,0,-140);c.quadraticCurveTo(40,-124,68,-122);c.lineTo(60,-108);c.lineTo(-60,-108);c.fill();c.strokeStyle='#ffc93c';c.lineWidth=3;c.beginPath();c.moveTo(-68,-122);c.quadraticCurveTo(-40,-124,0,-140);c.quadraticCurveTo(40,-124,68,-122);c.stroke();
   rr(c,-45,-114,90,31,6,'#5a3428');rr(c,-42,-111,84,25,5,'#fff3cf');text(c,'Ra phố',0,-98,18,'#a5302c');
   for(const s of[-1,1]){const g=wob(t,calm,1.5,s,1.6);line(c,'#5a3428',1.3,[s*36,-83],[s*36+g,-76]);ell(c,s*36+g,-66,8,10,'#ff6a4a');ell(c,s*36+g,-66,3,9,'#ffe9a8');rr(c,s*36+g-4,-77,8,3,1,'#5a3428')}
   });
  // đài phun nước
  put(O.fount,(c,t,calm)=>{ell(c,4,2,68,17,sh);c.fillStyle='#c9a9a4';c.beginPath();c.moveTo(-60,-22);c.lineTo(-56,-4);c.quadraticCurveTo(0,18,56,-4);c.lineTo(60,-22);c.fill();for(let i=-3;i<=3;i++)line(c,'#a88883',1.6,[i*17,-14+8*(1-i*i/9)],[i*16,-3+10*(1-i*i/9)]);
   ell(c,0,-22,62,17,'#f6e7dc');ell(c,0,-22,54,13,'#2f9fb8');ell(c,0,-20,48,10,'#67cfdc');poly(c,'#d9bdb4',[-7,-22],[-5,-58],[5,-58],[7,-22]);poly(c,'#f6e7dc',[-7,-22],[-5,-58],[0,-58],[-1,-22]);c.fillStyle='#d9bdb4';c.beginPath();c.moveTo(-28,-60);c.quadraticCurveTo(0,-38,28,-60);c.fill();ell(c,0,-60,29,7,'#f6e7dc');ell(c,0,-60,24,5,'#67cfdc');rr(c,-3,-74,6,14,2,'#f6e7dc');
   c.lineCap='round';for(const s of[-1,1])for(const[a,b]of[[20,8],[34,0]]){c.strokeStyle='#e3faff';c.lineWidth=2.6;c.setLineDash([7,5]);c.lineDashOffset=calm?0:-t*34;c.beginPath();c.moveTo(0,-76);c.quadraticCurveTo(s*a*.7,-92-b,s*a,-62+(a>30?40:0));c.stroke()}c.setLineDash([]);
   for(let i=0;i<3;i++){const f=calm?i/3:(t*.7+i/3)%1;c.globalAlpha=1-f;c.strokeStyle='#fff';c.lineWidth=1.6;for(const s of[-1,1]){c.beginPath();c.ellipse(s*34,-20,3+f*12,1.4+f*3.4,0,0,TAU);c.stroke()}}c.globalAlpha=1},O.fk);
  // cột đèn ba nhánh
  O.lamp.forEach(o=>put(o,(c,t,calm)=>{ell(c,3,1,15,5,sh);rr(c,-9,-8,18,10,3,'#2f4a5c');rr(c,-3.5,-124,7,120,2,'#2f4a5c');rr(c,-3.5,-124,2.5,118,1,'#6f93a8');curve(c,'#2f4a5c',4,-22,-108,0,-128,22,-108);for(const s of[-1,1]){const g=wob(t,calm,1.4,o.x+s,1.4);ell(c,s*22+g,-96,8.5,11,s<0?'#ffb93c':'#ff7a5c');ell(c,s*22+g,-96,3.4,10,'#fff0b8');rr(c,s*22+g-4,-108,8,3,1,'#2f4a5c')}ell(c,0,-130,8,9,'#fff0b8');rr(c,-6,-124,12,4,1,'#2f4a5c');
   ell(c,0,-60,17,11,'#3f9a5a');for(const[a,b,f]of[[-11,-60,'#ff6f91'],[-3,-66,'#fff'],[6,-64,'#ffcf4a'],[12,-58,'#ff6f91'],[0,-57,'#ffcf4a']])flower(c,a,b,3.6,f);rr(c,-11,-54,22,7,3,'#8a5230')}));
  // thùng hàng, mèo ngủ trên nóc
  put(O.crates,(c,t,calm)=>{ell(c,4,2,38,9,sh);for(let i=0;i<5;i++)ell(c,-27+i*6.5,-29,4.6,4.6,i%2?'#ffb03a':'#ff8f2c');crate(c,-34,-27,34,28);for(let i=0;i<4;i++)leafy(c,7+i*7,-27,5.5,'#4aa35c','#a5dd7c');crate(c,1,-25,32,26);crate(c,-18,-52,34,26);const b=wob(t,calm,1.6,0,.8);ell(c,0,-59,16,8+b,'#fff');ell(c,5,-62-b,9,5,'#f2a55c');ell(c,-12,-60,7.5,6.5,'#fff');poly(c,'#f2a55c',[-18,-63],[-17,-71],[-12,-66]);poly(c,'#fff',[-11,-66],[-7,-71],[-6,-63]);line(c,'#3b2219',1.3,[-16,-60],[-13,-59]);line(c,'#3b2219',1.3,[-10,-59],[-8,-60]);curve(c,'#f2a55c',4,14,-57,24,-52,16,-46)});
  // xô hoa tươi
  put(O.buck,c=>{ell(c,3,2,42,8,sh);[[-25,'#ff6f91','#7fb8d8'],[0,'#ffcf4a','#e8e2d8'],[25,'#b48be8','#8fcbb0']].forEach(([x,f,b])=>{for(const[a,h]of[[-9,34],[0,42],[9,35],[-4,30],[5,30]]){line(c,'#3f9a5a',2,[x,-16],[x+a,-h]);flower(c,x+a,-h,4.6,f)}poly(c,b,[x-11,-22],[x+11,-22],[x+8,1],[x-8,1]);poly(c,'#00000016',[x+3,-22],[x+11,-22],[x+8,1],[x+2,1]);rr(c,x-12.5,-24,25,4,2,'#ffffffcc')})});
  // thùng gỗ và bao tải
  put(O.barrel,c=>{ell(c,3,2,38,8,sh);c.fillStyle='#b06b38';c.beginPath();c.moveTo(-28,-40);c.quadraticCurveTo(-34,-20,-28,0);c.lineTo(0,0);c.quadraticCurveTo(6,-20,0,-40);c.fill();for(const x of[-21,-14,-7])line(c,'#8a4d24',1.4,[x,-38],[x,-1]);for(const y of[-31,-9])rr(c,-31,y,34,4,1,'#6b7486');ell(c,-14,-40,14.5,4.5,'#6b3f20');for(let i=0;i<6;i++)ell(c,-23+i*3.6,-42-(i%2)*3,4.6,4.4,i%2?'#e8483f':'#c9342f');
   c.fillStyle='#e6cfa0';c.beginPath();c.moveTo(6,-26);c.quadraticCurveTo(2,0,8,1);c.lineTo(32,1);c.quadraticCurveTo(38,0,32,-26);c.fill();ell(c,19,-27,13.5,4.5,'#f6e6c2');ell(c,19,-28,11,3.4,'#fffaf0');ell(c,19,-12,6,6,'#d9604f55')});return L},
 lights:O=>[...O.stalls.flatMap(o=>[[o.x-o.w*.51,o.y-o.w*.64,85],[o.x+o.w*.51,o.y-o.w*.64,85],[o.x,o.y-o.w*.5,100]]),...O.lamp.map(o=>[o.x,o.y-104,125]),[O.exit.x,O.exit.y-66,95]],
 thumb:mini(g=>{g.fillStyle=grad(g,0,30,'#86b6f0','#ffd9d8');g.fillRect(0,0,120,32);for(let i=0;i<6;i++){const x=i*20,[f,m]=TOWN[i];g.fillStyle=f;g.fillRect(x,14,20,20);poly(g,m,[x-1,15],[x+10,5],[x+21,15]);for(const a of[5,12])rr(g,x+a,19,4,6,.5,'#7fb8d0')}
  g.fillStyle='#e59a8c';g.fillRect(0,34,120,46);for(let y=38,j=0;y<80;y+=6,j++){line(g,'#c97478',.8,[0,y],[120,y]);for(let x=j%2*6;x<120;x+=12)line(g,'#c97478',.8,[x,y],[x,y+6])}
  for(let i=0;i<11;i++){const x=6+i*11,y=9+Math.sin(i/10*3.14)*5;poly(g,['#e8483f','#ffc93c','#2fa58f','#fff'][i%4],[x-3.4,y],[x+3.4,y],[x,y+6])}
  for(const[x,y,id]of[[33,51,'grocer'],[87,51,'seed'],[33,77,'food'],[87,77,'decor']]){const[A,B,C]=STY[id];rr(g,x-19,y-18,38,12,1,C);ell(g,x,y-9,4.6,4.2,VEN[id].f);ell(g,x-1.7,y-9.4,.7,.8,'#3b2219');ell(g,x+1.7,y-9.4,.7,.8,'#3b2219');rr(g,x-20,y-7,40,8,1,'#a8683a');rr(g,x-21,y-7.5,42,2.2,1,'#f3cb94');for(const a of[-14,-9,9,14])ell(g,x+a,y-9,2.3,2.2,['#ffc93c','#ff7a4d'][a&1]);for(let i=0;i<7;i++){const a=x-22+i*6.3;g.fillStyle=i%2?B:A;g.fillRect(a,y-23,6.4,6);g.beginPath();g.arc(a+3.2,y-17,3.2,0,3.15);g.fill()}}})};
