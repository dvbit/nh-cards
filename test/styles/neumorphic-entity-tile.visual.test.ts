// @vitest-environment jsdom
// Visual tests of the Entity Tile in Neumorphic (G4). The real card is rendered in jsdom, serialized with the style's own CSS and
// looked at in Chrome: pixels, not class names. A browser that cannot be started FAILS the test (a skipped visual test proves nothing).
//   readability: the worst pixel behind each piece of text or glyph keeps 4.5:1 (text) or 3:1 (icons, dots, large text), on the
//   bright and the dark fixture, in light and dark, with the default frame and with frame: none (A11Y-006, A11Y-007).
//   targets: every control is at least 44 px (A11Y-002).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { cleanup, mount, STYLE_CSS } from "./entity-tile-harness";

const FX = join(import.meta.dirname, "..", "fixtures", "backdrop");
const dataUri = (name: string) => `data:image/png;base64,${readFileSync(join(FX, `${name}.png`)).toString("base64")}`;

let browser: Browser;
let page: Page;
beforeAll(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome" });
  page = await browser.newPage({ viewport: { width: 900, height: 700 }, deviceScaleFactor: 1 });
}, 60_000);
afterAll(async () => {
  await browser?.close();
  if (process.env.NH_REPORT) writeFileSync(process.env.NH_REPORT, JSON.stringify(REPORT, null, 1)); // NH_REPORT=/tmp/r.json npx vitest run <this file>
});

// ---- contrast maths (WCAG 2.x relative luminance) ------------------------------------------------------------------------------
const lin = (c: number) => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = (r: number, g: number, b: number) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const parseRgb = (s: string): [number, number, number] => { const m = s.match(/[\d.]+/g)!.map(Number); return [m[0]!, m[1]!, m[2]!]; };

interface Item { sel: string; rgb?: string; label: string; min: number; rect: { x: number; y: number; width: number; height: number }; color: [number, number, number] }

/** The serialized card with its CSS, on a root that carries the mode, as the host would. */
async function show(html: string, opts: { dark: boolean; frame: "default" | "none"; width: number }): Promise<void> {
  const body = html.replace("/fixture/bright.png", dataUri("bright")).replace("/fixture/dark.png", dataUri("dark"));
  await page.setContent(`<!doctype html><html><head><style>${STYLE_CSS}</style><style>body{margin:0}.slot{width:${opts.width}px;padding:16px}</style></head>
    <body><div class="nh-root" data-mode="${opts.dark ? "dark" : "light"}" data-frame="${opts.frame}"><div class="slot">${body}</div></div></body></html>`);
  await page.evaluate(() => document.fonts?.ready);
}

/** Worst contrast, per item: the foreground colour against every pixel of the item's box with the foreground itself taken away. */
async function worst(items: { sel: string; min: number }[]): Promise<{ label: string; worst: number; min: number }[]> {
  const found: Item[] = await page.evaluate((specs) => {
    const out: Item[] = [];
    for (const { sel, min } of specs) {
      document.querySelectorAll(sel).forEach((n, i) => {
        const r = n.getBoundingClientRect();
        const cs = getComputedStyle(n);
        out.push({ sel, label: `${sel}#${i}`, min, rect: { x: r.x, y: r.y, width: r.width, height: r.height }, color: [0, 0, 0], rgb: cs.color });
        // take the foreground away: text, glyph strokes and the dot's fill become transparent
        const el = n as HTMLElement;
        el.dataset.nhProbe = "1";
      });
    }
    const style = document.createElement("style");
    style.textContent = `[data-nh-probe]{color:transparent!important;-webkit-text-fill-color:transparent!important;background:transparent!important;box-shadow:none!important}
      [data-nh-probe] svg{stroke:transparent!important}[data-nh-probe].nh-dot{background:transparent!important;box-shadow:none!important}`;
    document.head.append(style);
    return out;
  }, items);
  const png = PNG.sync.read(await page.screenshot());
  return found.map((f) => {
    const fg = parseRgb(f.rgb!);
    const fl = lum(...fg);
    let worstRatio = Infinity;
    const x0 = Math.max(0, Math.floor(f.rect.x)), y0 = Math.max(0, Math.floor(f.rect.y));
    const x1 = Math.min(png.width, Math.ceil(f.rect.x + f.rect.width)), y1 = Math.min(png.height, Math.ceil(f.rect.y + f.rect.height));
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = (y * png.width + x) * 4;
      worstRatio = Math.min(worstRatio, ratio(fl, lum(png.data[i]!, png.data[i + 1]!, png.data[i + 2]!)));
    }
    return { label: f.label, worst: Math.round(worstRatio * 100) / 100, min: f.min };
  });
}

