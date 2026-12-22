# Seed and Persona Comparison — the Current Flow and Navigation

The comparison account of the seed-and-persona act,
2026-12-21. Published as SEED-PERSONA-NAVIGATION-2026-12-21.md
in Drive Docs & Specs and Reports & Audits, beside the
representation alternatives account.

## 1. Basis and method

The owner's direction (2026-12-21 10:36 EST): with the
original seeds that this side and Gemini had, assume even
the current flow and navigation is sloppy, visually and by
action; those seed forms need to be compared and
referenced, along with the personas. The working assumption
is therefore the owner's: an element of the current flow or
navigation is sloppy until this comparison clears it, and
an element clears only on evidence, not on standing.

The current form is read on the checkpoint line's current
base: origin main at checkpoint-015 (G-C4 v3.7.0, commit
c9e7dc1), its tree read in source, its loaded face as graded
by the sixth critic pass and the representation census
(webapp-loop/route-reference.md is the route map). The
checkpoint-016 candidates (r3 graded; r5 standing as
CANDIDATE_READY_FOR_EVAL) enter as candidate-grade evidence
only, where they touch flow or navigation; no verdict in
this account rests on candidate evidence alone.

Three references grade every element:

- **Seed-F** — this side's seed and theme records: the
  admitted themes T1 to T27 (webapp-loop/themes/, each
  carrying five commitments including its navigation
  behaviour and its sessions advance model), the fold
  line's cured forms that descend from them (Lane B's
  navigation model, Lane E's navigation form, Lane A's
  shell cure, Lane C's pack panel), and the origination
  dossier behind them.
- **Seed-G** — Gemini's seed material as it stands in its
  checkpoints: the behavioural manifest's named forms
  (A1 the triage inbox, A2 the audit packet, A3/A4 custody
  and turnover, A6 print) and the G-C4 shell's named modes,
  standing in the checkpoint trees (behavioural_manifest.md
  in the checkpoint-015 tree is the cited instance).
- **Personas** — ~/workspace/eaf-inventory-research/
  personas.md: nine personas and two anti-personas, each
  persona's work stated as its loop. Loops are named in
  this account in find / decide / record / hand off terms.

A fourth reference grades alongside them: the published
flow criteria at §5, researched for this act from
first-party and professional sources and stated in
decidable form; each element's row names the criteria it
passes or fails.

Verdicts: **standing** (the comparison clears the element:
the current form carries what the seeds and personas call
for), **degraded** (a seed or persona form was better and
the current form lost it; the loss is named), **never-built**
(the seed or persona called for a form the line never
carried). Every degraded and never-built element is filed
in the canonical gap register (§7); standing elements are
recorded here with their references, so this account is the
complete comparison and not only a defect list.

## 2. The element set

Twenty-four elements: eleven of navigation (the shell's
destination model, its forms at both widths, its standing
apparatus, and the movement forms between destinations) and
thirteen of flow (the action path on each surface, from
arrival to the act the surface exists for, per the route
reference). Representation defects of individual displays
stand already filed in the register's §9 (RP-01 to RP-229)
and are cross-pointed, not re-filed; this account grades
the flow and navigation forms those displays ride on.

## 3. Navigation elements

### N1. The destination set and its grouping

- Seed-F: T7 Console's second commitment — one grouped
  destination model composed for the tracker's personas,
  every destination at most two acts from the home
  projection, a destination with no served surface behind
  it earning no row. Lane B's cured model, built on T7:
  26 destinations in seven groups named for the operator's
  work (Home; Find; Record; Decide; Plan; Hand Off; Audit).
- Seed-G: the behavioural manifest names fourteen routes;
  the G-C4 shell's destination set is those fourteen.
- Personas: the set is the union of the personas' surface
  needs — the Custodian's shortage screen standing (P2),
  the Supervisor's MMP board (P3), the Expediter's pipeline
  (P4), the Auditor's programme views (P6), the Section
  Chief's exception view (P7).
- Current: fourteen destinations in four groups (Ops:
  Home, Triage, Audit; Inventory: Register, Place, Plates,
  Identify; Workflow: Sessions, Custody, MMP, Work Pkgs;
  Tools: I/O, Media, Print), read in UnifiedApp.tsx
  NAV_GROUPS in the checkpoint-015 tree.
- Verdict: **degraded.** Against seed-G the set stands as
  designed; against seed-F and the personas it has lost
  twelve destinations the work names separately — Bench,
  Tribunal, Scan, Intake, Guardrails, Priority Matrix,
  Loadout, Logic Form, Events, Triage's siblings, the Audit
  Programme beside the Audit Packet — folded into
  neighbours or dropped, and the grouping is by system
  kind (Ops / Inventory / Workflow / Tools) where T7 and
  Lane B group by the operator's work. The DV-033
  accounting already records Lane B as not carried; this
  row names the loss in flow terms. Filed as SN-01.

### N2. The shell's navigation form, desktop

- Seed-F: T7 — the grouped model rendered in two forms, a
  rail and an index, from the same model, so the forms
  cannot drift. Lane E's cured form on the fold line: a
  216 px left rail, the grouped list standing open, rows
  carrying icon, served count, and exception badges as
  text.
- Seed-G: no second form; the shell's nav is the header's
  grouped set.
- Personas: P7 (the Section Chief) and P3 (the Supervisor)
  work by scanning standing state; a persistent rail keeps
  the destination model and its state in view while a
  surface is worked.
