import { beforeEach, describe, expect, it, vi } from "vitest";
import { html } from "lit";
import { createCardElement, type CardDefinition, type LogicContext, type NhCardElement, type ViewModel } from "../../src/core/card-element";
import { getStyle, registerStyle, resetStyles } from "../../src/core/style";
import type { CommonConfig } from "../../src/core/types";
import { entity, mockHass, withStates } from "../mock-hass";

let counter = 0;

/** Registers a throw-away card element and a style `alpha` that composes it. */
function setup(over: Partial<CardDefinition> = {}, styleId = "alpha", composeIn: string[] = [styleId]) {
  const name = over.name ?? `t${counter++}`;
  const logic = vi.fn((hass, config: CommonConfig): ViewModel => ({ state: hass.states[config.entity ?? ""]?.state === "on" ? "on" : "off" }));
  createCardElement({ name, internal: true, watched: (c) => (c.entity ? [c.entity] : []), logic, ...over });
  for (const id of composeIn) {
    // a style keeps the compositions of the cards registered before this one
    registerStyle({ id, compositions: { ...getStyle(id)?.compositions, [name]: (_vm: ViewModel, ctx) => html`<span class="out">${id}:${ctx.state}:${ctx.config.name ?? ""}:${ctx.t("state.on")}</span>` } });
  }
  const el = document.createElement(`nh-${name}`) as NhCardElement;
  document.body.append(el);
  void styleId;
  return { el, name, logic };
}

const text = (el: NhCardElement) => el.shadowRoot!.textContent ?? "";
const root = (el: NhCardElement) => el.shadowRoot!.querySelector(".nh-root") as HTMLElement | null;

async function show(el: NhCardElement, config: unknown, hass = mockHass({ states: { "light.a": entity("light.a", "on") } })) {
  el.setConfig(config);
  el.hass = hass;
  await el.updateComplete;
  return hass;
}

