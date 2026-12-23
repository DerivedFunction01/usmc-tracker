# UX Research Dossier 1 — Interaction-Loop Seed Sources

Produced 2026-12-20 under the owner's direction that the design
space is not exhausted and the generator/seed loop researches
interaction loops continuously, from software, games, and other
domains. Written so the generator can originate from it without
re-reading the sources: every candidate carries its loop, its
evidence, its persona mapping, its admission pre-test, and its
deliberate sacrifice.

## Method and the test applied

Three sweeps: (a) professional software — inventory/warehouse,
CMMS/asset tracking, dispatch/queue, POS and tool-crib, inspection
apps; (b) games — inventory/loadout, crafting, map/objective,
radial menus, crew management, base/colony management; (c)
aviation EFB/checklist design, medical and field-service
interfaces, GIS/field-data collection. First-party product and
design sources, manufacturer documentation, and detailed
teardowns were preferred over listicles; every factual claim
carries its source URL in the candidate's entry.

Admission pre-test (loop plan §3/§6 form): a candidate passes
only if at least two of the four axes — **interaction model,
navigation, feedback-state, work loop** — differ from **every**
admitted theme T1–T9 (T1 Dispatch Desk, T2 Crib Terminal,
T3 Ledger, T4 Field Card, T5 Shadow Board, T6 Grammar
Refusenik, T7 Console, T8 Docket, T9 Common Picture). A reskin
of an admitted theme fails, with the adjacency named. A
candidate claiming no deliberate sacrifice is inadmissible;
none below does.

All candidates were also read against the integrity floor: no
invented data, non-computable values never rendered as zero,
provenance/basis visible on records. Candidates whose source
form needs a live server, sensors, or connectivity carry that
flag in their entry, with the portable residue named — the
tracker's build is a static, offline, file-based app on
government computers.

## Result summary

18 candidates pre-tested: **18 PASS**, 2 FAIL (recorded in the
refused section). Two cross-candidate adjacencies inside this
dossier are recorded where they occur (DS-10/DS-16, the two
offline-sync loops; DS-2/DS-13, the two scan-triggered loops):
they pass against T1–T9 independently, but the generator
should treat each pair as one family with two sources, not as
two independent seeds.

Strongest three by persona fit (full reasoning at the end):
**DS-1 Blind Count Tribunal**, **DS-12 The Bench**,
**DS-16/DS-10 Delta Sync / Outbox family**.

---

# Sweep A — Professional software

## DS-1. Blind Count Tribunal

**Loop.** (1) A physical-inventory document is created for
selected bins/products, on a cycle, ad hoc, or triggered by
low stock. (2) The book quantity is frozen/snapshotted; the
counter goes to the bin. (3) The counter counts **blind** —
enters the physical quantity without seeing the book quantity;
"not found" is recorded only by an explicit zero-count act,
never by leaving the field blank. (4) On submit, and only
then, the system compares count to book and computes the
difference. (5) Difference inside tolerance → accepted;
outside recount tolerance → a recount document is created,
counted by a **different** counter, again blind. (6) Surviving
differences go to a difference-analyser review sorted by
value; only a user holding posting tolerance for that value
may post the adjustment. (7) The next cycle-count subset is
generated; the loop rolls instead of shutting down for a full
count.

**Sources.** SAP Learning, S/4HANA Cloud warehouse management,
physical inventory levels (PI documents, count, discrepancy
review, recount "until final counts are accepted," posting):
https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-warehouse-management/checking-physical-inventory-levels_a4c02ead-674b-494a-8d14-32e737cdf8d8
Blindness, explicit zero, and recount mechanics ("A good count
is blind"; blank is not zero; MI11 recount marks the original
recounted and creates a new item, both counts visible, counted
by a different team, again without the book quantity):
https://www.thesignofftable.com/academy/sap-mm-205/l3-counts
Tolerance-gated recount/posting in EWM (recount document can
require a different user; posting and difference-analyser
tolerances separate, rising by role):
https://www.thesignofftable.com/academy/sap-ewm-204/l2-counting

**Work it does.** Removes anchoring: the counter cannot count
toward the expected number, so the count is independent
evidence. Separates three acts paper counts conflate —
observing, judging the variance, authorising the book change —
and rations supervisor attention to out-of-tolerance lines.

**Persona mapping.** Maintainer (1) counts a container or
Motor Transport line-set blind; entry stays fast *and*
unbiased. Supervisor (3) is the difference analyser: variances
arrive ranked by value/criticality with both counts preserved.
Custodian (2) gains counts whose basis (blind, first or
recount, by whom) is on the record for QA (6).

**Pre-test.** Nearest: T2 Crib Terminal. Feedback-state
DIFFERS (expected value withheld; variance exists only after
submission, vs T2's variance worked visibly at the line). Work
loop DIFFERS (count → tolerance gate → independent recount →
adjudication → post; the book is unchanged until the last
act). Interaction model DIFFERS (a blind numeric claim against
a frozen snapshot, with an explicit zero act, vs a transaction
against visible stock). Also the inverse feedback posture to
T5 (continuous presence/absence) and T3 (nothing posts until
adjudication completes). **PASS, 3 axes.**

**Sacrifice.** Speed and immediacy: the counter gets no help
from the expected quantity, a variance cannot be fixed on the
spot by the person at the gear, and counted stock may need to
be snapshot-bound. Unbiased evidence is bought with a slower,
two-visit resolution for exactly the lines that matter most.

## DS-2. Scan-to-Run Procedure

**Loop.** (1) The technician arrives at the gear and **scans
the code physically attached to it** — no search, no typing a
control number. (2) The scan resolves to that asset and forks:
view asset details/open work, or create a work order with asset
and location pre-filled. An unpaired code forces an explicit
attach-to-existing or create-new choice. (3) Opening the work
order and updating its first procedure step flips status to
In Progress automatically. (4) The attached procedure is
worked in order: checkboxes, meter/number fields,
pass/flag/fail inspection checks, photo and signature fields;
a location check-in step gates its sub-steps; required fields
block completion. (5) Parts are consumed inline (part, source
location, amount) and time is run on a timer or added manually.
(6) Done closes the record into the asset's history for the
next scan.

**Sources.** MaintainX Help Center, mobile scanning of
QR/barcodes for assets, parts, and locations, scanned entities
added directly to work orders:
https://help.getmaintainx.com/mobile-vs-web-overview
MaintainX, QR codes in maintenance (scan prompts "view Asset
Details or create a new Work Order"; unpaired code attaches to
an existing asset or creates one; scanned asset shows open
work orders, procedures, BOM; new work order inherits location):
https://www.getmaintainx.com/blog/using-qr-codes-in-maintenance
MaintainX Help Center, completing a work order (status flips to
In Progress on first procedure update; location check-in gates
sub-steps; parts with location and amount; timer):
https://help.getmaintainx.com/complete-a-work-order
Procedure field types and the Required toggle ("if the field
is not filled, the procedure cannot be completed"):
https://help.getmaintainx.com/procedure-fields

**Work it does.** Collapses FIND and RECORD into one physical
act: the object itself is the navigation. Identity errors are
prevented at the source rather than detected later, and the
gated procedure makes "done" mean the required evidence
exists.

**Persona mapping.** Maintainer (1): scan the data plate →
register line, custody, and open shortages open pre-identified;
nothing to transcribe. Custodian (2): the unpaired-code fork
*is* the duplicate-control-number moment, defended as an
explicit choice. Supervisor (3): required-field gating is how
receipt verification cannot close without its evidence.
QA (6): scan-opened history is provenance at the object.

**Pre-test.** Nearest: T4 Field Card. Navigation DIFFERS (no
deck; a physical code determines the destination and bypasses
any index). Interaction model DIFFERS (trigger is a scan of
the world; the unpaired attach/create fork has no T4
equivalent). Feedback-state DIFFERS (status derived from acts
inside the record, not card position or layer). Work loop
DIFFERS (scan → gated procedure → consume → close-into-history
vs present-and-read). Against T7: this loop's premise is that
navigation should not happen at all at the gear. Against T9:
the world is entered via the item's own code, not a map.
**PASS, 4 axes.** Adjacency inside this dossier: DS-13 also
uses scanning, as a *sensed completion*; DS-2's scan is an
*identity resolution* that opens work. Different loop centres;
the generator keeps them distinct.

**Sacrifice.** Dependence on physical labelling surviving the
environment — a missing, damaged, or swapped tag breaks the
entry point, and unlabelled bulk lines get nothing. Free-form
entry is sacrificed: a gated procedure refuses completion when
a maintainer wants to record something the template did not
anticipate.

## DS-3. Flag-to-Action Fork

**Loop.** (1) An inspector starts an inspection from a
template and works it section by section, answering each item
(pass/fail, yes/no/N/A, score) with photos and notes attached
at the item. (2) The inspection computes as it goes: score,
flagged-item count, actions created ride on its face. (3) A
flagged item does **not** end in the report: at the item, or
on review of flagged items in the finished report, the
inspector forks an **action** — title, description, assignee
(including external), priority, due date/time, site, linked
asset. Flagged items do not auto-create actions; the fork is
deliberate. (4) The inspection completes and generates its
report; the action lives independently in the assignee's list
with its own lifecycle: To Do → In Progress → Complete, or
Can't Do. (5) Actions are chased to closure (reminders,
overdue visibility, comments/media on the action timeline)
independently of the spawning inspection. (6) The next
inspection of the same asset surfaces whether the prior action
closed; repeat failures become pattern, not surprise.

**Sources.** SafetyCulture Frontline Training Guide (actions
created and assigned at any time; fields Title, Assignee,
Priority, Due date, Status To Do/In Progress/Can't Do/
Complete, Site, Label, Asset; timeline for comments/media):
https://assets.ctfassets.net/wum34wy9buzj/2JsRvVzB5bv6GZtCWiy8eg/bb5d1f9e34e4adc83ee3de05686807a1/SafetyCulture___Frontline_User_Training_Guide.pdf
Microsoft's SafetyCulture connector documentation (Create an
action takes Audit ID + Item ID — the action is bound to a
specific inspection item — plus Priority, Status, Due At,
Assignee ID): https://learn.microsoft.com/en-us/connectors/safetyculture
Mitti (by SafetyCulture) help (flagged responses do not
auto-create actions; after completing an inspection, review
flagged items and manually create actions):
https://help.mitti.com/008165

**Work it does.** Keeps two kinds of record from contaminating
each other: the inspection stays a faithful, closable
observation, while the remedy becomes a separately owned,
dated, chaseable obligation. Nothing found is "handled" merely
by being written down.

