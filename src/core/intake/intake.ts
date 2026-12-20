/**
 * T25 Transcription Intake (rebase plan step 6, lane B): the
 * propose-and-confirm intake over a fixture reading, re-landed
 * on GC4's layer.
 *
 * The loop form, from the theme record as amended by the
 * downtime evidence (dossier section 6; downtime plan D-4):
 *
 * - Period-first, not artifact-first. Every proposal belongs
 *   to a declared period that opens before any intake act and
 *   closes on a reconciliation. The period record stands
 *   first on the surface; no loose artifact is intaken.
 * - Published form layouts are the reading contract: the
 *   sheet artifact composes against the published count-sheet
 *   layout (reserved identifier block, one row per line, one
 *   count cell per row), and the period's identifiers are
 *   pre-keyed from its reserved block, so a proposal arrives
 *   with an identifier to match verbatim.
 * - Segregation (OC-D2): the confirmer is never the action's
 *   originator, and a leg is confirmed by its own side. An
 *   act that breaks the rule is refused, not recorded.
 * - Machine reading lands as proposals, never as counts.
 *   Confirmation works a risk-ordered queue (risk class, then
 *   confidence), not sheet order. A blank confirmed as blank
 *   lands as not counted; an illegible cell lands as
 *   illegible, a value carrying no count. Validation is
 *   verbatim: a proposal that merges or normalizes register
 *   rows is rejected with its ground. Two differing readings
 *   stand as a disagreement until a named human disposition
 *   joins them. Pasted notes propose for mentioned rows only.
 * - Provenance is full-chain: every landed record carries
 *   counter, artifact, reading instrument, and confirmer.
 *
 * Writes: the intake's records land only through the
 * persistence contract's sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * period's MOS namespace. No record write touches a
 * browser-local side store beside the records pack.
 *
 * The data leg is a fixture reading over real register
 * items, in the round 12 lane L12.2 composition: the
 * registers serve no count-session rows in either starter
 * population, so the sessions, artifacts, and proposals
 * stand composed over register rows whose identifiers,
 * names, part numbers, and NSNs are taken from the register
 * and asserted by the trace harness (tools/test-intake-t25.mjs).
 * The reading instrument itself is not built here; the
 * surface begins where a reading exists.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type IntakePopulation = "eaf" | "motor_t";
export type LegSide = "maintenance" | "material";

export type ProposalKind =
  | "count"
  | "blank"
  | "illegible"
  | "disagreement"
  | "merge";

export type ProposalStanding =
  | "proposed"
  | "confirmed"
  | "rejected"
  | "disagreed"
  | "dispositioned"
  | "conflicted";

export interface IntakePeriod {
  id: string;
  mosId: string;
  population: IntakePopulation;
  /** The authority that declared the period (DT-1). */
  openedBy: string;
  openedOn: string;
  periodClass: string;
  sessionId: string;
  /** The served session scope, as served; the intake designs none. */
  sessionScope: string;
  /** The originator of the period's actions: the counter. */
  counter: string;
  /** The side that took the count; confirmations come from this side, never from the counter. */
  leg: LegSide;
  /** The period's reserved identifier block (OC-D1), stated on its face. */
  reservedBlock: string;
  reservedRange: readonly [number, number];
}

export interface IntakeArtifact {
  id: string;
  kind: "photographed count sheet" | "pasted notes text";
  /** The published form layout the reading composes against. */
  formLayout: string;
  readingInstrument: string;
  /** The period-minted form serial, from the period's reserved block. */
  formSerial: string | null;
  /** Notes artifacts only: the rows the text mentions. */
  mentions: readonly string[];
}

export interface IntakeProposal {
  id: string;
  artifactId: string;
  itemId: string;
  itemName: string;
  /** As served by the register; null stands unstated, never filled. */
  registerPartNumber: string | null;
  nsn: string | null;
  kind: ProposalKind;
  /** The read value for a count proposal; null for blank and illegible. */
  value: number | null;
  /** The second reading, on a disagreement proposal only. */
  secondValue: number | null;
  confidence: number;
  /** The proposal's region of the source artifact. */
  region: string;
  /** Sheet order within its artifact; the queue never works in this order. */
  sheetRow: number | null;
  /** Consequence as a stated standing from served facts; no numeric weight is composed. */
  consequence: string;
  /** A merge proposal only: the two register rows it would merge. */
  mergeItemIds?: readonly [string, string];
  /** A merge proposal only: the single identifier it would land both rows under. */
  proposedIdentifier?: string;
  /** The identifier as written on the artifact, where it differs from the register's served form. */
  identifierAsWritten?: string;
}

