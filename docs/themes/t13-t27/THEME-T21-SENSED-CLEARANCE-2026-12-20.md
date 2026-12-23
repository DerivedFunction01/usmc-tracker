# T21 Sensed Clearance

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-13 (Sensed Clearance,
Boeing 777 electronic checklists and Airbus ECAM).
Reference behavior: a detected condition raises its
own procedure, in priority order — the crew does not
browse for it; the crew performs the act on the real
object; the system senses the new state and the item
clears itself, changing state without being ticked;
an item the system cannot sense stays visibly open,
marked differently, and must be manually ticked —
sensed and asserted states are never rendered the
same; an item not appropriate to this phase is not
deleted but deferred, automatically resurfacing at
the end of the applicable later procedure; when the
last item clears, a status summary generates itself —
what is lost, what remains — and the crew reviews
status, not the raw list. The dossier's cited sources
are the manufacturers' checklist instructions as
reprinted in an NTSB docket and the Airbus ECAM
handling cards.

## Extraction: the behavior the source states

- **The procedure is raised, not found.** Detection
  sequences the work; priority is the system's, not
  the operator's browsing.
- **Completion is sensed where it can be.** The act
  on the world clears its item; the operator never
  spends attention proving to the software what the
  software can see.
- **Sensed and asserted are different states forever.**
  An item closed by hand carries that basis in its
  state, in the record, permanently distinguishable.
- **Deferral is a first-class outcome.** A phase-
  inappropriate item leaves the current procedure and
  re-enters the applicable later one by the system's
  act, not by someone remembering it.
- **Status is generated, not authored.** The closing
  summary is computed from cleared and uncleared
  items.

## What does not transfer, stated before any mapping

