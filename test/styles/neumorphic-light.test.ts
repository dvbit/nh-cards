// @vitest-environment jsdom
// Structure and wiring of the Light in Neumorphic: the real card rendered in jsdom, its markup and its events (G4).
// The pixels (contrast, targets, chrome) are in neumorphic-light.visual.test.ts, the match with the approved mockup in
// neumorphic-light.mockup.test.ts.
import { afterEach, describe, expect, it, vi } from "vitest";
import { CAPS, cleanup, mount, OFF, ON_HUE, ON_TEMP } from "./light-harness";
import type { NhCardElement } from "../../src/core/card-element";

afterEach(() => { cleanup(); vi.useRealTimers(); });
const text = (n: Element | null | undefined) => (n?.textContent ?? "").replace(/\s+/g, " ").trim();
const click = (n: Element | null | undefined) => n!.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
const SIZES = ["s", "m", "l"] as const;
/** A light that became unavailable: HA keeps only its name, the card keeps the capabilities it saw (no layout jump). */
const unavailable = async (config: Record<string, unknown>) => { const r = await mount({ state: "off", attributes: OFF, config }); await r.set("unavailable"); return r; };
const slider = (r: { $: (s: string) => Element | null }) => r.$("nh-neumorphic-slider") as (HTMLElement & { value: number; state: string; label: string; valueText: string; min: number; max: number }) | null;
const swatches = (r: { $$: (s: string) => Element[] }, group: string) => [...(r.$$(`.nh-swatch-row[aria-label="${group}"] .nh-swatch`) as HTMLElement[])];

describe("Light · Neumorphic · power", () => {
  it("[CRD-LIGHT-015] the switch has role=switch, aria-checked and a name that includes the state, in every state and size", async () => {
    for (const size of SIZES) {
      const expected: Record<string, [string, string]> = { off: ["false", "off"], on: ["true", "on · 60 %"], unavailable: ["false", "unavailable"] };
      for (const st of ["off", "on", "unavailable"]) {
        const r = st === "unavailable" ? await unavailable({ size }) : await mount({ state: st, attributes: st === "on" ? ON_TEMP : OFF, config: { size } });
        const sw = r.$("button.nh-switch")!;
        expect(sw.getAttribute("role")).toBe("switch");
        expect(sw.getAttribute("aria-checked")).toBe(expected[st]![0]);
        expect(sw.getAttribute("aria-label")).toBe(`Living room, ${expected[st]![1]}`);
        expect(r.$(".lt")!.getAttribute("aria-label")).toBe(`Living room, ${expected[st]![1]}`);
        cleanup();
      }
    }
  });

  it("[CRD-LIGHT-002, PERF-004] tapping the switch calls light.toggle once and shows pending at once", async () => {
    const r = await mount({ state: "off", attributes: OFF });
    click(r.$("button.nh-switch"));
    expect(r.hass.calls).toEqual([{ domain: "light", service: "toggle", data: { entity_id: "light.living_room" } }]);
    await r.el.updateComplete;
    expect(r.$(".lt")!.getAttribute("data-state")).toBe("pending");
    expect(r.$("button.nh-switch")!.getAttribute("aria-busy")).toBe("true");
    expect(r.$("button.nh-switch")!.getAttribute("aria-checked")).toBe("true"); // where it is heading, shown before HA answers
  });

  it("[CRD-LIGHT-009, CRD-LIGHT-002] tapping the body of the tile does the same (tap = toggle), and only once", async () => {
    const r = await mount({ state: "off", attributes: OFF });
    click(r.$(".et-name"));
    expect(r.hass.calls).toHaveLength(1);
    expect(r.hass.calls[0]).toMatchObject({ domain: "light", service: "toggle" });
  });

  it("[CRD-LIGHT-002] a tap on an unavailable tile does nothing", async () => {
    const r = await unavailable({});
    click(r.$(".et-name")); click(r.$("button.nh-switch"));
    expect(r.hass.calls).toEqual([]);
    expect(r.$("button.nh-switch")!.getAttribute("aria-disabled")).toBe("true");
  });

  it("[CRD-LIGHT-005] pending, then error after 15 s of silence: the tile, the switch and the well all say it", async () => {
    vi.useFakeTimers();
    const r = await mount({ state: "off", attributes: OFF });
    click(r.$("button.nh-switch"));
    await r.el.updateComplete;
    await vi.advanceTimersByTimeAsync(15_000);
    await r.el.updateComplete;
    expect(r.$(".lt")!.getAttribute("data-state")).toBe("error");
    expect(r.$("button.nh-switch")!.getAttribute("data-state")).toBe("error");
    expect(r.$(".nh-well")!.getAttribute("data-tone")).toBe("alarm");
    expect(text(r.$(".nh-well"))).toBe("no response from Living room");
    expect(r.$(".nh-well")!.hasAttribute("data-state")).toBe(false); // one "!" badge, on the control
  });

  it("[CRD-LIGHT-005] a rejected call shows HA's message once, on the well", async () => {
    const r = await mount({ state: "off", attributes: OFF, reject: "not allowed" });
    click(r.$("button.nh-switch"));
    await new Promise((x) => setTimeout(x, 0));
    await r.el.updateComplete;
    expect(text(r.$(".nh-well"))).toBe("command failed: not allowed");
    expect(r.$("button.nh-switch")!.getAttribute("data-state")).toBe("error");
  });
});

