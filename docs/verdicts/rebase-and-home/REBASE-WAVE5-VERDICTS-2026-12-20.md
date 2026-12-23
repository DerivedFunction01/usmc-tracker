# Rebase Step 6, Wave 5 — Critic Verdicts (Lanes A5 and B5)

Fresh-context grading of the step-6 fifth and final wave
against the readiness note in `rebase-record.md`, the
contract backlog (`contract-backlog.md`), T17's and
T13's theme records, and the C12 verdicts (the accepted
D1/D2/D3 forms for T17, D1/D2 for T13, and the round-12
lane records' priced forms), on rendered and executed
evidence only. The critic built nothing in this
programme. Both lanes are graded on the critic's own
runs: the traces and the round-trip harness re-run on
each lane's tree, the builds re-run and the scanner
re-read on each finalized artifact, live browser drives
(headless Chromium, fresh profiles, the artifacts served
over HTTP) of both surfaces — the first rendered
evidence for either — the critic's own persistence
scans and direct reads of the browser adapter store on
both lanes, and a trial union formed and verified whole
in a scratch worktree.

One record note, for the record's cure at promotion:
the readiness note's closing line, that the rebase's
publication step "stands separately commissioned and
not performed by any wave", is stale. The publication
act has since landed (REBASE-daf462f on both channels,
recorded in the section following the readiness note in
`rebase-record.md`). The lanes are graded, not that
line; the line is noted here so the promotion act cures
it in the record.

## Verdict summary

| Lane | Content | Verdict |
|---|---|---|
| A5 (`r6-lane-a5` @ `666a735`) | T17 Priority Matrix re-landed on GC4's tree | PROMOTE |
| B5 (`r6-lane-b5` @ `de22f9e`) | T13 Scan-to-Run re-landed on GC4's tree | PROMOTE |

Neither lane carries a conviction. Promotion is the two
merges onto `daf462f` in the order named (section 4).
**The scanner stands at 0 errors on every finalized
tree the critic ran — CB-0 closed, unmoved by this
wave** (A5: 1,190 checks; B5: 1,186; the trial union:
1,202). Two bounds stand recorded against both lanes in
the same form (section 3): the fresh-load restore bound
on the persistence claim, and, for Lane A5 only, the
one-screen measurement at the smaller capture size.
Neither holds the promotion, for the reasons stated
where each is recorded.

## 1. Lane A5 — T17 Priority Matrix, graded on first rendered evidence

Instruments re-run by the critic on the lane's tree:
`test:matrix` ALL PASS (EAF 27/27, Motor Transport
26/26, source scans 2/2; 55 passed, 0 failed);
round-trip harness ALL PASS on both populations (EAF
145 identity checks / 142 index entries; MT 6 / 4);
build and `npm run check` exit 0 (artifact 3,126,682
bytes); scanner **1,190 checks, 0 errors** on the
rebuilt artifact — every figure the readiness note
states.

- **The matrix whole, both populations, cell standings
  as traced.** EAF renders 5 rows by 5 work types, 25
  cells, **blocked 7 of 25**; Motor Transport 4 by 5,
  20 cells, **blocked 12 of 20** — the round-12 measured
  standings reproduced on the rendered faces. Every
  capable cell carries its number or its Never standing
  with author and date and its open-work count; every
  blocked cell carries "Blocked — no served scope" and
  no number. The grid whole stands on one screen at
  desktop working size 1920x1080 (grid top 455, bottom
  1050, viewport 1080, measured by the critic on both
  populations); the bound at the smaller capture size
  is recorded in section 3.
