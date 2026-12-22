# Code Quality Audit, 2026-12-22

The tracker against Steam v2 and the other unified-kit users,
measured like for like on every tree. The tracker stands ahead
of the set on duplication, type discipline, dependency weight,
and cap compliance on its promoted tree; level on dead code and
markers; behind on one dimension by a wide margin: it carries
no unit-test suite over its application logic, where every
comparable app in the set carries one at 53 to 71 percent of
source size. Two findings are filed in the gap register
(RP-238, RP-239); the rest stand as named candidates in
section 10.

## 1. Subjects and trees

Every measure is computed over the tracked tree at the named
tip, exported whole, the same population on every tree. Where
a measure comes from the candidate tree it says so; the two
tracker trees are never blended.

| Tree | Tip | Role |
|---|---|---|
| usmc-tracker, promoted | origin main 969a7b1 (checkpoint-023, v3.15.0) | the standing code |
| usmc-tracker, OH-01 W2 merge candidate | candidate tree as published 2026-12-22 (oh01-w2-watch) | read alongside, named per measure |
| steampowernj | main 7dfc7714 | Steam v2, the standing quality precedent |
| steampower-v1-only | main 39d9044 | Steam v1 line on the same kit |
| usmc-pay-monitor-v2 | main fa23042d | kit user, Python |
| edgar-sec | main 36dd7c79 | kit user, Python |
| job-search | main 0c75c40 | kit user, Python, starter-carried shape |
| tax-receipts | main a304b40 | kit user, Python, starter-carried shape |
| supreme-octo-robot | local clone main 276afcca (2026-12-19) | the workhorse; the spec seat reported a sync landing bf6dab32 on 2026-12-22 that this clone's main does not carry, so its measures read the older tip and are marked where that matters |

## 2. Instruments

One instrument per dimension, run identically on every tree;
each measure names its instrument where it stands. A measure
that could not be run is recorded as unmeasured with the
reason, never estimated.

- Population: files with the spec scanner's code suffixes
  (.py .js .mjs .ts .tsx .css .sh), skipping the scanner's
  skip dirs plus build-output dirs (dist, dist-hosted, build,
  out) and minified assets, over the exported tracked tree.
- File size: line counts over that population; the cap and
  creep band are the spec's own (800 lines, band 700 to 800,
  backend/foundation/scanners/structure/length.py in the
  starter).
- Duplication: 8-line normalized windows (whitespace-stripped,
  blank lines dropped) over non-test code; a window is
  duplicated when its hash occurs at two or more distinct
  positions; the share is the covered lines over all
  normalized non-test lines. Exact-duplicate files by SHA-256
  over files above 200 bytes.
- Dead code: orphan census; a non-test, non-entry module
  whose file stem is mentioned in no other file is an orphan
  candidate. Entry points, CLI scripts, config files, and
  .d.ts declarations are named as their own class in the
  results, since the instrument cannot see invocation by
  command line or by convention. TODO, FIXME, and HACK counts
  by word match.
- Tests: test population by the census's test form (test_
  prefix, _test and .test and .spec suffixes, tests and test
  dirs); pass state from live runs where the audit could run
  them and from the standing records where it could not, each
  labelled.
- Type and lint: tsconfig strict flags; counts of any, of
  @ts-ignore class suppressions, and of lint-disable comments
  per tree; live tsc and eslint runs where the tree's
  toolchain stood in the audit's means; ruff under each Python
  tree's own config.
- Structure: directory census, exported-symbol name census
  (one name, one home), primitive-component census (Button,
  Modal, Dialog, Input, Select, Tabs, Tooltip, Card defined
  per tree and where), kit-import census.
- Dependencies: package.json dependency and devDependency
  counts per manifest; pyproject dependency counts.
- Battery: each repo's own gate (check.py, the node gate set,
  the unified scanner battery) as it stands per repo, run
  in-export where the audit's means allowed.

## 3. File-size discipline

Cap 800, creep band 700 to 800. The promoted tracker tree
carries no file over the cap and five in the band. Steam v2
carries none over the cap (its largest stands at exactly 800)
and 27 in the band. The candidate tree breaks the cap once,
with the audit's largest single file in any tree.

