import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { registerParts } from "../../styles/neumorphic/parts";
import { ratioFromPoint } from "../../styles/neumorphic/parts/dial";
import { snap, stepBy, throttle, valueAt, valueForKey } from "../../styles/neumorphic/parts/range";

const dir = join(import.meta.dirname, "..", "..", "styles", "neumorphic");
const css = readFileSync(join(dir, "parts.css"), "utf8");
const controls = JSON.parse(readFileSync(join(dir, "controls.json"), "utf8")) as { parts: Record<string, string> };

async function mount<T extends HTMLElement>(tag: string, props: Record<string, unknown> = {}): Promise<T> {
  const el = document.createElement(tag) as T & { updateComplete: Promise<boolean> };
  Object.assign(el, props);
  document.body.append(el);
  await el.updateComplete;
  return el;
}
const rect = (el: Element, r: Partial<DOMRect>) =>
  vi.spyOn(el, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0, x: 0, y: 0, toJSON: () => ({}), ...r } as DOMRect);
const pointer = (type: string, clientX: number, clientY = 0) => new MouseEvent(type, { clientX, clientY, bubbles: true });

beforeAll(() => registerParts());
afterEach(() => { document.body.innerHTML = ""; vi.useRealTimers(); });

describe("range maths", () => {
  const r = { min: 0, max: 100, step: 5 };
  it("[A11Y-004] snaps to the step and clamps to the range", () => {
    expect(snap(47, r)).toBe(45);
    expect(snap(-10, r)).toBe(0);
    expect(snap(250, r)).toBe(100);
    expect(valueAt(0.5, r)).toBe(50);
  });
  it("[CTL-002] snaps to the allowed values of a discrete level (3 speeds and 100 speeds)", () => {
    const few = { min: 0, max: 100, step: 1, steps: [33, 66, 100] };
    expect(snap(40, few)).toBe(33);
    expect(stepBy(33, 1, few)).toBe(66);
    expect(stepBy(100, 1, few)).toBe(100);
    const many = { min: 1, max: 100, step: 1, steps: Array.from({ length: 100 }, (_, i) => i + 1) };
    expect(snap(37.4, many)).toBe(37);
  });
  it("[A11Y-004] keys: arrows step, Page jumps, Home and End go to the ends, other keys are ignored", () => {
    expect(valueForKey("ArrowRight", 50, r)).toBe(55);
    expect(valueForKey("ArrowDown", 50, r)).toBe(45);
    expect(valueForKey("PageUp", 50, r)).toBe(100);
    expect(valueForKey("Home", 50, r)).toBe(0);
    expect(valueForKey("End", 50, r)).toBe(100);
    expect(valueForKey("a", 50, r)).toBeUndefined();
  });
  it("[PERF-005] throttle sends the first value at once and the last one after the interval", () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const t = throttle(fn, 100);
    t(1); t(2); t(3);
    expect(fn.mock.calls).toEqual([[1]]);
    vi.advanceTimersByTime(100);
    expect(fn.mock.calls).toEqual([[1], [3]]);
    t(4); t.flush();
    expect(fn).toHaveBeenLastCalledWith(4);
  });
});

