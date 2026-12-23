# EAF Inventory Tracker: Variant Storyboard Plan

Basis: one owner direction (2026-12-19): the storyboard is
repo-only, a viewer in the tracker repo on the workbench
pattern, because viewing static artifacts from the repo is
the end goal. This plan is the coordinating document for
that build. It amends the master plan at one named point
(section 5) and stands under it everywhere else. The
Drive-bundle and Muse-artifact form of this plan is
superseded by this text, in whole.

## Findings first

**The blocker this cures.** Fold F2 recorded the redeploy
blocker in the fold log: the Muse artifact
`eaf-inventory-tracker` is builder-made, no mechanism
available to any loop seat deploys a built file as the
artifact's version, and rebuilding it from a request would
put an ungraded builder approximation where the folded
build belongs. Two redeploy acts stand owed: (a) the round
1 fold build at `r1-fold` `b8f7e23` (1,228,266 bytes),
superseded in substance by (b) the round 2 fold build at
`r2-fold` `0997774` (1,235,209 bytes). The repo builds are
the system of record; no served surface in the repo shows
them.

**The form that cures it.** The workbench viewer in the
superapp is the precedent: a small served viewer over
records, run from its own repo tree, backend serving data
and frontend rendering it. A viewer in this repo serves the
loop's bundles directly, from the repo's own store, so a
fold bundle reaches the owner's screen by being served, not
by being deployed into a builder-made artifact. In this
form "redeploy" is discharged by service: the fold bundle
is registered, and the viewer serves it.

**What already exists to build on.** Every lane and fold
build already produces the storyboard's raw material, in
fixed forms:

- The bundle: `flavors/static/dist/tracker-app.html` from
  the flavor's own build at a named branch and commit (lane
  branches `r<round>-<theme>`, fold branches
  `r<round>-fold`; sizes measured at 1,203,859 to 1,238,665
  bytes across rounds 1 to 3). The built file stands in each
  build's worktree, byte size matching its record.
- The captures: per lane, one PNG per surface per
  population plus trace or evidence JSON, filed in the
  lane's record directory under
  `webapp-loop/rounds/round-<n>-lanes/`.
- The identity record: the lane record, the verdict file,
  and the fold log already state branch, commit, byte size,
  gate results, disposition, and keeps for every build. The
  bundle contract in section 1 formalizes what the records
  already carry; it invents no new build facts.

**The visibility tension, stated once.** Master plan R13
bars lane builds from the owner's surface; only a fold act
updates it. A storyboard whose purpose is showing each
variant sits against that rule. The resolution this plan
takes: the storyboard is an index and viewing surface over
the registry, not the running app. The running app reaches
the owner as the current fold bundle, served whole by the
viewer. Lane variants appear as registered entries with
their critic standing displayed as data, under the
visibility default in section 1.3. Section 5 records the
R13 amendment this requires, in words.

## 1. The bundle contract

### 1.1 A variant bundle, as a published unit

A variant bundle is one built single-file HTML
(`tracker-app.html` as produced by the static flavor's
build) plus its identity, published as a unit:

- **Kind:** `lane` (one theme, one round) or `fold` (the
  round's folded main-line build).
- **Variant weight:** `lightweight` for an exploration
  lane bundle, `full` for a finalist build or a fold. The
  weight is a registry field read from the lane record
  (`Variant weight:` line; records without the line stand
  as `full`), never a bundle field.
- **Round and lane:** the round number; for a lane bundle,
  the lane ID and theme ID (for example L3.4, T5); for a
  fold bundle, the fold ID (F1, F2).
- **Commit:** the commit hash of the build as its record
  states it, with its branch name.
- **Build hash:** the SHA-256 of the bundle bytes, computed
  at registration.
- **Byte size:** as built, as its record states it.
- **Population set:** the populations the build was verified
  against (EAF and Motor Transport, both, in every build to
  date).
- **Gate standing at publication:** the build's own gate
  results as its record states them (`npm run check`,
  workstate tests, round trip), copied from the lane record
  or fold log, never re-asserted by the publisher.
- **Critic standing:** a registry field, not a bundle field.
  It starts as `ungraded` and is updated by the critic and
  fold acts (section 4). The bundle bytes never change after
  publication; standing changes live in the registry only.

### 1.2 Naming and repo home

- Bundle store: `var/storyboard/bundles/` in the tracker
  repo. `var/` is the repo's untracked runtime home (the
  register database and the asset store already live
  there), and a bundle is a build output, regenerable from
  its branch by the flavor's own build, so bundles are
  untracked runtime state. The records (lane records,
  verdicts, fold log) are the durable source; the registry
  is derived from them and from the store, and is itself
  regenerable, so it also stands in the store at
  `var/storyboard/registry.json`, never tracked.