| Tree | Code files | LOC | Median | p90 | Over 800 | Band 700-800 | Over 400 |
|---|---|---|---|---|---|---|---|
| tracker, promoted | 237 | 46,867 | 140 | 436 | 0 | 5 | 32 |
| tracker, W2 candidate | 250 | 50,328 | 140 | 436 | 1 | 5 | 37 |
| steampowernj | 1,819 | 312,828 | 108 | 430 | 0 | 27 | 201 |
| steampower-v1-only | 1,372 | 212,428 | 90 | 390 | 0 | 10 | 129 |
| usmc-pay-monitor-v2 | 927 | 198,179 | 168 | 505 | 0 | 0 | 161 |
| edgar-sec | 3,418 | 521,195 | 94 | 401 | 0 | 52 | 343 |
| job-search | 63 | 8,552 | 90 | 328 | 0 | 1 | 2 |
| tax-receipts | 84 | 10,096 | 83 | 308 | 0 | 1 | 2 |
| supreme-octo-robot | 1,279 | 305,208 | 186 | 539 | 0 | 45 | 228 |

Largest files, tracker promoted: src/ui/media/MediaViewer.tsx
(768), src/themes/g-c4-unified/ops/SpatialModelsPanel.tsx
(760), src/themes/g-c4-unified/styles/gc4-17-cp019-media.css
(746), scripts/gates/scanner/scanner_extensions.py (726),
src/themes/g-c4-unified/ops/AssetModelViewer.tsx (725), then
UnifiedApp.tsx at 680. The band is one surface deep: media
and spatial, plus the gate scanner's extensions file. Steam
v2's largest: packages/services/src/booking/booking-service.ts
(800), packages/data/src/fake/fake-repositories.ts (794),
packages/ui/src/styles/employee/shell.css (790).

The candidate's over-cap file is scripts/gates/scanner/
eaf_blocking_gate_scanner.py at 1,328 lines, the blocking
scanner whose in-tree presence cures DV-041's battery leg at
candidate grade (gemini-critic-oh01-w2-merge.md, finding 3):
the instrument that enforces the battery itself breaches the
file-length cap the battery carries. Filed as RP-239.

Standing: the promoted tracker is level with the set on cap
compliance (no tree in the set carries an over-cap file) and
ahead on band exposure in absolute count, behind
usmc-pay-monitor-v2 alone, which carries none. Its band share
(5 of 237 files, 2.1 percent) sits near Steam v2's (27 of
1,819, 1.5 percent) and well under edgar-sec's count. The
candidate tree stands behind the whole set on this dimension
until the scanner is decomposed.

## 4. Duplication

Duplicated-window share of non-test code, lowest first:
tracker promoted 3.3 percent, tracker candidate 3.4,
tax-receipts 3.7, job-search 4.3, usmc-pay-monitor-v2 4.4,
supreme-octo-robot 4.6, edgar-sec 5.4, steampowernj 5.8,
steampower-v1-only 6.2. The tracker is the least duplicated
tree in the set.

Exact-duplicate files: the tracker carries none in either
tree. supreme-octo-robot carries five groups, all kit theme
files copied across its three app frontends (fonts.css,
index.css, olive.css, teal.css standing in kit/ and in two
app trees) plus one gate script in two copies.
usmc-pay-monitor-v2 carries one group, a conftest standing
in five test dirs.

One-home census (exported symbol names): the tracker's src
and server carry no duplicated exported name. Steam v2
carries a handful of doubles across its packages
(formatCents twice among them) and, inside packages/ui,
defines Button twice (controls/actions/Button.tsx and
primitives/controls/button.tsx) and Card twice
(layout/Card.tsx and primitives/display/card.tsx).

Standing: tracker ahead of the set, Steam v2 included, on
every duplication instrument run.

## 5. Dead and unreachable code

Orphan candidates per non-test module population, with the
entry-point class separated: in every tree the orphan list
resolves to CLI entry scripts, gate runners, config files,
and .d.ts declarations, the class the instrument cannot see
invoked. No tree's list carries an application module.

| Tree | Orphan candidates | Modules | Application modules among them |
|---|---|---|---|
| tracker, promoted | 12 | 198 | 0 |
| tracker, W2 candidate | 17 | 210 | 0 |
| steampowernj | 11 | 1,156 | 0 |
| steampower-v1-only | 11 | 927 | 0 |
| usmc-pay-monitor-v2 | 8 | 506 | 0 |
| edgar-sec | 4 | 1,524 | 0 |
| job-search | 0 | 49 | 0 |
| tax-receipts | 1 | 65 | 0 |
| supreme-octo-robot | 22 | 650 | 0 |

