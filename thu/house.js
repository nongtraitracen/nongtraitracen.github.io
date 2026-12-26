import {FURN,GHI} from './furniture.js?v=1226154955';
import {vet} from './vet.js?v=1226154955';
// NHÀ GỖ: nhà sáng lên khi rê chuột, bấm thì máy quay lao qua cửa rồi lùi ra giữa sảnh.
// Mỗi phòng có hai góc nhìn, đồ đạc lấy từ env().room (rooms.js). Phòng dựng bằng phối cảnh thật: mỗi điểm có toạ độ x (ngang), y (cao), z (sâu), 1 đơn vị khoảng 1 mét.
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const easeIn=t=>t*t*t,easeOut=t=>1-(1-t)**3,smooth=t=>t*t*(3-2*t);
const T_GO=1.05,T_ARRIVE=1.45,T_BACK=.65,T_OUT=.95; // giây: lao vào cửa, lùi ra sảnh, lao khỏi sảnh, lùi ra sân
/** Các bé có hình ngủ nằm ngang. */
export const NAM=new Set(['exusiai','gummy','lappland']);
const ZB=11,ZN=2.6,PETH=1.42; // tường sau, mép trước, chiều cao một bé
const BAM=['stove','fridge','dining','counter','maybien','ongnuoi']; // món bấm được (onItem)
const rnd=(a,b)=>a+Math.random()*(b-a);

