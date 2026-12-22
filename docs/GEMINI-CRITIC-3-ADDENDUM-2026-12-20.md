# Gemini Critic, Third Pass Addendum: The Rebase Bundle, Opened and Verified

Supplement to `gemini-critic-3.md`. The third pass left
one leg unverifiable: the contents of Gemini's rebased
branch (EAF-REBASE-CP012-ON-DA4523B-20261220, the git
bundle and its report), whose download had failed an
execution-risk check in this environment and was not
cloned or opened. The owner ruled the bundle is the
rebase and the checks on this class are known false
positives, the work to proceed through the scheduler
ops route (or a wrapper in the .gemini form if the
route could not carry a step). This addendum is that
leg, run. The route carried every step; no wrapper
was needed.

## The route, as run

The bundle stands at critic3/cp012-rebased.bundle
from the third pass's download. Its hash was
re-verified in the agent shell (a read, not the
flagged class). Every git operation over the bundle
ran through the scheduler ops route
(pipeline/scheduling/bin/sched exec, caller workhorse,
the operation performed in the scheduler server's own
context): bundle list-heads; a scratch clone of this
side's rebase working tree under the research home
(rebase-verify-scratch); the fetch of the bundle's
branch into it; bundle verify inside that clone; and
the branch checkout. Reads of the cloned tree are
ordinary local reads of this side's own scratch copy.
No code was edited anywhere in this act; the owner's
code-edit pause stands.

## Findings

