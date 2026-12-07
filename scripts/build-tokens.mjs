#!/usr/bin/env node
// Validates every style in styles/:
//   - tokens.json against tokens/contract.json (the skin)          → writes styles/<style>/tokens.css and theme.yaml (HA theme)
//   - controls.json against controls/vocabulary.json (completeness: every kind/case mapped to a declared part)
//   - parts.css handles frame: none (a [data-frame="none"] rule)
//   - catalog.json (styles of each card exist; a card registered in src/cards/index.ts has a composition in each of its styles)
//   - i18n/<lang>.json (en, it, es, de, fr complete)
// Usage: node scripts/build-tokens.mjs [--tokens-only] [style ...]   (no styles = all; folders starting with "_" are skipped)
//   --tokens-only: validate and write tokens.css + theme.yaml only, for a style still being set up (Path B.2, before controls.json and parts.css exist)
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { registeredCards } from "./registered-cards.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contract = JSON.parse(readFileSync(join(root, "tokens/contract.json"), "utf8"));
const vocabulary = JSON.parse(readFileSync(join(root, "controls/vocabulary.json"), "utf8"));
const stylesDir = join(root, "styles");

// @req STY-038, STY-024
// Folders starting with "_" (styles/_template) are not styles; with none left the style checks are skipped (see below).
const args = process.argv.slice(2);
const tokensOnly = args.includes("--tokens-only");
const requested = args.filter((a) => !a.startsWith("--"));
const styles = requested.length
  ? requested
  : readdirSync(stylesDir).filter((d) => !d.startsWith("_") && statSync(join(stylesDir, d)).isDirectory());

const varName = (group, key, field) => `--nh-${group}-${key}${field ? "-" + field : ""}`;

// @req STY-001, STY-006, STY-007, STY-026, STY-041, STY-042
// Tokens against tokens/contract.json: every key present (light and dark where required), none outside the contract.
function validate(style, t) {
  const errors = [];
  for (const [group, spec] of Object.entries(contract.groups)) {
    const values = t[group];
    if (!values || typeof values !== "object") {
      errors.push(`missing group "${group}"`);
      continue;
    }
    for (const key of spec.required) {
      const v = values[key];
      if (v === undefined) { errors.push(`${group}.${key}: missing`); continue; }
      if (spec.modes) {
        for (const mode of ["light", "dark"]) {
          if (typeof v !== "object" || v[mode] === undefined || v[mode] === "") errors.push(`${group}.${key}.${mode}: missing`);
        }
      } else if (spec.fields) {
        for (const f of spec.fields) if (v[f] === undefined) errors.push(`${group}.${key}.${f}: missing`);
      } else if (spec.enums?.[key] && !spec.enums[key].includes(v)) {
        errors.push(`${group}.${key}: "${v}" is not one of ${spec.enums[key].join(", ")}`);
      }
    }
    for (const key of Object.keys(values)) {
      if (!spec.required.includes(key) && !(spec.optional ?? []).includes(key)) errors.push(`${group}.${key}: not in the contract (add it to tokens/contract.json first)`);
    }
  }
  if (t.style !== style) errors.push(`"style" is "${t.style}", folder is "${style}"`);
  return errors;
}

// @req CTL-003, CTL-004, CTL-006, STY-031
// controls.json against controls/vocabulary.json: declared parts, every kind and every case mapped (backdrop included).
function validateControls(style, c) {
  const errors = [];
  if (c.style !== style) errors.push(`controls.json: "style" is "${c.style}", folder is "${style}"`);
  const parts = Object.keys(c.parts ?? {});
  if (!parts.length) errors.push("controls.json: no parts declared");
  for (const [kind, spec] of Object.entries(vocabulary.kinds)) {
    for (const cs of spec.cases) {
      const part = c.map?.[kind]?.[cs];
      if (!part) errors.push(`controls.json: ${kind}.${cs} is not mapped (completeness)`);
      else if (!parts.includes(part)) errors.push(`controls.json: ${kind}.${cs} → "${part}" is not a declared part`);
    }
  }
  for (const kind of Object.keys(c.map ?? {})) {
    if (!vocabulary.kinds[kind]) errors.push(`controls.json: "${kind}" is not in controls/vocabulary.json`);
  }
  return errors;
}

