# Consolidation Plan: The Standing Codebase Consolidated in Place, 2026-12-22

Status: draft
Register: the gap register (`webapp-loop/gap-register.md`), 484 items all-time at authoring — 476 standing whole row entries (open 449, implemented-unverified 6, closed-verified 18, closed-other 3), closed residue lines 13, archive rows 13. The DV claims read through the register's §3 to the divergence register (47 all-time, 36 standing whole, 26 open), where the claimed DV rows stand whole.
Basis: `webapp-loop/register-reconciliation-2026-12-22.md` (leg 2's four-pattern measures and the preservation inventory), `webapp-loop/code-quality-audit-2026-12-22.md` (RP-238, RP-239, and its named candidates), `webapp-loop/css-html-hack-audit-2026-12-22.md` (RP-240, RP-241, and the classes it recorded at zero or at their accepted form). Tree basis: the promoted checkpoint-023 tree (origin main `969a7b1`, G-C4 v3.15.0), with the OH-01-W2-WRAPUP candidate read where the inputs name it; the two trees are never blended in a count.
Executor: unclaimed — adoption assigns the executing lane, and that assignment is the claim on this plan's critical files.

## Objective

Consolidate the standing tracker codebase in place: the theme's stacked polish and stabilization sheets folded back into the sheets that own each surface, the styled native controls replaced by the kit primitives built for those acts, the duplicated styling groups replaced by the one kit form each duplicates, the split type and model homes and the split gate machinery each brought to one home, the spec apparatus brought current against the tree it governs, the pack-name scanner wired into the battery with its core leaks cured, and a unit-test suite standing over the application logic as the verification spine the other steps land on. The condition that ends the work: every claimed register row's closing leg reads satisfied on a census over the consolidated tree, and the before-and-after counts in each step's verification stand as the proof that the consolidation landed and nothing else moved. This plan is a proposal for adoption: it ends at the pre-adoption challenge gate named in the claim ledger, and begins nothing.

## Rulings

- The codebase is consolidated, not discarded and not rebuilt (owner direction, 2026-12-22 ~18:57 EST). The premise is the reconciliation's measured ground: the tree does not show Steam v1's scattering at v1's scale (11 duplicate code stems against 71), and what it carries instead is the override stack, the duplicated styling, the split homes, and the stale spec apparatus. No step in this plan replaces a subsystem the inputs did not convict.
- Preservation is a hard bound on every step. The reconciliation's inventory is carried untouched: the packs and their data (319 files, with the pack-builder inputs and generators), the registers and records (`register.lock.json`, `RELEASE-MANIFEST.json`, `checks.json` as data, `evidence/`, the closure and gate reports, `behavioral_manifest.md`), the contracts and spec as documents of record (their currency is CS-07's work; their substance is not renegotiated), the domain data inside the code tree (`src/core/data/`, `db/migrations/` 001 to 003). A step that would touch a preserved item is defective on its face and returns. Built output (`dist/`, `dist-hosted/`, 338 files) is regenerable and is rebuilt, never edited.
- The kit's form is the only cure form. Styling corrections are edited in place at the definition that owns the surface; no new correction layer is added over a finished sheet for any reason; appearance on controls is carried by the kit primitives' variant and size props and the `ui.css` and token definitions. A step that adds a sheet, a prefix, or a parallel component to reach its count has failed its count, whatever the census reads.
- The test spine lands first and completes last (RP-238, split across CS-01 and CS-08 at the row's own price of 2). Every code step's verification carries unit coverage over the code that step touches, written against the harness CS-01 lands; CS-08 completes the suite over the remainder of `src/core` and `server/src` once the code it covers stands in its final form. No step verifies on gates alone where a unit form exists for the code it moved.
- Proof is result preservation, priced by counts. Each step names the census instruments it is graded on (the hack audit's and the reconciliation's, re-run on the consolidated tree) and the before-and-after counts that prove the class cured and the rest of the tree unmoved. A served behaviour that changes beyond its class's counts is out of the step's scope and returns the step, it is not absorbed as an improvement.
- Parallelization: CS-01 is the serial prefix — it produces the unit harness every later step's verification consumes, so no code step starts before it lands. After CS-01, three lanes fan out over disjoint file sets: the theme lane (CS-02, then CS-03 consuming CS-02's landed sheet order and class contracts), the core lane (CS-04), and the machinery lane (CS-05). CS-06 runs in the core lane behind CS-04, whose landed model home its interface edits consume. CS-07 is serial on the document set (the release stamps must agree across the documents in one act) and requires CS-04 and CS-05, whose landed homes its map restates. CS-08 closes over the final tree and requires every code step. Exposures, carried as risks and never as waits: CS-02 is exposed to ZP-02 (the sizing rules stand inside the sheets CS-02 collapses; the collapse carries them into the owning sheets unchanged in effect, and CS-02's verification includes the sizing census at the four standing viewports — if that census moves, CS-02's re-run scope is the affected sheets, priced inside its estimate); CS-06 is exposed to CS-03 on `src/themes/g-c4-unified/ops/SpatialModelsPanel.tsx` (CS-06 cures its rendered pack copy, CS-03 may swap its controls; the re-run scope is that file's control census, inside CS-06's verification).
- The code-edit pause stands over this plan's implementation as recorded (owner, 2026-12-20 23:27 EST). The plan, its challenge, and its adoption are not code edits. Adoption does not itself lift the pause for any component; the lift is per component under the correction plan's standing conditions, sought when a step is staffed.
- Comment prose (the correction plan's class CC-1) takes no claim of its own in this plan, under that plan's own rule: a comment-prose cure lands inside the claim of the step whose files carry it, under the stands-or-cut verdict form the correction plan states. Steps touching stylesheet and source files carry the class inside their scope and price.

## Steps

### Step 1 — The test harness foundation (RP-238, first leg; RP-245 under the 2026-12-22 amendment)

Land the unit-test form the tree lacks: a unit suite home in the tree's own stack, wired into its check chain, offline and fixture-fixed in the starter form, with the first suites standing over `src/core/domain` (the model home CS-04 consolidates into) and the harness contract (runner, fixture form, naming, the check-chain entry) stated in the suite's own home for every later step to consume. The tree's standing test-form scripts (`tools/test-workstate.mjs`, `tools/test-db-inline.mjs`, `tools/roundtrip.mjs`) keep their acts; the suite is the per-function form beside them, not a replacement.

Under the amendment below, this step also lands the rendered-appearance leg (RP-245): a tracker-native script in the tree's gate home, in the form of the sent-over Steam bundle (STEAM-RENDERED-APPEARANCE-BUNDLE-2026-12-22.zip, published in both Drive folders in the amendment's act), carrying the five check classes against the tracker's own tokens, pairs, and surfaces: computed color against the theme's token contract, contrast pairs measured off the rendered face, painted-invisible detection, clipping and target measurement, and axe (axe-core run over the tracker's surface census at the contract viewports in both themes, critical and serious violations failing, with its red-proof test, a planted violation the leg must catch, standing as part of the leg), each run at the loaded state across the face's themes and polarities and wired into the standing battery beside the loaded gate. The bundle is the reference form; its pairs, routes, and fixtures are Steam's and do not carry over.

<!-- wb-step
step=1
todos=consolidation-cs01
requires=
est=2.25
fanout=core-domain suite | server suite skeleton, both over the harness contract landed in the step's first act | the rendered-appearance leg over the harness's loaded-state drive
-->

files: `package.json` (the suite's script and devDependency entries), the new suite home and its harness files, the first suites over `src/core/domain/`, a skeleton suite over `server/src/`, the rendered-appearance script in the gate home and its battery wiring
verify: the suite runs green in the tree's check chain; the unified battery stands at 5 of 5 as before; the test-share census (the code-quality audit's instrument) restated on the tree; the rendered-appearance leg's run stands in the tree's gate record over the step's tree
done when: the harness contract stands in the suite's home and both first suites run green in the check chain, so a later step can add coverage over moved code without inventing a form; and the rendered-appearance leg runs in the battery over the loaded face
est: 2.25 (RP-238's price of 2 split across this step and Step 8, at the harness and first suites here at 1.25; RP-245 at its row price of 1 under the 2026-12-22 amendment)

### Step 2 — The override stack folded back (RP-241)

Fold the polish stack into the sheets that own each surface. The theme entry's last seven imports (`gc4-12-r7-stabilization` through `gc4-18-cp020-polish`, 2,665 of the theme's 7,260 CSS lines on the promoted tree) are retired as layers: every definition they carry is edited into its owning sheet (`gc4-01` to `gc4-11` by surface, `src/ui/ui.css` for the kit, the token sheets for tokens) or struck where the owning definition already states it. Every selector chain is resolved to one definition at its owning sheet — `.bi-header`'s 11 definitions across 7 files first, as the class's specimen — the 20 shared declaration blocks are stated once each as the token or shared class the kit form gives them, and the 384 `html body` prefixed definitions are retired with the stack, their unprefixed owning definitions carrying the rules. `gc4.css`'s import order is restated once, at the step's join, over the surviving sheets.

<!-- wb-step
step=2
todos=consolidation-cs02
requires=consolidation-cs01
est=2.5
fanout=shell and navigation sheets | surface sheets gc4-03 to gc4-11 | token sheets and ui.css — the chain census is the join, and gc4.css's import order is restated once by the join act
-->

files: `src/themes/g-c4-unified/styles/` (the gc4-01 to gc4-18 sheets and tokens-layout-01/02), `src/themes/g-c4-unified/gc4.css`, `src/ui/ui.css`
verify: the hack audit's Class 3 instruments re-run on the consolidated tree — full selector texts in more than one file, counteract chains (latest definition in a polish or stabilization sheet), `html body` prefixed definitions, polish-stack line share — against the promoted tree's standing counts (217, 63, 384, 37 percent); the loaded gate at 31 of 31; the sizing census at the four standing viewports unchanged in outcome (the ZP-02 exposure check)
done when: no polish or stabilization sheet stands as a separate layer, full selector texts in more than one file read zero, counteract chains read zero, `html body` prefixed definitions read zero, and the loaded gate and sizing census stand as they stood
est: 2.5 (RP-241's own price, its cure priced per chain and per shared block)

### Step 3 — The controls take the kit form (RP-240, DV-039)

Replace the styled native controls with the kit primitives built for the same acts, one duplication group at a time: each of the 18 repeated (element, class) groups is replaced once by its kit primitive (`button.amv-mini-btn`'s 31 instances in 10 files by IconButton or Button, the hand-applied `ui-btn ui-btn-primary` natives by Button itself, and the rest on the audit's list), and the single-place remainder follows the same form, so the convicted population (button, select, and input: 253 instances, 203 styled, outside `src/ui`) stands on Button, IconButton, Select, Input, and Checkbox with appearance carried by variant and size props. The four coexistence instances (kit component and styled native for one act in one file, MediaMappingsTab.tsx the named specimen) resolve to the kit component. This step is also DV-039's cure on the standing tree: with the theme's parallel control forms retired, one component system stands — the in-tree kit at `src/ui` — and no second form is authored beside it. The table, details, and textarea populations (natives with no kit counterpart, recorded and not convicted by the audit) are untouched.

<!-- wb-step
step=3
todos=consolidation-cs03
requires=consolidation-cs01|consolidation-cs02
est=3
fanout=theme ops surfaces | views | io and panel surfaces — disjoint file sets, the Class 1 census is the join
-->

files: the theme's `.tsx` surfaces holding the convicted natives (39 files; the nine raw-select files named in RP-240 among them), `src/views/`, `src/ui/` primitives (Button, IconButton, Select, Input, Checkbox) where a group's form needs a variant the primitive does not yet carry
verify: the hack audit's Class 1 census re-run — app-surface styled natives in the convicted population, duplication groups standing in two or more files, coexistence instances, kit consumption counts (Button 28, Select 5, Input 9, Checkbox 1 at basis) — plus the loaded gate at 31 of 31
done when: styled natives in the convicted population read at or near zero outside `src/ui`, no duplication group stands, no coexistence instance stands, and the kit's uses stand where the natives stood
est: 3 (RP-240's own price, its cure priced per duplication group; DV-039's cure rides inside it, its directory-contract price absorbed here rather than counted twice)

### Step 4 — One home for types and models, and the import discipline (DV-036, DV-037, DV-038)

Bring the split homes to the directory contract's one model home. Types and models standing across `src/models/`, `src/core/waveA/`, `src/core/domain/`, `src/adapters/`, and the theme are consolidated into `src/core/domain/` as the one home (IP-8's §S contract text, carried as this step's contract in place); the core's outward import is inverted (DV-037: the core imports no adapter), the ports seam is closed in its letter (DV-036: adapter selection compile-time only, no runtime location read standing anywhere in the tree), and the allowlist import gate is authored over the whole tree and fails a seeded violation in each zone. The adapter pairs the spec declares (hosted-web, offline-file) stand as the contract states them; they are the declared form, not scattering.

<!-- wb-step
step=4
todos=consolidation-cs04
requires=consolidation-cs01
est=2.5
serial=src/core/ and src/models/ — the moves and the import inversions write the same tree, and a half-moved model home is the defect this step exists to end
-->

files: `src/models/`, `src/core/waveA/`, `src/core/domain/`, `src/core/` (the outward imports), `src/adapters/`, the theme's model imports, the import gate's file in the gate machinery's standing home
verify: the homes census (types and models by home: five homes at basis, one at done) on the reconciliation's instrument; the import gate passes the consolidated tree and fails a seeded violation in each zone; unit coverage over the moved model code under Step 1's harness, green; the unified battery at 5 of 5
done when: one model home stands, the core imports no adapter, adapter selection is compile-time only everywhere, and the import gate enforces the contract over the whole tree
est: 2.5 (the homes and imports subset of IP-8's contract; its layout-document leg is Step 7's and its bundle leg is Step 5's, neither counted here)

### Step 5 — The gate machinery in one home (DV-041, RP-239)

Bring the gate machinery standing in three homes (`tools/gate/scanners/`, `scripts/gates/` including its `scanner/` and `sds_bundle/`, `scripts/scanner/`) into one home, and complete the battery the programme has asked for. The blocking scanner is decomposed along its real seams under the 800-line cap with its reported figures unchanged (RP-239: 1,328 lines at basis on the candidate line; the decomposition lands wherever the scanner stands when the step runs, and its figures reproduce). The battery gains the two legs DV-041's closing evidence names — a server-compile leg and a zero-byte source leg — standing in its report, so a truncated source fails the battery that carries it. The duplicated scanner standing in two homes (`typographic-separators.mjs`, the reconciliation's one diverged duplicate) is single-homed. The vendored scanner bundle's home is decided inside this step on the open question below: sync-registered, or vendored with a drift leg in the battery that fails on divergence from the starter; the step is priced on the vendored-with-drift-leg form, and the sync form restates the price at adoption if it is chosen.

<!-- wb-step
step=5
todos=consolidation-cs05
requires=consolidation-cs01
est=1.5
fanout=machinery re-homing | blocking-scanner decomposition | battery legs — disjoint file sets until the battery wiring join
-->

files: `tools/gate/`, `scripts/gates/`, `scripts/scanner/`, `tools/typographic-separators.mjs` and its second home, the battery's wiring in the check chain
verify: the homes census over the gate machinery (three homes at basis, one at done); the line-cap run over the consolidated tree reading the blocking scanner's files under 800 with its figures reproducing; the battery run carrying the server-compile and zero-byte legs in its report, and failing on a seeded zero-byte source; the unified battery's standing legs unmoved
done when: one gate home stands, the blocking scanner stands decomposed under the cap with its figures reproducing, and the battery carries and exercises both named legs
est: 1.5 (RP-239 at 0.5 and DV-041 at 0.5 on their rows' own prices, the re-homing and single-homing at 0.5)

### Step 6 — The pack-name gate cured at its core (RP-237)

Wire the `no-hardcoded-pack-names` scanner into the battery as a standing leg, and cure the leaks it convicts in core code: the files the W2-merge pass's classification names (server dispatch in `server/src/packRegistry.ts`, `store.ts`, `pgStore.ts`; the rendered pack copy in the theme's ops panels; the hardcoded mesh-pack defaults in the model viewers; the hardcoded identifiers in the model and waveA forms; the pack-specific typed properties on core interfaces) take their pack identity from the loaded pack manifests, as the tree's own build already does. The row's named remainder stands as recorded: the pack-bound data and fixture-script hits (the P2 scope question on RP-237's face) are not this step's claim, and the step's done condition is the core, server, and UI classes at zero, with the remainder's disposition stated on the row when the step lands.

<!-- wb-step
step=6
todos=consolidation-cs06
requires=consolidation-cs01|consolidation-cs04
est=1
fanout=server dispatch | core interfaces and forms | rendered copy in the theme's ops panels — disjoint file sets, the scanner run is the join
-->

files: `server/src/packRegistry.ts`, `server/src/store.ts`, `server/src/pgStore.ts`, the model and waveA forms and core interfaces RP-237 names (at their Step 4 landed homes), `src/themes/g-c4-unified/ops/` (SpatialModelsPanel.tsx, AssetModelViewer.tsx, SpatialGraphTab.tsx), the battery wiring
verify: the installed scanner re-run over the consolidated tree with the core, server, and UI hit classes at zero (1,229 total hits at candidate basis, the classes separated on the run's face); the battery carrying the scanner as a leg; unit coverage over the cured dispatch code, green; the loaded gate at 31 of 31
done when: the scanner stands wired into the battery and its core, server, and UI classes read zero on the consolidated tree
est: 1 (RP-237's own price)

### Step 7 — The spec apparatus brought current (DV-040)

Restate the spec apparatus against the consolidated tree, in one act so the stamps agree: `SPEC.md`'s identity (checkpoint-003 / G-C4 v2.6.0 at basis) and its pack counts (62 obj and 79 svg claimed at basis against the actual 71 and 89) restated from the tree; `AGENTS.md`'s map cured (the `fixtures/synthetic/` tree it names does not stand in this tree; the map names the homes Steps 4 and 5 landed); `checks.json`'s recorded release identity aligned with the tree's one version identity; `specs/contract.json`'s counts and gate commands read against the tree and the battery Step 5 landed. The documents' substance — the contracts, invariants, and gates they state — is not renegotiated here; currency is the cure, and a substantive change found necessary is filed, not folded in.

<!-- wb-step
step=7
todos=consolidation-cs07
requires=consolidation-cs04|consolidation-cs05
est=0.75
serial=the document set — SPEC.md, AGENTS.md, checks.json, and specs/contract.json must agree in one act, and a half-aligned stamp set is the defect this step exists to end
-->

files: `SPEC.md`, `AGENTS.md`, `checks.json`, `specs/contract.json`, `specs/invariants.md`, `specs/acceptance-gates.md`, `ADAPTER-BOUNDARY.md`
verify: a stamp and count census over the document set against the tree (version identity one value across the set; pack counts equal to the packs' own manifests; every path the map names standing in the tree); the battery as Step 5 landed it, green over the restated gate commands
done when: no document in the set states a version, count, or path the tree contradicts
est: 0.75

### Step 8 — The test suite completed (RP-238, closing leg)

Complete the unit suite over the remainder of `src/core` and `server/src` — the code Steps 2 to 7 did not touch, and the final form of the code they did — so the suite stands over the application logic whole, in the tree's check chain, offline and fixture-fixed. The step closes RP-238's form: the closing leg itself (this side's census over a promoted tree reading the suite standing and green, the test share restated) is the register's act on promoted evidence, and this step's done condition is the suite standing whole for that census to read.

<!-- wb-step
step=8
todos=consolidation-cs08
requires=consolidation-cs02|consolidation-cs03|consolidation-cs04|consolidation-cs05|consolidation-cs06|consolidation-cs07
est=0.75
serial=the suite tree — one completion pass over the final form of the code, written once against the tree the earlier steps landed
-->

files: the suite home Step 1 landed, over the remainder of `src/core/` and `server/src/`
verify: the suite runs green in the check chain over the whole application logic; the test-share census restated (1 percent at basis on the code-quality audit's instrument); the unified battery at 5 of 5 and the loaded gate at 31 of 31, unmoved by the suite's landing
done when: a unit suite stands over `src/core` and `server/src` whole, running green in the check chain
est: 0.75 (the remainder of RP-238's price of 2, after Step 1's 1.25)

Total price: 14.25 lane-equivalents, the serial sum of the steps (13.25 as issued; 14.25 under the 2026-12-22 amendment, which folds RP-245 into CS-01 at its row price of 1). The plan's wall-clock under the parallelization ruling is its critical path — CS-01, CS-02, CS-03, CS-08 — at 8.5 (7.5 as issued).

## Claim ledger

Register: the gap register as declared in the header (484 all-time; 476 standing whole row entries). The claim population is the open and implemented-unverified entries, 455 (open 449, implemented-unverified 6). The closed entries (closed-verified 18, closed-other 3) and the residue and archive sets (13 and 13) stand outside the population and are claimed by no step.

### Claimed, by step (12 rows, each exactly once; 11 as issued, RP-245 added by the 2026-12-22 amendment)

| Step | Rows | Form |
|---|---|---|
| CS-01 + CS-08 | RP-238 | Newly claimed; no live plan's ledger carries it. Split across the two steps at the row's own price, as the steps state. |
| CS-01 | RP-245 | Claimed under the 2026-12-22 amendment below; filed by that act after every live plan's basis, at its row price of 1, inside CS-01's restated estimate. |
| CS-02 | RP-241 | Newly claimed; filed by the hack audit after every live plan's basis. |
| CS-03 | RP-240, DV-039 | RP-240 newly claimed, as RP-241. DV-039 taken over from OH-01 (below). |
| CS-04 | DV-036, DV-037, DV-038 | Taken over from OH-01 (below). |
| CS-05 | DV-041, RP-239 | DV-041 taken over from OH-01 (below); its ground was filed under IP-7's claim, which the overhaul's §10 already superseded for its unlanded scope, so the live claim taken over is the overhaul's. RP-239 newly claimed; filed by the code-quality audit after every live plan's basis. |
| CS-06 | RP-237 | Newly claimed; filed by the W2-merge candidate pass after every live plan's basis. Claimed for its core, server, and UI classes; the row's P2 remainder (pack-bound data and fixture-script hits) stands as the row records it, disposition stated on the row when the step lands. |
| CS-07 | DV-040 | Taken over from OH-01 (below). |

### Supersession accounting against the overhaul plan's ledger, row by row

The overhaul plan (OVERHAUL-PLAN-2026-12-22.md, Taken up, unadopted — its pre-adoption challenge stands unanswered) claims 433 of its basis's 443 open rows. Against the rows this plan touches:

- Carried from OH-01 to this plan (6 rows): DV-036, DV-037, DV-038, DV-039, DV-040, DV-041. On this plan's adoption, the overhaul's claim over these rows is superseded and the rows are claimed here, for the standing tree, in place. OH-01's step is superseded in part: its directory-contract scope and its gate-machinery scope over these rows, executed on a new tree, are replaced by CS-04, CS-05, and CS-03 executing the same contract in place. OH-01's remainder — the packaging contract (identity, digest, and evidence derived at packaging) and the new-tree foundation itself — is not claimed, priced, or superseded here; it stands as the overhaul's, for the fork in the open questions to settle.
- Newly claimed here, never in the overhaul's ledger (5 rows): RP-237, RP-238, RP-239, RP-240, RP-241 — each filed after the overhaul's basis (post-pass-13) stood, so no predecessor accounting is owed beyond this naming.
- Left to the overhaul (the balance of its 433): every other row it claims, by its steps — OH-01's remainder as above (DV-015, DV-021, DV-028, DV-029, DV-030, DV-032, the CP and EAFG foundation rows, RP-01 to RP-03, RP-75 to RP-78, RP-229, RP-232, IC-05, IO-35), and OH-02 to OH-10 whole (the representation and shell system, the served act layer, the media substrate and renderer, the targeting surface, spatial and placement, counting, work packages, Motor T, and outputs). This plan claims none of them and prices none of their work. Two boundary notes stand on the record: ZP-02 (OH-02's, from IP-4) is not claimed — CS-02 is exposed to it, as the rulings state, and the sizing system's build stays where its claims stand; DV-042, in OH-01's list, has since closed on promoted evidence (pass 14) and stands outside every population.
- Steps of the overhaul superseded by this plan: OH-01 in part, as above. No other overhaul step is superseded, narrowed, or re-priced here.

### Accounting against the correction plan

No row is taken over from the correction plan and no step of it is superseded. Its components (CP-01 to CP-47, gap register §7) stand as the overhaul's §10 left them — superseded for every row the overhaul claimed, standing otherwise — and this plan's accounting does not reopen that settlement. The taken-over DV rows predate the correction plan's reading basis (its inventory closed at DV-025) and stand in no CP component. CC-1 rides inside this plan's steps under the correction plan's own rule, as the rulings state.

### Left standing, with reasons (444 row entries)

Claimed 11 plus left standing 444 equals the claim population of 455; with the 21 closed entries, the standing whole stands at 476 row entries, reconciling to the register's face. Under the 2026-12-22 amendment the population stands at 459 (the register at 488 all-time, 480 standing whole row entries: open 453, implemented-unverified 6, closed-verified 18, closed-other 3): claimed 12, left standing 447, the issued 444 plus RP-242, RP-243, and RP-244, filed after this plan's basis and claimed by no step here.

- §3, the remaining DV rows (21 open entries): product and packaging divergences on the checkpoint line; the overhaul's remainder and the checkpoint line's own passes own them. DV-047 named separately: a candidate manifest's identity defect, graded on the candidate line, closing on a promoted pass — not a standing-tree consolidation act.
- §4, CB rows (8 open): the contract backlog — served act and derivation builds, claimed in substance by the overhaul's OH-03 and IP-7's ground; product builds, not consolidation of form.
- §5, SF rows (10 open entries): the standing findings — the product programme's findings (SF2, SF5 to SF13 standing), owned by the round programme and the overhaul's steps, not by a consolidation of the tree's form.
- §6, IO rows (35 open): I/O behaviours — product builds (capture, transcription, export forms), the overhaul's and the I/O programme's ground.
- §7, CP rows and CC-1 (48 open): the correction plan's components, under the accounting above.
- §8, EAFG rows (28 entries: 22 open, 6 implemented-unverified): register and research machinery of the programme itself, the class the overhaul also left standing; not product the consolidation builds.
- §9, the remaining RP rows (230 open entries of §9's 235, this plan claiming RP-237 to RP-241): representation honesty — the served label layer and its classes, IP-3's ground carried into OH-02; a served-layer build, not a consolidation of form. RP-236 named separately: the fixture generator's sequential population, whose closing leg is a census over a promoted tree (the WRAPUP candidate already reads clean on its ground); it closes by grading, not by a consolidation step. FL-01's theme-string leg (§16) is likewise not claimed: its cure is a one-string restatement riding whichever theme act lands first, not a step of this plan.
- §10, SN rows (12 open): the seed and persona comparison — research and navigation-design ground.
- §11, IC rows (8 open): the inconsistency census — surface-consistency builds on the checkpoint line.
- §12, ZP rows (6 open): the zoom and orientation census, ZP-02 among them — the sizing and axis builds, IP-4's ground carried into OH-02; this plan is exposed to ZP-02 and does not claim it, as the rulings state.
- §13, SH rows (5 open): spatial hiddenness — the spatial build, IP-5's and OH-06's ground.
- §14, MT rows (11 open): the Motor T audit's rows — product and research ground, OH-09's and the persona programme's.
- §15, MA rows (18 open): the media-augmentation audit's rows — the media substrate build, OH-04's ground and its evidence base.
- §16, FL rows (4 open): the fixture-label vocabulary — label cures riding the checkpoint line's ordinary work and the packs' own maintenance; presentation vocabulary, not the tree's consolidated form.

### The pre-adoption challenge gate

Adoption of this plan is gated on a pre-adoption challenge, and the plan stands unadopted until it has run and been answered item by item. The challenge runs in the programme's standing Challenge form (WEBAPP-LOOP-PLAN.md §5A: the devil's-advocate mode, per-claim records, the component-intent census) against the register itself and the three basis inputs, and its convictions fold into this ledger before adoption — a claim the challenge falls is re-claimed, dropped to standing, or re-priced in the ledger, in the open. The ledger's mechanical checks (exactly-once, left-standing, reconciliation, above) run first, so the challenge spends itself on the plan's judgements: the in-place premise against the overhaul's parallel build, the takeover of OH-01's six rows, the kit-dialect end state named in the open questions, and the exposure the sheet collapse carries to ZP-02. Price of the gate: 1, a challenge pass over the plan and its basis. The gate is this plan's next step; nothing in the plan is staffed, claimed on the work record, or begun before it is answered and the owner adopts.

## Open questions

- [ ] The overhaul's remainder: on this plan's adoption, is the overhaul re-scoped to its unclaimed remainder (its steps standing for a later decision on the parallel build), or does it stand whole, with this plan reduced to the rows no overhaul step claims?
  Recommendation: re-scope it. The owner's direction consolidates the standing codebase; the six taken-over rows are the overhaul's foundation scope, and a plan cannot hold its foundation claimed by two live plans at once. The remainder's fate (the media substrate, the renderer, the act layer as new-tree builds) is a separate decision on its own evidence, taken after this plan's challenge, not a condition of this plan.
  <!-- wb-question
  id=overhaul-remainder
  type=choice
  options=rescope the overhaul to its unclaimed remainder | hold the overhaul whole and reduce this plan
  recommended=rescope the overhaul to its unclaimed remainder
  answer=
  -->
- [ ] The vendored scanner bundle's home: sync-register `scripts/gates/sds_bundle` with the starter, or keep it vendored with a drift leg in the battery?
  Recommendation: keep it vendored with the drift leg. The bundle is byte-identical to the starter today (the code-quality audit measured no drift), the tracker repo stands outside the sync registry, and the drift leg gives the same protection inside this tree's own battery; CS-05 is priced on this form. The coordinating seats settle this at adoption; the sync form restates CS-05's price if chosen.
- [ ] DV-039's end state: the one component system is the in-tree kit at `src/ui` (this plan's premise), or the starter's shared ui-kit consumed as a package (OH-02's ground)?
  Recommendation: the in-tree kit. Consolidation cures what stands; the tree's kit is disciplined (one definition per primitive, a bespoke gate enforcing its contract) and the defect the inputs convict is the theme's parallel forms, not the kit's provenance. Consuming the shared kit is a rebuild decision and stays the overhaul's claim, to be taken with the overhaul's remainder above.

## Critical files

- `src/themes/g-c4-unified/styles/` — the override stack's home: 18 sheets and 2 token sheets, the last seven imports carrying the correction layers CS-02 folds back
- `src/ui/` — the kit of record (primitives, layout, overlays, media, `ui.css`) that CS-03 consolidates the controls onto and CS-02 keeps definition-owning
- `src/core/domain/` — the one model home CS-04 consolidates the split type and model homes into
- `scripts/gates/` — the gate machinery's largest home, carrying the vendored scanner bundle and the blocking scanner CS-05 re-homes and decomposes
- `SPEC.md` — the spec apparatus' head document, whose identity and counts CS-07 brings current against the tree

## Amendment, 2026-12-22: the rendered-appearance fold (RP-245)

On the owner's direction (2026-12-22 21:51 EST: the rendered-color leg filed as a register row and folded into CS-01; the same script sent over so Gemini can see it; and, in the owner's amendment of the same minute, the sent-over instrument is Steam's own bundle zipped without its image assets), this plan is amended as follows, the amendment's acts standing in the publication inventory's registration for this act:

- RP-245 is filed in the gap register (no rendered-appearance leg stands in the tracker's gate) and is claimed by CS-01, as the claim ledger above now records. No other plan's ledger carries it.
- The sent-over instrument is STEAM-RENDERED-APPEARANCE-BUNDLE-2026-12-22.zip (69,503 bytes, MD5 4ffa10bac2f9d3572998e05b2966ed05), published in Drive Docs & Specs (1tWK9C6ARZmEnC8xUz7m_Wi0axPbfWfYz) and Reports & Audits (1qDY4wYm8N6ZHvmyW12FQ_ujcSXcNpPvI): Steam's rendered-appearance machinery as it stands, image assets excluded, its contents note naming each piece and its check class. It is the reference form for CS-01's adoption work; the tracker-native script is authored under CS-01, not in the amendment's act.
- CS-01's scope is restated as Step 1 now reads: the step lands the tracker-native rendered-appearance leg (the four classes: computed color against the tracker's own token contract, contrast pairs measured off the rendered face, painted-invisible, clipping and target measurement) in the tree's gate home, wired into the standing battery. CS-01's estimate is restated from 1.25 to 2.25 (RP-245 at its row price of 1); the plan's total is restated from 13.25 to 14.25 and its critical path from 7.5 to 8.5, CS-01 standing on that path.
- The amendment's first-run record stands on RP-245's row: contrast-pairs executed in its own home (35 of 35, report-only; self-test passing), and the bundle's in-page probes run unmodified against the deployed checkpoint-023 face at the loaded state, reading zero painted-invisible, zero clipped, and zero overlaps, with one small-target conviction recorded on the row. The token-contract and axe classes stand unrun against the tracker, as the row records.
- Nothing else in the plan moves: no other step's scope or price, no other claim, and the plan's standing under the code-edit pause and before its pre-adoption challenge gate is unchanged. The challenge gate's price stands at 1; the amendment is part of the plan the gate grades.

## Amendment, 2026-12-22: the fifth rendered-appearance class (axe) in CS-01

On the owner's approval (2026-12-22 22:29 EST: amend RP-245 and CS-01 to name axe as the fifth class and republish both records), this plan is amended as follows:

- CS-01's scope, as Step 1 now reads, names axe as the fifth check class of the rendered-appearance leg, in the same form as RP-245's amended cure: axe-core run over the tracker's surface census at the contract viewports in both themes, critical and serious violations failing, with its red-proof test (a planted violation the leg must catch) standing as part of the leg. As the plan stood under the fold amendment above, axe stood in it only as a class unrun against the tracker, and CS-01 could have landed, and RP-245's closing leg passed, with the axe leg never adopted or run; that is the hole this amendment cures.
- CS-01's estimate is not changed by this amendment: it stands flagged for recheck at the plan's pre-adoption challenge gate with the fifth class in scope, rather than silently absorbed. The gate's price stands at 1, unchanged, and the gate grades the plan as amended.
- The claim ledger is untouched: RP-245 already stands claimed by CS-01 exactly once. No other step's scope or price moves, and the plan's standing under the code-edit pause is unchanged.
