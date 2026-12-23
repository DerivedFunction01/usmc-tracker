# Checkpoint Layout Redesign — Proposal Beside the Release-Train Plan

Status: this side's proposal, published beside Gemini's
`EAF-6HR-RELEASE-TRAIN-PLAN-2026-12-20.md`, not an amendment to
it. The plan stands at its own Gate 0 (plan review) as a DRAFT
awaiting the owner's approval; nothing in this document changes
the plan, moves a checkpoint, or re-issues anything. It redesigns
the checkpoint layout on paper, from the evidence of the two
checkpoints already executed under the plan, and prices what
adopting it would take. If Gate 0 adopts the redesign, the plan
amendments it requires are listed in §6 as an amendment list for
the plan's owner to make, not made here.

## Findings first

1. **One word, two lineages.** "Checkpoint" currently names
   Gemini's G-C4 layout checkpoints (checkpoint-001, -002 under
   `Releases/`) and, in this side's usage, this side's fold tips
   (the release channel's F11-57d0849, F12-960e752). The two
   lines share no schema, no folder form, and no index. The
   redesign's first act is a two-lineage form with the lineage
   named in the checkpoint's folder name and on its manifest's
   face (§1).
2. **The executed checkpoints do not match the plan's own
   layout, or each other.** The plan's §2.1 folder form
   (candidates/, a docs-scripts zip, build_from_zips.py, release
   notes, a shelf index) appears in neither executed checkpoint.
   Checkpoint-001 is five flat files; checkpoint-002 is eleven,
   including a 176 KB `eaf_folder_state.json` runtime-state file
   the plan's form never names. The in-git contract changed
   between the two checkpoints without a stated change
   (checkpoint-001: 8 entries including `packs/motor_t/`;
   checkpoint-002: a different set, no `packs/motor_t/` at all),
   and publishing checkpoint-002 to git took 15 judgment calls
   outside any contract, one of them a true judgment call
   (`tools/file-origin-probe.html`). A layout whose contract must
   be re-derived per checkpoint is not a contract (§2).
3. **The privacy gate is not a counted gate in the v1 schema.**
   The plan's hard requirement is counted language (0 excluded
   photo bytes/IDs, 0 street addresses, 0 GPS, 0 raw PII), but
   manifest schema v1 has no PII counter field at all, and
   checkpoint-001's manifest records six excluded-photo-ID hits
   inside its own layout files in the same section that reports
   `out_policy_violations: 0`. The record contradicts itself
   because the schema lets a hit be filed as an "exclusion"
   rather than counted as a violation. Schema v2 makes the gate
   counted fields with a named scanner and a report pointer per
   field, and any count above zero fails the checkpoint (§2).
4. **The register snapshot's contract lives in the wrong file
   and is already stale.** The orphan-branch contract stands
   only in `register.lock.json`; the lock is byte-identical
   across both checkpoints, its status text still reads
   `pinned_to_drive_baseline_pending_first_orphan_commit` after
   the branch it prescribes was created (publication act,
   `register-snapshots/eaf-7011` at f3140d6), and the three
   register CSVs it references carry `sha256: null` with a note
   to compute them later. Schema v2 states the snapshot contract
   in the manifest, with a status enum and no null hashes at
   publish time (§2, §3).
5. **Nothing disposes of checkpoints.** The plan's only
   disposal rule retires staging temps; the executed train runs
   at a 2-hour cadence (checkpoint-001's manifest records it;
   the plan proposes 6 hours and the discrepancy is the plan's
   to settle at Gate 0). At either cadence, immutable checkpoint
   folders accumulate without bound. The redesign gives
   checkpoints the lifecycle the bundle channel already has:
   a stated retention number, a pinned class, and a series
   index that outlives retired folders (§3).
