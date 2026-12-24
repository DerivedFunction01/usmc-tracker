/** OH-10 / CP-44 served downtime layer: the performing port for the
 * downtime period arc (downtime plan D-1 to D-5). Every act is built
 * through its domain contract in workflowContracts.ts, so validation
 * binds at performance: the reserved block at opening, the
 * identifier-in-block rule at register minting, segregation at
 * confirmation, and the reconciliation at closing. Confirmed back-fit
 * proposals land as count entries through the served session acts
 * (D-4's count leg); a proposal whose subject already stands in the
 * period session is decided as a conflict by the confirmer, never an
 * overwrite. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { store } from "../../instance";
import { deriveDowntimePacket, listCountLines, type DowntimePacket } from "../../queries";
import {
  addUnexpectedLine,
  closeCountSession,
  openCountSession,
  setCountLine,
} from "../../sessions";
import {
  buildDowntimeBackfitProposal,
  buildDowntimeClosing,
  buildDowntimePeriodRecord,
  buildDowntimeRegisterLine,
  decideDowntimeBackfitProposal,
} from "../../domain/governance/workflowContracts";
import type {
  DowntimePeriodRecord,
  DowntimeReservedRange,
  DowntimeSeverity,
} from "../../waveA/types";
import {
  getActiveOperatorId,
  listDowntimePeriods,
  putDowntimePeriod,
} from "../../waveA/waveAStateAdapter";
import { useStoreVersion } from "../store/useStoreSubscription";

/** Severity labels served display-ready from this layer. */
export const DOWNTIME_SEVERITY_LABELS: Record<DowntimeSeverity, string> = {
  under_threshold: "Expected return under the long threshold",
  over_threshold: "Expected return over the long threshold",
  single_capability: "Single-capability loss",
};

function makeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

export interface DowntimePort {
  ready: boolean;
  periods: DowntimePeriodRecord[];
  openPeriod: (input: {
    scopeKind: DowntimePeriodRecord["scopeKind"];
    scopeRef: string;
    severity: DowntimeSeverity;
    reason: string;
    identifierPrefix: string;
    reservedRanges: DowntimeReservedRange[];
    retention: string;
  }) => Promise<DowntimePeriodRecord>;
  appendRegisterLine: (
    period: DowntimePeriodRecord,
    input: { workCenter: string; seq: number; subjectRef: string; action: string }
  ) => Promise<DowntimePeriodRecord>;
  propose: (
    period: DowntimePeriodRecord,
    input: {
      registerLineId: string;
      itemId: string;
      countedQty: number | null;
      illegible?: boolean;
      provenance: string;
    }
  ) => Promise<DowntimePeriodRecord>;
  decide: (
    period: DowntimePeriodRecord,
    proposalId: string,
    decision: "confirmed" | "held" | "conflict",
    decidedBy: string,
    heldReason?: string | null
  ) => Promise<DowntimePeriodRecord>;
  closePeriod: (
    period: DowntimePeriodRecord,
    attestation: string
  ) => Promise<DowntimePeriodRecord>;
  packetFor: (period: DowntimePeriodRecord) => DowntimePacket | null;
  reload: () => Promise<void>;
}

