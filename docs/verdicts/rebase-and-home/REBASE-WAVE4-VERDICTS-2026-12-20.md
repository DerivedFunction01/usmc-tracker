# Rebase Step 6, Wave 4 — Critic Verdicts (Lanes A4 and B4)

Fresh-context grading of the step-6 fourth wave against the
readiness note in `rebase-record.md`, the contract backlog
(`contract-backlog.md`), T20's and T15's theme records, and
the C12 verdicts (the accepted D1/D2 forms for both themes),
on rendered and executed evidence only. The critic built
nothing in this programme. Both lanes are graded on the
critic's own runs: the traces and harnesses re-run on each
lane's tree, the builds re-run and the scanner re-read on
each finalized artifact, live browser drives (headless
Chromium, fresh profiles, the artifacts served over HTTP)
of both surfaces — the first rendered evidence for either —
an independent register check of Lane B4's derivation, the
critic's own persistence scans and direct reads of the
browser adapter store on both lanes, and a trial union
formed and verified whole in a scratch worktree.

## Verdict summary

| Lane | Content | Verdict |
|---|---|---|
| A4 (`r6-lane-a4` @ `a9fc139`) | T20 Bench re-landed on GC4's tree | PROMOTE |
| B4 (`r6-lane-b4` @ `148c4a7`) | T15 Pin Propagation (Targets) re-landed on GC4's tree | PROMOTE |

Neither lane carries a conviction. Promotion is the two
merges onto `22f31aa` in the order named (section 4).
**The scanner stands at 0 errors on every finalized tree
the critic ran — CB-0 closed, unmoved by this wave** (A4:
1,114 checks; B4: 1,114; the trial union: 1,126).

## 1. Lane A4 — T20 Bench, graded on first rendered evidence

Instruments re-run by the critic on the lane's tree:
`test:bench` ALL PASS (EAF 29/29, Motor Transport 28/28,
source scans 2/2); round-trip harness ALL PASS on both
populations; build and `npm run check` exit 0 (artifact
2,996,230 bytes); scanner **1,114 checks, 0 errors** on
the rebuilt artifact — every figure the readiness note
states.

- **The three standings, distinct on every rendered
  face.** The home's extract counts stand whole at load:
  Present, available 15 · Absent 2 · Benched 8 · Basis
  not stated 1 over the extract's 26 register items. On
  the item face the three standings stand as three
  separate lines — Presence line, Bench line, Counted
  standing — and after the damaged return below they read
  Present-available / Benched · Damaged on return /
  Benched for the same item in the same act: the item
  never renders as on-hand alone, never as zero, never
  as missing. The bench groups render by basis with
  dwell order inside each basis (Damaged on return at
  49, 36, 16 days in document order; Due calibration
  45 / 28 / 10; Awaiting parts 23 / 7).
- **Basis and dwell, and the basis-not-stated standing.**
  Every benched row carries basis, since date, dwell,
  and its bench leg. ITM-00751 stands in its own Basis
  not stated group (since 2026-12-05, dwell 13, its leg
  stating "return_condition not stated"), and the
  adjusted kit read carries it as Not stated 1 — a
  standing of its own, never resolved to available.
- **Both kit reads together, the difference on exactly
  the bench lines.** At load the priced kit's face
  stands the unadjusted read (Available 18 · Absent 2)
  and the bench-adjusted read (Available 15 · Absent 2
  · Benched 2 · Not stated 1) side by side, the
  adjustment inputs named on the face, and the lines
  the adjustment falls on listed as exactly ITM-00750,
  ITM-00751, ITM-00755 — the kit's bench-standing lines,
  no other. Kit membership is stated as the register's
  exact `system_or_kit` string.
- **The damaged return lands both standings in one
  act.** The critic returned ITM-00748 in the condition
  "Damaged — shaft bent": the notice states both axes
  re-stated and the record persisted through the
  adapter; the extract counts recompute to Benched 9
  and the adjusted read to Benched 3 in the same act;
  the item's face stands Present-available on its
  presence line and Benched · Damaged on return · since
  2026-12-18 · dwell 0 days on its bench line. The MT
  leg (MT-00057) stands in the re-run traces.
