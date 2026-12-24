// Lớp 1: hiệu ứng nhỏ cho vui: pháo giấy khi làm đúng hoặc khi đạt, rung nhẹ khi sai.
// Nếu máy tính bật "giảm chuyển động" thì không chạy hiệu ứng nào.

const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Màu pháo giấy lấy theo giao diện đang dùng. */
function palette() {
  const css = getComputedStyle(document.documentElement);
  const pick = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  return [pick('--primary', '#2ee6c5'), pick('--accent', '#8b5cf6'), pick('--focus', '#ffcc4d'), '#ff6b9a', '#38bdf8'];
}

let canvas = null;
let pieces = [];
let running = false;

function ensureCanvas() {
  if (!canvas?.isConnected) {
    canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('popover', 'manual');
    document.body.append(canvas);
  }
  // Khung phóng to (dialog) nằm ở "lớp trên cùng" của trình duyệt và che mọi thứ khác.
  // Đưa tấm vẽ pháo giấy vào lớp trên cùng (popover), mở lại để nó luôn nằm trên khung mới nhất.
  if (typeof canvas.showPopover === 'function') {
    try {
      if (canvas.matches(':popover-open')) canvas.hidePopover();
      canvas.showPopover();
    } catch { /* trình duyệt cũ: vẫn vẽ ở lớp thường */ }
  }
  return canvas;
}

function loop() {
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== innerWidth * dpr || canvas.height !== innerHeight * dpr) {
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  pieces = pieces.filter((p) => p.life > 0 && p.y < innerHeight + 40);
  for (const p of pieces) {
    p.vy += 0.18; // trọng lực
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.spin;
    p.life -= 1;
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.round) {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  }
  if (pieces.length) {
    requestAnimationFrame(loop);
  } else {
    running = false;
    canvas.remove();
  }
}

/**
 * Bắn pháo giấy.
 * @param count   số mảnh giấy
 * @param origin  { x, y } điểm bắn (mặc định: giữa phía trên màn hình)
 * @param power   độ mạnh (tốc độ bay)
 */
export function confetti({ count = 120, origin = null, power = 1 } = {}) {
  if (reducedMotion() || typeof requestAnimationFrame !== 'function') return;
  ensureCanvas();
  const colors = palette();
  const from = origin ?? { x: innerWidth / 2, y: innerHeight * 0.3 };
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = (2 + Math.random() * 6) * power;
    pieces.push({
      x: from.x,
      y: from.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4 * power,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.3,
      color: colors[i % colors.length],
      round: Math.random() < 0.3,
      life: 90 + Math.random() * 50,
    });
  }
  if (!running) {
    running = true;
    requestAnimationFrame(loop);
  }
  // Phòng khi trình duyệt tạm dừng hoạt ảnh (tab bị ẩn): 6 giây sau lần bắn cuối thì dọn hẳn.
  clearTimeout(cleanupTimer);
  cleanupTimer = setTimeout(() => {
    pieces = [];
    running = false;
    canvas?.remove();
  }, 6000);
}
let cleanupTimer = null;

/** Pháo giấy nhỏ bắn ra từ một phần tử (ví dụ khung "Chính xác!"). */
export function burstFrom(el, count = 28) {
  if (!el?.getBoundingClientRect) return;
  const r = el.getBoundingClientRect();
  confetti({ count, origin: { x: r.left + Math.min(80, r.width / 2), y: r.top + 20 }, power: 0.7 });
}

/** Pháo giấy lớn ăn mừng (đạt bài kiểm tra, lên trình độ): hai bên cùng bắn. */
export function celebrate() {
  confetti({ count: 110, origin: { x: innerWidth * 0.2, y: innerHeight * 0.35 }, power: 1.1 });
  setTimeout(() => confetti({ count: 110, origin: { x: innerWidth * 0.8, y: innerHeight * 0.35 }, power: 1.1 }), 180);
}

/** Rung nhẹ một phần tử (khi trả lời sai). */
export function shake(el) {
  if (!el || reducedMotion()) return;
  el.classList.remove('shake');
  void el.offsetWidth; // để chạy lại hiệu ứng nếu vừa rung xong
  el.classList.add('shake');
  el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
}
