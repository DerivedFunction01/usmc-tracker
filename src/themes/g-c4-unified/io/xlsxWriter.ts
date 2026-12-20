/** Zero-dependency canonical OOXML (.xlsx) writer using bundled fflate (G-C4 v2.3).
 * Implements the Winning Seed C + A + B Design (XLSX-TEMPLATE-DESIGN-SPEC-2026-12-20.md):
 *  - Multi-tab Seed C backbone: Summary, Inventory, Staging_Diff, Lists, protected veryHidden _META
 *  - Seed A tactical slate styling (hairline gridlines, monospace IDs, semantic <cfRule> rules)
 *  - Optional Seed B Print-First Field Count Sheet B&W .xlsx export ([ ] 0 box, repeating headers)
 *  - Pure OOXML docProps/core.xml + docProps/custom.xml metadata (zero VBA / zero .xlsm macros)
 *  - Zero SheetJS / zero third-party spreadsheet dependencies; P2-6 formula-guard sanitization */
import { strToU8, zipSync } from "fflate";
import {
  STYLES_XML,
  buildCorePropsXml,
  buildCustomPropsXml,
  buildListsSheetXml,
  buildMetaSheetXml,
  emptyCell,
  formulaCell,
  numCell,
  safeXmlText,
  sanitizeSheetName,
  strCell,
  type XlsxMeta,
} from "./xlsxTemplates";

export type XlsxCellValue = string | number | boolean | null | undefined;

export interface XlsxInventoryRow {
  assetId: string;
  parentSys?: string;
  nsnPn?: string;
  nomenclature: string;
  category: string;
  zone: string;
  authQty: number;
  onHandQty: number | null;
  status: string;
  calDue?: string;
}

export interface XlsxStagingDiffRow {
  diffId: string;
  assetId: string;
  field: string;
  before: XlsxCellValue;
  after: XlsxCellValue;
  confidence: string;
  reason: string;
  action: string;
  operator: string;
}

export interface XlsxExportOptions {
  /** Primary workbook label / title. */
  sheetName?: string;
  /** Canonical header row labels (used when building Inventory rows from flat table). */
  headers: string[];
  /** Flat data rows aligned to headers. */
  rows: XlsxCellValue[][];
  /** Optional preset column widths. */
  colWidths?: number[];
  /** Column indices that should always be written as inlineStr. */
  textCols?: number[];
  /** Sanitize formula-injection prefixes (=, +, -, @, tab, CR) on text cells. */
  formulaGuard?: boolean;
  /** Optional rows for the _META / Legend documentation block. */
  legendRows?: [string, string][];
  /** Optional structured Inventory rows (overrides header-mapped extraction). */
  inventoryRows?: XlsxInventoryRow[];
  /** Optional Staging_Diff rows. */
  stagingDiffRows?: XlsxStagingDiffRow[];
  /** Optional unit metadata for docProps/custom.xml and _META. */
  meta?: Partial<XlsxMeta>;
}

const DEFAULT_LEGEND_ROWS: [string, string][] = [
  ["Canonical TSV/CSV Contract", "ANCHOR_ID | ITM_ID | QTY | ZERO | NOTE (blank=skip, ?=unclear)"],
  ["Leading Zeros", "IDs, NSNs, PNs, and notes are stored as t=\"inlineStr\" with @ text format."],
  ["Formula Guard", "Untrusted text starting with =, +, -, @, tab, or CR is prefixed with apostrophe (')."],
  ["Superpowers", "Pre-wired <cfRule> & dataValidation across rows 5..2000; IF guard formulas 5..2000."],
  ["Engine", "Locked offline OOXML writer (standard TS + bundled fflate). Zero SheetJS / zero VBA."],
];

const DEFAULT_ZONES = ["Tool Room", "CPTL Trio", "M-31 #1", "YARD-06", "Bay A"];
const DEFAULT_CATEGORIES = ["Tools", "Gauges", "Hardware", "Matting", "Safety"];

function resolveMeta(opts: XlsxExportOptions): XlsxMeta {
  const nowIso = new Date().toISOString();
  const refDate = opts.meta?.ref_date ?? nowIso.slice(0, 10);
  return {
    register_ver: opts.meta?.register_ver ?? "reg-2026.12.20",
    labeling_ver: opts.meta?.labeling_ver ?? "lbl-v2.4",
    assets_ver: opts.meta?.assets_ver ?? "assets-143-clean",
    records_base_hash: opts.meta?.records_base_hash ?? "sha256:eaf-gc4-v24-local",
    mos_id: opts.meta?.mos_id ?? "MOS-GENERIC",
    export_ts: opts.meta?.export_ts ?? nowIso,
    schema_ver: opts.meta?.schema_ver ?? "eaf-xlsx-v1.0",
    ref_date: refDate,
    unit_label: opts.meta?.unit_label ?? "GENERIC UNIT / MOS-AGNOSTIC",
    cal_warn_days: opts.meta?.cal_warn_days ?? 30,
    large_delta_pct: opts.meta?.large_delta_pct ?? 20,
    readiness_target_pct: opts.meta?.readiness_target_pct ?? 90,
  };
}

