/**
 * T24 Logic Form (round 14, lane L14.4): the answer-generated
 * form — one priced enumeration, a container enumeration whose
 * shortage sections spawn per missing line, worked from its
 * first question — first build at lightweight weight on GC4's
 * layer, in the step-6 lane form.
 *
 * The discipline, from the theme record:
 *
 * - The form's logic stands as authored, dated data beside the
 *   form (FORM_LOGIC below), in this surface's record form.
 *   The guard its record prices: a relevance error silently
 *   deletes a section of reality, so the record of which
 *   sections stood is part of every submission
 *   (sectionsStood, carried on the record and stated on the
 *   submission). This lane builds one priced form, not an
 *   authoring tool; no authoring surface stands here.
 * - Questions present in authored order; which questions stand
 *   is a function of the answers (standingQuestions recomputes
 *   the path from FORM_LOGIC and the answers). One question,
 *   or one repeat instance, stands whole on the screen at a
 *   time; random access is deliberately impossible — the only
 *   forward act is answering the standing question, and return
 *   exists only to a question the submission gate names.
 * - A vanished question's data is not stored: when an answer
 *   makes a section cease to stand, its answers are dropped
 *   from the record in the same act (the "no" arm of the
 *   relevance fork stores nothing for the unspawned arm).
 * - Derived fields compute only from served or answered
 *   inputs; a derived value whose inputs are absent stands as
 *   non-computable on the face (null here), never as zero,
 *   and accepts no typed value (answerQuestion refuses a
 *   write to a derived field).
 * - Refusal is at the point of entry and at the gate: an
 *   out-of-pattern answer is refused at entry with the form's
 *   authored message and its value stands nowhere on the
 *   record; at submission the whole record is re-validated,
 *   and a record in a forbidden state is refused with the
 *   offending questions named, the operator returned to them.
 *   The corrected record submits and stands as submitted,
 *   distinct from its draft standing.
 *
 * Contract bounds standing on the build's face, in the
 * contract backlog's terms:
 *
 * - The submitted record lands through the served session and
 *   capture acts as their shapes allow on this base: every
 *   write goes through the persistence contract's sanctioned
 *   path (checkRecordWrite, then saveThroughAdapter, under
 *   this surface's own namespace, `logic-form-<population>`).
 *   No side store stands anywhere in this lane's files. The
 *   theme claims no new act layer.
 * - CB-SF2 stands untouched: no decision act (order, transfer,
 *   accept) is served or offered on this surface; the form
 *   records an enumeration and its submission, nothing else.
 * - CB-SF5 stands untouched: the enumeration works the
 *   container's own served lines; it opens no count session
 *   and names no session scope.
 *
 * The data leg: each population's priced container and its
 * lines are the register's own rows as served — identifiers,
 * names, part numbers, required quantities, locations, and
 * provenance taken from the register of record and asserted
 * by the trace harness (tools/test-logic-form-t24.mjs). No
 * value is invented: a line whose register row states no
 * part number carries null, never a filled figure.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type LogicPopulation = "eaf" | "motor_t";

/** The persona who works the enumeration: the Maintainer
 * (theme record, commitment 5, first loop). */
export const MAINTAINER = "Maintainer";

export const SF2_BOUND =
  "No decision act stands on this surface (CB-SF2): the form records an enumeration and its submission through the served capture acts only; no order, transfer, or accept act is served or offered here.";

export const SF5_BOUND =
  "The enumeration opens no count session and names no session scope (CB-SF5 stands untouched): it works the container's own served lines, in the form's authored order.";

// ------------------------------------------------------------------
// The form's logic, as authored, dated data beside the form.
// ------------------------------------------------------------------

export type QuestionKind = "choice" | "line-set" | "count" | "derived";

export interface FormQuestion {
  id: string;
  kind: QuestionKind;
  text: string;
  /** For choice questions, the authored answer set. */
  choices?: readonly string[];
  /** The section this question belongs to. */
  section: string;
  /** The authored constraint message, stated at entry refusal. */
  constraintMessage?: string;
}