6. **Gate evidence is inherited or scattered.** Checkpoint-001's
   verification section is `gates_inherited_from_v24` — verdicts
   inherited from a prior release, not produced against the
   checkpoint's own artifacts. Checkpoint-002 runs its own gates
   but records them as free-text strings with no per-gate
   evidence artifact and no consumer-form proof. The redesign
   orders the gates and requires each gate's evidence to be an
   artifact produced against this checkpoint (§4).
7. **Two release surfaces face the same consumer.** Gemini
   watches `Releases/` for checkpoints and a second folder,
   `usmc-tracker releases`, for this side's bundle part sets,
   under two unrelated manifest forms. The redesign unifies
   them: one Releases tree, one checkpoint form, the bundle
   part set as the fold lineage's first-class artifact (§1, §2).

## Defect register (the ground every requirement stands on)

| # | Defect or friction | Evidence |
|---|---|---|
| D1 | "Checkpoint" names two lineages interchangeably; manifest `checkpoint_id` ("checkpoint-001") matches neither the plan's schema example (`EAF-RELEASE-<stamp>`) nor the folder name (`EAF-RELEASE-20261220-R1-checkpoint-001`) | Plan §2.3; both executed manifests and folders |
| D2 | Executed folder forms match neither the plan's §2.1 layout nor each other; unplanned artifacts appear (folder state, root raw HTML) | Folder listings, checkpoint-001 (5 files) and checkpoint-002 (11 files) |
| D3 | Privacy gate uncounted in schema; checkpoint-001's manifest self-contradicts (6 ID hits listed, violations 0) | ckpt1 manifest `repo_policy_enforced`; both manifests (no PII field) |
| D4 | In-git contract changed silently between checkpoints; git publication needed 15 out-of-contract judgment calls | ckpt1 `repo_policy_enforced.in_git` vs ckpt2 IN MAIN set; github-publication.md |
| D5 | No parent checkpoint named: checkpoint-002 names a prior *iteration folder* (`eaf-r31-gc4-v2.5-adapters-node`) as its base, and mentions checkpoint-001 only as a preserved baseline | ckpt2 manifest `base_release`, `baselines_preserved` |
| D6 | Register contract only in the lock file; lock byte-identical across checkpoints, status stale after branch creation, referenced CSV hashes null | Both `register.lock.json` files (same MD5, same SHA-256); publication record |
| D7 | No checkpoint retention or disposal rule; cadence (2h executed vs 6h proposed) makes accumulation a certainty, not a risk | Plan §6; ckpt1 manifest `release_train_schedule` |
| D8 | Gate evidence inherited (ckpt1) or free-text without per-gate artifacts (ckpt2); no consumer-form proof gate in either | ckpt1 `gates_inherited_from_v24`; ckpt2 `verification_gates` |
| D9 | Two consumer-facing release surfaces with unrelated manifests (Releases/ checkpoints; `usmc-tracker releases` part sets + rolling manifest) | gemini-release-channel.md (Reading A priced "one more folder" as its cost) |
| D10 | Cadence contradiction: plan proposes a 6-hour train; checkpoint-001's manifest records a running 2-hour schedule | Plan §6 vs ckpt1 `release_train_schedule` — recorded for Gate 0; the layout in §3 is cadence-agnostic and does not depend on the answer |

Choices with no defect behind them are marked **(preference)**
where they appear. Everything else traces to a row above.

## 1. One form, two named lineages

A checkpoint is a single immutable Drive folder in the form of
§3, issued by one of two lineages, and the lineage is part of
its identity:

- **`gc4`** — Gemini's G-C4 layout line: the checkpoint carries
  a repo-layout archive of the G-C4 codebase, its code and
  spatial-asset archives, and its scan/critic evidence.
  (Checkpoint-001 and -002 are this lineage, issued under v1.)
- **`fold`** — this side's tracker-repo line: the checkpoint
  carries a git bundle part set of the repo (main + the fold
  branch, full history), the published merge/split scripts,
  and the fold's verification record. (The release channel's
  F11/F12 releases are this lineage, issued under the channel's
  own form.)

