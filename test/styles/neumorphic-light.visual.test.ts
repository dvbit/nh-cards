// @vitest-environment jsdom
// Visual tests of the Light in Neumorphic (G4). The real card is rendered in jsdom, serialized with the style's own CSS and
// looked at in Chrome: pixels, not class names. A browser that cannot be started FAILS the test (a skipped visual test proves nothing).
//   readability: the worst pixel behind each piece of text or glyph keeps 4.5:1 (text) or 3:1 (icons, dots, large text), on the
//   bright and the dark fixture, in light and dark, with the default frame and with frame: none (A11Y-006, A11Y-007).
//   targets: every control is at least 44 px (A11Y-002).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import { chromium, type Browser, type Page } from "playwright-core";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { cleanup, mount, OFF, ON_HUE, ON_TEMP, STYLE_CSS } from "./light-harness";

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

type Case = "off" | "on-temp" | "on-hue" | "unavailable" | "pending" | "error";
const CASES: Case[] = ["off", "on-temp", "on-hue", "unavailable", "pending", "error"];
/** A light in each state, reached the way HA reaches it: a command and then an answer or 15 s of silence; unavailable after being seen. */
async function html(c: Case, opts: { size: "s" | "m" | "l"; dark?: boolean; frame?: "default" | "none"; background?: string }): Promise<string> {
  const config = { size: opts.size, ...(opts.frame === "none" ? { frame: "none" as const } : {}), ...(opts.background ? { background: { image: opts.background, focus: { x: 50, y: 30 } } } : {}) };
  const attributes = c === "on-temp" || c === "pending" || c === "error" ? ON_TEMP : c === "on-hue" ? ON_HUE : OFF;
  const state = c === "off" || c === "unavailable" || c === "error" ? "off" : "on";
  const r = await mount({ state, attributes, config, dark: opts.dark, images: !!opts.background });
  if (c === "unavailable") await r.set("unavailable");
  if (c === "pending" || c === "error") {
    vi.useFakeTimers(); // after the mount: the image decode waits on a real timer
    (r.$("button.nh-switch") as HTMLElement).dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
    if (c === "error") await vi.advanceTimersByTimeAsync(15_000);
    await r.el.updateComplete;
    vi.useRealTimers();
  }
  const h = r.root.innerHTML;
  cleanup();
  return h;
}
const WIDTH = { s: 300, m: 300, l: 320 } as const;

// ---- A11Y-006: over the image -------------------------------------------------------------------------------------------------
describe("Light · Neumorphic · over the image (A11Y-006)", () => {
  for (const dark of [false, true]) for (const fx of ["bright", "dark"]) for (const size of ["m", "l"] as const) {
    it(`[A11Y-006, CRD-LIGHT-010] name, state text and dot keep their contrast on the ${fx} fixture, ${dark ? "dark" : "light"}, ${size.toUpperCase()}`, async () => {
      for (const c of CASES) {
        const h = await html(c, { size, dark, background: `/fixture/${fx}.png` });
        await show(h, { dark, frame: "default", width: WIDTH[size] });
        expect(await page.locator(".nh-backdrop-image").count()).toBe(1);
        const res = await worst([
          { sel: ".nh-backdrop-caption .et-name", min: 4.5 },
          { sel: ".nh-backdrop-caption .nh-state-text", min: 4.5 },
          { sel: ".nh-backdrop-caption .nh-dot", min: 3 },
        ]);
        expect(res.length).toBeGreaterThanOrEqual(2);
        for (const r of res) { note(`over image · ${fx} · ${dark ? "dark" : "light"} · ${r.label.replace(/#\d+/, "")}`, r.worst); expect(r.worst, `${c} ${r.label}`).toBeGreaterThanOrEqual(r.min); }
      }
    }, 90_000);
  }
});

