// TRUNG TÂM THƯƠNG MẠI: map 'mall' (vào từ thành phố) và cửa hàng nội thất. Đồ cho nhà nằm ở furniture.js, món chỉ bán ở đây có mall:1.
// Bộ bàn ghế đèn cho nhà hàng: SETS, chỉ đổi hình. S.quan.bo là bộ đang dùng (''=bộ gốc), S.quan.bos là các bộ đã mua.
import {FURN} from './furniture.js?v=1226154955';
import {guest,GUESTS,table,chair,lantern} from './quan-map.js?v=1226154955';
const TAU=6.2832,FONT='"Baloo 2",sans-serif';
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const grad=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const text=(g,s,x,y,z,f)=>{g.fillStyle=f;g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
const leafy=(g,x,y,q)=>{ell(g,x,y,q,q*.88,'#2f7d55');ell(g,x-q*.25,y-q*.3,q*.62,q*.48,'#55ac6c')};
export const SETS={go:['Gỗ mộc',450,'Bàn ghế gỗ trần, đèn mây đan.'],keo:['Hồng kẹo',600,'Bàn hồng ghế trái tim, đèn hoa.'],tra:['Trà Nhật',750,'Bàn gỗ sẫm, đệm xanh, đèn giấy.'],sang:['Sang trọng',1200,'Khăn trắng viền vàng, ghế nhung, đèn pha lê.']};
export const fixTttm=S=>{const q=S.quan;q.bos=(q.bos||[]).filter(k=>SETS[k]);if(!q.bos.includes(q.bo))q.bo=''};
const KIND={ban:['Bàn',['tkeo','tkinh','tgo','tdao','table','dining','teatable','desk','gametable']],ghe:['Ghế',['gluoi','gtrung','gbap','gnhung','sofa','armchair','readchair','cinemasofa']],choi:['Phòng chơi game',['mthung','mgap','mnhay','mdap','tvgame','gchoi','gchoi2','mnuoc','bneon','kebong','thamneon']],den:['Đèn',['dnam','dtrang','dgiay','dsao','lamp']],quan:['Cho nhà hàng',[]]};

/** Cảnh bên trong. */
export const mall={id:'mall',n:'Trung tâm thương mại',price:0,say:'Mát lạnh, sáng choang.',
 layout({W,H,HZ}){const D=H-HZ,b=HZ+72,k=HZ/190,big=W>=1100;
  const store={x:W*.42,y:b,w:W*(big?.44:.46),h:b-62},st=[{x:W*.755,y:b,w:W*.17,h:b-70},{x:W*.925,y:b,w:W*.13,h:b-70}];
  return{D,b,k,store,shut:st,exit:{x:W*.09,y:b+4,w:104,h:Math.min(150,b-62)},bench:{x:W*.67,y:HZ+D*.62},palm:[{x:W*.185,y:b+26},{x:W*.66,y:b+24},{x:W*.96,y:HZ+D*.72}],fount:{x:W*.42,y:HZ+D*.72},walk:[W*.12,W*.94,HZ+D*.4,HZ+D*.92],solid:[],pond:null}},
 paint(g,{W,H,HZ,O,n=0}){const b=O.b;g.fillStyle=grad(g,0,b,'#f7eef6','#fbe3e6');g.fillRect(0,0,W,b);
  // trần kính
  rr(g,-4,-6,W+8,34,0,n>.5?'#2c3568':'#a9def2');for(let x=0;x<W;x+=74)poly(g,'#ffffff40',[x,0],[x+26,0],[x+8,28],[x-18,28]);for(let x=0;x<W;x+=110)rr(g,x,-2,5,32,0,'#fff');rr(g,-4,26,W+8,8,0,'#fff');rr(g,-4,33,W+8,4,0,'#e3b8c6');
  // cột
  for(const x of[W*.165,W*.66,W*.845]){rr(g,x-9,34,18,b-34,0,'#fff');rr(g,x+3,34,6,b-34,0,'#ecd6e0');rr(g,x-13,34,26,9,2,'#e8b44e');rr(g,x-13,b-12,26,12,2,'#e8b44e')}
  // sàn đá bóng
  g.fillStyle=grad(g,b,H,'#f3e6e2','#e6d3d2');g.fillRect(0,b,W,H-b+2);const D=H-b;for(let y=b,j=0;y<H;j++){const h=20+(y-b)/D*24;for(let i=-1;i<W/90+1;i++){if((i+j)%2)continue;poly(g,'#ffffff80',[i*90,y],[i*90+90,y],[i*90+90,y+h],[i*90,y+h])}g.fillStyle='#d9c0c2';g.fillRect(0,y,W,1.2);y+=h}
  g.globalAlpha=.35;for(const[x,w]of[[O.store.x,O.store.w]]){g.fillStyle=grad(g,b,b+D*.4,'#ffe3a8','#ffe3a800');g.fillRect(x-w/2,b,w,D*.4)}g.globalAlpha=1;
  // gian nội thất: tủ kính lớn
  {const s=O.store,x=s.x-s.w/2,top=b-s.h+6,t=top+40;rr(g,x-8,top,s.w+16,b-top,8,'#b5651d');rr(g,x-4,top+3,s.w+8,34,7,'#7a3f1c');text(g,'Nội thất Cỏ Ba Lá',s.x-(W<1000?45:0),top+21,Math.min(24,s.w/13),'#ffe9b8');
   rr(g,x,t,s.w,b-t,0,'#fff3d9');g.fillStyle=grad(g,t,b,'#fff8e6','#ffe0ae');g.fillRect(x,t,s.w,b-t);for(let i=0;i<s.w;i+=28){g.fillStyle='#ffffff55';g.fillRect(x+i,t,14,b-t)}rr(g,x,b-22,s.w,22,0,'#d59a62');rr(g,x,b-24,s.w,3,0,'#a86a3a');
   for(let i=0;i<5;i++){const a=x+s.w*(i+.5)/5;line(g,'#8a5a3a',1.4,[a,t],[a,t+9]);poly(g,'#ffcf4a',[a-9,t+16],[a+9,t+16],[a+4,t+8],[a-4,t+8]);ell(g,a,t+19,22,16,'#fff2b03a')}
   // đồ bày trong tủ kính
   const L=[['dgiay',.07],['tkeo',.2],['gluoi',.36],['dnam',.63],['tgo',.75],['gnhung',.9]],z=Math.min(.56,(b-t-30)/170,s.w/760);for(const[k,f]of L){g.save();g.translate(x+s.w*f,b-6);g.scale(z,z);FURN[k].front(g,0,{calm:true,night:0});g.restore()}
   // cửa vào ở giữa và kính
   const q=Math.min(104,b-t-3);rr(g,s.x-33,b-q,66,q,[8,8,0,0],'#7a3f1c');rr(g,s.x-27,b-q+6,54,q-6,[5,5,0,0],'#ffeec6');poly(g,'#e0a86a',[s.x-27,b],[s.x+27,b],[s.x+17,b-16],[s.x-17,b-16]);rr(g,s.x-24,b-q+10,48,19,6,'#d9483f');text(g,'Mở cửa',s.x,b-q+20,12.5,'#fff6df');
   for(const j of[-1,1]){const a=s.x+j*s.w*.27;poly(g,'#ffffff50',[a-34,b-24],[a-6,t+4],[a+10,t+4],[a-18,b-24])}}
  // hai gian chưa mở: cửa cuốn
  O.shut.forEach((s,i)=>{const x=s.x-s.w/2,top=b-s.h+14,C=[['#6a7fb8','#d9e2f5'],['#5f9f8a','#d9efe6']][i];rr(g,x,top,s.w,b-top,6,C[0]);rr(g,x+8,top+34,s.w-16,b-top-34,2,'#cfd3dc');for(let y=top+38;y<b-4;y+=9){rr(g,x+8,y,s.w-16,2,0,'#b3b9c6')}rr(g,x+8,top+7,s.w-16,22,6,C[1]);text(g,'Sắp mở',s.x,top+18.500,Math.min(16,s.w/6.500),C[0])});
  // cửa ra phố
  {const e=O.exit;rr(g,e.x-54,b-e.h,108,e.h,[12,12,0,0],'#c98aa0');rr(g,e.x-46,b-e.h+8,92,e.h-8,[8,8,0,0],n>.5?'#35407a':'#bfe8f5');ell(g,e.x-14,b-14,26,16,n>.5?'#22483f':'#7cc06a');g.fillStyle='#d9c9bf';g.fillRect(e.x-46,b-9,92,9);rr(g,e.x-2,b-e.h+8,4,e.h-8,0,'#fff');for(const s of[-1,1])rr(g,e.x+s*9-2,b-60,4,24,2,'#e8b44e');rr(g,e.x-36,b-e.h+14,72,22,8,'#fff');text(g,'Ra phố',e.x,b-e.h+25.500,14,'#b3416a');ell(g,e.x,b+12,54,9,'#c9688a')}},
 live(){},
 objects(O){const L=[],P=(o,f)=>L.push({y:o.y,draw:(g,{t=0,calm}={})=>f(g,o,t,calm)});
  for(const o of O.palm)P(o,(g,o,t,c)=>{ell(g,o.x+3,o.y+2,24,6,'#5a3a4a33');for(let i=0;i<7;i++){const a=-2.6+i*.35,s=c?0:Math.sin(t+i)*1.500;line(g,i%2?'#3f9b5a':'#2f7d55',6,[o.x,o.y-40],[o.x+Math.cos(a)*24,o.y-58+Math.sin(a)*16],[o.x+Math.cos(a)*38+s,o.y-44+Math.sin(a)*26])}poly(g,'#fff',[o.x-17,o.y-38],[o.x+17,o.y-38],[o.x+12,o.y],[o.x-12,o.y]);rr(g,o.x-19,o.y-42,38,8,3,'#e8b44e')});
  P(O.fount,(g,f,t,calm)=>{ell(g,f.x+3,f.y+5,86,24,'#5a3a4a2c');ell(g,f.x,f.y,80,22,'#e8b44e');ell(g,f.x,f.y-5,80,22,'#fff');ell(g,f.x,f.y-6,70,17,'#6cc6e6');ell(g,f.x-12,f.y-9,44,9,'#a6e4f7');rr(g,f.x-6,f.y-44,12,40,3,'#f0dbe3');ell(g,f.x,f.y-44,26,8,'#fff');ell(g,f.x,f.y-46,21,5.500,'#8fdcf0');for(let i=0;i<8;i++){const a=i/8*TAU,q=calm?.6:(t*.9+i*.13)%1;ell(g,f.x+Math.cos(a)*(6+q*36),f.y-50-Math.sin(q*3.14)*20+q*34+Math.sin(a)*q*9,2.600,3.400,'#d9f5fd')}});
  P(O.bench,(g,o)=>{ell(g,o.x,o.y+2,62,9,'#5a3a4a33');rr(g,o.x-56,o.y-48,112,34,13,'#e07a9d');rr(g,o.x-60,o.y-26,120,24,10,'#c9587f');for(const s of[-1,1])rr(g,o.x+s*27-26,o.y-29,52,14,7,'#f3a6bf')});
  // người đi mua sắm, tự đi qua đi lại
  const[x0,x1,y0,y1]=O.walk;[[5,0,.1,26],[1,.45,.55,34],[7,.75,1,30],[4,.2,.8,44]].forEach(([k,p,v,T],i)=>{const y=y0+(y1-y0)*v,pos=(t,c)=>{const q=((c?p:t/T+p)%1)*2,f=q<1?q:2-q;return[x0+(x1-x0)*f,q<1?1:-1]};L.push({y,draw:(g,{t=0,calm}={})=>{const[x,d]=pos(t,calm);ell(g,x,y+1,22,6,'#5a3a4a33');g.save();g.translate(x,y);guest(g,GUESTS[k],{t:t+i,calm,walk:!calm,dir:d});rr(g,d*20-8,-32,16,17,2,['#ff9dbd','#ffd23c','#8fd0ea','#a8dba0'][i]);line(g,'#7a5a4a',1.500,[d*20-4,-32],[d*20-3,-38],[d*20+3,-38],[d*20+4,-32]);g.restore()}})});
  const s=O.store,y=O.b+20;L.push({y,draw:(g,{t=0,calm}={})=>{const x=s.x+62;ell(g,x,y+1,22,6,'#5a3a4a33');g.save();g.translate(x,y);guest(g,GUESTS[3],{t,calm,happy:!calm&&t%7<1.6});g.restore()}});
  return L},
 lights:()=>[],thumb(){}};

export function createTttm(G){
 let tab='ban';const pics={};const Q=()=>G.S.quan;
 const pic=(k,f)=>pics[k]??=(()=>{const q=document.createElement('canvas');q.width=200;q.height=170;f(q.getContext('2d'));return q.toDataURL()})();
 const one=k=>pic(k,g=>{const f=FURN[k],w=f.w*100,s=Math.min(1,180/w,f.wall?1:f.choi||k==='mnuoc'?.66:1,k==='dgiay'||k==='lamp'||k==='dtrang'||k==='gtrung'?.72:1);g.translate(100,f.flat?85:f.wall?85+(f.cao?340:235)*s:158);g.scale(s,s);(f.flat?f.top:f.front)(g,0,{calm:true,night:0})});
 const set=k=>pic('bo-'+k,g=>{g.fillStyle='#ffe9c7';g.fillRect(0,0,200,170);g.fillStyle='#d99a62';g.fillRect(0,112,200,58);const o={x:100,y:158,r:52,i:0};lantern(g,34,26,k);lantern(g,166,26,k);chair(g,o,k);table(g,o,{},()=>{},0,true,0,k)});
 function view(v){if(v!=='tttm')return null;const S=G.S,q=Q();
  const tabs=`<div class="dx-f">${Object.entries(KIND).map(([k,[n]])=>`<button data-tt="${k}" aria-pressed="${tab===k}">${n}</button>`).join('')}</div>`;let h;
  if(tab==='quan')h=`<p>Mua một lần, đổi qua lại lúc nào cũng được. Chỉ đổi kiểu dáng, số bàn vẫn theo phần nâng cấp quán.</p><div class="tt-l">${['',...Object.keys(SETS)].map(k=>{const[n,p,d]=SETS[k]||['Bộ gốc',0,'Khăn trải bàn đổi màu theo cấp bàn ghế.'],own=!k||q.bos.includes(k),on=q.bo===k;return`<div class="tt-i"><img src="${set(k)}" alt=""><strong>${n}</strong><p>${d}</p><button class="buy ${own?'alt':''}" data-ttb="${k}" ${on||!own&&S.coins<p?'disabled':''}>${on?'Đang dùng':own?'Dùng bộ này':G.svg('coin')+p}</button></div>`}).join('')}</div>`;
  else h=`<p>Mua xong đồ nằm trong kho. Vào nhà, bấm Trang trí, chọn Đồ đang có để bày.</p><div class="tt-l">${KIND[tab][1].map(k=>{const f=FURN[k],n=S.furn[k]||0;return`<div class="tt-i"><img src="${one(k)}" alt=""><strong>${f.n}</strong><p>${f.mall?'<b class="want">Chỉ có ở đây</b>':'Hàng quen'}${n?`, trong kho có ${n}`:''}</p><button class="buy" data-ttm="${k}" aria-label="Mua ${f.n}, ${f.price} xu" ${S.coins<f.price?'disabled':''}>${G.svg('coin')}${f.price}</button></div>`}).join('')}</div>`;
  return{t:`Nội thất Cỏ Ba Lá, bạn có ${S.coins} xu`,h:tabs+h}}
 function click(D){const S=G.S,q=Q();if(D.tt){tab=D.tt;G.redraw();return true}if('ttgo'in D){tab='quan';G.open('tttm');return true}
  if(D.ttm){const f=FURN[D.ttm];if(!f||S.coins<f.price)return true;S.coins-=f.price;S.furn[D.ttm]=(S.furn[D.ttm]||0)+1;G.SFX.coin();G.save();G.tip(`Đã mua ${f.n.toLowerCase()}, cất trong kho`);G.redraw();G.ui();return true}
  if('ttb'in D){const k=D.ttb;if(k&&!q.bos.includes(k)){const p=SETS[k][1];if(S.coins<p)return true;S.coins-=p;q.bos.push(k);G.SFX.up()}else G.SFX.coin();q.bo=k;G.save(true);G.tip(k?`Quán đang dùng bộ ${SETS[k][0].toLowerCase()}`:'Quán dùng lại bộ gốc');G.redraw();G.ui();return true}return false}
 function hit(x,y){const O=G.OM.mall,on=o=>Math.abs(x-o.x)<o.w/2+4&&y<o.y+14&&y>o.y-o.h;if(on(O.exit)){G.show('city');return}if(on(O.store)||Math.abs(x-O.store.x-62)<28&&y<O.b+26&&y>O.b-60)return G.open('tttm');if(O.shut.some(on))return G.tip('Gian này sắp mở, chờ thêm chút nhé')}
 return{view,click,hit,enter(){G.closeDlg();G.show('mall');G.tip('Chạm vào cửa hàng nội thất để xem đồ')}}}
