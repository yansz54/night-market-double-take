// scenes-b.js — scenes 4-6: Rumah Kaca, Toko Roti, Kereta Malam.
// Same contract as scenes-a.js: paint densely, consult the difference-id set
// for the right panel, keep every hit circle on the thing that changed.
import * as P from './paint.js';
const { PAL } = P;
export const PW = 640, PH = 480;

// ---------------------------------------------------------------- Rumah Kaca
function drawKaca(g, alt) {
  const A = (id) => alt.has(id), r = P.rng(4404);
  P.grad(g, 0, 0, PW, PH, '#bfe8d8', '#7fbfa0');
  // glass roof panes
  g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 5;
  for (let i = 0; i <= 6; i++) P.line(g, i * 128 - 40, 0, i * 128 - 110, 170, 'rgba(255,255,255,.55)', 5);
  for (const y of [44, 96, 148]) P.line(g, 0, y, PW, y - 26, 'rgba(255,255,255,.5)', 5);
  P.glow(g, 540, 70, 130, 'rgba(255,240,170,.55)'); P.circ(g, 540, 70, 34, '#fff3b0');
  // hanging planters
  for (const [x, len, c] of [[80, 66, PAL.red], [196, 96, PAL.teal], [330, 60, PAL.gold], [452, 92, PAL.plum]]) {
    P.line(g, x, 0, x, len, 'rgba(60,40,20,.7)', 3);
    P.plantPot(g, x, len + 34, 30, c, PAL.leaf, x === 196 ? PAL.pink : null);
    for (let i = 0; i < 4; i++) { const vx = x - 24 + i * 16; g.beginPath(); g.moveTo(vx, len + 20); g.quadraticCurveTo(vx + 8, len + 66, vx - 4, len + 104); g.strokeStyle = PAL.leaf; g.lineWidth = 3; g.stroke(); P.ell(g, vx - 4, len + 104, 7, 11, PAL.mint); }
  }
  if (A('d1')) P.butterfly(g, 268, 120, 24, PAL.plum); // a purple butterfly arrived
  P.butterfly(g, 140, 190, 20, PAL.orange);
  P.butterfly(g, A('d2') ? 520 : 496, 210, 18, PAL.sky); // a butterfly fluttered sideways
  // back shelf of pots
  P.shelf(g, 16, 268, 608, '#6b4423');
  for (let i = 0; i < 9; i++) {
    const x = 52 + i * 68;
    if (A('d3') && i === 5) continue; // a pot was carried off
    P.plantPot(g, x, 268, 30, P.pick(r, ['#b5522d', PAL.teal, PAL.gold, PAL.plum, PAL.red]), PAL.leaf, i % 3 === 0 ? P.pick(r, [PAL.pink, PAL.rose, PAL.coral]) : null);
  }
  // middle bench
  P.tableTop(g, 60, 356, 520, PAL.wood);
  for (let i = 0; i < 6; i++) P.plantPot(g, 104 + i * 84, 356, 27, P.pick(r, [PAL.teal, '#b5522d', PAL.gold, PAL.red]), PAL.leaf, i % 2 ? PAL.pink : null);
  P.wateringCan(g, 566, 356, 34, A('d4') ? PAL.rose : PAL.teal); // the watering can turned pink
  P.jar(g, 66, 356, 34, PAL.gold, PAL.red);
  // front row: big plants, crates, tools
  P.plantPot(g, 70, 472, 46, '#b5522d', PAL.leaf, PAL.rose);
  P.plantPot(g, 180, 472, 40, PAL.teal, PAL.leaf, null);
  P.plantPot(g, A('d5') ? 316 : 288, 472, 44, PAL.gold, PAL.leaf, PAL.pink); // a big pot shuffled over
  P.plantPot(g, 452, 472, 42, PAL.plum, PAL.leaf, null);
  P.plantPot(g, 566, 472, 46, '#b5522d', PAL.leaf, PAL.coral);
  P.crate(g, 226, 420, 64, 44); P.fruitPile(g, 258, 420, 15, PAL.red, PAL.leaf);
  if (!A('d6')) P.cat(g, 392, 466, 28, '#e8e2d4'); // the white cat left the greenhouse
  P.signBoard(g, 252, 286, 136, 34, A('d7') ? 'ANGGREK' : 'MELATI', '#14524a', '#d9f5e6', 21);
  // seed packets + tools on the bench edge
  for (let i = 0; i < 5; i++) { P.rr(g, 118 + i * 30, 372, 24, 32, 3); g.fillStyle = P.pick(r, [PAL.red, PAL.gold, PAL.teal, PAL.pink, PAL.sky]); g.fill(); P.circ(g, 130 + i * 30, 384, 6, '#fff6e0'); }
  P.wrench(g, 500, 388, 30, '#8a6a42', 0.9);
  if (A('d8')) P.candle(g, 150, 356, 30, PAL.cream); // a candle appeared on the bench
  // string of tiny flags + extra blooms
  P.bunting(g, 0, 300, 220, 288, 24, [PAL.pink, PAL.gold, PAL.mint, PAL.sky]);
  P.bunting(g, 420, 288, 640, 302, 24, [PAL.mint, PAL.coral, PAL.gold, PAL.pink]);
  for (let i = 0; i < 14; i++) { const x = 20 + r() * 600, y = 428 + r() * 44; P.circ(g, x, y, 4.5, P.pick(r, [PAL.pink, PAL.gold, PAL.rose, '#fff'])); }
  if (!A('d9')) P.balloon(g, 606, 150, 20, PAL.coral); // a balloon escaped
  P.priceTag(g, 392, 322, A('d10') ? '45rb' : '25rb');
}
const kacaDiffs = [
  { id: 'd1', x: 268, y: 120, r: 38, label: 'a purple butterfly arrived' },
  { id: 'd2', x: 508, y: 210, r: 38, label: 'a blue butterfly fluttered sideways' },
  { id: 'd3', x: 392, y: 238, r: 40, label: 'a flower pot was carried off' },
  { id: 'd4', x: 556, y: 330, r: 42, label: 'the watering can turned pink' },
  { id: 'd5', x: 302, y: 430, r: 44, label: 'a big gold pot shuffled over' },
  { id: 'd6', x: 392, y: 440, r: 38, label: 'the white cat left the greenhouse' },
  { id: 'd7', x: 320, y: 303, r: 44, label: 'MELATI became ANGGREK' },
  { id: 'd8', x: 150, y: 330, r: 36, label: 'a candle appeared on the bench' },
  { id: 'd9', x: 606, y: 150, r: 38, label: 'a coral balloon escaped' },
  { id: 'd10', x: 392, y: 322, r: 34, label: 'the price tag rose 25rb to 45rb' },
];

