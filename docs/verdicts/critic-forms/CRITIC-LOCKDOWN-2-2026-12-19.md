# Critic Review: Frontend Lockdown Mocks — CRITIC-LOCKDOWN-2 (Re-Review)

**Phase:** lockdown. All ten criteria (C1–C10) bind, in their
lockdown form, per `docs/CRITIC-RUBRIC.md`; conformance is
judged against `docs/DESIGN-LANGUAGE.md` and the exemplar
`docs/EXEMPLAR-EXCEPTION-VIEW.md` (the hold board).

**Scope of this round:** a re-review of the cured,
re-rendered mocks. For each artifact returned in
CRITIC-LOCKDOWN-1, only the failed criteria were re-checked
on the new rendering; criteria that passed in round 1 were
not re-scored and stand as recorded there. The three
artifacts shown in round 1 (place-eaf, place-mt,
identify-eaf) received a light regression pass only, over
the criteria their neighbours' cures could touch (C2
affordances, C4 filler in any new text), recorded as such
below.

**Renderings reviewed:** the ten mocks under
`flavors/web/mocks/` — home, plate, place, session, identify,
each on the EAF and the Motor Transport (MT) sample
populations, as re-rendered.
**Date of the rendering under review:** reviewed 2026-12-19.
**Method:** the renderings were read as rendered surface
content; design records were read in
`flavors/web/mocks/records/` (plate, place, session,
identify) and the exemplar for the home. No file in the
tracker repo was edited.

## Cross-cutting findings (re-confirmed)

- **Speculative elements: none found, again.** No assembly
  readiness bar (D1-G1) on either plate mock — no readiness
  appears anywhere in any mock. No decision-queue ageing
  (D3-G1) on either home mock — no per-row age, days-waiting,
  or queue-age text anywhere. No photo identification
  (D5-G1) on either identify mock — the entry is a text
  fragment only, standing in every surface's header.
- **Non-computable is never rendered as zero or empty.** On
  home-eaf the queue header still reads "50 computed
  shortfalls (reconciled: 50 computed = 50 imported)" and the
  ten non-computable populations stand as notices inside the
  group, not absorbed into the count. On home-mt the queue
  reads "0 computed shortfalls" as the honest empty finding
  and the two non-computable populations stand as their own
  notices beside it, not folded into that zero.

---

## 1. home-eaf.html — Hold Board, EAF population

Re-checked criteria (round 1 fails: C5, C6):

| Criterion | Verdict |
|---|---|
| C5 States rendered as themselves | **Pass** — element cured: each of the ten non-computable notices in the Decision queue group now states what settles it, in the form "Settled by: …". Examples: "Non-computable — PSA Flat Top matting (F-95) (35 rows). … Settled by: Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)"; "Non-computable — AM-2 matting — DLA package definition (3 rows). … Settled by: 51-60A-1 (§1B)"; "Non-computable — DCP-F83 soil testing kit (Kessler K-100 family) (20 rows). … Settled by: The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)". Each notice still names the population and the missing input ("rows carry numeric requirements and no on-hand anywhere in the population; no shortfall is computable from a blank, and none is reported as zero"). |
| C6 Identity and provenance | **Pass** — elements cured: (1) every decision-queue table (Awaiting order, Missing status, Count against design, Shipped zero) now carries a Provenance column, and every row with a register item renders the full provenance state group — basis class, verification status, settled-by — e.g. ITM-00002 ROLLER ASSY, ENERGY ABS: "held · provisional · settled by: 51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)". (2) Rows with no register item carry the derivation's basis in that column instead — the seven Count against design rows render "cross-record diff carried in the register: Counted short against the designed inventory (SE package)" (five rows) or "cross-record diff carried in the register: Recorded; status as noted" (two rows). (3) The previously blank Identity cells in the Count against design rows now state the absence: "No register item row" (Quick-Connect Pin, Cone Adapters, Upper Attachment, L-Shape Screwdriver, Disposable Cones). No queue row's Identity or Provenance cell stands empty. |

**Verdict: SHOWN** — the round 1 fails (C5, C6) are cured on
the new rendering; all other criteria stand as passed in
CRITIC-LOCKDOWN-1.

## 2. home-mt.html — Hold Board, Motor Transport population

Re-checked criterion (round 1 fail: C5):

| Criterion | Verdict |
|---|---|
| C5 States rendered as themselves | **Pass** — element cured: both non-computable notices now state what settles them. "Non-computable — HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B) (20 rows). … Settled by: Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)" and "Non-computable — HMMWV M998 series — TM 9-2320-280-24P (45 rows). … Settled by: Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)". The notices still name the population and the missing input, and the population's computed queue still renders separately as "Decision queue — 0 computed shortfalls". |

