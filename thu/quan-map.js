// NHÀ HÀNG, phần hình: bố cục, cảnh nền, bàn ghế, bếp và khách. Luật chơi nằm ở quan.js.
// Khách vẽ bằng mã theo GUESTS; sau này có ảnh thật thì thay trong guest().
import {deco} from './quan-them.js?v=1226154955';
const TAU=6.2832,FONT='"Baloo 2",sans-serif';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const grad=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const text=(g,s,x,y,z,f)=>{g.fillStyle=f;g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
const half=(g,x,y,a,b,f,up=true)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,up?Math.PI:0,up?TAU:Math.PI);g.fill()};
const leafy=(g,x,y,q,d='#2f7d55',l='#55ac6c')=>{ell(g,x,y,q,q*.88,d);ell(g,x-q*.25,y-q*.3,q*.62,q*.48,l)};

/** Khách. h: màu tóc | s: da | c: áo | p: quần | kind: kiểu tóc, mũ. Nhân vật tự nghĩ ra. */
export const GUESTS=[
 {n:'Bác nông dân',s:'#f4c9a0',h:'#e8e4dc',c:'#6fae5a',p:'#5a6fa8',kind:'straw'},
 {n:'Cô văn phòng',s:'#ffdcc0',h:'#5b3a2e',c:'#f4f1ea',p:'#4a5578',a:'#d9568a',kind:'bun',gl:1},
 {n:'Cậu học trò',s:'#ffd8b4',h:'#3a3540',c:'#4f8fd8',p:'#c8b48a',a:'#ffd23c',kind:'cap'},
 {n:'Chú thợ bánh',s:'#f6cfa8',h:'#7a4a2c',c:'#e2574a',p:'#4b4f5e',a:'#fff',kind:'mus'},
 {n:'Bà ngoại',s:'#f8d6ba',h:'#d9d4e4',c:'#b07cc6',p:'#7a5f9c',a:'#ffe08a',kind:'gran',gl:1},
 {n:'Cô ca sĩ',s:'#ffe0c8',h:'#f08aa8',c:'#3fa79a',p:'#2f6f78',a:'#ffd23c',kind:'long'},
 {n:'Anh đưa thư',s:'#f0c49a',h:'#4a3020',c:'#3f6fb8',p:'#2f4a78',a:'#ffb03a',kind:'post'},
 {n:'Bé nơ đỏ',s:'#ffe2cc',h:'#8a5a34',c:'#ffd45e',p:'#e8785a',a:'#e8483f',kind:'bow',k:.84},
 {n:'Cô giáo',s:'#ffe0c4',h:'#2f2a38',c:'#dff0ea',p:'#7a4a5e',a:'#3fa79a',kind:'bun',gl:1},
 {n:'Anh lái xe điện',s:'#f2c8a0',h:'#2e2622',c:'#b8433a',p:'#3a3f55',a:'#ffe08a',kind:'post'},
 {n:'Ông sửa đồng hồ',s:'#f3cfae',h:'#c9c6d2',c:'#5f8a78',p:'#4d4a5c',a:'#e8d8b0',kind:'straw'},
 {n:'Sinh viên mỹ thuật',s:'#ffe4d0',h:'#7fb6d8',c:'#f2a53c',p:'#5a4a7a',a:'#fff',kind:'long'}];

