# EAF Inventory Tracker: Design Plan (draft)

Status: settled. The decisions in §2 are recorded in their settled form and govern the build; the steps in §3 are the build order they authorize.
Executor: unclaimed (set at adoption; the adopting lane writes itself in before its first edit).

## Findings the design rests on

- The assembled register (`register/`) holds 1,727 item rows, 71 brands, 49 locations, and 50 shortfall records, all provisional, all traced to lane-file statements or held records. Held populations are the bulk; census systems without item data stand as system-level rows whose enumeration settles gated-side.
- The corpus proves the workflow gaps the system must close: a shortfall set with no link to any requisition (batch 2 §8.7); an order tracker with no requisition number, order date, or lead-time field (batch 2 §1.1); three records of the same tool-room stock agreeing on 1 of 9 items (batch 2 §8.2); a nomenclature queue of 669 rows; etched tool-control numbers that collide inside one sheet (batch 2 §3).
- The architecture is settled by the research plan §5A and is not re-decided here: one cite-by-ID registry as data, one backend computing every derivation, frontend flavors as renderings only, optional capabilities behind adapters with declared dependencies and degradation rules, a validator that treats dangling references, duplicate definitions, and stale verifications as gate errors. The pattern is the SE checklist generator's §13 registry discipline and the NAVOSH one-backend lesson.
- Lane H's survey sets the data-model templates: Snipe-IT's object split (assets, accessories, consumables, components; checkout to a person, a location, or another asset, which gives containment) and ERPNext's warehouse tree for locations. ELMS (the DPAS successor) confirms the domain shapes at government scale: authorized stock levels, Sets Kits and Outfits (SKOs), requisition and in-transit tracking. No surveyed product ships a clickable indoor floor plan; the spatial view is a hand-authored SVG index over the location tree, not a purchased feature.
- Personas are settled (`personas.md`, 9 personas including the Gated-Side Operator and the External Custody Holder boundary). Every view below names the personas it serves; a view serving no persona is cut.

## Repository layout (proposed, not created)

Proposed name: `eaf-inventory-tracker`, a new self-contained repo. It runs from its own tree alone; the research folder's register is imported as its seed fixture set at creation, then the repo's registry is the living copy.

```
eaf-inventory-tracker/
  registry/            cite-by-ID data files (JSON), one file per entity class
    items.json  kits.json  locations.json  brands.json
    custody.json  requisitions.json  maintenance-events.json
    plates.json  sources.json  programmes.json
  backend/             the one backend: derivations only, no rendering
    derive/            shortfall, rollups, dues, readiness, queue modules
    api/               served shapes the flavors consume
  validate/            cite-by-ID validator (dangling refs, duplicate
                       definitions, stale verifications = gate errors)
  flavors/
    web/               web app + spatial map (SVG index; 3D via adapter)
    workbook/          generated macro-free workbook views
    print/             print forms (SE checklist form rules)
  adapters/            optional capabilities, declared deps + degradation
    renderer3d/  spreadsheet-writer/  barcode/
  fixtures/            the held corpus as test fixtures (register export,
                       shipping set, F70, MISC, F-95, SE kits, batch 2)
  tests/               derivation tests over fixtures; fictional data only
                       where fixtures do not reach, marked as such
  handoff/             the §1A package: spec, data model, registry export,
                       rebuild verification
```

## Entity model

Every entity's fields are drawn from the register's columns and the lane evidence; the source is named per entity. Provenance fields (`basis_class`, `verification_status`, `settled_by`, `source_ref`) ride on every row of every entity, per the research plan §4 evidence discipline. Provisional is a data state, never a schema variant.