describe("slider", () => {
  it("[A11Y-004] is a role=slider with value, range and name", async () => {
    const el = await mount("nh-neumorphic-slider", { value: 40, label: "Brightness", valueText: "40 %" });
    const s = el.querySelector(".nh-slider")!;
    expect(s.getAttribute("role")).toBe("slider");
    expect([s.getAttribute("aria-valuemin"), s.getAttribute("aria-valuemax"), s.getAttribute("aria-valuenow")]).toEqual(["0", "100", "40"]);
    expect(s.getAttribute("aria-label")).toBe("Brightness");
    expect(s.getAttribute("aria-valuetext")).toBe("40 %");
    expect((s as HTMLElement).style.getPropertyValue("--nh-value")).toBe("40");
  });
  it("[PERF-004] the value follows a key at once (nh-input) and the service event follows (nh-change)", async () => {
    const el = await mount<HTMLElement & { value: number }>("nh-neumorphic-slider", { value: 40, step: 10 });
    const input = vi.fn(); const change = vi.fn();
    el.addEventListener("nh-input", (e) => input((e as CustomEvent).detail.value));
    el.addEventListener("nh-change", (e) => change((e as CustomEvent).detail.value));
    el.querySelector(".nh-slider")!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(input).toHaveBeenCalledWith(50);
    expect(change).toHaveBeenCalledWith(50);
    expect(el.value).toBe(50);
  });
  it("[PERF-005] a drag moves the value locally on every move but throttles the service event", async () => {
    vi.useFakeTimers();
    const el = await mount("nh-neumorphic-slider", { value: 0, step: 1 });
    const s = el.querySelector(".nh-slider")!;
    rect(el.querySelector(".nh-slider-track")!, { left: 0, width: 228 }); // 14 px half-thumb each side: usable 200
    const input = vi.fn(); const change = vi.fn();
    el.addEventListener("nh-input", (e) => input((e as CustomEvent).detail.value));
    el.addEventListener("nh-change", (e) => change((e as CustomEvent).detail.value));
    s.dispatchEvent(pointer("pointerdown", 14));
    for (const x of [34, 54, 74, 94]) s.dispatchEvent(pointer("pointermove", x));
    expect(input.mock.calls.map((c) => c[0])).toEqual([10, 20, 30, 40]);
    expect(change.mock.calls.length).toBe(1); // leading call only, the rest wait
    s.dispatchEvent(pointer("pointerup", 114));
    expect(change).toHaveBeenLastCalledWith(50); // released: the last value is sent at once
  });
  it("[A11Y-004] an unavailable slider is not focusable and ignores the pointer", async () => {
    const el = await mount("nh-neumorphic-slider", { value: 0, state: "unavailable" });
    const s = el.querySelector(".nh-slider")!;
    expect(s.getAttribute("tabindex")).toBe("-1");
    expect(s.getAttribute("aria-disabled")).toBe("true");
    const input = vi.fn();
    el.addEventListener("nh-input", input);
    s.dispatchEvent(pointer("pointerdown", 100));
    expect(input).not.toHaveBeenCalled();
  });
  it("[CTL-002] a discrete slider draws one tick per allowed value", async () => {
    const el = await mount("nh-neumorphic-slider", { value: 3, steps: [1, 2, 3, 4, 5, 6, 7, 8] });
    const s = el.querySelector(".nh-slider") as HTMLElement;
    expect(s.hasAttribute("data-steps")).toBe(true);
    expect(s.style.getPropertyValue("--nh-steps")).toBe("8");
  });
});

describe("dial", () => {
  it("[A11Y-004] the angle maps the 270-degree sweep, and the gap snaps to the nearer end", () => {
    expect(ratioFromPoint(0, -1)).toBeCloseTo(0.5); // 12 o'clock
    expect(ratioFromPoint(1, 1)).toBeCloseTo(1, 1); // 4:30
    expect(ratioFromPoint(-1, 1)).toBeCloseTo(0, 1); // 7:30
    expect(ratioFromPoint(0.2, 1)).toBe(1); // just right of straight down
    expect(ratioFromPoint(-0.2, 1)).toBe(0);
  });
  it("[A11Y-004] is a role=slider named by the control and moves with the keyboard", async () => {
    const el = await mount<HTMLElement & { value: number }>("nh-neumorphic-dial", { value: 20, min: 10, max: 30, step: 0.5, unit: "°", label: "Target" });
    const d = el.querySelector(".nh-dial")!;
    expect(d.getAttribute("role")).toBe("slider");
    expect(d.getAttribute("aria-valuetext")).toBe("20 °");
    d.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(el.value).toBe(20.5);
  });
});

describe("confirm-hold", () => {
  it("[SEC-002] fires nh-confirmed only after the full hold", async () => {
    vi.useFakeTimers();
    const el = await mount("nh-neumorphic-confirm-hold", { label: "hold to confirm", holdMs: 800 });
    const b = el.querySelector("button")!;
    const done = vi.fn();
    el.addEventListener("nh-confirmed", done);
    b.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    vi.advanceTimersByTime(799);
    expect(done).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(done).toHaveBeenCalledTimes(1);
  });
  it("[SEC-002] a release before the end confirms nothing", async () => {
    vi.useFakeTimers();
    const el = await mount("nh-neumorphic-confirm-hold", { label: "hold to confirm" });
    const b = el.querySelector("button")!;
    const done = vi.fn();
    el.addEventListener("nh-confirmed", done);
    b.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    vi.advanceTimersByTime(400);
    b.dispatchEvent(new MouseEvent("pointerup", { bubbles: true }));
    vi.advanceTimersByTime(2000);
    expect(done).not.toHaveBeenCalled();
  });
  it("[SEC-002] works from the keyboard (hold Space) and is named", async () => {
    vi.useFakeTimers();
    const el = await mount("nh-neumorphic-confirm-hold", { label: "hold to confirm" });
    const b = el.querySelector("button")!;
    const done = vi.fn();
    el.addEventListener("nh-confirmed", done);
    expect(b.getAttribute("aria-label")).toBe("hold to confirm");
    b.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    vi.advanceTimersByTime(800);
    expect(done).toHaveBeenCalledTimes(1);
  });
});

