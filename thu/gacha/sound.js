// Lớp 1: âm thanh khi mở hòm thẻ. Tất cả âm thanh được TỰ TẠO bằng Web Audio (không dùng file âm thanh
// của game nào). Có công tắc bật/tắt; mỗi tài khoản nhớ riêng.
//
// Đường tiếng: mọi tiếng -> bus -> bộ nén (cho to, chắc, không bị rè) -> loa
//                              \-> tiếng vang (phòng lớn) -/

let ctx = null;
let bus = null;
let enabled = true;

/** Bật/tắt âm thanh. */
export function setSoundOn(on) {
  enabled = Boolean(on);
}

/** Tiếng vang giả lập: tiếng ồn tắt dần trong khoảng `seconds` giây. */
function makeImpulse(seconds = 2.4) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3;
  }
  return buffer;
}

/** Gọi trong lúc người dùng bấm nút (trình duyệt chỉ cho phát tiếng sau một cú bấm). */
export function unlockSound() {
  if (!enabled) return;
  const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!AC) return;
  if (!ctx) {
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 6;
    comp.ratio.value = 8;
    comp.attack.value = 0.003;
    comp.release.value = 0.25;
    const out = ctx.createGain();
    out.gain.value = 1.15;
    comp.connect(out).connect(ctx.destination);
    bus = ctx.createGain();
    bus.gain.value = 0.7;
    bus.connect(comp);
    const reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse();
    const wet = ctx.createGain();
    wet.gain.value = 0.28;
    bus.connect(reverb).connect(wet).connect(comp);
  }
  if (ctx.state === 'suspended') ctx.resume();
}

const ready = () => enabled && ctx && ctx.state !== 'closed';
const now = (at) => ctx.currentTime + at;

/** Bao âm lượng: lên nhanh, tắt dần. */
function envelope(gain, t0, { vol, attack = 0.008, dur }) {
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
}

/** Một nốt: tần số, lúc bắt đầu (giây, tính từ bây giờ), độ dài, kiểu sóng, âm lượng. */
function tone(freq, { at = 0, dur = 0.15, type = 'sine', vol = 0.3, slideTo = null, attack = 0.008, detune = 0, dest = null } = {}) {
  const t0 = now(at);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.detune.value = detune;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  envelope(gain, t0, { vol, attack, dur });
  osc.connect(gain).connect(dest ?? bus);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/** Tiếng ồn đã lọc. type: 'bandpass' | 'highpass' | 'lowpass'; sweepTo: quét tần số lọc. */
function noise({ at = 0, dur = 0.05, freq = 3000, vol = 0.25, type = 'bandpass', q = 1.2, sweepTo = null, attack = 0.003 } = {}) {
  const t0 = now(at);
  const len = Math.max(1, Math.floor(ctx.sampleRate * (dur + 0.05)));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.setValueAtTime(freq, t0);
  if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, t0 + dur);
  filter.Q.value = q;
  const gain = ctx.createGain();
  envelope(gain, t0, { vol, attack, dur });
  src.connect(filter).connect(gain).connect(bus);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

/** Đường cong làm "rè" nhẹ cho tiếng trống thêm uy lực. */
let driveCurve = null;
function drive() {
  if (!driveCurve) {
    driveCurve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      driveCurve[i] = Math.tanh(3 * x);
    }
  }
  const shaper = ctx.createWaveShaper();
  shaper.curve = driveCurve;
  shaper.connect(bus);
  return shaper;
}

// ---------- Các "nhạc cụ" ----------

/** Trống lớn: tiếng trầm rơi xuống + tiếng đập. */
function kick({ at = 0, vol = 0.9, low = 38 } = {}) {
  const d = drive();
  tone(160, { at, dur: 0.45, type: 'sine', vol, slideTo: low, attack: 0.002, dest: d });
  noise({ at, dur: 0.06, freq: 2500, vol: vol * 0.35, type: 'highpass' });
}