- Current: the grouped nav renders inside the header as a
  horizontal grouped bar (the loaded-state drive's desktop
  read, §8 of the representation verdicts); the class name
  says rail (gc4-nav-rail), the rendered form is a bar.
- Verdict: **degraded.** One form where the seed calls for
  two from one model; the rail's standing-state scan the
  personas' supervision loops use is not the desktop form.
  Filed as SN-02.

### N3. The shell's navigation form, phone

- Seed-F: Lane E's phone form — the rail stands down, a
  compact bar carrying the current destination, a drawer
  rendering the same grouped list from the same component.
- Seed-G: the manifest names no phone form.
- Personas: P1 (the Maintainer) works at the gear, on a
  phone, one-handed; the nav must be one open and one tap,
  and must never present as apparatus over the work.
- Current: a mobile nav toggle in the header naming the
  active destination, opening the grouped nav as a drawer
  (UnifiedApp.tsx, gc4-mobile-nav-toggle / gc4-grouped-nav,
  checkpoint-015 tree). The collapsed-sliver presentation
  the owner captured on checkpoint-013 (RP-14) is closed
  by the sixth pass on checkpoint-015's deployed face.
- Verdict: **standing.** The phone form now matches the
  seed form in kind: one model, a bar naming where the
  operator is, a drawer carrying the whole model.

### N4. Served values and attention badges on destinations

- Seed-F: T7's second and fourth commitments — rows carry
  served values (counts, states) and attention badges that
  render only when positive; an unserved value leaves its
  row bare, never a zero. Lane B carried it: Register's
  item count, Home's shortfall badge, Place's unlocated
  badge, the port surfaces' counts read through their own
  restores.
- Seed-G: no seed form names values on destinations.
- Personas: P7's first screen answers "what needs my
  decision" from standing state; P3 reads the blocked
  lists' weight before choosing; P5 sets priorities from
  served state. All three loops begin at the nav's values,
  not inside a surface.