- **The blocked-cell attempt states its ground and
  offers no editor.** The critic attempted the first
  blocked cell (GM-2, cannibalisation processing): no
  cell editor opened, and the act panel states the
  served ground ("No cannibalisation record stands
  served with a donor item in this centre's scope").
  The harness's refusal leg agrees on both populations.
- **The authored change, with the exception read
  re-stated in the same act.** The critic set Tool room
  / Counts from 2 to Never: the cell stands Never with
  "J. Okafor, Maintenance Control · 2026-12-20" on its
  face; the act panel carries the recomputed exception
  read in the same act (Counts joining AWP follow-up as
  marked); the matrix head's exception line re-states
  identically. The MT leg in the same form: Vehicle
  stowage / Counts 2 to Never, the cell standing Never
  with author and date, the restated read naming
  Counts and AWP follow-up marked, shortage chase and
  cannibalisation processing Unstaffable.
- **The version record as the hand-off artefact.** At
  load it stands in order, 3 seeded EAF changes and 2
  MT, each with author, date, cell, and old and new
  values. The critic's changes append last in the same
  act on both populations (EAF seq 4: Tool room ·
  Counts, 2 to Never, J. Okafor, Maintenance Control,
  2026-12-20; MT seq 3: Vehicle stowage — HMMWV BII ·
  Counts, 2 to Never, same author and date).
- **The exception read is the computed read.** At load,
  AWP follow-up stands marked Exception on both
  populations and MT shortage chase and cannibalisation
  processing stand Unstaffable on their column heads,
  matching the critic's recompute from the rendered
  cells and the re-run traces. A marked column's served
  work opens in place from its column head (the critic
  opened AWP follow-up: its three holds with priority,
  scope, and source shape standing) and return is to
  the matrix.
- **Priority source named per work type.** The column
  panel names its source on its face (AWP follow-up:
  "Priority source: AWP holds carry the schema's own
  priority field"); the five sources stand in the core
  in D3's form (requisitions and AWP holds carry the
  schema's own field; counts, shortage by class, and
  cannibalisation composed as fixture, each saying so).
- **The CB-SF2 bound, by the critic's own census.** The
  complete control inventory of the rendered matrix at
  load is: the app shell's navigation, the population
  switches, Open version record, five Open served work
  acts, and the 25 cell buttons, with the cell editor's
  Set 1 to 4 / Set Never / Close cell when a capable
  cell stands open. No assignment, dispatch, order,
  transfer, accept, proceed, or waive control stands
  anywhere in the document; the CB-SF2 bound stands
  rendered on the face in the backlog's terms, and the
  authorship cell change is the build's only entry act.
  The harness's control scan agrees.
- **D1, D2 (bound), D3 (caution) standing as declared.**
  All three bound lines stand rendered on the surface's
  face in C12's accepted forms: D1 (capability computed
  from served scope evidence, the ground carried per
  blocked cell), D2 with its bound (rows and authored
  cells a fixture extract over served scopes, retiring
  when the programme serves priority records), D3 with
  its caution (priority composed as fixture where the
  schema shape carries none; the exception read
  consuming only the unified per-work-type list).
- **Persistence, verified independently.** The critic's
  own scan of the lane's files finds no side-store name
  outside the harness's banned-name list, and no
  localStorage, sessionStorage, or direct IndexedDB
  write in the lane's code; its only write path is
  `checkRecordWrite` then `saveThroughAdapter`. In the
  browser drive the critic's change stands in the
  sanctioned store itself, read directly: IndexedDB
  `eaf-adapter-storage-v1`, key `EAF-7011:matrix-eaf`,
  an envelope carrying mosId EAF-7011 whose history
  stands at 4 rows, its last the critic's own change
  (seq 4, LOC-004 / counts, old 2, new Never, author
  and date whole). No `eaf-wave-a-v1` database exists
  in the profile; localStorage and sessionStorage stand
  empty. The cross-namespace refusal stands in the
  re-run traces and the round-trip harness. The
  fresh-load restore bound on this evidence is recorded
  in section 3.

Divergences declared by the lane (D1, D2, and D3 in
C12's accepted forms, restated in the core module's
header and on the surface's faces) were each found as
declared on the rendered faces and in the re-run
traces. No other divergence stands.

Theme disposition: **T17 Priority Matrix — CONTINUES,
no conviction.** The lane's keeps stand as re-landed in
C12's forms (the matrix whole with capability in the
cells, the authored change re-stating the exception
read in the same act, the version record as the
hand-off artefact, no dispatch anywhere).

