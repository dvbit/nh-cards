// @req LAY-006
// Evaluates Home Assistant condition-schema conditions for the panel layout:
// state, numeric_state, user, screen, time, and/or/not. Conditions are data; no logic lives inside cards (LAY-003).
import type { Hass } from "./types";

export type Condition =
  | { condition: "state"; entity: string; state?: string | string[]; state_not?: string | string[] }
  | { condition: "numeric_state"; entity: string; above?: number | string; below?: number | string }
  | { condition: "user"; users: string[] }
  | { condition: "screen"; media_query: string }
  | { condition: "time"; after?: string; before?: string; weekday?: string[] }
  | { condition: "and" | "or" | "not"; conditions: Condition[] };

export interface ConditionContext {
  hass: Hass;
  /** injectable clock, for tests */
  now?: Date;
  /** injectable media-query matcher, for tests; defaults to window.matchMedia */
  matchMedia?: (query: string) => boolean;
}

const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const asList = (v: string | string[] | undefined): string[] | undefined => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);

function numberOf(hass: Hass, v: number | string | undefined): number | undefined {
  if (v === undefined) return undefined;
  if (typeof v === "number") return v;
  const n = Number(hass.states[v]?.state ?? v); // an entity id (HA allows it) or a numeric string
  return Number.isFinite(n) ? n : undefined;
}

function secondsOf(hhmm: string): number {
  const [h = 0, m = 0, s = 0] = hhmm.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}

/** Returns true when the condition holds. An unknown condition type or a missing entity is false, never an exception. */
export function evaluate(cond: Condition, ctx: ConditionContext): boolean {
  switch (cond.condition) {
    case "state": {
      const current = ctx.hass.states[cond.entity]?.state;
      if (current === undefined) return false;
      const is = asList(cond.state);
      const isNot = asList(cond.state_not);
      return (is ? is.includes(current) : true) && (isNot ? !isNot.includes(current) : true);
    }
    case "numeric_state": {
      const raw = ctx.hass.states[cond.entity]?.state;
      const value = raw === undefined ? NaN : Number(raw);
      if (!Number.isFinite(value)) return false;
      const above = numberOf(ctx.hass, cond.above);
      const below = numberOf(ctx.hass, cond.below);
      return (above === undefined || value > above) && (below === undefined || value < below);
    }
    case "user":
      return !!ctx.hass.user && cond.users.includes(ctx.hass.user.id);
    case "screen": {
      const match = ctx.matchMedia ?? ((q: string) => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(q).matches : false));
      return match(cond.media_query);
    }
    case "time": {
      const now = ctx.now ?? new Date();
      if (cond.weekday && !cond.weekday.includes(WEEKDAYS[now.getDay()] as string)) return false;
      const t = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const after = cond.after === undefined ? undefined : secondsOf(cond.after);
      const before = cond.before === undefined ? undefined : secondsOf(cond.before);
      if (after !== undefined && before !== undefined && after > before) return t >= after || t < before; // window across midnight
      return (after === undefined || t >= after) && (before === undefined || t < before);
    }
    case "and":
      return cond.conditions.every((c) => evaluate(c, ctx));
    case "or":
      return cond.conditions.some((c) => evaluate(c, ctx));
    case "not":
      return !cond.conditions.some((c) => evaluate(c, ctx)); // true when none of the conditions holds
    default:
      return false;
  }
}

/** A list of conditions (the `visible:` key of a slot or view) holds when all of them do; none = visible. */
export function visible(conditions: Condition | Condition[] | undefined, ctx: ConditionContext): boolean {
  if (!conditions) return true;
  return (Array.isArray(conditions) ? conditions : [conditions]).every((c) => evaluate(c, ctx));
}
