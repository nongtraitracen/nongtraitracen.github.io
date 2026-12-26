// HÌNH CÁ VÀ CẦN CÂU, vẽ bằng canvas 2D, không dùng ảnh.
// Mỗi loài vẽ trong ô 100 x 100, gốc toạ độ ở giữa, mặt quay sang phải. Vẽ một lần vào canvas đệm rồi dùng lại (kho có giới hạn điểm ảnh).
// veCa(c,ca,{x,y,w,t,bong}) | caAnh(ca,px,bong) -> dataURL | veCan(c,cap,{x,y,w,day}) | canAnh(cap,px) | dauCan(cap)
const TAU=6.2832,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
/** Số giả ngẫu nhiên cố định theo hạt, để hình không đổi mỗi lần vẽ. */
const hat=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let c=null,SAU=[],DAY=1,QUANG=true; /* c: bút đang vẽ; SAU: mắt, miệng, má vẽ sau khi phủ màu biến dị; DAY: hệ số nét, hình nhỏ thì nét dày hơn; QUANG: có vẽ quầng đèn của cá lồng đèn */

/* ---------- Bút vẽ ---------- */
const net=(d,s,w=2.4)=>{c.strokeStyle=s;c.lineWidth=w*DAY;c.lineCap=c.lineJoin='round';c.stroke(typeof d==='string'?new Path2D(d):d)};
const f=(d,fill,ink,w)=>{const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(ink)net(p,ink,w)};
const o=(x,y,r,fill,ink,w,q=r,a=0)=>{const p=new Path2D();p.ellipse(x,y,r,q,a,0,TAU);if(fill){c.fillStyle=fill;c.fill(p)}if(ink)net(p,ink,w)};
const doc=(a,b,...m)=>{const g=c.createLinearGradient(0,a,0,b);m.forEach((k,i)=>g.addColorStop(i/(m.length-1),k));return g};
/** Thân: tô chuyển màu từ lưng xuống bụng, hoa văn cắt gọn trong thân, vệt sáng ở lưng, rồi viền. */
const than=(d,m,a,b,ink,trong,w=2.6)=>{const p=new Path2D(d);c.fillStyle=doc(a,b,...m);c.fill(p);c.save();c.clip(p);trong?.();c.restore();net(p,ink,w)};
/** Vây: có vài tia mảnh. */
const vay=(d,fill,ink,tia='',w=2.2)=>{f(d,fill,ink,w);if(tia){c.globalAlpha=.45;net(tia,ink,1.3);c.globalAlpha=1}};
const bong_=(x,y,r,q,a=0)=>{c.globalAlpha=.5;o(x,y,r,'#fff',0,0,q,a);c.globalAlpha=1};
const mat=(x,y,r,k={})=>SAU.push(()=>{const n=k.ink||'#2b2440';
  o(x,y,r,k.trang||'#fff',n,k.w||1.9);o(x+r*(k.dx??.16),y+r*(k.dy??.04),r*.7,k.mau||'#2b2440');
  if(k.mau)o(x+r*(k.dx??.16),y+r*(k.dy??.04),r*.42,'#1d1830');
  o(x+r*.38,y-r*.32,r*.3,'#fff');o(x-r*.1,y+r*.38,r*.15,'#fff')});
const mieng=(d,ink='#5b2f3f',w=2.1,fill)=>SAU.push(()=>f(d,fill,ink,w));
const ma=(x,y,r=3.4)=>SAU.push(()=>{c.globalAlpha=.55;o(x,y,r,'#ff7f9d',0,0,r*.62);c.globalAlpha=1});
const sao4=(x,y,r,fill)=>{const k=r*.16;c.fillStyle=fill;c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x+k,y-k,x+r,y);c.quadraticCurveTo(x+k,y+k,x,y+r);c.quadraticCurveTo(x-k,y+k,x-r,y);c.quadraticCurveTo(x-k,y-k,x,y-r);c.fill()};
const sao5=(x,y,R,fill,ink,w,a0=-1.5708)=>{const p=new Path2D();for(let i=0;i<10;i++){const a=a0+i*Math.PI/5,k=i%2?R*.5:R;p[i?'lineTo':'moveTo'](x+Math.cos(a)*k,y+Math.sin(a)*k)}p.closePath();if(fill){c.fillStyle=fill;c.fill(p)}if(ink)net(p,ink,w)};
const vayca=(L,mau,w=1.4)=>{c.globalAlpha=.4;for(const [x,y,r=4]of L)net(`M${x} ${y-r}q${-r*1.1} ${r} 0 ${r*2}`,mau,w);c.globalAlpha=1};

