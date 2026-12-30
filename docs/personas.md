# Personas

This place carries the repo's settled persona set, in the schema the `persona_discovery` skill owns (`persona-discovery-v1`, `skills/research/persona_discovery/SKILL.md`); the set stands as DA-SPEC-20261222-01 (register row RP-231), authored against build target Inventory Tracker G-C4 v3.15.0 (`checkpoint-023`).

- **Scope Declaration:**
  - *In-Scope User Classes:* `P1` Expeditionary Airfield Technician (MOS 7011), `P2` Supply / Readiness Clerk (`CB-SF11`), `P3` Motor Transport Fleet Maintainer (MOS 3521/3531; pack `mos_id: "MOTOR-T"`).
  - *In-Scope Surfaces:* `#/home`, `#/register`, `#/place`, `#/media`, `#/home?opsTab=spatial`, `#/events`, `#/ops`, `Cmd+K` command palette, and `Packs` drawer across desktop (`1440x900`), tablet (`768x1024`), portrait mobile (`390x844`), and landscape mobile (`844x390`).
  - *Out of Scope:* Live authenticated multi-user conflict resolution, SIPR/NIPR SSO provisioning, and ungrounded ERP/GCSS-MC direct writes.
- **Population Prevalence & Uncovered Share:** Exact headcount shares across USMC units are **unknown** in the repository record (`RC-01`). Uncovered classes outside this set: contracting/procurement officers, depot-level engineering analysts, and external audit inspectors (`unsupported` until roster data lands).
- **Naming Reconciliation:** `packs/motor-t/manifest.json` uses `"mos_id": "MOTOR-T"` (covering MOS 3521/3531 fleet showcase). `docs/REPO-LAYOUT.md` is aligned to `"MOTOR-T"`.
- **Fixture class:** The repo's synthetic-world persons and shapes are data the work runs on, not standpoints it is checked from; they stand in the packs under `packs/` as the single source the fixtures draw from, and are not part of this set.
- **Cases:** Cases run from this set are work product; they stand in the repo's QA home (`docs/qa/`) as their own surfaces, pointing at this place.

## Surface Designations

| Surface | Primary Persona | Secondary Personas | Served / Customer |
| --- | --- | --- | --- |
| `#/home` (Readiness & Spatial) | P1: MOS 7011 Technician | P2: Supply / Readiness Clerk | Unit Commander (`unsupported`: no record artifact establishes direct UI use) |
| `#/register` & `#/place` | P2: Supply / Readiness Clerk | P1: MOS 7011 Technician | Battalion S-4 (`unsupported`: served role inferred from clerk flow) |
| `#/media` & `#/home?opsTab=spatial` | P1: MOS 7011 Technician | P3: Motor Transport Maintainer | Training NCO (`unsupported`: no training-log artifact in repo) |
| `#/events` (Audit & Activity Log) | P2: Supply / Readiness Clerk | P1: MOS 7011 Technician | QA Inspector (`unsupported`: no QA sign-off artifact in repo) |
| `#/ops` (Ops Workspace Tabs) | P1: MOS 7011 Technician | P2: Supply / Readiness Clerk, P3: Motor Transport Maintainer | Maintenance Control (`unsupported`) |
| `Cmd+K` Command Palette | P2: Supply / Readiness Clerk | P1: MOS 7011 Technician, P3: Motor Transport Maintainer | None |
| `Packs` Drawer & Pack Swap | P3: Motor Transport Maintainer | P1: MOS 7011 Technician | Multi-MOS Program Lead (`unsupported`: customer role) |

## Exclusion & Misuse Personas

- **Exclusion Persona (`EX-01`, Live ERP Synchronizer):** Excluded by decision because Gov-PC `file://` hosts prohibit background network sync (`ADAPTER-BOUNDARY.md`). Poor fit, never protected characteristics.
- **Misuse Persona (`MS-01`, Unauthorized Asset Exporter / Privacy Leaker):**
  - *Goal:* Extract held unit photos (`#18`, `#33`, `#36`), physical GPS/addresses, or `PAR-12` `.obj` meshes from offline bundles or exported `.zip` deltas.
  - *Specific Steps Resisted:* (1) Injecting held photo IDs into pack manifests or uploads (`cb0` scanner rejects `#18/#33/#36`). (2) Adding `PAR-12` `.obj` geometry to `packs/eaf/` (`par12_obj_count: 0` enforced). (3) Embedding GPS/street-address fields inside pack records (`privacy_exclusions_enforced` enforced by `cb0` and manifest checks).

