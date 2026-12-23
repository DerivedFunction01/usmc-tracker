# Flow and Navigation Design of Record: usmc-tracker

## Findings first

The tracker programme has never had a whole-flow design.
It has a correction plan that grades 47 components and
deliberately specifies no redesign past the direction its
grading basis gives; a layout proposal that settles the
tree and no component's form; a making plan that settles
the instruments; and a checkpoint line whose flow was
inherited, not originated. The seed and persona comparison
(2026-12-21) graded that inherited flow against the
programme's own seeds and found eleven of twenty-four
elements degraded and three never built, including one
persona's entire loop. This document is the missing act:
the flow and navigation design, authored from the seed
corpus the way Steam v2's shell was authored from its
research before it was built. The owner adopted it as
the flow and navigation design of record on 2026-12-21.
It is the target the correction passes build to and the
grading basis for future checkpoints in their flow and
navigation legs.

The design in brief:

- **The shell is T7 Console's.** A role-scoped shell
  standing around every surface for the whole session,
  organized around the operator's work, its home
  projection the destination model stating what needs
  work before the operator chooses anything (T7
  commitment 1; Steam patterns P1 to P14 as its extracted
  behavior).
- **The navigation model is Lane B's cured model,
  restored whole:** 26 destinations in seven groups named
  for the operator's work (Home; Find; Record; Decide;
  Plan; Hand Off; Audit), rendered from one model as a
  desktop rail and a phone bar-plus-drawer (Lane E's
  form), rows carrying served counts and positive-only
  exception badges (T7 commitments 2 and 4; Steam P3,
  P4). A destination earns its rendered row when a served
  surface stands behind it (Steam P14); the model of
  record carries all 26 from adoption.
- **Home is the destination model stating its state,**
  with T1's decision queue as its lead Work destination
  and as the scoped home of the deciding personas; the
  analytics dashboard becomes a destination inside the
  model, not the home and not a tab axis inside Home
  (SN-04's pick, adopted; SN-05's cure).
- **Every persona's primary loop is stated end to end**
  in section 5, with its acts-to-complete economy under
  this design against the current face's, each figure
  sourced. The largest single change: the Expediter's
  loop (F8), which has no flow on the current base at
  all, is designed whole as T8's docket on the served
  decision act (SN-11).
- **The surface flow forms are the seeds' forms,**
  stated per class in section 6: queue, advance,
  singular, spatial, match, the decide forms, intake,
  output, and the working-state form. Editing is staged
  in sheets over the surface (Steam P5, P6); a
  consequential change is a staged set with a preview
  (Steam P11); nothing posts silently (T25).
- **Orientation is a designed surface form** (section
  7): per view class, the axis the content needs, and
  the standing forms in order: request-or-force
  landscape; simplified controls and display in the
  constrained axis; the zoom popup.
- **State and consistency are laws, not habits**
  (sections 8 and 9): every surface carries its empty,
  loading, error, no-pack, narrow, and wide states as
  designed states (FC-24), and one model carries one
  form per act across surfaces (T7 commitment 2 read as
  the consistency rule the IC census applies).

What this design is not: it is not a correction, a
claim, or a verdict. It specifies target forms. The
correction plan's passes still grade every component
against its evidence; where this design settles a
component's target form, the pass grades the build
against the design, and the claim that corrects it
rides the design as its direction. The owner ruling
recorded in section 11 adopted the design whole on
2026-12-21. Adoption settles the target only; it lifts
the code-edit pause for no component, whose four lift
conditions still govern.

## 1. Source base and decision discipline

The design's sources, read at the source:

- The theme records T1 to T27 and the themes catalog
  (webapp-loop/themes/), including the finalist
  standings (T1, T2, T4, T5, T7, T9 standing as
  finalists or in the staging pool as the catalog
  records; T3 rejected at C4 and not used as a form
  source except where its refusal is itself the
  evidence).
- The UX research dossier (webapp-loop/
  ux-research-dossier-1.md): candidates DS-1 to DS-24,
  behaviors DB-1 to DB-5, refusals RF-1 to RF-4.
- The specimen comparison and its fold
  (specimen-comparison.md; webapp-loop/
  specimen-comparison-fold.md): 37 specimen products,
  and the fold's filed gaps IO-30 to IO-35, SF12, SF13.
- The flow-criteria dossier (webapp-loop/
  flow-criteria-dossier.md): FC-01 to FC-24, each with
  its published source and decidable form.
- The persona set (personas.md): P1 the Maintainer, P2
  the Custodian / TCP Coordinator, P3 the Work Center
  Supervisor, P4 Material Control / the Expediter, P5
  Maintenance Control, P6 QA / the Programme Auditor,
  P7 the Section Chief, P8 the Gated-Side Operator, P9
  the External Custody Holder (a boundary, not an
  account).
- The seed and persona comparison (webapp-loop/
  seed-persona-navigation.md) and the gap register's
  sections 10 and 11 (SN-01 to SN-13; IC-01 to IC-08).
- The representation alternatives (webapp-loop/
  representation-alternatives.md) where an RP row
  carries a flow form; the home-defect register's
  corrected shell form and the Lane A to E cure records;
  the Steam emp shell pattern sheet (webapp-loop/
  steam-emp-shell-patterns.md, P1 to P14).
- The adapter audit's corrected boundary (C1 to C6) and
  the contract backlog, where a flow form depends on a
  served act (CB-SF2, CB-SF5).
- The zoom and orientation account (webapp-loop/
  zoom-orientation-account.md): criteria FC-25 to
  FC-31 and the census of the current face, filed as
  the gap register's section 12 (ZP-01 to ZP-06);
  section 7's reconciliation adopts its rule.

Decision discipline, in the Steam v2 record's manner:

1. Every design decision names its seed or criterion
   source on its face, in parentheses at the decision.
2. A decision no seed supports is marked **derived**,
   stated as a composition or an inference, and priced
   as a risk in section 10's register of derived
   decisions. Nothing is silently invented.
3. Where seeds conflict, the conflict is stated and
   the pick named with its reason (section 10). The
   losing form is recorded, not erased; several losing
   forms stand inside the design in a subordinate place
   (the walk inside the board; the queue inside the
   model home).
4. A stand-in carried on its face as what it is stands;
   the design grades claims, not stand-in content (the
   stand-in rule, owner ruling 2026-12-20 23:31 EST).
5. The design is population-agnostic (making plan R1):
   populations enter as packs and data; no population's
   name appears in a form, a group, or a destination.

## 2. The shell

The shell is one, and it is the product's home (T7
commitment 1). It stands around every surface for the
whole session. Its form is the home-defect register's
corrected shell, which this design adopts whole as the
shell of record:

- **Identity line (permanent, one line):** the
  application's name as the loaded population states it
  (Lane E's identity cure: the title served from the
  loaded pack, population ahead of application name;
  the no-pack state reads the neutral name and states
  the absence as a state, never as instruction prose).
  The pack chip beside it is a state element: which
  population, how many items, or that none stands
  (Lane A; RP-15's form at phone width: population name
  and item count as separate elements, standing at
  every width).
- **Destination zone (permanent):** the grouped
  destination model of section 3, as a rail on desktop
  and as a compact bar plus drawer on phone. Search
  stands at this zone's head, labelled "Search" (Lane
  A's relabel; the platform's key hint served only
  where the platform carries the key, RP-16).
