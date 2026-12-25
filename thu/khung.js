// KHUNG XOAY TRÊN ARTIFACT: trang web dùng xoay.html, còn artifact không chuyển trang được nên dựng khung ngay tại chỗ.
// Khung là một iframe trống cùng nguồn, chép lại đúng trang này rồi chạy game trong đó; xoay cả khung bằng CSS. Game ngoài khung phải dừng trước khi gọi vaoKhung.
const OURS=/^(?:sprites|pets|gacha\/gsap\.min|game)\.js(?:\?|$)/;
/** Bản chép trang lúc chưa ai đụng vào. Bỏ các script do nơi khác chèn thêm, khung tự nhận window.claude của trang ngoài. */
const SRC=(()=>{const d=document.documentElement.cloneNode(true);for(const s of d.querySelectorAll('script'))if(!OURS.test(s.getAttribute('src')||''))s.remove();return'<!DOCTYPE html>'+d.outerHTML})();
const TXT='input:not([type=radio],[type=range],[type=checkbox],[type=file]),textarea';
export function vaoKhung(m){
 let mode=m,up=false,free=0;const f=document.createElement('iframe'),s=f.style;f.title=document.title;f.allow='autoplay; encrypted-media; clipboard-write; fullscreen';
 s.cssText='position:fixed;left:0;top:0;border:0;transform-origin:0 0;background:#8fd3f0;z-index:9';
 const lay=()=>{const w=innerWidth,h=innerHeight,wide=w>h,turn=up?false:mode==='ngang'?!wide:wide;s.width=(turn?h:w)+'px';s.height=(turn?w:h)+'px';s.transform=!turn?'none':mode==='ngang'?`translate(${w}px,0) rotate(90deg)`:`translate(0,${h}px) rotate(-90deg)`};
 // đang gõ chữ thì khung đứng theo máy, vì bàn phím không xoay theo khung
 const typing=()=>{try{const d=f.contentDocument;return!!d&&(!!d.activeElement?.matches(TXT)||!!d.querySelector('#who[open]')?.querySelector(TXT))}catch{return false}};
 setInterval(()=>{if(typing()){free=0;if(!up){up=true;lay()}}else if(up&&++free>2){up=false;lay()}},150);
 window.xoayMan=n=>{mode=n;lay()};addEventListener('resize',lay);addEventListener('orientationchange',()=>setTimeout(lay,250));
 document.body.replaceChildren(f);document.body.className='';document.body.style.background='#1c5a34';lay();
 const w=f.contentWindow;w.claude=window.claude;const d=w.document;d.open();d.write(SRC);d.close();f.focus()}
/** Trang có dựng được khung cùng nguồn không. */
export const duocKhung=()=>{try{const f=document.createElement('iframe');f.style.display='none';document.body.append(f);const ok=!!f.contentWindow.document;f.contentWindow.localStorage;f.remove();return ok}catch{return false}};