## P1: Expeditionary Airfield Technician (MOS 7011)

- **Evidence Basis:** `packs/eaf/manifest.json` (`mos_id: "EAF-7011"`, `161` assets, `entry_count_convention: assets_only_excluding_manifest`, `par12_obj_count: 0`, privacy exclusions `#18`, `#33`, `#36`), `src/themes/g-c4-unified/ops/AssetModelViewer.tsx`, `ADAPTER-BOUNDARY.md`.
- **Prevalence:** `unknown` (`RC-01`).
- **Primary Loop:** `L1-LOCATE-VERIFY-STAGE` (open offline bundle on `file://`, load `eaf-records.zip`, locate item by NSN/location, verify 3D/wireframe reference in DAY/DUSK/NVG polarity, stage discrepancy/count update, export `.zip` delta).
- **Off-Surface Working Arrangements & MMP Cadence (unmeasured routines marked `unsupported`):**
  - *Daily shift start/end walkdown (`unsupported`):* Physical hangar bay clipboard check (**retained**; home: bay clipboard; cost: `unknown / RC-02`).
  - *Weekly tool/kit inventory (`unsupported`):* Cross-check issued kits against official system of record (**retained**; home: command spreadsheet / GCSS-MC terminal; cost: `unknown / RC-02`).
  - *Monthly / pre-deployment readiness review (`unsupported`):* Night-shift NVG handoff binder and signed count sheet (**retained**; home: unit desk binder; cost: `unknown / RC-02`).
  - *Quarterly calibration/audit (`unsupported`):* Reconcile proxy references (`dimensional_claim: false`) against physical serial tags (**retained**; home: QA desk; cost: `unknown / RC-02`).
- **Formal Step-Level Flow Plan (`L1-LOCATE-VERIFY-STAGE`):**
  - *Plan:* Execute `1 -> 2 -> 3 -> 4 -> 5` sequentially; repeat `3 <-> 4` (optional loop) for each item in bay list; branch to recovery on exception.
  1. Launch `dist/tracker-app.html` on `file://` (`0` network requests). *Condition:* Zero pack loaded shows `Offline` cue in `Packs`.
  2. Open `Packs` drawer, load `eaf-records.zip`. *Exception/Recovery:* Corrupt or wrong-MOS `.zip` displays explicit mismatch/error; operator cancels and selects valid `.zip`.
  3. Open `Cmd+K` or `#/register`, filter target NSN, open item detail.
  4. Switch to `#/media` or `#/home?opsTab=spatial`, verify wireframe/model under DAY/DUSK/NVG polarity. *Exception/Recovery:* Missing mesh falls back to wireframe placeholder (`dimensional_claim: false`).
  5. Stage discrepancy note and export `.zip` delta. *Exception/Recovery:* Export cancellation leaves staged state intact for retry; reloading prior `.zip` restores clean state.
- **Decisions, Cues & Traps:** Missing vs relocated item (cue: location tree + bay overlay; trap: trusting stale binder printout). Proxy vs CAD tolerance (cue: `dimensional_claim: false`; trap: reading nominal mesh as certified clearance).
- **Lanes Behind the Persona:** Tool room NCO (**wait point:** physical bin check, duration `unsupported / RC-02`); S-4 clerk (**handoff point:** `.zip` delta import, C&A `unknown / RC-02`); QA inspector (**fail point:** missing serial evidence photo, cause: unattached bay verification shot).
- **Three-Class Census (all 5 waste prompts checked: waiting, inventory/piling, transport, overproduction, repetition):**
  - *Waste Prompt Matrix (per-run/cycle count and cost):*
    - *Waiting:* Physical bin check & shift handoff (`unsupported / RC-02`; count: `unknown` events/cycle; cost: `unknown` min/cycle).
    - *Inventory/Piling:* Unreconciled clipboard count sheets queued before entry (`unsupported / RC-02`; count: `unknown` sheets/week; cost: `unknown` min/week).
    - *Transport:* Air-gapped `.zip` transfer between bay and desk (`unsupported / RC-02`; count: `unknown` transfers/shift; cost: `unknown` min/shift).
    - *Overproduction:* Duplicate printed bay checklists (`unsupported / RC-02`; count: `unknown` copies/week; cost: `unknown` min/week).
    - *Repetition:* Re-entering NSN between Register and binder (`unsupported / RC-02`; count: `unknown` re-entries/run; cost: `unknown` sec/item).
  - *Breakdowns:* Disconnected bay lacks Wi-Fi (breaks cloud CMMS; **retained** offline design). Missing `.zip` blocks Register lookup until loaded (count: `unknown / RC-02`; cost: `unknown` min).
  - *Failure Modes:* Misreading DUSK/NVG contrast label -> wrong item counted (**cause:** low ambient-matched contrast; **severity:** Medium; frequency: `unknown / RC-02`). Exporting held photo `#18/#33/#36` -> privacy breach (**cause:** unscreened attachment staged into export; **severity:** High, mitigated by `cb0`).
  - *Interruptions:* Radio call mid-count forces resumption (`unsupported` timing `~20s`, error risk: duplicate count slip, per-shift count `unknown / RC-02`).
  - *Load Basis & Happy-Path Flag:* Shared bay resource peak volume `unknown` (unpriced at peak; `RC-02`). Exception share `unknown` (**priced on happy path**).
