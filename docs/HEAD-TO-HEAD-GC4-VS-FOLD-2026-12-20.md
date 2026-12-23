# Head-to-Head — This Side's Folded Build (r12-fold 960e752) vs Gemini's GC4 (checkpoint-002 / v2.5.1)

Audit commissioned 2026-12-20 12:38 EST; direction settled by owner
ruling the same hour (below). Axes 1–5 are the measurement; axis 6
is the single-direction rebase plan the ruling makes of them.

## Findings first

**The gap's composition (axis 5, the headline).** Of the 9
behaviors Gemini's build carries that this side's lacks (I/O census
count, GC4 v2.0 code-censused in full):

| Class | Count | Behaviors |
|---|---|---|
| (i) Real and portable as-is in form | 4 | QR label grid print; shadow-board print; FSMAO/CGRI inspector packet; turnover snapshot + since-last diff (as an output over served custody data) |
| (ii) Real but bound to Gemini's local-store form; portable only by re-landing served, each already SF-priced | 4 | Triage decisions (IO-22, SF2 form); standalone flag-broken (IO-15, SF6 member); local loaner log (IO-18, SF8); spatial zip intake (IO-11, fold-level) |
| (iii) Presentation without an act or served derivation behind it | 1 | Readiness Ops suite (IO-29): its standings are computed in-browser over local data with no served derivation behind them; the *form* ports once derivations exist, the numbers as they stand do not |

**The reverse gap is larger and is made of different material.**
This side carries, and GC4 does not: 12 served acts with a pack
round trip proven on both populations at every fold (F12: 24/24
proof checks ×2); staged change sets with base-divergence
blocking; the dispatch-to-count workbench; 8 folded theme surfaces
GC4 has no analog for (Task Card, Audit Programme, Count
Tribunal, Transcription Intake, Bench, Pin Propagation, Priority
Matrix, Scan-to-Run); the Python operator surface (importer,
validator, 11 CLI derivation reports, workbook export, backend
print forms with signature blocks, plate pointer payload); and
the provenance standings carried on the face of the work (T11's
basis census: held 1,691 / documented 18 / proxy 18, all 1,727
rows provisional, stated, not smoothed).

**Where Gemini is genuinely ahead, stated plainly:** spatial
asset depth (a 143-file public-source proxy pack, 0 PAR-12,
reused by hash across every candidate, against this side's
smoke-level spatial work); whole-app iteration speed (GC4 v2.0 →
v2.5.1 plus two checkpoints in roughly a day and a half, against
this side's 12 rounds in two days); and the 4 class-(i) output
forms, which are real, finished, and were adopted outright by
this side's own I/O register before this audit. Where its lead
is presentation over a local store: every one of its 9 extra
input behaviors writes a browser-local IndexedDB side store
(`eaf-wave-a-v1` at v2.0) and none round-trips in a pack export;
its own current architecture document (ADAPTER-BOUNDARY,
identical at checkpoint-001 and checkpoint-002) still describes
offline storage as IndexedDB + user-selected snapshots, and its
hosted adapter stands as throwing stubs (Gemini's own
reconciliation audit, §2.3). GC4 has no served layer. Its speed
is partly real craft and partly the price of the persistence
contract not being paid.

**Direction (owner ruling, 2026-12-20 12:39 EST):** the GitHub
repo carries exactly what Gemini puts out; this side rebases upon
it. Axis 6 is therefore a single-direction plan: adopt GC4 at its
latest clean checkpoint (checkpoint-002, GC4 v2.5.1) as the app
base in usmc-tracker, and rebase this side's programme onto it.
Checkpoint-001 is never the base: its manifest records the
excluded-photo-ID hits (230200, 230217, 230220). Precision on
that violation, from Gemini's own reconciliation audit (§3.5),
which inspected directly: the hits are exclusion-list *strings*
naming the excluded files inside attestation arrays, not leaked
photo bytes. The ruling stands regardless — checkpoint-002 was
required to anonymize them (reconciliation fix #5) and Gemini
reports checkpoint-002 verified clean; the base is checkpoint-002
after this side re-verifies the anonymization on import (plan
step 2), not on trust.

**Rebase price, headline (axis 6 in full below):** 10 work items;
the dominant cost is item 6, re-landing this side's 8 post-fork
folded surfaces as candidate lanes on GC4's tree (8 lane + critic
+ promotion cycles, with merge decisions where GC4 built its own
audit/custody/triage). Everything else is one fold-sized act or
smaller, except the act-contract layer (item 5), which is a
programme item of the same shape as the SF backlog it replaces.
Total: roughly 12–16 lane-equivalents of work, of which 8 are
the surface re-lands. What does not port is named in the plan
with its loss stated: the Python operator surface as running
code, the storyboard server as code, and this side's git fold
branches as living branches (archived readable, not carried).

## Evidence basis and its limits

Read in full: this side's r12-fold tree (198 files) and the loop's
records (catalog, fold log, standing findings, I/O register);
Gemini's ADAPTER-BOUNDARY at both checkpoints (exported whole,
byte-identical); Gemini's REPO-VS-CHECKPOINT-RECONCILIATION audit
(exported whole — a file-level SHA-256 audit of GC4 v2.4 and
checkpoint-001 that convicts its own side's build breakage,
unwired adapters, and synthetic-fixture mixing; treated as
high-credibility evidence for that reason); the release-train
plan (exported whole); checkpoint metadata for both checkpoints;
this side's I/O census of GC4 v2.0 (string-censused in full at
08:59 EST today).

