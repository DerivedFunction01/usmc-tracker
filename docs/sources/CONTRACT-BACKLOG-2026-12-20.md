# Contract Backlog — Standing Findings Re-Issued Against GC4's Layer

Rebase plan step 5 (`head-to-head-gc4-vs-fold.md`, axis 6).
The standing findings SF2 and SF5 to SF11 stand re-issued as
contracts against the base this side now builds on: GC4
checkpoint-002 (v2.5.1), whose storage and served layer is the
`StorageAdapter` of `docs/governance/ADAPTER-BOUNDARY.md` (offline-file
form: IndexedDB plus user-selected snapshot files), the staging
diff contract as its sync seam, and the waveA store
(`src/core/waveA/`) carrying triage, custody, and turnover as
browser-local records outside the records pack. Each contract
below keeps its finding's disposition form: the act or record
required, the population evidence that prices it, what
satisfies it, what stands until it is satisfied, and its
enforcement. SF1, SF3, and SF4 are not re-issued: SF1 and SF3
convicted this side's retired base and retire with it (plan
step 9); SF4's R6 placement obligation is a brief line for the
step 6 lane briefs, not a contract against the layer.

## Findings first

**The backlog's enforcing scanner does not exist in the base.**
GC4's own boundary contract names it: every finalized
offline-file build must pass `scripts/scan_eaf_constraints.py`
with 0 errors before promotion (ADAPTER-BOUNDARY rule 3;
REPO-LAYOUT names it under `scripts/`). The published tree's
`scripts/` holds six GC4 v1.1 scripts and not the scanner; the
one gates script present hardcodes a foreign working directory
and targets v1.1 (rebase-record, Act 2, leg b). Every contract
below whose enforcement names a scanner check is therefore
enforced by an instrument that must itself land first; that
absence stands as the backlog's first item (CB-0), ahead of
the findings it enforces.

**The two R18 walls stand, restated.** R18 still fails on the
decide cell: GC4's layer carries no served decision act and no
requisition leg (CB-SF2). The staged-work claim still fails
for items no count-session scope names: GC4's session scopes
are the fork's inherited kit and location scopes (CB-SF5).
The remaining contracts widen the wall set beside R18's cells
exactly as the findings filed them: the record cell carries
CB-SF6, CB-SF7, and CB-SF10; the hand-off cell carries CB-SF8;
every surface's read of a split kit carries CB-SF9; the
audit's per-programme read carries CB-SF11.

**Nothing in this backlog was built on either side.** The
re-issue loses no working act: GC4 carries three of the
findings' acts as browser-local forms (triage decisions,
flag-broken, the loaner log), and the audit priced each as
real but bound to the local store, portable only by
re-landing served. Under step 4's persistence contract a
record written to the waveA store beside the records pack is
a contract violation, so those forms are demand evidence and
vocabulary, never satisfaction.

## CB-0: The named scanner is absent from the published tree

- **Status: CLOSED** (step 6, wave 2 promotion,
  2026-12-20). The satisfaction form below stands met on
  the promoted tree: the scanner present at
  `scripts/scan_eaf_constraints.py`, run against the
  current tree (promoted base `fef3ca2`), 0 errors on
  1,074 checks on the finalized offline build, recorded
  in `rebase-record.md` (Step 6, wave 2 promotion).
- **Required:** `scripts/scan_eaf_constraints.py`, the scanner
  ADAPTER-BOUNDARY rule 3 and REPO-LAYOUT name, present in the
  tree and runnable against the current tree. It is the
  instrument GC4's own release gate cites and the instrument
  step 4's persistence contract is scanner-enforced through.
- **Evidence:** rebase-record Act 2 leg (b), measured on the
  imported checkpoint-002 tree: the scanner is not among the
  six scripts published; `run_static_gates_gc4_v1_1.py`
  hardcodes a foreign working directory
  (`/working_dir/c_4154a1393e036242/work_gc4_v1_1`) and targets
  v1.1, so no named gate in the tree runs against this tree.
- **Satisfies it:** the scanner present in the tree at its
  named path, run against the current tree, its verdict
  recorded in the rebase record: 0 errors on a finalized
  offline-file build, in ADAPTER-BOUNDARY rule 3's own form.
