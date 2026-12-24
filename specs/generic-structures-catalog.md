# Generic Structures and Props Parametric Catalog (2026-12-22)

Document Date: 2026-12-22 (Revision 3: Parametric Sizing Variants and Color/Finish Tokens)
Track: Track A (parallel-safe, standalone specification; zero edits to frozen checkpoint-001..022 or active cp023 r3/r4)
Target Folder: `USMC/EAF & M31/Docs & Specs/` (`1yB_faGrTmhrVmcIOJhBqAEflNakl8rME`)
Source Audit: `MEDIA-NAV-AND-BASEBUILD-AUDIT-2026-12-22.md` (`1d0bXkXXcmoPQaVafw0mhpPexjSYf2Upx`)

## 1. Scope and Modeling Rules

This catalog defines the complete **35-entry parametric structure and prop inventory** reconciling:
- **13 already-tracked structures** in `OVERHAUL-PLAN` (`OH-06` / `C7` / `MA-08`)
- **3 context-only props** in `eaf_modeling_checklist.json` (elevated here to typed placement entries with explicit non-storage flags)
- **19 missing generic fixtures** across 6 parametric groups implied by personas P1 through P10 (EAF, Motor Transport, Admin, Warehouse)

Standing Modeling Constraints (mandatory for all SVG, 2D plan, and LOD 0-1 3D archetypes):
1. **Grouped tool families**: One reusable parametric template per structural family. Zero per-instance hand-drawn geometry.
2. **Parametric sizing and finish variants**: Every multi-size structure family uses **one single reusable archetype geometry driven by parameter values**, paired with named commercial `sizing_variants` presets (for example, 36x18x72 vs. 72x24x84 shelving) and `finish_variants` / `color_tokens` material presets. Never author duplicate hand-built meshes per nominal size or per color.
3. **Nominal-only modeling**: Clean, undamaged, square nominal geometry. Zero baked-in dents, rust patches, warped frames, or broken casters. Condition/damage states belong exclusively to runtime metadata overlays.
4. **LOD 0-3 fastener ban**: Zero modeled bolts, rivets, washers, or zip-ties on structural archetypes.
5. **Clearance envelopes**: Every family and every sizing variant declares mandatory front/side/overhead operational clearance zones validated during placement (`OH-06`).
6. **Containment class discipline**: Every family declares one primary containment class: `none`, `surface`, `bulk`, `slot`, `liquid`, or `document`. Non-storage fixtures (`none`) never receive search containment semantics.

Unit Convention: Commercial SKU dimensions are given in inches (`dims_in`, W x D x H) alongside exact metric equivalents (`dims_m`, using `1 in = 0.0254 m`, rounded to `0.01 m`) for the spatial map engine. Load ratings use pounds (`load_rating_lb`).

