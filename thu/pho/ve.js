// Vẽ map thành phố mẫu bằng canvas 2D, không dùng ảnh. Hàm xuất: veNen, veVat, veDong, nuoc. Mọi cỡ lấy từ BC.
// Mọi vòng tròn trên mặt đất là bầu dục; góc a tính theo bầu dục (0 là bên phải, PI/2 là phía người xem).
const TAU=Math.PI*2,FONT='"Baloo 2",sans-serif',{sin,cos,min,max,abs,PI,floor,round,hypot,atan2}=Math;
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
const hex=c=>{if(c[0]!=='#')return[...c.match(/[\d.]+/g).slice(0,3)].map(Number);c=c.slice(1);if(c.length<6)c=[...c].map(a=>a+a).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>round(v+(q[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const al=(c,a)=>{const p=hex(c);return`rgba(${p[0]},${p[1]},${p[2]},${a})`};
const toi=M=>{const p=hex(M.co);return p[0]*.3+p[1]*.59+p[2]*.11<118};
/** Màu riêng của tệp này (nước, lá, gỗ) đổi theo đêm bằng cách ngả về xanh chàm. */
const mau=M=>{const n=toi(M);return(c,k=.5)=>n?mix(c,'#1d2450',k):c};
const ell=(g,x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill()};
const vien=(g,x,y,a,b,f,w)=>{g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.stroke()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const doc=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const chu=(g,s,x,y,z,f,vi)=>{g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';if(vi){g.strokeStyle=vi;g.lineWidth=z*.28;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=f;g.fillText(s,x,y)};
const leafy=(g,x,y,q,d,l)=>{ell(g,x,y,q,q*.86,d);ell(g,x-q*.24,y-q*.28,q*.62,q*.48,l)};
const bloom=(g,x,y,q,f,nh='#ffd23c')=>{for(let a=0;a<5;a++)ell(g,x+cos(a*1.257)*q*.8,y+sin(a*1.257)*q*.62,q*.6,q*.5,f);ell(g,x,y,q*.45,q*.38,nh)};
const quang=(g,x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,al(c,a));q.addColorStop(.45,al(c,a*.45));q.addColorStop(1,al(c,0));g.fillStyle=q;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()};
const sao=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,k=i%2?r*.46:r;g.lineTo(x+cos(a)*k,y+sin(a)*k)}g.closePath();g.fill()};
/** Một miếng của vành khuyên bầu dục: từ (a0x,a0y) ra (a1x,a1y), góc g0 tới g1. */
const mieng=(g,x,y,ax,ay,bx,by,g0,g1,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,bx,by,0,g0,g1);g.ellipse(x,y,ax,ay,0,g1,g0,true);g.closePath();g.fill()};
const vanh=(g,x,y,ax,ay,bx,by,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,bx,by,0,0,TAU);g.ellipse(x,y,ax,ay,0,0,TAU,true);g.fill()};
/** Mặt bên của một đĩa tròn dày d, đáy thu lại m phần. */
const thanh=(g,x,y,a,b,d,f,m=1)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,PI);g.lineTo(x-a*m,y+d);g.ellipse(x,y+d,a*m,b*m,0,PI,0,true);g.closePath();g.fill()};
const may1=(g,x,y,k,f)=>{g.fillStyle=f;g.beginPath();for(const[a,b,q]of[[-46,7,22],[-18,-6,31],[16,-2,27],[44,8,19]]){g.moveTo(x+a*k+q*k*1.15,y+b*k);g.ellipse(x+a*k,y+b*k,q*k*1.15,q*k*.74,0,0,TAU)}g.roundRect(x-68*k,y+6*k,132*k,17*k,9*k);g.fill()};

/* ---------- số đo suy ra từ bố cục ---------- */
const NHO=new WeakMap();
function so(BC){let s=NHO.get(BC);if(s)return s;const{x,y}=BC.tam,L=BC.loi,D=BC.dao,dao=[D.rx,D.ry];
 const K=max(44,min(64,(D.rx-L.rx)*.17)),kenh=[L.rx+K,L.ry+K*.56],P=BC.pho;
 // hai suối đổ ra mép đảo: chọn góc phía trước, cách xa bệ, lối, chỗ chơi, cây nhất; chui dưới phố vòng
 const vuong=(X,Y)=>{let d=1e9;for(const o of[...BC.nha.map(o=>o.be),...(BC.cho||[])])if(o){const u=X-o.x,v=(Y-o.y)*1.4,k=hypot(u,v)||1;d=min(d,k-hypot(o.rx*u/k,o.ry*1.4*v/k))}for(const o of BC.vat||[])if(o.hinh!=='city10')d=min(d,hypot(X-o.x,Y-o.y)-18);
  for(const c of BC.cau||[]){const dx=c.x2-c.x1,dy=c.y2-c.y1,t=max(0,min(1,((X-c.x1)*dx+(Y-c.y1)*dy)/(dx*dx+dy*dy||1)));d=min(d,hypot(X-c.x1-dx*t,Y-c.y1-dy*t)-c.w/2)}return d};
 const thac=[];for(const[u,v]of[[.16,1.25],[1.89,2.98]]){let r=-9,k=u;for(let a=u;a<v;a+=.01){let d=1e9;for(let i=0;i<=14;i++){const z=i/14;d=min(d,vuong(x+cos(a)*(kenh[0]+(D.rx-kenh[0])*z),y+sin(a)*(kenh[1]+(D.ry-kenh[1])*z)))}if(d>r){r=d;k=a}}if(r>30)thac.push(k)}
 const day=max(60,min(190,BC.h-24-y-D.ry));
 s={x,y,L,D,dao,kenh,K,thac,day,n:0};NHO.set(BC,s);return s}
const diem=(s,a,rx,ry)=>[s.x+cos(a)*rx,s.y+sin(a)*ry];

/** Dải nước không đi qua được: kênh {x,y,rx,ry,w}, suối {x1,y1,x2,y2,w} (đã chừa đoạn chui dưới phố vòng). Chỗ có cầu thì trừ theo BC.cau. */
export function nuoc(BC){const s=so(BC),{K,L,D,kenh:[kx,ky]}=s,P=BC.pho,R=[{x:s.x,y:s.y,rx:L.rx+K/2,ry:L.ry+K*.28,w:K}];for(const a of s.thac)for(const[p,q]of P?[[[kx,ky],[P.trong.rx,P.trong.ry]],[[P.ngoai.rx,P.ngoai.ry],[D.rx,D.ry]]]:[[[kx,ky],[D.rx,D.ry]]]){const[x1,y1]=diem(s,a,...p),[x2,y2]=diem(s,a,...q);R.push({x1,y1,x2,y2,w:44})}return R}