export interface RelevanceRule {
  /** The question or repeat group the rule governs. */
  governs: string;
  /** Stands only when this question holds this answer. */
  standsWhen: { question: string; equals: string };
}

export interface FormLogic {
  formId: string;
  /** The date the form's logic stands authored. */
  authoredDate: string;
  title: string;
  questions: readonly FormQuestion[];
  relevance: readonly RelevanceRule[];
  /** The repeat group: one instance per missing line named. */
  repeat: {
    group: string;
    section: string;
    /** The line-set question whose answer names the instances. */
    namedBy: string;
    /** The per-instance count question, suffixed with the line id. */
    instanceQuestion: string;
    instanceText: string;
    constraintMessage: string;
  };
  /** Derived fields, computed from served or answered inputs only. */
  derived: readonly { id: string; label: string; inputs: readonly string[] }[];
}

export const FORM_LOGIC: FormLogic = {
  formId: "FORM-T24-CONTAINER-ENUM",
  authoredDate: "2026-12-20",
  title: "Container enumeration",
  questions: [
    {
      id: "container-standing",
      kind: "choice",
      text: "Does the container stand as the register names it, ready to enumerate?",
      choices: ["yes", "no"],
      section: "enumeration",
    },
    {
      id: "any-shortages",
      kind: "choice",
      text: "Any shortages?",
      choices: ["yes", "no"],
      section: "enumeration",
    },
    {
      id: "missing-lines",
      kind: "line-set",
      text: "Name each missing line, exactly as the register names it.",
      section: "shortages",
      constraintMessage:
        "Name at least one line the register serves for this container; a line the register does not serve cannot stand on the record.",
    },
  ],
  relevance: [
    { governs: "missing-lines", standsWhen: { question: "any-shortages", equals: "yes" } },
    { governs: "shortage-instances", standsWhen: { question: "any-shortages", equals: "yes" } },
  ],
  repeat: {
    group: "shortage-instances",
    section: "shortages",
    namedBy: "missing-lines",
    instanceQuestion: "qty-found",
    instanceText: "How many of this line stand found in the container?",
    constraintMessage:
      "A line cannot stand found beyond its required quantity, and a count is a whole number, zero or more; count again.",
  },
  derived: [
    { id: "qty-short", label: "Quantity short", inputs: ["qty_required (served)", "qty-found (answered)"] },
    { id: "lines-standing", label: "Lines standing in the enumeration", inputs: ["container lines (served)"] },
    { id: "shortage-count", label: "Shortage sections standing", inputs: ["missing-lines (answered)"] },
  ],
};

export function questionOf(id: string): FormQuestion {
  const q = FORM_LOGIC.questions.find((x) => x.id === id);
  if (!q) throw new Error(`unknown question ${id}`);
  return q;
}

export function isDerivedField(id: string): boolean {
  return FORM_LOGIC.derived.some((d) => d.id === id);
}

// ------------------------------------------------------------------
// The priced containers: the register's own rows, as served.
// ------------------------------------------------------------------

export interface ContainerLine {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  /** The register's stated required quantity; null where the
   * register states none — not stated, never filled. */
  required: number | null;
  location: string | null;
  basisClass: string;
  verificationStatus: string;
  settledBy: string;
  sourceRef: string;
}

export interface ContainerFixture {
  population: LogicPopulation;
  mosId: string;
  containerId: string;
  containerName: string;
  containerPlace: string;
  composition: string;
  registerSource: string;
  lines: readonly ContainerLine[];
}

const EAF_SETTLED = "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)";
const EAF_SOURCE = "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json";
const MT_SETTLED = "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)";
const MT_SOURCE = "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)";

function eafLine(itemId: string, name: string, part: string, required: number): ContainerLine {
  return {
    itemId,
    itemName: name,
    registerPartNumber: part,
    required,
    location: "DCP-F83 kit (Pelican 1720 case)",
    basisClass: "held",
    verificationStatus: "provisional",
    settledBy: EAF_SETTLED,
    sourceRef: EAF_SOURCE,
  };
}