function mapStatusToCanonical(raw: string): string {
  const up = raw.trim().toUpperCase();
  if (up === "MATCH" || up === "PRESENT" || up === "GREEN" || up === "FMC") return "FMC";
  if (up === "0_MISSING" || up === "MISSING" || up === "SHORT") return "MISSING";
  if (up === "UNCOUNTED" || up === "SKIP" || up === "") return "SKIP";
  if (up === "CAL_HOLD" || up === "HOLD" || up === "ISSUED") return "HOLD";
  if (up === "DELTA" || up === "AMBER" || up === "REVIEW") return "AMBER";
  if (up === "NMCM" || up === "RED") return "NMCM";
  return up;
}

function inferCategory(name: string): string {
  const low = name.toLowerCase();
  if (low.includes("multimeter") || low.includes("gauge") || low.includes("torque")) return "Gauges";
  if (low.includes("mat") || low.includes("panel") || low.includes("f95")) return "Matting";
  if (low.includes("bolt") || low.includes("pin") || low.includes("hardware") || low.includes("clip")) return "Hardware";
  if (low.includes("helmet") || low.includes("glove") || low.includes("safety") || low.includes("vest")) return "Safety";
  return "Tools";
}

function extractInventoryRows(opts: XlsxExportOptions): XlsxInventoryRow[] {
  if (opts.inventoryRows) return opts.inventoryRows;
  const idxOf = (names: string[]) =>
    opts.headers.findIndex((h) => names.includes(h.toLowerCase().replace(/[^a-z0-9]/g, "")));
  const iId = idxOf(["itemid", "assetid", "itmid", "anchorid"]);
  const iEtched = idxOf(["etchedid", "nsnpn", "pn", "nsn"]);
  const iName = idxOf(["name", "nomenclature", "description", "itemlabel"]);
  const iZone = idxOf(["room", "zone", "location", "locationzone"]);
  const iBefore = idxOf(["beforeqty", "authqty", "bookqty"]);
  const iAfter = idxOf(["afterqty", "onhandqty", "countedqty", "qty"]);
  const iStatus = idxOf(["status"]);
  const iCal = idxOf(["caldue", "caldate"]);

  return opts.rows.map((row, idx) => {
    const assetId = String((iId >= 0 ? row[iId] : row[0]) ?? `AST-${String(idx + 1).padStart(3, "0")}`);
    const nomenclature = String((iName >= 0 ? row[iName] : "") ?? assetId);
    const zone = String((iZone >= 0 ? row[iZone] : "") ?? "Tool Room");
    const authRaw = iBefore >= 0 ? row[iBefore] : 1;
    const authNum = authRaw !== "" && authRaw !== null && authRaw !== undefined && Number.isFinite(Number(authRaw)) ? Number(authRaw) : 0;
    const afterRaw = iAfter >= 0 ? row[iAfter] : null;
    const hasAfter = afterRaw !== "" && afterRaw !== null && afterRaw !== undefined && Number.isFinite(Number(afterRaw));
    const statusRaw = String((iStatus >= 0 ? row[iStatus] : "") ?? (hasAfter ? "FMC" : "SKIP"));
    return {
      assetId,
      parentSys: "EAF-SYS-01",
      nsnPn: iEtched >= 0 ? String(row[iEtched] ?? "") : "",
      nomenclature,
      category: inferCategory(nomenclature),
      zone,
      authQty: authNum,
      onHandQty: hasAfter ? Number(afterRaw) : null,
      status: mapStatusToCanonical(statusRaw),
      calDue: iCal >= 0 ? String(row[iCal] ?? "") : "",
    };
  });
}

