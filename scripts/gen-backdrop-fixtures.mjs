#!/usr/bin/env node
// @req A11Y-009
// Generates the two readability fixtures of docs/02-styles.md § 5: test/fixtures/backdrop/bright.png and dark.png.
// Procedural and deterministic: bright has a mean luminance of at least 0.9, dark of at most 0.1, both with fine detail.
// The fixtures are the same for every style. Run `npm run fixtures` to regenerate; test/backdrop-fixtures.test.ts checks them.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PNG } from "pngjs";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "test", "fixtures", "backdrop");
mkdirSync(out, { recursive: true });
const W = 320, H = 180;

// small deterministic generator (mulberry32): the same bytes on every run
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function make(name, base, detail, seed) {
  const png = new PNG({ width: W, height: H });
  const rand = rng(seed);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const line = x % 6 === 0 || y % 6 === 0 || (x + y) % 17 === 0; // fine grid with a diagonal
      const speckle = rand() < 0.04;
      const v = line ? detail : speckle ? Math.round((base + detail) / 2) : base;
      const i = (W * y + x) << 2;
      png.data[i] = png.data[i + 1] = png.data[i + 2] = v;
      png.data[i + 3] = 255;
    }
  }
  writeFileSync(join(out, `${name}.png`), PNG.sync.write(png, { colorType: 2 }));
}

make("bright", 246, 222, 1); // snow, a white wall, an overexposed window
make("dark", 10, 38, 2);     // a night scene
console.log(`✓ fixtures written to ${out}`);
