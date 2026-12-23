# Rebase Record — This Side onto Gemini's GC4 Base

## Standing facts

- Owner ruling, 2026-12-20 12:39 EST: the GitHub repo
  (usmc-tracker) carries exactly what Gemini puts out, and this
  side rebases upon it.
- Adopted sequence: `head-to-head-gc4-vs-fold.md`, axis 6. This
  record carries the execution of its steps, one act at a time.
- The local repo (`~/workspace/eaf-inventory-tracker`) remains in
  place and readable, untouched by the rebase acts. The bundle
  below is its frozen archive of record; the fold branches do not
  carry to the new base as living branches (plan item 9b).

## Act 1 — Archive of record (plan step 1, size S) — DONE

- Bundle: `~/workspace/eaf-inventory-research/rebase-archive/eaf-inventory-tracker-full-history-2026-12-20.bundle`
- Form: full-history `git bundle --all`, every ref standing at
  fire time (2026-12-20 ~13:12 EST): 99 refs (all local branches,
  main and every fold and lane branch, plus worktree HEAD refs).
- Size: 20,845,219 bytes.
- SHA-256: `36b6bb5666db169f63fd5753c2a6bb5e8a68902304039aebd4796c58b87e40c2`
- Verification: `git bundle verify` records a complete history;
  clone-from-scratch proof in a scratch directory (removed after)
  reproduced main `3c74845`, r11-fold `57d0849`, r12-fold
  `960e752`, r13-fold `960e752` (r13-fold's tip at capture time;
  F13 was folding concurrently and its work is untouched by this
  act).

## Act 2 — Import checkpoint-002 behind the verify-before-trust gate (plan step 2, size M) — GATE PASSED

Working tree: fresh clone of usmc-tracker at
`~/workspace/eaf-inventory-research/rebase-worktree`, HEAD
`2bc3961f6b16621c59ecd6dc068acd160ff4a9c1` (checkpoint-002's
published tree, G-C4 v2.5.1). Left in place as the rebase working
tree for the next acts. Nothing was pushed; the remote is
unchanged by this act.

| Leg | Result | Evidence |
|---|---|---|
| (a) Fresh-checkout build | GREEN | Dependencies installed from the lockfile (115 packages). `npm run build` (the tree's own build entry, `node build.mjs --target=offline-file`) exit 0; artifact `dist/tracker-app.html`, 2,314,848 bytes. `npm run check` (tsc + eslint + build, the plan's named form) also exit 0. The checkpoint-001 P0 defect class (dropped build entry) does not stand in this tree: `build.mjs` and `package-lock.json` are present. |
| (b) Tree's own scanner | FINDING: cannot run; scanner absent from the published tree | The tree's docs name the scanner as `scripts/scan_eaf_constraints.py` (ADAPTER-BOUNDARY: every finalized offline-file build must pass it with 0 errors before promotion; REPO-LAYOUT names it under `scripts/`). The published `scripts/` holds only six GC4 v1.1 scripts; `scan_eaf_constraints.py` is not among them. The one gates script present, `run_static_gates_gc4_v1_1.py`, hardcodes a foreign working directory (`/working_dir/c_4154a1393e036242/work_gc4_v1_1`) and targets v1.1, so it cannot run against this tree either. Recorded as reported, not worked around. This leg is not one of the gate's binary stop conditions; it stands as an open finding against the base for a later act. |
| (c) Anonymization re-verification | PASS | Independent scan of the imported tree, all files including binary content: excluded photo ID 230200 — 0 occurrences; 230217 — 0; 230220 — 0. Filenames containing any excluded ID: 0. Image-type files (jpg/jpeg/png/heic/gif/webp/bmp/tif) in the tree: 0. The sole photo filename string present is `IMG_20261219_230219.heic` (photo #35, not an excluded photo) inside `src/core/data/spatial-models-v2.1.json`, matching the publication record's provenance note. Checkpoint-002's tree is clean on this side's own evidence, not on Gemini's report. |
| (d) Synthetic-fixture separation | As found: no synthetic MT content stands in the imported tree | The imported tree contains no `packs/motor_t/` tree at all and no `fleet_vehicles_60_synthetic` content anywhere. Checkpoint-002's layout placed its synthetic fixtures under `fixtures/synthetic/**`, which stands outside its IN MAIN contract and was not published. The only `synthetic` string in the tree is a chart label sentence in `src/themes/g-c4-unified/charts.tsx` ("no synthetic OH/REQ ratio is plotted"), a label, not data. Consequence stated plainly: the Motor Transport population is absent from the base, not mislabeled inside it; supplying the real 80-row MT pack is plan step 3, a separate commission. |

Gate verdict: **PASS.** Both binary conditions (build green,
anonymization re-verified) hold; the rebase proceeds to the next
acts as separate commissions. The leg (b) scanner absence is
carried as an open finding, not a stop.

## Act 3 — Re-ground the packs (plan step 3, size M) — DONE, committed locally, not pushed

Working tree state: local commit `d041b6a` on top of the base
`2bc3961` in the rebase worktree (6 files: the cured EAF index,
the new MT pack's manifest and four register CSVs). Nothing was
pushed; the remote is unchanged by this act. The re-grounded
packs stand in the working tree for the contract-port act
(step 4) that follows.

### EAF pack — verified against the register of record, one internal divergence found and cured by re-grounding

Register of record: the tracker repo's register CSVs
(`fixtures/register/`), which stand as the superset generation
(the research-home copies carry identical values on every shared
column; the tracker copies add the `status` and `record_kind`
columns, and their shortfalls carry `external_ref`/`class` where
the research copies carry `ooma_ref` — recorded as found).

- Population identity, all matching the pack's own face
  (`src/core/data/media-mappings.json` populations): items
  1,727, locations 49, plates 10. Register segments: canonical
  1,494 / loose 232 / unresolved 1 (the 233-row nomenclature
  queue is loose + unresolved); record kinds item 1,713 /
  system 14; basis held 1,691 / documented 18 / proxy 18; all
  1,727 rows provisional; part-number rows 1,245; shortfalls
  50; brands 71. Item IDs unique, ITM-00001..ITM-01728.
- Spatial grounding identity: the grouped-families pack
  (`src/core/data/grouped-families-v2.1.json`) carries 722
  instances; every instance ID resolves in the register and
  every instance name matches the register's `name_as_written`
  exactly (0 missing, 0 mismatched). Family instance counts sum
  to the file's stated `rows_covered_total` 722.
- Pack face: `packs/eaf/manifest.json` entry_count 143 =
  asset files on disk 143 = its format_counts sum; source
  archive named with SHA-256 and byte count; privacy exclusions
  (#18/#33/#36) stated on the face.
- Divergence found, inside the pack: its own asset index
  (`assets/media_mappings_v2.1.json`, 142 entries) was stale
  against the assets it indexes — 11 entries with byte-count /
  SHA-256 mismatches against the files on disk (nine SVGs at
  +4 bytes, two at −4), and one entry pointing at
  `packs/embedded-meshes-v1.7.json`, which is not in the pack;
  the pack carries `embedded-meshes-v2.1.json` (the file the
  code imports), which had no entry. Cured by re-grounding from
  the assets themselves, the ground truth for these facts:
  every entry's bytes and SHA-256 recomputed from the file on
  disk, descriptive fields preserved, and the superseded entry
  replaced by an entry derived from the v2.1 file's own face
  (model_count 29, dimensional_claim false, read from the
  file). No value was edited in place and no register value was
  touched. Post-cure: 142 entries, 0 mismatches.

### Motor Transport pack — supplied, real population, GC4 pack form

`packs/motor_t/` built in the tree's own pack form (manifest
schema `mos-pack-manifest-v1`, `mos_id: "MOTOR-T-3521-3531"` per
REPO-LAYOUT and the lock's namespace entry; `assets/` carrying
the payload), replacing the absent population the gate's finding
(d) recorded:

- Carried verbatim (byte-identical, hashes on the manifest
  face) from the register of record
  (`samples/motor-transport/register/`): items 80 (MT-00001..
  MT-00080, IDs unique; basis documented 78 / proxy 2; all
  provisional), brands 2, locations 10, shortfalls 0.
- Provenance stands on the manifest's face: source (the register
  of record and its files), register_ver `reg-2026.12.20` (the
  lock's standing), as_of 2026-12-18 with its source named (the
  records pack of record built from these CSVs), row counts per
  segment, per-file bytes + SHA-256, and `synthetic_rows: 0`.
- No synthetic row anywhere in the pack; the synthetic
  `fleet_vehicles_60` proof content is not carried. Fields the
  register does not serve stand unstated: the manifest carries
  no source-archive fields (there is no MT source archive) and
  no spatial claims (the pack carries no spatial assets).

### register-snapshots/eaf-7011 — branch state confirmed; divergence recorded, cure named as a follow-up

The branch stands at `f3140d6` carrying `register.lock.json`
byte-identical to the tree's lock (SHA-256
`84d8e768eb08710622f07a6ca3fe4a449b34b556876c43855e97caf03d219fd9`
on both faces). The re-grounding changes no lock content: the
EAF pack verified as grounded and the MT pack's register_ver is
the lock's standing version. Three divergences stand between
the lock's face and the branch's state, recorded as found:

