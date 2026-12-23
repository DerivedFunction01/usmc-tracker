# Rebase Step 6, Wave 1 — Critic Verdicts (Lanes A and B)

Fresh-context grading of the step-6 first wave against the
readiness note in `rebase-record.md`, the contract backlog,
T25's theme record and its C-round history, on rendered and
executed evidence only. The critic built nothing in this
programme. Both lanes are graded on the critic's own runs:
builds, the scanner, and the harnesses re-run on each lane's
tree and on a trial union; live browser drives (headless
Chromium, fresh profiles, the standing EAF packs loaded
through `window.TrackerApp`) against Lane A's tree, Lane B's
tree, the base at `c10b475`, and the union artifact.

## Verdict summary

| Lane | Content | Verdict |
|---|---|---|
| A (`r6-lane-a` @ `20930d8`) | waveA persistence rewiring onto the pack/storage layer | PROMOTE |
| B (`r6-lane-b` @ `d87d5a9`) | T25 Transcription Intake re-landed on GC4's tree | PROMOTE |

No conviction in either lane. The wave's promoted base is
the union of both lanes (section 4). CB-0 stands open at
1 error on the union tree (section 5).

## 1. Lane A — behavior preservation, graded live

The lane's declared bound was that its React port hooks were
never driven live; this pass is the first live exercise of
the IndexedDB path, and it holds.

