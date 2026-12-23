# Visibility and Order Plan — Drive Presence and GitHub Branches

Owner direction (2026-12-21 23:33 EST): even better than an
index is a plan so that verdicts are visible in the Drive
Gemini can see, thinking like email unread vs read folders;
the same goes for anything else scattered, such as plans
(this side is allowed to plan changes to cure defects
Gemini must fix, and similar), and anything else; the
Drive is already becoming scattered for that folder and
now is the time to fix it; and he does not want so many
branches in the GitHub repo either. Addition (2026-12-21
23:38 EST): the plan also designs a lifecycle to prune
old closed register rows into an archive, keeping the
main register compact on what needs to be done.

This is a plan. It executes nothing. Its adoption step is
an owner ruling, named in section 8, not assumed. The
verdict-index act running in parallel built the index
(webapp-loop/verdict-index.md, the inventory's
thirty-fifth act); this plan takes its census as ground
and states the index's place in the design rather than
rebuilding it.

**Adoption (2026-12-21 23:44 EST).** The owner adopted
this plan as priced, decisions D1 to D6 as stated in
section 8, with no decision varied. Execution acts V1
to V6 proceed in order under the coordinator seat, each
landing with its publication in the same movement under
the standing rule. Act V1 (index states and the plans
index) stands executed in the publication inventory's
thirty-seventh act; the adoption step in section 8 reads
as executed from this ruling.

## 1. Census, as found (2026-12-21, Drive side and repo side)

Drive, by location, direct census this act:

