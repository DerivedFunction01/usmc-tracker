# Scanner Suite Registry

This document is the human index for the JavaScript scanner suite under `tools/gate/`. The machine registry is `tools/gate/registry.mjs`. It implements `docs/MAKING-PLAN.md` §2 and §5.2.

## Gate Organization (reorganized form)

One gate runner, one scanner home, one registration form:

- **Runner:** `tools/gate/check.mjs` (the `scripts/gates/check.py` delegator forwards to it). Preflight is `node --check` over the gate's own `.mjs` files only - there is no Python phase inside the JS runner.
- **Scanner home:** `tools/gate/scanners/`, discovered recursively (including `data/` and `rendered/`). A scanner file standing in the home is a leg.
- **Registration:** `tools/gate/registry.mjs` names every leg: JS scanners by discovery with their family and argument form; the DV-041 pair as internal legs; the records-branch density leg as a named target leg. No carried Python legs remain: every family stands discovered as JS, and the registry's `RETIRED_PY_PORTS` record names the retired Python forms and the proofs they retired on.
- **Blocking scanner, decomposed:** `tools/gate/scanners/blocking/blocking-gate.mjs` (kind js; checks in `tools/gate/blocking/`) takes `--gate <name>` (repeatable); the registry carries one leg per gate - 7 in the default battery plus 2 input-gated legs (`plan_register_integrity` on `--plan`, `persona_discovery_fields` on `--personas`) that run when the runner is handed their inputs and are reported as carried otherwise. The Python package was deleted at the union on the port's count proof.
- **Records target:** `node tools/gate/check.mjs --target . --records-target <records-branch checkout>` runs the folder-density leg over the records branch, so the density limit is enforced where the records live. Without the flag the leg is reported as carried.
- **Scanner self-tests:** `tools/tests/scanners-suite.mjs` discovers the home recursively and runs every scanner's self-check plus the blocking scanner's; target verdicts belong to the gate and are reported in the suite as evidence only.

Canonical forms per family (counts and constants live in the owning scanner or contract, never restated here):

