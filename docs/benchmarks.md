# Benchmarks

Measurements for CLAUDE.md §14, on the wall tablet unless stated. One section per run, newest first. [PERF-011]

## Method
- **Device:** the wall tablet (model, browser/app, HA companion app version). [PERF-018]
- **Setup:** GlassHome installed temporarily as an HA add-on; NH panel and an NH Lovelace dashboard; the same entities in all three. [PERF-018]
- **Measures:** tap → visible feedback (ms, slow-motion video or performance trace), drag smoothness (fps, performance trace), first render of a view (ms), memory after 10 minutes, subjective notes. With a backdrop: time until the image is visible, memory with a full-bleed room view open, image requests per minute with a camera `refresh` set (must match the interval). [PERF-018]
- **Runs:** one run after the first two cards are closed (baseline and comparison together; deferred from G-A on 2026-12-06 and from the first card's C.6 on 2026-12-07, both by the owner); then whenever a budget looks at risk. The first card's C.6 measures NH against the budgets of CLAUDE.md §14.1 only. [PERF-011]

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
| 2026-12-07 | Light C.6 (NH alone, budgets of §14.1) | not stated | owner: "Ok" to the test pack, no numbers recorded | not stated | deferred, due next (two cards closed) | G5 passed on the owner's word; which devices and hosts were covered and the numbers (tap to feedback in ms, drag fps, first render) were not given: to be measured with a screen recording at the GlassHome run |
| 2026-12-07 | Entity Tile C.6 (NH alone, budgets of §14.1) | wall tablet | owner: tap feedback and all checks ok, no numbers recorded | owner: all ok, no numbers recorded | deferred (one run after two cards) | G5 passed on the owner's word; the numbers (tap to feedback in ms, first render) are still to be measured with a screen recording at the GlassHome run |
