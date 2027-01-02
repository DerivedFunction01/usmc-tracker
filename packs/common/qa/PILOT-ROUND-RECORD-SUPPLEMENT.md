# Pilot-Round Delivery Record Supplement — Checkpoint-25 Cure Round

This supplement provides the measured record for the Round 1 pilot as delivered at Checkpoint 25 and the cure-round appendix for `checkpoint-25-cure-delivery.zip`. All entries are factual measurements and evidence only. This document makes no acceptance, approval, closure, or discharge claims; independent review occurs on the programme side.

## 1. Round and Baseline Identification

- **Round name and scope:** Round 1 pilot — HMMWV family (`m998`, `m1151`, `m1152`, `m1165`) wheel split and the additional per-instance splits carried in the Checkpoint-25 delivery.
- **Before baseline (Round 1 pilot zip):** `round-1-wheels-pilot.zip`, SHA-256 `2c62cf39c1a93d2de875c86733e6694e142ab326a4e88ca527a096605ad120df` (429,377 bytes, 22 archive entries).
- **After baseline (Checkpoint-25 delivery zip):** `checkpoint-25-delivery.zip` (reassembled from `part01` 4,441,477 bytes + `part02` 4,441,476 bytes), 8,882,953 bytes, SHA-256 `4079ce45ebbe47eebe01b4ea02b99847f9fc4ed5f00731094349b95f91448fbe` (286 archive entries).
- **Cure scope:** SVG rendition group assignment only across the 12 HMMWV SVGs (4 variants × 3 views), this record supplement, and the 4 plan-view wheel-split diagnostic PNGs. Zero OBJs, specs, manifests, LODs, text-layer inventories, renders, or proofs were modified.
- **Count basis:**
  - **OBJ meshes:** Exact count of `f ` face records per `g <group_name>` section; total faces = sum across all groups. Vertex-set and face-multiset comparisons use rounded 6-decimal `(x, y, z)` vertex tuples and exact trimmed `f ` records.
  - **Specs:** Exact count of entries in `required_subassemblies` per `veh-hmmwv-<variant>.spec.json`.
  - **SVGs:** Exact count of geometry-bearing elements (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`) assigned to each top-level `<g id="...">` component group, plus `ROOT` (shown as `<ungrouped>` in §4.2) for framing elements: 2 elements on `elev`/`front` (canvas background `<rect>` + ground `<line>`) and 1 element on `plan` (canvas background `<rect>`). Groups absent on one side are recorded with count `0`.
  - **Geometry invariance:** File-level multiset comparison of `(local_tag, sorted(all_attributes))` across all geometry-bearing elements in each SVG.

## 2. Per-Part Checklist (Pilot -> CP25 & Cure Status)

| Part / Identity Family | Source Identity (Pilot) | Standing Contract Identities (CP25 Spec ∩ OBJ) | Files Touched (Cure) | Verification Performed | Evidence |
|---|---|---|---|---|---|
| Road wheels | `MT-M998-WHEELS` | `MT-M998-WHEEL-FL`, `MT-M998-WHEEL-FR`, `MT-M998-WHEEL-RL`, `MT-M998-WHEEL-RR` (`MT-M998-SPARE-CARRIER` separate) | Elev: right-side `FR`/`RR` already split. Front: `FL`/`FR` already split. Plan `m998`: 4 corners intact. Plan `m1151`/`m1152`/`m1165`: 0 front-axle wheel polygons exist in Pilot or CP25 (occluded by `MT-M998-HOOD` `x=[103.6, 316.4]`); rear `RL`/`RR` retained, 0 fabricated. | OBJ face counts + vertex/face multiset comparison; SVG bbox/station audit; diagnostic renders. | `diagnostics/veh-hmmwv-*-wheel-split-plan-diagnostic.png` |
| Bumper & shackle decomposition | `MT-M998-BUMPER-SHACKLES` (OBJ/elev), SVG-only `MT-M998-BUMPER-BEAM`, `MT-M998-BUMPER-SHACKLE-L`, `MT-M998-BUMPER-SHACKLE-R` | `MT-M998-BUMPER-FRONT`, `MT-M998-BUMPER-FRONT-CROSS`, `MT-M998-BUMPER-REAR`, `MT-M998-BUMPER-BRACKET-RL`, `MT-M998-PINTLE-REAR`, `MT-M998-SHACKLE-FL`, `MT-M998-SHACKLE-FR`, `MT-M998-SHACKLE-RL`, `MT-M998-SHACKLE-RR` | All 12 SVGs cured; retired SVG-only/aggregate IDs removed. Note: `MT-M998-PINTLE-REAR` has 0 drawn SVG shapes in the delivered view projections where unrepresented/occluded. | 3D-to-SVG orthographic projection & bbox/width/station classification; multiset invariance check. | Cure appendix §4.2 below |
| Door glass | `door_glass` | `door_glass_fl`, `door_glass_fr`, `door_glass_rl`, `door_glass_rr` (M1152: `fl`, `fr` only) | 4 elevation SVGs cured (`door_glass` split to `door_glass_fr`/`rr` for m998/m1151/m1165; `door_glass_fr` for m1152). Plan/front already split (m1165 plan occluded). | 3D-to-SVG station matching; multiset invariance check. | Cure appendix §4.2 below |
| Headlights | `headlights` | `headlights_l`, `headlights_r` | 4 elevation SVGs cured (`headlights` -> `headlights_r`). Plan/front already split. | Right-side profile check; multiset invariance check. | Cure appendix §4.2 below |
| Rear lamps | `rear_lamps` | `rear_lamps_l`, `rear_lamps_r` | 4 elevation SVGs cured (`rear_lamps` -> `rear_lamps_r`). Plan already split; front omits rear lamps (not drawn). | Right-side profile check; multiset invariance check. | Cure appendix §4.2 below |
| Side mirrors | `side_mirrors` | `side_mirrors_l`, `side_mirrors_r` | 4 elevation SVGs cured (`side_mirrors` -> `side_mirrors_r`). Plan/front already split. | Right-side profile check; multiset invariance check. | Cure appendix §4.2 below |
| Variant-specific components | Verbatim | `armored_roof`, `gunner_shield`, `turret_ring` (m1151); `cargo_rails`, `cargo_tailgate` (m1152); `command_shelter`, `comms_mast`, `roof_hvac_pod` (m1165) | Preserved character-for-character in all views where present. | Exact ID check against two-source contract. | Cure appendix §4.2 below |

## 3. Before and After Group Inventories (Pilot Zip vs CP25 Zip)

### 3.1 OBJ Meshes (4 files)

#### `packs/common/assets/obj/vehicles/veh-hmmwv-m998.obj`
- Pilot vertices: `5236` | CP25 vertices: `5236` | Vertex-set equal: `True`
- Pilot faces: `6606` | CP25 faces: `6606` | Face-multiset equal: `True`

| Group Name | Pilot Faces | CP25 Faces |
|---|---:|---:|
| `MT-M998-BODY` | 120 | 120 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 20 |
| `MT-M998-BUMPER-FRONT` | 0 | 20 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 20 |
| `MT-M998-BUMPER-REAR` | 0 | 20 |
| `MT-M998-BUMPER-SHACKLES` | 340 | 0 |
| `MT-M998-CAB` | 690 | 690 |
| `MT-M998-CHASSIS` | 192 | 192 |
| `MT-M998-ENG-V8` | 20 | 20 |
| `MT-M998-FORDING-KIT` | 262 | 262 |
| `MT-M998-GRILLE` | 260 | 260 |
| `MT-M998-HOOD` | 520 | 520 |
| `MT-M998-PINTLE-REAR` | 0 | 20 |
| `MT-M998-SHACKLE-FL` | 0 | 70 |
| `MT-M998-SHACKLE-FR` | 0 | 70 |
| `MT-M998-SHACKLE-RL` | 0 | 50 |
| `MT-M998-SHACKLE-RR` | 0 | 50 |
| `MT-M998-SPARE-CARRIER` | 320 | 320 |
| `MT-M998-WHEEL-FL` | 0 | 564 |
| `MT-M998-WHEEL-FR` | 0 | 564 |
| `MT-M998-WHEEL-RL` | 0 | 564 |
| `MT-M998-WHEEL-RR` | 0 | 564 |
| `MT-M998-WHEELS` | 2256 | 0 |
| `door_glass` | 160 | 0 |
| `door_glass_fl` | 0 | 40 |
| `door_glass_fr` | 0 | 40 |
| `door_glass_rl` | 0 | 40 |
| `door_glass_rr` | 0 | 40 |
| `front_signals` | 382 | 382 |
| `headlights` | 324 | 0 |
| `headlights_l` | 0 | 162 |
| `headlights_r` | 0 | 162 |
| `rear_lamps` | 200 | 0 |
| `rear_lamps_l` | 0 | 100 |
| `rear_lamps_r` | 0 | 100 |
| `side_mirrors` | 320 | 0 |
| `side_mirrors_l` | 0 | 160 |
| `side_mirrors_r` | 0 | 160 |
| `windshield_glass` | 240 | 240 |
| **Total** | **6606** | **6606** |

#### `packs/common/assets/obj/vehicles/veh-hmmwv-m1151.obj`
- Pilot vertices: `5448` | CP25 vertices: `5448` | Vertex-set equal: `True`
- Pilot faces: `6879` | CP25 faces: `6879` | Face-multiset equal: `True`

| Group Name | Pilot Faces | CP25 Faces |
|---|---:|---:|
| `MT-M998-BODY` | 60 | 60 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 20 |
| `MT-M998-BUMPER-FRONT` | 0 | 20 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 20 |
| `MT-M998-BUMPER-REAR` | 0 | 20 |
| `MT-M998-BUMPER-SHACKLES` | 340 | 0 |
| `MT-M998-CAB` | 475 | 475 |
| `MT-M998-CHASSIS` | 192 | 192 |
| `MT-M998-ENG-V8` | 20 | 20 |
| `MT-M998-FORDING-KIT` | 262 | 262 |
| `MT-M998-GRILLE` | 260 | 260 |
| `MT-M998-HOOD` | 520 | 520 |
| `MT-M998-PINTLE-REAR` | 0 | 20 |
| `MT-M998-SHACKLE-FL` | 0 | 70 |
| `MT-M998-SHACKLE-FR` | 0 | 70 |
| `MT-M998-SHACKLE-RL` | 0 | 50 |
| `MT-M998-SHACKLE-RR` | 0 | 50 |
| `MT-M998-SPARE-CARRIER` | 320 | 320 |
| `MT-M998-WHEEL-FL` | 0 | 564 |
| `MT-M998-WHEEL-FR` | 0 | 564 |
| `MT-M998-WHEEL-RL` | 0 | 564 |
| `MT-M998-WHEEL-RR` | 0 | 564 |
| `MT-M998-WHEELS` | 2256 | 0 |
| `armored_roof` | 160 | 160 |
| `door_glass` | 160 | 0 |
| `door_glass_fl` | 0 | 40 |
| `door_glass_fr` | 0 | 40 |
| `door_glass_rl` | 0 | 40 |
| `door_glass_rr` | 0 | 40 |
| `front_signals` | 382 | 382 |
| `gunner_shield` | 180 | 180 |
| `headlights` | 324 | 0 |
| `headlights_l` | 0 | 162 |
| `headlights_r` | 0 | 162 |
| `rear_lamps` | 200 | 0 |
| `rear_lamps_l` | 0 | 100 |
| `rear_lamps_r` | 0 | 100 |
| `side_mirrors` | 320 | 0 |
| `side_mirrors_l` | 0 | 160 |
| `side_mirrors_r` | 0 | 160 |
| `turret_ring` | 208 | 208 |
| `windshield_glass` | 240 | 240 |
| **Total** | **6879** | **6879** |

#### `packs/common/assets/obj/vehicles/veh-hmmwv-m1152.obj`
- Pilot vertices: `5244` | CP25 vertices: `5244` | Vertex-set equal: `True`
- Pilot faces: `6622` | CP25 faces: `6622` | Face-multiset equal: `True`

| Group Name | Pilot Faces | CP25 Faces |
|---|---:|---:|
| `MT-M998-BODY` | 156 | 156 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 20 |
| `MT-M998-BUMPER-FRONT` | 0 | 20 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 20 |
| `MT-M998-BUMPER-REAR` | 0 | 20 |
| `MT-M998-BUMPER-SHACKLES` | 340 | 0 |
| `MT-M998-CAB` | 310 | 310 |
| `MT-M998-CHASSIS` | 192 | 192 |
| `MT-M998-ENG-V8` | 20 | 20 |
| `MT-M998-FORDING-KIT` | 262 | 262 |
| `MT-M998-GRILLE` | 260 | 260 |
| `MT-M998-HOOD` | 520 | 520 |
| `MT-M998-PINTLE-REAR` | 0 | 20 |
| `MT-M998-SHACKLE-FL` | 0 | 70 |
| `MT-M998-SHACKLE-FR` | 0 | 70 |
| `MT-M998-SHACKLE-RL` | 0 | 50 |
| `MT-M998-SHACKLE-RR` | 0 | 50 |
| `MT-M998-SPARE-CARRIER` | 320 | 320 |
| `MT-M998-WHEEL-FL` | 0 | 564 |
| `MT-M998-WHEEL-FR` | 0 | 564 |
| `MT-M998-WHEEL-RL` | 0 | 564 |
| `MT-M998-WHEEL-RR` | 0 | 564 |
| `MT-M998-WHEELS` | 2256 | 0 |
| `cargo_rails` | 360 | 360 |
| `cargo_tailgate` | 80 | 80 |
| `door_glass` | 80 | 0 |
| `door_glass_fl` | 0 | 40 |
| `door_glass_fr` | 0 | 40 |
| `front_signals` | 382 | 382 |
| `headlights` | 324 | 0 |
| `headlights_l` | 0 | 162 |
| `headlights_r` | 0 | 162 |
| `rear_lamps` | 200 | 0 |
| `rear_lamps_l` | 0 | 100 |
| `rear_lamps_r` | 0 | 100 |
| `side_mirrors` | 320 | 0 |
| `side_mirrors_l` | 0 | 160 |
| `side_mirrors_r` | 0 | 160 |
| `windshield_glass` | 240 | 240 |
| **Total** | **6622** | **6622** |

#### `packs/common/assets/obj/vehicles/veh-hmmwv-m1165.obj`
- Pilot vertices: `5608` | CP25 vertices: `5608` | Vertex-set equal: `True`
- Pilot faces: `7084` | CP25 faces: `7084` | Face-multiset equal: `True`

| Group Name | Pilot Faces | CP25 Faces |
|---|---:|---:|
| `MT-M998-BODY` | 60 | 60 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 20 |
| `MT-M998-BUMPER-FRONT` | 0 | 20 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 20 |
| `MT-M998-BUMPER-REAR` | 0 | 20 |
| `MT-M998-BUMPER-SHACKLES` | 340 | 0 |
| `MT-M998-CAB` | 250 | 250 |
| `MT-M998-CHASSIS` | 192 | 192 |
| `MT-M998-ENG-V8` | 20 | 20 |
| `MT-M998-FORDING-KIT` | 262 | 262 |
| `MT-M998-GRILLE` | 260 | 260 |
| `MT-M998-HOOD` | 520 | 520 |
| `MT-M998-PINTLE-REAR` | 0 | 20 |
| `MT-M998-SHACKLE-FL` | 0 | 70 |
| `MT-M998-SHACKLE-FR` | 0 | 70 |
| `MT-M998-SHACKLE-RL` | 0 | 50 |
| `MT-M998-SHACKLE-RR` | 0 | 50 |
| `MT-M998-SPARE-CARRIER` | 376 | 376 |
| `MT-M998-WHEEL-FL` | 0 | 564 |
| `MT-M998-WHEEL-FR` | 0 | 564 |
| `MT-M998-WHEEL-RL` | 0 | 564 |
| `MT-M998-WHEEL-RR` | 0 | 564 |
| `MT-M998-WHEELS` | 2256 | 0 |
| `command_shelter` | 480 | 480 |
| `comms_mast` | 212 | 212 |
| `door_glass` | 160 | 0 |
| `door_glass_fl` | 0 | 40 |
| `door_glass_fr` | 0 | 40 |
| `door_glass_rl` | 0 | 40 |
| `door_glass_rr` | 0 | 40 |
| `front_signals` | 382 | 382 |
| `headlights` | 324 | 0 |
| `headlights_l` | 0 | 162 |
| `headlights_r` | 0 | 162 |
| `rear_lamps` | 200 | 0 |
| `rear_lamps_l` | 0 | 100 |
| `rear_lamps_r` | 0 | 100 |
| `roof_hvac_pod` | 230 | 230 |
| `side_mirrors` | 320 | 0 |
| `side_mirrors_l` | 0 | 160 |
| `side_mirrors_r` | 0 | 160 |
| `windshield_glass` | 240 | 240 |
| **Total** | **7084** | **7084** |

### 3.2 Specs (`required_subassemblies`, 4 files)

#### `packs/common/assets/geometry/vehicles/veh-hmmwv-m998.spec.json`
- Pilot entry count: `16` | CP25 entry count: `33`

| Group ID | In Pilot | In CP25 |
|---|---|---|
| `MT-M998-BODY` | Yes | Yes |
| `MT-M998-BUMPER-BRACKET-RL` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT-CROSS` | No (0) | Yes |
| `MT-M998-BUMPER-REAR` | No (0) | Yes |
| `MT-M998-BUMPER-SHACKLES` | Yes | No (0) |
| `MT-M998-CAB` | Yes | Yes |
| `MT-M998-CHASSIS` | Yes | Yes |
| `MT-M998-ENG-V8` | Yes | Yes |
| `MT-M998-FORDING-KIT` | Yes | Yes |
| `MT-M998-GRILLE` | Yes | Yes |
| `MT-M998-HOOD` | Yes | Yes |
| `MT-M998-PINTLE-REAR` | No (0) | Yes |
| `MT-M998-SHACKLE-FL` | No (0) | Yes |
| `MT-M998-SHACKLE-FR` | No (0) | Yes |
| `MT-M998-SHACKLE-RL` | No (0) | Yes |
| `MT-M998-SHACKLE-RR` | No (0) | Yes |
| `MT-M998-SPARE-CARRIER` | Yes | Yes |
| `MT-M998-WHEEL-FL` | No (0) | Yes |
| `MT-M998-WHEEL-FR` | No (0) | Yes |
| `MT-M998-WHEEL-RL` | No (0) | Yes |
| `MT-M998-WHEEL-RR` | No (0) | Yes |
| `MT-M998-WHEELS` | Yes | No (0) |
| `door_glass` | Yes | No (0) |
| `door_glass_fl` | No (0) | Yes |
| `door_glass_fr` | No (0) | Yes |
| `door_glass_rl` | No (0) | Yes |
| `door_glass_rr` | No (0) | Yes |
| `front_signals` | Yes | Yes |
| `headlights` | Yes | No (0) |
| `headlights_l` | No (0) | Yes |
| `headlights_r` | No (0) | Yes |
| `rear_lamps` | Yes | No (0) |
| `rear_lamps_l` | No (0) | Yes |
| `rear_lamps_r` | No (0) | Yes |
| `side_mirrors` | Yes | No (0) |
| `side_mirrors_l` | No (0) | Yes |
| `side_mirrors_r` | No (0) | Yes |
| `windshield_glass` | Yes | Yes |

#### `packs/common/assets/geometry/vehicles/veh-hmmwv-m1151.spec.json`
- Pilot entry count: `19` | CP25 entry count: `36`

| Group ID | In Pilot | In CP25 |
|---|---|---|
| `MT-M998-BODY` | Yes | Yes |
| `MT-M998-BUMPER-BRACKET-RL` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT-CROSS` | No (0) | Yes |
| `MT-M998-BUMPER-REAR` | No (0) | Yes |
| `MT-M998-BUMPER-SHACKLES` | Yes | No (0) |
| `MT-M998-CAB` | Yes | Yes |
| `MT-M998-CHASSIS` | Yes | Yes |
| `MT-M998-ENG-V8` | Yes | Yes |
| `MT-M998-FORDING-KIT` | Yes | Yes |
| `MT-M998-GRILLE` | Yes | Yes |
| `MT-M998-HOOD` | Yes | Yes |
| `MT-M998-PINTLE-REAR` | No (0) | Yes |
| `MT-M998-SHACKLE-FL` | No (0) | Yes |
| `MT-M998-SHACKLE-FR` | No (0) | Yes |
| `MT-M998-SHACKLE-RL` | No (0) | Yes |
| `MT-M998-SHACKLE-RR` | No (0) | Yes |
| `MT-M998-SPARE-CARRIER` | Yes | Yes |
| `MT-M998-WHEEL-FL` | No (0) | Yes |
| `MT-M998-WHEEL-FR` | No (0) | Yes |
| `MT-M998-WHEEL-RL` | No (0) | Yes |
| `MT-M998-WHEEL-RR` | No (0) | Yes |
| `MT-M998-WHEELS` | Yes | No (0) |
| `armored_roof` | Yes | Yes |
| `door_glass` | Yes | No (0) |
| `door_glass_fl` | No (0) | Yes |
| `door_glass_fr` | No (0) | Yes |
| `door_glass_rl` | No (0) | Yes |
| `door_glass_rr` | No (0) | Yes |
| `front_signals` | Yes | Yes |
| `gunner_shield` | Yes | Yes |
| `headlights` | Yes | No (0) |
| `headlights_l` | No (0) | Yes |
| `headlights_r` | No (0) | Yes |
| `rear_lamps` | Yes | No (0) |
| `rear_lamps_l` | No (0) | Yes |
| `rear_lamps_r` | No (0) | Yes |
| `side_mirrors` | Yes | No (0) |
| `side_mirrors_l` | No (0) | Yes |
| `side_mirrors_r` | No (0) | Yes |
| `turret_ring` | Yes | Yes |
| `windshield_glass` | Yes | Yes |

#### `packs/common/assets/geometry/vehicles/veh-hmmwv-m1152.spec.json`
- Pilot entry count: `18` | CP25 entry count: `33`

| Group ID | In Pilot | In CP25 |
|---|---|---|
| `MT-M998-BODY` | Yes | Yes |
| `MT-M998-BUMPER-BRACKET-RL` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT-CROSS` | No (0) | Yes |
| `MT-M998-BUMPER-REAR` | No (0) | Yes |
| `MT-M998-BUMPER-SHACKLES` | Yes | No (0) |
| `MT-M998-CAB` | Yes | Yes |
| `MT-M998-CHASSIS` | Yes | Yes |
| `MT-M998-ENG-V8` | Yes | Yes |
| `MT-M998-FORDING-KIT` | Yes | Yes |
| `MT-M998-GRILLE` | Yes | Yes |
| `MT-M998-HOOD` | Yes | Yes |
| `MT-M998-PINTLE-REAR` | No (0) | Yes |
| `MT-M998-SHACKLE-FL` | No (0) | Yes |
| `MT-M998-SHACKLE-FR` | No (0) | Yes |
| `MT-M998-SHACKLE-RL` | No (0) | Yes |
| `MT-M998-SHACKLE-RR` | No (0) | Yes |
| `MT-M998-SPARE-CARRIER` | Yes | Yes |
| `MT-M998-WHEEL-FL` | No (0) | Yes |
| `MT-M998-WHEEL-FR` | No (0) | Yes |
| `MT-M998-WHEEL-RL` | No (0) | Yes |
| `MT-M998-WHEEL-RR` | No (0) | Yes |
| `MT-M998-WHEELS` | Yes | No (0) |
| `cargo_rails` | Yes | Yes |
| `cargo_tailgate` | Yes | Yes |
| `door_glass` | Yes | No (0) |
| `door_glass_fl` | No (0) | Yes |
| `door_glass_fr` | No (0) | Yes |
| `front_signals` | Yes | Yes |
| `headlights` | Yes | No (0) |
| `headlights_l` | No (0) | Yes |
| `headlights_r` | No (0) | Yes |
| `rear_lamps` | Yes | No (0) |
| `rear_lamps_l` | No (0) | Yes |
| `rear_lamps_r` | No (0) | Yes |
| `side_mirrors` | Yes | No (0) |
| `side_mirrors_l` | No (0) | Yes |
| `side_mirrors_r` | No (0) | Yes |
| `windshield_glass` | Yes | Yes |

#### `packs/common/assets/geometry/vehicles/veh-hmmwv-m1165.spec.json`
- Pilot entry count: `19` | CP25 entry count: `36`

| Group ID | In Pilot | In CP25 |
|---|---|---|
| `MT-M998-BODY` | Yes | Yes |
| `MT-M998-BUMPER-BRACKET-RL` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT` | No (0) | Yes |
| `MT-M998-BUMPER-FRONT-CROSS` | No (0) | Yes |
| `MT-M998-BUMPER-REAR` | No (0) | Yes |
| `MT-M998-BUMPER-SHACKLES` | Yes | No (0) |
| `MT-M998-CAB` | Yes | Yes |
| `MT-M998-CHASSIS` | Yes | Yes |
| `MT-M998-ENG-V8` | Yes | Yes |
| `MT-M998-FORDING-KIT` | Yes | Yes |
| `MT-M998-GRILLE` | Yes | Yes |
| `MT-M998-HOOD` | Yes | Yes |
| `MT-M998-PINTLE-REAR` | No (0) | Yes |
| `MT-M998-SHACKLE-FL` | No (0) | Yes |
| `MT-M998-SHACKLE-FR` | No (0) | Yes |
| `MT-M998-SHACKLE-RL` | No (0) | Yes |
| `MT-M998-SHACKLE-RR` | No (0) | Yes |
| `MT-M998-SPARE-CARRIER` | Yes | Yes |
| `MT-M998-WHEEL-FL` | No (0) | Yes |
| `MT-M998-WHEEL-FR` | No (0) | Yes |
| `MT-M998-WHEEL-RL` | No (0) | Yes |
| `MT-M998-WHEEL-RR` | No (0) | Yes |
| `MT-M998-WHEELS` | Yes | No (0) |
| `command_shelter` | Yes | Yes |
| `comms_mast` | Yes | Yes |
| `door_glass` | Yes | No (0) |
| `door_glass_fl` | No (0) | Yes |
| `door_glass_fr` | No (0) | Yes |
| `door_glass_rl` | No (0) | Yes |
| `door_glass_rr` | No (0) | Yes |
| `front_signals` | Yes | Yes |
| `headlights` | Yes | No (0) |
| `headlights_l` | No (0) | Yes |
| `headlights_r` | No (0) | Yes |
| `rear_lamps` | Yes | No (0) |
| `rear_lamps_l` | No (0) | Yes |
| `rear_lamps_r` | No (0) | Yes |
| `roof_hvac_pod` | Yes | Yes |
| `side_mirrors` | Yes | No (0) |
| `side_mirrors_l` | No (0) | Yes |
| `side_mirrors_r` | No (0) | Yes |
| `windshield_glass` | Yes | Yes |

### 3.3 SVG Renditions — Pilot vs CP25 (12 files)

*(Note: `ROOT` rows in §3.3 correspond to `<ungrouped>` in §4.2 — 2 framing elements on `elev`/`front` and 1 on `plan`.)*

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg`
- Geometry-element total: Pilot `801` | CP25 `801` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 12 | 12 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 40 |
| `MT-M998-CAB` | 100 | 100 |
| `MT-M998-CHASSIS` | 10 | 10 |
| `MT-M998-ENG-V8` | 1 | 1 |
| `MT-M998-FORDING-KIT` | 43 | 43 |
| `MT-M998-GRILLE` | 17 | 17 |
| `MT-M998-HOOD` | 53 | 53 |
| `MT-M998-SPARE-CARRIER` | 43 | 43 |
| `MT-M998-WHEEL-FR` | 0 | 160 |
| `MT-M998-WHEEL-RR` | 0 | 160 |
| `MT-M998-WHEELS` | 320 | 0 |
| `ROOT` | 2 | 2 |
| `door_glass` | 17 | 17 |
| `front_signals` | 42 | 42 |
| `headlights` | 27 | 27 |
| `rear_lamps` | 14 | 14 |
| `side_mirrors` | 19 | 19 |
| `windshield_glass` | 41 | 41 |
| **Total** | **801** | **801** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg`
- Geometry-element total: Pilot `787` | CP25 `787` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 6 | 6 |
| `MT-M998-BUMPER-BEAM` | 0 | 8 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLES` | 34 | 0 |
| `MT-M998-CAB` | 61 | 61 |
| `MT-M998-CHASSIS` | 32 | 32 |
| `MT-M998-FORDING-KIT` | 54 | 54 |
| `MT-M998-GRILLE` | 71 | 71 |
| `MT-M998-HOOD` | 92 | 92 |
| `MT-M998-WHEEL-FL` | 0 | 58 |
| `MT-M998-WHEEL-FR` | 0 | 58 |
| `MT-M998-WHEELS` | 116 | 0 |
| `ROOT` | 2 | 2 |
| `door_glass` | 20 | 0 |
| `door_glass_fl` | 0 | 11 |
| `door_glass_fr` | 0 | 9 |
| `front_signals` | 69 | 69 |
| `headlights` | 108 | 0 |
| `headlights_l` | 0 | 54 |
| `headlights_r` | 0 | 54 |
| `side_mirrors` | 60 | 0 |
| `side_mirrors_l` | 0 | 30 |
| `side_mirrors_r` | 0 | 30 |
| `windshield_glass` | 62 | 62 |
| **Total** | **787** | **787** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg`
- Geometry-element total: Pilot `1136` | CP25 `1136` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 7 | 7 |
| `MT-M998-BUMPER-BEAM` | 0 | 10 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 31 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 38 |
| `MT-M998-BUMPER-SHACKLES` | 79 | 0 |
| `MT-M998-CAB` | 176 | 176 |
| `MT-M998-FORDING-KIT` | 72 | 72 |
| `MT-M998-GRILLE` | 111 | 111 |
| `MT-M998-HOOD` | 112 | 112 |
| `MT-M998-SPARE-CARRIER` | 53 | 53 |
| `MT-M998-WHEEL-FL` | 0 | 42 |
| `MT-M998-WHEEL-FR` | 0 | 42 |
| `MT-M998-WHEEL-RL` | 0 | 33 |
| `MT-M998-WHEEL-RR` | 0 | 33 |
| `MT-M998-WHEELS` | 150 | 0 |
| `ROOT` | 1 | 1 |
| `door_glass` | 44 | 0 |
| `door_glass_fl` | 0 | 12 |
| `door_glass_fr` | 0 | 12 |
| `door_glass_rl` | 0 | 10 |
| `door_glass_rr` | 0 | 10 |
| `front_signals` | 84 | 84 |
| `headlights` | 92 | 0 |
| `headlights_l` | 0 | 46 |
| `headlights_r` | 0 | 46 |
| `rear_lamps` | 28 | 0 |
| `rear_lamps_l` | 0 | 14 |
| `rear_lamps_r` | 0 | 14 |
| `side_mirrors` | 68 | 0 |
| `side_mirrors_l` | 0 | 34 |
| `side_mirrors_r` | 0 | 34 |
| `windshield_glass` | 59 | 59 |
| **Total** | **1136** | **1136** |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg`
- Geometry-element total: Pilot `816` | CP25 `816` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 6 | 6 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 40 |
| `MT-M998-CAB` | 68 | 68 |
| `MT-M998-CHASSIS` | 10 | 10 |
| `MT-M998-ENG-V8` | 1 | 1 |
| `MT-M998-FORDING-KIT` | 50 | 50 |
| `MT-M998-GRILLE` | 17 | 17 |
| `MT-M998-HOOD` | 53 | 53 |
| `MT-M998-SPARE-CARRIER` | 43 | 43 |
| `MT-M998-WHEEL-FR` | 0 | 160 |
| `MT-M998-WHEEL-RR` | 0 | 160 |
| `MT-M998-WHEELS` | 320 | 0 |
| `ROOT` | 2 | 2 |
| `armored_roof` | 14 | 14 |
| `door_glass` | 14 | 14 |
| `front_signals` | 42 | 42 |
| `gunner_shield` | 21 | 21 |
| `headlights` | 27 | 27 |
| `rear_lamps` | 14 | 14 |
| `side_mirrors` | 19 | 19 |
| `turret_ring` | 19 | 19 |
| `windshield_glass` | 36 | 36 |
| **Total** | **816** | **816** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg`
- Geometry-element total: Pilot `827` | CP25 `827` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 6 | 6 |
| `MT-M998-BUMPER-BEAM` | 0 | 8 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 12 |
| `MT-M998-BUMPER-SHACKLES` | 33 | 0 |
| `MT-M998-CAB` | 61 | 61 |
| `MT-M998-CHASSIS` | 32 | 32 |
| `MT-M998-FORDING-KIT` | 54 | 54 |
| `MT-M998-GRILLE` | 71 | 71 |
| `MT-M998-HOOD` | 95 | 95 |
| `MT-M998-WHEEL-FL` | 0 | 55 |
| `MT-M998-WHEEL-FR` | 0 | 55 |
| `MT-M998-WHEELS` | 110 | 0 |
| `ROOT` | 2 | 2 |
| `armored_roof` | 4 | 4 |
| `door_glass` | 23 | 0 |
| `door_glass_fl` | 0 | 13 |
| `door_glass_fr` | 0 | 10 |
| `front_signals` | 68 | 68 |
| `gunner_shield` | 20 | 20 |
| `headlights` | 108 | 0 |
| `headlights_l` | 0 | 54 |
| `headlights_r` | 0 | 54 |
| `side_mirrors` | 60 | 0 |
| `side_mirrors_l` | 0 | 30 |
| `side_mirrors_r` | 0 | 30 |
| `turret_ring` | 16 | 16 |
| `windshield_glass` | 64 | 64 |
| **Total** | **827** | **827** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg`
- Geometry-element total: Pilot `1231` | CP25 `1231` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 10 | 10 |
| `MT-M998-BUMPER-BEAM` | 0 | 7 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 33 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 36 |
| `MT-M998-BUMPER-SHACKLES` | 76 | 0 |
| `MT-M998-CAB` | 116 | 116 |
| `MT-M998-FORDING-KIT` | 72 | 72 |
| `MT-M998-GRILLE` | 115 | 115 |
| `MT-M998-HOOD` | 116 | 116 |
| `MT-M998-SPARE-CARRIER` | 54 | 54 |
| `MT-M998-WHEEL-RL` | 0 | 64 |
| `MT-M998-WHEEL-RR` | 0 | 66 |
| `MT-M998-WHEELS` | 130 | 0 |
| `ROOT` | 1 | 1 |
| `armored_roof` | 42 | 42 |
| `door_glass` | 40 | 0 |
| `door_glass_fl` | 0 | 10 |
| `door_glass_fr` | 0 | 10 |
| `door_glass_rl` | 0 | 10 |
| `door_glass_rr` | 0 | 10 |
| `front_signals` | 84 | 84 |
| `gunner_shield` | 42 | 42 |
| `headlights` | 90 | 0 |
| `headlights_l` | 0 | 45 |
| `headlights_r` | 0 | 45 |
| `rear_lamps` | 30 | 0 |
| `rear_lamps_l` | 0 | 15 |
| `rear_lamps_r` | 0 | 15 |
| `side_mirrors` | 68 | 0 |
| `side_mirrors_l` | 0 | 34 |
| `side_mirrors_r` | 0 | 34 |
| `turret_ring` | 90 | 90 |
| `windshield_glass` | 55 | 55 |
| **Total** | **1231** | **1231** |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg`
- Geometry-element total: Pilot `756` | CP25 `756` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 25 | 25 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 40 |
| `MT-M998-CAB` | 34 | 34 |
| `MT-M998-CHASSIS` | 10 | 10 |
| `MT-M998-ENG-V8` | 1 | 1 |
| `MT-M998-FORDING-KIT` | 43 | 43 |
| `MT-M998-GRILLE` | 17 | 17 |
| `MT-M998-HOOD` | 53 | 53 |
| `MT-M998-SPARE-CARRIER` | 42 | 42 |
| `MT-M998-WHEEL-FR` | 0 | 160 |
| `MT-M998-WHEEL-RR` | 0 | 160 |
| `MT-M998-WHEELS` | 320 | 0 |
| `ROOT` | 2 | 2 |
| `cargo_rails` | 18 | 18 |
| `cargo_tailgate` | 7 | 7 |
| `door_glass` | 7 | 7 |
| `front_signals` | 42 | 42 |
| `headlights` | 27 | 27 |
| `rear_lamps` | 14 | 14 |
| `side_mirrors` | 19 | 19 |
| `windshield_glass` | 35 | 35 |
| **Total** | **756** | **756** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg`
- Geometry-element total: Pilot `810` | CP25 `810` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 16 | 16 |
| `MT-M998-BUMPER-BEAM` | 0 | 8 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLES` | 34 | 0 |
| `MT-M998-CAB` | 51 | 51 |
| `MT-M998-CHASSIS` | 32 | 32 |
| `MT-M998-FORDING-KIT` | 61 | 61 |
| `MT-M998-GRILLE` | 71 | 71 |
| `MT-M998-HOOD` | 95 | 95 |
| `MT-M998-WHEEL-FL` | 0 | 55 |
| `MT-M998-WHEEL-FR` | 0 | 55 |
| `MT-M998-WHEELS` | 110 | 0 |
| `ROOT` | 2 | 2 |
| `cargo_rails` | 12 | 12 |
| `door_glass` | 26 | 0 |
| `door_glass_fl` | 0 | 14 |
| `door_glass_fr` | 0 | 12 |
| `front_signals` | 68 | 68 |
| `headlights` | 108 | 0 |
| `headlights_l` | 0 | 54 |
| `headlights_r` | 0 | 54 |
| `side_mirrors` | 60 | 0 |
| `side_mirrors_l` | 0 | 30 |
| `side_mirrors_r` | 0 | 30 |
| `windshield_glass` | 64 | 64 |
| **Total** | **810** | **810** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg`
- Geometry-element total: Pilot `1015` | CP25 `1015` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 28 | 28 |
| `MT-M998-BUMPER-BEAM` | 0 | 7 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 35 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 36 |
| `MT-M998-BUMPER-SHACKLES` | 78 | 0 |
| `MT-M998-CAB` | 34 | 34 |
| `MT-M998-FORDING-KIT` | 69 | 69 |
| `MT-M998-GRILLE` | 115 | 115 |
| `MT-M998-HOOD` | 116 | 116 |
| `MT-M998-SPARE-CARRIER` | 53 | 53 |
| `MT-M998-WHEEL-RL` | 0 | 37 |
| `MT-M998-WHEEL-RR` | 0 | 37 |
| `MT-M998-WHEELS` | 74 | 0 |
| `ROOT` | 1 | 1 |
| `cargo_rails` | 104 | 104 |
| `cargo_tailgate` | 11 | 11 |
| `front_signals` | 84 | 84 |
| `headlights` | 99 | 0 |
| `headlights_l` | 0 | 49 |
| `headlights_r` | 0 | 50 |
| `rear_lamps` | 26 | 0 |
| `rear_lamps_l` | 0 | 13 |
| `rear_lamps_r` | 0 | 13 |
| `side_mirrors` | 68 | 0 |
| `side_mirrors_l` | 0 | 34 |
| `side_mirrors_r` | 0 | 34 |
| `windshield_glass` | 55 | 55 |
| **Total** | **1015** | **1015** |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg`
- Geometry-element total: Pilot `854` | CP25 `854` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 6 | 6 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 40 |
| `MT-M998-CAB` | 30 | 30 |
| `MT-M998-CHASSIS` | 10 | 10 |
| `MT-M998-ENG-V8` | 1 | 1 |
| `MT-M998-FORDING-KIT` | 43 | 43 |
| `MT-M998-GRILLE` | 17 | 17 |
| `MT-M998-HOOD` | 53 | 53 |
| `MT-M998-SPARE-CARRIER` | 46 | 46 |
| `MT-M998-WHEEL-FR` | 0 | 160 |
| `MT-M998-WHEEL-RR` | 0 | 160 |
| `MT-M998-WHEELS` | 320 | 0 |
| `ROOT` | 2 | 2 |
| `command_shelter` | 63 | 63 |
| `comms_mast` | 41 | 41 |
| `door_glass` | 14 | 14 |
| `front_signals` | 42 | 42 |
| `headlights` | 27 | 27 |
| `rear_lamps` | 14 | 14 |
| `roof_hvac_pod` | 33 | 33 |
| `side_mirrors` | 19 | 19 |
| `windshield_glass` | 33 | 33 |
| **Total** | **854** | **854** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg`
- Geometry-element total: Pilot `888` | CP25 `888` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BODY` | 6 | 6 |
| `MT-M998-BUMPER-BEAM` | 0 | 8 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 13 |
| `MT-M998-BUMPER-SHACKLES` | 34 | 0 |
| `MT-M998-CAB` | 44 | 44 |
| `MT-M998-CHASSIS` | 32 | 32 |
| `MT-M998-FORDING-KIT` | 61 | 61 |
| `MT-M998-GRILLE` | 71 | 71 |
| `MT-M998-HOOD` | 95 | 95 |
| `MT-M998-WHEEL-FL` | 0 | 55 |
| `MT-M998-WHEEL-FR` | 0 | 55 |
| `MT-M998-WHEELS` | 110 | 0 |
| `ROOT` | 2 | 2 |
| `command_shelter` | 40 | 40 |
| `comms_mast` | 40 | 40 |
| `door_glass` | 23 | 0 |
| `door_glass_fl` | 0 | 12 |
| `door_glass_fr` | 0 | 11 |
| `front_signals` | 68 | 68 |
| `headlights` | 108 | 0 |
| `headlights_l` | 0 | 54 |
| `headlights_r` | 0 | 54 |
| `roof_hvac_pod` | 30 | 30 |
| `side_mirrors` | 60 | 0 |
| `side_mirrors_l` | 0 | 30 |
| `side_mirrors_r` | 0 | 30 |
| `windshield_glass` | 64 | 64 |
| **Total** | **888** | **888** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg`
- Geometry-element total: Pilot `1029` | CP25 `1029` | Element/attribute multiset equal: `True`

| Group ID | Pilot Count | CP25 Count |
|---|---:|---:|
| `MT-M998-BUMPER-BEAM` | 0 | 7 |
| `MT-M998-BUMPER-SHACKLE-L` | 0 | 35 |
| `MT-M998-BUMPER-SHACKLE-R` | 0 | 38 |
| `MT-M998-BUMPER-SHACKLES` | 80 | 0 |
| `MT-M998-CAB` | 27 | 27 |
| `MT-M998-FORDING-KIT` | 69 | 69 |
| `MT-M998-GRILLE` | 115 | 115 |
| `MT-M998-HOOD` | 116 | 116 |
| `MT-M998-SPARE-CARRIER` | 59 | 59 |
| `MT-M998-WHEEL-RL` | 0 | 7 |
| `MT-M998-WHEEL-RR` | 0 | 7 |
| `MT-M998-WHEELS` | 14 | 0 |
| `ROOT` | 1 | 1 |
| `command_shelter` | 60 | 60 |
| `comms_mast` | 79 | 79 |
| `front_signals` | 84 | 84 |
| `headlights` | 91 | 0 |
| `headlights_l` | 0 | 46 |
| `headlights_r` | 0 | 45 |
| `rear_lamps` | 26 | 0 |
| `rear_lamps_l` | 0 | 13 |
| `rear_lamps_r` | 0 | 13 |
| `roof_hvac_pod` | 85 | 85 |
| `side_mirrors` | 68 | 0 |
| `side_mirrors_l` | 0 | 34 |
| `side_mirrors_r` | 0 | 34 |
| `windshield_glass` | 55 | 55 |
| **Total** | **1029** | **1029** |

## 4. Cure-Round Appendix

### 4.1 Changed vs Unchanged Audited SVGs

All **12** HMMWV SVGs required group-assignment curing because each CP25 file carried retired SVG-only or aggregate group IDs (`MT-M998-BUMPER-SHACKLES`, `MT-M998-BUMPER-BEAM`, `MT-M998-BUMPER-SHACKLE-L`, `MT-M998-BUMPER-SHACKLE-R`, `door_glass`, `headlights`, `rear_lamps`, `side_mirrors`). Zero audited SVGs were left unchanged.

Top-level `<g id="...">` element order in every cured SVG is sorted alphabetically by `id` for deterministic output. Framing elements remain outside component `<g>` wrappers: `<rect>` background and ground `<line>` on `elev`/`front` (2 elements), and `<rect>` background on `plan` (1 element).

**P1-1 Plan Wheel Occlusion Finding (Conflict / Stop for Ruling, Zero Geometry Fabricated):**
In `veh-hmmwv-m1151-top.svg`, `veh-hmmwv-m1152-top.svg`, and `veh-hmmwv-m1165-top.svg`, **zero front-axle (`+X`, SVG `cy > 320`) wheel polygons exist anywhere in either the Pilot zip or the CP25 zip**. Measurement confirms that on M998 the hood spans `x=[105.10, 314.90]` allowing the front wheels (`x=[104.00, 105.10]` and `[314.90, 316.00]`, 42 polygons each) to remain visible. On M1151, M1152, and M1165, `MT-M998-HOOD` spans `x=[103.60, 316.40]` (1.5 px wider per side), completely occluding the front wheels in the top-down render. All wheel polygons present in those three files lie strictly on the rear axle (`y=124.0..213.9`): M1151 (`RL=64, RR=66`), M1152 (`RL=37, RR=37`), M1165 (`RL=7, RR=7`). Per Supplement §2, no front-wheel shapes were fabricated.

**Builder Lint Note:** `skills/design/svg_graphics/tools/lint_svg.py` from `spec-driven-starter.zip` returned `rc=1` on all 12 SVGs solely because it enforces slide-deck spot canvases (`[(480, 360), (360, 480), (420, 420)]`) and shape-count limits, whereas CP25 vehicle orthographic SVGs are locked to `viewBox` `0 0 640 360` / `0 0 480 380` / `0 0 420 640` and 756–1,231 geometry elements under the geometry-invariance rule.

### 4.2 Strict XML, Geometry Invariance, and Before/After Inventories (CP25 vs Cured)

All tables below are generated directly from the CP25 baseline SVGs (`4079ce45ebbe47eebe01b4ea02b99847f9fc4ed5f00731094349b95f91448fbe`) and the cured SVGs (Iteration 3 geometry assignments, top-level `<g id>` order sorted alphabetically in Iteration 5). Every SVG is strict XML, has `0` forbidden elements, `0` external references, and an identical `(local_tag, sorted_attrs)` geometry multiset relative to CP25.

| SVG Path | Strict XML | Total (CP25 / Cured) | Multiset Equal | Non-Contract `<g>` | Forbidden | Ext Refs |
|---|---|---:|---|---:|---:|---:|
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg` | True | 801 / 801 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | True | 787 / 787 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | True | 1136 / 1136 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg` | True | 816 / 816 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | True | 827 / 827 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | True | 1231 / 1231 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg` | True | 756 / 756 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | True | 810 / 810 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | True | 1015 / 1015 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg` | True | 854 / 854 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | True | 888 / 888 | True | 0 | 0 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | True | 1029 / 1029 | True | 0 | 0 | 0 |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 12 | 12 | 0 |
| `MT-M998-BUMPER-FRONT` | 0 | 3 | +3 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 3 | +3 |
| `MT-M998-BUMPER-REAR` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 0 | -40 |
| `MT-M998-CAB` | 100 | 100 | 0 |
| `MT-M998-CHASSIS` | 10 | 10 | 0 |
| `MT-M998-ENG-V8` | 1 | 1 | 0 |
| `MT-M998-FORDING-KIT` | 43 | 43 | 0 |
| `MT-M998-GRILLE` | 17 | 17 | 0 |
| `MT-M998-HOOD` | 53 | 53 | 0 |
| `MT-M998-SHACKLE-FR` | 0 | 17 | +17 |
| `MT-M998-SHACKLE-RR` | 0 | 13 | +13 |
| `MT-M998-SPARE-CARRIER` | 43 | 43 | 0 |
| `MT-M998-WHEEL-FR` | 160 | 160 | 0 |
| `MT-M998-WHEEL-RR` | 160 | 160 | 0 |
| `door_glass` | 17 | 0 | -17 |
| `door_glass_fr` | 0 | 7 | +7 |
| `door_glass_rr` | 0 | 10 | +10 |
| `front_signals` | 42 | 42 | 0 |
| `headlights` | 27 | 0 | -27 |
| `headlights_r` | 0 | 27 | +27 |
| `rear_lamps` | 14 | 0 | -14 |
| `rear_lamps_r` | 0 | 14 | +14 |
| `side_mirrors` | 19 | 0 | -19 |
| `side_mirrors_r` | 0 | 19 | +19 |
| `windshield_glass` | 41 | 41 | 0 |
| **Total** | **801** | **801** | **0** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 6 | 6 | 0 |
| `MT-M998-BUMPER-BEAM` | 8 | 0 | -8 |
| `MT-M998-BUMPER-FRONT` | 0 | 8 | +8 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLE-L` | 13 | 0 | -13 |
| `MT-M998-BUMPER-SHACKLE-R` | 13 | 0 | -13 |
| `MT-M998-CAB` | 61 | 61 | 0 |
| `MT-M998-CHASSIS` | 32 | 32 | 0 |
| `MT-M998-FORDING-KIT` | 54 | 54 | 0 |
| `MT-M998-GRILLE` | 71 | 71 | 0 |
| `MT-M998-HOOD` | 92 | 92 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 11 | +11 |
| `MT-M998-SHACKLE-FR` | 0 | 11 | +11 |
| `MT-M998-WHEEL-FL` | 58 | 58 | 0 |
| `MT-M998-WHEEL-FR` | 58 | 58 | 0 |
| `door_glass_fl` | 11 | 9 | -2 |
| `door_glass_fr` | 9 | 11 | +2 |
| `front_signals` | 69 | 69 | 0 |
| `headlights_l` | 54 | 54 | 0 |
| `headlights_r` | 54 | 54 | 0 |
| `side_mirrors_l` | 30 | 30 | 0 |
| `side_mirrors_r` | 30 | 30 | 0 |
| `windshield_glass` | 62 | 62 | 0 |
| **Total** | **787** | **787** | **0** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect) | 1 | 1 | 0 |
| `MT-M998-BODY` | 7 | 7 | 0 |
| `MT-M998-BUMPER-BEAM` | 10 | 0 | -10 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 7 | +7 |
| `MT-M998-BUMPER-FRONT` | 0 | 13 | +13 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 5 | +5 |
| `MT-M998-BUMPER-REAR` | 0 | 8 | +8 |
| `MT-M998-BUMPER-SHACKLE-L` | 31 | 0 | -31 |
| `MT-M998-BUMPER-SHACKLE-R` | 38 | 0 | -38 |
| `MT-M998-CAB` | 176 | 176 | 0 |
| `MT-M998-FORDING-KIT` | 72 | 72 | 0 |
| `MT-M998-GRILLE` | 111 | 111 | 0 |
| `MT-M998-HOOD` | 112 | 112 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 13 | +13 |
| `MT-M998-SHACKLE-FR` | 0 | 13 | +13 |
| `MT-M998-SHACKLE-RL` | 0 | 10 | +10 |
| `MT-M998-SHACKLE-RR` | 0 | 10 | +10 |
| `MT-M998-SPARE-CARRIER` | 53 | 53 | 0 |
| `MT-M998-WHEEL-FL` | 42 | 42 | 0 |
| `MT-M998-WHEEL-FR` | 42 | 42 | 0 |
| `MT-M998-WHEEL-RL` | 33 | 33 | 0 |
| `MT-M998-WHEEL-RR` | 33 | 33 | 0 |
| `door_glass_fl` | 12 | 10 | -2 |
| `door_glass_fr` | 12 | 10 | -2 |
| `door_glass_rl` | 10 | 12 | +2 |
| `door_glass_rr` | 10 | 12 | +2 |
| `front_signals` | 84 | 84 | 0 |
| `headlights_l` | 46 | 46 | 0 |
| `headlights_r` | 46 | 46 | 0 |
| `rear_lamps_l` | 14 | 14 | 0 |
| `rear_lamps_r` | 14 | 14 | 0 |
| `side_mirrors_l` | 34 | 34 | 0 |
| `side_mirrors_r` | 34 | 34 | 0 |
| `windshield_glass` | 59 | 59 | 0 |
| **Total** | **1136** | **1136** | **0** |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 6 | 6 | 0 |
| `MT-M998-BUMPER-FRONT` | 0 | 3 | +3 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 3 | +3 |
| `MT-M998-BUMPER-REAR` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 0 | -40 |
| `MT-M998-CAB` | 68 | 68 | 0 |
| `MT-M998-CHASSIS` | 10 | 10 | 0 |
| `MT-M998-ENG-V8` | 1 | 1 | 0 |
| `MT-M998-FORDING-KIT` | 50 | 50 | 0 |
| `MT-M998-GRILLE` | 17 | 17 | 0 |
| `MT-M998-HOOD` | 53 | 53 | 0 |
| `MT-M998-SHACKLE-FR` | 0 | 17 | +17 |
| `MT-M998-SHACKLE-RR` | 0 | 13 | +13 |
| `MT-M998-SPARE-CARRIER` | 43 | 43 | 0 |
| `MT-M998-WHEEL-FR` | 160 | 160 | 0 |
| `MT-M998-WHEEL-RR` | 160 | 160 | 0 |
| `armored_roof` | 14 | 14 | 0 |
| `door_glass` | 14 | 0 | -14 |
| `door_glass_fr` | 0 | 7 | +7 |
| `door_glass_rr` | 0 | 7 | +7 |
| `front_signals` | 42 | 42 | 0 |
| `gunner_shield` | 21 | 21 | 0 |
| `headlights` | 27 | 0 | -27 |
| `headlights_r` | 0 | 27 | +27 |
| `rear_lamps` | 14 | 0 | -14 |
| `rear_lamps_r` | 0 | 14 | +14 |
| `side_mirrors` | 19 | 0 | -19 |
| `side_mirrors_r` | 0 | 19 | +19 |
| `turret_ring` | 19 | 19 | 0 |
| `windshield_glass` | 36 | 36 | 0 |
| **Total** | **816** | **816** | **0** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 6 | 6 | 0 |
| `MT-M998-BUMPER-BEAM` | 8 | 0 | -8 |
| `MT-M998-BUMPER-FRONT` | 0 | 7 | +7 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLE-L` | 13 | 0 | -13 |
| `MT-M998-BUMPER-SHACKLE-R` | 12 | 0 | -12 |
| `MT-M998-CAB` | 61 | 61 | 0 |
| `MT-M998-CHASSIS` | 32 | 32 | 0 |
| `MT-M998-FORDING-KIT` | 54 | 54 | 0 |
| `MT-M998-GRILLE` | 71 | 71 | 0 |
| `MT-M998-HOOD` | 95 | 95 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 11 | +11 |
| `MT-M998-SHACKLE-FR` | 0 | 11 | +11 |
| `MT-M998-WHEEL-FL` | 55 | 55 | 0 |
| `MT-M998-WHEEL-FR` | 55 | 55 | 0 |
| `armored_roof` | 4 | 4 | 0 |
| `door_glass_fl` | 13 | 10 | -3 |
| `door_glass_fr` | 10 | 13 | +3 |
| `front_signals` | 68 | 68 | 0 |
| `gunner_shield` | 20 | 20 | 0 |
| `headlights_l` | 54 | 54 | 0 |
| `headlights_r` | 54 | 54 | 0 |
| `side_mirrors_l` | 30 | 30 | 0 |
| `side_mirrors_r` | 30 | 30 | 0 |
| `turret_ring` | 16 | 16 | 0 |
| `windshield_glass` | 64 | 64 | 0 |
| **Total** | **827** | **827** | **0** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect) | 1 | 1 | 0 |
| `MT-M998-BODY` | 10 | 10 | 0 |
| `MT-M998-BUMPER-BEAM` | 7 | 0 | -7 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 3 | +3 |
| `MT-M998-BUMPER-FRONT` | 0 | 16 | +16 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 5 | +5 |
| `MT-M998-BUMPER-REAR` | 0 | 8 | +8 |
| `MT-M998-BUMPER-SHACKLE-L` | 33 | 0 | -33 |
| `MT-M998-BUMPER-SHACKLE-R` | 36 | 0 | -36 |
| `MT-M998-CAB` | 116 | 116 | 0 |
| `MT-M998-FORDING-KIT` | 72 | 72 | 0 |
| `MT-M998-GRILLE` | 115 | 115 | 0 |
| `MT-M998-HOOD` | 116 | 116 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 12 | +12 |
| `MT-M998-SHACKLE-FR` | 0 | 12 | +12 |
| `MT-M998-SHACKLE-RL` | 0 | 10 | +10 |
| `MT-M998-SHACKLE-RR` | 0 | 10 | +10 |
| `MT-M998-SPARE-CARRIER` | 54 | 54 | 0 |
| `MT-M998-WHEEL-RL` | 64 | 64 | 0 |
| `MT-M998-WHEEL-RR` | 66 | 66 | 0 |
| `armored_roof` | 42 | 42 | 0 |
| `door_glass_fl` | 10 | 10 | 0 |
| `door_glass_fr` | 10 | 10 | 0 |
| `door_glass_rl` | 10 | 10 | 0 |
| `door_glass_rr` | 10 | 10 | 0 |
| `front_signals` | 84 | 84 | 0 |
| `gunner_shield` | 42 | 42 | 0 |
| `headlights_l` | 45 | 45 | 0 |
| `headlights_r` | 45 | 45 | 0 |
| `rear_lamps_l` | 15 | 15 | 0 |
| `rear_lamps_r` | 15 | 15 | 0 |
| `side_mirrors_l` | 34 | 34 | 0 |
| `side_mirrors_r` | 34 | 34 | 0 |
| `turret_ring` | 90 | 90 | 0 |
| `windshield_glass` | 55 | 55 | 0 |
| **Total** | **1231** | **1231** | **0** |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 25 | 25 | 0 |
| `MT-M998-BUMPER-FRONT` | 0 | 3 | +3 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 3 | +3 |
| `MT-M998-BUMPER-REAR` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 0 | -40 |
| `MT-M998-CAB` | 34 | 34 | 0 |
| `MT-M998-CHASSIS` | 10 | 10 | 0 |
| `MT-M998-ENG-V8` | 1 | 1 | 0 |
| `MT-M998-FORDING-KIT` | 43 | 43 | 0 |
| `MT-M998-GRILLE` | 17 | 17 | 0 |
| `MT-M998-HOOD` | 53 | 53 | 0 |
| `MT-M998-SHACKLE-FR` | 0 | 17 | +17 |
| `MT-M998-SHACKLE-RR` | 0 | 13 | +13 |
| `MT-M998-SPARE-CARRIER` | 42 | 42 | 0 |
| `MT-M998-WHEEL-FR` | 160 | 160 | 0 |
| `MT-M998-WHEEL-RR` | 160 | 160 | 0 |
| `cargo_rails` | 18 | 18 | 0 |
| `cargo_tailgate` | 7 | 7 | 0 |
| `door_glass` | 7 | 0 | -7 |
| `door_glass_fr` | 0 | 7 | +7 |
| `front_signals` | 42 | 42 | 0 |
| `headlights` | 27 | 0 | -27 |
| `headlights_r` | 0 | 27 | +27 |
| `rear_lamps` | 14 | 0 | -14 |
| `rear_lamps_r` | 0 | 14 | +14 |
| `side_mirrors` | 19 | 0 | -19 |
| `side_mirrors_r` | 0 | 19 | +19 |
| `windshield_glass` | 35 | 35 | 0 |
| **Total** | **756** | **756** | **0** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 16 | 16 | 0 |
| `MT-M998-BUMPER-BEAM` | 8 | 0 | -8 |
| `MT-M998-BUMPER-FRONT` | 0 | 8 | +8 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLE-L` | 13 | 0 | -13 |
| `MT-M998-BUMPER-SHACKLE-R` | 13 | 0 | -13 |
| `MT-M998-CAB` | 51 | 51 | 0 |
| `MT-M998-CHASSIS` | 32 | 32 | 0 |
| `MT-M998-FORDING-KIT` | 61 | 61 | 0 |
| `MT-M998-GRILLE` | 71 | 71 | 0 |
| `MT-M998-HOOD` | 95 | 95 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 11 | +11 |
| `MT-M998-SHACKLE-FR` | 0 | 11 | +11 |
| `MT-M998-WHEEL-FL` | 55 | 55 | 0 |
| `MT-M998-WHEEL-FR` | 55 | 55 | 0 |
| `cargo_rails` | 12 | 12 | 0 |
| `door_glass_fl` | 14 | 12 | -2 |
| `door_glass_fr` | 12 | 14 | +2 |
| `front_signals` | 68 | 68 | 0 |
| `headlights_l` | 54 | 54 | 0 |
| `headlights_r` | 54 | 54 | 0 |
| `side_mirrors_l` | 30 | 30 | 0 |
| `side_mirrors_r` | 30 | 30 | 0 |
| `windshield_glass` | 64 | 64 | 0 |
| **Total** | **810** | **810** | **0** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect) | 1 | 1 | 0 |
| `MT-M998-BODY` | 28 | 28 | 0 |
| `MT-M998-BUMPER-BEAM` | 7 | 0 | -7 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 2 | +2 |
| `MT-M998-BUMPER-FRONT` | 0 | 16 | +16 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 5 | +5 |
| `MT-M998-BUMPER-REAR` | 0 | 10 | +10 |
| `MT-M998-BUMPER-SHACKLE-L` | 35 | 0 | -35 |
| `MT-M998-BUMPER-SHACKLE-R` | 36 | 0 | -36 |
| `MT-M998-CAB` | 34 | 34 | 0 |
| `MT-M998-FORDING-KIT` | 69 | 69 | 0 |
| `MT-M998-GRILLE` | 115 | 115 | 0 |
| `MT-M998-HOOD` | 116 | 116 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 12 | +12 |
| `MT-M998-SHACKLE-FR` | 0 | 13 | +13 |
| `MT-M998-SHACKLE-RL` | 0 | 10 | +10 |
| `MT-M998-SHACKLE-RR` | 0 | 10 | +10 |
| `MT-M998-SPARE-CARRIER` | 53 | 53 | 0 |
| `MT-M998-WHEEL-RL` | 37 | 37 | 0 |
| `MT-M998-WHEEL-RR` | 37 | 37 | 0 |
| `cargo_rails` | 104 | 104 | 0 |
| `cargo_tailgate` | 11 | 11 | 0 |
| `front_signals` | 84 | 84 | 0 |
| `headlights_l` | 49 | 50 | +1 |
| `headlights_r` | 50 | 49 | -1 |
| `rear_lamps_l` | 13 | 13 | 0 |
| `rear_lamps_r` | 13 | 13 | 0 |
| `side_mirrors_l` | 34 | 34 | 0 |
| `side_mirrors_r` | 34 | 34 | 0 |
| `windshield_glass` | 55 | 55 | 0 |
| **Total** | **1015** | **1015** | **0** |

#### `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 6 | 6 | 0 |
| `MT-M998-BUMPER-FRONT` | 0 | 3 | +3 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 3 | +3 |
| `MT-M998-BUMPER-REAR` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLES` | 40 | 0 | -40 |
| `MT-M998-CAB` | 30 | 30 | 0 |
| `MT-M998-CHASSIS` | 10 | 10 | 0 |
| `MT-M998-ENG-V8` | 1 | 1 | 0 |
| `MT-M998-FORDING-KIT` | 43 | 43 | 0 |
| `MT-M998-GRILLE` | 17 | 17 | 0 |
| `MT-M998-HOOD` | 53 | 53 | 0 |
| `MT-M998-SHACKLE-FR` | 0 | 17 | +17 |
| `MT-M998-SHACKLE-RR` | 0 | 13 | +13 |
| `MT-M998-SPARE-CARRIER` | 46 | 46 | 0 |
| `MT-M998-WHEEL-FR` | 160 | 160 | 0 |
| `MT-M998-WHEEL-RR` | 160 | 160 | 0 |
| `command_shelter` | 63 | 63 | 0 |
| `comms_mast` | 41 | 41 | 0 |
| `door_glass` | 14 | 0 | -14 |
| `door_glass_fr` | 0 | 7 | +7 |
| `door_glass_rr` | 0 | 7 | +7 |
| `front_signals` | 42 | 42 | 0 |
| `headlights` | 27 | 0 | -27 |
| `headlights_r` | 0 | 27 | +27 |
| `rear_lamps` | 14 | 0 | -14 |
| `rear_lamps_r` | 0 | 14 | +14 |
| `roof_hvac_pod` | 33 | 33 | 0 |
| `side_mirrors` | 19 | 0 | -19 |
| `side_mirrors_r` | 0 | 19 | +19 |
| `windshield_glass` | 33 | 33 | 0 |
| **Total** | **854** | **854** | **0** |

#### `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect + ground line) | 2 | 2 | 0 |
| `MT-M998-BODY` | 6 | 6 | 0 |
| `MT-M998-BUMPER-BEAM` | 8 | 0 | -8 |
| `MT-M998-BUMPER-FRONT` | 0 | 8 | +8 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 4 | +4 |
| `MT-M998-BUMPER-SHACKLE-L` | 13 | 0 | -13 |
| `MT-M998-BUMPER-SHACKLE-R` | 13 | 0 | -13 |
| `MT-M998-CAB` | 44 | 44 | 0 |
| `MT-M998-CHASSIS` | 32 | 32 | 0 |
| `MT-M998-FORDING-KIT` | 61 | 61 | 0 |
| `MT-M998-GRILLE` | 71 | 71 | 0 |
| `MT-M998-HOOD` | 95 | 95 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 11 | +11 |
| `MT-M998-SHACKLE-FR` | 0 | 11 | +11 |
| `MT-M998-WHEEL-FL` | 55 | 55 | 0 |
| `MT-M998-WHEEL-FR` | 55 | 55 | 0 |
| `command_shelter` | 40 | 40 | 0 |
| `comms_mast` | 40 | 40 | 0 |
| `door_glass_fl` | 12 | 11 | -1 |
| `door_glass_fr` | 11 | 12 | +1 |
| `front_signals` | 68 | 68 | 0 |
| `headlights_l` | 54 | 54 | 0 |
| `headlights_r` | 54 | 54 | 0 |
| `roof_hvac_pod` | 30 | 30 | 0 |
| `side_mirrors_l` | 30 | 30 | 0 |
| `side_mirrors_r` | 30 | 30 | 0 |
| `windshield_glass` | 64 | 64 | 0 |
| **Total** | **888** | **888** | **0** |