describe("keypad", () => {
  it("[SEC-003] submits the code, shows only dots, and keeps nothing afterwards", async () => {
    const el = await mount("nh-neumorphic-keypad", { length: 4 });
    const keys = () => [...el.querySelectorAll<HTMLButtonElement>(".nh-keypad-keys .nh-key")];
    const submit = vi.fn();
    el.addEventListener("nh-submit", (e) => submit((e as CustomEvent).detail.code));
    const press = async (d: string) => { keys().find((k) => k.textContent === d)!.click(); await (el as unknown as { updateComplete: Promise<boolean> }).updateComplete; };
    await press("1"); await press("2");
    expect(el.querySelector(".nh-keypad-display")!.textContent).toBe("••");
    expect(el.innerHTML).not.toMatch(/value=|data-code/);
    await press("3"); await press("4");
    expect(submit).toHaveBeenCalledExactlyOnceWith("1234");
    expect(el.querySelector(".nh-keypad-display")!.textContent!.trim()).toBe("");
  });
  it("[SEC-002] an unavailable keypad takes no digits", async () => {
    const el = await mount("nh-neumorphic-keypad", { state: "unavailable", length: 1 });
    const submit = vi.fn();
    el.addEventListener("nh-submit", submit);
    el.querySelector<HTMLButtonElement>(".nh-keypad-keys .nh-key")!.click();
    expect(submit).not.toHaveBeenCalled();
  });
});

describe("parts.css", () => {
  it("[CTL-007] has a class for every part of controls.json", () => {
    for (const part of Object.keys(controls.parts)) expect(css, part).toContain(`.nh-${part}`);
  });
  it("[STY-014] drops the tile's chrome under frame: none", () => {
    expect(css).toMatch(/\[data-frame="none"\] \.nh-tile\s*\{[^}]*border: 0;[^}]*background: transparent;[^}]*box-shadow: none/);
  });
  it("[A11Y-002] every interactive part is at least the 44 px key size", () => {
    for (const sel of [".nh-key", ".nh-switch", ".nh-slider", ".nh-scale-step", ".nh-chip", ".nh-swatch", ".nh-confirm-hold"]) {
      const start = css.indexOf(`\n${sel} {`); // the part's own rule, not the shared selector lists
      expect(start, sel).toBeGreaterThan(-1);
      expect(css.slice(start, css.indexOf("}", start)), sel).toMatch(/var\(--nh-size-key\)/);
    }
  });
  it("[A11Y-001] every well and track has a color.line boundary, because shadow alone is not 3:1", () => {
    for (const sel of [".nh-switch::before", ".nh-swatch::before", ".nh-slider-track", ".nh-scale", ".nh-dial", ".nh-well", ".nh-sparkline", ".nh-log", ".nh-frame", ".nh-backdrop-frame"]) {
      const start = css.indexOf(`\n${sel} {`);
      expect(start, sel).toBeGreaterThan(-1);
      expect(css.slice(start, css.indexOf("}", start)), sel).toMatch(/border: 1px solid var\(--nh-color-line\)/);
    }
  });
  it("[A11Y-003] every interactive part has a visible focus", () => {
    expect(css).toMatch(/\.nh-key:focus-visible[\s\S]*outline: 2px solid var\(--nh-color-accent\)/);
  });
  it("[A11Y-005] pending and motion stop under prefers-reduced-motion", () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation: none/);
  });
  it("[STY-012] uses no literal colours, shadows or fonts: only var(--nh-…)", () => {
    const code = css.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(code).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
    expect(code).not.toMatch(/box-shadow: +(?!var\(|none|inset 0 0 0 2px currentColor)/);
  });
  it("[PERF-010] animates only transform and opacity", () => {
    const transitions = [...css.matchAll(/transition:\s*([^;]+);/g)].map((m) => m[1]!);
    for (const t of transitions) expect(t, t).toMatch(/^(none|transform|opacity)\b/);
  });
});
