# Home Defect Register: Deployed Tracker Home Page and First-Run Flow

Graded 2026-12-20 on rendered evidence: the owner's own
screenshot of https://usmc-tracker.vercel.app on his phone
(2026-12-20 16:54 EST), the live render check of the deployed
URL run the same hour, and fresh captures of the identical
artifact (promoted base 0c4e69e, byte-identical to the
deployed file) at 412 px phone width and 1560x950, standing
in `home-defect-captures/` beside this register. Source
stands in the rebase working tree (`src/themes/g-c4-unified/`,
`src/views/`). The rule set is the owner's Steam v2 rulings
as distilled in `steam-emp-shell-patterns.md` (cited as P1
to P14) and `lessons-annex.md`, over the standing cross-cutting
forms in MEMORY.md Core: no explanatory prose on any app
surface, every control real with a determined behavior,
separation structural and never by characters, one canonical
component form, demo posture named on its face.

## Findings first

1. The shell chrome is the deepest defect class on the face.
   Of eight chrome elements inventoried, five are explainer
   apparatus or default-restating controls with no operator
   moment (the workspace mode switcher, the C4 badge, the ?
   affordance, the Motion toggle, the Offline subtitle).
   Three survive the test and are named as surviving: the
   DAY/DUSK/NVG polarity switch, the search control
   (relabeled), and the Packs button. The corrected shell
   form is stated in Class S.
2. The home page in the state every first opener meets it
   has no content of its own: its lead element is an absence
   ("No pack loaded"), its body is one instruction line, and
   one of its two actionable buttons is dead in the state
   where it renders.
3. Twenty-two defect rows stand in six classes: shell
   chrome 5, navigation form 5, explanatory prose 5,
   controls without determined behavior 2 (plus 2 recorded
   as cross-references), first-run and empty-state form 3,
   identity and data on the face 2. Cures are priced as four
   lanes in the closing section; none is landed in this act.

## Class S: Shell chrome, explainer apparatus on a production surface (graded first)

The test, per element: (a) its determined real behavior,
what actually changes in the app when it is used, in served
or rendered fact; (b) its operator, the persona whose work
it serves and the moment they use it. An element that
changes nothing real, restates a default as a control, or
exists to explain the app to a viewer is explainer
apparatus. Steam's form: mockup scaffolding and explainer
apparatus stay out of a production surface.

### The reference shells (the comparison this class is graded against)

The corrected form below is derived against five named
reference shells, in the owner's order. Where a reference's
discipline and the Steam rulings conflict, the Steam
rulings govern and the conflict is named.

