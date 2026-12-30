# Unit Suite Harness Contract

This home carries the tracker's unit suite: the per-function test
form over the application logic in `src/core` and `server/src`. It
stands beside the standing test scripts (`tools/test-workstate.mjs`,
`tools/test-db-inline.mjs`, `tools/roundtrip.mjs`), which keep their
acts; the suite is the per-function form, not a replacement.

## Runner

- Entry: `npm run test:unit`, which runs `tests/unit/run.mjs`.
- The runner bundles the TypeScript modules under test with esbuild
  into a fresh temp dir, in the standing test scripts' form, then
  runs `node --test` over every file in `tests/unit/suites/`.
  Suite files run in parallel, one process per file; tests inside a
  file run in order. The runner's exit code is the test run's.
- Suites load the bundles only through `tests/unit/harness.mjs`,
  which reads the bundle dir from the runner's environment. Running
  a suite file directly, without the runner, fails at that import
  with the reason stated; the runner is the only entry.
- The core bundle is built with the build's own defines in test
  form: the offline-file target, an empty API base, and a fictional
  pack registry standing in for the build-injected
  `__PACK_REGISTRY__` global. The server bundle is built as
  CommonJS, the server's own module form.

## Fixture form

- Every fixture is fictional and fixed: invented pack ids, item ids,
  and records defined in the suite file or the runner, never copied
  from a standing pack, a register, or live state. No real pack id
  appears in any suite.
- No suite reads the clock for an expected value, uses randomness,
  touches the network, or writes into the tree. Writable state
  stands in per-suite temp dirs. Generated ids and timestamps
  produced by the code under test are asserted for shape and
  effect, never for their values.
- Suites are deterministic and isolated: any suite file passes run
  alone, in any order, and in parallel with the rest.

## Naming and placement

- One suite file per area, named for it: `utils`, `domain-labels`,
  `domain-work`, `domain-records`, `pack`, `db`, `wavea`,
  `server`, `spatial-placement`, `canonical-hash`, each as
  `tests/unit/suites/<area>.test.mjs`.
- Suites are plain `.mjs` over `node:test` and `node:assert/strict`,
  the tree's own stack; no new dependency stands for the suite.
- Test names state the behavior and the module area, in the form
  `<area>: <behavior>`.

## Adding a suite

- Add the module to the runner's bundle entry, in its area's
  export line or a new one, and write the suite in the area's file
  or a new area file under the naming form. State the new coverage
  in the coverage statement below in the same act.

## Coverage statement

Standing coverage, by surface, at the suite's landing:

- `src/core/utils` (csv, dates, naturalCompare), `src/core/hash`,
  and `src/core/routing`: whole, in `utils`. The canonical JSON and
  hashing forms of `src/core/hash` (canonicalJson, sha256HexSync)
  stand pinned against the server store's and the seed script's
  restated forms in `canonical-hash`, over the shared fixture set
  `tests/unit/fixtures/canonical-hash-cases.json`.
- `src/core/domain`: humanLabels, locateRoute, mediaHotspot, and
  structureFamily in `domain-labels`; workPackageRollup,
  workPackageSchema, and mmpSchema in `domain-work`; recordGovernance,
  workflowContracts, and xlsxWriter in `domain-records`. The
  parts-request packet builder (partsRequestPacket) stands in
  `parts-request-packet`.
  adapterTypes, ioTypes, themeTypes, and waveATypes are type-only
  modules; they carry no runtime behavior for a unit form to
  exercise, and their contracts are enforced by the typecheck.
  itemProjections stands in the same form but for one runtime
  behavior, the media served-title derivation (mediaAssetTitle),
  which stands in `media-title`. The documents corpus
  (src/core/domain/documents: segmentation, search, anchored
  procedures) and the source_manuals catalogue projection
  (parseSourceManuals in src/core/packio) stand in `documents`. xlsxTemplates, the writer's cell and sanitizer
  helpers, stands in `domain-records` beside xlsxWriter.
- `src/core/packio` and `src/core/packIsolation`: whole, in `pack`,
  against the runner's fictional registry. The pack suite also
  carries the pack-key parity leg: one fixture set read by both
  the client's `normalizePackKey` and the server store's pinned
  second implementation of the rule.
- `src/core/db`, `src/core/queries`, and `src/core/sessions`:
  whole, in `db`, over a fixture database on the records schema.
- `src/core/waveA` (waveAStateAdapter, deltaIo, qrSvg): whole, in
  `wavea`, over the offline adapter bundle.
- `src/core/domain/spatial` (spatialPlacement, modelIdentity): the
  placement contract's builders, tri-state validity, pipette, saved
  views, and layer derivations, and the mesh-group identity binding,
  in `spatial-placement`; the placements and saved views storage
  round trip stands in the same suite over the offline adapter
  bundle.
- `src/core/domain/resilience` (the EAF resilience set: reference
  pack builder, archive import rollback, offline merge, label
  drift, turnover packet, workbook health, field conditions,
  intake holding queue, I/O canonical scan, AI policy, data
  hygiene, pack-out manifest, environment guard, claim
  verification): whole, in `domain-records` (the suite home
  stands at the folder-density cap, so the area rides the
  existing domain suite file rather than a new one).
- `src/core/workstate`: covered by the standing script
  `tools/test-workstate.mjs`, which keeps its act; the suite does
  not duplicate it.
- `src/core/assets`: the cache's session-memory form, the form
  this runtime selects, stands in `pack`; its IndexedDB form is a
  browser surface in the loaded gate's standing.
- `src/core/store` (TrackerStore): not covered by the unit form.
  The store module binds the build's virtual starter-records
  module and the browser storage sequence, so it loads only
  inside the built face; its behavior stands covered by the
  loaded gate and the driven checks.
- `src/core/ports`: the facades are re-export shims over
  `src/core/domain`; their substance is covered at the domain
  modules. The port hooks are React bindings whose behavior is
  rendering, covered by the loaded gate and the driven checks, not
  the unit form.
- `server/src/store`, `server/src/router`, `server/src/packRegistry`,
  and `server/src/packEnv`: whole, in `server`. The registry is
  read over the tree's own packs directory in read-only form, with
  expectations derived from the registry's own returns.
- `server/src/pgStore`: not covered. PostgresStateStore requires a
  live Postgres, which is a live-requiring surface; under the
  standing rule it belongs to the named tooling layer, not the
  suite. Its StateStore contract is covered through FileStateStore,
  the interface's other implementation.
- `server/src/index`: the HTTP bootstrap, a live-server entry in
  the same tooling-layer standing; the router it serves is covered
  whole.
- `src/ui/overlays/paletteModel`: the palette's pure model (query
  mode, matching, grouping, scope narrowing), in `targeting`,
  bundled on its own by the runner beside the core and server
  bundles. The kit component that renders the model's decisions is
  a rendering surface, covered by the loaded gate and the driven
  checks, not the unit form.
- `src/ui/primitives/form/qtyStepperModel` and
  `src/ui/layout/spacingModel`: the qty stepper's value law and
  the auto-gap spacing scale, in `kit-models`, bundled with the
  palette model in the ui bundle. The spacing suite pins the
  model's scale against the `--space-*` tokens in
  `src/ui/tokens.css` and the `ui-gap-*` rules in
  `src/ui/layout.css`, read read-only from the tree. The members
  that render the models' decisions (QtyStepper, Stack, Flow) are
  rendering surfaces in the same standing as the palette's. The locate deep link's parsing and
  landing map stand in `targeting` over `src/core/routing` and
  `src/core/domain/locateRoute` from the core bundle.
