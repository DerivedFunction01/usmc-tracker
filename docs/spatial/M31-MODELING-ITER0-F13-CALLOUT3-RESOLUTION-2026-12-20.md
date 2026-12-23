# F13 Callout 3 — Part-Number Discrepancy Resolution

Resolved 2026-12-19, this side (modeling plan thread).

## Question
Fig. 13 callout 3, SEAL: plates.json and the seed read
21086-2315 (NSN 5330-01-484-9825); the browser extraction notes
(bak12-to4-figs12-14-browser.md) read 21066-2315
(NSN 5330-01-484-9826).

## Evidence
- Complete-PDF text layer (bak12-to4-full-text.txt, the 184-page
  TO 35E8-2-5-4): Fig. 13 MPL item 3 reads "21086-2315 73680
  SEAL (NSN 5330-01-484-9825 no substitute NSN permitted)",
  qty 2, PAOZZ.
- Corroboration in the same text layer: Fig. 47 item 3 carries
  the identical part number, CAGE, and NSN; the index entry
  reads "21086-2315 13-3".
- The seed record for this entry states its source hierarchy
  explicitly: extracted from the complete PDF text, superseding
  the GovTribe viewer transcription for this figure.
- The browser notes differ from the text layer in three digits
  at once (part number 21066, CAGE 73660 vs 73680, NSN ...9826)
  and in a fourth nearby (Fig. 13 item 7 CAGE 69852 vs the text
  layer's 69892) — a small-screenshot misread pattern; that file
  flags its own uncertain readings.

## Verdict
plates.json and the seed are correct: **21086-2315, CAGE 73680,
NSN 5330-01-484-9825**. The wrong source was the browser
transcription; it has been corrected in place with the original
reading preserved as a correction note (including the item 7
CAGE flag). The iter-2 SVG/metadata, which preserved both
strings pending reconciliation, now stand reconciled to the
verdict above; no artifact change is required, as both carried
the correct string as primary.

## Phase 2 partial verification (same pass)
- Iter-2 bundle size: 19 artifacts, 3,542,819 bytes
  (3.38 MiB) against the 10 MiB cap — PASS.
- Constraint scan 12/12: not run from this side — the scanner
  script is held in the Drive constraints pack, not in the
  local tracker repo or research workspace. Open.
- G-T17 bidirectional wiring: not yet performed; the iter-2
  SVGs carry the data-item-id / data-callout attributes the
  wiring consumes. Open.