## 2. Extended Parametric Family Schema (`StructureFamilyV1`)

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "eaf://schemas/structure-family/v1.json",
  "title": "StructureFamilyV1",
  "type": "object",
  "required": [
    "family_id",
    "group",
    "label",
    "status",
    "containment_class",
    "dimensions_m",
    "clearance_m",
    "parameters",
    "sizing_variants",
    "finish_variants",
    "personas",
    "basis_tag",
    "snap_class",
    "overlay_default"
  ],
  "properties": {
    "family_id": { "type": "string", "pattern": "^STR-[A-Z0-9-]+$" },
    "group": { "type": "string" },
    "label": { "type": "string" },
    "status": { "type": "string", "enum": ["tracked_oh06", "context_only", "new_missing"] },
    "containment_class": { "type": "string", "enum": ["none", "surface", "bulk", "slot", "liquid", "document"] },
    "dimensions_m": {
      "type": "object",
      "required": ["w", "d", "h"],
      "description": "Default nominal outer bounding box in meters (overridden per sizing_variant).",
      "properties": {
        "w": { "type": "number", "exclusiveMinimum": 0 },
        "d": { "type": "number", "exclusiveMinimum": 0 },
        "h": { "type": "number", "exclusiveMinimum": 0 }
      }
    },
    "clearance_m": {
      "type": "object",
      "required": ["front", "rear", "left", "right", "overhead"],
      "description": "Default operational clearance envelope in meters (recomputed per sizing_variant).",
      "properties": {
        "front": { "type": "number", "minimum": 0 },
        "rear": { "type": "number", "minimum": 0 },
        "left": { "type": "number", "minimum": 0 },
        "right": { "type": "number", "minimum": 0 },
        "overhead": { "type": "number", "minimum": 0 }
      }
    },
    "parameters": {
      "type": "object",
      "description": "Parametric geometry and capacity driver specs (range min/max/step or enum values).",
      "properties": {
        "W": { "$ref": "#/$defs/ParamSpec" },
        "D": { "$ref": "#/$defs/ParamSpec" },
        "H": { "$ref": "#/$defs/ParamSpec" },
        "tiers": { "$ref": "#/$defs/ParamSpec" },
        "drawers": { "$ref": "#/$defs/ParamSpec" },
        "bays": { "$ref": "#/$defs/ParamSpec" },
        "load_rating_lb": { "$ref": "#/$defs/ParamSpec" },
        "top_chest_compatible": { "type": "boolean" }
      },
      "additionalProperties": true
    },
    "sizing_variants": {
      "type": "array",
      "description": "Named real-world preset SKUs/configurations driving the single reusable archetype.",
      "items": {
        "type": "object",
        "required": ["variant_id", "label", "dims_in", "dims_m", "clearance_m", "config"],
        "properties": {
          "variant_id": { "type": "string", "pattern": "^VAR-[A-Z0-9-]+$" },
          "label": { "type": "string" },
          "dims_in": {
            "type": "object",
            "required": ["w", "d", "h"],
            "properties": {
              "w": { "type": "number", "exclusiveMinimum": 0 },
              "d": { "type": "number", "exclusiveMinimum": 0 },
              "h": { "type": "number", "exclusiveMinimum": 0 }
            }
          },
          "dims_m": {
            "type": "object",
            "required": ["w", "d", "h"],
            "properties": {
              "w": { "type": "number", "exclusiveMinimum": 0 },
              "d": { "type": "number", "exclusiveMinimum": 0 },
              "h": { "type": "number", "exclusiveMinimum": 0 }
            }
          },
          "clearance_m": {
            "type": "object",
            "required": ["front", "rear", "left", "right", "overhead"],
            "properties": {
              "front": { "type": "number", "minimum": 0 },
              "rear": { "type": "number", "minimum": 0 },
              "left": { "type": "number", "minimum": 0 },
              "right": { "type": "number", "minimum": 0 },
              "overhead": { "type": "number", "minimum": 0 }
            }
          },
          "load_rating_lb": { "type": "number", "exclusiveMinimum": 0 },
          "config": { "type": "object" }
        }
      }
    },
    "finish_variants": {
      "type": "array",
      "description": "Material and color presets applied to the same single reusable mesh family (never duplicate geometry per color).",
      "items": {
        "type": "object",
        "required": ["finish_id", "label", "category", "material", "color_tokens"],
        "properties": {
          "finish_id": { "type": "string", "pattern": "^FIN-[A-Z0-9-]+$" },
          "label": { "type": "string" },
          "category": { "type": "string", "enum": ["functional_safety", "shop_finish"] },
          "material": { "type": "string" },
          "standard_ref": { "type": "string" },
          "color_tokens": {
            "type": "object",
            "required": ["primary", "secondary", "accent", "dusk_primary", "stroke"],
            "properties": {
              "primary": { "type": "string", "pattern": "^#[0-9A-Fa-f]{6}$" },
              "secondary": { "type": "string", "pattern": "^#[0-9A-Fa-f]{6}$" },
              "accent": { "type": "string", "pattern": "^#[0-9A-Fa-f]{6}$" },
              "dusk_primary": { "type": "string", "pattern": "^#[0-9A-Fa-f]{6}$" },
              "stroke": { "type": "string", "pattern": "^#[0-9A-Fa-f]{6}$" }
            }
          }
        }
      }
    },
    "personas": { "type": "array", "items": { "type": "string" } },
    "basis_tag": { "type": "string", "enum": ["held", "proxy", "missing"] },
    "snap_class": { "type": "string", "enum": ["floor_grid", "wall_back", "surface_top", "free_mobile", "bay_envelope"] },
    "overlay_default": { "type": "string" }
  },
  "$defs": {
    "ParamSpec": {
      "type": "object",
      "properties": {
        "unit": { "type": "string" },
        "min": { "type": "number" },
        "max": { "type": "number" },
        "step": { "type": "number" },
        "default": { "type": "number" },
        "enum": { "type": "array", "items": { "type": "number" } }
      }
    }
  }
}
```

## 3. Complete Catalog of 19 Missing Generic Fixtures (6 Groups)

### Group A: Racking and Storage (4 Families)

1. `STR-RACK-PALLET` (Pallet Rack, Selective Heavy-Duty)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `bulk` (tier/bay/position addresses)
   - Default nominal dimensions (m): `w: 2.44`, `d: 1.07`, `h: 3.66` (96 x 42 x 144 in starter bay)
   - Default clearance envelope (m): `front: 3.05` (forklift turn/aisle), `rear: 0.15`, `left: 0.10`, `right: 0.10`, `overhead: 0.60`
   - Parameters: `W` enum `[96, 108, 120, 144]` in, `D` enum `[36, 42, 48]` in, `H` enum `[96, 120, 144, 192, 240]` in, `bays` range `1..6`, `tiers` range `2..5`, `load_rating_lb` range `2000..8000` per tier
   - Snap class: `floor_grid` / Personas: P1, P2, P4, P7, P8 / Default overlay: `fullness`

2. `STR-PALLET-DUNNAGE` (Dunnage Pallet / Skid)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `surface` (staging base; accepts stacked crates/drums/boxes)
   - Default nominal dimensions (m): `w: 1.22`, `d: 1.02`, `h: 0.15` (48 x 40 x 6 in standard 4-way pallet)
   - Default clearance envelope (m): `front: 1.50` (pallet jack entry), `rear: 0.10`, `left: 0.10`, `right: 0.10`, `overhead: 1.50`
   - Parameters: `W` enum `[40, 42, 48]` in, `D` enum `[36, 40, 48]` in, `H` enum `[5.5, 6]` in, `load_rating_lb` range `1500..4600` static, `material` (`wood_4way` / `hdpe_4way`)
   - Snap class: `floor_grid` / Personas: P2, P4, P7, P8 / Default overlay: `locatedness`

3. `STR-BIN-RACK` (Small-Parts Bin Rack / Louver Panel)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `slot` (row x col hanging bin matrix)
   - Default nominal dimensions (m): `w: 0.91`, `d: 0.30`, `h: 1.83` (36 x 12 x 72 in free-standing unit)
   - Default clearance envelope (m): `front: 0.91`, `rear: 0.05`, `left: 0.05`, `right: 0.05`, `overhead: 0.15`
   - Parameters: `W` enum `[36, 48]` in, `D` enum `[12, 18]` in, `H` enum `[60, 72, 84]` in, `tiers` range `4..12` rows, `bays` range `3..8` cols, `load_rating_lb` range `400..2000`
   - Snap class: `wall_back` / Personas: P1, P2, P3, P7 / Default overlay: `shortfall`

4. `STR-RACK-TIRE` (Heavy Vehicle Tire Rack)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `bulk` (indexed vertical/horizontal tire slots)
   - Default nominal dimensions (m): `w: 2.44`, `d: 0.61`, `h: 2.13` (96 x 24 x 84 in, 2-tier Motor-T/EAF spares)
   - Default clearance envelope (m): `front: 1.80`, `rear: 0.10`, `left: 0.10`, `right: 0.10`, `overhead: 0.50`
   - Parameters: `W` enum `[60, 72, 96]` in, `D` enum `[18, 24, 30]` in, `H` enum `[72, 84, 96]` in, `tiers` range `1..3`, `load_rating_lb` range `1200..4000`
   - Snap class: `floor_grid` / Personas: P1, P4, P10 / Default overlay: `fullness`

### Group B: HAZMAT and POL Containment (4 Families)

5. `STR-SPILL-PALLET` (Secondary Spill Containment Pallet)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `liquid` (secondary sump supporting 2 or 4 55-gal drums)
   - Default nominal dimensions (m): `w: 1.32`, `d: 1.32`, `h: 0.30` (52 x 52 x 12 in 4-drum)
   - Default clearance envelope (m): `front: 1.50`, `rear: 0.15`, `left: 0.15`, `right: 0.15`, `overhead: 1.20`
   - Parameters: `drum_capacity` enum `[2, 4]`, `load_rating_lb` enum `[2000, 6000]`
   - Snap class: `floor_grid` / Personas: P4, P8 / Default overlay: `last_verified`

6. `STR-CAB-FLAM` (Flammable Storage Cabinet, OSHA/FM Yellow Double-Door)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `liquid` (segregated shelf containment for flammables/solvents)
   - Default nominal dimensions (m): `w: 1.09`, `d: 0.46`, `h: 1.65` (43 x 18 x 65 in, 45-gal)
   - Default clearance envelope (m): `front: 1.15`, `rear: 0.05`, `left: 0.05`, `right: 0.05`, `overhead: 0.15`
   - Parameters: `W` enum `[34, 43]` in, `D` enum `[18, 34]` in, `H` enum `[44, 65]` in, `tiers` range `1..3` shelves, `load_rating_lb` range `350..1050`
   - Snap class: `wall_back` / Personas: P1, P4, P8 / Default overlay: `last_verified`

7. `STR-HAZMAT-LOCKER` (HAZMAT Outdoor Storage Locker)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `liquid` (ventilated weatherproof shed with grated sump floor)
   - Default nominal dimensions (m): `w: 3.05`, `d: 1.83`, `h: 2.59` (120 x 72 x 102 in)
   - Default clearance envelope (m): `front: 2.10`, `rear: 0.60`, `left: 0.60`, `right: 0.60`, `overhead: 0.60`
   - Parameters: `drum_capacity` enum `[4, 8, 12, 16]`, `fire_rating` (`non_combustible` / `2hr`)
   - Snap class: `floor_grid` / Personas: P4, P8, P10 / Default overlay: `last_verified`

8. `STR-SPILL-KIT` (Spill Kit Station / Yellow Overpack Drum)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `liquid` (emergency response consumables; non-stock safety buffer)
   - Default nominal dimensions (m): `w: 0.61`, `d: 0.61`, `h: 1.07` (24 x 24 x 42 in, 95-gal overpack)
   - Default clearance envelope (m): `front: 0.91`, `rear: 0.15`, `left: 0.15`, `right: 0.15`, `overhead: 0.45`
   - Parameters: `capacity_gal` enum `[20, 65, 95]`, `kit_type` (`universal` / `oil_only` / `hazmat`)
   - Snap class: `floor_grid` / Personas: P4, P8, P10 / Default overlay: `last_verified`

### Group C: Shop Support (4 Families)

9. `STR-CART-ROLLING` (Rolling Service Cart / Trolley)
   - Status: `new_missing` / Basis: `proxy`
   - Containment: `surface` (mobile staging surface only, never permanent home location)
   - Default nominal dimensions (m): `w: 0.91`, `d: 0.48`, `h: 0.89` (36 x 19 x 35 in 3-tier cart)
   - Default clearance envelope (m): `front: 0.76`, `rear: 0.76`, `left: 0.60`, `right: 0.60`, `overhead: 0.50`
   - Parameters: `W` enum `[24, 36, 48]` in, `D` enum `[16, 19, 24]` in, `H` enum `[32, 35, 36]` in, `tiers` enum `[2, 3]`, `drawers` range `0..2`, `load_rating_lb` range `300..1200`
   - Snap class: `free_mobile` / Personas: P1, P2, P5, P9 / Default overlay: `locatedness`

10. `STR-JACK-STAND` (Rated Jack Stand / Axle Stand Pair)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `none`
    - Default nominal dimensions (m): `w: 0.30`, `d: 0.30`, `h: 0.46`
    - Default clearance envelope (m): `front: 0.40`, `rear: 0.40`, `left: 0.40`, `right: 0.40`, `overhead: 0.30`
    - Parameters: `rating_ton` enum `[3, 6, 12, 20]`, `set_qty` enum `[2, 4]`
    - Snap class: `floor_grid` / Personas: P1, P10 / Default overlay: `count_state`

11. `STR-JACK-FLOOR` (Floor Jack / Transmission Jack)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `none`
    - Default nominal dimensions (m): `w: 0.40`, `d: 0.90`, `h: 1.22`
    - Default clearance envelope (m): `front: 1.20`, `rear: 0.60`, `left: 0.30`, `right: 0.30`, `overhead: 0.40`
    - Parameters: `jack_type` (`floor_service` / `transmission_high_lift` / `pallet_jack`), `rating_ton` enum `[2, 3, 5, 10]`
    - Snap class: `free_mobile` / Personas: P1, P10 / Default overlay: `count_state`

12. `STR-AIR-COMP` (Air Compressor / Hose Reel Station)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `none`
    - Default nominal dimensions (m): `w: 0.76`, `d: 0.66`, `h: 1.83`
    - Default clearance envelope (m): `front: 0.91`, `rear: 0.30`, `left: 0.30`, `right: 0.30`, `overhead: 0.30`
    - Parameters: `tank_gal` enum `[30, 60, 80, 120]`, `orientation` (`vertical` / `horizontal`)
    - Snap class: `wall_back` / Personas: P1, P10 / Default overlay: `locatedness`

### Group D: Utilities and Power (3 Families)

13. `STR-BATT-RACK` (Battery Charging Rack / Maintainer Bench)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `surface`
    - Default nominal dimensions (m): `w: 1.22`, `d: 0.61`, `h: 1.52`
    - Default clearance envelope (m): `front: 1.07`, `rear: 0.15`, `left: 0.15`, `right: 0.15`, `overhead: 0.45`
    - Parameters: `bays` range `2..8`, `voltage_class` (`12V` / `24V` / `mixed`)
    - Snap class: `wall_back` / Personas: P1, P4, P10 / Default overlay: `last_verified`

14. `STR-REEL-CABLE` (Cable / Hose / Tape Reel)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `none`
    - Default nominal dimensions (m): `w: 0.46`, `d: 0.46`, `h: 0.51`
    - Default clearance envelope (m): `front: 1.20`, `rear: 0.10`, `left: 0.15`, `right: 0.15`, `overhead: 0.15`
    - Parameters: `reel_kind` (`power` / `air_hose` / `grounding` / `arresting_tape`), `length_m` range `10..100`
    - Snap class: `wall_back` / Personas: P1, P2, P10 / Default overlay: `locatedness`

15. `STR-CYL-CAGE` (Compressed Gas Cylinder Cage / Rack)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `slot`
    - Default nominal dimensions (m): `w: 1.22`, `d: 0.76`, `h: 1.83`
    - Default clearance envelope (m): `front: 1.22`, `rear: 0.15`, `left: 0.15`, `right: 0.15`, `overhead: 0.30`
    - Parameters: `bays` enum `[4, 6, 8, 12]` bottle slots, `gas_class` (`nitrogen` / `oxygen` / `argon_mig` / `acetylene`)
    - Snap class: `floor_grid` / Personas: P1, P4, P10 / Default overlay: `last_verified`

### Group E: Admin and Operations (3 Families)

16. `STR-DESK-OPS` (Desk / Workstation / Dispatch Counter)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `surface`
    - Default nominal dimensions (m): `w: 1.52`, `d: 0.76`, `h: 0.76`
    - Default clearance envelope (m): `front: 1.07`, `rear: 0.05`, `left: 0.10`, `right: 0.10`, `overhead: 0.60`
    - Parameters: `W` enum `[48, 60, 72]` in, `D` enum `[24, 30]` in, `H` enum `[30, 36, 42]` in, `drawers` range `0..4`
    - Snap class: `wall_back` / Personas: P5, P6, P8 / Default overlay: `locatedness`

17. `STR-CAB-FILE` (File Cabinet / Lockable Record Safe)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `document`
    - Default nominal dimensions (m): `w: 0.91`, `d: 0.46`, `h: 1.32`
    - Default clearance envelope (m): `front: 0.91`, `rear: 0.05`, `left: 0.05`, `right: 0.05`, `overhead: 0.10`
    - Parameters: `drawers` enum `[2, 4, 5]`, `lock_grade` (`standard_cam` / `bar_lock` / `gsa_safe`)
    - Snap class: `wall_back` / Personas: P5, P6, P8 / Default overlay: `last_verified`

18. `STR-BOARD-MMP` (Whiteboard / Magnetic Status / MMP Board)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `document`
    - Default nominal dimensions (m): `w: 2.44`, `d: 0.10`, `h: 1.22`
    - Default clearance envelope (m): `front: 1.22`, `rear: 0.00`, `left: 0.15`, `right: 0.15`, `overhead: 0.10`
    - Parameters: `W` enum `[48, 72, 96]` in, `H` enum `[36, 48]` in
    - Snap class: `wall_back` / Personas: P5, P6, P8 / Default overlay: `count_state`

### Group F: Safety (1 Family)

19. `STR-SAFE-FE` (Fire Extinguisher Station)
    - Status: `new_missing` / Basis: `proxy`
    - Containment: `none`
    - Default nominal dimensions (m): `w: 0.36`, `d: 0.30`, `h: 0.71`
    - Default clearance envelope (m): `front: 0.91`, `rear: 0.05`, `left: 0.15`, `right: 0.15`, `overhead: 0.30`
    - Parameters: `agent_class` (`ABC_dry_chem` / `CO2` / `Class_D` / `flightline_wheeled`)
    - Snap class: `wall_back` / Personas: P1, P4, P8, P10 / Default overlay: `last_verified`

## 4. Parametric Sizing Variants for Core Multi-Size Families

Every preset below reuses its parent family's single parametric archetype (`zero` duplicate hand-built meshes per size). Dimensions list `W x D x H` in inches (`in`) and exact rounded meters (`m`), plus updated clearance envelopes (`front / rear / left / right / overhead` in meters).

### 4.1 Shelves / Industrial Shelving (`STR-SHELF`, tracked)
Parameter ranges: `W` in `[36, 48, 60, 72]` in, `D` in `[18, 24]` in, `H` in `[72, 84]` in, `tiers` in `4..7`, `load_rating_lb` `400..1500` per shelf.
- `VAR-SHELF-361872-5T`: 36 x 18 x 72 in (`0.91 x 0.46 x 1.83 m`), 5-tier standard, 500 lb/tier, clearance `0.91 / 0.05 / 0.05 / 0.05 / 0.30 m`
- `VAR-SHELF-482472-5T`: 48 x 24 x 72 in (`1.22 x 0.61 x 1.83 m`), 5-tier wide, 650 lb/tier, clearance `0.91 / 0.05 / 0.05 / 0.05 / 0.30 m`
- `VAR-SHELF-482484-6T`: 48 x 24 x 84 in (`1.22 x 0.61 x 2.13 m`), 6-tier tall, 650 lb/tier, clearance `1.07 / 0.05 / 0.05 / 0.05 / 0.30 m`
- `VAR-SHELF-602484-6T`: 60 x 24 x 84 in (`1.52 x 0.61 x 2.13 m`), 6-tier extra-wide, 800 lb/tier, clearance `1.07 / 0.05 / 0.05 / 0.05 / 0.30 m`
- `VAR-SHELF-722484-HD`: 72 x 24 x 84 in (`1.83 x 0.61 x 2.13 m`), 5-tier heavy-duty bulk, 1500 lb/tier, clearance `1.22 / 0.10 / 0.05 / 0.05 / 0.45 m`

### 4.2 Tables / Workbenches (`STR-WORK-BENCH`, tracked)
Parameter ranges: `W` in `[48, 60, 72, 96]` in, `D` in `[24, 30, 36]` in, `H` in `30..36` in (step 2), `load_rating_lb` `500..3000`.
- `VAR-BENCH-482430-ADM`: 48 x 24 x 30 in (`1.22 x 0.61 x 0.76 m`), admin/layout bench, 500 lb, clearance `1.07 / 0.05 / 0.15 / 0.15 / 0.60 m`
- `VAR-BENCH-603034-SHP`: 60 x 30 x 34 in (`1.52 x 0.76 x 0.86 m`), standard shop bench, 1200 lb, clearance `1.07 / 0.05 / 0.30 / 0.30 / 0.75 m`
- `VAR-BENCH-723034-HVY`: 72 x 30 x 34 in (`1.83 x 0.76 x 0.86 m`), heavy steel-top bench, 2000 lb, clearance `1.22 / 0.05 / 0.30 / 0.30 / 0.90 m`
- `VAR-BENCH-963634-ASM`: 96 x 36 x 34 in (`2.44 x 0.91 x 0.86 m`), assembly/teardown table, 3000 lb, clearance `1.22 / 0.91 / 0.60 / 0.60 / 1.00 m` (all-around walk access)
- `VAR-BENCH-723036-ADJ`: 72 x 30 x 36 in (`1.83 x 0.76 x 0.91 m`), height-adjustable bench (30..36 in), 1500 lb, clearance `1.22 / 0.05 / 0.30 / 0.30 / 0.90 m`

### 4.3 Tool Cabinets / Roller Chests (`STR-TOOL-CAB`, tracked)
Parameter ranges: `W` in `[26, 36, 42, 56, 72]` in, `D` in `[18, 22, 24]` in, `H` in `[36, 40, 42, 46]` in (`+20..24 in` when optional top chest mounted), `drawers` in `5..17`, `load_rating_lb` `1000..4400`, `top_chest_compatible: true`.
- `VAR-TCAB-26-5D`: 26 x 18 x 36 in (`0.66 x 0.46 x 0.91 m`), 5-drawer compact roller, 1000 lb, clearance `0.91 / 0.05 / 0.15 / 0.15 / 0.75 m`
- `VAR-TCAB-36-7D`: 36 x 18 x 38 in (`0.91 x 0.46 x 0.97 m`), 7-drawer single-bay roller, 1500 lb, clearance `0.91 / 0.05 / 0.15 / 0.15 / 0.75 m`
- `VAR-TCAB-42-11D`: 42 x 22 x 40 in (`1.07 x 0.56 x 1.02 m`), 11-drawer split-bay roller, 2400 lb, clearance `1.07 / 0.05 / 0.15 / 0.15 / 0.80 m`
- `VAR-TCAB-56-13D`: 56 x 22 x 42 in (`1.42 x 0.56 x 1.07 m`), 13-drawer heavy roller, 3200 lb, clearance `1.07 / 0.05 / 0.20 / 0.20 / 0.85 m`
- `VAR-TCAB-72-17D`: 72 x 24 x 46 in (`1.83 x 0.61 x 1.17 m`), 17-drawer double-bank roller, 4400 lb, clearance `1.22 / 0.05 / 0.20 / 0.20 / 0.90 m`
- Optional add-on parameter: `top_chest_mounted` (`false` default / `true` adds `+0.56 m` nominal height matching parent width `W` and reduces overhead clearance requirement only if ceiling clearance stays at least `0.30 m`).

### 4.4 Pallet Racks (`STR-RACK-PALLET`, missing Group A)
- `VAR-PRACK-9642144-2T`: 96 x 42 x 144 in (`2.44 x 1.07 x 3.66 m`), 2-tier beam bay, 4000 lb/tier, clearance `3.05 / 0.15 / 0.10 / 0.10 / 0.60 m`
- `VAR-PRACK-9642144-3T`: 96 x 42 x 144 in (`2.44 x 1.07 x 3.66 m`), 3-tier beam bay, 3500 lb/tier, clearance `3.05 / 0.15 / 0.10 / 0.10 / 0.60 m`
- `VAR-PRACK-9648192-4T`: 96 x 48 x 192 in (`2.44 x 1.22 x 4.88 m`), 4-tier deep bay, 5000 lb/tier, clearance `3.20 / 0.15 / 0.10 / 0.10 / 0.60 m`
- `VAR-PRACK-14448192-4T`: 144 x 48 x 192 in (`3.66 x 1.22 x 4.88 m`), 4-tier wide heavy bay, 6500 lb/tier, clearance `3.35 / 0.15 / 0.10 / 0.10 / 0.60 m`

### 4.5 Lockers (`STR-LOCKER`, tracked)
- `VAR-LOCK-121872-1T`: 12 x 18 x 72 in (`0.30 x 0.46 x 1.83 m`), single-tier personal/gear locker, clearance `0.91 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-LOCK-182172-1T`: 18 x 21 x 72 in (`0.46 x 0.53 x 1.83 m`), wide custody locker, clearance `0.91 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-LOCK-361872-2W`: 36 x 18 x 72 in (`0.91 x 0.46 x 1.83 m`), double-wide storage cabinet locker, 1000 lb total, clearance `1.07 / 0.05 / 0.05 / 0.05 / 0.15 m`

### 4.6 Crates and Pelican-Style Cases (`STR-KIT-CASE` and `STR-CRATE`, tracked)
- `VAR-CASE-1510`: 22.0 x 13.8 x 9.0 in (`0.56 x 0.35 x 0.23 m`), carry-on protective case (Pelican 1510 class), clearance `0.45 / 0.10 / 0.10 / 0.10 / 0.35 m`
- `VAR-CASE-1650`: 31.6 x 20.5 x 11.7 in (`0.80 x 0.52 x 0.30 m`), medium transport case (Pelican 1650 class), clearance `0.60 / 0.10 / 0.10 / 0.10 / 0.50 m`
- `VAR-CASE-1720`: 44.4 x 16.0 x 6.1 in (`1.13 x 0.41 x 0.15 m`), long instrument/rifle case (Pelican 1720 class), clearance `0.60 / 0.10 / 0.15 / 0.15 / 0.45 m`
- `VAR-CRATE-484036`: 48 x 40 x 36 in (`1.22 x 1.02 x 0.91 m`), standard wood/PPE bulk crate, 2500 lb stack, clearance `1.50 / 0.10 / 0.10 / 0.10 / 0.90 m`

### 4.7 Rolling Carts (`STR-CART-ROLLING`, missing Group C)
- `VAR-CART-241632-2T`: 24 x 16 x 32 in (`0.61 x 0.41 x 0.81 m`), 2-tier compact utility cart, 300 lb, clearance `0.61 / 0.61 / 0.45 / 0.45 / 0.45 m`
- `VAR-CART-361935-3T`: 36 x 19 x 35 in (`0.91 x 0.48 x 0.89 m`), 3-tier standard shop cart, 500 lb, clearance `0.76 / 0.76 / 0.60 / 0.60 / 0.50 m`
- `VAR-CART-482436-HD`: 48 x 24 x 36 in (`1.22 x 0.61 x 0.91 m`), heavy-duty flatbed/2-tier trolley, 1200 lb, clearance `0.91 / 0.91 / 0.60 / 0.60 / 0.60 m`

### 4.8 Small-Parts Bin Racks (`STR-BIN-RACK`, missing Group A)
- `VAR-BIN-361260-48B`: 36 x 12 x 60 in (`0.91 x 0.30 x 1.52 m`), 48-bin wall/bench louver panel, 400 lb, clearance `0.91 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-BIN-361272-64B`: 36 x 12 x 72 in (`0.91 x 0.30 x 1.83 m`), 64-bin freestanding rack, 1000 lb, clearance `0.91 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-BIN-481284-96B`: 48 x 12 x 84 in (`1.22 x 0.30 x 2.13 m`), 96-bin high-density shelving matrix, 2000 lb, clearance `1.07 / 0.05 / 0.05 / 0.05 / 0.15 m`

### 4.9 Flammable Storage Cabinets (`STR-CAB-FLAM`, missing Group B)
- `VAR-FLAM-30G`: 43 x 18 x 44 in (`1.09 x 0.46 x 1.12 m`), 30-gal under-bench/low double-door, 1 shelf, 350 lb/shelf, clearance `1.15 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-FLAM-45G`: 43 x 18 x 65 in (`1.09 x 0.46 x 1.65 m`), 45-gal standard double-door, 2 shelves, 350 lb/shelf, clearance `1.15 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-FLAM-60G`: 34 x 34 x 65 in (`0.86 x 0.86 x 1.65 m`), 60-gal deep double-door, 2 shelves, 350 lb/shelf, clearance `1.15 / 0.05 / 0.05 / 0.05 / 0.15 m`
- `VAR-FLAM-90G`: 43 x 34 x 65 in (`1.09 x 0.86 x 1.65 m`), 90-gal wide deep double-door, 2 shelves, 350 lb/shelf, clearance `1.22 / 0.05 / 0.05 / 0.05 / 0.15 m`

### 4.10 Drums and Overpacks (`STR-DRUM-55` and `STR-SPILL-KIT`)
- `VAR-DRUM-15G`: 14.5 x 14.5 x 26.5 in (`0.37 x 0.37 x 0.67 m`), 15-gal poly drum, 200 lb, clearance `0.45 / 0.10 / 0.10 / 0.10 / 0.40 m`
- `VAR-DRUM-30G`: 19.0 x 19.0 x 29.0 in (`0.48 x 0.48 x 0.74 m`), 30-gal tight-head drum, 400 lb, clearance `0.60 / 0.15 / 0.15 / 0.15 / 0.45 m`
- `VAR-DRUM-55G`: 23.0 x 23.0 x 35.0 in (`0.58 x 0.58 x 0.89 m`), 55-gal standard steel/poly drum, 800 lb, clearance `0.75 / 0.15 / 0.15 / 0.15 / 0.45 m`
- `VAR-OVERPACK-95G`: 31.5 x 31.5 x 41.5 in (`0.80 x 0.80 x 1.05 m`), 95-gal yellow salvage/overpack drum, 1000 lb, clearance `0.91 / 0.15 / 0.15 / 0.15 / 0.45 m`

### Sample JSON Record (`STR-SHELF` with `sizing_variants`)

```json
{
  "family_id": "STR-SHELF",
  "group": "Racking & Storage",
  "label": "Industrial Shelving Unit",
  "status": "tracked_oh06",
  "containment_class": "slot",
  "dimensions_m": { "w": 1.22, "d": 0.61, "h": 1.83 },
  "clearance_m": { "front": 0.91, "rear": 0.05, "left": 0.05, "right": 0.05, "overhead": 0.30 },
  "parameters": {
    "W": { "unit": "in", "enum": [36, 48, 60, 72], "default": 48 },
    "D": { "unit": "in", "enum": [18, 24], "default": 24 },
    "H": { "unit": "in", "enum": [72, 84], "default": 72 },
    "tiers": { "unit": "count", "min": 4, "max": 7, "step": 1, "default": 5 },
    "load_rating_lb": { "unit": "lb", "min": 400, "max": 1500, "step": 50, "default": 650 }
  },
  "sizing_variants": [
    {
      "variant_id": "VAR-SHELF-361872-5T",
      "label": "36x18x72 in, 5-tier standard",
      "dims_in": { "w": 36, "d": 18, "h": 72 },
      "dims_m": { "w": 0.91, "d": 0.46, "h": 1.83 },
      "clearance_m": { "front": 0.91, "rear": 0.05, "left": 0.05, "right": 0.05, "overhead": 0.30 },
      "load_rating_lb": 500,
      "config": { "tiers": 5, "duty": "standard" }
    },
    {
      "variant_id": "VAR-SHELF-722484-HD",
      "label": "72x24x84 in, 5-tier heavy-duty",
      "dims_in": { "w": 72, "d": 24, "h": 84 },
      "dims_m": { "w": 1.83, "d": 0.61, "h": 2.13 },
      "clearance_m": { "front": 1.22, "rear": 0.10, "left": 0.05, "right": 0.05, "overhead": 0.45 },
      "load_rating_lb": 1500,
      "config": { "tiers": 5, "duty": "heavy_duty" }
    }
  ],
  "finish_variants": [
    {
      "finish_id": "FIN-GREY-MATTE",
      "label": "Industrial Grey Matte Powder Coat",
      "category": "functional_safety",
      "material": "matte_powder_coat",
      "standard_ref": "Shop default shelving finish",
      "color_tokens": {
        "primary": "#6B7280",
        "secondary": "#4B5563",
        "accent": "#9CA3AF",
        "dusk_primary": "#8B95A5",
        "stroke": "#1F2937"
      }
    },
    {
      "finish_id": "FIN-GALV-STEEL",
      "label": "Galvanized Steel",
      "category": "shop_finish",
      "material": "galvanized_steel",
      "color_tokens": {
        "primary": "#94A3B8",
        "secondary": "#64748B",
        "accent": "#CBD5E1",
        "dusk_primary": "#A8B5C7",
        "stroke": "#334155"
      }
    }
  ],
  "personas": ["P1", "P2", "P3", "P7"],
  "basis_tag": "proxy",
  "snap_class": "floor_grid",
  "overlay_default": "fullness"
}
```

## 5. Color and Finish Variants (`finish_variants` and `color_tokens`)

Color and finish presets bind strictly as material tokens on the **same single reusable mesh family** (zero duplicated geometry per color). Every preset supplies paired light-theme (`primary`, `secondary`, `accent`, `stroke`) and dusk/dark-theme (`dusk_primary`) hex tokens tuned for crisp figure-ground contrast on 2D floor plans and LOD 0-1 3D views.

### 5.1 Functional and Safety-Coded Color Tokens (OSHA/ANSI and Military Shop Conventions)

- `FIN-SAFETY-YELLOW` (Safety Yellow, `functional_safety`, `matte_powder_coat`)
  - Assigned defaults: `STR-CAB-FLAM`, `STR-SPILL-PALLET`, `STR-SPILL-KIT`
  - Reference: OSHA/ANSI Z535 flammable and spill-response visibility coding
  - Tokens: `primary: #D9A404`, `secondary: #9A7200`, `accent: #1F2937` (hazard lettering), `dusk_primary: #F2C12E`, `stroke: #4A3700`

