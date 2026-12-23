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

## Step 6, wave 3 — promotion (the merges, performed)

Both lanes promoted onto the wave-2 base in the
verdicts' order, as merge commits preserving both
lanes' ancestry:

- Base: `fef3ca2` (wave 2 promotion).
- Merge 1: Lane A3 as cured (`r6-lane-a3` @ `bc597a9`)
  as merge commit `8608787` (parents `fef3ca2` and
  `bc597a9`). No conflicts.
- Merge 2: Lane B3 (`r6-lane-b3` @ `a9dbd9d`) as merge
  commit `22f31aa` (parents `8608787` and `a9dbd9d`).
  Conflicts in exactly the four shared wiring files the
  critic named, and nowhere else; every hunk a
  same-anchor keep-both insertion, resolved in that
  form:
  - `package.json`: the `test:events` and `test:audit`
    script lines both stand, in lane order.
  - `src/core/ports/index.ts`: the `useEvents` and
    `useAudit` export lines both stand.
  - `src/core/routing.ts`: the view union carries
    `"events"` then `"audit-programme"`, the semicolon
    on the last member only; `VALID_VIEWS` carries both
    entries.
  - `src/themes/g-c4-unified/UnifiedApp.tsx`: both
    imports, both navigation entries, and both view
    render lines stand.
- **Promoted base: `22f31aa`** (local `main` in the
  rebase worktree). No push to the remote in this act.

Verification of the promoted tree whole, re-run as this
act's own evidence (2026-12-20):

- `npm run build`: exit 0 (artifact
  `dist/tracker-app.html`, 2,970,145 bytes).
- `npm run check`: exit 0.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,102 checks, 0 errors** — the critic's trial-union
  figure exactly.
- All seven harnesses ALL PASS, at the critic's union
  numbers: round-trip (EAF 145 identity checks / 142
  index entries; Motor Transport 6 / 4), workstate,
  intake (EAF 32/32, Motor Transport 27/27), tribunal
  (EAF 33/33, Motor Transport 27/27), db, events
  (EAF 26/26, Motor Transport 4/4), audit (EAF 12/12,
  Motor Transport 10/10).
- One figure differs from the critic's union and is
  reported, not adjusted: the artifact stands at
  2,970,145 bytes against the union's 2,970,163. The
  18-byte difference is the density cure itself: the
  critic's trial union was formed from the uncured A3
  (`d1da11c`, lane artifact 2,383,078 bytes), and the
  cured lane's artifact stands at 2,383,060 — the same
  18 bytes. The verdicts stated the union verification
  stands modulo `EventsView.tsx`; no other standing
  differs.

### The density conviction, closed on the promoted tree

Rendered spot check on the promoted tree (headless
Chromium, fresh profile, the promoted artifact served
over HTTP, cold open at `#/events`, the priced event
opened in one act, viewport 1560x950, scroll 0): the
bill's table bottom stands at 863px and **8 of 8
requirement rows stand fully visible** (row bottoms
528 to 863, every row inside the viewport), the priced
standing (Blocked 3, Quantities not stated 5) on the
face. The figures are the cure lane's own confirming
capture, reproduced exactly on the promoted tree.
Capture: `rebase-captures/promotion-wave3-priced-event-1560x950.png`.
Priced check 6 stands met on the promoted base; the
wave-3 verdicts' one conviction is closed.

### The programme standing as the promotion leaves it

Of the head-to-head audit's eight step-6 surfaces, four
now stand re-landed and promoted into the base
`22f31aa`: T25 Transcription Intake (wave 1), T12 Count
Tribunal (wave 2), T10 Events and T11 Audit Programme
(this wave). Four remain: T20 Bench, T15 Pin
Propagation, T17 Priority Matrix, and T13 Scan-to-Run.
CB-0 stands closed, unmoved by this wave (0 errors on
the promoted tree).

## Step 6, wave 4 — readiness note (lanes A4 and B4, off 22f31aa)

Both lanes landed as local commits in their own worktrees
off the promoted base `22f31aa`; nothing was pushed and
nothing landed to the remote. A fresh-context critic pass
follows on this note; no grading or promotion stands in
this act. CB-0 stands closed on the base (wave 2
promotion); neither lane touches its ground.

### Lane A4 — T20 Bench re-landed (branch r6-lane-a4, commit a9fc139)

- Built on GC4's tree in GC4's view conventions: core acts
  in `src/core/bench/bench.ts`, the home act at `#/bench`
  (`BenchView.tsx`, port `useBench.ts`), fixture
  composition in the L12.3 form — the extract in the
  schema's custody, calibration-absence, and AWP-hold
  shapes over real register items, as-of 2026-12-18
  carried in the extract, dwell computed against it. The
  bench is the surface: items standing in the third state
  grouped by recovery basis, dwell order inside each
  basis, the two standings (presence line, bench line)
  rendered as separate lines on one item, neither
  overwriting the other.
- The bench at load: EAF 9 items (Damaged on return
  dwell 49 / 36 / 16; Due calibration 45 / 28 / 10;
  Awaiting parts 23 / 7; Basis not stated, dwell 13),
  three-state counts over the extract's 26 register items
  standing Present, available 15 · Absent 2 · Benched 8 ·
  Basis not stated 1 on the home face, with the served
  zeros stated beside them. Motor Transport 4 items
  (dwell 32 / 21 / 14 / 8) over its 20 priced-kit
  members.
