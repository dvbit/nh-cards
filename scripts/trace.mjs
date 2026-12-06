#!/usr/bin/env node
// Requirements traceability (CLAUDE.md §16, docs/06-traceability.md).
//   - validates requirements/*.yaml and requirements/cards/*.yaml
//   - finds where each requirement is stated (inline tags in CLAUDE.md and docs/), implemented (@req in code),
//     verified (IDs in test names) and touched (Refs: trailers of commits)
//   - writes docs/traceability.md (generated, never edited by hand)
//   - exits non-zero on any inconsistency
// Usage: node scripts/trace.mjs [--no-write] [--pr-body]
//   --no-write  validate only, do not write docs/traceability.md
//   --pr-body   validate the pull request description in $PR_BODY (Requirements table: ID | change | evidence)
// Environment: TRACE_BASE = commit the pull request branched from (default: origin/main when it exists).
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import YAML from "yaml";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const AREAS = ["MET", "GH", "DOC", "ARC", "HST", "LAY", "PNL", "STY", "CTL", "SEC", "A11Y", "I18N", "PERF"];
const STATUSES = ["proposed", "approved", "implemented", "verified", "retired"];
const VERIFICATIONS = ["test", "script", "inspection", "device-test", "benchmark"];
const ID = String.raw`(?:CRD-[A-Z0-9]+|[A-Z][A-Z0-9]*)-\d{3}`;
const ID_RE = new RegExp(`^${ID}$`);
const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const read = (f) => readFileSync(join(root, f), "utf8");

// ---------------------------------------------------------------- PR description (--pr-body)
// @req MET-042, MET-047
if (args.has("--pr-body")) {
  const registry = loadRegistry();
  const body = process.env.PR_BODY ?? "";
  const rows = body.split("\n").map((l) => l.trim()).filter((l) => l.startsWith("|"))
    .map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()))
    .filter((c) => c.length >= 3 && new RegExp(`^${ID}$`).test(c[0]));
  if (!rows.length) err("PR description: the Requirements table (ID | change | evidence) has no row with a requirement ID");
  for (const [id, change, evidence] of rows) {
    if (!registry.byId.has(id)) err(`PR description: unknown requirement ${id}`);
    if (!change || /^<.*>$/.test(change)) err(`PR description: ${id} has no change`);
    if (!evidence || /^<.*>$/.test(evidence)) err(`PR description: ${id} has no evidence`);
  }
  errors.push(...registry.errors);
  finish(rows.length ? `✓ PR description: ${rows.length} requirement(s) listed` : null);
}

