# T16 Discrepancy Desk

Originated at the round 12 origination pass O12 (the
round 12 generator commission G12), from the standing
online-research dossier's DS-7 (Discrepancy Desk,
Papers, Please). Reference behavior: the day's work is
cross-checking two bodies of evidence against each
other and against the current rulebook — documents
spread on a finite desk, field by field; a suspected
mismatch is confirmed with a discrepancy tool pointed
at the two conflicting pieces; interrogation may
resolve it or open another; the single committing act
is the stamp, approved or denied; errors surface later
as citations against the work, post-hoc and audited,
never as instant correction. The dossier's cited
sources are the game's design record and detailed
systemic analyses of the cross-check and stamp loop.

## Extraction: the behavior the source states

- **Verification is the work, not a prelude to it.**
  Speed comes from laying out evidence well and
  knowing the current rules; the day's bulletin can
  change what correct means.
- **Two evidences, side by side, always.** The things
  compared are never in different places: document
  against document, document against rulebook, on one
  finite surface where overlap must be managed.
- **A discrepancy is confirmed, then interrogated.**
  Pointing at the two conflicting pieces either
  confirms the mismatch or clears it; interrogation
  produces an explanation that resolves the conflict
  or opens another one — both outcomes stand on the
  record.
- **The stamp commits under incomplete certainty.**
  One binary act ends the matter; there is no partial
  approval.
- **Feedback is delayed and audited.** Mistakes
  surface later as citations docking the day; the
  citation preserves both conflicting fields as
  provenance rather than silently correcting either.

## What does not transfer, stated before any mapping

The desk's stamp is a verification act on a custody
transaction, not a decision on the register: it
approves or denies the transaction as presented, and
it neither orders, transfers, nor accepts a shortage
(SF2 untouched — the as-stated decide acts are not
this stamp, and the theme offers none). The rulebook
the desk checks against is the register's own current
standing plus the custody record, both served; the
theme invents no rules. Citations land as records on
the transaction they audit, in the surface's record
form at variant weight, stated on the lane record;
they are QA's evidence, not a second register.

## Mapping onto the tracker objects

| Desk behavior | Tracker object it maps onto |
|---|---|
| The entrant's documents | The physical item as presented, its register line, and the custody record — three evidences |
| The rulebook and its daily bulletin | The register's current standing for the item (identity, count, holder) as served |
| The discrepancy tool | The two-evidence comparison act: point at the two fields that conflict |
| Interrogation | The explanation recorded against the discrepancy, resolving it or opening another |
| The stamp | Approve or deny the issue or return as presented, one committing act with its author |
| Citations | Later-confirmed discrepancies posted against the transaction, both fields preserved |

## The five commitments

**1. Organizing interaction model.** The desk is the
surface: one persistent surface on which the two (or
three) evidences for the transaction at hand are
spread side by side and worked. A session opens onto
the desk with the next transaction's evidences laid
out; nothing is decided from a list — every matter is
worked on the desk, with its evidences present.

**2. Navigation behavior.** There is one place. The
next matter is called to the desk; evidences are
arranged on it, shuffled where they overlap; the
comparison tool moves between the two fields in
conflict. Return from a citation or a prior matter is
to the desk as it stands. What is never more than one
act away: the rulebook standing for the item in hand,
and the stamp.

**3. Density and rhythm.** The desk holds one matter
whole: the item's evidences at readable size, no
queue visible while a matter is worked. Rhythm is
matter by matter, unhurried inside the matter, the
cost paid per boundary crossing by design.

**4. Feedback and state behavior.** Inside a matter,
feedback is the comparison itself: fields agree or
stand in named conflict, and a conflict is either
confirmed (interrogation opens) or cleared (the
pointing shows agreement). There is no instant
verdict on the worker: errors surface later as
citations posted against the transaction, both
conflicting fields preserved as provenance, never
silently corrected. A field the register does not
state is a discrepancy to interrogate — never a pass
and never a zero.

**5. The work loop optimized.** The Tool Room
Custodian's boundary-verification loop, first: at
issue and return, the item, its register line, and
its custody record must agree — serial or etched
number, condition, count, holder — before the stamp
lands. Second, QA's citation loop: discrepancies
confirmed later post against the transactions that
carried them. Claimed metrics: a boundary transaction
verified end to end on one surface with both
evidences present throughout; every confirmed
discrepancy standing with its interrogation outcome;
zero transactions stamped from a list without their
evidences on the desk.

## What it deliberately makes worse

Throughput, deliberately: every boundary transaction
pays the cross-check cost, and there is no trusted-
holder fast lane — a holder verified a hundred times
is checked the hundred-and-first. The fixed
two-evidence layout is not customisable, and internal
moves that need no boundary rigor pay for a surface
priced for crossings. The delayed feedback also means
a worker's errors are learned about late, by design:
the desk optimises for evidence that survives audit,
not for coaching at the moment of the act.

## Build scope for one iteration

This theme stands in the staging pool at this pass;
its first build stages in a later round: the home act
(the desk with one matter's three evidences spread
and worked) and three weighted interactions (the
discrepancy tool confirming and clearing conflicts;
an interrogation resolving one discrepancy and
opening another; the stamp in both arms, with a
citation posted against an earlier transaction
standing on its face), on served register and custody
data through the ports layer. Its finalist build
scope, reached only under loop plan section 7: the
complete desk surface set on the real register, both
full populations, the pack round trip.

## Priced checks (critic-verifiable)

1. Co-presence: both evidences for the matter in hand
   stand on the desk throughout the matter; no stamp
   act is reachable from any list or queue surface.
