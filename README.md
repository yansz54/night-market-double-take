# Pasar Malam Double Take: 6 dense scenes, 60 fair differences, magnifier, streaks, hints, ticking clock

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yansz54/night-market-double-take/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yansz54/night-market-double-take/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game set in the warm, crowded corners of Indonesia at
night: a **Pasar Malam** (night market with a ferris wheel, sate grill and
bakso stall), a **Bengkel Jam** (clockmaker's workshop), a **Warung Kopi**
(coffee stall), a **Rumah Kaca** (greenhouse), a **Toko Roti** (bakery) and a
**Kereta Malam** (night-train dining car). Every scene is painted entirely in
code on canvas — dozens of lanterns, jars, clocks, cakes and cats per panel —
and hides exactly **10 differences**: things removed, added, recoloured,
moved, resized, flipped, re-priced and re-labelled (SATE AYAM quietly becomes
SOTO AYAM; JAKARTA becomes SURABAYA).

## How to play

- Click **either** picture where the two differ. A gold ring marks the find in
  both panels and the found-log names what changed.
- A miss costs **5 seconds** and breaks your streak. Consecutive finds build a
  streak multiplier on your score.
- Each scene runs against a shrinking clock (2:30 down to 2:10). Clear a scene
  for a time bonus and up to three stars; clear all six for the campaign screen.
- **Hint** (3 per scene, −150 points) pulses a dashed ring around one unfound
  difference. The **magnifier** lens follows your mouse at 2.3× zoom.
- Keyboard: arrow keys move the crosshair, **Enter** guesses, **Tab** switches
  picture, **1–6** jump between scenes, **H** hint, **L** magnifier,
  **P** pause, **R** restart, **M** mute.
- All sounds are synthesised with WebAudio. Best score persists in
  `localStorage`. No network, no assets, no build step.

## Run it

Serve the `game/` folder with any static server and open it in a desktop
browser, e.g. `python3 -m http.server --directory game`, then visit
`http://localhost:8000`. (ES modules need http, not `file://`.)

For the make.fun hand-in, `node main.ts` (Node 22+, standard library only)
copies `game/` and `screenshots/` to `/output` — or `$MAKEFUN_OUTPUT_DIR` —
and writes `dossier.json` via `vendor/makefun-game.ts`.

## Layout

- `main.ts` — entry program: pre-flight checks, copy, dossier.
- `vendor/makefun-game.ts` — the kit library, unchanged.
- `game/index.html` — page shell, HUD, tabs, found-log, how-to-play.
- `game/src/main.js` — engine: guessing, streaks, timer, hints, lens, keyboard,
  screenshot states (`?shot=1..4` render real mid-game moments).
- `game/src/paint.js` — canvas painters for every object (lanterns, clocks,
  cats, cakes, ferris wheel…).
- `game/src/scenes-a.js` / `scenes-b.js` — the six scene painters and their
  60 differences; `scenes.js` assembles the campaign.
- `game/src/audio.js` — synthesised chimes, buzzes and fanfares.
- `screenshots/` — four real renders of the game mid-play.
- `shots.json` — how each screenshot was taken.

MIT licensed. Original art, names and sounds throughout.
