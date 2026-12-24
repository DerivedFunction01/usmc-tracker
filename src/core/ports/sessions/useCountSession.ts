/** Headless port for Sessions (Count Sessions + Receipts) view.
 * All mutating paths persist via store.afterMutation() (E3). The
 * count acts ride the C9 act layer: every capture, review, and
 * close act is built through the domain count contract and appended
 * to the session's capture events before the surface confirms. */
import { useCallback, useMemo } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  countAdjustmentsForSession,
  deriveCountLineStates,
  deriveCycleProgramme,
  getCountPolicy,
  getCountSessionById,
  listCountAdjustments,
  listCountLines,
  listCountSessions,
  listKits,
  listLocationScopes,
  listRegisterItemOptions,
  listRequisitions,
  type CountLineStanding,
  type CycleScopeStanding,
} from "../../queries";
import type {
  CountPolicy,
  VarianceReasonCode,
} from "../../domain/governance/countContracts";
import {
  addProvisionalLine as actAddProvisionalLine,
  addUnexpectedLine as actAddUnexpectedLine,
  attachPhoto as actAttachPhoto,
  closeCountSession as actCloseCountSession,
  deriveSessionClosePacket,
  openCountSession as actOpenCountSession,
  recordLineAct as actRecordLineAct,
  recordReceipt as actRecordReceipt,
  type CloseAccounting,
  type LineActInput,
  type LineActResult,
  type CloseSummary,
  type SessionClosePacket,
  type SessionScope,
} from "../../sessions";
import { useStoreVersion } from "../store/useStoreSubscription";

export type { CloseAccounting, CloseSummary, LineActResult, SessionClosePacket, SessionScope };
export type { CountLineStanding, CycleScopeStanding };
export {
  VARIANCE_REASON_CODES,
  VARIANCE_REASON_LABELS,
  type VarianceReasonCode,
} from "../../domain/governance/countContracts";

export interface CountSessionPort {
  ready: boolean;
  sessions: Row[];
  locations: Row[];
  kits: Row[];
  items: Row[];
  requisitions: Row[];
  session: Row | null;
  sessionOpen: boolean;
  lines: Row[];
  lineStates: Map<string, CountLineStanding>;
  adjustments: Row[];
  adjustmentsCount: number;
  policy: CountPolicy;
  cycleProgramme: CycleScopeStanding[];
  closePacket: SessionClosePacket | null;
  openSession: (scope: SessionScope, counter: string, mode: string) => string;
  recordAct: (sessionId: string, itemId: string, input: LineActInput) => LineActResult;
  addUnexpected: (sessionId: string, itemId: string) => void;
  addProvisional: (
    sessionId: string, foundCode: string, countedQty: number, actor: string, idempotencyKey: string
  ) => LineActResult;
  closeSession: (
    sessionId: string, author: string, reasons: Record<string, string>
  ) => CloseAccounting;
  attachEvidence: (itemId: string, file: File, caption?: string) => Promise<string>;
  recordReceipt: (requisitionId: string, qty: number, receiver: string, locationId?: string | null) => string;
}

const EMPTY_STATES = new Map<string, CountLineStanding>();