1. The Steam v2 employee shell (the owner's own ruled
operator surface; pattern record
`steam-emp-shell-patterns.md`, rulings in
`~/memory/topics/steam-power.md`). One grouped destination
model rendered in the forms each device needs, never two
models (P1); navigation admits only destinations that
stand behind it (P14); what a role cannot act on does not
appear (P2); rows carry served values and exception badges
(P3, P4); no surface renders its own navigation stack
under the shell's (P10). Permanently it carries identity,
the grouped destinations, and the exception channel;
editors, settings-class controls, and everything else are
demoted into the surfaces they affect.
2. VS Code (Microsoft's user interface documentation,
code.visualstudio.com/docs, User Interface). Six named
zones, each with one job: an activity bar (a narrow strip
of view switchers carrying context indicators, such as the
outgoing-changes count), a side bar (the selected view's
own tools), the editor area (the work itself, the largest
zone), a panel (output and problems, below the work), and
a status bar (one thin line carrying the project's and the
file's state: branch, error counts, position). Permanent
chrome earns its place by being state or switch; output
and explanation live in the panel, behind an open.
3. CAD applications (the AutoCAD and Fusion class:
command line, tool palettes, properties palette, viewport).
Viewport-first: the model occupies the center and the
majority; palettes are contextual to the current tool and
selection; a properties inspector shows the selected
object's facts and nothing else's; the command line is a
state and input line, not a description of the program.
Chrome that does not serve the current object or tool is
not drawn. This discipline binds the tracker in particular
at its spatial and asset viewer, which is a viewport with
an inspector, in the CAD form.
4. SaaS operator consoles of the inventory and maintenance
class (the personas' own working software: GCSS and
maintenance-console class systems, and their commercial
equivalents). Persistent object navigation (the register
of things is always one act away), saved and scoped views
over one object set, and a status line that carries state
(counts, queues, exceptions) in the system's own terms.
Nothing on the face describes the system; a console is
judged by whether the operator can state what stands,
what waits, and what is blocked without opening anything.
5. Games (HUD discipline: the Fagerholt and Lorentzon
taxonomy and the minimum-viable-HUD practice built on it).
Start from nothing on screen; an element earns permanent
presence only while it informs a decision the operator is
about to make; the rest is contextual (appears when its
state occurs, fades when it passes) or on-demand (behind an
intentional open: map, inventory, log). Every permanent
element competes for the same finite attention, so the
permanent set is the smallest set that carries the work.

One conflict, named and resolved under the rule above: the
games discipline would fade even state that the Steam form
keeps standing (the exception badge, P4, renders whenever
positive, it does not fade). Steam governs: exception
counts stand while they are positive. The games discipline
is applied where it does not conflict: to everything that
is neither state nor switch, which must justify permanent
presence or move behind an open.


### S1. The workspace mode switcher (Field Ops / Keyboard Desk / Readiness Ops): drop

Behavior: real but misplaced. The switcher is a second
navigation axis over the first: Field Ops swaps the Home
surface to FieldOpsView, Readiness Ops swaps it to
ReadinessOpsPanel, and Keyboard Desk does not change Home
at all, it silently navigates away to Register
(UnifiedApp.tsx, the mode buttons' onClick). Operator: none.
No persona in the persona set works in a "mode"; the
Maintainer, Custodian, Supervisor, Expediter, Maintenance
Control, Auditor, and Section Chief work on surfaces, and
the switcher's three postures are workspace concepts
demonstrated to a viewer. On the phone face it offers
"Keyboard Desk" to an operator holding no keyboard.
Verdict: explainer apparatus in form, a three-concept
showcase standing as chrome. The behaviors it switches
between are surfaces, and surfaces are destinations.
Disposition: drop the switcher; Home is one surface; the
field form is the phone form of the same destination model
(P1), not a mode.

### S2. The C4 badge: drop

Behavior: none. The badge is a static div marked
aria-hidden; it responds to nothing and states nothing an
operator acts on. Operator: none. It names the build
generation (G-C4) to whoever is looking at the app, which
is a viewer's fact, not an operator's. Disposition: drop.

### S3. The ? affordance and its popover: drop

Behavior: it opens a popover whose whole content explains
the app: "G-C4 v2.5, Ports & Adapters, Node TS API, Work
Packages DAG, Offline Zero-SQL" (UnifiedApp.tsx, the title's
HelpPopover). That is architecture prose addressed to a
viewer of the build, and it is defective twice over on its
own terms: the version string is stale against the build's
own line, and the text joins five items into one
dot-separated string, the character-separation form the
standing rules ban. Operator: none; no persona's work
begins by reading the app's architecture. Disposition:
drop the affordance and the popover. The HelpPopover
component's other standings (the Packs storage popover)
fall under Class P.

### S4. The Motion: On toggle: drop from the shell

Behavior: real and small. It flips data-motion on the root,
and the stylesheet kills animations under data-motion off
(gc4.css line 1024). Operator: no persona has a work moment
for it; it is a display preference. It also restates a
default as a control: the app already derives the initial
state from the operating system's prefers-reduced-motion
setting (UnifiedApp.tsx line 112 to 115), so the toggle's
standing work is to announce the app's animation state on
the home face. Disposition: drop from the shell. The OS
preference governs; a manual override, if one is ever
priced, belongs inside the surface it affects, not in the
header of every surface.

### S5. The DAY/DUSK/NVG polarity switch: survives, named as surviving

Behavior: real and app-wide. It sets data-theme on the
document root and every surface re-renders in the selected
polarity. Operator: any field persona under changed light,
and the moment is mid-work: the Custodian counting at dusk,
the Maintainer under night-vision discipline. A rendering
that the whole app obeys is a shell fact, not a surface
preference. Disposition: keep at shell. Form note only: the
three full buttons are the heavy form of the control; a
single cycling control carrying the current polarity is the
compact form, priced inside Lane A as a form choice, not a
conviction.

### S6. The search control (face: the command-key glyph and "K / Search"): keep at shell, relabel

Behavior: real. It opens the command palette, which routes
to destinations and filters to records (CommandPalette.tsx).
Operator: the desk operator searching by ID, and on the
phone face any persona reaching a destination faster than
the wall in Class N allows. Search earns shell placement.
Its face is defective, recorded at C3: the glyph advertises
a Mac keyboard shortcut on devices with no such key.
Disposition: keep the control; the face reads "Search",
with the shortcut hint served only where the platform has
the key it names.

### S7. The Packs button: survives, named as surviving

Behavior: real. It opens and closes the packs drawer, the
only door to pack import and export. Operator: every
persona, at the two moments packs move: loading a
population and exporting the working state. Disposition:
keep at shell.

### S8. The title and subtitle ("EAF Ops" / "Offline"): title keeps, subtitle drops

The title is the app's identity and stays. The subtitle
states the app's deployment posture to a viewer; it carries
no operator fact, because the standing state an operator
acts on is the pack chip beside it (which population, how
many items, or that none stands). Disposition: drop the
subtitle.

### The corrected shell form (zones, from the reference comparison)

Stated as zones, so the next shell is built against it
without re-deriving it:

- Identity line (permanent, one line): the app's name; the
  loaded pack's identity as a status fact (population, item
  count, pack standing) or its honest absence; the
  operator's name where an act will stamp it. This is the
  status bar's job in the VS Code form, moved to where this
  app's operators look first: state, never description.