- **Stands until satisfied:** every scanner-named enforcement
  below stands as a named gap, and no promotion gate on the
  new base cites a scanner pass. The round-trip harness legs
  (step 4) are independent of the scanner and bind on their
  own.
- **Enforcement:** this item is the instrument; its own proof
  is the recorded run and verdict above.
- **Lands at:** plan step 4, with the persistence contract it
  enforces.

## CB-SF2: The decision act and the requisition leg (R18 wall)

- **Contract requires:** a decision act (order / transfer /
  accept, with author) and a requisition state-change act,
  written through the `StorageAdapter` into the records pack,
  so a decision is a record that leaves the browser it was
  made in. Standing members, as filed: a register create/edit
  act set (item, brand, kit, location; IO-21, IO-22), today
  served by neither side; and the decision record's priced
  shape, the unlocated-item triage vocabulary (assigned with
  suggested sibling bay, unverified, damaged, duplicate,
  deferred, plus note), adopted in served form, never on a
  side store.
- **Population evidence:** both starter populations serve
  zero requisitions, so every requisition-priced check is
  unexercisable on served data on either base; GC4's triage
  act stands in the waveA store (`triage_decisions`), outside
  the records pack, and does not round-trip in a pack export
  (audit axis 2: GC4 carries 0 served acts). The Section
  Chief's decide test cannot score native until this lands.
- **Satisfies it:** the acts standing served on GC4's layer,
  proven by the round-trip harness (step 4): a decision and a
  requisition state change performed on fixture data, the
  pack exported, cold-rebuilt, and both records present with
  author, on both populations once step 3 re-grounds them.
- **Stands until satisfied:** a decision on this base can be
  read and evidenced but, except as a count dispatch, not
  recorded; GC4's triage form stands as a local form only, and
  no surface presents it as a served decision.
- **Enforcement:** the harness round-trip leg above, plus a
  scanner check that the decision and requisition writes pass
  through the `StorageAdapter` into the pack and that no
  waveA store write carries them (CB-0 until the scanner
  stands).
- **Lands at:** plan step 6, as the served forms supersede
  GC4's local triage form; its persistence half is step 4's
  contract.

## CB-SF5: The single-item count-session scope (R18 wall)

- **Contract requires:** a per-item count-session scope in
  GC4's session layer, beside the inherited kit and location
  scopes, so an item standing in no kit and holding no
  location can be dealt a count.
- **Population evidence:** 3 of the 50 EAF shortfall items
  stand in no kit and hold no location; their cards state on
  their faces that no session scope names them. GC4's scopes
  are the fork's inherited set, so the wall stands on the new
  base unchanged. The Motor Transport population is absent
  from the base until step 3 re-grounds it; the contract is
  priced on the EAF population and re-proven on MT when the
  real 80-row pack lands.
- **Satisfies it:** a count session opened on a single named
  item through the served layer, proven by the round-trip
  harness: session opened, entry recorded, pack exported and
  cold-rebuilt with the session and its entry present.
- **Stands until satisfied:** an unscoped item's card stating
  that standing is the floor-correct surface form; no surface
  deals such an item a count by another scope's name.
- **Enforcement:** the harness round-trip leg above, plus a
  scanner check that the session scope set served by the
  layer includes the per-item scope (CB-0 until the scanner
  stands).
- **Lands at:** plan step 6, with the count surfaces' re-land;
  the scope itself is an act-layer landing under step 4's
  persistence contract.

## CB-SF6: The lifecycle acts

- **Contract requires:** one act per lifecycle table, with
  author and date, written through the `StorageAdapter` into
  the records pack: turn-ins, cannibalizations, installations
  and consumption at maintenance-event close-out, surveys and
  dispositions, calibration absence open and close. Named
  members, as filed: a broken-item report at the gear, at the
  moment found, outside a count session or a custody return
  (IO-15); and a served home for FOD walk-down collections
  and their 90-day trending (IO-16), which no table and no
  derivation on either base carries.
- **Population evidence:** on this side the tables imported
  empty with no act in the app, the API, or the CLI, so the
  register's terminal and in-process states were derivable
  but never writable. On GC4's base the standing is the same
  in served form: the flag-broken act stands in the waveA
  store only (audit class ii), and no lifecycle act writes
  the pack.
