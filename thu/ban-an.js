// BÀN ĂN NGOÀI SÂN: 13 cấp (S.up.trough 0-12). Cấp 0-5 là bàn dài cũ, từ 100 phần trở lên mỗi cấp một hình dạng.
// Toạ độ mọi hình tính từ gốc bàn (O.trough): x giữa bàn, y=0 là chân mép trước, lên trên là số âm. Bàn mới rộng tối đa 190.
// Phần tĩnh và món ăn vẽ sẵn vào canvas đệm, chỉ vẽ lại khi món đổi. Hàm ic phải nhận thêm ngữ cảnh ở cuối: ic(k,x,y,cỡ,g), trả về true khi hình đã tải xong.

/** [số phần, giá lên cấp này, dài gấp mấy bàn 156, tên, câu tả]. */
export const BAN=[
 [5,0,1,'Bàn nhỏ','Bàn gỗ trải khăn hồng'],
 [12,90,1,'Bàn dài','Vẫn bàn cũ, bày khít hơn'],
 [20,220,1.12,'Bàn dài thêm ghế','Kê dài ra một chút'],
 [40,600,1.26,'Bàn hai hàng món','Có thêm hàng món phía sau'],
 [60,1100,1.4,'Bàn họp mặt','Đủ chỗ cho cả nhà'],
 [80,1800,1.52,'Bàn liên hoan','Dài gần hết sân'],
 [100,2600,1.22,'Bàn tròn ba tầng','Bàn tròn lớn, giữa là giá bánh ba tầng'],
 [150,4000,1.22,'Bàn bậc thang','Ba bậc món ăn, hai bên có chậu hoa'],
 [250,7000,1.22,'Quầy buffet','Quầy hình cung có mái bạt sọc'],
 [400,12000,1.22,'Tiệc tháp bánh','Bánh kem bốn tầng đứng giữa bàn tiệc'],
 [600,20000,1.22,'Đài phun nước ngọt','Bàn vòng quanh đài phun coca và nước cam'],
 [800,32000,1.22,'Bàn hoàng gia','Rèm nhung, cột vàng và đèn chùm'],
 [1000,50000,1.22,'Đại tiệc lều hoa','Lều lớn treo cờ, đèn dây và hoa']];
export const MOI=6; // từ cấp này là hình dạng mới
const so=cap=>Math.max(0,Math.min(BAN.length-1,Math.floor(+cap)||0)),TAU=Math.PI*2;
const CAO=[0,0,0,0,0,0,142,150,166,160,164,190,192];
/** Vùng bàn: rộng w, cao h tính từ mép trước lên. rong là hệ số dài của bàn cũ (màn hình hẹp thì ngắn lại). */
export const khungBan=(cap,rong)=>{cap=so(cap);return cap<MOI?{w:164*(rong||BAN[cap][2]),h:60}:{w:190,h:CAO[cap]}};
/** Bấm trúng bàn, dx dy tính từ gốc. Bàn cao chỉ nhận phần thân, chừa ngọn lều cho nhà phía sau. */
export const trungBan=(cap,dx,dy,rong)=>{const k=khungBan(cap,rong);return Math.abs(dx)<k.w/2&&dy<16&&dy>-(so(cap)<MOI?60:Math.min(k.h,130))};
/** Một chỗ đứng ăn ngẫu nhiên quanh mép trước, bàn mới thì có cả hai bên. */
export function choAn(cap,rong){cap=so(cap);const R=Math.random;if(cap<MOI)return{dx:(R()*116-58)*(rong||BAN[cap][2]),dy:24};
 return R()<.72?{dx:R()*164-82,dy:22+R()*12}:{dx:(R()<.5?-1:1)*(106+R()*10),dy:8+R()*12}}
/** Đèn ban đêm của bàn: [dx,dy,bán kính] hoặc null. */
export const denBan=cap=>[,,,,,,,,[0,-96,105],[0,-120,80],[0,-80,95],[0,-118,125],[0,-108,140]][so(cap)]||null;

