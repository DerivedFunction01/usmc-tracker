# Package Design Gap — Diagnosis and Cure

Owner test: the handoff zip, given to an isolated agent (Gemini,
locally), produced a poorly designed, simplistic UI. Diagnosis was
made as a cold reader, from the package text exactly as that agent
received it, before anything was cured. Every expected gap was
confirmed from the text; none was refuted. One gap was found
beyond the expected list (Gap 6).

## Diagnosis

### Gap 1 — Personas exist as finished prose; there is no way to make one

Confirmed. `PERSONAS.md` opens: "Personas are derived from the
roles the governing documents name and the work the held sheets
show, not invented users. Each persona carries the evidence it
rests on." It then presents nine finished personas in a five-field
form (Evidence / Work / Surfaces / Design pressure, plus one
persona-specific field). Nothing in the package states how those
fields were derived, in what order, from what, or how a tenth
persona would be built or an existing one audited. SKILLS.md
skill 2 governs *use* only: "Start a view from the persona's work
statement in `PERSONAS.md`, not from the data that happens to be
available." A cold agent whose design needs a persona the set does
not carry has no method, no template, and no worked construction —
so it either forces the design onto the nearest finished persona
or invents a user, the two failure modes the set itself was built
against.

### Gap 2 — No design language: the brief names views and constraints, never composition