// ---------------------------------------------------------------- registry
// @req MET-036, MET-037, MET-038, MET-050
function loadRegistry() {
  const errs = [];
  const byId = new Map();
  const files = [];
  const dir = join(root, "requirements");
  if (!existsSync(dir)) return { byId, files, errors: ["requirements/ missing"] };
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".yaml")).sort()) files.push(["requirements/" + f, f.slice(0, -5), false]);
  const cards = join(dir, "cards");
  if (existsSync(cards)) for (const f of readdirSync(cards).filter((x) => x.endsWith(".yaml")).sort()) files.push(["requirements/cards/" + f, f.slice(0, -5), true]);
  for (const a of AREAS) if (!files.some(([, n, c]) => n === a && !c)) errs.push(`requirements/${a}.yaml missing`);
  for (const [file, name, isCard] of files) {
    let doc;
    try { doc = YAML.parse(read(file)); } catch (e) { errs.push(`${file}: ${e.message.split("\n")[0]}`); continue; }
    if (!doc || !Array.isArray(doc.requirements)) { errs.push(`${file}: no "requirements" list`); continue; }
    let prefix;
    if (isCard) {
      if (doc.card !== name) errs.push(`${file}: "card" must be "${name}"`);
      prefix = `CRD-${name.replace(/-/g, "").toUpperCase()}`;
    } else {
      if (!AREAS.includes(name)) errs.push(`${file}: unknown area`);
      if (doc.area !== name) errs.push(`${file}: "area" must be "${name}"`);
      prefix = name;
    }
    for (const r of doc.requirements) {
      const w = `${file}: ${r?.id ?? "(no id)"}`;
      if (!r || typeof r.id !== "string" || !ID_RE.test(r.id)) { errs.push(`${w}: invalid id`); continue; }
      if (!r.id.startsWith(prefix + "-")) errs.push(`${w}: id does not belong to ${prefix}`);
      if (byId.has(r.id)) { errs.push(`${w}: duplicate id (also in ${byId.get(r.id).file})`); continue; }
      for (const k of ["title", "statement", "rationale", "source"]) if (typeof r[k] !== "string" || !r[k].trim()) errs.push(`${w}: missing ${k}`);
      if (typeof r.statement === "string" && !/\bshall\b/.test(r.statement)) errs.push(`${w}: statement must say "shall"`);
      if (!["must", "should"].includes(r.priority)) errs.push(`${w}: priority must be must | should`);
      if (!VERIFICATIONS.includes(r.verification)) errs.push(`${w}: verification must be one of ${VERIFICATIONS.join(" | ")}`);
      if (!STATUSES.includes(r.status)) errs.push(`${w}: status must be one of ${STATUSES.join(" | ")}`);
      const intro = r.introduced_in;
      if (!intro || typeof intro !== "object" || !("pr" in intro) || !("commit" in intro)) errs.push(`${w}: introduced_in needs pr and commit`);
      else if (!(intro.pr === null || Number.isInteger(intro.pr))) errs.push(`${w}: introduced_in.pr must be a number or null`);
      if (!Array.isArray(r.history)) errs.push(`${w}: history must be a list`);
      else if (r.status === "retired" && !r.history.length) errs.push(`${w}: a retired requirement needs a history entry saying why`);
      if (r.evidence !== undefined && !Array.isArray(r.evidence)) errs.push(`${w}: evidence must be a list`);
      byId.set(r.id, { ...r, file });
    }
  }
  return { byId, files, errors: errs };
}

const registry = loadRegistry();
errors.push(...registry.errors);
const reqs = registry.byId;
const refsIn = (text) => [...text.matchAll(new RegExp(ID, "g"))].map((m) => m[0]);

// ---------------------------------------------------------------- files
const tracked = git("ls-files", "-co", "--exclude-standard").split("\n").filter(Boolean);
const isDoc = (f) => f === "CLAUDE.md" || (f.startsWith("docs/") && f.endsWith(".md") && f !== "docs/traceability.md");
const isTest = (f) => /(^|\/)(test|tests|__tests__)\//.test(f) || /\.(test|spec)\.[cm]?[jt]sx?$/.test(f);
const isCode = (f) => /\.(mjs|cjs|js|ts|css|json|ya?ml|py)$/.test(f) && !f.startsWith("requirements/") && !f.startsWith("i18n/") && f !== "package-lock.json" && !f.endsWith("tokens.css");

// ---------------------------------------------------------------- inline tags in documents
// @req MET-039
const docs = new Map(); // id -> Set(file)
const stripCode = (t) => t.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
for (const f of tracked.filter((x) => x.endsWith(".md") && x !== "docs/traceability.md")) {
  const text = stripCode(read(f));
  for (const m of text.matchAll(new RegExp(String.raw`\[((?:${ID}(?:, )?)+)\]`, "g"))) {
    for (const id of m[1].split(", ")) {
      if (!reqs.has(id)) err(`${f}: tag [${id}] is not in the registry`);
      else (docs.get(id) ?? docs.set(id, new Set()).get(id)).add(f);
    }
  }
}
// a requirement whose source is CLAUDE.md or a file of docs/ must carry its tag there
for (const r of reqs.values()) {
  for (const md of r.source?.match?.(/[\w./-]+\.md/g) ?? []) {
    if (isDoc(md) && !docs.get(r.id)?.has(md)) err(`${r.id}: source ${md} does not carry the tag [${r.id}]`);
  }
}

