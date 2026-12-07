// @req STY-041, STY-043, STY-044
// Fonts: the owner chooses and changes them (docs/02-styles.md §1). A style sets `font.sans`, `font.mono` and an optional
// `font.google`; tokens.css exposes each as a variable with a `-custom` override, so an HA theme or the panel layout can replace it:
//   --nh-font-sans-custom, --nh-font-mono-custom, --nh-font-google-custom ("none" = no external request).
// The loader adds ONE stylesheet <link> with display=swap to the page: text shows in the fallback at once and never waits for the font.
// No timers, no polling, no request when the query is empty, "none" or not a Google Fonts query.

const GOOGLE_CSS = "https://fonts.googleapis.com/css2";
/** `family=Name:wght@400;700&family=Other` — letters, digits and the few characters a css2 query uses. */
const QUERY = /^family=[A-Za-z0-9+:;@.,=&-]+$/;
const MAX_QUERY = 600;

/** What a card or the panel layout may say about fonts. `"system"` = no external request, the style's own stack. */
export interface FontConfig {
  /** a CSS font stack, or one family name (a fallback is added) */
  sans?: string;
  mono?: string;
  /** Google families (`"Inter:wght@400;700"`, `"Roboto Mono"`), a raw css2 query (`family=…`), or false for none */
  google?: string | string[] | false;
}

export type FontSetting = FontConfig | "system" | undefined;

const unquote = (v: string): string => v.trim().replace(/^(["'])(.*)\1$/, "$2").trim();

/** The Google Fonts stylesheet URL for a css2 query, or undefined when there is nothing safe to load. */
export function googleFontsUrl(query: string | undefined): string | undefined {
  const q = unquote(query ?? "");
  if (!q || q.toLowerCase() === "none" || q.length > MAX_QUERY || !QUERY.test(q)) return undefined;
  return `${GOOGLE_CSS}?${q}${/(^|&)display=/.test(q) ? "" : "&display=swap"}`;
}

/** `["Inter:wght@400;700", "Roboto Mono"]` → `family=Inter:wght@400;700&family=Roboto+Mono`; a raw `family=…` query passes through. */
export function googleQuery(google: string | string[]): string {
  const list = Array.isArray(google) ? google : [google];
  return list
    .map((f) => f.trim())
    .filter(Boolean)
    .map((f) => (f.startsWith("family=") ? f : `family=${f.replace(/\s+/g, "+")}`))
    .join("&");
}

/** A bare family name gets a generic fallback; anything with a comma or quotes is taken as a full stack. */
export function fontStack(value: string, kind: "sans" | "mono"): string {
  const v = value.trim();
  if (/[,"']/.test(v)) return v;
  return kind === "mono" ? `"${v}", ui-monospace, "SF Mono", Menlo, monospace` : `"${v}", ui-sans-serif, system-ui, sans-serif`;
}

export type FontVars = { vars: Record<string, string>; error?: string };

/** The layout's `font:` → CSS variables for the panel root (inherited by every card). Invalid input yields an error and no variables. */
export function fontVars(setting: FontSetting): FontVars {
  if (setting === undefined) return { vars: {} };
  if (setting === "system") return { vars: { "--nh-font-google-custom": "none" } };
  if (typeof setting !== "object" || setting === null || Array.isArray(setting)) return { vars: {}, error: 'font must be "system" or an object with sans, mono, google' };
  const vars: Record<string, string> = {};
  for (const key of ["sans", "mono"] as const) {
    const v = setting[key];
    if (v === undefined) continue;
    if (typeof v !== "string" || !v.trim()) return { vars: {}, error: `font.${key} must be a font family or stack` };
    vars[`--nh-font-${key}-custom`] = fontStack(v, key);
  }
  const g = setting.google;
  if (g === false) vars["--nh-font-google-custom"] = "none";
  else if (g !== undefined) {
    const query = typeof g === "string" || Array.isArray(g) ? googleQuery(g) : "";
    if (!googleFontsUrl(query)) return { vars: {}, error: "font.google must be Google family names or a family=… query" };
    vars["--nh-font-google-custom"] = JSON.stringify(query);
  }
  return { vars };
}

/** Applies the variables to an element (the panel root); clears the ones a previous layout set. */
export function applyFontVars(el: HTMLElement, setting: FontSetting): string | undefined {
  for (const k of ["--nh-font-sans-custom", "--nh-font-mono-custom", "--nh-font-google-custom"]) el.style.removeProperty(k);
  const { vars, error } = fontVars(setting);
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
  return error;
}

/**
 * Reads the effective `--nh-font-google` of an element (style default or an override from the HA theme / panel) and adds the
 * stylesheet link once. Idempotent; returns the URL requested, if any.
 */
export function ensureFonts(host: Element, doc: Document = document): string | undefined {
  const url = googleFontsUrl(getComputedStyle(host).getPropertyValue("--nh-font-google"));
  if (!url) return undefined;
  const head = doc.head;
  if (!head || [...head.querySelectorAll("link[data-nh-fonts]")].some((l) => l.getAttribute("href") === url)) return url;
  const link = doc.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  link.setAttribute("data-nh-fonts", "");
  head.appendChild(link);
  return url;
}
