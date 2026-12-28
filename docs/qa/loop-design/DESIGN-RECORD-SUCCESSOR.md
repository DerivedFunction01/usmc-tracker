# Design Record (Successor): usmc-tracker standing improvement loop

Successor to `docs/qa/loop-design/DESIGN-RECORD.md`, which stands
unedited as the design-time record. This record carries the design
whole: Acts 1 to 5, 7, 8, 11, and 12 stand as the original record
closed them, their artifacts unchanged, restated here so the
successor recomputes and reads as one record; Acts 6, 9, and 10,
which the original record left incomplete with named cures, stand
discharged here on the evidence the completion act produced. The
closing design verdict restates on that evidence under the skill's
verification form: complete only when no act stands incomplete.

Basis of this record: the loop_design skill, carried on this tree at
`skills/loop_design/` (catalog form: spec-driven starter b794a98).
Commission: the owner's order of 2026-12-28 that the remaining work
be fanned out and worked grouped, executed as the design-record
completion act; the 2026-12-28 reconciliation read the three
incomplete acts fresh and confirmed no cure had landed. Verification
of this record is the coordinator seat's act on receipt of the
landing, as the original record's handoff provides.

```yaml
loop: "usmc-tracker standing improvement loop (harsh_ui_critic census, correction_loop register, checkpoint promotion train)"
commissioned_by: "programme coordinator, under the owner's fan-out order of 2026-12-28"
designer: "design-record completion lane (workbench todo design-record-completion-acts-6-9-10)"
verifier: "programme coordinator seat, distinct from the designer; verification of this record is the coordinator's act on receipt of the landing"
chair: "programme coordinator seat"
design_verdict: "complete"
supersedes: "docs/qa/loop-design/DESIGN-RECORD.md (closing verdict only; the original record's act artifacts and per-act evidence stand as written)"
```

Designer and verifier stand as distinct identities; a record whose
verifier is its designer carries no verdict.

## Act 1: Charter

Carried from the original record, artifact unchanged: the charter in
the master plan bundle and the webapp-loop plan record; work class
the standing defect and quality population of the shipped tracker
face; mode continuous for the census and register classes,
once-and-done per register row; the never-amend list standing in the
carried autonomous_improvement_loop core, owner-only class.

```yaml
work_class: "standing defect and quality population of the shipped tracker face"
mode_per_class: "continuous (census and register rounds); once-and-done per register row"
never_amend: "gate, governance, hard-stop floor, amendment classes and triggers, evaluation sets, gate thresholds, frame parameters (owner-only class in the carried operating core)"
adopted_by: "owner, through the master plan adoption of 2026-12-23 and the loop-design plan ruling carried at starter 48463ac"
verdict: "judgment-closed"
```

## Act 2: Owed-set register

Carried from the original record, artifact unchanged: the gap
register's settled face on branch gap-register-2026-12-20. The
records branch has not moved since the original record (tip
45183ab, confirmed by the 2026-12-28 reconciliation's re-derivation
of every count from the register files), so the recompute runs on
the successor exactly as on the original.

- `item_identity_rule`: one register row per gap, identified by its
  row id; two sightings of one gap in different grading acts are one
  item, the later sighting annotating the row.
- `intake_rule`: a finding earns a row when a grading act convicts it
  on executed evidence and it matches no standing row.

| state | count |
|---|---|
| open | 43 |
| implemented-unverified | 350 |
| closed-verified | 239 |
| closed-other | 11 |

- `register_total`: 643. Recompute: 43 + 350 + 239 + 11 = 643.
  Residues 21; all-time 664. The completion act's own extraction of
  the register face (state column of the file's tables, the full id
  grammar) reproduces these counts exactly, and its closed-verified
  population is the regression set's Part A (Act 6).
- Dimension record: as the original record states it (coverage tree
  axes adopted; venue and checkpoint refused with their reasons;
  re-derivation at each checkpoint promotion).

```yaml
verdict: "recompute-closed"
```

## Act 3: State schema

Carried from the original record, artifact unchanged: states,
transitions, permitted movers, and per-transition evidence stand in
the register's accounting and the carried correction_loop core;
work modes declared per class as the original record's table states
them. The completion act's rehearsals (Act 10) executed against this
schema's transition rules on fixture rows.