export interface Provenance {
  counter: string;
  artifactId: string;
  readingInstrument: string;
  confirmer: string;
}

export interface LandedEntry {
  proposalId: string;
  itemId: string;
  sessionId: string;
  standing: "counted" | "not-counted" | "illegible";
  /** The landed count; null where the standing carries no count. */
  value: number | null;
  provenance: Provenance;
  /** On a dispositioned disagreement: the reading the disposition posted. */
  dispositionedReading?: number;
}

export interface IntakeFixture {
  period: IntakePeriod;
  artifacts: readonly IntakeArtifact[];
  proposals: readonly IntakeProposal[];
}

export interface IntakeState {
  period: IntakePeriod;
  periodStatus: "open" | "closed";
  artifacts: readonly IntakeArtifact[];
  proposals: readonly IntakeProposal[];
  standings: Record<string, ProposalStanding>;
  landed: LandedEntry[];
  /** Rejection grounds, standing per rejected proposal. */
  rejections: Record<string, string>;
  reconciliation: IntakeReconciliation | null;
}

export interface IntakeReconciliation {
  attestedBy: string;
  landed: number;
  confirmed: number;
  dispositioned: number;
  rejected: number;
  conflicted: number;
  unworked: string[];
}

// ------------------------------------------------------------------
// Fixture readings, composed over real register rows (L12.2 form).
// ------------------------------------------------------------------

const SHEET_LAYOUT =
  "Published count-sheet layout: reserved identifier block, one row per line, one count cell per row";