**Persona mapping.** QA Auditor (6): this is the auditor's
native loop — read-only observation that nonetheless
*originates* work without the auditor owning it; the item-level
link is provenance. Supervisor (3): a failed receipt
verification forks an action naming the missing item; the
action ages and escalates. Section Chief (7): open/overdue
audit-forked actions are decision-grade exceptions with author,
priority, and due date attached. Material Control (4): a
shortage found on inspection forks an action instead of being
re-typed into a requisition note.

**Pre-test.** Nearest: T8 Docket. Work loop DIFFERS (the
primary loop produces an observation record; the work is
forked into a second object with its own lifecycle that
outlives the first, vs T8's decision taken on the item).
Interaction model DIFFERS (scored item-by-item responses with
evidence at the item, vs three-verb decision cells).
Feedback-state DIFFERS (a computed score and flagged count
accumulate over the whole inspection; action status then
evolves independently). Navigation DIFFERS (template-linear
section progression, not docket drill-down). Against T1: two
coupled lifecycles, not one queue. Against T3: an action is
not a correction; the inspection stands as written. **PASS,
4 axes.**

**Sacrifice.** Duplication of attention: every real finding
exists twice (inspection item and action), and someone must
work the fork deliberately. Findings nobody forks are
documented but unowned — the loop trades T8's guarantee that
every item gets a decision for fidelity of the observation
record.

## DS-4. Dock Gate — Receive, Match, Quarantine, Put Away

**Loop.** (1) A shipment arrives against an expected document
(PO/ASN); the expected lines frame everything. (2) Receive
line by line: scan/enter each item and verify or modify
quantity, location, cost, and serial/lot against the
expectation **before** anything becomes stock. (3) Three
mismatch forks at the line, without stopping the order:
**partial** (enter quantity actually received; the line splits
into received and still-owed; the order stays open), **hold**
(neither available nor rejected), **reject** (enter rejected
quantity; a replacement line is created automatically so the
expectation survives). (4) QC-flagged lines route to a QC
location/status — physically present, **not available** —
sampled by count or percentage rules set per vendor. (5) QC
disposition splits the quantity: accepted quantity gets an
LPN for putaway; rejected quantity gets a *different* LPN and
a return-to-vendor path. (6) Putaway to a suggested/directed
location; only now does the quantity become on-hand and
issuable. Reconciliation (invoice vs PO) closes the order.

**Sources.** Fishbowl Advanced help, Receiving (verify or
modify quantity/location/cost per item; partial receipt splits
the line into received and still-to-receive; Hold and Reject
are line-level acts; rejecting creates a new line with the
original quantity so the replacement can be received;
Receive/Reconcile/Fulfill are distinct states):
https://fishbowlhelp.com/fishbowl-advanced/Receiving
Oracle WMS Cloud documentation (QC flagging by vendor/PO/ASN,
QC quantity by count or percentage, qc_handling_mode "Mark for
QC prompt QC locn"):
https://docs.oracle.com/en/cloud/saas/warehouse-management/26c/owmol/system-directed-quality-control.html
Oracle Warehouse Management documentation (receipt,
inspection, put away; receipt routings; after inspection the
user scans an LPN for the accepted quantity and generates a
different LPN for the rejected quantity):
https://docs.oracle.com/cd/E18727_01/doc.121/e13433/T211976T317912.htm

**Work it does.** Makes *arrival* and *availability*
different facts with a gate between them. The three-way
comparison (ordered / said-shipped / physically in the box)
happens once, at the dock, at the line, so a shortage or
damage is recorded against its own line while the clean
remainder flows on.

**Persona mapping.** Material Control (4): the requisition
pipeline terminates here; a partial delivery keeps the line
open with the owed quantity explicit, and lead time computes
from order-to-*available* (post-QC), not order-to-arrival.
Supervisor (3): receipt verification is this gate.
Custodian (2): QC/held stock is present-but-not-issuable —
exactly the state a shortage list must respect; a held line
never reads as on-hand.

**Pre-test.** Nearest: T1 Dispatch Desk and T2 Crib Terminal.
Work loop DIFFERS from both (material transformation
expected → arrived → inspected → available, with quantity
splitting at each fork, vs assignment of work or counter
issue of already-available stock). Interaction model DIFFERS
(every act is a comparison against an expected line:
match/partial/hold/reject). Feedback-state DIFFERS (the
operative state is the *stock's* availability class —
in-QC, held, rejected-pending-replacement — invisible as stock
until cleared; T1's states describe the work item, T8's
decisions change a ruling, not a quantity's disposition and
identity). **PASS, 3 axes vs each nearest theme.**

**Sacrifice.** Throughput at the dock and simplicity of
"on hand": every line is compared, flagged stock occupies a
QC location while unavailable, and the register carries more
states (arrived vs available vs held) forever. Small trusted
repeat deliveries pay the same gate cost as suspect ones
unless vendor-trust rules exempt them.

## DS-5. Sense-and-Replenish Pull

**Loop.** (1) Stock sits at point of use in instrumented
(weight-sensing) bins or a two-bin pair per item; the bin *is*
the interface. (2) The worker authenticates once (badge),
takes what the job needs, and leaves — no line entry, no
counter, no custodian handoff. (3) The bin senses the removal:
weight change converts to item type and quantity dispensed,
displays it, and records the transaction (who, what, how many)
in real time. (4) The system watches level against
replenishment rules: at threshold it alerts supply or
auto-generates the reorder/PO. In the two-bin form, emptying
the front bin is itself the signal — the empty bin or its
kanban card goes to the order point while the reserve bin
keeps supplying. (5) Restock refills/swaps; the sensing
baseline resets. (6) Custodian/supervisor work shifts entirely
to exceptions and rules: thresholds, abnormal draw rates,
items that never move.

**Sources.** CribMaster case study, Meggitt (WeighStation
weight-sensing bins: badge swipe, pull items, bin senses
weight removed, touchscreen displays type and quantity,
database records all transaction details in real time;
supervisors saved 3–5 hours/week on ordering/tracking/
restocking): https://www.cribmaster.com/support/case-studies/meggitt-fuel-cell-manufacturing
CribMaster (FlexSense bins calculate weight to provide
real-time levels and can proactively reorder before stockouts;
replenishment rules can automatically re-order from the chosen
vendor): https://www.cribmaster.com/solutions/healthcare-supply-management
Two-bin form (two physical bins per critical item; emptying
Bin A triggers reorder while Bin B supplies; kanban card drops
into a "To Order" slot):
https://mfginternational.com/5-step-guide-to-creating-an-mro-tool-crib-for-20-cost-savings

**Work it does.** Deletes the recording act for high-turn
consumables by making the physical act of taking *be* the
record. Custody-grade rigour is spent only where identity
matters; the loop guarantees the two things that fail in
practice — the take is captured, and the reorder fires before
the bin is empty.

**Persona mapping.** Maintainer (1): the fastest possible
entry is no entry, for consumable lines. Custodian (2): the
standing screen becomes a threshold/exception screen (bins
approaching reorder, abnormal draw rates) while serialized
custody items stay on explicit issue/return. Material
Control (4): replenishment triggers on measured consumption
crossing a rule; lead time is implicit in threshold sizing
(bin quantity sized to demand × lead time). Custody
Holder (9)/vendor-managed stock is the loop's native boundary
form.

**Pre-test.** Nearest: T2 Crib Terminal. Interaction model
DIFFERS (no transaction at all; a sensor infers the record
from a physical take, vs explicit counter acts). Navigation
DIFFERS (no counter home, no location-order walk; stock and
interface decentralised to point-of-use bins). Work loop
DIFFERS (consume → sense → record → auto-reorder → restock,
an unsupervised pull cycle, vs custodian-mediated
request → issue → use → return). Feedback-state DIFFERS (the
worker's only feedback is a passive dispensed-quantity
display; the consequential level-vs-threshold state is watched
by the system). Not a T5 reskin: T5 *renders* presence/absence
for a human to read; here sensing *replaces* the reading and
triggers replenishment with no human in the loop. **PASS,
4 axes. Hardware flag:** instrumented bins are the full form;
the two-bin/kanban form is the no-hardware residue, and it
keeps the loop (physical signal → reorder) intact.

**Sacrifice.** Per-item identity and custody precision: weight
inference cannot distinguish which serialized unit left and
cannot enforce refusal rules (duplicate control numbers,
per-item authorisation) at the moment of taking; badge identity
is the only accountability. Inadmissible for custody gear and
calibrated tools by its own terms; repaid only on high-turn,
low-value, fungible lines.

---

# Sweep B — Games

## DS-6. Wishlist Pin-Propagation (target-first, backwards)

**Loop.** (1) At the forge, browse gear you *cannot yet
make*; open the sub-menu on a target item and **Add to
Wishlist** — wishlisting a weapon also adds its prerequisite
upgrade chain. (2) Leave the menu. The target **propagates
pins outward**: quests, monsters, and material lists that can
supply a missing ingredient now carry a pin icon. (3) Do other
work. Every time a required material is collected, a pop-up
reports progress — how many more are needed. (4) When the
last material lands, the system announces the item is now
forgeable; a checkmark appears on the wishlist entry. (5)
Return to the dedicated forge-from-wishlist menu, forge
directly from it (removing the entry), pick the next target.

**Sources.** Monster Hunter Wilds wishlist (adds the item to
a separate forge menu, pins quests/monsters that reward
missing materials, notifies on collection):
https://www.digitaltrends.com/gaming/monster-hunter-wilds-wishlist/
Monster Hunter Wiki, Wishlist (MHWilds) (owned count per
material, checkmark when forgeable, weapon wishlists
auto-include prior upgrades, forging from the wishlist removes
the entry): https://monsterhunterwiki.org/index.php?title=Wishlist_(MHWilds)&oldid=471747
Kotaku (pins spread to quest list, map, monster name, and
breakable-parts list; per-material pop-up notifications):
https://kotaku.com/monster-hunter-wilds-mhw-wishlist-bug-materials-track-1851785153

**Work it does.** Converts a future goal into ambient
guidance. The player never re-derives "what do I still need
and where does it come from" — the target derives it once,
annotates every other screen, and closes itself when
satisfied.

**Persona mapping.** Supervisor (3) authors the target: not
"item X is short" but "procedure P is blocked; its complete
kit is the target" — the kit's missing lines become the
wishlist (this is the Requirement Link as a loop). Maintainer
(1)/Custodian (2): any count, issue, or return that supplies
a pinned material updates the target in passing; pinned lines
are findable first in FIND. Material Control (4): requisitions
and alternate locations that can supply a pinned material
inherit the pin, so the shortage list orders by *which blocked
procedure it unblocks*, not by age. HAND OFF is incomplete
until the receiving side can see which targets the transferred
items advance. Integrity: counts are owned/needed per material;
an unknown count stays blank, never 0; the completion mark
fires only on real completeness.

**Pre-test.** Nearest: T8 Docket, also T1. Interaction model
DIFFERS (declare an end-state and let the system derive the
item list backwards, including prerequisite chains, vs
per-item forward decisions). Navigation DIFFERS (no home
screen; the loop lives as pins propagated onto other views —
no admitted theme annotates other surfaces). Feedback-state
DIFFERS (partial-progress notifications and one terminal
"now completable" state, vs a four-state queue or per-item
disposition). Work loop DIFFERS (target → propagate → collect
incidentally → complete → re-target). **PASS, 4 axes.**

**Sacrifice.** No free-form shortage narrative: a shortage
exists in this loop only as a gap against a named target
kit/procedure; a shortage blocking nothing named cannot be
wishlisted and must live elsewhere. Serendipitous browsing of
the full register is also sacrificed — pinned work pre-empts
attention by design.

## DS-7. Discrepancy Desk (cross-check two sources, interrogate, stamp)

**Loop.** (1) Start of shift: read today's bulletin/rulebook
changes — yesterday's correct rule may be today's error.
(2) Call the next entrant; they lay their documents on the
counter; drag them onto the desk and spread them out (desk
space is finite; documents overlap and must be shuffled).
(3) Cross-check field-by-field — name, photo, dates, seals,
stated purpose — document vs document, and document vs
rulebook. (4) On a suspected mismatch, invoke the discrepancy
tool: point at the two conflicting pieces of evidence; if
confirmed, interrogate — the explanation may resolve it or
open another inconsistency. (5) **Stamp APPROVED or DENIED**
— the single committing act; hand documents back, call next.
(6) Errors surface *later* as citations that dock the day's
pay: feedback is post-hoc and audited, not instant.

**Sources.** Papers, Please (core verb is cross-checking
documents against today's rulebook, then stamping
APPROVED/DENIED; the rulebook grows and contradicts itself):
https://hayao.dev/docs/codex/anchor-papers-please
Systemic analysis (documents dragged onto a crowded desk,
discrepancies confirmed with a time-costly tool, entrant
interrogated): http://danstaines.com/wp-content/uploads/2019/06/papersplease.pdf
Walkthrough evidence (each shift starts with a bulletin and
updated rulebook; names, photos, expiry dates, seals, stated
purpose must agree with each other and the rules; mistakes
bring citations): https://www.deadgoodreviews.com/walkthroughs/papers-please/

**Work it does.** Makes *verification itself* the skill.
Speed comes from internalising the rulebook and laying out
evidence well; the stamp forces a binary commitment under
incomplete certainty, and citations teach accuracy after the
fact.

**Persona mapping.** Custodian (2) at issue/return: the
"documents" are the physical item, its register line, and the
custody record — serial/NSN, condition, count, and holder
identity must agree across all three before the stamp lands.
QA (6) is the citation mechanism made a persona: later-confirmed
discrepancies post as citations against the transaction, both
conflicting fields preserved as provenance, not silently
corrected. Maintainer (1): the desk layout is the speed
answer — the two things compared are always side-by-side on
one surface. Custody Holder (9): boundary crossings get the
full desk treatment; internal moves get the abbreviated one.
A non-computable field is a discrepancy to interrogate, never
a pass and never a zero.

**Pre-test.** Nearest: T2 Crib Terminal (adjacency real and
named — same counter setting). Interaction model DIFFERS (T2
transacts; this *adjudicates*: a two-evidence comparison tool
plus interrogation precedes any transaction). Navigation
DIFFERS (one persistent desk where evidence is spatially
spread and shuffled, vs a location-order walk and tray queue).
Feedback-state DIFFERS (delayed, post-hoc citation/audit
feedback, vs immediate queue state). Work loop: the setting is
shared, the loop is not (verify → interrogate → commit vs
queue → walk → issue). Also differs from T3 (append-only
stream, no adjudication act) and T8 (decision on one item's
papers alone, no two-source discrepancy tool). **PASS, 3 axes.**

**Sacrifice.** Throughput, deliberately: every boundary
transaction pays the cross-check cost, and there is no
"trusted holder, skip inspection" fast lane. The fixed
two-evidence side-by-side layout is also not customisable.

## DS-8. Priority Matrix / Indirect Command (you never assign a task)

**Loop.** (1) Open the Work tab: a grid, one row per worker,
one column per work type. (2) Set each cell: on/off, or in
manual mode a number **1 (highest) to 4 (lowest)**, blank =
never. Capability is visible *in* the cell being set (skill as
outline brightness, passion as flames; incapable cells are
hard-blocked). (3) Close the tab. Issue **no further orders**:
each free worker continuously scans — all priority-1 jobs
(left-to-right by work type) clear before priority-2 is
considered, and so on. (4) Watch the work happen emergently;
diagnose bottlenecks by observing who is doing what. (5)
Return to the matrix and change **one or two numbers**; the
whole system's behaviour re-routes. The only verb is
re-prioritisation.

**Sources.** RimWorld work priorities and the job AI
(autonomous workers; the player sets priorities on a matrix;
manual priorities 1–4, blank = never, left-to-right tiebreak
within a level, all jobs at one level cleared before dropping
to the next): https://teemo.dev/game-design/rimworld/systems/work-priority-and-the-job-ai/
RimWorld Wiki, Work (manual vs standard mode; skill by box
outline brightness red → white → bright yellow; passion
flames; incapable-of cells hard-blocked):
https://rimworldwiki.com/wiki/Work

**Work it does.** Scales one decision-maker to many agents.
Standing policy replaces per-task dispatch, so attention goes
to exceptions and bottlenecks, and a single number change is a
lever on the whole system.

**Persona mapping.** Maintenance Control (5) authors
priorities *as dated data* — exactly its persona brief. Rows =
work centers/sections; columns = work types (issue support,
counts, shortage chase, AWP follow-up, cannibalisation
processing); a priority change is a dated, authored,
provenance-visible edit. Section Chief (7): the exception
view is the matrix read in reverse — columns where
high-priority work is unstaffed, or where the capable person
is assigned elsewhere; that *is* "what needs my decision."
Supervisor (3) sees blocked procedures as a column competing
for numbers, not a private list. RECORD/HAND OFF: nobody
records individual assignments — there are none; what is
recorded is the matrix version and who changed which cell,
when — the hand-off artefact between shifts. Feasibility:
fully static-friendly; the "AI" is replaced by humans reading
the matrix; the file stores the standing numbers and their
change provenance. No simulation needed.

**Pre-test.** Nearest: T1 Dispatch Desk. Interaction model
DIFFERS (standing policy is set and *nothing is ever
dispatched*; there is no queue object). Navigation DIFFERS
(one dense two-dimensional matrix, people × work types, vs
queue list + workbench). Feedback-state DIFFERS (emergent
observed behaviour and unstaffed-column exceptions, not a
four-state per-job status). Work loop DIFFERS (set policy →
observe → adjust one cell, vs receive → queue → work → clear).
Also differs from T7: the matrix is one shared surface all
roles read identically, not role-scoped staged edits.
**PASS, 4 axes.**

**Sacrifice.** Direct assignment: you *cannot* order a
specific person to do a specific item now — if the matrix
doesn't produce it, you change the matrix and accept its
side-effects everywhere else. Urgent one-offs are the known
casualty and must be handled by another theme, not by bolting
an "assign" button onto the matrix.

## DS-9. Setpoint Logistics (declare a level; the system holds it)

**Loop.** (1) At a point of use, configure a requester:
item + quantity — "keep 50 of these *here*." (2) The network
continuously compares actual vs requested and moves items
until the configured amount is reached, then stops; excess
can be pushed back out. (3) A person can itself be a
requester, with a personal setpoint. (4) The user does not
watch deliveries; they watch **deviations** — a point that
never fills means upstream supply is broken; one always
overflowing means the setpoint is wrong. (5) Tune the number,
or copy the configuration to a new location (copy-paste from
a machine's recipe auto-sets ingredient requests). The cycle
is tuning, not transacting.

**Sources.** Factorio logistic network (requester chests
filled by logistic robots until the configured amount is
reached or the chest is full; many item types per chest;
excess ejected; the player character can act as a requester
with items kept at a set limit):
https://wiki.factorio.com/Logistic_network
Requester chest detail (requests settable from the circuit
network; shift-click copy-paste from an assembling machine
configures ingredient requests; logistics groups in 2.0):
https://wiki.factorio.com/index.php?title=Requester_chest&oldid=209040

**Work it does.** Replaces repeated fetch decisions with one
declaration of intent per location. Logistics labour
disappears; what remains is *policy* (how much, where) and
*diagnosis* (where the level cannot be held).

**Persona mapping.** Material Control (4) owns setpoints: a
par level per item per location/work center; the register's
job becomes computed deviation (on-hand vs par, per location).
Supervisor (3): a location persistently below par *is* the
blocked list, ranked by deviation × the procedure the par
supports; lead time computes from the last date the setpoint
was actually held. Custodian (2): issue/return still
transacts elsewhere, but the requisition trigger is automatic
— crossing below par opens the pipeline state; nobody has to
remember to report a shortage. Section Chief (7): exceptions
are setpoints that cannot be held (an AWP hold is a setpoint
frozen below par with its age). **Feasibility flag:**
Factorio's fulfilment is live robots on a live network — not
available in a static file. The transferable part is
declarative setpoint + computed deviation on open; fulfilment
stays human, and any version implying automatic movement
would be a false claim in the UI and is excluded.

**Pre-test.** Nearest: T1, also T8. Interaction model DIFFERS
(declarative thresholds governing future states, vs per-job
queueing or per-item decisions). Navigation DIFFERS (organised
by location/setpoint, deviations as a computed view; neither
queue nor docket is location-anchored). Feedback-state DIFFERS
(continuous actual-vs-setpoint deviation — above / at / below
/ unholdable — not four queue states). Work loop DIFFERS
(declare → hold → diagnose deviation → retune). **PASS,
4 axes.** Distinct from DS-8: the matrix sets *who does what
work*; setpoints set *how much stock sits where*. Different
objects, different loops.

**Sacrifice.** The transaction history as home truth: if
setpoints are home, the register's centre of gravity moves
from "what happened" to "what should be here vs what is" —
T3's audit-trail reading is demoted, and items with no
setpoint are invisible to the exception view until someone
gives them a par or a target.

## DS-10. Outbox / Deferred-Sync Loop

**Loop.** (1) Before leaving coverage, download the apps/forms
and reference records needed for the work. (2) In the field,
with no connection, create and edit records normally — forms,
photos, GPS, signatures save **locally**; the record is fully
valid on the device. (3) The device keeps a visible debt
counter: an unsynced-records badge on the sync button (count
to 9, then a red dot), per-record error markers (red X, tap
for the reason), and a separate "attachments not synced" state
for media whose parent record synced but whose photos have
not. (4) On regaining connectivity, sync (automatic on defined
triggers or manual): local records push up, others' updates
pull down. (5) Collisions resolve at sync, not at capture:
edits to different fields/sections of the same record merge
field-by-field into a new version; edits to the *same* field
resolve last-sync-wins for that field. (6) Synced state clears
the badge; only then is the record the shared truth. Unsynced
records are never deleted by cache resets.

**Sources.** Fulcrum Help Center, syncing on the mobile app
(offline download, work disconnected, sync on reconnect;
unsynced-records badge on the sync button showing count to 9,
then a red dot): https://help.fulcrumapp.com/en/articles/8104466-how-does-syncing-on-the-mobile-app-work
Fulcrum Help Center, photos/videos not appearing (media
uploads only after its parent record syncs; distinct
"Attachments Are Not Synced" icon; record-level sync errors
resolved first): https://help.fulcrumapp.com/en/articles/15547062-photos-or-videos-captured-on-mobile-aren-t-appearing-on-the-web
Fulcrum Help Center, Automated Conflict Prevention (fields
modified in each version are identified and merged into a
single updated record; same field → last sync overwrites):
https://help.fulcrumapp.com/en/articles/92758-what-is-automated-conflict-prevention
Fulcrum Help Center, collecting data without a connection
(full offline collection; sync at a WiFi hotspot or cellular
signal via the sync icon): https://help.fulcrumapp.com/en/articles/76979-can-i-still-collect-data-without-a-connection-to-the-internet

**Work it does.** Makes connectivity a property of the
*record's state*, not a precondition for work. The standing
question changes from "can I enter this?" to "what do I still
owe the system?" — and that debt is counted, per record, with
errors addressable one by one.

**Persona mapping.** Gated-side Operator (8): the
package-rebuild loop in operational form — work proceeds on a
downloaded package; hand-off back is a sync event with named
per-record failures rather than a file drop. Maintainer (1):
counts and issues recorded with no signal are real records
immediately, not notes to re-enter. QA (6)/Section Chief (7):
the unsynced badge is an honesty device — an un-synced record
must not present as shared truth, the same posture as the
integrity floor's treatment of unverified state. HAND OFF:
custody transfers recorded offline by both parties merge
field-wise; a same-field collision is a visible last-sync
event, not a silent whole-record overwrite.

**Pre-test.** Nearest: T7 Console. Feedback-state DIFFERS (T7
blocks an edit whose base went stale; here divergent work is
*accepted locally* and its state is a persistent per-record
sync debt — badge, red X, media-pending — until resolved).
Work loop DIFFERS (download → capture offline → outbox →
sync → merge, vs open sheet → stage → commit against a live
base). Interaction model DIFFERS (capture and sync are
separate acts with separate timing; in T7 editing and
committing are one continuous session). Navigation DIFFERS
(work organised by downloaded form packs, not a destination
rail). No admitted theme treats the record's *transmission*
state as first-class UI state; T3's stream is already-shared
history, the outbox is explicitly not yet shared. **PASS,
4 axes.** Cross-candidate adjacency: DS-16 is this loop's
sibling from the GIS sweep — see the family note at DS-16.

**Sacrifice.** Truth is eventually consistent, and everyone
tolerates it: two people can hold divergent versions of the
same line for hours, and the same-field rule is
last-sync-wins — a real, bounded data-loss rule. Duplicate or
conflicting work cannot be refused at entry; conflicts are
priced at sync time, when the people involved may no longer
be standing together.

## DS-11. Loadout Optimizer (state constraints; solver proposes whole sets)

**Loop.** (1) State a **goal profile**, not items: desired
stat tiers, locked slots/items, excluded items, required
mods/perks. (2) The optimizer groups the entire vault by stat
profile and **generates candidate sets** — thousands of
combinations collapsed to distinct mixes, each represented by
its best incarnation. (3) Review **ranked mixes**, not
individual items: whole candidate sets side by side by their
totals. (4) **Lock** what you like, exclude what you don't,
re-run — the solver regenerates around the constraints.
(5) Apply the chosen set as a named loadout (shareable as a
link/code); return to step 1 when the goal changes.

**Sources.** Destiny Item Manager, Loadout Optimizer rewrite
(items grouped by stats including alternate perk
configurations; combinations generated from groups; sets
presented by stat mix with the highest-power incarnation
shown; filters in a sidebar; virtualised results):
https://github.com/DestinyItemManager/DIM/pull/3809
TheGamer, Destiny Item Manager guide (all characters + vault
at once; structured search; the optimizer eliminates wasted
stats by offering combinations achieving the highest tiers):
https://www.thegamer.com/destiny-2-destiny-item-manager-guide

**Work it does.** Inverts search. Instead of the user testing
combinations serially against a goal held in their head, the
goal is stated once and the *system* does the combinatorics,
leaving the user only judgement between complete, valid
candidates.

**Persona mapping.** Supervisor (3)/Maintenance Control (5) —
kit assembly and cannibalisation: state the procedure's
required kit as constraints (must include X, Y acceptable
substitute, Z locked to its current holder); the solver
proposes *complete* kits drawable from on-hand stock across
both populations (1,727 lines) and, where no complete kit
exists, the least-broken set with its exact gaps named.
Cannibalisation is native: a proposal that takes an item from
another kit is shown as a whole-set trade ("Kit A complete,
Kit B drops to missing-1"), which Maintenance Control records
as a dated decision — never a silent individual pull.
Maintainer (1) never runs the solver; they receive its output
as a pick list. Integrity: the solver proposes only from
recorded on-hand counts; an item with an unknown count is
excluded and listed as *unverifiable*, never treated as zero
or as available. **Feasibility flag:** DIM runs against a
live game API — excluded. The bounded version is feasible
offline: constraint search over 1,727 lines is small compute
in a static file, run on demand, not continuously.

**Pre-test.** Nearest: T9 Common Picture (spatial package
assembly), also T5. Interaction model DIFFERS (declarative
constraint entry + solver generation; the user never touches
an item until a complete set is proposed, vs tap-to-radial
assembly or direct slot manipulation). Navigation DIFFERS
(filter/constraint sidebar + ranked candidate list, not a map
or container grid). Feedback-state DIFFERS (candidate sets
scored by totals/gaps; locking a constraint visibly
regenerates the candidate space). Work loop: same broad
territory as T9's assembly — but assembly here is *proposed
and judged*, not performed by hand. **PASS, 3 axes.**

**Sacrifice.** Manual assembly skill and serendipity: nobody
builds a kit by hand in this loop, so nobody notices the odd
substitute sitting next to the requested item; and a goal
that cannot be stated as constraints ("the good one") cannot
be optimised — it is excluded rather than approximated.

## DS-12. The Bench (rotation under persistent attrition)

**Loop.** (1) The party returns from an expedition. **HP
restores free; stress does not.** Stress, afflictions, and
quirks persist across the boundary onto the town screen.
(2) Recovery costs scarce resources: money, a week of time,
and a **limited slot** at a recovery facility — with most of
the roster waiting its turn. (3) The roster is **capped**:
free recruits arrive weekly, so the real cost of a recruit is
the slot — taking one forces the question of who is
dismissed, writing off everything invested in them. (4)
Assemble the next party **from who is actually available** —
the rested, the recovered, those whose level permits — not
from who is best. (5) Go out again; damage taken becomes next
week's bench problem. Permanent progress lives in the
*institution's* buildings, never in the units: the institution
persists, the units rotate and are lost.

**Sources.** Darkest Dungeon stress/attrition analysis (stress,
not HP, persists past the expedition; relieved in town only
with gold, weeks, and limited facility slots; at 100 stress a
resolve test fires, at 200 a heart attack):
https://ignarts.dev/blog/darkest-dungeon-stress-attrition
Darkest Dungeon roster economy (roster cap forces dismissal
decisions; recruits near-free but slots are not; hamlet
upgrades permanent while heroes are consumable entities):
https://ignarts.dev/blog/darkest-dungeon-roster-economy
XCOM 2 corroboration (wounded soldiers unavailable while
recovering in the Infirmary; fatigue in War of the Chosen
forces rotation; roster depth is the hedge):
https://ntgame.com/en/xcom2/soldiers/

**Work it does.** Forces planning in *depth, not peaks*. The
question stops being "what is my best team" and becomes "what
can I field for the next three missions given what is on the
bench" — availability over time is the real inventory.

**Persona mapping.** Applied to **gear and custody, not
people**: items returned damaged, due calibration/inspection,
or awaiting parts sit on **the Bench** — visibly unavailable,
with a recovery basis (what it waits on, since when) — instead
of silently reading as on-hand or as zero. Supervisor (3):
the blocked list computes against *bench-adjusted*
availability; a benched item does not count toward a kit, and
its bench reason names the procedure it blocks when it
returns late. Custodian (2)/Material Control (4): bench slots
are the scarce resource — AWP items compete for bench
attention exactly as heroes compete for facility slots; bench
dwell time is lead-time evidence. Section Chief (7): the
dismissal analogue is the disposition decision — an item whose
bench cost exceeds its value is proposed for
turn-in/cannibalisation with its invested history shown.
HAND OFF between shifts is a bench hand-off: what entered,
what left, what still waits and on what. Integrity: bench
state is a *third state* beside present/absent — the loop
that most directly protects "non-computable never shown as
zero": benched is neither available nor lost.

**Pre-test.** Nearest: T1, also T5. Interaction model DIFFERS
(roster/bench selection under a hard cap with dismissal
trade-offs, vs processing a work queue). Navigation DIFFERS
(a hub of scarce recovery facilities + roster, visited
*between* operations, vs an in-work queue surface).
Feedback-state DIFFERS (a persistent second condition axis
that does *not* reset when the primary one does, plus dwell
time; no admitted theme has a non-resetting condition axis —
T5's holes show absence, not recovering presence). Work loop
DIFFERS (operate → return degraded → allocate scarce recovery
→ rotate substitutes → operate). **PASS, 4 axes.**

**Sacrifice.** The clean binary: the register can never again
be just present/absent — every item carries a bench/condition
dimension that must be maintained, which costs entry effort
on every return; the Maintainer's return entry gets slower,
accepted as the price of availability being truthful. Also
sacrificed: any notion that a returned item is automatically
a usable item.

---

# Sweep C — Aviation / medical & field service / GIS

## DS-13. Sensed Clearance (the procedure that ticks itself)

**Loop.** (1) A condition is detected by the system, not
found by browsing — an alert raises its own procedure, in
priority order. (2) The crew performs the act on the real
control/object, not in the list. (3) The system senses the
new state: a sensed item changes colour/clears itself and the
procedure advances; the crew does not tick it. (4) An item the
system cannot sense stays visibly open, marked differently,
and must be manually ticked — sensed and asserted states are
never rendered the same. (5) Items not appropriate to this
phase are not deleted: they are **deferred** and automatically
resurfaced at the end of the applicable later procedure.
(6) When the last item clears, a STATUS summary generates
automatically — what is lost/inoperative, what remains; the
crew reviews status, not the raw list.

**Sources.** Boeing 777 FCOM Non-Normal Checklist
Instructions, reprinted in an NTSB docket ("Closed loop
(sensed) checklist items change from white to green when the
action is taken. The pilot monitoring must 'check off' any
open loop (not sensed) items"; "in the electronic checklists,
deferred items are automatically added to the end of the
applicable normal checklist"):
https://eflight.com/accidents/DCA15FA185/docket/40450869?download=1
Airbus A380 ECAM handling card (FCOM DSC-31 / PRO-ABN, FCTM
AOP-30-30: "A sensed line turns white when done and the box
moves on; a line with a square (not sensed) is ticked with the
✓ pb after doing it"; STATUS "comes up on the SD by itself
after the last alert is cleared"):
https://www.preflightbase.com/pdf/en/a380-ecam-card.pdf?v=6ffe0b8856
Airbus A321neo ECAM card (an action line clears by itself once
the system senses the action; overflow items scroll up as
sensed items clear):
https://www.preflightbase.com/pdf/en/a321-ecam-card.pdf?v=8de17fb260

**Work it does.** Removes the bookkeeping act from the acting
act under time pressure and gloves-on workload; the operator
never spends attention proving to the software that he did
something the software can see itself, and nothing deferred
is silently dropped.

**Persona mapping.** Maintainer (1)/Custodian (2): a scan, a
container-close, a custody scan is the sensed act — it clears
itself; a visual count with no scan is an open-loop item and
looks different forever in the record (asserted, not sensed).
Supervisor (3)/Maintenance Control (5): deferral is a
first-class outcome — a shortage that cannot be actioned now
is deferred onto the applicable later list (next issue, next
receipt) rather than closed or left as free text. QA (6)/
Section Chief (7): the end-of-cycle STATUS is the hand-off
object — inoperative/missing/deferred, generated from cleared
and uncleared items, not authored separately. Integrity:
sensed vs asserted is a provenance distinction rendered in
the item state itself — the floor's basis discipline as a
feedback state.

**Pre-test.** Nearest: T2, also T4 — this is the
checklist-adjacent candidate, tested strictly. Interaction
model DIFFERS (completion is detected from the world, not
entered per line). Navigation DIFFERS (no walk, deck, or
user-chosen order; the alert raises and sequences the
procedure; phase-inappropriate items are removed and
re-inserted later by the system). Feedback-state DIFFERS
(three states — sensed-cleared / open-unsensed /
deferred-to-later-phase — vs present/variance or card state).
Work loop is the one same-ish axis (a list worked to
completion), which the test permits. **PASS, 3 axes.**
Boundary condition, recorded for the generator: a version of
this loop with manual ticking throughout is a T2/T4 reskin
and must be refused; the pass rests on sensed completion +
alert-raised sequencing + phase deferral. Adjacency inside
this dossier: DS-2's scan resolves *identity*; DS-13's scan
(or sensor) registers *completion*. Different centres.

**Sacrifice.** Any item class that cannot be sensed or
scanned can never reach the strongest state — the tracker
accepts a permanently second-class "asserted" tier for visual
counts, and gives up the simplicity of one uniform tick.
**Hardware flag:** true sensing needs integration the static
app lacks; the portable form is scan-as-sense (scan = sensed,
typed = asserted). No connectivity needed.

## DS-14. Guarded Programming (library pick, derived value, tiered limits)

**Loop.** (1) The operator does not free-type the thing: he
selects it from a governed library, which loads its defaults,
units, and limits. (2) He enters parameters in the library's
fixed order; the system computes the **derived value** (dose
from rate × concentration × weight) and shows the derived
value, not just the inputs. (3) Each entry is compared live
against two tiers: soft limit — proceed only after an explicit
override acknowledgement, which is logged; hard limit — entry
cannot proceed at all, reprogramming is the only path.
(4) A final review state presents all parameters and derived
values together; only from there can the operator commit/
start. (5) Every override, breach attempt, and start is
written to a quality log separate from the operational record,
for later review of the library itself.

**Sources.** BD Alaris Guardrails Safety Software (drug
library with concentrations, min/max dose and weight limits,
hard and soft alert settings per care-area; worked example
where the pump "did not allow the user to start the infusion
where the morphine dose entered… was 100 times more than the
hard limit"): https://www.bd.com/en-uk/products-and-solutions/products/product-families/bd-alaris-guardrails-safety-software-for-the-bd-alaris-plus-platform
JMIR Human Factors study of 1,183 BD Alaris pumps (soft
limits warn and can be overridden only after the advisory is
acknowledged; hard limits require reprogramming a safe dose;
all breaches recorded in the CQI log):
https://humanfactors.jmir.org/2019/3/e14123
FDA, Infusion Pump Risk Reduction Strategies (verify
programmed dose/rate/volume; independent double-check by a
second clinician for high-risk medications):
http://www.fda.gov/MedicalDevices/ProductsandMedicalProcedures/GeneralHospitalDevicesandSupplies/InfusionPumps/ucm205406.htm

**Work it does.** Catches the catastrophic decimal/unit/
transposition error at the moment of entry, in proportion —
annoyance for the unusual-but-possible, impossibility for the
dangerous — while auditing where the library's limits are
being fought, so the limits improve.

**Persona mapping.** Custodian (2): issue quantities and
counts are selected from the register line (the library),
never free-typed item identity; on-hand-derived shortage is
computed and shown, not entered. Material Control (4): a
requisition quantity outside a soft band (above historical
usage, above on-hand + pipeline) requires a named override
reason, logged; an arithmetically impossible quantity
(negative, over a hard ceiling, duplicating an open
requisition for the same line) is a hard stop, not a warning.
Supervisor (3): the pre-commit review sheet is the
receipt-verification moment — all fields plus derived shortage
and lead time together, commit only from review. QA (6): the
override log is a distinct readable stream — who overrode
which soft limit, why — provenance without a second system.

**Pre-test.** Nearest: T6 Grammar Refusenik, also T7.
Interaction model DIFFERS from T6 (selection-from-library plus
ordered parameter entry with live computation, vs a minimal
free grammar) and from T7 (entry is interlocked and
sequential, not a freely editable staged sheet).
Feedback-state DIFFERS from both (tiered, proportional
feedback — pass / soft-override-logged / hard-block — plus a
continuously computed derived value; T6 refuses or accepts,
T7 blocks on stale base). Work loop DIFFERS (pre-commit
verification of a consequential quantity ending in a distinct
start act; T6's loop is entry hygiene, T7's is edit staging).
Navigation is the same-ish axis (single-subject focus).
**PASS, 3 axes.**

**Sacrifice.** Speed and expert freedom: routine in-band
entries gain nothing and still pay the library-pick and
review steps; unusual legitimate quantities are taxed with
override friction by design. The library must be authored
and maintained — in the tracker the library is the register
itself, bundled in the static package, so no connectivity is
needed at use time.

## DS-15. Prompt–Measure–Pace (the device talks, the hands work)

**Loop.** (1) The device issues exactly one prompt — voice
first, screen second — for the next physical act. No menu, no
overview. (2) The rescuer performs the act, hands off the
device. (3) The device measures the performance itself
(rhythm, compression rate and depth) for a fixed interval,
pacing the work with a metronome while it measures. (4) The
device, not the rescuer, makes the judgement call (shockable /
not shockable) and announces the next state, for a timed
period. (5) On timer expiry the device re-measures and the
cycle repeats until a termination condition. The event log —
times, analyses, shocks — is recorded by the device as a
by-product; the rescuer records nothing.

**Sources.** ZOLL AED 3 Operator's Manual (audio and visual
prompts guide the rescuer through a resuscitation sequence;
automatic ECG analysis advises shock or not, then prompts CPR
for a pre-configured period; Real CPR Help gives corrective
rate/depth prompting and an active metronome):
https://www.zoll.com/-/media/product-materials/product-manuals/aed3/44-ind/9650-003750-44-sf_a.ashx?sc_lang=en-us
ZOLL AED 3 Administrator's Guide (after a CPR period the AED
automatically re-initiates ECG analysis; Real CPR Help
detects compression rate and issues prompts based on measured
depth against the 2–2.4 inch guideline; metronome at a
minimum 100 compressions/minute):
https://zoll.com/-/media/Product-Materials/product-manuals/aed3/01-en/9650-000752-01-SF_T.ashx

**Work it does.** Makes a rare, high-stress, low-training
task performable by a layperson by removing navigation,
decision, pacing, and record-keeping simultaneously — the
human supplies only hands and presence.

**Persona mapping.** Maintainer (1) in gloves/field
conditions: the one-prompt-at-a-time, no-overview form is the
extreme case for a count or container audit in bad conditions
— prompt names the next container/shelf; measured response is
scan/count; pacing is the system's. DECIDE is deliberately
removed from the field persona and held by authored procedure
— matching Maintenance Control (5) authoring priorities the
field executes. RECORD: the log is a by-product of doing,
timestamped by the device — the model for custody events that
should never require a separate clerical act. Custody
Holder (9): a guided, judgement-free receipt-confirmation
loop is the only form a boundary user with no training and no
system access can be asked to run.

**Pre-test.** Nearest: T4 Field Card, also DS-13. Interaction
model DIFFERS from T4 (prompts are spoken and timed; ears/
hands; screen secondary — T4 is a visual card). Navigation
DIFFERS (no deck, no browsing, no going back; time and
measurement advance the sequence). Feedback-state DIFFERS
(continuous measured quality feedback *during* the act —
"push harder", metronome pace — not a state shown after an
entry). Work loop DIFFERS (perform–measure–re-prompt on a
timer, terminating on a device-judged condition). Against
DS-13: there a skilled crew works a displayed procedure; here
an unskilled operator is paced in real time. **PASS, 4 axes.**

**Sacrifice.** Overview, autonomy, and expert speed: the
operator can never see the whole job, skip ahead, or work out
of order; an expert is actively slowed to the prompt cadence.
**Hardware flag:** true measurement (depth/rate sensing)
needs device hardware the static app lacks; the portable
residue is one-prompt sequencing, timed work intervals, and
by-product logging. Voice prompts work fully offline.

## DS-16. Delta Sync with Conflict Files (baseline, change-set, named conflict object)

**Loop.** (1) A baseline package is taken offline — a bounded
dataset at a named version; all work is done against the
local replica, nothing is live. (2) Every act is recorded as
a **delta** against the baseline (insert/update/delete), not
as a new copy of the whole; the replica always knows and
displays its count of unsynced deltas. (3) On reconnection,
sync is pull-then-push: download others' changes, then upload
the local change-set. (4) Collisions sort mechanically:
non-overlapping edits merge automatically; overlapping edits
resolve by a pre-declared policy — last-in-wins overwrites
silently, **or** the losing edit is preserved as a **conflict
file**, a first-class object naming the feature, the other
editor, and the version. (5) Conflict files are worked later,
by a named resolver, in a separate loop from collection;
until resolution, both versions exist and nothing is silently
lost under the conflict-file policy.

**Sources.** Esri Field Maps documentation (download map
areas, work disconnected, sync to make changes available; the
Sync panel shows the edits made; the maps list shows the
number of unsynced local edits per area; auto-sync every 15
minutes when connected):
https://doc.esri.com/en/arcgis-field-maps/12.2/use-maps-ios/sync.html
NWCG Secure Incident Information, US federal wildland-fire
GIS standard (offline editing in ArcGIS uses "last in, wins"
at the feature level — if two users edit the same feature,
even different attributes, the second sync overwrites the
first): http://www-nwcg.fs2c.usda.gov/publications/pms936-1/secure-incident-information
Mergin Maps documentation, Lutra (synchronisation compares
GeoPackage layers with Geodiff to produce inserted/updated/
deleted entries; conflicts that can be solved automatically
are merged; the same value modified in different copies "are
written to a conflict file that can be resolved later"):
https://merginmaps.com/docs/manage/synchronisation/
Mergin Maps, recovering missing data (conflict files appear
in the project folder named e.g. `survey_polygon (edit
conflict, sarah v4).json`, identifying user and version;
resolved manually or semi-automatically in QGIS):
https://merginmaps.com/docs/manage/missing-data/
QFieldCloud documentation (offline editing on a local
GeoPackage copy; only modifications applied on sync; conflict
handling configurable between Last Wins (default) and flagging
for manual resolution): https://docs.qfield.org/get-started/tutorials/advanced-setup-qfc/

**Work it does.** Lets many disconnected workers edit one
dataset for days without coordination, while making the
collision policy an explicit, pre-chosen property of the
dataset rather than an accident of who syncs first.

**Persona mapping.** Gated-side Operator (8) — this candidate
is aimed at him: rebuild from an offline package = take a
baseline; his returned package is a change-set against that
baseline; every divergence from the meanwhile-updated register
is either auto-mergeable (different lines) or a conflict
object, never an overwrite. Custodian (2)/Maintainer (1): two
counts of the same container taken offline in parallel
produce, on return, a per-line conflict object naming both
counters — the mechanical cure for divergent counts that
preserves both bases. QA (6): conflict files are provenance
made tangible — the losing version retained with author and
version, auditable without a second system. Integrity: the
loop forces the programme to choose, per population, between
last-wins (fast, silently lossy — flagged by NWCG as deleting
the first editor's work) and conflict-file (lossless, resolver
labour owed). That choice is itself a seed-level decision.

**Pre-test.** Nearest: T9 Common Picture, tested strictly.
Interaction model DIFFERS (the user works a replica lifecycle
— baseline → delta → sync → resolve — not a map; the cycle
runs identically on non-spatial tables in Mergin/QField).
Navigation DIFFERS (home is the package/version/unsynced-delta
list, not markers and radials). Feedback-state DIFFERS (state
is per-replica and per-delta: baseline version, N unsynced,
conflicted-with-author-and-version; not tri-state overlay
visibility). Work loop DIFFERS (T9 assembles a package to go
out; this loop's centre is the *return* — reconciliation of
divergent replicas; assembly is step 1 of 5). Against T3:
append-only within one store vs divergence and merge across
stores. **PASS, 4 axes.** **Family note (generator's
instruction):** DS-10 (Fulcrum outbox) and DS-16 are one
family with two sources. DS-10's centre is the *debt state*
carried on the device (badge, per-record error, media-pending)
with field-wise merge; DS-16's centre is the *reconciliation
object* (baseline, change-set, conflict file) and the
per-population collision policy. Originate them as one seed
family with both centres named, or as two seeds that cite
each other as nearest adjacency — not as two independent
discoveries.

**Sacrifice.** Immediacy and single-truth: under the lossless
policy the register is knowingly divergent between syncs and
someone owes resolver labour; under last-wins it is knowingly
lossy. There is no third option, and the loop makes the
programme say which. **Connectivity flag:** the source cycle
presumes periodic reconnection and, in Mergin/QFieldCloud, a
server/cloud account; the portable form on government
computers is file-based package exchange (baseline out,
change-set back, conflict objects as files), sync as a manual,
deliberate act.

## DS-17. Blocked Closeout with Follow-On Spawn

**Loop.** (1) The technician attempts closeout — closeout is
a distinct act, not the last field of the job. (2) The system
evaluates all closeout preconditions and, if any fail, refuses
closure while **naming each blocker in place** (form,
signature, equipment record, unscheduled sold work) — refusal
is a list of owed acts, not an error. (3) The technician
either clears the blockers and closes complete, or **closes
incomplete**: a reason is mandatory, and the incomplete
remainder converts on the spot into a follow-on task (a clone
in Draft) — incompleteness is never a status, it is a new
owned job. (4) The closed task passes to a reviewer, who
accepts it or sends it back with a request for information;
send-back reopens the same task for the same technician.
(5) The parent work order has no close button of its own: it
closes automatically when, and only when, every child task is
closed.

**Sources.** ServiceTitan Field Mobile help (completing a
work order requires required forms, finalised invoice, and
customer signature; blockers are listed — required form
unfilled, signatures not collected, equipment details not
entered, sold estimate not converted — and the app "will
indicate what's blocking completion"):
https://help.servicetitan.com/commercial/docs/complete-a-job-with-the-servicetitan-field-mobile-app
ServiceTitan job documentation handoffs ("the app will
indicate what's blocking completion: required forms not
filled out, required signatures not collected, or required
equipment details not entered"):
https://help.servicetitan.com/docs/manage-job-documentation-handoffs.md
ServiceNow Field Service Management docs (a task closes as
Close Complete or Close Incomplete; closing incomplete
requires a closure note/reason, optionally creates a
follow-on task, and clones the task into Draft; closed tasks
go to a reviewer who can mark complete or send the task back
for more information; the parent work order closes
automatically only when all its tasks are closed):
https://www.servicenow.com/docs/r/australia/field-service-management/work-order-management/close-wo-wot-mobile.html

**Work it does.** Makes hand-off the enforced moment of
completeness: documentation debt cannot be silently carried,
deferred work cannot evaporate, and "done" at the parent
level is a computed fact about children, not a claim.

**Persona mapping.** Custodian (2) → Supervisor (3): an
issue/return shift or a receipt cannot close while custody
lines lack a basis, a shortage lacks a disposition, or a
duplicate identity is unresolved — the closeout names each
blocker on its line. Supervisor (3): receipt verification is
exactly the reviewer step — accept, or send back to the named
recorder with the missing information named; send-back is a
loop, not a rejection into the void. Material Control (4)/
Maintenance Control (5): closing a count or work period
incomplete (gear inaccessible, count interrupted) spawns the
follow-on (recount, AWP check) as a new owned item with the
reason attached, instead of leaving a half-finished record.
Section Chief (7): parent-level "all closed" is computed, so
the exception view can trust that an open parent means a named
open child.

**Pre-test.** Nearest: T7 Console, also T1. Work loop DIFFERS
from both (centred on a terminal closeout act with two exits
— complete / incomplete-converts-to-follow-on — plus a
reviewer send-back; T1 cycles a queue, T7 cycles edits).
Feedback-state DIFFERS (refusal is an enumerated blocker list
evaluated at closeout, vs T7's single stale-base condition at
save and T1's queue states). Interaction model DIFFERS
(closure spawns new work objects — the follow-on clone — and
parent state is derived automatically; neither T1 nor T7
creates work as a side-effect of failing to finish).
Navigation is the same-ish axis (role-scoped task lists).
**PASS, 3 axes.**

**Sacrifice.** There is no quick close: every hand-off pays
the full precondition evaluation, legitimate urgencies are
blocked by trivial missing forms, and incomplete closures
proliferate follow-on items that someone must triage. All
logic is local — no connectivity or hardware flag in the
static adaptation.

## DS-18. Logic-Driven Enumeration (the answer builds the rest of the form)

**Loop.** (1) The operator answers the current question —
questions present in authored order, but *which questions
exist* is not fixed. (2) The answer fires three mechanisms at
once: **relevance** (later questions/groups appear or vanish —
a vanished question's data is not stored), **calculation**
(derived fields fill themselves, including hidden fields the
operator never sees), **constraint** (an out-of-pattern answer
is refused at the point of entry, with its authored message).
(3) A repeat group spawns a fresh sub-form instance per
additional entity (per item, per defect) inside the same
record, each running the same machinery. (4) At submission,
validation re-runs over the whole record; submission is
refused and the operator is returned to the offending
questions — the form cannot be submitted in a state its logic
forbids. (5) The submitted record lands in a folder state
(sent / outbox if offline) distinct from drafts — completed
enumeration is a state change, not a save.

**Sources.** Esri Survey123 formulas documentation
(constraints restrict accepted input with a constraint
message; relevant expressions hide/reveal questions based on
previous answers; calculations populate fields and feed
relevance and constraints):
https://community.esri.com/en/discussion/898169/using-formulas-in-survey123
Esri Developer tutorial, "Create a smarter, responsive survey"
(conditional visibility via `relevant` — false = hidden and
data not stored; permanently hidden calculated fields; dynamic
logic controlling multiple aspects of form behaviour):
https://developers.arcgis.com/documentation/app-builders/low-code/tutorials/tools/create-smarter-responsive-survey/
Survey123 presentation, Esri via NEARC (form-centric data
gathering in XLSForm with constraints — "if false, an error
is displayed" — relevance — "if false, the question is not
asked" — calculations to pre-populate, and repeats for
multiple answers to the same group):
https://hosted-files.sched.co/fallnearc2022/1e/NEARC%20Survey123%20Connect.pdf

**Work it does.** Transfers the enumerator's judgement burden
into the form's author: a minimally trained collector cannot
ask the wrong follow-up, skip the conditional section, record
an impossible value, or submit a half-enumerated subject,
because the path itself is computed from his answers.

**Persona mapping.** Maintainer (1): a container enumeration
where "any shortages?" = yes spawns the shortage sub-form per
missing line (quantity, basis, custody) and = no spawns
nothing — the form's shape follows the gear's reality, and
entry stays faster than paper because inapplicable sections
never render. Supervisor (3): "receipt matches documentation?"
= no is a relevance trigger that reveals the blocked-procedure
field — the blocked list naming the blocked procedure becomes
a conditional section, not a free-text habit. Material
Control (4): lead time and AWP state are calculated derived
fields from dates and status answers — computed, never typed,
and never shown as zero when their inputs are absent (the
constraint layer can require the inputs or mark the derived
field non-computable). Section Chief (7)/QA (6):
submission-refusal validation is the guarantee behind the
exception view — every submitted record is known to have
passed the same logic, so exceptions are real exceptions.

**Pre-test.** Nearest: T4 Field Card, also T6. Navigation
DIFFERS from T4 (no deck to browse; the path is generated by
answers; questions that are not relevant do not exist for
this record; random access is deliberately impossible).
Interaction model DIFFERS (answering is also authoring — each
answer restructures the remaining form and writes derived
fields; T4 layers information over a stable card, T6 parses a
minimal grammar). Feedback-state DIFFERS (constraint refusal
at the moment of entry with an authored message, and
submission refusal returning the operator to specific
offending questions; neither T4 nor T6 validates a whole
record at a submission gate). Work loop shares one mechanism
with T6 (refusal of invalid input) at different scope —
per-answer pattern vs whole-record logic. **PASS, 3 axes.**
This is a form-logic loop, not a map loop; it does not collide
with T9.

**Sacrifice.** Overview and serendipity: the operator can
never see the whole instrument, notice a question the logic
wrongly suppressed, or record something the author did not
foresee a branch for; every authoring error in relevance
logic silently deletes a section of reality (data not
stored), so form authoring becomes a safety-critical act.
No run-time connectivity flag — the field app and XLSForm
logic run fully offline; authoring tools are desktop
software, installed once.

---

# Refused in this dossier

**RF-1. Grid-Tetris Packing** (Resident Evil 4 attaché case;
Escape from Tarkov stash). A grid where proportionally sized
items are moved and rotated to minimise negative space; nested
containers and deliberate packing friction. Sources:
https://bloody-disgusting.com/video-games/3658221/resident-evil-4-perfected-inventory-system-resident-evil-25/
and https://www.heiolenmarkus.com/blog/escape-from-tarkov-menu-ux-redesign
**FAIL — reskin of T5 Shadow Board.** Interaction model
(slot-grid manipulation), navigation (container grid), and
feedback-state (presence/absence in slots, holes as
information) all coincide with T5; only the work-loop framing
differs — 1 of 4 axes, below threshold. Adjacency: T5.

**RF-2. Radial quick-select wheels and map-marker/quest
trackers** (games sweep, multiple sources). **FAIL** — no
source found in the sweep separates their loop from T9 Common
Picture (map/marker home, tap-to-radial menus, tri-state
overlays) on ≥2 axes; quest-log objective trackers
additionally collapse into T1's queue on the work-loop axis.
Adjacencies: T9, T1.

**RF-3. Plain checklist flows and plain GIS map-first
collection** (sweep C, tested as classes). **FAIL as classes**
— a checklist whose items are all manually ticked in a
user-chosen order is T2's walk / T4's card with different
chrome; a map-first field-collection loop is T9. The two
aviation/GIS candidates that pass (DS-13, DS-18) pass only on
the named differentiators (sensed completion + phase
deferral; answer-generated navigation + whole-record
submission validation), and the generator should hold any
future checklist- or map-shaped seed to exactly those
differentiators.

**RF-4. Dispatch/queue systems as a class** (sweep A).
**FAIL as a class** — every dispatch/queue product examined
(ServiceTitan/ServiceNow job queues in their dispatch aspect,
CMMS work-order queues) resolves to a prioritised queue plus a
work surface, which is T1 Dispatch Desk's loop on all four
axes. The field-service products contributed candidates only
where their loop left the queue behind (DS-17's closeout,
DS-2's scan entry). No seed should be originated from "a
better queue."

# Domains that produced nothing admissible

No swept domain was wholly empty — each of the three sweeps
produced passing candidates. The empty results are at
sub-domain level, and are recorded so the next sweep does not
re-spend the effort:

- **Dispatch/queue systems** (professional software): nothing
  admissible; the class is T1's loop (see RF-4).
- **Radial menus and map/marker objective systems** (games):
  nothing admissible beyond T9 (see RF-2).
- **Grid-packing inventories** (games): nothing admissible
  beyond T5 (see RF-1).
- **Point-of-sale checkout as such** (professional software):
  no candidate — a POS checkout loop (tender, receipt, drawer)
  has no work to map onto in the tracker: no persona tenders
  payment, and its register-closing acts collapse into DS-17's
  closeout with less fidelity. The crib/checkout domain
  produced its admissible candidate only by leaving the
  checkout counter entirely (DS-5's sensed pull).

# Strongest three by persona fit

1. **DS-1 Blind Count Tribunal.** The register's standing
   disease is counts that are stale, anchored, or silently
   overwritten; this loop is the only candidate that makes the
   count itself independent evidence (blind entry, explicit
   zero, different-counter recount, tolerance-ranked
   adjudication) and it serves four personas natively —
   Maintainer counts, Custodian's basis discipline,
   Supervisor as difference analyser, QA's provenance. It
   encodes the integrity floor's blank ≠ zero rule as a loop,
   not a rendering rule.
2. **DS-12 The Bench.** The admitted set has no third state
   between present and absent; every persona who decides
   (Supervisor, Maintenance Control, Section Chief) is
   currently deciding against availability the register
   overstates. The Bench names the unavailable-but-present
   state, its recovery basis, and its dwell time — which is
   also the lead-time evidence Material Control cannot
   currently compute — and it is the strongest single
   protection of "non-computable never zero" in the dossier.
3. **DS-16/DS-10 Delta Sync / Outbox family.** Persona 8, the
   Gated-Side Operator, is the architecture's acceptance test
   and the only persona with no admitted theme's loop aimed at
   him. This family is that loop: baseline out, change-set
   back, conflict objects instead of overwrites, sync debt
   visible as state. It also cures the parallel-count
   divergence problem for personas 1, 2, and 6 as a side
   effect. Originate as one family, both centres named.

Close fourth: **DS-6 Wishlist Pin-Propagation** — the only
candidate that turns the Supervisor's Requirement Link (the
blocked procedure) into the organising object of the whole
register, and the strongest DECIDE-side seed in the dossier.

---

# Continuation — Sweep D (run of 2026-12-20 10:42 EST)

Domains priced this run, none in Dossier 1 or in the I/O register's
swept set (`io-behavior-gaps.md` §2): law-enforcement property and
evidence management; blood-bank / transfusion inventory; data-center
asset disposition (ITAD/DCIM); fire and EMS apparatus and equipment
checks. Admission pre-tests below run against every admitted theme
in `themes/catalog.md` as it stands at this run, T1 to T25, not only
T1 to T9 as in the original sweeps. Two candidates pass, one I/O
behavior is recorded in the behavior form, one domain is refused.

## DS-19. Reserved Allocation with Point-of-Use Match and a Condition Clock

**Loop.** (1) A unit is **allocated (reserved) to a named recipient**
before it moves: recipient identity, unit identity, and compatibility
group are entered at allocation, and the reserved unit is not
available stock for anyone else. (2) The reserved unit sits in a
remote, access-controlled store near the point of use; access is by
staff badge, and the store unlocks only the allocated unit's
compartment. (3) Retrieval starts two clocks: a **dereservation
date/time** after which the reservation lapses, and an
**out-of-condition time** measuring how long the unit has been out
of its required storage, with a warning when that time becomes
unacceptable. Expiry and an incomplete audit trail are also checked
at retrieval and warn in place. (4) At the point of use, issue is
not complete until a **four-way match** is scanned: the staff
member's own badge, the recipient's wristband/identity, the unit,
and the compatibility label attached to the unit. All four must
agree; any mismatch sounds an alarm and the use cannot proceed as
a matched use. (5) Only the completed point-of-use match changes
the unit's status from issued to used. (6) A reserved unit not used
is retrieved back and re-inspected before it returns to available
stock; a unit past its condition clock is not silently re-shelved.

**Sources.** GS1 UK / Royal Papworth case study, Haemonetics
BloodTrack (full vein-to-vein traceability; bedside scan of staff
barcode, patient wristband GSRN, unit, and compatibility label; "If
all details match the procedure is safe to proceed"; mismatch
alarms; status changes from issued to used on the bedside scan):
https://www.gs1uk.org/sites/default/files/Papworth_case_study_blood_tracking.pdf
FDA 510(k) summary, BloodTrack 4.1 (Courier controls access at
managed storage, records movement in and out, monitors time out of
refrigeration and warns when unacceptable, verifies expiry and
dereservation date, warns on an incomplete audit trail; Manager
allocates, records final disposition, reports expiry and movement
history):
https://webarchive.library.unt.edu/eot2008/20090117224950mp_/http://www.fda.gov/cber/510ksumm/k060041S.pdf
Peer-reviewed salvage study, BloodTrack Courier (crossmatched units
allocated to an intended patient, held in a remote theatre
refrigerator 24 to 36 hours, unused units retrieved and
re-inventoried; controlled access by identity card at differing
levels):
https://www.ovid.com/jnls/gjtm/fulltext/10.4103/gjtm.gjtm_38_18~salvage-of-red-blood-cell-units-using-remote-electronic

**Work it does.** Moves the correctness check from the issuing
counter to the moment and place of use, and makes a reservation a
real, expiring claim on a specific unit rather than a note that
stock exists. The two failure modes it kills are the ones a counter
issue cannot see: the right unit taken for the wrong recipient, and
a unit that left controlled conditions long enough ago that its
state, not its identity, is the problem.

**Persona mapping.** Supervisor (3) / Maintenance Control (5)
allocate a specific serialized item or kit to a named maintenance
event (the recipient), not to a person in general; the allocation
is the Requirement Link made a reservation. Maintainer (1) at the
gear is the point-of-use matcher: item, event/task card, holder
identity, and the item's own label must agree before use is
recorded, which is DS-2's scan with the destination added.
Custodian (2): reserved stock reads as reserved, never as
available, and a returned reserved item goes to re-inspection
(the Bench, T20) rather than straight back to available.
Material Control (4): dereservation is a computable release: an
allocation nobody used frees its unit on a stated date, so a
shortage list does not chase stock that is only nominally held.
QA (6): the audit trail's completeness is itself checked at
retrieval; an incomplete trail warns instead of passing silently.

**Pre-test (against T1 to T25).** Nearest: T13 Scan-to-Run,
T16 Discrepancy Desk, T10 Task Card. Interaction model DIFFERS
from T13 (a scan there resolves identity and opens work; here
four identities must jointly match at use, and no match means no
use, not an opened record) and from T16 (the desk adjudicates two
evidences before a boundary transaction; here the match is
mechanical, at the point of use, after issue, and its failure is
an alarm, not an interrogation). Feedback-state DIFFERS from
every admitted theme (a live condition clock and a dereservation
deadline ride on the reserved unit; no admitted theme carries a
time-out-of-condition state, and T20's Bench dwell is a recovery
basis, not an expiring validity). Work loop DIFFERS (allocate to
a named recipient, hold reserved in a remote store, retrieve
under clock, match at use, consume or return-to-inspection, vs
T10's stage-against-the-card and reconcile at close, and vs
T18's setpoint, which holds a quantity at a place for no named
recipient). Navigation is the same-ish axis (a store and a point
of use). **PASS, 3 axes.**

**Sacrifice.** Availability and slack: a reserved unit is
unusable by everyone else even while it sits idle, reservations
that lapse waste the retrieval and re-inspection work, and the
condition clock can condemn an item whose only fault is delay.
Four-scan matching is also the slowest issue form in the dossier,
paid on every use, not only on suspect ones. **Hardware flag:**
the source's locked remote fridge and condition sensing do not
transfer to the static build; the portable form is reservation
plus dereservation date, a recorded out-of-store start time with
its elapsed state computed on open, and scan-or-keyed four-way
matching with asserted (not sensed) identity where no label
exists, in T21's sensed/asserted distinction.

## DS-20. Retention-Clock Disposition (the custodian may not authorise)

**Loop.** (1) Every held item or case carries a **retention rule
by category** and an eligibility date derived from it; the date,
not a person's memory, starts the loop. (2) On eligibility the
system identifies the due set and routes a **disposition review**
to the people authorised for that case or item: the investigator
or officer researches and approves; the owner and, where required,
the court are notified. The evidence custodian who holds the item
**does not authorise its disposition**. (3) Notification is not
the act: the loop tracks the **response** (approve, hold, no
response), with reminders on a stated cadence (the cited agency
form: review notifications after 90 days) until a response lands.
(4) Only on authorisation does a disposition method become
available: return to owner with identity verified, destruction,
sale/auction, or conversion to agency use, each as its own
recorded act. (5) The physical disposal is documented separately
from the authorisation (destruction documentation, multi-person
verification where required), and the disposed item stays
searchable in the audit trail with its full custody history
attached. (6) Items nobody responds for stay in the due set and
age visibly; the backlog is a standing, measured queue, not a
periodic purge project.

**Sources.** Evidence Management Institute / Tracker Products,
disposition process (six steps: eligibility, identification,
research, notification, authorization, physical disposal;
"Evidence custodians should not authorize disposition. Officers
and investigators need to research and approve it."; notification
must reach the authorised decision-maker and "the thing is
getting the response"; disposition methods return, destruction,
auction, conversion):
https://evidencemanagement.com/evidence-management-disposition-process-and-case-study-webinar-part-1/
Tracker Products, Automated Disposition (configurable retention
rules by category, automated disposition notifications routed by
role and case type, digital approvals, destruction documentation,
multi-person verification; agency report that after 90 days
officers and custodians get notifications to review):
https://trackerproducts.com/automated-disposition/
Tracker Products, clearing a backlog with automated disposition
(manual form priced: custodian pulls aging records, cross-
references outcomes, notifies, waits for a response, files
paperwork, schedules a purge; the automated form ties case
status, retention rules, and approval routing into one loop with
timestamped actions):
https://trackerproducts.com/clearing-evidence-backlog-automated-disposition/
Porter Lee, Crime Fighter BEAST (independent corroboration of the
same domain form: disposition by expiration date defaulted from
the statute of limitations or set per case, lists printed by
expiration range, form letters to owners and investigators):
https://www.porterlee.com/Documents/pdf_files/unique%20features%20pol.pdf

**Work it does.** Attacks the accumulation failure: stock that
nobody owns a decision about grows forever because the person
holding it is the one person not allowed to decide it, and no
clock forces the question. The loop supplies the clock, the
routing, and the response-chase, and it separates three acts the
tracker currently conflates in its unwritten lifecycle: holding,
authorising an exit, and physically performing the exit.

**Persona mapping.** Custodian (2) is the identifier, never the
authoriser: the due set is generated for him, his act is to
present the item and its history. Section Chief (7) and
Maintenance Control (5) are the authorising side for survey and
disposition decisions, receiving a routed review with the item's
provenance, not a verbal request. Material Control (4): a held
item awaiting disposition authorisation is a named state with an
age, distinct from AWP and from available stock. QA (6):
disposition is auditable end to end (eligibility basis,
notification, response, authorisation, disposal document, all
timestamped, the disposed record still searchable). Gated-Side
Operator (8): the retention rule set is category data carried in
the package, so eligibility computes identically on the gated
side. This candidate is the loop form of the I/O register's
IO-14 lifecycle gap (surveys/dispositions stand as schema with
no act); it supplies the act's shape, it does not cure the
served-layer gap.

**Pre-test (against T1 to T25).** Nearest: T23 Blocked Closeout,
T14 Action Fork, T8 Docket. Work loop DIFFERS from all three
(a retention clock originates the work with no human act; the
work is then researched and authorised by a party other than
the holder, and the physical exit is a separate documented act
after authorisation; T23's closeout is attempted by the worker
and refused on blockers, T14's action is forked deliberately by
an inspector, T8's decision is taken on the item by the decider
in one sitting). Interaction model DIFFERS (role-separated
routing in which the initiating persona is barred from the
authorising act, and the operative verb for most of the loop is
chasing a response, not entering data). Feedback-state DIFFERS
(eligibility countdown, response state per routed reviewer, and
backlog age as standing measures; no admitted theme's state is
driven by a retention date). Navigation is the same-ish axis
(a due queue resembles a work queue). **PASS, 3 axes.**

**Sacrifice.** Speed of exit and custodian autonomy: an item
everyone present agrees should go still waits for its routed
authoriser and its response window, and unresponsive authorisers
become the visible bottleneck the loop cannot clear by itself.
Retention rules must be authored per category and kept current;
a wrong rule manufactures either premature eligibility or a
permanently silent backlog.

## Behavior section — input/output behaviors from Sweep D

**DB-1. Per-serial disposition certificate reconciled exactly-once
(ITAD / data-center decommissioning).** Behavior, not a theme
loop. In data-center decommissioning the register is frozen and
reconciled rack by rack, each asset is assigned a sanitization
level (NIST SP 800-88 Clear / Purge / Destroy, keyed to whether
media leaves organisational control), every custody handoff is a
two-party signed manifest entry against a numbered seal, and the
project closes only when a per-serial certificate (serial, media
type, method, standard, date, operator, witness, verification
result) exists and **every asset in the reconciled register
appears exactly once with a final state**. Sources: Full Circle
Electronics, decommissioning best practices (stage-gated
sequence; reconciled master register linking owner, retirement
approval, data disposition decision, custody history, and final
destination; serialized chain of custody and certificates):
https://blog.fcelect.com/best-data-center-decommissioning-practices/
and the R2v3/NIST 800-88 handling SOP (two-party signatures at
each dock transfer, seal number on the manifest, item-by-item
reconciliation at receipt, certificate contents per serialized
item):
https://manuall.app/library/junkremoval-data-center-ewaste-nist-800-88-r2v3
Disposition sketch: **export/output form, with a served-layer
gap.** As an output it is the disposition/turn-in packet the
tracker must produce when a population is surveyed out: one
certificate line per serial, method and authorising basis named,
reconciled against the register so a missing or duplicated line
refuses the packet. As a theme it is refused: its closing rule
(every child certified, then the parent closes) is T23 Blocked
Closeout's computed-parent rule, and its manifest acts are
custody acts already priced in the I/O register (IO-18), so it
fails the structural-difference test as a loop and stands as a
behavior only. Personas: P2, P4, P6, P7. Sacrifice named, as a
behavior must carry one: batch-level paperwork is refused, so
disposal of a large population pays per-serial documentation on
every line, including lines of no individual value.

## Domains swept and rejected in Sweep D

- **Fire and EMS apparatus / equipment checks** (PSTrax and
  Vector-class products). Swept in full. Its loops resolve to
  admitted ground on every axis tested: a failed check alerting
  and auto-routing a work order is DS-3 / T14 Action Fork with
  DS-17 / T23 closeout; scheduled recurring checks by apparatus
  are the I/O register's IO-09 cycle-count programme and
  T11 Audit Programme's scheduling leg; par-level and expiration
  alerts are T18 Setpoint and IO-04. One residue was priced and
  refused as below threshold: a check interrupted by a call
  resumes where it left off, which is a session-persistence
  property of T7 Console's staged work and of count sessions
  generally, a fold-level property, not a loop. Sources:
  https://landing.pstrax.com/all-modules-fire and
  https://www.fireapparatusmagazine.com/fire-technology-innovation/better-apparatus-and-equipment-checks-save-time-money-and-lives/
  **REJECTED, adjacency T14/T23/T11/T18 named; do not re-sweep
  as a domain.** Its controlled-substance dual-authentication
  handoff is the pharmaceutical domain already swept in the I/O
  register, not new evidence.
- **Data-center DCIM as a theme source.** The rack/asset
  register, dependency map, and capacity views resolve to
  T9 Common Picture (spatial home) and T3-class register
  reading; no loop distinct from the decommissioning behavior
  at DB-1 was established. **REJECTED as a theme domain; its
  one admissible residue is DB-1 above.**
- **Law-enforcement evidence intake as such** (sealed bag,
  barcode, locker assignment) was priced separately from
  DS-20 and refused: scan-to-locker intake is T13 Scan-to-Run's
  identity resolution with a custody act, one axis at most.
  Only the disposition half of that domain (DS-20) passes.

## Sweep D result

2 new admissible candidates (DS-19, DS-20), 1 I/O behavior
recorded (DB-1), 2 domains rejected with reasons (fire/EMS
apparatus checks; DCIM as a theme source), 1 sub-domain refused
(evidence intake). Domains now priced across Dossier 1 and the
I/O register that remain open for later runs include, by this
run's own origination: commercial rental-equipment fleet
turnaround (inspection, damage charge-back, and rent-ready
staging), maritime and shipboard locker/damage-control
inventory, archive and records-center box retrieval under
retention (adjacent to DS-20, priced before any sweep so the
adjacency is tested, not assumed), and veterinary and animal-
facility controlled inventory. None of those four was swept in
this run and no claim is made about them either way.
