# Rebase Step 6, Wave 3 — Critic Verdicts (Lanes A3 and B3)

Fresh-context grading of the step-6 third wave against the
readiness note in `rebase-record.md`, the contract backlog
(`contract-backlog.md`), T10's and T11's theme records, and
the C11 verdicts (the accepted D1/D2 forms for T10; T11
commitment 1 in its C11 amended form, filed as CB-SF11), on
rendered and executed evidence only. The critic built
nothing in this programme. Both lanes are graded on the
critic's own runs: the traces and harnesses re-run on each
lane's tree, the builds re-run and the scanner re-read on
each finalized artifact, live browser drives (headless
Chromium, fresh profiles, the artifacts served over HTTP)
of both surfaces — the first rendered evidence for either —
an independent full-population comparison of Lane B3's
record projection against both registers, a direct read of
Lane A3's persisted record inside the browser's adapter
store, and a trial union formed and verified whole in a
scratch worktree.

## Verdict summary

| Lane | Content | Verdict |
|---|---|---|
| A3 (`r6-lane-a3` @ `d1da11c`) | T10 Events re-landed on GC4's tree | PROMOTE WITHHELD — one conviction (priced check 6, density, on rendered evidence); cure named in section 1 |
| B3 (`r6-lane-b3` @ `a9dbd9d`) | T11 Audit Programme re-landed on GC4's tree | PROMOTE |

Lane B3 carries no conviction. Lane A3 carries one: the
priced event's bill does not stand entire on one screen at
desktop working size on the rendered face (section 1).
Promotion requires the A3 cure and the two merges in the
order named (section 4). **The scanner stands at 0 errors
on every finalized tree the critic ran — CB-0 closed,
unmoved by this wave** (A3: 1,086 checks; B3: 1,090; the
trial union: 1,102).

## 1. Lane A3 — T10 Events, graded on first rendered evidence

