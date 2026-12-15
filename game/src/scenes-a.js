// scenes-a.js — scenes 1-3: Pasar Malam, Bengkel Jam, Warung Kopi.
// Every scene paints the same dense picture twice; the right panel passes a set
// of difference ids and each painter consults it, so a difference is drawn
// exactly where its hit circle sits in both panels. Panel space is 640x480.
import * as P from './paint.js';
const { PAL } = P;
export const PW = 640, PH = 480;

// ---------------------------------------------------------------- Pasar Malam
function drawPasar(g, alt) {
  const A = (id) => alt.has(id), r = P.rng(1101);
  P.grad(g, 0, 0, PW, PH, '#1d1440', '#4a1e4d');
  for (let i = 0; i < 70; i++) { const x = r() * PW, y = r() * 210; P.circ(g, x, y, r() * 1.9 + 0.7, `rgba(255,244,200,${0.35 + r() * 0.6})`); }
  if (A('d5')) P.star(g, 468, 44, 13, '#ffeeb8'); // a star appeared beside the moon
  P.moon(g, 548, 62, 30);
  P.ferrisWheel(g, 492, 168, 104, [PAL.red, PAL.teal, PAL.gold, PAL.pink, PAL.sky], 8);
  // distant rooftops
  g.fillStyle = '#2a1745';
  for (const [x, w, h] of [[0, 120, 70], [110, 90, 52], [196, 130, 82], [560, 90, 60]]) {
    g.fillRect(x, 300 - h, w, h + 40);
    g.beginPath(); g.moveTo(x - 6, 300 - h); g.lineTo(x + w / 2, 300 - h - 30); g.lineTo(x + w + 6, 300 - h); g.closePath(); g.fill();
    for (let i = 0; i < 6; i++) P.rr(g, x + 10 + r() * (w - 26), 300 - h + 12 + r() * (h - 24), 11, 14, 2), g.fillStyle = r() > 0.4 ? '#ffd98a' : '#3a2560', g.fill(), g.fillStyle = '#2a1745';
  }
  P.bulbString(g, -10, 66, 330, 30, 46, 13, [PAL.gold, PAL.coral, PAL.sky, PAL.mint], 6);
  P.bulbString(g, 300, 26, 650, 84, 52, 13, [PAL.pink, PAL.gold, PAL.teal, PAL.coral], 6);
  P.bunting(g, 8, 128, 300, 108, 34, [PAL.red, PAL.gold, PAL.teal, PAL.pink, PAL.sky]);
  P.bunting(g, 330, 116, 636, 140, 36, [PAL.teal, PAL.pink, PAL.gold, PAL.red, PAL.mint]);
  // ground
  P.grad(g, 0, 392, PW, 88, '#3d1d33', '#241024');
  for (let i = 0; i < 26; i++) P.ell(g, r() * PW, 402 + r() * 70, 16 + r() * 26, 4.5, 'rgba(255,190,110,.10)');
  // left stall: sate grill
  P.rr(g, 22, 238, 196, 168, 8); g.fillStyle = '#6b3418'; g.fill();
  P.awning(g, 12, 196, 216, 34, A('d10') ? PAL.teal : PAL.red, PAL.cream);
  P.signBoard(g, 44, 242, 150, 40, A('d2') ? 'SOTO AYAM' : 'SATE AYAM', '#8f1d12', '#ffe9bd', 25);
  P.lantern(g, 52, 322, 21, A('d1') ? PAL.sky : PAL.red);
  P.lantern(g, 196, 322, 21, PAL.gold);
  // grill with skewers
  P.rr(g, 66, 352, 116, 26, 6); g.fillStyle = '#2e2a33'; g.fill();
  for (let i = 0; i < 6; i++) {
    const x = 78 + i * 19; P.line(g, x, 352, x + 4, 318, '#d9c9a8', 2.6);
    for (let j = 0; j < 3; j++) P.rr(g, x - 5 + j, 326 + j * 9, 13, 8, 3), g.fillStyle = j % 2 ? '#a8501f' : '#c96a2b', g.fill();
    P.glow(g, x + 2, 350, 15, 'rgba(255,120,40,.35)');
  }
  for (let i = 0; i < 5; i++) { const x = 84 + i * 24; g.beginPath(); g.moveTo(x, 330); g.bezierCurveTo(x - 7, 306, x + 7, 296, x, 274); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 3.4; g.stroke(); }
  P.priceTag(g, 176, 392, A('d8') ? '8rb' : '5rb');
  P.crate(g, 26, 410, 74, 52); P.fruitPile(g, 63, 410, 17, A('d6') ? PAL.rose : PAL.orange);
  P.crate(g, 108, 424, 66, 40); P.fruitPile(g, 141, 424, 14, PAL.green, PAL.leaf);
  if (!A('d3')) P.cat(g, 205, 452, 30, '#3a2c4a'); // the stall cat slipped away
  // middle drinks cart
  P.rr(g, 248, 286, 150, 120, 8); g.fillStyle = '#14524a'; g.fill();
  P.awning(g, 240, 248, 166, 30, PAL.teal, PAL.cream);
  P.signBoard(g, 262, 292, 122, 34, 'ES TEH · KOPI', '#0d3b34', '#c9f2e2', 20);
  for (let i = 0; i < 7; i++) P.bottle(g, 266 + i * 19, 378, 30, P.pick(r, [PAL.sky, PAL.coral, PAL.gold, PAL.mint, PAL.pink]));
  P.kettle(g, 372, 404, 30, '#c8ccd4');
  P.cup(g, 282, 404, 26, PAL.cream, true); P.cup(g, 322, 404, 26, PAL.coral, true);
  P.lantern(g, 322, 214, 24, PAL.pink);
  P.lantern(g, A('d9') ? 428 : 402, 226, 19, PAL.teal); // a lantern drifted sideways
  // right stall: bakso
  P.rr(g, 438, 262, 186, 144, 8); g.fillStyle = '#5d2a52'; g.fill();
  P.awning(g, 428, 222, 206, 32, PAL.plum, PAL.gold);
  P.signBoard(g, 466, 268, 130, 38, 'BAKSO SAPI', '#3c1740', '#ffd98a', 24);
  P.ell(g, 496, 352, 34, 13, '#d8dde6'); P.ell(g, 496, 346, 30, 11, '#f2e3c2');
  for (let i = 0; i < 5; i++) P.circ(g, 478 + i * 10, 343 - (i % 2) * 5, 7.5, '#b98a5e');
  P.ell(g, 566, 352, 34, 13, '#d8dde6'); P.ell(g, 566, 346, 30, 11, '#f2e3c2');
  for (let i = 0; i < 5; i++) P.circ(g, 548 + i * 10, 343 - (i % 2) * 5, 7.5, '#b98a5e');
  for (let i = 0; i < 6; i++) P.jar(g, 458 + i * 27, 402, 26, P.pick(r, [PAL.red, PAL.gold, PAL.teal, PAL.orange]));
  P.lantern(g, 606, 330, 20, PAL.coral);
  if (A('d4')) P.balloon(g, 420, 150, 26, PAL.rose); // a balloon floated in
  // crowd
  const folks = [[150, 478, 34, PAL.teal, PAL.gold], [252, 480, 38, PAL.coral, null], [352, 478, 34, A('d7') ? PAL.blue : PAL.pink, PAL.cream], [448, 480, 38, PAL.gold, PAL.red], [556, 478, 34, PAL.mint, null]];
  for (const [x, y, s, shirt, hat] of folks) { P.shadow(g, x, y - 2, s * 0.7); P.person(g, x, y, s, shirt, '#c98a5a', hat); }
  P.balloon(g, 120, 300, 22, PAL.sky); P.balloon(g, 92, 322, 18, PAL.gold);
}
const pasarDiffs = [
  { id: 'd1', x: 52, y: 322, r: 36, label: 'the red lantern turned blue' },
  { id: 'd2', x: 119, y: 262, r: 44, label: 'SATE AYAM became SOTO AYAM' },
  { id: 'd3', x: 205, y: 428, r: 38, label: 'the stall cat slipped away' },
  { id: 'd4', x: 420, y: 150, r: 40, label: 'a pink balloon floated in' },
  { id: 'd5', x: 468, y: 44, r: 32, label: 'a bright star appeared by the moon' },
  { id: 'd6', x: 63, y: 392, r: 40, label: 'the oranges turned into red apples' },
  { id: 'd7', x: 352, y: 442, r: 40, label: 'a pink shirt turned blue' },
  { id: 'd8', x: 176, y: 392, r: 34, label: 'the price tag jumped 5rb to 8rb' },
  { id: 'd9', x: 415, y: 226, r: 40, label: 'a teal lantern drifted sideways' },
  { id: 'd10', x: 120, y: 212, r: 46, label: 'the sate awning turned teal' },
];

