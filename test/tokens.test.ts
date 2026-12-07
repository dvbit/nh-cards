// Token contract: the styles in styles/ satisfy tokens/contract.json (scripts/build-tokens.mjs).
import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const contract = JSON.parse(readFileSync(join(root, "tokens/contract.json"), "utf8"));
const styles = readdirSync(join(root, "styles")).filter((d) => !d.startsWith("_") && statSync(join(root, "styles", d)).isDirectory());

describe("token contract", () => {
  it("[STY-041] requires font.sans and font.mono and allows an optional font.google", () => {
    expect(contract.groups.font.required).toEqual(["sans", "mono"]);
    expect(contract.groups.font.optional).toEqual(["google"]);
  });

  it("[STY-042] requires elevation.on in light and dark", () => {
    expect(contract.groups.elevation.required).toContain("on");
    expect(contract.groups.elevation.modes).toBe(true);
  });

  for (const style of styles) {
    it(`[STY-001] [STY-041] [STY-042] style "${style}" validates against the contract`, () => {
      const out = execFileSync("node", ["scripts/build-tokens.mjs", "--tokens-only", style], { cwd: root, encoding: "utf8" });
      expect(out).toContain(`✓ ${style}`);
      const tokens = JSON.parse(readFileSync(join(root, "styles", style, "tokens.json"), "utf8"));
      expect(tokens.elevation.on.light).toBeTruthy();
      expect(tokens.font.mono).toBeTruthy();
      const css = readFileSync(join(root, "styles", style, "tokens.css"), "utf8");
      expect(css).toContain("--nh-elevation-on:");
      expect(css).toContain("--nh-font-mono:");
    });
  }

  it("[STY-041] [STY-044] fonts are exposed with a -custom override, and font.google is `none` when the style sets none", () => {
    for (const style of styles) {
      const tokens = JSON.parse(readFileSync(join(root, "styles", style, "tokens.json"), "utf8"));
      const css = readFileSync(join(root, "styles", style, "tokens.css"), "utf8");
      expect(css).toContain("--nh-font-sans: var(--nh-font-sans-custom, ");
      expect(css).toContain("--nh-font-mono: var(--nh-font-mono-custom, ");
      const google = tokens.font.google?.trim() ? JSON.stringify(tokens.font.google) : "none";
      expect(css).toContain(`--nh-font-google: var(--nh-font-google-custom, ${google});`);
    }
  });
});