describe("card element", () => {
  beforeEach(() => {
    resetStyles();
    document.body.innerHTML = "";
  });

  it("[ARC-008, ARC-012] works on its own: logic → view-model → the composition of the active style", async () => {
    const { el } = setup();
    await show(el, { entity: "light.a", name: "Lamp" });
    expect(text(el)).toBe("alpha:on:Lamp:on");
    expect(root(el)).toMatchObject({ className: "nh-root" });
  });

  it("[ARC-012] with no style it shows the error state, never a blank card", async () => {
    const { el } = setup({}, "alpha", []);
    await show(el, { entity: "light.a" });
    expect(text(el)).toBe("no style available");
    expect(el.getAttribute("data-state")).toBe("error");
    expect(el.shadowRoot!.querySelector("[role=alert]")).not.toBeNull();
  });

  it("[ARC-012] a card absent from catalog.json is 'not available for <style>'; a catalogued one without a composition is 'composition missing'", async () => {
    resetStyles();
    const a = setup({ internal: false });
    await show(a.el, { entity: "light.a" });
    expect(text(a.el)).toBe("card not available for alpha");

    resetStyles();
    registerStyle({ id: "alpha", compositions: {} });
    const b = setup({ name: "fan", internal: false }, "alpha", []); // "fan" is in catalog.json for every style
    await show(b.el, { entity: "light.a" });
    expect(text(b.el)).toBe("composition missing for alpha");
  });

  it("[ARC-012] never a silent fallback to another style: a chosen style without the composition is an error", async () => {
    const { el } = setup({}, "alpha", ["alpha"]);
    registerStyle({ id: "beta", compositions: {} });
    await show(el, { entity: "light.a", material: "beta" });
    expect(text(el)).toBe("composition missing for beta");
  });

  it("[STY-005] the card's material wins; the layout material applies without one", async () => {
    const { el } = setup({}, "alpha", ["alpha", "beta"]);
    await show(el, { entity: "light.a", material: "beta" });
    expect(text(el)).toContain("beta:");
    el.layoutMaterial = "beta";
    await show(el, { entity: "light.a" });
    expect(text(el)).toContain("beta:");
  });

  it("[ARC-009, ARC-011] an invalid config shows the error state with the schema message and does not throw", async () => {
    const { el } = setup();
    await show(el, { entity: "light.a", size: "xl" });
    expect(text(el)).toBe("invalid configuration: size: expected one of s, m, l");
    expect(el.getAttribute("data-state")).toBe("error");
    await show(el, { entity: "light.a", background: { image: "a", area: "b" } });
    expect(text(el)).toContain("exactly one of image, entity or area");
  });

  it("[ARC-011] an exception in one card is isolated: it shows its own error and the others keep working", async () => {
    const bad = setup({ logic: () => { throw new Error("boom"); } });
    const good = setup();
    await show(bad.el, { entity: "light.a" });
    await show(good.el, { entity: "light.a" });
    expect(text(bad.el)).toBe("card error: boom");
    expect(text(good.el)).toBe("alpha:on::on");
  });

  it("[ARC-011] the common states are on the host and the root: off, on, unavailable, error", async () => {
    const { el } = setup({ logic: (hass, c) => ({ state: hass.states[c.entity ?? ""] ? "on" : "unavailable" }) });
    await show(el, { entity: "light.a" });
    expect(el.getAttribute("data-state")).toBe("on");
    expect(root(el)!.dataset.state).toBe("on");
    await show(el, { entity: "light.none" });
    expect(el.getAttribute("data-state")).toBe("unavailable");
  });

  it("[STY-037, STY-013] sets data-mode from hass.themes.darkMode and data-frame from the config on the root", async () => {
    const { el } = setup();
    await show(el, { entity: "light.a", frame: "none" }, mockHass({ states: { "light.a": entity("light.a", "on") }, themes: { darkMode: true } }));
    expect(root(el)!.dataset).toMatchObject({ frame: "none", mode: "dark", material: "alpha" });
    expect(el.getAttribute("data-frame")).toBe("none");
    await show(el, { entity: "light.a" });
    expect(root(el)!.dataset.frame).toBe("default");
  });

  it("[ARC-010, PERF-006] re-renders only when a watched entity, the language or the theme changes", async () => {
    const { el, logic } = setup();
    const hass = await show(el, { entity: "light.a" }, mockHass({ states: { "light.a": entity("light.a", "on"), "sensor.x": entity("sensor.x", "1") } }));
    expect(logic).toHaveBeenCalledTimes(1);

    el.hass = withStates(hass, [entity("sensor.x", "2")]); // unrelated state change
    await el.updateComplete;
    expect(logic).toHaveBeenCalledTimes(1);

    el.hass = withStates(hass, [entity("light.a", "off")]); // watched entity
    await el.updateComplete;
    expect(logic).toHaveBeenCalledTimes(2);
    expect(text(el)).toContain("alpha:off");

    el.hass = { ...el.hass!, language: "it" }; // language
    await el.updateComplete;
    expect(logic).toHaveBeenCalledTimes(3);
    el.hass = { ...el.hass!, themes: { darkMode: true } }; // theme mode
    await el.updateComplete;
    expect(logic).toHaveBeenCalledTimes(4);
  });

  it("[ARC-008, ARC-013] one element per card, registered once: a second createCardElement with the same name does not throw", () => {
    const { name } = setup();
    expect(customElements.get(`nh-${name}`)).toBeDefined();
    expect(() => createCardElement({ name, internal: true, watched: () => [], logic: () => ({ state: "off" }) })).not.toThrow();
  });

  it("[ARC-015, SEC-001] the composition receives the resolved backdrop and an act() that fires hass-action", async () => {
    const seen: { backdrop?: unknown; act?: () => string } = {};
    const name = `t${counter++}`;
    createCardElement({ name, internal: true, watched: () => [], logic: () => ({ state: "on" }) });
    registerStyle({ id: "alpha", compositions: { [name]: (_vm: ViewModel, ctx) => { seen.backdrop = ctx.backdrop; seen.act = () => ctx.act("tap"); return html`x`; } } });
    const el = document.createElement(`nh-${name}`) as NhCardElement;
    document.body.append(el);
    const events: Event[] = [];
    el.addEventListener("hass-action", (e) => events.push(e));
    await show(el, { background: { image: "/local/a.jpg" }, tap_action: { action: "toggle" } });
    expect(seen.backdrop).toMatchObject({ kind: "backdrop", source: "image" }); // the picture is requested lazily and reaches the control only once decoded
    expect(seen.act!()).toBe("fired");
    expect(events).toHaveLength(1);
  });

  it("[ARC-015, PERF-014] the element loads the background once it is connected and visible, then renders the decoded frame; removed, it stops", async () => {
    const loaded: string[] = [];
    vi.stubGlobal("Image", class { decoding = ""; set src(v: string) { loaded.push(v); } decode = () => Promise.resolve(); });
    const seen: unknown[] = [];
    const name = `t${counter++}`;
    createCardElement({ name, internal: true, watched: () => [], logic: () => ({ state: "on" }) });
    registerStyle({ id: "alpha", compositions: { [name]: (_vm: ViewModel, ctx) => { seen.push(ctx.backdrop); return html`x`; } } });
    const el = document.createElement(`nh-${name}`) as NhCardElement;
    document.body.append(el);
    await show(el, { background: { image: "/local/a.jpg" } });
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    expect(loaded).toEqual(["/local/a.jpg"]);
    expect(seen.at(-1)).toMatchObject({ status: "ready", src: "/local/a.jpg" });
    el.remove();
    vi.unstubAllGlobals();
  });
  it("[STY-043] after rendering, the card adds the Google Fonts stylesheet once, and again only when the theme changes", async () => {
    document.head.querySelectorAll("link[data-nh-fonts]").forEach((l) => l.remove());
    const { el } = setup();
    el.style.setProperty("--nh-font-google", '"family=Inter"');
    const hass = await show(el, { entity: "light.a" });
    const links = () => document.head.querySelectorAll("link[data-nh-fonts]").length;
    expect(links()).toBe(1);
    el.hass = { ...hass, states: { ...hass.states, "light.a": entity("light.a", "off") } };
    await el.updateComplete;
    expect(links()).toBe(1);
    el.style.setProperty("--nh-font-google", '"family=Roboto"');
    el.hass = { ...hass, themes: { ...hass.themes, theme: "other" } } as typeof hass;
    await el.updateComplete;
    expect(links()).toBe(2);
  });
});