const EAF_FIXTURE: IntakeFixture = {
  period: {
    id: "PER-EAF-T25",
    mosId: "EAF-7011",
    population: "eaf",
    openedBy: "Maintenance Control",
    openedOn: "2026-12-18",
    periodClass: "Declared downtime period, paper trail",
    sessionId: "CS-FIX-EAF-T25",
    sessionScope: "location LOC-004 Tool room",
    counter: "Tool Room Custodian",
    leg: "maintenance",
    reservedBlock: "Contingency serials 900-999; this work center's range 940-959",
    reservedRange: [940, 959],
  },
  artifacts: [
    {
      id: "ART-FIX-EAF-T25",
      kind: "photographed count sheet",
      formLayout: SHEET_LAYOUT,
      readingInstrument: "Fixture reading R-FIX-EAF-T25",
      formSerial: "DT-947",
      mentions: [],
    },
    {
      id: "ART-FIX-EAF-T25-N",
      kind: "pasted notes text",
      formLayout: "Notes text, presence-only: proposals cover mentioned rows only",
      readingInstrument: "Fixture reading R-FIX-EAF-T25",
      formSerial: null,
      mentions: ["ITM-00835", "ITM-00837"],
    },
  ],
  proposals: [
    {
      id: "P-EAF-1", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00838",
      itemName: "O-RING", registerPartNumber: "MS29513-344", nsn: "5331-00-390-7910",
      kind: "count", value: 85, secondValue: null, confidence: 0.58,
      identifierAsWritten: "MS9513-344",
      region: "sheet row 1, count cell", sheetRow: 1,
      consequence: "Identifier as written on the sheet stands MS9513-344 against the register's MS29513-344: a verbatim match is owed, not a correction",
    },
    {
      id: "P-EAF-2", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00846",
      itemName: "Sheave Shim", registerPartNumber: "3595AS635-1", nsn: null,
      kind: "count", value: 1, secondValue: null, confidence: 0.66,
      region: "sheet row 2, count cell", sheetRow: 2,
      consequence: "Shortfall SHF-031 stands on the item",
    },
    {
      id: "P-EAF-3", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00827",
      itemName: "O-RING", registerPartNumber: "MS29513-344", nsn: "5331003907910",
      kind: "count", value: 79, secondValue: null, confidence: 0.97,
      region: "sheet row 3, count cell", sheetRow: 3,
      consequence: "High-confidence reading; the queue's tail",
    },
    {
      id: "P-EAF-4", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00831",
      itemName: "PLAIN ENCASED SEAL", registerPartNumber: null, nsn: "5330016894834",
      kind: "disagreement", value: 47, secondValue: 41, confidence: 0.35,
      region: "sheet row 4, count cell", sheetRow: 4,
      consequence: "Two readings stand on one cell: 47 and 41",
    },
    {
      id: "P-EAF-5", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00835",
      itemName: "FUNNEL", registerPartNumber: null, nsn: "7240004049793",
      kind: "blank", value: null, secondValue: null, confidence: 0.44,
      region: "sheet row 5, count cell", sheetRow: 5,
      consequence: "Blank is the value naive transcription fills",
    },
    {
      id: "P-EAF-6", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00837",
      itemName: "GREASE GUN, PISTOL GRIP (Legacy Manufacturing Workforce L1320)",
      registerPartNumber: "L1320", nsn: null,
      kind: "count", value: 51, secondValue: null, confidence: 0.93,
      region: "sheet row 6, count cell", sheetRow: 6,
      consequence: "High-confidence reading; the queue's tail",
    },
    {
      id: "P-EAF-7", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00843",
      itemName: "CAN, MILITARY", registerPartNumber: "05482P", nsn: "7240-01-337-5269",
      kind: "illegible", value: null, secondValue: null, confidence: 0.12,
      region: "sheet row 7, count cell", sheetRow: 7,
      consequence: "The cell cannot be read; illegible is a value, not a failure",
    },
    {
      id: "P-EAF-8", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00844",
      itemName: "Deutz Air Cleaner Filter, used", registerPartNumber: "31000-584", nsn: null,
      kind: "count", value: 1, secondValue: null, confidence: 0.88,
      region: "sheet row 8, count cell", sheetRow: 8,
      consequence: "High-confidence reading; the queue's tail",
    },
    {
      id: "P-EAF-9", artifactId: "ART-FIX-EAF-T25", itemId: "ITM-00838",
      itemName: "O-RING / Sheave Shim (as read)", registerPartNumber: "MS29513-344",
      nsn: "5331-00-390-7910",
      kind: "merge", value: null, secondValue: null, confidence: 0.22,
      region: "sheet rows 1-2, identifier cells", sheetRow: null,
      consequence: "Register rows at stake: the reading would land two register rows under one identifier",
      mergeItemIds: ["ITM-00838", "ITM-00846"],
      proposedIdentifier: "3595AS635-1",
    },
    {
      id: "P-EAF-N1", artifactId: "ART-FIX-EAF-T25-N", itemId: "ITM-00835",
      itemName: "FUNNEL", registerPartNumber: null, nsn: "7240004049793",
      kind: "blank", value: null, secondValue: null, confidence: 0.5,
      region: "notes text, the Funnel mention", sheetRow: null,
      consequence: "Blank is the value naive transcription fills",
    },
    {
      id: "P-EAF-N2", artifactId: "ART-FIX-EAF-T25-N", itemId: "ITM-00837",
      itemName: "GREASE GUN, PISTOL GRIP (Legacy Manufacturing Workforce L1320)",
      registerPartNumber: "L1320", nsn: null,
      kind: "count", value: 51, secondValue: null, confidence: 0.9,
      region: "notes text, the Grease Gun mention", sheetRow: null,
      consequence: "Mentioned in the notes text; unmentioned rows carry no notes proposal",
    },
  ],
};