/* ---------- đảo ---------- */
/** Mặt bên đảo: ba lớp đất đá, đáy lởm chởm, dày nhất ở giữa. */
function suon(g,x,y,rx,ry,day,M,r,N=64){const T=mau(M);
 const day0=a=>sin(a)**.62,lop=(d,m,rang,f,N)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI);const P=[];for(let i=N;i>=0;i--){const a=PI*i/N,k=day0(a),z=(r()-.35)*rang;P.push([x+cos(a)*rx*(1-m*k),y+sin(a)*ry*(1-m*.4)+(d+z)*k])}for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,e]=P[i];g.quadraticCurveTo((a+c)/2+(a-c)*.1,(b+e)/2+rang*.75*day0(PI*(N-i+.5)/N),c,e)}g.closePath();g.fill()};
 const d1=mix(M.vien,M.vienToi,.5),d2=mix(M.vienToi,'#1c1a3a',.22);
 lop(day*.8,.1,day*.2,d2,N>>1);lop(day*.6,.055,day*.13,M.vienToi,round(N*.62));lop(day*.34,.02,day*.07,d1,N);lop(day*.17,.004,day*.03,M.vien,N);
 // đá nổi trên vách: mặt sáng ở trên, mặt tối ở dưới
 const n=round(rx/15);for(let i=0;i<n;i++){const a=.12+(PI-.24)*(i+.2+r()*.6)/n,k=sin(a)**.62,h=.3+r()*.42,X=x+cos(a)*rx*(1-.05*h),Y=y+sin(a)*ry*(1-.02*h)+day*k*h,q=day*(.05+r()*.07);
  g.save();g.translate(X,Y);g.rotate(-cos(a)*.25);const f=h>.5?M.vienToi:d1;rr(g,-q*1.5,-q*.6,q*3,q*1.7,q*.6,mix(f,'#1c1a3a',.18));rr(g,-q*1.5,-q*.8,q*3,q*1.4,q*.6,mix(f,'#ffffff',.13));g.restore()}
}
/** Tảng đá nhỏ lơ lửng dưới đảo. */
function tang(g,x,y,q,M){const d=mix(M.vien,M.vienToi,.5);poly(g,M.vienToi,[x-q,y],[x+q,y],[x+q*.62,y+q*.7],[x+q*.1,y+q*1.15],[x-q*.5,y+q*.75]);poly(g,d,[x-q,y],[x+q*.1,y],[x-q*.05,y+q*.75],[x-q*.5,y+q*.6]);ell(g,x,y,q,q*.36,mix(M.co,'#1c3a2a',.18));ell(g,x,y-q*.1,q*.95,q*.3,M.co);ell(g,x-q*.2,y-q*.14,q*.5,q*.13,M.coSang)}
/** Cỏ rủ xuống vách. */
function reo(g,x,y,rx,ry,M,r,h,b0){const n=round(PI*rx/b0/1.35);g.fillStyle=mix(M.co,'#17402e',.28);for(const lan of[0,1]){g.beginPath();for(let i=0;i<=n;i++){const a=PI*i/n,f=min(1,sin(a)*1.7),b=b0*f,X=x+cos(a)*(rx-b*.5),Y=y+sin(a)*ry+8*f,z=h*(.55+r()*.6)*(lan?.62:1)*f;g.moveTo(X-b,Y-4);g.quadraticCurveTo(X-b*.8,Y+z,X,Y+z);g.quadraticCurveTo(X+b*.8,Y+z,X+b,Y-4)}g.fill();g.fillStyle=mix(M.co,M.coSang,.25)}}

/* ---------- đá lát ---------- */
/** Lát đá vòng đồng tâm giữa hai bầu dục; mỗi vòng so le nửa viên, có 12 nan quạt đậm nhạt. */
function lat(g,s,ax,ay,bx,by,hang,co,M,r,nan=12){vanh(g,s.x,s.y,ax,ay,bx,by,mix(M.da,M.daToi,.42));const khe=1.5;
 for(let j=0;j<hang;j++){const u=j/hang,v=(j+1)/hang,x0=ax+(bx-ax)*u+khe,y0=ay+(by-ay)*u+khe*.6,x1=ax+(bx-ax)*v-khe,y1=ay+(by-ay)*v-khe*.6;const n=nan*max(1,round(TAU*(x0+x1)/2*.8/co/nan)),b=TAU/n,k=khe/((x0+x1)/2);
  for(let i=0;i<n;i++){const a=(i+(j%2)*.5)*b,q=floor(((a+b/2)/TAU*nan*2+.5))%2,z=r();const nen=q?mix(M.da,M.daToi,.16):M.da;mieng(g,s.x,s.y,x0,y0,x1,y1,a+k,a+b-k,z<.2?mix(nen,M.daSang,.75):z>.86?mix(nen,M.daToi,.34):z>.5?mix(nen,M.daSang,.22):nen)}}}
/** Bệ tròn nổi: bóng, mặt bên, viền, mặt đá có hoa văn vòng. */
function beTron(g,x,y,rx,ry,h,M,C,r){ell(g,x+5,y+h+5,rx*1.05,ry*1.07,al(M.bong,.26));thanh(g,x,y,rx,ry,h,mix(M.daToi,M.vienToi,.42),1.02);thanh(g,x,y,rx,ry,h*.42,mix(M.daToi,M.vienToi,.16),1.005);
 const n=max(14,round(rx/9)),d=mix(M.daToi,M.vienToi,.62);for(let i=1;i<n;i++){const a=PI*i/n;line(g,d,1.6,[x+cos(a)*rx,y+sin(a)*ry+h*.42],[x+cos(a)*rx*1.02,y+sin(a)*ry+h*.95])}
 ell(g,x,y,rx,ry,M.daSang);ell(g,x,y+1,rx-7,ry-4.5,C);const s={x,y};lat(g,s,rx*.55,ry*.55,rx-13,ry-8,rx>95?2:1,30,M,r,8);ell(g,x,y,rx*.55-1,ry*.55-1,mix(M.da,M.daSang,.45));vien(g,x,y,rx*.42,ry*.42,mix(M.da,M.daToi,.35),2)}
