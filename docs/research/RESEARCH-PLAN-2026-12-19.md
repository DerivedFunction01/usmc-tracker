# EAF Inventory Tracker — Research and Design Plan

Findings first: the tracker problem is already visible in the files on hand, and
none of them agree on a schema. The June 2026 shipping invoices
(USMC / Shipping / June 2026, documents 1016-1020 and 1032) are M31 parts
lists in the form Line | Part No | Name | Qty Shipped, 99 lines in 1016
alone, part numbers in the 3596AS family, with Qty Shipped of 0 on real
lines (1016 lines 2-4: roller assemblies) — a shipped quantity of zero is a
shortfall that somebody has to order, and nothing in the sheet records that
anybody did. F70.xlsx is the opposite shape: 13 sheets, apparently one per
container or kit, Nomenclature | Qty only, no part numbers at all — augers,
auger bits, stake drivers, drills, hand tools. MISC.xlsx is a third shape:
PN/SN | NOMEN | QTY, 80 rows, quantities as free text ("150FT"). The SE
checklists (DCP-F83, VIPIR-L204) are a fourth shape and the best one:
per-asset derived lists of tools, consumables, and replacement parts, each
item tied to the procedure step that consumes it. The M31 deck is a fifth:
maintenance steps that consume named parts (fuel filter, oil filter, tapes,
rollers) whose public part data had to be cross-checked against civilian
equivalents. The eventual goal is one tracker that absorbs all five shapes.
This plan is the step before building anything: establish what EAF actually
uses, from public sources, then sketch the system that inventory implies.

## 1. Question and definitions

**Question:** What equipment, handheld tools, and support equipment will an
EAF section (MOS 7011, MWSS) likely hold, use, consume, and have to reorder —
and what tracker shape does that population, plus the ordering workflow
around it, actually require?

**Two products, in order:**
1. An equipment register: every likely item, graded by evidence (see §4),
   grouped by system and duty cluster, with part number / NSN where public
   sources give one.
2. A system sketch: entities, fields, and views for the tracker, plus a
   priced choice among three forms — a single structured workbook with
   macros/scripts, a web app, or a hybrid (one canonical register file,
   generated sheets and print forms) — decided from the register and the
   workflow, not before them.

**Population is closed, not open-ended.** The census is the EAF job itself,
reconstructed from its promulgating documents (§3, Lane A). Items enter the
register only through a named lane with a stated basis. Nothing enters
because it "seems useful."

**Authoritative boundary, stated once:** OOMA / NALCOMIS is the system of
record for naval aviation maintenance administration, and the IMRL /
AMMRL is the official support-equipment allowance and inventory listing
inside that world. Any tracker built here is a local readiness and
shortfall tool that shadows those systems; it does not replace them, and
the sketch must say, field by field, which fields are copies of an
OOMA/NALCOMIS or IMRL fact and which are local-only (physical count,
container location, order-needed flag).

## 1A. Two-sided execution — public prototype here, actual sources on the gated side

This programme runs exactly as the SE checklist programme ran, and for
the same reason: everything on this side rests on publicly available
sources, and the finished prototype is taken into the gated
environment (GenAI.mil) where the actual sources live. The plan and the
prototype are designed around that seam from the start:

- **Anticipation has a ceiling, and the ceiling is priced in.** Public
  research can establish the population's shape, the schema, the
  workflow, and a proxy-graded first register. It cannot establish the
  unit's actual holdings, actual allowances, or the gated documents'
  contents, and it will not pretend to: F2ME (§3) is the standing
  example of a real thing public sources cannot settle.
- **Provisional is a data state, not a footnote.** Every register row
  carries `verification_status` (`provisional` or `verified`), its
  basis class (§4), and a `settled_by` field naming the actual source
  that would settle it. A row built from public or proxy evidence is
  provisional by construction. The provisional report — count and list
  of provisional rows, by cluster — is a standing output of the system,
  and it *is* the gated-side work list.
- **Upgrading is a data operation, never a code or schema change.** On
  the gated side: actual values replace provisional ones, gated
  documents fill the fields public sources left empty, `settled_by` is
  recorded, and the check re-runs until the provisional report contains
  only rows accepted as permanently provisional. The schema,
  views, and print forms built here must not need to change when that
  happens; if a design choice would force a rebuild on the gated side,
  it is defective here.
- **Code and data move independently.** Gated material lives only in
  data files (the register and its intake files). Nothing built on this
  side learns, embeds, or depends on gated content, and no gated
  content is requested back to this side — what returns, if anything,
  is counts and verdicts (provisional rows remaining, clusters closed),
  never the gated data itself.
