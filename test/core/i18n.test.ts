import { describe, expect, it } from "vitest";
import en from "../../i18n/en.json";
import it_ from "../../i18n/it.json";
import es from "../../i18n/es.json";
import de from "../../i18n/de.json";
import fr from "../../i18n/fr.json";
import { createT, languageOf, translatorFor } from "../../src/core/i18n";

describe("i18n", () => {
  it("[I18N-002] follows hass.locale.language, then hass.language, with English as fallback", () => {
    expect(languageOf({ locale: { language: "it" }, language: "de" })).toBe("it");
    expect(languageOf({ language: "de" })).toBe("de");
    expect(languageOf({ locale: { language: "fr-CA" } })).toBe("fr");
    expect(languageOf({ language: "ja" })).toBe("en");
    expect(languageOf(undefined)).toBe("en");
  });

  it("[I18N-003, I18N-006] t(key, params) fills {placeholders} and falls back to English, then to the key", () => {
    expect(createT("it")("error.card_not_available", { style: "x" })).toBe("card non disponibile per x");
    expect(translatorFor({ language: "en" })("error.composition_missing", { style: "x" })).toBe("composition missing for x");
    expect(createT("fr")("no.such.key")).toBe("no.such.key");
    expect(createT("en")("error.invalid_config")).toContain("{message}"); // a missing param is left visible, not swallowed
  });

  it("[I18N-001, I18N-004] every key of en.json exists, non-empty, in the other four languages", () => {
    for (const [name, bundle] of Object.entries({ it: it_, es, de, fr }) as [string, Record<string, string>][]) {
      for (const key of Object.keys(en)) expect(bundle[key], `${name}:${key}`).toBeTruthy();
    }
  });
});
