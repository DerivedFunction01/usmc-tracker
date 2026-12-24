/* The session act layer: the acts by which register data */
import type { TrackerDb, Row } from "./db";
import {
  buildCountLineAct,
  type CountLineActKind,
  type CountLineActRecord,
  type CountLineState,
  type VarianceReasonCode,
} from "./domain/governance/countContracts";
import { sha256Hex } from "./hash";
import { getCountPolicy } from "./queries";
// getCountPolicy is defined in queries.ts; the act layer reads the
// served policy through it on every act.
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

/** The count_line_acts table is additive in the records schema; a
 * records pack composed before it stood gains it on the working
 * copy at the first session act, standing data untouched. */
export function ensureCountActTables(db: TrackerDb): void {
  db.run(
    `CREATE TABLE IF NOT EXISTS count_line_acts (
       id TEXT PRIMARY KEY, session_id TEXT, item_id TEXT, kind TEXT,
       actor TEXT, counted_qty REAL, damaged_qty REAL, condition_code TEXT,
       reason_code TEXT, found_code TEXT, evidence_asset_id TEXT,
       idempotency_key TEXT UNIQUE, acted_on TEXT, resulting_state TEXT
     )`
  );
}

export function openCountSession(
  db: TrackerDb, scope: SessionScope, counter: string, mode: string
): string {
  ensureCountActTables(db);
  const id = newId("CS-");
  let items: Row[] = [];
  let scopeRef = "";
  if (scope.locationId) {
    // Walk order (C9): the scope's stored location sequence, then
    // each location's stored item sequence. The subtree carries its
    // locations' stored order from the recursive descent; positions
    // are assigned in that order, never in register-ID order.
    items = db.query(
      `WITH RECURSIVE sub(id, seq) AS (
         SELECT id, rowid FROM locations WHERE id = ?
         UNION ALL SELECT l.id, l.rowid FROM locations l JOIN sub ON l.parent_id = sub.id)
       SELECT i.id, i.qty_on_hand_num FROM items i
         JOIN sub ON sub.id = i.location_id
        ORDER BY sub.seq, i.rowid`,
      [scope.locationId]
    );
    scopeRef = `location:${scope.locationId}`;
  } else if (scope.kitId) {
    items = db.query(
      `SELECT i.id, i.qty_on_hand_num FROM items i
         JOIN kit_members km ON km.item_id = i.id
        WHERE km.kit_id = ? ORDER BY km.rowid`,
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

/** A register item found in the scope but standing on no line
 * enters as an uncounted unexpected line; its capture is a count
 * act on that line, judged a variance (no expected quantity) and
 * routed to review like any other. */
export function addUnexpectedLine(
  db: TrackerDb, sessionId: string, itemId: string
): void {
  const maxPos = db.queryOne(
    "SELECT MAX(position) AS p FROM count_lines WHERE session_id = ?", [sessionId]);
  db.run(
    `INSERT INTO count_lines (session_id, item_id, position, expected_qty,
       counted_qty, scan_state) VALUES (?, ?, ?, NULL, NULL, 'unexpected')`,
    [sessionId, itemId, (Number(maxPos?.p ?? 0) + 1)]
  );
}

/** A line's standing in the variance machine: the latest act's
 * resulting state, or the legacy capture summary for a line no act
 * has touched (a session opened before the act layer stood). */
export function deriveLineState(db: TrackerDb, sessionId: string, itemId: string): CountLineState {
  ensureCountActTables(db);
  const act = db.queryOne(
    `SELECT resulting_state FROM count_line_acts
      WHERE session_id = ? AND item_id = ? ORDER BY rowid DESC LIMIT 1`,
    [sessionId, itemId]
  );
  if (act) return String(act.resulting_state) as CountLineState;
  const line = db.queryOne(
    "SELECT counted_qty, scan_state FROM count_lines WHERE session_id = ? AND item_id = ?",
    [sessionId, itemId]
  );
  if (!line) return "uncounted";
  if (line.counted_qty !== null && line.counted_qty !== undefined) {
    return line.scan_state === "unexpected" ? "pending_review" : "counted";
  }
  return "uncounted";
}

export interface LineActInput {
  kind: CountLineActKind;
  actor: string;
  countedQty?: number | null;
  damagedQty?: number | null;
  conditionCode?: string | null;
  reasonCode?: VarianceReasonCode | null;
  foundCode?: string | null;
  evidenceAssetId?: string | null;
  idempotencyKey: string;
}

export interface LineActResult {
  act: Readonly<CountLineActRecord>;
  recountSessionId: string | null;
  replayed: boolean;
}

/**
 * Perform one count line act through the domain contract and append
 * it to the session's capture events. The append and the line
 * summary write land in the same mutation, before any confirmation
 * shows. An idempotency key that already stands returns the
 * standing act unappended: a repeated submission is the same act,
 * never a second one.
 */
export function recordLineAct(
  db: TrackerDb, sessionId: string, itemId: string, input: LineActInput
): LineActResult {
  ensureCountActTables(db);
  const standing = db.queryOne(
    "SELECT * FROM count_line_acts WHERE idempotency_key = ?",
    [input.idempotencyKey]
  );
  if (standing) {
    return {
      act: {
        actId: String(standing.id),
        sessionId,
        itemId: String(standing.item_id),
        kind: String(standing.kind) as CountLineActKind,
        actor: String(standing.actor),
        countedQty: (standing.counted_qty as number | null) ?? null,
        damagedQty: (standing.damaged_qty as number | null) ?? null,
        conditionCode: (standing.condition_code as string | null) ?? null,
        reasonCode: (standing.reason_code as VarianceReasonCode | null) ?? null,
        foundCode: (standing.found_code as string | null) ?? null,
        evidenceAssetId: (standing.evidence_asset_id as string | null) ?? null,
        idempotencyKey: String(standing.idempotency_key),
        actedOn: String(standing.acted_on),
        resultingState: String(standing.resulting_state) as CountLineState,
      },
      recountSessionId: null,
      replayed: true,
    };
  }
  const session = db.queryOne(
    "SELECT counter, state, mode FROM count_sessions WHERE id = ?",
    [sessionId]
  );
  if (!session) throw new Error(`no count session stands as ${sessionId}`);
  if (session.state !== "open") throw new Error(`count session ${sessionId} is not open`);
  const line = db.queryOne(
    "SELECT expected_qty FROM count_lines WHERE session_id = ? AND item_id = ?",
    [sessionId, itemId]
  );
  if (!line) throw new Error(`item ${itemId} is not a line of session ${sessionId}`);
  const policy = getCountPolicy(db);
  const act = buildCountLineAct(
    {
      actId: newId("CLA-"),
      sessionId,
      itemId,
      kind: input.kind,
      actor: input.actor,
      sessionCounter: String(session.counter ?? ""),
      currentState: deriveLineState(db, sessionId, itemId),
      expectedQty: (line.expected_qty as number | null) ?? null,
      countedQty: input.countedQty ?? null,
      damagedQty: input.damagedQty ?? null,
      conditionCode: input.conditionCode ?? null,
      reasonCode: input.reasonCode ?? null,
      foundCode: input.foundCode ?? null,
      evidenceAssetId: input.evidenceAssetId ?? null,
      idempotencyKey: input.idempotencyKey,
      actedOn: today(),
    },
    policy
  );
  db.run(
    `INSERT INTO count_line_acts (id, session_id, item_id, kind, actor,
       counted_qty, damaged_qty, condition_code, reason_code, found_code,
       evidence_asset_id, idempotency_key, acted_on, resulting_state)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      act.actId, act.sessionId, act.itemId, act.kind, act.actor,
      act.countedQty, act.damagedQty, act.conditionCode, act.reasonCode,
      act.foundCode, act.evidenceAssetId, act.idempotencyKey, act.actedOn,
      act.resultingState,
    ]
  );
  if (input.kind === "confirm" || input.kind === "count" || input.kind === "damaged") {
    setCountLine(db, sessionId, itemId, act.countedQty, "found");
  } else if (input.kind === "missing") {
    setCountLine(db, sessionId, itemId, 0, "not_scanned");
  } else if (input.kind === "provisional") {
    setCountLine(db, sessionId, itemId, act.countedQty, "unexpected");
  }
  let recountSessionId: string | null = null;
  if (input.kind === "recount") {
    recountSessionId = openCountSession(
      db, { itemId }, input.actor, String(session.mode ?? "blind")
    );
  }
  return { act, recountSessionId, replayed: false };
}

/**
 * An item found at the gear with no register record enters the
 * session as a provisional line under the code it was found by,
 * never as a dead end. The line carries no expected quantity; its
 * provisional act stands in the capture events, and the close
 * accounts it as a provisional finding.
 */
export function addProvisionalLine(
  db: TrackerDb, sessionId: string, foundCode: string, countedQty: number,
  actor: string, idempotencyKey: string
): LineActResult {
  ensureCountActTables(db);
  const code = foundCode.trim();
  if (!code) throw new Error("a provisional line names the code the item was found by");
  const registered = db.queryOne("SELECT id FROM items WHERE id = ?", [code]);
  if (registered) {
    throw new Error(`${code} stands in the register; add it as an unexpected line instead`);
  }
  const standingLine = db.queryOne(
    "SELECT item_id FROM count_lines WHERE session_id = ? AND item_id = ?",
    [sessionId, code]
  );
  if (!standingLine) {
    const maxPos = db.queryOne(
      "SELECT MAX(position) AS p FROM count_lines WHERE session_id = ?", [sessionId]);
    db.run(
      `INSERT INTO count_lines (session_id, item_id, position, expected_qty,
         counted_qty, scan_state) VALUES (?, ?, ?, NULL, NULL, 'unexpected')`,
      [sessionId, code, (Number(maxPos?.p ?? 0) + 1)]
    );
  }
  return recordLineAct(db, sessionId, code, {
    kind: "provisional",
    actor,
    countedQty,
    foundCode: code,
    idempotencyKey,
  });
}

export interface CloseSummary {
  lines: number;
  found: number;
  notScanned: number;
  unexpected: number;
  variances: number;
}

export interface PostedAdjustment {
  itemId: string;
  expectedQty: number | null;
  countedQty: number | null;
  reasonCode: VarianceReasonCode;
}

export interface CloseAccounting extends CloseSummary {
  posted: number;
  adjustments: PostedAdjustment[];
  shortfallsBorn: Array<{ itemId: string; qtyShort: number }>;
  locationsCorrected: Array<{ itemId: string; toLocationId: string }>;
  provisionalFindings: Array<{ foundCode: string; countedQty: number | null }>;
  recountLines: string[];
  skippedLines: string[];
  rejectedLines: string[];
}

/**
 * Close is the posting moment (C9 / MA-15), and nothing else is.
 * Every line must stand in a postable state of the machine: an
 * uncounted line or a variance still pending review blocks the
 * close, named. The closer attests and is never the session's
 * counter. Posting writes immutable adjustments with coded
 * per-variance reasons, posts the counted quantities to on-hand,
 * births shortfalls from not-found and short variances, corrects
 * the location of an item found in this scope and recorded
 * elsewhere, and returns the closing accounting: the adjustment
 * list is the session's report. A provisional line posts nothing
 * to the register; it closes as a named finding.
 */
export function closeCountSession(
  db: TrackerDb, sessionId: string, author: string,
  reasons: Record<string, VarianceReasonCode> = {}
): CloseAccounting {
  ensureCountActTables(db);
  const session = db.queryOne(
    "SELECT counter, state, scope_location_id FROM count_sessions WHERE id = ?",
    [sessionId]
  );
  if (!session) throw new Error(`no count session stands as ${sessionId}`);
  if (session.state !== "open") throw new Error(`count session ${sessionId} is not open`);
  if (author.trim() && String(session.counter ?? "") === author.trim()) {
    throw new Error("the counter cannot close and attest their own count");
  }
  const lines = db.query(
    `SELECT item_id, expected_qty, counted_qty, scan_state FROM count_lines
      WHERE session_id = ? ORDER BY position`,
    [sessionId]
  );
  const states = new Map<string, CountLineState>();
  const blocking: string[] = [];
  for (const line of lines) {
    const state = deriveLineState(db, sessionId, String(line.item_id));
    states.set(String(line.item_id), state);
    if (state === "uncounted" || state === "pending_review") {
      blocking.push(String(line.item_id));
    }
  }
  if (blocking.length > 0) {
    throw new Error(
      `close refused: ${blocking.length} line(s) stand uncounted or pending review (${blocking.join(", ")})`
    );
  }
  const adjustments: PostedAdjustment[] = [];
  const shortfallsBorn: Array<{ itemId: string; qtyShort: number }> = [];
  const locationsCorrected: Array<{ itemId: string; toLocationId: string }> = [];
  const provisionalFindings: Array<{ foundCode: string; countedQty: number | null }> = [];
  const recountLines: string[] = [];
  const skippedLines: string[] = [];
  const rejectedLines: string[] = [];
  let posted = 0;
  const postAct = (itemId: string) => {
    db.run(
      `INSERT INTO count_line_acts (id, session_id, item_id, kind, actor,
         counted_qty, damaged_qty, condition_code, reason_code, found_code,
         evidence_asset_id, idempotency_key, acted_on, resulting_state)
       VALUES (?, ?, ?, 'post', ?, NULL, NULL, NULL, NULL, NULL, NULL, ?, ?, 'posted')`,
      [newId("CLA-"), sessionId, itemId, author, `post:${sessionId}:${itemId}`, today()]
    );
  };
  const postAdjustment = (
    itemId: string, expected: number | null, counted: number | null,
    code: VarianceReasonCode
  ) => {
    db.run(
      `INSERT INTO count_adjustments (id, session_id, item_id, recount_qty,
         reason, author, adjusted_on) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [newId("CA-"), sessionId, itemId, counted, code, author, today()]
    );
    adjustments.push({ itemId, expectedQty: expected, countedQty: counted, reasonCode: code });
  };
  for (const line of lines) {
    const itemId = String(line.item_id);
    const expected = line.expected_qty as number | null;
    const counted = line.counted_qty as number | null;
    const state = states.get(itemId)!;
    if (state === "skipped") { skippedLines.push(itemId); continue; }
    if (state === "rejected") { rejectedLines.push(itemId); continue; }
    if (state === "recount") { recountLines.push(itemId); continue; }
    const item = db.queryOne(
      "SELECT id, location_id FROM items WHERE id = ?", [itemId]);
    if (!item) {
      provisionalFindings.push({ foundCode: itemId, countedQty: counted });
      postAct(itemId);
      posted += 1;
      continue;
    }
    if (state === "not_found") {
      const code = reasons[itemId] ?? "loss";
      db.run("UPDATE items SET qty_on_hand_num = 0 WHERE id = ?", [itemId]);
      postAdjustment(itemId, expected, 0, code);
      if (expected !== null && expected > 0) {
        db.run(
          `INSERT INTO shortfalls (id, item_id, shortfall_class, qty_short, note)
           VALUES (?, ?, 'count_variance', ?, ?)`,
          [newId("SF-"), itemId, expected, `Not found in count session ${sessionId}`]
        );
        shortfallsBorn.push({ itemId, qtyShort: expected });
      }
      postAct(itemId);
      posted += 1;
      continue;
    }
    // counted, auto_approved, approved: the counted quantity posts.
    if (counted === null) continue;
    const scopeLocation = session.scope_location_id as string | null;
    let corrected = false;
    if (scopeLocation && expected === null && item.location_id !== scopeLocation) {
      db.run("UPDATE items SET location_id = ? WHERE id = ?", [scopeLocation, itemId]);
      locationsCorrected.push({ itemId, toLocationId: scopeLocation });
      corrected = true;
    }
    db.run("UPDATE items SET qty_on_hand_num = ? WHERE id = ?", [counted, itemId]);
    if (expected === null || counted !== expected || corrected) {
      const fallback: VarianceReasonCode = corrected
        ? "mislocated"
        : expected === null
          ? "overage"
          : counted > (expected ?? 0)
            ? "overage"
            : "loss";
      const code = reasons[itemId] ?? fallback;
      postAdjustment(itemId, expected, counted, code);
    }
    postAct(itemId);
    posted += 1;
  }
  db.run(
    `UPDATE count_sessions SET state = 'closed', closed_on = ?,
       verification_status = 'attested' WHERE id = ?`,
    [today(), sessionId]
  );
  return {
    lines: lines.length,
    found: lines.filter((l) => l.scan_state === "found").length,
    notScanned: lines.filter((l) => l.scan_state === "not_scanned").length,
    unexpected: lines.filter((l) => l.expected_qty === null || l.expected_qty === undefined).length,
    variances: adjustments.length,
    posted,
    adjustments,
    shortfallsBorn,
    locationsCorrected,
    provisionalFindings,
    recountLines,
    skippedLines,
    rejectedLines,
  };
}

export interface SessionClosePacketLine {
  itemId: string;
  name: string;
  expectedQty: number | null;
  countedQty: number | null;
}

export interface SessionClosePacket {
  sessionId: string;
  scopeRef: string;
  mode: string;
  counter: string;
  openedOn: string;
  closedOn: string | null;
  accounting: CloseSummary;
  varianceLines: SessionClosePacketLine[];
  unexpectedLines: SessionClosePacketLine[];
  notScannedLines: SessionClosePacketLine[];
  adjustments: Array<{
    id: string;
    itemId: string;
    recountQty: number | null;
    reason: string;
    author: string;
    adjustedOn: string;
  }>;
  certificate: {
    closedBy: string | null; // the close author stands on the adjustments only; absent there, absent here
    closedOn: string | null;
    attestation: string;
  };
}

/**
 * CP-42 / IO-26: The session's produced closing documents, derived whole
 * from served records: the exception report (variance, unexpected, and
 * not-scanned lines), the closing accounting (the close summary with the
 * adjustments on record), and the disposition certificate. A session
 * that has not closed produces no packet.
 */
export function deriveSessionClosePacket(
  db: TrackerDb, sessionId: string
): SessionClosePacket | null {
  const session = db.queryOne(
    "SELECT * FROM count_sessions WHERE id = ?", [sessionId]
  );
  if (!session || session.state !== "closed") return null;
  const lines = db.query(
    `SELECT cl.item_id, COALESCE(i.canonical_name, i.name_as_written, cl.item_id) AS nm,
            cl.expected_qty, cl.counted_qty, cl.scan_state
       FROM count_lines cl LEFT JOIN items i ON i.id = cl.item_id
      WHERE cl.session_id = ? ORDER BY cl.position`,
    [sessionId]
  );
  const toLine = (l: Row): SessionClosePacketLine => ({
    itemId: String(l.item_id),
    name: String(l.nm ?? l.item_id),
    expectedQty: l.expected_qty === null || l.expected_qty === undefined ? null : Number(l.expected_qty),
    countedQty: l.counted_qty === null || l.counted_qty === undefined ? null : Number(l.counted_qty),
  });
  const varianceLines = lines
    .filter((l) => l.counted_qty !== null && l.expected_qty !== null && Number(l.counted_qty) !== Number(l.expected_qty))
    .map(toLine);
  const unexpectedLines = lines.filter((l) => l.scan_state === "unexpected").map(toLine);
  const notScannedLines = lines.filter((l) => l.scan_state === "not_scanned").map(toLine);
  const adjustments = db.query(
    `SELECT id, item_id, recount_qty, reason, author, adjusted_on
       FROM count_adjustments WHERE session_id = ? ORDER BY adjusted_on, id`,
    [sessionId]
  ).map((a) => ({
    id: String(a.id),
    itemId: String(a.item_id),
    recountQty: a.recount_qty === null || a.recount_qty === undefined ? null : Number(a.recount_qty),
    reason: String(a.reason ?? ""),
    author: String(a.author ?? ""),
    adjustedOn: String(a.adjusted_on ?? ""),
  }));
  const closedOn = session.closed_on ? String(session.closed_on) : null;
  return {
    sessionId,
    scopeRef: String(session.scope_ref ?? ""),
    mode: String(session.mode ?? ""),
    counter: String(session.counter ?? ""),
    openedOn: String(session.opened_on ?? ""),
    closedOn,
    accounting: {
      lines: lines.length,
      found: lines.filter((l) => l.scan_state === "found").length,
      notScanned: notScannedLines.length,
      unexpected: unexpectedLines.length,
      variances: varianceLines.length,
    },
    varianceLines,
    unexpectedLines,
    notScannedLines,
    adjustments,
    certificate: {
      closedBy: adjustments.length > 0 ? adjustments[0].author : null,
      closedOn,
      attestation:
        "Count closed on the records above; variance adjustments stand as recorded, each with its reason and author.",
    },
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
