/** Served SE checklist template TPL-NAN-4 (OH-08, MA-12): one template of the
 * generated set checklistTemplates.ts composes. Generated from the
 * se-checklist-generator data of record; regenerate, never hand-edit.
 * The content hash is sha256 over the canonical content form
 * checklistSchema.ts produces. */
import type { ChecklistTemplate } from "../checklistSchema";

export const NAN_4_TEMPLATE: ChecklistTemplate = {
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
};