/** Vẽ một khách, chân ở (0,0). o: {t,calm,walk,sit,eat,happy,sad,dir}. */
export function guest(c,G,o){const{t=0,calm,walk,sit,eat,happy,sad,dir=0}=o,k=G.k||1,b=calm?0:walk?Math.abs(Math.sin(t*7))*3.5:Math.sin(t*2)*.9,sw=walk&&!calm?Math.sin(t*7)*5:0,S=G.s,H=G.h;
 c.save();c.scale(k,k);
 if(!sit){for(const s of[-1,1]){rr(c,s*7-5,-22-(s*sw>0?s*sw*.5:0),10,20,4,G.p);ell(c,s*7+dir*2,-2-(s*sw>0?s*sw*.6:0),7,4,'#4a3428')}}
 c.translate(0,-b);
 // tóc dài phía sau
 if(G.kind==='long'){rr(c,-24,-88,48,58,20,H)}if(G.kind==='bow'){for(const s of[-1,1])ell(c,s*24,-64,8,13,H,s*.3)}
 // thân
 c.fillStyle=G.c;c.beginPath();c.moveTo(-13,-54);c.quadraticCurveTo(0,-59,13,-54);c.lineTo(18,-19);c.quadraticCurveTo(0,-13,-18,-19);c.fill();
 if(G.kind==='bun'){poly(c,'#4a5578',[-13,-54],[-4,-54],[-3,-17],[-18,-19]);poly(c,'#4a5578',[13,-54],[4,-54],[3,-17],[18,-19]);poly(c,G.a,[-4,-53],[4,-53],[0,-46])}
 else if(G.kind==='mus'){rr(c,-10,-47,20,30,4,G.a);line(c,G.a,3,[-9,-46],[-11,-55]);line(c,G.a,3,[9,-46],[11,-55])}
 else if(G.kind==='straw'){for(const s of[-1,1])line(c,G.p,5,[s*8,-54],[s*8,-38]);rr(c,-13,-40,26,23,5,G.p);ell(c,-7,-37,1.6,1.6,'#ffd23c');ell(c,7,-37,1.6,1.6,'#ffd23c')}
 else if(G.kind==='cap'){line(c,G.a,3.4,[-13,-34],[14,-34]);poly(c,'#fff',[-6,-55],[6,-55],[0,-47])}
 else if(G.kind==='gran'){for(let i=0;i<5;i++)ell(c,-10+i*5,-52,3.2,3,G.a);for(let i=0;i<3;i++)ell(c,0,-42+i*8,1.8,1.8,G.a)}
 else if(G.kind==='post'){line(c,'#8a5a2f',4,[-12,-53],[14,-26]);rr(c,8,-34,15,14,3,'#a96c38');rr(c,8,-34,15,6,3,'#c98a4c')}
 else if(G.kind==='bow'){for(let i=0;i<4;i++)ell(c,-9+i*6,-24-i%2*10,2,2,'#fff')}
 else if(G.kind==='long'){poly(c,G.a,[0,-46],[3,-39],[10,-38],[5,-33],[6,-26],[0,-30],[-6,-26],[-5,-33],[-10,-38],[-3,-39])}
 // tay
 const e=eat&&!calm?Math.max(0,Math.sin(t*3.2)):0,arm=(s,x,y)=>{line(c,G.c,8,[s*13,-49],[(s*13+x)/2+s*3,(-49+y)/2+2]);line(c,S,6.5,[(s*13+x)/2+s*3,(-49+y)/2+2],[x,y])};
 if(happy){const w=calm?0:Math.sin(t*9)*3;arm(-1,-27,-72+w);arm(1,27,-72-w)}
 else if(eat){arm(-1,-15,-31);arm(1,15-e*9,-32-e*27);line(c,'#dfe6ea',2.6,[15-e*9,-32-e*27],[8-e*6,-36-e*29])}
 else{arm(-1,-20-sw*.5,-29);arm(1,20-sw*.5,-29)}
 // đầu
 c.translate(dir*1.5,-76);
 if(G.kind==='bun'){ell(c,0,-25,10,9,H)}if(G.kind==='gran'){ell(c,0,-23,13,10,H)}
 ell(c,0,-3,25.5,23.5,G.kind==='mus'||G.kind==='straw'?S:H);for(const s of[-1,1])ell(c,s*23,2,4,5.5,S);
 ell(c,0,2,22.5,20,S);
 const bl=!calm&&(t+G.n.length)%3.7<.13,dx=dir*4;
 for(const s of[-1,1]){const x=s*8.5+dx;if(happy){c.strokeStyle='#3b2219';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.arc(x,5,3.6,3.5,5.9);c.stroke()}else if(bl)line(c,'#3b2219',2.2,[x-3,4],[x+3,4]);else{ell(c,x,3.5,3.4,4.7,'#3b2219');ell(c,x-1.1,1.7,1.3,1.5,'#fff')}
  ell(c,s*14.5+dx*.6,10,4,2.4,'#ff8f8f88');if(sad)line(c,H,2,[x-s*-3,-4.5],[x+s*3.5,-2.5])}
 c.strokeStyle='#8a3a2e';c.lineWidth=2;c.lineCap='round';c.beginPath();if(eat)ell(c,dx,12,2.4+e,2+e*1.6,'#a8453a');else if(happy){half(c,dx,10,5.5,5.5,'#a8453a',false)}else if(sad){c.arc(dx,15,4,3.6,5.8);c.stroke()}else{c.arc(dx,9,4,.4,2.7);c.stroke()}
 // tóc mái, mũ
 const fringe=(d=0)=>{c.fillStyle=H;c.beginPath();c.moveTo(-24,2);c.quadraticCurveTo(-25,-27,0,-27);c.quadraticCurveTo(25,-27,24,2);c.quadraticCurveTo(19,-8,14,-9+d);c.quadraticCurveTo(8,-4,2,-9+d);c.quadraticCurveTo(-6,-3,-12,-9+d);c.quadraticCurveTo(-19,-7,-24,2);c.fill()};
 if(G.kind==='straw'){for(const s of[-1,1])ell(c,s*20,-4,5,8,H);ell(c,0,-14,33,8,'#d9a233');half(c,0,-15,20,17,'#eebb4e');c.fillStyle='#c0503a';c.fillRect(-20,-19,40,5);line(c,'#f7d98a',1.6,[-28,-14],[28,-14]);line(c,H,4,[-5+dx,9],[5+dx,9])}
 else if(G.kind==='mus'){for(const s of[-1,1])ell(c,s*21,-2,5,9,H);half(c,0,-13,20,8,H);rr(c,-15,-29,30,13,4,'#fff');for(const[a,q]of[[-11,8],[11,8],[0,10]])ell(c,a,-32,q,q*.85,'#fff');c.fillStyle='#e3e6ee';c.fillRect(-15,-20,30,3);ell(c,-5+dx,8.5,5.5,2.8,H,.25);ell(c,5+dx,8.5,5.5,2.8,H,-.25)}
 else if(G.kind==='cap'){fringe();half(c,0,-10,25,20,'#e8483f');rr(c,(dir<0?-34:-6),-13,40,6,3,'#c0332c');ell(c,0,-29,3,2.4,'#fff')}
 else if(G.kind==='post'){fringe();half(c,0,-13,24,15,G.c);rr(c,-26,-15,52,6,3,'#2f4a78');rr(c,-5,-25,10,8,2,G.a)}
 else{fringe(G.kind==='gran'?-3:0);if(G.kind==='bow'){for(const s of[-1,1])poly(c,G.a,[0,-25],[s*15,-34],[s*15,-17]);ell(c,0,-25,4,4,'#b7302f')}if(G.kind==='long'){ell(c,16,-18,4,4,G.a);ell(c,16,-18,1.8,1.8,'#fff')}}
 if(G.gl){c.strokeStyle='#5a4a6a';c.lineWidth=1.8;for(const s of[-1,1]){c.beginPath();c.arc(s*8.5+dx,4,6.6,0,TAU);c.stroke()}line(c,'#5a4a6a',1.8,[-2+dx,4],[2+dx,4])}
 c.restore()}

const NIGHT=(a,b,n)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=p(a),y=p(b);return`rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*n)).join()})`};
/** Vì sao bàn a (tầng a.f, bán kính a.r) không đứng được ở (a.x,a.y): 'do' vướng đồ, 'ban' sát bàn khác, '' là được. T: các bàn đã đặt, k: độ khít (1 là thường). */
export function chan(o,a,T,san,tang,k=1){const st=o.stairs[a.f],B=a.f?[[o.lift.x,o.lift.y,70+a.r,54]]:[[o.sink.x,o.sink.y,28+a.r,46],[o.till.x,o.till.y,34+a.r,48],[o.gate.x,o.gate.y,46+a.r*.6,62],...o.plants.map(p=>[p.x,p.y,16+a.r,34]),...(san?[[o.stage.x,o.stage.y,o.stage.r+a.r*1.15+6,62]]:[])];if(tang>1)B.push([st.x,st.y,40+a.r*.6,62]);if(a.f===1&&o.len)B.push([o.len.x,o.len.y,40+a.r*.6,62]);
 if(T.some(t=>t!==a&&t.f===a.f&&((t.x-a.x)/((t.r+a.r)*1.06*k))**2+((t.y-a.y)/(62*k))**2<1))return'ban';return B.some(([x,y,p,q])=>((x-a.x)/p)**2+((y-a.y)/q)**2<1)?'do':''}