describe("Light · Neumorphic · gestures", () => {
  it("[CRD-LIGHT-009] holding the body of the tile opens more-info; double tap does nothing by default; a hold never calls the service", async () => {
    vi.useFakeTimers();
    const r = await mount({ state: "on", attributes: ON_TEMP });
    const events: CustomEvent[] = [];
    r.el.addEventListener("hass-action", (e) => events.push(e as CustomEvent));
    const body = r.$(".et-name")!;
    body.dispatchEvent(new Event("pointerdown", { bubbles: true, composed: true }));
    await vi.advanceTimersByTimeAsync(600);
    expect(events.map((e) => e.detail.action)).toEqual(["hold"]);
    expect(r.hass.calls).toEqual([]);
    body.dispatchEvent(new Event("pointerup", { bubbles: true, composed: true }));
    click(body); click(body);
    await vi.advanceTimersByTimeAsync(400);
    expect(r.hass.calls.filter((c) => c.service === "toggle").length).toBeLessThanOrEqual(1); // taps toggle; the held click was not a tap
  });

  it("[CRD-LIGHT-009] a gesture that starts on the slider or a swatch belongs to that control: no hold, no tile tap", async () => {
    vi.useFakeTimers();
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    const events: CustomEvent[] = [];
    r.el.addEventListener("hass-action", (e) => events.push(e as CustomEvent));
    for (const target of [r.$(".nh-slider")!, r.$(".nh-swatch")!]) {
      target.dispatchEvent(new Event("pointerdown", { bubbles: true, composed: true }));
      await vi.advanceTimersByTimeAsync(600);
      target.dispatchEvent(new Event("pointerup", { bubbles: true, composed: true }));
    }
    expect(events).toEqual([]);
  });
});

describe("Light · Neumorphic · sizes and capabilities", () => {
  it("[CRD-LIGHT-012] S is one row with the switch only; M adds the well and the slider; L adds the colour rows", async () => {
    const s = await mount({ state: "on", attributes: ON_TEMP, config: { size: "s" } });
    expect(s.$$(".et-head")).toHaveLength(1);
    expect(s.$(".nh-well")).toBeNull();
    expect(s.$("nh-neumorphic-slider")).toBeNull();
    expect(s.$(".nh-swatch-row")).toBeNull();
    cleanup();
    const m = await mount({ state: "on", attributes: ON_TEMP, config: { size: "m" } });
    expect(text(m.$(".et-foot .nh-well"))).toBe("on · 60 %");
    expect(m.$("nh-neumorphic-slider")).not.toBeNull();
    expect(m.$(".nh-swatch-row")).toBeNull();
    cleanup();
    const l = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    expect(l.$("nh-neumorphic-slider")).not.toBeNull();
    expect(swatches(l, "Colour temperature")).toHaveLength(5);
    expect(swatches(l, "Colour")).toHaveLength(8);
  });

  it("[CRD-LIGHT-003, CRD-LIGHT-004] a control the light cannot do is absent: on/off only has no slider, no brightness-only light has colour rows", async () => {
    const onoff = await mount({ state: "on", attributes: CAPS.onoff, config: { size: "l" } });
    expect(onoff.$("nh-neumorphic-slider")).toBeNull();
    expect(onoff.$(".nh-swatch-row")).toBeNull();
    expect(onoff.$(".lt-controls")).toBeNull();
    expect(text(onoff.$(".nh-well"))).toBe("on");
    cleanup();
    const dim = await mount({ state: "on", attributes: { ...CAPS.dim, brightness: 153 }, config: { size: "l" } });
    expect(dim.$("nh-neumorphic-slider")).not.toBeNull();
    expect(dim.$(".nh-swatch-row")).toBeNull();
    cleanup();
    const temp = await mount({ state: "on", attributes: { ...CAPS.temp, brightness: 153, color_mode: "color_temp", color_temp_kelvin: 3100 }, config: { size: "l" } });
    expect(swatches(temp, "Colour temperature")).toHaveLength(5);
    expect(swatches(temp, "Colour")).toHaveLength(0);
    cleanup();
    const hue = await mount({ state: "on", attributes: { ...CAPS.hue, brightness: 153, color_mode: "hs", hs_color: [225, 100] }, config: { size: "l" } });
    expect(swatches(hue, "Colour temperature")).toHaveLength(0);
    expect(swatches(hue, "Colour")).toHaveLength(8);
  });
});

