// TÌM KHO BÁU ở Bãi biển: rê máy dò trên cát, càng gần càng nóng, bấm đào 3 nhát. Bản đầu cất vào sổ, bản dư chỉ bán được ở xe hàng rong bí ẩn (shop-an.js).
// Phải có máy dò (S.an.may 1 tới 3, mua ở xe hàng rong) mới tìm được. Các bé chỉ đào khi viec.js gọi beDao(p).
// S.bien2: x xẻng đang có | m mốc giờ thật đã tính, du phần lẻ (ms) để hồi xẻng | co{món: số cái, gồm bản trong sổ} | nh{nhóm: đã nhận thưởng}
//  be{d ngày, n số món cả nhóm đã tìm trong ngày, m{bé: số món}, L[danh sách [bé, món, mới, ngày]], moi số món chưa xem} | ai{món: bé tìm thấy đầu tiên}
//  don{d,L[{k,con}]} món xe hàng rong đang tìm, trả gấp rưỡi: d số chuyến xe, con còn nhận mấy cái | ch chuỗi trúng | n số lần đào | hd đã xem lời chỉ
// Món mới: được thưởng xu bằng giá bán rồi nằm luôn trong sổ. Chỉ bản dư mới bán được, nên không lỡ tay bán mất sổ.
import {farmOf} from './noi-tai.js?v=1226154955';
import {RNAME} from './gacha/cases.js?v=1226154955';
import {celebrate} from './gacha/effects.js?v=1226154955';
const TAU=6.2832,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
export const XENG=10,HOI=90; // số xẻng tối đa, giây hồi một xẻng
/** Tỉ lệ từng bậc trên 1000 lần trúng, khi chưa có may mắn. */
export const TILE={common:530,rare:282,epic:130,mythic:41,secret:14,chibi:3},BAC=Object.keys(TILE);
const MAU={common:'#9aa6b8',rare:'#22c3b0',epic:'#a855f7',mythic:'#ec4899',secret:'#ffffff',chibi:'#ffbe0b'};
/** Bé tự đào: trần món mỗi ngày trong game cho cả nhóm và cho một bé, số bé đào cùng lúc, giây giữa hai lần. */
export const TRAN=16,TRANBE=6,CUNG=4,NHIP=[120,240];
/** Máy dò theo cấp. xa: vòng báo nóng lạnh rộng hơn mấy lần; tile: tỉ lệ từng bậc trên 1000; hoi: giây hồi một xẻng; m: màu tay cầm. Số lấy từ nguon/_gameplay/kinh-te-v22.md. */
export const MAY=[null,{n:'Máy dò gỉ sét',gia:250,xa:1,tile:TILE,hoi:HOI,m:'#c98a45',d:'Hơi rè nhưng vẫn kêu bíp đúng chỗ.'},{n:'Máy dò chuông đồng',gia:900,xa:1.35,tile:{common:440,rare:310,epic:160,mythic:60,secret:25,chibi:5},hoi:80,m:'#22b3a4',d:'Nghe được cả tiếng thở dài của rương cũ.'},{n:'Máy dò mắt trăng',gia:2500,xa:1.7,tile:{common:330,rare:330,epic:210,mythic:85,secret:37,chibi:8},hoi:70,m:'#9b6bff',d:'Người bán bảo nó nhìn xuyên được cát. Có vẻ thật.'}];
export const mayCua=S=>cl(Math.floor(+S.an?.may||0),0,3);
const GAN=[14,34,80,145,235]; // khoảng cách tới đồ: ngay giữa, đào được, nóng, ấm, hơi ấm

