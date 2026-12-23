# Exploration Protocol: Iterating Design Directions Before the Contract Locks

Draft for owner approval. On adoption this document folds into
the tracker repo's `docs/` and the handoff package, and the
package changes listed in its final section land in the same
act. Until adoption it governs nothing.

## Purpose

The package's design rules were written as production
conformance rules: they assume a design exists and keep every
later surface consistent with it. Applied to a greenfield with
no direction chosen, they converge the first attempt instead of
exploring. This protocol adds the missing phase. Design
directions are explored divergently, under an integrity floor
only, and the contract (design language, exemplar, conformance
review) is derived from the chosen direction at lockdown, not
imposed before it.

The method is the established one, named so its evidence can be
checked: parallel design (several structurally different
designs produced independently, then merged or selected, beats
iterating one design; Nielsen & Faber, IEEE Computer 1996;
NN/g), parallel prototyping (multiple prototypes before
feedback produce more divergence and better outcomes than
serial iteration; Dow et al., ACM TOCHI 2010), set-based
concurrent engineering (carry a set of alternatives, narrow by
elimination as evidence arrives, commit late; Ward, Sobek et
al. on Toyota practice), and the Double Diamond's second
diamond (diverge on solutions, then converge at a selection
gate; Design Council, 2005). This protocol is those four in
this package's form.

## Phase structure

**Phase 0, framing.** The personas, the backend's served
derivations, and the sample populations are fixed inputs. No
view is designed in this phase. The weighted interactions are
named (this round: plate select-to-highlight, the location
surface, the Section Chief's decision act).

**Phase 1, exploration.** Directions are built and evaluated
under the exploration rule set below. The design language, the
exemplar, and the rubric's conformance criteria do not apply
in this phase; a direction is not failed for diverging from
them, because they do not yet describe anything chosen.

**Phase 2, selection.** The owner selects a direction, or a
merge of directions in the parallel-design form (the merged
design takes named elements from named directions, each
element's origin recorded). Selection is the gate; it is the
owner's, and it closes Phase 1.

**Phase 3, lockdown.** The contract is written from the chosen
direction, within one pass of selection:

- The design language is rewritten descriptively: its
  hierarchy, density, and component vocabulary describe the
  chosen system. The component set is whatever the chosen
  direction uses, named and justified from it; it is extensible
  afterward by the same design-record justification route the
  language already carries.
- The exemplar is replaced: the chosen direction's fullest view
  becomes the calibration record, written to the exemplar's
  completeness standard.
- The critic rubric's conformance criteria (hierarchy,
  generic-table default, exemplar parity) re-point at the new
  language and exemplar. The integrity criteria are unchanged;
  they never stopped applying.
- From lockdown, the full production rule set binds: mock
  discipline in its commitment form, conformance review before
  anything is shown, the brief's acceptance shape.

"Locking the contract" means exactly this: after Phase 3, a
divergent layout is a defect again, because there is now a
chosen system for it to diverge from.

## The two rule sets

### The integrity floor (binds in every phase, including exploration)

These protect data truth and role truth; none of the observed
sameness came from them, and none is relaxed at any phase.

1. No derivation in the frontend. A value the backend does not
   serve is never computed in a view, in any phase.
2. Non-computable never renders as zero, as empty, or as any
   other state's value. Conflicts render as parallel records.
   A blank on-hand never renders as stock.
3. Provenance is visible where a row's facts are shown; a
   commercial equivalent renders with its standing-in-for
   target; etched numbers are never identity.
4. Location is a reference into the finite location tree.
   Queue items hold no map position, in any representation.
5. Role truth: a persona who does no data entry (the Section
   Chief) gets no entry controls, in any direction.
6. Both sample populations, every direction, every evaluation.
   A direction that only works on one population has mistaken
   an instance for the method.
7. Nothing exploration produces enters the register. Synthetic
   and speculative material lives in the direction's own files,
   fenced by the rules below, and is never imported.

### The convergence rules (suspended or relaxed in Phase 1, restored at lockdown)

1. **Component vocabulary.** Suspended as a closed set. A
   direction composes whatever components its architecture
   needs; its design record names them. At lockdown the chosen
   direction's components become the vocabulary.
2. **Exemplar parity.** Suspended. No direction is written to
   the exemplar's form; each direction's record follows the
   direction-record form below instead.
3. **Rubric conformance criteria** (hierarchy order,
   generic-table default, exemplar parity). Suspended as
   pass/fail gates in Phase 1. The rubric's integrity criteria
   (served data, no filler in the commitment sense, states
   rendered as themselves, identity and provenance, both
   populations) stay on, in the exploration form of rule 4
   below.
4. **Mock discipline, exploration form.** Phase 1 artifacts are
   *probes*, not mocks: a probe is explicitly not a commitment
   about what will ship, and is labelled a probe wherever it is
   shown. Inside a probe:
   - A **speculative layer** is admitted: an element the
     backend does not serve (a trend, a change-since group, a
     readiness bar, guidance copy) may be built, visibly marked
     speculative on the surface itself, and each such element is
     filed as a backend gap in the direction's record, in the
     package's gap form. An unmarked speculative element is an
     integrity fail (it is an invented field wearing no label),
     not a discipline lapse.
   - Captions and explanatory copy are admitted only inside
     the direction's design record, never on the probe surface;
     the no-filler rule governs surfaces in every phase.
   - At lockdown, the chosen direction's probes are rebuilt as
     mocks under full mock discipline: every speculative
     element is either served by a landed backend derivation,
     kept visibly speculative by an explicit owner ruling, or
     cut. Nothing speculative crosses into production by
     default.
5. **Flavor interchangeability.** Relaxed in Phase 1. A
   direction may be built web-first with web-only interaction
   (hover, pan, plate hotspots, drag), because Phase 1 is
   choosing an architecture, not a flavor. Each web-only
   behavior is recorded in the direction's record with its
   degradation question stated (what the workbook and print
   flavors do with this act), not pre-answered. The open
   generation-flavor decision stays open and is informed, not
   settled, by what the directions show.
6. **Map and plate fences, exploration form.** The map may
   render any backend-served state over its geometry (counts
   are one served roll-up, not the only one); rule 4 of the
   floor still binds (tree references only, no guessed
   positions). A **synthetic plate** is admitted in a probe:
   a plate image constructed for the probe, labelled synthetic
   on the surface, with synthetic callouts, used to exercise
   select-part-see-on-plate. A synthetic plate and its callouts
   never enter the register, never appear in a production mock,
   and are destroyed or archived with the direction at
   selection; the plate contract governs production plates
   unchanged.
7. **Typography.** Free in Phase 1 within the offline
   constraint: platform stacks or embedded fonts both satisfy
   offline, and the probe records which it used. Type
   discipline (sizes, hierarchy by weight and spacing) returns
   at lockdown as part of the descriptive design language.

## Direction requirements

- **Count.** At least three directions, at most five, per
  exploration round. (Parallel-design evidence: three is where
  the gain starts; beyond five the evaluation cost outruns it.)
- **Structural difference test.** A direction is admitted only
  if it differs from every other admitted direction in at
  least two of: (a) its primary organizing object (the item,
  the location, the event, the pipeline, the plate, time);
  (b) its home act (the first thing its primary persona does
  on opening it); (c) its navigation model (queue, tree, board,
  graph, calendar, spatial). A direction differing only in
  skin, shell, typography, or component styling is a variant,
  not a direction, and is recorded as a variant of its parent.
- **Seeds are a floor, not a menu.** The seed set in the
  accompanying analysis starts the round. A direction may be
  originated outside the seeds entirely; the structural test,
  not the seed list, admits it. A round whose directions all
  come from the seeds has met the floor, not the aim.
- **Both populations.** Every direction renders against the
  EAF and Motor Transport samples, honestly, including its
  empty and non-computable states.
- **Weighted interactions.** Every direction exercises, in its
  own architecture's terms: plate select-to-highlight (on a
  labelled synthetic plate), the location surface as more than
  a count chart, and the Section Chief's decision act.