- Weighted interactions: the custody return landing an
  item on the bench in the same act (ITM-00748 returned
  "Damaged — shaft bent" by the Custodian: present on
  its presence line and Benched, Damaged on return,
  since 2026-12-18, dwell 0, on its bench line; the
  adjusted read recomputes Benched 2 to 3 while the
  unadjusted read moves the line Absent to Available; a
  serviceable return restores present-available; the MT
  leg on MT-00057, "Damaged — thread stripped"); the
  bench-adjusted blocked read (both reads standing
  together at load, after the return, and after the
  exit, the difference falling exactly on the
  bench-standing lines, the adjustment's inputs named
  on the face: EAF KIT-DCP-F83 unadjusted Available 18 ·
  Absent 2 against adjusted Available 15 · Absent 2 ·
  Benched 2 · Not stated 1; MT KIT-MT-BII unadjusted
  Available 19 · Absent 1 against adjusted Available 15 ·
  Absent 1 · Benched 3 · Not stated 1; kit membership as
  the register states it, the rows whose system_or_kit
  is the kit's exact register string); the bench exit
  on a stated basis (ITM-00755, Recovered, by the
  Custodian, dwell closed at 16 days into its history;
  MT-00060 at 32 days); and the disposition proposal
  (Turn-in on ITM-00799, recorded as a decision in the
  item's history, performing no lifecycle act, CB-SF6
  stated on the proposal form's face; the harness's
  control scan finds no turn-in or cannibalisation act
  and no decision act among the core's acts).
- Bounds on the face, in the backlog's terms: CB-SF6
  stated on the home and on the proposal form (the
  lifecycle acts are not served on this base; the bench
  exit is a recorded overlay act and the disposition a
  recorded proposal, neither performs a lifecycle act);
  CB-SF2 stated (no decision act stands offered; a
  non-Custodian is refused the bench's acts).
- Persistence: every write (returns, exits, proposals)
  through the sanctioned path (`checkRecordWrite`
  guard, then `saveThroughAdapter`, snapshot under the
  population's own MOS namespace, key
  `bench-<population>`); save and read-back proven
  whole on both populations with cross-namespace
  refusal, the restored standings standing whole with
  no silent reset; the harness's write-path source scan
  asserts no side-store name stands in the lane's
  files.
- Gate, as run: traces ALL PASS (EAF 29/29, Motor
  Transport 28/28, source scans 2/2; `npm run
  test:bench`), all six of the theme's priced checks
  exercised, every fixture register fact (names, part
  numbers, provenance, locations, required quantities,
  kit membership) asserted against the registers of
  record. `npm run build` and `npm run check` exit 0.
  Scanner on the lane's finalized tree: 1,114 checks,
  0 errors — no new error from this lane's code.
  Round-trip harness ALL PASS whole; workstate harness
  stands in the base's form, untouched by this lane.
- Divergences declared: D1 and D2 carried in C12's
  accepted forms, restated on the core's face and the
  home face, not re-decided. D1: the served-custody leg
  stands in the fixture extract, not in served rows —
  custody rows, like calibration absences and AWP
  holds, serve zero rows in both starter populations,
  and the bench's custody leg stands in fixture extract
  until a served custody population lands. D2: the
  bench exit act is recorded in the surface's persisted
  record through the sanctioned path, not written to a
  served lifecycle table; its served form waits on
  CB-SF6's act set. No rendered-capture pass was run;
  none is priced at this weight.

### Lane B4 — T15 Pin Propagation re-landed (branch r6-lane-b4, commit 148c4a7)

- Built on GC4's tree in GC4's view conventions: core
  acts in `src/core/targets/targets.ts`, the home act
  at `#/targets` (`TargetsView.tsx`, port
  `useTargets.ts`). The declared target is the surface:
  the target set standing as targets, each with its
  derived gap as counts of lines by standing, the
  pinned-lines list (every pinned line across standing
  targets, each naming its target), and the declare
  strip; pins propagate within this surface set only,
  as the theme prices at this weight.
- The priced target (TGT-EAF-M31, the M31 182-day
  event) stands with exactly its three blocking lines
  pinned (ITM-00002, ITM-00003, ITM-00004; SHF-001 to
  SHF-003 standing whole on each line), Blocked 3 at
  the cold open, its derivation coverage on its face:
  the register states no kit membership, no location,
  and no quantity for these items, and no further link
  is derived. Kit targets derive along the register's
  stated membership only (the rows whose system_or_kit
  is the kit's exact register string: KIT-DCP-F83 20,
  KIT-VIPIR-L204 33, KIT-MT-BII 20, KIT-MT-24P 45),
  each target's face stating that the register states
  no prerequisite link between members and no
  requisition, and none is derived. Fixture count
  sessions stand in the CS-FIX form, one per carried
  kit, in the L12.4 composition. Motor Transport serves
  no shortfall row (0, asserted): no blocked event
  target stands in its set, and the set states that
  absence on its face.
- Weighted interactions: declaring a target on a kit
  (KIT-DCP-F83 declared by the Supervisor lands with
  its chain standing, exactly the register's members,
  gap whole at declaration Closed 18 · Not stated 2;
  MT KIT-MT-BII the same); a collection act landing on
  a pinned line and re-stating its target in passing
  (counting ITM-00749 at its required 2 through
  CS-FIX-EAF-T15 re-states the DCP target inside the
  act panel in the same act, Closed 19 · Not stated 1,
  equal to the recomputed standing, no completable
  mark on the partial close; MT counting MT-00066 at 1
  the same; no separate report act exists anywhere on
  the build, asserted by the harness's control scan);
  the completable standing firing on the closing act
  (counting ITM-00755 at 4 fires "stands completable"
  in the same act, in the act panel and on the target
  head; the target then closes and its name stands on
  the set's closed line; MT counting MT-00067 at 1
  fires completable and closes), with a not-stated
  line holding its target open against a recorded
  count (a count of 1 against ITM-00793 leaves the
  line Not stated and the VIPIR target at Closed 32 ·
  Not stated 1, its close refused; a count of 1
  against MT-00044 leaves the 24P target at Closed 41 ·
  Not stated 4).
- Bounds on the face, in the backlog's terms: CB-SF2
  stated on the set's face (no decision act — order,
  transfer, accept — stands offered anywhere; declaring
  a target orders nothing; the control scan asserts
  none stands among the core's acts); CB-SF5 stated on
  the priced target's face (its lines stand in no kit
  and hold no location, no per-item session scope
  names them, and a count act on a priced line is
  refused on that ground).
- Persistence: every write (declarations, count acts,
  target closes) through the sanctioned path
  (`checkRecordWrite` guard, then `saveThroughAdapter`,
  snapshot under the population's own MOS namespace,
  key `targets-<population>`); save and read-back
  proven whole on both populations with
  cross-namespace refusal; the harness's write-path
  source scan asserts no side-store name stands in the
  lane's files.
- Gate, as run: traces ALL PASS (EAF 29/29, Motor
  Transport 20/20, source scans 3/3; `npm run
  test:targets`), all six of the theme's priced checks
  exercised, every fixture register fact asserted
  against the registers of record (EAF 1,727 items and
  50 shortfall rows; MT 80 items and 0 shortfall rows).
  `npm run build` and `npm run check` exit 0. Scanner
  on the lane's finalized tree: 1,114 checks, 0 errors
  — no new error from this lane's code. Round-trip
  harness ALL PASS whole.
- Divergences declared: D1 and D2 carried in C12's
  accepted forms, restated on the core's face and the
  surfaces' faces, not re-decided. D1: the one-screen
  density claim is priced and traced on the 20-line
  kit targets; the VIPIR (33-line) and 24P (45-line)
  bills stand whole as lists and scroll. D2: the
  priced target's chain is its three shortfall-linked
  lines only; the M31 event's wider bill is reached by
  no link the register states for this target and
  stands on T10's surface, not in this chain. No
  rendered-capture pass was run; none is priced at this
  weight.

### What the critic pass over this wave must verify

- Lane A4, theme fidelity on first rendered evidence:
  grade against T20's theme record, the L12.3 lane
  record, and the C12 verdicts — no capture stands yet,
  so the critic's capture is the first rendered
  evidence. In particular: the three standings render
  distinct on every face and a benched item never
  renders as on-hand, zero, or missing; every benched
  item stands with its basis and since date, dwell
  order inside each basis, and the basis-not-stated
  group stands as its own standing with its adjusted
  line Not stated; both kit reads stand together on
  the rendered face with the difference on exactly the
  bench lines and the adjustment inputs named; the
  damaged return lands both standings in the same act
  on the rendered surface, and the exit closes the
  dwell into the item's history with basis and author
  named; the disposition proposal performs nothing and
  carries CB-SF6 on its face; the served zeros and the
  fixture composition stand on the home face; D1's and
  D2's bounds stand on the faces as declared. Re-run
  the traces and the round-trip harness on the lane's
  tree.
- Lane B4, theme fidelity on first rendered evidence:
  grade against T15's theme record, the L12.4 lane
  record, and the C12 verdicts — no capture stands yet,
  so the critic's capture is the first rendered
  evidence. In particular: the priced target stands
  Blocked 3 at a cold open with exactly its three
  lines pinned and each shortfall whole, its
  derivation coverage and the CB-SF5 bound on its
  face; a declared kit target's chain equals the
  register's stated membership with its coverage
  stated; the in-passing re-statement stands inside
  the act panel in the same act as the count, with no
  report act anywhere in the document; the completable
  standing fires in the closing act itself and only on
  full served closure, a not-stated line holding its
  target open on the rendered face against a recorded
  count; line to target and target to line each
  resolve in one act on the rendered surfaces; the
  CB-SF2 bound stands on the face and no decision
  control stands anywhere in the document; Motor
  Transport's absence stands stated, never
  manufactured; D1's and D2's bounds stand as
  declared. Re-run the traces and the round-trip
  harness on the lane's tree.

### The re-land programme's standing as the wave leaves it

Of the head-to-head audit's eight step-6 surfaces: six
now stand re-landed (T25 Transcription Intake and T12
Count Tribunal, waves 1 and 2; T10 Events and T11 Audit
Programme, wave 3; T20 Bench and T15 Pin Propagation,
this wave), and four of the eight stand promoted into
the base `22f31aa` (T25, T12, T10, T11). Two surfaces
remain unbuilt on the new base: T17 Priority Matrix
and T13 Scan-to-Run. Lanes A4 and B4 stand landed and
awaiting the critic pass; no grading or promotion
stands in this act. CB-0 stands closed, unmoved by
this wave (both lane trees scan at 0 errors).

## Step 6, wave 4 — critic verdicts (pointer)

The fresh-context critic pass over this wave stands at
`rebase-wave4-verdicts.md` in this directory. Verdicts:
Lane A4 PROMOTE, Lane B4 PROMOTE, no convictions in
either lane; every burden in the readiness note stands
verified on the critic's own runs (traces and
round-trip harness re-run on both lane trees, scanners
at 0 errors — A4 1,114 checks, B4 1,114 — browser
drives of both surfaces as first rendered evidence,
Lane B4's derivation checked against the registers
directly, both lanes' persisted records read inside
the browser adapter store, both control censuses taken
by the critic). The trial union (A4 then B4 onto
`22f31aa`) composes with keep-both resolutions in the
four shared wiring files and verifies whole (scanner
1,126 checks / 0 errors, all nine harnesses ALL PASS,
both surfaces rendering on the union artifact);
promotion is the two merges in that order. CB-0 stands
closed, unmoved. As the verdicts leave it: six surfaces
re-landed, four promoted, T20 and T15 promotable as
they stand — six of eight promoted once the promotion
act lands. The merges themselves were not performed by
the critic.

## Step 6, wave 4 — promotion onto the moved base (re-priced)

The first promotion act under this wave's verdicts was
stopped before any merge landed: its ground check found
the base had moved under it. The ground stands as that
act verified it and this act inherits it: both lanes
PROMOTE, no convictions (`rebase-wave4-verdicts.md`),
the critic's trial union verified whole against base
`22f31aa`. Since the verdicts, F14's promotion landed
four merge commits on this worktree's local main —
round 14's lanes L14.1–L14.4 (T19 Loadout Solver, T22
Guardrails, T23 Blocked Closeout, T24 Logic Form, each
a first build on `22f31aa` wiring its own entries into
the same four shared files) — carrying main to
`c1aa801`. The coordinator ruled on the stopped act's
two forms: form (a) stands, re-priced onto current
main; form (b), a separate branch off `22f31aa`
reconciled later, is refused, and the fold order F14
established stands. This act is that re-priced
promotion. No push to the remote stands in it.

### The merges

Onto local main at `c1aa801`, in the verdicts' order,
as merge commits preserving both lanes' ancestry
(both lane tips verified ancestors of the promoted
base):

- Lane A4 (`a9fc139`, T20 Bench) merged first:
  `3fc6844`. Conflicts in three of the four shared
  wiring files (`package.json`,
  `src/core/ports/index.ts`, `src/core/routing.ts`);
  `UnifiedApp.tsx` auto-merged with the bench import,
  nav entry, and render line standing beside the
  round-14 entries. Every conflict hunk was a
  same-anchor keep-both insertion over the standing
  entries and was resolved in that form: the round-14
  script entries (loadout, guardrails, logic-form) and
  the round-14 port export (guardrails) retained, the
  bench entries added, the routing union's semicolon
  moved to `"bench"` as its last member.
- Lane B4 (`148c4a7`, T15 Pin Propagation / Targets)
  merged second: `daf462f`, the promoted base.
  Conflicts in exactly the four shared wiring files
  and nowhere else, every hunk a keep-both insertion,
  resolved in that form extended over the enlarged
  member list: `"targets"` anchored before
  `"audit-programme"` in the routing union and in
  `VALID_VIEWS` (the latter auto-merged in that
  position), `"bench"` standing after
  `"audit-programme"` with the union's semicolon on
  `"bench"` as the last member — both anchors'
  relative order preserved, adjusted only as the
  enlarged list requires. In `UnifiedApp.tsx` the
  targets import, nav entry, and render line stand
  beside the bench and round-14 entries; in
  `package.json` and `ports/index.ts` every standing
  entry is retained with the targets entries added.

No conflict beyond the four wiring files stood in
either merge, and no hunk inside them was other than
a keep-both insertion over the standing entries.

### Verification, as run on the promoted tree `daf462f`

Expectations measured on the union as run; the
critic's `22f31aa` trial-union figures stand as the
reference, not the expectation.

- `npm run build`: exit 0 (artifact
  `dist/tracker-app.html`, 3,099,610 bytes).
- `npm run check`: exit 0.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,174 checks, 0 errors** — CB-0 stands closed,
  unmoved. Reference: the critic's trial union on
  `22f31aa` read 1,126 checks, 0 errors; the enlarged
  count is the round-14 lanes and this wave standing
  in one tree.
- All thirteen harnesses ALL PASS, each on its first
  run, run sequentially: the standing set (round-trip
  — EAF 145 identity checks / 142 index entries,
  Motor Transport 6 / 4; workstate; db), the earlier
  waves' (intake EAF 32/32, Motor Transport 27/27;
  tribunal 33/33, 27/27; events 26/26, 4/4; audit
  12/12, 10/10), this wave's (bench 29/29, 28/28;
  targets 29/29, 20/20), and round 14's four
  (loadout EAF 22/22, Motor Transport 11/11;
  guardrails 27/27, 12/12; closeout 30/30, 30/30;
  logic-form 34/34, 34/34). No harness required the
  standalone re-run the verdicts' instrument note
  prices. Reference: the critic's union carried nine
  harnesses ALL PASS at the same per-harness figures
  for the nine it ran.
