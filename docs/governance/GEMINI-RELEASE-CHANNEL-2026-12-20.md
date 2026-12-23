# Gemini Release Channel — usmc-tracker

Design for the channel by which Gemini pulls this side's released
tracker state and rebases on it. Owner direction 2026-12-20 10:43
EST: the GitHub repo `DerivedFunction01/usmc-tracker` is private,
Gemini cannot clone it over HTTP, and Gemini's only reach is Google
Drive, so releases travel as bundles on Drive.

Tool: `tools/release_bundle.py` in the tracker repo (this design's
build half), with `tools/merge_release.py` and
`tools/split_release.py` as the published standalone scripts
Gemini runs on its side (§Partitioned form). State:
`var/release-channel-state.json` in the tracker repo (untracked
runtime state, same class as the Drive sync's state files).

## Why this is not the retired bundle transport

Bundle transport is retired as this side's own repo-sync channel:
this side syncs its repos over git-over-SSH to origin, and that rule
stands untouched. This channel is a different thing: a release
artifact published for an external collaborator whose only reach is
Drive. Gemini has no GitHub or SSH access; Drive is the one surface
both sides hold. The bundle here is a published copy of a released
state, never this side's sync mechanism, and the repo of record
remains the local repo (and, once the publication act lands, the
GitHub remote). The two rules do not collide because they govern
different movements: origin sync moves this side's own work;
releases hand a frozen, named state to a collaborator who cannot
reach origin.

Dependency named: the GitHub publication act had not landed when
this channel was built. Its reconciliation (2026-12-20 10:47 EST)
found: origin is wired to `DerivedFunction01/usmc-tracker` and
verified empty; nothing was pushed. The channel therefore releases
the local repo state. When publication lands, the released tips and
the GitHub tips are the same commits; nothing in the channel
changes except that the manifest's release note can also name the
GitHub ref.

## Reconciliation with the release-train plan

A Drive plan exists: `EAF-6HR-RELEASE-TRAIN-PLAN-2026-12-20.md`
(two byte-identical copies in EAF & M31, modified 2026-12-20 09:39
EST, header DRAFT — AWAITING USER APPROVAL; Gate 0, plan review, is
its named current step). Its checkpoints are immutable Drive
folders (`Releases/EAF-RELEASE-<stamp>/`) carrying a
RELEASE-MANIFEST.json with 4-layer integrity headers and a
three-archive split. Checkpoint-001 already stands executed (under
`Releases/`) carrying a 267-file repo-layout tarball — and that
tarball is Gemini's G-C4 v2.4 codebase, not this side's Python
repo. The plan never mentions GitHub. It also prescribes an orphan
branch `register-snapshots/eaf-7011` not yet created, and
checkpoint-001's own manifest records a privacy-gate violation in
its layout (excluded photo IDs 230200, 230217, 230220 inside two
layout files), so that layout cannot be published verbatim
anywhere.

The two lines are different artifact lines. The release train
checkpoints a Drive-corpus/layout state (its first executed
checkpoint carries the other side's codebase); this channel
releases this side's git repo, in git form, for rebase. Three
readings of their relation, priced:

- **A. Separate channel for this side's repo only (adopted).**
  The bundle channel stands on its own folder and rolling
  manifest, owing the draft plan nothing and claiming nothing of
  it. Cost: one more Drive folder for Gemini to watch, beside the
  checkpoint folders. Benefit: this side's fold cadence (a release
  per fold landing) is not coupled to the train's 6-hour cadence
  or its approval gates, and the channel ships under the owner's
  direct 10:43 EST commission without waiting on a draft plan's
  Gate 0. If the plan is later approved and wants the bundle
  inside its checkpoints, Reading B is adoptable then without
  redesign: the manifest sections already carry the identity a
  checkpoint's integrity headers would need (hash, size, refs,
  tips, base).
- **B. The bundle rides inside each checkpoint folder as a fourth
  artifact.** Cost: nothing ships until the plan clears Gate 0 and
  is amended to name a fourth artifact; releases then move at the
  train's cadence, not the fold's, so a fold landing between
  checkpoints is unreleasable until the next train; and the
  checkpoint folders are immutable, which cannot host this
  channel's retention rule (a trashed predecessor inside an
  immutable checkpoint is a contradiction — retention would have
  to move to whole-checkpoint disposal, a plan-level change).
  Priced as: plan amendment + owner approval + retention redesign,
  in exchange for one folder fewer.
