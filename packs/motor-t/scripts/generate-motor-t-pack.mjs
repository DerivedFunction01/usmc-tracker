/* Deterministic generator for packs/motor-t/ showcase pack (612 rows, 7 archetypes).
 * JS port of generate-motor-t-pack.py; output is byte-identical to the
 * Python form (see the port proof record). */
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  OUT,
  REF_DATE,
  ensureDir,
  generateBayAssets,
  generateToolAssets,
  generateVehicleAssets,
  generateYardAssets,
  writeJson,
} from "./motor_t_assets.mjs";
import { F } from "./pyformat.mjs";
import { buildWorkPackages } from "./motor_t_packages.mjs";
import { applySeedCures, countsByField, writeComposedPair } from "./seed_compose.mjs";
import { buildVehicleState, registerEndItems } from "./vehicle_state.mjs";

const ARCHETYPES = [
  {
    archetype_uid: "ARCH-HMMWV-CARGO",
    label: "HMMWV M1152A1 Cargo",
    family: "HMMWV",
    manufacturer: "AM General",
    tamcn_syn: "D1158A",
    mesh_ref: "common:assets/obj/vehicles/veh-hmmwv-m1152.obj",
    svg_ref: "common:assets/svg/elev/vehicles/veh-hmmwv-m1152-elev.svg",
    curb_wt_lb: 7230, gvw_lb: 13450, payload_lb: 6220, tow_rating_lb: 4200,
    pm_interval_mi: 3000, pm_interval_hr: 180, dims_m: [4.93, 2.31, 1.91],
    source: "AM General M1152A1 OEM spec PDF (TM 9-2320-387-10)",
  },
  {
    archetype_uid: "ARCH-HMMWV-ARM",
    label: "HMMWV M1151A1 Armament",
    family: "HMMWV",
    manufacturer: "AM General",
    tamcn_syn: "D1158B",
    mesh_ref: "common:assets/obj/vehicles/veh-hmmwv-m1151.obj",
    svg_ref: "common:assets/svg/elev/vehicles/veh-hmmwv-m1151-elev.svg",
    curb_wt_lb: 10300, gvw_lb: 12100, payload_lb: 1800, tow_rating_lb: 4200,
    pm_interval_mi: 3000, pm_interval_hr: 180, dims_m: [4.93, 2.31, 1.99],
    source: "AM General M1151A1 w/ B1 armor OEM spec PDF (TM 9-2320-387-10)",
  },
  {
    archetype_uid: "ARCH-HMMWV-CMD",
    label: "HMMWV M1165A1 Command/Utility",
    family: "HMMWV",
    manufacturer: "AM General",
    tamcn_syn: "D1158C",
    mesh_ref: "common:assets/obj/vehicles/veh-hmmwv-m1165.obj",
    svg_ref: "common:assets/svg/elev/vehicles/veh-hmmwv-m1165-elev.svg",
    curb_wt_lb: 7230, gvw_lb: 12100, payload_lb: 4870, tow_rating_lb: 4200,
    pm_interval_mi: 3000, pm_interval_hr: 180, dims_m: [4.93, 2.21, 1.91],
    source: "AM General M1165A1 OEM spec PDF (TM 9-2320-387-10)",
  },
  {
    archetype_uid: "ARCH-MTVR",
    label: "MTVR 7-Ton Cargo (MK23/MK25/MK27)",
    family: "MTVR",
    manufacturer: "Oshkosh Defense",
    tamcn_syn: "D0198",
    mesh_path: "assets/obj/mtvr-jltv/mtvr_mk23_iter-1.obj",
    svg_path: "assets/obj/mtvr-jltv/mtvr_mk23_side_iter-1.svg",
    curb_wt_lb: 29100, gvw_lb: 43300, payload_lb: 14199, tow_rating_lb: 22000,
    pm_interval_mi: 3000, pm_interval_hr: 200, dims_m: [7.99, 2.49, 3.59],
    source: "Public Oshkosh Defense MTVR MK23 reference spec",
  },
  {
    archetype_uid: "ARCH-JLTV",
    label: "JLTV (M1278/M1279/M1280)",
    family: "JLTV",
    manufacturer: "Oshkosh Defense",
    tamcn_syn: "D0033",
    mesh_path: "assets/obj/mtvr-jltv/jltv_m1279_iter-1.obj",
    svg_path: "assets/obj/mtvr-jltv/jltv_m1279_side_iter-1.svg",
    curb_wt_lb: 14000, gvw_lb: 22500, payload_lb: 5100, tow_rating_lb: 10000,
    pm_interval_mi: 3000, pm_interval_hr: 180, dims_m: [6.22, 2.49, 2.60],
    source: "Public Oshkosh Defense JLTV reference spec",
  },
  {
    archetype_uid: "ARCH-TRAILER",
    label: "Tactical Cargo Trailer (M1102/M105)",
    family: "TRAILER",
    manufacturer: "Silver Eagle / Schutt",
    tamcn_syn: "D0880",
    mesh_path: "assets/obj/trailers/m1102_trailer_iter-1.obj",
    svg_path: "assets/obj/trailers/m1102_trailer_side_iter-1.svg",
    curb_wt_lb: 1460, gvw_lb: 4200, payload_lb: 2740, tow_rating_lb: 0,
    pm_interval_mi: 6000, pm_interval_hr: 0, dims_m: [3.35, 2.13, 1.32],
    source: "Public M1102 LTT trailer spec (<= 4,200 lb HMMWV tow limit)",
  },
  {
    archetype_uid: "ARCH-WRECKER",
    label: "MTVR MK36 7-Ton Wrecker",
    family: "WRECKER",
    manufacturer: "Oshkosh Defense",
    tamcn_syn: "D0210",
    mesh_path: "assets/obj/mtvr-jltv/mtvr_mk36_wrecker_iter-1.obj",
    svg_path: "assets/obj/mtvr-jltv/mtvr_mk36_wrecker_side_iter-1.svg",
    curb_wt_lb: 48800, gvw_lb: 63000, payload_lb: 14200, tow_rating_lb: 30000,
    pm_interval_mi: 2500, pm_interval_hr: 150, dims_m: [9.40, 2.49, 3.65],
    source: "Public Oshkosh Defense MK36 wrecker reference spec",
  },
];