/* ---------- 24 loài ---------- */
const VE={
  cacom(){const n='#3f6d8c';
    vay('M-32 0L-49 -12Q-43 0 -49 12Z','#b9dcec',n);vay('M-6 -7L-1 -16L7 -7Z','#b9dcec',n);vay('M-10 7L-4 14L3 7Z','#d6ecf5',n);
    than('M-36 0C-22 -9 8 -12 32 -8C45 -6 49 -2 48 1C47 4 41 4 38 5C30 10 -14 11 -36 0Z',['#4f93b8','#dff3fa','#ffffff'],-10,9,n,()=>{f('M-40 -1.5L30 -2.5L30 2.5L-40 1.5Z','#8fd0ea');f('M-40 -1L30 -1.2L30 .6L-40 .4Z','#fff')});
    mieng('M47 2Q40 5 34 4.5',n,1.9);mat(35,-2,5.6);ma(27,5,2.8)},
  catrich(){const n='#37557e';
    vay('M-27 0L-48 -19Q-44 -8 -36 0Q-44 8 -48 19Z','#7f9fc9',n,'M-32 -3L-43 -12M-32 3L-43 12');vay('M-8 -15L2 -27L10 -15Z','#7f9fc9',n,'M-1 -16L2 -23');vay('M-14 14L-12 23L-2 15Z','#a9c2e0',n);
    than('M-34 0C-20 -17 14 -22 34 -11C44 -5 47 0 45 3C40 13 22 19 4 18C-14 17 -26 8 -34 0Z',['#4672a8','#9cc3e6','#f5fbff','#ffffff'],-18,17,n,()=>{for(let i=0;i<6;i++)o(14-i*7.4,-5+i*.5,2.2,'#2c4d7c');vayca([[12,5],[3,5],[-6,5],[-15,4],[7,12],[-2,12],[-11,10]],'#6f97c4')});
    net('M22 -12Q17 0 23 12','#6f97c4',1.8);vay('M13 7Q4 7 3 15Q12 16 17 11Z','#a9c2e0',n);mieng('M45 4Q40 7 36 5',n);mat(32,-3,6.4);ma(29,7)},
  cabong(){const n='#6b4a2b';
    vay('M-34 2Q-50 -10 -48 4Q-49 17 -34 9Z','#e0b987',n,'M-37 4L-45 -1M-37 6L-45 9');vay('M-28 -3Q-20 -20 -4 -11L-4 -4Z','#e0b987',n,'M-20 -5L-17 -13M-12 -6L-10 -13');vay('M0 -10Q6 -26 16 -17L16 -10Z','#e8a25e',n,'M6 -12L9 -20');
    than('M-37 5C-26 -7 -8 -9 10 -14C26 -19 44 -13 46 4C47 17 34 20 22 19C4 18 -22 15 -37 5Z',['#b98450','#dfb57f','#fff0d2'],-16,19,n,()=>{for(const [x,y,r]of[[-24,2,4],[-13,-2,4.5],[-2,-4,5],[10,-7,5],[-18,9,2.6],[-6,6,3]])o(x,y,r,'rgba(120,76,38,.42)',0,0,r*.75);o(38,12,10,'#ffe3b8',0,0,6)});
    vay('M14 9Q-2 10 2 26Q14 27 21 16Z','#f0c48c',n,'M13 13L6 22M16 15L12 24');
    mieng('M46 6Q36 13 27 9','#8a4a35',3.2);mat(24,-13,7.6);mat(37,-11,6.6);ma(25,4,3.6)},
  cachi(){const n='#5b7c56';
    vay('M-26 0L-49 -17Q-41 0 -49 17Z','#ffd23f','#b58a12','M-31 -2L-43 -11M-31 2L-43 11');vay('M-20 -8Q-6 -25 14 -16L16 -13Z','#ffe28a','#b58a12','M-8 -11L-6 -18M2 -13L4 -18');vay('M-16 9Q-6 21 8 14Z','#ffe28a','#b58a12');
    than('M-33 0C-18 -13 10 -19 30 -11C41 -6 46 0 45 3C40 12 20 17 4 15C-12 14 -24 7 -33 0Z',['#74a77b','#d9f0dd','#ffffff'],-15,15,n,()=>{f('M-40 -2.6Q0 -8 42 -4L42 2Q0 -1.5 -40 2.6Z','#ffc914');o(17,-6,3,'#33493a')});
    vay('M15 5Q3 4 1 11Q11 14 18 9Z','#ffe28a','#b58a12');mieng('M45 4Q41 6 37 5',n);mat(32,-3,6);ma(29,6,3)},
  carophi(){const n='#46515c';
    vay('M-26 -8Q-46 -20 -46 -2Q-47 18 -26 9Z','#a9b8a8',n,'M-29 -4L-42 -9M-29 1L-43 1M-29 5L-42 10');
    vay('M-26 -13L-24 -26L-16 -24L-13 -33L-5 -29L0 -36L7 -30L13 -33L22 -20Z','#8fa393',n,'M-18 -18L-16 -24M-7 -22L-5 -29M5 -24L7 -30');vay('M-22 14Q-20 31 -4 25L2 21Z','#a9b8a8',n,'M-13 19L-14 26');
    than('M-31 0C-22 -22 2 -29 22 -23C38 -17 46 -5 45 3C42 17 22 27 2 25C-16 23 -26 13 -31 0Z',['#6d8379','#b7c9b8','#f1f3dc'],-26,24,n,()=>{for(const x of[-22,-11,0,11])f(`M${x} -30Q${x+6} 0 ${x} 30L${x+5} 30Q${x+10} 0 ${x+5} -30Z`,'rgba(62,82,78,.4)');vayca([[8,-10,4],[-2,-10,4],[8,2,4],[-3,2,4],[-13,-4,4],[-13,6,4]],'#46515c')});
    net('M22 -19Q14 0 23 17','#5c6c6a',1.9);vay('M16 5Q0 4 2 17Q14 18 20 11Z','#c5d2bd',n,'M14 9L6 14');mieng('M45 5Q40 11 34 8',n);mat(31,-6,7);ma(30,7)},
  tomtich(){const n='#1f6a5b';
    for(const [d,k]of[['M-28 6L-49 -13Q-45 2 -34 8Z','#ff7a59'],['M-28 8L-50 4Q-48 15 -33 14Z','#ffc53d'],['M-27 10L-44 23Q-31 24 -25 16Z','#5aa9ff']])vay(d,k,n);
    for(let i=0;i<5;i++)net(`M${-18+i*9} ${11-i*1.5}q-1 7 -5 10`,'#e2643f',3);
    for(let i=0;i<6;i++){const x=-25+i*9.5,y=5-i*2.2,h=13+i*.9;than(`M${x-7} ${y-h*.62}Q${x+1} ${y-h*1.05} ${x+8} ${y-h*.72}L${x+7} ${y+h*.62}Q${x} ${y+h*.86} ${x-6} ${y+h*.6}Z`,['#2fae8e','#7fdcb8','#e8ffdc'],y-h,y+h,n,()=>f(`M${x+3} -30L${x+12} -30L${x+12} 30L${x+3} 30Z`,'rgba(255,122,89,.55)'),2.1)}
    net('M39 -13Q46 -25 38 -36M36 -13Q36 -28 26 -36','#ff7a59',2.1);
    than('M20 -15Q32 -22 41 -13Q47 -5 41 4Q31 11 21 6Q16 -5 20 -15Z',['#2fae8e','#8be3bf','#fff3c9'],-18,8,n);
    vay('M25 5Q22 16 31 21Q37 23 41 18L36 14Q31 13 32 5Z','#ff9a5c','#a5402a');vay('M35 19Q32 7 44 3Q51 7 47 17Q42 24 35 19Z','#ff6a4d','#a5402a');net('M39 8L43 11M38 13L42 15','#ffe0c2',1.6);
    mat(33,-18,6);mat(43,-15,5.6);mieng('M34 -4Q38 -1 42 -4','#1f5a4c');ma(29,-3,3)},
  cuabien(){const n='#9c2f22';
    for(const s of[-1,1])for(let i=0;i<3;i++)net(`M${s*20} ${8+i*4}Q${s*(38-i*3)} ${4+i*7} ${s*(41-i*5)} ${19+i*6}`,'#d94f35',4.6-i*.4);
    for(const s of[-1,1]){net(`M${s*22} -1Q${s*37} -2 ${s*34} -12`,n,8);net(`M${s*22} -1Q${s*37} -2 ${s*34} -12`,'#ff7a4f',4.6);
      vay(`M${s*30} -11Q${s*21} -23 ${s*30} -35L${s*34} -24L${s*42} -36Q${s*52} -22 ${s*41} -12Q${s*35} -8 ${s*30} -11Z`,'#ff7a4f',n);c.globalAlpha=.5;o(s*41,-22,2.6,'#fff',0,0,4.5,s*.3);c.globalAlpha=1}
    net('M-9 -12L-10 -21M9 -12L10 -21',n,4.5);
    than('M-30 4C-30 -12 -15 -17 0 -17C15 -17 30 -12 30 4C30 18 14 25 0 25C-14 25 -30 18 -30 4Z',['#ff8a5c','#f4603f','#ffb98f'],-17,25,n,()=>{for(const [x,y,r]of[[-20,-4,3],[20,-4,3],[-14,-10,2],[15,-10,2],[-23,5,2],[23,5,2]])o(x,y,r,'rgba(255,226,180,.75)')});bong_(-9,-11,6,2.4,-.2);
    mat(-10,-22,7.4,{dx:.1});mat(10,-22,7.4,{dx:.02});mieng('M-6 6Q0 13 6 6','#7a2018',2.4);ma(-15,6,4);ma(15,6,4)},
  cahong(){const n='#a02c40';
    vay('M-25 2L-48 -20Q-40 -2 -37 2Q-41 10 -45 23Z','#ff6d74',n,'M-31 -1L-43 -13M-31 5L-41 15');
    vay('M-24 -10L-21 -24L-14 -21L-9 -32L-2 -26L5 -33L12 -25L20 -20Z','#ff5964',n,'M-14 -15L-14 -21M-3 -20L-2 -26M9 -21L10 -25');vay('M-18 14L-17 27Q-6 25 -1 18Z','#ff6d74',n,'M-12 17L-13 23');
    than('M-32 2C-22 -15 -2 -26 16 -23C31 -20 37 -8 45 5C44 13 26 20 8 20C-12 20 -24 11 -32 2Z',['#f2455a','#ff8f8f','#ffe3dc'],-23,20,n,()=>{vayca([[8,-9,4.4],[-2,-8,4.4],[-12,-4,4.4],[8,2,4.4],[-3,3,4.4],[-14,5,4],[3,11,4]],'#c23046',1.6)});
    net('M21 -18Q13 -2 22 14','#c9405a',1.9);vay('M16 4Q-1 1 -5 13Q8 18 19 11Z','#ffb0a6',n,'M12 8L2 12');mieng('M45 6Q39 11 32 8',n,2.4);mat(27,-6,7.4);ma(27,6)},
  cahe(){const n='#5a2a1b';
    vay('M-26 0Q-45 -19 -47 0Q-45 19 -26 0Z','#ff8a1f',n,'M-31 0L-43 0M-31 -3L-41 -8M-31 3L-41 8');vay('M-20 -10Q-18 -30 -6 -22Q0 -36 14 -22L18 -15Z','#ff8a1f',n,'M-12 -15L-12 -22M3 -20L5 -27');vay('M-14 13Q-15 30 0 25L6 17Z','#ff8a1f',n,'M-6 18L-7 25');
    than('M-31 0C-24 -17 -4 -23 14 -21C32 -19 44 -8 44 2C43 14 28 21 10 21C-8 21 -24 14 -31 0Z',['#ff7a12','#ff9c33','#ffc271'],-21,21,n,()=>{for(const d of['M12 -26Q24 0 13 26L22 26Q33 0 21 -26Z','M-14 -26Q-4 0 -14 26L-4 26Q8 4 -3 -26Z','M-34 -14L-25 -14Q-22 0 -25 14L-34 14Z']){f(d,'#fff',n,2.2)}});
    vay('M7 3Q-9 -3 -10 9Q-6 19 9 12Z','#ffae4a',n,'M4 7L-6 7');mieng('M43 5Q38 11 32 7',n,2.4);mat(33,-5,6.8);ma(33.5,5.5,2.6)},
  canoc(){const n='#7a6224',g=[];for(let i=0;i<17;i++){const a=i/17*TAU+.1;g.push(`M${(Math.cos(a-.12)*30).toFixed(1)} ${(Math.sin(a-.12)*29).toFixed(1)}L${(Math.cos(a)*39).toFixed(1)} ${(Math.sin(a)*38).toFixed(1)}L${(Math.cos(a+.12)*30).toFixed(1)} ${(Math.sin(a+.12)*29).toFixed(1)}Z`)}
    vay('M-29 -2Q-48 -15 -47 2Q-48 15 -29 6Z','#ffcf5a',n,'M-34 0L-43 -5M-34 3L-43 6');f(g.join(''),'#fff2c4',n,1.9);
    than('M0 -32C20 -32 34 -17 34 0C34 19 19 32 0 32C-19 32 -33 19 -33 0C-33 -17 -20 -32 0 -32Z',['#eeb02f','#ffd768','#fffbe9','#ffffff'],-32,32,n,()=>{for(const [x,y,r]of[[-16,-17,4.6],[-3,-24,4],[-24,-5,3.6],[-8,-9,3.4],[9,-19,3]])o(x,y,r,'rgba(133,84,20,.5)');f('M-40 9Q0 2 40 12L40 40L-40 40Z','rgba(255,255,255,.75)');for(const [x,y]of[[-16,17],[-4,22],[8,18],[-24,12],[15,24]])net(`M${x-2} ${y}l2 3.4l2 -3.4`,'#c9ac63',1.5)});
    vay('M-3 1Q-20 -5 -20 6Q-17 16 -2 10Z','#ffcf5a',n,'M-6 4L-16 5M-6 7L-14 10');mat(17,-6,9);SAU.push(()=>o(32,6,4.2,'#ff9a8a',n,2,3.6));SAU.push(()=>o(33,6,1.5,'#7a2f34'));ma(18,8,4)},
  bachtuoc(){const n='#6b2f7d',m='#c97ae0';
    const V=['M-15 10C-22 26 -40 14 -44 26C-46 34 -36 36 -36 29','M15 10C22 26 40 14 44 26C46 34 36 36 36 29','M-10 14C-13 32 -29 28 -30 38C-29 46 -20 44 -22 38','M10 14C13 32 29 28 30 38C29 46 20 44 22 38','M-4 14C-3 30 -14 34 -11 43C-7 48 -3 44 -6 40','M4 14C3 30 14 34 11 43C7 48 3 44 6 40'];
    V.forEach((d,i)=>{net(d,n,11.5-i*.4);net(d,i<2?'#b565cf':m,7.2-i*.4)});c.globalAlpha=.85;for(const s of[-1,1])for(const [x,y]of[[21,20],[29,19.5],[37,20.5],[16,28],[22,31]])o(s*x,y,1.6,'#ffd9f2');c.globalAlpha=1;
    than('M0 -44C21 -44 31 -29 29 -13C28 -3 21 4 20 13C14 21 -14 21 -20 13C-21 4 -28 -3 -29 -13C-31 -29 -21 -44 0 -44Z',['#e29cf2','#c97ae0','#b565cf'],-44,18,n,()=>{for(const [x,y,r]of[[-16,-31,3.6],[-8,-37,2.2],[17,-30,2.8],[22,-20,2]])o(x,y,r,'rgba(255,217,242,.75)')});bong_(8,-37,7,3,.3);
    mat(-11,-5,8.4,{dx:.1});mat(11,-5,8.4,{dx:.02});mieng('M-4 8Q0 12.5 4 8','#5b2468',2.3);ma(-20,4,4);ma(20,4,4)},
  cangua(){const n='#a4541d';
    vay('M-13 -4Q-30 -8 -27 4Q-29 14 -12 12Z','#ffd98a',n,'M-15 1L-24 -1M-15 5L-24 6');
    f('M2 -28L-5 -44L3 -40L7 -48L12 -39L19 -42L15 -27Z','#ff8b5e',n,2.2);
    than('M10 -35C22 -34 25 -26 25 -21L42 -18Q45 -14 41 -11L22 -11C18 -8 13 -6 12 -2C20 8 17 24 6 30C-3 35 -3 41 3 42C9 43 11 37 6 35C14 33 18 41 12 46C4 52 -13 48 -12 36C-11 26 -3 23 -4 15C-5 8 -16 6 -15 -8C-14 -24 -4 -35 10 -35Z',['#ffb347','#ffc969','#ff9d52'],-36,48,n,()=>{for(let i=0;i<8;i++)net(`M${-18+i*.6} ${-3+i*5.4}Q0 ${2+i*5.4} 20 ${-5+i*5.4}`,'rgba(190,98,30,.5)',2);f('M8 -4Q19 8 11 26Q4 30 3 24Q8 8 2 0Z','rgba(255,244,205,.75)')});
    for(const [x,y]of[[-12,-20],[-15,-9]])f(`M${x} ${y}l-7 -3l5 8Z`,'#ff8b5e',n,1.8);mat(13,-22,7.6);ma(7,-11.5,3.4);mieng('M42 -13.4l-4 .4',n,1.9)},
  muc(){const n='#b0476f';
    const V=['M22 -7C32 -15 38 -10 47 -17','M23 -3C34 -6 40 -2 49 -6','M23 3C34 5 40 2 49 7','M22 7C32 14 38 11 46 19'];
    for(const d of V){net(d,n,8);net(d,'#ff9dbd',4)}net('M22 0Q36 1 46 0',n,6.5);net('M22 0Q36 1 46 0','#ffc0d4',2.8);
    vay('M-24 -7Q-34 -30 -12 -25Q-14 -15 -5 -12Z','#ff86ad',n,'M-19 -10L-23 -20M-14 -11L-16 -20');vay('M-24 7Q-34 30 -12 25Q-14 15 -5 12Z','#ff86ad',n,'M-19 10L-23 20M-14 11L-16 20');
    than('M-48 0C-37 -10 -20 -16 -2 -16Q9 -15 9 0Q9 15 -2 16C-20 16 -37 10 -48 0Z',['#ff9dbd','#ffd0de','#fff0f4'],-16,16,n,()=>{for(const [x,y,r]of[[-31,-3,2.4],[-23,3,2],[-20,-8,2.6],[-11,-2,3],[-8,-10,2.2],[-13,8,2]])o(x,y,r,'rgba(220,78,125,.55)')});
    than('M7 -12Q19 -17 27 -9Q30 0 27 9Q19 17 7 12Q3 0 7 -12Z',['#ffa9c5','#ffd3e0'],-14,14,n);mat(17,-6,7);mat(18,8,6);mieng('M24 .5Q26 3 28 1',n,1.9);ma(9.5,1.5,2.8)},
  catrau(){const n='#2d3527';
    vay('M-34 -5Q-49 -12 -49 2Q-49 15 -34 8Z','#6f7a4f',n,'M-37 0L-46 -4M-37 3L-46 6');vay('M-36 -5Q-30 -17 -14 -17L14 -18Q21 -15 18 -8Z','#7f8a58',n,'M-24 -8L-26 -14M-12 -9L-13 -16M0 -9L0 -16M10 -9L11 -16');vay('M-34 8Q-28 18 -14 17L4 15L4 9Z','#7f8a58',n,'M-22 10L-24 15M-10 10L-11 16');
    than('M-39 1C-30 -8 0 -11 18 -13C36 -15 49 -6 48 3C46 12 32 14 16 13C-4 12 -28 11 -39 1Z',['#48543a','#8a9160','#f0eac2'],-13,13,n,()=>{for(let i=0;i<6;i++){const x=-32+i*9.5;f(`M${x} -14L${x+6} -14L${x+2} 1L${x+6} 9L${x-1} 7L${x-5} 0Z`,'rgba(33,41,27,.6)')}f('M26 -5L22 6L30 10L28 3Z','rgba(33,41,27,.45)')});
    vay('M20 5Q6 3 6 12Q15 19 24 12Z','#a5ab75',n,'M17 8L10 11');mieng('M48 3Q38 10 27 7','#2d3527',2.4);mieng('M43 6.3l-1.4 -3.4l-2.4 4.6M37 8l-1.4 -3.4l-2.4 3.6','#2d3527',1,'#fff');mat(35,-6,5.9);ma(24,3.5,2.8)},
  cachinh(){const n='#26543e',d='M36 -14C22 -26 7 -20 5 -6C3 9 0 21 -13 20C-25 19 -21 2 -31 1C-39 1 -42 7 -46 14';
    net('M14 -23C-3 -23 -3 -8 -5 3C-7 13 -14 12 -16 5C-19 -6 -31 -11 -41 0L-48 16',n,7);net('M14 -23C-3 -23 -3 -8 -5 3C-7 13 -14 12 -16 5C-19 -6 -31 -11 -41 0L-48 16','#8fd08a',3.4);
    net(d,n,20);net(d,'#3f9468',15);c.save();c.translate(1.6,2.4);net(d,'#dff2a4',5.4);c.restore();c.setLineDash([1,8.6]);net(d,'rgba(28,78,56,.6)',5);c.setLineDash([]);net('M-40 5L-48 16',n,9);net('M-40 5L-48 16','#3f9468',4.6);
    than('M18 -23C25 -29 40 -27 47 -17C50 -12 48 -7 43 -5C35 -1 24 -2 18 -8Z',['#3f9468','#5fb184','#dff2a4'],-27,-3,n);net('M19 -20Q14.5 -13 19 -8','#3f9468',4);vay('M20 -8Q10 -8 9 1Q18 5 24 -2Z','#8fd08a',n);
    mat(33,-17,6.2);mieng('M48 -11Q40 -5 32 -8',n,2.2);ma(27,-9.5,2.8)},
  caduoi(){const n='#3b4a86';
    net('M-18 0C-30 6 -36 -7 -49 1',n,6);net('M-18 0C-30 6 -36 -7 -49 1','#7f95dd',2.6);
    than('M42 0C40 -9 31 -12 23 -16C15 -24 6 -40 -9 -47C-7 -30 -14 -16 -23 -4Q-25 0 -23 4C-14 16 -7 30 -9 47C6 40 15 24 23 16C31 12 40 9 42 0Z',['#5b74c9','#8fa8f0','#5b74c9'],-46,46,n,()=>{for(const s of[-1,1])for(const [x,y,r]of[[-5,34,3],[1,24,3.6],[-8,17,2.8],[9,18,2.6],[-14,7,2.3]])o(x,s*y,r,'#dfe8ff');f('M-24 0Q4 -8 30 0Q4 8 -24 0Z','rgba(220,230,255,.4)')});
    f('M36 -8Q45 -15 48 -8Q46 -2 40 -4ZM36 8Q45 15 48 8Q46 2 40 4Z','#8fa8f0',n,2.1);mat(24,-9,6.4,{dy:-.1});mat(24,9,6.4,{dy:.1});mieng('M36 -3.5Q39 0 36 3.5',n,2.2);ma(15,-6,3);ma(15,6,3)},
  cabuom(){const n='#7d5a0a';
    vay('M-24 -6L-41 -12Q-37 0 -41 12L-24 7Z','#fff1a8',n,'M-28 -2L-37 -6M-28 3L-37 7');vay('M14 -24C6 -44 -14 -48 -31 -46C-20 -36 -26 -22 -24 -6Z','#ffd21f',n,'M4 -29L-12 -41M-6 -26L-22 -40M-14 -20L-21 -30');vay('M14 24C6 42 -12 47 -29 46C-20 34 -26 20 -24 6Z','#ffd21f',n,'M4 29L-10 40M-6 26L-20 39M-14 20L-20 29');
    than('M-27 0C-27 -19 -10 -31 6 -29C22 -27 28 -14 34 -5L48 0Q49 4 46 5L34 7C28 17 20 28 6 29C-10 31 -27 19 -27 0Z',['#ffd21f','#fff3ae','#ffdf57'],-29,29,n,()=>{f('M19 -34Q25 0 17 34L27 34Q35 0 29 -34Z','#3a3147');for(const x of[-18,-8,2])net(`M${x} -30Q${x+8} 0 ${x} 30`,'rgba(240,150,20,.6)',2.6);o(-15,-15,6,'#3a3147','#fff',2)});
    vay('M9 3Q-3 -1 -4 8Q1 15 11 10Z','#ffe98f',n);mat(26,-6,6.6);mieng('M47 4l-4 .4',n,2);ma(35,4,2.4)},
  camattrang(){const n='#5b6699';
    vay('M-16 -25Q-22 -46 -10 -49Q3 -44 4 -28Z','#aebbe8',n,'M-9 -30L-11 -43M-4 -30L-4 -42');vay('M-16 25Q-22 46 -10 49Q3 44 4 28Z','#aebbe8',n,'M-9 30L-11 43M-4 30L-4 42');
    vay('M-22 -25Q-38 -23 -34 -14Q-41 -9 -36 -3Q-42 3 -36 8Q-39 16 -33 18Q-34 26 -22 25Z','#c6d0f5',n);
    than('M-27 0C-27 -20 -12 -34 8 -33C29 -32 43 -16 43 1C43 19 28 33 8 33C-12 33 -27 20 -27 0Z',['#f6f1cf','#fffdf0','#ccd5f5'],-33,33,n,()=>{for(const [x,y,r]of[[-9,-15,6.500],[-15,6,4.6],[5,-23,3.6],[0,18,6],[-5,-1,2.6],[17,24,3.4]]){o(x,y,r,'rgba(172,178,215,.6)');o(x+r*.2,y+r*.2,r*.7,'rgba(222,224,240,.8)')}});
    vay('M10 1Q-3 -5 -4 5Q-1 14 11 9Z','#c6d0f5',n,'M7 4L0 4');mat(25,-7,8.2);SAU.push(()=>o(40.5,4,3,'#ffb3b0',n,1.9,3.6));ma(27,7,4)},
  cakiem(){const n='#26406e';
    vay('M-25 2L-42 -18Q-46 -20 -44 -13L-35 2L-42 17Q-43 24 -38 20Z','#3f6cb0',n);vay('M-22 -3C-22 -22 -14 -36 -1 -36C-2 -28 12 -24 17 -9Z','#5b8ee0',n,'M-16 -6L-12 -26M-8 -7L-5 -30M1 -8L1 -26M9 -9L9 -20');vay('M-14 8L-17 21L-4 11Z','#3f6cb0',n);
    than('M-31 2C-20 -7 -2 -12 10 -11Q19 -9.5 23 -5L49 -7Q50 -6 49 -5L25 4C20 11 6 14 -6 12C-18 10 -26 6 -31 2Z',['#2f5a9e','#6fa0df','#f3f9ff'],-11,12,n,()=>{for(const x of[-18,-10,-2])f(`M${x} -14l4 0l-2 14l-3 0Z`,'rgba(170,210,255,.55)');f('M24 -9L50 -9L50 -3L24 3Z','#dbe7f5')});
    vay('M7 5Q-3 9 -5 20Q7 18 13 9Z','#5b8ee0',n,'M6 9L0 16');mieng('M27 2.5Q21 6 16 4',n,1.9);mat(14.5,-3,5.8);ma(9,4.5,2.6)},
  cangu(){const n='#1f3560';
    vay('M-34 0L-43 -24Q-44 -27 -48 -23Q-44 -8 -42 0Q-44 8 -48 23Q-44 27 -43 24Z','#2f4f8c',n);vay('M-2 -20Q-10 -28 -14 -35Q3 -33 11 -21Z','#ffd23f',n,'M1 -23L-6 -30');vay('M-6 19Q-14 27 -18 35Q0 32 6 19Z','#ffd23f',n,'M-3 22L-10 29');
    for(let i=0;i<4;i++){const x=-13-i*5.5,y=17-i*3.500;f(`M${x} ${-y}l-5 -5l-1 7ZM${x} ${y}l-5 5l-1 -7Z`,'#ffd23f',n,1.5)}
    than('M-38 0C-26 -9 -8 -22 12 -22C32 -21 45 -8 47 1C44 12 30 22 10 22C-8 21 -26 9 -38 0Z',['#24427c','#3d68b4','#dfeaf5','#f8fcff'],-22,22,n,()=>{f('M-44 1Q0 -5 46 2L46 5Q0 0 -44 3Z','rgba(120,190,255,.7)');for(const x of[-14,-6,2])net(`M${x} 6q3 6 0 12`,'rgba(110,140,185,.6)',2)});bong_(8,-16,11,2.6,.02);
    net('M23 -16Q16 0 24 15','#1f3560',1.8);vay('M18 3Q-2 -1 -9 9Q6 14 19 9Z','#4c79c4',n);mieng('M46 4Q40 10 33 7',n,2.2);mat(33,-4,7);ma(30,8)},
  longden(){const n='#1d1636';
    net('M8 -22C6 -44 28 -50 38 -35',n,5);net('M8 -22C6 -44 28 -50 38 -35','#8a6fc0',2);
    SAU.push(()=>{const g=c.createRadialGradient(39,-29,1,39,-29,17);g.addColorStop(0,'rgba(255,244,150,.95)');g.addColorStop(.4,'rgba(255,226,90,.5)');g.addColorStop(1,'rgba(255,220,80,0)');if(QUANG)o(39,-29,17,g);o(39,-29,5.6,'#fff7b0','#d99a10',1.8);o(37.6,-30.6,1.7,'#fff')});
    vay('M-26 -2Q-47 -17 -46 2Q-48 19 -26 11Z','#7a5cc0',n,'M-31 1L-42 -5M-31 5L-43 6M-31 8L-41 13');vay('M-20 -14L-22 -29L-13 -25L-9 -34L0 -23Z','#7a5cc0',n);vay('M-14 28Q-18 40 -4 37L4 30Z','#7a5cc0',n);
    than('M-30 4C-26 -16 -6 -27 14 -23C30 -20 38 -10 38 -2Q30 6 24 8Q34 12 43 10C42 26 24 35 4 34C-16 33 -29 21 -30 4Z',['#4b3590','#6d50b8','#9a83db'],-25,34,n,()=>{for(const [x,y,r]of[[-16,-6,3],[-8,-15,2.3],[-19,10,2.6],[-6,24,2.8],[6,27,2]])o(x,y,r,'rgba(150,240,255,.6)')});
    SAU.push(()=>f('M38 -2Q24 8 6 7Q22 21 43 10Q35 6 38 -2Z','#7c2347',n,2.3));SAU.push(()=>f('M34 1l-1.5 7.5l-5 -4.5ZM25 5l-2 7l-4.5 -5.5ZM37 12l-1.5 -6.5l-4.5 7.5ZM28 14l-2 -6l-4.5 5Z','#fffbe8',n,1.1));
    vay('M-4 9Q-18 5 -19 15Q-14 25 -1 18Z','#8f73d2',n,'M-6 13L-15 14');mat(14,-9,8.2,{mau:'#35c9d6'});ma(1,3,3.6)},
  camap(){const n='#34465c';
    vay('M-31 -1L-47 -25Q-49 -28 -44 -26Q-31 -20 -24 -5ZM-31 1L-43 17Q-34 17 -25 7Z','#6f8aa8',n);vay('M-4 -15C-4 -29 -10 -37 -16 -41C2 -40 14 -29 17 -16Z','#6f8aa8',n);vay('M-20 9L-25 20L-10 12Z','#6f8aa8',n);
    than('M-35 0C-22 -9 -6 -20 14 -20C34 -19 49 -8 49 -1C48 5 43 8 38 11C28 19 8 20 -6 16C-20 12 -28 6 -35 0Z',['#5f7d9e','#86a3c0','#93aec9'],-20,16,n,()=>{f('M-40 5C-10 3 14 6 26 1Q38 -2 52 3L52 30L-40 30Z','#f7fbff')});bong_(12,-15,11,2.6,.04);
    for(const x of[8,12.5,17])net(`M${x} -5q-3.5 5 0 10`,n,1.8);vay('M2 9C-4 16 -8 27 -8 33C6 31 17 21 18 11Z','#86a3c0',n);
    SAU.push(()=>f('M46 4Q36 9 24 5Q28 16 38 11Q43 9 46 4Z','#a83a50',n,2.1));SAU.push(()=>f('M27 6.3l2 3.6l2 -2.8l2 3.4l2 -3.3l2.2 3l1.8 -3.8l2.2 2.4l1.4 -3.5Q35 9 27 6.3Z','#fff',n,.8));
    mat(31,-6,6.4);SAU.push(()=>net('M24.5 -13.5L34 -12.5',n,2.4));ma(22,1.5,2.8)},
  rongbien(){const n='#14607a',la='#ffb347',d='M27 -17C19 -4 24 9 12 15C-2 21 -7 -2 -19 -2C-31 -1 -27 15 -36 17C-42 18 -45 12 -44 6';
    for(const [x,y,a,k]of[[16,-4,-2.5,1],[2,8,-2,1.150],[-10,-3,-1.9,1.200],[-24,-1,-2,1.100],[14,15,.7,1.150],[-1,15,1.5,1.050],[-28,12,.7,1],[-40,18,1.6,.8]]){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);f('M2 -4Q12 -11 23 -5Q18 -1 21 5Q11 6 2 4Z',la,'#b5621b',1.9);net('M5 0L16 -1','#b5621b',1.2);c.restore()}
    net(d,n,17);net(d,'#2fb6c4',12.4);c.save();c.translate(1,2.4);net(d,'#c9fff0',4.8);c.restore();c.setLineDash([1,6.400]);net(d,'rgba(16,104,128,.55)',4);c.setLineDash([]);
    f('M-44 9Q-53 2 -47 -9Q-44 -5 -42 -8Q-36 1 -41 9Z',la,'#b5621b',1.9);
    f('M20 -25Q2 -33 2 -21Q9 -21 7 -13Q14 -16 14 -8Q22 -9 25 -14Z','#ff7f8f','#a83a5a',2);
    for(const w of[[n,5.600],['#ffe6a1',2.800]]){net('M22 -29Q18 -39 9 -43M17 -37Q14 -36 10 -34',...w);net('M30 -30Q30 -40 24 -47M29 -39Q33 -41 34 -45',...w)}
    than('M17 -27C22 -34 34 -34 38 -26Q47 -26 49 -19Q49 -11 41 -10C32 -6 20 -8 17 -16Z',['#2fb6c4','#6fdcd6','#d9fff2'],-32,-8,n);
    SAU.push(()=>{net('M43 -12C46 -4 38 0 44 8M38 -10C38 -2 30 0 33 7','#b5621b',2.3);o(45,-20,1.1,n)});mieng('M48 -15Q41 -11 35 -14',n,2);mat(29,-22,6.6,{mau:'#ffb020'});ma(26,-12.5,2.8)},
  casao(){const n='#241a5c',R=hat(7),r=['#4b2fb0','#7a4be0','#ff8fd6'];
    const V=(d,a,b,x1,y1,x2,y2)=>{const g=c.createLinearGradient(x1,y1,x2,y2);r.forEach((k,i)=>g.addColorStop(i/2,k));vay(d,g,n,'')};
    V('M-14 0C-24 -26 -40 -30 -49 -25C-44 -17 -49 -11 -46 -4C-50 4 -44 10 -48 20C-38 27 -22 20 -14 4Z',0,0,-14,0,-49,0);
    V('M-14 -14C-16 -36 -30 -42 -36 -44C-20 -50 8 -46 20 -18Z',0,0,0,-16,-10,-48);V('M-12 15C-16 34 -28 40 -32 44C-16 48 6 42 14 18Z',0,0,0,16,-10,48);
    c.globalAlpha=.55;net('M-20 -2L-42 -15M-21 1L-42 0M-20 5L-41 13M-6 -20L-20 -40M4 -22L-4 -41M-5 20L-18 38M3 21L-4 38','#ffd3f3',1.3);c.globalAlpha=1;
    than('M-22 0C-14 -17 4 -24 20 -21C36 -18 45 -7 45 2C43 14 28 22 10 21C-6 20 -16 11 -22 0Z',['#1f1a5e','#4438b0','#8d6bea','#c9a4ff'],-22,22,n,()=>{for(let i=0;i<22;i++)o(-18+R()*52,-18+R()*36,.6+R()*1,'#fff');sao4(-3,-7,6,'#fff3a8');sao4(9,11,5,'#bff4ff');sao4(-11,4,3.6,'#ffd3f3');net('M-3 -7L8 -14L15 -11M-3 -7L-11 4','rgba(255,243,168,.6)',1)});
    V('M17 5C4 2 -3 10 -4 20C8 22 18 17 22 10Z',0,0,18,6,-4,20);
    SAU.push(()=>{net('M28 -20Q30 -30 36 -32',n,2.4);sao5(38,-34,7.5,'#ffe14d','#a8760c',1.9,-1.3)});mat(31,-4,7.6,{mau:'#6fd6ff'});mieng('M44 6Q39 11 33 8',n,2.2);ma(28,8,3.4)}
};
export const LOAI=Object.keys(VE);