- Rendered spot checks (headless Chromium, fresh
  profile per surface, the promoted artifact served
  over HTTP): both wave-4 surfaces stand — the bench
  at `#/bench` with its extract counts whole
  (Present, available 15 · Absent 2 · Benched 8 ·
  Basis not stated 1), the target set at `#/targets`
  with the CB-SF2 bound on its face — beside round
  14's four surfaces on the same artifact (Loadout
  Solver, Guardrails, Blocked Closeout, Logic Form,
  each standing with its own face whole), and the
  navigation carries both wave-4 destinations beside
  the round-14 destinations.

### Programme standing

Of the head-to-head audit's eight step-6 surfaces,
six now stand re-landed and promoted in the base
`daf462f`: T25 Transcription Intake and T12 Count
Tribunal (waves 1 and 2), T10 Events and T11 Audit
Programme (wave 3), T20 Bench and T15 Pin Propagation
(this wave). T17 Priority Matrix and T13 Scan-to-Run
are the final wave. Round 14's four first builds
(T19, T22, T23, T24) stand promoted in the same base
by F14, ahead of this wave in the fold order.

## Step 6, wave 5 — readiness note (lanes A5 and B5, off daf462f)

Both lanes landed as local commits in their own
worktrees off the promoted base `daf462f`; nothing was
pushed and nothing landed to the remote. A
fresh-context critic pass follows on this note; no
grading or promotion stands in this act. CB-0 stands
closed on the base (wave 2 promotion); neither lane
touches its ground. This is the final wave of the
re-land programme: the two surfaces it lands are the
last two of the head-to-head audit's eight.

