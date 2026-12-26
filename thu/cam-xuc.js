// CẢM XÚC CỦA CÁC BÉ. p.s.mo: độ vui 0..100 (được lưu) | p.an: còn giận bao nhiêu giây | p.fe: cảm xúc đang có | p.feT: còn hiện trên đầu mấy giây.
// Độ vui trôi dần theo chỉ số, nhanh chậm tuỳ nội tại; được chăm thì nhảy lên ngay.
import {farmOf} from './noi-tai.js?v=1226154955';
const f=(bg,d,ink='#5a3a00')=>`<circle cx="16" cy="16" r="13" fill="${bg}"/><g fill="none" stroke="${ink}" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
export const FACES={
 f_ngo:f('#ffd98a','<path d="M8.500 9.500l3.500-1.500M23.500 9.500l-3.500-1.500"/><circle cx="11" cy="14" r="2.600" fill="#fff"/><circle cx="21" cy="14" r="2.600" fill="#fff"/><ellipse cx="16" cy="22.500" rx="3" ry="3.800" fill="#b3404a" stroke="none"/>'),
 f_hao:f('#ffd23c','<path d="M8.500 13.500q2.500-4 5 0M18.500 13.500q2.500-4 5 0"/><path d="M9.500 18h13q-1 7-6.500 7t-6.500-7z" fill="#b3404a" stroke="none"/>')+'<path d="M27 2l1.300 3.200L31.500 6.500 28.300 7.800 27 11l-1.300-3.200L22.500 6.500l3.200-1.300z" fill="#ff7aa8"/>',
 f_vui:f('#ffe07a','<path d="M11 12.500v2M21 12.500v2M10.500 19q5.500 5 11 0"/>'),
 f_thuong:f('#dfe8d3','<path d="M11 13v2M21 13v2M12 20.500h8"/>','#3f5a48'),
 f_buon:f('#a9cdf0','<path d="M11 14v2M21 14v2M11 22.500q5-4 10 0M8.500 11l3-1.500M23.500 11l-3-1.500"/>','#23456a')+'<path d="M23.500 17q3 4 3 5.500a3 3 0 0 1-6 0q0-1.500 3-5.500z" fill="#4a9fe0"/>',
 f_gian:f('#f58a7a','<path d="M8.500 10.500l5 2.500M23.500 10.500l-5 2.500M11.500 15v1.500M20.500 15v1.500M11.500 22q4.500-3.500 9 0"/>','#6a1a1a'),
 f_met:f('#c3c3e6','<path d="M8.500 14.500h5M18.500 14.500h5M13 21.500q3-2 6 0"/>','#3a3a6a')+'<path d="M23 3h5l-5 5.500h5" fill="none" stroke="#6a63c9" stroke-width="2" stroke-linejoin="round"/>'};
export const FEEL={hao:{n:'Hào hứng',v:1.12,pay:1.25},vui:{n:'Vui vẻ',v:1.04,pay:1.1},thuong:{n:'Bình thường',v:1,pay:1},buon:{n:'Buồn',v:.9,pay:.8},gian:{n:'Giận dỗi',v:.96,pay:.8},met:{n:'Mệt',v:.84,pay:.95}};
const SAY={hao:['Hôm nay tuyệt ghê!','Vui quá đi thôi!'],buon:['Hơi buồn một chút...','Không ai chơi với mình...'],gian:['Hứ!','Mình đang giận đó.'],met:['Buồn ngủ quá...','Cho mình nghỉ chút.']};
const cl=v=>Math.max(0,Math.min(100,v));
export const feelOf=p=>{const s=p.s.s,m=p.s.mo??60;return s[3]<22?'met':p.an>0?'gian':m>=82?'hao':m>=58?'vui':m>=34?'thuong':'buon'};
export function cheer(p,n){const k=farmOf(p.id);p.s.mo=cl((p.s.mo??60)+n*(n>0?1:k.moodDn??1));if(n>0&&p.an>0)p.an-=n*2}
export const annoy=(p,t)=>{p.an=Math.max(p.an||0,t)};
/** Một nhịp. show(p,câu) để bé nói một câu hợp cảm xúc. */
export function feelTick(p,dt,show){const s=p.s.s,k=farmOf(p.id),avg=(s[0]+s[1]+s[2]*1.6+s[3])/4.6,min=Math.min(...s),goal=cl(avg*1.02+4-(min<25?24:min<40?8:0)),m=p.s.mo??=60;
 p.s.mo=cl(m+(goal-m)*(1-Math.exp(-dt*.016*(goal>m?k.moodUp??1:k.moodDn??1))));if(p.an>0)p.an-=dt;
 const fe=feelOf(p);if(p.fe===undefined){p.fe=fe;p.feN=8+Math.random()*20;return}
 if(fe!==p.fe){p.fe=fe;p.feT=4;p.feN=20+Math.random()*20;return}
 if(p.feT>0)p.feT-=dt;else if((p.feN-=dt)<0){p.feN=24+Math.random()*26;if(fe!=='thuong'){p.feT=3.2;if(SAY[fe]&&Math.random()<.3)show(p,SAY[fe][Math.random()*2|0])}}}
