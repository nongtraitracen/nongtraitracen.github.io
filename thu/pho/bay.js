// CHUYẾN XE BAY giữa nông trại và thành phố. Đi: ra bến, lên xe, xe bay lên, mây che màn hình, đổi thế giới, xe đáp xuống, xuống xe.
// createBay(X) -> {on đang bay (khoá thao tác), cho đang đi bộ ra bến, di(den,xong), huy(), buoc(dt), veNgoai(c,T,dem) các vật ở bến ngoài nông trại, tren(c,T,dem) xe đang bay, may(c,w,h,d,dem) mây}
import {veBen} from './xe-bay.js?v=1226154955';
import {PX,DAU,CUA,TOI,veXeO,chuanBi,C_} from './canh.js?v=1226154955';
const TAU=Math.PI*2,kep=(v,a,b)=>Math.max(a,Math.min(b,v)),em=t=>t*t*(3-2*t),doan=(t,a,b)=>kep((t-a)/(b-a),0,1),tron=(a,b,k)=>a+(b-a)*k,DI=2.3,DEN=2.5;
/** X: {TG, nv, calm, S(), dem(), cam() [x,y] giữa màn hình, quay(x,y) đặt giữa màn hình, doi(id) đổi thế giới ngay, xong(id), sfx} */
export function createBay(X){
 const{BN,cuaBen}=X.TG;let b=null; // {den 'city'|'farm', f gọi khi xuống xe, cho đang đi bộ ra bến, t, nua đã sang thế giới kia, c0 chỗ máy quay lúc bắt đầu}
 const pho=()=>X.S().map==='city';
 function di(den,f){if(b&&!b.cho||(den==='city')===pho())return f?.();const o=pho()?CUA:cuaBen;b={den,f,cho:true,t:0};if(!X.nv.co||X.calm)return len();const p=X.nv.p;if(p&&Math.hypot(p[0]-o[0],p[1]-o[1])<30)return len();if(!X.nv.di(o[0],o[1])){X.nv.nhay(...o);len()}}
 function len(){X.sfx.up?.();if(X.calm){const{den,f}=b;b=null;chuanBi(X.dem());X.doi(den);X.xong(den);return f?.()}b.cho=false;b.t=0;b.nua=false;b.c0=X.cam()}
 /** Vị trí xe đang bay. */
 function xe(){const ra=b.den==='city';if(!b.nua){const q=doan(b.t,.55,DI),a=em(doan(q,0,.4)),k=q*q*q,s=ra?1:-1,[x,y]=ra?[BN.x,BN.y-70]:[PX+DAU.x,DAU.y-6];return{x:x-s*30*a+s*800*k,y:y-90*a-560*k,bay:Math.max(a*.5,k?Math.min(1,q*1.3):0),n:s*(-.05*a-.15*k),quay:s}}
  const q=doan(b.t,0,DEN-.6),k=(1-q)**3,s=ra?1:-1,[x,y]=ra?[PX+DAU.x,DAU.y-6]:[BN.x,BN.y-70];return{x:x-s*(ra?900:-700)*k*(ra?1:-1),y:y-600*k-40*(1-em(q)),bay:Math.min(1,k*2.5),n:s*.13*k,quay:s}}
 function buoc(dt){if(!b)return;if(b.cho){if(X.nv.dangDi)return;const o=b.den==='city'?cuaBen:CUA,p=X.nv.p;return p&&Math.hypot(p[0]-o[0],p[1]-o[1])<60?len():void(b=null)}
  b.t+=dt;if(!b.nua){const o=b.den==='city'?[BN.x,BN.y-120]:[PX+DAU.x-60,DAU.y-150],k=em(doan(b.t,0,.8));X.quay(tron(b.c0[0],o[0],k),tron(b.c0[1],o[1],k));if(b.t>=DI){b.nua=true;b.t=0;if(b.den==='city')chuanBi(X.dem());X.doi(b.den);theo()}}
  else{theo();if(b.t>=DEN){const{den,f}=b;b=null;X.xong(den);f?.()}}}
 const theo=()=>{const v=xe(),o=b.den==='city'?[PX+DAU.x-60,DAU.y-150]:[BN.x,BN.y-120];X.quay(o[0]+(v.x-o[0])*.35,o[1]+(v.y-o[1])*.35)};
 const bay=()=>b&&!b.cho;
 return{get on(){return!!bay()},get cho(){return!!b?.cho},di,huy(){if(b?.cho)b=null},buoc,reset(){b=null},/** Xe có đang đậu ở bến của thế giới đang xem không. */get dau(){return!bay()},
  /** Bến ngoài nông trại, để xếp chung với cây và các bé. re: đang rê chuột trên bến. */
  veNgoai:(c,T,dem,re)=>[[BN.y,()=>{const M=C_.MAU[dem?'dem':'ngay'];c.save();c.translate(BN.x,BN.y);if(re){c.globalAlpha=.6;c.strokeStyle='#ffe27a';c.lineWidth=7;c.beginPath();c.ellipse(0,-14,196,58,0,0,TAU);c.stroke();c.globalAlpha=1}veBen(c,M,X.calm?0:T);c.restore();if(!bay())veXeO(c,{x:BN.x,y:BN.y-70,bay:0},.92,T,dem)},BN.x-200,BN.y-260,BN.x+200,BN.y+20]],
  tren(c,T,dem){if(bay())veXeO(c,xe(),b.den==='city'!==b.nua?.92:1,T,dem)},
  /** Mây phủ kín màn hình lúc đổi thế giới. */
  may(c,w,h,d,dem){if(!bay())return;const q=b.nua?1-em(doan(b.t,.05,.95)):em(doan(b.t,DI-.75,DI-.05));if(q<=0)return;c.setTransform(d,0,0,d,0,0);const R=Math.hypot(w,h),f=dem?['#8d86bd','#a59fd0','#bdb8e2']:['#dff1fa','#eef8fd','#ffffff'];for(let l=0;l<3;l++){c.fillStyle=f[l];c.beginPath();for(let i=0;i<13;i++){const a=i/13*TAU+l*.4,r=R*(.98-.8*Math.min(1,q*1.12-l*.05)),x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r,v=R*(.24+.05*(i*7%3))*Math.min(1,q*2.2);c.moveTo(x+v,y);c.arc(x,y,v,0,TAU)}c.fill()}if(q>.86){c.globalAlpha=(q-.86)/.14;c.fillStyle=f[2];c.fillRect(0,0,w,h);c.globalAlpha=1}},
  tai:(x,y)=>Math.abs(x-BN.x)<190&&y<BN.y+18&&y>BN.y-250,TOI}}
