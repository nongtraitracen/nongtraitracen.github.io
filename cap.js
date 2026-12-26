// Cấp NGƯỜI CHƠI (từ 26/12/2026), tách hẳn cấp nông dân ở nong.js. Khu mới mở bằng cấp này, không bằng xu.
// Lưu ở S.cap {xp, ngay, d{nguồn: số lượt trong ngày, nguồn không trần thì là kinh nghiệm}}. Chỉ gọi them() khi chính NGƯỜI CHƠI làm; bé làm giúp thì không gọi.
import {CROPS,TREES} from './crops.js';
export const MAXC=30,MO={beach:1,orchard:3,track:5,onsen:7},tongC=l=>50*(l-1)*l; // MO: khu mở ở cấp nào; tongC: tổng kinh nghiệm để đạt cấp l
export const capTu=xp=>{let l=1;while(l<MAXC&&xp>=tongC(l+1))l++;return l};
const TENK={beach:'Bãi biển',orchard:'Vườn cây',track:'Trường đua',onsen:'Suối nước nóng'};
/** Nguồn kinh nghiệm: n tên, m cách làm, h hình, tran số lượt được tính mỗi ngày trong game (không có là không trần), dv đơn vị, moi: mấy lượt mới được 1 điểm. */
export const NGUON={
 cau:{n:'Câu cá',m:'Cá càng hiếm càng nhiều, kéo hoàn hảo được thêm một nửa',h:'ca'},
 hai:{n:'Thu hoạch',m:'Tự hái ở Ruộng và Vườn cây. Giống quý được nhiều hơn',h:'basket'},
 cham:{n:'Chăm cây',m:'Tự tưới, nhổ cỏ, bắt sâu. 3 lần được 1 điểm',h:'hoe',tran:30,dv:'lần',moi:3},
 nau:{n:'Nấu ăn bằng tay',m:'6, 9 hoặc 12 điểm theo số sao',h:'pot',tran:8,dv:'món'},
 kho:{n:'Tìm kho báu',m:'Tự đào được món nào là 5 điểm, món mới thêm 5',h:'xeng'},
 dua:{n:'Trường đua',m:'Xem trọn một trận được 5 điểm',h:'co',tran:4,dv:'trận'},
 quan:{n:'Phục vụ ở nhà hàng',m:'Tự chào khách, nhận món, bưng, dọn, lau. 2 lần được 1 điểm',h:'dia',tran:40,dv:'lần',moi:2},
 nha:{n:'Dọn nhà',m:'Tự lau vết bẩn trong nhà, mỗi vết 1 điểm',h:'broom',tran:12,dv:'vết'},
 don:{n:'Đơn hàng',m:'Giao xong một đơn được 20 điểm',h:'list',tran:3,dv:'đơn'},
 viec:{n:'Việc hôm nay',m:'Xong một việc được 10 điểm',h:'list',tran:4,dv:'việc'},
 game:{n:'Phòng chơi game',m:'Chơi xong một trò được 1, 3, 5 hoặc 8 điểm theo số sao',h:'tay',tran:5,dv:'lượt'},
 be:{n:'Chăm bé',m:'Vuốt ve, cho ăn, tắm, chơi bóng, mỗi lần 1 điểm',h:'heart',tran:15,dv:'lần'}};
const so=(v,a=0)=>Number.isFinite(+v)?Math.max(a,Math.floor(+v)):a,tongO=o=>Object.values(o||{}).reduce((a,v)=>a+so(v),0);
/** Bản lưu cũ: ước cấp theo số ngày và việc đã làm; đã có khu nào thì cấp không thấp hơn cấp của khu đó. Khu đủ cấp mà chưa mở thì mở. */
export function fixCap(S){
 if(!S.cap||typeof S.cap!=='object'||Array.isArray(S.cap))S.cap={xp:Math.min(tongC(12),(so(S.day,1)-1)*45+tongO(S.nau?.lan)*5+so(S.bien2?.n)*3+so(S.dua?.n)*4)};
 const c=S.cap;c.xp=so(c.xp);c.ngay=so(c.ngay);if(!c.d||typeof c.d!=='object'||Array.isArray(c.d))c.d={};for(const k in c.d)if(NGUON[k])c.d[k]=so(c.d[k]);else delete c.d[k];
 S.maps=Array.isArray(S.maps)?S.maps:[];let l=1;for(const k in MO)if(S.maps.includes(k))l=Math.max(l,MO[k]);c.xp=Math.max(c.xp,tongC(l));l=capTu(c.xp);
 for(const k in MO)if(l>=MO[k]&&!S.maps.includes(k))S.maps.push(k);return c}
