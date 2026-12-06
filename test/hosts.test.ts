import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { html } from "lit";
import { getStyle, registerStyle, resetStyles } from "../src/core/style";
import type { ViewModel } from "../src/core/card-element";
import { BaseCard, GRID } from "../hosts/lovelace/base-card";
import { NhEditor } from "../hosts/lovelace/editor";
import type { NhPanel } from "../hosts/panel/nh-panel";
import { entity, mockHass } from "./mock-hass";

beforeAll(async () => {
  await import("../hosts/entry");
});

const dev = () => customElements.get("nh-dev-test") as typeof BaseCard;

describe("bundle entry", () => {
  it("[ARC-013, HST-004] registers one element per card, the editor and the panel, once", () => {
    expect(dev()).toBeDefined();
    expect(customElements.get("nh-editor")).toBe(NhEditor);
    expect(customElements.get("nh-panel")).toBeDefined();
    expect(window.customCards?.filter((c) => c.type === "nh-dev-test")).toHaveLength(1);
  });

  it("[STY-040] a folder of styles/ starting with _ is a template: it is not registered", () => {
    expect(getStyle("_template")).toBeUndefined();
  });
});

describe("Lovelace host", () => {
  it("[HST-004] the card element has the Lovelace API: stub config, editor, card size and grid options for S, M, L", () => {
    expect(dev().getStubConfig(mockHass())).toMatchObject({ type: "custom:nh-dev-test", entity: "light.example" });
    expect(dev().getConfigElement().tagName.toLowerCase()).toBe("nh-editor");
    const el = new (dev())() as BaseCard;
    el.setConfig({ size: "l" });
    expect(el.getGridOptions()).toEqual(GRID.l);
    expect(el.getCardSize()).toBe(GRID.l.rows);
    el.setConfig({});
    expect(el.getGridOptions()).toEqual(GRID.m);
    expect(GRID.s.columns).toBeLessThanOrEqual(GRID.m.columns);
  });

  it("[HST-005] with frame: none BaseCard zeroes HA's own ha-card border, background and shadow", () => {
    const css = [BaseCard.styles].flat().map((s) => (s as { cssText: string }).cssText).join(" ");
    expect(css).toMatch(/\[data-frame="none"\][^}]*--ha-card-border-width: 0/);
    expect(css).toMatch(/--ha-card-background: transparent/);
    expect(css).toMatch(/--ha-card-box-shadow: none/);
  });

  it("[ARC-009] the editor is generated from the card's schema", async () => {
    const ed = new NhEditor();
    document.body.append(ed);
    ed.hass = mockHass();
    ed.setConfig({ type: "custom:nh-dev-test" });
    await ed.updateComplete;
    const form = ed.shadowRoot!.querySelector("ha-form") as (HTMLElement & { schema: { name: string }[] }) | null;
    expect(form).not.toBeNull();
    expect(form!.schema.map((f) => f.name)).toEqual(expect.arrayContaining(["entity", "label", "frame"]));
  });
});

describe("panel host", () => {
  beforeEach(() => {
    resetStyles();
    document.body.innerHTML = "";
    registerStyle({ id: "alpha", compositions: { "dev-test": (_vm: ViewModel, ctx) => html`<b>${ctx.config.name}|${ctx.config.background ? "bg" : "nobg"}</b>` } });
  });

  async function panel(layout: unknown, hass = mockHass({ states: { "light.a": entity("light.a", "on") }, user: { id: "admin" } })) {
    const el = document.createElement("nh-panel") as NhPanel;
    el.hass = hass;
    el.panel = { config: { layout: layout as never } };
    document.body.append(el);
    await el.updateComplete;
    return el;
  }
  const cards = (el: NhPanel) => [...el.shadowRoot!.querySelectorAll("nh-dev-test")] as (HTMLElement & { updateComplete: Promise<boolean>; shadowRoot: ShadowRoot })[];

  it("[HST-004, LAY-002] an empty layout shows the empty state in the HA user's language", async () => {
    expect((await panel({})).shadowRoot!.textContent).toContain("The layout has no views yet");
    const it_ = await panel({}, mockHass({ language: "it" }));
    expect(it_.shadowRoot!.textContent).toContain("Il layout non ha ancora viste");
  });

  it("[HST-004, LAY-002] mounts the cards of the first view, passing hass and the layout material", async () => {
    const el = await panel({ material: "alpha", views: [{ id: "home", slots: [{ card: "nh-dev-test", entity: "light.a", name: "Lamp" }] }] });
    const [card] = cards(el);
    await card!.updateComplete;
    expect(card!.shadowRoot.textContent).toBe("Lamp|nobg");
  });

  it("[LAY-006, SEC-005] hides slots and views whose conditions do not hold (hiding is not protection, only layout)", async () => {
    const layout = {
      views: [
        { id: "home", slots: [{ card: "nh-dev-test", name: "A" }, { card: "nh-dev-test", name: "B", visible: { condition: "user", users: ["someone-else"] } }] },
        { id: "security", visible: { condition: "user", users: ["someone-else"] }, slots: [] },
      ],
    };
    const el = await panel(layout);
    expect(cards(el)).toHaveLength(1);
    expect(el.shadowRoot!.querySelectorAll("nav button")).toHaveLength(1);
  });

  it("[LAY-007] a slot's card never inherits its view's background, and takes its own", async () => {
    const el = await panel({ views: [{ id: "home", background: { image: "/local/home.jpg" }, slots: [{ card: "nh-dev-test", name: "A" }, { card: "nh-dev-test", name: "B", background: { image: "/local/b.jpg" } }] }] });
    const rendered = await Promise.all(cards(el).map(async (c) => (await c.updateComplete, c.shadowRoot.textContent)));
    expect(rendered).toEqual(["A|nobg", "B|bg"]);
  });

  it("[HST-004] only nh-* tags can be mounted from a layout", async () => {
    const el = await panel({ views: [{ id: "home", slots: [{ card: "script", name: "x" }, { card: "nh-dev-test", name: "ok" }] }] });
    expect(el.shadowRoot!.querySelectorAll("script")).toHaveLength(0);
    expect(cards(el)).toHaveLength(1);
  });
});