**Verdict: SHOWN** — the round 1 fail (C5) is cured; all
other criteria stand as passed in CRITIC-LOCKDOWN-1.

## 3. plate-eaf.html — Coupled Plate Surface, EAF population

Re-checked criteria (round 1 fails: C2, C8, C10):

| Criterion | Verdict |
|---|---|
| C2 Hierarchy and grammar | **Pass** — element cured: in the plate index, only the rendered singular's row carries a selection affordance — PLT-DCP links to `#plate-PLT-DCP`, the one singular present in the rendering. The nine other index rows (PLT-AM2, PLT-BAK12, PLT-E28, PLT-F95, PLT-GEOPROBE, PLT-LIGHTING, PLT-M31-PROXY, PLT-TOOLROOM, PLT-VIPIR) render as plain text with no link and no anchor to an unrendered singular: no affordance to an unrendered anchor remains. The singular's return path ("Back to the plate index") stands. |
| C8 Generic-table default | **Pass** — element cured: the plate index now carries the prescribed "Callouts anchored" column, with a count on every entry (0 on all ten plates on this population, the served count). The component is composed in the design language's specified aggregate form: Plate, System, Source grade, Callouts anchored, Register items citing it, Completion mode, Settled by. |
| C10 Exemplar parity | **Pass** — element cured: the plate design record's Plate index row element now names the anchored-callout count among the row's rendered fields, with its served source (`tracker/derive/plates.py` `plate_completeness`) and its justification in the exemplar's terms, including the served-count divergence filed in `flavors/web/BACKEND-GAPS.md`; the record's Parts list element likewise names and justifies the where-used count (see plate-mt). The record now carries the elements the design language prescribes for this component. |

**Verdict: SHOWN** — the round 1 fails (C2, C8, C10) are
cured; all other criteria stand as passed in
CRITIC-LOCKDOWN-1.

## 4. plate-mt.html — Coupled Plate Surface, Motor Transport population

Re-checked criteria (round 1 fails: C2, C8, C10):

| Criterion | Verdict |
|---|---|
| C2 Hierarchy and grammar | **Pass** — element cured: in the plate index, only PLT-MT-F144's row links, to `#plate-PLT-MT-F144`, the one singular present. The five other rows (PLT-MT-APPB, PLT-MT-F169, PLT-MT-F20, PLT-MT-F333, PLT-MT-MTVR) carry no selection affordance. Inside the singular, the coupling is unchanged and still runs both ways by callout number: the callout chips (1, 2, 3, 4, 4, 5, 5, 6, 6, 7, 8, 9, 10, 11) select to `#callouts` and the parts-list rows carry their row anchors; the singular returns via "Back to the plate index". |
| C8 Generic-table default | **Pass** — both elements cured: (1) the plate index carries the "Callouts anchored" column on every entry (0 on all six plates, the served count); (2) the F144 singular's parts list now carries the "Where used (register records)" column, with a count on each of the 14 part rows (e.g. MS51943-35: 2; 2436162: 2; the remaining rows: 1). The coupled surface is composed in its specified form on both counts. |
| C10 Exemplar parity | **Pass** — element cured: the shared plate design record now names and justifies both elements in the exemplar's terms — the Plate index row element names the anchored-callout count with its derivation and justification, and the Parts list (PLT-MT-F144) element names the where-used count ("the number of register records carrying the row's part number, across every plate and population section of the register"), served by a register count per part number, justified as the reverse question the door exists to answer, carried on the row itself. The record's stated populated counts still match this rendering (six plates, five citing; F144: 14 rows, 11 distinct callouts). |

**Verdict: SHOWN** — the round 1 fails (C2, C8, C10) are
cured; all other criteria stand as passed in
CRITIC-LOCKDOWN-1.

## 5. place-eaf.html — Place Surface, EAF population (regression, light pass)

| Criterion | Verdict |
|---|---|
| C2 Hierarchy and grammar (regression) | Pass — the cure pattern applied to neighbours did not reach this surface in a breaking form: only the worked node's row (DCP kit case 5301) carries a selection affordance, to `#contents`, the singular present in the rendering; the other 48 index nodes carry no affordance (mock-scope limitation, as ruled in round 1); the singular returns via "Back to the location index" to its node (`#node-LOC-014`). |
| C4 No filler (regression) | Pass — no new text stands on this rendering that fails the removal test; headers, lens line, counts, and tray wordings each carry a surface fact, as in round 1. |

**Verdict: SHOWN** — light regression pass only, as charged;
the round 1 full pass stands.

## 6. place-mt.html — Place Surface, Motor Transport population (regression, light pass)