function mtLine(itemId: string, name: string, part: string | null, required: number): ContainerLine {
  return {
    itemId,
    itemName: name,
    registerPartNumber: part,
    required,
    location: "Vehicle stowage — HMMWV BII",
    basisClass: "documented",
    verificationStatus: "provisional",
    settledBy: MT_SETTLED,
    sourceRef: MT_SOURCE,
  };
}

export const LOGIC_FIXTURES: Record<LogicPopulation, ContainerFixture> = {
  eaf: {
    population: "eaf",
    mosId: "EAF-7011",
    containerId: "KIT-DCP-F83",
    containerName: "DCP-F83 soil testing kit",
    containerPlace: "DCP-F83 kit (Pelican 1720 case)",
    composition:
      "The priced container is the DCP-F83 kit as the register serves it: six lines in register order, their required quantities as the register states them.",
    registerSource: "the EAF register of record (items as served)",
    lines: [
      eafLine("ITM-00747", "Dual-Mass Hammer, 17.6-pound", "K200", 1),
      eafLine("ITM-00748", "Handle", "K102", 2),
      eafLine("ITM-00749", "Upper Rod", "K-103", 2),
      eafLine("ITM-00750", "Drive Rod", "K133775", 2),
      eafLine("ITM-00751", "Ball Ended Hex Key 4-inch", "4218.420", 1),
      eafLine("ITM-00755", "Quick-Connect Pin with Clip", "K450", 4),
    ],
  },
  motor_t: {
    population: "motor_t",
    mosId: "MOTOR-T-3521-3531",
    containerId: "BII-HMMWV-M998",
    containerName: "HMMWV M998 BII/COEI stowage",
    containerPlace: "Vehicle stowage — HMMWV BII",
    composition:
      "The priced container is the HMMWV M998 series BII/COEI set as the Motor Transport pack register in this tree serves it: twenty lines in register order, their required quantities as the register states them. Two lines state no part number in the register and carry none here.",
    registerSource: "the Motor Transport pack register in this tree (packs/motor_t/assets/register/)",
    lines: [
      mtLine("MT-00048", "BEARING,SLEEVE", "12340310", 1),
      mtLine("MT-00049", "SETSCREW", "9428747", 4),
      mtLine("MT-00050", "BAG,ASSEMBLY,PAMPHLET", "11676920", 1),
      mtLine("MT-00051", "BAG,TOOL,ENVELOPE TYPE", "MIL-B-43648-4", 1),
      mtLine("MT-00052", "BINDER,LOOSE-LEAF", "11677003", 1),
      mtLine("MT-00053", "EXTINGUISHER,FIRE", "12255633-1", 1),
      mtLine("MT-00054", "FIRST AID KIT,GENERAL PURPOSE", "11677011", 1),
      mtLine("MT-00055", "FOLDER,FILE", "43986-1", 1),
      mtLine("MT-00056", "HANDLE,JACK", "12255298", 1),
      mtLine("MT-00057", "JACK,SCISSORS,HAND", "11640481", 1),
      mtLine("MT-00058", "MAX TOOL KIT", "57K3528", 1),
      mtLine("MT-00059", "CASE,CARRYING", "595-030", 1),
      mtLine("MT-00060", "AX,HAND", "595-010", 1),
      mtLine("MT-00061", "SHOVEL ATTACHMENT", "595-040", 1),
      mtLine("MT-00062", "PLIERS,SLIP JOINT", "11655775-3", 1),
      mtLine("MT-00063", "SCREWDRIVER,CROSS TIP", "11655777-12", 1),
      mtLine("MT-00064", "SCREWDRIVER,FLAT TIP", "SSDE-66", 1),
      mtLine("MT-00065", "SPREADER BAR ASSEMBLY", "12342102", 1),
      mtLine("MT-00066", "TM 9-2320-280-10 (OPERATOR'S MANUAL, IN PAMPHLET BAG)", null, 1),
      mtLine("MT-00067", "HOSE ASSEMBLY,AIR BREATHING, 6 FT (BII assembly)", null, 1),
    ],
  },
};

// ------------------------------------------------------------------
// The record and its generated path.
// ------------------------------------------------------------------

export type RecordStanding = "draft" | "submitted";