function buildSummarySheetXml(meta: XlsxMeta, categories: string[], formulaGuard: boolean): string {
  const rows: string[] = [];
  rows.push(`<row r="1" ht="28" customHeight="1">${strCell("A1", `${meta.unit_label ?? "UNIT"} — READINESS & RECONCILIATION SUMMARY`, 5, formulaGuard)}</row>`);
  rows.push(`<row r="2" ht="18" customHeight="1">${strCell("A2", `MOS: ${meta.mos_id}  |  Schema: ${meta.schema_ver}  |  Snapshot: ${meta.ref_date}  |  Zero-Dep OOXML (No VBA)`, 4, formulaGuard)}</row>`);
  rows.push(`<row r="3" ht="8" customHeight="1"/>`);
  // Row 4: KPI headers
  rows.push(
    `<row r="4" ht="18" customHeight="1">` +
      strCell("A4", "TOTAL ASSETS", 6, formulaGuard) +
      strCell("B4", "COMPLETENESS %", 6, formulaGuard) +
      strCell("C4", "FMC / READY %", 6, formulaGuard) +
      strCell("D4", "CAL / OVERDUE FLAGS", 6, formulaGuard) +
      strCell("E4", "DUPLICATE IDs", 6, formulaGuard) +
      strCell("F4", "TARGET READINESS", 6, formulaGuard) +
      `</row>`,
  );
  // Row 5: KPI live formulas (non-volatile, bounded 5..2000)
  rows.push(
    `<row r="5" ht="28" customHeight="1">` +
      formulaCell("A5", "COUNTA(Inventory!A5:A2000)", 7) +
      formulaCell("B5", "IFERROR(COUNT(Inventory!H5:H2000)/COUNTA(Inventory!A5:A2000),0)", 8) +
      formulaCell("C5", 'IFERROR(COUNTIF(Inventory!J5:J2000,"FMC")/COUNTA(Inventory!A5:A2000),0)', 8) +
      formulaCell("D5", 'COUNTIF(Inventory!M5:M2000,"OVERDUE")+COUNTIF(Inventory!M5:M2000,"DUE_SOON")', 7) +
      formulaCell("E5", 'COUNTIF(Inventory!N5:N2000,"DUP")', 7) +
      formulaCell("F5", "Lists!H6/100", 8) +
      `</row>`,
  );
  rows.push(`<row r="6" ht="10" customHeight="1"/>`);
  // Category Roll-up table header (A7:E7) & Status Distribution header (G7:H7)
  rows.push(
    `<row r="7" ht="20" customHeight="1">` +
      strCell("A7", "CATEGORY", 1, formulaGuard) +
      strCell("B7", "ITEMS", 1, formulaGuard) +
      strCell("C7", "AUTH QTY", 1, formulaGuard) +
      strCell("D7", "ON HAND", 1, formulaGuard) +
      strCell("E7", "NET VAR", 1, formulaGuard) +
      emptyCell("F7", 0) +
      strCell("G7", "STATUS", 18, formulaGuard) +
      strCell("H7", "COUNT", 18, formulaGuard) +
      `</row>`,
  );
  const statuses = ["FMC", "NMCM", "MISSING", "HOLD", "SKIP", "AMBER"];
  const maxLines = Math.max(categories.length, statuses.length);
  for (let i = 0; i < maxLines; i++) {
    const r = 8 + i;
    const cells: string[] = [];
    if (categories[i]) {
      cells.push(formulaCell(`A${r}`, `Lists!C${i + 2}`, 2));
      cells.push(formulaCell(`B${r}`, `COUNTIF(Inventory!$E$5:$E$2000,A${r})`, 3));
      cells.push(formulaCell(`C${r}`, `SUMIF(Inventory!$E$5:$E$2000,A${r},Inventory!$G$5:$G$2000)`, 3));
      cells.push(formulaCell(`D${r}`, `SUMIF(Inventory!$E$5:$E$2000,A${r},Inventory!$H$5:$H$2000)`, 3));
      cells.push(formulaCell(`E${r}`, `D${r}-C${r}`, 11));
    }
    if (statuses[i]) {
      cells.push(strCell(`G${r}`, statuses[i], 2, formulaGuard));
      cells.push(formulaCell(`H${r}`, `COUNTIF(Inventory!$J$5:$J$2000,G${r})`, 3));
    }
    rows.push(`<row r="${r}" ht="18" customHeight="1">${cells.join("")}</row>`);
  }
  const totRow = 8 + maxLines;
  rows.push(
    `<row r="${totRow}" ht="20" customHeight="1">` +
      strCell(`A${totRow}`, "TOTAL", 6, formulaGuard) +
      formulaCell(`B${totRow}`, `SUM(B8:B${totRow - 1})`, 3) +
      formulaCell(`C${totRow}`, `SUM(C8:C${totRow - 1})`, 3) +
      formulaCell(`D${totRow}`, `SUM(D8:D${totRow - 1})`, 3) +
      formulaCell(`E${totRow}`, `SUM(E8:E${totRow - 1})`, 11) +
      emptyCell(`F${totRow}`, 0) +
      strCell(`G${totRow}`, "TOTAL", 6, formulaGuard) +
      formulaCell(`H${totRow}`, `SUM(H8:H${totRow - 1})`, 3) +
      `</row>`,
  );

  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>` +
    `<dimension ref="A1:H${totRow}"/>` +
    `<sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews>` +
    `<cols>` +
    `<col min="1" max="1" width="18" customWidth="1"/>` +
    `<col min="2" max="2" width="16" customWidth="1"/>` +
    `<col min="3" max="3" width="16" customWidth="1"/>` +
    `<col min="4" max="4" width="18" customWidth="1"/>` +
    `<col min="5" max="5" width="14" customWidth="1"/>` +
    `<col min="6" max="6" width="18" customWidth="1"/>` +
    `<col min="7" max="7" width="14" customWidth="1"/>` +
    `<col min="8" max="8" width="12" customWidth="1"/>` +
    `</cols>` +
    `<mergeCells count="2"><mergeCell ref="A1:H1"/><mergeCell ref="A2:H2"/></mergeCells>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<conditionalFormatting sqref="E8:E${categories.length > 0 ? 7 + categories.length : 8} E${totRow}">` +
    `<cfRule type="cellIs" dxfId="6" priority="1" operator="lessThan"><formula>0</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="7" priority="2" operator="equal"><formula>0</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="8" priority="3" operator="greaterThan"><formula>0</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.25" footer="0.25"/>` +
    `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="1"/>` +
    `</worksheet>`
  );
}