/* ---------- Kho canvas đệm ---------- */
const RONG=124,CO=[48,72,112,168,256,384,576],MAXPX=5e6; /* RONG: ô đệm rộng hơn ô vẽ để chừa chỗ cho quầng sáng; MAXPX: tổng điểm ảnh được giữ, chừng 20 MB */
const KHO=new Map();let tong=0;
const tam=n=>{const a=document.createElement('canvas');a.width=a.height=n;return a};
const giu=(k,ve)=>{let a=KHO.get(k);if(a){KHO.delete(k);KHO.set(k,a);return a}
  a=ve();KHO.set(k,a);tong+=a.width*a.height;
  for(const [q,b]of KHO){if(tong<=MAXPX||q===k)break;KHO.delete(q);tong-=b.width*b.height;b.width=b.height=0}
  return a};
/** Chạy hàm vẽ trên canvas a với ô 100 x 100 ở giữa. */
const THU={cachinh:[.91,2.5]}; /* loài vẽ rộng quá ô: thu nhỏ, dịch ngang để quầng sáng không bị cắt */
const voi=(a,px,h,id)=>{const cu=c,d=DAY;c=a.getContext('2d');c.save();c.setTransform(a.width/RONG,0,0,a.width/RONG,a.width/2,a.width/2);DAY=px<=48?1.45:px<=72?1.2:1;if(THU[id]){c.translate(THU[id][1],0);c.scale(THU[id][0],THU[id][0])}try{h()}finally{c.restore();c=cu;DAY=d}};
/** Thân chưa có mắt; mắt giữ riêng để biến dị không phủ lên mắt. */
const nen=(id,n)=>giu('n|'+id+'|'+n,()=>{const a=tam(n);voi(a,n,()=>{SAU=[];VE[id]();SAU=[]},id);return a});
const matCa=(id,n,q=true)=>{SAU=[];QUANG=q;const a=giu('m|'+id+'|'+n+(q?'':'|k'),()=>{const e=tam(n),bo=tam(4);let L;voi(bo,n,()=>{VE[id]();L=SAU},id);voi(e,n,()=>L.forEach(h=>h()),id);return e});SAU=[];QUANG=true;return a};
const toan=(id,n,q=true)=>giu('t|'+id+'|'+n+(q?'':'|k'),()=>{const a=tam(n),g=a.getContext('2d');g.drawImage(nen(id,n),0,0);g.drawImage(matCa(id,n,q),0,0);return a});
/** Bóng đặc một màu của cả con, nở ra r điểm ảnh. */
const bongDac=(id,n,r,mau)=>{const a=tam(n),g=a.getContext('2d'),s=toan(id,n,id!=='longden');if(r)for(let i=0;i<16;i++)g.drawImage(s,Math.cos(i/16*TAU)*r,Math.sin(i/16*TAU)*r);else g.drawImage(s,0,0);
  g.globalCompositeOperation='source-in';g.fillStyle=typeof mau==='function'?mau(g):mau;g.fillRect(0,0,n,n);return a};
