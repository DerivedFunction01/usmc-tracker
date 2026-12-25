/** Served SE checklist template TPL-VIPIR-L204 (OH-08, MA-12): one template of the
 * generated set checklistTemplates.ts composes. Generated from the
 * se-checklist-generator data of record; regenerate, never hand-edit.
 * The content hash is sha256 over the canonical content form
 * checklistSchema.ts produces. */
import type { ChecklistTemplate } from "../checklistSchema";

export const VIPIR_L204_TEMPLATE: ChecklistTemplate = {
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
};
