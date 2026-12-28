# Roles

The roles standing in this repo, each stated as pointers; the surfaces pointed at carry the substance.

## Coordinator

Charge: the programme seat: staffs and briefs lanes, verifies arming from the workbench record, carries register carriage and landings.

Skills it runs: `coding_plan`, `correction_loop`.

Checklists it executes: the plan form in `skills/coding/coding_plan/SKILL.md`; the arming record in the bundle of record, `.plans/2026-12-23-gemini-handoff-master-plan/`.

How its loop turns: its charge is the programme loop itself; the flow stands in `docs/loop-flow.md` (The programme loop). Cadence intent: continuous while commissions stand open; a lane's stall is read from the workbench record at one missed 15-minute interval. Inputs: commissions and register rows, recorded as todos in the bundle of record and in the register on the records branch (`gap-register-2026-12-20`). Outputs: landings on `origin/main` and `origin/dev`, register state carried on the records branch.

## Lane

Charge: works one briefed act in its own worktree and lands or hands back its delta with its evidence.

Skills it runs: `coding_implementation`; `coding_plan` for plan-authoring lanes.

Checklists it executes: the checklist its brief names, carried on its todo in the bundle of record (`.plans/2026-12-23-gemini-handoff-master-plan/todos/`), with the brief's two standing clauses standing on the todo beside it.

How its loop turns: one act per commission, armed as a todo in doing state at a 15-minute progress-checkpoint cadence (intent; spacing is the harness's); venue work fires and collects by run id only. Inputs: its brief, on the todo of record. Outputs: its landing or its handoff record, and the todo closed done with the act's account.

## Round critic

Charge: grades a round or union point it built nothing in, from the rendered and loaded state, and renders the verdict the act closes on.

Skills it runs: `harsh_ui_critic`; `adversarial_challenger` in its falsification form, armed for this programme by the instance declaration at `docs/instances/adversarial_challenger.json`.

Checklists it executes: the grading machinery in `skills/review/harsh_ui_critic/review.md` and `skills/review/harsh_ui_critic/challenge.md`, and the skill's census and measurement modules under `skills/review/harsh_ui_critic/` (`census-checklist.md`, `census-measurement.md`).

How its loop turns: one grading per round or union point, at the union point in `docs/loop-flow.md` (The programme loop). Inputs: the united tree and its rendered face. Outputs: the verdict, recorded on the act's record and folded into register state on the records branch.

## Census critic

Charge: runs the standing-face census rounds over the promoted face and grades the face against the census checklist.

Skills it runs: `harsh_ui_critic`.

Checklists it executes: the census modules of `skills/review/harsh_ui_critic/` (`census-checklist.md` and the legs in `census-measurement.md`).

How its loop turns: cadence intent stands declared in `docs/instances/harsh_ui_critic.json`, prose record at `docs/qa/harsh-ui-critic/instances/inventory-tracker.md`: a census round at each checkpoint promotion, over the promoted face as deployed, under the plateau and strike machinery the same declaration carries. Inputs: the deployed face. Outputs: the round's census record and findings, folded to register rows on the records branch.

## Challenger

Charge: independent falsification over a candidate baseline before its promotion; no producer of the baseline grades it.

Skills it runs: `adversarial_challenger`.

Checklists it executes: the challenger's checklists in the catalog skill (`adversarial_challenger`, `checklists.md` in the catalog skill's tree; the skill is not carried in this repo's `skills/` tree), the execution-shape checklist among them; the execution-shape pass stands ON for this programme under `docs/instances/adversarial_challenger.json`.

How its loop turns: fires at promotion verdicts, inside the promotion flow in `docs/loop-flow.md` (Checkpoint promotion). Inputs: the candidate baseline and its promotion claim set. Outputs: the falsification verdict the promotion act records.

## Blind persona challenger

Charge: persona-form challenge on rendered surfaces: cases run from a settled persona's standpoint against the build.

Skills it runs: `persona_discovery`, `bounded_discovery`.

Checklists it executes: the settled set at `docs/personas.md` (the standpoints its cases run from) and the bounded-discovery form in `skills/research/bounded_discovery/SKILL.md`.

How its loop turns: at critic rounds over rendered builds, beside the round critic in `docs/loop-flow.md` (The programme loop). Inputs: the rendered face and the persona set. Outputs: case verdicts on the round's record.

## Gemini-critic leg

Charge: the external-side critic carriage: its findings enter this programme as evidence to check, never as verdicts inherited.

Skills it runs: none on this side; the leg is worked from the other side and no skill in this repo carries it.

Checklists it executes: none on this side, on the same ground.

How its loop turns: its bundles are validated and consolidated by the round critic inside the programme loop (`docs/loop-flow.md`). Inputs: the other side's bundles and gradings. Outputs: checked findings, folded to register rows on the records branch where they convict.

## Promotion act

Charge: prepares and closes a checkpoint candidate: gate, critic, census state, Drive publication, and deployment as one act form.

Skills it runs: no single skill carries it; the act runs on the promotion rules surface named below.

Checklists it executes: `docs/RELEASE-PROMOTION.md` (manifest, descent, and census-leg rules and the machinery's forms) and the gate it runs, entered at `tools/gate/check.mjs`, its organization stated in `docs/SCANNERS.md`.

How its loop turns: the checkpoint cadence, a promotion at each union the programme designates a checkpoint; its sequence stands in `docs/loop-flow.md` (Checkpoint promotion), which governs the order. Inputs: the gated union tree. Outputs: `RELEASE-MANIFEST.json` restamped from the candidate's own build, the published release and its index entry, and the deployed face.

No standing role in this repo runs scheduled tasks from this repo; no tasks place stands.
