/** OH-08 checklist ports: the serving port for the SE checklist
 * templates (the module's first templates, with their appendix
 * coverage read against the register rows they bind) and the
 * performing port for checklist executions. Every performed act is
 * built through the domain contract in checklistSchema.ts, so the
 * version binding, hold-gate, and sign-off rules bind at performance;
 * no act is assembled in a component. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../../instance";
import {
  checklistAppendixCoverage,
  closeChecklistExecution,
  completeChecklistStep,
  deriveChecklistProgress,
  inspectChecklistStep,
  issueChecklistExecution,
  releaseChecklistHold,
  startChecklistStep,
  validateChecklistTemplate,
  type ChecklistAppendixCoverage,
  type ChecklistExecution,
  type ChecklistExecutionProgress,
  type ChecklistTemplate,
} from "../../domain/plan/checklistSchema";
import { CHECKLIST_TEMPLATES } from "../../domain/plan/checklistTemplates";
import {
  listChecklistExecutions,
  putChecklistExecution,
} from "../../waveA/checklistStateAdapter";
import { getActiveOperatorId } from "../../waveA/waveAStateAdapter";
import { useStoreVersion } from "../store/useStoreSubscription";

function makeActId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

function nowIso(): string {
  return new Date().toISOString();
}

export interface ChecklistTemplateStanding {
  template: ChecklistTemplate;
  valid: boolean;
  errors: string[];
  coverage: ChecklistAppendixCoverage;
}

export function useChecklistTemplates(): ChecklistTemplateStanding[] {
  return useMemo(
    () =>
      CHECKLIST_TEMPLATES.map((template) => {
        const check = validateChecklistTemplate(template);
        return {
          template,
          valid: check.ok,
          errors: check.errors,
          coverage: checklistAppendixCoverage(template),
        };
      }),
    [],
  );
}

export interface ChecklistExecutionsPort {
  ready: boolean;
  executions: ChecklistExecution[];
  issue: (template: ChecklistTemplate, targetRef: string) => Promise<ChecklistExecution>;
  startStep: (execution: ChecklistExecution, stepUid: string) => Promise<ChecklistExecution>;
  completeStep: (
    execution: ChecklistExecution,
    input: {
      stepUid: string;
      outcome: "complete" | "failed";
      by: string;
      recordedValue?: string;
      selectedChoices?: string[];
      findingText?: string;
    },
  ) => Promise<ChecklistExecution>;
  releaseHold: (
    execution: ChecklistExecution,
    input: { gateUid: string; qualificationKey: string; by: string },
  ) => Promise<ChecklistExecution>;
  inspectStep: (
    execution: ChecklistExecution,
    stepUid: string,
    by: string,
  ) => Promise<ChecklistExecution>;
  close: (execution: ChecklistExecution, by: string) => Promise<ChecklistExecution>;
  progressOf: (execution: ChecklistExecution) => ChecklistExecutionProgress;
  reload: () => Promise<void>;
}

export function useChecklistExecutions(): ChecklistExecutionsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [executions, setExecutions] = useState<ChecklistExecution[]>([]);

  const reload = useCallback(async () => {
    if (!packId) {
      setExecutions([]);
      return;
    }
    const all = await listChecklistExecutions(packId);
    setExecutions(
      [...all].sort((a, b) => b.issued_at.localeCompare(a.issued_at)),
    );
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const persist = useCallback(
    async (next: ChecklistExecution) => {
      await putChecklistExecution(next);
      await reload();
      return next;
    },
    [reload],
  );

  const issue = useCallback(
    async (template: ChecklistTemplate, targetRef: string) => {
      if (!packId) throw new Error("Checklist issue failed: no pack stands loaded.");
      const rec = issueChecklistExecution({
        executionUid: makeActId("CEX"),
        packSha256: packId,
        template,
        targetRef,
        issuedBy: getActiveOperatorId(packId),
        issuedAt: nowIso(),
      });
      return persist(rec);
    },
    [packId, persist],
  );

  const startStep = useCallback(
    async (execution: ChecklistExecution, stepUid: string) =>
      persist(startChecklistStep(execution, stepUid) as ChecklistExecution),
    [persist],
  );

  const completeStep: ChecklistExecutionsPort["completeStep"] = useCallback(
    async (execution, input) =>
      persist(
        completeChecklistStep(execution, {
          stepUid: input.stepUid,
          outcome: input.outcome,
          by: input.by,
          at: nowIso(),
          recordedValue: input.recordedValue,
          selectedChoices: input.selectedChoices,
          findingText: input.findingText,
          findingUid: makeActId("FND"),
        }) as ChecklistExecution,
      ),
    [persist],
  );

  const releaseHold: ChecklistExecutionsPort["releaseHold"] = useCallback(
    async (execution, input) =>
      persist(
        releaseChecklistHold(execution, {
          gateUid: input.gateUid,
          by: input.by,
          qualificationKey: input.qualificationKey,
          at: nowIso(),
        }) as ChecklistExecution,
      ),
    [persist],
  );

  const inspectStep = useCallback(
    async (execution: ChecklistExecution, stepUid: string, by: string) =>
      persist(
        inspectChecklistStep(execution, {
          stepUid,
          by,
          at: nowIso(),
        }) as ChecklistExecution,
      ),
    [persist],
  );

  const close = useCallback(
    async (execution: ChecklistExecution, by: string) =>
      persist(
        closeChecklistExecution(execution, {
          by,
          at: nowIso(),
        }) as ChecklistExecution,
      ),
    [persist],
  );

  return {
    ready: Boolean(packId),
    executions,
    issue,
    startStep,
    completeStep,
    releaseHold,
    inspectStep,
    close,
    progressOf: deriveChecklistProgress,
    reload,
  };
}
