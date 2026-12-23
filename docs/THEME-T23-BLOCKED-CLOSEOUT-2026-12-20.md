# T23 Blocked Closeout

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-17 (Blocked Closeout with
Follow-On Spawn, ServiceTitan / ServiceNow field
service). Reference behavior: closeout is a distinct
act, not the last field of the job; the system
evaluates all closeout preconditions and, if any fail,
refuses closure while naming each blocker in place —
refusal is a list of owed acts, not an error; the
worker either clears the blockers and closes complete,
or closes incomplete — a reason is mandatory, and the
incomplete remainder converts on the spot into a
follow-on task, a clone in draft, so incompleteness is
never a status, it is a new owned job; the closed task
passes to a reviewer, who accepts it or sends it back
with the missing information named, reopening the same
task for the same worker; the parent has no close
button of its own — it closes automatically when, and
only when, every child is closed. The dossier's cited
sources are the vendors' own field-service
documentation.

## Extraction: the behavior the source states

- **Refusal is enumerated, not generic.** A blocked
  closeout names each owed act on its own line; the
  worker learns what is missing, not merely that
  something is.
- **Incompletion converts, never evaporates.** The
  incomplete close is a legitimate exit with a
  mandatory reason, and its price is automatic: the
  remainder stands as a new owned job from the same
  act.
- **Review is a loop, not a gate.** Send-back reopens
  the same task for the same worker with the missing
  information named; acceptance is the reviewer's act,
  not the worker's claim.
- **Parent state is computed.** "All closed" at the
  parent is a fact about children, never a claim an
  operator makes.

## What does not transfer, stated before any mapping

The follow-on and the send-back are work objects in
the surface's own record form at variant weight (a
session or task reopened and re-owned), on the
standing surface-carried precedent; the theme claims
no served act the layer does not carry. The reviewer
step is a verification standing, not a decision act:
accepting a closeout certifies the record's
completeness, it does not order, transfer, or accept
a shortage, and SF2 stands untouched. Where a
closeout's blockers include a standing the register
cannot state (an SF5 unscoped line inside a session,
an SF2-gated disposition), the blocker names the
standing finding as its ground — the closeout does
not design around the wall, it lists it.

## Mapping onto the tracker objects

| Closeout behavior | Tracker object it maps onto |
|---|---|
| Closeout preconditions | The closing surface's owed acts: lines without basis, shortages without disposition standing, unresolved duplicate identities, unclosed child sessions |
| Named blockers | Each blocker standing on the close face with the act that would clear it |
| Close complete | The close act, available only when no blocker stands |
| Close incomplete | The close taken with a mandatory reason; the remainder converting in the same act |
| Follow-on task | The remainder standing as a new owned session or task, cloned from the parent with the reason attached |
| Reviewer send-back | The verifier's return of the closeout, the missing information named, the same record reopened for the same recorder |
| Parent auto-close | A container, event, or period standing closed only when every child closeout stands accepted |

## The five commitments

**1. Organizing interaction model.** The closeout is
the surface. A session opens onto work as it is
worked elsewhere; this theme's surface exists at the
moment of finishing — the close face, with its
preconditions evaluated and its blockers standing —
and the model's claim is that hand-off, not work, is
where completeness is enforced.

**2. Navigation behavior.** The close face is reached
from any standing of the work it closes in one act;
a blocker opens the act that would clear it in
place, and return is to the close face with the
blocker re-evaluated. The follow-on, once spawned,
stands in its owner's ordinary surfaces; the close
face names it. What is never more than one act away:
the blocker list, and the review standing.

**3. Density and rhythm.** The close face carries the
blockers whole — few by design, each with its
clearing act — above the work's own summary standing.
Rhythm is terminal: one evaluation per close
attempt, priced at the hand-off, never during the
work.

**4. Feedback and state behavior.** Refusal is an
enumerated list, each blocker with its ground and
its clearing act, re-evaluated at every close
attempt — a blocker cleared elsewhere leaves the
list in the same act. The incomplete close stands as
its own state with its reason and its follow-on
named; it never renders as closed. A sent-back
closeout reopens with the reviewer's named missing
information standing on its face. Parent standing is
computed from children at every read, never stored
as a claim.

**5. The work loop optimized.** The Custodian-to-
Supervisor hand-off loop, first: a shift's issue and
return work, a receipt, or a count session cannot
close while custody lines lack a basis, a shortage
lacks a disposition standing, or a duplicate identity
stands unresolved — and where it legitimately cannot
complete, it closes incomplete and spawns its
remainder as owned work instead of leaving a
half-finished record. Second, the Supervisor's
review loop: accept, or send back with the missing
information named. Claimed metrics: every close
attempt answered with the full blocker list or the
close; every incomplete close standing with a reason
and a follow-on in the same act; zero parent records
standing closed over an open child.

## What it deliberately makes worse

There is no quick close: every hand-off pays the full
precondition evaluation, legitimate urgencies are
blocked by trivial missing forms, and incomplete
closures proliferate follow-on items that someone
must triage — the theme trades a clean list for a
true one. The reviewer step also adds a second
person's latency to every close, and a send-back
loop can cycle. Work in progress gets no help from
this surface at all: it exists only at the end.

## Build scope for one iteration

This theme stands in the staging pool at this pass;
its first build stages in a later round: the home act
(a priced session's close face with its blockers
standing enumerated) and three weighted interactions
(a blocker cleared from the close face and the list
re-stating; an incomplete close taken with its
reason, its follow-on standing spawned in the same
act; a reviewer send-back reopening the closeout
with the missing information named, and the parent
standing computed from its children), on served
session and custody data through the ports layer.
Its finalist build scope, reached only under loop
plan section 7: the complete closeout surface set on
the real register, both full populations, the pack
round trip.