/** Chũm chọe: tiếng ồn cao ngân dài. */
function crash({ at = 0, vol = 0.35, dur = 2.2 } = {}) {
  noise({ at, dur, freq: 6000, vol, type: 'highpass', q: 0.7 });
  noise({ at, dur: dur * 0.6, freq: 9000, vol: vol * 0.6, type: 'bandpass', q: 0.8 });
}

/** Cú nổ lớn: trống + tiếng trầm rung + chũm chọe. */
function impact({ at = 0, vol = 1, crashVol = 0.35 } = {}) {
  kick({ at, vol: 0.95 * vol });
  tone(55, { at, dur: 1.6, type: 'sine', vol: 0.5 * vol, slideTo: 32, attack: 0.005 });
  noise({ at, dur: 0.5, freq: 900, vol: 0.4 * vol, type: 'lowpass', sweepTo: 120 });
  crash({ at, vol: crashVol });
}

/** Tiếng "vút" dồn lên trước khi nổ. */
function riser({ at = 0, dur = 0.6, vol = 0.3 } = {}) {
  noise({ at, dur, freq: 300, vol, type: 'bandpass', q: 3, sweepTo: 8000, attack: dur * 0.9 });
  tone(120, { at, dur, type: 'sawtooth', vol: vol * 0.35, slideTo: 1400, attack: dur * 0.9 });
}

/** Hợp âm dày: mỗi nốt 3 lớp sóng răng cưa lệch nhau, bộ lọc mở bừng ra rồi khép lại. */
function stab(freqs, { at = 0, dur = 0.6, vol = 0.12, open = 6000 } = {}) {
  const t0 = now(at);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = 4;
  filter.frequency.setValueAtTime(400, t0);
  filter.frequency.exponentialRampToValueAtTime(open, t0 + 0.04);
  filter.frequency.exponentialRampToValueAtTime(900, t0 + dur);
  filter.connect(bus);
  for (const f of freqs) {
    for (const det of [-14, 0, 14]) tone(f, { at, dur, type: 'sawtooth', vol: vol / 3, detune: det, attack: 0.005, dest: filter });
  }
}

/** Hợp âm ngân dài, bộ lọc mở từ từ (cảm giác "vỡ òa"). */
function swell(freqs, { at = 0, dur = 3, vol = 0.1 } = {}) {
  const t0 = now(at);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.value = 2;
  filter.frequency.setValueAtTime(800, t0);
  filter.frequency.exponentialRampToValueAtTime(7000, t0 + dur * 0.4);
  filter.connect(bus);
  for (const f of freqs) {
    for (const det of [-10, 0, 10]) tone(f, { at, dur, type: 'sawtooth', vol: vol / 3, detune: det, attack: 0.06, dest: filter });
  }
}

/** Chuỗi nốt đi lên, sáng, có tiếng gấp đôi cao hơn. */
function arpeggio(notes, { at = 0, gap = 0.07, dur = 0.35, vol = 0.18, type = 'square' } = {}) {
  notes.forEach((f, i) => {
    tone(f, { at: at + i * gap, dur, type, vol: vol * 0.5 });
    tone(f * 2, { at: at + i * gap, dur: dur * 0.7, type: 'triangle', vol: vol * 0.5 });
  });
  return at + (notes.length - 1) * gap;
}

/** Mưa xu leng keng. */
function coins({ at = 0, count = 12, spread = 1 } = {}) {
  for (let i = 0; i < count; i++) {
    const t = at + Math.random() * spread;
    const f = 2400 + Math.random() * 1800;
    tone(f, { at: t, dur: 0.18, type: 'triangle', vol: 0.07 });
    tone(f * 1.5, { at: t + 0.05, dur: 0.22, type: 'sine', vol: 0.05 });
  }
}

/** Lấp lánh: nhiều nốt rất cao rơi lấm tấm. */
function sparkle({ at = 0, count = 10, spread = 0.8, base = 2600 } = {}) {
  for (let i = 0; i < count; i++) {
    tone(base + Math.random() * base, { at: at + Math.random() * spread, dur: 0.14, type: 'sine', vol: 0.05 });
  }
}

// ---------- Tiếng dùng trong trang Hòm thẻ ----------

