// Hình nhân vật của người chơi, vẽ bằng mã SVG: mặt, tóc, quần áo, phụ kiện, combo. Bảng tạo và đi lại ở nhan-vat.js.
// Thêm món: thêm vào kho tương ứng (AO, QUAN, BO, MU...), mỗi món [tên, hàm vẽ, {màu gốc}?]. Món bán bằng xu ghi ở GIA.
const K='#2b2030';
const sh=(c,a)=>'#'+[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16);return Math.round(a<0?v*(1+a):v+(255-v)*a).toString(16).padStart(2,'0')}).join('');
const P=(d,f,w=4.5)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const F=(d,f,o=1)=>`<path d="${d}" fill="${f}" opacity="${o}"/>`;
const L=(d,c=K,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C=(x,y,r,f,w=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}/>`;
const E=(x,y,a,b,f,w=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}/>`;
const guong=s=>`<g transform="translate(320 0) scale(-1 1)">${s}</g>`,doi=s=>s+guong(s);
const cum=(cs,f)=>cs.map(c=>C(...c,f,9)).join('')+cs.map(c=>C(...c,f,0)).join('');
const sao=(x,y,r,f,w=0)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return w?P(d+'Z',f,w):F(d+'Z',f)};

// ---- Khuôn mặt
const MAT={
 tron:['Tròn','M76 146Q76 76 160 76Q244 76 244 146Q244 228 160 228Q76 228 76 146Z'],
 xoan:['Trái xoan','M78 142Q78 76 160 76Q242 76 242 142Q242 186 206 212Q178 232 160 232Q142 232 114 212Q78 186 78 142Z'],
 bau:['Má bầu','M78 138Q80 76 160 76Q240 76 242 138Q252 160 248 184Q240 226 160 226Q80 226 72 184Q68 160 78 138Z']};
const trong=(x,c,h=19)=>E(x,170,16,h,'#fff',0)+E(x,170,14.5,h-1,c)+F(`M${x-14.5} 169A14.5 ${h-1} 0 0 1 ${x+14.5} 169Q${x} 178 ${x-14.5} 169Z`,sh(c,-.42))+E(x,171,6.5,8.5,sh(c,-.68))+C(x-5,161.5,5.5,'#fff',0)+C(x+6,179,3,'#fff',0);
const EYE={
 tron:['Tròn xoe',c=>[124,196].map(x=>trong(x,c)+L(`M${x-19} 164Q${x-13} 149 ${x} 149Q${x+13} 149 ${x+19} 164`,K,5.5)).join('')],
 hien:['Hiền',c=>[124,196].map((x,i)=>trong(x,c,17)+L(`M${x-19} ${i?160:172}Q${x-8} 151 ${x} 152Q${x+9} 151 ${x+19} ${i?172:160}`,K,5.5)).join('')],
 meo:['Mắt mèo',c=>[124,196].map((x,i)=>{const s=i?1:-1;return trong(x,c,17)+L(`M${x-s*17} 168Q${x-s*8} 152 ${x+s*4} 153L${x+s*23} 150M${x+s*17} 160l${s*8} -2`,K,5.5)}).join('')],
 ngu:['Buồn ngủ',c=>[124,196].map(x=>trong(x,c,17)+F(`M${x-18} 150h36v18h-36z`,'SKIN')+L(`M${x-19} 168Q${x} 163 ${x+19} 168`,K,5.5)).join('')],
 sac:['Mắt sắc',c=>[124,196].map((x,i)=>{const k=i?1:-1;return trong(x,c,14)+F(`M${x-18} 153h36v7h-36z`,'SKIN')+L(`M${x-k*17} 164Q${x} 157 ${x+k*18} 158`,K,6)}).join('')],
 diem:['Điềm tĩnh',c=>[124,196].map(x=>trong(x,c,16)+L(`M${x-17} 158Q${x} 150 ${x+17} 158`,K,5)).join('')],
 cuoi:['Cười tít',()=>[124,196].map(x=>L(`M${x-17} 174Q${x} 152 ${x+17} 174`,K,6)).join('')],
 sao:['Lấp lánh',c=>[124,196].map(x=>trong(x,c)+sao(x,170,10,'#fff')+L(`M${x-19} 164Q${x-13} 149 ${x} 149Q${x+13} 149 ${x+19} 164`,K,5.5)).join('')]};
const BROW={cong:['Cong',c=>doi(L('M108 138Q122 129 136 135',c,4.5))],ngang:['Ngang',c=>doi(L('M108 135H137',c,5.5))],buon:['Lo lắng',c=>doi(L('M106 140Q120 136 135 128',c,4.5))],day:['Rậm',c=>doi(P('M104 137Q118 124 139 132Q138 139 134 139Q118 133 106 143Z',c,2))],ram:['Rậm xếch',c=>doi(P('M104 126L139 135Q140 143 134 143L104 135Z',c,2))],gian:['Quyết tâm',c=>doi(L('M108 129L137 139',c,5.5))]};
const MOUTH={
 cuoi:['Mỉm cười',()=>L('M149 197Q160 207 171 197',K,4)],
 ha:['Cười to',()=>P('M144 194Q160 199 176 194Q175 216 160 216Q145 216 144 194Z','#b23b48',4)+F('M151 210Q160 203 169 210Q165 214 160 214Q155 214 151 210Z','#ff8d96')],
 meo:['Miệng mèo',()=>L('M145 196Q152 206 160 197Q168 206 175 196',K,4)],
 rang:['Răng khểnh',()=>L('M147 196Q160 209 173 196',K,4)+P('M163 202L171 198L168 208Z','#fff',2.5)],
 o:['Ngạc nhiên',()=>P('M153 200Q153 192 160 192Q167 192 167 200Q167 210 160 210Q153 210 153 200Z','#b23b48',4)],
 xiu:['Phụng phịu',()=>L('M150 203Q160 194 170 203',K,4)]};
const CHEEK={khong:['Không',()=>''],hong:['Má hồng',()=>doi(E(101,193,13,8,'#ff7d8a')).replace(/<ellipse/g,'<ellipse opacity=".5"')],vach:['Ngại ngùng',()=>doi(L('M94 196l5-8M102 197l5-8M110 197l4-7','#f0637a',3))],nhang:['Tàn nhang',()=>doi([[96,190],[105,194],[114,190],[101,199]].map(([x,y])=>C(x,y,2.2,'#b5714d',0)).join(''))]};

// Mặt đặc biệt: vẽ theo toạ độ hình mẫu rồi thu nhỏ, thay cả mặt lẫn tóc
const net=(d,c,w=9)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const DB={khong:['Không'],vetay:['Mặt vẽ tay',(c,sau)=>`<g transform="translate(160 151) scale(.48 .45) translate(-385 -540)"><path d="M310 362Q225 430 219 540Q228 640 295 690Q360 716 400 725Q430 722 452 703Q530 640 552 575Q556 470 512 395Q480 358 420 350Q360 342 310 362Z" fill="#fffdf8"/><path d="M222 490Q180 485 166 525Q165 560 200 566L226 555ZM530 480L555 492Q600 490 600 530Q595 572 560 574L545 590Z" fill="#fffdf8"/>`
 +net('M310 362Q225 430 219 540Q228 640 295 690Q360 716 400 725Q430 722 452 703Q530 640 552 575',c)+net('M480 380Q508 388 520 412',c)+net('M222 490Q180 485 166 525Q165 560 200 566L226 555M555 492Q600 490 600 530Q595 572 560 574',c)
 +net('M238 410L205 490',c)+net('M219 482L198 568',c,14)+net('M527 415L545 480M556 560L572 625L560 575',c)+net('M526 472L554 562',c,17)
 +net('M300 330Q350 305 400 318Q460 335 470 350Q440 358 415 335Q440 316 490 325Q514 342 486 352Q450 350 420 340Q330 338 262 352M250 382L300 350M254 372Q330 330 420 336Q380 366 310 360M420 345Q480 342 512 368Q500 378 470 370Q430 362 412 334M440 372L505 384',c,8)+net('M280 354L386 338',c,20)
 +(sau?'</g>':net('M262 530Q262 480 287 475Q305 476 324 506M447 548Q465 522 482 524Q500 530 503 560M332 594Q342 635 368 635Q400 625 401 580',c)+`<ellipse cx="380" cy="526" rx="9" ry="14" fill="${c}"/></g>`)]};
