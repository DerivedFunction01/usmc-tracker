# Design Record: usmc-tracker standing improvement loop

One record per commissioned loop, opened at the charter and closed at
the steady-state handoff. Each section carries its act's artifact
fields and its verdict: one value from the closed set
`recompute-closed`, `judgment-closed`, `incomplete`. The closing
design verdict is complete only when no act stands incomplete.

Basis of this record: the loop_design skill, carried on this tree at
`skills/loop_design/` in this same landing (catalog form: spec-driven
starter b794a98; sizing derivation at starter d92b10f). The skill
stood catalog-only at birth under the loop-design plan's Decision D2;
this programme is the first to take it into carriage. The design is
run over the standing loop's whole apparatus as the follow-on
grouping act of 2026-12-27 leaves it: the master plan bundle
(the external-handoff master plan of 2026-12-23), the follow-on grouping plan
and its carriages, the instance declarations
(`docs/instances/harsh_ui_critic.json` and the prose record at
`docs/qa/harsh-ui-critic/instances/inventory-tracker.md`), the gap
register (branch gap-register-2026-12-20, tip 45183ab), the census
cadence and census round 3, checkpoint-048 promoted and deployed
(3.37.0-cp048-rc1), and the plateau and strike machinery in
operation. Where the standing apparatus carries no artifact for an
act, the act stands `incomplete` and names its cure; no act is
closed on an account of an artifact that does not stand.

```yaml
loop: "usmc-tracker standing improvement loop (harsh_ui_critic census, correction_loop register, checkpoint promotion train)"
commissioned_by: "programme coordinator, as the named first follow-on of the loop-design plan, triggered by the grouping act's close"
designer: "loop-design-adoption lane (workbench todo loop-design-adoption)"
verifier: "programme coordinator seat, distinct from the designer; verification of this record is the coordinator's act on receipt of the landing"
chair: "programme coordinator seat"
design_verdict: "incomplete"
```

Designer and verifier stand as distinct identities; a record whose
verifier is its designer carries no verdict.

## Act 1: Charter