- `FIN-SAFETY-RED` (Safety Red, `functional_safety`, `gloss_enamel_coat`)
  - Assigned defaults: `STR-SAFE-FE`, `STR-TOOL-CAB` (standard shop roller chest), optional accent on `STR-JACK-FLOOR` / `STR-JACK-STAND`
  - Reference: OSHA/NFPA fire-protection red and standard mechanic tool-chest convention
  - Tokens: `primary: #B91C1C`, `secondary: #7F1D1D`, `accent: #E5E7EB`, `dusk_primary: #E04F4F`, `stroke: #450A0A`

- `FIN-SAFETY-ORANGE` (Safety Orange, `functional_safety`, `matte_powder_coat`)
  - Assigned defaults: `STR-CTX-GANTRY` (overhead load-path warning frame), optional beam accent on `STR-RACK-PALLET`
  - Reference: ANSI Z535 caution/machinery hazard coding
  - Tokens: `primary: #C2410C`, `secondary: #9A3412`, `accent: #FED7AA`, `dusk_primary: #EA6C2F`, `stroke: #431407`

- `FIN-CARC-GREEN` (CARC Green / Olive Drab 383, `functional_safety`, `matte_carc_coat`)
  - Assigned defaults: `STR-CONT-ISO`, `STR-CRATE`, `STR-DRUM-55`, `STR-FUEL-CAN`, `STR-KIT-CASE`
  - Reference: MIL-DTL-53039 / tactical expeditionary field equipment finish
  - Tokens: `primary: #4B5842`, `secondary: #343E2E`, `accent: #8A9679`, `dusk_primary: #6E7F61`, `stroke: #1E241A`

