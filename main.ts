// Pasar Malam Double Take — make.fun entry program (Node 22, standard library only).
// The game is the static site under game/ (index.html plus ES modules, no build
// step, no network). This program hands it in: it copies game/ and screenshots/
// from beside this file into /output (MAKEFUN_OUTPUT_DIR stands in outside the
// grader) and writes /output/dossier.json with buildDossier from the vendored
// make.fun library, so the dossier the judge reads is exactly the library's.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pre-flight: fail loudly here, with the offending path named, rather than
// handing the scorer an entry it would refuse (missing page, screenshot count
// outside 3-4, a screenshot over the 256 KiB cap).
const problems: string[] = [];
if (!existsSync(join(here, 'game', 'index.html'))) problems.push('game/index.html is missing');
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort()
  : [];
if (shots.length < 3 || shots.length > 4) problems.push(`screenshots/ holds ${shots.length} images, want 3 or 4`);
for (const name of shots) {
  const bytes = statSync(join(shotsDir, name)).size;
  if (bytes > 262144) problems.push(`screenshots/${name} is ${bytes} bytes, over the 262144 cap`);
  if (!/\.(jpe?g|png)$/i.test(name)) problems.push(`screenshots/${name} is not a JPEG or PNG`);
}
if (problems.length) {
  for (const p of problems) console.error(`main.ts: ${p}`);
  process.exit(1);
}

// The grader mounts /output as a volume: never delete the directory itself,
// only clear the entries inside it so a rerun starts from a clean slate.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) rmSync(join(out, entry), { recursive: true, force: true });

cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: only text_max_bytes shapes the dossier bytes; the rest
// refuse an entry the scorer would refuse anyway (over 4 screenshots, one over
// 256 KiB, game/ over 993 entries or 48 MiB, a path over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  // One deterministic summary line: same input tree, same line, every run.
  const countFiles = (dir: string): number =>
    readdirSync(dir, { withFileTypes: true }).reduce(
      (n, e) => n + (e.isDirectory() ? countFiles(join(dir, e.name)) : 1), 0);
  console.log(
    `Pasar Malam Double Take: ${countFiles(join(out, 'game'))} game files, ` +
    `${shots.length} screenshots (${shots.join(', ')}), dossier ${dossier.length} bytes -> ${out}`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