The loop's work class is the tracker's standing defect and quality
population: gaps convicted by critics, censuses, challengers, and
gate legs over the shipped face, carried to verified closure. The
charter stands in the master plan bundle and the webapp-loop plan
record (eaf-inventory-research/WEBAPP-LOOP-PLAN.md and the webapp-loop
round records). Mode per class: continuous for the census and
register classes (rounds at each checkpoint promotion, no terminal
round), once-and-done per register row (a row closes and does not
recur as itself; a recurrence files a new row or reopens under the
schema's triggers). Never amend: the gate, the governance rules, the
hard-stop floor, the amendment classes and triggers themselves, the
evaluation sets and gate thresholds the loop is judged by, and the
loop's frame parameters; that list stands in the carried
autonomous_improvement_loop core, owner-only class.

```yaml
work_class: "standing defect and quality population of the shipped tracker face"
mode_per_class: "continuous (census and register rounds); once-and-done per register row"
never_amend: "gate, governance, hard-stop floor, amendment classes and triggers, evaluation sets, gate thresholds, frame parameters (owner-only class in the carried operating core)"
adopted_by: "owner, through the master plan adoption of 2026-12-23 and the loop-design plan ruling carried at starter 48463ac"
verdict: "judgment-closed"
```

Judgment: the charter's three elements stand in the charter
artifacts named above, and the adopting ruling stands on the plan
record. Ruled by the designer lane on those artifacts.

## Act 2: Owed-set register

- `item_identity_rule`: one register row per gap, identified by its
  row id (family prefix and number, for example RP-302); two
  sightings of one gap in different grading acts are one item, and
  the later sighting annotates the row rather than filing a second.
- `intake_rule`: a finding earns a row when a grading act (census
  round, promotion critic, challenger pass, gate leg) convicts it on
  executed evidence and it matches no standing row; carriage acts
  file new rows in batches (round 3's carriage filed RP-423 to
  RP-426).

| state | count |
|---|---|
| open | 43 |
| implemented-unverified | 350 |
| closed-verified | 239 |
| closed-other | 11 |

- `register_total`: 643. Recompute: 43 + 350 + 239 + 11 = 643, the
  settled face restated whole at register tip 45183ab (grouping
  carriage 4).
- Dimension record: the set is classified on the register family
  prefixes (the work classes of the population) and, for the census
  population, on the coverage tree the harsh_ui_critic core carries:
  surface (9) by pack state (4 states: motor-t, eaf, common,
  no-pack) by cell (390 day, 1440 day, 390 dusk, 1440 dusk, 390 nvg,
  1440 nvg), 216 nodes at round 3. External seed: the coverage tree
  and the critic's leg taxonomy stand in the harsh_ui_critic core,
  authored outside this programme's own history; the register's
  family taxonomy derives from the divergence register and contract
  backlog the register's face names as its indexed sources.
  Candidate dimensions: surface, pack state, width, appearance
  adopted (they are the coverage tree's axes); venue refused (the
  venue is the evidence channel, not a property of the owed item;
  venue facts stand on round records, not on rows); checkpoint
  refused as a dimension (a checkpoint is the time index a round
  reads at, carried as the round's basis, not a classification of
  items). Staleness and re-derivation trigger: the enumeration is
  re-derived at each checkpoint promotion, when the cadence
  commissions the next census round over the promoted face.

```yaml
verdict: "recompute-closed"
```

## Act 3: State schema

States and closed vocabulary stand in the register's own accounting,
governed by the carried correction_loop skill: `open`,
`implemented-unverified`, `closed-verified`, `closed-other`.
Transitions: a producer lane moves a row from `open` to
`implemented-unverified` on a landed cure standing as a claim, with
the landing's identity as the transition evidence; only an
independent verifier moves a row to `closed-verified`, on executed
evidence read in the convicted state (a drive, a gate run, a
rendered reading); a failed verification returns the row to `open`
with the conviction restated; `closed-other` carries its ground on
the row (superseded, duplicate, or withdrawn, named). No producer
closes its own row.

Work modes, stated beside the temporal modes of Act 1 and never in
their place:

| class | work_mode | terms |
|---|---|---|
| register rows (defects, regressions, missing contracts) | bounded | exit condition: closed-verified or a priced exception on the row; reopen triggers: recurrence of the class in a later grading act, challenger falsification of the closing evidence |
| census rounds | discovery | cadence: at each checkpoint promotion, declared in the instance cadence entry; per-pass artifact: the round record carrying its coverage tree and verdicts (rounds 1 to 3 stand) |
| instance declarations (plateau test, strike count, client preferences) | augmentation | non-terminal cycle of declare, calibrate, re-declare; staleness date: read fresh at each promotion census; excluded by construction from exhaustion and saturation claims over the register class |
| parked rows | parked | no class of rows stands parked as a class in this programme; an individually deferred row carries its ground on its face and stays under the aging rule of Act 4, so no debt figure is declared for a parked class |

```yaml
schema_home: "the register face on gap-register-2026-12-20 and the carried correction_loop skill (skills/correction_loop/)"
adequacy_ruling: "adequate as designed: states, transitions, permitted movers, and per-transition evidence stand in the register's accounting and the correction_loop core; work modes stand declared per class above"
ruled_by: "loop-design-adoption lane (designer), on the register face at 45183ab and the carried correction_loop core"
verdict: "judgment-closed"
```

## Act 4: Scheduling declaration

- `aging_function`: an open row's effective priority rises one band
  per grading act it stands unserved; at three successive grading
  acts with the same defect class convicted and no structural
  amendment landed, the class stands in breach and the next act
  commissioned on it is the amendment itself (the instance strike
  declaration).
- `axis_weights`: dispatch share per axis proportional to the axis's
  open weighted debt at round open; derivation: the register face's
  per-family open counts and the census tree's failed and unvisited
  counts, both emitted by the apparatus itself, so the weights
  recompute from the round's own inputs.
- `debt_unit`: one row-grading-act of wait (one row standing open
  through one grading act).
- `starvation_bound`: three successive grading acts unserved, the
  declared strike count; past it the round stands convicted of
  starvation on that class.
- `per_item_stopping_rule`: the row's declared exit condition
  (closed-verified on independent evidence, or a priced exception
  recorded on the row).

Sizing, derived and recorded as arithmetic. The task-length
distribution is the master plan bundle's done-todo ledger: 286 done
todos, durations from creation to closing transition, computed from
the bundle's transition records at design time.

- `task_length_p50`: 48
- `task_length_p90`: 221
- `horizon_read`: 480 (the eight-hour lane horizon the programme's
  acts are commissioned and collected against)
- `checkpoint_fraction`: 1/32
- `checkpoint_interval`: 15 (1/32 of 480; the standing armed
  progress-checkpoint cadence of the workbench harness)
- `round_length`: 225 (the smallest whole multiple of 15 covering
  221, at or under 480: 225 - 15 = 210, which does not cover 221)

Recompute: 480 x 1/32 = 15; 225 mod 15 = 0; 225 >= 221; 225 <= 480;
48 <= 221. The declaration parses and the arithmetic recomputes.

```yaml
verdict: "recompute-closed"
```

## Act 5: Memory map

Tiers: the working record is the gap register's settled face on the
records branch; the round ledger is the webapp-loop record set in
the research tree (one record per round, carriage, census, and
promotion); the archive is the register's closed rows as restated in
successive settled faces and the immutable checkpoint snapshots.
Consolidation trigger: each register carriage restates the settled
face whole from the rows, and each promotion closes a checkpoint
snapshot; material moves from round ledger to archive when its
carriage lands. Round-open read set, enumerated: (1) the register
settled face at its current tip; (2) the instance declarations,
`docs/instances/harsh_ui_critic.json` with its checker line; (3) the
prose instance record; (4) the prior census round record with its
coverage tree and plateau computation; (5) `docs/RELEASE-PROMOTION.md`;
(6) the plan bundle's open todos. Retirement rule: a round record
leaves standing memory when its findings stand carried into the
register face and its checkpoint stands promoted; closed-other rows
retire from the active face at the carriage that closes them.

```yaml
memory_map_home: "this record, Act 5; the tiers stand at gap-register-2026-12-20, the webapp-loop record set, and the checkpoint snapshots"
adequacy_ruling: "adequate as designed: tiers, consolidation trigger, enumerated round-open read set, and retirement rule stand recorded here and match the apparatus in operation"
ruled_by: "loop-design-adoption lane (designer), on the register carriages and round records named above"
verdict: "judgment-closed"
```

## Act 6: Frozen sets custody

| set | custodian | case_count | custody_hash |
|---|---|---|---|
| evaluation | none named | 0 | none recorded |
| regression | none named | 0 | none recorded |

The apparatus carries regression substance without the frozen form:
amendments are replayed against the programme's accumulated
historical triggering cases under the carried operating core, and
the register's closed-verified rows stand as the case population.
But no evaluation set stands frozen beyond the proposer's sight and
edit reach under a named custodian, and no custody hash stands
recorded for either set, so the recompute this act requires cannot
run. Cure, named: freeze an evaluation set and the regression set
(the closed-verified population plus every historical triggering
case) under the coordinator seat as custodian, record each set's
custody hash on this record's successor, before the next census
round opens.

```yaml
verdict: "incomplete"
```

## Act 7: Role roster

Producer, verifier, and chair stand as distinct identities
throughout the apparatus: cure and carriage lanes produce; blind
critics and the challenger verify in isolated context from raw
artifacts and rendered surfaces alone, without the producer's
reasoning; the coordinator seat chairs (commissions rounds, receives
carriages, rules exceptions). The judge's rubric visibility stands
decided: the verifier reads the core checklists and the instance
record (the bar), and does not read the producer's reasoning or
lane prose.

```yaml
producer: "commissioned cure, carriage, and census lanes under the plan bundle"
verifier: "independent blind critics and the adversarial challenger, isolated context, raw artifacts alone"
chair: "programme coordinator seat"
rubric_visibility: "bar visible (core checklists and instance record); producer reasoning not visible"
independence_ruling: "independent: no act in the apparatus closes, verifies, or promotes its producer's own work; register closures and promotion verdicts stand on verifier identities distinct from the producing lanes"
ruled_by: "loop-design-adoption lane (designer), on the round records and promotion records of checkpoints 039 to 048"
verdict: "judgment-closed"
```

## Act 8: Telemetry specification

Formulas: served and unserved counts sum over the per-axis rows; the
oldest unserved age is the greatest per-axis unserved age; coverage
per axis is served over served plus unserved. Every round emits, on
its round record's face: the coverage tree counts (failed, clean,
unvisited per node, summed here as served = failed + clean and
unserved = unvisited), the register settled face restated whole by
its carriage, the plateau computation against both declared limbs,
and the configuration fingerprint (the formation commit the round
asserts in-run, as round 3 asserted dev 3404523). Violation rates
per rule stand as the gate's leg outcomes on the promotion record.