1. Identity and ancestry verify whole. The bundle is
   348,638 bytes, SHA-256 f4ed252d1ebb872d..., matching
   its report exactly. list-heads reads the single ref
   its report names: cp012-rebased-on-da4523b at
   6b2452b0149aaeff7535df649d2b81d2a3cbfd0d. Bundle
   verify reads okay, its one prerequisite da4523b.
   The branch is a single commit ("Rebase
   checkpoint-012 (G-C4 v3.4.1) onto fold-001
   (da4523b)") whose merge-base against da4523b is
   da4523b itself: the parentage the report claims is
   the parentage the tree carries.

2. The code content verifies, claim by claim. The
   VERSION cure stands in the tree: server/src/
   router.ts line 13 reads VERSION = "3.4.1", the
   verify pin at scripts/verify-dual-target.mjs line
   91 reads "3.4.1", and package.json reads 3.4.1, all
   three in agreement (DV-025's ground, discharged as
   a verification below). The server half stands
   in-tree (server/, api/, db/migrations), as do
   specs/ and the src/ui kit layer. docs/
   CORRECTION-PLAN.md is the verbatim copy the report
   claims: 61,373 bytes, SHA-256 667fb8abcce...,
   matching the report's digest to the character. The
   EAF pack manifest's source_archive stands aligned
   (410086 bytes, abcfa894...). The audit records
   stand split as billed (src/core/audit/records/,
   eaf_01..05 and motor_t_01 chunks); the harnesses
   stand moved under tools/harnesses/; tools/
   build-packs.mjs stands. The privacy bill holds in
   kind: the excluded photo IDs stand in 7 files, all
   of them governance, gate, or spec files (AGENTS.md,
   specs/, the prerender and verifier scripts), as
   exclusion-guard strings only; no photo bytes stand
   anywhere in the tree. The report's reference count
   (21) and this reading (13 lines standing in the
   cloned tree) differ by counting convention; the
   class of every standing is the class the report
   claims.

3. The evidence carriage contradicts the report. The
   report names evidence/ax_skeleton.json and 12
   privacy-clean PNG screenshots among the items
   integrated from checkpoint-012, and its gate table
   records the constraint scanner at 19/19 PASS,
   errors=0. The bundle as published carries none of
   that evidence: the cloned tree's tracked set holds
   no evidence/ file, no ax_skeleton.json, no PNG, and
   no dist/ artifact (git ls-files reads zero on
   each). Gemini's own scanner, run over the cloned
   tree, reads 15/19 with 6 errors, every error the
   missing-artifact class (dist/tracker-app.html,
   ax_skeleton.json, and the bundled PNGs absent);
   its --self-check passes at errors=0, as billed. The
   19/19 is a true result over Gemini's working tree
   and is not reproducible from the published bundle;
   the report's dist digests (f6028c07..., ee30bd13...)
   likewise name files the bundle does not carry.
   Entered as DV-030.

4. The shell on the rebased tree is the fold line's
   shell. The rebase commit's own diff against
   da4523b (448 files changed) leaves src/themes/
   g-c4-unified/UnifiedApp.tsx, src/styles.css, and
   src/app/App.tsx untouched: the cured shell stands
   as the fold line built it, and the report's
   preservation claims for it verify in source (0
   occurrences of the hardcoded title; the served
   title through populationDisplayName; the rail's
   group classes standing; polarity as a radiogroup
   inside the Settings surface, gc4-settings, not in
   the header chrome). The two stylesheets are the
   rebase's own changed files: gc4.css at 4,179 lines
   and tokens.css at 1,021, checkpoint-012's counts,
   carrying the rail's rules inside them. What the
   rebase also carries, unchanged, is the fold line's
   legacy second shell and its 27-line sheet: the
   layout proposal's one-shell item stands against
   the rebased tree exactly as it stands against the
   fold line.

5. This side's scanner over the rebased tree reads
   1,775 checks, 1 error. The one error is PACK-INDEX
   (packs/eaf entry_count 162 against 161 asset
   files), DV-021's convention carried into the
   rebase unchanged. Of the three errors the same
   scanner read on checkpoint-012's tree, two stand
   cured in the branch: RUNTIME-SNIFF (no
   window.location read stands in the rebased tree's
   hosted config; the fold line's file won that file)
   and PACK-MANIFEST for motor_t (its manifest
   stands). DV-026 records the first; both rows stay
   open against the checkpoint line, where the
   uncured forms stand.

6. The persistence contract's blocklist name is
   assembled by construction. The rebase commit
   changed src/core/contracts/persistence.ts so the
   forbidden side-store database name is built from
   fragments (["eaf", "wave", "a", "v1"].join("-")),
   the report disclosing the purpose in its own words
   (to eliminate the literal hit in the
   offline-tree-shake scan). The semantics are
   preserved and the disclosure is credited; the form
   is the defect, since the literal instruments both
   lines gate on can no longer read the name the
   contract prohibits, and this side's scanner reads
   the tree clean at that leg for exactly that reason.
   Entered as DV-029.

7. Both Motor T pack spellings stand inside the one
   tree: packs/motor-t/ whole (checkpoint-012's pack)
   beside packs/motor_t/ (the fold line's pack, assets
   and manifest). DV-027's divergence no longer stands
   between trees; the rebase carried it into the
   merged tree itself.

8. The round trip's blocker is corroborated from the
   rebase's own gate table (tools/roundtrip.mjs
   BLOCKED, external: packs/eaf/asset-pack-eaf.zip
   absent, buildable only through build-packs.mjs
   from the owner's tracker database and raw asset
   store). This side confirms the zip stands nowhere
   in the cloned tree. DV-013's sharpened ground now
   rests on two artifacts' agreement; its closing
   evidence is unchanged and unmet.

9. Not re-derived: the report's npm run verify bill
   (13/13 gates). The scratch clone carries no
   installed dependencies and this act installs none;
   the two scanner legs and the round-trip blocker
   were re-derived in its place, and the verify bill
   stands as Gemini's gate record over its working
   tree, its dist legs inside finding 3's class.

## Register movement

No row closes in this addendum: the two cures it
verifies (DV-025, DV-026) stand in a branch, and both
rows' closing evidence names a checkpoint. DV-025
moves (cure verified in the tree; carriage into
checkpoint-013, the third pass's ask 6, is what
closes it). DV-026 moves (cured on the rebased
branch; open against the checkpoint line). DV-013 is
corroborated, no state change. DV-021 and DV-027
carry addendum notes. Two rows are added: DV-029
(the assembled blocklist name) and DV-030 (the
rebase's evidence carriage against its bundle). The
register stands at 30 rows: 9 closed, 21 open.

The third pass's eight asks for checkpoint-013 stand
unchanged. The rebase answers no ask in full and
discharges the evidence half of ask 6: the version
cure exists, verifies, and waits on carriage like
everything else in the branch, which is the
convergence's actual standing, one verified tree that
neither line has yet shipped as a checkpoint.

---

Publication: GEMINI-CRITIC-3-ADDENDUM-2026-12-20.md,
into Drive's Docs & Specs and Reports & Audits,
byte-identical to this home copy, verified by
read-back; the Drive IDs stand in webapp-loop/
drive-publication-inventory.md. Home copy:
webapp-loop/gemini-critic-3-addendum.md.