- `FIN-COYOTE-TAN` (Coyote Tan / Desert Sand, `functional_safety`, `rotomolded_hdpe`)
  - Assigned defaults: optional tactical preset for `STR-KIT-CASE`, `STR-CONT-ISO`, `STR-FUEL-CAN`
  - Reference: Expeditionary field-case and desert-staging convention
  - Tokens: `primary: #9C8360`, `secondary: #735F43`, `accent: #C7B393`, `dusk_primary: #B89F7A`, `stroke: #3F3322`

- `FIN-SHOP-BLUE` (Industrial Blue, `functional_safety`, `matte_powder_coat`)
  - Assigned defaults: `STR-BIN-RACK`, `STR-AIR-COMP`, `STR-DESK-OPS` (accent), `STR-RACK-PALLET` (optional upright finish)
  - Reference: Standard shop air/utility and small-parts picking station coding
  - Tokens: `primary: #1D4ED8`, `secondary: #1E3A8A`, `accent: #93C5FD`, `dusk_primary: #4B7EF2`, `stroke: #0F172A`

- `FIN-GREY-MATTE` (Industrial Grey / Charcoal, `functional_safety`, `matte_powder_coat`)
  - Assigned defaults: `STR-SHELF`, `STR-LOCKER`, `STR-RACK-PALLET`, `STR-RACK-TIRE`, `STR-CAB-FILE`, `STR-WORK-BENCH` (frame)
  - Reference: Neutral general-storage structural finish minimizing visual noise behind safety-coded gear
  - Tokens: `primary: #6B7280`, `secondary: #4B5563`, `accent: #9CA3AF`, `dusk_primary: #8B95A5`, `stroke: #1F2937`