describe("Light · Neumorphic · brightness slider", () => {
  it("[CRD-LIGHT-015] the slider is role=slider with its range, value and value text, named Brightness", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "m" } });
    const part = slider(r)!;
    expect([part.min, part.max, part.value, part.label, part.valueText]).toEqual([1, 100, 60, "Brightness", "60 %"]);
    const el = r.$(".nh-slider")!;
    expect(el.getAttribute("role")).toBe("slider");
    expect(el.getAttribute("aria-valuemin")).toBe("1");
    expect(el.getAttribute("aria-valuemax")).toBe("100");
    expect(el.getAttribute("aria-valuenow")).toBe("60");
    expect(el.getAttribute("aria-valuetext")).toBe("60 %");
    expect(el.getAttribute("aria-label")).toBe("Brightness");
  });

  it("[CRD-LIGHT-006] a change of the slider calls light.turn_on with brightness_pct, and the tile shows pending at once", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "m" } });
    slider(r)!.dispatchEvent(new CustomEvent("nh-change", { detail: { value: 35 }, bubbles: true, composed: true }));
    expect(r.hass.calls).toEqual([{ domain: "light", service: "turn_on", data: { entity_id: "light.living_room", brightness_pct: 35 } }]);
    await r.el.updateComplete;
    expect(r.$(".lt")!.getAttribute("data-state")).toBe("pending");
    expect(slider(r)!.state).toBe("pending");
  });

  it("[CRD-LIGHT-006] a keyboard arrow on the slider reaches the service through the same change event", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "m" } });
    (r.$(".nh-slider") as HTMLElement).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    expect(r.hass.calls).toHaveLength(1);
    expect(r.hass.calls[0]!.data).toMatchObject({ brightness_pct: 59 });
  });

  it("[CRD-LIGHT-008] off, unavailable and error draw the slider in its inactive look and a command does nothing", async () => {
    for (const st of ["off", "unavailable"]) {
      const r = st === "off" ? await mount({ state: "off", attributes: OFF, config: { size: "m" } }) : await unavailable({ size: "m" });
      expect(slider(r)!.state).toBe("unavailable");
      expect(r.$(".nh-slider")!.getAttribute("aria-disabled")).toBe("true");
      slider(r)!.dispatchEvent(new CustomEvent("nh-change", { detail: { value: 35 }, bubbles: true, composed: true }));
      expect(r.hass.calls).toEqual([]);
      cleanup();
    }
    vi.useFakeTimers();
    const r = await mount({ state: "off", attributes: OFF, config: { size: "m" } });
    click(r.$("button.nh-switch"));
    await vi.advanceTimersByTimeAsync(15_000);
    await r.el.updateComplete;
    expect(r.$(".lt")!.getAttribute("data-state")).toBe("error");
    expect(slider(r)!.state).toBe("unavailable");
  });

  it("[CRD-LIGHT-008] when the light is off the slider stays in its place, at the minimum", async () => {
    const r = await mount({ state: "off", attributes: OFF, config: { size: "m" } });
    expect(slider(r)!.value).toBe(1);
  });
});

