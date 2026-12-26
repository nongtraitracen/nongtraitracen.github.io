// AVATAR của người chơi: một chỗ chọn duy nhất (bảng 'toi' trong account.js, bấm vào mặt mình ở góc trên trái).
// face của tài khoản là 'nv' (mặt nhân vật tự tạo, chưa tạo thì là mầm cây) hoặc id của một bé đã có.
// nv của tài khoản: bộ đồ của nhân vật, chỉ ghi chỗ khác GOC, để vẽ được mặt ở danh sách mà không cần mở bản lưu. Không gửi nv lên mạng (luật Firestore không cho trường mới), máy khác tự lấy lại từ bản lưu.
import {ve,GOC,doc} from './nv-hinh.js?v=1226154955';
import {CASES,RARITIES,RNAME} from './gacha/cases.js?v=1226154955';
export const NV='nv';
const VB='42 14 236 236',KH=new Map();
const MAM='<g stroke="#2b2030" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M160 92Q156 66 160 48" fill="none" stroke="#4d8f3a" stroke-width="8"/><path d="M160 60Q134 62 118 38Q148 22 160 60Z" fill="#8fd069"/><path d="M160 54Q166 20 202 28Q196 58 160 54Z" fill="#a9e07f"/><path d="M160 86C214 86 240 122 240 162C240 206 208 230 160 230C112 230 80 206 80 162C80 122 106 86 160 86Z" fill="#fff3d6"/></g><g fill="#2b2030"><ellipse cx="130" cy="160" rx="8" ry="11"/><ellipse cx="190" cy="160" rx="8" ry="11"/></g><g fill="#fff"><circle cx="133" cy="156" r="3"/><circle cx="193" cy="156" r="3"/></g><path d="M148 180Q160 192 172 180" fill="none" stroke="#2b2030" stroke-width="5" stroke-linecap="round"/><g fill="#ff9aa5" opacity=".7"><ellipse cx="110" cy="182" rx="12" ry="8"/><ellipse cx="210" cy="182" rx="12" ry="8"/></g>';
/** Bộ đồ gọn: chỉ giữ chỗ khác GOC. Chưa tạo nhân vật thì null. */
export const gon=l=>{if(!l||typeof l!=='object')return null;const f=doc(l),o={};for(const k in f)if(f[k]!==GOC[k])o[k]=f[k];return o};
/** Địa chỉ hình mặt nhân vật, dùng được thẳng trong url(...). */
export function hinhNv(nv){const k=JSON.stringify(nv||0);let u=KH.get(k);if(!u){if(KH.size>30)KH.clear();
  u='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="236" height="236" viewBox="${VB}">${nv?ve(doc(nv)).replace(/class="[^"]*"/g,''):MAM}</svg>`).replace(/[()']/g,c=>'%'+c.charCodeAt(0).toString(16));KH.set(k,u)}return u}
export const hinh=a=>/^[a-z0-9]+$/i.test(a?.face)&&a.face!==NV?`pets/${a.face}-face.webp`:hinhNv(a?.nv);
/** Các bé đã sở hữu theo bản lưu: đang ở sân, đang nghỉ trong chuồng, hoặc từng nhận. */
export const daCo=d=>new Set([...(d?.pets||[]),...(d?.g?.rest||[])].map(p=>p?.id).concat(Array.isArray(d?.g?.ever)?d.g.ever:[]));
/** Cách có một bé: bậc của bé và hòm dễ ra bậc đó nhất. */
export function cachCo(P){const r=P.r,ti=c=>r==='chibi'?c.w.secret*c.chance:r==='secret'?c.w.secret*(1-c.chance):c.w[r]||0,h=CASES.reduce((a,b)=>ti(b)>ti(a)?b:a),bi=RARITIES.indexOf(r)>=RARITIES.indexOf('secret');
 return`Chưa có ${bi?'bé này':P.n}. Mở ${h.n} để tìm bé bậc ${RNAME[r]}, có bé là dùng được avatar.`}
