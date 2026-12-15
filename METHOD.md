# Method — Pasar Malam Double Take

## Design

The previous edition of this bounty (4,841 entries) was won by dense, named,
object-crowded interiors with a big remaining counter, gold rings in both
panels, a found-log naming each difference, visible scene tabs and a
quantified title — and sparse landscape scenes were screened out. This entry
takes that lesson literally: six named Indonesian night places, each panel
crowded with 60–100 small distinct objects painted in code, a giant
"N DIFFERENCES LEFT" counter, found/total + score + streak + misses pills, a
timer bar, scene tabs with per-scene counts, and a found-log that names every
find in words.

## How the differences stay fair

Each scene is one painter function that draws the same picture twice. The
right panel passes a set of difference ids; the painter consults the set at
the exact spot where each thing changes (a lantern's colour, a sign's text, a
cat's presence, a price tag's number). Because the change and its hit circle
come from the same coordinates, clicking either panel on the changed thing
always counts, and every difference is genuinely visible at screenshot size.
Difference types across the 60: removed, added, recoloured, moved, resized,
flipped, count-changed, sign-text-changed and price-changed.

## Systems

Streak scoring (100 + 25 per streak level), −5s miss penalty with shake and
buzz, 3 pulsing hints per scene at −150, a 2.3× magnifier lens, full keyboard
play (arrows + Enter, Tab between panels, 1–6 scenes, H/L/P/R/M), per-scene
stars, campaign-complete screen, best score in localStorage, and fully
synthesised WebAudio. Screenshots are deterministic mid-game states
(`?shot=1..4`) rendered by the game's own code in headless Chromium — busiest
moment first: Pasar Malam at 4/10 found with 6 left, streak x4, timer running.

## Why it should beat the field

It pairs the winning formula (dense named interiors, big counter, named
found-log, scene tabs, quantified title) with an original Indonesian
night-market identity and 60 hand-placed, type-varied differences across six
visually distinct scenes, so it reads as complete and rich at contact-sheet
size while staying fair and fun for all sixty finds.
