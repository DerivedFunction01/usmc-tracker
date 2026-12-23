# Scanner Suite Registry

This document is the human index for the JavaScript scanner suite under `tools/gate/`. The machine registry is `tools/gate/registry.mjs`. It implements `docs/MAKING-PLAN.md` §2 and §5.2.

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

### Shell & Apparatus Scanners (12 legs: 5 mechanized + 7 rendered - S7, `queued`)

| Scanner | Class Convicted | Origin | Status |
| --- | --- | --- | --- |
| `nav-form` | One primary nav region, zero horizontal scroll, count bars | adapted (critic) | queued (S7) |
| `chrome-membership` | Fixed global chrome set, identical across sections/modes | adapted (critic) | queued (S7) |
| `component-roles` | DOM-checkable chip/tab/badge/pill role rules (partial) | adapted (critic) | queued (S7) |
| `duplicate-labels` | Duplicate accessible names for distinct actions | adapted (critic) | queued (S7) |
| `header-actions` | No full-size button sharing a line with header | adapted (critic) | queued (S7) |
| `axe` | WCAG 2.2 AA zero critical/serious across widths/themes | adapted (starter) | queued (S7) |
| `geometry` | No overflow, no obscured elements, target floors | adapted (starter) | queued (S7) |
| `truncation` | Ellipsis/clip/line-clamp check per viewport class | adapted (starter) | queued (S7) |
| `block-separation` | Sibling block gaps vs section-gap token | adapted (starter) | queued (S7) |
| `page-growth` | Document height delta on covered overlay controls | adapted (starter) | queued (S7) |
| `dead-click` | Observable effect required on enabled landmark controls | adapted (starter) | queued (S7) |
| `parity` | Pixel diff against approved design reference | adapted (starter) | queued (S7) |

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