| Family | Canonical form |
| --- | --- |
| Rendered DOM | the `rendered/` snapshot pair; `dom_geometry_gate.mjs` and `appearance_probe_gate.mjs` dropped as standalone implementations, their badge-overlap, painted-invisible, and target-floor checks folded into the capture producer (`scripts/gates/e2e/capture_rendered_evidence.mjs`) and read by `rendered/dom-extras.mjs`; the touch floors and the tablet viewport are enforced checks in the producer. The producer runs two drives: the standalone file:// drive and the pack-loaded hosted drive (`scripts/gates/e2e/pack_loaded_drive.mjs` over the local hosted serve, `scripts/gates/e2e/hosted_serve.mjs`), which performs the pack import act for both pack states and runs the same instruments over the loaded states, so the rendered family's populations include the pack-loaded surfaces and the opened panels and drawers; the in-page measures stand in one home (`scripts/gates/e2e/rendered_measures.mjs`) |
| Anti-slop | one contract (`scripts/gates/tokens.contract.json`) read by both forms; its `shared_rule_classes` names the four rule classes once; the live form runs as leg AS-01 of `playwright_loaded_gate.mjs`; contrast sampling dropped as a separate implementation - rendered a11y contrast is `rendered/axe`, the token-pair class is `contrast-pairs.mjs` reading the contract's `contrast_pairs` |
| Typographic separators | `typographic-separators.mjs` in the standing flag form (`--target <dir>`, the registry's `target-flag` arg form, an alias of the positional form with identical verdicts), carrying the Markdown leg (SEP-MD-001) ported from the Python form; the blocking scanner's duplicate Markdown gate was not re-ported - this scanner owns the leg |
| Served vocabulary | `served-vocabulary.mjs` with its vocabulary carried as data at `tools/gate/scanners/data/served-vocabulary.json`: the internal-vocabulary census over served strings (TS-AST text strings over `src/**` plus pack display fields) - internal programme terms and register row ids (VOCAB-001), version strings and assembled version/hash label fragments (VOCAB-002), and explanatory prose position-scoped to where it stands (VOCAB-003: multi-sentence or long-sentence strings, HelpPopover children, hint/title literals, static-only paragraphs). Readings are narrow and stated in the scanner: module specifiers are not text, key-shaped strings are stored keys, refusal- and absence-opening strings are operative text, the checklist-template home is content of record, and `src/adapters/` is adapter protocol text outside the face population |
| Pack leakage | `no-hardcoded-pack-names.mjs`; the scanner prevents cross-MOS leakage or bias, and its derivation excludes a pack's terms on two grounds it verifies itself: the pack is the shared substrate (declared as a mounts target by the working packs, reference through the mounts closure being the sanctioned form), or the term independently passes the pre-existence test as generic machinery vocabulary (the pack's own name as a single token standing in `tools/` or `scripts/` as a path segment or a code identifier segment, string literals stripped). Exclusions are reported with ground and evidence, never silent; a working pack's specific term in another pack's files or in generic machinery still convicts |
| Parametric duplication | `parametric-duplication.mjs`: geometry stands once per form for one parametric class; a second mesh differing by a parameter value of the class's own source (size, thread, color - the color axis standing as finish values, resolved through the material layer) is the duplication defect; declared form variants stand |
| Pack layout | `pack-layout.mjs`: the pack-asset layout specification (specs/pack-asset-layout.md, adopted) enforced over packs/: class-home placement, the naming grammar, the LOD form, rendition-in-manifest read from parametric class sources, reference-not-copy across packs, the archetype binding form (inert until the Humvee exteriors stand in the common pack), built-in placement, and the directory cap inside packs/ |
| Pack constraints (CB-0) | `tools/gate/scanners/ported/pack-constraints.mjs` with `tools/gate/pack-common.mjs`, the one standing copy; the Python copy was deleted at the union on the port's count proof |
| Line cap | `tools/gate/scanners/ported/line-cap.mjs` in Steam's self-contained JS form, reading its constants from `tools/gate/scanners/data/line-cap.json`; the Python form was deleted at the union on the port's count proof |
| SDS bundle | the synced JS set under `tools/gate/sds/` (support modules beside `sds/scanners/`), byte-identical to the starter's gate family at the commit recorded in `tools/gate/sds/SYNC.json`, synced by `tools/gate/sync-sds.mjs` and discovered by the registry as the `sds-bundle` family; the vendored Python copy and its runner were deleted by the heritage-deletion act at the union |
| Policy static | `tools/gate/scanners/ported/policy-static.mjs` (its vendor-token checks stay in this family); the Python form was deleted at the union on the port's count proof |
| CP016 trio | `tools/gate/scanners/ported/cp016-gate.mjs` with `tools/gate/cp016-extensions.mjs`; the Python trio was deleted at the union on the port's count proof |
| Import boundary | `oh01-import-boundary-gate.mjs`, resolution-based for the core and adapters zones: a core file importing the adapters' root entry convicts, at any depth |
| CSS aggregate | `css-aggregate.mjs` with its contract at `tools/gate/scanners/data/css-aggregate.json`: one definition per selector tree-wide, a total-CSS ceiling set from the kit's measured need, every loaded stylesheet owned by a kit family under `src/ui/` (the token file and the family sheets stand in the kit) |
| Directory density | `folder-density.mjs` in Steam's JS form, contract and band register at `tools/gate/scanners/data/directory-contract.json`; the records target reports the records branch's flat `docs/` home as it stands, its grouping being the register act's cure, not the gate's |
| Document weight | `tools/gate/scanners/carriage/document-weight-budget.mjs`: each built document's total read against its budget (the totals from the release artifact table, the standing file read where the table lags, the disagreement reported on the document's entry and the staleness itself belonging to the release freshness leg) and its composition read from the standing document file, its embedded payloads classified by decoded shape into the census families (documents corpus, starter records, embedded meshes, pack data, the pack registry, and the unclassified bucket). The hosted document embeds no data family, the corpus embeds in no document, and the starter records stand in the single-file document at most at their single-encoded carriage computed from the standing records zips |
| Carriage form | `tools/gate/scanners/carriage/carriage-form.mjs`: the census of the built hosted artifact and the client source. No asset-pack zip stands under the served tree; no client code names the asset-pack filename form or fetches a zip outside the import act, which receives user-supplied bytes and never names the file; and every carriage index entry standing in the built artifact carries the content-addressed path form of its declared sha256. The index census reports the count it read, zero standing as a measured state where no index stands in the artifact |

## SDS Bundle End State (port-sds-bundle)

