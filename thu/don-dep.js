// DỌN DẸP: đăng ký ba việc với viec.js: lao (lao công ở quán), nha (dọn nhà), quan (đội làm ca ở quán).
// Luật của lao công và đội quán nằm ở quan.js (laoCong, tickLao, dongBo). Tệp này lo bé dọn nhà: p.dn={id phòng, o vết, b bước di|toi|lau, t giây còn lại}, số vết đã lau trong ngày ở S.lau={d,n}.
import {quanOf,jobOf,JOBS} from './noi-tai.js?v=1226154955';
import {openRooms} from './rooms.js?v=1226154955';
const LAU=4,NGU=60; // giây lau một vết; sức dưới NGU mà chỗ làm đang chờ thì đi ngủ cho lại sức
const KHEN={calstone:'Lau một đường là sàn soi được gương',doto:'Tay lau dọn, càng lau càng giỏi',aris:'Nhiệm vụ dọn dẹp, bé nhận ngay'};
/** Lời khen cho bé dọn giỏi, '' nếu bé dọn bình thường. */
export const khenDon=id=>{const c=quanOf(id).clean??1;return c>1.04?`${KHEN[id]||'Hợp dọn dẹp'}, nhanh hơn ${Math.round((c-1)*100)}%`:''};

export function createDonDep(G){
 const S=()=>G.S,vet=()=>G.vet,quan=()=>G.resto,ds=k=>G.viec?.ds(k)||[],{pick,rnd}=G;
 const phong=()=>openRooms(S()).filter(r=>r!=='lab'&&S().rooms[r]),nhin=id=>G.house.hall&&G.room===id,ton=()=>phong().reduce((a,r)=>a+(vet()?.count(r)||0),0),dem=()=>S().lau?.d===S().day?S().lau.n:0;
 const giay=p=>LAU*(G.viec?.cham?.(p)??G.slow(p))/(quanOf(p.id).clean??1),con=d=>!!vet()?.of(d.id).includes(d.o);
 /** Bỏ việc đang làm dở, trả vết bẩn cho bé khác. */
 function thoi(p){if(p.dn?.o?.by===p.id)p.dn.o.by=null;p.dn=null;if(p.tool==='broom')p.tool=null}
 /** Vết nên lau tiếp: cùng phòng trước, rồi tới phòng bẩn nhất, vết để lâu nhất. */
 function chonVet(p){let b=null,top=-1;for(const id of phong()){const L=vet().of(id);for(const o of L)if(!o.by){const v=(p.s.m==='house'&&p.s.r===id?200:0)+L.length*20+Math.min(60,o.t||0);if(v>top){top=v;b={id,o}}}}return b}
 function bat(p,d){if(p.dn!==d)return;if(!con(d)||p.s.m!=='house'||p.s.r!==d.id)return thoi(p);d.b='lau';d.t=giay(p);p.tool='broom';G.go(p,'work',d.t+.5)}
 /** Đã vào đúng phòng: đi tới chỗ bẩn. Không ai xem thì chỉ đợi một nhịp cho giống đi bộ. */
 function toi(p,d){d.b='toi';d.n=(d.n||0)+1;if(d.n>3||d.n>1&&!nhin(d.id))return bat(p,d);if(!nhin(d.id))return G.go(p,'idle',rnd(1,2.5)/(G.viec?.toc?.(p.id)??1));if(d.n>1)return G.go(p,'idle',4);if(Math.random()<.5)G.talk(p,pick(['Để mình lau cho!','A, chỗ này bẩn nè!','Lau cái là sạch liền!']));G.go(p,'idle',5);G.house.errand(p.id,d.o,()=>bat(p,d))}
 function xong(p){const d=p.dn,s=S();vet().xoa(d.id,d.o);thoi(p);let k=1;/* có quản lý thì đôi khi lau luôn được vết bên cạnh */if((G.viec?.themLoi?.(p.id,1)??1)>1){const o=vet().of(d.id).find(o=>!o.by);if(o){vet().xoa(d.id,o);k++}}s.lau={d:s.day,n:dem()+k};G.viec?.ghi?.('nha',k);G.gain(p,2,3);G.love(p,.5);const het=!ton();if(nhin(d.id)){G.SFX.splash();if(het||Math.random()<.4)G.talk(p,het?'Cả nhà sạch bong rồi!':pick(['Sạch rồi nè!','Bóng loáng luôn!']))}G.go(p,'happy',1.2/(G.viec?.toc?.(p.id)??1));G.ui()}
 /** Một lượt của bé dọn nhà. Bé qua phụ thì hết vết là thôi, bé giữ việc thì nghỉ trong nhà. */
 function lamNha(p){if(!vet())return false;if(p.outing)return true;const d=p.dn;
  if(d&&con(d)){if(d.b==='lau'&&p.s.m==='house'&&p.s.r===d.id){p.tool='broom';G.go(p,'work',d.t+.5);return true}if(p.s.m==='house'&&p.s.r===d.id){toi(p,d);return true}}
  if(d)thoi(p);const v=chonVet(p);if(v){const n=p.dn={...v,b:'di'};v.o.by=p.id;v.o.bt=60;if(p.s.m==='house'&&p.s.r===v.id)toi(p,n);else G.goHouse(p,v.id);return true/* vào tới phòng thì lượt sau mới đi lau */}
  if(G.viec?.cua(p.id)!=='nha')return false;if(p.s.m!=='house'){G.goHouse(p,'hall');return true}
  const L=phong().filter(r=>!r.startsWith('bed')&&r!==p.s.r);if(L.length&&(p.s.r?.startsWith('bed')||Math.random()<.12))G.goHouse(p,pick(L));else G.go(p,Math.random()<.2?'happy':'idle',rnd(2,4));return true}
 function tick(dt){dangKy();for(const p of G.pets){const d=p.dn;if(!d)continue;if(!con(d)||['sleep','grab'].includes(p.st)||p.sk||['resto','market'].includes(p.s.m)||d.b!=='di'&&(p.s.m!=='house'||p.s.r!==d.id)){thoi(p);continue}d.o.by=p.id;d.o.bt=20;if(d.b==='di'&&(d.han=(d.han??60)-dt)<0){thoi(p);continue}if(d.b==='lau'&&p.st==='work'&&(d.t-=dt)<=0)xong(p)}}
 /** Việc ở quán do quán tự gọi; ở đây chỉ cho bé mệt đi ngủ sớm để kịp quay lại ca. */
 const cho=k=>p=>{if(G.viec?.cua(p.id)===k&&(quan().mo||S().quan.lien)&&p.s.s[3]<NGU&&quan().nghi){quan().nghi(p);return true}return false};
 let xg=null;
 function dangKy(){const v=G.viec;if(!v||xg===v)return;xg=v;
  v.dangKy({id:'quan',n:'Nhà hàng',nhom:'xu',mo:'Nấu, bưng bê, tiếp khách. Các bé tự chia việc và tự thay ca.',cho:()=>quan().seats(),hop:id=>jobOf(id)==='don'?'':JOBS[jobOf(id)],lam:cho('quan'),phu:()=>false,tin:()=>{const r=S().quan.run;return r?`Đang bán, ${r.staff.length} bé trong ca`:quan().sub()}});
  v.dangKy({id:'lao',n:'Lao công',nhom:'don',mo:'Dọn bàn, lau sàn, tưới cây, rửa đĩa ở nhà hàng. Không đụng đồ ăn, không tính vào ca.',cho:()=>1,hop:khenDon,lam:cho('lao'),phu:()=>false,tin:()=>{const n=quan().laoO().length,m=quan().state.mess.length;return n?m?`Đang dọn, còn ${m} vết trên sàn`:'Đang dọn, sàn sạch bong':quan().mo?'Sắp vào quán':'Vào quán khi mở ca'}});
  v.dangKy({id:'nha',n:'Dọn nhà',nhom:'don',mo:'Đi từng phòng tìm vết bẩn và lau, hết việc thì nghỉ trong nhà.',cho:()=>1,hop:khenDon,lam:lamNha,thoi,phu:()=>!ds('nha').length&&ton()>2,tin:()=>{const n=ton(),k=dem();return`${n?`Còn ${n} vết bẩn`:'Nhà đang sạch'}${k?`, hôm nay lau ${k} vết`:''}`}})}
 return{tick,ton,khen:khenDon,/** Đang có bé chuyên dọn nhà trong giờ làm: các bé khác chờ lâu hơn mới tự lau. */coNha:()=>!!G.viec?.gio()&&ds('nha').some(id=>G.pets.some(p=>p.id===id&&p.st!=='sleep'))}}
