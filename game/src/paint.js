// paint.js — tiny canvas painters for every object that crowds the six scenes.
// Each painter draws one recognisable thing centred near (x, y) at size s, so a
// scene is mostly a long list of placements and the differences can hide fairly
// among dozens of neighbours. No images anywhere: every pixel is code.

export const PAL = {
  ink: '#2b1a12', cream: '#fff3d6', paper: '#ffe9bd', gold: '#ffc93c',
  red: '#e8452c', coral: '#ff7a59', orange: '#f59e0b', amber: '#ffb703',
  teal: '#2a9d8f', mint: '#8fd6b4', sky: '#4cc9f0', blue: '#4361ee',
  plum: '#7b2d8b', pink: '#ef6aa5', rose: '#d90452', green: '#5a9367',
  leaf: '#3f7d44', brown: '#8a5a33', darkwood: '#5d3a1a', wood: '#a9713f',
};

export function rng(seed) { // deterministic per-scene variation, same in both panels
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];

export function rr(g, x, y, w, h, rad) {
  g.beginPath(); g.moveTo(x + rad, y); g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad); g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad); g.closePath();
}
export function circ(g, x, y, r, fill) { g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } }
export function ell(g, x, y, rx, ry, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fillStyle = fill; g.fill(); }
export function line(g, x1, y1, x2, y2, col, w) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = w || 2; g.lineCap = 'round'; g.stroke(); }
export function text(g, str, x, y, size, col, align, weight) {
  g.font = `${weight || 800} ${size}px "Segoe UI", system-ui, sans-serif`;
  g.textAlign = align || 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(str, x, y);
}
export function grad(g, x, y, w, h, top, bot) {
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, top); gr.addColorStop(1, bot);
  g.fillStyle = gr; g.fillRect(x, y, w, h);
}
export function glow(g, x, y, r, col) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}
export function shadow(g, x, y, rx) { ell(g, x, y, rx, rx * 0.22, 'rgba(30,10,0,.28)'); }

// ---- hanging things -------------------------------------------------------
export function lantern(g, x, y, s, col, rib) {
  glow(g, x, y, s * 2.1, 'rgba(255,190,80,.20)');
  line(g, x, y - s * 1.9, x, y - s * 0.95, 'rgba(20,10,5,.7)', 2);
  ell(g, x, y, s * 0.78, s, col);
  g.strokeStyle = rib || 'rgba(90,20,10,.45)'; g.lineWidth = 1.6;
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) { g.beginPath(); g.ellipse(x, y, Math.abs(f) * s * 1.35 + 2, s * 0.98, 0, 0, 7); g.stroke(); }
  rr(g, x - s * 0.34, y - s * 1.08, s * 0.68, s * 0.2, 3); g.fillStyle = PAL.darkwood; g.fill();
  rr(g, x - s * 0.34, y + s * 0.88, s * 0.68, s * 0.2, 3); g.fill();
  line(g, x, y + s * 1.08, x, y + s * 1.55, PAL.gold, 3);
  circ(g, x, y + s * 1.62, s * 0.16, PAL.gold);
  ell(g, x - s * 0.3, y - s * 0.35, s * 0.2, s * 0.34, 'rgba(255,255,255,.35)');
}
export function bulbString(g, x1, y1, x2, y2, sag, n, cols, r) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag]); }
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
  g.strokeStyle = 'rgba(25,12,6,.75)'; g.lineWidth = 2; g.stroke();
  for (let i = 1; i < n; i++) {
    const [x, y] = pts[i], c = cols[i % cols.length];
    glow(g, x, y + r + 3, r * 3.2, 'rgba(255,200,90,.22)');
    line(g, x, y, x, y + r * 0.8, '#241207', 2.4);
    circ(g, x, y + r * 1.7, r, c);
    circ(g, x - r * 0.35, y + r * 1.35, r * 0.32, 'rgba(255,255,255,.8)');
  }
}
export function bunting(g, x1, y1, x2, y2, sag, cols) {
  const n = 9; g.beginPath();
  for (let i = 0; i <= 24; i++) { const t = i / 24, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.strokeStyle = 'rgba(30,15,5,.6)'; g.lineWidth = 2; g.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    g.beginPath(); g.moveTo(x - 11, y); g.lineTo(x + 11, y); g.lineTo(x, y + 24); g.closePath();
    g.fillStyle = cols[i % cols.length]; g.fill();
  }
}
export function star(g, x, y, r, col) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r; const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad; i ? g.lineTo(px, py) : g.moveTo(px, py); }
  g.closePath(); g.fillStyle = col; g.fill();
}
export function moon(g, x, y, r) {
  glow(g, x, y, r * 2.6, 'rgba(255,240,190,.25)');
  g.beginPath();
  g.arc(x, y, r, Math.PI * 0.32, Math.PI * 1.68, false);
  g.quadraticCurveTo(x + r * 0.72, y, x + Math.cos(Math.PI * 0.32) * r, y + Math.sin(Math.PI * 0.32) * r);
  g.closePath(); g.fillStyle = '#ffeeb8'; g.fill();
  circ(g, x - r * 0.42, y - r * 0.3, r * 0.13, 'rgba(210,180,110,.55)');
  circ(g, x - r * 0.55, y + r * 0.28, r * 0.1, 'rgba(210,180,110,.5)');
}