- **Satisfies it:** each act standing served, proven per act
  by the round-trip harness: the act performed on fixture
  data, the pack exported, cold-rebuilt, the record present
  with author and date.
- **Stands until satisfied:** a surface stating a lifecycle
  standing it cannot write is the floor-correct form; GC4's
  local flag-broken form stands as a local form only.
- **Enforcement:** the harness round-trip legs above, plus a
  scanner check that lifecycle writes pass through the
  `StorageAdapter` and that the waveA store carries no
  lifecycle record (CB-0 until the scanner stands).
- **Lands at:** plan step 6, act by act as the record
  surfaces re-land.

## CB-SF7: The resolution acts

- **Contract requires:** a resolution act per queue,
  recording the settlement and settled-by, written through
  the `StorageAdapter` into the records pack: one for the
  nomenclature queue, one for the location queue.
- **Population evidence:** 233 nomenclature rows and 680
  location rows, 913 rows standing as the register's single
  largest queue of unwritable knowledge; on this side they
  closed only by source-CSV correction and full re-import,
  or on the gated side. GC4's layer serves the queues
  read-only in the same form; the counts carry from the
  register and are re-based to the re-grounded packs at
  step 3.
- **Satisfies it:** both acts standing served, proven by the
  round-trip harness: a row settled in each queue, the pack
  exported, cold-rebuilt, both settlements present with
  settled-by.
- **Stands until satisfied:** the queues' read-only standing
  is stated on their surfaces, not worked around in a port or
  a local store.
- **Enforcement:** the harness round-trip leg above, plus a
  scanner check that queue settlements write through the
  `StorageAdapter` into the pack (CB-0 until the scanner
  stands).
- **Lands at:** plan step 6, with the register surface's
  re-land.

## CB-SF8: Custody kinds and expected return

- **Contract requires:** the custody kinds as acts, written
  through the `StorageAdapter` into the records pack:
  transfers, loans, and subcustody beside the inherited
  issue-to-person and return, each with directing authority,
  a records-travel flag, and expected return as a written
  field. The elections transfer form (what, who, witness,
  when, where, condition) is the record shape.
- **Population evidence:** on this side the kinds stood as an
  unacted schema table with no directing authority, no
  records-travel flag, and no expected return as a written
  field. On GC4's base the demand evidence stands as filed:
  its local loaner log (due-back in hours, return-by-event)
  lives in the waveA store and does not round-trip (audit
  class ii).
- **Satisfies it:** the kinds standing served, proven by the
  round-trip harness: a loan and a transfer performed on
  fixture data with expected return written, the pack
  exported, cold-rebuilt, both records present whole.
- **Stands until satisfied:** custody on this base reads
  issue and return only; GC4's loaner log stands as a local
  form only. A parallel local custody log beside the served
  record is refused as a form, on the finding's own ground:
  two custody truths can diverge, and neither round-trips as
  one record.
- **Enforcement:** the harness round-trip leg above, plus a
  scanner check that custody writes of every kind pass
  through the `StorageAdapter` and that the waveA store
  carries no custody record (CB-0 until the scanner stands).
- **Lands at:** plan step 6, as the served custody forms
  supersede GC4's local loaner log; its persistence half is
  step 4's contract.

## CB-SF9: The kit-split derivation

- **Contract requires:** a served kit-split derivation in
  GC4's derivation set (kit standing, children, each child's
  custody), computed over pack data, that every surface
  consuming kit standing consumes.
- **Population evidence:** on this side no served derivation
  computed it, so a surface showing the kit whole while part
  of it was elsewhere stated a false completeness, and every
  consuming surface inherited the statement. GC4's derivation
  set carries no kit-split derivation either; the audit
  measured no served derivation behind GC4's computed
  standings (axis 5, class iii).
- **Satisfies it:** the derivation standing served, proven
  by the harness's derivation leg: a fixture kit with a
  component out for calibration reads split, its children
  listed with their own custody, computed from the pack on
  both populations.
- **Stands until satisfied:** no surface states a kit whole
  on its own reading.
- **Enforcement:** the harness derivation leg above, plus a
  scanner check that kit standing on every surface comes
  from the served derivation, not a surface-local computation
  (CB-0 until the scanner stands).
