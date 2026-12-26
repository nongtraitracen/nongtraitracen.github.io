// CASINO, đồ dùng chung cho mọi trò: bộ bài, hình lá bài, số, vẽ. Trò mới xem casino-vp.js làm mẫu.
export const R_=(n,R=Math.random)=>Math.floor(R()*n);
// Bài: 0..51, c%13 là 0=A..12=K, c/13|0 là chất
export const boBai=R=>{const L=[...Array(52).keys()];for(let i=51;i;i--){const j=R_(i+1,R);[L[i],L[j]]=[L[j],L[i]]}return L};
export const dem_=L=>{const n={};for(const c of L)n[c%13]=(n[c%13]||0)+1;return n},sanh_=L=>{const r=[...new Set(L.map(c=>c%13))].sort((a,b)=>a-b);if(r.length<L.length)return 0;const k=r.length;return r[k-1]-r[0]===k-1?r[k-1]+1:r[0]===0&&r[1]===14-k&&r[k-1]===12?14:0},thung_=L=>L.every(c=>(c/13|0)===(L[0]/13|0));
export const TAU=6.2832,ell=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
export const SO=n=>n.toLocaleString('vi-VN'),QUAN=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],CHAT=['♠','♥','♣','♦'],TENC=['bích','cơ','chuồn','rô'];
export const la=(c,i=0,moi)=>c<0?`<i class="cs-la up${moi?' moi':''}" style="--i:${i}" aria-label="Lá úp"></i>`:`<i class="cs-la${(c/13|0)%2?' r':''}${moi?' moi':''}" style="--i:${i}" role="img" aria-label="${QUAN[c%13]} ${TENC[c/13|0]}"><b>${QUAN[c%13]}</b><u>${CHAT[c/13|0]}</u></i>`;
