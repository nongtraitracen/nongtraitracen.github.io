// PHÒNG THÍ NGHIỆM: phòng bí mật giấu trong Jukebox. Ghép bản trùng để có bé bậc cao hơn (tới Thần thoại) và nâng sao bằng bản trùng.
// Lưu: S.lab đã tìm ra phòng, S.sao (sao.js), bản trùng ở S.g.dup.
import {h} from './gacha/dom.js?v=1226154955';
import {cardEl,reelEl,spin} from './gacha/open.js?v=1226154955';
import {celebrate} from './gacha/effects.js?v=1226154955';
import {setSoundOn,unlockSound,playReveal} from './gacha/sound.js?v=1226154955';
import {RARITIES,RNAME,byR,nextOf,randomOf} from './gacha/cases.js?v=1226154955';
import {NEED,THUONG,MAXSAO,sao,saoHtml,THE5} from './sao.js?v=1226154955';
/** Mỗi bản bỏ vào cộng bấy nhiêu phần trăm; trượt thì mất hết, lần sau không được cộng thêm gì. */
export const TI={common:20,rare:16,epic:12,legendary:10},NHIEU=5,IT=2;
/** Mã mở phòng chỉ lưu dạng băm, vì kho mã của trang web công khai. */
export const dungMa=s=>{let v=0x811c9dc5;for(const c of 'lab:'+s.trim()){v^=c.charCodeAt(0);v=Math.imul(v,0x01000193)>>>0}return v===MA};
const MA=1404500863;
export function fixLab(S){S.lab??=0;S.sao??={};delete S.ghep}
const DAUX='<svg viewBox="0 0 150 170" aria-hidden="true"><g fill="#ff0f0f"><path d="M118 8c6-3 12 0 14 5 1 4-2 6-5 9C98 52 66 92 44 126c-10 15-18 29-26 40-3 2-4 0-3-3 9-22 24-46 40-69C74 67 96 34 118 8z"/><path d="M30 24c3-5 11-7 15-3 4 3 5 8 7 14 9 29 23 58 41 82 11 14 22 25 35 34 2 2 1 4-2 3-19-4-37-18-51-37C55 91 41 59 30 24z"/></g><g stroke="#fff" stroke-width="1.600" stroke-linecap="round" opacity=".85"><path d="M36 136l12-19M31 146l7-11M52 112l9-13M27 156l4-7M100 128l9 9M108 140l10 8M62 88l6-9"/></g></svg>';
const theX=z=>{const e=h('div',{class:`tcard tcard-${z} the-x`,'aria-label':'Thẻ X đỏ'});e.innerHTML=DAUX;return e},cho=ms=>new Promise(r=>setTimeout(r,ms));
export function createLab(G){
 const d=document.createElement('dialog');d.id='lab';d.setAttribute('aria-label','Phòng thí nghiệm');document.body.append(d);
 let tab='ghep',bac='common',L=[],be=null,raf=0,last=0,at=0,dg='idle',het=0,memo='';
 const S=()=>G.S,dup=id=>S().g.dup[id]||0,ten=id=>G.PETS[id].n,cao=id=>!!NEED[G.PETS[id].r],co=id=>S().g.ever.includes(id);
 const tong=r=>byR(G.PETS,r).reduce((a,i)=>a+dup(i),0),con=id=>dup(id)-L.filter(i=>i===id).length,tile=()=>L.length<IT?0:Math.min(100,L.length*TI[bac]);
 const caoCo=()=>['chibi','secret','mythic'].flatMap(r=>byR(G.PETS,r)).filter(co),can=id=>NEED[G.PETS[id].r][sao(id)-1]||0,duoc=id=>sao(id)<MAXSAO&&dup(id)>=can(id);
 function ghepHtml(){const s=S(),ids=byR(G.PETS,bac).filter(i=>dup(i)>0),t=tile(),sau=nextOf(bac);
  return`<div class="lb-bac" role="tablist">${Object.keys(TI).map(r=>`<button role="tab" data-bac="${r}" aria-selected="${r===bac}" class="rarity-${r}"><span class="rarity-dot"></span>${RNAME[r]}<b>${tong(r)}</b></button>`).join('')}</div>
   <div class="lb-may"><div class="lb-khe">${[...Array(NHIEU)].map((_,i)=>L[i]?`<button data-bo="${i}" style="${G.face(L[i])}" aria-label="Lấy ${ten(L[i])} ra"></button>`:'<span></span>').join('')}</div>
    <div class="lb-ti"><strong class="${t>=100?'chac':''}">${t}%</strong><p>ra một bé <b>${RNAME[sau]}</b> ngẫu nhiên</p></div>
    <div class="lb-nut"><button data-nhanh ${con2()?'':'disabled'}>Chọn giúp</button><button class="lb-di" data-ghep ${t?'':'disabled'}>Ghép</button></div></div>
   <p class="lb-note">Bỏ vào ${IT} tới ${NHIEU} bản, mỗi bản cộng ${TI[bac]}%. ${t>=100?'Đủ 100% nên chắc chắn trúng.':'<b>Quay trượt là mất hết bản đã bỏ vào.</b>'} Bé đang nuôi không bao giờ mất.</p>
   <div class="lb-l">${ids.map(i=>`<button data-them="${i}" ${con(i)>0&&L.length<NHIEU?'':'disabled'}><span class="ac-face" style="${G.face(i)}"></span><b>${ten(i)}</b><small>Còn ${con(i)} bản</small></button>`).join('')||`<p class="lb-trong">Chưa có bản trùng nào bậc ${RNAME[bac]}. Mở hòm ra bé đã có thì bản trùng được giữ lại ở đây.</p>`}</div>`}
 const con2=()=>L.length<NHIEU&&byR(G.PETS,bac).some(i=>con(i)>0);
 function saoTab(){const ids=caoCo();if(!ids.length)return'<p class="lb-trong">Nâng sao dành cho bé Thần thoại, Bí ẩn và Độc nhất. Bạn chưa có bé nào ở ba bậc này. Thử ghép bản trùng Huyền thoại xem.</p>';if(!ids.includes(be))be=ids.find(duoc)||ids[0];
  const n=sao(be),c=can(be),p=G.PETS[be];return`<div class="lb-sao"><div class="lb-ong${n>=3?' s3':''}${n>=5?' s5':''}"><canvas width="300" height="330" aria-label="${p.n}"></canvas></div><div class="lb-tt"><h3>${p.n}</h3><p class="rarity-${p.r}"><span class="rarity-dot"></span>${RNAME[p.r]} ${saoHtml(n)}</p>${n>=5?`<p class="lb-dh">${G.danhHieu(be)}</p>`:''}
    <ol>${[2,3,4,5].map(i=>`<li class="${n>=i?'co':n===i-1?'toi':''}"><b>${i} sao</b>${THUONG[i]}</li>`).join('')}</ol>
    ${n>=MAXSAO?'<p class="lb-du">Đã đủ 5 sao. Bản trùng của bé này sẽ tự bán lấy xu.</p>':`<button class="lb-di" data-nang ${duoc(be)?'':'disabled'}>Nâng lên ${n+1} sao</button><p class="lb-can">Cần ${c} bản trùng, đang có ${dup(be)}</p>`}</div></div>
   <div class="lb-l">${ids.map(i=>`<button data-be="${i}" aria-pressed="${i===be}"><span class="ac-face" style="${G.face(i)}"></span><b>${ten(i)}</b><small>${saoHtml(sao(i))}</small><small>${sao(i)>=MAXSAO?'Đủ sao':`${dup(i)}/${can(i)} bản`}</small>${duoc(i)?'<i class="lb-ch">!</i>':''}</button>`).join('')}</div>`}
 function ve(){const s=S();L=L.filter((id,i)=>L.slice(0,i+1).filter(x=>x===id).length<=dup(id));const html=`<header><h2>Phòng thí nghiệm</h2><div class="lb-tab" role="tablist"><button role="tab" data-tab="ghep" aria-selected="${tab==='ghep'}">Ghép bản trùng</button><button role="tab" data-tab="sao" aria-selected="${tab==='sao'}">Nâng sao${caoCo().some(duoc)?'<i class="lb-ch">!</i>':''}</button></div><button class="lb-x" data-x aria-label="Đóng">×</button></header><div class="lb-body">${tab==='ghep'?ghepHtml():saoTab()}${G.admin?'<button class="lb-ad" data-ad>Hack admin: thêm 5 bản trùng mỗi bé</button>':''}</div>`;
  if(html===memo)return;const a=document.activeElement,k=d.contains(a)?JSON.stringify(a.dataset):'',b=d.querySelector('.lb-body'),y=b?.scrollTop||0;memo=html;d.innerHTML=html;d.querySelector('.lb-body').scrollTop=y;if(k)[...d.querySelectorAll('button:enabled')].find(e=>JSON.stringify(e.dataset)===k)?.focus({preventScroll:true});if(tab==='sao'&&be){G.load(be);chay()}}
 const chay=()=>{if(!raf&&d.open){last=performance.now();raf=requestAnimationFrame(khung)}};
 /** Bé đứng trong ống kính: bọt khí bay lên, vừa nâng sao thì loé sáng. */
 function khung(n){raf=0;const e=d.querySelector('.lb-ong canvas');if(!e||!d.open)return;const dt=Math.min(.1,(n-last)/1000||0);last=n;at+=dt;const g=e.getContext('2d'),s=sao(be),W=300,H=330,ell=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
  if(s>=5){const q=g.createRadialGradient(150,170,20,150,170,150);q.addColorStop(0,'#fff3b0cc');q.addColorStop(1,'#fff3b000');g.fillStyle=q;g.fillRect(0,0,W,H)}
  for(let i=0;i<14;i++){const k=(at*(.12+i%4*.04)+i*.137)%1;g.globalAlpha=.5*Math.sin(k*Math.PI);ell(40+(i*67)%220+Math.sin(at*2+i)*6,H-20-k*290,3+i%3*2,3+i%3*2,'#dffcff')}g.globalAlpha=1;ell(150,296,92,17,'#0f4b5a66');
  if(s>=4)for(let i=0;i<7;i++){const k=(at*.7+i/7)%1,a=i*2.4;g.globalAlpha=Math.sin(k*Math.PI);sangSao(g,150+Math.cos(a)*84,292+Math.sin(a)*13-k*26,7,'#ffe27a')}g.globalAlpha=1;
  g.save();g.translate(150,294-(G.calm?0:Math.sin(at*1.6)*4));const q=G.SPR[be],r=Math.max(q.cx,q.w-q.cx);G.sprite(g,be,het>0?'happy':dg,at,Math.min(230,140*150/r));g.restore();
  if(het>0){het-=dt;const k=Math.max(0,het/1.6);g.globalAlpha=Math.min(1,k*k*1.4);g.fillStyle='#fffbe0';g.fillRect(0,0,W,H);g.globalAlpha=1;for(let i=0;i<10;i++){const a=i*.628+at,z=(1-k)*150;g.globalAlpha=k;sangSao(g,150+Math.cos(a)*z,170+Math.sin(a)*z,13,'#ffc93c')}g.globalAlpha=1}
  raf=requestAnimationFrame(khung)}
 /** Quay vòng ghép. Kết quả ghi vào bản lưu trước khi quay, nên đóng giữa chừng không mất gì thêm. */
 async function ghep(){const s=S(),t=tile();if(!t)return;const bo=[...L],r=bac,sau=nextOf(r);for(const i of bo)s.g.dup[i]--;L=[];const trung=Math.random()*100<t,id=trung?randomOf(G.PETS,sau):null,kq=trung?G.nhanBe(id):null;G.save(true);G.ui();
  setSoundOn(!s.mute);unlockSound();if(!trung)G.tieng('tieng/ai-o-si-ma.mp3');const z=innerWidth<560||innerHeight<520?'md':'lg',items=Array.from({length:40},(_,i)=>{const x=i===32?!trung:Math.random()*100>=t;if(x)return theX(z);const k=i===32?id:randomOf(G.PETS,sau);return cardEl(k,G.PETS[k],{size:z})});
  const reel=reelEl(items),box=h('div',{class:'case-stage big'},h('p',{class:'case-status',role:'status'},`Đang ghép ${bo.length} bản ${RNAME[r]}`),reel.windowEl),o=h('dialog',{class:'case-overlay lb-quay spinning','aria-label':'Ghép bản trùng'},box);let dangQuay=true;o.addEventListener('cancel',e=>{if(dangQuay)e.preventDefault()});o.addEventListener('close',()=>{o.remove();globalThis.gsap?.globalTimeline.clear();memo='';ve()});document.body.append(o);o.showModal();
  await cho(150);await spin(reel.windowEl,reel.strip,32,4.6);if(!o.isConnected)return;items[32].classList.add('winner');await cho(500);if(!o.isConnected)return;dangQuay=false;o.classList.remove('spinning');
  const nut=h('div',{class:'actions'},h('button',{type:'button',class:'again',onClick:()=>o.close()},trung?'Tuyệt vời':'Ghép tiếp')),p=trung&&G.PETS[id];
  if(trung){playReveal(sau);celebrate();box.replaceChildren(h('div',{class:`case-result rarity-${sau}`,role:'status'},h('p',{class:'case-rarity'},RNAME[sau]),cardEl(id,p,{size:innerHeight<620?'lg':'xl'}),h('p',{class:'case-got'},'Bạn nhận được ',h('strong',{},p.n)),h('p',{},kq.where==='dup'?kq.ban?`Bạn đã có bé này, đã tự bán, nhận ${kq.ban} xu.`:'Bạn đã có bé này, giữ lại làm bản trùng.':kq.where==='farm'?'Bé mới, đang chạy ra sân.':'Bé mới. Sân hết chỗ nên bé nghỉ trong chuồng.'),nut));G.chao(id)}
  else{G.tieng('tieng/ai-o-si-ma.mp3',true);const e=h('div',{class:'lb-lua',role:'status'});e.innerHTML=`<span>${DAUX}</span><b>bạn đã bị bách lừa👈🤣</b><small>Mất ${bo.length} bản trùng.</small>`;box.replaceChildren(e,nut)}
  nut.firstChild.focus()}
 function nang(){const s=S();if(!be||!duoc(be))return;s.g.dup[be]-=can(be);s.sao[be]=sao(be)+1;het=1.6;G.SFX.up();celebrate();G.chao(be);G.save(true);G.ui();ve();G.tip(`${ten(be)} lên ${sao(be)} sao`)}
 d.addEventListener('click',e=>{if(e.target===d)return d.close();const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if('x'in D)return d.close();if(D.tab){tab=D.tab;G.SFX.pat()}else if(D.bac){bac=D.bac;L=[];G.SFX.pat()}else if(D.them){if(con(D.them)>0&&L.length<NHIEU){L.push(D.them);G.SFX.pat()}}else if(D.bo){L.splice(+D.bo,1);G.SFX.pat()}
  else if('nhanh'in D){while(con2()&&L.length*TI[bac]<100){L.push(byR(G.PETS,bac).filter(i=>con(i)>0).sort((a,b)=>con(b)-con(a))[0])}G.SFX.pat()}else if('ghep'in D)return ghep();else if(D.be){be=D.be;at=0;het=0;G.SFX.pat()}else if('nang'in D)return nang();
  else if('ad'in D){for(const i in G.PETS)S().g.dup[i]=dup(i)+5;G.SFX.coin();G.save();G.ui()}ve()});
 d.addEventListener('close',()=>{cancelAnimationFrame(raf);raf=0;L=[];memo=''});
 return{mo(t){if(t)tab=t;memo='';ve();if(!d.open)d.showModal();if(tab==='sao')chay();G.tieng('tieng/ai-o-si-ma.mp3')},dong(){if(d.open)d.close()},get on(){return d.open}}}
/** Ngôi sao bốn cánh nhỏ, tâm (x,y), bán kính r. */
export function sangSao(g,x,y,r,f){g.fillStyle=f;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.34:r;g.lineTo(x+Math.sin(a)*q,y-Math.cos(a)*q)}g.fill()}
