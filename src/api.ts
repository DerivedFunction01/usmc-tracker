/** The programmatic API: the same acts the surfaces perform,
 * exposed on window.TrackerApp so the round-trip harness (and
 * any later tooling) drives the app's own code paths rather than
 * a test double. */
import { store } from "./core/instance";
import {
  openCountSession, setCountLine, addUnexpectedLine, addProvisionalLine,
  recordLineAct, closeCountSession,
  recordReceipt, attachPhoto, type CloseAccounting, type LineActInput,
} from "./core/sessions";
import type { VarianceReasonCode } from "./core/domain/governance/countContracts";
import type { SessionIdentity } from "./core/domain/persistence";
import {
  listTurnoverSnapshots, putTurnoverSnapshot,
} from "./core/waveA/waveAStateAdapter";
import type { TurnoverSnapshotRecord } from "./core/waveA/types";

export const api = {
  version: 1,
  store,
  async init() { await store.init(); },
  async loadRecordsPack(bytes: Uint8Array) { return store.loadRecordsPack(bytes); },
  async loadAssetPack(bytes: Uint8Array) { return store.loadAssetPack(bytes); },
  async missingAssets() { return store.missingAssets(); },
  requiredAssets() { return store.requiredAssets(); },
  served(name: string) { return store.served(name); },
  query(sql: string, params: unknown[] = []) {
    if (!store.db) throw new Error("no records pack is open");
    return store.db.query(sql, params);
  },
  openCountSession(scope: { locationId?: string; kitId?: string; itemId?: string }, counter: string, mode = "blind") {
    if (!store.db) throw new Error("no records pack is open");
    return openCountSession(store.db, scope, counter, mode);
  },
  setCountLine(sessionId: string, itemId: string, countedQty: number | null, scanState: string) {
    if (!store.db) throw new Error("no records pack is open");
    setCountLine(store.db, sessionId, itemId, countedQty, scanState);
  },
  addUnexpectedLine(sessionId: string, itemId: string) {
    if (!store.db) throw new Error("no records pack is open");
    addUnexpectedLine(store.db, sessionId, itemId);
  },
  recordLineAct(sessionId: string, itemId: string, input: LineActInput) {
    if (!store.db) throw new Error("no records pack is open");
    const result = recordLineAct(store.db, sessionId, itemId, input);
    void store.afterMutation();
    return result;
  },
  addProvisionalLine(sessionId: string, foundCode: string, countedQty: number, actor: string, idempotencyKey: string) {
    if (!store.db) throw new Error("no records pack is open");
    const result = addProvisionalLine(store.db, sessionId, foundCode, countedQty, actor, idempotencyKey);
    void store.afterMutation();
    return result;
  },
  closeCountSession(
    sessionId: string, author: string, reasons: Record<string, VarianceReasonCode> = {}
  ): CloseAccounting {
    if (!store.db) throw new Error("no records pack is open");
    const summary = closeCountSession(store.db, sessionId, author, reasons);
    void store.afterMutation();
    return summary;
  },
  recordReceipt(requisitionId: string, qty: number, receiver: string) {
    if (!store.db) throw new Error("no records pack is open");
    const id = recordReceipt(store.db, requisitionId, qty, receiver, null);
    void store.afterMutation();
    return id;
  },
  async attachPhoto(itemId: string, bytes: Uint8Array, filename: string, mediaType: string, caption = "") {
    const id = await attachPhoto(store, itemId, bytes, filename, mediaType, caption);
    await store.afterMutation();
    return id;
  },
  workingStateInfo() {
    return {
      sentinel: store.sentinel, report: store.report, form: store.workingStateForm,
      selection: store.report.workingStateSelection,
    };
  },
  async exportRecordsPack(identity: SessionIdentity) { return store.exportRecordsPack(identity); },
  async putTurnoverSnapshot(rec: TurnoverSnapshotRecord) { return putTurnoverSnapshot(rec); },
  async listTurnoverSnapshots(packId: string) { return listTurnoverSnapshots(packId); },
  async exportAssetDelta(identity: SessionIdentity) { return store.exportAssetDelta(identity); },
  async plateImageUrl(plateId: string) {
    const images = store.plateImages(plateId);
    for (const img of images) {
      const key = String(img.rendition_key || img.storage_key);
      const type = String(img.rendition_key ? img.rendition_type : img.media_type);
      const url = await store.assetUrl(key, type);
      if (url) return url;
    }
    return null;
  },
};

export type TrackerApi = typeof api;