#### `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg`

| Group ID | CP25 Count | Cured Count | Delta |
|---|---:|---:|---:|
| `<ungrouped>` (canvas rect) | 1 | 1 | 0 |
| `MT-M998-BUMPER-BEAM` | 7 | 0 | -7 |
| `MT-M998-BUMPER-BRACKET-RL` | 0 | 4 | +4 |
| `MT-M998-BUMPER-FRONT` | 0 | 16 | +16 |
| `MT-M998-BUMPER-FRONT-CROSS` | 0 | 5 | +5 |
| `MT-M998-BUMPER-REAR` | 0 | 9 | +9 |
| `MT-M998-BUMPER-SHACKLE-L` | 35 | 0 | -35 |
| `MT-M998-BUMPER-SHACKLE-R` | 38 | 0 | -38 |
| `MT-M998-CAB` | 27 | 27 | 0 |
| `MT-M998-FORDING-KIT` | 69 | 69 | 0 |
| `MT-M998-GRILLE` | 115 | 115 | 0 |
| `MT-M998-HOOD` | 116 | 116 | 0 |
| `MT-M998-SHACKLE-FL` | 0 | 13 | +13 |
| `MT-M998-SHACKLE-FR` | 0 | 13 | +13 |
| `MT-M998-SHACKLE-RL` | 0 | 10 | +10 |
| `MT-M998-SHACKLE-RR` | 0 | 10 | +10 |
| `MT-M998-SPARE-CARRIER` | 59 | 59 | 0 |
| `MT-M998-WHEEL-RL` | 7 | 7 | 0 |
| `MT-M998-WHEEL-RR` | 7 | 7 | 0 |
| `command_shelter` | 60 | 60 | 0 |
| `comms_mast` | 79 | 79 | 0 |
| `front_signals` | 84 | 84 | 0 |
| `headlights_l` | 46 | 45 | -1 |
| `headlights_r` | 45 | 46 | +1 |
| `rear_lamps_l` | 13 | 13 | 0 |
| `rear_lamps_r` | 13 | 13 | 0 |
| `roof_hvac_pod` | 85 | 85 | 0 |
| `side_mirrors_l` | 34 | 34 | 0 |
| `side_mirrors_r` | 34 | 34 | 0 |
| `windshield_glass` | 55 | 55 | 0 |
| **Total** | **1029** | **1029** | **0** |

