/** Checklist module (OH-08, contract C10): work-package templates and
 * executions for checklists. A template is versioned (id, version,
 * content hash); an execution binds that version at issue and carries
 * its own frozen snapshot, so a template edited after issue never
 * changes a standing run. Steps are typed (check, measurement with a
 * recorded value, choice, note), one role per step. Warnings and
 * cautions are consolidated once on the template and cited by key at
 * their steps. Hold points are typed gates with named releasing
 * qualifications; the releaser is never the performer of the gated
 * step. Completion is per step, closing in the performer's sign-off
 * and the inspecting sign-off; a failed check creates a linked
 * finding, never a comment. Builders are pure, validated, and return
 * frozen records, in the workflowContracts form. */
import { deepFreeze } from "../governance/recordGovernance";
import { isValidIsoTimestamp } from "../../utils/dates";

export type ChecklistStepKind = "check" | "measurement" | "choice" | "note";
export type ChecklistGateType = "hold" | "witness" | "review";
export type ChecklistStepStatus =
  | "not_started"
  | "in_progress"
  | "incomplete"
  | "held"
  | "complete"
  | "failed";

export const CHECKLIST_STEP_STATUSES: readonly ChecklistStepStatus[] = [
  "not_started",
  "in_progress",
  "incomplete",
  "held",
  "complete",
  "failed",
] as const;

export interface ChecklistSection {
  key: string;
  title: string;
}

export interface ChecklistStep {
  step_uid: string;
  section_key: string;
  kind: ChecklistStepKind;
  role: string;
  text: string;
  choices?: string[];
  multi?: boolean;
  warning_keys: string[];
  refs: string[];
}

export interface ChecklistWarningDef {
  key: string;
  kind: "warning" | "caution";
  title: string;
  body: string;
}

export interface ChecklistQualification {
  key: string;
  title: string;
}

export interface ChecklistHoldGate {
  gate_uid: string;
  section_key: string;
  after_step_uid: string | null;
  gate_type: ChecklistGateType;
  title: string;
  criteria: string[];
  qualifications: ChecklistQualification[];
}

export interface ChecklistAppendixRow {
  row_uid: string;
  name: string;
  part_no: string;
  qty_req: number;
  /** The register kit row this appendix row counts, or null when no
   * kit row carries its part number. */
  bound_ref: string | null;
}

export interface ChecklistTemplate {
  template_id: string;
  title: string;
  asset_title: string;
  version: string;
  content_hash: string;
  performer_role: string;
  sections: ChecklistSection[];
  steps: ChecklistStep[];
  hold_gates: ChecklistHoldGate[];
  warnings: ChecklistWarningDef[];
  appendix: ChecklistAppendixRow[];
}

export interface ChecklistSignOff {
  by: string;
  at: string;
}

export interface ChecklistStepState {
  step_uid: string;
  status: ChecklistStepStatus;
  recorded_value?: string;
  selected_choices?: string[];
  performed_by?: string;
  performed_at?: string;
  performer_signoff?: ChecklistSignOff;
  inspector_signoff?: ChecklistSignOff;
}

export interface ChecklistHoldRelease {
  gate_uid: string;
  released_by: string;
  qualification_key: string;
  released_at: string;
}

export interface ChecklistFinding {
  finding_uid: string;
  step_uid: string;
  text: string;
  raised_by: string;
  raised_at: string;
}

export interface ChecklistExecution {
  execution_uid: string;
  packSha256: string;
  template_id: string;
  template_version: string;
  content_hash: string;
  target_ref: string;
  state: "open" | "closed";
  issued_by: string;
  issued_at: string;
  sections: ChecklistSection[];
  steps: ChecklistStep[];
  warnings: ChecklistWarningDef[];
  hold_gates: ChecklistHoldGate[];
  appendix: ChecklistAppendixRow[];
  step_states: Record<string, ChecklistStepState>;
  hold_releases: ChecklistHoldRelease[];
  findings: ChecklistFinding[];
  inspected_by_block?: ChecklistSignOff;
}