- Destination zone (permanent): the grouped destination
  model of Class N's cure (Steam P1), rendered as a rail on
  desktop and as grouped tiles with a More index on phone
  (the Steam shell's two forms of one model). Rows carry
  served counts, and exceptions badge their destination
  (P3, P4). Search stands at this zone's head (S6).
- Work zone (the majority of the face): the surface itself.
  On the spatial and asset surfaces this zone is a viewport
  with a contextual inspector in the CAD form: palettes and
  properties belong to the selected object and the current
  tool, and stand only while they do.
- Contextual zone (appears with its state, clears with it):
  the divergence warning, the unsaved-changes standing, the
  asset-wanted list. These are the Packs panel's real facts
  today, and they belong on the face only while their state
  stands (the games discipline, as bounded by the conflict
  ruling above).
- Behind an intentional open: pack import and export (the
  Packs drawer, S7, already the right form), the storage
  detail (Class P2's facts compacted to state lines),
  output and message history.
- Nowhere: a generation badge, an architecture explanation,
  a posture subtitle, a preference toggle restating an OS
  default, a mode showcase. The element dispositions in
  S1 to S8 are read off this table: an element with no zone
  has no standing.

Every element on the shell still passes the two questions:
what changes when it is used, and whose work moment it is.
The zones add the third: which zone carries it, permanent,
contextual, or behind an open.

## Class N: Navigation form

### N1. The 26-destination flat wall

Evidence: the rendered nav (aria-label "Primary routes")
carries 26 buttons in one undifferentiated set, counted in
the DOM of the captured artifact and visible whole in the
owner's screenshot: Home, Register, Place, Plates, Sessions,
Identify, Triage, Audit, Custody, Print, Media, I/O, Intake,
Tribunal, Closeout, Events, Targets, Bench, Priority Matrix,
Scan, Audit Prog., Loadout, Guardrails, Logic Form, MMP,
Work Pkgs. No groups, no persona scoping, no served values.
Rulings: P1 (navigation is one grouped, persona-grouped
destination model rendered in the forms each surface needs;
a flat wall is the model unrendered), P2 (what a role cannot
act on does not appear in its navigation; here every
destination stands for every operator, including decision
surfaces the integrity floor reserves), P3 and P4 (rows
carry served counts and exception badges; here no row
carries a fact that makes it worth opening). Class: this is
the shell's primary navigation defect, and it recurs on
every surface because the wall is the shell.

### N2. Duplicate-adjacent destinations

Audit and Audit Prog. stand as separate destinations with
near-identical labels and the same icon (FileCheck2), two
audit surfaces an operator must guess between (Audit
Packet and Audit Programme). Media stands twice: as the
Media nav route and as the Media Mappings sub-tab inside
Home, both rendering MediaMappingsTab, one surface behind
two doors. Ruling: one canonical form; a destination exists
once in the model (P1), and two labels for one act area is
the divergence form Steam's register closed item by item.

### N3. Icon non-differentiation

One icon (ClipboardList) serves six destinations
(Sessions, Events, Targets, Bench, Priority Matrix, Scan);
ClipboardCheck serves two (Custody, Closeout), FileCheck2
two (Audit, Audit Prog.), PenLine two (Intake, Logic Form).
At phone width the wall reads as identical chips; the icon,
the one element meant to distinguish a row at a glance,
carries no distinguishing fact. Class of N1; recorded
separately because its cure (an icon per destination or
none) is separable from the grouping cure.

### N4. A second navigation stack inside Home

The default Home surface opens with its own tab bar of six
(BI Pareto, Pivot Matrix, Bay Heat-Map, Horizon, Spatial
Graph, Media Mappings, ReadinessOpsPanel.tsx), a navigation
stack under the shell's. Ruling: P10 (a family of surfaces
shares one frame; no surface renders its own navigation
stack under the shell's). The labels compound it: "BI
Pareto" names an analytics technique, not a piece of
operator work, which is explainer naming on a working
surface (Class S's class, standing inside a surface).

### N5. One destination, two surfaces

Home renders FieldOpsView or ReadinessOpsPanel according
to the mode switcher (S1), so the destination named Home
has no single standing content. Ruling: P1's one model;
a destination's surface cannot depend on a chrome state
the destination does not show.

## Class P: Explanatory prose on the face

Standing rule: no explanatory prose in any app surface;
served content, state, and honest absence stay, filler and
self-explaining apparatus go.

### P1. "Export records, then asset delta"

A bare instruction paragraph standing unconditionally at
the foot of the Packs panel (PacksPanel.tsx lines 150 to
152). It instructs the operator in the order of two acts
the panel itself should sequence; where an order is real,
the surface enforces or sequences it, and where it is not,
the sentence is apparatus. It renders in every state,
including the state where both exports are disabled.

### P2. The storage apparatus block

The Packs panel's storage details serve the app's internal
machinery as operator text: "Working-state composite: ...
serves. Member probes at open: ... ok; ... declined
(reason)", "localStorage probe: a sentinel from an earlier
session is present", "Save-back to a chosen file (File
System Access): present; the download round trip stands
either way", "Avoid private browsing (ephemeral)", "Local
cache only, export to save". Probes, sentinels, and storage
transports are the build's apparatus; the operator's facts
are three (state healthy or diverged, unsaved changes or
none, last export and when), and the panel's summary line
already carries the first. The rest is explainer text in
the Class S sense, standing inside a surface.

### P3. The help popover corpus

Beyond the header popover (S3), the Packs panel carries a
storage help popover ("Browser storage is a cache, not the
record. If cleared, the last exported packs are the
authoritative state."). The fact it carries is real and
belongs in the state line's form (what stands, what to do),
not in an explanation apparatus attached to a question
mark.

### P4. The home body as an instruction

In the no-pack state the entire Home body is "Import a
pack to view KPIs" over a button (BiDashboard.tsx line
249). A page whose whole content directs the opener to an
act the page cannot itself complete is an explainer page;
its cure is Class E's (the first-run face states the act
as its content and wires it, C1), and the prose form is
recorded here because the sentence pattern recurs.

### P5. The pattern beyond home: the Omni-Finder instruction

On the grouped family surface: "Showing X of Y rows, use
Omni-Finder (/ or the command-key glyph) or filter box to
jump straight to any ID" (GroupedFamilyAccordion.tsx line
260). The same class standing on a data surface: a served
count (real content) joined to an instruction in how to
use the app. Recorded as the class's census specimen
beyond the home face; Lane D's census covers its siblings.

## Class C: Controls without a determined behavior in the state shown

Standing rule (Steam): every button and link has a
determined real behavior; a download button renders only
when a real document stands behind it; P14's ground is
that a dead row violates the real-controls rule.

### C1. The dead Import Pack button on Home

The Home body's Import Pack button runs
document.querySelector('input[type="file"]')?.click()
(BiDashboard.tsx line 249). The file inputs live in the
Packs panel, which is not mounted while the packs drawer
is closed, and the drawer is closed in the state where
this button renders. The click therefore does nothing in
its standing state; if the drawer happens to be open, it
fires whichever input stands first in the document, a
target chosen by DOM order, not by the operator. A control
whose behavior depends on an unrelated drawer's state has
no determined behavior. This is the register's clearest
single conviction: the one act the first-run face exists
to offer is the act its button cannot perform.

### C2. Export buttons rendered disabled in the no-pack state

Export records pack and Export asset-delta pack render
with disabled set until a pack stands (PacksPanel.tsx
lines 141 to 148; the owner's screenshot shows both
greyed). A disabled control on the first-run face
advertises an act that cannot be taken and spends the
face's scarcest resource, the opener's attention, on it.
The download form of the rule: an export renders when a
pack stands behind it. Cure: the exports render in the
pack-standing state only; the no-pack panel carries the
import acts alone.

### Cross-references (counted in their home classes)

C3. The search control's Mac-only glyph on touch devices:
the label advertises an input the device does not have
(recorded at S6). C4. The Keyboard Desk mode offered on a
phone (recorded at S1).

## Class E: First-run and empty-state form

### E1. The home page's lead state is an absence

The first element of the header's control row is the chip
"No pack loaded", and in that state every destination in
the wall leads to the same one-line instruction (Class P4,
E2). The overlap is recorded plainly: the loading-path
cure itself (how a pack comes to stand loaded on the
hosted form) is owned by the pack-load cure act already in
flight, and this register does not re-cure it. The defect
registered here is the empty-state form, which no loading
cure fixes: a first-run face whose one real act is import
should state that act as its content, wired (C1), with the
navigation the act unlocks standing behind it, not present
the full 26-destination wall over an absence. P9's form
(unloaded is an empty frame, not placeholder content) is
the governing pattern.

### E2. The copied empty-state sentence names the wrong surface

Sessions, Plates, Place, and Identify each render "Import
a records pack to open the register." in their no-pack
state, one string copied across views, naming Register on
four surfaces that are not Register. Print Studio and
Triage name their own surfaces in the same sentence,
proving the correct form exists in the tree. Class:
copied prose with a wrong referent, the sentence form of
the divergence class; its census is Lane D's.

### E3. Navigation admits destinations whose surfaces cannot stand

With no pack loaded, 25 of 26 destinations resolve to the
same instruction line. P14 inverted: the pattern sheet
refuses a nav row whose destination does not exist; here
the destinations exist but cannot serve, and the wall
admits them all in the state where none can act. The cure
rides N1's grouped model with E1's first-run form: in the
no-pack state the shell presents the import act and the
destinations a pack unlocks are the model's, shown when
they can stand.

## Class D: Identity and data on the face

### D1. The Operator name / EDIPI field at the panel's head

The Packs panel's first element is a free-text field
labeled "Operator name" with placeholder "Operator /
EDIPI" (PacksPanel.tsx lines 25 to 32). Two defects in one
field. First, placement: an identity field stands ahead of
any pack and any act, at the head of the panel whose work
is pack movement; the name's one real use is stamping an
export, so its standing place is the export act. Second,
the identifier it solicits: EDIPI is the DoD personal
identifier, a sensitive identifier, and nothing on the
face states a served need for it; the export stamp is
served by a name. The field also gates nothing: exports
run with it empty, so as placed it is apparatus that
collects an identifier. Cure: the field leaves the panel
head; a name field stands at the export act, labeled as
the export stamp, and EDIPI is not solicited.

### D2. Population content standing with its data basis unstated

The Home surface's spatial and media sub-tabs take the
analytics population with no pack-standing gate
(ReadinessOpsPanel.tsx lines 90 to 96), and the live
render check of the deployed URL observed demo queue
content standing on Home while the header stated no pack
loaded. Content whose basis (fixture demonstration or
loaded register) the face does not state breaks the
posture rule (lessons annex L5: a demo surface's posture
is named on its face). The defect is the unstated basis,
not the content: with a pack standing the same tabs serve
the pack; with none, what renders is demonstration data
and must read as such or not render.

## Cure lanes (priced, not landed in this act)

Prices are lane-equivalents in the loop's standing form:
one lane is one surface act with its weighted interactions,
closed by a fresh-context critic and a fold.

- Lane A, shell cure (Class S entire, C3): UnifiedApp.tsx
  and HelpPopover. Drop the mode switcher, the C4 badge,
  the ? affordance, the Motion toggle, and the Offline
  subtitle; relabel search; Home becomes one surface (the
  Field form folds into the destination model as its phone
  form). Proof: captures at phone width and 1560x950
  against this register's inventory, element by element.
  One lane.
- Lane B, navigation model (Class N entire, E3): the
  grouped persona destination model (P1, P2), served counts
  and exception badges on rows (P3, P4), one door per
  surface (Media's duplicate closes; Audit and Audit Prog.
  take distinguishing names from their acts), the Home
  sub-tab stack folds into its surfaces (P10). Serial
  exception, named: Lane B edits UnifiedApp.tsx behind
  Lane A on the same file; the two lanes run A then B on
  that file while Lanes C and D run parallel. Two lanes.
- Lane C, packs panel and first run (P1, P2, P3, C1, C2,
  D1, E1): the panel recomposed (exports render when a
  pack stands; the storage block compacts to its three
  operator facts as state lines; the operator name moves
  to the export act as its stamp; EDIPI is dropped), the
  Home import button wired to the real import path, and
  the first-run face stated as the import act. One lane.
  Coordination: E1's form lands beside the pack-load cure
  act's loading path, neither duplicating the other.
- Lane D, cross-surface census cure (P5, E2, and the
  classes' siblings beyond home): the copied empty-state
  sentence and the instruction-line pattern censused
  across every view and cured to one shared empty-state
  form naming its own surface; instruction prose struck
  wherever the census finds it. One lane.

Total price: five lane-equivalents, four lanes, one named
serial exception (A before B on UnifiedApp.tsx). Each lane
closes with the standing critic and fold, and the fold
carries the two-leg publication as the rebase folds do.

## Publication

Published to Drive's Reports & Audits and Docs & Specs as
HOME-DEFECT-REGISTER-2026-12-20.md, byte-identical to this
home copy, verified by read-back listing; the Drive IDs
stand in the publication inventory
(`drive-publication-inventory.md`, the act after the third).
Registered in the tracker repo's `tools/drive_sync.py`
CORPUS_SET in the standing form.
