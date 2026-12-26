// NGÔI NHÀ ngoài sân và THÀNH PHỐ. house(g,{n}) vẽ nhà, chân giữa ở (0,0); city theo cùng hợp đồng với các map trong maps.js.
// n: 0 là ngày, 1 là đêm. Nhà cửa trong phố vẽ vào nền nên đổi ngày đêm hay đổi tên quán thì game.js vẽ lại nền.
const TAU=6.2832,FONT='"Baloo 2",sans-serif';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
export const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
export const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
export const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
export const grad=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const text=(g,s,x,y,z,f)=>{g.fillStyle=f;g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
export const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
export const leafy=(g,x,y,q,d='#2f7d55',l='#55ac6c')=>{ell(g,x,y,q,q*.88,d);ell(g,x-q*.25,y-q*.3,q*.62,q*.48,l)};
export const bloom=(g,x,y,q,f)=>{for(let a=0;a<5;a++)ell(g,x+Math.cos(a*1.257)*q*.8,y+Math.sin(a*1.257)*q*.7,q*.6,q*.55,f);ell(g,x,y,q*.45,q*.42,'#ffd23c')};
const cloud=(g,x,y,k,f='#ffffffe0')=>{for(const[a,b,q]of[[-34,4,20],[-8,-6,28],[24,2,22]])ell(g,x+a*k,y+b*k,q*k*1.2,q*k*.8,f)};
/** Mái ngói: hình thang (x0,x1 mép dưới; a0,a1 mép trên), các hàng ngói vảy. */
export function roof(g,x0,x1,y1,a0,a1,y0,C,n=5){g.save();g.beginPath();g.moveTo(x0,y1);g.lineTo(a0,y0);g.lineTo(a1,y0);g.lineTo(x1,y1);g.closePath();g.clip();g.fillStyle=C[1];g.fillRect(Math.min(x0,a0),y0,Math.max(x1,a1)-Math.min(x0,a0),y1-y0+2);
 const h=(y1-y0)/n;for(let j=0;j<=n;j++){const y=y0+j*h;for(let x=Math.min(x0,a0)-8+(j%2)*7,i=0;x<Math.max(x1,a1)+8;x+=14,i++){g.fillStyle=C[(i*7+j*3)%5===0?2:(i+j)%3?0:1];g.beginPath();g.ellipse(x,y,7.6,h*.95,0,0,Math.PI);g.fill()}g.fillStyle='#00000014';g.fillRect(-400,y,800,1.5)}g.restore()}
/** Cửa sổ chữ thập, viền trắng, có bồn hoa. */
export function win(g,x,y,w,h,n,box=true,fr='#fff8ea'){rr(g,x-w/2-4,y-4,w+8,h+8,4,fr);g.fillStyle=n>.5?grad(g,y,y+h,'#ffe9a0','#ffb84e'):grad(g,y,y+h,'#9ddcf0','#dff5f3');g.fillRect(x-w/2,y,w,h);if(n<=.5)poly(g,'#ffffff88',[x-w/2,y+h*.6],[x-w*.02,y],[x+w*.22,y],[x-w/2,y+h*.9]);else{for(const s of[-1,1])poly(g,'#fff3d0aa',[x+s*w/2,y],[x+s*w*.14,y],[x+s*w/2,y+h*.8])}
 g.fillStyle=fr;g.fillRect(x-1.3,y,2.6,h);g.fillRect(x-w/2,y+h*.44,w,2.6);if(box){rr(g,x-w/2-6,y+h+4,w+12,7,2,'#a5623a');for(let i=0,m=Math.round(w/7);i<=m;i++){const a=x-w/2-2+i*(w+4)/m;leafy(g,a,y+h+2,4.4);ell(g,a+(i%2),y+h-1-(i%2)*2,2.5,2.4,['#ff7aa8','#fff','#ffcf4a'][i%3])}}}

/** NGÔI NHÀ, chân giữa ở (0,0). Khung cửa giữ đúng chỗ nhà cũ (-40..40, -66..2) để hoạt ảnh bước vào nhà không phải đổi. */
export function house(g,{n=0,t=0,calm=true,C={}}={}){
 const[W1,W2]=C.W||['#fff1d8','#f3dcb6'],T='#8f5a35',T2='#6f4226',R=C.R||['#d9654c','#c5523d','#e88468'],R2=C.R2||['#4f9aa0','#3f858c','#6db5b8'],[D1,D2]=C.D||['#a9623a','#8f4f2c'];
 ell(g,8,3,132,15,'#2f7a3377');
 // ống khói
 rr(g,50,-176,22,52,2,'#b98a72');for(let j=0;j<5;j++)for(let i=0;i<2;i++)rr(g,51+i*11-(j%2)*3,-172+j*10,9.5,8,1.5,j%2?'#cda28a':'#a87862');rr(g,46,-182,30,8,2,'#8a6250');
 if(!calm||1)for(const[x,y,q,a]of[[62,-190,6,.7],[68,-201,8,.5],[63,-214,10,.3]]){g.globalAlpha=a;ell(g,x+(calm?0:Math.sin(t+y)*2),y,q,q*.85,'#fff')}g.globalAlpha=1;
 // chái bên trái thấp hơn, mái xanh
 rr(g,-118,-64,60,66,2,W2);for(let i=0;i<9;i++)rr(g,-118+i*7+(i%2),-10+(i%3),8,11,2.5,['#b9a99a','#cbbdad','#a8988a'][i%3]);roof(g,-127,-50,-60,-114,-60,-94,R2,3);rr(g,-128,-62,78,5,2,T2);win(g,-90,-48,30,24,n);
 // thân chính
 rr(g,-60,-100,164,102,2,W1);g.fillStyle=W2;g.fillRect(-60,-100,164,9);
 // móng đá
 for(let i=0;i<24;i++){const x=-60+i*7;if(x>-50&&x<44)continue;rr(g,x,-11+(i%3),8.5,13-(i%3),3,['#b9a99a','#cbbdad','#a8988a'][i%3])}
 // khung gỗ
 for(const x of[-60,98])rr(g,x,-100,6,102,1,T);rr(g,52,-100,5,90,1,T);rr(g,-60,-76,164,5,1,T);line(g,T,4,[-52,-74],[-58,-50]);line(g,T,4,[58,-28],[74,-12]);line(g,T,4,[98,-28],[82,-12]);
 // đầu hồi tầng trên
 poly(g,W1,[-52,-98],[0,-158],[52,-98]);line(g,T,4.5,[-28,-100],[-28,-124]);line(g,T,4.5,[28,-100],[28,-124]);line(g,T,4.5,[-40,-102],[40,-102]);line(g,T,3.6,[-26,-122],[26,-122]);
 // mái chính bên phải, rồi mái đầu hồi đè lên
 roof(g,62,118,-96,18,96,-146,R,5);rr(g,60,-98,62,6,2,T2);
 g.save();const side=(s)=>{g.save();g.beginPath();g.moveTo(0,-174);g.lineTo(s*72,-90);g.lineTo(s*58,-86);g.lineTo(0,-154);g.closePath();g.clip();g.fillStyle=R[1];g.fillRect(-80,-176,160,96);for(let j=0;j<9;j++)for(let i=0;i<3;i++)ell(g,s*(4+j*8.6-i*3),-164+j*9.6+i*8-2,6.6,5.4,R[(i+j)%3?0:2]);g.restore();line(g,T2,3.4,[0,-153],[s*59,-85]);line(g,C.E||'#a8432f',2.4,[0,-173],[s*71.500,-89])};side(-1);side(1);g.restore();
 // móng ngựa vàng trên đỉnh mái
 g.strokeStyle='#d99a1c';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(0,-179,7.500,2.3,7.1);g.stroke();g.strokeStyle='#ffd45e';g.lineWidth=3;g.beginPath();g.arc(0,-179.500,7.500,2.3,7.1);g.stroke();
 // cửa sổ gác mái tròn
 ell(g,0,-128,16,16,'#fff8ea');ell(g,0,-128,12.5,12.5,n>.5?'#ffd36b':'#a9e0ee');g.fillStyle='#fff8ea';g.fillRect(-1.2,-141,2.4,26);g.fillRect(-13,-129.2,26,2.4);
 win(g,77,-64,27,30,n);
 // cửa sổ mái
 rr(g,58,-137,30,28,2,W1);poly(g,R2[1],[52,-134],[73,-152],[94,-134]);poly(g,R2[0],[56,-135],[73,-149],[90,-135]);win(g,73,-129,15,15,n,false);
 // hiên: mái che, cột, bậc đá
 rr(g,-46,-72,92,74,4,'#fff8ea');rr(g,-40,-66,80,68,[10,10,0,0],'#4a2420');g.fillStyle=grad(g,-66,2,'#2c1512','#6d3a26');g.beginPath();g.roundRect(-40,-66,80,68,[10,10,0,0]);g.fill();
 if(n>.3){g.globalAlpha=n;g.fillStyle=grad(g,-66,2,'#ffe3a0','#ffb64c');g.beginPath();g.roundRect(-40,-66,80,68,[10,10,0,0]);g.fill();g.globalAlpha=1}
 for(const s of[-1,1]){rr(g,s*34-(s>0?0:19)+(s>0?-1:1)*0,-62,19,62,[6,6,1,1],D1);const x=s*34+(s>0?9.5:-9.5);rr(g,x-6,-56,12,20,[5,5,1,1],n>.5?'#ffd98a':'#a9e0ee');rr(g,x-6,-30,12,22,2,D2);ell(g,x-s*6.5,-26,1.8,1.8,'#ffd23c')}
 roof(g,-64,64,-72,-50,50,-92,R2,2);rr(g,-65,-74,130,5,2,T2);for(const s of[-1,1]){rr(g,s*56-3.5,-70,7,72,2,T);rr(g,s*56-5.5,-4,11,7,2,'#b9a99a')}
 rr(g,-50,1,100,6,3,'#cbbdad');rr(g,-42,6,84,6,3,'#b9a99a');
 // đèn, biển, chậu hoa, dây leo, hòm thư
 for(const s of[-1,1]){line(g,'#5a3a28',1.6,[s*49,-70],[s*49,-62]);ell(g,s*49,-56,5,6.5,'#ff6a4a');ell(g,s*49,-56,2,6,'#ffe08a');if(n>.3){const q=g.createRadialGradient(s*49,-56,2,s*49,-56,30);q.addColorStop(0,`rgba(255,214,120,${.5*n})`);q.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=q;g.fillRect(s*49-30,-86,60,60)}}
 const r=rng(11);for(let i=0;i<26;i++){const y=-r()*96,x=101+Math.sin(i*1.7)*6+(y<-70?-3:0);leafy(g,x,y,4.5+r()*3,'#3f8b48','#6cbf5a')}for(let i=0;i<7;i++)bloom(g,98+r()*10,-12-i*12,2.8,['#ff9dbd','#fff'][i%2]);
 for(const[x,q]of[[-66,1],[66,1]]){poly(g,'#c9683f',[x-9,-9],[x+9,-9],[x+6,5],[x-6,5]);rr(g,x-10,-12,20,5,2,'#e08355');leafy(g,x-5,-17,7);leafy(g,x+5,-18,7);leafy(g,x,-24,7);bloom(g,x-6,-21,3.4,'#ff7aa8');bloom(g,x+5,-24,3.4,'#fff');bloom(g,x+1,-16,3,'#ffcf4a')}
 rr(g,-131,-26,4,30,1,T);rr(g,-141,-38,24,14,[7,7,2,2],'#e8505f');rr(g,-137,-32,14,2.4,1,'#fff');rr(g,-140,-46,2.4,10,1,'#ffcf4a')}

/* ================= THÀNH PHỐ ================= */
const lamp=(g,x,y,n)=>{ell(g,x+2,y+1,13,4,'#4a3a5a44');rr(g,x-3,y-104,6,105,2,'#3f5560');rr(g,x-6,y-6,12,7,2,'#2f424c');line(g,'#3f5560',3,[x-16,y-96],[x,y-102],[x+16,y-96]);for(const s of[-1,1]){rr(g,x+s*16-6,y-94,12,16,3,'#ffe9ae');rr(g,x+s*16-8,y-97,16,4,2,'#2f424c')}if(n>.2)for(const s of[-1,1]){const q=g.createRadialGradient(x+s*16,y-86,2,x+s*16,y-86,60);q.addColorStop(0,`rgba(255,222,140,${.6*n})`);q.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=q;g.fillRect(x+s*16-60,y-146,120,120)}};
const tree=(g,x,y,q=1,f=['#2f8f5a','#57b56a','#8ad67a'])=>{ell(g,x+3,y+2,24*q,7*q,'#4a3a5a44');rr(g,x-4*q,y-34*q,8*q,36*q,2,'#8a5a3a');for(const[a,b,r]of[[-15,-46,17],[15,-48,17],[0,-64,20],[0,-46,17]])ell(g,x+a*q,y+b*q,r*q,r*q*.92,f[0]);for(const[a,b,r]of[[-16,-52,11],[10,-55,12],[-3,-71,13]])ell(g,x+a*q,y+b*q,r*q,r*q*.8,f[1]);ell(g,x-7*q,y-75*q,6*q,4*q,f[2])};
const awn=(g,x0,x1,y,h,A,B,k=16)=>{const n=Math.max(3,Math.round((x1-x0)/k)),w=(x1-x0)/n;for(let i=0;i<n;i++){const a=x0+i*w,f=i%2?B:A;poly(g,f,[a+4*(1-2*i/n),y],[a+w+4*(1-2*(i+1)/n),y],[a+w,y+h],[a,y+h]);g.fillStyle=f;g.beginPath();g.arc(a+w/2,y+h,w/2,0,Math.PI);g.fill()}g.fillStyle='#00000016';g.fillRect(x0,y+h-3,x1-x0,3)};
/** Nhà hàng: chân giữa (0,0). */
export function bistroArt(g,name,n,{l=0,st=1,z=0,C={}}={}){
 const[M1,M2,M3]=C.M||['#e8785a','#d9654a','#f0a070'],AW=C.A||'#d9483f';
 // mở rộng: hai cánh nhà hai bên
 if(z>0)for(const s of[-1,1]){const x=s<0?-158:112;ell(g,x+23,4,30,6,'#4a3a5a55');rr(g,x,-82,46,84,2,M3);rr(g,x+7,-60,32,40,4,'#5a3428');rr(g,x+10,-57,26,34,3,n>.4?'#ffd98a':'#ffe3b8');rr(g,x+21.500,-57,3,34,0,'#5a3428');rr(g,x-3,-88,52,8,3,'#2f4560');awn(g,x,x+46,-78,14,'#2f8f86','#fff6e4',12)}
 ell(g,6,4,130,12,'#4a3a5a55');rr(g,-112,-150,224,152,3,M1);for(let j=0;j<17;j++)for(let i=0;i<13;i++)if((i*5+j*3)%7===0)rr(g,-110+i*17+(j%2)*7,-148+j*9,14,7,1,M2);rr(g,-112,-150,8,152,1,'#fff1d8');rr(g,104,-150,8,152,1,'#fff1d8');rr(g,-114,-84,228,7,1,'#fff1d8');
 if(z<3)roof(g,-126,126,-146,-104,104,-180,C.R||['#4f6d8f','#3f5b7a','#6a8bb0'],4);else{// sân thượng
  for(const[x,f]of[[-74,'#ff7aa8'],[74,'#ffc93c']]){line(g,'#8a5a2f',3,[x,-150],[x,-196]);poly(g,f,[x-30,-186],[x+30,-186],[x,-208]);poly(g,'#fff',[x-10,-186],[x+10,-186],[x,-208]);rr(g,x-16,-164,32,4,2,'#fff6e4')}for(let i=0;i<=16;i++){const x=-112+i*14;ell(g,x,-196+Math.cos(i*.785)*5,2.4,2.800,n>.4?'#ffe08a':'#ffb4c8')}rr(g,-120,-170,240,5,2,'#fff');for(let x=-116;x<120;x+=11)rr(g,x,-167,3.500,20,1,'#fff');}rr(g,-127,-149,254,6,2,'#2f4560');
 for(const x of[-78,-26,26,78])win(g,x,-134,24,32,z>1?Math.max(n,.6):n);if(z>1){rr(g,-98,-108,196,4,2,'#fff');for(let x=-96;x<98;x+=9)rr(g,x,-120,2.600,14,1,'#fff');rr(g,-98,-123,196,4,2,'#fff')}
 // tầng trệt: kính lớn, cửa
 for(const s of[-1,1]){rr(g,s*70-36,-58,72,46,4,'#5a3428');g.fillStyle=grad(g,-54,-14,n>.4?'#ffe9a8':'#ffe3b8',n>.4?'#ffb54e':'#f2b67a');g.fillRect(s*70-32,-54,64,38);ell(g,s*70,-20,20,5,'#b5522f');for(const a of[-1,1])rr(g,s*70+a*22-4,-32,8,16,2,'#8a5230');ell(g,s*70,-25,8,3,'#fff');ell(g,s*70,-28,5,3,'#ffcf4a');line(g,'#5a3428',1,[s*70,-54],[s*70,-44]);ell(g,s*70,-41,6,4.5,'#ff6a4a');g.fillStyle='#5a3428';g.fillRect(s*70-1,-54,2,38);rr(g,s*70-38,-13,76,14,2,'#7a4526');for(let i=0;i<9;i++){leafy(g,s*70-32+i*8,-13,5);if(i%2)bloom(g,s*70-32+i*8,-16,2.7,['#ff9dbd','#fff'][i%4>>1])}}
 rr(g,-26,-64,52,66,[10,10,0,0],'#5a3428');rr(g,-21,-59,42,61,[8,8,0,0],'#a9443a');rr(g,-15,-52,30,28,[6,6,2,2],n>.4?'#ffd98a':'#a9e0ee');ell(g,14,-18,2.4,2.4,'#ffd23c');rr(g,-11,-46,22,11,2,'#fff6df');text(g,'6h-22h',0,-40,6.5,'#a9443a');rr(g,-32,0,64,5,2,'#d9cbc0');
 awn(g,-110,110,-80,17,AW,'#fff6e4');
 // sao và mặt tiền theo cấp
 for(let i=0;i<st;i++){const x=(i-(st-1)/2)*19,y=z>2?-156:-160;poly(g,'#7a4a00',...[...Array(10)].map((_,j)=>{const a=-1.571+j*.6283,r=j%2?4.4:9.4;return[x+Math.cos(a)*r,y+Math.sin(a)*r]}));poly(g,'#ffcf3a',...[...Array(10)].map((_,j)=>{const a=-1.571+j*.6283,r=j%2?3.2:7.4;return[x+Math.cos(a)*r,y+Math.sin(a)*r]}))}
 if(l>0)for(let i=0;i<=12;i++){const x=-108+i*18;ell(g,x,-88+Math.sin(i*.52)*2.500,3.2,3.6,['#ffe08a','#ff9dbd','#bfe8ff'][i%3])}
 if(l>1)for(const s of[-1,1]){line(g,'#5a3428',2,[s*120,-78],[s*120,-66]);ell(g,s*120,-56,9,12,'#ff5a4d');ell(g,s*120,-56,4,11,'#ffe08a');rr(g,s*120-14,-14,28,16,4,'#c9683f');for(const a of[-8,0,8])leafy(g,s*120+a,-19-(a?0:5),8);for(const a of[-7,3])bloom(g,s*120+a,-24,4,'#ff7aa8')}
 if(l>2){rr(g,-112,-149,224,4,1,'#ffd45e');rr(g,-114,-86,228,4,1,'#ffd45e');for(const s of[-1,1]){line(g,'#8a5a2f',2.5,[s*92,-178],[s*92,-214]);poly(g,s<0?'#ff7aa8':'#4fb0d6',[s*92,-214],[s*92+20,-207],[s*92,-200])}}
 if(l>3){rr(g,-52,3,104,5,2,'#c0304a');for(const s of[-1,1]){rr(g,s*44-2,-22,4,26,2,'#d9a233');ell(g,s*44,-24,4,4,'#ffe08a')}line(g,'#c0304a',3,[-44,-18],[-34,-11]);line(g,'#c0304a',3,[44,-18],[34,-11])}
 // biển
 rr(g,-76,-112+8,152,26,9,'#5a3428');rr(g,-73,-101,146,20,7,'#ffcf4a');text(g,name,0,-90.5,17,'#7a2f24');
 // nồi khổng lồ trên mái
 rr(g,-26,-196,52,24,[3,3,14,14],'#7a8b96');rr(g,-30,-200,60,7,3,'#a9b8c1');line(g,'#4c5a63',5,[-34,-188],[-27,-188]);line(g,'#4c5a63',5,[27,-188],[34,-188]);for(const[x,y,q]of[[-10,-208,6],[4,-214,8],[14,-206,5]])ell(g,x,y,q,q,'#ffffffcc')}
/** Chợ: nhà vòm có mái kính và các quầy bạt sọc. */
function hall(g,open,n){ell(g,8,4,168,13,'#4a3a5a55');
 for(const s of[-1,1])rr(g,s*146-9,-122,18,124,2,'#2f8f86');rr(g,-150,-104,300,106,2,'#20524f');g.fillStyle=grad(g,-104,0,n>.4?'#ffcf7a':'#2f6f6a',n>.4?'#c9743c':'#1f4f4d');g.fillRect(-142,-100,284,100);
 // vòm
 g.save();g.beginPath();g.moveTo(-160,-108);g.quadraticCurveTo(-150,-172,0,-182);g.quadraticCurveTo(150,-172,160,-108);g.closePath();g.fillStyle='#3aa79a';g.fill();g.clip();g.fillStyle=n>.4?'#ffd98acc':'#bfeaf0';g.beginPath();g.moveTo(-146,-112);g.quadraticCurveTo(-136,-160,0,-170);g.quadraticCurveTo(136,-160,146,-112);g.closePath();g.fill();for(let i=-6;i<=6;i++)line(g,'#2f8f86',3,[i*9,-178],[i*24,-108]);g.strokeStyle='#2f8f86';g.lineWidth=3;g.beginPath();g.ellipse(0,-108,104,40,0,Math.PI,TAU);g.stroke();g.restore();rr(g,-166,-112,332,9,3,'#2f8f86');rr(g,-166,-112,332,3,2,'#7fd6c8');
 // ba gian quầy
 for(const[i,x]of[-94,0,94].entries()){rr(g,x-42,-34,84,34,2,'#b9763c');for(let j=0;j<4;j++)rr(g,x-40+j*20.5,-30,18.5,27,1,'#d0904f');rr(g,x-45,-39,90,7,2,'#f3cb94');
  const F=[['#ee4b3a','#ff8a3c','#ffd23c'],['#7fc4e8','#cfe6ee','#5fa9d6'],['#ff7aa8','#fff','#b98cf0']][i];for(let j=0;j<3;j++){rr(g,x-36+j*25,-47,21,10,1,'#a96c38');for(let a=0;a<4;a++)ell(g,x-32+j*25+a*4.4,-49-(a%2)*2.5,3.6,3.5,F[(j+a)%3])}
  awn(g,x-47,x+47,-92,22,['#e8483f','#2f9a68','#f2a52c'][i],'#fff6e4',13);if(i<2)rr(g,x+45,-100,5,100,1,'#2f8f86')}
 rr(g,-60,-140,120,34,12,'#5a3428');rr(g,-56,-136,112,26,9,open?'#d9483f':'#8a7a6c');text(g,'Chợ',0,-122.5,20,'#fff6df');
 for(let i=0;i<11;i++){const x=-140+i*28;poly(g,['#e8483f','#ffc93c','#fff','#6a68d0','#ff9dbd'][i%5],[x-7,-103],[x+7,-103],[x,-91])}
 for(const[x,h]of[[-128,2],[122,3]]){for(let j=0;j<h;j++){rr(g,x-15,-15-j*14,32,14,1.5,'#c98a4c');g.fillStyle='#8f5a2e';g.fillRect(x-15,-9-j*14,32,1.6)}for(let a=0;a<5;a++)ell(g,x-9+a*5,-17-(h-1)*14-(a%2)*2,4,4,['#ff8a2b','#7fc653'][h%2])}}
function shop(g,w,h,C,label,n,open){ell(g,4,3,w*.56,8,'#4a3a5a44');rr(g,-w/2,-h,w,h+2,2,C[0]);rr(g,-w/2,-h,5,h,1,'#ffffff66');poly(g,C[1],[-w/2-7,-h+4],[-w/2+8,-h-30],[w/2-8,-h-30],[w/2+7,-h+4]);poly(g,'#ffffff22',[-w/2-7,-h+4],[-w/2+8,-h-30],[w*-.05,-h-30],[w*-.15,-h+4]);for(const s of[-1,1])win(g,s*w*.24,-h+16,18,24,n);awn(g,-w/2+3,w/2-3,-62,14,C[2],'#fff6e4',13);rr(g,-w*.4,-42,w*.42,32,2,'#fff8ea');rr(g,-w*.4+3,-39,w*.42-6,26,1,n>.4&&open?'#ffd98a':'#9fc9d6');rr(g,w*.1,-44,w*.27,46,[6,6,0,0],'#6b3d28');rr(g,w*.13,-38,w*.21,18,2,'#a9d3de');rr(g,-w*.4,-83,w*.8,18,5,'#5a3428');text(g,label,0,-73.5,12.5,'#fff6df')}
/** Trung tâm thương mại: ba tầng kính, chân giữa (0,0). */
function mallArt(g,n){const L=n>.4;ell(g,4,3,78,9,'#4a3a5a55');rr(g,-66,-168,132,170,5,'#fbe6ec');rr(g,-66,-168,7,170,3,'#fff');rr(g,-72,-174,144,10,4,'#e07a9d');rr(g,-72,-174,144,4,2,'#f6b3c8');
 for(let j=0;j<2;j++){const y=-134+j*42;g.fillStyle=L?grad(g,y,y+34,'#ffeab0','#ffc46a'):grad(g,y,y+34,'#8fd3ea','#d9f4f6');g.fillRect(-58,y,116,34);for(let i=1;i<5;i++)rr(g,-58+i*23.2-1.2,y,2.4,34,0,'#fff');if(!L)for(const x of[-50,20])poly(g,'#ffffff77',[x,y+34],[x+14,y],[x+24,y],[x+10,y+34]);rr(g,-62,y+34,124,5,1,'#e8b44e')}
 for(const s of[-1,1]){rr(g,s*41-18,-42,36,34,3,'#fff');rr(g,s*41-15,-39,30,28,2,L?'#ffd98a':'#a9dcea');rr(g,s*41-9,-22,18,4,2,'#c9688a');rr(g,s*41-7,-18,3,8,0,'#8a4a5e');rr(g,s*41+4,-18,3,8,0,'#8a4a5e')}
 rr(g,-19,-46,38,48,[9,9,0,0],'#c9587f');rr(g,-15,-42,30,44,[6,6,0,0],L?'#ffe3a0':'#bfe8f5');rr(g,-1,-42,2,44,0,'#c9587f');awn(g,-64,64,-58,13,'#f0487a','#fff',12);rr(g,-26,1,52,5,2,'#d9cbc4');
 rr(g,-54,-160,108,22,8,'#a8325c');rr(g,-51,-157,102,16,6,'#ffcf4a');text(g,'TTTM',0,-148.500,14.5,'#7a1f42');
 line(g,'#e8b44e',2.5,[0,-174],[0,-192]);poly(g,'#ffcf4a',...[...Array(10)].map((_,j)=>{const a=-1.571+j*.6283,r=j%2?5:11;return[Math.cos(a)*r,-198+Math.sin(a)*r]}));for(const x of[-50,50]){line(g,'#fff',2,[x,-174],[x,-196]);poly(g,x<0?'#8fd0ea':'#ffd23c',[x,-196],[x+17,-190],[x,-184])}}
function tower(g,n,t=0){rr(g,-24,-196,48,198,2,'#f0dcc0');rr(g,-24,-196,7,198,1,'#fff4de');for(let i=0;i<12;i++)rr(g,i%2?12:-22,-186+i*16,10,8,1,'#e0c7a4');poly(g,'#4f9aa0',[-31,-194],[0,-240],[31,-194]);poly(g,'#6db5b8',[-31,-194],[0,-240],[-8,-194]);line(g,'#8a5a2a',2,[0,-240],[0,-252]);ell(g,0,-253,3,3,'#ffcf4a');rr(g,-28,-198,56,7,2,'#c9a877');ell(g,0,-168,18,18,'#8a5a3a');ell(g,0,-168,15,15,n>.4?'#fff0b8':'#fffaf0');for(let i=0;i<12;i++)ell(g,Math.sin(i*.5236)*12,-168-Math.cos(i*.5236)*12,1,1,'#5a3428');line(g,'#5a3428',2.4,[0,-168],[5,-175]);line(g,'#5a3428',1.8,[0,-168],[-3,-179]);win(g,0,-132,14,20,n,false);win(g,0,-96,14,20,n,false)}

const wob=(t,calm,v,p,a)=>calm?0:Math.sin(t*v+p)*a;
const mini=f=>(g,w,h)=>{g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.scale(w/120,h/80);f(g);g.restore()};
export const city={id:'city',n:'Thành phố',price:0,say:'Phố nhỏ có nhà hàng, chợ sáng, tháp đồng hồ và xe điện.',
 layout({W,H,HZ}){const D=H-HZ,b=HZ+66,P=(x,f)=>({x:W*x,y:HZ+D*f});
  const O={b,rest:{x:W*.2,y:b+8,w:230,h:196},tower:{x:W*.36,y:b-6},hall:{x:W*.73,y:b+8,w:310,h:176},shops:[{x:W*.012,y:b,w:104},{x:W*.474,y:b+4,w:136,h:176},{x:W*.96,y:b,w:104}],fount:P(.44,.66),lamps:[[.388,.3],[.56,.3],[.87,.36],[.05,.52]].map(p=>P(...p)),trees:[[.09,.33],[.835,.31],[.965,.64],[.018,.88]].map(p=>P(...p)),benches:[[.29,.6],[.6,.6]].map(p=>P(...p)),track:HZ+D*.47,k:1};
  O.gate={x:W*.13,y:HZ+D*.84,w:132,h:92};O.lamp=O.lamps;
  O.solid=[{x:O.fount.x,y:O.fount.y,rx:88,ry:26},...O.lamps.map(o=>({...o,rx:14,ry:8})),...O.trees.map(o=>({...o,rx:20,ry:9})),...O.benches.map(o=>({...o,rx:36,ry:10})),{x:O.gate.x,y:O.gate.y,rx:26,ry:9}];return O},
 paint(g,{W,H,HZ,O,n=0,name='',bien=0,sao=1,rong=0,sonQ}){const D=H-HZ,b=O.b,r=rng(41);
  g.fillStyle=n>.5?grad(g,0,b,'#232a5c','#6b5a9a','#e59a8a'):grad(g,0,b,'#6fc3ee','#c8ecf6','#fff0d8');g.fillRect(0,0,W,b);if(n>.5)ell(g,W*.52,HZ*.42,15,15,'#fff6d0');else{ell(g,W*.52,HZ*.42,20,20,'#fffbe0');for(const[x,y,q]of[[.12,.3,.9],[.33,.2,.7],[.78,.24,.9],[.95,.42,.7]])cloud(g,W*x,HZ*y,q)}
  // phố xa hai lớp
  for(const[y,f,hh]of[[0,n>.5?'#4a4a86':'#b7dcea',96],[10,n>.5?'#3b3b70':'#9cc9dc',62]])for(let x=-10;x<W;){const w=26+r()*34,h=hh*(.6+r()*.7);rr(g,x,b-h-20,w-3,h+30+y,2,f);if(r()<.4)poly(g,f,[x-2,b-h-19],[x+w/2,b-h-36],[x+w,b-h-19]);for(let j=0;j<4;j++)for(let i=0;i<2;i++)if(r()<.6)rr(g,x+6+i*12,b-h-10+j*15,5,7,1,n>.5?'#ffd98a99':'#ffffff66');x+=w}
  // nền quảng trường
  g.fillStyle='#d9c9bf';g.fillRect(0,b-2,W,H);g.fillStyle='#b9a8a0';g.fillRect(0,b+12,W,6);
  for(let y=b+18,j=0;y<H;j++){const p=(y-b)/D,h=11+p*11,w=32+p*20;for(let x=-(j%2)*w/2;x<W;x+=w)rr(g,x+1,y+1,w-2,h-2,3,['#eadbd0','#e3d1c5','#f0e4da','#dcc9bd','#e8d8e0'][r()*5|0]);y+=h}
  // đường ray xe điện
  const ty=O.track;g.fillStyle='#b5a49c';g.fillRect(0,ty-13,W,30);for(let x=0;x<W;x+=20)rr(g,x,ty-10,12,24,1,'#a39189');for(const a of[-6,9]){g.fillStyle='#6f6a78';g.fillRect(0,ty+a,W,3);g.fillStyle='#d9dbe6';g.fillRect(0,ty+a,W,1)}
  const at=(o,f,k=1)=>{g.save();g.translate(o.x,o.y);g.scale(k,k);f();g.restore()};
  at(O.shops[0],()=>shop(g,104,128,['#c9d8f2','#6a7fb8','#6a68d0'],'',n,0));at(O.shops[1],()=>mallArt(g,n));at(O.shops[2],()=>shop(g,104,124,['#ffdce4','#c9688a','#f0487a'],'Sắp mở',n,0));at(O.tower,()=>tower(g,n));at(O.rest,()=>bistroArt(g,name,n,{l:bien,st:sao,z:rong,C:sonQ}),.98+rong*.03);at(O.hall,()=>hall(g,true,n),.98)},
 live(){},
 objects(O){const L=[],add=(o,f)=>L.push({y:o.y,draw:(g,{t=0,calm,n=0}={})=>f(g,o,t,calm,n)});
  for(const o of O.lamps)add(o,(g,o,t,c,n)=>lamp(g,o.x,o.y,n));O.trees.forEach((o,i)=>add(o,(g,o,t,c)=>{g.save();g.translate(o.x,o.y);g.rotate(wob(t,c,.9,i,.012));tree(g,0,0,.9+i%2*.2,i%2?['#d98aa8','#ffb3cc','#ffe0ea']:undefined);g.restore()}));
  for(const o of O.benches)add(o,(g,o)=>{ell(g,o.x+2,o.y+1,34,6,'#4a3a5a44');for(const s of[-1,1])rr(g,o.x+s*24-2,o.y-16,4,17,1,'#3f5560');for(let i=0;i<2;i++)rr(g,o.x-31,o.y-18+i*4,62,3.4,1,'#c98a4c');for(let i=0;i<2;i++)rr(g,o.x-31,o.y-33+i*6,62,4.6,1,'#d99a5c')});
  add(O.fount,(g,f,t,calm)=>{ell(g,f.x,f.y+4,92,26,'#4a3a5a33');ell(g,f.x,f.y,84,24,'#b9a8a8');ell(g,f.x,f.y-5,84,24,'#e6dcd8');ell(g,f.x,f.y-6,74,19,'#4fb0d6');ell(g,f.x-10,f.y-9,52,11,'#8fdcf0');for(let i=0;i<2;i++){const q=calm?.5:(t*.5+i/2)%1;g.globalAlpha=(1-q)*.6;g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.ellipse(f.x+(i?34:-34),f.y-7,6+q*20,2+q*6,0,0,TAU);g.stroke()}g.globalAlpha=1;rr(g,f.x-9,f.y-44,18,38,3,'#cfc2bc');ell(g,f.x,f.y-44,34,9,'#b9a8a8');ell(g,f.x,f.y-47,34,9,'#e6dcd8');ell(g,f.x,f.y-48,28,6,'#8fdcf0');g.save();g.translate(f.x,f.y-52);poly(g,'#ff8a2b',[-10,-30],[10,-30],[3,0],[-3,0]);poly(g,'#ffb05a',[-7,-29],[-2,-29],[-1,-6]);for(const a of[-9,0,9])line(g,'#4fa03f',4,[0,-30],[a,-46+Math.abs(a)*.6]);g.restore();const w=wob(t,calm,5,0,2);for(const s of[-1,1])for(const q of[1,1.6]){g.strokeStyle='#dff6ffcc';g.lineWidth=2.6;g.beginPath();g.moveTo(f.x+s*6,f.y-56);g.quadraticCurveTo(f.x+s*22*q,f.y-74+w,f.x+s*36*q,f.y-10);g.stroke()}});
  add(O.gate,(g,o)=>{ell(g,o.x+3,o.y+2,26,6,'#4a3a5a44');rr(g,o.x-5,o.y-86,10,88,3,'#7a4a22');poly(g,'#2b6a33',[o.x+58,o.y-77],[o.x-44,o.y-77],[o.x-64,o.y-61],[o.x-44,o.y-45],[o.x+58,o.y-45]);poly(g,'#3f9246',[o.x+58,o.y-80],[o.x-44,o.y-80],[o.x-64,o.y-64],[o.x-44,o.y-48],[o.x+58,o.y-48]);text(g,'Nông trại',o.x+2,o.y-63,17,'#fff')});
  // xe điện: vào từ bên phải, dừng một lúc rồi đi tiếp
  L.push({y:O.track+12,draw:(g,{t=0,calm,n=0}={})=>{const W=O.hall.x/.73,S=W*.76,u=calm?18:t%52,e=q=>q*q*(3-2*q),x=u<10?S+(W+150-S)*(1-e(u/10)):u<30?S:u<42?S-(S+160)*e((u-30)/12):null;if(x==null)return;const y=O.track+10,b=u>10&&u<30||calm?0:Math.sin(t*11)*.7;
   ell(g,x,y+5,104,8,'#4a3a5a44');g.save();g.translate(0,b);rr(g,x-100,y-66,200,62,[14,14,6,6],'#f2c04a');rr(g,x-100,y-32,200,28,[0,0,6,6],'#d9483f');rr(g,x-106,y-74,212,12,6,'#fff1d8');for(let i=0;i<6;i++)rr(g,x-90+i*31,y-58,25,22,3,n>.5?'#ffe9a8':'#bfe6f0');rr(g,x-14,y-60,28,54,3,'#b7392f');rr(g,x-11,y-56,10,28,2,'#bfe6f0');rr(g,x+1,y-56,10,28,2,'#bfe6f0');text(g,'TRACEN',x+56,y-18,13,'#fff1d8');line(g,'#3f5560',2,[x-20,y-74],[x,y-96],[x+20,y-74]);g.restore();for(const a of[-68,-44,44,68]){ell(g,x+a,y-2,8,8,'#3b3f55');ell(g,x+a,y-2,3.4,3.4,'#c3c6cf')}}});return L},
 lights:O=>[...O.lamps.map(o=>[o.x,o.y-84,95]),[O.rest.x,O.rest.y-60,170],[O.hall.x,O.hall.y-60,190],[O.shops[1].x,O.shops[1].y-60,130]],
 thumb:mini(g=>{g.save();g.scale(120/1000,120/1000);const e={W:1000,H:667,HZ:180};city.paint(g,{...e,O:city.layout(e),n:0,name:'Nhà hàng'});for(const o of city.objects(city.layout(e)))o.draw(g,{calm:true});g.restore()})};