The tracker's twelve are five gate and release scripts,
four declaration files, and three tools entries, each invoked
by an npm script or a gate command. The candidate's five
additional candidates ride its own added gate scripts, same
class. Markers: TODO stands at 0 in both tracker trees, 1 in
each Steam tree and in edgar-sec, job-search, and
tax-receipts, 4 in supreme-octo-robot; FIXME at 0 in every
tree.

Standing: level with the set; no dead application code found
on any tree by this instrument, the tracker included.

## 6. Test standing

The dimension where the tracker stands apart, in the wrong
direction. Test code as a share of source code, by the
census's test form:

| Tree | Test LOC | Source LOC | Test share |
|---|---|---|---|
| tracker, either tree | 413 | 46,454 | 1 percent |
| steampowernj | 116,474 | 196,354 | 59 percent |
| steampower-v1-only | 73,493 | 138,935 | 53 percent |
| usmc-pay-monitor-v2 | 82,404 | 115,775 | 71 percent |
| edgar-sec | 210,145 | 311,050 | 68 percent |
| supreme-octo-robot | 121,784 | 183,424 | 66 percent |
| job-search | 49 | 8,503 | 1 percent |
| tax-receipts | 169 | 9,927 | 2 percent |

The two small Python repos share the tracker's shape for a
different reason: their trees are mostly the synced starter
backend and skills, and their own test surface is one file
each. Every application-scale tree in the set carries a unit
suite at 53 to 71 percent. The tracker, at application scale,
carries 413 lines of test-form code: three node test scripts
(tools/test-workstate.mjs, tools/test-db-inline.mjs,
tools/roundtrip.mjs) and the gate specs. Its verification is
gate-form instead: the unified scanner battery, the loaded
Playwright gate, and the roundtrip and workstate scripts.
Its 46 files of src/core domain logic and its server carry
no unit tests in any form the census or a directory read
finds.

Pass state, as measured by this audit:

- Tracker, promoted tree, run live in a scratch copy with the
  clone's installed modules: tsc --noEmit clean, eslint
  clean, build (offline-file target) clean, and the
  workstate, db-inline, and roundtrip scripts each exit 0
  (roundtrip after the build it reads). Standing records add
  the unified battery at 5 of 5 and the loaded gate at 31 of
  31 over the promoted tree (gemini-critic-14.md, finding 7).
- Steam v2: unmeasured live. The clone carries no installed
  modules and no install was attempted; its suite shape is
  vitest over the monorepo plus Playwright e2e, under its
  check gate (section 9).
- usmc-pay-monitor-v2: its check.py run in-export exits 0
  (ruff legs, scanners 29 of 29 clean); its change-aware test
  leg selected no targeted tests on the export's single
  commit, so its full suite stands unmeasured by this audit.
  A direct pytest run against the export stopped at 25
  collection errors, an artifact of running outside the
  repo's own harness paths, recorded as an instrument
  failure, not a repo result.
- edgar-sec: its check.py run in-export exits 0 (ruff format
  and lint legs, 34 of 34 policy checks clean, folder-density
  notices only); the change-aware leg found no affected
  tests, so the full suite stands unmeasured by this audit.
- job-search and tax-receipts: check.py in-export runs the
  scanner legs at 29 of 29 clean, then its pytest leg exits 1
  with no test output captured, the export's harness form
  differing from the repos' own environment (their venvs
  carry neither pytest nor ruff; the legs were run under the
  starter's venv). Their pass state stands unmeasured by this
  audit, recorded as an instrument limit, not a red against
  either repo.
- supreme-octo-robot: unmeasured. Its real working tree
  carries heavy uncommitted state and the clone's main
  predates the day's sync landing; no gate run was attempted.

Determinism and offline form: the starter-form suites are
offline and fixture-fixed by their gate's construction. The
tracker's gates are likewise offline fixture drives; its
loaded gate needs a browser, which is a heavier instrument
than a unit run and the only drive that reaches its data
surfaces. Nothing in either form reaches a live service.

Standing: behind the set, by the widest margin in this
audit. The gate form verifies the built face and the tree's
form; it does not give the per-function regression net the
peers' suites give their domain logic, and a defect inside
src/core that no gate exercises stands invisible to every
instrument the tree carries. Filed as RP-238.