/* ---------- Nét vẽ chung ---------- */
const ell=(g,x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const net=(g,m,w,f)=>{g.strokeStyle=m;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();f(g);g.stroke()};
const doc=(g,y0,y1,...m)=>{const q=g.createLinearGradient(0,y0,0,y1);m.forEach((c,i)=>q.addColorStop(i/(m.length-1),c));return q};
const ngang=(g,x0,x1,...m)=>{const q=g.createLinearGradient(x0,0,x1,0);m.forEach((c,i)=>q.addColorStop(i/(m.length-1),c));return q};
const VANG=['#fff0b0','#ffcf4d','#d9922a'];
const bong=(g,w)=>ell(g,3,4,w,13,'#2f7a3366');
/** Bàn tròn phủ khăn: mặt ở cy, bán kính rx ry, khăn rủ h. */
function tron(g,cy,rx,ry,h,[a,b,mep,vien],mat='#fff'){
 g.beginPath();g.moveTo(-rx,cy);g.lineTo(-rx+2,cy+h);g.ellipse(0,cy+h,rx-2,ry,0,Math.PI,0,true);g.lineTo(rx,cy);g.closePath();g.fillStyle=ngang(g,-rx,rx,b,a,a,b);g.fill();
 const n=Math.round(rx/5.6);for(let i=0;i<=n;i++){const u=Math.PI*(i+.5)/(n+1),x=Math.cos(u),y=Math.sin(u);if(i<n){const v=Math.PI*(i+1)/(n+1);net(g,b,1.6,g=>{g.moveTo(Math.cos(v)*rx,cy+4+Math.sin(v)*ry);g.lineTo(Math.cos(v)*(rx-2),cy+h-1+Math.sin(v)*ry)})}ell(g,x*(rx-2),cy+h+y*ry-1,Math.max(2.6,Math.PI*rx/(n+1)/2*Math.max(.45,y)),4.4,mep)}
 ell(g,0,cy+1.5,rx+1.5,ry+1,vien);ell(g,0,cy,rx,ry,'#fff6f8');ell(g,0,cy,rx-3,ry-2.4,mat);net(g,mep,1.2,g=>g.ellipse(0,cy,rx-7,ry-4.5,0,0,TAU))}
/** Bậc kê món: mặt trên sâu d, mặt trước cao h, mép khăn lượn sóng. */
function bac(g,w,y,d,h,[mat,than,mep],song=true){poly(g,mat,[-w/2+7,y-d],[w/2-7,y-d],[w/2,y],[-w/2,y]);rr(g,-w/2,y,w,h,[0,0,4,4],than);rr(g,-w/2,y-1,w,4,2,mep);if(song){const n=Math.round(w/11),k=w/n;for(let i=0;i<n;i++){g.fillStyle=mep;g.beginPath();g.arc(-w/2+k*(i+.5),y+2,k/2,0,Math.PI);g.fill()}}}
const dia=(g,x,y,a,b,m='#fff',v='#e9b7c6')=>{ell(g,x,y+1.6,a,b,v);ell(g,x,y,a,b,m);ell(g,x,y,a*.8,b*.7,'#ffffffcc')};
const hoa=(g,x,y,r,m,n='#ffc93c')=>{for(let i=0;i<5;i++)ell(g,x+Math.cos(i*TAU/5-1.57)*r,y+Math.sin(i*TAU/5-1.57)*r,r*.82,r*.82,m);ell(g,x,y,r*.62,r*.62,n)};
const la=(g,x,y,a,q,m='#58ad5c')=>{g.save();g.translate(x,y);g.rotate(q);ell(g,a/2,0,a/2,a/4.4,m);g.restore()};
const bo=(g,x,y,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);for(const[a,b,q]of[[-2,0,-2.7],[2,0,-.4],[0,-2,-1.5],[-3,-2,-2.1],[3,-2,-1]])la(g,a,b,13,q);hoa(g,-7,-5,3.6,'#f58fae');hoa(g,7,-5,3.6,'#b99cf0');hoa(g,0,-3,3.9,'#fff');hoa(g,-3,-11,3.5,'#ffd25e','#e59a1c');hoa(g,4.5,-11,3.5,'#ff9d7a');g.restore()};
const tim=(g,x,y,r,m)=>{g.fillStyle=m;g.beginPath();g.moveTo(x,y+r);g.bezierCurveTo(x-r*1.7,y-r*.2,x-r*.9,y-r*1.3,x,y-r*.4);g.bezierCurveTo(x+r*.9,y-r*1.3,x+r*1.7,y-r*.2,x,y+r);g.fill()};
/** Tháp đĩa: T là [y, bán kính ngang] từ dưới lên; món mỗi tầng vẽ ngay sau đĩa tầng đó. */
function thap(g,F,x,y0,T,L,m='#fff',v='#e9b7c6'){const cao=T[T.length-1][0];rr(g,x-2,cao-7,4,y0-cao+7,2,ngang(g,x-2,x+2,...VANG));ell(g,x,y0,9,3,VANG[2]);ell(g,x,y0-1,9,3,VANG[1]);T.forEach(([y,a],i)=>{rr(g,x-1.8,y-7,3.6,7,1,VANG[1]);dia(g,x,y,a,a*.27,m,v);F(L+i)})}