// ---------------------------------------------------------------- @req tags in code, IDs in test names
// @req MET-040
const code = new Map(); // id -> Set(file)
const tests = new Map();
const add = (m, id, f) => (m.get(id) ?? m.set(id, new Set()).get(id)).add(f);
const reqTag = new RegExp(String.raw`@req"?\s*:?\s*"?((?:${ID}[,\s]*)+)`, "g");
const testTag = new RegExp(String.raw`["'\`]\[((?:${ID}(?:, )?)+)\]`, "g");
for (const f of tracked.filter((x) => isCode(x) || isTest(x))) {
  if (f === "scripts/trace.mjs") continue; // its own comments are tags, scanned below
  scanFile(f);
}
scanFile("scripts/trace.mjs");
function scanFile(f) {
  if (!existsSync(join(root, f))) return;
  const text = read(f);
  for (const m of text.matchAll(reqTag)) {
    for (const id of refsIn(m[1])) {
      if (!reqs.has(id)) err(`${f}: @req ${id} is not in the registry`);
      else if (reqs.get(id).status === "retired") err(`${f}: @req ${id} is a retired requirement`);
      else add(isTest(f) ? tests : code, id, f);
    }
  }
  if (isTest(f)) {
    for (const m of text.matchAll(testTag)) {
      for (const id of m[1].split(", ")) {
        if (!reqs.has(id)) err(`${f}: test names unknown requirement ${id}`);
        else if (reqs.get(id).status === "retired") err(`${f}: test names retired requirement ${id}`);
        else add(tests, id, f);
      }
    }
  }
}

// ---------------------------------------------------------------- commits: Refs trailers
// @req MET-041
const commits = new Map(); // id -> [short hash]
let base = process.env.TRACE_BASE || "";
if (!base) { try { base = git("rev-parse", "--verify", "--quiet", "origin/main").trim(); } catch { base = ""; } }
let inPr = new Set();
try {
  const all = git("log", "--format=%H").split("\n").filter(Boolean).reverse();
  if (base) inPr = new Set(git("rev-list", "--no-merges", `${base}..HEAD`).split("\n").filter(Boolean));
  else warnings.push("no base commit (set TRACE_BASE or fetch origin/main): commits are not checked");
  for (const h of all) {
    const refs = git("log", "-1", "--format=%(trailers:key=Refs,valueonly,separator=%x2C)", h).trim();
    const ids = refs ? refs.split(/[,\s]+/).filter(Boolean) : [];
    const parents = git("log", "-1", "--format=%P", h).trim().split(" ").filter(Boolean);
    if (inPr.has(h) && parents.length < 2 && !ids.length) err(`commit ${h.slice(0, 7)}: no "Refs: ID, ID" trailer`);
    for (const id of ids) {
      if (!ID_RE.test(id) || !reqs.has(id)) { if (inPr.has(h) || ID_RE.test(id)) err(`commit ${h.slice(0, 7)}: Refs names unknown requirement ${id}`); continue; }
      (commits.get(id) ?? commits.set(id, []).get(id)).push(h.slice(0, 7));
    }
  }
} catch { warnings.push("git history not available: commits are not checked"); }

// ---------------------------------------------------------------- IDs never disappear
// @req MET-038
if (base) {
  try {
    for (const f of git("ls-tree", "-r", "--name-only", base, "requirements").split("\n").filter((x) => x.endsWith(".yaml"))) {
      const old = YAML.parse(git("show", `${base}:${f}`));
      for (const r of old?.requirements ?? []) if (!reqs.has(r.id)) err(`${r.id} (in ${f} on the base branch) has disappeared: retire it, never delete it`);
    }
  } catch { /* the base has no registry yet */ }
}

// ---------------------------------------------------------------- evidence
// @req MET-043, MET-050
const hasEvidenceFor = (r) => {
  const c = [...(code.get(r.id) ?? [])];
  const t = tests.get(r.id);
  const rec = Array.isArray(r.evidence) && r.evidence.length > 0;
  return { any: c.length > 0 || !!t || rec,
    script: c.some((f) => f.startsWith("scripts/") || f.startsWith(".github/")),
    test: !!t, recorded: rec };
};
let withoutEvidence = 0;
for (const r of reqs.values()) {
  if (r.status !== "implemented" && r.status !== "verified") continue;
  const ev = hasEvidenceFor(r);
  const problems = [];
  if (!ev.any) problems.push(`marked ${r.status} without evidence (no @req tag, test or recorded evidence)`);
  else if (r.status === "verified") {
    if (r.verification === "script" && !ev.script) problems.push("verified by script but no @req tag in scripts/ or .github/");
    if (r.verification === "test" && !ev.test) problems.push("verified by test but no test names it");
    if (["inspection", "device-test", "benchmark"].includes(r.verification) && !ev.recorded) problems.push(`verified by ${r.verification} but no recorded evidence`);
  }
  for (const p of problems) { withoutEvidence++; if (r.priority === "must") err(`${r.id}: ${p}`); else warnings.push(`${r.id}: ${p}`); }
}