const MT_FIXTURE: IntakeFixture = {
  period: {
    id: "PER-MT-T25",
    mosId: "MOTOR-T-3521-3531",
    population: "motor_t",
    openedBy: "Maintenance Control",
    openedOn: "2026-12-18",
    periodClass: "Declared downtime period, paper trail",
    sessionId: "CS-FIX-MT-T25",
    sessionScope: "kit KIT-MT-BII, vehicle stowage LOC-MT-010",
    counter: "Motor Transport Maintainer",
    leg: "maintenance",
    reservedBlock: "Contingency serials 900-999; this work center's range 940-959",
    reservedRange: [940, 959],
  },
  artifacts: [
    {
      id: "ART-FIX-MT-T25",
      kind: "photographed count sheet",
      formLayout: SHEET_LAYOUT,
      readingInstrument: "Fixture reading R-FIX-MT-T25",
      formSerial: "DT-952",
      mentions: [],
    },
    {
      id: "ART-FIX-MT-T25-N",
      kind: "pasted notes text",
      formLayout: "Notes text, presence-only: proposals cover mentioned rows only",
      readingInstrument: "Fixture reading R-FIX-MT-T25",
      formSerial: null,
      mentions: ["MT-00056"],
    },
  ],
  proposals: [
    {
      id: "P-MT-1", artifactId: "ART-FIX-MT-T25", itemId: "MT-00066",
      itemName: "TM 9-2320-280-10 (OPERATOR'S MANUAL, IN PAMPHLET BAG)",
      registerPartNumber: null, nsn: null,
      kind: "count", value: 1, secondValue: null, confidence: 0.95,
      region: "sheet row 1, count cell", sheetRow: 1,
      consequence: "The register row states no part number; unstated stands unstated",
    },
    {
      id: "P-MT-2", artifactId: "ART-FIX-MT-T25", itemId: "MT-00053",
      itemName: "EXTINGUISHER,FIRE", registerPartNumber: "12255633-1",
      nsn: "4210-01-149-1356",
      kind: "blank", value: null, secondValue: null, confidence: 0.41,
      region: "sheet row 2, count cell", sheetRow: 2,
      consequence: "Blank is the value naive transcription fills",
    },
    {
      id: "P-MT-3", artifactId: "ART-FIX-MT-T25", itemId: "MT-00057",
      itemName: "JACK,SCISSORS,HAND", registerPartNumber: "11640481",
      nsn: "5120-00-106-7598",
      kind: "illegible", value: null, secondValue: null, confidence: 0.1,
      region: "sheet row 3, count cell", sheetRow: 3,
      consequence: "The cell cannot be read; illegible is a value, not a failure",
    },
    {
      id: "P-MT-4", artifactId: "ART-FIX-MT-T25", itemId: "MT-00063",
      itemName: "SCREWDRIVER,CROSS TIP", registerPartNumber: "11655777-12",
      nsn: "5120-00-234-8913",
      kind: "disagreement", value: 1, secondValue: 2, confidence: 0.3,
      region: "sheet row 4, count cell", sheetRow: 4,
      consequence: "Two readings stand on one cell: 1 and 2",
    },
    {
      id: "P-MT-5", artifactId: "ART-FIX-MT-T25", itemId: "MT-00054",
      itemName: "FIRST AID KIT,GENERAL PURPOSE", registerPartNumber: "11677011",
      nsn: "6545-00-922-1200",
      kind: "count", value: 1, secondValue: null, confidence: 0.9,
      region: "sheet row 5, count cell", sheetRow: 5,
      consequence: "High-confidence reading; the queue's tail",
    },
    {
      id: "P-MT-6", artifactId: "ART-FIX-MT-T25", itemId: "MT-00060",
      itemName: "AX,HAND", registerPartNumber: "595-010", nsn: "5110-01-416-7827",
      kind: "count", value: 1, secondValue: null, confidence: 0.86,
      region: "sheet row 6, count cell", sheetRow: 6,
      consequence: "High-confidence reading; the queue's tail",
    },
    {
      id: "P-MT-N1", artifactId: "ART-FIX-MT-T25-N", itemId: "MT-00056",
      itemName: "HANDLE,JACK", registerPartNumber: "12255298",
      nsn: "5120-01-032-6042",
      kind: "count", value: 1, secondValue: null, confidence: 0.72,
      region: "notes text, the Jack Handle mention", sheetRow: null,
      consequence: "Mentioned in the notes text; the sheet does not carry this line",
    },
  ],
};

export const INTAKE_FIXTURES: Record<IntakePopulation, IntakeFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// The queue: risk order, recomputed from the proposals' own facts.
// ------------------------------------------------------------------

/** Risk class per proposal kind and confidence (D1 form, as
 * accepted at C12: consequence stands as a stated standing per
 * proposal, not a composed numeric weight). */
export function riskClass(p: IntakeProposal): number {
  switch (p.kind) {
    case "merge":
      return 0;
    case "disagreement":
      return 1;
    case "illegible":
      return 2;
    case "blank":
      return 3;
    case "count":
      return p.confidence < 0.7 ? 4 : 5;
  }
}