export interface LogicRecord {
  formId: string;
  authoredDate: string;
  population: LogicPopulation;
  containerId: string;
  standing: RecordStanding;
  /** Answers by question id, for questions that stand. A
   * question that never stood has no entry; a vanished
   * question's entry is dropped in the act that vanishes it. */
  answers: Record<string, string>;
  /** Repeat instances: line id to its qty-found answer. One
   * instance per missing line named, inside this one record. */
  instances: Record<string, number>;
  /** The sections that stood, part of every submission. */
  sectionsStood: readonly string[];
  submittedBy: string | null;
}

export interface LogicState {
  fixture: ContainerFixture;
  record: LogicRecord;
}

export function initialLogicState(fixture: ContainerFixture): LogicState {
  return {
    fixture,
    record: {
      formId: FORM_LOGIC.formId,
      authoredDate: FORM_LOGIC.authoredDate,
      population: fixture.population,
      containerId: fixture.containerId,
      standing: "draft",
      answers: {},
      instances: {},
      sectionsStood: ["enumeration"],
      submittedBy: null,
    },
  };
}

const INSTANCE_PREFIX = "shortage:";

/** The instance question id for one missing line. */
export function instanceQuestionId(itemId: string): string {
  return `${INSTANCE_PREFIX}${itemId}:${FORM_LOGIC.repeat.instanceQuestion}`;
}

export function lineOf(fixture: ContainerFixture, itemId: string): ContainerLine {
  const line = fixture.lines.find((l) => l.itemId === itemId);
  if (!line) throw new Error(`unknown line ${itemId}`);
  return line;
}

/** The questions that stand for this record, recomputed from
 * FORM_LOGIC and the answers, in authored order, with one
 * repeat instance per missing line named. A question the
 * answers did not make relevant does not stand. */
export function standingQuestions(state: LogicState): string[] {
  const { record } = state;
  const ids: string[] = [];
  for (const q of FORM_LOGIC.questions) {
    const rule = FORM_LOGIC.relevance.find((r) => r.governs === q.id);
    if (rule && record.answers[rule.standsWhen.question] !== rule.standsWhen.equals) continue;
    ids.push(q.id);
    if (q.id === FORM_LOGIC.repeat.namedBy) {
      for (const itemId of namedMissingLines(state)) ids.push(instanceQuestionId(itemId));
    }
  }
  return ids;
}

/** The missing lines named on the record, in the order named. */
export function namedMissingLines(state: LogicState): string[] {
  const raw = state.record.answers[FORM_LOGIC.repeat.namedBy];
  if (!raw) return [];
  return raw.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
}

/** The sections standing for this record, recomputed from the
 * answers: the enumeration section always; the shortages
 * section only where the fork's yes arm made it stand. */
export function sectionsStanding(state: LogicState): string[] {
  const sections: string[] = [];
  for (const id of standingQuestions(state)) {
    const section = id.startsWith(INSTANCE_PREFIX)
      ? FORM_LOGIC.repeat.section
      : questionOf(id).section;
    if (!sections.includes(section)) sections.push(section);
  }
  return sections;
}

/** The next unanswered standing question, in authored order —
 * the only question the operator can move to. Null where every
 * standing question stands answered. */
export function currentQuestion(state: LogicState): string | null {
  for (const id of standingQuestions(state)) {
    if (id.startsWith(INSTANCE_PREFIX)) {
      const itemId = id.slice(INSTANCE_PREFIX.length).split(":")[0];
      if (state.record.instances[itemId] === undefined) return id;
    } else if (state.record.answers[id] === undefined) {
      return id;
    }
  }
  return null;
}

// ------------------------------------------------------------------
// Derived fields: computed only, never typed, never zero-filled.
// ------------------------------------------------------------------

/** Quantity short for one shortage instance: required minus
 * found. Null — non-computable on the face — where the found
 * answer or the served required quantity is absent; never
 * zero in place of an absent input. */
export function qtyShort(state: LogicState, itemId: string): number | null {
  const line = state.fixture.lines.find((l) => l.itemId === itemId);
  const found = state.record.instances[itemId];
  if (!line || line.required === null || found === undefined) return null;
  return line.required - found;
}

