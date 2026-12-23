# Register Reconciliation, 2026-12-22

The registers reconciled against the latest staged
release in Drive, and the codebase-viability
comparison the owner named, in one act (owner
direction, 2026-12-22 ~18:25 EST). Reconciliation,
audit, and documentation only: no code was edited
and nothing was discarded in this act.

## Basis

- Promoted basis: checkpoint-023, standing whole on
  origin main at 969a7b1 and deployed (v3.15.0).
- Staged release under grade: the OH-01-W2-WRAPUP
  candidate, the newest OH-01-line candidate
  standing in Drive at the act's start (Releases
  folder `1jafD8iW6NjP1u-dLYJWjs2Sd6EOg0vWr`,
  created 2026-12-22T23:17:24Z; built tarball
  3,951,349 bytes, SHA-256
  50930e744890de80c55f6b927ea6e6c2b836f7d60a0d7a66
  f9c7ecc49abd38e2, downloaded and verified
  byte-for-byte; 966 files as extracted). Nothing
  is graded beyond candidate grade from it.
- The §5G duties bound the whole act: the
  candidate's closure and reopening claims were
  re-verified against the tree, never carried on
  their word, and the populations under grade were
  censused for lazy fixtures.
- Evidence annexes (research home,
  `reconciliation-watch/`): the per-row outcome
  table for all 477 re-tested rows
  (`leg1-row-outcomes.md`), the claims and census
  record (`leg1-claims-and-census.md`), the
  viability measures (`leg2-viability.md`), and
  the count settlement (`counts-settlement.md`).

## Leg 1: the registers against the staged release

Every open row of both registers was re-tested
against the candidate's tree and marked, on tree
evidence, cured at candidate grade, standing, or
partially cured; rows whose ground a static tree
cannot settle are marked untestable-from-tree with
the reason, never guessed. Candidate-grade cures
close nothing: closure requires promoted evidence
under the registers' own rule. Candidate notes
stand on the cured and partial rows in both
registers, and each register's maintenance entry
for this act restates its outcome.

### Gap register (451 open row entries: 445 open, 6 implemented-unverified)

- Cured at candidate grade, 3: DV-021 (the EAF
  pack manifests state entry_count 161 as 71 + 89
  + 1 with the convention on the manifest's face;
  the 162-vs-161 discrepancy no longer stands),
  DV-032 (the motor-t manifests state
  entry_count_convention on their face; 154 = 64 +
  83 + 7), DV-045 (the in-tree manifest is the
  candidate's own, version matching package.json;
  its register-count leg stands as DV-047 ground).
- Partially cured, 7: DV-022, DV-023, DV-025,
  DV-038, DV-039, DV-041, RP-232. Each note names
  the standing leg: DV-041's tree leg is cured
  (router at 22,761 bytes, blocking scanner
  in-tree) while its battery leg stands (no gate
  report in the candidate's own evidence carries a
  server-compile or zero-byte leg); DV-025's
  version parity stands in the main while the
  tree's own skeleton evidence still splits
  v3.16.0 against v3.17.0.
- Standing, 422: ground re-verified present in the
  tree, row by row in the annex table.
- Untestable from a static tree, 19: runtime,
  deployment, and published-run grounds.

### Divergence register (26 open rows)

- Cured at candidate grade, 2: DV-032, DV-045 (as
  above).
- Partially cured, 4: DV-023, DV-038, DV-039,
  DV-041.
- Standing, 16. Untestable from a static tree, 4:
  DV-013, DV-014, DV-015, DV-017.

### The candidate's reopening claims: 8 of 8 fallen

The candidate's manifest claims it reopened
DV-031, DV-044, RP-233, DV-033, and RP-128 to
RP-132 (the last four under the rename form
RP-128-P11 and kin). Re-verified under §5G, every
claim falls:

- DV-031: the pass-13 promoted closure stands. The
  candidate tree's evidence is its base candidate's
  (its skeleton names OH-01-R6), which reopens
  nothing. DV-031-class ground standing in the
  candidate tree itself (the skeleton's version
  split; the loaded captures standing as
  byte-identical cross-pack pairs) is recorded in
  the annex for the promoted pass; it does not move
  the row.
