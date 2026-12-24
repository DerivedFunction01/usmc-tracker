import { csvEscape, formulaGuardCell, splitDelimitedLine } from "../../../core/ports/facades/ioUtils";
import { downloadBlob } from "../../../core/ports/facades/ioUtils";

/** Pure Offline Deterministic Matcher, Parser & Formula-Safe Export Helpers (G-C4 v2.1).
 * Zero ML, zero network, zero SheetJS 0.18.5. */
import type {
  AuditBatchEntry,
  IoCatalogItem,
  IoCountEntry,
  IoExportProfile,
  IoWarningFlag,
  MatchCandidate,
  StagedImportRow,
} from "../../../core/ports/facades/io";

function normalizeKey(s: string): string {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9/]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2 || /^\d$/.test(t));
}

function scoreCandidates(query: string, catalog: IoCatalogItem[]): MatchCandidate[] {
  const raw = query.trim();
  if (!raw) return [];
  const norm = normalizeKey(raw);
  const up = raw.toUpperCase();

  // 1. Exact ID / Anchor / Etched ID match (100%)
  for (const item of catalog) {
    if (
      item.id.toUpperCase() === up ||
      item.anchorId.toUpperCase() === up ||
      item.etchedId.toUpperCase() === up ||
      `#${item.anchorId.toUpperCase()}` === up
    ) {
      return [{ item, confidence: 100, reason: "exact" }];
    }
  }

  // Extract inline ITM-xxxxx or A01 token if present inside messy text
  const idMatch = raw.match(/\b(ITM-\d{4,6}|[A-Z]{2,6}-\d{4,6}|A\d{2,3})\b/i);
  if (idMatch) {
    const tok = idMatch[1].toUpperCase();
    for (const item of catalog) {
      if (item.id.toUpperCase() === tok || item.anchorId.toUpperCase() === tok || item.etchedId.toUpperCase() === tok) {
        return [{ item, confidence: 100, reason: "exact" }];
      }
    }
  }

  // 2. Normalized exact match (90%)
  const normHits: MatchCandidate[] = [];
  for (const item of catalog) {
    if (
      normalizeKey(item.id) === norm ||
      normalizeKey(item.etchedId) === norm ||
      normalizeKey(item.name) === norm
    ) {
      normHits.push({ item, confidence: 90, reason: "normalized" });
    }
  }
  if (normHits.length === 1) return normHits;

  // 3. Token-scored fuzzy match (50-85%) - never auto-applies below 90%
  const qTokens = tokenize(raw);
  if (qTokens.length === 0) return [];
  const scored: MatchCandidate[] = [];
  for (const item of catalog) {
    const hay = `${item.name} ${item.familyId} ${item.room} ${item.etchedId}`;
    const iTokens = new Set(tokenize(hay));
    let hit = 0;
    let prefixBonus = 0;
    for (const qt of qTokens) {
      if (iTokens.has(qt)) {
        hit++;
      } else {
        for (const it of iTokens) {
          if (it.startsWith(qt) || qt.startsWith(it)) {
            prefixBonus += 0.4;
            break;
          }
        }
      }
    }
    const union = new Set([...qTokens, ...iTokens]).size || 1;
    const jaccard = (hit + prefixBonus) / Math.max(1, qTokens.length);
    const pct = Math.round(Math.min(85, 35 + jaccard * 40 + (hit / union) * 20));
    if (hit >= 1 && pct >= 50) {
      scored.push({ item, confidence: pct, reason: "fuzzy" });
    }
  }
  scored.sort((a, b) => b.confidence - a.confidence);
  return scored.slice(0, 3);
}

function parseQtyToken(rawQty: string, rawLine: string): {
  state: "skip" | "zero" | "qty";
  qty: number | null;
  flags: IoWarningFlag[];
  rejectReason: string;
} {
  const t = rawQty.trim();
  const lineLower = rawLine.toLowerCase();
  if (!t || t === "-" || t === "-" || t === "?" || t === "ok" || t === "✓" || t === "[ ]") {
    if (lineLower.includes("missing") || lineLower.includes("zero")) {
      return { state: "skip", qty: null, flags: ["BLANK_VS_ZERO"], rejectReason: "Confirm SKIP vs 0 MISSING" };
    }
    return { state: "skip", qty: null, flags: ["BLANK_VS_ZERO"], rejectReason: "Blank/marker never coerced to 0" };
  }
  const clean = t.replace(/^[xX]/, "").trim();
  if (!/^-?\d+(\.\d+)?$/.test(clean)) {
    return { state: "skip", qty: null, flags: ["NON_NUMERIC"], rejectReason: `Non-numeric qty "${t}"` };
  }
  const num = Number(clean);
  if (num < 0) {
    return { state: "skip", qty: null, flags: ["NEGATIVE"], rejectReason: `Negative qty (${num})` };
  }
  if (!Number.isInteger(num)) {
    return { state: "skip", qty: null, flags: ["NON_NUMERIC"], rejectReason: `Non-integer qty (${num})` };
  }
  if (num === 0) return { state: "zero", qty: 0, flags: [], rejectReason: "" };
  return { state: "qty", qty: num, flags: [], rejectReason: "" };
}

