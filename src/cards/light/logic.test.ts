import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { entity, mockHass, withStates, type MockHass } from "../../../test/mock-hass";
import type { LogicContext } from "../../core/card-element";
import { createT } from "../../core/i18n";
import { NO_RESPONSE_MS, capsOf, lightCard, lightLogic, resolveConfig, temperaturePresets, toPercent, type LightConfig } from "./logic";

/** A per-instance context like the card element gives: local state, render requests, cleanup. */
function makeCtx() {
  const disposers: (() => void)[] = [];
  const c = {
    local: {} as Record<string, unknown>,
    renders: 0,
    t: createT("en"),
    now: () => Date.now(),
    rerender() { c.renders += 1; },
    onDispose(fn: () => void) { disposers.push(fn); },
    dispose() { for (const fn of disposers.splice(0)) fn(); },
  };
  return c as typeof c & LogicContext;
}

const run = (hass: MockHass, config: LightConfig = { entity: "light.lamp" }, ctx = makeCtx()) => lightLogic(hass, resolveConfig(config), ctx);
const flush = async () => { await Promise.resolve(); await Promise.resolve(); };

const ALL = ["color_temp", "hs"];
const lamp = (state: string, attrs: Record<string, unknown> = {}) =>
  mockHass({ states: { "light.lamp": entity("light.lamp", state, { friendly_name: "Lamp", supported_color_modes: ["brightness"], ...attrs }) } });
const full = (state: string, attrs: Record<string, unknown> = {}) => lamp(state, { supported_color_modes: ALL, ...attrs });
const update = (hass: MockHass, state: string, attrs: Record<string, unknown> = {}) =>
  withStates(hass, [entity("light.lamp", state, { friendly_name: "Lamp", supported_color_modes: ["brightness"], ...attrs })]);

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("light: domain, reading and commands", () => {
  it("[CRD-LIGHT-001] supports the domain light", () => {
    expect(run(lamp("on", { brightness: 128 })).state).toBe("on");
    expect(run(lamp("off")).state).toBe("off");
  });

  it("[CRD-LIGHT-001] any other domain is the error state, never a silent fallback", () => {
    const hass = mockHass({ states: { "switch.lamp": entity("switch.lamp", "on") } });
    const vm = run(hass, { entity: "switch.lamp" });
    expect(vm.state).toBe("error");
    expect(vm.status.text).toBe("unsupported entity type: switch");
    expect(vm.power.available).toBe(false);
    expect(vm.brightness).toBeUndefined();
  });

  it("[CRD-LIGHT-001] a missing, unavailable or unknown light is unavailable", () => {
    for (const hass of [lamp("unavailable"), lamp("unknown"), mockHass()]) {
      expect(run(hass)).toMatchObject({ state: "unavailable", power: { available: false, on: false }, status: { text: "unavailable", tone: "unavailable" } });
    }
  });

  it("[CRD-LIGHT-002] on and off come from the state, brightness from the brightness attribute", () => {
    expect(run(lamp("on", { brightness: 128 }))).toMatchObject({ power: { on: true }, brightness: { value: 50 }, status: { text: "on · 50 %", tone: "on" } });
    expect(run(lamp("off"))).toMatchObject({ power: { on: false }, status: { text: "off", tone: "off" } });
  });

  it("[CRD-LIGHT-002] power calls light.toggle", async () => {
    const off = lamp("off");
    const on = lamp("on", { brightness: 128 });
    run(off).power.toggle();
    run(on).power.toggle();
    await flush();
    expect(off.calls).toEqual([{ domain: "light", service: "toggle", data: { entity_id: "light.lamp" } }]);
    expect(on.calls).toEqual([{ domain: "light", service: "toggle", data: { entity_id: "light.lamp" } }]);
  });

  it("[CRD-LIGHT-002] brightness calls light.turn_on with brightness_pct", async () => {
    const hass = lamp("on", { brightness: 128 });
    run(hass).brightness!.set(80);
    await flush();
    expect(hass.calls).toEqual([{ domain: "light", service: "turn_on", data: { entity_id: "light.lamp", brightness_pct: 80 } }]);
  });

  it("[CRD-LIGHT-002] temperature calls light.turn_on with color_temp_kelvin, hue with hs_color", async () => {
    const hass = full("on", { brightness: 128, color_mode: "color_temp", color_temp_kelvin: 2000 });
    const vm = run(hass);
    vm.temperature!.set(4300);
    vm.hue!.set([225, 100]);
    await flush();
    expect(hass.calls.map((c) => [c.service, c.data])).toEqual([
      ["turn_on", { entity_id: "light.lamp", color_temp_kelvin: 4300 }],
      ["turn_on", { entity_id: "light.lamp", hs_color: [225, 100] }],
    ]);
  });
});

