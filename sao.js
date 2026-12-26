// SAO CỦA CHIBI: bé Thần thoại, Bí ẩn, Độc nhất nâng từ 1 tới 5 sao bằng bản trùng, ở phòng thí nghiệm. Lưu ở S.sao {id: số sao}. Tách khỏi cấp thân thiết.
/** Số bản trùng để lên 2, 3, 4, 5 sao. Bậc không có ở đây thì không nâng sao, bản trùng chỉ để ghép. */
export const NEED={mythic:[1,1,2,2],secret:[1,1,1,1],chibi:[1,1,1,1]};
export const MAXSAO=5;
/** Thưởng từng mốc, để hiện trong bảng. Số thật nằm ở thuong(). */
export const THUONG=['','','Đi lại và làm việc nhanh hơn 5%, có sao trên thẻ','Thẻ nội tại chính mạnh hơn 30%, khung thẻ mới','Nhanh hơn 10%, lâu mệt hơn 12%, lấp lánh dưới chân','Thêm thẻ nội tại Vì sao sáng, có hào quang và danh hiệu'];
let nguon=()=>null;
/** game.js cho biết đọc bản lưu ở đâu. */
export const noiSao=f=>{nguon=f};
export const sao=id=>Math.min(MAXSAO,nguon()?.sao?.[id]||1);
/** Số nhân thêm vào nội tại. o: số của nông trại (nha=false) hoặc nhà hàng (nha=true). */
export function thuong(o,n,nha){if(n<2)return o;const v=n>=4?1.1:1.05,nh=(k,x)=>o[k]=(o[k]??1)*x;if(nha)nh('move',v);else{nh('work',v);nh('walk',v)}if(n>=4)nh('tire',.88);if(n>=5){if(nha){nh('tip',1.1);nh('serve',1.05)}else{nh('pay',1.1);nh('moodUp',1.15)}}return o}
export const THE5=['Vì sao sáng','Đi tới đâu sáng tới đó.','Rơi nhiều xu hơn 10%, mau vui hơn 15%','Khách cho thêm 10% xu, bưng món nhanh hơn 5%'];
export const saoHtml=(n,m=MAXSAO)=>`<span class="sao" aria-label="${n} trên ${m} sao">${'★'.repeat(n)}<i>${'★'.repeat(m-n)}</i></span>`;