2. The tool: pointing at two fields either confirms
   the conflict (interrogation opens, the conflict
   standing named) or clears it (the agreement
   standing shown); no third outcome exists.
3. Interrogation: an explanation is recorded against
   the discrepancy and either resolves it or opens a
   further named conflict; the original conflict
   stands on the record either way.
4. The stamp: one act, two arms, author named; a
   matter with an unresolved confirmed discrepancy
   cannot be stamped approved.
5. Citations: a later-confirmed discrepancy posts
   against its transaction with both conflicting
   fields preserved; neither field is silently
   corrected anywhere on the build.
6. The unstated field: a field the register does not
   state opens a discrepancy; it never renders as
   agreement and never as zero.

## Admission test, run at O12 (G12)

Axes as in section 3. The evidence: dossier entry
DS-7 (pre-test passed there against T1 to T9, three
axes against its nearest). The loop it serves first —
adjudicating two conflicting evidences before a
boundary transaction may commit — is served by no
admitted theme: T2 transacts at the counter against
served stock, T11 reads provenance at programme
grain, and neither carries a discrepancy act.

- **Against the running app** (`r10-fold` at
  `40e77c9`): model differs (the desk and its spread
  evidences, against the hold board home and its
  doors); navigation differs (one persistent place,
  against movement between named surfaces); feedback
  differs (delayed, post-hoc citation feedback,
  against immediate served standings); work loop
  differs (verify, interrogate, commit, against the
  doors' loops). Four axes. Pass.
- **Against T1 Dispatch Desk:** model differs (the
  desk, against the queue); feedback differs
  (citations after the fact, against four-state unit
  state); work loop differs (verification of one
  matter, against dispatch across units). Three
  axes. Pass.
- **Against T2 Crib Terminal** (the nearest; same
  counter setting, recorded): interaction model
  differs (T2 transacts — issue, return, count,
  receive against visible stock; the desk adjudicates
  — a two-evidence comparison and interrogation
  precede any transaction, and the transaction is
  not this surface's act); navigation differs (one
  persistent desk where evidence is spatially spread,
  against the location-order walk and the tray);
  feedback differs (delayed citations, against
  immediate queue and line state); the setting is
  shared and the loop is not (verify, interrogate,
  stamp, against queue, walk, issue). Four axes.
  Pass.
- **Against T3 Ledger** (rejected): model differs
  (the desk, against the entry stream — T3 reads
  lineage; the desk's citations are postings against
  transactions it worked, not a stream read);
  navigation differs (one place, against
  chronological drill); work loop differs
  (adjudicating, against reading). Three axes. Pass.
- **Against T4 Field Card:** model differs (the desk,
  against the singular); navigation differs (one
  place with spread evidences, against card advance);
  feedback differs (post-hoc citations, against the
  card's standings). Three axes. Pass.
- **Against T5 Shadow Board:** model differs (the
  desk, against one container's grid); navigation
  differs (evidence arrangement, against container
  movement); work loop differs (verifying a
  transaction, against reading completeness). Three
  axes. Pass.
- **Against T6 Grammar Refusenik** (owner-gated):
  model differs (a home, the desk, against no home);
  navigation differs (one place, against
  formulation); work loop differs (verifying,
  against querying). Three axes. Pass.
- **Against T7 Console:** model differs (the desk,
  against the role-scoped shell); feedback differs
  (T7 blocks a commit whose base moved, at the
  moment of saving; the desk commits on present
  evidence and prices its errors later as citations);
  work loop differs (verify and stamp, against staged
  editing). Three axes. Pass.
- **Against T8 Docket** (gated): model differs (a
  matter's evidences, against the undecided matter
  itself); interaction differs (T8 decides the
  matter's disposition on its papers alone; the desk
  compares two live evidences and interrogates a
  presenter, and its stamp is on the transaction,
  not the matter's future); feedback differs
  (citations, against recorded dispositions). Three
  axes. Pass.
- **Against T9 Common Picture:** model, navigation,
  and work loop differ (the desk, against the spatial
  picture). Three axes. Pass.
- **Against T10 Task Card:** model differs (the desk,
  against the event and its bill); navigation differs
  (one place, against procedure-order advance); work
  loop differs (verifying transactions, against
  staging and reconciling an event). Three axes.
  Pass.
- **Against T11 Audit Programme:** model differs (one
  transaction's evidences at a desk, against the
  programme set and its exposure classes);
  interaction differs (T11 is read-only in fact; the
  desk's stamp is a committing act); feedback differs
  (T11's standings are computed from provenance
  fields at programme grain; citations are post-hoc
  at transaction grain, preserved as two fields in
  conflict). Three axes. Pass.
- **Against the same-pass admissions:** nearest is
  T12 Count Tribunal (both adjudicate): model
  differs (a two-evidence desk at one transaction,
  against a blind count over a session's lines);
  feedback differs (post-hoc citations, against
  variance existing only after submission); work
  loop differs (verify, interrogate, stamp, against
  count, gate, recount, post). Three axes. Against
  every other same-pass admission the objects are
  disjoint and at least three axes differ from each.
  Pass.

**Verdict: admitted** to the catalog as an originated
theme, taking the next free local number, T16,
standing in the staging pool. It does not stage a
round 12 lane; its pool standing is recorded in round
12's staging record. No owner milestone attaches.

## Lineage

Originated at O12 from dossier entry DS-7, on the
Papers, Please cross-check behavior the dossier
documents. Its nearest admitted relative is T2 (the
shared counter setting), recorded as its adjacency,
not its ancestor. Not a revival.