- `FIN-CHARCOAL-SLATE` (Charcoal Slate, `functional_safety`, `matte_powder_coat`)
  - Assigned defaults: heavy-duty variant for `STR-TOOL-CAB`, `STR-DESK-OPS`, `STR-CAB-FILE`, `STR-BATT-RACK`, `STR-CYL-CAGE`
  - Reference: High-contrast workshop frame and dark bench trim
  - Tokens: `primary: #374151`, `secondary: #1F2937`, `accent: #9CA3AF`, `dusk_primary: #64748B`, `stroke: #111827`

- `FIN-BOARD-WHITE` (White / Slate Frame, `functional_safety`, `porcelain_enamel`)
  - Assigned defaults: `STR-BOARD-MMP`
  - Reference: High-legibility dry-erase / magnetic MMP status board surface
  - Tokens: `primary: #F1F5F9`, `secondary: #CBD5E1`, `accent: #334155`, `dusk_primary: #E2E8F0`, `stroke: #475569`

### 5.2 User-Selectable Shop Finish Variants (`shop_finish`)

Any family may swap to a realistic shop surface finish without altering its mesh topology or clearance envelope:

- `FIN-GALV-STEEL` (Galvanized Steel, `galvanized_steel`): spangled zinc corrosion-resistant finish for exterior/yard racks, shelving, cages, and outdoor lockers.
  - Tokens: `primary: #94A3B8`, `secondary: #64748B`, `accent: #CBD5E1`, `dusk_primary: #A8B5C7`, `stroke: #334155`
