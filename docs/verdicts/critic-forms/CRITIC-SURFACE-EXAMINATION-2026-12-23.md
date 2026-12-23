# Critic Surface Examination: The Bookmarks Panel and the Header Bar, 2026-12-23

Commissioned on the owner's own captures from the live face
(2026-12-23 ~09:38 EST, two screenshots), put to this side as
one question: "How did this pass this side critic." This
examination answers that question on its face (§2), grades
the two surfaces claim by claim (§3, §4), and files what it
convicts (§5). Mode: Challenge, on the component-intent
census. Family: §5A (b), shell and surface apparatus. No
code is edited in this act.

## 1. Basis and evidence

The deployed face at https://usmc-tracker.vercel.app,
checkpoint-032 build, v3.25.0-cp032-rc1, driven with
Playwright through this machine's standing local mirror of
the origin (the challenger run's form), in the loaded state:
the motor-t pack standing, verified on the drive itself by
the pack status pill ("motor-t (612 items)") and by the
shell title following the pack ("Motor Transport / HMMWV
Fleet Showcase"). The surfaces were censused at six widths
(1440, 1024, 834, 660, 528, 390) with every control's
geometry and computed style read from the rendered face,
and every control's behavior probed by act (apply, save,
toggle, switch, open, close). The owner's two captures stand
as the operator's rendered evidence and are graded as such.
Evidence home: surface-exam-watch/ in the research home
(census.json, census2.json, and the capture set: desktop
and phone home, header, and bookmarks captures at desktop,
834, 528, and 390 widths). The tree graded is the promoted
checkpoint-032 tree (origin main 0df8a7f), whose source is
cited only where it names the mechanism behind a rendered
measurement; every conviction below rests on a rendered
measurement or a probed act, not on source reading.

## 2. The owner's question, answered

How did this pass this side's critic: because no standing
instrument's scope reaches the thing convicted. The passes
grade claims, and no claim was ever made about these two
surfaces. Pass 23's family-(b) leg attacked
checkpoint-032's stated delta (the storage line, the
manifest, the version, the screenshot set); the header
appears in that verdict once, as a field name,
header_overlaps, in the builder's own snapshot set, a
field that has stood absent for three consecutive
checkpoints without any instrument treating the absence
as a finding. The loaded gate, the only standing drive of
the face, asserts text hygiene, pack standing, route
presence, document-level horizontal overflow, and one
storage line's height; it drives the home route, where the
bookmarks panel stands, without a single assertion on the
panel, and it reads the header only for the pack pill's
text. The battery's five static legs read text and tree;
its two rendered legs are the loaded gate and a
text-shaped anti-slop spec. The two instruments that do
measure rendered geometry and appearance
(dom_geometry_gate.mjs, appearance_probe_gate.mjs) stand
in the tree's own gate folder unwired into the battery's
seven legs, and the geometry gate's clipping check in any
case excuses any element sitting inside a deliberate
scroll container, which is the bookmark strip's exact
phone-width form. Every instrument's scope ends before
rendered composition: what a control is for, whether its
form matches its intent, and whether its grouping holds at
the width in the operator's hand. The gap is filed as
RP-263.

## 3. Claim ledger

| # | Claim (the surface as it presents itself) | Verdict |
| --- | --- | --- |
| C-1 | The bookmark controls do what they say: a bookmark applies its saved view; "+ Save view" saves the current one | STANDING |
| C-2 | The bookmark strip renders in the form its own design specifies for it | FALLEN |
| C-3 | The strip's composition holds at phone width: nothing scrolls sideways, nothing is clipped | FALLEN |
| C-4 | The panel's apparatus is proportionate: a strip and a filter row over the dashboard | FALLEN |
| C-5 | The operator can collapse the filter apparatus where it stands open | FALLEN at 641–1024 widths; standing at phone widths |
| C-6 | DAY / DUSK / NVG is a display-polarity switch and behaves as one | STANDING |
| C-7 | "⌘K / Search" opens search | STANDING |
| C-8 | "Packs" opens the pack drawer | STANDING |
| C-9 | The "☰ Home" control is what it appears to be: a way home | FALLEN |
| C-10 | The header's navigation grouping stands at every width | STANDING, its phone and tablet visibility gated by C-9's control |

Behavior evidence for the standing claims, from the
drive's probes: FSMAO Audit and MT Clean Check each change
the dashboard and take the active mark; "+ Save view"
opens a name field, the saved view joins the strip, and it
survives a reload. The polarity control cycles the root
element's theme light, dark, nvg, light on successive
clicks. The Search button opens the command palette; the
Packs button opens the drawer listing both packs, and this
drive switched the standing pack from eaf to motor-t
through it. The shell title follows the standing pack.
These stand because the attacks on them failed on
evidence; what falls below falls on measurements, not on
the behavior, which is real throughout. The defect class
on both surfaces is form and composition, not function.

## 4. Findings

### The bookmarks panel (Home, BI Pareto sub-tab, SlicerBar)

