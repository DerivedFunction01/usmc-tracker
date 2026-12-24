/** Served SE checklist templates (OH-08, MA-12): the SE preservation
 * checklists for DCP-F83, VIPIR-L204, and NAN-4, imported as served
 * work-package content in the generator's own data form (sections,
 * typed steps, hold points gated by qualification, warning and
 * caution keys, the inventory appendix). Generated from the
 * se-checklist-generator's data of record; regenerate, never
 * hand-edit. Content hashes are sha256 over the canonical content
 * form checklistSchema.ts produces. */
import type { ChecklistTemplate } from "./checklistSchema";

export const CHECKLIST_TEMPLATES: readonly ChecklistTemplate[] = [
  {
    "template_id": "TPL-DCP-F83",
    "title": "DYNAMIC CONE PENETROMETER (DCP), F83 PACKAGE",
    "asset_title": "DYNAMIC CONE PENETROMETER (DCP), F83 PACKAGE",
    "version": "2026-12-11",
    "performer_role": "E4-6",
    "sections": [
      {
        "key": "before_starting",
        "title": "Before Starting"
      },
      {
        "key": "inspection",
        "title": "Inspection"
      },
      {
        "key": "cleaning",
        "title": "Cleaning"
      },
      {
        "key": "preservation",
        "title": "Preservation"
      },
      {
        "key": "packing",
        "title": "Packing"
      },
      {
        "key": "inventory",
        "title": "Inventory Appendix"
      }
    ],
    "steps": [
      {
        "step_uid": "TPL-DCP-F83-S001",
        "section_key": "before_starting",
        "kind": "check",
        "role": "E4-6",
        "text": "Storage location verified dry and indoors",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.11"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S002",
        "section_key": "before_starting",
        "kind": "check",
        "role": "E4-6",
        "text": "PPE donned: chemical-resistant gloves and eye protection",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S003",
        "section_key": "before_starting",
        "kind": "choice",
        "role": "E4-6",
        "text": "Handle type for this unit",
        "warning_keys": [],
        "refs": [],
        "choices": [
          "Removable",
          "Fixed"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S004",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Drive rod straight: roll test passed",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S005",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Upper rod straight; hammer free-falls without binding",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S006",
        "section_key": "inspection",
        "kind": "choice",
        "role": "E4-6",
        "text": "Hammer weight configuration set",
        "warning_keys": [],
        "refs": [],
        "choices": [
          "17.6 lb",
          "10.1 lb"
        ],
        "multi": true
      },
      {
        "step_uid": "TPL-DCP-F83-S007",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Hardened point: discernible 3 mm flat at the tip, wear within the unit wear limit of 10% (2 mm) at the widest section; no gouges",
        "warning_keys": [],
        "refs": [
          "ref:kessler-2.2",
          "ref:kessler-3.1.2"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S008",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Cone adapters: flats, threads, and bore undamaged",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S009",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Welds: no cracks",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S010",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Threads, anvil, pin/clip, handle: no cracks, mushrooming, excess wear, or loose set screw",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S011",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Vertical scale: graduations legible; foot and upper attachment straight",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S012",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Weight and dimensions unmodified",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S013",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Corrosion-prone areas checked",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-4.5"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S014",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Disassemble per handle type (removable / fixed)",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S015",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Soil removed from rods, point, adapters, anvil, threads, and vertical scale",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S016",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Old marking tape removed from drive rod; residue wiped clean with a soft cloth (no solvent)",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S017",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Drive rod, upper rod, and hardened point wiped clean with a soft cloth; cone adapter O-ring clean and free of cuts or nicks",
        "warning_keys": [],
        "refs": [
          "ref:kessler-9",
          "ref:kessler-3.1.3"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S018",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Fully dry: threads, anvil, adapter, and Pelican case foam",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-3.6"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S019",
        "section_key": "cleaning",
        "kind": "choice",
        "role": "E4-6",
        "text": "Corrosion graded",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-4.4"
        ],
        "choices": [
          "None",
          "Light",
          "Moderate",
          "Severe"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S020",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Rods: clean, light oil film of {mat:mil-prf-32033} (or kit oil No. 10035 if authorized)",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.16.3",
          "ref:17-1-125-11.17.3.2"
        ]
      },
      {
        "step_uid": "TPL-DCP-F83-S021",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Threads, quick-connect pin, anvil: light oil film",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S022",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Exposed bare metal: thin, continuous CPC film with no breaks",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S023",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Hammer free-fall rechecked after lubrication",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S024",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Disposable cones: dry, in original pack; NO oil, NO CPC",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S025",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "{part:dcp-marker} tightly capped",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S026",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Threadlocker (if used): Loctite 271 only where DCP O&M specifies; NEVER on quick-connect, adapter, point, or drive-rod joints (allow 24 hr full cure)",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S027",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "Each item seated in its custom foam cutout in Pelican 1720 case; no forcing, no bent rods",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S028",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "Hammer secured against sliding",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S029",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "Hardened point positioned clear of foam, vertical scale, and adapters",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S030",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "Case inspection: latches function, O-ring gasket seated, purge valve works, foam completely dry",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-DCP-F83-S031",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "Case closed and latched",
        "warning_keys": [],
        "refs": []
      }
    ],
    "hold_gates": [
      {
        "gate_uid": "hp-inspection",
        "section_key": "inspection",
        "after_step_uid": "TPL-DCP-F83-S013",
        "gate_type": "hold",
        "title": "INSPECTION & WEAR VERIFICATION",
        "criteria": [
          "Roll test: rod straight, no visible bend",
          "Free-fall: hammer falls without binding",
          "Point wear within 10% (2 mm) limit at widest section; 3 mm flat discernible"
        ],
        "qualifications": [
          {
            "key": "qual:cdi",
            "title": "Collateral Duty Inspector (CDI)"
          },
          {
            "key": "qual:qar",
            "title": "Quality Assurance Representative (QAR)"
          }
        ]
      },
      {
        "gate_uid": "hp-lubrication",
        "section_key": "packing",
        "after_step_uid": "TPL-DCP-F83-S026",
        "gate_type": "hold",
        "title": "PRESERVATION LUBRICATION & THREADLOCKER AUDIT",
        "criteria": [
          "Hammer free-fall re-verified without binding",
          "Loctite 271 at specified joints only",
          "No preservative on scale graduations"
        ],
        "qualifications": [
          {
            "key": "qual:cdi",
            "title": "Collateral Duty Inspector (CDI)"
          },
          {
            "key": "qual:qar",
            "title": "Quality Assurance Representative (QAR)"
          }
        ]
      }
    ],
    "warnings": [],
    "appendix": [
      {
        "row_uid": "TPL-DCP-F83-APP-01",
        "name": "Dual-Mass Hammer, 17.6-pound",
        "part_no": "K200",
        "qty_req": 1,
        "bound_ref": "part:dcp-hammer"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-02",
        "name": "Handle",
        "part_no": "K102",
        "qty_req": 2,
        "bound_ref": "part:dcp-handle"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-03",
        "name": "Upper Rod",
        "part_no": "K-103",
        "qty_req": 2,
        "bound_ref": "part:dcp-upper-rod"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-04",
        "name": "Drive Rod",
        "part_no": "K133775",
        "qty_req": 2,
        "bound_ref": "part:dcp-drive-rod"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-05",
        "name": "Ball Ended Hex Key 4-inch",
        "part_no": "4218.420",
        "qty_req": 1,
        "bound_ref": "part:dcp-hex-key"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-06",
        "name": "Wrench, 9/16-inch Open End, Black",
        "part_no": "4218.445",
        "qty_req": 2,
        "bound_ref": "part:dcp-wrench"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-07",
        "name": "3-IN-ONE Oil",
        "part_no": "4218.430",
        "qty_req": 1,
        "bound_ref": "part:dcp-oil"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-08",
        "name": "Permanent Marker",
        "part_no": "K555",
        "qty_req": 1,
        "bound_ref": "part:dcp-marker"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-09",
        "name": "Quick-Connect Pin with Clip",
        "part_no": "K450",
        "qty_req": 4,
        "bound_ref": "part:dcp-qc-pin"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-10",
        "name": "Drive Rod - Marking Tape",
        "part_no": "K560",
        "qty_req": 1,
        "bound_ref": "part:dcp-marking-tape"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-11",
        "name": "Vertical Scale, 40-inch",
        "part_no": "K500",
        "qty_req": 1,
        "bound_ref": "part:dcp-scale"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-12",
        "name": "Vertical Scale Foot",
        "part_no": "K510",
        "qty_req": 2,
        "bound_ref": "part:dcp-scale-foot"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-13",
        "name": "Vertical Scale Upper Attachment",
        "part_no": "K530",
        "qty_req": 2,
        "bound_ref": "part:dcp-scale-attachment"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-14",
        "name": "Hardened Point with Flats",
        "part_no": "K700",
        "qty_req": 2,
        "bound_ref": "part:dcp-point"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-15",
        "name": "Cone Adapters with Flats",
        "part_no": "K800",
        "qty_req": 3,
        "bound_ref": "part:dcp-cone-adapters"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-16",
        "name": "Thread-Locking Compound",
        "part_no": "",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-DCP-F83-APP-17",
        "name": "Disposable Cones (Pack of 25)",
        "part_no": "4218.900",
        "qty_req": 1,
        "bound_ref": "part:dcp-disposable-cones"
      },
      {
        "row_uid": "TPL-DCP-F83-APP-18",
        "name": "Manufacturer's User's Manual and CD",
        "part_no": "K010",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-DCP-F83-APP-19",
        "name": "NAVAIR Operation and Maintenance for the DCP",
        "part_no": "",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-DCP-F83-APP-20",
        "name": "Pelican 1720 Case with Custom Foam",
        "part_no": "P-1720",
        "qty_req": 1,
        "bound_ref": "part:dcp-case"
      }
    ],
    "content_hash": "a671af6d1c6d94eb557990625d8eb25c49b48f14d313e7f51143eb8a88b91de2"
  },
  {
    "template_id": "TPL-VIPIR-L204",
    "title": "L-204 VIPIR PACKAGE ASSEMBLY",
    "asset_title": "L-204 VIPIR PACKAGE ASSEMBLY",
    "version": "2026-12-11",
    "performer_role": "E4-6",
    "sections": [
      {
        "key": "before_starting",
        "title": "Before Starting"
      },
      {
        "key": "inspection",
        "title": "Inspection"
      },
      {
        "key": "cleaning",
        "title": "Cleaning"
      },
      {
        "key": "corrosion",
        "title": "Corrosion"
      },
      {
        "key": "preservation",
        "title": "Preservation"
      },
      {
        "key": "packing",
        "title": "Packing"
      },
      {
        "key": "inventory",
        "title": "Inventory Appendix"
      }
    ],
    "steps": [
      {
        "step_uid": "TPL-VIPIR-L204-S001",
        "section_key": "before_starting",
        "kind": "check",
        "role": "E4-6",
        "text": "Storage location verified dry, climate-controlled, and indoors",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.11"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S002",
        "section_key": "before_starting",
        "kind": "check",
        "role": "E4-6",
        "text": "PPE donned: chemical-resistant gloves, eye protection, and ESD wrist strap / grounded mat for RF electronics",
        "warning_keys": [
          "warn:esd-caution"
        ],
        "refs": [
          "ref:17-1-125-11.17.4"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S003",
        "section_key": "before_starting",
        "kind": "check",
        "role": "E4-6",
        "text": "Battery inventory & removal staged: separate lithium (DL 123) and alkaline (MN1500) cells into insulated/non-conductive packaging prior to cleaning",
        "warning_keys": [
          "warn:vipir-flammable-battery"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-VIPIR-L204-S004",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "VIPIR Lights (69200), Receivers (68002), & Transmitters (67003): housings, lenses, O-rings, mode rings, and battery caps free of cracks, crazing, or moisture intrusion",
        "warning_keys": [
          "warn:esd-caution"
        ],
        "refs": [
          "ref:17-1-125-11.17.4.1",
          "ref:17-1-125-11.17.10"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S005",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "RF Antennas (68006) & Mounting Bases (99001): threads, RF contacts, and base clips undamaged; no bent/kinked antenna elements",
        "warning_keys": [
          "warn:esd-caution"
        ],
        "refs": [
          "ref:17-1-125-11.17.4.2"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S006",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Batteries (DL 123 & MN1500): inspect for swelling, denting, terminal corrosion, electrolyte leakage, or expired shelf-life dates",
        "warning_keys": [
          "warn:vipir-flammable-battery"
        ],
        "refs": [
          "ref:17-1-125-11.17.2"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S007",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "ILBE Pack (628022-2) & Pouches 1-6 (628022-3 through -8): inspect 725D Cordura nylon, MOLLE/PALS webbing, zippers, buckles, and stitching for tears, UV fading, or mildew",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.17.10"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S008",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "{part:vipir-cable-ties-8in} and {part:vipir-cable-ties-14in}: nylon flexible, not brittle or cracked",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.17.10"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S009",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Hand Tools & Hardware (DW5402 bits, P16 hammers, 64-102/66-166 screwdrivers, B107.11 pliers, B107.18 twister, P26 rock drill, T-103 spikes, ND3-134 anchors, MS20995C41 wire): inspect cutting edges, tips, SDS chucks, and pivot joints for wear, chips, or rust",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-4.3"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S010",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Corrosion-prone areas checked",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-4.5"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S011",
        "section_key": "inspection",
        "kind": "choice",
        "role": "E4-6",
        "text": "Corrosion graded",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-4.4"
        ],
        "choices": [
          "None",
          "Light",
          "Moderate",
          "Severe"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S012",
        "section_key": "inspection",
        "kind": "check",
        "role": "E4-6",
        "text": "Carried items (day marker panel, chem lights, sandbags, entrenching tool): inspected and counted with the kit.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-VIPIR-L204-S013",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Batteries removed from all VIPIR lights, receivers, and transmitters before cleaning",
        "warning_keys": [
          "warn:vipir-flammable-battery"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-VIPIR-L204-S014",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "RF electronics, lenses & battery contacts: wipe gently with lint-free cotton cloth dampened with {mat:tt-i-735} (Grade A) or {mat:mil-prf-29608}; keep solvents off polymer optics unless OEM-approved",
        "warning_keys": [
          "warn:esd-caution",
          "warn:vipir-flammable-battery"
        ],
        "refs": [
          "ref:17-1-125-11.17.4.2"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S015",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "ILBE Pack & Pouches 1-6: brush off loose dirt/sand; rinse salt/soil with fresh water and {mat:mil-prf-85570}; air-dry completely away from direct heat",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.17.10"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S016",
        "section_key": "cleaning",
        "kind": "check",
        "role": "E4-6",
        "text": "Hand tools, drill bits, spikes, & rock drill: clean soil/grease with {mat:mil-prf-85570} or {mat:mil-prf-680} Type II/III; dry thoroughly",
        "warning_keys": [
          "warn:vipir-flammable-battery"
        ],
        "refs": [
          "ref:17-1-125-3.5",
          "ref:17-1-125-3.6"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S017",
        "section_key": "corrosion",
        "kind": "check",
        "role": "E4-6",
        "text": "Any battery electrolyte residue neutralized and cleaned; contaminated items isolated",
        "warning_keys": [
          "warn:vipir-flammable-battery"
        ],
        "refs": [
          "ref:17-1-125-11.17.2"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S018",
        "section_key": "corrosion",
        "kind": "check",
        "role": "E4-6",
        "text": "Minor corrosion on steel hand tools, spikes, or rock drill chuck removed using approved non-powered method; keep abrasives off optical lenses and RF pins",
        "warning_keys": [
          "warn:esd-caution"
        ],
        "refs": [
          "ref:17-1-125-6.5"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S019",
        "section_key": "corrosion",
        "kind": "check",
        "role": "E4-6",
        "text": "Bare metal treated and touch-up coatings (if needed on painted tool handles/frames only) fully cured prior to CPC application",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-6.7",
          "ref:17-1-125-10.3-10.5"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S020",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Battery Removal & Storage (Mandatory): Remove all DL 123 (3V lithium) and MN1500 (1.5V alkaline) cells from devices. Inspect terminals; place batteries in original factory trays or individual insulated/non-conductive sleeves (prevent terminal shorting). Store in cool, dry Pouch 4 / designated dry battery container away from heat sources (never store loose or mixed chemistries).",
        "warning_keys": [
          "warn:vipir-flammable-battery"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-VIPIR-L204-S021",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "RF Electronics & ESD Protection: Treat VIPIR lights, receivers, and transmitters as ESD-sensitive. Apply thin film of {mat:mil-prf-81309-iii-c2} to RF antenna threads/contacts (and {mat:mil-dtl-85054} to outer metal shells only if bare); stow electronics in their ESD-safe pouches.",
        "warning_keys": [
          "warn:esd-caution"
        ],
        "refs": [
          "ref:17-1-125-11.17.4"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S022",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Steel Hand Tools, Drill Bits & Hardware: Apply light film of {mat:mil-prf-32033} to plier/twister pivot joints, P26 rock drill SDS chuck, screwdriver shafts, and DW5402 drill bits; apply {mat:mil-prf-81309-ii} or {mat:mil-prf-16173-g4} to bare steel hammer heads and T-103 spikes; wipe excess. Keep MS20995C41 wire can sealed.",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.6.3",
          "ref:17-1-125-11.16.3"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S023",
        "section_key": "preservation",
        "kind": "check",
        "role": "E4-6",
        "text": "Nylon ILBE Pack & Pouches: Verify 100% dry; apply NO oils, CPCs, or solvents to Cordura nylon, cable ties, or ND3-134 anchors.",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.17.10"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S024",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "Pouches 1-6 (628022-3 through -8) loaded per L-204 configuration: Electronics (Pouches 1-2) cushioned; Batteries (Pouch 4) insulated; Steel tools/bits/spikes (Pouches 5-6) padded so sharp edges cannot puncture nylon",
        "warning_keys": [],
        "refs": [
          "ref:17-1-125-11.9"
        ]
      },
      {
        "step_uid": "TPL-VIPIR-L204-S025",
        "section_key": "packing",
        "kind": "check",
        "role": "E4-6",
        "text": "ILBE Pack (628022-2) packed without overloading MOLLE/PALS stitching points; store flat (hip-belt reversed) or hung by top carry handle per ILBE care standards",
        "warning_keys": [],
        "refs": []
      }
    ],
    "hold_gates": [
      {
        "gate_uid": "hp-battery-isolation",
        "section_key": "preservation",
        "after_step_uid": "TPL-VIPIR-L204-S020",
        "gate_type": "hold",
        "title": "BATTERY ISOLATION",
        "criteria": [
          "DL 123 lithium cells removed and counted",
          "MN1500 alkaline cells removed and counted",
          "Cells insulated and isolated in Pouch 4",
          "No cells remain in any light, receiver, or transmitter"
        ],
        "qualifications": [
          {
            "key": "qual:cdi",
            "title": "Collateral Duty Inspector (CDI)"
          },
          {
            "key": "qual:qar",
            "title": "Quality Assurance Representative (QAR)"
          }
        ]
      }
    ],
    "warnings": [
      {
        "key": "warn:esd-caution",
        "kind": "caution",
        "title": "CAUTION: ESD-Sensitive Electronics & Chemical Compatibility",
        "body": "Treat all VIPIR lights, receivers, and transmitters as ESD-sensitive; always use ESD-safe handling procedures. Phosphoric acid rust remover (MIL-C-10578) is strictly prohibited on electronics, plastics, nylon webbing, high-strength steel (>Rockwell C40 / 180,000 psi), and deep recesses or crevices."
      },
      {
        "key": "warn:vipir-flammable-battery",
        "kind": "warning",
        "title": "WARNING: Flammable Solvents & Battery Safety",
        "body": "Grade A Isopropyl Alcohol (TT-I-735) is flammable. Do not use synthetic wiping cloths, as static discharge could ignite vapors. DL 123 3V lithium and MN1500 1.5V alkaline batteries present severe short-circuit, leakage, and thermal runaway hazards; never mix chemistries, store loose, or short battery terminals."
      }
    ],
    "appendix": [
      {
        "row_uid": "TPL-VIPIR-L204-APP-01",
        "name": "ILBE Pack",
        "part_no": "628022-2",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-02",
        "name": "POUCH 1",
        "part_no": "628022-3",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-03",
        "name": "VIPIR Lights",
        "part_no": "69200",
        "qty_req": 20,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-04",
        "name": "POUCH 2",
        "part_no": "628022-4",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-05",
        "name": "Remote Control Receiver (Includes 10 spares)",
        "part_no": "68002",
        "qty_req": 30,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-06",
        "name": "Remote Control Transmitter",
        "part_no": "67003",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-07",
        "name": "Antennas (Includes 8 spares)",
        "part_no": "68006",
        "qty_req": 40,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-08",
        "name": "POUCH 3",
        "part_no": "628022-5",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-09",
        "name": "Universal Mounting Bases (Includes 10 spares)",
        "part_no": "99001",
        "qty_req": 30,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-10",
        "name": "8-in. Cable Ties",
        "part_no": "L-8-18-0-C",
        "qty_req": 100,
        "bound_ref": "part:vipir-cable-ties-8in"
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-11",
        "name": "14-in. Cable Ties",
        "part_no": "MS3367-2-0",
        "qty_req": 100,
        "bound_ref": "part:vipir-cable-ties-14in"
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-12",
        "name": "POUCH 4",
        "part_no": "628022-6",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-13",
        "name": "Type 123 Batteries",
        "part_no": "DL 123",
        "qty_req": 60,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-14",
        "name": "Type AA Batteries",
        "part_no": "MN1500",
        "qty_req": 64,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-15",
        "name": "POUCH 5",
        "part_no": "628022-7",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-16",
        "name": "Safety Wire Rolls",
        "part_no": "MS20995C41",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-17",
        "name": "Spikes",
        "part_no": "T-103",
        "qty_req": 50,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-18",
        "name": "Concrete Anchors",
        "part_no": "ND3-134",
        "qty_req": 100,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-19",
        "name": "POUCH 6",
        "part_no": "628022-8",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-20",
        "name": "Masonry Drill Bits",
        "part_no": "DW5402",
        "qty_req": 25,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-21",
        "name": "Hammers",
        "part_no": "P16",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-22",
        "name": "Phillips Screwdrivers",
        "part_no": "64-102",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-23",
        "name": "Flat Screwdrivers",
        "part_no": "66-166",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-24",
        "name": "Diagonal Pliers",
        "part_no": "B107.11 TY I, CL 1, ST A",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-25",
        "name": "Safety Wire Twister",
        "part_no": "B107.18 TY I, CL 2, ST B",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-26",
        "name": "Hand-Held Rock Drill",
        "part_no": "P26",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-27",
        "name": "CARRIED WITH THE KIT",
        "part_no": "",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-28",
        "name": "Day Marker Panel (VS-17/GVX)",
        "part_no": "8345-00-174-6865",
        "qty_req": 6,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-29",
        "name": "Chem Lights, Red",
        "part_no": "6260-01-178-5559",
        "qty_req": 10,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-30",
        "name": "Chem Lights, Green",
        "part_no": "6260-01-074-4229",
        "qty_req": 10,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-31",
        "name": "Chem Lights, Yellow",
        "part_no": "6260-01-196-0136",
        "qty_req": 10,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-32",
        "name": "Sandbags",
        "part_no": "8105-00-142-9345",
        "qty_req": 50,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-VIPIR-L204-APP-33",
        "name": "Entrenching Tool, Tri-Fold (E-Tool)",
        "part_no": "5120-01-476-7556",
        "qty_req": 2,
        "bound_ref": null
      }
    ],
    "content_hash": "5c9acd4d496c90ee13ae1f6d59d5c0c445b5f92fc274fd517ba21983d8615d04"
  },
  {
    "template_id": "TPL-NAN-4",
    "title": "NAN-4 NITROGEN SERVICING UNIT (A/M26U-4B)",
    "asset_title": "NAN-4 NITROGEN SERVICING UNIT (A/M26U-4B)",
    "version": "2026-12-11",
    "performer_role": "Performer",
    "sections": [
      {
        "key": "before_starting",
        "title": "Before Starting"
      },
      {
        "key": "inspection",
        "title": "Inspection"
      },
      {
        "key": "cleaning",
        "title": "Cleaning"
      },
      {
        "key": "corrosion",
        "title": "Corrosion"
      },
      {
        "key": "preservation",
        "title": "Preservation"
      },
      {
        "key": "packing",
        "title": "Packing"
      },
      {
        "key": "tagging",
        "title": "Tagging"
      },
      {
        "key": "depreservation",
        "title": "Depreservation"
      },
      {
        "key": "inventory",
        "title": "Inventory Appendix"
      }
    ],
    "steps": [
      {
        "step_uid": "TPL-NAN-4-S001",
        "section_key": "before_starting",
        "kind": "check",
        "role": "Performer",
        "text": "Verify unit identity against its SE Custody and Maintenance History Record: designation A/M26U-4B and serial number on the data plate match the OPNAV 4790/51 on file. Record serial in the Appendix A header block.",
        "warning_keys": [],
        "refs": [
          "ref:namp-10.17"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S002",
        "section_key": "before_starting",
        "kind": "check",
        "role": "Performer",
        "text": "Verify the performer holds a current SE Operator's License for nitrogen servicing equipment, or is working under the direct supervision of a license holder who signs the sign-off block.",
        "warning_keys": [],
        "refs": [
          "ref:namp-10.16-fig"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S003",
        "section_key": "before_starting",
        "kind": "measurement",
        "role": "Performer",
        "text": "Record the as-found pressure of each installed cylinder. A cylinder reading zero is not topped off during preservation; it is tagged and routed per work center procedure.  Cylinder 1: [value] psi  Cylinder 2: [value] psi  Cylinder 3: [value] psi  Cylinder 4: [value] psi",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S004",
        "section_key": "before_starting",
        "kind": "note",
        "role": "Performer",
        "text": "Only dry nitrogen of the specified type and grade is used in this unit. Do not substitute shop air or any other gas at any step, including for blowing down lines. Grade: [value] (per the {mat:nitrogen-27401} grade table via NAVAIR 06-30-501).",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S005",
        "section_key": "inspection",
        "kind": "check",
        "role": "Performer",
        "text": "Inspect both pressure hoses full length: cuts, chafing, blistering, kink damage, end-fitting corrosion. A damaged hose is removed and tagged; preservation continues only with serviceable hoses or with the hose removed and its ports capped.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S006",
        "section_key": "inspection",
        "kind": "check",
        "role": "Performer",
        "text": "Inspect all fittings, adapters, and the servicing nozzle: thread damage, cracked hexes, missing or hardened seals where visible.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S007",
        "section_key": "inspection",
        "kind": "choice",
        "role": "Performer",
        "text": "Corrosion grade, cart chassis and cylinder saddles  Moderate or Severe routes the unit to the corrosion branch (CO-1/CO-2) before preservation continues.",
        "warning_keys": [],
        "refs": [],
        "choices": [
          "None",
          "Light",
          "Moderate",
          "Severe"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S008",
        "section_key": "inspection",
        "kind": "measurement",
        "role": "Performer",
        "text": "Cart tire pressure, both wheels (limit per asset manual / NAVAIR 17-1-129 SE tire and wheel practice). Record actual: [value]",
        "warning_keys": [],
        "refs": [
          "ref:navair-17-1-129"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S009",
        "section_key": "inspection",
        "kind": "check",
        "role": "Performer",
        "text": "Regulator and gauges: gauge faces legible, needles at rest at zero with the manifold vented, no cracked lenses, regulator adjusting handle free through its travel (manifold vented).",
        "warning_keys": [
          "warn:nan4-hydrostatic-currency"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S010",
        "section_key": "cleaning",
        "kind": "check",
        "role": "Performer",
        "text": "Wash or wipe down the cart, cylinder saddles, and cylinder exteriors; remove dirt, salt, and loose coating. Dry fully before proceeding.",
        "warning_keys": [
          "warn:flammable-solvents"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S011",
        "section_key": "cleaning",
        "kind": "check",
        "role": "Performer",
        "text": "Degrease every fitting, valve outlet, regulator port, and hose end. On completion, fittings must show no visible oil or grease film (Caution: Oxygen-Cleanliness / Oil Contamination).",
        "warning_keys": [
          "warn:nan4-oxygen-cleanliness",
          "warn:flammable-solvents"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S012",
        "section_key": "cleaning",
        "kind": "note",
        "role": "Performer",
        "text": "No petroleum lubricant, thread compound, or tape is applied to any nitrogen-system fitting during cleaning, preservation, or depreservation unless the asset manual specifies it. Clean and dry is the required state.",
        "warning_keys": [
          "warn:nan4-oxygen-cleanliness"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S013",
        "section_key": "corrosion",
        "kind": "choice",
        "role": "Performer",
        "text": "Treatment required from the IN-3 corrosion finding  The repaint branch is taken where coating failure exceeds the NAVAIR 17-1-125 paragraph 8.2 thresholds for touch-up.",
        "warning_keys": [],
        "refs": [],
        "choices": [
          "None",
          "Touch-up in place",
          "Refer for repaint"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S014",
        "section_key": "corrosion",
        "kind": "check",
        "role": "Performer",
        "text": "Where bare metal is exposed on fittings and hardware, apply water-displacing corrosion- preventive compound. Where CO-1 selected touch-up, apply hard-film compound to the prepared area and record the area treated in the write-in table.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S015",
        "section_key": "corrosion",
        "kind": "note",
        "role": "Performer",
        "text": "If touch-up was performed or a repaint referral was completed before preservation, verify the markings: unit designation stencil and high-pressure warning stencil on the cart frame present and legible; reflective tape and non-skid surfaces serviceable where fitted.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S016",
        "section_key": "preservation",
        "kind": "check",
        "role": "Performer",
        "text": "Through the servicing nozzle, vent the servicing hose and manifold to zero into a safe direction. Eye protection on. (Caution: Vent Before Disconnect.)",
        "warning_keys": [
          "warn:nan4-high-pressure",
          "warn:nan4-vent-before-disconnect"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S017",
        "section_key": "preservation",
        "kind": "measurement",
        "role": "Performer",
        "text": "Manifold residual pressure: record the delivery-gauge reading. Required value: zero. If the gauge does not read zero after venting, stop - the gauge or valve state is wrong; resolve before continuing and record the resolution in the write-in table.  Manifold residual pressure: [value]",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S018",
        "section_key": "preservation",
        "kind": "measurement",
        "role": "Performer",
        "text": "Cylinder storage state: with cylinder valves still open to the cylinder gauge only, record each cylinder's pressure as the preserved pressure. Cylinders are preserved at the pressure found, not discharged and not topped off, unless a cylinder reads below the minimum storage pressure (per asset manual). These values are quoted in Hold Point 3.  Cylinder 1 preserved pressure: [value] psi  Cylinder 2 preserved pressure: [value] psi  Cylinder 3 preserved pressure: [value] psi  Cylinder 4 preserved pressure: [value] psi",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S019",
        "section_key": "preservation",
        "kind": "check",
        "role": "Performer",
        "text": "Close all cylinder valves fully with the cylinder valve wrench. Install valve caps on every cylinder, including any cylinder position left empty. Empty positions: [value]",
        "warning_keys": [
          "warn:nan4-unsecured-cylinder"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S020",
        "section_key": "preservation",
        "kind": "check",
        "role": "Performer",
        "text": "Remove the regulator assembly. Cap the regulator inlet and outlet and the manifold regulator port immediately on removal. Handle with clean gloves (Caution: Oxygen-Cleanliness / Oil Contamination). Stow the regulator in the storage case (PR-8).",
        "warning_keys": [
          "warn:nan4-oxygen-cleanliness"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S021",
        "section_key": "preservation",
        "kind": "check",
        "role": "Performer",
        "text": "Install caps or plugs on every remaining open fitting: hose ends (both), servicing nozzle, adapter ports. Count caps/plugs installed and record the count - depreservation accounts for the same count (DP-2). A light film of water-displacing CPC on external threads before capping.  Caps/plugs installed, count: [value]",
        "warning_keys": [
          "warn:nan4-oxygen-cleanliness"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S022",
        "section_key": "preservation",
        "kind": "choice",
        "role": "Performer",
        "text": "Barrier type for this preservation  The choice keys the barrier material line in the materials list and the packing step PK-3.",
        "warning_keys": [],
        "refs": [],
        "choices": [
          "Barrier-paper enclosure",
          "Shrink wrap",
          "Equipment protection cover"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S023",
        "section_key": "preservation",
        "kind": "check",
        "role": "Performer",
        "text": "Place desiccant in the regulator/adapter storage case and close the case. Quantity: [value] (per asset manual). Record desiccant lot/expiry in the write-in table if the case is fitted with a humidity indicator; the indicator pass/fail threshold is per the asset manual.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S024",
        "section_key": "packing",
        "kind": "check",
        "role": "Performer",
        "text": "Secure every cylinder to the cart with its chain/strap set, tensioned so the cylinder cannot shift by hand. Verify each cylinder individually (Figure 1). (Warning: Unsecured Cylinder.)",
        "warning_keys": [
          "warn:nan4-unsecured-cylinder"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S025",
        "section_key": "packing",
        "kind": "check",
        "role": "Performer",
        "text": "Coil the servicing hose without kinks and stow it in its cart cradle; stow the adapter set and the cylinder valve wrench in the storage case with the regulator.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S026",
        "section_key": "packing",
        "kind": "check",
        "role": "Performer",
        "text": "Apply the barrier selected at PR-7 over the unit (or enclose per the barrier type's method) (Figure 1). Barrier must clear the placard position - the placard is affixed outside the barrier (PK-4).",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S027",
        "section_key": "packing",
        "kind": "check",
        "role": "Performer",
        "text": "Affix the Preservation Placard to the cart frame, outside the barrier, readable without opening the barrier (Figure 1). Verify every placard field against the Appendix A record before affixing.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S028",
        "section_key": "tagging",
        "kind": "check",
        "role": "Performer",
        "text": "Complete the tagging block and the OPNAV 4790/51 preservation entry before the unit leaves the work center. The unit is not in preservation, for record purposes, until the 4790/51 entry exists.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S029",
        "section_key": "depreservation",
        "kind": "check",
        "role": "Performer",
        "text": "Remove the barrier and inspect the unit as uncovered: barrier damage, water intrusion, or pest damage found is recorded in the write-in table before anything is disturbed further.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S030",
        "section_key": "depreservation",
        "kind": "check",
        "role": "Performer",
        "text": "Remove all caps and plugs. Count removed caps/plugs and match against the PR-6 count recorded at the preservation step in Appendix A. A short count is resolved (find the cap) before proceeding - a missing cap is assumed to be inside a port until proven otherwise.",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S031",
        "section_key": "depreservation",
        "kind": "measurement",
        "role": "Performer",
        "text": "Record each cylinder's pressure as found. Compare against the preserved pressures at PR-3: a cylinder materially below its preserved pressure is leak-suspect and is tagged for leak investigation before the unit is issued. Threshold: [value] (per asset manual).  Cylinder 1: [value] psi  Cylinder 2: [value] psi  Cylinder 3: [value] psi  Cylinder 4: [value] psi",
        "warning_keys": [],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S032",
        "section_key": "depreservation",
        "kind": "check",
        "role": "Performer",
        "text": "Refit the regulator assembly with clean gloves (Caution: Oxygen-Cleanliness / Oil Contamination). Torque fittings with the calibrated torque wrench to [value] (fitting torque per asset manual). Vent-before-disconnect discipline applies to any connection broken during refit.",
        "warning_keys": [
          "warn:nan4-oxygen-cleanliness",
          "warn:nan4-vent-before-disconnect"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S033",
        "section_key": "depreservation",
        "kind": "measurement",
        "role": "Performer",
        "text": "Leak and gauge check: pressurize the manifold from one cylinder, apply leak-detection fluid to every refitted joint, and compare the installed delivery gauge against the calibrated test gauge at one delivery setting. Record: leak result per joint (none found / found and corrected) and both gauge readings. Setting pressure: [value] psi (per asset manual).",
        "warning_keys": [
          "warn:nan4-high-pressure"
        ],
        "refs": []
      },
      {
        "step_uid": "TPL-NAN-4-S034",
        "section_key": "depreservation",
        "kind": "choice",
        "role": "Performer",
        "text": "PM currency decision  Rule: if any PM cannot be verified as current, the PM must be performed prior to placing in service, issuing, or operating the SE (NAMP paragraph 10.17.3.3.c NOTE 1).",
        "warning_keys": [
          "warn:nan4-hydrostatic-currency"
        ],
        "refs": [],
        "choices": [
          "PMS verified current - resume PMS schedule",
          "PM cannot be verified current - perform PM before issue",
          "Re-preserve within 14 days instead of issuing"
        ]
      },
      {
        "step_uid": "TPL-NAN-4-S035",
        "section_key": "depreservation",
        "kind": "note",
        "role": "Performer",
        "text": "Before the unit is issued or operated, complete the preoperational inspection per the applicable MRCs and record it on the SE Preoperational Record (OPNAV 4790/52), and close the preservation record with the depreservation entry on the OPNAV 4790/51.",
        "warning_keys": [],
        "refs": []
      }
    ],
    "hold_gates": [
      {
        "gate_uid": "hp-nan4-hydro",
        "section_key": "inspection",
        "after_step_uid": "TPL-NAN-4-S009",
        "gate_type": "hold",
        "title": "CYLINDER HYDROSTATIC TEST CURRENCY",
        "criteria": [
          "Every installed cylinder's hydrostatic test is current",
          "Next hydrostatic due date falls after the declared preservation expiry",
          "Cylinder shoulder stamps legible"
        ],
        "qualifications": [
          {
            "key": "qual:cdi",
            "title": "Collateral Duty Inspector (CDI)"
          },
          {
            "key": "qual:qar",
            "title": "Quality Assurance Representative (QAR)"
          }
        ]
      },
      {
        "gate_uid": "hp-nan4-cal",
        "section_key": "inspection",
        "after_step_uid": "TPL-NAN-4-S009",
        "gate_type": "hold",
        "title": "GAUGE CALIBRATION CURRENCY",
        "criteria": [
          "Both calibrated test gauges in calibration, due dates after the preservation date",
          "Installed gauges used for recorded measurements in calibration"
        ],
        "qualifications": [
          {
            "key": "qual:cdi",
            "title": "Collateral Duty Inspector (CDI)"
          },
          {
            "key": "qual:qar",
            "title": "Quality Assurance Representative (QAR)"
          }
        ]
      },
      {
        "gate_uid": "hp-nan4-final-pressure",
        "section_key": "packing",
        "after_step_uid": "TPL-NAN-4-S026",
        "gate_type": "hold",
        "title": "FINAL PRESSURE STATE AND SEAL VERIFICATION",
        "criteria": [
          "Manifold at zero (PR-2 value)",
          "Cylinder valves closed and capped (PR-4)",
          "Preserved pressures as recorded at PR-3",
          "Caps/plugs count as recorded at PR-6",
          "Barrier type as selected at PR-7",
          "Cylinders secured (PK-1)"
        ],
        "qualifications": [
          {
            "key": "qual:cdi",
            "title": "Collateral Duty Inspector (CDI)"
          },
          {
            "key": "qual:qar",
            "title": "Quality Assurance Representative (QAR)"
          }
        ]
      }
    ],
    "warnings": [
      {
        "key": "warn:nan4-hydrostatic-currency",
        "kind": "warning",
        "title": "WARNING: HYDROSTATIC CURRENCY",
        "body": "Do not place into preservation - and do not return to service - any cylinder whose hydrostatic test date has expired or cannot be read. An out-of-date cylinder is removed from the unit and routed for test; it is not preserved in place."
      },
      {
        "key": "warn:flammable-solvents",
        "kind": "warning",
        "title": "WARNING: FLAMMABLE SOLVENTS & CHEMICAL HAZARDS",
        "body": "Solvents conforming to MIL-PRF-680 (Type II/III) and TT-I-735 (Grade A) are combustible/flammable. Do NOT use near open flames, sparks, or energized equipment. Synthetic wiping cloths are strictly prohibited due to electrostatic discharge risks; use authorized natural fiber lint-free wipes only. Wear chemical-resistant nitrile gloves and chemical splash goggles. Avoid prolonged vapor inhalation; ensure adequate forced-air or outdoor ventilation."
      },
      {
        "key": "warn:nan4-oxygen-cleanliness",
        "kind": "warning",
        "title": "WARNING: OXYGEN-CLEANLINESS / OIL CONTAMINATION",
        "body": "Keep oil, grease, and petroleum lubricants off all nitrogen-system fittings, valves, regulator internals, and hose ends. Contaminated fittings can ignite under pressure in oxygen-enriched service and contaminate every system the unit services. Handle fittings with clean, lint-free gloves; cap every open port immediately. Nitrogen/oxygen system work follows NAVAIR 06-30-501."
      },
      {
        "key": "warn:nan4-high-pressure",
        "kind": "warning",
        "title": "WARNING: HIGH-PRESSURE GAS",
        "body": "The destructive potential of air or nitrogen under pressure is tremendous. Treat every cylinder, hose, and fitting as energized until vented and verified at zero. Never loosen a fitting on a pressurized line. Stand clear of the line of fire of fittings and hose ends when pressure is applied or released."
      },
      {
        "key": "warn:nan4-vent-before-disconnect",
        "kind": "warning",
        "title": "WARNING: VENT BEFORE DISCONNECT",
        "body": "Before breaking any connection, including at depreservation, vent the servicing hose and manifold to zero and verify on the delivery gauge. A hose under residual pressure whips when released."
      },
      {
        "key": "warn:nan4-unsecured-cylinder",
        "kind": "warning",
        "title": "WARNING: UNSECURED CYLINDER",
        "body": "A nitrogen cylinder with a sheared valve becomes a projectile. Cylinders remain chained or strapped to the cart at all times except while being exchanged, one at a time, with the valve cap installed during movement. Never move a cylinder without its valve cap."
      }
    ],
    "appendix": [
      {
        "row_uid": "TPL-NAN-4-APP-01",
        "name": "Servicing cart assembly (chassis, saddles, cradle)",
        "part_no": "NAN4-100-001",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-02",
        "name": "Nitrogen cylinder, high-pressure",
        "part_no": "48J200-1",
        "qty_req": 4,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-03",
        "name": "Cylinder valve cap",
        "part_no": "4218.100",
        "qty_req": 4,
        "bound_ref": "part:nan4-valve-cap"
      },
      {
        "row_uid": "TPL-NAN-4-APP-04",
        "name": "Cylinder securing chain/strap set",
        "part_no": "NAN4-120-010",
        "qty_req": 2,
        "bound_ref": "part:nan4-securing-set"
      },
      {
        "row_uid": "TPL-NAN-4-APP-05",
        "name": "Regulator assembly, two-stage, with gauges",
        "part_no": "631AS200-1",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-06",
        "name": "High-pressure hose, cylinder-to-manifold",
        "part_no": "NAN4-210-005",
        "qty_req": 2,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-07",
        "name": "Servicing hose assembly, with nozzle",
        "part_no": "NAN4-220-001",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-08",
        "name": "Servicing nozzle / inflator assembly",
        "part_no": "M85352/1 style",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-09",
        "name": "Adapter set, assorted servicing fittings",
        "part_no": "NAN4-300-KIT",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-10",
        "name": "Caps and plugs set, assorted port sizes",
        "part_no": "NAN4-310-KIT",
        "qty_req": 1,
        "bound_ref": "part:nan4-caps-plugs-set"
      },
      {
        "row_uid": "TPL-NAN-4-APP-11",
        "name": "Test gauge, high-pressure (calibrated)",
        "part_no": "TG-HP-3000 style",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-12",
        "name": "Test gauge, low-pressure / delivery (calibrated)",
        "part_no": "TG-LP-200 style",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-13",
        "name": "Cylinder valve wrench",
        "part_no": "NAN4-400-002",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-14",
        "name": "Storage case, regulator and adapters",
        "part_no": "NAN4-500-001",
        "qty_req": 1,
        "bound_ref": null
      },
      {
        "row_uid": "TPL-NAN-4-APP-15",
        "name": "Unit technical manual / MIM extract and this checklist's body copy",
        "part_no": "n/a",
        "qty_req": 1,
        "bound_ref": null
      }
    ],
    "content_hash": "b7db7260d4be5db7a21e05b1de013e15dc270f7650edfeba0a5c71ed401dc198"
  }
];