Confirmed, by exhaustive term check. Across `FRONTEND-BRIEF.md`,
`SKILLS.md`, `DATA-MODEL.md`, and `PLATE-CONTRACT.md`, the words
typography, font, density, hierarchy, grid, exemplar, template,
critic, and rubric occur zero times; "layout" occurs twice, once
as the package README's file layout and once in a prohibition
("no behavior, field, or layout that only works as one flavor's
artifact"). The brief's fourteen-view table names views and
personas; its constraints are all prohibitions and traceability
rules (backend-served only, offline, macro-free). Nothing tells a
designer how a view is composed: what leads, what follows, how
dense, from which components, in which states. A cold agent
supplied with rules about what not to do and a database schema
does the only thing left to it: it renders the schema. The
package's own web flavor shows the attractor — `flavors/web/
server.py` builds every view from one generic table helper
(`"<table><thead>…`). The simplistic UI the owner got is the
package's predictable output, not the testing agent's failure.

### Gap 3 — No exemplar

Confirmed. The brief's deliverables demand "a design record per
view" but the package contains no design record for any view —
not one view designed on paper to a standard (layout, hierarchy,
element-by-element served data and persona justification, states)
that a cold agent could calibrate its own records against. The
web flavor's code is an implementation, not an exemplar: it
carries no justifications, and its uniform table rendering
actively calibrates toward Gap 2's failure.

### Gap 4 — No critic rubric

Confirmed. The brief's acceptance shape checks traceability
(serving audit), coverage, and the cold rebuild, but nothing
reviews a mock as a rendered surface against named design
criteria. There is no rendered-review step, no failure taxonomy,
no pass/fail form. "Generic table with a title" is not a named
failure anywhere in the package, so nothing in the package can
reject it.

### Gap 5 — No statement of how the generic and the specific relate

Confirmed. The brief's acceptance rule 1 asserts an outcome ("the
machinery is MOS-agnostic, and the frontend must be too") but no
document states the layering rule behind it: which package
contents are method (domain-free, carry over) and which are
instances (this domain's worked examples, replaced — not edited —
in a new domain), or how a new domain proves itself. A cold agent
cannot tell whether the EAF personas are a template to imitate, a
form to fill, or content to reuse, and the Motor Transport
population's role as the method's transfer proof is nowhere
stated for the design layer (it is stated, in the research
record, for the backend only).

### Gap 6 — Found in diagnosis: the plate photo assets carried the package's weight

The zip was 32,645,348 bytes; 32,155,550 bytes of its
uncompressed content was `flavors/plates/assets/` — raw
full-resolution extractions from the photo-embedded source
documents, including exact duplicates: all 20 stored files were
10 unique photographs, each embedded and stored twice (identical
pairs at 4,768,239 / 4,316,056 / 3,660,004 bytes and seven more).
Folded into this cure on the owner's direction.

## Cure

All cures land in the repo `docs/` and fold into the package
through the builder's doc list, under the package-precedent rule
(package copies operative; no dates or changelogs in the docs).
Commits are local only: `acf1f6b` (design cure), `eed4256` (asset
cure). Drive copy not touched.

**For Gap 1 — `docs/PERSONA-CONSTRUCTION.md`.** The method in
five steps (role from a governing source; evidence base; work at
the surface; what the persona must never be made to do; design
pressure in falsifiable form), each step with the failure its
omission produces; the fill-in template matching the set's form;
anti-personas as constructed objects; two-way coverage. One fully
worked example: Persona 2, the Tool Room Custodian, constructed
end to end — 10.12.3.4/10.12.3.5 as the governing source; the
Toolbox sheet's etched-number collisions (0726 ×4, 0741 ×3, five
more ×2; the sheet's own duplicate flags) as the failure record;
the view decisions the persona forces (container-first grouping,
shortage list as standing screen with the requisition number as a
first-class field, layered identity at intake); and a refusal the
persona causes (a "quick add" keying identity on the etched
number is refused, on the persona's own evidence). A second,
shorter construction — the Motor Transport Dispatcher, from the
sample population's own sources — proves the method transfers and
states its own thinness honestly (zero-shortfall evidence supports
one persona well, not a copied set). SKILLS.md skill 2 gains the
procedure step: a needed persona is constructed by this method,
never designed against unconstructed.

**For Gap 2 — `docs/DESIGN-LANGUAGE.md`.** Composition rules
stated as decisions with reasons: the derivation order (persona's
act → decision → served data → component); a three-level
hierarchy (action-demanding state, its items, the register behind
selection) with the count-alone dashboard tile refused by name;
density priced per view type (sparse decision views, dense
working lists, one-transaction entry, complete reference views);
a five-component vocabulary (register table, location index,
plate view, exception list, readiness board) with a sixth
requiring justification in the design record; identity and
provenance display composed under skill 5; the five states
(populated, empty, non-computable, unresolved, blocked) each with
its composed form; spatial and plate interaction rules; type
discipline for the dependency-light surfaces. The closing section
names the refusals (register table with a title, counts dashboard,
schema-mirroring form) and points at the rubric where they are
enforced. The brief now names this document, the exemplar, and
the rubric in its reading order and writes its deliverables
against them.

**For Gap 3 — `docs/EXEMPLAR-EXCEPTION-VIEW.md`.** The Section
Chief exception view (the brief's specially weighted view for the
deciding persona) designed completely: the persona's act and the
designed absence of any entry control; the four state groups in
decision order with the reason for the order (blocked, short,
overdue, unresolved); every element with its serving derivation
(`readiness.event_readiness`, `shortfall.compute_shortfalls`,
`shortfall.noncomputable_populations`, `requisitions.
pipeline_summary`, `dues.due_items`, the two queue summaries) and
its persona justification, including the one deliberate
counts-only exception (Unresolved) fenced so it cannot
generalize; the F-95 population appearing as a non-computable
notice, not rows and not zero; all states on both populations
(EAF populated/empty mix; Motor Transport honestly quiet); the
tool-room conflict rendered as parallel records at the decision;
and two candidate elements designed and cut with their backend
gap filings (a changed-since group; a readiness percentage,
refused additionally because it would arithmetically render
non-computable members as zero). The record closes with the
completeness test other design records are calibrated against.

**For Gap 4 — `docs/CRITIC-RUBRIC.md`.** Review by a non-author,
on the rendered mock, both populations, before the mock is shown.
Ten pass/fail criteria (persona coverage, hierarchy, served data
only, no filler, states as themselves, identity and provenance,
location and plate integrity, the generic-table default checked
last and independently, both populations, exemplar parity), with
the named failure classes the owner directed — **generic-table
default, invented field, prose filler, unserved control, density
collapse** — plus state substitution, each defined by the test
that detects it (for filler, the mechanical test: a text whose
removal loses no surface fact was filler). Verdict form recorded
with the design work, never inside the mock. SKILLS.md skill 6
now points at the rubric as its verification instrument.

**For Gap 5 — SKILLS.md skill 7, "Method and instance."** The
layering rule stated explicitly: method is domain-free and
travels (derivations, identity scheme, construction method,
design language, plate contract form, the skills); instances are
this domain's worked examples (personas, exemplar, plate records,
both sample populations) and are **replaced, not edited**, in a
new domain; a new domain proves itself by constructing its
personas with the method, designing under the language, and
running the agnosticism check — exactly the proof Motor Transport
ran for the backend. The two populations are named as the living
demonstration: one method, two contents sharing almost nothing. A
method defect found in transfer is cured in the method documents
under the package-precedent rule, never worked around in an
instance.

**For Gap 6 — plate asset cure, in `flavors/plates/ingest.py`.**
Dedupe by content hash: each unique photograph is stored once;
every embedding stays indexed with its source member name,
original byte count, and original hash, and points at the single
stored asset. Recompression: JPEG, quality 80, long edge at most
1600 px — plate-view legible, markings readable, not archival.
`plates-worked.json` records the storage policy, the parameters,
and per-asset stored records (bytes, hash, stored and original
dimensions), and states the provenance plainly: the package
assets are working copies; the originals remain in the owner's
source documents, which are the archival home. PLATE-CONTRACT.md's
photo-evidence finding is updated to the same form. The ingest's
one non-stdlib dependency (Pillow) is declared in its docstring,
used lazily at asset-build time only; runtime, views, and tests
stay stdlib.

| Assets | Before | After |
|---|---|---|
| Stored files | 20 | 10 |
| Extracted embeddings indexed | 20 | 20 (unchanged) |
| Total bytes | 32,155,550 | 2,376,885 |

F4 tests keep both counts truthful as distinct numbers: on-disk
files equal the stored/unique count (2 DCP, 8 GM), the plates'
asset entries equal the embedding count (4, 16), duplicate
embeddings resolve to the stored asset whose original hash is
theirs, and every stored file matches its recorded bytes, hash,
format, and dimension ceiling.

## Verification

- Repo suite: **77 tests, OK** (76 before; +1 stored-asset record
  test, and the F4 extraction tests rewritten to the two-count
  form).
- Package rebuilt from commit `eed4256`: 128 files.
- Cold-context verify, from the extracted zip alone: **13/13
  PASS** (the previous 12 checks plus the new gate: package
  carries the four design documents). EAF 1,727/71/49/50,
  validator GREEN, queue 267, shortfalls 50 = 50, 1,240
  part-number rows; Motor Transport 80/2/10/0, GREEN, 0 = 0.
- New zip: **2,903,928 bytes** (was 32,645,348), MD5
  `2fc8aa20d4dc75429ebd3abe397f0dbb`. Working tree clean, commits
  local only, Drive copy untouched, awaiting the owner's decision
  on replacing it.