- DV-044: the pass-14 promoted closure stands; the
  candidate's captures match neither the
  checkpoint-022 nor the checkpoint-023 r5 hashes,
  and no WRAPUP-run evidence stands in the tree.
- RP-233: falls on the evidence — SYN- stands at 0
  in packs/motor-t, its dist-hosted mirrors, and
  the pack generator; the closing leg reads
  satisfied, not breached.
- DV-033: a static tree carries no evidence about
  origin main; the fold-010 successor accounting
  stands uncontradicted.
- RP-128-P11, RP-129-P11, RP-130-P11, RP-132-P11:
  each falls (pass-12 promoted closures; no
  regression evidence named; two cure source legs
  verified standing in the tree, the rendered legs
  untestable from a tree and not guessed). The
  rename form is not adopted under the pass-14
  registrar decision. The manifest omits RP-131-P11
  from its reopen list with no accounting, although
  that row stands in the same closed state as the
  other four.

The manifest's stated counts fall with them
(section below): its carried list adds its eight
reopened IDs and omits eight genuinely open IDs
(the six implemented-unverified EAFG rows, listed
separately as retained, plus RP-236 and RP-237,
dropped with no accounting). Its two artifact
hashes verify against the tree exactly.

### Lazy-fixture census

The WRAPUP candidate does not carry RP-236's
ground in substance: 0 sequential-pattern hits in
names, IDs, part numbers, and NSNs across every
population (its fixture generator carries an
explicit named-item list of 65 EAF items; the
motor-t seed's 612 rows, 235 work-package entries,
11 triage holds, 7 archetypes, and 6 MMP tasks all
read 0, as do the dist-hosted copies). One
non-specimen sequential form stands on the record:
MT-TOOL-01..48 asset file names in the motor-t
pack manifest's file list. RP-236 remains standing
in register form — its closing leg is a
promoted-tree census — and the manifest drops the
very row it substantively answers.

## The settled counts

Settled by mechanical parse of the home files in
this act; both registers' faces now carry these
numbers, restated in their reconciliation
maintenance entries.

### Gap register

- Four reconciling numbers, verified: standing
  whole 467 unique IDs, closed residue lines 13,
  archive rows 13, all-time total 480. Standing
  whole plus residues equals the all-time total;
  the residue set and the archive set are the
  identical 13 IDs.
- Underlying entries: 485 table rows, 472 standing
  whole row entries, 480 unique IDs. The five extra
  rows are the RP-128 to RP-132 duplicate pairs,
  each one open census row and one closed-verified
  pass-11 filing row under one ID, recorded as-is
  under the pass-14 registrar decision (no
  renumbering, no deletion, no ID reuse). These
  five are the only duplicate IDs; no ID stands
  whole in both the register and its archive.
- The face's status distribution did not survive
  the parse (it summed to 483 against its own 480
  headline) and is replaced on the face with the
  row-level distribution over the 472 standing
  whole row entries: open 445,
  implemented-unverified 6, closed-verified 18,
  closed-other 3; the residue rows' archive states
  are closed-verified 12 and closed 1 (RP-14). No
  unique-ID status distribution exists under the
  registrar form, each duplicate pair carrying one
  open and one closed-verified row under one ID.
- The circulating numbers accounted: 480 is the
  settled all-time total. 478 was correct before
  RP-236 and RP-237 were filed. 475 was a
  twice-stated, twice-superseded face value; no
  parse of the current file produces it (it is 480
  unique IDs minus the five duplicate-pair IDs
  subtracted a second time). Gemini's audit claim
  of 480 rows / 475 unique IDs transposes and
  double-counts: the parse gives 485 rows and 480
  unique IDs. The candidate manifest's 483 / 483 /
  451 is produced by no parse of the home file;
  its 451 counts its own carried list, renames
  included and RP-236/RP-237 omitted, and 483 is
  exactly the sum of the register face's own faulty
  distribution.

### Divergence register