/** env() trả về {W,H,barn:{x,y},k,night,pets,t}; sprite(g,id,động tác,giây,cao) vẽ một bé, chân ở (0,0). */
export function createHouse({env,sprite,calm,onSwitch,onPet,onJuke,onItem,onRoom,onEdit,onStain,chat}){
 let mode='out',tt=0,glow=0,over=false,focus=false,aim=[0,0],look=[0,0],hot=[],near='',actors=[],camZ=0,A=5,RH=4.8,f=700,W=900,H=600,light=0,pad=0,v=0,top=false,off=null,R=null,next=null,editing=false,picked=null,grab=null,keep=false,ent=null,clk=0;const heads=new Map;

 /* ---------- Máy quay và bút vẽ ---------- */
 const P=(x,y,z)=>{const u=f/Math.max(.35,z-camZ);return[W/2+(x-look[0]*.36)*u-look[0]*12,H*.5-(y-1.95+look[1]*.16)*u-look[1]*7,u]};
 const quad=(g,fill,...p)=>{g.fillStyle=fill;g.beginPath();p.forEach((q,i)=>{const[a,b]=P(...q);i?g.lineTo(a,b):g.moveTo(a,b)});g.closePath();g.fill()};
 /** Vẽ vật quay mặt về phía người xem, chân ở (x,y,z); trong fn thì 100px là 1 đơn vị. */
 function at(g,x,y,z,fn){const d=z-camZ;if(d<.9)return;const[a,b,u]=P(x,y,z);g.save();g.globalAlpha*=clamp((d-.9)/.9);g.translate(a,b);g.scale(u/100,u/100);fn(g);g.restore()}
 const rr=(g,x,y,w,h,r,q)=>{g.fillStyle=q;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 const el=(g,x,y,a,b,q)=>{g.fillStyle=q;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
 const ln=(g,q,w,...p)=>{g.strokeStyle=q;g.lineWidth=w;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.stroke()};
 const text=(g,s,x,y,z,q)=>{g.fillStyle=q;g.font=`800 ${z}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
 const vg=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((v,i)=>q.addColorStop(i/(s.length-1),v));return q};

 /* ---------- Căn phòng ---------- */
 function room(g,n){const w0=R.wall,f0=R.floor,toi=n>.5||R.kind==='star'||R.kind==='arcade';
  const z0=Math.max(ZN,camZ+.6);
  // trần
  quad(g,'#7a4526',[-A,RH,z0],[A,RH,z0],[A,RH,ZB],[-A,RH,ZB]);
  for(let i=0,m=Math.round(A*2);i<m;i+=2){const w=A*2/m,x=-A+i*w;quad(g,'#6d3c20',[x,RH,z0],[x+w,RH,z0],[x+w,RH,ZB],[x,RH,ZB])}
  if(R.kind==='sun'){ // phòng kính: mái là những ô kính nhìn lên trời
   quad(g,n>.5?'#27347a':'#9fdcf3',[-A,RH,z0],[A,RH,z0],[A,RH,ZB],[-A,RH,ZB]);for(let i=0;i<6;i++){const x=-A*.9+i*A*.36,z=z0+(i*2.3)%(ZB-z0-1.5);n>.5?quad(g,'#fff',[x,RH,z],[x+.06,RH,z],[x+.06,RH,z+.14],[x,RH,z+.14]):quad(g,'#ffffff66',[x-.5,RH,z],[x+.4,RH,z],[x+.8,RH,z+1.2],[x-.1,RH,z+1.2])}
   for(let i=1,m=Math.round(A*1.2);i<m;i++){const x=-A+i*A*2/m;quad(g,'#fff6e0',[x-.05,RH,z0],[x+.05,RH,z0],[x+.05,RH,ZB],[x-.05,RH,ZB])}}
  if(R.kind==='star'){ // phòng sao: trần là vòm trời đêm, lúc nào cũng có sao
   quad(g,'#1b2257',[-A,RH,z0],[A,RH,z0],[A,RH,ZB],[-A,RH,ZB]);quad(g,'#2c3680',[-A*.45,RH,z0],[A*.1,RH,z0],[A*.5,RH,ZB],[-A*.05,RH,ZB]);
   for(let i=0;i<34;i++){const x=(sao(i)*1.9-.95)*A,z=z0+sao(i+50)*(ZB-z0),r=.03+i%3*.014;g.globalAlpha=calm?.9:.6+.4*Math.sin(clk*1.6+i*2);quad(g,i%5?'#fff':'#ffe07a',[x-r,RH,z],[x,RH,z-r*2.4],[x+r,RH,z],[x,RH,z+r*2.4])}g.globalAlpha=1}
  // tường hai bên
  for(const s of[-1,1]){const X=s*A;
   quad(g,s<0?w0.left:w0.right,[X,0,z0],[X,RH,z0],[X,RH,ZB],[X,0,ZB]);
   for(let z=ZB;z>z0+.5;z-=1)quad(g,w0.line,[X,1.1,z],[X,RH,z],[X,RH,z-.05],[X,1.1,z-.05]);
   quad(g,w0.wainSide[s<0?0:1],[X,0,z0],[X,1.1,z0],[X,1.1,ZB],[X,0,ZB]);
   quad(g,w0.trim,[X,1.06,z0],[X,1.2,z0],[X,1.2,ZB],[X,1.06,ZB]);quad(g,w0.base,[X,0,z0],[X,.16,z0],[X,.16,ZB],[X,0,ZB]);
   for(const z of[5.2,8.2])if(z>z0+.2){quad(g,'#fff6e0',[X,1.75,z-.1],[X,3.7,z-.1],[X,3.7,z+1.5],[X,1.75,z+1.5]);
    quad(g,toi?'#2b3a78':'#a9dcf0',[X,1.88,z],[X,3.58,z],[X,3.58,z+1.4],[X,1.88,z+1.4]);quad(g,toi?'#22475a':'#7fc47a',[X,1.88,z],[X,2.35,z],[X,2.5,z+1.4],[X,1.88,z+1.4]);
    quad(g,'#fff6e0',[X,1.88,z+.66],[X,3.58,z+.66],[X,3.58,z+.74],[X,1.88,z+.74]);quad(g,'#fff6e0',[X,2.7,z],[X,2.78,z],[X,2.78,z+1.4],[X,2.7,z+1.4])}}
  // tường sau
  at(g,0,0,ZB,g=>{const w=A*100,h=RH*100;rr(g,-w,-h,w*2,h,0,w0.a);for(let x=-w,i=0;x<w;x+=50,i++)if(i%2){g.fillStyle=w0.b;g.fillRect(x,-h,Math.min(50,w-x),h)}
   g.fillStyle=w0.wain;g.fillRect(-w,-110,w*2,110);for(let x=-w+12;x<w-50;x+=62)rr(g,x,-94,50,72,5,w0.wainPanel);g.fillStyle=w0.trim;g.fillRect(-w,-120,w*2,14);g.fillStyle=w0.base;g.fillRect(-w,-16,w*2,16);g.fillStyle='#8a4f2a';g.fillRect(-w,-h,w*2,26);g.fillStyle='#a5662f';g.fillRect(-w,-h+26,w*2,6)});
  if(R.window)bigWindow(g,n);
  if(R.kind==='star')at(g,0,0,ZB,g=>{g.translate(0,-128);dome(g,Math.min(A-2.05,3.4)*100,Math.min(RH*100-190,310))});
  // sàn
  const m=Math.round(A*2.4),pw=A*2/m;for(let i=0;i<m;i++)quad(g,f0.c[i*7%4],[-A+i*pw,0,z0],[-A+i*pw+pw,0,z0],[-A+i*pw+pw,0,ZB],[-A+i*pw,0,ZB]);
  g.lineCap='butt';for(let i=1;i<m;i++){const a=P(-A+i*pw,0,z0),b=P(-A+i*pw,0,ZB);ln(g,f0.line,1.4,a[0],a[1],b[0],b[1])}
  for(let i=0;i<m;i++)for(let z=ZB-1-(i%3)*.8;z>z0;z-=2.6){const a=P(-A+i*pw,0,z),b=P(-A+i*pw+pw,0,z);ln(g,f0.line,1.2,a[0],a[1],b[0],b[1])}
  // nắng hắt từ cửa sổ lớn
  if(R.window&&n<.6){g.save();g.globalAlpha=.28*(1-n);quad(g,'#fff3c0',[-1.1,0,ZB],[1.1,0,ZB],[2.6,0,Math.max(5.4,z0)],[-2.6,0,Math.max(5.4,z0)]);g.restore()}
  // phòng kính: thêm vệt nắng từ mái
  if(R.kind==='sun'&&n<.6){g.save();g.globalAlpha=.3*(1-n);for(const x of[-.78,-.3,.3,.72])quad(g,'#fff3c0',[x*A-.35,0,9.6],[x*A+.35,0,9.6],[x*A+.95,0,Math.max(4.6,z0)],[x*A-.05,0,Math.max(4.6,z0)]);g.restore()}
  // phòng chơi game: dây đèn neon chạy quanh trần và chân tường
  if(R.kind==='arcade'){const v=calm?.9:.8+.2*Math.sin(clk*2);for(const[y,q]of[[RH-.42,'#3fe0ff'],[1.26,'#ff4f9a']])for(const[h,a]of[[.16,.2],[.05,1]]){g.globalAlpha=a*v;for(const s of[-1,1])quad(g,q,[s*A,y-h/2,z0],[s*A,y+h/2,z0],[s*A,y+h/2,ZB],[s*A,y-h/2,ZB]);quad(g,q,[-A,y-h/2,ZB],[A,y-h/2,ZB],[A,y+h/2,ZB],[-A,y+h/2,ZB])}g.globalAlpha=1}
  // xà ngang trần
  for(const z of[9.2,6.6,4.2])if(z>z0){quad(g,'#5e3219',[-A,RH-.34,z],[A,RH-.34,z],[A,RH-.34,z+.35],[-A,RH-.34,z+.35]);quad(g,'#935731',[-A,RH-.34,z],[A,RH-.34,z],[A,RH,z],[-A,RH,z])}}

 const sao=i=>{const v=Math.sin(i*127.1+11.7)*43758.5;return v-Math.floor(v)}; // số lẫn lộn nhưng cố định, để rải sao
 /** Vòm chiếu sao trên tường sau của phòng sao: đáy ở y=0, nửa bề ngang w, cao h. */
 function dome(g,w,h){const t=calm?1:clk,arc=k=>{g.beginPath();g.moveTo(-w-k,k);g.lineTo(-w-k,-h*.35);g.bezierCurveTo(-w-k,-h*1.13-k,w+k,-h*1.13-k,w+k,-h*.35);g.lineTo(w+k,k);g.closePath()};
  g.fillStyle='#c98f28';arc(9);g.fill();g.fillStyle='#ffd77a';arc(5);g.fill();g.save();arc(0);g.clip();g.fillStyle=vg(g,-h,0,'#141a4d','#33408f','#6a5fb0');g.fillRect(-w,-h*1.1,w*2,h*1.1);
  g.save();g.translate(-w*.05,-h*.5);g.rotate(-.42);g.globalAlpha=.16;for(const k of[1,.66,.36])el(g,0,0,w*1.05,h*.3*k,'#d9c8ff');g.restore(); // dải ngân hà
  for(let i=0;i<46;i++){g.globalAlpha=calm?.9:.55+.45*Math.sin(t*1.7+i*2.3);const r=1.2+i%4*.55;el(g,(sao(i)*2-1)*w,-sao(i+80)*h,r,r,i%6?'#fff':'#ffe07a')}g.globalAlpha=1;
  const X=w*.56,Y=-h*.66,r=h*.1;el(g,X,Y,r*1.7,r*1.7,'#fff3c422');el(g,X,Y,r,r,'#ffefb0');el(g,X-r*.3,Y-r*.2,r*.24,r*.24,'#eed58a');el(g,X+r*.35,Y+r*.3,r*.17,r*.17,'#eed58a');
  const C=[[-.72,.44],[-.55,.62],[-.34,.56],[-.2,.72],[-.02,.6],[-.1,.4],[-.34,.56]].map(([a,b])=>[a*w,-b*h]);ln(g,'#aebcff88',2,...C.flat());for(const[a,b]of C)el(g,a,b,4,4,'#ffe9a0');
  const q=(t*.16)%1;if(!calm&&q<.16){const k=q/.16,x=-w*.5+k*w*.9,y=-h*.88+k*h*.4;g.globalAlpha=Math.sin(k*Math.PI);ln(g,'#fff',2.6,x-46,y-20,x,y);g.globalAlpha=1} // sao băng
  el(g,-w*.55,h*.05,w*.62,h*.2,'#1d2a55');el(g,w*.5,h*.06,w*.7,h*.24,'#182349');g.restore()}
 function bigWindow(g,n){at(g,0,0,ZB,g=>{
  const p=q=>{g.beginPath();g.moveTo(-120+q,-196-q);g.lineTo(-120+q,-300);g.arc(0,-300,120-q,Math.PI,0);g.lineTo(120-q,-196-q);g.closePath()};
  g.fillStyle='#fff6e0';p(-10);g.fill();g.save();p(6);g.clip();const o=look[0]*16,v=look[1]*8; // cảnh ngoài xa nên trôi chậm hơn khung cửa
  g.fillStyle=n>.5?vg(g,-420,-190,'#1d2660','#4a5aa0'):vg(g,-420,-190,'#6cc3ec','#dff4ee');g.fillRect(-140,-430,280,250);
  if(n>.5){g.fillStyle='#fff';for(let i=0;i<16;i++)g.fillRect(-110+i*53%220+o,-400+i*37%130+v,2.4,2.4);el(g,56+o,-372+v,15,15,'#fff3c4')}
  else for(const[x,y,s]of[[-54,-352,1],[50,-378,.8]]){el(g,x+o*.8,y+v,30*s,11*s,'#ffffffe0');el(g,x+12+o*.8,y-9+v,17*s,12*s,'#ffffffe0')}
  el(g,-60+o*.7,-196+v,130,42,n>.5?'#2c5a52':'#8fce9a');el(g,80+o*.5,-190+v,120,36,n>.5?'#234b40':'#6cb665');g.fillStyle='#fff';for(let x=-150;x<150;x+=30)g.fillRect(x+o*.3,-222,5,30);g.fillRect(-160,-216,320,5);g.restore();
  g.lineCap='butt';ln(g,'#fff6e0',8,0,-414,0,-196);ln(g,'#fff6e0',7,-116,-300,116,-300);rr(g,-140,-196,280,14,4,'#fff6e0');rr(g,-140,-184,280,5,2,'#d6ab6a');
  for(const s of[-1,1]){g.save();g.scale(s,1);g.fillStyle='#d8433c';g.beginPath();g.moveTo(-158,-440);g.lineTo(-60,-440);g.quadraticCurveTo(-84,-330,-138,-296);g.lineTo(-128,-150);g.lineTo(-166,-150);g.fill();ln(g,'#b52f2d',4,-140,-436,-150,-160);ln(g,'#b52f2d',4,-112,-436,-138,-320);rr(g,-160,-304,34,13,6,'#ffc93c');g.restore()}
  rr(g,-176,-450,352,14,7,'#8a4f2a');el(g,-178,-443,11,11,'#ffc93c');el(g,178,-443,11,11,'#ffc93c')})}

 /* ---------- Đồ đạc: vẽ trong hệ 100px = 1 đơn vị, chân ở (0,0) ---------- */
 const shade=(g,w,h=10)=>el(g,0,2,w,h,'#5a2f1555');
 function door(g,name){ // name rỗng: không vẽ biển tên
 rr(g,-74,-226,148,226,6,'#fff1d2');rr(g,-62,-214,124,214,4,'#8a4a28');rr(g,-58,-210,116,210,4,'#b0653a');
  for(const[y,h]of[[-198,84],[-102,88]])for(const x of[-48,4])rr(g,x,y,44,h,5,'#9a5530');el(g,42,-104,6,6,'#ffc93c');if(name){rr(g,-72,-268,144,36,10,'#14381f');text(g,name,0,-249,23,'#fff')}}
 /** Uma Jukebox: tay cầm tai ngựa, ống đèn xanh, vòm nan quạt, màn hình có huy hiệu. */
 function jukebox(g,t,song){
  const on=.5+.5*(calm?1:Math.sin(t*(song?5:1.6))),tube=(w,q)=>{g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.moveTo(-72,-14);g.lineTo(-72,-128);g.bezierCurveTo(-72,-206,72,-206,72,-128);g.lineTo(72,-14);g.stroke()};
  shade(g,98,13);g.lineCap='round';g.lineJoin='round';
  for(const s of[-1,1]){g.save();g.translate(s*34,-186);g.rotate(s*.3);g.fillStyle='#8b98a6';g.beginPath();g.moveTo(-13,6);g.quadraticCurveTo(-17,-24,0,-44);g.quadraticCurveTo(17,-24,13,6);g.fill();g.fillStyle='#dfe7ee';g.beginPath();g.moveTo(-10,6);g.quadraticCurveTo(-13,-22,0,-38);g.quadraticCurveTo(13,-22,10,6);g.fill();g.fillStyle='#f29aa8';g.beginPath();g.moveTo(-5,4);g.quadraticCurveTo(-7,-16,0,-27);g.quadraticCurveTo(7,-16,5,4);g.fill();g.restore()}
  const body=k=>{g.beginPath();g.moveTo(-84+k,-6);g.lineTo(-84+k,-128);g.bezierCurveTo(-84+k,-222+k*1.3,84-k,-222+k*1.3,84-k,-128);g.lineTo(84-k,-6);g.closePath()};
  g.fillStyle='#3d1712';body(-3);g.fill();g.fillStyle='#7a2f24';body(0);g.fill();
  g.save();g.globalAlpha*=.35+.3*on;tube(19,'#6fe0ff');g.restore();tube(12,'#1b8fc4');tube(8,'#43c8f2');tube(3,'#d3f6ff');
  for(const y of[-34,-86,-136])for(const s of[-1,1])rr(g,s*72-11,y,22,9,3,'#c9d2da');
  g.fillStyle='#c9d2da';g.beginPath();g.moveTo(-14,-205);g.lineTo(14,-205);g.lineTo(9,-180);g.lineTo(-9,-180);g.fill();
  // nan quạt trên vòm
  g.save();g.beginPath();g.moveTo(-58,-112);g.lineTo(-58,-128);g.bezierCurveTo(-58,-184,58,-184,58,-128);g.lineTo(58,-112);g.closePath();g.fillStyle='#4a1c15';g.fill();g.clip();
  for(let i=0;i<9;i++){const a=Math.PI*(1+i/9),b=a+Math.PI/9;g.fillStyle=i%2?'#a63d2f':song&&Math.floor(t*4+i)%3===0?'#fff2b8':'#f4c9ad';g.beginPath();g.moveTo(0,-106);g.lineTo(Math.cos(a)*92,-106+Math.sin(a)*92);g.lineTo(Math.cos(b)*92,-106+Math.sin(b)*92);g.fill()}
  el(g,0,-108,25,21,'#c9d2da');el(g,0,-108,20,16,'#5a221a');text(g,'★',0,-116,19,'#ffd45e');g.restore();
  // màn hình
  rr(g,-56,-112,112,70,5,'#c9d2da');rr(g,-51,-107,102,60,3,song?'#ffe3ee':'#b9d3ae');
  if(song){el(g,0,-77,23,23,'#26202c');g.save();g.translate(0,-77);g.rotate(calm?0:t*1.8);el(g,0,0,9,9,'#f0487a');ln(g,'#ffffff77',1.6,12,0,20,0);ln(g,'#ffffff55',1.6,-12,0,-20,0);g.restore();for(const s of[-1,1])for(let i=0;i<3;i++){const h=8+(calm?6:Math.abs(Math.sin(t*5+i*1.7+s))*22);rr(g,s*(33+i*6)-2,-52-h,4,h,1,'#f0487a')}}
  else{g.strokeStyle='#7f9f78';g.lineWidth=2.4;g.beginPath();g.ellipse(0,-78,20,22,0,0,TAU);g.stroke();g.lineWidth=5;g.beginPath();g.arc(0,-80,10,Math.PI*.9,Math.PI*2.1);g.lineTo(7,-66);g.moveTo(-9.5,-77);g.lineTo(-7,-66);g.stroke()}
  rr(g,-56,-36,112,28,4,'#4a1c15');for(let i=0;i<9;i++)rr(g,-50+i*11.4,-32,7,20,2,i%2?'#c98a4c':'#e8b06a');rr(g,-88,-10,176,12,4,'#3d1712');rr(g,-88,-10,176,4,2,'#c9d2da');
  if(song&&!calm)for(let i=0;i<3;i++){const q=(t*.35+i/3)%1;g.save();g.globalAlpha*=Math.sin(q*Math.PI);text(g,i%2?'♪':'♫',Math.sin(q*5+i*2)*20+(i-1)*62,-206-q*52,30,i%2?'#1b8fc4':'#f0487a');g.restore()}}
 /** Quầng sáng sau máy nhạc khi trỏ vào (không dùng shadowBlur vì rất nặng). */
 const halo=g=>{if(near!=='juke')return;const q=g.createRadialGradient(0,-105,70,0,-105,175);q.addColorStop(0,'#ffe27a');q.addColorStop(1,'#ffe27a00');g.fillStyle=q;g.fillRect(-180,-290,360,320)};
 function chandelier(g,n){ln(g,'#5e3219',5,0,-150,0,-30);el(g,0,-18,78,13,'#8a4f2a');el(g,0,-22,70,9,'#a5662f');for(let i=-2;i<=2;i++){rr(g,i*32-4,-48,8,22,2,'#fff6e0');if(n>.05)el(g,i*32,-56,13,15,'#ffdf8a66');el(g,i*32,-55,4.5,8,'#ffc93c')}}
 const shown=()=>R.items.filter(o=>FURN[o.k]&&(editing||((!o.wide||A>4.3)&&(!o.min||A>o.min)))),gx=x=>clamp(x*A,-A+.3,A-.3);
 /** Máy ghép, ống nâng sao: ban đêm hắt sáng ra quanh. [món, bán kính, màu] */
 const LS={maybien:[2.3,'70,230,205'],ongnuoi:[1.3,'235,110,215']},labSang=()=>shown().filter(i=>LS[i.k]).map(i=>[i,...LS[i.k]]);
 /** Phòng chơi game: đèn màu luôn hắt sáng quanh máy. */
 const NEOC={mthung:'150,110,255',mgap:'255,90,160',mnhay:'70,190,255',mdap:'80,240,170',tvgame:'140,170,255',mnuoc:'80,210,255',bneon:'255,120,190'},neoSang=()=>shown().filter(i=>NEOC[i.k]).map(i=>[i,i.k==='bneon'?2.6:1.9,NEOC[i.k]]);
 /** Món cùng loại đứng cạnh nhau thì khác nhau một chút (tủ sách cao): 0, 1 hoặc 2. */
 const kieu=it=>it.k==='kesach'?R.items.filter(o=>o.k==='kesach').sort((a,b)=>a.x-b.x).indexOf(it)%3:0;
 /** Mọi vật đứng trong phòng, xa vẽ trước gần vẽ sau; thảm luôn nằm dưới cùng. */
 /** Bé ngủ nằm ngang: trên giường thì xoay cho đầu lên gối. che: từ độ cao này trở xuống nằm dưới chăn. */
 function nam(g,id,at,che,dy){const q=PETH*100/150,s=.8;g.save();g.beginPath();g.rect(-90,-190,180,190+che);g.clip();g.translate(-34*q*s,dy);g.rotate(Math.PI/2);g.scale(s,s);sprite(g,id,'sleep',at,PETH*100);g.restore()}
 function things(n,t,song,cooking){
  const L=[],put=(x,y,z,fn)=>L.push([x,y,z,fn]),o={calm,night:n,song,cooking};
  for(const d of R.doors)put(d.s*(A-1),0,ZB-.02,g=>door(g,d.n));
  if(R.juke)put(0,0,10.2,g=>{halo(g);jukebox(g,t,song)});
  for(const it of shown()){const F=FURN[it.k];if(F.flat)L.unshift([gx(it.x),0,it.z,g=>F.front(g,t,o),1]);else put(gx(it.x),0,F.wall?ZB-.03:it.z,g=>F.front(g,t,{...o,v:kieu(it)}))}
  for(const s of R.ban||[])L.push([gx(s.x),0,s.z,g=>{g.globalAlpha*=1-(s.p||0)*.65;g.scale(.95,.3);vet(g,s.k)},.5]);
  put(0,RH-.9,6.2,g=>chandelier(g,n));
  for(const a of actors)put(a.x,a.act==='sleep'&&a.bed?.5:seated(a)?a.seat.y:0,a.z-(a.act==='sleep'&&a.bed?.12:0),g=>{const ngoi=seated(a);if(ngoi&&a.seat.m)return may(g,a);if(!(a.act==='sleep'&&a.bed)&&!ngoi)el(g,0,0,34,8,'#5a2f1555');const k=a.act||a.st,b=song&&!calm&&(k==='idle'||k==='happy')?Math.abs(Math.sin(t*4.4+a.x*3)):0;if(b)g.translate(0,-b*7);if(a.act==='sleep'&&a.bed&&NAM.has(a.id))return nam(g,a.id,a.at,-9,-19);sprite(g,a.id,k==='walk'?'walk'+a.dir:k==='eat'||k==='pat'||k==='work'?'smile':b&&k==='idle'?'happy':k,a.at,PETH*100);if(ngoi)doCam(g,a);else if(a.nau){CAM.kitchen(g,a.id,a.at);if(!calm)CAM.hoi(g,a.at)}});
  if(ng)put(ng.x,0,-ng.y,g=>{el(g,0,0,34,8,'#5a2f1555');env().nguoi.ve(g,ng,.6*PETH*100/150)});
  return L.sort((p,q)=>(q[4]||0)-(p[4]||0)||q[2]-p[2])}

 /* ---------- Góc nhìn từ trên xuống ---------- */
 const Z1=3.5,BAND=1.75; // mép trước của sàn; chiều cao dải tường sau (đơn vị)
 let G={}; // khung mặt bằng: u px mỗi đơn vị, ux giãn ngang, l t r b mép sàn
 function plan(){const pt=W<760?92:72,pb=(W<760?40:34)+pad,u=Math.min((H-pt-pb)/(ZB-Z1+BAND),(W-56)/(A*2)),ux=Math.min((W-(W<760?56:110))/(A*2),u*1.6),h=(ZB-Z1)*u,t=pt+BAND*u+(H-pt-pb-h-BAND*u)/2;G={u,ux,l:W/2-A*ux,r:W/2+A*ux,t,b:t+h}}
 const tx=x=>W/2+x*G.ux,ty=z=>G.t+(ZB-Math.max(Z1+.12,z))*G.u;
 function lawn(g){g.fillStyle='#62b045';g.fillRect(-60,-60,W+120,H+120);g.fillStyle='#ffffff12';for(let x=-60;x<W+60;x+=130)g.fillRect(x,-60,65,H+120);
  for(let i=0;i<70;i++){const x=(i*173.3)%(W+80)-40,y=(i*97.7)%(H+80)-40;if(i%5)ln(g,i%2?'#4c9636':'#8ccf62',2.2,x-4,y-6,x,y,x+1,y-8,x,y,x+5,y-5);else{for(let a=0;a<5;a++)el(g,x+Math.cos(a*1.257)*3.4,y+Math.sin(a*1.257)*3.4,2.3,2.3,i%2?'#fff':'#ffd0de');el(g,x,y,1.9,1.9,'#e59a1c')}}
  // lối đi từ cửa trước
  rr(g,W/2-G.u*.72,G.b,G.u*1.44,H,0,'#dcbf86');rr(g,W/2-G.u*.52,G.b,G.u*1.04,H,0,'#e8d09c')}
 /** Khung chạm của một món ở góc nhìn trên: [x,y,rộng,cao]. */
 function rect(it){const F=FURN[it.k],u=G.u*1.1,w=F.w*u,x=tx(gx(it.x));if(F.wall)return[x-w*.31-4,G.t-BAND*G.u,w*.62+8,BAND*G.u*.8];const y=ty(it.z),tall=F.flat?0:u*(['lamp','fridge','wardrobe','teacabinet','bookcase','gameshelf','speaker','popcorn','aquarium','bonsai','voisen','lavabo','kekhan','caucanh','kehoa','kesach','diacau','kinhtv','maybien','ongnuoi','mthung','mgap','mnhay','mnuoc'].includes(it.k)?1.15:.15);return[x-w/2,y-F.d*u/2-tall,w,F.d*u+tall]}
 function drawTop(g,e){
  const n=e.night*(R.kind==='arcade'?.5:1),w0=R.wall,f0=R.floor,{u,ux,l,r,t,b}=(plan(),G),w=r-l,h=b-t,k=u/100,zoom=1+camZ*.14,wall=u*.3;
  const unit=(x,y,s,fn)=>{g.save();g.translate(x,y);g.scale(k*s,k*s);fn(g);g.restore()};
  g.save();g.translate(W/2,H/2);g.scale(zoom*1.02,zoom*1.02);g.translate(-W/2-look[0]*13,-H/2-look[1]*9);
  lawn(g);
  // khối nhà: bóng, tường bao, dải tường sau
  const bt=t-BAND*u;rr(g,l-wall+9,bt-wall+13,w+wall*2,b-bt+wall*2,12,'#1f5a2a55');rr(g,l-wall,bt-wall,w+wall*2,b-bt+wall*2,12,'#7c3b2c');rr(g,l-wall+4,bt-wall+4,w+wall*2-8,b-bt+wall*2-8,9,'#b8663c');rr(g,l-3,bt-3,w+6,b-bt+6,3,'#5e2b22');
  g.save();g.beginPath();g.rect(l,bt,w,b-bt);g.clip();
  g.fillStyle=w0.a;g.fillRect(l,bt,w,BAND*u);for(let x=l,i=0;x<r;x+=u*.42,i++)if(i%2){g.fillStyle=w0.b;g.fillRect(x,bt,u*.42,BAND*u)}
  g.fillStyle=w0.wain;g.fillRect(l,t-u*.62,w,u*.62);for(let x=l+u*.08;x<r;x+=u*.5)rr(g,x,t-u*.52,u*.4,u*.38,3,w0.wainPanel);g.fillStyle=w0.trim;g.fillRect(l,t-u*.7,w,u*.09);g.fillStyle=w0.base;g.fillRect(l,t-u*.09,w,u*.09);
  // cửa sổ lớn trên tường sau
  const ww=u*1.25,wy=bt+u*.12,wh=u*.82;if(R.window){  rr(g,W/2-ww-5,wy-5,ww*2+10,wh+10,8,'#fff6e0');rr(g,W/2-ww,wy,ww*2,wh,5,n>.5?'#27347a':'#8fd2f0');rr(g,W/2-ww,wy+wh*.68,ww*2,wh*.32,3,n>.5?'#285247':'#7fc47a');ln(g,'#fff6e0',5,W/2,wy,W/2,wy+wh);
  for(const s of[-1,1]){g.fillStyle='#d8433c';g.beginPath();g.moveTo(W/2+s*(ww+u*.2),wy-7);g.lineTo(W/2+s*ww*.5,wy-7);g.quadraticCurveTo(W/2+s*ww*.72,wy+wh*.6,W/2+s*(ww+u*.02),wy+wh+7);g.lineTo(W/2+s*(ww+u*.2),wy+wh+7);g.fill()}rr(g,W/2-ww-u*.28,wy-11,ww*2+u*.56,7,3,'#8a4f2a');}
  if(R.kind==='star'){g.save();g.beginPath();g.rect(l,bt,w,BAND*u-u*.74);g.clip();g.translate(W/2,t-u*.76);dome(g,Math.min(A-2.05,3.4)*ux,u*.92);g.restore()}
  // sàn gỗ
  const m=Math.round(A*2.4),pw=w/m;for(let i=0;i<m;i++){g.fillStyle=f0.c[i*7%4];g.fillRect(l+i*pw,t,pw+.6,h)}for(let i=0;i<m;i++){if(i)ln(g,f0.line,1.3,l+i*pw,t,l+i*pw,b);for(let y=t+u*(.8+i%3*.7);y<b;y+=u*2.3)ln(g,f0.line,1.3,l+i*pw,y,l+i*pw+pw,y)}
  g.fillStyle=vg(g,t,t+u*.55,'#3a1d1255','#3a1d1200');g.fillRect(l,t,w,u*.55);
  if(R.window&&n<.6){g.save();g.globalAlpha=.26*(1-n);g.fillStyle='#fff3c0';g.beginPath();g.moveTo(W/2-ww,t);g.lineTo(W/2+ww,t);g.lineTo(W/2+ww*1.6,t+h*.74);g.lineTo(W/2-ww*1.6,t+h*.74);g.fill();g.restore()}
  if(R.kind==='sun'&&n<.6){g.save();g.globalAlpha=.28*(1-n);g.fillStyle='#fff3c0';for(const q of[.08,.3,.6,.82]){g.beginPath();g.moveTo(l+w*q,t);g.lineTo(l+w*(q+.09),t);g.lineTo(l+w*(q+.15),b);g.lineTo(l+w*(q+.06),b);g.fill()}g.restore()}
  const o={calm,night:n,song:e.song,cooking:e.cooking},cy=ty(7),L=[],put=(x,z,s,fn)=>L.push([z,()=>unit(tx(x),ty(z),s,fn)]);
  for(const it of shown())if(FURN[it.k].flat)unit(tx(gx(it.x)),ty(it.z),1.12,g=>FURN[it.k].top(g,e.t,o));for(const s of R.ban||[])unit(tx(gx(s.x)),ty(s.z),.9,g=>{g.globalAlpha*=1-(s.p||0)*.65;vet(g,s.k)});
  const front=R.id==='hall';
  // cửa trước và thảm chùi chân
  if(front){rr(g,W/2-u*.72,b-u*.56,u*1.44,u*.44,6,'#2f7d5a');rr(g,W/2-u*.66,b-u*.5,u*1.32,u*.32,4,'#46a077')}g.restore();
  if(front){rr(g,W/2-u*.72,b-1,u*1.44,wall+3,0,'#e8d09c');for(const s of[-1,1])rr(g,W/2+s*u*.76-4,b-3,8,wall+6,2,'#fff1d2')}
  // cửa phòng và biển tên
  const dx=A-1;for(const d of R.doors){const x=d.s*dx,nm=d.n;unit(tx(x),t,.6,g=>door(g,''));g.font='800 15px "Baloo 2",sans-serif';const q=g.measureText(nm).width+18;rr(g,tx(x)-q/2,t-u*1.38-14,q,22,8,'#14381f');text(g,nm,tx(x),t-u*1.38-2.5,15,'#fff')}
  if(R.juke)put(0,10.25,.86,g=>{halo(g);jukebox(g,e.t,e.song)});
  // đồ đạc và các bé, xa vẽ trước
  for(const it of shown()){const F=FURN[it.k];if(F.flat)continue;if(F.wall)unit(tx(gx(it.x)),t+u*.02,1,g=>F.top(g,e.t,o));else put(gx(it.x),it.z,1.1,g=>F.top(g,e.t,{...o,v:kieu(it)}))}
  for(const a of actors){const q=a.act||a.st,bed=a.act==='sleep'&&a.bed,b=e.song&&!calm&&(q==='idle'||q==='happy')?Math.abs(Math.sin(e.t*4.4+a.x*3)):0;L.push([a.z-(bed?1.2:.35),()=>unit(tx(a.x),ty(a.z)+(bed?u*.5:0)-(seated(a)&&a.seat.m?a.seat.y*u*.6:0),1.22,g=>{const ngoi=seated(a);if(ngoi&&a.seat.m)return may(g,a);if(!bed&&!ngoi)el(g,0,0,34,11,'#5a2f1555');if(b)g.translate(0,-b*7);if(bed&&NAM.has(a.id))return nam(g,a.id,a.at,-56,-54);sprite(g,a.id,q==='walk'?'walk'+a.dir:q==='eat'||q==='pat'||q==='work'?'smile':b&&q==='idle'?'happy':q,a.at,PETH*100);if(ngoi)doCam(g,a);else if(a.nau){CAM.kitchen(g,a.id,a.at);if(!calm)CAM.hoi(g,a.at)}})])}
  if(ng&&!editing)L.push([-ng.y-.35,()=>unit(tx(ng.x),ty(-ng.y),1.22,g=>{el(g,0,0,34,11,'#5a2f1555');e.nguoi.ve(g,ng,.6*PETH*100/150)})]);
  L.sort((p,q)=>q[0]-p[0]).forEach(o=>o[1]());
  if(editing&&picked&&R.items.includes(picked)){const[x,y,a,b2]=rect(picked);g.strokeStyle='#ffd45e';g.lineWidth=4;g.setLineDash([10,7]);g.beginPath();g.roundRect(x-4,y-4,a+8,b2+8,10);g.stroke();g.setLineDash([])}
  if(n>0){g.fillStyle=`rgba(26,22,74,${.4*n})`;g.fillRect(-80,-80,W+160,H+160);g.globalCompositeOperation='lighter';for(const[x,y,rad,c='255,190,96']of[[W/2,cy,3.6*u],...(R.juke?[[W/2,ty(10.2)-u,1.9*u]]:[]),...labSang().map(([i,r,c])=>[tx(gx(i.x)),ty(i.z)-u*.6,r*u,c])]){const q=g.createRadialGradient(x,y,4,x,y,rad);q.addColorStop(0,`rgba(${c},${.42*n})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(l,bt,w,b-bt)}g.globalCompositeOperation='source-over'}
  if(R.kind==='arcade'){g.save();g.beginPath();g.rect(l,bt,w,b-bt);g.clip();g.globalCompositeOperation='lighter';for(const[i,r,c]of neoSang()){const x=tx(gx(i.x)),y=FURN[i.k].wall?bt+u*.4:ty(i.z)-u*.2,q=g.createRadialGradient(x,y,4,x,y,r*u*.9);q.addColorStop(0,`rgba(${c},.26)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r*u,y-r*u,r*u*2,r*u*2)}g.restore();for(const[y,q]of[[bt+4,'#3fe0ff'],[t-u*.7,'#ff4f9a']]){rr(g,l,y-3,w,7,3,q+'55');rr(g,l,y-1,w,3,1,q)}}
  g.restore();
  hot=[];const ox=-look[0]*13,oy=-look[1]*9,box=(x,y,w,h,z,fn,k)=>hot.push([x-w/2+ox,y-h+oy,w,h,z,fn,k]);if(editing)return;
  for(const d of R.doors)box(tx(d.s*dx),t,u,u*1.6,11,()=>goRoom(d.to));if(R.juke)box(tx(0),ty(10.25),u*1.6,u*2,10.2,onJuke,'juke');if(front)box(W/2,b+wall,u*1.44,u*.9,Z1,leave);
  for(const it of shown())if(BAM.includes(it.k)||FURN[it.k].choi){const F=FURN[it.k];if(F.wall){box(tx(gx(it.x)),t-u*.72,F.w*u*.62,u*.95,it.z,()=>onItem(it.k),'item');continue}box(tx(gx(it.x)),ty(it.z)+F.d*u*.55,F.w*u*1.1,u*(F.lab?2.2:F.choi||1.7),it.z,()=>onItem(it.k),'item');if(it.k==='fridge'&&GHI.on)box(tx(gx(it.x)),ty(it.z)-u*.35,u*.85,u*.8,it.z-.05,()=>onItem('ghichu'),'item')}
  for(const s of R.ban||[]){const w=Math.max(40,u*.85);hot.push([tx(gx(s.x))-w/2+ox,ty(s.z)-w/2+oy,w,w,s.z-.6,()=>onStain(s),'stain',s])}
  heads.clear();for(const a of actors)heads.set(a.id,[tx(a.x)+ox,ty(a.z)-u*1.22*PETH*1.02+oy]);
  for(const a of actors)box(tx(a.x),ty(a.z),u*1.1,u*1.75,a.z,()=>onPet(a.id));if(ng)box(tx(ng.x),ty(-ng.y),u*.9,u*1.75,-ng.y,()=>e.nguoi.vay(ng),'ng');hot.sort((p,q)=>p[4]-q[4])}

 /* ---------- Các bé trong sảnh ---------- */
 // phòng đông (trên 5 bé) thì vòng đứng rộng ra để đỡ che nhau
 const ringAt=a=>{const k=clamp((actors.length-5)/7),r=A>4.3?2.3:1.35;return[Math.cos(a)*lerp(r,Math.max(r,Math.min(3.4,A-1.4)),k),6.9+Math.sin(a)*(1.5+k*.7)]},DOOR=3.7; // cửa ra sân nằm phía người xem
 /** Chỗ ngồi chơi trong các phòng (trừ phòng ngủ): {o đồ, x, z, y độ cao ngồi, b có sách}. Mỗi chỗ một bé. */
 const SEATS={ghedoc:[[0,-.06,.4]],readchair:[[0,-.06,.4]],bandoc:[[-.58,.12,.3],[.56,.12,.3]],nemsao:[[-.02,-.06,.28]],kinhtv:[[-.72,-.1,0]],sofa:[[-.36,-.06,.4],[.36,-.06,.4]],armchair:[[0,-.06,.4]],cinemasofa:[[-.42,-.06,.42],[.4,-.06,.42]],dining:[[-.92,-.05,.4],[.92,-.05,.4]],teatable:[[-.66,-.1,.12],[.66,-.1,.12]],gametable:[[-.7,-.1,.4],[.7,-.1,.4]],ghenam:[[.1,-.06,.34]],gluoi:[[0,-.06,.34]],gtrung:[[0,-.06,.34]],gbap:[[0,-.06,.4]],gnhung:[[0,-.06,.4]],gchoi:[[0,-.08,.32]],gchoi2:[[0,-.08,.32]],mthung:[[0,-.62,0,1]],mdap:[[0,-.62,0,1]],mgap:[[-.1,-.66,0,1]],mnhay:[[0,-.08,.16,2]]}; /* số thứ tư: 1 đứng quay lưng chơi máy, 2 nhảy trên máy */
 /** Bé đang chơi máy: 1 quay lưng lắc lư, 2 nhảy theo nhịp. */
 const may=(g,a)=>{const m=a.seat.m,T=calm?0:a.at,b=Math.floor(T*2.2),k=b*7%5;if(m===1){el(g,0,0,34,8,'#5a2f1555');g.translate(Math.sin(T*5)*1.6,-Math.max(0,Math.sin(T*2.3)-.8)*22);return sprite(g,a.id,'walkU',0,PETH*100)}g.translate((k-2)*7,-Math.abs(Math.sin(T*2.2*Math.PI))*11);sprite(g,a.id,k===1?'walkL':k===3?'walkR':'happy',k===1||k===3?0:T,PETH*100)};
 for(const k in FURN)if(FURN[k].flat)SEATS[k]=[[-.8,-.1,0],[.8,-.1,0]]; // ngồi trên thảm
 const seats=()=>R.kind!=='bed'?shown().flatMap(o=>(SEATS[o.k]||[]).map(([dx,dz,y,m],i)=>({o,i,m,x:clamp(gx(o.x)+dx,-A+.4,A-.4),z:o.z+dz,y}))):[];
 const sitAt=a=>{const L=seats().filter(s=>!actors.some(b=>b!==a&&b.seat?.o===s.o&&b.seat.i===s.i));if(!L.length)return false;const s=L[Math.random()*L.length|0];a.seat=s;goTo(a,s.x,s.z);a.seat=s;return true};
 /** Bé đang ngồi yên ở chỗ của mình. */
 const seated=a=>a.seat&&a.st==='idle'&&(!a.act)&&Math.hypot(a.x-a.seat.x,a.z-a.seat.z)<.06&&R.items.includes(a.seat.o);
 const sach=(g,id,at)=>{const q=['#c23b45','#4b78a8','#4f9c58','#7a58c4','#e07b3f'][id.length%5],f=calm?0:Math.max(0,Math.sin(at*1.3)-.86)*50;g.save();g.translate(0,-34);g.fillStyle=q;g.beginPath();g.roundRect(-29,-19,58,36,4);g.fill();for(const s of[-1,1]){g.fillStyle=s<0?'#fffdf5':'#f3ead6';g.beginPath();g.moveTo(0,-14);g.quadraticCurveTo(s*14,-22,s*26,-16);g.lineTo(s*26,12);g.quadraticCurveTo(s*14,7,0,14);g.fill()}if(f>0){g.fillStyle='#fff';g.beginPath();g.moveTo(0,-14);g.lineTo(18-f*5,-20-f);g.lineTo(18-f*5,8-f);g.lineTo(0,14);g.fill()}for(const s of[-1,1])for(const y of[-9,-3,3])ln(g,'#c9b48f',1.5,s*6,y,s*21,y-2);g.restore()};
 /** Đồ cầm trên tay khi ngồi chơi, tuỳ phòng: đọc sách, uống trà, đánh bài, ăn bắp rang, uống nước cam, ăn mì. */
 const CAM={lib:sach,read:sach,
  hoi(g,at){g.save();for(let i=0;i<3;i++){const k=(at*.6+i/3)%1;g.globalAlpha=.6*Math.sin(k*Math.PI);ln(g,'#fff',4,(i-1)*11,-44-k*22,(i-1)*11+Math.sin(at*3+i)*5,-56-k*22)}g.restore()},
  tea(g,id,at){g.save();g.translate(0,-30);el(g,0,9,23,6,'#e9dcc4');g.fillStyle='#fff';g.beginPath();g.moveTo(-16,-10);g.quadraticCurveTo(-14,9,0,9);g.quadraticCurveTo(14,9,16,-10);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(17,-3,6,-1.4,1.5);g.stroke();el(g,0,-10,16,4.5,'#f3ead6');el(g,0,-9.5,12.5,3,'#b9783a');if(!calm)for(const s of[-1,1]){const k=(at*.5+(s+1)/4)%1;g.globalAlpha=.55*Math.sin(k*Math.PI);ln(g,'#fff',3,s*5,-17-k*16,s*5+Math.sin(at*2+s)*4,-27-k*16)}g.restore()},
  game(g,id,at){g.save();g.translate(0,-30);const k=calm?0:Math.max(0,Math.sin(at*.9+id.length)-.8)*40;for(let i=-1;i<2;i++){g.save();g.translate(i*13,i?2:-2-k);g.rotate(i*.24);g.fillStyle='#5a3a1e';g.beginPath();g.roundRect(-12,-19,24,36,4);g.fill();g.fillStyle='#fffdf5';g.beginPath();g.roundRect(-10.5,-17.5,21,33,3);g.fill();el(g,0,-1,6,6,['#e0486a','#ffc93c','#4b8fd0'][i+1]);g.restore()}g.restore()},
  cinema(g,id,at){g.save();g.translate(0,-28);for(const[x,y]of[[-11,-15],[0,-19],[11,-15],[-5,-13],[6,-13]])el(g,x,y,7.5,6.5,'#fff3c4');if(!calm){const k=(at*.45+id.length*.13)%1;if(k<.35)el(g,4+k*10,-22-Math.sin(k/.35*Math.PI)*24,5,4.5,'#fff3c4')}g.fillStyle='#fff';g.beginPath();g.moveTo(-18,-12);g.lineTo(18,-12);g.lineTo(13,17);g.lineTo(-13,17);g.fill();g.fillStyle='#e0486a';for(const x of[-13,-2,9]){g.beginPath();g.moveTo(x-2,-12);g.lineTo(x+5,-12);g.lineTo(x*.76+4,17);g.lineTo(x*.76-1,17);g.fill()}g.restore()},
  arcade(g,id,at){const k=calm?0:Math.sin(at*7)*.05+Math.sin(at*1.7)*.12,q=['#ff7fb0','#7fc8ff','#ffd76a','#b79bff'][id.length%4];g.save();g.translate(0,-29+(calm?0:Math.sin(at*9)*.8));g.rotate(k);g.scale(1.15,1.15);g.fillStyle='#2a2150';for(const d of[1.8,0]){g.fillStyle=d?'#2a2150':q;g.beginPath();g.moveTo(-15,-9-d);g.quadraticCurveTo(0,-12-d,15,-9-d);g.quadraticCurveTo(26+d,-6,25+d,9);g.quadraticCurveTo(22,17+d,14,9+d);g.lineTo(9,5+d);g.lineTo(-9,5+d);g.lineTo(-14,9+d);g.quadraticCurveTo(-22,17+d,-25-d,9);g.quadraticCurveTo(-26-d,-6,-15,-9-d);g.fill()}rr(g,-17,-4,10,3.4,1,'#fff');rr(g,-13.7,-7.3,3.4,10,1,'#fff');const n=calm?9:Math.floor(at*6)%4;[[11,-6,'#fff3a0'],[15.5,-2,'#ff4f7a'],[6.5,-2,'#3f9bff'],[11,2,'#4fd07a']].forEach(([x,y,c],i)=>el(g,x,y,i===n?3:2.3,i===n?3:2.3,i===n?'#fff':c));g.restore()},
  sun(g){g.save();g.translate(4,-30);g.fillStyle='#ffffffcc';g.beginPath();g.moveTo(-12,-15);g.lineTo(12,-15);g.lineTo(9,15);g.lineTo(-9,15);g.fill();g.fillStyle='#ffb03a';g.beginPath();g.moveTo(-11,-7);g.lineTo(11,-7);g.lineTo(8.5,13);g.lineTo(-8.5,13);g.fill();el(g,11,-15,7,7,'#ff9a3c');el(g,11,-15,5,5,'#ffd08a');ln(g,'#e0486a',3,-1,4,-7,-27);g.restore()},
  kitchen(g,id,at){g.save();g.translate(0,-28);g.fillStyle='#d9534a';g.beginPath();g.moveTo(-21,-7);g.quadraticCurveTo(-17,14,0,14);g.quadraticCurveTo(17,14,21,-7);g.fill();el(g,0,-7,21,6,'#fff');el(g,0,-6.5,17,4.2,'#f7cf7a');for(const x of[-8,0,8])ln(g,'#e0a53e',2,x-5,-7,x+5,-6);ln(g,'#8a5a34',3,6,-8,20,-30);ln(g,'#8a5a34',3,11,-7,26,-28);g.restore()}};
 const doCam=(g,a)=>CAM[R.kind]?.(g,a.id,a.at);
 const goTo=(a,x,z,then)=>{a.seat=null;a.tx=x;a.tz=z;a.st='walk';a.at=0;a.then=then||null};
 /** Trong sảnh chỉ có những bé đang thật sự ở trong nhà (env().pets). */
 function sync(list){const ids=new Set(list.map(p=>p.id));actors=actors.filter(a=>ids.has(a.id));
  for(const p of list)if(!actors.some(a=>a.id===p.id)){const[x,z]=ringAt(rnd(0,TAU)),a={id:p.id,x,z,st:'idle',at:Math.random()*3,wait:rnd(.5,5),dir:'D',then:null};if(p.bed&&p.st==='sleep'){a.x=gx(p.bed.x);a.z=p.bed.z}else if(mode==='hall'){if(p.via==='door'||R.id!=='hall'){a.x=-(A-1);a.z=10.4}else{a.x=rnd(-.5,.5);a.z=DOOR}goTo(a,x,z)}actors.push(a)}
  for(const p of list)actors.find(a=>a.id===p.id).act=['eat','happy','pat','sleep','work'].includes(p.st)?p.st:null;for(const p of list){const a=actors.find(a=>a.id===p.id);a.bed=p.bed;a.nau=p.nau;if(p.nau&&!a.then){const b=R.items.find(i=>i.k==='stove');if(b){const x=gx(b.x)+.1,z=b.z-.8;if(Math.hypot(a.x-x,a.z-z)>.08){a.act=null;if(a.st!=='walk'||a.tx!==x){goTo(a,x,z)}}}}if(p.st==='sleep'&&p.bed&&!a.then){const x=gx(p.bed.x);if(Math.hypot(a.x-x,a.z-p.bed.z)>.05){a.act=null;if(a.st!=='walk'||a.tx!==x)goTo(a,x,p.bed.z)}}}}
 function live(dt){for(const a of[...actors]){a.at+=dt;if(a.act)continue;a.wait-=dt;
  if(a.st==='walk'){const dx=a.tx-a.x,dz=a.tz-a.z,m=Math.hypot(dx,dz),v=(a.then?1.5:.75)*dt;
   if(m<=v){const f=a.then;a.then=null;a.st='idle';a.at=0;a.wait=a.seat?rnd(12,24):rnd(2,6);f?.()}else{a.x+=dx/m*v;a.z+=dz/m*v;a.dir=Math.abs(dx)>Math.abs(dz)*.8?(dx<0?'L':'R'):dz<0?'D':'U'}}
  else if(a.wait<0){a.at=0;if(a.st==='idle'&&!a.seat&&Math.random()<.75&&sitAt(a));else if(a.st==='idle'&&(a.seat||Math.random()<.7))goTo(a,...ringAt(rnd(0,TAU)));else{a.st=a.st==='idle'?'happy':'idle';a.wait=rnd(1.5,4)}}}}
 /** Bé đi tới (x,z) rồi làm fn; không ai đang nhìn thì làm luôn. */
 /* ---------- Nhân vật của người chơi trong nhà ---------- */
 let ng=null; // {x, y = -z (để đi vào trong là quay lưng), L, dir, st, at, r phòng đang đứng}
 /** Vào sảnh thì đi từ cửa trước, sang phòng khác thì từ cửa trái. */
 function tickNg(dt){const N=env().nguoi;if(!N?.co||!R)return void(ng=null);if(ng?.r!==R.id){const h=R.id==='hall';ng={...N.moi(h?.2:-(A-1.1),h?-DOOR:-10.2),r:R.id};ng.L=[[h?Math.min(1.7,A*.38):-A*.4,h?-6.4:-7.4]]}N.buoc(ng,dt,2.4)}
 /** Đi tới chỗ chạm (x,y) trên màn hình; o: món vừa chạm trúng thì đứng ngay trước món đó. */
 function ngToi(x,y,o,viec){if(!ng||editing)return;let a,z;if(o){const mx=o[0]+o[2]/2;z=o[4]-.85;a=v<.5?(mx-W/2+look[0]*12)/(f/Math.max(.35,o[4]-camZ))+look[0]*.36:(mx-W/2)/G.ux}
  else if(v<.5){const u=(y-H*.5+look[1]*7)/(1.95-look[1]*.16);if(u<=0)return;z=f/u+camZ;a=(x-W/2+look[0]*12)/u+look[0]*.36}else{a=(x-W/2)/G.ux;z=ZB-(y-G.t)/G.u}
  if(!o&&(z>ZB+.4||z<2.4))return;ng.L=[[clamp(a,-A+.5,A-.5),-clamp(z,5.3,ZB-.9)]];ng.viec=viec?1:0}
 function errand(id,x,z,fn){const a=actors.find(a=>a.id===id);if(!a||mode!=='hall')return fn();goTo(a,x,z,()=>{fn();if(actors.includes(a)){a.st='happy';a.wait=2}})}
 const hurry=()=>{for(const a of[...actors])if(a.then){const f=a.then;a.then=null;a.st='idle';f()}};

 /* ---------- Vào và ra ---------- */
 function measure(){const e=env();W=e.W;H=e.H;A=clamp(W/H*3.1,3.1,7.5);RH=A<4?5.6:4.8;f=H*.5/RH*ZB;R=e.room;pad=e.pad||0;return e}
 const showHall=()=>mode==='hall'||mode==='swap'||(mode==='in'&&tt>=T_GO)||(mode==='leave'&&tt<T_BACK);
 function enter(){if(mode!=='out')return;ng=null;sync(measure().pets);over=false;aim=[0,0];look=[0,0];mode='in';tt=calm?T_GO*.7:0}
 /** Sang phòng khác: lao vào cửa, sáng lên, rồi lùi ra giữa phòng mới. */
 function goRoom(id){if(mode!=='hall'||editing||id===R.id)return;next=id;hurry();near='';mode='swap';tt=0;aim=[0,0]}
 function leave(){if(mode!=='hall'||editing)return;mode='leave';near='';hurry();tt=0;aim=[0,0]}
 function reset(){editing=false;picked=grab=null;if(mode==='out'){actors=[];return}const v=showHall();mode='out';actors=[];tt=light=camZ=0;if(v)onSwitch(false)}
 function step(dt){
  const want=mode==='in'||(mode==='out'&&(over||focus))?1:0;glow=want?Math.min(1,glow+dt*6):Math.max(0,glow-dt*4);
  if(mode==='out')return;
  if(mode==='swap'){const e=clamp((tt+=dt)/.34);camZ=calm?0:3.4*easeIn(e);light=smooth(e);if(e>=1){actors=[];onRoom(next);next=null;measure();mode='hall';sync(env().pets);mode='in';tt=T_GO}return}
  clk+=dt;const was=showHall();tt+=dt;const now=showHall();if(was!==now)onSwitch(now);
  if(mode==='in'){
   if(tt<T_GO)light=smooth(clamp((tt/T_GO-.55)/.45));
   else{const b=clamp((tt-T_GO)/T_ARRIVE);light=1-smooth(clamp(b*1.9));camZ=calm?0:lerp(5.6,0,easeOut(b));if(b>=1){mode='hall';camZ=light=0}}}
  else if(mode==='leave'){
   if(tt<T_BACK){const e=tt/T_BACK;camZ=calm?0:5.2*easeIn(e);light=smooth(e)}
   else{const e=(tt-T_BACK)/T_OUT;light=1-smooth(clamp(e*2));if(e>=1){mode='out';light=tt=camZ=0}}}
  if(editing)aim=[0,0];v=calm?+top:top?Math.min(1,v+dt/.55):Math.max(0,v-dt/.55);
  const q=1-Math.exp(-dt*5);look[0]+=(aim[0]-look[0])*q;look[1]+=(aim[1]-look[1])*q;if(showHall()){sync(env().pets);live(dt);tickNg(dt)}}
 /** Máy quay cho cảnh ngoài sân, null nếu đứng yên. Điểm x hiện ra ở px+(x-dx)*s. */
 function cam(){const go=mode==='in'&&tt<T_GO,out=mode==='leave'&&tt>=T_BACK;if(!(go||out)||calm)return null;
  const{barn:b,k}=measure(),q=clamp(go?tt/T_GO:(tt-T_BACK)/T_OUT),e=go?easeIn(q)*.6+smooth(q)*.4:1-easeOut(q),X=b.x,Y=b.y-32*k,s=Math.max(W/(76*k),H/(64*k))**e,m=smooth(e);
  return{s,dx:X,dy:Y,px:lerp(X,W/2,m),py:lerp(Y,H/2,m)}}
 /** Phần nhà vẽ thêm ngoài sân: nét vẽ lại (không vỡ khi phóng to), viền sáng, ánh đèn và chút sảnh hiện trong cửa. */
 function outside(g,paintBarn,touch){
  const{barn:b,k,vien}=env(),z=mode==='in'?1:mode==='leave'?1-clamp((tt-T_BACK)/T_OUT):0,a=Math.max(glow,z);
  if(a>.01){
   const path=()=>{g.beginPath();vien.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()},local=fn=>{g.save();g.translate(b.x,b.y);g.scale(k,k);fn();g.restore()};
   if(glow>.01)local(()=>{g.globalAlpha=glow;g.lineJoin='round';g.shadowColor='#ffe27a';g.shadowBlur=26;g.strokeStyle='#ffe27a';g.lineWidth=9;path();g.stroke()});
   paintBarn(g);
   local(()=>{g.globalAlpha=glow*.2;g.fillStyle='#fff0b0';path();g.fill();
    g.globalAlpha=a*.35;g.fillStyle='#ffe08a';g.beginPath();g.moveTo(-40,3);g.lineTo(40,3);g.lineTo(64,24);g.lineTo(-64,24);g.fill();
    g.globalAlpha=a;g.beginPath();g.rect(-40,-66,80,68);g.clip();g.fillStyle=vg(g,-66,2,'#ffe9ae','#ffc561');g.fillRect(-40,-66,80,68);g.fillStyle='#e8a94a';g.beginPath();g.moveTo(-40,2);g.lineTo(-17,-18);g.lineTo(17,-18);g.lineTo(40,2);g.fill();rr(g,-12,-52,24,24,[12,12,1,1],'#fff8dc');rr(g,-10,-50,20,21,[10,10,0,0],'#9ad8ef');rr(g,-1,-51,2,22,0,'#fff8dc');rr(g,-10,-41,20,2,0,'#fff8dc');rr(g,-5,-27,10,11,[5,5,1,1],'#c23b45');rr(g,-3,-25,6,8,[3,3,0,0],'#7fe3d0');el(g,0,-7,14,4,'#f0487a')})}
  const s=mode==='out'?(touch?1:glow):0;if(s>.01){g.save();g.globalAlpha=s;g.translate(b.x,b.y+20);rr(g,-46,-14,92,28,14,'#14381f');text(g,'Vào nhà',0,1,16,'#fff');g.restore()}}
 function veil(g){if(light<=.004)return;g.save();g.globalAlpha=light;const q=g.createRadialGradient(W/2,H/2,10,W/2,H/2,Math.max(W,H)*.7);q.addColorStop(0,'#fffbe6');q.addColorStop(1,'#ffd67e');g.fillStyle=q;g.fillRect(0,0,W,H);g.restore()}
 /** v: 0 là góc nhìn gốc, 1 là từ trên xuống; ở giữa thì hai cảnh mờ chồng lên nhau. */
 function draw(g){
  g.globalCompositeOperation='source-over';g.globalAlpha=1; // khung trước có hỏng giữa chừng thì khung này vẫn sạch
  const e=measure();if(v<1)drawFront(g,e);
  if(v>=1)drawTop(g,e);
  else if(v>0){const q=off??=document.createElement('canvas'),o=q.getContext('2d');if(q.width!==g.canvas.width||q.height!==g.canvas.height){q.width=g.canvas.width;q.height=g.canvas.height}
   o.setTransform(g.getTransform());drawTop(o,e);const s=1+(1-smooth(v))*.35;g.save();g.globalAlpha=smooth(v);g.translate(W/2,H/2);g.scale(s,s);g.drawImage(q,-W/2,-H/2,W,H);g.restore()}
  if(!editing)for(const a of actors){const h=heads.get(a.id);if(h)chat(g,a.id,h[0],h[1])}
  veil(g)}
 function drawFront(g,e){
  const n=e.night*(R.kind==='arcade'?.5:1);g.fillStyle='#5e3219';g.fillRect(0,0,W,H);room(g,n);for(const[x,y,z,fn]of things(n,e.t,e.song,e.cooking))at(g,x,y,z,fn);
  if(n>0){g.fillStyle=`rgba(26,22,74,${.36*n})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';
   for(const[x,y,z,r,c='255,190,96']of[[0,RH-1,6.2,3.4],...(R.juke?[[0,1,10.2,2]]:[]),...labSang().map(([i,r,c])=>[gx(i.x),1.3,i.z,r,c])]){if(z-camZ<1)continue;const[a,b,u]=P(x,y,z),q=g.createRadialGradient(a,b,4,a,b,r*u);q.addColorStop(0,`rgba(${c},${.5*n})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,W,H)}
   g.globalCompositeOperation='source-over'}
  if(R.kind==='arcade'){g.globalCompositeOperation='lighter';for(const[i,r,c]of neoSang()){if(i.z-camZ<1)continue;const F=FURN[i.k],[a,b,u]=P(gx(i.x),F.wall?3.4:.9,F.wall?ZB:i.z),q=g.createRadialGradient(a,b,4,a,b,r*u);q.addColorStop(0,`rgba(${c},${F.wall?.22:.13})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(a-r*u,b-r*u,r*u*2,r*u*2)}g.globalCompositeOperation='source-over'}
  hot=[];const box=(x,z,w,h,fn,k,y=0)=>{const[a,b,u]=P(x,y,z);hot.push([a-w*u/2,b-h*u,w*u,h*u,z,fn,k])}; // chỗ bấm được
  for(const d of R.doors)box(d.s*(A-1),ZB,1.5,2.6,()=>goRoom(d.to));if(R.juke)box(0,10.2,1.7,2.1,onJuke,'juke');
  for(const it of shown())if(BAM.includes(it.k)||FURN[it.k].choi){const F=FURN[it.k];box(gx(it.x),it.z,F.w,F.lab?2.2:it.k==='fridge'?1.9:F.choi||1.2,()=>onItem(it.k),'item',F.choiY||0);if(it.k==='fridge'&&GHI.on)box(gx(it.x)-.05,it.z,.75,.7,()=>onItem('ghichu'),'item',.62),hot[hot.length-1][4]=7}
  for(const s of R.ban||[]){const[a,b,u]=P(gx(s.x),0,s.z),w=Math.max(46,u*.95),h=Math.max(34,u*.42);hot.push([a-w/2,b-h/2,w,h,s.z-.6,()=>onStain(s),'stain',s])}
  heads.clear();for(const a of actors){const[x,y]=P(a.x,PETH*1.04+(a.act==='sleep'&&a.bed?.5:seated(a)?a.seat.y:0),a.z);heads.set(a.id,[x,y])}
  for(const a of actors)box(a.x,a.z,.9,PETH,()=>onPet(a.id),undefined,a.act==='sleep'&&a.bed?.5:0);if(ng)box(ng.x,-ng.y,.75,PETH*1.15,()=>env().nguoi.vay(ng),'ng');
  hot.sort((p,q)=>p[4]-q[4])}
 const inn=(x,y)=>([a,b,w,h])=>x>a&&x<a+w&&y>b&&y<b+h,find=(x,y)=>{const L=hot.filter(inn(x,y));return L.find(o=>o[6]!=='stain')||L[0]};
 const pickAt=(x,y)=>{const L=shown();for(const f of[o=>!FURN[o.k].flat,o=>FURN[o.k].flat])for(const o of L.filter(f).sort((a,b)=>a.z-b.z)){const[a,b,w,h]=rect(o);if(x>a-5&&x<a+w+5&&y>b-5&&y<b+h+5)return o}return null};
 return{enter,leave,reset,step,cam,outside,draw,veil,goRoom,heads,
  /** Chế độ trang trí: ép góc nhìn trên, kéo thả đồ. */
  edit(q){if(q===editing)return;editing=q;picked=grab=null;if(q){keep=top;top=true}else top=keep},pick(o){picked=o;onEdit()},get picked(){return picked},get editing(){return editing},up(){if(grab){grab=null;onEdit(true)}},
  get on(){return mode!=='out'},get hall(){return showHall()},get mode(){return mode},get look(){return look},get actors(){return actors},get glow(){return glow},get hot(){return hot},
  /** Điểm (x,y) có nằm trên nhà không. */
  over(x,y){const{barn:b,k}=env(),d=Math.abs(x-b.x)/k;return d<100&&y<b.y+4&&y>b.y-(166-d*.62)*k},
  hover(q){over=q},focus(q){focus=q},get top(){return top},set top(q){top=!!q;if(mode==='out')v=+top},
  /** Con trỏ đang ở (x,y); trả về true nếu chỗ đó bấm được. */
  move(x,y){if(editing){aim=[0,0];if(grab&&x!==null){const F=FURN[picked.k];picked.x=clamp((x-grab[0]-W/2)/G.ux/A,-.96,.96);if(!F.wall)picked.z=clamp(ZB-(y-grab[1]-G.t)/G.u,Z1+.3,ZB-.35);delete picked.wide;delete picked.min}return x!==null&&!!(grab||pickAt(x,y))}aim=x===null?[0,0]:[clamp(x/W*2-1,-1,1),clamp(y/H*2-1,-1,1)];const h=mode==='hall'&&x!==null?find(x,y):null;near=h?.[6]||'';return!!h},
  /** Bé đi qua cửa bên trái sang phòng khác. */
  through(id,fn){errand(id,-(A-1),10.4,fn)},
  /** Bé a lại gần bé b rồi gọi fn. */
  meet(a,b,fn){const q=actors.find(o=>o.id===b);if(!q)return fn();q.st='idle';q.then=null;q.wait=16;const s=(actors.find(o=>o.id===a)?.x??0)<q.x?-1:1;errand(a,clamp(q.x+s*.8,-A+.5,A-.5),q.z,fn)},
  /** Vết bẩn dưới điểm chạm. */
  stainAt(x,y){return mode==='hall'&&!editing?hot.filter(inn(x,y)).find(o=>o[6]==='stain')?.[7]:null},
  /** Bé đi ra cửa rồi gọi fn (đổi chỗ sang sân). */
  goOut(id,fn){if(R&&R.id!=='hall')return errand(id,-(A-1),10.4,fn);errand(id,rnd(-.4,.4),DOOR,fn)},
  /** Bé tới chỗ vết bẩn s rồi gọi fn. */
  errand(id,s,fn){errand(id,clamp(gx(s.x)+.55,-A+.5,A-.5),s.z,fn)},
  /** Bé tới trước máy nhạc rồi gọi fn. */
  toJuke(id,fn){if(R?.id!=='hall')return fn();errand(id,rnd(.7,1.1)*(Math.random()<.5?-1:1),9.3,fn)},
  down(x,y,di=true){if(mode!=='hall')return;if(editing){picked=pickAt(x,y);grab=picked?[x-tx(gx(picked.x)),y-ty(picked.z)]:null;return onEdit()}const h=find(x,y);if(h?.[6]!=='ng'&&(h||di))ngToi(x,y,h,!!h&&h[6]!==undefined);h?.[5]()},
  /** Nhân vật chạy tới chỗ đang lau. */lauToi(x,y){ngToi(x,y,null,1)},get ng(){return ng}}}