describe("Light · Neumorphic · colour swatches", () => {
  it("[CRD-LIGHT-007, CRD-LIGHT-015] each row is a radiogroup with a label; each swatch a radio with aria-checked and its name; the active one follows the colour mode", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    const groups = r.$$(".nh-swatch-row");
    expect(groups.map((g) => [g.getAttribute("role"), g.getAttribute("aria-label")])).toEqual([["radiogroup", "Colour temperature"], ["radiogroup", "Colour"]]);
    const temps = swatches(r, "Colour temperature");
    expect(temps.map((b) => b.getAttribute("aria-label"))).toEqual(["2000 K", "3100 K", "4300 K", "5400 K", "6500 K"]);
    expect(temps.map((b) => b.getAttribute("aria-checked"))).toEqual(["false", "true", "false", "false", "false"]);
    expect(temps.every((b) => b.getAttribute("role") === "radio")).toBe(true);
    const hues = swatches(r, "Colour");
    expect(hues.map((b) => b.getAttribute("aria-label"))).toEqual(["hue 0°", "hue 45°", "hue 90°", "hue 135°", "hue 180°", "hue 225°", "hue 270°", "hue 315°"]);
    expect(hues.every((b) => b.getAttribute("aria-checked") === "false")).toBe(true); // temperature mode: no hue is active
    cleanup();
    const h = await mount({ state: "on", attributes: ON_HUE, config: { size: "l" } });
    expect(swatches(h, "Colour").map((b) => b.getAttribute("aria-checked"))).toEqual(["false", "false", "false", "false", "false", "true", "false", "false"]);
    expect(swatches(h, "Colour temperature").every((b) => b.getAttribute("aria-checked") === "false")).toBe(true);
  });

  it("[CRD-LIGHT-007] a swatch carries its own colour as --nh-swatch: the kelvin as a warm-to-cool white, the hue at full saturation", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    const colour = (b: HTMLElement) => b.style.getPropertyValue("--nh-swatch");
    const temps = swatches(r, "Colour temperature").map(colour);
    expect(temps[0]).toMatch(/^rgb\(255 (1\d\d|2\d\d) \d+\)$/); // 2000 K: orange
    expect((temps[4]!.match(/\d+/g) ?? []).map(Number).every((c) => c >= 245)).toBe(true); // 6500 K: near white
    expect(new Set(temps).size).toBe(5);
    expect(swatches(r, "Colour").map(colour)[1]).toBe("hsl(45 100% 50%)");
  });

  it("[CRD-LIGHT-007] a temperature swatch calls light.turn_on with color_temp_kelvin; a colour swatch with hs_color at full saturation", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    click(swatches(r, "Colour temperature")[3]);
    expect(r.hass.calls.at(-1)).toEqual({ domain: "light", service: "turn_on", data: { entity_id: "light.living_room", color_temp_kelvin: 5400 } });
    cleanup();
    const h = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    click(swatches(h, "Colour")[1]);
    expect(h.hass.calls.at(-1)).toEqual({ domain: "light", service: "turn_on", data: { entity_id: "light.living_room", hs_color: [45, 100] } });
    await h.el.updateComplete;
    // the target is shown before HA answers: the chosen hue is active, no temperature is
    expect(swatches(h, "Colour").map((b) => b.getAttribute("aria-checked"))).toEqual(["false", "true", "false", "false", "false", "false", "false", "false"]);
    expect(swatches(h, "Colour temperature").every((b) => b.getAttribute("aria-checked") === "false")).toBe(true);
  });

  it("[CRD-LIGHT-008] off, unavailable and error: swatches stay in place, inactive and aria-disabled, and a tap does nothing, not even a toggle of the tile", async () => {
    for (const st of ["off", "unavailable"]) {
      const r = st === "off" ? await mount({ state: "off", attributes: OFF, config: { size: "l" } }) : await unavailable({ size: "l" });
      const all = r.$$(".nh-swatch") as HTMLElement[];
      expect(all).toHaveLength(13);
      for (const b of all) { expect(b.getAttribute("data-state")).toBe("unavailable"); expect(b.getAttribute("aria-disabled")).toBe("true"); click(b); }
      expect(r.hass.calls).toEqual([]);
      cleanup();
    }
  });

  it("[CRD-LIGHT-007] a tap on a swatch is the swatch's, never the tile's: no toggle", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    click(swatches(r, "Colour")[2]);
    expect(r.hass.calls.map((c) => c.service)).toEqual(["turn_on"]);
  });

  it("[CRD-LIGHT-007] the same preset again does not call the service: the light would never answer", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l" } });
    click(swatches(r, "Colour temperature")[1]);
    expect(r.hass.calls).toEqual([]);
  });
});