function buildInventorySheetXml(meta: XlsxMeta, items: XlsxInventoryRow[], formulaGuard: boolean): string {
  const headers = [
    "ASSET_ID",
    "PARENT_SYS",
    "NSN_PN",
    "NOMENCLATURE",
    "CATEGORY",
    "ZONE",
    "AUTH_QTY",
    "ON_HAND_QTY",
    "VARIANCE",
    "STATUS",
    "CAL_DUE",
    "BLANK_VS_ZERO",
    "CAL_FLAG",
    "DUP_CHECK",
  ];
  const widths = [14, 14, 16, 34, 13, 15, 11, 14, 11, 12, 13, 15, 12, 12];
  const rows: string[] = [];
  rows.push(`<row r="1" ht="24" customHeight="1">${strCell("A1", `${meta.unit_label ?? "UNIT"} — CANONICAL INVENTORY REGISTER (SUPERPOWERS ON TYPING)`, 5, formulaGuard)}</row>`);
  rows.push(`<row r="2" ht="16" customHeight="1">${strCell("A2", "Blank ON_HAND_QTY = Uncounted (never coerced to 0). Enter 0 explicitly for verified zero. Dropdowns & conditional formatting active rows 5..2000.", 4, formulaGuard)}</row>`);
  rows.push(`<row r="3" ht="6" customHeight="1"/>`);
  rows.push(`<row r="4" ht="22" customHeight="1">${headers.map((h, i) => strCell(`${String.fromCharCode(65 + i)}4`, h, 1, formulaGuard)).join("")}</row>`);

  const preSeedRows = Math.max(2000, items.length + 4);
  for (let r = 5; r <= preSeedRows; r++) {
    const it = items[r - 5];
    if (it) {
      rows.push(
        `<row r="${r}" ht="17" customHeight="1">` +
          strCell(`A${r}`, it.assetId, 2, formulaGuard) +
          strCell(`B${r}`, it.parentSys ?? "", 2, formulaGuard) +
          strCell(`C${r}`, it.nsnPn ?? "", 2, formulaGuard) +
          strCell(`D${r}`, it.nomenclature, 0, formulaGuard) +
          strCell(`E${r}`, it.category, 0, formulaGuard) +
          strCell(`F${r}`, it.zone, 0, formulaGuard) +
          numCell(`G${r}`, it.authQty, 3) +
          (it.onHandQty === null ? emptyCell(`H${r}`, 3) : numCell(`H${r}`, it.onHandQty, 3)) +
          formulaCell(`I${r}`, `IF(OR(A${r}="",ISBLANK(H${r})),"",H${r}-G${r})`, 11) +
          strCell(`J${r}`, it.status, 2, formulaGuard) +
          strCell(`K${r}`, it.calDue ?? "", 12, formulaGuard) +
          formulaCell(`L${r}`, `IF(A${r}="","",IF(ISBLANK(H${r}),"BLANK_UNCNT",IF(H${r}=0,"ZERO_VERIF","COUNTED")))`, 2) +
          formulaCell(`M${r}`, `IF(OR(A${r}="",K${r}=""),"",IFERROR(IF(DATEVALUE(K${r})<DATEVALUE(_META!$B$9),"OVERDUE",IF(DATEVALUE(K${r})<=DATEVALUE(_META!$B$9)+Lists!$H$4,"DUE_SOON","OK")),""))`, 2) +
          formulaCell(`N${r}`, `IF(A${r}="","",IF(COUNTIF($A$5:$A$2000,A${r})>1,"DUP","OK"))`, 2) +
          `</row>`,
      );
    } else {
      // Pre-seeded IF(A<r>="","",...) guard formulas across 5..2000
      rows.push(
        `<row r="${r}">` +
          formulaCell(`I${r}`, `IF(OR(A${r}="",ISBLANK(H${r})),"",H${r}-G${r})`, 11) +
          formulaCell(`L${r}`, `IF(A${r}="","",IF(ISBLANK(H${r}),"BLANK_UNCNT",IF(H${r}=0,"ZERO_VERIF","COUNTED")))`, 2) +
          formulaCell(`M${r}`, `IF(OR(A${r}="",K${r}=""),"",IFERROR(IF(DATEVALUE(K${r})<DATEVALUE(_META!$B$9),"OVERDUE",IF(DATEVALUE(K${r})<=DATEVALUE(_META!$B$9)+Lists!$H$4,"DUE_SOON","OK")),""))`, 2) +
          formulaCell(`N${r}`, `IF(A${r}="","",IF(COUNTIF($A$5:$A$2000,A${r})>1,"DUP","OK"))`, 2) +
          `</row>`,
      );
    }
  }

  const colsXml = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>` +
    `<dimension ref="A1:N${preSeedRows}"/>` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A5" sqref="A5"/></sheetView></sheetViews>` +
    `<cols>${colsXml}</cols>` +
    `<mergeCells count="2"><mergeCell ref="A1:N1"/><mergeCell ref="A2:N2"/></mergeCells>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<autoFilter ref="A4:N${Math.max(5, items.length + 4)}"/>` +
    `<conditionalFormatting sqref="J5:J2000">` +
    `<cfRule type="cellIs" dxfId="0" priority="1" operator="equal"><formula>"FMC"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="0" priority="2" operator="equal"><formula>"GREEN"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="1" priority="3" operator="equal"><formula>"NMCM"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="1" priority="4" operator="equal"><formula>"RED"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="2" priority="5" operator="equal"><formula>"MISSING"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="2" priority="6" operator="equal"><formula>"AMBER"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="3" priority="7" operator="equal"><formula>"HOLD"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="4" priority="8" operator="equal"><formula>"SKIP"</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<conditionalFormatting sqref="I5:I2000">` +
    `<cfRule type="cellIs" dxfId="6" priority="9" operator="lessThan"><formula>0</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="7" priority="10" operator="equal"><formula>0</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="8" priority="11" operator="greaterThan"><formula>0</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<conditionalFormatting sqref="H5:H2000">` +
    `<cfRule type="expression" dxfId="5" priority="12"><formula>AND($A5&lt;&gt;"",ISBLANK(H5))</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<conditionalFormatting sqref="L5:L2000">` +
    `<cfRule type="cellIs" dxfId="5" priority="13" operator="equal"><formula>"BLANK_UNCNT"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="0" priority="14" operator="equal"><formula>"ZERO_VERIF"</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<conditionalFormatting sqref="M5:M2000">` +
    `<cfRule type="cellIs" dxfId="1" priority="15" operator="equal"><formula>"OVERDUE"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="2" priority="16" operator="equal"><formula>"DUE_SOON"</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<conditionalFormatting sqref="N5:N2000">` +
    `<cfRule type="cellIs" dxfId="1" priority="17" operator="equal"><formula>"DUP"</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<dataValidations count="3">` +
    `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="E5:E2000"><formula1>Lists!$C$2:$C$20</formula1></dataValidation>` +
    `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="F5:F2000"><formula1>Lists!$B$2:$B$20</formula1></dataValidation>` +
    `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="J5:J2000"><formula1>Lists!$A$2:$A$20</formula1></dataValidation>` +
    `</dataValidations>` +
    `<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>` +
    `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>` +
    `</worksheet>`
  );
}