- **The handoff is a self-contained package, on the SE model.** The
  deliverable that crosses is one package: the register as plain data
  (CSV / JSON / Markdown, plus a generated workbook view), the schema
  and governing rules as present-tense documents, the intake manifest
  (§1B), and the skill set of §4 in skill form — written for a cold
  reader, with no reference to any conversation, workspace, or
  tooling outside the package. A maintainer, or an assistant on the
  GenAI.mil side, picks the system up from the package alone. The
  package is verified the SE way before it ships: a clean context,
  given only the package, rebuilds the prototype outputs from it.
- **The prototype proves the mechanism, not the holdings.** Validation
  on this side runs on the held and public fixtures (shipping invoices,
  SE kits, F70 / MISC) and on clearly marked fictional test data where
  a form needs exercising beyond what the fixtures hold. A green
  prototype here proves the system works; it says nothing about the
  unit's actual inventory, and no output from this side will be worded
  as if it does.

## 1B. Source intake manifest — what the gated side supplies

The register's other half is a manifest of the actual sources to be
applied inside the gated environment, one entry per cluster, each
naming what it replaces. Draft form, completed by the research pass:

| Actual source (gated side) | Settles / replaces |
|---|---|
| The activity's IMRL extract | Allowance and on-hand rows for SE end items; promotes the Lane B/C SE rows wholesale |
| Unit inventory sheets and AESR Inventory Records (OPNAV 4790/27A) per end item | Actual holdings, serials, custody states; the `held` class stops resting on the few sheets held here |
| Work-centre Tool Control Manuals and container inventories | Lane D tool rows, per container, replacing step-derived anticipation |
| The actual technical manuals and IPBs (51-5FAA set, 51-60A set, lighting set, 17-1-125 in full) | Part numbers, consumables, PM periodicities, removal lives; the Lane B tier C/D verdicts close; and the real blueprint plates replace the provisional proxy/photo plates in the Diagram entity, plate-for-plate, closing the visualization gap as a data operation |
| The unit's F2ME programme file or fielding record, if any | Whether the SBIR F2ME family (Family of Foreign Object Damage Mitigation Equipment, topic N192-049) has reached this unit; the public side is settled (plan §3, Lane A) |
| Requisition and awaiting-parts history (OOMA / NALCOMIS extracts) | The shortfall workflow's real states and lead times; Lane E stops being a map and becomes measured |
| Unit Required Publications list, current edition | The Lane A census, re-cut exact as the manuals register was |
| The Geoprobe record: model, configuration, serial (unit inventory or machine nameplate) | The matting cluster's unit-attested Geoprobe holding; replaces the commercial-line anticipation in Lane G §2.20 |

## 2. What is already on hand (no searching required)

Read first, before any online pass. Each source is graded in §4's ladder
when it is used.

