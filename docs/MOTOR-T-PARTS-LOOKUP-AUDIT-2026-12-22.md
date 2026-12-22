# Motor T Parts-Lookup Audit, 2026-12-22

The parts-lookup job measured against its incumbent, the
three pack claims verified first-hand, and the critic
coverage account for the task. Basis: the checkpoint-018
tree as it stands on origin main (4275fc6, G-C4 v3.10.0),
its Motor T fixture pack (packs/motor-t, 612 seed rows),
and the Motor T register of record (80 rows, the
register-snapshots/motor-t-3521-3531 snapshot of
2026-12-20). Two bounds stand on the whole account, from
the owner's rulings of 2026-12-22: the Motor T pack is a
fixture population, so every pack finding below is a
fixture-quality fact, never a claim about a live
register; and no cure filed here adds explainer prose to
the tracker UI, the provenance distinction carried
structurally (served labels, states, elements) in the
RP-08 family's cured form.

## Part 1. The task audit

### The persona and the task

The task: a Marine with a HMMWV discrepancy (the worked
example throughout: a worn front ball joint, the subject
of TM 9-2320-280-24P Figure 144, Front Control Arms,
Ball Joints, and Mounting Hardware) must arrive at the
exact part identity and put it into the supply chain.
The persona who does this job is the Motor T maintainer
(3521/3531, the motor transport maintenance chief and
mechanic population). Stated on the record:
personas.md carries no such persona. The standing set
(personas.md, 2026-12-19) is nine personas, all
EAF/NAMP-side; its maintainer is the EAF Maintainer
(7011, work centre), whose stated work is tools, kits,
and counts, not vehicle repair parts. The lookup below
is therefore run under a named persona gap, priced as
MT-07; the closest standing design pressure is persona
1's own (entry must be faster than the paper it
replaces, or the persona routes around the system). A
persona-deepening act stood commissioned in parallel
(2026-12-22 02:31 EST) and had not landed when this
audit was written; this audit's basis is the standing
personas.md, and the deepening reconciles to this
account's rows when it lands.

### The incumbent baseline, counted

The incumbent is the multi-book lookup, counted in the
Steam v2 form (interaction cost per task: clicks, taps,
scrolls, repeated entries; the steampowernj critic
instance scores "Clicks/steps burden" explicitly, its
line 19). Counted on the TM PDF form of the same books:

- (a) Visual find, RPSTL: open TM 9-2320-280-24P (1
  act), to the figure index (1), scan to Figure 144 (1
  scroll), open the figure (1), match the assembly
  visually and read the callout number (the visual act
  itself). 4 counted acts plus the match.
- (b) The Repair Parts List work package for that
  figure: to the work package (1), find the item row
  by item number (1 scroll), read NSN, CAGE, and part
  number off the row (0). 2 counted acts. Legs (a) and
  (b) together: 6 counted acts, zero re-entries, all
  three identifiers in hand.
- (c) Document and submit: the LTI (NAVMC 10560)
  takes about 7 field entries; GCSS-MC takes a sign-in
  (2), a Service Request / ERO form (about 10 entries,
  the part identity among them re-entered), and the
  Parts Request (about 4). About 25 counted acts, the
  part identity entered three times across the chain.

### The tracker path, counted, per bullet

(a) The visual find. The tracker's spatial surface
carries the HMMWV as a whole-vehicle mesh (7 Motor T
archetypes, one mesh per vehicle variant): Home, the
Spatial sub-tab (2 acts), orbit and zoom on the mesh
(3 to 5 acts) reach no figure decomposition, no
assembly breakdown, and no callouts; the RPSTL's
figure structure exists nowhere in the spatial layer.
The plate path: to Plates (1 act), scan the plate
index (1 scroll), open PLT-MT-F144 (1 act). The plate
detail serves a parts table (callout, item, part
number) from the register rows, but the illustration
itself, the thing the maintainer matches the assembly
against, does not stand: no plate image file for any
Motor T plate stands in the tree, the F144 media
record is an external reference, not embedded (Part 2,
claim (a)), and the face's own fallback for an unheld
plate is that no image payload is held. The visual
act, the bullet's substance, cannot be performed in
the tracker for Motor T. The operator spends 6 to 11
acts across the two attempts and still owes the
book's leg (a) whole. Verdict: Gemini's claim stands,
strengthened. The tracker does not fail to beat the
book on this bullet by a margin; it cannot perform
the bullet.