// ---- furniture & structure -------------------------------------------------
export function shelf(g, x, y, w, col) {
  rr(g, x, y, w, 9, 3); g.fillStyle = col || PAL.darkwood; g.fill();
  rr(g, x, y, w, 3.5, 2); g.fillStyle = 'rgba(255,220,170,.35)'; g.fill();
  for (const fx of [x + 14, x + w - 14]) { g.beginPath(); g.moveTo(fx - 8, y + 9); g.lineTo(fx + 8, y + 9); g.lineTo(fx, y + 22); g.closePath(); g.fillStyle = 'rgba(40,20,8,.8)'; g.fill(); }
}
export function awning(g, x, y, w, h, c1, c2) {
  const n = Math.max(4, Math.round(w / 26));
  for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c1 : c2; g.fillRect(x + (w / n) * i, y, w / n + 1, h); }
  for (let i = 0; i < n; i++) { g.beginPath(); g.arc(x + (w / n) * (i + 0.5), y + h, w / n / 2, 0, Math.PI); g.fillStyle = i % 2 ? c1 : c2; g.fill(); }
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, y + h - 5, w, 5);
}
export function signBoard(g, x, y, w, h, label, bg, fg, size) {
  shadow(g, x + w / 2, y + h + 5, w / 2);
  rr(g, x, y, w, h, 8); g.fillStyle = bg; g.fill();
  g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 2.5; rr(g, x + 4, y + 4, w - 8, h - 8, 6); g.stroke();
  text(g, label, x + w / 2, y + h / 2 + 1, size || Math.min(24, h * 0.52), fg);
}
export function windowPane(g, x, y, w, h, skyTop, skyBot, frame) {
  rr(g, x, y, w, h, 10); g.fillStyle = frame || PAL.darkwood; g.fill();
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, skyTop); gr.addColorStop(1, skyBot);
  rr(g, x + 7, y + 7, w - 14, h - 14, 7); g.fillStyle = gr; g.fill();
  g.save(); rr(g, x + 7, y + 7, w - 14, h - 14, 7); g.clip();
  g.fillStyle = 'rgba(255,255,255,.16)';
  g.beginPath(); g.moveTo(x + w * 0.15, y + h); g.lineTo(x + w * 0.5, y); g.lineTo(x + w * 0.72, y); g.lineTo(x + w * 0.37, y + h); g.closePath(); g.fill();
  g.restore();
  line(g, x + w / 2, y + 6, x + w / 2, y + h - 6, frame || PAL.darkwood, 6);
  line(g, x + 6, y + h / 2, x + w - 6, y + h / 2, frame || PAL.darkwood, 6);
}
export function stool(g, x, y, s, col) {
  ell(g, x, y, s, s * 0.34, col);
  ell(g, x, y - 3, s * 0.92, s * 0.3, 'rgba(255,255,255,.22)');
  for (const dx of [-0.7, 0.7]) line(g, x + dx * s, y + 2, x + dx * s * 1.15, y + s * 1.5, PAL.darkwood, 5);
  line(g, x - s * 0.8, y + s * 1.05, x + s * 0.8, y + s * 1.05, PAL.darkwood, 4);
}
export function tableTop(g, x, y, w, col) {
  rr(g, x, y, w, 12, 5); g.fillStyle = col || PAL.wood; g.fill();
  rr(g, x, y, w, 4, 2); g.fillStyle = 'rgba(255,225,180,.4)'; g.fill();
  g.fillStyle = PAL.darkwood; g.fillRect(x + 12, y + 12, 10, 74); g.fillRect(x + w - 22, y + 12, 10, 74);
}

