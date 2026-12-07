// @req SEC-001, SEC-002, CRD-ENTITYTILE-008, PERF-004
// Tap, hold and double tap on the body of a tile, as pointer events on its element. A gesture that starts on a control
// (button, switch, slider, input, link) belongs to that control and is ignored here. Each gesture runs the card's own action
// through `act`, or, for a plain `toggle`, through the view-model so the tile shows the pending state at once.
// The timers are short and one-shot (a hold lasts HOLD_MS, a double tap waits DOUBLE_MS); nothing repeats.
import type { ActionResult, Gesture } from "./actions";
import { actionFor } from "./actions";
import type { CommonConfig } from "./types";

export const HOLD_MS = 500;
export const DOUBLE_MS = 250;

const CONTROLS = "button, a, input, select, textarea, [role=switch], [role=slider], [role=radio], [role=button], [data-nh-control]";

export interface GestureTarget {
  config: CommonConfig;
  act: (gesture: Gesture, opts?: { confirmed?: boolean }) => ActionResult;
}

interface PerTile {
  holdTimer?: ReturnType<typeof setTimeout>;
  tapTimer?: ReturnType<typeof setTimeout>;
  held: boolean;
}

export interface GestureHandlers {
  onPointerDown: (e: PointerEvent) => void;
  onPointerUp: (e: PointerEvent) => void;
  onPointerCancel: (e: PointerEvent) => void;
  onClick: (e: MouseEvent) => void;
}

const fromControl = (e: Event): boolean => e.composedPath().some((n) => n instanceof Element && n !== e.currentTarget && n.matches(CONTROLS));

/**
 * @param tap what a plain tap does; the composition decides how a `toggle` or a lock's `more-info` is run (see entity-tile)
 */
export function gestureHandlers(target: GestureTarget, tap: () => void): GestureHandlers {
  const states = new WeakMap<EventTarget, PerTile>();
  const of = (e: Event): PerTile => {
    const key = e.currentTarget as EventTarget;
    let s = states.get(key);
    if (!s) states.set(key, (s = { held: false }));
    return s;
  };
  const clearHold = (s: PerTile): void => {
    if (s.holdTimer) clearTimeout(s.holdTimer);
    s.holdTimer = undefined;
  };
  const wants = (g: Gesture): boolean => actionFor(target.config, g).action !== "none";

  return {
    onPointerDown: (e) => {
      if (fromControl(e) || !wants("hold")) return;
      const s = of(e);
      s.held = false;
      clearHold(s);
      s.holdTimer = setTimeout(() => {
        s.holdTimer = undefined;
        s.held = true;
        target.act("hold");
      }, HOLD_MS);
    },
    onPointerUp: (e) => clearHold(of(e)),
    onPointerCancel: (e) => {
      const s = of(e);
      clearHold(s);
      s.held = false;
    },
    onClick: (e) => {
      if (fromControl(e)) return;
      const s = of(e);
      if (s.held) { // the click that ends a hold is not a tap
        s.held = false;
        return;
      }
      if (!wants("double_tap")) {
        tap();
        return;
      }
      if (s.tapTimer) {
        clearTimeout(s.tapTimer);
        s.tapTimer = undefined;
        target.act("double_tap");
        return;
      }
      s.tapTimer = setTimeout(() => {
        s.tapTimer = undefined;
        tap();
      }, DOUBLE_MS);
    },
  };
}
