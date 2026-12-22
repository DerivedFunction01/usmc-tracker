# Fresh-Load Restore Cure — Critic Verdicts (lane `r6-restore-cure`)

Fresh-context grading of the cure for the fresh-load restore
bound (recorded against the step-6 port form as a whole in
`rebase-wave5-verdicts.md` section 3, item 1; the cure's
record in `rebase-record.md`, the restore-cure section)
against the lane branch `r6-restore-cure` at `41fbb9d`,
off the promoted base `6ade957`. The critic built nothing
in this programme. All grading is on the critic's own
runs: the cure's source read whole, the gates re-run on
the lane tree, and the critic's own reload drives
(headless Chromium, fresh profile per scenario, the
lane's finalized artifact served over HTTP) — four
restore drives (the bound's two priced instances plus
two surfaces of the critic's choosing), two fresh-profile
no-snapshot drives, and direct reads of the persisted
snapshots in the browser's adapter store.

## Verdict summary

| Lane | Content | Verdict |
|---|---|---|
| `r6-restore-cure` (`41fbb9d`) | Load-on-mount restore leg over every step-6 port | PROMOTE |

No conviction stands. The bound the cure was priced
against stands **cured on the lane tree**: the critic's
own drives reproduce the lane's 11 of 11 in every leg
the critic exercised, and no leg the critic ran failed.

## 1. The shared shape is real, verified in source

- **One read mirror.** `loadThroughAdapter` stands in
  `src/core/contracts/persistence.ts` beside
  `saveThroughAdapter`, in the mirror form the record
  states: a snapshot loaded through the boundary
  StorageAdapter under its key, standing only when the
  envelope exists and its mosId is the adapter's own,
  null where no snapshot stands.
- **One constructor per core.** Eleven
  state-from-snapshot constructors stand, one per core,
  beside each core's snapshot-of form:
  `intakeStateFromSnapshot`, `tribunalStateFromSnapshot`,
  `eventsStateFromSnapshot`, `targetsStateFromSnapshot`,
  `matrixStateFromSnapshot`, `solverStateFromSnapshot`,
  `guardrailsStateFromSnapshots` (the two-stream form,
  restoring from its own two snapshots),
  `closeoutStateFromSnapshot`, `logicStateFromSnapshot`,
  and the bench and scan constructors that predate the
  cure (`benchStateFromSnapshot`, `scanStateFromSnapshot`).
  The set is complete against the survey: eleven ports,
  eleven constructors.
- **One leg, called identically.** `useSnapshotRestore`
  in `src/core/ports/useSnapshotRestore.ts` is called
  once by each of the eleven ports (useIntake,
  useTribunal, useEvents, useBench, useTargets,
  useMatrix, useScan, useSolver, useGuardrails,
  useCloseout, useLogicForm), in the identical shape:
  states ref, bump, a load callback composed over
  `loadThroughAdapter` and the core's constructor, the
  population list. No port carries a private variant of
  the leg.
- **The two exclusions hold on their grounds.** T11
  Audit (`useAudit`) carries no persistence call at all
  — its header states the port writes no record, and
  the critic's grep of the port finds no save or
  snapshot reference; it records nothing, so no snapshot
  stands for a reload to restore. The waveA forms read
  their record lists through `loadState` in
  `src/core/waveA/packRecords.ts`, which loads the
  pack's snapshot through the adapter on first read;
  they already loaded on mount and never stood under
  the bound. Print Studio stands outside on the audit
  ground (no write path in its port), as the record
  states.

## 2. The restore is genuine — the critic's own reload drives

Four restore drives, each in a fresh browser profile:
a priced act, a whole page reload, the act's standing
asserted on the reloaded face, and the persisted
snapshot read directly in the browser's adapter store
(`eaf-adapter-storage-v1`) to confirm the rendered
standing is the snapshot's content. **Four of four
PASS**, against the lane's claimed 11 of 11 (the lane's
eleven stand as filed in `reload-drives/`; the critic
independently reproduced the four below, including
both priced instances, and found no leg in the filed
eleven whose form the reproduced four contradict).

- **T17 Matrix (the bound's first priced instance).**
  The critic set Tool room / Counts to Never; after
  reload the cell stands Never and the version record
  carries the change as its fourth row (Tool room ·
  Counts, 2 to Never, J. Okafor, Maintenance Control,
  2026-12-20). The snapshot read directly:
  `EAF-7011:matrix-eaf`, mosId EAF-7011, its history
  standing in order with the critic's change appended —
  the rendered standing is the snapshot's content.
- **T13 Scan (the bound's second priced instance).**
  The critic ran the ITM-00606 procedure whole
  (inspection acted, ITM-00755 consumed at 2 from
  LOC-016, final count 5, work completed); after
  reload, reopening the item renders the closed work
  WRK-T13-ITM-00606 whole. The snapshot read directly:
  `EAF-7011:scan-eaf` carries the closed entry whole —
  consumption (ITM-00755, LOC-016, quantity 2),
  finalCount 5, closed true.
- **T12 Tribunal (critic's choice).** ITM-00747
  counted 1 by Custodian; after reload the line stands
  "Counted 1, by Custodian". The envelope
  `EAF-7011:tribunal-CS-FIX-EAF-T12` stands in the
  store under the session's own key.
- **T15 Targets (critic's choice).** KIT-DCP-F83
  declared; after reload it stands in the target set
  and the declare strip stands one button shorter.
  The envelope `EAF-7011:targets-eaf` carries
  `declared: ["KIT-DCP-F83"]`.

The restore is not session state in disguise: each
drive's profile is fresh, the reload is a whole page
reload, and the reloaded face's standing matches the
snapshot the critic read out of IndexedDB in the same
profile, field for field in the legs above.

One instrument note, against the critic's own first
run, recorded in the lane's own form: the critic's
first scan drive failed two wait steps on a text the
face does not carry as body text ("Item code" stands
as an aria-label), while every substantive step in
that same run passed (the act completed, the closed
work stood before and after reload); the corrected
second run passes whole. No surface's restore failed
in any run, the critic's or the lane's.

## 3. The no-snapshot case is unchanged

Two fresh-profile drives with no act performed, on the
cured build: the Matrix opens on its fixture standings
(Tool room / Counts cell at 2 with its seeded standing;
the version record carries the three seeded rows and
no 2026-12-20 row), and the Scan surface opens on its
entry face with ITM-00606 standing unworked and no
closed work anywhere in the document. These are the
fixture standings the base rendered, in the wave-5
record's own measurements. In source the leg returns
null where no snapshot stands, so the fixture-initialized
state is the only state a snapshot-less open can render;
the cure adds no standing to an untouched surface.

## 4. The session guard holds, as it stands

The leg replaces a population's state only while
`states.current[pop] === initial.current[pop]` — the
identical object the port opened with. Every act in
the ports assigns a new state object (verified in the
matrix port's apply path, `states.current[population]
= result.state`, the form the ports share), so a
population an act has already moved in the session can
never be overwritten by a late restore, and a
population still at its initial object is the only one
a restore may replace. The guard also runs once per
mount (the started ref), however often the port
re-renders. Graded as it stands: the form is sound and
its premise (acts replace, never mutate, the state
object) holds in the port the critic read and in the
shared shape of the rest. The critic did not force the
race in a browser drive — a restore racing an act
inside the mount window is not deterministically
drivable — and records the grade as a source grade,
which is what the guard's form admits.

## 5. The bench limit — an honest record

The lane recorded ITM-00748's history-face leg as not
reachable for that item, not as passed, in both the
rebase record and the surface's evidence file, while
claiming only the leg it proved: the returned item's
absence from the Custody returns list after reload,
asserted on the reloaded face. The critic grades this
**an honest record, not an evasion**: the claim made
is exactly the claim proven; the unproven leg is named
in both places a reader would look; and the separate
history-leg drive attempt standing in the drive output
corroborates the record from the other side — it ran
the return, reloaded, proved the returns absence, and
its history assertion failed as "item standing history
not read", which is the limit the record states. The
item stands as a custody row and kit member, not a
bench entry, so no Item standing face opens for it;
the bound the cure prices (a persisted act's standing
rendered after reload) stands proven for the bench on
the returns face, which is the face the act itself
renders on.

## 6. Gates, re-run by the critic on the lane tree

- `npm run check` (tsc + eslint + offline-file build)
  exit 0; artifact `dist/tracker-app.html` 3,156,092
  bytes, the lane's figure.
- Scanner (`scripts/scan_eaf_constraints.py`):
  **1,206 checks, 0 errors** — the expected standing;
  CB-0 closed, unmoved.
- All fifteen harnesses ALL PASS, re-run by the
  critic: round-trip, workstate, db, intake, tribunal,
  events, audit, bench, targets, matrix, scan, loadout,
  guardrails, closeout, logic-form.
- **The no-harness-change claim verified**: the lane
  commit's diff against `6ade957` touches 22 files —
  the persistence contract, the eleven cores' and
  eleven ports' files, and the new
  `useSnapshotRestore.ts` — and no harness file
  (`tools/test-*.mjs`) stands in it. The harnesses pass
  unmodified because they exercise the cores at adapter
  level, as the record states; no assertion was
  weakened anywhere in the act, and the critic's re-run
  is on the unmodified files.

## 7. Promotion recommendation

The lane promotes as a single merge: `r6-restore-cure`
(`41fbb9d`) onto the promoted base `6ade957`, preserving
the lane commit's ancestry, no other branch in the
union. The critic formed no trial union — a single-lane
merge onto its own base carries no composition question
— and the verification the promotion act re-runs is the
gate set of section 6 on the merged tree, expected at
the lane's figures (scanner 1,206 checks, 0 errors; the
fifteen harnesses passing whole). **The standing
two-leg publication should close the promotion as it
closed wave 5's**: the GitHub fast-forward push of the
promoted main with its fresh-clone verification, and
the Drive release in the standing partitioned form
with its proof and retention, the release's identity
recorded in the rebase record.

On the promotion, the fresh-load restore bound stands
cured on the promoted base, and the step-6 port form
carries the load-on-mount leg as its standing shape for
the next surface. The one remaining priced follow-up
from the wave-5 verdicts, Lane A5's 1560x950 one-screen
blemish with its compact-the-head-block cure, is
untouched by this act and stands as it stood.