- Current: the nav items render icon and label only; no
  count, state, or badge stands on any destination
  (UnifiedApp.tsx, checkpoint-015 tree, read whole: no
  badge or count rendering in the shell's nav).
- Verdict: **never-built** on this line. The seed form was
  built on the fold line and never carried by the
  checkpoint line; the DV-033 accounting records Lane B's
  counts as absent. Filed as SN-03.

### N5. The identity line and the population standing

- Seed-F: Lane A's identity line — the title alone on the
  identity line, the pack state as its own element; Lane
  E's three-state title from the population the pack
  serves (populationDisplayName).
- Seed-G: the manifest's shell names no identity rule.
- Personas: every persona's first orientation act is
  knowing which population stands in front of them; P8
  (the Gated-Side Operator) rebuilds from the package and
  reads the same line.
- Current: formatShellTitle serves the loaded pack's
  display name (UnifiedApp.tsx, checkpoint-015 tree); the
  title identity leg of DV-023 was cured at checkpoint-014
  and stands cured at 015.
- Verdict: **standing.** The identity line carries the
  population it serves, in the seed's form. The boot-load
  leg (the face arriving empty) stands open separately as
  DV-023 and is a flow defect of arrival, graded at F1's
  row and in the register; it does not degrade the identity
  element itself.

### N6. The home projection — what a session opens onto

- Seed-F: three themes rule their homes in one sentence
  each. T1: "There is no home separate from the queue" —
  a session opens onto the decision queue, priorities
  carrying author and date. T2: a session opens onto the
  counter's place map with its open transactions. T9:
  "There is no home separate from the picture." T7: the
  shell's home projection is the destination model stating
  what needs work before the operator chooses anything.
- Seed-G: the manifest names Home as the Unified
  Multi-Mode Ops surface, its Readiness Ops mode a BI
  dashboard (Pareto, pivot matrix, heat map, horizon,
  spatial graph, media mappings).
- Personas: P7 — "the first screen answers what needs my
  decision; everything else is one selection away, nothing
  else is pushed." P5 reads the board to decide what waits
  and what cannibalizes.
- Current: Home is the Readiness Ops panel: BI Pareto the
  default tab, slicers over the population, KPI strip, the
  drill-through queue below the charts (the loaded-state
  drive's read).
- Verdict: **degraded.** Against seed-G the dashboard home
  is Gemini's own seed form, carried. Against seed-F and
  the personas, the home act the seeds name — the queue,
  the counter, the picture, the destination model stating
  what needs work — was never the checkpoint line's home;
  what stands is an analytics surface whose decision queue
  is a drill-through below the charts. The loss is the
  first screen's job. Filed as SN-04.

### N7. Home's sub-navigation — the second axis inside Home

- Seed-F: Lane A convicted the mode switcher on the fold
  line (a second navigation axis that changes what Home
  is) and struck it whole; Home is one surface in every
  state.
- Seed-G: the manifest's named modes (Field Ops, Keyboard
  Desk, Readiness Ops) are Gemini's seed form for Home's
  axis.
- Personas: no persona works in a mode; each works a loop
  that crosses surfaces, and a mode axis taxes every
  crossing with a state the operator must hold.
- Current: the header mode switcher is gone (DV-022,
  closed at checkpoint-014), but Home itself carries six
  sub-tabs (BI Pareto, Pivot Matrix, Bay Heat-Map,
  Horizon, Spatial Graph, Media Mappings) as its standing
  axis, and two of them duplicate destinations standing
  elsewhere in the model (Media is a route; the spatial
  panel is Place's and the graph's own matter) — the same
  matter reachable by two unlike paths, one of them inside
  another destination.
- Verdict: **degraded.** The mode axis was cured at the
  header and survives as the tab axis inside Home, with
  duplicated destinations. Filed as SN-05.

### N8. The command palette

- Seed-F: Lane A's palette cure — the palette is a jump
  surface; its Modes commands and the onMode wiring were
  removed with the switcher they served.
- Seed-G: the palette is the manifest's shell apparatus;
  no seed form names its command set.
- Personas: the palette serves the keyboard-working
  personas (P2, P6) as a find act: name the destination or
  the record, land on it.
- Current (checkpoint-015 base): the palette stands, and
  RP-45 stands against it — command labels carrying the
  A-code wave names and route fragments as hints, and a
  Modes group whose commands the shell's handler discards
  (onMode maps to Register or Home; FieldOpsView has no
  caller). The checkpoint-016 r5 candidate replaces the
  wave labels with plain operator names (its closure
  report P2-2), candidate-grade only.
- Verdict: **degraded** on the base. Filed as SN-06.

### N9. Keyboard and chord movement

- Seed-F: no theme record names a chord system; the seeds'
  keyboard forms are surface-local (T2's walk advance,
  A1's queue keys on Gemini's side).
- Seed-G: A1's guided keys (j/k/b/u/d/x/s/z) are the
  manifest's named keyboard form, and they stand in
  Triage.
- Personas: P2's counter work and P1's at-the-gear work
  are keyboard-and-scan work; movement that needs the
  pointer costs the loop its rhythm (T2's third
  commitment).
- Current: a G-chord system stands in the shell (nine
  chords: Register, Spatial/Home, Custody, Triage, Audit,
  I/O, MMP, Work Pkgs, Home), with an on-face chord
  indicator while the chord is pending, input fields
  guarded (UnifiedApp.tsx, checkpoint-015 tree).
- Verdict: **standing.** A movement form the seeds do not
  name and the current line carries whole: fast,
  guarded, and stated on the face while it is armed. Its
  indicator's title names one chord for a destination the
  model calls Register ("I Inventory" in the title text);
  that naming is a representation instance of RP-45's
  family and is recorded there, not re-filed here.

### N10. The Identify trigger

- Seed-F: the trigger is a named commitment in two
  themes. T1: "Identify is a standing queue-head act: one
  act from the board, resolving into the unit or item the
  fragment names, never a separate home." T2: "Identify is
  a counter act: a fragment keyed at the counter resolves
  to its place on the map and joins the walk at that stop."
  T7: Identify is a standing shell destination, one act
  from anywhere.
- Seed-G: no trigger form; Identify is one of the
  fourteen routes.
- Personas: P1 reports a missing or broken item at the
  moment it is found, at the gear — the fragment (an
  etched number, a partial name) is what the operator has,
  and the loop is find, from wherever they stand. P2
  assigns and verifies etched control numbers at the
  counter, mid-transaction.
- Current: Identify is a destination in the Inventory
  group. From any surface it is reached by the nav (one
  act on desktop, two on phone through the drawer); it
  has no chord, no shell-standing trigger, and its
  resolution lands on the Identify surface, not into the
  item's place or unit.
- Verdict: **never-built** in its seed form. The
  destination stands; the trigger — one act from anywhere,
  resolving into the work, not into a search surface —
  was never carried. Filed as SN-07.

### N11. Deep links and return

- Seed-F: T7 — movement is group to destination to
  singular and back; "the singular record is segmented
  and deep links land inside a segment." T1 — "Return is
  to the queue at the position the re-formed queue gives."
  T2 — "Return is back along the walk." The fold line's
  restore cure (eleven ports re-reading their snapshot at
  open) made return land on standing state.
- Seed-G: the manifest names no return rule.
- Personas: every loop crosses surfaces (find in Register,
  decide in Triage, record in Sessions) and returns; a
  return that lands at a surface's head, state lost,
  taxes every crossing.
- Current: hash routes carry one parameter (a Register
  item, a Place node), and drill-through from Home lands
  on a Register item directly (handleDrillToRegister) —
  segment landing stands for those two. No return rule
  stands in the tree: nothing in the shell restores a
  surface's prior state on return, and the checkpoint
  line's own state restore is the browser-store restore
  graded under the persistence rows, not a navigation
  return form.
- Verdict: **degraded.** Deep-link landing stands in part;
  the return half of the seed form — back to the position
  and state the work was left in — is unbuilt and
  ungraded on this line. Filed as SN-08.

## 4. Flow elements

Each row names the surface's act (what the surface exists
for), the persona loop it serves, and the path from
arrival to that act as the current base carries it (route
reference states in parentheses).

### F1. Home — the decision flow

