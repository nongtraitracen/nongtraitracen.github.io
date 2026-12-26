// NẤU ĂN BẰNG TAY: minigame ở phòng Bếp. Mỗi món 3 bước (CONG trong nau-mon.js), mỗi bước chấm Tuyệt, Tốt, Tạm rồi ra 1 đến 3 sao.
// S.nau: sao{món: sao cao nhất} | lan{món: số lần nấu xong} | hd{mon,k}: thẻ món mới, loại bước đã xem | hoc[món]: vé học miễn phí của món vừa sáng tạo | do: món đang nấu dở
// Không bao giờ hỏng món. Bàn bếp vẽ trong ô ảo 400 x 340, gốc ở giữa; mọi bước dùng toạ độ này nên cỡ màn hình nào cũng như nhau.
import {CONG,HD,ve,KT} from './nau-mon.js?v=1226154955';
import {DISH,DFAV,canCook,daNau} from './cook.js?v=1226154955';
import {jobOf,nofood} from './noi-tai.js?v=1226154955';
import {celebrate} from './gacha/effects.js?v=1226154955';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],ids=s=>[].concat(s.i??[]).filter(Boolean),TAU=Math.PI*2;
const XANH='#3fae49',DO='#ee5a4a',VANG='#ffc93c',MUC='#14381f';
/** Ba mức chấm, và cách ra sao: Tuyệt 2 điểm, Tốt 1, Tạm 0. */
const MUCD=[['Tạm','tam'],['Tốt','tot'],['Tuyệt','tuyet']],hang=s=>s>=.8?2:s>=.5?1:0,raSao=L=>{const n=L.reduce((a,b)=>a+b,0);return n>=5?3:n>=3?2:1};
const NOI={dau:['Cùng nấu nào!','Mình phụ một tay!','Bụng đói rồi đó'],tuyet:['Khéo quá!','Đỉnh ghê!','Thơm quá đi!'],tot:['Tốt lắm!','Gần chuẩn rồi!'],tam:['Không sao đâu!','Vẫn ngon mà','Từ từ thôi nha'],s3:['Ngon nhất luôn!','Cho mình thêm chén!'],s2:['Ăn được cả nồi!','Cả nhà thích lắm!'],s1:['Lần sau ngon hơn nữa!','Mình vẫn ăn hết!']};
const SAO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100 1-5.200 5 1.300 7.100L12 18l-6.300 3.400L7 14.300l-5.200-5 7.100-1z"/></svg>',saoHtml=(n,cls='')=>`<span class="nau-sao ${cls}" role="img" aria-label="${n} trên 3 sao">${[0,1,2].map(i=>`<i class="${i<n?'co':''}">${SAO}</i>`).join('')}</span>`;
/** Bổ sung cho bản lưu cũ; nấu dở mà tắt game thì vẫn trả một phần. */
export function fixNau(S){const n=S.nau??={};n.sao??={};n.lan??={};n.hd??={};n.hd.mon??={};n.hd.k??={};n.hoc??=[];n.do??=null;if(n.do){if(DISH[n.do])S.food[n.do]=(S.food[n.do]||0)+1;n.do=null}return n}