/* ---------- Chỗ đặt món: [x, y mặt đĩa, cỡ, lớp vẽ] ---------- */
const cung=(x,y,a,b,n,u0,u1,s,L)=>Array.from({length:n},(_,i)=>{const u=n<2?(u0+u1)/2:u0+(u1-u0)*i/(n-1);return[x+Math.cos(u)*a,y+Math.sin(u)*b,s,L]});
/** Như cung nhưng cách đều theo chiều ngang, nhìn đều mắt hơn ở mép trước. */
const vong=(y,a,b,n,s,L,dau=1)=>Array.from({length:n},(_,i)=>{const u=n<2?0:-1+2*i/(n-1);return[u*a,y+dau*b*Math.sqrt(Math.max(0,1-(u*.97)**2)),s,L]});
const hang=(w,y,n,s,L)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*w/n,y,s,L]);
const PI=Math.PI,thapCho=(x,T,N,s,L)=>T.flatMap(([y,a],i)=>cung(x,y,a*.74,a*.17,N[i],PI-.25,.25,s[i]||s,L+i));

const HONG=['#ffd9e4','#f7b3c8','#f58fae','#e98aa6'],TIM=['#a987e6','#8763c9','#ffcf4d','#d9922a'],KEM=['#fff3d6','#f2dcae','#c9a6ee','#d8b777'],XANH=['#c9efd9','#9fd8b9','#ff9db5','#7fc39f'],DO=['#ff9db0','#ea7893','#fff','#d9617e'];
const T6=[[-66,38],[-90,27],[-111,16]],T9=[[-62,23],[-80,17],[-96,11]],T10=[[-68,19],[-84,14],[-98,9]];
const KIEU={
 /* 100: bàn tròn, giá bánh ba tầng */
 6:{cho:[...vong(-50,70,16,8,18,'a',-1),...thapCho(0,T6,[6,4,2],[17,16,15],'t'),...vong(-46,78,17,9,21,'c')],
  ve(g,F){bong(g,94);tron(g,-47,91,24,27,HONG);F('a');thap(g,F,0,-46,T6,'t','#fff','#f58fae');tim(g,0,-124,7,'#f0487a');tim(g,-1.8,-125.5,2.4,'#ff9dbd');F('c')}},
 /* 150: ba bậc */
 7:{cho:[...hang(98,-103,5,19,'c'),...hang(142,-67,7,20,'b'),...hang(160,-35,8,16,'a'),...hang(178,-25,9,20,'a2')],
  ve(g,F){bong(g,95);rr(g,-46,-140,5,40,2,'#8a5a2f');rr(g,41,-140,5,40,2,'#8a5a2f');net(g,'#58ad5c',4,g=>{g.moveTo(-44,-134);g.quadraticCurveTo(0,-152,44,-134)});for(let i=0;i<9;i++){const u=i/8*2-1;hoa(g,u*44,-134-9*(1-u*u),i%2?3.4:4.2,['#f58fae','#fff','#ffd25e'][i%3],i%3===2?'#e59a1c':'#ffc93c')}
   bac(g,112,-98,14,20,['#fff7fa','#f8c0d1','#f58fae']);F('c');bac(g,152,-62,16,22,['#fffbea','#fbe2a6','#f3bd55']);F('b');bac(g,190,-22,20,26,['#f3fff7','#bfe8cf','#7fc99f']);
   for(const x of[-85,85]){rr(g,x-7,-50,14,13,3,'#c8703f');rr(g,x-8.500,-52,17,5,2,'#e08a55');bo(g,x,-54,.95)}F('a');F('a2')}},
 /* 250: quầy cung mái bạt */
 8:{cho:[...hang(116,-97,7,18,'k2'),...hang(124,-77,7,18,'k1'),...vong(-59,66,15,10,16,'b'),...vong(-55,83,25,11,20,'c')],
  ve(g,F){bong(g,94);for(const x of[-84,84])rr(g,x-3,-140,6,90,2,ngang(g,x-3,x+3,'#d9a067','#a5662f'));
   rr(g,-66,-96,132,46,4,'#b9794a');rr(g,-66,-96,132,5,2,'#d9a067');rr(g,-70,-76,140,6,2,'#d9a067');rr(g,-62,-91,124,15,2,'#8f5a34');F('k2');rr(g,-62,-70,124,16,2,'#8f5a34');F('k1');
   /* mặt quầy cong ôm phía trước */
   g.beginPath();g.moveTo(-93,-60);g.lineTo(-92,-34);g.bezierCurveTo(-84,14,84,14,92,-34);g.lineTo(93,-60);g.bezierCurveTo(84,-16,-84,-16,-93,-60);g.fillStyle=ngang(g,-93,93,'#e98aa6','#ffd0de','#ffe3ec','#ffd0de','#e98aa6');g.fill();
   for(let i=-7;i<8;i++){const u=i/8,x=u*92;net(g,'#f58fae99',2,g=>{g.moveTo(x,-26-34*u*u*u*u-1);g.lineTo(x*.99,1-24*u*u*u*u-6)})}
   g.beginPath();g.moveTo(-94,-62);g.bezierCurveTo(-84,-12,84,-12,94,-62);g.lineTo(58,-66);g.bezierCurveTo(50,-46,-50,-46,-58,-66);g.closePath();g.fillStyle='#e0a15f';g.fill();
   g.beginPath();g.moveTo(-94,-65);g.bezierCurveTo(-84,-16,84,-16,94,-65);g.lineTo(58,-68);g.bezierCurveTo(50,-50,-50,-50,-58,-68);g.closePath();g.fillStyle='#fff8ee';g.fill();
   F('b');F('c');
   /* mái bạt */
   const n=11,X=(i,w)=>-w+2*w*i/n,Y=(x,w)=>9*(1-(x/w)**2);rr(g,-74,-161,148,5,2,'#a5662f');for(let i=0;i<n;i++){const f=i%2?'#fff':'#f58fae',a=X(i,76),b=X(i+1,76),p=X(i,96),q=X(i+1,96),m=(p+q)/2;poly(g,f,[a,-164+Y(a,76)*.5],[b,-164+Y(b,76)*.5],[q,-131+Y(q,96)],[p,-131+Y(p,96)]);g.beginPath();g.ellipse(m,-131.500+Y(m,96),(q-p)/2,8,0,0,PI);g.fillStyle=i%2?'#ffe9ef':'#e9738f';g.fill()}
   net(g,'#ffffffaa',2,g=>{g.moveTo(-76,-163);g.quadraticCurveTo(0,-154,76,-163)});for(const x of[-84,84])ell(g,x,-140,4.500,4.500,'#ffcf4d')}},
 /* 400: tháp bánh kem */
 9:{cho:[...vong(-50,78,15,8,16,'a',-1),...thapCho(-66,T9,[4,3,1],[15,14,14],'l'),...thapCho(66,T9,[4,3,1],[15,14,14],'r'),...cung(0,-70,35,8.500,5,PI-.05,.05,13,'b1'),...cung(0,-90,27,6.500,4,PI-.05,.05,12.500,'b2'),...cung(0,-109,19,5,3,PI-.05,.05,12,'b3'),...vong(-46,82,18,10,20,'c')],
  ve(g,F){bong(g,96);tron(g,-47,94,24,27,KEM);for(let i=-3;i<4;i++){const x=i*25;net(g,'#b98cf0',2,g=>{const y=-20-6*(i/3)**2*2;g.moveTo(x-12,y-2);g.quadraticCurveTo(x,y+12,x+12,y-2)})}F('a');
   const T=[[-50,40,20,'#ffc4d6','#f7a3bd'],[-70,31,20,'#fff6e6','#f1dfc0'],[-90,23,19,'#c9efd9','#a4dcc0'],[-109,15,16,'#ffe39a','#f4c65f']];ell(g,0,-48,46,11,'#d9922a');ell(g,0,-50,46,11,'#fff0b0');
   T.forEach(([y,r,h,a,b],i)=>{const e=r*.25;g.beginPath();g.moveTo(-r,y-h);g.lineTo(-r,y);g.ellipse(0,y,r,e,0,PI,0,true);g.lineTo(r,y-h);g.closePath();g.fillStyle=ngang(g,-r,r,b,a,a,b);g.fill();ell(g,0,y-h,r,e,'#fffdf8');const n=Math.round(r/3.4);for(let k=0;k<n;k++){const u=PI*(k+.5)/n,x=Math.cos(u)*r*.97,z=Math.sin(u)*e;rr(g,x-2.700,y-h+z-2,5.400,k%2?10:6.500,2.700,'#fffdf8')}for(let k=0;k<=n;k++){const u=PI*k/n;ell(g,Math.cos(u)*r,y+Math.sin(u)*e,2.300,2.300,i%2?'#f58fae':'#fff')}if(i)F('b'+i)});
   ell(g,0,-128,7,6,'#e8344f');la(g,0,-133,6,-2.600);la(g,0,-133,6,-.5);rr(g,-1.500,-146,3,13,1,'#8fc7f2');
   thap(g,F,-66,-46,T9,'l','#fff','#c9a6ee');thap(g,F,66,-46,T9,'r','#fff','#c9a6ee');F('c')}},
 /* 600: đài phun nước ngọt */
 10:{cho:[...cung(0,-54,76,22,9,PI+.45,TAU-.45,16,'a'),...thapCho(-76,T10,[3,2,1],[15,14,13],'l'),...thapCho(76,T10,[3,2,1],[15,14,13],'r'),...vong(-47,64,13.500,10,16,'b'),...vong(-45,80,22,11,20,'c')],
  ve(g,F){bong(g,96);tron(g,-51,95,31,25,XANH,'#fffdf4');F('a');
   const be=(y,r,h,nuoc,sang)=>{const e=r*.28;g.beginPath();g.moveTo(-r,y);g.bezierCurveTo(-r,y+h,-r*.5,y+h+e,0,y+h+e);g.bezierCurveTo(r*.5,y+h+e,r,y+h,r,y);g.closePath();g.fillStyle=ngang(g,-r,r,'#b9b4d6','#f2f0fb','#d3cfe8','#a8a2ca');g.fill();ell(g,0,y,r,e,'#f7f5ff');ell(g,0,y+.8,r-3.500,e-1.600,nuoc);ell(g,-r*.3,y-.2,r*.34,e*.25,sang)};
   const chay=(x,y0,y1,d,m)=>{for(const k of[-1,1])net(g,m,3.200,g=>{g.moveTo(k*x,y0);g.quadraticCurveTo(k*(x+d),y0+4,k*(x+d),y1)})};
   be(-64,50,9,'#ffa63d','#ffe0a0');rr(g,-6,-104,12,42,3,ngang(g,-6,6,'#c4bfde','#fff','#aaa4cc'));chay(28,-103,-66,9,'#ffb14fdd');chay(14,-99,-62,6,'#ffc774cc');be(-104,31,8,'#7a3b22','#c98a62');rr(g,-4,-134,8,30,2,ngang(g,-4,4,'#c4bfde','#fff','#aaa4cc'));chay(14.500,-134,-106,7,'#8a4527dd');be(-134,17,6,'#7a3b22','#c98a62');net(g,'#a85a35cc',2.600,g=>{for(const k of[-1,1]){g.moveTo(0,-138);g.quadraticCurveTo(k*2,-158,k*6,-152);g.quadraticCurveTo(k*9,-148,k*10,-136)}});for(const x of[-44,44])hoa(g,x,-56,3.400,'#f58fae');
   thap(g,F,-76,-50,T10,'l','#fff','#7fc99f');thap(g,F,76,-50,T10,'r','#fff','#7fc99f');F('b');F('c')}},
 /* 800: bàn hoàng gia */
 11:{cho:[...hang(108,-103,7,16,'k3'),...hang(134,-87,9,16,'k2'),...hang(158,-70,10,17,'k1'),...vong(-50,70,8,10,17,'b'),...vong(-44,82,16,11,20,'c')],
  ve(g,F){bong(g,96);g.beginPath();g.roundRect(-88,-158,176,122,[14,14,0,0]);g.fillStyle=doc(g,-158,-40,'#7b4fb3','#b58ae0','#e8c9f5');g.fill();for(let i=-3;i<4;i++)net(g,'#ffffff22',5,g=>{g.moveTo(i*22,-150);g.lineTo(i*22,-40)});
   /* rèm vén hai bên */
   for(const k of[-1,1]){g.beginPath();g.moveTo(k*88,-156);g.lineTo(k*34,-156);g.bezierCurveTo(k*40,-122,k*64,-108,k*74,-98);g.bezierCurveTo(k*66,-80,k*64,-60,k*62,-40);g.lineTo(k*88,-40);g.closePath();g.fillStyle=ngang(g,k*34,k*88,'#f0647f','#c93656','#e8536f','#a92746');g.fill();for(const u of[.25,.5,.75])net(g,'#8f1d3a55',1.800,g=>{g.moveTo(k*(34+54*u),-155);g.bezierCurveTo(k*(42+44*u),-124,k*(66+18*u),-108,k*(74+11*u),-98);g.lineTo(k*(63+24*u),-42)});rr(g,k*80-9,-101,18,5,2.500,VANG[1]);ell(g,k*73,-96,3.200,4.500,VANG[2])}
   for(const x of[-90,90]){rr(g,x-5,-160,10,164,2,ngang(g,x-5,x+5,...VANG));rr(g,x-7,-164,14,7,2,VANG[1]);rr(g,x-7,-4,14,8,2,VANG[2]);ell(g,x,-167,5,5,VANG[0])}
   rr(g,-92,-166,184,10,4,doc(g,-166,-156,...VANG));for(let i=0;i<7;i++){const x=-77+i*25.700;g.beginPath();g.moveTo(x-13,-157);g.quadraticCurveTo(x,-137,x+13,-157);g.fillStyle=i%2?'#e8536f':'#d23f5e';g.fill();net(g,VANG[1],1.800,g=>{g.moveTo(x-12.500,-156);g.quadraticCurveTo(x,-138,x+12.500,-156)})}for(let i=0;i<6;i++)ell(g,-64+i*25.700,-154,2.600,3.600,VANG[1]);
   poly(g,VANG[1],[-15,-165],[-18,-181],[-8,-174],[0,-187],[8,-174],[18,-181],[15,-165]);rr(g,-15,-168,30,4,2,VANG[2]);for(const[x,y]of[[-18,-181],[0,-187],[18,-181]])ell(g,x,y,2.400,2.400,'#fff0b0');ell(g,0,-172,2.600,2.600,'#e8344f');
   /* đèn chùm */
   net(g,VANG[2],1.800,g=>{g.moveTo(0,-148);g.lineTo(0,-126);g.moveTo(-26,-133);g.quadraticCurveTo(-14,-119,0,-126);g.quadraticCurveTo(14,-119,26,-133);g.moveTo(-13,-134);g.quadraticCurveTo(-7,-124,0,-127);g.quadraticCurveTo(7,-124,13,-134)});ell(g,0,-124,3.500,4,VANG[1]);for(const x of[-26,-13,0,13,26])rr(g,x-1.500,-139,3,6,1,'#fff');for(const x of[-18,-8,8,18])ell(g,x,-121,1.500,2.600,'#dff3ff');
   const B=['#fff0b0','#e9b949','#fff0b0'];bac(g,116,-101,8,14,B,false);F('k3');bac(g,146,-85,8,15,B,false);F('k2');bac(g,172,-68,8,20,B,false);F('k1');tron(g,-46,93,22,28,TIM,'#fffaf0');for(let i=-2;i<3;i++)if(i)tim(g,i*32,-7-i*i*1.500,3.600,VANG[1]);F('b');F('c')}},
 /* 1000: đại tiệc trong lều */
 12:{cho:[...hang(120,-99,8,15,'k3'),...hang(146,-84,10,15,'k2'),...hang(166,-69,11,16,'k1'),...vong(-53,72,8,11,17,'b'),...vong(-45,84,18,12,20,'c')],
  ve(g,F){bong(g,97);rr(g,-88,-130,176,96,4,doc(g,-130,-34,'#f3c1d2','#fff1e2'));for(let i=-4;i<5;i++)net(g,'#ffffff66',6,g=>{g.moveTo(i*20,-128);g.lineTo(i*20,-40)});
   for(const x of[-91,91])rr(g,x-3,-128,6,132,2,ngang(g,x-3,x+3,'#fff','#e8c9a0'));
   const B=m=>['#fffdf6',m[0],m[1]];bac(g,134,-97,8,14,B(['#c9efd9','#7fc99f']));F('k3');bac(g,160,-82,8,15,B(['#ffe7a8','#f3bd55']));F('k2');bac(g,180,-67,8,20,B(['#dcc8fa','#b38cec']));F('k1');
   tron(g,-46,94,24,26,DO);F('b');F('c');
   /* mái lều ba chóp */
   const D=[[-60,-157,34],[60,-157,34],[0,-176,46]];for(const[x,y,w]of D){const n=7,d=-126;for(let i=0;i<n;i++){const p=x-w+2*w*i/n,q=x-w+2*w*(i+1)/n,m=v=>x+(v-x)*.3,h=y+(d-y)*.55;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(m(p),h,p,d);g.lineTo(q,d);g.quadraticCurveTo(m(q),h,x,y);g.fillStyle=i%2?'#fff':x?'#f58fae':'#ef6f93';g.fill()}net(g,'#d9617e55',1.200,g=>{g.moveTo(x-w,d);g.quadraticCurveTo(x-w*.3,y+(d-y)*.55,x,y);g.quadraticCurveTo(x+w*.3,y+(d-y)*.55,x+w,d)});ell(g,x,y,3,3,'#ffcf4d')}
   const n=15,k=192/n;for(let i=0;i<n;i++){const x=-96+k*(i+.5);g.beginPath();g.roundRect(x-k/2,-129,k,8,1);g.ellipse(x,-121,k/2,6,0,0,PI);g.fillStyle=i%2?'#fff':'#f58fae';g.fill()}rr(g,-96,-130,192,3.500,1.700,'#ffcf4d');
   for(const x of[-86,86])bo(g,x,-114,.95);bo(g,0,-124,1.050);for(const x of[-91,91]){rr(g,x-7,-8,14,12,3,'#c8703f');rr(g,x-8,-10,16,4,2,'#e08a55');bo(g,x,-12,.95)}}}};
