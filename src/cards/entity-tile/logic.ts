// @req ARC-008, ARC-010, ARC-011, CTL-001, SEC-002, SEC-003, PERF-002, PERF-004
// @req CRD-ENTITYTILE-001, CRD-ENTITYTILE-002, CRD-ENTITYTILE-003, CRD-ENTITYTILE-004, CRD-ENTITYTILE-005
// @req CRD-ENTITYTILE-006, CRD-ENTITYTILE-007, CRD-ENTITYTILE-008, CRD-ENTITYTILE-012, CRD-ENTITYTILE-013
// Entity Tile: one on/off entity (switch, input_boolean, light, lock) with the lock behind a ConfirmGate.
// Logic only: it says WHAT is controlled (toggle, state, and a keypad for a lock with a code), never how it is drawn.
import type { CardDefinition, LogicContext, ViewModel } from "../../core/card-element";
import type { Confirm } from "../../core/actions";
import { keypad, state as stateControl, toggle, type Keypad, type State, type Toggle, type Tone } from "../../controls";
import type { CardState, CommonConfig, Hass, HassEntity } from "../../core/types";

export type EntityTileConfig = CommonConfig;

export interface EntityTileViewModel extends ViewModel {
  title: string;
  icon: string;
  power: Toggle;
  status: State;
  /** only a lock that asks for a code (`code_format`, or `confirm: pin`): the style draws its keypad part */
  keypad?: Keypad;
}

/** How long a command may stay pending before the tile says the entity did not answer (CRD-ENTITYTILE-004; one-shot, PERF-002). */
export const NO_RESPONSE_MS = 15_000;

const DOMAINS = ["switch", "input_boolean", "light", "lock"] as const;
type Domain = (typeof DOMAINS)[number];
const isSupported = (d: string): d is Domain => (DOMAINS as readonly string[]).includes(d);
const domainOf = (id: string): string => id.split(".")[0] ?? "";

const RANK: Record<Confirm, number> = { none: 0, tap: 1, hold: 2, pin: 3 };

/** A lock is always confirmed, `hold`, or `pin` when it asks for a code; the config can raise that, never lower it (CRD-ENTITYTILE-006). */
export function confirmFor(domain: string, entity: HassEntity | undefined, configured: Confirm | undefined): Confirm {
  const want = configured ?? "none";
  if (domain !== "lock") return want;
  const floor: Confirm = entity?.attributes.code_format ? "pin" : "hold";
  return RANK[want] > RANK[floor] ? want : floor;
}

/** Default actions and the lock's confirmation floor; the user's YAML is never changed (CRD-ENTITYTILE-006, CRD-ENTITYTILE-008). */
export function resolveConfig(config: EntityTileConfig, hass?: Hass): EntityTileConfig {
  const domain = domainOf(config.entity ?? "");
  const lock = domain === "lock";
  return {
    ...config,
    tap_action: config.tap_action ?? { action: lock ? "more-info" : "toggle" },
    hold_action: config.hold_action ?? { action: lock ? "none" : "more-info" },
    double_tap_action: config.double_tap_action ?? { action: "none" },
    confirm: confirmFor(domain, config.entity ? hass?.states[config.entity] : undefined, config.confirm),
  };
}

// ---- what the card remembers between renders (per instance, in ctx.local) --------------------------------------------------
interface Pending {
  /** the entity's state when the command was sent: the command is pending until it changes */
  from: string;
  /** the entity object at that time, to tell a later update from the same one */
  ref: HassEntity | undefined;
  timedOut: boolean;
  timer: ReturnType<typeof setTimeout> | undefined;
}
interface Local {
  pending?: Pending;
  /** message of a service call that failed, until the next command or the next state change */
  failure?: { message: string; ref: HassEntity | undefined };
  /** the last lock position seen, to keep showing it while the lock is jammed */
  lastLock?: "on" | "off";
}
const localOf = (ctx: LogicContext): Local => ctx.local as Local;

function endPending(local: Local): void {
  if (local.pending?.timer !== undefined) clearTimeout(local.pending.timer);
  local.pending = undefined;
}

const failureMessage = (e: unknown): string =>
  e instanceof Error ? e.message : typeof e === "object" && e && "message" in e ? String((e as { message: unknown }).message) : String(e);

const DEFAULT_ICON: Record<Domain, string> = {
  switch: "mdi:toggle-switch",
  input_boolean: "mdi:toggle-switch-outline",
  light: "mdi:lightbulb",
  lock: "mdi:lock",
};