- Act: decide what needs deciding (P7's exception view;
  P5's priority setting).
- Seeds: T1's queue-as-home (N6); T17's priority matrix —
  priorities as served data sorting the shortfall work.
- Current: arrival lands on BI Pareto; the decision matter
  (the drill-through queue, 612 items and 79 shortfalls in
  the drive's read) stands below the charts, reached by
  scrolling and drilling; priorities are slicer selections
  the operator makes, not data with an author and a date.
- Verdict: **degraded**, on N6's ground and its own:
  the loop's first act is reading analytics, and the
  decision the persona came for is a drill-through, not
  the surface's act. Filed with SN-04 (the home element
  and its flow are one loss, filed once).

### F2. Register — the find flow

- Act: find a record and open it (P1, P2, P6; find).
- Seeds: T7's destination-to-singular movement; T4's one
  subject whole for the singular.
- Current: list grouped by family with filters and sort,
  row select opens the detail as the route's parameter;
  drill-through from Home lands on the named item. The
  path is arrival, one filter or none, one select.
- Verdict: **standing.** The flow is the seed's form. The
  detail's composition is a representation defect already
  filed (RP-07, RP-09, RP-10) and does not degrade the
  flow graded here.

### F3. Place — the where-is-it flow

- Act: answer "where is it" and "what is here" (P1's
  spatial read; P2's container work; find).
- Seeds: T2's walk — locations in walk order as the
  navigation chrome itself, the no-location tray the
  walk's standing exception stop, search moving the map
  rather than jumping the walk. T5's board — the place as
  a standing board of locations with their state. T9's
  picture — the place centered on the operator's standing
  place.
- Current: a 463-node tree, collapsed and expanded by
  selection, node detail beside it, the unlocated strip
  standing (route reference, #/place). No walk order, no
  board, no picture stands as the surface's form; the
  tree is a list the operator descends.
- Verdict: **degraded.** The seed forms for place are a
  walk, a board, and a picture; what stands is a tree
  descent, and the density leg at real population stands
  unexercised (RP-05). Filed as SN-09.

### F4. Identify — the point-of-use match flow

- Act: resolve a fragment — an etched number, a partial
  name, a scanned code — to its item and its place, at
  the point of use (P1, P2; find).
- Seeds: T13 Scan-to-Run (the scan is the entry; the run
  follows the match) and T26 Point-of-Use Match (the match
  happens where the item is used, against the reserved
  allocation); the trigger form at N10.
- Current: query entry, a candidate list, match states
  (route reference, #/identify); no scan or camera leg
  stands (IO-31, open), and the match resolves onto the
  Identify surface rather than into the item's place or
  the session at hand.
- Verdict: **degraded.** The query half stands; the scan
  entry and the point-of-use landing the seeds name were
  never built. Filed as SN-10, cross-pointing IO-31.

### F5. Sessions — the count flow

- Act: count a scope blind or by book, work the variance,
  commit the session's record (P1, P2; record).
- Seeds: T2's advance model — the session is the surface,
  advancing line by line in location order, variance
  worked at the line, the close posting the session's
  marks as its record. T12's tribunal — a committed
  session's disputed lines decided by a second party,
  blind.
- Current: session list, an active session in blind or
  book mode with count entry and variance, commit (route
  reference, #/sessions; Sessions.tsx carries the blind
  mode with expected quantities hidden, read in source).
- Verdict: **standing** for the session advance itself,
  which is the seed's form in kind. The tribunal half of
  the seed pair has no destination on this line; that
  loss is filed at SN-01 with the destination set, and is
  not double-filed here.

### F6. Triage — the unlocated flow

- Act: take the next unlocated or unassigned item, decide
  its bay or its state, advance (P2's shortage and
  location work; decide, record).
- Seeds: seed-G A1 itself — the guided inbox with its
  keyboard model and burndown. Seed-F T10's task-card row
  form for the queue's units.
- Current: the A1 form stands whole (route reference,
  #/triage: the keyboard model, the windowed queue, the
  action grid, the burndown in the manifest's own terms).
- Verdict: **standing.** Gemini's seed form, carried by
  Gemini's line, serving the persona loop it was seeded
  for. Its displays' representation items stand at
  RP-163 to RP-171 and do not degrade the flow.

### F7. Custody — the loan and turnover flow

- Act: check an item out to a named holder with an
  expected return, take it back, and hand the state over
  at shift turnover (P2; P9 as the boundary the states
  name; record, hand off).
- Seeds: seed-G A3+A4 themselves — the loaners face with
  its FOD timer and the shift turnover diff with its
  print binder.
- Current: both tabs stand with their seed forms (route
  reference, #/custody), including the CAL-overdue
  lockout.
- Verdict: **standing.** The persona pressure (custody
  states naming the holder and the expected return, P9)
  is the seed form's own content, and it stands.

### F8. Shortfall to requisition — the Expediter's flow

- Act: raise a requisition from the shortfall, track it
  through ordered / referred / in-transit / received,
  record the document number, and serve the AWP holds it
  answers (P4's whole loop; decide, record, hand off).
- Seeds: T8 Docket — the requisition as a docketed unit
  with its states and its document number, gated in its
  record on the served decision act. The contract
  backlog's CB-SF2 names the wall: no served decision act
  stands, and no requisition leg exists on either line.
- Current: shortfalls stand as data (Home's strip, the
  Register's counts, the Audit packet's §2); no surface
  raises, states, or tracks a requisition, and the
  document number has nowhere to stand.
- Verdict: **never-built.** The persona whose loop this
  is has no flow on the current base at all. Filed as
  SN-11, cross-pointing CB-SF2 and SF2.

### F9. MMP — the priority flow

- Act: read the programme's blocked and scheduled state,
  set the priorities the shortfall work sorts by (P5,
  P3; decide).
- Seeds: T17 Priority Matrix — the priority as a served
  record (a versioned matrix with its author), and P3's
  pressure in the persona set itself: the blocked list
  must name the procedure each missing item blocks (the
  Requirement Link), not just the item.
- Current: MMP stands as kanban and calendar over tasks
  (route reference, #/mmp); the Priority Matrix as a
  destination was folded away in the destination set
  (N1), and no requirement-link form stands on the
  blocked matter the board shows.
- Verdict: **degraded.** The board stands; the priority-
  as-data form and the requirement link the personas
  require do not. Filed as SN-12.

### F10. Work Packages — the compose and pull flow

- Act: compose a package from requirements, read its
  contention, pull it for the work (P5, P3; decide,
  record).
- Seeds: seed-G's work-package surface is a G-C4 native;
  seed-F's adjacent forms are T19's loadout decision
  record and T23's blocked-closeout rows, whose served
  halves stand under CB-SF2.
- Current: compose, save-selection, and intake forms;
  package rows expanding to contention, requirements, and
  actions; the pull act stands (route reference, #/wp).
- Verdict: **standing** as a flow: arrival to the pull is
  the surface's own path, complete in its states. Its
  displays' representation items stand at RP-197 to
  RP-208; the decision-record half of its seed-F
  neighbours stands under CB-SF2, cross-pointed at SN-11.

### F11. I/O — the capture and transcription flow

- Act: get the field's record in — the printed sheet
  filled by hand, the exact spreadsheet's cells, the
  phone note — and land it as register state with its
  differences decided, not re-keyed (P1, P2; record).
  The owner's field evidence (2026-12-20) names those
  three capture methods as the standing practice this
  flow must beat at the transcription moment.
- Seeds: T25 Transcription Intake — intake is
  period-first, propose-and-confirm: the system proposes
  the back-fit, the operator confirms or corrects each
  discrepancy class, nothing posts silently. The downtime
  plan's D-4 carries the same form for the contingency
  period. IO-23's printable count packet is the capture
  half's flagship.
- Current: the I/O workspace stands with import, export,
  paste, grid, print, and audit tabs; smart paste stages
  with clean / flagged / ambiguous states and a candidate
  picker (route reference, #/io) — the staging half of
  T25's form. The propose-and-confirm back-fit, where a
  transcribed period's discrepancies are decided class by
  class before anything posts, does not stand; paste
  commits through the grid's own path.
- Verdict: **degraded.** Staging stands; the confirmation
  discipline that makes transcription trustworthy — the
  seed's whole point — was never built. Filed as SN-13.

### F12. Audit — the programme audit flow

- Act: audit a programme against its records and take the
  packet out (P6; decide, hand off).
- Seeds: seed-G A2 itself — the 60-second inspector
  packet with its sanitized fallback. Seed-F T11 Audit
  Programme — the programme as the audited unit, its
  coverage and trending standing as views.
- Current: the Audit destination serves the packet
  (integrity, shortfall classes, KSD gaps, damaged log,
  paginated, with its print face; route reference,
  #/audit). The programme-trending half (FOD 90-day
  trending, calibration dues against the MMP list,
  shortage ageing — P6's named audits) has no surface on
  this line; the Audit Programme destination stands in
  SN-01's loss list.
- Verdict: **standing** for the packet flow, which is the
  seed-G form carried whole and the persona's hand-off
  act. The trending loss is filed once, at SN-01.

### F13. Print — the forms flow

- Act: put the working form in the operator's hand — the
  shadow board sheet, the QR labels, the count packet —
  as a surface of the product, not an export of it (P1,
  P2; hand off, record).
- Seeds: seed-G A6 itself — the shadow-board print sheet
  and the QR grid, designed as print faces. Seed-F's form
  discipline (the form-spec programme): a form's fields
  are its own; the print face carries no screen apparatus.
- Current: Print Studio stands with the shadow-board
  layout and the QR label grid, location picker, and
  print faces (route reference, #/print-studio).
- Verdict: **standing.** The print flow is a designed
  surface on this line, in its seed's form. Its print
  faces' representation items stand at RP-173 to RP-178
  and the count packet's at RP-225 to RP-228.

## 5. The published flow criteria, and the comparison against them

Researched for this act from first-party and professional
sources (Nielsen Norman Group, the Baymard Institute,
Apple's Human Interface Guidelines, Google Material
Design 3, and practitioner teardowns of professional
software, used only where they agree with the primary
sources). The full dossier, each criterion with its
sources and its decidable form, stands at
webapp-loop/flow-criteria-dossier.md and is published
beside this account as FLOW-CRITERIA-DOSSIER-2026-12-21.md.
The criteria in compact form:

- FC-01 Persistent, visible primary navigation (NN/g,
  hidden navigation study).
- FC-02 Current location is always legible (NN/g;
  Material 3 navigation bar).
- FC-03 Breadcrumbs reflect hierarchy, not history (NN/g).
- FC-04 Breadth-depth balance, judged by scent not click
  count (NN/g).
- FC-05 Strong information scent at every fork (NN/g).
- FC-06 Destinations few, labelled, fixed in position;
  tabs are not a second top-level navigation (Material 3;
  Apple HIG).
- FC-07 Back and return preserve the work and the place
  (Baymard; Material 3).
- FC-08 Progressive disclosure, at most two levels, never
  for decision-critical facts (NN/g).
- FC-09 The surface's main act is immediately reachable
  (Material 3; NN/g heuristics 7 and 8).
- FC-10 Multi-step flows are linear, mapped, explicit
  about what is next (Baymard).
- FC-11 Fewest fields, with smart defaults and pre-fill
  (Baymard).
- FC-12 No mid-flow interruptions that are not the task
  (Baymard; Apple HIG).
- FC-13 Errors are prevented before they are messaged
  (NN/g heuristic 5).
- FC-14 Errors are specific, adjacent, and preserve all
  input (Baymard; NN/g heuristic 9).
- FC-15 Validation timing: after the field, not during
  typing, not only at the end (Baymard).
- FC-16 Interruption and resumption are designed, with
  background running (NN/g).
- FC-17 Expert speed: accelerators and keyboard completion
  of the main act (NN/g heuristic 7; Linear teardowns in
  agreement).
- FC-18 Every state of a thing is legible in place (NN/g
  heuristic 1; Apple HIG).
- FC-19 Feedback timing follows the response-time limits
  (NN/g).
- FC-20 Waits show progress proportionate to their length
  (Material 3; NN/g).
- FC-21 Changes are confirmed at the point of change,
  non-interruptively (Material 3; Apple HIG).
- FC-22 Reversible acts offer undo; irreversible acts are
  named as such before commit (NN/g heuristics 3 and 5;
  Material 3).
- FC-23 Confirmation dialogs are rare, specific, and never
  the only safeguard (NN/g).
- FC-24 Empty, loading, and error are distinct, designed
  flow states (NN/g; Apple HIG).

The dossier also records the contested advice a grader
must not apply: the 3-click rule (unsupported, NN/g),
Miller's 7 as a menu cap (misapplied), always-confirm and
never-confirm as absolutes (both overstatements), hidden
navigation as a space saving (measured cost stands), and
fewer-steps-always (field count, not step count, predicts
failure, Baymard). No element in this account is failed on
any contested item.

Application to the elements of §3 and §4, in summary (the
element rows carry the reasoning; this table is the
criteria leg of each verdict):

- N1 fails FC-05 (group labels name system kinds, not the
  work behind them) and FC-06 in part (fourteen
  destinations in a header-bar pattern). Its shallowness
  passes FC-04; the failure is scent and grouping, not
  depth.
- N2 fails FC-06 (the bar pattern carrying a rail-sized
  set) and passes FC-01 at desktop (destinations readable
  at rest).
- N3 passes FC-01 in its mobile form (the toggle names
  the current destination; the drawer carries the whole
  model) and FC-02.
- N4 fails FC-18: the state of the work is not legible
  where the operator stands; it must be discovered inside
  each surface, one at a time.
- N5 passes FC-02.
- N6 fails FC-09 (the decision act is not startable on
  arrival; analytics stand first) and FC-24 in part (the
  no-pack first-use state offers no path into the task
  that fills it — DV-023's ground in criteria terms).
- N7 fails FC-06 in its own words: tabs organising a
  second top-level navigation inside a destination.
- N8 fails FC-05 (labels that do not predict their
  contents) and FC-17 in part (the palette's action set
  misleads the expert path it exists to serve).
- N9 passes FC-17.
- N10 fails FC-09 and FC-17: the find act the personas
  perform most is neither one interaction from anywhere
  nor keyboard-completable into the work.
- N11 fails FC-07 (return preserves neither the place nor
  the state as a form) and FC-16 in part.
- F1 fails FC-09. F2 passes FC-09 and FC-05. F3 fails
  FC-04 in part (a 463-node descent whose levels carry
  weak scent for the walk the persona performs). F4 fails
  FC-17 (no scan accelerator) and FC-09 in part. F5
  passes FC-10 in kind and FC-21 (per-line confirmation
  is the seed's own form). F6 passes FC-09, FC-17, FC-21.
  F7 passes FC-18 and names its irreversible-adjacent
  state (the CAL lockout) before commit, FC-22 in part.
  F8 fails FC-09 absolutely: the act does not exist to be
  reached. F9 fails FC-18 in part (a blocked item's state
  does not name what it blocks). F10 passes FC-10 in
  part. F11 fails FC-22 in part (posting without a
  confirmation discipline the operator can reverse
  against) and FC-14 in part. F12 passes FC-21 and
  FC-24 in part (the packet's sanitized fallback is the
  designed error state). F13 passes FC-09.

No verdict in §3 or §4 changes on the criteria leg alone;
the criteria corroborate the seed and persona verdicts at
every element, and at N4, N10, and F8 they state in
published terms what the seeds state in the programme's
own: state legible where the operator stands, the find
act one step from anywhere, and a persona's act that does
not exist.

## 6. The critic blind-spot audit

The act's second added leg read the three critic forms as
they stand — WEBAPP-LOOP-PLAN.md §5 and §5A, the
checkpoint watch's grading body, and the harsh UI
critic's current text — and answered from their text
whether flow quality is graded at all. The full audit,
each finding with the forms' own text as evidence and a
priced amendment per convicted finding, stands at
webapp-loop/critic-blindspot-audit.md, published beside
this account as CRITIC-BLINDSPOT-AUDIT-2026-12-21.md. Its
findings, in summary:

- BS-01 (the plan, family (c)'s scope): convicted, with
  partial credit. Family (c) names only dead ends,
  import-gated first runs, explanatory steps, and
  stranded acts — blockage classes, not measures. The
  plan's one economy measure (act counts inside stage-4
  traces) lives only inside a lane's declared loop, while
  family (c) claims a wider scope with no measure.
- BS-02 (the plan, orientation): convicted. No orientation
  bar anywhere; navigation is graded as fidelity to a
  lane's own claim, so a surface with no active-location
  signal or step position is convicted by nothing.
- BS-03 (the plan, reversibility): convicted. No undo,
  cancel, or back-out class in the grading order or any
  family; only fragments inside theme claims.
- BS-04 (the plan, state legibility): not convicted —
  graded properly, family (d) with its loaded-state
  evidence rule the strongest form in the plan.
- BS-05 (the plan, completion and dead ends): not
  convicted — thorough, and it is completion, not flow
  quality.
- BS-06 (the watch, the flow criterion): convicted. The
  watch's entire flow instruction is the label "UX/UI
  flow" in its four-family list plus a pointer to §5A; it
  adds no class, walk, or measure, so BS-01 to BS-03 pass
  through it uncorrected.
- BS-07 (the watch, evidence asymmetry): convicted. The
  watch binds its concrete loaded-state evidence rule to
  family (d) only; family (c) has no drive requirement
  and no unexercised rule, so flow could be graded from
  the face alone within the watch's own text.
- BS-08 (the harsh critic, economy): not convicted at
  the general bar — it counts interaction cost in so many
  words.
- BS-09 (the harsh critic, operator-console economy):
  convicted, narrowly. The profile governing this
  programme's own surface class states the side is judged
  on scan efficiency, "not on minimising step count," and
  substitutes no other economy measure.
- BS-10 (the harsh critic, reversibility): not convicted
  for destructive acts (its irreversibility audit is
  real); non-destructive back-out and abandon-and-resume
  are unnamed, recorded as a limit.
- BS-11 (the harsh critic, orientation): partially
  convicted. Shell orientation is graded (one active nav
  item, landmarks, visible focus); position and progress
  inside a multi-step act are graded by no leg in any
  form.
- BS-12 (the harsh critic, state legibility): not
  convicted — the deepest grading of the three forms.
- BS-13 (the harsh critic, completion): not convicted,
  one naming gap — cross-surface stranding, the plan's
  named class, has no owning leg in the harsh critic.

The audit's headline, which this account adopts as its
own finding: flow quality is graded only in pieces, and
no single form grades the whole of it. Orientation inside
a multi-step act and non-destructive reversibility are
graded by no form at all. That is the mechanism behind
this comparison's necessity: the current flow and
navigation could stand as they stand — degraded at eleven
elements against the seeds the programme itself wrote —
while every critic pass returned its verdicts, because
the passes grade claims, completion, and representation,
and flow quality as the criteria state it has no leg.
The priced amendments stand in the audit, one per
convicted finding, stated for the plan's record; none is
applied in this act beyond the comparison's own grading
basis, which this account has exercised in full.

## 7. Rows filed

Every degraded and never-built element is filed in the
canonical gap register as §10 of that register (SN-01 to
SN-13), each row carrying its seed reference and its
persona reference on its face, its alternative being the
seed form or the persona-derived form with its source
named and priced, competing forms both priced with the
pick named:

- SN-01 — the destination set and grouping (N1, degraded).
- SN-02 — the desktop navigation form (N2, degraded).
- SN-03 — served values and attention badges on
  destinations (N4, never-built).
- SN-04 — the home projection and the decision flow (N6
  and F1, degraded, filed once).
- SN-05 — Home's sub-navigation axis (N7, degraded).
- SN-06 — the command palette's command set (N8,
  degraded).
- SN-07 — the Identify trigger (N10, never-built).
- SN-08 — deep links and return (N11, degraded).
- SN-09 — the Place flow (F3, degraded).
- SN-10 — the Identify flow (F4, degraded).
- SN-11 — the shortfall-to-requisition flow (F8,
  never-built).
- SN-12 — the MMP priority flow (F9, degraded).
- SN-13 — the transcription confirmation flow (F11,
  degraded).

The register stands at 410 items on this act's filing:
389 open, 7 implemented-unverified, 11 closed-verified,
3 closed-other.

## 8. Verdict summary

Twenty-four elements compared: ten standing, eleven
degraded, three never-built.

Standing: the phone navigation form (N3), the identity
line (N5), chord movement (N9), and the flows of Register
(F2), Sessions (F5), Triage (F6), Custody (F7), Work
Packages (F10), Audit (F12), and Print (F13). The standing
set has a pattern worth naming: five of its seven flows
are Gemini's own seed forms (A1, A2, A3+A4, A6, and the
work-package surface) carried whole by Gemini's line, and
the shell elements that clear are the ones a later
checkpoint cured under a register row (the phone form
under RP-14, the title under DV-023's cured leg). What
was seeded whole and graded against a row, stands. What
was never seeded on this line, or was merged away, does
not.

The worst losses, named:

1. **The Expediter has no flow.** F8 is never-built: the
   requisition — the document the whole shortfall
   apparatus exists to produce — cannot be raised,
   stated, or tracked anywhere on the current base
   (SN-11, behind CB-SF2). A persona's entire loop is
   absent, not degraded.
2. **The first screen does not do its job.** The home
   projection is an analytics dashboard where every
   seed on both sides that names a home names the work
   itself — the queue, the counter, the picture, the
   destination model stating what needs work (SN-04).
   The Section Chief's and Maintenance Control's first
   act is served by a drill-through below the charts.
3. **The navigation carries no state.** The destination
   rows are bare labels where the seed form carries the
   work's weight — counts and exception badges, positive
   only — so every persona's loop begins one surface
   later than the seed promises (SN-03).
4. **The destination set was halved against the work.**
   Fourteen destinations in system-kind groups stand
   where the programme's own cured model carries
   twenty-six in work-named groups; the Decide and Plan
   groups' destinations (Tribunal, Bench, Matrix,
   Guardrails, Loadout) have no rows (SN-01).
5. **The Identify trigger was never built.** The act
   the Maintainer performs at the gear, fragment in
   hand, is a destination to navigate to, not a standing
   trigger that resolves into the work (SN-07).

And the comparison's structural finding, from §6: the
critic forms that graded this line pass by pass do not
grade flow quality whole — orientation inside an act and
non-destructive reversibility have no leg in any form,
and the watch grades flow by label. The seeds were
written, the personas were written, and the forms that
should have held the line against them never asked the
questions this account asks. The rows at §7 are filed so
the questions now stand in the register, with the seed
and persona references on their faces, where any later
pass must meet them.

## 9. The inconsistency axis (added 2026-12-21, owner's addition)

The owner's addition (2026-12-21 10:44 EST): inconsistency
is also something to look at — a named grading axis
across the whole comparison, censused explicitly rather
than surfacing incidentally. Its forms, each checked
across the current face and against the seeds and the
criteria: the same act or object in different forms on
different surfaces; the same surface behaving differently
across its states; naming and vocabulary drift for one
thing; interaction patterns that change surface to
surface without a behaviour difference behind them; and
inconsistency between what a surface shows and what its
neighbours show for the same underlying state.

The census found eight instances standing on the current
base, filed in the register as §11 (IC-01 to IC-08), each
row naming the surfaces it spans:

- IC-01 — the no-pack state speaks in one copied sentence
  on five surfaces ("Import a records pack to open the
  register") and names the wrong surface on three of them
  (Identify, Place, Plates). The class was convicted and
  cured on the fold line (Lane C's per-surface states,
  Lane D's shared form) and stands verbatim in the
  checkpoint-015 source (Identify.tsx:15, Place.tsx:21,
  Plates.tsx:15, Register.tsx:109, Sessions.tsx:28).
- IC-02 — Place's node contents are a structured table at
  desktop width and a raw bullet list at phone width: one
  surface, two compositions, no behaviour difference
  behind them (RP-05's supplement evidence).
- IC-03 — one matter under two names in two homes: Media
  the route, Media Mappings the Home tab (SN-05's axis in
  naming form).
- IC-04 — one destination under two labels: "Work Pkgs"
  in the navigation, "Work Packages" on the surface
  itself (UnifiedApp.tsx:92 against
  WorkPackagesPanel.tsx:234).
- IC-05 — one population named three ways on one face:
  the pack_id "motor-t" in the header pill, the display
  name in the title, and the pack directory's two
  spellings (motor-t in this tree, motor_t on the fold
  line) standing across the programme — the owner's
  named specimen of the class, DV-027's ground.
- IC-06 — three keyboard systems with no shared model:
  the shell's G-chords, Triage's letter keys, MMP's board
  keys; and the chord indicator's own title names a
  destination the model does not carry ("I Inventory"
  for Register).
- IC-07 — the count act in two compositions: Sessions'
  session form and the I/O workspace's Count Grid, both
  blind/book, with different advance and commit forms for
  the same underlying act.
- IC-08 — the empty state in two forms for the same
  state: the kit's EmptyStrip where a surface uses it,
  bespoke instruction prose where it does not (Custody,
  Triage, and Print Studio against Place, Register, and
  Audit).

Against the seeds, the axis has a clean reference: T7's
second commitment is a consistency rule in so many words —
one model rendered in two forms "so the forms cannot
drift" — and Lane B and Lane E carried it on the fold
line (one model, one component, both widths). The
current line's forms were never held to it, and the
instances above are what drift looks like when nothing
censuses it. Against the criteria, FC-02 (location
legible), FC-05 (labels predict contents), and FC-06
(labels fixed, tabs not a second navigation) each catch
instances; no criterion censuses the class whole, which
is the dossier's own limit, recorded here rather than
amended into it in this act.

The blind-spot audit answers for inconsistency too, as
finding BS-14: **no standing critic leg censuses
inconsistency as a class.** The plan's families grade
surface by surface and lane by lane; the representation
census caught instances one display at a time, which is
how IC-01's class could stand convicted on one line and
unnoticed on the other through six passes; the harsh
critic's census legs are pattern legs over one face at a
time, and its state matrix grades a surface against
itself, not against its neighbours. Every form catches
instances; none compares. The priced amendment stands in
the audit's addendum: one cross-surface consistency
census leg inside the existing census runs, comparing the
named forms (empty states, destination labels, population
naming, keyboard models, per-width compositions) across
the standing face — a leg, not a new form.

With §11 filed, the register stands at 418 items: 397
open, 7 implemented-unverified, 11 closed-verified, 3
closed-other. This count supersedes §7's.
