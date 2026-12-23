# Iteration 4 — Head-to-head evaluation and fallback check

## Method note (read first)

Timings are single-operator, machine-executed runs (n=1
operator; each cell run 3 times, median taken) against each
mode's actual artifacts. Machine latencies came out at
0–191 ms in every cell — at this scale they discriminate
nothing, and they are reported for completeness only. The
discriminating measures are **completion** (does the mode
answer the task at all) and **hops** (the discrete lookups the
task procedure takes in that mode — the step count a user of
the mode performs). Locate-class and identify-class tasks are
timed and reported separately, never pooled, per the plan.

Tasks: LOC-1 find BAK-12 bearing 52-B-1143-1 on its diagram ·
LOC-2 find HMMWV retainer 12338320 on its diagram · WU-1
where-used of sheave assembly 52-W-1832-1 · WU-2 where-used of
bearing ML5214 / 52-C-905-2 across TO -4 · ID-1 identify the
JBER photograph (system in frame: the BAK-12 arresting cable
across a runway).

## Results (full table in task-results.json)

| Task | Fallback (0.5) | Rung 1 | Rung 2 | Rung 3 |
|---|---|---|---|---|
| LOC-1 | PASS, 2 hops | PASS, 1 hop | PASS, 1 hop | PASS, 1 hop (node query) |
| LOC-2 | PASS, 2 hops | PASS, 1 hop | PASS, 1 hop | **FAIL — fused mesh, no node for the part** |
| WU-1 | PASS, 3 hops (NHAs = Figs 1, 4, 6, 11 — verified against the seed: the assembly is a line item at Fig 1 item 9, Fig 4 item 8, Fig 6 item 8, Fig 11 item 41, head at Fig 10) | PARTIAL, 2 hops (the cross-plate link basis names Fig 11 only) | PARTIAL (as Rung 1) | not applicable (where-used is not a scene question) |
| WU-2 | PASS, 2 hops (single use: Fig 13 item 4 only, across all 2,507 seed entries) | FAIL — not a plate-surface question | FAIL (as Rung 1) | not applicable |
| ID-1 | PASS, 1 hop — at SYSTEM level (the mappings' DVIDS depicts link) | FAIL in-mode; routes to the mapping layer | FAIL in-mode (as Rung 1) | FAIL in-mode; routes to the mapping layer |

## Fallback check (the plan's send-back test)

Every task in the battery completes on the Iteration 0.5
mappings alone. **No task sends the plan back to Iteration
0.5.** The mapping substrate stands as a legitimate resting
state for both subjects. One completion is qualified: ID-1
completes at system level only, because no part-level
photograph exists in the held media for either subject — the
evidences queue from Iteration 0.5 (32 of 32 smoke items)
already names that gap and its cure (the photo sweep); it is
a coverage gap, not a mapping-form failure.

## What the battery actually shows

1. **Locate is a one-hop task on every representation that
   carries the assembly, and a two-hop task on the mappings.**
   No rung above Rung 1 buys locate speed. Rung 3's node query
   ties Rung 1's row lookup; Rung 2's layers add nothing to
   locate.
2. **Where-used belongs to the mapping layer.** Plates answer
   their own figure completely and cross-figure questions
   partially at best (WU-1) or not at all (WU-2). Any mode set
   that dropped Rung 0 would lose where-used entirely.
3. **Identify-in-hand is unserved by every representation
   rung** on held media: it is a media-coverage property, not
   a representation property. It waits on the photo sweep
   (evidences coverage), exactly as Iteration 0.5's queue
   states.
4. **The HMMWV's free-tier 3D fails its only rung-specific
   task** (LOC-2 in-mode) and degrades to Rung 1. Its
   orientation value is real but is served as well by
   photography; it earns no place in the mode set at this
   tier.

## Cost line — Iteration 4

Actuals: ~0.5 agent-hours (battery construction, two
procedure corrections — a first-occurrence text probe on WU-1
replaced by the seed-based procedure, and the WU-1 plate cell
re-scored as PARTIAL once the link basis was read properly —
plus the photo retrieval). Spend: $0.