/** Chỗ trống thoáng nhất cho bàn a, hoặc null nếu tầng đó hết chỗ. */
export function timCho(o,a,T,san,tang,k=1){let best=null,far=-1;const L=T.filter(t=>t!==a&&t.f===a.f);for(let y=o.HZ+165;y<=o.low;y+=9)for(let x=a.r+8;x<=o.W-a.r-8;x+=12){if(chan(o,{f:a.f,r:a.r,x,y},L,san,tang,k))continue;const d=L.length?Math.min(...L.map(t=>Math.hypot((t.x-x)/1.7,(t.y-y)*1.1))):-Math.abs(x-o.W/2);if(!best||d>far){far=d;best=[x,y]}}return best}
/** Bán kính bàn: càng nhiều bàn thì bàn càng nhỏ. */
export const coBan=(o,f,n)=>o.nar?n>8?39:n>4?44:!f&&o.big?46:50:n>8?45:n>4||!f&&o.big?50:56;
export const quan={id:'resto',n:'Nhà hàng',price:0,say:'Quán nhỏ ấm cúng.',
 /** nar: điện thoại dọc. big: đã mở rộng (rong gấp rưỡi, lướt ngang). T: số bàn mỗi tầng. fl: tầng đang xem.
  * Bàn của mọi tầng nằm chung một mảng tables, mỗi bàn có f là số tầng. */
 layout({W,H,HZ,nar:nq,big=false,T=[3,0,0],pots:np=2,fl=0,xep={},san=0,tang=1}){const nar=nq??W<620,D=H-HZ,P=(x,f)=>({x:W*x,y:HZ+D*f}),cy=HZ+84,x0=14,x1=W*(big?nar?.64:.5:nar?.71:.6),cw=x1-x0,at=f=>x0+cw*f;
  const AT=nar?{3:[[.27,.52],[.72,.66],[.28,.88]],4:[[.26,.52],[.74,.6],[.26,.84],[.74,.93]],5:[[.25,.49],[.75,.55],[.25,.73],[.75,.79],[.25,.97]],6:[[.25,.48],[.75,.52],[.25,.72],[.75,.76],[.25,.96],[.75,.985]]}:{3:[[.2,.74],[.5,.86],[.8,.74]],4:[[.14,.7],[.38,.87],[.62,.7],[.86,.87]],5:[[.11,.7],[.305,.88],[.5,.7],[.695,.88],[.89,.7]],6:[[.1,.66],[.26,.94],[.42,.66],[.58,.94],[.74,.66],[.9,.94]]};
  const BIG=nar?[[.15,.52],[.5,.58],[.85,.52],[.15,.75],[.85,.75],[.5,.81],[.3,.98],[.7,.98]]:[[.08,.68],[.2,.94],[.32,.68],[.44,.94],[.56,.68],[.68,.94],[.8,.68],[.92,.94]],UP=nar?[[.2,.5],[.66,.56],[.34,.86],[.82,.9]]:[[.17,.56],[.4,.88],[.6,.56],[.83,.88]];
  const tables=[],key=(nar?'d':'n')+(big?1:0);
  /** Đặt bàn: bàn đã xếp tay trước, rồi tới chỗ mặc định; chỗ nào đụng bàn khác thì tìm chỗ trống, màn hình chật thì cho khít hơn. */
  const dat=o=>{T.forEach((n,f)=>{const L=f?UP:big?BIG:AT[Math.max(3,Math.min(6,n))],r=coBan(o,f,n),A=Array.from({length:n},(_,j)=>({j,f,r,p:xep[key]?.[f+'.'+j]})),done=[];
    for(const a of[...A.filter(a=>a.p),...A.filter(a=>!a.p)]){const q=L[a.j],w=a.p?[cl(W*a.p[0],r+8,W-r-8),cl(HZ+D*a.p[1],HZ+165,H-18)]:q&&n<=L.length?[W*q[0],HZ+D*q[1]]:null;if(w)[a.x,a.y]=w;
     if(!w||chan(o,a,done,0,1,.8)==='ban'){let s=null;for(const k of[1,.82,.66,.5]){a.r=r*Math.max(.8,k);s=timCho(o,a,done,san,tang,k);if(s)break}[a.x,a.y]=s||w||[W*(.2+.6*Math.random()),HZ+D*.8]}done.push(a)}
    for(const a of A)tables.push({i:tables.length,j:a.j,f,x:a.x,y:a.y,r:a.r})});return o};
  const pf=np<3?[.17,.42]:np<4?[.11,.285,.46]:np<5?[.08,.22,.36,.5]:[.07,.19,.31,.43,.55],sf=np>4?[.7,.82,.94]:[.64,.79,.94],st={x:W*(big?nar?.745:.75:.7),y:HZ+44,w:78};
  return dat({W,HZ,key,nar,big,fl,tall:D,low:H-18,counter:{x0,x1,y:cy,h:54},pots:pf.map(f=>({x:at(f),y:cy-54})),shelf:sf.map(f=>({x:at(f),y:cy-54})),cook:{y:HZ+47},front:cy+22,
   sink:{x:big?nar?W*.05:W*.03+8:nar?Math.max(34,W*.09):W*.05,y:HZ+(nar?146:142)},till:big&&nar?{x:W*.57,y:HZ+138}:nar?{x:W*.655,y:HZ+136}:{x:big?W*.5+52:W*.955,y:HZ+(big?84:78)},stairs:[st,{x:W*(nar?.84:tang>2?.79:.86),y:HZ+44,w:78},{x:W*(nar?.84:tang>2?.79:.86),y:HZ+44,w:78}],len:tang>2?{x:nar?W*.84-Math.max(94,W*.24):Math.min(W*.68,W*.79-98),y:HZ+44,w:78}:null,lift:{x:W*(nar?.3:.2),y:HZ+40},
   gate:{x:W*(big?nar?.91:.88:nar?.86:.83),y:HZ+44,w:86,h:130},tables,plants:big?nar?[P(.96,.36),P(.04,.64)]:[P(.025,.5),P(.975,.6)]:nar?[P(.93,.44),P(.06,.72)]:[P(.045,.56),P(.955,.58)],board:{x:at(big&&!nar?.3:.42),y:HZ-58},stage:big?nar?{x:W*.325,y:HZ+D*.385,r:36}:{x:W*.62,y:HZ+Math.min(118,D*.3),r:48}:nar?{x:W*.5,y:HZ+D*.375,r:36}:{x:W*.68,y:HZ+Math.min(118,D*.3),r:48},cat:nar?[P(.5,.68),P(.52,.9),P(.09,.36)]:[P(.35,.52),P(.93,.42),P(.03,.86)],k:cl(HZ/190,.85,1.15),solid:[],pond:null})},
 paint(g,{W,H,HZ,O,n=0,son={}}){const b=HZ+34,D=H-b;if(O.fl)return paintUp(g,{W,H,HZ,O,n,son});const w=son.T||{a:'#ffe9c7',b:'#ffdcae',w:'#b87444',p:'#c98654',q:'#bd7a49',e:'#8a5230',d:'#7a4526'},F=son.F||['#d99a62','#c57f4b','#8a4f2a'];
  g.fillStyle=grad(g,0,b,w.a,w.b);g.fillRect(0,0,W,b);for(let x=0;x<W;x+=44){g.fillStyle='#ffffff33';g.fillRect(x,0,22,b)}
  rr(g,-4,0,W+8,14,0,'#8a5230');rr(g,-4,11,W+8,5,0,'#6b3d22');
  g.fillStyle=w.w;g.fillRect(0,b-44,W,44);for(let x=4;x<W;x+=30){rr(g,x,b-39,25,34,3,w.p);rr(g,x+3,b-36,19,28,2,w.q)}rr(g,-4,b-49,W+8,7,2,w.e);rr(g,-4,b-6,W+8,8,0,w.d);
  // sàn gỗ
  g.fillStyle=grad(g,b,H,F[0],F[1]);g.fillRect(0,b,W,D+2);for(let y=b,j=0;y<H;j++){const h=17+(y-b)/D*13;g.fillStyle='#00000010';g.fillRect(0,y,W,1.6);for(let x=-(j*67%130);x<W;x+=130){g.fillStyle=(j+x)%3?'#ffffff10':'#00000008';g.fillRect(x+2,y+2,127,h-3);g.fillStyle=F[2]+'66';g.fillRect(x,y,1.6,h)}y+=h}
  // thảm trước cửa và dưới bàn
  ell(g,O.gate.x,O.gate.y+16,56,13,'#a9443a');ell(g,O.gate.x,O.gate.y+15,48,10,'#d9685a');
  // kệ lọ gia vị sau bếp
  const c=O.counter;for(const y of[HZ-12]){rr(g,c.x0+4,y,(c.x1-c.x0)*.9,6,2,'#8a5230');for(let x=c.x0+16,i=0;x<c.x0+(c.x1-c.x0)*.86;x+=21,i++){const h=[17,13,20,15][i%4];rr(g,x-7,y-h,14,h,3,['#e2574a','#ffd23c','#7dbd6a','#f3ead8','#d98a4c'][i%5]);rr(g,x-6,y-h-4,12,5,2,'#7a4526')}}},
 /** Phần nền có cử động: cửa sổ theo giờ và thời tiết, cửa ra vào, biển tên, đèn. s: {name,night,rain,music}. */
 live(c,{W,HZ,O,t,calm,q:s={}}){const n=s.night||0,rain=s.rain,win=(x,y,w,h)=>{rr(c,x-w/2-6,y-6,w+12,h+12,5,'#8a5230');c.save();c.beginPath();c.rect(x-w/2,y,w,h);c.clip();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,NIGHT(rain?'#8fa6b8':'#7fcdf0','#1b2450',n));g.addColorStop(1,NIGHT(rain?'#b9c8d0':'#e2f6f2','#3b3f78',n));c.fillStyle=g;c.fillRect(x-w/2,y,w,h);
   ell(c,x-w*.2,y+h+6,w*.5,h*.42,NIGHT('#7cc06a','#22483f',n));ell(c,x+w*.35,y+h+8,w*.45,h*.36,NIGHT('#5fa85a','#1b3b38',n));if(n>.6)for(let i=0;i<5;i++)ell(c,x-w/2+(i*37%w),y+6+i*11%(h*.5),1.3,1.3,'#fff');
   if(rain)for(let i=0;i<12;i++){const a=calm?i/12:(t*1.5+i*.37)%1;line(c,'#e6f4ffb0',1.5,[x-w/2+(i*29%w),y+a*h],[x-w/2+(i*29%w)-3,y+a*h+9])}c.restore();c.fillStyle='#fff3dc';c.fillRect(x-1.5,y,3,h);c.fillRect(x-w/2,y+h*.48,w,3);rr(c,x-w/2-9,y+h+4,w+18,6,2,'#a9683c')};
  if(O.fl)return liveUp(c,{W,HZ,O,t,calm,s,win});
  if(!O.nar){for(const f of O.big?[.56,.66,.965]:[.7,.95])win(W*f,HZ-86,60,64)}
  if((s.floors||1)>1)stairs(c,O.stairs[0],'Tầng 2')
  // cửa
  const G=O.gate;c.save();c.translate(G.x,G.y);rr(c,-46,-128,92,130,[10,10,0,0],'#7a4526');rr(c,-39,-121,78,121,[7,7,0,0],'#b7613a');rr(c,-31,-113,62,52,5,'#8a4a2a');c.save();c.beginPath();c.rect(-28,-110,56,46);c.clip();c.fillStyle=NIGHT(rain?'#a9bcc8':'#a9e0ee','#2a3264',n);c.fillRect(-28,-110,56,46);ell(c,0,-62,40,16,NIGHT('#7cc06a','#22483f',n));if(rain)for(let i=0;i<6;i++){const a=calm?i/6:(t*1.5+i*.31)%1;line(c,'#fff9',1.5,[-24+i*10,-110+a*46],[-27+i*10,-102+a*46])}c.restore();
  c.fillStyle='#8a4a2a';c.fillRect(-1.5,-110,3,46);rr(c,-28,-52,56,42,4,'#a65531');ell(c,27,-50,4,4,'#ffd23c');rr(c,-27,-60,54,19,6,'#fff6df');text(c,'Ra phố',0,-50,13.5,'#8a3a22');c.restore();
  // biển tên
  const B=O.board,w=Math.min(W*.5,Math.max(130,(s.name||'').length*11+44));for(const a of[-.36,.36])line(c,'#6b3d22',2,[B.x+w*a,14],[B.x+w*a,B.y-18]);rr(c,B.x-w/2-4,B.y-21,w+8,42,11,'#6b3d22');rr(c,B.x-w/2,B.y-17,w,34,8,'#c0433a');rr(c,B.x-w/2+3,B.y-14,w-6,28,6,'#d9584a');c.font=`800 20px ${FONT}`;const z=Math.min(20,20*(w-20)/Math.max(1,c.measureText(s.name||'').width));text(c,s.name||'',B.x,B.y+1.5,z,'#fff6df');
  deco(c,s.deco||0,{W,HZ,nar:O.nar},t,calm);
  // đèn lồng
  const L=O.nar?[.06,.62]:[.03,.33,.61];for(const f of L)lantern(c,W*f,14,s.bo,t+f*7,calm);
  for(const f of L){const g=c.createRadialGradient(W*f,50,4,W*f,50,120);g.addColorStop(0,`rgba(255,214,130,${.2+.25*n})`);g.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g;c.fillRect(W*f-120,0,240,190)}
  if(n>.05){c.fillStyle=`rgba(70,40,90,${.13*n})`;c.fillRect(0,0,W,3000)}},
 objects(O){const C=O.counter;return[{y:C.y,draw(c){if(O.fl)return;const w=C.x1-C.x0,y=C.y-C.h;ell(c,(C.x0+C.x1)/2,C.y+2,w/2+6,9,'#6b3a1e55');rr(c,C.x0,y+8,w,C.h-6,5,'#a55f35');for(let x=C.x0+6;x<C.x1-12;x+=26){rr(c,x,y+18,21,C.h-22,3,'#bb7343');rr(c,x+3,y+21,15,C.h-28,2,'#c98352')}rr(c,C.x0-6,y,w+12,12,5,'#f6dcae');rr(c,C.x0-6,y+8,w+12,4,2,'#d9b27c');
   // mặt bếp
   const s=O.shelf[0].x-28;rr(c,C.x0,y-1,s-C.x0-6,8,3,'#59616e');for(const p of O.pots)ell(c,p.x,y+2,25,5,'#3b414b');rr(c,s,y-3,C.x1-s+2,6,3,'#fff6e4')}}]},
 lights:()=>[],thumb(){}};