function splitRow(line: string): { format: "tsv" | "csv" | "pipe" | "notes"; cells: string[] } {
  if (line.includes("\t")) return { format: "tsv", cells: line.split("\t").map((c) => c.trim()) };
  if (line.includes("|") && line.split("|").length >= 3) {
    const cells = line
      .split("|")
      .map((c) => c.trim())
      .filter((c, i, arr) => !(i === 0 && c === "") && !(i === arr.length - 1 && c === ""));
    return { format: "pipe", cells };
  }
  if (line.includes(",") && line.split(",").length >= 2) {
    return { format: "csv", cells: splitDelimitedLine(line, ",") };
  }
  return { format: "notes", cells: [line.trim()] };
}

function normalizeJsonInputToTsv(rawText: string): string | null {
  const trimmed = rawText.trim().replace(/^```(?:json|tsv|csv)?\s*/i, "").replace(/\s*```$/i, "").trim();
  if (!trimmed.startsWith("[") && !trimmed.startsWith("{")) return null;
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    const arr = Array.isArray(parsed)
      ? parsed
      : (parsed && typeof parsed === "object" && Array.isArray((parsed as { rows?: unknown[] }).rows))
        ? (parsed as { rows: unknown[] }).rows
        : null;
    if (!arr) return null;
    const lines = ["ANCHOR_ID\tITM_ID\tQTY\tZERO\tNOTE"];
    for (const entry of arr) {
      if (!entry || typeof entry !== "object") continue;
      const obj = entry as Record<string, unknown>;
      const anchorId = String(obj.anchor_id ?? obj.anchorId ?? obj.ANCHOR_ID ?? "").trim();
      const itmId = String(obj.itm_id ?? obj.itmId ?? obj.ITM_ID ?? obj.item_id ?? obj.itemId ?? obj.item_label ?? obj.itemLabel ?? obj.ITEM_LABEL ?? obj.name ?? "").trim();
      const rawQty = obj.qty ?? obj.QTY ?? obj.counted_qty ?? obj.countedQty ?? obj.COUNTED_QTY;
      const rawZero = obj.zero ?? obj.ZERO;
      const zeroFlag = rawZero === true || rawZero === 1 || String(rawZero ?? "").trim() === "1" ? "1" : "0";
      const qty = rawQty === null || rawQty === undefined ? (zeroFlag === "1" ? "0" : "") : String(rawQty).trim();
      const note = String(obj.note ?? obj.NOTE ?? "").trim();
      lines.push(`${anchorId}\t${itmId}\t${qty}\t${zeroFlag}\t${note}`);
    }
    return lines.join("\n");
  } catch {
    return null;
  }
}