- Captures: `var/storyboard/captures/<entry-id>/`, copied
  from the lane's record directory at publication. The
  storyboard consumes the lane captures; no seat re-captures
  a build for display.
- File name: `r<round>-<lane-or-fold>-<theme-or-fold>.html`
  in lowercase, for example `r2-fold.html`,
  `r3-l34-t5.html`, `r1-fold.html`. The name is a label; the
  registry's hash is the identity. A name that disagrees
  with its registry entry's identity fields is a defect the
  sync names (section 2), not a rename it performs.

### 1.3 Publication: who, when, and what the owner sees

Publication is a loop act with two moments:

- **Registration at delivery.** When a lane delivers, the
  lane's closing act publishes its bundle and captures to
  the repo store (the worktree's built file, copied under
  the contract name). The registry sync (section 2)
  registers the entry with critic standing `ungraded`.
- **Standing updates at grading and at fold.** The critic's
  verdict act and the fold act re-run the sync; standings
  are read from the verdict files and the fold log at each
  run. No bytes move at these moments.

**Visibility default (the plan's decision).** A lane variant
becomes visible in the viewer **only after the critic grades
it**. Before grading, its registry entry exists (the sync
and the seats read it) but the viewer renders no entry for
it: no captures, no bundle, no placeholder. At grading, the
entry appears whole, with its verdict. This holds the loop
plan's graded-only default and R13's intent on the new
surface: the owner never sees an ungraded build, in any
form, while the machinery loses nothing, because
registration and display are separate acts.

**The priced alternative.** Ungraded-visible: entries render
at delivery under a standing `UNGRADED` label, captures and
bundle live. The price is the exact failure the loop plan
priced at its founding: an ungraded build in front of the
owner anchors judgment before the critic reads it, and the
storyboard becomes a second, weaker grading surface. The
alternative is recorded so the owner can take it by ruling
(section 6); the default stands without one.

**Fold bundles** publish at the fold act, registered with
their fold standing at publication (keeps taken, SaaS
re-run result, fold log line). A fold bundle is visible at
registration: it is graded by construction.

## 2. The registry sync

### 2.1 Form and home

One script, `tools/storyboard_sync.py` in the tracker repo,
Python standard library only. Deterministic: the same
records and the same store produce the same registry and
the same report. The script is machinery, not an agent act:
it runs unattended, and a human or agent reads only its
report and its named refusals. It carries three modes:
`publish` (copy bundles and captures from the builds'
worktrees and lane record directories into the store),
`sync` (census and registry build), and `verify` (census
only, failing on any refusal or disagreement).

### 2.2 What one sync does

1. Censuses the records: lane records, verdict files, and
   the fold log under `webapp-loop/rounds/`, extracting each
   build's identity (kind, round, lane or fold, theme,
   branch, commit, byte size) and standing (disposition,
   keeps, folded into).
2. Censuses the store: every file under
   `var/storyboard/bundles/`, with byte size and SHA-256.
3. Verifies each record's bundle against the store, in
   order: the file stands under the contract name; its byte
   size equals the record's stated size; where the registry
   already carries a hash for the entry, its hash equals
   the registry's (a changed byte after registration is a
   tamper, not an update).
4. Registers each verified bundle: registry entry written
   with the section 1.1 identity fields, the build hash,
   the capture list read from the store, the critic standing
   object (status, disposition, verdict reference, keeps
   taken, folded into which fold), the visibility flag from
   section 1.3, and a `retired` flag (section 3.3).
5. Writes its report: new entries registered, known entries
   standing, refusals named, missing bundles named, and the
   registry-to-store census (counts by kind and round).

### 2.3 The registry

- Home: `var/storyboard/registry.json`, derived state in
  the untracked store. The registry is data; the viewer is
  its rendering. No standing, verdict, or identity fact
  lives only in the viewer. The durable records are the
  lane records, verdict files, and fold log in the research
  tree; where the registry and a record disagree, the
  record governs and the sync names the disagreement.
- Form: one JSON document, entries sorted by round then
  lane, each entry carrying the section 1.1 identity fields,
  the store-relative bundle path, the capture list, the
  critic standing object, the visibility and retired flags,
  and a refusals section (section 2.4).
- The registry is written by the sync alone. Standing
  updates happen by re-running the sync against updated
  records. No seat edits the JSON by hand.

### 2.4 The refusal rule

A bundle whose record does not match its bytes is **refused
and named, never displayed**: a byte size that disagrees
with its record, a hash that disagrees with the hash the
registry already carries for the entry, a store file that
parses to no record, or a capture set that names a different
lane. The refusal stands in the sync report and in the
registry's refusals section (name, reason, the record it
failed against). A refused bundle stays in the store
untouched; curing it is a new publication with matching
records, which the next sync registers fresh. The sync
never renames, repairs, or deletes a store file.