/* ---------- Đồ vẽ chung ---------- */
function vien(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
/** Thước đo đứng ở mép phải: v là mức, [a,b] là vùng xanh. */
function thuoc(g,v,a,b,x=172){const y0=-118,h=250,Y=q=>y0+h*(1-cl(q));vien(g,x-13,y0-5,26,h+10,13);g.fillStyle='#fff';g.fill();g.lineWidth=3;g.strokeStyle=MUC;g.stroke();g.fillStyle='#e6ecdf';vien(g,x-8,y0,16,h,8);g.fill();
 g.fillStyle=XANH;vien(g,x-8,Y(b),16,Math.max(6,Y(a)-Y(b)),5);g.fill();const ok=v>=a&&v<=b;g.fillStyle=ok?XANH:DO;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(x-11,Y(v));g.lineTo(x-31,Y(v)-13);g.lineTo(x-31,Y(v)+13);g.closePath();g.stroke();g.fill();g.fillStyle=MUC;g.fillRect(x-10,Y(v)-2,20,4)}
/** Thước ngang phía dưới bàn. */
function ngang(g,v,a,b,l,r,y=150){const x0=-105,w=210,X=q=>x0+w*cl(q);vien(g,x0-5,y-11,w+10,22,11);g.fillStyle='#fff';g.fill();g.lineWidth=3;g.strokeStyle=MUC;g.stroke();g.fillStyle='#e6ecdf';vien(g,x0,y-6,w,12,6);g.fill();g.fillStyle=XANH;vien(g,X(a),y-6,X(b)-X(a),12,4);g.fill();
 g.fillStyle=v>=a&&v<=b?XANH:DO;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(X(v),y,10,0,TAU);g.fill();g.stroke();chu(g,l,x0-12,y+5,15,'right');chu(g,r,x0+w+12,y+5,15,'left')}
function chu(g,t,x,y,s=16,al='center',f='#fff'){g.font=`800 ${s}px "Baloo 2",sans-serif`;g.textAlign=al;g.lineJoin='round';g.lineWidth=s*.28;g.strokeStyle=MUC;g.strokeText(t,x,y);g.fillStyle=f;g.fillText(t,x,y)}

/** Dụng cụ của bước (st.d) có thức ăn màu m, đầy tới muc. goc: góc khuấy; nồi, ly không có sẵn cây khuấy nên vẽ thêm muỗng. */
function coc(g,d,x,y,s,o){if(d==='chao'){x+=.12*s;y+=.1*s;ve.chao(g,x,y,s,{m:o.muc==null||o.muc>=.7?o.m:null,t:o.t,chin:o.chin});if(o.muc>0&&o.muc<.7){const q=Math.sqrt(o.muc/.7);g.fillStyle=o.m;g.beginPath();g.ellipse(x-.12*s,y+.04*s,.28*s*q,.145*s*q,0,0,TAU);g.fill()}}
 else if(d==='noi')ve.noi(g,x,y,s,{m:o.m,muc:o.muc,soi:o.soi,t:o.t});else if(d==='ly')ve.ly(g,x,y,s*.8,{m:o.m,muc:o.muc});else ve.to(g,x,y,s,{m:o.m,muc:o.muc,goc:o.goc});
 if(o.goc!=null&&(d==='noi'||d==='ly'||d==='chao')){const k=d==='ly'?.13*s:.22*s,X=x-(d==='chao'?.12*s:0)+Math.cos(o.goc)*k,Y=y+(d==='ly'?-.1:d==='chao'?.04:-.1)*s+Math.sin(o.goc)*k*.3;g.lineCap='round';for(const[c,w]of[['#8a4a2a',12],['#d9935a',7]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(X,Y);g.lineTo(X+(X-x)*.2+26,Y-.42*s);g.stroke()}g.fillStyle='#d9935a';g.strokeStyle='#8a4a2a';g.lineWidth=3;g.beginPath();g.ellipse(X,Y,13,8,0,0,TAU);g.fill();g.stroke()}}

/* ---------- Bảy loại bước ---------- */
// o: {st: bước, n, v: tốc độ, rong: độ rộng vùng đúng, mon, trung(q,x,y,chữ): báo một lần chấm, sfx(tên)}.
// Trả về {tick,down,move,up,draw,bot,xong,diem()}. bot() là chỗ ngón tay nên ở ngay lúc này, dùng cho hình minh hoạ và bàn tay chỉ dẫn.
/** Thứ to hơn các món khác khi bày lên đĩa. */
const LON={luoi:104,kem:84,napbi:100,sotcari:88,socola:46,nori:58,cherry:62,sunflower:58};
const cham=(e,w)=>e<=w?1:e<=w*2?.6:0;
const B={
 // THÁI: dao chạy từ trái qua, chạm khi dao tới vạch
 thai(o){const L=ids(o.st),n=cl(o.n,3,8),kc=200/(n-1),M=[...Array(n)].map((_,i)=>({x:-100+kc*i+(i&&i<n-1?rnd(-.16,.16)*kc:0),q:null})),V=kc/Math.max(.88,3.5/n)*o.v,w=.105*o.rong,s=L.length>1?Math.min(150,300/L.length):185,X=j=>L.length>1?-125+250*(j+.5)/L.length:0;let x=Math.max(-190,-100-kc*1.5),ha=0,khoa=0,tru=0;
  const e=m=>Math.abs(x-m.x)/V;
  return{get xong(){return M.every(m=>m.q!=null)&&x>M[n-1].x+Math.min(40,kc*.7)},diem:()=>cl(M.reduce((a,m)=>a+m.q,0)/n-tru),
   tick(dt){x+=V*dt;ha=Math.max(0,ha-dt*7);khoa-=dt;for(const m of M)if(m.q==null&&x>m.x&&e(m)>w*2){m.q=0;o.trung(0,m.x,-66,'Lỡ')}},
   down(){if(khoa>0)return;khoa=.16;ha=1;const m=M.filter(m=>m.q==null).sort((a,b)=>e(a)-e(b))[0];o.sfx('dig');if(!m||e(m)>w*2){tru+=.1;return o.trung(0,x,-66,'Hụt')}m.q=cham(e(m),w);o.trung(m.q,m.x,-66)},
   draw(g){ve.thot(g,0,34,360);L.forEach((id,j)=>{const a=-125+250*j/L.length,b=a+250/L.length,G=M.filter(m=>m.x>=a&&m.x<=b),cat=G.length>0&&G.every(m=>m.q>0);ve.mieng(g,id,X(j),24,s,{cat})});
    for(const m of M){const gan=m.q==null&&e(m)<=w;g.lineCap='round';g.setLineDash(m.q==null?[9,8]:[]);g.lineWidth=gan?7:5;g.strokeStyle=m.q===0?'#ffffff55':MUC;g.beginPath();g.moveTo(m.x,-46);g.lineTo(m.x,92);g.stroke();g.lineWidth=gan?5:3;g.strokeStyle=m.q==null?(gan?'#7dff6b':'#fff'):m.q>0?'#fff':'#ffffff55';g.stroke();g.setLineDash([])}
    ve.dao(g,x,46,190,{ha})},
   bot(){return{x:x-14,y:104,d:M.some(m=>x>=m.x&&x-m.x<V*.14)}}}},
 // NHỊP: vòng tròn khép lại đúng vòng trong thì chạm
 nhip(o){const n=cl(o.n,4,9),w=.105*o.rong,N=[];let t=0,at=1.25/o.v,tru=0,nen=0,khoa=0;for(let i=0;i<n;i++){N.push({t:at,q:null});at+=pick([.92,.92,.7])/o.v}const lan=1.05/o.v,R=52;
  return{get xong(){return N.every(b=>b.q!=null)&&t>N[n-1].t+.35},diem:()=>cl(N.reduce((a,b)=>a+b.q,0)/n-tru),
   tick(dt){t+=dt;nen=Math.max(0,nen-dt*5);khoa-=dt;for(const b of N)if(b.q==null&&t-b.t>w*2){b.q=0;o.trung(0,0,-70,'Lỡ')}},
   down(){if(khoa>0)return;khoa=.14;nen=1;o.sfx('grab');const b=N.find(b=>b.q==null);if(!b||Math.abs(t-b.t)>w*2){tru+=.1;return o.trung(0,0,-70,'Hụt')}b.q=cham(Math.abs(t-b.t),w);o.trung(b.q,0,-70)},
   draw(g){g.save();g.translate(Math.sin(nen*9)*nen*5,130);g.scale(1+nen*.05,1-nen*.07);coc(g,o.st.d,0,-88,250,{m:o.st.m,muc:.75,...(o.st.d==='to'&&{goc:t*.4+nen})});g.restore();g.lineWidth=9;g.strokeStyle=MUC;g.beginPath();g.arc(0,30,R,0,TAU);g.stroke();g.lineWidth=5;g.strokeStyle='#fff';g.stroke();
    for(const b of N){const d=b.t-t;if(b.q!=null||d>lan||d<-w*2)continue;const r=R+Math.max(-8,d/lan*100),ok=Math.abs(d)<=w;g.globalAlpha=cl((lan-d)*5);g.lineWidth=10;g.strokeStyle=MUC;g.beginPath();g.arc(0,30,r,0,TAU);g.stroke();g.lineWidth=6;g.strokeStyle=ok?'#7dff6b':VANG;g.stroke();g.globalAlpha=1}
    N.forEach((b,i)=>{g.fillStyle=b.q==null?'#ffffffaa':b.q===1?XANH:b.q?VANG:'#b9b3a6';g.strokeStyle=MUC;g.lineWidth=2.5;g.beginPath();g.arc((i-(n-1)/2)*24,150,8,0,TAU);g.fill();g.stroke()})},
   bot(){return{x:22,y:66,d:N.some(b=>t>=b.t&&t-b.t<.13)}}}},
 // KHUẤY: xoay vòng quanh tô, giữ tốc độ vừa phải
 tron(o){const n=cl(o.n+2,3,7),A=.5/o.rong*o.v,Z=1.45*o.rong*o.v,cy=30;let goc=-.6,v=0,vong=0,t=0,dat=0,dn=false,la=null,di=0,co=false,gb=-.6;const G=v=>cl(v/(2*o.v));
  return{get xong(){return vong>=n||t>n/(.55*o.v)+5},diem:()=>cl(dat/Math.max(.1,t-.6)/.85)*cl(vong/n),
   tick(dt){gb+=dt*5.7*o.v;const f=di/dt/TAU;di=0;v+=(Math.abs(f)-v)*Math.min(1,dt*5);if(!co)return;t+=dt;if(t>.6&&v>=A&&v<=Z)dat+=dt},
   down(x,y){dn=true;co=true;la=Math.atan2(y-cy,x)},up(){dn=false;la=null},
   move(x,y){if(!dn||Math.hypot(x,y-cy)<14)return;const a=Math.atan2(y-cy,x);if(la!=null){let d=a-la;d-=Math.round(d/TAU)*TAU;goc+=d;di+=d;const k=Math.floor(vong);vong+=Math.abs(d)/TAU;if(Math.floor(vong)>k)o.trung(v>=A&&v<=Z?1:.6,0,-92,v>Z?'Nhanh quá':v<A?'Chậm quá':`Vòng ${k+1}`)}la=a},
   phim(){this.down(Math.cos(goc)*70,cy+Math.sin(goc)*70);di+=TAU/4;goc+=TAU/4;vong+=.25;dn=false},
   draw(g,T0){coc(g,o.st.d,0,cy,250,{m:o.st.m,muc:.7,goc,t:T0});
    g.lineWidth=8;g.strokeStyle='#14381f55';g.beginPath();g.arc(0,cy,122,-1.571,-1.571+TAU);g.stroke();g.strokeStyle=VANG;g.beginPath();g.arc(0,cy,122,-1.571,-1.571+TAU*cl(vong/n));g.stroke();ngang(g,G(v),G(A),G(Z),'Chậm','Nhanh',164)},
   bot(){return{x:Math.cos(gb)*78,y:cy+Math.sin(gb)*78,d:true}}}},
 // CANH LỬA: giữ thì kim lên, thả thì kim xuống
 lua(o){const T=5.5+cl(o.n,1,6)*.35,r=(.145-.008*cl(o.n,1,5))*o.rong,ph=rnd(0,6);let v=.12,u=0,dn=false,t=0,dat=0,tong=0,co=false;const z=()=>.6+.14*Math.sin(tong*.95*o.v+ph),tr=()=>Math.abs(v-z())<=r;let keu=0;
  return{get xong(){return t>=T},diem:()=>cl(dat/T/.86),tick(dt){if(!co)return;tong+=dt;u+=((dn?.62:-.52)*o.v-u)*Math.min(1,dt*5);v=cl(v+u*dt);if(v<=0||v>=1)u=0;if(tong<1.5&&!tr()&&!t)return;t+=dt;if(tr()){dat+=dt;if((keu+=dt)>1.2){keu=0;o.trung(1,-20,-92,'Lửa đẹp')}}else keu=0},
   down(){dn=true;co=true},up(){dn=false},
   draw(g,T0){for(let i=-2;i<=2;i++){const h=(18+v*52)*(1-Math.abs(i)*.16)*(1+.12*Math.sin(T0*11+i*2)),x=-20+i*30;for(const[c,k]of[['#f0562a',1],['#ffb52e',.62]]){g.fillStyle=c;g.beginPath();g.moveTo(x-13*k,140);g.quadraticCurveTo(x-15*k,140-h*.5*k,x,140-h*k);g.quadraticCurveTo(x+15*k,140-h*.5*k,x+13*k,140);g.fill()}}
    coc(g,o.st.d,-20,18,230,{m:o.st.m,muc:.75,soi:v>.35,t:T0});thuoc(g,v,z()-r,z()+r);vien(g,-105,146,170,14,7);g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle=MUC;g.stroke();if(t>0){g.fillStyle=VANG;vien(g,-102,149,Math.max(8,164*cl(t/T)),8,4);g.fill()}},
   bot(){return{x:60,y:96,d:v+u*.18<z()}}}},
 // RÓT: giữ để rót, thả đúng vạch
 do(o){const n=o.n>3?3:2,w=(.062-.004*cl(o.n,1,5))*o.rong,ly=o.st.d==='ly',Q=[];let k=0,m=0,dn=false,dich=rnd(.62,.88),t=0,nghi=0,keu=0;const chot=()=>{dn=false;const q=m>=1?0:cham(Math.abs(m-dich),w);Q.push(q);o.trung(q,0,-60,m>=1?'Tràn mất':q===0?(m<dich?'Hơi ít':'Hơi nhiều'):null);nghi=.75};
  return{get xong(){return k>=n},diem:()=>Q.reduce((a,b)=>a+b,0)/n,tick(dt){t+=dt;if(nghi>0){if((nghi-=dt)<=0){k++;if(k<n){m=0;dich=rnd(.5,.88)}}return}if(dn){m+=(.26+m*.16)*o.v*dt;if((keu-=dt)<0){keu=.3;o.sfx('splash')}if(m>=1){m=1;chot()}}},
   down(){if(nghi<=0&&k<n)dn=true},up(){if(!dn)return;dn=false;if(m>.12)chot()},
   draw(g){const x=-20;let day=60;if(ly){coc(g,'ly',x,56,235,{m:o.st.m,muc:m});day=56+188*(.4-.72*m);const Y=56+188*(KT.ly.day+(KT.ly.day2-KT.ly.day)*dich),r=188*(.205+.075*dich);g.lineCap='round';g.setLineDash([10,9]);for(const[c,k]of[[MUC,7],['#fff',4]]){g.strokeStyle=c;g.lineWidth=k;g.beginPath();g.moveTo(x-r,Y);g.lineTo(x+r,Y);g.stroke()}g.setLineDash([])}
    else if(o.st.d==='to'){ve.mieng(g,'vo',x,58,240,{});day=74;const q=Math.sqrt(m);g.fillStyle=o.st.m;g.beginPath();g.ellipse(x,80,82*q,38*q,0,0,TAU);g.fill()}else{coc(g,o.st.d,x,50,230,{m:o.st.m,muc:o.st.d==='chao'?m*.69:m});day=o.st.d==='chao'?80:50-32*m}const px=x+86,py=-92,a=dn?-.95:-.35;if(dn){g.lineCap='round';g.strokeStyle=o.st.m;g.lineWidth=11;g.beginPath();g.moveTo(px-52,py+6);g.quadraticCurveTo(x,py+14,x,day);g.stroke()}
    g.save();g.translate(px,py);g.rotate(a);g.lineWidth=3.500;g.strokeStyle=MUC;g.beginPath();g.arc(38,0,20,-1.2,1.2);g.lineWidth=11;g.stroke();g.strokeStyle='#eaf4f8';g.lineWidth=5;g.stroke();g.lineWidth=3.5;g.strokeStyle=MUC;g.fillStyle='#eaf4f8';g.beginPath();g.moveTo(-46,-38);g.lineTo(34,-34);g.lineTo(38,36);g.lineTo(-30,36);g.lineTo(-34,-22);g.closePath();g.fill();g.stroke();g.fillStyle=o.st.m;g.beginPath();g.moveTo(-29,-8);g.lineTo(33,-8);g.lineTo(34,32);g.lineTo(-27,32);g.closePath();g.fill();g.restore();
    thuoc(g,m,dich-w,dich+w);for(let i=0;i<n;i++){g.fillStyle=i<Q.length?(Q[i]===1?XANH:Q[i]?VANG:'#b9b3a6'):'#ffffffaa';g.strokeStyle=MUC;g.lineWidth=2.5;g.beginPath();g.arc(x+(i-(n-1)/2)*24,158,8,0,TAU);g.fill();g.stroke()}},
   bot(){return{x:70,y:30,d:nghi<=0&&t>.7&&m<dich-.004}}}},
 // BÀY MÓN: chạm các thứ theo thứ tự ở hàng trên
 xep(o){const L=o.st.x||ids(o.st),n=Math.min(o.demo?4:6,Math.max(3,L.length)),D=[...Array(n)].map((_,i)=>L[i%L.length]),ly=o.st.d==='ly',nac=ve.coGhep(o.mon),yen=matchMedia('(prefers-reduced-motion:reduce)').matches,CHO=[[-150,-52],[150,-52],[-156,34],[156,34],[-128,122],[128,122]].slice(0,Math.max(4,n)).sort(()=>Math.random()-.5),V=[...D].sort(()=>Math.random()-.5).map((id,i)=>({id,x:CHO[i][0],y:CHO[i][1],b:0,l:0,rung:0}));let k=0,sai=0,t=0,co=false,sau=0;
  return{get xong(){return k>=n&&sau>.6},diem:()=>cl(1-sai*.2-Math.max(0,t-n*1.5/o.v)*.07,.1),get loi(){return D[k]},
   tick(dt){if(k>=n)sau+=dt;else if(co)t+=dt;for(const p of V){p.rung=Math.max(0,p.rung-dt*3);if(p.b)p.l=yen?1:Math.min(1,p.l+dt*(nac?2.8:4.5))}},
   down(x,y){if(k>=n)return;const p=V.filter(p=>!p.b).map(p=>[Math.hypot(p.x-x,p.y-y),p]).sort((a,b)=>a[0]-b[0])[0];if(!p||p[0]>50)return;co=true;const q=p[1];if(q.id!==D[k]){sai++;q.rung=1;return o.trung(0,q.x,q.y-40,'Chưa tới lượt')}q.b=++k;o.trung(1,q.x,q.y-40)},
   phim(s){const p=V.filter(p=>!p.b)[s];if(p)this.down(p.x,p.y)},
   // nac: món hiện dần từng nấc (GHEP trong nau-mon.js), thứ vừa chạm bay vào rồi mới thành hình; món chưa có GHEP thì xếp hình rời lên đĩa
   draw(g,T0){if(nac){const M={};for(const p of V)if(p.b)M[p.id]=cl((p.l-.35)/.65);ve.ghep(g,o.mon,0,30,205,M,yen?0:T0)}else ly?ve.ly(g,0,56,170,{m:o.st.m,muc:cl(k/n)*.7+.05}):o.st.d==='to'?ve.to(g,0,62,200,{m:o.st.m,muc:.25+k/n*.5,goc:.6}):ve.dia(g,0,56,200);const w=n*46+14;vien(g,-w/2,-168,w,56,18);g.fillStyle='#fffdf6';g.fill();g.lineWidth=3;g.strokeStyle=MUC;g.stroke();D.forEach((id,i)=>{const x=(i-(n-1)/2)*46;if(i===k){vien(g,x-22,-164,44,48,14);g.fillStyle=VANG;g.fill()}g.globalAlpha=i<k?.3:1;ve.mieng(g,id,x,-140,34,{});g.globalAlpha=1;if(i<k){g.strokeStyle=XANH;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(x-9,-140);g.lineTo(x-2,-132);g.lineTo(x+11,-150);g.stroke()}});
    for(const p of[...V].sort((a,b)=>a.b-b.b)){if(nac&&p.b){const e=p.l/.5;if(e<1){g.globalAlpha=cl((1-e)*3);ve.mieng(g,p.id,p.x*(1-e),p.y+(-14-p.y)*e-Math.sin(e*3.14)*24,50*(1-e*.25),{cat:p.b>1});g.globalAlpha=1}continue}const e=p.l*(2-p.l),i=p.b-1,to=!ly&&o.st.d!=='to'&&!i,nho=ly?p.id==='kem'?80:60:to?118:LON[p.id]||56,giua=p.id==='luoi'||p.id==='napbi',tx=ly?p.id==='kem'?0:[0,0,-15,13][i]||0:to||giua?0:Math.cos(i*2.2-.6)*30,ty=ly?p.id==='kem'?-24:i?-50-i*3:34:(to?46:giua?40:38+Math.sin(i*2.2-.6)*13-i*2)-(L[0]==='hopgiay'&&i?34:0),x=p.x+(tx-p.x)*e+Math.sin(p.rung*22)*p.rung*8,y=p.y+(ty-p.y)*e-Math.sin(e*3.14)*40;if(!p.b){g.fillStyle='#fffdf6';g.strokeStyle=MUC;g.lineWidth=3;g.beginPath();g.arc(x,y,36,0,TAU);g.fill();g.stroke()}ve.mieng(g,p.id,x,y,50+(p.b?(nho-50)*e:0),{cat:!!p.b&&i>0})}},
   bot(){const p=V.find(p=>!p.b&&p.id===D[k])||V[0];return{x:p.x,y:p.y+4,d:o.nhay()}}}},
 // CANH CHÍN: chạm lúc món vàng đẹp
 canh(o){const n=o.n>3?3:2,w=(.064-.004*cl(o.n,1,5))*o.rong,DEP=.8,Q=[];let k=0,c=0,toc=rnd(.3,.36),nghi=0,ha=null;const chot=q=>{Q.push(q);o.trung(q,0,-96,q===1?null:q?null:c<DEP?'Còn non':'Hơi sém');ha=q;nghi=.8};
  return{get xong(){return k>=n},diem:()=>Q.reduce((a,b)=>a+b,0)/n,tick(dt){if(nghi>0){if((nghi-=dt)<=0){k++;c=0;ha=null;toc=rnd(.3,.44)}return}c+=toc*o.v*dt;if(c>=1.08)chot(0)},down(){if(nghi>0||k>=n||c<.12)return;o.sfx('grab');chot(cham(Math.abs(c-DEP),w))},
   draw(g,T0){o.st.d==='chao'?coc(g,'chao',0,10,300,{m:o.st.m,chin:c/DEP,t:T0}):ve.lo(g,0,10,290,{m:o.st.m,chin:c/DEP,t:T0});ngang(g,cl(c),DEP-w,DEP+w,'Sống','Sém',164);for(let i=0;i<n;i++){g.fillStyle=i<Q.length?(Q[i]===1?XANH:Q[i]?VANG:'#b9b3a6'):'#ffffffaa';g.strokeStyle=MUC;g.lineWidth=2.5;g.beginPath();g.arc((i-(n-1)/2)*24,-150,8,0,TAU);g.fill();g.stroke()}},
   bot(){return{x:60,y:64,d:nghi<=0?c>=DEP:nghi>.65}}}}};
/** Dựng một bước. may: tự chơi (hình minh hoạ). */
function dung(st,o={}){let t=0,dn=false;const q={st,n:st.n||4,v:1,rong:1,trung(){},sfx(){},nhay:()=>t%1>.72&&t%1<.86,...o},b=B[st.k](q);return{b,q,st,get t(){return t},tick(dt){t+=dt;b.tick(dt)},
 may(){const p=b.bot();if(p.d&&!dn){dn=true;b.down(p.x,p.y)}else if(!p.d&&dn){dn=false;b.up?.()}else if(dn)b.move?.(p.x,p.y);return p},
 tay(g){const p=b.bot();const s=p.d?66:74;ve.tay(g,p.x+s*.1,p.y+s*.44-(p.d?0:-9),s)}}}

/* ---------- Màn hình ---------- */
export function createNau(G){
 const it=matchMedia('(prefers-reduced-motion:reduce)').matches,cham=()=>matchMedia('(pointer:coarse)').matches,N=()=>G.S.nau?.hd?.k?G.S.nau:fixNau(G.S);
 let D=null; // phiên đang chơi
 const have=k=>(G.S.food[k]||0)+(G.S.store[k]||0),free=k=>N().hoc.includes(k),duoc=k=>!!CONG[k]&&(free(k)||canCook(k,have));
 const el=(t,c,h='')=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e};
 /** Chọn bé phụ bếp: ưu tiên bé hợp nấu, rồi tới bé mê món này. */
 function chonBe(k){const L=G.pets.filter(p=>!G.hid(p.id)&&!nofood(p.id)),a=L.filter(p=>jobOf(p.id)==='nau'),b=L.filter(p=>DFAV[p.id]===k||G.PETS[p.id].fav===k);return pick(a.length?a:b.length?b:L)?.id}
 /** Giây cho một món ở nhà hàng: cho máy nấu thử một lượt rồi nới ra. */
 function hanGio(k,them=1){let T=0;for(const st of CONG[k].b){const q=dung(st,{mon:k,n:st.n||4});let t=0;while(!q.b.xong&&t<25){q.may();q.tick(.03);t+=.03}T+=t}return Math.max(20,Math.ceil((T*1.45+5)*them/5)*5)}
 /** quan: nấu cho đơn của nhà hàng {be, them, kq(sao,còn,tổng,hết)->lời, bo(), tiep()}: có đồng hồ, không trừ nguyên liệu, không cất tủ lạnh. */
 function choi(k,xong,quan){if(D||!CONG[k]||!quan&&!duoc(k))return false;
  const dlg=el('dialog','nau',`<canvas class="nau-cv" tabindex="0" aria-label="Bàn bếp"></canvas><header class="nau-tren"><h2>${DISH[k].n}</h2><ol>${CONG[k].b.map((b,i)=>`<li><b>${i+1}</b><span>${b.s}</span></li>`).join('')}</ol>${quan?'<span class="nau-gio" role="timer"><i></i><b></b></span>':''}<button type="button" class="nau-n" data-n="hoi" aria-label="Xem cách chơi">?</button><button type="button" class="nau-n" data-n="ra" aria-label="Thoát">×</button></header><p class="nau-chu" role="status"></p><p class="nau-noi" hidden></p><div class="nau-phan" aria-live="assertive"></div><button type="button" class="nau-bo" data-n="bothu" hidden>Bỏ qua phần thử</button><section class="nau-the" hidden></section>`);
  const cv=dlg.querySelector('canvas');D={k,xong,dlg,cv,g:cv.getContext('2d'),be:quan?quan.be:chonBe(k),q:quan&&{...quan,tong:0,con:0},i:-1,L:[],pha:'the',t:0,T:0,act:'idle',at:0,noi:0,bay:[],hat:[],b:null,nau:false,tra:false,mini:[],cu:0};if(D.be)G.load(D.be);if(D.q){D.q.con=D.q.tong=hanGio(k,(D.q.them||1)*(cham()?1.15:1)*(it?1.2:1));veGio()}
  dlg.addEventListener('cancel',e=>{e.preventDefault();ra()});dlg.addEventListener('close',dep);dlg.addEventListener('click',bam);
  cv.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}if(D.tay!=null)return;D.tay=e.pointerId;xuong(...toado(e))});
  cv.addEventListener('pointermove',e=>{if(e.pointerId!==D?.tay)return;for(const q of e.getCoalescedEvents?.()||[])if(q.clientX||q.clientY)D.b?.b.move?.(...toado(q));D.b?.b.move?.(...toado(e))});
  const nha=e=>{if(!D||e.pointerId!==D.tay)return;D.tay=null;D.b?.b.up?.()};cv.addEventListener('pointerup',nha);cv.addEventListener('pointercancel',nha);cv.addEventListener('contextmenu',e=>e.preventDefault());
  dlg.addEventListener('keydown',e=>{if(e.target.closest('button')||D.pha!=='choi')return;const b=D.b.b;if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)xuong(0,0)}else if(e.key.startsWith('Arrow')&&b.phim&&D.b.st.k==='tron'){e.preventDefault();b.phim()}else if(/^[1-6]$/.test(e.key)&&D.b.st.k==='xep')b.phim(+e.key-1)});dlg.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')D?.b?.b.up?.()});
  addEventListener('resize',coMan);document.body.append(dlg);dlg.showModal();coMan();
  if(N().hd.mon[k])batDau();else the(false);D.last=performance.now();D.raf=requestAnimationFrame(khung);return true}
 const toado=e=>{const r=D.cv.getBoundingClientRect();return[(e.clientX-r.left-D.cx)/D.s,(e.clientY-r.top-D.cy)/D.s]};
 function xuong(x,y){if(D.pha==='choi'&&!D.dung)D.b.b.down(x,y)}
 /** Chia chỗ: máy dọc bé đứng dưới, máy ngang bé đứng bên trái. */
 function coMan(){if(!D)return;const W=D.dlg.clientWidth,H=D.dlg.clientHeight,d=Math.min(2,devicePixelRatio||1),doc=H>W,thap=H<480,tr=thap?84:doc?156:132;D.cv.width=W*d;D.cv.height=H*d;Object.assign(D,{W,H,d});
  const v=doc?{x:0,y:tr,w:W,h:H-tr-Math.min(190,H*.24)}:{x:W*.2,y:tr,w:W*.78,h:H-tr-10};D.s=Math.min(v.w/404,v.h/352,1.9);D.cx=v.x+v.w/2;D.cy=v.y+v.h/2;
  D.bx=doc?84:Math.max(74,W*.115);D.by=H-(thap?14:26);D.bh=doc?Math.min(210,H*.18):Math.min(thap?140:230,H*.4);const n=D.dlg.querySelector('.nau-noi');n.classList.toggle('doc',doc);n.style.left=(doc?D.bx+62:14)+'px';n.style.bottom=(doc?D.H-D.by+D.bh*.45:D.H-D.by+D.bh+8)+'px';
  const p=D.dlg.querySelector('.nau-phan');p.style.left=D.cx+'px';p.style.top=D.cy+'px';D.nen=document.createElement('canvas');D.nen.width=W*d;D.nen.height=H*d;const g=D.nen.getContext('2d'),mep=D.cy-26*D.s,h=mep/KT.nen.ban,q=document.createElement('canvas');q.width=W*d;q.height=h*d;const r=q.getContext('2d');r.scale(d,d);ve.nen(r,W,h);const y=Math.floor(mep*d)-2;g.drawImage(q,0,0,W*d,y,0,0,W*d,y);g.drawImage(q,0,y,W*d,q.height-y,0,y,W*d,H*d-y)}
 function veGio(){const q=D.q,e=D.dlg.querySelector('.nau-gio'),n=Math.max(0,Math.ceil(q.con));e.style.setProperty('--p',(Math.max(0,q.con)/q.tong*100).toFixed(1)+'%');if(n!==q.n){q.n=n;e.querySelector('b').textContent=n;e.classList.toggle('gap',n<=8);if(n<=8&&n&&D.pha==='choi')G.SFX.pat()}}
 const chuT=t=>D.dlg.querySelector('.nau-chu').textContent=t;
 function noi(L,act='idle'){const e=D.dlg.querySelector('.nau-noi');if(!D.be)return;e.textContent=pick(L);e.hidden=false;D.noi=2.4;D.act=act;D.at=0}
 function phan(t,c){const e=D.dlg.querySelector('.nau-phan');e.className='nau-phan '+(t?c:'');e.textContent=t;if(t&&!it){e.style.animation='none';void e.offsetWidth;e.style.animation=''}}
 const buoc=()=>CONG[D.k].b,cach=k=>HD[k]?.[cham()?'cham':'may']||'';
 /** Thẻ giới thiệu món. xem: mở lại bằng nút ?, đang chơi dở. */
 function the(xem){const e=D.dlg.querySelector('.nau-the');D.dung=true;D.b?.b.up?.();D.dlg.classList.add('mothe');const moi=!xem&&!N().hd.mon[D.k];
  e.innerHTML=`<div class="nau-gt"><canvas class="nau-m" data-mon></canvas><div><small>${moi?'Món mới':'Cách nấu'}</small><h3>${DISH[D.k].n}</h3><p>${CONG[D.k].meo||''}</p></div></div><ol class="nau-ba">${buoc().map((b,i)=>`<li><canvas class="nau-m" data-i="${i}"></canvas><div><strong>${i+1}. ${b.s}</strong><p>${cach(b.k)}</p></div></li>`).join('')}</ol>${xem?'':D.q?`<p class="nau-phu">Có ${D.q.tong} giây. Nấu ngon và xong sớm thì khách thưởng thêm xu. Hết giờ thì bé phụ bếp làm nốt.</p>`:`<p class="nau-phu">Món không bao giờ hỏng. 3 sao thì được 2 phần.${free(D.k)?' <b>Lần học này không tốn nguyên liệu.</b>':''}</p>`}<div class="acts">${xem?'<button type="button" class="buy big" data-n="tiep">Chơi tiếp</button>':'<button type="button" class="buy big" data-n="bat">Bắt đầu</button><button type="button" class="buy alt" data-n="bo">Bỏ qua hướng dẫn</button>'}</div>`;
  e.hidden=false;e.scrollTop=0;D.mini=[...e.querySelectorAll('canvas')].map(c=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=Math.max(1,r.width*d);c.height=Math.max(1,r.height*d);return{c,i:c.dataset.i,g:c.getContext('2d'),b:null}});for(const m of D.mini)veMini(m,0,true);e.querySelector('.buy').focus({preventScroll:true})}
 function veMini(m,dt,dau){const{c,g}=m;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);if(m.i==null){const s=Math.min(c.width,c.height);return ve.mon(g,D.k,c.width/2,c.height/2,s*.88)}
  const st=buoc()[m.i];if(!m.b||m.b.b.xong)m.b=dung(st,{mon:D.k,v:.8,demo:1,n:Math.min(st.n||4,5)});if(dau&&it)for(let j=0;j<70;j++){m.b.may();m.b.tick(.02)}if(!it){m.b.may();m.b.tick(dt)}const s=Math.min(c.width/410,c.height/352);g.setTransform(s,0,0,s,c.width/2,c.height/2);m.b.b.draw(g,D.T);m.b.tay(g)}
 function dongThe(){const e=D.dlg.querySelector('.nau-the');e.hidden=true;e.innerHTML='';D.mini=[];D.dung=false;D.dlg.classList.remove('mothe');D.cv.focus({preventScroll:true})}
 /** Trừ nguyên liệu và vào bước đầu. */
 function batDau(boQua){const n=N(),k=D.k;if(D.q);else if(!duoc(k))return D.dlg.close();else if(free(k))n.hoc=n.hoc.filter(i=>i!==k);else for(const[i,c]of Object.entries(DISH[k].need))for(let j=0;j<c;j++)G.take(i);if(!D.q)n.do=k;n.hd.mon[k]=1;if(boQua)for(const b of buoc())n.hd.k[b.k]=1;D.nau=true;D.L=[];D.i=-1;D.tra=false;G.save(true);G.ui();for(const l of D.dlg.querySelectorAll('.nau-tren li'))l.className='';dongThe();noi(NOI.dau,'smile');keTiep()}
 function keTiep(){D.i++;if(D.i>=buoc().length)return ketQua();const st=buoc()[D.i];D.dlg.querySelectorAll('.nau-tren li')[D.i].classList.add('dang');vao(!N().hd.k[st.k])}
 /** thu: chạy thử chậm, không tính điểm, có bàn tay chỉ. */
 function vao(thu){const st=buoc()[D.i],lan=N().lan[D.k]||0,hop=D.be&&jobOf(D.be)==='nau';D.thu=thu;D.pha='cho';D.t=0;D.hat=[];D.b=dung(st,{mon:D.k,v:thu?.62:(1+Math.min(.15,lan*.03))*(it?.88:1),rong:(thu?1.4:1)*(hop?1.25:1)*(cham()?1.12:1),n:thu?({tron:1,nhip:4,thai:3,lua:1})[st.k]||2:st.n||4,demo:thu,sfx:n=>G.SFX[n]?.(),trung});
  D.dlg.querySelector('[data-n=bothu]').hidden=!thu;chuT(cach(st.k));phan(thu?'Chơi thử':st.s,'ten')}
 function trung(q,x,y,t){const c=q===1?XANH:q?'#e8a200':'#8a8577';D.bay.push({t:t||(q===1?'Tuyệt!':q?'Tốt':'Lỡ'),x,y,l:.8,q});if(q===1){G.SFX.coin();if(!it)for(let i=0;i<7;i++)D.hat.push({x,y:y+40,u:rnd(-120,120),v:rnd(-190,-60),l:.6,c:i%2?VANG:D.b.st.m||c})}else q?G.SFX.pat():G.SFX.no()}
 function hetBuoc(){const s=D.b.b.diem();D.b.b.up?.();D.tay=null;D.t=0;if(D.thu){N().hd.k[D.b.st.k]=1;G.save();D.pha='xongthu';D.dlg.querySelector('[data-n=bothu]').hidden=true;return phan('Giờ làm thật nhé!','ten')}
  const h=hang(s);D.L.push(h);D.diem=s;D.pha='cham';const l=D.dlg.querySelectorAll('.nau-tren li')[D.i];l.className=MUCD[h][1];phan(MUCD[h][0]+(h===2?'!':''),MUCD[h][1]);noi(NOI[MUCD[h][1]],h?h===2?'happy':'smile':'idle');h===2?G.SFX.up():G.SFX.pat();if(h===2&&D.be)G.voice(D.be,'joy',false,true)}
 /** Cất món, ghi sao, các bé vui hơn. */
 function trao(s){if(D.tra)return;D.tra=true;const n=N(),k=D.k,p=s===3?2:1;if(!D.q){n.do=null;G.stash(k,p)}if(s){D.moi=n.sao[k]>0&&s>n.sao[k];n.sao[k]=Math.max(n.sao[k]||0,s);n.lan[k]=(n.lan[k]||0)+1;G.cap?.them([0,6,9,12][s],'nau');if(s>1&&!D.q)for(const b of G.pets){G.gain(b,2,s===3?10:7);G.cheer(b,s===3?7:4)}const b=G.pets.find(b=>b.id===D.be);if(b)G.love(b,s*1.5)}G.save(true);G.ui()}
 /** Hết giờ: các bước còn lại do bé phụ bếp làm nốt. */
 function hetGio(){D.b?.b.up?.();D.tay=null;D.q.het=true;while(D.L.length<buoc().length)D.L.push(0);D.pha='het';D.t=0;D.dlg.querySelector('[data-n=bothu]').hidden=true;phan('Hết giờ!','tot');G.SFX.no();noi(['Để mình làm nốt!','Còn lại để mình lo!'],'smile')}
 function ketQua(){const s=D.q?.het?Math.min(2,raSao(D.L)):raSao(D.L),loi=D.q?.kq(s,Math.max(0,D.q.con),D.q.tong,!!D.q.het);if(D.q)D.dlg.querySelector('.nau-gio').hidden=true;D.pha='ket';D.b=null;trao(s);phan('');chuT('');noi(NOI['s'+s],s>1?'happy':'smile');if(D.be&&s>1)G.voice(D.be,'joy',true,true);G.SFX.up();if(s===3)celebrate();
  const e=D.dlg.querySelector('.nau-the'),k=D.k;D.dlg.classList.add('ketqua');e.innerHTML=`<div class="nau-kq"><canvas class="nau-m" data-mon></canvas>${saoHtml(s,'to')}<h3>${DISH[k].n}${D.moi?' <small>Kỷ lục mới</small>':''}</h3><p>${D.q?loi:s===3?'Được <b>2 phần</b>, cả nhà vui hẳn lên!':s===2?'Được <b>1 phần</b>, các bé vui hơn.':'Được <b>1 phần</b>, đã cất vào tủ lạnh.'}</p><p class="nau-phu">${buoc().map((b,i)=>`${b.s}: <b>${MUCD[D.L[i]][0]}</b>`).join(' · ')}</p></div><div class="acts">${D.q?`${D.q.co()?'<button type="button" class="buy big" data-n="nua">Nấu đơn tiếp</button>':''}<button type="button" class="buy ${D.q.co()?'alt':'big'}" data-n="ra">Về quán</button></div>`:`<button type="button" class="buy big" data-n="ra">Xong</button><button type="button" class="buy alt" data-n="lai" ${duoc(k)?'':'disabled'}>${duoc(k)?'Nấu lại':'Hết nguyên liệu'}</button></div>`}`;
  e.hidden=false;D.mini=[...e.querySelectorAll('canvas')].map(c=>{const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=r.width*d;c.height=r.height*d;return{c,g:c.getContext('2d')}});for(const m of D.mini)veMini(m,0);e.querySelector('.buy').focus({preventScroll:true})}
 function bam(e){const b=e.target.closest('button');if(!b||!D)return;const n=b.dataset.n;G.SFX.pat();if(n==='ra')ra();else if(n==='nua'){D.nua=true;ra()}else if(n==='bat')batDau();else if(n==='bo')batDau(true);else if(n==='tiep')dongThe();else if(n==='lai'){D.dlg.classList.remove('ketqua');batDau()}else if(n==='bothu'){N().hd.k[D.b.st.k]=1;vao(false);D.cv.focus({preventScroll:true})}else if(n==='hoi'&&D.pha!=='ket'&&D.pha!=='het'&&D.nau&&!D.dung)the(true)}
 function ra(){D?.dlg.close()}
 /** Đóng: đang nấu dở thì vẫn được một phần. */
 function dep(){const d=D;if(!d)return;if(d.q){if(!d.tra)d.q.bo()}else if(d.nau&&!d.tra){trao(0);G.tip(`Đã nấu xong 1 phần ${DISH[d.k].n.toLowerCase()}, cất vào tủ lạnh`)}cancelAnimationFrame(d.raf);removeEventListener('resize',coMan);d.dlg.remove();D=null;d.xong?.();if(d.nua)d.q.tiep()}
 function khung(n){if(!D)return;D.raf=requestAnimationFrame(khung);const dt=Math.min(.05,(n-D.last)/1000||0);D.last=n;D.T+=dt;D.at+=dt;if(D.noi>0&&(D.noi-=dt)<=0){D.dlg.querySelector('.nau-noi').hidden=true;D.act='idle'}
  if(!D.dung){D.t+=dt;if(D.pha==='cho'&&D.t>(D.thu?1.2:.95)){D.pha='choi';D.t=0;phan('')}else if(D.pha==='choi'){D.b.tick(dt);if(D.q&&!D.thu){D.q.con-=dt;veGio()}if(D.b.b.xong)hetBuoc();else if(D.q&&!D.thu&&D.q.con<=0)hetGio()}else if(D.pha==='het'&&D.t>1.4)ketQua();else if(D.pha==='xongthu'&&D.t>1)vao(false);else if(D.pha==='cham'&&D.t>1.15){phan('');keTiep()}}
  if(D)ve1(dt)}
 function ve1(dt){const{g,d}=D;g.setTransform(1,0,0,1,0,0);g.drawImage(D.nen,0,0);
  if(D.be){g.setTransform(d,0,0,d,D.bx*d,D.by*d);g.fillStyle='#14381f33';g.beginPath();g.ellipse(0,0,D.bh*.28,D.bh*.06,0,0,TAU);g.fill();G.sprite(g,D.be,D.act,D.at,D.bh)}
  if(D.b){g.setTransform(d*D.s,0,0,d*D.s,D.cx*d,D.cy*d);const mo=D.pha==='cho'||D.pha==='xongthu'||D.pha==='cham';g.globalAlpha=1;D.b.b.draw(g,D.T);if(D.thu&&!mo)D.b.tay(g);
   for(const h of D.hat){h.l-=dt;h.x+=h.u*dt;h.y+=h.v*dt;h.v+=460*dt;g.globalAlpha=cl(h.l*3);g.fillStyle=h.c;g.beginPath();g.arc(h.x,h.y,5,0,TAU);g.fill()}for(const b of D.bay){b.l-=dt;if(!it)b.y-=34*dt;g.globalAlpha=cl(b.l*3);chu(g,b.t,b.x,b.y,24,'center',b.q===1?'#8dff7a':b.q?VANG:'#fff')}g.globalAlpha=1;D.hat=D.hat.filter(h=>h.l>0);D.bay=D.bay.filter(b=>b.l>0)}
  for(const m of D.mini)if(m.i!=null&&!it)veMini(m,dt)}
 /** Bếp chỉ nấu được món bạn đã tự tay nấu xong ít nhất một lần, ở nhà hay ở quán đều tính (người dùng yêu cầu 26/12/2026). */
 const biet=k=>!CONG[k]||daNau(G.S,k);
 /** Hai nút trong bảng Nấu ăn. ok: đủ nguyên liệu; ban: bếp đang bận. */
 const nut=(k,ok,ban)=>`<div class="nau-2"><button class="buy" data-nau="${k}" ${duoc(k)?'':'disabled'}>${free(k)?'Học miễn phí':'Tự nấu'}</button><button class="buy alt" data-cook="${k}" ${ban||!ok||!biet(k)?'disabled':''}>${biet(k)?'Để bếp nấu':'<span>Để bếp nấu<small>Tự nấu 1 lần để mở</small></span>'}</button></div>`;
 return{choi,biet,co:k=>!!CONG[k],get phien(){return D},get on(){return!!D},dong(){D?.dlg.close()},nut,sao:k=>N().sao[k]?saoHtml(N().sao[k]):'',
  /** Vừa sáng tạo ra món k: tặng một lần học miễn phí, trả về lời mời. */
  moi(k){const n=N();if(!CONG[k])return'';if(!n.hoc.includes(k)&&!n.hd.mon[k])n.hoc.push(k);return`<div class="acts nau-moi"><button class="buy big" data-nau="${k}">Học nấu món này</button><button class="buy alt" data-nausau>Để sau</button></div><p>Lần học đầu không tốn nguyên liệu. Để sau thì vào Nấu ăn ở phòng Bếp.</p>`},
  click(d,ve='cook'){if(!d.nau)return false;if(!duoc(d.nau))return true;G.closeDlg();choi(d.nau,()=>G.open(ve));return true}}}