const pad2 = (n) => String(n).padStart(2, "0");
const fmtI = (s, i) => s.replace("{i:02d}", pad2(i));

function buildInventoryAndTriage() {
  const rows = [];
  const triage = [];

  function addRow(kw) {
    // Ensure consistent commercial/OEM fields on every single row
    if (!("manufacturer" in kw)) kw.manufacturer = "";
    if (!("model" in kw)) kw.model = "";
    if (!("part_number" in kw)) kw.part_number = "";
    if (!("nsn" in kw)) kw.nsn = "";
    if (!("nsn_pn" in kw)) kw.nsn_pn = kw.nsn || kw.part_number || "";
    if (!("catalog_ref_type" in kw)) kw.catalog_ref_type = "unit_serial";
    if (!("figure" in kw)) kw.figure = null;
    if (!("item" in kw)) kw.item = null;
    if (!("cage" in kw)) kw.cage = null;
    if (!("configuration" in kw)) kw.configuration = null;
    rows.push(kw);
  }

  // --- 54 powered vehicles + 6 trailers = 60 serialized platform rows ---
  const vehicleSpecs = [
    ["MT-HV-C", 14, "ARCH-HMMWV-CARGO", "AM General", "M1152A1", "GEP 6.5L / 4L80E / NV242",
      "AM General M1152A1 Cargo #{i:02d}", [...Array(12).fill("FMC"), "NMCM", "NMCS"],
      { 13: ["ERO-2101", null, "MT-BAY-03"], 14: ["ERO-2102", "2027-01-08", "MT-LOT-DEADLINE"] }],
    ["MT-HV-A", 8, "ARCH-HMMWV-ARM", "AM General", "M1151A1 w/ B1", "GEP 6.5L / 4L80E / NV242",
      "AM General M1151A1 Armament B1 #{i:02d}", [...Array(7).fill("FMC"), "HOLD"],
      { 8: ["ERO-2103", null, "MT-LOT-DEADLINE"] }],
    ["MT-HV-K", 6, "ARCH-HMMWV-CMD", "AM General", "M1165A1", "GEP 6.5L / 4L80E / NV242",
      "AM General M1165A1 Command #{i:02d}", [...Array(5).fill("FMC"), "NMCM"],
      { 6: ["ERO-2104", null, "MT-BAY-04"] }],
    ["MT-MV", 16, "ARCH-MTVR", "Oshkosh Defense", "MK23/MK25/MK27", "Caterpillar C12 / Allison HD4070P",
      "Oshkosh MTVR 7-Ton #{i:02d}", [...Array(13).fill("FMC"), "NMCM", "NMCS", "HOLD"],
      { 14: ["ERO-2201", null, "MT-BAY-05"], 15: ["ERO-2202", "2027-01-12", "MT-LOT-DEADLINE"], 16: ["ERO-2203", null, "MT-LOT-DEADLINE"] }],
    ["MT-JL", 8, "ARCH-JLTV", "Oshkosh Defense", "M1279/M1280", "Banks 6.6L / Allison 2500SP",
      "Oshkosh JLTV #{i:02d}", [...Array(7).fill("FMC"), "NMCM"],
      { 8: ["ERO-2204", null, "MT-BAY-06"] }],
    ["MT-WK", 2, "ARCH-WRECKER", "Oshkosh Defense", "MK36 Wrecker", "Caterpillar C12 / Century Wrecker Body",
      "Oshkosh MTVR MK36 Wrecker #{i:02d}", ["FMC", "NMCM"],
      { 2: ["ERO-2302", null, "MT-BAY-07"] }],
    ["MT-TR", 6, "ARCH-TRAILER", "Schutt / Silver Eagle", "M1102 / M105", "LTT-H 2,740 lb payload",
      "Tactical Cargo Trailer M1102 #{i:02d}", Array(6).fill("FMC"), {}],
  ];

  const vehUids = [];
  for (const [prefix, count, arch, mfr, model, pnRef, lblFmt, statuses, eroMap] of vehicleSpecs) {
    for (let i = 1; i <= count; i++) {
      const uid = `${prefix}-${String(i).padStart(3, "0")}`;
      vehUids.push([uid, arch]);
      const status = statuses[i - 1];
      const eroInfo = eroMap[i];
      const eroSr = eroInfo ? eroInfo[0] : null;
      const nmcsEta = eroInfo ? eroInfo[1] : null;
      const isTrailer = arch === "ARCH-TRAILER";
      let defaultZone = isTrailer ? "MT-YD-TRAILER" : (status === "FMC" ? "MT-LOT-READY" : "MT-LOT-DEADLINE");
      if (i % 5 === 0 && status === "FMC" && !isTrailer) {
        defaultZone = "MT-LOT-PMCS";
      }
      const zone = eroInfo ? eroInfo[2] : defaultZone;
      const meterCurr = 4200 + i * 310 + (status !== "FMC" ? 1200 : 0);
      let meterDue = 6000 + Math.floor(i / 3) * 1500;
      if (status === "NMCM") {
        meterDue = meterCurr - 120;
      }
      const calDue = !isTrailer ? `2027-0${(i % 6) + 1}-15` : null;
      const sl3Waiver = (arch === "ARCH-HMMWV-ARM" && i === 8) || (arch === "ARCH-MTVR" && i === 16) ? `MLSR-0${pad2(i)}` : null;

      addRow({
        uid, parent_sys: "BN-MT-HQ", archetype_uid: arch,
        item_kind: isTrailer ? "trailer" : "vehicle",
        manufacturer: mfr, model, part_number: "", configuration: pnRef, nsn: "",
        nsn_pn: `${mfr} ${model}`,
        catalog_ref_type: "oem_verified",
        label: fmtI(lblFmt, i), category: isTrailer ? "Trailer" : "Vehicle",
        location_zone: zone, auth_qty: 1, on_hand_qty: 1, status,
        cal_due_date: calDue, meter_type: "miles",
        meter_current: meterCurr, meter_due: meterDue,
        ero_sr: eroSr, nmcs_eta: nmcsEta, sl3_waiver: sl3Waiver,
      });

      if (["NMCM", "NMCS", "HOLD"].includes(status)) {
        const holdType = status === "NMCM" ? "NMCM" : (status === "NMCS" ? "NMCS" : "SL3_SHORTAGE");
        triage.push({
          hold_id: `HOLD-${uid}`, asset_uid: uid, hold_type: holdType,
          severity: arch === "ARCH-WRECKER" || status === "NMCS" ? "P1_CRIT" : "P2_HIGH",
          status: sl3Waiver ? "WAIVED" : "OPEN",
          ero_sr: eroSr, parts_eta: nmcsEta,
          owner_role: status === "NMCS" ? "MT_SUPPLY_REP" : "MT_MAINT_CHIEF",
          summary: `${fmtI(lblFmt, i)} ${status} - ${eroSr || "pending SR"}` + (nmcsEta ? ` (ETA ${nmcsEta})` : ""),
          evidence_note: sl3Waiver ? `Scheduled corrective maintenance hold logged ${REF_DATE}. Waiver: ${sl3Waiver}` : `Scheduled corrective maintenance hold logged ${REF_DATE}.`,
          basis: "proxy",
        });
      }
    }
  }

  // --- 378 SL-3 / BII nested child rows (real commercial proxy brands where unverified NSN) ---
  const biiTemplatesVeh = [
    ["JACK", "Bottle Jack & Lug Wrench Kit", "Hein-Werner", "HW93652", ""],
    ["CHOCK", "Heavy-Duty Wheel Chock Pair", "Checkers", "UC1500", ""],
    ["EXT", "ABC 5-lb Fire Extinguisher", "Amerex", "B500T", ""],
    ["TRI", "DOT Warning Triangle Kit (3-pc)", "Peterson", "", ""],
    ["FAID", "Vehicle First-Aid Trauma Kit", "First Aid Only", "90580", ""],
    ["SLAVE", "NATO 24V Slave Cable", "AM General", "TM-9-2320-387-10-BII", ""],
  ];
  const biiTemplatesTrl = [
    ["CHOCK", "Trailer Wheel Chock Pair", "Checkers", "UC1500", ""],
    ["STRAP", "Cargo Tie-Down Ratchet Strap Set", "Ancra", "", ""],
    ["LIGHT", "7-Pin Inter-Vehicle Cable", "Pollak", "", ""],
  ];
  let sl3Count = 0;
  for (const [uid, arch] of vehUids) {
    const tmpls = arch === "ARCH-TRAILER" ? biiTemplatesTrl : biiTemplatesVeh;
    for (const [code, name, mfr, pn, nsn] of tmpls) {
      sl3Count += 1;
      const short = [42, 118, 204].includes(sl3Count);
      addRow({
        uid: `SL3-${uid}-${code}`, parent_sys: uid, archetype_uid: null, item_kind: "sl3_bii",
        manufacturer: mfr, model: pn, part_number: pn, nsn,
        catalog_ref_type: nsn ? "military_nsn_verified" : "commercial_proxy",
        label: `${mfr} ${name} (${uid})`, category: "SL-3 / BII",
        location_zone: arch === "ARCH-TRAILER" ? "MT-YD-TRAILER" : "MT-LOT-READY",
        auth_qty: 1, on_hand_qty: short ? 0 : 1,
        status: short ? "MISSING" : "FMC",
        cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null,
        ero_sr: null, nmcs_eta: null,
        sl3_waiver: short ? `MLSR-SL3-${sl3Count}` : null,
      });
    }
  }

  const extraBii = [
    ["TOW", "Heavy Tow Bar Assembly", "Demco / OEM", "", ""],
    ["CHAIN", "Grade 100 Recovery Chain & Clevis Set", "Crosby", "", ""],
    ["SNATCH", "16T Heavy Recovery Snatch Block", "Crosby / McKissick", "418", ""],
    ["PIONEER", "Pioneer Tool Rack (Axe/Shovel/Pick)", "Ames / Fiskars", "12340288", ""],
    ["JERRY", "5-Gal NATO Steel Fuel Can", "Scepter / Midwest", "05482", ""],
    ["DRIP", "Galvanized PMCS Drip Pan", "Plews / Edelmann", "", ""],
  ];
  for (let g = 1; g <= 6; g++) {
    for (const [code, name, mfr, pn, nsn] of extraBii) {
      sl3Count += 1;
      addRow({
        uid: `SL3-KIT-${code}-${pad2(g)}`, parent_sys: `MT-HV-C-${String(g).padStart(3, "0")}`, archetype_uid: null, item_kind: "sl3_bii",
        manufacturer: mfr, model: pn, part_number: pn, nsn,
        catalog_ref_type: "commercial_proxy",
        label: `${mfr} ${name} Set #${pad2(g)}`, category: "SL-3 / BII",
        location_zone: "MT-BAY-07", auth_qty: 2, on_hand_qty: 2, status: "FMC",
        cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null,
        ero_sr: null, nmcs_eta: null, sl3_waiver: null,
      });
    }
  }
  if (sl3Count !== 378) throw new Error(`Expected 378 SL-3 rows, got ${sl3Count}`);

  // --- 84 Shop Tools, GMTK & TMDE (real web-verified commercial models!) ---
  const tmdeSpecs = [
    ["TOOL-TW-050", "Snap-on", "TechAngle ATECH3FR250B", "ATECH3FR250B", "", "Snap-on TechAngle 1/2\" Flex-Head 12.5-250 ft-lb #01", "2026-11-28", "HOLD"],
    ["TOOL-TW-051", "CDI Torque", "2503MFRMH", "2503MFRMH", "", "CDI Torque 1/2\" Micrometer Torque Wrench 30-250 ft-lb #02", "2026-12-28", "FMC"],
    ["TOOL-TW-038", "Snap-on", "TechAngle ATECH2FM100", "ATECH2FM100", "", "Snap-on TechAngle 3/8\" Flex-Head 5-100 ft-lb #01", "2026-12-01", "HOLD"],
    ["TOOL-TW-039", "Snap-on", "TechAngle ATECH1FS240", "ATECH1FS240", "", "Snap-on TechAngle 1/4\" Micro 12-240 in-lb #02", "2027-01-10", "FMC"],
  ];
  for (const [uid, mfr, model, pn, nsn, label, cdue, st] of tmdeSpecs) {
    addRow({
      uid, parent_sys: "MT-BAY-08", archetype_uid: null, item_kind: "tool_family",
      manufacturer: mfr, model, part_number: pn, nsn,
      catalog_ref_type: "commercial_verified",
      label, category: "TMDE / Calibrated", location_zone: "MT-BAY-08",
      auth_qty: 1, on_hand_qty: 1, status: st, cal_due_date: cdue,
      meter_type: "none", meter_current: null, meter_due: null, ero_sr: null, nmcs_eta: null, sl3_waiver: null,
    });
    if (st === "HOLD") {
      triage.push({
        hold_id: `HOLD-${uid}`, asset_uid: uid, hold_type: "CAL_OVERDUE",
        severity: "P1_CRIT", status: "OPEN", ero_sr: null, parts_eta: null,
        owner_role: "MT_TOOL_ROOM",
        summary: `${label} past due ${cdue} (>15-day MCO 4733.1 evacuation limit)`,
        evidence_note: "Blocked from GO rollup until calibrated or swapped.",
        basis: "proxy",
      });
    }
  }

  const tmdePool = [
    ["Fluke", "88V Deluxe Automotive", "2550519", "Fluke 88V Automotive Multimeter"],
    ["Fluke", "87V Industrial TRMS", "87V", "Fluke 87V Industrial TRMS Multimeter"],
    ["Nexiq", "USB-Link 3 Wireless", "121052", "Nexiq USB-Link 3 Wireless J1939 VCI"],
    ["Nexiq", "USB-Link 3 Wired", "121054", "Nexiq USB-Link 3 Wired J1939 VCI"],
    ["Mitutoyo", "Digimatic Caliper 6\"", "500-196-30", "Mitutoyo 6\" Digital Caliper"],
  ];
  for (let i = 5; i <= 24; i++) {
    const [mfr, model, pn, desc] = tmdePool[i % tmdePool.length];
    addRow({
      uid: `TOOL-TMDE-${String(i).padStart(3, "0")}`, parent_sys: "MT-BAY-08", archetype_uid: null, item_kind: "tool_family",
      manufacturer: mfr, model, part_number: pn, nsn: "",
      catalog_ref_type: "commercial_verified",
      label: `${desc} #${pad2(i)}`, category: "TMDE / Calibrated",
      location_zone: "MT-BAY-08", auth_qty: 1, on_hand_qty: 1, status: "CALIBRATED",
      cal_due_date: `2027-0${(i % 7) + 2}-20`,
      meter_type: "none", meter_current: null, meter_due: null, ero_sr: null, nmcs_eta: null, sl3_waiver: null,
    });
  }

  // 4 GMTKs with verified NSN 5180-01-548-7634
  for (let i = 1; i <= 4; i++) {
    const mfr = ["Snap-on", "Proto / Stanley", "Armstrong", "GearWrench"][i - 1];
    addRow({
      uid: `TOOL-GMTK-${pad2(i)}`, parent_sys: "MT-BAY-08", archetype_uid: null, item_kind: "tool_family",
      manufacturer: mfr, model: "GMTK 173-pc Set", part_number: "GMTK-5180", nsn: "5180-01-548-7634",
      catalog_ref_type: "military_nsn_verified",
      label: `${mfr} General Mechanic's Tool Kit (GMTK) #${pad2(i)}`,
      category: "Shop Tool / GMTK", location_zone: "MT-BAY-08",
      auth_qty: 1, on_hand_qty: 1, status: "FMC",
      cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null, ero_sr: null, nmcs_eta: null, sl3_waiver: null,
    });
  }

  // 56 commercial shop equipment & hand tools (real brands & verified models!)
  const shopCatalog = [
    ["Stertil-Koni", "ST 1075 Mobile Column Lift", "ST1075-FWF", "Stertil-Koni ST 1075 16,500-lb Column Lift", "MT-BAY-05"],
    ["Hein-Werner", "HW93652 3-Ton Floor Jack", "HW93652", "Hein-Werner HW93652 3-Ton Service Jack", "MT-BAY-02"],
    ["ESCO", "10498 Jack Stand Pair", "10498-PAIR", "ESCO 10498 Adjustable Jack Stand Pair", "MT-BAY-03"],
    ["Hein-Werner", "HW93511 10-Ton High-Reach", "HW93511", "Hein-Werner HW93511 10-Ton Stand Pair", "MT-BAY-05"],
    ["Ingersoll Rand", "2235TiMAX Air Impact", "2235TiMAX", "Ingersoll Rand 2235TiMAX 1/2\" Impact", "MT-BAY-04"],
    ["Milwaukee", "M18 FUEL 2967-20", "2967-20", "Milwaukee 2967-20 M18 FUEL 1/2\" Impact", "MT-BAY-03"],
    ["Knipex", "Cobra 10\" Pliers", "87 01 250", "Knipex Cobra 87 01 250 Water Pump Pliers", "MT-BAY-08"],
    ["NOCO", "GENIUSPRO25 6/12/24V", "GENIUSPRO25", "NOCO GENIUSPRO25 25A 24V Charger", "MT-BAY-09"],
    ["Justrite", "Sure-Grip EX 45-Gal", "894500", "Justrite 894500 45-Gal Flammable Cabinet", "MT-BAY-09"],
    ["Lincoln Electric", "POWER MIG 210 MP", "K4195-2", "Lincoln Electric POWER MIG 210 MP Welder", "MT-BAY-08W"],
    ["Hein-Werner", "HW93718 1-Ton Trans Jack", "HW93718", "Hein-Werner HW93718 1-Ton Transmission Jack", "MT-BAY-01"],
    ["New Pig", "20-Gal Overpack Spill Kit", "KIT211", "New Pig KIT211 Universal Spill Kit", "MT-BAY-06"],
    ["Vidmar / Stanley", "Heavy-Duty Parts Cabinet", "", "Vidmar Modular Class IX Drawer Cabinet", "MT-BAY-07"],
    ["Pelican / Hardigg", "Ruggedized Tool/TMDE Case", "1650", "Pelican Protector Rugged Case", "MT-BAY-08"],
  ];
  for (let i = 1; i <= 56; i++) {
    const [mfr, model, pn, sname, zone] = shopCatalog[(i - 1) % shopCatalog.length];
    addRow({
      uid: `TOOL-SHOP-${pad2(i)}`, parent_sys: zone, archetype_uid: null, item_kind: "tool_family",
      manufacturer: mfr, model, part_number: pn, nsn: "",
      catalog_ref_type: "commercial_verified",
      label: `${sname} #${pad2(i)}`, category: "Shop Tool / Equipment",
      location_zone: zone, auth_qty: 1, on_hand_qty: 1, status: "FMC",
      cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null, ero_sr: null, nmcs_eta: null, sl3_waiver: null,
    });
  }

  // --- 54 Class IX Repair Parts (exact verified NSNs + OEM/commercial cross-refs) ---
  const cl9Verified = [
    ["CL9-OIL-FLT", "WIX / Baldwin / ACDelco", "51060 / B1428 / PF1218", "05715388", "4330-01-398-8484", "HMMWV 6.5L Oil Filter (PH5 eq)", 48, 36],
    ["CL9-FUEL-PRI", "GEP / OEM", "A910162", "A910162", "4330-01-190-3579", "HMMWV Primary Fuel Filter", 40, 28],
    ["CL9-FUEL-STR", "GEP / OEM", "05741059", "05741059", "4330-01-189-0889", "HMMWV Fuel Strainer / Separator", 30, 22],
    ["CL9-AIR-FLT", "AM General / Donaldson", "12342870", "12342870", "2940-01-188-3776", "HMMWV Air Filter Element", 32, 24],
    ["CL9-TRN-FLT", "GM / Allison", "12337210", "12337210", "4330-01-121-6350", "HMMWV Trans Filter Kit (3L80/4L80E ref)", 20, 14],
    ["CL9-BLT-ALT", "Gates / AM General", "12339359-12", "12339359-12", "3030-01-179-7606", "HMMWV Alternator Drive Belt", 24, 18],
    ["CL9-BLT-PS", "Gates / AM General", "43-5791", "43-5791", "3030-00-379-2815", "HMMWV Power Steering Belt", 24, 16],
    ["CL9-TIRE-37E", "Goodyear", "Wrangler MT/R 37x12.50R16.5 E", "750-110-215", "2610-01-563-8328", "Goodyear Wrangler MT/R 37x12.50R16.5 LR-E", 16, 10],
    ["CL9-BAT-6TMF", "EnerSys / Hawker", "6TMF/TYPEII (12V 120Ah)", "3374368", "6140-01-446-9506", "Battery 6TMF 12V Wet (24V pair)", 24, 16],
    ["CL9-BAT-6TL", "Exide / Mil-Spec", "6TL Dry (MS35000-3)", "MS35000-3", "6140-00-057-2554", "Battery 6TL 12V Dry", 12, 8],
  ];
  for (const [uid, mfr, model, pn, nsn, lbl, auth, oh] of cl9Verified) {
    addRow({
      uid, parent_sys: "MT-BAY-07", archetype_uid: null, item_kind: "part",
      manufacturer: mfr, model, part_number: pn, nsn,
      catalog_ref_type: "military_nsn_verified",
      label: lbl, category: "Class IX Parts", location_zone: "MT-BAY-07",
      auth_qty: auth, on_hand_qty: oh, status: "IN_STOCK",
      cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null, ero_sr: null, nmcs_eta: null, sl3_waiver: null,
    });
  }

  // Optional 6th element: the provenance class where it is not the
  // nsn-driven default. Optional 7th: the RPSTL locator
  // [figure, item, cage] of the book line carrying the row's NSN.
  const cl9Extra = [
    ["Delco Remy", "50MT 24V Reman", "10461744", "", "Starter Motor 24V (50MT Reman)"],
    ["Delco Remy / Niehoff", "200A 24V Dual-Volt", "", "", "Alternator 200A 24V"],
    ["ACDelco / GEP", "24V Dual-Coil", "5614017", "2920-01-188-3863", "Glow Plug 24V Set", null, [20, 1, "70040"]],
    ["Timken / Spicer", "Portal Hub Seal", "", "", "Geared Hub Seal Kit"],
    ["Spicer", "1350/1410 HD", "", "", "U-Joint Heavy Duty"],
    ["Moog", "Tie Rod / Ball Joint", "", "", "Steering Tie Rod End"],
    ["Gates", "Molded Coolant Hose", "", "", "Upper/Lower Radiator Hose"],
    ["Hutchinson", "Beadlock / Run-Flat", "VF0010", "2640-01-419-6202", "Hutchinson Run-Flat Insert", null, [167, 17, "62161"]],
    ["WIX", "33449 Fuel Vent", "33449", "2910-01-210-5872", "Fuel Tank Vent Filter (12339208)", "commercial_verified", [18, 1, "19207"]],
    ["AM General / Bosch", "Inboard Disc Caliper", "", "", "Brake Caliper & Pad Kit"],
    ["Truck-Lite", "24V Blackout LED", "", "", "Headlamp / Blackout LED"],
    ["Baldwin / Fleetguard", "Heavy-Duty Filter", "", "", "MTVR Secondary Fuel Filter"],
  ];
  for (let i = 1; i <= 30; i++) {
    const [mfr, model, pn, nsn, nm, refClass, loc] = cl9Extra[(i - 1) % cl9Extra.length];
    const oh = [3, 19].includes(i) ? 2 : 8 + (i % 6);
    const st = i === 3 ? "NMCS" : "IN_STOCK";
    addRow({
      uid: `CL9-SPARE-${pad2(i)}`, parent_sys: "MT-BAY-07", archetype_uid: null, item_kind: "part",
      manufacturer: mfr, model, part_number: pn, nsn,
      catalog_ref_type: refClass || (nsn ? "military_nsn_verified" : "commercial_verified"),
      label: `${mfr} ${nm} #${pad2(i)}`, category: "Class IX Parts",
      location_zone: "MT-BAY-07", auth_qty: 12, on_hand_qty: oh, status: st,
      cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null,
      ero_sr: i === 3 ? "ERO-2102" : null,
      nmcs_eta: i === 3 ? "2027-01-08" : null,
      sl3_waiver: null,
      figure: loc ? loc[0] : null, item: loc ? loc[1] : null, cage: loc ? loc[2] : null,
    });
  }

  // --- Figure 144 worked population (TM 9-2320-280-24P, Fig. 144) ---
  // [label, part_number, nsn, cage, item, auth_qty, manufacturer]
  const f144 = [
    ["Screw, Cap, Hexagon Head", "B1821BH075C475N", "5305-00-947-4361", "80204", 1, 6, ""],
    ["Washer, Flat", "2436168", "5310-01-147-4052", "23862", 2, 16, ""],
    ["Nut, Self-Locking, Hexagon", "MS51943-45", "5310-00-409-3333", "96906", 3, 8, ""],
    ["Nut, Self-Locking, Hexagon", "MS51943-33", "5310-00-814-0673", "96906", 4, 8, ""],
    ["Nut, Self-Locking, Hexagon", "MS51943-36", "5310-00-814-0672", "96906", 4, 8, ""],
    ["Washer, Flat", "2436162", "5310-01-119-1024", "24617", 5, 16, ""],
    ["Washer, Flat", "2436163", "5310-01-412-4013", "24617", 5, 16, ""],
    ["Arm, Control, Vehicular Front L.H.", "5584769", "2530-01-175-7211", "34623", 6, 1, "AM General"],
    ["Arm, Control, Vehicular Front R.H.", "12338268-2", "2530-01-176-4650", "34623", 6, 1, "AM General"],
    ["Bushing, Sleeve", "12338270", "3120-01-186-5527", "19207", 7, 2, ""],
    ["Parts Kit, Ball Joint", "C-205-TEZ-35", "2530-01-188-3685", "98349", 8, 2, ""],
    ["Fitting, Lubrication", "MS15001-1", "4730-00-050-4203", "96906", 9, 1, ""],
    ["Nut, Plain, Slotted, Hexagon", "MS35692-54", "5310-00-850-7004", "96906", 10, 1, ""],
    ["Retainer, Ball Joint", "12338320", "2530-01-210-1324", "19207", 11, 2, ""],
  ];
  f144.forEach(([lbl, pn, nsn, cage, item, qty, mfr], idx) => {
    addRow({
      uid: `CL9-F144-${pad2(idx + 1)}`, parent_sys: "MT-BAY-07", archetype_uid: null, item_kind: "part",
      manufacturer: mfr, model: "", part_number: pn, nsn,
      catalog_ref_type: "military_nsn_verified",
      label: lbl, category: "Class IX Parts",
      location_zone: "MT-BAY-07", auth_qty: qty, on_hand_qty: qty, status: "IN_STOCK",
      cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null,
      ero_sr: null, nmcs_eta: null, sl3_waiver: null,
      figure: 144, item, cage,
    });
  });

  // --- 36 Class III POL & Shop Chemicals (real verified brands & PNs!) ---
  const polTypes = [
    ["15W40", "Shell Rotella", "T4 Triple Protection 15W-40", "550045148", "", "55-Gal Drum Engine Oil 15W-40"],
    ["DELVAC", "Mobil", "Delvac 1300 Super 15W-40", "", "", "Heavy-Duty Diesel Oil 15W-40"],
    ["80W90", "Chevron / Mobil", "Delo Gear EP-5 80W-90", "", "", "Gear Oil 80W-90 GL-5"],
    ["DOT5", "Permatex / OEM", "DOT 5 Silicone MIL-PRF-46176", "", "", "Brake Fluid DOT 5 Silicone"],
    ["BRAKLEEN", "CRC", "Brakleen 05089", "05089", "", "CRC Brakleen Brake Parts Cleaner"],
    ["LOC242", "Loctite / Permatex", "242 / 24200 Medium Blue", "37418", "", "Loctite 242 Threadlocker Blue"],
    ["LOC271", "Loctite / Permatex", "271 / 27100 High-Strength Red", "37421", "", "Loctite 271 Threadlocker Red"],
    ["RTVBLK", "Permatex", "81158 Black Silicone RTV", "81158", "", "Permatex 81158 Black RTV Sealant"],
    ["ABSORB", "New Pig", "MAT203 / KIT211 Refill", "MAT203", "", "New Pig Universal Absorbent Mat Pads"],
  ];
  for (let i = 1; i <= 36; i++) {
    const [code, mfr, model, pn, nsn, lbl] = polTypes[(i - 1) % polTypes.length];
    addRow({
      uid: `POL-${code}-${pad2(i)}`, parent_sys: "MT-BAY-06", archetype_uid: null, item_kind: "consumable",
      manufacturer: mfr, model, part_number: pn, nsn,
      catalog_ref_type: "commercial_verified",
      label: `${lbl} Lot #${pad2(i)}`, category: "Class III POL",
      location_zone: i <= 24 ? "MT-BAY-06" : "MT-BAY-09",
      auth_qty: 20, on_hand_qty: i % 7 !== 0 ? 18 : 12, status: "IN_STOCK",
      cal_due_date: null, meter_type: "none", meter_current: null, meter_due: null, ero_sr: null, nmcs_eta: null, sl3_waiver: null,
    });
  }

  if (rows.length !== 612) throw new Error(`Expected 612 canonical rows, got ${rows.length}`);
  return [rows, triage];
}