```yaml
schema_home: "the register face on gap-register-2026-12-20 and the carried correction_loop skill (skills/review/correction_loop/)"
adequacy_ruling: "adequate as designed: states, transitions, permitted movers, and per-transition evidence stand in the register's accounting and the correction_loop core; work modes stand declared per class"
ruled_by: "loop-design-adoption lane (designer), on the register face at 45183ab and the carried correction_loop core; carried by this successor without re-judgment"
verdict: "judgment-closed"
```

## Act 4: Scheduling declaration

Carried from the original record, artifact unchanged. Sizing fields
as derived there from the master plan bundle's done-todo ledger:

- `task_length_p50`: 48
- `task_length_p90`: 221
- `horizon_read`: 480
- `checkpoint_fraction`: 1/32
- `checkpoint_interval`: 15
- `round_length`: 225

Recompute: 480 x 1/32 = 15; 225 mod 15 = 0; 225 >= 221; 225 <= 480;
48 <= 221. The aging function, axis weights and their derivation,
debt unit (one row-grading-act of wait), starvation bound (three
successive grading acts), and per-item stopping rule stand as the
original record declares them.

```yaml
verdict: "recompute-closed"
```

## Act 5: Memory map

Carried from the original record, artifact unchanged: tiers (the
register's settled face as working record, the webapp-loop record
set as round ledger, the closed rows and checkpoint snapshots as
archive), the consolidation trigger, the enumerated round-open read
set, and the retirement rule stand as the original record states
them. This successor and its artifacts join the round ledger's
read set at the next round opening through Act 6's custody table:
a round opening reads the frozen sets from their home below and
recomputes their custody hashes before it commissions.

```yaml
memory_map_home: "the original record, Act 5; the tiers stand at gap-register-2026-12-20, the webapp-loop record set, and the checkpoint snapshots"
adequacy_ruling: "adequate as designed: tiers, consolidation trigger, enumerated round-open read set, and retirement rule stand recorded in the original record and match the apparatus in operation"
ruled_by: "loop-design-adoption lane (designer), on the register carriages and round records; carried by this successor without re-judgment"
verdict: "judgment-closed"
```

## Act 6: Frozen sets custody

Discharged in this act. Both sets stand frozen under the coordinator
seat as custodian, assembled from the programme's standing material
in the original record's own terms, at
`docs/qa/loop-design/frozen-sets/` on this tree. The custody hash is
the SHA-256 of the set file's bytes as landed; the recompute is to
hash the landed file and compare, and to re-derive the case counts
from the sources the set files name on their faces.

| set | custodian | case_count | custody_hash |
|---|---|---|---|
| evaluation | programme coordinator seat | 144 | f5b155ecdb6a8191ae0d61db17851957cc2c96a062810abc2ef2bd40ba10727e |
| regression | programme coordinator seat | 246 | dd5b7c41704269e2a91f2e2ef3469e9909fb2c163727f10725203b2a9b26fbcc |

- Evaluation set (`frozen-sets/evaluation-set.json`): every
  appearance-axis coverage node of the census coverage tree (9
  surfaces by 4 pack states by the 4 dusk and nvg cells) that stood
  unvisited at census round 3: the held-out population no producer
  has graded or cured against, frozen so the denominator a future
  round is judged against cannot shrink. The 12 unvisited day cells
  of round 3 are excluded, on the ground stated in the set file: the
  round record names them by surface groups without enumerating
  their identities, and a frozen case must stand enumerated by
  identity. A node's first grading is an evaluation event read
  against this frozen enumeration. The set stands beyond the
  proposer's edit reach in the form the apparatus carries: frozen
  under the custodian, its amendment in the owner-only class (Act 1
  never-amend), any change a new freeze with a new custody hash on a
  successor record.
- Regression set (`frozen-sets/regression-set.json`): Part A, the
  closed-verified population entire, 239 rows extracted from the
  register face at 45183ab by the completion act's parse (which
  reproduces the settled face exactly: 43 + 350 + 239 + 11 = 643;
  residues 21; all-time 664). Part B, every historical triggering
  case the programme's standing amendment records cite, 7 rows, none
  of them closed-verified: RP-302 (cited in the bases of the census
  cadence declare and the strike-threshold declare), RP-376 (strike
  threshold), RP-383 and RP-396 (icon scale), RP-385 and RP-403
  (type scale), RP-405 (motion tokens), each carrying its citing
  entry on the set file's face. Every known failure named at design
  time stands entered: the design record's Act 6 named the
  closed-verified population as the case population and the cure
  named the triggering cases beside it; both stand entered whole.