function requireText(value: string | null | undefined, fieldName: string): string {
  const v = (value ?? "").trim();
  if (!v) throw new Error(`Checklist validation failed: ${fieldName} is required.`);
  return v;
}

function requireIso(value: string | undefined, fieldName: string): string {
  const v = requireText(value, fieldName);
  if (!isValidIsoTimestamp(v)) {
    throw new Error(`Checklist validation failed: ${fieldName} must be an ISO timestamp.`);
  }
  return v;
}

/** Canonical content form: the template minus its content hash, keys
 * sorted recursively, arrays in order. The stored content hash is
 * sha256 over this string; the converter and the gate recompute it
 * from this form, so a template whose content drifts from its hash
 * fails validation at issue. */
export function canonicalChecklistContent(template: ChecklistTemplate): string {
  const { content_hash: _hash, ...rest } = template;
  const canon = (value: unknown): string => {
    if (Array.isArray(value)) return `[${value.map(canon).join(",")}]`;
    if (value && typeof value === "object") {
      const entries = Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
      return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${canon(v)}`).join(",")}}`;
    }
    return JSON.stringify(value) ?? "null";
  };
  return canon(rest);
}

export interface ChecklistTemplateCheck {
  ok: boolean;
  errors: string[];
}

export function validateChecklistTemplate(template: ChecklistTemplate): ChecklistTemplateCheck {
  const errors: string[] = [];
  if (!template.template_id?.trim()) errors.push("template_id is required.");
  if (!template.version?.trim()) errors.push("version is required.");
  if (!/^[0-9a-f]{64}$/.test(template.content_hash ?? "")) {
    errors.push("content_hash must be a sha256 hex digest.");
  }
  const sectionKeys = new Set((template.sections ?? []).map((s) => s.key));
  const stepUids = new Set<string>();
  const warningKeys = new Set((template.warnings ?? []).map((w) => w.key));
  for (const step of template.steps ?? []) {
    if (stepUids.has(step.step_uid)) errors.push(`Duplicate step_uid "${step.step_uid}".`);
    stepUids.add(step.step_uid);
    if (!sectionKeys.has(step.section_key)) {
      errors.push(`Step "${step.step_uid}" names unknown section "${step.section_key}".`);
    }
    if (!step.role?.trim()) errors.push(`Step "${step.step_uid}" names no role.`);
    if (step.kind === "choice" && !(step.choices && step.choices.length > 0)) {
      errors.push(`Choice step "${step.step_uid}" carries no choices.`);
    }
    for (const key of step.warning_keys ?? []) {
      if (!warningKeys.has(key)) {
        errors.push(`Step "${step.step_uid}" cites unresolved warning key "${key}".`);
      }
    }
  }
  const gateUids = new Set<string>();
  for (const gate of template.hold_gates ?? []) {
    if (gateUids.has(gate.gate_uid)) errors.push(`Duplicate gate_uid "${gate.gate_uid}".`);
    gateUids.add(gate.gate_uid);
    if (gate.after_step_uid !== null && !stepUids.has(gate.after_step_uid)) {
      errors.push(`Gate "${gate.gate_uid}" follows unknown step "${gate.after_step_uid}".`);
    }
    if (!(gate.qualifications && gate.qualifications.length > 0)) {
      errors.push(`Gate "${gate.gate_uid}" names no releasing qualification.`);
    }
  }
  const rowUids = new Set<string>();
  for (const row of template.appendix ?? []) {
    if (rowUids.has(row.row_uid)) errors.push(`Duplicate appendix row_uid "${row.row_uid}".`);
    rowUids.add(row.row_uid);
  }
  return { ok: errors.length === 0, errors };
}

export interface ChecklistAppendixCoverage {
  rows: number;
  bound: number;
  unbound_row_uids: string[];
}

/** The appendix check: a checklist's counted inventory against the
 * register rows it binds. */