- **Work zone (the majority of the face):** the surface
  itself. On spatial and asset surfaces this zone is a
  viewport with a contextual inspector in the CAD form:
  palettes and properties belong to the selected object
  and the current tool, and stand only while they do
  (corrected shell; RP-105, RP-108, RP-117).
- **Contextual zone (appears with its state, clears
  with it):** the divergence warning, the unsaved-work
  standing (Steam P12: in-progress work is journaled
  and its unsaved state is a shell-level fact), the
  asset-wanted list. Exception counts stand while
  positive; they do not fade (the corrected shell's
  named conflict ruling: Steam governs over games HUD
  fade discipline).
- **Behind an intentional open:** pack import and
  export (the Packs panel, whose first-run form is
  Lane C's: the import acts alone in the no-pack state,
  no dead controls, no operator field solicited ahead
  of any act), storage detail compacted to state
  lines, output and message history, and the settings
  surface (section 3.6).
- **Nowhere:** a generation badge, an architecture
  explanation, a posture subtitle, a preference toggle
  restating an OS default, a mode showcase (the
  corrected shell's Nowhere list; Lane A's cures). A
  shell element with no zone has no standing.

The shell carries no second navigation axis. There is
no mode switcher (Lane A struck it whole; SN-05 records
its survival as a tab axis inside Home on the current
base, and section 4 retires that axis). A destination's
surface never depends on chrome state it does not show
(home-defect register N5).

Role scoping: the destination model is composed per
persona scope from the operator's role record (Steam
P2, transferred as persona scoping per the pattern
sheet's own non-transfer note: role here is a persona
the operator works as, not an authenticated tier).
What a persona cannot act on does not appear in its
navigation; a deciding persona (P7) sees decision
surfaces and no entry surfaces (T7 priced check 5, the
integrity floor's role-truth rule expressed as
navigation). Lane B recorded the standing limit: no
role state exists in the current application and none
was invented there; this design states persona scoping
as the model's form, and the role record it reads is a
served fact the correction for CP-03 must stand up or
the scoping stands unexercised, recorded as such.

## 3. The navigation model

### 3.1 The destination model

The model of record is Lane B's cured model, composed
under T7 commitment 2 (one grouped destination model
composed for the tracker's personas; every destination
at most two acts from the home projection; a
destination with no served surface behind it earns no
row):

- **Home** alone.
- **Find:** Register, Place, Plates, Identify, Media.
- **Record:** Sessions, Events, Scan, Intake.
- **Decide:** Tribunal, Closeout, Targets.
- **Plan:** Priority Matrix, Loadout, Guardrails, Logic
  Form, MMP, Work Pkgs.
- **Hand Off:** Custody, Bench, Triage, Print, I/O.
- **Audit:** Audit Packet, Audit Programme.

Twenty-six destinations, seven groups, group names in
the operator's work vocabulary (FC-05: every label
predicts what lies behind it; IC-04's rule: a nav label
never shortens a destination's name, so the row reads
"Work Packages" as its surface does).

Against the current base this restores the twelve
destinations the checkpoint line folded away or dropped
(SN-01): Bench, Tribunal, Scan, Intake, Guardrails,
Priority Matrix, Loadout, Logic Form, Events, the Audit
Programme, and their kin, each re-standing as the
surface behind it stands (section 3.2).

The analytics matter the current Home carries (Pareto,
pivot matrix, bay heat-map, horizon) is a destination
inside this model, not the home: it stands as the
Readiness destination under Plan, beside the Priority
Matrix it reads from (seed-G's Readiness Ops form,
carried as a destination; SN-04, SN-05). The spatial
graph is Place's matter and stands inside Place
(RP-117); Media Mappings is Media (IC-03: one matter,
one destination, one name).

### 3.2 Row admission: the model is fixed, rows render as surfaces stand

Two seed rules pull against each other, and the design
states both. Lane B's model carries all 26 destinations
now. Steam P14 rules that a destination exists in the
model only when a surface stands behind it; a planned
surface earns its row when it exists, not when it is
drawn (T7 commitment 2 carries the same rule).