### 4.3 Diagnostic Renders and Wheel-Group Color Legend (P2-1)

Delivered under `diagnostics/`:
- `diagnostics/veh-hmmwv-m998-wheel-split-plan-diagnostic.png`
- `diagnostics/veh-hmmwv-m1151-wheel-split-plan-diagnostic.png`
- `diagnostics/veh-hmmwv-m1152-wheel-split-plan-diagnostic.png`
- `diagnostics/veh-hmmwv-m1165-wheel-split-plan-diagnostic.png`

| Group | Hex Color | Label |
|---|---|---|
| `MT-M998-WHEEL-FL` | `#e63946` | Red |
| `MT-M998-WHEEL-FR` | `#2563eb` | Blue |
| `MT-M998-WHEEL-RL` | `#16a34a` | Green |
| `MT-M998-WHEEL-RR` | `#d97706` | Amber |
| `Non-wheel groups` | `#dce2e8 / #8e9aa6` | Muted neutral fill / edge |

- On `veh-hmmwv-m1151`, `veh-hmmwv-m1152`, and `veh-hmmwv-m1165` diagnostic PNGs, the legend appends `(0 drawn)` next to `MT-M998-WHEEL-FL (#e63946)` and `MT-M998-WHEEL-FR (#2563eb)` because 0 front-axle wheel polygons exist in CP25 or Pilot plan SVGs (hood `MT-M998-HOOD` spans `x=[103.6, 316.4]` in `m1151`/`m1152`/`m1165`, overhanging the outer tire face by `0.008 m` per side; compare `m998` `x=[105.1, 314.9]`).