- **Named Incumbent Benchmarks vs Build-Side Measured Counts:**
  - *Microsoft Excel + Adobe Acrobat PDF Binders (incumbent, timings `unsupported` until `RC-02`):* ~14 clicks/taps, 4 to 6 scrolls, 1 manual NSN re-entry, **elapsed lead time:** `unsupported` (unmeasured estimate 5 to 15 min/item incl. binder lookup + re-entry, `RC-02`), **wait share:** `unsupported` (~60% estimate unmeasured), error kind: **slip/lapse** (copy typo) and **rule-based mistake** (stale rev).
  - *UpKeep CMMS (SaaS comparator):* ~6 taps, 1 to 2 scrolls, 0 re-entries, elapsed lead time `unsupported` (online only); **fails** offline on air-gapped `file://`.
  - *Onshape Mobile (CAD/seed comparator):* Persistent top-bar revision badge (`1` glance) and compact landscape chrome.
  - *Build-Side Measured (`cp023`):* `1` glance for header revision (`v3.15.0 (cp023)`), `<=6` clicks/taps to load/search/inspect, `0` to `1` scrolls (`landscape_844x390` `#/media` wireframe `fully_above_fold: true` on both `eaf` and `motor-t`), `0` manual NSN re-entries, **elapsed lead time:** `unmeasured` (client interaction only; human end-to-end timing pending `RC-02`), **wait share:** `0%` app network wait (`file://` local load), `0` console/page errors.
- **NASA-TLX (6 Subscales, `RC-02`):** Mental Demand: `unmeasured`; Physical Demand: `unmeasured`; Temporal Demand: `unmeasured`; Performance: `unmeasured`; Effort: `unmeasured`; Frustration: `unmeasured`.
- **Falsification Conditions:** (1) Flightline has continuous SIPR/cloud Wi-Fi. (2) `>50%` of lookups require CAD-exact tolerances.
- **Research Commissions:** `RC-01` (unit prevalence), `RC-02` (bay interruption timing, off-surface step cost, handoff C&A, incumbent elapsed lead time, peak load, NASA-TLX).
- **Contract:** *Start:* Cold offline `file://` launch with `eaf-records.zip`. *Loop:* `L1-LOCATE-VERIFY-STAGE`. *Completion:* Target NSN located, wireframe/model visible above fold (`<=390px` landscape), polarity switch verified, `0` errors. *Cost Bound:* `<=6` taps/clicks, `0` manual re-entries, `0` banned separator glyphs.

## P2: Supply / Readiness Clerk (CB-SF11)

- **Evidence Basis:** `src/core/queries.ts:294` (`CB-SF11` programme-to-record linkage), `src/core/waveA/types.ts:149`, `src/themes/g-c4-unified/BiDashboard.tsx`, `src/views/Register.tsx`.
- **Prevalence:** `unknown` (`RC-01`).
- **3-Level Monitoring Need (Supervisory/Readiness Loop):**
  - *Perceivable:* KPI strip totals, active pack population pill, visible `v3.15.0 (cp023)` build badge, hold/shortfall indicators.
  - *Understood:* Distinction between true shortfall vs held/unverified record via `CB-SF11` linkage field (no raw `__unlocated__` tokens).
  - *Projectable:* Upcoming shortfall impact on scheduled readiness standups and monthly audit packets (`DV-013` `tracker.db` pack still open).