| Location | Files | Folders | What stands there |
|---|---|---|---|
| Docs & Specs (EAF & M31) | 29 | 0 | The living layer only: 9 verdicts/critic, 8 specs/backlogs/proposals, 2 registers, 2 plans, 1 dossier, 7 other |
| Reports & Audits (EAF & M31) | 59 | 1 | The living layer only: 27 verdicts/critic (incl. Gemini's own devil's-advocate documents), 2 registers, 1 plan, 1 dossier, 2 audits, 1 rebase/fold record, 1 release doc, 24 other (largely the other side's working documents) |
| Historical Docs & Specs | 193 | 0 | The whole pre-move Docs & Specs set: 177 of this side's dated publications (38 round records, 29 theme records, 28 verdicts, 13 specs/proposals, 8 plans, 6 rebase/fold, 6 audits, 6 dossiers, 3 release docs, 1 register, 55 other) |
| trash (a folder so named, not the Drive trash) | 1,010 | 2 | A working and archive area of the other side's: 187 of this side's dated publications stand inside it, beside 834 other files, a Duplicates subfolder, and a spec-driven-starter snapshot |
| Corpus — Locked Contracts and Designs | 69 | 0 | The drive_sync CORPUS_SET living copies |
| Releases | 39 entries | — | Checkpoint folders 001–017, the cp016 r2–r7 and cp017 r1–r3 candidate folders, fold-001..003, the channel files and series index |

Three census facts carry the design:

1. **The scatter already happened, and not by this side.**
   The two current folders hold 29 and 59 files because
   the set the December 20 census counted there (193 and
   253) was moved, by the other side's housekeeping, into
   Historical Docs & Specs and the folder named trash.
   File IDs survived the moves; folder-based discovery
   did not. Any design that assumes the standing set sits
   where this side published it is designing against a
   state that no longer stands.
2. **Copies are undecidable.** 167 file names stand in
   both archive areas under different IDs. From the Drive
   side alone, no reader can tell which copy of a dated
   publication is canonical. The research home's copies
   and the publication inventory are the only ground that
   decides it, and neither is visible from Drive.
3. **The living layer works; the aged layer has no
   lifecycle.** What stands in the two current folders is
   roughly the right set (recent verdicts, living
   registers, plans in force). Nothing moves an item out
   as it ages, nothing states an item's state, and the
   verdict index (35th act) is the first surface that
   names the set at all: 27 verdicts censused, all
   standing in both folders, the repo carrying 3 of 27.

GitHub, origin heads as listed this act: **10**, which is
the registered soft cap for the repo group (trim config
row `eaf-inventory-tracker 10 5`) with zero headroom.
Classes: main (1); register-snapshots namespaces (2);
plan branches under the owner's plans-on-branches ruling
(3: correction-plan-2026-12-20, making-plan-2026-12-20,
layout-proposal-2026-12-20); the records branch
(gap-register-2026-12-20, 1); per-pass critic branches
(3: gemini-critic-5/6/7-2026-12-21). Local state: the
retired repo's checkout carries main only; the rebase
worktree carries the same branch set plus a local main
one trim auto-commit ahead of origin and a stray local
branch named `origin`; the research home carries some
ten deployment and lane worktree directories, which are
filesystem state, not branches.

Registers, for section 6: the divergence register stands
at 35 rows (16 closed, 19 open); the canonical gap
register at 429 items (404 open, 7 implemented-
unverified, 15 closed-verified, 3 closed-other). Every
pass adds closures; nothing has ever removed one.

## 2. The binding constraint

These folders are shared with Gemini. Its documents cite
this side's publications by name and by ID, and its own
documents stand in the same folders. Therefore:

- A file ID is stable across moves; a folder path and a
  name listing are the other side's discovery surface.
- This side never moves, renames, or deletes a file it
  did not publish. The standing sync rule (never download,
  overwrite, or delete Drive-side files) generalizes: the
  other side's organization of its own files is its own,
  however it reads from here.
- This side may move its own publications, but a move
  that strands a reference the other side made is a
  defect of the move, so the design prefers state carried
  in an index over state carried in placement, and
  placement changes only where the lifecycle below makes
  them predictable to a reader on either side.

## 3. Part 1 — Verdict and plan visibility: the lifecycle

### 3.1 Verdict states

A verdict's lifecycle, on the email model the owner
named:

- **Unread.** Issued and published; no response from the
  other side detected. This is the state that must be
  visible at a glance: the unread set is this side's
  outstanding grading, the way an inbox count is
  outstanding mail.
- **Answered.** The other side's published documents
  answer, cite, or act on the verdict: a later checkpoint
  or candidate whose closure carries the verdict's asks,
  a Gemini document naming the verdict or its subject, a
  register row closing on its evidence. Answered is a
  detection, not a courtesy: it is recorded only from a
  published document this side can point at.
- **Superseded.** A later verdict over the same subject
  stands (a promoted checkpoint's pass supersedes its
  candidate gradings; pass N+1 supersedes pass N over the
  same rows). A superseded verdict stays published and
  readable; its state says a newer verdict governs.

Detection rides machinery that already exists: the
checkpoint watch's census already lists new and changed
Gemini documents by name, ID, and modification time every
30 minutes. The response-detection leg is a name and
subject match of that listing against the index's open
verdicts and their ask IDs (DV-, RP-, SN-, ZP-, SH- and
CB- identifiers are already the shared vocabulary both
sides cite). No new census is built; the watch act gains
a matching step over a listing it already takes.

### 3.2 Where the state lives: the pick

Three physical forms were priced:

- **(a) Folders per state.** Verdicts move between
  Unread / Answered / Superseded folders as their state
  changes. Price: the moves are cheap; the cost is
  reference breakage and a second unilateral
  reorganization of a shared space, one census fact
  (section 1, fact 1) already convicts. **Rejected.**
- **(b) Index-carried state.** Files never move for
  state. The verdict index carries a state field per
  verdict, a state summary at its head (the unread count
  first), and is updated in place in both folders in the
  same act that detects a state change. Price: the
  index's maintenance, which the 35th act already made a
  standing obligation of every verdict's publication act.
  **Picked.**
- **(c) Both.** Index state plus folder placement for new
  verdicts only. Price: two systems to keep consistent,
  and a standing set split across both forms forever.
  **Rejected** as the worst composition of the two.

The verdict index is therefore the design's state
carrier, in the place the parallel act built for it:
living copy in both folders and in CORPUS_SET, its repo
copy on the records branch (section 5). This plan adds
to its schema exactly one field (state) and one head
block (counts by state), and the §5A standing form gains
the state-maintenance obligation beside the entry
obligation the 35th act recorded. A reader on either
side opens one document and reads what is unread,
answered, and superseded, with the answering document
named on each answered row.

### 3.3 Plans for Gemini: the same lifecycle, its own states

This side's plans addressed to the other side are
first-class citizens of the same system. Their states:

- **Issued.** Published and standing.
- **Taken up.** The other side's published documents cite
  the plan, or a checkpoint or candidate carries its
  items (detection as in 3.1, over the same census).
- **Landed.** The plan's cure stands in a promoted
  checkpoint this side has graded, or its items stand
  closed-verified in the gap register.
- **Superseded.** A later plan or a promoted checkpoint's
  own form replaces it.

The plan class has two tiers, and the design keeps them
distinct:

- **Standalone plans** (the correction plan, the making
  plan, the layout proposal, the downtime feature plan,
  the checkpoint-layout redesign, the flow and navigation
  design, this plan): each is a document, and the system
  carries them in a **plans index** in the verdict
  index's exact form (subject, one-line headline, state,
  locations), a sibling living document published in both
  folders, registered in CORPUS_SET, its repo copy on the
  records branch. The two indexes cross-name each other
  on their faces.
