import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { entity, mockHass, withStates, type MockHass } from "../../../test/mock-hass";
import type { LogicContext } from "../../core/card-element";
import { createT } from "../../core/i18n";
import { validate } from "../../core/schema";
import { NO_RESPONSE_MS, confirmFor, entityTileCard, entityTileLogic, resolveConfig, type EntityTileConfig } from "./logic";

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

const run = (hass: MockHass, config: EntityTileConfig, ctx = makeCtx()) => entityTileLogic(hass, resolveConfig(config, hass), ctx);
const flush = async () => { await Promise.resolve(); await Promise.resolve(); };

const lamp = (state: string, attrs = {}) => mockHass({ states: { "switch.lamp": entity("switch.lamp", state, { friendly_name: "Lamp", ...attrs }) } });
const door = (state: string, attrs = {}) => mockHass({ states: { "lock.door": entity("lock.door", state, { friendly_name: "Front door", ...attrs }) } });

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("entity tile: domains and reading the state", () => {
  it("[CRD-ENTITYTILE-001] supports switch, input_boolean, light and lock", () => {
    for (const id of ["switch.a", "input_boolean.a", "light.a", "lock.a"]) {
      const hass = mockHass({ states: { [id]: entity(id, id.startsWith("lock") ? "locked" : "on") } });
      expect(run(hass, { entity: id }).state).toBe("on");
    }
  });

  it("[CRD-ENTITYTILE-001] any other domain is the error state, never a silent fallback", () => {
    const hass = mockHass({ states: { "cover.garage": entity("cover.garage", "open") } });
    const vm = run(hass, { entity: "cover.garage" });
    expect(vm.state).toBe("error");
    expect(vm.status.text).toBe("unsupported entity type: cover");
    expect(vm.power.available).toBe(false);
  });

  it("[CRD-ENTITYTILE-001] a light is just on or off: brightness never shows", () => {
    const hass = mockHass({ states: { "light.a": entity("light.a", "on", { brightness: 120 }) } });
    const vm = run(hass, { entity: "light.a" });
    expect(vm.state).toBe("on");
    expect(Object.keys(vm)).not.toContain("level");
  });

  it("[CRD-ENTITYTILE-002] `on` is the state on; for a lock it is locked", () => {
    expect(run(lamp("on"), { entity: "switch.lamp" }).power.on).toBe(true);
    expect(run(lamp("off"), { entity: "switch.lamp" }).power.on).toBe(false);
    expect(run(door("locked"), { entity: "lock.door" }).power.on).toBe(true);
    expect(run(door("unlocked"), { entity: "lock.door" }).power.on).toBe(false);
  });

  it("[CRD-ENTITYTILE-004] off, on, and unavailable for a missing, unavailable or unknown entity", () => {
    expect(run(lamp("off"), { entity: "switch.lamp" })).toMatchObject({ state: "off", status: { text: "off", tone: "off" } });
    expect(run(lamp("on"), { entity: "switch.lamp" })).toMatchObject({ state: "on", status: { text: "on", tone: "on" } });
    for (const hass of [lamp("unavailable"), lamp("unknown"), mockHass()]) {
      const vm = run(hass, { entity: "switch.lamp" });
      expect(vm).toMatchObject({ state: "unavailable", power: { available: false, on: false }, status: { tone: "unavailable" } });
    }
  });

  it("[CRD-ENTITYTILE-003] the view-model holds only power, status, title, icon and the state", () => {
    const vm = run(lamp("on"), { entity: "switch.lamp" });
    expect(Object.keys(vm).sort()).toEqual(["icon", "power", "state", "status", "title"]);
    expect(vm.power.kind).toBe("toggle");
    expect(vm.status.kind).toBe("state");
  });

  it("[CRD-ENTITYTILE-003] a keypad control only for a lock that asks for a code; the background comes through the context, not the view-model", () => {
    expect(run(door("locked"), { entity: "lock.door" }).keypad).toBeUndefined();
    expect(run(lamp("on"), { entity: "switch.lamp" }).keypad).toBeUndefined();
    const withCode = run(door("locked", { code_format: "^\\d{4}$" }), { entity: "lock.door", background: { area: "hall" } });
    expect(withCode.keypad).toMatchObject({ kind: "keypad", confirm: "pin" });
    expect("backdrop" in withCode).toBe(false);
  });

  it("[CRD-ENTITYTILE-013] name: config, then the entity's friendly name, then the entity id; icon: config, entity, domain default", () => {
    const hass = lamp("on", { icon: "mdi:ceiling-light" });
    expect(run(hass, { entity: "switch.lamp", name: "Hall" }).title).toBe("Hall");
    expect(run(hass, { entity: "switch.lamp" }).title).toBe("Lamp");
    expect(run(mockHass({ states: { "switch.x": entity("switch.x", "on") } }), { entity: "switch.x" }).title).toBe("switch.x");
    expect(run(hass, { entity: "switch.lamp", icon: "mdi:lamp" }).icon).toBe("mdi:lamp");
    expect(run(hass, { entity: "switch.lamp" }).icon).toBe("mdi:ceiling-light");
    expect(run(mockHass({ states: { "light.x": entity("light.x", "on") } }), { entity: "light.x" }).icon).toBe("mdi:lightbulb");
    expect(run(door("locked"), { entity: "lock.door" }).icon).toBe("mdi:lock");
  });

  it("[CRD-ENTITYTILE-013] the entity is required by the schema", () => {
    expect(validate({ type: "custom:nh-entity-tile" }, entityTileCard.schema).ok).toBe(false);
    expect(validate({ entity: "switch.a" }, entityTileCard.schema).ok).toBe(true);
  });
});