/** Tiếng kim loại nhỏ "tách" (chìa khóa, chốt khóa). */
function clink({ at = 0, freq = 3200, vol = 0.25 } = {}) {
  noise({ at, dur: 0.025, freq, vol, q: 6 });
  tone(freq * 0.8, { at, dur: 0.05, type: 'triangle', vol: vol * 0.5, attack: 0.001 });
  tone(freq * 1.27, { at, dur: 0.04, type: 'sine', vol: vol * 0.3, attack: 0.001 });
}

/** Tiếng nắp rương gỗ kêu "cọt kẹt": sóng răng cưa trầm, cao độ rung không đều, lọc qua dải giữa. */
function creak({ at = 0, dur = 0.5, vol = 0.22 } = {}) {
  const t0 = now(at);
  const osc = ctx.createOscillator();
  osc.type = 'sawtooth';
  // Cao độ lên xuống lởm chởm như gỗ cọ vào nhau.
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const f = 95 + Math.sin(i * 1.7) * 18 + Math.random() * 22 + i * 3;
    osc.frequency.linearRampToValueAtTime(f, t0 + (dur * i) / steps);
  }
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(700, t0);
  filter.frequency.linearRampToValueAtTime(1100, t0 + dur);
  filter.Q.value = 5;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.06);
  gain.gain.setValueAtTime(vol, t0 + dur * 0.7);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(filter).connect(gain).connect(bus);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/**
 * Mở khóa rương báu kiểu game nhập vai, từng tiếng nối tiếp nhau (không chồng lên nhau):
 * tra chìa leng keng -> vặn chìa "tách tách" -> chốt bật "cạch" -> nắp gỗ cọt kẹt -> ánh sáng phép thuật.
 * Trả về số giây cần chờ trước khi cho thẻ chạy (0 nếu đang tắt tiếng).
 */
export function playOpen() {
  if (!ready()) return 0;
  // 1. Tra chìa vào ổ
  clink({ at: 0, freq: 4200, vol: 0.14 });
  clink({ at: 0.08, freq: 3600, vol: 0.12 });
  // 2. Vặn chìa
  clink({ at: 0.24, freq: 2600, vol: 0.22 });
  clink({ at: 0.34, freq: 2400, vol: 0.24 });
  // 3. Chốt khóa bật ra: tiếng "cạch" chắc, hơi trầm (không phải tiếng nổ)
  noise({ at: 0.48, dur: 0.06, freq: 900, vol: 0.4, q: 3 });
  tone(320, { at: 0.48, dur: 0.09, type: 'triangle', vol: 0.25, slideTo: 200, attack: 0.001 });
  clink({ at: 0.5, freq: 1900, vol: 0.2 });
  // 4. Nắp rương mở ra
  creak({ at: 0.66, dur: 0.48, vol: 0.2 });
  // 5. Ánh sáng phép thuật: chuỗi nốt ngũ cung đi lên rất nhanh + hợp âm ngắn + lấp lánh
  const start = 1.18;
  const magic = [1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637];
  magic.forEach((f, i) => {
    tone(f, { at: start + i * 0.035, dur: 0.35, type: 'sine', vol: 0.09 });
    tone(f * 2, { at: start + i * 0.035, dur: 0.2, type: 'triangle', vol: 0.03 });
  });
  for (const f of [523, 659, 784, 1047]) tone(f, { at: start, dur: 0.55, type: 'sine', vol: 0.05, attack: 0.08 });
  sparkle({ at: start + 0.15, count: 8, spread: 0.3, base: 3000 });
  return start + 0.5; // thẻ bắt đầu chạy khi chuỗi nốt phép thuật vừa xong
}

/** Đang bật âm thanh không. */
export function soundOn() {
  return enabled;
}

/** Tiếng "tích" mỗi khi một thẻ chạy qua vạch giữa. */
export function playTick() {
  if (!ready()) return;
  tone(1700 + Math.random() * 120, { dur: 0.035, type: 'square', vol: 0.2, attack: 0.001 });
  tone(850, { dur: 0.03, type: 'triangle', vol: 0.12, attack: 0.001 });
  noise({ dur: 0.02, freq: 5000, vol: 0.3 });
}

