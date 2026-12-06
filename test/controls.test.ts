import { describe, expect, it } from "vitest";
import vocabulary from "../controls/vocabulary.json";
import * as controls from "../src/controls";

const noop = () => {};

describe("controls", () => {
  it("[CTL-010, CTL-014] level case: continuous without steps, discrete-few up to 6, discrete-many above", () => {
    const base = { value: 0, min: 0, max: 100, step: 1, unit: "%", set: noop };
    expect(controls.level(base).case).toBe("continuous");
    expect(controls.level({ ...base, steps: controls.stepsFrom(20) }).case).toBe("discrete-few"); // 5 speeds
    expect(controls.level({ ...base, steps: [1, 2, 3, 4, 5, 6] }).case).toBe("discrete-few");
    expect(controls.level({ ...base, steps: [1, 2, 3, 4, 5, 6, 7] }).case).toBe("discrete-many");
  });

  it("[CTL-010, CTL-014] mode-select case: few up to 6 options, many above", () => {
    const opt = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `m${i}`, label: `M${i}` }));
    expect(controls.modeSelect({ options: opt(6), active: "m0", select: noop }).case).toBe("few");
    expect(controls.modeSelect({ options: opt(7), active: "m0", select: noop }).case).toBe("many");
  });

  it("[CTL-014] stepsFrom gives the allowed values of a stepped level, none for a continuous one", () => {
    expect(controls.stepsFrom(20)).toEqual([20, 40, 60, 80, 100]);
    expect(controls.stepsFrom(1)).toBeUndefined();
    expect(controls.stepsFrom(undefined)).toBeUndefined();
  });

  it("[CTL-014] every control gets the common fields: available, pending, confirm", () => {
    const t = controls.toggle({ on: true, toggle: noop });
    expect(t).toMatchObject({ kind: "toggle", case: "default", available: true, pending: false, confirm: "none" });
    expect(controls.toggle({ on: false, toggle: noop, confirm: "hold", available: false }).confirm).toBe("hold");
    expect(controls.action({ label: "Go", icon: "mdi:play", primary: true, run: noop }).case).toBe("primary");
  });

  it("[CTL-009, CTL-014] there is a builder for every kind of controls/vocabulary.json", () => {
    const camel = (k: string) => k.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    const exported = new Set(Object.keys(controls));
    for (const kind of Object.keys(vocabulary.kinds)) {
      expect(exported.has(camel(kind)) || exported.has(`${camel(kind)}Control`), kind).toBe(true);
    }
  });
});