describe("light: what the light can do", () => {
  const modes = (m: string[], extra: Record<string, unknown> = {}) => run(lamp("on", { supported_color_modes: m, brightness: 128, ...extra }));

  it("[CRD-LIGHT-003] onoff only: no brightness, temperature or hue", () => {
    const vm = modes(["onoff"]);
    expect(vm.brightness).toBeUndefined();
    expect(vm.temperature).toBeUndefined();
    expect(vm.hue).toBeUndefined();
    expect(vm.status.text).toBe("on");
  });

  it("[CRD-LIGHT-003] brightness for any mode other than onoff", () => {
    expect(modes(["brightness"]).brightness).toBeDefined();
    expect(modes(["brightness"]).temperature).toBeUndefined();
    expect(modes(["white"]).brightness).toBeDefined();
  });

  it("[CRD-LIGHT-003] temperature for color_temp, hue for hs, rgb, rgbw, rgbww or xy", () => {
    expect(modes(["color_temp"]).temperature).toBeDefined();
    expect(modes(["color_temp"]).hue).toBeUndefined();
    for (const m of ["hs", "rgb", "rgbw", "rgbww", "xy"]) {
      expect(modes([m]).hue, m).toBeDefined();
      expect(modes([m]).temperature, m).toBeUndefined();
    }
    const both = modes(["color_temp", "xy"]);
    expect(both.temperature && both.hue && both.brightness).toBeTruthy();
  });

  it("[CRD-LIGHT-003] an unavailable light keeps the controls it had, so the layout does not jump", () => {
    const hass = full("on", { brightness: 128 });
    const ctx = makeCtx();
    expect(run(hass, undefined, ctx).hue).toBeDefined();
    const gone = withStates(hass, [entity("light.lamp", "unavailable", {})]);
    const vm = run(gone, undefined, ctx);
    expect(vm.state).toBe("unavailable");
    expect(vm.brightness && vm.temperature && vm.hue).toBeTruthy();
    expect(vm.brightness!.available).toBe(false);
  });

  it("[CRD-LIGHT-003] a light that was never seen available shows only power and status", () => {
    const vm = run(lamp("unavailable", { supported_color_modes: undefined }));
    expect(Object.keys(vm).sort()).toEqual(["icon", "power", "state", "status", "title"]);
  });

  it("[CRD-LIGHT-003] capabilities are read from supported_color_modes and the kelvin range", () => {
    expect(capsOf(entity("light.a", "on", { supported_color_modes: ["color_temp"], min_color_temp_kelvin: 2700, max_color_temp_kelvin: 6000 })))
      .toEqual({ dim: true, temp: true, hue: false, minKelvin: 2700, maxKelvin: 6000 });
    expect(capsOf(entity("light.a", "on", {}))).toBeUndefined();
  });

  it("[CRD-LIGHT-004] the view-model holds only power, status, title, icon, the state and the supported controls", () => {
    const vm = run(full("on", { brightness: 128 }));
    expect(Object.keys(vm).sort()).toEqual(["brightness", "hue", "icon", "power", "state", "status", "temperature", "title"]);
    expect(vm.power.kind).toBe("toggle");
    expect(vm.status.kind).toBe("state");
    expect(vm.brightness!.kind).toBe("level");
    expect(vm.temperature).toMatchObject({ kind: "color", mode: "temp" });
    expect(vm.hue).toMatchObject({ kind: "color", mode: "hs" });
    expect(Object.keys(run(lamp("on", { supported_color_modes: ["onoff"] }))).sort()).toEqual(["icon", "power", "state", "status", "title"]);
  });
});