## 5. Bumper bracket asymmetry - basis and disposition

This subsection addresses note **P3-1** with measured OBJ evidence across all four HMMWV variants (`m998`, `m1151`, `m1152`, `m1165`). No OBJ, spec, or SVG geometry was modified for P3-1.

- **Pilot baseline aggregate:** `MT-M998-BUMPER-SHACKLES` = **340 faces** in all 4 variants.
- **CP25 decomposition total:** `20 + 20 + 20 + 20 + 20 + 70 + 70 + 50 + 50` = **340 faces** in all 4 variants (exact conservation).
- **`MT-M998-BUMPER-BRACKET-RL` measured bounds (identical across all 4 variants):**
  - Face count: **20 faces**
  - Station (X): `[-2.360, -2.280]` m (rear bumper region)
  - Height (Y): `[0.860, 0.990]` m (above the rear bumper top surface at `y = 0.840` m)
  - Lateral (Z): `[-0.560, -0.280]` m (left / `-Z` side only)
- **Check for counterpart geometry in other groups:** Across all four variants, **zero** faces with centroid `y > 0.85` m exist in `MT-M998-BUMPER-FRONT`, `MT-M998-BUMPER-FRONT-CROSS`, `MT-M998-BUMPER-REAR`, `MT-M998-PINTLE-REAR`, `MT-M998-SHACKLE-FL`, `MT-M998-SHACKLE-FR`, `MT-M998-SHACKLE-RL`, or `MT-M998-SHACKLE-RR`. No corresponding rear-right (`+Z`), front-left, or front-right bracket geometry exists in the standing model.
- **Measured conclusion:** The single `MT-M998-BUMPER-BRACKET-RL` identity is **geometry-backed** in the standing Pilot and CP25 meshes (a single-sided rear-left mounting bracket above the rear bumper). Disposition awaits programme-side ruling; no file was modified.

