// ĂN UỐNG: nguyên liệu, món nấu, tác dụng khi ăn. Chỉ số liệu và hình, không đụng DOM.
// S.store: tủ lạnh (nông sản và nguyên liệu mua ở chợ) | S.food: đồ ăn được ngay (kể cả món đã nấu) | S.pot: nồi đang nấu {k,t}
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const plate=E(16,25,14,4.5,'#c9d6dc')+E(16,23.5,14,4.5,'#fff'),bowl=f=>P('M3 15h26c0 8-5 13-13 13S3 23 3 15z',f)+E(16,15,13,3.6,'#fff8e8');
/** Nguyên liệu chỉ mua ở chợ. */
export const INGR={
 egg:{n:'Trứng',price:4},milk:{n:'Sữa',price:5},flour:{n:'Bột mì',price:4},ricebag:{n:'Gạo',price:5},fish:{n:'Cá tươi',price:9}};
// need: nguyên liệu | time: giây nấu | fx: [no, vui, sức]
export const DISH={
 carrotsalad:{n:'Salad cà rốt táo',need:{carrot:2,apple:1},time:8,fx:[42,14,6]},
 buttercorn:{n:'Bắp xào bơ',need:{corn:2,milk:1},time:8,fx:[48,16,6]},
 orangejuice:{n:'Nước cam',need:{orange:2},time:6,fx:[18,18,30]},
 sushi:{n:'Cơm cá',need:{ricebag:1,fish:1},time:10,fx:[62,22,10]},
 omurice:{n:'Cơm cuộn trứng',need:{ricebag:1,egg:2},time:12,fx:[60,20,8]},
 pumpkinsoup:{n:'Súp bí đỏ',need:{pumpkin:1,milk:1},time:12,fx:[58,16,16]},
 curry:{n:'Cà ri cà rốt',need:{ricebag:1,carrot:2,corn:1},time:14,fx:[74,18,12]},
 applepie:{n:'Bánh táo',need:{apple:2,flour:1,egg:1},time:14,fx:[50,36,6]},
 pumpkinpie:{n:'Bánh bí đỏ',need:{pumpkin:1,flour:1,egg:1},time:14,fx:[54,30,8]},
 parfait:{n:'Kem đào anh đào',need:{peach:1,cherry:2,milk:1},time:10,fx:[36,42,8]},
 berrycake:{n:'Bánh kem dâu',need:{strawberry:3,flour:1,egg:1,milk:1},time:16,fx:[46,42,8]},
 // Món ẩn (hid): phải tự ghép ra ở mục Sáng tạo món của nhà hàng. Cách ghép tính theo bộ nguyên liệu, không trùng món nào khác
 carrotcake:{hid:1,n:'Bánh cà rốt mật',need:{carrot:2,flour:1,egg:1},time:14,fx:[50,34,10]},
 cornsoup:{hid:1,n:'Súp bắp trứng',need:{corn:1,egg:1},time:9,fx:[50,16,14]},
 hotpot:{hid:1,n:'Lẩu cá chua ngọt',need:{fish:1,orange:1,carrot:1},time:18,fx:[80,30,20]},
 strawmilk:{hid:1,n:'Sữa dâu lắc',need:{strawberry:2,milk:1},time:6,fx:[22,30,18]},
 pancake:{hid:1,n:'Bánh kếp sữa',need:{flour:1,milk:1},time:8,fx:[44,24,6]},
 peachtea:{hid:1,n:'Trà đào cam',need:{peach:1,orange:1},time:6,fx:[14,26,34]},
 fishcake:{hid:1,n:'Chả cá viên',need:{flour:1,fish:1},time:10,fx:[56,20,10]},
 popcorn:{hid:1,n:'Bắp rang hướng dương',need:{corn:1,sunflower:1},time:7,fx:[28,44,6]},
 cherrypie:{hid:1,n:'Bánh anh đào',need:{cherry:2,flour:1,milk:1},time:14,fx:[46,42,8]},
 pumpkinrice:{hid:1,n:'Cơm nướng bí đỏ',need:{pumpkin:1,ricebag:1},time:14,fx:[76,20,12]},
 fruitbowl:{hid:1,n:'Trái cây dầm',need:{apple:1,strawberry:1,peach:1},time:6,fx:[30,34,22]},
 goldrice:{hid:1,n:'Cơm rang hoàng bào',need:{ricebag:1,carrot:1,egg:1},time:12,fx:[72,24,12]}};