### Lane A5 — T17 Priority Matrix re-landed (branch r6-lane-a5, commit 666a735)

- Built on GC4's tree in GC4's view conventions: core
  acts in `src/core/matrix/matrix.ts` with the fixture
  composition in `src/core/matrix/fixtures.ts`, the
  home act at `#/priority-matrix`
  (`PriorityMatrixView.tsx`, port `useMatrix.ts`). The
  matrix is the surface: served centres and sections
  by the five work types, every cell carrying its
  standing number or its never standing and its
  capability standing, incapable cells blocked with
  their ground carried; no queue object stands on the
  build and no assignment act stands anywhere.
- The fixture composition stands in the L12.5 form:
  rows are the served kits and location sections (EAF:
  GM-1, GM-2, DCP-F83, VIPIR-L204 kits and the Tool
  room section; MT: HMMWV BII/COEI kit, repair parts
  kit, Maintenance bay 1, Vehicle stowage); served
  work is the register's 50 real EAF shortfall rows
  (0 MT) plus fixture rows in schema shapes for the
  other four work types (10 EAF, 6 MT). The round-12
  measured standings reproduce against the re-grounded
  registers with no disagreement and no figure forced:
  EAF 5 rows × 5 types, 25 cells, blocked 7 of 25;
  MT 4 × 5, 20 cells, blocked 12 of 20; scope sizes
  and shortage evidence recomputed from the registers
  by the harness.
- Weighted interactions: the authored cell change
  (Counts set to Never on the sole numbered capable
  centre per population — Tool room EAF, Vehicle
  stowage MT, each standing at 2 — landing in 2 acts
  with the session author, J. Okafor, Maintenance
  Control, and the date 2026-12-20 standing on the
  cell and appended last in the version record, old 2
  to Never; the exception read re-states in the same
  act, Counts joining the marked columns, the restated
  read equal to the recomputed read); the exception
  read itself (AWP follow-up stands marked Exception
  at load on both populations; MT shortage chase and
  cannibalisation processing stand Unstaffable on
  their column heads; a marked column's served work
  opens in place and return is to the matrix); the
  version record read as the hand-off artefact (seeded
  changes 3 EAF, 2 MT, in order, each with author,
  date, cell, and old and new values, the session
  change appended last). The blocked-cell attempt is
  exercised on both populations: the cell states its
  served ground and offers no number control.
- Bounds on the face, in the backlog's terms: CB-SF2
  stated on the core's face and rendered on the
  surface (no decision act — assign, dispatch,
  proceed, accept, waive, transfer, order — stands
  offered anywhere; the harness's control scan asserts
  none stands among the core's acts or the surface's
  controls; the authorship cell change is the build's
  only entry act).
- Persistence: every write (cell changes, version
  record appends) through the sanctioned path
  (`checkRecordWrite` guard, then
  `saveThroughAdapter`, snapshot under the
  population's own MOS namespace, key
  `matrix-<population>`); save and read-back proven
  whole on both populations with cross-namespace
  refusal; the harness's write-path source scan
  asserts no side-store name stands in the lane's
  files.
- Gate, as run: traces ALL PASS (EAF 27/27, Motor
  Transport 26/26, source scans 2/2; `npm run
  test:matrix`), all six of the theme's priced checks
  exercised, every fixture register fact asserted
  against the registers of record. `npm run build`
  and `npm run check` exit 0. Scanner on the lane's
  finalized tree: 1,190 checks, 0 errors — no new
  error from this lane's code. Round-trip harness
  ALL PASS whole.
- Divergences declared: D1, D2, and D3 carried in
  C12's accepted forms, restated in the core module's
  header and on the surface's faces (the D1, D2, and
  D3 bound lines stand rendered; the priority source
  per work type is named on the column panel's face),
  not re-decided. D1: capability computed from served
  scope evidence, its ground carried per blocked
  cell, no served capability record standing in
  either population. D2, with its bound: the rows and
  authored cells stand as a fixture extract over
  served scopes, retiring when the programme serves
  priority records. D3, with its caution: work
  priority composed as fixture where the schema shape
  carries none (shortfall by class: shipped_zero 1,
  awaiting_order 2, other 3; requisitions and AWP
  holds carry the schema's own priority field), the
  exception read consuming only the unified
  per-work-type list. No rendered-capture pass was
  run; none is priced at this weight.

### Lane B5 — T13 Scan-to-Run re-landed (branch r6-lane-b5, commit de22f9e)

- Built on GC4's tree in GC4's view conventions: core
  acts in `src/core/scan/scan.ts`, the home act at
  `#/scan` (`ScanView.tsx`, port `useScan.ts`). The
  scanned item is the surface: the route lands on the
  code entry alone — no home, index, queue, or search
  surface stands on the build, asserted by the
  harness's no-detour scan — and a held code opens its
  item whole in 1 act.
- Fixtures re-grounded against the registers with no
  disagreement: every briefed value confirmed. EAF
  main item ITM-00606 (etched EAF-00606, place
  LOC-037), part-number item ITM-00749 (part K-103,
  asserted unique), attach target ITM-00747 (part
  K200, place LOC-016), consumed part ITM-00755
  (place LOC-016), unpaired code EAF-99999; MT main
  item MT-00066, part-number item MT-00048 (part
  12340310, unique), attach target MT-00050 (part
  11676920, place LOC-MT-010), consumed part MT-00049
  (place LOC-MT-010), unpaired code MT-99999. Etched
  numbers ground by recomputing the register identity
  layer's own rule (the layer-3 assigned local number:
  namespace prefix from each register's settings plus
  the key's digits; none where a part number or NSN
  stands). The fixture procedure PROC-FIX-T13 stands
  one per population over its main item in the
  schema's requirement shapes: an inspection check; a
  part step naming the population's consumed part,
  its place from that item's own register row; a
  number step whose field "Final count at the gear"
  stands required. Its procedure reference stands not
  stated and its composition source stands on the
  work panel's face. The served zeros stand asserted:
  no custody, AWP-hold, count-session, or
  maintenance-event/requirement rows serve in either
  register, so custody stands not stated and served
  open work stands none, never a holder and never a
  zero.
- Weighted interactions: resolution by each code kind
  (register key, etched control number, part number
  each open the item whole in 1 act, on both
  populations); the unpaired-code fork in both arms
  (the attach arm names the duplicate it defends
  against whole before its act and opens the existing
  item with the code's attachment standing on its
  face, the code resolving to that item at its next
  entry; the found-item arm records name and place as
  written and stands as a proposal against the
  register; neither arm mints a register record, the
  register census re-read after the acts at 1,727 EAF
  and 80 MT, none added, no other item's standing
  changed); the gated procedure (work stands Not
  started before any step act and In progress from
  the inspection act, standing derived from the
  record's own acts with no status control anywhere;
  the part step consumes the part inline at quantity
  2 from its served place; completion attempted with
  "Final count at the gear" empty is refused, the
  refusal naming the field — "Completion refused:
  Final count at the gear stands empty." — and the
  work stands open in progress; with the field
  recorded at 5, the same work completes); the closed
  work read back at the item's next opening from the
  persisted record, the consumed part standing on the
  item's record with its place and quantity.