The lineage token stands in the folder name
(`EAF-RELEASE-<YYYYMMDD-HHMM>-<lineage>-<seq>`, §3) and in the
manifest's `lineage` field. No artifact of one lineage is ever
filed as the other, and no text in either line uses the bare
word "checkpoint" for a state that has not been issued in this
form. This ends D1 without forcing either line into the other's
artifact shape: the form is one (folder, manifest, index,
gates, lifecycle); the payload differs by lineage and the
manifest says which.

The separate `usmc-tracker releases` folder folds into this
tree (§5): the next fold release is issued as the first `fold`
checkpoint under `Releases/`, and the channel's rolling manifest
is superseded by the per-checkpoint manifest plus the series
index of §3. The channel's part-set discipline (8,000,000-byte
parts under the measured 10 MB consumer cap, per-part hashes,
merge-on-clean-verify) carries over unchanged — it is the one
part of either executed form that a consumer has already
verified end to end.

## 2. Manifest schema v2

`RELEASE-MANIFEST.json`, schema `eaf-release-manifest-v2`.
Every section below answers a named defect; a field with no
defect behind it is not in the schema.

```json
{
  "schema": "eaf-release-manifest-v2",
  "checkpoint_id": "EAF-RELEASE-20261220-1410-gc4-003",
  "lineage": "gc4",
  "seq": 3,
  "created_at": "<UTC ISO>",
  "immutable": true,
  "supersedes": {
    "checkpoint_id": "EAF-RELEASE-20261220-1210-gc4-002",
    "drive_folder_id": "<id>",
    "manifest_sha256": "<hex>"
  },
  "base": { "lineage-specific, see below" },
  "privacy_gate": {
    "excluded_photo_id_hits": {"count": 0, "by_id": {}, "files": []},
    "pii_hits": {"count": 0, "by_class": {"street_address": 0, "maps_url": 0, "gps_coord": 0, "edipi_or_ssn_pattern": 0}, "files": []},
    "photo_bytes": {"file_count": 0, "bytes": 0},
    "par12_obj_count": 0,
    "scanner": {"name": "scan_eaf_constraints.py", "version": "<v>", "report": {"file": "evidence/scan_report.json", "sha256": "<hex>", "drive_id": "<id>"}}
  },
  "repo_contract": {
    "publishes_to_git": ["<glob>", "..."],
    "never_publishes": ["<glob>", "..."],
    "release_record_only": ["<glob>", "..."],
    "exceptions": []
  },
  "artifacts": [
    {"path": "<folder-relative>", "role": "<role>", "bytes": 0, "sha256": "<hex>", "class": "publishes_to_git | never_publishes | release_record_only"}
  ],
  "register_snapshot": {
    "mos_id": "EAF-7011",
    "orphan_branch": "register-snapshots/eaf-7011",
    "status": "prescribed | created | rotated",
    "branch_tip_commit": "<sha or null while prescribed>",
    "lock_file": {"path": "register.lock.json", "sha256": "<hex>"},
    "snapshot_files": [{"name": "<csv>", "drive_id": "<id>", "bytes": 0, "sha256": "<hex>"}]
  },
  "gates": [ "ordered gate records, §4" ],
  "lineage_payload": { "gc4": { "..." }, "fold": { "..." } }
}
```

**Identity and lineage (D1, D5).** `checkpoint_id` is the folder
name, verbatim — one string, three places (folder, manifest,
index), no short forms. `supersedes` is mandatory from the
second checkpoint of a lineage onward and names the parent
*checkpoint*, never an iteration folder; a first checkpoint
states `"supersedes": null` and says why in its notes.
`base` for `gc4` names the base release (name, version,
archives with hashes, prior checkpoint if the release descends
from one); for `fold` it names the refs carried, each ref's
tip, and the rebase base ref+tip (the channel manifest's
existing fields, carried over).