const VG='#e2ab35';
CHEEK.mach=['Mạch vàng',()=>{const d='M240 126H222L212 116V102M242 140H228L220 148M243 176H226L215 187V200M241 190H229L224 197',o=[[212,102],[220,148],[215,200],[224,197]];return L(d,'#8a5a14',6)+o.map(([x,y])=>C(x,y,4.6,'#8a5a14',0)).join('')+L(d,VG,3.2)+o.map(([x,y])=>C(x,y,3.2,VG,0)).join('')}];
const RAU={khong:['Không',()=>''],ria:['Ria mép',c=>P('M160 190Q148 183 132 193Q144 199 160 194Q176 199 188 193Q172 183 160 190Z',c,2.5)],de:['Râu dê',c=>P('M151 214Q160 210 169 214Q168 230 160 238Q152 230 151 214Z',c,3)],quai:['Quai nón',c=>P('M80 176Q86 196 110 202Q136 184 160 188Q184 184 210 202Q234 196 240 176Q240 232 160 240Q80 232 80 176ZM144 195Q144 217 160 217Q176 217 176 195Q160 191 144 195Z',c,3).replace('<path','<path fill-rule="evenodd"')]};
// ---- Tóc (h: màu tô, d: màu đậm)
const CAP='M68 168Q52 54 160 54Q268 54 252 168';
const vet=(...a)=>d=>a.map(x=>L(x,d,3)).join('');
const bong=()=>F('M104 90Q130 70 168 70Q150 78 142 90Q122 86 104 90Z','#fff',.38);
const TOC1={
 bang:['Mái bằng',(h,d)=>P(CAP+'Q248 180 240 184Q238 156 229 138Q208 146 191 143L188 134L181 144Q158 148 140 143L136 134L130 143Q108 145 91 138Q82 156 80 184Q72 180 68 168Z',h)+vet('M160 58Q158 90 160 112','M118 72Q104 96 103 118','M202 72Q216 96 217 118')(d)+bong()],
 lech:['Mái lệch',(h,d)=>P(CAP+'Q248 184 239 188Q240 150 212 112Q196 142 146 150Q160 138 162 128Q128 150 92 146Q82 160 80 188Q72 184 68 168Z',h)+vet('M204 70Q214 90 212 112','M204 70Q170 92 128 110')(d)+bong()],
 nhon:['Mái nhọn',(h,d)=>P(CAP+'Q250 178 242 186Q238 160 224 134L212 156L200 128L184 154L166 126L150 158L136 128L118 156L104 132Q84 156 78 186Q70 178 68 168Z',h)+vet('M160 60Q164 86 166 104','M122 70Q108 90 108 108','M200 70Q214 92 214 112')(d)+bong()],
 giua:['Rẽ giữa',(h,d)=>P(CAP+'Q250 188 238 200Q242 160 214 134Q178 124 160 92Q142 124 106 134Q78 160 82 200Q70 188 68 168Z',h)+vet('M160 58V92','M160 74Q136 104 104 118','M160 74Q184 104 216 118')(d)+bong()],
 vuot:['Vuốt ngược',(h,d)=>P('M72 160Q52 54 160 52Q268 54 248 160Q244 132 226 118Q196 98 160 98Q124 98 94 118Q76 132 72 160Z',h)+vet('M126 104Q130 78 146 66','M160 98V68','M194 104Q190 78 174 66')(d)+bong()],
 mot:['Mái che mắt',(h,d)=>P(CAP+'Q250 184 240 192Q240 154 208 114Q190 132 170 134Q166 176 138 196Q100 204 90 178Q86 190 78 192Q70 184 68 168Z',h)+vet('M196 68Q206 90 208 114','M190 72Q142 98 120 160')(d)+bong()]};
Object.assign(TOC1,{
 phay:['Phẩy lệch',(h,d)=>P('M74 156Q52 54 160 50Q270 54 246 156Q240 150 237 134Q222 110 188 98Q194 124 168 146Q172 122 158 106Q128 118 98 142Q86 142 82 154Z',h)+vet('M188 98Q184 78 170 64','M158 106Q160 84 170 64','M112 124Q124 92 150 72')(d)+bong()],
 dung:['Dựng gai',(h,d)=>P('M75 154Q64 124 74 104L56 98L79 78L70 54L99 60L103 32L130 49L146 20L165 45L191 22L199 51L228 38L226 65L252 64L243 90L262 102L246 114Q254 134 245 154Q240 146 236 130L214 119L196 134L177 117L158 134L139 117L119 134L101 119L84 132Q80 146 75 154Z',h)+vet('M118 74L112 96','M160 66V92','M202 74L208 96')(d)+bong()],
 roi:['Rối bù',(h,d)=>P('M75 158Q58 122 68 94Q58 86 60 74Q76 77 84 68Q82 50 100 46Q109 56 119 49Q134 34 153 39Q161 50 173 41Q195 36 209 49Q217 54 231 49Q238 62 236 70Q252 72 260 82Q250 90 253 100Q262 128 245 158Q240 148 236 136L220 148L209 129L192 150L177 129L158 150L145 129L126 148L111 129L98 148L84 138Z',h)+vet('M126 66Q112 84 110 106','M168 60Q172 84 178 106','M204 70Q214 86 212 106')(d)+bong()],
 cao:['Vuốt cao',(h,d)=>P('M76 150Q70 118 86 100Q78 58 126 42Q190 18 240 50Q228 54 226 62Q248 78 240 104Q250 122 244 150Q238 140 236 124Q214 102 160 102Q106 102 84 124Q82 140 76 150Z',h)+vet('M106 98Q104 70 140 56','M140 94Q144 68 182 54','M178 94Q186 74 214 68')(d)+bong()]});
TOC1.cham=['Chải ngôi cạo bên',(h,d)=>doi(F('M77 150Q72 96 108 76L116 116Q92 124 87 152Z',d,.55))+P('M94 120Q80 80 108 58Q124 34 174 32Q228 30 244 58Q230 60 231 72Q238 96 226 118Q208 100 174 99Q128 99 94 120Z',h)+vet('M112 96Q112 70 146 48','M140 92Q146 64 188 46','M176 92Q184 68 218 56')(d)+bong()];
const TOC2={
 sat:['Cắt sát',(h)=>P('M78 130Q72 178 88 200H232Q248 178 242 130Z',h)],
 gay:['Gáy dài',(h)=>P('M76 130Q64 180 78 210L66 234L94 226L103 246L126 230H194L217 246L226 226L254 234L242 210Q256 180 244 130Z',h)],
 cot:['Búi sau',(h,d)=>C(160,34,22,h)+L('M150 34q10-10 20 0q-6 10-14 5',d,3)+P('M78 130Q72 178 88 200H232Q248 178 242 130Z',h)],
 ngan:['Ngắn',h=>P('M74 130Q62 192 84 216H236Q258 192 246 130Z',h)],
 bob:['Ngang vai',(h,d)=>P('M70 130Q50 206 66 240Q94 254 116 240H204Q226 254 254 240Q270 206 250 130Z',h)+vet('M76 200Q74 224 80 238','M244 200Q246 224 240 238')(d)],
 dai:['Dài thẳng',(h,d)=>P('M70 130Q44 240 62 326Q86 342 104 328Q132 344 160 332Q188 344 216 328Q234 342 258 326Q276 240 250 130Z',h)+vet('M78 230Q72 286 80 324','M242 230Q248 286 240 324')(d)],
 hai:['Hai bên',(h,d)=>doi(P('M84 100Q30 84 22 160Q14 236 44 290Q50 262 62 250Q66 268 76 276Q86 210 92 150Z',h)+L('M54 118Q36 170 48 246',d,3)+P('M76 92Q92 98 94 122L78 128Q66 110 76 92Z','#ff6f86',4))+P('M74 130Q62 192 84 216H236Q258 192 246 130Z',h)],
 duoi:['Đuôi ngựa',(h,d)=>P('M192 74Q292 44 300 150Q304 226 272 282Q266 250 254 236Q250 254 238 262Q250 190 222 126Z',h)+L('M250 90Q284 150 272 236',d,3)+P('M206 66L226 84L212 108L192 92Z','#ffd34d',4)+P('M74 130Q62 192 84 216H236Q258 192 246 130Z',h)],
 xoan:['Xoăn bồng',h=>cum([[74,120,27],[60,158,27],[58,198,27],[74,234,25],[246,120,27],[260,158,27],[262,198,27],[246,234,25],[112,240,22],[208,240,22]],h)],
 bui:['Hai búi',(h,d)=>doi(C(92,64,29,h)+L('M80 64q12-14 22 0q-6 12-16 6',d,3))+P('M74 130Q62 192 84 216H236Q258 192 246 130Z',h)],
 tet:['Tết bím',(h,d)=>P('M74 130Q62 192 84 216H236Q258 192 246 130Z',h)+doi([[76,226],[72,250],[74,274],[78,296]].map(([x,y],i)=>P(`M${x-15+i} ${y-8}Q${x} ${y-22} ${x+15-i} ${y-8}Q${x+13} ${y+12} ${x} ${y+15}Q${x-13} ${y+12} ${x-15+i} ${y-8}Z`,h,4)).join('')+P('M70 306h17l5 16-13-4-13 4z','#ff6f86',4))]};