/* Thứ tự lên món: rải đều khắp bàn, nên bàn vơi thì chỗ nào cũng thưa. Trong mỗi lớp vẽ từ xa tới gần. */
for(const K of Object.values(KIEU)){const n=K.cho.length;K.cho.forEach((o,i)=>o.push((i*.61803+.3)%1));[...K.cho].sort((a,b)=>a[4]-b[4]).forEach((o,i)=>o[4]=i);K.lop={};for(const o of K.cho)(K.lop[o[3]]??=[]).push(o);for(const L of Object.values(K.lop))L.sort((a,b)=>a[1]-b[1]);K.nho=new Array(n).fill('');K.day=-1;K.bm=null;K.thieu=0}
/** Số chỗ có món khi bàn đang có n trên m phần. */
const soCho=(k,n,m)=>n<=0?0:Math.min(k,n,Math.max(Math.round(k*n/m),Math.min(3,n)));
export const choMon=(cap,n,m)=>KIEU[cap]?soCho(KIEU[cap].cho.length,n,m):0;

const TL=2.5,BX=112,BY=212,BW=224,BH=234; // canvas đệm: độ nét, gốc bàn nằm ở (BX,BY)
const lam=a=>{a.width=BW*TL;a.height=BH*TL;const g=a.getContext('2d');g.setTransform(TL,0,0,TL,BX*TL,BY*TL);g.imageSmoothingQuality='high';return g};
/** Phần tĩnh cắt thành từng tấm, giữa hai tấm là một lớp món. Chỉ giữ tấm của cấp đang dùng. */
function tam(K){for(const q of Object.values(KIEU))if(q!==K){q.tam=null;q.bm=null;q.day=-1}K.tam=[];const moi=()=>{const a=document.createElement('canvas');K.tam.push(a);return lam(a)};
 /* g giả: chuyển mọi lệnh vẽ sang tấm đang mở */
 let g=moi();const P=new Proxy({},{get:(_,k)=>{const v=g[k];return typeof v==='function'?v.bind(g):v},set:(_,k,v)=>{g[k]=v;return true}});
 K.ve(P,l=>{for(const[x,y,s]of K.lop[l]||[]){ell(g,x,y+.9,s*.5,s*.17,'#00000018');ell(g,x,y,s*.48,s*.16,'#fff');ell(g,x,y,s*.34,s*.1,'#f3e6ea')}K.tam.push(l);g=moi()})}
