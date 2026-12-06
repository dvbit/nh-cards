# Traceability

Every rule of the project is a **requirement** with a stable ID. A requirement is traced from its statement to the documents that state it, the code that implements it, the tests that verify it and the commits and pull requests that touched it. The rules are in `CLAUDE.md` § 16; this page is the detail.

## The registry [MET-036]

`requirements/` holds one YAML file per area, named after the area:

| File | Area |
|---|---|
| `MET.yaml` | method: procedure, gates, traceability itself |
| `GH.yaml` | GitHub: repository, branches, commits, pull requests |
| `DOC.yaml` | documentation, showcases, examples, screenshots |
| `ARC.yaml` | architecture: layers, card contract, core, sources of truth |
| `HST.yaml` | hosts: panel, Lovelace, integration |
| `LAY.yaml` | layout: Lovelace recipes, panel layout engine, conditions, backgrounds |
| `PNL.yaml` | panel elements and the panel layout file |
| `STY.yaml` | styles: tokens, skin, frame, backdrops, exclusive cards, mockups |
| `CTL.yaml` | semantic controls and the control-to-part map |
| `SEC.yaml` | security: actions, confirmation, permissions |
| `A11Y.yaml` | accessibility and readability |
| `I18N.yaml` | internationalisation |
| `PERF.yaml` | performance and fidelity |
| `cards/<card>.yaml` | one file per card, created at C.1 |

Each file has the shape:

```yaml
area: STY
title: Styles: tokens, skin, frame, backdrops, exclusive cards, mockups
requirements:
  - id: STY-001
    title: Token contract completeness
    statement: Every style shall provide all keys of tokens/contract.json …
    rationale: Any card can be drawn in any style.
    source: CLAUDE.md §2.1
    priority: must
    verification: script
    status: implemented
    introduced_in: { pr: null, commit: e6ade22 }
    history: []
```

A card's file has `card: <name>` in place of `area:` and IDs `CRD-<CARD>-NNN`, where `<CARD>` is the file name in capitals without hyphens (`fan.yaml` → `CRD-FAN-001`, `entity-tile.yaml` → `CRD-ENTITYTILE-001`).

### Fields [MET-037]

| Field | Meaning |
|---|---|
| `id` | `AREA-NNN` (or `CRD-<CARD>-NNN`) |
| `title` | a few words |
| `statement` | one sentence with "shall"; what must be true |
| `rationale` | why the rule exists |
| `source` | where the rule is stated: file and section (`CLAUDE.md §2.1`, `docs/04-procedure.md §4`, a script or JSON file for rules that exist only there). A source that is a Markdown file must carry the ID as an inline tag |
| `priority` | `must` or `should` |
| `verification` | how the rule is proven: `test`, `script`, `inspection`, `device-test` or `benchmark` |
| `status` | see § Status |
| `introduced_in` | `{ pr, commit }`: the pull request and the commit that introduced the rule; `pr: null` for the initial commit |
| `history` | later changes: a list of `{ pr, commit, change }` |
| `evidence` | optional list of recorded evidence, for `verified` requirements whose verification is `inspection`, `device-test` or `benchmark` (for instance a row of `docs/benchmarks.md`) |

### IDs [MET-038]

- `AREA-NNN`, three digits, numbered in the order the requirements were added to the area.
- **Stable:** an ID is never renumbered and never reused, even when the rule is retired. `scripts/trace.mjs` compares the registry with the base branch and fails if an ID has disappeared.
- A rule that no longer applies gets status `retired` and a `history` entry saying why; it stays in the file.
- Code and tests must not reference a retired ID.

### Status [MET-050]

| Status | Meaning |
|---|---|
| `proposed` | written down, not yet agreed with the owner |
| `approved` | the owner agrees; nothing proves it yet. Every rule extracted from the existing documents starts here |
| `implemented` | code, a script, a JSON/CSS file or a workflow carries an `@req` tag for it, but the verification has not yet run on real data (for example a style check while no style exists) |
| `verified` | the verification ran green: a script that ran in `npm run check`, a test that names the ID, or recorded `evidence` |
| `retired` | no longer applies; kept for history |

For `verified`, the evidence must match the verification: `script` needs an `@req` tag in `scripts/` or `.github/`, `test` needs a test that names the ID, the other kinds need `evidence`.

