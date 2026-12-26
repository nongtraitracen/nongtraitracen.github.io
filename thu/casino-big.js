// CASINO: Vòng quay may mắn. Bánh xe 51 múi. Khung chung ở casino.js, kiểu dáng riêng ở casino-big.css.
import {R_,TAU,ell} from './casino-chung.js?v=1226154955';
// Vòng quay may mắn: 51 múi, mọi cửa đều trả lại 48/51. Mỗi dòng: số nhân, số múi, màu
export const MUI=[[2,24,'#2468c4'],[4,12,'#16794f'],[6,8,'#ee9a2c'],[12,4,'#c9233a'],[24,2,'#7a3fc4'],[48,1,'#ffd04f']],MAY=MUI.flatMap(([x,n],i)=>Array.from({length:n},(_,j)=>[(j+.5)/n+i*.0007,x])).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);

export const hd={tom:'Đoán xem kim sẽ dừng ở số nào khi bánh xe ngừng quay.',
  buoc:['Chạm chọn một đồng chip, rồi chạm vào số bạn đoán. Chạm thêm lần nữa là đặt thêm. Đặt nhiều số một lúc cũng được.','Bấm <b>Quay</b> rồi chờ bánh xe chậm lại.','Kim dừng ở số bạn đặt thì chỗ xu ở ô đó được nhân với số ấy. Xu ở các ô khác thì mất.'],
  vd:'Bạn đặt 50 xu vào ×6. Kim dừng ở ×6 thì bạn nhận 300 xu, tính cả 50 xu đã đặt, tức là lời 250 xu. Kim dừng ở số khác thì bạn mất 50 xu.',
  tt:'Bánh xe có 51 múi',tra:MUI.map(([x,n])=>[`×${x}, có ${n} múi`,`nhận gấp ${x}`]),
  meo:['Số nhỏ hay ra nhưng được ít, số to hiếm ra nhưng được nhiều.','Chơi lâu thì không số nào lợi hơn số nào, cứ chọn số bạn thích.']};

/** C: {G, get D(){bảng đang mở}, S(), O() là S.casino, dem() như O() nhưng sang đêm mới thì xoá số thua, max() cược cao nhất, tong() tổng đang đặt trong D.cuoc, $(chọn trong bảng), hen(f,ms), chay(giây,f(t),xong),
    vao(cược thêm,trả về) trừ xu và ghi sẵn kết quả, ghi(tổng cược,trả về) khi đã trừ xu từ trước, tra() trả xu, xong(chữ) trả xu và báo kết quả, batDau(chữ), ve() vẽ lại nút} */