function buildStagingDiffSheetXml(meta: XlsxMeta, diffs: XlsxStagingDiffRow[], formulaGuard: boolean): string {
  const headers = ["DIFF_ID", "ASSET_ID", "FIELD", "BEFORE", "AFTER", "VARIANCE", "CONFIDENCE", "REASON", "ACTION", "OPERATOR"];
  const widths = [12, 14, 14, 12, 12, 11, 13, 28, 12, 15];
  const rows: string[] = [];
  rows.push(`<row r="1" ht="24" customHeight="1">${strCell("A1", `${meta.unit_label ?? "UNIT"} — STAGING DIFF / DUAL-PATH RECONCILIATION`, 5, formulaGuard)}</row>`);
  rows.push(`<row r="2" ht="16" customHeight="1">${strCell("A2", "Stage proposed updates here before applying to Inventory. ACTION dropdown drives APPLY / REVIEW / REJECT.", 4, formulaGuard)}</row>`);
  rows.push(`<row r="3" ht="6" customHeight="1"/>`);
  rows.push(`<row r="4" ht="22" customHeight="1">${headers.map((h, i) => strCell(`${String.fromCharCode(65 + i)}4`, h, 18, formulaGuard)).join("")}</row>`);

  const preSeedRows = Math.max(50, diffs.length + 4);
  for (let r = 5; r <= preSeedRows; r++) {
    const d = diffs[r - 5];
    if (d) {
      const beforeNum = d.before !== "" && d.before !== null && d.before !== undefined && Number.isFinite(Number(d.before));
      const afterNum = d.after !== "" && d.after !== null && d.after !== undefined && Number.isFinite(Number(d.after));
      rows.push(
        `<row r="${r}" ht="17" customHeight="1">` +
          strCell(`A${r}`, d.diffId, 2, formulaGuard) +
          strCell(`B${r}`, d.assetId, 2, formulaGuard) +
          strCell(`C${r}`, d.field, 2, formulaGuard) +
          (beforeNum ? numCell(`D${r}`, Number(d.before), 3) : strCell(`D${r}`, String(d.before ?? ""), 2, formulaGuard)) +
          (afterNum ? numCell(`E${r}`, Number(d.after), 3) : strCell(`E${r}`, String(d.after ?? ""), 2, formulaGuard)) +
          formulaCell(`F${r}`, `IF(OR(A${r}="",D${r}="",E${r}=""),"",IFERROR(E${r}-D${r},""))`, 11) +
          strCell(`G${r}`, d.confidence, 2, formulaGuard) +
          strCell(`H${r}`, d.reason, 0, formulaGuard) +
          strCell(`I${r}`, d.action, 2, formulaGuard) +
          strCell(`J${r}`, d.operator, 2, formulaGuard) +
          `</row>`,
      );
    } else {
      rows.push(`<row r="${r}">${formulaCell(`F${r}`, `IF(OR(A${r}="",D${r}="",E${r}=""),"",IFERROR(E${r}-D${r},""))`, 11)}</row>`);
    }
  }
  const colsXml = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>` +
    `<dimension ref="A1:J${preSeedRows}"/>` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<cols>${colsXml}</cols>` +
    `<mergeCells count="2"><mergeCell ref="A1:J1"/><mergeCell ref="A2:J2"/></mergeCells>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<conditionalFormatting sqref="I5:I2000">` +
    `<cfRule type="cellIs" dxfId="0" priority="1" operator="equal"><formula>"APPLY"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="2" priority="2" operator="equal"><formula>"REVIEW"</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="1" priority="3" operator="equal"><formula>"REJECT"</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<conditionalFormatting sqref="F5:F2000">` +
    `<cfRule type="cellIs" dxfId="6" priority="4" operator="lessThan"><formula>0</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="7" priority="5" operator="equal"><formula>0</formula></cfRule>` +
    `<cfRule type="cellIs" dxfId="8" priority="6" operator="greaterThan"><formula>0</formula></cfRule>` +
    `</conditionalFormatting>` +
    `<dataValidations count="2">` +
    `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="G5:G2000"><formula1>Lists!$D$2:$D$10</formula1></dataValidation>` +
    `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="I5:I2000"><formula1>Lists!$E$2:$E$10</formula1></dataValidation>` +
    `</dataValidations>` +
    `<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>` +
    `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>` +
    `</worksheet>`
  );
}