- Bounds on the face, in the backlog's terms: CB-SF2
  stated on the item face and the fork face (order,
  transfer, and accept not served, no decision act
  offered; IO-21 named as the CB-SF2 member behind
  the fork's proposal arm — no served act creates a
  register record, and neither fork arm mints one);
  the harness's control scan asserts no
  proceed/accept/waive/order/transfer/dispatch
  control stands on the build. The etched control
  number stands as a code on the item's face, never
  as its identity, which is its register key.
- Persistence: every write (work openings, step
  acts, completion, the fork's capture and attachment
  standings, closed-work history) through the
  sanctioned path (`checkRecordWrite` guard, then
  `saveThroughAdapter`, snapshot under the
  population's own MOS namespace, key
  `scan-<population>`); save and read-back proven
  whole on both populations with cross-namespace
  refusal, and the closed-work read-back reads from
  the persisted snapshot, not session memory; the
  harness's write-path source scan asserts no
  side-store name stands in the lane's files.
- Gate, as run: traces ALL PASS (EAF 29/29, Motor
  Transport 29/29, source scans 4/4 — write-path,
  CB-SF2 decision-control, no-status-control,
  no-detour; `npm run test:scan`), all six of the
  theme's priced checks exercised, every fixture
  register fact asserted against the registers of
  record. `npm run build` and `npm run check` exit 0.
  Scanner on the lane's finalized tree: 1,186 checks,
  0 errors — no new error from this lane's code.
  Round-trip harness ALL PASS whole (EAF 145 identity
  checks / 142 index entries; Motor Transport 6 / 4).
- Divergences declared: D1 and D2 carried in C12's
  accepted forms, restated on the core module's
  header, the fork face, and the item face, not
  re-decided. D1, bounded by CB-SF2: the attach arm
  stands as a working-state attachment in persisted
  capture through the sanctioned path, not a served
  register act (IO-21); no register record is created
  or altered by it. D2, a register fact: MT's etched
  control number stands equal to its register key, so
  the distinct-value etched form stands exercised on
  EAF only and the MT trace prices its etched check
  at that weight (resolution by the coincident value
  reports the register-key kind, asserted as such).
  The completion gate stands in the round-12 lane
  record's priced form (the required procedure field
  named in the refusal); the manufacturer/NSN gate
  form from C12's exercise of the item-record fields
  was not carried, the lane record's own form
  governing. No rendered-capture pass was run; none
  is priced at this weight.

### What the critic pass over this wave must verify

- Lane A5, theme fidelity on first rendered evidence:
  grade against T17's theme record, the L12.5 lane
  record, and the C12 verdicts — no capture stands
  yet, so the critic's capture is the first rendered
  evidence. In particular: the whole policy stands on
  one screen at desktop working size, every centre
  against every work type, each cell carrying its
  number or its never standing and its capability
  standing; a blocked cell carries no number and no
  editor on the rendered face and its attempt states
  the served ground; the authored change stands with
  author and date on the rendered cell and in the
  rendered version record, and the exception read
  re-states in the same act on the rendered matrix;
  the exception markings and the Unstaffable column
  heads are the computed read, matching a recompute
  from the served state; the version record reads as
  the hand-off artefact in order; no assignment,
  dispatch, or decision control stands anywhere in
  the document; and the D1, D2, and D3 bounds and the
  per-work-type priority sources stand on the faces
  as declared. Re-run the traces and the round-trip
  harness on the lane's tree.
- Lane B5, theme fidelity on first rendered evidence:
  grade against T13's theme record, the L12.6 lane
  record, and the C12 verdicts — no capture stands
  yet, so the critic's capture is the first rendered
  evidence. In particular: the cold open lands on the
  code entry alone, with no home, index, queue, or
  search surface or wording anywhere in the document;
  each code kind opens its item whole in 1 act on the
  rendered surface; the fork offers exactly its two
  arms, the attach arm naming its duplicate whole
  before its act, and neither arm mints a register
  record; work standing on the rendered face derives
  from the step acts with no status control anywhere;
  the completion refusal names the empty field on the
  rendered face and the same work completes once the
  field stands; the closed work and its consumed part
  (place and quantity) read back at the item's next
  opening from the persisted record; unstated
  standings render as not stated with no zero standing
  in; the CB-SF2 bound and D1's attachment standing
  stand on the faces as declared, and the MT etched
  check is priced at D2's weight. Re-run the traces
  and the round-trip harness on the lane's tree.

### The re-land programme's standing as the wave leaves it

Of the head-to-head audit's eight step-6 surfaces:
six stand re-landed and promoted into the base
`daf462f` (T25 Transcription Intake and T12 Count
Tribunal, waves 1 and 2; T10 Events and T11 Audit
Programme, wave 3; T20 Bench and T15 Pin Propagation,
wave 4), and the final two — T17 Priority Matrix and
T13 Scan-to-Run — stand re-landed in this wave,
landed and awaiting the critic pass. On this wave's
promotion, the audit's eight surfaces stand
re-landed and promoted whole, and step 6's surface
programme stands complete. What step 6 leaves
standing beyond the surfaces, as the record carries
it: the contract backlog's contracts stand in the
bounded forms the surfaces carry on their faces
(CB-SF2 and CB-SF5 to CB-SF11 unsatisfied as served
acts, their bounds stated per surface; CB-0 closed);
the rebase's publication step — the promoted base to
the remote — stands separately commissioned and not
performed by any wave; and the snapshot branches'
standing is as Act 6 leaves it. No grading or
promotion stands in this act.

> Amendment (wave-5 promotion act, 2026-12-20): the
> publication-step line above is stale and stands
> corrected here, its original text left as written.
> The publication act has since landed: the promoted
> base `daf462f` stands published on both channels as
> REBASE-daf462f, recorded in the Publication step
> section following this note. The wave-5 verdicts
> (`rebase-wave5-verdicts.md`) record the same note
> for this cure.

## Publication step — the promoted base published (both legs) — DONE

The separately commissioned publication every prior act
deferred to. The base published: local `main` in the
rebase working tree at `daf462f` (F14's promotion
`c1aa801` with the step-6 wave-4 promotion's merges
`3fc6844` and `daf462f` on top). Both legs executed and
verified in this act (2026-12-20).

### Leg 1 — GitHub: local main pushed to origin main

- Ancestry verified before pushing: the remote's main
  stood at `2bc3961` (checkpoint-002's published tree),
  an ancestor of the working tree's history (the tree
  was cloned from it). The push was a fast-forward,
  `2bc3961..daf462f`; no force was used on main.
- Remote main after the push:
  `daf462f665810657da6f566f81ca61beb3820093`. The
  register-snapshots branches stand unchanged beside it
  (eaf-7011 at `a0c5f2a`, motor-t-3521-3531 at
  `3358386`, per Act 6).
- Verified from the remote side: `ls-remote` reads
  `daf462f` at HEAD and `refs/heads/main`; a fresh
  scratch clone's tip is `daf462f` and its recursive
  tree listing hashes identically to the working
  tree's `main` (SHA-256
  `f6886286b005cd7fd0451cf1d1014c35b34ae081fa677ffb3aacd72597f2a2ff`
  on both faces). Scratch clone removed after.

### Leg 2 — Drive: the release channel, cut for the rebased repo

Published through the standing channel's partitioned
form (the "usmc-tracker releases" folder,
`1d4Dc_v1riZJK7WjXb646K_0BCeWwLtTp`; the rolling
`release-manifest.json`, `1rf3XWDIaUdwZrPtKDO6d3IpFuQWC5oGG`,
updated in place):