export function riskOrder(proposals: readonly IntakeProposal[]): IntakeProposal[] {
  return [...proposals].sort(
    (a, b) =>
      riskClass(a) - riskClass(b) ||
      a.confidence - b.confidence ||
      a.id.localeCompare(b.id),
  );
}

// ------------------------------------------------------------------
// State and acts. Every act is a pure transition; the surface
// persists the resulting state through persistIntake below.
// ------------------------------------------------------------------

export function initialIntakeState(fixture: IntakeFixture): IntakeState {
  const standings: Record<string, ProposalStanding> = {};
  for (const p of fixture.proposals) {
    standings[p.id] = p.kind === "disagreement" ? "disagreed" : "proposed";
  }
  return {
    period: fixture.period,
    periodStatus: "open",
    artifacts: fixture.artifacts,
    proposals: fixture.proposals,
    standings,
    landed: [],
    rejections: {},
    reconciliation: null,
  };
}

export interface ActResult {
  state: IntakeState;
  /** The refusal ground, when the act was refused and nothing landed. */
  refusal: string | null;
  /** The entry the act landed, when one landed. */
  landed: LandedEntry | null;
}

function refusal(state: IntakeState, ground: string): ActResult {
  return { state, refusal: ground, landed: null };
}

function proposalOf(state: IntakeState, proposalId: string): IntakeProposal {
  const p = state.proposals.find((x) => x.id === proposalId);
  if (!p) throw new Error(`unknown proposal ${proposalId}`);
  return p;
}

function artifactOf(state: IntakeState, artifactId: string): IntakeArtifact {
  const a = state.artifacts.find((x) => x.id === artifactId);
  if (!a) throw new Error(`unknown artifact ${artifactId}`);
  return a;
}

/** The segregation rule (OC-D2), checked before any landing:
 * the confirmer is never the period's originator, and the
 * confirming side is the proposal leg's own side. */
export function segregationRefusal(
  state: IntakeState,
  confirmer: string,
  confirmerSide: LegSide,
): string | null {
  if (confirmer === state.period.counter) {
    return (
      `Segregation: ${confirmer} originated this period's actions as its counter; ` +
      "the confirmer is never the action's originator (OC-D2)"
    );
  }
  if (confirmerSide !== state.period.leg) {
    return (
      `Segregation: this period's leg is ${state.period.leg}; its entries are ` +
      `confirmed by their own side, not by the ${confirmerSide} side (OC-D2)`
    );
  }
  return null;
}

/** DC-1: a period-minted identifier stands in the period's
 * reserved block, checked before any proposal in the period
 * can land. */
export function reservedIdentifierRefusal(
  period: IntakePeriod,
  formSerial: string,
): string | null {
  const m = /^DT-(\d+)$/.exec(formSerial);
  if (!m) {
    return `Identifier ${formSerial} is not in the period's reserved-block form`;
  }
  const n = Number(m[1]);
  const [lo, hi] = period.reservedRange;
  if (n < lo || n > hi) {
    return (
      `Identifier ${formSerial} stands outside the period's reserved block ` +
      `(${lo}-${hi}); a collision with a system-minted identifier is refused, not renumbered (DC-1)`
    );
  }
  return null;
}

function provenanceOf(
  state: IntakeState,
  p: IntakeProposal,
  confirmer: string,
): Provenance {
  return {
    counter: state.period.counter,
    artifactId: p.artifactId,
    readingInstrument: artifactOf(state, p.artifactId).readingInstrument,
    confirmer,
  };
}