function listFilesRecursive(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFilesRecursive(p));
    else if (entry.isFile()) out.push(p);
  }
  return out;
}

/* The MTD-06 vehicle state derivation over the build's own inputs:
 * the cured rows, the MMP tasks and work packages, the triage holds,
 * and the register of record's end items as MTD-02 completed them.
 * The register inputs are read before either build mode runs (the
 * full mode rebuilds OUT whole); where the register does not stand,
 * the join stands empty with its absences named. */
function readRegisterInputs() {
  const registerCsvPath = join(OUT, "register", "items.csv");
  const endItems = existsSync(registerCsvPath)
    ? registerEndItems(readFileSync(registerCsvPath, "utf8"))
    : [];
  const lockPath = join(OUT, "register.lock.json");
  const lock = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, "utf8")) : null;
  return { endItems, lock };
}

/* The state document is a derived data file at the seed pair's
 * scale, so it stands in the seed writer's compact form, not the
 * pack-file indent form. */
function writeVehicleState(vehicleState) {
  writeFileSync(join(OUT, "vehicle_state.json"), `${JSON.stringify(vehicleState)}\n`, "utf8");
}

function buildStateDocument(invRows, triage, wpPack, mmpTasks, endItems, lock) {
  return buildVehicleState({
    rows: invRows,
    tasks: mmpTasks,
    wpFile: wpPack,
    holds: triage,
    archetypes: ARCHETYPES,
    endItems,
    registerVer: lock?.current_snapshot?.register_ver ?? null,
    asOf: REF_DATE,
  });
}

