// The showcase page of the Light in Neumorphic is the real composition, serialized: this test keeps it that way (STY-016).
// Regenerate after a change to the composition:  NH_WRITE_SHOWCASE=1 npx vitest run test/styles/neumorphic-light.showcase.test.ts
// Then `npm run screenshots` makes the pictures. Sample texts are English only: the page ships nowhere.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, mount, OFF, ON_HUE, ON_TEMP } from "./light-harness";

const file = join(import.meta.dirname, "..", "..", "styles", "neumorphic", "showcase", "light.html");

type Tile = { how: "off" | "on-temp" | "on-hue" | "unavailable"; config?: Record<string, unknown>; images?: boolean };
const tile = async (t: Tile): Promise<string> => {
  const r = await mount({ state: t.how === "on-temp" || t.how === "on-hue" ? "on" : "off", attributes: t.how === "on-hue" ? ON_HUE : t.how === "on-temp" ? ON_TEMP : OFF, config: { size: "m", ...t.config }, images: t.images });
  if (t.how === "unavailable") await r.set("unavailable");
  const html = r.root.innerHTML.replace(/<!--[\s\S]*?-->/g, "").replace(/<style>[\s\S]*?<\/style>/g, "").trim();
  cleanup();
  return html.replace(/\/fixture\/(bright|dark)\.png/g, "../../../test/fixtures/backdrop/$1.png");
};

const M = (how: Tile["how"], config?: Tile["config"]): Tile => ({ how, config });
const L = (how: Tile["how"], config?: Tile["config"]): Tile => ({ how, config: { size: "l", ...config } });
const bg = (fx: string) => ({ background: { image: `/fixture/${fx}.png` } });

async function page(): Promise<string> {
  const rows: [string, string, string, Tile[]][] = [
    ["", "300", "M · dimmable light · off, on, unavailable (the slider stays in place, inactive)", [M("off"), M("on-temp"), M("unavailable")]],
    ["", "320", "L · brightness, temperature and colour · off, on in temperature mode, on in colour mode", [L("off"), L("on-temp"), L("on-hue")]],
    ["", "300", "M · background · bright fixture, dark fixture (name and state on the scrim; the controls stay on the surface)", [{ ...M("on-temp", bg("bright")), images: true }, { ...M("off", bg("dark")), images: true }]],
    ["none", "300", "frame: none · M · no border, background or shadow; the state lives in the content", [M("off", { frame: "none" }), M("on-temp", { frame: "none" }), M("unavailable", { frame: "none" })]],
  ];
  const sections: string[] = [];
  for (const [frame, width, label, tiles] of rows) {
    const cells: string[] = [];
    for (const t of tiles) cells.push(`<div class="cell" style="width: ${width}px">${await tile(t)}</div>`);
    sections.push(`  <section class="sec"${frame ? ` data-frame="${frame}"` : ""}>\n    <span class="nh-label cap">${label}</span>\n    <div class="row">\n      ${cells.join("\n      ")}\n    </div>\n  </section>`);
  }
  return `<!doctype html>
<!-- @req DOC-005, STY-016, CRD-LIGHT-010, CRD-LIGHT-011 -->
<!-- GENERATED from the real composition (styles/neumorphic/cards/light.ts) by test/styles/neumorphic-light.showcase.test.ts.
     One card, its main combinations: size M (and L for the colour controls); off, on, unavailable; light and dark (?mode=light|dark). Screenshots: npm run screenshots. -->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Neumorphic — Light</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700&display=swap" />
<link rel="stylesheet" href="../tokens.css" />
<link rel="stylesheet" href="../parts.css" />
<link rel="stylesheet" href="../cards/entity-tile.css" />
<link rel="stylesheet" href="../cards/light.css" />
<style>
  /* artboard layout only (CLAUDE.md 4.2): no colours, shadows or sizes of the style */
  body { margin: 0; }
  .nh-root { width: 1040px; padding: 24px; display: grid; gap: 24px; }
  .sec { display: grid; gap: 12px; }
  .row { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; }
  .cap { margin: 0; }
</style>
</head>
<body>
<div class="nh-root" id="root" data-mode="light">
${sections.join("\n")}
</div>
<script>
  // ?mode=light|dark picks the mode for the screenshot script; nothing else is scripted here
  const mode = new URLSearchParams(location.search).get("mode") === "dark" ? "dark" : "light";
  document.getElementById("root").dataset.mode = mode;
</script>
</body>
</html>
`;
}

afterEach(cleanup);

describe("Light · Neumorphic · showcase", () => {
  it("[STY-016, DOC-005] the committed showcase page is the composition as it is now", async () => {
    const html = await page();
    if (process.env.NH_WRITE_SHOWCASE) writeFileSync(file, html);
    expect(readFileSync(file, "utf8")).toBe(html);
  });
});