function dung(K,mon,n,k,ic){if(!K.tam)tam(K);if(!K.bm)lam(K.bm=document.createElement('canvas'));const g=K.bm.getContext('2d');g.clearRect(-BX,-BY,BW,BH);
 let thieu=false;for(const a of K.tam)if(typeof a==='string'){for(const[x,y,s,,h]of K.lop[a]||[])if(h<k&&ic(K.nho[h],x,y-s*.42,s,g)===false)thieu=true}else g.drawImage(a,-BX,-BY,BW,BH);
 K.thieu=thieu?20:0;K.day=k}

/* ---------- Phần động: vẽ thẳng mỗi khung hình ---------- */
const nen_=(c,x,y,t,s=1)=>{const k=.85+.15*Math.sin(t*9+x);ell(c,x,y-2.500*s,2.200*s,3.800*s*k,'#ffb02e');ell(c,x,y-1.800*s,1.100*s,2.100*s*k,'#fff3b8')};
const MCO=['#ffd25e','#8fd3b0','#f58fae','#9cc7f5'],MDEN=['#ffe27a','#ff9db5','#9fe0c0','#bcd4ff'];
const DONG={
 9(c,x,y,t){nen_(c,x,y-146,t,1.150)},
 10(c,x,y,t){for(let i=0;i<14;i++){const q=(t*.9+i/14)%1,k=i%2?1:-1,tren=i<5;const a=tren?k*q*13:k*(i%3?29+q*7:14+q*5),b=tren?-138-Math.sin(q*PI)*16:-102+q*q*36;c.globalAlpha=tren?.95:.85*(1-q*.5);ell(c,x+a,y+b,1.900,2.400,tren?'#a85a35':'#fff0c9')}c.globalAlpha=.5*(1-t*.6%1);c.strokeStyle='#fff';c.lineWidth=1.300;c.beginPath();c.ellipse(x,y-63,14+(t*.6%1)*28,3.500+(t*.6%1)*7,0,0,TAU);c.stroke();c.globalAlpha=1},
 11(c,x,y,t){for(let i=-2;i<3;i++)nen_(c,x+i*13,y-139,t+i)},
 12(c,x,y,t,n){for(let i=0;i<3;i++){const a=x+(i-1)*60,b=y-(i===1?176:157),s=Math.sin(t*3+i*1.700)*2.500;c.strokeStyle='#a5662f';c.lineWidth=1.600;c.beginPath();c.moveTo(a,b);c.lineTo(a,b-14);c.stroke();c.fillStyle=MCO[i];c.beginPath();c.moveTo(a,b-14);c.quadraticCurveTo(a+7,b-15+s,a+14,b-9.500+s);c.quadraticCurveTo(a+7,b-8+s,a,b-5);c.fill()}
  for(let i=1;i<15;i++){const a=x-96+12.8*i,h=y-118,s=n>.3?.75+.25*Math.sin(t*2.500+i*2):.55;if(n>.3){c.globalAlpha=.3*s;ell(c,a,h,6,6,'#fff2b0');c.globalAlpha=1}ell(c,a,h,2.200,2.700,MDEN[i%4])}}};

