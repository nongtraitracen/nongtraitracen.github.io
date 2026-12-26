// NỘI THẤT: mọi món đồ trong nhà, vẽ bằng mã. 100px = 1 đơn vị (khoảng 1 mét), chibi cao 142px.
// front: hướng về người xem, chân ở (0,0). top: nhìn từ trên xuống, tâm ở (0,0); đồ cao thì vẽ mặt trước thu nhỏ.
// o={calm,night,song,cooking}. Độ mờ chỉ nhân thêm (globalAlpha*=) để hợp với lúc chuyển cảnh.
const TAU=Math.PI*2,SH='#5a2f1540',SHF='#5a2f1555';
const rr=(g,x,y,w,h,r,q)=>{g.fillStyle=q;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const el=(g,x,y,a,b,q)=>{g.fillStyle=q;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
const ln=(g,q,w,...p)=>{g.strokeStyle=q;g.lineWidth=w;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.stroke()};
const poly=(g,q,...p)=>{g.fillStyle=q;g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath();g.fill()};
const ring=(g,x,y,a,b,w,q)=>{g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.stroke()};
const text=(g,s,x,y,z,q)=>{g.fillStyle=q;g.font=`800 ${z}px "Baloo 2",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
/** Vẽ fn tại (x,y), xoay r, phóng s. */
const at=(g,x,y,r,s,fn)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1)g.scale(s,s);fn(g);g.restore()};
const shade=(g,w,h=10)=>el(g,0,2,w,h,SHF);
const glow=(g,x,y,r,o)=>{if(!(o.night>.05))return;g.save();g.globalAlpha*=o.night;for(const[k,q]of[[1,'#ffdf8a22'],[.7,'#ffdf8a33'],[.42,'#ffe9a855']])el(g,x,y,r*k,r*k,q);g.restore()};

/* ---------- Đồ của sảnh (chép từ house.js) ---------- */
function sofaF(g,q,d,w,pil='#ffd45e'){shade(g,w/2+18,13);for(const s of[-1,1])rr(g,s*(w/2-14)-5,-10,10,10,2,'#5e2b22');rr(g,-w/2,-98,w,80,22,d);rr(g,-w/2+8,-92,w-16,56,18,q);rr(g,-w/2+6,-26,w-12,18,6,d);rr(g,-w/2+12,-50,w-24,30,10,q);rr(g,-w/2+18,-47,w-36,6,3,'#ffffff40');for(const s of[-1,1])rr(g,s*w/2-(s<0?16:14),-66,30,58,14,d);
 at(g,-w/2+38,-60,-.25,1,g=>rr(g,-17,-17,34,32,8,pil))}
function sofaT(g,q,d,w,n,pil=['#e8b23c','#ffd45e']){const h=92;rr(g,-w/2+4,-h/2+8,w,h,20,SH);rr(g,-w/2,-h/2,w,h,20,d);const i=w-44;for(let k=0;k<n;k++){rr(g,-i/2+k*i/n+1.5,-h/2+27,i/n-3,h-34,10,q);rr(g,-i/2+k*i/n+7,-h/2+32,i/n-14,6,3,'#ffffff38')}rr(g,-w/2+8,-h/2+6,w-16,18,9,q);at(g,-i/2+20,-6,-.3,1,g=>{rr(g,-15,-15,30,30,8,pil[0]);rr(g,-13,-13,26,26,7,pil[1])})}
function tableF(g){shade(g,58,9);for(const x of[-40,34])rr(g,x,-38,7,38,2,'#7c4a24');rr(g,-56,-46,112,12,6,'#a5662f');rr(g,-56,-46,112,5,3,'#c98a4c');
 for(let i=0;i<4;i++)at(g,-15+i*10,-62,-.5+i*.34,1,g=>{g.fillStyle='#ff8a2b';g.beginPath();g.moveTo(-6,-8);g.lineTo(6,-8);g.lineTo(0,16);g.fill();el(g,0,-13,5,7,'#4fa03f')});
 g.fillStyle='#fff';g.beginPath();g.moveTo(-28,-60);g.lineTo(28,-60);g.quadraticCurveTo(22,-44,0,-44);g.quadraticCurveTo(-22,-44,-28,-60);g.fill();ln(g,'#f0487a',3,-24,-55,24,-55)}
function tableT(g){rr(g,-54,-31,116,74,14,SH);rr(g,-58,-37,116,74,14,'#a5662f');rr(g,-53,-33,106,64,11,'#c98a4c');for(const y of[-12,9])ln(g,'#b0743a',2,-50,y,50,y);el(g,3,3,29,28,'#5a2f1533');el(g,0,-1,29,28,'#fff');el(g,0,-1,24,23,'#f3e3e8');for(let i=0;i<5;i++)at(g,0,-1,i*TAU/5,1,g=>{poly(g,'#ff8a2b',-5,-5,5,-5,0,-22);el(g,0,-2,4.5,5,'#4fa03f')});ring(g,0,-1,27,26,3,'#f0487a')}
const leaf=(g,l,w,q)=>{g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-w,-l*.55,0,-l);g.quadraticCurveTo(w,-l*.55,0,0);g.fill()};
function plantF(g){shade(g,34,8);for(let i=0;i<9;i++)at(g,0,-44,-1.25+i*.31,1,g=>leaf(g,76+(i%3)*16,17,i%2?'#3f9b46':'#2f8240'));poly(g,'#e07b3f',-28,-48,28,-48,20,0,-20,0);rr(g,-32,-54,64,13,5,'#c4622d')}
function plantT(g){const r=46;el(g,3,5,r*1.05,r*1.02,SH);el(g,0,0,r*.5,r*.5,'#c4622d');for(let i=0;i<12;i++){const q=r*(i%2?1.08:.86);at(g,0,0,i*TAU/12+.2,1,g=>{leaf(g,q,r*.26,i%2?'#2f8240':'#46a64d');ln(g,'#ffffff33',1.2,0,-r*.15,0,-q*.8)})}}
const BOOKS=['#d8433c','#2f97cf','#ffc93c','#4fa03f','#f0487a','#7a58c4','#e07b3f'];
function trophies(g){rr(g,-62,-252,124,112,6,'#8a4f2a');rr(g,-55,-245,110,98,3,'#5e3219');for(const y of[-198,-151])rr(g,-55,y,110,7,1,'#a5662f');
 for(const[x,q]of[[-32,'#ffc93c'],[2,'#dfe6ea'],[34,'#e29a5b']]){const y=-198;rr(g,x-9,y-7,18,7,2,'#3a1d12');rr(g,x-3,y-16,6,10,1,q);g.fillStyle=q;g.beginPath();g.moveTo(x-12,y-38);g.lineTo(x+12,y-38);g.quadraticCurveTo(x+10,y-16,x,y-15);g.quadraticCurveTo(x-10,y-16,x-12,y-38);g.fill()}
 BOOKS.forEach((q,i)=>rr(g,-50+i*12,-183+(i%3)*3,10,32-(i%3)*3,2,q))}

/* ---------- Trang trí chung ---------- */
function lamp(g,t,o){shade(g,30,7);rr(g,-22,-9,44,10,5,'#7c4a24');rr(g,-22,-9,44,4,2,'#a5662f');rr(g,-3.5,-160,7,153,2,'#8a4f2a');rr(g,-3.5,-160,2.5,153,1,'#c98a4c');glow(g,0,-168,92,o);
 poly(g,'#e8b23c',-22,-208,22,-208,42,-146,-42,-146);poly(g,o.night>.4?'#fff3c0':'#ffe39a',-19,-205,19,-205,37,-150,-37,-150);poly(g,'#ffffff55',-15,-205,-6,-205,-14,-150,-29,-150);rr(g,-43,-151,86,7,3.5,'#f0487a');rr(g,-24,-211,48,6,3,'#f0487a');ln(g,'#8a4f2a',2,20,-145,20,-126);el(g,20,-124,3.5,3.5,'#ffc93c')}
const oval=(g,k,q)=>el(g,0,0,180*k,130*k,q);
const star=(g,x,y,r,q)=>{g.fillStyle=q;g.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-Math.PI/2,s=i%2?r*.48:r;i?g.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s):g.moveTo(x+Math.cos(a)*s,y+Math.sin(a)*s)}g.closePath();g.fill()};
function rugPink(g){oval(g,1.03,SH);oval(g,1,'#c92f5e');oval(g,.93,'#ffe0a3');oval(g,.87,'#f0487a');oval(g,.55,'#ffe0a3');oval(g,.5,'#e03a6c');
 g.fillStyle='#ffd45e';g.beginPath();g.ellipse(0,0,68,51,0,-Math.PI-1.05,1.05);g.ellipse(0,0,40,30,0,1.05,-Math.PI-1.05,true);g.fill()}
function rugBlue(g){oval(g,1.03,SH);for(let i=0;i<44;i++){const a=i*TAU/44;ln(g,'#fff1d2',5,Math.cos(a)*168,Math.sin(a)*120,Math.cos(a)*180,Math.sin(a)*130)}oval(g,.95,'#2f6fae');oval(g,.89,'#cfe8f7');oval(g,.84,'#4c93cd');oval(g,.5,'#cfe8f7');oval(g,.46,'#2f6fae');
 el(g,0,0,46,36,'#ffe39a');el(g,17,-7,38,30,'#2f6fae');for(let i=0;i<10;i++){const a=i*TAU/10;star(g,Math.cos(a)*121,Math.sin(a)*87,i%2?13:9,i%2?'#ffd45e':'#fff')}}
function rugGreen(g){oval(g,1.02,SH);for(let i=0;i<20;i++){const a=i*TAU/20;el(g,Math.cos(a)*158,Math.sin(a)*110,24,20,i%2?'#3f8a4c':'#4f9c58')}oval(g,.9,'#5dae66');oval(g,.8,'#e9f3c9');oval(g,.75,'#7cc27a');
 for(let i=0;i<12;i++){const a=i*TAU/12;at(g,Math.cos(a)*104,Math.sin(a)*74,a+.9,1,g=>{g.translate(0,12);leaf(g,28,11,'#3f8a4c')})}oval(g,.4,'#e9f3c9');for(let i=0;i<6;i++){const a=i*TAU/6;el(g,Math.cos(a)*30,Math.sin(a)*22,18,14,'#fff')}el(g,0,0,17,13,'#ffc93c')}
function painting(g){rr(g,-52,-254,110,88,5,SH);rr(g,-55,-258,110,88,5,'#a5662f');rr(g,-55,-258,110,5,3,'#c98a4c');rr(g,-47,-250,94,72,2,'#fff6e0');g.save();g.beginPath();g.rect(-42,-245,84,62);g.clip();rr(g,-42,-245,84,62,0,'#ffcf9a');rr(g,-42,-245,84,22,0,'#ff9f8a');el(g,14,-216,15,15,'#fff0b0');el(g,-26,-184,46,22,'#6cb665');el(g,34,-182,44,20,'#4c9b57');poly(g,'#e8d09c',-8,-183,8,-183,3,-200,-1,-200);
 for(let x=-40;x<44;x+=14)rr(g,x,-197,3,12,1,'#fff');rr(g,-42,-193,84,3,0,'#fff');g.restore()}
function clock(g,t,o){el(g,3,-219,35,35,SH);el(g,0,-222,35,35,'#8a4f2a');el(g,0,-222,31,31,'#c98a4c');el(g,0,-222,26,26,'#fffaf0');for(let i=0;i<12;i++)at(g,0,-222,i*TAU/12,1,g=>rr(g,-1,-24,2,i%3?3:6,1,'#7c3b2c'));
 const s=36540+t,h=(a,l,w,q)=>at(g,0,-222,a,1,g=>rr(g,-w/2,-l,w,l+3,w/2,q));h(s/43200*TAU,13,4,'#4a1c15');h(s/3600*TAU,20,3,'#4a1c15');h((o.calm?0:Math.floor(s))/60*TAU,21,1.5,'#f0487a');el(g,0,-222,3,3,'#f0487a')
 for(const k of[-1,1]){at(g,k*17,-254,k*.45,1,g=>{poly(g,'#8a4f2a',-8,4,8,4,0,-17);poly(g,'#f29aa8',-4,3,4,3,0,-9)})}}
const flower=(g,x,y,r,q,c='#ffc93c')=>{for(let i=0;i<5;i++){const a=i*TAU/5-.3;el(g,x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5,r*.5,q)}el(g,x,y,r*.36,r*.36,c)};
const BLOOM=[[-20,-96,12,'#f0487a'],[18,-100,12,'#ffd45e','#e07b3f'],[-2,-114,14,'#fff'],[-30,-76,10,'#b48be0'],[29,-78,11,'#ff9f8a'],[2,-86,11,'#f29aa8']];
function vaseF(g){shade(g,24,6);for(const[x,y]of BLOOM)ln(g,'#3f9b46',3,0,-48,x,y);for(const s of[-1,1])at(g,0,-52,s*.9,1,g=>leaf(g,38,11,'#2f8240'));for(const b of BLOOM)flower(g,...b);
 g.fillStyle='#4c93cd';g.beginPath();g.moveTo(-11,-58);g.quadraticCurveTo(-8,-46,-20,-34);g.quadraticCurveTo(-28,-14,-14,0);g.lineTo(14,0);g.quadraticCurveTo(28,-14,20,-34);g.quadraticCurveTo(8,-46,11,-58);g.fill();rr(g,-14,-61,28,7,3,'#fff');rr(g,-22,-29,44,6,2,'#fff');el(g,-11,-14,3,7,'#ffffff66')}
function vaseT(g){el(g,4,6,25,24,SH);el(g,0,0,16,16,'#4c93cd');for(let i=0;i<7;i++)at(g,0,0,i*TAU/7,1,g=>leaf(g,27,10,'#2f8240'));for(let i=0;i<6;i++){const a=i*TAU/6;flower(g,Math.cos(a)*14,Math.sin(a)*14,9,BLOOM[i][3],BLOOM[i][4])}flower(g,0,0,10,'#fff')}
function fish(g,x,y,d,s,q,k){at(g,x,y,0,1,g=>{g.scale(d*s,s);poly(g,k,-8,0,-19,-8,-19,8);el(g,0,0,12,7,q);el(g,1,-1,3,6,k);el(g,7,-2,1.8,1.8,'#26202c')})}
function aquarium(g,t,o){const T=o.calm?1:t;shade(g,66,9);rr(g,-58,-54,116,54,5,'#8a4f2a');for(const s of[-1,1]){rr(g,s*28-25,-47,50,41,4,'#a5662f');el(g,s*7,-26,3,3,'#ffc93c')}
 rr(g,-60,-134,120,82,6,'#5e3219');rr(g,-55,-124,110,69,3,'#7fd0ee');rr(g,-55,-124,110,24,3,'#a9e3f5');rr(g,-55,-66,110,11,2,'#e8cf94');
 for(const[x,h]of[[-42,34],[-34,24],[40,30],[47,20]]){const w=Math.sin(T*1.4+x)*4;g.strokeStyle='#3f9b46';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x,-63);g.quadraticCurveTo(x-w,-63-h*.6,x+w,-63-h);g.stroke()}el(g,14,-63,12,8,'#e07b3f');el(g,22,-61,8,6,'#c4622d');
 [['#ff8a2b','#fff',.5,-104,30,0],['#f0487a','#ffd45e',.37,-86,32,2],['#ffd45e','#e8a02c',.62,-76,24,4]].forEach(([q,k,v,y,r,p])=>fish(g,Math.sin(T*v+p)*r,y+Math.sin(T*1.7+p)*2,Math.cos(T*v+p)<0?-1:1,.95,q,k));
 for(let i=0;i<4;i++){const u=(T*.32+i/4)%1;ring(g,-14+Math.sin(u*9+i)*3,-68-u*46,2.6,2.6,1.4,'#ffffffcc')}poly(g,'#ffffff44',-46,-122,-32,-122,-46,-58,-54,-58);rr(g,-60,-134,120,10,5,'#7c4a24');rr(g,-60,-134,120,4,2,'#c98a4c')}
function teddy(g){shade(g,36,8);const b='#c98a4c',d='#a5662f',c='#f3d9a8';for(const s of[-1,1]){el(g,s*17,-79,11,11,d);el(g,s*17,-79,6,6,'#f29aa8');el(g,s*27,-31,9,16,d)}el(g,0,-26,27,26,b);el(g,0,-23,17,17,c);el(g,0,-61,26,22,b);el(g,0,-55,11,8.5,c);el(g,0,-58,4,3,'#4a1c15');ln(g,'#4a1c15',1.8,0,-56,0,-52);for(const s of[-1,1]){el(g,s*11,-64,3,3.6,'#26202c');el(g,s*16,-56,4,2.6,'#f29aa8');el(g,s*22,-9,13,12,d);el(g,s*22,-8,8,7.5,c)}poly(g,'#f0487a',0,-39,-14,-46,-14,-32);poly(g,'#f0487a',0,-39,14,-46,14,-32);el(g,0,-39,4,4,'#c92f5e')}

/* ---------- Bếp ---------- */
const smoke=(g,x,y,t,o,k=1)=>{if(!o.cooking)return;for(let i=0;i<4;i++){const u=((o.calm?.3:t*.4)+i/4)%1;g.save();g.globalAlpha*=Math.sin(u*Math.PI)*.75;el(g,x+Math.sin(u*6+i*2)*9,y-u*70*k,(7+u*13)*k,(6+u*11)*k,'#fff');g.restore()}};
const lidUp=(t,o)=>o.cooking&&!o.calm?Math.abs(Math.sin(t*9))*3:0;
function stoveF(g,t,o){shade(g,58,9);rr(g,-50,-88,100,88,6,'#c23b45');rr(g,-50,-88,100,10,4,'#e9eef2');rr(g,-46,-78,92,15,3,'#8f2832');for(let i=0;i<4;i++){el(g,-33+i*22,-70.5,5.5,5.5,'#fff6e0');ln(g,'#7c3b2c',1.6,-33+i*22,-71,-33+i*22,-75)}
 rr(g,-39,-57,78,43,6,'#fff1d2');rr(g,-33,-46,66,27,4,'#3a1d12');if(o.cooking){rr(g,-33,-46,66,27,4,'#ff9d3a');el(g,0,-22,24,8,'#ffd45e')}ln(g,'#ffffff44',4,-24,-24,-12,-42);rr(g,-30,-55,60,5,2.5,'#c9d2da');rr(g,-46,-9,92,9,2,'#8f2832');
 rr(g,-38,-92,34,5,2,'#3a3540');rr(g,8,-92,34,5,2,'#3a3540');if(o.cooking)for(const x of[-31,-21,-11])el(g,x,-91,4,5,'#58b8f0');
 // nồi và ấm nước
 for(const s of[-1,1])rr(g,-21+s*21-6,-112,12,6,3,'#2f6fae');rr(g,-39,-118,36,27,[3,3,8,8],'#4c93cd');rr(g,-39,-112,36,4,0,'#cfe8f7');const l=lidUp(t,o);rr(g,-41,-123-l,40,7,3.5,'#2f6fae');el(g,-21,-126-l,4,4,'#ffc93c');
 ring(g,25,-112,11,12,3,'#7c4a24');el(g,25,-101,15,10,'#ffc93c');poly(g,'#ffc93c',36,-104,48,-112,45,-105,37,-97);rr(g,18,-113,14,5,2.5,'#e8a02c');smoke(g,-21,-128,t,o)}
function stoveT(g,t,o){rr(g,-46,-28,100,70,8,SH);rr(g,-50,-35,100,70,8,'#8f2832');rr(g,-50,-35,100,54,8,'#e9eef2');rr(g,-45,-31,90,45,5,'#cfd8df');for(let i=0;i<4;i++)el(g,-33+i*22,27,5,4.5,'#fff6e0');for(const x of[-22,23]){el(g,x,-9,19,19,'#3a3540');if(o.cooking&&x<0)ring(g,x,-9,19,19,3.5,'#58b8f0')}
 rr(g,-45,-13,46,8,4,'#2f6fae');el(g,-22,-9,17,17,'#2f6fae');el(g,-22,-9,14,14,'#4c93cd');el(g,-22,-9,4,4,'#ffc93c');el(g,23,-9,14,14,'#e8a02c');el(g,23,-9,10,10,'#ffc93c');el(g,23,-9,3.5,3.5,'#7c4a24');poly(g,'#ffc93c',33,-14,44,-18,42,-12,34,-5);smoke(g,-22,-14,t,o,.8)}
/** Giấy ghi chú dán trên tủ lạnh, chỉ hiện khi chưa mở phòng bí mật (game.js bật, tắt). */
export const GHI={on:false};
function giay(g){g.save();g.translate(-4,-101);g.rotate(-.07);rr(g,-21,-19,44,44,2,'#00000026');rr(g,-23,-22,44,44,2,'#ffe989');rr(g,-23,-22,44,8,2,'#ffd95e');el(g,-1,-20,5,5,'#e0416a');el(g,-2.500,-21.500,1.600,1.600,'#ffb3c8');for(const[y,w]of[[-7,32],[0,28],[7,33]])rr(g,-17,y,w,2.600,1.300,'#a5813a');g.fillStyle='#e0416a';g.font='800 13px sans-serif';g.textAlign='center';g.fillText('♪',12,19);g.restore()}
function fridge(g){shade(g,50,9);rr(g,-45,-190,90,187,12,'#6fb3a8');rr(g,-42,-187,84,181,10,'#a9e0d2');rr(g,-42,-187,18,181,10,'#c9f0e6');rr(g,-45,-128,90,4,0,'#6fb3a8');for(const[y,h]of[[-164,28],[-116,42]])rr(g,27,y,7,h,3.5,'#fff');rr(g,-39,-5,14,6,2,'#4a7f77');rr(g,25,-5,14,6,2,'#4a7f77');if(GHI.on)giay(g);
 at(g,-12,-150,-.08,1,g=>{rr(g,-14,-13,28,26,2,'#fff');poly(g,'#ff8a2b',-5,-5,5,-5,0,10);el(g,0,-7,4,4,'#4fa03f')});rr(g,-24,-102,22,26,2,'#ffe39a');for(const y of[-95,-89,-83])ln(g,'#c98a4c',1.6,-20,y,-6,y);el(g,-13,-103,3.5,3.5,'#f0487a');star(g,10,-92,6,'#f0487a');el(g,6,-66,5,5,'#ffc93c')}
function counterF(g){shade(g,82,9);rr(g,-75,-84,150,84,5,'#e8b06a');rr(g,-75,-8,150,8,2,'#7c4a24');for(const x of[-70,-22,26]){rr(g,x,-72,44,60,4,'#fff1d2');rr(g,x+5,-67,34,50,3,'#f7dba2');el(g,x+22,-61,3.4,3.4,'#a5662f')}rr(g,-79,-90,158,13,5,'#9aa6b2');rr(g,-79,-90,158,5,2.5,'#dfe7ee');
 g.strokeStyle='#8b98a6';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-18,-90);g.lineTo(-18,-114);g.quadraticCurveTo(-18,-126,-6,-126);g.quadraticCurveTo(4,-126,4,-112);g.stroke();el(g,-28,-93,5,4,'#f0487a');
 rr(g,-68,-104,8,14,3,'#4fa03f');rr(g,-66,-110,4,7,1,'#fff');rr(g,24,-94,46,4,2,'#7c4a24');for(let i=0;i<4;i++)rr(g,28+i*10,-113,5,20,2.5,i%2?'#cfe8f7':'#fff');}
function counterT(g){rr(g,-71,-28,150,70,7,SH);rr(g,-75,-35,150,70,7,'#c98a4c');rr(g,-75,-35,150,58,7,'#dfe7ee');for(const x of[-25,25])ln(g,'#8a4f2a',1.6,x,24,x,34);rr(g,-34,-25,58,40,8,'#9aa6b2');rr(g,-30,-21,50,33,6,'#b9d9e8');el(g,-5,-3,4,4,'#6d7984');rr(g,-8,-33,6,24,3,'#6d7984');el(g,-20,-29,4,4,'#f0487a');el(g,-56,-20,7,7,'#4fa03f');el(g,-56,-20,3,3,'#fff');rr(g,32,-26,36,42,4,'#a5662f');for(let i=0;i<4;i++)rr(g,36,-22+i*9.4,28,5,2.5,i%2?'#cfe8f7':'#fff')}
function chairSide(g,x,s){at(g,x,0,0,1,g=>{g.scale(s,1);for(const a of[-17,13])rr(g,a,-34,5,34,2,'#7c4a24');rr(g,-19,-42,40,9,4,'#e07b3f');rr(g,-22,-88,8,54,4,'#a5662f');rr(g,-22,-88,3,54,2,'#c98a4c')})}
function diningF(g){el(g,0,-1,104,14,SHF);for(const x of[-30,30]){rr(g,x-21,-104,42,56,9,'#7c4a24');rr(g,x-17,-100,34,50,7,'#a5662f');for(const k of[-9,0,9])rr(g,x+k-2,-94,4,40,2,'#7c4a24')}chairSide(g,-78,1);chairSide(g,78,-1);
 rr(g,-7,-50,14,48,3,'#7c4a24');rr(g,-30,-8,60,9,4,'#7c4a24');el(g,0,-60,68,14,'#d9ecd4');rr(g,-68,-60,136,14,0,'#fff');for(let i=0;i<8;i++){el(g,-59.5+i*17,-46,8.5,7,i%2?'#fff':'#8fce9a');rr(g,-68+i*17,-58,17,13,0,i%2?'#fff':'#8fce9a')}el(g,0,-60,68,13,'#fffdf5');
 for(const s of[-1,1]){el(g,s*42,-60,15,4.5,'#cfe0ea');el(g,s*42,-61,11,3,'#fff')}el(g,0,-60,19,5,'#5a2f1533');el(g,0,-65,20,10,'#e8a35a');el(g,0,-68,17,7,'#ffcf7a');for(const x of[-8,0,8])ln(g,'#c4622d',2,x-2,-72,x+2,-65)}
function diningT(g){const ch=(x,y,r)=>at(g,x,y,r,1,g=>{rr(g,-17,-13,40,40,9,SH);rr(g,-20,-19,40,40,9,'#a5662f');rr(g,-15,-9,30,26,7,'#e07b3f');rr(g,-20,-22,40,10,5,'#7c4a24')});ch(-32,-50,0);ch(32,-50,0);ch(-77,10,-Math.PI/2);ch(77,10,Math.PI/2);
 rr(g,-62,-32,136,100,20,SH);rr(g,-68,-40,136,100,20,'#8fce9a');rr(g,-62,-34,124,88,16,'#fffdf5');for(const x of[-48,48])rr(g,x-4,-34,8,88,0,'#d9ecd4');rr(g,-62,4,124,8,0,'#d9ecd4');for(const[x,y]of[[-32,-15],[32,-15],[-44,27],[44,27]]){el(g,x,y,14,13,'#b9cfdc');el(g,x,y-1,14,13,'#fff');el(g,x,y-1,8,7.5,'#e6eff4')}el(g,2,13,21,20,SH);el(g,0,10,21,20,'#e8a35a');el(g,0,10,16,15,'#ffcf7a');for(const x of[-7,0,7])ln(g,'#c4622d',2.4,x,0,x,19)}
const jar=(g,x,y,q,c)=>{rr(g,x-8,y-20,16,20,4,'#e6f3f7');rr(g,x-6,y-14,12,12,3,q);rr(g,x-7,y-25,14,6,2,c)};
function pantry(g){for(const y of[-205,-155]){rr(g,-60,y,120,8,3,'#a5662f');rr(g,-60,y,120,3,1.5,'#c98a4c');for(const s of[-1,1])poly(g,'#7c4a24',s*50-3,y+8,s*50+3,y+8,s*50,y+17)}
 [['#d8433c','#7c4a24'],['#ffc93c','#4fa03f'],['#4fa03f','#c23b45'],['#8a4f2a','#2f6fae'],['#e07b3f','#7c4a24']].forEach(([q,c],i)=>jar(g,-46+i*21,-205,q,c));jar(g,-46,-155,'#fff','#f0487a');jar(g,-25,-155,'#7a58c4','#e8a02c');rr(g,-8,-178,24,23,4,'#ffe39a');rr(g,-8,-172,24,9,0,'#f0487a');rr(g,-10,-182,28,6,3,'#c98a4c');for(const[x,q]of[[31,'#4c93cd'],[44,'#fff']]){rr(g,x-7,-170,13,15,[2,2,5,5],q)}}

/* ---------- Phòng ngủ ---------- */
const BED={pink:['#f58fae','#e8658d','#ffd7e2','#fff'],blue:['#6fb1e0','#3f86bd','#d5ebf9','#ffd45e'],green:['#86c98a','#4f9c58','#def2d6','#fff']};
function bedF([q,d,l,m]){return g=>{shade(g,58,10);
 // đầu giường ở xa nên hẹp hơn
 rr(g,-46,-152,92,90,[26,26,4,4],'#8a4f2a');rr(g,-41,-147,82,80,[22,22,3,3],'#b0653a');star(g,0,-124,10,'#ffd45e');
 poly(g,'#fffaf0',-42,-90,42,-90,49,-42,-49,-42);rr(g,-33,-102,66,20,10,'#e6dccb');rr(g,-33,-104,66,19,9,'#fff');rr(g,-26,-101,40,4,2,l);
 g.fillStyle=q;g.beginPath();g.moveTo(-44,-80);g.quadraticCurveTo(0,-88,44,-80);g.lineTo(51,-40);g.lineTo(51,-16);g.lineTo(-51,-16);g.lineTo(-51,-40);g.closePath();g.fill();g.fillStyle=l;g.beginPath();g.moveTo(-44,-81);g.quadraticCurveTo(0,-89,44,-81);g.lineTo(46,-70);g.quadraticCurveTo(0,-78,-46,-70);g.closePath();g.fill();
 for(const[x,y,r]of[[-26,-58,5],[2,-62,5],[29,-57,5],[-12,-49,6],[17,-48,6]])m==='#ffd45e'?star(g,x,y,r+1,m):flower(g,x,y,r,m);
 rr(g,-53,-44,106,40,[10,10,4,4],'#8a4f2a');rr(g,-48,-39,96,30,[7,7,2,2],'#b0653a');rr(g,-53,-44,106,5,3,'#c98a4c');for(const s of[-1,1])rr(g,s*47-5,-8,10,9,2,'#5e2b22');rr(g,-14,-32,28,16,8,d)}}
function bedT([q,d,l,m]){return g=>{rr(g,-45,-86,100,190,10,SH);rr(g,-50,-95,100,190,10,'#8a4f2a');rr(g,-45,-82,90,170,7,'#fffaf0');rr(g,-50,-95,100,17,[12,12,3,3],'#b0653a');rr(g,-50,-95,100,5,3,'#c98a4c');rr(g,-35,-71,72,36,13,'#e0d5c2');rr(g,-36,-74,72,36,13,'#fff');rr(g,-28,-69,40,5,2.5,l);
 rr(g,-48,-30,96,114,[12,12,6,6],d);rr(g,-48,-30,96,110,[12,12,6,6],q);rr(g,-48,-32,96,21,[11,11,4,4],l);for(let y=6,i=0;y<74;y+=20,i++)for(let x=-34+(i%2)*17;x<40;x+=34)m==='#ffd45e'?star(g,x,y,7,m):flower(g,x,y,7,m);rr(g,-50,82,100,13,[3,3,8,8],'#b0653a');rr(g,-50,82,100,4,2,'#c98a4c')}}
function nightF(g,t,o){shade(g,30,7);for(const s of[-1,1])rr(g,s*18-3,-8,6,8,1,'#5e3219');rr(g,-24,-52,48,46,5,'#a5662f');for(const y of[-44,-25]){rr(g,-19,y,38,16,3,'#c98a4c');el(g,0,y+8,2.8,2.8,'#ffc93c')}rr(g,-27,-56,54,7,3,'#8a4f2a');glow(g,-3,-80,52,o);rr(g,-6,-68,6,13,2,'#fff');rr(g,-11,-59,16,4,2,'#fff');poly(g,o.night>.4?'#fff3c0':'#f9b9cd',-12,-90,6,-90,15,-66,-21,-66);poly(g,'#ffffff66',-10,-90,-5,-90,-9,-66,-16,-66);rr(g,8,-66,16,10,[2,2,4,4],'#4c93cd')}
function nightT(g,t,o){rr(g,-21,-16,50,45,7,SH);rr(g,-25,-22.5,50,45,7,'#8a4f2a');rr(g,-22,-20,44,34,5,'#c98a4c');el(g,0,18,2.6,2.6,'#ffc93c');glow(g,-6,-4,46,o);el(g,-6,-4,14,14,'#e8658d');el(g,-6,-4,12,12,o.night>.4?'#fff3c0':'#f9b9cd');el(g,-6,-4,5,5,'#fff');el(g,14,4,5,5,'#4c93cd');el(g,14,4,3,3,'#7c4a24')}
function wardrobe(g){shade(g,66,10);for(const s of[-1,1])rr(g,s*48-6,-9,12,9,2,'#5e3219');rr(g,-60,-200,120,194,8,'#8a4f2a');rr(g,-65,-208,130,14,6,'#a5662f');rr(g,-65,-208,130,5,3,'#c98a4c');for(const s of[-1,1]){rr(g,s*28.5-26,-188,52,132,5,'#c98a4c');rr(g,s*28.5-20,-181,40,118,[20,20,3,3],s<0?'#e8b06a':'#cfe8f7');el(g,s*7,-116,3.6,3.6,'#ffc93c')}
 poly(g,'#ffffff99',18,-160,28,-168,40,-96,28,-80);at(g,-28.5,-122,0,1,g=>{ring(g,0,0,9,11,5,'#c4622d');rr(g,-6,7,12,8,0,'#e8b06a')});rr(g,-54,-50,108,38,4,'#c98a4c');rr(g,-14,-34,28,6,3,'#ffc93c')}

/* ---------- Phòng trà ---------- */
const cushF=(g,x,y,q,d)=>{el(g,x,y,31,8,SHF);rr(g,x-29,y-15,58,16,8,d);el(g,x,y-14,28,7,q);el(g,x,y-14,3,1.6,d)};
const cushT=(g,x,y,q,d)=>{rr(g,x-19,y-17,44,44,13,SH);rr(g,x-22,y-22,44,44,13,d);rr(g,x-19,y-20,38,38,11,q);for(const s of[-1,1]){ln(g,d,1.6,x,y,x+s*13,y-14);ln(g,d,1.6,x,y,x+s*13,y+12)}el(g,x,y-1,3,3,d)};
function teaF(g,t,o){cushF(g,-60,-10,'#d8637a','#b0455c');cushF(g,60,-10,'#6f9fd0','#4b78a8');shade(g,50,9);for(const s of[-1,1])rr(g,s*36-5,-28,10,28,2,'#5e3219');rr(g,-46,-34,92,9,4,'#7c4a24');el(g,0,-35,48,9,'#8a4f2a');el(g,0,-36,46,8,'#b0743a');rr(g,-26,-40,52,5,2.5,'#5e3219');
 ring(g,-15,-50,7,7,3,'#3b7a63');el(g,0,-49,15,11,'#58a58a');poly(g,'#58a58a',11,-50,25,-60,22,-52,13,-43);rr(g,-7,-61,14,4,2,'#3b7a63');el(g,0,-63,3,3,'#ffc93c');el(g,-3,-52,4,3,'#ffffff66');for(const x of[-34,32]){rr(g,x-6,-46,12,9,[1,1,5,5],'#fff');rr(g,x-6,-46,12,3,1,'#b7cf7a')}
 for(let i=0;i<2;i++){const u=((o.calm?.4:t*.3)+i/2)%1;g.save();g.globalAlpha*=Math.sin(u*Math.PI)*.7;el(g,24+Math.sin(u*6)*4,-62-u*28,3+u*4,4+u*5,'#fff');g.restore()}}
function teaT(g){cushT(g,-53,-2,'#d8637a','#b0455c');cushT(g,53,-2,'#6f9fd0','#4b78a8');cushT(g,0,38,'#e8b23c','#b98222');cushT(g,0,-38,'#86b978','#5b8f50');rr(g,-32,-22,74,54,12,SH);rr(g,-37,-29,74,54,12,'#7c4a24');rr(g,-34,-27,68,48,10,'#b0743a');for(const y of[-12,4])ln(g,'#9a6230',1.6,-32,y,32,y);rr(g,-19,-17,38,27,6,'#5e3219');el(g,-2,-4,11,11,'#3b7a63');el(g,-2,-4,9,9,'#58a58a');el(g,-2,-4,3,3,'#ffc93c');poly(g,'#58a58a',6,-8,18,-11,17,-6,7,-1);ln(g,'#3b7a63',3.4,-12,-4,-18,-4);for(const[x,y]of[[-27,-4],[27,1],[0,17],[9,-22]]){el(g,x,y,5,5,'#fff');el(g,x,y,3.4,3.4,'#b7cf7a')}}
const pot=(g,x,y,q,s=1)=>at(g,x,y,0,s,g=>{ring(g,-10,-9,5,5,2.5,q);el(g,0,-9,11,9,q);poly(g,q,8,-10,18,-17,16,-11,9,-4);rr(g,-5,-19,10,3,1.5,'#5e3219')});
const cup=(g,x,y,q)=>rr(g,x-6,y-10,12,10,[1,1,5,5],q);
function teacab(g){shade(g,60,9);rr(g,-55,-170,110,167,6,'#6d3c20');rr(g,-60,-176,120,11,4,'#8a4f2a');rr(g,-60,-176,120,4,2,'#b0743a');rr(g,-48,-160,96,98,3,'#4a2714');for(const y of[-128,-94,-62])rr(g,-48,y,96,5,1,'#a5662f');
 pot(g,-26,-128,'#58a58a');cup(g,4,-128,'#fff');cup(g,20,-128,'#fff');cup(g,36,-128,'#fff');for(const[x,q]of[[-34,'#c23b45'],[-14,'#2f6fae'],[6,'#e8b23c']]){rr(g,x-8,-116,16,22,3,q);rr(g,x-6,-109,12,9,1,'#fff6e0')}pot(g,32,-94,'#e07b3f',.9);cup(g,-36,-62,'#cfe8f7');cup(g,-20,-62,'#cfe8f7');pot(g,4,-62,'#7a58c4',.95);rr(g,24,-84,18,22,3,'#8fce9a');
 for(const s of[-1,1])for(const y of[-53,-29]){rr(g,s*24-22,y,44,20,3,'#a5662f');el(g,s*24,y+10,3,3,'#ffc93c')}for(const s of[-1,1])rr(g,s*48-5,-5,10,6,2,'#3a1d12')}
function bonsai(g){shade(g,36,7);for(const s of[-1,1])rr(g,s*24-3,-44,6,44,1,'#5e3219');rr(g,-33,-49,66,8,3,'#7c4a24');rr(g,-33,-49,66,3,1.5,'#a5662f');rr(g,-26,-18,52,4,1,'#7c4a24');poly(g,'#2f6fae',-27,-63,27,-63,21,-49,-21,-49);rr(g,-30,-66,60,6,3,'#4c93cd');el(g,0,-66,24,4,'#5b8f50');
 g.strokeStyle='#7c4a24';g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(-4,-66);g.quadraticCurveTo(-18,-84,2,-94);g.quadraticCurveTo(14,-102,4,-118);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(-6,-86);g.lineTo(-24,-96);g.moveTo(6,-98);g.lineTo(24,-102);g.stroke();
 for(const[x,y,a,b]of[[-26,-101,20,10],[27,-107,19,10],[2,-126,24,13]]){el(g,x,y+3,a,b,'#2f6e3a');el(g,x,y,a,b,'#4c9b57');el(g,x-a*.3,y-b*.35,a*.45,b*.4,'#7cc27a')}}

/* ---------- Phòng đọc sách ---------- */
function books(g,x,y,w,s){let i=s;const e=x+w;while(x<e-7){const k=(i*7+3)%5,b=6+k%3*2,h=24+(i*5)%4*3;if(i%9===4&&x<e-20){at(g,x+9,y,-.28,1,g=>rr(g,-4,-28,8,28,1.5,BOOKS[i%7]));x+=19}else{rr(g,x,y-h,b,h,1.5,BOOKS[(i*3)%7]);rr(g,x,y-h+5,b,2.5,0,'#fff6e0aa');x+=b+1}i++}}
function bookcase(g){shade(g,72,10);rr(g,-65,-212,130,212,6,'#8a4f2a');rr(g,-57,-204,114,190,3,'#4a2714');rr(g,-69,-218,138,11,4,'#a5662f');rr(g,-69,-218,138,4,2,'#c98a4c');[-164,-122,-80,-38].forEach((y,i)=>{if(i===1){books(g,-55,y,62,11);el(g,31,y-15,13,13,'#4c93cd');el(g,28,y-18,5,4,'#7cc27a');el(g,36,y-11,4,5,'#7cc27a');rr(g,24,y-3,14,3,1,'#ffc93c')}else if(i===3){books(g,-20,y,76,29);rr(g,-54,y-9,30,9,2,'#d8433c');rr(g,-51,y-17,26,8,2,'#4fa03f');rr(g,-53,y-24,24,7,2,'#ffc93c')}else books(g,-55,y,111,i*13+2);rr(g,-57,y,114,6,1,'#a5662f')});rr(g,-57,-32,114,20,2,'#a5662f');for(const s of[-1,1]){rr(g,s*28-25,-29,50,15,3,'#c98a4c');el(g,s*28,-21,2.6,2.6,'#ffc93c')}rr(g,-65,-8,130,8,2,'#6d3c20')}
function readF(g){const d='#9c3b4e',q='#c8596c';shade(g,62,12);for(const s of[-1,1])rr(g,s*36-4,-12,8,12,2,'#5e2b22');rr(g,-44,-128,88,112,[34,34,8,8],d);rr(g,-36,-120,72,86,[28,28,8,8],q);for(const[x,y]of[[-15,-98],[15,-98],[0,-82]])el(g,x,y,3,3,d);for(const s of[-1,1]){rr(g,s*41-10,-108,20,56,10,d);rr(g,s*42-13,-66,26,56,12,d);rr(g,s*42-9,-63,14,6,3,'#ffffff30')}rr(g,-32,-50,64,26,10,q);rr(g,-26,-47,52,5,2.5,'#ffffff40');rr(g,-34,-25,68,14,5,d);
 at(g,2,-50,-.08,1,g=>{poly(g,'#2f6fae',-19,2,0,5,19,2,19,-9,0,-5,-19,-9);poly(g,'#fffdf5',-17,-1,0,3,0,-9,-17,-13);poly(g,'#f3ead6',17,-1,0,3,0,-9,17,-13)});rr(g,24,-66,28,34,[8,8,3,3],'#ffe0a3');for(const y of[-58,-48,-38])rr(g,24,y,28,3,0,'#e8a35a')}
function readT(g){const d='#9c3b4e',q='#c8596c';rr(g,-49,-40,106,92,26,SH);rr(g,-53,-48,106,92,26,d);rr(g,-43,-44,86,24,12,q);rr(g,-29,-18,58,56,11,q);rr(g,-22,-12,44,6,3,'#ffffff38');rr(g,27,-20,25,44,8,'#ffe0a3');for(const y of[-12,0,12])rr(g,27,y,25,4,0,'#e8a35a');at(g,-1,14,-.15,1,g=>{rr(g,-18,-13,36,25,3,'#2f6fae');rr(g,-16,-11,16,21,2,'#fffdf5');rr(g,0,-11,16,21,2,'#f3ead6');for(const y of[-6,-1,4])for(const x of[-13,3])ln(g,'#c9b48f',1.4,x,y,x+10,y)})}
function deskF(g,t,o){shade(g,76,9);rr(g,-68,-68,40,68,4,'#8a4f2a');for(const y of[-62,-41,-20]){rr(g,-64,y,32,18,3,'#c98a4c');el(g,-48,y+9,2.8,2.8,'#ffc93c')}rr(g,56,-68,9,68,2,'#8a4f2a');rr(g,-28,-68,86,18,3,'#7c4a24');rr(g,-72,-76,144,11,4,'#a5662f');rr(g,-72,-76,144,4,2,'#c98a4c');
 rr(g,-6,-34,40,8,4,'#4b78a8');rr(g,-2,-27,5,27,1,'#5e3219');rr(g,25,-27,5,27,1,'#5e3219');rr(g,-6,-36,40,5,2.5,'#6f9fd0');
 poly(g,'#fffdf5',-22,-78,2,-74,2,-83,-22,-88);poly(g,'#f3ead6',26,-78,2,-74,2,-83,26,-88);rr(g,-58,-84,26,8,2,'#d8433c');rr(g,-56,-91,24,7,2,'#4fa03f');rr(g,-57,-97,22,6,2,'#ffc93c');glow(g,48,-96,56,o);g.lineCap='round';ln(g,'#3b7a63',4,56,-78,60,-98,46,-114);poly(g,'#58a58a',30,-106,40,-122,56,-114,50,-98);el(g,39,-101,8,4,o.night>.4?'#fff3c0':'#ffe39a');rr(g,46,-80,20,5,2.5,'#3b7a63')}
function deskT(g,t,o){at(g,8,30,0,1,g=>{rr(g,-19,-13,42,34,12,SH);rr(g,-21,-17,42,34,12,'#4b78a8');rr(g,-17,-15,34,28,9,'#6f9fd0')});rr(g,-66,-28,140,58,8,SH);rr(g,-70,-35,140,58,8,'#8a4f2a');rr(g,-67,-33,134,51,6,'#c98a4c');ln(g,'#b0743a',1.8,-64,-14,64,-14);ln(g,'#b0743a',1.8,-64,3,64,3);rr(g,-13,-20,42,30,3,'#2f6fae');rr(g,-11,-18,19,26,2,'#fffdf5');rr(g,8,-18,19,26,2,'#f3ead6');for(const y of[-12,-6,0])for(const x of[-8,11])ln(g,'#c9b48f',1.5,x,y,x+13,y);
 at(g,-44,-9,.12,1,g=>{rr(g,-15,-13,30,24,2,'#d8433c');rr(g,-12,-15,27,22,2,'#4fa03f');rr(g,-12,-15,24,18,2,'#ffc93c')});glow(g,50,-14,50,o);el(g,56,-24,7,7,'#3b7a63');ln(g,'#3b7a63',4,56,-24,48,-12);el(g,47,-10,10,10,'#58a58a');el(g,47,-10,5,5,o.night>.4?'#fff3c0':'#8fd0b8')}

/* ---------- Phòng board game ---------- */
const TILE=['#e07b3f','#4fa03f','#ffc93c','#8fce9a','#4c93cd','#c98a4c','#f29aa8'];
/** Bàn cờ lục giác. */
function hexes(g,r){let i=0;for(const[x,y]of[[0,0],[1,0],[.5,.87],[-.5,.87],[-1,0],[-.5,-.87],[.5,-.87]]){g.fillStyle=TILE[i++];g.beginPath();for(let k=0;k<6;k++){const a=k*TAU/6+TAU/12,X=x*r*1.8+Math.cos(a)*r,Y=y*r*1.8+Math.sin(a)*r;k?g.lineTo(X,Y):g.moveTo(X,Y)}g.fill()}}
const pawn=(g,x,y,q)=>{el(g,x,y,4.5,2.4,q);poly(g,q,x-3.5,y,x+3.5,y,x+1.5,y-9,x-1.5,y-9);el(g,x,y-11,3.4,3.4,q)};
const die=(g,x,y,s,r)=>at(g,x,y,r,1,g=>{rr(g,-s/2,-s/2,s,s,s*.22,'#fff');for(const[a,b]of[[-1,-1],[0,0],[1,1]])el(g,a*s*.24,b*s*.24,s*.09,s*.09,'#d8433c')});
const stoolF=(g,x,q)=>{el(g,x,1,22,5,SHF);for(const s of[-1,1])poly(g,'#7c4a24',x+s*8-3,-38,x+s*8+3,-38,x+s*15+3,0,x+s*15-3,0);rr(g,x-20,-46,40,10,5,q)};
function gameF(g){stoolF(g,-62,'#d8433c');stoolF(g,62,'#4c93cd');shade(g,44,10);poly(g,'#7c4a24',-9,-60,9,-60,14,-8,-14,-8);rr(g,-30,-9,60,10,5,'#5e3219');el(g,0,-60,63,19,'#7c4a24');el(g,0,-66,63,19,'#a5662f');el(g,0,-67,57,16,'#2f7d5a');
 g.save();g.translate(0,-68);g.scale(1,.32);el(g,0,0,38,38,'#cfe8f7');hexes(g,11);g.restore();pawn(g,-13,-66,'#d8433c');pawn(g,9,-71,'#7a58c4');pawn(g,17,-62,'#26202c');die(g,45,-70,8,.2);die(g,37,-60,8,-.2);for(let i=0;i<3;i++)poly(g,i%2?'#fff':'#ffe39a',-52+i*4,-66+i*2,-44+i*4,-69+i*2,-39+i*4,-64+i*2,-47+i*4,-61+i*2)}
function gameT(g){for(const[x,y,q,d]of[[-58,0,'#d8433c','#a52f2a'],[58,0,'#4c93cd','#2f6fae'],[0,-49,'#4fa03f','#37752c'],[0,49,'#ffc93c','#d59a1c']]){el(g,x+3,y+5,18,17,SH);el(g,x,y,17,16,d);el(g,x,y-1,14,13,q)}el(g,4,7,52,49,SH);el(g,0,0,52,49,'#7c4a24');el(g,0,-1,49,46,'#a5662f');el(g,0,-1,43,40,'#2f7d5a');el(g,0,-1,27,27,'#cfe8f7');at(g,0,-1,0,1,g=>hexes(g,8.4));for(const[x,y,q]of[[-9,-6,'#d8433c'],[8,6,'#7a58c4'],[12,-9,'#26202c']]){el(g,x+1,y+1.5,3.6,3.6,SH);el(g,x,y,3.4,3.4,q);el(g,x-.8,y-.8,1.2,1.2,'#ffffffaa')}die(g,33,8,8,.3);die(g,29,18,8,-.2);for(let i=0;i<3;i++)at(g,-34+i*2,10,-.4+i*.35,1,g=>{rr(g,-4,-7,8,13,1.5,'#fff');rr(g,-2.6,-5.5,5.2,10,1,i%2?'#f0487a':'#4c93cd')})}
function gameshelf(g){shade(g,66,9);rr(g,-60,-190,120,190,6,'#3f7f8f');rr(g,-53,-183,106,172,3,'#24505c');rr(g,-64,-195,128,10,4,'#5fa7b8');const B=(x,y,w,h,q,s)=>{rr(g,x,y-h,w,h,2,q);rr(g,x,y-h,w,3,1,'#ffffff55');s&&text(g,s,x+w/2,y-h/2+1,Math.min(h*.72,13),'#fff')};
 const Y=[-142,-99,-56,-12];B(-49,-142,50,14,'#d8433c','CARO');B(-46,-156,44,12,'#2f97cf');B(-48,-168,40,9,'#ffc93c');die(g,20,-151,17,.12);die(g,38,-150,15,-.2);
 for(const[i,q]of['#7a58c4','#e07b3f','#4fa03f','#f0487a'].entries())B(-50+i*14,-99,12,34-i%2*4,q);at(g,28,-99,0,1.9,g=>pawn(g,-5,-1,'#ffc93c'));at(g,40,-99,0,1.9,g=>pawn(g,0,-1,'#f0487a'));
 B(-18,-56,66,15,'#4fa03f','CỜ NGỰA');B(-14,-71,56,12,'#e8b23c');for(let i=0;i<4;i++)rr(g,-47+i*6,-86,5,30,1,i%2?'#fff':'#d8433c');B(-49,-12,58,16,'#2f6fae','★ ★ ★');B(-45,-28,48,11,'#f29aa8');B(16,-12,34,30,'#c23b45','?');for(const y of Y)rr(g,-53,y,106,5,1,'#5fa7b8');rr(g,-60,-8,120,8,2,'#2f6472')}
function dart(g,t,o){rr(g,-37,-264,80,80,10,SH);rr(g,-40,-268,80,80,10,'#7c4a24');rr(g,-37,-265,74,74,8,'#a5662f');const y=-228;el(g,0,y,34,34,'#26202c');for(let i=0;i<20;i++){g.fillStyle=i%2?'#f3e3c4':'#3a3540';g.beginPath();g.moveTo(0,y);g.arc(0,y,29,i*TAU/20,(i+1)*TAU/20);g.fill()}for(const r of[28,17]){g.lineWidth=3;for(let i=0;i<20;i++){g.strokeStyle=i%2?'#d8433c':'#4fa03f';g.beginPath();g.arc(0,y,r,i*TAU/20,(i+1)*TAU/20);g.stroke()}}el(g,0,y,6,6,'#4fa03f');el(g,0,y,3,3,'#d8433c');
 for(const[x,Y,q]of[[2,y-1,'#ffc93c'],[-14,y+10,'#4c93cd'],[13,y-14,'#f0487a']]){ln(g,'#dfe7ee',2.4,x,Y,x+7,Y+8);poly(g,q,x+5,Y+5,x+15,Y+9,x+15,Y+17,x+9,Y+15)}}

/* ---------- Đồ nghe nhạc ---------- */
const notes=(g,y,t,o,w=40)=>{if(!o.song||o.calm)return;for(let i=0;i<2;i++){const q=(t*.4+i/2)%1;g.save();g.globalAlpha*=Math.sin(q*Math.PI);text(g,i?'♪':'♫',Math.sin(q*5+i*2)*12+(i-.5)*w,y-q*42,26,i?'#1b8fc4':'#f0487a');g.restore()}};
function pianoF(g,t,o){shade(g,82,11);rr(g,-75,-132,150,128,6,'#4a2030');rr(g,-79,-138,158,12,4,'#6b3146');rr(g,-79,-138,158,4,2,'#96506a');rr(g,-67,-120,134,40,4,'#5c2a3c');rr(g,-28,-117,27,30,2,'#fffdf5');rr(g,1,-117,27,30,2,'#f3ead6');for(const x of[-24,5])for(const y of[-110,-103,-96])ln(g,'#7c6f7a',1.4,x,y,x+19,y);rr(g,-32,-88,64,4,2,'#ffc93c');
 rr(g,-78,-76,156,22,4,'#6b3146');for(let i=0;i<20;i++){const p=o.song&&!o.calm&&(Math.floor(t*6)*7+i*3)%11===0?2:0;rr(g,-69+i*6.9,-73+p,6.1,14,1,'#fff')}for(let i=0;i<19;i++)if(![2,6].includes(i%7))rr(g,-65+i*6.9,-73,4,8,1,'#26202c');for(const s of[-1,1])rr(g,s*71-5,-55,10,55,2,'#6b3146');rr(g,-62,-46,124,36,3,'#5c2a3c');for(const x of[-8,2])rr(g,x,-10,6,6,2,'#ffc93c');
 for(const s of[-1,1])rr(g,s*22-3,-22,6,24,1,'#3d1712');rr(g,-30,-32,60,12,5,'#c23b45');rr(g,-26,-31,52,4,2,'#ffffff44');rr(g,52,-150,8,12,1,'#fff');rr(g,46,-141,20,4,2,'#ffc93c');at(g,-52,-138,0,.42,vaseF);notes(g,-150,t,o,80)}
function pianoT(g,t,o){rr(g,-71,-28,150,62,7,SH);rr(g,-75,-35,150,60,7,'#4a2030');rr(g,-75,-35,150,32,6,'#6b3146');rr(g,-70,-32,140,5,2.5,'#96506a');rr(g,-23,-20,46,15,2,'#fffdf5');ln(g,'#c9b48f',1.6,0,-20,0,-5);for(const x of[-19,4])for(const y of[-15,-11])ln(g,'#7c6f7a',1.3,x,y,x+15,y);for(let i=0;i<20;i++)rr(g,-69+i*6.9,1,6.1,19,1,'#fff');for(let i=0;i<19;i++)if(![2,6].includes(i%7))rr(g,-65+i*6.9,1,4,11,1,'#26202c');rr(g,-27,29,60,26,8,SH);rr(g,-30,26,60,26,8,'#8f2832');rr(g,-27,27,54,21,6,'#c23b45');at(g,-52,-19,0,.5,vaseT);notes(g,-30,t,o,80)}
function guitar(g){shade(g,26,6);ln(g,'#3a3540',4,-20,0,-6,-42);ln(g,'#3a3540',4,20,0,6,-42);at(g,0,-34,.1,1,g=>{g.lineCap='butt';el(g,0,0,28,25,'#8a4a28');el(g,0,-30,20,18,'#8a4a28');rr(g,-15,-28,30,18,4,'#8a4a28');el(g,0,0,25,22,'#e8a35a');el(g,0,-30,17,15,'#e8a35a');rr(g,-14,-28,28,18,2,'#e8a35a');el(g,0,-18,9,9,'#5e3219');ring(g,0,-18,11,11,1.6,'#fff1d2');rr(g,-4.5,-100,9,78,1,'#5e3219');for(let y=-94;y<-28;y+=10)ln(g,'#c9d2da',1.2,-4.5,y,4.5,y);rr(g,-8,-122,16,24,4,'#3a1d12');for(const y of[-116,-107])for(const s of[-1,1])el(g,s*10,y,3,2.4,'#ffc93c');for(const x of[-2.4,0,2.4])ln(g,'#fff6e0',.8,x,-118,x,6);rr(g,-11,5,22,5,2,'#5e3219')});rr(g,-22,-14,44,5,2.5,'#3a3540')}
function speaker(g,t,o){shade(g,34,8);const b=o.song&&!o.calm?Math.abs(Math.sin(t*6)):0;g.scale(1+b*.03,1-b*.035);rr(g,-30,-128,60,126,8,'#3a2a44');rr(g,-26,-124,52,118,6,'#54406a');for(const s of[-1,1])rr(g,s*20-5,-3,10,4,1,'#26202c');const cone=(y,r)=>{el(g,0,y,r,r,'#c9d2da');el(g,0,y,r-3,r-3,'#26202c');const k=(r-7)*(1+b*.14);el(g,0,y,k,k,'#6d5a80');el(g,0,y,k*.42,k*.42,'#f0487a')};cone(-98,15);cone(-44,24);rr(g,-12,-77,24,5,2.5,o.song?'#ffd45e':'#7f6d90');notes(g,-132,t,o)}

/* ---------- Phòng xem phim ---------- */
function screen(g,t,o){const T=o.calm?2:t,x0=-150,y0=-291,w=300,h=150;rr(g,-160,-309,320,13,5,'#3a3540');rr(g,-160,-309,320,4,2,'#6d6478');rr(g,-156,-298,312,163,3,'#26202c');g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();
 // phim: hai bé ngựa đồ chơi chạy trên đồi lúc hoàng hôn
 rr(g,x0,y0,w,h,0,'#ffb27a');rr(g,x0,y0,w,58,0,'#f78fa0');el(g,62,-206,33,33,'#fff0b0');for(let i=0;i<3;i++){const x=((i*130-T*9)%390+390)%390-190;el(g,x,-262+i*13,30,8,'#ffffffb0');el(g,x+14,-268+i*13,17,9,'#ffffffb0')}
 for(let i=0;i<4;i++)el(g,((i*120-T*16)%480+480)%480-240,-168,86,36,'#c4688a');for(let i=0;i<4;i++)el(g,((i*130-T*36)%520+520)%520-260,-146,96,30,'#7c4a78');rr(g,x0,-160,w,24,0,'#4f9c58');for(let i=0;i<9;i++)rr(g,((i*40-T*80)%360+360)%360-180,-170,5,18,1,'#fff');rr(g,x0,-165,w,4,0,'#fff');
 for(const[x,q,m,p]of[[-26,'#8a4f2a','#3a1d12',0],[-82,'#fff1d2','#f0487a',2]]){const b=Math.sin(T*9+p),y=-172-Math.abs(b)*5;for(const[a,s]of[[-13,1],[-8,-1],[9,1],[14,-1]])ln(g,q,5,x+a,y+6,x+a+b*s*8,y+23);el(g,x,y,20,10,q);poly(g,q,x+10,y-2,x+22,y-24,x+31,y-20,x+20,y+6);el(g,x+30,y-21,10,6,q);poly(g,q,x+22,y-24,x+25,y-34,x+28,y-25);ln(g,m,5,x+12,y-8,x+22,y-25);ln(g,m,5,x-18,y-3,x-31,y+3+b*3)}
 rr(g,x0,y0,w,9,0,'#26202c');rr(g,x0,-150,w,9,0,'#26202c');g.restore();for(const s of[-1,1])el(g,s*160,-302.5,6,8,'#ffc93c')}
function screenT(g,t,o){g.scale(.62,.62);g.translate(0,30);screen(g,t,o)}
function projF(g,t,o){shade(g,28,7);for(const s of[-1,1])ln(g,'#3a3540',5,s*22,0,s*4,-62);ln(g,'#26202c',5,0,0,0,-62);rr(g,-22,-66,44,6,3,'#7c4a24');rr(g,-26,-96,52,30,7,'#dfe7ee');rr(g,-26,-76,52,10,[0,0,7,7],'#b3bfca');for(const s of[-1,1]){const x=s*13;at(g,x,-108,o.calm?0:t*1.5,1,g=>{el(g,0,0,13,13,'#7f8d9a');for(let i=0;i<3;i++)el(g,Math.cos(i*TAU/3)*6.5,Math.sin(i*TAU/3)*6.5,3.4,3.4,'#3a3540');el(g,0,0,2,2,'#ffc93c')})}el(g,0,-81,12,12,'#6d7984');el(g,0,-81,9,9,'#26202c');el(g,0,-81,6,6,o.calm||Math.sin(t*7)>-.6?'#fff3c0':'#ffe39a');el(g,20,-90,2.4,2.4,'#4fa03f')}
function projT(g,t,o){el(g,3,5,24,23,SH);el(g,0,0,24,23,'#7c4a24');el(g,0,-1,21,20,'#a5662f');rr(g,-6,-25,12,12,3,'#3a3540');rr(g,-4,-25,8,4,2,'#fff3c0');rr(g,-16,-16,32,31,6,'#b3bfca');rr(g,-16,-16,32,27,6,'#dfe7ee');for(const s of[-1,1])at(g,s*7.5,-2,o.calm?0:t*1.5,1,g=>{el(g,0,0,7,7,'#3a3540');for(let i=0;i<3;i++)el(g,Math.cos(i*TAU/3)*3.6,Math.sin(i*TAU/3)*3.6,1.7,1.7,'#c9d2da')})}
function popcorn(g,t,o){shade(g,40,9);for(const s of[-1,1]){el(g,s*24,-12,12,12,'#7c3b2c');el(g,s*24,-12,8,8,'#ffc93c');el(g,s*24,-12,3,3,'#7c3b2c')}rr(g,-34,-70,68,52,4,'#d8433c');for(let i=0;i<3;i++)rr(g,-24+i*20,-70,9,52,0,'#fff6e0');rr(g,-26,-58,52,24,5,'#ffc93c');text(g,'BẮP',0,-45,17,'#a52f2a');rr(g,-37,-74,74,7,3,'#ffc93c');
 rr(g,-32,-134,64,60,0,'#e3f4fa');for(const[x,y]of[[-22,-82],[-9,-86],[5,-84],[18,-86],[26,-80],[-27,-77],[-15,-78],[-2,-78],[11,-78],[-15,-92],[0,-93],[12,-92]]){el(g,x,y,7,6,'#fff2c4');el(g,x+2,y-2,3.4,3,'#fff')}if(!o.calm)for(let i=0;i<4;i++){const u=(t*.9+i/4)%1;el(g,-14+i*9+u*5,-94-Math.sin(u*Math.PI)*20,4.5,4,'#fff2c4')}rr(g,-9,-134,18,11,[0,0,5,5],'#9aa6b2');poly(g,'#ffffff77',-27,-132,-18,-132,-27,-90);for(const s of[-1,1])rr(g,s*32-2.5,-134,5,62,1,'#c23b45');
 rr(g,-38,-140,76,8,3,'#ffc93c');poly(g,'#d8433c',-38,-140,38,-140,24,-162,-24,-162);poly(g,'#fff6e0',-20,-140,-7,-140,-4,-162,-13,-162);poly(g,'#fff6e0',20,-140,7,-140,4,-162,13,-162);el(g,0,-164,6,5,'#ffc93c')}
function cineF(g){const q='#c8394a',d='#8f2333';shade(g,104,13);for(const s of[-1,1])rr(g,s*76-6,-10,12,10,2,'#3d1712');for(const s of[-1,1]){rr(g,s*41-39,-112,78,86,[24,24,8,8],d);rr(g,s*41-33,-106,66,66,[20,20,8,8],q);for(const y of[-88,-72])ln(g,d,2.4,s*41-24,y,s*41+24,y)}rr(g,-82,-28,164,18,6,d);for(const s of[-1,1]){rr(g,s*41-33,-52,66,30,10,q);rr(g,s*41-26,-49,52,5,2.5,'#ffffff40')}for(const x of[-84,0,84]){rr(g,x-12,-64,24,56,9,d);rr(g,x-9,-62,18,6,3,'#ffffff2a')}
 rr(g,-7,-78,14,16,[2,2,4,4],'#fff');rr(g,-7,-73,14,5,0,'#4c93cd');ln(g,'#f0487a',2,2,-78,5,-88);poly(g,'#fff6e0',74,-84,94,-84,91,-64,77,-64);for(const x of[78,86])poly(g,'#d8433c',x,-84,x+4,-84,x+3.4,-64,x+.6,-64);for(const[x,y]of[[77,-86],[84,-89],[91,-86]])el(g,x,y,5,4.5,'#fff2c4')}
function cineT(g){const q='#c8394a',d='#8f2333';rr(g,-91,-39,190,94,20,SH);rr(g,-95,-47,190,94,20,d);for(const s of[-1,1]){rr(g,s*41-32,-42,64,24,10,q);rr(g,s*41-30,-16,60,58,10,q);rr(g,s*41-23,-10,46,6,3,'#ffffff38');ln(g,d,2.4,s*41-22,16,s*41+22,16)}el(g,0,2,8,8,'#5e1722');el(g,0,2,6.5,6.5,'#fff');el(g,0,2,4,4,'#7c3b2c');rr(g,75,-6,17,17,3,'#d8433c');rr(g,77,-4,13,13,2,'#fff6e0');for(const[x,y]of[[80,0],[87,1],[82,6],[87,7]])el(g,x,y,3.6,3.4,'#fff2c4')}

/* ---------- Phòng tắm ---------- */
const duck=(g,x,y,s=1)=>at(g,x,y,0,s,g=>{el(g,0,0,12,8,'#ffc93c');poly(g,'#ffc93c',-10,-3,-17,-9,-8,-7);el(g,7,-10,7,7,'#ffd45e');poly(g,'#ff8a2b',12,-11,20,-9,12,-6);el(g,9,-12,1.5,1.7,'#26202c')});
const suds=(g,L)=>{for(const[x,y,r]of L)el(g,x,y+2,r,r*.8,'#cfe6f2');for(const[x,y,r]of L)el(g,x,y,r,r*.8,'#fff')};
/** Bong bóng xà phòng bay lên từ (x,y), rộng w, cao h. */
const pop=(g,x,y,w,h,t,o)=>{for(let i=0;i<5;i++){const u=((o.calm?.35:t*.22)+i/5)%1,r=3+i%3*1.600;g.save();g.globalAlpha*=Math.sin(u*Math.PI);el(g,x+Math.sin(u*5+i*2)*8+(i/4-.5)*w,y-u*h,r,r,'#d6f1fbaa');ring(g,x+Math.sin(u*5+i*2)*8+(i/4-.5)*w,y-u*h,r,r,1.300,'#8cc9e4');g.restore()}};
function bathF(g,t,o){shade(g,88,12);for(const s of[-1,1]){rr(g,s*56-8,-14,16,14,5,'#d99a1c');rr(g,s*56-8,-14,16,5,2.500,'#ffc93c')}
 const body=(k,q)=>{g.fillStyle=q;g.beginPath();g.moveTo(-82+k,-70);g.bezierCurveTo(-78+k,-16,-62+k,-10,-40,-10);g.lineTo(40,-10);g.bezierCurveTo(62-k,-10,78-k,-16,82-k,-70);g.closePath();g.fill()};body(0,'#c7dae5');body(5,'#fff');g.save();body(5,'#fff');g.clip();rr(g,-90,-44,180,9,0,'#f9b9cd');rr(g,-90,-20,180,12,0,'#e6eff4');g.restore();
 suds(g,[[-58,-78,13],[-38,-84,16],[-14,-81,14],[8,-86,16],[56,-79,12]]);duck(g,34,-83,1.100);rr(g,-88,-76,176,13,6.500,'#dbe7ee');rr(g,-88,-76,176,7,3.500,'#fff');
 g.lineCap='round';g.strokeStyle='#aab8c4';g.lineWidth=7;g.beginPath();g.moveTo(76,-76);g.lineTo(76,-108);g.quadraticCurveTo(76,-120,64,-120);g.quadraticCurveTo(54,-120,54,-108);g.stroke();el(g,76,-100,7,5,'#f0487a');pop(g,-14,-92,90,62,t,o)}
function bathT(g,t,o){rr(g,-80,-38,170,94,44,SH);rr(g,-85,-46,170,94,44,'#c7dae5');rr(g,-83,-46,166,90,43,'#fff');rr(g,-71,-35,142,68,33,'#8fd2ea');rr(g,-66,-31,132,26,13,'#b5e4f4');suds(g,[[-48,-8,15],[-34,8,17],[-54,10,12],[-16,-14,13],[-14,12,14],[4,20,10],[44,18,10]]);duck(g,22,-2,1.150);rr(g,60,-7,22,9,4.500,'#aab8c4');el(g,78,-3,7,7,'#8b98a6');el(g,78,-18,4.500,4.500,'#f0487a');el(g,78,12,4.500,4.500,'#4c93cd');pop(g,-16,-10,80,40,t,o)}
function shower(g,t,o){shade(g,54,9);rr(g,-48,-12,96,12,5,'#c7dae5');rr(g,-48,-12,96,5,2.500,'#fff');rr(g,-44,-206,88,196,4,'#bfe3ec');for(let y=-202,i=0;y<-16;y+=21,i++)for(let x=-41+(i%2)*-10;x<40;x+=21){const a=Math.max(x,-41),b=Math.min(x+19,41);if(b>a)rr(g,a,y,b-a,19,2,(i*3+x|0)%4?'#d9f1f5':'#a9dbe4')}
 g.lineCap='round';g.strokeStyle='#8b98a6';g.lineWidth=5;g.beginPath();g.moveTo(24,-70);g.lineTo(24,-178);g.quadraticCurveTo(24,-190,10,-190);g.lineTo(-2,-190);g.lineTo(-2,-180);g.stroke();poly(g,'#aab8c4',-8,-182,4,-182,16,-168,-20,-168);rr(g,-21,-170,38,5,2.500,'#dfe7ee');rr(g,12,-86,24,9,4.500,'#aab8c4');el(g,14,-81,5,5,'#f0487a');el(g,34,-81,5,5,'#4c93cd');
 for(let i=0;i<9;i++){const u=((o.calm?.4:t*1.300)+i*.37)%1,x=-18+i%5*8;g.save();g.globalAlpha*=.75*(1-u*.6);ln(g,'#4fb0dd',2.400,x+(x+2)*u*.25,-162+u*138,x+(x+2)*u*.3,-150+u*138);g.restore()}
 rr(g,-44,-206,34,196,4,'#ffffff55');poly(g,'#ffffff88',-38,-190,-28,-190,-38,-120);for(const x of[-46,42])rr(g,x,-210,5,204,2,'#aab8c4');rr(g,-48,-213,97,7,3.500,'#8b98a6')}
function towels(g){shade(g,44,8);for(const s of[-1,1])rr(g,s*38-4,-164,8,164,3,'#8a4f2a');for(const y of[-160,-112,-64,-18]){rr(g,-42,y,84,7,3,'#a5662f');rr(g,-42,y,84,3,1.500,'#c98a4c')}
 const roll=(x,y,q,d)=>{el(g,x,y-10,12,10,q);ring(g,x,y-10,6,5,1.800,d);el(g,x,y-10,1.800,1.500,d)};for(const[x,q,d]of[[-24,'#f9b9cd','#e8658d'],[0,'#fff','#b9cbd6'],[24,'#a9dcef','#4c93cd']])roll(x,-112,q,d);roll(-12,-130,'#ffe39a','#d59a1c');roll(12,-130,'#f9b9cd','#e8658d');
 for(const[i,q]of['#4c93cd','#a9dcef','#fff'].entries())rr(g,-34,-73-i*9,38,9,3,q);for(const[x,q,h]of[[12,'#8fce9a',22],[24,'#f0487a',17]]){rr(g,x,-64-h,9,h,3,q);rr(g,x+2,-68-h,5,5,1,'#fff')}rr(g,-30,-46,60,28,5,'#d9a96c');for(let x=-26;x<28;x+=9)ln(g,'#b98248',2,x,-44,x,-20);rr(g,-32,-49,64,7,3.500,'#c98a4c');
 rr(g,-26,-162,40,34,[0,0,4,4],'#fff');rr(g,-26,-140,40,5,0,'#8fd3ea');rr(g,-26,-164,40,6,2,'#e6eff4')}
function basin(g,t,o){shade(g,46,8);el(g,0,-172,36,40,'#c98a4c');el(g,0,-172,31,35,'#bfe6f2');g.save();g.beginPath();g.ellipse(0,-172,31,35,0,0,TAU);g.clip();poly(g,'#ffffff88',-30,-160,4,-212,16,-212,-22,-148);poly(g,'#ffffff66',-8,-140,30,-196,34,-190,0,-136);g.restore();for(const s of[-1,1])at(g,s*22,-206,s*.45,1,g=>{poly(g,'#c98a4c',-8,4,8,4,0,-17);poly(g,'#f29aa8',-4,3,4,3,0,-9)});glow(g,0,-172,60,o);
 rr(g,-36,-74,72,72,5,'#a5662f');for(const s of[-1,1]){rr(g,s*17-15,-66,30,54,4,'#c98a4c');el(g,s*5,-40,2.800,2.800,'#ffc93c')}poly(g,'#dbe7ee',-44,-96,44,-96,32,-74,-32,-74);rr(g,-48,-102,96,9,4.500,'#fff');rr(g,-48,-96,96,3,1.500,'#c7dae5');g.lineCap='round';g.strokeStyle='#8b98a6';g.lineWidth=6;g.beginPath();g.moveTo(0,-102);g.lineTo(0,-118);g.quadraticCurveTo(0,-126,8,-124);g.stroke();el(g,-9,-105,4,3,'#f0487a');el(g,11,-105,4,3,'#4c93cd');
 rr(g,-40,-116,11,15,[2,2,4,4],'#f9b9cd');ln(g,'#4c93cd',2.400,-37,-115,-41,-129);ln(g,'#4fa03f',2.400,-33,-115,-31,-130);rr(g,26,-114,13,13,4,'#8fce9a');rr(g,30,-120,5,7,1,'#fff')}

/* ---------- Phòng kính ---------- */
function palm(g,t,o){shade(g,38,8);const w=o.calm?0:Math.sin(t*.9)*.03;g.strokeStyle='#8a5f35';g.lineCap='round';g.lineWidth=11;g.beginPath();g.moveTo(0,-46);g.quadraticCurveTo(-9,-100,4,-150);g.stroke();for(let i=0;i<5;i++)ln(g,'#6d4726',2,-9+i*1.500,-66-i*17,3+i*1.500,-68-i*17);
 for(const[a,l,q]of[[-1.950,64,'#2f8240'],[1.950,64,'#2f8240'],[-1.350,84,'#3f9b46'],[1.350,84,'#3f9b46'],[-.75,82,'#46a64d'],[.75,82,'#46a64d'],[-.2,72,'#5bb75f'],[.3,70,'#5bb75f']])at(g,4,-150,a+w,1,g=>{leaf(g,l,20,q);ln(g,'#ffffff44',1.600,0,-6,0,-l*.86)});
 poly(g,'#4c93cd',-32,-50,32,-50,23,0,-23,0);poly(g,'#6fb1e0',-32,-50,-14,-50,-12,0,-23,0);rr(g,-36,-57,72,13,5,'#fff');for(const x of[-18,0,18])el(g,x,-26,4,4,'#fff')}
function pots(g){shade(g,62,9);for(const s of[-1,1])poly(g,'#7c4a24',s*50-4,-134,s*50+4,-134,s*58+4,0,s*58-4,0);const P=(x,y,q,fn)=>{fn(x,y-19);poly(g,q,x-12,y-20,x+12,y-20,x+8,y,x-8,y);rr(g,x-14,y-23,28,6,2.500,q);rr(g,x-14,y-23,28,2.500,1,'#ffffff55')};
 const bush=(q,c)=>(x,y)=>{for(let i=0;i<5;i++)at(g,x,y,-1+i*.5,1,g=>leaf(g,24,9,i%2?'#3f9b46':'#2f8240'));flower(g,x-8,y-17,8,q,c);flower(g,x+9,y-15,8,q,c);flower(g,x,y-26,9,q,c)},cactus=(x,y)=>{rr(g,x-7,y-28,14,30,7,'#4fa05a');rr(g,x-15,y-20,6,13,3,'#4fa05a');rr(g,x-13,y-12,9,5,2,'#4fa05a');for(const d of[-22,-14,-6])el(g,x,y+d,1.300,1.300,'#fff');flower(g,x,y-30,6,'#ff9dbd')},fern=(x,y)=>{for(let i=0;i<7;i++)at(g,x,y,-1.400+i*.47,1,g=>leaf(g,27,7,i%2?'#5bb75f':'#46a64d'))};
 for(const[y,w]of[[-134,54],[-76,58],[-20,62]]){rr(g,-w,y,w*2,8,3,'#a5662f');rr(g,-w,y,w*2,3,1.500,'#c98a4c')}P(-34,-134,'#e07b3f',bush('#f0487a'));P(0,-134,'#fff',fern);P(34,-134,'#7a58c4',bush('#ffd45e','#e07b3f'));P(-36,-76,'#4c93cd',fern);P(0,-76,'#e07b3f',cactus);P(36,-76,'#f29aa8',bush('#fff'));P(-38,-20,'#8fce9a',bush('#b48be0'));P(-2,-20,'#ffc93c',bush('#ff9f8a','#fff'));
 rr(g,24,-46,26,26,4,'#5b8fd6');ln(g,'#3c6db0',4,50,-38,62,-50);el(g,63,-51,5,3.500,'#3c6db0');ring(g,24,-34,8,9,3.500,'#3c6db0')}
function sunbedF(g){shade(g,98,11);for(const x of[-74,-20,40,76])rr(g,x,-28,7,28,2,'#7c4a24');rr(g,-84,-38,174,11,5,'#a5662f');rr(g,-84,-38,174,4,2,'#c98a4c');at(g,-38,-38,-.62,1,g=>{rr(g,-66,-9,72,9,4,'#a5662f');rr(g,-66,-24,74,17,8,'#fff');for(let i=0;i<4;i++)rr(g,-56+i*17,-24,8,17,0,'#ffc93c');rr(g,-64,-37,28,16,8,'#f0487a')});rr(g,-42,-54,130,17,8,'#fff');for(let i=0;i<7;i++)rr(g,-32+i*17,-54,8,17,0,'#ffc93c');rr(g,-42,-41,130,4,2,'#00000014');
 rr(g,44,-64,36,11,4,'#8fd3ea');rr(g,44,-60,36,3,0,'#fff')}
function sunbedT(g){rr(g,-84,-31,178,74,14,SH);rr(g,-89,-38,178,74,14,'#a5662f');rr(g,-84,-33,168,64,11,'#fff');for(let i=0;i<9;i++)rr(g,-72+i*18,-33,9,64,0,'#ffc93c');rr(g,-36,-34,4,66,1,'#c98a4c');rr(g,-79,-21,28,40,11,'#c92f5e');rr(g,-80,-23,28,40,11,'#f0487a');rr(g,44,-24,30,44,5,'#8fd3ea');for(const y of[-14,8])rr(g,44,y,30,4,0,'#fff')}
/** Cửa kính nhìn ra vườn, ban đêm thấy trăng sao. */
function glass(g,t,o){const n=o.night>.5;rr(g,-86,-264,172,264,[40,40,3,3],'#fff6e0');g.save();g.beginPath();g.roundRect(-78,-256,156,250,[34,34,2,2]);g.clip();rr(g,-78,-256,156,250,0,n?'#27347a':'#a9e0f5');if(n){for(let i=0;i<12;i++)rr(g,-70+i*47%142,-248+i*29%110,2.400,2.400,1,'#fff');el(g,38,-214,13,13,'#fff3c4')}else{el(g,40,-216,17,17,'#fff0b0');for(const[x,y]of[[-40,-206],[-24,-212],[12,-178]])el(g,x,y,22,8,'#ffffffd0')}
 el(g,-44,-84,72,44,n?'#2c5a52':'#8fce9a');el(g,48,-74,74,46,n?'#234b40':'#6cb665');rr(g,-78,-62,156,60,0,n?'#1f4438':'#5dae66');for(let x=-74;x<78;x+=19)rr(g,x,-92,4,28,1,'#fff');rr(g,-78,-84,156,4,0,'#fff');for(const[x,y,q]of[[-58,-30,'#f0487a'],[-34,-44,'#fff'],[-18,-22,'#ffd45e'],[22,-38,'#ff9dbd'],[42,-20,'#fff'],[62,-42,'#b48be0']])flower(g,x,y,8,q);poly(g,'#ffffff3a',-70,-20,-20,-250,4,-250,-46,-20);poly(g,'#ffffff3a',22,-20,60,-190,70,-190,34,-20);g.restore();
 for(const y of[-176,-96])rr(g,-80,y,160,5,0,'#fff6e0');rr(g,-4,-262,8,258,0,'#fff6e0');for(const s of[-1,1])rr(g,s*12-2.500,-128,5,24,2.500,'#ffc93c');rr(g,-90,-7,180,8,2,'#d6ab6a')}
/** Giỏ cây treo tường. */
function basket(g,t,o){const w=o.calm?0:Math.sin(t*1.100)*.04;rr(g,-4,-272,8,10,2,'#7c4a24');at(g,0,-266,w,1,g=>{for(const x of[-24,24])ln(g,'#8a6a4a',2.200,0,0,x,54);for(let i=0;i<7;i++)at(g,0,58,-1.300+i*.43,1,g=>leaf(g,34,10,i%2?'#3f9b46':'#2f8240'));for(const[x,l]of[[-26,50],[-13,70],[4,58],[18,76],[28,44]]){ln(g,'#3f9b46',2.400,x,66,x+3,66+l);for(let y=8;y<l;y+=12)el(g,x+3*y/l+(y%24?4:-4),66+y,5,3.600,y%24?'#5bb75f':'#46a64d')}g.fillStyle='#c98a4c';g.beginPath();g.moveTo(-30,54);g.lineTo(30,54);g.quadraticCurveTo(24,84,0,84);g.quadraticCurveTo(-24,84,-30,54);g.fill();rr(g,-33,51,66,7,3.500,'#a5662f');for(const[x,y,q]of[[-20,44,'#f0487a'],[2,36,'#fff'],[21,45,'#ffd45e']])flower(g,x,y,9,q)})}

/* ---------- Thư viện và Phòng sao ---------- */
function tallcase(g,t,o){const v=o?.v||0;shade(g,76,10);rr(g,-70,-344,140,344,6,'#6b3a22');rr(g,-61,-330,122,306,3,'#3a1d12');rr(g,-76,-354,152,14,5,'#8a4f2a');rr(g,-76,-354,152,5,2.5,'#b9743f');poly(g,'#8a4f2a',-34,-353,34,-353,0,-372);el(g,0,-359,5,5,'#ffc93c');
 [-286,-242,-198,-154,-110,-66].forEach((y,i)=>{const k=(i+v*2)%6;if(k===1){books(g,-59,y,66,17+v);rr(g,14,y-4,36,4,1,'#ffc93c');poly(g,'#cfe8f7',20,y-4,44,y-4,34,y-18,44,y-32,20,y-32,30,y-18);poly(g,'#f0487a',22,y-5,42,y-5,32,y-15);rr(g,14,y-35,36,4,1,'#ffc93c')}
  else if(k===3){books(g,-14,y,72,41+v*3);for(const[k,q]of[[0,'#7a58c4'],[1,'#e8b23c'],[2,'#2f97cf']])rr(g,-55+k*2,y-9-k*8,34-k*4,8,2,q)}
  else if(k===5){books(g,-59,y,70,8+v*5);poly(g,'#e07b3f',24,y-14,46,y-14,42,y,28,y);for(let a=-2;a<3;a++)at(g,35,y-13,a*.45,1,g=>leaf(g,20,6,a%2?'#3f9b46':'#5dae66'))}
  else books(g,-59,y,119,i*11+5+v*7);rr(g,-61,y,122,6,1,'#9e5f36')});
 rr(g,-61,-56,122,34,2,'#9e5f36');for(const s of[-1,1]){rr(g,s*30-26,-51,52,24,3,'#b9743f');el(g,s*30,-39,3,3,'#ffc93c')}rr(g,-70,-20,140,20,3,'#54291a');
 // thang trượt: chỉ tủ kiểu 0 có
 if(!v)at(g,40,0,.065,1,g=>{for(const x of[-15,13])rr(g,x,-306,5,306,2,'#e0a45c');for(let y=-284;y<-10;y+=32)rr(g,-14,y,30,5,2,'#c98a4c')})}
const openBook=(g,x,y,q,s=1)=>at(g,x,y,0,s,g=>{poly(g,q,-21,2,0,6,21,2,21,-7,0,-3,-21,-7);poly(g,'#fffdf5',-19,-1,0,3,0,-8,-18,-12);poly(g,'#f3ead6',19,-1,0,3,0,-8,18,-12);for(const s of[-1,1])ln(g,'#c9b48f',1.2,s*4,-4,s*15,-7)});
const bankers=(g,x,y,o)=>{glow(g,x,y-34,70,o);rr(g,x-15,y-5,30,6,3,'#c98f28');rr(g,x-2.5,y-32,5,28,2,'#ffc93c');g.fillStyle=o.night>.4?'#6fd6a0':'#3f9a72';g.beginPath();g.moveTo(x-30,y-28);g.quadraticCurveTo(x-28,y-47,x,y-47);g.quadraticCurveTo(x+28,y-47,x+30,y-28);g.fill();rr(g,x-20,y-42,26,4,2,'#ffffff55');rr(g,x-28,y-29,56,4,2,o.night>.4?'#fff3c0':'#ffe39a')};
function bandocF(g,t,o){shade(g,102,11);for(const s of[-1,1]){rr(g,s*80-9,-66,18,66,4,'#6b3a22');rr(g,s*80-13,-8,26,8,3,'#54291a')}rr(g,-82,-30,164,8,3,'#6b3a22');
 for(const x of[-40,40]){rr(g,x-22,-50,44,9,4,'#2f7d5a');rr(g,x-18,-42,5,42,1.5,'#7c4a24');rr(g,x+13,-42,5,42,1.5,'#7c4a24')}
 rr(g,-92,-70,184,12,3,'#7c4427');rr(g,-97,-82,194,14,5,'#9e5f36');rr(g,-97,-82,194,5,2.5,'#c98a4c');bankers(g,0,-82,o);openBook(g,-56,-86,'#c23b45');openBook(g,54,-86,'#4b78a8');for(const[i,q]of['#e8b23c','#7a58c4'].entries())rr(g,-28+i*2,-90-i*7,18-i*3,7,1.5,q)}
function bandocT(g,t,o){for(const[x,y]of[[-48,-44],[48,-44],[-48,46],[48,46]]){rr(g,x-19,y-15,42,36,10,SH);rr(g,x-22,y-19,42,36,10,'#6b3a22');rr(g,x-18,y-15,34,28,8,'#2f7d5a')}rr(g,-90,-31,188,74,9,SH);rr(g,-95,-38,190,74,9,'#7c4427');rr(g,-91,-35,182,65,7,'#a5662f');for(const y of[-14,6])ln(g,'#8f5630',1.8,-88,y,88,y);
 const bk=(x,y,q,r)=>at(g,x,y,r,1,g=>{rr(g,-21,-15,42,29,3,q);rr(g,-19,-13,19,25,2,'#fffdf5');rr(g,0,-13,19,25,2,'#f3ead6');for(const y of[-7,-1,5])for(const x of[-15,4])ln(g,'#c9b48f',1.4,x,y,x+11,y)});bk(-56,-3,'#c23b45',.1);bk(55,-2,'#4b78a8',-.1);glow(g,0,-6,66,o);rr(g,-24,-13,48,16,8,'#2c7355');rr(g,-22,-13,44,11,5,o.night>.4?'#6fd6a0':'#3f9a72');rr(g,-16,-11,20,3,1.5,'#ffffff66');el(g,0,11,8,5,'#ffc93c')}
function wingF(g){const q='#a8623a',d='#7d4326';shade(g,62,12);for(const s of[-1,1])rr(g,s*36-4,-14,8,14,2,'#3d1712');rr(g,-46,-142,92,126,[40,40,8,8],d);rr(g,-37,-133,74,98,[33,33,8,8],q);for(const[x,y]of[[-18,-110],[0,-116],[18,-110],[-9,-94],[9,-94],[0,-78]])el(g,x,y,2.8,2.8,'#5e2f1a');
 for(const s of[-1,1]){g.fillStyle=d;g.beginPath();g.moveTo(s*34,-130);g.quadraticCurveTo(s*60,-128,s*56,-72);g.lineTo(s*38,-66);g.fill();rr(g,s*43-13,-68,26,56,12,d);el(g,s*43,-57,11,10,q);el(g,s*43,-57,4,3.6,d);for(let y=-40;y<-14;y+=9)el(g,s*43,y,1.8,1.8,'#ffc93c')}
 rr(g,-32,-50,64,26,10,q);rr(g,-26,-47,52,5,2.5,'#ffffff33');rr(g,-34,-25,68,13,5,d);at(g,-12,-64,-.2,1,g=>{rr(g,-16,-15,32,30,8,'#2f7d5a');rr(g,-11,-10,22,20,5,'#46a077')})}
function wingT(g){const q='#a8623a',d='#7d4326';rr(g,-49,-40,106,92,26,SH);rr(g,-53,-48,106,92,26,d);for(const s of[-1,1])rr(g,s*41-12,-36,24,76,12,d);rr(g,-40,-44,80,25,12,q);for(const x of[-22,0,22])el(g,x,-32,2.6,2.6,'#5e2f1a');rr(g,-29,-17,58,55,11,q);rr(g,-22,-11,44,6,3,'#ffffff33');for(const s of[-1,1])rr(g,s*42-7,-8,14,38,7,q);at(g,-8,-10,-.2,1,g=>{rr(g,-15,-12,30,24,8,'#2f7d5a');rr(g,-10,-8,20,16,5,'#46a077')})}
function globe(g,t,o){shade(g,40,8);for(const s of[-1,1])ln(g,'#7c4427',7,s*30,-1,s*8,-34);rr(g,-5,-58,10,56,3,'#8a4f2a');rr(g,-20,-36,40,6,3,'#9e5f36');const y=-102,r=36,T=o.calm?0:t*7;g.save();g.beginPath();g.arc(0,y,r,0,TAU);g.fillStyle='#4aa3d6';g.fill();g.clip();
 for(const[x,Y,a,b]of[[-50,-12,20,12],[-38,10,11,16],[8,-16,22,10],[20,8,13,14],[62,-4,18,13]]){const X=((x+T+70)%148)-74;el(g,X,y+Y,a,b,'#7cc27a');el(g,X-3,y+Y-3,a*.6,b*.5,'#a4d98e')}el(g,0,y-36,24,8,'#fff');el(g,0,y+36,22,7,'#fff');g.fillStyle='#1d355733';g.beginPath();g.arc(0,y,r,0,TAU);g.arc(-9,y-9,r,0,TAU,true);g.fill();el(g,-14,y-17,9,6,'#ffffff77');g.restore();
 at(g,0,y,.38,1,g=>{g.strokeStyle='#e8b23c';g.lineWidth=5;g.beginPath();g.arc(0,0,42,-1.5,1.64);g.stroke();el(g,0,-42,5,5,'#c98f28');el(g,0,42,5,5,'#c98f28')})}
function scope(g){shade(g,58,10);ln(g,'#6b3a22',7,0,-86,-44,0);ln(g,'#6b3a22',7,0,-86,46,0);ln(g,'#8a4f2a',7,0,-86,6,3);ln(g,'#c98f28',3,-22,-42,24,-42);el(g,0,-88,11,11,'#c98f28');el(g,0,-88,5,5,'#ffe39a');
 at(g,0,-98,-.62,1,g=>{rr(g,-62,-9,30,18,4,'#c98f28');rr(g,-74,-6,14,12,3,'#26202c');rr(g,-36,-14,66,28,5,'#4a5aa8');rr(g,-36,-14,66,9,4,'#7384d0');rr(g,28,-18,54,36,5,'#38468c');rr(g,28,-18,54,11,4,'#5c6cc0');rr(g,24,-19,8,38,3,'#ffc93c');rr(g,78,-21,10,42,4,'#ffc93c');el(g,88,0,5,17,'#bfe9ff');star(g,54,3,8,'#ffe07a');rr(g,-20,-25,34,7,3,'#c98f28');for(const x of[-14,6])rr(g,x,-20,4,8,1,'#8f6a1c')})}
function scopeT(g){for(const a of[-.5,1.6,3.7])ln(g,'#6b3a22',7,0,0,Math.cos(a)*40,Math.sin(a)*34);el(g,0,0,13,13,'#c98f28');at(g,0,0,-.75,1,g=>{rr(g,-46,-10,100,28,6,SH);rr(g,-60,-6,16,12,3,'#26202c');rr(g,-48,-9,24,18,4,'#c98f28');rr(g,-28,-13,50,26,5,'#4a5aa8');rr(g,-28,-13,50,8,4,'#7384d0');rr(g,20,-17,42,34,5,'#38468c');rr(g,20,-17,42,10,4,'#5c6cc0');rr(g,16,-18,7,36,3,'#ffc93c');rr(g,58,-20,9,40,4,'#ffc93c');star(g,40,4,7,'#ffe07a')})}
/** Đèn treo: các hành tinh giấy và ngôi sao đung đưa. */
function mobile(g,t,o){const T=o.calm?0:t;ln(g,'#c98f28',3,0,-480,0,-378);rr(g,-84,-381,168,6,3,'#c98f28');el(g,0,-378,7,7,'#ffc93c');
 [[-78,34,'p'],[-40,74,'s'],[0,46,'m'],[40,82,'s'],[78,30,'q']].forEach(([x,l,k],i)=>{at(g,x,-376,Math.sin(T*.9+i*1.7)*.05,1,g=>{ln(g,'#e8d9a8',1.8,0,0,0,l);glow(g,0,l+16,k==='s'?34:44,o);if(k==='s')star(g,0,l+15,16,o.night>.4?'#fff0a0':'#ffd45e');else if(k==='m'){el(g,0,l+20,21,21,'#ffe39a');for(const[a,b,r]of[[-7,-6,5],[7,3,4],[-3,9,3]])el(g,a,l+20+b,r,r,'#f0c566')}else{const c=k==='p'?['#e8785a','#ffb08a']:['#6fa9d8','#b4dcf5'];el(g,0,l+17,17,17,c[0]);el(g,-4,l+12,9,7,c[1]);if(k==='p')at(g,0,l+17,-.3,1,g=>{ring(g,0,0,27,7,4,'#ffd45e');g.beginPath();g.rect(-17,-17,34,16);g.clip();el(g,0,0,17,17,c[0]);el(g,-4,-6,8,6,c[1])})}})})}
const ASTER=[[[-118,-18],[-92,-46],[-60,-38],[-48,-8],[-84,8]],[[52,-58],[84,-44],[112,-18],[96,14]],[[-54,56],[-20,70],[16,58],[50,70],[72,50]]];
function rugStar(g){oval(g,1.03,SH);oval(g,1,'#e8b95a');oval(g,.965,'#2b3270');oval(g,.9,'#e8b95a');oval(g,.88,'#38418c');oval(g,.6,'#424da0');for(let i=0;i<46;i++){const a=i*2.4,r=.2+.62*((i*37%46)/46);el(g,Math.cos(a)*170*r,Math.sin(a)*122*r,i%3?1.8:2.8,i%3?1.8:2.8,'#ffffffbb')}
 for(const L of ASTER){ln(g,'#9fb4ff',2.2,...L.flat());for(const[x,y]of L)star(g,x,y,8,'#ffe07a')}el(g,0,-4,34,28,'#ffe39a');el(g,13,-10,28,24,'#424da0')}
function padF(g){shade(g,94,12);rr(g,-88,-30,176,29,14,'#38418c');rr(g,-88,-36,176,26,13,'#5a67c2');rr(g,-80,-34,160,6,3,'#8794e6');for(const[x,y]of[[-58,-19],[-14,-17],[30,-19],[68,-17]])star(g,x,y,6,'#ffe07a');at(g,-54,-42,-.12,1,g=>{rr(g,-28,-18,56,32,14,'#e9e3ff');rr(g,-22,-14,34,6,3,'#fff')});at(g,58,-44,.14,1,g=>{star(g,0,-4,28,'#f0b429');star(g,0,-6,23,'#ffd45e');for(const s of[-1,1])el(g,s*6,-7,2,2.6,'#5e3219')})}
function padT(g){rr(g,-84,-37,178,88,34,SH);rr(g,-89,-44,178,88,34,'#38418c');rr(g,-84,-40,168,77,30,'#5a67c2');for(const[x,y]of[[-24,-20],[8,14],[-10,24],[24,-22],[64,24],[-62,26]])star(g,x,y,7,'#ffe07a');rr(g,-76,-28,40,44,15,'#c9c0ec');rr(g,-75,-30,37,42,14,'#e9e3ff');star(g,54,-6,25,'#f0b429');star(g,54,-8,21,'#ffd45e')}

/* ---------- Danh sách ---------- */
const F=(n,price,w,d,front,top,x)=>({n,price,w,d,front(g,t=0,o={}){g.save();front(g,t,o);g.restore()},top(g,t=0,o={}){g.save();top(g,t,o);g.restore()},...x});
/** Đồ cao: nhìn từ trên vẫn vẽ mặt trước, thu còn .85, chân ở mép gần. */
const T=(n,price,w,d,f)=>F(n,price,w,d,f,(g,t,o)=>{g.translate(0,d*50);g.scale(.85,.85);f(g,t,o)});
const WL=(n,price,w,f,top)=>F(n,price,w,.1,f,top||((g,t,o)=>{g.scale(.62,.62);f(g,t,o)}),{wall:true});
const R=(n,price,f)=>F(n,price,3.6,2.6,g=>{g.scale(1,.27);f(g)},f,{flat:true});
const bed=(n,price,c)=>F(n,price,1,1.9,bedF(c),bedT(c));
/* ---------- Đồ chỉ bán ở trung tâm thương mại (mall:1) ---------- */
const TC={tkeo:['#fff','#f48fb4','#ffc4d8'],tkinh:['#cfd6de','#8fd3ea','#d6f3fa'],tgo:['#8a5a34','#c98f58','#e3b37c'],tdao:['#7a4a2c','#e8875a','#ffc08f']};
const tabF=k=>g=>{const[l,a,b]=TC[k];shade(g,54,9);if(k==='tkinh'){for(const s of[-1,1]){ln(g,l,6,s*44,-66,s*22,0);ln(g,l,6,s*44,-66,s*52,0)}g.save();g.globalAlpha*=.8;el(g,0,-68,62,15,a);el(g,0,-71,60,14,b);g.restore();ln(g,'#fff',3,-30,-74,-6,-78);rr(g,10,-92,16,20,3,'#ffd45e');at(g,18,-90,0,.5,g=>{for(let i=-1;i<2;i++)at(g,0,0,i*.4,1,g=>leaf(g,50,13,'#46a64d'))})}
 else if(k==='tgo'){for(const s of[-1,1])rr(g,s*46-6,-64,12,64,3,l);rr(g,-46,-26,92,8,3,l);rr(g,-64,-74,128,14,6,a);rr(g,-64,-74,128,6,4,b);el(g,-22,-78,15,5,'#fff');el(g,-22,-81,10,5,'#d98a3d');rr(g,18,-92,13,18,4,'#6fb2de')}
 else if(k==='tdao'){poly(g,l,-10,0,10,0,6,-64,-6,-64);el(g,0,0,30,8,l);for(let i=0;i<5;i++){const q=i/5*TAU-1.57;el(g,Math.cos(q)*34,-70+Math.sin(q)*8,27,10,a)}for(let i=0;i<5;i++){const q=i/5*TAU-1.57;el(g,Math.cos(q)*32,-73+Math.sin(q)*7,23,8,b)}el(g,0,-73,14,5,'#ffd45e')}
 else{rr(g,-6,-62,12,60,5,l);el(g,0,-2,30,8,l);rr(g,-60,-72,120,22,10,'#fff');for(let i=0;i<6;i++)el(g,-50+i*20,-51,10,7,i%2?a:'#fff');el(g,0,-70,62,14,a);el(g,0,-72,57,12,b);el(g,-18,-78,13,4,'#fff');poly(g,'#fff6e4',-27,-80,-9,-80,-18,-98);el(g,-18,-99,4,4,'#f0487a')}};
const tabT=k=>g=>{const[l,a,b]=TC[k];if(k==='tgo'){rr(g,-61,-34,128,74,8,SH);rr(g,-64,-37,128,74,8,a);rr(g,-60,-33,120,66,6,b);for(const y of[-12,10])ln(g,a,2,-58,y,58,y)}else if(k==='tdao'){el(g,3,5,56,56,SH);for(let i=0;i<5;i++){const q=i/5*TAU-1.57;el(g,Math.cos(q)*32,Math.sin(q)*32,26,26,a);el(g,Math.cos(q)*31,Math.sin(q)*31,21,21,b)}el(g,0,0,16,16,'#ffd45e')}else{el(g,3,5,60,60,SH);el(g,0,0,60,60,a);el(g,0,0,54,54,b);if(k==='tkinh')ln(g,'#fff',5,-30,8,8,-30);else el(g,0,0,18,18,'#fff')}};
const seatF=k=>g=>{shade(g,50,9);if(k==='gluoi'){g.fillStyle='#e8734f';g.beginPath();g.moveTo(-54,-8);g.quadraticCurveTo(-60,-52,-18,-82);g.quadraticCurveTo(8,-98,26,-74);g.quadraticCurveTo(62,-40,54,-8);g.quadraticCurveTo(0,8,-54,-8);g.fill();el(g,-2,-34,38,19,'#f5946f');el(g,10,-78,9,7,'#c9553a');ln(g,'#c9553a',2,8,-72,-20,-52)}
 else if(k==='gtrung'){rr(g,-34,-6,68,8,4,'#8a5a34');ln(g,'#8a5a34',7,30,-4,48,-90,30,-172,0,-178);ln(g,'#8a5a34',2.5,0,-178,0,-160);el(g,0,-98,50,64,'#d9a96c');el(g,0,-92,39,51,'#8f6236');for(let i=-3;i<4;i++)ln(g,'#c9955566',2,i*11,-140,i*13,-50);el(g,0,-58,37,17,'#fff3e2');el(g,-13,-74,17,14,'#ffb8d0');el(g,14,-72,16,13,'#a9dcef')}
 else if(k==='gbap'){ln(g,'#7a4a2c',8,-58,-10,-30,-1,30,-1,60,-14);for(const s of[-1,1])ln(g,'#8f5a35',7,s*34,-4,s*34,-60);rr(g,-40,-128,80,86,12,'#a96f3e');for(let i=0;i<5;i++)rr(g,-31+i*14,-120,7,70,3,'#c98f58');rr(g,-42,-52,84,17,8,'#6fa85a');rr(g,-42,-52,84,7,4,'#93c67c');for(const s of[-1,1])rr(g,s*42-7,-76,14,8,4,'#8f5a35')}
 else{for(const s of[-1,1])ln(g,'#d9a233',6,s*36,-20,s*42,0);rr(g,-50,-122,100,96,[46,46,14,14],'#d9a233');rr(g,-45,-117,90,88,[42,42,10,10],'#6a4fa0');for(const[x,y]of[[-20,-88],[0,-98],[20,-88],[-10,-72],[10,-72]])el(g,x,y,3,3,'#e8c05a');for(const s of[-1,1])rr(g,s*46-11,-66,22,46,10,'#7d62b5');rr(g,-40,-50,80,30,12,'#8f76c6')}};
const seatT=k=>g=>{const C={gluoi:['#e8734f','#f5946f'],gtrung:['#c99a5c','#fff3e2'],gbap:['#a96f3e','#93c67c'],gnhung:['#d9a233','#8f76c6']}[k];el(g,3,5,50,46,SH);if(k==='gluoi'||k==='gtrung'){el(g,0,0,50,46,C[0]);el(g,0,7,36,30,C[1]);if(k==='gtrung'){el(g,-13,-6,15,11,'#ffb8d0');el(g,13,-6,15,11,'#a9dcef')}}else{rr(g,-48,-44,96,88,18,C[0]);rr(g,-43,-40,86,26,12,k==='gbap'?'#c98f58':'#6a4fa0');rr(g,-34,-12,68,50,12,C[1])}};
function dnam(g,t,o){shade(g,30,7);poly(g,'#fff6e4',-15,0,15,0,9,-62,-9,-62);el(g,0,-2,17,5,'#fff6e4');glow(g,0,-78,88,o);g.fillStyle=o.night>.4?'#ff7a68':'#e8574a';g.beginPath();g.moveTo(-48,-62);g.quadraticCurveTo(-44,-120,0,-122);g.quadraticCurveTo(44,-120,48,-62);g.quadraticCurveTo(0,-48,-48,-62);g.fill();for(const[x,y,q]of[[-24,-84,8],[2,-102,9],[27,-82,7],[3,-72,6]])el(g,x,y,q,q*.85,'#fff')}
function dtrang(g,t,o){shade(g,30,7);el(g,0,-3,27,7,'#8a7ab8');ln(g,'#b7a8dc',6,0,-4,0,-74);glow(g,0,-120,104,o);g.fillStyle=o.night>.4?'#fff3b0':'#ffe07a';g.beginPath();g.arc(0,-120,48,.75,5.2);g.quadraticCurveTo(-22,-122,35,-87);g.fill();ln(g,'#b7a8dc',1.5,20,-160,20,-128);at(g,20,-120,0,1,g=>{g.fillStyle='#ffc93c';g.beginPath();for(let i=0;i<10;i++){const a=-1.57+i*.628,r=i%2?5:11;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()});ln(g,'#c98f28',2.5,-31,-116,-24,-113,-18,-117)}
function dgiay(g,t,o){shade(g,30,7);for(const s of[-1,1])ln(g,'#6f4226',5,s*26,0,s*20,-22);glow(g,0,-88,96,o);rr(g,-30,-158,60,140,5,'#6f4226');rr(g,-25,-152,50,128,2,o.night>.4?'#ffe9a8':'#fff6e0');for(const y of[-120,-88,-56])rr(g,-25,y,50,3,0,'#8f5a35');rr(g,-1.5,-152,3,128,0,'#8f5a35');ln(g,'#e07a9d',2.5,-20,-34,-8,-58,8,-66);for(const[x,y]of[[-8,-60],[4,-68],[10,-62]])el(g,x,y,4,4,'#ff9dbd');rr(g,-34,-163,68,8,3,'#8f5a35')}
function dsao(g,t,o){const P=q=>-262+4*34*q*(1-q);g.strokeStyle='#8a6a4a';g.lineWidth=2.5;g.beginPath();for(let i=0;i<=16;i++)g.lineTo(-88+i*11,P(i/16));g.stroke();for(let i=0;i<7;i++){const q=(i+.5)/7,x=-88+176*q,y=P(q)+11;glow(g,x,y,26,o);g.fillStyle=['#ffd23c','#ff9dbd','#8fd3ea'][i%3];g.beginPath();for(let j=0;j<10;j++){const a=-1.57+j*.628,r=j%2?5:11.5;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()}}
/* ---------- Phòng thí nghiệm (lab:1, không bán) ---------- */
const KL=['#c98f28','#f0b429','#ffe08a']; /* vàng kim: tối, vừa, sáng */
/** Đai vàng ngang tâm x. */
const dai=(g,x,y,w,h=8)=>{rr(g,x-w/2,y,w,h,h/2,KL[0]);rr(g,x-w/2,y,w,h*.7,h*.35,KL[1]);rr(g,x-w/2+4,y+1,w-8,h*.28,h*.14,KL[2])};
/** Ống kính đứng có chất lỏng: tâm x, đáy y, rộng w, cao h, mức nước m, màu [đậm, vừa, nhạt], trong(g) vẽ vật bên trong. */
function ongkinh(g,t,o,x,y,w,h,m,c,n,trong){const T=o.calm?.8:t,L=x-w/2,Y=y-h*m;rr(g,L-3,y-h-3,w+6,h+6,[w*.32,w*.32,6,6],'#8fb6c6');g.save();g.beginPath();g.roundRect(L,y-h,w,h,[w*.3,w*.3,4,4]);g.clip();g.fillStyle='#e4f6fa';g.fillRect(L,y-h,w,h);
 const song=(k,p,q)=>{g.fillStyle=q;g.beginPath();g.moveTo(L,y);for(let i=0;i<=12;i++)g.lineTo(L+w*i/12,Y+k+Math.sin(i*.75+T*1.8+p)*w*.028);g.lineTo(L+w,y);g.fill()};song(-3,2,c[2]);song(3,0,c[1]);g.fillStyle=c[0];g.globalAlpha*=.35;g.fillRect(L,y-h*m*.38,w,h);g.fillRect(L+w*.8,Y+4,w*.2,h);g.globalAlpha/=.35;
 trong?.(g,T);for(let i=0;i<n;i++){const u=(T*(.16+i%3*.05)+i*.37)%1,r=w*(.026+i%3*.014),bx=x+Math.sin(i*2.4)*w*.36+Math.sin(u*8+i)*w*.03,by=y-4-u*(h*m-8);g.save();g.globalAlpha*=Math.min(1,(1-u)*5);el(g,bx,by,r,r,'#ffffff88');ring(g,bx,by,r,r,1.3,'#ffffffdd');g.restore()}
 rr(g,L+w*.09,y-h*.86,w*.1,h*.62,w*.05,'#ffffff8c');rr(g,L+w*.09,y-h*.19,w*.1,h*.07,w*.05,'#ffffff8c');g.restore()}
/** Bé rút gọn: đầu có tai, thân tròn. */
const beNho=(g,x,y,s,q,m)=>at(g,x,y,0,s,g=>{for(const k of[-1,1])poly(g,q,k*4,-29,k*15,-42,k*14,-24);rr(g,-9,-14,18,15,7,q);el(g,0,-22,16,13,q);if(m)for(const k of[-1,1])el(g,k*5.5,-21,2,3,m)});
const NUOC=['#0f8f8c','#35cfc0','#9df0e2'],TIM=['#a23fae','#e274cf','#ffc0ea'];
function maybien(g,t,o){const T=o.calm?.8:t,nh=i=>o.calm?i%2:Math.sin(T*3+i*1.9)>0;shade(g,126,13);
 /* bệ máy */
 rr(g,-120,-30,240,30,9,'#26324d');rr(g,-120,-30,240,20,9,'#3d4f78');rr(g,-112,-28,224,5,2.5,'#6f86b8');for(const s of[-1,1])rr(g,s*98-13,-5,26,7,3,'#1b2439');
 /* ống dẫn từ hai buồng lên nắp giữa, có giọt sáng chạy vào */
 for(const s of[-1,1]){g.lineCap='round';for(const[q,w]of[['#5f7690',17],['#c6e9ee',12],['#6fded1',7]]){g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.moveTo(s*85,-160);g.quadraticCurveTo(s*86,-224,s*40,-222);g.stroke()}
  for(let i=0;i<3;i++){const u=(T*.4+i/3)%1,v=1-u;el(g,s*(v*v*85+2*v*u*86+u*u*40),-(v*v*160+2*v*u*224+u*u*222),3.4,3.4,'#fffbe0')}g.lineCap='butt'}
 /* hai buồng nhỏ */
 for(const s of[-1,1]){const x=s*85;rr(g,x-31,-56,62,30,7,'#4a5f8f');rr(g,x-31,-56,62,7,3.5,'#7f97c9');for(let i=0;i<3;i++)rr(g,x-17+i*13,-42,8,8,2.5,nh(i+s+2)?['#ffd45e','#7ff0b0','#ff8fb0'][i]:'#2b3a5c');
  ongkinh(g,t,o,x,-58,48,94,.74,s<0?['#3d78c4','#7fb8f0','#c4e2ff']:TIM,4,(g,T)=>beNho(g,x,-78+Math.sin(T*1.6+s)*2.5,1.05,'#ffffffd8',s<0?'#3d78c4':'#a23fae'));dai(g,x,-64,58);rr(g,x-20,-164,40,12,5,'#4a5f8f');dai(g,x,-156,54)}
 /* ống kính lớn và ngôi sao */
 rr(g,-54,-70,108,44,8,'#33446a');glow(g,0,-140,100,o);ongkinh(g,t,o,0,-62,90,150,.86,NUOC,9,(g,T)=>{const y=-140+Math.sin(T*1.3)*4,p=o.calm?.5:.5+.5*Math.sin(T*2.2);el(g,0,y,34+p*3,34+p*3,'#fff6b82e');el(g,0,y,27,27,'#fff6b840');at(g,0,y,Math.sin(T*.8)*.12,1,g=>{star(g,0,1.5,25,KL[0]);star(g,0,0,22,'#ffd23c');star(g,-1,-2,12,'#fff0a0');for(const s of[-1,1])el(g,s*5,1,1.8,2.6,'#6b4212');ln(g,'#6b4212',1.6,-2.5,6,0,7.5,2.5,6)});
  g.save();g.globalAlpha*=.85;ring(g,0,y+3,37,9,2.2,'#fffbe0');const a=T*1.5;el(g,Math.cos(a)*37,y+3+Math.sin(a)*9,3.6,3.6,'#fff');g.restore()});
 dai(g,0,-68,104,10);for(const s of[-1,1])rr(g,s*50-3.5,-206,7,142,3.5,'#5f7690');dai(g,0,-212,108,10);
 /* nắp trên, đèn báo */
 g.fillStyle='#3d4f78';g.beginPath();g.moveTo(-46,-211);g.quadraticCurveTo(-42,-240,0,-240);g.quadraticCurveTo(42,-240,46,-211);g.fill();g.fillStyle='#7f97c9';g.beginPath();g.ellipse(-16,-229,14,4,-.25,0,TAU);g.fill();for(let i=-1;i<2;i++)el(g,i*22,-219,3.6,3.6,nh(i+4)?'#ffd45e':'#26324d');rr(g,-3,-252,6,14,2,'#c9d2da');if(nh(1))el(g,0,-256,13,13,'#ff8fb044');el(g,0,-256,7,7,nh(1)?'#ff6f98':'#b8456a');el(g,-2,-258,2,2,'#ffffffaa');
 /* bảng nút phía trước */
 poly(g,'#1f2a44',-58,-6,58,-6,50,-52,-50,-52);poly(g,'#dfe9f0',-54,-9,54,-9,47,-50,-47,-50);poly(g,'#fff',-47,-50,47,-50,47.8,-45,-47.8,-45);rr(g,-41,-42,36,25,3,'#26324d');rr(g,-39,-40,32,21,2,'#123b45');g.strokeStyle='#7ff0d8';g.lineWidth=1.8;g.beginPath();for(let i=0;i<=14;i++)g.lineTo(-37+i*2,-29.5+Math.sin(i*.9+T*4)*6*Math.sin(i/14*Math.PI));g.stroke();
 for(let i=0;i<6;i++){const x=5+i%3*12,y=-37+(i/3|0)*12;el(g,x,y+1.2,4.6,4.6,'#8b9db0');el(g,x,y,4.4,4.4,nh(i)?['#ff6f98','#ffc93c','#4fd08a','#5fb4f0','#b48be0','#ff9a4a'][i]:['#c4567a','#c99a35','#3f9b6a','#4a86b8','#8a68b0','#c4743a'][i])}ln(g,'#8b9db0',3.5,41,-20,43,-34);el(g,43,-36,4.5,4.5,'#f0487a')}
function ongnuoi(g,t,o){const T=o.calm?.8:t;shade(g,46,9);rr(g,-43,-26,86,26,7,'#4a3a70');rr(g,-43,-26,86,16,7,'#6d58a0');rr(g,-37,-24,74,4,2,'#a08cd0');for(let i=-1;i<2;i++)star(g,i*17,-10,5,o.calm||Math.sin(T*2.4-i*1.3)>-.2?'#ffe07a':'#8a78b8');glow(g,0,-110,70,o);
 ongkinh(g,t,o,0,-30,66,156,.88,TIM,9,(g,T)=>{for(let i=0;i<3;i++){const u=(T*.11+i/3)%1;g.save();g.globalAlpha*=Math.sin(u*Math.PI);at(g,Math.sin(u*6+i*2)*9,-42-u*118,Math.sin(T+i)*.3,1,g=>star(g,0,0,8+i*2.5,'#ffe07a'));g.restore()}});
 dai(g,0,-36,80,10);dai(g,0,-112,74,6);dai(g,0,-190,78,10);for(const s of[-1,1])rr(g,s*37-2.5,-184,5,150,2.5,KL[1]);g.fillStyle='#6d58a0';g.beginPath();g.moveTo(-32,-189);g.quadraticCurveTo(-28,-208,0,-208);g.quadraticCurveTo(28,-208,32,-189);g.fill();el(g,-11,-200,9,2.8,'#a08cd0');star(g,0,-213,11,KL[0]);star(g,0,-214,9,'#ffd23c')}
/** Bình tam giác có nước màu q. */
const binh=(g,x,y,q,d,s=1)=>at(g,x,y,0,s,g=>{poly(g,'#e4f6fa',-5,-42,5,-42,5,-28,19,0,-19,0,-5,-28);poly(g,q,-10.5,-17,10.5,-17,18,-1.5,-18,-1.5);el(g,0,-17,10.5,2.6,d);rr(g,-8,-45,16,5,2.5,'#a9c8d4');ln(g,'#ffffffcc',2.5,-5,-26,-12,-9);el(g,5,-8,2,2,'#ffffffaa')});
const ONG=['#ff6f98','#ffc93c','#4fd08a','#5fb4f0','#b48be0'];
function bandungF(g,t,o){const T=o.calm?.8:t;shade(g,80,9);for(const s of[-1,1])rr(g,s*66-5,-70,10,70,3,'#6f86a0');rr(g,-66,-24,132,6,3,'#8ea4ba');rr(g,-50,-34,28,10,2,'#d8637a');rr(g,-48,-43,26,9,2,'#4b8fd0');rr(g,14,-46,34,22,3,'#c98a4c');rr(g,14,-46,34,6,3,'#e3b37c');rr(g,-70,-68,140,16,4,'#5d7690');for(const s of[-1,1]){rr(g,s*34-28,-66,56,12,3,'#7f98b0');rr(g,s*34-8,-62,16,4,2,'#ffc93c')}rr(g,-76,-79,152,12,5,'#b9cbd6');rr(g,-76,-79,152,6,3,'#f4fafc');
 binh(g,-52,-79,'#4fd08a','#8ff0b8',1.05);for(let i=0;i<2;i++){const u=(T*.35+i/2)%1;g.save();g.globalAlpha*=Math.sin(u*Math.PI)*.8;el(g,-52+Math.sin(u*6+i)*4,-128-u*24,3+u*4,3+u*4,'#c4f5d8');g.restore()}
 /* giá ống nghiệm */
 for(let i=0;i<5;i++){const x=-24+i*12;rr(g,x-4,-116,8,34,[2,2,4,4],'#e4f6fa');rr(g,x-4,-106+i*7%11,8,24-i*7%11,[0,0,4,4],ONG[i]);rr(g,x-5,-118,10,3.5,1.7,'#a9c8d4');rr(g,x-2.4,-112,1.8,24,.9,'#ffffffb0')}rr(g,-32,-103,64,5,2,'#a5662f');rr(g,-32,-84,64,6,2,'#a5662f');for(const s of[-1,1])rr(g,s*31-2.5,-108,5,29,2,'#8a4f2a');
 /* sổ ghi chép và bút */
 at(g,55,-80,0,1,g=>{poly(g,'#7a58c4',-19,1,19,1,15,-9,-15,-9);poly(g,'#fffdf5',-17,-1,-.5,-1,-.5,-9,-14,-9);poly(g,'#f3ead6',.5,-1,17,-1,14,-9,.5,-9);for(const s of[-1,1])ln(g,'#9fb0c4',1.2,s*4,-5,s*12,-5);ln(g,'#ff8a2b',2.6,9,-6,18,-24);ln(g,'#fff0c0',2.6,8,-4,9,-6)})}
function bandungT(g){rr(g,-71,-31,152,80,8,SH);rr(g,-76,-39,152,78,8,'#8ea4ba');rr(g,-76,-39,152,69,8,'#f4fafc');rr(g,-70,-34,140,58,5,'#e2edf2');for(const s of[-1,1])rr(g,s*34-8,32,16,4,2,'#ffc93c');
 el(g,-50,-3,19,18,SH);el(g,-52,-6,18,17,'#a9c8d4');el(g,-52,-6,15,14,'#4fd08a');el(g,-52,-6,6,6,'#e4f6fa');rr(g,-31,-24,66,18,4,'#a5662f');for(let i=0;i<5;i++){el(g,-22+i*12,-15,5.2,5.2,'#e4f6fa');el(g,-22+i*12,-15,3.6,3.6,ONG[i])}el(g,-14,9,10,9.5,'#a9c8d4');el(g,-14,9,8,7.5,'#ff8fb0');el(g,-14,9,3,3,'#e4f6fa');
 at(g,42,7,-.12,1,g=>{rr(g,-24,-16,48,33,3,'#7a58c4');rr(g,-22,-14,21,29,2,'#fffdf5');rr(g,1,-14,21,29,2,'#f3ead6');for(const y of[-8,-2,4])for(const x of[-18,5])ln(g,'#9fb0c4',1.5,x,y,x+13,y);ln(g,'#ff8a2b',3.5,8,12,24,-10)})}
/** Bảng màn hình: treo cao, phía trên máy ghép. */
function tumanh(g,t,o){const T=o.calm?.8:t;rr(g,-116,-433,238,138,10,SH);for(const s of[-1,1])rr(g,s*70-4,-446,8,16,2,'#5f7690');rr(g,-120,-438,240,138,10,'#26324d');rr(g,-120,-438,240,7,3.5,'#6f86b8');rr(g,-112,-429,224,120,6,'#0f4a58');g.save();g.beginPath();g.roundRect(-112,-429,224,120,6);g.clip();
 for(let x=-96;x<112;x+=16)rr(g,x,-429,1,120,0,'#ffffff12');for(let y=-415;y<-309;y+=16)rr(g,-112,y,224,1,0,'#ffffff12');
 /* cột và đường biểu đồ */
 [18,28,24,40,52].forEach((h,i)=>{const k=h+Math.sin(T*1.3+i)*3;rr(g,-102+i*12,-322-k,8,k,2,i>3?'#ffd45e':'#4fd3c4')});ln(g,'#c9fff4',1.8,-104,-321,-42,-321);g.lineJoin='round';ln(g,'#ff9dbd',2.4,-98,-356,-86,-366,-74,-362,-62,-380,-50,-394);el(g,-50,-394,3.4,3.4,'#ffd0de');rr(g,-102,-419,38,5,2.5,'#8fe9dc');rr(g,-102,-410,24,4,2,'#4fa8a4');
 /* bé đang được quét */
 rr(g,-31,-421,62,104,6,'#ffffff14');beNho(g,0,-341,1.7,'#8ff5e6','#0f4a58');for(let i=0;i<3;i++)star(g,-16+i*16,-329,6,i<2||Math.sin(T*2.6)>-.3?'#ffd45e':'#3c7f86');const q=-419+(o.calm?.62:.5+.5*Math.sin(T*.9))*98;rr(g,-29,q-7,58,8,0,'#c9fff426');rr(g,-29,q,58,2,1,'#e6fffa');for(const a of[-1,1])for(const b of[0,1]){ln(g,'#c9fff4',2,a*31,b?-325:-413,a*31,b?-317:-421,a*23,b?-317:-421)}
 /* đồng hồ sóng */
 el(g,74,-385,31,31,'#c9fff4');el(g,74,-385,28.5,28.5,'#0b3843');g.save();g.beginPath();g.arc(74,-385,28,0,TAU);g.clip();g.strokeStyle='#7ff0b0';g.lineWidth=2.4;g.beginPath();for(let i=0;i<=28;i++)g.lineTo(46+i*2,-385+Math.sin(i*.55+T*3)*11*Math.sin(i/28*Math.PI));g.stroke();g.restore();for(let i=0;i<8;i++){const a=i*TAU/8;ln(g,'#c9fff4',1.6,74+Math.cos(a)*24,-385+Math.sin(a)*24,74+Math.cos(a)*27.5,-385+Math.sin(a)*27.5)}
 for(let i=0;i<3;i++){rr(g,46,-343+i*9,56,4,2,'#ffffff22');rr(g,46,-343+i*9,56*(.45+.2*i+.12*Math.sin(T+i*2)),4,2,['#ff9dbd','#ffd45e','#7ff0b0'][i])}
 poly(g,'#ffffff12',-112,-429,-58,-429,-96,-309,-112,-309);g.restore();for(let i=0;i<3;i++)el(g,88+i*10,-304.5,2.4,2.4,['#ff6f98','#ffc93c','#4fd08a'][i])}
/** Đồ cao của phòng thí nghiệm: nhìn từ trên vẽ thu nhỏ hơn để còn thấy màn hình treo tường. */
const LAB=(n,price,w,d,f,k)=>F(n,price,w,d,f,(g,t,o)=>{g.translate(0,d*50);g.scale(k,k);f(g,t,o)},{lab:1});
/* ---------- Phòng chơi game (mall:1, đèn neon) ---------- */
const NEO=['#ff4f9a','#3fe0ff','#ffe14d','#9d6bff','#5dff9b'];
/** Đường đèn neon: quầng rộng, màu, rồi lõi trắng. fn(g) chỉ tạo đường nét. */
const neon=(g,q,w,fn)=>{g.lineCap=g.lineJoin='round';for(const[k,c,a]of[[3.6,q,.16],[2.2,q,.3],[1,q,1],[.36,'#fff',.9]]){g.save();g.globalAlpha*=a;g.strokeStyle=c;g.lineWidth=w*k;g.beginPath();fn(g);g.stroke();g.restore()}g.lineCap='butt';g.lineJoin='miter'};
const khung=(x,y,w,h,r)=>g=>g.roundRect(x,y,w,h,r);
/** Mũi tên hướng d (0 trái, 1 xuống, 2 lên, 3 phải), nửa cạnh s. */
export const muiten=(g,x,y,s,d,q,v)=>at(g,x,y,[-1.5708,3.1416,0,1.5708][d],s/20,g=>{g.lineJoin='round';g.beginPath();g.moveTo(0,-17);g.lineTo(17,2);g.lineTo(7,2);g.lineTo(7,16);g.lineTo(-7,16);g.lineTo(-7,2);g.lineTo(-17,2);g.closePath();if(v){g.lineWidth=6;g.strokeStyle=v;g.stroke()}g.fillStyle=q;g.fill();g.lineJoin='miter'});
export const MAUT=['#ff5fa2','#38c8f5','#ffd23c','#6fe08a'];
/** Thú bông các bé đã gắp được (phong-game.js ghi vào): L là danh sách id, im(id) trả ảnh mặt bé. */
export const BONG={L:[],im:()=>null};
const MB=[['#ffb3cf','#f28bb0'],['#a9dcf7','#77bbe6'],['#ffe08a','#efc04e'],['#c9b5f5','#a68be0'],['#b5e8b0','#86cc84'],['#ffc7a1','#f0a070']];
/** Một con thú bông mặt bé, chân ở (x,y), s=1 thì cao chừng 100. */
export function thubong(g,id,x,y,s=1,r=0){const c=MB[[...id].reduce((a,k)=>a+k.charCodeAt(0),0)%MB.length],im=BONG.im(id);at(g,x,y,r,s,g=>{
 for(const k of[-1,1]){at(g,k*22,-28,k*.75,1,g=>el(g,0,0,9,16,c[1]));el(g,k*14,-7,13,9,c[1]);el(g,k*15,-7,7,5.5,'#fff6ea')}
 el(g,0,-22,23,22,c[1]);el(g,0,-23,21,20,c[0]);el(g,0,-17,12,12,'#fff6ea');
 if(im?.naturalWidth){g.save();g.beginPath();g.roundRect(-37,-108,74,76,[14,14,30,30]);g.clip();g.drawImage(im,-37,-106,74,74);g.restore()}else{el(g,0,-62,27,25,c[0]);for(const k of[-1,1]){el(g,k*18,-84,9,9,c[1]);el(g,k*9,-62,3,4,'#3a2a3a')}el(g,0,-53,4,3,'#e0486a')}
 poly(g,'#f0487a',0,-33,-13,-40,-13,-26);poly(g,'#f0487a',0,-33,13,-40,13,-26);el(g,0,-33,4,4,'#c92f5e')})}
/** Máy thùng: màn hình chạy trò bắn cà rốt. */
function mthung(g,t,o){const T=o.calm?.6:t;shade(g,50,9);rr(g,-45,-212,90,209,10,'#2a1d5e');rr(g,-40,-207,80,200,7,'#4a35a0');rr(g,-45,-24,90,21,5,'#221848');
 rr(g,-41,-209,82,34,7,'#ff4f9a');rr(g,-37,-205,74,26,5,'#ffd9ea');text(g,'TRACEN',0,-191,18,'#d1276c');for(let i=0;i<8;i++)el(g,-35+i*10,-176,2.2,2.2,(i+(T*3|0))%2?'#fff6a8':'#ff9dbd');
 rr(g,-38,-170,76,72,6,'#171036');g.save();g.beginPath();g.roundRect(-34,-166,68,64,5);g.clip();rr(g,-34,-166,68,64,0,'#142a5c');for(let i=0;i<12;i++)rr(g,-34+i*29%68,-166+(i*17+T*22)%64,1.8,1.8,0,'#ffffff99');
 for(let i=0;i<6;i++){const x=-22+i%3*20+Math.sin(T*1.4)*5,y=-154+(i/3|0)*15;rr(g,x-5,y-4,10,8,3,i>2?'#5dff9b':'#ffe14d');for(const k of[-1,1])el(g,x+k*2.2,y-1,1.2,1.6,'#171036')}
 {const x=Math.sin(T*1.1)*20,u=(T*1.3)%1;poly(g,'#ff8a2b',x-5,-108,x+5,-108,x,-121);el(g,x,-107,6,3,'#5dff9b');rr(g,x-1,-122-u*36,2,6,1,'#fff')}g.restore();poly(g,'#ffffff20',-34,-166,-8,-166,-28,-102,-34,-102);
 poly(g,'#6a51cf',-45,-80,45,-80,38,-98,-38,-98);poly(g,'#8a73ea',-41,-84,41,-84,37,-96,-37,-96);ln(g,'#221848',4,-22,-88,-24,-103);el(g,-24,-105,6,6,'#ff4f9a');el(g,-26,-107,2,2,'#ffffffaa');for(const[x,y,q]of[[2,-90,'#3fe0ff'],[14,-93,'#ffe14d'],[26,-90,'#5dff9b']]){el(g,x,y+1.5,5,3.5,'#2a1d5e');el(g,x,y,5,3.5,q)}
 star(g,0,-54,19,'#ff4f9a');star(g,0,-54,13,'#ffe14d');rr(g,-13,-31,26,5,2,'#171036');for(const k of[-1,1])neon(g,NEO[1],2.6,g=>{g.moveTo(k*42,-170);g.lineTo(k*42,-100);g.moveTo(k*42,-76);g.lineTo(k*42,-28)})}
const GB=['haru','cafe','aris','rice','mambo','koyuki','oguri'];
/** Máy gắp thú bông: tủ kính, cần gắp chạy qua lại. */
function mgap(g,t,o){const T=o.calm?1:t;shade(g,66,11);rr(g,-60,-226,120,223,10,'#c42a6b');rr(g,-60,-84,120,81,8,'#ff5fa2');rr(g,-60,-18,120,15,5,'#9c1d52');
 rr(g,-53,-184,106,102,5,'#fff0f7');rr(g,-50,-181,100,96,3,'#8fd8f5');rr(g,-50,-181,100,40,3,'#b6e8fb');
 g.save();g.beginPath();g.rect(-50,-181,100,96);g.clip();const L=BONG.L.length>4?BONG.L.slice(-7):GB;[[-36,-101,.37,-.25],[34,-102,.37,.3],[-2,-103,.36,.05],[-20,-86,.42,.12],[20,-86,.42,-.14],[-44,-84,.4,.2],[44,-84,.4,-.2]].forEach((p,i)=>thubong(g,L[i%L.length],...p));
 const x=Math.sin(T*.7)*30,y=-150+Math.sin(T*1.4)*3;rr(g,-50,-181,100,5,0,'#7d8ba3');rr(g,x-9,-179,18,7,2,'#4c5a75');ln(g,'#4c5a75',2.4,x,-172,x,y);el(g,x,y,7,5,'#c9d2da');for(const k of[-1,1]){g.strokeStyle='#8b98a6';g.lineWidth=3;g.beginPath();g.moveTo(x+k*4,y+2);g.quadraticCurveTo(x+k*15,y+8,x+k*7,y+18);g.stroke()}g.restore();
 poly(g,'#ffffff38',-46,-181,-24,-181,-42,-85,-50,-85,-50,-160);rr(g,-60,-226,120,40,10,'#8a3fe0');rr(g,-55,-221,110,30,7,'#fff6c9');text(g,'GẮP THÚ',0,-205,22,'#8a2fd0');for(let i=0;i<10;i++)el(g,-52+i*11.6,-187,2.6,2.6,(i+(T*4|0))%3?'#ffe14d':'#fff');
 poly(g,'#ffd3e5',-56,-62,56,-62,52,-80,-52,-80);ln(g,'#7a1642',4,-26,-70,-28,-86);el(g,-28,-88,6.5,6.5,'#ffe14d');el(g,8,-70,8,5,'#9c1d52');el(g,8,-72,8,5,'#3fe0ff');rr(g,26,-76,18,9,2,'#9c1d52');rr(g,14,-52,36,28,5,'#5e1237');rr(g,17,-49,30,16,3,'#83204f');rr(g,-46,-50,44,24,5,'#ffd3e5');star(g,-24,-38,9,'#ff4f9a');for(const k of[-1,1])neon(g,NEO[1],2.8,g=>{g.moveTo(k*57,-180);g.lineTo(k*57,-24)})}
/** Máy nhảy: cột màn hình phía sau, sàn 4 mũi tên phía trước. */
function mnhay(g,t,o){const T=o.calm?.5:t,B=Math.abs(Math.sin(T*3.2));shade(g,82,12);
 for(const k of[-1,1]){rr(g,k*56-17,-150,34,122,7,'#241a55');rr(g,k*56-13,-146,26,114,5,'#3b2b85');for(const[y,r]of[[-122,10],[-92,11],[-60,11]]){el(g,k*56,y,r,r,'#171036');el(g,k*56,y,r*.72,r*.72,'#6a51cf');el(g,k*56,y,r*(.24+B*.14),r*(.24+B*.14),'#3fe0ff')}}
 rr(g,-46,-222,92,196,9,'#241a55');rr(g,-60,-226,120,34,9,'#1597c9');rr(g,-55,-221,110,24,6,'#d9f7ff');text(g,'NHẢY NÀO',0,-208,18,'#0b6f9a');rr(g,-40,-186,80,84,5,'#120b2e');g.save();g.beginPath();g.rect(-37,-183,74,78);g.clip();rr(g,-37,-183,74,78,0,'#2b1466');for(let i=0;i<5;i++)rr(g,-37,-183+(i*20+T*20)%100-10,74,8,0,'#ffffff0c');
 for(let i=0;i<4;i++)muiten(g,-27+i*18,-172,7,i,'#ffffff44');for(let i=0;i<6;i++){const d=(i*7+3)%4,y=-100-((T*34+i*19)%112);muiten(g,-27+d*18,y,7.5,d,MAUT[d])}g.restore();rr(g,-40,-98,80,20,4,'#3b2b85');for(let i=0;i<4;i++)el(g,-24+i*16,-88,5,4,MAUT[i]);
 for(const k of[-1,1]){ln(g,'#c9d2da',5,k*52,-34,k*52,-74);}ln(g,'#c9d2da',6,-52,-74,52,-74);poly(g,'#120b2e',-78,-3,78,-3,58,-42,-58,-42);poly(g,'#4a35a0',-73,-7,73,-7,55,-40,-55,-40);
 for(const[x,y,d,w]of[[-39,-22,0,19],[0,-13,1,20],[0,-33,2,16],[39,-22,3,19]]){const on=!o.calm&&(T*1.6|0)%4===d;g.save();g.translate(x,y);g.scale(1,.42);rr(g,-w,-w,w*2,w*2,5,on?MAUT[d]:'#241a55');muiten(g,0,0,w*.74,d,on?'#fff':MAUT[d]);g.restore()}neon(g,NEO[0],2.6,g=>{g.moveTo(-76,-3);g.lineTo(76,-3)});for(const k of[-1,1])neon(g,NEO[k<0?0:1],2.6,g=>{g.moveTo(k*43,-186);g.lineTo(k*43,-100)})}
function mnhayT(g,t,o){g.translate(0,50);g.scale(.85,.85);mnhay(g,t,o)}
export const LOCHUOT=[[-34,-83],[0,-83],[34,-83],[-37,-66],[0,-66],[37,-66]];
/** Con chuột chũi ló lên, h từ 0 tới 1, miệng lỗ ở (x,y). v: vàng, u: đang choáng. */
export function chuotchui(g,x,y,s,h,v,u){if(h<=0)return;const a=v?'#ffd23c':'#a9714a',b=v?'#e0a21c':'#7d4f31';g.save();g.beginPath();g.rect(x-40*s,y-90*s,80*s,90*s);g.ellipse(x,y,27*s,8*s,0,0,TAU);g.clip();g.translate(x,y+(1-h)*62*s);g.scale(s,s);
 rr(g,-22,-52,44,70,[22,22,6,6],b);rr(g,-20,-50,40,68,[20,20,6,6],a);el(g,0,-17,13,15,v?'#fff3b8':'#e8c29a');for(const k of[-1,1]){el(g,k*17,-47,6,6,b);el(g,k*17,-14,6,8,v?'#fff0a0':'#f3b9a0');if(u){ln(g,'#3a2418',2.6,k*8-4,-38,k*8+4,-31);ln(g,'#3a2418',2.6,k*8+4,-38,k*8-4,-31)}else{el(g,k*8,-34,3.4,4.4,'#2b1a12');el(g,k*8+1,-35.5,1.2,1.5,'#fff')}el(g,k*13,-26,4,2.6,'#ff9d9d88')}
 el(g,0,-27,6,4.6,'#ff7f9a');el(g,-1.5,-28.5,1.8,1.2,'#ffffffaa');if(u)el(g,0,-18,4,5,'#7a2a2a');else{rr(g,-4,-22,3.6,6,1,'#fff');rr(g,.4,-22,3.6,6,1,'#fff')}g.restore()}
/** Máy đập chuột chũi. */
function mdap(g,t,o){const T=o.calm?.7:t;shade(g,66,11);rr(g,-54,-152,108,64,10,'#0f7f5f');rr(g,-49,-147,98,46,7,'#d9ffe9');text(g,'ĐẬP CHUỘT',0,-131,17,'#0b6b4c');text(g,String(100+(T*3|0)%90),0,-112,15,'#e0486a');for(let i=0;i<9;i++)el(g,-46+i*11.5,-96,2.4,2.4,(i+(T*3|0))%2?'#ffe14d':'#fff');
 poly(g,'#0b5e46',-62,-50,62,-50,50,-94,-50,-94);poly(g,'#4ecb7c',-58,-53,58,-53,48,-92,-48,-92);LOCHUOT.forEach(([x,y],i)=>{const h=Math.max(0,Math.sin(T*1.7+i*2.2)-.35)*1.5;el(g,x,y,12,4,'#1c3b2a');chuotchui(g,x,y,.42,Math.min(1,h),i===4)});
 rr(g,-62,-52,124,49,7,'#17a578');rr(g,-62,-52,124,9,4,'#6fe3b0');rr(g,-62,-14,124,11,4,'#0b5e46');for(const[x,q]of[[-36,'#ffe14d'],[0,'#ff7fb0'],[36,'#3fe0ff']])star(g,x,-28,10,q);at(g,57,-62,.35,1,g=>{rr(g,-2.5,-6,5,38,2,'#c98a4c');rr(g,-16,-22,32,19,7,'#e0486a');rr(g,-16,-22,9,19,5,'#ff9dbd');rr(g,8,-22,8,19,5,'#ff9dbd')});neon(g,NEO[2],2.6,g=>{g.moveTo(-60,-44);g.lineTo(60,-44)})}
/** Tivi lớn trên kệ, có máy chơi game và hai tay cầm. */
const tayCam=(g,x,y,s,q,r=0)=>at(g,x,y,r,s,g=>{g.fillStyle=q;g.beginPath();g.moveTo(-15,-9);g.quadraticCurveTo(0,-12,15,-9);g.quadraticCurveTo(26,-6,25,9);g.quadraticCurveTo(22,17,14,9);g.lineTo(9,5);g.lineTo(-9,5);g.lineTo(-14,9);g.quadraticCurveTo(-22,17,-25,9);g.quadraticCurveTo(-26,-6,-15,-9);g.fill();rr(g,-17,-4,10,3.4,1,'#2a2150');rr(g,-13.7,-7.3,3.4,10,1,'#2a2150');for(const[a,b,c]of[[11,-6,'#ffe14d'],[15,-2.500,'#ff4f9a'],[7,-2.500,'#3fe0ff'],[11,1,'#5dff9b']])el(g,a,b,2.1,2.1,c)});
function tvgame(g,t,o){const T=o.calm?.6:t;shade(g,86,10);for(const k of[-1,1])rr(g,k*66-5,-8,10,8,2,'#171036');rr(g,-80,-44,160,38,7,'#33256f');rr(g,-80,-44,160,8,4,'#6a51cf');rr(g,-72,-33,46,22,3,'#221848');rr(g,26,-33,46,22,3,'#221848');rr(g,-24,-33,48,22,3,'#171036');rr(g,-19,-24,38,10,3,'#f4f6ff');rr(g,-15,-20,14,2,1,'#3fe0ff');el(g,12,-19,2.4,2.4,'#5dff9b');for(let i=0;i<5;i++)rr(g,-68+i*8,-30,6,17,1,NEO[i]);tayCam(g,49,-20,.62,'#ff7fb0');
 rr(g,-22,-52,44,9,3,'#171036');rr(g,-78,-150,156,100,8,'#171036');g.save();g.beginPath();g.roundRect(-72,-144,144,88,4);g.clip();rr(g,-72,-144,144,88,0,'#7fd4ff');el(g,38,-128,10,10,'#fff3b0');for(let i=0;i<4;i++)el(g,-70+(i*52+T*6)%190-20,-124+i%2*9,17,6,'#ffffffcc');for(let i=0;i<5;i++)el(g,-80+i*42,-96,30,16,'#5dbb62');rr(g,-72,-98,144,44,0,'#6cc46a');poly(g,'#6f6a8a',-10,-98,10,-98,58,-54,-58,-54);
 for(let i=0;i<4;i++){const u=((T*.9+i/4)%1)**2;rr(g,-1.5-u*2.5,-98+u*44,3+u*5,2+u*9,1,'#fff')}{const x=Math.sin(T*1.3)*18;const xe=(x,y,s,q)=>at(g,x,y,0,s,g=>{for(const k of[-1,1])rr(g,k*13-4,-6,8,11,3,'#26202c');rr(g,-12,-11,24,13,5,q);el(g,0,-15,7,7,'#ffe3c9');rr(g,-7,-23,14,8,4,q)});xe(-x*.7+4,-80,.6,'#3fa0ff');xe(x,-61,1,'#ff4f6a')}
 rr(g,-68,-140,34,11,3,'#00000066');text(g,'1/8',-51,-134,9,'#ffe14d');g.restore();poly(g,'#ffffff1c',-72,-144,-20,-144,-52,-56,-72,-56);neon(g,NEO[3],2.2,khung(-78,-150,156,100,8))}
function tvgameT(g,t,o){g.translate(0,26);g.scale(.88,.88);tvgame(g,t,o)}
/** Ghế lười ngồi chơi game. */
const luoi=(a,b,c)=>[g=>{shade(g,58,10);g.fillStyle=a;g.beginPath();g.moveTo(-56,-10);g.quadraticCurveTo(-64,-56,-30,-84);g.quadraticCurveTo(0,-106,30,-84);g.quadraticCurveTo(64,-56,56,-10);g.quadraticCurveTo(0,8,-56,-10);g.fill();el(g,0,-34,42,22,b);el(g,-14,-68,18,10,'#ffffff30');ln(g,c,3,-50,-24,-44,-62,-22,-84);ln(g,c,3,50,-24,44,-62,22,-84);star(g,0,-76,9,c)},g=>{el(g,3,6,55,51,SH);el(g,0,0,55,51,a);el(g,0,9,40,33,b);el(g,-16,-28,14,8,'#ffffff30');ring(g,0,0,49,45,3,c);star(g,0,-32,9,c)}];
const LUOI=luoi('#6a4fd0','#8d74ea','#3fe0ff'),LUOI2=luoi('#e0447f','#ff7fac','#ffe14d');
/** Máy bán nước tự động. */
function mnuoc(g,t,o){const T=o.calm?.5:t;shade(g,48,9);rr(g,-43,-204,86,201,8,'#0f6f9c');rr(g,-39,-200,78,193,6,'#22a5d6');rr(g,-35,-194,70,20,5,'#fff');text(g,'NƯỚC MÁT',0,-183.500,13,'#0f6f9c');rr(g,-35,-170,52,98,4,'#0b3f5e');rr(g,-32,-167,46,92,3,'#d9f6ff');
 for(let r=0;r<3;r++){rr(g,-32,-140+r*30,46,3,1,'#7fb8d0');for(let i=0;i<4;i++){const q=['#ff4f6a','#ffb03a','#5fc96a','#8a5cff','#ff8fc0','#3f8fe0'][(i+r*2)%6],x=-29+i*11;rr(g,x,-159+r*30,8.500,19,2.500,q);rr(g,x,-153+r*30,8.500,6,0,'#ffffffbb');rr(g,x+1.500,-161+r*30,5.500,3,1,'#c9d2da')}}
 poly(g,'#ffffff40',-32,-167,-16,-167,-28,-75,-32,-75);rr(g,20,-150,16,44,3,'#0b3f5e');for(let i=0;i<6;i++)el(g,24.500+i%2*7.500,-143+(i/2|0)*9,2.600,2.600,(T*2|0)%6===i?'#ffe14d':'#7fd4f2');rr(g,24,-114,8,3,1,'#fff');rr(g,-32,-62,48,26,4,'#0b3f5e');rr(g,-28,-58,40,8,2,'#14587f');el(g,28,-46,7,7,'#ffe14d');text(g,'₫',28,-45,9,'#8a5a00');rr(g,-43,-16,86,13,4,'#0b4d6e');for(const k of[-1,1])neon(g,NEO[4],2.2,g=>{g.moveTo(k*41,-168);g.lineTo(k*41,-24)})}
/** Bảng đèn neon hình tay cầm. */
function bneon(g,t,o){const T=o.calm?1:t,k=o.calm?1:.86+.14*Math.sin(T*2.4);rr(g,-104,-404,208,116,16,'#1b123f');rr(g,-99,-399,198,106,13,'#291b5c');g.save();g.globalAlpha*=k;neon(g,NEO[1],4,khung(-93,-393,186,94,11));neon(g,NEO[0],4,g=>{g.moveTo(-62,-374);g.quadraticCurveTo(-44,-380,-26,-374);g.quadraticCurveTo(-8,-370,-10,-342);g.quadraticCurveTo(-16,-328,-28,-346);g.lineTo(-60,-346);g.quadraticCurveTo(-72,-328,-78,-342);g.quadraticCurveTo(-80,-370,-62,-374);g.closePath()});neon(g,NEO[2],3,g=>{g.moveTo(-61,-360);g.lineTo(-49,-360);g.moveTo(-55,-366);g.lineTo(-55,-354)});for(const[x,y,q]of[[-34,-364,3],[-28,-357,4]])el(g,x,y,3.500,3.500,NEO[q]);
 g.font='800 36px "Baloo 2",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const[w,a,q]of[[11,.2,NEO[2]],[6,.35,NEO[2]],[0,1,'#fffbe0']]){g.globalAlpha=(o.calm?1:1)*a*k;if(w){g.strokeStyle=q;g.lineWidth=w;g.strokeText('GAME',42,-357)}else{g.fillStyle=q;g.fillText('GAME',42,-357)}}g.lineJoin='miter';g.restore();for(let i=0;i<7;i++){const on=(i+(T*2|0))%3;star(g,-60+i*20,-316,6,on?NEO[i%5]:'#5a4a90')}}
/** Kệ kính treo tường trưng thú bông đã gắp được, chỗ trống là dấu hỏi. */
function kebong(g,t,o){rr(g,-86,-410,172,142,9,'#33256f');rr(g,-81,-405,162,132,6,'#fff0f7');rr(g,-81,-405,162,132,6,'#ffd3e560');const L=BONG.L.slice(-8);for(let i=0;i<8;i++){const x=-60+i%4*40,y=-345+(i/4|0)*66;if(L[i])thubong(g,L[i],x,y+3,.5);else{el(g,x,y-18,13,15,'#e7c3da');text(g,'?',x,y-17,18,'#fff')}}for(const y of[-341,-275])rr(g,-83,y,166,6,2,'#8a73ea');poly(g,'#ffffff40',-81,-405,-50,-405,-74,-273,-81,-273);neon(g,NEO[0],2.6,khung(-86,-410,172,142,9))}
const treo=(n,price,w,f,k,y,x)=>({...WL(n,price,w,f,(g,t,o)=>{g.scale(k,k);g.translate(0,y);f(g,t,o)}),mall:1,cao:150,...x});
/** Thảm đen có hình học dạ quang. */
function rugNeon(g){rr(g,-176,-122,360,256,40,SH);rr(g,-180,-128,360,256,40,'#ff4f9a');rr(g,-173,-121,346,242,35,'#1d1442');rr(g,-160,-108,320,216,28,'#2a1d5e');for(let i=0;i<28;i++){const x=-138+i%7*46+(i*31%17-8),y=-84+(i/7|0)*57+(i*13%15-7),q=NEO[(i*3+(i/7|0))%5];if(Math.abs(x)<56&&Math.abs(y-4)<44)continue;if(i%4===0)poly(g,q,x,y-9,x+9,y+7,x-9,y+7);else if(i%4===1)ring(g,x,y,8,8,3.5,q);else if(i%4===2)ln(g,q,4,x-12,y,x-4,y-7,x+4,y+4,x+12,y-4);else star(g,x,y,7,q)}rr(g,-46,-32,92,64,20,'#1d1442');tayCam(g,0,2,1.5,'#3fe0ff')}
export const FURN={
 sofa:F('Ghế sofa xanh lá',120,1.7,.92,g=>sofaF(g,'#58a56a','#3b8450',170),g=>sofaT(g,'#58a56a','#3b8450',170,2)),
 armchair:F('Ghế bành xanh',80,1.04,.92,g=>sofaF(g,'#5b9fd0','#3d7dac',104),g=>sofaT(g,'#5b9fd0','#3d7dac',104,1)),
 table:F('Bàn nhỏ và cà rốt',50,1.16,.74,tableF,tableT),
 plant:F('Chậu cây lớn',30,.9,.9,plantF,plantT),
 trophies:WL('Tủ cúp',140,1.24,trophies),
 lamp:T('Đèn cây',60,.84,.5,lamp),
 rugpink:R('Thảm móng ngựa',90,rugPink),rugblue:R('Thảm trăng sao',90,rugBlue),ruggreen:R('Thảm hoa lá',90,rugGreen),
 painting:WL('Tranh hoàng hôn',70,1.1,painting),
 clock:WL('Đồng hồ tai ngựa',45,.7,clock),
 vase:F('Bình hoa',25,.6,.5,vaseF,vaseT),
 aquarium:T('Bể cá',180,1.2,.5,aquarium),
 teddy:T('Gấu bông',40,.7,.5,teddy),
 stove:F('Bếp nấu',150,1,.7,stoveF,stoveT),
 fridge:T('Tủ lạnh',200,.9,.7,fridge),
 counter:F('Bồn rửa',110,1.58,.7,counterF,counterT),
 dining:F('Bàn ăn bốn ghế',160,2,1.4,diningF,diningT),
 pantry:WL('Kệ gia vị',55,1.2,pantry),
 bedpink:bed('Giường hồng',150,BED.pink),bedblue:bed('Giường sao xanh',150,BED.blue),bedgreen:bed('Giường xanh lá',150,BED.green),
 nightstand:F('Tủ đầu giường',45,.54,.45,nightF,nightT),
 wardrobe:T('Tủ quần áo',170,1.3,.6,wardrobe),
 teatable:F('Bàn trà và đệm ngồi',130,1.8,1.2,teaF,teaT),
 teacabinet:T('Tủ trà cụ',150,1.2,.5,teacab),
 bonsai:T('Cây bonsai',85,.9,.4,bonsai),
 bookcase:T('Kệ sách lớn',160,1.38,.45,bookcase),
 readchair:F('Ghế đọc sách',110,1.1,.92,readF,readT),
 desk:F('Bàn viết',120,1.44,.9,deskF,deskT),
 gametable:F('Bàn board game',170,1.64,1.3,gameF,gameT),
 gameshelf:T('Kệ board game',140,1.28,.45,gameshelf),
 dartboard:WL('Bảng phi tiêu',50,.8,dart),
 piano:F('Đàn piano',260,1.58,.9,pianoF,pianoT),
 guitar:T('Đàn guitar',95,.6,.4,guitar),
 speaker:T('Loa lớn',90,.6,.5,speaker),
 screen:WL('Màn chiếu phim',240,3.2,screen,screenT),
 projector:F('Máy chiếu',130,.56,.5,projF,projT),
 popcorn:T('Máy bắp rang',145,.78,.6,popcorn),
 cinemasofa:F('Ghế rạp đôi',190,1.92,.94,cineF,cineT),
 bontam:F('Bồn tắm bọt',260,1.76,.95,bathF,bathT),
 voisen:T('Vòi sen',210,1,.6,shower),
 lavabo:T('Bồn rửa mặt',150,.96,.5,basin),
 kekhan:T('Kệ khăn',95,.88,.4,towels),
 caucanh:T('Cây cau cảnh',90,1,.7,palm),
 kehoa:T('Kệ chậu hoa',160,1.24,.5,pots),
 ghenam:F('Ghế nằm tắm nắng',180,1.8,.76,sunbedF,sunbedT),
 cuakinh:WL('Cửa kính vườn',240,1.8,glass),
 giotreo:WL('Giỏ cây treo',55,.7,basket),
 kesach:F('Tủ sách cao có thang',220,1.5,.5,tallcase,(g,t,o)=>{g.translate(0,25);g.scale(.85,.6);tallcase(g,t,o)}),
 bandoc:F('Bàn đọc có đèn',210,1.94,.9,bandocF,bandocT),
 ghedoc:F('Ghế bành da',170,1.1,.92,wingF,wingT),
 diacau:T('Quả địa cầu',120,.86,.5,globe),
 kinhtv:F('Kính viễn vọng',280,1.3,.9,scope,scopeT),
 densao:{...WL('Đèn sao treo',160,1.9,mobile,(g,t,o)=>{g.scale(.6,.6);g.translate(0,104);mobile(g,t,o)}),cao:170}, // cao: treo sát trần, hình nhỏ phải kéo xuống
 thamsao:R('Thảm chòm sao',130,rugStar),
 nemsao:F('Nệm ngắm sao',190,1.8,.9,padF,padT),
 tkeo:F('Bàn tròn kẹo ngọt',190,1.24,1.2,tabF('tkeo'),tabT('tkeo'),{mall:1}),
 tkinh:F('Bàn kính biển xanh',230,1.24,1.2,tabF('tkinh'),tabT('tkinh'),{mall:1}),
 tgo:F('Bàn gỗ điểm tâm',170,1.3,.8,tabF('tgo'),tabT('tgo'),{mall:1}),
 tdao:F('Bàn hoa đào',250,1.24,1.2,tabF('tdao'),tabT('tdao'),{mall:1}),
 gluoi:F('Ghế lười cam',160,1.12,.96,seatF('gluoi'),seatT('gluoi'),{mall:1}),
 gtrung:F('Ghế treo quả trứng',320,1.1,1,seatF('gtrung'),seatT('gtrung'),{mall:1}),
 gbap:F('Ghế bập bênh',210,1.2,1,seatF('gbap'),seatT('gbap'),{mall:1}),
 gnhung:F('Ghế nhung hoàng gia',360,1.06,.96,seatF('gnhung'),seatT('gnhung'),{mall:1}),
 dnam:{...T('Đèn nấm đỏ',140,.96,.5,dnam),mall:1},
 dtrang:{...T('Đèn trăng khuyết',220,1,.5,dtrang),mall:1},
 dgiay:{...T('Đèn giấy hoa đào',180,.7,.5,dgiay),mall:1},
 dsao:{...WL('Dây đèn ngôi sao',150,1.8,dsao),mall:1},
 maybien:LAB('Máy ghép',500,2.4,.8,maybien,.68),
 ongnuoi:LAB('Ống nâng sao',300,.9,.6,ongnuoi,.74),
 bandung:F('Bàn ống nghiệm',160,1.52,.8,bandungF,bandungT,{lab:1}),
 tumanh:{...WL('Bảng màn hình',180,2.4,tumanh,(g,t,o)=>{g.scale(.56,.56);g.translate(0,138);tumanh(g,t,o)}),lab:1,cao:185},
 mthung:{...T('Máy thùng',420,.94,.6,mthung),mall:1,choi:2.1},
 mgap:{...T('Máy gắp thú',560,1.24,.7,mgap),mall:1,choi:2.2},
 mnhay:F('Máy nhảy',620,1.6,1.1,mnhay,mnhayT,{mall:1,choi:2.2}),
 mdap:F('Máy đập chuột',480,1.3,.8,mdap,(g,t,o)=>{g.translate(0,34);g.scale(.9,.9);mdap(g,t,o)},{mall:1,choi:1.6}),
 tvgame:F('Tivi chơi game',450,1.64,.5,tvgame,tvgameT,{mall:1,choi:1.5}),
 gchoi:F('Ghế lười tím neon',180,1.16,1,...LUOI,{mall:1}),
 gchoi2:F('Ghế lười hồng neon',180,1.16,1,...LUOI2,{mall:1}),
 mnuoc:{...T('Máy bán nước',320,.9,.6,mnuoc),mall:1},
 bneon:treo('Bảng neon GAME',240,2.1,bneon,.6,126),
 kebong:treo('Kệ thú bông',220,1.74,kebong,.52,86,{choi:1.42,choiY:2.68}),
 thamneon:{...R('Thảm dạ quang',170,rugNeon),mall:1}};

/* ---------- Tường và sàn (kiểu 0 là của sảnh ban đầu) ---------- */
const W=(n,price,a,b,left,right,line,wain,wainPanel,wainSide,trim,base)=>({n,price,a,b,left,right,line,wain,wainPanel,wainSide,trim,base});
const mx=(a,b,k)=>'#'+[1,3,5].map(i=>{const p=parseInt(a.slice(i,i+2),16),q=parseInt(b.slice(i,i+2),16);return Math.round(p+(q-p)*k).toString(16).padStart(2,'0')}).join('');
/** Màu tường pha từ một màu tường và một màu ốp chân. */
const WS=(n,price,a,w)=>{const d=k=>mx(a,'#3a1f2a',k);return W(n,price,a,d(.05),d(.09),d(.13),d(.22),w,mx(w,'#ffffff',.14),[mx(w,'#201018',.12),mx(w,'#201018',.2)],mx(a,'#ffffff',.7),mx(w,'#201018',.4))},FS=(n,price,a)=>({n,price,c:[a,mx(a,'#201018',.06),mx(a,'#ffffff',.1),mx(a,'#201018',.1)],line:mx(a,'#201018',.28)});
export const WALLS=[
 W('Vàng nắng',0,'#f7dba2','#f2d193','#eec98a','#e6bd7c','#d9ac68','#b4633a','#c57447',['#a85a33','#9c512d'],'#fff1d2','#7c3b2c'),
 W('Hồng hoa đào',60,'#fbdde2','#f6cdd5','#f1c2cb','#e9b6c0','#dba0ad','#c9788c','#d88b9d',['#bd6c80','#b06276'],'#fff6f2','#8a4558'),
 W('Xanh trời',60,'#d3e9f3','#c3deec','#b9d6e6','#adccdd','#93b8cc','#5f8fae','#72a2bf',['#5784a1','#4e7994'],'#fbfdff','#3a5c76'),
 W('Xanh lá trà',70,'#e4ebc9','#d8e2b8','#cfdaab','#c4d09e','#aebc84','#6f8a55','#829d66',['#667f4d','#5c7445'],'#fdf8e4','#465a34'),
 W('Tím nhung',100,'#5d4a7a','#54426f','#4d3c67','#46365e','#3a2c50','#3b2a4d','#4a3660',['#34253f','#2e2038'],'#e8b95a','#22172e'),
 W('Gỗ mật ong',120,'#e2aa68','#d99e5b','#cf9450','#c48947','#a87236','#8a4f2a','#9e5f36',['#7f4725','#743f20'],'#f7dba2','#5e3219'),
 WS('Bạc hà',70,'#d2efdc','#5f9f80'),WS('Oải hương',80,'#e6dcf7','#8b72b8'),WS('Cam đào',80,'#ffd6b8','#d07a4e'),WS('Kem trắng',90,'#f8f3e6','#a9947a'),WS('Đỏ rượu',120,'#a94a58','#5a2430'),WS('Xanh đêm',140,'#46587e','#26304c'),
 W('Gạch men',100,'#eaf7f8','#dceff2','#d3e9ed','#c6dfe4','#a9cdd5','#7fc0cb','#a4d6de',['#74b2bd','#69a5b0'],'#ffffff','#4f8c98'),
 WS('Xanh thư viện',140,'#5f8a76','#6b3a22'),WS('Trời sao',160,'#4a5296','#272c5e'),WS('Xanh thí nghiệm',160,'#5fa3a8','#2f4a68'),WS('Tím neon',160,'#3d2f7a','#241a52')];
export const FLOORS=[
 {n:'Gỗ sồi',price:0,c:['#d39a5c','#c98d4e','#d9a366','#c48645'],line:'#a86d34'},
 {n:'Gỗ óc chó',price:60,c:['#9a6240','#8f5937','#a36a47','#885333'],line:'#6b3e24'},
 {n:'Gỗ sáng',price:50,c:['#ecd2a6','#e5c898','#f0d9b1','#e0c08e'],line:'#c7a26c'},
 {n:'Gỗ sơn xanh',price:80,c:['#a9c9cf','#9dbfc6','#b3d1d6','#94b7bf'],line:'#7398a1'},
 {n:'Chiếu trà',price:90,c:['#cfd19a','#c6c98f','#d5d7a3','#bfc387'],line:'#8b9560'},
 {n:'Gỗ tím đêm',price:120,c:['#6b5078','#61486e','#735781','#5a4266'],line:'#432f50'},
 FS('Gỗ hồng',80,'#d99a94'),FS('Gỗ xám',90,'#b3aaa3'),FS('Gỗ lục nhạt',90,'#adc394'),FS('Gỗ cam',90,'#e0935a'),FS('Gỗ trắng',110,'#efe8dc'),FS('Gỗ mun',140,'#5b4850'),
 {n:'Gạch nước',price:100,c:['#d8edf0','#b4dbe2','#e6f4f5','#c6e4e9'],line:'#8dbcc6'},
 FS('Gỗ gụ đỏ',130,'#9a5a40'),FS('Sàn thiên hà',150,'#565c98'),FS('Sàn thí nghiệm',150,'#b9cbd6'),FS('Sàn đêm neon',150,'#4a3f86')];

/* ---------- Cách bày sẵn từng phòng ----------
   x: tỉ lệ nửa bề ngang (-1..1), z: độ sâu. wide: chỉ hiện khi A>4.3. min: (tuỳ chọn) chỉ hiện khi A>min. */
const I=(k,x,z=11,m)=>({k,x,z,...m}),w={wide:true};
export const ROOMS={
 hall:{n:'Sảnh',wall:0,floor:0,window:true,items:[I('rugpink',0,7),I('sofa',-.72,7.2),I('armchair',.8,7.7,w),I('table',.79,6.6),I('plant',-.53,10.2,w),I('plant',.53,10.2,w),I('trophies',-.505,11,{wide:true,min:4.85}),I('trophies',.505,11,{wide:true,min:4.85}),I('plant',-.68,4.2,w),I('plant',.68,4.2,w)]},
 kitchen:{n:'Bếp',wall:2,floor:2,window:true,items:[I('rugblue',0,7),I('stove',-.22,10.3),I('counter',.28,10.3),I('fridge',.82,10.3),I('dining',.64,7.2),I('pantry',.59,11,w),I('vase',.57,10.3,w),I('plant',-.48,10.3,w),I('table',-.8,7.4,w)]},
 bed:{n:'Phòng ngủ',wall:1,floor:2,window:true,items:[I('rugpink',0,6.7),I('bedpink',.3,8.9),I('nightstand',.555,9.6),I('bedblue',.81,8.9),I('teddy',-.2,10.2),I('wardrobe',-.49,10.4,{wide:true,min:4.85}),I('painting',.6,11,w),I('readchair',-.8,7.3,w),I('lamp',-.93,7.9,w)]},
 tea:{n:'Phòng trà',wall:3,floor:4,window:true,items:[I('ruggreen',0,7),I('teacabinet',.22,10.4),I('bonsai',.6,10.3),I('vase',.87,10.2),I('teatable',.65,7.3),I('vase',-.24,10.3),I('painting',.62,11,w),I('lamp',-.47,10.3,w),I('armchair',-.78,7,w)]},
 read:{n:'Phòng đọc sách',wall:5,floor:1,window:true,items:[I('ruggreen',0,7),I('desk',.02,10.2),I('bookcase',.79,10.5),I('bookcase',.49,10.5,w),I('bookcase',-.49,10.5,{wide:true,min:4.85}),I('readchair',.67,7.4),I('lamp',.88,8.2),I('sofa',-.76,7.3,w)]},
 game:{n:'Phòng board game',wall:2,floor:1,window:false,items:[I('rugblue',0,7),I('aquarium',.08,10.4),I('painting',.08),I('clock',-.24),I('dartboard',.42),I('gameshelf',.76,10.5),I('gametable',.68,7.3),I('gameshelf',-.44,10.5,w),I('plant',.5,10.3,w),I('sofa',-.76,7.4,w)]},
 cinema:{n:'Phòng xem phim',wall:4,floor:5,window:false,items:[I('rugpink',0,7),I('screen',.12),I('speaker',-.3,10.4),I('speaker',.56,10.4),I('popcorn',.84,10.2),I('projector',.34,9.1),I('cinemasofa',.68,7.3),I('cinemasofa',-.76,7,w),I('lamp',-.5,10.3,w)]},
 arcade:{n:'Phòng chơi game',wall:16,floor:16,window:false,items:[I('thamneon',0,7),I('mgap',-.28,10.3),I('kebong',-.28),I('tvgame',.1,10.4,w),I('mnhay',.44,10),I('bneon',.44),I('mthung',.88,10.3),I('mdap',.56,7.3),I('gchoi',-.5,7.3),I('gchoi2',.04,7.9,w),I('mnuoc',.68,10.4,{wide:true,min:4.4}),I('mthung',-.5,10.3,{wide:true,min:5.6})]},
 bath:{n:'Phòng tắm',wall:12,floor:12,window:false,items:[I('rugblue',0,7),I('lavabo',-.16,10.4),I('kekhan',.24,10.4),I('voisen',.74,10.3),I('bontam',.53,8.6),I('clock',.04,11,w),I('painting',.48,11,{wide:true,min:4.85}),I('giotreo',-.42,11,{wide:true,min:4.85}),I('plant',-.46,10.3,w),I('bonsai',-.93,8.4,w),I('readchair',-.78,7,w)]},
 sun:{n:'Phòng kính',wall:6,floor:2,window:true,items:[I('ruggreen',0,7),I('cuakinh',.7),I('cuakinh',-.5,11,{wide:true,min:5}),I('giotreo',.4,11,{wide:true,min:4.85}),I('kehoa',.1,10.4),I('caucanh',.9,9.9),I('caucanh',-.3,10.3),I('ghenam',.56,8.2),I('ghenam',-.76,7.2,w),I('table',-.52,9.7,w),I('vase',.36,10.5,w),I('plant',-.92,9.2,w)]},
 lib:{n:'Thư viện',wall:13,floor:13,window:false,items:[I('rugpink',0,7),I('kesach',.24,10.5),I('kesach',.76,10.5),I('kesach',.5,10.5,{wide:true,min:5.6}),I('kesach',-.02,10.5,{wide:true,min:5.6}),I('kesach',-.28,10.5,{wide:true,min:5.6}),I('diacau',-.16,9.9),I('bandoc',.62,7.5),I('ghedoc',-.76,7.3,w),I('lamp',-.93,8.3,w),I('ghedoc',.9,9.1,w),I('table',-.56,5.6,{wide:true,min:4.85})]},
 star:{n:'Phòng sao',wall:14,floor:14,window:false,items:[I('thamsao',0,7),I('kinhtv',.68,9.3),I('nemsao',.62,7),I('nemsao',-.74,7,w),I('densao',.74,11,w),I('densao',-.4,11,{wide:true,min:5.6}),I('diacau',-.5,10.1,w),I('lamp',.93,8.5,w),I('bonsai',-.93,9,w)]},
 lab:{n:'Phòng thí nghiệm',wall:15,floor:15,window:false,items:[I('rugblue',0,7),I('maybien',0,10.2),I('tumanh',0),I('ongnuoi',-.5,10.2,{wide:true,min:4.7}),I('ongnuoi',.6,10.2),I('bandung',.7,7.4,w),I('plant',.93,9.7,w),I('desk',-.79,6.8,w),I('lamp',-.95,8.7,w)]}};
