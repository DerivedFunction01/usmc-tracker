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

## Fresh-load restore cure — promotion and publication

The promotion stands performed. **Promoted base:
`0c4e69e`** (`0c4e69e309285ce639a4eed2151a3f30762dc6a7`),
local `main` in the rebase working tree, formed by one
merge commit of `r6-restore-cure` (`41fbb9d`) onto
`6ade957`, the lane commit's ancestry preserved, no
conflicts. **The fresh-load restore bound stands cured
on the promoted base, stated plainly:** the bound the
wave-5 verdicts recorded against the step-6 port form
as a whole — every port persisting its acts through the
sanctioned path while no port loaded its snapshot on a
fresh page load — is closed on this base by the
load-on-mount leg the cure landed and the critic's own
reload drives verified (both priced instances, Matrix's
version record and Scan's closed work, plus Tribunal
and Targets, four of four against the snapshots read
directly in the browser's adapter store;
`rebase-restore-verdicts.md`).

### Verification, re-run whole on the merged tree

Every standing at the lane's and the critic's figures;
no divergence:

- `npm run build` exit 0; artifact
  `dist/tracker-app.html` 3,156,092 bytes, the lane's
  figure exactly. `npm run check` exit 0.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,206 checks, 0 errors**. CB-0 stands closed,
  unmoved.
- All fifteen harnesses ALL PASS unmodified, each on
  its first run, run sequentially: round-trip (EAF 145
  identity checks / 142 index entries, Motor Transport
  6 / 4), workstate, db, intake (60), tribunal (61),
  events (32), audit (24), bench (59), targets (52),
  matrix (55), scan (62), loadout (33), guardrails
  (42), closeout (61), logic-form (69).

### Publication (the standing closing step, both legs)

- **Leg 1 — GitHub:** ancestry verified first
  (`6ade957` an ancestor of `0c4e69e`; the remote's
  main stood at `6ade957`), then a fast-forward push,
  `6ade957..0c4e69e`, no force. Remote main after the
  push: `0c4e69e309285ce639a4eed2151a3f30762dc6a7`.
  Verified from the remote side: a fresh scratch
  clone's tip is `0c4e69e` and its recursive tree
  listing hashes identically to the working tree's
  `main` (SHA-256
  `254e96860c04c24fa813fc610bc23ae2d941e31da990c8b2441a11bfe4b2d3a2`
  on both faces). Scratch clone removed after. The
  register-snapshots branches stand unchanged beside
  it (eaf-7011 at `a0c5f2a`, motor-t-3521-3531 at
  `3358386`).
- **Leg 2 — Drive release channel:** release identity
  **REBASE-0c4e69e**, status current. Bundle
  `usmc-tracker--REBASE-0c4e69e.bundle`, 1,007,063
  bytes, SHA-256
  `2d13c957e6392fd262acc2e1065df6fe74a9b97bb8d170d2538bbf50b1adec16`,
  carrying the standing refs at their tips: `main`
  `0c4e69e`, `r6-lane-a3` `bc597a9`, `r6-lane-a5`
  `666a735`, `r6-lane-b3` `a9dbd9d`, `r6-lane-b4`
  `b2a3a9d`, `r6-lane-b5` `de22f9e`, `r6-restore-cure`
  `41fbb9d` (the manifest section's `refs` carries the
  full hashes; its `rebase_base` names `main` at
  `0c4e69e`). Partitioned form: 1 part of 1,007,063
  bytes at the channel's 8,000,000-byte part size,
  uploaded and verified against its Drive record,
  Drive ID `1aR5R852WU2aq4myUKvfFDgoHjMn2E01x`.
  End-to-end proof in the channel's standing form: the
  published `merge_release.py` reassembled the bundle
  from the part against the manifest, the whole-bundle
  SHA-256 verified, and a scratch fetch from the merged
  bundle matched the manifest's tips for all seven
  refs. Retention executed in its standing form:
  REBASE-daf462f retired past the bound of 2. Standing
  after the run: REBASE-0c4e69e (current, 1 part) and
  REBASE-6ade957 (predecessor, 1 part) — 2 releases,
  2 parts, no singular bundle, no Gemini return files
  standing. A mirror of the post-run state, the
  manifest, and the release's local bundle and parts
  was copied back to the tracker repo's `var/` in
  this act, as the publication act's form carries it.

The one remaining priced follow-up from the wave-5
verdicts, Lane A5's 1560×950 one-screen blemish with
its compact-the-head-block cure, is untouched by this
act and stands as it stood.

## Vercel viewing deployment — pack-loading finding (2026-12-20)

The deployment (project `usmc-tracker`, production
URL https://usmc-tracker.vercel.app, source tip
`0c4e69e`, login as derivedfunction) serves the static
rebased build; a live render check found it booting
whole with the Motor T vehicle assets in the Home
queues but the header at "No pack loaded" in a fresh
profile, Register and Place empty until a records
pack is imported. The pack-loading investigation
stands as follows, and its staging cure is
**superseded before landing** by the owner's
direction (2026-12-20 16:55 EST) that the deployment
be the Postgres-backed checkpoint application
presenting the Motor T persona; the corrective
deployment runs as its own act, and no pack files
were staged and no redeploy of the static build was
made under this finding.

