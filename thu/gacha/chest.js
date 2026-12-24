// Lớp 1: hoạt cảnh mở rương trước khi thẻ chạy: rương hiện ra, rung theo tiếng vặn chìa, chốt khóa rơi,
// rương lắc mạnh dần, nắp hé ra ánh sáng, rồi NỔ tung thành vòng quay thẻ.
// Các mốc thời gian khớp với tiếng playOpen() trong sound.js (0,24 / 0,34 / 0,48 / 0,66 / 1,18 giây).

import { h } from './dom.js?v=1224093936';
import { confetti } from './effects.js?v=1224093936';

/** Rương vẽ bằng CSS, màu theo hòm (teal / blue / gold). */
export function chestEl(theme = 'gold', big = true) {
  return h('div', { class: `chest-stage${big ? ' big' : ''}`, 'aria-hidden': 'true' },
    h('div', { class: 'chest-glow' }),
    h('div', { class: `chest theme-${theme}` },
      h('div', { class: 'chest-light' }),
      h('div', { class: 'chest-lid' }),
      h('div', { class: 'chest-body' }),
      h('div', { class: 'chest-lock' }, h('span', {})),
    ),
    h('div', { class: 'chest-flash' }),
  );
}

/** Chạy hoạt cảnh. Trả về Promise xong khi rương đã nổ (khoảng 1,6 giây). */
export function playChest(stageEl) {
  const gsap = globalThis.gsap;
  const chest = stageEl.querySelector('.chest');
  const lid = stageEl.querySelector('.chest-lid');
  const lock = stageEl.querySelector('.chest-lock');
  const light = stageEl.querySelector('.chest-light');
  const glow = stageEl.querySelector('.chest-glow');
  const flash = stageEl.querySelector('.chest-flash');

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: resolve });
    // Rương bật ra
    tl.fromTo(chest, { scale: 0.4, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.22, ease: 'back.out(2.2)' }, 0);
    // Vặn chìa hai lần: giật nhẹ
    for (const at of [0.24, 0.34]) {
      tl.to(chest, { rotation: -5, duration: 0.035 }, at)
        .to(chest, { rotation: 4, duration: 0.045 }, at + 0.035)
        .to(chest, { rotation: 0, duration: 0.05 }, at + 0.08);
    }
    // Chốt khóa bật ra: rương dằn xuống, ổ khóa rơi
    tl.to(chest, { y: 7, duration: 0.05 }, 0.48)
      .to(chest, { y: 0, duration: 0.18, ease: 'bounce.out' }, 0.53)
      .to(lock, { y: 40, rotation: 35, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0.48);
    // Lắc mạnh dần, rương phồng lên, quầng sáng lớn dần
    for (let i = 0; i < 15; i++) {
      const amp = 1 + i * 0.45;
      tl.to(chest, { x: (i % 2 ? amp : -amp) * 1.6, rotation: (i % 2 ? -1 : 1) * amp * 0.9, duration: 0.04, ease: 'none' }, 0.56 + i * 0.04);
    }
    tl.to(chest, { scale: 1.14, duration: 0.6, ease: 'power1.in' }, 0.56)
      .fromTo(glow, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.3, duration: 0.62, ease: 'power1.in' }, 0.56);
    // Nắp hé ra, ánh sáng lọt qua khe
    tl.to(lid, { rotation: -9, y: -7, duration: 0.45, ease: 'power1.inOut' }, 0.66)
      .fromTo(light, { opacity: 0, scaleX: 0.3 }, { opacity: 1, scaleX: 1, duration: 0.45 }, 0.66);
    // NỔ: nắp bay lên, chớp sáng trắng, pháo giấy, rương phình to rồi tan
    tl.call(() => {
      const r = chest.getBoundingClientRect();
      confetti({ count: 70, origin: { x: r.left + r.width / 2, y: r.top + r.height / 3 }, power: 0.9 });
    }, null, 1.18)
      .to(lid, { y: -160, rotation: -50, opacity: 0, duration: 0.4, ease: 'power2.out' }, 1.18)
      .fromTo(flash, { scale: 0.2, opacity: 1 }, { scale: 7, opacity: 0, duration: 0.45, ease: 'power2.out' }, 1.18)
      .to(chest, { x: 0, rotation: 0, scale: 1.45, opacity: 0, duration: 0.3, ease: 'power2.in' }, 1.22)
      .to(glow, { scale: 2.2, opacity: 0, duration: 0.4, ease: 'power2.out' }, 1.18)
      .to({}, { duration: 0.05 }, 1.55); // nghỉ một chút trước khi vòng quay hiện ra
  });
}