/** Cầu đá từ (x1,y1) tới (x2,y2), vuông góc tính trên mặt đất nên không bị méo. */
function veCau(g,c,M,T,vin){const ti=.85,dx=c.x2-c.x1,dy=(c.y2-c.y1)/ti,d=hypot(dx,dy)||1,ux=dx/d,uy=dy/d,w=(c.w||80)/2,P=(t,k)=>[c.x1+dx*t-uy*w*k,c.y1+(dy*t+ux*w*k)*ti],h=11,go=T('#c08a52',.45),goS=T('#dca86c',.42),goT=T('#84552f',.5);
 const nha=(o,f)=>{const L=[P(0,-1),P(1,-1),P(1,1),P(0,1)].map(([a,b])=>[a,b+o]);poly(g,f,...L)};nha(h+7,al(M.bong,.26));for(let o=h;o>0;o-=2)nha(o,goT);nha(0,T('#a06d3d',.48));
 const n=max(3,round(d/15));for(let i=0;i<n;i++){const a=i/n+.09/n,b=(i+1)/n-.09/n;poly(g,i%3===1?mix(go,goS,.45):i%2?go:goS,P(a,-.96),P(b,-.96),P(b,.96),P(a,.96))}
 if(vin)for(const k of(ux>=0?[-1,1]:[1,-1])){const m=max(2,round(d/42));for(const[o,f,q]of[[0,goT,7],[-10,goT,7],[-12,goS,4]])line(g,f,q,[P(0,k)[0],P(0,k)[1]+o],[P(1,k)[0],P(1,k)[1]+o]);for(let i=0;i<=m;i++){const[a,b]=P(i/m,k);rr(g,a-5,b-17,10,21,4,goT);rr(g,a-4,b-18,8,17,4,mix(goS,'#ffffff',T('#fff')==='#fff'?.18:.05))}}}

/** Cắt một lối: bỏ phần nằm trong bệ, quảng trường, phố vòng; tìm đoạn bắc qua kênh. Trả về [lối, cầu hoặc null]. */
function doan(s,BC,c){const e=(BC.nha.find(o=>o.id===c.id)||{}).be,PH=BC.pho,N=200,P=t=>[c.x1+(c.x2-c.x1)*t,c.y1+(c.y2-c.y1)*t],trong=(p,x,y,a,b)=>((p[0]-x)/a)**2+((p[1]-y)/b)**2<1;
 const phu=p=>e&&trong(p,e.x,e.y,e.rx-9,e.ry-6)||trong(p,s.x,s.y,s.L.rx-13,s.L.ry-8)||PH&&trong(p,s.x,s.y,PH.ngoai.rx-9,PH.ngoai.ry-6)&&!trong(p,s.x,s.y,PH.trong.rx+9,PH.trong.ry+6);
 let a=0,b=N;while(a<b&&phu(P(a/N)))a++;while(b>a&&phu(P(b/N)))b--;let k0=-1,k1=-1;for(let i=a;i<=b;i++)if(trong(P(i/N),s.x,s.y,s.kenh[0]+22,s.kenh[1]+14)&&!trong(P(i/N),s.x,s.y,s.L.rx-13,s.L.ry-8)){if(k0<0)k0=i;k1=i}
 const L=hypot(c.x2-c.x1,c.y2-c.y1)/N,S=(i,j)=>({x1:P(i/N)[0],y1:P(i/N)[1],x2:P(j/N)[0],y2:P(j/N)[1],w:c.w});if(k0>=0){if((k0-a)*L<26)k0=a;if((b-k1)*L<26)k1=b}return[S(a,b),k0>=0?S(k0,k1):null]}
function veLoi(g,c,M,r,day=5){const ti=.85,dx=c.x2-c.x1,dy=(c.y2-c.y1)/ti,d=hypot(dx,dy);if(d<8)return;const ux=dx/d,uy=dy/d,w=c.w/2,P=(t,k,o=0)=>[c.x1+dx*t-uy*w*k,c.y1+(dy*t+ux*w*k)*ti+o];if(day>5)poly(g,al(M.bong,.26),P(0,-1.1,day+6),P(1,-1.1,day+6),P(1,1.1,day+6),P(0,1.1,day+6));for(let o=day;o>0;o-=2)poly(g,day>5?mix(M.daToi,M.vienToi,.3):M.daToi,P(0,-1.07,o),P(1,-1.07,o),P(1,1.07,o),P(0,1.07,o));poly(g,M.daSang,P(0,-1.07),P(1,-1.07),P(1,1.07),P(0,1.07));poly(g,mix(M.da,M.daToi,.42),P(0,-.92),P(1,-.92),P(1,.92),P(0,.92));
 const n=max(1,round(d/24));for(let i=0;i<n;i++){const m=max(2,round(w/22))+i%2;for(let j=0;j<m;j++){const a=(i+.05)/n,b=(i+.95)/n,k=-.9+1.8*j/m+.03,l=-.9+1.8*(j+1)/m-.03;poly(g,mix(M.da,M.daSang,r()*.6),P(a,k),P(b,k),P(b,l),P(a,l))}}}

