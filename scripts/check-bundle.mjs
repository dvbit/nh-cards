#!/usr/bin/env node
// @req PERF-007
// Bundle-size budget (fixed at A.2/A.3): the gzip size of custom_components/nh/www/nh.js must stay below BUDGET_KB.
// Run after `npm run build`; the pull-request workflow runs it on every PR.
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BUDGET_KB = 100;
const file = join(dirname(fileURLToPath(import.meta.url)), "..", "custom_components", "nh", "www", "nh.js");

let raw;
try { raw = readFileSync(file); } catch { console.error(`bundle-size: ${file} not found — run npm run build first`); process.exit(1); }
const kb = gzipSync(raw, { level: 9 }).length / 1000;
console.log(`bundle-size: nh.js ${(raw.length / 1000).toFixed(1)} kB, gzip ${kb.toFixed(1)} kB (budget ${BUDGET_KB} kB)`);
if (kb > BUDGET_KB) { console.error("bundle-size: over budget"); process.exit(1); }
