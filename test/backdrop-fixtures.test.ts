import { readFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import { describe, expect, it } from "vitest";

const load = (name: string) => PNG.sync.read(readFileSync(join(import.meta.dirname, "fixtures", "backdrop", `${name}.png`)));

/** mean of the Rec. 709 luma of the encoded values, 0–1 */
function meanLuminance(png: PNG): number {
  let sum = 0;
  for (let i = 0; i < png.data.length; i += 4) sum += (0.2126 * png.data[i]! + 0.7152 * png.data[i + 1]! + 0.0722 * png.data[i + 2]!) / 255;
  return sum / (png.data.length / 4);
}

/** the share of pixels that differ from the most common value: fine detail, not a flat field */
function detailShare(png: PNG): number {
  const counts = new Map<number, number>();
  for (let i = 0; i < png.data.length; i += 4) counts.set(png.data[i]!, (counts.get(png.data[i]!) ?? 0) + 1);
  return 1 - Math.max(...counts.values()) / (png.data.length / 4);
}

describe("readability fixtures", () => {
  it("[A11Y-009] bright has a mean luminance of at least 0.9 and fine detail", () => {
    const png = load("bright");
    expect(meanLuminance(png)).toBeGreaterThanOrEqual(0.9);
    expect(detailShare(png)).toBeGreaterThan(0.2);
  });

  it("[A11Y-009] dark has a mean luminance of at most 0.1 and fine detail", () => {
    const png = load("dark");
    expect(meanLuminance(png)).toBeLessThanOrEqual(0.1);
    expect(detailShare(png)).toBeGreaterThan(0.2);
  });

  it("[A11Y-009] both are the same size, so every style is tested on the same pixels", () => {
    const [a, b] = [load("bright"), load("dark")];
    expect([a.width, a.height]).toEqual([b.width, b.height]);
  });
});
