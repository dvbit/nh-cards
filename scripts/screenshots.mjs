#!/usr/bin/env node
// Generates the showcase screenshots committed to the repository (CLAUDE.md §10, docs/05-github.md).
//   styles/<style>/gallery.html            → styles/<style>/screenshots/gallery-<mode>.png
//   styles/<style>/showcase/<card>.html    → styles/<style>/screenshots/cards/<card>-<mode>.png
// A showcase page shows ONE card in its main combinations (size M; off, on, unavailable) on a single image.
// The full grid (every state × size × case) belongs to the visual tests, not to the repository.
//
// Usage: node scripts/screenshots.mjs [style ...]
// Browser: set CHROME_PATH to a Chrome/Chromium binary, or run `npx playwright-core install chromium` once.
import { readdirSync, statSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

// @req DOC-003, DOC-004, STY-038
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const stylesDir = join(root, "styles");
const requested = process.argv.slice(2);
const styles = requested.length
  ? requested
  : readdirSync(stylesDir).filter((d) => !d.startsWith("_") && statSync(join(stylesDir, d)).isDirectory());
const MODES = ["light", "dark"];
if (!styles.length) {
  console.log("• no active styles yet (styles/ holds only _template): nothing to screenshot");
  process.exit(0);
}

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 720, height: 480 }, deviceScaleFactor: 2 });

async function shoot(file, out) {
  for (const mode of MODES) {
    await page.goto(`${pathToFileURL(file).href}?mode=${mode}`);
    await page.waitForLoadState("networkidle").catch(() => {});
    await page.waitForTimeout(300);
    const target = `${out}-${mode}.png`;
    await page.locator(".nh-root").screenshot({ path: target });
    console.log(`  ${target.replace(root + "/", "")}`);
  }
}

let count = 0;
for (const style of styles) {
  const dir = join(stylesDir, style);
  const shots = join(dir, "screenshots");
  console.log(`● ${style}`);
  if (existsSync(join(dir, "gallery.html"))) {
    mkdirSync(shots, { recursive: true });
    await shoot(join(dir, "gallery.html"), join(shots, "gallery"));
    count += MODES.length;
  }
  const showcase = join(dir, "showcase");
  if (existsSync(showcase)) {
    mkdirSync(join(shots, "cards"), { recursive: true });
    for (const f of readdirSync(showcase).filter((f) => f.endsWith(".html"))) {
      await shoot(join(showcase, f), join(shots, "cards", basename(f, ".html")));
      count += MODES.length;
    }
  }
}
await browser.close();
console.log(`✓ ${count} screenshot(s)`);