- **The exit closes dwell with basis and author.** The
  critic opened ITM-00755's standing and exited it on
  the basis Recovered: the panel's bench line re-states
  in the same act to "Exited 2026-12-18 on basis
  Recovered by Custodian; dwell closed at 16 days", its
  counted standing returns to Present, available, the
  history carries the exit act whole (basis, author,
  since date, dwell closed), and the bench and adjusted
  read recompute (Benched 7; adjusted Benched 1). No
  silent reset at any boundary.
- **The disposition proposal performs nothing, CB-SF6
  on its face.** The critic recorded a Turn-in proposal
  on ITM-00799: the history entry reads "Disposition
  proposal recorded 2026-12-18 by Custodian: Turn-in. A
  recorded decision only; no lifecycle act is performed
  (CB-SF6)", the full CB-SF6 bound stands beside the
  proposal control, and the item's bench line stands
  unchanged after the act (Benched · Damaged on return
  · dwell 49 days). The CB-SF6 and CB-SF2 bounds stand
  on the home face in the backlog's terms, the served
  zeros beside them, and D1's and D2's bounds in their
  C12 accepted forms.
- **The CB-SF2 bound, by the critic's own census.** The
  complete control inventory of the rendered bench at
  load is: population switches, per-row Item standing
  and Exit bench acts with their basis inputs, and
  Return item acts with their condition inputs, over
  the app shell's navigation. No order, transfer,
  accept, proceed, waive, dispatch, turn-in, or
  cannibalisation control stands anywhere in the
  document; the harness's control scan agrees (no
  turn-in or cannibalisation act and no decision act
  among the core's acts).
- **Motor Transport.** Its bench stands at 4 items
  (dwell 32 / 21 / 14 / 8, one per basis group) and its
  priced kit reads stand together at load: KIT-MT-BII
  unadjusted Available 19 · Absent 1 against adjusted
  Available 15 · Absent 1 · Benched 3 · Not stated 1.
- **Persistence, verified independently.** The critic's
  own scan of the lane's files finds no side-store
  name, no localStorage or sessionStorage write, and no
  direct IndexedDB use. In the browser drive, the acts
  above stand in the sanctioned store itself, read
  directly by the critic: IndexedDB
  `eaf-adapter-storage-v1`, key `EAF-7011:bench-eaf`,
  an envelope carrying mosId EAF-7011 whose exit record
  for ITM-00755 stands whole (exitBasis Recovered,
  dwellClosed 16, author Custodian). No `eaf-wave-a-v1`
  database exists in the profile; localStorage and
  sessionStorage stand empty. The cross-namespace
  refusal stands in the re-run traces and the
  round-trip harness.

Divergences declared by the lane (D1 and D2 in C12's
accepted forms, restated on the core's face and the home
face) were each found as declared on the rendered faces
and in the re-run traces. No other divergence stands.

Theme disposition: **T20 Bench — CONTINUES, no
conviction.** The lane's keeps stand as re-landed in
C12's forms (the bench home by basis and dwell, the
return landing both standings, the two kit reads with
their difference on the bench lines, the exit closing
dwell into history, the disposition proposal performing
nothing).

## 2. Lane B4 — T15 Pin Propagation, graded on first rendered evidence

Instruments re-run by the critic on the lane's tree:
`test:targets` ALL PASS (EAF 29/29, Motor Transport
20/20, source scans 3/3); round-trip harness ALL PASS on
both populations; build and `npm run check` exit 0
(artifact 2,993,403 bytes); scanner **1,114 checks, 0
errors** on the rebuilt artifact — every figure the
readiness note states.

