# Agnosticism Proof — Motor Transport Round (MOS 3521 / 3531)

One proof round: the EAF inventory tracker's machinery, unchanged,
run over a foreign domain's data — USMC Motor Transport wheeled
vehicles (HMMWV M998 series, MTVR MK23) — from public sources only.
Scratch instance only: a temp copy of the repo under
`/tmp/motort-proof/` with its fixtures replaced and scratch databases
outside the repo's `var/`. The EAF register, the repo's committed
state, and `var/tracker.db` were not modified; this round made no
writes to the repo tree at all. No fix is implemented here; fixes are
stated generically at the end.

## Findings first

The claim mostly holds. The schema, the identity scheme's logic, the
validator, five of the eight derivations, the workbook flavor, the
location tree's shape, and the plate model all ran over Motor
Transport data with no code change and no EAF data leaking into the
results — except where named below. Four EAF-bound defects surfaced,
two of them silent:

1. **The importer seeds EAF programme rows into any register's
   database.** `tracker/importer.py`'s `PROGRAMMES` constant inserted
   the three NAMPSOP 10.31 programme rows ("EAF audit programmes",
   "EAF indoctrination programmes", the MMP board) into the Motor
   Transport database, and the MMP derivation then served them as
   that domain's programme board. Nothing fails; the foreign
   database is quietly polluted with the home domain's programmes.
2. **The importer assembles kits only for a hardcoded list of EAF
   kits.** `KIT_POPULATIONS` names DCP-F83, VIPIR-L204, GM-1, GM-2
   by their exact register strings. The Motor-T register carries a
   named kit population (the HMMWV BII set and its Max Tool Kit);
   the kits table came up empty — kit assembly silently does not
   happen for any kit the constant does not name.
3. **Layer-3 local control numbers are minted with the literal
   prefix `EAF-`.** `identity.assigned_local_number` returned
   `EAF-00066` and `EAF-00067` for the two Motor-T rows that carry
   no part number or NSN, and `assigned_local_number('MT-00099')`
   returns `EAF-00099`. The layering logic is domain-neutral; the
   minted namespace is not.
4. **The location subdivision resolver is written against the EAF
   corpus's text forms.** `tracker/location_tree.py` hardcodes EAF
   register node IDs (Grey Shelf positions, F70 containers, tool
   room, DCP cases) and regexes for that corpus's exact location
   strings (toolbox drawers, GM kit drawer/slot forms, Grey Shelf
   positions, F70 sheet containers). On Motor-T data it derived
   zero nodes. The tree, the queue, and the roll-ups are generic
   (see below); the subdivision-completion step is a per-corpus
   resolver wearing a generic interface.

Two lesser couplings, both prose-shaped rather than structural:

5. **Shortfall classes are keyed on the EAF corpus's note and
   status prose.** The missing-status and awaiting-order classes
   compute from note-text conventions of the home corpus ("Status
   as written: Missing", "AWAITING ORDER = Y"), and the
   reconciliation classes are prefix-matched on the home register's
   `local_status` strings. The class is encoded in prose, not in a
   data field, so a foreign register must adopt the home corpus's
   phrasing or those classes never fire. The generalised classes
   (shipped-zero, required-vs-on-hand) compute from columns and are
   clean.
6. **`noncomputable_populations` knows one population by name.**
   It tests `system_or_kit LIKE '%F-95%'` and returns the PSA Flat
   Top verdict. On the Motor-T instance it returned an empty list
   while 61 of 80 rows carried a numeric requirement with no
   on-hand anywhere — the generic condition, unnamed. The honest
   "non-computable, not zero" verdict exists only for the home
   corpus's population.

And two naming-level residues that do not affect function: the
schema columns `programmes.nampsop_ref` and
`shortfalls.ooma_ref` / `requisitions.ooma_ref` carry the home
domain's system names (NAMPSOP, OOMA/NALCOMIS) as column names over
free-text fields; the MMP derivation's census count keys on
`source_ref LIKE 'Lane A%'` (it returned 0 although the Motor-T
register carries two system-level census rows, because their source
references name technical manuals, not a home-programme lane); and
the workbook flavor's sheet named "MMP Board" carries the home
programme's name onto a foreign domain's surface. The MMP board as
a derivation is a NAMPSOP 10.31 artefact in name; its component
sections (events, dues, programmes) are generic shapes.

## Verdict table

| Component | Verdict | Basis |
|---|---|---|
| Schema (ten entities + supporting tables) | AGNOSTIC-WITH-NEW-DATA-ONLY | Foreign register imported with zero schema change; two column names carry home-domain system names (`nampsop_ref`, `ooma_ref`) over free-text fields |
| Identity (layered scheme) | AGNOSTIC in logic; EAF-BOUND in one literal | All three layers and every refusal rule verified on foreign data (below); the layer-3 minting prefix is the literal `EAF-` |
| Importer | EAF-BOUND | `PROGRAMMES` seeds home-domain rows into any database; `KIT_POPULATIONS` assembles kits only for four named home kits |
| Validator | AGNOSTIC | GREEN (0 errors) on the foreign register; surfaced two authentic identity collisions as findings. One gap: `items.plate_id` is not among the cite-by-ID references checked, so a dangling plate citation on an item row would pass (inert in the home register, where the column is blank; live here, with 62 callouts) |
| Derivation 1 — shortfall diff | AGNOSTIC-WITH-NEW-DATA-ONLY, with EAF-BOUND parts | Column-driven classes compute generically; missing/awaiting classes key on home-corpus note prose; class taxonomy is prefix-matched prose; `noncomputable_populations` is name-bound to F-95 |
| Derivation 2 — nomenclature queue | AGNOSTIC | Queue and summary computed over foreign rows (1 unresolved, correctly listed); the authority-order text is generic in form |
| Derivation 3 — custody / location roll-ups | AGNOSTIC | Tree-only roll-ups over a foreign tree; `holder_of` verified against a scratch custody record |
| Derivation 4 — dues | AGNOSTIC | Calibration and custody-return dues computed on foreign items; the due kinds (calibration, shelf-life, removal-life) stretch over vehicle maintenance without strain |
| Derivation 5 — requisition pipeline | AGNOSTIC | State counts and a computed 17-day lead time from dated state changes on foreign data; the unlinked-awaiting-order count shares derivation 1's prose coupling |
| Derivation 6 — maintenance readiness | AGNOSTIC | One foreign event read blocked (named item), unverifiable (blank on-hand never read as stock), and satisfied, in a single explosion |
| Derivation 7 — MMP board | EAF-BOUND | The board is a NAMPSOP artefact in name; its census count keys on a home-lane source-reference prefix; it served the importer's seeded home-domain programme rows as the foreign domain's board |
| Derivation 8 — plate completeness | AGNOSTIC | Grades and completion modes computed over foreign plates (5 own, 1 none → fill); per-plate anchored-callout counts read `plate_callouts`, which import leaves empty in both domains (anchoring is a later step, not an import product) |
| Workbook flavor (F2) | AGNOSTIC-WITH-NEW-DATA-ONLY | All eight sheets generated from the foreign database, macro-free, values backend-served; one sheet name ("MMP Board") carries the home programme's name |
| Location model | Tree and queue AGNOSTIC; subdivision resolver EAF-BOUND | Finite tree imported from data; exact-name resolution placed 20 of 80 items; queue counted and listed the other 60 with reasons; the import-time subdivision derivation is hardcoded to the home corpus's node IDs and text forms (0 nodes derived here) |
| Plate model | AGNOSTIC | Vehicle TM structure maps one-to-one onto the canonical contract (below) |
| Gate test suite | AGNOSTIC-WITH-NEW-DATA-ONLY | The suite's corpus gates assert the home register's counts and kit populations by design (fixtures are the held corpus); a new domain needs its own gate counts. The machinery tests (validator negatives, fictional paths) are domain-free in form |

## Seed population

80 item rows, 2 brands, 10 locations, 0 shortfall records.
Grades: documented 78, proxy 2. Nomenclature: canonical 79,
unresolved 1. Management classes: bulk 58, instance 21, consumable
1. NSN stated on 78 rows, part number on 76, a numeric quantity
required on 61, a plate callout on 62.

| Population | Rows | Source |
|---|---|---|
| HMMWV end item (M998, NSN 2320-01-107-7155) | 1 | TM 9-2320-280-10-HR title block |
| MTVR end item (MK23, NSN 2320-01-465-2174, TAMCN D01987K) | 1 | TM 11240-OD, Section II data sheet |
| HMMWV repair parts, TM 9-2320-280-24P Figs. 144 / 169 / 333 + Fig. 20 glow plug | 45 | The system's own public RPSTL (figure = plate, item number = callout, QTY = quantity per assembly); the glow plug's figure reference via the federal catalog as republished by SECO Parts |
| HMMWV parts, federal catalog rows | 3 | ABS Defence reference table (hub assembly, generator, and one truncated name carried unresolved as written) |
| HMMWV BII / COEI set | 20 | TM 9-2320-280-10 Appendix B: 18 rows with NSN and Qty rqr, plus 2 assembly rows stating no NSN (the operator's manual itself; the 6 ft air-breathing hose assembly) — the layer-3 identity cases |
| MTVR repair parts | 13 | SECO Parts MTVR listing (NSN + part-number pairs, 11) and marketplace listings graded proxy (2) |

Locations are the finite-tree shape the task prescribed (site →
motor pool bays, tool room and cabinet, parts cage and shelves,
QUADCON container, vehicle stowage), carried as a shape population:
no public source states a specific unit's storage layout, and no
item was placed by invention. The one source-stated placement —
Appendix B's vehicle stowage for BII — resolved 20 items by
exact-name match. The other 60 stand in the location-resolution
queue, all with reason "no location stated in source".

Shortfalls: **no public source states a unit's shortfall, count, or
awaiting-parts facts for this domain, so the seed carries none and
none were invented.** `shortfalls.csv` is a header only. The
shortfall derivation reconciled 0 computed against 0 imported,
agreeing. Vendor stock counts visible in the sources (a supplier's
own shelf counts) are not unit on-hand data and were not carried.

## What ran, and what it returned

- **Import** (temp copy, fixtures swapped): 80 items / 2 brands /
  10 locations / 0 shortfalls. Export from a pristine import
  reproduced all four register CSVs row-for-row identical.
- **Validator**: GREEN, 0 errors, 4 findings — the two authentic
  identity collisions below, the 60-item location queue, and the
  62 callout-carrying rows.
- **Identity collisions, authentic to the sources**: NSN
  5310-01-119-1024 (washer, P/N 2436162) appears at Fig. 144 item 5
  with quantity 16 and at Fig. 333 item 22 with quantity 4 — one
  part, two plates, carried as two records. NSN 5310-00-814-0673
  appears at Fig. 144 item 4 under P/N MS51943-35 and at Fig. 333
  item 21 under P/N MS51943-33, as the manual's text carries them;
  both lines stand as written and the validator reports the shared
  identity key as a finding, exactly as it does for the home
  corpus's collisions.
- **Identity intake** (scratch DB, the repo's own `intake_item`):
  layer 2 accepted with a named target and refused without one;
  layer 3 refused without an assigned number; duplicate local
  number refused; duplicate NSN identity key refused. All
  domain-neutral. The one domain artefact is the minted prefix
  (finding 3).
- **Location behaviour**: 20 resolved (exact-name), 0 derived
  subdivision nodes, 60 queued and counted. One unevenness: rows
  resolved by the importer's exact-name match keep their
  `location_text`; only resolver-resolved rows drop it. The
  canonical-replaces rule is therefore implemented on one of the
  two resolution paths.
- **Derivations over the census data**: shortfalls 0/0 agree;
  nomenclature queue 1 (the truncated vendor-table name);
  roll-ups correct over the foreign tree; dues and pipeline honest
  empty states; plates 5 own / 1 none, all mode "fill".
- **Fictional-path fixtures** (scratch DB only, marked FICTIONAL,
  the repo's own test pattern): a semiannual-service event over the
  M998 end item read **blocked** by a named short item,
  **unverifiable** on the glow plug line (requirement 8, on-hand
  blank — never read as stock), and **satisfied** on a stocked
  line; a requisition's lead time computed as 17 days from dated
  state changes; a calibration due and a custody-return due (Max
  Tool Kit, issued to a fictional 3531 operator) both computed
  overdue against the caller-stated date.
- **Workbook**: generated from the foreign database, eight sheets,
  macro-free.

## Plate model, specifically

Vehicle technical manuals fit the canonical plate contract's shape
without adaptation. The RPSTL's structure *is* the contract's
structure: a figure is a plate, its item numbers are callouts, and
the parts list beside the figure states each callout's NSN, part
number, and quantity. 62 of the 80 seed rows carry a source-stated
callout on that basis. Two RPSTL features the contract must carry,
and does:

- **Usable-on-code variants**: one callout can govern several part
  numbers (Fig. 144 item 6, the control arm, lists four variants
  across CAGEs and usable-on codes). `plate_callouts` keys on
  (plate, item), so each variant is its own anchored row under the
  same callout number.
- **Cross-figure reuse**: one part appears under different callouts
  on different plates (the washer above). Per-plate callout rows
  carry this without special handling.

Hotspot coordinates are blank throughout: no public source states
coordinates, and the contract carries an unanchored callout as a
state, not a defect. The MTVR plate verdict is a documented
negative: the MTVR RPSTL (TM 10629A series) holds 1,112
repair-parts figures per the SEME catalogue, behind a subscription
viewer — the figures exist and are not public, the same verdict
shape as the home programme's Tier D manuals. Grade recorded:
none, mode fill.

## Recommended generic fixes (stated generically; none implemented)

1. **Register data that the importer currently hardcodes should
   ship as register data.** Kit populations and programme rows are
   facts about a register, not properties of the machinery: carry
   them in the register (a kits/programmes section of the
   interchange form) so an import can only ever insert what the
   register it was handed actually contains.
2. **The layer-3 number namespace should be a register-level
   setting, not a code literal.** The minting prefix belongs to the
   domain the register describes; the machinery should read it from
   the register's own configuration.
3. **Shortfall class should be a data field, not prose.** Carry an
   explicit class on shortfall records and a status field (not a
   note-text convention) on items for missing / awaiting-order
   states, so class computation reads columns in any domain's
   register.
4. **Non-computability should be computed generically.** A
   population whose rows carry requirements and no on-hand anywhere
   is non-computable by shape, in any domain; the derivation should
   detect the shape rather than name the population.
5. **Subdivision derivation should be data-driven.** The
   location-tree completion step should read its subdivision
   patterns from register-supplied data (or a generic
   parent–child text grammar), so completing a foreign corpus's
   tree is a data task, not a code fork. Until then, the honest
   behaviour — queue, never force-match — is what a foreign corpus
   gets, and it works.
6. **The validator should check every cite-by-ID column**,
   including `items.plate_id`, so the check set is a property of
   the schema rather than of the columns the home register happens
   to populate.
7. **Resolution should drop the as-written label on every path.**
   Exact-name resolution and pattern resolution should leave the
   row in the same state: canonical reference carried, variant
   dropped, provenance kept.

## Re-proof after fixes (2026-12-19)

Verification pass over the fixed code (repo commits through
`f0dc1ce`: F1–F4, the location rework, and generic fixes 1–7). The
repo itself was not modified — the re-proof ran on a fresh temp
copy under `/tmp/motort-reproof/` with scratch databases outside
the repo's `var/`, and the repo working tree verified clean at
`f0dc1ce` afterwards. No fix was made in this pass; the two minor
observations below are reported as findings only.

### EAF gates, re-run on the fixed code

| Gate | Result |
|---|---|
| Test suite | **75 tests, all passing** (`python3 -m unittest discover -s tests`, ~35 s, offline) |
| Import counts | **1,727 items / 71 brands / 49 locations / 50 shortfalls**, exact |
| Validator | **GREEN, 0 errors**, 209 findings (204 PN + 4 NSN identity collisions carried as evidence, 1 location-queue finding; the S2 report's 208 counted collisions only — the queue finding arrived with the location rework) |
| Shortfall reconciliation | **50 computed = 50 imported, agree**, by class: shipped-zero **3**, count-vs-design **7**, missing-status **22**, awaiting-order **18** |
| Nomenclature queue | **669** (668 loose + 1 unresolved) |
| Location model | 1,047 items resolved to tree nodes; tree 463 nodes (49 register + 414 derived); **resolution queue 680**, all "no location stated in source"; 0 resolved rows retain a verbatim location label |
| Canonical-replaces (nomenclature) | 1,058 canonical rows, **0** also carrying an as-written variant; the 669 as-written-only rows are exactly the queue |

### Motor-T re-proof, per fix

Data prep, disclosed: the Motor-T register was carried in the
current interchange form — `items.csv` gained `status` and
`record_kind` columns (the two end-item rows marked `system`, per
the seed's own "system-level rows" designation), the header-only
`shortfalls.csv` header migrated to the renamed form
(`external_ref`, `class`; zero data rows), and `settings.csv`
(prefix `MT-`), `kits.csv`, `programmes.csv`, and a header-only
`subdivisions.csv` were authored as Motor-T register data. Plates
and sources fixtures are the original round's. Import reproduced
**80 / 2 / 10 / 0** and the validator ran **GREEN (0 errors, 4
findings)** — the same two authentic collisions, the 60-item
location queue, and the 62 callout rows as the original round.
Export from a pristine import reproduced all four register CSVs
row-for-row identical.

1. **Kits and programmes register-carried — CLEARED.** The kits
   table assembled from the Motor-T `kits.csv`: KIT-MT-24P with
   45 members, KIT-MT-BII with 20. The programmes table holds
   exactly the two Motor-T register rows; no EAF programme is
   seeded into the foreign database.
2. **Identity namespace from the register — CLEARED.** The two
   layer-3 BII rows minted **MT-00066 / MT-00067** from the
   register's own `local_number_prefix` setting. No `EAF-`
   literal exists in the minting path.
3. **Shortfall classes on data fields; shape-based
   non-computability — CLEARED, one count-semantics note.**
   Missing and awaiting-order classes read the item `status`
   column; two FICTIONAL Motor-T rows (`status` missing /
   awaiting_order) fired those classes in the foreign database.
   `noncomputable_populations` no longer returns an empty list:
   it names both requirement-carrying populations (TM
   9-2320-280-24P and BII/COEI), covering the 61
   numeric-requirement, blank-on-hand rows the original round
   counted (41 + 20 by population). Note: the reported per-
   population `rows` figure is the population's total rows (45
   for the -24P population), not the requirement-carrying subset
   (41) — detection and naming are correct; the count semantics
   are population size.
4. **Programme board generalized — CLEARED.** The census count
   reads `record_kind = 'system'` and returned **2** for the
   Motor-T register (the original round returned 0). The board
   serves the register's own programmes, and the workbook sheet
   is now named "Programme Board" — the "MMP Board" sheet name
   no longer reaches a foreign surface.
5. **Subdivision derivation data-driven — CLEARED.** No EAF node
   IDs or corpus regexes remain in `location_tree.py` or the
   importer; rules load from `fixtures/subdivisions.csv`. With a
   header-only Motor-T rules file, import derived 0 nodes and
   queued honestly. Positive test: one subdivision rule carried
   as Motor-T register data (a Bin pattern under Parts cage —
   Shelf A) plus one FICTIONAL item located "Parts cage — Shelf
   A — Bin 3" derived the node `LT-PARTS-CAGE-SHELF-A-BIN-3` in
   the foreign tree, resolved the item to it, and dropped its
   verbatim text.
6. **Validator covers `items.plate_id` — CLEARED.** The
   reference set now includes `items.plate_id → plates`; a
   scratch copy with one item's `plate_id` set to a nonexistent
   plate produced the validator error "dangling reference: items
   3 cites missing plates PLT-DOES-NOT-EXIST". The 62 genuine
   Motor-T citations validate clean.
7. **Verbatim label dropped on every resolution path —
   CLEARED.** All 20 exact-name-resolved Motor-T rows carry a
   node reference and no retained `location_text` (the original
   round's unevenness is gone); the subdivision-resolved
   FICTIONAL row behaves identically, as do all 1,047 resolved
   EAF rows.
- **Schema renames — CLEARED.** `programmes.governing_ref`,
  `shortfalls.external_ref`, `requisitions.external_ref`; no
  `nampsop_ref` or `ooma_ref` column survives in schema or code.

### Verdict table, before → after

| Component | Before | After |
|---|---|---|
| Schema | AGNOSTIC-WITH-NEW-DATA-ONLY (two domain-named columns) | AGNOSTIC |
| Identity (layered scheme) | AGNOSTIC in logic; EAF-BOUND minting literal | AGNOSTIC |
| Importer | EAF-BOUND (seeded programmes; four named kits only) | AGNOSTIC |
| Validator | AGNOSTIC, `plate_id` unchecked | AGNOSTIC, full reference coverage |
| Derivation 1 — shortfall diff | Column classes generic; prose-keyed classes and name-bound non-computability EAF-BOUND | AGNOSTIC (count-semantics note on non-computable populations) |
| Derivation 7 — programme board | EAF-BOUND (Lane A census key; seeded board) | AGNOSTIC |
| Workbook flavor | AGNOSTIC-WITH-NEW-DATA-ONLY ("MMP Board" sheet) | AGNOSTIC |
| Location model | Tree/queue AGNOSTIC; subdivision resolver EAF-BOUND; label-drop on one path only | AGNOSTIC on all three |
| Plate model | AGNOSTIC | AGNOSTIC (citations now validator-guarded) |
| Derivations 2, 3, 4, 5, 6, 8 | AGNOSTIC | AGNOSTIC (unchanged, re-verified in suite) |

### Minor findings from this pass (reported, not fixed)

- **`tracker.cli import` is not idempotent over an existing
  database.** Run against an already-imported `var/tracker.db`
  it raises `sqlite3.OperationalError: table brands already
  exists`. From a clean state the import reproduces the register
  counts exactly, so no gate fails; a re-import workflow must
  delete the database first, and nothing in the CLI says so.

## Method note

Sources were public web only: the HMMWV RPSTL and operator's
manual (public PDFs and a public transcription), TM 11240-OD for
the MTVR end item, and federal-catalog data as republished by
parts houses (graded documented where the republication carries
catalogue data and manual references, proxy for marketplace
listings). The MTVR RPSTL itself is not public in full text; that
is recorded as a verdict, not worked around. Quantities are the
manuals' own (RPSTL quantity per assembly; Appendix B quantity
required per vehicle); no on-hand, custody, or shortfall figure
appears anywhere in the seed, because no public source states one
for any unit.