/** NỀN: vẽ một lần. */
export function veNen(g,BC,M){const s=so(BC),{x,y,L,D,kenh:[kx,ky]}=s,r=rng(77),n=toi(M),T=mau(M),W=BC.w,H=BC.h,PH=BC.pho;g.save();g.lineJoin='round';
 // trời quanh đảo
 g.fillStyle=doc(g,0,H,M.nen1,M.nen2);g.fillRect(0,0,W,H);
 if(n)for(let i=0;i<W*H/26000;i++){const a=r()*W,b=r()*H,q=.8+r()*1.7;ell(g,a,b,q,q,al('#fff6d8',.35+r()*.5))}
 for(const[a,b,k,o]of[[120,190,1.9,.5],[1860,150,2.2,.5],[430,95,1.2,.4],[1500,80,1.3,.4],[60,800,1.3,.35],[1950,830,1.4,.35],[190,1370,2.6,.6],[1830,1400,2.8,.6],[620,1480,2.2,.45],[1390,1490,2.3,.45]])may1(g,a/2000*W,b/1500*H,k*1.3,al(M.may,o));
 quang(g,x,y+s.day+20,D.rx*1.12,D.ry*1.16,M.may,n?.2:.55);
 // thân đảo
 suon(g,x,y,D.rx,D.ry,s.day+10,M,r);
 for(const[a,k,q]of[[.42,.62,20],[.98,1.04,13],[1.3,1.12,20],[1.86,1.1,15],[2.35,.92,22],[2.82,.5,14]]){const X=x+cos(a)*D.rx*.97,Y=y+sin(a)*D.ry+s.day*k+14;if(s.thac.some(b=>abs(a-b)<.12))continue;if(Y+q*1.2<H-4)tang(g,X,Y,q,M)}
 reo(g,x,y,D.rx,D.ry,M,r,26,15);
 // dây leo rủ
 for(let i=0;i<18;i++){const a=.2+(PI-.4)*(i+r()*.7)/18;if(s.thac.some(b=>abs(a-b)<.09))continue;const X=x+cos(a)*D.rx*.997,Y=y+sin(a)*D.ry+16,l=s.day*(.28+r()*.3)*sin(a)**.62;line(g,T('#4c9a4e',.5),3,[X,Y],[X+3,Y+l*.5],[X-1,Y+l]);for(let j=1;j<=l/11;j++)leafy(g,X+(j%2?5:-4),Y+j*11,4.6,T('#3f8b48'),T('#74c763'))}
 // mặt cỏ
 ell(g,x,y+7,D.rx,D.ry,mix(M.co,'#17402e',.3));ell(g,x,y,D.rx,D.ry,M.coSang);ell(g,x,y+3,D.rx-9,D.ry-6,M.co);
 g.save();g.beginPath();g.ellipse(x,y+3,D.rx-9,D.ry-6,0,0,TAU);g.clip();
 {const m=12;for(let i=0;i<m;i++)if(i%2)mieng(g,x,y,kx,ky,D.rx,D.ry,(i-.5)*TAU/m,(i+.5)*TAU/m,al(M.coSang,.3))}
 vanh(g,x,y,D.rx-44,D.ry-26,D.rx-36,D.ry-21,al(M.coSang,.42));g.restore();
 // chỗ trống để rắc hoa cỏ
 const ban=(X,Y,q=0)=>{const u=(X-x)/(D.rx-24-q),v=(Y-y)/(D.ry-14-q*.6);if(u*u+v*v>1)return true;const a=(X-x)/(kx+22+q),b=(Y-y)/(ky+13+q*.6);if(a*a+b*b<1)return true;if(PH){const d=hypot((X-x)/PH.rx,(Y-y)/PH.ry)-1;if(abs(d)<PH.w/2/PH.rx+.018+q/PH.rx)return true}for(const e of BC.cho||[])if(((X-e.x)/(e.rx+14+q))**2+((Y-e.y)/(e.ry+12+q))**2<1)return true;for(const o of BC.nha){const e=o.be;if(e&&((X-e.x)/(e.rx+16+q))**2+((Y-e.y-6)/(e.ry+18+q*.6))**2<1)return true}
  for(const c of BC.cau||[]){const dx=c.x2-c.x1,dy=c.y2-c.y1,t=max(0,min(1,((X-c.x1)*dx+(Y-c.y1)*dy)/(dx*dx+dy*dy||1)));if(hypot(X-c.x1-dx*t,Y-c.y1-dy*t)<(c.w||80)/2+16+q)return true}for(const t of s.thac){const[p,o]=diem(s,t,D.rx,D.ry),[p0,o0]=diem(s,t,kx,ky),dx=p-p0,dy=o-o0,z=max(0,min(1,((X-p0)*dx+(Y-o0)*dy)/(dx*dx+dy*dy)));if(hypot(X-p0-dx*z,Y-o0-dy*z)<48+q)return true}return false};
 for(let i=0,m=D.rx*D.ry/1150;i<m;i++){const a=r()*TAU,k=r()**.5,X=x+cos(a)*D.rx*k,Y=y+sin(a)*D.ry*k;if(ban(X,Y))continue;const f=i%3?mix(M.co,'#17402e',.2):M.coSang;for(const d of[-3.5,0,3.5])line(g,f,1.8,[X+d*.5,Y],[X+d,Y-6-abs(3-abs(d))])}
 for(let i=0,m=D.rx*D.ry/5200;i<m;i++){const a=r()*TAU,k=.42+r()*.56,X=x+cos(a)*D.rx*k,Y=y+sin(a)*D.ry*k;if(!ban(X,Y,4))bloom(g,X,Y,3.4,T([M.nhan1,'#ffffff',M.nhan2][i%3],.25),T('#ffd23c',.2))}

 // kênh nước tròn quanh quảng trường, suối dẫn ra mép đảo
 const nu1=T('#3a9fd0',.56),nu2=T('#5cc0e6',.54),nu3=T('#93dff2',.5),bo=mix(M.daToi,M.vienToi,.3);
 const suoi=(w,f,lui=0)=>{for(const a of s.thac){const p=diem(s,a,kx-14,ky-8),q=diem(s,a,D.rx+lui,D.ry+lui*.6+3);g.lineCap='butt';g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}};
 g.save();g.beginPath();g.ellipse(x,y+3,D.rx,D.ry,0,0,TAU);g.clip();suoi(62,mix(M.co,'#17402e',.22));suoi(54,M.daSang);suoi(42,bo);ell(g,x,y+4,kx+17,ky+11,mix(M.co,'#17402e',.25));ell(g,x,y,kx+14,ky+9,M.daSang);
 {const m=round(kx*.17);for(let i=0;i<m;i++){const a=i*TAU/m,[p,q]=diem(s,a,kx+4,ky+2.5),[u,v]=diem(s,a,kx+14,ky+9);line(g,M.daToi,1.6,[p,q],[u,v])}}
 ell(g,x,y,kx+3,ky+2,bo);suoi(34,nu1);ell(g,x,y+7,kx+1,ky-3,nu1);vanh(g,x,y+8,L.rx,L.ry,kx-7,ky-10,nu2);suoi(24,nu2);g.restore();
 vanh(g,x,y+9,L.rx+s.K*.42,L.ry+s.K*.22,L.rx+s.K*.55,L.ry+s.K*.3,al(nu3,.5));
 // lối đá trên cỏ, nằm dưới gờ phố và gờ bệ nên hai đầu liền mạch
 const loi=(BC.cau||[]).map(c=>[c,...doan(s,BC,c)]);for(const loai of['phu','chinh'])for(const[c,a,b]of loi)if((c.loai||'phu')===loai&&c.id!=='thap'){const p=(o,k)=>{const d=hypot(a.x2-a.x1,a.y2-a.y1)||1;return[o[0]+(a.x2-a.x1)/d*k,o[1]+(a.y2-a.y1)/d*k]};for(const[u,v]of b?[[[a.x1,a.y1],p([b.x1,b.y1],6)],[p([b.x2,b.y2],-6),[a.x2,a.y2]]]:[[[a.x1,a.y1],[a.x2,a.y2]]])if(hypot(v[0]-u[0],v[1]-u[1])>14){const[x1,y1]=p(u,b&&u[0]!==a.x1+0&&u[1]!==a.y1?0:-16),[x2,y2]=p(v,v[0]===a.x2&&v[1]===a.y2?16:0);veLoi(g,{x1,y1,x2,y2,w:c.w},M,r)}}
 // phố vòng ngoài: khoét `trong` khỏi `ngoai`, đá lát theo vòng, gờ sáng hai mép; suối chui bên dưới
 if(PH){const A=PH.trong,O=PH.ngoai,v=(a,b,o,f)=>vanh(g,x,y+o,A.rx+a,A.ry+a*.6,O.rx+b,O.ry+b*.6,f);v(-3,5,6,mix(M.co,'#17402e',.3));v(-2,2,4,mix(M.daToi,M.vienToi,.3));v(-2,2,0,M.daSang);lat(g,s,A.rx+8,A.ry+5,O.rx-8,O.ry-5,max(3,round(PH.w/31)),64,M,r,24);
  for(const a of s.thac)for(const[e,o]of[[A,-1],[O,1]]){const[p,q]=diem(s,a,e.rx-o*2,e.ry-o),d=[-sin(a)*O.rx,cos(a)*O.ry],k=30/hypot(...d);line(g,mix(M.daToi,M.vienToi,.35),11,[p-d[0]*k,q-d[1]*k+3],[p+d[0]*k,q+d[1]*k+3]);line(g,M.daSang,9,[p-d[0]*k,q-d[1]*k-2],[p+d[0]*k,q+d[1]*k-2])}}
 // quảng trường: đĩa đá nổi trên mặt nước
 thanh(g,x,y,L.rx+4,L.ry+2,30,al(mix(nu1,'#123a6a',.5),.45),1.015);thanh(g,x,y,L.rx+4,L.ry+2,20,mix(M.daToi,M.vienToi,.5));thanh(g,x,y,L.rx+4,L.ry+2,8,mix(M.daToi,M.vienToi,.2));
 {const m=round(L.rx*.105);for(let i=1;i<m;i++){const a=PI*i/m,[p,q]=diem(s,a,L.rx+4,L.ry+2);line(g,mix(M.daToi,M.vienToi,.68),1.8,[p,q+9],[p,q+19])}}
 ell(g,x,y,L.rx+4,L.ry+2,M.daSang);
 // đường các bé: tâm dải là BC.vong
 const V=BC.vong,B=BC.be,rg=max(38,(BC.vongRong||0)/2),v1=[V.rx-rg,V.ry-rg*.55],v2=[V.rx+rg,V.ry+rg*.55],hx=v2[0]+12,hy=v2[1]+7;
 const hang=max(3,round((L.rx-9-hx)/27));lat(g,s,hx,hy,L.rx-9,L.ry-6,hang,46,M,r);
 // 12 nan quạt mảnh; 6 huy hiệu, chọn các nan xa đầu cầu nhất, cân hai bên
 {const o=[L.rx-9,L.ry-6],c=mix(M.nhan2,M.da,.5),ke=mix(M.da,M.daToi,.55),dau=(BC.cau||[]).map(c=>atan2((c.y2-y)/L.ry,(c.x2-x)/L.rx)),xa=a=>min(9,...dau.map(b=>abs(atan2(sin(a-b),cos(a-b)))));
  for(let i=0;i<12;i++){const a=(i+.5)*TAU/12,q=.011;mieng(g,x,y,hx,hy,...o,a-q*1.9,a+q*1.9,ke);mieng(g,x,y,hx+2,hy+1,o[0]-2,o[1]-1.2,a-q*1.4,a+q*1.4,c)}
  for(const i of[0,1,2,9,10,11].sort((a,b)=>xa((b+.5)*TAU/12)-xa((a+.5)*TAU/12)).slice(0,3))for(const a of[(i+.5)*TAU/12,PI-(i+.5)*TAU/12]){const[p,q]=diem(s,a,(hx+o[0])/2,(hy+o[1])/2);ell(g,p,q+1,16,9.4,ke);ell(g,p,q,14,8,M.daSang);ell(g,p,q,8.5,4.8,M.nhan2)}}
 // dải đường các bé
 {const a=[B.rx+20,B.ry+12],b=[v1[0]-8,v1[1]-5];ell(g,x,y,v2[0],v2[1],M.daToi);lat(g,s,...a,...b,max(1,round((b[0]-a[0])/36)),44,M,r)}
 const dai=(a,b,o,f)=>vanh(g,x,y+o,v1[0]+a,v1[1]+a*.6,v2[0]+b,v2[1]+b*.6,f);dai(-13,14,2,M.daToi);dai(-12,12,0,n?M.daSang:M.beVien);dai(-8,8,0,M.beSang);dai(0,0,0,mix(M.vongBe,M.vienToi,.28));dai(3,-1,2,M.vongBe);
 for(let i=0;i<24;i+=2)mieng(g,x,y+2,v1[0],v1[1],v2[0]-3,v2[1]-3,i*TAU/24,(i+1)*TAU/24,al(M.beSang,.1));
 // dấu móng ngựa chỉ chiều đi (theo kim đồng hồ), xen chấm tròn
 {const m=24;for(let i=0;i<m;i++){const a=(i+.5)*TAU/m,[p,q]=diem(s,a,V.rx,V.ry+2);g.save();g.translate(p,q);g.scale(1,.56);g.rotate(a+PI/2);if(i%2){g.strokeStyle=al(M.beSang,.95);g.lineWidth=6.5;g.lineCap='round';g.beginPath();g.arc(0,0,11.5,.75,TAU-.75);g.stroke()}else{g.fillStyle=al(M.beSang,.75);g.beginPath();g.arc(0,0,5,0,TAU);g.fill()}g.restore()}}
 // bệ giữa ba bậc
 ell(g,x+4,y+30,B.rx+27,B.ry+15,al(M.bong,.26));const bac=(rx,ry,yy,h,f,d)=>{thanh(g,x,yy,rx,ry,h,d);ell(g,x,yy,rx,ry,f)};
 bac(B.rx+20,B.ry+11,y+16,11,mix(M.beVien,M.beSang,.45),mix(M.beVien,M.vienToi,.5));
 bac(B.rx,B.ry,y,18,M.beSang,M.beVien);thanh(g,x,y,B.rx,B.ry,6,mix(M.beVien,M.beSang,.35));
 {const m=20;for(let i=1;i<m;i++){const a=PI*i/m,[p,q]=diem(s,a,B.rx,B.ry);i%2?ell(g,p,q+12,3.6,3.6,M.nhan2):0}}
 ell(g,x,y+1,B.rx-9,B.ry-6,M.beVien);ell(g,x,y+2,B.rx-12,B.ry-8,M.be);
 {const m=16,a1=[B.rx-12,B.ry-8],a0=[B.rx*.5,B.ry*.5];for(let i=0;i<m;i++)if(i%2)mieng(g,x,y+2,...a0,...a1,(i-.5)*TAU/m,(i+.5)*TAU/m,al(M.beSang,.55));vien(g,x,y+2,B.rx*.77,B.ry*.77,al(M.beVien,.55),2);ell(g,x,y+2,a0[0]+5,a0[1]+3,M.beVien);ell(g,x,y+2,...a0,M.beSang)}

 // bụi cây, luống hoa sát mép đảo cho đảo có viền xanh
 const bui=[];for(let i=0,m=round(D.rx*.058);i<m;i++){const a=i*TAU/m+(r()-.5)*.06,[X,Y]=diem(s,a,D.rx-44-r()*22,D.ry-27-r()*12);if(!ban(X,Y,14)&&!(BC.vat||[]).some(o=>hypot(X-o.x,(Y-o.y)*1.3)<52))bui.push([X,Y,17+r()*9,i])}bui.sort((a,b)=>a[1]-b[1]);
 for(const[X,Y,q,i]of bui){ell(g,X+3,Y+q*.6,q*1.6,q*.55,al(M.bong,.24));const d=T('#3f9150'),l=T('#7ecb66');leafy(g,X-q*.8,Y,q*.72,d,l);leafy(g,X+q*.8,Y+1,q*.68,d,l);leafy(g,X,Y-q*.28,q,T('#368648'),T('#74c25f'));if(i%2)for(const[a,b]of[[-.7,-.15],[.1,-.6],[.75,0],[.15,.25]])bloom(g,X+a*q,Y+b*q,3.8,T([M.nhan1,'#ffffff'][i%4>>1],.2),T('#ffd23c',.2))}
 // bệ nhỏ, xa trước gần sau; rồi cầu
 for(const o of[...BC.nha].sort((a,b)=>a.y-b.y))if(o.be){const e=o.be,C={quan:M.nhan1,cho:M.nhan3,mall:M.nhan1,sap:M.nhan3,xe:M.nhan2,ben:M.nhan2}[o.id]||M.daToi;beTron(g,e.x,e.y,e.rx,e.ry,18,M,mix(C,M.da,o.mo===false?.75:.4),r)}
 // chỗ xe bay đậu ở bến: vòng đáp tím có vạch sáng
 for(const o of BC.nha)if(o.dau){const X=o.dau.x,Y=o.dau.y-4;ell(g,X,Y,122,35,M.beVien);ell(g,X,Y,118,33.500,M.beSang);ell(g,X,Y+1,112,31,M.vongBe);ell(g,X,Y+1,92,25,mix('#6fe3f5','#ffffff',.35));ell(g,X,Y+1,86,23,mix(M.vongBe,M.beSang,.16))}
 // cầu qua kênh
 for(const[c,a,b]of loi){if(c.id==='thap')veLoi(g,a,M,r,9);else if(b)veCau(g,b,M,T,c.loai==='chinh'||['quan','mall','cho'].includes(c.id))}
 // đêm: quầng sáng của đèn, cửa nhà, bệ giữa
 if(n){g.globalCompositeOperation='lighter';const c=M.denSang;quang(g,x,y,V.rx*1.25,V.ry*1.25,c,.2);for(const o of BC.vat||[])if(o.hinh==='den'){const k=o.k||1;quang(g,o.x,o.y+4,130*k,70*k,c,.3);quang(g,o.x,o.y-84*k,78*k,66*k,c,.42)}for(const o of BC.nha)if(o.be&&o.mo!==false)quang(g,o.x,o.y+10,o.be.rx*1.15,o.be.ry*1.15,c,.3);g.globalCompositeOperation='source-over'}
 g.restore()}