## 6. Standing Items Outside This Cure & Scope Bar

- **P2-2** (LOD3 top-cap winding flips on `etched-tool-tray-module` and `sup-03-bottle-jack`): **out of scope**, untouched.
- **P2-3** (Checkpoint-25 delivery rounds 16–22 excess): **out of scope**, untouched.
- **Remaining P3 notes:** notes only, zero cure obligation, zero files modified or included.

## 7. Skills Loaded & Applied

Resolved from Drive `spec-driven-starter.zip` (`1pSj1QkIOiLEFtrgoOwil97-UdJxOpJyS`, strictly builder/verification skills):
- `skills/design/svg_graphics/SKILL.md`
- `skills/design/svg_graphics/references/verification.md`
- `skills/design/svg_graphics/tools/lint_svg.py` (executed against all 12 cured SVGs; spot-canvas rule mismatch documented in §4.1)
- `skills/design/asset_modeling_qa/SKILL.md`
- `skills/coding/coding_implementation/SKILL.md`

## 8. Iteration 2 — USMC/M31 Cross-Check & Coordinate-Frame Cure

This section records factual findings from inspecting the USMC/M31 Drive folder (`19ZxdkhTSSy6bUqIj8I4eEoyFfyviDOzJ`) and updating SVG group-ID assignments where CP25 front/plan SVGs contradicted the CP25 OBJ/spec coordinate convention (`+X` front, `+Y` up, `+Z` right/operator, `-Z` left/farside).

