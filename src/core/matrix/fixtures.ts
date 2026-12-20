/**
 * T17 Priority Matrix fixture composition (rebase plan step
 * 6, wave 5, lane A5): the matrix's rows, authored cells,
 * served open work, and seeded version history, in the round
 * 12 lane L12.5 composition over the registers of record, as
 * graded at C12 (CONTINUES; all six priced checks PASS;
 * divergences D1 to D3 accepted as declared, carried in
 * their accepted forms on the core module's face).
 *
 * Rows are the served work centres and sections: the
 * populations' served kits and served location sections
 * (D2's bound). Cells are authored fixture records: each
 * capable cell carries a standing number (1 to 4) or its
 * Never standing, with author and date; capability and its
 * ground are computed from served scope evidence per work
 * type (D1). Served open work is the register's real
 * shortfall rows (50 EAF, 0 MT) plus fixture rows in schema
 * shapes for the other four work types; priority is composed
 * as fixture where the schema shape carries none (D3).
 * Identifiers, names, kit memberships, location scopes, and
 * shortfall standings are asserted against the registers of
 * record by the trace harness (tools/test-matrix-t17.mjs).
 */
import type {
  MatrixCell,
  MatrixFixture,
  MatrixRow,
  VersionChange,
  WorkRow,
} from "./matrix";

const EAF_ROWS: readonly MatrixRow[] = [
  { id: "KIT-GM-1", name: "GM-1 (General Maintenance Toolkit)", kind: "kit", scopeItems: 199, kitString: "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')", locationId: null },
  { id: "KIT-GM-2", name: "GM-2 (General Maintenance Toolkit)", kind: "kit", scopeItems: 199, kitString: "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')", locationId: null },
  { id: "KIT-DCP-F83", name: "DCP-F83 soil testing kit", kind: "kit", scopeItems: 20, kitString: "DCP-F83 soil testing kit (Kessler K-100 family)", locationId: null },
  { id: "KIT-VIPIR-L204", name: "VIPIR-L204 airfield lighting package", kind: "kit", scopeItems: 33, kitString: "VIPIR-L204 airfield lighting package", locationId: null },
  { id: "LOC-004", name: "Tool room", kind: "location", scopeItems: 448, kitString: null, locationId: "LOC-004" },
];