**Privacy gate, counted (D3).** The gate is four counted
fields, each with its scanner and report pointer on its face.
The rule is arithmetic, not narrative: a checkpoint whose
`excluded_photo_id_hits.count`, `pii_hits.count`,
`photo_bytes.file_count`, or `par12_obj_count` is above zero
has failed the gate and cannot be published, whatever any other
section says. There is no "exclusions" filing category: a hit
is a count. The v1 schema's missing PII counter is the specific
defect this section exists to close — checkpoint-002's clean
standing currently rests on its photo-ID records plus an
independent check by the publishing side, because its own
manifest cannot state a PII count. Under v2 it could, and a
checkpoint that cannot fill a counted field cannot pass.

**Repo contract, positive and negative, total (D4).** The
contract is stated in the manifest as three glob classes —
`publishes_to_git`, `never_publishes`, `release_record_only` —
and the `artifacts` array classifies **every** file in the
folder into exactly one class. Publication to git is then
mechanical: take the `publishes_to_git` class, all of it, and
nothing else. The 15 judgment calls of the checkpoint-002
publication collapse into the classification act, which happens
once, at issue, where the checkpoint's author can be asked —
not at publication, where they cannot. `exceptions` exists for
the `tools/file-origin-probe.html` case (a file the contract's
globs miss but the checkpoint means to publish, or the reverse):
an exception is a named file, a named class, and a one-line
reason, recorded in the manifest. An unrecorded exception is a
classification failure at Gate 0 (§4). The contract may change
between checkpoints — checkpoint-001's `packs/motor_t/` line
legitimately disappeared in checkpoint-002 — but under v2 the
change is a diff between two stated contracts, visible in the
series index, not a silent re-derivation.

**Artifacts, complete (D2).** The `artifacts` array is the
folder's whole contents with role, size, and SHA-256 — the
union of what v1 split between the manifest and the separate
index file. `CHECKPOINT-INDEX.json` continues to exist as the
per-file verification listing (§4, Gate 2) but is generated
from this array, not maintained beside it. For the `fold`
lineage, the bundle part set is a first-class artifact entry:
the whole bundle's name, size, and SHA-256, the part size and
count, and per-part name/size/SHA-256/Drive ID, in the channel
manifest's existing schema — plus the merge/split scripts as
artifacts with their hashes, so the consumer's tools are inside
the checkpoint's integrity perimeter instead of beside it.

**Register snapshot (D6).** The contract moves from the lock
file to this section: MOS namespace, orphan branch name, the
rotation rule (replaceable single commit), and a `status` enum
that the issuing act must keep true — `prescribed` before the
branch exists, `created` with the branch tip commit named,
`rotated` thereafter. `snapshot_files` carries the register
CSVs' Drive IDs **with their SHA-256 hashes computed at issue
time**; a null hash fails Gate 0. The lock file remains, as
the branch's payload and the snapshot's own record, but it is
an artifact under this contract, not the contract's home. A
second MOS namespace (MOTOR-T-3521-3531, standing in the
current lock as `isolated_namespace_ready`) gets its own
snapshot section in its own lineage's checkpoints when it
issues; namespaces never share a section.

**Lineage payloads.** `gc4` keeps v1's 4-layer integrity
headers (register / labeling / assets / records) and its
adapter-boundary record, namespaced so the common schema stays
common. `fold` keeps the channel's release record (release
note, refs, rebase base). Nothing else lineage-specific is
admitted to the manifest; lineage evidence lives in `evidence/`
(§3) and is pointed at, not copied in.

## 3. Folder form, supersession, retention

**Name.** `EAF-RELEASE-<YYYYMMDD-HHMM>-<lineage>-<seq>` in
`Releases/`, where `<seq>` is the lineage's own counter,
zero-padded to three. The stamp is the issue time in
America/New_York, as the plan's stamps are. (The exact token
order is **preference**; that the lineage and sequence stand in
the name is the D1 requirement.)

**Contents — a fixed form (D2).** Every checkpoint folder
holds exactly:

- `RELEASE-MANIFEST.json` (schema v2, §2)
- `CHECKPOINT-INDEX.json` (generated per-file verification
  listing)
