// @req A11Y-004, PERF-005, CTL-002
// Value maths shared by the slider and the dial: ratio, snapping to a step or to a list of allowed values,
// keyboard stepping, and a throttle for the service-call event (the local `nh-input` event is never throttled).
export interface Range {
  min: number;
  max: number;
  step: number;
  /** allowed values if discrete (level discrete-few / discrete-many) */
  steps?: readonly number[];
}

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));

/** 0..1 position of `value` in the range */
export const ratioOf = (value: number, r: Range): number => (r.max === r.min ? 0 : clamp((value - r.min) / (r.max - r.min), 0, 1));

/** the nearest allowed value to `value`: an entry of `steps`, or a multiple of `step` from `min` */
export function snap(value: number, r: Range): number {
  if (r.steps?.length) return r.steps.reduce((best, s) => (Math.abs(s - value) < Math.abs(best - value) ? s : best), r.steps[0]!);
  const step = r.step > 0 ? r.step : 1;
  const n = Math.round((clamp(value, r.min, r.max) - r.min) / step);
  const decimals = (String(step).split(".")[1] ?? "").length;
  return clamp(Number((r.min + n * step).toFixed(decimals)), r.min, r.max);
}

/** the value at `ratio` (0..1) of the range, snapped */
export const valueAt = (ratio: number, r: Range): number => snap(r.min + clamp(ratio, 0, 1) * (r.max - r.min), r);

/** keyboard: a number of steps up (+) or down (-); with a list of allowed values it moves along the list */
export function stepBy(value: number, delta: number, r: Range): number {
  if (r.steps?.length) {
    const list = [...r.steps].sort((a, b) => a - b);
    const i = list.indexOf(snap(value, r));
    return list[clamp(i + delta, 0, list.length - 1)]!;
  }
  return snap(value + delta * (r.step > 0 ? r.step : 1), r);
}

/** what a key press does to a slider-like part: the new value, or undefined when the key is not ours */
export function valueForKey(key: string, value: number, r: Range): number | undefined {
  switch (key) {
    case "ArrowRight": case "ArrowUp": return stepBy(value, 1, r);
    case "ArrowLeft": case "ArrowDown": return stepBy(value, -1, r);
    case "PageUp": return stepBy(value, 10, r);
    case "PageDown": return stepBy(value, -10, r);
    case "Home": return snap(r.min, r);
    case "End": return snap(r.max, r);
    default: return undefined;
  }
}

/** Calls `fn` at most once per `ms` while values keep coming, always with the last one (leading + trailing). */
export function throttle<A extends unknown[]>(fn: (...a: A) => void, ms: number): { (...a: A): void; flush(): void; cancel(): void } {
  let last = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pending: A | undefined;
  const run = (): void => {
    timer = undefined;
    if (!pending) return;
    const a = pending;
    pending = undefined;
    last = Date.now();
    fn(...a);
  };
  const t = (...a: A): void => {
    pending = a;
    const wait = ms - (Date.now() - last);
    if (wait <= 0) run();
    else if (!timer) timer = setTimeout(run, wait);
  };
  t.flush = (): void => {
    if (timer) clearTimeout(timer);
    run();
  };
  t.cancel = (): void => {
    if (timer) clearTimeout(timer);
    timer = undefined;
    pending = undefined;
  };
  return t;
}