/* ---------- Hình các món, ô 64 x 64 ---------- */
const p=(d,f,s,w=2.4)=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`:''}/>`,o=(x,y,r,f,s,w=2.4,q=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${q}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}"`:''}/>`,b=(x,y,w,h,r,f,s,k=2.4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${s}" stroke-width="${k}"`:''}/>`,q=(a,x,y,h)=>`<g transform="rotate(${a} ${x} ${y})">${h}</g>`;
const star=(x,y,R,r,n=5,a0=-1.5708)=>{let d='';for(let i=0;i<n*2;i++){const a=a0+i*Math.PI/n,k=i%2?r:R;d+=(i?'L':'M')+(x+Math.cos(a)*k).toFixed(1)+' '+(y+Math.sin(a)*k).toFixed(1)}return d+'z'};
const lap=(x,y,r=6,f='#fff')=>p(`M${x} ${y-r}q${r*.14} ${r*.86} ${r} ${r}q${-r*.86} ${r*.14} ${-r} ${r}q${-r*.14} ${-r*.86} ${-r} ${-r}q${r*.86} ${-r*.14} ${r} ${-r}z`,f);
const nho=(h,k=.88)=>`<g transform="translate(${(32-32*k).toFixed(1)} ${(34-32*k).toFixed(1)}) scale(${k})">${h}</g>`;
const V='#ffc93c',V2='#ffe48a',VD='#a86a08';
/** Mỗi món: [tên, bậc, giá, nhóm, lúc nào có ('' là lúc nào cũng có), câu tả, hình]. */
export const DO={
 ocxoan:['Vỏ ốc xoắn','common',5,'bien','','Áp tai vào nghe tiếng biển. Hoặc tiếng bụng đói.',p('M9 45C5 25 24 9 41 13s20 24 9 33-37 13-41-1z','#ffc79a','#a85a30')+p('M9 45c6 9 26 10 37 3-8 0-13-4-13-10-9 9-19 11-24 7z','#fff0dd','#a85a30')+p('M33 38c-3-11 11-14 13-5M24 37c-4-19 25-24 29-4M16 38c-2-13 6-20 13-22','','#d07c48',3)],
 sao:['Sao biển ngái ngủ','common',4,'bien','sang','Từ trời rơi xuống hay từ biển bò lên? Nó không nói.',p(star(32,34,27,13),'#ff8a5e','#b8452a',3.4)+[[32,18],[46,30],[41,46],[23,46],[18,30]].map(([x,y])=>o(x,y,2.4,'#ffd0b0')).join('')+p('M24 33q3 3 6 0M34 33q3 3 6 0M30 40q2 2 4 0','','#7a2a18',2.2)],
 cua:['Nhà cho thuê','common',6,'bien','','Chủ nhà đang ở trong. Gõ cửa giúp nhé.',p('M12 48q-7-3-6-10l8 4M17 51l-6 6M27 53l-2 6','','#c2412c',4)+o(17,40,10,'#ff7a5c','#a83a26',2.4,9)+p('M20 47C16 26 30 9 46 12s16 26 6 35-28 9-32 0z','#ffe0a6','#9a6424')+p('M31 45c-4-17 18-24 20-8 1 9-11 9-11 2','','#cf9440',3)+p('M12 33l-2-9M19 31v-9','','#a83a26',2.4)+o(10,22,3.6,'#fff','#4a1c12',2)+o(19,20,3.6,'#fff','#4a1c12',2)+o(10.6,22,1.5,'#22120e')+o(19.6,20,1.5,'#22120e')],
 rangca:['Răng cá mập','rare',12,'bien','','Cá mập rụng răng cũng đợi bà tiên răng.',p('M9 18q23-12 46 0-2 9-10 11-7 14-13 27-6-13-13-27-8-2-10-11z','#f6f8fa','#5c7382')+p('M9 18q23-12 46 0-2 9-10 11-13-6-26 0-8-2-10-11z','#a9bcc7','#5c7382')+p('M32 33v13M26 34l2 6','','#c9d6de',2.6)],
 sanho:['San hô hồng','rare',15,'bien','rut','Lớn mỗi năm một xíu, giống ai đó.',p('M31 56V36M31 45Q16 42 15 24M22 38q-9-2-12-10M31 38Q30 22 33 10M33 24q9-3 10-13M31 46q17-2 18-20M45 38q7-3 9-9','','#b52e63',10)+p('M31 56V36M31 45Q16 42 15 24M22 38q-9-2-12-10M31 38Q30 22 33 10M33 24q9-3 10-13M31 46q17-2 18-20M45 38q7-3 9-9','','#ff7fa8',5.6)+p('M16 57q15-9 31 0z','#c9a86c','#80602c')],
 ngoc:['Ngọc trai','epic',36,'bien','rut','Con trai ngậm mãi mới chịu nhả.',p('M8 36Q8 12 32 10t24 26q-24 9-48 0z','#b9a4e8','#5d459c')+p('M32 12v25M21 14l5 23M43 14l-5 23M13 22l7 15M51 22l-7 15','','#8f76cc',2)+p('M7 38q25 9 50 0-3 17-25 17T7 38z','#8d74cb','#5d459c')+p('M13 41q19 6 38 0-6 8-19 8t-19-8z','#ffd9e6')+o(32,36,10,'#fffaf2','#b8a5c9',2)+o(29,32,3.4,'#fff')+p('M39 38q-2 5-7 5','','#f3c4d8',2.4)],
 sua:['Đèn sứa','epic',34,'bien','dem','Không cần pin, chỉ cần khen nó đẹp.',p('M20 34q-6 8 0 13t-2 11M28 36q-4 9 1 14t-1 9M37 36q5 8 0 13t2 10M45 34q6 7 1 13t3 9','','#4ab7e8',3.6)+p('M9 34Q9 8 32 8t23 26q-4 5-8 0-4 6-8 0-3 6-7 0-3 6-7 0-4 6-8 0-4 5-8 0z','#9de8ff','#2379b8')+o(23,20,6,'#ffffffcc','',0,4)+o(25,28,2.2,'#1f4f86')+o(39,28,2.2,'#1f4f86')+p('M29 30q3 3 6 0','','#1f4f86',2.2)],
 xuco:['Đồng xu cổ','common',7,'cuop','','Không tiêu được ở chợ. Đã thử rồi.',o(32,34,24,'#8a6a1c')+o(32,31,24,'#d9ac3a','#7c5a10',2.6)+o(32,31,17.500,'#eccb6a','#a67c1e',2)+p('M32 20l4 7.500 8 1.200-6 5.600 1.500 8L32 38.500l-7.500 3.800 1.500-8-6-5.600 8-1.200z','#a67c1e')+p('M49 18l-6 4M14 40l5-3','','#7c5a10',2)],
 bando:['Mảnh bản đồ','rare',11,'cuop','','Dấu X nằm ở mảnh còn lại.',p('M10 14l14 5 15-6 15 5-4 13 5 8-4 13-14-3-14 5-14-5 3-12-6-9z','#f3dba4','#8a6228')+p('M17 24q7 8 13 3t12 7','','#b0452e',3)+p('M40 38l8 8M48 38l-8 8','','#d5332a',4.4)+p('M19 39l5-7 5 7z','#7fae6a')+p('M24 19l-2 9M39 13l-1 9','','#d8b874',2)],
 moneo:['Mỏ neo nhỏ','rare',16,'cuop','rut','Neo thuyền thì nhẹ, neo giấc ngủ thì vừa.',o(32,12,6,'','#3d5263',5)+p('M32 18v36M20 25h24','','#3d5263',7)+p('M10 36q2 19 22 20 20-1 22-20','','#3d5263',7)+p('M5 42l5-10 8 8zM59 42l-5-10-8 8z','#3d5263','#3d5263')+p('M31 20v32M22 24.500h18','','#8fa7b8',2.4)],
 mu:['Mũ thuyền trưởng','rare',17,'cuop','','Đội vào tự dưng muốn hét "Nhổ neo!".',p('M6 43Q8 20 32 13q24 7 26 30-12-9-26-9T6 43z','#2b3350','#12172a')+p('M6 43q12-9 26-9t26 9q-6 8-26 8T6 43z','#3d4870','#12172a')+p('M8 42q12-7 24-7t24 7','','#ffc93c',3)+o(32,24,5.600,'#fff')+b(28.500,27,7,4.500,1.500,'#fff')+o(30,24,1.500,'#12172a')+o(34,24,1.500,'#12172a')+p('M23 32l18-3M23 29l18 3','','#fff',2)],
 ongnhom:['Ống nhòm đồng','epic',32,'cuop','sang','Nhìn xa thấy đảo, nhìn ngược thấy mũi mình.',q(-32,32,34,b(38,24,20,20,3,'#c98a2e','#6b410c')+b(23,26.500,17,15,2,'#e8b04a','#6b410c')+b(8,28.500,16,11,2,'#c98a2e','#6b410c')+b(54,22,6,24,2,'#ffd873','#6b410c')+b(4,26.500,5,15,2,'#ffd873','#6b410c')+p('M26 29.500h11M42 28h9','','#fff3c8',2.4))+lap(53,12,6,'#fff6cf')],
 laban:['La bàn bướng','epic',35,'cuop','','Kim chỉ về hướng nào có đồ ăn.',o(32,10,5,'','#8c5c10',3.4)+o(32,36,23,'#e2a93a','#7c5210',2.8)+o(32,36,17,'#fffbea','#a97a22',2)+p('M32 22v3M32 47v3M18 36h3M43 36h3','','#7c5210',2.400)+q(38,32,36,p('M32 22l5 14H27z','#e8413c')+p('M32 50l5-14H27z','#4d6b8a'))+o(32,36,2.6,'#fff','#333',1.500)],
 ruong:['Rương nhỏ','mythic',92,'cuop','rut','Bên trong là một cái rương nhỏ hơn. Đầy xu.',p('M8 30h48v24H8z','#a8622a','#4f2a0c',2.8)+p('M8 30q0-19 24-19t24 19z','#c47a38','#4f2a0c',2.8)+o(22,30,5,V,VD,1.600,3.500)+o(32,28.500,6,V2,VD,1.600,3.500)+o(43,30,5,V,VD,1.600,3.500)+p('M17 14v40M47 14v40','','#ffc93c',4)+p('M8 33h48','','#4f2a0c',2.8)+b(26,30,12,12,3,V,VD)+p('M32 34v4','','#4f2a0c',3)+lap(52,12,7,'#fff')],
 chaithu:['Chai thư','common',5,'roi','','"Ai nhặt được thì nhớ ăn cơm đúng giờ nhé."',q(38,32,32,b(28,3,8,8,2,'#b98046','#6d4418')+p('M27 10h10v10q7 4 7 13v20q0 5-5 5H25q-5 0-5-5V33q0-9 7-13z','#a9e6dcd8','#2f8a80')+b(26,30,12,22,2,'#fff4d2','#b58a44',2)+p('M29 36h6M29 41h6M29 46h4','','#b58a44',1.800)+p('M24 30v18','','#ffffffcc',2.6))],
 dep:['Chiếc dép lẻ','common',3,'roi','','Chiếc kia chắc đang đi du lịch.',q(24,32,32,p('M20 16Q21 5 32 5t12 13q0 8-2 15t1 14q1 13-11 13T21 47q0-7-1-14t0-17z','#4fc3dd','#1c7089')+p('M23 17Q24 9 32 9t9 9q0 8-2 15t1 14q0 9-8 9t-8-9q0-7-1-14t0-16z','#8be3f2')+p('M32 15q-8 5-10 16M32 15q8 5 10 16','','#f0487a',5)+o(32,15,3,'#c22457'))],
 khoa:['Chùm chìa khoá','common',6,'roi','chieu','Mở được mọi cánh cửa, trừ cửa nhà bạn.',o(26,19,12,'','#8d9aa5',4)+q(28,26,28,p('M26 28v28M26 46h9M26 54h7','','#a86a08',7)+p('M26 28v28M26 46h9M26 54h7','','#ffc93c',3.400)+o(26,28,6.500,V,'#a86a08'))+q(-42,28,28,p('M28 28v26M28 44h8M28 52h6','','#4e6a7c',7)+p('M28 28v26M28 44h8M28 52h6','','#b9d2df',3.400)+o(28,28,6.500,'#b9d2df','#4e6a7c'))],
 kinh:['Kính của ai đó','rare',13,'roi','','Tròng tròn, gọng dán băng keo. Quen lắm nha.',o(18,34,12,'#d8f3ffcc','#23262e',4)+o(46,34,12,'#d8f3ffcc','#23262e',4)+p('M29 32q3-4 6 0M7 30L3 24M57 30l4-6','','#23262e',4)+b(28,26.500,8,7,1.500,'#fff3d8','#c9b48a',1.600)+p('M13 32l6-6M41 32l6-6','','#fff',3)],
 dongho:['Đồng hồ quả quýt','epic',34,'roi','','Vẫn chạy, nhưng chạy theo giờ của cá.',p('M32 13q-13-9-22 1','','#c9942c',3)+b(28,8,8,8,2,V,VD)+o(32,37,22,V,VD,2.8)+o(32,37,16.500,'#fffdf2','#c9942c',2)+p('M32 24v3M32 47v3M19 37h3M42 37h3','','#5a4a28',2.4)+p('M32 37V28M32 37l7 4','','#23262e',3)+o(32,37,2.200,'#e8413c')],
 maygame:['Máy chơi game cũ','mythic',88,'roi','chieu','Còn nguyên ván đang chơi dở. Còn một mạng.',b(14,5,36,54,6,'#dfe3da','#57605a',2.8)+b(19,11,26,20,3,'#5b6470')+b(22,13.500,20,15,1,'#a9cf5a')+p('M27 24v-4h3v-3h4v3h3v4z','#3c5a1c')+p('M24 38v10M19 43h10','','#30363d',5)+o(43,40,3.600,'#d6336c')+o(37,46,3.600,'#d6336c')+p('M27 54h4M34 54h4','','#8b948c',2.400)],
 carot:['Cà rốt hoá đá','rare',12,'la','','Để dành hơi lâu một chút. Khoảng nghìn năm.',p('M41 21q7 7-3 17T10 56q4-19 14-28t17-7z','#a7adb3','#565e66',2.8)+p('M23 30l6 5M17 41l7 4M31 26l4 4','','#6d767e',2.600)+p('M39 22q-5-13 1-17 5 5 3 11 6-9 14-7 0 8-9 10 8-1 10 4-8 5-17 1z','#86a086','#4c6450')+p('M20 38l3 2M30 33l3 3','','#d5dadd',2.200)],
 duaphep:['Đũa phép gãy đôi','epic',37,'la','dem','Đã quấn băng keo. Phép ra hơi lệch.',q(42,32,32,p('M30 9h4l2 47h-8z','#7a4a26','#3f2410')+b(26.500,46,11,13,4,'#54301a','#3f2410')+b(28,27,8,8,1.500,'#fff0cf','#bda06a',1.800))+lap(48,13,11,'#ffe173')+lap(34,8,5,'#ff9dd0')+lap(57,29,5,'#8fe3ff')],
 cup:['Cúp hạng tư','epic',31,'la','chieu','Suýt có huy chương. Vẫn oai lắm!',p('M18 16Q5 14 8 25t14 10M46 16q13-2 10 9T42 35','','#8a9aa6',4.400)+p('M16 9h32q1 28-13 31v8h-6v-8Q15 37 16 9z','#c9d6de','#56656f',2.8)+b(20,48,24,9,2,'#6b4a2a','#3c2713')+p('M22 14q0 13 5 18','','#fff',3)+p('M35 28V17l-7 8h9','','#56656f',3)],
 mong:['Móng ngựa vàng','mythic',85,'la','','Chạy nhanh đến mức rơi cả móng.',nho(p('M17 53Q5 34 14 19T32 7t18 12-3 34','','#8c5806',15)+p('M17 53Q5 34 14 19T32 7t18 12-3 34','','#ffc93c',10)+p('M13 30q0-15 14-20','','#fff1b0',3)+[[12,38],[13,25],[22,14],[42,14],[51,25],[52,38]].map(([x,y])=>o(x,y,1.900,'#8c5806')).join('')+lap(51,10,7,'#fff'),.92)],
 vuongmien:['Vương miện chìm','secret',240,'la','','Vua thuỷ tề tháo ra gội đầu rồi quên.',p('M9 49L6 20l14 12L32 10l12 22 14-12-3 29z',V,VD,2.800)+p('M9 49h46v7H9z',V2,VD)+o(6,18,4,'#ff6b8f','#a82850',2)+o(32,9,4.600,'#6fd0f0','#1f7fa8',2)+o(58,18,4,'#ff6b8f','#a82850',2)+p('M32 32l6 7-6 7-6-7z','#e8413c','#8c1a1a',2)+o(18,42,2.800,'#6fd0f0','#1f7fa8',1.500)+o(46,42,2.800,'#6fd0f0','#1f7fa8',1.500)],
 saobang:['Mảnh sao băng','mythic',95,'mo','dem','Vẫn còn ấm. Điều ước chưa ai dùng.',p('M4 8l27 20M17 4l19 20M5 23l20 13','','#ffd76a',4)+p('M4 8l27 20','','#fff4c4',2)+p(star(40,40,20,10),'#7fd4ff','#2a5fae',3)+p(star(40,40,11,5.500),'#e9faff')+lap(56,20,5,'#fff')],
 trungrong:['Trứng rồng ngủ','secret',250,'mo','','Lâu lâu ợ một cái, ra khói.',p('M32 5q19 13 19 33 0 20-19 20T13 38Q13 18 32 5z','#58c9a0','#1b6e56',2.800)+[[32,16],[24,25],[40,25],[32,33],[20,36],[44,36],[26,45],[38,45]].map(([x,y])=>p(`M${x-6} ${y-3}q6-4 12 0-1 7-6 9-5-2-6-9z`,'#8be8c0','#2b8d6c',1.600)).join('')+p('M22 18q3-6 7-8','','#fff',3)+p('M52 12q4-4 0-8M58 18q4-4 1-9','','#c9d2cf',2.600)],
 vit:['Tượng vịt vàng','secret',230,'mo','','Linh vật bãi biển. Bóp vào kêu "quạc" rất sang.',p('M12 38q-6-2-7-9 9 3 15 1Q16 10 32 9q15 0 14 15 10 2 11 13 0 17-24 17T12 38z',V,VD,2.800)+p('M44 19q11-1 13 3-3 6-13 5z','#ff8a2b','#a04808')+o(37,19,2.800,'#23262e')+o(38,18,1,'#fff')+p('M25 37q11-4 17 3-6 9-15 6-4-3-2-9z',V2,VD,2)+p('M21 20q2-6 7-7','','#fff6cf',3)+b(14,54,36,6,2,'#6b4a2a','#3c2713',2)],
 ngoctrang:['Ngọc Trăng','secret',260,'mo','dem','Soi vào thấy mình cười.',o(32,30,25,'#cfd8ff55')+o(32,30,20,'#e6ebff','#6a74c9',2.600)+p('M39 14a18 18 0 1 0 8 26A17 17 0 0 1 39 14z','#fff6c4','#c9a94e',1.800)+o(41,24,2.600,'#c5cdf6')+o(44,33,1.900,'#c5cdf6')+p('M18 52q14 8 28 0l4 7H14z','#6a5cc0','#352c78')+lap(52,11,6,'#fff')+lap(11,15,5,'#fff')],
 dinhba:['Đinh ba thần biển','chibi',700,'mo','','Cầm lên, sóng cúi chào. Cầm ngược, sóng cười.',nho(q(28,32,32,p('M32 60V18M20 5v14q0 10 12 10t12-10V5','','#7c4d06',9)+p('M32 60V8M20 7v12q0 10 12 10t12-10V7','','#ffc93c',5)+p('M32 1l6 10H26zM20 1l5 9H15zM44 1l5 9H39z',V2,'#7c4d06',2)+o(32,30,5,'#4fd0f0','#136a92',2)+p('M29 42h6M29 47h6','','#c4122f',3.400))+lap(10,16,6,'#bff3ff')+lap(54,48,7,'#fff'))]};