- **Primary Loop:** `L2-RECONCILE-LINKAGE`.
- **Off-Surface Working Arrangements & MMP Cadence (`unsupported` until `RC-03`):**
  - *Daily readiness standup:* Brief top shortfalls (**retained**; home: morning deck/email; cost: `unknown / RC-03`).
  - *Weekly reconciliation:* Merge field `.zip` deltas with desktop Excel trackers (**retained**; home: Gov-PC shared folder; cost: `unknown / RC-03`).
  - *Monthly audit packet:* Archive signed PDF/XLSX snapshot (**retained**; home: records repository; cost: `unknown / RC-03`).
- **Formal Step-Level Flow Plan (`L2-RECONCILE-LINKAGE`):**
  - *Plan:* Execute `1 -> 2 -> 3 -> 4`; loop `2 <-> 3` per shortfall category; optional print/export at `4`.
  1. Open `#/home`, inspect KPI strip and pareto.
  2. Filter shortfall into `#/register` (or jump via `Cmd+K`). *Exception/Recovery:* Zero matches shows empty state with clear filter reset.
  3. Inspect item detail and `CB-SF11` linkage; check `#/events` if audit trail needed.
  4. Print/export summary packet. *Exception/Recovery:* Print/export failure (popup blocked or disk write canceled) retains active filter state so clerk retries export without re-filtering.
- **Decisions, Cues & Traps:** Hold vs true shortfall (cue: condition code + `CB-SF11` linkage; trap: treating held items as missing).
- **Lanes Behind the Persona:** Field technician (**wait point:** end-of-shift `.zip` delivery, duration `unsupported / RC-03`); S-4 officer (**handoff point:** signed summary packet, **C&A: `unknown / RC-03`**, `unsupported` until measured); Records desk (**fail point:** missing or stale archive snapshot causing mismatched readiness brief, **cause:** missed monthly export or overwritten shared-folder file).
- **Three-Class Census (all 5 waste prompts checked: waiting, inventory/piling, transport, overproduction, repetition):**
  - *Waste Prompt Matrix (per-run/cycle count and cost):*
    - *Waiting:* Waiting on emailed field workbooks/deltas before standup (`unsupported / RC-03`; count: `unknown` deltas/week; cost: `unknown` min/week).
    - *Inventory/Piling:* Queued spreadsheet tabs awaiting reconciliation (`unsupported / RC-03`; count: `unknown` tabs/week; cost: `unknown` min/week).
    - *Transport:* Forwarding `.xlsx`/`.zip` files via email or shared folder (`unsupported / RC-03`; count: `unknown` transfers/week; cost: `unknown` min/week).
    - *Overproduction:* Re-formatting duplicate slide/email summaries (`unsupported / RC-03`; count: `unknown` decks/week; cost: `unknown` min/week).
    - *Repetition:* Copying rows between Excel tabs and email (`unsupported / RC-03`; count: `unknown` rows/run; cost: `unknown` sec/row).
  - *Breakdowns:* Stale CSV snapshots prior to `DV-013` `tracker.db` pack (count: `unknown / RC-03`; cost: `unknown` min).
  - *Failure Modes:* Confusing prior-shift snapshot with current -> erroneous readiness brief (**cause:** missing version stamp or unarchived prior export; **severity:** Medium; frequency: `unknown / RC-03`).
  - *Interruptions:* Phone/email inquiry mid-audit (`unsupported` timing `~30s`, error risk: missed filter reset, per-shift count `unknown / RC-03`).
  - *Load Basis & Happy-Path Flag:* Weekly standup peak load `unknown` (unpriced at peak; `RC-03`). Exception share `unknown` (**priced on happy path**).