/** Cầu thang âm tường, chân ở (x,y). */
function stairs(c,o,s,xuong){c.save();c.translate(o.x,o.y);rr(c,-42,-128,84,130,[42,42,0,0],'#7a4526');rr(c,-35,-120,70,121,[35,35,0,0],'#5a2f1c');c.save();c.beginPath();c.roundRect(-35,-120,70,121,[35,35,0,0]);c.clip();
 if(xuong){/* bậc đi xuống: càng sâu càng tối, tay vịn chúi xuống */rr(c,-35,-120,70,121,0,'#3a2016');for(let i=0;i<7;i++){const y=-62+i*9.500,k=i/6;rr(c,-35,y,70,64,0,['#8a5636','#9a6240','#ab6f49','#bb7c51','#c98652','#d5935c','#dfa067'][i]);c.fillStyle='#ffffff'+['1a','22','2c','36','42','4e','5a'][i];c.fillRect(-35,y,70,2.500)}const g=c.createLinearGradient(0,-70,0,0);g.addColorStop(0,'#1d0f0aee');g.addColorStop(1,'#1d0f0a00');c.fillStyle=g;c.fillRect(-35,-120,70,121);for(const x of[-27,27])line(c,'#f6dcae',4,[x,-2],[x*.62,-66])}
 else{for(let i=0;i<8;i++){const y=-12*i;rr(c,-35+i*3.4,y-12,70-i*3.4+4,13,0,i%2?'#d99a62':'#c98652');c.fillStyle='#f0bd86';c.fillRect(-35+i*3.4,y-12,74-i*3.4,3)}const g=c.createLinearGradient(0,-120,0,-60);g.addColorStop(0,'#ffe3a0cc');g.addColorStop(1,'#ffe3a000');c.fillStyle=g;c.fillRect(-35,-120,70,70)}
 c.restore();if(!xuong)line(c,'#f6dcae',4,[-30,-20],[4,-92]);const w=68;rr(c,-w/2,-148,w,21,7,xuong?'#ffe3da':'#e6f6d8');text(c,s,s.length>6?0:7,-137,12.500,xuong?'#a3341f':'#2c6b34');if(s.length<7){const u=-20,v=-137.500,d=xuong?1:-1;poly(c,xuong?'#a3341f':'#2c6b34',[u-5,v-d*3.500],[u+5,v-d*3.500],[u,v+d*4.500])}c.restore()}