- Release identity: **REBASE-daf462f**, status current.
  Bundle `usmc-tracker--REBASE-daf462f.bundle`, 950,315
  bytes, SHA-256
  `fd786bdf9dac8715bb315220846e28c6f312d11d3f0d35526e9a38652cba2644`,
  full history of the working tree's standing refs:
  `main` at `daf462f` plus the eight standing lane
  branches (r14-lane-t19, r14-lane-t22, r14-lane-t23,
  r14-lane-t24, r6-lane-a3, r6-lane-a4, r6-lane-b3,
  r6-lane-b4), every tip recorded in the manifest
  section's `refs`. The section's `rebase_base` names
  `main` at `daf462f`, and its note carries the
  provenance: checkpoint-002 base plus the rebase's
  landed steps (pack re-grounding, the register-lock
  refresh, step-4 contracts, step-6 waves 1–4, F14).
- Partitioned form: 1 part of 950,315 bytes at the
  channel's 8,000,000-byte part size (under the
  10,000,000-byte cap; the rebased repo's history is
  compact beside the retired repo's). Part uploaded
  and verified against its Drive record (size + MD5),
  Drive ID `1Ery-UH-JzOnlyvIcoqk-pC4QF2km-eR-`. The
  published merge/split scripts stand beside the
  manifest, their folder copies verified standing
  (merge_release.py `1Litv0pamusAnbL9Sk8TVu5VRB1AJybLe`,
  split_release.py `1ADxw1sbe0oIeGQtsKyBaXFhRoOswgl8z`).
- End-to-end proof in the channel's standing form:
  the published `merge_release.py` reassembled the
  bundle from the part against the manifest, the
  whole-bundle SHA-256 verified, and a scratch fetch
  from the merged bundle matched the manifest's tips
  for all nine refs.
- Retention executed in its standing form: F12-960e752
  retired past the bound of 2, its three parts trashed
  by the publishing run and recorded in the manifest.
  Standing after the run: REBASE-daf462f (current,
  1 part) and F13-20dce62 (predecessor, 3 parts) —
  2 releases, 4 parts, no singular bundle, no Gemini
  return files standing.

### The tool adaptation (invocation, not form)

`tools/release_bundle.py` as it stands in the tracker
repo cannot run against the rebase working tree: it
derives its repo from its own path (the tracker repo)
and requires an `rN-fold` branch as the release's
second ref, and the new base carries no fold branch —
its folds land on `main`. Adaptation made, form
untouched: the three channel scripts stand copied into
the rebase working tree's `tools/` (untracked; a
bundle carries refs only, so the published tree is
unaffected), the channel state was seeded from the
tracker repo's `var/release-channel-state.json` so
the same folder, manifest, and release history carry
over, and the copied runner takes a `--refs` list
(main first) with `--release-id`, the section's
`rebase_base` naming `main`. Everything downstream of
ref selection — bundle, partition, per-part Drive
verification, the merge proof, the manifest update,
retention, the folder census — is the tool's standing
code, unmodified. From this act the working tree's
`var/release-channel-state.json` is the channel's
state of record (the channel now serves the rebased
repo); a mirror of the post-run state, the manifest,
and the release's local bundle and parts was copied
back to the tracker repo's `var/` in this act.

### The standing rule this act establishes

**Each fold's closing sequence on the new base ends
with this publication, in both legs:** the fold's
promoted `main` is pushed to origin `main` in the
usmc-tracker repo (fast-forward verified, remote-side
clone check), and a release is cut through the
channel's partitioned form from the rebase working
tree (bundle of `main` and its standing branches,
manifest entry naming the promoted tip and its
provenance, the merge proof, retention). F14's open
release leg (round-14-fold.md section 7) is closed by
this act; its pointer stands in the fold record.

## Step 6, wave 5 — critic verdicts (pointer)

The fresh-context critic pass over this wave stands at
`rebase-wave5-verdicts.md` in this directory. Verdicts:
Lane A5 PROMOTE, Lane B5 PROMOTE, no convictions in
either lane; the wave's promoted base is the union of
both lanes (two sequential merges onto `daf462f`, Lane
A5 then Lane B5, with keep-both resolutions in exactly
three shared wiring files, verified whole by the critic
in a scratch worktree: build and check green, scanner
1,202 checks / 0 errors, all eleven harnesses ALL PASS,
browser drives on the lane artifacts and the union
clean — Lane A5's matrix and exception read verified on
the rendered faces, Lane B5's fork, gate, and read-back
verified on the rendered faces and in the persisted
snapshot read directly). **On this wave's promotion the
audit's eight surfaces stand re-landed and promoted
whole, and step 6's surface programme stands complete.**
CB-0 stands closed, unmoved (0 errors on every
finalized tree in the wave). Two bounds stand recorded
in the verdicts, neither holding the promotion: the
fresh-load restore bound on the step-6 port form as a
whole (a priced load-on-mount cure over every step-6
port), and Lane A5's one-screen blemish at the 1560x950
capture size with its priced cure. The verdicts also
note, for this record's cure at promotion, that the
wave-5 readiness note's publication-step line is stale:
the publication act has since landed (REBASE-daf462f on
both channels, recorded above). The merges themselves
were not performed by the critic.

## Step 6, wave 5 — promotion (the merges, performed)

Both lanes promoted onto `daf462f` in the verdicts'
order, as merge commits preserving both lanes'
ancestry (both lane tips verified ancestors of the
promoted base):

- Base: `daf462f`. One ground note: when the act
  opened, local `main` stood at a worktree-trim
  auto-commit (`6035f1a`) on top of `daf462f` carrying
  only the publication act's channel files (the three
  copied release scripts, the channel state, and the
  REBASE-daf462f bundle and part under `var/`), no
  programme content. `main` was reset to `daf462f`
  (mixed) before merging; those files stand on disk
  untracked, as they stood before the trim commit, and
  the publication leg below used them in that form.
- Merge 1: Lane A5 (`r6-lane-a5` @ `666a735`, T17
  Priority Matrix) as merge commit `309a8b6`. No
  conflicts (9 files, 1,578 insertions).
- Merge 2: Lane B5 (`r6-lane-b5` @ `de22f9e`, T13
  Scan-to-Run) as merge commit `6ade957`. Conflicts
  in exactly the three shared wiring files the
  verdicts named, and nowhere else;
  `src/core/ports/index.ts` auto-merged with both
  ports standing. Every conflict hunk was a
  same-anchor keep-both insertion of each lane's own
  line, resolved in that form:
  - `package.json`: the `test:matrix` and `test:scan`
    script lines both stand, in lane order.
  - `src/core/routing.ts`: the view union carries
    `"priority-matrix"` then `"scan"`, the semicolon
    on `"scan"` as the last member; `VALID_VIEWS`
    carries both entries in the same order.
  - `src/themes/g-c4-unified/UnifiedApp.tsx`: the nav
    entries and the view branches both carry Priority
    Matrix then Scan; both imports stand.
- **Promoted base: `6ade957`**
  (`6ade9579db4852eafd6c43c805f5643d8fefbb5f`, local
  `main` in the rebase worktree).

Verification of the promoted tree whole, re-run as
this act's own evidence (2026-12-20):