- **Design record per direction** (one document each): the
  architecture and its organizing object; the home view's
  logic; what the direction optimizes and what it sacrifices;
  its persona coverage and where each weighted persona's
  pressure lands; its speculative elements with their gap
  filings; its web-only behaviors with their degradation
  questions; its synthetic plates, labelled. A direction
  without a record is not evaluated.

## Evaluation

Directions are compared, not conformance-checked:

1. **Persona walkthroughs.** Each direction is walked against
   the constructed personas: for each weighted persona, the
   reviewer performs the persona's act in the direction and
   records where the persona's design pressure held, where it
   strained, and where the direction served a persona the
   others did not (or failed one the others served).
2. **Task checks.** Three tasks, timed and error-noted, on
   both populations where the data supports them: (a) find why
   a named maintenance event is blocked, to the blocking items;
   (b) decide the awaiting-order list: which items get ordered,
   which expedited, which accepted short; (c) locate every
   instance of one named part, across kits and locations.
3. **Integrity subset.** The floor is checked per direction:
   any floor violation fails the direction as built (it may be
   cured and re-walked once), regardless of its other scores.
4. **The selection gate.** The owner selects, or directs a
   merge, from the walkthrough and task records. Scores inform;
   they do not select. The selection and its reasons are
   recorded in the chosen direction's record.
5. **Archive.** Losing directions are kept in the package as
   considered-and-not-chosen records: their design records,
   their evaluation results, and the selection's reasons. They
   are not deleted and not rebuilt; a later round may revive a
   seed from them, as a new direction, through the structural
   test.

## Anti-collapse guards, both directions

- **Premature convergence** (the failure this protocol fixes):
  no conformance rule applies before lockdown; no direction is
  reviewed against another direction's architecture; the first
  build of a round is never the only build.
- **Endless exploration** (the symmetric failure): one round is
  at most five directions and one selection gate. When the gate
  is reached, the owner selects, merges, or explicitly rules
  the round failed with its reason recorded; exploration does
  not continue by drift, and a second round needs that ruling
  behind it. After lockdown, re-opening exploration is an
  owner ruling of the same weight as the original adoption,
  not a reviewer's preference.

## What adoption changes in the package

1. This protocol is added to `docs/` and to the package
   builder's document list; the package README's contents list
   names it.
2. `FRONTEND-BRIEF.md` gains a phase statement: the brief's
   design commission runs under this protocol; the design
   language, exemplar, and rubric conformance bind from
   lockdown, and the brief's deliverables for Phase 1 are
   direction records and probes, not mocks.
3. `SKILLS.md` gains the probe as a second artifact class
   beside the mock (skill 6 amendment): probes under the
   exploration form of mock discipline, mocks under the
   commitment form, each labelled, neither shown as the other.
4. `CRITIC-RUBRIC.md` gains a phase split: the integrity
   criteria apply in every phase; the conformance criteria
   (C2, C8, C10) apply from lockdown, and its verdict form
   records the phase the review ran under.
5. `DESIGN-LANGUAGE.md` and `EXEMPLAR-EXCEPTION-VIEW.md` are
   not edited at adoption. They are marked, by the brief's
   phase statement, as the pre-exploration draft contract:
   the language's rules stand as defaults a direction may
   argue against in its record, and both documents are
   rewritten from the chosen direction at lockdown.
6. The package's verification gains one check: the protocol
   document is present in the built package.
