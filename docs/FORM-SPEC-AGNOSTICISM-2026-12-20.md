# Form-Spec Agnosticism — Census, Spec Form, and Proof

Owner commission 2026-12-20: what in the forms/output layer
can be made renderer-agnostic through declarative specs, so
the export does not care whether it is an autofill PDF, plain
text, or a Word doc generated with stdlib JS. Proof and
verification record: `form-spec-proof/` in this directory.

## Findings

1. **The owner's question, answered with evidence: yes, a
   Word doc can be made to look exactly like the PDF version,
   for this form class, and "exactly" is a measured claim, not
   a hope.** From one spec and one fixture, the fillable PDF
   and the stdlib-JS DOCX converge, after a five-iteration
   render–measure–correct loop, to: identical data in all 72
   fillable fields and identical rendered text in every field
   (437 verification checks, 0 failures); table top and header
   exact; column dividers within 0.48pt; per-field text extents
   within 0.96pt; one page each. The residuals are two named
   classes, neither silent: row pitch at the DOCX layout
   engine's quantization floor (-0.12pt/row, accumulating to
   -1.92pt at the table's bottom over 41 rows), and character-
   scaling steps quantized to integer percents (~1.25pt of
   extent per step on a 26-char field). Convergence was not
   free: iteration 0 (content only, renderer defaults) was not
   measurably a table at all, and the loop also caught two
   defects in the reference side (a warning line that overran
   the PDF's margin; a title centered on the wrong reference
   box). Drift is measurable and correctable, as the owner
   directed; what it costs is a measured correction profile
   per form, per DOCX engine, versioned with the spec.
2. **Of the 16 form/output artifact families the programme
   carries or has priced, 10 are spec-agnostic whole, 5 are
   spec-agnostic with a named exception, and 1 is
   facsimile-bound whole.** The exceptions are almost never
   about content. Content — fields, bindings, rules, order —
   is declarative in every case. What resists is a short,
   enumerable list: a published-layout obligation (the
   artifact must *be* the government form), controlled stock
   and physical color, multi-part copy mechanics, preprinted
   serial numbering on stock, and silhouette geometry that is
   artwork rather than fields. Attestation never resists,
   because it was never a form property: a signature block is
   presentation (line, role, assertion); the attestation is a
   served act in the SF2-precedent author-and-date form, and
   the spec carries the block only.
3. **The repo already works this way in embryo.** The print
   flavor's discipline (a field no derive function serves is
   dropped, never invented; a served blank stays blank, never
   zero; handwriting structure styled distinctly from served
   data; dropped fields recorded in BACKEND-GAPS.md) is the
   renderer contract below, stated in code for one renderer.
   The workbook packet contract in IO-12 (locked columns,
   fixed-vocabulary status, colour never read as data) is a
   declarative spec that already exists. Adoption is
   extraction and generalization, not a new discipline.
4. **Handwriting affordances and machine-readability marks
   do not resist the spec.** Box height, write-in width, ruled
   spacing are presentation intents stated in points. A QR or
   barcode is an encoded-value binding kind — payload binding,
   module size, quiet zone — and the symbol itself is renderer
   machinery, like a font. OCR zones are reserved-region
   intents; their coordinates belong to the facsimile overlay
   only when a scanner template must match them.

## Part 1 — The agnostic census

Class A: spec-agnostic whole. Class B: spec-agnostic with a
named exception (the exception part is named; the rest is
spec). Class C: facsimile-bound whole.