/** Vòng quay hiện ra sau tiếng nổ: phóng từ nhỏ ra. */
export function popIn(el) {
  globalThis.gsap.fromTo(el, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(1.8)' });
}

/**
 * Trúng ô "???": ô đó nhảy ra phía trước, giật theo 3 tiếng còi (0 / 0,22 / 0,44 giây), rung lắc mạnh dần
 * theo tiếng "vút" (0,66 tới 1,16 giây), rồi NỔ tung đúng lúc tiếng nổ (1,18 giây). Khớp với playSecretStart().
 * Ô gốc nằm trong dải quay (bị cắt khung), nên làm một bản sao nổi lên trên để lắc cho thoải mái.
 * Trả về Promise xong khi đã nổ (khoảng 1,5 giây).
 */
/** Bản sao nổi của một ô trong dải quay (ô gốc bị khung cắt nên không lắc to được), kèm lớp chớp sáng. */
function floatClone(cardEl, frameEl) {
  const dialog = frameEl.closest('dialog');
  const host = dialog ?? document.body;
  const r = cardEl.getBoundingClientRect();
  const clone = cardEl.cloneNode(true);
  clone.classList.add('secret-hit');
  // Trong khung phóng to (dialog), vị trí tính theo khung; ngoài trang thì tính theo màn hình.
  let left = r.left;
  let top = r.top;
  if (dialog) {
    const d = dialog.getBoundingClientRect();
    left = r.left - d.left - dialog.clientLeft + dialog.scrollLeft;
    top = r.top - d.top - dialog.clientTop + dialog.scrollTop;
  }
  Object.assign(clone.style, { position: dialog ? 'absolute' : 'fixed', left: `${left}px`, top: `${top}px`, width: `${r.width}px`, height: `${r.height}px`, margin: '0', zIndex: '5' });
  const flash = h('div', { class: 'secret-flash', 'aria-hidden': 'true' });
  host.append(clone, flash);
  cardEl.style.visibility = 'hidden';
  return { clone, flash, cleanup: () => { clone.remove(); flash.remove(); cardEl.style.visibility = ''; } };
}

/** Cú nổ cuối: phình to rồi tan, chớp sáng, pháo giấy, khung mờ hẳn. */
function burst(tl, { clone, flash }, frameEl, at) {
  tl.call(() => {
    const c = clone.getBoundingClientRect();
    confetti({ count: 90, origin: { x: c.left + c.width / 2, y: c.top + c.height / 2 }, power: 1.1 });
  }, null, at)
    .to(clone, { scale: 2.2, opacity: 0, x: 0, rotation: 0, duration: 0.3, ease: 'power2.out' }, at)
    .fromTo(flash, { opacity: 0.9 }, { opacity: 0, duration: 0.35, ease: 'power2.out' }, at)
    .to(frameEl, { x: 0, opacity: 0, duration: 0.25 }, at);
}

export function playSecretHit(cardEl, frameEl) {
  const gsap = globalThis.gsap;
  const fx = floatClone(cardEl, frameEl);
  const { clone, flash } = fx;

  return new Promise((resolve) => {
    const done = () => { fx.cleanup(); resolve(); };
    const tl = gsap.timeline({ onComplete: done });
    // Dải quay mờ đi, ô ??? nổi lên.
    tl.to(frameEl, { opacity: 0.35, duration: 0.2 }, 0);
    // Ba tiếng còi: mỗi tiếng giật một cái, lóe sáng vàng.
    [0, 0.22, 0.44].forEach((at, i) => {
      const side = i % 2 ? -1 : 1;
      tl.to(clone, { scale: 1.16 + i * 0.05, rotation: 7 * side, duration: 0.06, ease: 'power2.out' }, at)
        .to(clone, { scale: 1.06 + i * 0.04, rotation: 0, duration: 0.14, ease: 'power2.in' }, at + 0.06)
        .fromTo(flash, { opacity: 0.35 }, { opacity: 0, duration: 0.2 }, at);
    });
    // Tiếng "vút": rung lắc mạnh dần, phồng to, sáng rực; cả khung rung theo.
    for (let i = 0; i < 12; i++) {
      const amp = 2 + i * 1.1;
      const at = 0.66 + i * 0.042;
      tl.to(clone, { x: (i % 2 ? amp : -amp), rotation: (i % 2 ? -1 : 1) * (2 + i * 0.6), duration: 0.042, ease: 'none' }, at);
      tl.to(frameEl, { x: (i % 2 ? 1 : -1) * (1 + i * 0.35), duration: 0.042, ease: 'none' }, at);
    }
    tl.to(clone, { scale: 1.4, filter: 'brightness(1.8) drop-shadow(0 0 24px #ffffff)', duration: 0.5, ease: 'power1.in' }, 0.66);
    // NỔ: ô ??? phình to rồi tan, chớp sáng trắng, pháo giấy, khung giật mạnh.
    burst(tl, fx, frameEl, 1.18);
    tl.to({}, { duration: 0.05 }, 1.5);
  });
}

/**
 * Vòng Bí ẩn dừng ở thẻ trúng (Bí ẩn hoặc Chibi): thẻ nhảy ra, giật theo từng tiếng trống dồn (nhanh dần,
 * mạnh dần), giật mạnh hai cái theo tiếng "đùng đùng", rồi NỔ đúng cú nổ chính, nhường chỗ cho thẻ lộ mặt.
 * rhythm = revealBeats() trong sound.js. Trả về Promise xong lúc nổ.
 */
export function playSecretReveal(cardEl, frameEl, rhythm) {
  const gsap = globalThis.gsap;
  const fx = floatClone(cardEl, frameEl);
  const { clone, flash } = fx;
  const { beats, kicks, hit } = rhythm;

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => { fx.cleanup(); resolve(); } });
    tl.to(frameEl, { opacity: 0.35, duration: 0.2 }, 0);
    // Trống dồn: mỗi tiếng một cú giật, càng về sau càng mạnh; thẻ phồng dần và sáng dần.
    beats.forEach((at, i) => {
      const k = (i + 1) / beats.length;
      const side = i % 2 ? -1 : 1;
      tl.to(clone, { x: side * (2 + k * 10), rotation: side * (2 + k * 9), duration: 0.03, ease: 'power2.out' }, at)
        .to(frameEl, { x: -side * (0.5 + k * 3), duration: 0.03, ease: 'none' }, at);
    });
    tl.to(clone, { scale: 1.35, filter: 'brightness(1.6) drop-shadow(0 0 22px #ffffff)', duration: kicks[0], ease: 'power1.in' }, 0);
    // Hai tiếng "đùng đùng": hai cú giật lớn, chớp sáng.
    kicks.forEach((at, i) => {
      tl.to(clone, { scale: 1.5 + i * 0.12, x: 0, rotation: i ? -10 : 10, duration: 0.05, ease: 'power3.out' }, at)
        .to(clone, { scale: 1.38 + i * 0.1, rotation: 0, duration: 0.09 }, at + 0.05)
        .fromTo(flash, { opacity: 0.45 }, { opacity: 0, duration: 0.14 }, at);
    });
    // NỔ: thẻ lộ mặt ngay sau đó.
    burst(tl, fx, frameEl, hit);
    tl.to({}, { duration: 0.01 }, hit + 0.12);
  });
}
