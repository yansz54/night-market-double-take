// audio.js — every sound is synthesised with WebAudio: a bright two-note chime
// on a find, a low buzz on a miss, a soft arpeggio for a hint and a little
// fanfare when a scene is cleared. No audio files, works fully offline.
let ctx = null, muted = false;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type, vol, slideTo) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), gn = a.createGain();
  o.type = type || 'sine'; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + t0 + dur);
  gn.gain.setValueAtTime(0, a.currentTime + t0);
  gn.gain.linearRampToValueAtTime(vol || 0.16, a.currentTime + t0 + 0.015);
  gn.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(gn).connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  found(streak) { const base = 660 + Math.min(streak, 8) * 45; tone(base, 0, 0.16, 'sine', 0.2); tone(base * 1.5, 0.09, 0.24, 'sine', 0.2); tone(base * 2, 0.18, 0.3, 'triangle', 0.12); },
  wrong() { tone(160, 0, 0.28, 'sawtooth', 0.1, 95); },
  hint() { [880, 1108, 1318].forEach((f, i) => tone(f, i * 0.09, 0.2, 'triangle', 0.14)); },
  click() { tone(520, 0, 0.07, 'triangle', 0.1); },
  tick() { tone(980, 0, 0.06, 'square', 0.05); },
  win() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.18)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.34, 'triangle', 0.15)); },
};
