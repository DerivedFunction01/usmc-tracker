/** Checklists (OH-08, MA-12): the SE checklist module. Templates stand
 * served with their version and content hash; an execution is issued
 * against a target and runs the version it was issued under. The run
 * is a task list: sections, typed steps with the fixed status
 * lexicon, warnings and cautions rendering in full at the steps that
 * cite them, hold points blocking advance until a qualified release,
 * per-step completion closing in the performer's sign-off and the
 * inspecting sign-off, and a failed check raising its finding. */
import { useMemo, useState } from "react";
import { Badge, Button, Checkbox, Input, Select, StatCard } from "../../ui";
import { humanLabel } from "../../core/ports/facades/labels";
import {
  stepBlockingGate,
  type ChecklistExecution,
  type ChecklistStep,
  type ChecklistStepStatus,
  type ChecklistTemplate,
} from "../../core/ports/facades/checklists";
import {
  useChecklistExecutions,
  useChecklistTemplates,
  type ChecklistTemplateStanding,
} from "../../core/ports";

const STATUS_TONE: Record<ChecklistStepStatus, "neutral" | "ok" | "warn" | "bad" | "accent"> = {
  not_started: "neutral",
  in_progress: "accent",
  incomplete: "warn",
  held: "warn",
  complete: "ok",
  failed: "bad",
};

function errorText(err: unknown): string {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.replace(/^Checklist validation failed: /, "");
}

interface StepActsProps {
  execution: ChecklistExecution;
  step: ChecklistStep;
  onError: (msg: string) => void;
}

function StepActs({ execution, step, onError }: StepActsProps) {
  const port = useChecklistExecutions();
  const state = execution.step_states[step.step_uid];
  const [initials, setInitials] = useState("");
  const [value, setValue] = useState("");
  const [finding, setFinding] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  if (!state) return null;
  const closed = execution.state === "closed";
  const blocked = state.status === "not_started" ? stepBlockingGate(execution, step.step_uid) : null;

  const run = (act: () => Promise<unknown>) => {
    void act().catch((err) => onError(errorText(err)));
  };

  return (
    <div className="chk-step-acts">
      {state.status === "not_started" && !blocked && !closed && (
        <Button size="compact" onClick={() => run(() => port.startStep(execution, step.step_uid))}>
          Start
        </Button>
      )}
      {state.status === "failed" && !closed && (
        <Button size="compact" onClick={() => run(() => port.startStep(execution, step.step_uid))}>
          Re-perform
        </Button>
      )}
      {state.status === "in_progress" && (
        <>
          {step.kind === "measurement" && (
            <Input
              className="chk-input"
              placeholder="Recorded value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label={`Recorded value for ${step.step_uid}`}
            />
          )}
          {step.kind === "choice" &&
            (step.choices ?? []).map((choice) =>
              step.multi ? (
                <Checkbox
                  key={choice}
                  label={choice}
                  checked={picked.includes(choice)}
                  onChange={(checked) =>
                    setPicked((p) => (checked ? [...p, choice] : p.filter((c) => c !== choice)))
                  }
                />
              ) : (
                <Checkbox
                  key={choice}
                  label={choice}
                  checked={picked[0] === choice}
                  onChange={(checked) => setPicked(checked ? [choice] : [])}
                />
              ),
            )}
          <Input
            className="chk-input"
            placeholder="Performer initials"
            value={initials}
            onChange={(e) => setInitials(e.target.value)}
            aria-label={`Performer initials for ${step.step_uid}`}
          />
          <Button
            size="compact"
            variant="primary"
            onClick={() =>
              run(() =>
                port.completeStep(execution, {
                  stepUid: step.step_uid,
                  outcome: "complete",
                  by: initials.trim(),
                  recordedValue: value,
                  selectedChoices: picked,
                }),
              )
            }
          >
            Complete
          </Button>
          <Input
            className="chk-input"
            placeholder="Finding text"
            value={finding}
            onChange={(e) => setFinding(e.target.value)}
            aria-label={`Finding text for ${step.step_uid}`}
          />
          <Button
            size="compact"
            variant="danger"
            onClick={() =>
              run(() =>
                port.completeStep(execution, {
                  stepUid: step.step_uid,
                  outcome: "failed",
                  by: initials.trim(),
                  findingText: finding,
                }),
              )
            }
          >
            Fail check
          </Button>
        </>
      )}
      {state.status === "complete" && !state.inspector_signoff && !closed && (
        <>
          <Input
            className="chk-input"
            placeholder="Inspector initials"
            value={initials}
            onChange={(e) => setInitials(e.target.value)}
            aria-label={`Inspector initials for ${step.step_uid}`}
          />
          <Button
            size="compact"
            onClick={() => run(() => port.inspectStep(execution, step.step_uid, initials.trim()))}
          >
            Inspect
          </Button>
        </>
      )}
    </div>
  );
}

