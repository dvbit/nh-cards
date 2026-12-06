import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "..");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

/** non-test sources of src/, without comments */
const sources = files(join(root, "src"))
  .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"))
  .map((f) => ({ file: relative(root, f), text: readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1") }));

describe("rules of CLAUDE.md that the code must keep", () => {
  it("[ARC-002] no style conditionals in src/", () => {
    const bad = sources.filter((s) => /\b(style|styleId|material)\s*[!=]==?\s*["'`]/.test(s.text) || /case\s+["'`](rams|neumorphic)["'`]/.test(s.text));
    expect(bad.map((s) => s.file)).toEqual([]);
  });

  it("[STY-012] no literal colours, shadows or fonts in src/: only var(--nh-…)", () => {
    const bad = sources.filter((s) => /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\bbox-shadow:\s*[^v;]|font-family:\s*[^v;]/.test(s.text));
    expect(bad.map((s) => s.file)).toEqual([]);
  });

  it("[ARC-005] src/ imports nothing from Lovelace, HA's frontend or hosts/", () => {
    const bad = sources.filter((s) => /from\s+["'](custom-card-helpers|home-assistant-js-websocket|\.\.\/(\.\.\/)*hosts\/)/.test(s.text) || /from\s+["'][^"']*hosts\//.test(s.text));
    expect(bad.map((s) => s.file)).toEqual([]);
  });

  it("[ARC-018] the repository has the structure of docs/01-architecture.md", () => {
    for (const d of ["src/core", "src/controls", "src/cards", "src/panel", "hosts/panel", "hosts/lovelace", "custom_components/nh", "styles", "test"]) {
      expect(statSync(join(root, d)).isDirectory(), d).toBe(true);
    }
    for (const f of ["card-element", "define", "actions", "schema", "style", "i18n", "hass-subscriptions", "conditions", "backdrop"]) {
      expect(statSync(join(root, "src/core", `${f}.ts`)).isFile(), f).toBe(true); // ARC-017
    }
  });
});
