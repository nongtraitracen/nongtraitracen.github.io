// NỘI TẠI ĐANG CHẠY: các thẻ có hành vi ở nông trại (theo giờ, theo khu, theo bạn đứng cạnh, khi xong việc, khi ăn, mỗi sáng).
// social.js tạo và gọi tick mỗi khung hình. Tự theo dõi trạng thái của bé nên không cần móc vào chỗ khác.
// Tạm trong p.nt; lưu ở S.nt {d ngày đã chạy việc buổi sáng, g{bé: ngày đã bừng tỉnh}, bn trò hôm nay}.
import {nenF,farmOf,datDong} from './noi-tai.js?v=1226154955';
import {care,waterTree,state,treeState,CROPS} from './crops.js?v=1226154955';
import {INGR,FOOD,RAW} from './cook.js?v=1226154955';
import {quay} from './ca.js?v=1226154955';
import {BONDS} from './bonds.js?v=1226154955';
/** Món tính là đồ ngọt. */
export const NGOT=['cake','applepie','pumpkinpie','parfait','berrycake','carrotcake','pancake','cherrypie','strawmilk','fruitbowl'];
const VUON=['garden','orchard'],DON=['lao','nha'];
export const TROI=['work','walk','gift','pay'],MAXN=1.8; // 4 trò của thẻ batngo; hệ số tình huống tối đa
const LOI={anui:['Cười lên nào!','Mình kể chuyện vui cho nghe nè!'],hat:['Hát cùng mình nào!','Một, hai, ba, lên nhạc!'],hoisuc:['Ngồi thở chút đi, có mình đây.','Uống miếng nước nè!'],chao:['Phoebe chupi!','Chupi chupi!'],chiaan:['Chia bạn một nửa nè!','Ăn chung cho vui!'],ru:['Qua phụ mình một tay nha!','Làm chung cho lẹ đi!'],
 doi:['Tiện tay làm luôn ô này!'],bongma:['Bạn ấy làm giúp rồi.'],vap:['Ui da! Ơ, có xu ạ!'],haiThem:['Được thêm một phần nè!'],nhathat:['Có hạt giống trong đất nè!'],dulich:['Quà dọc đường nè!'],caudoi:['Hai con cắn một lượt!'],gonglai:['Hả? Mình ngủ đâu, đang nghĩ mà!'],luong:['Tiền tiêu vặt của mình, góp cho nhà đó.'],thuoc:['Uống thử lọ này đi, chắc không sao!'],chuong:['Kính coong! 6 giờ đúng!'],nung:['Được vuốt là có sức liền!'],anxong:['No rồi, làm thôi!'],batngo:['Hôm nay ta có trò mới!'],hutmay:['Hụt rồi! Lần sau được liền!'],hutlon:['Lại xui... cộng dồn, cộng dồn!'],trunglon:['Trúng lớn rồi nha!'],huthang:['Không sao, làm tiếp nào!'],cay:['Chưa xong đâu, làm lại!'],phadao:['Qua màn rồi!'],mauMui:['Ơ, chảy máu mũi. Chờ chút nha.'],tich:['Đầy năng lượng, tung chiêu!'],quet:['Một nhát.'],phep:['Phẩy đũa là xong.'],re:['Trả giá được nha!'],tron:['Nghỉ một chút, đừng méc nha!'],timkinh:['Kính mình đâu rồi nhỉ?'],thaykinh:['À, đang đeo! Cảm ơn bạn!'],nga:['Ui da! Mình đứng dậy được ạ!'],dom:['Đốm vàng kìa! Bắt được rồi!'],vengu:['Xong phần mình. Đi ngủ.'],yhay:['A, nghĩ ra ý này hay lắm!'],vong:['Trưa rồi, ngả lưng chút đi.'],nuong:['Bánh mới ra lò, lại ăn nào!'],donho:['...Đứng yên, để mình lau.'],quaypha:['Không phải mình đâu nha!'],conbi:['Bí ngoan, mau lớn nha!'],khocbi:['Đó là bạn em mà!'],langhoa:['Tặng bạn, người xem của mình!'],tuan:['Đêm qua mình đi tuần một vòng rồi.'],hanhly:['Hành lý của bạn đây, đủ cả rồi.'],conhung:['Lên cơn hứng rồi đây!'],coni:['Hết hứng. Ta nằm.'],kyluat:['Việc nào ra việc đó nhé.'],doithu:['Hôm nay mình bám theo bạn đấy.'],muon:['Em bắt chước giống chưa?'],thuochong:['Ơ, lọ này pha nhầm rồi.']};