## 7. Type and lint discipline

Tracker: tsconfig strict true over src, build.mjs, and
tools; the audit's live runs read tsc --noEmit clean and
eslint clean over the promoted tree. Suppression census over
both tracker trees: any at 0.0 per KLOC of TypeScript, zero
@ts-ignore class suppressions, zero eslint-disable comments.

Steam v2: biome check is its lint and format instrument;
any at 0.07 per KLOC (20 instances over 284,193 lines of
TypeScript), 3 @ts-ignore class suppressions, and 169
biome-ignore or eslint-disable comments. steampower-v1-only
reads the same shape smaller (0.09 per KLOC, 1, 103).

Python trees: usmc-pay-monitor-v2 carries a ruff config in
pyproject (a defect-focused set, widened only in that file);
job-search and tax-receipts carry the starter's ruff config
by sync. Whole-tree ruff under each tree's own config:
edgar-sec 0 violations; usmc-pay-monitor-v2 345, of which
329 stand in its .agents tree and 16 in its own code;
job-search 327 and tax-receipts 327, the counts standing
almost entirely in the synced starter content both trees
carry, which their gates scope differently; supreme-octo-
robot 3,447 under default rules, carrying no ruff config in
tree, a number that measures the missing config more than
the code and is not compared further. Return-annotation
share of function definitions: edgar-sec 72.0 percent,
usmc-pay-monitor-v2 84.0, job-search 62.8, tax-receipts 60.9,
supreme-octo-robot 18.9. The tracker's Python population is
its vendored scanner bundle and its generators; its 92.0
percent is the starter's code, not its own, and is not
credited to it.

Standing: the tracker ahead of Steam v2 on every TypeScript
suppression instrument, its own Python too small a population
to grade.

## 8. Component and module structure

Tracker shape: one app. src carries adapters (13 files),
core (46), themes (59, the single g-c4-unified theme),
ui (26), and views (6), with server/src at 6 files behind
the API seam. Its kit is in-tree at src/ui (primitives,
layout, overlays, media) and is disciplined in the form the
kit rules ask: exactly one definition each of Button, Input,
Select, Tooltip, Modal, and Card stands in the tree, all of
them inside src/ui, and no primitive is re-rolled anywhere
in the theme tree (primitive census over .tsx: 6 definitions,
all kit-homed). A bespoke gate (scripts/verify-ui-kit.mjs)
enforces its kit contract. What it does not do is consume
the starter's ui-kit: kit-path imports stand at 0 and only
4 files reference the --ui- token form. Its kit is a local
dialect, G-C4, where the set's other frontends consume a
shared package.

Steam v2 shape: a pnpm monorepo. packages/domain,
packages/services (344 TypeScript files), packages/data,
packages/ui (140), packages/employee-ui (243), packages/
catalog, packages/time, packages/types, packages/assets,
packages/config, and one app. 180 files import the UI
package. Its layering is gate-enforced (section 9). Its one
structural blemish on this census is the doubled Button and
Card inside packages/ui (section 4).

The Python kit users consume the starter's backend by sync:
the scanner set and foundation stand in their own trees as
their code, kept current by the sync registry. The tracker
carries the same scanner set as a vendored bundle
(scripts/gates/sds_bundle, 43 files, 5,448 lines, 11.6
percent of its code LOC). On the promoted tree the bundle is
byte-identical to the starter's current scanner backend
(diff over backend/foundation/scanners and the two harness
modules: no differing file), so no drift stands measured;
the bundle is hand-carried per checkpoint rather than
sync-registered, which is a standing drift risk with no
present instance. Named as a candidate in section 10.

One-behavior-per-file, read through the size census: the
tracker's median file (140 lines) runs larger than Steam
v2's (108) and edgar-sec's (94), smaller than
usmc-pay-monitor-v2's (168) and supreme-octo-robot's (186);
its p90 (436) sits with Steam v2's (430). Its app shell,
UnifiedApp.tsx at 680 lines, is its composition root and
stands one band below the creep band; it is the file to
watch on this dimension.

Standing: level with the set on structure discipline, with
two named divergences: a local kit dialect where the set
consumes shared forms, and a hand-carried scanner bundle
where the set consumes by sync. Neither stands as a defect
on present evidence; both are recorded so a later pass can
grade them on evidence rather than impression.

