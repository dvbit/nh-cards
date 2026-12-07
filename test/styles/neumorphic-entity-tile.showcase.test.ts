// The showcase page of the Entity Tile in Neumorphic is the real composition, serialized: this test keeps it that way (STY-016).
// Regenerate after a change to the composition:  NH_WRITE_SHOWCASE=1 npx vitest run test/styles/neumorphic-entity-tile.showcase.test.ts
// Then `npm run screenshots` makes the pictures. Sample texts are English only: the page ships nowhere.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, mount } from "./entity-tile-harness";

const file = join(import.meta.dirname, "..", "..", "styles", "neumorphic", "showcase", "entity-tile.html");

type Tile = { entity: string; state: string; config?: Record<string, unknown>; images?: boolean };
const tile = async (t: Tile): Promise<string> => {
  const r = await mount({ entity: t.entity, state: t.state, config: { size: "m", ...t.config }, images: t.images });
  const html = r.root.innerHTML.replace(/<!--[\s\S]*?-->/g, "").replace(/<style>[\s\S]*?<\/style>/g, "").trim();
  cleanup();
  return html.replace(/\/fixture\/(bright|dark)\.png/g, "../../../test/fixtures/backdrop/$1.png");
};

const sw = (state: string, config?: Tile["config"]): Tile => ({ entity: "switch.hall", state, config });
const lk = (state: string, config?: Tile["config"]): Tile => ({ entity: "lock.door", state, config });
const bg = (fx: string) => ({ background: { image: `/fixture/${fx}.png` } });

async function page(): Promise<string> {
  const rows: [string, string, Tile[]][] = [
    ["", "M · switch · off, on, unavailable", [sw("off"), sw("on"), sw("unavailable")]],
    ["", "M · lock · locked, unlocked, unavailable (hold to confirm)", [lk("locked"), lk("unlocked"), lk("unavailable")]],
    ["", "M · background · bright fixture, dark fixture (name and state on the scrim; the control stays on the surface)", [{ ...sw("on", bg("bright")), images: true }, { ...sw("off", bg("dark")), images: true }]],
    ["none", "frame: none · M · no border, background or shadow; the state lives in the content", [sw("off", { frame: "none" }), sw("on", { frame: "none" }), lk("locked", { frame: "none" })]],
  ];
  const sections: string[] = [];
  for (const [frame, label, tiles] of rows) {
    const cells: string[] = [];
    for (const t of tiles) cells.push(`<div class="cell">${await tile(t)}</div>`);
    sections.push(`  <section class="sec"${frame ? ` data-frame="${frame}"` : ""}>\n    <span class="nh-label cap">${label}</span>\n    <div class="row">\n      ${cells.join("\n      ")}\n    </div>\n  </section>`);
  }
  return `<!doctype html>
<!-- @req DOC-005, STY-016, CRD-ENTITYTILE-009, CRD-ENTITYTILE-010 -->
<!-- GENERATED from the real composition (styles/neumorphic/cards/entity-tile.ts) by test/styles/neumorphic-entity-tile.showcase.test.ts.
     One card, its main combinations: size M; off, on, unavailable; light and dark (?mode=light|dark). Screenshots: npm run screenshots. -->
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Neumorphic — Entity Tile</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700&display=swap" />
<link rel="stylesheet" href="../tokens.css" />
<link rel="stylesheet" href="../parts.css" />
<link rel="stylesheet" href="../cards/entity-tile.css" />
<style>
  /* artboard layout only (CLAUDE.md 4.2): no colours, shadows or sizes of the style */
  body { margin: 0; }
  .nh-root { width: 960px; padding: 24px; display: grid; gap: 24px; }
  .sec { display: grid; gap: 12px; }
  .row { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; }
  .cell { width: 280px; }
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

describe("Entity Tile · Neumorphic · showcase", () => {
  it("[STY-016, DOC-005] the committed showcase page is the composition as it is now", async () => {
    const html = await page();
    if (process.env.NH_WRITE_SHOWCASE) writeFileSync(file, html);
    expect(readFileSync(file, "utf8")).toBe(html);
  });
});