The vendored Python bundle (30 scanners, a diverged snapshot of the starter's set) is replaced by a JS sync from the starter's canonical form, never a line-by-line port:

- **Sync:** `tools/gate/sync-sds.mjs` reads the starter's gate catalog (`var/config/spec-sync.json` `gate_catalog` in a spec-driven-starter checkout) and copies the support modules (`common`, `population`, `pyast`) and the non-rendered scanner modules byte-identical into `tools/gate/sds/`, recording the starter commit and per-file SHA-256 in `tools/gate/sds/SYNC.json`. The rendered family is not in this selection; it syncs under its own family's acts. A later starter change re-syncs by re-running the same act (`--check` verifies drift without writing). Synced from spec-driven-starter `5ce62b4afff391add3e4856121d0a397fa8e0e22`.
- **Registration:** the registry discovers `tools/gate/sds/scanners/*.mjs` as the `sds-bundle` family's JS legs; the support modules stand outside the discovery root and are never legs. The carried Python entry is gone from the registry. Target-supplied data for the synced legs stands at `tools/gate/data/` in the starter's data form and never propagates by sync: `typographic-separators.json` (the pipe-parsing module `src/views/handoff/io/ioMatcher.ts` under `ignoreFiles`, the starter's declared form for that class) and `asset-detail.json` (the asset-modeling drill fixture under `exempt`, the exemption class the scanner's own data contract names for drill fixtures).
- **Population treatment:** the synced legs scan the target tree entire under the starter population's walk (its skip set, the gate's fixture corpus excluded); the gate machinery is not exempted by path, and no runner-side self-filter stands in this form. Proven on the standing tree: across all 14 synced legs, exactly one finding stands under `tools/gate/` - a `length` band notice on `tools/gate/scanners/no-hardcoded-pack-names.mjs`, identical in the vendored form - and none in the synced home itself. The vendored form's runner filtered findings under its own home (`scripts/gates/sds_bundle/`) after the fact; the synced form carries no such filter, so the vendored bundle's own files convict in it (below) until the deletion act removes that population entire.
- **Count comparison** (vendored form vs synced form, over the standing tree at the sync's base; vendored: 30/30 PASS, errors 0, notices 31):
  - Equivalence twins (7: `denylist`, `length`, `living_dates`, `path_discipline`, `portability`, `time_ownership`, `writer_uniqueness`): `length` finding sets identical (11 notices, same rule, path, line, severity); `path_discipline` notices identical (8, including the fastener generator's two declared derivations reading as notices under the synced form, as under starter `f59715b`'s data); the remaining five carry zero finding mass in both forms on this tree, their fixture-level equivalence standing in the starter's own equivalence machinery.
  - Adapted forms (4): `asset_manifest` -> `asset-detail` (mechanism change, named: manifest consistency in the Python form, measured detail floors in the Node form; the synced leg reads PASS at 0 errors with 447 `missing-basis` notices, a notice class the Python form does not carry; the tree's operative floor coverage stands in `asset-detail-gate.mjs`); `adapter_mirror` -> `adapter-sniff` (0/0 both); `port_boundary` -> `import-boundary` (vendored 0/0; synced PASS with one `no-config` notice, its zone map unprovisioned in the starter's data form, the tree's boundary coverage standing in `oh01-import-boundary-gate.mjs`); `privacy_pin` -> `privacy-gates-counted` (vendored 0/0; synced PASS, 8 notices over 8 manifests).
  - Node-native in the synced set (3, no Python bundle counterpart): `release-freshness` (PASS 0/0), `stand-in-carriage` (PASS, 50 notices), `typographic-separators` (PASS 0/0 with its data file; without it, the leg convicts `ioMatcher.ts` at exactly the two lines the spec seat's carrier proof reported).
  - Covered by a tracker-native JS form (1): `folder_density` (vendored 12 notices) stands as `folder-density.mjs` in Steam's stricter form.
  - No JS form in the starter's standing set (18: `layers`, `no_reexport`, `settings_seam`, `literal`, `estimates`, `skill_form`, `harness_binding`, `legacy_shims`, `prose_length`, `clean_exit`, `tracking`, `tests_tracked_only`, `route_coverage`, `security_baseline`, `a11y_static`, `perf_budget`, `value_source`, `restatement`): every one carries zero finding mass on this tree in the vendored form (0 errors, 0 notices); their subject matter is the starter's harness architecture, which does not stand in this tree. The divergence is the starter's conversion state at the synced commit, not a port defect; if the starter's conversion later gives a class a JS form, it enters this tree by the same sync act.
  - The synced form's only errors on the standing tree are `path_discipline`'s 4, every one inside the vendored bundle's own files (`scripts/gates/sds_bundle/backend/foundation/settings.py` root-climb, `scanners/content/portability.py` and `scanners/structure/path_discipline.py` hardcoded-root): the bundle convicting itself under bundle-prefixed paths the starter-relative declaration data does not cover - the population question the spec seat's carrier proof raised, decided here as above. They retired with the bundle's population at the deletion act.
- **Retirement record:** the vendored copy at `scripts/gates/sds_bundle/` (with its runner `scripts/gates/run_sds_scanners.py`) retired on this proof: every class with finding mass on this tree is covered by a JS form whose findings are proven equal or named-divergent above, and the 18 uncovered classes carry zero mass here with the sync as their re-entry path. The heritage-deletion act at the union deleted the copy and the runner, which also removed the synced `path_discipline` leg's only standing errors, the bundle's own files.

The Wave tables below are the decomposition program's named-scanner record as authored; they do not state the standing gate's current leg set. The organization above states how the standing gate runs, and `tools/gate/registry.mjs` owns the current registration.

## Gate Runner & Quartet Rule

- **Runner:** `tools/gate/check.mjs` runs a `node --check` parse guard over every implemented gate module, then runs every implemented leg with its own verdict line and population count. Exit status is the conjunction of all run legs.
- **Quartet:** each scanner lands as four pieces in one change: (1) standalone module under `tools/gate/`, (2) entry in `tools/gate/registry.mjs`, (3) `--self-test` against a seeded negative tree and clean tree, (4) row in this table.
- **Severities:** `error` fails the gate; `notice` prints and never fails silently.
- **R6 compliance:** scanners derive their populations from the tree (`git ls-files` and `packs/*/manifest.json`). Excluded-ID and denylist sets are provisioned externally and never embedded as literals.
- **Zero literal leakage:** literal-class scanners (`denylist`, `pack-privacy`, `identifier-shapes`) print rule, path, line, and category only - never the matched literal or line content.

## Wave 1 Decomposition Status (55 Named Scanners + Denylist Backstop)

Wave 1 stands up the runner, registry, denylist backstop (`S1`), and all 17 decomposed scanners from the `da4523b` monolith (`S2`). Remaining steps (`S3` to `S8`) are registered here as `queued` so the full 55+1 shape is locked in one registry.

### Decomposed from Standing Monolith (17 scanners - S2, `implemented`)

| Scanner | Class / Monolith Rule | Origin | Status |
| --- | --- | --- | --- |
| `offline-fetch` | `OFFLINE-FETCH`: `fetch(` outside hosted adapter | existing (decomposed) | implemented |
| `hosted-sdk` | `HOSTED-SDK`: hosted SDK imports outside hosted adapter | existing (decomposed) | implemented |
| `service-worker` | `OFFLINE-SW`: Service Worker registration in source | existing (decomposed) | implemented |
| `embedded-key` | `EMBEDDED-KEY`: embedded API key/token literal in source | existing (decomposed) | implemented |
| `runtime-sniff` | `RUNTIME-SNIFF`: `window.location` sniffing in adapters | existing (decomposed) | implemented |
| `artifact-fetch` | `ARTIFACT-FETCH`: `fetch(` in built offline artifact | existing (decomposed) | implemented |
| `artifact-service-worker` | `ARTIFACT-SW`: Service Worker reference in offline artifact | existing (decomposed) | implemented |
| `artifact-url` | `ARTIFACT-URL`: non-documentation URL host in offline artifact | existing (decomposed) | implemented |
| `artifact-key` | `ARTIFACT-KEY`: embedded key/token literal in offline artifact | existing (decomposed) | implemented |
| `persist-sidestore` | `PERSIST-SIDESTORE`: C3 browser-local side-store writes | existing (decomposed) | implemented |
| `pack-manifest` | `PACK-MANIFEST`: presence & schema of standing pack manifests | existing (decomposed) | implemented |
| `pack-namespace` | `PACK-MOS`: per-namespace `mos_id` isolation (R6-derived) | existing (decomposed) | implemented |
| `pack-index` | `PACK-INDEX`: asset-index bytes & SHA-256 integrity | existing (decomposed) | implemented |
| `manifest-count` | `PACK-INDEX` (count half): `entry_count` vs pack files | existing (decomposed) | implemented |
| `pack-form` | `PACK-PAR12`: layout prohibitions on pack content | existing (decomposed) | implemented |
| `pack-provenance-clean` | `PACK-PROVENANCE-CLEAN`: zero unverified placeholder rows/markers in packs | existing (decomposed) | implemented |
| `pack-privacy` | `PACK-PRIVACY`: provisioned excluded IDs nowhere in tree | existing (decomposed) | implemented |

### Backstop Leg (1 leg - S1, `implemented`)

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `denylist` | Provisioned literal backstop (`STARTER_DENYLIST_FILE` / `var/config/denylist.txt`, refuse loudly if absent/empty) | adapted (Steam + starter) | implemented |

### Specificity Scanners (5 scanners - S3, `queued`)

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `population-literals` | Population names/facilities/vocabulary outside own pack | new | queued (S3) |
| `hardcoded-identity` | Literal product/surface titles instead of pack derivation | new | queued (S3) |
| `programme-vocabulary` | Foreign repo names, lineage, checkpoint, or programme docs in product tree | adapted (starter) | queued (S3) |
| `identifier-shapes` | Credential/token/personnel-identifier shapes in tracked text | adapted (starter) | queued (S3) |
| `default-as-data` | Population-identity branches/comparisons in source | new | queued (S3) |

### Contract Scanners (7 scanners - S4, `queued`)

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `store-port-boundary` | C1: register access outside store port | adapted (starter + Steam) | queued (S4) |
| `identity-stamp` | C2: free-text author/operator parameters in act layer | new | queued (S4) |
| `server-presence` | C5: hosted target ships server + both artifacts | new | queued (S4) |
| `target-assumption` | C6: target-specific assumptions leaked across builds | new (partial) | queued (S4) |
| `adapter-mirror` | Adapter defines full interface method set | adapted (Steam + starter) | queued (S4) |
| `adapter-call-census` | Notice-only census of callers per boundary interface | new | queued (S4) |
| `staging-diff-form` | C4: single conflict envelope form | new | queued (S4) |

### Shell & Apparatus Scanners (14 legs - S7, `implemented`)

Every leg below stands as a running gate leg by discovery (see the
repo AGENTS.md); the Status column states the form each leg actually
runs in. The rendered legs read snapshots under `evidence/` produced
by `scripts/gates/e2e/capture_rendered_evidence.mjs` over the built
artifact and fail closed when their snapshot is missing.

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `nav-form` | One primary nav region per rendered state, zero horizontal scroll in the nav container at the contract widths (390, 768, 1440), item sets equal across the forms in use | adapted (critic) | implemented (rendered snapshot, `evidence/nav-form.json`) |
| `chrome-membership` | Chrome inventory classified against the fixed global set (identity, primary navigation, search, one create act, utility); a settings control in chrome before a settings surface opens; chrome differing across sections beyond the active indicator and the title | adapted (critic) | implemented (rendered snapshot, `evidence/chrome-membership.json`) |
| `component-roles` | DOM-checkable chip/tab/badge/pill role rules (partial) | adapted (critic) | implemented (source-form subset: clickable element without an explicit role in `src/shell/` and `src/surfaces/`; the role classification of chips inside content stays manual, per MAKING-PLAN §2.4) |
| `duplicate-labels` | Duplicate accessible names for distinct actions | adapted (critic) | implemented (source-form subset: duplicate literal `aria-label` values within one shell file, notice severity; the rendered same-name-different-destination form stands unmechanized) |
| `header-actions` | No full-size button (rendered height at the kit's 36px full-size floor, text-bearing) sharing a line with a section or page header, measured geometrically at the contract widths | adapted (critic) | implemented (rendered snapshot, `evidence/header-actions.json`) |
| `axe` | WCAG 2.2 AA zero critical/serious across widths/themes | adapted (starter) | implemented (rendered snapshot, `evidence/axe.json`) |
| `geometry` | No overflow, no obscured elements, target floors | adapted (starter) | implemented (rendered snapshot, `evidence/geometry.json`) |
| `truncation` | Ellipsis/clip/line-clamp check per viewport class | adapted (starter) | implemented (rendered snapshot, `evidence/truncation.json`) |
| `text-fit` | Control label fit over the opened surfaces: clipped (scroll width over client width with overflow hidden) or wrapped against the control's single-line form, over every labelled control in every surface the producer's drive opens, in both pack states (RP-321) | new | implemented (rendered snapshot, `evidence/text-fit.json`) |
| `required-content` | Required content per form held as data (`tools/gate/scanners/data/required-content.json`, from the flow design's per-form prescriptions): a declared content absent from its form's standing rendered content; the seed declaration is the phone compact bar carrying the current destination's name (RP-322) | new | implemented (rendered snapshot, `evidence/required-content.json`) |
| `credential-placement` | Credential solicitation placement: a rendered census of credential inputs across the opened surfaces, convicted outside the declared homes (`tools/gate/scanners/data/credential-homes.json`: the settings surface, and the form whose submit is the act that uses the value) (RP-323) | new | implemented (rendered snapshot, `evidence/credential-placement.json`) |
| `served-routes` | Served-route probe: the standing route table as data (`tools/gate/scanners/data/served-routes.json`) answered against the local hosted serve by `scripts/gates/e2e/probe_served_routes.mjs`; a document answer where a non-document answer is owed, or a document route unserved (RP-324) | new | implemented (probe snapshot, `evidence/served-routes.json`) |
| `block-separation` | Sibling block gaps vs section-gap token | adapted (starter) | implemented (rendered snapshot, `evidence/block-separation.json`) |
| `page-growth` | Document height delta on covered overlay controls | adapted (starter) | implemented (rendered snapshot, `evidence/page-growth.json`) |
| `dead-click` | Observable effect required on enabled landmark controls | adapted (starter) | implemented (rendered snapshot, `evidence/dead-click.json`) |
| `parity` | Pixel diff against approved design reference | adapted (starter) | implemented (rendered snapshot, `evidence/parity.json`; token and render-presence form, no pixel diff stands) |
| `css-coverage` | Class a shipped component carries standing as no rest rule in any loaded stylesheet (the undefined-class class, RP-300) | new | implemented (source and import-graph form: carried classes from component sources against the loaded stylesheet set derived from the entry import graph) |
| `icon-button-border` | Icon-only button carrying a visible border in its rest form (the bordered icon-button class; the overlay close button is the named specimen) | new | implemented (source and stylesheet form: icon-only elements from component sources, the member composition derived from the kit member's own definition, against the loaded stylesheet set's rest-border cascade with ancestor compounds matched against the element's JSX ancestors) |

### Data & Provenance Scanners (5 scanners - S6, `queued`)

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `register-drift` | Pack/served counts vs `register.lock.json` | adapted (Steam) | queued (S6) |
| `stand-in-carriage` | R7 provenance fields populated for stand-in rows/assets | new | queued (S6) |
| `provenance-diff` | Rendered identity/records vs served payload | adapted (critic) | queued (S6) |
| `manifest-identity` | In-tree/folder/artifact manifests & digests agree | new | queued (S6) |
| `privacy-gate-counted` | Arithmetic zero-pass over counted privacy fields | new | queued (S6) |

### Hygiene Scanners (9 scanners - S5 / S8, `queued`)

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `file-length` | Tracked source file line cap & creep band | adapted (Steam + starter) | queued (S5) |
| `folder-density` | Direct-child file cap (15, creep band 10) | adapted (Steam + starter) | queued (S5) |
| `dead-classes` | Undefined or unreferenced CSS class names | adapted (Steam) | queued (S5) |
| `prose-length` | Docstring and comment length caps | adapted (starter + Steam) | queued (S5) |
| `time-ownership` | Date/time derivations confined to single helper module | adapted (Steam + starter) | queued (S5) |
| `tracking` | Zero tracked files under `var/` | adapted (starter) | queued (S5) |
| `restatement` | No rule restated across tracked documents | adapted (starter) | queued (S5) |
| `value-source` | No document restating a fact a module owns | adapted (starter) | queued (S5) |
| `python-absence` | Zero tracked Python files (extension or shebang) | new | queued (S8) |

## Manual Legs (Outside the 55+1 Automated Count)

These legs are never implied by an automated gate green:

- Anchor legs (`UNANCHORED` / `DIVERGENT` rulings)
- Persona journeys and interaction cost
- Irreversibility audit (periodic manual practice)
- Content-chip role classification and mode-purpose judgement
- Entailment judgements and stand-in presentation grading