**Pick:** the model of record carries all 26
destinations from adoption, as the design's statement of
what the navigation is. A destination's *row* renders in
the shell when its surface stands served behind it; a
destination whose surface does not yet stand is carried
in the model as a named, unrowed entry, visible in this
document and in the register, never rendered as a dead
row. The distinction is what lets grading separate the
two failure kinds the comparison found conflated: a
model that lost destinations (SN-01, a design defect)
and surfaces not yet built behind a sound model (the
contract backlog's walls, an act defect). This reading
is a **derived** reconciliation of the two seed rules;
its risk is priced in section 10 (an unrowed entry
rendered by mistake is a dead control, convicted by
the real-controls rule; the mitigation is that unrowed
entries exist only in the model record, never in the
rendered shell).

### 3.3 Forms at both widths

One model, two forms, one component lineage, so the
forms cannot drift (T7 commitment 2; Steam P1; the
consistency law of section 9):

- **Desktop:** a 216 px left rail, the grouped list
  standing open in headed groups, no collapse form
  (Lane E's cure under owner ruling N6, 2026-12-20:
  navigation never renders as chips, neither wrapped
  rows nor a horizontal scrolling strip, at any width).
  Each row carries its icon, its full name, its served
  count, and its exception badges as text; selection is
  stated by row state, not pill fill. Current location
  is computed once from the route against the model and
  shared by every form (Steam P1; FC-02: exactly one
  active indicator, and the surface heading matches the
  label that led there).
- **Phone:** the rail stands down; a compact bar
  carries the current destination's name and one open;
  the drawer behind it renders the same grouped list
  from the same component (Lane E's phone form; SN
  element N3, graded standing in the comparison, is
  this form's shape and the design keeps it). One open
  and one tap reaches any destination (P1's
  one-handed constraint, personas.md P1).
- No navigation element scrolls or wraps sideways at
  any width (Lane E's proof obligation, carried as a
  design rule; FC-06: destinations few, labelled, fixed
  in position).

### 3.4 Served values and attention badges

Rows carry the work's weight (T7 commitments 2 and 4;
Steam P3, P4; SN-03's cure):

- Register carries the loaded pack's item count; Home
  badges shortfalls; Place badges the unlocated count;
  each port surface's badge reads its own surface's
  standing state through the restore leg (Lane B's
  `useNavCounts` form: Events blocked, Intake
  undecided, Tribunal undispositioned, Closeout
  blocked, Guardrails open, Scan's standing captures,
  MMP's exception total).
- A badge renders only while positive (Steam P4). A
  value the backend cannot compute leaves its row bare,
  never a zero (Steam P3; the non-computable-never-zero
  rule at the navigation layer; FC-18).
- In the no-pack state no pack-derived value stands
  anywhere in the model (Lane B's E3 cure; Lane C's D2
  form on Home: the data basis stated on the face in
  both states).

### 3.5 Search and the command palette

Search is one act over one object model (specimen
form: Stripe's object-and-log search with the record
behind every result; Shopify's cross-type search; the
fold's IO-32 remainder is this design's obligation):

- The palette is the shell's jump and verb surface: it
  names destinations and records, and the acts of the
  surface it invokes (specimen verb maps: VS Code,
  Linear, Superhuman; Lane A's cure stands as its
  negative law: no mode commands, no commands the
  handler discards, no build codes or route fragments
  as operator text, RP-45; SN-06). Result rows take the
  Stripe form: the object's name as the element, its
  type as a separate badge, its destination as the hint
  (RP-43), served from the loaded pack (RP-44).
- Saved views are persisted queries over the one object
  model, never copies (Linear Views, Superhuman Splits;
  IO-32). A saved view is a destination the operator
  names, standing in the model under Find.
- Register's within-register search and Identify's
  fragment match stand as surface forms of the same
  model, not as separate search systems (the fold's
  standing forms, kept).

### 3.6 The settings boundary

Navigation and state stand in the shell; configuration
lives behind one intentional open (owner placement
ruling, 2026-12-20; Lane E's landed form):

- The settings surface carries appearance and polarity
  (the three-state DAY / DUSK / NVG direct selection;
  the field persona's mid-work moment is one open and
  one tap on the named state; the `?polarity=` deep
  link stands), motion (derived from the OS setting;
  a control stands only where it changes that
  derivation), and the operator stamp (the name an act
  stamps, solicited at the settings surface and at the
  export act that uses it, never at a panel head ahead
  of any act; Lane C's D1 form; an EDIPI is solicited
  nowhere).
- The scoped model is the design's target (IO-35's
  filed remainder; specimen form: VS Code's
  user/workspace scopes over an editable record): a
  settings record in scopes (operator, population),
  editable as a record, so a setting's standing is a
  served fact and not a control's residue. Until that
  record stands, the settings surface carries the
  controls above and the scoped model stands recorded
  as unexercised, not filled in by invention.
- Pack management stands behind the Packs open, not in
  settings and not in the nav bar (Lane E's census:
  the Packs button is state-serving and stays; its
  panel's form is Lane C's).

### 3.7 The Identify trigger

Identify is a standing shell act, not only a
destination (T1 commitment 2: a standing queue-head act;
T2 commitment 2: a fragment keyed at the counter
resolves to its place; T7 commitment 2: one act from
anywhere; SN-07's cure):

- One act from any surface: the palette entry and a
  chord in the shell's keyboard model (section 3.8)
  open it; on phone it stands in the compact bar's
  acts, one open away.
- A fragment (an etched number, a partial name, a
  scanned code) resolves into the item's singular
  record at its owning segment and into its place on
  Place, and joins the open session or walk at that
  stop where one stands (T2; T26's point-of-use form,
  section 6.5). It does not resolve onto a search
  surface and stop there (the current base's form,
  graded degraded at SN-10).

### 3.8 One keyboard model

One keyboard model, stated in the shell (IC-06's cure;
FC-17):

- The shell's chord map names the destination model's
  own destinations (the current base's chord system
  stands as the form, its indicator's misnaming cured
  by the model's own names).
- Surface key systems stand as named local extensions
  of the one model: Triage's guided keys (seed-G A1:
  j/k/b/u/d/x/s/z) and the MMP board keys are the
  model's extensions on their surfaces, documented in
  the palette's help scope, never as instruction lines
  standing on the face (RP-166, RP-184, RP-216: the key
  map is behavior, not face text).
- The main act of every surface is completable by
  keyboard alone, its shortcut shown beside its control
  or in its menu entry (FC-17).

### 3.9 Movement, deep links, and return

Movement is group to destination to singular and back
(T7 commitment 2):

- The singular record is segmented (Steam P7: Record,
  Containment, Lifecycle, History for an item or kit;
  the record's history is a segment, not a destination),
  switched in place; a deep link names a segment and
  lands inside it (FC-03's hierarchy rule for the trail
  where depth is meaningful).
- Return restores the work and the place (FC-07,
  FC-16; SN-08's cure): back, in-app or browser,
  returns to the surface's standing state (filter,
  scroll, selection, entered and staged work intact),
  to the queue at the position the re-formed queue
  gives (T1), back along the walk (T2). The fold line's
  restore cure (eleven ports re-reading their snapshot
  at open through the adapter) is the derivation for
  the state half; the design states return as a shell
  law, not a per-surface habit.
- An act in progress is journaled per population and
  survives being left (Steam P12; FC-16): a count
  session's unclosed lines, a staged receipt, a staged
  change set are standing facts the shell can state,
  and re-entry restores or explicitly offers restore.

## 4. Home: the decision projection

What a session opens onto is the programme's most
contested seed ground, and the design states the
conflict before its pick (section 10 carries it as
conflict C-1):

- T1: "There is no home separate from the queue": the
  session opens onto the decision queue, priorities
  carrying author and date.
- T2: the session opens onto the counter's place map
  with its open transactions.
- T9: "There is no home separate from the picture."
- T7: the home projection is the destination model
  stating what needs work before the operator chooses
  anything.
- Seed-G: the Readiness Ops dashboard (Pareto, pivot,
  heat map, horizon), carried whole by the checkpoint
  line as its home.

**Pick: T7's destination-model home.** The session
opens onto the destination model with its served values
and badges standing (section 3.4): the whole work's
state, stated before any choice, every destination at
most two acts away. The reason: the model home is the
only candidate every persona's loop can start from,
because every loop in section 5 begins by reading
standing state and choosing; the queue, the counter,
and the picture each serve one persona's loop first
and tax the others' arrivals.

Inside that pick, the losing forms stand in their
places:

- **T1's queue is the model's lead Work destination**
  (the hold board: holds and blocked events as
  dispatchable units, section 6.1), and for a persona
  whose scope is decision-only (P7; P5 in its deciding
  scope) the scoped home *is* the queue: their model
  leads with it and their first screen answers "what
  needs my decision" with nothing else pushed
  (personas.md P7's design pressure, in its own terms).
  This scoped form is a **derived** composition of T1
  and T7; its risk is priced in section 10.
- **T9's picture is Place's form** (section 6.4) and
  the spatial rendering of the board where a population
  carries geometry; it is one destination away from
  home, not the home.
- **Seed-G's dashboard is the Readiness destination**
  (section 3.1), its charts standing as that
  destination's views over the priority record, its
  drill-through landing on the named Register item as
  it does today (the one movement the current home gets
  right, kept).

Home carries no sub-navigation axis (SN-05): views
inside Home are the model's own statements, and any
matter that is a destination stands as a destination.

## 5. The persona loops, end to end

Each loop is stated as its flow across the model, with
its economy under this design against the current
face's. Economy is acts to complete the loop's primary
act, counted as the amended critic now measures it (the
operator-console profile reports one economy figure
beside scan efficiency, per persona loop). Current-face
figures are the seed and persona comparison's reads of
the checkpoint-015 base; design figures are the seeds'
own priced claims where a seed makes one, and are
marked as claims until a build discharges them.

### P1. The Maintainer (at the gear)

Loop: find at the point of use, record at the gear,
hand off by the session's close.

1. A fragment in hand (etched number, partial name,
   scanned code) fires the Identify trigger from
   wherever the Maintainer stands: 1 act (T1, T2, T7;
   section 3.7).
2. The match lands in the item's record segment and
   its place, and joins the open count or issue session
   at that line (T26: the match at the point of use,
   against the reserved allocation where one stands;
   DS-19's four-way match where the item is allocated).
3. The act (report missing or broken, draw, return,
   count the line) completes in the session's advance
   form or a staged sheet over the surface; nothing
   requires a desk, a mode, or a second surface
   (T2's advance; Steam P5).
4. Return is to the session at its next line, the
   shell's badges re-served (T7 commitment 3's rhythm).

Design economy: trigger to resolved item, 1 act from
anywhere; the loop's acts are the work's own acts.
Current face: Identify is a destination (1 act desktop,
2 phone) resolving onto a search surface; no scan entry
stands (IO-31); the match never joins the session
(SN-07, SN-10). The design's gain is the landing, not
the count: the same act count, spent resolving into the
work instead of onto a search page.

### P2. The Custodian / TCP Coordinator (the counter)

Loop: record against the log, keep the container and
shortage state standing, hand custody over with its
states named.

1. Sessions (issue, return, count) stand as Record
   destinations with their standing state on the row
   (open, lines remaining, journaled; T7's sessions
   advance model). The session is the surface, advancing
   line by line in location order, variance worked at
   the line, the close a staged set previewed before it
   commits (T2; Steam P11).
2. The shortage list is a standing destination (the
   hold board's shortage scope, section 6.1), not a
   report run on request (personas.md P2).
3. Custody acts (issue to a named holder with an
   expected return, take back, send for calibration
   recorded as a shortage with a reason) stand in
   Custody, whose seed-G forms (the loaners face with
   its FOD timer, the turnover diff with its print
   binder) the comparison graded standing and this
   design keeps whole. The paired condition record
   stands at both ends of a loan (DS-21: the identical
   instrument at release and return, every differing
   line a classified difference object; DB-2's delta
   statement as the interval's output face).
4. Identity integrity is an entry constraint, not a
   check after the fact: a duplicate control number is
   refused at entry (personas.md P2's design pressure;
   FC-13's prevention form; DS-14's governed-library
   rule for identities: pick from the governed set,
   never free-type an identity).

Design economy: the counter's acts are one-surface
acts; a session's close is one staged commit. Current
face: the session advance itself stands (F5, graded
standing), but the count act stands in two compositions
(Sessions' form and the I/O grid, IC-07) and the
tribunal half of the count pair has no destination
(SN-01). The design unifies the count form (section 9)
and restores the Tribunal destination behind CB-SF5's
scope satisfaction.

### P3. The Work Center Supervisor (verify and unblock)

Loop: decide from the blocked lists, verify receipts,
read what the week cannot do.

1. The blocked list names, for each missing item, the
   procedure it blocks (the Requirement Link;
   personas.md P3's pressure, in its own terms;
   SN-12's cure). Priorities sorting the list are the
   served priority record (T17; section 5, P5), not a
   sort order.
2. Receipt verification stands in the receipt session
   (DS-4's dock gate form: line by line against the
   expected document; partial, hold, and reject forks
   split quantities; QC-flagged stock present but not
   available; putaway is the moment stock becomes
   on-hand), initialled where the programme requires
   initials, on the print form that carries the
   signature blocks.
3. Availability reads bench-adjusted (T20; DS-12:
   benched is a named third state, present and
   unavailable, carrying its recovery basis and dwell
   time, neither available nor zero).

Design economy: the blocked list is one destination
from home, its rows self-sufficient (FC-18: state
legible in place). Current face: the MMP board stands
but names no procedure blocked and sorts by the
operator's slicers (SN-12); the Bench has no
destination on this line (SN-01, and the DV-033
accounting's note that T20 has no form in the new
base).

### P4. Material Control / the Expediter (the requisition loop)

Loop: raise from the shortfall, track to receipt, serve
the AWP holds. This is the loop the current base does
not carry at all (F8, never-built; SN-11), and the
design states it whole:

1. A shortfall row, on the hold board or in Register,
   carries its raise act: the requisition opens as a
   docketed unit (T8 Docket: the requisition as a unit
   with its states and its document number) in one act
   from the row that states the shortage.
2. The docket states the requisition through ordered,
   referred, in-transit, received; every state change
   is dated by the system, so lead time is a computed
   fact, never a typed field (personas.md P4's
   pressure). The document number stands on the unit
   from its raising.
3. AWP holds stand as the docket's served relation: a
   hold names the requisitions that answer it, and a
   requisition names the holds it serves (NAMP Ch. 6's
   controlled holding state, as the persona record
   states it).
4. Bands on the requisition are governed, not typed
   (DS-14: pick from the governed library, parameters
   in fixed order, the derived value live, soft limits
   overridden only with a logged acknowledgement, hard
   limits impassable, the override in a separate
   quality log P6 reads).

Design economy: raise, 1 act from the shortfall's row;
the loop's remaining acts are the pipeline's own state
changes. Current face: no flow exists; the loop cannot
complete at any act count, and shortfalls stand as data
on three surfaces with the document number standing
nowhere (SN-11). The design's flow form is complete;
its served half stands behind CB-SF2 (no served
decision act, no requisition leg on either line), and
the design states that dependency on its face rather
than designing around it: the docket's acts land when
the served decision act lands, under the correction
plan's claim protocol, and until then the destination
stands unrowed under section 3.2's rule.

### P5. Maintenance Control (set the priorities)

Loop: decide what waits and what cannibalizes, from
served priorities.

1. The priority matrix is a served, versioned record
   with an author and a date (T17; DS-8: a people by
   work-types matrix, values 1 to 4, blank meaning
   never, capability in the cell; the only verb is
   re-prioritisation, no task is ever dispatched from
   it). It sorts the hold board, the MMP board, and the
   shortfall work; a change to it is a staged set with
   preview (Steam P11).
2. The MMP board renders the programme's blocked and
   scheduled state grouped by the lifecycle fact that
   orders it (Steam P8), the blocked set pinned where
   the operator lands, each blocked row carrying its
   Requirement Link (P3's leg of the same surface).
3. A cannibalization is a decision recorded on both
   units with author and date, its consequence standing
   on the board in the same act (T1 commitment 4's
   feedback form; GM-1's state as the persona record's
   cautionary record).

Design economy: setting a priority is one staged commit
on one surface; its effect is the boards' re-sort,
which costs the operator no act. Current face:
priorities are slicer selections the operator remakes
per visit, and the Priority Matrix destination was
folded away (SN-12, SN-01).

### P6. QA / the Programme Auditor (audit against the records)

Loop: decide from coverage, hand off the packet.

1. The Audit Programme destination carries the programme
   as the audited unit: calibration dues against the
   MMP list, FOD 90-day trending, TD kit compliance
   deadlines, shortage-list ageing (T11; personas.md
   P6's named audits) as standing views, read-only.
2. Every record shows its provenance on its face
   (verification status, basis class, settled-by) in
   served label form, so the audit needs no second
   system (personas.md P6's pressure; the representation
   register's rows govern the composition, and this
   design's leg is the flow: provenance stands on the
   record, in place, at the moment of reading, FC-18).
3. The packet is the hand-off act (seed-G A2's
   60-second inspector packet with its sanitized
   fallback, graded standing at F12 and kept whole),
   produced as a document and graded as one (the
   correction plan's P-12 basis).

Design economy: the packet is one act from the Audit
destination; the trending views are the destination's
own. Current face: the packet flow stands; the
programme-trending half has no surface (SN-01).

### P7. The Section Chief (the exception loop)

Loop: decide (order, transfer, accept), from the first
screen.

1. The scoped home is the decision queue (section 4):
   what is short, what is blocked, what is overdue,
   what changed since the last count, each unit carrying
   its blocking items and its awaiting decision (T1).
2. The decision is recorded on the unit with author and
   date and takes its queue consequence in the same act:
   the unit leaves, moves, or re-states; nothing confirms
   later (T1 commitment 4). A decision with a served
   half stands behind the same CB-SF2 dependency P4's
   loop names, stated here once for both.
3. Everything else is one selection away; nothing else
   is pushed (personas.md P7).

Design economy: T1's priced claim, the blocked-event
task completes in 1 step from the board; the awaiting
list is decided unit by unit without leaving it.
Current face: the first screen is an analytics
dashboard and the decision is a drill-through below the
charts (SN-04, F1).

### P8. The Gated-Side Operator (the rebuild test)

This persona is the architecture's acceptance test
(personas.md P8): any form they cannot rebuild from the
package fails here first. The design's obligations to
P8 are therefore negative and total: no form in this
document depends on a hosted service, an undocumented
derivation, or a macro; every derivation a surface
shows is a served derivation whose rule stands in the
pack contract's terms. The working-state form P8 lives
in is the sync form of section 6.9 (DS-10 and DS-16,
one family: a named baseline, every act a delta against
it, the sync debt visible as first-class state, a
conflict file resolved by a named resolver, never a
silent last-writer win).

### P9. The External Custody Holder (the boundary)

P9 has no surface and no account (personas.md P9). The
design's obligation is in the custody states themselves:
every custody state names the holder and the expected
return, on the record, wherever the record is read
(section 5, P2's leg; DS-21's interval measured at both
ends). The second-shell question (IO-34: a read shell
for the External Custody Holder) is deliberately not
settled by this design; it is theme-shaped and stands
routed to the generator in the register, and the design
records the refusal so the absence reads as a decision,
not an oversight.

## 6. Surface flow forms

The forms the seeds establish, per class. A surface
built or corrected under this design takes its class's
form; a form conflict between classes on one surface is
resolved by the surface's primary loop (section 5).

### 6.1 The queue form (T1; Steam P8)

Work arrives as dispatchable units; each unit carries
its blocking items, its state, and its age on one line
of identity plus its blocking reason (T1 commitment 3:
20 or more units visible with state at desktop size).
The board is grouped and pinned by the lifecycle fact
that orders the work, the needs-attention set pinned
where the operator lands (Steam P8). Taking a unit
opens its workbench, not a detail page: blocking items,
evidence, and decision controls stand together, and the
decision re-states the board in the same act (T1
commitments 2 and 4). An empty queue is the honest
state, rendered as itself (FC-24). The hold board,
Triage's queue (seed-G A1's guided inbox, kept whole),
and the shortage list are this form's standings.

### 6.2 The advance form (T2; DS-15's residue)

A session is the surface: it advances line by line in
location order, variance worked at the line, the close
posting the session's marks as its record (T2; F5
graded standing). Where the work is a procedure, the
form sequences one prompt at a time, measures and paces
where it can, and produces its log as a by-product
(DS-15's portable residue). The count form is one form
at both widths (section 9; IC-07): the session form at
phone width, the grid as its wide rendering, one commit
path. Blind and book are the session's modes, stated on
its face; blindness is a property of the session, never
of a surface variant (CB-SF5's scope forms stand behind
the session's scopes: kit scopes and location scopes,
with the unscoped item's session form the backlog's
named remainder).

### 6.3 The singular form (T4; Steam P5, P6, P7)

One subject whole: the record stands complete on its
surface, segmented (section 3.9), its rows opening it on
the row itself (Steam P13: the row is the open action;
paging is served, at stated sizes, 10 phone and 25, 50,
100 desktop, T7 commitment 3). Every edit opens in a
staged sheet over the surface (Steam P5): values stage
in the sheet, dismissal discards the staging, only the
sheet's save commits, and the surface beneath never
lengthens, blanks, or loses its scroll and selection
(Steam P6, P9). A dismissed sheet leaves the record
bit-identical (T7 priced check 3).

### 6.4 The spatial form (T9; T5; T2; the CAD anchor)

Place is a board, a walk, and a picture, in that order
of standing (SN-09's pick, adopted as conflict C-2):

- The **board** is the standing form (T5): locations as
  a standing board carrying their state, the location
  tree as its index, not as the surface.
- The **walk** is the session form inside the board
  (T2): locations in walk order as the navigation of a
  count or collection session, the no-location tray the
  walk's standing exception stop, search moving the map
  rather than jumping the walk.
- The **picture** is the board's spatial rendering where
  the population carries geometry (T9: the picture
  centered on the operator's standing place, markers
  carrying counts and state, acts taken from a marker
  re-stating it in the same act; the orientation-and-
  locate loop of T9's record).
- The viewport discipline is CAD's (corrected shell,
  work zone): the viewport first, the inspector
  contextual to the selection, tools standing only
  while their object stands. Section 7's orientation
  policy governs this class first.

### 6.5 The match form (T13; T26; DS-19; DS-13)

The scan is the entry: a code read at the gear resolves
identity and forks to the item's record or its open work
(T13; DS-2's loop, its unpaired-code fork forcing
attach-or-create through the Custodian). The match
completes at the point of use (T26): against the
reserved allocation where one stands, with DS-19's
discipline where the item is allocated (a specific unit
held for a named recipient under a dereservation
deadline and an out-of-condition clock; issue completes
only on the full match). Sensed and asserted states are
never rendered the same (DS-13: what the system sensed
clears itself; what a person asserts stands visibly
distinct and is ticked by hand; phase-inappropriate
items defer and resurface on their own).

### 6.6 The decide forms

Decisions are acts with an author, a date, and an
immediate standing consequence (T1 commitment 4), each
in its seed's form:

- **Tribunal** (T12; DS-1): a committed session's
  disputed lines decided blind by a second party; the
  tolerance gate, the blind recount by a different
  counter, and the value-ranked adjudication are the
  form's steps, in that order.
- **Fork** (T14; DS-3): a finding forks a deliberately
  owned, dated action that outlives the report that
  raised it; a flag is never auto-converted, and the
  action's states (to do, in progress, complete, can't
  do) are its own.
- **Discrepancy desk** (T16; DS-7): two evidences laid
  side by side on one desk, cross-checked field by
  field against the standing rulebook, the discrepancy
  invoked and interrogated, then stamped; errors
  surface later as citations against the stamper, which
  is the form's honesty mechanism.
- **Guardrails** (T22; DS-14): acts composed from a
  governed library, parameters in fixed order, the
  derived value live before commit, commit only from a
  full review state; soft limits pass only with a
  logged override acknowledgement, hard limits do not
  pass.
- **Setpoint** (T18; DS-9): declare the level a place
  holds; the surface shows computed deviation, not
  deliveries; fulfilment is another form's work and is
  not drawn here.
- **Closeout** (T23; DS-17): closing is a distinct act
  that refuses with every blocker named in place;
  closing incomplete requires a reason and converts the
  remainder into a follow-on that outlives the parent;
  a parent closes when its children close, computed,
  never claimed.
- **Retention** (T27; DS-20): a category rule derives
  the eligibility date that originates the work; the
  review routes to authorisers, and the custodian who
  holds the item may not authorise; only on
  authorisation does a disposition method open, and the
  disposed record stays searchable.
- **Bench** (T20; DS-12): the bench is a standing
  destination whose units carry the second condition
  axis (present, unavailable, recovery basis, dwell);
  bench-adjusted availability is what every other
  surface reads.
- **Departure gate** (DS-24; DB-5): a grouped movement
  closes only on a set comparison (the boarded set
  against the loaded set); an item whose linked person
  or event did not proceed is located in its named
  container, removed, and the manifest re-issued at a
  new edition before the movement closes reconciled;
  the departure inventory and the inter-edition
  difference are the movement's output face.
- **Lineage** (DS-23; DB-4): a split or pool creates a
  child with its own identity, a structural parent
  link, and quantity subtracted from the parent, with
  over-draw blocked; consumed children are kept, never
  deleted; any node reads in both directions, and the
  trace packet (full ancestry, full progeny, every
  consuming act, absent links named as untraceable) is
  the node's output face. Lineage in a name, a note, or
  a clearable field is a register edit, not this form
  (DS-23's boundary, adopted).
- **Load recall** (DS-22): where release is provisional
  pending a delayed result, a positive result
  invalidates the whole load retroactively: enumerate,
  retrieve, verify, and quarantine every labelled unit
  wherever it now stands. Hold-until-result without the
  recall enumeration is the closeout form's gate, not
  this form (DS-22's boundary, adopted).

### 6.7 The intake form (T25; downtime D-1 to D-5; DS-18)

Intake is period-first and propose-and-confirm (T25;
SN-13's cure): the transcribed period's discrepancies
are proposed by the system per discrepancy class
(DC-1 to DC-8, the downtime plan's restatement) and
decided class by class before anything posts; nothing
posts silently, and unlandable legs stand as confirmed
proposals, never designed around (downtime D-4). The
capture half's forms: the printable count packet
generated from the register (IO-23, the flagship: paper
cannot be beaten at capture, only generated), the exact
spreadsheet's intake with row-level rejection (IO-12,
IO-27), and logic-driven enumeration where a form is
filled at the gear (DS-18: relevance, calculation, and
constraint fire per answer; vanished questions store
nothing; whole-record validation returns the operator
to the offending questions, FC-14, FC-15). The downtime
arc stands whole as this form's contingency case: the
period opened as a served record (D-1), the packet
generated (D-2), the period's discipline (D-3), the
back-fit (D-4), the closing reconciliation with
attestation (D-5).

### 6.8 The output forms (DB-1 to DB-5; the form-spec discipline)

Outputs are designed surfaces and produced documents,
graded as documents (correction plan P-12): the
per-serial disposition certificate, reconciled
exactly-once (DB-1); the return delta statement,
computed only from the paired records (DB-2); the
incomplete-tray disclosure label, carrying a container's
shortage on its outside face to the moment of use
(DB-3); the lineage trace packet (DB-4); the departure
inventory and re-editioned manifest (DB-5). Print faces
carry no screen apparatus (the form-spec discipline;
RP-183), a form's fields are its own, and the
facsimile-bound families stay facsimile-bound (the
form-spec agnosticism result: one spec, per-engine
profiles, the controlled-stock tags a rendition of
which is an adaptation, never the form).

### 6.9 The working-state form (DS-10 and DS-16, one family)

The two sync candidates are one seed family, as the
dossier itself rules, and the design carries them as
one form: work is possible offline against a named
baseline; every act records as a delta against it; the
sync debt is first-class state (the unsynced standing
on the shell's contextual zone and on the record, never
hidden); on sync, pull then push; non-overlapping edits
merge, overlapping edits follow the pre-declared policy,
and where the policy is resolution, the conflict is a
first-class object resolved later by a named resolver
(DS-16), never a silent last-writer win. This form is
the offline face of the adapter boundary's corrected
form (C1 to C6): the staging diff is the one conflict
currency (adapter audit W5's isolated leg, kept).

## 7. Orientation policy

Orientation is a design lever the current line never
uses (owner direction, 2026-12-21 11:56 EST). The map,
the SVG surfaces, and the 3D models all attempt to fit
in portrait because no act ever stated which axis each
view class needs, or what stands when the axis is
constrained. This section states the policy as one of
the design's surface forms.

The rule of record is the parallel zoom-popup act's
(webapp-loop/zoom-orientation-account.md), which landed
before this design published and states the ground as
criteria FC-25 to FC-31, a numbered addition to the
flow-criteria dossier, with a census of the current face
(filed as the gap register's section 12, ZP-01 to
ZP-06). The reconciliation the two acts owed each other
is executed here, in this section: the design adopts
FC-25 to FC-31 whole as its orientation law, states the
policy in the design's own terms below, and records the
two places the design's draft differed from the rule as
landed (the tree's axis, and the popup's boundary), each
resolved in the rule's favor. No difference stands
unreconciled at publication.

**The policy.** Every view class declares the axis its
content needs (FC-28: the axis is the content's, read
from its geometry and the persona's manipulation of it,
never from the device's standing orientation). Where
the standing orientation denies the axis, the forms
stand in FC-29's order:

1. **Request-or-force landscape.** Where the class is
   width-bound and the platform grants it, the surface
   takes the orientation lock (an installed or
   fullscreen context); where it does not, a rotate
   state asks for the turn and re-renders on it; where
   the platform gives neither, the games' standing
   answer is the dedicated full-size mode, which takes
   the screen the turn would have given (FC-29 form 1;
   §2.1 of the account). The seed ground is the game
   seed class (War Thunder's inspection forms on the
   full-size hangar model; Destiny 2's inspect screen)
   and the CAD viewport anchor. The mechanism is
   **derived** from that class, and a surface that
   cannot obtain landscape falls to form 2 without
   failing; the risk is priced at D-3.
2. **Simplify in the constrained axis.** The toolbar
   sheds to overflow or the inspector, standing chrome
   is shed, and the content's share of the viewport is
   measured with the chrome counted (FC-29 form 2; T5
   amendment 1's working-size measure; RP-105's priced
   cure). A wide table's phone form keeps its row label
   and total standing and moves its status columns into
   selected-row detail (RP-116's form, from T17).
   Simplification changes composition only where a
   behaviour difference stands behind it; the same
   surface in two compositions with no behaviour
   difference is the inconsistency class (IC-02), and
   this form is its lawful exception, stated per class
   below so the exception is a decision and not drift.
3. **The zoom popup.** Content whose reading needs size
   opens at size (FC-25: spatial extent, media
   resolution, detail density, or manipulation, any one
   sufficing). The popup carries the same record, its
   acts where the class carries acts, and the return
   (FC-26: close by any offered route returns to the
   working surface with its state field-for-field
   restored, section 3.9's return law in this form).
   The build already carries the form once, whole: the
   kit's media viewer (the account's C6, graded standing
   on both legs) is the popup form of record for the
   media classes, and ZP-03 and ZP-05's alternatives
   re-use it rather than inventing a second viewer.

The policy's boundaries, from the same rule:

- **Sequential content never takes the popup**
  (FC-27): lists, queues, forms, text records, and
  tables whose columns convert to rows escape the
  constrained width by simplification only. An overlay
  whose content needs its own scrollbar plus several
  internal navigation mechanisms is a surface wearing a
  popup's form, and is convicted as such.
- **Orientation is per-surface and never a trap**
  (FC-30): a request belongs to the surface that needs
  it and releases when the operator leaves; no
  sequential act (a form, a queue, a count) may require
  a turned device; the turn serves spatial, media, and
  manipulated content only.
- **Zoom state is the surface's state** (FC-31): zoom,
  focus, and sector state restore on return, and a jump
  between surfaces on one record carries the record.

**Per view class:**

| View class | Axis needed | Standing forms, in order |
| --- | --- | --- |
| The picture and the map (Place's spatial rendering, T9; the bay and yard plan) | Width | Landscape (FC-29); then the marker-level simplification (counts and state on markers, no item rows, T9's density rule); the sector zoom stands as the class's own navigation (FB-T9: sector zoom with the full picture one act away), and the portrait form opens on the operator's standing zone with the yard one act away (ZP-04's alternative) |
| The location tree and its index (Place's other half) | Height | Portrait stands; the tree is an index to the board (section 6.4), not a surface competing for width (FC-28: trees are height-needing) |
| The 3D model viewer | Width | The focused form first in practice: the viewer opens as a dedicated surface at working size, carrying its toolbar, outliner, and inspector (ZP-01's alternative; the games' inspection class); landscape on request (FC-29); the toolbar shed in the constrained axis (RP-105). Never a squished canvas embedded in another surface's panel (RP-117's separation) |
| SVG and diagram surfaces (the orthographic five-view, plates' diagrams) | Width for diagrams; the content is vector and scales | A projection or plate opens focused at reading size, in the kit media viewer's form, in landscape where the device stands portrait (ZP-03, ZP-05) |
| Held media (photographs, plate images) | The asset's own resolution | The media viewer's form: inline zoom and pan, the full-screen lightbox (ZP-05, ZP-06); media that never reaches the face at any size is past this policy and is a defect of carriage, filed as ZP-06 |
| Boards and matrices (hold board, MMP, Priority Matrix) | Width | Landscape at phone; or the matrix phone form (label and total standing, status in selected-row detail, RP-116); the board's needs-attention set stands in either axis (Steam P8) |
| Wide tables (Register at full density, queue tables) | Width, served by paging rather than compression | The served pager at stated sizes (Steam P13); columns beyond the axis move to the singular, never truncate into illegibility (FC-06's label rule applied to columns); the drill-through table's simplification form already stands and is kept (the account's C9) |
| The singular record | Height | Portrait stands; the record scrolls in its segments; no forcing, no popup (the record is itself the focused surface, the account's C7, graded standing; its sheet editors are section 6.3's form) |
| Session advance (count, receipt, procedure) | Height | Portrait stands, one prompt at a time (DS-15's residue); no turn is ever required or requested (FC-30) |
| Print and output forms | The paper's axis | The produced document's own form governs (section 6.8); screen orientation is not a print question |

The wayfinding sense of orientation (where the operator
is, in the app and in an act) is a separate obligation
and stands at FC-02 and in the critic's orientation leg;
this section governs the device axis only, and the two
are not conflated anywhere in the design.

## 8. State forms

Every surface carries its states as designed states
(FC-24's four conditions, extended by the shell's own):

- **First use / no pack:** the surface names its own
  surface and its own state (IC-01's cure: Lane C's
  per-surface states; Lane D's shared form as the one
  component), offers the act that fills it (the import
  act itself, in the surface's own form, RP-48), and
  carries no pack-derived value (section 3.4).
- **Empty (a process finished, nothing matches):** the
  state says so plainly and names its cause where the
  cause is a filter or a range (FC-24). One shared
  empty-state component on every surface (IC-08's cure:
  the kit's EmptyStrip form, Lane D's shared-form cure
  in this class).
- **Loading:** an empty frame, not placeholder content;
  a refresh swaps on arrival and never blanks the
  working state mid-act; an identity change (a
  population switch) drops the held data before the new
  read lands, so one population's records never render
  under another's heading (Steam P9).
- **Error:** the problem and the recovery, in place;
  a failed load is never rendered as an empty result
  (FC-24).
- **Narrow and wide:** the surface's two compositions
  are one form at two widths (section 9), differing
  only where section 7's policy states a difference for
  its class.
- **Non-computable:** a value the data cannot compute
  stands as itself (UNVERIFIABLE in T1's form; the
  bare row in T7's), never as zero and never as a
  plausible number (T1 commitment 4; Steam P3).

Feedback inside every state follows the criteria as
standing law: acknowledgement within the response-time
limits (FC-19), progress proportionate to the wait
(FC-20), confirmation at the point of change,
non-interruptive, at most one transient message
(FC-21), undo at the moment of the act for reversible
acts and named scope before commit for irreversible
ones (FC-22, FC-23), errors prevented at entry before
they are messaged, and when they occur, specific,
adjacent, and preserving all input (FC-13, FC-14,
FC-15).

## 9. The consistency law

T7 commitment 2 is a consistency rule in so many words:
one model rendered in its forms "so the forms cannot
drift." The IC census is what drift looks like where
nothing censuses it. The design states the law as five
rules, each the cure of a censused instance, so a future
pass grades against the rule and not the instance:

1. **One destination, one name, one home** (IC-03,
   IC-04): a destination's name is identical in the
   model, the rail, the drawer, the palette, and the
   surface's own heading; a matter stands in exactly
   one destination.
2. **One population, one naming** (IC-05): the
   population is named by its display name on every
   face; internal identifiers (pack ids, directory
   spellings) never reach a face, and the directory
   spelling itself is settled once (DV-027's
   settlement, which the layout proposal's hyphenated
   naming carries).
3. **One keyboard model** (IC-06; section 3.8).
4. **One act, one form** (IC-07): an act that stands on
   two surfaces stands in one composition, its second
   standing a rendering of the first at another width
   (the count form, section 6.2), with one commit path.
5. **Composition differences require a behaviour
   difference** (IC-02): a surface's narrow and wide
   compositions differ only where its view class's
   orientation policy (section 7) or a persona's
   working difference states the difference; otherwise
   the compositions are the same form responsive, and a
   difference without a stated ground is drift.

## 10. Conflicts, picks, and the derived register

### Conflicts stated and picked

- **C-1. The home.** T1's queue against T7's model
  against T9's picture against seed-G's dashboard.
  Pick: T7's model home, T1's queue as lead Work
  destination and as the deciding personas' scoped
  home, T9's picture as Place's form, the dashboard as
  the Readiness destination (section 4). Reason: only
  the model home serves every loop's first act, which
  is reading standing state and choosing.
- **C-2. Place's form.** T5's board against T2's walk
  against T9's picture. Pick: the board standing, the
  walk as its session form, the picture as its spatial
  rendering (section 6.4; SN-09's pick, adopted).
  Reason: the board serves both the read (P1's "where
  is it") and the scan (P3, P7); the walk serves work
  in motion, which is a session's shape, not a standing
  surface's.
- **C-3. Destination breadth.** Lane B's 26 now against
  Steam P14's earn-your-row. Pick: the model of record
  at 26, rows rendering as surfaces stand (section
  3.2). Reason: the two rules govern different objects,
  the model and the rendered shell, and the comparison's
  worst losses came from conflating them.
- **C-4. Exception presentation.** Steam's badge
  standing while positive against games HUD fade
  discipline. Pick: Steam (the corrected shell's ruling,
  carried). Reason: an exception that fades is a
  decision the operator did not make.
- **C-5. The count form.** Sessions' session form
  against the I/O workspace's grid (IC-07). Pick: one
  form, the grid as its wide rendering (T2). Reason:
  T2's advance model is the seed of record for the act;
  the grid is the I/O register's Excel-form rendering
  of the same act, and two commit paths for one act is
  the defect, not a choice.
- **C-6. The palette's scope.** Lane A's jump surface
  against the specimens' full verb maps. Pick: the
  palette carries destinations, records, and the acts
  of the surface it invokes; the acts-versus-verbs
  census the fold left unfiled is a design obligation
  on CP-05's correction, not a reason to narrow the
  palette now. Reason: the specimens establish the verb
  map as the mature form, and Lane A's cure governs
  only what the palette must not carry (modes, dead
  commands, build codes).
- **C-7. Priorities.** The operator's per-visit slicer
  selections (the current base) against T17's served
  record. Pick: the served record. Reason: personas.md
  P5 states it as a design pressure in its own terms:
  priorities are data with an author and a date, not a
  sort order someone chose once.

### The derived register (decisions no seed names, priced as risks)

- **D-1. Row admission as model-versus-render**
  (section 3.2): a composition of T7 commitment 2 and
  Steam P14. Risk: an unrowed destination rendered by
  mistake is a dead control. Price: the rule is one
  sentence of the model's contract; the census that
  catches a breach already exists (the real-controls
  census). Low.
- **D-2. The deciding personas' scoped queue-home**
  (section 4): a composition of T1 and T7 through
  Steam P2's scoping. Risk: two home forms could drift
  into two products. Mitigation: the scoped home is the
  model's own lead destination rendered as the home
  projection, one component, not a second home. Low.
- **D-3. The landscape request mechanism** (section 7,
  form 1): derived from the game seed class and the CAD
  anchor; no tracker seed names the mechanism, and
  platform variance bounds it. Risk: a surface designed
  landscape-first that cannot obtain landscape must not
  degrade below its portrait form; form 2 is therefore
  mandatory for every width-bound class, not a
  fallback of convenience. Medium, and stated so the
  grading of CP-25 and CP-09 prices both forms.
- **D-4. The zoom popup as a named surface form**
  (section 7, form 3): stated from the specimen and
  game seed classes (Stripe's inspector; shopping and
  game inspect forms) while the parallel zoom-popup act
  ran. The act landed before this design published, as
  criteria FC-25 to FC-31 with its census (ZP-01 to
  ZP-06), and the reconciliation owed at publication is
  executed in section 7: the design adopts the rule
  whole, and its two draft differences (the location
  tree's axis; the popup's boundary against sequential
  content) are resolved in the rule's favor there. The
  derived risk is discharged by the reconciliation; what
  remains is the ordinary one, that a later census
  amends the rule, and the design follows the rule as
  amended.
- **D-5. Persona scoping without a role record**
  (section 2): the design states scoping as the model's
  form while no role record stands in the application.
  Risk: scoping invented client-side would violate the
  backend-does-the-work rule. The design therefore
  states the role record as a served fact CP-03's
  correction must stand up, and scoping stands
  unexercised until it does. Medium, and deliberately
  not designed around.

## 11. Position against the standing plans, and adoption

**Against the correction plan.** The plan's own limit
stands on its face: no redesign is specified past the
direction the grading basis gives, and where it does
not, the redesign's shape is the pass's output. This
design answers that limit for flow and navigation only.
It settles the target form for: CP-01 (the shell),
CP-02 (the navigation form), CP-03 (the navigation
model, including persona scoping and row admission),
CP-04 (the settings boundary and its scoped model),
CP-05 (search and the palette), CP-07 (first run and
the empty states, in their flow leg), CP-08 (Home and
events, in their flow leg: Home's projection and the
Readiness destination), and CP-46 (the matrix surface's
phone form, through section 7). It names forms that
CP-09 to CP-27 grade against where a surface's flow
form is stated in section 6, without settling those
components' internals, derivations, or served halves:
the docket's flow form is designed (section 5, P4) and
its acts remain CB-SF2's; the tribunal's form is
designed and its scopes remain CB-SF5's. It leaves
wholly to their grading: CP-06 (the component system),
CP-28 to CP-45, and CP-47, except where a clause of the
adapter boundary (C1 to C6) already governs. The twelve
passes still grade, price, and verdict; a pass that
convicts a form this design states files its conviction
against the design as well as the build, and the design
is amended by the act that lands the conviction, in the
open, never silently.

**Against the layout proposal.** The proposal settles
the tree; this design settles the forms that stand in
it. The design's surfaces are the proposal's
`src/surfaces/` folders one for one where the model
names a destination, and the proposal's one-shell
decision (the legacy second shell and its sheet retire)
is a precondition of section 2's single shell. Neither
document amends the other; a conflict between them is
stated to the owner as a ruling question, not resolved
by either text.

**Against the making plan.** The making plan's
instruments grade builds; with this design adopted,
the gate's rendered legs grade the flow and navigation
against it (the navigation-form, chrome-membership, and
consistency census legs read the model of record in
section 3 as their enumeration), and the third-
population test applies to the model whole: a third
population's fixture pack must stand in the shell, the
model, and every loop of section 5 with zero code
change (making plan R1, R3).

**Against the checkpoint line.** This design is the
grading basis for the checkpoint line's flow and
navigation: the Gemini-critic leg's families
(b) and (c) and the data-representation family's flow
legs grade future checkpoints against sections 3 to 9,
and the SN and IC rows' alternatives (section 12) are
read as this design's sections, not as thirteen separate
directions. The line's standing forms that this design
keeps whole (seed-G A1, A2, A3+A4, A6, the work-package
surface, the chord system) are named in sections 5 and
6 as kept, so adoption does not read as a verdict
against them.

**The pause.** This design is documentation. It lifts
the pause for nothing. Corrections ride the correction
plan's claim protocol, per component, with this design
as the claim's stated direction where it speaks; a claim
whose scope the design settles cites the design's
section in its claim form, beside the pass verdict it
rides on.

**Adoption.** The adoption step named here was an
owner ruling, not an assumption. On 2026-12-21 the
owner ruled: "Adopt the flow and navigation design as
the design of record." The ruling adopted the design
whole, with no section excepted. It now stands as the
flow and navigation design of record, the registers
point at it as the alternatives' source (section 12),
and future checkpoint passes and candidate gradings use
it as the grading basis in their flow and navigation
legs. The correction plan's passes build to it in the
legs this section names as settled. Adoption does not
lift the code-edit pause for any component; each
component's four lift conditions still govern.

## 12. The registers' reference

The gap register's sections 10 and 11 are amended in
this act: each section's source block now names this
design as the standing source reference for its rows'
alternatives, so SN-01 to SN-13 and IC-01 to IC-08 read
their alternatives as this design's sections (the
mapping: SN-01 and SN-02 to section 3; SN-03 to section
3.4; SN-04 to section 4; SN-05 to sections 3.1 and 4;
SN-06 to section 3.5; SN-07 to section 3.7; SN-08 to
section 3.9; SN-09 to section 6.4; SN-10 to sections
3.7 and 6.5; SN-11 to section 5 (P4); SN-12 to sections
5 (P3, P5) and 6.6; SN-13 to section 6.7; IC-01 and
IC-08 to section 8; IC-02 to sections 7 and 9; IC-03
and IC-04 to section 9; IC-05 to section 9; IC-06 to
sections 3.8 and 9; IC-07 to sections 6.2 and 9). The
register's section 12 (ZP-01 to ZP-06, the zoom and
orientation census) reads its rule as section 7 of this
design, which adopts FC-25 to FC-31 as the design's
orientation law. No
row's state changes in this act; the design is a
direction, and a row closes only on a correction's
evidence, as the register's own closure rule states.

## Publication

This design is published in the standing form: the
research home copy, `webapp-loop/flow-navigation-
design.md`; Drive, as `FLOW-NAVIGATION-DESIGN-
2026-12-21.md`, in Docs & Specs and in Reports &
Audits, byte-identical to the home copy and verified
by read-back, with the identities recorded in
`webapp-loop/drive-publication-inventory.md`; and the
gap register's amended sections published in place at
the register's standing Drive IDs in the same act. No
`tools/drive_sync.py` change is made in this act, as in
the acts before it: the code-edit pause covers it.