/** Tủ thang máy đồ ăn ở tầng trên, chân ở (x,y). */
function lift(g,o){g.save();g.translate(o.x,o.y);rr(g,-64,-100,128,104,8,'#8a5230');rr(g,-57,-93,114,54,5,'#4a3226');for(const x of[-28,0,28])ell(g,x,-45,13,4,'#6b4a38');rr(g,-60,-40,120,9,3,'#f6dcae');rr(g,-57,-30,114,30,4,'#b77444');for(const x of[-28,28])ell(g,x,-15,3,3,'#ffd23c');rr(g,-40,-121,80,21,7,'#fff6df');text(g,'Đồ ăn lên',0,-110,12.5,'#8a3a22');g.restore()}
const skyline=(g,W,b,n)=>{let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(const[f,hh]of[[n>.5?'#454a86':'#b7dcea',88],[n>.5?'#34386c':'#93c4d8',56]])for(let x=-8;x<W;){const w=28+R()*34,h=hh*(.55+R()*.7);rr(g,x,b-h,w-3,h+4,2,f);for(let j=0;j<4;j++)for(let i=0;i<2;i++)if(R()<.6)rr(g,x+6+i*12,b-h+8+j*14,5,7,1,n>.5?'#ffd98acc':'#ffffff77');x+=w}};
/** Nền tầng 2 và sân thượng. */
function paintUp(g,{W,H,HZ,O,n,son={}}){const b=HZ+34,D=H-b,roof=O.fl===2,w=son.T||{a:'#dff0ea',b:'#c9e4db',w:'#8fb5a6',p:'#a5c8ba',e:'#5f7f74',d:'#54746a'},F=son.F||['#c98d5e','#a96a44','#6b3a24'];
 if(!roof){g.fillStyle=grad(g,0,b,w.a,w.b);g.fillRect(0,0,W,b);for(let x=0;x<W;x+=44)for(let y=24,j=0;y<b-50;y+=26,j++)ell(g,x+(j%2)*22+10,y,2.4,2.4,'#ffffffaa');rr(g,-4,0,W+8,14,0,w.e);g.fillStyle=w.w;g.fillRect(0,b-44,W,44);for(let x=4;x<W;x+=30)rr(g,x,b-39,25,34,3,w.p);rr(g,-4,b-49,W+8,7,2,w.e);rr(g,-4,b-6,W+8,8,0,w.d);
  g.fillStyle=grad(g,b,H,F[0],F[1]);g.fillRect(0,b,W,D+2);for(let y=b,j=0;y<H;j++){const h=17+(y-b)/D*13;g.fillStyle='#00000012';g.fillRect(0,y,W,1.6);for(let x=-(j*67%130);x<W;x+=130){g.fillStyle=(j+x)%3?'#ffffff12':'#0000000a';g.fillRect(x+2,y+2,127,h-3);g.fillStyle=F[2]+'66';g.fillRect(x,y,1.6,h)}y+=h}
  // tủ sách và ghế dài sát tường
  if(!(O.nar&&O.len)){const X=W*(O.nar?.57:.4);rr(g,X-46,b-112,92,112,5,'#8a5230');for(let j=0;j<3;j++){rr(g,X-40,b-106+j*34,80,28,2,'#5f3820');for(let i=0;i<9;i++)rr(g,X-37+i*8.6,b-102+j*34+(i*5+j)%7,6.6,24-(i*5+j)%7,1,['#e2574a','#ffd23c','#7dbd6a','#6a9fd8','#f3ead8'][(i+j)%5])}}
  if(!O.nar&&!(O.len&&O.len.x-46<W*.53+78))for(const x of[W*(O.len?.53:.66)]){rr(g,x-70,b-34,140,30,10,'#d9738f');rr(g,x-74,b-12,148,24,9,'#c25a78');for(const a of[-34,34])rr(g,x+a-32,b-14,64,14,7,'#f0a0b6')}
 }else{g.fillStyle=n>.5?grad(g,0,b,'#1b2450','#4d4a8c','#c98aa0'):grad(g,0,b,'#7fcdf0','#cdeef7','#fff0d8');g.fillRect(0,0,W,b);if(n>.5){for(let i=0;i<46;i++)ell(g,(i*97%W),6+(i*53)%(HZ*.6),1.3,1.3,'#ffffffcc');ell(g,W*.5,HZ*.4,18,18,'#fff6d0')}else ell(g,W*.5,HZ*.4,20,20,'#fffbe0');skyline(g,W,b-4,n);
  g.fillStyle='#d2b08c';g.fillRect(0,b,W,D+4);for(let y=b,j=0;y<H;j++){const p=(y-b)/D,h=16+p*14,w=52+p*22;for(let x=-(j%2)*w/2;x<W;x+=w)rr(g,x+.8,y+.8,w-1.6,h-1.6,2,['#e6c9a8','#dcbb97','#ecd3b5'][Math.abs(j*7+Math.round(x/w)*5)%3]);y+=h}
  // lan can và bồn hoa
  rr(g,-4,b-46,W+8,7,3,'#fff');rr(g,-4,b-10,W+8,8,3,'#e8ddd0');for(let x=6;x<W;x+=15)rr(g,x,b-42,4,34,2,'#fff');for(let x=20;x<W;x+=62){rr(g,x,b-12,46,18,4,'#c9683f');for(let i=0;i<4;i++){leafy(g,x+7+i*11,b-15-(i%2)*3,8);ell(g,x+7+i*11,b-20-(i%2)*4,3.4,3.4,['#ff7aa8','#ffd23c','#fff'][(i+x)%3|0])}}}
 // thảm lớn giữa phòng, chậu cây, đèn đứng cho đỡ trống
 {const y=HZ+(H-HZ)*.7,a=W*(O.nar?.44:.4),e=(H-HZ)*.25;if(roof){for(const[k,f]of[[1,'#b5d49a'],[.96,'#c7e2ae']])ell(g,W/2,y,a*k,e*k,f);for(let i=0;i<26;i++){const q=i*2.4,k=.25+(i*37%70)/100;ell(g,W/2+Math.cos(q)*a*k,y+Math.sin(q)*e*k,2.6,2,['#fff','#ffd23c','#ff9dbd'][i%3])}}else{for(const[k,f]of[[1,'#8c3f56'],[.97,'#f3d9c4'],[.92,'#a8506a'],[.6,'#b9627c'],[.57,'#a8506a']])ell(g,W/2,y,a*k,e*k,f);for(let i=0;i<28;i++){const q=i/28*TAU;ell(g,W/2+Math.cos(q)*a*.77,y+Math.sin(q)*e*.77,5,3.4,'#f3d9c4')}}
  for(const[x,z]of O.nar?[[.05,.42],[.95,.72]]:[[.03,.42],[.97,.44],[.5,.3]]){const X=W*x,Y=HZ+(H-HZ)*z;ell(g,X,Y+2,22,6,'#6b3a1e44');for(const[u,v,q]of[[-13,-46,14],[13,-48,14],[0,-66,16],[0,-44,14]])leafy(g,X+u,Y+v,q);poly(g,roof?'#c9683f':'#5f7f74',[X-17,Y-32],[X+17,Y-32],[X+12,Y],[X-12,Y]);rr(g,X-19,Y-36,38,8,3,roof?'#e8875a':'#86aa9c')}}
 lift(g,O.lift)}