- `FIN-BRUSHED-SS` (Brushed Stainless Steel, `brushed_stainless`): cleanroom, battery-bay, and chemical-adjacent benchtops or cabinets.
  - Tokens: `primary: #B0B7C0`, `secondary: #7E8792`, `accent: #DCE2E8`, `dusk_primary: #C4CBD4`, `stroke: #374151`
- `FIN-ANODIZED-BLK` (Black Anodized Aluminum, `anodized_aluminum`): lightweight rail frames, instrument cases, and reel housings.
  - Tokens: `primary: #27272A`, `secondary: #18181B`, `accent: #71717A`, `dusk_primary: #52525B`, `stroke: #09090B`
- `FIN-ANODIZED-CLR` (Clear Anodized Aluminum, `anodized_aluminum`): extruded framing, staging tables, and portable racks.
  - Tokens: `primary: #A1A1AA`, `secondary: #71717A`, `accent: #E4E4E7`, `dusk_primary: #BDBDC7`, `stroke: #27272A`
- `FIN-WOOD-DUNNAGE` (Unpainted Wood Dunnage / Pine Crate, `unpainted_wood`): standard 4-way pallets, shipping crates, and butcher-block bench tops.
  - Tokens: `primary: #B08968`, `secondary: #7F5539`, `accent: #DDB892`, `dusk_primary: #C69F7E`, `stroke: #4E3422`