/** Optional Seed B: Print-First Monochrome Field Count Sheet (.xlsx). */
function buildFieldCountSheetXml(meta: XlsxMeta, items: XlsxInventoryRow[], formulaGuard: boolean): string {
  const headers = ["ANCHOR / ID", "NOMENCLATURE / SPEC", "ZONE", "AUTH", "[ ] 0  (ZERO)", "COUNTED QTY", "NOTE / INIT"];
  const widths = [15, 36, 15, 9, 14, 15, 22];
  const rows: string[] = [];
  rows.push(`<row r="1" ht="26" customHeight="1">${strCell("A1", `${meta.unit_label ?? "UNIT"} — FIELD COUNT SHEET (PRINT-FIRST B&W)`, 17, formulaGuard)}</row>`);
  rows.push(`<row r="2" ht="18" customHeight="1">${strCell("A2", `Date: ${meta.ref_date}   |   MOS: ${meta.mos_id}   |   Rule: Check [ ] 0 for verified zero; leave blank if uncounted.`, 16, formulaGuard)}</row>`);
  rows.push(`<row r="3" ht="6" customHeight="1"/>`);
  rows.push(`<row r="4" ht="24" customHeight="1">${headers.map((h, i) => strCell(`${String.fromCharCode(65 + i)}4`, h, 14, formulaGuard)).join("")}</row>`);

  items.forEach((it, idx) => {
    const r = 5 + idx;
    rows.push(
      `<row r="${r}" ht="25" customHeight="1">` +
        strCell(`A${r}`, it.assetId, 16, formulaGuard) +
        strCell(`B${r}`, it.nomenclature, 16, formulaGuard) +
        strCell(`C${r}`, it.zone, 15, formulaGuard) +
        numCell(`D${r}`, it.authQty, 15) +
        strCell(`E${r}`, "[ ] 0", 15, formulaGuard) +
        strCell(`F${r}`, "_________", 15, formulaGuard) +
        emptyCell(`G${r}`, 16) +
        `</row>`,
    );
  });
  const sigRow = 6 + items.length;
  rows.push(`<row r="${sigRow}" ht="24" customHeight="1">${strCell(`A${sigRow}`, "COUNTER SIGN: ________________________   DATE: ____________   VERIFIER: ________________________", 16, formulaGuard)}</row>`);

  const colsXml = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>` +
    `<dimension ref="A1:G${sigRow}"/>` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<cols>${colsXml}</cols>` +
    `<mergeCells count="3"><mergeCell ref="A1:G1"/><mergeCell ref="A2:G2"/><mergeCell ref="A${sigRow}:G${sigRow}"/></mergeCells>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>` +
    `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>` +
    `</worksheet>`
  );
}