// @req STY-027
// Tokens become CSS variables in the generated tokens.css.
function css(t) {
  const common = [];
  const light = [];
  const dark = [];
  for (const [group, spec] of Object.entries(contract.groups)) {
    for (const key of spec.required) {
      const v = t[group][key];
      if (spec.modes) {
        light.push(`  ${varName(group, key)}: ${v.light};`);
        dark.push(`  ${varName(group, key)}: ${v.dark};`);
      } else if (spec.fields) {
        for (const f of spec.fields) common.push(`  ${varName(group, key, f)}: ${v[f]};`);
      } else {
        // @req STY-044
        // Fonts take a `-custom` override (HA theme variable or panel layout) before the style's own value.
        common.push(group === "font" ? `  ${varName(group, key)}: var(${varName(group, key)}-custom, ${v});` : `  ${varName(group, key)}: ${v};`);
      }
    }
    // @req STY-041, STY-044
    // Optional keys (font.google): always exposed, `none` when the style sets none, so an override can still ask for a font.
    for (const key of spec.optional ?? []) {
      const v = t[group][key];
      common.push(`  ${varName(group, key)}: var(${varName(group, key)}-custom, ${typeof v === "string" && v.trim() ? JSON.stringify(v) : "none"});`);
    }
  }
  return [
    `/* GENERATED by scripts/build-tokens.mjs from styles/${t.style}/tokens.json — do not edit. */`,
    `:host, .nh-root {`,
    `  --nh-style: ${t.style};`,
    ...common,
    ...light,
    `}`,
    `:host([data-mode="dark"]), .nh-root[data-mode="dark"] {`,
    ...dark,
    `}`,
    ``,
  ].join("\n");
}

// Home Assistant theme from the style's tokens (tokens/ha-theme-map.json).
// @req STY-004, STY-028
const themeMap = JSON.parse(readFileSync(join(root, "tokens/ha-theme-map.json"), "utf8"));
const yamlValue = (v) => JSON.stringify(String(v)); // JSON strings are valid YAML double-quoted scalars
function resolve(t, ref, mode) {
  if (ref.startsWith("=")) return ref.slice(1);
  const [group, ...rest] = ref.split(".");
  const v = t[group]?.[rest.join(".")];
  if (v === undefined) throw new Error(`ha-theme-map: unknown token "${ref}"`);
  return mode ? v[mode] : v;
}
function haTheme(style, t) {
  const name = `NH ${t.name ?? style}`;
  const lines = [
    `# GENERATED by scripts/build-tokens.mjs from styles/${style}/tokens.json and tokens/ha-theme-map.json — do not edit.`,
    `# Install: copy into <config>/themes/ with  frontend: { themes: !include_dir_merge_named themes }`,
    `${yamlValue(name)}:`,
    `  nh-material: ${yamlValue(style)}`,
  ];
  for (const [k, ref] of Object.entries(themeMap.common)) lines.push(`  ${k}: ${yamlValue(resolve(t, ref))}`);
  lines.push("  modes:");
  for (const mode of ["light", "dark"]) {
    lines.push(`    ${mode}:`);
    for (const [k, ref] of Object.entries(themeMap.modes)) lines.push(`      ${k}: ${yamlValue(resolve(t, ref, mode))}`);
  }
  return lines.join("\n") + "\n";
}