/* ---------- vật tự vẽ, chân ở (0,0) ---------- */
export function veVat(g,id,o,M,t=0){const n=toi(M),T=mau(M),D=c=>T(c,.1);g.save();g.lineJoin=g.lineCap='round';ell(g,4,2,id==='ben'?88:80,12,al(M.bong,.3));if(n)quang(g,0,{sap:-136,xe:-92,ben:-126}[id]||-90,90,90,M.denSang,.38);if(id!=='ben')g.scale(.81,.81);({sap,xe,ben}[id]||(()=>{}))(g,M,t,D,n);g.restore()}
const maiVai=(g,x0,x1,y,h,A,B,k)=>{const w=(x1-x0)/k,l=9;for(let i=0;i<k;i++){const a=x0+i*w,f=i%2?B:A,m=(x0+x1)/2,z=v=>m+(v-m)*.88;poly(g,f,[z(a),y],[z(a+w)+.4,y],[a+w+.4,y+h],[a,y+h]);g.fillStyle=f;g.beginPath();g.arc(a+w/2,y+h,w/2,0,PI);g.fill()}g.fillStyle='#0000001c';g.fillRect(x0,y+h-l*.4,x1-x0,3);g.fillStyle='#ffffff30';g.fillRect(m0(x0,x1,-1),y,(x1-x0)*.88,5)};const m0=(a,b)=>(a+b)/2-(b-a)*.44;
const bongDen=(g,x,y,n,D)=>{line(g,D('#5a3a28'),1.8,[x,y-9],[x,y-4]);ell(g,x,y+2,6,7,n?'#ffc963':'#ff7a52');ell(g,x,y+2,2.6,6.4,n?'#fff1c0':'#ffb08a');rr(g,x-3.5,y-6,7,3,1,D('#7a4a28'))};
/** Sạp nông sản. */
function sap(g,M,t,D,n){const go=D('#a9713f'),goS=D('#cd955a'),goT=D('#7a4a28');for(const s of[-1,1]){rr(g,s*76-4,-122,8,122,2,goT);rr(g,s*76-4,-122,4,122,2,go)}
 rr(g,-80,-112,160,66,3,D('#6e4a34'));if(n){g.fillStyle='#ffca6a55';g.fillRect(-80,-112,160,66)}for(const y of[-92,-72])rr(g,-74,y,148,4,1,go);
 for(let i=0;i<7;i++){const x=-63+i*21;if(i%2)rr(g,x-7,-105,14,13,4,D(['#e8505f','#ffc93c','#8b6fd0'][i%3]));else{leafy(g,x,-97,7,D('#3f8b48'),D('#74c763'))}}
 // quầy và năm khay
 rr(g,-88,-44,176,44,5,goT);for(let i=0;i<8;i++)rr(g,-85+i*21.4,-37,19.6,35,3,i%2?go:goS);rr(g,-94,-50,188,12,5,goS);rr(g,-94,-42,188,4,2,goT);
 const Q=[(x,y)=>{ell(g,x,y,6,6.5,D('#ee4b3f'));ell(g,x-2,y-2,2,2,'#ffffff88');rr(g,x-2,y-8,4,3,1,D('#4c9a4e'))},(x,y)=>{poly(g,D('#ff9a3c'),[x-4.5,y-5],[x+4.5,y-5],[x,y+8]);line(g,D('#4fa957'),2.4,[x-3,y-10],[x,y-5],[x+3,y-10])},(x,y)=>{ell(g,x,y,5.8,7,D('#8b5fc0'));rr(g,x-3,y-9,6,4,2,D('#4c9a4e'))},(x,y)=>{ell(g,x,y,6.4,5.6,D('#ffd04a'));ell(g,x-2,y-2,2.4,1.6,'#ffffff77')},(x,y)=>leafy(g,x,y,7,D('#5aa950'),D('#a5dd7a'))];
 Q.forEach((f,i)=>{const x=-72+i*36;for(const[a,b]of[[-9,-60],[1,-62],[10,-60],[-5,-55],[6,-55]])f(x+a,b);rr(g,x-17,-56,34,13,3,goT);rr(g,x-15.500,-54.500,31,5,2,goS)});
 rr(g,-34,-31,68,21,6,D('#fff6e4'));chu(g,'Tươi ngon',0,-19.500,13,D('#8a4a1c'));
 maiVai(g,-98,98,-152,34,D('#4fae5b'),D('#fff6e4'),9);rr(g,-88,-158,176,8,4,go);for(const s of[-1,1])bongDen(g,s*64,-100,n,D);
 // biển
 rr(g,-60,-186,120,33,11,D('#7a4320'));rr(g,-56,-182.500,112,26,8,D('#ffe6a6'));chu(g,'Nông sản',0,-168,19,D('#7a3a18'))}
