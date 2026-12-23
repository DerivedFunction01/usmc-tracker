# T13 Scan-to-Run

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-2 (Scan-to-Run Procedure,
MaintainX). Reference behavior: the technician scans
the code physically attached to the gear; the scan
resolves to that asset and forks — view its details
and open work, or create a work order with asset and
location pre-filled; an unpaired code forces an
explicit attach-to-existing or create-new choice; the
procedure attached to the work is gated, its first
update flipping the work's status, required fields
blocking completion, parts consumed inline, and the
closed record entering the asset's history for the
next scan. The dossier's cited sources are MaintainX's
own help center and product documentation.

## Extraction: the behavior the source states

- **The object itself is the navigation.** No search,
  no typed control number: the code on the gear
  resolves to the asset, its open work, its procedures,
  and its bill of materials.
- **The unpaired code is a defended fork.** A code
  that resolves to nothing forces a choice — attach it
  to an existing asset or create a new one — made by
  the person holding the gear, at that moment.
- **Status is derived from acts, not set.** Opening
  the work and updating its first procedure step flips
  the status to in progress; nobody sets a status
  field.
- **The procedure gates completion.** Checkboxes,
  meter and number fields, pass/flag/fail checks,
  photo and signature fields; a location check-in step
  gates its sub-steps; a required field left empty
  makes completion impossible, not warned.
- **Consumption is inline.** Parts are consumed inside
  the procedure step that uses them, with source
  location and amount; time runs on a timer or is
  added by hand.

## What does not transfer, stated before any mapping

The tracker has no camera-scanning act in its static
form, and none is claimed: the scan's portable form is
the item's own code — its register key, etched control
number, or part number — keyed or wedge-scanned at the
gear, resolving to the item's record. A code the
register does not hold is the unpaired case. The
tracker's procedures stand in the schema's requirement
shapes (the event's bill, T10's ground); a per-item
work procedure at variant weight stands as a fixture
extract in those shapes over real register items, on
T10's fixture precedent, stated on the lane record.
Creating a new register record from the fork is not a
served act (the I/O register's IO-21: no act creates a
register item on either side); the fork's create-new
arm therefore lands as a found-item capture standing
as a proposal against the register, never as a minted
record, and the theme states that standing on the
fork's face. Decision acts stand under SF2, untouched.

## Mapping onto the tracker objects

| Scan-to-run behavior | Tracker object it maps onto |
|---|---|
| The code on the gear | The item's register key, etched control number, or part number, keyed or wedge-scanned |
| Scan resolution | The item's record: its standing, custody, place or plate as served |
| Open work on the asset | The item's open sessions, holds, and shortfall standing as served |
| Create work order | A work opening on the item in the requirement shapes, its item and place pre-filled from the scan |
| Unpaired-code fork | Attach the code to an existing item (the duplicate-control-number defense), or a found-item capture standing as a proposal |
| Gated procedure | The work's steps in order, required evidence blocking completion |
| Parts consumed inline | Session acts against the step that uses the part, with its place and quantity |
| Close into history | The item's record carrying the closed work, read at the next scan |

## The five commitments

**1. Organizing interaction model.** The scanned item
is the surface. A session opens onto nothing — no
home, no index — and the item's code opens the item:
its record, its open work, and the act of opening new
work on it, pre-identified. The surface exists per
item, at the gear, and nowhere else.

**2. Navigation behavior.** There is no navigation to
price: the code determines the destination and
bypasses every index, deck, and queue. Within the
item, movement is the procedure's order. Return is to
the item's face. What is never more than one act away:
the item's open work, and the fork when the code does
not resolve.

**3. Density and rhythm.** One item whole: its record
and its work on one screen at field-readable size.
Rhythm is the gear's: arrive, scan, work, close; the
surface is opened and closed per item, never browsed.

**4. Feedback and state behavior.** Status is derived
from acts inside the record: work stands not started
until its first step is updated, in progress from
that act, and cannot stand complete while a required
field stands empty — the refusal names the field. A
scan that resolves states the item's standing whole; a
scan that does not resolve states the fork, and
nothing else can be done until the fork is taken. An
item whose standing the register does not state
renders that standing as not stated, never as clear.

**5. The work loop optimized.** The Maintainer's
at-the-gear loop, first: arrive at the gear, scan,
and stand in the item's work with its identity
already certain — no transcription, no search, no
wrong-item risk carried from a list. Second, the
Custodian's identity defense: the unpaired-code fork
is the duplicate-control-number moment, decided by
the person holding the gear. Claimed metrics: from
code to the item's open work in 1 act; a work
procedure completed end to end with its required
evidence standing, or its refusal naming the missing
field; zero acts of search or index navigation in
the loop.

## What it deliberately makes worse

Everything not at the gear. The surface has no
overview, no queue, no register-wide read: a persona
planning work across items is on the wrong surface by
design, and bulk lines with no code get nothing — the
loop's entry point is a labelled item or it is no
entry point. Free-form recording is sacrificed: a
gated procedure refuses completion when the maintainer
wants to record something the template did not
anticipate, and that refusal is the price of "done"
meaning the evidence exists. The theme also depends
on codes surviving the environment; a damaged or
swapped code breaks the entry point, and the surface
says so rather than offering a search detour as its
own act.

## Build scope for one iteration