### 8.1 USMC/M31 Drive Files Checked
- `USMC` root folder (`19ZxdkhTSSy6bUqIj8I4eEoyFfyviDOzJ`)
- `hmmwv-shell-fidelity-audit-r4.zip` (`1ewLj1Q08Iy3xA1p6_ERj--xxbPFSLkGi`, 4,386,412 B, 117 entries) — inspected `ITERATIONS.md`, `SCOPE.md`, `report/HMMWV-SHELL-FIDELITY-AUDIT-{BASELINE,AMENDED,R2,R3,R4}.md`, `source/*.spec.json`, `scripts/hmmwv_family_generator.py`
- `M31 Assets` folder (`1BXfk89u0u586pSW71kzJa2D3dKZ_ti_1`) — M-31 arresting-gear deck photo intake & NAVAIR 51-5FAA-1/2 records; no HMMWV vehicle CAD/spec files
- `M31 Modeling Iterations` folder (`1c-Wp4XmdG_9b4qf3xyDP0h0PooISCrFm`) — subfolders `Modeling`, `Assemblies`, `Views`, `Verification`
- `Public Reference Assets` folder (`1iyKIJ4pHuG2XpiO3BfwYoOYC5MZeGeX_`) → `M31` (`1a3jKRU3-Ja1jyju8Iknux6sVhKLepldF`) — DVIDS/FAA AC 150/5220-9B M-31 arresting-gear photos; no HMMWV vehicle plan/aft photos
- `ROUND-1-WHEELS-DELIVERY.md` (`1PtipfIpG_x-AICcbpa50NFZ1_H-d8_aN1oocJmEdoSQ`) — corroborates identical sibling plan wheel counts (`m1151`: `RL=64, RR=66`; `m1152`: `RL=37, RR=37`; `m1165`: `RL=7, RR=7`; `m998`: `FL=42, FR=42, RL=33, RR=33`)

### 8.2 Coordinate-Frame L/R & F/R Group-ID Cure (8 SVGs Updated)
Cross-checking every cured SVG's group bounding boxes against the CP25 OBJ `x/y/z` bounding boxes showed that `MT-M998-WHEEL-*`, `MT-M998-SHACKLE-*`, and `MT-M998-BUMPER-BRACKET-RL` followed the spec frame (`-Z` left on screen-right, `+Z` right on screen-left), whereas `door_glass_*`, `headlights_*`, `rear_lamps_*`, and `side_mirrors_*` in the CP25 `front` and `plan` SVGs (carried over verbatim in Iteration 1) were mirrored L/R — and `door_glass_*` in the 4-door `plan` SVGs (`m1151`, `m998`) were also swapped front/rear (180° rotated).

Projection checks after Iteration 2 remapping (zero OBJs/specs/geometry altered):
- `front` (`viewBox 0 0 480 380`, centerline `x=240`): `*_l`/`*_fl`/`*-FL` all at `x > 240` (`-Z` left); `*_r`/`*_fr`/`*-FR` all at `x < 240` (`+Z` right).
- `plan` (`viewBox 0 0 420 640`, centerline `x=210`, front `+X` toward larger `y`): `*_l`/`*_fl`/`*_rl`/`*-FL`/`*-RL` all at `x > 210` (`-Z` left); `*_r`/`*_fr`/`*_rr`/`*-FR`/`*-RR` all at `x < 210` (`+Z` right); `door_glass_fl/fr` sit at larger `y` (front door, adjacent to hood/mirrors) than `door_glass_rl/rr` (rear door).
- `elev` (`viewBox 0 0 640 360`, right-side `+Z` profile): 0 swaps required.

| SVG Path | View | Group-ID Swaps | Total Geom (Cured / CP25) | Geom Multiset Equal | Frame Issues |
|---|---|---:|---:|---|---:|
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg` | elev | 0 | 816 / 816 | True | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg` | elev | 0 | 756 / 756 | True | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg` | elev | 0 | 854 / 854 | True | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg` | elev | 0 | 801 / 801 | True | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | front | 6 | 827 / 827 | True | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | front | 6 | 810 / 810 | True | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | front | 6 | 888 / 888 | True | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | front | 6 | 787 / 787 | True | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | plan | 10 | 1231 / 1231 | True | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | plan | 6 | 1015 / 1015 | True | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | plan | 6 | 1029 / 1029 | True | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | plan | 10 | 1136 / 1136 | True | 0 |

Exact swap maps applied:
- `front` (all 4 variants, 6 `<g id>` swaps each): `door_glass_fl <-> door_glass_fr`, `headlights_l <-> headlights_r`, `side_mirrors_l <-> side_mirrors_r`.
- `plan` (`m1152`, `m1165`, 6 swaps each): `headlights_l <-> headlights_r`, `rear_lamps_l <-> rear_lamps_r`, `side_mirrors_l <-> side_mirrors_r`.
- `plan` (`m1151`, `m998`, 10 swaps each): above 6 swaps plus `door_glass_fl <-> door_glass_rr` and `door_glass_fr <-> door_glass_rl`.

### 8.3 P1-1 Plan-View Front-Wheel Occlusion — Generator & Spec Basis
From `hmmwv-shell-fidelity-audit-r4.zip` → `scripts/hmmwv_family_generator.py` lines 226–230:
- `WHEEL_W = 0.318` m (37×12.50R16.5 tire, 12.5 in = 0.3175 m)
- `TRACK_HALF = 0.945` m → outer tire face `±(0.945 + 0.159) = ±1.104` m (all 4 CP25 OBJs)
- `veh-hmmwv-m998.obj`: `MT-M998-HOOD` `z = [-1.092, +1.092]` m → front tires protrude **0.012 m per side** (`FL=42, FR=42` visible in plan)
- `veh-hmmwv-m1151.obj`, `veh-hmmwv-m1152.obj`, `veh-hmmwv-m1165.obj`: `MT-M998-HOOD` `z = [-1.112, +1.112]` m → hood/fenders overhang front tires by **0.008 m per side** (`FL=0, FR=0` visible in orthographic plan)
- Published body width (Army Recognition M1152/M1152A1 data sheet, 2024-08-01, cited in `report/HMMWV-SHELL-FIDELITY-AUDIT-BASELINE.md`): length `4.93 m`, width `2.21 m`, height `1.93 m`, wheelbase `3.30 m`, ground clearance `0.44 m`.
- No front-wheel polygons are fabricated for `m1151`, `m1152`, or `m1165` plan SVGs.

### 8.4 P3-1 Bumper Bracket Asymmetry — Generator Source Provenance
From `hmmwv-shell-fidelity-audit-r4.zip` → `scripts/hmmwv_family_generator.py` lines 255–267 (`g = "MT-M998-BUMPER-SHACKLES"`):
- Lines 256–257: front bumper & lower cross bar (`+X`)
- Lines 258–261: symmetric front shackles (`sz in (-0.52, +0.52)`)
- Line 262: rear bumper (`-X`)
- Lines 263–265: symmetric rear shackles (`sz in (-0.60, +0.60)`)
- Line 266: centerline rear pintle (`z in [-0.075, +0.075]`)
- Line 267: uncommented single-sided box `mb.add_box(g, "mirror_dark", -2.36, -2.28, 0.86, 0.99, -0.56, -0.28)` — no matching `+Z` twin, no comment, and no local aft reference photo bundled in `evidence/` (per `R2`/`R4` `unverified_or_proxy_notes`).
- Disposition remains unchanged: **geometry-backed in all 4 CP25 OBJs (20 faces) and uncorroborated as a single-sided feature in the bundled reference docs/generator comments**; left untouched for ruling.

### 8.5 Diagnostic PNGs
All 4 diagnostic PNGs under `diagnostics/` are unchanged from Iteration 1 because `MT-M998-WHEEL-*` groups already matched the spec/OBJ coordinate convention (`-Z` left on screen-right, `+Z` right on screen-left). *(Superseded for `m1151`, `m1152`, and `m1165` in Iteration 3 §9.1, which added `(0 drawn)` next to the unused `MT-M998-WHEEL-FL` and `MT-M998-WHEEL-FR` legend swatches.)*

## 9. Iteration 3 — Polygon Reassignments, Auto-Generated Inventories & Element-Level Containment Gate

### 9.1 P1-A & P1-B Polygon Reassignments
- **P1-A (`packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg`):** Reassigned the 3 `#212421` full-width front-bumper sliver polygons (`bbox=(210.0, 561.3, 304.1, 561.4)`, `(210.0, 561.2, 304.1, 561.3)`, `(115.9, 561.2, 210.0, 561.3)`) from `MT-M998-BUMPER-FRONT-CROSS` to `MT-M998-BUMPER-FRONT` (`FRONT-CROSS`: 8 -> 5; `FRONT`: 10 -> 13).
- **P1-B (`m1151-top`, `m1152-top`, `m1165-top`):** In each plan SVG, reassigned 8 rear shackle polygons extending to `y=89.3` out of `MT-M998-BUMPER-REAR`: 4 polygons at `x=[147.6, 157.6], y=[89.3, 91.7]` to `MT-M998-SHACKLE-RR` and 4 polygons at `x=[262.4, 272.4], y=[89.3, 91.7]` to `MT-M998-SHACKLE-RL`.
- **P1-C (§4.2):** Rebuilt every table in §4.2 programmatically from the CP25 baseline SVGs and final Iteration 3 cured SVGs.
- **P3-DIAG-1 (diagnostic legends):** Updated `m1151`, `m1152`, and `m1165` diagnostic PNG legends with `(0 drawn)` next to unused `MT-M998-WHEEL-FL` and `MT-M998-WHEEL-FR` swatches (exact swatch hex colors preserved).

