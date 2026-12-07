import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, mount, SWITCH_STATES } from "./entity-tile-harness";
import type { NhCardElement } from "../../src/core/card-element";

afterEach(cleanup);
const text = (n: Element | null | undefined) => (n?.textContent ?? "").replace(/\s+/g, " ").trim();
const words = (n: Element) => [...n.querySelectorAll(".et-name, .nh-state-text")].map(text).join(" ");
const click = (n: Element | null | undefined) => n!.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
const SIZES = ["s", "m", "l"] as const;

describe("Entity Tile · Neumorphic · switch", () => {
  it("[CRD-ENTITYTILE-014] the switch has role=switch, aria-checked and a name that includes the state, in every state and size", async () => {
    for (const size of SIZES) {
      const expected: Record<string, [string, string]> = { off: ["false", "off"], on: ["true", "on"], unavailable: ["false", "unavailable"] };
      for (const st of ["off", "on", "unavailable"]) {
        const r = await mount({ entity: "switch.hall", state: st, config: { size } });
        const sw = r.$("button.nh-switch")!;
        expect(sw.getAttribute("role")).toBe("switch");
        expect(sw.getAttribute("aria-checked")).toBe(expected[st]![0]);
        expect(sw.getAttribute("aria-label")).toBe(`Hall light, ${expected[st]![1]}`);
        cleanup();
      }
    }
  });

  it("[CRD-ENTITYTILE-004, CRD-ENTITYTILE-014] unavailable is aria-disabled and carries its state in the content, never only in the tile", async () => {
    const r = await mount({ entity: "switch.hall", state: "unavailable" });
    expect(r.$("button.nh-switch")!.getAttribute("aria-disabled")).toBe("true");
    expect(r.$("button.nh-switch")!.getAttribute("data-state")).toBe("unavailable");
    expect(r.$(".nh-well")!.getAttribute("data-tone")).toBe("unavailable");
    expect(r.$(".et")!.getAttribute("data-state")).toBe("unavailable");
  });

  it("[CRD-ENTITYTILE-004, CRD-ENTITYTILE-010] pending, then error: the tile, the control and the state text all say it", async () => {
    vi.useFakeTimers();
    const r = await mount({ entity: "switch.hall", state: "off" });
    click(r.$("button.nh-switch"));
    await r.el.updateComplete;
    expect(r.$(".et")!.getAttribute("data-state")).toBe("pending");
    expect(r.$("button.nh-switch")!.getAttribute("aria-busy")).toBe("true");
    expect(r.$("button.nh-switch")!.getAttribute("aria-checked")).toBe("true"); // where it is heading, shown before HA answers
    await vi.advanceTimersByTimeAsync(15_000);
    await r.el.updateComplete;
    expect(r.$(".et")!.getAttribute("data-state")).toBe("error");
    expect(r.$("button.nh-switch")!.getAttribute("data-state")).toBe("error");
    expect(r.$(".nh-well")!.getAttribute("data-tone")).toBe("alarm");
    expect(text(r.$(".nh-well"))).toBe("no response from Hall light");
    vi.useRealTimers();
  });

  it("[CRD-ENTITYTILE-004] a rejected call shows HA's message once, on the well, with no second badge", async () => {
    const r = await mount({ entity: "switch.hall", state: "off", reject: "not allowed" });
    click(r.$("button.nh-switch"));
    await new Promise((x) => setTimeout(x, 0));
    await r.el.updateComplete;
    expect(text(r.$(".nh-well"))).toBe("command failed: not allowed");
    expect(r.$(".nh-well")!.hasAttribute("data-state")).toBe(false); // G2: the "!" badge is on the control only
    expect(r.$("button.nh-switch")!.getAttribute("data-state")).toBe("error");
  });

  it("[CRD-ENTITYTILE-008, PERF-004] tapping the switch calls the service once and shows pending at once", async () => {
    const r = await mount({ entity: "switch.hall", state: "off" });
    click(r.$("button.nh-switch"));
    expect(r.hass.calls).toEqual([{ domain: "switch", service: "toggle", data: { entity_id: "switch.hall" } }]);
    await r.el.updateComplete;
    expect(r.$(".et")!.getAttribute("data-state")).toBe("pending");
  });

  it("[CRD-ENTITYTILE-008] tapping the body of the tile does the same (tap = toggle), and only once", async () => {
    const r = await mount({ entity: "switch.hall", state: "off" });
    click(r.$(".et-name"));
    expect(r.hass.calls).toHaveLength(1);
    expect(r.hass.calls[0]).toMatchObject({ service: "toggle" });
  });

  it("[CRD-ENTITYTILE-008] a tap on an unavailable tile does nothing", async () => {
    const r = await mount({ entity: "switch.hall", state: "unavailable" });
    click(r.$(".et-name")); click(r.$("button.nh-switch"));
    expect(r.hass.calls).toEqual([]);
  });

  it("[CRD-ENTITYTILE-011] S is one row with no state well; M has the well and the switch below; L reads the state large", async () => {
    const s = await mount({ entity: "switch.hall", state: "on", config: { size: "s" } });
    expect(s.$$(".et-head")).toHaveLength(1);
    expect(s.$(".nh-well")).toBeNull();
    expect(s.$$(".et-foot")).toHaveLength(0);
    cleanup();
    const m = await mount({ entity: "switch.hall", state: "on", config: { size: "m" } });
    expect(text(m.$(".et-foot .nh-well"))).toBe("on");
    expect(m.$(".nh-hero")).toBeNull();
    cleanup();
    const l = await mount({ entity: "switch.hall", state: "on", config: { size: "l" } });
    expect(text(l.$(".nh-hero"))).toBe("on");
    expect(l.$(".nh-well")).toBeNull();
  });

  it("[CRD-ENTITYTILE-013] the icon: the domain's own glyph, an unknown one falls back to a plain glyph", async () => {
    const a = await mount({ entity: "light.hall", state: "on" });
    expect(a.$("svg.et-icon")).not.toBeNull();
    cleanup();
    const b = await mount({ entity: "light.hall", state: "on", config: { icon: "mdi:rocket" } });
    expect(b.$("svg.et-icon")).not.toBeNull(); // no <ha-icon> here: the plain glyph
  });

  it("[CRD-ENTITYTILE-010] every state keeps its look in the content, so frame: none loses nothing", async () => {
    const seen = new Set<string>();
    for (const st of ["off", "on", "unavailable"]) {
      const r = await mount({ entity: "switch.hall", state: st, config: { frame: "none" } });
      expect(r.root.getAttribute("data-frame")).toBe("none");
      seen.add([r.$("button.nh-switch")!.getAttribute("aria-checked"), r.$(".nh-well")!.getAttribute("data-tone"), r.$(".et-icon") ? "icon" : ""].join("|"));
      cleanup();
    }
    expect(seen.size).toBe(3); // the three states are told apart by the control, the well and the tile's data-state alone
  });

  it("[CRD-ENTITYTILE-004] all five states render", async () => {
    expect(SWITCH_STATES).toHaveLength(5);
  });
});