1. The lock's status still reads
   `pinned_to_drive_baseline_pending_first_orphan_commit`,
   though the first orphan commit stands (`f3140d6`).
2. The lock prescribes a compressed register snapshot
   (`snapshot_format: csv.gz / zip`) on the branch; the branch
   carries the lock only, no snapshot.
3. The lock's Drive source references carry `sha256: null` with
   the note to compute on the first orphan-branch commit; the
   hashes were not computed. The lock also names a Motor
   Transport namespace branch
   (`register-snapshots/motor-t-3521-3531`,
   `isolated_namespace_ready`); no such branch stands on the
   remote.

Cure, named follow-up (not this act; nothing is force-pushed
here): a snapshot-refresh act that replaces the orphan commits
in the lock's own replaceable single-commit form, carrying the
re-grounded register snapshots for both namespaces (EAF from
the register of record, MT from the pack supplied here), the
computed SHA-256 values, and the lock's status advanced past
the pending state — landed with the next publication or the
step-4 contract act, whichever the coordinator seats first.

### Verification in the working tree

- `npm run build` (offline-file target): exit 0; artifact
  `dist/tracker-app.html`, 2,314,848 bytes (unchanged size; the
  MT pack stands beside the app as a pack directory, as the EAF
  pack does).
- `npm run check` (tsc + eslint + build): exit 0.
- Pack census: EAF — 143 asset files, manifest entry_count 143,
  index entries 142 with 0 hash mismatches post-cure, register
  rows grounded 1,727 items / 50 shortfalls / 49 locations /
  71 brands. MT — 4 register files, 80 item rows, 0 synthetic
  rows. Synthetic-marker scan across both packs: no synthetic
  data anywhere; the only `synthetic` strings in either pack
  are the MT manifest's own standing statements
  (`synthetic_rows: 0` and its provenance sentence).

## Act 6 — Register-snapshot refresh (step 3's named cure) — DONE

The three divergences Act 3 recorded against
`register-snapshots/eaf-7011` are cured, in the lock's own
replaceable single-commit orphan form. Force-push was used on
the snapshot branches only; `main` is untouched (tip verified
unchanged at `2bc3961` from the remote side after the act).

- Snapshots built from the re-grounded packs (the lock's
  prescribed compressed form, zip): EAF from the register of
  record (`fixtures/register/`: items / brands / locations /
  shortfalls), MT from the step-3 pack
  (`packs/motor_t/assets/register/`, same four files).
  - `register-snapshot-eaf-7011-reg-2026.12.20.zip` — 95,112
    bytes, SHA-256
    `81d5ce6bdee71981e5dd521c0f180aa5664b2f0465ab7da40b532d1b784149ee`.
  - `register-snapshot-motor-t-3521-3531-reg-2026.12.20.zip` —
    5,786 bytes, SHA-256
    `0659a8f2afc8b0d433b9f3b541292c70dc50c819e41757f3f1963f41e684776b`.
  - Each lock snapshot record carries the artifact's bytes and
    SHA-256 plus per-file bytes and SHA-256 for its four CSVs.
- Lock refreshed (no `sha256: null` stands anywhere): the three
  Drive source references carry SHA-256 computed from the Drive
  files themselves (downloaded byte counts match the lock's
  recorded bytes exactly: 34,825 / 838,138 / 54,386), and the
  MT namespace's external proof workbook carries its computed
  bytes (140,492) and SHA-256. Status advanced:
  `current_snapshot.status` from
  `pinned_to_drive_baseline_pending_first_orphan_commit` to
  `pinned_to_drive_baseline_orphan_snapshot_created`; the MT
  namespace from `isolated_namespace_ready` to
  `orphan_snapshot_created`, recording both namespaces'
  snapshots. Refreshed lock: 4,639 bytes, SHA-256
  `d547067af339e0d4b8209dd38d0f472febbd76b53f5040b967c4c0daf6ef0a8f`,
  standing in the working tree as local commit `ddbb687` on top
  of `d041b6a` (unpushed; the working tree's main line is not
  the remote's main).
- Branches replaced/created, one commit each:
  `register-snapshots/eaf-7011` at
  `a0c5f2a9709d4ccd29dd857f25bfbf5cac3e1bbf` (refreshed lock +
  EAF snapshot; supersedes `f3140d6`), and
  `register-snapshots/motor-t-3521-3531` at
  `33583869a5733e035f3b98a33ba6d83a211d94b4` (same lock + MT
  snapshot; the branch the lock names, created by this act).
- Verification from the remote side: fresh single-branch clones
  of both snapshot branches; each holds exactly one commit and
  exactly the lock plus its snapshot; both lock files hash to
  the working tree's refreshed lock; both snapshot artifacts
  and every contained CSV hash-match the refreshed lock's
  records; `main` confirmed at `2bc3961`, unchanged.

## Act 4 — Pack discipline as enforced contracts (plan step 4, size L) — DONE, committed locally, not pushed

Working tree state: local commit on top of step 3's `d041b6a`
in the rebase worktree (the scanner, the two contract modules,
the harness runner, and the package.json script entry).
Nothing was pushed; the remote is unchanged by this act.

### CB-0 — the scanner stands in the tree; verdict recorded, item stands open on its own satisfaction form

- `scripts/scan_eaf_constraints.py` (stdlib Python) stands at
  the path ADAPTER-BOUNDARY rule 3 and REPO-LAYOUT name,
  implementing the boundary's checkable rules (build-time
  adapter selection with no runtime sniffing; the offline-file
  prohibitions at source level outside the hosted-web adapter
  and at artifact level on `dist/tracker-app.html`) plus the
  pack-discipline checks the contracts require
  (PERSIST-SIDESTORE, PACK-SYNTHETIC, PACK-INDEX, PACK-PRIVACY,
  PACK-PAR12, PACK-MOS).
