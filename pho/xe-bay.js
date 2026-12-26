// Xe bay TRACEN (từ xe điện city12) và bến xe bay. Vẽ bằng canvas 2D, không dùng ảnh.
const TAU=Math.PI*2,FONT='"Baloo 2",sans-serif',{sin,cos,min,max,abs,PI,round}=Math;
const hex=c=>{c=c.slice(1,7);if(c.length<6)c=[...c].map(a=>a+a).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const al=(c,a)=>{const p=hex(c);return`rgba(${p[0]},${p[1]},${p[2]},${a})`};
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const net=new Map(),duong=d=>net.get(d)||(net.set(d,new Path2D(d)),net.get(d));
const to=(g,d,f)=>{g.fillStyle=f;g.fill(duong(d))};
const quang=(g,x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,al(c,a));q.addColorStop(.45,al(c,a*.45));q.addColorStop(1,al(c,0));g.fillStyle=q;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()};
const sao=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,k=i%2?r*.46:r;g.lineTo(x+cos(a)*k,y+sin(a)*k)}g.closePath();g.fill()};
const chu=(g,s,x,y,z,f)=>{g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=f;g.fillText(s,x,y)};

const DO='#d9483f',DOT='#b7392f',DOS='#ea6a5c',VANG='#f2c04a',VANGS='#ffd977',KEM='#fff1d8',KEMT='#e6cfa9',THEP='#3f5560',THEPT='#2f424c';
const THAN='M-84-98H70Q92-98 104-78Q114-62 113-50Q111-30 90-30H-78Q-98-30-98-50V-84Q-98-98-84-98Z';
/** Xe bay, gốc (0,0) giữa đáy (mặt đất dưới bụng xe khi đậu). Khoảng 260 x 170. n: 0 ngày, 1 đêm. bay: 0 đậu, 1 bay nhanh. quay: 1 phải, -1 trái. */
export function veXe(g,{t=0,n=0,bay=0,quay=1}={}){const b=max(0,min(1,bay)),kinh=mix('#bfe6f0','#ffe39a',n),kinhS=mix('#eefafd','#fff6d2',n),day=mix('#6fe3f5','#8cf0ff',n),nhip=.5+.5*sin(t*5);g.save();g.lineJoin='round';if(quay<0)g.scale(-1,1);
 // bóng và quầng sáng trên mặt đất, chỉ khi đậu
 if(b<1){g.globalAlpha=1-b;ell(g,4,0,98-6*sin(t*2),11,'#4a3a5a44');g.globalAlpha=1;for(const x of[-56,58])quang(g,x,-2,40,12,day,(.4+.18*nhip+.2*n)*(1-b))}
 g.translate(0,-4+sin(t*2)*3*(1-b*.5));g.translate(0,-60);g.rotate(b*.055+sin(t*1.4)*.012);g.translate(0,60);
 // vệt gió
 if(b>.05){g.globalAlpha=b;for(const[y,l,v]of[[-112,54,1.7],[-22,64,2.3],[-84,40,2]]){const u=(t*v+y*.013)%1,x=-128-((u+1)%1)*70;line(g,al('#ffffff',.75*(1-abs(((u+1)%1)-.5)*1.6)),4,[x,y],[x-l*b,y])}g.globalAlpha=1}
 // chùm sáng dưới hai vòng đẩy
 for(const x of[-56,58]){const h=20-b*5+nhip*3,q=g.createLinearGradient(0,-20,0,-20+h);q.addColorStop(0,al(day,.85));q.addColorStop(1,al(day,0));g.fillStyle=q;g.beginPath();g.moveTo(x-19,-20);g.lineTo(x+19,-20);g.lineTo(x+26-b*12,-20+h);g.lineTo(x-26-b*12,-20+h);g.fill()}
 // cánh bên kia, ló trên nóc
 g.save();g.translate(-14,-98);g.rotate(sin(t*3)*.05*(1+b)-b*.12);to(g,'M22 6Q-6-26-44-24Q-56-22-46-11L-20 8Z',KEMT);to(g,'M-28-24Q-37-25-44-24Q-56-22-46-11L-39-6Z',DOT);g.restore();
 // đuôi: ống đẩy, lửa, vây
 {const l=(8+b*46)*(1+.14*sin(t*31)),y=-48;if(b>.02){to2(g,-112,y,l*1.25,13,'#ff9a3c');to2(g,-112,y,l*.85,9,'#ffd45e');to2(g,-112,y,l*.48,5,'#fff6d0')}rr(g,-114,y-13,20,26,6,THEP);rr(g,-117,y-15,8,30,4,'#56707c');if(b<=.02)rr(g,-117,y-9,5,18,2.5,mix(day,'#ffffff',nhip*.4))}
 to(g,'M-52-98Q-84-104-97-134Q-101-143-111-142L-122-140Q-131-138-128-127L-113-76H-84Z',DO);to(g,'M-97-134Q-101-143-111-142L-122-140Q-131-138-128-127L-125-117L-91-122Z',VANG);to(g,'M-113-76L-117-89Q-96-86-78-98H-60L-84-76Z',DOT);sao(g,-104,-106,8,KEM);
 // thân: nửa trên vàng, nửa dưới đỏ, dải kem
 const th=duong(THAN);g.save();g.clip(th);g.fillStyle=VANG;g.fillRect(-100,-100,216,42);g.fillStyle=VANGS;g.fillRect(-100,-94,216,4);g.fillStyle=DO;g.fillRect(-100,-61,216,33);g.fillStyle=KEM;g.fillRect(-100,-62,216,4);g.fillStyle=DOT;g.fillRect(-100,-37,216,9);
 // kính trước ôm mũi xe
 to(g,'M78-89H92Q104-78 108-65H78Z',KEM);to(g,'M81-86H91Q101-77 105-68H81Z',kinh);to(g,'M86-86H91L85-68H81V-74Z',kinhS);g.restore();
 // cửa sổ, cửa ra vào
 for(const x of[-88,-62,-36,24,50]){rr(g,x-1.5,-89.500,25,23.500,5,'#d99f2c');rr(g,x,-88,22,20.500,4,kinh);g.save();g.beginPath();g.roundRect(x,-88,22,20.500,4);g.clip();g.fillStyle=kinhS;g.beginPath();g.moveTo(x+3,-67);g.lineTo(x+12,-89);g.lineTo(x+18,-89);g.lineTo(x+9,-67);g.fill();g.restore()}
 rr(g,-11,-93,31,61,[6,6,3,3],DOT);for(const x of[-8,5.5]){rr(g,x,-89,11.500,32,3,kinh);rr(g,x+2,-86,3,26,1.5,kinhS)}rr(g,3.500,-92,1.800,59,.5,'#8f2a24');rr(g,-14,-32,37,5,2.5,KEMT);
 // chữ không bị lật khi quay trái
 g.save();g.translate(56,-47.500);if(quay<0)g.scale(-1,1);chu(g,'TRACEN',0,1,17,KEM);g.restore();
 // nóc kem
 to(g,'M-91-108H74Q92-107 100-97Q102-93 96-93H-94Q-102-93-102-100Q-102-108-91-108Z',KEM);to(g,'M-101-98Q-100-93-94-93H96Q102-93 100-97L99-98Z',KEMT);rr(g,-84,-105,140,3,1.500,'#ffffff');
 // không có chong chóng trên nóc (người dùng bảo bỏ 26/12/2026)
 // vòng đẩy dưới bụng, thay cho bánh
 for(const x of[-56,58]){rr(g,x-15,-34,30,9,3,THEP);ell(g,x,-23,27,8.500,THEPT);ell(g,x,-24.500,27,7.500,'#56707c');ell(g,x,-21,20,5,mix(day,'#ffffff',.25+nhip*.35))}
 // cánh bên này
 g.save();g.translate(-30,-44);g.rotate(sin(t*3+.6)*.06*(1+b)+b*.1);to(g,'M16-3Q12 12-10 21L-46 31Q-62 33-60 23Q-58 13-40 2L-18-9Q12-16 16-3Z',KEMT);to(g,'M16-6Q12 7-10 16L-46 26Q-61 28-59 19Q-57 9-40-2L-18-12Q12-19 16-6Z',KEM);to(g,'M-34 22.500L-46 26Q-61 28-59 19Q-57 9-43 0Z',DO);line(g,VANG,3.500,[-28,-7],[-24,19]);g.restore();
 // đèn pha, đèn vị trí
 ell(g,104,-51,8,9,KEMT);ell(g,105.500,-51,6,7,mix('#fff3b0','#fffbe0',n));if(n>.05){g.save();g.globalCompositeOperation='lighter';const q=g.createLinearGradient(106,0,196,0);q.addColorStop(0,al('#ffe9a0',.55*n));q.addColorStop(1,al('#ffe9a0',0));g.fillStyle=q;g.beginPath();g.moveTo(107,-57);g.lineTo(196,-82);g.lineTo(196,-14);g.lineTo(107,-45);g.fill();quang(g,107,-51,22,22,'#ffe9a0',.35*n);for(const x of[-56,58])quang(g,x,-20,44,20,day,.45*n);quang(g,-10,-76,110,30,'#ffd98a',.16*n);g.restore()}
 const nh=sin(t*4)>0;ell(g,-119,-143,4,4,nh?'#ff6a5a':'#c23a33');if(nh&&n>.05)quang(g,-119,-143,16,16,'#ff7a6a',.7*n);
 g.restore()}