### 2.5 Trigger

The sync runs as the closing step of every lane delivery
and every fold act, and on demand by any seat checking the
storyboard's standing. It carries no schedule of its own:
the loop interval reads the registry and the sync report as
part of its records check, and a stale registry is a
finding in that check, not a second clock. A run with no
candidates and no standing changes is a no-op whose report
states the census and nothing else.

## 3. The storyboard viewer

### 3.1 The form chosen: a served hybrid

The viewer is a small fullstack application in the repo,
`flavors/storyboard/`: a Python standard-library backend
serving the registry, the bundles, and the captures, and a
server-rendered frontend storyboard. It runs from the
repo's own tree:

```
python3 -m flavors.storyboard.server [--port N]   (default 8791)
```

The backend is the workbench pattern in this repo's own
form, the same shape as the F1 web flavor's server: stdlib
`http.server`, no JavaScript required by the storyboard
pages, every rendered fact read from the registry the sync
wrote. The frontend renders the registry in three tiers:

- **The folded build, served whole.** The current fold
  bundle stands in the storyboard in an iframe whose source
  is the viewer's own bundle route, one copy, replaced at
  each fold. This is the running app, present as the
  storyboard's first entry and its default view, served
  from the repo, never rebuilt or approximated.
- **Lane variants, as captures plus the bundle path.** Each
  graded lane variant renders as its capture set (per
  surface, per population, as the lane produced them) with
  its identity and verdict standing, and a link to the
  bundle served by the viewer, which opens the variant
  itself in the browser.
- **The round account.** Per round, the variants stand side
  by side: theme, verdict, keeps taken and refused, folded
  or not, with the fold bundle closing the round's row.
  This is the milestone surface section 4 names.

### 3.2 Why not the other forms, priced

- **(a) A static page or a Muse artifact.** The artifact
  form is the F2 blocker itself: no seat can deploy a built
  file as its version. A static generated page inside the
  repo would serve, but it rebuilds on every registry
  change and carries the bundles as copied files beside it;
  the served viewer reads the registry at request time, so
  a sync is the only update act and no rebuild exists to
  forget. Refused on the update act, not on capability.
- **(b) Captures and links only, no serving of the fold.**
  Cheapest and honest, but the owner opens the current app
  only by leaving the storyboard and opening a file from
  disk, so the one surface he watches never shows the
  running product live. The hybrid pays one served bundle
  to cure exactly that.
- **(c) The served hybrid (chosen).** Store growth is one
  bundle per build (about 1.2 MB, in untracked runtime
  state, regenerable from its branch) plus captures at PNG
  weight. The viewer itself is source, tracked, and small.
  Retirement (section 3.3) bounds what renders in full, not
  what the store holds.

A served bundle runs: the bundles are self-contained single
files with no external references (the static plan's content
scan stands behind every build), so the iframe needs no
network and no sibling files beyond the viewer's own
serving.

### 3.3 Retirement

- Lane variants of the **two most recent rounds** render in
  full (captures plus bundle path). Older lane variants
  retire: the storyboard shows the round account line and
  the verdict, captures collapse to the lane's home-surface
  capture per population, and the bundle path remains. The
  registry entry carries `retired: true`; nothing is deleted
  from the store or the registry.
- Fold bundles never retire from the round account; only
  the current fold is served whole in the frame.
- Default bound: at six rounds the storyboard carries two
  full rounds of lane captures, four retired round lines,
  six fold account lines, and one served fold bundle.

### 3.4 The update act

- Who: the sync (section 2), run at lane delivery and at
  each fold. The viewer reads the registry at request time,
  so a sync is the whole update act; there is no rebuild,
  no redeploy, and no artifact edit in the loop from this
  act onward.
- Standing rule: **the storyboard is an index and viewing
  surface, never a second source of truth.** Where the
  viewer and the registry disagree, the registry governs
  and the viewer is re-read; where the registry and the
  records disagree, the sync's refusal record governs and
  the entry does not display.

### 3.5 The Muse artifact's standing

The Muse artifact `eaf-inventory-tracker` is not the
storyboard surface and is not edited by this plan. It
remains the earlier builder-made explainer build, standing
as a historical first rendering. The loop's owner-visible
face is the repo viewer from this act. The change is
recorded in the fold log at the viewer's first build
(section 4).

## 4. Loop integration

- **Discharge of the F2 blocker.** The registry's first two
  entries are the owed acts themselves, in order: (a) the
  round 1 fold bundle (`r1-fold`, `b8f7e23`, 1,228,266
  bytes) and (b) the round 2 fold bundle (`r2-fold`,
  `0997774`, 1,235,209 bytes), published to the repo store
  from the fold worktrees and registered by the sync's
  first proving run (section 6). Entry (b) is the first
  bundle the viewer serves whole. With both registered, the
  fold log's owed-acts record is discharged in the form the
  owner directed: the fold bundle reaches the owner's
  screen by being served from the repo. The fold log gains
  the discharge line at the viewer's first build, naming
  both acts.
