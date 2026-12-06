// @req I18N-001, I18N-002, I18N-003, I18N-006
// t(key, params): every UI text comes from i18n/<lang>.json, never from a template.
import en from "../../i18n/en.json";
import it from "../../i18n/it.json";
import es from "../../i18n/es.json";
import de from "../../i18n/de.json";
import fr from "../../i18n/fr.json";
import type { Hass } from "./types";

export const LANGUAGES = ["en", "it", "es", "de", "fr"] as const;
export type Language = (typeof LANGUAGES)[number];

const bundles: Record<Language, Record<string, string>> = { en, it, es, de, fr };

/** The language of the HA user: hass.locale.language, then hass.language; English when not one of the five. */
export function languageOf(hass?: Pick<Hass, "language" | "locale">): Language {
  const raw = hass?.locale?.language ?? hass?.language ?? "en";
  const base = raw.toLowerCase().split(/[-_]/)[0] as Language;
  return (LANGUAGES as readonly string[]).includes(base) ? base : "en";
}

export type Translate = (key: string, params?: Record<string, string | number>) => string;

/** Translator for a language: falls back to English, then to the key itself. */
export function createT(lang: Language): Translate {
  return (key, params) => {
    const text = bundles[lang][key] ?? bundles.en[key] ?? key;
    return params ? text.replace(/\{(\w+)\}/g, (m, name: string) => (name in params ? String(params[name]) : m)) : text;
  };
}

export const translatorFor = (hass?: Pick<Hass, "language" | "locale">): Translate => createT(languageOf(hass));