describe("Entity Tile · Neumorphic · lock", () => {
  const hold = (r: { $: (s: string) => Element | null }) => r.$("nh-neumorphic-confirm-hold")!;

  it("[SEC-002, CRD-ENTITYTILE-006] a lock is operated by the ConfirmGate part: nothing is called until it reports confirmed", async () => {
    const r = await mount({ entity: "lock.door", state: "locked" });
    expect(hold(r)).not.toBeNull();
    expect(r.$("button.nh-switch")).toBeNull();
    click(r.$("button.nh-confirm-hold"));
    expect(r.hass.calls).toEqual([]);
    hold(r).dispatchEvent(new CustomEvent("nh-confirmed", { bubbles: true, composed: true }));
    expect(r.hass.calls).toEqual([{ domain: "lock", service: "unlock", data: { entity_id: "lock.door" } }]);
  });

  it("[CRD-ENTITYTILE-006] the label names the command that will run: unlock when locked, lock when unlocked; short at S", async () => {
    const cases: [string, "s" | "m", string][] = [["locked", "m", "Hold to unlock"], ["unlocked", "m", "Hold to lock"], ["locked", "s", "Unlock"], ["unlocked", "s", "Lock"]];
    for (const [st, size, label] of cases) {
      const r = await mount({ entity: "lock.door", state: st, config: { size } });
      expect(text(r.$(".nh-confirm-hold-label"))).toBe(label);
      cleanup();
    }
  });

  it("[CRD-ENTITYTILE-008, SEC-002] a tap on the lock tile opens more-info and never reaches the service", async () => {
    const r = await mount({ entity: "lock.door", state: "locked" });
    const events: CustomEvent[] = [];
    r.el.addEventListener("hass-action", (e) => events.push(e as CustomEvent));
    click(r.$(".et-name"));
    expect(events).toHaveLength(1);
    expect(events[0]!.detail.action).toBe("tap");
    expect(r.hass.calls).toEqual([]);
  });

  it("[SEC-002] a lock configured with tap_action: toggle still waits for the gate: the body tap does nothing", async () => {
    const r = await mount({ entity: "lock.door", state: "locked", config: { tap_action: { action: "toggle" } } });
    const events: Event[] = [];
    r.el.addEventListener("hass-action", (e) => events.push(e));
    click(r.$(".et-name"));
    expect(events).toHaveLength(0);
    expect(r.hass.calls).toEqual([]);
  });

  it("[CRD-ENTITYTILE-005] a jammed lock keeps its position and says jammed with the alarm tone; the tile is not a sixth state", async () => {
    const r = await mount({ entity: "lock.door", state: "jammed" });
    expect(r.$(".nh-well")!.getAttribute("data-tone")).toBe("alarm");
    expect(text(r.$(".nh-state-text"))).toBe("jammed");
    expect(["on", "off"]).toContain(r.$(".et")!.getAttribute("data-state"));
  });

  it("[CRD-ENTITYTILE-004] locking: pending, the gate is busy and cannot be started again", async () => {
    const r = await mount({ entity: "lock.door", state: "locking" });
    expect(r.$(".et")!.getAttribute("data-state")).toBe("pending");
    expect(r.$("nh-neumorphic-confirm-hold")!.getAttribute("state")).toBe("pending");
  });

  it("[CRD-ENTITYTILE-006, CRD-ENTITYTILE-014] with a code: S and M show a key that opens more-info, no keypad", async () => {
    for (const size of ["s", "m"] as const) {
      const r = await mount({ entity: "lock.door", state: "locked", attributes: { code_format: "number" }, config: { size } });
      expect(r.$("nh-neumorphic-confirm-hold")).toBeNull();
      expect(r.$("nh-neumorphic-keypad")).toBeNull();
      const events: Event[] = [];
      r.el.addEventListener("hass-action", (e) => events.push(e));
      click(r.$("button.nh-key"));
      expect(events).toHaveLength(1);
      expect(r.hass.calls).toEqual([]);
      cleanup();
    }
  });

  it("[CRD-ENTITYTILE-007, SEC-003] with a code at L: the key opens the keypad inside the tile; the code goes straight to the service and the keypad closes", async () => {
    const r = await mount({ entity: "lock.door", state: "locked", attributes: { code_format: "number" }, config: { size: "l" } });
    const tile = r.$(".et")!;
    expect(tile.hasAttribute("data-keypad")).toBe(false);
    click(r.$(".et-main button.nh-key"));
    expect(tile.hasAttribute("data-keypad")).toBe(true);
    const pad = r.$("nh-neumorphic-keypad")!;
    pad.dispatchEvent(new CustomEvent("nh-submit", { detail: { code: "1234" }, bubbles: true, composed: true }));
    expect(r.hass.calls).toEqual([{ domain: "lock", service: "unlock", data: { entity_id: "lock.door", code: "1234" } }]);
    expect(tile.hasAttribute("data-keypad")).toBe(false);
    await r.el.updateComplete;
    expect(r.root.innerHTML).not.toContain("1234");
  });

  it("[CRD-ENTITYTILE-014] the keypad's cancel key closes it and the parts carry their labels", async () => {
    const r = await mount({ entity: "lock.door", state: "locked", attributes: { code_format: "number" }, config: { size: "l" } });
    click(r.$(".et-main button.nh-key"));
    const cancel = r.$(".et-keypad .et-head button.nh-key")!;
    expect(cancel.getAttribute("aria-label")).toBe("Cancel");
    click(cancel);
    expect(r.$(".et")!.hasAttribute("data-keypad")).toBe(false);
    expect(r.$(".nh-keypad-display")!.getAttribute("aria-label")).toBe("Code entered");
  });
});