// --------------------------------------------------------------- Bengkel Jam
function drawBengkel(g, alt) {
  const A = (id) => alt.has(id), r = P.rng(2202);
  P.grad(g, 0, 0, PW, PH, '#4a2c17', '#33200f');
  P.wallPattern(g, PW, 400, 'rgba(255,205,140,.07)', 44, 3);
  P.floorBoards(g, 402, PW, 78, '#5d3a1a', 'rgba(30,16,5,.55)');
  // big wall clocks
  P.clockFace(g, 96, 96, 58, PAL.darkwood, '#fff6e0', 7, A('d1') ? 50 : 25);
  P.clockFace(g, 238, 74, 42, PAL.teal, '#eafaf2', 4, 10);
  P.clockFace(g, 356, 88, 50, PAL.plum, '#fdf0ff', 11, 5);
  P.clockFace(g, 486, 70, 38, PAL.red, '#fff1e6', 2, 40);
  P.clockFace(g, 582, 104, 46, PAL.gold, '#fffbe8', 9, 15);
  // cuckoo clock
  P.rr(g, 150, 150, 84, 96, 8); g.fillStyle = '#7a4a22'; g.fill();
  g.beginPath(); g.moveTo(142, 152); g.lineTo(192, 112); g.lineTo(242, 152); g.closePath(); g.fillStyle = '#5d3a1a'; g.fill();
  P.rr(g, 176, 126, 32, 30, 5); g.fillStyle = '#2b1a12'; g.fill();
  if (!A('d2')) { P.ell(g, 192, 140, 11, 8, PAL.sky); P.circ(g, 201, 133, 6, PAL.sky); P.line(g, 206, 133, 214, 136, PAL.orange, 3); }
  P.clockFace(g, 192, 196, 30, PAL.darkwood, '#fff6e0', 6, 0);
  P.line(g, 176, 246, 176, 292, '#c9a86a', 3); P.ell(g, 176, 300, 8, 13, PAL.gold);
  P.line(g, 208, 246, 208, 292, '#c9a86a', 3); P.ell(g, 208, 300, 8, 13, PAL.gold);
  // gears on the wall
  P.gear(g, 300, 176, 34, '#c9a86a', 10); P.gear(g, 356, 196, 24, '#9a7b4f', 8);
  P.gear(g, 420, 168, A('d3') ? 40 : 27, '#b08d57', 9); // a gear grew
  P.gear(g, 66, 216, 26, '#8a6a42', 8); P.gear(g, 540, 196, 30, '#c9a86a', 10);
  P.gear(g, 596, 240, 20, '#9a7b4f', 8);
  // shelves of clocks, bottles, books
  P.shelf(g, 24, 300, 250); P.shelf(g, 330, 292, 286);
  for (let i = 0; i < 4; i++) P.clockFace(g, 56 + i * 56, 272, 24, P.pick(r, [PAL.red, PAL.teal, PAL.plum, PAL.gold]), '#fff6e0', 1 + i * 2, i * 13);
  P.bookRow(g, 356, 292, 7, 52, r);
  for (let i = 0; i < 4; i++) P.bottle(g, 500 + i * 30, 292, 38, P.pick(r, [PAL.teal, PAL.coral, PAL.sky, PAL.mint]));
  P.shelf(g, 24, 384, 300); P.shelf(g, 356, 378, 260);
  for (let i = 0; i < 6; i++) P.jar(g, 52 + i * 42, 384, 34, P.pick(r, [PAL.gold, PAL.red, PAL.teal, PAL.orange, PAL.plum]));
  P.bookRow(g, 380, 378, 6, 48, r);
  if (!A('d4')) P.candle(g, 560, 378, 34, PAL.cream); // the candle went out and vanished
  P.candle(g, 596, 378, 26, PAL.pink);
  // workbench
  P.tableTop(g, 150, 404, 340, PAL.wood);
  P.clockFace(g, 216, 376, 30, PAL.darkwood, '#fff6e0', 8, 20);
  P.gear(g, 300, 392, 17, '#c9a86a', 8); P.gear(g, 336, 396, 12, '#9a7b4f', 7);
  P.wrench(g, 392, 386, 34, '#c8ccd4', A('d5') ? 2.4 : 0.8); // the wrench flipped over
  P.keyShape(g, 428, 380, 30, PAL.gold);
  if (A('d6')) P.keyShape(g, 452, 404, 22, '#c8ccd4'); // a second key appeared
  P.cup(g, 178, 402, 26, PAL.teal, true);
  // lamp + signs + extras
  P.line(g, 320, 0, 320, 40, '#241207', 4);
  g.beginPath(); g.moveTo(288, 74); g.lineTo(352, 74); g.lineTo(334, 40); g.lineTo(306, 40); g.closePath(); g.fillStyle = A('d7') ? PAL.red : PAL.teal; g.fill();
  P.glow(g, 320, 84, 74, 'rgba(255,205,110,.30)'); P.circ(g, 320, 78, 9, '#ffe9a8');
  P.signBoard(g, 452, 238, 164, 38, A('d8') ? 'JAM & ARLOJI' : 'SERVIS JAM', '#2b1a12', '#ffd98a', 23);
  P.plantPot(g, 52, 470, 34, '#b5522d', PAL.leaf, PAL.pink);
  P.plantPot(g, 592, 470, 34, PAL.teal, PAL.leaf, null);
  if (!A('d9')) P.cat(g, 520, 462, 30, '#e08a3c', true); // the workshop cat wandered off
  P.suitcase(g, 84, 428, 66, 46, PAL.plum);
  P.bulbString(g, 0, 18, 210, 8, 26, 8, [PAL.gold, PAL.coral, PAL.mint], 5);
  P.bulbString(g, 430, 8, 640, 22, 26, 8, [PAL.mint, PAL.gold, PAL.pink], 5);
  if (A('d10')) P.balloon(g, 116, 330, 20, PAL.sky); // a balloon snuck into the workshop
}
const bengkelDiffs = [
  { id: 'd1', x: 96, y: 96, r: 52, label: 'the big clock jumped 25 minutes' },
  { id: 'd2', x: 192, y: 140, r: 36, label: 'the cuckoo bird vanished' },
  { id: 'd3', x: 420, y: 168, r: 44, label: 'a brass gear grew bigger' },
  { id: 'd4', x: 560, y: 352, r: 36, label: 'the tall candle disappeared' },
  { id: 'd5', x: 392, y: 386, r: 38, label: 'the wrench flipped over' },
  { id: 'd6', x: 458, y: 396, r: 36, label: 'a silver key appeared' },
  { id: 'd7', x: 320, y: 58, r: 40, label: 'the lamp shade turned red' },
  { id: 'd8', x: 534, y: 257, r: 48, label: 'SERVIS JAM became JAM & ARLOJI' },
  { id: 'd9', x: 520, y: 438, r: 38, label: 'the ginger cat wandered off' },
  { id: 'd10', x: 116, y: 330, r: 38, label: 'a blue balloon snuck in' },
];

