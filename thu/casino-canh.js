// CASINO, phần hình: map 'casino' là một màn hình riêng giống TTTM. Chỉ có bố cục và cảnh, luật chơi nằm ở tệp khác.
// Nửa trái là Sảnh chính: may (máy slot), rou, bj, bac. Nửa phải là khu VIP: vp (video poker), big (vòng quay), cr (craps), tc (3 lá). Mỗi chỗ {x,y,w,h}: x tâm, y chân, w rộng, h cao từ chân lên (tính cả biển tên).
// Hình đứng yên của bàn, máy, biển được vẽ một lần rồi giữ ở KHO; mỗi khung hình chỉ dán lại hình có sẵn, xoay bánh quay, chạy hình slot.
// Mỗi phần tử của objects() có x và r (nửa bề rộng) để game.js bỏ qua vật ngoài màn hình.
import {guest,GUESTS} from './quan-map.js?v=1226154955';
const TAU=6.2832,FONT='"Baloo 2",sans-serif';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const ring=(g,x,y,a,b,f,w=1)=>{g.strokeStyle=f;g.lineWidth=w;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.stroke()};
const rr=(g,x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const rs=(g,x,y,w,h,r,f,l=1)=>{g.strokeStyle=f;g.lineWidth=l;g.beginPath();g.roundRect(x,y,w,h,r);g.stroke()};
const poly=(g,f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
const line=(g,f,w,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const grad=(g,y0,y1,...s)=>{const q=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));return q};
const text=(g,s,x,y,z,f)=>{g.fillStyle=f;g.font=`800 ${z}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)};
// vàng, vàng đậm, vàng nhạt, đỏ rượu, đỏ rượu sẫm, nỉ, nỉ sẫm
const V='#e6b34a',VD='#a8741f',VN='#ffe9a8',R='#8a1f38',RD='#4e0f22',NI='#17876b',NID='#0f6551';
const CHIP=['#d93a3f','#2f6fd0','#2a9a5c','#2b2733','#8a4fc0','#f0a02c'];

/** Vẽ sẵn: gốc (0,0) của hình nằm ở (ax,ay) trong tranh w x h. */
const NET=2.2,KHO=new Map();let chu=false;
const san=(key,w,h,ax,ay,f)=>{if(!chu)chu=!document.fonts?.check||document.fonts.check(`800 20px ${FONT}`,'S');const k=key+(chu?'':'*');let o=KHO.get(k);
 if(!o){const c=document.createElement('canvas');c.width=Math.ceil(w*NET);c.height=Math.ceil(h*NET);const g=c.getContext('2d');g.scale(NET,NET);g.translate(ax,ay);f(g);if(KHO.size>240)KHO.clear();KHO.set(k,o={c,w:c.width/NET,h:c.height/NET,ax,ay})}return o};
const dan=(g,o)=>g.drawImage(o.c,-o.ax,-o.ay,o.w,o.h);

// ---- món nhỏ
const chips=(g,x,y,n,m=0,a=5.4)=>{ell(g,x+1.5,y+1,a+1,a*.5,'#00000033');for(let i=0;i<n;i++){const c=CHIP[(m+(i>>1))%6],Y=y-i*2.7;ell(g,x,Y,a,a*.5,'#00000055');ell(g,x,Y-1,a,a*.5,c);for(const s of[-1,1])ell(g,x+s*a*.72,Y-1,a*.2,a*.16,'#fff')}const Y=y-(n-1)*2.7-1;ell(g,x,Y,a*.55,a*.27,'#ffffffcc')};
const suit=(g,k,x,y,z,f)=>{g.save();g.translate(x,y);g.scale(z,z);if(k===0){ell(g,-2.4,-1.6,2.7,2.7,f);ell(g,2.4,-1.6,2.7,2.7,f);poly(g,f,[-4.9,-.6],[4.9,-.6],[0,5.4])}else if(k===1)poly(g,f,[0,-5.4],[4,0],[0,5.4],[-4,0]);
 else if(k===2){ell(g,-2.4,1,2.6,2.6,f);ell(g,2.4,1,2.6,2.6,f);poly(g,f,[-4.8,.2],[4.8,.2],[0,-5.6]);poly(g,f,[-2,5.4],[2,5.4],[0,.6])}else{for(const[a,b]of[[-2.6,1],[2.6,1],[0,-2.8]])ell(g,a,b,2.6,2.6,f);poly(g,f,[-2,5.4],[2,5.4],[0,-1])}g.restore()};
const card=(g,x,y,k,s='',a=0,z=1)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(z,z*.82);rr(g,-6.5,-8.2,14,18.5,2,'#00000040');rr(g,-7,-9.5,14,19,2,'#fffdf5');if(k<0){rr(g,-5.6,-8.1,11.2,16.2,1.4,'#b32c44');line(g,'#ffd98a',1,[-4,-6],[4,6]);line(g,'#ffd98a',1,[4,-6],[-4,6])}else{const c=k<2?'#d5303a':'#25202b';text(g,s,0,-4,8.5,c);suit(g,k,0,4.2,.75,c)}g.restore()};
/** Biển tên: hai cọc vàng từ sau bàn lên. Đèn viền có hai trạng thái a, vẽ sẵn cả hai. */
const veBien=(g,s,y,a,coc=true,z=19)=>{g.font=`800 ${z}px ${FONT}`;const w=Math.max(124,g.measureText(s).width+34),h=30;if(coc)for(const q of[-1,1]){rr(g,q*(w/2-13)-2,y+10,4,100,2,VD);rr(g,q*(w/2-13)-2,y+10,1.8,100,1,V)}
 rr(g,-w/2-1,y-h/2+2,w+2,h+1,11,'#2a0712aa');rr(g,-w/2,y-h/2,w,h,10,VD);rr(g,-w/2,y-h/2,w,h-2,10,V);rr(g,-w/2+4,y-h/2+4,w-8,h-9,7,RD);text(g,s,0,y+1.6,z,'#2a0712');text(g,s,0,y+.4,z,'#ffd968');for(const q of[-1,1]){ell(g,q*w/2,y,4.4,4.4,VD);ell(g,q*w/2,y-.6,3.4,3.4,VN)}
 for(let i=0;i<7;i++){const x=(i/6-.5)*(w-30);ell(g,x,y-13.4,1.9,1.9,(i+a)%2?'#fffbe0':'#c98a2a');ell(g,x,y+11.8,1.9,1.9,(i+a)%2?'#c98a2a':'#fffbe0')}};
const bien=(s,a,coc=true)=>san('b'+s+a+coc,190,coc?130:44,95,20,g=>veBien(g,s,0,a,coc));
const nhip=(t,calm,v=2.4)=>calm?0:(t*v|0)%2;

// ---- người
const CB=[{n:'Chia bài 1',s:'#ffe0c4',h:'#3a2430',c:'#fbf8f2',p:'#2a2633',a:'#d6293c',kind:'bun'},{n:'Chia bài 2.',s:'#f4cba2',h:'#4a3020',c:'#fbf8f2',p:'#2a2633',a:'#d6293c',kind:'tron'},{n:'Chia bài so 3',s:'#ffe2cc',h:'#c9803a',c:'#fbf8f2',p:'#2a2633',a:'#d6293c',kind:'long'},{n:'Pha che',s:'#f8d6ba',h:'#6a6474',c:'#fbf8f2',p:'#2a2633',a:'#d6293c',kind:'tron'},{n:'Chia bai nam',s:'#ffdcc0',h:'#e0b860',c:'#fbf8f2',p:'#2a2633',a:'#d6293c',kind:'bun'},{n:'Chia bai 6',s:'#f0c49a',h:'#2a2230',c:'#fbf8f2',p:'#2a2633',a:'#d6293c',kind:'tron'},{n:'Dan vong quay',s:'#ffe4d0',h:'#f08aa8',c:'#fbf8f2',p:'#2a2633',a:'#ffd968',kind:'long'}];
// khách riêng của khu VIP
const KV=[{n:'Vip 1',s:'#ffe0c8',h:'#2f2438',c:'#c22a4a',p:'#7a1530',a:'#ffd968',kind:'long'},{n:'Vip hai',s:'#f4cda6',h:'#3a2a22',c:'#2b2a3a',p:'#23212e',a:'#ffd968',kind:'post0'},{n:'Vip so 3',s:'#ffe4d0',h:'#e8c878',c:'#3a6fc0',p:'#28407a',a:'#fff',kind:'long'},{n:'Vip so bon',s:'#f8d6ba',h:'#cfcad8',c:'#5a3a7a',p:'#3a2a52',a:'#ffe08a',kind:'gran',gl:1},{n:'Vip nam',s:'#f2c8a0',h:'#7a4a2c',c:'#f3ead6',p:'#4a4458',a:'#c22a4a',kind:'mus0'},{n:'Vip 6',s:'#ffdcc0',h:'#a8465a',c:'#1f8a78',p:'#155a50',a:'#ffd968',kind:'bun'}];
/** Dán một người đã vẽ sẵn: đứng thường, chớp mắt, vui. Nhún bằng cách dời hình. */
const T0=(n)=>11.1-n.length+.06;
const nguoi=(g,key,K,x,y,t,i,calm,o,them)=>{const{dir=0,vui=false}=o,chop=!calm&&!vui&&(t+i*.83)%3.7<.13,nh=calm?0:vui?Math.abs(Math.sin(t*5+i))*4:Math.abs(Math.sin(t*2.2+i))*1.8;
 const s=san('n'+key+dir+(vui?'v':chop?'c':''),92,130,46,122,g=>{ell(g,0,1,20,5.5,'#2a071255');const tt=chop?T0(K.n):0;guest(g,K,{t:tt,calm:!chop,dir,happy:vui});if(them){g.translate(0,chop?-Math.sin(tt*2)*.9:0);them(g)}});g.drawImage(s.c,x-s.ax,y-s.ay-nh,s.w,s.h)};
const gile=g=>{poly(g,'#26222e',[-11.5,-53],[-5,-54],[0,-38],[5,-54],[11.5,-53],[12.5,-18],[0,-15],[-12.5,-18]);poly(g,'#fbf8f2',[-4.6,-53.6],[4.6,-53.6],[0,-39]);line(g,V,1.2,[-5,-53],[0,-38.5],[5,-53]);for(const y of[-33,-26])ell(g,0,y,1.4,1.4,VN);
 poly(g,'#d6293c',[0,-50],[-8,-54.5],[-8,-45.5]);poly(g,'#d6293c',[0,-50],[8,-54.5],[8,-45.5]);ell(g,0,-50,2.4,2.4,'#a3162a')};
/** Người chia bài: khách của quán mặc thêm gi lê đen, nơ đỏ. */
const nhaCai=(g,i,x,y,t,calm,o={})=>nguoi(g,'c'+i,CB[i],x,y,t,i*2,calm,o,gile);
const khach=(g,k,x,y,t,calm,o={})=>nguoi(g,'k'+k,k<100?GUESTS[k]:KV[k-100],x,y,t,k%7,calm,o);

// ---- bàn roulette
const SO=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],DO=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const mauSo=n=>n?DO.has(n)?'#d02b38':'#241f2a':'#1fa35c';
const banh=()=>san('banh',124,124,62,62,g=>{ell(g,0,0,60,60,VD);ell(g,0,0,58,58,V);const s=TAU/37;SO.forEach((n,i)=>{const a=(i-.5)*s;g.fillStyle=mauSo(n);g.beginPath();g.moveTo(0,0);g.arc(0,0,55,a,a+s);g.fill();line(g,'#f3cf7a',.9,[Math.cos(a)*30,Math.sin(a)*30],[Math.cos(a)*55,Math.sin(a)*55]);g.save();g.rotate(i*s);g.translate(48.5,0);g.rotate(1.5708);text(g,n,0,0,7,'#fff');g.restore()});
 ring(g,0,0,41,41,'#f3cf7a',1.2);ell(g,0,0,30,30,'#6b3517');ell(g,0,0,28,28,'#9a5527');for(let i=0;i<4;i++){const a=i*TAU/4;line(g,V,4,[0,0],[Math.cos(a)*21,Math.sin(a)*21]);ell(g,Math.cos(a)*21,Math.sin(a)*21,3.6,3.6,VN)}});
const chanBan=(g,w)=>{ell(g,3,3,w*.47,13,'#2a071266');for(const s of[-1,1]){rr(g,s*w*.3-15,-32,30,32,[0,0,7,7],'#5a2814');rr(g,s*w*.3-11,-32,8,29,3,'#8a4a24');rr(g,s*w*.3-18,-6,36,7,3,V)}};
// mặt bàn: viền gỗ, chỉ vàng, nỉ. hinh(g,đệm,dy) dựng đường viền
const mat=(g,hinh,A=NI,B=NID,day=14)=>{g.fillStyle='#4a2010';for(let d=day;d>9;d-=5){hinh(g,0,d);g.fill()}g.fillStyle='#6f3518';for(let d=day-5;d>0;d-=5){hinh(g,0,d);g.fill()}g.strokeStyle=V;g.lineWidth=2;hinh(g,1,day-3);g.stroke();g.fillStyle='#a05a2a';hinh(g,0,0);g.fill();g.fillStyle='#c07c40';hinh(g,3,-1);g.fill();g.fillStyle=V;hinh(g,7,0);g.fill();g.fillStyle=B;hinh(g,8.6,0);g.fill();g.fillStyle=A;hinh(g,9.6,1.6);g.fill()};
const hop=(w,r)=>(g,d,dy)=>{g.beginPath();g.roundRect(-w/2+d,-94+d*.8+dy,w-d*2,64-d*1.6,Math.max(4,r-d))};
const nua=w=>(g,d,dy)=>{const a=w/2-d,y=-94+d*.8+dy,h=66-d*1.7;g.beginPath();g.moveTo(-a+7,y);g.lineTo(a-7,y);g.quadraticCurveTo(a,y,a,y+7);g.bezierCurveTo(a-2,y+h*.78,a*.56,y+h,0,y+h);g.bezierCurveTo(-a*.56,y+h,-a+2,y+h*.78,-a,y+7);g.quadraticCurveTo(-a,y,-a+7,y);g.closePath()};
const BX=w=>-w/2+68; // tâm bánh quay
const banRou=w=>san('rou'+w,w+20,130,w/2+10,116,g=>{chanBan(g,w);mat(g,hop(w,26));
 const x=BX(w);ell(g,x,-60,57,28,'#0a4a3a');ell(g,x,-63,56,27.5,'#5a2814');ell(g,x,-65,55,27,'#a05a2a');ell(g,x,-65,51,25,'#3a1a0c');
 const x0=x+66,x1=w/2-17,n=9,cw=(x1-x0-9)/n,y0=-83,ch=9.6;poly(g,'#1fa35c',[x0,y0+ch*1.5],[x0+8,y0],[x0+8,y0+ch*3]);text(g,'0',x0+5,y0+ch*1.5+.8,6.4,'#fff');for(let i=0;i<n;i++)for(let j=0;j<3;j++){rr(g,x0+9+i*cw+.5,y0+j*ch+.5,cw-1,ch-1,1,mauSo(i*3+3-j));if(cw>10)text(g,i*3+3-j,x0+9+(i+.5)*cw,y0+(j+.5)*ch+.8,6.4,'#fff')}rs(g,x0+9,y0,cw*n,ch*3,1,VN,.8);
 const L=[['#d02b38',0],['#241f2a',1],['',2]],bw=cw*n/3;for(const[c,i]of L){rs(g,x0+9+i*bw,y0+ch*3+1.5,bw,10,1,VN,.8);if(c)poly(g,c,[x0+9+(i+.5)*bw,y0+ch*3+2.6],[x0+9+(i+.5)*bw+9,y0+ch*3+6.5],[x0+9+(i+.5)*bw,y0+ch*3+10.4],[x0+9+(i+.5)*bw-9,y0+ch*3+6.5]);else text(g,'1-18',x0+9+(i+.5)*bw,y0+ch*3+7.2,7,VN)}
 chips(g,x0+9+cw*5.5,y0+ch*1.6,4,0);chips(g,x0+9+cw*7.5,y0+ch*2.6,3,2);chips(g,x0+9+cw*6.6,y0+ch*4,5,3);chips(g,x0+9+cw*8.5,y0+ch*.8,2,4);chips(g,x0+9+cw*2.5,y0+ch*1.6,2,1)});
const veRou=(g,o,t,calm)=>{g.save();g.translate(o.x,o.y);dan(g,banRou(o.w));const x=BX(o.w),a=calm?.4:t*.55;g.save();g.translate(x,-66);g.scale(.8,.385);g.rotate(a);dan(g,banh());g.restore();
 ell(g,x,-68,7,3.6,VD);rr(g,x-2.5,-80,5,12,2,V);ell(g,x,-81,4.4,3.8,VN);const q=calm?2.2:-t*1.7;ell(g,x+Math.cos(q)*46,-66+Math.sin(q)*22,3,2.6,'#fff');g.restore()};

// ---- bàn blackjack
const banBj=w=>san('bj'+w,w+20,130,w/2+10,116,g=>{ell(g,3,3,w*.36,12,'#2a071266');rr(g,-24,-34,48,34,[0,0,9,9],'#5a2814');rr(g,-18,-34,11,31,3,'#8a4a24');rr(g,-32,-7,64,8,4,V);mat(g,nua(w));
 g.strokeStyle='#ffe9a8bb';g.lineWidth=1.4;for(const r of[.6,.68]){g.beginPath();g.ellipse(0,-90,w*.5*r,50*r,0,.12,3.02);g.stroke()}
 // khay chip của nhà cái
 rr(g,-34,-88,68,10,3,'#0b3f33');for(let i=0;i<8;i++)rr(g,-31+i*8,-86.500,6.500,7,2,CHIP[i%6]);
 card(g,-w*.27,-77,2,'A',-.08,.92);card(g,-w*.27+11,-76,0,'K',.08,.92);card(g,w*.25,-77,-1,'',0,.92);card(g,w*.25+12,-76,3,'J',.1,.92);
 for(const s of[-1,1]){for(const[a,b]of[[.36,-65],[.2,-50]]){ring(g,s*w*a,b,9,5,VN,1.2)}chips(g,s*w*.36,-65,s<0?5:3,s<0?0:3);chips(g,s*w*.2,-50,s<0?3:4,s<0?1:5)}
 ring(g,0,-46,9,5,VN,1.2);card(g,-w*.2-19,-55,1,'10',-.25,.8);card(g,w*.2+18,-55,0,'7',.25,.8);
 text(g,'BLACKJACK 3:2',0,-68,9,'#ffe08a')});
// ---- bàn baccarat
const banBac=w=>san('bac'+w,w+20,130,w/2+10,116,g=>{chanBan(g,w);mat(g,hop(w,32));
 const O=[['CON','#3f8fe0'],['HOÀ','#38c07a'],['CÁI','#e2485a']],a=(w-78)/3;O.forEach(([s,c],i)=>{const x=(i-1)*a;rr(g,x-a/2+2,-66,a-4,21,5,'#0d5745');rs(g,x-a/2+2,-66,a-4,21,5,c,1.6);text(g,s,x+(i-1)*a*.08,-54.500,13,i===1?'#8af0b8':i?'#ffa0aa':'#a6d2ff')});
 card(g,-w*.27,-77,0,'9',-.05,.92);card(g,-w*.27+13,-77,2,'8',.05,.92);card(g,w*.2,-77,1,'6',-.05,.92);card(g,w*.2+13,-77,3,'Q',.05,.92);
 rr(g,w*.355,-88,22,13,3,'#241f2a');rr(g,w*.355+2,-86,13,8,1,'#fffdf5');rr(g,-22,-87,44,9,3,'#0b3f33');for(let i=0;i<5;i++)rr(g,-19+i*8,-85.500,6.500,6,2,CHIP[i]);
 chips(g,-w*.415,-56,5,1);chips(g,-w*.35,-39,3,0);chips(g,w*.415,-56,6,0);chips(g,w*.33,-38.500,2,5)});

// ---- bàn 3 lá: nỉ tím
const banTc=w=>san('tc'+w,w+20,130,w/2+10,116,g=>{ell(g,3,3,w*.36,12,'#2a071266');rr(g,-24,-34,48,34,[0,0,9,9],'#5a2814');rr(g,-18,-34,11,31,3,'#8a4a24');rr(g,-32,-7,64,8,4,V);mat(g,nua(w),'#5b3fb0','#40298a');
 rr(g,-34,-88,68,10,3,'#2c1a66');for(let i=0;i<8;i++)rr(g,-31+i*8,-86.500,6.500,7,2,CHIP[(i+2)%6]);
 [['Q',2],['K',2],['A',2]].forEach(([s,k],i)=>card(g,-w*.33+i*11,-76,k,s,(i-1)*.09,.92));for(let i=0;i<3;i++)card(g,w*.33-22+i*11,-76,-1,'',(i-1)*.09,.92);
 text(g,'3 LÁ',0,-68,11,'#ffe08a');for(const s of[-1,1]){const x=s*w*.235;rs(g,x-19,-60,17,11,2,VN,1.200);text(g,'ANTE',x-10.500,-54,5.600,VN);rs(g,x+2,-60,17,11,2,VN,1.200);text(g,'PLAY',x+10.500,-54,5.600,VN);chips(g,x-10.500,-54,s<0?4:2,s<0?0:5);if(s<0)chips(g,x+10.500,-54,3,3)}
 ring(g,0,-45,10,5.500,VN,1.200);suit(g,1,0,-45,.700,'#ffb0c0')});
// ---- bàn craps: bồn dài thành cao
const xx=(g,x,y,z,n,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(z,z);rr(g,-6,-5,14,15,3,'#00000044');rr(g,-7,-3,14,12,2.500,'#a3162a');rr(g,-7,-8,14,12,2.500,'#ef3a48');for(const[a,b]of n===5?[[-4,-5.300],[4,-5.300],[0,-2],[-4,1.300],[4,1.300]]:[[-3.500,-4.800],[3.500,.800]])ell(g,a,b,1.500,1.300,'#fff');ell(g,0,6.200,1.600,1.200,'#fff');g.restore()};
const banCr=w=>san('cr'+w,w+20,136,w/2+10,118,g=>{ell(g,3,3,w*.49,13,'#2a071277');for(const s of[-1,0,1]){rr(g,s*w*.32-14,-22,28,22,[0,0,6,6],'#4a2010');rr(g,s*w*.32-17,-5,34,6,3,V)}const f=hop(w,30);mat(g,f,NI,NID,30);
 // ô chữ nhật vàng trên thành trước
 for(let i=0,n=7;i<n;i++){const a=(w-76)/n;rs(g,-w/2+38+i*a+3,-25.500,a-6,13,3,V,1.400);suit(g,i%4,-w/2+38+(i+.5)*a,-19,.8,V)}
 // lòng bồn: thành cao su ở phía sau
 g.save();f(g,8.600,0);g.clip();rr(g,-w/2,-92,w,17,0,'#0a4637');for(let x=-w/2;x<w/2;x+=8){poly(g,'#12705a',[x,-76],[x+4,-86],[x+8,-76]);poly(g,'#1b9073',[x,-76],[x+4,-86],[x+4,-76])}rr(g,-w/2,-76,w,1.600,0,VN);g.restore();
 const a=w-62,x=-a/2;rs(g,x,-72,a*.3,14,2,VN,1.200);['4','5','SIX','8','9','10'].forEach((s,i)=>{const q=a*.3/6;if(i)line(g,VN,.8,[x+i*q,-71],[x+i*q,-59]);text(g,s,x+(i+.5)*q,-64.500,s.length>2?5.500:7,i%2?'#ffd968':'#fff')});
 rs(g,x+a*.68,-72,a*.32,14,2,VN,1.200);text(g,'FIELD',x+a*.84,-64.500,11,'#ffd968');
 rs(g,x-4,-55.500,a+8,12.500,6,VN,1.300);for(const s of[-1,1])text(g,'PASS LINE',s*a*.29,-48.600,10.500,'#fff');
 chips(g,x+a*.45,-50,4,0);chips(g,x+a*.93,-60,3,2);chips(g,x+a*.07,-46.500,5,3);chips(g,x+a*.62,-65,2,5);xx(g,x+a*.385,-65,1.150,5,-.2);xx(g,x+a*.475,-66,1.150,2,.25);});

// ---- máy slot
const HINH=[g=>{text(g,'7',0,1.500,22,'#8c1220');text(g,'7',0,0,22,'#ef3340')},g=>{line(g,'#3f9b4a',1.800,[-4,3],[1,-8],[5,3]);ell(g,-4.500,4,4.300,4.300,'#d92b3c');ell(g,5,4,4.300,4.300,'#d92b3c');ell(g,-5.800,2.600,1.200,1.200,'#ffb0b8');ell(g,3.700,2.600,1.200,1.200,'#ffb0b8');ell(g,4,-7.500,4,2,'#5cb85c',-.3)},
 g=>{poly(g,'#4fb8ee',[-8,-3],[-4.500,-7.500],[4.500,-7.500],[8,-3],[0,8]);poly(g,'#c9f0ff',[-4.500,-7.500],[4.500,-7.500],[3,-3],[-3,-3]);poly(g,'#8fdcfb',[-3,-3],[3,-3],[0,8])},g=>{ell(g,0,-1.500,6,6.500,'#f4b52e');rr(g,-8,3,16,3.600,1.800,'#d9901c');ell(g,0,7.600,2,1.800,'#a8641a');ell(g,-2.200,-3.500,1.500,2.600,'#fff0b8')},
 g=>{for(const[a,b]of[[-3.800,-3],[3.800,-3],[-3.800,3.500],[3.800,3.500]])ell(g,a,b,4.200,4,'#35b065');line(g,'#1f7d45',1.800,[0,1],[2,9])}];
const dai=()=>san('dai',18,24*6,9,12,g=>{g.fillStyle='#fffdf4';g.fillRect(-9,-12,18,150);for(let i=0;i<6;i++){g.save();g.translate(0,i*24);g.scale(.84,.84);HINH[i%5](g);g.restore()}});
const MAU=[['#c9283c','#7d1226'],['#2c62c4','#173a80'],['#8a3fb5','#512070'],['#189069','#0c5941']];
const MW=58,MH=126;
const mayTinh=(i,a0)=>san('may'+i+a0,MW+16,MH+14,MW/2+4,MH+6,g=>{const[a,b]=MAU[i%4],w=MW-6;ell(g,3,1,w*.54,6,'#2a071266');rr(g,-w/2,-MH+14,w,MH-14,[13,13,5,5],b);rr(g,-w/2,-MH+14,w-6,MH-16,[13,10,5,5],a);rr(g,-w/2+3,-MH,w-6,27,[13,13,4,4],V);rr(g,-w/2+6,-MH+3,w-12,20,[10,10,3,3],RD);
 text(g,['LỘC','VÀNG','777','JACK'][i%4],0,-MH+14.500,11.500,'#ffe27a');
 rr(g,-w/2+3,-MH+29,w-6,32,5,V);rr(g,-w/2+5.500,-MH+31.500,w-11,27,3,'#231a22');
 poly(g,b,[-w/2,-60],[w/2,-60],[w/2+4,-47],[-w/2-4,-47]);rr(g,-w/2-4,-48,w+8,5,2,V);for(let q=0;q<3;q++){ell(g,-14+q*11,-54,4,2.800,'#00000055');ell(g,-14+q*11,-55,4,2.800,['#ffd23c','#fff','#ff7a86'][q])}ell(g,18,-54.500,5.500,3.600,'#fff');ell(g,18,-55.500,5,3.200,'#ff4b57');
 rr(g,-w/2+6,-40,w-12,20,4,b);suit(g,i%4,0,-30,1.500,'#ffd968');rr(g,-w/2+8,-15,w-16,9,4,V);rr(g,-w/2+11,-13,w-22,6,3,'#2a1a20');for(let q=0;q<4;q++)ell(g,-10+q*6.500,-9.500,3.200,1.800,'#ffd968');rr(g,-w/2-1,-4,w+2,5,2,VD);
 for(let q=0;q<5;q++)ell(g,-18+q*9,-MH+25.500,1.800,1.800,(q+a0)%2?'#fffbe0':'#b5701c');rr(g,w/2,-84,4,30,2,'#c9ced8');ell(g,w/2+2,-86,5,5,'#e2343f');ell(g,w/2+.6,-87.500,1.600,1.600,'#ffc2c6')});
/** Dãy máy: mỗi máy tự quay rồi dừng, lệch nhau. */
const veMay=(g,o,t,calm)=>{g.save();g.translate(o.x,o.y);g.scale(o.k,o.k);const D=dai();for(let i=0;i<4;i++){g.save();g.translate((i-1.5)*(MW+2),0);const T=calm?3:(t+i*1.35)%5.4,v=calm?i:Math.floor((t+i*1.35)/5.4)+i,an=!calm&&T>2.4&&v%3===0;dan(g,mayTinh(i,nhip(t+i*.3,calm,an?9:3)));for(let r=0;r<3;r++){const dung=1.3+r*.5,chay=T<dung,den=(v*7+r*(v%3?3:0)+i)%5,p=chay?(den*24+(dung-T)*(130+r*8))%120:den*24;
  // cửa sổ cao 24: dải có 5 hình cộng hình đầu lặp lại
  g.drawImage(D.c,0,p*NET,18*NET,24*NET,-21+r*14.200,-MH+33,13.400,24)}
 g.fillStyle='#e2343fbb';g.fillRect(-21,-MH+44.400,42,1.300);ell(g,0,-MH-3,4.500,3.600,an&&(t*8|0)%2?'#fff6b0':'#e2343f');g.restore()}g.restore()};
const bienSlot=a0=>san('bslot'+a0,150,56,75,28,g=>{for(let i=0;i<11;i++){const a=3.35+i*.272;line(g,i%2?V:'#d6293c',4,[Math.cos(a)*40,8+Math.sin(a)*14],[Math.cos(a)*64,8+Math.sin(a)*29])}rr(g,-58,-13,116,34,14,VD);rr(g,-58,-14,116,33,14,V);rr(g,-53,-9,106,23,10,RD);text(g,'SLOT',0,4.500,24,'#2a0712');text(g,'SLOT',0,3,24,'#ffd968');for(let i=0;i<8;i++){const x=-45+i*12.900;ell(g,x,-11.500,1.900,1.900,(i+a0)%2?'#fffbe0':'#c98a2a');ell(g,x,16.500,1.900,1.900,(i+a0)%2?'#c98a2a':'#fffbe0')}});

// ---- máy video poker: thân đen vàng, màn hình ngang hiện 5 lá
const PW=78,PH=116,TAY=[['10',0,'J',0,'Q',0,'K',0,'A',0],['8',2,'8',0,'8',3,'K',1,'K',2],['A',2,'A',1,'4',3,'9',0,'2',2],['5',3,'6',0,'7',2,'8',1,'9',3]];
const la5=()=>san('la5',62,20*5,0,0,g=>{for(let h=0;h<5;h++)for(let i=0;i<5;i++){const x=i*12.400+.6,y=h*20+1;if(h===4){rr(g,x,y,11.200,18,2,'#fff');rr(g,x+1.200,y+1.200,8.800,15.600,1.200,'#c22a4a');suit(g,1,x+5.600,y+9,.8,'#ffd98a')}else{const s=TAY[h][i*2],k=TAY[h][i*2+1],c=k<2?'#d5303a':'#25202b';rr(g,x,y,11.200,18,2,'#fffdf5');text(g,s,x+5.600,y+5.800,8,c);suit(g,k,x+5.600,y+13,.72,c)}}});
const mayPk=(i,a0)=>san('pk'+i+a0,PW+14,PH+12,PW/2+7,PH+5,g=>{const c=['#c22a4a','#2f6fd0','#8a4fc0','#189069'][i%4],w=PW-6;ell(g,3,1,w*.53,6,'#2a071277');
 poly(g,'#17141f',[-w/2+4,-46],[w/2-4,-46],[w/2-1,-2],[-w/2+1,-2]);rr(g,-w/2+8,-38,w-16,30,4,'#2b2638');rs(g,-w/2+8,-38,w-16,30,4,c,1.800);suit(g,i%4,0,-23,1.700,V);rr(g,-w/2-1,-4,w+2,5,2,VD);
 rr(g,-w/2,-PH,w,62,[10,10,4,4],V);rr(g,-w/2+2.500,-PH+2.500,w-5,57,[8,8,3,3],'#1d1926');rr(g,-w/2+5,-PH+5,w-10,13,[6,6,2,2],c);text(g,['ROYAL','FULL','ĐÔI','SẢNH'][i%4],0,-PH+12,10,'#fff6d8');for(const s of[-1,1])ell(g,s*(w/2-11),-PH+11.500,2,2,(a0?s>0:s<0)?'#fffbe0':'#c98a2a');
 rr(g,-w/2+4,-PH+20,w-8,37,3,'#123a8a');rr(g,-w/2+4,-PH+20,w-8,11,3,'#0c2a68');for(let q=0;q<3;q++)rr(g,-28+q*20,-PH+23,14,1.800,1,'#ffd968');for(let q=0;q<3;q++)rr(g,-28+q*20,-PH+26.500,10,1.800,1,'#9fc4ff');
 poly(g,'#2b2638',[-w/2,-54],[w/2,-54],[w/2+4,-43],[-w/2-4,-43]);rr(g,-w/2-4,-44,w+8,4,2,V);for(let q=0;q<5;q++)rr(g,-27+q*9.500,-51.500,7.500,4.600,1.500,q===2?'#ffd23c':'#e8e4f0');ell(g,26,-49,5,3,'#ff4b57')});
const vePk=(g,o,t,calm)=>{g.save();g.translate(o.x,o.y);g.scale(o.k,o.k);const L=la5();for(let i=0;i<3;i++){const x=(i-1)*(PW+4),T=calm?4:(t+i*1.9)%6,h=calm?i:(Math.floor((t+i*1.9)/6)+i)%4,m=mayPk(i,nhip(t+i*.4,calm,2));g.drawImage(m.c,x-m.ax,-m.ay,m.w,m.h);
  const n=Math.max(0,Math.min(5,Math.floor((T-.8)/.28))),q=12.400;if(n)g.drawImage(L.c,0,h*20*NET,n*q*NET,20*NET,x-31,-PH+34.500,n*q,20);if(n<5)g.drawImage(L.c,n*q*NET,80*NET,(5-n)*q*NET,20*NET,x-31+n*q,-PH+34.500,(5-n)*q,20)}g.restore()};

// ---- vòng quay may mắn: 24 múi
const MUI=[2,4,2,6,2,12,2,4,2,6,4,48,2,4,2,6,2,4,12,2,6,4,2,24],MM={2:'#e8b23a',4:'#2f6fd0',6:'#2a9a5c',12:'#8a3fb5',24:'#e8743a',48:'#d6293c'},BR=88,BY=-138;
const vong=()=>san('vong',BR*2+4,BR*2+4,BR+2,BR+2,g=>{ell(g,0,0,BR,BR,VD);ell(g,0,0,BR-1.500,BR-1.500,V);ell(g,0,0,BR-9,BR-9,'#fff3cf');const s=TAU/24;MUI.forEach((n,i)=>{const a=(i-.5)*s;g.fillStyle=MM[n];g.beginPath();g.moveTo(0,0);g.arc(0,0,BR-10,a,a+s);g.fill();line(g,'#ffe9a8',1.300,[0,0],[Math.cos(a)*(BR-10),Math.sin(a)*(BR-10)]);g.save();g.rotate(i*s+1.5708);text(g,'x'+n,0,-BR+21,n>9?11:13,'#fff');suit(g,i%4,0,-BR+36,.8,'#ffffff99');g.restore();ell(g,Math.cos(a)*(BR-5),Math.sin(a)*(BR-5),2.800,2.800,i%2?'#fff':'#d6293c')});
 ell(g,0,0,30,30,VD);ell(g,0,0,28,28,V);ell(g,0,0,23,23,RD);for(let i=0;i<5;i++){const a=i*TAU/5-1.5708,b=a+TAU/10;poly(g,'#ffd968',[0,0],[Math.cos(a-.35)*8,Math.sin(a-.35)*8],[Math.cos(a)*17,Math.sin(a)*17],[Math.cos(b-.28)*8,Math.sin(b-.28)*8])}ell(g,0,0,5,5,VN)});
const buc=()=>san('buc',250,290,125,276,g=>{ell(g,3,2,116,11,'#1a062a77');rr(g,-112,-18,224,18,[4,4,8,8],'#4a2010');rr(g,-112,-18,224,5,3,V);for(let i=0;i<13;i++)ell(g,-102+i*17,-7,2.600,2.600,i%2?VN:'#d6293c');rr(g,-88,-34,176,17,[8,8,2,2],'#8a1f38');rr(g,-88,-34,176,4,2,V);
 // khung vòm đỡ vòng quay
 g.lineCap='butt';for(const[c,w]of[[VD,15],[V,10],['#8a1f38',4]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-BR-9,-32);g.lineTo(-BR-9,BY);g.arc(0,BY,BR+9,Math.PI,TAU);g.lineTo(BR+9,-32);g.stroke()}rr(g,-12,BY,24,-BY-30,3,VD);rr(g,-8,BY,9,-BY-30,2,V)});
const veVong=(g,o,t,calm)=>{g.save();g.translate(o.x,o.y);dan(g,buc());g.save();g.translate(0,BY);g.rotate(calm?.12:t*.32);dan(g,vong());g.restore();
 const a=nhip(t,calm,3);for(let i=0;i<9;i++){const q=Math.PI+(i*2+a)*Math.PI/17;ell(g,Math.cos(q)*(BR+9),BY+Math.sin(q)*(BR+9),3,3,'#fffbe0')}
 g.save();g.translate(0,BY-BR-24);dan(g,bien('VÒNG QUAY',a,false));g.restore();poly(g,'#7a1020',[-10,BY-BR-9],[10,BY-BR-9],[0,BY-BR+15]);poly(g,'#ef3a48',[-8,BY-BR-9],[8,BY-BR-9],[0,BY-BR+11]);ell(g,0,BY-BR-6,3,3,VN);g.restore()};

// ---- sofa, bàn rượu, tháp ly, dây nhung
const sofa=v=>san('sofa'+v,190,92,95,80,g=>{const[a,b,c]=v?['#5b3fa8','#432c86','#7a5cc8']:['#b3243c','#86152b','#d2475c'];ell(g,3,2,86,9,'#1a062a66');for(const s of[-1,1])rr(g,s*66-4,-9,8,10,2,VD);rr(g,-74,-62,148,50,[24,24,8,8],b);rr(g,-70,-59,140,44,[21,21,6,6],a);for(let i=0;i<5;i++)for(let j=0;j<2;j++)ell(g,-48+i*24,-48+j*12,2,2,V);rs(g,-73,-61,146,48,[23,23,8,8],V,1.800);for(const s of[-1,1])rr(g,s*31-31,-31,62,15,6,c);rr(g,-72,-18,144,11,5,b);for(const s of[-1,1]){rr(g,s*76-12,-38,24,32,[11,11,5,5],a);ell(g,s*76,-29,7,7,b);ring(g,s*76,-29,7,7,V,1.500)}
 g.save();g.translate(-42,-32);g.rotate(-.2);rr(g,-10,-10,20,18,5,V);suit(g,2,0,-1,1,b);g.restore()});
const banRuou=v=>san('ruou'+v,74,84,37,76,g=>{ell(g,2,1,22,6,'#1a062a66');ell(g,0,-1,15,5,VD);rr(g,-3,-40,6,40,2,V);ell(g,0,-40,27,9.500,VD);ell(g,0,-42,27,9.500,'#fffaf0');const ly=(x,y,c)=>{poly(g,c,[x-5,y-13],[x+5,y-13],[x,y-6]);line(g,'#b8c8d8',1.200,[x-5,y-13],[x,y-6],[x+5,y-13]);line(g,'#b8c8d8',1.300,[x,y-6],[x,y])};if(v){rr(g,-5,-62,10,20,3,'#2a7a4a');rr(g,-2,-70,4,10,1,'#2a7a4a');rr(g,-2.500,-71,5,5,1,V);rr(g,-5,-55,10,7,0,VN)}else{ell(g,0,-50,4,8,'#ffd96a66');rr(g,-2,-52,4,9,1,'#fffaf0');ell(g,0,-54,1.800,3.200,'#ffb84a')}ly(-14,-41,'#ffb03a');ly(14,-40,'#ff8fa8')});
const thap=()=>san('thap',110,150,55,142,g=>{ell(g,3,2,40,9,'#1a062a66');poly(g,'#efe2f5',[-36,-36],[36,-36],[40,0],[-40,0]);for(let i=0;i<5;i++)poly(g,'#d8c2e6',[-30+i*14,-34],[-26+i*14,-34],[-28+i*16,-1],[-34+i*16,-1]);ell(g,0,-37,38,11,VD);ell(g,0,-39,38,11,'#fffaf0');for(let r=0;r<4;r++){const n=4-r,y=-42-r*21;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*16;g.fillStyle='#ffdf8acc';g.beginPath();g.moveTo(x-6.500,y-19);g.quadraticCurveTo(x-6,y-9,x,y-8);g.quadraticCurveTo(x+6,y-9,x+6.500,y-19);g.fill();line(g,'#fff',1.300,[x-7,y-21],[x-5,y-11],[x,y-8],[x,y],[x-4,y]);line(g,'#fff',1.300,[x+7,y-21],[x+5,y-11],[x,y-8],[x,y],[x+4,y]);ell(g,x-2.500,y-15,1,2,'#fff')}}});
const veCot=g=>{ell(g,2,1,11,4,'#1a062a66');ell(g,0,-2,9,3.600,VD);ell(g,0,-3.500,9,3.600,V);rr(g,-2.500,-44,5,41,2,V);rr(g,-1.500,-44,1.600,41,1,VN);ell(g,0,-46,5,5,VD);ell(g,-.500,-47,4.200,4.200,VN)};

// ---- quầy bar, cây
const quay=w=>san('quay'+w,w+20,84,w/2+10,76,g=>{ell(g,3,2,w*.51,8,'#2a071266');rr(g,-w/2,-50,w,50,6,'#5a2814');rr(g,-w/2+2,-50,w-4,46,5,'#7d3f1e');const n=Math.round(w/44),a=(w-12)/n;for(let i=0;i<n;i++){rs(g,-w/2+9+i*a,-41,a-6,31,4,V,1.600);suit(g,i%4,-w/2+6+(i+.5)*a,-25.500,1.200,V)}rr(g,-w/2,-5,w,6,2,VD);rr(g,-w/2-6,-58,w+12,11,5,'#3a1a10');rr(g,-w/2-6,-59,w+12,7,4,'#f3e4d2');
 const ly=(x,c)=>{poly(g,c,[x-6,-73],[x+6,-73],[x,-65]);line(g,'#fff',1.200,[x-6,-73],[x,-65],[x+6,-73]);line(g,'#fff',1.400,[x,-65],[x,-59]);line(g,'#fff',1.600,[x-4,-59],[x+4,-59])};ly(-w*.36,'#ff8fa8');ly(-w*.36+17,'#8fe0c0');chips(g,w*.3,-57,5,0,6);chips(g,w*.3+14,-56.500,7,1,6);chips(g,w*.3+27,-57,3,3,6)});
const cay=()=>san('cay',80,110,40,104,g=>{ell(g,3,2,21,6,'#2a071266');for(let i=0;i<9;i++){const a=-2.900+i*.335,q=i%2;line(g,q?'#3fa56a':'#1f7a52',6,[0,-34],[Math.cos(a)*18,-62+Math.sin(a)*18],[Math.cos(a)*32,-58+Math.sin(a)*34])}poly(g,V,[-16,-36],[16,-36],[11,0],[-11,0]);poly(g,VN,[-11,-36],[-6,-36],[-4,0],[-8,0]);rr(g,-18,-40,36,7,3,VD);rr(g,-18,-41,36,5,3,V)});

/** Đèn chùm, đáy cách trần chừng 62*z. */
const denChum=(g,x,z)=>{g.save();g.translate(x,30);g.scale(z,z);const q=g.createRadialGradient(0,30,4,0,30,90);q.addColorStop(0,'#ffeaa070');q.addColorStop(1,'#ffeaa000');g.fillStyle=q;g.fillRect(-90,-60,180,180);line(g,V,2.500,[0,-10],[0,16]);ell(g,0,16,5,4,VN);
 for(const[w,y,n]of[[24,20,5],[42,34,8]]){for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*2*w;line(g,V,1.800,[0,y-8],[a*.6,y+5],[a,y]);for(let j=0;j<3;j++)ell(g,a,y+6+j*5,2-.4*j,2.600-.4*j,j%2?'#cfeaf5':'#fff');rr(g,a-1.600,y-8,3.200,8,1,'#fffaf0');ell(g,a,y-11,5,6.500,'#ffd96a66');ell(g,a,y-11,2.400,3.800,'#fff3b8')}g.strokeStyle=V;g.lineWidth=2.600;g.beginPath();g.ellipse(0,y,w,6,0,0,3.142);g.stroke()}
 for(let i=0;i<7;i++){const a=(i-3)*8;line(g,'#e8f6fb',1.600,[a*1.500,42],[a*.8,50],[0,58])}poly(g,'#fff',[0,54],[5,60],[0,68],[-5,60]);poly(g,'#bfe3f0',[0,54],[5,60],[0,68]);g.restore()};
const rem=(g,x,y,w,h,d,C=['#a3182f','#c62a42'])=>{for(let i=0;i<5;i++){const a=w/5;g.fillStyle=C[i%2?0:1];g.beginPath();g.moveTo(x+d*i*a,y);g.lineTo(x+d*(i+1)*a+d,y);g.quadraticCurveTo(x+d*(i+1)*a*.82,y+h*.5,x+d*(i+1)*a*.42,y+h*.62);g.lineTo(x+d*(i+1)*a*.6,y+h);g.lineTo(x+d*i*a*.6-(i?0:0),y+h);g.lineTo(x+d*i*a*.42,y+h*.62);g.quadraticCurveTo(x+d*i*a*.82,y+h*.5,x+d*i*a,y);g.fill()}rr(g,Math.min(x,x+d*w*.44),y+h*.6,w*.44,5,2,V)};

const dien=(g,x0,x1,y,v)=>{const w=x1-x0,N=Math.max(3,Math.round(w/44));for(let i=0;i<N;i++){const a=x0+i*w/N,q=w/N;g.fillStyle=v?i%2?'#5b2fa0':'#6f3fb8':i%2?'#a3182f':'#b8213a';g.beginPath();g.moveTo(a,y-6);g.lineTo(a+q,y-6);g.quadraticCurveTo(a+q*.5,y+30,a,y-6);g.fill();g.strokeStyle=V;g.lineWidth=2.400;g.beginPath();g.moveTo(a,y-5);g.quadraticCurveTo(a+q*.5,y+30,a+q,y-5);g.stroke()}};
const day=w=>san('day'+Math.round(w),w+32,66,w/2+16,60,g=>{const n=3,a=w/(n-1);for(let i=0;i<n-1;i++)for(const[c,q,d]of[['#7a1228',8,1.500],['#d2344c',5,0]]){g.strokeStyle=c;g.lineWidth=q;g.lineCap='round';g.beginPath();g.moveTo(-w/2+i*a+3,-42+d);g.quadraticCurveTo(-w/2+(i+.5)*a,-8+d,-w/2+(i+1)*a-3,-42+d);g.stroke()}for(let i=0;i<n;i++){g.save();g.translate(-w/2+i*a,0);veCot(g);g.restore()}});

export const casino={id:'casino',n:'Casino',price:0,say:'Đèn vàng lấp lánh, thử vận may chút thôi nhé.',
 layout({W,H,HZ}){const b=HZ+72,D=H-b,k=cl(b/238,.96,1.24),giua=b+Math.max(212,D*.46),truoc=b+D*(D<460?.86:.8),r=v=>Math.round(v),f=cl(W/2350,.92,1.12);
  return{D:H-HZ,b,k,vip:W*.515,
   exit:{x:W*.05,y:b+4,w:104,h:Math.min(150,b-62)},may:{x:W*.25,y:b+14,w:r(4*(MW+2)*k+6),h:r((MH+38)*k),k},
   bj:{x:W*.115,y:giua,w:r(cl(236*f,216,256)),h:208},rou:{x:W*.265,y:truoc,w:r(cl(310*f,284,340)),h:208},bac:{x:W*.425,y:giua,w:r(cl(286*f,264,310)),h:208},
   vp:{x:W*.675,y:b+14,w:r(3*(PW+4)*k+4),h:r((PH+36)*k),k},big:{x:W*.88,y:Math.max(b+54,314),w:230,h:268},
   tc:{x:W*.607,y:giua,w:r(cl(236*f,216,256)),h:208},cr:{x:W*.755,y:truoc,w:r(cl(350*f,322,380)),h:208},
   bar:{x:W*.425,y:b+14,w:r(cl(W*.115,236,330))},cot:[.085,.165,.345,.505,.585,.765,.992].map(v=>v*W),cong:{x:W*.545,w:Math.min(W*.056,130)},
   sofa:[{x:W*.095,y:truoc+4,v:0},{x:W*.905,y:truoc+4,v:1}],ruou:[{x:W*.155,y:truoc-6,v:0},{x:W*.375,y:truoc+2,v:0},{x:W*.44,y:truoc+14,v:1},{x:W*.61,y:truoc+8,v:1},{x:W*.96,y:truoc-8,v:1}],
   cay:[{x:W*.03,y:truoc-20},{x:W*.79,y:b+26},...(W>2200?[{x:W*.352,y:b+26}]:[]),{x:W*.982,y:truoc-30},...(D>500?[{x:W*.196,y:b+D*.3},{x:W*.33,y:b+D*.34},{x:W*.69,y:b+D*.36}]:[])],thap:D>430?{x:W*.955,y:b+D*(D>500?.5:.46)}:null,
   day:[{x:W*.545,y:b+30,w:Math.min(W*.056,130)+8},{x:W*.515,y:b+D*.93,w:150}],
   walk:[W*.05,W*.96,b+D*.12,b+D*.94],solid:[],pond:null}},
 paint(g,{W,H,HZ,O,n=0}){const b=O.b,D=H-b,E=O.exit,X=O.vip,XT=O.cot[3];
  // tường: sảnh chính đỏ rượu, khu VIP tím đêm, hoa văn quân bài
  g.fillStyle=grad(g,0,b,'#6b142a','#93233f','#7a1a33');g.fillRect(0,0,XT,b);g.fillStyle=grad(g,0,b,'#2c1450','#4a2478','#381a60');g.fillRect(XT,0,W-XT,b);
  for(let y=52,j=0;y<b-50;y+=24,j++)for(let x=(j%2)*17;x<W+20;x+=34){g.globalAlpha=.16;suit(g,(j+Math.round(x/34))%4,x,y,1.150,x<XT?'#ffcf7a':'#e8c8ff')}g.globalAlpha=1;
  // trần, phào vàng
  rr(g,-4,-6,XT+4,34,0,'#3c0a1a');rr(g,XT,-6,W-XT+4,34,0,'#1c0c38');for(let x=8;x<W;x+=52){rs(g,x,2,40,17,4,'#b0803a',1.500);ell(g,x+20,10.500,3.500,3,'#ffe9a8')}rr(g,-4,26,W+8,5,0,VD);rr(g,-4,30,W+8,7,0,V);rr(g,-4,36,W+8,2.500,0,VN);for(let x=0;x<W;x+=16){ell(g,x+8,41,6,4,V);ell(g,x+8,40,3.500,2,VN)}
  // chân tường ốp gỗ
  rr(g,-4,b-44,XT+4,44,0,'#4b1f12');rr(g,XT,b-44,W-XT+4,44,0,'#1f1238');rr(g,-4,b-47,W+8,5,0,V);for(let x=6;x<W;x+=64){rr(g,x,b-36,54,27,3,x<XT?'#6a2f1a':'#33205a');rs(g,x+3,b-33,48,21,2,'#c08a3e',1.300)}rr(g,-4,b-5,W+8,6,0,VD);
  // chỗ tường trống: đèn tường, tranh nhỏ. Tự tính theo khoảng hở giữa các vật
  {const B=O.big,L=[[E.x-60,E.x+60],[O.cot[0]-16,O.cot[1]+16],[O.may.x-O.may.w/2-28,O.may.x+O.may.w/2+28],[O.bar.x-O.bar.w/2-12,O.bar.x+O.bar.w/2+12],[O.cong.x-O.cong.w/2-12,O.cong.x+O.cong.w/2+12],[O.vp.x-O.vp.w/2-28,O.vp.x+O.vp.w/2+28],[B.x-150,B.x+150],...O.cot.map(x=>[x-16,x+16]),[W,W+9]].sort((a,b)=>a[0]-b[0]);let c=0;
   const den=x=>{const y=b-112;ell(g,x,y-12,26,30,'#ffdf8a22');ell(g,x,y-12,15,19,'#ffdf8a33');poly(g,V,[x-5,y+18],[x+5,y+18],[x,y+30]);rr(g,x-3,y+2,6,18,2,VD);poly(g,'#fff1c4',[x-7,y+3],[x+7,y+3],[x+11,y-15],[x-11,y-15]);rr(g,x-11,y-17,22,3,1.500,V);rr(g,x-8,y+2,16,3,1.500,V)};
   const tranh=(x,k)=>{const y=b-108;rr(g,x-29,y-37,58,72,5,VD);rr(g,x-28,y-37,56,69,4,V);rr(g,x-22,y-31,44,57,2,k%2?'#14503f':'#f6e8cc');suit(g,k%4,x,y-3,3.300,k%2?'#ffd968':k%4?'#2b2438':'#c9283c')};let k=0;
   for(const[p,q]of L){const h=p-c,m=(p+c)/2;if(h>190){tranh(m,k++);den(m-58);den(m+58)}else if(h>92)tranh(m,k++);else if(h>34)den(m);c=Math.max(c,q)}}
  // rèm nhung và tranh, giữa cửa ra và máy slot
  {const x0=O.cot[0]+12,x1=O.cot[1]-12,m=(x0+x1)/2,w=x1-x0,y=50,h=b-50-46;g.fillStyle=grad(g,y,y+h,'#2a0a1c','#5b1230');g.fillRect(x0,y,w,h);const pw=Math.min(92,w*.52),ph=Math.min(h-40,96),py=y+(h-ph)/2+15;rr(g,m-pw/2-6,py-6,pw+12,ph+12,4,VD);rr(g,m-pw/2-4,py-4,pw+8,ph+7,3,V);rr(g,m-pw/2,py,pw,ph,1,'#14503f');g.save();g.translate(m,py+ph*.56);const z=Math.min(ph/62,pw/50);g.scale(z,z);card(g,-13,1,2,'A',-.34,1.250);card(g,13,1,1,'A',.34,1.250);card(g,0,-3,0,'A',0,1.350);chips(g,-15,20,3,0);chips(g,0,22,4,5);chips(g,15,20,3,1);g.restore();
   const rw=Math.min(w*.27,60);rem(g,x0,y,rw,h+2,1);rem(g,x1,y,rw,h+2,-1);dien(g,x0,x1,y,0)}
  // vòm sáng sau hai dãy máy
  for(const[m,A,B,C]of[[O.may,'#4a0f3a','#7d1f66','#3a0b2c'],[O.vp,'#0f2456','#23509c','#0d1c44']]){const w=m.w+34,x=m.x-w/2,y=Math.max(46,m.y-m.h-6);rr(g,x-5,y-4,w+10,b-y+4,[46,46,0,0],V);rr(g,x,y+1,w,b-y,[42,42,0,0],A);g.fillStyle=grad(g,y,b,B,C);g.beginPath();g.roundRect(x+4,y+5,w-8,b-y-5,[38,38,0,0]);g.fill();for(let i=0;i<9;i++)poly(g,'#ffd98a14',[m.x,b],[x+i*w/9,y+6],[x+(i+.5)*w/9,y+6])}
  // sân khấu sau vòng quay: tia sáng và rèm tím
  {const m=O.big,w=296,x=m.x-w/2,y=46;g.save();g.beginPath();g.rect(x,y,w,b-y);g.clip();g.fillStyle='#2a0f52';g.fillRect(x,y,w,b-y);const cy=m.y+BY;for(let i=0;i<24;i++){const a=i*TAU/24;if(i%2)poly(g,'#ffd96826',[m.x,cy],[m.x+Math.cos(a)*300,cy+Math.sin(a)*300],[m.x+Math.cos(a+.26)*300,cy+Math.sin(a+.26)*300])}g.restore();rem(g,x,y,46,b-y,1,['#5b2fa0','#7a48c4']);rem(g,x+w,y,46,b-y,-1,['#5b2fa0','#7a48c4']);dien(g,x,x+w,y,1);rr(g,x,b-5,w,6,0,VD)}
  // cổng vòm vàng vào khu VIP
  {const c=O.cong,w=c.w,x=c.x-w/2,y=Math.max(58,b-190);rr(g,x-9,y-9,w+18,b-y+9,[w/2+9,w/2+9,0,0],VD);rr(g,x-6,y-7,w+12,b-y+7,[w/2+6,w/2+6,0,0],V);rr(g,x,y,w,b-y,[w/2,w/2,0,0],'#1a0a34');g.save();g.beginPath();g.roundRect(x+3,y+3,w-6,b-y-3,[w/2-3,w/2-3,0,0]);g.clip();for(let i=0;i<8;i++){rr(g,x+i*w/8,y,w/8+1,b-y,0,i%2?'#5b2fa0':'#6f3fb8');rr(g,x+i*w/8,y,2,b-y,0,'#40207a')}rr(g,x,b-14,w,3,0,V);g.restore();
   rr(g,c.x-31,y+36,62,30,10,VD);rr(g,c.x-31,y+35,62,29,10,V);rr(g,c.x-27,y+39,54,21,7,'#1a0a34');text(g,'VIP',c.x,y+50.500,20,'#ffd968');poly(g,'#ffd968',[c.x-15,y+31],[c.x-18,y+14],[c.x-8,y+22],[c.x,y+10],[c.x+8,y+22],[c.x+18,y+14],[c.x+15,y+31]);for(const[a,q]of[[-18,14],[0,10],[18,14]])ell(g,c.x+a,y+q,2.600,2.600,'#fff3c0')}
  // tủ rượu sau quầy bar
  {const o=O.bar,w=o.w-14,x=o.x-w/2,y=50,h=b-y;rr(g,x-6,y-2,w+12,h,[14,14,0,0],VD);rr(g,x-4,y,w+8,h,[12,12,0,0],V);g.fillStyle=grad(g,y,b,'#5a2a16','#2e120a');g.beginPath();g.roundRect(x,y+4,w,h-4,[9,9,0,0]);g.fill();
   const C=['#3f9b5a','#d9a233','#8fc7e8','#b8324a','#7a4a9a','#e8dfc8','#e07a3a'],sh=(b-y-56-26)/2;rr(g,o.x-34,y-5,68,24,9,V);rr(g,o.x-31,y-2,62,18,7,RD);text(g,'BAR',o.x,y+8.500,16,'#ffd968');
   for(let s=0;s<2;s++){const Y=y+26+(s+1)*sh-2,z=Math.min(1.4,(sh-6)/27);g.fillStyle=grad(g,Y-sh+4,Y,'#ffcf7a10','#ffcf7a55');g.fillRect(x+4,Y-sh+4,w-8,sh-4);for(let i=0,a=x+13;a<x+w-8;i++,a+=13.500*Math.max(1,z)){const c=C[(i*3+s*2)%7],q=i%3;rr(g,a-4*z,Y-17*z,8*z,17*z,2,c);rr(g,a-1.600*z,Y-(q?25:22)*z,3.200*z,9*z,1,c);rr(g,a-2*z,Y-(q?26.500:23.500)*z,4*z,3*z,1,VN);rr(g,a-4*z,Y-11*z,8*z,5*z,0,'#fff6e0cc');rr(g,a-3*z,Y-16*z,1.400*z,14*z,.7,'#ffffff66')}rr(g,x+2,Y,w-4,4,1,V)}}
  // cột cẩm thạch
  for(const x of O.cot){const v=x>XT;rr(g,x-10,44,20,b-44,0,v?'#e4daf2':'#f4e3d2');rr(g,x+3,44,7,b-44,0,v?'#b7a4d2':'#d6b8a6');rr(g,x-6,44,2.500,b-44,0,'#fff8ee');rr(g,x-15,42,30,8,3,V);rr(g,x-12,50,24,6,2,VD);for(const s of[-1,1]){ell(g,x+s*12,52,5,5,V);ell(g,x+s*12,52,2.400,2.400,VD)}rr(g,x-13,b-16,26,8,2,VD);rr(g,x-16,b-9,32,12,3,V)}
  // thảm hoa văn: đỏ rượu và tím
  for(const[x0,x1,A,B,T,F,P]of[[0,X,'#6d1730','#8a2140','#5a1028','#c98a3a','#b23a55'],[X,W,'#351a5e','#4a2680','#2a1250','#d9a04a','#7d52c0']]){g.save();g.beginPath();g.rect(x0,b,x1-x0,D+4);g.clip();g.fillStyle=grad(g,b,H,A,B,A);g.fillRect(x0,b,x1-x0,D+4);
   for(let y=b+20,j=0;y<H+40;j++){const z=.62+(y-b)/D*.55,s=92;for(let i=Math.floor(x0/s)-1;i<x1/s+1;i++){const x=(i+(j%2)*.5)*s+20;poly(g,T,[x,y-20*z],[x+44,y],[x,y+20*z],[x-44,y]);g.globalAlpha=.42;for(let a=0;a<8;a++){const q=a*TAU/8;ell(g,x+Math.cos(q)*15*z,y+Math.sin(q)*7*z,6*z,2.500*z,a%2?F:P,Math.atan2(Math.sin(q)*.5,Math.cos(q)))}ell(g,x,y,5*z,2.600*z,'#e6b34a');g.globalAlpha=.4;for(const e of[-1,1])ell(g,x+e*35,y,3,1.600,'#e6b34a');g.globalAlpha=1}y+=22*z+4}g.restore()}
  rr(g,-4,b,W+8,7,0,'#2a0a1e');rr(g,-4,b+7,W+8,2,0,V);
  // nẹp vàng chia hai khu
  rr(g,X-6,b+9,12,D,0,VD);rr(g,X-4.500,b+9,9,D,0,V);rr(g,X-1.500,b+9,3,D,0,'#3c0a2a');
  // vệt sáng dưới bàn
  for(const o of[O.rou,O.bj,O.bac,O.tc,O.cr,O.big]){g.save();g.translate(o.x,o.y-8);g.scale(1,.34);const R0=o.w*.85,q=g.createRadialGradient(0,0,10,0,0,R0);q.addColorStop(0,'#ffd98a66');q.addColorStop(1,'#ffd98a00');g.fillStyle=q;g.beginPath();g.rect(-R0,Math.max(-R0,(b+9-o.y+8)/.34),R0*2,R0*2);g.fill();g.restore()}
  // thảm tròn dưới sofa
  for(const o of O.sofa){ell(g,o.x+16,o.y+2,132,26,V);ell(g,o.x+16,o.y+1,128,24,o.v?'#22104a':'#4e0f22');ring(g,o.x+16,o.y+1,118,20,'#e6b34a99',1.600)}
  // cửa ra phố
  {const e=E,h=e.h,Y=b-h;rr(g,e.x-56,Y-2,112,h+2,[14,14,0,0],VD);rr(g,e.x-54,Y,108,h,[13,13,0,0],V);rr(g,e.x-47,Y+7,94,h-7,[9,9,0,0],'#5a2814');rr(g,e.x-42,Y+12,84,h-12,[6,6,0,0],n>.5?'#27305f':'#a9dcf0');
   g.save();g.beginPath();g.roundRect(e.x-42,Y+12,84,h-12,[6,6,0,0]);g.clip();if(n>.5){for(const[a,c]of[[-30,44],[-6,30],[20,50]]){rr(g,e.x+a-13,b-c-14,27,c+14,2,'#1a2147');for(let i=0;i<6;i++)rr(g,e.x+a-8+(i%2)*10,b-c-8+(i>>1)*13,5,6,1,i%3?'#ffd96a':'#5a6090')}ell(g,e.x+26,Y+46,5,5,'#fff3c0')}else{for(const[a,c,f]of[[-30,40,'#f3c9a0'],[-4,28,'#e8a5a5'],[22,46,'#c9d6f0']]){rr(g,e.x+a-13,b-c-12,27,c+12,2,f);for(let i=0;i<6;i++)rr(g,e.x+a-8+(i%2)*10,b-c-6+(i>>1)*13,5,6,1,'#fff')}}g.fillStyle='#8a7a86';g.fillRect(e.x-42,b-9,84,9);g.restore();
   rr(g,e.x-2.500,Y+12,5,h-12,0,V);for(const s of[-1,1]){rr(g,e.x+s*9-2,b-56,4,24,2,VN);rs(g,e.x+(s<0?-40:4),Y+14,36,h-18,4,'#d9a24a',1.600)}rr(g,e.x-41,Y+13,82,26,9,VD);rr(g,e.x-41,Y+12,82,25,9,V);rr(g,e.x-38,Y+15,76,19,7,RD);text(g,'Ra phố',e.x,Y+25.500,16,'#ffd968');ell(g,e.x,b+13,56,10,VD);ell(g,e.x,b+12,54,9,'#b3243c');ring(g,e.x,b+12,47,7,V,1.200)}
  // đèn chùm: tránh các biển tên
  const z=cl((b-60)/170,.86,1.15),m=O.may.x+O.may.w/2+28,p=O.bar.x-O.bar.w/2-12,v=O.vp;for(const x of[(O.cot[0]+O.cot[1])/2,(m+p)/2,O.cot[3],O.cot[4]+(v.x-v.w/2-O.cot[4])*.55,O.cot[5]])denChum(g,x,z)},
 live(){},
 objects(O){const L=[],P=(x,r,y,f)=>L.push({x,r,y,draw:(g,{t=0,calm}={})=>f(g,t,calm)}),b=O.b;
  const dat=(o,r,f)=>P(o.x,r,o.y,g=>{const s=f();g.drawImage(s.c,o.x-s.ax,o.y-s.ay,s.w,s.h)});
  const treo=(g,x,y,k,s)=>{g.save();g.translate(x,y);g.scale(k,k);dan(g,s);g.restore()};
  // hai dãy máy sát tường và biển
  {const m=O.may;P(m.x,m.w/2+12,m.y,(g,t,c)=>{veMay(g,m,t,c);treo(g,m.x,m.y-(MH+20)*m.k,m.k,bienSlot(nhip(t,c,3)))});const x=m.x+m.w/2+27;P(x,46,b+17,(g,t,c)=>khach(g,6,x,b+17,t,c,{vui:!c&&t%5.4>2.6&&t%5.4<4.6,dir:-1}))}
  {const m=O.vp;P(m.x,m.w/2+14,m.y,(g,t,c)=>{vePk(g,m,t,c);treo(g,m.x,m.y-(PH+19)*m.k,m.k,bien('POKER MÁY',nhip(t,c),false))});const x=m.x-m.w/2-27;P(x,46,b+17,(g,t,c)=>khach(g,104,x,b+17,t,c,{vui:!c&&(t+2)%7<1.5,dir:1}))}
  // vòng quay và người dẫn
  {const m=O.big,x=m.x+136;P(m.x,128,m.y,(g,t,c)=>veVong(g,m,t,c));P(x,46,m.y+3,(g,t,c)=>nhaCai(g,6,x,m.y+3,t,c,{vui:!c&&t%6<2.4,dir:-1}));const y=m.x-138;P(y,46,m.y+4,(g,t,c)=>khach(g,7,y,m.y+4,t,c,{vui:!c&&(t+1)%6<2,dir:1}))}
  // quầy bar
  P(O.bar.x+4,46,b+3,(g,t,c)=>nhaCai(g,3,O.bar.x+4,b+3,t,c));dat(O.bar,O.bar.w/2+10,()=>quay(O.bar.w));
  // năm bàn: cọc biển và người ở sau, rồi tới bàn
  const ban=(o,ten,i,hinh,ks,ve)=>{P(o.x,95,o.y-64,(g,t,c)=>{const s=bien(ten,nhip(t+i*.2,c));g.drawImage(s.c,o.x-s.ax,o.y-190-s.ay,s.w,s.h);nhaCai(g,i,o.x,o.y-62,t,c,{vui:!c&&(t+i*3)%9<1.4})});
   for(const[k,s,d,vui]of ks){const x=o.x+s*(o.w/2-12);P(x,46,o.y-d,(g,t,c)=>khach(g,k,x,o.y-d,t,c,{dir:-s,vui:!!vui&&!c&&(t+k)%6<2}))}if(ve)P(o.x,o.w/2+10,o.y,(g,t,c)=>ve(g,o,t,c));else dat(o,o.w/2+10,()=>hinh(o.w))};
  ban(O.rou,'ROULETTE',0,null,[[5,-1,56,1],[9,1,58,0]],veRou);
  ban(O.bj,'BLACKJACK',1,banBj,[[1,-1,52,0],[11,1,54,1]]);
  ban(O.bac,'BACCARAT',2,banBac,[[4,-1,56,1],[8,1,58,0]]);
  ban(O.tc,'3 CARD POKER',4,banTc,[[100,-1,52,1],[101,1,54,0]]);
  ban(O.cr,'CRAPS',5,banCr,[[102,-1,58,0],[103,1,60,1]]);
  // đồ bày
  for(const o of O.sofa)dat(o,95,()=>sofa(o.v));for(const o of O.ruou)dat(o,37,()=>banRuou(o.v));for(const o of O.cay)dat(o,40,cay);if(O.thap)dat(O.thap,55,thap);
  // dây nhung: trước cổng VIP và ở mép trước giữa hai khu, chừa lối đi rộng ở giữa
  O.day.forEach(o=>dat(o,o.w/2+16,()=>day(o.w)));
  return L},
 lights:()=>[],thumb(){}};