## 2. Lane B5 — T13 Scan-to-Run, graded on first rendered evidence

Instruments re-run by the critic on the lane's tree:
`test:scan` ALL PASS (EAF 29/29, Motor Transport 29/29,
source scans 4/4 — write-path, CB-SF2 decision-control,
no-status-control, no-detour; 62 passed, 0 failed);
round-trip harness ALL PASS on both populations (EAF
145 identity checks / 142 index entries; MT 6 / 4);
build and `npm run check` exit 0 (artifact 3,125,609
bytes); scanner **1,186 checks, 0 errors** on the
rebuilt artifact — every figure the readiness note
states.

- **The cold open lands on the code entry alone.** The
  critic's census of the scan surface at a cold open,
  in full: the population switches, one Item code
  field, and one Open item act, over the fixture
  composition, coverage, and served-zeros lines. No
  home, index, queue, or search surface stands on the
  surface, and none of those four words stands anywhere
  in the scan surface's text; the harness's no-detour
  scan agrees. The served zeros stand on the entry
  face: custody stands not stated and served open work
  stands none, never a holder and never a zero.
- **Resolution by each code kind, 1 act each.** On the
  rendered surface: register key ITM-00606, etched
  EAF-00606, and part number K-103 each open their item
  whole in 1 act on EAF; MT-00066 and part number
  12340310 (MT-00048) on Motor Transport. The etched
  control number stands on the item's face as a code,
  never as its identity, which is its register key.
- **The fork, in both arms, minting nothing.** The
  unpaired code EAF-99999 stands at a fork of exactly
  two arms (the rendered control census: the attach
  arm's code field and Attach code act, the found-item
  arm's name and place fields and Record found-item
  capture act, Close fork — nothing else). The attach
  arm names its duplicate whole before its act
  ("Duplicate named before the act: ITM-00747 Dual-Mass
  Hammer, 17.6-pound · part K200 · place LOC-016");
  attaching opens ITM-00747 with the code's attachment
  standing on its face in D1's form, and the code then
  resolves to that item at its next entry. The
  found-item arm, exercised by the critic on the MT
  fork (MT-99999), records name and place as written
  and stands as a proposal against the register. The
  register census re-read stands in the re-run traces:
  after both arms' acts, 1,727 EAF and 80 MT register
  items, none added, no other item's standing changed.
- **The gated procedure, standing derived from acts.**
  Work on ITM-00606 stands Not started before any step
  act and In progress from the inspection act, in the
  same act; no status control stands anywhere in the
  critic's censuses of the surface at any standing. The
  part step consumes ITM-00755 inline at quantity 2
  from LOC-016, its place taken from the part's own
  register row. Completion attempted with "Final count
  at the gear" empty is refused on the rendered face,
  the refusal naming the field — "Completion refused:
  Final count at the gear stands empty." — and the work
  stands open In progress; with the field recorded at
  5, the same work completes in the critic's drive.
- **Closed work read back from the persisted
  snapshot.** At the item's next opening the closed
  work stands whole on its record (WRK-T13-ITM-00606
  under PROC-FIX-T13, closed 2026-12-18 by Maintainer,
  Final count at the gear 5; part ITM-00755 consumed at
  quantity 2, from LOC-016, standing on the item's
  record). The critic read the persisted snapshot
  itself, not session state: after a full page reload,
  the IndexedDB envelope under `EAF-7011:scan-eaf`
  (mosId EAF-7011) carries the closed entry whole —
  workId, procedure, consumption with place and
  quantity, final count, author, date — and the
  harness's snapshot read-back leg reconstructs the
  state from that snapshot and passes. The surface's
  own fresh-load restore stands under the bound
  recorded in section 3.
- **D1 and D2 standing as declared.** D1 stands on the
  fork face and the item face in C12's accepted form,
  bounded by CB-SF2 (the attach arm a working-state
  attachment in persisted capture through the
  sanctioned path, not a served register act; IO-21
  named as the CB-SF2 member behind the proposal arm;
  no register record created or altered). D2 stands as
  the register fact it is: MT-00066's etched control
  number equals its register key, the face carrying the
  etched number as a code beside the identity, and the
  MT etched check priced at D2's weight in the re-run
  traces (resolution by the coincident value reports
  the register-key kind, asserted as such); the
  distinct-value etched form stands exercised on EAF.
  The CB-SF2 bound stands on the item face and the
  fork face (order, transfer, and accept not served,
  no decision act offered), and the critic's control
  censuses find no proceed, accept, waive, order,
  transfer, or dispatch control at any standing.
- **The form note, graded.** The lane recorded that
  the completion gate stands in the round-12 lane
  record's priced form (the required procedure field
  named in the refusal) and that C12's manufacturer/NSN
  gate form was not carried. **Accepted as declared,
  bounded:** the theme's priced check 4 requires the
  refusal to name the empty required field, and this
  build's fixture procedure carries exactly one
  required field, "Final count at the gear", which the
  rendered refusal names verbatim and which gates the
  completion the critic exercised. C12's
  manufacturer/NSN form was that round's exercise of
  the item-record fields in its own extract, not a
  theme requirement, and the lane record's priced form
  governs the re-land; the bound is that the gate form
  stands priced on this procedure's required field
  only, and a future procedure whose required field is
  a manufacturer or NSN field carries the gate on that
  field in the same form. No priced check fails on it.