- Loading paths as found, in the current build: a
  records pack enters only as bytes handed to
  `store.loadRecordsPack` (hash-verified against its
  `records-manifest.json`) by one of three callers —
  the Packs panel's file import (`.zip`, through
  `usePacks`), the restore of a previously imported
  working state from this browser's storage at init,
  or the programmatic `window.TrackerApp` API (the
  round-trip harness's driver form). The asset pack
  enters by the same three forms. No boot-time
  bundled snapshot, no same-origin served fetch, and
  no URL parameter loads a pack (the URL parameters
  carry polarity and motion only). The Register,
  Place, and sibling register surfaces are pack-gated
  ("Import a records pack to open the register"); the
  re-landed surfaces carry fixture standings and do
  not hydrate from a pack.
- The tree's `packs/motor_t/` and `packs/eaf/` are
  MOS pack directories (manifest plus register CSVs
  / spatial assets), not records packs; no
  records-pack zip and no Motor T base database
  stands in the published tree. Records packs stand
  only from the package build (the retired repo's
  `flavors/static/packs/` and the handoff package).
- Verified against the deployed artifact
  (`0c4e69e`), headless Chromium in a fresh state,
  through the app's own API: the Motor Transport
  records pack loads whole (80 items, header
  "motor-transport · 80 items"; its asset pack loads
  carrying 0 payloads), and the EAF records pack
  likewise (1,727 items, header "eaf · 1,727 items";
  its asset pack caches the 10 wanted payloads). The
  gap on the deployment was therefore never pack
  validity; it is the absence of any served or
  boot-time load leg in the static build's form.

## Home defect cure set — fold and publication

The home defect register's cure set stands folded and
promoted. **Promoted base: `4eba731`**
(`4eba73126d63701422509443eec94e27c242d28c`), local
`main` in the rebase working tree, formed over
`c682e3b` (the trim auto-commit over `0c4e69e`) in
the register's priced composition: merge `0d11fbf`
carrying the stack on `r6-lane-c-packs-first-run` in
its standing order (Lane C `f13a7d9`, packs panel and
first run; Lane A `521ceb5`, shell cure; Lane C
`15d0ba0`, shared import inputs tagged by pack kind;
Lane D `51acffe`, cross-surface census cure), then
merge `da28efa` carrying Lane B `792532d` on
`r6-lane-b-navigation-model` (the grouped navigation
model) folding last, each lane commit's ancestry
preserved, no conflicts. The critic's one bound
rides inside the fold as the fold's own tidy commit
`4eba731` on top of the merges: the three stylesheet
comments naming dropped forms ("Field Ops HUD",
"Desktop Keyboard Desk inline Item Detail
inspector", "P2-3: Operator / EDIPI input padding")
struck where they stood over the surviving rules in
`src/themes/g-c4-unified/gc4.css`, three lines, no
rule touched. **The register's 22 rows stand cured
on the promoted tree** (the fold record stands in
`home-defect-register.md`'s cure section;
`home-defect-verdicts.md` carries the critic's
PROMOTE for all four lanes and the set, no
convictions).

### Verification, re-run whole on the merged tree

Every standing at the critic's figures; the one
movement is the tidy's, accounted on its face:

- `npm run build` exit 0; `npm run check` exit 0.
  Artifact `dist/tracker-app.html` 3,154,022 bytes:
  the critic's graded figure 3,154,151 less exactly
  129 bytes, the three struck comment lines at 20,
  57, and 52 bytes with their newlines, and nothing
  else.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,214 checks, 0 errors**, the critic's figures.
  CB-0 stands closed, unmoved.
- All fifteen harnesses passing whole, unmodified:
  round-trip (EAF 145 identity checks / 142 index
  entries, Motor Transport 6 / 4), workstate, db,
  intake (60), tribunal (61), events (32), audit
  (24), bench (59), targets (52), matrix (55), scan
  (62), loadout (33 pass, 0 fail, in its own form),
  guardrails (42), closeout (61), logic-form (69).
  No harness file stands in the stack's or the
  fold's diff.

### Publication (the standing closing step, both legs)

- **Leg 1 — GitHub:** ancestry verified first
  (remote main stood at `0c4e69e`, an ancestor of
  the fold through `c682e3b`), then a fast-forward
  push, `0c4e69e..4eba731`, no force. Remote main
  after the push: `4eba73126d63701422509443eec94e27c242d28c`.
  Verified from the remote side: a fresh clone of
  origin's tip is `4eba731` and its recursive tree
  listing hashes identically to the working tree's
  `main` (SHA-256
  `cc4bae83ff8164c491703db2fb9c5753d40eee5cea1ddd292fd6656cb8f95d7d`
  on both faces). Scratch clones removed after. The
  register-snapshots branches stand unchanged beside
  it (eaf-7011 at `a0c5f2a`, motor-t-3521-3531 at
  `3358386`).
- **Leg 2 — Drive release channel:** release
  identity **REBASE-4eba731**, status current.
  Bundle `usmc-tracker--REBASE-4eba731.bundle`,
  2,180,149 bytes, SHA-256
  `2736410367190a40b264536ab4d4e52778ca21f74cb3b19c411610cd59842c6b`,
  carrying the standing refs at their tips: `main`
  `4eba731`, `r6-lane-a3` `bc597a9`, `r6-lane-a5`
  `666a735`, `r6-lane-b3` `a9dbd9d`, `r6-lane-b4`
  `b2a3a9d`, `r6-lane-b5` `de22f9e`,
  `r6-restore-cure` `41fbb9d`,
  `r6-lane-c-packs-first-run` `51acffe`,
  `r6-lane-b-navigation-model` `792532d` (the
  manifest section's `refs` carries the full hashes;
  its `rebase_base` names `main` at `4eba731`).
  Partitioned form: 1 part of 2,180,149 bytes at the
  channel's 8,000,000-byte part size, uploaded and
  verified against its Drive record, Drive ID
  `1xR71QWKXzW865rU8gRGRNpkA_1svrELA`. End-to-end
  proof in the channel's standing form: the
  published `merge_release.py` reassembled the
  bundle from the part against the manifest, the
  whole-bundle SHA-256 verified, and a scratch
  fetch from the merged bundle matched the
  manifest's tips for all nine refs. Retention
  executed in its standing form: REBASE-6ade957
  retired past the bound of 2. Standing after the
  run: REBASE-4eba731 (current, 1 part) and
  REBASE-0c4e69e (predecessor, 1 part) — 2 releases,
  2 parts, no singular bundle, no Gemini return
  files standing. A mirror of the post-run state,
  the manifest, and the release's local bundle and
  parts was copied back to the tracker repo's `var/`
  in this act, as the publication act's form carries
  it. One ground note: four earlier lane branches
  (a3, a5, b3, b5) and `r6-restore-cure` no longer
  stood as local branches when the release was cut
  (their commits stand in main's ancestry); the
  local refs were recreated at exactly the tips the
  prior manifest records, so the bundle's ref set is
  the standing set, unchanged in identity.

## Corrective deployment — checkpoint-009 on Postgres, verified 2026-12-20

The corrective deployment act (owner direction
2026-12-20 16:55 EST: the deploy uses Postgres, the
persona is Motor T, the MT data stands in it) was
interrupted by a runtime restart mid-verification
and resumed; its completion report never reached
the coordinator. This section is the deployment's
record, completed by a verification act on
2026-12-20 ~17:31 EST from the Vercel side, the
deployment workspace, and the live URL.

Identity as established. The deployed tree is
checkpoint-009's: the workspace
~/workspace/eaf-inventory-research/cp009-deploy
carries RELEASE-MANIFEST.json with release_id
EAF-RELEASE-20261220-R9-checkpoint-009, version
3.2.0, base checkpoint-008. The production
deployment standing on project usmc-tracker is
dpl_FCQ9DwUgci15NtpQZ999QviBrWQi, created
2026-12-20 22:12:10 UTC (17:12 EST), status Ready,
aliased to https://usmc-tracker.vercel.app. The
production URL serves 2,336,555 bytes whose
SHA-256 is identical to the workspace's
dist-hosted/index.html, the checkpoint's hosted
build output. The static deployment it replaced
(0c4e69e's artifact, 3,154,022 bytes) no longer
stands at the URL.

Database form. The project's store is
usmc-tracker-db, product Neon (Vercel Postgres),
status available, connected to project
usmc-tracker; the production environment carries
the Neon/Postgres configuration set (POSTGRES_URL,
POSTGRES_PRISMA_URL, DATABASE_URL and companions)
plus the application's DEMO_* and DEFAULT_PACK_ID
settings. No credential values are recorded here.

Verification as run (API and served-face legs,
2026-12-20 ~17:31 EST). GET /api/health returns
status ok, version 3.2.0, pack_id motor-t, mos_id
MOTOR-T, store_backend postgres-pooled,
demo_read_only true. GET /api/packs names motor-t
the default pack ("Motor Transport / HMMWV Fleet
Showcase", inventory_count 612) with the EAF pack
standing second at its own counts. GET
/api/inventory returns all 612 Motor T rows;
vehicle archetypes stand in the served rows
(HMMWV cargo 14, HMMWV armored 8, HMMWV command 6,
MTVR 16, JLTV 8, among the rest). GET /api/state
serves the server-side working state for the
motor-t pack (seeded 2026-12-20T22:00:00Z, version
1, base hash matching the health response), and
/api/triage serves 11 OPEN holds from the same
store: the data path is the application's own API
over the Postgres store, not an embedded bundle.

One leg stands outstanding at this record's
writing: the rendered-face verification in a fresh
browser profile (the home face's persona as
rendered, the UI's own stated counts, and the
standing after a whole page reload). The agent
VM's Chromium cannot tunnel through its egress
proxy to the public URL in any tried form, so
that leg runs by the coordinator's browser route;
the API legs above establish the served data and
the store behind it, and the rendered leg is
recorded here as not yet run, not as passed.

Divergence observations for the next critic pass
(register maintenance is that pass's act; no
register state moves here). DV-015
(checkpoint-008's served Postgres face): this
deployment is this side's deployment of
checkpoint-009's tree, not Gemini's own served
face; it proves the checkpoint line's backend
serves from Postgres on a real deployment, and it
does not close DV-015, whose subject is the face
Gemini itself published. The deployment also
touches DV-014's ground (the served Motor T
population is the 612-row showcase pack, standing
here under the owner's deployment direction, its
register-of-record grading unchanged) and DV-017
(the density question is not addressed by an API
read; the rendered leg, when run, is the evidence
that speaks to it).

## Deployment patch — the checkpoint-009 face cured (2026-12-20)

The rendered leg the entry above left outstanding
was run by the coordinator's browser route and
convicted the face: the API served the Motor T
pack from Postgres while the client booted as
"EAF Ops" (a hardcoded literal at
src/themes/g-c4-unified/UnifiedApp.tsx:184 in the
checkpoint tree, derived from nothing, its
HelpPopover carrying the stale "G-C4 v3.0.0
(checkpoint-007)" string), showed "No inventory
loaded", and left Register at "Import a records
pack to open the register". The client never
loaded its own default pack from its own API on
boot; the string "Motor Transport" appeared
nowhere on its face. Owner direction 2026-12-20
16:55 EST (Postgres stands at the API; the Motor
T persona on the face; the MT data standing in
it) was therefore unmet on two of three legs.

The cure is this side's deployment patch in the
deployment workspace only
(~/workspace/eaf-inventory-research/cp009-deploy);
the checkpoint's published tree and Drive
artifacts are unmodified, and the patch is
recorded as a deployment patch over
checkpoint-009, never as the checkpoint's own
form. Its legs, in the checkpoint client's own
forms:

(1) Boot leg. A hosted first-run leg loads the
server's default pack through the application's
own API at first run: the edge call
(src/adapters/hosted-web/bootPack.ts) reads the
API's pack list (GET /packs, the server's own
statement of its default) and the default pack's
inventory as served (GET /inventory); the core
builder (src/core/hostedPack.ts) raises the
register database from the rows in the same table
forms a records pack's database carries (items
from the rows as served: uid the id, label the
name, parent_sys the system grouping,
location_zone the location, auth/on-hand the
quantities; locations from the 14 zones;
shortfalls as the arithmetic remainder, 79 rows;
tables no API row speaks to standing empty) and
states the manifest and sentinel a records import
would have set (population motor-t, display_name
from the API's summary); the store adopts it
(TrackerStore.adoptServedPack, src/core/store.ts)
in the import's own assignment form, never
overwriting a database an operator's import or a
restored working state already opened; the leg is
called from src/main.tsx only under the
hosted-web build target (src/hostedBoot.ts), so
the offline artifact tree-shakes it whole
(verified: the offline build carries zero
fetch(, zero hosted strings, zero boot-leg
strings). The wire shapes stand as contract types
in src/adapters/types.ts; RecordsManifest gained
an optional display_name (src/core/packio.ts) and
the packs port serves it (src/core/ports/
usePacks.ts).

(2) Persona. The shell title is served from the
loaded pack's identity as the API states it.
Before: the literal "EAF Ops" in every state, its
popover carrying the stale checkpoint-007 string.
After: with the default pack loaded, the title
reads "Motor Transport / HMMWV Fleet Showcase"
(the API summary's display_name) and the header
chip "motor-t · 612 items"; with no pack loaded,
the title is the neutral "Inventory Tracker",
naming no population, and the popover states the
loaded pack's standing or "No pack loaded". The
literal "EAF Ops" stands nowhere in the hosted
bundle (grep count 0). No wider shell cure was
attempted; the remaining checkpoint chrome (the
mode switcher, the "Offline" subtitle standing on
a hosted face among it) is the home-defect
register's ground on this side's own tree, not
this patch's, and is recorded here as observed,
not cured.

Verification as run. Builder proof in Node
against the live API's rows: 612 items, 79
shortfalls, 14 locations, 71 systems, the item
record for MT-MV-001 field-complete. Rendered
proof against the patched build served locally
with /api proxied to production, driven in a
fresh Chromium profile: title "Motor Transport /
HMMWV Fleet Showcase", chip "motor-t · 612
items", the store standing on pack
motor-t@mt-reg-2026.12.20-cots, Register by
system standing whole (BN-MT-HQ 60 items at its
head), and the BN-MT-HQ item table rendering its
60 rows (MT-HV-A-001 "AM General M1151A1
Armament B1 #01" first among them). Gates: tsc
and eslint clean on the patched files; the
tree's test:db (7/7) and test:workstate (ALL
PASS) legs pass; the checkpoint scanner over the
patched tree stands at its published 16/19 with
all 13 errors in its pre-existing classes (lane
archive artifacts, pack folder counts, two
over-cap scripts) and zero findings touching the
patched files.

Redeploy. Production deployment
usmc-tracker-fgbn9nsz7-derivedfunctions-projects
.vercel.app, aliased to
https://usmc-tracker.vercel.app, built by the
project's own buildCommand from the patched
workspace. The served bytes are byte-identical
to the patched dist-hosted/index.html (2,342,271
bytes, cmp clean), boot-leg strings standing in
the served bundle, "EAF Ops" absent from it. The
API legs re-verified after the redeploy: health
ok (pack motor-t, store_backend postgres-pooled),
packs naming motor-t the default, inventory at
612 rows. The rendered legs on the production URL
run by the coordinator's browser route against
the expectations stated in the patch act's
report.

Observation against DV-015, for the next critic
pass (no register state moves here): even
deployed on a real host and served by its own
Postgres backend, checkpoint-009's face did not
present its pack, its population, or its data
until this side patched the client; the
checkpoint's hosted form stood complete at the
API and empty at the face. The patch above is
the evidence; what it does to DV-015's standing
is the critic pass's to grade.

## Deployment patch cure — the restored face keeps the pack's name (2026-12-20)

The coordinator's rendered pass over the patched
production deployment (2026-12-20 22:48 EST)
convicted one leg of the patch above: the data
legs stood (header chip "motor-t · 612 items",
Register by system with BN-MT-HQ at 60 items and
its rows rendered, the standing surviving a whole
reload), but the H1 title read "Inventory
Tracker", the patch's neutral no-pack fallback,
in the booted state and after reload, not the
pack's display_name. The patch act's local
rendered proof had read the display_name title.
The discrepancy is first visit against restored
visit, not local build against production build,
and it was reproduced locally in the failing form
before the cure (fresh profile against the
deployed build, /api proxied to production: first
visit's title "Motor Transport / HMMWV Fleet
Showcase", the same profile's reload "Inventory
Tracker", the chip unchanged).

The binding as found. The title reads
usePacks().displayName (UnifiedApp.tsx:184),
which is store.manifest.display_name and nothing
else. The manifest has two construction sites.
The adoption site (buildServedPack,
src/core/hostedPack.ts) sets display_name from
the API summary. The restore site
(TrackerStore.restoreWorkingState,
src/core/store.ts) rebuilds the manifest from
the persisted Sentinel, and the Sentinel
(src/core/workstate.ts) carried no display-name
field, while persistWorking saves only the
database bytes and the sentinel: the name was
never persisted, so every load after the first
rebuilt a nameless manifest. Population survived
(the sentinel carries it) and the item count
survived (the database stands), which is why the
chip stood while the title fell back. The boot
leg could not repair it: adoptServedPack refuses
to overwrite a database already open, and the
restore at init opens one on every later visit.
The patch act's proof drove a fresh profile, the
adoption path only; the coordinator's pass read
the restored state. Both proofs were accurate
about the state each drove.

The cure, in the same deployment-patch form
(deployment workspace only; the checkpoint's
published tree and Drive artifacts untouched).
The Sentinel gains an optional displayName field
(absence in a previously persisted sentinel reads
as unstated); buildServedPack's sentinel and the
records-import sentinel in loadRecordsPack now
state it from the manifest they adopt;
restoreWorkingState's rebuilt manifest carries
display_name from it. And adoptServedPack's
already-open branch gains the healing leg: when
the standing pack is the served pack (sentinel
packIds equal), the standing manifest names
nothing, and the served manifest carries a name,
the name is adopted into the standing manifest
and sentinel and persisted, so a profile holding
a pre-cure sentinel heals on its next load
instead of standing nameless until its storage
clears. Files: src/core/workstate.ts,
src/core/hostedPack.ts, src/core/store.ts.

Verification as run. Gates: tsc and eslint clean
on the patched files; test:db 7/7 and
test:workstate ALL PASS, unmodified. Rendered
proof against the cured build served locally
with /api proxied to production, three states:
a fresh profile reads "Motor Transport / HMMWV
Fleet Showcase" at first visit and after reload;
the profile that reproduced the defect (its
persisted sentinel written by the defective
build) reads "Inventory Tracker" at restore and
the display_name once the boot leg settles, and
keeps it after reload. The offline artifact
still carries zero fetch( and no "EAF Ops"
(the hosted bundle likewise).

Redeploy. Production deployment
dpl_C9HmiwLL56P1Uqqaq1KNwHHwoktB, created
2026-12-21 03:55:01 UTC, status Ready, aliased to
https://usmc-tracker.vercel.app; the production
URL serves 2,342,646 bytes byte-identical to the
cured workspace dist-hosted/index.html. The API
legs re-verified after the redeploy: health ok
(pack motor-t, store_backend postgres-pooled),
packs naming motor-t the default with its
display_name, inventory at 612 of 612 rows. The
title the production face renders with the
default pack loaded, for the coordinator's
browser re-check, is "Motor Transport / HMMWV
Fleet Showcase", the API summary's display_name
verbatim; on a profile that has stood on the
deployment before, it lands when the boot leg's
fetch settles, seconds after the restored face
first paints.

## Lane E fold and checkpoint publication — promoted base `da4523b`, checkpoint fold-001

Lane E (navigation form, placement, identity; the
register's Class N as amended by the owner's rulings
of 2026-12-20 22:37 to 22:39 EST) stands folded and
published as this side's first checkpoint under the
two-lineage checkpoint form. **Promoted base:
`da4523b`** (`da4523bf2f78f7fdda9525101ddd3f4733c67ff1`),
local `main` in the rebase working tree, formed over
`a2522dc` (the trim auto-commit over `4eba731`, the
tip verified as found): merge `26d6cd1` carrying
Lane E `8440d52` on `r6-lane-e-navigation-form`
whole, no conflicts, then the critic's two bounds as
the fold's own tidies. Bound 2: tidy `f958473`
strikes the six dead `.bi-nav-row` stylesheet
standings in `src/themes/g-c4-unified/gc4.css` at
the verdict's lines (709, 719, 1126, 1151, 1156 and
the comment at 3691), each a selector-list entry or
the one standalone rule over that class plus the
comment's parenthetical; no rule over a rendered
class touched. Two further `.bi-nav-row` rules in
`tokens.css` (the class's base rule and its
phone-width override), the same dead class, were
found at the fold and struck in the same form as
tidy `da4523b`; `bi-nav-row` stands at zero
occurrences in `src/`. Bound 1: the register's
phone space figures restated at one width in
`home-defect-register.md` (the critic's
like-for-like figures at 412 px: header 506.5
before, 112.3 after; the lane's 374 px
before-figures, nav 498 and header 580, recorded as
measured at 374, not replaced). The critic verdict
the fold rides on: `home-defect-lane-e-verdicts.md`,
PROMOTE, no convictions.

### Verification, re-run whole on the folded tree

- `npm run build` exit 0; `npm run check` exit 0.
  Artifact `dist/tracker-app.html` 3,160,595 bytes:
  the lane's 3,160,996 less 401 bytes of struck dead
  CSS across the two tidies.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,214 checks, 0 errors**.
- All fifteen harnesses passing whole, unmodified
  (no harness file stands in the fold's diff):
  workstate, db, roundtrip, intake, tribunal,
  closeout, events, targets, audit, loadout (33
  pass, 0 fail in its own form), guardrails,
  logic-form, bench, matrix, scan.
- Rendered spot-drive of the folded artifact (fresh
  Chromium profile, file://, 1560x950): the rail
  standing with 26 rows in 7 headed groups and no
  navigation overflow; the title in its states (no
  pack "Inventory Tracker"; the EAF records pack
  imported through the panel's own control, title
  "EAF Inventory Tracker", the Register row carrying
  1,727, the Place badge 680, the Home badge 50);
  the settings surface opening from its shell
  control, its polarity radiogroup naming DAY, DUSK,
  NVG, NVG applying (root data-theme nvg); zero
  page errors. The checkpoint carries this
  folded-build proof, not the lane's alone (the
  drive record stands in the checkpoint's
  evidence/fold-verification.md).

### Publication (checkpoint form, both legs)

- **Leg 1 — GitHub:** ancestry verified first
  (remote main stood at `4eba731`, an ancestor of
  the fold through `a2522dc`), then a fast-forward
  push, `4eba731..da4523b`, no force. Remote main
  after the push:
  `da4523bf2f78f7fdda9525101ddd3f4733c67ff1`.
  Verified from the remote side: a fresh clone of
  origin's tip is `da4523b` and its recursive tree
  listing hashes identically to the working tree's
  `main` (SHA-256
  `b275d1aef579f1f690ec987e67f0de5a3663d1fe79bb4d45e1aeebcfe6e8fb23`
  on both faces). Scratch clone removed after. The
  register-snapshots branches stand unchanged
  (eaf-7011 at `a0c5f2a`, motor-t-3521-3531 at
  `3358386`).
- **Leg 2 — Drive checkpoint:** **EAF-RELEASE-
  20261220-2311-fold-001**, the fold lineage's first
  checkpoint under the layout redesign's form,
  standing in the Releases folder beside Gemini's
  line. Folder ID `1UqGzytGKnF1oN0nzo3SZqg7htPq7cIVb`;
  manifest `RELEASE-MANIFEST.json` (schema
  `eaf-release-manifest-v2`, Drive ID
  `1h-9pA71d3PvBdlzA-pHGPTIany3ORMdB`, SHA-256
  `3f3f0ca4611e603f5b67f44c89ff5f0a27fb60ad17cce466ca29342415514bd6`),
  with `CHECKPOINT-INDEX.json` (Drive ID
  `1UZtr9k8m9TzO-Q0Lo5gP_bruUTEDGTTd`),
  `RELEASE-NOTES.md`, `register.lock.json`,
  `artifacts/` (the bundle part set and the
  merge/split scripts), and `evidence/` (the
  privacy scan report, the critic verdict, the fold
  verification record). The bundle:
  `usmc-tracker--REBASE-da4523b.bundle`, 4,350,178
  bytes, SHA-256
  `3bb50e1bb67ee988ea3a3eb4f2975863a9462931718c8c4cb7b105155584a19e`,
  1 part of 4,350,178 bytes at the channel's
  8,000,000-byte part size (checkpoint copy Drive ID
  `1-9sJRb2L7mKC08hMY9ALyIk87d3eIXjB`), carrying ten
  refs at their tips: `main` `da4523b`, the standing
  lane refs, and `r6-lane-e-navigation-form`
  `8440d52` (the manifest's `base.refs` carries the
  full hashes). Gates 0 to 5 PASS on the
  checkpoint's own artifacts, recorded in the
  manifest: classification (0 unclassified, 0
  missing, 0 extra; the self-describing pair
  recorded as exceptions), privacy (every counted
  field zero; the one standing of an excluded ID in
  tracked content is the scanner's own
  exclusion-list definition, named in the scan
  report, not counted as a content hit), integrity
  parity (Drive size and MD5 matched for every
  uploaded file), lineage build and review, the
  consumer-form proof (the published
  `merge_release.py` reassembled the bundle from
  the channel's uploaded part against the manifest,
  the whole-bundle SHA-256 verified, a scratch
  fetch matched all ten ref tips), and the GitHub
  read-back above. The manifest's claims stand no
  wider than this evidence: the checkpoint is this
  side's rebased line at the folded tip and claims
  nothing about Gemini's checkpoints. The series
  index `Releases/EAF-RELEASE-INDEX.json` (Drive ID
  `15NQ0N85_fVuPztZmWUkNQNZCAK6DWGIV`) was created
  in this act, carrying fold-001 and the fold
  line's pre-form channel entries and the gc4
  line's dispositions as this side has them on
  record. The channel twin of this fold stands as
  release **REBASE-da4523b** in the bundle channel
  (part Drive ID `1o8dePf9YfN92wwDvNY_MLGJt6_-6KYGY`),
  its end-to-end proof run by the channel tool;
  retention executed in its standing form:
  REBASE-0c4e69e retired past the bound of 2.
  Standing after the run: REBASE-da4523b (current,
  1 part) and REBASE-4eba731 (predecessor, 1 part).
  A mirror of the post-run state, the manifest, and
  the release's local bundle and parts was copied
  back to the tracker repo's `var/` in this act, as
  the publication act's form carries it. One ground
  note: the trim had again taken the standing lane
  refs (a3, a5, b3, b5, restore-cure, lane-c,
  lane-b-navigation-model) as local branches; they
  were recreated at exactly the tips the prior
  manifest records before the bundle was cut, so
  the bundle's ref set is the standing set plus
  Lane E's branch, unchanged in identity.

## Checkpoint-013 deployment — the loop's deployment leg (2026-12-21)

Why this waited, on the record. The owner asked
(2026-12-21 06:53 EST) why the loop did not land
the latest checkpoint to Vercel and had to wait
for him. Two facts answer it: the port-then-deploy
successor was stood down by his code-edit pause
(2026-12-20 23:27 EST), and the checkpoint watch
as constituted was scoped to detect, grade, and
push records only, so no standing leg deployed a
checkpoint after the pause. His question carries
the direction that the loop lands the latest
checkpoint to Vercel; deployment of a published
checkpoint as-is is not a code edit and stands
outside the pause. This act deploys
checkpoint-013 and amends the watch so the leg
stands in the loop from here.

Identity as established. The deployed tree is
checkpoint-013's (EAF-RELEASE-20261221-R13-
checkpoint-013, G-C4 v3.5.0, Drive folder
`1nLr025wom6Oy_YSMOpvJWEp3bCOluA3f`), staged as
the deployment workspace
~/workspace/eaf-inventory-research/cp013-deploy,
a copy of the tree critic pass 4 graded; the
checkpoint's published tree and Drive artifacts
are unmodified. The production deployment
standing on project usmc-tracker is
dpl_Gmyk58FmHhoXB8HLyk6UBKcqmkqS, created
2026-12-21 11:56:17 UTC (06:56 EST), status
Ready, at
usmc-tracker-nd9eksrch-derivedfunctions-projects.vercel.app,
aliased to https://usmc-tracker.vercel.app. It
replaces the patched checkpoint-009 face
(dpl_C9HmiwLL56P1Uqqaq1KNwHHwoktB), which no
longer stands at the URL. The project's store
stands as it stood: usmc-tracker-db, product
Neon (Vercel Postgres), connected to project
usmc-tracker, its production environment carried
unchanged; no credential values are recorded
here.

Staging form. The deployment carries the
checkpoint-009 corrective deployment's staging
shim, in the deployment workspace only: the api
wrapper imports the compiled server build under
server/dist, and the build command runs
build:server before build:hosted. The shim is
load-bearing, proven in this act: the first
deployment attempt (dpl_HZLmpADhmpCdxcV3216eUA9EQ6G3)
served the static face whole while every API leg
failed FUNCTION_INVOCATION_FAILED, the function
unable to resolve the wrapper's extensionless
server/src imports (ERR_MODULE_NOT_FOUND,
/var/task/server/src/pgStore) under Vercel's
function build. The checkpoint as published
cannot serve its own API on Vercel without the
shim; the observation stands here as deployment
evidence, and no register state moves on it in
this act.

Verification as run (2026-12-21 ~06:57 EST).
The production URL returns HTTP 200 serving
2,365,985 bytes whose SHA-256
(69b453391a1b3f77a3d024d6802e8d72381cee18fce
b137a9a2c0808496a62fa) is identical to the
checkpoint's published dist-hosted/index.html.
GET /api/health returns status ok, version
3.5.0, pack_id motor-t, mos_id MOTOR-T,
store_backend postgres-pooled, demo_read_only
true. GET /api/packs names motor-t the default
("Motor Transport / HMMWV Fleet Showcase",
inventory_count 612) with the EAF pack standing
second at inventory_count 11, the checkpoint's
own published counts. GET /api/inventory serves
all 612 Motor T rows (356,703 bytes). The data
path is the application's own API over the
standing Postgres store.

The face as it stands, recorded as observed,
defects and all, no cures applied. The served
artifact is byte-identical to the artifact
critic pass 4 graded, and the checkpoint's
bundled rendered evidence (evidence/
ax_skeleton.json, home at 1440x900) reads: H1
"Inventory Tracker", the pack pill at "No pack
loaded", document title "EAF Inventory
Tracker". The client as published does not
boot-load its server's default pack (pass 4
finding 3; DV-023 stands open), so the deployed
face boots empty while its API serves the full
Motor T population behind it. What stands cured
on the face, per pass 4: the navigation is the
grouped rail (NAV_GROUPS: Ops, Inventory,
Workflow, Tools; gc4-nav-item rows; 0 px
overflow at every bundled viewport, the
checkpoint-012 phone strip gone) and the C4
badge is out of the header. What stands
uncured: DAY, DUSK, and NVG still stand as
header buttons (DV-022's polarity leg), the
command palette still carries its Modes
commands (Field Ops, Keyboard Desk, Readiness
Ops; FieldOpsView.tsx still in the tree), and
the string "Motor Transport" appears nowhere
in the served bundle (0 occurrences), so the
Motor T persona the API names does not reach
the face. "EAF Ops" stands at 0 occurrences.
One leg stands in its standing limitation: a
live rendered drive of the deployed URL from
the agent VM is blocked by the VM Chromium's
egress tunnel failure, as every prior entry
records; the face above is read from the
served bytes' identity with the graded
artifact and the checkpoint's own bundled
rendered evidence, and a live drive remains
available through the coordinator's browser
route.

The watch amended. Cron gemini-checkpoint-watch
carries the deployment leg from this act: on a
new checkpoint, after the grading and GitHub
push legs, the run stages the deployment
workspace, applies the staging shim there only,
deploys to production in this act's form, and
verifies from the deployed URL, reporting the
deployment's identity and the face it presents
alongside the verdict's headline; a changed
(not new) checkpoint is deployed only when its
change touches the built artifact (dist-hosted)
or the server half (server/, api/, vercel.json).
The amended body was read back and verified;
everything else in the body stands as it stood.

## Checkpoint-014 deployment — the loop's deployment leg (2026-12-21)

Identity as established. The deployed tree is
checkpoint-014's (EAF-RELEASE-20261221-R14-
checkpoint-014, G-C4 v3.6.0, Drive folder
1s6BtR4pA0nl-bZxgEMXWYBSgVTqh3U0q), staged as
the deployment workspace
~/workspace/eaf-inventory-research/cp014-deploy,
a copy of the tree critic pass 5 graded; the
checkpoint's published tree and Drive artifacts
are unmodified. The production deployment
standing on project usmc-tracker is
dpl_A9CX3p2k7bZEJbU3ieq8ghRVVtMF, created
2026-12-21 12:20:04 UTC (07:20 EST), status
Ready, at
usmc-tracker-1kfbm3lxj-derivedfunctions-projects.vercel.app,
aliased to https://usmc-tracker.vercel.app. It
replaces the checkpoint-013 face
(dpl_Gmyk58FmHhoXB8HLyk6UBKcqmkqS), which no
longer stands at the URL. The project's store
stands as it stood: usmc-tracker-db, product
Neon (Vercel Postgres), connected to project
usmc-tracker, its production environment carried
unchanged; no credential values are recorded
here.

Staging form. The deployment carries the
checkpoint-009 corrective deployment's staging
shim, in the deployment workspace only: the api
wrapper imports the compiled server build under
server/dist, and the build command runs
build:server before build:hosted. The checkpoint
as published cannot serve its own API on Vercel
without the shim, as the checkpoint-013 entry
records; no register state moves on it in this
act.

Verification as run (2026-12-21 ~07:21 EST).
The production URL returns HTTP 200 serving
2,365,563 bytes whose SHA-256
(181c08c725d1d1f00be12caafa5f42822a4564785ab96
f71be9f5a07d5d75307) is identical to the
checkpoint's published dist-hosted/index.html.
GET /api/health returns status ok, version
3.6.0, pack_id motor-t, mos_id MOTOR-T,
store_backend postgres-pooled, demo_read_only
true. GET /api/packs names motor-t the default
("Motor Transport / HMMWV Fleet Showcase",
inventory_count 612) with the EAF pack standing
second at inventory_count 11, the checkpoint's
own published counts. GET /api/inventory serves
all 612 Motor T rows (356,703 bytes). The data
path is the application's own API over the
standing Postgres store.

The face as it stands, recorded as observed,
defects and all, no cures applied. The served
artifact is byte-identical to the artifact
critic pass 5 graded, and the checkpoint's
bundled rendered evidence (evidence/
ax_skeleton.json, home at 1440x900) reads: H1
"Inventory Tracker", the pack pill at "No pack
loaded", document title "EAF Inventory
Tracker". The client as published does not
boot-load its server's default pack (pass 5
finding 2; DV-023 stands open on its boot leg),
so the deployed face boots empty while its API
serves the full Motor T population behind it.
What stands cured on the face, per pass 5: the
grouped navigation stands, the polarity group
and the build version stand in the packs
drawer's settings area and out of the header
(DV-022 closed), the palette's Modes commands
and FieldOpsView.tsx are gone, and the string
"Motor Transport" now stands in the served
bundle (the canonical display-name map's entry),
where checkpoint-013 carried zero occurrences;
the motor-t pack's full display name stands
only in the API's packs response, not in the
face. "EAF Ops" stands at 0 occurrences. What
stands uncured: the representation family's
fourteen items (gap register section 9, RP-01
to RP-14) stand open unaddressed on this line,
the packs panel's working-state prose among
them. One leg stands in its standing limitation:
a live rendered drive of the deployed URL from
the agent VM is blocked by the VM Chromium's
egress tunnel failure, as every prior entry
records; the face above is read from the
served bytes' identity with the graded
artifact and the checkpoint's own bundled
rendered evidence, and a live drive remains
available through the coordinator's browser
route.

## Checkpoint-015 deployment — the loop's deployment leg (2026-12-21)

Identity as established. The deployed tree is
checkpoint-015's (EAF-RELEASE-20261221-R15-
checkpoint-015, G-C4 v3.7.0, Drive folder
10m6hZkeKNLHabSrhvDIVxOr7FHEKaqTt), staged as
the deployment workspace
~/workspace/eaf-inventory-research/cp015-deploy,
a copy of the tree critic pass 6 graded; the
checkpoint's published tree and Drive artifacts
are unmodified. The production deployment
standing on project usmc-tracker is
dpl_6VhrNkJk42JnvAGStu2NgADR8kYe, created
2026-12-21 12:45:02 UTC (07:45 EST), status
Ready, at
usmc-tracker-l7kt2t0ov-derivedfunctions-projects.vercel.app,
aliased to https://usmc-tracker.vercel.app. It
replaces the checkpoint-014 face
(dpl_A9CX3p2k7bZEJbU3ieq8ghRVVtMF), which no
longer stands at the URL. The project's store
stands as it stood: usmc-tracker-db, product
Neon (Vercel Postgres), connected to project
usmc-tracker, its production environment carried
unchanged; no credential values are recorded
here.

Staging form. The deployment carries the
checkpoint-009 corrective deployment's staging
shim, in the deployment workspace only: the api
wrapper imports the compiled server build under
server/dist, and the build command runs
build:server before build:hosted. The checkpoint
as published cannot serve its own API on Vercel
without the shim, as the checkpoint-013 entry
records; no register state moves on it in this
act.

Verification as run (2026-12-21 ~07:46 EST).
The production URL returns HTTP 200 serving
2,374,002 bytes whose SHA-256
(fea1d7dfd056a2592698f941c063428765150e3279cad2029
cfc6eee2b98f88f) is identical to the
checkpoint's published dist-hosted/index.html.
GET /api/health returns status ok, version
3.7.0, pack_id motor-t, mos_id MOTOR-T,
store_backend postgres-pooled, demo_read_only
true. GET /api/packs names motor-t the default
("Motor Transport / HMMWV Fleet Showcase",
inventory_count 612) with the EAF pack standing
second, the checkpoint's own published counts.
GET /api/inventory serves all 612 Motor T rows
(356,703 bytes). The data path is the
application's own API over the standing Postgres
store.

The face as it stands, recorded as observed,
defects and all, no cures applied. The served
artifact is byte-identical to the artifact
critic pass 6 graded, and the checkpoint's
bundled loaded evidence (evidence/loaded/, the
desktop storage capture and its QA record) reads:
the shell title "EAF Tracker" with the pack pill
at "eaf · 3 items" once a pack stands loaded, the
document title "EAF Inventory Tracker". The
client as published does not boot-load its
server's default pack (pass 6 finding 6; DV-023
stands open on its boot leg alone, its identity
leg now served from the motor-t pack's own
manifest), so the deployed face boots empty while
its API serves the full Motor T population behind
it. What stands cured on the face, per pass 6:
the storage block renders as the one line
"Storage: Healthy" with its diagnostics inside
the collapsed details (RP-01's face leg), the
phone navigation sliver is gone (the collapsed
rail hard-hidden at phone width, the menu toggle
full-width; RP-14 closed), the human-label
formatter stands behind the Register and Identify
faces, and the Place surface stands in its card
form. What stands uncured: the packs panel's
header line still serves the truncated pack
identifier with its help affordance (RP-03), the
build version string still stands in the drawer
foot (RP-04), the detail's mechanism heading and
zero-count heading stand (RP-11, RP-13), and the
Register list's standing dash values stand
(RP-53's class). The checkpoint's bundled
ax_skeleton.json and home screenshots are
checkpoint-014's verbatim (DV-031), so no face
reading in this entry rests on them; the face
above is read from the served bytes' identity
with the graded artifact and the checkpoint's
own loaded evidence. One leg stands in its
standing limitation: a live rendered drive of
the deployed URL from the agent VM is blocked by
the VM Chromium's egress tunnel failure, as every
prior entry records; a live drive remains
available through the coordinator's browser
route.

## Main advance — checkpoint-015 on main, checkpoint fold-002 (2026-12-21)

Origin main stood at `da4523b` (the checkpoint-002 base plus
this side's folds through Lane E, the base fold-001
published) while checkpoints 003 to 015 stood only in Drive
Releases and on Gemini's line. The owner ruled the state a
defect (2026-12-21 ~07:52 EST). Filed as DV-033 in the
divergence register and the canonical gap register, and
cured in the same act by reconciliation, in the step 2
publication form: the pre-cure main preserved first as a
full-refs bundle (`rebase-archive/usmc-tracker-pre-main-advance-2026-12-21.bundle`,
4,614,480 bytes, SHA-256 `0040b326...`, bundle-verified,
clone-proven), then checkpoint-015's published tree landed
whole on main as commit `c9e7dc1` on parent `da4523b`
(source tarball SHA-256 `465cbf0e...` re-verified; commit
tree `025d8055...` equal to the tarball tree's write-tree;
506 tracked files under the tree's own .gitignore
contract), pushed fast-forward and verified by fresh clone
(recursive tree listing SHA-256 `97c9486b...` identical on
both faces; register-snapshots branches unchanged).
Published as checkpoint **EAF-RELEASE-20261221-0803-fold-002**
(Drive folder `1NMvvGFmfkM6XUrIOB8zWCGUigvbW09K1`, manifest
`1fX21RFXJuT9ygAkf7u85A0NSYRjn9jO2`, gates 0 to 5 PASS; the
series index updated in place, fold-001 marked superseded)
with channel twin **REBASE-c9e7dc1** (bundle 4,863,505
bytes, SHA-256 `83df182b...`, part
`10PRRGtls0QCnDSw7E1HCqggyeWY-N3WW`; end-to-end merge proof
passed; retention executed, REBASE-4eba731 retired; standing
REBASE-c9e7dc1 and REBASE-da4523b). The fold line's deltas
are accounted in the checkpoint's evidence record
(reconciliation-verification.md) and on DV-033: Lanes A to
E, the restore cure, and the eight re-landed surfaces, each
as carried, superseded, or standing as a re-land item under
its correction-plan home; none re-landed by hand. One
process note: the channel run was first seeded from a stale
state copy (rebase-worktree/var, pre-fold-001) and failed
its final folder check after publishing; the run's own
uploaded part was deleted, the state re-seeded from the
tracker repo's var (the state of record), and the publish
re-run clean; the post-run state is mirrored to both var
homes. The checkpoint watch now carries the main-advance
leg, so a graded new checkpoint lands on main in the same
run it is graded.

## Checkpoint-016 deployment — the loop's deployment leg (2026-12-21)

Identity as established. The deployed tree is
checkpoint-016's (EAF-RELEASE-20261221-R16-
checkpoint-016, G-C4 v3.8.0, Drive folder
1yqMyO32NeyhsHZRCpu6iPcT8C-Wf6SYN), staged as
the deployment workspace
~/workspace/eaf-inventory-research/cp016-deploy,
a copy of the tree critic pass 7 graded; the
checkpoint's published tree and Drive artifacts
are unmodified. The production deployment
standing on project usmc-tracker is
dpl_GfNw2632nnrtQ2zokqwE9sdv93ER, created
2026-12-21 ~17:20 EST, status Ready, at
usmc-tracker-dns4dcnhl-derivedfunctions-projects.vercel.app,
aliased to https://usmc-tracker.vercel.app. It
replaces the checkpoint-015 face
(dpl_6VhrNkJk42JnvAGStu2NgADR8kYe), which no
longer stands at the URL. The project's store
stands as it stood: usmc-tracker-db, product
Neon (Vercel Postgres), connected to project
usmc-tracker, its production environment carried
unchanged; no credential values are recorded
here.

Staging form. The deployment carries the
standing staging shim, in the deployment
workspace only: the api wrapper imports the
compiled server build under server/dist, and
the build command runs build:server before
build:hosted. The checkpoint as published
cannot serve its own API on Vercel without the
shim, as the checkpoint-013 entry records; no
register state moves on it in this act.

Verification as run (2026-12-21 ~17:21 EST).
The production URL returns HTTP 200 serving
1,987,474 bytes whose SHA-256
(547c8ecba527ef96fa916d650026f98967445319b9cab
b82c2b944ef803850ff) is identical to the
checkpoint's published hosted artifact and to
the deployment workspace's built
dist-hosted/tracker-app.html. GET /api/health
returns status ok, version 3.8.0, pack_id
motor-t, mos_id MOTOR-T, store_backend
postgres-pooled, demo_read_only true. GET
/api/packs names motor-t the default ("Motor
Transport / HMMWV Fleet Showcase"). GET
/api/inventory serves all 612 Motor T rows
(total_rows 612, filtered_count 612). The data
path is the application's own API over the
standing Postgres store.

The face as it stands, recorded as observed,
defects and all, no cures applied. The served
artifact is byte-identical to the artifact
critic pass 7 graded. The client as published
does not boot-load its server's default pack
(pass 7 finding 7; DV-023 stands open), so the
deployed face boots at "No pack loaded" while
its API serves the full Motor T population
behind it, as the checkpoint-015 face did.
What pass 7 graded as standing on the face: the
packs panel's storage line in its one-line form,
the grouped rail and drawer shell, the palette's
scopes building from the loaded pack (SN-06
closed), and the spatial graph's labels rendered
through the formatter (RP-123 closed). What
stands uncured, per pass 7: the media filter
chip still renders the raw token "evidences"
(RP-127, reduced form), the Register quantity
column's dash stands as the value on end-item
rows (RP-53), the spatial surface carries no
axis form (ZP-02's open legs), and the in-tree
manifest is the r7 candidate's (DV-034, a
packaging defect, not a face defect). The face
above is read from the served bytes' identity
with the graded artifact, the API's answers,
and this side's own loaded drive of the graded
tree (pass 7); a live rendered drive of the
deployed URL remains available through the
coordinator's browser route.

## Main advance — checkpoint-016 on main, checkpoint fold-003 (2026-12-21)

Origin main stood at `c9e7dc1` (checkpoint-015
landed whole, checkpoint fold-002) while
checkpoint-016 stood promoted in Drive only.
Cured in the checkpoint watch's completion act,
in the step 2 publication form: the pre-advance
main preserved first as a full-refs bundle of
origin (`rebase-archive/usmc-tracker-pre-main-advance-cp016-2026-12-21.bundle`,
4,925,497 bytes, SHA-256 `a58150cf...`,
bundle-verified, clone-proven at `c9e7dc1`),
then checkpoint-016's published tree landed
whole on main as commit `6b67812` on parent
`c9e7dc1` (source tarball SHA-256 `d57de43b...`
re-verified; commit tree `09611b85...` equal to
the tarball tree's write-tree under the tree's
own .gitignore contract; 574 tracked files),
pushed fast-forward and verified by fresh clone
(recursive tree listing SHA-256 `93d4ae20...`
identical on both faces; register-snapshots
branches unchanged). Published as checkpoint
**EAF-RELEASE-20261221-1712-fold-003** (Drive
folder `1d2P-1TC7OYNaLsWTjagZYvFZLEHP2WIh`,
manifest `1l0NplNffTeK_a4lAXVyydzw2tdwd9Alt`,
SHA-256 `c6bfb486...`, gates 0 to 5 PASS; the
series index updated in place, fold-002 marked
superseded) with channel twin **REBASE-6b67812**
(bundle 5,093,817 bytes, SHA-256 `127773b7...`,
part `1XYQVTt8uWrSYjbavrso6WVWKvdoK4J27`;
end-to-end merge proof passed; standing
REBASE-6b67812 and REBASE-c9e7dc1). The fold
line's deltas are accounted in the checkpoint's
evidence record (reconciliation-verification.md)
and on DV-033 in both registers: Lanes A to E,
the restore cure, and the eight re-landed
surfaces, each as carried, superseded, or
standing as a re-land item under its
correction-plan home, its target form now the
adopted flow and navigation design's named
section; none re-landed by hand. Process notes:
the run's repo and git work rode the scheduler
ops route throughout, under the owner's standing
ruling on the execution-risk class; the channel
publish ran from a dedicated scratch clone after
a first attempt's worktree was consumed by the
channel tool's own staging, and the post-run
channel state is mirrored to both var homes.

## Deployment — checkpoint-017 on the usmc-tracker Vercel project (2026-12-22)

Checkpoint-017 (G-C4 v3.9.0, graded in pass 8)
deployed to production from a deployment workspace
staged as a copy of the graded tree
(`cp017-deploy/`), the checkpoint's published tree
and Drive artifacts untouched, with the standing
staging shim applied in the workspace only (the api
wrapper importing the compiled server build under
`server/dist`, the build command running
build:server before build:hosted), linked to the
usmc-tracker project, deployed from an agent shell
with the cached Vercel CLI and aliased to
https://usmc-tracker.vercel.app: deployment
`dpl_8RETGu3zVJeiL88fD8GYJCjFfnpB`
(https://usmc-tracker-fzkys6mok-derivedfunctions-projects.vercel.app),
status Ready. The project's standing Postgres store
and production environment carried as they stand;
no credential values read or printed. No cures
applied to the checkpoint's tree; its graded
defects stand in the registers, uncured.

Verified from the deployed URL: HTTP 200; the
served bytes (2,431,440) SHA-256-identical to the
checkpoint's published hosted artifact
(`9523e558...`); /api/health answering ok at
version 3.9.0 with pack motor-t standing and the
store on postgres-pooled; /api/packs standing with
motor-t as default (612 inventory rows) and the
EAF pack beside it; /api/inventory answering the
motor-t population at 612 rows. The face the
deployment presents, as observed: title "EAF
Inventory Tracker"; the hosted face boots reading
its own API with the motor-t pack standing (the
offline face's "No pack loaded" boot, DV-023's leg,
is the offline artifact's, graded in pass 8); the
navigation stands in the tree's own form as graded
(the rail at 14 destinations in four groups, DV-017
standing open against it).

## Main advance — checkpoint-017 on main, checkpoint fold-004 (2026-12-22)

Origin main stood at `6b67812` (checkpoint-016
landed whole, checkpoint fold-003) while
checkpoint-017 stood promoted in Drive only.
Cured in the checkpoint watch's completion act,
in the step 2 publication form: the pre-advance
main preserved first as a full-refs bundle of
origin (`rebase-archive/usmc-tracker-pre-main-advance-cp017-2026-12-22.bundle`,
5,300,506 bytes, SHA-256 `f477e518...`,
bundle-verified, clone-proven at `6b67812`),
then checkpoint-017's published tree landed
whole on main as commit `156d16d` on parent
`6b67812` (source tarball SHA-256 `f61a3519...`
re-verified against its Drive record; commit tree
`40cdf699...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 582 tracked files), pushed fast-forward
and verified by fresh clone (recursive tree
listing SHA-256 `fd8c1a08...` identical on both
faces; register-snapshots branches unchanged).
Published as checkpoint
**EAF-RELEASE-20261222-0122-fold-004** (Drive
folder `1_NkOLp8FwCqYW_-Xy6z_WRYES_rUvC95`,
manifest `1A3CVcAtMetILJYFt0cUsMIRxPXrzPTGD`,
SHA-256 `98696871...`, gates 0 to 5 PASS; the
series index updated in place, fold-003 marked
superseded) with channel twin **REBASE-156d16d**
(bundle 5,452,495 bytes, SHA-256 `ef33d9f7...`,
part `1_Qty-mOJcuFUs2jg70FAPB7ASxPB5oH0`;
end-to-end merge proof passed against the
recorded digest; standing REBASE-156d16d and
REBASE-6b67812, REBASE-c9e7dc1 retired under
retention-2 with its part trashed and recorded).
The fold line's deltas are accounted in the
checkpoint's evidence record
(reconciliation-verification.md) and on DV-033
in both registers, carried forward from
fold-003's accounting: each delta superseded by
the checkpoint line's own later form, the re-land
items standing under the correction plan's claim
protocol against the adopted flow and navigation
design; none re-landed by hand. Process notes:
the run's repo and git work rode the scheduler
ops route where its SSH wiring reached and the
agent shell where it did not, under the owner's
standing ruling on the execution-risk class; the
channel state is mirrored to the retired repo's
var home.

## Deployment — checkpoint-018 on the usmc-tracker Vercel project (2026-12-22)

Checkpoint-018 (G-C4 v3.10.0, graded in pass 9)
deployed to production from a deployment workspace
staged as a copy of the graded tree
(`cp018-deploy/`), the checkpoint's published tree
and Drive artifacts untouched, with the standing
staging shim applied in the workspace only (the api
wrapper importing the compiled server build under
`server/dist`, the build command running
build:server before build:hosted), linked to the
usmc-tracker project, deployed from an agent shell
with the cached Vercel CLI and aliased to
https://usmc-tracker.vercel.app: deployment
`dpl_93YusW11vYBWNDTrxbuyS1mxACVv`
(https://usmc-tracker-kqxl9wzb5-derivedfunctions-projects.vercel.app),
status Ready. The project's standing Postgres store
and production environment carried as they stand;
no credential values read or printed. No cures
applied to the checkpoint's tree; its graded
defects stand in the registers, uncured.

Verified from the deployed URL: HTTP 200; the
served bytes (2,434,156) SHA-256-identical to the
checkpoint's published hosted artifact
(`100c1104...`); /api/health answering ok at
version 3.10.0 with pack motor-t standing and the
store on postgres-pooled; /api/packs standing with
motor-t as default (612 inventory rows) and the
EAF pack beside it; /api/inventory answering the
motor-t population at 612 rows. The face the
deployment presents, as observed: title "EAF
Inventory Tracker"; the hosted face boots reading
its own API with the motor-t pack standing (the
offline face's "No pack loaded" boot, DV-023's leg,
is the offline artifact's, graded in pass 9); the
navigation stands in the tree's own form as graded
(the rail at 14 destinations in four groups, DV-017
standing open against it).

## Main advance — checkpoint-018 on main, checkpoint fold-005 (2026-12-22)

Origin main stood at `156d16d` (checkpoint-017
landed whole, checkpoint fold-004) while
checkpoint-018 stood promoted in Drive only.
Cured in the checkpoint watch's completion act,
in the step 2 publication form: the pre-advance
main preserved first as a full-refs bundle of
origin (`rebase-archive/usmc-tracker-pre-main-advance-cp018-2026-12-22.bundle`,
5,582,557 bytes, SHA-256 `03849704...`,
bundle-verified, clone-proven at `156d16d`),
then checkpoint-018's published tree landed
whole on main as commit `4275fc6` on parent
`156d16d` (source tarball SHA-256 `e513751b...`
re-verified against its Drive record; commit tree
`9c6d135e...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 583 tracked files), pushed fast-forward
and verified by fresh clone (recursive tree
listing SHA-256 `0195d87c...` identical on both
faces; register-snapshots branches unchanged).
Published as checkpoint
**EAF-RELEASE-20261222-0216-fold-005** (Drive
folder `1zzNnlZ0FstCktQGGPXcWaRTHN37oyEVW`,
manifest `18GWvw3mauuLr_YQfBt2rAkAxgtqNMwBc`,
gates 0 to 5 PASS; the series index updated in
place, fold-004 marked superseded) with channel
twin **REBASE-4275fc6** (bundle 4,989,260 bytes,
SHA-256 `40e7f751...`, part
`19xLIaxmKBKvHGFfgJ_goU3untWEmD3zm`;
end-to-end merge proof passed; standing
REBASE-156d16d as predecessor, REBASE-6b67812
retired under retention-2). The fold line's
deltas are accounted in the checkpoint's
evidence record (reconciliation-verification.md)
and on DV-033 in both registers: Lanes A to E,
the restore cure, and the eight re-landed
surfaces, each as carried, superseded, or
standing as a re-land item under its
correction-plan home, its target form now the
adopted flow and navigation design's named
section; none re-landed by hand. Process notes:
the scheduler ops route stood unreachable at the
act (its server answering no health check), so
the run's git work rode the agent shell, the same
class as the records push and the bundle creation
in this act, under the owner's standing ruling on
the execution-risk class; the channel publish ran
from a dedicated scratch clone, and the post-run
channel state is mirrored to the retired repo's
var home.

## Deployment — checkpoint-019 on the usmc-tracker Vercel project (2026-12-22)

Checkpoint-019 (G-C4 v3.11.0, graded in pass 10)
deployed to production from a deployment workspace
staged as a copy of the graded tree
(`cp019-deploy/`), the checkpoint's published tree
and Drive artifacts untouched, with the standing
staging shim applied in the workspace only (the api
wrapper importing the compiled server build under
`server/dist`, the build command running
build:server before build:hosted), linked to the
usmc-tracker project, deployed from an agent shell
with the cached Vercel CLI and aliased to
https://usmc-tracker.vercel.app: deployment
`dpl_3MV3dGyzxGb6WCuAmNqb91WNDxdr`
(https://usmc-tracker-dgcs9jou9-derivedfunctions-projects.vercel.app),
status Ready. The project's standing Postgres store
and production environment carried as they stand;
no credential values read or printed. No cures
applied to the checkpoint's tree; its graded
defects stand in the registers, uncured.

Verified from the deployed URL: HTTP 200; the
served bytes (2,452,683) SHA-256-identical to the
checkpoint's published hosted artifact
(`011496a8...`); /api/health answering ok at
version 3.11.0 with pack motor-t standing and the
store on postgres-pooled; /api/packs standing with
motor-t as default (612 inventory rows) and the
EAF pack beside it; /api/inventory answering the
motor-t population at 612 rows. The face the
deployment presents, as observed: title "EAF
Inventory Tracker"; the hosted face boots reading
its own API with the motor-t pack standing (the
offline face's "No pack loaded" boot, DV-023's leg,
is the offline artifact's, graded in pass 10); the
navigation stands in the tree's own form as graded
(the rail at 14 destinations in four groups, DV-017
standing open against it).

## Main advance — checkpoint-019 on main, checkpoint fold-006 (2026-12-22)

Origin main stood at `4275fc6` (checkpoint-018
landed whole, checkpoint fold-005) while
checkpoint-019 stood promoted in Drive only.
Cured in the checkpoint watch's completion act,
in the step 2 publication form: the pre-advance
main preserved first as a full-refs bundle of
origin (`rebase-archive/usmc-tracker-pre-main-advance-cp019-2026-12-22.bundle`,
24,598,903 bytes, SHA-256 `1fcd331f...`,
bundle-verified, clone-proven at `4275fc6`),
then checkpoint-019's published tree landed
whole on main as commit `1c6c1e6` on parent
`4275fc6` (source tarball SHA-256 `f57b3b02...`
re-verified against its Drive record; commit tree
`73cb6150...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 584 tracked files), pushed fast-forward
and verified by fresh clone (recursive tree
listing SHA-256 `25b95e22...` identical on both
faces; register-snapshots branches unchanged).
Published as checkpoint
**EAF-RELEASE-20261222-0530-fold-006** (Drive
folder `1QGjS7CHSTcIeu8U2SgMaJDeuf8IiyCti`,
manifest `1LfSUKGQ01p9WWqPAewGEjCpzcoAdU7pC`,
gates 0 to 5 PASS; the series index updated in
place, fold-005 marked superseded) with channel
twin **REBASE-1c6c1e6** (bundle 4,989,596 bytes,
SHA-256 `4b1fea3a...`, part
`1-xbh8B6SaoG2WqQqISHRAbfeASXOP218`;
the channel part byte-identical to the bundle
created from the landed clone, verified against
its recorded digest; standing REBASE-4275fc6 as
predecessor, REBASE-156d16d retired under
retention-2). The fold line's deltas are
accounted in the checkpoint's evidence record
(reconciliation-verification.md) and on DV-033
in both registers: each fold-line delta
superseded by the checkpoint line's own later
form (the cp019 tree), re-land items standing
under the correction plan's claim protocol
against the adopted flow-navigation design; none
re-landed by hand.

## Deployment: checkpoint-020 (G-C4 v3.12.0) to Vercel production, 2026-12-22

- Deployment workspace: cp020-deploy (a copy of
  the graded checkpoint-020 tree; published tree
  and Drive artifacts untouched). Standing staging
  shim applied in the workspace only: the api
  wrapper copied from the checkpoint-019 deploy
  workspace with its version comment at 3.12.0,
  importing the compiled server build under
  server/dist; build runs build:server before
  build:hosted; the usmc-tracker Vercel project
  link carried. Deployed from an agent shell with
  the cached Vercel CLI, production target.
- Deployment `dpl_5G8CVyBycuwLz2hryG477GQy7zMC`
  (Ready), aliased to
  https://usmc-tracker.vercel.app.
- Verification: root HTTP 200, served bytes
  2,457,097, SHA-256 `2a721874...` identical to
  the published hosted artifact; /api/health
  status ok, version 3.12.0, pack_id motor-t,
  store postgres-pooled, register
  mt-reg-2026.12.20-cots; /api/packs
  default_pack_id motor-t, the eaf pack standing;
  /api/inventory answered with the default pack's
  612 rows (the ?pack=eaf parameter observed
  ignored on this drive). Face as observed: title
  "EAF Inventory Tracker", the default pack
  standing.

## Main advance: checkpoint-020 (fold-007), 2026-12-22

Origin main advanced `1c6c1e6` -> `8e63751`
(source tarball SHA-256 `915861ab...` re-verified
against its Drive record; commit tree
`13e2413f...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 586 tracked files), pushed fast-forward
and verified by fresh clone; register-snapshots
branches unchanged. Published as checkpoint
**EAF-RELEASE-20261222-0601-fold-007** (Drive
folder `1CD1dxA-6PhiQ_CC3FgFn8K5n0WpQy5Um`,
manifest `1AcBUddTXAL0iOQ4bYPJ6KU-moPxfaEQI`,
gates 0 to 5 PASS; the series index updated in
place, fold-006 marked superseded) with channel
twin **REBASE-8e63751** (bundle 5,034,890 bytes,
SHA-256 `fa91acf5...`, part
`17IWYO7wXSjHG4wT99UuiS9EBwJV8IMHw`; standing
REBASE-1c6c1e6 as predecessor, REBASE-4275fc6
retired under retention-2). The pre-advance main
stands preserved in the rebase archive bundle
usmc-tracker-pre-main-advance-cp020-2026-12-22.bundle
(SHA-256 `d66d7a9f...`, clone-from-bundle proof
before the push). The fold line's deltas are
accounted in the checkpoint's evidence record
(reconciliation-verification.md) and on DV-033
in both registers; none re-landed by hand.

## Deployment: checkpoint-021 (G-C4 v3.13.0) to Vercel production, 2026-12-22

- Deployment workspace: cp021-deploy (a copy of
  the graded checkpoint-021 tree; published tree
  and Drive artifacts untouched). Standing staging
  shim applied in the workspace only: the api
  wrapper copied from the checkpoint-020 deploy
  workspace with its version comment at 3.13.0,
  importing the compiled server build under
  server/dist; build runs build:server before
  build:hosted; the usmc-tracker Vercel project
  link carried. Deployed from an agent shell with
  the cached Vercel CLI, production target.
- Deployment `dpl_8xEEV9vQm44E8dcwPWNvMhfWW6L2`
  (Ready), aliased to
  https://usmc-tracker.vercel.app.
- Verification: root HTTP 200, served bytes
  2,461,140, SHA-256 `973741e6...` identical to
  the published hosted artifact; /api/health
  status ok, version 3.13.0, pack_id motor-t,
  store postgres-pooled, register
  mt-reg-2026.12.20-cots; /api/packs
  default_pack_id motor-t (612 rows), the eaf
  pack standing (11 rows); /api/inventory
  answered with the default pack's 612 rows.
  Face as observed: title "EAF Inventory
  Tracker", version stamp "G-C4 v3.13.0
  (checkpoint-021)", the default pack standing,
  the compact Offline cue class standing in the
  served bundle.

## Main advance: checkpoint-021 (fold-008), 2026-12-22

Origin main advanced `8e63751` -> `56d36d2`
(source tarball SHA-256 `fbaa2ab1...` verified
against its Drive record; commit tree
`3e5d2070...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 586 tracked files), pushed fast-forward
and verified by fresh clone; register-snapshots
branches unchanged. Published as checkpoint
**EAF-RELEASE-20261222-0722-fold-008** (Drive
folder `1HYdun6wLa0RVBKjiQipcpYILZI3jOAsG`,
manifest `1fMagFyLYlDTcRoojvxdSDnlzus3Qyak-`,
gates 0 to 5 PASS; the series index updated in
place, fold-007 marked superseded) with channel
twin **REBASE-56d36d2** (bundle 5,038,642 bytes,
SHA-256 `d21a09b3...`, part
`1Ho3Hj05HomSrytUxXakSGmnfDPxsT6lQ`; standing
REBASE-8e63751 as predecessor, REBASE-1c6c1e6
retired under retention-2). The bundle exports
the HEAD symref alongside main and r21-fold
(DA-FOLD007-01, cured at packaging). The
pre-advance main stands preserved in the rebase
archive bundle
usmc-tracker-pre-main-advance-cp021-2026-12-22.bundle
(SHA-256 `10483983...`, clone-from-bundle proof
before the push). The fold line's deltas are
accounted in the checkpoint's evidence record
(reconciliation-verification.md) and on DV-033
in both registers; none re-landed by hand.

## Main advance: checkpoint-022 (fold-009), 2026-12-22

Origin main advanced `56d36d2` -> `5998bea`
(source tarball SHA-256 `cd917dad...` verified
against its Drive record; commit tree
`bc0959dd...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 587 tracked files), pushed fast-forward
and verified by fresh clone; register-snapshots
branches unchanged. Published as checkpoint
**EAF-RELEASE-20261222-0952-fold-009** (Drive
folder `1Usd-PVgNRuVkCeaWeU2LCeAyS7lc7UeN`,
manifest `1d-fF2dLjcZO8am_gYHIbyN7yR9cab9sp`,
gates 0 to 5 PASS; the series index updated in
place, fold-008 marked superseded) with channel
twin **REBASE-5998bea** (bundle 5,031,171 bytes,
SHA-256 `63b87eb3...`, part
`1S93WV3i36Qdm82Xf6S8Z6Jf3n3DMWRnY`; standing
REBASE-56d36d2 as predecessor, REBASE-8e63751
retired under retention-2). The bundle exports
the HEAD symref alongside main and r22-fold.
The pre-advance main stands preserved in the rebase
archive bundle
usmc-tracker-pre-main-advance-cp022-2026-12-22.bundle
(SHA-256 `b73c9e75...`, clone-from-bundle proof
before the push). The fold line's deltas are
accounted in the checkpoint's evidence record
(reconciliation-verification.md) and on DV-033
in both registers; none re-landed by hand.

## Deployment: checkpoint-022 (G-C4 v3.14.0) to Vercel production, 2026-12-22

- Deployment workspace: cp022-deploy (a copy of
  the graded checkpoint-022 tree; the checkpoint's
  published tree and Drive artifacts untouched),
  with the standing staging shim applied in the
  workspace only (the api wrapper imports the
  compiled server build under server/dist; the
  build command runs build:server before
  build:hosted).
- Deployment `dpl_3hFhCs7W7HMT7sZxMVyLDUEYYnYE`
  to production, aliased to
  https://usmc-tracker.vercel.app.
- Verified from the deployed URL: HTTP 200;
  served bytes identical to the checkpoint's
  published hosted artifact (SHA-256
  `c68050a0...`); /api/health answering version
  3.14.0 with the motor-t pack standing on the
  Postgres store; /api/packs answering both packs
  (motor-t default at 612 rows, eaf standing);
  /api/inventory answering the default pack's 612
  rows; the face's title reads "EAF Inventory
  Tracker" and its version stamp reads "G-C4
  v3.14.0 (checkpoint-022)".

## Main advance: checkpoint-023 (fold-010), 2026-12-22

Origin main advanced `5998bea` -> `969a7b1`
(source tarball SHA-256 `5f1af685...` verified
against its Drive record; commit tree
`8e0052f1...` equal to the tarball tree's
write-tree under the tree's own .gitignore
contract; 590 tracked files), pushed fast-forward
and verified by fresh clone; register-snapshots
branches unchanged. Published as checkpoint
**EAF-RELEASE-20261222-1151-fold-010** (Drive
folder `1WrJqk8aV2ZudYFJsVUlQ9Av5tmdHQH-R`,
manifest `1xergoDUWROlXxHnbIb1f0OEdt4sfCFd7`,
gates 0 to 5 PASS; the series index updated in
place, fold-009 marked superseded) with channel
twin **REBASE-969a7b1** (bundle 5,187,853 bytes,
SHA-256 `e2e83f93...`, part
`1qjTtQR5mgsvd1uoyl8IvGdNz7t9t3O6l`; standing
REBASE-5998bea as predecessor, REBASE-56d36d2
retired under retention-2). The bundle exports
the HEAD symref alongside main and r23-fold.
The pre-advance main stands preserved in the rebase
archive bundle
usmc-tracker-pre-main-advance-cp023-2026-12-22.bundle
(SHA-256 `9fdaf74b...`, clone-from-bundle proof
before the push). The fold line's deltas are
accounted in the checkpoint's evidence record
(reconciliation-verification.md) and on DV-033
in both registers; none re-landed by hand.

## Deployment: checkpoint-023 (G-C4 v3.15.0) to Vercel production, 2026-12-22

- Deployment workspace: cp023-deploy (a copy of
  the graded checkpoint-023 tree; the checkpoint's
  published tree and Drive artifacts untouched),
  with the standing staging shim applied in the
  workspace only (the api wrapper imports the
  compiled server build under server/dist; the
  build command runs build:server before
  build:hosted).
- Deployment `dpl_GPk8yVJXTNgwjnpEJkzbVDGxXkx3`
  to production, aliased to
  https://usmc-tracker.vercel.app.
- Verified from the deployed URL: HTTP 200;
  served bytes identical to the checkpoint's
  published hosted artifact (SHA-256
  `f33eb777...`); /api/health answering version
  3.15.0 with the motor-t pack standing on the
  Postgres store; /api/packs answering both packs
  (motor-t default at 612 rows, eaf standing);
  /api/inventory answering the default pack's 612
  rows; the face's title reads "EAF Inventory
  Tracker" and its version stamp reads "G-C4
  v3.15.0 (checkpoint-023)".

## Deployment — checkpoint-024 on the usmc-tracker Vercel project (2026-12-22)

Checkpoint-024 (G-C4 v3.18.0, graded in pass 15)
deployed to production from a deployment workspace
staged as a copy of the graded tree
(`cp024-deploy/`), the checkpoint's published tree
and Drive artifacts untouched, with the standing
staging shim applied in the workspace only (the api
wrapper importing the compiled server build under
`server/dist`, the build command running
build:server before build:hosted), linked to the
usmc-tracker project, deployed from an agent shell
with the cached Vercel CLI and aliased to
https://usmc-tracker.vercel.app: deployment
`dpl_AojyjNDmMsnUKHUMn1WBFAKd8cwB`
(https://usmc-tracker-h74ydlppd-derivedfunctions-projects.vercel.app),
status Ready. The project's standing Postgres store
and production environment carried as they stand;
no credential values read or printed. No cures
applied to the checkpoint's tree; its graded
defects stand in the registers, uncured.

Verified from the deployed URL: HTTP 200; the
served bytes (2,864,373) SHA-256-identical to the
checkpoint's published hosted artifact
(`22036468...`); /api/health answering ok at
version 3.17.0-oh01-w2 (the stale router leg graded
in pass 15, finding 3) with pack motor-t standing
and the store on postgres-pooled; /api/packs
standing with both packs (eaf EAF-7011, motor-t);
 /api/inventory answering the motor-t population
at 612 rows. The face the deployment presents, as
observed: title "Inventory Tracker"; the hosted
face boots reading its own API with the motor-t
pack standing.

## Main advance — checkpoint-024 on main, checkpoint fold-011 (2026-12-22)

Origin main stood at `969a7b1` (checkpoint-023
landed whole, checkpoint fold-010) while
checkpoint-024 stood promoted in Drive only.
Cured in the checkpoint watch's pass 15 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp024-2026-12-22.bundle`,
SHA-256 532b74e888691f9ca93f857f072164465600fb1df73d02201046c1859b95b514,
bundle-verified with clone-from-bundle proof taken
before the push, the proof clone's HEAD at
969a7b1); the checkpoint's published tree whole on
main at `9c2e9bf` over `969a7b1`, tree
`cecf2d90c0b43b9d304fa55377ef326fb12ef9b9`, 623
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-011 (EAF-RELEASE-20261222-2239-fold-011,
Drive folder `1Dw-fKhWsfFgm8fnPnwvBSk-tGTZeLVJI`)
with channel twin REBASE-9c2e9bf in the bundle
channel (part Drive ID
`1rNuDD2GZvK0teLkUViPTVa5VUmy4B9G6`) and the series
index updated in place. The fold line's delta
accounting stands on DV-033's successor accounting
in the divergence register in the same act.

## Deployment — checkpoint-025 on the usmc-tracker Vercel project (2026-12-22)

Checkpoint-025 (G-C4 v3.19.0, graded in pass 16)
deployed to production from a deployment workspace
staged as a copy of the graded tree
(`cp025-deploy/`), the checkpoint's published tree
and Drive artifacts untouched, with the standing
staging shim applied in the workspace only (the api
wrapper importing the compiled server build under
`server/dist`, the build command running
build:server before build:hosted), linked to the
usmc-tracker project, deployed from an agent shell
with the cached Vercel CLI and aliased to
https://usmc-tracker.vercel.app: production
https://usmc-tracker-eawuqam25-derivedfunctions-projects.vercel.app
(inspect aEyGvkyFWrZ2k1SdBBuDyUyf7uX8), status
Ready. The project's standing Postgres store and
production environment carried as they stand; no
credential values read or printed. No cures applied
to the checkpoint's tree; its graded defects stand
in the registers, uncured.

Verified from the deployed URL: HTTP 200; the
served bytes (2,867,882) SHA-256-identical to the
checkpoint's published hosted artifact
(`349728dd...`); /api/health answering ok at
version 3.19.0-cp025-rc2 with pack motor-t standing
and the store on postgres-pooled; /api/packs
standing with the packs (eaf EAF-7011, motor-t, and
the new generic-structures pack); /api/inventory
answering the motor-t population at 612 rows. The
face the deployment presents, as observed: title
"Inventory Tracker"; the hosted face boots reading
its own API with the motor-t pack standing.

## Main advance — checkpoint-025 on main, checkpoint fold-012 (2026-12-22)

Origin main stood at `9c2e9bf` (checkpoint-024
landed whole, checkpoint fold-011) while
checkpoint-025 stood promoted in Drive only.
Cured in the checkpoint watch's pass 16 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp025-2026-12-22.bundle`,
SHA-256 9455a7209f2099f02ec9e10bf99bdae3df364352b6d866db4dfde244feb66c01,
bundle-verified with clone-from-bundle proof taken
before the push, the proof clone's HEAD at
9c2e9bf); the checkpoint's published tree whole on
main at `82ad150` over `9c2e9bf`, tree
`ad226fd77067d051bce9ab9cdec2432531350ae1`, 1208
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-012 (EAF-RELEASE-20261222-2330-fold-012,
Drive folder `1DDQ4NPjToJ44zW1bawQnT7Nt1qKFXvRx`)
with channel twin REBASE-82ad150 in the bundle
channel (part Drive ID
`1SSf_QQ5fKA_Ld4G5E5zExpuKzlhZ_TRu`) and the series
index updated in place. The fold line's delta
accounting stands on DV-033's successor accounting
in the divergence register in the same act.

## Deployment — checkpoint-026 on the usmc-tracker Vercel project (2026-12-23)

The checkpoint-026 deployment leg of the pass 17 act
was attempted once from a deployment workspace
(`cp026-deploy/`, a copy of the graded checkpoint
tree carrying the standing staging shim only: the
api wrapper importing the compiled server build
under server/dist, and the build command running
build:server before build:hosted), with the cached
Vercel CLI from an agent shell. The deploy aborted
at upload with no deployment issued, and the act's
confirmation was declined; the leg was not retried
in this act. The production face at
https://usmc-tracker.vercel.app stands at the
checkpoint-025 deployment recorded above (version
3.19.0-cp025-rc2). Checkpoint-026's served face
stands UNVERIFIED from the deployment leg in this
pass (gemini-critic-17.md, finding 9); the leg
re-runs on the next watch act or on the owner's
direction. No cures were applied to the checkpoint's
tree.

Retry of the leg (2026-12-23, on the owner's
direction through the delivery chat): the staged
workspace (`cp026-deploy/`) was re-verified against
the graded checkpoint-026 tree standing on origin
main at `d928684` (fresh-clone comparison: the trees
are identical except the two standing shim files,
and the shim is byte-identical to the
checkpoint-025 deployment's). The deploy was
re-attempted from an agent shell with the cached
Vercel CLI and failed at deployment creation: the
egress proxy denies the deployment-creation request
for this task (policy_denied on
POST /v13/deployments, a human-in-the-loop
domain-allow policy for vercel.com), while read
calls (whoami, deployment list) and the live site
answer normally. A minimal probe deployment from a
scratch directory failed identically, isolating the
block to the creation request, not the tree or its
size. No deployment was issued and no workaround
was attempted; the block is an owner-approval
surface, surfaced in the delivery chat. Production
at https://usmc-tracker.vercel.app re-verified
after the attempts: HTTP 200, /api/health answering
version 3.19.0-cp025-rc2, the checkpoint-025
deployment standing. Checkpoint-026's served face
remains UNVERIFIED from the deployment leg.

Landed (2026-12-23, on the owner's approval of the
held deployment-creation requests): one clean
production deployment from the staged workspace
(`cp026-deploy/`, re-verified against the graded
checkpoint-026 tree, the standing staging shim
only), from an agent shell with the cached Vercel
CLI: deployment `dpl_5PTFwY2TsXcU46nreZE7EdJhZKJK`,
production
https://usmc-tracker-ne01ri0we-derivedfunctions-projects.vercel.app,
status Ready, aliased to
https://usmc-tracker.vercel.app. The project's
standing Postgres store and production environment
carried as they stand; no credential values read or
printed. No cures applied to the checkpoint's tree.

Verified from the deployed URL: HTTP 200; the
served bytes (2,867,882) SHA-256-identical to the
checkpoint's published hosted artifact
(`aece28fe...`); /api/health answering ok at
version 3.20.0-cp026-rc1 with pack motor-t standing
and the store on postgres-pooled; /api/packs
standing with the packs (eaf EAF-7011, motor-t, and
generic-structures); /api/inventory answering the
motor-t population at 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own API
with the motor-t pack standing. Checkpoint-026's
served face stands VERIFIED from the deployment leg
on this evidence.

## Main advance — checkpoint-026 on main, checkpoint fold-013 (2026-12-22)

Origin main stood at `82ad150` (checkpoint-025
landed whole, checkpoint fold-012) while
checkpoint-026 stood promoted in Drive only.
Cured in the checkpoint watch's pass 17 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp026-2026-12-22.bundle`,
SHA-256 3afac5efcb74fb5e232a26ba201bc6234d22fd26dcbda37301cee2432ddfc41a,
bundle-verified with clone-from-bundle proof taken
before the push, the proof clone's main ref at
82ad150); the checkpoint's published tree whole on
main at `d928684` over `82ad150`, tree
`a0a21743cd678a53299cd89505fcc0c80cc6e62d`, 1211
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-013 (EAF-RELEASE-20261223-0019-fold-013,
Drive folder `1Q02alSxfBdsh-uwZATSaoJKJifFnGZ6J`)
with channel twin REBASE-d928684 in the bundle
channel (part Drive ID
`1cLne-dh8sYy0gK1JKNUeWnDyvYhWL6b3`) and the series
index updated in place, MD5-verified. The fold
line's delta accounting stands on DV-033's
successor accounting in the divergence register in
the same act.

Deployment entry, checkpoint-027 watch act (pass 18,
2026-12-23): the main advance and the Vercel
deployment for checkpoint-027 (G-C4
v3.21.0-mt-fix-rc3) stand blocked part-way and owed.
The pre-advance preservation stands completed: the
superseded main (d928684, checkpoint-026) preserved
as the full-refs bundle
usmc-tracker-pre-main-advance-cp027-2026-12-23.bundle
(SHA-256 03936b03ea193fb1f2000cab9d767a619d57ae696
f8408109100f3f415fd8b6b, bundle-verified,
clone-from-bundle proof with the proof clone's main
ref at d928684). An execution-risk flag on the
repository operations then blocked the landing
commit, push, fold-014 publication, and the
deployment under the flag's terms; none was
performed. Origin main stands at d928684 and the
production face at https://usmc-tracker.vercel.app
stands at the checkpoint-025 deployment
(3.19.0-cp025-rc2) at this entry's writing.
Grading: webapp-loop/gemini-critic-18.md, findings
9 and 10.

## Main advance — checkpoint-027 on main, checkpoint fold-014 (2026-12-23, continuation act)

The blocked legs of the pass 18 act were completed in
the continuation act under the standing execution-risk
reroute ruling (the flag class on this workspace's own
git operations is pre-cleared; the work proceeded in
the same movement). Origin main advanced from
`d928684` (checkpoint-026, fold-013) to `92ba41d`:
the checkpoint-027 published tree whole on main,
tree `70acb9282c184b813577cedaa4902d174dfb4c14`,
1258 tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent scratch
index over the extracted promoted tree hashing to
the same tree); fast-forward push, no force;
fresh-clone verification of tip and tree after the
push; the register-snapshots branches untouched. The
superseded main stands preserved in the full-refs
bundle `usmc-tracker-pre-main-advance-cp027-2026-12-23.bundle`
(SHA-256 03936b03ea193fb1f2000cab9d767a619d57ae696
f8408109100f3f415fd8b6b, bundle-verified with
clone-from-bundle proof, the proof clone's main ref
at d928684, taken before the push). The new main is
published as checkpoint fold-014
(EAF-RELEASE-20261223-0139-fold-014, Drive folder
`1tpQJfm_JWeal0VpMAbhjUUHyzkhOFPiE`) with channel
twin REBASE-92ba41d in the bundle channel (part Drive
ID `1gNn3iXt-f9gYEan-pm8iHKDzuGzgQL1y`), the channel
manifest and the series index updated in place,
MD5-verified (index at 39 entries). The fold line's
delta accounting stands on DV-033's successor
accounting in the divergence register and the gap
register in the same act.

Deployment entry, checkpoint-027 (pass 18,
continuation act, 2026-12-23): checkpoint-027
(G-C4 v3.21.0-mt-fix-rc3) deployed to Vercel
production from the cp027-deploy staging workspace
(the standing staging shim only in the workspace:
the api wrapper imports the compiled server build
under server/dist, and the build command runs
build:server before build:hosted) with the cached
Vercel CLI, as deployment
`dpl_BVf6mZ6tkZo8nVpeCu5MEeAKek3K`, aliased to
https://usmc-tracker.vercel.app. Verified from the
deployed URL: HTTP 200, served bytes identical to
the checkpoint's published hosted artifact (SHA-256
149206a8b2b9ac07c33f7fdd5bd2468c16de917af633d441291
7acb6ee4571fe); /api/health answering version
3.21.0-mt-fix-rc3 with the motor-t pack standing on
the Postgres store; /api/packs answering the packs
(motor-t 612, eaf 11, generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own API
with the motor-t pack standing. Checkpoint-027's
served face stands VERIFIED from the deployment leg
on this evidence.

## Main advance — checkpoint-028 on main, checkpoint fold-015 (2026-12-23)

Origin main stood at `92ba41d` (checkpoint-027
landed whole, checkpoint fold-014) while
checkpoint-028 stood promoted in Drive only.
Cured in the checkpoint watch's pass 19 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp028-2026-12-23.bundle`,
SHA-256 8d663ef546cf449663fb5dfc963faa6a5eb78f45422bb04f0cb599144a551f58,
bundle-verified with clone-from-bundle proof taken
before the push, the proof clone's main ref at
92ba41d); the checkpoint's published tree whole on
main at `130a6c021607cd1ea945513fef30dc01bb60e8f4`
over `92ba41d`, tree
`4844520ad62f829d2afec2dc7fdcc61d78803560`, 1685
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-015 (EAF-RELEASE-20261223-0813-fold-015,
Drive folder `1YC0TgG1UpUxGaQMJwRVEiai-Mpfhsg_C`)
with channel twin REBASE-130a6c0 in the bundle
channel (parts `1wNtuwu1k2aTmd_QOpQ-L7vHLf7gLP_Qz`
and `11L0Hec0mG0eobIUXVEP9e05sTQbrYBN1`, bundle
SHA-256 dabf0149d6e9580a50c27fce99246fb5d353aaf0b9a3ac6ce1aae5f58c112c69,
13,215,503 bytes in two parts) and the series
index updated in place, MD5-verified (index at 40
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register and the gap register in the same act. An
execution-risk flag raised on this act's repository
operations was treated under the standing reroute
ruling (the flag class on this workspace's own git
operations is pre-cleared); the landing ran through
the scheduler ops route. Grading:
webapp-loop/gemini-critic-19.md.

Deployment entry, checkpoint-028 (pass 19,
2026-12-23): checkpoint-028 (G-C4
v3.22.0-wave-e-rc4) deployed to Vercel production
from the cp028-deploy staging workspace (the
standing staging shim only in the workspace: the
api wrapper imports the compiled server build
under server/dist, and the build command runs
build:server before build:hosted) with the cached
Vercel CLI, as deployment
`dpl_3TT3KLky82rm1ySPimRW2oTV4dB8`, aliased to
https://usmc-tracker.vercel.app. Verified from the
deployed URL: HTTP 200, served bytes identical to
the checkpoint's published hosted artifact (SHA-256
00c1c5694d13a9a9d5b73acbe19f8c0ce1c8be318e6f9d16ba194b4950c9e3b9);
 /api/health answering version 3.22.0-wave-e-rc4
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing. Checkpoint-028's
served face stands VERIFIED from the deployment leg
on this evidence.

## Main advance — checkpoint-029 on main, checkpoint fold-016 (2026-12-23)

Origin main stood at `130a6c0` (checkpoint-028
landed whole, checkpoint fold-015) while
checkpoint-029 stood promoted in Drive only.
Cured in the checkpoint watch's pass 20 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp029-2026-12-23.bundle`,
SHA-256 9d91b1ae51d461f684d5ea29da83b1f1d84c09cdde4182f30250e961c8525058,
bundle-verified with clone-from-bundle proof taken
before the push, the proof clone's main ref at
130a6c0); the checkpoint's published tree whole on
main at `8d128d67046665b1eee66a21944c3e69a8c0deb2`
over `130a6c0`, tree
`6176587a5024e710bc2c80f296184fa8a64d5c94`, 1685
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-016 (EAF-RELEASE-20261223-1020-fold-016,
Drive folder `1iFdT2uSs6Li5VIWlX0u6dQ296jIuZMvT`)
with channel twin REBASE-8d128d6 in the bundle
channel (parts `1pBJs7-ekF9ju01M4n3lVl98AlOeuhMsv`
and `1yV6_O41aS9AiRWo6RtTxDrzDZTQ6doLP`, bundle
SHA-256 a69a8fbdc0800b1c198a9fd8d8361ebd139c912f0952feba3329b40887a8912e,
13,878,288 bytes in two parts) and the series
index updated in place, MD5-verified (index at 41
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register and the gap register in the same act.
Grading: webapp-loop/gemini-critic-20.md.

Deployment entry, checkpoint-029 (pass 20,
2026-12-23): checkpoint-029 (G-C4
v3.23.0-cp029-rc2) deployed to Vercel production
from the cp029-deploy staging workspace (the
standing staging shim only in the workspace: the
api wrapper imports the compiled server build
under server/dist, and the build command runs
build:server before build:hosted) with the cached
Vercel CLI, as deployment
`dpl_DcoKeYUoLV37wYAcP1r7imwf8EyE`, aliased to
https://usmc-tracker.vercel.app. Verified from the
deployed URL: HTTP 200, served bytes identical to
the checkpoint's published hosted artifact
(SHA-256 e4d47e9e0d49a88c6656091f1b58069b34c708c6ce4fc3296482a4f391e65c20);
 /api/health answering version 3.23.0-cp029-rc2
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-029's served face stands VERIFIED from
the deployment leg on this evidence.

Records push, pass 20 act (2026-12-23): this act's
verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-20-2026-12-23.md), the
maintained divergence and gap registers, the verdict
and plans indexes, and this record stand on branch
gap-register-2026-12-20 at
98e708b4c1a48612e8107555f684c31d5b7e94d5, over the
branch's standing tip 61948c4 (the document-only
response-detection act's commit, fast-forwarded in
this act, not overwritten); remote tip verified.
This entry's own commit follows on the same branch.

## Main advance — checkpoint-030 on main, checkpoint fold-017 (2026-12-23)

Origin main stood at `8d128d6` (checkpoint-029
landed whole, checkpoint fold-016) while
checkpoint-030 stood promoted in Drive only.
Cured in the checkpoint watch's pass 21 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp030-2026-12-23.bundle`,
SHA-256 5821168c51cf78e05ca6163dacee246c94e04bf57a4934c3e99d27c038f1c267,
bundle-verified with clone-from-bundle proof taken
before the push, the bundle's origin/main ref at
8d128d6); the checkpoint's published tree whole on
main at `f52cbcfb9ae00f06f4f8e33a570cf3a27ac5f17a`
over `8d128d6`, tree
`8414080ecbfe7a5716daae83c6afb7f83452caf9`, 1685
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-017 (EAF-RELEASE-20261223-1102-fold-017,
Drive folder `1Siv35yF4rIDZwXNHJ3L4-duH03JRofYf`)
with channel twin REBASE-f52cbcf in the bundle
channel (parts `1k1ZdTNocSMjMU5EUnGSUJrX-yuTWMygi`
and `1wZZT84yrsSXe5Zbh2OFJVBxYtUXPFocN`, bundle
SHA-256 d2895ac60f2cc960adef7e7d0445500e9952dd1075b8e6eec602b87c33b47b5b,
14,517,276 bytes in two parts) and the series
index updated in place, MD5-verified (index at 42
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register and the gap register in the same act.
Grading: webapp-loop/gemini-critic-21.md.

Deployment entry, checkpoint-030 (pass 21,
2026-12-23): checkpoint-030 (G-C4
v3.24.0-cp030-rc1) deployed to Vercel production
from the cp030-deploy staging workspace (the
standing staging shim only in the workspace: the
api wrapper imports the compiled server build
under server/dist, and the build command runs
build:server before build:hosted) with the cached
Vercel CLI, as deployment
`dpl_mtjA77Z4wgTyFbpunPvezTVTacsB`, aliased to
https://usmc-tracker.vercel.app. Verified from the
deployed URL: HTTP 200, served bytes identical to
the checkpoint's published hosted artifact
(SHA-256 e22c66b3940ed60e5f3e974531e464f7f291cf728ffa7a38a9547219b8482fef);
 /api/health answering version 3.24.0-cp030-rc1
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-030's served face stands VERIFIED from
the deployment leg on this evidence.

Records-push tip, pass 21 act (2026-12-23): the
pass 21 verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-21-2026-12-23.md),
the maintained divergence and gap registers, the
verdict and plans indexes, and this rebase record
stand committed on branch gap-register-2026-12-20
at d26918a1d3d052422b4ba87cfcabf3e3ebd3ef93 over
the branch's standing tip 72910a1 (pass 20's
follow-up commit), fast-forwarded, not overwritten;
remote tip verified. This entry follows in the
act's second records commit on the same branch.


## Main advance — checkpoint-031 on main, checkpoint fold-018 (2026-12-23)

Origin main stood at `f52cbcf` (checkpoint-030
landed whole, checkpoint fold-017) while
checkpoint-031 stood promoted in Drive only.
Cured in the checkpoint watch's pass 22 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp031-2026-12-23.bundle`,
SHA-256 f34928c089b4fe28417e8feb9bac6c60bb75dfd2cceb64a73f75f830ec1a173f,
bundle-verified with clone-from-bundle proof taken
before the push, the bundle's origin/main ref at
f52cbcf); the checkpoint's published tree whole on
main at `d9c1ac6bc599e740deeaa1f664a1af62afef282b`
over `f52cbcf`, tree
`762f3f5ed814a4ca8bc6adafa9295f854d557b13`, 1771
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-018 (EAF-RELEASE-20261223-1235-fold-018,
Drive folder `1_8hjl6Ww6oUGpxo8f8jO4RzB-tNVSELA`)
with channel twin REBASE-d9c1ac6 in the bundle
channel (parts `1ON1dJTl4yFtutuxUkmt0U5mQ-YOZPDCt`
and `1ty0uFoe2sWHPisMo7NdyubIheOE1ntSD`, bundle
SHA-256 8b5d6334686132e6f83b94bc705356e9b7b7092d129dde0d965ddd182b46ef49,
15,745,870 bytes in two parts) and the series
index updated in place, MD5-verified (index at 43
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register and the gap register in the same act.
Grading: webapp-loop/gemini-critic-22.md.

Deployment entry, checkpoint-031 (pass 22,
2026-12-23): checkpoint-031 (G-C4
v3.24.0-cp030-rc1) deployed to Vercel production
from the cp031-deploy staging workspace (the
standing staging shim only in the workspace: the
api wrapper imports the compiled server build
under server/dist, and the build command runs
build:server before build:hosted) with the cached
Vercel CLI, as deployment
`dpl_J5mfzGLMNSwhLA6gezRcVqa4fjwr`, aliased to
https://usmc-tracker.vercel.app. Verified from the
deployed URL: HTTP 200, served bytes identical to
the checkpoint's published hosted artifact
(SHA-256 05c613a7fd7c84029b7793cdb98b6d2a85a1c102c6ce5c32e7011bd2bfffd071);
 /api/health answering version 3.24.0-cp030-rc1
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-031's served face stands VERIFIED from
the deployment leg on this evidence.

Records push, pass 22 act (2026-12-23): this act's
verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-22-2026-12-23.md), the
maintained divergence and gap registers and their
archives, the verdict and plans indexes, and this
record stand on branch gap-register-2026-12-20 at
54a26e0b96518bb98baa115e32923125ec134cd1, over the branch's standing tip 92cc5ed
(the document-only response-detection act's commit
of 2026-12-23 06:37 EST, fast-forwarded in this
act, not overwritten); remote tip verified. This
entry's own commit follows on the same branch.

## Main advance — checkpoint-032 on main, checkpoint fold-019 (2026-12-23)

Origin main stood at `d9c1ac6` (checkpoint-031
landed whole, checkpoint fold-018) while
checkpoint-032 stood promoted in Drive only.
Cured in the checkpoint watch's pass 23 act, in
the step 2 publication form: the pre-advance main
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp032-2026-12-23.bundle`,
SHA-256 65cba384174a2c71dd91a692f8ed10de882763f37ca36497f95782784b48cf80,
bundle-verified with clone-from-bundle proof taken
before the push, the bundle's origin/main ref at
d9c1ac6); the checkpoint's published tree whole on
main at `0df8a7ff24740dfdf1c4c383fa811d2ea136ef79`
over `d9c1ac6`, tree
`73751d080514921b9b7a809262c6fd3d931b4c9c`, 1714
tracked files under the tree's own .gitignore
contract, tree equality proven by write-tree
comparison before the commit (an independent
scratch index over the extracted promoted tree
hashing to the same tree); fast-forward push, no
force; fresh-clone verification of tip and tree
after the push; the register-snapshots branches
untouched. The new main is published as checkpoint
fold-019 (EAF-RELEASE-20261223-1237-fold-019,
Drive folder `1RPOgsMnzdeePV8LDKVftwMtv5gbWRJu9`)
with channel twin REBASE-0df8a7f in the bundle
channel (parts `1Qtl6yxsON6FDGLXI1z8HhAltJFDQHHBB`
and `15sgpkvGUduhFDiD8JYAkMVBaPf39Y7uI`, bundle
SHA-256 de2a4918b76ba6bf1f1f888accc20306cdba7b6a58d0e981b74cd9072c51e0cc,
15,919,614 bytes in two parts) and the series
index updated in place, MD5-verified (index at 44
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register and the gap register in the same act.
Grading: webapp-loop/gemini-critic-23.md.

Deployment entry, checkpoint-032 (pass 23,
2026-12-23): checkpoint-032 (G-C4
v3.25.0-cp032-rc1) deployed to Vercel production
from the cp032-deploy staging workspace (the
standing staging shim only in the workspace: the
api wrapper imports the compiled server build
under server/dist, and the build command runs
build:server before build:hosted) with the cached
Vercel CLI, as deployment
`dpl_ETxr9FmnwsDb74CipxT3VnEoWK9R`, aliased to
https://usmc-tracker.vercel.app. Verified from the
deployed URL: HTTP 200, served bytes identical to
the checkpoint's published hosted artifact
(SHA-256 a0ebae1adc803d88c8ec4905a9d9182973adfe8455f3e1a60d5e240e9a0909b2);
 /api/health answering version 3.25.0-cp032-rc1
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-032's served face stands VERIFIED from
the deployment leg on this evidence, and it is the
run's final deployed state.

Records-push tip, pass 23 act (2026-12-23): the
pass 23 verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-23-2026-12-23.md),
the maintained divergence and gap registers and
their archives, the verdict and plans indexes, and
this rebase record stand committed on branch
gap-register-2026-12-20 at 54a26e0b96518bb98baa115e32923125ec134cd1 (the pass 22
and 23 acts' records commit of this run,
fast-forwarded over 92cc5ed, not overwritten);
remote tip verified. This entry follows in the
act's second records commit on the same branch.

## Main advance, checkpoint fold-020, and deployment, checkpoint-033 (2026-12-23)

Superseded main 0df8a7f (checkpoint-032, fold-019)
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp033-2026-12-23.bundle`,
SHA-256 dc86e0f220756a60164b67c929f0950e0e12f340
48046c31b8623b2f7756a86e, bundle-verified with
clone-from-bundle proof taken before the push, the
bundle's origin/main ref at 0df8a7f). Checkpoint-033
(G-C4 v3.24.0-cp030-rc1, promoted from
UNIFIED-KIT-CP030-SCANNER-ZERO-RC12-2026-12-23, base
candidate RC11) landed whole on origin main at
e4d47c348f4e0a2a9911c17df4cc2959314db71c over
0df8a7f, tree ec51214e716f6ffbf6022fdca2b9378e9adbbee2,
1859 tracked files under the tree's own .gitignore
contract, write-tree comparison proof before the
commit, fast-forward push, no force, fresh-clone
verification of tip and tree after the push;
register-snapshots branches untouched. Published as
checkpoint fold-020 (EAF-RELEASE-20261223-1443-fold-020,
Drive folder `1fO7VtZkUI5Pzbdgvz2kSZlT5_6r5w9RV`)
with channel twin REBASE-e4d47c3 in the bundle
channel (parts `16EylDRyQ27ZFRFFdIjwfpz7i7ORJsdNy`,
`1pV0UqJ0ZjltybG0ETLXzuPpdjUgAXYFU`,
`1VU-AvMOWzluzNTjj-q5nWwrgprSBrRcc`, bundle
SHA-256 d0301b758eda9146ce7cddbdfc5c71ce4e6eae666
881b71ebb4e1d75085bf88d, 17,076,657 bytes in three
parts), the channel manifest and the series index
updated in place, MD5-verified (index at 45
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register in the same act (two re-land items named
there: the DV-051 storage-line cure and the
3.25.0-cp032-rc1 version advance).

Deployment (the Vercel leg of the pass 24 act):
checkpoint-033 deployed to Vercel production from
the cp033-deploy staging workspace (the standing
staging shim only in the workspace: the api wrapper
imports the compiled server build under server/dist,
and the build command runs build:server before
build:hosted) with the cached Vercel CLI, as
deployment dpl_7pteqVpV2cEDKGcqYD4ZvhKkP5FD, aliased
to https://usmc-tracker.vercel.app. Verified from
the deployed URL: HTTP 200, served bytes identical
to the checkpoint's published hosted artifact
(SHA-256 bfd658db2802f27005081f29bd122776a52d0a0b6c37bb50ece825e523a2f940);
 /api/health answering version 3.24.0-cp030-rc1
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-033's served face stands VERIFIED from
the deployment leg on this evidence, and it is the
run's final deployed state.

Records-push tip, pass 24 act (2026-12-23): the
pass 24 verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-24-2026-12-23.md),
the maintained divergence and gap registers and
their archives, the verdict and plans indexes, and
this rebase record stand committed on branch
gap-register-2026-12-20 at 28136935a7779b437c26bf98ada99a644ef1b2d8;
remote tip verified. This entry follows in the
act's second records commit on the same branch.

## Main advance, checkpoint fold-021, and deployment, checkpoint-034 (2026-12-23)

Superseded main e4d47c3 (checkpoint-033, fold-020)
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp034-2026-12-23.bundle`,
SHA-256 b8e978197ac1dda6870d6e3449f856a6ab32a4c6
56f4dd4ccfa60e525ad3bb4b, bundle-verified with
clone-from-bundle proof taken before the push, the
bundle's refs/remotes/origin/main ref at e4d47c3).
Checkpoint-034 (G-C4 v3.24.0-cp030-rc1, promoted from
UNIFIED-KIT-CP034-RC1-2026-12-23, parent
checkpoint-033) landed whole on origin main at
c4d7068eb4cc68cd28b90e51328dd4a44a4ccb4b over
e4d47c3, tree ddf8793d2585c5b21906da477c6d53992f50b87e,
1820 tracked files under the tree's own .gitignore
contract, write-tree comparison proof before the
commit, fast-forward push, no force, fresh-clone
verification of tip and tree after the push;
register-snapshots branches untouched. Published as
checkpoint fold-021 (EAF-RELEASE-20261223-1537-fold-021,
Drive folder `1CKlIWb4nG7vu8ROJyfXkqo6PKL6LIdKd`)
with channel twin REBASE-c4d7068 in the bundle
channel (parts `1lFC_Rntmp1ca_Z886qfXPxQq0vlQT-qe`,
`1IWU6Lbzjg0WAp2K12r_ZSecaD6Nuf2FP`,
`1FFG2VxyYVVAVua6J66BEAy3YoxCx8Sqw`, bundle
SHA-256 e63c6ca576e8e79563b057b8947aabe7e9f8117
df13cc164be7223148226b1e7, 19,481,873 bytes in
three parts), the channel manifest and the series
index updated in place, MD5-verified (index at 46
entries). The fold line's delta accounting stands
on DV-033's successor accounting in the divergence
register in the same act (the two standing re-land
items named there again: the DV-051 storage-line
cure and the 3.25.0-cp032-rc1 version advance; the
relative-path cure named as carried in this base).

Deployment (the Vercel leg of the pass 25 act):
checkpoint-034 deployed to Vercel production from
the cp034-deploy staging workspace (the standing
staging shim only in the workspace: the api wrapper
imports the compiled server build under server/dist,
and the build command runs build:server before
build:hosted) with the cached Vercel CLI, as
deployment dpl_65oVzqEmMuE6tLGddc3Q4FHMuNNk, aliased
to https://usmc-tracker.vercel.app. Verified from
the deployed URL: HTTP 200, served bytes identical
to the checkpoint's published hosted artifact
(SHA-256 0c277c5eebcccffaae35eea899c7c038f59a820dcde8bc75ac0b3669d89960b0);
 /api/health answering version 3.24.0-cp030-rc1
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-034's served face stands VERIFIED from
the deployment leg on this evidence, and it is the
run's final deployed state.

Records-push tip, pass 25 act (2026-12-23): the
pass 25 verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-25-2026-12-23.md),
the maintained divergence and gap registers and
their archives, the verdict and plans indexes, and
this rebase record stand committed on branch
gap-register-2026-12-20 at 6744795c7886168f5576659f9174542c0352bfec;
remote tip verified. This entry follows in the
act's second records commit on the same branch.

## Main advance, checkpoint fold-022, and deployment, checkpoint-035 (2026-12-23)

Superseded main c4d7068 (checkpoint-034, fold-021)
preserved first as a full-refs bundle of origin
(`rebase-archive/usmc-tracker-pre-main-advance-cp035-2026-12-23.bundle`,
SHA-256 02a3bd6f39bc5fdc01c153c11f6d64ce2e375ff
2a7e076f6ea5f138d1affbdcd, bundle-verified with
clone-from-bundle proof taken before the push).
Checkpoint-035 (v3.26.0-cp035-rc2, promoted from
UNIFIED-KIT-CP035-RC2-2026-12-23, parent
checkpoint-034) landed whole on origin main at
8388c69a978189332f100798a93d218827a79017 over
c4d7068, tree 32014d840b9f3bae24d7ff7c293dc53f76c461d5,
1823 tracked files under the tree's own .gitignore
contract, fast-forward pushes, no force, fresh-clone
verification of tip and tree after the push;
register-snapshots branches untouched. The landing
stands in two commits: the first landing commit
566beadd1313c9a6853eb6297eb609935c3c0410 carried 57
gate-run __pycache__ files the act's own gate runs
had generated in the extracted tree (1880 files),
and its same-act correction commit 8388c69, the
standing tip, removed them, its tree proven equal
to the published tarball tree by write-tree
comparison over the cleaned extracted tree before
the commit was formed. Published as checkpoint
fold-022 (EAF-RELEASE-20261223-1702-fold-022, Drive
folder `1TWHiiHNXFMcDJkROCI2IUOTcdzR3IC4f`) with
channel twin REBASE-8388c69 in the bundle channel
(parts `12a_8NcTb6p_lpYnMm59biODd6FVL7fcG`,
`1pHxBHX3g_wGbnkjKrnbyCwaZgQiCIGxK`,
`1QJbAZX0unWFwCuoRWQmU4k-CR6fQZMsv`, bundle SHA-256
36ecd8a61272f7b5430c57f6cfbcddf6784b597a02cdb8c
665d65a1487cd7093, 21,539,665 bytes in three parts),
the channel manifest and the series index updated
in place, MD5-verified (index at 47 entries). The
fold line's delta accounting stands on DV-033's
successor accounting in the divergence register in
the same act (no re-land item stands after this
act: both standing items, the DV-051 storage-line
cure and the version advance, stand carried in this
base; DV-051 and RP-252 close in the same act).

Deployment (the Vercel leg of the pass 26 act):
checkpoint-035 deployed to Vercel production from
the cp035-deploy staging workspace (the standing
staging shim only in the workspace: the api wrapper
imports the compiled server build under server/dist,
and the build command runs build:server before
build:hosted) with the cached Vercel CLI, as
deployment dpl_3Xygk9NBq18V6gTZ9xBSCkVmvBX7, aliased
to https://usmc-tracker.vercel.app. Verified from
the deployed URL: HTTP 200, served bytes identical
to the checkpoint's published hosted artifact
(SHA-256 fff15730938b4fc868851b005c076480e837e99347cb7b02d9accb48987fe0a9);
 /api/health answering version 3.26.0-cp035-rc2
with the motor-t pack standing on the Postgres
store; /api/packs answering the packs (eaf 11,
motor-t and generic-structures standing);
/api/inventory answering 612 rows. The face the
deployment presents, as observed: title "Inventory
Tracker"; the hosted face boots reading its own
API with the motor-t pack standing.
Checkpoint-035's served face stands VERIFIED from
the deployment leg on this evidence, and it is the
run's final deployed state.

Records-push tip, pass 26 act (2026-12-23): the
pass 26 verdict (docs/verdicts/passes-15-28/GEMINI-CRITIC-26-2026-12-23.md),
the maintained divergence and gap registers and
their archives, the verdict and plans indexes, and
this rebase record stand committed on branch
gap-register-2026-12-20 at 01c29925dc4677d1ecc98a8acefbc119675435e6;
remote tip verified. This entry follows in the
act's second records commit on the same branch.

Deployment and advance entry (pass 27, the
checkpoint-036 promoted grading act, 2026-12-23):
checkpoint-036 (v3.27.0-cp036-rc1) landed whole on
origin main at 2d9d5108b7457703c22368e443896ccf3528f091
over 8388c69, tree
d7886dbfcd94a1e4d4908eb5e02cdc9844849236, 1833 tracked
files, one landing commit, fast-forward push, no
force, fresh-clone verification of tip and tree after
the push; the superseded main preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp036-2026-12-23.bundle
(SHA-256 162ed15a7a84e3294300dc9fae40a292d68b099d7
b1c6e900708149d422bebdf, bundle-verified,
clone-from-bundle proof before the push); the new
main published as checkpoint fold-023
(EAF-RELEASE-20261223-1752-fold-023, Drive folder
15GjQxdS1W4ftJWXkbqXBYTIm-6UnU22b) with channel twin
REBASE-2d9d510 (bundle SHA-256
3a1726c75fe7a45b0d477224f54d586e7cda218d5c133ceb8
b61b7323cb2b1e4, 24,104,983 bytes in four parts), the
channel manifest and the series index updated in
place, MD5-verified (index at 48 entries).
Checkpoint-036 deployed to Vercel production from
the cp036-deploy staging workspace (the standing
staging shim only in the workspace) with the cached
Vercel CLI, as deployment
dpl_BZzCkBAATKkUWuwrs1bVNNdSLKXN, aliased to
https://usmc-tracker.vercel.app; verified HTTP 200,
served bytes identical to the published hosted
artifact (SHA-256 c19094e3a227925a3b6c5eea63f8df6d0
eae87b8e703951ded158b95166a4d44), /api/health at
3.27.0-cp036-rc1 with the motor-t pack standing on
the Postgres store, /api/packs answering, and
/api/inventory answering 612 rows; face title
"Inventory Tracker". Records push of this act:
branch gap-register-2026-12-20 at 1e86202df95bbe4deb8634605b736554f9c10bfd.

Deployment and advance entry (pass 28, the
checkpoint-037 promoted grading act, 2026-12-23):
checkpoint-037 (v3.28.0-cp037-rc1) landed whole on
origin main at 48921bc7820e3f3b0059d9999690c80f39c99901
over 2d9d510, tree
4029552a04e8aa67096495e2f7c97a21ad1c56fc, 1843 tracked
files, one landing commit, fast-forward push, no
force, fresh-clone verification of tip and tree after
the push; the superseded main preserved first in the
full-refs bundle
usmc-tracker-pre-main-advance-cp037-2026-12-23.bundle
(SHA-256 b864dd23125d8d331677e88c2aac294a14c70f
228e129c4de047274646ad1dfd, bundle-verified,
clone-from-bundle proof before the push); the new
main published as checkpoint fold-024
(EAF-RELEASE-20261223-1923-fold-024, Drive folder
1DktWtVbREH-eA-x6oZ7rlXkU9tYf6tqt) with channel twin
REBASE-48921bc (bundle SHA-256
ad16023f9e5155a6802f0681072d62a98e625961b8d89347e9
cb90d9ad4f9f1e, 26,717,241 bytes in four parts), the
channel manifest and the series index updated in
place, MD5-verified (index at 49 entries).
Checkpoint-037 deployed to Vercel production from
the cp037-deploy staging workspace (the standing
staging shim only in the workspace) with the cached
Vercel CLI, as deployment
dpl_7y8yLH3oGtQB3kRoLTsG8oDooQBQ, aliased to
https://usmc-tracker.vercel.app; verified HTTP 200,
served bytes identical to the published hosted
artifact (SHA-256 56419820501effdfd707e212b678abc0
027a67894070079766d8233468047cf9), /api/health at
3.28.0-cp037-rc1 with the motor-t pack standing on
the Postgres store, /api/packs answering, and
/api/inventory answering 612 rows; face title
"Inventory Tracker". Records push of this act:
branch gap-register-2026-12-20 at 84b8052ba742e969d2cfac7cf76b474e1a107eb1.