- Verdict as run on the finalized tree (after `npm run build`
  and `npm run check`, both exit 0): **1,053 checks, 4
  errors.** CB-0's satisfaction form requires 0 errors on the
  finalized offline build, so **CB-0 stands open with the
  convictions listed**; no conviction was silently fixed and
  none silently passed. Every error convicts GC4's inherited
  code; none convicts the re-grounded packs or this act's own
  landings (the step-3 pack-index cure verifies clean under
  PACK-INDEX: EAF 142 entries, MT 4 entries, 0 disagreements;
  PACK-SYNTHETIC and PACK-PRIVACY clean on both packs).
- Convictions, each a finding against the base with its
  satisfaction form named:
  1. `ARTIFACT-FETCH`, `dist/tracker-app.html`: 2 `fetch(`
     occurrences in the finalized offline-file artifact,
     riding the sql.js wasm-loading glue; ADAPTER-BOUNDARY
     rule 2 allows zero. Satisfaction: a finalized build
     whose artifact carries no `fetch(` (a build/glue change
     on the base), re-scanned at 0 errors.
  2. `PERSIST-SIDESTORE`, `src/core/waveA/waveAStore.ts`: the
     `eaf-wave-a-v1` side store itself, carrying triage,
     custody, and turnover records beside the records pack.
  3. `PERSIST-SIDESTORE`, `src/core/ports/waveAPort.ts` and
     `src/core/waveA/deltaIo.ts`: the two files writing
     records through that store (the port the surfaces
     consume, and the JSON delta portability form).
  Satisfaction for 2–3: the step-6 rewiring of those record
  writes onto the pack/storage layer, in the backlog's terms;
  this act deliberately did not rewire the app.

### The persistence contract — landed form

- `src/core/contracts/persistence.ts`: the rule as code.
  `SIDE_STORE_DATABASES` names `eaf-wave-a-v1`;
  `checkRecordWrite` convicts any record-carrying write whose
  target is a side store, or whose concrete store is a named
  side-store database under any target label; non-record
  writes stand outside the contract. `saveThroughAdapter` is
  the sanctioned write path (a snapshot through the boundary's
  StorageAdapter), refusing a snapshot whose mosId does not
  match the adapter's namespace.
- Enforcement stands as the backlog prescribes for step 4:
  the scanner check above plus the adapter-level test in the
  harness. The rewiring of GC4's waveA writes stands priced
  as step-6 lane work (CB-SF2 / CB-SF6 / CB-SF8 landings),
  not performed here.

### The round-trip harness — ported, run, results recorded

- `src/core/contracts/roundtrip.ts` (the discipline as code:
  deterministic pack content hash, staged change-set
  application with base-divergence blocking and
  unreviewed-entry refusal, pack index verification, export /
  cold re-import, carried-record identity assertion) and
  `tools/test-roundtrip.mjs` (the runner, on the tree's
  test-workstate pattern; `npm run test:roundtrip`).
- Results, all PASS, per population:
  - EAF: index 142 entries verified; staging adapter stages
    the change in `eaf-staging-diff-v1` form; unreviewed set
    refused; diverged-base set blocked whole; round trip
    145 identity checks over 144 pack files, 0 failures;
    index re-verified after the trip; the staged change
    stands in the re-imported pack.
  - Motor Transport: index 4 entries verified; same staging
    and both refusals exercised; round trip 6 identity checks
    over 5 pack files, 0 failures; index re-verified; staged
    change stands.
  - Adapter level: a snapshot saved through GC4's offline
    StorageAdapter exports back whole; a cross-namespace
    snapshot is refused; the persistence contract's
    write-path checks convict the side store (directly and
    relabeled) and pass pack-layer, adapter, and non-record
    writes.
- `npm run build` exit 0 (artifact 2,314,848 bytes,
  unchanged; the contract modules are not in the app entry's
  graph) and `npm run check` exit 0 with everything landed.

## Act 5 — Contract backlog re-issued (plan step 5, size M) — DONE

- Substance: `contract-backlog.md` in this directory. The
  standing findings SF2 and SF5 to SF11 stand re-issued as
  contracts CB-SF2 and CB-SF5 to CB-SF11 against GC4's layer,
  each in its finding's disposition form; SF2 and SF5 keep
  their standing as the two R18 walls, restated against the
  new base. The Act 2 leg (b) scanner absence stands as the
  backlog's first item, CB-0, with its satisfaction form.
  This section is the pointer; the backlog document is the
  substance.

## Step 6 — first wave readiness note (lanes A and B, off c10b475)

Both lanes landed as local commits in the rebase working
tree's repo; nothing was pushed and nothing landed to the
remote. A fresh-context critic pass follows on this note;
no grading or promotion stands in this act.

### Lane A — the persistence rewiring (branch r6-lane-a, commit 20930d8)

- The `eaf-wave-a-v1` side store no longer exists:
  `waveAStore.ts` is deleted, and a new
  `src/core/waveA/packRecords.ts` carries the list/put/delete
  surface the port and delta IO already consumed, re-based
  on one `StateSnapshotEnvelope` per pack holding that
  pack's triage decisions, custody events, and turnover
  snapshots, every write through `saveThroughAdapter` into
  the boundary `StorageAdapter`, guarded by a
  `checkRecordWrite` verdict before each save, with per-pack
  write serialization. `waveAPort.ts` and `deltaIo.ts`
  changed import source only; act logic, record shapes, and
  the `eaf-wave-a-deltas-v1` JSON bundle form are unchanged.
- Scanner on the lane's finalized tree: 1,050 checks,
  1 error. PERSIST-SIDESTORE: 0 (was 3). Round-trip harness
  passes whole on both populations, plus a new waveA leg
  (put/list/delete per kind, cross-pack scoping, records
  verified whole inside the adapter's exported snapshot,
  delta import/export round-trip). Build and check green;
  `test:workstate` passes.
- Bounded forms, named: CB-SF2, CB-SF6, and CB-SF8 stand
  landed in their persistence halves only. Triage decisions
  keep their filed shape with `operatorId` null (no served
  identity exists on this layer); the served decision act
  with author and the requisition leg are not in this lane.
  Flag-broken is the only lifecycle act the waveA set
  carries, now a pack record; the remaining lifecycle acts
  were not invented. Custody kinds stand as
  checkout/return/flag_broken; transfers, loans, and
  subcustody as distinct kinds, with directing authority
  and a records-travel flag, were not invented. Expected
  return stands written as `dueBackAtIso` on checkout.
- ARTIFACT-FETCH stands, satisfaction form restated: the 2
  `fetch(` occurrences ride sql.js's vendored Emscripten
  glue in `node_modules/sql.js/dist/sql-wasm.js`, unreachable
  at runtime (the wasm binary is passed inline in
  `src/core/db.ts`) but standing as text in the artifact.
  No build form in the tree cures it; the cure is a
  vendored/pinned sql.js replacement or an upstream build
  without the fetch loader, re-scanned at 0 errors. It was
  priced separately in the lane and not forced.
- One deliberate rendered-text change: three view labels
  (TriageInboxView, CustodyTurnoverView, HorizonTimelineTab)
  that named the side store as the write destination now
  name the pack/storage layer; the label was the storage
  claim itself. All other rendered form unchanged.