// ---- Quần áo: mỗi món trả {than, tay, ch, sau}. tay, ch vẽ bên trái rồi lật.
const THAN='M133 226Q127 262 125 300Q160 311 195 300Q193 262 187 226Z';
const TNGAN='M137 229Q116 236 106 262L130 273L141 254Z',TDAI='M137 229Q112 238 99 280Q98 288 106 290L121 292Q126 291 127 284L141 254Z';
const QDAI='M124 292L126 352Q142 358 158 352L161 292Z',QNGAN='M123 292L122 326Q140 333 160 328L161 292Z';
const AO={
 thun:['Áo thun',(a,b)=>({than:P(THAN,a)+F('M178 230Q186 262 185 301L195 299Q193 262 187 228Z',sh(a,-.15))+sao(160,270,15,b,3.5),tay:P(TNGAN,a)})],
 hoodie:['Áo nỉ có mũ',(a,b)=>({than:P(THAN,a)+P('M139 278H181L187 299Q160 305 133 299Z',sh(a,-.1),3.5)+P('M118 226Q124 250 160 252Q196 250 202 226Z',sh(a,-.14))+L('M148 250v16M172 250v16',b,4),tay:P(TDAI,a)+P('M99 278L125 283L123 293Q110 295 98 289Z',b,4)})],
 somi:['Sơ mi thắt nơ',(a,b)=>({than:P(THAN,a)+L('M160 250V303',sh(a,-.25),2.5)+P('M134 228L160 240L186 228L190 244L170 252L160 240L150 252L130 244Z',a,3.5)+P('M160 247L141 238V260ZM160 247L179 238V260Z',b,3.5)+C(160,248,4.5,b,3.5),tay:P(TDAI,a)})],
 thuythu:['Áo thuỷ thủ',(a,b)=>({than:P(THAN,a)+P('M126 226H194L200 250L176 258L160 246L144 258L120 250Z',b,4)+L('M126 245L144 251L160 239L176 251L194 245','#fff',2.5)+P('M160 252L146 278L160 272L174 278Z','#e8485a',3.5),tay:P(TNGAN,a)+P('M109 254L133 265L130 273L105 262Z',b,3.5)})],
 len:['Áo len sọc',(a,b)=>({than:P(THAN,a)+F('M129.500 252H190.500L192 266H128ZM126.700 280H193.300L194 293H126Z',b)+L(THAN,K,4.5)+P('M136 226Q160 244 184 226L187 238Q160 254 133 238Z',a,4),tay:P(TDAI,a)+F('M114 249L137 260L133 270L107 262Z',b)+L(TDAI,K,4.5)})],
 vest:['Áo khoác',(a,b)=>({than:P(THAN,b)+P('M133 226Q125 262 122 303L146 306Q152 262 146 226Z',a)+P('M187 226Q195 262 198 303L174 306Q168 262 174 226Z',a)+C(140,282,3,'#ffd34d',2.5)+C(180,282,3,'#ffd34d',2.5),tay:P(TDAI,a)})]};
Object.assign(AO,{
 balo:['Áo ba lỗ',(a,b)=>({than:P('M141 228Q134 252 128 256Q126 276 125 300Q160 311 195 300Q194 276 192 256Q186 252 179 228L172 228Q160 246 148 228Z',a)+L('M127 278Q160 288 193 278',b,5)})],
 bongchay:['Khoác bóng chày',(a,b)=>({than:P(THAN,'#fff')+P('M133 226Q125 262 122 299L148 303Q152 262 147 226Z',a)+P('M187 226Q195 262 198 299L172 303Q168 262 173 226Z',a)+P('M122 293L149 298L148 308L121 303ZM198 293L171 298L172 308L199 303Z',b,3.5)+sao(135,262,8,b,2.5),tay:P(TDAI,b)+P('M99 278L125 283L123 293Q110 295 98 289Z',a,4)})],
 caro:['Sơ mi ca rô',(a,b)=>({than:P(THAN,a)+vet('M143 230L139 304','M177 230L181 304','M129 252H191','M127 274H193')(b)+L(THAN,K,4.5)+L('M160 246V304',K,3)+P('M136 226L160 246L184 226L188 238L166 254L160 246L154 254L132 238Z',a,3.5),tay:P(TNGAN,a)+L('M120 240L112 264M108 254L134 264',b,3)+L(TNGAN,K,4.5)})]});
const TR='#f5f3ec';
AO.cham=['Gi lê Chamber',(a,b)=>({than:P(THAN,TR)+P('M154 234H166L163 241L168 262L160 270L152 262L157 241Z',b,3)+F('M156 262L162 246L166 262L160 268Z','#ff8a3c')
  +P('M134 230Q127 262 124 300Q160 311 196 300Q193 262 186 230L178 228L160 266L142 228Z',a)+F('M178 250L189 244L191 262L180 268Z',sh(a,.25))+F('M130 278L144 274L148 296L127 294Z',sh(a,-.22))
  +doi(P('M142 227L160 266L153 272L131 248Z','#2a2d38',3.5))+doi(P('M146 222L160 237L150 246L139 233Z',TR,3))+L('M147 243Q160 256 173 243',K,6)+L('M147 243Q160 256 173 243',VG,3.2)
  +[272,280,288].map(y=>P(`M153 ${y-2.4}h9l5 2.400-5 2.400h-9z`,'#efe6cc',2)).join(''),
  tay:P('M137 229Q112 237 103 264L129 274L141 254Z',TR)+L('M113 281L110 289M119 283L117 290',VG,2.5)+P('M105 257L134 268L130 279L100 268Z','#fff',4)}),{aoA:'#1f6f9c',aoB:'#5b2fa8'}];
