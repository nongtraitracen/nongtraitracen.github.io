// Luật mở hòm, theo js/core/cases.js của web học tiếng Anh: 7 độ hiếm, bảo đảm sau 10 hòm, vòng quay Bí ẩn,
// bán bản trùng, đổi 5 lấy 1. Khác bản gốc: thẻ là chibi, trả bằng xu, giá và tiền bán thu nhỏ theo game này.
export const RARITIES=['common','rare','epic','legendary','mythic','secret','chibi'];
export const RNAME={common:'Thường',rare:'Hiếm',epic:'Sử thi',legendary:'Huyền thoại',mythic:'Thần thoại',secret:'Bí ẩn',chibi:'Độc nhất'};
export const SELL={common:4,rare:8,epic:18,legendary:45,mythic:110,secret:270,chibi:800};
export const PITY=10,TRADE=5,TRADABLE=['common','rare','epic','legendary'];
// luck: hòm không có bảo đảm; hòm khác thì lần thứ PITY chắc chắn ra Sử thi trở lên. w: tỉ lệ trên 1000 lần mở; chance: khi vào vòng Bí ẩn, khả năng ra Độc nhất
export const CASES=[
 {id:'starter',n:'Hòm Đồng cỏ',price:60,theme:'teal',note:'Rẻ, chủ yếu ra bé Thường',chance:0,luck:true,w:{common:874,rare:100,epic:20,legendary:5,mythic:1,secret:0}},
 {id:'golden',n:'Hòm Hoàng kim',price:1000,theme:'gold',note:'Có Bí ẩn, dễ ra bé hiếm',chance:.3,w:{common:150,rare:310,epic:290,legendary:140,mythic:70,secret:40}}];
const pick=(a,rng)=>a[Math.floor(rng()*a.length)];
export const byR=(pets,r)=>Object.keys(pets).filter(k=>pets[k].r===r);
export function rollRarity(rng,pityHit,w){
 const pool=(pityHit?['epic','legendary','mythic']:RARITIES.slice(0,6)).filter(r=>w[r]>0);
 let x=rng()*pool.reduce((s,r)=>s+w[r],0);for(const r of pool){x-=w[r];if(x<0)return r}return pool.at(-1)}
/** Mở hòm: g là phần lưu {pity,opened}. Trả về { rarity, id, reel, win, reel2?, win2? } */
export function openCase(box,pets,g,rng=Math.random,ep){ // ep: admin chọn sẵn bé này
 const pity=g.pity[box.id]||0;let rarity=rollRarity(rng,!box.luck&&pity>=PITY-1,box.w);
 if(rarity==='secret'&&rng()<box.chance)rarity='chibi';if(ep)rarity=pets[ep].r;
 const id=ep||pick(byR(pets,rarity),rng);g.pity[box.id]=RARITIES.indexOf(rarity)>=2?0:pity+1;g.opened++;
 const reel=Array.from({length:40},()=>pick(byR(pets,rollRarity(rng,false,box.w)),rng));reel[32]=id;const out={rarity,id,reel,win:32};
 if(RARITIES.indexOf(rarity)>4){out.reel2=Array.from({length:30},()=>pick(byR(pets,rng()<.18?'chibi':'secret'),rng));out.reel2[24]=id;out.win2=24}
 return out}
/** 5 bản trùng cùng độ hiếm để đổi, bản nhiều nhất dùng trước; không đủ thì null. */
export function tradePlan(pets,dup,r){
 const l=byR(pets,r).sort((a,b)=>(dup[b]||0)-(dup[a]||0)).flatMap(k=>Array(dup[k]||0).fill(k));return l.length>=TRADE?l.slice(0,TRADE):null}
export const nextOf=r=>RARITIES[RARITIES.indexOf(r)+1];
export const randomOf=(pets,r,rng=Math.random)=>pick(byR(pets,r),rng);