const EAF_CELLS: readonly MatrixCell[] = [
  C("KIT-GM-1", "issue", true, null, 1, 1, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-GM-1", "counts", true, null, 0, null, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-GM-1", "shortage", true, null, 16, 1, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-GM-1", "awp", true, null, 1, null, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-GM-1", "cannibalisation", true, null, 2, 3, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-GM-2", "issue", true, null, 0, 2, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-GM-2", "counts", true, null, 1, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-GM-2", "shortage", true, null, 1, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-GM-2", "awp", true, null, 1, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-GM-2", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
  C("KIT-DCP-F83", "issue", true, null, 1, 3, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-DCP-F83", "counts", true, null, 0, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-DCP-F83", "shortage", false, "No shortfall item stands in this centre's served scope.", 0, null, null, null),
  C("KIT-DCP-F83", "awp", false, "No AWP hold stands served with this centre as its scope.", 0, null, null, null),
  C("KIT-DCP-F83", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
  C("KIT-VIPIR-L204", "issue", true, null, 0, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-VIPIR-L204", "counts", true, null, 0, null, "T. Nguyen, Section Chief", "2026-12-10"),
  C("KIT-VIPIR-L204", "shortage", false, "No shortfall item stands in this centre's served scope.", 0, null, null, null),
  C("KIT-VIPIR-L204", "awp", false, "No AWP hold stands served with this centre as its scope.", 0, null, null, null),
  C("KIT-VIPIR-L204", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
  C("LOC-004", "issue", true, null, 1, 2, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-004", "counts", true, null, 1, 2, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-004", "shortage", true, null, 20, 3, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-004", "awp", true, null, 1, null, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-004", "cannibalisation", true, null, 0, null, "J. Okafor, Maintenance Control", "2026-12-08"),
];

const EAF_WORK: readonly WorkRow[] = [
  W("SHF-001", "shortage", null, 1, "ROLLER ASSY, ENERGY ABS", "shortfalls (served register row)", "ITM-00002"),
  W("SHF-002", "shortage", null, 1, "ROLLER, ALUM, ENERGY ABSORBER", "shortfalls (served register row)", "ITM-00003"),
  W("SHF-003", "shortage", null, 1, "ROLLER ASSY, ALUM, STABZR", "shortfalls (served register row)", "ITM-00004"),
  W("SHF-004", "shortage", null, 3, "Quick-Connect Pin (pins with clips)", "shortfalls (served register row)", null),
  W("SHF-005", "shortage", null, 3, "Quick-Connect Pin (pins with clips)", "shortfalls (served register row)", null),
  W("SHF-006", "shortage", null, 3, "Cone Adapters", "shortfalls (served register row)", null),
  W("SHF-007", "shortage", null, 3, "Cone Adapters", "shortfalls (served register row)", null),
  W("SHF-008", "shortage", null, 3, "Upper Attachment (scale holder, upper)", "shortfalls (served register row)", null),
  W("SHF-009", "shortage", null, 3, "L-Shape Screwdriver", "shortfalls (served register row)", null),
  W("SHF-010", "shortage", null, 3, "Disposable Cones", "shortfalls (served register row)", null),
  W("SHF-011", "shortage", "KIT-GM-2", 3, "6” Phillips Screwdriver", "shortfalls (served register row)", "ITM-01256"),
  W("SHF-012", "shortage", "KIT-GM-1", 3, "6” Phillips Screwdriver", "shortfalls (served register row)", "ITM-01447"),
  W("SHF-013", "shortage", "KIT-GM-1", 3, "Black Eye-Pro", "shortfalls (served register row)", "ITM-01457"),
  W("SHF-014", "shortage", "KIT-GM-1", 3, "7” 3/4” Chisel", "shortfalls (served register row)", "ITM-01464"),
  W("SHF-015", "shortage", "KIT-GM-1", 3, "Williams 4-3/4” 1/8” Punch", "shortfalls (served register row)", "ITM-01467"),
  W("SHF-016", "shortage", "KIT-GM-1", 3, "Williams 5” 3/8” Punch", "shortfalls (served register row)", "ITM-01468"),
  W("SHF-017", "shortage", "KIT-GM-1", 3, "9-3/4” 1/32” File Rod", "shortfalls (served register row)", "ITM-01469"),
  W("SHF-018", "shortage", "KIT-GM-1", 3, "12” 5/8” Triangular File", "shortfalls (served register row)", "ITM-01471"),
  W("SHF-019", "shortage", "KIT-GM-1", 3, "Leatherman Case with Multi-tool", "shortfalls (served register row)", "ITM-01473"),
  W("SHF-020", "shortage", "KIT-GM-1", 3, "Tan Blue-Point File Handles", "shortfalls (served register row)", "ITM-01476"),
  W("SHF-021", "shortage", "KIT-GM-1", 3, "Blue-Point Adjustable Hook Spanner Wrench", "shortfalls (served register row)", "ITM-01478"),
  W("SHF-022", "shortage", "KIT-GM-1", 3, "Red 6” Adjustable Wrench", "shortfalls (served register row)", "ITM-01484"),
  W("SHF-023", "shortage", "KIT-GM-1", 3, "1/2” 9/16” Wrench", "shortfalls (served register row)", "ITM-01496"),
  W("SHF-024", "shortage", "KIT-GM-1", 3, "1/2” 1/2” Combo Ratchet Wrench", "shortfalls (served register row)", "ITM-01504"),
  W("SHF-025", "shortage", "KIT-GM-1", 3, "17mm Combo Wrench", "shortfalls (served register row)", "ITM-01535"),
  W("SHF-026", "shortage", "KIT-GM-1", 3, "1/4” Drive 6” Extension", "shortfalls (served register row)", "ITM-01545"),
  W("SHF-027", "shortage", null, 3, "3/4” Drive 1-7/8”", "shortfalls (served register row)", "ITM-00989"),
  W("SHF-028", "shortage", null, 3, "3/4” Drive 3” Williams Socket Extension", "shortfalls (served register row)", "ITM-01109"),
  W("SHF-029", "shortage", null, 3, "7” Old Forge Chisel", "shortfalls (served register row)", "ITM-01153"),
  W("SHF-030", "shortage", "LOC-004", 3, "Sheave Installation Tool", "shortfalls (served register row)", "ITM-00845"),
  W("SHF-031", "shortage", "LOC-004", 3, "Sheave Shim", "shortfalls (served register row)", "ITM-00846"),
  W("SHF-032", "shortage", "LOC-004", 2, "Hydraulic Fluid Royco 782", "shortfalls (served register row)", "ITM-00800"),
  W("SHF-033", "shortage", "LOC-004", 2, "Degreaser (Grisolve PEG-2/Impact)", "shortfalls (served register row)", "ITM-00801"),
  W("SHF-034", "shortage", "LOC-004", 2, "Solid Film Lubricant", "shortfalls (served register row)", "ITM-00802"),
  W("SHF-035", "shortage", "LOC-004", 2, "Grease (MOBILE Grease 28)", "shortfalls (served register row)", "ITM-00803"),
  W("SHF-036", "shortage", "LOC-004", 2, "Thread Sealant, Pneumatic/Hydraulic Loctite", "shortfalls (served register row)", "ITM-00804"),
  W("SHF-037", "shortage", "LOC-004", 2, "Nitrogen (Pressurized bottle)", "shortfalls (served register row)", "ITM-00805"),
  W("SHF-038", "shortage", "LOC-004", 2, "Automatic Transmission ATF (GM CORP Dextron III)", "shortfalls (served register row)", "ITM-00806"),
  W("SHF-039", "shortage", "LOC-004", 2, "Antifreeze Type 1, Concentration B", "shortfalls (served register row)", "ITM-00807"),
  W("SHF-040", "shortage", "LOC-004", 2, "Green retaining Compound Locklite 609-31000-503", "shortfalls (served register row)", "ITM-00808"),
  W("SHF-041", "shortage", "LOC-004", 2, "Packing Preform MS29513-344", "shortfalls (served register row)", "ITM-00809"),
  W("SHF-042", "shortage", "LOC-004", 2, "Lubricating Oil OEA-10", "shortfalls (served register row)", "ITM-00810"),
  W("SHF-043", "shortage", "LOC-004", 2, "Gear Oil", "shortfalls (served register row)", "ITM-00811"),
  W("SHF-044", "shortage", "LOC-004", 2, "Rapid Curing Compound (Adhesive)", "shortfalls (served register row)", "ITM-00812"),
  W("SHF-045", "shortage", "LOC-004", 2, "Engine Oil 10W-30", "shortfalls (served register row)", "ITM-00813"),
  W("SHF-046", "shortage", "LOC-004", 2, "Hydraulic fluid", "shortfalls (served register row)", "ITM-00814"),
  W("SHF-047", "shortage", "LOC-004", 2, "Epoxy Polyamide Primer", "shortfalls (served register row)", "ITM-00815"),
  W("SHF-048", "shortage", "LOC-004", 2, "DOT 3 Brake Fluid", "shortfalls (served register row)", "ITM-00816"),
  W("SHF-049", "shortage", "LOC-004", 2, "Drum (55 Gal)", "shortfalls (served register row)", "ITM-00818"),
  W("SHF-050", "shortage", "KIT-GM-1", 3, "Pro-Hold 13-Count Allen Keys Set", "shortfalls (served register row)", "ITM-01720"),
  W("REQ-FIX-EAF-1", "issue", "KIT-GM-1", 1, "Requisition REQ-FIX-EAF-1", "requisitions (fixture row)", "ITM-01447"),
  W("REQ-FIX-EAF-2", "issue", "LOC-004", 2, "Requisition REQ-FIX-EAF-2", "requisitions (fixture row)", "ITM-00800"),
  W("REQ-FIX-EAF-3", "issue", "KIT-DCP-F83", 3, "Requisition REQ-FIX-EAF-3", "requisitions (fixture row)", "ITM-00747"),
  W("CS-FIX-EAF-T17", "counts", "KIT-GM-2", 2, "Count session CS-FIX-EAF-T17", "count_sessions (fixture row)", null),
  W("CS-FIX-EAF-T17B", "counts", "LOC-004", 3, "Count session CS-FIX-EAF-T17B", "count_sessions (fixture row)", null),
  W("AWP-FIX-EAF-1", "awp", "KIT-GM-1", 1, "AWP hold AWP-FIX-EAF-1", "awp_holds (fixture row)", "ITM-01447"),
  W("AWP-FIX-EAF-2", "awp", "LOC-004", 2, "AWP hold AWP-FIX-EAF-2", "awp_holds (fixture row)", "ITM-00800"),
  W("AWP-FIX-EAF-3", "awp", "KIT-GM-2", 3, "AWP hold AWP-FIX-EAF-3", "awp_holds (fixture row)", "ITM-01256"),
  W("CANN-FIX-EAF-1", "cannibalisation", "KIT-GM-1", 1, "Cannibalisation CANN-FIX-EAF-1", "cannibalizations (fixture row)", "ITM-01447"),
  W("CANN-FIX-EAF-2", "cannibalisation", "KIT-GM-1", 3, "Cannibalisation CANN-FIX-EAF-2", "cannibalizations (fixture row)", "ITM-01447"),
];

const EAF_HISTORY: readonly VersionChange[] = [
  { seq: 1, author: "R. Alvarez, Maintenance Control", date: "2026-12-09", rowId: "KIT-DCP-F83", workType: "issue", old: 4, new: 3 },
  { seq: 2, author: "J. Okafor, Maintenance Control", date: "2026-12-12", rowId: "LOC-004", workType: "counts", old: 3, new: 2 },
  { seq: 3, author: "T. Nguyen, Section Chief", date: "2026-12-15", rowId: "KIT-VIPIR-L204", workType: "issue", old: 2, new: null },
];

const EAF_FIXTURE: MatrixFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  rows: EAF_ROWS,
  cells: EAF_CELLS,
  work: EAF_WORK,
  history: EAF_HISTORY,
  registerCounts: { items: 1727, shortfalls: 50, brands: 71, locations: 49 },
  coverage: { registerItems: 1727, shortfallRowsServed: 50, rowsInExtract: 5, cellsInExtract: 25, workRowsInExtract: 60 },
};

const MT_ROWS: readonly MatrixRow[] = [
  { id: "KIT-MT-BII", name: "HMMWV BII/COEI set", kind: "kit", scopeItems: 20, kitString: "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)", locationId: null },
  { id: "KIT-MT-24P", name: "HMMWV repair parts set", kind: "kit", scopeItems: 45, kitString: "HMMWV M998 series — TM 9-2320-280-24P", locationId: null },
  { id: "LOC-MT-002", name: "Maintenance bay 1", kind: "location", scopeItems: 0, kitString: null, locationId: "LOC-MT-002" },
  { id: "LOC-MT-010", name: "Vehicle stowage — HMMWV BII", kind: "location", scopeItems: 20, kitString: null, locationId: "LOC-MT-010" },
];

const MT_CELLS: readonly MatrixCell[] = [
  C("KIT-MT-BII", "issue", true, null, 1, 1, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-MT-BII", "counts", true, null, 1, null, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("KIT-MT-BII", "shortage", false, "No shortfall item stands in this centre's served scope.", 0, null, null, null),
  C("KIT-MT-BII", "awp", false, "No AWP hold stands served with this centre as its scope.", 0, null, null, null),
  C("KIT-MT-BII", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
  C("KIT-MT-24P", "issue", true, null, 0, 2, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-MT-24P", "counts", true, null, 0, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-MT-24P", "shortage", false, "No shortfall item stands in this centre's served scope.", 0, null, null, null),
  C("KIT-MT-24P", "awp", true, null, 1, null, "R. Alvarez, Maintenance Control", "2026-12-09"),
  C("KIT-MT-24P", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
  C("LOC-MT-002", "issue", false, "No item stands in this centre's served scope; Issue support acts on items in scope.", 0, null, null, null),
  C("LOC-MT-002", "counts", false, "No item stands in this centre's served scope; Counts acts on items in scope.", 0, null, null, null),
  C("LOC-MT-002", "shortage", false, "No shortfall item stands in this centre's served scope.", 0, null, null, null),
  C("LOC-MT-002", "awp", true, null, 1, null, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-MT-002", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
  C("LOC-MT-010", "issue", true, null, 1, 3, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-MT-010", "counts", true, null, 1, 2, "J. Okafor, Maintenance Control", "2026-12-08"),
  C("LOC-MT-010", "shortage", false, "No shortfall item stands in this centre's served scope.", 0, null, null, null),
  C("LOC-MT-010", "awp", false, "No AWP hold stands served with this centre as its scope.", 0, null, null, null),
  C("LOC-MT-010", "cannibalisation", false, "No cannibalisation record stands served with a donor item in this centre's scope.", 0, null, null, null),
];

const MT_WORK: readonly WorkRow[] = [
  W("REQ-FIX-MT-1", "issue", "KIT-MT-BII", 1, "Requisition REQ-FIX-MT-1", "requisitions (fixture row)", "MT-00048"),
  W("REQ-FIX-MT-2", "issue", "LOC-MT-010", 2, "Requisition REQ-FIX-MT-2", "requisitions (fixture row)", null),
  W("CS-FIX-MT-T17", "counts", "LOC-MT-010", 2, "Count session CS-FIX-MT-T17", "count_sessions (fixture row)", null),
  W("CS-FIX-MT-T17B", "counts", "KIT-MT-BII", 3, "Count session CS-FIX-MT-T17B", "count_sessions (fixture row)", null),
  W("AWP-FIX-MT-1", "awp", "LOC-MT-002", 1, "AWP hold AWP-FIX-MT-1", "awp_holds (fixture row)", "MT-00003"),
  W("AWP-FIX-MT-2", "awp", "KIT-MT-24P", 2, "AWP hold AWP-FIX-MT-2", "awp_holds (fixture row)", "MT-00003"),
];

const MT_HISTORY: readonly VersionChange[] = [
  { seq: 1, author: "J. Okafor, Maintenance Control", date: "2026-12-12", rowId: "LOC-MT-010", workType: "counts", old: 4, new: 2 },
  { seq: 2, author: "R. Alvarez, Maintenance Control", date: "2026-12-15", rowId: "KIT-MT-24P", workType: "issue", old: 3, new: 2 },
];

const MT_FIXTURE: MatrixFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  rows: MT_ROWS,
  cells: MT_CELLS,
  work: MT_WORK,
  history: MT_HISTORY,
  registerCounts: { items: 80, shortfalls: 0, brands: 2, locations: 10 },
  coverage: { registerItems: 80, shortfallRowsServed: 0, rowsInExtract: 4, cellsInExtract: 20, workRowsInExtract: 6 },
};

/** Cell literal in the extract's field order. */
function C(
  rowId: string,
  workType: MatrixCell["workType"],
  capable: boolean,
  ground: string | null,
  openWork: number,
  value: number | null,
  author: string | null,
  date: string | null,
): MatrixCell {
  return { rowId, workType, capable, ground, openWork, value, author, date };
}

/** Work-row literal in the extract's field order. */
function W(
  id: string,
  workType: WorkRow["workType"],
  rowId: string | null,
  priority: number | null,
  label: string,
  shape: string,
  itemId: string | null,
): WorkRow {
  return { id, workType, rowId, priority, state: "open", label, shape, itemId };
}

export const MATRIX_FIXTURES: Record<"eaf" | "motor_t", MatrixFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};