describe("entity tile: commands and pending", () => {
  it("[CRD-ENTITYTILE-002] switch, input_boolean and light call <domain>.toggle", async () => {
    for (const id of ["switch.a", "input_boolean.a", "light.a"]) {
      const hass = mockHass({ states: { [id]: entity(id, "off") } });
      run(hass, { entity: id }).power.toggle();
      await flush();
      expect(hass.calls).toEqual([{ domain: id.split(".")[0], service: "toggle", data: { entity_id: id } }]);
    }
  });

  it("[CRD-ENTITYTILE-002] a locked lock is unlocked and an unlocked one is locked", async () => {
    const locked = door("locked");
    run(locked, { entity: "lock.door" }).power.toggle();
    const unlocked = door("unlocked");
    run(unlocked, { entity: "lock.door" }).power.toggle();
    await flush();
    expect(locked.calls).toEqual([{ domain: "lock", service: "unlock", data: { entity_id: "lock.door" } }]);
    expect(unlocked.calls).toEqual([{ domain: "lock", service: "lock", data: { entity_id: "lock.door" } }]);
  });

  it("[CRD-ENTITYTILE-004] a command shows pending at once, before HA answers (and asks for a render)", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    expect(ctx.renders).toBe(1);
    const vm = run(hass, { entity: "switch.lamp" }, ctx);
    expect(vm).toMatchObject({ state: "pending", power: { pending: true, on: true }, status: { text: "updating…", pending: true } });
  });

  it("[CRD-ENTITYTILE-004] pending ends when the entity's state changes", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    expect(run(hass, { entity: "switch.lamp" }, ctx).state).toBe("pending");
    const after = withStates(hass, [entity("switch.lamp", "on", { friendly_name: "Lamp" })]);
    expect(run(after, { entity: "switch.lamp" }, ctx)).toMatchObject({ state: "on", power: { pending: false, on: true } });
    vi.advanceTimersByTime(NO_RESPONSE_MS * 2);
    expect(ctx.renders).toBe(1); // the one-shot timer was cancelled by the state change
  });

  it("[CRD-ENTITYTILE-004] an entity that never answers shows error after 15 s, one-shot, and not before", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    vi.advanceTimersByTime(NO_RESPONSE_MS - 1);
    expect(run(hass, { entity: "switch.lamp" }, ctx).state).toBe("pending");
    expect(ctx.renders).toBe(1);
    vi.advanceTimersByTime(1);
    expect(ctx.renders).toBe(2);
    const vm = run(hass, { entity: "switch.lamp" }, ctx);
    expect(vm).toMatchObject({ state: "error", status: { text: "no response from Lamp", tone: "alarm" } });
    vi.advanceTimersByTime(NO_RESPONSE_MS * 10);
    expect(ctx.renders).toBe(2); // never repeats
  });

  it("[CRD-ENTITYTILE-004] after the timeout the tile returns to the entity's real state at its next update", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    vi.advanceTimersByTime(NO_RESPONSE_MS);
    expect(run(hass, { entity: "switch.lamp" }, ctx).state).toBe("error");
    const update = withStates(hass, [entity("switch.lamp", "off", { friendly_name: "Lamp", note: "refreshed" })]);
    expect(run(update, { entity: "switch.lamp" }, ctx).state).toBe("off");
  });

  it("[CRD-ENTITYTILE-004] a rejected service call is the error state with HA's message, until the next update", async () => {
    const hass = lamp("off");
    hass.callService = async () => { throw new Error("Invalid code"); };
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    await flush();
    const vm = run(hass, { entity: "switch.lamp" }, ctx);
    expect(vm).toMatchObject({ state: "error", status: { text: "command failed: Invalid code" } });
    vi.advanceTimersByTime(NO_RESPONSE_MS * 2);
    expect(run(hass, { entity: "switch.lamp" }, ctx).state).toBe("error"); // no timeout error on top of it: the timer was cancelled
    const update = withStates(hass, [entity("switch.lamp", "off", { friendly_name: "Lamp" })]);
    expect(run(update, { entity: "switch.lamp" }, ctx).state).toBe("off");
  });

  it("[CRD-ENTITYTILE-004] removing the card cancels the timeout", () => {
    const hass = lamp("off");
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    ctx.dispose();
    vi.advanceTimersByTime(NO_RESPONSE_MS * 2);
    expect(ctx.renders).toBe(1);
  });

  it("[CRD-ENTITYTILE-004] an unavailable entity ignores commands", async () => {
    const hass = lamp("unavailable");
    const ctx = makeCtx();
    run(hass, { entity: "switch.lamp" }, ctx).power.toggle();
    await flush();
    expect(hass.calls).toEqual([]);
    expect(ctx.renders).toBe(0);
  });
});