/** Trúng ô ???: còi báo đi lên, tiếng vút, rồi nổ; báo sắp có vòng quay thứ hai. Trả về số giây cần chờ. */
export function playSecretStart() {
  if (!ready()) return 0;
  for (let i = 0; i < 3; i++) tone(500, { at: i * 0.22, dur: 0.2, type: 'sawtooth', vol: 0.12, slideTo: 1100 });
  riser({ at: 0.66, dur: 0.5, vol: 0.35 });
  impact({ at: 1.18, vol: 0.8, crashVol: 0.18 });
  stab([330, 415, 494], { at: 1.18, dur: 0.45, vol: 0.14 });
  return 1.75; // vòng quay thứ hai bắt đầu khi tiếng nổ đã lắng
}

/** Mức trúng thẻ: 1 = Thường, Hiếm; 2 = Sử thi, Huyền thoại; 3 = Thần thoại; 4 = Bí ẩn. */
export function revealTier(rarity) {
  // Chibi tạm dùng tiếng của Bí ẩn (tiếng riêng cho Chibi làm sau).
  return { common: 1, rare: 1, epic: 2, legendary: 2, mythic: 3, secret: 4, chibi: 4 }[rarity] ?? 1;
}

// Nốt nhạc (Hz) dùng chung.
const C4 = 262, E4 = 330, G4 = 392, A4 = 440, C5 = 523, D5 = 587, E5 = 659, G5 = 784, A5 = 880, C6 = 1047, E6 = 1319, G6 = 1568;

// Trống dồn của mức 4: 18 nhịp, nhanh dần.
const ROLL_STEPS = 18;
const rollGap = (i) => 0.09 - i * 0.003;
const ROLL_TIME = Array.from({ length: ROLL_STEPS }, (_, i) => rollGap(i)).reduce((a, b) => a + b, 0);

/**
 * Nhịp của tiếng lộ thẻ mức 4 (Bí ẩn, Chibi), để hình rung đúng theo tiếng:
 * beats = các tiếng trống dồn, kicks = hai tiếng "đùng đùng" ngay trước cú nổ, hit = cú nổ chính (giây).
 */
export function revealBeats() {
  const beats = [];
  let t = 0;
  for (let i = 0; i < ROLL_STEPS; i++) { beats.push(t); t += rollGap(i); }
  return { beats, kicks: [t, t + 0.15], hit: t + 0.3 };
}

/** Giây từ lúc bắt đầu phát tới cú nổ chính, để giao diện cho thẻ lộ ra đúng lúc nổ. */
export function revealHit(rarity) {
  return [0, 0, 0.35, 0.72, ROLL_TIME + 0.3][revealTier(rarity)];
}