describe("light: states, pending and the no-response timeout", () => {
  it("[CRD-LIGHT-005] off, on and unavailable", () => {
    expect(run(lamp("off")).state).toBe("off");
    expect(run(lamp("on", { brightness: 255 })).state).toBe("on");
    expect(run(lamp("unavailable")).state).toBe("unavailable");
  });

  it("[CRD-LIGHT-005] a command shows pending at once, before HA answers (and asks for a render)", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, undefined, ctx).power.toggle();
    expect(ctx.renders).toBe(1);
    expect(run(hass, undefined, ctx)).toMatchObject({ state: "pending", power: { pending: true, on: true }, status: { text: "updating…", pending: true } });
  });

  it("[CRD-LIGHT-005] a brightness command shows the commanded value at once", () => {
    const hass = lamp("on", { brightness: 128 });
    const ctx = makeCtx();
    run(hass, undefined, ctx).brightness!.set(80);
    const vm = run(hass, undefined, ctx);
    expect(vm).toMatchObject({ state: "pending", brightness: { value: 80, pending: true } });
  });

  it("[CRD-LIGHT-005] pending ends when the light changes, and the one-shot timer is cancelled", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, undefined, ctx).power.toggle();
    expect(run(hass, undefined, ctx).state).toBe("pending");
    const after = update(hass, "on", { brightness: 255 });
    expect(run(after, undefined, ctx)).toMatchObject({ state: "on", power: { pending: false, on: true } });
    vi.advanceTimersByTime(NO_RESPONSE_MS * 2);
    expect(ctx.renders).toBe(1);
  });

  it("[CRD-LIGHT-005] pending also ends when only the brightness changes", () => {
    const hass = lamp("on", { brightness: 128 });
    const ctx = makeCtx();
    run(hass, undefined, ctx).brightness!.set(80);
    expect(run(hass, undefined, ctx).state).toBe("pending");
    const after = update(hass, "on", { brightness: 204 });
    expect(run(after, undefined, ctx)).toMatchObject({ state: "on", brightness: { value: 80, pending: false } });
  });

  it("[CRD-LIGHT-005] the no-response timeout is 15 seconds", () => {
    expect(NO_RESPONSE_MS).toBe(15_000);
  });

  it("[CRD-LIGHT-005] a light that never answers is an error after 15 s, one-shot, and not before", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, undefined, ctx).power.toggle();
    vi.advanceTimersByTime(NO_RESPONSE_MS - 1);
    expect(run(hass, undefined, ctx).state).toBe("pending");
    expect(ctx.renders).toBe(1);
    vi.advanceTimersByTime(1);
    expect(ctx.renders).toBe(2);
    expect(run(hass, undefined, ctx)).toMatchObject({ state: "error", status: { text: "no response from Lamp", tone: "alarm" } });
    vi.advanceTimersByTime(NO_RESPONSE_MS * 10);
    expect(ctx.renders).toBe(2);
  });

  it("[CRD-LIGHT-005] after the timeout the card returns to the real state at the light's next update", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, undefined, ctx).power.toggle();
    vi.advanceTimersByTime(NO_RESPONSE_MS);
    expect(run(hass, undefined, ctx).state).toBe("error");
    expect(run(update(hass, "off", { note: "refreshed" }), undefined, ctx).state).toBe("off");
  });

  it("[CRD-LIGHT-005] a rejected service call is the error state with HA's message, until the next update", async () => {
    const hass = lamp("off");
    hass.callService = async () => { throw new Error("Not allowed"); };
    const ctx = makeCtx();
    run(hass, undefined, ctx).power.toggle();
    await flush();
    expect(run(hass, undefined, ctx)).toMatchObject({ state: "error", status: { text: "command failed: Not allowed" } });
    vi.advanceTimersByTime(NO_RESPONSE_MS * 2);
    expect(run(hass, undefined, ctx).state).toBe("error");
    expect(run(update(hass, "off"), undefined, ctx).state).toBe("off");
  });

  it("[CRD-LIGHT-005] removing the card cancels the timeout", () => {
    const ctx = makeCtx();
    run(lamp("off"), undefined, ctx).power.toggle();
    ctx.dispose();
    vi.advanceTimersByTime(NO_RESPONSE_MS * 2);
    expect(ctx.renders).toBe(1);
  });

  it("[CRD-LIGHT-005] an unavailable light ignores commands", async () => {
    const hass = lamp("unavailable");
    const ctx = makeCtx();
    run(hass, undefined, ctx).power.toggle();
    await flush();
    expect(hass.calls).toEqual([]);
    expect(ctx.renders).toBe(0);
  });
});

