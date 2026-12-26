// CÂU CÁ: giữ lấy lực rồi quăng, bấm nút Lắc cho cá cắn sớm, giữ và thả để giữ con cá trong thanh.
// Luật cá, giá, cần ở ca.js; hình cá ở ca-hinh.js. Tệp này chỉ lo trò chơi và cảnh biển.
// Lưu ở S.cauca: {lan số con đã bắt, truot số lần sổng liền nhau, hd số lần đã được chỉ}
import * as LUAT from './ca.js?v=1226154955';
import {veCa} from './ca-hinh.js?v=1226154955';
import {ve as veNguoi,GOC} from './nv-hinh.js?v=1226154955';

const kep=(v,a,b)=>v<a?a:v>b?b:v,tron=(a,b,t)=>a+(b-a)*t,em=t=>1-(1-t)**3,TAU=Math.PI*2;
export function fixCauCa(S){const o=S.cauca&&typeof S.cauca==='object'?S.cauca:{},so=v=>Number.isFinite(v)&&v>0?Math.floor(v):0;return S.cauca={lan:so(o.lan),truot:so(o.truot),hd:so(o.hd)}}

/* ---------- Luật kéo cá, không đụng màn hình để thử bằng node (nguon/_v22/tro-cau/thu-keo.mjs) ---------- */
/** luc độ khó 0..1, rong bề rộng thanh, tang tốc độ đầy; nhe 0..1 là nương tay (lần đầu, hoặc vừa sổng mấy con liền). */
export function taoKeo({luc=0,rong=.3,tang=1,nhe=0,R=Math.random}={}){
 const l=kep(luc*(.86+.28*R()),0,1)*(1-nhe*.5); /* cùng loài cũng có con khoẻ con yếu */
 return{l,nhe,tang,R,w:kep(rong*(1.14-l*.2)*(1+nhe*.3),.15,.62),x:.5,v:0,ca:.5,cv:0,dich:.5,doi:.9,vung:2.5,tien:.34+nhe*.1,cho:1.1,hoan:true,trong:true,xong:0,t:0}}
/** Một bước. giu: tay đang giữ. k.xong: 1 bắt được, -1 sổng. */
export function buocKeo(k,giu,dt){
 for(let con=Math.min(dt,.1);con>1e-6&&!k.xong;con-=1/120){const d=Math.min(con,1/120),R=k.R,l=k.l,n=k.w/2;k.t+=d;
  k.v+=(giu?1.75:-1.75)*d;k.v*=Math.exp(-1.7*d);k.x+=k.v*d;
  if(k.x<n){k.x=n;k.v=k.v<-.16?-k.v*.34:0}else if(k.x>1-n){k.x=1-n;k.v=k.v>.16?-k.v*.34:0}
  if((k.doi-=d)<=0){k.doi=tron(2,.85,l)*(.6+.8*R());const xa=.1+(.12+.46*l)*R();let s=R()<.5?-1:1;if(k.ca+s*xa<.06||k.ca+s*xa>.94)s=-s;k.dich=kep(k.ca+s*xa,.06,.94)}
  if(l>.35&&(k.vung-=d)<-.7)k.vung=2+3.5*R(); /* cá khoẻ lâu lâu vùng mạnh 0,7 giây */
  const m=tron(.13,.56,l)*(k.vung<0?1.6:1)*(1-kep((k.t-14)*.025,0,.35)); /* kéo lâu thì cá mệt dần */k.cv+=(kep((k.dich-k.ca)*4,-m,m)-k.cv)*Math.min(1,d*7);k.ca=kep(k.ca+k.cv*d,.03,.97);
  k.trong=Math.abs(k.ca-k.x)<=n+.012;k.cho-=d;
  if(k.trong)k.tien+=tron(.145,.112,l)*k.tang*(1+Math.max(0,k.t-16)*.04)*d;else if(k.cho<=0){k.hoan=false;k.tien-=tron(.05,.165,l)*(1-k.nhe*.5)*d}
  if(k.tien>=1){k.tien=1;k.xong=1}else if(k.tien<=0){k.tien=0;k.xong=-1}}
 return k}
/** Thanh lực: lên chậm ở dưới, nhanh dần khi gần đầy, rồi xuống lại. */
export const lucQuang=t=>{const u=(t/1.15)%2;return(u<1?u:2-u)**1.25};
/** Giây chờ cá cắn khi không bấm Lắc. */
export const giayCho=(nhanh,luc,R=Math.random)=>(11+R()*5-luc*2)/kep(nhanh,.5,5);

const MAUBAC={common:'#4d8030',rare:'#2478c7',epic:'#8a45c9',legendary:'#b05f00',mythic:'#cf2f6b'},COCO={be:.66,vua:.82,to:.94,khong:1};
const BIEN={day:['#6cc4ee','#d9f3f7','#49b3d1','#1c7fae'],chieu:['#7a6bb8','#ffb889','#c98a8f','#5a5b96'],dem:['#101b45','#2f4a7d','#1f4470','#0d2347']};
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),pha=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(tron(v,b[i],t)).toString(16).padStart(2,'0')).join('')};