/** Hệ số nhanh hơn lúc này của một bé. f: số của bé; o: tình huống {gio, m khu, ban số bạn cùng chỗ, than, cung, s 4 chỉ số, mo, an, vuot, ch, b}. */
export function tinhHuong(f,o){let v=1;const n=(k,dk)=>{if(f[k]&&dk)v*=f[k]};
 n('sang',o.gio>=5&&o.gio<11);n('chieu',o.gio>=15&&o.gio<18);n('toi',o.gio>=18||o.gio<5);n('nuoc',o.m==='beach'||o.m==='onsen');n('pho',o.m==='city');n('than',o.than);n('khangia',o.ban>=3);n('vangb',!o.ban);
 n('sach',o.s[1]>=80);n('hung',o.mo>=82);n('lieu',o.s[3]<40);n('thidua',o.cung);n('anxong',o.an);n('nung',o.vuot);if(f.chuoi)v*=1+f.chuoi*Math.min(8,o.ch||0);return Math.min(MAXN,v*(o.b||1))}
/** Các hệ số thêm của đợt 2. o thêm: noi khu, capCo danh sách bạn cùng chỗ, viec việc đang làm, nl số lần lặp việc đó, xa số giây đi liền, con cơn hứng 1 hay ì -1. */
export function tinhThem(f,o){let v=1;const n=(k,dk)=>{if(f[k]&&dk)v*=f[k]};n('ngay',o.gio>=6&&o.gio<18);n('nang',o.gio>=11&&o.gio<15&&VUON.includes(o.m));n('codon',!o.ban);n('kho',o.s[0]<60);n('nham',DON.includes(o.viec)&&(o.nl||0)>4);
 for(const id in f.cap||{})if(o.capCo?.includes(id))v*=f.cap[id];if(f.luyen)v*=1+f.luyen*Math.min(10,o.nl||0);if(f.con&&o.con)v*=o.con>0?1+.4*f.con:.8;return v}