- **Cure plans attached to convictions** (the adversarial
  form's third part: every conviction carries a priced
  cure or a stated reason): these already live as gap
  register rows with their cure form and price on their
  faces, and their lifecycle is the register's row
  lifecycle (open, claimed, implemented-unverified,
  closed-verified). The design does not duplicate them
  into the plans index; the plans index names the
  register as their home, and the register's pruning
  lifecycle (section 6) governs their aging.

## 4. Part 2 — The Drive folder order as a whole

The design divides the standing set into three classes
by what may be done with it:

- **Index in place, never moved by this side:** every
  file in Historical Docs & Specs and in the folder named
  trash, and every Gemini document anywhere. The other
  side's reorganization is a fact of the shared space;
  reversing it would break whatever references it made
  and repeat the defect in the opposite direction. The
  cure for the archive areas is the indexes: the verdict
  and plans indexes name this side's publications
  wherever they stand, by ID, so a reader reaches them
  without depending on which folder a listing shows. The
  167-name overlap is cured the same way: the index names
  the canonical copy by ID (the copy the publication
  inventory records), and the duplicate stands as it is,
  named as a duplicate on the index's face where the
  census found one.
- **Movable, this side's own publications only:** the
  living layer in the two current folders, under the
  aging rule below.
- **The going-forward home:** the two current folders
  stay the programme's face. No new top-level folder is
  created; the structure the design adds is inside the
  indexes and the lifecycle, not in new placement,
  because placement is the surface the other side reads
  and the constraint in section 2 binds it.

Target composition of the two current folders, stated so
a census can check it: the living copies (the two
registers, the plans in force, the two indexes, the
dossiers in force, the two loop plans), the current
checkpoint line's verdicts and plans (unread and answered
states), and nothing else of this side's. A publication
ages out of the current folders when its index state
turns superseded, or when the checkpoint line it belongs
to is two promotions behind the standing tip: it moves,
by this side's own act, to **Historical Docs & Specs**,
which the design adopts as the archive home (it already
holds 193 files in exactly that role; adopting the
standing form costs no new structure and matches the
placement a reader of the archive already finds). The
move updates the index's location field in the same act;
the file's ID, name, and content do not change.

One item is named for the other side, not acted on: 187
of this side's dated publications stand in a folder
named **trash**, which is not that folder's function as
found (it holds the other side's working and archive
material, including live references). This side does not
rename or empty another side's folder. The plan records
the item as a decision for the owner (section 8, D3):
issue it to the other side as a named expectation (the
folder renamed to its function, or the publications'
placement confirmed as intended), priced at no act of
this side's beyond the issuing.