/** o: moi mồi câu (ngu-nhan.js), can() cấp cần hoặc cần, xong(ca,hoanhao) lúc bắt được, thoat() lúc đóng. */
export function createCauCa(G,o={}){
 const calm=!!G.calm;let D=null; /* phiên đang chơi */
 const cham=()=>matchMedia('(pointer:coarse)').matches,so=v=>Number(v).toLocaleString('vi-VN'),sfx=k=>{try{G.SFX?.[k]?.()}catch{}};
 const canDang=()=>{const c=o.can?.();return typeof c!=='object'?LUAT.CAN[kep(+c||0,0,LUAT.CAN.length-1)]:c||LUAT.CAN[0]};
 const loai=ca=>LUAT.CA[ca.id],moi=()=>G.S.cauca.hd<2;

 /* ---------- Mở, đóng ---------- */
 function mo({noi='bien'}={}){if(D)return false;fixCauCa(G.S);
  const dlg=document.createElement('dialog');dlg.className='cauca';dlg.setAttribute('aria-label','Câu cá');
  dlg.innerHTML='<canvas class="cc-cv" tabindex="0" aria-label="Mặt biển. Giữ chuột, giữ tay hoặc giữ phím cách để câu"></canvas><header class="cc-tren"><h2>Câu cá</h2><span class="cc-can"></span><button type="button" class="cc-moi" data-cc="moi" hidden></button><button type="button" class="cc-n" data-cc="ve" aria-label="Thôi câu, về">×</button></header><p class="cc-chu" role="status"></p><button type="button" class="cc-lac" data-cc="lac" hidden><b>Lắc!</b></button><div class="cc-to" aria-live="polite"></div><section class="cc-the" hidden></section>';
  const cv=dlg.querySelector('canvas'),ac=new AbortController,on=(e,t,f,x)=>e.addEventListener(t,f,{signal:ac.signal,...x});
  D={dlg,cv,g:cv.getContext('2d'),ac,noi,tay:new Set,phim:false,pha:'',t:0,T:0,luc:0,bot:[],vong:[],raf:0,last:0,nen:null,khoa:'',nguoi:[],px:.5,can:canDang(),q:s=>dlg.querySelector(s)};
  D.q('.cc-can').textContent=D.can.n;
  on(cv,'pointerdown',e=>{if(e.button)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch{}cv.focus({preventScroll:true});const a=giu();D.tay.add(e.pointerId);if(!a)an()});
  const nha=e=>{if(D?.tay.delete(e.pointerId)&&!giu())tha()};on(cv,'pointerup',nha);on(cv,'pointercancel',nha);on(cv,'lostpointercapture',nha);on(dlg,'contextmenu',e=>e.preventDefault());
  on(dlg,'click',e=>{const b=e.target.closest('[data-cc]');if(!b)return;const k=b.dataset.cc;if(k==='ve')dong();else if(k==='tiep'){if(D.t>.35)sang()}else if(k==='lac')lac();else if(k==='moi')doiMoi()});
  on(dlg,'keydown',e=>{if(e.key!==' '&&e.key!=='Enter')return;if(D.pha==='kq'||e.target.closest('[data-cc=ve],[data-cc=moi]'))return;e.preventDefault();if(e.repeat)return;if(D.pha==='cho')return lac();const a=giu();D.phim=true;if(!a)an()});
  on(dlg,'keyup',e=>{if(e.key!==' '&&e.key!=='Enter'||!D.phim)return;e.preventDefault();D.phim=false;if(!giu())tha()});
  on(dlg,'cancel',e=>{e.preventDefault();dong()});on(dlg,'close',()=>dong());
  on(window,'resize',coMan);on(window,'blur',buong);on(document,'visibilitychange',()=>{if(document.hidden)nghi();else chay()});
  document.body.append(dlg);dlg.showModal();cv.focus({preventScroll:true});coMan();nguoi();sang();if(!document.hidden)chay();return true}
 function dong(){if(!D)return;const d=D;D=null;cancelAnimationFrame(d.raf);d.ac.abort();if(d.dlg.open)d.dlg.close();d.dlg.remove();o.thoat?.()}
 function chay(){if(!D||D.raf)return;D.last=performance.now();D.raf=requestAnimationFrame(khung)}
 function nghi(){if(!D)return;cancelAnimationFrame(D.raf);D.raf=0;buong();if(D.pha==='keo'){D.doi=true;chu('Bấm để kéo tiếp')}}
 const giu=()=>!!D&&(D.phim||D.tay.size>0);
 /** Mất tiêu điểm: coi như thả tay, nhưng không quăng hộ. */
 function buong(){if(!D)return;D.tay.clear();D.phim=false;if(D.pha==='lay')sang()}

 /* ---------- Các bước ---------- */
 const chu=s=>{const e=D.q('.cc-chu');if(e.textContent!==s)e.textContent=s};
 function to(s,k=''){const e=D.q('.cc-to');e.className='cc-to '+k;e.innerHTML=s?`<b>${s}</b>`:''}
 function doiPha(k){D.pha=k;D.t=0;D.dlg.dataset.pha=k;veMoi()}
 /** Nút mồi ở góc trên: hình và số còn lại, chỉ đổi được lúc chưa quăng. */
 function veMoi(){const m=o.moi?.(),b=D.q('.cc-moi');if(!m)return;const i=D.pha==='san'||D.pha==='lay'?m.chon:D.moi??m.chon,n=m.con(i),k=i+'|'+n;b.hidden=false;b.classList.toggle('mo',D.pha!=='san');if(b.dataset.k!==k){b.dataset.k=k;b.innerHTML=m.hinh(i)+(i<0?'<span>Mồi</span>':`<b>${n}</b>`);b.setAttribute('aria-label',i<0?'Không mồi. Bấm để đổi mồi':`Đang gắn ${m.ten(i)}, còn ${n}. Bấm để đổi mồi`)}}
 function doiMoi(){const m=o.moi?.();if(!m||D.pha!=='san')return;const c=m.ke();sfx(c?'pat':'no');chu(!c?'Chưa có mồi. Mua ở Bác Vảy, mục Mồi câu':m.chon<0?'Câu không mồi':`Gắn ${m.ten(m.chon).toLowerCase()}, còn ${m.con(m.chon)}`);veMoi();D.cv.focus({preventScroll:true})}
 function sang(){D.can=canDang();D.q('.cc-can').textContent=D.can.n;D.ca=D.k=null;D.luc=0;D.q('.cc-the').hidden=true;D.q('.cc-lac').hidden=true;doiPha('san');to('');chu(D.het?`Hết ${D.het.toLowerCase()} rồi, giờ câu không mồi`:moi()?cham()?'Bước 1: giữ tay trên màn hình để lấy lực':'Bước 1: giữ chuột hoặc phím cách để lấy lực':'Giữ để lấy lực');D.het='';D.cv.focus({preventScroll:true})}
 function an(){const p=D.pha;if(p==='san'){doiPha('lay');to('');sfx('grab');chu(moi()?'Thanh lực gần đầy thì thả tay':'Gần đầy thì thả')}else if(p==='keo'&&D.doi){D.doi=false;chu(moi()?'Giữ cá trong thanh xanh cho tới khi vạch vàng đầy':'')}else if(p==='song'&&D.t>.5)sang()}
 function tha(){if(D.pha==='lay')quang()}
 function quang(){const l=D.luc;doiPha('nem');D.px=.5+(Math.random()-.5)*.22;D.tot=l>=.9;to(D.tot?'Tuyệt!':l>.65?'Xa đấy!':'',D.tot?'tuyet':'');chu(D.tot?'Quăng hết lực, dễ gặp cá hiếm hơn':'');sfx('pat')}
 function toiNuoc(){D.moi=o.moi?.()?.chon??-1;doiPha('cho');const p=phao();toe(p.x,p.y,10);sfx('splash');const c=D.can;D.han=D.tong=giayCho(c.nhanh,D.luc);D.lacN=0;D.nut=.7;to('');chu(moi()?'Bước 2: nút Lắc hiện ở đâu thì bấm ngay ở đó, cá sẽ cắn sớm':'Bấm Lắc cho cá cắn sớm');
  D.ca=LUAT.quay({can:Math.max(0,LUAT.CAN.indexOf(D.can)),luc:D.luc,gio:G.S.t,be:false,hut:o.moi?.()?.hut(D.moi)||1,R:Math.random})}
 /** Nút Lắc nhảy quanh chỗ cũ, không chui dưới thanh trên và mép màn hình. */
 function hienLac(){const b=D.q('.cc-lac'),r=b.offsetWidth/2||46,x0=r+14,x1=D.W-r-14,y0=(D.thap?76:146)+r,y1=D.H-(D.thap?20:70)-r,cu=D.lacO||[D.W/2,D.H*.5];b.hidden=false;let x,y,n=0;do{x=tron(x0,x1,Math.random());y=tron(y0,y1,Math.random());n++}while(n<20&&(Math.hypot(x-cu[0],y-cu[1])<r*1.6||Math.hypot(x-cu[0],y-cu[1])>Math.max(240,D.W*.38)));D.lacO=[x,y];b.style.left=x+'px';b.style.top=y+'px';D.nutCo=2.3;b.classList.remove('hien');void b.offsetWidth;b.classList.add('hien')}
 function lac(){const b=D?.q('.cc-lac');if(!D||D.pha!=='cho'||b.hidden)return;b.hidden=true;D.vong.push({x:D.lacO[0],y:D.lacO[1],t:0});D.lacN++;D.han-=D.tong*.17;D.nut=.16;D.rung=.3;sfx('pat');D.cv.focus({preventScroll:true})}
 function canCau(){const m=o.moi?.();if(m&&D.moi>=0){m.an(D.moi);if(!m.con(D.moi))D.het=m.ten(D.moi)}doiPha('can');D.q('.cc-lac').hidden=true;D.rung=.6;const p=phao();toe(p.x,p.y,16);sfx('splash');to('Cá cắn rồi!','can');chu('')}
 /** Ba con đầu nương tay nhiều, sổng liền mấy con thì nới dần. */
 const nhe=()=>{const s=G.S.cauca;return Math.max(s.lan<1?1:s.lan<3?.6:0,Math.min(.75,s.truot*.25))};
 function vaoKeo(){doiPha('keo');to('');D.k=taoKeo({luc:loai(D.ca).luc,rong:D.can.thanh,tang:D.can.keo,nhe:nhe()});D.doi=moi();chu(D.doi?`Bước 3: giữ thì thanh xanh chạy sang phải, thả thì trôi về trái. ${cham()?'Chạm':'Bấm'} để bắt đầu`:'Giữ: sang phải. Thả: sang trái')}
 function batDuoc(){doiPha('len');const s=G.S.cauca;D.hoan=D.k.hoan;const c=G.S.ca?.so?.[D.ca.id];D.la=!(c?.n>0);D.kl=!D.la&&D.ca.kg>(c.max||0);s.lan++;s.truot=0;s.hd++;const p=phao();toe(p.x,p.y,24);sfx('splash');to(D.hoan?'Hoàn hảo!':'Bắt được rồi!','tuyet');chu('');o.xong?.(D.ca,D.hoan)}
 function song(){doiPha('song');G.S.cauca.truot++;sfx('no');const p=phao();toe(p.x,p.y,8);to('Cá sổng mất rồi');chu('Không sao, quăng lại nhé')}
 function the(){doiPha('kq');to('');chu('');const c=D.ca,L=loai(c),e=D.q('.cc-the'),mau=c.mau||[],chip=(s,k)=>`<i class="cc-${k}">${s}</i>`;
  e.style.setProperty('--b',MAUBAC[L.b]);e.dataset.b=L.b;e.innerHTML=`<div class="cc-hinh"><canvas aria-hidden="true"></canvas>${D.hoan?'<em>Hoàn hảo</em>':''}</div><div class="cc-tin"><small>${LUAT.TENBAC[L.b]}${D.la?' · Loài mới!':D.kl?' · Kỷ lục mới!':''}</small><h3>${L.n}</h3><p class="cc-chip">${chip(LUAT.TENCO[c.co]||'Cỡ vừa','co')}${mau.map(m=>chip(LUAT.TENMAU[m]||m,m)).join('')}</p><p class="cc-so"><span>${so(c.kg)} kg</span><strong>${G.ic?.('coin')||''}${so(LUAT.gia(c))} xu</strong></p></div><div class="acts"><button type="button" class="buy big" data-cc="tiep">Câu tiếp</button><button type="button" class="buy big alt" data-cc="ve">Về</button></div>`;
  e.hidden=false;const v=e.querySelector('canvas'),w=v.clientWidth,h=v.clientHeight;D.anh={v,g:v.getContext('2d'),w,h};v.width=w*D.d;v.height=h*D.d;sfx('up');e.querySelector('[data-cc=tiep]').focus({preventScroll:true})}

 function buoc(dt){D.t+=dt;D.T+=dt;D.rung=Math.max(0,(D.rung||0)-dt);const p=D.pha;
  if(p==='lay')D.luc=lucQuang(D.t);
  else if(p==='nem'){if(D.t>.95)toiNuoc()}
  else if(p==='cho'){D.han-=dt;if(!D.q('.cc-lac').hidden){if((D.nutCo-=dt)<=0)hienLac()}else if((D.nut-=dt)<=0&&D.han>.5)hienLac();if(D.han<=0&&D.t>1)canCau()}
  else if(p==='can'){if(D.t>.75)vaoKeo()}
  else if(p==='keo'){if(!D.doi){buocKeo(D.k,giu(),dt);if(D.t-(D.toeT||0)>.35||D.t<(D.toeT||0)){D.toeT=D.t;const q=phao();toe(q.x,q.y,3)}if(D.k.xong>0)batDuoc();else if(D.k.xong<0)song()}}
  else if(p==='len'){if(D.t>1.15)the()}
  else if(p==='song'){if(D.t>1.9)sang()}
  for(const b of D.bot){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=420*dt}D.bot=D.bot.filter(b=>b.t<b.l);for(const v of D.vong)v.t+=dt;D.vong=D.vong.filter(v=>v.t<.45)}
 function khung(n){if(!D)return;D.raf=requestAnimationFrame(khung);const dt=Math.min(.1,Math.max(0,(n-D.last)/1000));D.last=n;if(D.dlg.clientWidth!==D.W||D.dlg.clientHeight!==D.H)coMan();buoc(dt);if(D)ve()}
 function toe(x,y,n){if(calm)n=Math.ceil(n/3);const s=D.co;for(let i=0;i<n;i++){const a=Math.random()*TAU;D.bot.push({x,y,vx:Math.cos(a)*70*s,vy:(-70-Math.random()*130)*s,r:(2+Math.random()*3)*s,t:0,l:.5+Math.random()*.4})}}

 /* ---------- Cảnh ---------- */
 function coMan(){if(!D)return;const W=D.dlg.clientWidth,H=D.dlg.clientHeight,d=Math.min(W*H>1.2e6?1.5:2,devicePixelRatio||1);D.cv.width=W*d;D.cv.height=H*d;const thap=H<480,doc=H>W;Object.assign(D,{W,H,d,thap,doc,khoa:''});
  D.cao=thap?H*.44:Math.min(H*.3,doc?W*.62:300);D.co=kep(D.cao/230,.6,1.3);D.bx=doc?W*.4:W*.36;D.by=H-(thap?58:doc?122:96);D.tr=thap?H*.3:H*.34;
  const b=D.q('.cc-lac');if(!b.hidden)hienLac()}
 /** Người chơi nhìn từ sau lưng, ba dáng tay phải: cầm cần, kéo căng, vung ra sau. */
 function nguoi(){const l={...(G.S.nv?.l||GOC),cam:'khong'},d=D;[72,92,128].forEach((g,i)=>{const im=new Image;im.onload=()=>{d.nguoi[i]=im};im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="940" viewBox="-30 -70 380 470"><style>.tay{transform-origin:134px 238px}.tay:not(.b){transform:rotate(${g}deg)}</style>${veNguoi(l,false,true)}</svg>`)})}
 const dang=()=>D.pha==='lay'?2:D.pha==='keo'||D.pha==='can'||D.pha==='len'?1:0;
 const nhun=()=>calm?0:Math.sin(D.T*1.7)*1.5;
 function tayO(){const g=[72,92,128][dang()]*Math.PI/180,x=-22*Math.cos(g)-49*Math.sin(g),y=-22*Math.sin(g)+49*Math.cos(g),s=D.cao/330;return{x:D.bx+(160-(134+x))*s,y:D.by-(376-(238+y))*s}}
 /** Chỗ cái phao (hoặc con cá đang kéo). */
 function phao(){const l=D.luc,p=D.pha,xa=tron(D.by-D.cao*(D.thap?.3:.55),D.tr+(D.H*.035),em(l)*.86+.04);let x=tron(D.bx,D.W*D.px+D.W*.1,.75),y=Math.min(xa,D.by-D.cao*.25);
  if(p==='keo'&&D.k){const u=D.k.tien;x+=(D.k.ca-.5)*D.W*.42;y=tron(y,Math.min(D.by-D.cao*.34,D.H*.62),Math.max(0,u-.34)*.8)}
  if(p==='len'&&D.k)y=tron(y,Math.min(D.by-D.cao*.34,D.H*.62),.5);
  return{x,y,s:tron(.62,1,kep((y-D.tr)/(D.by-D.tr),0,1))*D.co}}
 function veNen(){const n=Math.round((G.night?.()||0)*24)/24,k=[D.W,D.H,n].join();if(D.khoa===k)return;D.khoa=k;D.n=n;const c=D.nen=document.createElement('canvas');c.width=D.W*D.d;c.height=D.H*D.d;const g=c.getContext('2d'),{W,H,tr,co}=D;g.scale(D.d,D.d);
  const m=BIEN.day.map((_,i)=>n<.5?pha(BIEN.day[i],BIEN.chieu[i],n*2):pha(BIEN.chieu[i],BIEN.dem[i],n*2-1));D.mau=m;
  let l=g.createLinearGradient(0,0,0,tr);l.addColorStop(0,m[0]);l.addColorStop(1,m[1]);g.fillStyle=l;g.fillRect(0,0,W,tr+1);
  if(n>.5){g.fillStyle='#fff';for(let i=0;i<70;i++){g.globalAlpha=(n-.5)*(.5+(i*37%10)/10);g.beginPath();g.arc((i*173.3)%W,(i*97.7)%(tr*.86),.7+i%3*.5,0,TAU);g.fill()}g.globalAlpha=1}
  const mx=W*(D.doc?.76:.72),my=tron(tr*.42,tr*.8,Math.sin(n*Math.PI))+(D.thap?6:0),mr=(D.thap?20:32)*co;g.fillStyle=n>.6?'#fff6d6':n>.1?'#ffe0a0':'#fff3b8';g.globalAlpha=.25;g.beginPath();g.arc(mx,my,mr*1.7,0,TAU);g.fill();g.globalAlpha=1;g.beginPath();g.arc(mx,my,mr,0,TAU);g.fill();if(n>.6){g.fillStyle='#e8dcae';for(const[a,b,r]of[[-.3,-.2,.2],[.25,.3,.16],[.3,-.35,.11]]){g.beginPath();g.arc(mx+a*mr,my+b*mr,r*mr,0,TAU);g.fill()}}
  /* đảo xa */
  g.fillStyle=pha(pha('#7fb98a','#8a6f95',Math.min(1,n*2)),'#1c3358',Math.max(0,n*2-1));g.beginPath();g.moveTo(-5,tr);g.quadraticCurveTo(W*.09,tr-34*co,W*.2,tr-13*co);g.quadraticCurveTo(W*.28,tr-25*co,W*.37,tr);g.fill();
  l=g.createLinearGradient(0,tr,0,H);l.addColorStop(0,pha(m[1],m[2],.65));l.addColorStop(.25,m[2]);l.addColorStop(1,m[3]);g.fillStyle=l;g.fillRect(0,tr,W,H-tr);
  /* vệt sáng dưới mặt trời, mặt trăng */
  g.fillStyle='#fff6d0';for(let i=0;i<16;i++){const u=i/16,y=tr+4+(H-tr)*u*u*.7,w=mr*(.8+u*2.2)*(i%2?.7:1);g.globalAlpha=.34*(1-u);g.beginPath();g.ellipse(mx+(i%3-1)*6,y,w,1.2+u*3,0,0,TAU);g.fill()}g.globalAlpha=1}
 function veBen(g){const{W,H,bx,by,co}=D,n=D.n||0,q=D.cao*.5,w1=D.cao*.42,w2=w1*1.5,y0=by-D.cao*.05,c=s=>pha(s,'#1b2348',n*.55);
  g.fillStyle='#0a2c4a33';g.beginPath();g.ellipse(bx,y0+8,w1*1.25,q*.12,0,0,TAU);g.fill();
  for(const s of[-1,1]){const x=bx+s*w1*.94,r=w1*.1;g.fillStyle=c('#7a4a28');g.strokeStyle=c('#55301a');g.lineWidth=2.5*co;g.beginPath();g.roundRect(x-r,y0-D.cao*.13,r*2,D.cao*.3,r*.5);g.fill();g.stroke();g.fillStyle=c('#b88452');g.beginPath();g.ellipse(x,y0-D.cao*.13,r,r*.4,0,0,TAU);g.fill();g.stroke()}
  const e=kep((H-y0)/D.cao,.2,1),wd=tron(w1,w2,e);g.fillStyle=c('#c08a55');g.strokeStyle=c('#6b4022');g.lineWidth=3*co;g.lineJoin='round';g.beginPath();g.moveTo(bx-w1,y0);g.lineTo(bx+w1,y0);g.lineTo(bx+wd,H+6);g.lineTo(bx-wd,H+6);g.closePath();g.fill();g.stroke();
  g.strokeStyle=c('#8d5b33');g.lineWidth=2*co;for(let i=1,y=y0;i<14;i++){y+=D.cao*.07*(1+i*.13);if(y>H)break;const u=(y-y0)/(H+6-y0),w=tron(w1,wd,u);g.beginPath();g.moveTo(bx-w,y);g.lineTo(bx+w,y);g.stroke();const z=(i*.37%1-.5)*w*1.5;g.beginPath();g.moveTo(bx+z,y);g.lineTo(bx+z*1.03,y-D.cao*.05);g.stroke()}
  /* xô đựng cá */
  const xx=bx-w1*.62,yy=y0+D.cao*.1,r=D.cao*.075;g.fillStyle=c('#5aa7c9');g.strokeStyle=c('#24526b');g.lineWidth=2.5*co;g.beginPath();g.moveTo(xx-r,yy-r*1.7);g.lineTo(xx+r,yy-r*1.7);g.lineTo(xx+r*.8,yy);g.lineTo(xx-r*.8,yy);g.closePath();g.fill();g.stroke();g.fillStyle=c('#a9dcee');g.beginPath();g.ellipse(xx,yy-r*1.7,r,r*.32,0,0,TAU);g.fill();g.stroke()}
 function ve(){const{g,W,H,d,co,tr}=D,T=calm?0:D.T;veNen();g.setTransform(1,0,0,1,0,0);g.drawImage(D.nen,0,0);g.setTransform(d,0,0,d,0,0);
  /* mây trôi, sóng lăn tăn */
  g.fillStyle='#fff';g.globalAlpha=.85-.6*D.n;for(let i=0;i<3;i++){const x=((i*W*.41+T*(4+i*2))%(W+180))-90,y=tr*(.3+i*.17),s=co*(.8+i*.15);g.beginPath();for(const[a,b,r]of[[0,0,15],[17,-7,19],[37,0,14],[18,5,17]]){g.moveTo(x+(a+r)*s,y+b*s);g.arc(x+a*s,y+b*s,r*s,0,TAU)}g.fill()}
  g.globalAlpha=1;g.strokeStyle='#fff';g.lineCap='round';for(let i=0;i<34;i++){const u=((i*.618)%1)**1.6,y=tr+6+(H-tr)*u,s=.4+u*1.5,x=((i*211.7+Math.sin(T*.6+i)*14*s+T*3*(i%2?1:-1))%(W+80)+W+80)%(W+80)-40,l=13*s;g.globalAlpha=(.14+.16*Math.sin(T*1.3+i*2)**2)*(1-.4*D.n);g.lineWidth=1.1+s*.8;g.beginPath();g.moveTo(x-l,y);g.quadraticCurveTo(x-l/2,y-3*s,x,y);g.quadraticCurveTo(x+l/2,y-3*s,x+l,y);g.stroke()}g.globalAlpha=1;
  const p=phao(),P=D.pha,nuoc=['cho','can','keo'].includes(P);
  if(P==='cho'&&D.ca){const u=1-kep(D.han/D.tong,0,1),a=T*.7+1,r=tron(120,16,u)*p.s;bong(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r*.35+10*p.s,tron(46,62,u)*p.s,-Math.sin(a)<0?-1:1,.1+u*.3)}
  if(P==='keo')bong(p.x,p.y+11*p.s,92*p.s,D.k.cv<0?-1:1,.42);
  if(nuoc){g.strokeStyle='#fff';for(let i=0;i<3;i++){const u=(D.T*(P==='cho'?.45:1.1)+i/3)%1;g.globalAlpha=.55*(1-u);g.lineWidth=2*p.s;g.beginPath();g.ellipse(p.x,p.y,(6+u*(P==='cho'?22:36))*p.s,(2+u*(P==='cho'?7:12))*p.s,0,0,TAU);g.stroke()}g.globalAlpha=1}
  veBen(g);
  /* người, cần, dây */
  const s=D.cao/330,im=D.nguoi[dang()]||D.nguoi[0],h=tayO(),L=D.cao*.98,rg=calm||P!=='keo'?0:Math.sin(D.T*31)*1.6;let ng=[.34,-.94];if(P==='lay')ng=[.72,-.66];if(P==='nem'){const u=kep(D.t/.22,0,1);ng=[tron(.72,-.02,u),tron(-.66,-.8,u)];if(D.t>.5){const v=kep((D.t-.5)/.4,0,1);ng=[tron(-.02,.34,v),tron(-.8,-.94,v)]}}
  let dx=h.x+ng[0]*L,dy=Math.max(h.y+ng[1]*L,D.thap?16:0);const cang=P==='keo'||P==='can'?1:P==='len'?.6:0;if(cang){dx+=(kep(p.x,h.x-L*.5,h.x+L)-dx)*.35*cang+rg;dy+=L*.2*cang}
  let bx=p.x,by=p.y-(P==='cho'&&!calm?Math.sin(D.T*2.4)*1.6:0)+(P==='can'?5:0)-(D.rung>0&&P==='cho'?Math.sin(D.rung*60)*2:0);
  if(P==='san'||P==='lay'){bx=dx+(calm?0:Math.sin(D.T*2)*3);by=dy+L*.24}
  if(P==='nem'){const u=kep((D.t-.12)/.8,0,1),e=u;bx=tron(dx,p.x,e);by=tron(dy,p.y,e)-Math.sin(u*Math.PI)*H*.16}
  if(P==='len'){const u=em(kep(D.t/.85,0,1));bx=tron(p.x,D.W*.5,u);by=tron(p.y,H*.44,u)-Math.sin(u*Math.PI)*H*.14}
  if(P!=='song'&&P!=='kq'){g.strokeStyle='#ffffffd9';g.lineWidth=1.5;g.beginPath();g.moveTo(dx,dy);const ch=cang?.04:.2;g.quadraticCurveTo((dx+bx)/2,(dy+by)/2+Math.abs(bx-dx)*ch+(P==='cho'?18*co:0),bx,by-4*p.s);g.stroke()}
  if(P==='len'&&D.ca){const w=W<500?150:190;veCa(g,D.ca,{x:bx,y:by,w:w*COCO[D.ca.co||'vua']*kep(.4+D.t,0,1),t:D.T})}else if(P!=='keo'&&P!=='song'&&P!=='kq')quaPhao(bx,by,P==='san'||P==='lay'?D.co*.8:p.s*1.25,nuoc);
  const cc=kep(LUAT.CAN.indexOf(D.can),0,4),vc=['#d9b45a','#f0603f','#3f8df0','#ffc928','#c39bff'][cc],mx=(h.x+dx)/2-(dx-h.x)*.06,my=(h.y+dy)/2-L*(.02+.12*cang);
  if(im)g.drawImage(im,D.bx-190*s,D.by-446*s+nhun()*.4,380*s,470*s);
  const duong=()=>{g.beginPath();g.moveTo(h.x-(mx-h.x)*.22,h.y-(my-h.y)*.22);g.lineTo(h.x,h.y);g.quadraticCurveTo(mx,my,dx,dy)};g.strokeStyle='#2b1a10';g.lineWidth=7*co;duong();g.stroke();g.strokeStyle=vc;g.lineWidth=3.8*co;duong();g.stroke();g.strokeStyle='#ffffff99';g.lineWidth=1.2*co;duong();g.stroke();g.strokeStyle='#2b1a10';g.lineWidth=10*co;g.beginPath();g.moveTo(h.x-(mx-h.x)*.22,h.y-(my-h.y)*.22);g.lineTo(h.x+(mx-h.x)*.1,h.y+(my-h.y)*.1);g.stroke();g.strokeStyle=['#fff1cf','#d99a5b','#7487b0','#b0313f','#6f5be0'][cc];g.lineWidth=6.4*co;g.stroke();
  g.fillStyle=G.S.nv?.l?.da||GOC.da;g.strokeStyle='#2b1f33';g.lineWidth=2.8*co;g.beginPath();g.arc(h.x,h.y,9.5*s,0,TAU);g.fill();g.stroke();
  g.fillStyle='#e9e2d2';g.strokeStyle='#2b1a10';g.lineWidth=2.4*co;g.beginPath();g.arc(h.x+(mx-h.x)*.24+2*co,h.y+(my-h.y)*.24+4*co,6.5*co,0,TAU);g.fill();g.stroke();
  for(const b of D.bot){g.globalAlpha=1-b.t/b.l;g.fillStyle='#fff';g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill()}g.globalAlpha=1;
  if(P==='lay')veLuc();if(P==='keo')veKeo();
  for(const v of D.vong){const u=v.t/.45;g.globalAlpha=1-u;g.strokeStyle='#ffd23f';g.lineWidth=7*(1-u)+1;g.beginPath();g.arc(v.x,v.y,44+u*44,0,TAU);g.stroke()}g.globalAlpha=1;
  if(P==='kq'&&D.anh)veAnh()}
 function bong(x,y,w,q,a){const g=D.g;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(q,.55);g.fillStyle='#072744';g.beginPath();g.ellipse(0,0,w*.42,w*.2,0,0,TAU);g.fill();const v=calm?0:Math.sin(D.T*9)*w*.05;g.beginPath();g.moveTo(-w*.32,0);g.quadraticCurveTo(-w*.5,-w*.08+v,-w*.62,-w*.2+v);g.quadraticCurveTo(-w*.54,v,-w*.62,w*.2+v);g.quadraticCurveTo(-w*.5,w*.08+v,-w*.32,0);g.fill();g.restore()}
 function quaPhao(x,y,s,n){const g=D.g;g.save();g.translate(x,y);g.scale(s,s);g.lineWidth=2;g.strokeStyle='#5b1720';if(n){g.beginPath();g.rect(-20,-30,40,33);g.clip()}g.fillStyle='#fff';g.beginPath();g.arc(0,0,8,0,TAU);g.fill();g.fillStyle='#ee3f55';g.beginPath();g.arc(0,0,8,Math.PI,0);g.closePath();g.fill();g.beginPath();g.arc(0,0,8,0,TAU);g.stroke();g.beginPath();g.moveTo(0,-8);g.lineTo(0,-15);g.stroke();g.restore()}
 const hop=(x,y,w,h,r,f)=>{const g=D.g;g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
 /** Thanh lực dựng đứng cạnh người. */
 function veLuc(){const g=D.g,h=Math.min(D.cao*.86,210),w=26,x=Math.max(16,D.bx-D.cao*.42-w),y=D.by-D.cao*.12-h,l=D.luc,n=h-10;hop(x-4,y-4,w+8,h+8,17,'#fff');hop(x,y,w,h,13,'#14381f');hop(x+5,y+5,w-10,n*.1+4,8,'#ffc93c88');const c=l>=.9?'#ffc93c':l>.65?'#7ee06b':l>.35?'#4fb7e8':'#b8d3dd';const k=Math.max(16,n*l);hop(x+5,y+5+n-k,w-10,k,8,c)}
 /** Thanh kéo cá: thanh xanh của mình, con cá, vạch tiến độ. */
 function veKeo(){const g=D.g,k=D.k,w=Math.min(D.W-28,640),h=D.thap?40:50,x=(D.W-w)/2,y=D.H-(D.thap?16:34)-h,t=k.trong,b=k.w*w;
  hop(x-6,y-(D.thap?20:26),w+12,h+(D.thap?26:32),20,'#fff');hop(x,y-(D.thap?14:18),w,D.thap?9:12,6,'#dbe5d3');hop(x,y-(D.thap?14:18),Math.max(12,w*k.tien),D.thap?9:12,6,k.tien<.18?'#e0344f':'#ffc021');
  g.save();g.beginPath();g.roundRect(x,y,w,h,14);g.clip();g.fillStyle='#123f5c';g.fillRect(x,y,w,h);g.fillStyle='#ffffff14';for(let i=1;i<10;i++)g.fillRect(x+w*i/10-1,y,2,h);
  hop(x+k.x*w-b/2,y+3,b,h-6,12,t?'#6fdc5f':'#dfe9e4');g.strokeStyle=t?'#2d8a2c':'#8fa39a';g.lineWidth=3;g.stroke();
  if(giu()){g.fillStyle='#14381f55';const mx=x+k.x*w+b/2-13;g.beginPath();g.moveTo(mx-5,y+h/2-7);g.lineTo(mx+4,y+h/2);g.lineTo(mx-5,y+h/2+7);g.fill()}
  g.restore();const f=k.cv<-.02?-1:k.cv>.02?1:D.mat||1;D.mat=f;g.save();g.translate(x+k.ca*w,y+h/2+(calm?0:Math.sin(D.T*8)*1.5));g.scale(f,1);g.fillStyle='#ffffffe8';g.strokeStyle='#14381f';g.lineWidth=2.5;g.beginPath();g.ellipse(0,0,h*.52,h*.4,0,0,TAU);g.fill();g.stroke();
  /* chưa bắt được thì chỉ thấy bóng, để dành bất ngờ */
  veCa(g,{...D.ca,mau:[]},{x:0,y:0,w:h*.8,t:D.T,bong:true});g.restore()}
 function veAnh(){const{v,g,w,h}=D.anh,c=D.ca;g.setTransform(D.d,0,0,D.d,0,0);g.clearRect(0,0,w,h);const b=loai(c).b;if(b!=='common'||c.mau?.length){g.save();g.translate(w/2,h/2);if(!calm)g.rotate(D.T*.15);g.fillStyle='#ffffff66';for(let i=0;i<12;i++){g.rotate(TAU/12);g.beginPath();g.moveTo(0,0);g.lineTo(-w*.09,-w);g.lineTo(w*.09,-w);g.fill()}g.restore()}
  veCa(g,c,{x:w/2,y:h/2+(calm?0:Math.sin(D.T*2)*3),w:Math.min(w*.9,h)*COCO[c.co||'vua'],t:D.T})}
 return{mo,dong,get on(){return!!D},tick(){},/* để thử */get _d(){return D},_buoc:buoc,_ve:ve}}