// ----------------------------------------------------------------- Toko Roti
function drawRoti(g, alt) {
  const A = (id) => alt.has(id), r = P.rng(5505);
  P.grad(g, 0, 0, PW, PH, '#f7dfba', '#eec894');
  P.wallPattern(g, PW, 400, 'rgba(160,90,40,.12)', 42, 3);
  P.floorBoards(g, 412, PW, 68, '#a9713f', 'rgba(80,45,15,.5)');
  P.awning(g, 0, 0, PW, 40, PAL.red, PAL.cream);
  P.signBoard(g, 190, 56, 260, 48, A('d1') ? 'ROTI MANIS' : 'ROTI BAKAR', '#8f1d12', '#ffe9bd', 30);
  P.lantern(g, 70, 96, 22, PAL.gold); P.lantern(g, 570, 96, 22, PAL.coral);
  P.bulbString(g, 90, 130, 550, 130, 34, 15, [PAL.gold, PAL.coral, PAL.mint, PAL.sky], 5.5);
  // bread shelves
  P.shelf(g, 24, 216, 592, PAL.darkwood);
  for (let i = 0; i < 7; i++) { const x = 66 + i * 84; if (!(A('d2') && i === 3)) P.loaf(g, x, 216, 40, i % 2 ? '#c97b2d' : '#d98e3b'); }
  P.shelf(g, 24, 300, 592, PAL.darkwood);
  for (let i = 0; i < 8; i++) P.croissant(g, 58 + i * 76, 292, 30);
  for (let i = 0; i < 8; i++) P.priceTag(g, 58 + i * 76, 318, ['6rb', '7rb', '8rb'][i % 3]);
  // glass counter with cakes
  P.rr(g, 70, 348, 500, 96, 10); g.fillStyle = '#7a4a22'; g.fill();
  P.rr(g, 82, 358, 476, 52, 8); g.fillStyle = 'rgba(200,235,240,.55)'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; P.rr(g, 82, 358, 476, 52, 8); g.stroke();
  const cakes = [PAL.pink, PAL.choco || '#7a4a22', PAL.mint, PAL.gold, PAL.rose, PAL.sky];
  for (let i = 0; i < 6; i++) {
    if (A('d3') && i === 4) continue; // a cake slice was sold
    P.cakeSlice(g, 126 + i * 80, 406, 36, i === 2 && A('d4') ? PAL.plum : cakes[i]);
  }
  P.rr(g, 70, 416, 500, 28, 6); g.fillStyle = PAL.darkwood; g.fill();
  for (let i = 0; i < 6; i++) P.donut(g, 126 + i * 80, 430, 26, [PAL.rose, PAL.sky, PAL.gold, PAL.mint, PAL.plum, PAL.coral][i]);
  // oven + baker + extras
  P.clockFace(g, 96, 158, 30, PAL.darkwood, '#fff6e0', 6, A('d5') ? 45 : 15);
  P.person(g, 566, 344, 42, A('d6') ? PAL.teal : '#fff6e0', '#c98a5a', PAL.cream);
  if (!A('d7')) P.cat(g, 60, 468, 27, '#3a2c4a'); // the bakery cat slipped out
  P.crate(g, 500, 420, 76, 50); P.fruitPile(g, 538, 420, 16, PAL.orange);
  P.jar(g, 452, 344, 36, PAL.rose, PAL.gold);
  P.cup(g, 180, 344, 28, PAL.sky, true);
  if (A('d8')) P.balloon(g, 150, 140, 21, PAL.mint); // a mint balloon drifted in
  P.bunting(g, 200, 118, 440, 118, 22, [PAL.red, PAL.gold, PAL.teal, PAL.pink]);
  P.plantPot(g, 606, 468, 34, PAL.teal, PAL.leaf, PAL.pink);
  P.priceTag(g, 404, 196, A('d9') ? '15rb' : '12rb');
  if (!A('d10')) P.candle(g, 496, 344, 28, PAL.cream); // the counter candle vanished
}
const rotiDiffs = [
  { id: 'd1', x: 320, y: 80, r: 50, label: 'ROTI BAKAR became ROTI MANIS' },
  { id: 'd2', x: 318, y: 196, r: 42, label: 'a loaf was taken from the shelf' },
  { id: 'd3', x: 446, y: 386, r: 40, label: 'a cake slice was sold' },
  { id: 'd4', x: 286, y: 386, r: 40, label: 'the mint cake turned purple' },
  { id: 'd5', x: 96, y: 158, r: 38, label: 'the bakery clock jumped 30 minutes' },
  { id: 'd6', x: 566, y: 300, r: 44, label: "the baker's white shirt turned teal" },
  { id: 'd7', x: 60, y: 442, r: 38, label: 'the bakery cat slipped out' },
  { id: 'd8', x: 150, y: 140, r: 38, label: 'a mint balloon drifted in' },
  { id: 'd9', x: 404, y: 196, r: 34, label: 'the loaf tag rose 12rb to 15rb' },
  { id: 'd10', x: 496, y: 320, r: 36, label: 'the counter candle vanished' },
];