// ---------------------------------------------------------------- Warung Kopi
function drawWarung(g, alt) {
  const A = (id) => alt.has(id), r = P.rng(3303);
  P.grad(g, 0, 0, PW, PH, '#173f35', '#0f2c25');
  P.wallPattern(g, PW, 400, 'rgba(255,235,190,.06)', 40, 2.6);
  P.floorBoards(g, 408, PW, 72, '#6b4423', 'rgba(30,16,5,.5)');
  // menu board
  P.rr(g, 218, 26, 204, 128, 10); g.fillStyle = '#20302a'; g.fill();
  g.strokeStyle = PAL.wood; g.lineWidth = 7; P.rr(g, 218, 26, 204, 128, 10); g.stroke();
  P.text(g, '— MENU —', 320, 48, 21, PAL.gold);
  const menu = [['KOPI TUBRUK', A('d1') ? '12rb' : '8rb'], ['ES TEH', '5rb'], ['INDOMIE', '10rb'], ['PISANG GORENG', '7rb']];
  menu.forEach(([name, price], i) => {
    P.text(g, name, 238, 76 + i * 21, 15.5, '#f4ead2', 'left', 700);
    P.text(g, price, 404, 76 + i * 21, 15.5, PAL.gold, 'right', 800);
  });
  // shelves both sides
  for (const sx of [18, 448]) {
    P.shelf(g, sx, 108, 174); P.shelf(g, sx, 196, 174); P.shelf(g, sx, 284, 174);
  }
  for (let i = 0; i < 5; i++) P.jar(g, 44 + i * 34, 108, 34, P.pick(r, [PAL.gold, PAL.red, PAL.teal, PAL.orange, PAL.pink]));
  for (let i = 0; i < 5; i++) P.bottle(g, 474 + i * 34, 108, 40, P.pick(r, [PAL.sky, PAL.coral, PAL.mint, PAL.gold, PAL.plum]));
  for (let i = 0; i < 5; i++) P.cup(g, 46 + i * 35, 196, 30, P.pick(r, [PAL.cream, PAL.coral, PAL.sky, PAL.gold, PAL.mint]), false);
  P.bookRow(g, 466, 196, 8, 50, r);
  for (let i = 0; i < 4; i++) P.jar(g, 48 + i * 42, 284, 36, P.pick(r, [PAL.teal, PAL.orange, PAL.rose, PAL.gold]));
  for (let i = 0; i < 4; i++) P.bottle(g, 478 + i * 40, 284, 42, P.pick(r, [PAL.red, PAL.teal, PAL.sky, PAL.coral]));
  if (!A('d2')) P.plantPot(g, 196, 284, 26, '#b5522d', PAL.leaf, PAL.pink); // a plant was taken away
  // hanging lamps + lanterns
  P.lantern(g, 206, 74, 17, PAL.coral); P.lantern(g, 434, 74, 17, PAL.gold);
  for (const [x, c] of [[110, PAL.gold], [530, PAL.gold]]) {
    P.line(g, x, 0, x, 34, '#160d06', 4);
    g.beginPath(); g.moveTo(x - 30, 66); g.lineTo(x + 30, 66); g.lineTo(x + 14, 34); g.lineTo(x - 14, 34); g.closePath(); g.fillStyle = c; g.fill();
    P.glow(g, x, 74, 62, 'rgba(255,205,110,.28)'); P.circ(g, x, 70, 8, '#ffe9a8');
  }
  P.lantern(g, A('d3') ? 76 : 52, 330, 20, PAL.red); // a lantern slid along the wall
  P.lantern(g, 592, 330, 20, PAL.teal);
  P.bulbString(g, 0, 150, 200, 138, 30, 9, [PAL.gold, PAL.mint, PAL.coral], 5);
  P.bulbString(g, 440, 138, 640, 152, 30, 9, [PAL.coral, PAL.gold, PAL.sky], 5);
  // counter
  P.rr(g, 120, 330, 400, 92, 8); g.fillStyle = '#7a4a22'; g.fill();
  P.rr(g, 108, 316, 424, 20, 7); g.fillStyle = PAL.wood; g.fill();
  for (let i = 0; i < 8; i++) P.rr(g, 136 + i * 48, 348, 34, 58, 5), g.fillStyle = i % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,220,170,.10)', g.fill();
  P.kettle(g, 196, 316, 40, A('d4') ? PAL.red : '#c8ccd4'); // the kettle turned red
  P.cup(g, 268, 316, 32, PAL.cream, true);
  P.cup(g, 330, 316, 32, A('d5') ? PAL.plum : PAL.sky, true); // a cup changed colour
  if (!A('d6')) P.cup(g, 392, 316, 32, PAL.coral, true); // a cup was cleared away
  P.jar(g, 452, 316, 38, '#6b3a1a', PAL.gold);
  P.cakeSlice(g, 500, 316, 34, PAL.pink);
  // stools + people
  const stools = [[150, PAL.red], [250, PAL.teal], [350, PAL.gold], [450, PAL.plum]];
  stools.forEach(([x, c], i) => { if (!(A('d7') && i === 2)) P.stool(g, x, 438, 30, c); }); // a stool vanished
  P.person(g, 250, 452, 40, PAL.coral, '#c98a5a', PAL.cream);
  P.person(g, 450, 452, 40, A('d8') ? PAL.teal : PAL.gold, '#a86a3e', null); // a shirt changed colour
  // window with night street
  P.signBoard(g, 12, 356, 106, 44, A('d9') ? 'BUKA 24 JAM' : 'BUKA', '#8f1d12', '#ffe9bd', A('d9') ? 16 : 24);
  P.crate(g, 540, 416, 80, 54); P.fruitPile(g, 580, 416, 17, PAL.gold);
  if (A('d10')) P.cat(g, 86, 468, 28, '#2e2a33'); // a black cat padded in
  P.clockFace(g, 320, 196, 34, PAL.darkwood, '#fff6e0', 9, 30);
  P.bunting(g, 190, 238, 450, 238, 30, [PAL.red, PAL.gold, PAL.teal, PAL.pink, PAL.sky, PAL.mint]);
}
const warungDiffs = [
  { id: 'd1', x: 392, y: 76, r: 38, label: 'kopi tubruk rose 8rb to 12rb' },
  { id: 'd2', x: 196, y: 252, r: 38, label: 'the shelf plant was taken away' },
  { id: 'd3', x: 64, y: 330, r: 40, label: 'a red lantern slid sideways' },
  { id: 'd4', x: 196, y: 292, r: 42, label: 'the steel kettle turned red' },
  { id: 'd5', x: 330, y: 296, r: 36, label: 'the blue cup turned purple' },
  { id: 'd6', x: 392, y: 296, r: 36, label: 'a coral cup was cleared away' },
  { id: 'd7', x: 350, y: 448, r: 40, label: 'the gold stool vanished' },
  { id: 'd8', x: 450, y: 414, r: 42, label: 'a gold shirt turned teal' },
  { id: 'd9', x: 67, y: 378, r: 42, label: 'BUKA became BUKA 24 JAM' },
  { id: 'd10', x: 86, y: 442, r: 38, label: 'a black cat padded in' },
];

export const SCENES_A = [
  { id: 'pasar', name: 'Pasar Malam', sub: 'night market', time: 150, draw: drawPasar, diffs: pasarDiffs },
  { id: 'bengkel', name: 'Bengkel Jam', sub: 'clock workshop', time: 150, draw: drawBengkel, diffs: bengkelDiffs },
  { id: 'warung', name: 'Warung Kopi', sub: 'coffee stall', time: 140, draw: drawWarung, diffs: warungDiffs },
];