- `FIN-HDPE-BLACK` (Textured Black Polymer / HDPE, `rotomolded_hdpe`): molded Pelican-class cases, plastic pallets, and spill-ramp gratings.
  - Tokens: `primary: #2E3440`, `secondary: #1C2128`, `accent: #5E6776`, `dusk_primary: #4C566A`, `stroke: #111318`

### 5.3 Material Assignment Summary Rule
- Safety-coded defaults lock automatically when placing regulated families (`STR-CAB-FLAM`, `STR-SPILL-PALLET`, `STR-SPILL-KIT`, `STR-SAFE-FE`) unless explicitly overridden by an authorized custodian role.
- Shop finishes (`FIN-GALV-STEEL`, `FIN-BRUSHED-SS`, `FIN-ANODIZED-*`, `FIN-WOOD-DUNNAGE`, `FIN-HDPE-BLACK`) apply as user-selectable swatches in the `OH-06` inspector panel and persist cleanly on `StampBlueprintV1` payloads without inflating mesh bundle size.

## 6. Complete 35-Entry Reconciliation Summary (13 Tracked + 3 Context-Only + 19 Missing)

### Already Tracked in `OVERHAUL-PLAN` (`OH-06` / `C7` / `MA-08`): 13 Entries
- `STR-SHELF` (Shelf unit with numbered positions; `slot`; 5 sizing variants; P1, P7)
- `STR-TOOL-CAB` (Tool cabinet / roller chest; `slot`; 5 sizing variants + optional top chest; P1, P2)
- `STR-SHADOW-BRD` (Shadow board / tool board; `slot`; etched control numbers; P1, P2)
- `STR-KIT-CASE` (Kit case / hard case / pack; `slot`; 3 Pelican-class sizing variants; P1, P9)
- `STR-CONT-ISO` (Shipping container, ISO 20 ft / QUADCON; `bulk`; LOC-003, LOC-013; P2, P4)
- `STR-CRATE` (Crate, wooden / PPE; `bulk`; 48x40x36 variant; P1, P7)
- `STR-LOCKER` (Custody locker; `slot`; 3 sizing variants; P1)
- `STR-DRUM-55` (Drum family, 15/30/55-gal; `liquid`; 3 drum sizing variants; P4)
- `STR-FUEL-CAN` (Fuel can / jerrican; `liquid`; P4, P1)
- `STR-WORK-BENCH` (Work table / bench; `surface`; 5 sizing variants; P1, P5)
- `STR-BOOKSHELF` (Bookshelf / publications shelf; `document`; versioned TMs/pubs; P6)
- `STR-CHAIR` (Chair furniture bound; `none`; zero containment, zero search semantics)
- `STR-GARAGE-BAY` (Garage bay envelope; `bulk`; indoor bay bounds; P1, P10)