- **Lands at:** plan step 6, before the first surface that
  states kit standing re-lands.

## CB-SF10: The location movement record

- **Contract requires:** a location movement act writing an
  append-only record over the finite location tree, with
  author and date and a normal location per item, written
  through the `StorageAdapter` into the records pack.
- **Population evidence:** on this side location assignment
  happened at import, where the tree is built, so where an
  item was, when, and on whose act was unanswerable and the
  spatial surfaces rested on overwrite. GC4's base carries
  the deeper spatial pack (143 public-source proxy files,
  audit axis 3) on the same footing: location as a field, no
  movement record in its layer.
- **Satisfies it:** the act standing served, proven by the
  round-trip harness: a move performed on fixture data, the
  pack exported, cold-rebuilt, the append-only record present
  with author and date, and the item's prior locations
  readable from the record.
- **Stands until satisfied:** a surface states an item's
  location as its current standing only, never as a history.
- **Enforcement:** the harness round-trip leg above, plus a
  scanner check that location writes append through the
  `StorageAdapter` and never overwrite a prior record (CB-0
  until the scanner stands).
- **Lands at:** plan step 6, with the spatial surfaces'
  re-land.

## CB-SF11: The programme-to-record linkage

- **Contract requires:** a served programme-to-record
  linkage on the item rows or in the records pack, with its
  membership rule stated in the derivation, so a
  per-programme exposure partition and member-level
  standings for the Figure 10.31-2 audited programmes are
  computable from served fields.
- **Population evidence:** the register serves programme
  entities and 1,727 item rows with no served field linking
  them; L11.2 met the wall at its theme's first priced
  commitment and invented no count around it. GC4's pack
  carries the same register lineage and no linkage field;
  the wall stands on the new base unchanged.
- **Satisfies it:** the linkage standing served, proven by
  the harness's pack-census leg: the per-programme exposure
  partition computed from served fields for the Figure
  10.31-2 programmes, each programme's records carrying
  their provenance standings, on the re-grounded pack.
- **Stands until satisfied:** T11's commitment 1 stands in
  its amended form (the register exposure whole on the audit
  programme, PROG-AUDIT-1031; the remaining programmes on
  their own rows' provenance; the Figure 10.31-2 programmes
  as named members without individual counts), and the
  audit's per-programme read stands at register weight, not
  programme weight.
- **Enforcement:** the harness pack-census leg above; no
  scanner check carries this contract.
- **Lands at:** plan step 6, with T11 Audit Programme's
  re-land.

## Mapping: finding to contract to instrument to landing step

| Finding | Contract | Enforcing instrument | Lands at |
|---|---|---|---|
| Gate finding (rebase-record Act 2, leg b) | CB-0: the named scanner stands in the tree | Its own recorded run: 0 errors on the current tree | Step 4 |
| SF2 (R18 wall) | CB-SF2: decision act and requisition leg, served | Round-trip harness leg; scanner write-path check (CB-0) | Step 6 (persistence half: step 4) |
| SF5 (R18 wall) | CB-SF5: per-item count-session scope | Round-trip harness leg; scanner scope-set check (CB-0) | Step 6 |
| SF6 | CB-SF6: lifecycle acts, one per table | Round-trip harness legs; scanner write-path check (CB-0) | Step 6 |
| SF7 | CB-SF7: resolution act per queue | Round-trip harness leg; scanner write-path check (CB-0) | Step 6 |
| SF8 | CB-SF8: custody kinds with expected return written | Round-trip harness leg; scanner write-path check (CB-0) | Step 6 (persistence half: step 4) |
| SF9 | CB-SF9: served kit-split derivation | Harness derivation leg; scanner derivation-source check (CB-0) | Step 6 |
| SF10 | CB-SF10: append-only location movement record | Round-trip harness leg; scanner append check (CB-0) | Step 6 |
| SF11 | CB-SF11: programme-to-record linkage | Harness pack-census leg | Step 6 |

Step 4 owns the persistence contract, the harness, and CB-0's
scanner; step 6 owns every act and derivation landing, each
priced with the surface that consumes it. No contract in this
backlog lands at any other step.