export function createNoiTai(G,hearts){
 const R=Math.random,pick=a=>a[R()*a.length|0],key=(a,b)=>a<b?a+'|'+b:b+'|'+a;let T=0,nhip=0,ngayT=0;
 const S=()=>G.S,luu=()=>{const s=S();if(!s.nt||typeof s.nt!=='object')s.nt={};s.nt.g??={};return s.nt},cho=p=>p.s.m+'/'+(p.s.m==='house'?p.s.r:''),thuc=p=>p.st!=='sleep'&&p.st!=='grab'&&!p.sk&&!G.hid(p.id);
 const BAN=(a,k)=>a.some(q=>nenF(q.id)[k]);
 let GOC=[];/* các bé có gocca, tính một lần mỗi nhịp */const canh=(a,b)=>a.s.m===b.s.m&&(a.s.m!=='house'||a.s.r===b.s.r),quanh=p=>G.pets.filter(q=>q!==p&&canh(p,q)&&thuc(q)),nt=p=>p.nt??={st:p.st,m:p.s.m,cool:p.cool||0,c:p.s.c?.[1]||0,cd:{},ch:0,cT:-99,an:-99,vu:-99};
 /** Thẻ k của bé p đã nghỉ đủ chưa; đủ thì tính lại từ đầu, s giây. */
 const nghi=(p,k,s)=>{const d=nt(p).cd;if(d[k]>T)return false;d[k]=T+s;return true};
 const noi=(p,k)=>{const n=nt(p);if(n.noi>T||p.lineT>0)return;n.noi=T+18;G.talk(p,pick(LOI[k]))},hien=(p,o)=>G.fx({m:p.s.m,x:p.x,y:p.y-110,vx:0,vy:-34,l:1.3,...(o.k?{s:30}:{}),...o});
 const vui=(q,n)=>{G.gain(q,2,n);G.cheer(q,n*.5)},reo=q=>{G.say(q,'heart');if(q.st==='idle'&&!q.then&&!q.job&&!q.ask&&!q.duo&&!q.kx&&!q.la&&!q.dn&&!q.outing&&!q.w)G.go(q,'happy',1.4)};
 /** Chăm giúp một ô đang chờ. gan: ô vừa làm {m,i} thì tìm ô gần nhất cùng khu; không có thì một ô bất kỳ ở ruộng. */
 function chamO(gan){const m=gan?.m||'garden',vuon=m==='garden',L=vuon?S().plots:S().trees,can=x=>vuon?['dry','weed','bug'].includes(state(x)):treeState(x)==='dry';let b=-1,t=1e9;
  L.forEach((x,i)=>{if(!can(x)||G.pets.some(q=>q.job?.m===m&&q.job.i===i))return;const d=gan?Math.abs(i-gan.i):R();if(d<t){t=d;b=i}});if(b<0)return false;vuon?care(L[b],state(L[b])):waterTree(L[b]);G.nong?.them(1);
  const o=vuon?G.OM.garden?.plots:G.OM.orchard?.spots,q=o?.[b%o.length];if(q){G.drops(q,m);if(!gan)G.fx({m,txt:'...?',x:q.x,y:q.y-40,vx:0,vy:-24,l:1.6})}return true}
 const them=(p,m,s)=>{nt(p).b=[m,T+s]};
 /** Bé p vừa hụt (đào trượt, đua thua, việc phải làm lại). */
 function hut(p){const f=nenF(p.id),n=nt(p);n.hu=(n.hu||0)+1;if(f.hutmay)noi(p,'hutmay');if(f.hutlon)noi(p,'hutlon');if(f.huthang){them(p,f.huthang,75);G.cheer(p,5);noi(p,'huthang')}if(f.cay){noi(p,'cay');if(n.hu>5)phaDao(p)}}
 function phaDao(p){nt(p).hu=0;them(p,1.3,90);noi(p,'phadao');for(const q of quanh(p)){vui(q,6);reo(q)}}
 const trung=p=>{const f=nenF(p.id),n=nt(p);if(f.cay&&n.hu)phaDao(p);n.hu=0};
 /** Phần may thêm khi đào, tính từ số lần hụt; lon: lần này chắc chắn trúng lớn. */
 const may=id=>{const p=G.pets.find(p=>p.id===id),f=nenF(id),h=p?.nt?.hu||0;return{them:f.hutmay?Math.min(.45,f.hutmay*h):f.hutlon?-.2:0,lon:!!f.hutlon&&h>=3}};
 /** Bạn có mặt thì bé hết trốn việc: người giữ kỷ luật, hoặc bạn trong cặp. */
 const coGiu=p=>{const L=quanh(p),c=nenF(p.id).cap;return BAN(L,'kyluat')||!!c&&L.some(q=>c[q.id])};
 /** Chuyện xảy ra sau mỗi việc, đợt 2. */
 function xongThem(p,f,j,n){const v=G.viec?.cua(p.id)||(j?j.m:'');if(v===n.lv)n.nl++;else{n.lv=v;n.nl=1}
  if(p.s.m==='resto')return;const nghiTay=(k,s)=>{if(!['idle','happy'].includes(p.st)||p.la||p.dn||p.ql||p.duo||p.kx&&(p.kx.g||!['truc','chao'].includes(p.kx.b)))return false;p.kx=null;p.tool=null;G.go(p,'idle',s);noi(p,k);return true};
  if(f.tich&&++n.tl>=6){n.tl=0;let c=0;for(let i=0;i<f.tich;i++)if(chamO({m:VUON.includes(p.s.m)?p.s.m:'garden',i:j?.i??i*5}))c++;if(c){noi(p,'tich');hien(p,{txt:'Tung chiêu!'})}}
  if(j&&f.quet&&R()<f.quet){let c=0;for(let i=0;i<3;i++)if(chamO(j))c++;if(c)noi(p,'quet')}
  if(f.yhay&&R()<f.yhay){G.nong?.them(6);hien(p,{txt:'+6 KN'});noi(p,'yhay')}
  if(f.cay&&R()<.12)hut(p);if(f.mauMui&&R()<f.mauMui&&nghiTay('mauMui',3.5))hut(p);
  if(f.tron&&R()<f.tron&&nghi(p,'tron',60)&&!coGiu(p)&&nghiTay('tron',7)){them(p,1.3,70);const q=quanh(p).find(q=>q.st==='idle'&&!G.viec?.cua(q.id));for(const w of[p,q])if(w)vui(w,5)}
  if(f.vengu){if(n.nd!==S().day){n.nd=S().day;n.nv=0}if(++n.nv===Math.round(f.vengu)&&p.st==='idle'&&!p.s.c&&!p.kx&&!p.la){noi(p,'vengu');G.go(p,'sleep',99)}}}
 function xongViec(p,f,j){const n=nt(p);n.tl??=0;xongThem(p,f,j,n);n.ch=T-n.cT<60?n.ch+1:1;n.cT=T;
  if(f.xongvui){const L=quanh(p);for(const q of L)G.gain(q,2,f.xongvui);if(L.length&&nghi(p,'xongvui',12))G.say(pick(L),'heart')}
  if(f.day&&nghi(p,'day',15))for(const q of quanh(p)){G.love(q,f.day);G.say(q,'heart')}
  if(p.s.m==='resto')return;if(f.xongkhoe){G.gain(p,3,f.xongkhoe);if(nghi(p,'xongkhoe',20))hien(p,{txt:'Khoẻ lại!'})}
  if(j){if(f.diem){const x=Math.round(f.diem);G.nong?.them(x);hien(p,{txt:`+${x} KN`})}
   if(f.nhathat&&R()<f.nhathat){const L=Object.keys(S().seeds||{}).filter(k=>CROPS[k]?.seed<=20/* giống đắt thì phải mua */&&(G.nong?.mo?.(k)??true)),k=L.length?pick(L):'carrot';(S().seeds??={})[k]=(S().seeds[k]||0)+1;hien(p,{k});noi(p,'nhathat')}
   if(f.doi&&R()<f.doi&&chamO(j))noi(p,'doi')}
  if(f.bongma&&R()<f.bongma&&chamO())noi(p,'bongma');
  if(f.ru&&R()<f.ru){const q=quanh(p).find(q=>q.st==='idle'&&!G.viec?.cua(q.id)&&!q.giup&&q.phuT>0);if(q){q.phuT=0;q.wait=Math.min(q.wait,.3);noi(p,'ru')}}}
 /** Theo dõi mỗi khung hình, đợt 2. */
 function suKienThem(p,f,n){
  const kg=p.kx?.g;if((p.kx?kg&&kg!==n.kg:p.st==='work'&&n.st!=='work'&&!p.ql)&&f.phep&&p.s.m!=='resto'&&R()<f.phep){if(p.kx)p.kx.t=.2;else p.wait=Math.min(p.wait,.4);if(p.dn?.t)p.dn.t=.3;if(p.la?.n)p.la.n=.3;hien(p,{txt:'Phép!'});noi(p,'phep')}n.kg=kg;
  if(f.gom&&p.la?.v==='giao'&&!p.la.gom){p.la.gom=1;p.la.con+=Math.round(f.gom)}
  if(f.re&&p.la?.v==='cho'&&p.la.c>0&&!p.la.re){p.la.re=1;const x=Math.floor(p.la.c*f.re);if(x){S().coins+=x;if(S().an2?.hom)S().an2.hom.c=Math.max(0,S().an2.hom.c-x);hien(p,{txt:'+'+x});noi(p,'re')}}
  if(n.vuaAn){if(f.anngot&&NGOT.includes(p.eat)){them(p,f.anngot,120);G.gain(p,3,8)}
   if(/^pumpkin/.test(p.eat||''))for(const q of quanh(p))if(nenF(q.id).conbi&&nghi(q,'khocbi',60)){G.gain(q,2,-12);noi(q,'khocbi')}}
  if(f.con){if(!(n.conT>T)){n.con=n.con>0?-1:1;n.conT=T+(n.con>0?100:50);noi(p,n.con>0?'conhung':'coni')}if(n.con<0&&((p.cool||0)>n.cool+2||nghi(p,'conxem',4)&&coGiu(p))){n.con=1;n.conT=T+100;noi(p,'conhung')}}}
 /** Vừa xong một việc không có động tác làm: đưa cơm, bày bàn, đi chợ về, đào một hố, chạy một vòng. */
 const xongKhac=(p,n)=>n.lav==='giao'&&(p.la?p.la.con<n.phan:p.st==='happy')||['ban','cho'].includes(n.lav)&&!p.la&&p.st==='happy'||n.st==='pat'&&p.st!=='pat'&&p.kx?.b==='dao'||n.kb==='chay'&&p.kx?.b==='chao';
 function suKien(p,f){const n=nt(p);n.vuaAn=p.st==='eat'?n.st!=='eat':(p.laG||0)>(n.laG||0)+1;n.laG=p.laG||0;suKienThem(p,f,n);
  if((n.st==='work'&&!p.ql&&!n.ql||xongKhac(p,n))&&(p.st==='idle'||p.st==='happy')&&T-n.cT>1)xongViec(p,f,n.job);n.ql=p.ql;n.lav=p.la?.v;n.phan=p.la?.con;n.kb=p.kx?.b;n.job=p.job&&p.job.w!=='walk'?{m:p.job.m,i:p.job.i}:p.st==='work'?n.job:null;
  if(n.vuaAn){if(f.anxong){n.an=T+100;noi(p,'anxong')}if(f.chiaan){const q=quanh(p).sort((a,b)=>a.s.s[0]-b.s.s[0])[0];if(q&&q.s.s[0]<75){G.gain(q,0,f.chiaan);G.say(q,'heart');if(p.eat)hien(q,{k:p.eat});noi(p,'chiaan')}}}
  if((p.cool||0)>n.cool+2&&f.nung){n.vu=T+90;noi(p,'nung')}
  const c=p.s.c?.[1]||0;if(c>n.c&&f.haiThem&&R()<f.haiThem){p.s.c[1]++;hien(p,{k:p.s.c[0]});noi(p,'haiThem')}n.c=p.s.c?.[1]||0;
  if(p.s.m!==n.m){n.m=p.s.m;if(!['resto','market'].includes(n.m)&&thuc(p)){
   if(f.chao){const L=quanh(p);if(L.length&&nghi(p,'chao',45)){noi(p,'chao');for(const q of L){vui(q,f.chao);reo(q)}}}
   if(f.dulich&&n.m!=='house'&&nghi(p,'dulich',90)&&R()<f.dulich){const k=pick(Object.keys(INGR));G.stash(k,1);hien(p,{k});noi(p,'dulich')}}}
  if(f.caudoi||GOC.some(q=>q!==p&&q.s.m===p.s.m)){const cd=(f.caudoi||0)+(quanh(p).some(q=>nenF(q.id).gocca)?.3:0),b=S().ca?.bn,m=b?.day===S().day?b.m?.[p.id]||0:0;if(n.ca!==undefined&&m>n.ca&&R()<cd){let o;try{o=G.ngu?.nhan(quay({can:Math.max(0,(S().ca.be?.[p.id]||1)-1),luc:.4,gio:S().t/60,be:true}),false,p.id)}catch(e){console.warn('caudoi',e)}if(o)noi(p,'caudoi')}n.ca=m}
  n.st=p.st;n.cool=p.cool||0}
 /** Mỗi giây một lần, đợt 2. */
 function dinhThem(p,f){const n=nt(p),L=quanh(p),gio=S().t/60,di=p.st==='move';n.xa=di?Math.min(12,(n.xa||0)+1):0;
  if(f.nga&&di&&R()<.035){const v=luu().vap??={},o=v[p.id];v[p.id]=[S().day,Math.min(10,(o?.[0]===S().day?o[1]:0)+1)];G.gain(p,1,-4);hien(p,{txt:'Khoẻ thêm!'});noi(p,'nga')}
  if(f.dom&&di&&p.s.m!=='house'&&R()<f.dom/60*3){const x=4+(R()*6|0);S().coins+=x;hien(p,{txt:'+'+x});noi(p,'dom')}
  if(f.timkinh&&p.st==='idle'&&!p.kx&&!p.la&&!p.dn&&!p.job&&nghi(p,'timkinh',70)&&n.kinh){if(L.length){noi(p,'thaykinh');vui(p,8);G.say(L[0],'heart')}else{noi(p,'timkinh');G.go(p,'idle',4)}}n.kinh=1;
  if(f.conbi&&nghi(p,'conbi',40)){const P=S().plots.map((x,i)=>[x,i]).filter(([x])=>x.k==='pumpkin'&&['dry','weed','bug'].includes(state(x)));if(P.length){const[x,i]=P[0];care(x,state(x));const q=G.OM.garden?.plots;if(q)G.drops(q[i%q.length],'garden');noi(p,'conbi')}}
  if(f.quaypha&&L.length&&R()<f.quaypha/60){G.gain(p,1,-8);for(const q of L)vui(q,6);noi(p,'quaypha')}
  if(f.donho){const q=[...L].sort((a,b)=>a.s.s[1]-b.s.s[1])[0];if(q&&q.s.s[1]<55&&nghi(p,'donho',30)){G.gain(q,1,f.donho);G.say(q,'heart');noi(p,'donho')}}
  if(f.vong&&gio>=11.5&&gio<14&&nghi(p,'vong',20)){G.gain(p,3,f.vong);for(const q of L)G.gain(q,3,f.vong*.6);noi(p,'vong')}
  if(f.nuong&&L.length&&nghi(p,'nuong',150)){noi(p,'nuong');for(const q of[p,...L]){G.gain(q,0,f.nuong);vui(q,f.nuong*.6);G.say(q,'heart')}hien(p,{k:'applepie'})}}
 /** Mỗi giây một lần: các thẻ tự làm, mỗi thẻ có giờ nghỉ riêng. */
 function dinhKy(p,f){if(!thuc(p)||p.s.m==='resto'||p.s.m==='market')return;dinhThem(p,f);
  if(f.vap&&p.st==='move'&&R()<f.vap/60*3/* bé chỉ đi khoảng một phần ba thời gian */){const x=2+(R()*5|0);S().coins+=x;hien(p,{txt:'+'+x});noi(p,'vap')}
  if(f.gonglai&&p.s.s[3]<25&&luu().g[p.id]!==S().day){luu().g[p.id]=S().day;G.gain(p,3,f.gonglai);hien(p,{txt:'!!'});noi(p,'gonglai')}
  if(!(f.hat||f.hoisuc||f.anui))return;const L=quanh(p);if(!L.length)return;
  if(f.anui){const q=L.find(q=>(q.s.mo??60)<45||q.s.s[2]<40);if(q&&nghi(p,'anui',40)){vui(q,f.anui);G.cheer(q,f.anui);reo(q);noi(p,'anui')}}
  if(f.hoisuc){const q=[...L].sort((a,b)=>a.s.s[3]-b.s.s[3])[0];if(q.s.s[3]<60&&nghi(p,'hoisuc',30)){G.gain(q,3,f.hoisuc);G.say(q,'heart');noi(p,'hoisuc')}}
  if(f.hat&&p.st==='idle'&&!p.job&&!p.duo&&nghi(p,'hat',80)){noi(p,'hat');reo(p);for(let i=0;i<3;i++)G.note(p);for(const q of L){vui(q,f.hat);reo(q);G.note(q)}}}
 /** Việc của buổi sáng, mỗi ngày một lần từ 6 giờ. */
 function sangRa(){const d=luu(),s=S();if(d.d===s.day||s.t<360)return;const moi=d.d===undefined;d.d=s.day;d.bn=R()*TROI.length|0;if(moi)return/* bản lưu cũ: bắt đầu từ sáng mai */;
  const ai=p=>{const L=G.pets.filter(q=>q!==p&&!G.hid(q.id));return L.length?pick(L):null};
  for(const p of G.pets){const f=nenF(p.id);
   if(f.hanhly){const q=ai(p);if(q){d.hl={...d.hl,[q.id]:[f.hanhly,s.day]};G.say(q,'heart');noi(p,'hanhly');G.tip(`${G.name(p.id)} xếp hành lý cho ${G.name(q.id)}: hôm nay bé đi nhanh và hay mang đồ về`)}}
   if(f.langhoa){const q=ai(p);if(q){vui(q,f.langhoa);G.love(q,2);G.say(q,'heart');noi(p,'langhoa');G.tip(`${G.name(p.id)} tặng hoa cho ${G.name(q.id)}`)}}
   if(f.tuan){let n=0;for(let i=0;i<f.tuan;i++)if(chamO({m:'garden',i:R()*s.plots.length|0}))n++;const k=pick(Object.keys(INGR));G.stash(k,1);noi(p,'tuan');G.tip(`${G.name(p.id)} đi tuần đêm: nhặt được ${INGR[k].n.toLowerCase()}${n?`, chăm giúp ${n} ô`:''}`)}
   if(f.luong){const x=Math.round(f.luong);s.coins+=x;hien(p,{txt:'+'+x});noi(p,'luong');G.tip(`${G.name(p.id)} góp ${x} xu tiền tiêu vặt`)}
   if(f.thuoc){const L=G.pets.filter(q=>q!==p&&!G.hid(q.id));if(L.length){const q=pick(L);const hong=R()<.2&&!G.pets.some(o=>o.id==='cafe');nt(q).b=[hong?.85:f.thuoc,T+300];nt(q).sang=T+300;G.say(q,'heart');noi(p,hong?'thuochong':'thuoc');G.tip(`${G.name(q.id)} vừa uống thử lọ của ${G.name(p.id)}: ${hong?'người phát sáng nhưng hơi lờ đờ':'người phát sáng, làm gì cũng lẹ'}`)}}
   if(f.chuong){let n=0;for(const q of G.pets){if(q.s.m==='resto')continue;if(q.st==='sleep'){if(q.s.s[3]<60)continue;G.go(q,'idle',1);n++}G.cheer(q,f.chuong);G.gain(q,2,f.chuong)}noi(p,'chuong');G.tip(`${G.name(p.id)} rung chuông 6 giờ${n?`, ${n} bé vừa dậy`:''}`)}
   if(f.batngo){noi(p,'batngo');G.tip(`Trò hôm nay của ${G.name(p.id)}: ${['làm gì cũng lẹ','chạy như bay','đi đâu cũng nhặt được đồ','kiếm thêm nhiều xu'][d.bn]}`)}}}
 /** Tính lại số lúc này của từng bé cho farmOf. */
 function tinhLai(){const o={},gio=S().t/60,ds=G.pets.filter(p=>nenF(p.id).doithu),dt={};for(const p of ds){const L=G.pets.filter(q=>q!==p),c=nenF(p.id).cap,q=L.find(q=>c?.[q.id])||L[S().day%Math.max(1,L.length)];if(q&&cho(q)===cho(p)){dt[p.id]=dt[q.id]=nenF(p.id).doithu;if(nghi(p,'doithu',90))noi(p,'doithu')}}for(const p of G.pets){const f=nenF(p.id),n=nt(p),L=quanh(p),v=G.viec?.cua(p.id)||'',b=n.b?.[1]>T?n.b[0]:1;
   const m=tinhHuong(f,{gio,m:p.s.m,ban:L.length,than:f.than&&L.some(q=>BONDS[key(p.id,q.id)]||hearts(p.id,q.id)>2),cung:f.thidua&&v&&L.some(q=>G.viec.cua(q.id)===v),s:p.s.s,mo:p.s.mo??60,an:n.an>T,vuot:n.vu>T,ch:T-n.cT<60?n.ch:0,b})*tinhThem(f,{gio,m:p.s.m,s:p.s.s,ban:L.length,viec:v,nl:n.lv===(v||n.lv)?n.nl:0,capCo:L.map(q=>q.id),con:n.con})*(dt[p.id]||1)*(1+(f.cay||0)*Math.min(5,n.hu||0))*(luu().vap?.[p.id]?.[0]===S().day?1+(f.nga||0)*luu().vap[p.id][1]:1)*(1+L.reduce((a,q)=>a+(nenF(q.id).kyluat||0),0)),hl=luu().hl?.[p.id]?.[1]===S().day?luu().hl[p.id][0]:1,kh=L.reduce((a,q)=>a*(nenF(q.id).khien??1),1),dai=1+(f.xa||0)*(n.xa||0)/12;
   if(n.sang>T&&nghi(p,'sang',5))hien(p,{txt:'✦'});
   const t=f.batngo?TROI[luu().bn??0]:'';const giao=p.la?.v==='giao'?(farmOf(p.id).viec?.giao??1):1,mu=f.muon?L.map(q=>nenF(q.id).viec||{}):null;if(m===1&&!t&&hl===1&&kh===1&&dai===1&&giao===1&&!mu?.length)continue;const mm=Math.max(.55,Math.min(MAXN,m)),x={...f,work:(f.work??1)*mm,walk:(f.walk??1)*Math.max(.7,Math.min(1.35,m))*hl*dai*giao};if(kh!==1)x.tire=(x.tire??1)*Math.max(.6,kh);if(hl!==1)x.gift=(x.gift||0)+.35;if(mu?.length){x.viec={...f.viec};for(const w of mu)for(const k in w)x.viec[k]=Math.max(x.viec[k]??1,1+(w[k]-1)*f.muon);if(nghi(p,'muon',120))noi(p,'muon')}
   if(t==='gift')x.gift=(x.gift||0)+.7*f.batngo;else if(t)x[t]=(x[t]??1)*(1+.3*f.batngo);o[p.id]=x}datDong(o)}
 function tick(dt){T+=dt;if(S().hd>=0){datDong({});return}GOC=G.pets.filter(p=>nenF(p.id).gocca);for(const p of G.pets)suKien(p,nenF(p.id));
  if((nhip-=dt)<=0){nhip=.5;tinhLai()}if((ngayT-=dt)<=0){ngayT=1;sangRa();for(const p of G.pets)dinhKy(p,nenF(p.id))}}
 /** Hệ số ngại dọn dẹp của lao công trong quán. */
 const nham=p=>{const f=nenF(p.id).nham,n=p.nt;return f&&n?.lv==='lao'&&n.nl>4?f:1};
 const api={tick,nham,tinhLai,hut,trung,may,coGiu,reset(){datDong({});nhip=0;for(const p of G.pets)p.nt=null}};G.noiTai=api;return api}