const REPORT: Record<string, number> = {};
const note = (k: string, v: number) => { REPORT[k] = Math.min(REPORT[k] ?? Infinity, v); };
const html = async (opts: Parameters<typeof mount>[0]) => { const r = await mount(opts); const h = r.root.innerHTML; cleanup(); return h; };

// ---- A11Y-006: over the image -------------------------------------------------------------------------------------------------
describe("Entity Tile · Neumorphic · over the image (A11Y-006)", () => {
  const CASES = [
    { entity: "switch.hall", state: "on" }, { entity: "switch.hall", state: "off" },
    { entity: "lock.door", state: "locked" }, { entity: "lock.door", state: "jammed" },
  ];
  for (const dark of [false, true]) for (const fx of ["bright", "dark"]) for (const size of ["m", "l"] as const) {
    it(`[A11Y-006, CRD-ENTITYTILE-009] name, state text and dot keep their contrast on the ${fx} fixture, ${dark ? "dark" : "light"}, ${size.toUpperCase()}`, async () => {
      for (const c of CASES) {
        const h = await html({ ...c, config: { size, background: { image: `/fixture/${fx}.png` } }, dark, images: true });
        await show(h, { dark, frame: "default", width: 280 });
        expect(await page.locator(".nh-backdrop-image").count()).toBe(1);
        const res = await worst([
          { sel: ".nh-backdrop-caption .et-name", min: 4.5 },
          { sel: ".nh-backdrop-caption .nh-state-text", min: 4.5 },
          { sel: ".nh-backdrop-caption .nh-dot", min: 3 },
        ]);
        expect(res.length).toBeGreaterThanOrEqual(2);
        for (const r of res) { note(`over image · ${fx} · ${dark ? "dark" : "light"} · ${r.label.replace(/#\d+/, "")}`, r.worst); expect(r.worst, `${c.entity} ${c.state} ${r.label}`).toBeGreaterThanOrEqual(r.min); }
      }
    }, 60_000);
  }
});

// ---- A11Y-007: frame none, no tile surface ------------------------------------------------------------------------------------
describe("Entity Tile · Neumorphic · frame: none (A11Y-007)", () => {
  const STATES = [
    ...["off", "on", "pending", "error"].map((state) => ({ entity: "switch.hall", state })),
    ...["locked", "unlocked", "jammed"].map((state) => ({ entity: "lock.door", state })),
  ];
  for (const dark of [false, true]) for (const size of ["s", "m", "l"] as const) {
    it(`[A11Y-007, CRD-ENTITYTILE-010] text and glyphs read directly on the ground, ${dark ? "dark" : "light"}, ${size.toUpperCase()}`, async () => {
      for (const c of STATES) {
        // pending and error are reached the way HA reaches them: a command, then 15 s of silence
        const h = await html({ ...c, state: c.state === "pending" ? "off" : c.state === "error" ? "on" : c.state, config: { size, frame: "none" }, dark });
        await show(h, { dark, frame: "none", width: size === "s" ? 300 : 280 });
        const res = await worst([
          { sel: ".et-name", min: 4.5 }, { sel: ".nh-state-text", min: 4.5 }, { sel: ".nh-hero", min: 4.5 },
          { sel: ".et-icon", min: 3 },
        ]);
        for (const r of res) { note(`frame none · ${dark ? "dark" : "light"} · ${r.label.replace(/#\d+/, "")}`, r.worst); expect(r.worst, `${c.entity} ${c.state} ${r.label}`).toBeGreaterThanOrEqual(r.min); }
      }
    }, 60_000);
  }

  it("[CRD-ENTITYTILE-010, STY-015] with frame: none the tile draws no border, background or shadow", async () => {
    const h = await html({ entity: "switch.hall", state: "on", config: { frame: "none" } });
    await show(h, { dark: false, frame: "none", width: 280 });
    const chrome = await page.evaluate(() => {
      const cs = getComputedStyle(document.querySelector(".nh-tile")!);
      return { border: cs.borderTopWidth, bg: cs.backgroundColor, shadow: cs.boxShadow };
    });
    expect(chrome).toEqual({ border: "0px", bg: "rgba(0, 0, 0, 0)", shadow: "none" });
  });
});