export function checklistAppendixCoverage(template: ChecklistTemplate): ChecklistAppendixCoverage {
  const unbound = (template.appendix ?? []).filter((r) => !r.bound_ref).map((r) => r.row_uid);
  return {
    rows: (template.appendix ?? []).length,
    bound: (template.appendix ?? []).length - unbound.length,
    unbound_row_uids: unbound,
  };
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function stepIndex(execution: ChecklistExecution, stepUid: string): number {
  return execution.steps.findIndex((s) => s.step_uid === stepUid);
}

function requireStep(execution: ChecklistExecution, stepUid: string): ChecklistStep {
  const step = execution.steps.find((s) => s.step_uid === stepUid);
  if (!step) throw new Error(`Checklist validation failed: unknown step "${stepUid}".`);
  return step;
}

function requireOpen(execution: ChecklistExecution): void {
  if (execution.state !== "open") {
    throw new Error("Checklist validation failed: the execution is closed.");
  }
}

/** The unreleased gate standing before a step in its section, if any.
 * A gate binds every later step of its section until released. */
export function stepBlockingGate(
  execution: ChecklistExecution,
  stepUid: string,
): ChecklistHoldGate | null {
  const idx = stepIndex(execution, stepUid);
  if (idx < 0) return null;
  const step = execution.steps[idx];
  const released = new Set(execution.hold_releases.map((r) => r.gate_uid));
  for (const gate of execution.hold_gates) {
    if (gate.section_key !== step.section_key || released.has(gate.gate_uid)) continue;
    const gateIdx = gate.after_step_uid === null ? -1 : stepIndex(execution, gate.after_step_uid);
    if (gateIdx < idx) return gate;
  }
  return null;
}

export interface IssueChecklistExecutionInput {
  executionUid: string;
  packSha256: string;
  template: ChecklistTemplate;
  targetRef: string;
  issuedBy: string;
  issuedAt: string;
}

/** Issue an execution bound to the template's version at issue. The
 * execution snapshots the template's steps, warnings, gates, and
 * appendix, so it runs the version it was issued under whatever the
 * template later becomes. */
export function issueChecklistExecution(
  input: IssueChecklistExecutionInput,
): Readonly<ChecklistExecution> {
  const check = validateChecklistTemplate(input.template);
  if (!check.ok) {
    throw new Error(`Checklist validation failed: ${check.errors.join(" ")}`);
  }
  const stepStates: Record<string, ChecklistStepState> = {};
  for (const step of input.template.steps) {
    stepStates[step.step_uid] = { step_uid: step.step_uid, status: "not_started" };
  }
  const record: ChecklistExecution = {
    execution_uid: requireText(input.executionUid, "executionUid"),
    packSha256: requireText(input.packSha256, "packSha256"),
    template_id: input.template.template_id,
    template_version: requireText(input.template.version, "template.version"),
    content_hash: input.template.content_hash,
    target_ref: requireText(input.targetRef, "targetRef"),
    state: "open",
    issued_by: requireText(input.issuedBy, "issuedBy"),
    issued_at: requireIso(input.issuedAt, "issuedAt"),
    sections: clone(input.template.sections),
    steps: clone(input.template.steps),
    warnings: clone(input.template.warnings),
    hold_gates: clone(input.template.hold_gates),
    appendix: clone(input.template.appendix),
    step_states: stepStates,
    hold_releases: [],
    findings: [],
  };
  return deepFreeze(record);
}

function withStepState(
  execution: ChecklistExecution,
  state: ChecklistStepState,
): ChecklistExecution {
  return {
    ...execution,
    step_states: { ...execution.step_states, [state.step_uid]: state },
  };
}

export function startChecklistStep(
  execution: ChecklistExecution,
  stepUid: string,
): Readonly<ChecklistExecution> {
  requireOpen(execution);
  requireStep(execution, stepUid);
  const gate = stepBlockingGate(execution, stepUid);
  if (gate) {
    throw new Error(
      `Checklist validation failed: step "${stepUid}" stands behind hold point "${gate.title}" until it is released.`,
    );
  }
  const current = execution.step_states[stepUid];
  if (current.status === "complete") {
    throw new Error(`Checklist validation failed: step "${stepUid}" is already complete.`);
  }
  return deepFreeze(
    withStepState(execution, { ...current, status: "in_progress" }),
  );
}

export interface CompleteChecklistStepInput {
  stepUid: string;
  outcome: "complete" | "failed";
  by: string;
  at: string;
  recordedValue?: string;
  selectedChoices?: string[];
  findingText?: string;
  findingUid?: string;
}

/** Complete a step under the performer's sign-off. A measurement
 * closes only with its recorded value, a choice only with its
 * selection. A failed check creates its linked finding in the same
 * act; a failure without a finding text is refused. */
export function completeChecklistStep(
  execution: ChecklistExecution,
  input: CompleteChecklistStepInput,
): Readonly<ChecklistExecution> {
  requireOpen(execution);
  const step = requireStep(execution, input.stepUid);
  const by = requireText(input.by, "by");
  const at = requireIso(input.at, "at");
  const current = execution.step_states[input.stepUid];
  if (current.status !== "in_progress" && current.status !== "incomplete") {
    throw new Error(
      `Checklist validation failed: step "${input.stepUid}" is not in progress.`,
    );
  }
  let next: ChecklistExecution = execution;
  if (input.outcome === "failed") {
    const text = requireText(input.findingText, "findingText");
    const finding: ChecklistFinding = {
      finding_uid: requireText(input.findingUid, "findingUid"),
      step_uid: input.stepUid,
      text,
      raised_by: by,
      raised_at: at,
    };
    next = { ...next, findings: [...next.findings, finding] };
  } else {
    if (step.kind === "measurement" && !input.recordedValue?.trim()) {
      throw new Error(
        `Checklist validation failed: measurement step "${input.stepUid}" closes only with its recorded value.`,
      );
    }
    if (step.kind === "choice") {
      const picked = input.selectedChoices ?? [];
      if (picked.length === 0) {
        throw new Error(
          `Checklist validation failed: choice step "${input.stepUid}" closes only with its selection.`,
        );
      }
      if (!step.multi && picked.length > 1) {
        throw new Error(
          `Checklist validation failed: choice step "${input.stepUid}" takes one selection.`,
        );
      }
      for (const choice of picked) {
        if (!(step.choices ?? []).includes(choice)) {
          throw new Error(
            `Checklist validation failed: "${choice}" is not a choice of step "${input.stepUid}".`,
          );
        }
      }
    }
  }
  const state: ChecklistStepState = {
    ...current,
    status: input.outcome === "failed" ? "failed" : "complete",
    recorded_value: input.recordedValue?.trim() || current.recorded_value,
    selected_choices: input.selectedChoices ?? current.selected_choices,
    performed_by: by,
    performed_at: at,
    performer_signoff: { by, at },
  };
  return deepFreeze(withStepState(next, state));
}

export interface ReleaseChecklistHoldInput {
  gateUid: string;
  by: string;
  qualificationKey: string;
  at: string;
}

/** Release a hold point under a named qualification. The releaser is
 * never the performer of the gated step: a release signed by that
 * performer is refused. */
export function releaseChecklistHold(
  execution: ChecklistExecution,
  input: ReleaseChecklistHoldInput,
): Readonly<ChecklistExecution> {
  requireOpen(execution);
  const gate = execution.hold_gates.find((g) => g.gate_uid === input.gateUid);
  if (!gate) {
    throw new Error(`Checklist validation failed: unknown hold point "${input.gateUid}".`);
  }
  if (execution.hold_releases.some((r) => r.gate_uid === input.gateUid)) {
    throw new Error(
      `Checklist validation failed: hold point "${input.gateUid}" is already released.`,
    );
  }
  const by = requireText(input.by, "by");
  const at = requireIso(input.at, "at");
  if (!gate.qualifications.some((q) => q.key === input.qualificationKey)) {
    throw new Error(
      `Checklist validation failed: qualification "${input.qualificationKey}" does not release hold point "${gate.title}".`,
    );
  }
  if (gate.after_step_uid) {
    const performer = execution.step_states[gate.after_step_uid]?.performed_by;
    if (performer && performer === by) {
      throw new Error(
        "Checklist validation failed: the releaser is the performer of the gated step.",
      );
    }
  }
  const release: ChecklistHoldRelease = {
    gate_uid: input.gateUid,
    released_by: by,
    qualification_key: input.qualificationKey,
    released_at: at,
  };
  return deepFreeze({ ...execution, hold_releases: [...execution.hold_releases, release] });
}

export interface InspectChecklistStepInput {
  stepUid: string;
  by: string;
  at: string;
}

/** The inspecting sign-off on a completed step: a second sign-off,
 * never the performer's own. */
export function inspectChecklistStep(
  execution: ChecklistExecution,
  input: InspectChecklistStepInput,
): Readonly<ChecklistExecution> {
  requireOpen(execution);
  requireStep(execution, input.stepUid);
  const by = requireText(input.by, "by");
  const at = requireIso(input.at, "at");
  const current = execution.step_states[input.stepUid];
  if (current.status !== "complete") {
    throw new Error(
      `Checklist validation failed: step "${input.stepUid}" is not complete.`,
    );
  }
  if (current.performer_signoff && current.performer_signoff.by === by) {
    throw new Error(
      "Checklist validation failed: the inspecting sign-off is not the performer's own.",
    );
  }
  return deepFreeze(
    withStepState(execution, { ...current, inspector_signoff: { by, at } }),
  );
}

export interface CloseChecklistExecutionInput {
  by: string;
  at: string;
}

/** Close the execution under the Inspected By act: every step
 * complete and inspected, every hold point released. Failed steps
 * stand re-performed to complete; their findings stand linked on the
 * closed record. */
export function closeChecklistExecution(
  execution: ChecklistExecution,
  input: CloseChecklistExecutionInput,
): Readonly<ChecklistExecution> {
  requireOpen(execution);
  const by = requireText(input.by, "by");
  const at = requireIso(input.at, "at");
  const released = new Set(execution.hold_releases.map((r) => r.gate_uid));
  for (const gate of execution.hold_gates) {
    if (!released.has(gate.gate_uid)) {
      throw new Error(
        `Checklist validation failed: hold point "${gate.title}" stands unreleased.`,
      );
    }
  }
  for (const step of execution.steps) {
    const state = execution.step_states[step.step_uid];
    if (!state || state.status !== "complete") {
      throw new Error(
        `Checklist validation failed: step "${step.step_uid}" is not complete.`,
      );
    }
    if (!state.inspector_signoff) {
      throw new Error(
        `Checklist validation failed: step "${step.step_uid}" awaits its inspecting sign-off.`,
      );
    }
  }
  return deepFreeze({
    ...execution,
    state: "closed" as const,
    inspected_by_block: { by, at },
  });
}

export interface ChecklistExecutionProgress {
  total: number;
  complete: number;
  failed: number;
  in_progress: number;
  inspected: number;
  gates_total: number;
  gates_released: number;
  findings: number;
}

export function deriveChecklistProgress(
  execution: ChecklistExecution,
): ChecklistExecutionProgress {
  const states = Object.values(execution.step_states);
  return {
    total: execution.steps.length,
    complete: states.filter((s) => s.status === "complete").length,
    failed: states.filter((s) => s.status === "failed").length,
    in_progress: states.filter((s) => s.status === "in_progress" || s.status === "incomplete").length,
    inspected: states.filter((s) => s.inspector_signoff).length,
    gates_total: execution.hold_gates.length,
    gates_released: execution.hold_releases.length,
    findings: execution.findings.length,
  };
}
