# Critic Review: Frontend Lockdown Mocks — CRITIC-LOCKDOWN-1

**Phase:** lockdown. All ten criteria (C1–C10) bind, in their
lockdown form: a speculative element is an invented field under
C3 whether marked or not; a synthetic plate fails C7 outright;
conformance (C2, C8, C10) is judged against
`DESIGN-LANGUAGE.md` and the exemplar `EXEMPLAR-EXCEPTION-VIEW.md`
(the hold board).

**Renderings reviewed:** the ten mocks under
`flavors/web/mocks/` — home, plate, place, session, identify,
each on the EAF and the Motor Transport (MT) sample populations.
**Date of the rendering under review:** reviewed 2026-12-19.
**Method:** the renderings were read as rendered surface
content. Control behaviours and field serving sources were
checked by the SKILLS.md skill 6 walks against each view's
design record (the exemplar for the home; the records in
`flavors/web/mocks/records/` for plate, place, session,
identify). No file in the tracker repo was edited.

## Cross-cutting checks (all ten mocks)

- **Speculative elements from the exploration round: none
  found.** No assembly readiness bar (D1-G1) on either plate
  mock — the plate surfaces show no readiness anywhere. No
  board ageing (D3-G1) on either home mock — no per-row age on
  any decision-queue row. No photo identification (D5-G1) on
  either identify mock — the entry is a text fragment only,
  standing in every surface's header. C3 is passed on this
  ground in every artifact below.
- **Decision controls on the home (role truth).** The Order /
  Expedite / Accept short buttons are judged under the design
  language's standing interpretation (Decision controls on the
  home): each records the deciding persona's decision act —
  decision, author, date — and changes no register data. On
  that interpretation their presence for persona 7 (Section
  Chief, who does no data entry) is role-true, and the home
  carries no register-entry control (the only text entry is
  the identify fragment, a global utility by design). The
  "Decided: 0 of 50 subjects" line is the exemplar's decision
  tally, arithmetic over the surface's own recorded decisions
  — the skills' sole carve-out. C1/C3 pass on this ground.
- **Grammar scope ruling (applied uniformly below).** Each
  surface renders one worked singular, as its design record
  declares, with the built surface stated to select every row
  in the same form. Where a non-worked aggregate row carries
  **no selection affordance at all** (home queue rows other
  than ITM-00002; place index nodes other than the worked
  node; session scope rows other than the worked scope;
  identify-EAF candidates, which are records of the one part
  the singular answers), that is an acceptable mock-scope
  limitation, not a grammar break: the mock claims no
  selection it does not deliver, the worked singular carries
  its return path, and the record states the built surface's
  universality. Where a row **does carry a selection
  affordance whose target is absent or is another subject's
  singular**, that is a grammar break under C2 as rendered —
  the rendering, not the designer's account, is what is
  reviewed. This distinction is what separates the plate and
  identify-MT fails from the home, place, and session passes
  on C2.