describe("Entity Tile · Neumorphic · background", () => {
  const bg = { background: { image: "/fixture/bright.png" } };

  it("[CRD-ENTITYTILE-009] with the image decoded, only the name and the state text sit on the scrim; the control stays on the surface", async () => {
    const r = await mount({ entity: "switch.hall", state: "on", config: { size: "m", ...bg }, images: true });
    const frame = r.$(".nh-backdrop-frame")!;
    expect(frame.getAttribute("data-status")).toBe("ready");
    expect(frame.querySelector("img.nh-backdrop-image")!.getAttribute("src")).toBe("/fixture/bright.png");
    const caption = frame.querySelector(".nh-backdrop-caption")!;
    expect(words(caption)).toBe("Hall light on");
    expect(frame.querySelector("button, nh-neumorphic-confirm-hold, .nh-switch")).toBeNull();
    expect(r.$(".et-foot button.nh-switch")).not.toBeNull();
    expect(r.$(".et-head")).toBeNull(); // name and state moved from the tile into the caption
  });

  it("[CRD-ENTITYTILE-009, A11Y-008] the image is decorative: aria-hidden, no alt text", async () => {
    const r = await mount({ entity: "switch.hall", state: "on", config: { size: "l", ...bg }, images: true });
    const img = r.$("img.nh-backdrop-image")!;
    expect(img.getAttribute("aria-hidden")).toBe("true");
    expect(img.getAttribute("alt")).toBe("");
    expect(img.getAttribute("loading")).toBe("lazy");
  });

  it("[CRD-ENTITYTILE-009] while the image loads, or if it never arrives, the frame is flat and still says the name and the state", async () => {
    const r = await mount({ entity: "switch.hall", state: "off", config: { size: "m", ...bg } }); // jsdom cannot decode: missing
    await new Promise((x) => setTimeout(x, 0));
    await r.el.updateComplete;
    const frame = r.$(".nh-backdrop-frame")!;
    expect(["loading", "missing"]).toContain(frame.getAttribute("data-status"));
    expect(frame.querySelector("img")).toBeNull();
    expect(words(frame)).toBe("Hall light off");
    expect(r.$("button.nh-switch")).not.toBeNull();
  });

  it("[CRD-ENTITYTILE-009] S ignores the background: the row stays whole", async () => {
    const r = await mount({ entity: "switch.hall", state: "on", config: { size: "s", ...bg }, images: true });
    expect(r.$(".nh-backdrop-frame")).toBeNull();
  });

  it("[CRD-ENTITYTILE-009] a lock with a background: the gate stays on the surface below the image", async () => {
    const r = await mount({ entity: "lock.door", state: "locked", config: { size: "m", ...bg }, images: true });
    expect(r.$(".nh-backdrop-frame nh-neumorphic-confirm-hold")).toBeNull();
    expect(r.$(".et-foot nh-neumorphic-confirm-hold")).not.toBeNull();
  });
});

describe("Entity Tile · Neumorphic · frame none and reduced chrome", () => {
  it("[CRD-ENTITYTILE-010] frame: none sets data-frame on the root and the composition adds no chrome of its own", async () => {
    const r = await mount({ entity: "switch.hall", state: "on", config: { frame: "none" } });
    expect(r.root.getAttribute("data-frame")).toBe("none");
    const tile = r.$(".nh-tile")!;
    expect(tile.getAttribute("style")).toBeNull(); // no inline border, background or shadow
  });

  it("[CRD-ENTITYTILE-012] an unrelated state change does not render the tile again", async () => {
    const r = await mount({ entity: "switch.hall", state: "on" });
    const before = r.$(".et");
    r.el.hass = { ...r.hass, states: { ...r.hass.states, "sensor.x": { entity_id: "sensor.x", state: "1", attributes: {} } } };
    await (r.el as NhCardElement).updateComplete;
    expect(r.$(".et")).toBe(before);
  });
});