/** Xe hàng rong: xe đẩy hai bánh, ô vải tròn, chuông đung đưa. */
function xe(g,M,t,D,n){const go=D('#a8653a'),goS=D('#d99556'),goT=D('#74431f'),tim=D('#7a56b8'),kem=D('#fff1d2'),lac=sin(t*2.2)*.16;
 rr(g,-6,-150,7,104,2,goT);rr(g,-6,-150,3,104,1,go);
 // càng xe
 line(g,goT,7,[-60,-38],[-96,-52]);line(g,goS,3,[-61,-40],[-95,-54]);rr(g,-72,-22,6,22,2,goT);
 rr(g,-64,-58,132,40,8,go);for(let i=0;i<5;i++)rr(g,-59+i*25,-51,22,28,4,i%2?D('#b8743f'):D('#c47f48'));rr(g,-22,-46,48,22,6,tim);sao(g,2,-35,9,D('#ffd76a'));rr(g,-71,-66,146,12,5,goS);rr(g,-71,-58,146,4,2,goT);
 // hàng: bình, vỏ sò, hộp quà, sách
 rr(g,-58,-84,22,18,3,D('#ef6f8d'));rr(g,-49.500,-84,5,18,0,kem);rr(g,-60,-87,26,6,2,D('#f78fa7'));ell(g,-51,-89,4.500,3,kem);ell(g,-43,-89,4.500,3,kem);ell(g,-20,-74,10,9.500,D('#7fd4ea'));ell(g,-23,-78,3,3,'#ffffffaa');rr(g,-24,-88,8,6,2,goT);
 g.fillStyle=D('#ffb8a8');g.beginPath();g.moveTo(16,-66);g.arc(16,-68,12,-PI*.98,-.06);g.closePath();g.fill();for(const a of[-6,0,6])line(g,D('#dd7f72'),1.8,[16,-67],[16+a,-78]);for(const[i,f]of[['0','#5aa9d8'],['1','#ffc94a'],['2','#7cc46a']])rr(g,36+i%2*2,-72-i*6,26,6,2,D(f));
 // bánh xe
 for(const x of[-30,42]){ell(g,x,-16,17,17,goT);ell(g,x,-16,12,12,D('#efcf96'));for(let i=0;i<4;i++){const a=i*PI/4+.2;line(g,goT,2.6,[x-cos(a)*11,-16-sin(a)*11],[x+cos(a)*11,-16+sin(a)*11])}ell(g,x,-16,4.500,4.500,D('#ffd76a'))}
 // ô vải
 {const Y=-118,R=88,k=7,w=2*R/k;for(let i=0;i<k;i++){const a=-R+i*w,f=i%2?kem:tim;g.fillStyle=f;g.beginPath();g.moveTo(-2,Y-52);g.quadraticCurveTo(-2+(a+2)*.86,Y-44,a,Y);g.lineTo(a+w+.4,Y);g.quadraticCurveTo(-2+(a+w+2)*.86,Y-44,-2,Y-52);g.fill();g.beginPath();g.arc(a+w/2,Y,w/2,0,PI);g.fill()}g.fillStyle='#0000001a';g.fillRect(-R,Y-1,R*2,3);ell(g,-2,Y-54,6,6,D('#ffd76a'))}
 bongDen(g,60,-90,n,D);
 g.save();g.translate(-58,-106);g.rotate(lac);line(g,goT,2,[0,0],[0,8]);poly(g,D('#f2b632'),[-4,8],[4,8],[8,20],[-8,20]);rr(g,-9,19,18,4,2,D('#ffd76a'));ell(g,0,25,2.6,2.6,goT);g.restore()}