| Criterion | Verdict |
|---|---|
| C2 Hierarchy and grammar (regression) | Pass — only the worked node's row (Vehicle stowage — HMMWV BII) selects, to `#contents`; the other nine index nodes carry no affordance; the singular returns via "Back to the location index" to `#node-LOC-MT-010`. |
| C4 No filler (regression) | Pass — no new text fails the removal test. |

**Verdict: SHOWN** — light regression pass only, as charged;
the round 1 full pass stands.

## 7. session-eaf.html — Session Layer, EAF population

Re-checked criterion (round 1 fail: C1):

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | **Pass** — element cured: the view's personas line now reads "Personas: 2 Tool Room Custodian · 4 Material Control · 1 Maintainer · 3 Work Center Supervisor", naming persona 3, Work Center Supervisor, whose receipt-verification-at-close act the shared session record serves and whose act surface (the Close session control and close-out statement) the view renders. The line now matches the record's four served personas. |

**Verdict: SHOWN** — the round 1 fail (C1) is cured; all
other criteria stand as passed in CRITIC-LOCKDOWN-1.

## 8. session-mt.html — Session Layer, Motor Transport population

Re-checked criterion (round 1 fail: C1):

| Criterion | Verdict |
|---|---|
| C1 Persona coverage | **Pass** — element cured: the personas line now reads "Personas: 2 Tool Room Custodian · 4 Material Control · 1 Maintainer · 3 Work Center Supervisor", naming persona 3 on this population as on EAF, matching the shared record. |

**Verdict: SHOWN** — the round 1 fail (C1) is cured; all
other criteria stand as passed in CRITIC-LOCKDOWN-1.

## 9. identify-eaf.html — Identify Utility, EAF population (regression, light pass)

| Criterion | Verdict |
|---|---|
| C2 Hierarchy and grammar (regression) | Pass — the three candidate rows for MS29513-344 each link to `#answer`, the confirmed-identity singular for that same part (all candidates are records of the one part the singular answers, as ruled in round 1); no candidate selects to another subject's singular; the singular returns via "Back to the candidate list". The identify-MT cure did not disturb this surface's correct form. |
| C4 No filler (regression) | Pass — no new text fails the removal test; the singular's parallel-conflict statement still states the fact the table then shows. |

**Verdict: SHOWN** — light regression pass only, as charged;
the round 1 full pass stands.

## 10. identify-mt.html — Identify Utility, Motor Transport population

Re-checked criteria (round 1 fails: C2, C10):

| Criterion | Verdict |
|---|---|
| C2 Hierarchy and grammar | **Pass** — element cured: exactly one candidate row carries a selection affordance — the MS51943-45 row (PLT-MT-F144, callout 3) links to `#answer`, its own confirmed-identity singular (one `#answer` link in the rendering). The other four candidate rows (MS51943-33 on PLT-MT-F333; MS51943-35 on PLT-MT-F144 and on PLT-MT-F169; MS51943-36 on PLT-MT-F144) render as plain rows with no link. No selection lands on another item's singular. The singular's return path ("Back to the candidate list") stands. |
| C10 Exemplar parity | **Pass** — element cured: the identify design record's Populated (Motor Transport) state now states the worked fragment "MS51943" reaches **five records** across three plates, matching the rendering's five candidate rows (MS51943-33, MS51943-35, MS51943-35, MS51943-36, MS51943-45, on PLT-MT-F333, PLT-MT-F144, PLT-MT-F169). The record also accounts for the former sixth count without claiming it for this fragment: a sixth record of the same family stands under a different part number (8712289-4, on PLT-MT-F169) and is reached by the name fragment, not the number fragment. Record and mock now reconcile. |

**Verdict: SHOWN** — the round 1 fails (C2, C10) are cured;
all other criteria stand as passed in CRITIC-LOCKDOWN-1.

---

## Summary of verdicts

| Artifact | Verdict |
|---|---|
| home-eaf | Shown — round 1 fails C5, C6 cured |
| home-mt | Shown — round 1 fail C5 cured |
| plate-eaf | Shown — round 1 fails C2, C8, C10 cured |
| plate-mt | Shown — round 1 fails C2, C8, C10 cured |
| place-eaf | Shown — light regression pass (C2, C4) |
| place-mt | Shown — light regression pass (C2, C4) |
| session-eaf | Shown — round 1 fail C1 cured |
| session-mt | Shown — round 1 fail C1 cured |
| identify-eaf | Shown — light regression pass (C2, C4) |
| identify-mt | Shown — round 1 fails C2, C10 cured |

No artifact is returned in this round; no re-checked
criterion fails. No speculative element (D1-G1 readiness
bar, D3-G1 queue ageing, D5-G1 photo identification) appears
in any mock, and no non-computable population is rendered as
zero or empty on either home mock.