// ---------------------------------------------------------------- generated matrix
const prsOf = (r) => [...new Set([r.introduced_in?.pr, ...(r.history ?? []).map((h) => h.pr)].filter((x) => Number.isInteger(x)))].sort((a, b) => a - b);
const list = (s) => (s && s.size ? [...s].sort().map((f) => `\`${f}\``).join("<br>") : "—");
function matrix() {
  const out = [];
  out.push("# Traceability", "",
    "Generated by `scripts/trace.mjs` (`npm run trace`, also part of `npm run check`) — **do not edit by hand**. Rules: `CLAUDE.md` § 16, `docs/06-traceability.md`.", "",
    "Requirement → documents that state it → code that implements it → tests that verify it → commits (`Refs:` trailers) and pull requests that introduced or changed it.", "");
  const total = {};
  for (const r of reqs.values()) total[r.status] = (total[r.status] ?? 0) + 1;
  out.push("## Summary", "", "| Status | Requirements |", "|---|---|",
    ...STATUSES.map((s) => `| ${s} | ${total[s] ?? 0} |`), `| **total** | **${reqs.size}** |`, "");
  const groups = [...AREAS, ...registry.files.filter(([, , c]) => c).map(([, n]) => `cards/${n}`)];
  for (const g of groups) {
    const items = [...reqs.values()].filter((r) => r.file === `requirements/${g}.yaml`);
    out.push(`## ${g}`, "");
    if (!items.length) { out.push("_No requirements yet._", ""); continue; }
    out.push("| ID | Title | Priority | Status | Verification | Documents | Code | Tests | Commits | PRs |", "|---|---|---|---|---|---|---|---|---|---|");
    for (const r of items) {
      const cm = commits.get(r.id) ?? [];
      const prs = prsOf(r).map((n) => `#${n}`).join(", ") || "—";
      out.push(`| ${r.id} | ${r.title.replace(/\|/g, "\\|")} | ${r.priority} | ${r.status} | ${r.verification} | ${list(docs.get(r.id))} | ${list(code.get(r.id))} | ${list(tests.get(r.id))} | ${cm.length ? cm.map((h) => `\`${h}\``).join(" ") : "—"} | ${prs} |`);
    }
    out.push("");
  }
  return out.join("\n");
}

const touched = (r) => docs.has(r.id) || code.has(r.id) || tests.has(r.id);
for (const r of reqs.values()) if (r.status !== "retired" && !docs.has(r.id) && !touched(r)) warnings.push(`${r.id}: not mentioned in any document, code or test`);
if (!args.has("--no-write") && !errors.length) writeFileSync(join(root, "docs/traceability.md"), matrix() + "\n");

const n = reqs.size;
finish(`✓ trace: ${n} requirement(s) in ${registry.files.length} file(s), ${[...reqs.values()].filter((r) => docs.has(r.id)).length} stated in documents, ${code.size} with code evidence, ${tests.size} with tests${args.has("--no-write") ? "" : "; docs/traceability.md written"}`);

function finish(okMessage) {
  for (const w of warnings.slice(0, 20)) console.warn(`! ${w}`);
  if (warnings.length > 20) console.warn(`! … and ${warnings.length - 20} more warning(s)`);
  if (errors.length) {
    console.error(`✗ trace: ${errors.length} error(s)`);
    for (const e of errors) console.error(`   - ${e}`);
    process.exit(1);
  }
  if (okMessage) console.log(okMessage);
  if (args.has("--pr-body")) process.exit(0);
}
