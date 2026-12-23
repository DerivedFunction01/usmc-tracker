# T3 Ledger

Seeded theme. Reference behavior: records-and-audit SaaS,
the accounting-ledger interaction family: immutable entries,
running state derived from entries, audit as a first-class
read. Behavior extracted from that family's documented
pattern: nothing is edited; a fact changes by a superseding
entry linked to the one it corrects, and both stand.

## The five commitments

**1. Organizing interaction model.** Every fact is an entry.
The register, holds, and sessions are views over one entry
stream; running state is the stream read forward. A session
opens onto the home projection: the entry stream's current
head, with each subject's derived state stated from its
entries and the stream's open divergences named at the head.

**2. Navigation behavior.** Chronological drill. Navigation
chrome is the stream's own ordering: entry to its subject
to the subject's full entry history, and back up the chain.
Selection opens provenance, not a detail page: an entry
shows what it supersedes and what superseded it. Return is
to the stream at the entry left. Identify is a stream query
(the Identify trigger): a fragment names its subject, and
the subject's entry history is the answer's form. No
subject's history is more than two acts from the head
(entry, then subject).

**3. Density and rhythm.** Highest of the set: entry tables
at register density, 50 or more entries per screen at
desktop working size. Tables are honest here because the
table is the behavior, distinguished from S6 by the entry
semantics: every row opens its provenance chain. Rhythm is
continuous append: the stream advances as acts land, and
reading is scanning the advance.

**4. Feedback and state behavior.** Acts append visibly: a
recorded act stands as a new entry in the stream in the
same act, with its author. A correction is a new entry
linked to the one it corrects, and the surface shows both;
no entry is ever edited or averaged away. A divergence
stands as parallel entries until an entry resolves it.
Sessions advance model: a session is an entry block,
advancing line by line as appended entries; its close is
the entry that posts the block's derived state, and the
block remains readable as the session's whole history.

**5. The work loop optimized.** The QA / Programme Auditor
and Material Control loop, first: arrive at the stream
head, read what changed and what diverges, drill to a
subject's full history, record the superseding entry or
the requisition state change (dated by the system, never
typed), hand off with the pack's lineage read as a ledger.
Claimed metrics: any fact's provenance chain reachable in
at most 2 acts; the three-way count divergence worked
without leaving the stream.

## What it deliberately makes worse

Glanceability and the spatial/plate work. Plates are
entries' attachments here; a maintainer's find-the-part-on-
the-diagram work and the Chief's at-a-glance board both pay
for a surface priced for provenance. Density itself is the
sacrifice's other face: nothing here is glanceable.

## Build scope for one iteration

The full app surface under this theme, both populations,
the pack round trip standing. The lane builds its own
chrome; the ports layer is the build surface.

## Priced checks (critic-verifiable)

1. The divergence case worked as parallel entries: the
   register's three-way count conflict stands as its
   entries, shown together, never averaged or hidden behind
   one number (S7).
2. A correction appends: correct one fact and both the
   original and correcting entries stand, linked, on the
   subject's history.
3. Pack lineage read as a ledger: a pack's parent, exporter,
   and descent read from the stream form; a divergent pair
   detected and displayed, never merged (R5).
4. Density: 50 or more entries per screen at desktop
   working size on the EAF population, every row opening
   its provenance chain (the S6 distinction).
5. No entry surface for a deciding persona: the Section
   Chief reads and decides; entry controls belong to the
   personas whose acts append (role truth, floor).

## Admission test

Against the running app: model differs (entry stream,
against tabbed panels); navigation differs (chronological
drill, against tab selection); feedback differs (append and
supersede, against in-memory display); work loop differs
(audit and pipeline loop). Four axes. Against T1: model,
navigation, feedback differ. Against T2: model, navigation,
feedback differ. Against T5: model and navigation differ
(entry stream against slot grid). **Verdict: admitted.**
Round 1 lane L1.3. The parallel pool's G-T3 Audit Ledger
is this theme's ancestor in kind, recorded in the catalog
record, not merged with it.

## Lineage

Seeded from the loop plan section 4. Its audit read
descends from the exploration round's persona evidence:
QA served read-only by every direction, with session
reports as the audit record (D4), per the origination
ledger's baseline.

## Amendments (round 1 verdicts, C1; folded at F1)

Disposition: AMEND and continue. Amendment 1 (S6 cure):
priced check 4's distinction is restated as a build
requirement: every row opens its full provenance chain
from the row, and no statement or provenance text clips at
working width (folded into the running app's Register
singular at F1 under K1.3b; the round 2 build is graded
against it as a system, not an element). Amendment 2
(S2): the three headings the critic convicted are struck
or rewritten as operator state; the theme record carries
no replacement narration. Amendment 3 (navigation):
return-to-entry position stands as a priced remainder on
commitment 2. The requisition state-change leg is
data-gated under SF2. One S2 conviction in one build is
recorded against the theme's line (rejection requires
S1/S2/S4 convictions in two builds).

## Round 2 verdicts (C2): CONTINUE, amendments discharged

All three round 1 amendments are discharged as built: the
S6 cure stands as a system, the S2 headings are struck
with no replacement narration, and return-to-entry
position is built and traced. Keeps folded at F2 under
K2.3a-c (the chain system as K1.3b's fold condition
discharged; return-to-entry; the divergence head block in
its struck form). No new amendment is priced by round 2's
evidence; the theme's remaining priced item, the
requisition leg, is SF2's, not the lane's. Round 3
disposition: deferred to the round 4 staging queue, first
(round 3 staging record, F2) — the only theme carrying no
unpriced build evidence into round 3, on the same form as
T2's round 2 deferral. Deferred is not exhausted.