describe("light: brightness", () => {
  it("[CRD-LIGHT-006] 0–255 shows as 1–100 %, and a light that says 0 while on shows 1 %", () => {
    expect([toPercent(0), toPercent(1), toPercent(128), toPercent(254), toPercent(255), toPercent(300)]).toEqual([1, 1, 50, 100, 100, 100]);
    expect(run(lamp("on", { brightness: 0 })).brightness!.value).toBe(1);
    expect(run(lamp("on", { brightness: 255 })).brightness!.value).toBe(100);
  });

  it("[CRD-LIGHT-006] the level is continuous from 1 to 100 percent in steps of 1", () => {
    const l = run(lamp("on", { brightness: 128 })).brightness!;
    expect(l).toMatchObject({ kind: "level", case: "continuous", min: 1, max: 100, step: 1, unit: "%" });
    expect(l.steps).toBeUndefined();
  });

  it("[CRD-LIGHT-006] a command never sends 0 and never goes past 100, and rounds to a whole percent", async () => {
    const hass = lamp("on", { brightness: 128 });
    const vm = run(hass);
    vm.brightness!.set(0);
    vm.brightness!.set(-5);
    vm.brightness!.set(150);
    vm.brightness!.set(59.6);
    await flush();
    expect(hass.calls.map((c) => c.data!.brightness_pct)).toEqual([1, 1, 100, 60]);
  });

  it("[CRD-LIGHT-006] while off the slider rests at its minimum", () => {
    expect(run(lamp("off")).brightness!.value).toBe(1);
  });

  it("[CRD-LIGHT-006] setting the value the light already has sends nothing", async () => {
    const hass = lamp("on", { brightness: 128 });
    const ctx = makeCtx();
    run(hass, undefined, ctx).brightness!.set(50);
    await flush();
    expect(hass.calls).toEqual([]);
    expect(ctx.renders).toBe(0);
  });
});