export const IDS=Object.keys(DO),ten=k=>DO[k][0],bac=k=>DO[k][1],gia=k=>DO[k][2];
const NHOM={bien:['Quà của biển',80],roi:['Ai đánh rơi?',120],cuop:['Dấu chân thuyền trưởng',180],la:['Chuyện lạ dưới cát',300],mo:['Truyền thuyết ven biển',800]},TATCA=1500;
const KHI={sang:'Buổi sáng, 5 tới 12 giờ',chieu:'Buổi chiều, 12 tới 19 giờ',dem:'Ban đêm, sau 19 giờ',rut:'Dải cát ướt lúc triều rút'},KHIN={sang:'Sáng',chieu:'Chiều',dem:'Đêm',rut:'Triều rút'};
/** Bé có duyên với món nào: bé đang ở biển thì món đó dễ ra gấp đôi, tìm được thì bé nói một câu. */
const DUYEN={ocxoan:{mambo:'Để mình thổi thử một bài!',miku:'Nghe có tiếng nhạc trong này!'},rangca:{lappland:'Răng này nhọn, mình thích.'},bando:{staygold:'Bên kia biển có đường thật này.',dream:'Ghép vào sổ đi đường của mình nhé.'},laban:{dream:'Kim này chỉ đúng chỗ mình muốn tới.',phibi:'Chupi! Hết lạc đường rồi!'},moneo:{calstone:'Đối xứng. Rất đẹp.'},mu:{goldship:'Mũ của thuyền trưởng Gold Ship đây mà!',phibi:'Chupi! Thêm một cái mũ!'},ongnhom:{exusiai:'Mình thấy cả tiệm bánh bên kia!'},dongho:{hikari:'Chậm bảy phút. Phải chỉnh lại.',cafe:'Tiếng tích tắc êm thật.'},
 kinh:{},duaphep:{malfoid:'Đũa này còn thua đũa nhà mình.'},maygame:{aris:'Aris nhận được vật phẩm huyền thoại!',koyuki:'Nihaha, để mình phá mã!'},ruong:{aris:'Rương báu! Đúng như bản đồ!',goldship:'Đã bảo kho báu là của ta mà!'},carot:{haru:'Ngày xưa cũng có cà rốt hả?',oguri:'Cái này... ăn được không?'},cup:{tamamo:'Hạng tư? Lần sau hạng nhất!',haru:'Cúp nào cũng là cúp, thích ghê!'},mong:{opera:'Móng vàng này sinh ra cho ta!',staygold:'Vàng thật. Hợp với mình đấy.'},
 vuongmien:{opera:'Vương miện về với nhà vua rồi!',speaki:'Em đội có vừa hông?'},trungrong:{gummy:'Đừng luộc nha! Để mình ấp!',agnes:'Mẫu vật tuyệt vời!'},ngoctrang:{rice:'Sáng dịu quá... Mình thích lắm.',nuonuo:'...Đẹp.'},vit:{doto:'Ui, suýt làm rơi vịt rồi!'},ngoc:{malfoid:'Ngọc này tạm xứng với mình.'},saobang:{miku:'Ước gì được hát mãi!'}};
const KHONG=[['Cát, cát và thêm cát.','cat'],['Một cái que kem. Không trúng thưởng.','que'],['Hố này có người đào trước mất rồi.','cat'],['Chú cua trong hố nói: "Có người!"','cua'],['Một viên sỏi hình viên sỏi.','soi'],['Sóng cười khúc khích.','cat']];
const REO=['Oa, đồ hiếm kìa!','Bạn giỏi quá!','Cho mình xem với!','Lấp lánh ghê!'],NGOI=['Ngay đây nè!','Mũi mình thính lắm!','Đào chỗ này đi!'],HINH=['Hình như quanh đây...','Cát chỗ này lạ ghê!','Mình nghi chỗ này lắm.'];

const tim=(k,x='')=>`<svg class="kb-h ${x}" viewBox="0 0 64 64" aria-hidden="true">${DO[k][6]}</svg>`;
const NHO='<svg class="i" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 13L3 2l9 6M21 8l8-6-2 11" fill="#8a5a3a" stroke="#4a2c18" stroke-width="1.800" stroke-linejoin="round"/><circle cx="15.500" cy="17" r="12" fill="#ffe2c4" stroke="#4a2c18" stroke-width="1.800"/><path d="M4 15Q5 5 15.500 5T27 15q-6-1-9-5-4 5-14 5z" fill="#8a5a3a"/><circle cx="11" cy="18.500" r="1.900" fill="#2a1a10"/><circle cx="20" cy="18.500" r="1.900" fill="#2a1a10"/><path d="M13 23q2.500 2 5 0" fill="none" stroke="#b0452e" stroke-width="2" stroke-linecap="round"/></svg>';
/** Hình máy dò theo cấp, 0 là bóng mờ. */
export const mayHinh=l=>{const m=MAY[l]?.m||'#b9c4b4';return`<svg class="kb-h" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="23" cy="51" rx="15" ry="8" fill="none" stroke="#14381f" stroke-width="8"/><ellipse cx="23" cy="51" rx="15" ry="8" fill="none" stroke="${m}" stroke-width="4"/><path d="M28 46L48 14" stroke="#14381f" stroke-width="8" stroke-linecap="round"/><path d="M28 46L48 14" stroke="#eef4ea" stroke-width="4" stroke-linecap="round"/><path d="M47 16l6-9" stroke="#14381f" stroke-width="11" stroke-linecap="round"/><path d="M47 16l6-9" stroke="${m}" stroke-width="6.500" stroke-linecap="round"/><circle cx="41" cy="27" r="7.500" fill="#14381f"/><circle cx="41" cy="27" r="5" fill="${l?'#ffc93c':'#e6ebe2'}"/>${l>1?`<path d="M12 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${m}"/>`:''}${l>2?'<path d="M27 22l1.500 3.500L32 27l-3.500 1.500L27 32l-1.500-3.500L22 27l3.500-1.500z" fill="#ffc93c"/>':''}</svg>`};
const MAYDO='<svg class="i" viewBox="0 0 32 32" aria-hidden="true"><path d="M25 3l-12 19" stroke="#1c5a34" stroke-width="3.400" stroke-linecap="round"/><path d="M23 2l6 4" stroke="#f0487a" stroke-width="4" stroke-linecap="round"/><ellipse cx="11" cy="24" rx="9" ry="5" fill="#ffe08a" stroke="#e8662f" stroke-width="3"/></svg>',SO='<svg class="i" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 14h24v13H4z" fill="#b8702f"/><path d="M4 14q0-9 12-9t12 9z" fill="#d98f45"/><path d="M4 14h24M9 6v21M23 6v21" stroke="#ffc93c" stroke-width="2.600"/><path d="M13 12h6v7h-6z" fill="#ffc93c" stroke="#6b4410" stroke-width="1.400"/></svg>';

const THEM={goldship:.2,lappland:.2,koyuki:.15,haru:.1,gummy:.1,tamamo:.1,phibi:.1}; // bé hợp nghề dù không có thẻ nhặt đồ
const BE_CO=['Mình đào được nè!','Tặng bạn đó!','Nhìn nè, nhìn nè!','Có đồ rồi!'],BE_KHONG=['Toàn cát là cát...','Hụt rồi, lát tìm tiếp!','Chỉ có con cua thôi.'];

/* ---------- Luật, không đụng DOM ---------- */
/** Tài tìm đồ của bé, 0 tới 0.4: từ thẻ nhặt đồ, thẻ may mắn và tính cách. */
export const tai=id=>{const f=farmOf(id);return Math.min(.4,(f.gift||0)+(f.lucky||0)+(f.dao||0)+(THEM[id]||0))};
/** Một lần bé đào: trượt thì null. */
export const beBoc=(id,o,R=Math.random)=>o.lon||R()<.5+tai(id)+(o.them||0)?boc({...o,ch:o.lon?5:tai(id)*10,giua:!!o.lon,be:[id]},R):null; // them: phần may cộng dồn từ các lần hụt, lon: lần này trúng lớn;
export function fixKho(S){const d=S.bien2??={};d.x=Number.isFinite(d.x)?cl(Math.floor(d.x),0,XENG):XENG;if(!Number.isFinite(d.m))d.m=Date.now();d.du=Number.isFinite(d.du)?Math.max(0,d.du):0;d.co??={};for(const k in d.co)if(!DO[k]||!(d.co[k]>0))delete d.co[k];d.nh??={};d.ai??={};const b=d.be??={};delete b.bat;b.d??=0;b.n??=0;b.m??={};b.moi??=0;b.L=Array.isArray(b.L)?b.L.filter(l=>DO[l?.[1]]).slice(0,20):[];d.ch??=0;d.n??=0;if(!Array.isArray(d.don?.L))d.don=null;else d.don.L=d.don.L.filter(o=>DO[o?.k]&&o.con>0);return d}
/** Hồi xẻng theo giờ thật. Chỉ tính phần giờ vượt mốc xa nhất đã thấy, nên chỉnh đồng hồ lùi rồi tiến không được thêm xẻng; lúc đồng hồ bị lùi thì đếm bằng thời gian đang chơi. */
export function hoi(d,dt,now=Date.now(),hs=HOI){if(now>=d.m){d.du+=now-d.m;d.m=now}else d.du+=dt*1000;if(d.x>=XENG){d.du=0;return 0}const n=Math.min(XENG-d.x,Math.floor(d.du/(hs*1000)));d.x+=n;d.du-=n*hs*1000;if(d.x>=XENG)d.du=0;return n}
const buoi=h=>h>=5&&h<12?'sang':h>=12&&h<19?'chieu':'dem';
/** Triều rút 5-8 giờ và 16-19 giờ. Trả về 0..1, đổi dần trong nửa giờ. */
export const trieu=h=>Math.max(cl(Math.min((h-5)/.5,(8-h)/.5)),cl(Math.min((h-16)/.5,(19-h)/.5)));
/** Bốc một món. ch: chuỗi trúng, giua: đào ngay giữa, uot: dải cát ướt, gio: giờ trong game, co: đã có, be: mã các bé đang ở biển, tile: tỉ lệ theo máy dò. */
export function boc({ch=0,giua=false,uot=false,gio=10,co={},be=[],tile=TILE},R=Math.random){const f=1+.1*Math.min(5,ch)+(giua?.3:0),b=buoi(gio),W=BAC.map(r=>tile[r]*(r==='common'?1:f));let x=R()*W.reduce((a,c)=>a+c,0),i=0;while(i<W.length-1&&(x-=W[i])>=0)i++;
 const L=IDS.filter(k=>bac(k)===BAC[i]&&(!DO[k][4]||(DO[k][4]==='rut'?uot:DO[k][4]===b))).map(k=>[k,(DO[k][4]?3:1)*(co[k]?1:1.6)*(be.some(id=>DUYEN[k]?.[id])?2:1)]);
 let y=R()*L.reduce((a,c)=>a+c[1],0);for(const[k,w]of L)if((y-=w)<0)return k;return L.at(-1)[0]}

