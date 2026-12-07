// @vitest-environment jsdom
// The real composition against the approved mockup (G2 passed 2026-12-07), rendered side by side in the same browser so fonts and
// anti-aliasing are identical on both sides. The mockup is the Claude Design markup as drawn (test/fixtures/mockups/…): its own
// classes, the style's tokens.css and parts.css. A tile that differs by more than the style's threshold fails. [PERF-008]
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { cleanup, mount, STYLE_CSS } from "./entity-tile-harness";

/** Neumorphic: at most this share of pixels may differ from the approved mockup (owner, G4 of the Entity Tile, 2026-12-07). */
export const NEUMORPHIC_THRESHOLD = 0.05;

const FX = join(import.meta.dirname, "..", "fixtures", "backdrop");
const uri = (n: string) => `data:image/png;base64,${readFileSync(join(FX, `${n}.png`)).toString("base64")}`;
const mock = JSON.parse(readFileSync(join(import.meta.dirname, "..", "fixtures", "mockups", "neumorphic", "entity-tile.json"), "utf8")) as { css: string; tiles: Record<string, string> };
const WIDTH = { s: 300, m: 280, l: 280 } as const;

let browser: Browser;
let page: Page;
beforeAll(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome" });
  page = await browser.newPage({ viewport: { width: 400, height: 500 } });
}, 60_000);
afterAll(async () => { await browser?.close(); });

const withImages = (h: string) => h.replace(/\/fixture\/(bright|dark)\.png/g, (_m, n: string) => uri(n));

async function shoot(body: string, css: string, dark: boolean): Promise<PNG> {
  await page.setContent(`<!doctype html><html><head><style>${css}</style><style>body{margin:0}</style></head><body><div class="nh-root" data-mode="${dark ? "dark" : "light"}" style="padding:16px;width:fit-content">${body}</div></body></html>`);
  return PNG.sync.read(await page.locator(".nh-tile").first().screenshot());
}

/** Share of pixels whose colour differs by more than a small tolerance (anti-aliasing noise). */
function differing(a: PNG, b: PNG): number {
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  let n = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * a.width + x) * 4, k = (y * b.width + x) * 4;
    if (Math.abs(a.data[i]! - b.data[k]!) + Math.abs(a.data[i + 1]! - b.data[k + 1]!) + Math.abs(a.data[i + 2]! - b.data[k + 2]!) > 24) n++;
  }
  return n / (w * h);
}

interface Job { key: string; entity: string; state: string; size: "s" | "m" | "l"; bg?: "bright" | "dark" }
const switches = (["s", "m", "l"] as const).flatMap((size) => ["off", "on", "unavailable"].map((state): Job => ({ key: `switch-${size}-${state}`, entity: "light.hall", state, size })));
const locks = (["s", "m", "l"] as const).flatMap((size) => [["on", "locked"], ["off", "unlocked"]].filter(([k]) => size === "m" || k === "on" || size === "s").map(([k, state]): Job => ({ key: `lock-${size}-${k}`, entity: "lock.door", state: state!, size })));
const JOBS: Job[] = [
  ...switches, ...locks.filter((j) => j.key in mock.tiles),
  { key: "switch-m-bright", entity: "light.hall", state: "on", size: "m", bg: "bright" },
  { key: "switch-l-dark", entity: "light.hall", state: "off", size: "l", bg: "dark" },
  { key: "lock-m-bright", entity: "lock.door", state: "locked", size: "m", bg: "bright" },
];

describe("Entity Tile · Neumorphic · against the approved mockup (PERF-008)", () => {
  for (const job of JOBS) {
    it(`[PERF-008, STY-009] ${job.key} differs from the mockup in under ${NEUMORPHIC_THRESHOLD * 100}% of its pixels, light and dark`, async () => {
      for (const dark of [false, true]) {
        // the mockup drew the image with its focus point at 30%: ask for the same
        const config = { size: job.size, ...(job.bg ? { background: { image: `/fixture/${job.bg}.png`, focus: { x: 50, y: 30 } } } : {}) };
        const real = await mount({ entity: job.entity, state: job.state, config, dark, images: !!job.bg });
        const realHtml = withImages(real.root.innerHTML);
        cleanup();
        const a = await shoot(`<div style="width:${WIDTH[job.size]}px">${realHtml}</div>`, STYLE_CSS, dark);
        const b = await shoot(withImages(mock.tiles[job.key]!), `${STYLE_CSS}\n${mock.css}`, dark);
        expect([a.width, a.height], `${job.key} size`).toEqual([b.width, b.height]);
        expect(differing(a, b), `${job.key} ${dark ? "dark" : "light"}`).toBeLessThan(NEUMORPHIC_THRESHOLD);
      }
    }, 60_000);
  }
});