**Could not be read from this seat, named precisely:** the
contents of `eaf-webapp-code-v2.5.1.zip` (checkpoint-002), of
`tracker-app.raw.html` (v2.5.1), of `scan_report_gc4_v2.5.1.json`,
of `eaf_folder_state.json`, and of both checkpoints'
RELEASE-MANIFEST.json, CHECKPOINT-*-INDEX.json, and
register.lock.json (the Drive CLI returns operation stubs for
binary/JSON content in this environment; metadata and MD5 only).
The checkpoint-001 tarball was not processed, per the standing
instruction after its earlier execution-risk flag. Consequences:
GC4 v2.5.1's view list and act wiring are **not** code-verified
in this audit; claims about the current build's act layer rest
on the v2.0 code census plus GC4's own current architecture and
reconciliation documents, which describe the same local-store
design and list no served-layer cure. Any GC4 behavior that
changed between v2.0 and v2.5.1 at code level is a named unknown
the rebase plan's step 2 verification closes before anything is
built on the base.

## Axis 1 — Surface coverage

This side's folded build (r12-fold): **14 routable views** in one
shell (home, register, place, plates, sessions, identify, events,
audit, tribunal, intake, bench, targets, matrix, scan) plus the
packs panel, and 4 non-app flavors (web mocks, workbook, print
forms, plates). GC4 at v2.0 (code-censused): the fork's inherited
views (home, register, place, plates, sessions, identify) plus 4
Gemini views (print-studio, audit, custody, triage) = **10 named
views**; v2.5.1's view list is not code-verified (above), with
the release-train plan naming further components in flight
(Smart Paste, MMP schema, refpack). GC4's `audit` view is an
inspector-packet generator; it is not T11's Audit Programme
surface, and the two must not be conflated in the merge.

Theme/persona mapping (find / decide / record / hand off):