const CAU=['#ff4d6d','#ff9f1c','#ffe14d','#3ddc84','#38b6ff','#9b5de5'];
/** Dải cầu vồng chéo chạy theo pha 0..1: ba vòng màu, dịch đúng một vòng nên nối liền không giật. */
const cauVong=(g,n,pha)=>{const v=n/1.6,l=g.createLinearGradient(-v*pha,-v*pha*.5,v*(3-pha),v*(3-pha)*.5);for(let i=0;i<=18;i++)l.addColorStop(i/18,CAU[i%6]);return l};
const PHA=32;

/** Độ sáng trung bình của thân (0..1), để loài tối màu vẫn lên vàng, lên cầu vồng rực. */
const SANG={};
const sang=id=>SANG[id]??=(()=>{const d=nen(id,48).getContext('2d').getImageData(0,0,48,48).data;let v=0,k=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){v+=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;k++}return k?v/k:.6})();
/** Phủ biến dị lên thân, pha 0..PHA-1 cho vệt sáng và cầu vồng chạy. */
const bienDi=(id,n,M,pha)=>giu('b|'+id+'|'+n+'|'+M.vang+M.kim+M.cau+'|'+pha,()=>{
  const a=tam(n),g=a.getContext('2d'),goc=nen(id,n),u=n/RONG,s=(()=>{const v=cl((.68-sang(id))*1.25,0,.5);if(v<.03)return goc;const b=tam(n),h=b.getContext('2d'),q=Math.round(v*255);h.drawImage(goc,0,0);h.globalCompositeOperation='screen';h.fillStyle=`rgb(${q},${q},${q})`;h.fillRect(0,0,n,n);h.globalCompositeOperation='destination-in';h.drawImage(goc,0,0);
    h.globalCompositeOperation='multiply';h.globalAlpha=.35;h.drawImage(goc,0,0);return b})(),p=pha/PHA,phu=(kieu,mau,al=1)=>{g.globalCompositeOperation=kieu;g.globalAlpha=al;g.fillStyle=mau;g.fillRect(0,0,n,n);g.globalAlpha=1};
  g.drawImage(s,0,0);
  /* bản đã nhuộm một màu, cuối cùng nhân lại để nét viền và hoa văn không bị chìm */
  const net0=tam(n);{const h=net0.getContext('2d');h.drawImage(s,0,0);if(M.vang||M.kim){h.globalCompositeOperation='color';h.fillStyle=M.kim?(M.vang?'#f0a000':'#2f8fe0'):'#f09a00';h.fillRect(0,0,n,n)}h.globalCompositeOperation='destination-in';h.drawImage(s,0,0)}
  if(M.vang){phu('color','#ffb700');phu('multiply','#ffe07a');phu('screen','#6b3d00');
    const l=g.createLinearGradient(0,n*.2,0,n*.8);l.addColorStop(0,'rgba(255,250,190,.75)');l.addColorStop(.4,'rgba(255,214,60,.1)');l.addColorStop(.55,'rgba(190,110,0,.35)');l.addColorStop(.75,'rgba(255,236,140,.45)');l.addColorStop(1,'rgba(180,100,0,.4)');phu('hard-light',l,.8)}
  if(M.kim){const hai=M.vang;if(!hai){phu('color','#58c4ff');phu('screen','#3f86b4')}
    /* mặt cắt kim cương: lưới tam giác lệch, mỗi mặt một độ sáng */
    const R=hat(11),k=7,P=[];for(let j=0;j<=k;j++)for(let i=0;i<=k;i++)P.push([(i+(R()-.5)*.62)*n/k,(j+(R()-.5)*.62)*n/k]);
    const T=hai?['255,255,255','255,240,170','190,238,255','120,208,255']:['255,255,255','214,244,255','120,205,250','70,150,225'];g.globalCompositeOperation='source-over';
    for(let j=0;j<k;j++)for(let i=0;i<k;i++){const A=P[j*(k+1)+i],B=P[j*(k+1)+i+1],C=P[(j+1)*(k+1)+i],D=P[(j+1)*(k+1)+i+1];
      for(const t of[[A,B,C],[B,D,C]]){const v=R();g.beginPath();t.forEach((q,z)=>z?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=`rgba(${T[v*4|0]},${(.2+R()*.55).toFixed(2)})`;g.fill();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=Math.max(.6,u*.55);g.stroke()}}}
  if(M.cau){const l=cauVong(g,n,p),nhe=M.vang||M.kim;
    if(!nhe){phu('color',l);phu('multiply',l,.42);phu('screen',l,.22)}
    else{ /* chung với vàng, kim cương: chỉ chừa từng dải chéo để còn thấy chất bên dưới */
      const b=tam(n),h=b.getContext('2d');h.fillStyle=l;h.fillRect(0,0,n,n);h.globalCompositeOperation='destination-in';const m=h.createLinearGradient(n*.1,n*.1,n*.9,n*.6);for(let i=0;i<=6;i++)m.addColorStop(i/6,i%2?'rgba(0,0,0,.95)':'rgba(0,0,0,0)');h.fillStyle=m;h.fillRect(0,0,n,n);
      g.globalCompositeOperation='color';g.drawImage(b,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=.6;g.drawImage(b,0,0);g.globalAlpha=1}}
  /* vệt sáng quét qua thân */
  if(M.vang||M.kim){const x=n*(-.3+p*1.9),l=g.createLinearGradient(x,0,x+n*.2,n*.1);l.addColorStop(0,'rgba(255,255,255,0)');l.addColorStop(.5,`rgba(255,255,255,${M.kim?.8:.7})`);l.addColorStop(1,'rgba(255,255,255,0)');phu('source-over',l)}
  g.globalCompositeOperation='destination-in';g.drawImage(s,0,0);
  /* nét viền gốc nhấn lại nhẹ cho rõ dáng */
  g.globalCompositeOperation='multiply';g.globalAlpha=M.kim?(M.vang?.4:.62):M.vang?.4:.2;g.drawImage(net0,0,0);g.globalAlpha=1;
  /* quầng ngoài: mỗi biến dị một lớp, lớp sau rộng hơn */
  const b=tam(n),h=b.getContext('2d');let r=1.7*u;const L=[];
  if(M.vang)L.push('#ffd21f');if(M.kim)L.push('#f4fcff','#4fb4f5');if(M.cau)L.push(q=>cauVong(q,n,p));
  const day=n<=72?2.1:1.7;L.map(m=>[m,r=r+day*u*(L.length>1?.75:1)]).reverse().forEach(([m,q])=>{h.drawImage(bongDac(id,n,q,m),0,0)});
  h.drawImage(a,0,0);h.drawImage(matCa(id,n),0,0);return b});

/** Chỗ đặt hạt lấp lánh, luôn nằm trên thân. */
const CHO={};
const cho=id=>CHO[id]||=(()=>{const n=48,s=nen(id,n).getContext('2d').getImageData(0,0,n,n).data,e_=matCa(id,n).getContext('2d').getImageData(0,0,n,n).data,/* e_: tránh che mắt */sat=(i,j)=>{for(let b=-3;b<4;b++)for(let a=-3;a<4;a++)if(e_[((j+b)*n+i+a)*4+3]>120)return 1;return 0},R=hat(id.length*97+id.charCodeAt(2)*31+id.charCodeAt(id.length-1)),L=[];
  for(let q=0;q<3000&&L.length<8;q++){const i=R()*n|0,j=R()*n|0,x=(i+.5)/n*RONG-RONG/2,y=(j+.5)/n*RONG-RONG/2;if(s[(j*n+i)*4+3]>200&&!sat(i,j)&&L.every(e=>Math.hypot(e.x-x,e.y-y)>15-q/300))L.push({x,y,r:5+R()*4,p:R()*TAU,v:1.6+R()*1.6})}return L})();
const lapLanh=(c,id,t,nho)=>{const L=cho(id),k=nho?1.7:1;L.slice(0,nho?4:8).forEach((e,i)=>{const s=t?Math.max(0,.5+.5*Math.sin(t*e.v+e.p)):.65+(i%3)*.17;if(s<.08)return;const r=e.r*s*k;
  c.globalAlpha=.4*s;c.fillStyle='#fff';c.beginPath();c.arc(e.x,e.y,r*.62,0,TAU);c.fill();c.globalAlpha=1;sao4(e.x,e.y,r*1.22,'rgba(110,70,190,.55)');sao4(e.x,e.y,r,i%3===1?'#fff6b8':i%3===2?'#d6f4ff':'#fff')})};

const chon=n=>CO.find(v=>v>=n)||CO[CO.length-1];
/**
 * Vẽ một con cá, mặt quay sang phải, giữa ở (x,y), nằm gọn trong ô vuông cạnh w.
 * ca: {id,mau:['lap','vang','kim','cau']} hoặc chỉ mã loài. t: giây, để 0 là đứng yên. bong: bóng tối cho loài chưa bắt.
 */
export function veCa(g,ca,{x=0,y=0,w=100,t=0,bong=false}={}){
  const id=typeof ca==='string'?ca:ca?.id;if(!VE[id]||!(w>0))return;
  const mau=Array.isArray(ca?.mau)?ca.mau:[],M={vang:+mau.includes('vang'),kim:+mau.includes('kim'),cau:+mau.includes('cau')},m=g.getTransform?.(),z=m?Math.hypot(m.a,m.b):1,n=chon(w*z*RONG/100*.92),R=w*RONG/100;
  const s=bong?giu('d|'+id+'|'+n,()=>{const a=tam(n),h=a.getContext('2d');h.drawImage(bongDac(id,n,1.4*n/RONG,'#8fa6c4'),0,0);h.drawImage(bongDac(id,n,0,'#22324a'),0,0);return a}):
    M.vang||M.kim||M.cau?bienDi(id,n,M,t?Math.floor((t/3.2%1+1)%1*PHA):13):toan(id,n);
  g.save();g.translate(x,y);
  if(t&&!bong){const q=Math.sin(t*3.4);g.transform(1+q*.012,q*.035,0,1-q*.012,0,0)}
  g.drawImage(s,-R/2,-R/2,R,R);
  if(!bong&&mau.includes('lap')){const cu=c;c=g;g.scale(w/100,w/100);lapLanh(g,id,t,w*z<70);c=cu}
  g.restore();
}

const ANH=new Map(),MAXANH=160;
const nho=(k,ve)=>{let u=ANH.get(k);if(u)ANH.delete(k);else u=ve();ANH.set(k,u);if(ANH.size>MAXANH)ANH.delete(ANH.keys().next().value);return u};
const netAnh=()=>Math.min(2,Math.max(1,globalThis.devicePixelRatio||1));
/** Ảnh dataURL vuông cạnh px (điểm ảnh CSS, tự nét theo màn hình) để đặt vào thẻ img trong bảng. */
export function caAnh(ca,px=64,bong=false){
  const id=typeof ca==='string'?ca:ca?.id;if(!VE[id])return'';
  const mau=['lap','vang','kim','cau'].filter(k=>ca?.mau?.includes?.(k)),n=Math.round(px*netAnh());
  return nho([id,mau,n,+!!bong].join('|'),()=>{const a=tam(n);veCa(a.getContext('2d'),{id,mau},{x:n/2,y:n/2,w:n*.84,bong});return a.toDataURL()});
}

/* ---------- Cần câu ---------- */
/* Ô 100 x 100, cầm ở góc trái dưới, ngọn ở góc phải trên. ngon: đầu cần, nơi buộc dây. */
const CAN={
  0:{ngon:[36,-40],ink:'#6b4a1c'},1:{ngon:[38,-41],ink:'#7a2f22'},2:{ngon:[39,-42],ink:'#1d3f78'},3:{ngon:[39,-42],ink:'#8a5a08'},4:{ngon:[39,-42],ink:'#3b2a86'},be:{ngon:[27,-29],ink:'#a13f6b'}};
const than2=(d,ink,m,a,b)=>{net(d,ink,a+3.4);net(d,m,a);if(b)net(d,b,Math.max(1.1,a*.3))};
const guong=(x,y,r,m,ink,tay)=>{net(`M${x} ${y}l${r*1.2} ${r*1.1}`,ink,3.6);o(x+r*1.3,y+r*1.2,2.8,tay,ink,1.6);o(x,y,r,m,ink,2.3);o(x,y,r*.5,'#fff',ink,1.6)};
const khoen=(L,m,ink)=>L.forEach(([x,y])=>o(x,y,2.5,m,ink,1.5));
const VECAN={
  0(){const n='#6b4a1c';than2('M-40 42Q0 4 36 -40',n,'#d9b45a',5.4,'#f6e09a');for(const [x,y]of[[-26,28],[-10,11.5],[6,-6],[20,-21.500]])net(`M${x-3.6} ${y-3}l6.6 6`,n,2.4);net('M-38 40L-29 31','#fff1cf',7);net('M-38.5 37l4.5 4.5M-34.5 33.5l4.5 4.5',n,1.7);f('M9 -8Q10 -22 22 -22Q22 -9 9 -8Z','#8fce5c','#3f7a2c',2)},
  1(){const n='#7a2f22';than2('M-24 26Q8 -4 38 -41',n,'#f0603f',4,'#ffb79b');than2('M-41 43L-21 23',n,'#d99a5b',7.4,'#f3c48d');khoen([[2,2],[20,-17],[38,-41]],'#fff1cf',n);guong(-12,24,7,'#dfe6ee',n,'#f0603f')},
  2(){const n='#1d3f78';than2('M-24 26Q10 -4 39 -42',n,'#3f8df0',4.2,'#bfe4ff');net('M-6 9L-2 5.3M12 -9L16 -13',n,6);net('M-6 9L-2 5.3M12 -9L16 -13','#ffd84a',4.4);than2('M-42 44L-21 23',n,'#34405c',7.8,'#7487b0');khoen([[4,-.500],[22,-20],[39,-42]],'#fff',n);guong(-11,25,8.6,'#9fd2ff',n,'#ffd84a')},
  3(){const n='#8a5a08';than2('M-24 26Q10 -4 39 -42',n,'#ffc928',4.8,'#fff6bd');than2('M-42 44L-21 23',n,'#b0313f',8.2,'#ff8f8a');net('M-35.5 34.5l5 5M-29.5 28.5l5 5','#ffe27a',2.2);khoen([[4,-.500],[22,-20],[39,-42]],'#fffbe0',n);guong(-10,26,9.6,'#ffd84a',n,'#e8415a');sao5(-10,26,5,'#e8415a',n,1.2);o(-43,45,4.4,'#e8415a',n,2);f('M8 -5l-7 -6l9 -2l3 -9l5 8Z','#fff0a0',n,1.8)},
  4(){const n='#3b2a86',g=c.createLinearGradient(-24,26,39,-42);CAU.forEach((k,i)=>g.addColorStop(i/5,k));
    than2('M-24 26Q10 -4 39 -42',n,g,5.6,'rgba(255,255,255,.85)');for(const [x,y,s]of[[0,3,1],[14,-11,-1],[27,-27,1]])f(`M${x} ${y}q${s*-2} ${s*-9} ${s*-9} ${s*-11}q${s*-2} ${s*8} ${s*5} ${s*13}Z`,'#a6f4ff',n,1.8);
    than2('M-42 44L-21 23',n,'#6f5be0',8.6,'#c9bcff');guong(-9,27,10.4,'#ffd6f2',n,'#7ff0e6');for(let i=-2;i<=2;i++)net(`M-9 34L${-9+i*3.700} ${19+Math.abs(i)*1.900}`,'#e07fc0',1.7);o(-9,34,2.4,'#fff',n,1.3);o(-43,45,5.4,'#e8fdff',n,2);o(-44.5,43.5,1.7,'#fff');khoen([[39,-42]],'#fff6a8',n);sao4(33,-20,6.5,'#fff3a0');sao4(4,-19,5,'#fff');sao4(20,3,4.6,'#bff4ff')},
  be(){const n='#a13f6b';than2('M-20 22Q4 0 27 -29',n,'#ff9ec4',5.4,'#ffe3ef');than2('M-35 37L-16 18',n,'#fff0c9',9,0);net('M-31.5 27.5l6 6M-25.5 22l6 6','#7fd6c2',2.8);khoen([[27,-29]],'#fff',n);o(-6,24,9,'#ffd84a',n,2.3);o(-12.5,16.5,3.6,'#ffd84a',n,2);o(.500,16.5,3.6,'#ffd84a',n,2);o(-9,23,1.3,'#5b2f3f');o(-3,23,1.3,'#5b2f3f');net('M-8 26.5q2 2 4 0','#5b2f3f',1.5)}
};
const capCua=k=>k==='be'?'be':cl(Math.round(+k)||0,0,4);
/** Chỗ buộc dây ở ngọn cần, tính theo phần của w kể từ tâm: x = tâm.x + dauCan(cap).x * w. */
export const dauCan=cap=>{const [x,y]=CAN[capCua(cap)].ngon;return{x:x/100,y:y/100}};
/** Vẽ cần câu: cap 0..4 là 5 cấp của người chơi, 'be' là cần của bé. day:false là bỏ dây và phao để tự vẽ dây. */
export function veCan(g,cap,{x=0,y=0,w=100,day=true}={}){
  const k=capCua(cap);if(!(w>0))return;const m=g.getTransform?.(),z=m?Math.hypot(m.a,m.b):1,n=chon(w*z*RONG/100*.92),R=w*RONG/100;
  const s=giu('c|'+k+'|'+n+'|'+ +!!day,()=>{const a=tam(n);voi(a,n,()=>{if(day){const [q,r]=CAN[k].ngon,h=k==='be'?20:12;net(`M${q} ${r}Q${q+7} ${r+20} ${q+3} ${h}`,'#8fa3bd',1.5);const X=q+3,Y=h+5;o(X,Y,5,'#fff','#7a2f3c',1.9);f(`M${X-5} ${Y}A5 5 0 0 1 ${X+5} ${Y}Z`,'#ff5a5f','#7a2f3c',1.7);net(`M${X} ${Y+5}l0 6q0 5 -4.5 4`,'#6d7f99',1.9)}VECAN[k]()});return a});
  g.drawImage(s,x-R/2,y-R/2,R,R);
}
/** Ảnh dataURL của cần câu, dùng trong bảng. */
export const canAnh=(cap,px=64)=>{const n=Math.round(px*netAnh());return nho('can|'+capCua(cap)+'|'+n,()=>{const a=tam(n);veCan(a.getContext('2d'),cap,{x:n/2,y:n/2,w:n*.92});return a.toDataURL()})};
/** Cho bài thử: số bản và điểm ảnh đang giữ. */
export const khoDem=()=>({ban:KHO.size,px:tong,max:MAXPX,anh:ANH.size});
