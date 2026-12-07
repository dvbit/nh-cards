// @vitest-environment jsdom
// The real Light composition against the approved mockup (G2 passed 2026-12-07), rendered side by side in the same browser so fonts and
// anti-aliasing are identical on both sides. The mockup is the Claude Design markup as drawn (test/fixtures/mockups/…): its own
// classes, the style's tokens.css and parts.css. A tile that differs by more than the style's threshold fails. [PERF-008]
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAPS, cleanup, mount, OFF, ON_HUE, ON_TEMP, STYLE_CSS } from "./light-harness";

/** Neumorphic: at most this share of pixels may differ from the approved mockup (owner, G4 of the Entity Tile, 2026-12-07; the same for every card of the style). */
const NEUMORPHIC_THRESHOLD = 0.05;

const FX = join(import.meta.dirname, "..", "fixtures", "backdrop");
const uri = (n: string) => `data:image/png;base64,${readFileSync(join(FX, `${n}.png`)).toString("base64")}`;
const mock = JSON.parse(readFileSync(join(import.meta.dirname, "..", "fixtures", "mockups", "neumorphic", "light.json"), "utf8")) as { css: string; tiles: Record<string, string> };
const WIDTH = { s: 300, m: 300, l: 320 } as const;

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

type Size = "s" | "m" | "l";
interface Job { key: string; size: Size; bg?: "bright" | "dark"; run: (opts: { size: Size; dark: boolean; bg?: "bright" | "dark" }) => Promise<string> }

/** The real tile in the case the mockup draws, reached the way HA reaches it (a command for pending, the capabilities seen first for unavailable). */
const scenario = (how: "off" | "on-temp" | "on-hue" | "onoff" | "unavailable" | "pending-brightness" | "pending-colour"): Job["run"] => async ({ size, dark, bg }) => {
  const config = { size, ...(bg ? { background: { image: `/fixture/${bg}.png`, focus: { x: 50, y: 30 } } } : {}) };
  const attributes = how === "off" || how === "unavailable" ? OFF : how === "on-hue" ? ON_HUE : how === "onoff" ? { ...CAPS.onoff } : how === "pending-colour" ? { ...ON_TEMP, color_temp_kelvin: 4300 } : how === "pending-brightness" ? { ...ON_TEMP, brightness: 150 } : ON_TEMP;
  const r = await mount({ state: how === "off" || how === "unavailable" ? "off" : "on", attributes, config, dark, images: !!bg });
  if (how === "unavailable") await r.set("unavailable");
  if (how === "pending-brightness") (r.$("nh-neumorphic-slider") as HTMLElement).dispatchEvent(new CustomEvent("nh-change", { detail: { value: 60 }, bubbles: true, composed: true }));
  if (how === "pending-colour") (r.$$('.nh-swatch-row[aria-label="Colour temperature"] .nh-swatch')[1] as HTMLElement).dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
  await r.el.updateComplete;
  const html = withImages(r.root.innerHTML);
  cleanup();
  return html;
};

const JOBS: Job[] = [
  { key: "s-off", size: "s", run: scenario("off") }, { key: "s-on", size: "s", run: scenario("on-temp") }, { key: "s-unavailable", size: "s", run: scenario("unavailable") },
  { key: "m-off", size: "m", run: scenario("off") }, { key: "m-on", size: "m", run: scenario("on-temp") }, { key: "m-pending", size: "m", run: scenario("pending-brightness") },
  { key: "m-unavailable", size: "m", run: scenario("unavailable") }, { key: "m-onoff", size: "m", run: scenario("onoff") },
  { key: "l-off", size: "l", run: scenario("off") }, { key: "l-temp", size: "l", run: scenario("on-temp") }, { key: "l-hue", size: "l", run: scenario("on-hue") },
  { key: "l-pending", size: "l", run: scenario("pending-colour") }, { key: "l-unavailable", size: "l", run: scenario("unavailable") },
  { key: "m-bright", size: "m", bg: "bright", run: scenario("on-temp") }, { key: "m-dark", size: "m", bg: "dark", run: scenario("off") },
  { key: "l-bright", size: "l", bg: "bright", run: scenario("on-temp") }, { key: "l-dark", size: "l", bg: "dark", run: scenario("on-hue") },
];

// Not compared here: error. Its look is the same part states as unavailable plus the "!" badge and the alarm well, which the structure
// tests (data-state, tone, text) and the contrast tests cover; the drawing's error slider value (60 %) is illustrative, the card shows 1 % when it is off.
describe("Light · Neumorphic · against the approved mockup (PERF-008)", () => {
  it("[PERF-008] the fixture has every case this test compares", () => {
    for (const j of JOBS) expect(j.key in mock.tiles, j.key).toBe(true);
  });
  for (const job of JOBS) {
    it(`[PERF-008, STY-009] ${job.key} differs from the mockup in under ${NEUMORPHIC_THRESHOLD * 100}% of its pixels, light and dark`, async () => {
      for (const dark of [false, true]) {
        const realHtml = await job.run({ size: job.size, dark, bg: job.bg });
        const a = await shoot(`<div style="width:${WIDTH[job.size]}px">${realHtml}</div>`, STYLE_CSS, dark);
        const b = await shoot(withImages(mock.tiles[job.key]!), `${STYLE_CSS}\n${mock.css}`, dark);
        expect([a.width, a.height], `${job.key} size`).toEqual([b.width, b.height]);
        expect(differing(a, b), `${job.key} ${dark ? "dark" : "light"}`).toBeLessThan(NEUMORPHIC_THRESHOLD);
      }
    }, 60_000);
  }
});