(b) NSN, CAGE, and part number. Two sub-paths stand
over the register of record, and one identifier
stands nowhere:

- Nomenclature-first (the operator already knows the
  name): Register (1 act), type the fragment in
  search (1 entry), open the row (1 act), read the
  identity line (0): 3 counted acts to part number
  and NSN for a held row. The register carries them:
  78 of 80 rows carry an NSN, 76 of 80 a part number,
  62 of 80 a plate and callout. Identify serves the
  same identifiers in its candidate rows in 4 counted
  acts. This sub-path beats the book's 6 acts for
  legs (a) and (b) combined, for the two identifiers
  it reaches.
- Figure-first (the bullet's own start): Plates (1),
  open the plate (1), scan the parts table (1
  scroll): the table's columns are callout, item,
  and part number; NSN is not among them, so the
  decisive identifier costs a second surface (2
  further acts to the Register row). 5 counted acts,
  and the path starts from a plate index that names
  plates by ID, the figure's title standing only in
  the media layer's shifted record (Part 2, claim
  (a)).
- CAGE: no path at any count. The string stands
  nowhere as a field: not in the fixture pack's seed
  schema (26 row keys, none of them CAGE), not in the
  register's schema (25 columns, none of them CAGE),
  not in any view. The bullet's third identifier can
  never land in the tracker as it stands.
- The fixture pack fails the bullet outright. The
  612-row population the API serves carries no
  figure, item, or CAGE field at all, and no lookup
  surface in src reads its rows; its part kind (54
  rows) carries a blank NSN on 44 rows, and its only
  steering-adjacent rows are four identical tie rod
  ends at a placeholder part number (TIE-ROD-ref).
  For the worked example the pack holds no ball
  joint row and no control arm row at all (Part 2).
- Provenance at the moment of use: over the register,
  the per-row basis class is served (the Register
  detail's Provenance row, the Identify candidate's
  provenance phrase). Over the fixture pack, the
  per-row class (catalog_ref_type: military NSN
  verified, NSN proxy verified, OEM verified,
  commercial verified, commercial proxy) is carried
  in the seed and served on no surface, so the
  operator cannot tell a TM-verified row from a proxy
  row where the pack is the population in front of
  them. Filed as MT-04, its cure structural under the
  owner's bound (a served label and state, no prose).

Verdict on (b): Gemini's claim stands on the pack it
named, with one scope qualification recorded. On the
fixture pack the bullet fails outright. On the
register of record a partial path exists and beats
the book on two of three identifiers for held rows;
the bullet as specified (NSN, CAGE, and part number,
reached from the figure and item) cannot complete,
because CAGE stands nowhere and the figure-first path
ends without NSN on its own surface. The claim's
substance, that the tracker does not beat the TM PDF
on this bullet, stands.

(c) Document, open, submit. No tracker act exists
for any part of this bullet: no LTI surface, no
NAVMC 10560 form, no Service Request or ERO
creation, no Parts Request act, no GCSS-MC handoff
in src, searched whole. ERO and SR stand only as
pre-seeded synthetic strings on fixture holds
(SYN-ERO-2101 and kin) and as a null field on all
but 10 fixture rows: read-only evidence of acts
taken in GCSS-MC, never an act the tracker performs.
The operator leaves for the incumbent's leg (c)
whole, about 25 counted acts, on top of whatever
legs (a) and (b) cost them in the tracker. Verdict:
Gemini's claim stands whole. (The GCSS-MC submission
itself stands outside the tracker by the standing
anti-persona ruling, the supply system is not
replaced; what the tracker owes and does not carry
is the handoff that ends the re-entry, filed as
MT-06 in that bound.)