function main() {
  const seedsOnly = process.argv.includes("--seeds-only");
  const { endItems, lock } = readRegisterInputs();
  if (!seedsOnly) {
    rmSync(OUT, { recursive: true, force: true });
    ensureDir(OUT);
  }

  const [invRows, triage] = buildInventoryAndTriage();
  applySeedCures(invRows);
  const [wpPack, mmpTasks] = buildWorkPackages(invRows, ARCHETYPES);
  const vehicleState = buildStateDocument(invRows, triage, wpPack, mmpTasks, endItems, lock);

  if (seedsOnly) {
    // The composed pair: tool_family rows stand in packs/common under
    // the mounts composition; the rest in packs/motor-t. No asset or
    // pack-file regeneration in this mode.
    const [mtRows, cmRows] = writeComposedPair(invRows, OUT);
    writeJson(join(OUT, "triage_holds.json"), { schema: "eaf-triage-holds-v1", pack_id: "motor-t", holds: triage });
    writeVehicleState(vehicleState);
    console.log(`Regenerated composed seed pair: motor-t ${mtRows.length} rows, common ${cmRows.length} rows, ${triage.length} holds, ${vehicleState.vehicles.length} vehicle state records`);
    return;
  }

  writeJson(join(OUT, "archetypes.json"), ARCHETYPES);
  const distinctManufacturers = [...new Set(invRows.filter((r) => r.manufacturer).map((r) => r.manufacturer))].sort();
  writeJson(join(OUT, "inventory_seed.json"), {
    schema: "eaf-inventory-seed-v1", pack_id: "motor-t", mos_id: "MOTOR-T",
    ref_date: REF_DATE, row_count: invRows.length,
    counts_by_kind: countsByField(invRows, "item_kind"),
    counts_by_ref_type: countsByField(invRows, "catalog_ref_type"),
    verified_nsn_lines: invRows.filter((r) => r.nsn).length,
    distinct_manufacturers: distinctManufacturers,
    rows: invRows,
    nsn_backfill_checkpoint: "checkpoint-010 (G-C4 v3.3.0)",
  });
  writeJson(join(OUT, "work_packages.json"), wpPack);
  writeJson(join(OUT, "mmp_tasks.json"), { schema: "eaf-mmp-tasks-v1", pack_id: "motor-t", mos_id: "MOTOR-T", tasks: mmpTasks });
  writeJson(join(OUT, "triage_holds.json"), { schema: "eaf-triage-holds-v1", pack_id: "motor-t", holds: triage });
  writeVehicleState(vehicleState);
  writeJson(join(OUT, "bay_yard_scene_contract.json"), {
    schema: "bay-yard-scene-contract-v1", pack_id: "motor-t",
    basis: "proxy", dimensional_claim: false, privacy_clean: true,
    garage_bay: {
      width_m: F(53.0), depth_m: 22.5, area_m2: 1192.5, clear_height_m: 7.5,
      bays_width_sum_m: [6, 6, 6, 6, 7, 7, 8, 7],
      depth_bands_m: { north_core: 6.5, corridor: F(3.0), south_bays: F(13.0) },
      reference: "USACE TEMF Standard Design Rev 6.0 (22 May 2026) & ORTC Army Standard (proxy mapping)",
    },
    motor_pool_yard: {
      width_m: F(95.0), depth_m: F(55.0),
      zones: ["MT-LOT-READY", "MT-LOT-DEADLINE", "MT-LOT-PMCS", "MT-YD-WASH", "MT-YD-FUEL", "MT-YD-STAGE", "MT-YD-TRAILER"],
      satellite_tiles: false, gps_coordinates: false, street_addresses: false,
    },
  });

  generateVehicleAssets();
  generateBayAssets();
  generateYardAssets();
  generateToolAssets();

  const allFiles = listFilesRecursive(OUT).sort();
  const counts = { obj: 0, svg: 0, json: 1 };
  for (const p of allFiles) {
    const name = p.slice(p.lastIndexOf("/") + 1);
    const dot = name.lastIndexOf(".");
    const ext = dot >= 0 ? name.slice(dot + 1).toLowerCase() : "";
    counts[ext] = (counts[ext] ?? 0) + 1;
  }

  const manifest = {
    schema: "mos-pack-manifest-v1", pack_id: "motor-t", mos_id: "MOTOR-T",
    display_name: "Motor Transport / HMMWV Fleet Showcase",
    pack_namespace: "packs/motor-t/", source_archive: "motor-t-spatial-assets-v3.1.0.zip",
    register_ver: "mt-reg-2026.12.24-mtd06", labeling_ver: "mt-lbl-v3.1",
    assets_ver: `mt-assets-${allFiles.length + 1}-v3.1.0`,
    dimensional_claim: false, basis: "proxy", lod_fastener_ban: true,
    inventory_row_count: invRows.length, archetype_count: ARCHETYPES.length,
    entry_count: allFiles.length + 1, format_counts: counts,
    privacy_exclusions_enforced: ["#18", "#33", "#36", "zero-gps", "zero-addresses", "zero-maps-labels", "zero-edipi"],
    commercial_brands_grounded: distinctManufacturers,
    honest_absence_notes: {
      "GAP-A": "Exact line-item NSNs inside TM 9-2320-387-10-HR table B-1 and ECV serpentine belt NSN were not extracted verbatim; flagged for owner PDF verification.",
      "GAP-B": "Exact GCSS-MC ECOD/LD hold code definitions and any Motor T-specific 60-day PMCS rule require direct GCSS-MC GPN / MCO 4790.2 lookup.",
      "GAP-C": "Exact quart fill capacities for 4L80E/GTP trans, NV242 t-case, hypoid diffs, and portal hubs are secondary-guide estimates pending raw TM LO verification.",
      "GAP-D": "53.0 x 22.5 m Motor T garage bay dimensions are aerial-calibrated proxies (dimensional_claim: false) pending physical tape-measure verification.",
    },
  };
  writeJson(join(OUT, "manifest.json"), manifest);
  const countsRepr = `{${Object.entries(counts).map(([k, v]) => `'${k}': ${v}`).join(", ")}}`;
  console.log(`Generated packs/motor-t/: ${manifest.entry_count} files ${countsRepr}, ${invRows.length} rows, ${triage.length} holds, ${manifest.commercial_brands_grounded.length} distinct manufacturers`);
}

main();