- **Rendered-face comparison against the base.** The critic
  drove the base build (`c10b475`) and Lane A's build
  through the same acts with the same packs. Whole-document
  text diffs: Triage differs in exactly one line
  ("staged in `eaf-wave-a-v1`" → "staged in pack records"),
  Custody in exactly one line ("Companion IDB
  `eaf-wave-a-v1`" → "Pack records via storage adapter"),
  Audit and Home identical (modulo the generation
  timestamp). The third relabeled view, the Readiness Ops
  horizon tab, was rendered on both builds: base reads
  "Companion IndexedDB `eaf-wave-a-v1` (IndexedDB) scoped
  strictly to eaf", Lane A reads "Pack records via storage
  adapter (IndexedDB) scoped strictly to eaf". The three
  write-destination labels are the only rendered
  difference, as declared.
- **Acts exercised live on Lane A, all landing.** A triage
  decision (Unverified on the queue head; the inbox then
  reads 1 triaged, and the Audit packet's Unlocated
  Overflow Tray reads "680 (1 triaged in inbox)"); a loaner
  checkout with issued-to filled (banner "Checked out
  ITM-00001 to Critic Pass", active loaners 1) and its
  return (active loaners 0); flag-broken from the custody
  flow (banner stands, the turnover diff reads Newly
  Flagged Broken 1, and the FSMAO packet's DAMAGED /
  Unserviceable & Broken Log carries ITM-00001); a turnover
  snapshot recorded (header count 0 → 1). The FSMAO audit
  packet reads whole, its standings computed from the same
  acts.
- **No write lands outside the adapter path, verified two
  ways.** The critic's own source scan: `waveAStore.ts` is
  deleted, no file imports it, and the string
  `eaf-wave-a-v1` survives only where it must, as the
  convicted name inside the persistence contract, the
  scanner, and the harness's conviction fixtures. Browser
  storage inspection after every act above:
  `indexedDB.databases()` lists `eaf-adapter-storage-v1`
  and `tracker-asset-cache` only; no `eaf-wave-a-v1`
  database is created at any point. (The same drive on the
  base creates `eaf-wave-a-v1`, as expected.) The adapter
  database's snapshots store holds the waveA envelope
  (mosId EAF, baseHash the loaded pack's hash).
- **Instruments re-run by the critic on the lane's tree.**
  Build exit 0; scanner 1,050 checks, 1 error
  (ARTIFACT-FETCH only; PERSIST-SIDESTORE 0, as the note
  states); round-trip harness ALL PASS on both populations
  including the new waveA leg (put/list/delete per kind,
  cross-pack scoping, records whole inside the adapter's
  exported snapshot, delta import/export round-trip);
  `test:workstate` PASS.
- **Bounded forms graded against the backlog's terms:
  as declared, nothing invented.** CB-SF2, CB-SF6, and
  CB-SF8 stand landed in their persistence halves only,
  which is the form the note claims and the form step 6's
  lane was priced to land. Triage decisions keep their
  filed shape with `operatorId` null; the backlog's
  satisfaction form for CB-SF2 (a served decision act
  with author, plus the requisition leg, proven by round
  trip) is not claimed and does not stand. Flag-broken is
  the only lifecycle act the waveA set carries, now a pack
  record; CB-SF6's remaining acts stand unlanded, as
  before. Custody kinds stand as checkout / return /
  flag_broken with `dueBackAtIso` written on checkout;
  transfers, loans, and subcustody as distinct kinds,
  directing authority, and the records-travel flag stand
  uninvented, so CB-SF8's satisfaction form does not
  stand either. The lane's claims and the backlog's terms
  agree; no bound is an evasion.
- **ARTIFACT-FETCH's restated satisfaction form: honest.**
  Verified independently: both `fetch(` occurrences in the
  finalized artifact sit inside sql.js's vendored
  Emscripten wasm-loading glue (the XHR/fetch loader
  branches), and `src/core/db.ts` imports `sql-wasm.wasm`
  and passes it as `wasmBinary` inline, so the fetch path
  is unreachable at runtime in this build. No build form
  in the tree strips library-internal loader branches;
  the named cure (a vendored or pinned sql.js replacement,
  or an upstream build without the fetch loader, re-scanned
  at 0 errors) is the real cure, priced separately and not
  forced. The restatement names the defect, its ground,
  and its cure without claiming a pass: an honest bound,
  not an evasion.

## 2. Lane B — theme fidelity, graded on first rendered evidence

The lane ran no rendered capture; the critic's captures are
the first rendered evidence for the re-landed surface, and
the traces' claims were verified against the rendered faces
and live acts, not taken from the trace files.

- **Home act as priced.** The surface opens period-first:
  the period record stands first (PER-EAF-T25, declared by
  Maintenance Control, class "Declared downtime period,
  paper trail", reserved block "Contingency serials
  900-999; this work center's range 940-959" on its face,
  the segregation rule stated on the face), then the
  artifact whole in the published count-sheet layout (form
  serial DT-947 in the reserved block; identifier as
  written beside register part, one row per line), then
  the confirmation queue. Nothing stands confirmed at
  load; every proposal stands Proposed or Disagreement
  stands. The CB-SF2 bound stands on the surface's face
  ("A decision act (order, transfer, accept) stands not
  served under CB-SF2"). The Motor Transport population
  renders the same form (PER-MT-T25, DT-952, namespace
  MOTOR-T-3521-3531, segregation stated).
- **Risk order, rendered.** The EAF queue renders in the
  recomputed risk order with the merge proposal at its
  head; the MT queue renders P-MT-4, P-MT-3, P-MT-2,
  P-MT-N1, P-MT-6, P-MT-5, P-MT-1, exactly the order the
  trace claims and not sheet order.
- **Weighted interactions exercised live (EAF).** The
  merge proposal P-EAF-9 offers no confirm act, only
  Reject verbatim; rejecting it stands its ground on the
  face naming both register rows (ITM-00838 as written
  MS9513-344 beside the register's MS29513-344, and
  ITM-00846 with 3595AS635-1, "stand as two register
  rows; landing both under 3595AS635-1 is refused"), in
  C12's accepted D2 form. The blank (P-EAF-5) confirmed
  as read lands as not-counted carrying no count; the
  illegible cell (P-EAF-7) lands as illegible carrying
  no value; the disagreement (P-EAF-4, readings 47 and
  41 standing whole on the queue face) dispositioned to
  its first reading lands counted 47. Every landed row
  carries the full provenance chain (counter Tool Room
  Custodian, artifact ART-FIX-EAF-T25, reading instrument
  Fixture reading R-FIX-EAF-T25, confirmer Maintenance
  QA). No landed row carries a zero.
- **The DT-5 close, in both its forms.** Worked close:
  reconciliation attested by Maintenance QA (not the
  period's counter, who cannot attest its own close)
  reads 3 landed, 2 confirmed, 1 dispositioned,
  1 rejected, 0 conflicted, unworked 7 named
  (P-EAF-1, 2, 3, 6, 8, N1, N2), landed nowhere.
  Unworked close (a separate fresh drive, nothing
  worked): 0 landed, unworked 11, every proposal named.
  Both match the priced close form.
- **Traces verified, instruments re-run.** The critic
  re-ran `test:intake` on the lane's tree: EAF 32/32,
  Motor Transport 27/27, write-path scan 1, ALL PASS,
  and the rendered faces above agree with the traces'
  claims (queue orders, close counts 8 landed EAF in the
  trace's full working vs the critic's partial working,
  grounding against the registers). Round-trip harness
  ALL PASS; build and check green. The scanner on Lane
  B's own tree reads 1,065 checks, 4 errors: the three
  PERSIST-SIDESTORE convictions and ARTIFACT-FETCH, all
  inherited from `c10b475` (Lane B neither cures nor adds
  a conviction, as the note states); on the union tree
  the count is 1 (section 4).
- **Persistence verified independently.** The critic's
  own scan finds no side-store name, no `waveAStore`
  reference, and no `localStorage` write in the intake's
  files (`src/core/intake/`, `useIntake.ts`, the view);
  the only write path is `persistIntake` through
  `checkRecordWrite` and `saveThroughAdapter` under the
  period's own MOS namespace. In the browser drives,
  closing a period creates `eaf-adapter-storage-v1`;
  no `eaf-wave-a-v1` database appears on Lane B's tree
  during intake work (the waveA surfaces on this tree
  still create it, which is Lane A's cure to supply, and
  the union's standing is graded in section 4).
- **Divergences graded.** D1 and D2 stand in C12's
  accepted forms, carried and not re-decided: accepted.
  The DC-2 bound to counted landings stands stated in
  code and matches the rendered behavior: accepted as
  declared. The `baseHash: "intake-period:<period-id>"`
  opaque lineage tag is an envelope label, not an
  invented value: accepted. The fixture form stands as
  at round 12 (the registers serve no count-session
  rows in either population), declared on the artifact's
  face: accepted as declared, the same bound C12 graded.
  CB-SF5 untouched, as the theme record prices.

## 3. Divergences convicted

None, in either lane. Every divergence declared in the
readiness note was found as declared on rendered or
executed evidence; no undeclared divergence was found.

## 4. Promotion recommendation: the union of both lanes

The branches compose cleanly and the union is the wave's
promoted base. Form: two sequential merges onto `c10b475`
in the rebase working tree, Lane A (`20930d8`) first, then
Lane B (`d87d5a9`); the file sets are disjoint except at
the app shell level and both merges complete without
conflict. The critic formed this union in a scratch
worktree and verified it whole:

- Build exit 0; `npm run check` exit 0.
- Scanner: 1,062 checks, 1 error (ARTIFACT-FETCH only).
- Round-trip harness ALL PASS (both populations, waveA
  leg included); intake traces EAF 32/32, MT 27/27,
  write-path scan 1, ALL PASS; `test:workstate` PASS.
- Browser drives on the union artifact: the waveA
  surfaces act as in section 1 with `eaf-adapter-storage-v1`
  the only record database created, and the Intake surface
  stands in the nav beside them, rendering both
  populations as in section 2.

Neither lane's tree alone is the promoted base: Lane A's
tree lacks the intake surface, and Lane B's tree still
carries the three PERSIST-SIDESTORE convictions its base
inherited. Promotion requires only the two merges in the
order named; nothing else stands between the wave and its
promoted base. The scratch union worktree was removed
after verification; the merges themselves are the
coordinator's act, not performed here.

## 5. CB-0

CB-0 stands open: on the promoted union tree the scanner
reads 1 error, ARTIFACT-FETCH alone, with the
PERSIST-SIDESTORE leg cured and its satisfaction form now
turning on the sql.js glue cure named in section 1.