Gemini's verdict over the three bullets, that the
tracker does not beat the TM PDF yet on any of them,
stands on all three, with the (b) qualification
above. It is graded here on this side's counted
evidence, not inherited: legs (a) and (c) fail in
kind, not in degree, and leg (b) completes only in
part, over a population Gemini's claim did not name,
missing one of its three identifiers everywhere.

## Part 2. The three pack claims, verified first-hand

All counts taken by this side from the checkpoint-018
tree's packs/motor-t/inventory_seed.json (612 rows)
and src/core/data/media-mappings.json on 2026-12-22.
Fixture-quality facts throughout, under the owner's
bound.

(a) The F144 plate record. CONFIRMED in substance,
its attachment corrected. The asset record for
AST-MT-PLT-MT-F144 stands field-shifted in both
baked copies (media-mappings.json and
spatial-overlay.json): its title reads "documented",
a stray token, and the figure's full descriptive
sentence (TM 9-2320-280-24P Fig. 144, Front Control
Arms, Ball Joints, and Mounting Hardware, with the
figure-equals-plate, item-equals-callout note) sits
in rendition_grade. Every sibling plate carries the
arrangement the other way (F169: the figure title in
title, the grade token "own" in rendition_grade).
The record functions as a placeholder: no image file
for the plate stands anywhere in the tree, its notes
read "External image reference (not embedded)", and
its verification status is provisional. The 7
coverage gaps stand in the same file, at entity
level, not the plate's: media-mappings.json's
coverage_gaps carries exactly 7 Motor T entries
(MT-00001, MT-00002, MT-00050, MT-00051, MT-00053,
LOC-MT-009, LOC-MT-010, each no_media_mapping),
against 53 EAF entries. The claim's count is the
file's Motor T gap count; the plate's own defect is
the shift and the absent image.

(b) The slash-joined part numbers. CONFIRMED
exactly. 28 rows carry the string "GEP 6.5L / 4L80E
/ NV242" verbatim in the part_number field (all
vehicle kind, all OEM verified class). The field's
wider condition: 54 rows in total carry a
slash-joined drivetrain configuration string there
(28 the GEP string, 16 Caterpillar C12 / Allison
HD4070P, 8 Banks 6.6L / Allison 2500SP, 2
Caterpillar C12 / Century Wrecker Body). A
configuration stands where a part number belongs;
filed as MT-10.

(c) The blank NSNs. CONFIRMED exactly. 238 of the
612 rows carry a blank NSN; 374 carry one, matching
critic pass 2's count and the seed's own
verified_nsn_lines field. The blanks concentrate by
kind: all 36 consumable rows, 80 of 84 tool family
rows, all 60 vehicle and trailer rows, 18 of 378
SL3/BII rows, and 44 of the 54 part rows, the kind
the lookup's second bullet exists to serve. By
class, every blank stands in the OEM verified (60),
commercial verified (160), or commercial proxy (18)
classes; the two NSN verified classes carry theirs
whole. Filed as MT-11, inside the fixture bound: the
fact convicts the fixture's fitness to demonstrate
the lookup, and claims nothing about any live
register.

Gemini's checkpoint-019 source audit stands in
flight on its side; nothing in this part is taken
from it.

## Part 3. The coverage account

Whether any critic pass on this side has ever graded
this task. Plainly: no pass has run the lookup as a
task. What stands instead, from the record:

- The representation census priced the identifiers'
  presentation: RP-10 (part number and NSN joined in
  one cell), RP-53 (empty cells standing as values;
  closed-verified at pass 9 on checkpoint-018),
  RP-54 (the FSC cell's placeholder and client-side
  derivation), RP-61 (empty cells across the Plates
  tables), RP-66 (Identify's joined identifiers and
  raw provenance vocabulary), RP-168, RP-176. Every
  one grades how the identifiers render on a surface
  already reached, none grades reaching them.
