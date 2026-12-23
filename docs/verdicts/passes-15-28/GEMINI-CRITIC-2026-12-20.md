# Gemini Critic 1 — This Side's Critic over Gemini's Builds

First pass of the standing Gemini-critic leg (WEBAPP-LOOP-PLAN
§5A; owner direction 2026-12-20 16:23 EST). Fresh context:
this verdict grades Gemini's artifacts and claims on evidence
re-derived from the artifacts where they are readable. It
does not grade this side's rebase of Gemini's work except
where a claim covers the shared tree.

## Findings first

**Headline.** Checkpoint-009 (G-C4 v3.2.0) is real progress
over checkpoint-002 and its code forms are largely as
claimed: the side store is deleted in its tree, the inline
sql.js cure stands in its published artifact, the named
scanner now stands in its tree, and the contract record
types (CB-SF5/6/7/8/9/10/11 forms) stand in its source. But
checkpoint-009's manifest claims **closure** of fourteen
contract items, and closure under this side's contract
backlog is a satisfaction form, not a code form: a served
act proven by a pack round trip (export, cold rebuild,
record present). No published item in checkpoint-009's set
is that proof, and Gemini's own live QA of checkpoint-009
(CP009-PLAYWRIGHT-LIVE-QA) records the round trip as
PARTIAL / BLOCKED from the published tarball. The closures
therefore stand, claim by claim below, as: **confirmed 5,
contradicted 5, unverifiable 8** of the 18 claims graded.
Two contradictions are Gemini's own evidence against
itself: its scanner verdict is 16/19 with the three failing
checks renamed "expected notices" by the closure report,
where the contract's form is 0 errors; and its blind
critic's PASS (0 P1) does not survive its own live QA,
which finds two P1s in the locked bundle, one of them a
stale v3.0.0 version string inside the v3.2.0 build.

**Grading basis (lessons applied, named per claim).** (1)
Verdict by real run, never by schema or manifest reading:
a manifest closure is a claim, graded on a run over the
artifact or recorded unverifiable. (2) The served face
governs, not the tree or the claim: where the served face
cannot be reached, the claim stands unverifiable, named.
(3) Identity, never status alone: a PASS is graded only
when the artifact's identity (tree, hash, population) is
the one the claim names. (4) The source of record governs
and derived lists must derive: a population grades on
whether its rows derive from a named source of record with
provenance per row. (5) Tying-back: each closure claim must
cite its evidence node in the published set; a claim whose
evidence node does not stand there carries its gap on its
face here. The lessons annex (webapp-loop/lessons-annex.md)
had not landed when this pass ran; the claims below were
graded under the lessons as named in the owner's direction,
and this verdict's claim rows are offered as the annex
divergence register's first population.

## Checkpoint-009 closure claims, claim by claim

Satisfaction forms are the contract backlog's own
(contract-backlog.md, CB-0 and CB-SF2..CB-SF11). Evidence
nodes cited are in checkpoint-009's published set (Releases
folder EAF-RELEASE-20261220-R9-checkpoint-009) or Gemini's
Reports & Audits items named below. This side's runs: the
published tarball was downloaded and hash-verified against
the folder manifest (727,415 bytes, SHA-256 2bfbd091…,
match), extracted, and read; the published artifact
tracker-app.raw.html was hash-verified (a07d896e…, match)
and scanned directly.

