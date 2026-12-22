# Layout and Separation Audit: the Checkpoint-017 Tree

Subject: the tracker tree as it stands on origin main at
156d16d (checkpoint-017, G-C4 v3.9.0), censused from a
fresh clone taken for this act. The audit answers one
question per boundary the tree itself declares: are
models and components clearly separated, and does the
directory layout as built match the layout the tree's
own documents claim. Every verdict below rests on the
census, not on impressions: file populations counted,
imports measured, and the documents' claims read
against the tree that carries them.

## The census

582 tracked files. By area:

| Area | Files | Population |
| --- | --- | --- |
| packs/ | 317 | Data packs: 172 .svg and 135 .obj assets with manifests, two populations (eaf, motor-t) |
| src/ | 153 | The application: adapters 13, core 46, themes 57, ui 26, views 6, root files 5 |
| scripts/ | 67 | Gate and release machinery, 62 of them Python; 43 are the vendored sds_bundle scanner set |
| tools/ | 9 | Pack builder, roundtrip and workstate tests, one gate scanner |
| server/ | 8 | The Node API: 6 TypeScript sources under server/src, its tsconfig and README |
| specs/ | 4 | contract.json, invariants, acceptance gates, one augmentation |
| db/ | 3 | SQL migrations |
| docs/ | 2 | REPO-LAYOUT.md, SE-CHECKLIST-INTEGRATION.md |
| fixtures/ | 2 | Isolated synthetic fixtures |
| api/ | 1 | The Vercel serverless wrapper |

Inside src/: core carries the domain (5 files under
core/domain), the store, queries, sessions, workstate,
the data JSON (4 files, 320 KB), and the ports (19
headless hooks, the declared UI data seam). The theme
(src/themes/g-c4-unified, 57 files, 10,982 lines)
carries the app shell, the feature surfaces grouped as
io, mmp, ops, waveA, and wp, 16 stylesheets, and its
own types file. The kit (src/ui, 26 files) carries
primitives, layout, overlays, and media. Views (6
files) are the classic surfaces the shell embeds.

Type declarations by area: core 143, themes 74, ui 38,
adapters 18, server 12, views 5. Files named as type
homes: adapters/types.ts, core/waveA/types.ts,
themes/g-c4-unified/types.ts, themes io/ioTypes.ts.
There is no core model module: no src/core/types.ts
and no model directory under core/domain.

Import measurements over views, themes, and ui (216
import statements): 23 files consume core/ports; 23
import statements reach core outside the ports, into
core/domain (11), core/data JSON (4), core/utils (2),
and core/waveA/types (1), the balance being the same
files counted once per target. Components contain no
SQL and no fetch (measured zero across views, themes,
and ui); one component writes storage directly
(BiDashboard.tsx, localStorage, lines 42 and 53). The
kit is consumed by the theme through 3 re-export shim
files and by the views not at all.

## The bars, stated before the verdicts

External bars are extracted from first-party and
established sources before the tree is measured
against them; no bar below is this audit's invention.

- Hexagonal architecture (ports and adapters),
  Alistair Cockburn, 2005: the application core
  defines its ports and depends on nothing outside
  itself; adapters depend on the core, never the
  reverse; the goal is an application that can be
  driven and tested in isolation from its run-time
  devices and databases. This is the pattern the
  tree's own ADAPTER-BOUNDARY.md claims.
- Bulletproof React (alan2207/bulletproof-react,
  docs/project-structure.md,
  https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md):
  unidirectional imports (shared, then features, then
  app); shared types in one types home; most code in
  feature modules; cross-feature imports forbidden
  and the boundaries enforced through ESLint
  restricted-paths zones, stated as allowlist zones.