describe("entity tile: the lock", () => {
  it("[CRD-ENTITYTILE-005] locking, unlocking and opening are pending, with where the lock is heading", () => {
    expect(run(door("locking"), { entity: "lock.door" })).toMatchObject({ state: "pending", power: { on: true, pending: true }, status: { text: "locking…" } });
    expect(run(door("unlocking"), { entity: "lock.door" })).toMatchObject({ state: "pending", power: { on: false }, status: { text: "unlocking…" } });
    expect(run(door("opening"), { entity: "lock.door" })).toMatchObject({ state: "pending", status: { text: "opening…" } });
    expect(run(door("open"), { entity: "lock.door" })).toMatchObject({ state: "off", status: { text: "open" } });
  });

  it("[CRD-ENTITYTILE-005] jammed is not a new state: the last known position stays, the tone is alarm", () => {
    const ctx = makeCtx();
    expect(run(door("locked"), { entity: "lock.door" }, ctx).state).toBe("on");
    const jammed = run(door("jammed"), { entity: "lock.door" }, ctx);
    expect(jammed).toMatchObject({ state: "on", power: { on: true }, status: { text: "jammed", tone: "alarm" } });
    const fresh = run(door("jammed"), { entity: "lock.door" });
    expect(fresh).toMatchObject({ state: "off", status: { tone: "alarm" } });
  });

  it("[CRD-ENTITYTILE-006] a lock is always confirmed: hold, or pin when the entity has a code", () => {
    expect(run(door("locked"), { entity: "lock.door" }).power.confirm).toBe("hold");
    expect(run(door("unlocked"), { entity: "lock.door" }).power.confirm).toBe("hold"); // locking too
    expect(run(door("locked", { code_format: "number" }), { entity: "lock.door" }).power.confirm).toBe("pin");
  });

  it("[CRD-ENTITYTILE-006] the config can raise a lock's confirmation but never lower it", () => {
    const withCode = door("locked", { code_format: "number" }).states["lock.door"];
    const plain = door("locked").states["lock.door"];
    expect(confirmFor("lock", plain, "none")).toBe("hold");
    expect(confirmFor("lock", plain, "tap")).toBe("hold");
    expect(confirmFor("lock", plain, "pin")).toBe("pin");
    expect(confirmFor("lock", withCode, "hold")).toBe("pin");
    expect(confirmFor("lock", withCode, "none")).toBe("pin");
    expect(run(door("locked"), { entity: "lock.door", confirm: "none" }).power.confirm).toBe("hold");
  });

  it("[CRD-ENTITYTILE-006] other domains are unconfirmed unless the config asks", () => {
    expect(run(lamp("on"), { entity: "switch.lamp" }).power.confirm).toBe("none");
    expect(run(lamp("on"), { entity: "switch.lamp", confirm: "hold" }).power.confirm).toBe("hold");
    expect(resolveConfig({ entity: "lock.door", confirm: "none" }).confirm).toBe("hold");
    expect(resolveConfig({ entity: "switch.lamp" }).confirm).toBe("none");
  });

  it("[CRD-ENTITYTILE-007] the code goes straight to the service and is kept nowhere", async () => {
    const hass = door("locked", { code_format: "number" });
    const ctx = makeCtx();
    const vm = run(hass, { entity: "lock.door" }, ctx);
    vm.keypad!.submit("4821");
    await flush();
    expect(hass.calls).toEqual([{ domain: "lock", service: "unlock", data: { entity_id: "lock.door", code: "4821" } }]);
    const after = run(hass, { entity: "lock.door" }, ctx);
    expect(JSON.stringify({ vm: after, local: ctx.local, config: resolveConfig({ entity: "lock.door" }, hass) })).not.toContain("4821");
  });

  it("[CRD-ENTITYTILE-007] a command without a code sends none", async () => {
    const hass = door("unlocked");
    run(hass, { entity: "lock.door" }).power.toggle();
    await flush();
    expect(hass.calls[0]!.data).toEqual({ entity_id: "lock.door" });
  });

  it("[CRD-ENTITYTILE-007] a wrong code is the error state with HA's message, and the code is still not kept", async () => {
    const hass = door("locked", { code_format: "number" });
    hass.callService = async () => { throw { message: "Invalid code" }; };
    const ctx = makeCtx();
    run(hass, { entity: "lock.door" }, ctx).keypad!.submit("0000");
    await flush();
    const vm = run(hass, { entity: "lock.door" }, ctx);
    expect(vm).toMatchObject({ state: "error", status: { text: "command failed: Invalid code" } });
    expect(JSON.stringify(ctx.local)).not.toContain("0000");
  });
});