- **The fold act changes.** From the viewer's first build
  onward, a fold's closing acts are: publish the fold bundle
  and its captures to the repo store; run the sync (fold
  standing, keeps, the round's lane standings as graded,
  are read from the records the fold act itself writes);
  write the fold-log line. The per-round redeploy duty
  recorded in the round 1 and round 2 fold lines is retired
  by this change and does not recur in later fold briefs.
- **Lane and critic acts change at the edges only.** A lane
  adds the delivery publication (bundle plus captures to
  the store, then the sync) to its closing acts. The
  critic's verdict act adds nothing: standings flow from
  the verdict file at the next sync. Neither act touches
  the viewer.
- **What the owner sees, per milestone.** At a round's fold:
  the storyboard's round account for that round, complete:
  every graded lane variant with its verdict and keeps, the
  fold bundle served whole as the new current app, and the
  prior rounds' accounts standing below. Between folds the
  storyboard changes only when a sync registers a newly
  graded round. Milestone notices (a fold changing the home
  act, an origination contradicting the locked grammar, the
  periodic account) cite the storyboard as the surface where
  the change stands visible.
- **Seats and records.** The generator seat owns the
  registry contract (entry form, standing vocabulary) as it
  owns the theme catalog. The interval's check reads the
  registry census as part of its records: a sync report
  naming refusals is surfaced to the coordinator like any
  named defect. No new seat is created.

## 5. The master plan amendment this plan carries

Master plan R13 reads: lane builds never reach the owner's
artifact; only a fold act updates it. Under this plan the
sentence is amended in the master plan's own text at the
viewer's first build, to the following effect, stated here
so the amendment is a transcription, not a fresh decision:
**the owner's standing surface is the repo storyboard
viewer. The running app reaches it only as a fold act's
registered bundle, served whole. Lane variants reach it
only as graded registry entries (captures and the served
bundle), after the critic's verdict, never before grading.
The fold act publishes and syncs; no other act updates what
the viewer shows beyond the sync's own registration of
graded records.** R13's verification form (the fold log,
one line per fold) stands, extended by the registry census
in section 6. No other master plan requirement changes:
R12's package contents are untouched (the storyboard is not
package content).

## 6. Sequence and gates

**Step 1: bundle contract, store, sync.**
Write `tools/storyboard_sync.py` (publish, sync, and verify
modes) and the store's initial form.
Gate: the sync's proving run on the two owed bundles. Both
fold bundles are published from their worktrees, verified
against the fold log's stated byte sizes and commits, and
registered as the registry's first two entries. A tamper
test passes: a copy of one bundle with one byte changed,
standing in the store under a contract name with the true
record, is refused and named, and a bundle with no record
is refused and named. The test fixtures are removed by the
test act itself (the sync never deletes).

**Step 2: the viewer.**
Build `flavors/storyboard/` (backend and frontend) per
section 3.
Gate: the viewer serves the registry as step 1 leaves it:
every registered visible variant renders with its standing
(two fold entries and the graded lane variants of rounds 1
to 3), the round 2 fold bundle loads inside the storyboard
frame from the viewer's own serving and operates, a lane
variant's captures and verdict render, and a registry
census run by the sync agrees with what the viewer shows,
entry for entry.

**Step 3: loop integration.**
Amend the fold, lane, and critic brief templates
(publication and sync acts), and master plan R13 (section
5's text).
Gate: round 3's fold (F3), the first fold under the new
form, executes the full closing sequence end to end: fold
bundle published, sync run, the round 3 account complete in
the viewer with all four graded lane variants and the new
fold served whole. Any step F3 cannot execute stands as a
named blocker in its fold line, in the F2 record's own
form, not as a silent skip.

## 7. Open decisions

Two, both genuinely the owner's, each with the plan's
default standing until he rules:

1. **Lane variant visibility timing.** Default (section
   1.3): graded-only; a lane variant renders in the viewer
   only after the critic's verdict. The alternative,
   ungraded-visible under a standing label, is priced in
   section 1.3. The default holds the founding rule of the
   loop; taking the alternative is a ruling because it
   changes what the owner can be anchored by.
2. **The retirement bound.** Default (section 3.3): two
   most recent rounds in full, older lane variants retired
   to account lines with home captures. A wider bound costs
   capture weight per round; a narrower one thins the
   comparison the storyboard exists to give.

Everything else in this plan is decided: the bundle contract,
the repo store, the sync and its refusal rule, the served
hybrid form, the Muse artifact's standing, the fold act's
new closing sequence, and the R13 amendment text.