| Entity | Fields | Source in the research |
|---|---|---|
| Item | id; name_as_written; canonical_name; nomenclature_state (canonical/loose/unresolved); management_class (instance/bulk/consumable); part_number; nsn; brand ref; system/kit ref; location ref; qty_required; qty_on_hand; qty_shipped; reorder_point; other_qty_records; plate ref; callout_no; hotspot | Register items.csv columns; management classes per research plan §5 |
| Kit / Set (SKO) | id; name; parent system; member item refs each with qty_required; container location ref | SE package kits (DCP-F83, VIPIR-L204); GM-1/GM-2; F-95 kits; ELMS SKO shape (Lane H) |
| Location | id; name; parent ref; level (site, building/bay, container, shelf, box, position); indoor/outdoor | Register locations.csv; ERPNext warehouse tree (Lane H); Lane H location model (site to position, deepest level the source states) |
| Brand | id; as_written; canonical_name; class; sectors served; government channels; civilian channel; tool-control lines; held items | Register brands.csv; Lane G + batch 2 §8.6 |
| Custody Record | id; item instance ref; holder (person or unit); issue date; due date; return date; state | NAMPSOP 10.17 custody and 10.12 TCP; ToolHound issue/return record shape (Lane H); persona 2 and 9 evidence |
| Requisition | id; item ref; qty_required; qty_on_hand_or_shipped; qty_short; state (identified, awaiting order, ordered, in transit, AWP, received); need date; dated state changes; OOMA/NALCOMIS reference | Research plan §5 Shortfall shape; HAZMAT tracker states (whose missing dates and references are the design input); NAMP Ch. 9 Material Management; DD 1348 (online pass Lane E) |
| Maintenance Event | id; end item ref; procedure ref (e.g. M31 182-day Card 3); requirement links (item refs with quantities); state (planned, blocked, in progress, complete); staged versus consumed record | Research plan §5: pre-maintenance readiness explosion, in-maintenance issues/returns against the event, post-maintenance diffs feeding shortfall, requisition, AESR and SRC updates as drafts personas confirm |
| Diagram / Plate | id (plate_id); end item ref; source grade (own IPB / analogue IPB proxy / unit photo); source document ref; image asset ref; callouts (item ref, callout_no, hotspot coordinates); verification_status; settled_by | BAK-12 and E-28 IPB figure/index pattern (online pass Part 2); register README plate table |
| Source Document | id; title; kind; provenance; which rows cite it | Register source_ref discipline; SE §13 cite-by-ID pattern |
| Programme / Audit | id; NAMPSOP reference; contents (e.g. MMP board items); audit programme ref | Lane A §3A: nine indoctrination programmes (§10.31.3.1), Figure 10.31-2 audit programmes, MMP contents (§10.31.4.7j), AESR 4790/27A, TD kits 4790/24A, SRC cards 4790/28A, METCAL |

### The plate rule (explicit, per §1A)

Diagram/Plate rows follow the two-sided rule without exception. Proxy plates (analogue IPBs) and photo plates are provisional data. The actual manuals and IPBs applied inside GenAI.mil replace them plate-for-plate as a data operation: same `plate_id`, callouts re-anchored to the real blueprint, no redesign, no schema change. The provisional-plate report (which systems hold only proxy plates, only photo plates, or none) is part of the register README and ships in the handoff package as gated-side work. In the current register, no item row carries a callout, because no held source states one; the tracker must not manufacture callouts to fill the view.

## Backend derivations (the backend does all of this; flavors render)

