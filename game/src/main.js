// main.js — Pasar Malam Double Take engine: scene state, guessing on either
// panel, streak scoring, countdown pressure, hints that pulse, a magnifier
// lens, full keyboard play, synthesised sound and deterministic screenshot
// states (?shot=1..4) that render real mid-game moments for the dossier.
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [$('panelL'), $('panelR')];
const bases = [document.createElement('canvas'), document.createElement('canvas')];
bases.forEach((c) => { c.width = 640; c.height = 480; });
const lens = $('lens'), lensG = lens.getContext('2d');

const state = {
  scene: 0, score: 0, streak: 0, best: +(localStorage.getItem('pm-double-take-best') || 0),
  per: SCENES.map(() => ({ found: new Set(), hints: 3, strikes: 0, timeLeft: 0, done: false, stars: 0 })),
  paused: false, over: false, lensOn: true, shot: 0,
  hintId: null, hintUntil: 0, missMark: null, cross: { panel: 1, x: 320, y: 240, show: false },
  lastTickSec: -1,
};
const cur = () => SCENES[state.scene];
const per = () => state.per[state.scene];
const fmt = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

function renderBases() {
  const scene = cur(), all = new Set(scene.diffs.map((d) => d.id));
  scene.draw(bases[0].getContext('2d'), new Set());
  scene.draw(bases[1].getContext('2d'), all);
}
function drawPanel(i, now) {
  const g = panels[i].getContext('2d');
  g.clearRect(0, 0, 640, 480);
  g.drawImage(bases[i], 0, 0);
  const scene = cur(), p = per();
  for (const d of scene.diffs) {
    if (!p.found.has(d.id)) continue;
    const pulse = 1 + Math.sin(now / 280) * 0.05;
    g.beginPath(); g.arc(d.x, d.y, d.r * pulse, 0, 7);
    g.strokeStyle = 'rgba(26,11,34,.85)'; g.lineWidth = 8; g.stroke();
    g.beginPath(); g.arc(d.x, d.y, d.r * pulse, 0, 7);
    g.strokeStyle = '#ffc93c'; g.lineWidth = 4.5; g.stroke();
    g.beginPath(); g.arc(d.x, d.y, d.r * pulse + 6, 0, 7);
    g.strokeStyle = 'rgba(255,201,60,.45)'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.arc(d.x + d.r * 0.72, d.y - d.r * 0.72, 11, 0, 7);
    g.fillStyle = '#2a9d8f'; g.fill(); g.strokeStyle = '#fff3d6'; g.lineWidth = 2.5; g.stroke();
    g.beginPath(); g.moveTo(d.x + d.r * 0.72 - 5, d.y - d.r * 0.72); g.lineTo(d.x + d.r * 0.72 - 1.5, d.y - d.r * 0.72 + 4.5);
    g.lineTo(d.x + d.r * 0.72 + 5.5, d.y - d.r * 0.72 - 4.5);
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke();
  }
  if (state.hintId && now < state.hintUntil) {
    const d = scene.diffs.find((x) => x.id === state.hintId);
    if (d && !p.found.has(d.id)) {
      const t = (now % 900) / 900;
      for (const [rad, alpha] of [[d.r + 14 + t * 46, 0.9 - t * 0.75], [d.r + 8, 0.95]]) {
        g.beginPath(); g.arc(d.x, d.y, rad, 0, 7);
        g.strokeStyle = `rgba(76,201,240,${alpha})`; g.lineWidth = 5; g.setLineDash([12, 9]); g.stroke(); g.setLineDash([]);
      }
    }
  }
  if (state.missMark && state.missMark.panel === i && now - state.missMark.at < 650) {
    const { x, y } = state.missMark, a = 1 - (now - state.missMark.at) / 650;
    g.strokeStyle = `rgba(232,69,44,${a})`; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 14, y - 14); g.lineTo(x + 14, y + 14); g.moveTo(x + 14, y - 14); g.lineTo(x - 14, y + 14); g.stroke();
  }
  if (state.cross.show && state.cross.panel === i) {
    const { x, y } = state.cross;
    g.strokeStyle = 'rgba(255,201,60,.95)'; g.lineWidth = 3;
    g.beginPath(); g.arc(x, y, 26, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(x - 36, y); g.lineTo(x - 12, y); g.moveTo(x + 12, y); g.lineTo(x + 36, y);
    g.moveTo(x, y - 36); g.lineTo(x, y - 12); g.moveTo(x, y + 12); g.lineTo(x, y + 36); g.stroke();
    g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fillStyle = '#ffc93c'; g.fill();
  }
}
function refreshHud() {
  const scene = cur(), p = per(), left = scene.diffs.length - p.found.size;
  $('bigLeft').innerHTML = `${left} <small>DIFFERENCE${left === 1 ? '' : 'S'} LEFT</small>`;
  $('hudFound').textContent = `${p.found.size}/${scene.diffs.length}`;
  $('hudScore').textContent = state.score.toLocaleString('en-US');
  $('hudStreak').textContent = `x${Math.max(1, state.streak)}`;
  $('streakPill').classList.toggle('hot', state.streak >= 3);
  $('hudStrikes').textContent = p.strikes;
  $('sceneName').textContent = `Scene ${state.scene + 1}/6 · ${scene.name} (${scene.sub})`;
  $('timerText').textContent = fmt(p.timeLeft);
  const bar = $('timerBar');
  bar.style.width = `${Math.max(0, Math.min(100, (p.timeLeft / scene.time) * 100))}%`;
  bar.classList.toggle('low', p.timeLeft <= 30);
  $('hintBtn').textContent = `Hint (${p.hints}) · −150`;
  $('hintBtn').disabled = p.hints <= 0 || state.over;
  document.querySelectorAll('.tab').forEach((el, i) => {
    el.classList.toggle('active', i === state.scene);
    el.classList.toggle('done', state.per[i].done);
    el.querySelector('span').textContent = `${state.per[i].found.size}/10 found${state.per[i].done ? ' · ' + '★'.repeat(state.per[i].stars) : ''}`;
  });
  const log = $('log'); log.innerHTML = '';
  const found = scene.diffs.filter((d) => p.found.has(d.id));
  for (const d of found.slice(-5)) {
    const li = document.createElement('li'); li.textContent = d.label;
    if (d === found[found.length - 1]) li.className = 'latest';
    log.appendChild(li);
  }
  if (!found.length) { const li = document.createElement('li'); li.textContent = 'nothing yet — ten differences are hiding in plain sight'; log.appendChild(li); }
  $('status').textContent = `${scene.name}: ${p.found.size} of ${scene.diffs.length} found, ${left} left, score ${state.score}, ${fmt(p.timeLeft)} on the clock.`;
}
function buildTabs() {
  const nav = $('tabs'); nav.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button'); b.className = 'tab';
    b.innerHTML = `<b>${i + 1}. ${s.name}</b><span>0/10 found</span>`;
    b.onclick = () => { sfx.click(); gotoScene(i); };
    nav.appendChild(b);
  });
}
function gotoScene(i) {
  state.scene = i; state.over = false; state.hintId = null; state.missMark = null;
  hideOverlay();
  if (per().timeLeft <= 0 && !per().done) per().timeLeft = cur().time;
  renderBases(); refreshHud();
}
function restartScene() {
  const p = per(); p.found.clear(); p.hints = 3; p.strikes = 0; p.timeLeft = cur().time; p.done = false; p.stars = 0;
  state.streak = 0; state.over = false; state.hintId = null; hideOverlay(); renderBases(); refreshHud();
}
function showOverlay(title, stars, text, btn, fn) {
  $('ovTitle').textContent = title;
  $('ovStars').textContent = stars;
  $('ovText').textContent = text;
  const b = $('ovBtn'); b.textContent = btn; b.onclick = fn;
  $('overlay').style.display = 'flex';
}
function hideOverlay() { $('overlay').style.display = 'none'; }
function sceneCleared() {
  const p = per(), scene = cur();
  p.done = true;
  const bonus = Math.round(p.timeLeft) * 5;
  state.score += bonus;
  p.stars = 1 + (p.hints >= 2 ? 1 : 0) + (p.timeLeft > scene.time * 0.35 && p.strikes <= 2 ? 1 : 0);
  state.over = true; sfx.win();
  if (state.score > state.best) { state.best = state.score; localStorage.setItem('pm-double-take-best', state.best); }
  refreshHud();
  const allDone = state.per.every((x) => x.done);
  const totalFound = state.per.reduce((n, x) => n + x.found.size, 0);
  if (allDone) {
    showOverlay('Campaign complete!', '★'.repeat(Math.min(5, Math.round(state.per.reduce((n, x) => n + x.stars, 0) / 18 * 5))),
      `All ${TOTAL_DIFFS} differences found across six scenes. Final score ${state.score.toLocaleString('en-US')} (best ${state.best.toLocaleString('en-US')}). The night market salutes your eyes.`,
      'Play again ↺', () => { state.per = SCENES.map(() => ({ found: new Set(), hints: 3, strikes: 0, timeLeft: 0, done: false, stars: 0 })); state.score = 0; state.streak = 0; gotoScene(0); });
  } else {
    showOverlay(`${scene.name} cleared!`, '★'.repeat(p.stars) + '☆'.repeat(3 - p.stars),
      `All 10 differences found with ${fmt(p.timeLeft)} to spare (+${bonus} time bonus). ${totalFound}/${TOTAL_DIFFS} found in the campaign so far.`,
      'Next scene →', () => gotoScene((state.scene + 1) % SCENES.length));
  }
}
function timeUp() {
  state.over = true; sfx.lose(); refreshHud();
  showOverlay('Time up!', '☆☆☆',
    `${per().found.size} of 10 differences found in ${cur().name}. The unfound ones stay hidden — for now.`,
    'Try this scene again ↺', restartScene);
}
function guess(panel, x, y) {
  if (state.paused || state.over || state.shot) return;
  const scene = cur(), p = per();
  // Nearest matching difference wins, so overlapping hit circles near each
  // other (a sign under its awning) never steal each other's clicks.
  const hit = scene.diffs
    .filter((d) => !p.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r + 8)
    .sort((a, b) => Math.hypot(x - a.x, y - a.y) - Math.hypot(x - b.x, y - b.y))[0];
  if (hit) {
    p.found.add(hit.id); state.streak++;
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained; sfx.found(state.streak);
    if (state.hintId === hit.id) state.hintId = null;
    refreshHud();
    if (p.found.size === scene.diffs.length) sceneCleared();
  } else if (!scene.diffs.some((d) => p.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r + 8)) {
    p.strikes++; state.streak = 0; p.timeLeft = Math.max(0, p.timeLeft - 5);
    state.missMark = { panel, x, y, at: performance.now() };
    panels[panel].classList.remove('shake'); void panels[panel].offsetWidth; panels[panel].classList.add('shake');
    sfx.wrong(); refreshHud();
    if (p.timeLeft <= 0) timeUp();
  }
}
function useHint() {
  const p = per();
  if (state.paused || state.over || state.shot || p.hints <= 0) return;
  const left = cur().diffs.filter((d) => !p.found.has(d.id));
  if (!left.length) return;
  p.hints--; state.score = Math.max(0, state.score - 150);
  state.hintId = left[Math.floor(Math.random() * left.length)].id;
  state.hintUntil = performance.now() + 2800;
  sfx.hint(); refreshHud();
}
// ---- pointer + magnifier ---------------------------------------------------
function panelPos(e, canvas) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) / r.width * 640, y: (e.clientY - r.top) / r.height * 480, r };
}
panels.forEach((canvas, i) => {
  canvas.addEventListener('click', (e) => { const { x, y } = panelPos(e, canvas); guess(i, x, y); });
  canvas.addEventListener('mousemove', (e) => {
    if (!state.lensOn) { lens.style.display = 'none'; return; }
    const { x, y } = panelPos(e, canvas), zoom = 2.3, view = 176 / zoom;
    lens.style.display = 'block';
    lens.style.left = `${e.clientX - 88}px`; lens.style.top = `${e.clientY - 88}px`;
    lensG.clearRect(0, 0, 176, 176);
    lensG.drawImage(panels[i], x - view / 2, y - view / 2, view, view, 0, 0, 176, 176);
    lensG.strokeStyle = 'rgba(255,201,60,.9)'; lensG.lineWidth = 2;
    lensG.beginPath(); lensG.moveTo(88, 66); lensG.lineTo(88, 110); lensG.moveTo(66, 88); lensG.lineTo(110, 88); lensG.stroke();
  });
  canvas.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
});
function placeLens(panel, x, y) { // deterministic lens for screenshot states
  const r = panels[panel].getBoundingClientRect(), zoom = 2.3, view = 176 / zoom;
  lens.style.display = 'block';
  lens.style.left = `${r.left + x / 640 * r.width - 88}px`;
  lens.style.top = `${r.top + y / 480 * r.height - 88}px`;
  lensG.clearRect(0, 0, 176, 176);
  lensG.drawImage(panels[panel], x - view / 2, y - view / 2, view, view, 0, 0, 176, 176);
  lensG.strokeStyle = 'rgba(255,201,60,.9)'; lensG.lineWidth = 2;
  lensG.beginPath(); lensG.moveTo(88, 66); lensG.lineTo(88, 110); lensG.moveTo(66, 88); lensG.lineTo(110, 88); lensG.stroke();
}
// ---- controls ----------------------------------------------------------------
function togglePause() {
  if (state.over) return;
  state.paused = !state.paused;
  $('pauseBtn').textContent = state.paused ? 'Resume (P)' : 'Pause (P)';
  if (state.paused) showOverlay('Paused', '❚❚', 'The clock is stopped. The differences are not going anywhere.', 'Resume', togglePause);
  else hideOverlay();
}
$('hintBtn').onclick = useHint;
$('lensBtn').onclick = () => { state.lensOn = !state.lensOn; $('lensBtn').textContent = `Magnifier: ${state.lensOn ? 'ON' : 'OFF'}`; if (!state.lensOn) lens.style.display = 'none'; };
$('pauseBtn').onclick = togglePause;
$('muteBtn').onclick = () => { $('muteBtn').textContent = `Sound: ${sfx.toggleMute() ? 'OFF' : 'ON'}`; };
document.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase(), c = state.cross;
  if (k === 'tab') { e.preventDefault(); c.panel = 1 - c.panel; c.show = true; }
  else if (k.startsWith('arrow')) {
    e.preventDefault(); c.show = true;
    const step = e.shiftKey ? 8 : 22;
    if (k === 'arrowleft') c.x = Math.max(10, c.x - step);
    if (k === 'arrowright') c.x = Math.min(630, c.x + step);
    if (k === 'arrowup') c.y = Math.max(10, c.y - step);
    if (k === 'arrowdown') c.y = Math.min(470, c.y + step);
  }
  else if (k === 'enter' || k === ' ') { e.preventDefault(); guess(c.panel, c.x, c.y); }
  else if (k === 'h') useHint();
  else if (k === 'l') $('lensBtn').click();
  else if (k === 'p') togglePause();
  else if (k === 'r') restartScene();
  else if (k === 'm') $('muteBtn').click();
  else if (k >= '1' && k <= '6') gotoScene(+k - 1);
});
// ---- screenshot states: real mid-game moments, frozen deterministically -----
function applyShot(n) {
  state.shot = n;
  const setups = {
    1: { scene: 0, found: ['d2', 'd5', 'd6', 'd7'], score: 1250, streak: 4, time: 107, hints: 2, strikes: 1 },
    2: { scene: 1, found: ['d8', 'd7', 'd3'], score: 980, streak: 2, time: 118, hints: 1, strikes: 0, hint: 'd2', lensAt: [1, 104, 104] },
    3: { scene: 4, found: ['d1', 'd2', 'd4', 'd5', 'd9', 'd6', 'd3', 'd10'], score: 2640, streak: 6, time: 52, hints: 1, strikes: 1 },
    4: { scene: 5, found: ['d7', 'd2', 'd4', 'd6', 'd3'], score: 1730, streak: 3, time: 81, hints: 2, strikes: 0, lensAt: [0, 118, 112] },
  };
  const s = setups[n]; if (!s) return;
  state.scene = s.scene; state.score = s.score; state.streak = s.streak;
  const p = per();
  p.found = new Set(s.found); p.hints = s.hints; p.strikes = s.strikes; p.timeLeft = s.time;
  if (n === 3) { state.per[0].found = new Set(cur().diffs.map((d) => d.id)); state.per[0].done = true; state.per[0].stars = 3;
    state.per[1].done = true; state.per[1].stars = 2; state.per[1].found = new Set(SCENES[1].diffs.map((d) => d.id)); }
  if (s.hint) { state.hintId = s.hint; state.hintUntil = performance.now() + 60000; }
  renderBases(); refreshHud();
  drawPanel(0, 1200); drawPanel(1, 1200);
  if (s.lensAt) placeLens(...s.lensAt);
}
// ---- main loop -----------------------------------------------------------------
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (!state.paused && !state.over && !state.shot) {
    const p = per();
    p.timeLeft -= dt;
    const sec = Math.ceil(p.timeLeft);
    if (sec !== state.lastTickSec) { state.lastTickSec = sec; if (sec <= 10 && sec > 0) sfx.tick(); refreshHud(); }
    if (p.timeLeft <= 0) { p.timeLeft = 0; timeUp(); }
  }
  drawPanel(0, now); drawPanel(1, now);
  requestAnimationFrame(loop);
}
buildTabs();
const shotParam = +(new URLSearchParams(location.search).get('shot') || (location.hash.match(/shot=(\d)/) || [])[1] || 0);
if (shotParam >= 1 && shotParam <= 4) applyShot(shotParam);
else {
  const sceneParam = +(new URLSearchParams(location.search).get('scene') || 1);
  state.scene = Math.min(6, Math.max(1, sceneParam)) - 1;
  per().timeLeft = cur().time; renderBases(); refreshHud();
}
requestAnimationFrame(loop);