const V=(h,x='')=>`<svg class="i" viewBox="0 0 32 32" aria-hidden="true" ${x}>${h}</svg>`,P=(d,f)=>`<path d="${d}" fill="${f}"/>`,N=(d,c,w=2.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HINH={
 ca:V(P('M3 9l7 7-7 7q-2-7 0-14z','#2f8fc4')+P('M7 16Q15 5 25 10q4 2 5 6-1 4-5 6-10 5-18-6z','#5bbdea')+P('M11 18q8 4 18-1-2 4-5 5-7 3-13-4z','#d5f1fd')+'<circle cx="24.500" cy="14" r="1.900" fill="#14381f"/>'),
 xeng:V(N('M25 5L14 18','#b0713a',3.6)+N('M21.500 3.500l6.500 5.500','#8a4f22',3.6)+P('M16.500 15.500l3.500 3.500q-1 9-15 10.500Q5 17 16.500 15.500z','#9fb4c0')+P('M14 19.500l-6 7','#fff')),
 co:V(N('M8 4v25','#8a4f22',3)+P('M9.500 5q9-3 18 1l-3 6 3 6q-9-4-18-1z','#f0487a')+P('M9.500 5q4.500-1.500 9-1v6.500q-4.500-.500-9 1z','#fff')),
 dia:V(P('M5 20a11 11 0 0 1 22 0z','#ffc93c')+'<circle cx="16" cy="8" r="2.600" fill="#d08a12"/>'+'<rect x="2.500" y="21" width="27" height="4.500" rx="2.200" fill="#8fb3c4"/>'+N('M9.500 17q1-4 4.500-5.500','#fff',2)),
 beach:V('<circle cx="22" cy="9" r="5" fill="#ffc93c"/>'+P('M2 18q5-5 9 0t9 0 10 0v11H2z','#5bbdea')+P('M2 25q14-5 28 0v5H2z','#f6d793')),
 orchard:V('<rect x="13.500" y="17" width="5" height="12" rx="2" fill="#8a4f22"/><circle cx="10.500" cy="14" r="7" fill="#3f8f35"/><circle cx="21.500" cy="14" r="7" fill="#3f8f35"/><circle cx="16" cy="9" r="7" fill="#57ab49"/><circle cx="11" cy="14" r="2.200" fill="#e63d4f"/><circle cx="21" cy="12" r="2.200" fill="#e63d4f"/><circle cx="16" cy="17.500" r="2.200" fill="#e63d4f"/>'),
 onsen:V(P('M3 19q13-5 26 0-1 10-13 10T3 19z','#8f9aa3')+'<ellipse cx="16" cy="19.500" rx="10.500" ry="3.600" fill="#8fe0ea"/>'+N('M10 13q-3-3 0-5.500t0-5M16 13q-3-3 0-5.500t0-5M22 13q-3-3 0-5.500t0-5','#f28ab0',2.4))};HINH.track=HINH.co;HINH.tay=V(P('M10 10h12q7 0 8 10 0 6-4 6-3 0-5-5H11q-2 5-5 5-4 0-4-6 1-10 8-10z','#6a4fd0')+N('M7 15h6M10 12v6','#fff',2.2)+'<circle cx="21" cy="17" r="1.800" fill="#ffe14d"/><circle cx="24.500" cy="14" r="1.800" fill="#ff7fb0"/>');
const SAO='M50 4l12 11 16-3 5 15 15 6-3 16 8 14-13 10-2 16-16 1-10 13-12-9-15 6-8-14-16-3 1-16L1 56l9-13-4-16 15-5 5-15 16 3z',mau=l=>l>=20?['#ffc93c','#d97a00','#4a2500']:l>=10?['#7b6cf0','#4a37b8','#fff']:['#2f7d2b','#1c5a34','#fff'];
/** Hình huy hiệu có số cấp. */
const huy=(l,c='')=>{const[a,b,t]=mau(l);return`<svg class="cap-sao ${c}" viewBox="-3 0 110 108" aria-hidden="true"><path d="${SAO}" transform="translate(0 3)" fill="${b}" stroke="${b}" stroke-width="6" stroke-linejoin="round"/><path d="${SAO}" fill="${a}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><text x="51" y="68" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${l>9?46:54}" fill="${t}">${l}</text></svg>`};
export function createCap(G){
 const S=()=>G.S,C=()=>S().cap||fixCap(S()),lv=()=>G.admin?MAXC:capTu(C().xp),mo=id=>!MO[id]||lv()>=MO[id];
 const ngay=()=>{const c=C();if(c.ngay!==S().day){c.ngay=S().day;c.d={}}return c.d};
 const phan=()=>{const l=lv(),a=tongC(l),b=tongC(l+1),x=C().xp;return l>=MAXC?{l,p:100,co:0,can:0}:{l,p:Math.max(0,Math.min(100,(x-a)/(b-a)*100)),co:x-a,can:b-a}};
 const moK=id=>{if(S().maps.includes(id))return;if(G.moKhu)return G.moKhu(id);S().maps.push(id);if(G.TG?.san)G.TG.khoa(S().maps)};
 /** Quà khi đạt cấp l: xu, hạt của giống tốt nhất đang trồng được; mốc 5 cấp thì thêm phân; cấp mở Vườn cây thì tặng cây giống. */
 function qua(l){const moc=l%5===0,q=[['coin',l*20]];if(l===MO.orchard)q.push(['apple',2]);else{const cn=G.nong?.cap?.()||1,k=Object.keys(CROPS).filter(k=>CROPS[k].lv<=cn).pop()||'carrot';q.push([k,moc?6:3])}if(moc)q.push(['phan',2]);return q}
 const tenQ=([k,n])=>k==='coin'?`${n} xu`:k==='phan'?`${n} bao phân`:`${n} ${TREES[k]?'cây giống':'hạt'} ${(CROPS[k]||TREES[k]).n.toLowerCase()}`;
 function trao(q){const s=S();for(const[k,n]of q)if(k==='coin')s.coins+=n;else if(k==='phan'){s.phan??={a:0,b:0};s.phan.a+=n}else{s.seeds??={};s.seeds[k]=(s.seeds[k]||0)+n}}
 let cho=null,lop=null,het=0,gop=0,gopT=0;
 /** Người chơi vừa tự làm một lượt đáng n điểm. Trả về số điểm thật sự được cộng (hết lượt trong ngày thì 0). */
 function them(n,nguon){n=Math.round(+n||0);if(!(n>0)||G.admin)return 0;const c=C(),d=ngay(),o=NGUON[nguon];if(o?.tran){if((d[nguon]||0)>=o.tran)return 0;d[nguon]=(d[nguon]||0)+1;if(o.moi&&d[nguon]%o.moi)return 0}else if(o)d[nguon]=(d[nguon]||0)+n;
  const a=capTu(c.xp);c.xp+=n;const b=capTu(c.xp);gop+=n;if(!gopT)gopT=.35;if(b>a){const kh=[],Q={};for(let l=a+1;l<=b;l++){for(const[k,m]of qua(l))Q[k]=(Q[k]||0)+m;for(const k in MO)if(MO[k]===l&&!S().maps.includes(k)){kh.push(k);moK(k)}}const q=Object.entries(Q);trao(q);
   cho=cho?{l:b,kh:[...cho.kh,...kh],q:[...cho.q,...q]}:{l:b,kh,q};G.save(true);G.ui()}return n}
 /** Lên cấp: huy hiệu bật ra, tia nắng, quà; tự tắt, không chặn tay. Đang nấu, đang câu, đang mở hòm thì đợi xong. */
 function mung(){const{l,kh,q}=cho,Q={};cho=null;for(const[k,n]of q)Q[k]=(Q[k]||0)+n;lop?.remove();lop=document.createElement('div');lop.className='cap-len'+(G.calm?' yen':'');lop.setAttribute('role','status');
  lop.innerHTML=`<div class="cap-the"><i class="cap-tia"></i>${G.calm?'':[...Array(12)].map((_,i)=>`<i class="cap-hat" style="--g:${i*30}deg;--c:${['#ffc93c','#f0487a','#7be08a','#5bbdea'][i%4]};--x:${70+i%3*22}px"></i>`).join('')}${huy(l,'to')}<strong>Lên cấp ${l}</strong>${kh.length?`<p class="cap-kh">${kh.map(k=>`${HINH[k]}Mở ${TENK[k]}`).join('<br>')}</p>`:''}<p>Tặng ${Object.entries(Q).map(tenQ).join(', ')}</p></div>`;
  document.body.append(lop);try{lop.popover='manual';lop.showPopover()}catch{}G.SFX.up();het=kh.length?3.8:2.7}
 function bay(){const n=gop,e=document.getElementById('capB');gop=0;if(!e?.offsetWidth||G.calm)return;const b=document.createElement('span');b.className='cap-bay';b.textContent='+'+n;b.setAttribute('aria-hidden','true');b.style.left=e.offsetLeft+e.offsetWidth/2+'px';b.style.top=e.offsetTop+e.offsetHeight+'px';e.parentNode.append(b);setTimeout(()=>b.remove(),1000)}
 const ban=()=>!!(G.nau?.on||G.cau?.on||document.querySelector('.case-overlay'));
 const hang=(h,t,d,r,c='')=>`<li class="${c}"><span>${h}</span><p><b>${t}</b><small>${d}</small></p>${r}</li>`;
 return{lv,mo,them,MO,phan,
  /** Huy hiệu cho nút #capB trên thanh trên: vòng tiến độ và số cấp. */
  huyHieu(){const q=phan();return`<i class="cap-vong" style="--p:${Math.round(q.p)}%"></i>${huy(q.l)}<span class="ac-sr">Cấp người chơi ${q.l}, xem cách lên cấp</span>`},
  tick(dt){if(gopT&&(gopT-=dt)<=0){gopT=0;bay()}if(het>0&&(het-=dt)<=0){const e=lop;lop=null;e?.classList.add('het');setTimeout(()=>e?.remove(),260)}if(cho&&het<=0&&!ban())mung()},
  reset(){cho=null;het=gop=gopT=0;lop?.remove();lop=null},
  view(v){if(v!=='cap')return null;const q=phan(),d=ngay(),s=S(),sau=q.l<MAXC?qua(q.l+1):null,ke=Object.keys(MO).filter(k=>MO[k]>q.l).sort((a,b)=>MO[a]-MO[b])[0];
   return{t:'Cấp của bạn',h:`<div class="cap-dau">${huy(q.l,'to')}<div><strong>Cấp ${q.l}</strong><span class="prog"><b style="width:${q.p}%"></b></span><p>${q.can?`${q.co}/${q.can} điểm kinh nghiệm`:'Bạn đã đạt cấp cao nhất'}${sau?`<br>Quà cấp ${q.l+1}: ${sau.map(tenQ).join(', ')}`:''}${ke?`<br>Khu tiếp theo: <b>${TENK[ke]}</b> ở cấp ${MO[ke]}`:''}</p></div></div>
    <h3>Cách lên cấp</h3><p class="cap-nho">Chỉ việc bạn tự tay làm mới được tính, các bé làm giúp thì không. Việc có giới hạn thì tính lại khi sang ngày mới trong game.</p>
    <ul class="cap-l">${Object.entries(NGUON).filter(([k])=>k!=='don'||G.ct).map(([k,o])=>{const n=d[k]||0,du=o.tran&&n>=o.tran;return hang(HINH[o.h]||G.svg(o.h),o.n,o.m,`<em class="${du?'du':''}">${o.tran?`${n}/${o.tran} ${o.dv}`:'+'+n}<small>${du?'Đủ hôm nay':'hôm nay'}</small></em>`)}).join('')}</ul>
    <h3>Khu mở theo cấp</h3><ul class="cap-l cap-k">${Object.keys(MO).sort((a,b)=>MO[a]-MO[b]).map(k=>{const co=s.maps.includes(k);return hang(HINH[k],TENK[k],MO[k]===1?'Mở sẵn từ đầu':`Mở ở cấp ${MO[k]}`,co?'<em class="mo">Đã mở</em>':`<em>Còn ${MO[k]-q.l} cấp</em>`,co?'':'kin')}).join('')}${hang(G.svg('coin'),'Casino','Vào được từ cấp 5, chỉ mở buổi tối',q.l>=5?'<em class="mo">Đã mở</em>':`<em>Còn ${5-q.l} cấp</em>`,q.l>=5?'':'kin')}</ul>
    <p class="cap-nho">Cấp nông dân tính riêng, xem ở Sổ nông dân.</p>`}},
  click(){return false}}}