function GateActs({
  execution,
  gateUid,
  onError,
}: {
  execution: ChecklistExecution;
  gateUid: string;
  onError: (msg: string) => void;
}) {
  const port = useChecklistExecutions();
  const gate = execution.hold_gates.find((g) => g.gate_uid === gateUid);
  const [initials, setInitials] = useState("");
  const [qual, setQual] = useState(gate?.qualifications[0]?.key ?? "");
  if (!gate) return null;
  const released = execution.hold_releases.find((r) => r.gate_uid === gateUid);
  if (released) {
    const qualTitle =
      gate.qualifications.find((q) => q.key === released.qualification_key)?.title ??
      released.qualification_key;
    return (
      <div className="chk-gate-released">
        Released by {released.released_by} ({qualTitle}), {released.released_at.slice(0, 10)}
      </div>
    );
  }
  if (execution.state === "closed") return null;
  return (
    <div className="chk-step-acts">
      <Select
        compact
        label="Releasing qualification"
        value={qual}
        onChange={setQual}
        options={gate.qualifications.map((q) => ({ value: q.key, label: q.title }))}
      />
      <Input
        className="chk-input"
        placeholder="Releaser initials"
        value={initials}
        onChange={(e) => setInitials(e.target.value)}
        aria-label={`Releaser initials for ${gate.title}`}
      />
      <Button
        size="compact"
        variant="primary"
        onClick={() =>
          void port
            .releaseHold(execution, { gateUid, qualificationKey: qual, by: initials.trim() })
            .catch((err) => onError(errorText(err)))
        }
      >
        Release hold
      </Button>
    </div>
  );
}