## 9. Dependency weight and the standing battery

Dependencies: the tracker carries one manifest, 6 runtime
dependencies (fflate, lucide-react, pg, react, react-dom,
sql.js) and 11 devDependencies. It is the lightest runtime
set among the set's applications. Steam v2 carries 12
manifests; its web app alone declares 21 runtime
dependencies, its packages 2 to 13 each. The candidate tree
declares the same manifest as the promoted tree, plus a
build-output server/dist/package.json standing in its tree
where the promoted tree carries none. Python manifests:
usmc-pay-monitor-v2 3 runtime dependencies, edgar-sec 13,
job-search 2, tax-receipts 1. supreme-octo-robot's three
frontends declare 3 to 4 runtime dependencies each, its
artifact 11.

Battery, per repo, as it stands:

- Tracker, promoted: the unified battery at 5 of 5 over the
  promoted tree (manifest-version static, line cap, sds
  scanners 30 of 30, typographic, and the loaded gate at 31
  of 31), from this side's run recorded in
  gemini-critic-14.md. The battery leg the programme has
  asked to add, the blocking scanner, stands in no promoted
  tree; DV-041's battery leg stands open in the divergence
  register on exactly that ground. The battery the tree
  carries is green; the battery the programme wants is not
  yet in it.
- Tracker, W2 candidate: the blocking scanner stands in-tree
  and this side's re-run reproduces its report figure for
  figure (4 of 7 legs PASS, 1,233 blocking errors); this
  side's unified battery over the candidate stands at 1 of 5
  (sds leg 24 of 30).
- Steam v2: a node gate set of 17 bespoke scans (file-length,
  adapter-mirror, port-boundary, primitive-components,
  dead-classes, table-classes, platform-branching,
  directory-density, and nine more) plus vitest and biome
  under tools/gate/check.mjs. Broader in bespoke count than
  the tracker's battery; not run by this audit (section 6).
- Python kit users: check.py (ruff format, ruff lint, the
  policy scanner set, change-aware pytest). Scanner legs
  measured in-export: 29 of 29 clean (usmc-pay-monitor-v2,
  job-search, tax-receipts), 34 of 34 clean (edgar-sec).

Standing: the tracker's battery is narrower than Steam v2's
bespoke set and green on what it carries; its open battery
item is already on the divergence register as DV-041 and is
not refiled here.

## 10. Findings filed and candidates

Filed in the gap register, section 9, in this act:

- RP-238: no unit-test suite over the tracker's application
  logic (section 6, the comparative evidence on its face).
  Price 2.
- RP-239: the W2 candidate's blocking scanner stands at
  1,328 lines against the 800-line cap (section 3).
  Price 0.5.

Candidates, named and not filed, each short of the filing
bar on present evidence:

- The creep-band concentration in the media and spatial
  surface (five files, section 3): the band is a notice
  class by the spec's own design, and the set's larger trees
  carry more; a filing waits on a band file growing.
- The vendored scanner bundle's hand-carried form
  (section 8): byte-identical to the starter today; the
  filing waits on a measured drift, or on the sync registry
  taking the bundle up.
- UnifiedApp.tsx at 680 lines (section 8): under the band,
  named so its growth is a measured event, not a surprise.
- The candidate tree's standing server/dist/package.json
  (section 9): a build-output manifest inside a published
  candidate tree, where the promoted tree carries none; a
  publication-hygiene note for the candidate line, not a
  code finding.

## 11. The tracker against Steam v2, in one place

Ahead: duplication (3.3 against 5.8 percent), TypeScript
suppressions (zero against 20 any, 3 ts-ignore class, 169
lint-disable class), dependency weight (6 runtime against a
12-manifest monorepo whose app alone declares 21), band
count (5 against 27). Level: cap compliance (neither tree
over), dead code (no application-module orphans on either),
markers (0 against 1 TODO). Behind: test form (1 percent
against 59 percent, the audit's one wide margin), battery
breadth (5 unified legs against 17 bespoke scans plus a
unit suite), and file granularity at the median (140 against
108 lines). The candidate tree, read alongside, stands
behind the promoted tree on cap compliance (one file over)
and battery standing (1 of 5 against 5 of 5), and ahead of
it on nothing measured except carrying the blocking scanner
the promoted tree lacks.
