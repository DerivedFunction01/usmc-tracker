# Form-Spec Proof — Verification Record

Form: NALCOMIS Contingency JCN Log (Figure 15-3, OV-21).
One spec (`jcn-log.form.json`), one fixture (`fixture.json`),
two backends: fillable PDF (`render_pdf.py`, Python stdlib,
hand-rolled AcroForm) and DOCX (`render_docx.js`, Node stdlib,
hand-rolled ZIP/OOXML, inline content controls). All proof code
is throwaway and labeled as such; nothing is in the repo build.
The DOCX was measured through LibreOffice's layout engine
(soffice convert-to-PDF, then the same image measurement as the
PDF). The corrections profile is therefore a LibreOffice-engine
profile; see the residual classes.

## Tolerance, stated and defended

- Per-element geometry (table top, header height, column
  dividers, text-line positions, cell ink placement): **1pt**.
  One point is 1/72in, below what the hand or eye resolves on a
  printed log sheet, and it is the granularity the spec's own
  layout intent is stated in.
- Per-field text extent: **1pt** (0.2 of a char advance at 8pt
  mono). A full char of drift would misalign a column of figures;
  a fifth of a char cannot.
- Row pitch: **0.15pt per row**, with the accumulated table
  bottom judged separately at **2pt over 41 rows** (0.4% of the
  table's height). The pitch is what the writing hand meets;
  the bottom is a derived sum and is priced as one.
- Pagination: exact. One page, both renditions, every iteration
  after iteration 0.

## Field-for-field verification

`verify_fields.py` parses the PDF's AcroForm /T//V pairs and
the DOCX's w:sdt tag/text pairs directly from the files and
checks them against the fixture and both render manifests:
**437 checks, 0 failures.** All 72 fillable fields (12 rows x
6 columns) carry identical data values in both files; rendered
texts are identical across renderers, including the capped
field (identical 35 glyphs) and the non-computable field
(rendered as its stated standing, NOT STATED, in both);
overflow events and the three warning lines are identical;
spec hash identical; omissions empty in both rendition
records. Detail: `field-verification.json`.

## The correction loop

Iteration 0 (DOCX, renderer defaults: no borders declared, no
fixed layout, no cell margins, auto row heights). Content
parity was already 100%, geometry was not measurable as a
table at all: no rules rendered, values wrapped inside cells,
the table occupied the top third of the page. A DOCX written
from the spec's content alone is a data document, not the form.

Iteration 1 (full layout intent, no measured corrections).
Table present, 1 page. Dividers already within +0.4pt (the two
mono faces are metrically identical, as the spec's typography
note states). Table top -19.8pt (flow layout accumulates less
height above the table than the spec's absolute baselines);
body pitch +0.18pt/row; cell ink tops +0.9 to +1.44pt. And a
defect in the reference: the long capped-warning line, drawn
unwrapped by the PDF renderer, overran the right margin
(506pt of text in a 461.6pt text width) while the DOCX wrapped
it onto a fourth line. The spec's warning format was shortened
in both renderers as a spec-level correction; the warning
content rule in the spec now states the fit requirement.

Iteration 2 (spacing corrections +5.4/+3.3/+11.1pt around the
title and period line; row heights -4 twips; cell text raised
1pt). Table top exact (0.0). Pitch overshot to -0.18pt/row;
warnings and caption still offset, the caption by -34.9pt (its
spacing correction had not yet been applied).

Iteration 3 (row heights and cell line heights corrected
together; warning gap 8pt; caption +27pt, folio +4pt; measured
at 300dpi). Also a spec correction from the original's own
evidence: OV-21's title ink centers at 308.0pt, the table's
center (308.4), not the page's (306); the PDF renderer had
page-centered it. The spec now names the center reference box
(content box) explicitly, and both renderers center over it.
Result: everything within tolerance except pitch -0.12pt/row,
table bottom -4.08 (accumulation), and the below-table block's
absolute position, which rides on the bottom.

Iteration 4 (pitch nudged +1 twip; warning gap mis-corrected
to 12pt on a misreading of iteration 3's offsets; caption
+19pt; per-field character scaling w=97% on the two scaled
fields). Header exact, pitch unchanged at -0.12 (the layout
engine quantizes row heights; +1 twip did not move it), bottom
-1.92. Offset analysis of the below-table block showed
iteration 3's warning offset from its anchor (the table
bottom) was already +0.24pt; the +4pt gap change was the error,
not the cure.

Iteration 5 = final (warning gap reverted to 8pt; the rest of
iteration 4 stands). Re-rendered from the final spec so every
hash coheres; field verification re-run, PASS.

## Residual drift at convergence (final, 300dpi)

| Class | Residual | Note |
| --- | --- | --- |
| Pagination | exact | 1 page both |
| Table top | 0.0pt | |
| Header height | 0.0pt | |
| Column dividers | max 0.48pt | first divider; others 0.24 (1px at 300dpi = 0.24) |
| Lines above table | max 0.48pt | positions and widths |
| Row pitch | -0.12pt/row | at the engine's quantization floor; +1 twip did not move it |
| Table bottom | -1.92pt | the pitch residual accumulated over 41 rows; 0.4% of table height |
| Below-table block | max 0.24pt from anchor | judged from the table bottom, its anchor; absolute position inherits the -1.92 |
| Cell ink width | max 0.96pt | the two scaled fields; integer-percent character scaling quantizes extent steps to ~1.25pt on a 26-char field, and ink width carries last-glyph edge noise of the same order |
| Cell ink left / top | max 0.24 / 0.48pt | |
| Signature blocks | n/a on this form | the JCN Log carries none; the class is covered by the census (attestation is a served act, the block is presentation) |
| Write-in space | exact by construction | rows 13-40 are blank ruled rows at the same measured pitch in both |

Two honest notes. (1) Under pdftoppm the PDF's fillable field
rectangles show a faint tint in rows 7-12 that the DOCX lacks;
that is viewer field-highlighting of live AcroForm fields, a
property of being fillable, not a layout difference, and print
behavior follows the viewer's field settings. (2) Glyph shapes
differ (Courier vs Liberation Mono as rendered by LibreOffice):
advances are identical, letterforms are cousins, not twins. At
the form's sizes the two pages are indistinguishable at
reading distance (`side-by-side.png`); under magnification the
letterforms, not the layout, are what differ.

## Files

- `jcn-log.form.json` — the spec (final; carries the measured
  DOCX capacities and the DOCX measured profile pointer).
- `fixture.json` — fixture data (labeled; not served data).
- `jcn-log.pdf`, `jcn-log.docx` — the converged renditions,
  with `.manifest.json` and `.rendition.json` beside each.
- `corrections-iter2..5.json` — the correction sets, in order.
- `measure-iter0..5.json`, `measure-final.json` — measurements.
- `jcn-log.iter0..3.docx` — the iteration renditions.
- `render_pdf.py`, `render_docx.js`, `measure.py`,
  `verify_fields.py` — throwaway proof code.
- `side-by-side.png` — the two final pages side by side.