export function ChecklistsPanel() {
  const standings = useChecklistTemplates();
  const port = useChecklistExecutions();
  const [issueTemplateId, setIssueTemplateId] = useState(
    () => standings[0]?.template.template_id ?? "",
  );
  const [targetRef, setTargetRef] = useState("");
  const [openUid, setOpenUid] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [closeInitials, setCloseInitials] = useState("");

  const open = useMemo(
    () => port.executions.find((e) => e.execution_uid === openUid) ?? port.executions[0] ?? null,
    [port.executions, openUid],
  );

  const run = (act: () => Promise<unknown>) => {
    void act().catch((err) => setErrorMsg(errorText(err)));
  };

  const issueTemplate: ChecklistTemplate | undefined = standings.find(
    (s) => s.template.template_id === issueTemplateId,
  )?.template;

  return (
    <section className="chk-wrap" data-testid="chk-panel" aria-label="Checklists">
      <div className="chk-templates">
        {standings.map((standing: ChecklistTemplateStanding) => {
          const t = standing.template;
          return (
            <div key={t.template_id} className="chk-template-row" data-testid={`chk-template-${t.template_id}`}>
              <span className="chk-template-title">{t.title}</span>
              <span className="chk-template-meta">
                {t.template_id}, Version {t.version}, Hash {t.content_hash.slice(0, 12)}
              </span>
              <span className="chk-template-meta">
                {t.steps.length} steps, {t.hold_gates.length} hold points, Appendix{" "}
                {standing.coverage.bound} of {standing.coverage.rows} bound
              </span>
              {!standing.valid && <Badge tone="bad">Invalid template</Badge>}
            </div>
          );
        })}
      </div>

      <div className="chk-issue-bar wa-no-print">
        <Select
          compact
          label="Template"
          value={issueTemplateId}
          onChange={setIssueTemplateId}
          options={standings.map((s) => ({
            value: s.template.template_id,
            label: s.template.title,
          }))}
        />
        <Input
          className="chk-input"
          placeholder="Target (asset or kit)"
          value={targetRef}
          onChange={(e) => setTargetRef(e.target.value)}
          aria-label="Checklist target"
        />
        <Button
          variant="primary"
          onClick={() =>
            issueTemplate &&
            run(async () => {
              const rec = await port.issue(issueTemplate, targetRef.trim());
              setOpenUid(rec.execution_uid);
              setTargetRef("");
            })
          }
        >
          Issue execution
        </Button>
      </div>

      {errorMsg && (
        <div className="io-status-bar err wa-no-print" role="alert" data-testid="chk-error">
          {errorMsg}
        </div>
      )}

      <div className="chk-exec-list" role="list">
        {port.executions.map((e) => {
          const p = port.progressOf(e);
          const title =
            standings.find((s) => s.template.template_id === e.template_id)?.template.title ??
            e.template_id;
          return (
            <Button
              key={e.execution_uid}
              variant="ghost"
              className={`chk-exec-row${open?.execution_uid === e.execution_uid ? " open" : ""}`}
              data-testid={`chk-exec-${e.execution_uid}`}
              onClick={() => setOpenUid(e.execution_uid)}
            >
              <span className="chk-exec-title">{title}</span>
              <span className="chk-exec-meta">{e.target_ref}</span>
              <span className="chk-exec-meta">Version {e.template_version}</span>
              <span className="chk-exec-meta">
                {p.complete} of {p.total} complete
              </span>
              {p.findings > 0 && <Badge tone="bad">{p.findings} findings</Badge>}
              <Badge tone={e.state === "closed" ? "ok" : "neutral"}>
                {e.state === "closed" ? "Closed" : "Open"}
              </Badge>
            </Button>
          );
        })}
      </div>

      {open && (
        <div className="chk-run" data-testid="chk-run">
          <div className="ui-stat-strip">
            <StatCard label="Steps complete" value={`${port.progressOf(open).complete} / ${port.progressOf(open).total}`} />
            <StatCard label="Inspected" value={`${port.progressOf(open).inspected} / ${port.progressOf(open).total}`} />
            <StatCard
              label="Hold points released"
              value={`${port.progressOf(open).gates_released} / ${port.progressOf(open).gates_total}`}
            />
            <StatCard
              label="Findings"
              value={port.progressOf(open).findings.toLocaleString()}
              tone={port.progressOf(open).findings > 0 ? "crit" : "neutral"}
            />
          </div>

          {open.sections.map((section) => {
            const steps = open.steps.filter((s) => s.section_key === section.key);
            if (steps.length === 0 && section.key !== "inventory") return null;
            return (
              <div key={section.key} className="chk-section">
                <h3 className="chk-section-title">{section.title}</h3>
                {steps.map((step) => {
                  const state = open.step_states[step.step_uid];
                  const blocked =
                    state?.status === "not_started" ? stepBlockingGate(open, step.step_uid) : null;
                  const gatesHere = open.hold_gates.filter(
                    (g) => g.after_step_uid === step.step_uid,
                  );
                  return (
                    <div key={step.step_uid} className="chk-step" data-testid={`chk-step-${step.step_uid}`}>
                      <div className="chk-step-head">
                        <Badge tone={STATUS_TONE[blocked ? "held" : state?.status ?? "not_started"]}>
                          {humanLabel(blocked ? "held" : state?.status ?? "not_started")}
                        </Badge>
                        <span className="chk-step-text">{step.text}</span>
                        <span className="chk-step-role">{step.role}</span>
                      </div>
                      {step.warning_keys.map((key) => {
                        const w = open.warnings.find((d) => d.key === key);
                        if (!w) return null;
                        return (
                          <div key={key} className={`chk-warning chk-warning-${w.kind}`}>
                            <span className="chk-warning-title">{w.title}</span>
                            <span className="chk-warning-body">{w.body}</span>
                          </div>
                        );
                      })}
                      {state?.recorded_value && (
                        <div className="chk-step-record">Recorded: {state.recorded_value}</div>
                      )}
                      {state?.selected_choices && state.selected_choices.length > 0 && (
                        <div className="chk-step-record">
                          Selected: {state.selected_choices.join(", ")}
                        </div>
                      )}
                      {state?.performer_signoff && (
                        <div className="chk-step-record">
                          Performed {state.performer_signoff.by}, {state.performer_signoff.at.slice(0, 10)}
                        </div>
                      )}
                      {state?.inspector_signoff && (
                        <div className="chk-step-record">
                          Inspected {state.inspector_signoff.by}, {state.inspector_signoff.at.slice(0, 10)}
                        </div>
                      )}
                      {blocked && <div className="chk-step-record">Held at: {blocked.title}</div>}
                      <StepActs execution={open} step={step} onError={setErrorMsg} />
                      {gatesHere.map((gate) => (
                        <div key={gate.gate_uid} className="chk-gate" data-testid={`chk-gate-${gate.gate_uid}`}>
                          <div className="chk-gate-head">
                            <Badge tone="warn">Hold Point</Badge>
                            <span className="chk-gate-title">{gate.title}</span>
                          </div>
                          {gate.criteria.map((c) => (
                            <div key={c} className="chk-gate-criterion">
                              {c}
                            </div>
                          ))}
                          <GateActs execution={open} gateUid={gate.gate_uid} onError={setErrorMsg} />
                        </div>
                      ))}
                    </div>
                  );
                })}
                {section.key === "inventory" && open.appendix.length > 0 && (
                  <div className="table-scroll">
                    <table className="ui-data-table chk-appendix-table">
                      <thead>
                        <tr>
                          <th>Item</th>
                          <th>Part Number</th>
                          <th>Qty Required</th>
                          <th>Bound Row</th>
                        </tr>
                      </thead>
                      <tbody>
                        {open.appendix.map((row) => (
                          <tr key={row.row_uid}>
                            <td>{row.name}</td>
                            <td>{row.part_no || ""}</td>
                            <td>{row.qty_req}</td>
                            <td>{row.bound_ref ?? "Unbound"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}

          {open.findings.length > 0 && (
            <div className="chk-findings">
              <h3 className="chk-section-title">Findings</h3>
              {open.findings.map((f) => (
                <div key={f.finding_uid} className="chk-finding">
                  <Badge tone="bad">Finding</Badge>
                  <span>{f.text}</span>
                  <span className="chk-step-role">
                    {f.step_uid}, {f.raised_by}, {f.raised_at.slice(0, 10)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {open.state === "closed" && open.inspected_by_block && (
            <div className="chk-inspected-by" data-testid="chk-inspected-by">
              Inspected By: {open.inspected_by_block.by}, {open.inspected_by_block.at.slice(0, 10)}
            </div>
          )}
          {open.state === "open" && (
            <div className="chk-close-bar wa-no-print">
              <Input
                className="chk-input"
                placeholder="Inspected By initials"
                value={closeInitials}
                onChange={(e) => setCloseInitials(e.target.value)}
                aria-label="Inspected By initials"
              />
              <Button
                variant="primary"
                onClick={() => run(() => port.close(open, closeInitials.trim()))}
              >
                Close execution
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