### Context-Only in `eaf_modeling_checklist.json`: 3 Entries
- `STR-CTX-GANTRY` (`BAY-02` Red/orange steel A-frame gantry crane with hanging chain hoist; `none`; overhead clearance envelope)
- `STR-CTX-STAGING` (`YARD-05` Outdoor staging stacks: matting bundles, pallets, rigging laydown; `bulk`; exterior yard laydown)
- `STR-CTX-RAMP-ELEC` (`BAY-05` Diamond-plate ramp, floor threshold, and wall conduit/electrical panels; `none`; 0.91 m NEC panel clearance)

### Missing Generic Families Defined in Section 3: 19 Entries
- Group A (4): `STR-RACK-PALLET` (4 variants), `STR-PALLET-DUNNAGE`, `STR-BIN-RACK` (3 variants), `STR-RACK-TIRE`
- Group B (4): `STR-SPILL-PALLET`, `STR-CAB-FLAM` (4 variants), `STR-HAZMAT-LOCKER`, `STR-SPILL-KIT` (95-gal overpack variant)
- Group C (4): `STR-CART-ROLLING` (3 variants), `STR-JACK-STAND`, `STR-JACK-FLOOR`, `STR-AIR-COMP`
- Group D (3): `STR-BATT-RACK`, `STR-REEL-CABLE`, `STR-CYL-CAGE`
- Group E (3): `STR-DESK-OPS`, `STR-CAB-FILE`, `STR-BOARD-MMP`
- Group F (1): `STR-SAFE-FE`

Total: `13 + 3 + 19 = 35` structure/prop families, with **40 named commercial `sizing_variants` presets** across the 10 core multi-size families (zero duplicate meshes per size).

## 7. Persona-to-Structure Matrix (P1 through P10)

Each persona maps to required structures, default single-purpose overlay layer, and serpentine count-walk ordering rule:

- **P1 (Toolroom / Bay Tech, Daily Issue & Turn-In)**
  - Core tracked: `STR-SHELF`, `STR-TOOL-CAB`, `STR-SHADOW-BRD`, `STR-KIT-CASE`, `STR-LOCKER`, `STR-WORK-BENCH`, `STR-GARAGE-BAY`
  - Required new (9): `STR-BIN-RACK`, `STR-RACK-PALLET`, `STR-RACK-TIRE`, `STR-CAB-FLAM`, `STR-CART-ROLLING`, `STR-JACK-STAND`, `STR-JACK-FLOOR`, `STR-AIR-COMP`, `STR-SAFE-FE`
  - Default overlay: `shortfall`
  - Count-walk rule: Bay perimeter clockwise, then shelves top-to-bottom left-to-right (serpentine), then drawers top-to-bottom

- **P2 (Inventory Counter / Inspector)**
  - Core tracked: `STR-SHELF`, `STR-TOOL-CAB`, `STR-SHADOW-BRD`, `STR-CONT-ISO`
  - Required new (4): `STR-RACK-PALLET`, `STR-PALLET-DUNNAGE`, `STR-BIN-RACK`, `STR-CART-ROLLING`
  - Default overlay: `count_state`
  - Count-walk rule: Serpentine by aisle -> bay -> tier -> position code

- **P3 (Parts Researcher / Supply Clerk)**
  - Core tracked: `STR-SHELF`, `STR-TOOL-CAB`, `STR-KIT-CASE`
  - Required new (2): `STR-BIN-RACK`, `STR-RACK-PALLET`
  - Default overlay: `locatedness`
  - Count-walk rule: N/A (lookup-driven jump to plate or rack position)

- **P4 (HAZMAT / POL / Heavy Spares Custodian)**
  - Core tracked: `STR-CONT-ISO`, `STR-DRUM-55`, `STR-FUEL-CAN`
  - Required new (8): `STR-SPILL-PALLET`, `STR-CAB-FLAM`, `STR-HAZMAT-LOCKER`, `STR-SPILL-KIT`, `STR-RACK-TIRE`, `STR-BATT-RACK`, `STR-CYL-CAGE`, `STR-SAFE-FE`
  - Default overlay: `last_verified`
  - Count-walk rule: Exterior yard perimeter -> HAZMAT locker -> interior flammable cabinets -> spill kits

- **P5 (Operations Chief / Production Control / MMP Lead)**
  - Core tracked: `STR-WORK-BENCH`, `STR-BOOKSHELF`
  - Required new (4): `STR-DESK-OPS`, `STR-CAB-FILE`, `STR-BOARD-MMP`, `STR-CART-ROLLING`
  - Default overlay: `count_state`
  - Count-walk rule: Board-first standup -> desk logs -> active staging benches

- **P6 (Publications / Tech Library / Records Clerk)**
  - Core tracked: `STR-BOOKSHELF`
  - Required new (3): `STR-DESK-OPS`, `STR-CAB-FILE`, `STR-BOARD-MMP`
  - Default overlay: `last_verified`
  - Count-walk rule: Shelf bay left-to-right -> filing drawer top-to-bottom

- **P7 (Warehouse / Bulk Staging Specialist)**
  - Core tracked: `STR-SHELF`, `STR-CRATE`, `STR-CONT-ISO`
  - Required new (4): `STR-RACK-PALLET`, `STR-PALLET-DUNNAGE`, `STR-BIN-RACK`, `STR-CTX-STAGING`
  - Default overlay: `fullness`
  - Count-walk rule: Forklift aisle serpentine, ground tier first then upper tiers

- **P8 (Safety / Environmental / QA Inspector)**
  - Core tracked: `STR-DRUM-55`, `STR-CONT-ISO`, `STR-BOOKSHELF`
  - Required new (7): `STR-SPILL-PALLET`, `STR-CAB-FLAM`, `STR-HAZMAT-LOCKER`, `STR-SPILL-KIT`, `STR-CYL-CAGE`, `STR-CAB-FILE`, `STR-SAFE-FE`
  - Default overlay: `last_verified`
  - Count-walk rule: Life-safety egress path -> fire extinguisher stations -> HAZMAT containment -> record safe

- **P9 (Field Deployment / Pack-Out Tech)**
  - Core tracked: `STR-KIT-CASE`, `STR-CONT-ISO`
  - Required new (2): `STR-CART-ROLLING`, `STR-PALLET-DUNNAGE`
  - Default overlay: `shortfall`
  - Count-walk rule: Kit staging line left-to-right -> open case pockets top-left to bottom-right

- **P10 (Motor-T / Bay Supervisor / Maintenance Lead)**
  - Core tracked: `STR-GARAGE-BAY`, `STR-TOOL-CAB`, `STR-WORK-BENCH`
  - Required new (8): `STR-RACK-TIRE`, `STR-HAZMAT-LOCKER`, `STR-SPILL-KIT`, `STR-JACK-STAND`, `STR-JACK-FLOOR`, `STR-AIR-COMP`, `STR-BATT-RACK`, `STR-REEL-CABLE`
  - Default overlay: `locatedness`
  - Count-walk rule: Bay-by-bay perimeter (lift/jack zone -> air/reel wall -> battery rack -> tire rack -> gantry clearance check)
