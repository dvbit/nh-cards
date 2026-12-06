import { describe, expect, it } from "vitest";
import { entity, mockHass } from "../../../test/mock-hass";
import { devTestCard, devTestLogic } from "./logic";

describe("dev-test card", () => {
  it("[ARC-011, CTL-001] its view-model carries the state and two semantic controls", () => {
    const on = devTestLogic(mockHass({ states: { "light.a": entity("light.a", "on", { friendly_name: "Lamp" }) } }), { entity: "light.a" });
    expect(on).toMatchObject({ state: "on", title: "Lamp", power: { kind: "toggle", on: true }, status: { kind: "state", tone: "on" } });
    const off = devTestLogic(mockHass({ states: { "light.a": entity("light.a", "off") } }), { entity: "light.a", name: "Named" });
    expect(off).toMatchObject({ state: "off", title: "Named" });
  });

  it("[ARC-011] an unavailable or missing entity gives the unavailable state", () => {
    expect(devTestLogic(mockHass({ states: { "light.a": entity("light.a", "unavailable") } }), { entity: "light.a" }).state).toBe("unavailable");
    expect(devTestLogic(mockHass(), { entity: "light.none" }).state).toBe("unavailable");
  });

  it("[CTL-001] the toggle control calls the entity's service; logic never draws", async () => {
    const hass = mockHass({ states: { "light.a": entity("light.a", "on") } });
    devTestLogic(hass, { entity: "light.a" }).power.toggle();
    await Promise.resolve();
    expect(hass.calls).toEqual([{ domain: "light", service: "toggle", data: { entity_id: "light.a" } }]);
  });

  it("[ARC-010] watches only its entity", () => {
    expect(devTestCard.watched({ entity: "light.a" })).toEqual(["light.a"]);
    expect(devTestCard.watched({})).toEqual([]);
  });
});
