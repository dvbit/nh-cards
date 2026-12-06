# Benchmarks

Measurements for CLAUDE.md §14, on the wall tablet unless stated. One section per run, newest first. [PERF-011]

## Method
- **Device:** the wall tablet (model, browser/app, HA companion app version). [PERF-018]
- **Setup:** GlassHome installed temporarily as an HA add-on; NH panel and an NH Lovelace dashboard; the same entities in all three. [PERF-018]
- **Measures:** tap → visible feedback (ms, slow-motion video or performance trace), drag smoothness (fps, performance trace), first render of a view (ms), memory after 10 minutes, subjective notes. With a backdrop: time until the image is visible, memory with a full-bleed room view open, image requests per minute with a camera `refresh` set (must match the interval). [PERF-018]
- **Runs:** baseline before the first card is closed, at its HA test C.6 (deferred from G-A by the owner, 2026-12-06); after the first two cards are closed; then whenever a budget looks at risk. [PERF-011]

## Budgets fixed at A.3 (owner ok, 2026-12-06)
Starting values, to be revisited with tablet measurements. [PERF-019]

| Budget | Value | Checked by |
|---|---|---|
| Bundle size | **100 kB gzip** for `nh.js` (13.1 kB at A.2) [PERF-007] | `npm run bundle-size`, every pull request |
| Backdrop decoded-size ceiling | **1280 px** on the longest edge (`MAX_DECODED_EDGE`) [PERF-013, PERF-019] | tests (G3), wall tablet (G5) |
| Backdrop `refresh` minimum | **10 s** (`REFRESH_MIN_SECONDS`) [PERF-016, PERF-019] | schema, tests with fake timers (G3) |

## Runs

| Date | Run [DOC-010] | Device | NH panel | NH Lovelace | GlassHome | Notes |
|---|---|---|---|---|---|---|
| | | | | | | |