Naming going forward: the standing uppercase-dated form
is kept, with the class prefixes the set already uses
made a stated table (GEMINI-CRITIC- for passes and
candidate gradings, VERDICT-INDEX- and PLANS-INDEX- for
the indexes, REGISTER names for the living copies,
ROUND-/THEME-/REBASE- for the record classes), so a
folder listing sorts into its classes without an index
open. No standing file is renamed.

## 5. Part 3 — Everything else scattered

- **The living registers.** Divergence and gap registers
  keep their standing form (living copies in both
  folders, Corpus, and the records branch) and gain the
  pruning lifecycle of section 6. No other change.
- **The research dossiers.** Living while their line is
  open (the UX research dossier under its feed, the OOMA
  dossiers as evidence of record). When a dossier's line
  closes, its final state is published as a dated file
  and the living copy ages to Historical under section
  4's rule. The feed's dossier succession (a numbered
  successor when the form calls for it) is unchanged.
- **The release channel and checkpoint folders.** The
  checkpoint-layout redesign already designed this
  order (one checkpoint form, retention newest 3 per
  lineage with publication bases pinned, the series
  index) and it stands unadopted as a proposal beside
  Gemini's release-train plan. This plan does not
  redesign it: it names the redesign's retention leg as
  the standing design for the checkpoint folders and
  prices its execution for this side's own files only
  (the fold lineage and the channel twins, under the
  channel's standing retention-2 rule). The candidate
  folders (cp016 r2–r7, cp017 r1–r3) are the other side's
  publications; their retirement on promotion is an
  expectation this side states in the indexes (a
  candidate grading's index row names the candidate
  folder it graded), not an act this side performs.
- **The publication inventory.** It remains the record of
  record at the research home, carried to Corpus by the
  standing sync. The design makes it the audit trail
  behind the indexes: every index location field is
  checkable against it, and the execution acts below
  reconcile the indexes against it once at adoption.
  It is not itself a Drive-facing surface; the indexes
  are.

## 6. Part 4 — GitHub branch discipline

Target set: **7 standing heads on origin**, inside the
registered cap of 10 with headroom for transport
branches:

| Branch | Class | Standing |
|---|---|---|
| main | the checkpoint line | carries checkpoint trees whole; carries no records, by the constraint the verdict-index act recorded |
| register-snapshots/eaf-7011 | snapshot namespace | standing, untouched |
| register-snapshots/motor-t-3521-3531 | snapshot namespace | standing, untouched |
| correction-plan-2026-12-20 | plan branch | standing under the owner's plans-on-branches ruling |
| making-plan-2026-12-20 | plan branch | standing, same ruling |
| layout-proposal-2026-12-20 | plan branch | standing, same ruling |
| gap-register-2026-12-20 | the records branch | standing; becomes the single records home (below) |

Where records live: the records branch already carries
the gap register and the verdict index at docs/. The
design makes it the one records home: the divergence
register's repo copy and the plans index land there in
the same form, so a reader who finds any one record on
the repo finds all of them in one place, one branch
away from the default view, named from the indexes'
Drive faces (each index's repo location is stated on
its face, which is the visibility the repo's form
allows without disturbing main's tree).

Retirements, preservation first in every case (a
full-refs bundle in rebase-archive, bundle-verified with
a clone proof, before any deletion, the branch-cap
act's form):

- The three per-pass critic branches
  (gemini-critic-5/6/7-2026-12-21) retire. Their content
  stands in Drive (both folders, byte-identical) and
  their verdicts land on the records branch in the same
  act, so nothing a reader could reach is lost; the
  per-pass branch form itself is the defect being cured
  (one branch per pass is how the count reached the cap).
  Going forward, no act creates a per-item branch: the
  records branch is the destination, stated in §5A's
  standing form by the execution act.
- The rebase worktree's local main (one trim auto-commit
  ahead of origin) is preserved in the same bundle and
  reset to origin; the stray local branch named `origin`
  is deleted (it is a local ref, no preservation needed
  beyond the bundle, which carries it).
- The retired repo's checkout already carries main only;
  no act.

Filesystem, named so it is not mistaken for branch
scatter: the research home's deployment and lane
worktree directories (cp009–cp016 deploy workspaces,
lane worktrees, vercel-stage) retire at the next
checkpoint's landing except the standing deployment
workspace, under the coordinator's existing practice;
this is a priced item in section 7, not a branch act.

## 7. Part 5 — The register pruning lifecycle

Scope: the divergence register and the canonical gap
register, and every register the census found carrying
the same growth: the verdict index (superseded verdicts
accumulate; its pruning form is the state system of
section 3 plus the residue rule below), and, at the
research home only, the origination ledger (internal,
unpublished; the same rule applied at home by the same
act, its archive home-only). The home-defect register
is the whole-register case: its line closed with its
fold, so it archives whole when the coordinator next
lands a fold, under the same form.

### 7.1 The eligibility test

A closed row is archive-eligible when **both** hold:

- **Consumed.** A later standing record has graded or
  built over the ground the row closed: a subsequent
  pass records the row's subject as standing evidence, a
  fold or a promoted checkpoint landed with the closure
  in force, or a newer row supersedes it. The consuming
  record is named on the row's archive entry.
- **Uncited.** No open or implemented-unverified row
  cites the row as its evidence, ground, or cure basis.
  The test is mechanical over the register's own text
  (the row's ID searched in the standing rows), run by
  the pruning act, its result recorded per batch.

Age is not a trigger and a date is not the test: a
closed row nothing later has consumed stays in the main
register however old it is, because the main register is
the working face and an unconsumed closure is still
working state. Alternatives priced: **(i)** age-based
pruning (closed longer than a fixed span) — rejected,
it severs citations the register's own rows still make
and prices time as evidence; **(ii)** a count cap (keep
the newest K closed rows) — rejected, the same defect
with a number instead of a date; **(iii)** the
consumption-and-citation test above — **picked**;
**(iv)** never prune, split the register by year —
rejected, the working face is what is being protected
and a split register is two working faces.

### 7.2 The archive's form

- One archive document per register
  (DIVERGENCE-REGISTER-ARCHIVE, GAP-REGISTER-ARCHIVE),
  in the parent register's own schema, a living copy in
  every location the parent stands (both Drive folders,
  Corpus, the records branch), linked from the parent
  register's face with its row count.
- Rows move whole and unedited, keeping their IDs. IDs
  are never reused in the main register. The archive is
  append-only; a row reversed after archiving is
  recorded as a field on its archive row and a new row
  in the main register, never by moving it back silently.
- Nothing is deleted at any point in the lifecycle. The
  archive is published and linked, not stored aside.

### 7.3 What the main register keeps, and how counts read

- All open and claimed rows whole; all
  implemented-unverified rows whole; closed rows not yet
  eligible, whole.
- For every archived row, a one-line **closed residue**
  in the main register: ID, one-line title, closure
  state, and the archive pointer. A citation to a closed
  ID resolves from the main register alone; the residue
  is a pointer, not a second copy of the row.
- The register's head states four numbers that must
  reconcile, checked by every pruning act: rows standing
  whole, closed residue lines, archive rows, and the
  all-time total, with standing-whole + archived =
  all-time and the residue count equal to the archive
  count. The archive's head states its own count and,
  per batch, the pruning act's date, the batch's row
  IDs, and the consuming record named for each. No row
  is counted twice: a row stands in exactly one of
  {main whole, archive whole with a main residue line},
  and the head arithmetic says so.

### 7.4 Cadence and owner

Pruning is a lifecycle, not an event. Its owner is the
**checkpoint watch's pass act**: every pass that closes
rows runs the eligibility test over the newly closed
rows and the standing closed set in the same act, moves
the eligible, and restates the head counts, so the
registers are pruned at the rhythm the closures arrive.
A fold landing on this side runs the same leg for its
closures. Between passes nothing accumulates untested
for longer than one checkpoint interval. The first
execution (section 8, act V3) runs the test over the
standing closed set (16 divergence rows, 18 gap items)
and establishes the archives; its result is whatever
the test returns, recorded either way.

For the verdict index, the same lifecycle in its own
terms: a superseded verdict's index entry compresses to
the residue form (one line: subject, headline, state,
locations) once a later verdict over its subject has
been answered or has itself stood through one further
promotion; the index's head counts reconcile the same
way.

## 8. Execution shape, decision list, and adoption

Acts in order, each priced in lane-equivalents, each
stating its bound. Total 5.5 plus the standing legs'
ongoing cost, which is carried inside the acts that
already run.

- **V1 — Index states and the plans index (1).**
  The verdict index gains its state field, head counts,
  and the answered-evidence column; the plans index is
  built in the same form from the standing plans and
  published beside it; §5A and §6A gain the
  state-maintenance and plans-index obligations. Touches:
  the two indexes, the two loop plans, CORPUS_SET. Must
  not break: any standing location field (the indexes
  reconcile against the publication inventory in this
  act, once).
- **V2 — Drive aging, first execution (1.5).**
  This side's superseded and aged publications in the
  two current folders move to Historical Docs & Specs
  under section 4's rule, indexes updated in the same
  act; the archive areas are indexed in place (no file
  in Historical or trash moves). Touches: this side's
  own dated publications in the two current folders
  only. Must not break: any file ID, name, or content;
  any Gemini file, anywhere.
- **V3 — Register pruning, first execution and the
  standing leg (1).** The two archive documents are
  established in all standing locations; the eligibility
  test runs over the standing closed set; the watch body
  gains the pruning leg and the response-detection leg
  (section 3.1) in the same amendment, so both lifecycles
  run from the next pass. Touches: the two registers,
  the two archives, the watch body. Must not break: any
  row's ID, text, or citation.
- **V4 — Branch consolidation (1).** Preservation bundle
  first; the records branch takes the divergence
  register and the plans index; the three per-pass
  critic branches retire; local main reconciles to
  origin and the stray local `origin` branch is deleted;
  §5A's standing form gains the no-per-item-branch rule.
  Origin stands at 7 heads after. Touches: origin
  branches named here only. Must not break: main, the
  snapshot namespaces, the three plan branches.
- **V5 — Sync and loop amendments (0.5).** CORPUS_SET
  gains the plans index and the two archives; the
  interval loop's reporting gains the aging and pruning
  line (states by count, from the indexes' heads), so
  drift between the design and the standing set is
  reported on the standing cadence. Touches:
  drive_sync.py's set, the interval cron body.
- **V6 — Release-folder retention, this side's files
  (0.5).** The fold lineage and channel twins are
  brought under the checkpoint-layout redesign's
  retention design and the channel's standing rule; the
  series index is restated to match. Touches: this
  side's fold and channel files only. Must not break:
  any Gemini checkpoint or candidate folder.

Decision list, for the owner's adoption:

- **D1.** Verdict state carried in the index, files never
  moved for state (3.2b) — over folders-per-state (3.2a).
- **D2.** Historical Docs & Specs adopted as the archive
  home for this side's aged publications — over minting
  a new archive folder.
- **D3.** The folder named trash issued to the other side
  as a named expectation (rename to function, or confirm
  the placement) — over leaving it unnamed, and over any
  unilateral act, which the constraint forbids.
- **D4.** The records branch keeps its standing name
  (gap-register-2026-12-20) as the single records home —
  over a rename that would strand its standing
  references.
- **D5.** Register pruning on the consumption-and-
  citation test (7.1iii) — over age, count-cap, and
  split alternatives.
- **D6.** Candidate-folder retirement on promotion
  carried as an index expectation on the other side —
  over any act of this side's on the other side's
  folders.

Adoption step: an owner ruling adopting this plan (with
any decision varied on its face), after which V1–V6
execute in order under the coordinator seat, each
landing with its publication in the same movement under
the standing rule. Until adoption, nothing in sections
3–7 executes; the verdict index stands as the 35th act
left it.

What this plan does not settle: the verdicts' content or
any pass's grading; the registers' schemas (the archives
inherit them unchanged); the checkpoint form itself
(the redesign's proposal stands as it stood); the other
side's organization of its own documents beyond the two
named expectations (D3, D6); and the code-edit pause,
which no act here touches.