- The checkpoint-016 audit convicted the command
  palette's dead part scope on Motor T (the part
  actions empty on that population); pass 7's attack
  on the extended palette case then failed on the
  promoted checkpoint-016, the scopes found building
  from the loaded pack, and SN-06 closed. In the
  checkpoint-018 source the part scope builds
  generically over the first 120 loaded items
  (CommandPalette.tsx, the partActions map). The
  scope's existence has been graded three times; its
  use in the lookup never.
- The personas were used for flow and navigation
  comparison (the seed and persona comparison, the
  SN and FC rows): navigation elements graded per
  persona, standing, degraded, or never built. No
  persona was ever driven through a counted task
  against a contract on this programme. The counted
  measure itself (clicks, taps, scrolls, repeated
  entries per persona task, scored in the
  steampowernj instance and in the generic critic's
  review leg) has never been run on the tracker
  before this account; Part 1 is its first
  application, and the contract it tested against is
  the incumbent book's own counted cost.

Two gaps in the instrument itself, filed as findings
with priced cures: the persona-set gap (no Motor T
maintainer persona stands in personas.md, so the
programme's most concrete supply task is no
persona's stated work; MT-07) and the instance gap
(no tracker critic instance file exists in the
harsh_ui_critic instances form, declaring the
tracker's surfaces, flows, and personas the way
Steam's steampower-v1-only instance (53 lines:
surfaces, flows, personas for the acceptance walk)
and steampowernj instance (57 lines: the
clicks/steps burden scored at its line 19) declare
theirs; the tracker's critic work has run on the
generic skill and the loop plan's local form alone;
MT-08).

## Rows filed

Filed in the gap register at section 14 (MT-01 to
MT-11), all open, all on Gemini's line (G) except
MT-07 and MT-08, which stand on this side's own
programme record (B). Prices in the programme's
standing terms.

| ID | Gap in one line | Price |
| --- | --- | --- |
| MT-01 | No RPSTL figure is embedded or reachable for Motor T: the plate carriage for the five figures the register's rows cite (F144, F169, F333, F20, APPB) stands incomplete, rasters unembedded, callouts unanchored to any illustration | 3 |
| MT-02 | The fixture pack cannot serve the lookup: no figure, item, or CAGE field in the seed schema, no rows for the Figure 144 subject, placeholder part numbers (TIE-ROD-ref) standing as data | 2 |
| MT-03 | CAGE is carried nowhere: no field in the pack schema, the register schema, or any view, so the RPL row's third identifier can never land | 1.5 |
| MT-04 | The fixture pack's per-row provenance class (catalog_ref_type) is carried and never served: no surface shows which rows are TM-verified and which are proxy | 1 |
| MT-05 | The plate detail's parts table omits NSN, the lookup's decisive identifier, costing a second surface per part | 0.5 |
| MT-06 | No parts-request handoff exists: the item row cannot produce the packet (NSN, part number, CAGE, quantity) that ends the re-entry into GCSS-MC | 2 |
| MT-07 | personas.md carries no Motor T maintainer persona; the parts-lookup job is no persona's stated work | 0.5 |
| MT-08 | No tracker critic instance file exists, and no counted task drive has ever been run on the tracker | 0.5 |
| MT-09 | The F144 asset record's fields stand shifted in both baked copies (media-mappings.json, spatial-overlay.json) | 0.25 |
| MT-10 | 54 fixture vehicle rows carry slash-joined drivetrain configuration strings in the part_number field, 28 of them the GEP string verbatim | 0.5 |
| MT-11 | The fixture's part kind cannot demonstrate the lookup's second bullet: 44 of its 54 rows carry a blank NSN | 1 |

Total priced: 12.75. No code was edited in this
account; the owner's pause stands untouched.