const to2=(g,x,y,l,h,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(x,y-h);g.quadraticCurveTo(x-l*.45,y-h*1.15,x-l,y);g.quadraticCurveTo(x-l*.45,y+h*1.15,x,y+h);g.fill()};

const thanh=(g,x,y,a,b,d,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,PI);g.lineTo(x-a,y+d);g.ellipse(x,y+d,a,b,0,PI,0,true);g.closePath();g.fill()};
/** Bến xe bay, gốc (0,0) giữa đáy, khoảng 380 x 240. Xe đậu ở (0,-70), vẽ xe SAU bến. */
export function veBen(g,M,t=0,ten='Xe bay đi Thành phố'){const c0=hex(M.co),n=c0[0]*.3+c0[1]*.59+c0[2]*.11<118,D=c=>n?mix(c,'#1d2450',.1):c,go=D('#a9713f'),goS=D('#cf9a5f'),goT=D('#74451f'),y=-68,day='#6fe3f5',nhip=.5+.5*sin(t*2.5);g.save();g.lineJoin='round';
 ell(g,8,y+24,176,57,al(M.bong,.28));
 // cọc đèn và ống gió phía sau sân đáp
 const den=x=>{ell(g,x,y+3,12,4,al(M.bong,.3));rr(g,x-3.500,y-104,7,106,2,THEP);rr(g,x-7,y-4,14,7,2,THEPT);if(n)quang(g,x,y-112,58,58,M.denSang,.55);rr(g,x-8,y-122,16,19,4,n?'#fff0b8':'#ffe9ae');rr(g,x-11,y-126,22,6,3,THEPT)};
 den(158);{const x=-158,s=sin(t*2.2)*4;ell(g,x,y+3,12,4,al(M.bong,.3));rr(g,x-3.500,y-126,7,128,2,go);rr(g,x-3.500,y-126,3,128,1,goS);rr(g,x-7,y-4,14,7,2,goT);const P=[[0,11],[13,9.500],[26,8],[39,6.500],[50,5]],q=(i)=>[x-4-P[i][0],y-116+(P[i][0]/50)**2*(10+s)];for(let i=0;i<4;i++){const[a,b]=q(i),[c,d]=q(i+1);g.fillStyle=D(i%2?KEM:DO);g.beginPath();g.moveTo(a,b-P[i][1]);g.lineTo(c,d-P[i+1][1]);g.lineTo(c,d+P[i+1][1]);g.lineTo(a,b+P[i][1]);g.fill()}ell(g,x,y-128,5,5,D('#ffd45e'))}
 // sân đáp: mặt bên đá, mặt gỗ kem, vòng đáp phát sáng
 thanh(g,0,y,168,51,18,mix(M.daToi,M.vienToi,.45));thanh(g,0,y,168,51,7,mix(M.daToi,M.vienToi,.15));ell(g,0,y,168,51,M.daSang);ell(g,0,y+1,160,46.500,mix(M.da,M.daToi,.42));
 for(let j=0;j<2;j++){const a=[118,139][j],b=[34,40][j],c=[137,158.500][j],d=[39.500,46][j],m=[24,30][j];for(let i=0;i<m;i++){const u=(i+j*.5)*TAU/m;g.fillStyle=(i*7+j*3)%5<2?M.daSang:(i*3)%4?M.da:mix(M.da,M.daToi,.2);g.beginPath();g.ellipse(0,y+1,c,d,0,u+.012,u+TAU/m-.012);g.ellipse(0,y+1,a,b,0,u+TAU/m-.012,u+.012,true);g.fill()}}
 ell(g,0,y+1,117,33.500,M.beVien);ell(g,0,y+1,113,32,M.beSang);ell(g,0,y+2,107,29.500,M.vongBe);ell(g,0,y+2,88,24,mix(day,'#ffffff',.25+nhip*.35));ell(g,0,y+2,82,22,mix(M.vongBe,M.beSang,.16));
 {const f=al(M.beSang,.95);g.save();g.translate(0,y+3);g.scale(1,.28);g.strokeStyle=f;g.lineWidth=15;g.lineCap='round';g.beginPath();g.arc(0,0,42,.75-PI/2+PI,TAU-.75+PI/2);g.stroke();g.restore()}
 for(let i=0;i<12;i++){const a=(i+.5)*TAU/12,s=(sin(t*3-i*.52)+1)/2;ell(g,cos(a)*149,y+1+sin(a)*43,4.600,3.200,mix('#e0a63a','#fff2b0',s));if(n)quang(g,cos(a)*149,y+1+sin(a)*43,15,11,M.denSang,.3+.4*s)}
 // bậc lên bên phải
 for(const[x,Y,w]of[[131,-19,48],[122,-29,44]]){rr(g,x-w/2,Y-4,w,17,6,mix(M.daToi,M.vienToi,.3));rr(g,x-w/2,Y-7,w,13,6,M.daSang)}
 // biển tên thấp phía trước, không che xe
 for(const x of[-84,48]){rr(g,x-4,-26,8,28,2,goT);rr(g,x-4,-26,4,28,2,go)}if(n)quang(g,-18,-27,130,44,M.denSang,.3);rr(g,-116,-46,196,39,13,D('#7a4320'));rr(g,-111,-41.500,186,30,9.500,D('#ffe6a6'));rr(g,-106,-39,176,4,2,'#ffffff66');
 chu(g,ten,-18,-25,ten.length>14?18.500:21,D('#7a3a18'));for(const x of[-116,80])sao(g,x,-43,8.500,D('#ffc93c'));
 g.restore()}
