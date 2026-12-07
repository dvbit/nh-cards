// @req ARC-008, ARC-010, ARC-011, CTL-001, PERF-002, PERF-004, PERF-005, PERF-006
// @req CRD-LIGHT-001, CRD-LIGHT-002, CRD-LIGHT-003, CRD-LIGHT-004, CRD-LIGHT-005, CRD-LIGHT-006, CRD-LIGHT-007
// @req CRD-LIGHT-008, CRD-LIGHT-009, CRD-LIGHT-013, CRD-LIGHT-014
// Light: one light with power, brightness and, when the light can do it, a colour temperature and a hue.
// Logic only: it says WHAT is controlled (toggle, state, level, color), never how it is drawn.
import type { CardDefinition, LogicContext, ViewModel } from "../../core/card-element";
import { color, level, state as stateControl, toggle, type Color, type ColorPreset, type Level, type State, type Toggle, type Tone } from "../../controls";
import type { CardState, CommonConfig, Hass, HassEntity } from "../../core/types";

export type LightConfig = CommonConfig;

export interface LightViewModel extends ViewModel {
  title: string;
  icon: string;
  power: Toggle;
  status: State;
  /** only when the light dims */
  brightness?: Level;
  /** only when the light has `color_temp` */
  temperature?: Color;
  /** only when the light has a colour mode (`hs`, `rgb`, `rgbw`, `rgbww`, `xy`) */
  hue?: Color;
}

/** How long a command may stay pending before the card says the light did not answer (CRD-LIGHT-005; one-shot, PERF-002). */
export const NO_RESPONSE_MS = 15_000;

export const DEFAULT_MIN_KELVIN = 2000;
export const DEFAULT_MAX_KELVIN = 6500;
export const HUES = [0, 45, 90, 135, 180, 225, 270, 315] as const;
const SATURATION = 100;
const HUE_MODES = ["hs", "rgb", "rgbw", "rgbww", "xy"] as const;

const domainOf = (id: string): string => id.split(".")[0] ?? "";
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

/** Default actions; the user's YAML is never changed (CRD-LIGHT-009). */
export function resolveConfig(config: LightConfig): LightConfig {
  return {
    ...config,
    tap_action: config.tap_action ?? { action: "toggle" },
    hold_action: config.hold_action ?? { action: "more-info" },
    double_tap_action: config.double_tap_action ?? { action: "none" },
    confirm: config.confirm ?? "none",
  };
}

// ---- what the light can do (CRD-LIGHT-003) -------------------------------------------------------------------------------
export interface Caps { dim: boolean; temp: boolean; hue: boolean; minKelvin: number; maxKelvin: number }
const NO_CAPS: Caps = { dim: false, temp: false, hue: false, minKelvin: DEFAULT_MIN_KELVIN, maxKelvin: DEFAULT_MAX_KELVIN };

const numberOr = (v: unknown, fallback: number): number => (typeof v === "number" && Number.isFinite(v) ? v : fallback);

/** From `supported_color_modes`: brightness for any mode but `onoff`, temperature for `color_temp`, hue for the colour modes. */
export function capsOf(entity: HassEntity): Caps | undefined {
  const modes = entity.attributes.supported_color_modes;
  if (!Array.isArray(modes)) return undefined;
  const list = modes.filter((m): m is string => typeof m === "string");
  return {
    dim: list.some((m) => m !== "onoff"),
    temp: list.includes("color_temp"),
    hue: list.some((m) => (HUE_MODES as readonly string[]).includes(m)),
    minKelvin: numberOr(entity.attributes.min_color_temp_kelvin, DEFAULT_MIN_KELVIN),
    maxKelvin: numberOr(entity.attributes.max_color_temp_kelvin, DEFAULT_MAX_KELVIN),
  };
}

/** Five kelvin values evenly spaced between the light's minimum and maximum, rounded to 100 K (duplicates dropped). */
export function temperaturePresets(minKelvin: number, maxKelvin: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < 5; i += 1) {
    const k = Math.round((minKelvin + ((maxKelvin - minKelvin) * i) / 4) / 100) * 100;
    if (!out.includes(k)) out.push(k);
  }
  return out;
}

/** Brightness 0–255 as shown, 1–100 %: a light that says 0 while on shows 1 %. */
export const toPercent = (brightness: number): number => clamp(Math.round((brightness / 255) * 100), 1, 100);

const hueDistance = (a: number, b: number): number => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};
const nearest = (values: readonly number[], distance: (v: number) => number): number => {
  let best = 0;
  values.forEach((v, i) => { if (distance(v) < distance(values[best]!)) best = i; });
  return best;
};