/** Bàn cũ (cấp 0-5), giữ nguyên từng nét. */
function banCu(c,x,y,T,n,m,w,ic){const X=78*w,sl=Math.round(4*w),kc=136*w/sl,ell=(g,x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};ell(c,x+3,y+7,84*w,12,'#2f7a3366');
 for(let i=0;i<sl;i++){const a=(i-(sl-1)/2)*kc;rr(c,x+a-11,y-32,22,6,3,'#c98a4c');rr(c,x+a-8,y-28,4,16,1,'#8a5a2f');rr(c,x+a+4,y-28,4,16,1,'#8a5a2f')}
 for(const a of w>1.2?[-X+12,-4,X-20]:[-X+12,X-20])rr(c,x+a,y-24,8,27,2,'#6d3f1b');poly(c,'#ffd0de',[x-X,y-34],[x+X,y-34],[x+X-4,y-10],[x-X+4,y-10]);c.fillStyle='#f58fae';{const k=Math.round(8*w),d=(2*X-8)/k;for(let i=0;i<k;i++){c.beginPath();c.arc(x-X+4+d*(i+.5),y-10,d/2,0,Math.PI);c.fill()}}
 ell(c,x,y-35,X+2,14,'#fff4f7');ell(c,x,y-36,X-3,11.5,'#fff');c.strokeStyle='#f58fae';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y-36,X-10,9,0,0,7);c.stroke();
 const k=Math.floor(6*w),hang=(k,t)=>{const it=n<=k,d=it?(t?0:n):k;for(let i=0;i<d;i++){const q=it?T[i]:T[Math.floor((i+t*.5)*n/k)],a=x+(i-(d-1)/2)*24;t?ic(q,a,y-57+(i%2)*3,23):ic(q,a,y-46+(i%2)*4,27)}};if(n>20)hang(k-1,1);hang(k,0);
 rr(c,x-27,y-27,54,17,7,'#fff');c.fillStyle='#14381f';c.font='700 13px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(n+'/'+m,x,y-17.5)}

