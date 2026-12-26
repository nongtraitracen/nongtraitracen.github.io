// MỒI CÂU (26/12/2026): 4 loại, bán ở Bác Vảy, mỗi ngày số lượng mỗi khác. Lưu ở S.ca.moi, xem ngu-nhan.js.
// hut nhân thêm vào may mắn, chỉ đổi bậc cá, không đổi cỡ và biến dị (tiLe trong ca.js). kho: [ít, nhiều] số bán mỗi ngày.
import {seeded} from './ca.js?v=1226154955';
export const MOI=[
 {n:'Giun đất',gia:2,hut:1.4,kho:[24,40],mo:'Ngày nào cũng có. Cá nào cũng nể.',hiem:'Ngày nào cũng bán'},
 {n:'Tôm tươi',gia:5,hut:2,kho:[10,20],mo:'Còn búng tanh tách. Hôm nào bác quên đi chợ thì hết.',hiem:'Lâu lâu nghỉ bán một hôm'},
 {n:'Mực thơm',gia:10,hut:3.2,kho:[4,10],mo:'Nướng sơ một lượt, cá sâu cũng phải ngoi lên.',hiem:'Thi thoảng mới bán'},
 {n:'Sứa phát sáng',gia:25,hut:6,kho:[2,5],mo:'Sáng như đèn lồng. Cá hiếm thấy là lại gần.',hiem:'Rất lâu mới bán một hôm'}];
/** Trong mỗi vòng n ngày chọn đúng một ngày, để vừa bất ngờ vừa không bao giờ phải chờ quá lâu. */
const ngayCua=(day,n,k)=>{const d=Math.max(0,Math.floor(day)-1);return d%n===Math.floor(seeded(Math.floor(d/n)*97+k)()*n)};
/** Số mồi bác bày ra trong ngày: [giun, tôm, mực, sứa], 0 là hôm đó không bán. Cùng ngày thì ra giống nhau, tải lại trang không đổi. */
export function hangMoi(day){const co=[true,!ngayCua(day,4,11),ngayCua(day,3,23),ngayCua(day,8,41)];
 return MOI.map((o,i)=>co[i]?o.kho[0]+Math.floor(seeded(day*31+i*7+5)()*(o.kho[1]-o.kho[0]+1)):0)}
const H=[
 '<path d="M9 33c1-9 9-8 11-2s9 7 10-1-6-8-4-15 10-7 13-1" fill="none" stroke="#7c3240" stroke-width="10" stroke-linecap="round"/><path d="M9 33c1-9 9-8 11-2s9 7 10-1-6-8-4-15 10-7 13-1" fill="none" stroke="#ee8f93" stroke-width="6" stroke-linecap="round"/><path d="M15.500 28.500l3-2M23 35l1-3.500M27 22l3.500-1M31 11.500l2 3" stroke="#c65f69" stroke-width="2" stroke-linecap="round"/><circle cx="38" cy="13" r="1.500" fill="#3b1820"/>',
 '<path d="M36 12C24 6 9 13 9 26c0 8 7 13 14 12l4 5 1-6 6 2-3-6c-9 1-13-2-13-7 0-6 8-8 14-6 5 1 7-5 4-8z" fill="#ff9a70" stroke="#a8432a" stroke-width="2.600" stroke-linejoin="round"/><path d="M26 10l-2 9M17 13l4 8M11 21l8 4M11 31l8-3" stroke="#d9643f" stroke-width="2.200" stroke-linecap="round"/><path d="M37 13c4-4 6-5 8-5M37 15c4-1 6 0 8 2M26 22l-1 6M31 22v5" fill="none" stroke="#a8432a" stroke-width="2" stroke-linecap="round"/><circle cx="33" cy="14.500" r="2" fill="#2b1520"/>',
 '<path d="M17 27l-4 13M21 28l-2 15M27 28l2 15M31 27l4 13M24 28v14" stroke="#8a4a6e" stroke-width="5" stroke-linecap="round"/><path d="M17 27l-4 13M21 28l-2 15M27 28l2 15M31 27l4 13M24 28v14" stroke="#f3b6cf" stroke-width="2.200" stroke-linecap="round"/><path d="M24 4c6 5 9 9 14 12l-5 3v9c-4 4-14 4-18 0v-9l-5-3c5-3 8-7 14-12z" fill="#f7c3d8" stroke="#8a4a6e" stroke-width="2.600" stroke-linejoin="round"/><path d="M19 13l9 3M19 18l10 3" stroke="#b8683e" stroke-width="2.200" stroke-linecap="round"/><circle cx="20" cy="25" r="2" fill="#2b1520"/><circle cx="28" cy="25" r="2" fill="#2b1520"/>',
 '<circle cx="24" cy="21" r="20" fill="#7ff0ff" opacity=".28"/><circle cx="24" cy="20" r="15" fill="#a9f6ff" opacity=".4"/><path d="M14 25c-1 6 3 7 1 13M20 26c-1 7 3 9 1 16M28 26c1 7-3 9-1 16M34 25c1 6-3 7-1 13" fill="none" stroke="#5b6fd6" stroke-width="3" stroke-linecap="round"/><path d="M9 25C8 13 15 7 24 7s16 6 15 18c-3 3-5 0-7.500 0s-4 3-7.500 3-5-3-7.500-3-4.500 3-7.500 0z" fill="#c9b8ff" stroke="#4a4fb0" stroke-width="2.600" stroke-linejoin="round"/><path d="M15 17c1-4 4-6 8-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="1.800" fill="#2a2560"/><circle cx="28" cy="20" r="1.800" fill="#2a2560"/>'];
const KO='<circle cx="24" cy="24" r="16" fill="none" stroke="#8ba08f" stroke-width="4"/><path d="M13 35L35 13" stroke="#8ba08f" stroke-width="4" stroke-linecap="round"/>';
/** Hình mồi. i nhỏ hơn 0 là không mồi. */
export const hinhMoi=i=>`<svg viewBox="0 0 48 48" aria-hidden="true">${H[i]||KO}</svg>`;