| Loop | This side (folded) | GC4 |
|---|---|---|
| Find | Register (1,727 rows whole), Identify, Scan-to-Run (T13), Place boards (T2/T5), Common Picture elements (T9) | Register and spatial picture, deeper: 143-file spatial pack, Q5 families |
| Decide | Dispatch Desk + take-next-blocked (T1, in SF2's amended vocabulary only); Priority Matrix authorship (T17); Tribunal adjudication queue (T12) | Triage decisions (local store); no served decide on either side — SF2 stands in both |
| Record | Count sessions (T2/T4 forms), Task Card (T10), Bench (T20), Transcription Intake (T25), lifecycle schema | Custody events, turnover snapshots (local store) |
| Hand off | Pack export/import with round-trip proof, staged change sets, Audit Programme (T11), workbook, print forms | Snapshot export (zip/xlsx), release-folder publication, Print Studio outputs |

Persona coverage delta: GC4 serves the Custodian's and Auditor's
*output* moments better (labels, packets, turnover); this side
serves the Maintainer's, Supervisor's, and Material Control's
*work* moments (task card, tribunal, matrix, bench) that GC4
does not carry at all. The Gated-Side Operator (P8) is served by
neither build's act layer; this side's cold-rebuild pack verify
is the closest standing form.

## Axis 2 — Act reality

This side: **12 served acts** (register import rebuild, records/
asset pack import, count session open, count entry, unexpected
line, close-with-adjustments, receipt, custody issue, custody
return, dispatch-to-count, photo attach, pack export as the save
act), 5 staged/UI-only forms, and a round-trip proof harness
(`tools/roundtrip.mjs`) that closes the pack round trip on both
populations at every fold — F12: closed, 24/24 checks each.
Persistence unit: the records pack; staged change sets block on
base divergence.

GC4: **0 served acts.** At v2.0 every Gemini-only input writes
the `eaf-wave-a-v1` IndexedDB side store (`triage_decisions`,
`custody_events`, `turnover_snapshots`), outside the records
pack, and none round-trips through pack export. The fork's
inherited core acts are the same local acts this side's app
carried at the fork point. GC4's own boundary doc makes this a
design statement, not an oversight: offline storage *is*
IndexedDB + snapshots, the sync seam is a "staging diff
contract," and the hosted adapter that would change it is
unwired stubs. Verdict: GC4's extra behaviors are real
interactions with local persistence; as records they are
presentation-tier, because a record that cannot leave the
browser it was written in is not yet a record.

## Axis 3 — Data fidelity

| | This side | GC4 |
|---|---|---|
| EAF register | 1,727 rows, whole, in packs built from the register CSVs | Same lineage (forked register), packs/eaf |
| Motor Transport | 80 real register rows (second population, traces run against it every fold) | `packs/motor_t/proof/` carries `fleet_vehicles_60_synthetic` — 60 synthetic vehicles standing where a population should be; flagged by Gemini's own reconciliation (§3.4) as a provenance violation if left indistinguishable |
| Spatial assets | Smoke-level (BAK-12/HMMWV modes, graded proxies) | 143 public-source proxy files, 0 PAR-12, content-addressed and reused by hash — a genuine lead |
| Provenance on the face | Basis standings served per row (held/documented/proxy), provisional stated whole (T11) | Media mappings carry attestation arrays (with the checkpoint-001 filename-string hits, above); synthetic MT fixture not separated at v2.4, separation required at checkpoint-002 |
| Floor | Non-computable stated, never zero; SF filings record every gap not designed around | Floor refusals shared in vocabulary; the synthetic-population standing is the one floor-relevant defect on GC4's face |

## Axis 4 — Cost of change

This side, measured from the loop's own record: one new behavior
costs an origination + admission test, one lane build (lightweight
lanes delivered in ~15 minutes in round 4; six lanes in a morning
in round 12), a fresh-context critic pass, and a share of a fold
whose full verification runs ~an hour (check, workstate, 149-test
suite, traces on both populations, round trip, storyboard census).
The tax is real and itemized: anything needing a *new served act*
joins the SF queue, and that queue has not moved since SF2 was
priced at round 6 — the decide act has waited longer than any
theme. The machinery is heavy because it is carrying the
persistence and honesty contracts GC4 does not carry.

GC4, from its own record: one new behavior costs a whole-app
iteration — v2.0 → v2.5.1 with two checkpoints in ~36 hours —
gated by a constraint scanner, Playwright QA, and a blind critic
per the release-train plan. No unit-test suite stands in its
layout (scripts + checks.json + eslint only, per the
reconciliation's file census). Its cost per behavior is lower
because two costs are not being paid: a served act layer, and a
test suite. Its defects are correspondingly structural:
checkpoint-001 shipped with its build entry point accidentally
dropped (`build.mjs`, P0 in Gemini's own audit) and its adapter
layer entirely unwired — breakage a test suite and a fresh-
checkout build gate exist to catch.

## Axis 5 — The gap's composition

Stated in the findings. Method note: the 9 behaviors are the I/O
census's GC4 v2.0 set, each cross-referenced to its register
disposition (IO-10/11/15/18/22/24/25/29). No v2.5.1-code-level
recount was possible (evidence limits, above); if GC4 cured any
behavior's store form between v2.0 and v2.5.1, the class moves
from (ii) toward (i) and the rebase plan's step 2 recount is
where that is established. The reverse composition: of this
side's deltas over the fork, the 8 folded surfaces and the
persistence machinery are real and verified; the 14 modeled-but-
actless behaviors (I/O census §1) are *not* counted as a lead —
schema without an act is the same presentation-tier standing
this audit charges GC4 with, and both sides carry that debt in
different places (this side: SF6–SF11; GC4: its adapter layer).

## Axis 6 — The rebase plan (single direction, per ruling)

Adopt GC4 at checkpoint-002 (v2.5.1) as the app base in
usmc-tracker; this side's programme rebases onto it. Sizes use
the loop's measured units: **S** = one lane-sized act (~half a
day), **M** = one fold-sized act (~a day, verification included),
**L** = a multi-act programme item (2–4 days).

| # | Work item | Form | Size |
|---|---|---|---|
| 1 | **Freeze and archive this side.** Final bundle of the local repo (all fold and lane branches) + a fold index, stored in the research home and on Drive as the archive of record. The local repo stays local and read-only; usmc-tracker carries Gemini's tree only, per the ruling. Verification: bundle clone-from-scratch proof, tips checked against the fold log. | Archive | S |
| 2 | **Import checkpoint-002 as the base, verified before trust.** Lay the checkpoint-002 repo layout into usmc-tracker as the base tree. Verify: fresh-checkout `npm run check`/`build` green (the checkpoint-001 P0 defect class), scanner PASS, the photo-ID anonymization re-run against the layout (the base is clean on evidence, not on Gemini's report), build.mjs + package-lock present, synthetic MT fixture separated to `fixtures/synthetic/`, embedded-meshes deduplicated. Any failure is cured as a base defect before step 3. | Ports as-is (Gemini's tree) | M |
| 3 | **Re-ground the register.** Rebuild both packs from this side's register CSVs (EAF 1,727 real rows; MT 80 real rows replacing the synthetic proof pack as the population of record). Create the orphan branch `register-snapshots/eaf-7011` (single replaceable commit) from the register CSVs; `register.lock.json` points at it with hashes. Verification: pack census against the register (row counts, shortfall count 50, location queue 680 stated), traces re-run against the real MT pack. | This side's register ports as-is; GC4's synthetic pack retired | M |
| 4 | **Port the pack discipline as the persistence contract.** This side's pack schema, staged change sets with base-divergence blocking, and cold-rebuild verify are re-expressed as contracts GC4's storage adapter must satisfy (records pack as the persistence unit; a side store beside the pack is a contract violation, scanner-enforced). The TS round-trip harness is lineage-shared code and ports as code. Verification: round-trip proof on the new base, both populations, 24/24 form. | Re-expressed as contracts + code port of the harness | L |
| 5 | **Re-issue the act backlog against GC4's layer.** SF2, SF5–SF11 port whole as documents and become the contract backlog priced against GC4's act layer (decision act, single-item scope, lifecycle acts, resolution acts, custody kinds, kit split, movement record, programme linkage). Nothing working is lost — none of these acts stood built on this side either; the filings' served evidence is re-based to GC4's data files. The Python derivations' *rules* (readiness, shortfall, dues) port as the contract list for GC4's derivations. | Contracts, not code | M |
| 6 | **Re-land the 8 post-fork surfaces as candidate lanes on the new base.** Task Card (T10), Audit Programme (T11), Count Tribunal (T12), Transcription Intake (T25), Bench (T20), Pin Propagation (T15), Priority Matrix (T17), Scan-to-Run (T13) — each one lane + critic + promotion cycle on GC4's tree, in serve-first order (T25 and T12 first: they carry the transcription and count-evidence loops GC4 lacks entirely). Merge decisions priced per surface where GC4 built its own: GC4's `audit` view (packet generator) and T11 (programme standings) are different behaviors and both stand; GC4's custody/triage local forms are superseded by the served forms as item 5's acts land, their *vocabularies* adopted (the register already adopted the triage vocabulary as SF2's decision-record shape). | Ports as a layer over GC4 | L (8 × S + promotion folds) |
| 7 | **Adopt GC4's class-(i) forms natively.** QR label grid, shadow-board print, inspector packet, turnover snapshot + diff already stand in GC4; the act is verification, not porting: each form re-graded against served data on the new base (turnover over the re-grounded custody data, not the side store). | Already in base; verify | S |
| 8 | **Stand the verification apparatus on the new base.** Critic loop ports whole (it grades rendered builds; base-agnostic). The AX instrument ports as-is. The storyboard's *function* (graded-only visibility, census) re-expresses as the release-train's checkpoint index + manifest discipline, which Gemini already runs; the storyboard server (Python) does not port. Verification: first promotion on the new base carries a census with 0 refusals in the F-form. | Process ports; code does not | M |
| 9 | **Retire, with losses stated.** (a) The Python operator surface as app code — importer/validator/CLI retire as the app's machinery (the importer survives as the register's offline tool against the CSVs, feeding item 3); the workbook export and backend print forms have no GC4 home until re-landed as output forms on the new base (already priced as IO-23–IO-29 in the fold backlog). Loss: the macro-free workbook and signature-block print forms, until that backlog lands. (b) This side's fold branches as living branches — archived at item 1; the fold *discipline* ports (below), the history stays readable in the archive only. (c) The Python served layer as a runtime — its contract content ports at items 4–5; the code does not. | Retired, losses stated | S (the retirements themselves) |
| 10 | **Resume the rounds on the new base.** Round 13's staged lanes (T14, T16, T26, T18, T27, T21) re-stage onto the GC4 base — their briefs port whole, their base changes; they do not build on r12-fold. From the first new-base round: a **lane** is a candidate branch/zip off the current checkpoint; a **critic** grades rendered candidate builds fresh-context, unchanged; a **fold** is a promotion — graded keeps taken element-level into the next checkpoint's main candidate, landed through the partitioned bundle channel, verified at full weight once, on the promoted build only. The release train's 6-hour checkpoint cadence and this side's round cadence run as one calendar: a round closes into a checkpoint. | Discipline ports, re-based | M to stand up; then the standing round price |

**Sequence:** 1 → 2 → 3 → 4, then 5 and 7 in parallel, then 6
in serve-first order, 8 standing before the first promotion in
6 completes, 9 executed at the moments items 3–5 make each
retirement true, 10 last. The first verification that matters
is step 2's: if checkpoint-002 does not build clean from a fresh
checkout or does not pass the anonymization scan, the rebase
stops there and the failure is reported with the base unadopted
— the ruling settles the direction, it does not waive the gate.

**What the loop's corpus becomes:** the theme corpus (27 theme
records, verdicts, dossiers, fold log) ports whole as documents
and remains the origination source; exhaustion and finalist
standings carry as programme facts about behaviors, re-based to
surfaces as item 6 lands them. The fold history's *evidence*
(lane bundles, traces, captures) stays in the archive of record
(item 1); the new base's history starts at checkpoint-002 and
accrues promotions from item 10 onward.