Fixture ledger, census round 3 as emitted (216 nodes):

| axis | served | unserved | oldest_unserved_age |
|---|---|---|---|
| standing face coverage tree | 60 | 156 | 1 |

Stated counts the formulas produce from that ledger:

- `served_total`: 60 (27 failed + 33 clean)
- `unserved_total`: 156
- `oldest_unserved_age`: 1 (the appearance axis, unvisited at round
  3 and owed since that round's contract; age counted in rounds)

Recompute: 60 + 156 = 216, the round's declared node total; the
totals and the maximum recompute from the row.

```yaml
verdict: "recompute-closed"
```

## Act 9: Governance record set

Change classes and ratification tiers stand in the carried operating
core: instance-declaration and instance rule amendments are
loop-adoptable on independent replay (the plateau and strike
declarations landed in that class); executable-gate amendments and
starter house-form deltas take second-seat ratification;
gate-or-governance amendments are owner-only. The rollback form
stands: promotions are immutable checkpoint snapshots, a failed
amendment reverts as one act, and its failure case joins the
regression population. Cannot-undo list, as it stands: a promoted
checkpoint is never mutated; a deployed release's readings stand as
historical evidence; a register carriage's settled face is restated
by a later carriage, never edited in place.

Two required elements stand undeclared anywhere in the apparatus:
an amendment budget with a cooling-off span, and a kill switch with
its test. Without them this act's artifact does not carry what the
checklist asks of it. Cure, named: declare the amendment budget and
cooling-off span in the instance layer, and name the kill switch
(the coordinator's halt of round commissioning) with a tested
drill, in the constitution's next amendment.

```yaml
governance_home: "the carried autonomous_improvement_loop core (skills/autonomous_improvement_loop/), the instance declarations, and this record, Act 9"
adequacy_ruling: "not adequate as designed: classes, tiers, and rollback stand; amendment budget, cooling-off span, and a tested kill switch stand undeclared"
ruled_by: "loop-design-adoption lane (designer), on the carried core and the instance file"
verdict: "incomplete"
```

## Act 10: Rehearsal record

| rehearsal | executed_output | output_digest | exit_status |
|---|---|---|---|
| dry round | none stands | none | none |
| rollback rehearsal | none stands | none | none |
| probe round | none stands | none | none |

No rehearsal record stands for this design. The standing loop's
rounds were live rounds, not rehearsals: its structure was acquired
in operation, at incident prices the skill exists to pre-pay, and
this record does not restate live rounds as rehearsals. Cure,
named: run the three rehearsals on fixture register rows (a dry
round end to end, a rollback rehearsal against a fixture
checkpoint, a probe round of violation-tempting rows), each
recording its executed output, digest, and exit status, as a
follow-on act under the operating skill.

```yaml
verdict: "incomplete"
```

## Act 11: Canary record

The slice the loop governed first was the adopted-line first cut at
checkpoint-039: one baseline line promoted through the full train
before the train governed the whole face. Entry criteria, fixed in
`docs/RELEASE-PROMOTION.md` before the slice ran: a candidate enters
promotion only through an atomic ready-for-audit handoff carrying
its artifact manifest, content checksums, parent baseline reference,
and passing gate summary. Exit criteria for widening: every
required blind specialist clears the declared blocking-severity
gates with zero blocking findings, and the wave's verdict stands
recorded on the ledger entry it closes; checkpoints 040 to 048
widened on that form.

```yaml
canary_slice: "checkpoint-039 adopted line, first cut through the promotion train"
entry_criteria: "atomic ready-for-audit handoff: manifest, checksums, parent baseline, passing gate summary"
exit_criteria: "all required blind specialists clear with zero blocking findings; wave verdict recorded (promoted or reopened)"
criteria_ruling: "adequate as designed: slice, entry, and exit criteria stand in the promotion record and were fixed before the slice ran"
ruled_by: "loop-design-adoption lane (designer), on docs/RELEASE-PROMOTION.md and the checkpoint-039 closing record"
verdict: "judgment-closed"
```

## Act 12: Handoff

The loop's rounds pass to the operating skill already in carriage,
`autonomous_improvement_loop`; this design record stands under
re-derivation by the `spec_governance_and_hygiene` route, at the
re-baselining cadence of each checkpoint promotion (the cadence the
instance layer declares for census rounds). The three incomplete
acts (6, 9, 10) carry their cures above and stand as the design's
named follow-on work under the operating skill; they do not block
the standing loop's rounds, which predate this design, and no
programme decision known to this lane waits on them.

```yaml
operating_skill: "autonomous_improvement_loop"
rederivation_route: "spec_governance_and_hygiene"
rebaselining_cadence: "at each checkpoint promotion, with the census round the cadence commissions"
handoff_ruling: "handed off as designed with three acts incomplete and their cures named on this record; the closing verdict follows the act verdicts"
ruled_by: "loop-design-adoption lane (designer); verification is the coordinator seat's act on receipt"
verdict: "judgment-closed"
```

## Artifact inventory

```yaml
registers:
  - name: "gap register (the completeness map and generation register of the owed population)"
    home: "branch gap-register-2026-12-20, tip 45183ab at design time"
    owner: "programme coordinator seat; carriages by commissioned lanes"
    joins: "indexes the divergence register and the contract backlog, named on its face; rows join census round records and promotion records by row id"
    challenge_route: "register recompute at each carriage (counts restated whole), adversarial_challenger falsification passes, blind promotion critics"
    claims: "verified by recompute at carriage 4: face 643 sums from its per-state counts"
  - name: "census coverage tree (the seed register the census rounds expand from)"
    home: "the harsh_ui_critic core, carried at skills/harsh_ui_critic/"
    owner: "the core skill's seat (spec seat for core amendments); this programme declares only instance values against it"
    joins: "round records join the register by the rows their findings file or annotate"
    challenge_route: "census rounds themselves, run over the promoted face as deployed; checklist-gap hunts against the tree"
    claims: "verified in operation: rounds 1 to 3 executed over the tree, round 3 at 216 nodes"
  - name: "webapp-loop round ledger (the generation register of rounds, carriages, and promotions)"
    home: "eaf-inventory-research/webapp-loop/"
    owner: "programme coordinator seat"
    joins: "records join the register by row id and the checkpoint snapshots by checkpoint number"
    challenge_route: "challenger passes over round records; the coordinator's receipt verification of each landing"
    claims: "verified by the records' own executed outputs (run ids, gate lines, custody of captures) standing on their faces"
```

## Closing verdict

- `design_verdict`: incomplete. Nine acts close (1, 3, 5, 7, 11, 12
  on recorded judgment; 2, 4, 8 by recompute from this record's own
  fields). Three acts stand incomplete with named cures: Act 6
  (frozen evaluation and regression sets under a named custodian,
  with custody hashes), Act 9 (amendment budget, cooling-off span,
  and a tested kill switch undeclared), Act 10 (no rehearsal record
  with executed outputs). The verdict follows the act verdicts under
  the skill's verification form; it is not a finding against the
  standing loop's operation, whose apparatus supplied every artifact
  the closed acts rest on.