### Lane B — T25 Transcription Intake re-landed (branch r6-lane-b, commit d87d5a9)

- Built on GC4's tree in GC4's view conventions: core acts
  in `src/core/intake/intake.ts`, the home act at
  `#/intake` (`TranscriptionIntakeView.tsx`, port
  `useIntake.ts`), fixture readings composed over real
  register rows for both populations in the L12.2 form.
  Period-first per the downtime amendments: the period
  record stands first (declared by Maintenance Control,
  reserved identifier block on its face, segregation rule
  stated), then the artifacts whole in the published
  count-sheet layout, then the confirmation queue in risk
  order. Nothing stands confirmed at load.
- Weighted interactions: confirmation in risk order (a
  blank confirms as not-counted carrying no count, an
  illegible cell as illegible carrying no value; every
  landed record carries counter, artifact, reading
  instrument, confirmer); verbatim rejection and
  disagreement (the P-EAF-9 merge proposal refused with its
  ground naming both register rows; the pair confirms line
  by line; the disagreement stands whole until a named
  disposition lands the named reading); the close on its
  reconciliation in DT-5 form, unworked proposals counted
  and named, landed nowhere, the counter unable to attest
  its own close. Segregation is enforced in code (confirmer
  never the originator; a leg confirmed by its own side),
  with DC-1 and DC-2 checks traced.
