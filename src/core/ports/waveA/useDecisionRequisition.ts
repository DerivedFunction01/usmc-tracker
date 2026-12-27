/** CP-17 / SF2 / CB-SF2 performing ports for the decision act and
 * the requisition leg, with SN-11's shortfall-to-requisition flow.
 * Every performed act is built through its domain contract in
 * decisionContracts.ts, so validation binds at performance; no act
 * is assembled in a component. A decision of kind order that names
 * a document number and a quantity raises its requisition in the
 * same performance, so the shortfall-to-requisition flow stands as
 * one act from the deciding surface. */
import { useCallback, useEffect, useState } from "react";
import { store } from "../../instance";
import {
  buildDecisionActRecord,
  buildRequisitionRecord,
  latestDecisionByMatter,
  requisitionNextStates,
  transitionRequisition,
} from "../../domain/governance/decisionContracts";
import type {
  DecisionActKind,
  DecisionActRecord,
  RequisitionPipelineState,
  RequisitionRecord,
} from "../../waveA/types";
import {
  appendDecisionAct,
  getActiveOperatorId,
  listDecisionActs,
  listRequisitions,
  putRequisition,
} from "../../waveA/waveAStateAdapter";
import { useStoreVersion } from "../store/useStoreSubscription";

function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export interface DecisionActsPort {
  ready: boolean;
  acts: DecisionActRecord[];
  standingByMatter: Map<string, DecisionActRecord>;
  perform: (
    matterItemId: string,
    kind: DecisionActKind,
    grounds: string,
    opts?: {
      transferToLocationId?: string | null;
      raiseRequisition?: { documentNumber: string; quantity: number; sourceShortfallRef?: string | null };
    }
  ) => Promise<{ decision: DecisionActRecord; requisition: RequisitionRecord | null }>;
  reload: () => Promise<void>;
}

export function useDecisionActs(): DecisionActsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [acts, setActs] = useState<DecisionActRecord[]>([]);

  const reload = useCallback(async () => {
    if (!packId) {
      setActs([]);
      return;
    }
    const all = await listDecisionActs(packId);
    setActs([...all].sort((a, b) => a.recordedAtIso.localeCompare(b.recordedAtIso)));
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const perform = useCallback(
    async (
      matterItemId: string,
      kind: DecisionActKind,
      grounds: string,
      opts?: {
        transferToLocationId?: string | null;
        raiseRequisition?: { documentNumber: string; quantity: number; sourceShortfallRef?: string | null };
      }
    ) => {
      if (!packId) {
        throw new Error("Decision failed: no pack stands loaded.");
      }
      const author = getActiveOperatorId(packId);
      const standing = latestDecisionByMatter(acts).get(matterItemId) ?? null;
      if (opts?.raiseRequisition && kind !== "order") {
        throw new Error("Decision failed: a requisition is raised by an order decision.");
      }
      const decisionId = makeId("DEC");
      const requisitionId = opts?.raiseRequisition ? makeId("REQ") : null;
      const decision = buildDecisionActRecord({
        decisionId,
        packSha256: packId,
        matterItemId,
        kind,
        author,
        grounds,
        supersedesDecisionId: standing?.decisionId ?? null,
        transferToLocationId: opts?.transferToLocationId ?? null,
        requisitionId,
      });
      let requisition: RequisitionRecord | null = null;
      if (opts?.raiseRequisition && requisitionId) {
        requisition = buildRequisitionRecord({
          requisitionId,
          packSha256: packId,
          documentNumber: opts.raiseRequisition.documentNumber,
          itemId: matterItemId,
          quantity: opts.raiseRequisition.quantity,
          raisedBy: author,
          sourceDecisionId: decisionId,
          sourceShortfallRef: opts.raiseRequisition.sourceShortfallRef ?? null,
        });
        await putRequisition(requisition);
      }
      await appendDecisionAct(decision);
      await reload();
      return { decision, requisition };
    },
    [packId, acts, reload]
  );

  return {
    ready: Boolean(packId),
    acts,
    standingByMatter: latestDecisionByMatter(acts),
    perform,
    reload,
  };
}

export interface RequisitionsPort {
  ready: boolean;
  requisitions: RequisitionRecord[];
  raise: (
    itemId: string,
    documentNumber: string,
    quantity: number,
    opts?: { sourceDecisionId?: string | null; sourceShortfallRef?: string | null }
  ) => Promise<RequisitionRecord>;
  transition: (
    record: RequisitionRecord,
    next: RequisitionPipelineState,
    note?: string
  ) => Promise<RequisitionRecord>;
  reload: () => Promise<void>;
}

export function useRequisitions(): RequisitionsPort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const [requisitions, setRequisitions] = useState<RequisitionRecord[]>([]);

  const reload = useCallback(async () => {
    if (!packId) {
      setRequisitions([]);
      return;
    }
    const all = await listRequisitions(packId);
    setRequisitions([...all].sort((a, b) => a.raisedAtIso.localeCompare(b.raisedAtIso)));
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const raise = useCallback(
    async (
      itemId: string,
      documentNumber: string,
      quantity: number,
      opts?: { sourceDecisionId?: string | null; sourceShortfallRef?: string | null }
    ) => {
      if (!packId) {
        throw new Error("Requisition failed: no pack stands loaded.");
      }
      const rec = buildRequisitionRecord({
        requisitionId: makeId("REQ"),
        packSha256: packId,
        documentNumber,
        itemId,
        quantity,
        raisedBy: getActiveOperatorId(packId),
        sourceDecisionId: opts?.sourceDecisionId ?? null,
        sourceShortfallRef: opts?.sourceShortfallRef ?? null,
      });
      await putRequisition(rec);
      await reload();
      return rec;
    },
    [packId, reload]
  );

  const transition = useCallback(
    async (record: RequisitionRecord, next: RequisitionPipelineState, note = "") => {
      if (!packId) {
        throw new Error("Requisition failed: no pack stands loaded.");
      }
      const moved = transitionRequisition(record, next, getActiveOperatorId(packId), note);
      await putRequisition(moved);
      await reload();
      return moved;
    },
    [packId, reload]
  );

  return { ready: Boolean(packId), requisitions, raise, transition, reload };
}

export { requisitionNextStates };