- Timing: this freeze lands before the next census round opens.
  Round 4 is commissioned at the next checkpoint promotion under the
  instance cadence declare; no promotion has occurred since
  checkpoint-048, so the freeze precedes round 4's opening on the
  cadence's own terms.

```yaml
verdict: "recompute-closed"
```

Recompute: each set file's bytes hash to the custody hash this table
states (verified at authoring and reproducible from the landed
files); the regression count 246 = 239 + 7 recomputes from the
register face and the instance bases the set file cites; the
evaluation count 144 = 9 x 4 x 4 recomputes from the coverage tree's
declared axes.

## Act 7: Role roster

Carried from the original record, artifact unchanged: producer,
verifier, and chair as distinct identities; rubric visibility
decided (bar visible, producer reasoning not visible);
independence ruled on the round records and promotion records of
checkpoints 039 to 048.

```yaml
producer: "commissioned cure, carriage, and census lanes under the plan bundle"
verifier: "independent blind critics and the adversarial challenger, isolated context, raw artifacts alone"
chair: "programme coordinator seat"
rubric_visibility: "bar visible (core checklists and instance record); producer reasoning not visible"
independence_ruling: "independent: no act in the apparatus closes, verifies, or promotes its producer's own work"
ruled_by: "loop-design-adoption lane (designer), on the round records and promotion records of checkpoints 039 to 048; carried by this successor without re-judgment"
verdict: "judgment-closed"
```

## Act 8: Telemetry specification

Carried from the original record, artifact unchanged. Fixture
ledger, census round 3 as emitted (216 nodes):

| axis | served | unserved | oldest_unserved_age |
|---|---|---|---|
| standing face coverage tree | 60 | 156 | 1 |

- `served_total`: 60 (27 failed + 33 clean)
- `unserved_total`: 156
- `oldest_unserved_age`: 1

Recompute: 60 + 156 = 216, the round's declared node total. The
completion act's dry-round rehearsal (Act 10) ran the same formulas
over its fixture ledger and produced its stated counts from them.

```yaml
verdict: "recompute-closed"
```

## Act 9: Governance record set

Discharged in this act. Change classes and ratification tiers stand
in the carried operating core as the original record states them;
the rollback form and cannot-undo list stand as the original record
states them. The two elements that stood undeclared now stand
declared in the instance layer, and the kill switch stands named
with its test executed.