## Priced checks (critic-verifiable)

1. Enumerated refusal: a priced close attempt with
   blockers standing is refused with every blocker
   named and its clearing act offered; no generic
   failure state exists on the build.
2. Complete close: with all blockers cleared, the
   same close act completes; the close posts the
   work's record as the served close acts carry it.
3. Conversion: an incomplete close requires a reason
   (the act is unavailable without one) and spawns
   the follow-on in the same act, the remainder
   standing as owned work with the reason attached.
4. Send-back: a reviewer return reopens the same
   closeout for the same recorder with the missing
   information named on its face; no new record is
   created by the return.
5. Computed parent: a parent with an open child
   stands open at every read; closing the last child
   closes the parent in the same act, with no parent
   close act anywhere on the build.
6. Wall honesty: a blocker whose ground is a
   standing finding (SF2, SF5) names the finding on
   its face and offers no clearing act the layer
   does not serve.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-17 (pre-test passed there against T1 to T9, three
axes against its nearest). The loop it serves first —
the closeout as the enforced moment of completeness,
with conversion of incompletion into owned work — is
served by no admitted theme: T7 stages edits and
blocks on a stale base at save, T1 cycles a queue,
and neither evaluates a close, spawns from
incompletion, or computes a parent's standing.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the close face, against
  the hold board home and its doors); navigation
  differs (blocker-to-clearing-act movement, against
  movement between named surfaces); feedback differs
  (refusal as an enumerated blocker list evaluated
  at closeout, against served standings per
  surface); work loop differs (work, evaluate, close
  or convert, against the doors' loops). Four axes.
  Pass.
- **Against T1 Dispatch Desk:** model differs (the
  closeout, against the queue); feedback differs
  (blocker enumeration, against four-state unit
  state); work loop differs (T1's cycle is receiving
  and working units; this theme's cycle is finishing
  them, with incompletion spawning the next unit as
  a side-effect of failing to finish — neither T1
  nor any admitted theme creates work that way).
  Three axes. Pass.
- **Against T2 Crib Terminal:** model differs (the
  close face, against the counter — the counter's
  close posts the session's record as its last act;
  here the close is the whole surface, evaluated
  against preconditions the counter does not carry);
  work loop differs (closing as the work, against
  transacting); feedback differs (blocker lists,
  against line state). Three axes. Pass.
- **Against T3 Ledger** (rejected): model differs
  (the closeout, against the entry stream);
  navigation differs (blocker movement, against
  chronological drill); work loop differs (finishing
  work, against reading its lineage). Three axes.
  Pass.
- **Against T4 Field Card:** model, navigation, and
  work loop differ (the close face, against the
  singular and its layers). Three axes. Pass.
- **Against T5 Shadow Board:** model differs (the
  closeout, against one container's grid); feedback
  differs (blockers over a session's completeness,
  against presence and absence); work loop differs
  (closing work, against reading completeness).
  Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the close face, against no
  home); navigation differs (blocker movement,
  against formulation); work loop differs (closing,
  against querying). Three axes. Pass.
- **Against T7 Console** (the nearest; the adjacency
  is recorded): model differs (the terminal closeout
  act with its two exits, against the edit-staging
  sheet); feedback differs (T7's block is one
  condition — a base that moved — evaluated at save;
  this theme's refusal is the full precondition set
  evaluated at closeout, each blocker named with
  its clearing act); interaction differs (closure
  spawns new work objects and parent state derives
  automatically; T7 creates nothing by failing to
  save); work loop differs (work, close, review,
  against open, stage, commit). Four axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  closeout over work performed, against a docket of
  undecided matters); work loop differs (the
  closeout's reviewer accepts or returns a record's
  completeness; the docket decides a matter's
  disposition — different acts over different
  objects); feedback differs (blockers, against
  dispositions). Three axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the close face, against the
  spatial picture). Three axes. Pass.
- **Against T10 Task Card:** model differs (the
  closeout across work objects, against one event
  and its bill — T10's reconciliation close form is
  one event's close, read as counts by standing;
  this theme's close face evaluates preconditions
  over any closing work and converts incompletion);
  feedback differs (blocker enumeration and the
  follow-on's spawn, against requirement standings);
  work loop differs (T10 works the event and then
  reconciles it; this theme's work begins where
  working ends). Three axes. Pass.
- **Against T11 Audit Programme:** model differs (a
  committing closeout surface, against the read-only
  programme set); feedback differs (blockers and
  review standings over work, against provenance
  standings over records); work loop differs
  (closing and converting, against auditing and
  handing off). Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T14 Action Fork (both spawn work objects; the test
  stands in T14's record — observation-spawned
  obligations against closeout-spawned remainders,
  three axes). Against T21 Sensed Clearance (both
  touch deferral): model differs (a deferred item in
  T21 is carried by the system to a later procedure
  inside one working list; this theme's follow-on is
  a new owned job spawned at a terminal act, with a
  mandatory reason and a reviewer); work loop
  differs (clearing, against closing). Three axes.
  Against every other same-pass admission the
  objects are disjoint and at least three axes
  differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T23,
standing in the staging pool. It does not stage a
round 12 lane; its pool standing is recorded in round
12's staging record. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-17, on the
field-service closeout behavior the dossier
documents. Its nearest admitted relative is T7
(stale-base blocking at save), recorded as its
adjacency: T7 guards edits, this theme guards
endings. Not a revival.