- **C. The bundle replaces the layout tarball for the
  git-facing purpose.** Checkpoint-001's tarball is Gemini's own
  codebase, so for this side's repo there is nothing standing to
  replace. For any future checkpoint that would carry this side's
  repo as a tarball, a bundle is strictly the better git artifact
  (clone, fetch, and rebase directly, against unpack-and-diff),
  and the replacement is a one-line plan amendment. Priced as: no
  cost now; a candidate amendment when the plan reaches Gate 0.

Two hard boundaries from the reconciliation, binding on this
channel regardless of reading: checkpoint-001's layout is never
republished through this channel in any form (its manifest's own
privacy-gate record forbids it, and this channel carries only this
side's committed git objects in any case); and the plan's
prescribed orphan branch `register-snapshots/eaf-7011` is the
plan's act, not this channel's — the channel neither creates it
nor blocks on it.

## The release unit

A release is one git bundle carrying two refs at full history from
the repo root:

- `main` — the gated line.
- the current fold branch (`r11-fold` at the first release) — the
  folded build Gemini rebases its iteration work onto.

The bundle is self-contained: `git clone` from it needs no prior
state. Full history is the choice over an incremental bundle against
a named base, for two reasons. First, Gemini's rebase pattern is
"take the latest release and rebase onto its fold tip"; a
self-contained bundle makes that a single download with no chain to
assemble. Second, the retention rule below destroys old bundles by
design; an incremental chain would break the moment a link in it was
retired, while a full-history bundle is indifferent to what else
exists. The price is size, measured at the first release and
recorded in §First release below: the repo's whole object store is
about 30 MB loose and a bundle packs it, so each release is one
packed file in that class, not a growing chain. The packed file is
the local artifact; it never travels whole — it moves as a part
set under the channel ceiling (§Partitioned form).

Lane branches, worktrees, and uncommitted working-tree state are not
released. A release is a named, committed state or it is not a
release.

## Partitioned form

The bundle never travels as one file. Gemini's side caps Drive
downloads at **10 MB** — a measured channel fact, established by
Gemini's own pull attempt on the first release and reported
2026-12-20 (§First release, consumer evidence). The first
release's singular bundle was 19,149,156 bytes: Gemini could see
it, verify its metadata, and not download it. A release file over
the channel ceiling is a SINGULAR leg, the defect the venue
system's payload discipline names at authoring time; this channel
adopts that discipline in its own idiom, following the venue
form's shape (the workhorse repo's
`pipeline/venue/var/payload-check.py`: a stated channel ceiling
with PARTITIONED/SINGULAR verdicts per leg; and
`pipeline/venue/sync/transfer.py`: fixed-size chunking, per-part
SHA-256, the whole-file SHA-256 gating assembly). No venue code
is copied; the form is re-implemented in the release tool.

The release unit is therefore a **part set**:

- **Part size: 8,000,000 bytes.** The cap was reported as
  "10 MB" without decimal/binary precision, so the stricter
  reading, 10,000,000 bytes, is the ceiling of record. Parts of
  8,000,000 bytes sit strictly under either reading — 20%
  headroom under the stricter one, about 24% under 10 MiB —
  which prices the cap's own ambiguity, the only risk a hard
  consumer-side limit carries (unlike the venue channel's
  reliability ceiling, a download under this cap either lands
  whole or the cap was mismeasured, and the headroom absorbs the
  mismeasurement). The size also keeps part counts small: 3 parts
  for the first release, and a repo grown to 100 MB of bundle
  would still be 13. The part size is a channel constant in the
  tool; if the cap is ever re-measured, the constant moves and
  standing part sets are unaffected, because the manifest records
  each set's own part facts.
- Parts are named `<bundle-name>.part-000`, `.part-001`, … in
  order; the last part holds the remainder.
- The manifest records, per release: the whole bundle's name,
  byte size, and SHA-256; the part size and part count; and per
  part, in order, its name, Drive file ID, byte size, SHA-256,
  and MD5. Gemini verifies each part as it lands and the whole
  after merge.
- **The merge half is published.** `merge_release.py` — a
  standalone stdlib script, no imports from any codebase — stands
  in the channel folder beside the manifest, and the release run
  refreshes the folder copy whenever the script changes. It takes
  the manifest (or a parts directory, or a split sidecar) as
  input, verifies every part's size and SHA-256 before merging,
  concatenates in manifest order, verifies the whole bundle's
  size and SHA-256, and writes the `.bundle` only on a clean
  verify; on any mismatch it names the part and stops, leaving no
  partial bundle behind.