### 9.2 Fitted Projection Transforms & Element-Level 3D-to-2D BBox Containment Audit
Fitted linear models from OBJ meters (`+X` front, `+Y` up, `+Z` right/operator, `-Z` left/farside) to SVG pixels:
- `elev`: `sx = a*X + tx`, `sy = b*Y + ty`
- `front`: `sx = a*Z + tx`, `sy = b*Y + ty`
- `plan` (5-parameter slightly-tilted top view): `sx = a*Z + tx`, `sy = b*X + c*Y + ty` (`c` captures the ~`-0.85` to `-0.92 px/m` vertical Y-tilt, collapsing all prior `0.50–1.39 px` ortho-only edge offsets)

| SVG Path | `n` (grouped) | `a` (px/m) | `tx` (px) | `b` (px/m) | `c` (px/m) | `ty` (px) | Max Residual (px) | `> 0.5 px` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg` | 814 | 103.0675 | 326.91 | -103.0943 | — | 316.60 | 0.475 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg` | 754 | 103.0675 | 326.91 | -103.0833 | — | 303.70 | 0.475 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg` | 852 | 92.3696 | 326.19 | -92.3684 | — | 320.40 | 0.421 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg` | 799 | 103.4642 | 325.90 | -103.4783 | — | 299.00 | 0.493 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | 825 | -111.8548 | 240.00 | -111.8491 | — | 338.20 | 0.050 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | 808 | -123.4677 | 240.00 | -123.5000 | — | 338.20 | 0.075 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | 886 | -97.5000 | 240.00 | -97.5000 | — | 338.20 | 0.050 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | 785 | -128.8525 | 240.00 | -128.8696 | — | 338.20 | 0.057 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | 1230 | -95.6393 | 210.00 | 95.6485 | -0.8700 | 327.18 | 0.062 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | 1014 | -95.6393 | 210.00 | 95.6376 | -0.9200 | 327.26 | 0.053 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | 1028 | -95.6393 | 210.00 | 95.6550 | -0.8500 | 327.19 | 0.050 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | 1135 | -96.0287 | 210.00 | 96.0223 | -0.8600 | 326.25 | 0.047 | 0 |

Total grouped geometry elements audited: **10930**; elements exceeding `0.5 px` outside their assigned OBJ group projected bounding box: **0**.

## 10. Iteration 4 — Split-Group Overlap & Shared-Edge Boundary Audit

For every split group (`WHEEL-*`, `SHACKLE-*`, `BUMPER-*`, `PINTLE`, `door_glass_*`, `headlights_*`, `rear_lamps_*`, `side_mirrors_*`), each element's SVG bounding box is strictly contained within its assigned OBJ group's projected bounding box (`<= 0.493 px` on `elev`, `<= 0.075 px` on `front`, `<= 0.062 px` on `plan`). The table below records pairs of distinct split groups whose projected 2D bounding boxes overlap (with `0.15 px` rounding tolerance) and how many elements sit inside the shared overlap region.

| SVG Path | Overlapping Split-Group Pair | Elem in G1 inside G2 | Elem in G2 inside G1 |
|---|---|---:|---:|
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg` | `MT-M998-BUMPER-REAR` ↔ `MT-M998-SHACKLE-RR` | 1 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg` | `MT-M998-BUMPER-REAR` ↔ `MT-M998-SHACKLE-RR` | 1 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg` | `MT-M998-BUMPER-REAR` ↔ `MT-M998-SHACKLE-RR` | 1 | 0 |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg` | `MT-M998-BUMPER-REAR` ↔ `MT-M998-SHACKLE-RR` | 1 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FL` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FR` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | `door_glass_fl` ↔ `side_mirrors_l` | 3 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | `door_glass_fr` ↔ `side_mirrors_r` | 7 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FL` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FR` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | `door_glass_fl` ↔ `side_mirrors_l` | 5 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | `door_glass_fr` ↔ `side_mirrors_r` | 8 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FL` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FR` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | `door_glass_fl` ↔ `side_mirrors_l` | 6 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | `door_glass_fr` ↔ `side_mirrors_r` | 8 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FL` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FR` | 0 | 11 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | `door_glass_fl` ↔ `side_mirrors_l` | 4 | 0 |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | `door_glass_fr` ↔ `side_mirrors_r` | 9 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | `MT-M998-BUMPER-BRACKET-RL` ↔ `MT-M998-BUMPER-REAR` | 3 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_l` | 1 | 45 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_r` | 1 | 45 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_l` | 1 | 15 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_r` | 1 | 15 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | `MT-M998-BUMPER-BRACKET-RL` ↔ `MT-M998-BUMPER-REAR` | 2 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_l` | 1 | 50 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_r` | 1 | 49 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_l` | 1 | 13 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_r` | 1 | 13 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | `MT-M998-BUMPER-BRACKET-RL` ↔ `MT-M998-BUMPER-REAR` | 4 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_l` | 1 | 45 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_r` | 1 | 46 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_l` | 1 | 13 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_r` | 1 | 13 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | `MT-M998-BUMPER-BRACKET-RL` ↔ `MT-M998-BUMPER-REAR` | 7 | 0 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_l` | 0 | 46 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | `MT-M998-BUMPER-FRONT` ↔ `headlights_r` | 0 | 46 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_l` | 1 | 14 |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | `MT-M998-BUMPER-REAR` ↔ `rear_lamps_r` | 1 | 14 |

All overlapping pairs are physical contact/occlusion seams in the projected views: `MT-M998-BUMPER-REAR` ↔ `MT-M998-SHACKLE-RR` (`1` element each across all 4 variants) in elevation; `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FL`/`FR` and `door_glass_*` ↔ `side_mirrors_*` in front view; and `MT-M998-BUMPER-BRACKET-RL` ↔ `MT-M998-BUMPER-REAR`, `MT-M998-BUMPER-FRONT` ↔ `headlights_l`/`r`, and `MT-M998-BUMPER-REAR` ↔ `rear_lamps_l`/`r` in plan view. Zero elements sit outside their assigned group's projected bounds (`0` elements > `0.5 px`).

## 11. Iteration 5 — Top-Level `<g id>` Sorting & Factual Sweep

- **`[P3-DOC-SORT]`:** Verified via `svglib` → `reportlab PDF` → `pdftoppm PNG` rasterization that alphabetically re-sorting top-level `<g id="...">` elements across the 8 unsorted SVGs (`front/*` and `plan/*`) produced `0` overlapping inverted pairs and `0` changed pixels (`diff_px=0`, `max_ch=0` on all 8 files). Applied alphabetical top-level `<g id>` sorting to all 8 files so all 12/12 cured SVGs now carry strictly sorted top-level `<g id>` order, matching §4.1 literally while preserving exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25 (`4079ce45ebbe47eebe01b4ea02b99847f9fc4ed5f00731094349b95f91448fbe`; whole-tree equality including `<g>` wrappers differs intentionally due to cured `<g id="...">` grouping).
- **Factual prose sweep:** Refined §4.1 framing-element wording to distinguish `elev`/`front` (2 ungrouped geometry elements: background `<rect>` + ground `<line>`) from `plan` (1 ungrouped geometry element: background `<rect>`), and relabeled the 8 matching `elev`/`front` `<ungrouped>` rows in §4.2 accordingly.
- **Verification summary:** All 12 SVGs strict XML, strictly sorted top-level `<g id>`, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25. All 4 diagnostic PNGs carried verbatim from Iteration 4.

## 12. Iteration 6 — Documentation Consistency & Title Verification

- **P3-DOC-1 (§10 prose alignment):** Updated the §10 summary sentence to match the §10 table directly above (`MT-M998-BUMPER-REAR` ↔ `MT-M998-SHACKLE-RR` in elevation, `MT-M998-BUMPER-FRONT` ↔ `MT-M998-SHACKLE-FL`/`FR` and `door_glass_*` ↔ `side_mirrors_*` in front view, and `MT-M998-BUMPER-BRACKET-RL` ↔ `MT-M998-BUMPER-REAR`, `MT-M998-BUMPER-FRONT` ↔ `headlights_l`/`r`, and `MT-M998-BUMPER-REAR` ↔ `rear_lamps_l`/`r` in plan view).
- **P3-DOC-2 (§1 & §3.3 `ROOT` / `<ungrouped>` standardization):** Clarified in §1 that `ROOT` (shown as `<ungrouped>` in §4.2) counts 2 framing elements on `elev`/`front` (background `<rect>` + ground `<line>`) and 1 on `plan` (background `<rect>`), and added a matching note under §3.3.
- **P3-DOC-3 (§4.2 table headers):** Renamed `Cured (It3) Count` to `Cured Count` across all 12 §4.2 inventory tables (`0` remaining `(It1)`–`(It4)` exact-token tags; historical quote of superseded §8.2 header "Total Geom (It2 / CP25)", renamed to `Total Geom (Cured / CP25)` in Iteration 7).
- **SVG `<title>` & artifact check:** All 12 SVGs carry a single non-empty `<title>` matching `VEH-HMMWV-<VARIANT> <ELEV|FRONT|TOP>`. All 12 SVGs and 4 diagnostic PNGs are carried verbatim from Iteration 5 (`strict XML`, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25; whole-tree `<g>` wrapper layout differs intentionally due to cured grouping).

## 13. Iteration 7 — Documentation Precision & CP25-Inherited SVG Edge Cases

- **P3-DOC-4 (stale iteration tags):** Renamed §8.2 column header `Total Geom (It2 / CP25)` → `Total Geom (Cured / CP25)` and narrowed §12's parenthetical accordingly. Regex sweep for `\(It\d[^)]*|It\d+\)` across §1–§11: `0` remaining hits (matches appear solely inside §12, §13, and §14 historical changelog quotes).
- **P3-DOC-5 (geometry-bearing multiset qualifier):** Restored the explicit *geometry-bearing* qualifier on `(local_tag, sorted_attrs)` multiset equality vs CP25 in §11, §12, and here, noting that whole-tree equality including `<g>` wrappers differs intentionally due to cured `<g id="...">` grouping.
- **P3-DOC-6 (`P3-1` ID uniqueness):** Renamed §9.1's diagnostic legend entry from `P3-1` to `P3-DIAG-1`, leaving `P3-1` uniquely assigned to bumper bracket asymmetry (`§5`, `§8.4`).
- **P3-SVG-1 (CP25-inherited baseline SVG edge cases — retained verbatim for geometry invariance):**
  - **Duplicate sibling polygons (2 pairs, identical to CP25):**
  - `veh-hmmwv-m1165-top.svg` (`roof_hvac_pod`, count=2, `fill=#212421`): `points="217.5,196.0 217.5,196.0 244.4,196.0"`
  - `veh-hmmwv-m1165-top.svg` (`roof_hvac_pod`, count=2, `fill=#212421`): `points="175.6,196.0 202.5,196.0 202.5,196.0"`
  - **Zero-area collinear projection polygons (exact `Decimal` shoelace `area == 0`, total `518` across 12 SVGs, identical counts to CP25):** `veh-hmmwv-m1152-elev.svg`: 1, `veh-hmmwv-m1165-elev.svg`: 1, `veh-hmmwv-m1151-front.svg`: 4, `veh-hmmwv-m1152-front.svg`: 1, `veh-hmmwv-m1151-top.svg`: 117, `veh-hmmwv-m1152-top.svg`: 146 (`Decimal` exact `area == 0`; the 2 `cargo_tailgate` collinear triangles at `y = 114.6` carry `9.094947e-13` IEEE-754 float residue, so naive float `area == 0.0` returns `144`; total across all 12 SVGs is `518` exact `Decimal` vs `516` naive float `== 0.0`), `veh-hmmwv-m1165-top.svg`: 135, `veh-hmmwv-m998-top.svg`: 113.
  - **Mixed ID casing (retained for CP25 OBJ/spec contract parity):** `20` uppercase kebab-case `MT-M998-*` IDs alongside `20` lowercase snake_case IDs (`door_glass_*`, `headlights_*`, `rear_lamps_*`, `side_mirrors_*`, variant subassemblies).
- **Artifact status:** All 12 SVGs and 4 diagnostic PNGs are carried verbatim from Iteration 6 (`strict XML`, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25).

## 14. Iteration 8 — Float-Precision Note, Quote Clarity & Encoding Hygiene

- **P3-IT8-1 (§13 float-precision parenthetical):** Added parenthetical distinguishing exact `Decimal` shoelace `area == 0` (`518` total; `146` in `veh-hmmwv-m1152-top.svg`) from naive IEEE-754 float `area == 0.0` (`516` total; `144` in `veh-hmmwv-m1152-top.svg`), identifying the 2 `cargo_tailgate` collinear triangles at `y = 114.6` (`9.094947e-13` float residue).
- **P3-IT8-2 (§12 historical-quote clarity):** Marked the superseded §8.2 column title "Total Geom (It2 / CP25)" on §12 L1467 explicitly as a historical quote.
- **Encoding, line-ending, and zip metadata check (UTF-8/LF checks cover `13/13` text entries: `12` SVGs + `1` Markdown file; `4/4` binary diagnostic PNGs are excluded from text-encoding/LF checks and included in zip metadata covering `17/17` entries):**
  - **UTF-8 & BOM (`12` SVGs + `PILOT-ROUND-RECORD-SUPPLEMENT.md`):** `13/13` valid UTF-8, `0` files with BOM.
  - **Line endings & trailing newline:** `13/13` LF-only, `0` CRLF, `0` CR-only; 12 missing trailing LF: `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg`, `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg`, `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg`, `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg`, `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg`, `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg`, `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg`, `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg`, `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg`, `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg`, `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg`, `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg`.
  - **Zip metadata (prior archive):** `17` entries, sorted alphabetically (`True`), compression ZIP_DEFLATED (17), Unix mode 0o644 (17), timestamp (2027, 1, 1, 0, 0, 0) (17). Repacked deterministically with identical sorted order, `ZIP_DEFLATED`, mode `0o644`, and fixed timestamp `(2027, 1, 1, 0, 0, 0)`. No SVG bytes were modified.