- Feature-Sliced Design (feature-sliced.design,
  https://feature-sliced.design/docs/reference/layers):
  layers ordered app, pages, widgets, features,
  entities, shared, under one import rule: a module
  may import only slices on layers strictly below.
  Entities are the business domain models, in their
  own layer; shared holds the UI kit and utilities
  and holds no domain knowledge.
- The programme's standing rule: the backend does
  the work and the frontend is a consumer; derivation,
  parsing, and status semantics are served ready, and
  arithmetic over served data is the sole client-side
  carve-out.
- The Steam programme, measured in the comparison
  below: layer packages with one legal home per
  concern, enforced by gate scanners over all source.

## Verdicts per boundary

### 1. Adapters against the core: acquitted in one direction, convicted in the other

The adapters stand in their own place and are clean
in their own imports: src/adapters (hosted-web and
offline-file behind adapters/types.ts) imports
nothing from core at all, measured. The dependency
runs the wrong way at one point inside the core:
src/core/waveA/waveAStateAdapter.ts line 4 imports
createAdapters and the AdapterBundle type from
../../adapters. Under the hexagonal bar the tree
claims, the core defines ports and never reaches for
the adapter layer; here a core module constructs the
adapter bundle itself. One instance, named, and
sufficient: the direction the boundary document
states is not the direction the tree's imports run.
Filed as DV-037. The adapter-selection leg of the
same boundary (the hosted config's runtime
window.location read) already stands filed as
DV-026, reopened by the eighth pass; this audit
cites it and does not re-file it.

### 2. Domain models against components: convicted

A domain directory exists (core/domain, 5 files:
two schemas, a rollup, the xlsx writer and
templates, the label map), and the server shares it
properly (verdict 5). But the domain model of the
programme's central thing, the inventory record, has
no one home. core/db.ts types a row as
Record<string, unknown>; each port then mints its own
projection of the record (AnalyticsItemRow in
useAnalytics, ShadowBoardItem in usePrintStudio,
MediaMappingRecord in useMediaMappings, the Q3 and Q4
item types inside the spatial port file), and the
theme mints its own again (IoCatalogItem and
AuditDiffItem in io/ioTypes.ts, MroQueueItem in
MroTriageCockpit.tsx, Q5FamilyRecord in
ops/zipHydrator.ts). 143 type declarations stand in
core and 74 in the theme with no model module either
side can point to as the record's definition. Under
the FSD bar the entities layer is where the model
lives; under the Bulletproof bar shared types stand
in one types home. Here a reader who wants the shape
of a record must census the ports and the theme and
reconcile the projections by hand. Filed as DV-038.

### 3. Components against data access and derivation: the seam holds in substance and is bypassed in its letter

The substance acquits: no component under views,
themes, or ui runs SQL, opens the store, or fetches;
the G1 zero-SQL rule the documents state is true of
the tree, measured at zero instances, and 23 files
consume data through the ports hooks as designed.
The letter convicts. The boundary map allows views
and themes exactly two import sources, core/ports
and adapters/types; the tree reaches past the seam
in 23 import statements, among them derivation and
writing machinery called directly from components
(buildNodeExceptionMap into UnifiedApp.tsx;
workPackageRollup, workPackageSchema, and
xlsxWriter into WorkPackagesPanel.tsx; xlsxWriter
into IoWorkspacePanel.tsx), domain data imported as
raw JSON by components (CommandPalette.tsx and
SpatialModelsPanel.tsx importing core/data JSON
directly, ioTypes.ts likewise), and one component
keeping its own storage (BiDashboard's localStorage
bookmarks, outside the StorageAdapter the boundary
exists to provide). The mechanism cited as the
boundary's enforcement, the ESLint G1 block, is a
denylist of ten named core modules for views and
themes: every reach above passes it, because none of
the ten names the domain, data, or utils modules.
Bulletproof's bar is allowlist zones; a denylist
that names only the store layer enforces only the
store layer. The ioMatcher engine (436 lines of
matching logic) and viewerMath standing inside the
theme are the same fact in directory form: logic
that belongs below the seam lives in the component
layer because the theme is where features accreted.
Filed as DV-036.

### 4. Components against components: convicted, two systems stand side by side

The tree carries a component kit in the FSD shared
form (src/ui: primitives, layout, overlays, media,
26 files) and an app shell that does not build from
it. The theme consumes the kit through exactly 3
re-export shim files (HelpPopover, the ops
RadialQuickMenu) and otherwise implements its own
surface components in place: charts.tsx, KpiStrip,
SlicerBar, DrillThroughTable, and the drawer, modal,
and dock forms carried as theme CSS classes across
16 stylesheets. The views consume the kit zero
times. A kit that the product surface does not build
from is not a shared layer; it is a second component
system standing beside the first, and a change to a
primitive has no predictable reach. Filed as DV-039.

### 5. Server and hosted faces: acquitted

server/src stands apart (6 sources: index, router,
store, pgStore, packRegistry, node-shims), api/
holds one thin wrapper over it, vercel.json routes
to it, and the server shares domain code through
exactly one door: core/domain (mmpSchema,
workPackageSchema, xlsxWriter, packRegistry's task
types), measured across its imports. No server file
imports a theme, a view, or the kit. This is the
hexagonal shape the documents claim, and it stands.
One correction rides with the acquittal: AGENTS.md
states the server shares the themes' io, mmp, and wp
folders directly; no server import does so, and the
claim is carried by DV-040 below, not by this
boundary.

### 6. Generated, evidence, and fixture content against source: acquitted, with one machinery conviction carried elsewhere

No dist output, no evidence set, and no screenshot
stands tracked in the tree (git ls-files, measured);
fixtures stand isolated under fixtures/synthetic and
are named test-only in the layout document; the two
test programs stand under tools/. The packs stand
beside source as data by the layout's declared
design, each population under its own manifest, and
that placement is the design's, not a leak. One
qualification: src/core/data is a second data home
inside source (4 JSON datasets, 320 KB) whose
contents components import directly; its separation
fact is recorded under verdict 3, not here. The
vendored gate machinery under scripts/gates/
sds_bundle (43 files written for a different repo
shape, its layers scanner scanning a Python backend/
tree that does not exist in this repo) is foreign
machinery standing in the app's tree; it is filed
with the documents that misdescribe the tree, as
DV-040, because its defect is the same: the tree's
apparatus describes and enforces a layout that is
not this tree's.

### 7. The layout documents against the layout: convicted

ADAPTER-BOUNDARY.md and AGENTS.md are checkpoint-007
texts (G-C4 v3.0.0) standing unrevised over a v3.9.0
tree; docs/REPO-LAYOUT.md is a checkpoint-001 text.
Their checkable claims fail against the census: the
boundary map's pack counts (62 .obj, 79 .svg) read
71 and 89 in the tree; the AGENTS server listing
omits packRegistry.ts and pgStore.ts; the AGENTS
claim that the server shares the themes' folders
directly is false (verdict 5); the boundary map's
allowed-imports table is the rule verdict 3 measures
the tree breaking in 23 places while the cited
enforcement cannot see them. A layout whose documents
describe an earlier tree is not a documented layout:
a cold reader is handed a map of somewhere else.
Filed as DV-040.

## Comparison with the Steam programme

Both Steam repos were censused the same way
(steampower-v1-only at 7388a14, steampowernj at
e68ac975; tracked files 1,573 and 2,083). Steam is a
monorepo of layer packages under one app:
packages/domain (24 files, pure logic by subdomain:
availability, duration, lifecycle, matching, pricing,
rules), packages/types (2 files, one index),
packages/data (the repository seam, 104 to 106
files), packages/services (343 to 346 files, ports
and vendor adapters), packages/catalog, config, and
time (one date-helper home), packages/ui and
employee-ui (the kits), and apps/web as the consumer.

Where Steam is clearer, on evidence: its boundaries
are allowlist-shaped and machine-enforced over all
source. Its port-boundary gate scanner gives each
external concern exactly one legal home (vendor SDKs
only under services/src/vendors, database drivers
only inside packages/data) and fails the build
otherwise; directory-density and file-length scanners
police the layout itself. The tracker's enforcement
is a ten-name ESLint denylist scoped to two folders,
and its one vendored layer scanner scans a tree that
does not exist here. Steam's types stand in one
index file; the tracker's record shape stands in no
file. Steam's web app imports the data package only
from its API routes and server libraries (65 of 79
importing files under app/api; zero use-client files
import it, measured), which is the programme's own
backend-does-the-work rule in directory form; the
tracker's components reach derivation and data
directly in 23 places. Steam's domain package is
split by subdomain with the model and rules in it;
the tracker's domain is five files, one of which is
a 638-line workbook writer.

Where the tracker is clearer, on evidence: its
build-time dual-target adapter split (one core, two
compile-time edges, dead-code elimination between
them) is a separation Steam has no analogue for, and
its ports seam is one named door (19 hooks under one
folder) where Steam's service surface is 343 files
across many doors. The tracker's data packs stand as
plain-text assets under manifests, readable without
the app; Steam's data stands behind its repository
package and a database. Neither side is ahead whole:
Steam's layout answers the model, types, and
enforcement questions this audit convicts the
tracker on, and the tracker's layout answers the
deployment-edge question Steam never had to ask.
Steam also carries its own split the census notes
without convicting: two UI packages (ui and
employee-ui), a separation by audience that is at
least a stated rule, where the tracker's two
component systems are separated by nothing.

## The cure

The convictions stand as one plan, IP-8 in
implementation-plans.md, entered in the plans index
in this act with state Issued: the directory contract
restated as allowlist import rules and enforced by a
gate that scans this tree; one model home in
core/domain with the ports' projections derived from
it; the seam closed in its letter (domain, data, and
utils reaches re-homed below the ports or onto them);
the core's one outward import inverted; one component
system, the kit as the shared layer the shell builds
from, or the kit retired into the theme with the
duplication named and ended; the layout documents
restated against the tree they describe, at the
checkpoint they describe; and the vendored bundle
re-homed out of the app tree. The plan specifies the
target layout whole, the migration shape that keeps
the checkpoint form, the shortcut forms it refuses,
its verification form, and its price (6).

## Rows filed in this act

- DV-036: the ports seam bypassed in its letter
  (23 non-port core imports from views and themes,
  the direct storage instance, and an enforcement
  denylist that cannot see them).
- DV-037: the core imports the adapter layer
  (waveAStateAdapter constructs the adapter bundle).
- DV-038: no single home for the domain model
  (record shapes minted per port and re-minted in
  the theme).
- DV-039: two component systems (the kit standing
  beside the theme, consumed through 3 shims and by
  the views not at all).
- DV-040: the layout documents and the vendored
  layer machinery describe a tree that is not this
  one (checkpoint-007 and checkpoint-001 texts over
  a v3.9.0 tree; a layer scanner over a nonexistent
  backend/).

Each row stands in the divergence register with its
evidence and its closing form, mirrored in the gap
register section 3 in the same act. DV-026 is cited
on DV-037's ground and is not re-filed.
