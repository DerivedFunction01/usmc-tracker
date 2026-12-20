/** The programmatic API: the same acts the surfaces perform,
 * exposed on window.TrackerApp so the round-trip harness (and
 * any later tooling) drives the app's own code paths rather than
 * a test double. */
import { store } from "./core/instance";
import {
  openCountSession, setCountLine, addUnexpectedLine, closeCountSession,
  recordReceipt, attachPhoto, type CloseSummary,
} from "./core/sessions";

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
  openCountSession(scope: { locationId?: string; kitId?: string }, counter: string, mode = "sighted") {
    if (!store.db) throw new Error("no records pack is open");
    return openCountSession(store.db, scope, counter, mode);
  },
  setCountLine(sessionId: string, itemId: string, countedQty: number | null, scanState: string) {
    if (!store.db) throw new Error("no records pack is open");
    setCountLine(store.db, sessionId, itemId, countedQty, scanState);
  },
  addUnexpectedLine(sessionId: string, itemId: string, countedQty: number) {
    if (!store.db) throw new Error("no records pack is open");
    addUnexpectedLine(store.db, sessionId, itemId, countedQty);
  },
  closeCountSession(sessionId: string, author: string, reason: string): CloseSummary {
    if (!store.db) throw new Error("no records pack is open");
    const summary = closeCountSession(store.db, sessionId, author, reason);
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
  async exportRecordsPack(exporter: string) { return store.exportRecordsPack(exporter); },
  async exportAssetDelta(exporter: string) { return store.exportAssetDelta(exporter); },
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