let failed = false;
for (const style of styles) {
  const file = join(stylesDir, style, "tokens.json");
  if (!existsSync(file)) { console.error(`✗ ${style}: ${file} not found`); failed = true; continue; }
  const tokens = JSON.parse(readFileSync(file, "utf8"));
  const controlsFile = join(stylesDir, style, "controls.json");
  const errors = validate(style, tokens);
  if (!tokensOnly) {
    if (existsSync(controlsFile)) errors.push(...validateControls(style, JSON.parse(readFileSync(controlsFile, "utf8"))));
    else errors.push("controls.json missing");
  }
  // @req STY-014
  // frame: none (CLAUDE.md §6.4): the style's tile must drop border, background and shadow under [data-frame="none"].
  const partsFile = join(stylesDir, style, "parts.css");
  if (!tokensOnly && existsSync(partsFile) && !/\[data-frame=["']none["']\]/.test(readFileSync(partsFile, "utf8"))) {
    errors.push('parts.css: no [data-frame="none"] rule — every style must support frame: none (CLAUDE.md §6.4)');
  }
  if (errors.length) {
    failed = true;
    console.error(`✗ ${style}: ${errors.length} error(s)`);
    for (const e of errors) console.error(`   - ${e}`);
    continue;
  }
  writeFileSync(join(stylesDir, style, "tokens.css"), css(tokens));
  writeFileSync(join(stylesDir, style, "theme.yaml"), haTheme(style, tokens));
  const hasParts = existsSync(join(stylesDir, style, "parts.css"));
  console.log(`✓ ${style}: tokens.css + theme.yaml written${tokensOnly ? " (tokens only: controls.json and parts.css not checked)" : `, controls complete${hasParts ? "" : "  (warning: parts.css missing)"}`}`);
}
// @req STY-017, STY-019, ARC-019
// catalog.json: every listed style exists; every registered card (src/cards/index.ts) has a composition in each of its styles.
const allStyles = readdirSync(stylesDir).filter((d) => !d.startsWith("_") && statSync(join(stylesDir, d)).isDirectory());
const catalogFile = join(root, "catalog.json");
if (!allStyles.length) console.log("• no active styles yet (styles/ holds only _template): style checks skipped");
if (existsSync(catalogFile)) {
  const catalog = JSON.parse(readFileSync(catalogFile, "utf8"));
  const errors = [];
  const indexFile = join(root, "src", "cards", "index.ts");
  const registered = existsSync(indexFile) ? registeredCards(readFileSync(indexFile, "utf8")) : [];
  for (const [id, card] of Object.entries(catalog.cards ?? {})) {
    const cardStyles = card.styles === "*" ? allStyles : card.styles;
    if (card.styles !== "*" && (!Array.isArray(cardStyles) || !cardStyles.length)) { errors.push(`${id}: "styles" must be "*" or a non-empty list`); continue; }
    for (const st of cardStyles) if (!allStyles.includes(st)) errors.push(`${id}: style "${st}" does not exist in styles/`);
    if (registered.includes(id)) {
      for (const st of cardStyles) {
        if (!existsSync(join(stylesDir, st, "cards", `${id}.ts`))) errors.push(`${id}: registered in src/cards/index.ts but styles/${st}/cards/${id}.ts is missing`);
      }
    }
  }
  if (errors.length) {
    failed = true;
    console.error(`✗ catalog.json: ${errors.length} error(s)`);
    for (const e of errors) console.error(`   - ${e}`);
  } else {
    const exclusive = Object.entries(catalog.cards).filter(([, c]) => c.styles !== "*").length;
    console.log(`✓ catalog.json: ${Object.keys(catalog.cards).length} card(s), ${exclusive} exclusive`);
  }
} else {
  failed = true;
  console.error("✗ catalog.json missing");
}
// @req I18N-001, I18N-004, I18N-005
// i18n: every key of en.json exists, non-empty, in every language file.
const LANGS = ["en", "it", "es", "de", "fr"];
const i18nDir = join(root, "i18n");
if (existsSync(i18nDir)) {
  const files = Object.fromEntries(LANGS.map((l) => [l, join(i18nDir, `${l}.json`)]));
  const errors = [];
  for (const [l, f] of Object.entries(files)) if (!existsSync(f)) errors.push(`${l}.json missing`);
  if (!errors.length) {
    const data = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(readFileSync(files[l], "utf8"))]));
    for (const key of Object.keys(data.en)) {
      for (const l of LANGS) if (typeof data[l][key] !== "string" || !data[l][key].trim()) errors.push(`${l}.json: "${key}" missing or empty`);
    }
    for (const l of LANGS) for (const key of Object.keys(data[l])) if (!(key in data.en)) errors.push(`${l}.json: "${key}" is not in en.json`);
  }
  if (errors.length) {
    failed = true;
    console.error(`✗ i18n: ${errors.length} error(s)`);
    for (const e of errors) console.error(`   - ${e}`);
  } else {
    console.log(`✓ i18n: ${LANGS.join(", ")} complete`);
  }
} else {
  failed = true;
  console.error("✗ i18n/ missing");
}
process.exit(failed ? 1 : 0);