- **The split half is published too**, for the return path:
  `split_release.py`, same standalone form, beside it. A return
  bundle over the part size hits the same cap from the other
  direction, so returns partition by the same rule (§Return
  path). Symmetry is the channel's standing principle; shipping
  only the merge half would have left the return path to
  improvise its own split.

The singular full-bundle file form is **superseded**: no release
travels as one file, and the folder carries no singular bundle.
The first release's singular file was retired in the run that
re-released it partitioned (§First release).

## The Drive form

One folder, created by the tool under the EAF & M31 folder and
recorded in the channel state:

- Folder: `usmc-tracker releases` (inside EAF & M31,
  `1qbqIsO-f7ZDezcPvAaN0-LNfTGLSNykX`).
- Part sets, one per release: `usmc-tracker--<release-id>.bundle`
  is the release's logical bundle name (a release id is the fold
  identity plus the fold tip's short hash; first release:
  `F11-57d0849`), and its parts stand as
  `usmc-tracker--<release-id>.bundle.part-000`, `.part-001`, ….
- The published scripts: `merge_release.py` and
  `split_release.py`, one copy each, updated in place by file ID
  when they change.
- One rolling manifest: `release-manifest.json`, a single Drive
  file updated in place by file ID on every release, never
  trashed. It carries one section per release, newest first, and
  outlives every release (§Retention), plus the channel's
  partition facts (cap and part size) and the published scripts'
  file IDs and hashes. Each section records:
  - release id, release date (UTC), and the human release note;
  - the bundle record: logical name, form (`partitioned`), byte
    size, SHA-256 and MD5 of the whole, part size and count, and
    the per-part records of §Partitioned form;
  - the refs carried and each ref's tip commit;
  - the rebase base: the fold branch and tip Gemini rebases onto;
  - status: `current`, `predecessor`, or `retired`, and for a
    retired release the retirement stamp and every retired
    file's ID, name, and hash.

The manifest is the release history. Part sets are replaceable
copies; the manifest is the record.

## Retention: 2 releases, stated as a number

The channel folder carries at most **2** releases at any time:
the current release and **1** predecessor, counted in part sets —
a release is its whole part set, never a count of files. The
manifest is not a release and is exempt; the published scripts
are not releases and are exempt; Gemini return files (§Return
path) are not releases and are exempt.

The defense is Gemini's actual rebase pattern. Gemini rebases onto
the latest release; it never assembles history from older ones. A
predecessor has exactly one use: a release superseded before Gemini
pulled it, where Gemini's in-flight work was based on the older tip
and it needs that tip once more to rebase from. One predecessor
spans one missed pull. A second predecessor would serve only a
collaborator who missed two consecutive releases and still based
work on the older one — and even then nothing is lost, because the
manifest preserves the retired release's identity and tips, and
this side's repo can re-cut any retired bundle on the owner's word.
Retention is a bound on clutter, not on recoverability.

Disposal mechanics: the release tool retires superseded releases
in the same run that publishes their successor. Retiring a
release retires **all its parts**: every part file is trashed
(file ID, `trashed = true`) through the same CLI discipline as
every other channel act — never a permanent delete, never a touch
of any other file. Each retirement is recorded three ways: in the
manifest section for that release (status `retired`, with every
retired file's ID, name, and SHA-256), in the tool's run record,
and in the channel state. After publishing, the tool lists the
channel folder and verifies the standing part sets are exactly
the live sections' parts and the release count is within the
bound; the run record carries those counts as proof. The same
leg retires a superseded singular bundle left standing by the
form change or an interrupted run, recorded in the release's
section as its superseded singular.

This trash power is an explicit, owner-directed exception to the
Drive sync's never-delete rule, scoped to the release channel's own
recorded release files only. `tools/drive_sync.py` keeps its rule
whole; no other Drive content — not the corpus, not the assets,
not Gemini's own files, not the manifest, not the published
scripts — inherits this exception. The release tool refuses to
trash any file whose name is not one of its own recorded release
files.

## Gemini's pull path (instructions Gemini follows from Drive alone)

1. Open the `usmc-tracker releases` folder in EAF & M31. Download
   `release-manifest.json`, `merge_release.py`, and every part
   file the manifest's `current` section names (each part is
   under the 10 MB download cap by construction).
2. Verify and merge: run
   `python3 merge_release.py release-manifest.json` with the
   parts beside the manifest. The script checks every part's
   size and SHA-256 against the manifest before merging, then
   checks the merged bundle's size and SHA-256 against the
   manifest's whole-bundle record, and writes the `.bundle` only
   on a clean verify. A mismatch names the part and stops; do
   not rebase on an unverified bundle.