/** Đồ ăn sẵn: [tên, giá ở chợ, no, vui, sức]. */
export const FOOD={carrot:['Cà rốt',4,22,0,0],bread:['Bánh mì',8,32,0,0],rice:['Cơm nắm',12,48,0,0],noodle:['Mì xào',14,52,0,0],cake:['Bánh ngọt',15,30,14,0],coffee:['Cà phê sữa',12,18,0,30]};
for(const[k,d]of Object.entries(DISH))FOOD[k]=[d.n,0,...d.fx];
/** Nông sản ăn sống được: độ no. Kém hơn món đã nấu. */
export const RAW={strawberry:16,corn:22,pumpkin:24,apple:20,cherry:14,orange:18,peach:20,radish:12,potato:20,tomato:16,eggplant:16,watermelon:26};
/** Món nấu mỗi bé mê nhất (món mua sẵn yêu thích nằm ở pets.js). */
export const DFAV={miyabi:'fruitbowl',ellen:'parfait',calstone:'pancake',hikari:'berrycake',gummy:'pumpkinsoup',dream:'peachtea',tamamo:'fishcake',opera:'berrycake',lappland:'curry',aris:'omurice',malfoid:'applepie',phibi:'pumpkinpie',nuonuo:'pancake',miku:'berrycake',haru:'carrotsalad',mambo:'buttercorn',doto:'hotpot',cafe:'applepie',agnes:'strawmilk',rice:'parfait',oguri:'curry',goldship:'sushi',koyuki:'berrycake',exusiai:'applepie',staygold:'omurice',speaki:'parfait'};
export const FICON={
 egg:P('M16 3c6 0 11 9 11 16a11 10 0 0 1-22 0C5 12 10 3 16 3z','#fff4df','stroke="#d9b98a" stroke-width="1.6"')+E(12,13,3,5,'#fff'),
 milk:P('M10 9l3-5h6l3 5v19H10z','#fff','stroke="#9fb6c6" stroke-width="1.6"')+P('M10 14h12v8H10z','#6db9ea')+P('M12 4h8v3h-8z','#4a90c4'),
 flour:P('M8 8q8-4 16 0l2 19q-10 4-20 0z','#f3e6cf','stroke="#c4a878" stroke-width="1.6"')+P('M8 8q8 4 16 0l-1-5q-7 3-14 0z','#d9bd8e')+L('M16 23v-9M16 17l-4-3M16 17l4-3M16 21l-4-3M16 21l4-3','#c98a2e',1.8),
 ricebag:P('M7 9q9-4 18 0l2 18q-11 4-22 0z','#e9d3a4','stroke="#b08a4c" stroke-width="1.6"')+P('M9 9q7 3 14 0l-2-5q-5 2-10 0z','#c9a55f')+C(16,18,6,'#fff')+P('M13 20q0-5 3-6 3 1 3 6z','#dfe7e2'),
 fish:P('M3 16q9-10 19-2l7-6v16l-7-6q-10 8-19-2z','#6fb4d8')+P('M6 17q8 6 15 0-6 8-15 0z','#d8eef7')+C(9,14.5,1.7,'#14303f')+L('M14 11q3 4 0 9','#3f86ad',1.6),
 carrotsalad:plate+P('M5 21q0-9 11-10t11 10q-11 5-22 0z','#7cc653')+P('M8 19l7-7 2 3zM18 12l6 6-5 1zM13 20l4-5 3 5z','#ff8a2b')+P('M20 13q4 1 4 5-4 0-4-5zM10 14q-3 1-3 4 4 0 3-4z','#e5303f'),
 buttercorn:bowl('#e8a33a')+[[8,14],[12,12.5],[16,14],[20,12.5],[24,14],[10,16],[14,16],[18,16],[22,16]].map(([x,y])=>C(x,y,2.4,'#ffd23f')).join('')+P('M13 9h7l1 4h-9z','#fff3b0','stroke="#e0b93c" stroke-width="1"'),
 orangejuice:P('M8 7h16l-2 21H10z','#eaf7ff','stroke="#a9c4d2" stroke-width="1.6"')+P('M9 12h14l-1.600 15H10.600z','#ffa02e')+C(24,8,5.5,'#ff8a1c')+C(24,8,3.8,'#ffd08a')+L('M15 12l3-10 5-1','#f0487a',2.2),
 sushi:plate+P('M5 16q0-3 5-3h12q5 0 5 3v5q-11 4-22 0z','#fff','stroke="#d5dcd8" stroke-width="1"')+P('M3 15q3-6 13-6t13 6q-3 3-13 3T3 15z','#ff8f6b')+L('M9 11l3 5M15 10l3 6M21 10l3 5','#ffd2c0',1.8)+P('M14 9h5v14h-5z','#1f3b2c'),
 omurice:plate+P('M4 20q1-9 12-10t12 10q-12 6-24 0z','#ffd23f')+P('M7 18q3-6 9-6-5 2-6 6z','#ffe88a')+L('M10 17q3-4 5 0t5 0 3-1','#e0263c',2.4),
 pumpkinsoup:bowl('#e56f12')+E(16,15,11,2.8,'#ff9d2e')+L('M11 15q3-2 5 0t5 0','#fff3d6',1.8)+L('M11 9q-2-2 0-4M17 8q-2-2 0-4M22 9q-2-2 0-4','#d9c6a8',1.8),
 curry:plate+P('M4 22q0-8 9-9 5 0 5 5 0 5-3 6-7 0-11-2z','#fff')+P('M15 24q0-9 6-10 7 2 7 8-6 3-13 2z','#b5651d')+C(20,19,1.9,'#ff8a2b')+C(24,20,1.9,'#ffd23f')+C(21,22,1.6,'#4fa03f'),
 applepie:plate+P('M3 20q2-9 13-9t13 9q-13 6-26 0z','#d98a3d')+L('M8 13l6 9M14 11l7 10M20 12l5 7M24 13l-7 9M18 11l-8 10M12 12l-6 7','#f6cf8a',2.2)+C(16,8,3.4,'#e5303f')+L('M16 5q0-3 2-3','#6d3f1b',1.6),
 pumpkinpie:plate+P('M4 21L16 9l12 12q-12 5-24 0z','#e87a1c')+P('M4 21q12 5 24 0v3q-12 5-24 0z','#c98a45')+C(16,17,4,'#fff')+C(14.500,15.500,1.5,'#fff')+C(17.500,14.800,1.8,'#fff'),
 parfait:P('M8 10h16l-4 13h-8z','#ffe3ee','stroke="#d79bb0" stroke-width="1.5"')+P('M14 23h4v5h-4zM10 28h12v2H10z','#cfd8dc')+P('M9 14h14l-1 4H10z','#ff9f7a')+C(12,9,4,'#fff')+C(20,9,4,'#ffd7e4')+C(16,6.500,4,'#fff')+C(16,3.500,2.6,'#d3163c'),
 berrycake:plate+P('M5 13h22v9q-11 4-22 0z','#fff5e6')+P('M5 16.500h22v2.500q-11 3-22 0z','#ff8fae')+E(16,13,11,3.4,'#fff')+[[10,11],[16,9.5],[22,11]].map(([x,y])=>P(`M${x} ${y+3}q-4-3-3-5 3-2 6 0 1 2-3 5z`,'#ee3148')).join(''),
 fridge:P('M7 3h18v26H7z','#bfe3ee','stroke="#6b95a6" stroke-width="1.6"')+L('M7 13h18','#6b95a6',1.8)+L('M11 7v3M11 16v6','#fff',2.6)+P('M9 29h3v2H9zM20 29h3v2h-3z','#5b7682'),
 pot:P('M5 13h22v9q0 6-6 6H11q-6 0-6-6z','#7a8b96')+P('M3 11h26v4H3z','#a9b8c1')+P('M13 7h6v3h-6z','#4c5a63')+L('M2 17h3M27 17h3','#4c5a63',3)+L('M9 20q0 3 3 4','#c9d5db',2),
 dine:E(16,13,14,5.5,'#fff')+P('M2 13q14 9 28 0v6q-14 9-28 0z','#ffd0de')+P('M6 21h3v8H6zM23 21h3v8h-3z','#8a5a2f')+C(11,12,2.6,'#ff8a2b')+C(20,12.500,3,'#ffe08a'),
 basket:P('M4 13h24l-3 15H7z','#c98a45')+L('M9 13q7-16 14 0M6 18h20M7 23h18M12 14l1 13M20 14l-1 13','#8a5523',2),
 home:P('M3 16L16 4l13 12h-4v12H7V16z','#cf3f38')+P('M12 18h8v10h-8z','#ffe9b0')+L('M3 16L16 4l13 12','#7c3b2c',2.6),
 brush:P('M4 5h20v8H4z','#f0487a')+L('M24 8h4v7H15v4','#7a4a22',2.4)+P('M12.500 19h5v10h-5z','#c98a45'),
 carrotcake:plate+P('M5 14h22v8q-11 4-22 0z','#d98a45')+P('M5 17h22v2q-11 3-22 0z','#fff3dc')+E(16,14,11,3.4,'#fff3dc')+[[11,12],[16,11],[21,12]].map(([x,y])=>P(`M${x-2} ${y-3}h4l-1.500 5z`,'#ff8a2b')+L(`M${x} ${y-3}v-2`,'#4fa03f',1.6)).join(''),
 cornsoup:bowl('#e2b23a')+E(16,15,11,2.8,'#ffe58a')+[[11,15],[15,14],[20,15.500],[17,16]].map(([x,y])=>C(x,y,1.5,'#ffc21f')).join('')+L('M12 14.500q3 2 7-.5','#fff',1.8)+L('M11 9q-2-2 0-4M21 9q-2-2 0-4','#d9c6a8',1.8),
 hotpot:P('M4 14h24v7q0 7-7 7H11q-7 0-7-7z','#c0433a')+E(16,14,12.5,4,'#ff8a4a')+P('M1 15h4v4H3zM27 15h4l-2 4h-2z','#8a2f28')+P('M8 14q4-4 9-1l3-2v6l-3-2q-5 3-9-1z','#8fc8e8')+C(21,14,2,'#ff8a2b')+C(12,16,1.6,'#4fa03f')+L('M10 8q-2-2 0-5M16 7q-2-2 0-5M22 8q-2-2 0-5','#e8c9b0',1.9),
 strawmilk:P('M9 9h14l-2 19H11z','#ffd3df','stroke="#d79bb0" stroke-width="1.5"')+E(16,9,7,2.4,'#fff')+L('M17 9l3-7','#ff5f8a',2.2)+P('M22 14q-5-4-3.500-6 3.500-2 7 0 1.500 2-3.500 6z','#ee3148'),
 pancake:plate+[22,18.5,15].map(y=>E(16,y,11,3.6,'#c98238')+E(16,y-1,11,3.4,'#f0bd6c')).join('')+P('M11 13q5-3 10 0l1 6q-2 1-2-3-3 2-5 5-2 0-1-5-3 0-3-3z','#ffd86b')+P('M13 9h6v3.500h-6z','#fff6c9'),
 peachtea:P('M8 8h16l-2 20H10z','#ffe9d2','stroke="#d9b79a" stroke-width="1.5"')+P('M9 12h14l-1.500 15H10.500z','#ff9f5a')+C(13,17,3,'#ffd0a8')+C(19,21,2.6,'#ffb84a')+L('M17 12l3-10','#3fa79a',2.2)+C(23,8,4.6,'#ff9a2e')+C(23,8,3,'#ffd08a'),
 fishcake:L('M5 27L25 5','#c98a45',2)+[[10,21.5],[15.5,15.5],[21,9.5]].map(([x,y])=>C(x,y,5,'#d9893a')+C(x-1,y-1.2,3.4,'#f2b765')).join(''),
 popcorn:P('M7 13h18l-3 16H10z','#fff')+P('M10 13h3l.8 16h-2.600zM16 13h3l-.8 16h-2.500zM22 13h3l-3 16h-1.500z','#e8483f')+[[9,11],[13,8],[17,10],[21,8],[24,11],[15,5.5],[19,5]].map(([x,y])=>C(x,y,3,'#fff6d8')+C(x+1,y+1,1.2,'#ffd23f')).join(''),
 cherrypie:plate+P('M3 20q2-8 13-8t13 8q-13 6-26 0z','#e0a052')+L('M8 14l5 8M14 12l5 9M20 12l5 7M24 14l-6 8M18 12l-6 9M12 12l-6 7','#f9d79a',2)+C(13,8,3,'#d3163c')+C(19,8,3,'#d3163c')+L('M13 5q2-3 5-3M19 5q0-2-1-3','#4f7a3c',1.4),
 pumpkinrice:P('M4 18q0-7 12-7t12 7q0 10-12 10T4 18z','#e87a1c')+L('M9 13q-2 7 1 14M23 13q2 7-1 14M16 21v7','#c95f10',1.6)+E(16,14,9.5,4.4,'#fff')+C(12,13,1.4,'#7cc653')+C(18,12.500,1.6,'#ff9d2e')+C(20,15,1.300,'#7cc653')+P('M14 7h4l1 4h-6z','#4f7a3c'),
 fruitbowl:bowl('#7cc6d8')+C(10,13,3.4,'#ee3148')+C(16,11.500,3.800,'#ffb08a')+C(22,13,3.4,'#e5303f')+P('M12 9l3-3 2 4z','#fff3dc')+C(19,9.500,2.4,'#ffd23f'),
 goldrice:plate+P('M5 21q1-11 11-11t11 11q-11 5-22 0z','#ffd15c')+[[10,17],[14,14],[19,15],[22,19],[13,20],[17,18]].map(([x,y],i)=>C(x,y,1.5,['#ff8a2b','#7cc653','#fff3b0'][i%3])).join('')+P('M15 6l1.200 2.500 2.800.3-2.100 1.900.6 2.800-2.500-1.400-2.500 1.400.6-2.800-2.100-1.900 2.800-.3z','#ffb01f'),
 house:P('M4 15L16 5l12 10z','#e2574a')+P('M7 14h18v14H7z','#ffe3b8')+P('M13 19h6v9h-6z','#8a4a2a')+P('M9 17h3v4H9zM20 17h3v4h-3z','#7fcdf0')+L('M22 8V4','#8a5230',3),
 cat:P('M7 13L6 3l8 5zM25 13l1-10-8 5z','#f0a04a')+C(16,17,11,'#fff6ea')+P('M6 13q4-6 10-6l-3 8z','#f0a04a')+P('M26 13q-4-6-9-6l3 7z','#5a4038')+C(12,17,1.8,'#3b2219')+C(20,17,1.8,'#3b2219')+P('M14.500 20h3l-1.500 2z','#f07b93')+L('M13 23q1.500 1.500 3 0 1.500 1.500 3 0','#8a5a4a',1.4),
 mic:C(12,11,7,'#4b4f5e')+L('M8 8l8 6M7 12l6 4M11 5l6 6','#9aa3b2',1.4)+P('M16 15l3-3 9 14-2 2z','#f0487a')+L('M25 6v7','#ffc93c',2)+C(23.500,13.500,2.200,'#ffc93c'),
 tea:E(15,25,12,4,'#c9d6dc')+P('M5 11h19v7q0 8-8 8h-3q-8 0-8-8z','#fff','stroke="#b9c8ce" stroke-width="1.4"')+L('M24 13q5 0 4 4t-6 4','#b9c8ce',2.6)+E(14.5,11.500,9,2.6,'#b9743a')+L('M11 7q-2-2 0-4M16 7q-2-2 0-4','#d9c6a8',1.8),
 broom:L('M22 4L13 17','#a96c38',3)+P('M8 15l9 6-4 8Q6 29 3 24z','#f2c55a')+L('M8 20l-2 5M12 22l-2 6','#c98f28',1.6)+L('M8.500 14.500l9 6.500','#e2574a',3),
 gift:P('M4 12h24v16H4z','#f0487a')+P('M2 8h28v6H2z','#ff7aa0')+P('M14 8h4v20h-4z','#ffd45e')+L('M16 8q-8-8-9-2t9 2q8-8 9-2t-9 2','#ffd45e',2.4),
 talk:P('M4 5h24v17H14l-7 6v-6H4z','#fff','stroke="#14381f" stroke-width="1.8"')+C(11,14,2,'#f0487a')+C(16.500,14,2,'#f0487a')+C(22,14,2,'#f0487a')};
/** Có đủ nguyên liệu không; have(k) trả về số đang có. */
/** Món bạn đã tự tay nấu xong ít nhất một lần (S.nau.lan). Bếp và mọi bé chỉ nấu được món như vậy (người dùng yêu cầu 26/12/2026). */
export const daNau=(S,k)=>(S.nau?.lan?.[k]||0)>0;
export const canCook=(k,have)=>Object.entries(DISH[k].need).every(([i,n])=>have(i)>=n);