Round 12 stages this theme's first build as a
lightweight variant under the amended lane form: the
home act (a code resolving to its item whole, with
its open work standing) and three weighted
interactions (the unpaired-code fork in both arms;
a gated procedure worked to completion or to its
named refusal, with a part consumed inline; the
closed work read back at the item's next opening),
on served register data with the procedure leg in a
fixture extract in the schema's requirement shapes,
captures and traces on both populations. The lane
builds its own chrome off the ports layer. Its
finalist build scope, reached only under loop plan
section 7: the complete scan-to-run surface set on
the real register, both full populations, the pack
round trip.

## Priced checks (critic-verifiable)

1. Resolution: a held code (register key, etched
   number, part number) opens its item whole in 1
   act, with no search or index surface visited.
2. The fork: an unheld code offers exactly the two
   arms — attach to an existing item, or a found-item
   capture standing as a proposal; no register record
   is minted by either arm, and the attach arm names
   the duplicate it defends against.
3. Derived status: work stands not started before its
   first step act and in progress after it, with no
   status control anywhere on the build.
4. The gate: completion with a required field empty
   is refused, the refusal naming the field; with the
   field standing, the same work completes.
5. Inline consumption: a part consumed inside a step
   stands on the item's record with its place and
   quantity after close, read at the next opening.
6. No detour chrome: no home, index, queue, or search
   surface stands on the build; a document-wide scan
   finds none.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-2 (pre-test passed there against T1 to T9, four
axes against its nearest). The loop it serves first —
arrive at a named item and open its work with identity
certain — is served by no admitted theme: T4 serves
identifying an unnamed part, T10 serves an event's
bill, and neither opens work from the item's own code.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the scanned item, against
  the hold board home and its doors); navigation
  differs (none — the code is the destination, against
  movement between named surfaces); feedback differs
  (status derived from acts, against served standings
  re-rendered); work loop differs (scan, work, close
  into history, against the doors' loops). Four axes.
  Pass.
- **Against T1 Dispatch Desk:** model differs (the
  item, against the work queue); navigation differs
  (no queue exists here); work loop differs (work
  opened at the item, against work assigned from the
  desk). Three axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  item at the gear, against the counter and the
  place); navigation differs (the counter's walk is
  location-ordered; here there is no walk); work loop
  differs (the counter transacts custody; this opens
  and works a procedure). Three axes. Pass.
- **Against T3 Ledger** (rejected): model differs
  (the item's work, against the entry stream);
  navigation differs (none, against chronological
  drill); work loop differs (working, against
  reading). Three axes. Pass.
- **Against T4 Field Card** (the nearest on the
  at-the-gear axis; the adjacency is recorded): model
  differs (T4 identifies an unnamed part to its plate
  — its loop starts from not knowing what the thing
  is; this loop starts from the item's own code and
  opens its work — knowing is the premise);
  navigation differs (no deck; the code bypasses the
  card set entirely); feedback differs (derived work
  status and the completion gate, against the card's
  layers and standings); work loop differs (scan,
  gated procedure, consume, close, against present
  and read). Four axes. Pass.
- **Against T5 Shadow Board:** model differs (the
  item, against one container's grid); navigation
  differs (none, against container movement); work
  loop differs (procedure work, against completeness
  reading). Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (the item as home, against no home);
  navigation differs (none, against formulation);
  work loop differs (working a procedure, against
  querying). Three axes. Pass.
- **Against T7 Console:** model differs (the item,
  against the role-scoped shell); navigation differs
  (the shell's destination model is exactly what this
  loop refuses); work loop differs (gear-side work,
  against operation through destinations). Three
  axes. Pass.
- **Against T8 Docket** (gated): model differs (the
  item's work, against the undecided matter); work
  loop differs (procedure work, against the decision
  sitting); navigation differs (none, against call
  order). Three axes. Pass.
- **Against T9 Common Picture:** model differs (the
  item, against the spatial picture); navigation
  differs (the world is entered by the item's code,
  not a map); work loop differs (procedure work,
  against orientation and locate). Three axes. Pass.
- **Against T10 Task Card** (the nearest on the
  procedure axis; the adjacency is recorded): model
  differs (the item and its work, against the event
  and its bill — T10's procedure order is an event's
  requirements across many items; this procedure
  belongs to one item's work, opened by its code);
  navigation differs (T10 opens onto an event set and
  advances within the event; here there is no set and
  no advance — the code lands on the item); feedback
  differs (derived status and the required-field gate,
  against requirement standings from three
  quantities); work loop differs (scan, procedure,
  consume, close into the item's history, against
  stage the bill, work, reconcile the event). Four
  axes. Pass.
- **Against T11 Audit Programme:** model, navigation,
  and work loop differ (an entry surface at one item,
  against the read-only programme set and its drill).
  Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T21 Sensed Clearance, which also uses the item's
  code: the dossier records the two as distinct
  centres, and the test agrees — T13's code resolves
  identity and opens work; T21's code registers
  completion of an act inside a procedure the system
  raised. Model differs (the item's work, against a
  raised procedure); navigation differs (code as
  destination, against system sequencing); work loop
  differs (open and work, against perform and clear).
  Three axes. Against every other same-pass admission
  the objects are disjoint and at least three axes
  differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T13,
standing in the staging pool. It stages at round 12
as lane L12.6. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-2, on the
MaintainX behavior the dossier documents. Not a
revival and not seeded from the local seed set; its
nearest admitted relatives are T4 (identify) and T10
(procedure), recorded as adjacencies, not ancestors.