export function parseSmartPaste(
  rawText: string,
  catalog: IoCatalogItem[],
  varianceThreshold = 2,
): StagedImportRow[] {
  const stripped = rawText.trim().replace(/^```(?:tsv|csv|json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  const normalized = normalizeJsonInputToTsv(stripped) ?? stripped;
  const lines = normalized
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !/^[|:\s-]+$/.test(l));

  const catalogMap = new Map(catalog.map((c) => [c.id, c]));
  const rows: StagedImportRow[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Skip header lines
    if (
      i === 0 &&
      /(anchor_id|item_label|counted_qty|itm_id|qty_blank_is_skip)/i.test(line)
    ) {
      continue;
    }

    const { format, cells } = splitRow(line);
    let queryText: string;
    let qtyText: string;
    let noteText = "";

    if (format === "tsv" || format === "csv" || format === "pipe") {
      if (cells.length >= 5) {
        // Canonical 5-column header: ANCHOR_ID | ITM_ID | QTY | ZERO | NOTE
        queryText = cells[1] || cells[0];
        const zeroTok = (cells[3] ?? "").trim();
        qtyText = zeroTok === "1" && (cells[2] ?? "").trim() === "" ? "0" : (cells[2] ?? "");
        noteText = cells.slice(4).join(" ");
        if (scoreCandidates(queryText, catalog).length === 0 && cells[0]) {
          queryText = cells[0];
        }
      } else if (cells.length >= 3) {
        queryText = cells[0] || cells[1];
        qtyText = cells[2] ?? "";
        noteText = cells.slice(3).join(" ");
        // If col 0 is blank or non-matching, fall back to col 1
        if (scoreCandidates(queryText, catalog).length === 0 && cells[1]) {
          queryText = cells[1];
        }
      } else {
        queryText = cells[0] || "";
        qtyText = cells[1] ?? "";
      }
    } else {
      // Messy Notes line parsing: e.g. "ITM-01058 2", "3/8 socket x1 missing", "ITM-01484 - ok"
      const mQty = line.match(/^(.+?)\s+[xX]?(-?\d+)\s*(.*)$/);
      const mDash = line.match(/^(.+?)\s+-\s+(ok|missing|zero|\?|-?\d+)\s*(.*)$/i);
      const mBad = line.match(/^(ITM-\d+|A\d{2,3})\s+([^\s]+)\s*(.*)$/i);
      if (mQty) {
        queryText = mQty[1].trim();
        qtyText = mQty[2].trim();
        noteText = mQty[3].trim();
      } else if (mDash) {
        queryText = mDash[1].trim();
        qtyText = mDash[2].trim();
        noteText = mDash[3].trim();
      } else if (mBad) {
        queryText = mBad[1].trim();
        qtyText = mBad[2].trim();
        noteText = mBad[3].trim();
      } else {
        queryText = line;
        qtyText = "";
      }
    }

    const candidates = scoreCandidates(queryText, catalog);
    const best = candidates[0] || null;
    const isAuto = Boolean(best && best.confidence >= 90 && (candidates.length === 1 || candidates[1].confidence < best.confidence));
    const selectedItemId = isAuto && best ? best.item.id : null;
    const parsedQty = parseQtyToken(qtyText, line);
    const flags: IoWarningFlag[] = [...parsedQty.flags];
    let rejectReason = parsedQty.rejectReason;

    if (!isAuto) {
      flags.push("AMBIGUOUS");
      if (!rejectReason) {
        rejectReason = candidates.length > 0 ? "Select exact item match" : "No catalog match found";
      }
    }

    if (selectedItemId && (parsedQty.state === "qty" || parsedQty.state === "zero")) {
      const catItem = catalogMap.get(selectedItemId);
      const afterVal = parsedQty.qty ?? 0;
      if (catItem && Math.abs(afterVal - catItem.bookQty) >= varianceThreshold) {
        flags.push("LARGE_DELTA");
      }
    }

    const hasBlocker = flags.some((f) => f === "AMBIGUOUS" || f === "BLANK_VS_ZERO" || f === "NEGATIVE" || f === "NON_NUMERIC");
    rows.push({
      rowNum: rows.length + 1,
      sourceText: line,
      rawQtyText: qtyText,
      rawNote: noteText,
      candidates,
      selectedItemId,
      confidence: best ? best.confidence : 0,
      afterState: parsedQty.state,
      afterQty: parsedQty.qty,
      flags,
      included: !hasBlocker,
      rejectReason,
    });
  }

  // Flag DUPLICATE matches within the same paste batch
  const idCounts = new Map<string, number>();
  for (const r of rows) {
    if (r.selectedItemId) idCounts.set(r.selectedItemId, (idCounts.get(r.selectedItemId) || 0) + 1);
  }
  for (const r of rows) {
    if (r.selectedItemId && (idCounts.get(r.selectedItemId) || 0) >= 2) {
      if (!r.flags.includes("DUPLICATE")) r.flags.push("DUPLICATE");
      r.duplicateGroup = r.selectedItemId;
      r.duplicateResolution = "keep_last";
    }
  }
  return rows;
}

/** Prevent spreadsheet formula injection while preserving leading zeros when requested. */
export function sanitizeExportCell(value: string | number | null | undefined, guardLeadingZeros: boolean, isIdCol = false): string {
  if (value === null || value === undefined) return "";
  const s = String(value);
  if (s === "") return "";
  const guarded = formulaGuardCell(s);
  if (guarded !== s) return guarded;
  if (guardLeadingZeros && isIdCol && /^0\d+$/.test(s)) return `="${s}"`;
  return s;
}

export function buildTabMappedTsv(
  profile: IoExportProfile,
  catalog: IoCatalogItem[],
  counts: Record<string, IoCountEntry>,
  batchId: string,
  guardLeadingZeros: boolean,
): string {
  const ts = new Date().toISOString();
  const lines = [profile.columns.join("\t")];
  for (const item of catalog) {
    const entry = counts[item.id] || { state: "skip", qty: null, note: "" };
    const afterVal = entry.state === "zero" ? 0 : entry.state === "qty" ? entry.qty : "";
    const variance = afterVal === "" ? "" : Number(afterVal) - item.bookQty;
    if (profile.id === "p485_discrepancy_delta" && (afterVal === "" || variance === 0)) continue;
    const status = entry.state === "zero" ? "0_MISSING" : entry.state === "skip" ? "UNCOUNTED" : variance === 0 ? "MATCH" : "DELTA";
    const map: Record<string, string | number | null> = {
      anchorId: item.anchorId,
      itemId: item.id,
      etchedId: item.etchedId,
      name: item.name,
      room: item.room,
      beforeQty: item.bookQty,
      afterQty: afterVal,
      variance,
      status,
      batchId,
      timestamp: ts,
      note: entry.note,
    };
    const row = profile.columns.map((col) =>
      sanitizeExportCell(map[col], guardLeadingZeros, col === "itemId" || col === "etchedId" || col === "anchorId"),
    );
    lines.push(row.join("\t"));
  }
  return lines.join("\n");
}

export function buildDeltaCsvBom(
  catalog: IoCatalogItem[],
  counts: Record<string, IoCountEntry>,
  batchId: string,
  guardLeadingZeros: boolean,
): string {
  const ts = new Date().toISOString();
  const header = ["ITM_ID", "ANCHOR_ID", "BEFORE", "AFTER", "VARIANCE", "STATUS", "BATCH_ID", "TIMESTAMP", "NOTE"];
  const lines = [header.join(",")];
  for (const item of catalog) {
    const entry = counts[item.id];
    if (!entry || entry.state === "skip") continue;
    const after = entry.state === "zero" ? 0 : entry.qty ?? 0;
    const variance = after - item.bookQty;
    const status = entry.state === "zero" ? "0_MISSING" : variance === 0 ? "MATCH" : "DELTA";
    const row = [
      sanitizeExportCell(item.id, guardLeadingZeros, true),
      sanitizeExportCell(item.anchorId, guardLeadingZeros, true),
      String(item.bookQty),
      String(after),
      String(variance),
      status,
      batchId,
      ts,
      sanitizeExportCell(entry.note, false, false),
    ];
    lines.push(row.map(csvEscape).join(","));
  }
  return `\uFEFF${lines.join("\n")}`;
}

/** CP-43 / IO-28: the records-only scoped export file. Register records
 * alone, in the export's column order, formula-guarded and escaped in
 * the standing export form. */
export function buildRecordsExportCsv(
  rows: Array<{
    itemId: string;
    nomenclature: string;
    partNumber: string | null;
    nsn: string | null;
    locationId: string | null;
    qtyOnHand: number | null;
    qtyRequired: string | null;
  }>,
  guardLeadingZeros: boolean
): string {
  const header = ["ITEM_ID", "NOMENCLATURE", "PART_NUMBER", "NSN", "LOCATION_ID", "QTY_ON_HAND", "QTY_REQUIRED"];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        sanitizeExportCell(r.itemId, guardLeadingZeros, true),
        sanitizeExportCell(r.nomenclature, guardLeadingZeros),
        sanitizeExportCell(r.partNumber, guardLeadingZeros),
        sanitizeExportCell(r.nsn, guardLeadingZeros),
        sanitizeExportCell(r.locationId, guardLeadingZeros, true),
        sanitizeExportCell(r.qtyOnHand, guardLeadingZeros),
        sanitizeExportCell(r.qtyRequired, guardLeadingZeros),
      ]
        .map(csvEscape)
        .join(",")
    );
  }
  return `\uFEFF${lines.join("\n")}`;
}

export function buildRejectedRowsCsv(rows: StagedImportRow[]): string {
  const header = ["ROW", "SOURCE_TEXT", "FLAGS", "REJECT_REASON"];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push([String(r.rowNum), r.sourceText, r.flags.join("|"), r.rejectReason].map(csvEscape).join(","));
  }
  return `\uFEFF${lines.join("\n")}`;
}

export function buildDeltaJsonPack(
  snapshotId: string,
  batchId: string,
  operatorLabel: string,
  catalog: IoCatalogItem[],
  counts: Record<string, IoCountEntry>,
  auditLog: AuditBatchEntry[],
): string {
  const changes = catalog
    .map((item) => {
      const e = counts[item.id];
      if (!e || e.state === "skip") return null;
      const after = e.state === "zero" ? 0 : e.qty ?? 0;
      return {
        itemId: item.id,
        anchorId: item.anchorId,
        beforeQty: item.bookQty,
        afterQty: after,
        variance: after - item.bookQty,
        state: e.state,
        note: e.note,
      };
    })
    .filter(Boolean);
  return JSON.stringify(
    {
      schema: "tracker-delta-v1",
      baseSnapshotId: snapshotId,
      batchId,
      deviceLabel: "offline-browser-file",
      operatorLabel: operatorLabel || "unassigned",
      createdAt: new Date().toISOString(),
      changes,
      auditBatchCount: auditLog.length,
    },
    null,
    2,
  );
}

export function triggerTextDownload(filename: string, content: string, mime = "text/plain;charset=utf-8"): void {
  downloadBlob(content, filename, mime);
}