- **Persistence, verified independently.** The critic's
  own scan of the lane's files finds no side-store name
  outside the harness's banned-name list and no storage
  write outside the sanctioned path (`checkRecordWrite`
  guard, then `saveThroughAdapter`, snapshot under the
  population's own MOS namespace, key
  `scan-<population>`). The browser store read directly
  by the critic holds the drive's acts whole (above).
  No `eaf-wave-a-v1` database exists in the profile;
  localStorage and sessionStorage stand empty. The
  cross-namespace refusal stands in the re-run traces
  and the round-trip harness.

Theme disposition: **T13 Scan-to-Run — CONTINUES, no
conviction.** The lane's keeps stand as re-landed in
C12's forms (the code entry alone, resolution by each
code kind in 1 act, the defended fork in both arms, the
derived standing and the named-field gate, the closed
work standing on the item's record).

## 3. Divergences convicted, and the bounds recorded

**Convictions: none.** No priced check in either lane
fails on rendered or executed evidence, and no declared
divergence in either lane was found other than as
declared. Two bounds stand recorded; neither is a lane
conviction, for the reasons stated with each.

1. **The fresh-load restore bound (both lanes).** Each
   lane's port initializes its state from the fixture
   composition and persists every act through the
   sanctioned path, but no port loads the persisted
   snapshot on a fresh page load. The critic proved the
   consequence on both surfaces: after a full reload,
   the snapshot in IndexedDB carries the critic's acts
   whole (Lane A5: the version history at 4 rows, its
   last the critic's change; Lane B5: the closed work
   entry whole), while the reloaded surface renders the
   fixture standings (Lane A5's changed cell back at 2;
   Lane B5's item face reading no closed work). The
   read-back the surfaces price — the version record,
   the closed work at the next opening — stands within
   a session and at the adapter level, where the
   harnesses prove it; it does not stand across a fresh
   load in the browser build. This form is not these
   lanes' invention: the critic verified in source that
   the promoted wave-3 and wave-4 ports stand in the
   identical form (fixture-initialized state, persist
   on act, no load leg), so the bound stands against
   the step-6 port form as a whole, not against either
   lane of this wave, and it is recorded here rather
   than convicted against the two lanes that happen to
   close the programme. Priced cure, one leg per port: a
   load-on-mount read of the population's snapshot
   through the adapter, the loaded state standing where
   the fixture-initialized state stands now, proven by
   a reload drive per surface. The cure is a programme
   act over every step-6 port, not a wave-5 lane act,
   and it does not hold this wave's promotion: the
   persistence contract the backlog enforces (writes
   only through the sanctioned path, into the pack /
   storage layer, never a side store) stands verified
   whole on both lanes.
2. **Lane A5's one-screen measurement at the smaller
   capture size (a blemish, with its cure).** The grid
   whole stands on one screen at 1920x1080 on both
   populations. At 1560x950 the grid's last row falls
   about 100px below the fold (grid top 455, bottom
   1050, viewport 950): the overflow is the face's own
   standing lines above the grid (coverage, exceptions,
   the CB-SF2 bound, the D1 to D3 bound lines, the
   session author), every one of which this wave's
   grading itself requires on the face. The priced
   check stands met at desktop working size; the
   blemish is recorded so no later reader prices the
   smaller capture as the whole story. Priced cure, for
   whichever later pass touches the view: compact the
   head block above the grid (the bound lines in a
   tighter face) until the grid's bottom stands inside
   950px at 1560 wide. It convicts nothing and does not
   hold the promotion, on the wave-2 precedent for a
   rendered blemish carried with its cure.

## 4. Promotion recommendation

The branches compose. Merged in sequence onto
`daf462f`, Lane A5 first (its merge is clean, no
conflicts), Lane B5's merge conflicts in exactly three
shared wiring files (`package.json`,
`src/core/routing.ts`,
`src/themes/g-c4-unified/UnifiedApp.tsx`) and nowhere
else; `src/core/ports/index.ts` auto-merges with both
ports standing. Every conflict hunk is a same-anchor
keep-both insertion of each lane's own line, resolved
in that form — in `routing.ts` the union member and
the `VALID_VIEWS` entry both carry `"priority-matrix"`
then `"scan"`, the semicolon on `"scan"` as the last
member; in `UnifiedApp.tsx` the nav entry and the view
branch both carry Priority Matrix then Scan; in
`package.json` both test scripts stand. The lanes'
substance is disjoint (17 files in the union: A5's 9
and B5's 8, the 3 wiring files and `ports/index.ts`
shared). The critic formed this union in a scratch
worktree with those resolutions and verified it whole:

- Build exit 0 (artifact 3,152,681 bytes); `npm run
  check` exit 0.
- Scanner: **1,202 checks, 0 errors**.
- All eleven harnesses ALL PASS: round-trip, workstate,
  db, intake (T25), tribunal (T12), events (T10), audit
  (T11), bench (T20), targets (T15), matrix (EAF 27/27,
  MT 26/26), scan (EAF 29/29, MT 29/29).
- Browser drive on the union artifact: both surfaces
  render (the matrix at `#/priority-matrix` with its 5
  rows and 7 blocked cells whole, the scan surface at
  `#/scan` landing on the code entry alone and opening
  ITM-00606 whole), and the navigation carries both
  destinations.

Promotion therefore requires only the two merges onto
`daf462f`, A5 then B5, with the three wiring resolutions
in the keep-both form named above. Nothing else stands
between the wave and its promoted base. The scratch
union worktree was removed after verification; the
merges themselves are the coordinator's act, not
performed here.

## 5. The programme standing, and CB-0

On this wave's promotion, the head-to-head audit's
eight step-6 surfaces stand re-landed and promoted
whole — T25 Transcription Intake and T12 Count
Tribunal (waves 1 and 2), T10 Events and T11 Audit
Programme (wave 3), T20 Bench and T15 Pin Propagation
(wave 4), and T17 Priority Matrix and T13 Scan-to-Run
(this wave) — and **step 6's surface programme stands
complete**. What step 6 leaves standing beyond the
surfaces is as the record carries it: the contract
backlog's contracts in the bounded forms the surfaces
carry on their faces (CB-SF2 and CB-SF5 to CB-SF11
unsatisfied as served acts, their bounds stated per
surface), the fresh-load restore bound recorded in
section 3 as a priced programme act over the step-6
ports, and the publication of the promoted base as the
record's standing closing sequence prescribes it.

CB-0 stands closed: the scanner reads 0 errors on every
finalized tree in this wave (1,190 checks on A5, 1,186
on B5, 1,202 on the trial union), and neither lane adds
an error.