export function entityTileLogic(hass: Hass, config: EntityTileConfig, ctx: LogicContext): EntityTileViewModel {
  const id = config.entity ?? "";
  const domain = domainOf(id);
  const entity = hass.states[id];
  const local = localOf(ctx);
  const t = ctx.t;
  const title = config.name ?? (entity?.attributes.friendly_name as string | undefined) ?? id; // CRD-ENTITYTILE-013
  const supported = isSupported(domain);
  const icon = config.icon ?? (entity?.attributes.icon as string | undefined) ?? (supported ? DEFAULT_ICON[domain] : "mdi:help-circle");

  const idle = toggle({ on: false, available: false, toggle: () => undefined });
  const fail = (text: string, on = false): EntityTileViewModel => ({
    state: "error", title, icon, power: { ...idle, on }, status: stateControl({ text, tone: "alarm", available: false }),
  });

  // CRD-ENTITYTILE-001: any other domain is an error, never a silent fallback
  if (!supported) return fail(t("entity-tile.unsupported", { domain }));

  const raw = entity?.state;
  const unavailable = !entity || raw === "unavailable" || raw === "unknown";

  // a command is over when the entity's state changed (or, after a timeout or a failure, when it updates again)
  if (local.pending && entity && !local.pending.timedOut && raw !== local.pending.from) endPending(local);
  if (local.pending?.timedOut && entity !== local.pending.ref) endPending(local);
  if (local.failure && entity !== local.failure.ref) local.failure = undefined;

  const isLock = domain === "lock";
  // CRD-ENTITYTILE-002: `on` is "on", or "locked" for a lock
  let on = isLock ? raw === "locked" : raw === "on";
  let tone: Tone = on ? "on" : "off";
  let text: string;
  let cardState: CardState = on ? "on" : "off";
  let pending = false;

  if (isLock && (raw === "locked" || raw === "unlocked" || raw === "open")) local.lastLock = raw === "locked" ? "on" : "off";

  if (unavailable) {
    on = false;
    cardState = "unavailable";
    tone = "unavailable";
    text = t("state.unavailable");
  } else if (isLock) {
    // CRD-ENTITYTILE-005: locking, unlocking and opening are pending; jammed is a tone, not a new state
    if (raw === "locking") { pending = true; on = true; text = t("state.locking"); }
    else if (raw === "unlocking") { pending = true; on = false; text = t("state.unlocking"); }
    else if (raw === "opening") { pending = true; on = false; text = t("state.opening"); }
    else if (raw === "jammed") { on = (local.lastLock ?? "off") === "on"; tone = "alarm"; text = t("state.jammed"); }
    else if (raw === "open") text = t("state.open");
    else text = t(on ? "state.locked" : "state.unlocked");
    cardState = pending ? "pending" : on ? "on" : "off";
  } else {
    text = t(on ? "state.on" : "state.off");
  }

  // a command of ours still waiting for the state to change (shown locally, before HA answers: PERF-004)
  if (!unavailable && local.pending && !local.pending.timedOut) {
    pending = true;
    cardState = "pending";
    on = !on; // where the switch is heading
    text = t("state.pending");
  }

  // CRD-ENTITYTILE-004: error after a rejected call or after the no-response timeout
  if (!unavailable && local.failure) return fail(t("entity-tile.failed", { message: local.failure.message }), on);
  if (!unavailable && local.pending?.timedOut) return fail(t("entity-tile.no_response", { name: title }), on);

  // ---- commands --------------------------------------------------------------------------------------------------------------
  const confirm = confirmFor(domain, entity, config.confirm);
  const needsCode = isLock && confirm === "pin";

  const send = (service: string, data?: Record<string, unknown>): void => {
    if (unavailable) return;
    endPending(local);
    local.failure = undefined;
    const sentOn = entity;
    // one-shot, started by this command, cancelled by a state change or by removing the card (PERF-002)
    const timer = setTimeout(() => {
      if (local.pending) local.pending.timedOut = true;
      ctx.rerender();
    }, NO_RESPONSE_MS);
    local.pending = { from: raw ?? "", ref: sentOn, timedOut: false, timer };
    ctx.onDispose(() => endPending(local));
    ctx.rerender(); // pending is visible now, not when HA answers
    Promise.resolve(hass.callService?.(domain, service, { entity_id: id, ...data })).catch((e: unknown) => {
      endPending(local);
      local.failure = { message: failureMessage(e), ref: hass.states[id] };
      ctx.rerender();
    });
  };

  // CRD-ENTITYTILE-002: switch, input_boolean and light toggle; a lock locks or unlocks, with the code when it has one
  const command = (code?: string): void => {
    if (isLock) send(on ? "unlock" : "lock", code ? { code } : undefined); // CRD-ENTITYTILE-007: the code goes straight to the service
    else send("toggle");
  };

  const vm: EntityTileViewModel = {
    state: cardState,
    title,
    icon,
    power: toggle({ on, available: !unavailable, pending, confirm, toggle: () => command() }),
    status: stateControl({ text, tone, available: !unavailable, pending }),
  };
  if (needsCode) vm.keypad = keypad({ available: !unavailable, confirm: "pin", submit: (code) => command(code) });
  return vm;
}

export const entityTileCard: CardDefinition<EntityTileConfig, EntityTileViewModel> = {
  name: "entity-tile",
  schema: [{ name: "entity", kind: "entity", required: true }],
  // CRD-ENTITYTILE-012: its entity, and the background's entity: nothing else re-renders the tile
  watched: (config) => {
    const bg = config.background;
    return [config.entity, bg && typeof bg === "object" ? bg.entity : undefined].filter((x): x is string => !!x);
  },
  resolveConfig: (config) => resolveConfig(config),
  logic: entityTileLogic,
  stubConfig: (hass) => ({ entity: Object.keys(hass.states).find((k) => isSupported(domainOf(k))) ?? "switch.example" }),
};