// ---- what the card remembers between renders (per instance, in ctx.local) --------------------------------------------------
interface Target {
  /** where the light is heading, shown at once (PERF-004) */
  on: boolean;
  pct?: number;
  mode?: "temp" | "hue";
  /** kelvin, or hue in degrees */
  colour?: number;
}
interface Pending {
  /** the light's state and attributes when the command was sent: pending until they change */
  from: string;
  ref: HassEntity | undefined;
  timedOut: boolean;
  timer: ReturnType<typeof setTimeout> | undefined;
  target: Target;
}
interface Local {
  pending?: Pending;
  failure?: { message: string; ref: HassEntity | undefined };
  /** the last capabilities seen, so an unavailable light keeps its controls in place (no layout jump) */
  caps?: Caps;
}
const localOf = (ctx: LogicContext): Local => ctx.local as Local;

function endPending(local: Local): void {
  if (local.pending?.timer !== undefined) clearTimeout(local.pending.timer);
  local.pending = undefined;
}

const failureMessage = (e: unknown): string =>
  e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String((e as { message: unknown }).message) : String(e);

/** The parts of the entity a command can change: when it differs, the light answered. */
const signature = (e: HassEntity | undefined): string =>
  e ? JSON.stringify([e.state, e.attributes.brightness, e.attributes.color_temp_kelvin, e.attributes.hs_color, e.attributes.color_mode]) : "";