function land(
  state: IntakeState,
  p: IntakeProposal,
  standing: LandedEntry["standing"],
  value: number | null,
  confirmer: string,
  as: ProposalStanding,
  dispositionedReading?: number,
): ActResult {
  // DC-2, bounded to counted landings: a second counted
  // landing for a subject that already stands counted is a
  // conflict joining both records, never an overwrite, never
  // a skip. The proposal stands conflicted; the incumbent
  // landed entry stands untouched. A not-counted or illegible
  // landing states no count, so a sheet reading and a notes
  // reading of one line can each land their standing without
  // stating two counts for the subject.
  if (
    standing === "counted" &&
    state.landed.some((e) => e.itemId === p.itemId && e.standing === "counted")
  ) {
    return {
      state: {
        ...state,
        standings: { ...state.standings, [p.id]: "conflicted" },
      },
      refusal:
        `Twin record: ${p.itemId} already stands landed in this period; ` +
        "the proposal stands as a conflict joining both records, dispositioned on the period record (DC-2)",
      landed: null,
    };
  }
  const entry: LandedEntry = {
    proposalId: p.id,
    itemId: p.itemId,
    sessionId: state.period.sessionId,
    standing,
    value,
    provenance: provenanceOf(state, p, confirmer),
    ...(dispositionedReading !== undefined ? { dispositionedReading } : {}),
  };
  return {
    state: {
      ...state,
      standings: { ...state.standings, [p.id]: as },
      landed: [...state.landed, entry],
    },
    refusal: null,
    landed: entry,
  };
}

/** Weighted interaction 1: confirmation in risk order. A count
 * lands as counted; a blank confirmed as blank lands as not
 * counted, carrying no count; an illegible cell confirmed as
 * such lands as illegible, carrying no value. A merge proposal
 * and a disagreement are not confirmable: each has its own act. */
export function confirmProposal(
  state: IntakeState,
  proposalId: string,
  confirmer: string,
  confirmerSide: LegSide,
): ActResult {
  if (state.periodStatus !== "open") return refusal(state, "The period stands closed");
  const seg = segregationRefusal(state, confirmer, confirmerSide);
  if (seg) return refusal(state, seg);
  const p = proposalOf(state, proposalId);
  const standing = state.standings[p.id];
  if (standing !== "proposed") {
    return refusal(state, `Proposal ${p.id} stands ${standing}; only a proposed reading can be confirmed`);
  }
  if (p.kind === "merge") {
    return refusal(
      state,
      "Verbatim: a proposal that merges register rows is rejected at intake, not confirmed",
    );
  }
  if (p.kind === "disagreement") {
    return refusal(
      state,
      "Two readings stand on this cell; neither is confirmed until a named disposition joins them",
    );
  }
  if (p.kind === "blank") return land(state, p, "not-counted", null, confirmer, "confirmed");
  if (p.kind === "illegible") return land(state, p, "illegible", null, confirmer, "confirmed");
  return land(state, p, "counted", p.value, confirmer, "confirmed");
}

/** Weighted interaction 2a: the verbatim rejection. The ground
 * names both register rows the reading would have merged; the
 * pair stands as two lines, each confirmable on its own line. */
export function rejectProposal(
  state: IntakeState,
  proposalId: string,
  confirmer: string,
  confirmerSide: LegSide,
): ActResult {
  if (state.periodStatus !== "open") return refusal(state, "The period stands closed");
  const seg = segregationRefusal(state, confirmer, confirmerSide);
  if (seg) return refusal(state, seg);
  const p = proposalOf(state, proposalId);
  if (p.kind !== "merge" || !p.mergeItemIds || !p.proposedIdentifier) {
    return refusal(state, `Proposal ${p.id} is not a merge proposal; the verbatim rejection prices merge and normalization proposals only`);
  }
  const [a, b] = p.mergeItemIds.map((id) => state.proposals.find((x) => x.itemId === id && x.kind !== "merge"));
  const ground =
    `Verbatim: a reading does not merge or normalize register rows. ` +
    `${a?.itemName ?? p.mergeItemIds[0]} (${p.mergeItemIds[0]}, as written ${a?.identifierAsWritten ?? a?.registerPartNumber ?? "unstated"} beside the register's ${a?.registerPartNumber ?? "unstated"}) ` +
    `and ${b?.itemName ?? p.mergeItemIds[1]} (${p.mergeItemIds[1]}, ${b?.registerPartNumber ?? "unstated"}) ` +
    `stand as two register rows; landing both under ${p.proposedIdentifier} is refused.`;
  return {
    state: {
      ...state,
      standings: { ...state.standings, [p.id]: "rejected" },
      rejections: { ...state.rejections, [p.id]: ground },
    },
    refusal: null,
    landed: null,
  };
}

/** Weighted interaction 2b: the disagreement disposition. Both
 * readings stand whole until this act; the disposition posts
 * the named reading as the session's discrepancy reading and
 * carries the disposition in its provenance. Neither reading
 * is averaged or silently preferred. */