- Traces in the loop's standing form (`npm run
  test:intake`): EAF 32/32 PASS (grounding 10/10 against the
  register of record; close posts 8 landed, 1 rejected,
  1 conflicted, 1 unworked named); Motor Transport 27/27
  PASS (grounding 7/7 against the in-tree pack register;
  queue order reproduces L12.2's exactly; close posts
  3 landed, 4 unworked named). Round-trip harness still
  passing whole; build and check green; scanner 1,065
  checks with the 4 pre-existing step-4 convictions only
  and zero new errors from this lane's code.
- Persistence: every intake write goes through
  `saveThroughAdapter` as it stands at c10b475
  (`persistIntake` runs `checkRecordWrite`, then saves the
  period snapshot under the period's own MOS namespace);
  save/read-back proven whole on both populations with
  cross-namespace refusal; a source scan asserts no
  side-store name stands in the intake's files. No
  bounded-form substitution was used; the one
  contract-adjacent bound is `baseHash:
  "intake-period:<period-id>"`, an opaque lineage tag in
  the snapshot envelope.
- Divergences declared: D1 and D2 carried in C12's accepted
  forms, not re-decided; DC-2 bounded to counted landings
  (new, stated in code); the fixture form stands as at
  round 12 (the registers serve no count-session rows in
  either population); EAF grounding asserts against the
  register of record outside the tree because the GC4 tree
  carries no EAF register CSV. The CB-SF2 bound stands on
  the surface's face (confirmations, rejections, and
  dispositions of readings are the served acts;
  order/transfer/accept not served, no decision act
  offered); CB-SF5 untouched. No rendered-capture pass was
  run; the reading instrument itself is not built, per the
  theme record's own bound.

### What the critic pass over this wave must verify

- Lane A, behavior preservation: the waveA behaviors
  (triage, flag-broken, loaner log, turnover, the FSMAO
  audit packet's reads) render and act as before the
  rewiring, with the three storage labels as the only
  rendered difference; the React port hooks were not driven
  in a live browser in the lane, and the IndexedDB landing
  in the browser build rests on the same code path the
  harness proves through the session-memory fallback, so
  the critic's browser pass is the first live exercise of
  that path.
- Lane B, theme fidelity: the re-landed surface against
  T25's theme record and its C-round history, including
  the downtime amendments (period-first, segregation,
  published layouts as the reading contract) and the
  carried D1/D2 forms; no rendered capture stands yet, so
  the critic's capture is the first rendered evidence.

### Effect on CB-0's count

CB-0's convictions stood at 4 errors after step 4
(3 PERSIST-SIDESTORE, 1 ARTIFACT-FETCH). On Lane A's tree
the count stands at 1: the three PERSIST-SIDESTORE
convictions are cured and the scanner's satisfaction form
(0 errors on the finalized offline build) now turns on
ARTIFACT-FETCH alone, which stands with its satisfaction
form restated above. Lane B neither cures nor adds a
conviction. CB-0 itself stands open until a finalized
build scans at 0 errors; its PERSIST-SIDESTORE leg no
longer stands against the base once Lane A's commit is
the tree a finalized build is taken from.

## Step 6, wave 1 — critic verdicts (pointer)

The fresh-context critic pass over this wave stands at
`rebase-wave1-verdicts.md` in this directory. Verdicts:
Lane A PROMOTE, Lane B PROMOTE, no convictions in either
lane; the wave's promoted base is the union of both lanes
(two sequential merges onto `c10b475`, Lane A then Lane B,
verified whole by the critic in a scratch worktree:
build and check green, scanner 1,062 checks / 1 error,
round-trip and intake harnesses ALL PASS, browser drives
on the union artifact clean). CB-0 stands open at 1 error
(ARTIFACT-FETCH alone) on the union tree. The merges
themselves were not performed by the critic.

## Step 6, wave 1 — promotion (the merges, performed)

The two merges the critic prescribed were performed in the
rebase working tree, in the critic's verified order, as
merge commits preserving both lane commits' ancestry:

- Base: `c10b475` (step 4).
- Merge 1: `r6-lane-a` (`20930d8`) onto the base, merge
  commit `fc0412b`. No conflicts.
- Merge 2: `r6-lane-b` (`d87d5a9`) onto the result, merge
  commit `361629d`. No conflicts.
- **Promoted base: `361629d`** (local `main` in the rebase
  worktree). Nothing was pushed; the promoted base stands
  local until the rebase's publication step, which is
  separately commissioned.

Verification re-run whole on the promoted tree, standings
as run:

- `npm run build`: exit 0 (artifact 2,340,095 bytes).
- `npm run check`: exit 0.
- Scanner (`scripts/scan_eaf_constraints.py`): **1,062
  checks, 1 error, ARTIFACT-FETCH alone** — the standing
  expected; the error is the sql.js wasm-loading glue's
  two `fetch(` occurrences in the finalized artifact.
- Round-trip harness (`test:roundtrip`): ALL PASS, both
  populations, waveA leg included.
- Intake traces (`test:intake`): EAF 32/32, Motor
  Transport 27/27, write-path scan 1, ALL PASS.
- `test:workstate`: ALL PASS.

Every standing matches the critic's scratch-union numbers
exactly; no divergence was found and none was adjusted to
match.

CB-0 on the promoted tree: **open, ARTIFACT-FETCH alone**
(1 error). The PERSIST-SIDESTORE leg stands cured by the
promotion; CB-0's satisfaction form now turns on the sql.js
glue cure named in the verdicts (a vendored or pinned
sql.js replacement, or an upstream build without the fetch
loader, re-scanned at 0 errors).

## Step 6, wave 2 — readiness note (lanes A2 and B2, off 361629d)

Both lanes landed as local commits in their own worktrees
off the promoted base `361629d`; nothing was pushed and
nothing landed to the remote. A fresh-context critic pass
follows on this note; no grading or promotion stands in
this act.

### Lane A2 — the ARTIFACT-FETCH cure (branch r6-lane-a2, commit 608926e)

- Cure form: dependency-form, in checked-in source. The
  pinned sql.js (lockfile resolves `^1.12.0` to 1.17.0)
  ships `dist/sql-wasm-inline.js`, whose loader embeds the
  wasm as a base64 literal and carries 0 `fetch(`
  occurrences (default build: 2). `src/core/db.ts` now
  imports that build; the separate `.wasm` import and the
  `wasmBinary` passthrough are removed, so the embedded
  binary is the only wasm path, with the ground stated on
  db.ts's face. The lockfile is untouched; no node_modules
  patching stands anywhere in the cure.
- One accommodation the wave-1 pricing did not name: the
  inline build is sql.js's universal Emscripten build,
  whose Node-only legs `require("node:fs")` /
  `require("node:crypto")` fail esbuild resolution for
  `platform: "browser"` (the old import reached the
  browser variant through the package's `browser` export
  condition, which the subpath import bypasses). Cured in
  `build.mjs` by marking exactly those two builtins
  external, ground stated in the build file: both targets
  are browser iife, the legs sit behind environment
  detection that is false there, and esbuild drops them.
  On the product: the bundle carries the full embedded
  wasm blob and the instantiate path, zero `fetch(`, zero
  surviving `require(` calls; the hosted-web target also
  builds (exit 0). An ambient declaration for the inline
  subpath stands in `src/wasm.d.ts`.
- Gate, as run on the lane's finalized tree: scanner
  **1,062 checks, 0 errors** (base stood 1,062 / 1);
  artifact `fetch(` count 0 (2,341,150 bytes). `npm run
  build` and `npm run check` exit 0. Round-trip harness
  ALL PASS on both populations; `test:workstate` ALL
  PASS. Database behavior exercised whole by a new kept
  script, `tools/test-db-inline.mjs` (`npm run
  test:db`), 10/10 PASS: the bundled db graph carries no
  `fetch(`; `TrackerDb.empty()` plus served-schema DDL,
  parameterized inserts and queries, and the app's own
  query forms from `src/core/queries.ts` read back whole;
  `exportBytes()` re-opened through `TrackerDb.open`
  returns every row whole; byte interop with the default
  build proven in both directions (a default-build export,
  the form `tools/build-packs.mjs` writes packs with,
  opens whole in TrackerDb, and a TrackerDb export opens
  whole in the default build). No records-pack .db file
  stands in the tree, so the exercise used the empty-plus-
  DDL form with the cross-build leg standing in for
  pack-built bytes.
- Clean-install durability, proven: `rm -rf
  node_modules && npm ci` from the lockfile, rebuild exit
  0, scanner re-read 1,062 checks / 0 errors, and the db
  exercise re-run ALL PASS on the clean install.
- Named, deliberately unchanged: `tools/build-packs.mjs`
  imports the default sql.js build with `locateFile` into
  node_modules; it is a Node-side pack builder outside the
  offline artifact's graph. No file anywhere still
  references `sql-wasm.wasm`.
- Commit provenance, disclosed: commit `608926e` was made
  by the worktree-trim auto-commit machinery mid-run, not
  by the lane. The lane verified its content before
  accepting it as the lane commit: exactly the five cure
  files (build.mjs, package.json, src/core/db.ts,
  src/wasm.d.ts, tools/test-db-inline.mjs; 147 insertions,
  10 deletions), byte-identical to the tree that then
  passed every gate including the clean-install proof,
  working tree clean at the end.

### Lane B2 — T12 Count Tribunal re-landed (branch r6-lane-b2, commit f768cf9)

- Built on GC4's tree in Lane B's form: core acts in
  `src/core/tribunal/tribunal.ts` (pure transitions:
  fixtures, entry, the zero act, submission, the frozen
  comparison, the adjudication queue, recount,
  dispositions, `persistTribunal`), the port
  `src/core/ports/useTribunal.ts`, the surface
  `src/themes/g-c4-unified/tribunal/CountTribunalView.tsx`
  wired at `#/tribunal` like `#/intake`, and the trace
  harness `tools/test-tribunal-t12.mjs` (`npm run
  test:tribunal`).
- Fixtures re-grounded against the registers with no
  disagreement: every briefed value confirmed. EAF
  CS-FIX-EAF-T12, scope kit KIT-DCP-F83, counter the
  Custodian, six lines (ITM-00747, ITM-00748, ITM-00749,
  ITM-00750, ITM-00751, ITM-00755) frozen at 1, 2, 2, 2,
  1, 4; the register book change ITM-00750 2 to 3 lands
  between open and submission and moves no comparator
  (its variance stands +3 against the frozen 2). MT
  CS-FIX-MT-T12, scope kit KIT-MT-24P, five lines
  (MT-00003, MT-00004, MT-00005, MT-00010, MT-00044)
  frozen at 6, 16, 8, 1, and null; MT-00044 stands not
  comparable, never a zero variance; the book change
  MT-00005 8 to 6 likewise moves no comparator (variance
  −1 against the frozen 8).
- The blindness property, as built: the blind face's
  rendered data carries only item, name, and entry
  standing — no expected quantity, variance, or
  book-derived value at any entry standing, and the book
  is not reachable from the face. Entry standings are
  exactly counted, zero-counted (the deliberate act only,
  author-marked; a keyed zero is refused), and untouched
  (never rendered as zero; a blank entry takes no act).
  Variance exists only from submission on, computed
  against the frozen quantities under the tolerance rule
  stated on the comparison face (a variance of one either
  way within tolerance, larger outside).
- The tribunal face: surviving variances ranked by
  variance magnitude (EAF: ITM-00750 +3 ahead of
  ITM-00749 −2); each variance opens its line's whole
  evidence in place (both counts where a recount stands,
  the frozen book, the counters, the register movement).
  A variance stands as a discrepancy record, not a
  corrected number: no act rewrites the counted quantity
  or the frozen book on any face, asserted in trace; a
  disposition stands as its own authored record beside
  the count and the book. Dispositions (accept count,
  post adjustment) are the Work Center Supervisor's acts
  only; the counter of a line, first count or recount,
  is refused a disposition on it. Recount: exactly one,
  as the linked session CS-FIX-EAF-T12R, blind, the
  Maintainer counting 4 against the Custodian's 5, both
  counts on the adjudication face with the first marked
  recounted; a second recount is refused.
- SF5's bound on the face: CB-SF5's bound stated verbatim
  in substance (count-session scopes on this base are kit
  and location scopes; an item in no kit and holding no
  location has no session form); ITM-00001 and MT-00001
  named with that standing, each asserted unscoped in
  its register (no kit membership, no location), offered
  no count act; no session manufactured for either.
- Persistence: every write through the sanctioned path
  (`checkRecordWrite` guard, then `saveThroughAdapter`,
  snapshot under the session's own MOS namespace, key
  `tribunal-<sessionId>`); the harness's write-path
  source scan asserts no side-store name stands in the
  lane's files.
- Gate, as run: traces 61 passed, 0 failed (EAF 33/33,
  Motor Transport 27/27, write-path scan 1/1), all six of
  the theme's priced checks exercised, including the
  blindness scan after every entry act and the freeze
  assertion. `npm run build` and `npm run check` exit 0.
  Scanner on the lane's finalized tree: 1,074 checks, 1
  error — the pre-existing ARTIFACT-FETCH, not this
  lane's code, standing untouched as briefed. Round-trip
  harness ALL PASS whole (EAF 145 identity checks / 142
  index entries; MT 6 / 4).
- Divergences declared: D1 carried in C12's accepted form
  (no unit price serves in either register, asserted by
  the harness; no monetary value composed or rendered;
  the queue ranks by variance magnitude and its head
  states that ground). D2 carried in C12's accepted form
  with its bound (the recount leg exercised in full on
  EAF only; MT's single surviving variance, MT-00004 at
  −16, dispositioned directly, the bound stated on the
  trace; the MT recount form stands unexercised, owed if
  a future round prices the recount per population). The
  fixture form stands as at round 12 (the registers serve
  no count-session rows in either population; the
  sessions are fixture compositions over real register
  rows, every register fact asserted by the harness). No
  rendered-capture pass was run; none is priced at this
  weight.

### What the critic pass over this wave must verify

- Lane A2, durability and identity of behavior: re-run
  the clean-install proof independently (fresh
  `npm ci` from the lockfile, rebuild, scanner at 0
  errors) rather than trusting the lane's run; confirm
  the cure is exactly the five files and that no
  node_modules state carries any part of it. Verify the
  build.mjs external accommodation on the product: the
  artifact carries no surviving `require(` and no
  `fetch(`, and the Node-only legs it externalizes are
  unreachable in the browser targets as the ground
  claims. Exercise the cured artifact's database
  behavior live (a browser drive of the offline build
  opening a records pack and acting, the one evidence
  leg no lane here supplied; the headless exercise and
  the cross-build interop legs are the lane's evidence,
  not a substitute the critic should accept untested),
  and re-run the round-trip and workstate harnesses on
  the lane's tree.
- Lane B2, theme fidelity: grade against T12's theme
  record and its C-round history on rendered evidence —
  no capture stands yet, so the critic's capture is the
  first rendered evidence. In particular the blindness
  property on the rendered face: at every entry standing,
  before submission, no rendered face shows the book
  figure (no expected quantity, no variance, no
  book-derived total anywhere in the document, on either
  population, the recount face included); the zero
  standing exists only as the deliberate authored act
  and an untouched line stands not counted at every
  standing; the freeze holds on the rendered comparison
  (ITM-00750 judged against the frozen 2 while the
  register states 3); a disposition rewrites neither the
  count nor the book on any face; the counter is offered
  no disposition act on a line they counted; and the
  SF5 section names ITM-00001 and MT-00001 with the
  bound and no count act. Re-run the traces and the
  round-trip harness on the lane's tree.

### CB-0's standing as the wave leaves it

On Lane A2's tree the satisfaction form stands met: a
finalized build whose artifact carries no `fetch(`,
re-scanned at 0 errors (1,062 checks), proven again
after a clean install. On the promoted base `361629d`
and on Lane B2's tree CB-0 still reads 1 error,
ARTIFACT-FETCH alone, until a promotion act takes Lane
A2's commit as the tree a finalized build is taken
from. CB-0 therefore stands **closed on the lane,
open on the base pending promotion** — no worse on any
tree, and its last standing error now has a landed,
durable cure awaiting only the critic's verification
and the promotion merges. No grading or promotion
stands in this act.

## Step 6, wave 2 — critic verdicts (pointer)

The fresh-context critic pass over this wave stands at
`rebase-wave2-verdicts.md` in this directory. Verdicts:
Lane A2 PROMOTE, Lane B2 PROMOTE, no convictions in
either lane; the wave's promoted base is the union of
both lanes (two sequential merges onto `361629d`, Lane
A2 then Lane B2, verified whole by the critic in a
scratch worktree: build and check green, scanner 1,074
checks / 0 errors, all five harnesses ALL PASS, browser
drives on the lane artifacts and the union clean —
Lane A2's sql path exercised live in the browser form,
Lane B2's blindness property verified on the rendered
faces). **CB-0 closes on the promoted tree**: with Lane
A2 promoted, the finalized build scans at 0 errors,
CB-0's satisfaction form met. One rendered blemish is
recorded in the verdicts with its cure (the tribunal
evidence face's recount line states its author twice);
it convicts nothing and does not hold the promotion.
The merges themselves were not performed by the critic.

## Step 6, wave 2 — promotion (coordinator act)

Both lanes promoted onto the wave-1 base in the critic's
verified order, as merge commits preserving both lanes'
ancestry, no conflicts in either merge:

- Base: `361629d`.
- Merge 1: Lane A2 (`r6-lane-a2` @ `608926e`, the
  ARTIFACT-FETCH cure) as merge commit `dc58765`
  (5 files, 147 insertions, 10 deletions, matching the
  lane's disclosed scope exactly).
- Merge 2: Lane B2 (`r6-lane-b2` @ `f768cf9`, T12 Count
  Tribunal re-landed) as merge commit `fef3ca2`
  (8 files, 1,648 insertions, 2 deletions).
- **Promoted base: `fef3ca2`.** No push to the remote in
  this act.

Verification of the promoted tree whole, re-run by the
coordinator as its own evidence (2026-12-20):

- `npm run build` exit 0; artifact
  `dist/tracker-app.html` at 2,363,431 bytes, identical
  to the critic's union figure.
- `npm run check` exit 0.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,074 checks, 0 errors**, verdict PASS.
- Round-trip harness: ALL PASS on both populations
  (EAF 145 identity checks / 142 index entries; Motor
  Transport 6 identity checks / 4 index entries).
- Intake harness (T25): ALL PASS (EAF 32/32, Motor
  Transport 27/27, write-path scan 1; 60 passed,
  0 failed).
- Tribunal harness (T12): ALL PASS (EAF 33/33, Motor
  Transport 27/27, write-path scan 1; 61 passed,
  0 failed).
- DB harness: ALL PASS. Workstate harness: ALL PASS.

Every standing matches the critic's scratch-union
numbers; no divergence stands.

### CB-0 closed

CB-0 is **closed** on the promoted tree. Its
satisfaction form stands met in ADAPTER-BOUNDARY
rule 3's own form: the named scanner stands present at
`scripts/scan_eaf_constraints.py`, run against the
current tree (the promoted base `fef3ca2`), at
**0 errors (1,074 checks) on the finalized offline
build**. The contract backlog's CB-0 entry is updated
to closed in the same act.

### Carried blemish, priced, not cured here

The wave-2 verdicts' one named blemish stands carried,
neither fixed inside this promotion nor dropped: the
tribunal evidence face's recount line renders its
author twice ("4, by Maintainer, by Maintainer":
`countStanding` already carries the author and the
view appends it again). Priced cure, one line: drop
the appended author in the evidence face's recount row
in `CountTribunalView.tsx`, for whichever later pass
touches the view.

## Step 6, wave 3 — readiness note (lanes A3 and B3, off fef3ca2)

Both lanes landed as local commits in their own worktrees
off the promoted base `fef3ca2`; nothing was pushed and
nothing landed to the remote. A fresh-context critic pass
follows on this note; no grading or promotion stands in
this act. CB-0 stands closed on the base (wave 2
promotion); neither lane touches its ground.

### Lane A3 — T10 Events re-landed (branch r6-lane-a3, commit d1da11c)

- Built on GC4's tree in GC4's view conventions: core acts
  in `src/core/events/events.ts`, the home act at
  `#/events` (`EventsView.tsx`, port `useEvents.ts`),
  fixture composition in the L11.1 form over real register
  rows for both populations. The event is the surface: the
  event set standing as events (the priced M31 182-day
  event with Blocked 3 on its face; the scoped companion
  event), one event whole with its bill in procedure
  order, each requirement carrying its item's standing and
  its three quantities as served.
- The priced instance (EVT-FIX-EAF-1): bill of the
  register's M31 cluster rows of shipping document 1016,
  lines 1 to 8 in the document's line order (D2, carried
  in C11's accepted form, the order basis stated on the
  event's face). No M31 cluster row states a quantity and
  none stands in any kit or holds any location, asserted
  by the harness against the register: every requirement
  stands quantities-not-stated and unscoped, and the three
  shipped-zero items (ITM-00002/00003/00004, SHF-001 to
  SHF-003) stand at bill lines 2 to 4 as blocked
  requirements on the register's own statement. Event
  standing at load: Blocked 3, Quantities not stated 5.
- D1 carried in C11's accepted form, its bound restated
  on the lane's face rather than resolved silently: the
  priced instance stands unscoped, so the staging and
  reconciliation legs are exercised on the scoped
  companion fixture event (EVT-FIX-EAF-2, six KIT-DCP-F83
  members with register-stated required quantities 1, 2,
  2, 2, 1, 4); the priced instance carries the blocked
  read, the Requirement Link, the density check, and the
  SF5 form. The bound stands in the core module's header
  and on the priced event's rendered face.
- Weighted interactions: staging in procedure order
  through the served session acts on CS-FIX-EAF-T10 (at
  load Staged whole 4, Staged in part 1, Not staged 1;
  advance names ITM-00748, counting it at 2 re-states the
  requirement and the event at Staged whole 5 in the same
  act; advance continues to ITM-00749, counted at 2,
  Staged whole 6, no unstaged requirement standing; each
  act the Maintainer's, a non-Maintainer refused; an
  unscoped requirement takes no session act, its refusal
  naming CB-SF5); the reconciliation close form
  (CS-FIX-EAF-T10R's found lines: scoped event posts
  Reconciled 1, Two readings 1 — ITM-00750 consumed 2,
  found 1, standing as two readings with no averaged
  value anywhere on the form — Consumed short of
  required 1, Quantities not stated 3; the priced event
  posts Blocked 3, Quantities not stated 5); the
  Requirement Link in both directions (from ITM-00003,
  its blocked event named on its standing with SHF-002
  whole; from the event, any requirement's item one act
  away, its standing carrying the shortfall whole and
  its provenance).
- Bounds on the face, in the backlog's terms: CB-SF2
  stated on the event's face and in the core (no decision
  act — proceed, accept, waive, order, transfer — stands
  offered anywhere; the harness's act census finds no
  decision act among the core's acts); CB-SF5 stated on
  every unscoped requirement's face with no session act
  offered. Motor Transport: the extract serves no event
  and none is manufactured — the event set states the
  absence and the link states that no shipped-zero
  shortfall stands in its register (0 shortfall rows),
  both asserted by the harness.
- Persistence: every staging write through the sanctioned
  path (`checkRecordWrite` guard, then
  `saveThroughAdapter`, snapshot under the population's
  own MOS namespace, key `events-<population>`); save and
  read-back proven whole with cross-namespace refusal;
  the harness's write-path source scan asserts no
  side-store name stands in the lane's files.
- Gate, as run: traces ALL PASS (EAF 26/26, Motor
  Transport 4/4, write-path and decision-act scans 2/2;
  `npm run test:events`), every register fact of the
  fixture (names, part numbers, required quantities,
  provenance, locations, shortfall standings whole)
  asserted against the register of record. `npm run
  build` and `npm run check` exit 0 (artifact 2,383,078
  bytes). Scanner on the lane's finalized tree: 1,086
  checks, 0 errors — no new error from this lane's code.
  Round-trip harness ALL PASS whole; workstate harness
  ALL PASS.
- Divergences declared: D1 and D2 carried in C11's
  accepted forms, not re-decided (D1's bound restated
  above and on the face). The fixture form stands as at
  round 11 (the registers serve no maintenance-event
  rows in either population; the events are fixture
  compositions in the schema's own shapes over real
  register items, every register fact asserted by the
  harness). No rendered-capture pass was run; none is
  priced at this weight.

### Lane B3 — T11 Audit Programme re-landed (branch r6-lane-b3, commit a9dbd9d)

- Built on GC4's tree in GC4's view conventions: core in
  `src/core/audit/audit.ts` with the record projection in
  `src/core/audit/auditRecords.ts`, the home act at
  `#/audit-programme` (`AuditProgrammeView.tsx`, port
  `useAudit.ts`). The surface is the audit programme, not
  GC4's `#/audit` packet generator: the head-to-head
  audit names that view a different behavior sharing the
  word (a packet composed for printing), and both stand;
  this surface reads programme standings and generates
  no packet.
- The programme set as served: EAF PROG-AUDIT-1031
  (NAMPSOP 10.31 Figure 10.31-2), PROG-MMP (NAMPSOP
  10.31.4.7j), PROG-INDOCTRINATION (NAMPSOP 10.31.3.1);
  Motor Transport PROG-MT-PM and PROG-MT-DISPATCH under
  its unit motor transport SOP (gated-side). The record
  projection is generated from the registers of record,
  whole populations, no row cut or coerced, and the
  harness asserts it equal to the registers field for
  field (EAF 1,727 rows; MT 80).
- Weighted interactions: the exposure read on the home
  (standings computed in the data path from the records'
  own served fields, the field named beside every
  standing: EAF held 1,691, documented 18, proxy 18,
  the all-provisional standing stated whole as
  provisional 1,727 of 1,727, never smoothed; MT
  documented 78, proxy 2, provisional 80 of 80);
  exposure-class drill to its records with provenance
  whole in place, return landing on the programme at the
  class left, marked; the proxy-basis finding as one
  class (EAF 18 rows, 11 Geoprobe holding and 7 ANALOGUE
  proxy-family rows under their own served names; MT 2);
  the finding-set hand-off as a records export in the
  pack form, its contents equal to the drilled set, no
  record added or dropped (asserted on both populations).
- The uncomputables stated: the calibration standing and
  the shortage need-date standing stand as not
  computable on served fields with the empty fields
  named (calibration_absences serves 0 rows;
  shortfalls.need_date unpopulated on 50 of 50 EAF
  shortfall rows; MT serves 0 shortfall rows), no due
  figure, ageing figure, or zero in their place, each
  recomputed from the registers by the harness.
- The bound on the face, in the backlog's terms:
  CB-SF11 stated on the home and on the audit programme
  — commitment 1 in its amended form, carried from C11
  as declared, not re-decided (the register exposure
  whole on PROG-AUDIT-1031; the Figure 10.31-2
  programmes as named members without individual
  counts; the per-programme read at register weight).
  CB-SF2 stands untouched: no order, transfer, or accept
  act is served or offered.
- Persistence standing, stated plainly: the audit
  records nothing — the theme's own discipline — so the
  lane makes no record write of any kind; no sanctioned
  write stands in its code and no side-store write
  either, asserted by the harness's scans. The read-only
  standing is a build fact, measured by the no-entry
  census: no form, input, textarea, select, or
  contenteditable element stands anywhere on the build.
  The hand-off export is composed in the data path from
  the drilled set and carried out by the reader; it
  writes no record.
- Gate, as run: traces ALL PASS (EAF 12/12, Motor
  Transport 10/10, census scans 2/2; `npm run
  test:audit`), all six of the theme's priced checks
  exercised. `npm run build` and `npm run check` exit 0
  (artifact 2,950,513 bytes). Scanner on the lane's
  finalized tree: 1,090 checks, 0 errors — no new error
  from this lane's code. Round-trip harness ALL PASS
  whole; workstate harness ALL PASS.
- Divergences declared: the CB-SF11 amended form carried
  as declared above. One composition bound, stated: on
  this base the re-grounded packs carry no programme
  rows, so a programme entity's own provenance fields
  stand not stated on its card where no served row
  carries them (the L11.2 extract read programme rows
  from the retired base's packs); the exposure the audit
  reads is computed from the item rows themselves, and
  the MT programmes' contents stand not stated as their
  rows carry them. No count was invented to close either
  gap. No rendered-capture pass was run; none is priced
  at this weight.

### What the critic pass over this wave must verify

- Lane A3, theme fidelity on first rendered evidence:
  grade against T10's theme record, the L11.1 lane
  record, and the C11 verdicts — no capture stands yet,
  so the critic's capture is the first rendered
  evidence. In particular: the priced event opens whole
  in at most 2 acts from a cold open with every
  requirement standing (Blocked 3, Quantities not
  stated 5) and each blocked requirement naming its
  shortfall standing whole; D1's bound and the CB-SF2
  and CB-SF5 bounds stand on the rendered faces as
  declared, in the backlog's terms, with no decision
  control anywhere in the document; the staging leg on
  the scoped event moves in procedure order and
  re-states the event's standing in the same act; the
  close form stands ITM-00750 as two readings with no
  averaged figure in any cell; the Requirement Link
  reaches ITM-00003's blocked event in at most 2 acts;
  the priced bill stands entire on one screen at
  desktop working size; and Motor Transport renders its
  absences stated, never manufactured. Re-run the
  traces and the round-trip harness on the lane's tree.
- Lane B3, theme fidelity on first rendered evidence:
  grade against T11's theme record, the L11.2 lane
  record, and the C11 verdicts — no capture stands yet,
  so the critic's capture is the first rendered
  evidence. In particular: the surface graded is the
  audit programme, not GC4's packet generator, and the
  two are not conflated; the programme set stands whole
  on one screen with exposure counts on the faces and
  the all-provisional standing unsmoothed; the proxy
  class is reached in at most 2 acts from a cold open
  with provenance whole per record; the no-entry census
  holds on the rendered document (no entry control for
  any persona at any standing); the uncomputable
  standings render as not computable with their empty
  fields named and no figure in their place; the
  CB-SF11 bound stands on the face as declared; and the
  hand-off taken from the rendered class view carries
  exactly the drilled set. Re-run the traces and the
  round-trip harness on the lane's tree.

### The re-land programme's standing as the wave leaves it

Of the head-to-head audit's eight step-6 surfaces: four
stand re-landed (T25 Transcription Intake and T12 Count
Tribunal, waves 1 and 2, both promoted; T10 Events and
T11 Audit Programme, this wave, landed and awaiting the
critic pass), and two of the eight stand promoted into
the base `fef3ca2`. Four surfaces remain: T20 Bench,
T15 Pin Propagation, T17 Priority Matrix, and T13
Scan-to-Run. No grading or promotion stands in this act.

## Step 6, wave 3 — critic verdicts (pointer)

The fresh-context critic pass over this wave stands at
`rebase-wave3-verdicts.md` in this directory. Verdicts:
Lane B3 PROMOTE, no conviction; Lane A3 PROMOTE
WITHHELD on one conviction — priced check 6 (density)
fails on first rendered evidence (the priced event's
bill does not stand entire on one screen at 1560x950:
3 of 8 rows fully visible, table bottom 1,238px), its
cure named (compact the event head, bounds retained in
compact form, `EventsView.tsx` only) with a re-render to
confirm. Every other priced check in both lanes stands
verified on the critic's own runs (traces and harnesses
re-run, scanners at 0 errors — A3 1,086 checks, B3
1,090 — browser drives of both surfaces, Lane B3's
projection compared field-for-field against both
registers whole, Lane A3's persisted record read inside
the adapter store). The trial union (A3 then B3 onto
`fef3ca2`) composes with keep-both resolutions in the
four shared wiring files and verifies whole (scanner
1,102 checks / 0 errors, all seven harnesses ALL PASS);
promotion requires the A3 cure first, then the two
merges in that order. CB-0 stands closed, unmoved. As
the verdicts leave it: four surfaces re-landed, two
promoted, T11 promotable and T10 one cure from
promotion — four of eight promoted once the promotion
act lands. The merges themselves were not performed by
the critic.

## Step 6, wave 3 — Lane A3 density cure (commit bc597a9)

The conviction (priced check 6, density, in
`rebase-wave3-verdicts.md` section 1) is cured on
`r6-lane-a3` at `bc597a9`, one file changed:
`src/themes/g-c4-unified/events/EventsView.tsx`. The
cure is presentation only; no standing, count, or bound
text changed substance.

- The event head is compacted. The five-row definition
  list stands as a compact identity block in smaller
  type: procedure reference, standing, acting persona,
  the staging session where one stands, order basis,
  and composition — every fact the list carried, in the
  same words. The CB-SF2 bound and (on the priced event)
  the D1 bound stand in the same block with their text
  verbatim, no longer as full-length paragraphs. The
  lane's own measurement of the uncured build priced
  the head's mass exactly: the definition list at
  223px and the two bound paragraphs at 61px of the
  1,238px table bottom the critic measured.
- The bill rows' own mass is cured in the same file:
  each row stood 65px because its Item standing button
  wrapped to two lines in its cell (52px); the button
  now stands on one line in compact form, and the rows
  stand at 47 to 49px. No row content changed.
- The noted blemish is cured in the same pass: the
  event-set line for the priced event stated its
  blocked count twice ("Blocked 3 · Blocked 3 ·
  Quantities not stated 5"); the hardcoded prefix is
  dropped and the line now states the count once, from
  the counts text.
- Confirming capture, the lane's own rendered evidence
  (headless Chromium, fresh profile, the finalized
  artifact served over HTTP, the priced event opened
  from a cold open at 1560x950):
  `rebase-captures/a3-density-cure-priced-event-1560x950.png`.
  Measured on that capture: the bill's table bottom
  stands at 863px against the 950px viewport, and
  **8 of 8 requirement rows stand fully visible** (row
  bottoms 528 to 863, every row inside the viewport at
  scroll 0). The uncured build, measured by the same
  instrument before the cure, reproduced the critic's
  figures (table bottom 1,239px, 3 of 8 fully visible).
- Bounds verified verbatim on the cured rendered face,
  against the constants in `src/core/events/events.ts`:
  CB-SF2 once on the priced event's face, CB-SF5 on
  all five unscoped requirements' faces, D1 once; the
  order basis and composition stand whole; the priced
  standing reads Blocked 3, Quantities not stated 5.
- Standings as re-run on the cured tree: `test:events`
  ALL PASS (EAF 26/26, Motor Transport 4/4, write-path
  and decision-act scans 2/2); round-trip harness ALL
  PASS whole; `test:workstate` ALL PASS; `npm run
  build` and `npm run check` exit 0 (artifact 2,383,060
  bytes); scanner 1,086 checks, 0 errors — the critic's
  A3 count, unmoved. CB-0 stands closed.

As the cure leaves it: Lane A3 stands ready for the
promotion act in the verdicts' order (A3 as cured, then
B3, onto `fef3ca2`, with the four keep-both wiring
resolutions); the merges are the coordinator's act, not
performed here.