- `npm run build`: exit 0 (artifact
  `dist/tracker-app.html`, 3,152,681 bytes — the
  critic's trial-union figure exactly).
- `npm run check`: exit 0.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,202 checks, 0 errors** — the expected standing;
  CB-0 stands closed, unmoved.
- All eleven harnesses ALL PASS, each on its first
  run, run sequentially: round-trip (EAF 145 identity
  checks / 142 index entries; Motor Transport 6 / 4),
  workstate, db, intake (EAF 32/32, Motor Transport
  27/27), tribunal (33/33, 27/27), events (26/26,
  4/4), audit (12/12, 10/10), bench (29/29, 28/28),
  targets (29/29, 20/20), matrix (EAF 27/27, Motor
  Transport 26/26), scan (EAF 29/29, Motor Transport
  29/29). Round 14's four harnesses, standing in the
  same tree, also ALL PASS (loadout 33 pass / 0 fail;
  guardrails 27/27, 12/12; closeout 30/30, 30/30;
  logic-form 34/34, 34/34).
- Rendered spot checks (headless Chromium, fresh
  profile per surface, the promoted artifact served
  over HTTP, 1920x1080): the matrix at
  `#/priority-matrix` renders its 5 rows by 5 work
  types with 7 blocked cells standing "Blocked — no
  served scope", the CB-SF2 bound and the D1 to D3
  bound lines on the face, the AWP follow-up
  exception marking standing; the scan surface at
  `#/scan` lands on the code entry alone (one Item
  code field, one Open item act, the served zeros
  stated on the entry face); the navigation carries
  both destinations. Captures:
  `rebase-captures/promotion-wave5-priority-matrix-1920x1080.png`,
  `rebase-captures/promotion-wave5-scan-1920x1080.png`.

Every standing matches the critic's trial-union
numbers; no divergence was found and none was
adjusted to match.

### Bounds carried as priced follow-ups

The two bounds the verdicts recorded against the
step-6 port form stand carried here as priced
follow-ups; neither held this promotion, for the
reasons the verdicts state:

1. **The fresh-load restore bound** (verdicts
   section 3, item 1): every step-6 port initializes
   its state from the fixture composition and persists
   each act through the sanctioned path, but no port
   loads the persisted snapshot on a fresh page load,
   so a reloaded surface renders the fixture standings
   while the snapshot in the adapter store carries the
   session's acts whole. The bound stands against the
   step-6 port form as a whole (the wave-3 and wave-4
   ports stand in the identical form), not against
   either lane of this wave. Priced cure, one leg per
   port: a load-on-mount read of the population's
   snapshot through the adapter, the loaded state
   standing where the fixture-initialized state stands
   now, proven by a reload drive per surface. The cure
   is a programme act over every step-6 port.
2. **Lane A5's one-screen blemish at 1560x950**
   (verdicts section 3, item 2): the matrix grid whole
   stands on one screen at 1920x1080 on both
   populations; at 1560x950 the grid's last row falls
   about 100px below the fold, the overflow being the
   face's own standing lines above the grid. Priced
   cure, for whichever later pass touches the view:
   compact the head block above the grid (the bound
   lines in a tighter face) until the grid's bottom
   stands inside 950px at 1560 wide. Carried on the
   wave-2 precedent for a rendered blemish carried
   with its cure; it convicts nothing.

### Programme standing

**Step 6's surface programme stands complete.** The
head-to-head audit's eight step-6 surfaces stand
re-landed and promoted whole in the base `6ade957`:
T25 Transcription Intake and T12 Count Tribunal
(waves 1 and 2), T10 Events and T11 Audit Programme
(wave 3), T20 Bench and T15 Pin Propagation (wave 4),
and T17 Priority Matrix and T13 Scan-to-Run (this
wave). What step 6 leaves standing beyond the
surfaces is as the record carries it: the contract
backlog's contracts in the bounded forms the surfaces
carry on their faces (CB-SF2 and CB-SF5 to CB-SF11
unsatisfied as served acts, their bounds stated per
surface; CB-0 closed), and the fresh-load restore
bound above as a priced programme act over the
step-6 ports.

### Publication (the standing closing step, both legs)

- **Leg 1 — GitHub:** ancestry verified first
  (`daf462f` an ancestor of `6ade957`; the remote's
  main stood at `daf462f`), then a fast-forward push,
  `daf462f..6ade957`, no force. Remote main after the
  push: `6ade9579db4852eafd6c43c805f5643d8fefbb5f`.
  Verified from the remote side: a fresh scratch
  clone's tip is `6ade957` and its recursive tree
  listing hashes identically to the working tree's
  `main` (SHA-256
  `82ff2952e3473d33aea8da71dc08a2ece02e5b5068fb42e8a095ff49dcf8ff5e`
  on both faces). Scratch clone removed after. The
  register-snapshots branches stand unchanged beside
  it (eaf-7011 at `a0c5f2a`, motor-t-3521-3531 at
  `3358386`, per Act 6).
- **Leg 2 — Drive release channel:** release identity
  **REBASE-6ade957**, status current. Bundle
  `usmc-tracker--REBASE-6ade957.bundle`, 994,332
  bytes, SHA-256
  `64b31fe9200bd062b30a1ba5b27d0474b8cb5713ade2ba78e400385d31641842`,
  carrying the standing refs at their tips: `main`
  `6ade957`, `r6-lane-a3` `bc597a9`, `r6-lane-a5`
  `666a735`, `r6-lane-b3` `a9dbd9d`, `r6-lane-b4`
  `b2a3a9d`, `r6-lane-b5` `de22f9e` (the manifest
  section's `refs` carries the full hashes; its
  `rebase_base` names `main` at `6ade957`).
  Partitioned form: 1 part of 994,332 bytes at the
  channel's 8,000,000-byte part size, uploaded and
  verified against its Drive record, Drive ID
  `1N4O2nDLXAEPe5QCTqA2aKkj8J0qRBJMM`. End-to-end
  proof in the channel's standing form: the published
  `merge_release.py` reassembled the bundle from the
  part against the manifest, the whole-bundle SHA-256
  verified, and a scratch fetch from the merged bundle
  matched the manifest's tips for all six refs.
  Retention executed in its standing form:
  F13-20dce62 retired past the bound of 2. Standing
  after the run: REBASE-6ade957 (current, 1 part) and
  REBASE-daf462f (predecessor, 1 part) — 2 releases,
  2 parts, no singular bundle, no Gemini return files
  standing. A mirror of the post-run state, the
  manifest, and the release's local bundle and parts
  was copied back to the tracker repo's `var/` in
  this act, as the publication act's form carries it.

## The fresh-load restore bound — cure landed (lane branch `r6-restore-cure`)

The bound as recorded in the wave-5 verdicts (section 3,
item 1) and carried above as a priced follow-up: every
step-6 port persisted its acts through the sanctioned
path and the adapter snapshot carried them whole, but no
port loaded its snapshot on a fresh page load, so a
reloaded surface rendered the fixture standings. The
cure is landed on the lane branch `r6-restore-cure` off
the promoted base `6ade957`. No push in this act;
promotion and publication follow the standing critic
form if commissioned.

### The survey (every port standing on the promoted base)

Eleven ports persist through `saveThroughAdapter` and
carry persisted acts a reload should restore; all
eleven stand in the cure:

- Wave 1: T25 Transcription Intake (`useIntake`,
  snapshot keyed `intake-<period id>`).
- Wave 2: T12 Count Tribunal (`useTribunal`, keyed
  `tribunal-<session id>`).
- Wave 3: T10 Events (`useEvents`, keyed
  `events-<population>`).
- Wave 4: T20 Bench (`useBench`, keyed
  `bench-<population>`) and T15 Pin Propagation
  (`useTargets`, keyed `targets-<population>`).
- Wave 5: T17 Priority Matrix (`useMatrix`, keyed
  `matrix-<population>`) and T13 Scan-to-Run
  (`useScan`, keyed `scan-<population>`).
- Round 14's four: T19 Loadout Solver (`useSolver`,
  keyed `solver-<population>`; the persisted record is
  the decision record only, the steering constraints
  standing outside it as the persist form carries
  them), T22 Guardrails (`useGuardrails`, two snapshots
  per population, `guardrails-<population>` and
  `guardrails-quality-<population>`), T23 Blocked
  Closeout (`useCloseout`, keyed
  `closeout-<parent id>`), T24 Logic Form
  (`useLogicForm`, keyed `logic-form-<population>`).