/* ---------- Bán, chỉ xe hàng rong gọi ---------- */
export const hinhMon=(k,x='')=>tim(k,x);
/** Bản dư: bản đầu luôn nằm lại trong sổ. */
export const duCua=(S,k)=>Math.max(0,(S.bien2?.co?.[k]||0)-1);
/** Món xe đang tìm trong chuyến này: gấp GAP giá, mỗi món nhận MOI cái. */
export const GAP=1.5,MOI=3,timMua=S=>S.an?.o&&S.bien2?.don?.d===S.an.lan?S.bien2.don.L.filter(o=>o.con>0):[];
export function donMoi(S,R=Math.random){const d=S.bien2;if(!S.an?.o||d.don?.d===S.an.lan)return;const L=IDS.filter(k=>BAC.indexOf(bac(k))<3),r=[];while(r.length<2){const A=L.filter(k=>!r.includes(k)),C=A.filter(k=>duCua(S,k)),Q=A.filter(k=>d.co[k]),x=R(),B=x<.5&&C.length?C:x<.8&&Q.length?Q:A;r.push(B[R()*B.length|0])}d.don={d:S.an.lan,L:r.map(k=>({k,con:MOI}))}}
/** Bán n cái món k được bao nhiêu xu; món đang tìm thì mấy cái đầu tính gấp rưỡi. */
export const triGia=(S,k,n)=>{const c=Math.min(n,timMua(S).find(o=>o.k===k)?.con||0);return c*Math.round(gia(k)*GAP)+(n-c)*gia(k)};
export function banMon(S,k,n=1){n=DO[k]?Math.min(Math.floor(n)||0,duCua(S,k)):0;if(n<1)return 0;const x=triGia(S,k,n),o=timMua(S).find(o=>o.k===k);if(o)o.con=Math.max(0,o.con-n);S.bien2.co[k]-=n;S.coins+=x;return x}
/** Nhận một món: bản đầu được thưởng xu và nằm trong sổ. Trả về true nếu là món mới. */
export function nhanMon(S,k){const d=S.bien2,moi=!d.co[k];d.co[k]=(d.co[k]||0)+1;if(moi)S.coins+=gia(k);return moi}

/* ---------- Trò chơi ---------- */
export function createKho(G,X){ // X: {cv, drops(), cam(), camX(x), hand()}
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,D=()=>G.S.bien2,O=()=>G.OM.beach,gio=()=>G.S.t/60,du=k=>duCua(G.S,k),may=()=>mayCua(G.S),M=()=>MAY[may()]||MAY[1];
 let on=false,m={x:0,y:0},cho=[],ho=null,hien=null,cu=[],hat=[],song=[],g=null,bipT=0,nguoi=null,nguoiT=6,moiT=9,giay=0,T=0,nhat=0,xem='',memo={},trT=null,toi=null,rung=0;
 const xung=()=>{const c=X.cam();return{...c,D:c.H-c.HZ}};
 const bo=x=>{const{W,HZ}=X.cam(),L=O(),t=cl((x/W-.2)/.55);return HZ+L.sa+(L.sb-L.sa)*t*t*(3-2*t)+Math.sin(x/70)*4+Math.sin(x/31+1)*2}; // mép nước, giống shore ở maps.js
 const rong=()=>Math.min(38,xung().D*.085)*trieu(gio());
 const day=()=>{const{H,Z}=X.cam();return H-((el.querySelector('.kb-bar').offsetHeight||58)+(innerHeight>500?56:26))/Z};
 const kep=(x,y)=>{const{W}=X.cam();x=cl(x,34,W-34);return{x,y:cl(y,Math.min(bo(x)+18-rong(),day()-10),day())}};
 const xy=s=>{const{W,HZ,D}=xung();return[s.u*W,HZ+s.v*D]};
 const cach=(x,y,s)=>{const[a,b]=xy(s);return Math.hypot(a-x,(b-y)*1.4)};
 const ganNhat=(x,y)=>{let s=null,d=1e9;for(const c of cho){const k=cach(x,y,c);if(k<d){d=k;s=c}}return{s,d}};
 /** Chỗ bị dù, lâu đài, tán dừa che. n: chừa thêm bao nhiêu cho bé đứng. */
 const vuong=(x,y,n)=>{const L=O();return(L.solid||[]).some(o=>Math.abs(x-o.x)<o.rx+20+n&&y<o.y+o.ry+14&&y>o.y-(o.rx>30?105:60))||(L.palms||[]).some(q=>Math.abs(x-q.x-q.d*q.h*.34)<84+n&&y>q.y-q.h-44&&y<q.y-q.h+72+n*4)};
 /** Giấu một món mới, xa các món kia và không nằm dưới dù, lâu đài. */
 function giau(uot){const{W,HZ,D}=xung();let best=null;for(let i=0;i<60;i++){const x=uot?rnd(W*.33,W-60):rnd(56,W-56),y=uot?bo(x)+rnd(12-rong(),12):rnd(bo(x)+48,day()-10);if(y>day()-6||vuong(x,y,0))continue;best={u:x/W,v:(y-HZ)/D,uot:!!uot};if(cho.every(c=>cach(x,y,c)>(i<35?230:120))&&Math.hypot(x-m.x,y-m.y)>(i<35?170:60))break}
  if(best)cho.push(best)}
 function du3(){const k=trieu(gio());if(k<.35)cho=cho.filter(s=>!s.uot||s===ho?.s);cho=cho.filter(s=>{const[x,y]=xy(s);return s===ho?.s||s.uot||y<day()&&y>bo(x)+30});if(k>.8&&!cho.some(s=>s.uot)){if(cho.length>2)cho.shift();giau(true)}while(cho.length<3){const n=cho.length;giau(false);if(cho.length===n)break}}

 /* tiếng */
 let ac;const keu=(f,len=.07,type='sine',v=.05,to,at=0)=>{if(G.S.mute)return;try{ac??=new(window.AudioContext||webkitAudioContext);if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),q=ac.createGain(),t=ac.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(q).connect(ac.destination);o.start(t);o.stop(t+len)}catch{}};
 function xuc(n,am=.3){if(G.S.mute)return;try{ac??=new(window.AudioContext||webkitAudioContext);const L=ac.sampleRate*.14|0,b=ac.createBuffer(1,L,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<L;i++)a[i]=(Math.random()*2-1)*(1-i/L)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),q=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=900+n*350;q.gain.value=am;s.connect(f).connect(q).connect(ac.destination);s.start();keu(150+n*30,.09,'triangle',am/3,80)}catch{}}
 const nhacHien=(r,am=1)=>{const i=BAC.indexOf(r),N=[523,659,784,1047,1319,1568,2093];for(let j=0;j<=i+1;j++)keu(N[j],.22,'triangle',.09*am,0,j*.09);if(i>2)for(let j=0;j<6;j++)keu(1568+j*180,.16,'sine',.035,0,.5+j*.06)};

 /* khung nút */
 const el=document.createElement('section');el.id='kb';el.hidden=true;el.setAttribute('aria-label','Tìm kho báu');
 el.innerHTML=`<div class="kb-mo"><button data-kbm>${MAYDO}<span><b>Tìm kho báu</b><small></small></span></button><button data-kbs aria-label="Kho báu đã tìm được">${SO}<i class="kb-n" hidden></i></button><button data-kbg aria-label="Giao bé đào kho báu" title="Chọn bé ra biển đào giúp">${NHO}<span><b>Giao bé đào</b><small></small></span></button></div>
 <p class="kb-gio" role="status"></p><div class="kb-bar"><button class="kb-t" data-kbt aria-label="Nghỉ tìm">×</button><div class="kb-x">${G.svg('shovel')}<span><b></b><small></small></span></div><button data-kbs aria-label="Kho báu đã tìm được">${SO}<span>Kho báu</span><i class="kb-n" hidden></i></button><button class="kb-d" data-kbd></button></div><div class="kb-the" hidden></div>`;
 G.root.append(el);const $=s=>el.querySelector(s);
 const put=(s,h)=>{if(memo[s]!==h){memo[s]=h;el.querySelectorAll(s).forEach(e=>e.innerHTML=h)}},an=(s,h)=>el.querySelectorAll(s).forEach(e=>{if(e.hidden!==h)e.hidden=h});
 const conLai=()=>{const s=Math.max(0,Math.ceil(M().hoi-D().du/1000));return`${s/60|0}:${String(s%60).padStart(2,'0')}`};
 const banDuoc=()=>timMua(G.S).some(o=>du(o.k)>0);
 const duNhom=n=>IDS.filter(k=>DO[k][3]===n).every(k=>D().co[k]),duHet=()=>IDS.every(k=>D().co[k]),choThuong=()=>Object.keys(NHOM).some(n=>!D().nh[n]&&duNhom(n))||duHet()&&!D().nh.het;
 function hud(){const s=G.S,here=s.map==='beach'&&!G.house.on;if(el.hidden===here)el.hidden=!here;if(!here)return;if(el.classList.contains('do')!==on)el.classList.toggle('do',on);const d=D(),k=trieu(gio())>.35,b=buoi(gio());
  el.classList.toggle('chua',!may());put('[data-kbm] small',!may()?'Chưa có máy dò':d.x?`Có ${d.x} xẻng`:`Thêm xẻng sau ${conLai()}`);{const b=B();put('[data-kbg] small',!may()?'Cần máy dò':b.n>=TRAN?'Hôm nay đủ rồi':`Hôm nay ${b.n}/${TRAN} món`)}an('.kb-n',!(banDuoc()||choThuong()||d.be.moi>0));
  if(!on)return;put('.kb-x b',`${d.x}/${XENG}`);put('.kb-x small',d.x<XENG?`+1 sau ${conLai()}`:'Đầy xẻng');$('.kb-x').classList.toggle('het',!d.x);
  put('.kb-gio',(k?'<b>Triều đang rút.</b> Dò thử dải cát ướt':b==='dem'?'<b>Đêm.</b> Có món chỉ ban đêm mới ra':b==='sang'?'Buổi sáng, nước đang lên':'Buổi chiều, nước đang lên')+(d.ch>1?` <em>Chuỗi ${Math.min(5,d.ch)}</em>`:''));
  const n=ganNhat(m.x,m.y).d,nong=n<GAN[1];put('.kb-d',hien?'Dò tiếp':ho?`Đào nữa <small>${ho.n}/3</small>`:!d.x?'Hết xẻng':'Đào');$('.kb-d').classList.toggle('nong',!hien&&(!!ho||nong&&d.x>0));$('.kb-d').classList.toggle('mo',!d.x&&!ho&&!hien)}
 const buon=()=>{G.SFX.no();G.tip(`Hết xẻng rồi. Thêm 1 xẻng sau ${conLai()}, tắt game vẫn được thêm`)};

 /* vào, ra */
 /** Chưa có máy dò: chỉ lời, không chỉ chỗ xe đứng. */