- **The priced target at a cold open.** The target set
  stands with TGT-EAF-M31 at Blocked 3 before any act,
  its three lines (ITM-00002, ITM-00003, ITM-00004) in
  the pinned-lines list, each naming its target. Opened,
  the head stands Blocked 3, each line carrying its
  shortfall whole (SHF-001, SHF-002, SHF-003 with their
  register standings), the derivation coverage on the
  face ("the register states no kit membership, no
  location, and no quantity for ITM-00002, ITM-00003,
  and ITM-00004, so no session scope names them
  (CB-SF5) and no further link is derived"), the CB-SF5
  bound standing in every line's action cell in place
  of any count control, and the face carrying **zero
  input elements** — a count act on a priced line is
  refused by the absence of the act, on CB-SF5's ground
  as stated.
- **The derivation equals the register's stated
  membership, by the critic's own check.** The lane's
  four kit targets carry the register's exact
  `system_or_kit` strings as their membership rule; the
  critic counted the registers of record directly:
  "DCP-F83 soil testing kit (Kessler K-100 family)" 20
  rows, "VIPIR-L204 airfield lighting package" 33,
  "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App
  B)" 20, "HMMWV M998 series — TM 9-2320-280-24P" 45 —
  equal to the lane's stated memberships (20 / 33 / 20
  / 45), the other DCP strings in the register (the two
  physical-count variants) correctly excluded by the
  exact-string rule. Declaring KIT-DCP-F83 lands its
  chain standing whole: 20 lines rendered, gap Closed
  18 · Not stated 2 at declaration, the coverage stated
  on the face (no prerequisite link, no requisition
  derived).