Outside the cure, named with grounds:

- T11 Audit Programme (`useAudit`) records nothing: the
  port carries read state only and no persistence call
  stands in it, as its header states and the trace
  harness's no-entry census measures. No snapshot
  stands for a reload to restore.
- The waveA forms (triage inbox, FSMAO packet, custody
  and turnover, via `core/waveA/packRecords.ts`) already
  load on mount: their record lists read through
  `loadState`, which loads the pack's snapshot through
  the adapter on first read, and their ports reload
  those lists in a mount effect. They never stood
  under the bound. Print Studio persists no record
  (no write path stands in its port) and stands outside
  on the same ground as the audit form.

### The cure's form (the port form's own shape, shared)

Three pieces, each in the home the form already keeps:

1. The contract's read mirror: `loadThroughAdapter` in
   `src/core/contracts/persistence.ts`, beside
   `saveThroughAdapter`. It loads a snapshot through
   the boundary StorageAdapter under its key and stands
   only when the envelope exists and its MOS namespace
   is the adapter's own; where no snapshot stands it
   returns null.
2. One state-from-snapshot constructor per core,
   beside its snapshot-of: `intakeStateFromSnapshot`,
   `tribunalStateFromSnapshot`,
   `eventsStateFromSnapshot`, `targetsStateFromSnapshot`,
   `matrixStateFromSnapshot`, `solverStateFromSnapshot`,
   `guardrailsStateFromSnapshots` (the two streams
   restoring from their own snapshots),
   `closeoutStateFromSnapshot`,
   `logicStateFromSnapshot`. Bench and scan already
   carried theirs (`benchStateFromSnapshot`,
   `scanStateFromSnapshot`, priced by their harnesses'
   read-back legs); the cure completes the set in the
   same form.
3. One shared load-on-mount leg for the ports:
   `useSnapshotRestore` in
   `src/core/ports/useSnapshotRestore.ts`, called once
   per port in the identical shape. On mount it reads
   each population's snapshot through an adapter created
   for that population's MOS namespace and, where a
   snapshot stands, the restored state stands where the
   fixture-initialized state stands. Where none stands,
   the fixture standings stand exactly as before. A
   population whose state an act has already moved in
   the session is never overwritten (the leg replaces a
   state only while it is still the initial object).
   The next surface inherits the cured form by taking
   the same three pieces.

### Reload proof, per surface

Drives in the standing rendered-evidence form (headless
Chromium, fresh profile per surface, the cured build's
artifact served over HTTP): a priced act, a whole page
reload, and the act's standing asserted on the reloaded
face, which can render it only from the restored
snapshot. Eleven surfaces, eleven PASS. Evidence filed
per surface under `webapp-loop/reload-drives/`.

- T25 Intake: proposal P-EAF-9 rejected verbatim; after
  reload its queue standing stands Rejected.
- T12 Tribunal: ITM-00747 counted 1 by Custodian; after
  reload the line stands "Counted 1, by Custodian".
- T10 Events: ITM-00747 counted 3 on the event's staging
  session; after reload the staged column stands 3.
- T20 Bench: ITM-00748 returned in condition
  Serviceable; after reload it stands absent from the
  Custody returns list. (The item stands as a custody
  row and kit member, not a bench entry, so no Item
  standing face opens for it; the history-face leg is
  recorded in the surface's evidence file as not
  reachable for this item, not as passed.)
- T15 Targets: KIT-DCP-F83 declared; after reload it
  stands in the target set and the declare strip stands
  one button shorter.
- T17 Matrix: Tool room / Counts set to Never; after
  reload the version record carries the change as its
  fourth row (Tool room · Counts, 2 to Never, J. Okafor,
  Maintenance Control, 2026-12-20) and the cell stands
  Never — the bound's own priced instance, cured.
- T13 Scan: work on ITM-00606 run whole and completed
  (inspection acted, ITM-00755 consumed at 2, final
  count 5); after reload the closed work
  WRK-T13-ITM-00606 stands on the item's record with
  its final count — the bound's second priced instance,
  cured.
- T19 Solver: candidate SET-1 applied; after reload the
  decision record carries DEC-EAF-1 whole.
- T22 Guardrails: an entry on ITM-00750 entered whole
  and committed from review (Issue 3, by Custodian,
  standing open, In band); after reload the operational
  record carries it beside the fixture's open-at-load
  entry, undisturbed.
- T23 Closeout: session CO-FIX-EAF-A closed incomplete
  with its reason; after reload the follow-on stands
  with "Reload drive reason" attached.
- T24 Logic Form: the container-standing question
  answered; after reload the form stands re-stated at
  the next question ("Any shortages?"), as the act left
  it.

First-pass drive defects, recorded as such: four
scenarios failed their first run on drive-script
grounds only (a wait text the face does not carry, a
table scope that caught a summary row, a first event
carrying no scoped line) and passed whole on the
corrected second run; the scan and closeout restore
assertions had already passed inside their first runs.
No surface's restore failed in any run.

### Gates on the cured tree

- `npm run check` (typecheck, lint, offline-file build)
  exit 0; artifact 3,156,092 bytes.
- Scanner: 1,206 checks, 0 errors (the promoted base's
  trial union read 1,202; the cure's new files add
  checks and no errors). CB-0 stands closed.
- Every harness in the tree passing whole, unmodified:
  round-trip, workstate, db, intake (60), tribunal
  (61), events (32), audit (24), bench (59), targets
  (52), matrix (55), scan (62), loadout (33),
  guardrails (42), closeout (61), logic-form (69).
  No harness change was needed: the harnesses exercise
  the cores at adapter level, and no fixture-at-open
  expectation in any harness reads through a port's
  mount, so the restore changes no harness's ground.
  No assertion was weakened anywhere in this act.

The bound stands cured on the lane branch. What remains
is the standing sequence, not performed here: a critic
pass over the lane, promotion onto local main, and
publication by the standing closing form.

## Fresh-load restore cure — critic verdicts (pointer)

The fresh-context critic pass over the restore cure
stands at `rebase-restore-verdicts.md` in this
directory. Verdict: the lane **PROMOTE**, no
convictions. The critic verified the shared shape in
source (one `loadThroughAdapter` read mirror, eleven
state-from-snapshot constructors, one
`useSnapshotRestore` leg called identically by all
eleven ports; the T11 Audit and waveA exclusions
holding on their grounds), reproduced the restore on
its own reload drives in fresh profiles (both priced
instances, Matrix's version record and Scan's closed
work, plus Tribunal and Targets of its choosing — four
of four PASS, each standing confirmed against the
snapshot read directly in the browser's adapter store),
verified the no-snapshot case unchanged on fresh
profiles, graded the session guard sound on its form,
and graded the bench evidence limit an honest record.
Gates re-run by the critic on the lane tree: check
exit 0, scanner 1,206 checks / 0 errors, all fifteen
harnesses ALL PASS unmodified (no harness file stands
in the lane's diff). Promotion recommended as a single
merge of `r6-restore-cure` (`41fbb9d`) onto `6ade957`,
closed by the standing two-leg publication as wave
5's was. The merges and the publication were not
performed by the critic.