/** Phần cử động của tầng trên. */
function liveUp(c,{W,HZ,O,t,calm,s,win}){const n=s.night||0;if(O.fl===1){for(const f of O.nar?[]:O.len?[.055,.53]:[.055,.53,.66])win(W*f,HZ-88,66,66);if(O.nar)win(W*.08,HZ-84,44,58)}
 else{if(!calm&&n<.5)for(const[a,y]of[[0,.22],[.55,.34]]){const x=((a+t*.006)%1.2-.1)*W;for(const[d,e,q]of[[-16,3,12],[0,-3,17],[17,3,12]])ell(c,x+d,HZ*y+e,q,q*.62,'#ffffffcc')}if(s.rain)for(let i=0;i<40;i++){const a=calm?i/40:(t*1.4+i*.37)%1;line(c,'#e6f4ff88',1.500,[(i*71)%W,a*HZ],[(i*71)%W-4,a*HZ+12])}}
 stairs(c,O.stairs[O.fl],'Xuống',true);if(O.fl===1&&O.len)stairs(c,O.len,'Lên');
 // dây đèn
 const m=O.nar?3:5,w=W/m;for(let j=0;j<m;j++){const y=q=>22+4*24*q*(1-q);c.strokeStyle='#5a4a3a';c.lineWidth=1.500;c.beginPath();for(let i=0;i<=10;i++)c.lineTo(j*w+w*i/10,y(i/10));c.stroke();for(let i=1;i<8;i++){const q=i/8,x=j*w+w*q,k=calm?.8:(Math.sin(t*2.4+i*1.7+j)+1)/2;if(n>.3){c.globalAlpha=.16*n+.1*k;ell(c,x,y(q)+5,13,13,'#ffd98a')}c.globalAlpha=1;ell(c,x,y(q)+5,4,5,['#ffe08a','#ffb4c8','#bfe8ff'][(i+j)%3])}}
 const hep=O.nar&&O.len&&O.fl===1,B=hep?W*.3:W*.5,v=hep?-58:0,q=O.fl===2?'Sân thượng':'Tầng 2';rr(c,B-54,HZ-62+v,108,30,9,'#6b3d22');rr(c,B-51,HZ-59+v,102,24,7,'#d9584a');text(c,q,B,HZ-46+v,16,'#fff6df');
 if(n>.05&&O.fl===1){c.fillStyle=`rgba(70,40,90,${.13*n})`;c.fillRect(0,0,W,3000)}}