export function useDowntime(): DowntimePort {
  const version = useStoreVersion();
  const packId = store.manifest?.pack_id ?? "";
  const db = store.db;
  const [periods, setPeriods] = useState<DowntimePeriodRecord[]>([]);

  const reload = useCallback(async () => {
    if (!packId) {
      setPeriods([]);
      return;
    }
    const all = await listDowntimePeriods(packId);
    setPeriods([...all].sort((a, b) => b.openedAtIso.localeCompare(a.openedAtIso)));
  }, [packId]);

  useEffect(() => {
    void reload();
  }, [reload, version]);

  const save = useCallback(
    async (rec: DowntimePeriodRecord) => {
      await putDowntimePeriod(rec);
      await reload();
      return rec;
    },
    [reload]
  );

  const openPeriod: DowntimePort["openPeriod"] = useCallback(
    async (input) => {
      if (!packId) throw new Error("Downtime open failed: no pack stands loaded.");
      const standing = await listDowntimePeriods(packId);
      const clash = standing.find(
        (p) => p.state === "open" && p.scopeKind === input.scopeKind && p.scopeRef === input.scopeRef
      );
      if (clash) {
        throw new Error(
          `Downtime open refused: period ${clash.periodId} already stands open against this scope (D-1).`
        );
      }
      const rec = buildDowntimePeriodRecord({
        periodId: makeId("DTP"),
        packSha256: packId,
        openedBy: getActiveOperatorId(packId),
        scopeKind: input.scopeKind,
        scopeRef: input.scopeRef,
        severity: input.severity,
        reason: input.reason,
        identifierPrefix: input.identifierPrefix,
        reservedRanges: input.reservedRanges,
        retention: input.retention,
      });
      return save({ ...rec });
    },
    [packId, save]
  );

  const appendRegisterLine: DowntimePort["appendRegisterLine"] = useCallback(
    async (period, input) => {
      const line = buildDowntimeRegisterLine(period, {
        ...input,
        initiator: getActiveOperatorId(period.packSha256),
      });
      return save({ ...period, registerLines: [...period.registerLines, { ...line }] });
    },
    [save]
  );

  const propose: DowntimePort["propose"] = useCallback(
    async (period, input) => {
      const proposal = buildDowntimeBackfitProposal(period, {
        proposalId: makeId("DBP"),
        registerLineId: input.registerLineId,
        itemId: input.itemId,
        countedQty: input.countedQty,
        illegible: input.illegible,
        originator: getActiveOperatorId(period.packSha256),
        provenance: input.provenance,
      });
      return save({ ...period, proposals: [...period.proposals, { ...proposal }] });
    },
    [save]
  );

  const decide: DowntimePort["decide"] = useCallback(
    async (period, proposalId, decision, decidedBy, heldReason) => {
      const proposal = period.proposals.find((p) => p.proposalId === proposalId);
      if (!proposal) throw new Error(`Back-fit decision failed: proposal ${proposalId} does not stand.`);
      const decided = decideDowntimeBackfitProposal(
        proposal,
        decision,
        decidedBy,
        heldReason ?? null
      );
      let next: DowntimePeriodRecord = {
        ...period,
        proposals: period.proposals.map((p) => (p.proposalId === proposalId ? { ...decided } : p)),
      };
      if (decision === "confirmed" && db && !decided.illegible && decided.countedQty !== null) {
        // D-4's count leg: a confirmed count proposal lands through the
        // served session acts, in the period's one back-fit count
        // session (opened against the period's scope at its first
        // confirmed proposal, closed with the period). A subject
        // standing as a line of that session is set on its line; a new
        // subject lands as an unexpected line. No subject is overwritten
        // silently: a subject already counted in the session is the
        // confirmer's conflict call, made on the surface before here.
        let sessionId = period.backfitSessionId ?? null;
        if (!sessionId) {
          const scope =
            period.scopeKind === "location"
              ? { locationId: period.scopeRef }
              : period.scopeKind === "kit"
                ? { kitId: period.scopeRef }
                : { itemId: decided.itemId };
          sessionId = openCountSession(db, scope, decided.decidedBy ?? decided.originator, "sighted");
          next = { ...next, backfitSessionId: sessionId };
        }
        const lines = listCountLines(db, sessionId);
        if (lines.some((l) => String(l.item_id) === decided.itemId)) {
          setCountLine(db, sessionId, decided.itemId, decided.countedQty, "found");
        } else {
          addUnexpectedLine(db, sessionId, decided.itemId);
          setCountLine(db, sessionId, decided.itemId, decided.countedQty, "found");
        }
        store.afterMutation();
      }
      return save(next);
    },
    [db, save]
  );

  const closePeriod: DowntimePort["closePeriod"] = useCallback(
    async (period, attestation) => {
      const closing = buildDowntimeClosing(period, {
        closedBy: getActiveOperatorId(period.packSha256),
        attestation,
      });
      if (db && period.backfitSessionId) {
        closeCountSession(db, period.backfitSessionId, closing.closedBy, {});
        store.afterMutation();
      }
      return save({ ...period, state: "closed", closing: { ...closing } });
    },
    [db, save]
  );

  const packetFor = useCallback(
    (period: DowntimePeriodRecord) => {
      if (!db) return null;
      return deriveDowntimePacket(db, period);
    },
    [db]
  );

  return useMemo(
    () => ({
      ready: Boolean(packId),
      periods,
      openPeriod,
      appendRegisterLine,
      propose,
      decide,
      closePeriod,
      packetFor,
      reload,
    }),
    [packId, periods, openPeriod, appendRegisterLine, propose, decide, closePeriod, packetFor, reload]
  );
}