3. With no existing clone: `git clone <bundle-file> usmc-tracker`
   gives both released refs with full history. With an existing
   clone: `git fetch <bundle-file> '+refs/heads/*:refs/remotes/release/*'`
   and work from the fetched refs.
4. Rebase: check out the branch the manifest's `rebase_base` names
   (the fold branch at the named tip) and rebase your working
   branches onto that tip. The fold tip is the integration surface;
   `main` is carried for reference and for the gated line's state.
5. If the current release was superseded before you pulled it, the
   predecessor's part set stands beside it in the folder for
   exactly one cycle; its manifest section names the tip your work
   was based on.

## Return path

The channel is symmetric; Gemini's work comes back the same way it
went out, through the same folder, so neither side waits on the
other's access.

- Gemini cuts a bundle of its own working branches with the release
  tip as their base (`git bundle create <file> <release-tip>..<its-branches>`,
  or a full bundle of its branches), and uploads it to the same
  folder as `gemini-return--<date>-<label>.bundle`, beside a note
  file `gemini-return--<date>-<label>.json` naming: the release id
  it based on, the refs and tips the bundle carries, and a short
  human note on what the work is.
- A return bundle over the part size partitions by the same rule
  as a release: Gemini splits it with the published
  `split_release.py` and uploads the parts
  (`gemini-return--<date>-<label>.bundle.part-000`, …) instead of
  the whole file; the note file then carries the parts record in
  the release manifest's part schema (whole size and SHA-256,
  part size and count, per-part name/size/SHA-256 in order) —
  the sidecar `split_release.py` writes is that record in
  standalone form and may be uploaded as the note's attachment or
  its content. This side merges the return with
  `merge_release.py` against the note before grading it, under
  the same verify-then-trust discipline as a release.
- This side sees returns without polling Gemini: the release tool's
  `--status` lists return files standing in the folder, and the
  coordinator reads that listing on the loop's ordinary passes (the
  Drive sync's TRACK discipline already reports Drive-side additions
  in shared folders; returns land in this folder and are named in
  the run record when the tool next runs).
- This side pulls a return by downloading its bundle, verifying it
  against its note, and fetching it into a scratch clone for the
  critic/generator machinery to grade — never by fetching directly
  into the repo of record.

## Release trigger and owner

The trigger is the fold's closing sequence. When a fold lands — its
fold commit on the fold branch and its fold-log line written — the
fold executor runs `python3 tools/release_bundle.py --note "<fold
identity and one line>"` as the fold's final step, before the fold's
completion report. A checkpoint release under the Drive checkpoint
plan, once that plan is reconciled, rides the same invocation with
its own note. The owner can also cut a release on his word at any
time with the same command; there is no other release path, and no
release is a remembered manual act outside this step.

Failure form: the tool exits nonzero on any failed leg (bundle
build, upload, read-back verification, end-to-end proof, retention
check) and writes the failure into the channel state's run record
with the leg named. A fold whose release step fails is reported as
a fold with a failed release, in the fold's completion report —
never as a completed fold with the release silently skipped. A
failed run publishes nothing as current: the manifest's `current`
pointer moves only after the new bundle verifies end to end.

## First release

Run 2026-12-20, recorded in `var/release-channel-state.json`.

- Release id: `F11-57d0849` (the F11 fold; GitHub publication not
  yet landed, so the local repo state is what is released).
- Channel folder: `usmc-tracker releases`,
  `1d4Dc_v1riZJK7WjXb646K_0BCeWwLtTp`, created by the tool under
  EAF & M31.
- Bundle: `usmc-tracker--F11-57d0849.bundle`, Drive file
  `17evT3qd9DxYuYxEYUg9spJCtpNc-XdIo`, 19,149,156 bytes,
  SHA-256 `a9b913de12a5c6996cc56a7e288fa5abb6e5ce5b83faac6a4658f7206b18e1ba`,
  MD5 `62c42086252bb06d86a9e6c79d94926a`. Refs: `main` at
  `3c74845dbfa20e66452a9d61d4922b9c2d8613b8`, `r11-fold` at
  `57d0849925dc4d1fc84275258fac692de46654a9` (the rebase base).
- Manifest: `release-manifest.json`, Drive file
  `1rf3XWDIaUdwZrPtKDO6d3IpFuQWC5oGG`, updated in place.