## Tags

### Inline tags in documents [MET-039]

Every rule in `CLAUDE.md` and in `docs/` ends with the tag of its requirement(s): `[STY-001]` or `[STY-001, CTL-004]`. In a table row the tag sits at the end of the second cell. A rule that has no tag is a rule that has no requirement yet: add it to the registry first, then tag it. Specs in `docs/specs/` define their own IDs (`CRD-<CARD>-NNN`) in `requirements/cards/<card>.yaml`.

### Tags in code and tests [MET-040]

- Code: a comment that names the requirement it implements, next to the code that does it: `// @req STY-001` (JavaScript, TypeScript), `/* @req STY-014 */` (CSS), `# @req ID` (Python, YAML), an `"@req": "STY-001, CTL-004"` key at the top level of a JSON file. Several IDs go on one tag, separated by commas.
- Tests: the ID is in the test name, `test("[ARC-014] a fan with 5 steps is discrete-few", …)`; the file also counts when it carries an `@req` tag.
- Commits: the trailer `Refs: ID, ID` on the last paragraph of the message.
- Pull requests: the Requirements table of `.github/pull_request_template.md`.

## The trace script [MET-043]

`npm run trace` (also the last step of `npm run check`) runs `scripts/trace.mjs`, which reads the registry, scans the repository and the git history, writes `docs/traceability.md` and exits non-zero on any of:

- a registry error: missing or invalid field, a statement without "shall", an ID that does not belong to its file, a duplicate ID, a `retired` requirement without a `history` entry;
- an ID in a tag, in a document, in code, in a test or in a commit that is not in the registry (the commits checked are those of the pull request: `TRACE_BASE..HEAD`, or `origin/main..HEAD`);
- a retired ID in code or in a test;
- a `must` requirement marked `implemented` or `verified` without evidence, or `verified` without the evidence its verification needs;
- a requirement whose `source` is a Markdown file that does not carry the ID;
- an ID that is in the base branch's registry and is missing from this one;
- a commit of the pull request without a `Refs:` trailer (merge commits excepted).

`docs/traceability.md` is generated and never edited by hand: one table per area with, for each requirement, the documents, code, tests and commits that carry its ID and the pull requests that introduced or changed it. Commit it with the pull request. Its commit column is built from the `Refs:` trailers of the current history, so it also changes when commits are added; it is regenerated by every `npm run check`.

`node scripts/trace.mjs --no-write` validates without writing the file. `node scripts/trace.mjs --pr-body` validates the pull request description in the environment variable `PR_BODY`: it needs a **Requirements** table (ID | change | evidence) with at least one row, every ID known, every evidence cell filled in.

## Pull request template and Action

- `.github/pull_request_template.md` has the sections of `docs/05-github.md` § Pull requests plus the Requirements table.
- `.github/workflows/check.yml` runs on every pull request: `npm ci`, `npm run check`, then `node scripts/trace.mjs --pr-body` on the description. It needs the full history (`fetch-depth: 0`) and receives the base commit in `TRACE_BASE`.

## Procedure

| Step | What changes |
|---|---|
| C.1 | Claude defines the card's requirements in `requirements/cards/<card>.yaml`; **G1** approves them by ID |
| C.4, C.5 | the tests name the IDs they verify |
| C.7 | the pull request lists every ID touched with its evidence; the trace is green |
| method change | requirements are added or edited the same way: registry, inline tags, trace green |
| every step | `STATUS.md` "Read for this step" names only the registry files the next step needs |

## Retrofit

The rules that existed before the registry (`CLAUDE.md`, `docs/`, `tokens/`, `controls/`, `catalog.json`, `i18n/`, `scripts/`) were extracted into it by the `method/traceability` pull request. For each of them:

- `introduced_in` is the pull request and the commit that introduced it, read from the history: the initial commit (`pr: null`), #1 `method/v2`, #2 `method/lean-start`, #3 `method/fresh-styles` or #4 `method/backdrop`; later changes are in `history`;
- `status` is `verified` if a script that has run on real data enforces it, `implemented` if code or a script carries it but nothing has exercised it yet, `approved` otherwise;
- git history is **not** rewritten: each merged pull request #1–#4 received a comment listing the requirement IDs it introduced or changed.