const QUAN={
 cham:['Quần Chamber',(a)=>({than:P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',a)+P('M124 286Q160 297 196 286L196 294Q160 305 124 294Z','#3b2a25',3.5)+P('M150 289H170V302H150Z',VG,3)+F('M155 293h10v5h-10z','#3b2a25'),
  ch:P('M131 338H157V360H131Z','#17161c')+P('M123 292L126 344Q142 351 158 344L161 292Z',a)+L('M142 306V343',sh(a,-.28),2.5)}),{quA:'#7a6d62'}],
 tui:['Quần túi hộp',(a)=>({than:P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',a)+L('M124 296Q160 306 196 296',sh(a,-.35),4),ch:P('M122 292L122 354Q142 361 161 354L161 292Z',a)+P('M119 314H138V334H119Z',sh(a,-.12),3.5)+L('M119 321H138',K,2.5)})],
 short:['Quần ngắn',(a)=>({than:P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',a),ch:P(QNGAN,a)+L('M126 319Q140 324 157 321',sh(a,-.25),2.5)})],
 dai:['Quần dài',(a)=>({than:P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',a),ch:P(QDAI,a)})],
 vayxep:['Váy xếp ly',(a,b)=>({than:P('M126 286Q160 296 194 286L214 330Q160 346 106 330Z',a)+vet('M140 294L130 334','M153 296L149 338','M167 296L171 338','M180 294L190 334')(sh(a,-.3))+L('M110 323Q160 338 210 323',b,4)})],
 vayxoe:['Váy xoè',(a,b)=>({than:P('M127 286Q160 296 193 286Q208 304 224 336Q214 350 200 340Q188 354 174 343Q160 356 146 343Q132 354 120 340Q106 350 96 336Q112 304 127 286Z',a)+P('M125 283Q160 294 195 283L196 293Q160 304 124 293Z',b,4)})],
 yem:['Quần yếm',(a,b)=>({than:P('M137 254H183L188 288Q196 290 197 306Q160 314 123 306Q124 290 132 288Z',a)+L('M140 254L136 230M180 254L184 230',K,11)+L('M140 254L136 230M180 254L184 230',a,5)+C(140,257,4,b,3)+C(180,257,4,b,3)+P('M148 268H172V286H148Z',sh(a,.14),3.5),ch:P(QDAI,a)+P('M125 340Q142 347 159 341L158 353Q142 359 126 353Z',sh(a,.2),3.5)})]};
const BO={
 khong:['Không',null],
 aodai:['Áo dài',(a,b)=>({ch:P(QDAI,b),than:P('M133 226Q128 256 129 284L122 344Q160 356 198 344L191 284Q192 256 187 226Z',a)+L('M129 284L125 318M191 284L195 318',K,3)+P('M144 224H176V237Q160 243 144 237Z',a,4)+L('M176 238Q184 250 190 256',sh(a,-.35),3)+[[150,318],[166,302],[172,326]].map(([x,y])=>[0,72,144,216,288].map(r=>`<ellipse cx="${x}" cy="${y-5}" rx="3" ry="4.500" fill="${b}" transform="rotate(${r} ${x} ${y})"/>`).join('')+C(x,y,2.4,'#ffd34d',0)).join(''),tay:P(TDAI,a)})],
 yukata:['Yukata',(a,b)=>({than:P('M133 226Q125 280 121 344Q160 354 199 344Q195 280 187 226Z',a)+L('M168 292L174 347',sh(a,-.3),3)+P('M134 226L166 262L172 256L148 226ZM186 226L152 262L146 256L172 226Z','#fff',3.5)+P('M126 262Q160 272 194 262L196 290Q160 300 124 290Z',b)+C(140,322,6,'#fff',0)+C(184,312,5,'#fff',0)+C(150,340,4,'#fff',0),tay:P('M137 229Q112 238 101 270L90 300Q106 314 122 306L141 256Z',a)+C(110,290,5,'#fff',0)})],
 dam:['Đầm dạo phố',(a,b)=>({than:P('M133 226Q128 258 130 276Q112 306 100 336Q160 358 220 336Q208 306 190 276Q192 258 187 226Z',a)+P('M103 330Q160 350 217 330L221 340Q160 362 99 340Z',b,4)+P('M129 270Q160 280 191 270L192 281Q160 291 128 281Z',b,4)+P('M140 226Q160 250 180 226L186 236Q160 262 134 236Z','#fff',4),tay:P('M137 229Q112 230 106 254Q112 268 130 268L141 254Z',a)})],
 vest:['Vest cà vạt',(a,b)=>({ch:P(QDAI,a),than:P('M144 226H176L172 300H148Z','#fff')+P('M155 236H165L163 244L168 280L160 290L152 280L157 244Z',b,3.5)+P('M133 226Q125 262 121 308L154 310Q158 286 160 272Q142 250 144 226ZM187 226Q195 262 199 308L166 310Q162 286 160 272Q178 250 176 226Z',a)+L('M137 232L132 250L142 252L150 262M183 232L188 250L178 252L170 262',sh(a,.35),3)+C(160,284,3,'#ffd34d',2.5)+P('M178 262l10-2 1 9-10 1z','#fff',2.5),tay:P(TDAI,a)+P('M99 281L125 286L123 292Q110 294 98 289Z','#fff',3)})],
 gile:['Gi lê áo vàng',(a,b)=>({ch:P(QDAI,'#35438f')+L('M142 304V350','#26316d',2.5),than:P(THAN,b)+F('M146 226H174L160 250Z','#f3d9c4')+L('M160 250V288',sh(b,-.3),2.5)+[258,268,278].map(y=>C(160,y,1.9,sh(b,-.45),0)).join('')
  +P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z','#35438f')+P('M124 288Q160 299 196 288L196 299Q160 310 124 299Z','#fbfaf5',3)+P('M152 294H168V307H152Z','#e4e0d4',2.5)
  +P('M138 226Q127 254 124 285L149 290Q154 276 152 262L140 240L148 228ZM182 226Q193 254 196 285L171 290Q166 276 168 262L180 240L172 228Z',a)+L('M131 274L145 277M189 274L175 277',sh(a,.38),2.5)+C(140,243,2.2,'#d9d6cf',0)+C(180,243,2.2,'#d9d6cf',0)
  +P('M146 222L158 246L142 254L127 236ZM174 222L162 246L178 254L193 236Z',b,3.5),tay:P(TDAI,b)+L('M101 275L126 281',sh(b,-.3),2.5)}),{boA:'#26262e',boB:'#f5b921'}],
 vest3:['Vest ba mảnh',(a,b)=>({ch:P(QDAI,a)+L('M142 312V350',sh(a,.22),2.5),than:P('M144 226H176L174 262H146Z','#f4f6ff')+P('M154 236H166L164 243L169 272L160 282L151 272L156 243Z',b,3)+[[157,250],[163,254],[158,260],[164,266],[158,271]].map(([x,y])=>C(x,y,1.5,'#e3cf8e',0)).join('')
  +P('M143 244L160 280L177 244L180 306L160 312L140 306Z',a,3.5)+L('M143 244L160 280L177 244',sh(a,.32),2.5)+[286,295,304].map(y=>C(160,y,2.3,sh(a,.55),0)).join('')
  +P('M133 226Q124 262 119 316Q134 322 149 318Q154 296 154 284L141 246L145 226ZM187 226Q196 262 201 316Q186 322 171 318Q166 296 166 284L179 246L175 226Z',a)
  +L('M138 230L132 250L141 252L153 282M182 230L188 250L179 252L167 282',sh(a,.36),3)+L('M126 296L143 299M194 296L177 299',sh(a,.36),3)+P('M174 270q-2-10 4-9 6-4 7 6l1 3-11 2z','#fff',2.5)+L('M173 273L187 271',sh(a,.4),3)
  +P('M146 222L160 236L151 246L139 234ZM174 222L160 236L169 246L181 234Z','#f4f6ff',3),tay:P(TDAI,a)+P('M98 284L124 288L122 293Q110 295 98 290Z','#f4f6ff',3)}),{boA:'#1c1c24',boB:'#2f4a5e'}],
 bongda:['Đồ đá bóng',(a,b)=>({ch:P(QNGAN,b)+L('M128 298V326',a,4),than:P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',b)+P(THAN,a)+P('M146 226L160 242L174 226L180 226L160 250L140 226Z',b,3.5)+`<text x="160" y="290" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="700" font-size="32" fill="${b}" stroke="${K}" stroke-width="5" paint-order="stroke">10</text>`,tay:P(TNGAN,a)+P('M109 254L133 265L130 273L105 262Z',b,3.5)})],
 gau:['Đồ thú bông',(a,b)=>({ch:P('M122 292L122 366Q142 376 160 366L161 292Z',a),than:P('M133 226Q118 262 120 306Q160 322 200 306Q202 262 187 226Z',a)+E(160,274,25,28,b)+L('M160 230V246',K,3),tay:P(TDAI,a)+E(110,285,13,12,a,4.5)})],
 giap:['Hiệp sĩ',(a,b)=>({ch:P(QDAI,sh(a,-.28)),than:P(THAN,a)+F('M172 230Q180 262 180 303L195 299Q193 262 187 228Z',sh(a,-.2))+P('M126 284Q160 295 194 284L204 318L182 310L160 324L138 310L116 318Z',b)+sao(160,260,13,'#ffd34d',3.5),tay:P(TDAI,sh(a,-.28))+P('M142 226Q112 222 108 248Q124 262 142 254Z',a)})]};
const TAT={khong:['Không',()=>''],ngan:['Tất ngắn',a=>P('M130 338Q144 343 157 339L157 360H130Z',a,4)],dai:['Tất dài',a=>P('M130 314Q144 320 158 315L157 360H130Z',a,4)+L('M131 322Q144 327 157 323',sh(a,-.25),3)]};
const GIAY={
 cham:['Giày Chamber',(a)=>P('M120 375Q117 359 131 354V348Q145 353 159 348V375Q140 380 120 375Z',a)+F('M124 372Q122 362 134 358L138 372Z',sh(a,.5))+P('M127 358L160 353V360L125 365Z',sh(a,-.25),2.5)+P('M145 354l8-1 1 9-8 1z',VG,2.5)+L('M121 374H159',sh(a,-.45),3.5),{giC:'#cfd1cf'}],
 tay:['Giày tây',(a)=>P('M119 376Q116 362 132 354Q134 346 146 348H158Q162 358 161 376Z',a)+L('M119 372H161',sh(a,-.45),4)+L('M136 358h9',sh(a,.5),3)],
 khong:['Chân trần',()=>''],
 theo:['Giày thể thao',(a)=>P('M122 372Q120 350 138 349H157Q161 356 160 372Z',a)+P('M120 367H161V376Q140 380 120 376Z','#fff',4)+L('M133 358h11M136 353h9','#fff',3)],
 bot:['Ủng',(a)=>P('M120 376Q118 356 130 352L128 328Q144 335 160 329V376Q140 380 120 376Z',a)+L('M129 337Q144 343 159 338',sh(a,-.3),3)],
 bup:['Giày búp bê',(a)=>P('M121 375Q119 356 132 355Q142 364 158 357Q162 366 160 375Q140 380 121 375Z',a)+L('M131 353Q144 358 158 353',a,5)],
 thu:['Dép thỏ',(a)=>P('M117 376Q114 352 138 352Q161 352 161 376Q140 382 117 376Z',a)+E(128,350,4.5,10,a,3.5)+E(142,348,4.5,10,a,3.5)+C(128,365,2.5,K,0)+C(141,365,2.5,K,0)]};

// ---- Phụ kiện
const MU={
 khong:['Không',()=>''],
 rom:['Mũ rơm',(a)=>P('M36 108Q40 82 100 80H220Q280 82 284 108Q270 128 160 126Q50 128 36 108Z','#f3cf7a')+P('M92 92Q90 26 160 24Q230 26 228 92Q160 106 92 92Z','#f7da90')+P('M91 78Q160 94 229 78L229 94Q160 109 91 94Z',a,4)+L('M110 52Q124 36 144 33','#fff3c4',4)],
 len:['Mũ len',(a)=>C(160,24,17,'#fff')+P('M66 110Q60 34 160 34Q260 34 254 110Z',a)+vet('M112 52Q100 76 100 98','M160 36V98','M208 52Q220 76 220 98')(sh(a,-.25))+P('M58 100Q160 80 262 100Q268 116 262 126Q160 106 58 126Q52 114 58 100Z',sh(a,.25))],
 trai:['Mũ lưỡi trai',(a,sau)=>sau?P('M66 112Q58 32 160 32Q262 32 254 112Q160 130 66 112Z',a)+vet('M160 36V120','M112 46Q100 80 102 116','M208 46Q220 80 218 116')(sh(a,-.25))+C(160,33,6,sh(a,-.2),4)+P('M132 110Q160 88 188 110L184 118Q160 104 136 118Z',sh(a,-.3),3.5):P('M66 110Q58 32 160 32Q262 32 254 110Q160 88 66 110Z',a)+P('M112 98Q160 86 224 100Q292 112 290 130Q230 128 178 122Q124 122 112 98Z',sh(a,-.2))+C(160,33,6,sh(a,-.2),4)+sao(160,68,14,'#fff')],
 no:['Nơ to',(a)=>P('M214 76L172 50Q166 78 176 102ZM214 76L256 48Q264 76 254 102Z',a)+C(214,76,10,sh(a,-.18))],
 vuong:['Vương miện',()=>P('M112 76L104 24L134 48L160 14L186 48L216 24L208 76Q160 90 112 76Z','#ffd34d')+C(160,58,7,'#e8485a',3.5)+C(130,62,4.5,'#4f9be8',3)+C(190,62,4.5,'#4f9be8',3)],
 hoa:['Vòng hoa',(a)=>L('M78 108Q160 58 242 108',K,11)+L('M78 108Q160 58 242 108','#6fb04a',5)+[[92,97],[124,81],[160,76],[196,81],[228,97]].map(([x,y],i)=>[0,72,144,216,288].map(r=>`<ellipse cx="${x}" cy="${y-9}" rx="7" ry="8.500" fill="${i%2?'#fff':a}" stroke="${K}" stroke-width="2.500" transform="rotate(${r} ${x} ${y})"/>`).join('')+C(x,y,5.5,'#ffd34d',2.5)).join('')],
 la:['Nón lá',(a,sau)=>P('M160 8L292 116Q160 146 28 116Z','#f0dca4')+vet('M160 14L84 122','M160 14L132 127','M160 14L188 127','M160 14L236 122')('#cdb06a')+L('M118 45Q160 58 202 45M78 78Q160 98 242 78','#cdb06a',3)+L('M160 8L292 116Q160 146 28 116Z',K,4.5)+(sau?'':L('M84 122Q84 214 142 232M236 122Q236 214 178 232',a,4))],
 nghe:['Tai nghe',(a)=>L('M70 160Q60 48 160 46Q260 48 250 160',K,17)+L('M70 160Q60 48 160 46Q260 48 250 160',a,8)+doi(P('M58 142Q46 164 58 190Q72 196 84 188V146Q72 136 58 142Z',a))],
 phuthuy:['Mũ phù thuỷ',(a)=>P('M96 88Q134 60 142 4Q150-22 196-14Q178 0 188 26Q200 66 226 88Z',a)+P('M30 106Q60 80 160 80Q260 80 290 106Q240 128 160 122Q80 128 30 106Z',a)+P('M101 80Q160 94 220 80L228 94Q160 110 92 94Z','#ffd34d',4)]};
const TAI={
 khong:['Không',()=>''],
 meo:['Tai mèo',(h)=>doi(P('M78 104Q66 52 78 26Q112 36 134 70Z',h)+F('M88 86Q80 58 86 44Q106 54 118 70Z','#ffb3bf'))],
 tho:['Tai thỏ',(h)=>doi(P('M108 80Q74 20 92-26Q104-42 118-26Q136 14 136 72Z',h)+F('M114 66Q94 20 102-10Q110-20 116-8Q126 24 126 62Z','#ffb3bf'))],
 ngua:['Tai ngựa',(h,d)=>doi(P('M92 88Q74 40 98 4Q126 26 130 76Z',h)+F('M100 76Q90 44 101 24Q116 44 118 70Z',d))],
 gau:['Tai gấu',(h)=>doi(C(90,66,25,h)+C(92,68,12,'#ffb3bf',0))]};
const DUOI={
 khong:['Không',()=>''],
 meo:['Đuôi mèo',(h)=>L('M178 292Q236 316 244 262Q246 232 268 236',K,21)+L('M178 292Q236 316 244 262Q246 232 268 236',h,12)],
 cao:['Đuôi cáo',(h)=>P('M174 288Q214 330 262 306Q300 280 288 216Q274 234 252 232Q208 236 174 288Z',h)+P('M288 216Q274 234 256 232Q264 250 278 254Q286 256 291 250Q292 232 288 216Z','#fff',4)],
 ngua:['Đuôi ngựa',(h,d)=>P('M176 284Q228 262 248 306Q254 340 236 366Q230 346 218 340Q222 356 212 364Q212 312 176 300Z',h)+L('M200 290Q234 296 232 336',d,3)]};
const LUNG={
 khong:['Không',()=>''],
 balo:['Ba lô',(a,sau)=>P('M96 236Q96 216 124 216H196Q224 216 224 236V304Q224 316 210 316H110Q96 316 96 304Z',a)+(sau?P('M98 240Q98 218 124 218H196Q222 218 222 240V262Q160 276 98 262Z',sh(a,.16),4)+P('M118 278H202V304H118Z',sh(a,-.14),4)+P('M152 256H168V270H152Z','#ffd34d',3)+L('M148 218Q160 206 172 218',K,5):'')],
 canh:['Cánh',()=>doi(P('M136 246Q92 196 30 204Q34 226 50 234Q38 240 42 256Q54 262 66 260Q62 272 74 280Q108 284 138 266Z','#fff')+L('M50 234Q82 230 104 246M66 260Q88 254 108 258','#b9c8dd',3))],
 choang:['Áo choàng',(a)=>P('M128 228Q92 280 82 352Q120 366 160 356Q200 366 238 352Q228 280 192 228Z',a)+vet('M116 280Q106 320 108 354','M204 280Q214 320 212 354')(sh(a,-.3))]};
const TAYG={khong:['Không',()=>''],cham:['Găng nâu',()=>P('M101 275L127 283Q128 298 113 298Q98 297 101 275Z','#80543a',4)+L('M102 280L125 287','#f5efe0',3.500)+L('M110 291v5M117 291v5',K,2.200)]};
const DH={khong:['Không',()=>''],cham:['Đồng hồ vàng',()=>P('M102 269L131 279L129 286L100 276Z',VG,3)+C(115,277.5,6,'#2f63c9',3)+L('M115 277.500l2-3',TR,1.800)]};
const KINH={khong:['Không',()=>''],cham:['Kính gọng dày',a=>doi(`<path d="M97 153H150L147 186Q124 192 101 186Z" fill="#fff" fill-opacity=".16" stroke="${a}" stroke-width="7" stroke-linejoin="round"/>`+L('M97 156L80 152',a,6)+L('M103 153H112',VG,3))+L('M149 163Q160 157 171 163',a,6),{kiC:'#211e29'}],tron:['Kính tròn',a=>doi(`<circle cx="124" cy="170" r="25" fill="#fff" fill-opacity=".2" stroke="${a}" stroke-width="5"/>`)+L('M149 168Q160 162 171 168',a,5)],ram:['Kính râm',a=>doi(P('M96 154H150Q152 188 124 190Q98 188 96 154Z',a,4)+L('M106 162L118 160','#fff',4))+L('M148 158H172',K,5)],bit:['Bịt mắt',a=>P('M172 150H222Q224 190 197 192Q172 188 172 150Z',a,4)+L('M174 152L88 116M220 152L244 142',K,4)]};
// Súng của Chamber: vẽ nằm ngang theo hình mẫu (nòng bên trái), lúc cầm mới xoay
const SUNG=()=>{const V1='#e3b452',V2='#b9843a',D='#24232c',W='#f6f3ea';return ''
 +P('M738 92L744 70H768L764 92ZM770 92L776 72H798L794 92Z','#ffe45c',4).replace('fill="#ffe45c"','fill="#ffe45c" fill-opacity=".6"')
 +P('M664 130H784L778 152L688 156L664 148Z',W,8)
 +P('M856 112L978 116V172L904 164L850 192L832 180L856 150Z',V2,8)+P('M972 114H990V174L972 172Z',W,8)
 +L('M872 124H904L886 146L896 156L856 180M914 124L934 162M950 126L928 146M962 136L946 156H968',D,8)+L('M864 118H966',V1,5)
 +P('M690 108H866V138L846 144H812L800 160H776V136H690Z',D,8)
 +P('M838 130L868 126L874 150L850 170L834 156Z',W,7)+P('M848 140L862 138L864 148L852 156Z',D,3)
 +P('M432 90H724L744 98H836V112H768L704 134L652 142H432Z',V1,8)+F('M436 128H690L652 139H436Z',V2)+L('M440 96H716','#fff0b4',5)
 +P('M438 105H552V124H438Z',D,4)+[446,466,486,506,526].map(x=>F(`M${x} 108h12l4 6-4 7h-12z`,'#4a4955')).join('')+F('M492 110h10v10h-10zM512 110h8v10h-8zM474 110h7v10h-7z','#a65cf2')
 +L('M566 128H604L624 108H664M632 130L668 112H724M690 126L712 114',D,7)
 +P('M724 84H852V96H724Z',D,6)+P('M846 82H862V98H846Z',V1,5)+[776,796,816].map(x=>P(`M${x} 96h11v22l-5.500 7-5.500-7z`,V1,4)).join('')};
const CAM={
 khong:['Không',()=>''],
 cham:['Súng ngắm vàng',()=>`<g transform="translate(112 288) rotate(49) scale(.42 .56) translate(-862 -146)">${SUNG()}</g>`],
 tuoi:['Bình tưới',()=>P('M66 288H108V322Q87 330 66 322Z','#4fb0c6')+P('M66 304L38 284L32 292L64 318Z','#4fb0c6',4)+L('M70 288Q87 262 106 288',K,9)+L('M70 288Q87 262 106 288','#83d2e2',4)+E(33,287,5,8,'#83d2e2',3)],
 hoa:['Bó hoa',()=>P('M92 268L126 268L112 312Z','#fff')+[[92,254,'#ff7f9c'],[110,246,'#ffd34d'],[126,256,'#a98be8']].map(([x,y,c])=>C(x,y,11,c,4)+C(x,y,4,'#fff',0)).join('')],
 cuoc:['Cuốc',()=>L('M112 350L98 212',K,11)+L('M112 350L98 212','#b9793f',5)+P('M104 206L58 212Q56 226 62 236L104 222Z','#b7c3cf')],
 keo:['Kẹo mút',()=>L('M109 300L100 238',K,7)+L('M109 300L100 238','#fff',3)+C(97,222,20,'#ff8fae')+L('M97 222q6-6 9 1q1 10-10 10q-14-2-12-14q4-12 18-10','#fff',3.5)],
 can:['Cần câu',()=>L('M116 306L52 108',K,9)+L('M116 306L52 108','#b9793f',4)+L('M52 108Q26 150 30 212',K,2)+P('M30 212q-9 4-9 13t9 11q9-2 9-11t-9-13z','#ff6f61',3)+C(107,276,8,'#b7c3cf',3.5)],
 kiem:['Kiếm gỗ',()=>P('M105 290L52 176L46 154L64 168L118 284Z','#d9a867')+L('M60 174L108 280','#b9793f',3)+L('M92 284L124 270',K,12)+L('M92 284L124 270','#8a5a34',6)],
 bong:['Bóng bay',()=>L('M110 288Q92 236 72 196',K,3)+P('M72 194Q34 164 42 124Q52 98 76 100Q104 104 104 134Q102 172 72 194Z','#ff6f61')+L('M54 126Q58 114 68 112','#fff',4)]};

// ---- Danh sách tab. [khoá, tên, kho, khung nhìn hình nhỏ, màu]
const DA=['#ffe6d3','#fbd3b4','#eeb98f','#d29a6c','#a86f47','#76482f'],TM=['#2f2a33','#6b4128','#a8683a','#e2a04a','#f6d98a','#f3f0ee','#f58fb0','#e4574f','#62bfd0','#7d74d6','#7fbf6a'],
 VM=['#f7f4ee','#3a3540','#e4574f','#f0903c','#ffd34d','#79b85c','#4bb3c4','#4a7fd0','#8b74d6','#f58fb0','#9a6a45'],MM=['#5a3b2a','#4a86d8','#3fa06a','#d8892f','#c9455a','#8a62cf','#3fb6c2','#6a6f7a'];
const VF='56 40 208 208',VD='10 -46 300 340',VA='78 210 164 180';
const DANG={nu:['Nữ'],nam:['Nam']};
export const NAM={t1:['phay','dung','roi','cao','nhon','lech','giua'],t2:['sat','gay','cot','ngan'],eye:['sac','diem','tron','hien'],brow:['day','ram','ngang','gian'],ao:['thun','hoodie','somi','len','vest','balo','bongchay','caro'],quan:['short','dai','yem','tui'],bo:['aodai','vest','gile','vest3','bongda','gau','giap','yukata'],giay:['theo','bot','tay','khong'],mu:['khong','rom','len','trai','la','nghe','vuong']};
export const NU={t1:['bang','lech','nhon','giua','vuot','mot'],t2:['ngan','bob','dai','hai','duoi','xoan','bui','tet'],eye:['tron','hien','meo','ngu','cuoi','sao'],brow:['cong','ngang','buon','gian']};
export const TAB=[
 ['Gợi ý',[['dang','Dáng người',DANG,'10 -10 300 400']]],
 ['Khuôn mặt',[['db','Mặt đặc biệt',DB,'40 40 240 210',[['butC','Màu nét vẽ',['#b3264f','#2b2030','#2f62c4','#3f8f45','#e07b1f']]]],['mat','Dáng mặt',MAT,VF,[['da','Màu da',DA]]],['eye','Mắt',EYE,'92 128 136 90',[['eyeC','Màu mắt',MM]]],['brow','Lông mày',BROW,'92 110 136 90'],['mouth','Miệng',MOUTH,'108 158 104 70'],['cheek','Má',CHEEK,'76 150 168 80'],['rau','Râu',RAU,'84 150 152 96']]],
 ['Tóc',[['t1','Mái trước',TOC1,VF,[['h1','Màu tóc',TM],['h2','Màu ngọn tóc',TM]]],['t2','Tóc sau',TOC2,VD]]],
 ['Quần áo',[['bo','Đồ nguyên bộ',BO,VA,[['boA','Màu chính',VM],['boB','Màu phụ',VM]]],['ao','Áo',AO,VA,[['aoA','Màu chính',VM],['aoB','Màu phụ',VM]]],['quan','Quần, váy',QUAN,VA,[['quA','Màu chính',VM],['quB','Màu phụ',VM]]],['tat','Tất',TAT,'100 292 120 96',[['taC','Màu tất',VM]]],['giay','Giày',GIAY,'100 292 120 96',[['giC','Màu giày',VM]]]]],
 ['Phụ kiện',[['mu','Mũ',MU,VD,[['muC','Màu mũ',VM]]],['tai','Tai thú',TAI,VD],['duoi','Đuôi',DUOI,'90 190 220 190'],['lung','Sau lưng',LUNG,'16 180 288 200',[['luC','Màu',VM]]],['tayg','Găng tay',TAYG,'90 232 140 80'],['dh','Đồng hồ',DH,'150 232 90 80'],['kinh','Kính',KINH,'76 116 168 110',[['kiC','Màu kính',VM]]],['cam','Đồ cầm tay',CAM,'-20 100 230 280']]]];
export const GOC={dang:'nu',tayg:'khong',dh:'khong',db:'khong',butC:'#b3264f',rau:'khong',mat:'tron',da:DA[0],eye:'tron',eyeC:MM[2],brow:'cong',mouth:'cuoi',cheek:'hong',t1:'lech',h1:TM[2],h2:TM[2],t2:'bob',bo:'khong',boA:VM[2],boB:VM[0],ao:'thun',aoA:VM[4],aoB:VM[0],quan:'yem',quA:VM[7],quB:VM[4],tat:'ngan',taC:VM[0],giay:'bot',giC:VM[2],mu:'rom',muC:VM[2],tai:'khong',duoi:'khong',lung:'khong',luC:VM[10],kinh:'khong',kiC:VM[1],cam:'tuoi'};

// ---- Gợi ý: mỗi bộ chỉ ghi chỗ khác GOC
export const Y=[
 ['Cô chủ vườn',{}],
 ['Anh nông dân',{dang:'nam',t1:'phay',t2:'sat',h1:TM[0],h2:TM[0],eye:'diem',eyeC:MM[0],brow:'day',cheek:'khong',ao:'caro',aoA:VM[2],aoB:VM[1],quan:'yem',quA:'#3d5f94',giay:'bot',giC:VM[10],mu:'la',muC:VM[2],cam:'cuoc',da:DA[1]}],
 ['Nàng mèo',{t1:'bang',t2:'hai',h1:TM[6],h2:TM[9],eye:'meo',eyeC:MM[5],mouth:'meo',ao:'hoodie',aoA:VM[1],aoB:VM[9],quan:'vayxep',quA:VM[9],quB:VM[0],tat:'dai',taC:VM[1],giay:'theo',giC:VM[9],mu:'khong',tai:'meo',duoi:'meo',cam:'keo'}],
 ['Thần tượng',{dang:'nam',t1:'giua',t2:'gay',h1:TM[5],h2:TM[8],eye:'sac',eyeC:MM[1],brow:'ngang',mouth:'rang',cheek:'khong',ao:'bongchay',aoA:VM[8],aoB:VM[1],quan:'dai',quA:VM[1],giay:'theo',giC:VM[8],mu:'nghe',muC:VM[1],cam:'khong'}],
 ['Thiếu nữ áo dài',{t1:'giua',t2:'dai',h1:TM[0],h2:TM[0],eye:'hien',eyeC:MM[0],bo:'aodai',boA:VM[0],boB:VM[9],giay:'bup',giC:VM[0],mu:'la',muC:VM[9],cam:'hoa'}],
 ['Hiệp sĩ',{dang:'nam',t1:'cao',t2:'sat',h1:TM[3],h2:TM[3],eye:'sac',eyeC:MM[1],brow:'ram',cheek:'khong',bo:'giap',boA:'#a9b6c6',boB:VM[7],giay:'bot',giC:'#7d8a9b',mu:'khong',lung:'choang',luC:VM[7],cam:'kiem'}],
 ['Phù thuỷ nhí',{t1:'nhon',t2:'xoan',h1:TM[9],h2:TM[9],eye:'sao',eyeC:MM[3],mouth:'rang',bo:'dam',boA:VM[1],boB:VM[8],tat:'dai',taC:VM[8],giay:'bup',giC:VM[1],mu:'phuthuy',muC:VM[1],duoi:'khong',cam:'khong'}],
 ['Cầu thủ',{dang:'nam',t1:'dung',t2:'sat',h1:TM[1],h2:TM[1],eye:'diem',eyeC:MM[0],brow:'ram',mouth:'ha',cheek:'khong',bo:'bongda',boA:VM[2],boB:VM[4],tat:'dai',taC:VM[2],giay:'theo',giC:VM[1],mu:'khong',cam:'khong',da:DA[2]}],
 ['Nữ sinh thuỷ thủ',{t1:'lech',t2:'duoi',h1:TM[2],h2:TM[2],eyeC:MM[1],ao:'thuythu',aoA:VM[0],aoB:VM[7],quan:'vayxep',quA:VM[7],quB:VM[0],tat:'dai',taC:VM[1],giay:'bup',giC:VM[10],mu:'khong',lung:'balo',luC:VM[2],cam:'khong'}],
 ['Quý ông',{dang:'nam',t1:'cao',t2:'sat',h1:TM[0],h2:TM[0],eye:'sac',eyeC:MM[7],brow:'day',cheek:'khong',rau:'ria',bo:'vest',boA:'#3b4358',boB:VM[2],giay:'tay',giC:VM[1],mu:'khong',kinh:'tron',kiC:'#c9973a',cam:'hoa'}],
 ['Công chúa tuyết',{t1:'giua',t2:'dai',h1:TM[5],h2:TM[8],eye:'hien',eyeC:MM[6],bo:'dam',boA:'#bfe3f2',boB:VM[0],giay:'bup',giC:VM[0],mu:'vuong',lung:'canh',cam:'khong'}],
 ['Ngư dân',{dang:'nam',t1:'roi',t2:'gay',h1:TM[1],h2:TM[1],eye:'diem',eyeC:MM[2],brow:'day',mouth:'cuoi',cheek:'khong',rau:'quai',ao:'balo',aoA:VM[0],aoB:VM[7],quan:'tui',quA:'#8c8a5a',giay:'bot',giC:VM[5],mu:'rom',muC:VM[7],cam:'can',da:DA[3]}],
 ['Cáo nhỏ lễ hội',{t1:'lech',t2:'bui',h1:TM[3],h2:TM[3],eye:'cuoi',mouth:'ha',bo:'yukata',boA:VM[3],boB:VM[2],giay:'khong',tat:'ngan',mu:'hoa',muC:VM[2],tai:'khong',duoi:'cao',cam:'bong'}],
 ['Cậu bé thỏ',{dang:'nam',t1:'nhon',t2:'ngan',h1:TM[4],h2:TM[4],eye:'tron',eyeC:MM[4],brow:'cong',mouth:'meo',bo:'gau',boA:VM[0],boB:VM[9],giay:'thu',giC:VM[9],mu:'khong',tai:'tho',cam:'keo'}]];
// Combo: mon là các món bán lẻ được, dang là dáng vẻ thêm khi mặc cả bộ
export const COMBO=[{ten:'Chamber',mon:[['t1','cham'],['cheek','mach'],['kinh','cham'],['ao','cham'],['tayg','cham'],['dh','cham'],['quan','cham'],['giay','cham'],['cam','cham']],
 vo:{dang:'nam',db:'khong',bo:'khong',t2:'sat',h1:'#5a3a28',h2:'#5a3a28',da:'#f3c6a2',eye:'sac',eyeC:MM[0],brow:'day',mouth:'cuoi',rau:'khong',tat:'khong',mu:'khong',tai:'khong',duoi:'khong',lung:'khong'}}];
export const doiDang=(s,d)=>{const n={...s,dang:d},a=d==='nam'?NAM:NU,g=d==='nam'?{t1:'phay',t2:'sat',eye:'diem',brow:'day'}:{t1:'lech',t2:'bob',eye:'tron',brow:'cong'};for(const k in g)if(!a[k].includes(n[k]))n[k]=g[k];if(d==='nu')n.rau='khong';else{if(/^vay/.test(n.quan))n.quan='dai';if(n.bo==='dam')n.bo='vest';if(n.giay==='bup')n.giay='theo'}return n};
/* ---------- Nhìn từ sau lưng ---------- */
// Thân sau của từng món (a màu chính, b màu phụ). Thêm áo, quần, đồ bộ mới thì thêm một dòng ở đây; thiếu thì dùng khối trơn màu chính.
const CO_=(f)=>P('M137 224H183L187 237Q160 246 133 237Z',f,3.5),DAY=(f)=>L('M160 236V302',f,2.5),HONG=f=>P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',f),KHOAC=(f,y=316)=>P(`M133 226Q124 262 119 ${y}Q160 ${y+8} 201 ${y}Q196 262 187 226Z`,f)+L(`M160 270V${y+3}`,sh(f,.3),2.5);
const GILE=f=>P('M136 226Q127 258 124 297Q160 308 196 297Q193 258 184 226Q160 234 136 226Z',f)+P('M130 276Q160 286 190 276L191 284Q160 294 129 284Z',sh(f,-.25),3)+P('M153 279H167V290H153Z','#d9d6cf',2.5);
const SAU={ao:{
 hoodie:(a)=>P(THAN,a)+P('M120 226Q122 262 160 270Q198 262 200 226Z',sh(a,-.14))+L('M136 236Q144 254 160 258Q176 254 184 236',sh(a,-.32),2.5),
 somi:a=>P(THAN,a)+L('M128 250Q160 258 192 250',sh(a,-.25),2.5)+CO_(a),thuythu:(a,b)=>P(THAN,a)+P('M124 225H196L201 264Q160 272 119 264Z',b,4)+L('M126 256Q160 264 194 256','#fff',2.5),
 len:(a,b)=>P(THAN,a)+F('M129.500 252H190.500L192 266H128ZM126.700 280H193.300L194 293H126Z',b)+L(THAN,K,4.5)+CO_(a),vest:a=>P(THAN,a)+DAY(sh(a,-.25))+CO_(sh(a,-.12)),
 balo:(a,b)=>P('M141 228Q134 252 128 256Q126 276 125 300Q160 311 195 300Q194 276 192 256Q186 252 179 228L172 228Q160 240 148 228Z',a)+L('M127 278Q160 288 193 278',b,5),
 bongchay:(a,b)=>P(THAN,a)+sao(160,262,17,b,3.5)+P('M122 290Q160 301 198 290L199 303Q160 314 121 303Z',b,3.5)+CO_(b),
 caro:(a,b)=>P(THAN,a)+vet('M143 230L139 304','M160 230V306','M177 230L181 304','M129 252H191','M127 274H193')(b)+L(THAN,K,4.5)+CO_(a),cham:a=>P(THAN,TR)+GILE(a)+P('M139 223H181L184 234Q160 242 136 234Z',TR,3)},
 quan:{vayxep:1,vayxoe:1,tui:1,yem:(a,b)=>P('M124 288Q160 299 196 288L197 306Q160 314 123 306Z',a)+['M137 229L178 278','M183 229L142 278'].map(d=>L(d,K,11)+L(d,a,5)).join('')+P('M140 270H180L190 290Q160 300 130 290Z',a)+C(147,276,3.5,b,2.5)+C(173,276,3.5,b,2.5),cham:a=>HONG(a)+P('M124 286Q160 297 196 286L196 294Q160 305 124 294Z','#3b2a25',3.5)},
 bo:{aodai:a=>P('M133 226Q128 256 129 284L122 344Q160 356 198 344L191 284Q192 256 187 226Z',a)+L('M129 284L125 318M191 284L195 318',K,3)+DAY(sh(a,-.25))+P('M144 222H176V235Q160 241 144 235Z',a,4),
  yukata:(a,b)=>P('M133 226Q125 280 121 344Q160 354 199 344Q195 280 187 226Z',a)+C(140,326,6,'#fff',0)+C(182,316,5,'#fff',0)+C(158,340,4,'#fff',0)+P('M126 262Q160 272 194 262L196 290Q160 300 124 290Z',b)+P('M160 276Q132 248 122 262Q118 284 128 296Q146 294 160 276ZM160 276Q188 248 198 262Q202 284 192 296Q174 294 160 276Z',sh(b,.15))+P('M151 268H169V286H151Z',b,4)+CO_('#fff'),
  dam:(a,b)=>P('M133 226Q128 258 130 276Q112 306 100 336Q160 358 220 336Q208 306 190 276Q192 258 187 226Z',a)+P('M103 330Q160 350 217 330L221 340Q160 362 99 340Z',b,4)+P('M129 270Q160 280 191 270L192 281Q160 291 128 281Z',b,4)+P('M160 278L132 262V296ZM160 278L188 262V296Z',b,4)+C(160,278,6,b,4)+P('M136 224H184L188 238Q160 250 132 238Z','#fff',4),
  vest:a=>KHOAC(a,308)+P('M140 222H180V232Q160 239 140 232Z','#fff',3)+CO_(a),vest3:a=>KHOAC(a)+P('M140 220H180V231Q160 238 140 231Z','#f4f6ff',3)+P('M135 229Q160 240 185 229L187 240Q160 251 133 240Z',a,3.5),
  bongda:(a,b)=>HONG(b)+P(THAN,a)+guong(`<text x="160" y="286" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="700" font-size="44" fill="${b}" stroke="${K}" stroke-width="5" paint-order="stroke">10</text>`)+CO_(b),
  gau:a=>P('M133 226Q118 262 120 306Q160 322 200 306Q202 262 187 226Z',a)+C(160,292,13,a),giap:(a,b)=>P(THAN,a)+DAY(sh(a,-.25))+P('M126 284Q160 295 194 284L204 318L182 310L160 324L138 310L116 318Z',b),
  gile:(a,b)=>HONG('#35438f')+P(THAN,b)+P('M124 288Q160 299 196 288L196 299Q160 310 124 299Z','#fbfaf5',3)+P('M136 226Q127 254 124 285Q160 296 196 285Q193 254 184 226Q160 234 136 226Z',a)+P('M131 262Q160 272 189 262L190 270Q160 280 130 270Z',sh(a,.18),3)+CO_(b)}};
const giaySau=(k,a)=>k==='khong'?'':k==='bot'?GIAY.bot[1](a):P('M123 375Q119 354 135 350H156Q161 358 160 375Q141 381 123 375Z',a)+(k==='theo'?P('M122 368H161V376Q140 380 122 376Z','#fff',4):L('M124 372H159',sh(a,-.4),3.5))+(k==='thu'?E(130,350,4.5,10,a,3.5)+E(144,348,4.5,10,a,3.5):k==='cham'?P('M125 357H160V363H124Z',sh(a,-.25),2.5):'');
/** Nhân vật nhìn từ sau. Lật ngang cả hình để tay cầm đồ, đồng hồ nằm đúng bên; đồ cầm ở trước người nên vẽ trước rồi thân che lên. */
function veSau(s){
 const id='nvs'+(++gid),hd=sh(s.h1,-.32),h=s.h1===s.h2?s.h1:`url(#${id})`,nam=s.dang==='nam',N=(x,k)=>nam?`<g transform="translate(${160-160*k} 0) scale(${k} 1)">${x}</g>`:x,D=x=>nam?`<g transform="translate(9.6 13.7) scale(.94)">${x}</g>`:x;
 const bo=s.bo!=='khong',L1=bo?[[SAU.bo[s.bo],BO[s.bo][1](s.boA,s.boB),s.boA,s.boB]]:[[SAU.ao[s.ao],AO[s.ao][1](s.aoA,s.aoB),s.aoA,s.aoB],[SAU.quan[s.quan]||1,QUAN[s.quan][1](s.quA,s.quB),s.quA,s.quB]];
 const than=L1.map(([f,m,a,b])=>f===1?m.than:f?f(a,b):P(THAN,a)).join(''),g=k=>L1.map(x=>x[1][k]||'').join('');
 const ch=P('M131 292L131 356Q131 372 143 372Q157 372 157 356L160 292Z',s.da)+TAT[s.tat][1](s.taC)+g('ch')+giaySau(s.giay,s.giC);
 const tay=(k,them)=>`<g class="tho"><g${nam?' transform="translate(-7 0)"':''}><g class="tay ${k}">${P('M137 229Q113 238 102 278Q100 296 112 297Q123 297 126 284L141 254Z',s.da)}${g('tay')}${TAYG[s.tayg][1]()}${k==='b'?DH[s.dh][1]():''}${them}</g></g></g>`;
 const dai=['bob','dai','xoan','gay'].includes(s.t2),vien='M72 150Q56 54 160 54Q264 54 248 150Q248 206 216 216Q160 226 104 216Q72 206 72 150Z';
 const toc=s.t1==='cham'?F('M75 140Q76 208 106 218Q160 228 214 218Q244 208 245 140Z',s.h1,.5)+L('M74 150Q76 208 106 218Q160 228 214 218Q244 208 246 150')+P('M76 146Q72 66 130 48Q160 36 200 46Q250 62 244 146Q202 164 160 164Q118 164 76 146Z',h)+vet('M160 48Q152 104 158 158','M118 62Q102 104 110 150','M202 58Q216 104 210 150')(hd)
  :P(vien,h)+(dai?F('M80 150H240V228Q160 236 80 228Z',h):'')+vet(`M160 62Q151 130 158 ${dai?232:208}`,`M112 76Q92 130 104 ${dai?228:202}`,`M208 76Q228 130 216 ${dai?228:202}`)(hd);
 const dau=s.db==='khong'?['sat','gay','cot'].includes(s.t2)&&s.tai==='khong'?doi(E(74,170,11,15,s.da,4.5)):'':'';
 const tai=TAI[s.tai][1](s.db==='khong'?s.h1:'#fffdf8',s.db==='khong'?hd:s.butC).replaceAll('#ffb3bf',s.db==='khong'?hd:'#fffdf8');
 return (h!==s.h1?`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="290"><stop offset=".1" stop-color="${s.h1}"/><stop offset=".9" stop-color="${s.h2}"/></linearGradient></defs>`:'')+
 guong(`<g class="nguoi">${tay(s.cam==='cham'?'sung':'',s.cam==='khong'?'':CAM[s.cam][1]()+C(112,287,9,s.tayg==='cham'?'#80543a':s.da,4))}
 ${N(`<g class="ch">${ch}</g>${guong(`<g class="ch b">${ch}</g>`)}`,1.07)}${N(`<g class="tho">${P(THAN,s.da)}${than}</g>`,1.13)}${guong(tay('b',''))}
 <g class="duoi">${DUOI[s.duoi][1](s.h1,hd)}</g>${LUNG[s.lung][1](s.luC,true)}
 ${D(`<g class="dau">${dau}${s.db==='khong'?P(MAT[s.mat][1],s.da)+tai+(s.t1==='mot'||s.t1==='giua'?'':TOC1[s.t1][1](h,hd))+TOC2[s.t2][1](h,hd)+toc:tai+DB[s.db][1](s.butC,true)}${MU[s.mu][1](s.muC,true)}</g>`)}</g>`)}
let gid=0;
/** Hình SVG của nhân vật (khung 320 x 390, chân ở x 160, y 376). truoc: tay phải nằm trước mặt; sau: nhìn từ sau lưng. */
export function ve(s,truoc,sau){
 if(sau)return veSau(s);
 const id='nvg'+(++gid),hd=sh(s.h1,-.32),h=s.h1===s.h2?s.h1:`url(#${id})`,ear=s.h1,bo=BO[s.bo][1];
 const m=bo?[bo(s.boA,s.boB)]:[AO[s.ao][1](s.aoA,s.aoB),QUAN[s.quan][1](s.quA,s.quB)],g=k=>m.map(x=>x[k]||'').join('');
 const dal=P('M131 292L131 356Q131 372 143 372Q157 372 157 356L160 292Z',s.da),tay=P('M137 229Q113 238 102 278Q100 296 112 297Q123 297 126 284L141 254Z',s.da);
 const ch=dal+TAT[s.tat][1](s.taC)+g('ch')+GIAY[s.giay][1](s.giC);
 const tren=k=>`<g${s.dang==='nam'?' transform="translate(-7 0)"':''} class="dich"><g class="tay ${k}">${tay}${g('tay')}${TAYG[s.tayg][1]()}${k==='b'?DH[s.dh][1]():''}`;
 const nam=s.dang==='nam',N=(x,k)=>nam?`<g transform="translate(${160-160*k} 0) scale(${k} 1)">${x}</g>`:x,D=x=>nam?`<g transform="translate(9.6 13.7) scale(.94)">${x}</g>`:x;
 const tai=['sat','gay','cot'].includes(s.t2)&&s.tai==='khong'?doi(E(74,170,11,15,s.da,4.5)+L('M70 164q8 4 4 12',sh(s.da,-.3),2.5)):'';
 const tp=guong(`<g class="tho">${tren('b')}</g></g></g>`);
 const lung=`<g class="tho">${LUNG[s.lung][1](s.luC)}</g>`,toc=s.db==='khong'?D(`<g class="dau">${TOC2[s.t2][1](h,hd)}</g>`):'';
 const giayDai=s.lung==='balo'?L('M140 230Q134 252 138 276M180 230Q186 252 182 276',K,11)+L('M140 230Q134 252 138 276M180 230Q186 252 182 276',s.luC,5):'';
 return (h!==s.h1?`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="290"><stop offset=".1" stop-color="${s.h1}"/><stop offset=".9" stop-color="${s.h2}"/></linearGradient></defs>`:'')+
 `<g class="nguoi"><g class="duoi">${DUOI[s.duoi][1](ear,hd)}</g>${lung+toc}
 ${N(`<g class="ch">${ch}</g>${guong(`<g class="ch b">${ch}</g>`)}`,1.07)}
 ${N(`<g class="tho">${P(THAN,s.da)}${g('than')}${giayDai}</g>`,1.13)}<g class="tho">${tren(s.cam==='cham'?'sung':'')}${s.cam==='khong'?'':CAM[s.cam][1]()+C(112,287,9,s.tayg==='cham'?'#80543a':s.da,4)}</g></g></g>${truoc?'':tp}
 ${D(`<g class="dau">${s.db==='khong'?`${tai}${P(MAT[s.mat][1],s.da)}<g class="mt">${CHEEK[s.cheek][1]()}<g class="mat">${EYE[s.eye][1](s.eyeC).replaceAll('SKIN',s.da)}</g>${RAU[s.rau][1](hd)}${MOUTH[s.mouth][1]()}</g>${TAI[s.tai][1](ear,hd)}${TOC1[s.t1][1](h,hd)}<g class="mt">${s.t1==='mot'?`<svg x="160" y="100" width="120" height="60" viewBox="160 100 120 60">${BROW[s.brow][1](hd)}</svg>`:BROW[s.brow][1](hd)}</g>`:TAI[s.tai][1]('#fffdf8',s.butC)+DB[s.db][1](s.butC)}<g class="mt">${KINH[s.kinh][1](s.kiC)}</g>${MU[s.mu][1](s.muC)}</g>`)}${truoc?tp:''}</g>`}


export const GIA={'db:vetay':800,'bo:gile':1500,'bo:vest3':3000},MATK=['mat','eye','brow','mouth','cheek','rau','t1','t2'];
export const KHO=Object.fromEntries(TAB.flatMap(t=>t[1].map(x=>[x[0],x[2]])));
export const tenMon=g=>{const[k,v]=g.split(':');return KHO[k][v][0]},laCombo=g=>COMBO.find(c=>c.mon.some(m=>m.join(':')===g));
/** Bỏ mọi món thuộc combo ra khỏi bộ đồ. Combo chỉ tài khoản Admin được mặc (người dùng yêu cầu 26/12/2026). */
export const boCombo=s=>{const n={...s};for(const c of COMBO)for(const[k,v]of c.mon)if(n[k]===v)n[k]=k==='t1'?(n.dang==='nam'?'phay':'lech'):'khong'in KHO[k]?'khong':GOC[k];return n};
export const mocCombo=(s,c)=>{let n={...s,...c.vo};for(const[k,v]of c.mon)n={...n,[k]:v,...(KHO[k][v][2]||{})};return n};
/** Đổi một món: kéo theo màu gốc của món đó, cởi đồ nguyên bộ hoặc mặt đặc biệt khi cần. */
export const datMon=(s,k,v)=>{const kh=KHO[k],n={...s,[k]:v,...(kh[v]?.[2]||Object.fromEntries(Object.keys(kh[s[k]]?.[2]||{}).map(c=>[c,GOC[c]])))};if(k==='ao'||k==='quan')n.bo='khong';if(MATK.includes(k))n.db='khong';return n};
/** Lọc một bộ đã lưu: bỏ món, màu không còn trong kho. */
export const doc=x=>{const o={...GOC};for(const[,ns]of TAB)for(const[k,,kh,,ms]of ns){if(x&&Object.hasOwn(kh,x[k]))o[k]=x[k];for(const[c]of ms||[])if(/^#[0-9a-f]{6}$/i.test(x?.[c]))o[c]=x[c]}return o};
