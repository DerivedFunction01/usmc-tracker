/** Served SE checklist template TPL-DCP-F83 (OH-08, MA-12): one template of the
 * generated set checklistTemplates.ts composes. Generated from the
 * se-checklist-generator data of record; regenerate, never hand-edit.
 * The content hash is sha256 over the canonical content form
 * checklistSchema.ts produces. */
import type { ChecklistTemplate } from "../checklistSchema";

export const DCP_F83_TEMPLATE: ChecklistTemplate = {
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
};