const chuaCo=()=>{G.SFX.no();G.tip(G.S.an?.o?'Cần máy dò mới tìm được. Xe hàng rong bí ẩn đang ở đâu đó ngoài kia, đi tìm thử nhé':'Cần máy dò mới tìm được. Xe hàng rong bí ẩn có bán, vài ngày ghé một lần. Nghe tiếng chuông xe thì đi tìm nhé')};
function vao(){if(on||G.S.map!=='beach')return;if(!may())return chuaCo();on=true;X.canh(true);X.hand();document.body.classList.add('dokho');el.classList.add('do');const{CX,VW,H}=X.cam();m=kep(CX+VW/2,H*.68);toi=null;ho=hien=null;cho=[];du3();nguoiT=5;bipT=.4;keu(520,.1,'sine',.05,900);const d=D();
  const be=G.pets.filter(p=>p.s.m==='beach');if(!be.length)goi();
  if(!d.hd){d.hd=1;G.tip(TOUCH?'Kéo máy dò trên cát. Vòng càng đỏ, bíp càng nhanh là càng gần. Chạm máy dò để đào':'Rê chuột trên cát. Vòng càng đỏ, bíp càng nhanh là càng gần. Bấm để đào')}hud()}
 const TOUCH=matchMedia('(hover:none)').matches;
 function thoat(){if(!on)return;on=false;X.canh(false);if(ho){D().x=Math.min(XENG,D().x+1);ho=null}dong();g=null;nguoi=null;document.body.classList.remove('dokho');X.cv.style.cursor='';el.classList.remove('do');hud()}
 let goiT=20;
 /** Biển vắng thì gọi một bé tới giúp, ưu tiên bé khéo nhặt đồ. */
 function goi(){const L=G.pets.filter(p=>['','bien'].includes(G.viec?.cua?.(p.id)||'')&&!p.sk&&!p.outing&&!p.s.c&&!p.job&&!['resto','market','house'].includes(p.s.m)&&['idle','move','happy'].includes(p.st)&&Math.min(p.s.s[0],p.s.s[3])>35&&!G.hid(p.id)).sort((a,b)=>kheo(b.id)-kheo(a.id));const p=L[0];if(p){G.talk(p,'Đợi mình với!');G.travel(p,'beach',()=>{if(p.s.m==='beach'){G.go(p,'happy',2);G.talk(p,'Mình tới giúp nè!');nguoiT=3}})}}
 const kheo=id=>{const f=farmOf(id);return(f.gift||0)+(f.lucky||0)+(f.dao||0)};

 /* đào */
 function dao(){if(!on)return;if(hien){if(hien.t>.55)dong();return}if(T-nhat<.13)return;const d=D();if(!ho){if(d.x<=0)return buon();if(d.x>=XENG){d.du=0;d.m=Math.max(d.m,Date.now())}d.x--;const{s,d:c}=ganNhat(m.x,m.y);ho={x:m.x,y:m.y,n:0,t:0,s:c<GAN[1]?s:null,kq:tinh(s,c)};toi=null}
  if(ho.n>=3)return;nhat=T;ho.n++;ho.k=1;xuc(ho.n);try{navigator.vibrate?.(18)}catch{}if(!calm)rung=.16;
  for(let i=0;i<(calm?5:13);i++)hat.push({x:ho.x+rnd(-12,12),y:ho.y,vx:rnd(-95,95),vy:rnd(-210,-90),l:rnd(.4,.75),r:rnd(1.600,4),c:pick(['#e2b86d','#f6d793','#c99a50'])});
  if(ho.n===2&&ho.kq.id&&BAC.indexOf(bac(ho.kq.id))>1)keu(880,.3,'sine',.05,1500);if(ho.n===3)ho.t=.26;hud()}
 function tinh(s,c){const d=D();if(c<GAN[1]){const be=G.pets.filter(p=>p.s.m==='beach').map(p=>p.id),giua=c<GAN[0];return{id:boc({ch:d.ch,giua,uot:s.uot,gio:gio(),co:d.co,be,tile:M().tile}),giua}}
  if(c<GAN[2]){const[x,y]=xy(s),a=x-m.x,b=y-m.y;return{gan:1,xu:2+(Math.random()*3|0),loi:'Hụt một chút! Lệch sang '+(Math.abs(a)>Math.abs(b)*1.4?a>0?'phải':'trái':b>0?'phía dưới':'phía trên')+' nữa thôi.'}}
  return Math.random()<.5?{xu:1+(Math.random()*3|0),loi:'Chỉ có vài vỏ sò. Chờ vòng đỏ rồi hẵng đào.'}:(([loi,h])=>({xu:0,loi,h}))(pick(KHONG))}
 const nhan=k=>nhanMon(G.S,k);
 function lo(){const d=D(),S=G.S,k=ho.kq,h=ho;ho=null;d.n++;if(k.id)G.cap?.them(k.id&&!D().co[k.id]?10:5,'kho');cu.push({x:h.x,y:h.y,l:14});if(cu.length>8)cu.shift();hien={t:0,x:h.x,y:h.y,...k};
  if(k.id){const r=bac(k.id),i=BAC.indexOf(r),moi=hien.moi=nhan(k.id);d.ch=Math.min(5,d.ch+1);cho=cho.filter(s=>s!==h.s);nguoi=null;du3();nhacHien(r);if(i>=2&&!calm)celebrate();mung(k.id,i);
   if(moi)G.fx({m:'beach',txt:'+'+gia(k.id),x:h.x,y:h.y-20,vx:0,vy:-34,l:1.300})}
  else{d.ch=0;if(k.xu){S.coins+=k.xu;G.SFX.coin();G.fx({m:'beach',txt:'+'+k.xu,x:h.x,y:h.y-20,vx:0,vy:-40,l:1})}else keu(300,.16,'triangle',.06,190)}
  if(k.id)G.cap?.them?.(hien.moi?10:5,'kho');the();G.save(true);G.ui();hud()}
 /** Các bé đang rảnh ở gần chạy lại mừng món từ Hiếm trở lên. */
 function mung(id,i){const L=G.pets.filter(p=>p.s.m==='beach'&&['idle','move','happy','pat'].includes(p.st)&&!p.sk&&!p.s.c&&!viec.has(p.id)&&!G.hid(p.id)),q=L.find(p=>DUYEN[id]?.[p.id]);let n=0;if(i<1&&!q)return;for(const p of L.sort((a,b)=>Math.abs(a.x-hien.x)-Math.abs(b.x-hien.x)).slice(0,4)){if(p!==q&&i<1)continue;p.then=null;const den=()=>{G.go(p,'happy',3);if(i>1)G.say(p,'heart')};if(i>1&&Math.abs(p.x-hien.x)>90)G.walk(p,cl(hien.x+(n%2?-1:1)*(74+n*26),50,X.cam().W-50),cl(hien.y+6+n*5,bo(hien.x)+40,X.cam().H-20),true,den);else den();G.cheer(p,3+i*2);if(p===q)G.talk(p,DUYEN[id][p.id]);else if(n===0&&!q)G.talk(p,pick(REO));if(p===q||n===0&&!q)G.voice(p.id,'joy');n++}}
 function the(){const e=$('.kb-the'),h=hien,{H,Z}=X.cam();if(!h)return e.hidden=true;let t;if(h.id){const r=bac(h.id),n=du(h.id),xong=h.moi&&duNhom(DO[h.id][3])&&!D().nh[DO[h.id][3]];
   t=`<p class="kb-b"><span class="rarity-${r}"><i class="rarity-dot"></i>${RNAME[r]}</span>${h.giua?'<span>Ngay giữa</span>':''}${D().ch>1?`<span>Chuỗi ${D().ch}</span>`:''}</p><h3>${ten(h.id)}</h3><p>${DO[h.id][5]}</p><p class="kb-k">${h.moi?`<b class="moi">Món mới!</b> Thưởng ${gia(h.id)} xu, đã cất vào sổ.`:`<span>Bạn dư ${n} cái</span>`}${xong?' <b>Đủ nhóm, mở Kho báu nhận thưởng!</b>':''}</p>${!h.moi&&n?`<p>Để dành bán ở xe hàng rong, ${gia(h.id)} xu một cái.</p>`:''}`;e.className=`kb-the rarity-${r} b-${r}`}
  else{t=`<h3>${h.gan?'Suýt trúng!':h.xu?'Vỏ sò':'Không có gì'}</h3><p>${h.loi}</p>${h.xu?`<p class="kb-k">Nhặt được vỏ sò, +${h.xu} xu</p>`:''}`;e.className='kb-the'}
  e.classList.toggle('duoi',h.y<H*.56&&(h.y*Z<H*Z-300||h.y<H*.45));{const{CX,VW}=X.cam();e.classList.toggle('trai',h.x-CX>VW*.5)}e.innerHTML=t;e.hidden=true;h.the=false}
 function dong(){hien=null;$('.kb-the').hidden=true}

 /* các bé đào khi được giao việc bien (kiem-xu.js, viec.js gọi beDao): xẻng riêng, không đụng tới xẻng của người chơi */
 const viec=new Map,noi=[];let mauBe=0; // viec: bé đang đi hoặc đang đào {x,y,t,k,buoc}
 const B=()=>{const b=D().be;if(b.d!==G.S.day){b.d=G.S.day;b.n=0;b.m={}}return b},khoe=p=>p.s.s[0]>35&&p.s.s[3]>30,ranh=p=>['idle','happy'].includes(p.st)&&!p.sk&&!p.outing&&!p.duo&&!p.s.c&&!p.job&&!p.wish&&!G.hid(p.id);
 function tickBe(dt){const L=G.pets.filter(p=>p.s.m==='beach');for(const id of viec.keys())if(!L.some(p=>p.id===id))viec.delete(id);if(!L.length&&!noi.length)return;const thay=G.S.map==='beach'&&!G.house.on;
  for(const p of L){const v=viec.get(p.id);if(v){dang(p,v,dt,thay);continue}if(p.kb>0)p.kb-=dt}
  for(let i=noi.length;i--;)if((noi[i].t-=dt)<0)noi.splice(i,1)}
 /** Bé có đào được ngay lúc này không: có máy dò, còn lượt trong ngày, khoẻ, rảnh, đã nghỉ đủ từ lần trước. */