/** The derived shortage count: the number of shortage sections
 * standing. Null — non-computable — until the fork is answered. */
export function shortageCount(state: LogicState): number | null {
  if (state.record.answers["any-shortages"] === undefined) return null;
  return namedMissingLines(state).length;
}

/** Lines standing in the enumeration, from the served lines. */
export function linesStanding(state: LogicState): number {
  return state.fixture.lines.length;
}

// ------------------------------------------------------------------
// The answer act, with entry refusal.
// ------------------------------------------------------------------

export interface ActResult {
  state: LogicState;
  refusal: string | null;
}

function refusal(state: LogicState, ground: string): ActResult {
  return { state, refusal: ground };
}

/**
 * Answer the standing question. The act enforces, in order:
 * the record is a draft; the question stands for this record;
 * the question is the current one (the generated path admits
 * no random access); the answer fits the authored pattern —
 * an out-of-pattern answer is refused at entry with the
 * form's authored message and its value stands nowhere on the
 * record. A derived field accepts no typed value. When an
 * answer makes a section cease to stand, that section's
 * answers are dropped in the same act.
 */
export function answerQuestion(
  state: LogicState,
  questionId: string,
  value: string,
  actor: string,
): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `The enumeration stands for the ${MAINTAINER}; ${actor} holds no answer act on it`);
  }
  const { record } = state;
  if (record.standing !== "draft") {
    return refusal(state, "The record stands submitted; a submitted record takes no further answers");
  }
  if (isDerivedField(questionId)) {
    return refusal(state, `${questionId} is a derived field: it computes from its inputs and accepts no typed value`);
  }
  if (!standingQuestions(state).includes(questionId)) {
    return refusal(state, `${questionId} does not stand for this record; a question that does not stand stores nothing`);
  }
  const current = currentQuestion(state);
  const alreadyAnswered = questionId.startsWith(INSTANCE_PREFIX)
    ? state.record.instances[questionId.slice(INSTANCE_PREFIX.length).split(":")[0]] !== undefined
    : record.answers[questionId] !== undefined;
  if (current !== questionId && !alreadyAnswered) {
    return refusal(
      state,
      `The path is generated: the standing question is ${current ?? "none"}; ${questionId} is not one act away`,
    );
  }
  // Re-answering a question that stands answered corrects it
  // in place — the form the gate's return takes, the operator
  // returned to the offending question the gate named — and
  // the recompute below drops whatever its change vanishes.

  let answers: Record<string, string> = { ...record.answers };
  let instances: Record<string, number> = { ...record.instances };

  if (questionId.startsWith(INSTANCE_PREFIX)) {
    const itemId = questionId.slice(INSTANCE_PREFIX.length).split(":")[0];
    const line = lineOf(state.fixture, itemId);
    const n = Number(value);
    if (
      value.trim() === "" ||
      !Number.isInteger(n) ||
      n < 0 ||
      (line.required !== null && n > line.required)
    ) {
      return refusal(state, FORM_LOGIC.repeat.constraintMessage);
    }
    instances = { ...instances, [itemId]: n };
  } else {
    const q = questionOf(questionId);
    if (q.kind === "choice") {
      if (!q.choices?.includes(value)) {
        return refusal(state, `${q.text} Answer yes or no.`);
      }
      answers = { ...answers, [questionId]: value };
    } else if (q.kind === "line-set") {
      const named = value.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
      const served = new Set(state.fixture.lines.map((l) => l.itemId));
      if (named.length === 0 || named.some((id) => !served.has(id)) || new Set(named).size !== named.length) {
        return refusal(state, q.constraintMessage ?? "Name each missing line as the register names it.");
      }
      answers = { ...answers, [questionId]: named.join(",") };
      // Instances for lines no longer named are dropped; the
      // form multiplies inside the record, never past it.
      instances = Object.fromEntries(
        Object.entries(instances).filter(([itemId]) => named.includes(itemId)),
      );
    } else {
      return refusal(state, `${questionId} accepts no typed value on this form`);
    }
  }

  let next: LogicState = {
    ...state,
    record: { ...record, answers, instances },
  };
  // A vanished question's data is not stored: recompute the
  // path and drop every answer the new path does not carry.
  const standing = standingQuestions(next);
  const keptAnswers: Record<string, string> = {};
  for (const [id, v] of Object.entries(next.record.answers)) {
    if (standing.includes(id)) keptAnswers[id] = v;
  }
  const keptInstances: Record<string, number> = {};
  for (const [itemId, v] of Object.entries(next.record.instances)) {
    if (standing.includes(instanceQuestionId(itemId))) keptInstances[itemId] = v;
  }
  next = {
    ...next,
    record: {
      ...next.record,
      answers: keptAnswers,
      instances: keptInstances,
      sectionsStood: sectionsStanding(next),
    },
  };
  return { state: next, refusal: null };
}

