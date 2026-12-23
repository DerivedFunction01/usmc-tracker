# Iteration 0 — Input census: BAK-12 and HMMWV

Executed under SPATIAL-REPRESENTATION-PLAN.md, Iteration 0. Every
input a later iteration uses is named here with its grade. No input
enters a later iteration ungraded.

## BAK-12 (TO 35E8-2-5-4 / -3)

| # | Artifact | Held form | Grade (input grading table) | Supports |
|---|---|---|---|---|
| B1 | TO 35E8-2-5-4 PDF, complete, 184 pp., 3,373,540 bytes | Held: venue results tree (`eaf-to4-netinspect-20261219T055238Z/to4.pdf`), retrieved 2026-12-19 from the GovTribe file store via the in-page route | Manual IPB illustrations + MPL, held/public. The document carries Distribution Statement C and an export-control warning on its face; it stands in the register as the BAK-12 analogue source, graded proxy for the M31 | Rung 1 and Rung 2 for all 59 figures |
| B2 | TO -4 smoke pages rendered from B1 at 200 DPI: PDF p.38 (Figure 10, printed 2-26), PDF p.44 (Figure 13, printed 2-32) | Held: `spatial-smoke/assets/bak12-p-038.png`, `bak12b-p-044.png` | Same as B1. Render check: clean high-contrast line art; every stated callout numeral legible on both pages (Fig 10: 1–9; Fig 13: 1–7) | Iteration 1 plates; Iteration 2 tracing input |
| B3 | TO -4 full text extraction (281,968 chars) + `seed-bak12.csv` (2,507 entries) + `bak12-plate-coverage.csv` | Held: register resolution-work/pass2 | Manual MPL / parts text, held/public | Documents coverage; callout identity; containment |
| B4 | TO 35E8-2-5-3 seed extraction (197 entries, incl. Fig 9-1 with the TO set's only inline NSNs) | Held as extraction; the -3 PDF itself is NOT retained on disk | Manual MPL / parts text | Context only; not a smoke input (no smoke figure is drawn from -3) |
| B5 | Browser transcriptions of TO -4 Figures 7–14 | Held: pass2 `bak12-to4-figs7-11-browser.md`, `bak12-to4-figs12-14-browser.md` | Superseded working record; provenance only (three part numbers in it were corrected by B1's text) | Nothing downstream; retained as the retrieval record |
| B6 | Public photography of installed BAK-12 systems: DVIDS sets (MacDill AFB certification series, Dec 2024; JBER, Jun 2015; Yokota AB, Feb 2022) | Not held; public, cited by reference (DVIDS image IDs in the search record) | Online media photos: system-level depicts (installed barrier, cable, engine shelter, crew at work). No assembly internals; variant and configuration unverified per photo | Recognition references; census evidence. No smoke representation is built on them |
| B7 | OEM literature, Curtiss-Wright / ESCO arresting systems pages | Not held; public web | Documents (identity/specification evidence), per the extended taxonomy's listing class | Provenance context only. No models or CAD offered (plan research finding, stands) |
| B8 | 3D assets for BAK-12 | NONE found — no marketplace model, no community CAD (plan research finding; this pass found nothing new) | — | Iteration 3's BAK-12 leg is therefore the build route, as the plan expects |
| B9 | Gated-side inputs not yet existing, named as upgrade triggers | — | — | ETIMS copy of the TOs; physical sheave access for staged capture; OEM engineering CAD via procurement channels |

**Census answer to the plan's open question:** the TO -4 illustration
page images ARE held in usable form — the complete PDF (B1) is
retained, and the smoke pages render cleanly from it (B2). No
re-extraction is needed.

## HMMWV (TM 9-2320-280-24P)

| # | Artifact | Held form | Grade | Supports |
|---|---|---|---|---|
| H1 | TM 9-2320-280-24P-1, Figure 144 chunk PDF (2 pp.: illustration + MPL), Oshkosh Equipment manual library, per-figure public PDF (manual ID 3673) | Retrieved this pass (one-time public retrieval, owner precedent): `spatial-smoke/assets/hmmwv-fig144.pdf`; illustration rendered at 200 DPI as `hmmwv-fig144-p-1.png` | Manual RPSTL illustration + MPL, held/public, via a DEALER RENDITION: the page carries the dealer's watermark across the illustration and banner text on the page. Callout numerals all legible. The rendition defect is recorded here and rides the plate record in Iteration 1 | Iteration 1 plate; Iteration 2 tracing input (watermark is background-grey; the line art traces over it, see Iteration 2) |
| H1-CURE | Rendition defect on H1 / PLT-MT-F144 | CURED by the HMMWV media census harvest: the complete clean TM 9-2320-280-24P-1 is held (`hmmwv-census/harvest/TM-9-2320-280-24P-1.pdf`, no dealer watermark), and the plate re-anchors on the clean rendition under the same plate_id PLT-MT-F144 | Rendition grade: own (clean full-TM page). Page discrepancy recorded as observed: the mirror's page anchors cite the figure at PDF p. 531; in the harvested PDF the figure stands on p. 532 and p. 531 renders blank — anchors cite p. 532 | Supersedes H1 as the plate's rendition of record; H1 stands as the census record of the defect |
| H2 | Motor Transport sample register rows for PLT-MT-F144: 14 items, callouts 1–11 (variants at callouts 4, 5, 6), source-stated callouts, hotspots blank in the source | Held: tracker repo samples/motor-transport (read-only input) | Manual MPL / parts text | Documents coverage; the rows the plate serves |
| H3 | The full Figure 144 as printed carries 22 items; the sample register (H2) carries items 1–11 only. Items 12–22 are visible on H1's illustration (incl. kit-breakout boxes for items 7, 9-and-10, 18-and-19, 21, and sub-part markers *a–*d) | Observed on H1 | — | Iteration 1 anchors callouts 1–11 (the register's items). Callouts 12–22 have no register rows in the sample: they appear on the plate image with no row to select, and the anchoring record states this rather than inventing rows |
| H4 | hmmwv.ai Figure 144 page: a third-party TRACED plate of this figure with tap-a-number interaction | Not held; public web, cited by reference | Online media / linked media only (third-party rendition; not copied into the smoke) | Census evidence that a traced rendition of this figure exists in the wild; Iteration 2 produces the smoke's own trace from H1 rather than copying theirs |
| H5 | SECO Parts Fig. 144 page: drawing + full parts list with stock state | Not held; public web, cited by reference | External catalogue/listing page (documents class) | Cross-check of the MPL text only |
| H6 | Public photography of HMMWVs (DVIDS and general public sources, abundant) | Not held; cited as a class | Online media photos: system-level recognition | No smoke representation is built on them |
| H7 | Marketplace 3D assets: CGTrader HMMWV listings (M998 / M1165A1 / low-poly and high-poly Humvee classes), ~$10–$199, royalty-free licences barring redistribution of the file | Not held; priced from the plan's research | Existing 3D asset, expected grade **asset-visual** (provenance known, nothing dimensionally checked; segmentation keyed to animation) | Iteration 3 candidate — PURCHASE IS AN OWNER ACT and is NOT taken in this smoke (see Iteration 3 record) |
| H8 | Community CAD fallback: GrabCAD HMMWV models (incl. a 1/48-scale ambulance built for 3D printing; STEP/Parasolid community uploads) | Not held; free, account-gated download | Existing 3D asset, expected grade **asset-visual** with scale/provenance caveats (a 1/48 print model is not the vehicle; community CAD is reverse-engineered or scale work) | Iteration 3 free fallback route |
| H9 | Free no-account mesh route: low-poly community GLB mirrors (poly.pizza class) | To be tested in Iteration 3 | Existing 3D asset, expected grade **asset-visual** | Iteration 3 fallback if H8's account gate blocks |
| H10 | Gated-side inputs not yet existing, named as upgrade triggers | — | — | The unit's own HMMWV photography / photo sweep; GCSS-MC records (the sample's stated settler); a purchased, licensed technical asset |

## Acceptance check

Every later iteration's inputs are named above with a grade:
Iteration 1 ← B2, B3, H1, H2 · Iteration 2 ← B2, H1 · Iteration 3 ←
B2/B3 (BAK-12 build), H7/H8/H9 (HMMWV asset routes) · Iteration 4 ←
all iteration products. No subject lacks Rung 1 inputs (a
depicts-source with stated callouts): **no subject swap. Stop/fail
not triggered.**

## Cost line — Iteration 0

Bound: none set by the plan for this iteration. Actuals: ~0.4
agent-hours (single operator; census, retrieval of H1, render and
legibility checks of B2/H1). Spend: $0 (all retrievals public and
free; no asset purchased).