| Source | What it gives the register |
|---|---|
| Shipping invoices, USMC / Shipping / June 2026 (1016-1020, 1032; PDF + XLSX + TSV) | M31 shipped-parts population with real part numbers and quantities; Qty Shipped = 0 lines are the seed shortfall list. Sample read for this plan: `source-samples/ship-1016.xlsx`, `ship-1016.tsv` |
| F-95 inventory (unit-supplied; `source-samples/F-95_inventory.xlsx`) | PSA Flat Top matting at item level: 35 part-numbered rows (1,404 full panels, anchoring system, installation and pull-test kits, Makita tool layer), Qty populated, O/H blank — the matting cluster's first held population (Lane F §6A) |
| F70.xlsx, MISC.xlsx (USMC / Spreadsheets & Calculations) | The scattered-sheet problem in miniature: container-style tool lists with no part numbers (F70, 13 sheets), and a mixed PN/SN list with free-text quantities (MISC, 80 rows). Sample read: `source-samples/F70.xlsx`, `source-samples/MISC.xlsx` |
| SE checklist package (DCP-F83, VIPIR-L204, NAN-4, template) | The governing form for kit-derived lists: inventory of record per kit, replacement parts derived from inventory by part number, tools admitted only where a procedure step calls for them. Its registries are a worked example of the item-master shape the tracker needs |
| M31 deck + cross-check register | M31 Card 3 maintenance steps and the parts they consume; civilian-equivalent verdicts (Deutz BF4L 2011 filters and supersessions) with the rule that a wrong-family equivalent never carries a fitment implication |
| EAF manuals register (unit list of 34) | The required-publications census: which system families the unit is officially tied to (M31 set, AM-2 set, lighting set, NAWCADLKE 00xx EAF series), and the availability verdict per title (1 of 34 public in full, 26 with no public trace) |
| M31 public inventory (the M31 maintenance research report) | The proxy method worked once, end to end: M31 itself is not public, its analogues are (BAK-12 / MAAS technical orders, E-28 manual), plus the WSDC ARN parts listing (593 NSNs linked to the M31 weapon system) and the NAVMC 3500.113 T&R anchor |
| Supporting research notes | `eaf-farp-mission-quantities-20261212-0442` (mission-quantity estimation), `kessler-dcp-kit-trace-consumables-20261212-0336` and `vipir-l204-commercial-trace-consumables-20261212-0343` (commercial-trace method and its limits — the L204 ruling: the kit's own documents govern, commercial equivalents decide nothing), `navair-17-1-125-2020-yaml-schema-gaps-20261211-1756` (NAVAIR 17-1-125 SE documentation schema), `se-checklist-generality-proof-20261211-1741` |
| NAMP, CNAFINST 4790.2E by chapter | The admin regime on hand: NAMPSOP 10.31 (EAF), 10.12 (Tool Control), 10.11 (FOD), material control and requisitioning, OOMA/NALCOMIS program chapters. Read locally first; online work on the admin lane is only for what the local copy does not settle (IMRL/AMMRL mechanics, OOMA module descriptions) |

## 3. Research lanes — what will be searched, and how

Six lanes. Lanes A and F start from documents already held; B-E are the
online passes. Every lane writes into the same register form (§4).

### Lane A — The job description census (the population)
Reconstruct what an EAF section is tasked to operate and maintain, from
the documents that define the job, in this order:
- NAVMC 3500.113, EAF Systems Technician T&R Manual (via MCPEL): the task
  list a 7011 is trained and evaluated on. Tasks enumerate systems.
- MOS 7011 roadmap / NAVMC 1200.1 series duties text, and MCTP 3-20B
  Aviation Ground Support (doctrine layer, used to enumerate, checked last).
- NAMPSOP 10.31 (EAF Program) from the local NAMP: the program's own
  equipment and administration references.
- USAJobs / NAVAIR Lakehurst depot job announcements (the ALAD mechanic
  posting found in the M31 pass is the template): depot task taxonomies
  name components and operations the field manuals never publish.
- NAVAIR Expeditionary Airfields and Recovery Systems product pages:
  programme-level system inventory (AM-2, M31, MOSLS, lighting, comms).
Output: duty clusters with their systems. Expected clusters, to be
confirmed or cut by the census: arresting gear and recovery; AM-2 matting
and airfield damage repair; expeditionary lighting, marking, and optical
aids; earth-anchor and augering gear (the F70 sheets' centre of gravity);
airfield survey and layout; FARP / fuels support where the EAF section
holds it; power generation and distribution where section-owned; FOD and
airfield operations support.

**Additions explicit in scope:**
- **Matting is in the tracker, as its own cluster, not as a footnote to
  arresting gear.** The AM-2 set from the unit list (NAVAIR 51-60A-1,
  NAWCADLKE 0018 and 0021) plus certification under NAVAIRINST 13800.12:
  panels by type, locking bars, end and keylock connectors, ramps,
  anchoring, repair kits, and marking materials. Matting also forces a
  data-model distinction the first draft only implied: panels and
  connectors are **bulk, quantity-managed items** (an installation is
  thousands of pieces, counted and condition-graded), where arresting
  gear and SE are **instance-managed** (serial number, AESR, PM cycle).
  The register carries a management class per item from the start.
- **FOD is a program with equipment, not just a duty** (see §3A).
- **F2ME — resolved (Lanes B/C/E online pass), re-scoped.**
  F2ME is the **Family of Foreign Object Damage Mitigation
  Equipment**: Navy SBIR 2019.2 topic N192-049 (Marine Corps Systems
  Command), an acquisition programme for a next-generation FOD
  mitigation system, not a NAMP/NAMPSOP term — which is why the local
  NAMP and the first public searches found nothing. The topic's own
  requirements put AM-2 matting surfaces and FARPs in its scope, with
  an objective cleaning rate of at least 7,500 sq ft/min and 94%
  vacuum pickup by weight; Phase I was awarded in 2020 to Triverus
  LLC. Register consequence: F2ME enters as a boundary/acquisition
  cluster beside the FOD programme (Lane A §7) — equipment the
  programme may one day field, tracked as a named lead with its SBIR
  record, never as current holdings. Whether the unit holds or is
  slated for F2ME equipment settles only from the unit programme file.

### Lane B — Per-system public documentation (the item population)
For each system the census confirms, search for the documents that list
its parts, in descending authority: the system's own technical manual and
illustrated parts breakdown (IPB); its MRC / pre-op cards; its
preservation and packaging data; OEM catalogues. Search forms, per system:
exact manual number first (`"51-5FAA-1"`, `"51-60A-1"` pattern), then
system name + `IPB` / `parts` / `allowance` / `IMRL`, then the OEM name.
Every title gets the four-tier availability verdict used for the manuals
register (A public PDF / B public index, gated file / C CAC-account only /
D no public trace), so the register never calls a system documented or
undocumented on a snippet. Expected result, priced in advance from the
manuals register: most EAF-specific titles land at C or D. That is why
Lane C exists.

### Lane C — Proxy inference (the M31 method, generalised)
Where a system's own data is gated or missing, infer its likely equipment,
tools, and consumables from the closest public analogue, under the rules
the earlier work established:
- Analogues are a separate family in the register, never merged into the
  target system's rows. A proxy-derived item carries its analogue, the
  shared mechanism or form factor that justifies the inference, and a
  confidence grade. Plausibility is not attestation (the 51-5FAA-2 lesson).
- Analogue set, from prior work: BAK-12 / BAK-14 and MAAS / PortArrest for
  arresting gear (complete public technical orders); E-28 (NAVAIR 51-5-31,
  publicly downloadable) for rotary hydraulic arresting gear; M21 where
  attested; civilian equivalents for engines and commercial components
  (Deutz 2011 series for the M31 power unit, per the cross-check
  register's verdict discipline); commercial kits for DCP-class tools
  (Kessler trace) — with the standing L204 correction applied in reverse:
  commercial trace may propose an item, only the system's own documents
  or a physical kit record may confirm it.
- NSN and parts-catalogue triangulation: NSN Lookup (WSDC pages per
  weapon system), public WebFLIS-style data, DLA and GSA listings, OEM
  spares pages. A part number confirmed in two independent public
  catalogues outranks one catalogue alone.
Output: proxy-derived register rows, visibly graded below direct rows.

### Lane D — Tools and consumables (the handheld layer)
The F70 sheets show this layer is held as loose container lists. Research
what the tool layer should contain, per system and per program:
- Tool Control Program sources: NAMPSOP 10.12 and work-centre Tool
  Control Manual patterns — what a controlled tool inventory looks like
  (etched / tagged tools, container inventories, missing-tool procedure),
  because the tracker must carry tool-control fields, not just counts.
- Per-system tool lists derived the SE-checklist way: a tool is admitted
  where a procedure step calls for it (MRC step, manual procedure,
  checklist Table of tools), not from a generic palette. The DCP ruling
  stands as the anti-pattern: caliper / flashlight / magnifier listed
  "as required" with no step calling for them were cut.
- Consumables and shelf-life items per system (tapes, batteries, filters,
  safety wire, cable ties, marking materials), with shelf-life and
  lot-tracking flagged where a source states them — these drive the
  reorder logic, so they are researched as a class, not item by item.
- Calibration-bearing items (torque, gauges, test equipment) and the
  METCAL-style due-date field they require, where sources attest them.

### Lane E — The admin and ordering side (OOMA / NALCOMIS and supply)
The tracker lives or dies on whether its order workflow matches the real
one. Research, local NAMP first, public sources for the gaps:
- NAMP material control: requisitioning, priority designators, supply
  response sections, DD Form 1348 as the requisition document, SERVMART /
  self-service supply where attested, and what a work centre actually
  records when a part is not on hand (the Qty Shipped = 0 case, in
  NALCOMIS terms: the MAF and the requisition it generates).
- OOMA / NALCOMIS module descriptions from public NAVAIR and training
  sources: Configuration Management, IMRL, tool control, and maintenance
  action documentation — enough to name, for each tracker field, the
  OOMA/NALCOMIS counterpart or record that no counterpart exists.
- IMRL / AMMRL mechanics: how SE allowance quantities are set and how an
  activity's IMRL is structured (end item, component listing, allowance
  vs on-hand), since the IMRL is the closest official shape to the
  tracker being sketched and the register should be diffable against one.
- NAMPSOP 10.31's own admin requirements for EAF (records, inventories,
  reporting), so the sketch covers what the program already demands
  before adding anything local.
Output: a workflow map — part identified as missing, requisition raised,
awaiting-parts state, receipt, install / restock — with the document or
system named at each step, and the local tracker's entry point marked
(it enters where the official system gives the work centre no usable
shortfall view, and nowhere else).

## 3A. Anticipated additions — derived beyond the named scope

The anticipation source is not intuition; it is NAMPSOP 10.31 itself,
read from the local NAMP during this amendment. Section 10.31.3.1 names
nine programs every newly reporting EAF maintainer is indoctrinated in,
and Figure 10.31-2 lists the programs the EAF work centre is audited
against. Each program implies an inventory class. All nine are in scope
for the register; the ones the first draft missed or underweighted:

| Anticipated item | Basis | Where researched |
|---|---|---|
| FOD program equipment: walk-down gear, brooms, FOD receptacles and containers, sweeper support (runway sweepers are SE-class, managed per TYCOM instruction per NAMPSOP 10.17), FOD collection log and 90-day trending records | NAMPSOP 10.11; 10.31.3.1(4); 10.11 responsibilities include documenting material collected on FOD walk downs | Lanes D and E; the trending log is a tracker view, not just equipment |
| Corrosion prevention and control supplies: CPCs, coatings, applicators, wash equipment | NAMPSOP 10.31.3.1(6); NAVAIR 17-1-125 Section XI (cleaning, preservation, corrosion control) | Lane D, as a consumable class with shelf-life flags |
| HAZMAT inventory: fuels, hydraulic fluids, solvents, adhesives (MISC.xlsx already shows contact adhesive on hand), with SDS, storage, and shelf-life fields | NAMPSOP 10.31.3.1(8) Hazardous Material Control and Management | Lanes D and E; HAZMAT fields are compliance fields, not optional metadata |
| METCAL / calibration set beyond Lane D's mention: the MMP must list "Tools and Gauges due for Calibration" (10.31.4.7) — torque wrenches, gauges, the PROTO crane scale in F70, test sets | NAMPSOP 10.31.3.1(7); 10.31.4.7j(12); MALS performs calibration for EAF (10.31.4.3c) — an external dependency in the workflow map | Lanes D and E |
| Technical Directive kits and parts: TD compliance is an audited EAF program; a TD arrives as a kit of parts plus a compliance deadline and is recorded on OPNAV 4790/24A | NAMPSOP 10.31.3.7, 10.10; Figure 10.31-2 program 2600 | Lane E; TD kits enter the register as time-bound item sets, a class the first draft had no name for |
| Life-limited / scheduled-removal components: OPNAV 4790/28A Scheduled Removal Component cards ride in the arresting gear AESR — components with a removal life (tapes and rotating parts are the candidates) need a due-by-life field, not a count | NAMPSOP 10.31.3.8a(7) | Lane B per system; the sketch's due-date logic covers life, calendar, and calibration in one mechanism |
| Equipment records themselves: the AESR Inventory Record, OPNAV 4790/27A, is the official per-end-item inventory record for arresting gear and FLOLS; the historical-file format governs everything else | NAMPSOP 10.31.3.8 | Lane E; the sketch maps tracker fields to the 4790/27A and historical-file contents field by field |
| FLOLS and optical landing aids as their own system rows (they carry AESRs in their own right), plus MOSLS and SALS-J in the lighting cluster | NAMPSOP 10.31.3.8a; unit list lighting set (51-40ABA-7, 51-40ACB-2, 51-50AAA-2/-4) | Lanes A and B |
| Lifting and rigging gear: shackles, chain assemblies, slings (F70 Sheets 4 and 8 already hold them) with proof-load testing under NAVAIR 17-1-114.1 and SE licensing where applicable | NAMPSOP 10.17 references; F70.xlsx | Lane D |
| SE program mechanics the tracker must mirror: AMMRL Program (NAVAIRINST 13650.1), SE end-item rework (13680.1), subcustody / temporary loan / transfer states — an item's custody state is a field, because equipment moves between the EAF division, MALS, and EASU | NAMPSOP 10.17 (SE Maintenance); 10.31.3.3b, EASU per NAVAIRINST 13800.15 | Lane E |
| Certification and schedule board: the Monthly Maintenance Plan contents (10.31.4.7j) are effectively a view specification — PM schedule, certification / NDI / high-time schedules, status of all installed EAF equipment, tools and gauges due calibration | NAMPSOP 10.31.4.7j | Lane E, feeding §5 views directly |
| MATCALS (NAMPSOP 10.30) and ARFF / fuels as boundary clusters: registered with a relevance grade (core / periodic / another work centre's), never silently in or out | Unit list adjacency; the manuals register's relevance axis | Lane A |

### Lane G — Commercial brand register
Many EAF items are commercial products from brands that serve both the
government and civilian sectors, and the brand is often the most stable
identifier a loose sheet carries (F70 names Armstrong, Craftsman, Proto,
Milwaukee, Starrett, Channel Lock, KAL; MISC and the SE work add their
own). The register therefore tracks brands as first-class rows, one per
brand, with: sectors served (government, civilian, or both, with the
evidence); government channels where attested (GSA schedule, DLA / NSN
catalogue presence, OEM or supplier role on a named system); civilian
channel (the same product line sold commercially, which is what makes
civilian catalogues and manuals usable as Lane C proxy sources);
tool-control and industrial product lines where they exist (Snap-on's
tool-control offerings are the type specimen: a brand can supply not
just tools but the control system the TCP runs on); and the items in
held evidence that carry the brand. Standing rules, from prior work:
a brand's commercial equivalent is a proxy source, graded as such —
the Kessler and Deutz verdicts govern (an equivalent never carries a
fitment implication beyond its evidence), and the SE sources-table
classes (government / commercial / commercial-equivalent, equivalents
required to name the government source they stand in for) are the
register's brand classes. Seed census is the brands already in held
evidence; Lane G then researches each seed brand's dual-sector position
before any brand is added from search alone.

### Lane H — Existing systems as design evidence
Before the §5 sketch is drawn, survey what already exists publicly —
asset/inventory systems, tool-control software, ERP inventory
modules, and the publicly documented government property systems —
under the same evidence discipline as every other lane: features and
data models from documentation, vendor claims flagged as claims,
pricing/licensing stated with sources. The lane answers three design
questions: how do shipped systems model locations, containers, and
custody; how do tool-control products model issue/return, container
assignment, calibration dues, and shortage workflows; and how is
visual location mapping (2D plans, photo tagging, 3D) actually
implemented in products, at what levels of detail. Output feeds the
sketch and the platform pricing: a capability is borrowed as a
design pattern, never assumed procurable, and the gated-side
constraint (§1A) prices anything that cannot be rebuilt from the
handoff package.

**Lane H findings,**
the seed set the §5 sketch draws from: Snipe-IT's object split
(serialized assets vs quantity accessories vs consumables vs
components; checkout to a person, a location, or another asset —
containment; configurable status labels; parent locations) is the
data-model template. ERPNext's warehouse tree (site → room → row →
shelf → bin, with an in-transit warehouse for transfers) is the
location-hierarchy template. ELMS (the DPAS successor, DLA)
documents the official shapes to mirror: Authorized Stock Levels,
SKOs (Sets, Kits & Outfits) as kit objects, issue/return to
individuals and units, requisition with in-transit tracking, IUID
identity. Fishbowl supplies the shortfall pattern: explode the kit
requirement, diff against on-hand, draft the requisition for the
difference. On spatial mapping, no surveyed product ships a
clickable indoor floor plan; what ships is ToolWatch's map with
last-scan freshness shading, GLPI's rack containment, and Sortly's
photo-per-item model — so the sketch's map is hand-authored SVG over
the location tree (offline, zero-dependency), with three.js (MIT)
held as the 3D step if it is ever justified. Unverified and carried
as such: IMRL/AMMRL's data shape (source blocked), GCSS detail
(stale secondary source), calibration-due tracking in most
tool-control products (only Snap-on L5 evidenced it).

**Standing rule for this lane:
the surveyed systems are seed material, nothing more.** The tracker
is designed from this programme's own evidence — the register, the
Lane E workflow map, the held sheets' actual shapes — with borrowed
patterns admitted one at a time, each named with the system it came
from and the local need it answers. No feature is adopted because a
product has it, and the design is planned whole (entity model,
location model, views, workflow) before anything is built; an ad-hoc
accumulation of features is the failure mode this plan exists to
prevent, in the design exactly as in the sheets it replaces.

### Lane F — Internal evidence reconciliation (the sheets on hand)
No searching; this lane prices what already exists against Lanes A-E:
- Schema audit of every sheet on hand (the three shapes in the findings,
  plus any others in USMC / Spreadsheets & Calculations): fields present,
  fields missing (part number, NSN, location, condition, on-order state),
  quantity formats, duplicate items under variant names (the SE package's
  Disposable Cones specimen is the standing example of name drift).
- Shipping-invoice shortfall extraction: every Qty Shipped = 0 and
  partial line across 1016-1020 and 1032 becomes a candidate register row
  with basis "shipped short," the first real test of the reorder view.
- SE checklist reconciliation: F83 and L204 inventory, tools, consumables,
  and replacement-parts lists mapped into the register form unchanged —
  they are the proof the form can hold a real kit without invention.

## 4. Evidence discipline — the strategy, and the skills it runs on

The strategy is the one the M31, manuals-register, and SE work already
used, named here so the pass runs the same way:

1. **Census before search.** The population comes from promulgating
   documents (Lane A), not from what search happens to surface. Search
   fills rows; it never defines them.
2. **Provenance tiers on every row.** Each register row carries its
   source, its tier (primary official / reference / expert-secondary /
   aggregator-lead), its access state (the A-D availability verdict
   where a document is involved), and its basis class: *documented*
   (system's own publication), *held* (a sheet or kit record on hand),
   *proxy* (analogue-derived, with the analogue named), or *estimated*
   (quantity or rate derived by a stated build-up). Classes never blend
   silently; a row can be promoted only by a better source, and the
   promotion is recorded.
3. **Negative evidence is a result.** A system with no public parts data
   after the Lane B search forms is a register verdict, stated as such,
   not a gap to be filled by invention. Mirror copies count as evidence
   of a former edition, never as the current one.
4. **Kit documents govern kits.** For anything physically held, the kit's
   own inventory or sheet outranks every public source, including this
   research (the L204 ruling). Public research proposes; held records
   dispose.
5. **Quantities are derived, not guessed.** Allowance and reorder
   quantities with no governing source are derived by the doctrine-
   estimation method (stated build-up or analogy, derivation recorded,
   value carried as provisional), the same method as the SE package's
   man-hour derivations and the FARP mission-quantities note.

**Skill combination** (the spec's skills, as combined in the prior work):
- `deep_research` — the Lane B and C online passes: divergent search over
  an open corpus with provenance stamps and lateral reading, run per
  system family, exactly as the M31 Pole I pass ran.
- `source_verification` (SE package) — the tier ladder and per-claim
  verdicts every register row passes through; existence, bibliographic
  accuracy, claim support, and relevance checked separately.
- `source_availability` (SE package) — the A-D availability verdict per
  document, recorded in registry form.
- `secondhand_image_reading` (SE package) — any photographed sheets,
  placards, or SharePoint lists used as evidence, under two-layer
  transcription (print and handwriting separate; unreadable values are
  gaps, never estimates).
- `doctrine_estimation` (SE package) — provisional quantities and rates
  where no source states them, derivation on record.
- `documents` — extraction and schema audit of the PDFs and workbooks on
  hand (Lane F), and production of the register as a workbook or document
  at the end of the pass.
- `coding_plan`, then `coding_implementation` — only after a
  platform form is picked in §5: the sketch becomes an implementation plan
  under the standing coding posture. No build work is part of this
  research pass.

## 5. Synthesis — from register to system sketch

The research ends in a sketch, not a build. The sketch will contain:
- **Personas:** the design serves a named persona set
  (`personas.md`, built from the roles the governing
  documents name): the maintainer, the tool room custodian / TCP
  Coordinator, the Work Center Supervisor, Material Control, Maintenance
  Control, QA / the programme auditor, the section chief, the
  gated-side operator, and the external custody holder as a boundary.
  Every view and frontend flavor names the personas it serves; a
  flavor serving no persona is cut, and two anti-personas (the supply
  system itself, any external audience) bound the scope.
- **Entity model:** System / End Item; Kit or Container; Item Master
  (part number, NSN, CAGE or OEM, nomenclature — one canonical name per
  item, variants recorded, never duplicated as separate items, and a
  management class: instance-managed, bulk quantity-managed as for
  AM-2 matting, or consumable); Inventory Instance (on-hand count,
  serial or lot where the item class carries them, container and
  location, condition, custody state — on hand, subcustody, temporary
  loan, transferred — preservation state and next-due where the SE
  regime applies, removal-life remaining where a 4790/28A card applies);
  Requirement Link (the
  maintenance step, checklist, or task that consumes the item — the
  field that lets the tracker answer "what stops working when this is
  missing"); Shortfall / Requisition (need date, quantity, OOMA/NALCOMIS
  reference where one exists, local status through receipt);
  Tool Record (control number, container assignment, calibration due
  where applicable); **Maintenance Event** (a scheduled
  maintenance action on an end item — the
  M31's 182-day Card 3 is the worked example — carrying its pre and
  post phases as register states: *pre-maintenance*, the event's
  Requirement Links are exploded against on-hand stock and the event
  reads executable or blocked-by-named-item before anyone walks to
  the gear, with parts and tools staged against it; *in
  maintenance*, issues and returns record against the event, so
  consumption has a cause; *post-maintenance*, actual consumption,
  condition findings, and life used on 4790/28A components reconcile
  back — the diff between staged and consumed, and every finding,
  generates its shortfall, requisition, or record update as a draft
  the personas confirm, never as a silent write. The AESR and SRC
  updates are event outputs, not separate paperwork); Brand Record (per Lane G: sectors served,
  government channels, civilian channel, tool-control lines, items in
  held evidence carrying the brand).
- **Location model:** locations are a
  first-class hierarchy, because the population physically lives in
  two kinds of place: a garage bay indoors and shipping containers
  outdoors (plus the tool room and the Grey Shelf as named indoor
  locations). Hierarchy: site → building / bay / container →
  container, shelf, or box → position where the source supports it.
  Every Inventory Instance carries a location at the deepest level
  its source states; unknown depth is recorded as unknown, not
  flattened to the building.
- **Spatial views:** if the platform
  is a web app, the location hierarchy is navigable visually — a 2D
  plan of the bay and the container yard as the base layer, with 3D
  or finer detail as a level-of-detail step where modelling effort
  is justified, never as a precondition. The governing interactions,
  either way: select an end item (M31, Geoprobe, DCP, a matting set)
  and see what it contains, what it requires, and where those parts
  are; select a location and see everything in it; filter any list
  by location. The visual is an index into the register, not a
  separate model: geometry carries register IDs, and the register
  remains the single source of truth.
- **Views:** by system; by container; shortfall and on-order list (the
  Qty Shipped = 0 view, generalised); maintenance-blocked list (items
  whose absence stops a named procedure); shelf-life and calibration
  due list; the Monthly Maintenance Plan board (NAMPSOP 10.31.4.7j
  contents as a single view: PM schedule, certification and high-time
  schedules, installed-equipment status, calibration dues); the FOD
  walk-down collection log with its rolling trending; print forms
  matching the SE checklist form rules, since
  paper is what gets carried to the gear.
- **Platform decision, priced three ways, under the §1A constraint
  that the winner must be rebuildable and operable on the gated side
  from the package alone:** (a) single workbook with
  structured tables, data validation, and macro/script automation —
  priced on portability and offline use against its single-editor and
  drift risks, with the F70/MISC sheets as evidence of how unstructured
  workbooks decay, and against a hard environmental fact: macros are
  commonly blocked on government machines, so any macro-dependent
  design is priced as likely dead on arrival on the side that matters;
  (b) web app — priced on multi-user entry, validation,
  and generated print forms against hosting, access, and the fact that
  the authoritative systems are CAC-gated and this one cannot be —
  an app built here would have to be re-hosted there, so its real
  deliverable is its spec and data model, not its code;
  (c) hybrid — one canonical register (the research product itself,
  kept as data), with generated macro-free workbook views and print
  forms, and an app only if the register outgrows generation. The
  recommendation
  follows the register's size and the Lane E workflow map; it is the
  one decision this plan reserves for the commissioning authority,
  with the pricing attached.

## 5A. Architecture shape — one backend, one registry, several frontends

The build, when it comes, follows the NAVOSH / SE pattern, and
the standing backend rule: derivations live in the
backend, frontends consume what it serves.

- **One registry of data.** The register assembled under §6 is the
  single source of truth, held as data (files in the repo, diffable,
  portable to the gated side per §1A). Registries are cite-by-ID,
  on the SE package's §13 pattern (the NAVOSH lesson): items,
  locations, brands, sources, and requirements carry IDs, other
  records cite them, and a validator checks the citations — dangling
  references, duplicate definitions, and stale verifications are
  gate errors, not editorial problems.
- **One backend.** Every derivation the frontends show is computed
  here, once: shortfall diffs (requirement vs on-hand, per kit and
  per system), nomenclature states and the resolution queue, custody
  and location roll-ups, calibration / shelf-life / removal-life
  dues, the AWP pipeline states. A frontend that derives something
  itself is a backend gap to file, per the standing rule; the sole
  carve-out is arithmetic over backend-served data.
- **Several frontend flavors over the same served data:** the web
  app with the spatial map (§5); the generated macro-free workbook;
  the print forms in the SE checklist form rules. Flavors are
  renderings, never separate inventories — the F-95 / tool-room
  three-count divergence is what a second data path produces, and
  the architecture forbids one.
- **Modularity:** core carries no optional dependency; external
  capabilities (a 3D renderer, a spreadsheet writer, a barcode
  library) are adapters with declared dependencies and degradation
  rules, on the NAVOSH builder precedent — the core runs and the
  register validates with none of them present, which is also what
  the gated-side rebuild (§1A) requires.
- **Repo:** its own repo, self-contained, created at plan adoption;
  the design is planned first (bounded discovery for the open
  decisions, then a coding plan), and no build starts from this
  research plan alone.

## 6. Order of work and stop rules

1. Lane A census and Lane F schema audit first (both run on documents on
   hand; they bound everything else).
2. Lane E workflow map second (local NAMP before any online admin pass).
3. Lanes B-D online passes per system family, in census priority order
   (arresting gear first — it holds the most evidence and the known
   shortfalls), each family closing with its availability verdicts
   before the next opens.
4. Register assembly, then the §5 sketch and platform pricing.
   Register assembly includes an explicit **nomenclature resolution**
   pass: many held sheets were never looked
   up against actual nomenclature, so their names are loose
   descriptions. Each Item Master row carries a nomenclature state
   (canonical, with its source / loose description, as written /
   unresolved), and loose rows enter a resolution queue worked
   against the canonical sources in authority order: the system's own
   documents, NSN and WSDC listings (the M31's ARN list first for
   Grey Shelf legacy parts), OEM catalogues, then the brand register.
   A loose description is never silently rewritten — resolution is
   a recorded data operation with its source — but once a row
   carries a unified canonical value, the old verbatim label does
   not need to exist: the variant is
   dropped at resolution, and what survives is the resolution's
   provenance (source, basis, status), not the discarded wording.
   The same rule governs location labels under the finite location
   tree. Unresolved rows keep their as-written text, because until
   resolution it is the only label they have.
5. Handoff package assembly and its clean-context rebuild check (§1A).
   The package, not the prototype demo, is the final deliverable of
   this side; the gated-side population per §1B is the gated-side
   pass inside GenAI.mil, run from the package.
Stop rules: a family stops when its Lane B search forms return no new
primary source in a full pass (the exhaustion form the M31 pass used);
proxy work on a family stops at the analogue set named in Lane C;
quantities stop at a recorded derivation. No lane waits on a gated
source — gated is a verdict, the pass moves on, and the row goes onto
the §1B manifest instead.

## 7. What this plan does not do

No tracker is built, no workbook is restructured, and no sheet on hand is
edited under this plan. The June 2026 shortfalls are extracted as
evidence, not ordered. OOMA / NALCOMIS is researched from public and
locally held sources only; nothing here requires or requests CAC access.
The unit's actual inventory is not populated on this side, in any form:
that population happens once, inside the gated environment, from the
actual sources — which is the outcome this plan is designed to make a
data operation rather than a second project.
