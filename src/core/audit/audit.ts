/**
 * T11 Audit Programme (rebase plan step 6, lane B3): the
 * audited programme as the surface — its exposure read from
 * its own records' provenance, and the finding drilled to the
 * records that carry it — re-landed on GC4's layer in the
 * round 11 lane L11.2 form, as graded at C11 (all priced
 * checks met; keeps: the programme-set home, the
 * exposure-class drill, the proxy-basis finding as one class,
 * the stated uncomputables, and the finding-set hand-off).
 *
 * This surface is not GC4's audit view: that view is a packet
 * generator (the FSMAO/CGRI inspector packet composed for
 * printing), a different behavior sharing the word, and both
 * stand (head-to-head audit, axis 6, item 6). This surface
 * reads programme standings; it generates no packet.
 *
 * The discipline, from the theme record:
 *
 * - The audit records nothing. No persona is offered an entry
 *   act on this surface — not the Auditor (read-only by the
 *   persona record) and not any operator passing through: a
 *   finding is evidenced and handed off, never corrected in
 *   place. The build is read-only in fact, not in label: no
 *   entry control stands anywhere on it, and this module
 *   carries no write act at all, so the persistence contract
 *   has no write to route here — the sanctioned path binds
 *   every write a surface makes, and this surface makes none.
 * - Every standing is computed in the build's data path from
 *   the records' own served fields, with the fields named
 *   beside the standing. A standing the fields cannot compute
 *   stands as not computable, with the empty field named,
 *   never as zero and never as a filled figure: the
 *   calibration standing (calibration_absences serves no
 *   rows) and the shortage need-date standing
 *   (shortfalls.need_date unpopulated) stand in that form.
 * - The hand-off carries exactly the drilled finding set, no
 *   record added or dropped, as a records export in the pack
 *   form.
 *
 * The bound standing on the face, in the contract backlog's
 * terms:
 *
 * - CB-SF11: no served programme-to-record linkage field
 *   stands on this base, so a per-programme exposure
 *   partition and Figure 10.31-2 member-level standings are
 *   not computable from served fields. Commitment 1 stands
 *   in its amended form (accepted at C11): the register
 *   exposure stands whole on the audit programme
 *   (PROG-AUDIT-1031), the remaining programmes stand on
 *   their own rows' provenance as served, and the Figure
 *   10.31-2 programmes stand as named members without
 *   individual counts. No count is invented to close the
 *   gap. The audit's per-programme read stands at register
 *   weight, not programme weight, until the linkage lands.
 * - CB-SF2 stands untouched: no order, transfer, or accept
 *   act is served or offered anywhere on this surface.
 *
 * The data leg: the record projection in auditRecords.ts,
 * generated from the registers of record — every item row's
 * provenance fields as served, whole populations, no row cut
 * or coerced — with the programme entities in the L11.2 form.
 * On this base the re-grounded packs carry no programme rows,
 * so a programme entity's own provenance fields stand not
 * stated where no served row carries them; the register
 * exposure the audit reads is computed from the item rows
 * themselves. The trace harness (tools/test-audit-t11.mjs)
 * recomputes every standing from the registers and asserts
 * equality.
 */

export type AuditPopulation = "eaf" | "motor_t";

export interface AuditRecord {
  id: string;
  name: string;
  basisClass: string;
  sourceRef: string;
  verificationStatus: string;
  settledBy: string;
  systemOrKit: string;
}

export interface AuditProgramme {
  id: string;
  name: string;
  governingReference: string;
  contents: string;
  /** The programme entity's own provenance, as served; null
   * where no served row carries the field on this base —
   * not stated, never filled. */
  basisClass: string | null;
  verificationStatus: string | null;
  settledBy: string | null;
  sourceRef: string | null;
  /** True for the audit programme carrying the register
   * exposure whole under CB-SF11's amended form. */
  carriesRegisterExposure: boolean;
  /** The Figure 10.31-2 audited programmes standing as named
   * members of this programme, without individual counts
   * (CB-SF11). */
  namedMembers: readonly string[];
}