export function tao(C){const{G,max,tong,$,hen,chay,vao,xong,batDau,ve}=C;
 const BM=TAU/51,RONG=760,CAO=784,X=380,Y=404,DEN=36,MAU=Object.fromEntries(MUI.map(([x,,c])=>[x,c])),CHU=x=>x===6||x===48?'#43101d':'#fff';
 /** Vẽ sẵn một lần rồi giữ lại, mỗi khung hình chỉ dán ảnh. */
 const san=(w,h,f)=>{let c=null;return()=>c??=(()=>{const e=document.createElement('canvas');e.width=w;e.height=h;f(e.getContext('2d'));return e})()};
 const vang=(g,r)=>{const q=g.createLinearGradient(-r,-r,r,r);['#fff0b0','#e8b44e','#a86a1c','#ffdc85','#b97a22'].forEach((c,i)=>q.addColorStop(i/4,c));return q};
 const tron=(g,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,TAU);g.fill()};
 // Khung đứng yên: gỗ và vàng
 const khung=san(RONG,CAO,g=>{g.translate(X,Y);g.save();g.shadowColor='#0009';g.shadowBlur=12;g.shadowOffsetY=5;tron(g,364,'#4a2210');g.restore();tron(g,366,vang(g,366));
  const q=g.createRadialGradient(0,0,324,0,0,360);q.addColorStop(0,'#4d220f');q.addColorStop(.5,'#a3592c');q.addColorStop(1,'#5a2a14');tron(g,359,q);
  g.lineWidth=1.5;for(let i=0;i<5;i++){g.strokeStyle=i%2?'#ffffff18':'#2b0f0630';g.beginPath();g.arc(0,0,331+i*6,i,i+4.6);g.stroke()}tron(g,327,vang(g,327))});
 // Phần quay: múi, số, đinh
 const banh=san(656,656,g=>{g.translate(328,328);tron(g,321,'#46091e');MAY.forEach((x,i)=>{const a=i*BM-TAU/4-BM/2;g.fillStyle=MAU[x];g.beginPath();g.moveTo(0,0);g.arc(0,0,314,a,a+BM);g.fill()});
  const q=g.createRadialGradient(0,0,140,0,0,314);q.addColorStop(0,'#0000006b');q.addColorStop(.45,'#00000014');q.addColorStop(.8,'#ffffff1c');q.addColorStop(1,'#00000030');tron(g,314,q);
  g.strokeStyle='#ffe9ab';g.lineWidth=2.5;for(let i=0;i<51;i++){const a=i*BM-TAU/4-BM/2;g.beginPath();g.moveTo(Math.cos(a)*150,Math.sin(a)*150);g.lineTo(Math.cos(a)*314,Math.sin(a)*314);g.stroke()}
  g.textAlign='center';g.textBaseline='middle';MAY.forEach((x,i)=>{g.save();g.rotate(i*BM);g.fillStyle=CHU(x);g.font=`800 ${x>9?30:35}px "Baloo 2",sans-serif`;g.fillText(x,0,-276);if(x>9){g.beginPath();for(let k=0;k<10;k++){const r=k%2?4:9,a=-TAU/4+k*TAU/10;g.lineTo(Math.cos(a)*r,-238+Math.sin(a)*r)}g.fill()}g.restore()});
  for(let i=0;i<51;i++){const a=i*BM-TAU/4-BM/2,x=Math.cos(a)*313,y=Math.sin(a)*313;ell(g,x,y,6.5,6.5,'#7a4a12');ell(g,x-.5,y-.5,5,5,'#fff3c4')}
  tron(g,156,vang(g,156));tron(g,147,'#46091e');tron(g,140,'#7d1430');for(let i=0;i<12;i++){g.save();g.rotate(i*TAU/12);g.fillStyle=i%2?'#ffcf4a':'#e8b44e';g.beginPath();g.moveTo(-9,-84);g.lineTo(0,-132);g.lineTo(9,-84);g.fill();g.restore()}tron(g,90,vang(g,90))});
 // Bóng đèn tắt, sáng
 const bong=on=>san(48,48,g=>{g.translate(24,24);if(on){const q=g.createRadialGradient(0,0,4,0,0,23);q.addColorStop(0,'#ffe98cd0');q.addColorStop(1,'#ffcf4a00');tron(g,23,q)}ell(g,0,0,10,10,'#3a170a');ell(g,0,0,8,8,on?'#fff7cf':'#a8662c');ell(g,-2,-3,3,2.4,on?'#fff':'#d79a5c')}),den=[bong(0),bong(1)];
 const ngoi=(g,R,r)=>{g.beginPath();for(let i=0;i<10;i++){const k=i%2?r:R,a=-TAU/4+i*TAU/10;g.lineTo(Math.cos(a)*k,Math.sin(a)*k)}g.closePath()};

 /** Múi đang ở ngay dưới kim khi bánh xe quay tới góc goc. */
 const duoiKim=goc=>((Math.round(-goc/BM)%51)+51)%51;
 /** lac: kim lệch bao nhiêu. sang(j): bóng thứ j có sáng không. trung: 0 là chưa có kết quả, không thì độ sáng của múi trúng. */
 function veMay(goc,lac,sang,trung=0){const g=$('.cs-vong2 canvas').getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,RONG,CAO);g.drawImage(khung(),0,0);g.translate(X,Y);g.save();g.rotate(goc);g.drawImage(banh(),-328,-328);const i=duoiKim(goc),v=MAY[i];
  if(trung){const a=i*BM-TAU/4-BM/2;g.fillStyle='#1d061299';g.beginPath();g.arc(0,0,314,a+BM,a+TAU);g.arc(0,0,157,a+TAU,a+BM,true);g.fill();g.beginPath();g.arc(0,0,313,a,a+BM);g.arc(0,0,157,a+BM,a,true);g.closePath();const q=g.createRadialGradient(0,0,157,0,0,252);q.addColorStop(0,`rgba(255,255,255,${.85*trung})`);q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.strokeStyle='#ffcf4a';g.lineWidth=3;g.stroke()}g.restore();
  tron(g,80,trung?MAU[v]:'#8c1734');g.textAlign='center';g.textBaseline='middle';if(trung){g.fillStyle=CHU(v);g.font=`800 ${v>9?66:78}px "Baloo 2",sans-serif`;g.fillText('×'+v,0,6)}else{ngoi(g,58,26);g.fillStyle='#ffdc85';g.fill()}
  for(let j=0;j<DEN;j++){const a=j*TAU/DEN;g.drawImage(den[sang(j)?1:0](),Math.sin(a)*344-24,-Math.cos(a)*344-24)}
  // Kim: chốt ở trên, mũi chạm hàng đinh
  g.translate(0,-370);g.rotate(lac);g.lineJoin='round';g.beginPath();g.moveTo(-21,-6);g.quadraticCurveTo(0,-30,21,-6);g.lineTo(5,66);g.quadraticCurveTo(0,72,-5,66);g.closePath();g.strokeStyle='#46091e';g.lineWidth=8;g.stroke();g.fillStyle='#e6283f';g.fill();g.fillStyle='#ff8d98';g.beginPath();g.moveTo(-13,-4);g.lineTo(-5,-8);g.lineTo(-1,54);g.closePath();g.fill();ell(g,0,-2,10,10,'#7a4a12');ell(g,0,-2,8,8,'#ffdc85');ell(g,-2,-5,3,2.5,'#fff')}

 /** Lúc bánh xe đứng yên: đèn nháy chậm, vừa trúng thì nháy nhanh một lúc. */
 let gan=[];function dung(){const D=C.D,k=D.big,t=performance.now(),vui=k.an&&t-k.luc<3600;if(!D.ban)veMay(D.goc||0,0,G.calm?()=>1:vui?j=>(j+k.n)%2:j=>(j+k.n)%3>0,k.v?vui&&k.n%2?.35:1:0);k.n++;if(!G.calm)hen(dung,vui?150:650)}
 const veGan=()=>{$('.cs-gan').innerHTML=gan.length?`<span>Vừa ra</span>${gan.map(v=>`<b style="--m:${MAU[v]};--c:${CHU(v)}">×${v}</b>`).join('')}`:'<span>Các số vừa ra sẽ hiện ở đây</span>'};
 function xoay(){const x=tong();if(!x||x>max())return;const i=R_(51),v=MAY[i],t=(C.D.cuoc['x'+v]||0)*v;vao(x,t);const D=C.D,k=D.big;D.cu={...D.cuoc};k.v=0;$('.cs-mui .trung')?.classList.remove('trung');batDau('Vòng đang quay…');ve();
  // Mũi kim dừng cách đinh ít nhất 0,15 múi nên không bao giờ nằm trên vạch
  const T=6.2,g0=D.goc||0,dich=-i*BM+(Math.random()-.5)*BM*.7,di=((dich-g0)%TAU+TAU)%TAU+TAU*4;let kt=Math.floor(g0/BM+.5),lac=0,truoc=0,keu=-1,cham=false;
  chay(T,s=>{const g=g0+di*(1-(1-s/T)**3.2),o=g/BM+.5,n=Math.floor(o),f=o-n,dt=s-truoc;truoc=s;lac*=Math.exp(-dt*16);
   // Đinh đẩy mũi kim sang phải rồi trượt qua, kim bật về
   const day=f>.88?(f-.88)/.24:f<.12?(f+.12)/.24:0,qua=n-kt;lac=Math.max(lac,day*.26,qua>1?.3+(n%3)*.06:0);
   if(qua){kt=n;if(s-keu>.065){keu=s;G.SFX.pat()}}
   if(!cham&&s>T-1.9&&s<T){cham=true;batDau('Sắp dừng rồi…')}
   const b=Math.floor(g/TAU*DEN*.5);veMay(g,s<T?-lac:0,G.calm?()=>1:j=>((j-b)%4+4)%4<2)},()=>{D.goc=dich;D.cuoc={};Object.assign(k,{v,an:t>x,luc:performance.now(),n:0});gan=[v,...gan].slice(0,6);veGan();$(`[data-o=x${v}]`).classList.add('trung');xong(`Kim dừng ở ×${v}.`);veMay(dich,0,()=>1,1)})}
 return{ban(b){b.innerHTML=`<div class="cs-vong2"><canvas width="${RONG}" height="${CAO}" role="img" aria-label="Bánh xe 51 múi"></canvas></div><div class="cs-mui">${MUI.map(([x,n,c])=>`<button data-o="x${x}" style="--m:${c};--c:${CHU(x)}"><strong>×${x}</strong><small>${n} múi<i> trên 51</i></small></button>`).join('')}</div><div class="cs-gan"></div>`;C.D.big={v:0,an:false,luc:0,n:0};C.D.goc=-R_(51)*BM;veGan();dung()},nut:{xoay}}}
