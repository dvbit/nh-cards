// @req CTL-014, CTL-009, CTL-010, CTL-012
// TypeScript types and builder helpers of the semantic controls, derived from controls/vocabulary.json.
// Logic says WHAT is controlled; a style's controls.json says HOW it is drawn.
import type { Confirm } from "../core/actions";
import type { Backdrop } from "../core/backdrop";

export type { Backdrop };

export interface Base {
  available: boolean;
  pending: boolean;
  confirm: Confirm;
}

const baseOf = (f: Partial<Base>): Base => ({ available: f.available ?? true, pending: f.pending ?? false, confirm: f.confirm ?? "none" });

type Fields<T extends { kind: string }> = Omit<T, "kind" | "case" | keyof Base> & Partial<Base>;

export type Tone = "on" | "off" | "alarm" | "unavailable";

export interface Toggle extends Base { kind: "toggle"; case: "default"; on: boolean; toggle: () => void }
export interface State extends Base { kind: "state"; case: "default"; text: string; tone: Tone }
export interface Reading extends Base { kind: "reading"; case: "default"; value: number; unit: string; precision: number; label?: string }
export interface Level extends Base {
  kind: "level";
  case: "continuous" | "discrete-few" | "discrete-many";
  value: number; min: number; max: number; step: number; steps?: number[]; labels?: string[]; unit: string;
  set: (v: number) => void;
}
export interface Setpoint extends Base { kind: "setpoint"; case: "default"; target: number; current?: number; min: number; max: number; step: number; unit: string; set: (v: number) => void }
export interface ModeOption { id: string; label: string; icon?: string }
export interface ModeSelect extends Base { kind: "mode-select"; case: "few" | "many"; options: ModeOption[]; active: string; select: (id: string) => void }
export interface Action extends Base { kind: "action"; case: "default" | "primary"; label: string; icon: string; primary: boolean; run: () => void }
export interface Duration extends Base { kind: "duration"; case: "default"; seconds: number; running: boolean; set: (s: number) => void }
/** One choice of a `color` control: a kelvin value or a [hue, saturation], whether the light is on it now, and its accessible name. */
export interface ColorPreset { value: [number, number] | number; active: boolean; label: string }
export interface Color extends Base { kind: "color"; case: "default"; mode: "hs" | "temp"; value: [number, number] | number; presets?: ColorPreset[]; set: (v: [number, number] | number) => void }
export interface Trend extends Base { kind: "trend"; case: "default"; points: { t: number; v: number }[]; unit: string }
export interface SummaryItem { text: string; tone: Tone; icon?: string; action?: () => void }
export interface Summary extends Base { kind: "summary"; case: "default"; items: SummaryItem[] }
export interface EventItem { time: string; text: string; tone: Tone; icon?: string }
export interface Events extends Base { kind: "events"; case: "default"; items: EventItem[] }
export interface Transport extends Base { kind: "transport"; case: "default"; playing: boolean; play: () => void; pause: () => void; next?: () => void; prev?: () => void }
export interface MediaFrame extends Base { kind: "media-frame"; case: "default"; src: string; mediaKind: "image" | "stream"; aspect: number }
export interface Keypad extends Base { kind: "keypad"; case: "default"; length?: number; submit: (code: string) => void }

export type Control = Toggle | State | Reading | Level | Setpoint | ModeSelect | Action | Duration | Color | Trend | Summary | Events | Transport | MediaFrame | Keypad | Backdrop;
export type ControlKind = Control["kind"];

export const toggle = (f: Fields<Toggle>): Toggle => ({ ...baseOf(f), kind: "toggle", case: "default", on: f.on, toggle: f.toggle });
export const state = (f: Fields<State>): State => ({ ...baseOf(f), kind: "state", case: "default", text: f.text, tone: f.tone });
export const reading = (f: Fields<Reading>): Reading => ({ ...baseOf(f), kind: "reading", case: "default", value: f.value, unit: f.unit, precision: f.precision, label: f.label });
export const setpoint = (f: Fields<Setpoint>): Setpoint => ({ ...baseOf(f), kind: "setpoint", case: "default", target: f.target, current: f.current, min: f.min, max: f.max, step: f.step, unit: f.unit, set: f.set });
export const duration = (f: Fields<Duration>): Duration => ({ ...baseOf(f), kind: "duration", case: "default", seconds: f.seconds, running: f.running, set: f.set });
export const color = (f: Fields<Color>): Color => ({ ...baseOf(f), kind: "color", case: "default", mode: f.mode, value: f.value, presets: f.presets, set: f.set });
export const trend = (f: Fields<Trend>): Trend => ({ ...baseOf(f), kind: "trend", case: "default", points: f.points, unit: f.unit });
export const summary = (f: Fields<Summary>): Summary => ({ ...baseOf(f), kind: "summary", case: "default", items: f.items });
export const events = (f: Fields<Events>): Events => ({ ...baseOf(f), kind: "events", case: "default", items: f.items });
export const transport = (f: Fields<Transport>): Transport => ({ ...baseOf(f), kind: "transport", case: "default", playing: f.playing, play: f.play, pause: f.pause, next: f.next, prev: f.prev });
export const mediaFrame = (f: Fields<MediaFrame>): MediaFrame => ({ ...baseOf(f), kind: "media-frame", case: "default", src: f.src, mediaKind: f.mediaKind, aspect: f.aspect });
export const keypad = (f: Fields<Keypad>): Keypad => ({ ...baseOf(f), kind: "keypad", case: "default", length: f.length, submit: f.submit });

export const action = (f: Fields<Action>): Action => ({ ...baseOf(f), kind: "action", case: f.primary ? "primary" : "default", label: f.label, icon: f.icon, primary: f.primary, run: f.run });

/** level case: continuous when `steps` is absent, discrete-few up to 6 steps, discrete-many above (CTL-010). */
export const levelCase = (steps?: readonly number[]): Level["case"] => (!steps ? "continuous" : steps.length <= 6 ? "discrete-few" : "discrete-many");
export const level = (f: Fields<Level>): Level => ({
  ...baseOf(f), kind: "level", case: levelCase(f.steps),
  value: f.value, min: f.min, max: f.max, step: f.step, steps: f.steps, labels: f.labels, unit: f.unit, set: f.set,
});

/** mode-select case: few up to 6 options, many above (CTL-010). */
export const modeCase = (options: readonly unknown[]): ModeSelect["case"] => (options.length <= 6 ? "few" : "many");
export const modeSelect = (f: Fields<ModeSelect>): ModeSelect => ({ ...baseOf(f), kind: "mode-select", case: modeCase(f.options), options: f.options, active: f.active, select: f.select });

/** Allowed values of a stepped level, e.g. step 20 → [20, 40, 60, 80, 100]; no step (or a step of 1 or less) → continuous. */
export function stepsFrom(step: number | undefined, max = 100): number[] | undefined {
  if (!step || step <= 1) return undefined;
  const out: number[] = [];
  for (let v = step; v <= max + 1e-9; v += step) out.push(Math.round(v * 1000) / 1000);
  return out;
}

export const backdropControl = (b: Backdrop): Backdrop => b;