1. Shortfall diff: qty_required against qty_on_hand, by item and by location; the generalised Qty = 0 view. Reproduces the register's 50 shortfall records from the fixture corpus.
2. Nomenclature states and the resolution queue, worked in authority order (system documents, NSN/WSDC listings, OEM catalogues, brand register). Queue size on the fixture corpus: 669.
3. Custody and location roll-ups: contents of any location, holder of any instance, containment (kit inside container inside bay) via checkout-to-asset.
4. Dues: calibration due (METCAL), shelf-life due, removal-life due (SRC 4790/28A life used).
5. Requisition pipeline states, with lead time computed from dated state changes, never a typed field (persona 4's design pressure).
6. Maintenance Event readiness: requirement links exploded against on-hand by location; the event reads executable, or blocked by named items (the June zero-shipped M31 rollers are the worked example of a block visible ahead).
7. MMP board contents per §10.31.4.7j.
8. Plate completeness: which end items carry own-source plates, proxy plates, photo plates, or none.

## Views (each names the personas it serves)

| View | Personas |
|---|---|
| Register by system | All personas |
| Register by location / container | 2 Tool Room Custodian, 3 Work Center Supervisor |
| Shortfall and on-order | 4 Material Control, 5 Maintenance Control |
| Maintenance-blocked (names the blocked procedure and the blocking items) | 1 Maintainer, 5 Maintenance Control |
| Plate view: select a part, see it highlighted on its plate; select a callout, land on the parts-list row | 1 Maintainer, 3 Work Center Supervisor |
| Spatial map: 2D SVG index over the location tree (garage bay indoors, shipping containers outdoors); 3D as a detail level via the renderer adapter | 2 Custodian, 3 Supervisor, 7 Section Chief |
| Due list: calibration, shelf-life, removal-life | 6 QA / Programme Auditor, 3 Supervisor |
| MMP board | 6 QA, 7 Section Chief |
| FOD walk-down log and 90-day trending | 6 QA, 3 Supervisor |
| Provisional report (the gated-side work list, including the provisional-plate report) | 8 Gated-Side Operator, 7 Section Chief |
| Nomenclature resolution queue | 6 QA, 8 Gated-Side Operator |
| Audit views (programme state against Figure 10.31-2) | 6 QA |
| Print forms (TCP shortage list form, count sheets) | 2 Custodian, 1 Maintainer |
| Generated workbook views (macro-free) | 7 Section Chief, 8 Gated-Side Operator |

## Platform decision, priced three ways

The §1A constraint governs: whatever is built here must be re-done or re-hosted inside GenAI.mil on the gated side, so the durable deliverable is the registry, the data model, and the derivations; any running code here is a prototype proving them.

**(a) Macro workbook.** Lowest build cost; one editor at a time; version drift across copies is the failure mode the corpus already exhibits. Macros are commonly blocked on government machines, so the workbook flavor that depends on them is likely dead on arrival gated-side; a macro-free workbook cannot compute the derivations, so the workbook alone means the derivations live nowhere. Price: cheapest to build, most expensive to own, and its working form does not survive the gate.

**(b) Web app.** Multi-user, entry validation (duplicate control numbers refused at entry), print forms, the spatial map and plate view in one surface. Costs: hosting and access on the gated side are unknown and CAC-gated authorities are out of reach from here; the app built here must be re-hosted there, so the app itself is not the deliverable, the spec and data model are. Price: highest build cost, and the cost is paid twice (prototype here, rebuild there) unless the gated side adopts the stack.

**(c) Hybrid.** The canonical register as data plus the one backend now; generated macro-free workbook views and print forms as the working surfaces now; the web app flavor added when the register outgrows generation, rendering the same backend derivations. Matches §5A exactly: flavors are renderers, so adding the app later changes no data and no derivation. Price: the registry and backend are built once and are the deliverable under every outcome; each flavor is priced separately when it is built.

**Recommendation: hybrid (c).** Basis: §1A makes the data and derivations the only durable deliverable; §5A already fixes the architecture that makes flavors interchangeable; the workbook's macro form is the one option the gated-side constraint likely kills outright. The decision itself is the reserved decision priced in §2.

## Bounded discovery (open decisions the record does not answer)

Five questions, in dependency order. Each carries its options and a recommendation. Items the record already settles are listed as defaults after the questions and are not asked.

**Q1. Platform form: workbook, web app, or hybrid?** (The reserved decision; the pricing above feeds it.)
Options: (a) macro workbook; (b) web app; (c) hybrid.
Recommendation: (c) hybrid, for the §1A and §5A basis stated above. Everything downstream (which flavors are built first) depends on this answer, so it comes first.
**Settled: (c) hybrid — registry + backend first, flavors priced separately.**
**Refinement:** the durable core is **one database**, not a set of data files — a single durable database holding the registry, with **workbook exports generated from it**, on the Steam programme's shape (one backend, one database, frontends as consumers). The register CSVs assembled in the research phase are the database's import source and its interchange form, not its storage form. Storage technology is an S2 decision under the §1A constraint (the database must travel in the handoff package and rebuild gated-side with no hosted service), which prices a single-file embedded database first.

**Q2. What keys an item that has no part number?**
106 F70 rows and most batch-2 rows carry no part number; etched tool-control numbers collide inside a single sheet (0726 four times), so they cannot serve as keys as written.
Options: (a) tracker-assigned local control numbers at intake, with duplicates refused at entry; (b) composite key of location plus description; (c) leave such items unkeyed until the gated-side Tool Control Manual settles their numbering.
Recommendation: (a). Persona 2's design pressure is explicit: the system must refuse duplicate control numbers at entry. A composite key breaks the first time an item moves location, which the corpus shows items doing (batch 2 §8.4 relocation pointers).
**Settled, in layered form:**** identity resolves in layers — (1) the real part number / NSN where one exists; (2) a graded commercial-equivalent number where the item is a commercial product, recorded as an equivalent naming what it stands in for (the Lane G discipline; the corpus carries these already, e.g. the GM Toolkit's maker numbers on all 398 rows, Makita model numbers, Kessler numbers); (3) a tracker-assigned local control number, duplicates refused at entry, for what neither layer reaches. Etched tool numbers remain attributes throughout, collisions recorded, never keys.

**Q3. Are hotspots anchored on proxy and photo plates on this side, or only on the gated side?**
Hotspot coordinates are geometric: coordinates picked on a BAK-12 plate do not transfer to the M31's own IPB plate when it replaces the proxy plate-for-plate. Callout numbers may transfer where the analogue's figure/index structure parallels the target's; no held source states any item callout today.
Options: (a) anchor hotspots on proxy/photo plates now, re-anchor gated-side; (b) carry plate assets and grades now, anchor callouts and hotspots only when own-source plates land gated-side; (c) anchor only the one own-source public family (lighting, 51-50AAA-2) now, defer the rest.
Recommendation: (b), with (c)'s lighting exception if one worked example is wanted early. The plate-for-plate replacement rule makes the plate asset and its grade the durable data; geometry is the one part that does not survive replacement, so spending it on proxies buys rework, not progress.
**Settled, in expanded form:** build the plate layer here as far as held and public sources reach — the unit's own M31 photos and the equivalents available online are worked, not merely carried — and make the durable deliverable a **canonical plate contract**: the plate schema, callout conventions, hotspot coordinate form, and view behavior, written so the gated side knows the remainder exactly and completes it in one of three named modes: **fill** (supply the missing plates, callouts, and geometry the contract specifies), **mimic** (replicate the contract's pattern for systems this side never plated), or **redesign** (replace provisional plates under the same contract when the real IPBs land). Every provisional element carries its grade; geometry anchored on proxy or photo plates is marked provisional geometry, expected to be re-anchored, and the contract states that plainly rather than letting it pass as settled.

**Q4. Repo name and hosting?**
Options: (a) a new private GitHub repo under the proposed name `eaf-inventory-tracker`; (b) a local-only workspace repo, published later; (c) fold the tracker into the SE checklist generator repo.
Recommendation: (a). §5A requires a self-contained repo created at plan adoption; (c) violates self-containment (the SE repo's run path must not become the tracker's), and (b) defers the collaboration and backup properties the programme's other repos already rely on.
**Settled: (b) local-only repo, publish later** (against the recommendation). S2 creates the repo with no remote; self-containment is unaffected, and publishing is a later decision, not a build step.

**Q5. How is the gated-side handoff verified?**
The §1A deliverable is a self-contained package the gated side rebuilds from, in a clean context, without this side's corpus at hand.
Options: (a) scripted verification: fresh clone, fixture set inside the package, validator and derivation tests green, provisional report emitted; (b) a manual checklist verification; (c) both.
Recommendation: (a). A checklist verifies that steps were performed; the scripted rebuild verifies the package is sufficient, which is the property the gated side actually depends on. The held corpus as fixtures makes the check concrete: the rebuild must reproduce the register's counts and its 50 shortfall records.
**Settled:** the handoff package is a **zip in Google Drive**, on the Support Equipment and NAVOSH package precedent, and it **must contain everything needed to build from cold context** — spec, data model, canonical contracts, registry export, fixtures, and verification scripts — with the scripted clean-context rebuild (option (a)) run against the zip's contents alone as the acceptance test. Package home: the USMC Drive folder `EAF & M31` alongside the M31 deck, unless directed otherwise at packaging time.

**Defaults declared (settled by the record, not asked):** registry held in one durable database (Q1 refinement), its records cite-by-ID per the SE §13 precedent (§5A), with CSV/JSON as the import and interchange form; personas as written in `personas.md`; management classes instance/bulk/consumable; the two-sided model with provisional as a data state; the backend computes all derivations and flavors only render (sole carve-out: arithmetic over backend-served data); generated workbook output is macro-free; analogue data is fenced and never merged into target-system rows.

## Implementation steps

Serial prefix (each step gates the next):

- **S1. Decisions.** The commissioning authority answers Q1 (platform) and Q2 to Q5, or adopts the recommendations. Gate: decisions recorded in this plan; no build starts before S1.
- **S2. Repo and registry.** Create the repo (Q4), import the assembled register as the seed registry, write the schemas for the ten entities, build the cite-by-ID validator. Gate: validator green on the imported register (no dangling brand or location refs, no duplicate ids, provisional states intact); the import reproduces the register counts exactly (1,727 / 71 / 49 / 50).
- **S3. Backend derivations.** Implement the eight derivations as backend modules over the registry. Gate: derivation tests over the held-corpus fixtures reproduce the known results (50 shortfall records including the three zero-shipped lines and the DCP diffs; nomenclature queue 669; the three-way tool-room divergence carried as three records, never averaged).

Parallel fan-out (after S3; the four flavors are independent of each other, counts independent, each renders only backend-served derivations):

- **F1. Web flavor and spatial map.** Web app surfaces plus the 2D SVG location index; the 3D renderer behind its adapter with the 2D index as the degradation path. Gate: every view names its personas; the map is an index into the register (geometry carries register ids; the register is the single source of truth).
- **F2. Workbook flavor.** Generated macro-free workbook views from the backend. Gate: generation is reproducible from the registry alone; no macros anywhere in the output.
- **F3. Print flavor.** Print forms under the SE checklist form rules (TCP shortage list, count sheets, issue/return forms). Gate: forms carry only backend-served data; a form field the backend does not serve is dropped, not invented.
- **F4. Plate pipeline.** Plate assets ingested and worked with source grades (BAK-12 and E-28 proxy plates, lighting own-source plates, the unit's M31 photos and other held photo plates read as images in this step); callouts and hotspots anchored where a source supports them, graded provisional where the plate is proxy or photo; the **canonical plate contract** authored as a package document (schema, callout conventions, coordinate form, view behavior, and the fill / mimic / redesign completion modes for the gated side). Gate: no item claims a callout no source states; the provisional-plate report regenerates from the registry and names, per system, which completion mode the gated side applies.

Closing step:

- **S4. Handoff package and rebuild verification.** Assemble the §1A package (spec, data model, registry export, this plan, the provisional report including the provisional-plate report) and run the Q5 verification. Gate: a clean-context rebuild from the package alone reproduces the registry, the derivations, and the reports. The programme's public side ends here; actual inventory is populated once, gated-side only.
  **Sample data:** the package carries sample data from **both** MOS populations — the EAF register and the Motor Transport proof population — on the SE package's NAN-4 precedent (a worked example dataset shipped inside the package so a cold reader sees the system running on real-shaped data). The two samples are the package's living proof of agnosticism: the gated side can build either, watch the same machinery serve both, and use the pair as the pattern for any further MOS. Samples are labelled sample data in the package, distinct from the unit's actual inventory population, which remains gated-side only.
  **No generated PDFs in the package:** the sample data itself is what the package shows — the fixture data is the demonstration. Generated output (PDF or otherwise) is not package content. **The web application is the designated generation flavor** (settled at the frontend lockdown, on the exploration round's merge selection); the workbook and print flavors stand as renderings of the same backend derivations under the design language's degradation rule, and the backend does not hard-couple to any one flavor's generated output.

## Out of scope

Carried over from the research plan §7, unchanged:

- No tracker is built under the research plan itself; this design plan's own steps are the build path, and they start only at adoption.
- Shortfalls are extracted and designed for as evidence; nothing is ordered from this side.
- OOMA/NALCOMIS is worked from public and local sources only; no CAC-gated access, and gated data is never requested back (counts and verdicts only).
- Actual inventory is populated once, gated-side only. This side's register is an evidence base, not the unit's inventory.
- No edits to the held source sheets; the register and the tracker carry as-written values, and corrections are data operations with provenance, never silent rewrites.
- Boundary populations stay boundary: MATCALS, ARFF, refuelling, ATC, salvage, BAK-12/E-28 and SALS-J as unit requirements. Analogue systems appear as fenced proxy data only. F2ME is an acquisition record, not holdings.