- **Named Incumbent Benchmarks vs Build-Side Measured Counts:**
  - *Microsoft Excel Pivot Tables + Email (incumbent, timings `unsupported / RC-03`):* ~10 to 18 clicks, 3 to 5 scrolls, 2 manual filter rebuilds, **elapsed lead time:** `unsupported` (unmeasured estimate 15 to 45 min/reconciliation incl. email wait, `RC-03`), **wait share:** `unsupported` (~70% estimate unmeasured), error kind: **knowledge-based mistake** (wrong tab/version).
  - *Linear (SaaS comparator):* ~3 keystrokes via `Cmd+K`, 0 filter rebuilds, elapsed lead time `unsupported` (online only).
  - *SAP S/4HANA / IBM Maximo (ERP comparator):* ~12 to 20 clicks, requires live server, elapsed lead time `unsupported`.
  - *Build-Side Measured (`cp023`):* `1` glance for `v3.15.0 (cp023)` badge, `<=5` clicks from KPI to detail, `0` to `1` scrolls on desktop/tablet/mobile (`0px` horizontal overflow across all 4 viewports), `0` raw internal tokens, **elapsed lead time:** `unmeasured` (human end-to-end timing pending `RC-03`), **wait share:** `0%` app network wait (`file://` local load).
- **NASA-TLX (6 Subscales, `RC-02` / `RC-03`):** Mental Demand: `unmeasured`; Physical Demand: `unmeasured`; Temporal Demand: `unmeasured`; Performance: `unmeasured`; Effort: `unmeasured`; Frustration: `unmeasured`.
- **Falsification Conditions:** (1) Clerks work exclusively in a live ERP terminal with zero `.zip` reconciliation. (2) `CB-SF11` is removed from S-4 reporting.
- **Research Commissions:** `RC-01`, `RC-03` (weekly duration, exception share, S-4 handoff C&A, incumbent elapsed lead time, NASA-TLX).
- **Contract:** *Start:* Loaded `eaf-records.zip` on `#/home`. *Loop:* `L2-RECONCILE-LINKAGE`. *Completion:* Linked item detail visible, `0` raw tokens, visible version stamp. *Cost Bound:* `<=5` clicks KPI -> detail, `0` overflow.

## P3: Motor Transport Fleet Maintainer (MOS 3521/3531, `mos_id: "MOTOR-T"`)

- **Evidence Basis:** `packs/motor-t/manifest.json` (`mos_id: "MOTOR-T"`, `154` assets, `entry_count_convention: assets_only_excluding_manifest`, `612` inventory rows, `7` archetypes), `src/adapters/hosted-web/config.ts`.
- **Prevalence:** `unknown` (`RC-01`).
- **Primary Loop:** `L3-SWAP-PACK-INSPECT`.
- **Off-Surface Working Arrangements & MMP Cadence (`unsupported` until `RC-04`):**
  - *Daily shift check:* Morning vehicle/dispatch status check (**retained**; home: motor pool dispatch clipboard; cost: `unknown / RC-04`).
  - *Weekly PMCS inspection:* Physical motor pool walkdown + paper dispatch log (**retained**; home: dispatch desk; cost: `unknown / RC-04`).
  - *Monthly fleet readiness roll-up:* Export status across 60+ vehicles (**retained**; home: maintenance control board; cost: `unknown / RC-04`).
- **Migration Cost (One-Time Onboarding):** Moving from custom single-MOS Excel workbooks to isolated `motor-t-records.zip` packs incurs a **one-time schema mapping and asset packaging cost (`unknown / RC-04` engineer-hours)**, after which per-swap rebuild cost drops to `0` (`<=4` clicks in `Packs` drawer).
- **Formal Step-Level Flow Plan (`L3-SWAP-PACK-INSPECT`):**
  - *Plan:* Execute `1 -> 2 -> 3`; repeat `3` optionally across `#/register`, `#/media`, and `#/home?opsTab=spatial`.
  1. Open `Packs` drawer, load `motor-t-records.zip`. *Exception/Recovery:* Malformed or corrupted `.zip` is rejected cleanly without mutating the currently loaded `eaf` pack; operator retries with valid file.
  2. Confirm `shell-title`, `pack-status-pill`, and `v3.15.0 (cp023)` reflect `MOTOR-T` with `0` EAF row leakage.
  3. Inspect `#/register`, `#/media`, and `#/home?opsTab=spatial`. *Exception/Recovery:* Missing asset thumbnail falls back to labeled wireframe with `0` overlapping badges.