/** Nhà chờ của bến xe bay, khoảng 170 x 150: mái cong đỏ kem, ghế gỗ, bảng giờ, biển tên. */
function ben(g,M,t,D,n){const go=D('#a9713f'),goS=D('#cf9a5f'),goT=D('#74451f'),DO=D('#d9483f'),DOT=D('#b7392f'),KEM=D('#fff1d8'),VANG=D('#f2c04a');
 rr(g,-80,-9,160,11,5,mix(M.daToi,M.vienToi,.3));rr(g,-80,-12,160,10,5,M.daSang);
 // vách kính sau, khung vàng
 rr(g,-68,-88,136,78,5,VANG);rr(g,-63,-83,126,49,4,n?'#ffe39a':'#bfe6f0');g.save();g.beginPath();g.roundRect(-63,-83,126,49,4);g.clip();for(const x of[-40,14])poly(g,n?'#fff6d288':'#ffffff88',[x,-30],[x+22,-86],[x+36,-86],[x+14,-30]);g.restore();for(const x of[-23,19])rr(g,x,-83,4,49,1,VANG);rr(g,-68,-34,136,24,3,DO);rr(g,-68,-34,136,4,1,KEM);
 // ghế, bảng giờ
 rr(g,-56,-31,62,7,3,goS);rr(g,-56,-26,62,3,1,goT);for(const x of[-50,-5])rr(g,x,-24,5,14,2,goT);rr(g,-56,-43,62,8,3,go);for(const x of[-50,-5])rr(g,x,-40,5,12,2,goT);rr(g,27,-72,28,34,4,goT);rr(g,30,-69,22,28,2,KEM);for(const y of[-64,-58,-52])rr(g,33,y,16,2.500,1,D('#b9896a'));ell(g,41,-45.500,2.500,2.500,DO);
 for(const s of[-1,1]){rr(g,s*71-4.500,-94,9,86,3,THEPB);rr(g,s*71-7,-13,14,6,2,'#2f424c')}
 // mái cong
 g.fillStyle=DOT;g.beginPath();g.moveTo(-88,-88);g.quadraticCurveTo(0,-128,88,-88);g.lineTo(88,-82);g.quadraticCurveTo(0,-104,-88,-82);g.fill();g.fillStyle=DO;g.beginPath();g.moveTo(-88,-90);g.quadraticCurveTo(-84,-99,-72,-103);g.quadraticCurveTo(0,-127,72,-103);g.quadraticCurveTo(84,-99,88,-90);g.quadraticCurveTo(0,-114,-88,-90);g.fill();line(g,KEM,4,[-70,-101],[-40,-108.500]);line(g,KEM,4,[40,-108.500],[70,-101]);
 for(const s of[-1,1])bongDen(g,s*54,-80,n,D);
 // biển tên
 rr(g,-57,-146,114,33,11,D('#7a4320'));rr(g,-53,-142.500,106,26,8,D('#ffe6a6'));chu(g,'Bến xe bay',0,-128.500,18,D('#7a3a18'))}