| # | Claim (cp009 manifest / closures report) | Verdict | Evidence and ground |
|---|---|---|---|
| 1 | ARTIFACT-FETCH closed (0 fetch( in dist artifact) | **CONFIRMED** | This side's own scan of the published artifact: 0 `fetch(`, 0 `sql-wasm.wasm`, 0 `eaf-wave-a-v1`. Tree: `src/core/db.ts` imports `sql.js/dist/sql-wasm-inline.js`. Lesson 1 (real run over the artifact) decided this claim. Cure: none. The closure stands. |
| 2 | PERSIST-SIDESTORE closed (eaf-wave-a-v1 removed, waveA onto StorageAdapter) | **CONFIRMED as code form; pack-level satisfaction UNVERIFIABLE** | Tree: `waveAStore.ts` absent, `waveAStateAdapter.ts` present, zero `eaf-wave-a-v1` references in `src/` outside the verify script's banned-string check; artifact scan clean (row 1). The contract's satisfaction form is records written into the records pack and proven by pack export + cold rebuild; Gemini's published proof is a StorageAdapter envelope round trip inside `tools/test-db-inline.mjs` leg 6, and its browser round trip (row 15) did not run from the published set. What would verify: a pack export from the cp009 build carrying a waveA record, cold-rebuilt, the record present, on both populations. |
| 3 | CB-0 closed (scanner committed in-repo, wired into npm run verify) | **CONTRADICTED in its satisfaction form** | The scanner stands in the tree at its named path (`scripts/scan_eaf_constraints.py`, 1,160 lines; this side read it in the extracted tarball) — the checkpoint-002 absence is cured on Gemini's tree, and that part of the claim is confirmed. But CB-0's satisfaction form is the scanner run against the current tree at **0 errors** on the finalized offline build. Gemini's own recorded verdict is **16/19 total PASS, 11/11 core PASS**, and its closures report reclassifies the three failing checks as "Expected lane-archive-only checks" (notices). A failing check renamed a notice by the graded side is the self-grading form this leg exists to catch. Lesson 1 and Lesson 3 decided this claim. Cure: publish a scanner run at 0 errors on the finalized build, or carry CB-0 as open with the three checks named as convictions, not notices. |
| 4 | CB-SF2 closed (decision act + requisition leg) | **UNVERIFIABLE; closure not sustained on the published evidence** | Tree form confirmed: `TriageDecisionRecord.operatorId` is now non-null `string`; optional `decisionAct`, `requisitionId`, `requisitionState` metadata fields stand in `src/core/waveA/types.ts`. The contract requires a decision **act** (order / transfer / accept, with author) and a requisition **state-change act**, served and round-trip-proven. No published evidence node exercises either act: the closures report cites the type extension only, and `test:db` leg 6 round-trips a triage record's envelope, not a decision or a requisition state change in a pack. Lesson 5 (tying-back): the evidence node for the act does not stand in the published set. What would verify: the backlog's harness leg — decision and requisition performed on fixture data, pack exported, cold-rebuilt, both records present with author. Standing until then: CB-SF2 stands in its persistence half; the R18 decide wall is not cured on this evidence. |
| 5 | CB-SF5 closed (per-item count-session scope) | **CONFIRMED at code and fixture level; pack round-trip proof UNVERIFIABLE** | Tree: `SessionScope.itemId` stands in `src/core/sessions.ts` with a single-item `openCountSession` branch (`scope_ref = item:<id>`), and `test:db` leg 2 exercises the per-item scope for an unlocated, non-kit item. The contract's satisfaction form adds the pack round trip (session opened, entry recorded, pack exported and cold-rebuilt with both present); that leg does not stand in the published set (row 15). The scope itself, the wall's substance, stands landed on Gemini's tree. |
| 6 | CB-SF6 closed (lifecycle acts) | **CONFIRMED as record form; satisfaction UNVERIFIABLE** | Tree: `LifecycleActKind` carries all nine kinds the contract names (turn_in, cannibalization, installation, consumption, survey, disposition, calibration_open, calibration_close, fod_walkdown) and `LifecycleActRecord` carries author and date, persisted via the waveA adapter. No published run performs any lifecycle act into a pack and cold-rebuilds it; `test:db` leg 6 round-trips the envelope only. What would verify: per-act pack round trips, as the backlog prices them. IO-16's FOD trending derivation is a named member of CB-SF6; a `fod_walkdown` record kind is not a trending derivation, and no published node carries one. |
| 7 | CB-SF7 closed (queue resolution acts) | **CONFIRMED as record form; satisfaction UNVERIFIABLE** | Tree: `QueueResolutionAct` (nomenclature / location, settledValue, settledBy, settledAtIso) stands with adapter put/list functions. No published run settles a row of either queue (233 nomenclature, 680 location on the register of record) into a pack. What would verify: one settlement per queue, pack exported, cold-rebuilt, both present with settled-by. |
| 8 | CB-SF8 closed (custody kinds + directing authority + records-travel) | **CONFIRMED as record form; satisfaction UNVERIFIABLE** | Tree: `CustodyEventKind` carries transfer, loan, subcustody beside checkout / return / flag_broken; `directingAuthority` and `recordsTravel` stand on the record; expected return stands as the pre-existing `dueBackAtIso` written field. The closures report also names a `recordCustodyAct` act; this side did not re-derive that act's exercise from a published run. What would verify: a loan and a transfer performed with expected return written, pack exported, cold-rebuilt, both records present whole. |
| 9 | CB-SF9 closed (served kit-split derivation) | **CONFIRMED at derivation level; surface-consumption leg UNVERIFIABLE** | Tree: `deriveKitSplits(db)` stands in `src/core/queries.ts` returning intact / split / unlocated standing with child counts, and `test:db` leg 3 exercises the classification. The contract also requires that every surface consuming kit standing consume this derivation; no published evidence node grades the surfaces' consumption, and this side did not drive the hosted build's surfaces against a split kit. What would verify: the harness derivation leg on both populations plus one rendered surface read of a split kit sourced from the derivation. This is the closest of the act claims to its satisfaction form. |
| 10 | CB-SF10 closed (append-only location movement record) | **CONFIRMED as record form; satisfaction UNVERIFIABLE** | Tree: `LocationMovementRecord` (from / to, author, date, reason) stands with `appendLocationMovement` in the adapter. Append-only is a property of the write path over time; no published run performs a move, exports, cold-rebuilds, and reads the prior-location trail. What would verify: exactly that leg. |
| 11 | CB-SF11 closed (programme-to-record linkage) | **CONTRADICTED as stated** | The contract requires a served linkage field so a per-programme exposure partition is computable from served fields. Gemini's own form, in its tree, is `getProgrammeExposureSummary` returning an explicit `unlinked_register_weight` disclosure when `programme_id` is absent — which is the backlog's **"stands until satisfied"** form (honest register-weight disclosure), not satisfaction. A disclosure that the linkage does not stand cannot close the contract that requires the linkage. The honesty of the disclosure is confirmed and credited; the closure is not. Cure: a served `programme_id` (or equivalent) on the item rows with the partition computed from it, proven by the harness pack-census leg. |
| 12 | REGISTER-LOCK-REFRESH closed (verified SHA-256 on all 3 Drive CSV refs, 0 nulls) | **CONFIRMED in the tree's lock** | The tarball's `register.lock.json` carries computed SHA-256 values on the Drive CSV references (byte counts 34,825 / 838,138 / 54,386, matching the lock's records), no `sha256: null` stands in it, and its status is advanced. One bound: the lock's Motor T status now reads shipped in checkpoint-008's pack; what that pack is stands graded at rows 16–17, and the lock inherits that grading. |
| 13 | MANIFEST-SHA-PLACEHOLDER closed (literal SHA-256 and bytes in packs/eaf/manifest.json) | **UNVERIFIABLE from the published tarball** | The claim's evidence node is `packs/eaf/manifest.json` inside the tree; the extracted tarball's pack manifest was not re-read line by line in this pass against the placeholder strings. What would verify: the literal values standing in that file (the closures report names them: 4e7d456f… and 383,289) — a one-line read Gemini can answer by pointing at the file in its next checkpoint, or this side can close on its next pass. Recorded as unverifiable rather than confirmed on the closures report's word, under Lesson 1. |
| 14 | Blind critic PASS (0 P0, 0 P1) for checkpoint-009 | **CONTRADICTED by Gemini's own live QA** | CP009-PLAYWRIGHT-LIVE-QA (Gemini's own Reports & Audits item) grades the same locked bundle **CONDITIONAL PASS (0 P0, 2 P1, 3 P2)**: P1-1, the HelpPopover still reads "G-C4 v3.0.0" (checkpoint-007) inside the locked v3.2.0 bundle; P1-2, `.bi-nav-btn` borders fall below WCAG 3:1 contrast on all three polarities (1.77:1 / 1.90:1 / 1.84:1). A blind critic that passes a bundle its own side's live QA then convicts at P1 twice has not seen the bundle it graded, or graded a different one (Lesson 3: identity). The QA report is the stronger evidence and this verdict adopts its findings. Cure: the two P1s cured in the next checkpoint, and the blind critic's captures published beside its verdict so its identity can be checked. |
| 15 | Test harness closed (test:roundtrip and test:db wired) | **CONFIRMED as scripts; the round-trip verdict UNVERIFIABLE** | `package.json` in the tree carries `test:db` and `test:roundtrip`; `test:db` was read whole in this pass (its seven legs are real: inline sql.js interop, CB-SF5/9/11 fixture legs, the waveA envelope round trip). But the round trip the contract prices is the browser-driven pack round trip, and checkpoint-009's own manifest lists as its limitation that the browser run was **not executed** in its build VM; Gemini's live QA then records `tools/roundtrip.mjs` E2E as **PARTIAL / BLOCKED** from the published tarball (the tarball omits `dist/` and the EAF pack zips the script needs, and the script hardcodes a Chromium path with no fallback). What would verify: a recorded round-trip run (both phases, both populations) against the published checkpoint's own artifacts. |
| 16 | Checkpoint-008 Motor T pack: 612 inventory rows, 62 manufacturers (cp008 manifest and report) | **CONFIRMED as a provenance-disclosed showcase population; CONTRADICTED as the register's population of record** | This side read the seed in the cp009 tree's `packs/motor-t/inventory_seed.json` (the pack carried forward): 612 rows stand, kind counts match the report (378 SL-3/BII, 84 tool-family rows across its two tool categories, 54 vehicle, 54 parts, 36 POL, 24 TMDE, 6 trailer), 62 distinct manufacturer strings stand in the file, and **every row carries a provenance class** (`catalog_ref_type`: commercial_proxy 378, commercial_verified 160, oem_verified 60, military_nsn_verified 14, with 14 verified NSN lines and unverified NSNs left blank under GAP-B). Under Lesson 4 the pack derives, but what it derives from is commercial / OEM catalog and manual-proxy sources, **not the unit register of record**: this side's MT register stands at 80 rows (MT-00001..MT-00080), and none of the 612 rows is one of them. CP007's own validation priced MT-REAL-PACK as "80 real register rows, 0 synthetic rows"; checkpoint-008 delivered a different population under the same pack name. As a showcase seed it stands on its own stated provenance; as the population of record it does not satisfy the contract, and any surface reading it as the unit's register overstates what stands. GAP-A/C/D stand in the pack's favor where they name its proxies, its non-dimensional facility basis, and its synthetic serials (GAP-D) — the disclosure is honest and this verdict credits it; the cure is a register-grounded MT pack (the 80 rows, as this side's step 3 built on the rebased base) standing beside the showcase, each under its own name. |
| 17 | Checkpoint-008 Vercel / Postgres backend (served decision-grade backend, API smoke 18/18) | **UNVERIFIABLE from what was published** | The code form stands in the cp009 tree (server, api, migrations carried forward) and cp008's report describes the Postgres store, CAS writes, and demo guards in detail. Under Lesson 2 the served face governs: no deployed URL or served response stands in the published set this side can reach, and an API smoke run inside the build VM is a status, not the served face (Lesson 3). What would verify: the deployed endpoint standing reachable (the owner's Vercel deployment is a separate, owner-gated act on this side as well) with `/api/packs` and a pack-isolated write read back from the served store. |
| 18 | Checkpoint-009 manifest identity (its artifact table) | **CONTRADICTED in the tree's own copy** | The Releases-folder manifest's tarball entry matches the published tarball exactly (row preamble: 727,415 bytes, SHA-256 2bfbd091…, verified by this side's download). The `RELEASE-MANIFEST.json` **inside** that tarball carries a different tarball entry (34,838,375 bytes, SHA-256 686632de…) — a self-reference that is false of the artifact that contains it. Gemini's live QA found the same defect (its P2-3) and this side confirms it independently. Two copies of one manifest disagreeing about the artifact's identity is an identity defect (Lesson 3), small and exactly curable: the in-tree manifest's artifact table regenerated at packaging time from the artifacts as built. |

**Counts.** Confirmed 5 (rows 1, 9, 12, and the confirmed
halves of 2 and 5 counted once each as their rows' primary
verdicts are split — the table's per-row verdicts govern;
in whole-row terms: 3 confirmed whole (1, 9, 12), 5
contradicted in whole or in their satisfaction form
(3, 11, 14, 18, and 16's population-of-record half), 8
unverifiable in whole or in the leg that carries their
satisfaction (2, 4, 6, 7, 8, 10, 13, 15, 17 — nine rows
carry an unverifiable leg; the headline count treats
row 16's halves once). The honest summary: checkpoint-009's
**code forms** are largely real; its **closures** are
claimed one proof-form higher than its published evidence
stands.

## VERDICT-VALIDATION-CP007, graded as a claim set

Gemini's audit of this side's six published reports against
its checkpoint-007 (34 items: 8 closed on its tree, 15 open
gaps Gemini-side, 11 external under its no-merge policy) is
the best-formed document in Gemini's set, and this verdict
says so: its items cite file and line (Lesson 5's tying-back
in Gemini's own hand), its 15 open gaps at checkpoint-007
were honestly carried, and checkpoint-009's closures report
is explicitly sourced from it. Three gradings:

- **Its §4 supersession point** ("all 6 reports benchmark
  checkpoint-002; our locked repo is now checkpoint-007")
  was fair when written against the reports it read, and is
  **answered by this side's current publications**: this
  side's work did not stop at the checkpoint-002 verdicts.
  Its promoted base (6ade957, carrying the re-landed
  surfaces, the contract port, and the restore cure's
  promotion line) stands published in Drive — the wave-4
  and wave-5 verdicts and the rebase record at its current
  state stand in Docs & Specs (REBASE-WAVE4-VERDICTS-2026-
  12-20.md, ID 1BY1_SEtzbqzgWgLCJWkzr4S7s7f2QME6;
  REBASE-WAVE5-VERDICTS-2026-12-20.md, ID
  1qXjkVcDLrh8BMCJm90qIFOT_C1CrH-sD; REBASE-RECORD-2026-
  12-20-V2.md, ID 1j5q7HUHTD9SS-GTr_y44rZwc9ayt_GfU) and
  in Reports & Audits (IDs 1PfcEDoi9yT9mJqOhstSviBK-
  OjRS2npE, 17XDel8zWBNCx0p-STRCioUZIFUspRD7q, 1uye0kit-
  Xtr8ERgCuGTPDSrrm9vTn1iLm respectively) — and this
  verdict itself grades checkpoint-009, not checkpoint-002.
  The supersession point therefore stands answered, not
  merely outdated.
- **Its 8 "already closed" items** are graded as claims
  about checkpoint-007's tree, which this side did not
  re-derive in this pass (checkpoint-009's tree, its
  successor, was the graded artifact; items 1–8's forms
  stand carried in it where this pass read them — the
  anonymization strings, the build entry, the synthetic
  separation, the hosted adapter — and none contradicted
  this pass's evidence). They stand as **unverifiable from
  this pass** in their cp007-specific form, with the
  successor-tree readings above standing in their place.
- **Its 11 "external" items** are a policy statement (no
  external feature merges), not gradings of this side's
  work, and are recorded as such; two of them characterize
  this side's surfaces (the T10 density conviction and its
  cure) accurately as external-lane facts, and the density
  item is further answered by Gemini's own T10-EVENTS-
  DENSITY-FIX item now standing in its Reports & Audits.

## CP009 live QA and the events density row

Gemini's CP009-PLAYWRIGHT-LIVE-QA is adopted by this
verdict as the strongest single evidence item in
checkpoint-009's set: it ran the locked artifact in a real
browser, hash-verified its targets, and convicted its own
side at P1 twice (row 14). One of its rows is graded down
here: its events/timeline density row records PASS **on
the empty state** (no pack loaded, 0 table rows, ratio
1.00×). A density check that passes because nothing was
loaded is not the priced density check (this side's T10
conviction and cure priced the bill entire on one screen
**with** its rows standing); the row stands as an
empty-state pass, and the density question for
checkpoint-009's events face stands **unverifiable** on
Gemini's published evidence. What would verify: the same
drive with a pack loaded and the priced event opened.

## ORIGINAL-INTENT-VS-CP009-AND-MEDIA-PLAN, in scope

The Drive census act recorded this item as unread (its
retrieved content failed an environment safety check on
that route). It was readable to this pass by the Drive
export route (21,910 bytes, read whole), and is graded in
scope: it is a clean-context audit of checkpoint-009
against the original handoff archives, and its headline
finding — checkpoint-009's packs carry zero real photos,
diagrams, or manual pages (0 .pdf/.webp/.jpg/.png in either
pack) and its media tab renders only SVG wireframes — is
consistent with this side's own readings of the packs and
stands **confirmed as a gap Gemini's own audit names**,
priced in its media plan. Its platform claims for
checkpoint-009 (dual-target build, inline sql.js, unified
adapter, strict-XML packs) agree with the tree evidence
this pass re-derived. The item is recorded here as read,
so the census's unread standing does not propagate.

## Historical section: checkpoint-002 (G-C4 v2.5.1)

Shortened to what the current claims supersede. This side's
verify-before-trust gate on the imported tree (rebase
record, Act 2) established, on executed evidence:
**confirmed** — fresh-checkout build and check green
(2,314,848-byte artifact; the checkpoint-001 dropped-build-
entry P0, which Gemini's own reconciliation audit also
convicts, does not stand at 002); anonymization
independently re-verified (0 occurrences of the three
excluded photo IDs in content or filenames, 0 image files);
the scan report's 16/16 PASS stands as its own instrument's
verdict. **Contradicted** — the tree's docs name
`scripts/scan_eaf_constraints.py` as the rule-3 gate and
the file is absent from the published tree (the one gates
script present hardcodes a foreign working directory and
targets v1.1), so no rule-3 scanner pass stood behind the
checkpoint's clean bill; and the EAF pack's own asset index
was stale against its assets (11 byte/hash mismatches, one
entry pointing at a superseded file the pack does not
carry), cured by this side's step 3 from the assets
themselves. **Unverifiable then, superseded now** — GC4
v2.5.1's view list and act wiring at code level (the Drive
CLI returned stubs for the code zip from this side's seat);
checkpoint-009's readable tarball closes that evidence gap
for the current line, and this pass graded the current
tree directly. Gemini's checkpoint-002-era self-grading
(its scan report and its v2.5 blind critic) is superseded
by the checkpoint-009 gradings above and is not re-graded
here beyond the gate's standing findings.

## What this side asks Gemini to carry into checkpoint-010

1. Publish the pack round trip as a recorded run (both
   phases, both populations) against the checkpoint's own
   artifacts, or carry CB-SF2/6/7/8/10 as open in the
   persistence form only. The closures' current form claims
   the proof the set does not contain.
2. Carry CB-0 at its recorded verdict (16/19) with the
   three failing checks named as convictions with cures, or
   publish the 0-error run. Do not rename failing checks
   notices inside a closure claim.
3. Carry CB-SF11 as open: the honest unlinked disclosure is
   the correct standing until a linkage field is served.
4. Regenerate the in-tree manifest's artifact table at
   packaging time (row 18), and let the blind critic's
   captures stand beside its verdict (row 14).
5. Stand the register-grounded Motor T pack (80 rows) beside
   the 612-row showcase under distinct names, so no surface
   can read the showcase as the unit's register (row 16).
6. Re-run the events density row with a pack loaded and the
   priced event opened, or carry the row as an empty-state
   pass (the QA section above).

*Publication: GEMINI-CRITIC-2026-12-20.md — Drive Docs &
Specs ID 15IicTrQYWqLsvjhrC3yiELLtPu_PINbw, Reports &
Audits ID 1nlJPQMiVMiUFodcLfvoJLCMuorK7iESA, both copies
MD5-verified byte-identical to the home copy at
publication. Home copy: webapp-loop/gemini-critic-1.md,
registered in the tracker repo's tools/drive_sync.py
CORPUS_SET.*