export function lightLogic(hass: Hass, config: LightConfig, ctx: LogicContext): LightViewModel {
  const id = config.entity ?? "";
  const domain = domainOf(id);
  const entity = hass.states[id];
  const local = localOf(ctx);
  const t = ctx.t;
  const title = config.name ?? (entity?.attributes.friendly_name as string | undefined) ?? id; // CRD-LIGHT-014
  const customIcon = config.icon ?? (entity?.attributes.icon as string | undefined);

  const idle = toggle({ on: false, available: false, toggle: () => undefined });

  // CRD-LIGHT-001: any other domain is an error, never a silent fallback
  if (domain !== "light") {
    return {
      state: "error", title, icon: customIcon ?? "mdi:help-circle", power: idle,
      status: stateControl({ text: t("light.unsupported", { domain }), tone: "alarm", available: false }),
    };
  }

  const raw = entity?.state;
  const unavailable = !entity || raw === "unavailable" || raw === "unknown";

  if (entity && !unavailable) {
    const seen = capsOf(entity);
    if (seen) local.caps = seen;
  }
  const caps = local.caps ?? NO_CAPS;

  // a command is over when the light changed (or, after a timeout or a failure, when it updates again)
  if (local.pending && entity && !local.pending.timedOut && signature(entity) !== local.pending.from) endPending(local);
  if (local.pending?.timedOut && entity !== local.pending.ref) endPending(local);
  if (local.failure && entity !== local.failure.ref) local.failure = undefined;

  const attrs = entity?.attributes ?? {};
  const isOn = !unavailable && raw === "on";
  const mode = attrs.color_mode;

  // brightness as shown, and the presets with the one the light is on now
  const brightness = attrs.brightness;
  const realPct = typeof brightness === "number" ? toPercent(brightness) : undefined;
  const tempPresets = temperaturePresets(caps.minKelvin, caps.maxKelvin);
  const kelvin = attrs.color_temp_kelvin;
  const hs = attrs.hs_color;
  const realTemp = isOn && mode === "color_temp" && typeof kelvin === "number" ? nearest(tempPresets, (v) => Math.abs(v - kelvin)) : -1;
  const hueNow = Array.isArray(hs) && typeof hs[0] === "number" ? (hs[0] as number) : undefined;
  const realHue = isOn && hueNow !== undefined && (HUE_MODES as readonly string[]).includes(String(mode)) ? nearest(HUES, (v) => hueDistance(v, hueNow)) : -1;

  const pend = local.pending && !local.pending.timedOut ? local.pending.target : undefined;
  const on = pend ? pend.on : isOn;
  const pct = pend?.pct ?? (isOn ? realPct : undefined);
  const activeTemp = pend?.mode === "temp" && pend.colour !== undefined ? nearest(tempPresets, (v) => Math.abs(v - pend.colour!)) : pend?.mode === "hue" ? -1 : realTemp;
  const activeHue = pend?.mode === "hue" && pend.colour !== undefined ? nearest(HUES, (v) => hueDistance(v, pend.colour!)) : pend?.mode === "temp" ? -1 : realHue;

  const failed = !unavailable && (local.failure !== undefined || local.pending?.timedOut === true);
  const pending = !unavailable && pend !== undefined;
  // CRD-LIGHT-008: brightness and colour stay in place but do not operate while the light is off, unavailable or in error
  const operable = !unavailable && !failed && isOn;

  // ---- commands --------------------------------------------------------------------------------------------------------------
  const send = (service: string, target: Target, data?: Record<string, unknown>): void => {
    if (unavailable) return;
    endPending(local);
    local.failure = undefined;
    // one-shot, started by this command, cancelled by a state change or by removing the card (PERF-002)
    const timer = setTimeout(() => {
      if (local.pending) local.pending.timedOut = true;
      ctx.rerender();
    }, NO_RESPONSE_MS);
    local.pending = { from: signature(entity), ref: entity, timedOut: false, timer, target };
    ctx.onDispose(() => endPending(local));
    ctx.rerender(); // pending is visible now, not when HA answers (PERF-004)
    Promise.resolve(hass.callService?.("light", service, { entity_id: id, ...data })).catch((e: unknown) => {
      endPending(local);
      local.failure = { message: failureMessage(e), ref: hass.states[id] };
      ctx.rerender();
    });
  };

  // CRD-LIGHT-002: power toggles; brightness and colour go through light.turn_on
  const power = toggle({ on, available: !unavailable, pending, toggle: () => send("toggle", { on: !isOn }) });

  // CRD-LIGHT-006: 1 to 100 percent, never 0 (off is the switch's job); the part follows the finger and throttles (PERF-005)
  const setBrightness = (v: number): void => {
    if (!operable) return;
    const next = clamp(Math.round(v), 1, 100);
    if (next === realPct && !pend) return; // already there: the light would never answer
    send("turn_on", { on: true, pct: next }, { brightness_pct: next });
  };
  const setTemperature = (v: [number, number] | number): void => {
    if (!operable || typeof v !== "number") return;
    const k = clamp(Math.round(v), caps.minKelvin, caps.maxKelvin);
    if (realTemp >= 0 && tempPresets[realTemp] === k && !pend) return; // already there: the light would never answer
    send("turn_on", { on: true, mode: "temp", colour: k }, { color_temp_kelvin: k });
  };
  const setHue = (v: [number, number] | number): void => {
    if (!operable || typeof v === "number") return;
    const [h, s] = v;
    if (realHue >= 0 && HUES[realHue] === h && s === SATURATION && !pend) return;
    send("turn_on", { on: true, mode: "hue", colour: h }, { hs_color: [h, s] });
  };

  // CRD-LIGHT-007: five temperature presets and eight hue presets; the active one follows the light's colour mode
  const tempChoices: ColorPreset[] = tempPresets.map((k, i) => ({ value: k, active: i === activeTemp, label: t("light.kelvin", { kelvin: String(k) }) }));
  const hueChoices: ColorPreset[] = HUES.map((h, i) => ({ value: [h, SATURATION] as [number, number], active: i === activeHue, label: t("light.hue_degrees", { degrees: String(h) }) }));

  let cardState: CardState = unavailable ? "unavailable" : on ? "on" : "off";
  let tone: Tone = unavailable ? "unavailable" : on ? "on" : "off";
  let text: string;
  if (unavailable) text = t("state.unavailable");
  else if (pending) { cardState = "pending"; tone = "off"; text = t("state.pending"); }
  else if (on) text = caps.dim && pct !== undefined ? t("light.on_percent", { percent: String(pct) }) : t("state.on");
  else text = t("state.off");

  let status = stateControl({ text, tone, available: !unavailable, pending });
  if (local.failure) {
    cardState = "error";
    status = stateControl({ text: t("light.failed", { message: local.failure.message }), tone: "alarm", available: false });
  } else if (local.pending?.timedOut && !unavailable) {
    cardState = "error";
    status = stateControl({ text: t("light.no_response", { name: title }), tone: "alarm", available: false });
  }

  const icon = customIcon ?? (cardState === "off" ? "mdi:lightbulb-outline" : "mdi:lightbulb"); // CRD-LIGHT-014
  const shownPower = failed ? { ...power, available: false } : power;

  const vm: LightViewModel = { state: cardState, title, icon, power: shownPower, status };
  // CRD-LIGHT-003 / CRD-LIGHT-004: a control the light cannot do is absent from the view-model
  if (caps.dim) {
    vm.brightness = level({ value: pct ?? 1, min: 1, max: 100, step: 1, unit: "%", available: operable, pending, set: setBrightness });
  }
  if (caps.temp) {
    vm.temperature = color({ mode: "temp", value: typeof kelvin === "number" ? kelvin : tempPresets[0]!, presets: tempChoices, available: operable, pending, set: setTemperature });
  }
  if (caps.hue) {
    vm.hue = color({ mode: "hs", value: [hueNow ?? 0, SATURATION], presets: hueChoices, available: operable, pending, set: setHue });
  }
  return vm;
}

export const lightCard: CardDefinition<LightConfig, LightViewModel> = {
  name: "light",
  schema: [{ name: "entity", kind: "entity", required: true }],
  // CRD-LIGHT-013: its entity, and the background's entity: nothing else re-renders the card
  watched: (config) => {
    const bg = config.background;
    return [config.entity, bg && typeof bg === "object" ? bg.entity : undefined].filter((x): x is string => !!x);
  },
  resolveConfig: (config) => resolveConfig(config),
  logic: lightLogic,
  stubConfig: (hass) => ({ entity: Object.keys(hass.states).find((k) => domainOf(k) === "light") ?? "light.example" }),
};
