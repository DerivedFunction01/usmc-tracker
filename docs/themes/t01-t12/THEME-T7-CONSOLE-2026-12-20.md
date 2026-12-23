# T7 Console

Seeded theme. Reference product: the Steam Power v2
employee shell (steampowernj repo, `packages/employee-ui`),
an operator console for a working crew in a service
business. The reference is named for its behavior, extracted
in `../steam-emp-shell-patterns.md` (patterns P1 to P14);
the shell is not an inventory or supply product, and no
domain content transfers, only behavior.

## The five commitments

**1. Organizing interaction model.** The console: a
role-scoped shell that stands around every surface for the
whole session, organized around the operator's work rather
than the register's taxonomy. A session opens onto the
shell's home projection: the destination model with its
served values and badges, stating what needs work before
the operator chooses anything. Surfaces are destinations
inside the shell; the shell, not any one surface, is the
product's home.

**2. Navigation behavior.** One grouped destination model
(Work, Mine, Records, Manage, App, composed for the
tracker's personas) rendered in two forms, a rail and an
index, from the same model, so the forms cannot drift.
Navigation chrome: rows carry served values (counts,
states) and attention badges that render only when
positive; an unserved value leaves its row bare. Movement
is group to destination to singular and back; the singular
record is segmented and deep links land inside a segment;
every destination is at most two acts from the home
projection (group, then destination), and Identify is a
standing shell destination, one act from anywhere (the
Identify trigger). A destination with no served surface
behind it earns no row.

**3. Density and rhythm.** Working surfaces render 25 to
50 records per served page at desktop working size (the
reference console's served pager sizes: 25, 50, 100
desktop; 10 phone), rows carrying their state as served
values, not cards. The price is set by the work loop: the
supervisor's scan reads a work center's state in one page,
and a page smaller than a container's contents forces
paging inside a single act of work. Rhythm is continuous
supervision: the shell's state re-serves after every act,
and the operator's next act is chosen from the refreshed
state, not from a queue the surface advances for them.

**4. Feedback and state behavior.** Editing is staged in a
sheet over the surface (pattern P5): values stage in the
sheet, dismissal discards the staging, only the sheet's
save act commits, and the surface beneath never lengthens,
blanks, or loses its scroll and selection state (P6, P9).
A consequential change composes as a staged set with a
served preview of its net effect; a base that moved under
the staging (a newer pack imported) blocks the commit with
the divergence named (P11). Uncomputed state fails soft:
a count the backend cannot serve leaves its row bare and
its badge absent, never a zero (P3). In-progress act work
is journaled per population, and the shell states unsaved
work as a standing fact (P12).

**5. The work loop optimized.** The Work Center
Supervisor's shift loop, first: arrive, read the shell
state (badges and served values name what needs work),
move by group to the named destination, open the record,
stage the edit or decision in its sheet, commit, watch the
shell state re-serve, take the next item the refreshed
state names. Claimed metrics: the destination the state
names is reached in at most 2 acts from a cold open; zero
acts leave the surface to edit (every edit completes in a
sheet over its list); a dismissed sheet leaves the record
bit-identical.

## Sessions advance model (manifest field)

Sessions (count, receipt) live as Work destinations in the
shell. A session advances line by line inside its own
surface; the shell carries its standing state (open, lines
remaining, journaled) as a served value on the destination
row, and closing a session is a staged set under
commitment 4, previewed before it commits.

## What it deliberately makes worse

Cold-open orientation for the occasional user. Role-scoped
groups hide what a role does not own, and the console
rewards the operator who lives in it; a first-time or
monthly user pays a learning cost the running app's flat
tab bar does not charge. Second, the plate and place doors
become destinations inside the shell rather than homes, so
plate-first work pays one more act than a plate-led
surface charges. Both sacrifices are the theme's price for
a shell that states the work before the operator asks.

## Build scope for one iteration

The full app surface under this theme, both populations,
the pack round trip standing, per the loop plan's scope
rule: the theme scopes the behavior, not the surface. The
shell and its destination model are the lane's own build
(master plan Gate 2: a lane never imports the running app's
chrome). The ports layer is the build surface; no view
reaches the store directly.

## Priced checks (critic-verifiable)

1. One destination model, two forms: the rail and the
   index render the same groups, destinations, and order;
   any drift between forms convicts.
2. Served values on rows: every nav row carries its served
   value or stands bare; a rendered zero for an uncomputed
   count is a floor breach (S7), and a badge rendered at
   zero convicts P4.
3. Staged-edit discipline: open an editor on a register
   record and on a count line, dismiss both, and the
   records stand unchanged; save from the sheet and the
   list re-serves in place with scroll and selection kept.
4. Stale-base block: stage a change set, import a newer
   records pack, attempt the commit; the commit is blocked
   and the divergence is named on the surface.
5. Role scoping: the Section Chief's console carries no
   entry control on any surface (role truth, floor).
6. Density: register and board surfaces render at least 25
   records per served page at desktop working size on the
   EAF population, rows opening their singular on the row
   itself (P13).
7. Home projection: from a cold open, the destination a
   named badge counts (open holds) is reached in at most
   2 acts, counted on the rendered build.
8. Population switch: switching populations drops the held
   population before the new one serves; no EAF record
   renders under a Motor Transport heading at any point
   (P9).

## Admission test, run at filing

Axes: organizing interaction model, navigation behavior,
feedback and state behavior, the work loop optimized.
Admission requires difference on at least two axes against
the running app and every admitted theme.

- **Against the running app** (the explainer build): model
  differs (role-scoped console organized around the
  operator's work, against a tab bar over interchangeable
  panels); navigation differs (one grouped destination
  model with served values and badges, against flat tabs);
  feedback differs (staged sheets, staged sets, fail-soft
  served values, against in-memory read-only display).
  Three axes. Pass.
- **Against T1 Dispatch Desk** (the nearest theme; its
  reference behavior already cites the Steam assignment
  board as an in-house specimen): model differs (the shell
  and its destination model are the organizing object,
  against the work queue as the surface); navigation
  differs (grouped destination movement chosen from
  re-served state, against queue-advance where the surface
  hands the operator the next unit); work loop differs
  (the supervisor's cross-surface shift loop, against the
  Maintenance Control and Section Chief decision loop).
  Feedback is adjacent (both record decisions with author
  and immediate consequence) and is not counted. Three
  axes. Pass. The overlap is recorded, not hidden: if the
  critic later convicts T1 and T7 under S10 against each
  other, the conviction amends both records under the
  loop's standing rule.
- **Against T2 Crib Terminal:** model differs (console
  shell, against the counter and its walk); navigation
  differs (grouped destinations, against location-order
  walk); work loop differs (supervisor's shift loop,
  against the Custodian's transaction loop). Pass.
- **Against T3 Ledger:** model differs (console, against
  the entry stream); navigation differs (destination
  groups, against chronological drill); feedback differs
  (staged sheets and sets, against append-only entry
  correction). Pass.
- **Against T4 Field Card** (staged): model differs
  (shell-first, against singular-first); navigation differs
  (destination model, against card-advance); density is
  opposed (25 to 50 per page, against one subject whole).
  Pass.
- **Against T5 Shadow Board:** model differs (console,
  against the container slot grid); navigation differs
  (groups and destinations, against container to
  container); work loop differs (shift supervision,
  against completeness work). Pass.
- **Against T6 Grammar Refusenik** (staged): model differs
  (the console is a home with doors, against no home and a
  query surface); navigation differs (destination model,
  against formulation and refinement). Pass.

The G-prefixed candidates from the parallel plan are
unadmitted candidates, not admitted themes; the test runs
against the admitted set, and T7 takes its own admission
verdict at Phase 1 staging beside theirs.

**Verdict: admitted** to the catalog as a staged seed. It
does not enter round 1's lane set (T1, T2, T3, T5 stand as
staged); it stands in the staging pool with T4 and T6.

## Finalist standing and FB-T7 pricing (recorded at G6, round 6)

Finalist standing: **standing, under clauses (a) and
(b)**, as recorded at F5. Clause (b): C5 nominated the
theme for finalist standing in the round 5 verdicts and
F5 accepted the nomination in the fold record, on the
grounds stated there (two conviction-free builds, the
second discharging the first build's entire unbuilt
set). Clause (a): completed on the same fold, F5 taking
keeps K5.2a to K5.2d, so the theme carries folded keeps
in two rounds (round 4, K4.6a to K4.6c; round 5, K5.2a
to K5.2d). G5 priced no T7 build because no standing
stood at its pricing.

FB-T7, the theme's finalist full build, is priced at
G6 as a separate commission, staged from round 7, with
its scope of record in the catalog
(`catalog.md`, "Finalist full-build commission (priced
at G6, round 6)"). Scope summary, as L5.2 and L6.6
leave the theme's surface set: the shell and the
destination model in two forms (rail and index from
one model); the Identify destination and the session
destinations, each standing only with its surface
behind it; the persona scopes (Supervisor, Custodian,
Section Chief entry-free); check 5's journaled form in
full, at full-population coverage, carried to the
session destinations' close sets; and the receipt
destination question in the form L6.6 prices it
(receipt sessions as a destination in their fail-soft
form, on P14's ground, or the refusal and its ground
stated on the build record with no receipt row in the
model). Verification form: heavyweight, on the build
itself (the full gate suite, the trace-form SaaS
work-loop tests on the complete surfaces for every
weighted persona, and the pack round trip), graded as
a full build. Price, in the G5 price form, unbundled:
one full-build executor run, one heavyweight
verification run, one full-weight critic grading, in
sequence; the commission's own executor is separate
from round 7's lanes, critic, and fold, and the
commission runs in parallel with that round's other
work. Decide as stated remains SF2's programme wall on
the build, scored in its two forms. Round 6's L6.6
lane is the theme's lightweight line in that round and
is separate from this commission.

## Lineage

Seeded by owner decision (2026-12-19): the Steam Power v2
employee shell added as one seed's named reference, pattern
sheet plus the seed built on it. Behavior extraction:
`../steam-emp-shell-patterns.md`. Not originated (no
false-negative evidence is claimed for it) and not revived;
it is a seed whose reference product the programme's owner
operates firsthand in another domain.
