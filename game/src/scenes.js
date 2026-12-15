// scenes.js — the campaign: six dense Indonesian scenes, ten fair differences
// each, sixty in all. Difficulty rises as the clock shrinks scene by scene.
import { SCENES_A } from './scenes-a.js';
import { SCENES_B } from './scenes-b.js';
export const SCENES = [...SCENES_A, ...SCENES_B];
export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
