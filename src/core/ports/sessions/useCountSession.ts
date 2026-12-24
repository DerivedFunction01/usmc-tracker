/** Headless port for Sessions (Count Sessions + Receipts) view.
 * All five mutating paths persist via store.afterMutation() (E3). */
import { useCallback, useMemo } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  countAdjustmentsForSession,
  getCountSessionById,
  listCountLines,
  listCountSessions,
  listKits,
  listLocationScopes,
  listRequisitions,
} from "../../queries";
import {
  addUnexpectedLine as actAddUnexpectedLine,
  closeCountSession as actCloseCountSession,
  openCountSession as actOpenCountSession,
  recordReceipt as actRecordReceipt,
  setCountLine as actSetCountLine,
  type CloseSummary,
  type SessionScope,
} from "../../sessions";
import { useStoreVersion } from "../store/useStoreSubscription";

export type { CloseSummary, SessionScope };

export interface CountSessionPort {
  ready: boolean;
  sessions: Row[];
  locations: Row[];
  kits: Row[];
  requisitions: Row[];
  session: Row | null;
  sessionOpen: boolean;
  lines: Row[];
  adjustmentsCount: number;
  openSession: (scope: SessionScope, counter: string, mode: string) => string;
  setLine: (sessionId: string, itemId: string, countedQty: number | null, scanState: string) => void;
  addUnexpected: (sessionId: string, itemId: string, countedQty: number) => void;
  closeSession: (sessionId: string, author: string, reason: string) => CloseSummary;
  recordReceipt: (requisitionId: string, qty: number, receiver: string, locationId?: string | null) => string;
}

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
        requisitions: [] as Row[],
        session: null as Row | null,
        sessionOpen: false,
        lines: [] as Row[],
        adjustmentsCount: 0,
      };
    }

    const session = sessionId ? getCountSessionById(db, sessionId) : null;
    const sessionOpen = session?.state === "open";

    return {
      ready: true,
      sessions: listCountSessions(db),
      locations: listLocationScopes(db),
      kits: listKits(db),
      requisitions: listRequisitions(db),
      session,
      sessionOpen,
      lines: sessionId ? listCountLines(db, sessionId) : [],
      adjustmentsCount: session && !sessionOpen
        ? countAdjustmentsForSession(db, String(session.id))
        : 0,
    };
  }, [version, sessionId]);

  const openSession = useCallback((scope: SessionScope, counter: string, mode: string): string => {
    if (!store.db) throw new Error("no records pack is open");
    const id = actOpenCountSession(store.db, scope, counter, mode);
    void store.afterMutation();
    return id;
  }, []);

  const setLine = useCallback(
    (sid: string, itemId: string, countedQty: number | null, scanState: string): void => {
      if (!store.db) throw new Error("no records pack is open");
      actSetCountLine(store.db, sid, itemId, countedQty, scanState);
      void store.afterMutation();
    },
    []
  );

  const addUnexpected = useCallback((sid: string, itemId: string, countedQty: number): void => {
    if (!store.db) throw new Error("no records pack is open");
    actAddUnexpectedLine(store.db, sid, itemId, countedQty);
    void store.afterMutation();
  }, []);

  const closeSession = useCallback(
    (sid: string, author: string, reason: string): CloseSummary => {
      if (!store.db) throw new Error("no records pack is open");
      const summary = actCloseCountSession(store.db, sid, author, reason);
      void store.afterMutation();
      return summary;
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
    setLine,
    addUnexpected,
    closeSession,
    recordReceipt,
  };
}