- **Artifact status:** All 12 SVGs and 4 diagnostic PNGs are carried verbatim from Iteration 7 (`strict XML`, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25).

## 15. Iteration 9 — Changelog Scope, Path Formatting & Terminology Alignment

- **P3-IT9-1 (§13 L1472 scope parenthetical):** Updated the parenthetical to cover `§12`, `§13`, and `§14`, verified via Python regex sweep across the full document (zero matches outside lines 1467, 1472, and 1486).
- **P3-IT9-2 (§14 L1489 path formatting):** Wrapped all 12 SVG paths missing a trailing LF in backticks to match document formatting.
- **P3-IT9-3 (§14 L1487 scope header):** Stated explicitly that UTF-8/LF checks cover `13/13` text entries (`12` SVGs + `1` Markdown file), while the `4/4` binary diagnostic PNGs are excluded from text-encoding/LF checks and included in zip metadata across `17/17` entries.
- **P3-IT9-4 (§14 L1491 terminology alignment):** Replaced `multiset parity` with `multiset equality` across the full document (`1` occurrence updated, `0` remaining outside this §15 historical changelog quote).
- **Artifact status:** All 12 SVGs and 4 diagnostic PNGs are carried verbatim from Iteration 8 (`strict XML`, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25).

## 16. Iteration 10 — Markdown Hygiene, Self-Reference & Hood-Bound Cross-Reference

- **P3-IT10-1 & P3-IT10-2 (§15 self-reference):** Narrowed `0 remaining` in the `P3-IT9-4` bullet to `0 remaining outside this §15 historical changelog quote` so a case-insensitive literal search reconciles to `1` line (`L1498`).
- **P3-IT10-3 (markdown whitespace hygiene):** Collapsed the single double blank line between §7 and `## 8.` (`1` blank line removed across the file; `0` remaining double/triple blank lines and `0` lines with trailing whitespace), and shifted subsequent line-number references in §14/§15 down by `1` to match.
- **P3-IT10-4 (§4.3 L1284 hood-bound cross-reference):** Added exact plan SVG `MT-M998-HOOD` X-bounds (`x=[103.6, 316.4]` on `m1151`/`m1152`/`m1165`; `x=[105.1, 314.9]` on `m998`) alongside the `0.008 m` overhang note.
- **Artifact status:** All 12 SVGs and 4 diagnostic PNGs are carried verbatim from Iteration 9 (`strict XML`, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25).

## 17. Artifact & Invariant Summary Index

| Item | Recorded Value / Scope |
| --- | --- |
| CP25 after-baseline | `checkpoint-25-delivery.zip`, `8,882,953` B, `286` entries, SHA-256 `4079ce45ebbe47eebe01b4ea02b99847f9fc4ed5f00731094349b95f91448fbe` |
| Pilot before-baseline | `round-1-wheels-pilot.zip`, `429,377` B, `22` entries, SHA-256 `2c62cf39c1a93d2de875c86733e6694e142ab326a4e88ca527a096605ad120df` (corroborated externally via `round-1-wheels-proof.json`, Drive ID `1pycII2W7ZfTnfUOpT6fNry-FQUHrIhVx`, `26,248` B, `application/json`, and `ROUND-1-WHEELS-DELIVERY.md`; resides outside the 17-entry cure delivery zip) |
| R4 fidelity reference | `hmmwv-shell-fidelity-audit-r4.zip` (Drive ID `1ewLj1Q08Iy3xA1p6_ERj--xxbPFSLkGi`), `4,386,412` B, `117` entries |
| Archive scope bar | `17` entries (`12` SVGs, `PILOT-ROUND-RECORD-SUPPLEMENT.md`, `4` PNGs under `diagnostics/`); `ZIP_DEFLATED`, mode `0o644`, fixed timestamp `(2027, 1, 1, 0, 0, 0)`, sorted order |
| SVG invariants | `12/12` strict XML, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25, `0` grouped elements `> 0.5 px` residual under §9.2 tilt model |
| Diagnostic PNG specs | `4/4` PNGs at `1500x1230` px (`m1151`: `164,229` B, `m1152`: `134,373` B, `m1165`: `136,840` B, `m998`: `126,271` B) |
| Standing model rulings | `P1-1` (hood overhang `0.008 m` per side, `m1151`/`m1152`/`m1165` plan `FL`/`FR` wheels un-drawn) and `P3-1` (`MT-M998-BUMPER-BRACKET-RL` single-sided line 267 box; documented, geometry untouched) |
| Drive sidecar MIME note (`P3-IT11-1` / `P3-IT12-1`) | `.sha256` uploads request `application/octet-stream`; Drive server-side sniffing may report `text/plain`, `text/x-msdos-batch`, or `application/x-powershell` (matching sibling `round-1-wheels-pilot-delivery.sha256`, Drive ID `1xCyQ371xJ0zb4_-NX7Cwl58015PG2q0A`, `100` B) on storage with no content mutation |
| Trailing LF policy (`P3-IT11-2`) | All `12/12` SVGs remain byte-untouched (no trailing LF, matching `L1489`) to preserve byte-level identity with prior cure iterations |

### Markdown & Hygiene Sanity Check (`PILOT-ROUND-RECORD-SUPPLEMENT.md`)

- **Code fences & backticks:** `0` code fences (`balanced`), `0` unbalanced backtick lines.
- **Control characters & whitespace:** `0` control characters (other than `\n`), `0` consecutive blank-line pairs, `0` trailing-whitespace lines.
- **Tables & headings:** `40` markdown tables checked (`0` inconsistent column-count tables); `12` `####` per-SVG headings intentionally recur once in §3.3 (before) and once in §4.2 (after), with `0` duplicate `##`/`###` headings.
- **Drive ID formats:** Checked across the document; all referenced Drive IDs match standard alphanumeric/`-`/`_` token format.

## 18. Iteration 12 — Sidecar MIME & Pilot Baseline Citation Notes

- **P3-IT12-1 (§17 MIME note):** Added `application/x-powershell` alongside `text/plain` and `text/x-msdos-batch`, referencing sibling `round-1-wheels-pilot-delivery.sha256` (Drive ID `1xCyQ371xJ0zb4_-NX7Cwl58015PG2q0A`, stored MIME `application/x-powershell`, `100` B).
- **P3-IT12-2 (§17 Pilot baseline citation):** Noted that `round-1-wheels-pilot.zip` (`429,377` B) is corroborated externally via `round-1-wheels-proof.json` (Drive ID `1pycII2W7ZfTnfUOpT6fNry-FQUHrIhVx`, `26,248` B, `application/json`) and `ROUND-1-WHEELS-DELIVERY.md`, and resides outside the `17`-entry cure delivery zip.
- **Artifact status:** All 12 SVGs and 4 diagnostic PNGs are carried byte-identically from Iteration 11 (`strict XML`, strictly sorted top-level `<g id>` order, `0` forbidden elements, `0` external references, `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality vs CP25).

## 19. Iteration 13 — Metadata Symmetry & Per-File SHA-256 Manifest

- **Metadata symmetry updates:** Renamed §17 heading to `## 17. Artifact & Invariant Summary Index`, aligned `round-1-wheels-proof.json` metadata (`1pycII2W7ZfTnfUOpT6fNry-FQUHrIhVx`, `26,248` B, `application/json`) across §17 and §18, and added `100` B to `round-1-wheels-pilot-delivery.sha256` (`1xCyQ371xJ0zb4_-NX7Cwl58015PG2q0A`) in §17.
- **Prior archive baseline (Iteration 12):** Drive ID `1KgySSHxNkxcMohMgTUFU5iY5Z-eg5KD8`, `717,514` B, SHA-256 `8744323197face456348597935a74439e9d5807256603fbadcbfdfc25d2248fc`.

| Entry Path | Bytes | SHA-256 |
| --- | ---: | --- |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg` | `154235` | `380d08633a3deb5215af12a8e7e3f1fa36538efeb0aaaf5112ed480e67aec2d4` |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg` | `142966` | `34c17c97fda6ca28aee26af7d56cdfb07c82177c13da14810e3b636d4a5e8635` |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg` | `161101` | `07c64b8cf3c7e870393a05fd3acbde6d612b4583f0c93a13bca8135c864c98be` |
| `packs/common/assets/svg/elev/vehicles/veh-hmmwv-m998-elev.svg` | `151134` | `83819992921ac53c61606792c759f30dc4e764924b62783239e2e383f2da5355` |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1151-front.svg` | `155478` | `db19d9e0eb5e7097d35153473d0cd1afb62893728df45bfa9d4635608b623759` |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1152-front.svg` | `152261` | `c50bf44403e3b7d196fb1758e25b7064a167e52a71c46171cde11d0cbfb2d5db` |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m1165-front.svg` | `166703` | `c02d989e1dd1f5f93f4d7658d0e09a817d0d16b4e7e6fc378fae1d8e5c981ed4` |
| `packs/common/assets/svg/front/vehicles/veh-hmmwv-m998-front.svg` | `147718` | `c88709f3355b9c0d5558b4ce72383f8664131362718b2d361bde2e603cf8420b` |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1151-top.svg` | `229544` | `fb22eb5f9e781923408a934658206808ce91123b07a4a11da8e4cc97c888441d` |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1152-top.svg` | `188239` | `d58d82582d93083d7bd72d22310672c6cd7d8d1f59fcf9e9c1b0e368ba03a162` |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m1165-top.svg` | `191700` | `e0852ccb36e473b78fd14ac575579378f23741ace8fa915dab9a924ee3d25ed1` |
| `packs/common/assets/svg/plan/vehicles/veh-hmmwv-m998-top.svg` | `212482` | `c8954170a805e0138499b1d4d050f5a9abfbd81f0941225c84fe375f220e1ea9` |
| `diagnostics/veh-hmmwv-m1151-wheel-split-plan-diagnostic.png` | `164229` | `99efc88e7617881d4ebdd6b6ad71af6184ceab3e50ef4c1311508d4076482dea` |
| `diagnostics/veh-hmmwv-m1152-wheel-split-plan-diagnostic.png` | `134373` | `11c14eeafcbf7fbd2b67e682e0296bc98b2f1f66235c160ebf7b0cfba777376c` |
| `diagnostics/veh-hmmwv-m1165-wheel-split-plan-diagnostic.png` | `136840` | `c300c2e4b425e2c3d9d6fa5a99a74d1514b9c65688c0933e4f478961f4b70210` |
| `diagnostics/veh-hmmwv-m998-wheel-split-plan-diagnostic.png` | `126271` | `7fef48386813df05475b73d4cbbf9486947bb71b22f58c05ff5394da4f15cfd2` |

## 20. Independent Verification Steps

A programme-side reviewer can independently reproduce every check on this `17`-entry archive in a single standalone Python script:

1. **Archive integrity & sidecar match:** Compare `sha256sum` of `checkpoint-25-cure-delivery.zip` against `checkpoint-25-cure-delivery.zip.sha256`, verify `zipfile.ZipFile.testzip() is None`, confirm exact `17`-entry scope (`12` SVGs, `PILOT-ROUND-RECORD-SUPPLEMENT.md`, `4` PNGs under `diagnostics/`), and check deterministic metadata (alphabetically sorted names, `ZIP_DEFLATED`, Unix mode `0o644`, fixed timestamp `(2027, 1, 1, 0, 0, 0)`).
2. **SVG structural & invariance checks:** Parse all `12/12` SVGs as strict XML, confirm top-level `<g id="...">` order is strictly sorted, confirm `0` forbidden elements (`script`, `foreignObject`, `image`, `iframe`, `object`, `embed`) and `0` external `href` references, and confirm `12/12` exact geometry-bearing `(local_tag, sorted_attrs)` multiset equality against `checkpoint-25-delivery.zip` (SHA-256 `4079ce45ebbe47eebe01b4ea02b99847f9fc4ed5f00731094349b95f91448fbe`).
3. **Projection containment check:** Fit the 5-parameter plan Y-tilt model (`sx = a*Z + tx`, `sy = b*X + c*Y + ty`) and 4-parameter `elev`/`front` projection models against CP25 OBJ group bounds; confirm `0` grouped elements exceed `0.5 px` containment residual (see §9.2; note that §9.2's printed `elev` coefficients are rounded to 2–4 decimals, so re-evaluating directly from printed text yields `0.479 / 0.479 / 0.423 / 0.495 px`, within `0.002–0.004 px` of unrounded `0.475 / 0.475 / 0.421 / 0.493 px`, all `< 0.5 px`).
4. **Per-file manifest & diagnostic PNG check:** Hash all `12` SVGs and `4` PNGs and verify exact `16/16` byte-size and SHA-256 equality with §19. Confirm all `4/4` diagnostic PNGs decode at `1500x1230` px and carry the wheel-split swatches `#e63946`, `#2563eb`, `#16a34a`, and `#d97706` (see §4.3).
5. **Record hygiene & scope check:** Check UTF-8 validity (`0` BOM), LF-only line endings on `13/13` text entries (`12` SVGs without trailing LF, `1` Markdown file with trailing LF), balanced backticks, consistent markdown table column counts, `0` consecutive blank-line pairs, `0` trailing whitespace, and absence of builder verdict claims outside the line-3 disclaimer.
6. **Prior archive reference (Iteration 13):** Drive ID `127AEM98zwznaaz0XtrSKt0dAFqNHs35N`, `718,711` B, SHA-256 `4986c59ddddb014d2bab40a060e9411fd045507fd87f53f068ee3d2b01073de7`.
