# M31 asset and research census — 2026-12-19

Owner's direction (2026-12-19 23:37 EST): this side holds more M31
research data, from the deck work and the EAF work, than what stands
in the assets folder; sift it and intake what belongs. Purpose
(23:39 EST): the intake exists so the parallel side does not redo
research this side has already done. That test was applied to
research products as well as depictions.

Method: every media file (image, SVG, GLB) in the deck corpus
(`~/workspace/m31-svg/`), the EAF research folder, the tracker repo
and its worktrees was hashed (SHA-256) and classified by content
against the standing set (the 70 files the Drive sync carries for
M31 Assets). Media embedded in every Office document in the same
trees was extracted and hashed the same way. The per-file table is
`asset-census-candidates.csv` beside this record.

## Asset leg

Scanned: 924 loose media files and 270 media files embedded in the
deck-family PPTX files.

| Disposition | Count |
| --- | --- |
| Already held (byte-identical to a standing asset) | 184 loose + 30 embedded |
| New assets intaken | 48 |
| Alternate renditions intaken | 31 |
| Not an asset (recorded with reason) | 692 loose + embedded remainder |

### New assets intaken (48) — home: `m31-census-intake/`

Provenance and per-file depiction, grade, and hash stand in
`m31-census-intake/manifest.csv`.

- **Owner's deck-work photographs (6)** — `photos/`. The fuel tank
  feed and top views, the oil-drain area, the Deutz 2011 service
  plate, and the manual Figures 3–4 photograph, all supplied by the
  owner for the deck and standing until now only in the deck
  working tree; plus the Deutz manual Figure 3 image used on deck
  slide 10. These are the only standalone originals of the deck's
  machine photography: the shipped deck carries them only inside
  flattened slide renditions.
- **Annotated photo set (31)** — `annotated/`. The deck's annotated
  renditions (ring-and-leader callouts per the annotation
  standard): drum, manifold, control panel, quadrant, pillow block,
  worm gear, engine filters/valve/top, coolant, radiator, trailer
  and step-25/28 views. The only standalone form of these
  depictions outside the slides.
- **Current M31 schematics (2)** — `schematics/`. The top-view
  (plan, v4) and side-view (elevation, v5) authored schematics.
- **Commercial-equivalent reference depictions (6)** —
  `cots-reference/`. Deutz fuel filter, 2011 oil filter, oil
  filter, in-line fuel filter, fuel lift pump, Twin Disc PTO: the
  visual evidence base of the crosscheck register's verdicts.
- **Modeling outputs (3)** — `modeling/`. This side's local
  modeling iter-2 check products for BAK-12 Figures 10 and 13
  (authored SVGs and the reference-vs-model render).

### Alternate renditions intaken (31)

The 2026-12-07 full-resolution deck backup's slides, extracted as
2560×1440 PNGs into `m31-deck-photos/fullres/`: alternate renditions
of the deck slide renditions, higher resolution, earlier deck
state. Slides 7–9, 11, 24, 28 were revised after the backup and are
superseded there; the rest are the highest-resolution renditions
held and the best crop source for the machine photographs.

### Not an asset — classes and reasons

- **Deck production working files (~250)** — `m31-svg/deck-work/`
  entire: pre-surgery slide states (`orig/`, `new/`), page renders
  (`render/`, `render2/`), unpacked PPTX trees (`outzip/`, `work/`,
  `platework/`), rivet-alignment scratch (`rivet/`), fuel-slide
  production crops and zooms (`fuelwork/`), layout crops and
  verification captures at its root. Their depictions stand in the
  shipped deck, the deck-photos intake, or the intaken originals.
- **Superseded embedded slide versions (5 distinct files)** — the
  `deck-before-*.pptx` backups' unique media (earlier slides 7, 9,
  11, 24, 28): superseded by the shipped deck; not intaken.
- **Webapp-loop captures (254)** and **storyboard captures (206)** —
  application screenshots, not equipment depictions.
- **Tracker asset store (20)** — `var/assets/` files are registered
  tracker assets (AST-*) depicting the DCP kit and the General
  Maintenance Toolkit, extracted from that programme's source
  documents and already held in the tracker's own store. Not
  M31-family; no action.
- **HMMWV-only smoke-test material (8)** — Figure 144 plates,
  traces, census harvest, and the community GLB. The asset set's
  standing rule excludes HMMWV-only files.
- **Commercial consumables (6)** — antifreeze, oil drum, engine
  oil, funnel, Royco 782, tire gauge product images: no M31-family
  equipment depicted.
- **Superseded schematic versions (4)** and one unnamed scratch
  crop: version history stays in `m31-svg/`; the current versions
  were intaken. (Two of the seven SVG files are byte-duplicates of
  the current versions under version names.)

### Known not held — the reverse leg

62 raw photographs stand on the Drive side of M31 Assets only (16
from 2026-12-07, 46 from 2026-12-19) and are not held locally. The
sync's no-download discipline stands until the owner rules the
download leg; this census records the gap by count, by design.

