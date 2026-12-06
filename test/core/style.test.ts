import { beforeEach, describe, expect, it } from "vitest";
import { html } from "lit";
import { getStyle, listStyles, modeOf, registerStyle, resetStyles, resolveMaterial, themeMaterial } from "../../src/core/style";

const style = (id: string) => ({ id, compositions: { x: () => html`${id}` } });

describe("style registry", () => {
  beforeEach(() => resetStyles());

  it("[STY-005] resolves card material → layout material → HA theme nh-material → first style", () => {
    registerStyle(style("beta"));
    registerStyle(style("alpha"));
    const hass = { themes: { theme: "NH Beta", themes: { "NH Beta": { "nh-material": "beta" } } } };
    expect(resolveMaterial({ card: "c", layout: "l", hass })).toBe("c");
    expect(resolveMaterial({ layout: "l", hass })).toBe("l");
    expect(resolveMaterial({ hass })).toBe("beta");
    expect(resolveMaterial({ hass: { themes: { theme: "default", themes: {} } } })).toBe("alpha"); // first in alphabetical order
  });

  it("[STY-005] with no style registered there is nothing to resolve", () => {
    expect(resolveMaterial({})).toBeUndefined();
    expect(themeMaterial({ themes: { theme: "t", themes: { t: { "nh-material": 3 } } } })).toBeUndefined();
  });

  it("[STY-037] registers skin, parts and compositions by id and sets the mode from hass.themes.darkMode", () => {
    registerStyle(style("alpha"));
    expect(getStyle("alpha")?.compositions.x).toBeTypeOf("function");
    expect(listStyles().map((s) => s.id)).toEqual(["alpha"]);
    expect(modeOf({ themes: { darkMode: true } })).toBe("dark");
    expect(modeOf({ themes: { darkMode: false } })).toBe("light");
    expect(modeOf(undefined)).toBe("light");
  });
});