export interface ShortfallSummary {
  rows: number;
  basisCounts: Readonly<Record<string, number>>;
  needDatePopulated: number;
  fieldCitation: string;
}

export interface AuditFixture {
  population: AuditPopulation;
  mosId: string;
  programmes: readonly AuditProgramme[];
  shortfalls: ShortfallSummary;
  /** calibration_absences rows served in this population. */
  calibrationAbsenceRows: number;
  registerSource: string;
}

export const SF11_BOUND =
  "No served field links item rows to programmes on this base (CB-SF11), so a per-programme exposure partition and Figure 10.31-2 member-level standings are not computable from served fields: the register exposure stands whole on PROG-AUDIT-1031, the remaining programmes stand on their own rows' provenance as served, and the Figure 10.31-2 programmes stand as named members without individual counts. The audit's per-programme read stands at register weight, not programme weight.";

const FIGURE_PROGRAMMES = [
  "1000 QA",
  "1200 FOD",
  "1300 Tool Control",
  "2000 METCAL",
  "2600 TD Compliance",
  "3700 Material Control",
] as const;

const EAF_FIXTURE: AuditFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  programmes: [
    {
      id: "PROG-AUDIT-1031",
      name: "EAF audit programmes (Figure 10.31-2)",
      governingReference: "NAMPSOP 10.31 Figure 10.31-2",
      contents: "The EAF work centre's audited programmes, named in Figure 10.31-2",
      basisClass: null,
      verificationStatus: null,
      settledBy: null,
      sourceRef: null,
      carriesRegisterExposure: true,
      namedMembers: FIGURE_PROGRAMMES,
    },
    {
      id: "PROG-MMP",
      name: "Monthly Maintenance Plan (MMP) board",
      governingReference: "NAMPSOP 10.31.4.7j",
      contents: "The Monthly Maintenance Plan board",
      basisClass: null,
      verificationStatus: null,
      settledBy: null,
      sourceRef: null,
      carriesRegisterExposure: false,
      namedMembers: [],
    },
    {
      id: "PROG-INDOCTRINATION",
      name: "EAF indoctrination programmes",
      governingReference: "NAMPSOP 10.31.3.1",
      contents: "The EAF indoctrination programmes",
      basisClass: null,
      verificationStatus: null,
      settledBy: null,
      sourceRef: null,
      carriesRegisterExposure: false,
      namedMembers: [],
    },
  ],
  shortfalls: {
    rows: 50,
    basisCounts: { held: 50 },
    needDatePopulated: 0,
    fieldCitation: "shortfalls.need_date",
  },
  calibrationAbsenceRows: 0,
  registerSource: "the EAF register of record (items and shortfalls as served)",
};

const MT_FIXTURE: AuditFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  programmes: [
    {
      id: "PROG-MT-PM",
      name: "PROG-MT-PM",
      governingReference: "Unit motor transport SOP (gated-side)",
      contents: "not stated",
      basisClass: null,
      verificationStatus: null,
      settledBy: null,
      sourceRef: null,
      carriesRegisterExposure: false,
      namedMembers: [],
    },
    {
      id: "PROG-MT-DISPATCH",
      name: "PROG-MT-DISPATCH",
      governingReference: "Unit motor transport SOP (gated-side)",
      contents: "not stated",
      basisClass: null,
      verificationStatus: null,
      settledBy: null,
      sourceRef: null,
      carriesRegisterExposure: false,
      namedMembers: [],
    },
  ],
  shortfalls: {
    rows: 0,
    basisCounts: {},
    needDatePopulated: 0,
    fieldCitation: "shortfalls.need_date",
  },
  calibrationAbsenceRows: 0,
  registerSource: "the Motor Transport pack register in this tree (packs/motor_t/assets/register/)",
};

export const AUDIT_FIXTURES: Record<AuditPopulation, AuditFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// Standings, computed from the records' own served fields,
// each carrying the field it is computed from.
// ------------------------------------------------------------------

export interface Standing {
  label: string;
  value: string;
  /** The served field the standing is computed from. */
  field: string;
}

