/** The session act layer: the acts by which register data
 * lawfully changes inside the app. A count session generates its
 * lines from its scope at opening; entry records counted
 * quantities and scan states; the close posts the session with
 * an adjustment record for every variance line, its reason
 * stated. A receipt records against a requisition. A photo
 * attach creates the asset records (original plus a display
 * rendition produced on canvas) and the depicts mapping, and
 * holds the payloads for the asset-delta export. These are act
 * records, written as the paper acts state them; derivations
 * over them are the backend's, recomputed at the next bundle
 * build. Variance shown in the app is arithmetic over served
 * data (counted minus expected), under the render-only
 * carve-out. */
import type { TrackerDb, Row } from "./db";
import { sha256Hex } from "./hash";
import { itemsInLocationSubtree } from "./queries";
import type { TrackerStore } from "./store";

function newId(prefix: string): string {
  return prefix + Date.now().toString(36).toUpperCase() +
    Math.floor(Math.random() * 46656).toString(36).toUpperCase().padStart(3, "0");
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

export interface SessionScope {
  locationId?: string;
  kitId?: string;
  itemId?: string;
}

export function openCountSession(
  db: TrackerDb, scope: SessionScope, counter: string, mode: string
): string {
  const id = newId("CS-");
  let items: Row[] = [];
  let scopeRef = "";
  if (scope.locationId) {
    items = itemsInLocationSubtree(db, scope.locationId,
      "i.id, i.qty_on_hand_num", "ORDER BY i.id");
    scopeRef = `location:${scope.locationId}`;
  } else if (scope.kitId) {
    items = db.query(
      `SELECT i.id, i.qty_on_hand_num FROM items i
         JOIN kit_members km ON km.item_id = i.id
        WHERE km.kit_id = ? ORDER BY i.id`,
      [scope.kitId]
    );
    scopeRef = `kit:${scope.kitId}`;
  } else if (scope.itemId) {
    items = db.query(
      "SELECT id, qty_on_hand_num FROM items WHERE id = ? ORDER BY id",
      [scope.itemId]
    );
    scopeRef = `item:${scope.itemId}`;
  }
  db.run(
    `INSERT INTO count_sessions (id, scope_location_id, scope_kit_id, scope_ref,
       mode, state, opened_on, counter, basis_class, verification_status)
     VALUES (?, ?, ?, ?, ?, 'open', ?, ?, 'held', 'provisional')`,
    [id, scope.locationId ?? null, scope.kitId ?? null, scopeRef, mode, today(), counter]
  );
  items.forEach((item, i) => {
    db.run(
      `INSERT INTO count_lines (session_id, item_id, position, expected_qty,
         counted_qty, scan_state) VALUES (?, ?, ?, ?, NULL, 'not_scanned')`,
      [id, item.id, i + 1, item.qty_on_hand_num]
    );
  });
  return id;
}

export function setCountLine(
  db: TrackerDb, sessionId: string, itemId: string,
  countedQty: number | null, scanState: string
): void {
  db.run(
    "UPDATE count_lines SET counted_qty = ?, scan_state = ? WHERE session_id = ? AND item_id = ?",
    [countedQty, scanState, sessionId, itemId]
  );
}

export function addUnexpectedLine(
  db: TrackerDb, sessionId: string, itemId: string, countedQty: number
): void {
  const maxPos = db.queryOne(
    "SELECT MAX(position) AS p FROM count_lines WHERE session_id = ?", [sessionId]);
  db.run(
    `INSERT INTO count_lines (session_id, item_id, position, expected_qty,
       counted_qty, scan_state) VALUES (?, ?, ?, NULL, ?, 'unexpected')`,
    [sessionId, itemId, (Number(maxPos?.p ?? 0) + 1), countedQty]
  );
}

export interface CloseSummary {
  lines: number;
  found: number;
  notScanned: number;
  unexpected: number;
  variances: number;
}

export function closeCountSession(
  db: TrackerDb, sessionId: string, author: string, reason: string
): CloseSummary {
  const lines = db.query(
    "SELECT item_id, expected_qty, counted_qty, scan_state FROM count_lines WHERE session_id = ?",
    [sessionId]
  );
  let variances = 0;
  for (const line of lines) {
    const expected = line.expected_qty as number | null;
    const counted = line.counted_qty as number | null;
    if (counted !== null && expected !== null && counted !== expected) {
      variances += 1;
      db.run(
        `INSERT INTO count_adjustments (id, session_id, item_id, recount_qty,
           reason, author, adjusted_on) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [newId("CA-"), sessionId, line.item_id, counted, reason, author, today()]
      );
    }
  }
  db.run(
    "UPDATE count_sessions SET state = 'closed', closed_on = ? WHERE id = ?",
    [today(), sessionId]
  );
  return {
    lines: lines.length,
    found: lines.filter((l) => l.scan_state === "found").length,
    notScanned: lines.filter((l) => l.scan_state === "not_scanned").length,
    unexpected: lines.filter((l) => l.scan_state === "unexpected").length,
    variances,
  };
}

export function recordReceipt(
  db: TrackerDb, requisitionId: string, qty: number, receiver: string,
  locationId: string | null
): string {
  const id = newId("RC-");
  db.run(
    `INSERT INTO receipts (id, requisition_id, qty_received, received_on,
       receiver, location_id, basis_class, verification_status)
     VALUES (?, ?, ?, ?, ?, ?, 'held', 'provisional')`,
    [id, requisitionId, qty, today(), receiver, locationId]
  );
  return id;
}

const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

async function makeRendition(bytes: Uint8Array, mediaType: string): Promise<Uint8Array> {
  const blob = new Blob([bytes as BlobPart], { type: mediaType });
  const bitmap = await createImageBitmap(blob);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return bytes;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const out = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.8));
  return out ? new Uint8Array(await out.arrayBuffer()) : bytes;
}

export async function attachPhoto(
  store: TrackerStore, itemId: string, fileBytes: Uint8Array,
  filename: string, mediaType: string, caption: string
): Promise<string> {
  const db = store.db;
  if (!db) throw new Error("no records pack is open");
  const type = mediaType || "image/jpeg";
  const ext = EXT_BY_TYPE[type] ?? ".jpg";
  const digest = await sha256Hex(fileBytes);
  const originalId = "AST-" + digest.slice(0, 12).toUpperCase();
  const originalKey = `${digest.slice(0, 2)}/${digest}${ext}`;
  const renditionBytes = await makeRendition(fileBytes, type);
  const renditionDigest = await sha256Hex(renditionBytes);
  const renditionId = "AST-" + renditionDigest.slice(0, 12).toUpperCase();
  const renditionKey = `${renditionDigest.slice(0, 2)}/${renditionDigest}.jpg`;
  db.run(
    `INSERT INTO assets (id, kind, scheme, storage_key, sha256, byte_size,
       media_type, source_artifact, basis_class, grade, rendition_state,
       status, intake_status, original_filename, caption)
     VALUES (?, 'photo', 'local', ?, ?, ?, ?, ?, 'held', 'asset-visual',
       'ready', 'stored', 'registered', ?, ?)`,
    [originalId, originalKey, digest, fileBytes.length, type, filename, filename, caption]
  );
  db.run(
    `INSERT INTO assets (id, kind, scheme, storage_key, sha256, byte_size,
       media_type, basis_class, rendition_of, rendition_role, status,
       intake_status)
     VALUES (?, 'photo', 'local', ?, ?, ?, 'image/jpeg', 'held', ?,
       'display', 'stored', 'registered')`,
    [renditionId, renditionKey, renditionDigest, renditionBytes.length, originalId]
  );
  db.run(
    `INSERT INTO media_mappings (asset_id, entity_kind, entity_id,
       coverage_kind, region_kind, region_value)
     VALUES (?, 'item', ?, 'depicts', 'subject', ?)`,
    [originalId, itemId, itemId]
  );
  store.sessionAssets.set(originalKey, {
    assetId: originalId, storageKey: originalKey, bytes: fileBytes,
    sha256: digest, byteSize: fileBytes.length, kind: "photo", renditionOf: null,
  });
  store.sessionAssets.set(renditionKey, {
    assetId: renditionId, storageKey: renditionKey, bytes: renditionBytes,
    sha256: renditionDigest, byteSize: renditionBytes.length, kind: "photo",
    renditionOf: originalId,
  });
  if (store.cache) {
    await store.cache.put(originalKey, fileBytes);
    await store.cache.put(renditionKey, renditionBytes);
  }
  return originalId;
}