export function dispositionDisagreement(
  state: IntakeState,
  proposalId: string,
  reading: "first" | "second",
  confirmer: string,
  confirmerSide: LegSide,
): ActResult {
  if (state.periodStatus !== "open") return refusal(state, "The period stands closed");
  const seg = segregationRefusal(state, confirmer, confirmerSide);
  if (seg) return refusal(state, seg);
  const p = proposalOf(state, proposalId);
  if (p.kind !== "disagreement" || state.standings[p.id] !== "disagreed") {
    return refusal(state, `Proposal ${p.id} does not stand as a disagreement`);
  }
  const value = reading === "first" ? p.value : p.secondValue;
  return land(state, p, "counted", value, confirmer, "dispositioned", value ?? undefined);
}

/** Weighted interaction 3: the close. Nothing lands by
 * default, by timeout, or by the queue emptying: unworked
 * proposals stand counted and named in the period's
 * reconciliation, and the period closes on that standing
 * (DT-5). The attester is never the period's counter. */
export function closeIntake(
  state: IntakeState,
  attestedBy: string,
): { state: IntakeState; reconciliation: IntakeReconciliation } {
  if (attestedBy === state.period.counter) {
    throw new Error(
      `Segregation: ${attestedBy} originated this period's actions; the closing attestation is not the originator's (OC-D2)`,
    );
  }
  const count = (s: ProposalStanding) =>
    Object.values(state.standings).filter((x) => x === s).length;
  const reconciliation: IntakeReconciliation = {
    attestedBy,
    landed: state.landed.length,
    confirmed: count("confirmed"),
    dispositioned: count("dispositioned"),
    rejected: count("rejected"),
    conflicted: count("conflicted"),
    unworked: state.proposals
      .filter((p) => state.standings[p.id] === "proposed" || state.standings[p.id] === "disagreed")
      .map((p) => p.id),
  };
  return {
    state: { ...state, periodStatus: "closed", reconciliation },
    reconciliation,
  };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

/** The intake's write descriptor, for the contract check: every
 * intake record write targets the storage adapter under its
 * own database name, carrying a record. */
export function intakeWriteDescriptor(): RecordWrite {
  return {
    act: "transcription intake landing",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface IntakeSnapshotState {
  period: IntakePeriod;
  periodStatus: "open" | "closed";
  standings: Record<string, ProposalStanding>;
  landed: LandedEntry[];
  rejections: Record<string, string>;
  reconciliation: IntakeReconciliation | null;
}

export function intakeSnapshotOf(state: IntakeState): IntakeSnapshotState {
  return {
    period: state.period,
    periodStatus: state.periodStatus,
    standings: state.standings,
    landed: state.landed,
    rejections: state.rejections,
    reconciliation: state.reconciliation,
  };
}

/** Restore a state from a persisted snapshot over the
 * period's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load.
 * The fixture's artifacts and proposals stand as composed;
 * the snapshot carries the period's moved standings. */
export function intakeStateFromSnapshot(fixture: IntakeFixture, snap: IntakeSnapshotState): IntakeState {
  return {
    period: snap.period ?? fixture.period,
    periodStatus: snap.periodStatus ?? "open",
    artifacts: fixture.artifacts,
    proposals: fixture.proposals,
    standings: snap.standings ?? {},
    landed: snap.landed ?? [],
    rejections: snap.rejections ?? {},
    reconciliation: snap.reconciliation ?? null,
  };
}

/**
 * The intake's only write: the period's record (its standings,
 * its landed entries with full-chain provenance, its
 * reconciliation) saved as a snapshot through the persistence
 * contract's sanctioned path, in the period's MOS namespace.
 * A snapshot from another namespace is refused by the
 * contract, as the round-trip harness proves at adapter level.
 */
export async function persistIntake(
  adapter: StorageAdapter,
  state: IntakeState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(intakeWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `intake-period:${state.period.id}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<IntakeSnapshotState>(
    adapter,
    {
      mosId: state.period.mosId,
      baseHash: `intake-period:${state.period.id}`,
      updatedAt: new Date().toISOString(),
      state: intakeSnapshotOf(state),
    },
    `intake-${state.period.id}`,
  );
}