// ---- small goods ------------------------------------------------------------
export function bottle(g, x, y, s, col, cap) { // y = base
  rr(g, x - s * 0.32, y - s, s * 0.64, s, s * 0.18); g.fillStyle = col; g.fill();
  rr(g, x - s * 0.13, y - s * 1.32, s * 0.26, s * 0.36, 3); g.fill();
  rr(g, x - s * 0.16, y - s * 1.44, s * 0.32, s * 0.14, 3); g.fillStyle = cap || PAL.gold; g.fill();
  rr(g, x - s * 0.24, y - s * 0.72, s * 0.48, s * 0.4, 3); g.fillStyle = 'rgba(255,246,220,.92)'; g.fill();
  circ(g, x, y - s * 0.52, s * 0.11, col);
  g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x - s * 0.26, y - s * 0.95, s * 0.1, s * 0.85);
}
export function jar(g, x, y, s, col, lid) {
  rr(g, x - s * 0.42, y - s, s * 0.84, s, s * 0.16); g.fillStyle = 'rgba(255,248,230,.9)'; g.fill();
  rr(g, x - s * 0.36, y - s * 0.82, s * 0.72, s * 0.76, s * 0.12); g.fillStyle = col; g.fill();
  for (let i = 0; i < 5; i++) circ(g, x - s * 0.22 + (i % 3) * s * 0.22, y - s * (0.28 + Math.floor(i / 3) * 0.3), s * 0.09, 'rgba(255,255,255,.35)');
  rr(g, x - s * 0.46, y - s * 1.14, s * 0.92, s * 0.16, 4); g.fillStyle = lid || PAL.red; g.fill();
}
export function cup(g, x, y, s, col, steam) {
  g.beginPath(); g.moveTo(x - s * 0.5, y - s * 0.7); g.lineTo(x + s * 0.5, y - s * 0.7); g.lineTo(x + s * 0.36, y); g.lineTo(x - s * 0.36, y); g.closePath();
  g.fillStyle = col; g.fill();
  g.beginPath(); g.arc(x + s * 0.62, y - s * 0.38, s * 0.24, -1.2, 1.2); g.strokeStyle = col; g.lineWidth = s * 0.13; g.stroke();
  ell(g, x, y - s * 0.7, s * 0.5, s * 0.13, '#4a2a14');
  ell(g, x, y + 3, s * 0.66, s * 0.14, 'rgba(255,244,220,.95)');
  if (steam) for (const dx of [-0.2, 0.15]) {
    g.beginPath(); g.moveTo(x + dx * s, y - s * 0.95);
    g.bezierCurveTo(x + dx * s - 6, y - s * 1.25, x + dx * s + 6, y - s * 1.45, x + dx * s, y - s * 1.75);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; g.stroke();
  }
}
export function kettle(g, x, y, s, col) {
  ell(g, x, y - s * 0.42, s * 0.62, s * 0.46, col);
  g.beginPath(); g.moveTo(x + s * 0.45, y - s * 0.55); g.lineTo(x + s * 0.95, y - s * 1.0); g.lineTo(x + s * 1.02, y - s * 0.82); g.lineTo(x + s * 0.6, y - s * 0.3); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.arc(x, y - s * 0.78, s * 0.42, Math.PI, 0); g.strokeStyle = PAL.ink; g.lineWidth = 5; g.stroke();
  circ(g, x, y - s * 0.92, s * 0.13, PAL.ink);
  ell(g, x - s * 0.25, y - s * 0.6, s * 0.18, s * 0.26, 'rgba(255,255,255,.4)');
}
export function bookRow(g, x, y, n, h, r) {
  let cx = x;
  for (let i = 0; i < n; i++) {
    const w = 13 + r() * 9, bh = h * (0.82 + r() * 0.2), c = pick(r, [PAL.red, PAL.teal, PAL.plum, PAL.orange, PAL.blue, PAL.green, PAL.rose]);
    rr(g, cx, y - bh, w, bh, 2); g.fillStyle = c; g.fill();
    g.fillStyle = 'rgba(255,240,210,.85)'; g.fillRect(cx + 2.5, y - bh + 6, w - 5, 3); g.fillRect(cx + 2.5, y - 12, w - 5, 3);
    cx += w + 2.5;
  }
  return cx;
}
export function crate(g, x, y, w, h, col) {
  rr(g, x, y, w, h, 4); g.fillStyle = col || PAL.wood; g.fill();
  g.strokeStyle = 'rgba(60,32,10,.55)'; g.lineWidth = 3;
  for (let i = 1; i < 3; i++) line(g, x + 3, y + (h / 3) * i, x + w - 3, y + (h / 3) * i, 'rgba(60,32,10,.5)', 3);
  rr(g, x + 2, y + 2, w - 4, h - 4, 4); g.stroke();
}
export function fruitPile(g, x, y, s, col, leafCol) {
  const pos = [[-0.75, 0], [0, 0], [0.75, 0], [-0.38, -0.62], [0.38, -0.62], [0, -1.2]];
  for (const [dx, dy] of pos) {
    circ(g, x + dx * s, y + dy * s, s * 0.52, col);
    circ(g, x + dx * s - s * 0.16, y + dy * s - s * 0.18, s * 0.14, 'rgba(255,255,255,.55)');
    ell(g, x + dx * s + s * 0.14, y + dy * s - s * 0.52, s * 0.2, s * 0.1, leafCol || PAL.leaf);
  }
}
export function candle(g, x, y, s, col) {
  glow(g, x, y - s * 1.25, s * 1.5, 'rgba(255,180,70,.3)');
  rr(g, x - s * 0.3, y - s, s * 0.6, s, 4); g.fillStyle = col; g.fill();
  ell(g, x, y - s, s * 0.3, s * 0.1, 'rgba(255,255,255,.6)');
  g.beginPath(); g.moveTo(x, y - s * 1.55); g.quadraticCurveTo(x + s * 0.24, y - s * 1.18, x, y - s * 1.02);
  g.quadraticCurveTo(x - s * 0.24, y - s * 1.18, x, y - s * 1.55); g.fillStyle = '#ffb703'; g.fill();
  circ(g, x, y - s * 1.18, s * 0.09, '#fff3c4');
}
export function clockFace(g, x, y, r, rim, face, hh, mm) {
  circ(g, x, y, r, rim); circ(g, x, y, r * 0.86, face || '#fff6e0');
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circ(g, x + Math.sin(a) * r * 0.7, y - Math.cos(a) * r * 0.7, i % 3 ? 2 : 3.4, PAL.ink); }
  const ha = ((hh % 12) + mm / 60) * Math.PI / 6, ma = mm * Math.PI / 30;
  line(g, x, y, x + Math.sin(ha) * r * 0.48, y - Math.cos(ha) * r * 0.48, PAL.ink, Math.max(3, r * 0.09));
  line(g, x, y, x + Math.sin(ma) * r * 0.68, y - Math.cos(ma) * r * 0.68, PAL.red, Math.max(2.4, r * 0.06));
  circ(g, x, y, r * 0.1, PAL.gold);
}
export function gear(g, x, y, r, col, teeth) {
  g.fillStyle = col; g.beginPath();
  const n = teeth || 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, a2 = a + Math.PI / n;
    g.lineTo(x + Math.cos(a) * r * 1.18, y + Math.sin(a) * r * 1.18);
    g.lineTo(x + Math.cos(a + 0.16) * r * 1.18, y + Math.sin(a + 0.16) * r * 1.18);
    g.lineTo(x + Math.cos(a2) * r * 0.92, y + Math.sin(a2) * r * 0.92);
    g.lineTo(x + Math.cos(a2 + 0.16) * r * 0.92, y + Math.sin(a2 + 0.16) * r * 0.92);
  }
  g.closePath(); g.fill(); circ(g, x, y, r * 0.42, 'rgba(0,0,0,.28)'); circ(g, x, y, r * 0.2, col);
}
export function plantPot(g, x, y, s, potCol, leafCol, blooms) {
  g.beginPath(); g.moveTo(x - s * 0.5, y - s * 0.62); g.lineTo(x + s * 0.5, y - s * 0.62); g.lineTo(x + s * 0.36, y); g.lineTo(x - s * 0.36, y); g.closePath();
  g.fillStyle = potCol; g.fill();
  rr(g, x - s * 0.56, y - s * 0.78, s * 1.12, s * 0.2, 4); g.fill();
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42, lx = x + Math.cos(a) * s * 0.85, ly = y - s * 0.75 + Math.sin(a) * s * 0.95;
    g.save(); g.translate(lx, ly); g.rotate(a + Math.PI / 2);
    ell(g, 0, 0, s * 0.17, s * 0.42, i % 2 ? leafCol : PAL.mint); g.restore();
    line(g, x, y - s * 0.72, lx, ly, PAL.leaf, 2.4);
  }
  if (blooms) for (const [dx, dy] of [[-0.55, -1.55], [0.1, -1.85], [0.6, -1.45]]) {
    for (let p = 0; p < 5; p++) { const a = p * Math.PI * 2 / 5; circ(g, x + dx * s + Math.cos(a) * s * 0.14, y + dy * s + Math.sin(a) * s * 0.14, s * 0.13, blooms); }
    circ(g, x + dx * s, y + dy * s, s * 0.11, PAL.gold);
  }
}
export function loaf(g, x, y, s, col) {
  ell(g, x, y - s * 0.32, s * 0.85, s * 0.42, col || '#d98e3b');
  ell(g, x, y - s * 0.48, s * 0.72, s * 0.34, '#eaa654');
  g.strokeStyle = 'rgba(255,240,205,.9)'; g.lineWidth = 3.4; g.lineCap = 'round';
  for (const dx of [-0.42, 0, 0.42]) { g.beginPath(); g.moveTo(x + dx * s - 6, y - s * 0.62); g.lineTo(x + dx * s + 6, y - s * 0.42); g.stroke(); }
}
export function croissant(g, x, y, s) {
  for (let i = -2; i <= 2; i++) ell(g, x + i * s * 0.42, y - Math.abs(i) * s * 0.1, s * (0.34 - Math.abs(i) * 0.055), s * 0.3, i % 2 ? '#c97b2d' : '#e09a45');
}
export function cakeSlice(g, x, y, s, col) {
  rr(g, x - s * 0.55, y - s * 0.62, s * 1.1, s * 0.62, 5); g.fillStyle = col; g.fill();
  g.fillStyle = '#fff6e8'; g.fillRect(x - s * 0.55, y - s * 0.42, s * 1.1, s * 0.14);
  ell(g, x, y - s * 0.66, s * 0.58, s * 0.16, '#fff6e8');
  circ(g, x, y - s * 0.86, s * 0.17, PAL.rose); line(g, x, y - s * 0.98, x + 5, y - s * 1.14, PAL.leaf, 2.6);
  ell(g, x, y + 3, s * 0.72, s * 0.13, 'rgba(255,246,225,.95)');
}
export function donut(g, x, y, s, icing) {
  circ(g, x, y, s * 0.55, '#e0a458'); circ(g, x, y - s * 0.05, s * 0.5, icing); circ(g, x, y - s * 0.05, s * 0.2, '#f7e3bd');
  const cols = [PAL.gold, PAL.sky, PAL.mint, '#fff'];
  for (let i = 0; i < 9; i++) { const a = i * 2.4; line(g, x + Math.cos(a) * s * 0.36, y - s * 0.05 + Math.sin(a) * s * 0.36, x + Math.cos(a) * s * 0.36 + 5, y - s * 0.05 + Math.sin(a) * s * 0.36 + 2, cols[i % 4], 2.6); }
}
export function cat(g, x, y, s, col, flip) {
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  ell(g, 0, -s * 0.32, s * 0.52, s * 0.36, col);
  circ(g, s * 0.48, -s * 0.72, s * 0.34, col);
  for (const dx of [0.28, 0.68]) { g.beginPath(); g.moveTo(dx * s - s * 0.13, -s * 0.95); g.lineTo(dx * s, -s * 1.28); g.lineTo(dx * s + s * 0.15, -s * 0.92); g.closePath(); g.fillStyle = col; g.fill(); }
  g.beginPath(); g.moveTo(-s * 0.48, -s * 0.4); g.quadraticCurveTo(-s * 1.05, -s * 0.75, -s * 0.9, -s * 1.25);
  g.strokeStyle = col; g.lineWidth = s * 0.17; g.lineCap = 'round'; g.stroke();
  circ(g, s * 0.58, -s * 0.76, s * 0.055, PAL.ink);
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.6;
  for (const dy of [-0.62, -0.52]) line(g, s * 0.72, dy * s, s * 1.02, dy * s - 3, 'rgba(255,255,255,.8)', 1.6);
  for (const dx of [-0.3, 0.3]) rr(g, dx * s - s * 0.09, -s * 0.3, s * 0.18, s * 0.3, 4), g.fillStyle = col, g.fill();
  g.restore();
}
export function person(g, x, y, s, shirt, skin, hat) {
  rr(g, x - s * 0.34, y - s * 1.15, s * 0.68, s * 1.15, s * 0.3); g.fillStyle = shirt; g.fill();
  circ(g, x, y - s * 1.42, s * 0.34, skin || '#c98a5a');
  if (hat) { ell(g, x, y - s * 1.62, s * 0.52, s * 0.13, hat); rr(g, x - s * 0.3, y - s * 1.95, s * 0.6, s * 0.36, 6); g.fillStyle = hat; g.fill(); }
  else { g.beginPath(); g.arc(x, y - s * 1.48, s * 0.35, Math.PI, 0); g.fillStyle = '#241207'; g.fill(); }
  circ(g, x - s * 0.12, y - s * 1.42, 2.4, PAL.ink); circ(g, x + s * 0.12, y - s * 1.42, 2.4, PAL.ink);
  g.beginPath(); g.arc(x, y - s * 1.3, s * 0.13, 0.25, Math.PI - 0.25); g.strokeStyle = PAL.ink; g.lineWidth = 2.2; g.stroke();
}
export function balloon(g, x, y, s, col) {
  ell(g, x, y, s * 0.72, s * 0.9, col);
  ell(g, x - s * 0.28, y - s * 0.35, s * 0.18, s * 0.3, 'rgba(255,255,255,.5)');
  g.beginPath(); g.moveTo(x - 5, y + s * 0.88); g.lineTo(x + 5, y + s * 0.88); g.lineTo(x, y + s * 1.05); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(x, y + s * 1.05); g.bezierCurveTo(x - 10, y + s * 1.5, x + 10, y + s * 1.9, x, y + s * 2.4);
  g.strokeStyle = 'rgba(40,20,10,.6)'; g.lineWidth = 1.8; g.stroke();
}
export function butterfly(g, x, y, s, col) {
  for (const d of [-1, 1]) {
    ell(g, x + d * s * 0.42, y - s * 0.25, s * 0.42, s * 0.3, col);
    ell(g, x + d * s * 0.36, y + s * 0.28, s * 0.34, s * 0.24, col);
    circ(g, x + d * s * 0.45, y - s * 0.28, s * 0.1, 'rgba(255,255,255,.8)');
  }
  ell(g, x, y, s * 0.11, s * 0.5, PAL.ink);
  line(g, x, y - s * 0.45, x - s * 0.3, y - s * 0.8, PAL.ink, 2);
  line(g, x, y - s * 0.45, x + s * 0.3, y - s * 0.8, PAL.ink, 2);
}
export function suitcase(g, x, y, w, h, col) {
  rr(g, x, y, w, h, 9); g.fillStyle = col; g.fill();
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + w * 0.16, y, 7, h); g.fillRect(x + w * 0.78, y, 7, h);
  rr(g, x + w / 2 - 17, y - 13, 34, 14, 6); g.strokeStyle = PAL.ink; g.lineWidth = 4; g.stroke();
  for (const [dx, dy, c] of [[0.3, 0.35, PAL.gold], [0.62, 0.6, PAL.sky], [0.42, 0.78, PAL.pink]])
    { rr(g, x + w * dx, y + h * dy, 17, 12, 3); g.fillStyle = c; g.fill(); }
}
export function wrench(g, x, y, s, col, ang) {
  g.save(); g.translate(x, y); g.rotate(ang || 0);
  rr(g, -s * 0.11, -s * 0.1, s * 0.22, s * 0.95, s * 0.1); g.fillStyle = col; g.fill();
  g.beginPath(); g.arc(0, -s * 0.32, s * 0.34, 0.7, Math.PI * 2 - 0.7); g.lineTo(0, -s * 0.32); g.closePath(); g.fill();
  g.restore();
}
export function keyShape(g, x, y, s, col) {
  circ(g, x, y, s * 0.34, 'rgba(0,0,0,0)');
  g.beginPath(); g.arc(x, y, s * 0.32, 0, 7); g.strokeStyle = col; g.lineWidth = s * 0.16; g.stroke();
  line(g, x + s * 0.3, y + s * 0.14, x + s * 1.05, y + s * 0.62, col, s * 0.16);
  line(g, x + s * 0.82, y + s * 0.47, x + s * 0.98, y + s * 0.3, col, s * 0.14);
  line(g, x + s * 1.02, y + s * 0.6, x + s * 1.18, y + s * 0.42, col, s * 0.14);
}
export function wateringCan(g, x, y, s, col) {
  rr(g, x - s * 0.5, y - s * 0.75, s, s * 0.75, 8); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(x - s * 0.45, y - s * 0.55); g.lineTo(x - s * 1.05, y - s * 1.05); g.lineTo(x - s * 0.9, y - s * 1.2); g.lineTo(x - s * 0.3, y - s * 0.75); g.closePath(); g.fill();
  ell(g, x - s * 1.02, y - s * 1.13, s * 0.2, s * 0.12, PAL.ink);
  g.beginPath(); g.arc(x + s * 0.55, y - s * 0.42, s * 0.34, -1.3, 1.3); g.strokeStyle = col; g.lineWidth = 6; g.stroke();
  g.beginPath(); g.arc(x, y - s * 0.75, s * 0.4, Math.PI, 0); g.strokeStyle = PAL.ink; g.lineWidth = 4; g.stroke();
}
export function priceTag(g, x, y, label, col) {
  g.save(); g.translate(x, y); g.rotate(-0.1);
  rr(g, -26, -13, 52, 26, 6); g.fillStyle = col || '#fff6e0'; g.fill();
  circ(g, -19, 0, 3.4, PAL.red);
  text(g, label, 4, 1, 14, PAL.ink);
  g.restore();
}
export function ferrisWheel(g, x, y, r, cols, cabins) {
  glow(g, x, y, r * 1.25, 'rgba(255,190,90,.14)');
  line(g, x, y, x - r * 0.62, y + r * 1.28, '#3a2415', 9);
  line(g, x, y, x + r * 0.62, y + r * 1.28, '#3a2415', 9);
  g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = '#ffd98a'; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.arc(x, y, r * 0.72, 0, 7); g.strokeStyle = 'rgba(255,217,138,.55)'; g.lineWidth = 3; g.stroke();
  for (let i = 0; i < cabins; i++) {
    const a = (i / cabins) * Math.PI * 2 + 0.35, cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r;
    line(g, x, y, cx, cy, 'rgba(255,217,138,.7)', 3);
    circ(g, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, 4, cols[i % cols.length]);
    rr(g, cx - 13, cy + 2, 26, 20, 6); g.fillStyle = cols[i % cols.length]; g.fill();
    rr(g, cx - 9, cy + 6, 18, 9, 3); g.fillStyle = 'rgba(255,250,225,.95)'; g.fill();
  }
  circ(g, x, y, 11, PAL.gold); circ(g, x, y, 5, PAL.red);
}
export function wallPattern(g, w, h, col, gap, dotR) {
  g.fillStyle = col;
  for (let y = gap / 2; y < h; y += gap) for (let x = ((y / gap) % 2) * gap / 2 + gap / 2; x < w; x += gap) {
    g.beginPath(); g.arc(x, y, dotR, 0, 7); g.fill();
  }
}
export function floorBoards(g, y, w, h, c1, c2) {
  g.fillStyle = c1; g.fillRect(0, y, w, h);
  g.strokeStyle = c2; g.lineWidth = 2.4;
  for (let x = 0; x <= w; x += 64) line(g, x, y, x - 26, y + h, c2, 2.4);
  line(g, 0, y + h * 0.45, w, y + h * 0.45, c2, 2);
  g.fillStyle = 'rgba(255,215,160,.13)'; g.fillRect(0, y, w, 6);
}
