// NHÂN VẬT CỦA NGƯỜI CHƠI: bảng tạo nhân vật và nhân vật đi lại trong các khu ngoài trời. Hình vẽ ở nv-hinh.js.
// Lưu ở S.nv: {l bộ đang mặc (null là chưa tạo), co các món đã mua, bo tối đa 4 bộ cất sẵn, hoi đã mời tạo một lần}
// Chỗ đang đứng lưu ở S.nv.p. Đi: chuột phải (giữ thì đi theo), trên điện thoại thì chạm chỗ trống. Các bé không chạy theo, vẫn chia nhau làm việc riêng.
import {ve,TAB,GOC,COMBO,Y,NAM,NU,GIA,MATK,KHO,tenMon,laCombo,mocCombo,boCombo,datMon,doc,doiDang} from './nv-hinh.js?v=1226154955';
export const CO=.42; // cỡ nhân vật trong thế giới: hình gốc cao chừng 320, các bé cao chừng 105
export function fixNv(S){const n=S.nv=S.nv&&typeof S.nv==='object'?S.nv:{};n.l=n.l?doc(n.l):null;n.co=Array.isArray(n.co)?n.co.filter(g=>GIA[g]):[];n.bo=Array.isArray(n.bo)?n.bo.filter(Boolean).slice(0,4).map(doc):[]}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,so=n=>n.toLocaleString('vi-VN'),R=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const NEN='<svg id="nv-nen" viewBox="0 0 800 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="640" cy="150" r="52" fill="#fff3b8"/><g fill="#fff" opacity=".9"><path d="M80 260q10-44 56-34 20-40 62-16 48-6 44 50z"/><path d="M520 330q8-32 42-26 18-30 50-10 36-2 32 36z"/></g><path d="M0 560Q200 450 420 540T800 500V900H0Z" fill="#9ccf73"/><path d="M0 640Q260 570 800 640V900H0Z" fill="#7fbd5a"/><g transform="translate(560 470)"><path d="M0 70V20L50-22 100 20V70Z" fill="#fff1d8"/><path d="M-12 24 50-32 112 24 100 34 50-10 0 34Z" fill="#d9573f"/><path d="M38 70V36h24v34z" fill="#9a6238"/></g><g fill="#5fa040"><path d="M60 720l8-22 6 22zM700 690l8-22 6 22zM190 850l8-24 7 24zM620 840l8-24 7 24z"/></g></svg>';