function countBy(records: readonly AuditRecord[], pick: (r: AuditRecord) => string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const r of records) counts[pick(r)] = (counts[pick(r)] ?? 0) + 1;
  return counts;
}

/** The register exposure whole: counts by basis class and the
 * verification standing, computed from items.basis_class and
 * items.verification_status, with the all-provisional
 * standing stated whole, never smoothed. */
export function exposureStandings(records: readonly AuditRecord[]): Standing[] {
  const basis = countBy(records, (r) => r.basisClass);
  const ver = countBy(records, (r) => r.verificationStatus);
  const standings: Standing[] = [];
  for (const [cls, n] of Object.entries(basis).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    standings.push({ label: `Basis class ${cls}`, value: `${n} of ${records.length} rows`, field: "items.basis_class" });
  }
  for (const [st, n] of Object.entries(ver)) {
    standings.push({
      label: `Verification status ${st}`,
      value: `${st} ${n} of ${records.length} rows`,
      field: "items.verification_status",
    });
  }
  const settled = records.filter((r) => r.settledBy !== "").length;
  standings.push({ label: "Settled-by standing", value: `${settled} of ${records.length} rows`, field: "items.settled_by" });
  return standings;
}

export interface ExposureClass {
  id: string;
  label: string;
  field: string;
  records: readonly AuditRecord[];
}

/** The exposure classes of a population: one per basis class
 * and the verification class whole, each drilled to its
 * records. */
export function exposureClasses(records: readonly AuditRecord[]): ExposureClass[] {
  const classes: ExposureClass[] = [];
  const basis = countBy(records, (r) => r.basisClass);
  for (const cls of Object.keys(basis).sort((a, b) => basis[b] - basis[a] || a.localeCompare(b))) {
    classes.push({
      id: `basis-${cls}`,
      label: `Basis class ${cls}`,
      field: "items.basis_class",
      records: records.filter((r) => r.basisClass === cls),
    });
  }
  const ver = countBy(records, (r) => r.verificationStatus);
  for (const st of Object.keys(ver)) {
    classes.push({
      id: `verification-${st}`,
      label: `Verification status ${st}`,
      field: "items.verification_status",
      records: records.filter((r) => r.verificationStatus === st),
    });
  }
  return classes;
}

/** The proxy-basis finding as one class: the register's
 * proxy-basis rows, named by their own records. */
export function proxyClass(records: readonly AuditRecord[]): ExposureClass {
  return {
    id: "basis-proxy",
    label: "Basis class proxy",
    field: "items.basis_class",
    records: records.filter((r) => r.basisClass === "proxy"),
  };
}

/** The uncomputable standings, stated with their empty fields
 * named; no figure stands in their place. */
export function uncomputableStandings(fixture: AuditFixture): Standing[] {
  return [
    {
      label: "Calibration standing",
      value: `not computable on served fields — calibration_absences serves ${fixture.calibrationAbsenceRows} rows`,
      field: "calibration_absences",
    },
    {
      label: "Shortage need-date standing",
      value:
        fixture.shortfalls.rows === 0
          ? "not computable on served fields — no shortfall rows stand served in this population"
          : `not computable on served fields — shortfalls.need_date unpopulated on ${fixture.shortfalls.rows} of ${fixture.shortfalls.rows} shortfall rows`,
      field: "shortfalls.need_date",
    },
  ];
}

// ------------------------------------------------------------------
// The hand-off: the finding set carried out as a records
// export in the pack form, its contents equal to the drilled
// set, no record added or dropped.
// ------------------------------------------------------------------

export interface HandoffExport {
  pack_kind: "records-export";
  population: AuditPopulation;
  programme: string;
  exposureClass: string;
  field: string;
  recordCount: number;
  source: string;
  records: readonly AuditRecord[];
}

export function buildHandoff(
  fixture: AuditFixture,
  programmeId: string,
  cls: ExposureClass,
): HandoffExport {
  return {
    pack_kind: "records-export",
    population: fixture.population,
    programme: programmeId,
    exposureClass: cls.label,
    field: cls.field,
    recordCount: cls.records.length,
    source: fixture.registerSource,
    records: cls.records,
  };
}