- Four reconciling numbers: standing whole 36 (26
  open, 10 closed), closed residue lines 11,
  archive rows 12, all-time total 47. Standing
  whole plus residues equals the all-time total.
  No duplicate IDs (DV-001 to DV-047, each once).
- The one exception to the residue/archive
  equality is DV-026, now named on the register's
  face: its pre-reopening whole row stands in the
  archive (batch 1) and its reopened, re-closed row
  stands whole in the register; recorded as-is
  under the registrar form, no deletion from either
  home. It is the archive's only entry with no
  residue.
- The circulating forms 44, 45, and 46 were each
  correct all-time totals at their filing stage in
  one sequence (after DV-044, DV-045, DV-046
  respectively); 47, after DV-047, is settled. The
  disagreement was staleness, not miscounts.
- Mirror currency, noted in both registers and not
  moved: DV-022 and DV-025 stand open in the gap
  register's section 3 mirror while their
  divergence rows stand closed (DV-022 as an
  archived residue); each register's rows were
  graded under its own standing.

No row was pruned in this act: no row closed, and
no closed row was eligible on the citation limb.

## Leg 2: the viability comparison

The owner's question, narrowed to the four named
defects (the broad code-quality comparison runs as
a separate audit): does the tracker's current
codebase show the Steam v1 pattern — scattered
code, CSS overrides, poor organization, and no
proper spec and rules — at what scale relative to
v1, and concentrated where. Same instruments on
both trees (a Python grep/find instrument set, plus
each repo's own scanners run with node). Tracker
tree: the WRAPUP candidate as above, 628 measured
files excluding 338 built-output files. Steam v1:
steampower-v1-only at its current main (39d9044),
1,595 files excluding .git and node_modules. Scale
frame: v1 is roughly 2.5 times the tracker by
files and 4.2 times by code lines (213,800 against
51,064), so raw counts are read against that frame.

### 1. Scattered code: the tracker does not show the v1 pattern

Duplicate code stems: tracker 11, Steam v1 71. The
tracker's duplicates resolve into spec-declared
adapter pairs (hosted-web and offline-file), two
named re-export shims (RadialQuickMenu, ioTypes),
and one diverged duplicate scanner
(typographic-separators.mjs standing in two homes).
Steam v1's scattering is a full mirrored data
layer: 27 of 27 basenames duplicated across
packages/data/src/postgres/ and sqlite/ (sampled
content similarity 0.27 to 0.33) — and v1's own
adapter-mirror scanner reports 0 mirrored against
that, a scope disagreement recorded in the annex.
Dead files: tracker 10 unreferenced, all tooling;
Steam v1 10 non-test unreferenced, concentrated in
9 unused employee-ui kit components.

### 2. CSS overrides: the tracker shows the pattern, stronger than v1

Selectors defined in more than one stylesheet:
tracker 116, Steam v1 7 — on a smaller CSS corpus
(8,056 lines against 11,582). The cause is
concentrated in one home, src/themes/g-c4-unified/
styles/: six named polish and stabilization sheets
(gc4-12-r7-stabilization through
gc4-18-cp020-polish, about 2,784 lines) stacked in
cascade layers over the base theme, redefining the
same selectors (.bi-header in 6 files, .bi-controls
in 5). Neither tree escalates by !important
(tracker 0 declarations; its 2 textual hits are
comments stating zero; Steam v1 1). The v1 pattern
is present in the tracker in its cascade form, not
its !important form, and at greater density than
v1 itself.

### 3. Poor organization: mixed, a different shape from v1

The tracker is tighter on the headline counts
(.tsx files in 13 directories against v1's 61; one
utility home against 24; 2 orphaned files against
0). Its disorder is of another kind: types and
models are split across src/models/,
src/core/waveA/, src/core/domain/, src/adapters/,
and the theme; and its gate machinery lives in
three homes (tools/gate/scanners/, scripts/gates/
including a 43-file vendored bundle,
scripts/scanner/) against Steam v1's single
tools/gate/ (29 files). Tracker file naming is also
more mixed (no convention above 21% of files;
Steam v1 holds kebab at 40% plus a systematic
dotted test suffix). Steam v1's multi-home spread
follows its package boundaries; the tracker's split
homes do not follow a boundary of that kind.

### 4. Spec and rules: opposite failure shapes

On existence the tracker is ahead outright: Steam
v1 carries no SPEC.md and no contract file (its
authority is docs/design-record.md plus a docs/
basis/ census), while the tracker carries SPEC.md,
specs/contract.json, invariants, acceptance gates,
and checks.json. On currency and conformance the
tracker fails in its own way: four conflicting
release stamps stand in one tree (SPEC.md reads
checkpoint-003 / v2.6.0, AGENTS.md checkpoint-023 /
v3.15.0, package.json 3.17.0, checks.json records
its 16/16 at release G-C4 v2.5); SPEC.md claims 62
obj and 79 svg in packs/eaf/ against the actual 71
and 89; AGENTS.md's map names a fixtures/synthetic/
tree that does not stand in this tree. Its scanners
pass 5 of 6 as run, but no-hardcoded-pack-names.mjs
returns FAIL with 1,090 hits (concentrated in
src/core/data/*.json) — and that scanner is wired
into no gate script, so the failure stands
unenforced. Steam v1's own scanners run cleaner (15
of 17 run individually returned clean; 2
report-only findings; 1 did not finish inside a 60s
cap). The tracker's full verify script was not
runnable over an extracted tree with no
node_modules, and installing was out of scope; that
limitation stands on the annex's face.

### The comparison's answer

Across the four named defects, the tracker does not
reproduce the Steam v1 pattern at v1's scale: its
code is not scattered the way v1's mirrored data
layer is scattered, its organization is tighter on
the headline counts, and it carries a spec apparatus
v1 never had. Two findings stand against it in
their own right. Its CSS carries the override
pattern in a stronger and more concentrated form
than v1's (116 multiply-defined selectors against
7, the mass of it in one theme's stacked polish
layers), and its spec, while present, is stale
against its own code and carries a failing scanner
no gate enforces. The discard question's measured
ground is those two findings and the organization
splits named above, not a v1-scale scattering.

### Preservation inventory

What a discard of the tracker codebase would have
to preserve, as an inventory, not a plan:

- Packs and their data (319 files): packs/eaf/ (163
  files: 71 obj, 89 svg, manifests,
  embedded-meshes-v2.1.json) and packs/motor-t/ (156
  files: 64 obj, 83 svg, 9 json including its
  manifests); the pack-builder inputs and
  generators (tools/build-packs.mjs,
  scripts/generate-motor-t-pack.py,
  scripts/motor_t_assets.py).
- Registers and records: register.lock.json,
  RELEASE-MANIFEST.json, checks.json, evidence/
  (20 files including the loaded screenshot set),
  CP023-R5-CLOSURE-AND-GATE-REPORT.md,
  behavioral_manifest.md.
- Contracts and spec: SPEC.md, specs/contract.json,
  specs/invariants.md, specs/acceptance-gates.md,
  specs/SE-CHECKLIST-AUGMENTATION.md, specs/oh01/
  (the structure catalog, media manifest, and the
  hotspot and structure-family schemas),
  ADAPTER-BOUNDARY.md, AGENTS.md.
- Domain data carried inside the code tree:
  src/core/data/ (grouped-families-v2.1.json,
  spatial-models-v2.1.json, spatial-overlay.json,
  media-mappings.json) and db/migrations/ 001 to
  003.
- Counted separately as regenerable: dist/ and
  dist-hosted/ (338 files), rebuilt from source by
  build.mjs.

## Standing after the act

Both registers and both indexes were updated in
this act (candidate notes on the cured and partial
rows, the fallen reopening claims recorded on the
rows they named, the settled faces restated, the
DV-026 exception named on the divergence face);
their standing Drive copies and their copies on
the gap-register-2026-12-20 records branch were
updated in the same act, MD5-verified. This record
stands published to Drive Docs & Specs and Reports
& Audits as REGISTER-RECONCILIATION-2026-12-22.md,
byte-identical in both folders, read-back verified,
and entered in the publication inventory.