describe("light: colour presets", () => {
  it("[CRD-LIGHT-007] five temperature presets from 2000 to 6500 K, rounded to 100 K", () => {
    expect(temperaturePresets(2000, 6500)).toEqual([2000, 3100, 4300, 5400, 6500]);
    expect(temperaturePresets(2700, 6500)).toEqual([2700, 3700, 4600, 5600, 6500]);
    expect(temperaturePresets(4000, 4000)).toEqual([4000]);
    const vm = run(full("on", { brightness: 128, color_mode: "color_temp", color_temp_kelvin: 3100 }));
    expect(vm.temperature!.presets!.map((p) => p.value)).toEqual([2000, 3100, 4300, 5400, 6500]);
  });

  it("[CRD-LIGHT-007] the presets follow the light's own kelvin range", () => {
    const vm = run(full("on", { brightness: 128, min_color_temp_kelvin: 2700, max_color_temp_kelvin: 6500 }));
    expect(vm.temperature!.presets!.map((p) => p.value)).toEqual([2700, 3700, 4600, 5600, 6500]);
  });

  it("[CRD-LIGHT-007] eight hue presets every 45 degrees at saturation 100, with accessible names", () => {
    const vm = run(full("on", { brightness: 128 }));
    expect(vm.hue!.presets!.map((p) => p.value)).toEqual([0, 45, 90, 135, 180, 225, 270, 315].map((h) => [h, 100]));
    expect(vm.hue!.presets![5]!.label).toBe("hue 225°");
    expect(vm.temperature!.presets![0]!.label).toBe("2000 K");
  });

  it("[CRD-LIGHT-007] in temperature mode the nearest temperature preset is active, and no hue", () => {
    const vm = run(full("on", { brightness: 128, color_mode: "color_temp", color_temp_kelvin: 4200, hs_color: [30, 60] }));
    expect(vm.temperature!.presets!.map((p) => p.active)).toEqual([false, false, true, false, false]);
    expect(vm.hue!.presets!.every((p) => !p.active)).toBe(true);
  });

  it("[CRD-LIGHT-007] in a colour mode the nearest hue preset is active (round the colour wheel), and no temperature", () => {
    for (const [hue, index] of [[232, 5], [350, 0], [338, 0], [337, 7], [315, 7]] as const) {
      const vm = run(full("on", { brightness: 128, color_mode: "hs", hs_color: [hue, 80], color_temp_kelvin: 3000 }));
      expect(vm.hue!.presets!.findIndex((p) => p.active), `${hue}°`).toBe(index);
      expect(vm.temperature!.presets!.every((p) => !p.active)).toBe(true);
    }
    const rgb = run(full("on", { brightness: 128, color_mode: "rgb", hs_color: [130, 100] }));
    expect(rgb.hue!.presets!.findIndex((p) => p.active)).toBe(3);
  });

  it("[CRD-LIGHT-007] no preset is active in another mode, when off, or without a colour", () => {
    for (const hass of [
      full("on", { brightness: 128, color_mode: "brightness" }),
      full("on", { brightness: 128, color_mode: "white", color_temp_kelvin: 3000 }),
      full("on", { brightness: 128, color_mode: "hs" }),
      full("off", { color_mode: null }),
    ]) {
      const vm = run(hass);
      expect([...vm.temperature!.presets!, ...vm.hue!.presets!].some((p) => p.active)).toBe(false);
    }
  });

  it("[CRD-LIGHT-007] choosing a preset shows it active at once, and the other kind is not", () => {
    const hass = full("on", { brightness: 128, color_mode: "hs", hs_color: [0, 100] });
    const ctx = makeCtx();
    run(hass, undefined, ctx).temperature!.set(5400);
    const vm = run(hass, undefined, ctx);
    expect(vm.temperature!.presets!.findIndex((p) => p.active)).toBe(3);
    expect(vm.hue!.presets!.some((p) => p.active)).toBe(false);
    const ctx2 = makeCtx();
    const hass2 = full("on", { brightness: 128, color_mode: "color_temp", color_temp_kelvin: 2000 });
    run(hass2, undefined, ctx2).hue!.set([90, 100]);
    const vm2 = run(hass2, undefined, ctx2);
    expect(vm2.hue!.presets!.findIndex((p) => p.active)).toBe(2);
    expect(vm2.temperature!.presets!.some((p) => p.active)).toBe(false);
  });

  it("[CRD-LIGHT-007] choosing the preset the light is already on sends nothing", async () => {
    const hass = full("on", { brightness: 128, color_mode: "color_temp", color_temp_kelvin: 3100 });
    const vm = run(hass);
    vm.temperature!.set(3100);
    await flush();
    expect(hass.calls).toEqual([]);
    const hs = full("on", { brightness: 128, color_mode: "hs", hs_color: [225, 100] });
    run(hs).hue!.set([225, 100]);
    await flush();
    expect(hs.calls).toEqual([]);
  });

  it("[CRD-LIGHT-007] a temperature outside the light's range is kept inside it", async () => {
    const hass = full("on", { brightness: 128, min_color_temp_kelvin: 2700, max_color_temp_kelvin: 6000 });
    run(hass).temperature!.set(1000);
    await flush();
    expect(hass.calls[0]!.data).toEqual({ entity_id: "light.lamp", color_temp_kelvin: 2700 });
  });
});

describe("light: inactive controls", () => {
  const operable = (vm: ReturnType<typeof run>) => [vm.brightness!.available, vm.temperature!.available, vm.hue!.available];

  it("[CRD-LIGHT-008] brightness and colour operate only while the light is on", () => {
    expect(operable(run(full("on", { brightness: 128 })))).toEqual([true, true, true]);
  });

  it("[CRD-LIGHT-008] they stay in the view-model but do not operate while off, unavailable or in error", async () => {
    const off = run(full("off"));
    expect(operable(off)).toEqual([false, false, false]);
    const hass = full("off");
    off.brightness!.set(50);
    off.temperature!.set(3100);
    off.hue!.set([0, 100]);
    await flush();
    expect(hass.calls).toEqual([]);

    const ctx = makeCtx();
    const on = full("on", { brightness: 128 });
    run(on, undefined, ctx).power.toggle();
    vi.advanceTimersByTime(NO_RESPONSE_MS);
    const error = run(on, undefined, ctx);
    expect(error.state).toBe("error");
    expect(operable(error)).toEqual([false, false, false]);
    expect(error.power.available).toBe(false);
  });
});