export function useCountSession(sessionId: string | null): CountSessionPort {
  const version = useStoreVersion();

  const data = useMemo(() => {
    void version;
    const db = store.db;
    if (!db) {
      return {
        ready: false,
        sessions: [] as Row[],
        locations: [] as Row[],
        kits: [] as Row[],
        items: [] as Row[],
        requisitions: [] as Row[],
        session: null as Row | null,
        sessionOpen: false,
        lines: [] as Row[],
        lineStates: EMPTY_STATES,
        adjustments: [] as Row[],
        adjustmentsCount: 0,
        policy: null as unknown as CountPolicy,
        cycleProgramme: [] as CycleScopeStanding[],
        closePacket: null as SessionClosePacket | null,
      };
    }

    const session = sessionId ? getCountSessionById(db, sessionId) : null;
    const sessionOpen = session?.state === "open";
    const policy = getCountPolicy(db);
    const todayIso = new Date().toISOString().slice(0, 10);
    const locationNames = new Map(
      listLocationScopes(db).map((l) => [String(l.id), String(l.name ?? l.id)]));
    const kitNames = new Map(
      listKits(db).map((k) => [String(k.id), String(k.name ?? k.id)]));
    const itemNames = new Map(
      listRegisterItemOptions(db).map((i) => [
        String(i.id), String(i.canonical_name ?? i.name_as_written ?? i.id)]));
    const sessions = listCountSessions(db).map((s) => {
      const ref = String(s.scope_ref ?? "");
      const [kind, refId] = ref.split(":", 2);
      const scopeLabel = kind === "location"
        ? locationNames.get(refId) ?? ref
        : kind === "kit"
          ? kitNames.get(refId) ?? ref
          : kind === "item"
            ? itemNames.get(refId) ?? ref
            : ref;
      return {
        ...s,
        state_label: s.state === "open" ? "Open" : "Closed",
        scope_label: scopeLabel,
      };
    });

    return {
      ready: true,
      sessions,
      locations: listLocationScopes(db),
      kits: listKits(db),
      items: listRegisterItemOptions(db),
      requisitions: listRequisitions(db),
      session,
      sessionOpen,
      lines: sessionId ? listCountLines(db, sessionId) : [],
      lineStates: sessionId ? deriveCountLineStates(db, sessionId) : EMPTY_STATES,
      adjustments: sessionId && !sessionOpen ? listCountAdjustments(db, sessionId) : [],
      adjustmentsCount: session && !sessionOpen
        ? countAdjustmentsForSession(db, String(session.id))
        : 0,
      policy,
      cycleProgramme: deriveCycleProgramme(db, policy, todayIso),
      closePacket: session && !sessionOpen && sessionId
        ? deriveSessionClosePacket(db, sessionId)
        : null,
    };
  }, [version, sessionId]);

  const openSession = useCallback((scope: SessionScope, counter: string, mode: string): string => {
    if (!store.db) throw new Error("no records pack is open");
    const id = actOpenCountSession(store.db, scope, counter, mode);
    void store.afterMutation();
    return id;
  }, []);

  const recordAct = useCallback(
    (sid: string, itemId: string, input: LineActInput): LineActResult => {
      if (!store.db) throw new Error("no records pack is open");
      const result = actRecordLineAct(store.db, sid, itemId, input);
      void store.afterMutation();
      return result;
    },
    []
  );

  const addUnexpected = useCallback((sid: string, itemId: string): void => {
    if (!store.db) throw new Error("no records pack is open");
    actAddUnexpectedLine(store.db, sid, itemId);
    void store.afterMutation();
  }, []);

  const addProvisional = useCallback(
    (sid: string, foundCode: string, countedQty: number, actor: string, idempotencyKey: string): LineActResult => {
      if (!store.db) throw new Error("no records pack is open");
      const result = actAddProvisionalLine(store.db, sid, foundCode, countedQty, actor, idempotencyKey);
      void store.afterMutation();
      return result;
    },
    []
  );

  const closeSession = useCallback(
    (sid: string, author: string, reasons: Record<string, string>): CloseAccounting => {
      if (!store.db) throw new Error("no records pack is open");
      const summary = actCloseCountSession(
        store.db, sid, author, reasons as Record<string, VarianceReasonCode>);
      void store.afterMutation();
      return summary;
    },
    []
  );

  const attachEvidence = useCallback(
    async (itemId: string, file: File, caption = ""): Promise<string> => {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const id = await actAttachPhoto(store, itemId, bytes, file.name, file.type, caption);
      await store.afterMutation();
      return id;
    },
    []
  );

  const recordReceipt = useCallback(
    (requisitionId: string, qty: number, receiver: string, locationId: string | null = null): string => {
      if (!store.db) throw new Error("no records pack is open");
      const id = actRecordReceipt(store.db, requisitionId, qty, receiver, locationId);
      void store.afterMutation();
      return id;
    },
    []
  );

  return {
    ...data,
    openSession,
    recordAct,
    addUnexpected,
    addProvisional,
    closeSession,
    attachEvidence,
    recordReceipt,
  };
}