const THEPB='#3f5560';

/* ---------- chuyển động, gọi mỗi khung hình ---------- */
/** kh là khung nhìn {x,y,w,h}, bỏ qua phần nằm ngoài. Mây, chim do song-dong.js lo. */
export function veDong(g,BC,M,t,kh){const s=so(BC),{x,y,L,D,K}=s,thay=(X,Y,m)=>!kh||X>kh.x-m&&X<kh.x+kh.w+m&&Y>kh.y-m&&Y<kh.y+kh.h+m,n=toi(M),T=mau(M);g.save();g.lineCap='round';
 // nước kênh: các vạch sáng trôi vòng quanh
 const k1=[L.rx+K*.36,L.ry+K*.2+9],k2=[L.rx+K*.7,L.ry+K*.4+5];g.strokeStyle=al(n?'#a9c8f0':'#ffffff',n?.34:.62);g.lineWidth=3;g.beginPath();for(let i=0;i<20;i++){const a=i*TAU/20+t*.03,[p,q]=i%2?k1:k2,l=.03+.016*sin(t*1.1+i*2);if(!thay(x+cos(a)*p,y+sin(a)*q,60))continue;g.moveTo(x+cos(a)*p,y+sin(a)*q);g.ellipse(x,y,p,q,0,a,a+l)}
 // suối: vệt nước trôi ra mép
 for(const o of nuoc(BC))if(o.w===44&&o.x1!==undefined){const d=hypot(o.x2-o.x1,o.y2-o.y1),u=(o.x2-o.x1)/d,v=(o.y2-o.y1)/d;for(let i=0,m=round(d/70);i<m;i++){const z=((i+.5)/m+t*34/d)%1*(d-26),X=o.x1+u*z-v*(i%2?6:-6),Y=o.y1+v*z+u*(i%2?6:-6);if(thay(X,Y,30)){g.moveTo(X,Y);g.lineTo(X+u*20,Y+v*20)}}}g.stroke();
 // thác: màn nước, vệt chảy, bọt
 for(const a of s.thac){const X=x+cos(a)*D.rx,Y=y+sin(a)*D.ry-3,h=s.day*(.72+.3*sin(a))+26,w=17;if(!thay(X,Y+h/2,h))continue;g.fillStyle=doc(g,Y,Y+h,T('#8fdcf2',.42),al(T('#6cc8ea',.45),.92),al(M.may,0));g.beginPath();g.moveTo(X-w,Y);g.quadraticCurveTo(X,Y-7,X+w,Y);g.lineTo(X+w+7,Y+h);g.lineTo(X-w-7,Y+h);g.fill();
  g.strokeStyle=al('#ffffff',n?.45:.8);g.lineWidth=2.6;g.beginPath();for(let i=0;i<6;i++){const u=(t*.62+i*.37)%1,z=X+(i-2.5)*6,y0=Y+3+u*h*.68;g.moveTo(z,y0);g.lineTo(z+(i-2.5)*.4,y0+13)}g.stroke();
  g.fillStyle=al(M.may,n?.2:.5);g.beginPath();for(let i=0;i<5;i++){const q=6+2.5*sin(t*2.4+i*1.7),z=X+(i-2)*10,e=Y+h-16+(i%2)*8;g.moveTo(z+q,e);g.arc(z,e,q,0,TAU)}g.fill()}
 // đốm sáng chạy theo đường các bé
 {const V=BC.vong,m=6,c=n?M.denSang:M.beSang;for(let j=0;j<4;j++){g.fillStyle=al(c,[.95,.5,.28,.14][j]);g.beginPath();for(let i=0;i<m;i++){const a=i*TAU/m+t*.22-j*.028,p=x+cos(a)*(V.rx+0),q=y+2+sin(a)*V.ry,z=5.500-j;if(!thay(p,q,9))continue;g.moveTo(p+z,q);g.ellipse(p,q,z,z*.62,0,0,TAU)}g.fill()}}
 // đêm: đom đóm
 if(n){for(let i=0;i<36;i++){const a=i*2.4+t*.05,k=.68+.26*sin(i*5.1),X=x+cos(a)*D.rx*k+sin(t*.9+i)*14,Y=y+sin(a)*D.ry*k-24+cos(t*1.1+i*2)*10,b=.35+.65*max(0,sin(t*1.7+i*1.9));if(!thay(X,Y,10))continue;g.fillStyle=al(M.denSang,.22*b);g.beginPath();g.arc(X,Y,8,0,TAU);g.fill();g.fillStyle=al('#fff3b8',b);g.beginPath();g.arc(X,Y,2.4,0,TAU);g.fill()}}
 g.restore()}