- **In-passing re-statement, no report act.** The
  critic counted ITM-00749 at its required 2 through
  CS-FIX-EAF-T15: the act panel — the panel the act
  itself posts — re-states the target in the same act
  (Closed 19 · Short 0 · Not stated 1 · Blocked 0), with
  no completable mark on the partial close. The
  critic's census of the whole document at two
  standings finds no report act anywhere; the harness's
  control scan agrees (no separate report act among the
  core's acts).
- **Completable fires only on full served closure, in
  the closing act.** Counting ITM-00755 at 4 fires
  "stands completable" inside the act panel in that
  same act and on the target head; the target then
  closes and its name stands on the set's closed line
  ("Closed line: KIT-DCP-F83"). Against it, the
  not-stated hold: a count of 1 recorded against
  ITM-00793 leaves its line standing Not stated (found
  1, required not stated) and the VIPIR target at
  Closed 32 · Not stated 1 with no Close target act
  offered anywhere — the close refused by the act's
  absence. The MT legs stand in the critic's drive in
  the same form: MT-00066 counted at 1 re-states
  KIT-MT-BII in passing (Closed 19 · Not stated 1), and
  MT-00067 at 1 fires completable in the closing act
  (Closed 20 · Not stated 0); the 24P not-stated leg
  (MT-00044) stands in the re-run traces.
- **Pin navigation in both directions, one act each.**
  From the target, its lines stand rendered in the same
  act that opens it. From a pinned line, "Open target
  at this line" on ITM-00003 opens the priced target in
  one act with that line marked at the place left
  ("left here", the row standing current).
- **No decision control anywhere, by the critic's own
  census.** At the target set and at the priced target,
  the complete inventory is Open target, Declare
  target, Open target at this line, Back to target set,
  count inputs with their Count acts on session lines,
  and Close target where completable, over the shell's
  navigation. No order, transfer, accept, waive, or
  report control stands in the document; the CB-SF2
  bound stands on the set's face in the backlog's
  terms ("declaring a target orders nothing").
- **Motor Transport's absence, stated, not filled.**
  The MT target set states it whole: "Motor Transport
  serves no shortfall row (0 served): no blocked event
  target stands in this target set, and none is
  manufactured." The critic verified the ground against
  the register directly (MT shortfalls 0 rows; EAF 50).
  No blocked target stands in the MT set.
- **Persistence, verified independently.** The critic's
  own scan of the lane's files finds no side-store name
  and no storage write outside the sanctioned path. The
  browser store read directly by the critic holds the
  drive's own acts whole: key `EAF-7011:targets-eaf`,
  envelope mosId EAF-7011, its session lines carrying
  ITM-00749 at 2, ITM-00755 at 4, ITM-00793 at 1, its
  declared set carrying KIT-VIPIR-L204 and its closed
  line KIT-DCP-F83. No `eaf-wave-a-v1` database exists
  in the profile; localStorage and sessionStorage stand
  empty. The cross-namespace refusal stands in the
  re-run traces and the round-trip harness.

Divergences declared by the lane (D1 and D2 in C12's
accepted forms, restated on the core's face and the
surfaces' faces) were each found as declared: the D1
bound stands on the face of every target over 20 lines,
and D2's bound stands on the priced target's face. No
other divergence stands.

Theme disposition: **T15 Pin Propagation — CONTINUES,
no conviction.** The lane's keeps stand as re-landed in
C12's forms (the target set with its derived gaps, the
priced target's three pinned lines, in-passing
re-statement, the completable standing on full closure,
pin navigation in both directions).

## 3. Divergences convicted

None. No priced check in either lane fails on rendered
or executed evidence, and no declared divergence in
either lane was found other than as declared.

One instrument note, recorded so no later reader prices
it as a lane signal: two harness runs on the critic's
trial union (round-trip, db) failed once each with an
esbuild error dump while the critic's own browser and
server processes were running concurrently; re-run
standalone, both pass repeatedly (round-trip ALL PASS
three times, db ALL PASS three times, exit 0). The same
harnesses passed on both lane trees on every run. The
flake is the critic's environment, not either lane's
code.

## 4. Promotion recommendation

The branches compose, with the one mechanical exception
the earlier waves established: merged in sequence onto
`22f31aa`, Lane A4 first (its single commit fast-forwards
or merges clean, no conflicts), Lane B4's merge conflicts
in exactly the four shared wiring files (`package.json`,
`src/core/ports/index.ts`, `src/core/routing.ts`,
`src/themes/g-c4-unified/UnifiedApp.tsx`) and nowhere
else. Every hunk is a same-anchor keep-both insertion of
each lane's own line, resolved in that form — in
`routing.ts` the two lanes anchor differently (B4 places
`"targets"` before `"audit-programme"`, A4 appends
`"bench"` after it), and the resolution carries both
members with the semicolon on `"bench"` as the last
member; `VALID_VIEWS` auto-merges with both entries
standing. The lanes' substance is disjoint (12 files in
the union: each lane's 8, the 4 wiring files shared).
The critic formed this union in a scratch worktree with
those resolutions and verified it whole:

- Build exit 0 (artifact 3,019,492 bytes); `npm run
  check` exit 0.
- Scanner: **1,126 checks, 0 errors**.
- All nine harnesses ALL PASS: round-trip, workstate,
  db, intake (EAF 32/32, MT 27/27), tribunal (EAF 33/33,
  MT 27/27), events (EAF 26/26, MT 4/4), audit (EAF
  12/12, MT 10/10), bench (EAF 29/29, MT 28/28), targets
  (EAF 29/29, MT 20/20).
- Browser drive on the union artifact: both surfaces
  render (the bench at `#/bench` with its counts whole,
  the target set at `#/targets` with the priced target
  at Blocked 3), and the navigation carries both
  destinations.

Promotion therefore requires only the two merges onto
`22f31aa`, A4 then B4, with the four wiring resolutions
in the keep-both form named above. Nothing else stands
between the wave and its promoted base. The scratch
union worktree was removed after verification; the
merges themselves are the coordinator's act, not
performed here.

## 5. The programme standing, and CB-0

Of the head-to-head audit's eight step-6 surfaces: six
stand re-landed (T25 Transcription Intake and T12 Count
Tribunal, waves 1 and 2; T10 Events and T11 Audit
Programme, wave 3; T20 Bench and T15 Pin Propagation,
this wave), and four of the eight stand promoted into
the base `22f31aa`. As these verdicts leave it: T20 and
T15 stand promotable as they stand — the promotion act
in section 4's order takes the count to six of eight
promoted. Two surfaces remain: T17 Priority Matrix and
T13 Scan-to-Run.

CB-0 stands closed: the scanner reads 0 errors on every
finalized tree in this wave (1,114 checks on A4, 1,114
on B4, 1,126 on the trial union), and neither lane adds
an error.