| # | Artifact | Class | Basis / exception |
| --- | --- | --- | --- |
| 1 | Work order sheet (Fig 15-1, OV-03) | B | Content fully spec-able (~40 coded fields, material table, signature blocks, all in OV-04's field list). Exception: the published layout, when the sheet must stand as the form — carried by the facsimile overlay, not the spec. |
| 2 | VIDS/MAF sheet (Fig 15-2, OV-20) | B | As #1, plus a second exception no renderer cures: the 5-part NCR copy set. A rendition prints one sheet; the copy separation is stock mechanics (NH-06). |
| 3 | Period register / Contingency JCN Log (Fig 15-3 / 16-3, OV-21/22) | B | The proof form: content and geometry proven spec-agnostic. Exception: the published layout when it must stand as the figure's form (overlay). |
| 4 | Materiel document, DD 1348-1A (OV-19) | B | Block content and the MILSTRIP document-number composition are declarative rules. Exception: the official form's own block layout and, for autofill, the official PDF's field geometry — the overlay is measured from the official form, because supply-channel acceptance is of the form, not of a rendition. |
| 5 | Condition tags (DD 1574/1577 family, NH-05) | C | Controlled, unpublished, and the color discipline is physical stock. A generated tag is an adaptation, a different artifact (D-2's own terms); no spec makes a rendition *be* the tag. The adaptation is spec-able, but it is a designed form, not this one. |
| 6 | Count packet (IO-23) | A | Designed, no original to reproduce. Its apparatus (wide count boxes, three-state marks, blank counter/date fields, superseded-packet flagging) is field definitions and presentation intents throughout. |
| 7 | Label grid (IO-24) | A | Fields plus the encoded-value binding kind (QR payload = the item's served identifier; label stock size as physical intent). |
| 8 | Shadow board (IO-24) | B | Board layout, container identity, and unreturned state are spec-able. Exception: tool silhouette outlines are vector artwork, carried in the spec as opaque path data bound per item, not derived from field definitions. Where no silhouette is served, the board renders the item's bay and label, and the omission is stated. |
| 9 | Inspector packet (IO-25) | A | A compilation of served facts (pack identity and hash, counts, closed sessions, lineage standing). The FSMAO/CGRI shape is a form Gemini used, not a government form; nothing obliges its layout. |
| 10 | Exception report + closing accounting (IO-26) | A | Computed lists and an all-category accounting; its two signature blocks are presentation, the closing act itself is D-5's served act. |
| 11 | Import error file (IO-27) | A | A row-shaped data file; the spec is its row schema and rejection vocabulary. Layout is a serialization choice. |
| 12 | Records-only scoped export (IO-28) | A | Records and a manifest; already a data contract in embryo. |
| 13 | Readiness report suite (IO-29) | A | Derivations plus chart kinds (Pareto, pivot, heat-map, horizon) as presentation intent. Chart geometry is not contractual; the data and the kind are. In-app renderer only; no facsimile question arises. |
| 14 | Turnover snapshot + since-last diff (IO-10) | A | A served record rendered as a document; its signing is IO-07's served act class, the snapshot's blocks are presentation. |
| 15 | Exports family: records pack, workbook export, CLI JSON | A | Serialization specs with manifests; the workbook already carries the IO-12 packet contract. Adoption is naming them under the one contract (completeness, provenance), not redesign. |
| 16 | Existing print flavor forms (TCP shortage list, count sheet, issue/return) | A | Specs in code today, one renderer (HTML print). Adoption is extraction into spec files; the flavor becomes a renderer and keeps its BACKEND-GAPS discipline as the contract's omission record. |

Not counted: the NAVFLIR (OPNAV 3710/4, OV-25/NH-07) is
facsimile-bound in the strong sense — preprinted-number NCR
stock, "no substitute forms are authorized" — and the plan
generates no artifact for it, so it stands outside the census
as a named exclusion.

**What resists, as a taxonomy** (each class with its cure or
its refusal): published-layout obligation → the facsimile
overlay (Part 2); controlled stock / physical color → no
cure, the artifact is not generatable as the form (class C);
copy-set mechanics → no cure, a rendition is one sheet;
preprinted serials on stock → no cure, the number is minted
by the stock; silhouette artwork → carried as bound path
data, an exception inside a spec-able artifact. Everything
else the census examined — signature blocks, handwriting
space, barcodes and QR, OCR zones — is presentation intent or
a binding kind, and is in the spec.

## Part 2 — The spec form and the renderer contract

**The spec is data, not code.** One JSON file per form,
`*.form.json`, schema `form-spec/1`, in the repo's idiom
(the packs, manifests, and the storyboard registry are JSON;
the drive sync and corpus tooling already read this shape).
Home: `flavors/forms/specs/` in the tracker repo, beside the
renderers in `flavors/forms/` — the print flavor's successor
home, so the existing flavor's forms migrate by extraction
into the same directory that renders them.

A spec carries:

- **Identity and provenance.** Form id, semver, and, where a
  government original exists, the source original's evidence
  ID and SHA-256 (as the proof spec carries OV-21's). The
  spec is versioned with the form it describes: a field-set
  change bumps the version and re-opens the facsimile census
  for that form; a rendition records the spec id, version,
  and hash it was rendered from.
- **Elements in sequence.** Literals; field groups with
  binding templates; tables (columns as field definitions,
  row source or write-in row count, row heights as write-in
  intent); signature blocks (role, assertion, line);
  warning blocks (below). Grouping and order are the spec's;
  layout intent is stated at the level of sequence, emphasis,
  and physical size in points — and every alignment names
  its reference box (a proof finding: "centered" without a
  named box is ambiguous, and the original's own title
  centers on the table, not the page).
- **Fields.** Identity, kind (text, code, quantity, date,
  standing, encoded-value, signature, write-in), source
  binding (a served path, a literal, a named computed rule
  such as the MILSTRIP document-number composition, or a
  non-computable binding with its stated standing), format
  and validation rules (charset, length, fixed vocabulary,
  the YDDD Julian form), and the measured capacity
  attributes below.
- **Measured capacity and overflow (owner direction
  2026-12-20 10:23 EST).** Every field carries a measured
  capacity per renderer class — the characters it holds at
  its declared font and size in that renderer, established by
  measurement, never estimated — an overflow behavior
  (scale-to-fit within a stated floor; cap with a stated
  truncation standing; or warn), and the warning form. Any
  overflow event of any class puts a warning line on the
  document's face (field, behavior, lengths), in a format
  itself checked to fit the text width; a capped value's
  full text stands in the rendition record. Silent overflow,
  reflow into another cell, and clipping are contract
  violations in every class. Cap counts are spec arithmetic
  (derived from the measured capacity and the floor by the
  declared rule), identical across renderers, so a capped
  field renders the same glyphs everywhere — proven: the
  capped field renders the identical 35 glyphs in both
  backends, extent delta 0.0pt.
- **Presentation intent for the physical classes.**
  Write-in heights and widths in points; label stock size;
  encoded-value module size and quiet zone; reserved OCR
  regions. Intent is binding on renderers within the
  tolerance the profile states.

**The renderer contract.** A renderer over a spec must
guarantee:

1. **Completeness or stated omission.** Every element is
   rendered, or its omission is stated — on the rendition's
   face for agnostic renditions, in the rendition record for
   facsimile renditions (the paper stays the form; the record
   carries the omission).
2. **Served-only bindings.** A binding resolves from served
   data or it does not resolve; nothing is invented,
   carried, or placeholder-filled. (The print flavor's
   standing rule, generalized.)
3. **Non-computable stands as its standing.** Never zero,
   never blank-by-default: the stated standing text, in
   place, in every renderer.
4. **Provenance on every rendition.** Spec id, version, and
   hash; renderer and engine; the measured profile id where
   one is claimed; the data as-of. On the face where the
   form allows a footer; in the rendition record always.
5. **Fillability parity.** Fields fillable in one
   interactive renderer are fillable, under the same field
   names, in every renderer that supports fields, so a value
   entered in the DOCX is the value the PDF carries.
6. **Overflow discipline.** Only the declared behavior, the
   mandatory warning, the full value preserved in the record.
7. **The measurement obligation.** A renderer claiming
   facsimile grade for a form carries that form's measured
   profile — capacities and corrections established by the
   render–measure–correct loop, with its tolerances stated —
   and applies the declared overflow behavior from measured
   capacities. A rendition that cannot honor a field's
   capacity carries the warning rather than degrading
   silently. A renderer without a measured profile for a
   form produces a data-grade rendition and does not claim
   the form's face.

**The facsimile is one renderer with a stricter contract,
not a separate form definition.** The unification holds. The
spec is the single content definition for every form in
class A and B. The facsimile renderer reads the same spec
plus one additional data file, the **facsimile overlay**:
the published geometry (absolute positions, the official
PDF's own field rectangles for autofill), measured from the
held original and versioned with the original's edition.
Its stricter contract adds: geometry within the profile's
tolerance of the original; no added elements (agnostic-only
elements, such as the proof spec's period line, are omitted,
with the omission in the rendition record, never on the
paper); no omissions beyond those. Nothing in the census
required a second content definition: the forms that resist
(class C, the NCR copy set, preprinted stock) resist
*rendering*, not *description* — the tag family's field set
is publicly described and spec-able; what cannot be produced
is the controlled artifact itself.

## Part 3 — The proof, and the verdict

The Contingency JCN Log (OV-21) as a spec; fixture data with
six filled rows, one non-computable binding, and both
overflow paths exercised (two scaled fields, one capped);
fillable PDF and DOCX (stdlib JS) backends; field-for-field
verification (437 checks, PASS) and the five-iteration
correction loop, both recorded in `form-spec-proof/`
(`VERIFICATION.md`, `field-verification.json`,
`measure-*.json`, `side-by-side.png`).

The verdict, in the evidence-supported form: **for the
ruled-table form class this programme's paper actually is,
DOCX converges to measured facsimile of the PDF under the
correction loop** — per-element geometry within 1pt, text
extents within 0.96pt, rendered text identical — **with two
residual drift classes that are named, bounded, and
structural, not accidental**: (i) row-pitch quantization in
the DOCX layout engine (-0.12pt/row here, accumulating to
-1.92pt at a 41-row table's bottom; positions below the table
are exact from their anchor, the table bottom, within
0.24pt); (ii) character-scaling granularity (integer-percent
steps; residual extent error up to ~0.6pt on a full field).
The contract consequence is drawn into Part 2 as clause 7:
facsimile grade is a property of a renderer **plus a
measured profile for that form**, not of a file format. PDF
remains the reference renderer for the grade because its
geometry is absolute by construction; DOCX carries the grade
where its profile stands, and an editable data-grade
rendition where none does — with the grade stated on the
rendition record's face, so no DOCX ever silently claims a
face it has not measured.

## Priced landing — what changes form if this is adopted

Prices are in the fold backlog's standing form (one
fold-level act, verified once on the folded build or the
produced document), with deltas stated against the act's
current price.

| Act | Change of form | Cost delta |
| --- | --- | --- |
| D-2 (period packet) | Generation becomes spec + renderers. The four reproduced forms get specs (content, one-time) and facsimile overlays measured from the held originals; the designed forms get specs only. D-2's field-for-field census verification moves from per-artifact checking to: spec-vs-original census once per form, plus the measured profile per form for the facsimile-grade renderer. | The renderer build is paid once here and shared by every act below (it replaces, not adds to, D-2's per-form generation code). Added per reproduced form: one overlay measurement and one profile loop (the proof's loop ran five iterations on the simplest form in the packet; price the WO sheet's loop higher, it carries ~40 fields and signature blocks). Designed forms: no profile cost. |
| IO-23 (count packet) | Becomes a spec over the shared renderers; its handwriting apparatus is presentation intent. As the physical precondition of IO-01/IO-13 it also becomes the OCR-zone carrier (reserved regions in its spec). | Drops in kind: no output code of its own. One spec authoring. |
| IO-24 (label grid, shadow board) | Specs with the encoded-value binding kind; the board's spec carries silhouette path data as a bound exception. | One spec each; the QR encoder is renderer machinery, paid once with the renderers. |
| IO-25 (inspector packet) | A spec; any renderer produces it, plain text included, which suits an inspector's hand and a CLI-only environment equally. | One spec; no profile (no facsimile obligation). |
| IO-26 (exception report, closing accounting) | A spec; signature blocks as presentation, the closing attestation stays D-5's served act. | One spec. |
| IO-27 / IO-28 (error file, scoped export) | Named as specs under the contract (row schema, completeness, provenance). | Near zero: the artifacts exist; adoption is the contract clauses, chiefly provenance and stated omission. |
| IO-29 (readiness suite) | Report specs (derivations + chart kinds) for the in-app renderer. | One spec per surface; no cross-renderer question. |
| IO-10 (turnover snapshot) | A spec for the snapshot document over the shared renderers. | One spec. |
| Print flavor (existing) | Its three forms are extracted to spec files; the flavor becomes the HTML-print renderer; BACKEND-GAPS.md's dropped-field record becomes the contract's omission record, same discipline, new home. | Extraction, not redesign: the field sets and drop decisions already exist in code. |

Adoption does not change any act's served-layer ground:
specs bind to served data only, and every SF gating named in
the backlog and the downtime plan stands exactly as priced
there (D-2's SF5/SF2 bounds included — a spec makes the
materiel document's form generatable in every renderer; its
posting leg still waits on SF2).

## The decision the evidence does not settle

**The measured profile's engine scope.** The proof's profile
was measured through LibreOffice's layout engine, the only
DOCX engine on this machine. Its quantization behavior
(1/100mm internal rounding, integer-percent character
scaling) is that engine's. Microsoft Word's engine may
quantize differently, and Google Docs' differently again.
The evidence establishes that the loop converges for one
engine and that the profile is engine-shaped data; it does
not establish whether one profile serves all engines within
tolerance, or each engine needs its own pass. The spec form
therefore carries profiles per engine (renderer + engine +
profile id, clause 4), and the open decision for the
programme is which engines get profiles — a decision that
one measured pass through Word's own engine would settle,
and that no amount of LibreOffice evidence settles from
here.