F-1. The strip never renders in its designed form
(C-2). The theme's own design for the class
(tokens-layout-01.css) is a borderless text tab: no full
border, no radius, a 2px bottom rule carrying the state,
12px text. The rendered buttons measure, at every width
censused, a 1px solid border on all four sides, a 4px
radius, and 11–11.5px text: small bordered boxes. The
kit Button's base form defeats the class's design, and
the class is then redefined under five further sheets
(gc4-03, gc4-04, gc4-07, gc4-09b, gc4-11, ui-part2), so
what renders at any width is the stack's residue, not a
form anyone specified. At widths of 1024 and below, and
on coarse pointers at any width, a touch-target rule
inflates the boxes to 44px tall; on the owner's capture
the five controls stand as five card-sized bordered
boxes floating in an otherwise empty card. Filed as
RP-259. Cross-point RP-241 (the G-C4 override stack, of
which this class is a measured instance).

F-2. At phone widths the strip is a horizontal scroll
strip with its affordance suppressed (C-3). At 528 and
390 the row computes to flex-wrap nowrap with overflow-x
auto: scrollWidth 548 against clientWidth 470 (528) and
348 (390). MT Clean Check and "+ Save view" stand
off-canvas; two sheets independently suppress the
scrollbar (scrollbar-width none; the webkit scrollbar
display none), and an earlier sheet's fade mask, itself
the subject of a prior cure recorded in the source
("Remove mid-word mask clip on mobile Home Night Shift
bookmark"), has been replaced by this scroll form. This
drive's phone capture reproduces the clip the prior cure
named: "Night Shif" cut at the card's edge. The standing
shell ruling is no horizontal chip scroll; the strip is
one, with the scroll cue removed. Filed as RP-260.

F-3. The card's bulk is breakpoint luck (C-4, C-5).
At desktop the whole bar stands 99px tall. From 660 to
1024 the collapse control renders at 0×0 while the
five-field slicer grid stands permanently open and wraps
to two and three rows: the bar measures 195px at 1024,
211px at 834, 284px at 660, apparatus the operator
cannot dismiss at exactly the widths where it is
largest. At phone widths the inverse: the grid collapses
(display none) behind the Filters / Show row, which
works as probed (the grid opens to 355px on tap,
aria-expanded flips), and the card carries the strip,
the toggle row, and nothing else, the owner's capture's
form. No width renders the panel as designed: a strip,
a collapsible filter row, and the dashboard. Filed as
RP-262 (the suppressed collapse control); the strip's
share is RP-259's.

### The header bar

F-4. The "☰ Home" control names a destination and
performs a menu (C-9). The control is the mobile nav
toggle. Its glyph is the hamburger (the menu icon); its
text is the active route's label, read off state, not an
act: "Home" while home is active, "Register" after this
drive navigated to the register through it. Its click
opens and closes the grouped nav rail (aria-expanded
flips, the rail takes its open class) and never
navigates; the hash does not move. Glyph and label name
two different acts, and the act the label names, going
home, is not among the acts the control performs. At
desktop it is correctly hidden (0×0 measured). At 834 it
stands in the header's control row at 74×44 among the
polarity, search, and packs controls, four same-form
bordered boxes of which three are actions and one is a
state display wearing an action's form; at 390 it stands
as a full-width 356×44 bar under the controls, the
owner's second capture's form. Below 1024 it is the only
visible navigation control on the face, so the face's
wayfinding is gated by the one control whose label
misstates its act. Filed as RP-261.

F-5. What stands in the header. The polarity segmented
control is the kit's SegmentedControl, renders as one
group with the selected segment marked, and behaves as
probed (C-6). Search and Packs are kit Buttons with
glyph, label, and (for Packs) aria-expanded, each doing
the act it names (C-7, C-8). The grouped rail with its
four named groups renders at desktop and inside the
toggle's open state at smaller widths (C-10). The
version string stands in the header as its own bordered
box ("v3.25.0 (cp032-rc1)"); that standing is already
convicted on RP-04's row and is recorded here as a
cross-point, not re-filed.

## 5. Register acts in this examination

Filed open in the gap register §9, all on G's line:

| ID | Class | Price |
| --- | --- | --- |
| RP-259 | The bookmarks strip's designed form defeated: one class, six sheets, the kit base supplying the border the design forbids | 1 |
| RP-260 | The bookmarks strip as a horizontal scroll strip at phone widths, scrollbar suppressed, controls off-canvas | 1 |
| RP-261 | The mobile nav toggle labeled with the current route's name under a menu glyph | 0.5 |
| RP-262 | The slicer collapse control suppressed at 641–1024 while the grid stands permanently open | 0.5 |
| RP-263 | No standing instrument censuses rendered chrome composition or component intent (this examination's own gap) | 0.5 |

Each row carries its cure stated as the standard the
surface must meet and a decidable closing leg, in the
register. The register stands at 501 items all-time after
this act: standing whole 481 unique IDs (open 463,
implemented-unverified 6, closed-verified 13,
closed-other 3), closed residues 20, archived 20;
standing whole plus archived equals the all-time total
and the residue count equals the archive count. No row
closes in this act and no row was eligible for the
pruning test beyond the standing closed set, which this
act does not move.

## 6. Publication

This verdict is published to Drive Docs & Specs and
Reports & Audits as CRITIC-SURFACE-EXAMINATION-2026-12-23.md,
byte-identical in both folders and read back verified;
the gap register's standing copies in both folders are
updated in place in the same act, and the records branch
(gap-register-2026-12-20) carries this verdict and the
maintained register. The act is registered in
webapp-loop/drive-publication-inventory.md. No tracker
product code was edited; the code-edit pause stands
untouched.