/** Quầy thu ngân, chân ở (x,y). n: số xu đang giữ. */
export function till(c,o,n,ic,t,calm){c.save();c.translate(o.x,o.y);ell(c,0,1,36,8,'#6b3a1e66');rr(c,-31,-38,62,39,5,'#a55f35');rr(c,-26,-31,52,26,3,'#c98352');ic('coin',0,-18,18);rr(c,-35,-44,70,9,4,'#f6dcae');rr(c,-20,-64,40,21,4,'#c0433a');poly(c,'#d9584a',[-17,-64],[17,-64],[12,-78],[-12,-78]);rr(c,-10,-76,20,9,2,'#cfeaf2');for(let i=0;i<3;i++)for(let j=0;j<2;j++)rr(c,-13+i*9.500,-60+j*6,7,4,1,'#ffe9d2');
 const m=Math.min(5,Math.ceil(n/120));for(let i=0;i<m;i++){ell(c,27,-46-i*4,7,3,'#c98a12');ell(c,27,-47.500-i*4,7,3,'#ffd23c')}
 if(n>0){const b=calm?0:Math.abs(Math.sin(t*2.6))*4,s=String(n);c.font='800 16px '+FONT;const w=c.measureText(s).width+34;poly(c,'#ffc93c',[-6,-90-b],[6,-90-b],[0,-82-b]);rr(c,-w/2,-116-b,w,27,13,'#ffc93c');ic('coin',-w/2+15,-102.500-b,19);c.fillStyle='#5a3a00';c.textAlign='left';c.textBaseline='middle';c.fillText(s,-w/2+27,-101.500-b)}c.restore()}
/** Thảm tròn dưới bàn t. */
export function rug(g,t){const[a,b]=t.f===2?['#7aa86a','#9cc98a']:t.f?['#d98aa0','#f0b0c0']:t.i%2?['#5fa39a','#7dbdb2']:['#e6a95c','#f3c581'];if(!t.f)ell(g,t.x,t.y+4,t.r*1.7,t.r*.55,'#8f3b4a55');ell(g,t.x,t.y+2,t.r*1.62,t.r*.5,a);ell(g,t.x,t.y+2,t.r*1.42,t.r*.42,b)}
/** Bàn tròn, chân ở (x,y). b: {dish,coins,dirty,ic}. */
const CLOTH=[[['#f2978a','#f8b0a3','#fff1e6'],['#8fcab8','#a9dccb','#e9f5ee']],[['#e8785a','#f59a7d','#ffe9d8'],['#5fb0c4','#86cbdb','#e4f4f8']],[['#c0507a','#dc7a9d','#ffe6ef'],['#6a68b8','#8f8dd4','#eceafc']],[['#d9a233','#f2c55a','#fff4d4'],['#a8433a','#c9665a','#ffe9dc']]];
export function table(c,o,b,ic,t,calm,l=0,k=''){const r=o.r,Q=k==='keo'?['#f48fb4','#ffb8d0','#fff0f5']:k==='sang'?['#f3ead6','#fffdf6','#fffaf0']:CLOTH[Math.min(3,l)][o.i%2],A=k==='keo'?['#fff','#f0c4d4']:k==='sang'?['#d9a233','#b8862a']:k==='tra'?['#5a3426','#4a281c']:['#8a5230','#7a4526'];c.save();c.translate(o.x,o.y);ell(c,0,2,r*.62,9,'#6b3a1e66');
 if(k==='go'||k==='tra'){const g=k==='go',W=g?['#a96f3e','#d9a266','#e9bb84']:['#4a281c','#74432f','#8a553c'];for(const s of[-1,1])line(c,A[0],7,[s*r*.42,-36],[s*r*.56,0]);line(c,A[1],7,[0,-34],[0,4]);ell(c,0,-37,r,15,W[0]);ell(c,0,-42,r,15,W[1]);ell(c,0,-43,r-5,12.5,W[2]);c.strokeStyle=W[1];c.lineWidth=1.5;for(const q of[.72,.4]){c.beginPath();c.ellipse(0,-43,(r-5)*q,12.5*q,0,0,TAU);c.stroke()}if(!g){rr(c,-r*.62,-47,r*.5,6,2,'#a9c98a');ell(c,-r*.37,-49,5,3,'#fff')}}else{
 rr(c,-6,-34,12,34,4,A[0]);ell(c,0,0,20,6,A[1]);
 c.fillStyle=Q[2];c.beginPath();c.ellipse(0,-42,r,15,0,Math.PI,TAU);c.lineTo(r-3,-26);for(let i=6;i>0;i--){const a=(i-.5)/6*2-1,z=(i-1)/6*2-1;c.quadraticCurveTo(a*(r-3),-14-(1-a*a)*5,z*(r-3),-24-(1-z*z)*5+5)}c.lineTo(-r,-42);c.fill();ell(c,0,-42,r,15,Q[0]);ell(c,0,-43,r-5,12.5,Q[1]);if(k==='sang'){c.strokeStyle='#d9a233';c.lineWidth=2.4;c.beginPath();c.ellipse(0,-43,r-6,12,0,0,TAU);c.stroke()}if(k==='keo')for(let i=0;i<9;i++){const a=i/9*TAU;ell(c,Math.cos(a)*(r-10),-43+Math.sin(a)*9.500,2.600,1.800,'#fff')}}
 rr(c,r*.56,-60,8,15,3,'#cfeaf2');ell(c,r*.56+4,-63,4.5,4.5,'#ff7aa8');ell(c,r*.56+4,-63,1.7,1.7,'#ffe08a');
 if(b.dish)ic(b.dish,-2,-55,34);if(b.dirty){ell(c,-6,-44,17,6,'#dfe5e8');ell(c,-6,-45,13,4.4,'#fff');for(const[x,y]of[[-10,-46],[-3,-44],[-7,-43]])ell(c,x,y,1.8,1.2,'#c98a4c')}
 if(b.coins){const j=calm?0:Math.abs(Math.sin(t*3))*4;ic('coin',10,-56-j,24);ic('coin',22,-52-j*.6,20)}c.restore()}