function duocDao(p){const b=B();return!!may()&&G.S.maps.includes('beach')&&!viec.has(p.id)&&b.n+viec.size<TRAN&&(b.m[p.id]||0)<TRANBE&&viec.size<CUNG&&nguoi?.id!==p.id&&khoe(p)&&ranh(p)&&!(p.s.m==='beach'&&p.kb>0)}
/** Bé làm một lần việc đào ở biển, chưa ở biển thì ra biển trước. true: đang làm hoặc vừa bắt đầu; false: hiện chưa làm được, kể cả đang nghỉ giữa hai lần đào. */
function beDao(p){if(viec.has(p.id))return true;if(!duocDao(p))return false;if(p.s.m!=='beach'){p.kb=0;G.travel(p,'beach');return true}return batDau(p)}
function batDau(p){const{W,HZ,D}=xung(),uot=trieu(gio())>.8&&Math.random()<.4;let c=null;for(let i=0;i<30&&!c;i++){const x=cl(p.x+rnd(-260,260),90,W-90),y=uot?bo(x)+rnd(14-rong(),14):rnd(bo(x)+50,X.cam().H-46);if(!vuong(x,y,20)&&![...viec.values()].some(v=>Math.hypot(v.x-x,v.y-y)<120)&&!(on&&Math.hypot(m.x-x,m.y-y)<90))c={x,y}}
  if(!c){p.kb=15;return false}const be=p.x<c.x?-1:1,v={...c,u:c.x/W,v:(c.y-HZ)/D,uot,be,t:26,buoc:0};viec.set(p.id,v);if(G.S.map==='beach')G.talk(p,pick(['Để mình đào thử!','Mình tìm phụ nha!','Có mùi kho báu!']));G.walk(p,...(on?[c.x+be*40,c.y-2]:G.spot('beach')),false,()=>{if(viec.get(p.id)!==v||p.s.m!=='beach')return;v.buoc=1;v.t=4.6/toc(p);v.nhip=.5;v.n=0;G.go(p,'pat',6)});return true}
 const toc=p=>Math.max(.5,G.viec?.toc?.(p.id)??1); // thẻ, đồng đội, quản lý: đào nhanh hơn, nghỉ giữa hai hố ngắn hơn
 const thoiDao=(p,s)=>{viec.delete(p.id);p.kb=s};
 function dang(p,v,dt,thay){v.t-=dt;if(!v.buoc){if(v.t<0||p.st!=='move')thoiDao(p,20);return}
  if(!['pat','idle','happy'].includes(p.st)||p.z>0)return thoiDao(p,25);if(p.st!=='pat')G.go(p,'pat',3);p.wait=Math.max(p.wait,1);p.dir=v.be<0?'R':'L';v.k=Math.max(0,(v.k||0)-dt*4);
  if((v.nhip-=dt)<0&&v.t>.4){v.nhip=.85;v.k=1;v.n=Math.min(3,v.n+1);if(thay){if(!on)xuc(0,.12);const{W}=X.cam(),{HZ,D}=xung();for(let i=0;i<(calm?3:8);i++)hat.push({x:v.u*W+rnd(-9,9),y:HZ+v.v*D,vx:rnd(-70,70),vy:rnd(-170,-70),l:rnd(.35,.6),r:rnd(1.500,3.200),c:pick(['#e2b86d','#f6d793','#c99a50'])})}}
  if(v.t<=0)xongBe(p,v,thay)}
 function xongBe(p,v,thay){thoiDao(p,rnd(...NHIP)*(1-tai(p.id)*.5)/toc(p));const d=D(),b=B(),{W}=X.cam(),{HZ,D:H}=xung();G.gain(p,3,-5);G.gain(p,0,-2);if(thay)cu.push({x:v.u*W,y:HZ+v.v*H,l:10});const mh=G.noiTai?.may?.(p.id)||{them:0,lon:false},k=beBoc(p.id,{uot:v.uot,gio:gio(),co:d.co,...mh});if(k)G.noiTai?.trung?.(p);else G.noiTai?.hut?.(p);if(k&&mh.lon){G.S.coins+=20;G.fx({m:'beach',txt:'Trúng lớn! +20',x:p.x,y:p.y-150,vx:0,vy:-30,l:2})}
  if(!k){G.go(p,'idle',3);if(thay)G.talk(p,pick(BE_KHONG));return}
  const moi=nhan(k),i=BAC.indexOf(bac(k));b.n++;b.m[p.id]=(b.m[p.id]||0)+1;b.L.unshift([p.id,k,moi?1:0,G.S.day]);b.L.length=Math.min(20,b.L.length);if(moi)d.ai[k]=p.id;G.gain(p,2,10);G.cheer(p,8);G.go(p,'happy',3.600);
  if(thay){noi.push({id:p.id,k,t:3.600});G.talk(p,DUYEN[k]?.[p.id]||pick(BE_CO));if(i>1)G.say(p,'heart');if(!on)nhacHien(bac(k),.5);G.voice(p.id,'joy');if(!hien&&!ho)G.tip(`${G.name(p.id)} tìm thấy ${ten(k).toLowerCase()}${moi?`, món mới! Thưởng ${gia(k)} xu`:', để dành bán được '+gia(k)+' xu'}`)}
  if(!thay||hien||ho)b.moi=Math.min(20,b.moi+1);G.save();G.ui();hud()}
 /** Mở bảng giao việc của kiem-xu.js. */
const giaoBe=()=>may()?G.open('kiemxu'):chuaCo();

