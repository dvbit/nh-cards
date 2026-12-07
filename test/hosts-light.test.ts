// The Light on the Lovelace host: the element the bundle registers has the Lovelace API, S, M and L as grid sizes (CRD-LIGHT-012).
import { beforeAll, describe, expect, it } from "vitest";
import { GRID, type BaseCard } from "../hosts/lovelace/base-card";
import { mockHass } from "./mock-hass";

beforeAll(async () => { await import("../hosts/entry"); });
const light = () => customElements.get("nh-light") as typeof BaseCard;

describe("Light · Lovelace host", () => {
  it("[CRD-LIGHT-012] the bundle registers custom:nh-light with a stub config, the editor and the grid options of S, M and L", () => {
    expect(light()).toBeDefined();
    expect(light().getStubConfig(mockHass())).toMatchObject({ type: "custom:nh-light" });
    expect(light().getConfigElement().tagName.toLowerCase()).toBe("nh-editor");
    const el = new (light())() as BaseCard;
    for (const size of ["s", "m", "l"] as const) {
      el.setConfig({ entity: "light.living_room", size });
      expect(el.getGridOptions()).toEqual(GRID[size]);
    }
    expect(window.customCards?.filter((c) => c.type === "nh-light")).toHaveLength(1);
  });
});