export function plant(c,o,dry,t,calm){c.save();c.translate(o.x,o.y);ell(c,2,1,20,6,'#6b3a1e55');const w=calm?0:Math.sin(t*1.1+o.x)*1.6,A=dry?['#a99a4e','#c9bb72']:['#2f7d55','#55ac6c'];for(const[x,y,q]of[[-12,-44,13],[12,-46,13],[0,-60,15],[0,-42,13]])leafy(c,x+w*(y/-40),y+(dry?6:0),q,...A);poly(c,'#d9693f',[-16,-30],[16,-30],[11,0],[-11,0]);rr(c,-18,-34,36,8,3,'#f08d5c');c.restore()}
/** Nồi trên bếp với vòng tiến độ; vành vàng 60%..80% là lúc chạm vào sẽ ngon hơn. */
export function pot(c,o,p,ic,t,calm,l=0){const M=[['#7a8b96','#a9b8c1'],['#5f8fa8','#8fc0d6'],['#c0713a','#e8a066'],['#b8475a','#e0788a'],['#d99a1c','#ffd45e']][l];c.save();c.translate(o.x,o.y);rr(c,-22,-22,44,23,[4,4,11,11],M[0]);rr(c,-25,-25,50,6,3,M[1]);line(c,'#4c5a63',4,[-28,-16],[-23,-16]);line(c,'#4c5a63',4,[23,-16],[28,-16]);
 if(p){for(let i=0;i<3;i++){const a=calm?.4:(t*.6+i/3)%1;c.globalAlpha=(1-a)*.6;ell(c,-9+i*9+Math.sin(a*6+i)*3,-30-a*26,5+a*5,5+a*5,'#fff')}c.globalAlpha=1;for(let i=0;i<3;i++)ell(c,-9+i*9,1.5,3,4+(calm?0:Math.sin(t*13+i*2)),'#ff9a2e');
  const y=-52,f=Math.min(1,p.t/p.dur),A=-1.571;ell(c,0,y,22,22,'#fff');c.lineWidth=5;c.lineCap='butt';const arc=(a,b,s)=>{c.strokeStyle=s;c.beginPath();c.arc(0,y,18.5,A+a*TAU,A+b*TAU);c.stroke()};arc(0,1,'#e8e0d2');if(!p.hit)arc(.6,.8,'#ffc93c');arc(0,f,p.good?'#ffb01f':'#58a64a');if(!p.hit&&f>=.6&&f<=.8){const s=calm?1:1+Math.sin(t*12)*.08;c.save();c.translate(0,y);c.scale(s,s);c.strokeStyle='#ffc93c';c.lineWidth=3;c.beginPath();c.arc(0,0,24,0,TAU);c.stroke();c.restore()}ic(p.o.k,0,y,24)}c.restore()}
/** Ghế của bộ bàn ghế mua ở TTTM, đứng sau khách; bộ gốc không có ghế riêng. o: bàn. */
export function chair(c,o,k){if(!k)return;c.save();c.translate(o.x,o.y-15);ell(c,0,2,30,6,'#6b3a1e44');
 if(k==='go'){for(const s of[-1,1])rr(c,s*27-4,-82,8,82,3,'#8a5a34');for(let i=0;i<3;i++)rr(c,-25,-78+i*17,50,9,3,'#c98f58');rr(c,-30,-30,60,9,4,'#d9a266')}
 else if(k==='keo'){c.fillStyle='#f06a98';c.beginPath();c.moveTo(0,-26);c.bezierCurveTo(-56,-56,-38,-98,0,-78);c.bezierCurveTo(38,-98,56,-56,0,-26);c.fill();c.fillStyle='#ff9dc0';c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(-42,-58,-30,-88,0,-70);c.bezierCurveTo(30,-88,42,-58,0,-34);c.fill();for(const s of[-1,1])line(c,'#fff',5,[s*20,-24],[s*24,0]);ell(c,0,-26,31,8,'#fff')}
 else if(k==='tra'){for(const s of[-1,1])rr(c,s*30-3.500,-70,7,70,2,'#5a3426');rr(c,-33,-74,66,8,3,'#74432f');for(let i=-2;i<3;i++)rr(c,i*10-2,-67,4,38,1,'#8a553c');rr(c,-33,-32,66,13,6,'#6f9f5a');rr(c,-33,-32,66,5,3,'#8fbf78')}
 else{rr(c,-35,-92,70,72,[30,30,8,8],'#d9a233');rr(c,-31,-88,62,66,[27,27,6,6],'#8f2f4a');for(const[x,y]of[[-14,-68],[14,-68],[0,-55],[-14,-42],[14,-42]])ell(c,x,y,2.400,2.400,'#e8b44e');rr(c,-35,-30,70,13,6,'#a83a58');for(const s of[-1,1])line(c,'#d9a233',5,[s*26,-18],[s*28,0])}c.restore()}
/** Đèn treo trần theo bộ, dây bắt đầu ở (x0,y0). */
export function lantern(c,x0,y0,k,t=0,calm=true){const x=x0+(calm?0:Math.sin(t*1.3)*1.6);line(c,'#6b3d22',1.5,[x0,y0],[x,y0+20]);c.save();c.translate(x,y0+34);
 if(k==='go'){poly(c,'#c98f58',[-8,-14],[8,-14],[20,12],[-20,12]);for(let i=0;i<4;i++)line(c,'#8a5a34',1.3,[-9-i*3,-9+i*6],[9+i*3,-9+i*6]);for(const a of[-.5,0,.5])line(c,'#8a5a34',1.3,[a*14,-14],[a*36,12]);ell(c,0,13,14,4,'#ffe9a8')}
 else if(k==='keo'){for(let i=0;i<6;i++){const a=i/6*TAU;ell(c,Math.cos(a)*11,Math.sin(a)*11,8,8,i%2?'#ff9dc0':'#ffc4d8')}ell(c,0,0,9,9,'#fff3b0')}
 else if(k==='tra'){rr(c,-13,-17,26,36,3,'#5a3426');rr(c,-10,-14,20,30,1,'#fff3d2');rr(c,-1,-14,2,30,0,'#5a3426');rr(c,-10,-1,20,2,0,'#5a3426')}
 else if(k==='sang'){ell(c,0,-4,20,5,'#d9a233');for(const a of[-16,-6,6,16]){ell(c,a,-10,2.800,4.500,'#ffe08a');poly(c,'#d9f0f6',[a-3,0],[a+3,0],[a,10])}poly(c,'#bfe3ee',[-5,2],[5,2],[0,18]);ell(c,0,-14,4,4,'#d9a233')}
 else{ell(c,0,0,13,15,'#ff6a4a');ell(c,0,0,5.5,14.5,'#ffd98a');rr(c,-6,-17,12,4,1,'#6b3d22');rr(c,-6,14,12,4,1,'#6b3d22')}c.restore()}
/** Bồn rửa tay cho các bé, chân ở (x,y). */
export function sink(c,o,on,t,calm){c.save();c.translate(o.x,o.y);ell(c,0,2,30,7,'#6b3a1e55');rr(c,-25,-34,50,35,5,'#5fa39a');rr(c,-20,-28,40,24,3,'#7dbdb2');ell(c,0,-16,5,6,'#bfe8f5');rr(c,-29,-44,58,13,6,'#fff');ell(c,0,-41,21,4.500,'#a6e4f7');line(c,'#9fb0b8',4,[0,-44],[0,-60],[9,-60],[9,-54]);rr(c,-22,-52,9,9,3,'#ff9dbd');if(on){line(c,'#8fdcf0',3,[9,-53],[9,-42]);for(let i=0;i<5;i++){const q=calm?.5:(t*.8+i*.23)%1;c.globalAlpha=1-q;ell(c,-16+i*8,-46-q*24,4,4,'#fff')}c.globalAlpha=1}c.restore()}