### Fourth-instance check

Media embedded in other programme documents was the proven gap
class twice tonight, so every Office document in the sifted trees
was opened. Result: no new instance. The only embedded-media
documents are the deck family (counted above) and the SE
programme's source documents, whose media already stand registered
in the tracker asset store.

Supplementary check (same night, after the workspace-wide document
scan completed): the owner's supplied source documents in
`~/workspace/user/files/` stand outside the sifted trees and were
checked separately. The DCP Inventory Sheet's 4 media and the
General Maintenance Toolkit's 16 media are all already in the
tracker asset store; the Grey Banding Tools Container, Grey Shelf
Table Inventory Count, Toolbox Inventory Sheet, Supply, F-95
inventory, and HAZMAT tracker documents embed no media at all. The
remaining documents there are other programmes' files (the MWSS
drill calendar's two small graphics; the NAVOSH flight deck's SVG
artwork, which lives in its own programme home). No unheld M31/EAF
depiction was found.

## Research-products leg

Test: settled, reusable, and costly to redo — a modeler or
researcher starting from Drive would otherwise re-derive it.

### Already in Drive

- **Corpus leg (16 files)** — the governing contracts and plans,
  including the plate contract (PLATE-CONTRACT.md) and the spatial
  doctrine (SPATIAL-REPRESENTATION.md).
- **M31 modeling plan, reconciled §11** — `M31-MODELING-PLAN.md`,
  EAF & M31 root.
- **Smoke-test verdicts** — SMOKE-TEST-REPORT.md and the iteration
  records, M31 Assets via the asset leg.
- **BAK-12 seed and figure work** — seed-bak12.csv,
  bak12-plate-coverage.csv, matches-bak12.csv, the figs 7–11 and
  12–14 browser notes, and the TO 35E8-2-5-4 full text, M31 Assets
  via the asset leg; likewise resolutions-lane1.csv and
  lane1-m31-grey-hardware.csv.
- **The corrected Card 3 record, shipped form** — the M31 182-Day
  Maintenance deck itself, EAF & M31 root: the corrected step texts
  stand in the deck as shipped.

### Local-only, added to the corpus leg in this pass (15)

Each is named in CORPUS-INDEX.md with the redo it forecloses.

- RESOLUTION-PASS-1.md, RESOLUTION-PASS-2.md, RESOLUTION-PASS-3.md
  — the resolution passes' verdicts and method.
- register-README.md, register-items.csv, register-locations.csv,
  register-brands.csv, register-shortfalls.csv — the register and
  its standings: 1,727 rows, the 233-row nomenclature queue, the
  463-node location tree with the 680-item location queue, the 50
  shortfalls.
- resolutions-lane2.csv, resolutions-lane3.csv,
  resolutions-lane4.csv, pass3-verdicts.csv — the remaining settled
  per-lane identifications (lane 1 already rode the asset leg).
- MANUALS-REGISTER.md and UNIT-LIST-TRANSCRIPTION.md — the unit's
  required-publications register (34 files, public-availability
  verdicts) and the transcription it stands on.
- M31-CROSSCHECK-REGISTER.md — the M31 crosscheck verdicts against
  commercial and analogue published data.

### Not carried — with reasons

- The corrected Card 3 record as a standalone text: no standalone
  source document exists; the corrections stand in the memory topic
  file and the shipped deck. Extracting a standing step-text record
  from the shipped deck is an authoring act, named here as the
  closing act if the owner wants it carried.
- Pre-pass register snapshots (items-pre-pass1/2/3.csv) and
  ambiguous-list.txt: superseded working state; the passes and the
  register carry their outcomes.
- Drafts and superseded research documents: EXPLORATION-PROTOCOL-
  DRAFT, EXPLORATION-SEEDS-2, SPATIAL-REPRESENTATION-PLAN,
  STATIC-DEPLOYMENT-PLAN-SUMMARY, DESIGN-PLAN and the exploration
  analyses (superseded by the repo documents riding the corpus),
  RESEARCH-PLAN and the lane-*.md working reports (their settled
  outputs are the register and the passes), BROWSER-STORAGE-
  RESEARCH and the inspiration research (inputs to settled
  documents), eaf-manuals-research/RESEARCH-PLAN.md (the plan, not
  the product), work-namp/ and source-samples/ (working material).

## Sync verification

The sync ran clean (no errors) after the set extensions. Read-back
of the Drive folders after the run:

- M31 Assets: 82 files added this pass, present by name (the 48
  census-intake files with their README and manifest, the 31
  full-resolution alternates and their README). Every upload was
  verified by the sync against the Drive record (size, and MD5
  where returned).
- Corpus: 31 files, the 16 governing documents plus the 15
  research products added in this pass, all present by name;
  INDEX.md re-uploaded with the research-products section.