Instruments re-run by the critic on the lane's tree:
`test:events` ALL PASS (EAF 26/26, Motor Transport 4/4,
write-path and decision-act scans 2/2); round-trip harness
ALL PASS on both populations; `test:workstate` ALL PASS;
build exit 0 (artifact 2,383,078 bytes, the note's figure);
scanner **1,086 checks, 0 errors** on the rebuilt artifact.

- **The blocked read and the priced event.** From a cold
  open the event set stands with the priced event's Blocked
  3 on its face; one act opens EVT-FIX-EAF-1 whole (bound
  2): eight requirements in ship-1016 line order (D2,
  carried in C11's accepted form, the order basis stated on
  the face), Blocked 3, Quantities not stated 5, every
  quantity not stated, never zero. The blocked lines 2 to 4
  name SHF-001, SHF-002, SHF-003 with their shipped-zero
  standing on their rows, and no input or session control
  stands on any priced bill row.
- **D1's bound on the rendered face, in its accepted
  form.** The priced event's face carries the bound
  verbatim in substance: the priced instance stands
  unscoped, the staging and reconciliation legs exercised
  on the scoped companion EVT-FIX-EAF-2, the priced
  instance carrying the blocked read, the Requirement
  Link, and the SF5 form. The bound also stands in the
  core module's header. Nothing on the face resolves it
  silently.
- **The bounds in the backlog's terms.** CB-SF2 stands on
  the priced event's face ("no decision act — proceed,
  accept, waive, order, or transfer — stands offered on
  this surface; a blocked requirement's disposition stands
  as read and evidenced only"), and CB-SF5 stands on every
  unscoped requirement's face with no session act offered.
  The critic's own control census over the rendered
  document at the priced standing finds no decision
  control anywhere: the complete inventory is population
  switches, Next unstaged requirement, Back to event set,
  and one Item standing act per requirement, over the app
  shell's navigation.
- **The staging leg, exercised live.** On the companion,
  at load Staged whole 4, Staged in part 1, Not staged 1,
  the advance naming ITM-00748. Counting ITM-00748 at 2
  re-states the requirement and the event in the same act
  (Staged whole 5) and the advance moves to ITM-00749;
  counting it at 2 posts Staged whole 6 and the terminal
  form ("No unstaged requirement stands on this event").
  The non-Maintainer refusal and the unscoped-requirement
  refusal naming CB-SF5 stand in the re-run traces; the
  view's acting persona is the Maintainer, as the theme
  prices.
- **The reconciliation close.** The companion's close form
  stands ITM-00750 as two readings (required 2, consumed
  2, found 1, "Two readings stand") with no averaged value
  anywhere on the form (no 1.5 in any cell or text), and
  posts Reconciled 1, Two readings stand 1, Consumed short
  of required 1, Quantities not stated 3. The priced
  event's close posts Blocked 3, Quantities not stated 5,
  under "No reconciliation session stands on this event."
- **The Requirement Link, both directions.** From the
  priced event, ITM-00003's standing opens in one act with
  SHF-002 whole on its face (shipped zero; its standing,
  basis, source, settled-by, and the register's own
  statement that these lines block the M31 maintenance
  events) and the act back to EVT-FIX-EAF-1. From the set's
  link strip, ITM-00003's standing opens in one act and
  names its event. Both directions inside the priced
  2-act bound.
- **Motor Transport's absences, stated, never
  manufactured.** The event set states the absence whole
  ("The extract serves no maintenance event for this
  population, and none is manufactured") and the link
  states that no shipped-zero shortfall stands in its
  register (0 shortfall rows served); no event row and no
  Open event act stands for the population.
- **Persistence, verified independently.** The critic's
  own scan of the lane's files finds no side-store name,
  no localStorage or sessionStorage write, and no direct
  IndexedDB use; the only `eaf-wave-a-v1` occurrences in
  the lane's tree are the trace harness's banned-string
  list. In the browser drive, a count act performed by the
  critic (ITM-00748 at 2) posted the notice that the record
  persisted through the adapter, and the record stands in
  the sanctioned store itself, read directly by the
  critic: IndexedDB `eaf-adapter-storage-v1`, store
  `snapshots`, key `EAF-7011:events-eaf`, an envelope
  carrying mosId EAF-7011 and the session lines with
  ITM-00748 at 2 — still standing in a fresh browser
  session on the same profile. No `eaf-wave-a-v1` database
  exists in the profile; localStorage and sessionStorage
  stand empty. The cross-namespace refusal stands in the
  re-run traces (a snapshot from another MOS namespace
  refused by the sanctioned path). One standing observed,
  recorded, not graded against this lane: the port
  hydrates from the fixture at open and does not re-read
  its persisted snapshot, so after a reload the companion
  stands at its load standings while its record stands
  whole in the store. That is the standing port form of
  every re-landed surface on this base (the promoted wave
  1 intake port has the same shape); the lane's claim is
  made at the write path and the store, and there it
  holds whole.
- **CONVICTION — priced check 6 (density) fails on the
  rendered face.** T10's commitment 3 and priced check 6
  state the priced event's whole bill standing entire on
  one screen at desktop working size, every requirement
  with its standing; C11 measured the same check at
  1560x950 and found 8 of 8 rows inside the viewport. On
  this build, at 1560x950, the bill's table bottom stands
  at 1,238px against a 950px viewport and **3 of 8
  requirement rows stand fully visible**; lines 4 to 8
  stand below the fold. The mass above the bill is the
  event head: a five-row definition list and the CB-SF2
  and D1 bound paragraphs at full length. The lane's
  trace asserts check 6 in its data form only (8 of 8
  requirements standing), and the lane declared no
  rendered capture; the divergence is undeclared and it
  is a priced check, so it convicts. Cure, named: compact
  the event head so the bill stands entire in the
  viewport at 1560x950 — the bounds stay on the face in
  the backlog's terms, in compact form, and the definition
  list compresses to the event's identity facts — then
  re-render and measure 8 of 8. The cure touches
  `EventsView.tsx` only.
- **One rendered blemish, noted, not convicted.** The
  event-set line for the priced event states its blocked
  count twice ("Blocked 3 · Blocked 3 · Quantities not
  stated 5": the row's hardcoded prefix and the counts
  text that itself leads with Blocked). The fact is true
  and no priced check fails over it. Cure is one line —
  drop the prefix or open the counts after blocked — for
  the same pass that cures the density conviction.
- **Divergences declared by the lane** (D1 and D2 in
  C11's accepted forms; the fixture form as at round 11)
  were each found as declared on the rendered faces and
  in the re-run traces. No other divergence stands.

Theme disposition: **T10 Task Card — CONTINUES, one
conviction.** The lane's keeps stand as re-landed in
C11's forms (the event home, the blocked-requirement
read, procedure-order advance with same-act re-statement,
the reconciliation close form, the Requirement Link in
both directions), with the density conviction and its
cure standing between the lane and promotion.

## 2. Lane B3 — T11 Audit Programme, graded on first rendered evidence

Instruments re-run by the critic on the lane's tree:
`test:audit` ALL PASS (EAF 12/12, Motor Transport 10/10,
census scans 2/2); round-trip harness ALL PASS on both
populations; `test:workstate` ALL PASS; build exit 0
(artifact 2,950,513 bytes, the note's figure); scanner
**1,090 checks, 0 errors** on the rebuilt artifact.

- **The programme and exposure faces.** The programme set
  stands whole on one screen (its card's bottom at 491px
  of a 950px viewport): PROG-AUDIT-1031, PROG-MMP, and
  PROG-INDOCTRINATION with governing references and
  contents, the Figure 10.31-2 programmes as named members
  without individual counts. The register exposure stands
  on the home with the field named beside every standing:
  held 1691 of 1727 rows, documented 18, proxy 18 (each
  computed from items.basis_class), provisional 1727 of
  1727 rows (items.verification_status) stated whole,
  never smoothed, and settled-by 1727 of 1727
  (items.settled_by). Motor Transport reads its own
  population's standings: documented 78 of 80, proxy 2,
  provisional 80 of 80.
- **The proxy drill, at most 2 acts, landing whole.** One
  act from the home (the Drill the proxy-basis class act)
  lands on the drilled set whole: 18 of 18 records
  standing on the EAF face, each record's provenance
  fields on its row. The composition is the register's
  own: 11 Geoprobe rows by name, and the 7 remaining rows
  (ITM-01702 to ITM-01708) each carrying "ANALOGUE (proxy
  family — never a target-system part)" as their system
  or kit, read by the critic on each record's rendered
  provenance. A record's provenance opens whole in place
  (basis with its field citation, source, verification
  status, settled-by, system or kit). Return lands on the
  programme at the class left, marked ("Class left: Basis
  class proxy", the class row marked). Motor Transport
  drills its 2 proxy records in the same form, landing on
  PROG-MT-PM, 2 of 2.
- **Hand-off equality, taken from the rendered view.**
  The hand-off act on the drilled class view produces the
  records export in the pack form (records-export,
  programme PROG-AUDIT-1031, class Basis class proxy, 18
  records); the critic fetched the export from the
  rendered download and its record id set equals the
  drilled set exactly, all 18 ids, none added or dropped.
  Motor Transport: 2 records, ids equal to its drilled
  set.
- **The uncomputables, stated.** The calibration standing
  and the shortage need-date standing render as not
  computable on served fields with the empty fields named
  (calibration_absences serves 0 rows; shortfalls.need_date
  unpopulated on 50 of 50 EAF shortfall rows; Motor
  Transport: no shortfall rows stand served), and no due
  figure, ageing figure, or zero stands in their place.
- **CB-SF11's bound on the face, in its C11 amended
  form.** The bound stands verbatim in substance on the
  home and on the audit programme's face: no served field
  links item rows to programmes, the register exposure
  stands whole on PROG-AUDIT-1031, the remaining
  programmes on their own rows' provenance, the Figure
  10.31-2 programmes as named members without individual
  counts, the per-programme read at register weight.
  CB-SF2 stands untouched: no order, transfer, or accept
  act is served or offered anywhere on the surface.
- **The no-entry census, by the critic's own
  inspection.** At five rendered standings (EAF home,
  proxy drill, provenance open, programme face, Motor
  Transport home) the rendered document carries 0 form,
  0 input, 0 textarea, 0 select, and 0 contenteditable
  elements. The critic's scan of the lane's code agrees:
  no write path of any kind stands in it — no sanctioned
  save, no side-store write; the surface records nothing,
  as the theme's discipline prices. The hand-off is
  composed from the drilled set and carried out by the
  reader; it writes no record.
- **No conflation with GC4's packet generator.** The two
  behaviors stand distinctly on the promoted base: the
  shell's navigation carries "Audit" and "Audit Prog." as
  separate destinations; `#/audit` opens GC4's generator
  ("Import a records pack to generate the FSMAO / CGRI
  Inspector Packet"), and `#/audit-programme` opens this
  surface, which generates no packet. Neither stands in
  the other's form.
- **The projection's equality, verified by the critic's
  own comparison.** The full populations, field for field
  (id, name, basis class, source, verification status,
  settled-by, system or kit) against the registers of
  record: EAF 1,727 of 1,727 rows equal, 0 mismatches;
  Motor Transport 80 of 80 equal, 0 mismatches — the name
  ground being name_as_written, falling back to
  canonical_name where the register's canonical rows
  leave name_as_written empty (79 of 80 MT rows; the
  harness's own mapping, confirmed against the register).
  No row cut or coerced on either population.
- **Divergences declared by the lane** (the CB-SF11
  amended form carried as declared; the composition bound
  — programme rows' own provenance fields not stated where
  no served row carries them on this base) were found as
  declared on the rendered faces. No other divergence
  stands, and none was found.

Theme disposition: **T11 Audit Programme — CONTINUES, no
conviction.** The lane's keeps stand as re-landed in
C11's forms (the programme-set home, exposure-class
drill, the proxy-basis finding as one class, the stated
uncomputables, the finding-set hand-off).

## 3. Divergences convicted

One, in Lane A3: priced check 6 (density) — the priced
event's bill does not stand entire on one screen at
1560x950 on the rendered face (3 of 8 rows fully visible;
table bottom 1,238px). Undeclared by the lane; its cure
is named in section 1. Lane B3 carries no conviction, and
no declared divergence in either lane was found other
than as declared.

## 4. Promotion recommendation

The branches compose, with one mechanical exception the
promotion act must carry: merged in sequence onto
`fef3ca2`, Lane A3 first, Lane B3's merge conflicts in the
four shared wiring files (`package.json`,
`src/core/ports/index.ts`, `src/core/routing.ts`,
`src/themes/g-c4-unified/UnifiedApp.tsx`). Every hunk is a
same-anchor insertion of each lane's own line — keep both
lines, in each lane's form (in `routing.ts` the union type
takes its semicolon on the last member only). No other
file conflicts; the lanes' substance is disjoint. The
critic formed this union in a scratch worktree with those
resolutions and verified it whole:

- Build exit 0 (artifact 2,970,163 bytes); `npm run
  check` exit 0.
- Scanner: **1,102 checks, 0 errors**.
- All seven harnesses ALL PASS: round-trip, workstate,
  db, intake (EAF 32/32, MT 27/27), tribunal (EAF 33/33,
  MT 27/27), events (EAF 26/26, MT 4/4), audit (EAF 12/12,
  MT 10/10).
- Browser drive on the union artifact: both surfaces
  render (the event set at `#/events`, the audit home at
  `#/audit-programme` with provisional 1727 of 1727), and
  the navigation carries both destinations.

Promotion therefore requires, in order: (1) the density
cure landed on `r6-lane-a3` (section 1; it touches
`EventsView.tsx` only, so the union verification above
stands modulo that file, and the promotion act re-renders
the priced event at 1560x950 to confirm 8 of 8); (2) the
two merges onto `fef3ca2`, A3 as cured then B3, with the
four wiring resolutions in the keep-both form named
above. Lane B3 is promotable as it stands; nothing else
stands between the wave and its promoted base. The
scratch union worktree was removed after verification;
the merges themselves are the coordinator's act, not
performed here.

## 5. The programme standing, and CB-0

Of the head-to-head audit's eight step-6 surfaces: four
stand re-landed (T25 Transcription Intake and T12 Count
Tribunal, waves 1 and 2; T10 Events and T11 Audit
Programme, this wave), and two of the eight stand
promoted into the base `fef3ca2`. As these verdicts leave
it: T11 stands promotable and T10 stands one named cure
from promotion — the promotion act in section 4's order
takes the count to four of eight promoted. Four surfaces
remain: T20 Bench, T15 Pin Propagation, T17 Priority
Matrix, and T13 Scan-to-Run.

CB-0 stands closed: the scanner reads 0 errors on every
finalized tree in this wave (1,086 checks on A3, 1,090 on
B3, 1,102 on the trial union), and neither lane adds an
error.