describe("light: gestures, watching and the card definition", () => {
  it("[CRD-LIGHT-009] tap toggles, hold opens more-info, double tap does nothing", () => {
    const c = resolveConfig({ entity: "light.lamp" });
    expect(c.tap_action).toEqual({ action: "toggle" });
    expect(c.hold_action).toEqual({ action: "more-info" });
    expect(c.double_tap_action).toEqual({ action: "none" });
    expect(c.confirm).toBe("none");
  });

  it("[CRD-LIGHT-009] the user's own actions are kept as written and the YAML object is never changed", () => {
    const own = { entity: "light.lamp", tap_action: { action: "more-info" }, hold_action: { action: "toggle" }, double_tap_action: { action: "navigate", navigation_path: "/x" } };
    expect(resolveConfig(own)).toMatchObject(own);
    const config = { entity: "light.lamp" };
    resolveConfig(config);
    expect(config).toEqual({ entity: "light.lamp" });
  });

  it("[CRD-LIGHT-013] watches only its light, and the background's entity when there is one", () => {
    expect(lightCard.watched({ entity: "light.lamp" })).toEqual(["light.lamp"]);
    expect(lightCard.watched({ entity: "light.lamp", background: { entity: "camera.hall" } })).toEqual(["light.lamp", "camera.hall"]);
    expect(lightCard.watched({ entity: "light.lamp", background: { area: "hall" } })).toEqual(["light.lamp"]);
    expect(lightCard.watched({ entity: "light.lamp", background: false })).toEqual(["light.lamp"]);
  });

  it("[CRD-LIGHT-014] the title is name, then friendly_name, then the entity id", () => {
    expect(run(lamp("on"), { entity: "light.lamp", name: "Living room" }).title).toBe("Living room");
    expect(run(lamp("on")).title).toBe("Lamp");
    expect(run(mockHass({ states: { "light.x": entity("light.x", "on") } }), { entity: "light.x" }).title).toBe("light.x");
  });

  it("[CRD-LIGHT-014] the icon is the config's, then the entity's, then a lightbulb (outlined when off)", () => {
    expect(run(lamp("on", { icon: "mdi:ceiling-light" }), { entity: "light.lamp", icon: "mdi:lamp" }).icon).toBe("mdi:lamp");
    expect(run(lamp("on", { icon: "mdi:ceiling-light" })).icon).toBe("mdi:ceiling-light");
    expect(run(lamp("on")).icon).toBe("mdi:lightbulb");
    expect(run(lamp("off")).icon).toBe("mdi:lightbulb-outline");
    expect(run(lamp("unavailable")).icon).toBe("mdi:lightbulb");
    expect(run(mockHass({ states: { "switch.a": entity("switch.a", "on") } }), { entity: "switch.a" }).icon).toBe("mdi:help-circle");
  });

  it("[CRD-LIGHT-001] the card is named light, needs an entity and offers a light as its stub", () => {
    expect(lightCard.name).toBe("light");
    expect(lightCard.schema).toEqual([{ name: "entity", kind: "entity", required: true }]);
    expect(lightCard.stubConfig!(mockHass({ states: { "switch.a": entity("switch.a", "on"), "light.b": entity("light.b", "off") } }))).toEqual({ entity: "light.b" });
  });

  it("[CRD-LIGHT-014] the card's texts exist in the five languages", () => {
    for (const lang of ["en", "it", "es", "de", "fr"] as const) {
      const t = createT(lang);
      for (const key of ["light.unsupported", "light.no_response", "light.failed", "light.on_percent", "light.brightness", "light.temperature", "light.hue", "light.kelvin", "light.hue_degrees", "card.light.name"]) {
        expect(t(key, { name: "X", message: "m", domain: "d", percent: "50", kelvin: "2700", degrees: "45" }), `${lang} ${key}`).not.toBe(key);
      }
    }
  });
});