/** Vẽ bàn. mon: mảng id món (S.table); n, m: đang có và tối đa; ic(k,x,y,cỡ,g): vẽ hình món lên g; t: giây; night 0-1; rong: hệ số dài cho bàn cũ. */
export function veBan(c,{x,y,cap,mon,n=mon.length,m=BAN[so(cap)][0],ic,t=0,calm=false,night=0,rong}){cap=so(cap);if(cap<MOI)return banCu(c,x,y,mon,n,m,rong||BAN[cap][2],ic);
 const K=KIEU[cap],k=soCho(K.cho.length,n,m);let doi=k!==K.day;for(let i=0;i<k;i++){const q=mon[Math.floor(i*n/k)];if(K.nho[i]!==q){K.nho[i]=q;doi=true}}
 if(doi||K.thieu&&!--K.thieu)dung(K,mon,n,k,ic);
 c.drawImage(K.bm,x-BX,y-BY,BW,BH);DONG[cap]?.(c,x,y,calm?.3:t,+night||0);
 const s=n+'/'+m,w=s.length*7.4+16;rr(c,x-w/2-1.500,y-19.500,w+3,20,9,'#f58fae');rr(c,x-w/2,y-18,w,17,7.500,'#fff');c.fillStyle='#14381f';c.font='700 13px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y-8.500)}