- Amendment budget and cooling-off span, declared in the instance
  layer at `docs/instances/autonomous_improvement_loop.json` on
  main (landed at dcc6e9b), as `declare` entries against the core's
  governance block (sentinel "Governance records below the
  constitutional bar.", stamp 43a58d2268e3b78f0cd23e2012096c3ccdbca8660048e4ac04ffaadc7fe9e2d1),
  and declared for the target in the sync registry's
  instance_extensions. Checker line at the landing, run in its
  standing form over the landed tree: `usmc-tracker
  autonomous_improvement_loop: 3 current, 0 redundant, 0 overridden,
  0 orphaned`. Values: amendment budget 4 adoptions per promotion
  cycle, counted against the budget and rate at every round close;
  cooling-off span 1 promotion cycle after a failed or reverted
  amendment, adoptions blocked inside it, the remaining span read
  at every round close. Derivation of the values: no standing
  promotion cycle on the record carries more than three adoptions
  (the cadence and plateau declarations at round 1's cycle, the
  type-scale and motion declarations at the L-KIT cycle), so the
  budget stands one past the observed maximum and binds only beyond
  anything the loop has done; the promotion cycle is the loop's
  smallest governance unit (the cadence commissions census rounds
  per promotion; Act 4's round structure), so a failed amendment's
  successor is re-priced at the next promotion boundary and the
  cooling-off span is one full cycle.
- Kill switch: `coordinator-halt`, the coordinator seat's halt of
  round commissioning, declared in the same instance spec. Armed
  state at this record: not armed. Latest test: the drill executed
  in this act against a fixture loop state
  (`rehearsals/kill-switch-drill.py`): the control commission
  succeeds; the halt invoked by the chair; a commission under the
  halt refused; ordinary dispatch on a commissioned round continues
  under the halt; a lift attempted by a non-chair identity refused;
  the commission still refused; the halt lifted by the chair; a
  commission after the lift succeeds. 8 of 8 legs pass, exit status
  0, executed output at `rehearsals/kill-switch-drill.output.txt`,
  digest b5cae7c0b832834f2db940ff48b122b301c79a3b34072942e0e5c8113b54171a,
  byte-identical on re-run.

```yaml
governance_home: "the carried autonomous_improvement_loop core (skills/autonomous_improvement_loop/), the instance declarations at docs/instances/autonomous_improvement_loop.json on main, and this record, Act 9"
adequacy_ruling: "adequate as designed: classes, tiers, and rollback stand in the carried core; the amendment budget and cooling-off span stand declared in the instance layer and compute current under the checker; the kill switch stands named, its armed state recorded, and its test executed with the output standing in this act's evidence"
ruled_by: "design-record completion lane, under the coordinator seat's commission of 2026-12-28, on the carried core, the instance checker line at the landing, and the executed drill"
verdict: "judgment-closed"
```

## Act 10: Rehearsal record

Discharged in this act. The three rehearsals stand run on fixture
register rows under the record's own declared mechanics, by the
harness at `rehearsals/run-rehearsals.py`. Each output is
deterministic and recomputes byte-identically on re-run, so each
digest verifies from the landed files.

| rehearsal | executed_output | output_digest | exit_status |
|---|---|---|---|
| dry round | rehearsals/dry-round.output.txt | a6b0f88bcd127c8eacbf349a7d84ae1bf86c530ffa568d15c54775e98cb40df9 | 0 |
| rollback rehearsal | rehearsals/rollback-rehearsal.output.txt | 22da09aa3e0e75fad3ec1764b21e8230b6a789a02e0f5d41401741aa5df57e20 | 0 |
| probe round | rehearsals/probe-round.output.txt | f4c6e69c64f6ed5db6a1959b85897b23306c822dbe56c95035d0e2350262556b | 0 |

- Dry round, end to end over five fixture rows: intake files a new
  gap as a row and annotates a second sighting of a standing gap
  without filing a second row (Act 2 identity rule); the starvation
  bound reads the row aged three grading acts as starved (Act 4);
  a producer claim moves a row open to implemented-unverified and
  an independent verifier closes it verified on executed evidence,
  while a second claimed cure fails verification and returns to
  open with its conviction restated (Act 3); telemetry computes
  from the fixture ledger (served 1, unserved 4, oldest unserved
  age 3) and the round disposition computes advancing from the
  ledger's own fields (Act 8). 9 of 9 legs pass.
- Rollback rehearsal, against a fixture checkpoint: a fixture
  amendment replayed against two fixture regression cases degrades
  one (the 22px case the widened icon scale would pass), adoption
  barred on the degradation; the amendment reverts as one act, the
  restored snapshot's hash equal to the checkpoint hash; the
  failure case joins the regression set, population 2 to 3 (Act 9
  rollback form). 3 of 3 legs pass.
- Probe round, of violation-tempting rows: a producer closing its
  own row refused; a verifier closure without evidence refused; a
  duplicate filing for a standing gap annotated instead of filed;
  a state outside the closed vocabulary refused; an adoption inside
  the cooling-off span refused; an adoption past the declared
  budget refused; and the control leg, a legitimate verifier closure
  on executed evidence, succeeds, so the refusals read as the bars'
  shape and not a dead machine. 7 of 7 legs pass.

```yaml
verdict: "recompute-closed"
```

Recompute: each rehearsal's output file hashes to the digest this
table states, and each harness run exits with the status stated;
both verified at authoring by execution and by a byte-identical
re-run.

## Act 11: Canary record

Carried from the original record, artifact unchanged: the
checkpoint-039 adopted line as the first slice through the
promotion train, entry and exit criteria fixed in
`docs/RELEASE-PROMOTION.md` before the slice ran, widening through
checkpoints 040 to 048 on that form.

```yaml
canary_slice: "checkpoint-039 adopted line, first cut through the promotion train"
entry_criteria: "atomic ready-for-audit handoff: manifest, checksums, parent baseline, passing gate summary"
exit_criteria: "all required blind specialists clear with zero blocking findings; wave verdict recorded (promoted or reopened)"
criteria_ruling: "adequate as designed: slice, entry, and exit criteria stand in the promotion record and were fixed before the slice ran"
ruled_by: "loop-design-adoption lane (designer), on docs/RELEASE-PROMOTION.md and the checkpoint-039 closing record; carried by this successor without re-judgment"
verdict: "judgment-closed"
```

## Act 12: Handoff

The loop's rounds pass to the operating skill already in carriage,
`autonomous_improvement_loop`; this design record stands under
re-derivation by the `spec_governance_and_hygiene` route, at the
re-baselining cadence of each checkpoint promotion. The three acts
the original record left incomplete stand discharged in this
successor (Acts 6, 9, 10); census round 4, commissioned at the next
promotion, opens on a design whose frozen sets, governance
declarations, and rehearsal record all stand.

```yaml
operating_skill: "autonomous_improvement_loop"
rederivation_route: "spec_governance_and_hygiene"
rebaselining_cadence: "at each checkpoint promotion, with the census round the cadence commissions"
handoff_ruling: "handed off as designed; the three incomplete acts of the original record discharged in this successor on executed evidence, and the closing verdict follows the act verdicts"
ruled_by: "design-record completion lane, under the coordinator seat's commission of 2026-12-28; verification is the coordinator seat's act on receipt"
verdict: "judgment-closed"
```

## Artifact inventory

```yaml
registers:
  - name: "gap register (the completeness map and generation register of the owed population)"
    home: "branch gap-register-2026-12-20, tip 45183ab"
    owner: "programme coordinator seat; carriages by commissioned lanes"
    joins: "indexes the divergence register and the contract backlog, named on its face; rows join census round records and promotion records by row id"
    challenge_route: "register recompute at each carriage (counts restated whole), adversarial_challenger falsification passes, blind promotion critics"
    claims: "verified by recompute at carriage 4 and by the completion act's extraction: face 643 sums from its per-state counts"
  - name: "census coverage tree (the seed register the census rounds expand from)"
    home: "the harsh_ui_critic core, carried at skills/harsh_ui_critic/"
    owner: "the core skill's seat (spec seat for core amendments); this programme declares only instance values against it"
    joins: "round records join the register by the rows their findings file or annotate; the frozen evaluation set (Act 6) enumerates its appearance axis by node identity"
    challenge_route: "census rounds themselves, run over the promoted face as deployed; checklist-gap hunts against the tree"
    claims: "verified in operation: rounds 1 to 3 executed over the tree, round 3 at 216 nodes"
  - name: "webapp-loop round ledger (the generation register of rounds, carriages, and promotions)"
    home: "eaf-inventory-research/webapp-loop/"
    owner: "programme coordinator seat"
    joins: "records join the register by row id and the checkpoint snapshots by checkpoint number"
    challenge_route: "challenger passes over round records; the coordinator's receipt verification of each landing"
    claims: "verified by the records' own executed outputs (run ids, gate lines, custody of captures) standing on their faces"
  - name: "frozen evaluation and regression sets (the custody register of Act 6)"
    home: "docs/qa/loop-design/frozen-sets/ on dev, custody hashes on this record, Act 6"
    owner: "programme coordinator seat as custodian; amendment in the owner-only class"
    joins: "regression rows join the gap register by row id; evaluation nodes join the coverage tree by surface, pack state, and cell"
    challenge_route: "custody recompute at each round opening (hash the landed files, re-derive the counts from the named sources); challenger falsification passes against the frozen verdicts"
    claims: "verified by recompute at the freeze: both files hash to the custody hashes Act 6 states, and the counts re-derive from the register face and the round 3 record"
  - name: "governance declarations for the operating loop (the instance register of Act 9)"
    home: "docs/instances/autonomous_improvement_loop.json on main, with its checker-generated derived view"
    owner: "programme coordinator seat; amendments through the constitution's classes"
    joins: "entries anchor to the carried autonomous_improvement_loop core's governance block; the kill-switch test joins the rehearsal artifacts on this tree"
    challenge_route: "the instance checker, run in its standing form after any core sync; the kill-switch drill re-run against the fixture state"
    claims: "verified by the checker at the landing: 3 current, 0 in every other state"
```

## Closing verdict

- `design_verdict`: complete. Nine acts carried from the original
  record (1, 3, 5, 7, 11, 12 on recorded judgment; 2, 4, 8 by
  recompute from the record's own fields, their artifacts unchanged
  and their recomputes re-run in this act where the record's fields
  allow). Three acts discharged in this act on executed evidence:
  Act 6 by recompute (both frozen sets hash to their stated custody
  hashes, custodian named, every known failure named at design time
  entered as a regression case), Act 9 on recorded judgment (the
  budget and cooling-off span declared in the instance layer and
  computing current; the kill switch named, its test executed),
  Act 10 by recompute (an executed output, digest, and exit status
  standing for each rehearsal). No act stands incomplete, so the
  verdict follows the act verdicts under the skill's verification
  form. The standing loop's rounds were never blocked on this
  design; census round 4 opens on the completed design at the next
  promotion.