describe("entity tile: gestures, watching and the card definition", () => {
  it("[CRD-ENTITYTILE-008] tap toggles, hold opens more-info, double tap does nothing", () => {
    const c = resolveConfig({ entity: "switch.lamp" });
    expect(c.tap_action).toEqual({ action: "toggle" });
    expect(c.hold_action).toEqual({ action: "more-info" });
    expect(c.double_tap_action).toEqual({ action: "none" });
  });

  it("[CRD-ENTITYTILE-008] a lock's tap opens more-info and its hold belongs to the ConfirmGate on the control", () => {
    const c = resolveConfig({ entity: "lock.door" });
    expect(c.tap_action).toEqual({ action: "more-info" });
    expect(c.hold_action).toEqual({ action: "none" });
  });

  it("[CRD-ENTITYTILE-008] the user's own actions are kept as written", () => {
    const own = { entity: "switch.lamp", tap_action: { action: "more-info" }, hold_action: { action: "toggle" }, double_tap_action: { action: "navigate", navigation_path: "/x" } };
    expect(resolveConfig(own)).toMatchObject(own);
    const config = { entity: "lock.door", confirm: "none" as const };
    resolveConfig(config);
    expect(config).toEqual({ entity: "lock.door", confirm: "none" }); // the YAML object is never changed
  });

  it("[CRD-ENTITYTILE-012] watches only its entity, and the background's entity when there is one", () => {
    expect(entityTileCard.watched({ entity: "switch.lamp" })).toEqual(["switch.lamp"]);
    expect(entityTileCard.watched({ entity: "switch.lamp", background: { entity: "camera.hall" } })).toEqual(["switch.lamp", "camera.hall"]);
    expect(entityTileCard.watched({ entity: "switch.lamp", background: { area: "hall" } })).toEqual(["switch.lamp"]);
    expect(entityTileCard.watched({ entity: "switch.lamp", background: false })).toEqual(["switch.lamp"]);
  });

  it("[CRD-ENTITYTILE-004] the card's texts exist in the five languages", () => {
    for (const lang of ["en", "it", "es", "de", "fr"] as const) {
      const t = createT(lang);
      for (const key of ["state.locked", "state.unlocked", "state.jammed", "state.locking", "state.unlocking", "state.open", "state.opening", "entity-tile.no_response", "entity-tile.failed", "entity-tile.unsupported"]) {
        expect(t(key, { name: "X", message: "m", domain: "d" })).not.toBe(key);
      }
    }
  });
});