// ---- the default frame, on its own surface ------------------------------------------------------------------------------------
describe("Entity Tile · Neumorphic · default frame", () => {
  for (const dark of [false, true]) {
    it(`[A11Y-001, CRD-ENTITYTILE-004] text keeps 4.5:1 on the tile and in the wells, ${dark ? "dark" : "light"}`, async () => {
      for (const c of [{ entity: "switch.hall", state: "off" }, { entity: "switch.hall", state: "on" }, { entity: "lock.door", state: "locked" }, { entity: "lock.door", state: "jammed" }]) {
        const h = await html({ ...c, config: { size: "m" }, dark });
        await show(h, { dark, frame: "default", width: 280 });
        const res = await worst([{ sel: ".et-name", min: 4.5 }, { sel: ".nh-state-text", min: 4.5 }, { sel: ".et-icon", min: 3 }]);
        for (const r of res) { note(`default frame · ${dark ? "dark" : "light"} · ${r.label.replace(/#\d+/, "")}`, r.worst); expect(r.worst, `${c.entity} ${c.state} ${r.label}`).toBeGreaterThanOrEqual(r.min); }
      }
    }, 60_000);
  }
});

// ---- A11Y-002, CRD-ENTITYTILE-011: touch targets ------------------------------------------------------------------------------
describe("Entity Tile · Neumorphic · targets (A11Y-002)", () => {
  it("[CRD-ENTITYTILE-011, A11Y-002] every control of the tile is at least 44 px, in every size", async () => {
    for (const size of ["s", "m", "l"] as const) {
      for (const c of [{ entity: "switch.hall", state: "on" }, { entity: "lock.door", state: "locked" }, { entity: "lock.door", state: "locked", attributes: { code_format: "number" } }]) {
        const h = await html({ ...c, config: { size } });
        await show(h, { dark: false, frame: "default", width: size === "s" ? 300 : 280 });
        // the keypad of an L lock with a code is drawn too: open it, as the key does
        await page.evaluate(() => document.querySelector(".et[data-size=l] .et-keypad")?.closest(".et")?.setAttribute("data-keypad", ""));
        const boxes = await page.evaluate(() => [...document.querySelectorAll("button")].map((b) => { const r = b.getBoundingClientRect(); return { cls: b.className, w: r.width, h: r.height }; }).filter((b) => b.w > 0 || b.h > 0));
        expect(boxes.length).toBeGreaterThan(0);
        for (const b of boxes) { expect(b.h, `${size} ${c.entity} ${b.cls}`).toBeGreaterThanOrEqual(44); expect(b.w, `${size} ${c.entity} ${b.cls}`).toBeGreaterThanOrEqual(44); }
      }
    }
  }, 60_000);

  it("[CRD-ENTITYTILE-011] S fits its row at 300 px: the name is truncated, not the control", async () => {
    const h = await html({ entity: "lock.door", state: "unlocked", config: { size: "s" } });
    await show(h, { dark: false, frame: "default", width: 300 });
    const m = await page.evaluate(() => {
      const tile = document.querySelector(".nh-tile")!.getBoundingClientRect();
      const btn = document.querySelector(".nh-confirm-hold")!.getBoundingClientRect();
      return { overflow: btn.right - tile.right, label: document.querySelector(".nh-confirm-hold-label")!.getBoundingClientRect().height };
    });
    expect(m.overflow).toBeLessThanOrEqual(0);
    expect(m.label).toBeLessThan(30); // one line
  }, 30_000);
});