// ------------------------------------------------------------------
// The submission gate: the whole record re-validated.
// ------------------------------------------------------------------

export interface GateResult {
  state: LogicState;
  refusal: string | null;
  /** The offending questions, named; the operator returns to
   * the first of them. Empty where the record submits. */
  offending: readonly string[];
}

/** The forbidden states the gate refuses, each naming its
 * offending questions: the fork unanswered; the container not
 * standing; the fork's yes arm with no missing line named;
 * a shortage instance whose count stands unanswered. */
export function validateRecord(state: LogicState): string[] {
  const { record } = state;
  const offending: string[] = [];
  if (record.answers["container-standing"] !== "yes") offending.push("container-standing");
  if (record.answers["any-shortages"] === undefined) offending.push("any-shortages");
  if (record.answers["any-shortages"] === "yes") {
    const named = namedMissingLines(state);
    if (named.length === 0) offending.push("missing-lines");
    for (const itemId of named) {
      if (record.instances[itemId] === undefined) offending.push(instanceQuestionId(itemId));
    }
  }
  return offending;
}

/**
 * Submit the record. The gate re-validates the whole record:
 * a forbidden state is refused with the offending questions
 * named and the record standing as draft; the corrected
 * record submits and stands as submitted, distinct from its
 * draft standing, its submission stating which sections
 * stood. Landing is through the served capture act as its
 * shape allows on this base: persistLogicForm, below.
 */
export function submitRecord(state: LogicState, actor: string): GateResult {
  if (actor !== MAINTAINER) {
    return {
      state,
      refusal: `Submission stands for the ${MAINTAINER}; ${actor} holds no submission act on it`,
      offending: [],
    };
  }
  if (state.record.standing !== "draft") {
    return { state, refusal: "The record already stands submitted", offending: [] };
  }
  const offending = validateRecord(state);
  if (offending.length > 0) {
    return {
      state,
      refusal: `Submission refused: the record stands in a state the form's logic forbids. Offending questions: ${offending.join(", ")}. The operator returns to ${offending[0]}.`,
      offending,
    };
  }
  const submitted: LogicState = {
    ...state,
    record: {
      ...state.record,
      standing: "submitted",
      sectionsStood: sectionsStanding(state),
      submittedBy: actor,
    },
  };
  return { state: submitted, refusal: null, offending: [] };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function logicFormWriteDescriptor(): RecordWrite {
  return {
    act: "logic form enumeration record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface LogicSnapshotState {
  population: LogicPopulation;
  record: LogicRecord;
}

export function logicSnapshotOf(state: LogicState): LogicSnapshotState {
  return { population: state.fixture.population, record: state.record };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so the record persists across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load. */
export function logicStateFromSnapshot(fixture: ContainerFixture, snap: LogicSnapshotState): LogicState {
  return {
    fixture,
    record: snap.record ?? initialLogicState(fixture).record,
  };
}

/**
 * The surface's only write: the enumeration record (draft
 * answers as they land, and the submitted record at the gate)
 * saved as a snapshot through the persistence contract's
 * sanctioned path, under this surface's own namespace in the
 * population's MOS. A snapshot from another namespace is
 * refused by the contract, as the trace harness proves.
 */
export async function persistLogicForm(
  adapter: StorageAdapter,
  state: LogicState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(logicFormWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `logic-form-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<LogicSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `logic-form-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: logicSnapshotOf(state),
    },
    `logic-form-${state.fixture.population}`,
  );
}
