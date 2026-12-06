import { beforeEach, describe, expect, it } from "vitest";
import { applyFontVars, ensureFonts, fontStack, fontVars, googleFontsUrl, googleQuery } from "../../src/core/fonts";

describe("google fonts url", () => {
  it("[STY-043] builds the css2 URL with display=swap", () => {
    expect(googleFontsUrl("family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700")).toBe(
      "https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=JetBrains+Mono:wght@400;700&display=swap",
    );
  });

  it("[STY-043] keeps an explicit display and accepts a quoted value as exposed by tokens.css", () => {
    expect(googleFontsUrl('"family=Inter&display=block"')).toBe("https://fonts.googleapis.com/css2?family=Inter&display=block");
  });

  it("[STY-043] makes no request for none, empty or unsafe queries", () => {
    for (const q of [undefined, "", "none", '"none"', "family=Inter&x=<script>", "https://evil.example/x.css", "family=a b", `family=${"a".repeat(700)}`]) {
      expect(googleFontsUrl(q)).toBeUndefined();
    }
  });
});

describe("font config", () => {
  it("[STY-044] turns family names into a css2 query", () => {
    expect(googleQuery(["Inter:wght@400;700", "Roboto Mono"])).toBe("family=Inter:wght@400;700&family=Roboto+Mono");
    expect(googleQuery("family=Inter")).toBe("family=Inter");
  });

  it("[STY-044] adds a generic fallback to a bare family and keeps a full stack", () => {
    expect(fontStack("Inter", "sans")).toBe('"Inter", ui-sans-serif, system-ui, sans-serif');
    expect(fontStack("Fira Code", "mono")).toBe('"Fira Code", ui-monospace, "SF Mono", Menlo, monospace');
    expect(fontStack('"Inter", Arial, sans-serif', "sans")).toBe('"Inter", Arial, sans-serif');
  });

  it("[STY-044] `system` and `google: false` ask for no external request", () => {
    expect(fontVars("system").vars).toEqual({ "--nh-font-google-custom": "none" });
    expect(fontVars({ google: false }).vars).toEqual({ "--nh-font-google-custom": "none" });
  });

  it("[STY-044] maps sans, mono and google to the -custom variables", () => {
    expect(fontVars({ sans: "Inter", mono: "Fira Code", google: ["Inter", "Fira Code"] }).vars).toEqual({
      "--nh-font-sans-custom": '"Inter", ui-sans-serif, system-ui, sans-serif',
      "--nh-font-mono-custom": '"Fira Code", ui-monospace, "SF Mono", Menlo, monospace',
      "--nh-font-google-custom": '"family=Inter&family=Fira+Code"',
    });
    expect(fontVars(undefined).vars).toEqual({});
  });

  it("[STY-044] invalid font config gives an error and no variables", () => {
    for (const bad of [42, [], { sans: "" }, { mono: 3 }, { google: "https://evil.example/x.css" }, { google: "family=a<b" }]) {
      const r = fontVars(bad as never);
      expect(r.error).toBeTruthy();
      expect(r.vars).toEqual({});
    }
  });

  it("[STY-044] applyFontVars sets the variables on the panel root and clears the previous ones", () => {
    const el = document.createElement("div");
    expect(applyFontVars(el, { sans: "Inter" })).toBeUndefined();
    expect(el.style.getPropertyValue("--nh-font-sans-custom")).toContain("Inter");
    applyFontVars(el, undefined);
    expect(el.style.getPropertyValue("--nh-font-sans-custom")).toBe("");
  });
});

describe("ensureFonts", () => {
  beforeEach(() => document.head.querySelectorAll("link[data-nh-fonts]").forEach((l) => l.remove()));

  const host = (value: string) => {
    const el = document.createElement("div");
    el.style.setProperty("--nh-font-google", value);
    document.body.appendChild(el);
    return el;
  };

  it("[STY-043] adds one stylesheet link, once, however many cards ask", () => {
    const q = '"family=Space+Mono:wght@400;700"';
    const url = ensureFonts(host(q));
    ensureFonts(host(q));
    ensureFonts(host(q));
    const links = document.head.querySelectorAll("link[data-nh-fonts]");
    expect(links).toHaveLength(1);
    expect(links[0]?.getAttribute("href")).toBe(url);
    expect(links[0]?.getAttribute("rel")).toBe("stylesheet");
  });

  it("[STY-043] adds nothing for none, and a second link only for a different query", () => {
    expect(ensureFonts(host("none"))).toBeUndefined();
    expect(document.head.querySelectorAll("link[data-nh-fonts]")).toHaveLength(0);
    ensureFonts(host('"family=Inter"'));
    ensureFonts(host('"family=Roboto"'));
    expect(document.head.querySelectorAll("link[data-nh-fonts]")).toHaveLength(2);
  });
});