describe("card element: what logic gets besides hass and the config", () => {
  beforeEach(() => {
    resetStyles();
    document.body.innerHTML = "";
  });

  it("[ARC-008, PERF-004] logic gets state of its own that survives renders, and can ask for a new render at once", async () => {
    let ctxSeen: LogicContext | undefined;
    const logic = vi.fn((_hass, _config, ctx: LogicContext) => {
      ctxSeen = ctx;
      ctx.local.count = ((ctx.local.count as number | undefined) ?? 0) + 1;
      return { state: "on" as const };
    });
    const { el } = setup({ logic });
    await show(el, { entity: "light.a" });
    const first = logic.mock.calls.length;
    ctxSeen!.rerender();
    await el.updateComplete;
    expect(logic.mock.calls.length).toBe(first + 1); // a local change renders again even though hass did not change
    expect(ctxSeen!.local.count).toBe(first + 1);
    expect(typeof ctxSeen!.t).toBe("function");
  });

  it("[ARC-008] resolveConfig fills in the card's defaults: logic and the composition see the resolved config, the user's object is untouched", async () => {
    const seen: CommonConfig[] = [];
    const { el } = setup({
      resolveConfig: (c) => ({ ...c, confirm: "hold" }),
      logic: vi.fn((_h, config: CommonConfig) => { seen.push(config); return { state: "on" as const }; }),
    });
    const user = { entity: "light.a" };
    await show(el, user);
    expect(seen.at(-1)).toMatchObject({ entity: "light.a", confirm: "hold" });
    expect(user).toEqual({ entity: "light.a" });
  });

  it("[PERF-002] removing the element runs the cleanup logic registered (one-shot timers end with the card)", async () => {
    const cleanup = vi.fn();
    const { el } = setup({ logic: vi.fn((_h, _c, ctx: LogicContext) => { ctx.onDispose(cleanup); return { state: "on" as const }; }) });
    await show(el, { entity: "light.a" });
    expect(cleanup).not.toHaveBeenCalled();
    el.remove();
    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});
