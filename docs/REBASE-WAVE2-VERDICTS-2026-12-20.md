# Rebase Step 6, Wave 2 — Critic Verdicts (Lanes A2 and B2)

Fresh-context grading of the step-6 second wave against the
readiness note in `rebase-record.md`, CB-0's satisfaction
form in `contract-backlog.md`, T12's theme record and its
C-round history (C12's accepted D1/D2 forms), on rendered
and executed evidence only. The critic built nothing in
this programme. Both lanes are graded on the critic's own
runs: a clean install and rebuild of Lane A2's tree with
the scanner re-read on the rebuilt artifact, live browser
drives (headless Chromium, fresh profiles) of Lane A2's
cured artifact and of Lane B2's tribunal surface — the
first rendered evidence for either — the traces and
harnesses re-run on each lane's tree, and a trial union
formed and verified whole in a scratch worktree.

## Verdict summary

| Lane | Content | Verdict |
|---|---|---|
| A2 (`r6-lane-a2` @ `608926e`) | ARTIFACT-FETCH cure: sql.js inline build, two Node builtins external | PROMOTE |
| B2 (`r6-lane-b2` @ `f768cf9`) | T12 Count Tribunal re-landed on GC4's tree | PROMOTE |

No conviction in either lane. The wave's promoted base is
the union of both lanes (section 4). **CB-0 closes on the
promoted tree** (section 5).

## 1. Lane A2 — the cure's durability and behavioral identity

- **Clean install, re-run by the critic.** In the lane's
  worktree: `rm -rf node_modules`, `npm ci` from the
  untouched lockfile, rebuild exit 0, artifact
  `dist/tracker-app.html` at 2,341,150 bytes (the lane's
  stated size), and the scanner re-read on the rebuilt
  artifact: **1,062 checks, 0 errors**. `npm run check`
  exit 0 on the clean install. No part of the cure rides
  node_modules state: the diff against the promoted base
  is checked-in source only, and the clean install
  reproduces the pass from the lockfile alone.
- **The disclosure confirmed.** Commit `608926e` is the
  worktree-trim auto-commit, as disclosed, and its content
  is exactly the five cure files the lane claimed —
  `build.mjs`, `package.json`, `src/core/db.ts`,
  `src/wasm.d.ts`, `tools/test-db-inline.mjs`; 147
  insertions, 10 deletions — byte-identical in scope to
  the lane's verification. The lockfile is not among
  them; no `sql-wasm.wasm` reference survives anywhere in
  the tree.
- **The external accommodation, ground verified.** The
  vendored inline build (`node_modules/sql.js/dist/
  sql-wasm-inline.js`) carries 0 `fetch(` and exactly one
  `require("node:fs")` and one `require("node:crypto")`,
  each behind the build's environment flag
  (`process?.versions?.node && process?.type !=
  "renderer"`), which is false in a browser; the crypto
  leg's browser branch is `crypto.getRandomValues`. In
  the finalized artifact both builtins survive only as
  string arguments to esbuild's require shim under that
  same flag, and the artifact carries **zero `fetch(` and
  zero surviving `require(` calls**, counted by the
  critic on the clean-install artifact. The hosted-web
  target also builds. The ground stated in `build.mjs`
  and on `db.ts`'s face is the ground as it stands.
- **The live browser leg no lane supplied.** The critic
  drove the cured artifact in a fresh browser profile,
  loaded the standing EAF records pack (1,727 items)
  through `window.TrackerApp.loadRecordsPack`, and
  exercised the database-backed faces whole: served
  counts read back through the app's own query path
  (items 1,727, locations 463, shortfalls 50); a
  parameterized query returns ITM-00750 whole; a count
  session opens on the browser database and a count-line
  write lands and reads back (ITM-00747, counted 7); the
  rendered home face states the loaded population
  (eaf · 1,727 items); an export/re-import round trip
  through `exportRecordsPack` and `loadRecordsPack`
  returns all 1,727 items. No `eaf-wave-a-v1` database is
  created at any point (the profile holds
  `tracker-asset-cache` and `tracker-working-state`
  only). The sql path works whole in the browser form,
  not only in the harness's Node form.
- **Instruments re-run by the critic on the lane's
  tree** (all on the clean install): `test:db` ALL PASS
  (10/10, including both cross-build interop directions);
  round-trip harness ALL PASS on both populations;
  `test:workstate` ALL PASS; build and check green.
  `tools/build-packs.mjs` stands deliberately unchanged
  on the default build, as declared: a Node-side pack
  builder outside the offline artifact's graph, and the
  interop leg proves its output opens whole in the
  cured path.

## 2. Lane B2 — theme fidelity, graded on first rendered evidence

The lane ran no rendered capture; the critic's captures
and drives are the first rendered evidence for the
re-landed surface, and every priced check was exercised
live on the rendered faces, not taken from the trace
files. The critic re-ran the traces on the lane's tree
first: **61 passed, 0 failed** (EAF 33/33, Motor
Transport 27/27, write-path scan 1), round-trip harness
ALL PASS, build and check green, scanner 1,074 checks
with the one pre-existing ARTIFACT-FETCH error only, as
the note states.

- **Blindness on the rendered faces, at every standing.**
  At load, after a refused keyed zero, after a blank
  entry, and after counted entries, on both populations:
  no expected quantity, variance, or book-derived value
  renders anywhere on the blind face — no such label in
  the face's text, and no book-derived data attribute
  anywhere in the rendered document (a document-wide
  attribute scan finds none). Row-level: the untouched
  ITM-00755 row (frozen 4) carries no 4 beyond its item
  ID and line number; the untouched ITM-00751 row
  (frozen 1) carries no 1 after other lines are counted.
  The recount face is blind in the same form: neither
  the frozen figure (2) nor the first count (5) renders
  on it. The book is not reachable from any entry face.
- **The priced entry acts.** A keyed zero on ITM-00749
  is refused with the ground standing in the notice
  ("A zero standing exists only as the deliberate zero
  act, marked with its author; a keyed zero takes no
  act") and the line stands Not counted. A blank entry
  takes no act. The zero standing exists only through
  the Zero-count act, rendered "Zero-counted, the
  deliberate act, by Custodian". An untouched line
  stands Not counted at every standing, never as zero:
  in the comparison it stands "not counted" with
  variance "not stated", class Not counted.
- **The freeze holds on the rendered comparison.**
  ITM-00750, counted 5 against the frozen 2, stands at
  variance +3 with the movement cell reading "Register
  now states 3; the comparator stands frozen at 2".
  MT-00005 likewise: counted 7, variance −1 against the
  frozen 8, "Register now states 6; the comparator
  stands frozen at 8". No comparator moves.
- **Variance stands as a discrepancy record; no act
  rewrites either number.** After the Supervisor's
  accept-count disposition lands on ITM-00750, the
  comparison face still reads count 5 by the Custodian,
  frozen book 2, variance +3; the disposition stands as
  its own authored record in the queue ("Accept count,
  by Work Center Supervisor"), beside the count and the
  book, altering neither.
- **Dispositions are the Supervisor's alone.** With the
  Custodian as actor, the opened evidence for a line
  they counted renders the refusal ("No disposition act
  stands for Custodian on this line: the counter who
  counted a line holds no disposition act on it") and
  offers no disposition act. Only the Work Center
  Supervisor's face offers the recount and disposition
  acts.
- **Exactly one blind recount, by a different counter,
  both counts preserved.** The Supervisor orders the one
  recount on ITM-00750: linked session CS-FIX-EAF-T12R
  stands, blind, the Maintainer counting. The Maintainer
  counts 4 against the Custodian's 5. On the
  adjudication face both counts stand — first count
  "5, by Custodian · Recounted", recount "4, by
  Maintainer" — and no second recount act is offered
  afterward. (Observed, consistent with the theme's
  check 4: once the recount lands, the queue's variance
  for the line reads +2, the recount judged against the
  frozen book, while the comparison face preserves the
  first count's +3 standing whole.)
- **The queue and D1.** Surviving variances rank by
  variance magnitude (ITM-00750 +3 ahead of ITM-00749
  −2) under the head stating the ground ("The register
  states no unit price for these items; the queue ranks
  surviving variances by variance magnitude"). No
  monetary value is composed or rendered. D1 stands in
  C12's accepted form.
- **D2 in its accepted bound.** The recount leg is
  exercised in full on EAF only. MT's single surviving
  variance (MT-00004 at −16, the zero-count act against
  the frozen 16) was dispositioned directly by the
  Supervisor in the critic's drive, in the bound's
  form; the MT recount form stands unexercised, as C12
  accepted and the note declares.
- **Not comparable stands honest.** MT-00044, counted 3
  against a frozen book the register does not state,
  stands Not comparable with frozen book and variance
  both "not stated" — never a zero variance.
- **SF5's bound on the face.** The standing section
  states CB-SF5's bound in substance (kit and location
  scopes; an item in no kit and holding no location has
  no session form) and names ITM-00001 on the EAF face
  and MT-00001 on the MT face, each with its standing
  and no count act: the section carries no input and no
  button on either population, and no session is
  manufactured for either item.
- **One rendered blemish, noted, not convicted.** The
  evidence face's recount line renders the author twice
  ("4, by Maintainer, by Maintainer": `countStanding`
  already carries the author and the view appends it
  again). The fact stated is true and every priced
  check passes over it; it convicts nothing. The cure
  is one line — drop the appended author in the
  evidence face's recount row — and is named here for
  whichever later pass touches the view; it does not
  hold this lane's promotion.

## 3. Divergences convicted

None, in either lane. Every divergence declared in the
readiness note was found as declared on rendered or
executed evidence; the one undeclared finding is the
blemish in section 2, recorded with its cure and graded
below conviction.

## 4. Promotion recommendation: the union of both lanes

The branches compose and the union is the wave's
promoted base. Form: two sequential merges onto
`361629d` in the rebase working tree, Lane A2 (`608926e`)
first, then Lane B2 (`f768cf9`); the file sets are
disjoint (the cure touches build and database files; the
tribunal lands in its own core, port, and view files)
and both merges complete without conflict. The critic
formed this union in a scratch worktree and verified it
whole:

- Build exit 0 (artifact 2,363,431 bytes); `npm run
  check` exit 0.
- Scanner: **1,074 checks, 0 errors** — the first
  0-error finalized build on the new base.
- `test:db` ALL PASS; tribunal traces 61 passed, 0
  failed; intake traces EAF 32/32, MT 27/27, ALL PASS;
  round-trip harness ALL PASS on both populations;
  `test:workstate` ALL PASS.
- Browser drive on the union artifact: the tribunal
  blind face renders at `#/tribunal` and `TrackerApp`
  stands; the artifact carries 0 `fetch(` and 0
  `require(`.

Promotion requires only the two merges in the order
named; nothing else stands between the wave and its
promoted base. The scratch union worktree was removed
after verification; the merges themselves are the
coordinator's act, not performed here.

## 5. CB-0

CB-0 **closes on the promoted tree**: with Lane A2
promoted, the tree a finalized build is taken from
scans at 0 errors (1,074 checks on the union), which is
CB-0's satisfaction form in ADAPTER-BOUNDARY rule 3's
own form — the scanner present at its named path, run
against the current tree, 0 errors on a finalized
offline-file build, proven again by the critic after a
clean install on the lane and on the union. On the
unpromoted base `361629d` the count still reads 1 error
until the promotion merges land; the closure takes
effect with them.