// ---- A11Y-007: frame none, no tile surface ------------------------------------------------------------------------------------
describe("Light · Neumorphic · frame: none (A11Y-007)", () => {
  for (const dark of [false, true]) for (const size of ["s", "m", "l"] as const) {
    it(`[A11Y-007, CRD-LIGHT-011] text and glyphs read directly on the ground, ${dark ? "dark" : "light"}, ${size.toUpperCase()}`, async () => {
      for (const c of CASES) {
        const h = await html(c, { size, dark, frame: "none" });
        await show(h, { dark, frame: "none", width: WIDTH[size] });
        const res = await worst([{ sel: ".et-name", min: 4.5 }, { sel: ".nh-state-text", min: 4.5 }, { sel: ".et-icon", min: 3 }]);
        expect(res.length).toBeGreaterThanOrEqual(2);
        for (const r of res) { note(`frame none · ${dark ? "dark" : "light"} · ${r.label.replace(/#\d+/, "")}`, r.worst); expect(r.worst, `${c} ${r.label}`).toBeGreaterThanOrEqual(r.min); }
      }
    }, 90_000);
  }

  it("[CRD-LIGHT-011, STY-015] with frame: none the tile draws no border, background or shadow", async () => {
    const h = await html("on-temp", { size: "l", frame: "none" });
    await show(h, { dark: false, frame: "none", width: 320 });
    const chrome = await page.evaluate(() => {
      const cs = getComputedStyle(document.querySelector(".nh-tile")!);
      return { border: cs.borderTopWidth, bg: cs.backgroundColor, shadow: cs.boxShadow };
    });
    expect(chrome).toEqual({ border: "0px", bg: "rgba(0, 0, 0, 0)", shadow: "none" });
  });

  it("[CRD-LIGHT-011] without the tile, the active swatch and the inactive controls are still told apart by their own look", async () => {
    // the active swatch carries the pressed-in look of the part (elevation-on), an inactive one the part's reduced opacity: neither is the tile's
    const h = await html("on-temp", { size: "l", frame: "none" });
    await show(h, { dark: false, frame: "none", width: 320 });
    const look = await page.evaluate(() => {
      const sw = [...document.querySelectorAll('.nh-swatch-row[aria-label="Colour temperature"] .nh-swatch')] as HTMLElement[];
      const on = sw.find((b) => b.getAttribute("aria-checked") === "true")!, off = sw.find((b) => b.getAttribute("aria-checked") === "false")!;
      return { on: getComputedStyle(on).boxShadow, off: getComputedStyle(off).boxShadow };
    });
    expect(look.on).not.toBe(look.off);
    expect(look.on).not.toBe("none");
  });
});

// ---- the default frame, on its own surface ------------------------------------------------------------------------------------
describe("Light · Neumorphic · default frame", () => {
  for (const dark of [false, true]) {
    it(`[A11Y-001, CRD-LIGHT-005] text keeps 4.5:1 on the tile and in the wells, ${dark ? "dark" : "light"}`, async () => {
      for (const c of CASES) {
        const h = await html(c, { size: "m", dark });
        await show(h, { dark, frame: "default", width: 300 });
        const res = await worst([{ sel: ".et-name", min: 4.5 }, { sel: ".nh-state-text", min: 4.5 }, { sel: ".et-icon", min: 3 }]);
        for (const r of res) { note(`default frame · ${dark ? "dark" : "light"} · ${r.label.replace(/#\d+/, "")}`, r.worst); expect(r.worst, `${c} ${r.label}`).toBeGreaterThanOrEqual(r.min); }
      }
    }, 90_000);
  }
});

// ---- A11Y-002, CRD-LIGHT-012: touch targets ------------------------------------------------------------------------------------
describe("Light · Neumorphic · targets (A11Y-002)", () => {
  it("[CRD-LIGHT-012, A11Y-002] every control of the tile is at least 44 px, in every size and state, swatches and slider included", async () => {
    for (const size of ["s", "m", "l"] as const) {
      for (const c of CASES) {
        const h = await html(c, { size, dark: false });
        await show(h, { dark: false, frame: "default", width: WIDTH[size] });
        const boxes = await page.evaluate(() => [...document.querySelectorAll("button, .nh-slider")].map((b) => { const r = b.getBoundingClientRect(); return { cls: b.className, w: r.width, h: r.height }; }).filter((b) => b.w > 0 || b.h > 0));
        expect(boxes.length).toBeGreaterThan(0);
        for (const b of boxes) { expect(b.h, `${size} ${c} ${b.cls}`).toBeGreaterThanOrEqual(44); expect(b.w, `${size} ${c} ${b.cls}`).toBeGreaterThanOrEqual(44); }
      }
    }
  }, 120_000);

  it("[CRD-LIGHT-012] L at 320 px: eight colours in two rows of four, five temperatures in one row, nothing overflows the tile", async () => {
    const h = await html("on-temp", { size: "l" });
    await show(h, { dark: false, frame: "default", width: 320 });
    const m = await page.evaluate(() => {
      const tile = document.querySelector(".nh-tile")!.getBoundingClientRect();
      const rows = (label: string) => new Set([...document.querySelectorAll(`.nh-swatch-row[aria-label="${label}"] .nh-swatch`)].map((b) => Math.round(b.getBoundingClientRect().top))).size;
      const right = Math.max(...[...document.querySelectorAll(".nh-swatch, .nh-slider, .nh-switch")].map((b) => b.getBoundingClientRect().right));
      return { temps: rows("Colour temperature"), hues: rows("Colour"), overflow: right - tile.right };
    });
    expect(m.temps).toBe(1);
    expect(m.hues).toBe(2);
    expect(m.overflow).toBeLessThanOrEqual(0);
  }, 30_000);

  it("[CRD-LIGHT-012] S fits its row at 300 px: the name is truncated, not the switch", async () => {
    const h = await html("on-temp", { size: "s" });
    await show(h, { dark: false, frame: "default", width: 300 });
    const m = await page.evaluate(() => {
      const tile = document.querySelector(".nh-tile")!.getBoundingClientRect();
      const btn = document.querySelector(".nh-switch")!.getBoundingClientRect();
      return { overflow: btn.right - tile.right };
    });
    expect(m.overflow).toBeLessThanOrEqual(0);
  }, 30_000);
});