True sensing needs integration the static build does
not have; the portable form (the dossier's flag) is
scan-as-sense: an item's code keyed or wedge-scanned
at the act is the sensed act, and a typed or counted
entry is the asserted act — the two never render the
same, which is the floor's basis discipline carried
as a feedback state. **The boundary condition stands
on this record as a priced constraint, from the
dossier:** a build of this theme whose completion is
manual ticking throughout is a T2/T4 reskin, and the
critic is instructed by this record to convict it
under S10 on that ground; the admission below rests
on sensed completion, system-raised sequencing, and
phase deferral standing together. The raising
conditions derive from served standings (shortfalls,
holds, bench state); the theme raises no procedure
from a condition the register does not state.

## Mapping onto the tracker objects

| Clearance behavior | Tracker object it maps onto |
|---|---|
| Detected condition | A served standing that prices a procedure: a shortfall, a hold, a benched item coming due |
| Raised procedure | The procedure for that condition, sequenced by the system in its own order |
| Sensed item | An item cleared by its code presented at the act (scan-as-sense) |
| Open-loop item | An item closed by assertion — a typed count or a visual check — rendered in its own state |
| Deferred item | An item the current phase cannot work, carried by the system to the applicable later procedure's end |
| Status summary | The generated close standing: cleared, asserted, deferred, still open — computed, not authored |

## The five commitments

**1. Organizing interaction model.** The raised
procedure is the surface. A session opens onto the
procedure the standing conditions have raised, items
in the system's order; there is no list of procedures
to choose from and no browsing. The model's claim:
under gloves-on workload, sequencing is the system's
work and the operator's work is the world.

**2. Navigation behavior.** None that the operator
performs: the procedure advances as items clear,
cleared items leave the face, deferred items leave
for their later procedure, and the status summary
arrives when the last item clears. The operator
never goes back — a cleared item's standing is read
in the summary, not by return.

**3. Density and rhythm.** The open items only, at
field-readable size; the face shrinks as work lands.
Rhythm is the procedure's tempo: act, clear, next —
no clerical step between the act and its record.

**4. Feedback and state behavior.** Three states,
rendered distinctly at every standing: sensed-cleared
(the code presented at the act), open-unsensed (not
yet acted, or acted in a way the system cannot
sense), and deferred (carried to its later phase,
named). An asserted closure stands in the
open-unsensed state's family with its basis marked —
it never wears the sensed state's form. The summary
at close is generated from these states and from
nothing else.

**5. The work loop optimized.** The Maintainer's
procedure loop under field conditions, first: work
the raised procedure at the gear, each act clearing
itself where it can be sensed, deferrals carried by
the system, and the close arriving as a generated
status. Second, the Supervisor's and Maintenance
Control's deferral loop: a shortage that cannot be
actioned now is deferred onto the applicable later
list by the system's act, not closed and not left as
free text. Claimed metrics: a raised procedure worked
end to end with zero manual ticks on its sensed
items; every deferred item standing on its later
procedure without a human carrying act; the close
status generated in the same act as the last
clearance.

## What it deliberately makes worse

Any item class that cannot be sensed accepts a
permanently second-class asserted tier — visual
counts never reach the strongest state, and the
record keeps the distinction forever, which is a
standing reminder some work is weaker-evidenced. The
operator also loses the list: there is no overview
to browse, no reordering, no working ahead; an
operator who knows better than the sequence pays for
the sequence anyway. And the raising logic becomes
load-bearing: a condition the system fails to detect
raises nothing, silently, where a browsable list
would at least have shown the item.

## Build scope for one iteration

This theme stands in the staging pool at this pass;
its first build stages in a later round: the home act
(one procedure raised whole from a priced served
standing, its items in the system's order) and three
weighted interactions (a sensed clearance — an item
cleared by its code presented at the act, the face
advancing; an asserted closure standing in its own
state beside sensed ones; a deferral carried to its
later procedure and standing there, with the
generated status at close), on served register data
through the ports layer. Its finalist build scope,
reached only under loop plan section 7: the complete
clearance surface set on the real register, both
full populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Raised, not found: the procedure stands open from
   its raising condition with no browsing act taken;
   no procedure index or list stands on the build.
2. Sensed clears itself: an item whose code is
   presented at its act clears with no tick act; the
   face advances in the same act.
3. Two states forever: sensed-cleared and asserted
   closures render distinctly at every standing,
   including in the close summary and after a
   population switch.
4. Deferral carries: a deferred item leaves the
   current procedure and stands at the end of its
   named later procedure; no human act carries it.
5. Generated status: the close summary's counts
   recompute from the items' states in the trace;
   no authored summary text stands.
6. The boundary condition: if the build's completion
   stands as manual ticking throughout, this record
   instructs the critic to convict under S10 as a
   T2/T4 reskin (see What does not transfer).

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-13 (pre-test passed there against T1 to T9, three
axes, with the boundary condition recorded). The loop
it serves first — a system-raised procedure whose
completion is sensed — is served by no admitted
theme: T2's walk and T4's card are operator-chosen
orders worked by manual entry throughout, and T10's
card is an event the operator selects.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the raised procedure,
  against the hold board home and its doors);
  navigation differs (system sequencing, no browsing,
  against movement between named surfaces); feedback
  differs (sensed, asserted, and deferred as three
  states, against served standings per surface); work
  loop differs (perform and clear, against the doors'
  loops). Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs (the
  raised procedure, against the work queue);
  navigation differs (no queue advance by choice —
  the system sequences); feedback differs (clearance
  states, against four-state unit state). Three
  axes. Pass.
- **Against T2 Crib Terminal** (the nearest, with
  T4; the test is run strictly, as the dossier
  prices): interaction model differs (completion is
  detected from the world — the code presented at
  the act — not entered per line; the counter's every
  standing is an entry); navigation differs (no walk,
  no counter order: the condition raises the
  procedure and the system sequences it, and
  phase-inappropriate items are removed and
  re-inserted later by the system, where T2's tray
  and walk are the operator's to work in his order);
  feedback differs (three clearance states, against
  the counter's line state and variance); the work
  loop is the one shared axis (a list worked to
  completion), which the test permits. Three axes.
  Pass, on the boundary condition stated in this
  record.
- **Against T3 Ledger** (rejected): model differs
  (the raised procedure, against the entry stream);
  navigation differs (system sequencing, against
  chronological drill); work loop differs (clearing
  a procedure, against reading lineage). Three axes.
  Pass.
- **Against T4 Field Card** (the nearest, with T2;
  run strictly): model differs (a procedure raised by
  a detected condition, against the singular standing
  as home); navigation differs (no deck, no card
  advance — the face advances as items clear, and
  the operator cannot go back); feedback differs
  (clearance states including deferral, against the
  card's layers and standings); work loop differs
  (perform and clear under system sequencing,
  against present and read at the operator's pace).
  Four axes. Pass, on the same boundary condition.
- **Against T5 Shadow Board:** model differs (the
  raised procedure, against one container's grid);
  feedback differs (clearance states, against
  presence and absence); work loop differs (clearing
  items by acting on the world, against reading
  completeness). Three axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the raised procedure,
  against no home); navigation differs (system
  sequencing, against formulation); work loop
  differs (clearing, against querying). Three axes.
  Pass.
- **Against T7 Console:** model differs (the raised
  procedure, against the role-scoped shell);
  navigation differs (the shell's destinations are
  chosen; here nothing is chosen); feedback differs
  (clearance states, against staged-set state).
  Three axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  procedure, against a docket of matters); navigation
  differs (system sequencing, against call order);
  work loop differs (clearing, against deciding).
  Three axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the raised procedure, against
  the spatial picture). Three axes. Pass.
- **Against T10 Task Card** (adjacent on the
  procedure axis; recorded): model differs (T10's
  card is an event the operator selects from a set,
  its bill fixed by the procedure; this theme's
  procedure is raised by a detected condition and
  its items clear by sensed acts — the event is
  chosen, the clearance procedure is not);
  navigation differs (procedure-order advance by the
  operator's acts within the event, against system
  sequencing with no return); feedback differs
  (requirement standings from three quantities,
  against sensed, asserted, and deferred states);
  work loop differs in its close (reconciliation
  authored at a close form, against a status
  generated at the last clearance). Four axes. Pass.
- **Against T11 Audit Programme:** model, navigation,
  and work loop differ (a raised working procedure,
  against the read-only programme set and its drill).
  Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T13 Scan-to-Run (the dossier's recorded adjacency;
  the test stands in T13's record — identity
  resolution against completion sensing, three axes).
  Against T24 Logic Form (both structure a working
  list): model differs (T24's path is generated by
  the operator's answers to an authored form; this
  procedure is raised by a detected condition and
  sequenced by standing, not by answers); feedback
  differs (clearance states, against constraint
  refusal and submission validation); work loop
  differs (clearing, against enumerating). Three
  axes. Against every other same-pass admission the
  objects are disjoint and at least three axes
  differ from each. Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T21,
standing in the staging pool, **with the boundary
condition standing as a priced constraint in this
record** (check 6). It does not stage a round 12
lane; its pool standing is recorded in round 12's
staging record. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-13, on the
electronic-checklist behavior the dossier documents,
in its portable scan-as-sense form. Its nearest
admitted relatives are T2 and T4, recorded as its
adjacencies with the boundary condition that
separates it from them. Not a revival.