/* bảng */
let xemBe=null;const beHtml=()=>{const b=B();if(b.moi>0){xemBe=b.moi;b.moi=0;hud()}const L=b.L.slice(0,6);return`<div class="kb-be"><p><strong>Các bé tìm giúp</strong><br>${!may()?'Có máy dò rồi mới giao bé ra biển đào được.':`${(b=>b.length?b.map(i=>G.name(i)).join(', ')+' đang nhận việc đào.':'Chưa giao bé nào đào ở biển.')((G.viec?.ds?.('bien')||[]).filter(i=>G.PETS[i]))} Hôm nay ${b.n}/${TRAN} món, không tốn xẻng của bạn.`}</p>${may()?'<button class="buy" data-kbg>Giao bé đào</button>':''}${L.length?`<ul>${L.map(([id,k,moi],i)=>`<li${i<(xemBe||0)?' class="moi"':''}><span class="ac-face" style="${G.PETS[id]?G.face(id):''}"></span>${tim(k)}<span><b>${ten(k)}</b><small>${G.PETS[id]?G.name(id):'Một bé'} tìm thấy${moi?`, món mới +${gia(k)} xu`:''}</small></span></li>`).join('')}</ul>`:''}</div>`};
 const tab=v=>`<div class="dx-f kb-tab"><button data-kbv="kho" aria-pressed="${v==='kho'}">Đồ đào được</button><button data-kbv="khoso" aria-pressed="${v==='khoso'}">Sổ sưu tập ${IDS.filter(k=>D().co[k]).length}/${IDS.length}${choThuong()?' <i class="kb-n"></i>':''}</button></div>`;
 function view(v){if(v!=='kho'&&v!=='khoso')return null;const S=G.S,d=D(),t=`Kho báu, bạn có ${S.coins} xu`,coin=G.svg('coin');
  if(v==='kho'){const L=IDS.filter(k=>du(k)>0).sort((a,b)=>gia(b)-gia(a)),m=MAY[may()],sum=L.reduce((a,k)=>a+du(k)*gia(k),0);
   return{t,h:tab(v)+`<div class="kb-kh">${mayHinh(may())}<p><strong>${m?m.n:'Chưa có máy dò'}</strong><br>${m?`Thêm 1 xẻng mỗi ${m.hoi} giây.${may()<3?' Xe hàng rong có loại tốt hơn.':''}`:'Xe hàng rong bí ẩn có bán. Vài ngày xe ghé một lần, nghe tiếng chuông thì đi tìm quanh các khu.'}</p></div>`+beHtml()+
    (L.length?`<h3>Đồ dư <small>đáng giá ${sum} xu</small></h3><p>Xe hàng rong bí ẩn mua lại hết. ${G.S.an?.o?'<b>Xe đang ở đâu đó quanh đây.</b>':'Cứ để dành, vài ngày xe lại tới.'}</p>`+L.map(k=>`<div class="row kb-r rarity-${bac(k)}"><div class="pic">${tim(k)}</div><p><strong>${ten(k)}</strong><br><span class="rarity-dot"></span> ${RNAME[bac(k)]}, dư ${du(k)} cái</p><b class="kb-gt">${coin}${gia(k)}</b></div>`).join(''):`<div class="kb-tr">${MAYDO}<p><strong>Chưa có đồ trùng.</strong><br>Món mới tìm được đã thưởng xu ngay và nằm trong sổ. Tìm thêm cái thứ hai là đem bán được.</p></div>`)}}
  const tat=duHet();return{t,h:tab(v)+Object.entries(NHOM).map(([n,[nm,xu]])=>{const L=IDS.filter(k=>DO[k][3]===n),c=L.filter(k=>d.co[k]).length,full=c===L.length,s=L.includes(xem)?xem:'';
   return`<h3>${nm} <small>${c}/${L.length}</small>${d.nh[n]?'<span class="kb-ok">Đã nhận thưởng</span>':`<button class="buy" data-kbn="${n}" ${full?'':'disabled'}>${full?'Nhận':'Đủ nhóm'} ${coin}${xu}</button>`}</h3><div class="kb-l">${L.map(k=>`<button data-kbi="${k}" class="rarity-${bac(k)}${d.co[k]?'':' chua'}" aria-pressed="${s===k}" aria-label="${d.co[k]?ten(k):'Món chưa có'}">${tim(k)}<b>${d.co[k]?ten(k):'???'}</b>${DO[k][4]?`<small>${KHIN[DO[k][4]]}</small>`:''}${d.co[k]>1?`<em>×${d.co[k]}</em>`:''}</button>`).join('')}</div>${s?chiTiet(s):''}`}).join('')+`<h3>Đủ cả ${IDS.length} món${d.nh.het?'<span class="kb-ok">Đã nhận thưởng</span>':`<button class="buy" data-kbn="het" ${tat?'':'disabled'}>${tat?'Nhận':'Thưởng'} ${coin}${TATCA}</button>`}</h3>`}}
 function chiTiet(k){const co=D().co[k],B=Object.keys(DUYEN[k]||{}).filter(i=>G.PETS[i]&&(G.S.g.ever.includes(i)));return`<div class="kb-ct rarity-${bac(k)}"><p><strong>${co?ten(k):'???'}</strong> <span class="rarity-dot"></span> ${RNAME[bac(k)]}, ${gia(k)} xu</p><p>${co?DO[k][5]:'Chưa tìm được món này.'}${co&&D().ai[k]&&G.PETS[D().ai[k]]?` Do ${G.name(D().ai[k])} tìm thấy.`:''}</p><p><b>Tìm lúc:</b> ${DO[k][4]?KHI[DO[k][4]]:'lúc nào cũng có'}.</p>${B.length?`<p><b>Bé có duyên:</b> ${B.map(i=>`<span class="ac-face" style="${G.face(i)}" title="${G.name(i)}"></span>${G.name(i)}`).join(' ')}. Có bé ở biển thì dễ tìm hơn.</p>`:''}</div>`}
 function click(q){if(q.kbv){G.open(q.kbv);return true}if('kbg'in q){giaoBe();return true}
  if(q.kbi){xem=xem===q.kbi?'':q.kbi;G.redraw();return true}
  if(q.kbn){const n=q.kbn,d=D();if(d.nh[n]||!(n==='het'?duHet():duNhom(n)))return true;d.nh[n]=1;const x=n==='het'?TATCA:NHOM[n][1];G.S.coins+=x;G.SFX.up();celebrate();G.save(true);G.ui();G.redraw();G.tip(`Đủ ${n==='het'?'cả sổ sưu tập':'nhóm '+NHOM[n][0]}! Thưởng ${x} xu`);return true}return false}
 /** Hàng trong Cửa hàng, chỉ hiện khi đã từng tìm kho báu. */
 const shop=()=>{const n=IDS.reduce((a,k)=>a+du(k),0);return D().n||n?G.row('shovel',`Kho báu biển (dư ${n})`,'Chỉ xe hàng rong bí ẩn mua lại, vài ngày xe ghé một lần','<button class="buy alt" data-kbv="kho">Xem</button>'):''};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;if('kbm'in q)return vao();if('kbt'in q)return thoat();if('kbg'in q)return giaoBe();if('kbs'in q){dong();return G.open(D().be.moi>0||banDuoc()||!choThuong()&&IDS.some(k=>du(k))?'kho':'khoso')}if('kbd'in q)return dao();});
 for(const i of['tools','pets'])document.getElementById(i)?.addEventListener('click',()=>thoat());
 addEventListener('keydown',e=>{if(!on||document.querySelector('dialog[open]')||e.target.matches?.('input,textarea'))return;const a={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(a){e.preventDefault();if(ho||hien)return;toi=null;m=kep(m.x+a[0]*11,m.y+a[1]*8);theo()}else if(e.key==='Escape')thoat();else if((e.key===' '||e.key==='Enter')&&!e.target.closest?.('button')){e.preventDefault();if(!e.repeat)dao()}});
 /** Máy dò tới gần mép thì màn hình lướt theo. */
 const theo=()=>{const{CX,VW,W}=X.cam();if(W-VW<2)return;if(m.x<CX+70)X.camX(m.x-70);else if(m.x>CX+VW-70)X.camX(m.x-VW+70)};

 /* tay và chuột. Cảm ứng: kéo máy dò thì dò, vuốt chỗ khác thì lướt map, chạm chỗ khác thì máy dò chạy tới, chạm máy dò thì đào. */
 function xuong(e,sx,x,y){if(!on||G.S.map!=='beach'||G.house.on)return false;if(X.drops().some(d=>d.m==='beach'&&Math.hypot(d.x-x,d.y-y)<26)&&!ho&&!hien)return false;
  if(e.button>0||g)return true;if(ho){dao();return true}if(hien){if(hien.t<.55)return true;dong()}
  if(e.pointerType==='mouse'){m=kep(x,y);toi=null;dao();return true}
  try{X.cv.setPointerCapture(e.pointerId)}catch{}const gan=Math.hypot(x-m.x,y-m.y)<64||Math.hypot(x-m.x-34,y-m.y+58)<48,{W,VW,CX}=X.cam();g={id:e.pointerId,sx,y,lx:sx,ly:y,gan,do:gan||W-VW<2,mx:m.x-x,my:m.y-y,cx:CX,di:false,x};if(gan)toi=null;return true}
 function keo(e,sx,y){if(!on||G.S.map!=='beach'||G.house.on)return false;const{CX}=X.cam();if(g){if(e.pointerId!==g.id)return true;g.lx=sx;g.ly=y;if(!g.di&&Math.hypot(sx-g.sx,y-g.y)>9){g.di=true;if(g.do&&!g.gan){g.mx=0;g.my=-46}}if(g.di){if(g.do){toi=null;m=kep(sx+CX+g.mx,y+g.my)}else X.camX(g.cx-(sx-g.sx))}return true}
  if(e.pointerType==='mouse'){X.cv.style.cursor=ho?'pointer':'none';if(!ho&&!hien){toi=null;m=kep(sx+CX,y)}return true}return false}
 const nha=e=>{if(!g||e.pointerId!==g.id)return;const h=g;g=null;if(h.di||e.type!=='pointerup')return;if(h.gan)dao();else toi=kep(h.x,h.y)};
 X.cv.addEventListener('pointerup',nha);X.cv.addEventListener('pointercancel',nha);

 /* mỗi khung hình */
 function tick(dt){const S=G.S,d=D();if(!d)return;const them=hoi(d,dt,Date.now(),M().hoi);T+=dt;if((giay-=dt)<0){giay=.25;hud()}if(them&&on&&d.x===them)keu(700,.12,'sine',.05,1100);
  tickBe(dt);if(S.map!=='beach'||G.house.on){if(on)thoat();moiT=9;toiT=1.200;return}if(toiT>0&&(toiT-=dt)<=0&&d.be.moi>0)G.tip(`Lúc bạn đi vắng, các bé tìm được ${d.be.moi} món. Bấm rương để xem`);
  cu=cu.filter(h=>(h.l-=dt)>0);for(const h of hat){h.l-=dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=620*dt}hat=hat.filter(h=>h.l>0);for(const s of song)s.t+=dt;song=song.filter(s=>s.t<.7);rung=Math.max(0,rung-dt);
  if(!on){if((moiT-=dt)<0){moiT=70;if((d.x>=5||!may())&&!document.querySelector('dialog[open]')){const p=G.pets.find(p=>p.s.m==='beach'&&p.st==='idle'&&!p.wish&&!viec.has(p.id));if(p){G.go(p,'happy',3);G.talk(p,may()?'Hình như có gì dưới cát!':'Giá mà có máy dò nhỉ...')}}}return}
  if(document.querySelector('dialog[open]'))return;
  if(toi){const a=toi.x-m.x,b=toi.y-m.y,r=Math.hypot(a,b),v=620*dt;if(r<=v||calm){m=toi;toi=null}else m={x:m.x+a/r*v,y:m.y+b/r*v}}else if(!ho&&!hien)m=kep(m.x,m.y);
  if(g?.do&&g.di){const{VW,CX}=X.cam(),e=Math.min(52,VW*.14),v=g.lx<e?g.lx-e:g.lx>VW-e?g.lx-VW+e:0;if(v){X.camX(CX+v*7*dt);m=kep(g.lx+X.cam().CX+g.mx,g.ly+g.my)}}
  if(ho){ho.k=Math.max(0,(ho.k||0)-dt*6);if(ho.n>=3&&(ho.t-=dt)<=0)lo();return}
  if(hien){hien.t+=dt;if(!hien.the&&hien.t>(hien.id&&!calm?.5:.12)){hien.the=true;$('.kb-the').hidden=false}return}
  du3T-=dt;if(du3T<0){du3T=1;du3();const L=G.pets.filter(p=>p.s.m==='beach');for(const p of L)p.since=Math.min(p.since,8)/* đang tìm chung thì các bé nán lại */;if(L.length)goiT=20;else if((goiT-=1)<0){goiT=40;goi()}}
  const n=ganNhat(m.x,m.y).d,h=nhiet(n);if((bipT-=dt)<0){bipT=[.09,.13,.27,.5,.85,1.500][h];if(d.x>0){keu([1500,1250,980,760,560,400][h],h<2?.05:.07,h<2?'square':'sine',h<2?.022:.035);song.push({t:0,h})}}
  if(nguoi){const s=nguoi.s;if((nguoi.t-=dt)<0||!cho.includes(s)||G.pets.find(p=>p.id===nguoi.id)?.s.m!=='beach')nguoi=null}else if((nguoiT-=dt)<0)giup()}
 let du3T=1,toiT=1.200;const nhiet=n=>{for(let i=0;i<GAN.length;i++)if(n<GAN[i]*(i>1?M().xa:1))return i;return 5};
 /** Một bé đang rảnh chạy tới gần chỗ có đồ. Bé khéo nhặt đồ đứng sát và tới thường xuyên hơn. */
 function giup(){const L=G.pets.filter(p=>p.s.m==='beach'&&['idle','happy','move'].includes(p.st)&&!p.sk&&!p.s.c&&!p.job&&p.s.s[3]>15&&!viec.has(p.id)&&!G.hid(p.id));if(!L.length||!cho.length){nguoiT=5;return}const p=L.map(p=>[kheo(p.id)+Math.random()*.4,p]).sort((a,b)=>b[0]-a[0])[0][1],gioi=kheo(p.id)>0,s=pick(cho),[x,y]=xy(s),W=X.cam().W,be=x>W-110?-1:x<110?1:p.x<x?-1:1,xa=gioi?44:rnd(62,100);nguoiT=gioi?rnd(13,20):rnd(20,30);
  p.then=null;G.walk(p,cl(x+be*xa,46,W-46),Math.min(y+(gioi?2:rnd(-14,14)),X.cam().H-18),true,()=>{G.go(p,'happy',6);G.talk(p,pick(gioi?NGOI:HINH));keu(gioi?1180:900,.09,'sine',.04,1500)});nguoi={id:p.id,s,t:18}}

 /* ---------- Vẽ ---------- */
 const IM={};const hinh=k=>IM[k]??=(()=>{const i=new Image;i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 64 64">${DO[k][6]}</svg>`);return i})();
 const ell=(c,x,y,a,b,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()},NONG=['#ff2f4f','#ff4b33','#ff8a1f','#ffc21f','#5cc9b0','#5b9df0'],CHU=['Ngay giữa!','Đào thôi!','Nóng!','Ấm','Hơi ấm','Lạnh'];
 /** Dưới chân bé: dải cát ướt lúc triều rút và các hố. */
 function nen(c){if(G.S.map!=='beach'||X.tg())return;const{W,HZ}=X.cam(),r=rong(),L=O();
  if(r>1){const px=L.pier.x,y1=bo(px)+30;c.save();c.beginPath();c.rect(-10,0,W+20,X.cam().H);c.moveTo(px-24,y1-70);c.lineTo(px-38,y1);c.lineTo(px+38,y1);c.lineTo(px+24,y1-70);c.closePath();c.clip('evenodd');
   const dai=(a,b,f)=>{c.fillStyle=f;c.beginPath();for(let x=-10;x<=W+10;x+=14)c.lineTo(x,bo(x)+a+Math.sin(x/38+(calm?0:T*.8))*2);for(let x=W+10;x>=-10;x-=14)c.lineTo(x,bo(x)+b);c.fill()};
   dai(-r-5,24,'#ffffffdd');dai(-r,30,'#cfa565');dai(-r+6,30,'#d9b274');dai(6,31,'#e6c486');c.strokeStyle='#fff6d855';c.lineWidth=2;for(let i=0;i<W/90;i++){const x=(i*97.3)%W,y=bo(x)-r*.5+(i%3)*9;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+16,y-3,x+32,y);c.stroke()}
   for(let i=0;i<W/130;i++){const x=(i*131+60)%W,y=bo(x)-r*.35+(i%2)*14;ell(c,x,y,2.4,1.600,'#8d6a38');ell(c,x+46,y+5,5,2,'#a7e3df99')}c.restore()}
  for(const h of cu){c.globalAlpha=cl(h.l/3);hoVe(c,h.x,h.y,3);c.globalAlpha=1}for(const v of viec.values())if(v.n){const q=xung();hoVe(c,v.u*q.W,q.HZ+v.v*q.D,v.n*.75)}if(ho)hoVe(c,ho.x,ho.y,ho.n);if(hien)hoVe(c,hien.x,hien.y,3)}
 function hoVe(c,x,y,n){const a=11+n*7,b=5+n*3.2;ell(c,x+a*.95,y-b*.5,9+n*3,5+n*2.200,'#d3a457');ell(c,x+a*.9,y-b*.5-2.500,7+n*3,4+n*1.800,'#f8dfa2');ell(c,x,y,a+3,b+2.500,'#e9c27c');ell(c,x,y+1,a,b,'#a97b3c');ell(c,x,y+b*.3,a*.82,b*.66,'#7a5426')}
 /** Trên lớp tối ban đêm: máy dò, cái xẻng, đồ vừa đào được. */
 /** Ngoài thế giới thì chỉ vẽ xẻng cạnh bé đang đào; hố, thuỷ triều chỉ có ở màn hình tìm kho báu. */
 function tren(c){if(X.tg()){hat.length=cu.length=0;if(!G.S.maps.includes('beach'))return;for(const[id,v]of viec)if(v.buoc){const p=G.pets.find(p=>p.id===id);if(p){const k=v.k||0;xeng(c,p.x-v.be*34,p.y+3-(calm?4:(1-k)*13),v.be*(.5-(calm?0:(1-k)*.25)),.55)}}veNoi(c);return}if(G.S.map!=='beach')return;c.save();veBe(c);if(!on){for(const h of hat){c.globalAlpha=cl(h.l*3);ell(c,h.x,h.y,h.r,h.r,h.c)}c.restore();return}if(hien)veHien(c);else if(ho)veDao(c);else veMay(c);for(const h of hat){c.globalAlpha=cl(h.l*3);ell(c,h.x,h.y,h.r,h.r,h.c)}c.restore()}
 function veMay(c){const{x,y}=m,het=D().x<=0,h=het?5:nhiet(ganNhat(x,y).d),f=het?'#9aa6a0':NONG[h],{CX,VW}=X.cam(),lac=calm||h>1?0:Math.sin(T*46)*1.300;
  for(const s of song){const k=s.t/.7;c.globalAlpha=(1-k)*.85;c.strokeStyle=NONG[s.h];c.lineWidth=5-k*3;c.beginPath();c.ellipse(x,y,27+k*(calm?10:48),16+k*(calm?6:29),0,0,TAU);c.stroke()}c.globalAlpha=1;
  ell(c,x+3,y+5,29,15,'#5a3c1444');c.globalAlpha=.3;ell(c,x,y,27,16,f);c.globalAlpha=1;for(const[w,q]of[[11,'#14381f'],[6.500,f]]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.ellipse(x+lac,y,27,16,0,0,TAU);c.stroke()}
  c.strokeStyle='#ffffffaa';c.lineWidth=2;c.beginPath();c.ellipse(x+lac,y-1,27,16,0,3.6,4.9);c.stroke();ell(c,x+lac,y,4,2.600,'#14381f');
  c.lineCap='round';const X2=x+36,Y2=y-66;for(const[w,q]of[[9,'#14381f'],[4.500,'#eef4ea']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(x+13+lac,y-9);c.lineTo(X2,Y2);c.stroke()}
  for(const[w,q]of[[14,'#14381f'],[8.500,M().m]]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(X2,Y2);c.lineTo(X2+10,Y2-17);c.stroke()}ell(c,X2-3,Y2+9,9,9,'#14381f');ell(c,X2-3,Y2+9,6,6,h<4&&(calm||Math.sin(T*(26-h*5))>0)?f:h<4?'#fff':f);
  const t=het?'Hết xẻng':CHU[h],w=118,b=Math.max(y-128,54),{Z}=X.cam(),to=innerWidth>760&&innerHeight>500,le=b*Z<(to?290:122)?(to?178:186)/Z:8,a=cl(x,CX+w/2+8,CX+VW-w/2-le);c.fillStyle='#14381f';c.beginPath();c.roundRect(a-w/2,b-21,w,42,15);c.fill();c.fillStyle='#fff';c.font='800 18px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,a,b-5);for(let i=0;i<5;i++){c.fillStyle=!het&&5-h>i?NONG[4-i]:'#ffffff33';c.beginPath();c.roundRect(a-49+i*20,b+8,17,6,3);c.fill()}}
 function xeng(c,x,y,a,k){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.lineCap='round';c.lineJoin='round';for(const[w,q]of[[10,'#14381f'],[5,'#c98a45']]){c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(0,-30);c.lineTo(0,-88);c.moveTo(-10,-90);c.lineTo(10,-90);c.stroke()}c.beginPath();c.moveTo(-14,-34);c.lineTo(14,-34);c.lineTo(13,-12);c.quadraticCurveTo(8,2,0,6);c.quadraticCurveTo(-8,2,-13,-12);c.closePath();c.fillStyle='#b9c8d0';c.fill();c.strokeStyle='#14381f';c.lineWidth=3.500;c.stroke();c.fillStyle='#e6eff3';c.fillRect(-7,-29,4,20);c.restore();}
 /** Xẻng nhỏ của bé, và món bé vừa tìm được bay trên đầu. */
 function veBe(c){for(const v of viec.values())if(v.buoc){const q=xung(),k=v.k||0;xeng(c,v.u*q.W-v.be*2,q.HZ+v.v*q.D+3-(calm?4:(1-k)*13),v.be*(.5-(calm?0:(1-k)*.25)),.62)}
veNoi(c)}
 function veNoi(c){for(const n of noi){const p=G.pets.find(p=>p.id===n.id);if(!p||p.s.m!=='beach')continue;const e=calm?1:cl((3.600-n.t)/.3),x=p.x,y=(p.hy??p.y-110)-(p.lineT>0?84:40),r=MAU[bac(n.k)],im=hinh(n.k),R=36*e;c.globalAlpha=cl(n.t*3);const g=c.createRadialGradient(x,y,6,x,y,R*1.500);g.addColorStop(0,'#fffdf0');g.addColorStop(.6,r+'aa');g.addColorStop(1,r+'00');c.fillStyle=g;c.beginPath();c.arc(x,y,R*1.500,0,TAU);c.fill();ell(c,x,y,R*.86,R*.86,'#ffffffd9');if(im.naturalWidth)c.drawImage(im,x-R*.72,y-R*.72,R*1.440,R*1.440);c.globalAlpha=1}}
 function veDao(c){const{x,y,n,k}=ho,s=ho.kq.id,r=s&&bac(s),lon=n>=2&&s&&BAC.indexOf(r)>0;if(lon){const f=MAU[r],a=calm?.55:.45+Math.sin(T*18)*.15;const g=c.createLinearGradient(0,y,0,y-96);g.addColorStop(0,f);g.addColorStop(1,f+'00');c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.moveTo(x-20,y);c.lineTo(x-40,y-96);c.lineTo(x+40,y-96);c.lineTo(x+20,y);c.fill();c.globalAlpha=1}
  xeng(c,x-6,y+2-(1-k)*24,-.42+(1-k)*.22,1);
  const Y=Math.min(y+36,X.cam().H-16);for(let i=0;i<3;i++){ell(c,x-22+i*22,Y,8.500,8.500,'#14381f');ell(c,x-22+i*22,Y,5.600,5.600,i<n?'#ffc93c':'#ffffff55')}}
 function veHien(c){const h=hien,{x}=h,k=calm?1:cl(h.t/.42),e=1+2.2*(k-1)**3+1.2*(k-1)**2,y=h.y-e*62;
  if(h.id){const r=bac(h.id),i=BAC.indexOf(r),f=MAU[r],R=(58+i*11)*k,a=calm?.3:h.t*.7;c.save();c.translate(x,y);const n=c.createRadialGradient(0,0,8,0,0,R*1.25);n.addColorStop(0,'#fffdf0');n.addColorStop(.45,f+'bb');n.addColorStop(1,f+'00');c.fillStyle=n;c.beginPath();c.arc(0,0,R*1.25,0,TAU);c.fill();
    if(i>0){c.rotate(a);const N=8+i*2,L=R*1.55,tia=q=>{const z=c.createRadialGradient(0,0,R*.3,0,0,L);z.addColorStop(0,q+'dd');z.addColorStop(.5,q+'88');z.addColorStop(1,q+'00');return z},A=tia(r==='secret'?'#ffffff':'#fffbe0'),B=tia(r==='secret'?'#15161a':r==='chibi'?'#d3142f':f);for(let j=0;j<N;j++){c.rotate(TAU/N);c.fillStyle=j%2?A:B;c.beginPath();c.moveTo(0,0);c.lineTo(-L*.13,-L);c.lineTo(L*.13,-L);c.fill()}}c.restore();
    const im=hinh(h.id),s=(100+i*7)*Math.max(.2,e);ell(c,x,y,s*.56,s*.56,'#ffffff59');ell(c,x,y,s*.5,s*.5,'#ffffffb8');if(im.naturalWidth)c.drawImage(im,x-s*.42,y-s*.42+(calm?0:Math.sin(h.t*3)*2),s*.84,s*.84);
    if(i>0&&!calm)for(let j=0;j<4+i*2;j++){const q=(h.t*.7+j*.37)%1,a=j*2.4,R2=30+q*(46+i*9);c.globalAlpha=(1-q)*k;c.fillStyle=j%2?'#fff':f;const X3=x+Math.cos(a)*R2,Y3=y+Math.sin(a)*R2,z=5*(1-q)+1.500;c.beginPath();c.moveTo(X3,Y3-z*1.600);c.quadraticCurveTo(X3,Y3,X3+z*1.600,Y3);c.quadraticCurveTo(X3,Y3,X3,Y3+z*1.600);c.quadraticCurveTo(X3,Y3,X3-z*1.600,Y3);c.quadraticCurveTo(X3,Y3,X3,Y3-z*1.600);c.fill()}c.globalAlpha=1}
  else if(h.xu)G.ic('shell',x,h.y-e*34,46);else if(h.h==='soi'){ell(c,x+1,h.y-e*30+3,17,12,'#5f6b70');ell(c,x,h.y-e*30,17,12,'#9aa7ac');ell(c,x-5,h.y-e*30-4,6,3.500,'#cfd8db')}else if(h.h==='que'){c.save();c.translate(x,h.y-e*34);c.rotate(.5);c.fillStyle='#8a6228';c.beginPath();c.roundRect(-7,-24,14,48,7);c.fill();c.fillStyle='#efcf94';c.beginPath();c.roundRect(-4.500,-21.500,9,43,5);c.fill();c.restore()}else if(h.h==='cat'){for(let j=0;j<5;j++){c.globalAlpha=cl(1.200-h.t*.8);ell(c,x-26+j*13,h.y-12-k*(16+(j*7)%13),11+k*6,8+k*5,j%2?'#e9c98a':'#f8e2ae')}c.globalAlpha=1}else{const im=hinh('cua'),a=calm?0:Math.max(0,h.t-.7)*46;if(im.naturalWidth){c.save();c.translate(x-a,h.y-20-Math.abs(Math.sin(h.t*9))*(calm?0:4));c.drawImage(im,-24,-24,48,48);c.restore()}}}
 for(const k of IDS)hinh(k);
 return{beDao,duocDao,tick,nen,tren,xuong,keo,view,click,shop,vao,thoat,dao,reset(){if(on)thoat();viec.clear();noi.length=0;cho=[];cu=[];hat=[];memo={};moiT=9},get dang(){return on},thu:{get cho(){return cho.map(s=>({x:xy(s)[0],y:xy(s)[1],uot:s.uot}))},get may(){return m},get hien(){return hien},get ho(){return ho},get nguoi(){return nguoi},viec,tickBe,dat(x,y){m=kep(x,y);toi=null},ganNhat}}}