// Mỗi mức một tiếng riêng, mức càng cao càng dồn dập, càng bùng nổ.
const TIERS = {
  // Mức 1: "ting ting" sáng, có trống nhẹ và xu leng keng.
  1() {
    kick({ vol: 0.45, low: 70 });
    arpeggio([E5, A5, C6], { gap: 0.06, dur: 0.3, vol: 0.2, type: 'triangle' });
    coins({ at: 0.12, count: 4, spread: 0.3 });
  },
  // Mức 2: vút lên, NỔ, hợp âm dày bừng sáng, chuỗi nốt chạy lên, chũm chọe, mưa xu.
  2() {
    riser({ dur: 0.35, vol: 0.28 });
    const hit = 0.35;
    impact({ at: hit, vol: 0.8, crashVol: 0.28 });
    stab([C4, E4, G4, C5], { at: hit, dur: 0.7, vol: 0.16 });
    const end = arpeggio([C5, E5, G5, C6, E6], { at: hit + 0.12, gap: 0.06, vol: 0.18 });
    stab([C5, E5, G5, C6], { at: end + 0.08, dur: 1.1, vol: 0.13 });
    coins({ at: hit + 0.1, count: 14, spread: 1 });
    sparkle({ at: end, count: 10, spread: 0.8 });
  },
  // Mức 3: vút dài, hai cú "đùng đùng" dồn, NỔ LỚN, kèn chạy lên rất nhanh, hợp âm vỡ òa ngân dài.
  3() {
    riser({ dur: 0.7, vol: 0.32 });
    kick({ at: 0.45, vol: 0.7 });
    kick({ at: 0.58, vol: 0.8 });
    const hit = 0.72;
    impact({ at: hit, vol: 1, crashVol: 0.38 });
    stab([A4, C5, E5, A5], { at: hit, dur: 0.35, vol: 0.18 });
    stab([C5, E5, G5, C6], { at: hit + 0.36, dur: 0.35, vol: 0.18 });
    kick({ at: hit + 0.36, vol: 0.8 });
    const end = arpeggio([G4, C5, E5, G5, C6, E6, G6], { at: hit + 0.72, gap: 0.05, vol: 0.2 });
    impact({ at: end + 0.06, vol: 0.9, crashVol: 0.4 });
    swell([C4, G4, C5, E5, G5, C6], { at: end + 0.06, dur: 2.6, vol: 0.14 });
    coins({ at: end, count: 26, spread: 1.6 });
    sparkle({ at: end, count: 24, spread: 1.8 });
  },
  // Mức 4 (Bí ẩn): trống dồn tăng tốc, vút thật dài, "đùng đùng ĐÙNG", hai đợt kèn đổi giọng,
  // hợp âm khổng lồ ngân dài, mưa xu và lấp lánh dày đặc.
  4() {
    let t = 0;
    for (let i = 0; i < ROLL_STEPS; i++) {
      noise({ at: t, dur: 0.05, freq: 1200 + i * 120, vol: 0.12 + i * 0.016, q: 1.5 });
      if (i % 3 === 0) kick({ at: t, vol: 0.3 + i * 0.025, low: 55 });
      t += rollGap(i);
    }
    riser({ at: 0.2, dur: t - 0.2, vol: 0.36 });
    kick({ at: t, vol: 0.85 });
    kick({ at: t + 0.15, vol: 0.9 });
    const hit = t + 0.3;
    impact({ at: hit, vol: 1.1, crashVol: 0.45 });
    stab([E4, A4, C5, E5], { at: hit, dur: 0.3, vol: 0.2 });
    stab([G4, C5, E5, G5], { at: hit + 0.3, dur: 0.3, vol: 0.2 });
    kick({ at: hit + 0.3, vol: 0.85 });
    stab([A4, D5, E5, A5], { at: hit + 0.6, dur: 0.3, vol: 0.2 });
    kick({ at: hit + 0.6, vol: 0.9 });
    let end = arpeggio([C5, E5, G5, C6, E6, G6], { at: hit + 0.9, gap: 0.045, vol: 0.2 });
    impact({ at: end + 0.08, vol: 1.1, crashVol: 0.45 });
    // Đổi giọng lên cao hơn một cung cho cảm giác "lên đỉnh".
    const up = (f) => f * 1.122;
    stab([C5, E5, G5, C6].map(up), { at: end + 0.08, dur: 0.4, vol: 0.2 });
    end = arpeggio([G5, C6, E6, G6].map(up), { at: end + 0.4, gap: 0.05, vol: 0.2 });
    impact({ at: end + 0.08, vol: 1.2, crashVol: 0.5 });
    swell([C4, G4, C5, E5, G5, C6, E6].map(up), { at: end + 0.08, dur: 3.6, vol: 0.16 });
    tone(41, { at: end + 0.08, dur: 3, type: 'sine', vol: 0.45, attack: 0.02 });
    coins({ at: hit, count: 50, spread: 3.2 });
    sparkle({ at: end, count: 40, spread: 2.8, base: 3000 });
  },
};

/** Lộ kết quả: phát tiếng theo mức của độ hiếm. */
export function playReveal(rarity) {
  if (!ready()) return;
  TIERS[revealTier(rarity)]();
}