/** X: {S(), TG thế giới, duoc() đang ở ngoài trời, tip, sfx, save, ui, xu hình đồng xu, ring(x,y), nhat(x,y), look(fx,fy), noi(x,y,chữ), bong(x,y), suong() bấm vào vùng sương mù} */
export function createNv(X){
 const N=()=>X.S()?.nv;
 /* ---------- Hình từng dáng, vẽ sẵn ra canvas rồi giữ lại ---------- */
 const BW=380,BH=470,OX=190,OY=446;let khoa='',kho={},cho=[];
 const BUOC=[[0,0,-6,22],[-13,0,8,8],[0,0,22,-6],[0,-13,8,8]];
 function css(k){const d=k[0],n=k.slice(1);let r='.tay{transform-origin:134px 238px}.mat{transform-origin:160px 170px}.mt,.nguoi{transform-origin:160px 170px}';
  if(d==='L'||d==='R')r+=`.mt{transform:translateX(${d==='L'?-11:11}px) scaleX(.95)}.nguoi{transform:scaleX(.95)}`;
  if(n==='b')r+='.mat{transform:scaleY(.08)}';if(/^[1-4]$/.test(n)){const[a,b,c,e]=BUOC[n-1];r+=`.ch{transform:translateY(${a}px)}.ch.b{transform:translateY(${b}px)}.tay{transform:rotate(${c}deg)}.tay.b{transform:rotate(${e}deg)}.sung{transform:rotate(${c/3}deg)}`}
  if(d==='V')r+=`.tay.b{transform:rotate(${n==='0'?80:106}deg)}`;if(d==='J')r+='.tay{transform:rotate(62deg)}.sung{transform:none}';if(d==='W')r+=`.tay{transform:rotate(${n==='0'?-4:16}deg)}.tay.b{transform:rotate(${n==='0'?16:-4}deg)}`;return r}
 function dung(k){const l=N()?.l;if(!l||kho[k]!==undefined)return;kho[k]=null;const kk=khoa,i=new Image;i.onload=()=>{if(kk!==khoa)return;const v=document.createElement('canvas');v.width=BW;v.height=BH;v.getContext('2d').drawImage(i,0,0,BW,BH);kho[k]=v;createImageBitmap(v).then(b=>{if(kk===khoa)kho[k]=b},()=>{})};
  i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${BW}" height="${BH}" viewBox="${160-OX} ${376-OY} ${BW} ${BH}"><style>${css(k)}</style>${ve(l,k[0]==='V',k[0]==='U')}</svg>`)}
 const TRUOC=['D0','Db','R1','R2','R3','R4','L1','L2','L3','L4','D1','D2','D3','D4','U1','U2','U3','U4','R0','L0','U0','W0','W1','V0','V1','J0'];
 /** Bộ đồ đổi thì dựng lại hình; mỗi lượt chỉ dựng một dáng để không khựng. */
 function soat(){const k=JSON.stringify(N()?.l||0);if(k!==khoa){khoa=k;kho={...(kho.D0?{cu:kho.D0}:{})};cho=[...TRUOC]}if(cho.length&&N()?.l)dung(cho.shift())}
 const hinh=k=>{if(kho[k]===undefined)dung(k);return kho[k]||kho.D0||kho.cu};

 /* ---------- Đi lại ---------- */
 let me=null,theo=false,soatS=0,oSuong=false,baoS=-9e9; // oSuong: đang đứng gần sương mù; chỉ báo lúc vừa lại gần
 const T=X.TG,on=()=>!!N()?.l&&X.duoc();
 /** Lấy lại chỗ đứng đã lưu, chưa có thì đứng trước nhà. */
 function dung_(){const p=N().p,q=T.trongGan(...(Array.isArray(p)&&p.every(Number.isFinite)?p:T.noiO('farm').d))||T.noiO('farm').d;me={x:q[0],y:q[1],L:[],dir:'D',st:'idle',at:0,lt:0,line:''}}
 function toi(x,y,xong,cam){if(!on())return false;if(!me)dung_();me.L=T.tim(me.x,me.y,x,y);const e=me.L[me.L.length-1];if(!e)return false;me.xong=xong||null;theo=!!cam;return e}
 /** Đi tới chỗ chạm. giu: đang giữ chuột dắt đi, không hiện vòng. */
 function di(x,y,giu){const p=toi(x,y,null,true);if(!p)return false;if(!giu)X.ring(p[0],p[1]);return true}
 function nhay_(x,y){if(!N()?.l)return;if(!me)dung_();const q=T.trongGan(x,y);if(q){me.x=q[0];me.y=q[1]}me.L=[];me.st='idle';me.dir='D';me.xong=null;N().p=[Math.round(me.x),Math.round(me.y)]}
 /** Vừa trồng, tưới, hái: chạy lại chỗ đó và làm động tác. Việc đã xong ngay, không phải chờ. */
 function lam(x,y){if(!on())return;toi(x+26,y+26,()=>{me.st='lam';me.at=0;me.het=1;me.dir='D'})}
 function trung(x,y){if(!on()||!me)return false;const a=me.x,b=me.y;if(Math.abs(x-a)>30||y>b+8||y<b-CO*330)return false;me.L=[];me.st='vay';me.at=0;me.het=2;me.dir='D';me.line=['Chào các bé!','Hôm nay làm gì nhỉ?','Trời đẹp quá!','Vườn lớn nhanh ghê!'][R()*4|0];me.lt=2.4;X.sfx.pat();return true}
 function tick(dt){soat();tickTrong(dt);if(!on())return;if(!me)dung_();me.at+=dt;if(me.lt>0)me.lt-=dt;
  if(me.L.length){let v=(me.L.length>3?265:225)*dt;if(me.st!=='di'){me.st='di';me.at=0}while(v>0&&me.L.length){const[x,y]=me.L[0],dx=x-me.x,dy=y-me.y,d=Math.hypot(dx,dy);if(d<=v){me.x=x;me.y=y;me.L.shift();v-=d}else{me.x+=dx/d*v;me.y+=dy/d*v;v=0;me.dir=Math.abs(dx)>Math.abs(dy)*.75?(dx<0?'L':'R'):dy<0?'U':'D'}}
   if(!me.L.length){me.st='idle';me.at=0;const f=me.xong;me.xong=null;f?.()}N().p=[Math.round(me.x),Math.round(me.y)];X.nhat(me.x,me.y);if((soatS-=dt)<0){soatS=.3;const g=T.ganSuong(me.x,me.y);if(g&&!oSuong&&performance.now()-baoS>9000){baoS=performance.now();X.suong()}oSuong=g}if(theo)X.look(()=>me.x,()=>me.y)}
  else if((me.st==='vay'||me.st==='lam'||me.st==='nhay')&&(me.het-=dt)<0){me.st='idle';me.at=0}}
 const dangO=s=>{const t=s.at;if(s.st==='di')return s.dir+(1+Math.floor(t/.13)%4);if(s.st==='vay')return'V'+(Math.floor(t/.32)%2);if(s.st==='lam')return'W'+(Math.floor(t/.2)%2);if(s.st==='nhay')return'J0';return s.dir==='D'?(t%4.2>4.05?'Db':'D0'):s.at>2.5?(s.dir='D','D0'):s.dir+'0'};
 /* ---------- Trong các màn hình riêng: quán, chợ, TTTM, tìm kho báu, khu trồng, trong nhà (người dùng yêu cầu 26/12/2026) ----------
    s là một chỗ đứng riêng của từng cảnh: {x,y,L đường đi,dir,st,at,het}. Cảnh nào tự vẽ (khu trồng, nhà) thì giữ s của mình và gọi buocO, veO. */
 const moiO=(x,y)=>({x,y,L:[],dir:'D',st:'idle',at:0,het:0,lt:0,line:''}),CAUV=['Chào các bé!','Mọi người cố lên!','Ở đây vui ghê!'];
 function buocO(s,dt,v){s.at+=dt;if(s.lt>0)s.lt-=dt;if(s.L.length){let q=v*dt;if(s.st!=='di'){s.st='di';s.at=0}while(q>0&&s.L.length){const[x,y]=s.L[0],a=x-s.x,b=y-s.y,d=Math.hypot(a,b);if(d<=q){s.x=x;s.y=y;s.L.shift();q-=d}else{s.x+=a/d*q;s.y+=b/d*q;q=0;s.dir=Math.abs(a)>Math.abs(b)*.75?(a<0?'L':'R'):b<0?'U':'D'}}if(!s.L.length){s.at=0;s.st=s.viec?'lam':'idle';if(s.viec){s.viec=0;s.het=.9;s.dir='D'}}}
  else if(s.st!=='idle'&&(s.het-=dt)<0){s.st='idle';s.at=0}}
 /** Vẽ nhân vật, chân ở (x,y). co: cỡ so với hình gốc. */
 function veO(c,s,co,x=s.x,y=s.y){const h=hinh(dangO(s));if(!h)return;const t=s.at,b=calm?0:s.st==='di'?Math.abs(Math.sin(t/.26*Math.PI))*3:0,k=s.st==='idle'&&!calm?1+Math.sin(t*2.4)*.006:1;c.drawImage(h,x-OX*co,y-OY*co*k-(b-3)*co/CO,BW*co,BH*co*k)}
 const vayO=s=>{s.L=[];s.st='vay';s.at=0;s.het=2;s.dir='D';s.lt=2.4;s.line=CAUV[R()*3|0];X.sfx.pat()};
 let tr=null; // chỗ đứng trong quán, chợ, TTTM, tìm kho báu
 const canh=()=>N()?.l?X.canh?.():null;
 function tickTrong(dt){const c=canh();if(!c)return void(tr=null);if(tr?.k!==c.k){tr={k:c.k,...moiO(...c.cua)};tr.L=[c.toi]}buocO(tr,dt,c.v||230);const[a,b,d,e]=c.khung;if(!tr.L.length){tr.x=cl(tr.x,a,b);tr.y=cl(tr.y,d,e)}}
 /** Tới chỗ vừa chạm. viec: tới nơi thì làm động tác tay. */
 function diTrong(x,y,viec){const c=canh();if(!c||tr?.k!==c.k)return false;const[a,b,d,e]=c.khung;tr.L=[[cl(x,a,b),cl(y,d,e)]];tr.viec=viec?1:0;return true}
 const trungTrong=(x,y)=>{const c=canh();if(!c||tr?.k!==c.k||Math.abs(x-tr.x)>c.co*70||y>tr.y+8||y<tr.y-c.co*330)return false;vayO(tr);return true};
 function drawTrong(c){const q=canh();if(!q||tr?.k!==q.k)return[];return[[tr.y,()=>{X.bong(tr.x,tr.y);veO(c,tr,q.co);if(tr.lt>0)X.noi(tr.x,tr.y-q.co*345,tr.line)}]]}
 const dang=()=>dangO(me);
 function draws(c){if(!on())return drawTrong(c);if(!me)return[];const x=me.x,y0=me.y;return[[y0,()=>{const y=y0-(T.nang?.(x,y0)||0);X.bong(x,y);const h=hinh(dang());if(!h)return;const t=me.at,b=calm?0:me.st==='di'?Math.abs(Math.sin(t/.26*Math.PI))*3:me.st==='nhay'?Math.abs(Math.sin(t*4.5))*26:0,k=me.st==='idle'&&!calm?1+Math.sin(t*2.4)*.006:1;c.drawImage(h,x-OX*CO,y-OY*CO*k-b+3,BW*CO,BH*CO*k);if(me.lt>0)X.noi(x,y-CO*345,me.line)},x-62,y0-150,x+62,y0+8]]}

 /* ---------- Bảng tạo nhân vật ---------- */
 const el=document.createElement('dialog');el.id='nv';el.setAttribute('aria-labelledby','nv-ten');document.body.append(el);const $=i=>document.getElementById('nv-'+i);
 el.innerHTML=`<div id="nv-san">${NEN}<svg id="nv-canh" viewBox="60 20 520 450" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Nhân vật đang tạo"></svg><h2 id="nv-ten">Nhân vật của bạn</h2><div id="nv-cua"><span id="nv-vi"></span></div><div id="nv-duoi"></div></div><div id="nv-bang"><div id="nv-dau"><nav id="nv-tab" aria-label="Nhóm món"></nav><button id="nv-x" aria-label="Đóng, chưa mặc bộ này">×</button></div><div id="nv-mon"></div><div id="nv-mua" hidden></div><div id="nv-luu"><button class="nv-n" id="nv-xong">Xong</button><button class="nv-n phu" id="nv-cat">Cất bộ này</button><span id="nv-o"></span><span id="nv-bao" role="status"></span></div></div>`;
 let L={...GOC},tab=0,lui=[],toi_=[],dg='',cua=null;
 const XU=()=>X.S().coins,co=g=>N().co.includes(g),chua=s=>Object.keys(GIA).filter(g=>{const[k,v]=g.split(':');return s[k]===v&&!co(g)}),gia=c=>c.reduce((a,g)=>a+GIA[g],0),bao=t=>$('bao').textContent=t;
 const nho=(s,v)=>`<svg viewBox="${v}" aria-hidden="true">${ve(s).replace(/class="[^"]*"/g,'')}</svg>`;
 const san=()=>$('canh').innerHTML=`<ellipse cx="320" cy="440" rx="92" ry="13" fill="#3f6b2c" opacity=".3"/><g class="${dg}" transform="translate(160 62)">${ve(L,dg==='vay')}</g>`;
 /** Hình nhỏ của một món: thử món đó lên bộ đang mặc, cất bớt thứ che khuất. */
 const anh=(k,v)=>{const s=k==='dang'?doiDang(L,v):datMon(L,k,v);if(k==='db')s.mu=s.kinh=s.tai='khong';if(['t1','t2','mat','eye','brow'].includes(k))s.mu=s.kinh='khong';if(k==='tai')s.mu='khong';if(k==='tayg'||k==='dh')s.cam='khong';if(k==='ao'&&s.quan==='yem')s.quan='short';if(['ao','quan','bo'].includes(k)){s.cam='khong';if(s.t2==='dai')s.t2='bob'}if((k==='eye'||k==='brow')&&s.t1==='mot')s.t1='vuot';return s};
 const mau=ms=>(ms||[]).map(([c,n,ds])=>`<div class="nv-mau"><span>${n}</span>${ds.map((x,i)=>`<button id="nv-c-${c}-${i}" data-c="${c}" data-v="${x}" style="background:${x}" aria-label="${n} ${i+1}" aria-pressed="${L[c]===x}"></button>`).join('')}<input type="color" id="nv-i-${c}" data-i="${c}" value="${L[c]}" aria-label="${n} tự chọn"></div>`).join('');
 const nhom=([k,t,kh,v,ms])=>{const tb=L.bo!=='khong'&&(k==='ao'||k==='quan'),tm=L.db!=='khong'&&MATK.includes(k),tat=tb||tm;return`<section><h3>${t}</h3>${tat?`<p>${tb?'Đang mặc đồ nguyên bộ. Chọn món ở đây sẽ cởi bộ đó ra.':'Đang dùng mặt đặc biệt. Chọn món ở đây sẽ bỏ mặt đó ra.'}</p>`:''}<div class="nv-ds">${Object.entries(kh).filter(([i])=>X.admin()||!laCombo(k+':'+i)).map(([i,m])=>{const g=k+':'+i;return`<button id="nv-m-${k}-${i}" data-k="${k}" data-v="${i}" aria-pressed="${L[k]===i&&!tat}">${nho(anh(k,i),v)}${m[0]}${GIA[g]?`<b class="nv-gia">${co(g)?'Đã mua':X.xu+so(GIA[g])}</b>`:laCombo(g)?`<b class="nv-gia">Combo ${laCombo(g).ten}</b>`:''}</button>`}).join('')}</div>${mau(ms)}</section>`};
 const goiY=()=>(X.admin()?COMBO:[]).map((c,ci)=>`<section><h3>Combo ${c.ten}</h3><div class="nv-cb"><button id="nv-cb-${ci}" data-cb="${ci}" aria-pressed="${c.mon.every(([k,v])=>L[k]===v)}">${nho(mocCombo(L,c),'-20 0 340 390')}Mặc cả combo</button><div><p>Hoặc lấy lẻ từng món. Bấm lần nữa để bỏ ra.</p><div class="nv-ds">${c.mon.map(([k,v])=>`<button id="nv-cm-${k}" data-le="1" data-k="${k}" data-v="${v}" aria-pressed="${L[k]===v}">${nho(anh(k,v),TAB.flatMap(t=>t[1]).find(x=>x[0]===k)[3])}${KHO[k][v][0]}</button>`).join('')}</div></div></div></section>`).join('')+`<section><h3>Bấm để mặc cả bộ</h3><p>Chọn một nhân vật rồi sửa tiếp ở các mục khác.</p><div class="nv-ds to">${Y.map(([t,y],i)=>`<button id="nv-y-${i}" data-y="${i}" aria-pressed="${JSON.stringify({...GOC,...y})===JSON.stringify(L)}">${nho({...GOC,...y},'0 -50 320 440')}${t}</button>`).join('')}</div></section>`;
 function ds(){const y=$('mon').scrollTop,f=document.activeElement?.id;$('tab').innerHTML=TAB.map(([t],i)=>`<button id="nv-t-${i}" data-t="${i}" aria-pressed="${i===tab}">${t}</button>`).join('');$('mon').innerHTML=TAB[tab][1].map(nhom).join('')+(tab?'':goiY());$('mon').scrollTop=y;nut();if(f?.startsWith('nv-'))document.getElementById(f)?.focus({preventScroll:true})}
 function nut(){const c=chua(L),t=gia(c),x=XU();$('vi').innerHTML=X.xu+`<b>${so(x)}</b>`;$('cat').disabled=$('xong').disabled=c.length>0;$('mua').hidden=!c.length;if(c.length)$('mua').innerHTML=`<p>Đang mặc thử: <b>${c.map(tenMon).join(', ')}</b><br>Giá ${so(t)} xu${t>x?`, còn thiếu ${so(t-x)} xu`:''}</p><button class="nv-n" id="nv-mua-ok"${t>x?' disabled':''}>Mua</button><button class="nv-n" id="nv-mua-bo">Bỏ ra</button>`;
  const f=document.activeElement?.id;$('duoi').innerHTML=[['ngau','Ngẫu nhiên'],['lui','Hoàn tác',!lui.length],['toi','Làm lại',!toi_.length]].map(([k,t,x])=>`<button class="nv-n" id="nv-a-${k}" data-a="${k}"${x?' disabled':''}>${t}</button>`).join('')+[['','Đứng'],['di','Đi'],['vay','Vẫy tay'],['nhay','Nhảy']].map(([k,t])=>`<button class="nv-n" id="nv-d-${k}" data-d="${k}" aria-pressed="${dg===k}">${t}</button>`).join('');if(f?.startsWith('nv-a')||f?.startsWith('nv-d-'))document.getElementById(f)?.focus()}
 const oo=()=>$('o').innerHTML=[0,1,2,3].map(i=>`<button data-o="${i}" aria-label="${N().bo[i]?'Mặc bộ đã cất':'Ô trống'} ${i+1}">${N().bo[i]?nho(N().bo[i],'20 -20 280 280'):'Trống'}</button>`).join('');
 const doi=n=>{lui.push(L);if(lui.length>60)lui.shift();toi_=[];L=n;san();ds()},chon=a=>a[R()*a.length|0];
 function ngau(){const n={...L},nam=L.dang==='nam';for(const[,ns]of TAB)for(const[k,,kh,,ms]of ns){if(k==='dang')continue;if(k==='db'||k==='rau'&&(!nam||R()<.7)){n[k]='khong';continue}const ks=Object.keys(kh).filter(x=>!laCombo(k+':'+x)&&(!GIA[k+':'+x]||co(k+':'+x))&&(nam?!NAM[k]||NAM[k].includes(x):!NU[k]||NU[k].includes(x)));n[k]='khong'in kh&&R()<({bo:.6,mu:.45,tai:.6,duoi:.65,lung:.65,kinh:.75,cam:.5,cheek:nam?.7:.2}[k]??.2)?'khong':chon(ks);for(const[c,,d]of ms||[])n[c]=chon(d)}if(R()<.65)n.h2=n.h1;if(n.tai!=='khong'&&!['no','hoa','khong'].includes(n.mu))n.mu='khong';return n}
 $('mon').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{k,v,c,y,cb,le}=b.dataset;X.sfx.pat();if(cb!==undefined)return X.admin()&&doi(mocCombo(L,COMBO[cb]));if(y!==undefined)return doi({...GOC,...Y[y][1]});if(k==='dang')return v!==L.dang&&doi(doiDang(L,v));if(k)return doi(datMon(L,k,le&&L[k]===v?('khong'in KHO[k]?'khong':GOC[k]):v));if(c)doi({...L,[c]:v,...(c==='h1'&&L.h1===L.h2?{h2:v}:{})})};
 $('mon').addEventListener('change',e=>{const c=e.target.dataset.i,v=e.target.value;if(c)doi({...L,[c]:v,...(c==='h1'&&L.h1===L.h2?{h2:v}:{})})});
 $('tab').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tab=+b.dataset.t;$('mon').scrollTop=0;ds();$('mon').scrollTop=0}};
 $('duoi').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{a,d}=b.dataset;if(d!==undefined){dg=d;san();return nut()}if(a==='ngau')return doi(ngau());const[x,y]=a==='lui'?[lui,toi_]:[toi_,lui];if(x.length){y.push(L);L=x.pop();san();ds()}};
 $('mua').onclick=e=>{const c=chua(L),t=gia(c),S=X.S();if(e.target.id==='nv-mua-ok'&&c.length&&t<=S.coins){S.coins-=t;N().co.push(...c);X.sfx.up();X.save();X.ui();ds();bao('Đã mua '+c.map(tenMon).join(', ')+'.')}else if(e.target.id==='nv-mua-bo'){let n={...L};for(const g of c)n=datMon(n,g.split(':')[0],'khong');doi(n)}};
 $('cat').onclick=()=>{const b=N().bo;if(chua(L).length)return;if(b.length>3){b.shift();bao('Đủ 4 bộ nên bộ cũ nhất đã được thay.')}else bao('Đã cất. Bấm hình để mặc lại.');b.push({...L});X.sfx.coin();X.save();oo()};
 $('o').onclick=e=>{const b=e.target.closest('[data-o]'),x=b&&N().bo[b.dataset.o];if(x)doi({...x})};
 $('xong').onclick=()=>{if(chua(L).length)return;const moi=!N().l;N().l={...L};X.sfx.up();X.save();el.close();soat();if(me){me.L=[];me.st='nhay';me.het=1.3;me.at=0;me.dir='D'}X.ui();X.tip(moi?(matchMedia('(hover:none)').matches?'Nhân vật đã ra sân. Chạm chỗ trống để đi':'Nhân vật đã ra sân. Bấm chuột phải để đi'):'Đã thay đồ')};
 $('x').onclick=()=>el.close();
 function mo(){if(el.open)return;const S=X.S();if(cua!==S){cua=S;L=N().l?{...N().l}:{...GOC};lui=[];toi_=[];tab=0}else if(N().l&&!lui.length)L={...N().l};N().hoi=1;bao('');el.showModal();san();ds();oo();$('mon').scrollTop=0}
 const khoaC=()=>{const n=N();if(!n||X.admin())return;if(n.l)n.l=boCombo(n.l);if(n.bo)n.bo=n.bo.map(boCombo)};
 return{moiO,buocO,veO,vayO,diTrong,trungTrong,get trong(){return tr},tick,draws,di,lam,trung,mo,theo(v){theo=v},/** Không phải Admin thì cởi món combo đang mặc, cả trong bộ cất. */khoa:khoaC,reset(){khoaC();me=tr=null;khoa='';kho={};cua=null;if(el.open)el.close()},get on(){return on()},get co(){return!!N()?.l},nhay:nhay_,get p(){return me?[me.x,me.y]:N()?.p||null},get dangDi(){return!!me?.L.length},get me(){return me&&{...me,p:[me.x,me.y]}},get dang(){return el.open},get hinh(){return kho}}}
