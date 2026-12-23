# Iter 0 — Join verification (mappings.csv x plates.json)

- Mapping rows: 121; distinct entity_ids: 34
- Plate callout item_ids: 30 across 3 plates
- Plate callouts with no mapping row: 0 []
- Smoke mapping entity_ids with no plate callout: 2 ['BAK12-F10-HEAD', 'BAK12-F13-HEAD']

The 2 unmatched mapping IDs are the assemblies' head entities
(BAK12-F10-HEAD, BAK12-F13-HEAD): assembly-level depicts/documents
subjects, not callouts, so their having no callout row is expected,
not an orphan finding.

Classification (conflict C4, plan §11): the BAK12-* and MT-* IDs are
fenced analogue/sample register IDs from the smoke corpus, not tracker
ITM-* records. Per the plate contract, proxy plates state the analogue's
own items, fenced as analogue data, never re-pointed at M31 items. They
are therefore classified as fenced-analogue, not orphans; no ID was
re-pointed and no row was invented in this check. The Phase 0 gate's
'zero orphan item_id' is met under that classification, with the gate
wording itself flagged for correction under C4.

PN/SN conflation: lane1-m31-grey-hardware.csv is carried as an isolated
input class in reference_manifest.json; no grey-hardware row was merged
into any plate or register record in Iter 0.
