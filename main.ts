// Skyline Courier: Seven Skies — entry program for make.fun's "Make the best flight game".
//
// What this program does, in order:
//   1. Validates the entry on disk (single-file game, screenshot count and size caps,
//      no external references in the game page) and refuses to hand in a broken entry.
//   2. Copies game/ and screenshots/ into the output directory.
//   3. Writes dossier.json with the vendored make.fun library (vendor/makefun-game.ts,
//      copied from the kit unchanged) — the summary the judge reads.
//
// The game itself is game/index.html: one self-contained file, vanilla JS + Canvas 2D,
// no build step, no network request, playable offline in a desktop browser.
//
// Run locally the same way the grader does (MAKEFUN_OUTPUT_DIR stands in for /output):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game for a manual test with: node serve.ts  (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- Entry validation -------------------------------------------------------
// These caps mirror the competition gate; failing here is cheaper than being
// refused by the scorer, and every message names the file that is wrong.
const SCREENSHOT_MAX_BYTES = 262144; // 256 KiB per screenshot
const GAME_FILE_MAX_BYTES = 1048576; // the game's single file must stay under 1 MiB

function fail(message) {
  console.error(`entry check failed: ${message}`);
  process.exit(1);
}

function validateEntry() {
  const gameDir = join(here, 'game');
  const indexPath = join(gameDir, 'index.html');
  if (!existsSync(indexPath)) fail('game/index.html is missing');

  const gameFiles = readdirSync(gameDir);
  if (gameFiles.length !== 1 || gameFiles[0] !== 'index.html') {
    fail(`game/ must hold exactly the single game file, found: ${gameFiles.join(', ')}`);
  }
  const gameBytes = statSync(indexPath).size;
  if (gameBytes > GAME_FILE_MAX_BYTES) fail(`game/index.html is ${gameBytes} bytes, over the 1 MiB cap`);

  // Offline means offline: no http(s) src/href may be fetched when the page loads.
  const html = readFileSync(indexPath, 'utf8');
  const external = html.match(/(?:src|href)\s*=\s*["']https?:\/\/[^"']+/gi);
  if (external) fail(`game/index.html loads external resources: ${external.join('; ')}`);

  const shotsDir = join(here, 'screenshots');
  if (!existsSync(shotsDir)) fail('screenshots/ is missing');
  const shots = readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort();
  if (shots.length < 3 || shots.length > 4) fail(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  for (const name of shots) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > SCREENSHOT_MAX_BYTES) fail(`screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
  }
  return { gameBytes, shots };
}

const { gameBytes, shots } = validateEntry();
console.log(`Skyline Courier: Seven Skies — game/index.html ${gameBytes} bytes, screenshots: ${shots.join(', ')}`);

// --- Hand-in ----------------------------------------------------------------
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one over 256 KiB; more than
// 993 files in game/ or 48 MiB of game files, in all, or a path under game/ over 1000 bytes).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log(`dossier.json written to ${out}`);