// --------------------------------------------------------------- Kereta Malam
function drawKereta(g, alt) {
  const A = (id) => alt.has(id), r = P.rng(6606);
  P.grad(g, 0, 0, PW, PH, '#3d2b4f', '#2a1c38');
  P.wallPattern(g, PW, 380, 'rgba(255,215,160,.06)', 44, 2.6);
  P.floorBoards(g, 420, PW, 60, '#4a2c17', 'rgba(20,10,4,.55)');
  // windows onto the night
  for (let i = 0; i < 3; i++) {
    const x = 34 + i * 208;
    P.windowPane(g, x, 40, 168, 150, '#141b4d', '#3a2b63', '#5d3a1a');
    g.save(); P.rr(g, x + 7, 47, 154, 136, 7); g.clip();
    for (let s = 0; s < 16; s++) P.circ(g, x + 14 + r() * 140, 54 + r() * 80, 1.6, 'rgba(255,244,200,.85)');
    if (i === 0) P.moon(g, x + 118, 84, 20);
    if (i === 1 && A('d1')) P.star(g, x + 44, 76, 12, '#ffeeb8'); // a star appeared outside
    g.fillStyle = '#1d1440';
    g.beginPath(); g.moveTo(x, 183); g.lineTo(x + 60, 128); g.lineTo(x + 118, 168); g.lineTo(x + 168, 138); g.lineTo(x + 168, 183); g.closePath(); g.fill();
    for (let s = 0; s < 7; s++) { P.rr(g, x + 16 + r() * 136, 150 + r() * 26, 8, 10, 2); g.fillStyle = '#ffd98a'; g.fill(); }
    g.restore();
    // curtains
    g.fillStyle = i === 1 && A('d2') ? PAL.teal : '#8f1d3a';
    g.beginPath(); g.moveTo(x, 40); g.lineTo(x + 40, 40); g.quadraticCurveTo(x + 18, 116, x + 34, 190); g.lineTo(x, 190); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x + 168, 40); g.lineTo(x + 128, 40); g.quadraticCurveTo(x + 150, 116, x + 134, 190); g.lineTo(x + 168, 190); g.closePath(); g.fill();
  }
  // luggage rack
  P.shelf(g, 24, 232, 592, PAL.darkwood);
  P.suitcase(g, 44, 182, 84, 50, PAL.teal);
  P.suitcase(g, 146, 190, 70, 42, PAL.red);
  if (!A('d3')) P.suitcase(g, 236, 186, 78, 46, PAL.gold); // a suitcase was taken down
  P.suitcase(g, 336, 190, 70, 42, PAL.plum);
  P.suitcase(g, 428, 182, 84, 50, '#7a4a22');
  P.plantPot(g, 556, 232, 28, '#b5522d', PAL.leaf, PAL.pink);
  P.bookRow(g, 586, 232, 3, 40, r);
  // tables with lamps, cups, plates
  for (let i = 0; i < 3; i++) {
    const x = 70 + i * 208;
    P.tableTop(g, x, 356, 150, '#7a4a22');
    P.rr(g, x + 8, 344, 134, 14, 6); g.fillStyle = '#fff3d6'; g.fill();
    P.line(g, x + 75, 344, x + 75, 300, PAL.ink, 5);
    g.beginPath(); g.moveTo(x + 48, 302); g.lineTo(x + 102, 302); g.lineTo(x + 88, 272); g.lineTo(x + 62, 272); g.closePath();
    g.fillStyle = i === 2 && A('d4') ? PAL.sky : PAL.coral; g.fill();
    P.glow(g, x + 75, 308, 56, 'rgba(255,205,110,.30)');
    P.cup(g, x + 34, 344, 27, [PAL.cream, PAL.sky, PAL.mint][i], true);
    if (!(A('d5') && i === 0)) P.cup(g, x + 116, 344, 27, [PAL.coral, PAL.gold, PAL.pink][i], true); // a cup was cleared
    P.cakeSlice(g, x + 75, 344, 26, [PAL.pink, PAL.gold, PAL.mint][i]);
  }
  // passengers
  P.person(g, 118, 462, 44, PAL.teal, '#c98a5a', PAL.gold);
  P.person(g, 326, 462, 44, A('d6') ? PAL.rose : PAL.blue, '#a86a3e', null); // a shirt changed colour
  P.person(g, 534, 462, 44, PAL.plum, '#c98a5a', PAL.cream);
  // signs, clock, extras
  P.signBoard(g, 252, 246, 136, 34, A('d7') ? 'SURABAYA' : 'JAKARTA', '#1d1440', '#ffd98a', 21);
  P.clockFace(g, 76, 262, 28, PAL.darkwood, '#fff6e0', 10, 10);
  P.lantern(g, 580, 276, 19, PAL.gold);
  if (!A('d8')) P.cat(g, 440, 466, 27, '#e08a3c'); // the train cat hid under a seat
  P.bulbString(g, 0, 16, 320, 8, 22, 10, [PAL.gold, PAL.pink, PAL.mint], 5);
  P.bulbString(g, 320, 8, 640, 16, 22, 10, [PAL.mint, PAL.gold, PAL.coral], 5);
  if (A('d9')) P.balloon(g, 200, 276, 19, PAL.sky); // a balloon bobbed into the carriage
  P.priceTag(g, 96, 300, A('d10') ? '35rb' : '20rb');
  for (let i = 0; i < 4; i++) P.jar(g, 208 + i * 25, 420, 26, P.pick(r, [PAL.gold, PAL.red, PAL.teal, PAL.orange]));
}
const keretaDiffs = [
  { id: 'd1', x: 286, y: 76, r: 38, label: 'a star appeared outside the window' },
  { id: 'd2', x: 326, y: 110, r: 46, label: 'the red curtains turned teal' },
  { id: 'd3', x: 275, y: 209, r: 44, label: 'the gold suitcase was taken down' },
  { id: 'd4', x: 561, y: 290, r: 40, label: 'a table lamp turned blue' },
  { id: 'd5', x: 186, y: 326, r: 36, label: 'a coral cup was cleared away' },
  { id: 'd6', x: 326, y: 416, r: 44, label: 'a blue shirt turned pink' },
  { id: 'd7', x: 320, y: 263, r: 46, label: 'JAKARTA became SURABAYA' },
  { id: 'd8', x: 440, y: 440, r: 38, label: 'the train cat hid under a seat' },
  { id: 'd9', x: 200, y: 276, r: 38, label: 'a balloon bobbed into the carriage' },
  { id: 'd10', x: 96, y: 300, r: 34, label: 'the menu tag rose 20rb to 35rb' },
];

export const SCENES_B = [
  { id: 'kaca', name: 'Rumah Kaca', sub: 'greenhouse', time: 140, draw: drawKaca, diffs: kacaDiffs },
  { id: 'roti', name: 'Toko Roti', sub: 'bakery', time: 130, draw: drawRoti, diffs: rotiDiffs },
  { id: 'kereta', name: 'Kereta Malam', sub: 'night train', time: 130, draw: drawKereta, diffs: keretaDiffs },
];