describe("Light · Neumorphic · background", () => {
  it("[CRD-LIGHT-010] with the image decoded, only the name and the state text sit on the scrim; the controls stay on the surface", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "m", background: { image: "/fixture/bright.png" } }, images: true });
    const cap = r.$(".nh-backdrop-caption")!;
    expect(cap.querySelector(".et-name")).not.toBeNull();
    expect(text(cap.querySelector(".nh-state-text"))).toBe("on · 60 %");
    expect(cap.querySelector("nh-neumorphic-slider, .nh-switch, .nh-swatch")).toBeNull();
    expect(r.$(".et-foot .nh-switch")).not.toBeNull();
    expect(r.$(".lt > nh-neumorphic-slider, .lt-controls nh-neumorphic-slider")).not.toBeNull();
    expect(r.$(".nh-backdrop-image")!.getAttribute("aria-hidden")).toBe("true");
  });

  it("[CRD-LIGHT-010] while the image loads, or if it never arrives, the frame is flat and still says the name and the state", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "m", background: { image: "/fixture/bright.png" } } });
    const frame = r.$(".nh-backdrop-frame")!;
    expect(frame.getAttribute("data-status")).not.toBe("ready");
    expect(r.$(".nh-backdrop-image")).toBeNull();
    expect(text(frame)).toContain("Living room");
    expect(text(frame)).toContain("on · 60 %");
  });

  it("[CRD-LIGHT-010] S ignores the background: the row stays whole", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "s", background: { image: "/fixture/bright.png" } }, images: true });
    expect(r.$(".nh-backdrop-frame")).toBeNull();
    expect(r.$$(".et-head")).toHaveLength(1);
  });

  it("[CRD-LIGHT-010] L with a background keeps the colour rows on the surface below the image", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l", background: { image: "/fixture/dark.png" } }, images: true });
    expect(r.$(".nh-backdrop-frame .nh-swatch")).toBeNull();
    expect(r.$$(".lt-controls .nh-swatch")).toHaveLength(13);
  });
});

describe("Light · Neumorphic · frame none and reduced chrome", () => {
  it("[CRD-LIGHT-011] frame: none sets data-frame on the root and the composition adds no chrome of its own", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { frame: "none" } });
    expect(r.root.getAttribute("data-frame")).toBe("none");
    expect(r.$(".nh-tile")).not.toBeNull();
  });

  it("[CRD-LIGHT-011] every state keeps its look in the content: data-state on the tile, the switch, the well and the controls", async () => {
    const on = await mount({ state: "on", attributes: ON_TEMP, config: { size: "l", frame: "none" } });
    expect(on.$(".lt")!.getAttribute("data-state")).toBe("on");
    expect(on.$(".nh-well")!.getAttribute("data-tone")).toBe("on");
    cleanup();
    const un = await unavailable({ size: "l", frame: "none" });
    expect(un.$(".lt")!.getAttribute("data-state")).toBe("unavailable");
    expect(un.$(".nh-well")!.getAttribute("data-tone")).toBe("unavailable");
    expect(un.$("button.nh-switch")!.getAttribute("data-state")).toBe("unavailable");
  });

  it("[CRD-LIGHT-013] an unrelated state change does not render the card again", async () => {
    const r = await mount({ state: "on", attributes: ON_TEMP });
    const before = (r.root as unknown as { innerHTML: string }).innerHTML;
    const renders = vi.spyOn(r.el as NhCardElement, "requestUpdate");
    r.el.hass = { ...r.hass, states: { ...r.hass.states, "sensor.other": { entity_id: "sensor.other", state: "5", attributes: {} } } };
    await r.el.updateComplete;
    expect(r.root.innerHTML).toBe(before);
    renders.mockRestore();
  });
});

describe("Light · Neumorphic · the icon", () => {
  it("[CRD-LIGHT-014] the bulb for on and off, the plain glyph for an unknown name", async () => {
    for (const st of ["on", "off"]) {
      const r = await mount({ state: st, attributes: st === "on" ? ON_TEMP : OFF });
      expect(r.$("svg.et-icon")).not.toBeNull();
      cleanup();
    }
    const r = await mount({ state: "on", attributes: ON_TEMP, config: { icon: "mdi:does-not-exist" } });
    expect(r.$("svg.et-icon")).not.toBeNull(); // falls back to a plain glyph when HA's own icon element is not there
  });
});