- **Decisions, Cues & Traps:** Confirming active MOS pack before logging counts (cue: `shell-title` + `pack-status-pill` + `v3.15.0 (cp023)`; trap: logging HMMWV defects inside EAF pack).
- **Lanes Behind the Persona:** Motor pool supervisor (**wait point:** weekly roll-up, duration `unsupported / RC-04`); Pack maintainer (**handoff point:** validated `motor-t-records.zip` delivery, C&A `unknown / RC-04`; **fail point:** mismatched `entry_count_convention`, **cause:** manifest count including `manifest.json` instead of assets only, aligned in `cp023`).
- **Three-Class Census (all 5 waste prompts checked: waiting, inventory/piling, transport, overproduction, repetition):**
  - *Waste Prompt Matrix (per-run/cycle count and cost):*
    - *Waiting:* Waiting on pack updates or supervisor sign-off (`unsupported / RC-04`; count: `unknown` updates/month; cost: `unknown` min/month).
    - *Inventory/Piling:* Stacked paper PMCS dispatch logs waiting for transcription (`unsupported / RC-04`; count: `unknown` logs/week; cost: `unknown` min/week).
    - *Transport:* Carrying clipboard/USB between bay bays and dispatch desk (`unsupported / RC-04`; count: `unknown` trips/shift; cost: `unknown` min/shift).
    - *Overproduction:* Exporting redundant fleet summary copies (`unsupported / RC-04`; count: `unknown` exports/week; cost: `unknown` min/week).
    - *Repetition:* Re-building single-MOS spreadsheets per community (eliminated post-migration by isolated MOS packs; residual cost `0` rebuilds/swap).
  - *Breakdowns:* Schema drift between pack manifests (mitigated by `derive_manifest_evidence.py --check-manifest`; count: `unknown / RC-04`; cost: `unknown` min).
  - *Failure Modes:* Cross-pack state leakage -> wrong inventory count (**cause:** un-reset pack store/filter state on swap; **severity:** High, verified `0` leakage in `playwright_loaded_gate.mjs`; frequency: `0` in current build).
  - *Interruptions:* Vehicle dispatch call mid-inspection (`unsupported` timing `~15s`, **post-interruption error consequence:** logging inspection notes against wrong vehicle/pack on resume, per-shift count `unknown / RC-04`).
  - *Load Basis & Happy-Path Flag:* Shared motor pool peak volume `60+` vehicles / `612` rows (unpriced at peak; `RC-04`). Exception share `unknown` (**priced on happy path**).
- **Named Incumbent Benchmarks vs Build-Side Measured Counts:**
  - *Custom Single-MOS Excel Workbooks (incumbent, timings `unsupported / RC-04`):* ~8 clicks, 2 to 4 scrolls, **elapsed lead time:** `unsupported` (unmeasured estimate 2 to 10 min/switch, `RC-04`), **wait share:** `unsupported` (~50% estimate unmeasured), error kind: **rule-based mistake** (formula drift).
  - *UpKeep CMMS (SaaS comparator):* ~4 taps online, elapsed lead time `unsupported`; fails on air-gapped `file://`.
  - *Build-Side Measured (`cp023`):* `<=4` clicks to swap packs, `0` to `1` scrolls (`landscape_844x390` `#/media` wireframe `fully_above_fold: true` on `motor-t`), `0` rebuilds required, `0` EAF leakage, `0` badge overlaps on `motor-t` `#/media` `390x844`, **elapsed lead time:** `unmeasured` (human end-to-end timing pending `RC-04`), **wait share:** `0%` app network wait (`file://` local load).
- **NASA-TLX (6 Subscales, `RC-02` / `RC-04`):** Mental Demand: `unmeasured`; Physical Demand: `unmeasured`; Temporal Demand: `unmeasured`; Performance: `unmeasured`; Effort: `unmeasured`; Frustration: `unmeasured`.
- **Falsification Conditions:** (1) Motor Transport rejects generic MOS-agnostic packs due to mandatory custom screens absent from core schema.
- **Research Commissions:** `RC-01`, `RC-04` (live PMCS swap frequency, dispatch interruption timing, migration effort, exception share, NASA-TLX).
- **Contract:** *Start:* Loaded `eaf-records.zip`. *Loop:* `L3-SWAP-PACK-INSPECT`. *Completion:* `motor-t-records.zip` loaded, `612` rows accessible, `0` EAF leakage, `0` media badge overlaps, `fully_above_fold: true` in landscape. *Cost Bound:* `<=4` clicks to swap, `0` rebuilds, `0` errors.