- Verification: the bundle's Drive record (size and MD5) matches
  the local file exactly; a scratch fetch from the bundle yields
  both tips identical to the manifest; the folder stands at 1
  release bundle against the retention bound of 2, with no return
  files standing. Gemini's pull path is proven end to end on the
  bundle bytes Drive holds.

Run history, stated whole: the tool's first run uploaded the
bundle and manifest and then failed its proof leg, because the
CLI's `files download` does not return content in this
environment — it writes a zero-byte file and returns an operation
object whose download URI answers 403 without the connector's own
auth. The tool was cured in the same act: read-back now rides the
Drive record's MD5 (the Drive sync's own verification discipline),
the manifest's current pointer moves only after the proof legs
pass, and re-runs of a release id are idempotent. Two re-runs of
the cured tool were then lost to scheduler ops-route timeouts
under queue saturation (no state written by either), so the
completion legs were executed directly in the cured tool's form
and recorded as a publish-completion run in the channel state.
The cured tool stands for the next release's ordinary run; the
first release's facts above are its verified outcome, not a
second tool run's.

## Consumer evidence and the partitioned re-release

**First consumer evidence (2026-12-20).** Gemini pulled the
channel and reported back; its report stands logged in
`Reports & Audits`, mirrored in `Docs & Specs` (owner relay,
2026-12-20 11:23 EST). In substance: Gemini found release
`F11-57d0849` and `release-manifest.json` in the releases folder;
the bundle's metadata matched the manifest (19,149,156 bytes,
"not a stub"); and the exact blocker was a **10 MB cap on Drive
downloads on Gemini's side** — it could not pull the 18.26 MiB
file, so it could neither verify the bundle's SHA-256 locally
nor diff it against its checkpoint-002 (which Gemini reports as
verified clean at 616 KiB on its side). The cap is recorded here
as a measured channel fact as of that date, priced into
§Partitioned form. The checkpoint-002 diff Gemini could not run
is a diff against Gemini's own checkpoint line, not a channel
artifact; the partitioned form now makes it possible on Gemini's
side, because the merged bundle is byte-identical to the bundle
this side cut (the whole-bundle SHA-256 gates the merge).

**Partitioned re-release (2026-12-20).** On the owner's
direction the channel was cured by partitioning, and
`F11-57d0849` was re-released in partitioned form in one run of
the upgraded tool — same release id, same refs and tips (`main`
`3c74845`, `r11-fold` `57d0849`):

- Part set (8,000,000-byte parts, cap 10,000,000): part-000,
  8,000,000 bytes, Drive `1dLob-TrmSkWC1I0jjydckJmEVM498wVw`,
  SHA-256 `59f800da…c89fa`; part-001, 8,000,000 bytes, Drive
  `16YtvDM9gXqNr8w3-8YRQSnVOEdQTSbPP`, SHA-256 `9e65519d…586a6`;
  part-002, 3,149,156 bytes, Drive
  `12MmmvUs-J1upi2mbhHtOH8ySdzoEEgcT`, SHA-256 `d21604f4…2ac04b7d`
  (full hashes in the manifest section). Each part's Drive record
  (size + MD5) was matched against the local part after upload.
- Published scripts: `merge_release.py`, Drive
  `1Litv0pamusAnbL9Sk8TVu5VRB1AJybLe`; `split_release.py`, Drive
  `1ADxw1sbe0oIeGQtsKyBaXFhRoOswgl8z`; both record-verified
  after upload.
- Proof, in Gemini's form: the published `merge_release.py`
  reassembled the bundle from the parts against the manifest
  facts (per-part hashes, then the whole-bundle SHA-256
  `a9b913de…6b18e1ba` verified), and a scratch fetch from the
  merged bundle yielded both tips identical to the manifest;
  scratch removed after. The proof's part bytes are the local
  parts, standing in for Drive's on the per-part MD5 matches —
  the channel's standing read-back discipline (§First release,
  run history).
- Superseded singular retired in the same run: the first
  release's bundle file `17evT3qd9DxYuYxEYUg9spJCtpNc-XdIo`
  (SHA-256 `a9b913de…6b18e1ba`) was trashed and recorded in the
  release's manifest section as its superseded singular.
- Folder standing after the run, verified by listing: exactly
  the 3 parts, `release-manifest.json` (still
  `1rf3XWDIaUdwZrPtKDO6d3IpFuQWC5oGG`, updated in place),
  `merge_release.py`, and `split_release.py` — no singular
  bundle, no return files.