function packageWorkbook(
  meta: XlsxMeta,
  title: string,
  sheets: Array<{ name: string; xml: string; state?: "visible" | "veryHidden" }>,
  definedNamesXml = "",
): Uint8Array {
  const overrides = sheets
    .map(
      (_, i) =>
        `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`,
    )
    .join("");
  const contentTypes =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
    `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
    `<Default Extension="xml" ContentType="application/xml"/>` +
    `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
    `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
    `<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>` +
    `<Override PartName="/docProps/custom.xml" ContentType="application/vnd.openxmlformats-officedocument.custom-properties+xml"/>` +
    overrides +
    `</Types>`;

  const rootRels =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
    `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>` +
    `<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties" Target="docProps/custom.xml"/>` +
    `</Relationships>`;

  const wbRels =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
    sheets
      .map(
        (_, i) =>
          `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`,
      )
      .join("") +
    `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
    `</Relationships>`;

  const wbSheets = sheets
    .map(
      (s, i) =>
        `<sheet name="${safeXmlText(sanitizeSheetName(s.name), false)}" sheetId="${i + 1}"` +
        `${s.state === "veryHidden" ? ' state="veryHidden"' : ""} r:id="rId${i + 1}"/>`,
    )
    .join("");

  const workbookXml =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ` +
    `xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
    `<sheets>${wbSheets}</sheets>${definedNamesXml}</workbook>`;

  const files: Record<string, Uint8Array> = {
    "[Content_Types].xml": strToU8(contentTypes),
    "_rels/.rels": strToU8(rootRels),
    "docProps/core.xml": strToU8(buildCorePropsXml(meta, title)),
    "docProps/custom.xml": strToU8(buildCustomPropsXml(meta)),
    "xl/_rels/workbook.xml.rels": strToU8(wbRels),
    "xl/workbook.xml": strToU8(workbookXml),
    "xl/styles.xml": strToU8(STYLES_XML),
  };
  sheets.forEach((s, i) => {
    files[`xl/worksheets/sheet${i + 1}.xml`] = strToU8(s.xml);
  });
  return zipSync(files, { level: 6 });
}

/** Winning Seed C + A multi-tab OOXML workbook export. */
export function buildXlsxBytes(opts: XlsxExportOptions): Uint8Array {
  const formulaGuard = opts.formulaGuard ?? true;
  const meta = resolveMeta(opts);
  const items = extractInventoryRows(opts);
  const zones = Array.from(new Set([...DEFAULT_ZONES, ...items.map((i) => i.zone).filter(Boolean)])).slice(0, 18);
  const categories = Array.from(new Set([...DEFAULT_CATEGORIES, ...items.map((i) => i.category).filter(Boolean)])).slice(0, 8);
  const stagingRows: XlsxStagingDiffRow[] =
    opts.stagingDiffRows ??
    items
      .filter((i) => i.onHandQty !== null && i.onHandQty !== i.authQty)
      .slice(0, 20)
      .map((it, idx) => ({
        diffId: `D-${String(idx + 1).padStart(3, "0")}`,
        assetId: it.assetId,
        field: "ON_HAND_QTY",
        before: it.authQty,
        after: it.onHandQty,
        confidence: "MANUAL",
        reason: it.onHandQty === 0 ? "Verified zero" : "Count delta",
        action: "REVIEW",
        operator: "local-op",
      }));

  const invPrintEnd = Math.max(5, items.length + 4);
  const diffPrintEnd = Math.max(5, stagingRows.length + 4);
  const sumPrintEnd = 8 + Math.max(categories.length, 6);
  const printAreas =
    `<definedNames>` +
    `<definedName name="_xlnm.Print_Area" localSheetId="0">Summary!$A$1:$H$${sumPrintEnd}</definedName>` +
    `<definedName name="_xlnm.Print_Area" localSheetId="1">Inventory!$A$1:$N$${invPrintEnd}</definedName>` +
    `<definedName name="_xlnm.Print_Area" localSheetId="2">Staging_Diff!$A$1:$J$${diffPrintEnd}</definedName>` +
    `<definedName name="_xlnm.Print_Titles" localSheetId="1">Inventory!$1:$4</definedName>` +
    `</definedNames>`;
  return packageWorkbook(
    meta,
    opts.sheetName ?? "EAF Tracker Seed C+A",
    [
      { name: "Summary", xml: buildSummarySheetXml(meta, categories, formulaGuard) },
      { name: "Inventory", xml: buildInventorySheetXml(meta, items, formulaGuard) },
      { name: "Staging_Diff", xml: buildStagingDiffSheetXml(meta, stagingRows, formulaGuard) },
      { name: "Lists", xml: buildListsSheetXml(meta, zones, categories, formulaGuard) },
      { name: "_META", xml: buildMetaSheetXml(meta, opts.legendRows ?? DEFAULT_LEGEND_ROWS, formulaGuard), state: "veryHidden" },
    ],
    printAreas,
  );
}

/** Optional Seed B Print-First Field Count Sheet B&W OOXML workbook export. */
export function buildFieldCountXlsxBytes(opts: XlsxExportOptions): Uint8Array {
  const formulaGuard = opts.formulaGuard ?? true;
  const meta = resolveMeta(opts);
  const items = extractInventoryRows(opts);
  const zones = Array.from(new Set([...DEFAULT_ZONES, ...items.map((i) => i.zone).filter(Boolean)])).slice(0, 18);
  const categories = Array.from(new Set([...DEFAULT_CATEGORIES, ...items.map((i) => i.category).filter(Boolean)])).slice(0, 8);
  const fcEnd = Math.max(6, items.length + 6);
  const printTitles =
    `<definedNames>` +
    `<definedName name="_xlnm.Print_Area" localSheetId="0">Field_Count!$A$1:$G$${fcEnd}</definedName>` +
    `<definedName name="_xlnm.Print_Titles" localSheetId="0">Field_Count!$1:$4</definedName>` +
    `</definedNames>`;

  return packageWorkbook(
    meta,
    opts.sheetName ?? "Field Count Sheet (Seed B)",
    [
      { name: "Field_Count", xml: buildFieldCountSheetXml(meta, items, formulaGuard) },
      { name: "Lists", xml: buildListsSheetXml(meta, zones, categories, formulaGuard) },
      { name: "_META", xml: buildMetaSheetXml(meta, opts.legendRows ?? DEFAULT_LEGEND_ROWS, formulaGuard), state: "veryHidden" },
    ],
    printTitles,
  );
}

function downloadBytes(filename: string, bytes: Uint8Array): void {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function triggerXlsxDownload(filename: string, opts: XlsxExportOptions): void {
  downloadBytes(filename, buildXlsxBytes(opts));
}

export function triggerFieldCountXlsxDownload(filename: string, opts: XlsxExportOptions): void {
  downloadBytes(filename, buildFieldCountXlsxBytes(opts));
}