- **Filler walk (C4).** The removal test was applied text by
  text to headers, state lines, and empty-state wordings in
  all ten mocks. No text failed it: as-of lines, reconciliation
  lines, queue totals with "First 12 shown", the session
  close-out line, the plate no-image statement, and the
  identify conflict statement each carry a surface fact whose
  removal would lose that fact. No title is restated by its
  first state header (the session header "Sessions — 0
  recorded" adds the count, a fact, to the title "Sessions").
  C4 passes in every artifact.

---

## 1. home-eaf.html — Hold Board, EAF population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — view names 7 Section Chief, 5 Maintenance Control, 3 Work Center Supervisor, 4 Material Control, matching the exemplar; decision-surface pressure holds (first decision group leads, no entry controls). |
| C2 Hierarchy and grammar | Pass — five groups in the exemplar's decision order (Holds, Events, Decision queue, Overdue, Unresolved); the worked singular (ROLLER ASSY, ENERGY ABS, ITM-00002) is linked from its queue row and returns via "Back to the decision queue — Shipped zero". Non-worked queue rows carry no selection affordance: mock-scope limitation per the cross-cutting ruling, not a grammar break. |
| C3 Served data only | Pass — every field traces to the exemplar's named derivations; no readiness bar, no queue ageing (D3-G1 correctly absent), no other speculative element. Decision controls pass the behaviour walk under the standing interpretation. |
| C4 No filler | Pass — see cross-cutting filler walk. |
| C5 States rendered as themselves | **Fail** — element: the ten non-computable notices in the Decision queue group (e.g. "Non-computable — PSA Flat Top matting (F-95) (35 rows)"). Each names the population and the missing input (numeric requirements, no on-hand anywhere) and correctly refuses zero/empty — that part passes, and the queue count (50 computed, reconciled 50 = 50) does not absorb them. But no notice states **what settles it**, which the design language's States section and the exemplar's Non-computable notice element both require ("names the population, the missing input, and what settles it"). The settling act/source is absent from every notice. |
| C6 Identity and provenance | **Fail** — element: the decision-queue rows (all four class tables: Awaiting order, Missing status, Count against design, Shipped zero). The exemplar requires the provenance state group (basis class, verification status, settled-by) **on queue and hold rows**, because a decision taken on provisional evidence is taken differently; no queue row renders any provenance — the columns are Item, Identity, System / kit, Quantities as served, Decision only. Provenance appears only on the singular. Supporting element: the Count against design rows render an empty Identity cell (e.g. Quick-Connect Pin, Cone Adapters) with no identity layer and no stated absence. |
| C7 Location and plate integrity | Pass — no map or plate elements on this view; the singular's location renders as queue state ("no location stated — in the location resolution queue"), holding no position. |
| C8 Generic-table default | Pass — composed as the hold board: state groups in decision order with named items, not a register table or a count dashboard (the counts-only Unresolved group is the exemplar's named exception, leading to the queue surfaces). |
| C9 Both populations | Pass (this population) — renders truthfully on EAF; see home-mt for the other population. |
| C10 Exemplar parity | Pass — the record is the exemplar itself and is complete; every element in the mock is named in it. (The missing row provenance and the notices' missing settling source are scored under C6 and C5, the criteria whose rules they break.) |

**Verdict: RETURNED** — fails: C5 (non-computable notices omit what settles them), C6 (no provenance state group on decision-queue rows; blank Identity cells in Count against design rows).

## 2. home-mt.html — Hold Board, Motor Transport population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — same four personas named; the quieter board serves the same decision act. |
| C2 Hierarchy and grammar | Pass — same five groups in decision order; the singular section states it has no subject on this population, exactly as the exemplar prescribes; no row carries a selection affordance. |
| C3 Served data only | Pass — no speculative element; counts trace to the same derivations. |
| C4 No filler | Pass — empty-state wordings each carry their finding. |
| C5 States rendered as themselves | **Fail** — element: the two non-computable notices (HMMWV M998 series — BII/COEI, 20 rows; HMMWV M998 series — TM 9-2320-280-24P, 45 rows). As on EAF, the state itself is rendered correctly and separately: "Decision queue — 0 computed shortfalls" with "No shortfalls computed for this population" is the honest empty finding, and the non-computable populations are **not** folded into that zero — that part passes and is the population's key honesty test. But the notices again omit **what settles it**, required by the design language and the exemplar. Same fail, same element class as home-eaf. |
| C6 Identity and provenance | Pass — no queue or hold rows exist on this population to carry the row provenance group; the Unresolved group is the exemplar's counts-only exception. Nothing renders an equivalent as an own part number or an etched number as identity. |
| C7 Location and plate integrity | Pass — no map/plate elements; location queue renders as counts with a link to the place tray. |
| C8 Generic-table default | Pass — hold board composition held on an empty population; groups are not collapsed, padded, or omitted. |
| C9 Both populations | Pass — no EAF structure (programme, kit, or location shapes) appears; the population's own systems name its notices; empty states are honest. |
| C10 Exemplar parity | Pass — the exemplar's Empty (Motor Transport) state matches the rendering group by group, including the subjectless singular. |

**Verdict: RETURNED** — fail: C5 (non-computable notices omit what settles them).

## 3. plate-eaf.html — Coupled Plate Surface, EAF population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — view names 1 Maintainer, 3 Work Center Supervisor, 6 QA / Programme Auditor, matching the record. |
| C2 Hierarchy and grammar | **Fail** — element: the plate index rows for the nine plates other than PLT-DCP (e.g. PLT-AM2, PLT-BAK12, PLT-F95). Each row **is** a link (`#plate-PLT-AM2`, etc.) whose anchor does not exist in the rendering — only the PLT-DCP singular is rendered. A selection affordance that selects to nothing is the rubric's grammar-break fail form as rendered; this differs from the home/place/session rows, which carry no affordance. The worked singular itself passes: PLT-DCP names and returns to the index ("Back to the plate index"). |
| C3 Served data only | Pass — fields trace to `plate_completeness` and the register citing count per the record; no readiness bar (D1-G1 correctly absent); no invented field. |
| C4 No filler | Pass — see cross-cutting filler walk. |
| C5 States rendered as themselves | Pass — plates of grade "none" (PLT-AM2, PLT-F95, PLT-VIPIR) render in the index with grade and settling source and no manufactured singular content; zero citing counts render as zero counts, a served count, not a substituted state. |
| C6 Identity and provenance | Pass — settled-by rides on every index row; no identity is keyed on an etched number. |
| C7 Location and plate integrity | Pass — every plate shows its grade (index and singular); PLT-DCP's photo assets render as graded pointer records ("held photo evidence", caption as held, source file); no callout, hotspot, or placeholder image is manufactured from a photograph. No synthetic plate. |
| C8 Generic-table default | **Fail** — element: the plate index. The design language's coupled plate surface specifies the aggregate as one entry per plate with system, source grade, **anchored-callout count**, and completion mode. The index renders Plate, System, Source grade, Register items citing it, Completion mode, Settled by — the anchored-callout count is absent from every row (it appears only inside the PLT-DCP singular, "Callouts anchored: 0"). The component is therefore not composed in its specified form. |
| C9 Both populations | Pass (this population) — the thinner EAF form is honest: ten plates, zero citing items stated by the counts, no richness borrowed from MT. |
| C10 Exemplar parity | **Fail** — element: the design record's Plate index row element, which itself omits the anchored-callout count the design language prescribes for the index, and the singular element set, which omits the where-used count the design language prescribes on each part row of a plate singular. A record that does not carry the language's prescribed elements does not justify the view in the exemplar's terms, and the mock follows the record's omission. |

**Verdict: RETURNED** — fails: C2 (index links to nine unrendered singular anchors), C8 (index omits the prescribed anchored-callout count), C10 (record omits the index anchored-callout count and the singular where-used count).

## 4. plate-mt.html — Coupled Plate Surface, Motor Transport population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — 1 Maintainer, 3 Work Center Supervisor, 6 QA / Programme Auditor named, matching the record. |
| C2 Hierarchy and grammar | **Fail** — element: the plate index rows for the five plates other than PLT-MT-F144 (PLT-MT-APPB, PLT-MT-F169, PLT-MT-F20, PLT-MT-F333, PLT-MT-MTVR). Each is a link to a `#plate-…` anchor absent from the rendering; only the F144 singular exists. Grammar break as rendered, on the same ground as plate-eaf. The worked singular itself passes both ways: callout chips select to parts-list rows and each row's callout selects back to the chips, and the singular returns to the index. |
| C3 Served data only | Pass — callouts trace to the register rows as stated in TM 9-2320-280-24P; the two variant rows sharing callout 4 (and 5, and 6) stand as two rows as the source states them; no readiness bar; no hotspot geometry invented. |
| C4 No filler | Pass — the no-image statement is a required state of the plate, not filler. |
| C5 States rendered as themselves | Pass — PLT-MT-MTVR (grade "none", 0 citing items) renders as an index record with its settling source and no manufactured content. |
| C6 Identity and provenance | Pass — part numbers and NSNs render as held; settled-by on every index row. |
| C7 Location and plate integrity | Pass — grade "own" stated on the index and first in the singular; callouts exist only where the source states them; where no hotspot geometry is stated, coupling is by callout number and no highlight position is simulated; no placeholder image for F144 — its absence is stated on the plate. |
| C8 Generic-table default | **Fail** — elements: (1) the plate index omits the prescribed anchored-callout count, as on EAF; (2) the F144 singular's parts list omits the **where-used count on each part row**, which the design language's coupled plate surface specifies as part of the singular form. The coupling itself is correctly composed; the component's prescribed fields are incomplete. |
| C9 Both populations | Pass — renders fully on MT's own plates and systems; no EAF structure assumed. |
| C10 Exemplar parity | **Fail** — same record defect as plate-eaf: the record's element list omits the index anchored-callout count and the singular where-used count prescribed by the design language, so the record does not justify the view in the exemplar's terms for those elements. The record's stated populated counts do match this rendering (six plates, five citing; F144: 14 rows, 11 distinct callouts). |

**Verdict: RETURNED** — fails: C2 (index links to five unrendered singular anchors), C8 (index omits anchored-callout count; singular parts list omits where-used count), C10 (record omits both prescribed elements).

## 5. place-eaf.html — Place Surface, EAF population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — 2 Tool Room Custodian, 3 Work Center Supervisor, 7 Section Chief named, matching the record; the custodian's act (go to the place, burn down the unlocated population) leads. |
| C2 Hierarchy and grammar | Pass — aggregate (location index, 49 nodes in tree order with roll-up counts) then the worked singular (DCP kit case 5301 contents, with its tree path and "Back to the location index" return to its node). Non-worked nodes carry no selection affordance: mock-scope limitation per the cross-cutting ruling, with the record stating every node selects in the built surface. The tray stands last and always, per the record's stated order. |
| C3 Served data only | Pass — counts trace to `location_rollup`; contents to `location_contents`; tray to the resolution queue derivations. Lens controls pass the behaviour walk from the record: each re-renders the same geometry with its named served roll-up (contents, shortfall presence, last-verified); the mock renders the contents lens, as the record states. |
| C4 No filler | Pass — "Queue total: 680 (no location stated in source 680). First 12 shown." is paging/queue state, a surface fact. |
| C5 States rendered as themselves | Pass — zero-count nodes render 0, a served count; queue items render only in the tray with as-written labels; the singular's blank Required cells are the register's raw held values for those rows (the session record confirms no required quantity is stated in the register for them), not a blank rendered as stock. |
| C6 Identity and provenance | Pass — identity renders layered and labelled (part number; local control number in its own namespace, e.g. EAF-01643); no etched number as identity; no equivalent shown as an own number. |
| C7 Location and plate integrity | Pass — index elements carry register location IDs (LOC-001…LOC-049) and the worked element leads to its node's contents; queue items hold no index position in any form; no location is placed by as-written text or guess. |
| C8 Generic-table default | Pass — composed as the place surface: tree index, node singular, standing tray — not the register table with a title. |
| C9 Both populations | Pass (this population). |
| C10 Exemplar parity | Pass — the record states act, aggregate/singular order with reasons, element-by-element served sources, both populations' states, and cut elements (drawn floor plan; populated last-verified lens) with their grounds; every mock element is named in it. |

**Verdict: SHOWN** — all ten criteria pass.

## 6. place-mt.html — Place Surface, Motor Transport population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — 2, 3, 7 named as on EAF, matching the record. |
| C2 Hierarchy and grammar | Pass — index (10 nodes) then the worked singular (Vehicle stowage — HMMWV BII) with its full tree path ("Motor transport motor pool (site) / Vehicle stowage — HMMWV BII") and return to its node in the index; non-worked nodes carry no affordance (mock-scope ruling). Tray stands last. |
| C3 Served data only | Pass — same derivations as EAF; lens controls pass the record's behaviour walk. |
| C4 No filler | Pass. |
| C5 States rendered as themselves | Pass — eight of ten nodes honestly at 0 records; the singular's blank On hand cells are the register's raw blanks for the BII rows (the same blanks that make that population's shortfall non-computable on the home), rendered as blanks in a register-contents table, never as stock or as a computed zero. |
| C6 Identity and provenance | Pass — layered identity with part number and NSN as one unit, local control numbers (MT-00066, MT-00067) in their namespace. |
| C7 Location and plate integrity | Pass — nodes carry register IDs (LOC-MT-001…LOC-MT-010); the 60 queue items appear only in the tray with as-written labels and no map position. |
| C8 Generic-table default | Pass — place surface composition, as on EAF. |
| C9 Both populations | Pass — the same surface truthfully emptier of located stock (one node holding all 20 located records) and fuller of queue (60 of 80); no EAF location shapes or names appear as structure. |
| C10 Exemplar parity | Pass — the shared place record covers this population's state explicitly and matches the rendering. |

**Verdict: SHOWN** — all ten criteria pass.

## 7. session-eaf.html — Session Layer, EAF population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | **Fail** — element: the personas line on the view, "Personas: 2 Tool Room Custodian · 4 Material Control · 1 Maintainer". The design record serves four personas, including **3 Work Center Supervisor (receipt verification at close)**, and the view does render that persona's act surface (the Close session control and close-out statement). A served persona the view itself does not name is the rubric's C1 fail form (persona naming incomplete against the view's own record). |
| C2 Hierarchy and grammar | Pass — aggregate in the record's working order (recorded sessions, expected arrivals, scope picker), then the worked singular walk (DCP kit case 5301) with "Back to the session list" return. Non-worked scope rows carry no affordance: mock-scope limitation per the cross-cutting ruling; the record states every listed scope opens the same form. |
| C3 Served data only | Pass — all controls pass the record's behaviour walk in one sentence each: scope selection opens a session whose lines are that node's contents in walk order; Sighted/Blind sets whether standing quantities show where the count verifies; Counter names the counting persona, without which a session does not open; Close posts variances, receipts, and verifications and computes Missing. No unserved control; no fabricated worked session. |
| C4 No filler | Pass — the close-out line states the surface's own state. |
| C5 States rendered as themselves | Pass — empty aggregate states stated in the derivations' terms ("No count sessions recorded for this population"; "No receipts recorded…; no requisition stands in transit"); lines at opening read "Not scanned", and Missing — computable only at close — appears nowhere; required quantities read "not stated" per line rather than borrowed or zeroed. |
| C6 Identity and provenance | Pass — layered, labelled identity on every walk line; local control numbers in their namespace. |
| C7 Location and plate integrity | Pass — scopes are register location nodes with roll-up counts; no queue item is given a position. |
| C8 Generic-table default | Pass — composed as the session layer: the walk's fields are the transaction's fields (line, item, identity, required, counted, line state), not the register schema. |
| C9 Both populations | Pass (this population). |
| C10 Exemplar parity | Pass — the record is complete in the exemplar's terms (act, order with reasons, elements with served sources, states, and the cut worked-receiving and variance elements with their grounds); the mock contains no element the record does not name. The persona-naming defect is scored under C1. |

**Verdict: RETURNED** — fail: C1 (persona 3, Work Center Supervisor, served per the record and present in the close act, is not named on the view).

## 8. session-mt.html — Session Layer, Motor Transport population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | **Fail** — element: the personas line, identical to EAF: "2 Tool Room Custodian · 4 Material Control · 1 Maintainer". Persona 3 (receipt verification at close) is served per the shared record and un-named on the view, as on EAF. |
| C2 Hierarchy and grammar | Pass — same aggregate order; the worked singular (Vehicle stowage — HMMWV BII, 20 lines) returns to the session list; non-worked scope row carries no affordance (mock-scope ruling). |
| C3 Served data only | Pass — same behaviour walk as EAF, all controls stated against served data. |
| C4 No filler | Pass. |
| C5 States rendered as themselves | Pass — same honest empty aggregate; lines "Not scanned", no premature Missing; required quantities as the register states them (the BII allowance). The surface correctly says nothing about that population's non-computable shortfall — a count session is the act that settles it, per the record. |
| C6 Identity and provenance | Pass — layered identity (part number with NSN; local control numbers MT-00066/MT-00067 in namespace). |
| C7 Location and plate integrity | Pass — scopes are register nodes with served counts. |
| C8 Generic-table default | Pass — session-layer composition, transaction fields only. |
| C9 Both populations | Pass — same layer on MT's own scope and register quantities; no EAF structure assumed; the EAF/MT contrast (required not stated vs stated) is the register's, honestly rendered both ways. |
| C10 Exemplar parity | Pass — the shared session record covers this population's opening state explicitly and matches the rendering. |

**Verdict: RETURNED** — fail: C1 (persona 3 not named on the view).

## 9. identify-eaf.html — Identify Utility, EAF population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — 1 Maintainer, 2 Tool Room Custodian, 6 QA / Programme Auditor named, matching the record; the fragment entry stands on every surface, serving the at-the-gear moment. |
| C2 Hierarchy and grammar | Pass — aggregate candidate list (three records for MS29513-344) selecting to the confirmed-identity singular for that same part, with "Back to the candidate list" return. All candidates are records of the one part the singular answers, so no selection lands on another subject's singular. |
| C3 Served data only | Pass — fields trace to the register listings and `conflicting_counts` per the record; no photo identification entry (D5-G1 correctly absent); the fragment entry and Find candidates control pass the behaviour walk (matching over the register's number and name indexes, etched marks as attributes). |
| C4 No filler | Pass — the singular's opening statement ("the register's records for this part stand in parallel; their counts diverge and are carried in parallel, never averaged") states the conflict state the table then shows; removing it would lose the stated fact that no count was picked. |
| C5 States rendered as themselves | Pass — the conflict renders in parallel, as required: four records under one part (ITM-00809, ITM-00819, ITM-00827, ITM-00838) with counts as held (48 as written with its requested/received stack; 79; 19), each with its source, never averaged, never picked between, never hidden behind one number. "Plates: no plate carries this part. Custody: no custody record." stated as facts; the no-match exit stands as a surface element. |
| C6 Identity and provenance | Pass — identity stated as layer 1 (part number MS29513-344, NSN 5331-00-390-7910); each parallel record carries its source as provenance; the differing NSN written forms across candidate rows are the records as held, shown in parallel, not a resolved row displaying a discarded variant beside a canonical value. No etched number is presented as identity. |
| C7 Location and plate integrity | Pass — no plate callout is claimed for the part ("no plate carries this part"); locations render as tree paths (EAF work centre (site) / Tool room). |
| C8 Generic-table default | Pass — composed as the identify utility (fragment entry, evidence-carrying candidate list, confirmed-identity answer), not a register table. |
| C9 Both populations | Pass (this population). |
| C10 Exemplar parity | Pass — the record matches the rendering exactly: three part-number records in the aggregate, a four-record conflict set in the singular, the cut photo-identification element filed as D5-G1. |

**Verdict: SHOWN** — all ten criteria pass.

## 10. identify-mt.html — Identify Utility, Motor Transport population

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | Pass — 1, 2, 6 named, matching the record. |
| C2 Hierarchy and grammar | **Fail** — element: the candidate rows for MS51943-33 (PLT-MT-F333), MS51943-35 (PLT-MT-F144 and PLT-MT-F169), and MS51943-36 (PLT-MT-F144). Every candidate row links to the one rendered singular, `#answer`, which is the confirmed identity of a **different subject** — MS51943-45 (MT-00005). Selection from those rows lands on another item's singular: a grammar break as rendered. (The -45 row's own selection and the singular's return path to the candidate list pass.) |
| C3 Served data only | Pass — candidate fields (part number, NSN, plate, callout) trace to the register per the record; no photo identification; no invented field. The count discrepancy is scored under C10. |
| C4 No filler | Pass. |
| C5 States rendered as themselves | Pass — the confirmed answer states its unresolved location as queue state ("no location stated — in the location resolution queue") and its absent custody as a stated fact; the no-match exit stands as an element. |
| C6 Identity and provenance | Pass — the singular renders layered identity (part number MS51943-45, NSN 5310-00-409-3333) with its provenance group (documented · provisional · settled by the named gated-side source); etched marks nowhere presented as identity. |
| C7 Location and plate integrity | Pass — the answer's plate reference (PLT-MT-F144, callout 3) is a callout the source states and reconciles with the plate mock's F144 row for MS51943-45; the queue-held location holds no map position. |
| C8 Generic-table default | Pass — identify-utility composition, as on EAF. |
| C9 Both populations | Pass — the utility works on MT's own fragment, plates, and queue states; no EAF structure assumed. |
| C10 Exemplar parity | **Fail** — element: the record's Populated (Motor Transport) state, which states the worked fragment "reaches **six records** across three plates", against the rendering, which shows **five** candidate rows (MS51943-33, -35, -35, -36, -45). Record and mock disagree on the artifact's own population; one of them is wrong, and under the rubric the pair cannot be shown until they reconcile. |

**Verdict: RETURNED** — fails: C2 (candidates other than MS51943-45 select to MS51943-45's singular), C10 (record states six candidate records; the rendering shows five).

---

## Summary of verdicts

| Artifact | Verdict |
|---|---|
| home-eaf | Returned — C5, C6 |
| home-mt | Returned — C5 |
| plate-eaf | Returned — C2, C8, C10 |
| plate-mt | Returned — C2, C8, C10 |
| place-eaf | Shown |
| place-mt | Shown |
| session-eaf | Returned — C1 |
| session-mt | Returned — C1 |
| identify-eaf | Shown |
| identify-mt | Returned — C2, C10 |

No speculative exploration element (D1-G1 readiness bar,
D3-G1 board ageing, D5-G1 photo identification) appears in
any mock, and no non-computable population is rendered as
zero or empty on either home mock — the home C5 fails are
solely the notices' omitted settling source. Conflicts render
in parallel on identify-eaf. Every rendered singular carries
a return path to its aggregate; the C2 fails are confined to
rows that offer a selection the rendering does not deliver
(plate index links to unrendered anchors; identify-MT
candidates selecting to another item's singular).