- `RELEASE-NOTES.md` (what changed from the parent checkpoint,
  in the author's words; the plan's
  RELEASE-NOTES-AND-UNIFICATION file, renamed to the form's
  constant name — the rename is **preference**, the notes'
  existence is the plan's own §2.1 requirement that neither
  executed checkpoint met)
- `register.lock.json` (the snapshot payload, §2)
- `artifacts/` — the lineage payload: for `gc4`, the layout
  archive, code archive, and spatial-assets archive (or a
  pointer entry to the shared content-addressed pack in
  `Releases/shared_assets/`, which stands as the plan designed
  it); for `fold`, the bundle part set and the merge/split
  scripts
- `evidence/` — the gate evidence artifacts of §4 (scan report,
  critic report or its Drive pointer, QA record, proof record)

A file that fits none of these does not belong in the folder;
runtime state (checkpoint-002's `eaf_folder_state.json` is the
standing example) is never a checkpoint artifact — it is
working state, and it lives with the worker, not the release.

**Immutability and supersession.** A checkpoint's contents are
never edited in place after issue — both executed checkpoints
already observe this in practice; v2 states it as the form's
rule and adds the missing half: correction is a new checkpoint
whose `supersedes` names the corrected one, and the corrected
checkpoint's disposition in the series index becomes
`superseded`. A checkpoint with a discovered defect is not
edited and not silently dropped: its index disposition records
the defect (checkpoint-001's is recorded in §5).

**Retention (D7).** Checkpoints retire; manifests do not.

- Standing bound: the newest **3** checkpoints per lineage
  stand in `Releases/`. (The number is **preference** within a
  requirement: that a number exists, is small, and is stated.
  Three spans roughly six hours of the executed 2-hour train
  and three fold landings of this side's loop; the bundle
  channel's retention of 2 is the floor precedent, and
  checkpoints are larger and slower-moving than part sets.)
- Pin: a checkpoint named as the current git publication base
  or the current rebase base is pinned and does not retire
  while so named, regardless of the bound.
- Retirement: when a successor pushes a checkpoint past the
  bound and it is not pinned, its folder is trashed whole
  (Drive trash, recoverable, never a permanent delete) by the
  issuing act of the successor, and the retirement is recorded
  in the series index with the folder ID, the manifest SHA-256,
  and the retirement date. This extends the channel's scoped
  trash discipline from part sets to whole superseded
  checkpoint folders of the issuing side's own lineage; it
  inherits the same boundary — no other Drive content is
  touched under it.
- The series index: `Releases/EAF-RELEASE-INDEX.json`, one
  rolling file updated in place (never trashed), carrying one
  entry per checkpoint ever issued: identity, lineage, parent,
  manifest hash, artifact totals, gate summary, and disposition
  (`standing | superseded | retired | quarantined`, §5). The
  index is the checkpoint history; folders are its current
  evidence. The plan's side-by-side HTML shelf index may be
  generated from it, as the plan intends, but the JSON is the
  record.

**The register snapshot's place.** The snapshot is not a
checkpoint artifact and not a folder resident: it is the
orphan branch in git, contracted by the manifest's
`register_snapshot` section (§2), payloaded by
`register.lock.json`, and rotated by replacement commit. The
layout states it here so the branch's existence is part of the
checkpoint form, not a prescription buried in a payload file
(D6).

## 4. Verification gates, in order

A checkpoint counts as **published** when Gates 0–4 pass
against its own artifacts, in this order, each leaving its
evidence artifact in `evidence/` (or, for reports Gemini's line
publishes to Reports & Audits, a Drive pointer recorded in the
gate record). A gate's evidence must be produced against this
checkpoint's artifacts; a prior release's verdict may be cited
as context and never stands as the gate (D8 — checkpoint-001's
`gates_inherited_from_v24` is the defect this rule answers).

- **Gate 0 — Classification.** Every file in the folder is in
  the manifest's `artifacts` array with a class, every
  `repo_contract` exception is recorded, every counted field
  in the schema is present and non-null. Evidence: the
  generated `CHECKPOINT-INDEX.json` diffed against the folder
  listing — 0 unclassified, 0 missing, 0 extra.
- **Gate 1 — Privacy.** The counted scan of §2 over every
  artifact, including inside archives. Evidence: the scanner's
  report (file, version, hash recorded in `privacy_gate`).
  Pass is all counts zero; there is no narrative override.
- **Gate 2 — Integrity parity.** Every artifact's size and
  SHA-256 recomputed and matched against the manifest,
  including per-part hashes for a `fold` part set and the
  whole-bundle hash after a test merge. Evidence: the parity
  section of `CHECKPOINT-INDEX.json`.
- **Gate 3 — Lineage build and review.** For `gc4`: the
  constraint scanner PASS with 0 errors, the build checks the
  base release names (tsc/eslint today), Playwright QA at the
  plan's viewports, and an independent blind-critic PASS with
  0 P0 and 0 P1 — each as its own record, not a closures
  narrative. For `fold`: the repo's check green, workstate
  pass, the fold's trace and round-trip record, and the critic
  verdict the fold stands on. Evidence: the reports themselves
  or their Drive pointers.
- **Gate 4 — Consumer-form proof.** The checkpoint is consumed
  the way its consumer consumes it, once, end to end: for
  `gc4`, `build_from_zips.py` (or its successor under the plan)
  builds from the checkpoint's archives with 0 errors; for
  `fold`, the published `merge_release.py` reassembles the part
  set from the folder's own copies, the whole hash verifies,
  and a scratch fetch yields the manifest's tips. Evidence: the
  proof record (command, result, hashes) in `evidence/`.
- **Gate 5 — Publication read-back** (only when a git
  publication is cut from the checkpoint): a fresh clone of
  the remote is verified file-for-file against the
  `publishes_to_git` class. Evidence: the publication record.
  Checkpoint-002's publication already meets this gate in
  substance (271/271 files verified from a fresh clone); under
  v2 the record would stand inside the checkpoint's own gate
  list instead of only in this side's records.

A checkpoint that fails a gate is not published; it is either
corrected by a successor checkpoint (§3) or stands unpublished
with the failed gate recorded in the series index. There is no
partial publication.

## 5. Migration of the standing state

Nothing below moves, edits, or deletes any existing file.
Each disposition is priced; execution is a later act under its
own commission (and, where the plan's folders are concerned,
under the plan's Gate 0).

**Checkpoint-001** (`EAF-RELEASE-20261220-R1-checkpoint-001`,
G-C4 v2.4 layout, v1 manifest). Disposition: **stands as
historical under its own v1 form; privacy-quarantined; never
re-issued, never a publication or rebase base.** Its manifest
records six excluded-photo-ID hits inside two of its own
layout files (`packs/eaf/assets/media_mappings_v2.1.json`,
`src/core/data/spatial-models-v2.1.json`). That record is the
checkpoint's own, and re-issuing the checkpoint under v2 would
either carry the violation forward or launder it out of the
record; neither is acceptable, so the checkpoint stands as it
was issued and the series index carries its disposition as
`quarantined` with the two files named. Its content is not
needed downstream: checkpoint-002 supersedes its codebase, and
this side's publication act already refused it as a base.
Price: one series-index entry; no new artifacts, no file
operations. Its `register.lock.json` is byte-identical to
checkpoint-002's and needs no separate act.

**Checkpoint-002** (`EAF-RELEASE-20261220-R2-checkpoint-002`,
G-C4 v2.5.1, v1 manifest). Disposition: **stands as historical
under its own v1 form, and stands pinned as the current git
publication base.** Not re-issued: its published git state is
verified (271/271 from a fresh clone) and re-issuing would
churn the remote and the rebase base for schema cosmetics. Its
v1 schema gap — no PII counter, its clean standing resting on
the photo-ID records plus the publishing side's independent
check — is dispositioned by recording exactly that in its
series-index entry, as a stated limitation of the v1 record,
not cured retroactively (a rescan under v2's scanner would be
new evidence about old artifacts; if the owner wants it, it is
a separate priced act: one scan run against the checkpoint's
layout archive, its report filed as an adoption record beside
the index entry — estimated at one tool run, no folder
changes). Price: one series-index entry; the optional adoption
scan as stated.

**The release channel's standing releases** (F11-57d0849,
F12-960e752 part sets and the rolling `release-manifest.json`
in `usmc-tracker releases`). Disposition: **superseded by
adoption at the next fold release.** The next fold landing
issues as the first `fold` checkpoint under this form
(`EAF-RELEASE-<stamp>-fold-001`), carrying the same part-set
discipline; the rolling manifest is frozen as the fold
lineage's pre-unification history and its two release sections
are carried into the series index as `fold` entries marked
pre-form. The `usmc-tracker releases` folder itself is then
retired to Drive trash by the release tool under its existing
scoped exception, recorded in the index — or, if the owner
prefers it left standing as history, it stands, and the index
says so. Price: the next release run's ordinary work, plus one
index migration; the folder retirement is one trash act or
none, on the owner's word. Until that release, the channel
operates exactly as it stands — this design changes no live
behavior on publication.

**The register snapshot.** Already created
(`register-snapshots/eaf-7011` at f3140d6, carrying the lock
whose SHA-256 matches both manifests). Disposition: **stands.**
The first v2 checkpoint's `register_snapshot` section records
its status as `created` with the tip named, which cures the
stale lock text by supersession of the record, not by editing
the lock. The three register CSVs' null hashes are cured at
the same moment: hashing three Drive files is one read act,
priced inside the first v2 checkpoint's issue, and Gate 0
refuses the checkpoint until they are filled.

**The plan's other standing pieces.** `Releases/shared_assets/`
(the content-addressed pack) stands as designed and is
referenced by `gc4` checkpoints as §3 provides. The
`REPO-VS-CHECKPOINT-RECONCILIATION-2026-12-20.md` document
standing loose in `Releases/` moves in classification only:
under the redesign it is a series-level record, and the index
entry for checkpoint-002 points at it as its source audit (its
manifest already cites it); the file itself is not moved by
this design.

## 6. What adoption requires of the plan (amendment list, not made here)

For the plan's Gate 0, if the owner adopts this redesign, the
plan changes are: (a) §2.1 folder layout replaced by §3's form;
(b) §2.3 manifest example replaced by schema v2 (§2); (c) a
retention and series-index section added (§3); (d) the
promotion gate (§4 of the plan) restated as §4's ordered gates
with per-gate evidence; (e) the cadence discrepancy (D10)
settled one way or the other. The plan's hard requirements
(runtime, architecture, privacy, verification) are untouched by
this redesign — schema v2's counted privacy fields are the
plan's own hard requirement, given a schema that can state it.

## Drive publication of this design

Published 2026-12-20, in the same act as this document's
authoring, as new files (nothing overwritten):

- Docs & Specs (`1yB_faGrTmhrVmcIOJhBqAEflNakl8rME`):
  `CHECKPOINT-LAYOUT-REDESIGN-2026-12-20.md` — Drive file ID
  `1qQ0eAXp3qGrd3kfhC4d3px_ZlvB4-3Tp`.
- Reports & Audits (`1OPjLaTCBBjdJJ5_5IAWNoiojdISGvpRI`):
  `CHECKPOINT-LAYOUT-REDESIGN-2026-12-20.md` — Drive file ID
  `1RZ0JSFP07BwiSy0QcqIkR-q7Qbntt7JW`.

Both copies were verified by read-back listing after upload
(name and size standing in their folders), and refreshed once
after these IDs were recorded so the Drive copies and this
home copy agree byte for byte.

This home copy is also registered in the tracker repo's
`tools/drive_sync.py` CORPUS_SET, so the corpus copy stays
current by the sync's ordinary discipline.
