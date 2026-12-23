"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildXlsxBytes = buildXlsxBytes;
exports.buildFieldCountXlsxBytes = buildFieldCountXlsxBytes;
exports.triggerXlsxDownload = triggerXlsxDownload;
exports.triggerFieldCountXlsxDownload = triggerFieldCountXlsxDownload;
/** Zero-dependency OOXML (.xlsx) writer using bundled fflate (Seed C+A+B, zero macros). */
const fflate_1 = require("fflate");
const download_1 = require("../utils/download");
const xlsxTemplates_1 = require("./xlsxTemplates");
const DEFAULT_LEGEND_ROWS = [
    ["Canonical TSV/CSV Contract", "ANCHOR_ID, ITM_ID, QTY, ZERO, NOTE (blank=skip, ?=unclear)"],
    ["Leading Zeros", "IDs, NSNs, PNs, and notes are stored as t=\"inlineStr\" with @ text format."],
    ["Formula Guard", "Untrusted text starting with =, +, -, @, tab, or CR is prefixed with apostrophe (')."],
    ["Superpowers", "Pre-wired <cfRule> & dataValidation across rows 5..2000; IF guard formulas 5..2000."],
    ["Engine", "Locked offline OOXML writer (standard TS + bundled fflate). Zero SheetJS / zero VBA."],
];
const DEFAULT_CATEGORIES = ["General"];
function resolveMeta(opts) {
    const nowIso = new Date().toISOString();
    const refDate = opts.meta?.ref_date ?? nowIso.slice(0, 10);
    return {
        register_ver: opts.meta?.register_ver ?? "unversioned",
        labeling_ver: opts.meta?.labeling_ver ?? "unversioned",
        assets_ver: opts.meta?.assets_ver ?? "none",
        records_base_hash: opts.meta?.records_base_hash ?? "sha256:unspecified",
        mos_id: opts.meta?.mos_id ?? "MOS-GENERIC",
        export_ts: opts.meta?.export_ts ?? nowIso,
        schema_ver: opts.meta?.schema_ver ?? "tracker-xlsx-v1.0",
        ref_date: refDate,
        unit_label: opts.meta?.unit_label ?? "GENERIC UNIT / MOS-AGNOSTIC",
        cal_warn_days: opts.meta?.cal_warn_days ?? 30,
        large_delta_pct: opts.meta?.large_delta_pct ?? 20,
        readiness_target_pct: opts.meta?.readiness_target_pct ?? 90,
    };
}
function mapStatusToCanonical(raw) {
    const up = raw.trim().toUpperCase();
    if (up === "MATCH" || up === "PRESENT" || up === "GREEN" || up === "FMC")
        return "FMC";
    if (up === "0_MISSING" || up === "MISSING" || up === "SHORT")
        return "MISSING";
    if (up === "UNCOUNTED" || up === "SKIP" || up === "")
        return "SKIP";
    if (up === "CAL_HOLD" || up === "HOLD" || up === "ISSUED")
        return "HOLD";
    if (up === "DELTA" || up === "AMBER" || up === "REVIEW")
        return "AMBER";
    if (up === "NMCM" || up === "RED")
        return "NMCM";
    return up;
}
function inferCategory(name) {
    const low = name.toLowerCase();
    if (low.includes("multimeter") || low.includes("gauge") || low.includes("torque"))
        return "Gauges";
    if (low.includes("mat") || low.includes("panel") || low.includes("f95"))
        return "Matting";
    if (low.includes("bolt") || low.includes("pin") || low.includes("hardware") || low.includes("clip"))
        return "Hardware";
    if (low.includes("helmet") || low.includes("glove") || low.includes("safety") || low.includes("vest"))
        return "Safety";
    return "Tools";
}
function extractInventoryRows(opts) {
    if (opts.inventoryRows)
        return opts.inventoryRows;
    const idxOf = (names) => opts.headers.findIndex((h) => names.includes(h.toLowerCase().replace(/[^a-z0-9]/g, "")));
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
        const zone = String((iZone >= 0 ? row[iZone] : "") ?? "Unassigned");
        const authRaw = iBefore >= 0 ? row[iBefore] : 1;
        const authNum = authRaw !== "" && authRaw !== null && authRaw !== undefined && Number.isFinite(Number(authRaw)) ? Number(authRaw) : 0;
        const afterRaw = iAfter >= 0 ? row[iAfter] : null;
        const hasAfter = afterRaw !== "" && afterRaw !== null && afterRaw !== undefined && Number.isFinite(Number(afterRaw));
        const statusRaw = String((iStatus >= 0 ? row[iStatus] : "") ?? (hasAfter ? "FMC" : "SKIP"));
        return {
            assetId,
            parentSys: "SYS-01",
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
function buildSummarySheetXml(meta, categories, formulaGuard) {
    const rows = [];
    rows.push(`<row r="1" ht="28" customHeight="1">${(0, xlsxTemplates_1.strCell)("A1", `${meta.unit_label ?? "UNIT"} - READINESS & RECONCILIATION SUMMARY`, 5, formulaGuard)}</row>`);
    rows.push(`<row r="2" ht="18" customHeight="1">${(0, xlsxTemplates_1.strCell)("A2", `MOS: ${meta.mos_id}, Schema: ${meta.schema_ver}, Snapshot: ${meta.ref_date}, Zero-Dep OOXML (No VBA)`, 4, formulaGuard)}</row>`);
    rows.push(`<row r="3" ht="8" customHeight="1"/>`);
    // Row 4: KPI headers
    rows.push(`<row r="4" ht="18" customHeight="1">` +
        (0, xlsxTemplates_1.strCell)("A4", "TOTAL ASSETS", 6, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("B4", "COMPLETENESS %", 6, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("C4", "FMC / READY %", 6, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("D4", "CAL / OVERDUE FLAGS", 6, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("E4", "DUPLICATE IDs", 6, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("F4", "TARGET READINESS", 6, formulaGuard) +
        `</row>`);
    // Row 5: KPI live formulas (non-volatile, bounded 5..2000)
    rows.push(`<row r="5" ht="28" customHeight="1">` +
        (0, xlsxTemplates_1.formulaCell)("A5", "COUNTA(Inventory!A5:A2000)", 7) +
        (0, xlsxTemplates_1.formulaCell)("B5", "IFERROR(COUNT(Inventory!H5:H2000)/COUNTA(Inventory!A5:A2000),0)", 8) +
        (0, xlsxTemplates_1.formulaCell)("C5", 'IFERROR(COUNTIF(Inventory!J5:J2000,"FMC")/COUNTA(Inventory!A5:A2000),0)', 8) +
        (0, xlsxTemplates_1.formulaCell)("D5", 'COUNTIF(Inventory!M5:M2000,"OVERDUE")+COUNTIF(Inventory!M5:M2000,"DUE_SOON")', 7) +
        (0, xlsxTemplates_1.formulaCell)("E5", 'COUNTIF(Inventory!N5:N2000,"DUP")', 7) +
        (0, xlsxTemplates_1.formulaCell)("F5", "Lists!H6/100", 8) +
        `</row>`);
    rows.push(`<row r="6" ht="10" customHeight="1"/>`);
    // Category Roll-up table header (A7:E7) & Status Distribution header (G7:H7)
    rows.push(`<row r="7" ht="20" customHeight="1">` +
        (0, xlsxTemplates_1.strCell)("A7", "CATEGORY", 1, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("B7", "ITEMS", 1, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("C7", "AUTH QTY", 1, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("D7", "ON HAND", 1, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("E7", "NET VAR", 1, formulaGuard) +
        (0, xlsxTemplates_1.emptyCell)("F7", 0) +
        (0, xlsxTemplates_1.strCell)("G7", "STATUS", 18, formulaGuard) +
        (0, xlsxTemplates_1.strCell)("H7", "COUNT", 18, formulaGuard) +
        `</row>`);
    const statuses = ["FMC", "NMCM", "MISSING", "HOLD", "SKIP", "AMBER"];
    const maxLines = Math.max(categories.length, statuses.length);
    for (let i = 0; i < maxLines; i++) {
        const r = 8 + i;
        const cells = [];
        if (categories[i]) {
            cells.push((0, xlsxTemplates_1.formulaCell)(`A${r}`, `Lists!C${i + 2}`, 2));
            cells.push((0, xlsxTemplates_1.formulaCell)(`B${r}`, `COUNTIF(Inventory!$E$5:$E$2000,A${r})`, 3));
            cells.push((0, xlsxTemplates_1.formulaCell)(`C${r}`, `SUMIF(Inventory!$E$5:$E$2000,A${r},Inventory!$G$5:$G$2000)`, 3));
            cells.push((0, xlsxTemplates_1.formulaCell)(`D${r}`, `SUMIF(Inventory!$E$5:$E$2000,A${r},Inventory!$H$5:$H$2000)`, 3));
            cells.push((0, xlsxTemplates_1.formulaCell)(`E${r}`, `D${r}-C${r}`, 11));
        }
        if (statuses[i]) {
            cells.push((0, xlsxTemplates_1.strCell)(`G${r}`, statuses[i], 2, formulaGuard));
            cells.push((0, xlsxTemplates_1.formulaCell)(`H${r}`, `COUNTIF(Inventory!$J$5:$J$2000,G${r})`, 3));
        }
        rows.push(`<row r="${r}" ht="18" customHeight="1">${cells.join("")}</row>`);
    }
    const totRow = 8 + maxLines;
    rows.push(`<row r="${totRow}" ht="20" customHeight="1">` +
        (0, xlsxTemplates_1.strCell)(`A${totRow}`, "TOTAL", 6, formulaGuard) +
        (0, xlsxTemplates_1.formulaCell)(`B${totRow}`, `SUM(B8:B${totRow - 1})`, 3) +
        (0, xlsxTemplates_1.formulaCell)(`C${totRow}`, `SUM(C8:C${totRow - 1})`, 3) +
        (0, xlsxTemplates_1.formulaCell)(`D${totRow}`, `SUM(D8:D${totRow - 1})`, 3) +
        (0, xlsxTemplates_1.formulaCell)(`E${totRow}`, `SUM(E8:E${totRow - 1})`, 11) +
        (0, xlsxTemplates_1.emptyCell)(`F${totRow}`, 0) +
        (0, xlsxTemplates_1.strCell)(`G${totRow}`, "TOTAL", 6, formulaGuard) +
        (0, xlsxTemplates_1.formulaCell)(`H${totRow}`, `SUM(H8:H${totRow - 1})`, 3) +
        `</row>`);
    return (`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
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
        `</worksheet>`);
}
function buildInventorySheetXml(meta, items, formulaGuard) {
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
    const widths = [14, 14, 16, 34, 13, 15, 11, 16, 11, 12, 13, 15, 12, 12];
    const rows = [];
    rows.push(`<row r="1" ht="24" customHeight="1">${(0, xlsxTemplates_1.strCell)("A1", `${meta.unit_label ?? "UNIT"} - CANONICAL INVENTORY REGISTER (SUPERPOWERS ON TYPING)`, 5, formulaGuard)}</row>`);
    rows.push(`<row r="2" ht="16" customHeight="1">${(0, xlsxTemplates_1.strCell)("A2", "Blank ON_HAND_QTY = Uncounted (never coerced to 0). Enter 0 explicitly for verified zero. Dropdowns & conditional formatting active rows 5..2000.", 4, formulaGuard)}</row>`);
    rows.push(`<row r="3" ht="6" customHeight="1"/>`);
    rows.push(`<row r="4" ht="22" customHeight="1">${headers.map((h, i) => (0, xlsxTemplates_1.strCell)(`${String.fromCharCode(65 + i)}4`, h, 1, formulaGuard)).join("")}</row>`);
    const preSeedRows = Math.max(2000, items.length + 4);
    for (let r = 5; r <= preSeedRows; r++) {
        const it = items[r - 5];
        if (it) {
            rows.push(`<row r="${r}" ht="17" customHeight="1">` +
                (0, xlsxTemplates_1.strCell)(`A${r}`, it.assetId, 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`B${r}`, it.parentSys ?? "", 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`C${r}`, it.nsnPn ?? "", 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`D${r}`, it.nomenclature, 0, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`E${r}`, it.category, 0, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`F${r}`, it.zone, 0, formulaGuard) +
                (0, xlsxTemplates_1.numCell)(`G${r}`, it.authQty, 3) +
                (it.onHandQty === null ? (0, xlsxTemplates_1.emptyCell)(`H${r}`, 3) : (0, xlsxTemplates_1.numCell)(`H${r}`, it.onHandQty, 3)) +
                (0, xlsxTemplates_1.formulaCell)(`I${r}`, `IF(OR(A${r}="",ISBLANK(H${r})),"",H${r}-G${r})`, 11) +
                (0, xlsxTemplates_1.strCell)(`J${r}`, it.status, 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`K${r}`, it.calDue ?? "", 12, formulaGuard) +
                (0, xlsxTemplates_1.formulaCell)(`L${r}`, `IF(A${r}="","",IF(ISBLANK(H${r}),"BLANK_UNCNT",IF(H${r}=0,"ZERO_VERIF","COUNTED")))`, 2) +
                (0, xlsxTemplates_1.formulaCell)(`M${r}`, `IF(OR(A${r}="",K${r}=""),"",IFERROR(IF(DATEVALUE(K${r})<DATEVALUE(_META!$B$9),"OVERDUE",IF(DATEVALUE(K${r})<=DATEVALUE(_META!$B$9)+Lists!$H$4,"DUE_SOON","OK")),""))`, 2) +
                (0, xlsxTemplates_1.formulaCell)(`N${r}`, `IF(A${r}="","",IF(COUNTIF($A$5:$A$2000,A${r})>1,"DUP","OK"))`, 2) +
                `</row>`);
        }
        else {
            // Pre-seeded IF(A<r>="","",...) guard formulas across 5..2000
            rows.push(`<row r="${r}">` +
                (0, xlsxTemplates_1.formulaCell)(`I${r}`, `IF(OR(A${r}="",ISBLANK(H${r})),"",H${r}-G${r})`, 11) +
                (0, xlsxTemplates_1.formulaCell)(`L${r}`, `IF(A${r}="","",IF(ISBLANK(H${r}),"BLANK_UNCNT",IF(H${r}=0,"ZERO_VERIF","COUNTED")))`, 2) +
                (0, xlsxTemplates_1.formulaCell)(`M${r}`, `IF(OR(A${r}="",K${r}=""),"",IFERROR(IF(DATEVALUE(K${r})<DATEVALUE(_META!$B$9),"OVERDUE",IF(DATEVALUE(K${r})<=DATEVALUE(_META!$B$9)+Lists!$H$4,"DUE_SOON","OK")),""))`, 2) +
                (0, xlsxTemplates_1.formulaCell)(`N${r}`, `IF(A${r}="","",IF(COUNTIF($A$5:$A$2000,A${r})>1,"DUP","OK"))`, 2) +
                `</row>`);
        }
    }
    const colsXml = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    return (`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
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
        `</worksheet>`);
}
function buildStagingDiffSheetXml(meta, diffs, formulaGuard) {
    const headers = ["DIFF_ID", "ASSET_ID", "FIELD", "BEFORE", "AFTER", "VARIANCE", "CONFIDENCE", "REASON", "ACTION", "OPERATOR"];
    const widths = [12, 14, 14, 12, 12, 11, 13, 28, 12, 15];
    const rows = [];
    rows.push(`<row r="1" ht="24" customHeight="1">${(0, xlsxTemplates_1.strCell)("A1", `${meta.unit_label ?? "UNIT"} - STAGING DIFF / DUAL-PATH RECONCILIATION`, 5, formulaGuard)}</row>`);
    rows.push(`<row r="2" ht="16" customHeight="1">${(0, xlsxTemplates_1.strCell)("A2", "Stage proposed updates here before applying to Inventory. ACTION dropdown drives APPLY / REVIEW / REJECT.", 4, formulaGuard)}</row>`);
    rows.push(`<row r="3" ht="6" customHeight="1"/>`);
    rows.push(`<row r="4" ht="22" customHeight="1">${headers.map((h, i) => (0, xlsxTemplates_1.strCell)(`${String.fromCharCode(65 + i)}4`, h, 18, formulaGuard)).join("")}</row>`);
    const preSeedRows = Math.max(50, diffs.length + 4);
    for (let r = 5; r <= preSeedRows; r++) {
        const d = diffs[r - 5];
        if (d) {
            const beforeNum = d.before !== "" && d.before !== null && d.before !== undefined && Number.isFinite(Number(d.before));
            const afterNum = d.after !== "" && d.after !== null && d.after !== undefined && Number.isFinite(Number(d.after));
            rows.push(`<row r="${r}" ht="17" customHeight="1">` +
                (0, xlsxTemplates_1.strCell)(`A${r}`, d.diffId, 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`B${r}`, d.assetId, 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`C${r}`, d.field, 2, formulaGuard) +
                (beforeNum ? (0, xlsxTemplates_1.numCell)(`D${r}`, Number(d.before), 3) : (0, xlsxTemplates_1.strCell)(`D${r}`, String(d.before ?? ""), 2, formulaGuard)) +
                (afterNum ? (0, xlsxTemplates_1.numCell)(`E${r}`, Number(d.after), 3) : (0, xlsxTemplates_1.strCell)(`E${r}`, String(d.after ?? ""), 2, formulaGuard)) +
                (0, xlsxTemplates_1.formulaCell)(`F${r}`, `IF(OR(A${r}="",D${r}="",E${r}=""),"",IFERROR(E${r}-D${r},""))`, 11) +
                (0, xlsxTemplates_1.strCell)(`G${r}`, d.confidence, 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`H${r}`, d.reason, 0, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`I${r}`, d.action, 2, formulaGuard) +
                (0, xlsxTemplates_1.strCell)(`J${r}`, d.operator, 2, formulaGuard) +
                `</row>`);
        }
        else {
            rows.push(`<row r="${r}">${(0, xlsxTemplates_1.formulaCell)(`F${r}`, `IF(OR(A${r}="",D${r}="",E${r}=""),"",IFERROR(E${r}-D${r},""))`, 11)}</row>`);
        }
    }
    const colsXml = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    return (`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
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
        `</worksheet>`);
}
/** Optional Seed B: Print-First Monochrome Field Count Sheet (.xlsx). */
function buildFieldCountSheetXml(meta, items, formulaGuard) {
    const headers = ["ANCHOR / ID", "NOMENCLATURE / SPEC", "ZONE", "AUTH", "[ ] 0  (ZERO)", "COUNTED QTY", "NOTE / INIT"];
    const widths = [15, 36, 15, 9, 14, 15, 22];
    const rows = [];
    rows.push(`<row r="1" ht="26" customHeight="1">${(0, xlsxTemplates_1.strCell)("A1", `${meta.unit_label ?? "UNIT"} - FIELD COUNT SHEET (PRINT-FIRST B&W)`, 17, formulaGuard)}</row>`);
    rows.push(`<row r="2" ht="18" customHeight="1">${(0, xlsxTemplates_1.strCell)("A2", `Date: ${meta.ref_date}, MOS: ${meta.mos_id}, Rule: Check [ ] 0 for verified zero; leave blank if uncounted.`, 16, formulaGuard)}</row>`);
    rows.push(`<row r="3" ht="6" customHeight="1"/>`);
    rows.push(`<row r="4" ht="24" customHeight="1">${headers.map((h, i) => (0, xlsxTemplates_1.strCell)(`${String.fromCharCode(65 + i)}4`, h, 14, formulaGuard)).join("")}</row>`);
    items.forEach((it, idx) => {
        const r = 5 + idx;
        rows.push(`<row r="${r}" ht="25" customHeight="1">` +
            (0, xlsxTemplates_1.strCell)(`A${r}`, it.assetId, 16, formulaGuard) +
            (0, xlsxTemplates_1.strCell)(`B${r}`, it.nomenclature, 16, formulaGuard) +
            (0, xlsxTemplates_1.strCell)(`C${r}`, it.zone, 15, formulaGuard) +
            (0, xlsxTemplates_1.numCell)(`D${r}`, it.authQty, 15) +
            (0, xlsxTemplates_1.strCell)(`E${r}`, "[ ] 0", 15, formulaGuard) +
            (0, xlsxTemplates_1.strCell)(`F${r}`, "_________", 15, formulaGuard) +
            (0, xlsxTemplates_1.emptyCell)(`G${r}`, 16) +
            `</row>`);
    });
    const sigRow = 6 + items.length;
    rows.push(`<row r="${sigRow}" ht="24" customHeight="1">${(0, xlsxTemplates_1.strCell)(`A${sigRow}`, "COUNTER SIGN: ________________________   DATE: ____________   VERIFIER: ________________________", 16, formulaGuard)}</row>`);
    const colsXml = widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    return (`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
        `<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>` +
        `<dimension ref="A1:G${sigRow}"/>` +
        `<sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
        `<cols>${colsXml}</cols>` +
        `<mergeCells count="3"><mergeCell ref="A1:G1"/><mergeCell ref="A2:G2"/><mergeCell ref="A${sigRow}:G${sigRow}"/></mergeCells>` +
        `<sheetData>${rows.join("")}</sheetData>` +
        `<pageMargins left="0.3" right="0.3" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>` +
        `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>` +
        `</worksheet>`);
}
function packageWorkbook(meta, title, sheets, definedNamesXml = "") {
    const overrides = sheets
        .map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`)
        .join("");
    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
        `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
        `<Default Extension="xml" ContentType="application/xml"/>` +
        `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
        `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>` +
        `<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>` +
        `<Override PartName="/docProps/custom.xml" ContentType="application/vnd.openxmlformats-officedocument.custom-properties+xml"/>` +
        overrides +
        `</Types>`;
    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
        `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
        `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>` +
        `<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties" Target="docProps/custom.xml"/>` +
        `</Relationships>`;
    const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
        sheets
            .map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`)
            .join("") +
        `<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
        `</Relationships>`;
    const wbSheets = sheets
        .map((s, i) => `<sheet name="${(0, xlsxTemplates_1.safeXmlText)((0, xlsxTemplates_1.sanitizeSheetName)(s.name), false)}" sheetId="${i + 1}"` +
        `${s.state === "veryHidden" ? ' state="veryHidden"' : ""} r:id="rId${i + 1}"/>`)
        .join("");
    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
        `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ` +
        `xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
        `<sheets>${wbSheets}</sheets>${definedNamesXml}</workbook>`;
    const files = {
        "[Content_Types].xml": (0, fflate_1.strToU8)(contentTypes),
        "_rels/.rels": (0, fflate_1.strToU8)(rootRels),
        "docProps/core.xml": (0, fflate_1.strToU8)((0, xlsxTemplates_1.buildCorePropsXml)(meta, title)),
        "docProps/custom.xml": (0, fflate_1.strToU8)((0, xlsxTemplates_1.buildCustomPropsXml)(meta)),
        "xl/_rels/workbook.xml.rels": (0, fflate_1.strToU8)(wbRels),
        "xl/workbook.xml": (0, fflate_1.strToU8)(workbookXml),
        "xl/styles.xml": (0, fflate_1.strToU8)(xlsxTemplates_1.STYLES_XML),
    };
    sheets.forEach((s, i) => {
        files[`xl/worksheets/sheet${i + 1}.xml`] = (0, fflate_1.strToU8)(s.xml);
    });
    return (0, fflate_1.zipSync)(files, { level: 6 });
}
/** Winning Seed C + A multi-tab OOXML workbook export. */
function buildXlsxBytes(opts) {
    const formulaGuard = opts.formulaGuard ?? true;
    const meta = resolveMeta(opts);
    const items = extractInventoryRows(opts);
    const itemZones = Array.from(new Set(items.map((i) => i.zone).filter(Boolean))).slice(0, 18);
    const zones = itemZones.length > 0 ? itemZones : ["Unassigned"];
    const itemCats = Array.from(new Set(items.map((i) => i.category).filter(Boolean))).slice(0, 8);
    const categories = itemCats.length > 0 ? itemCats : DEFAULT_CATEGORIES;
    const stagingRows = opts.stagingDiffRows ??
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
    const printAreas = `<definedNames>` +
        `<definedName name="_xlnm.Print_Area" localSheetId="0">Summary!$A$1:$H$${sumPrintEnd}</definedName>` +
        `<definedName name="_xlnm.Print_Area" localSheetId="1">Inventory!$A$1:$N$${invPrintEnd}</definedName>` +
        `<definedName name="_xlnm.Print_Area" localSheetId="2">Staging_Diff!$A$1:$J$${diffPrintEnd}</definedName>` +
        `<definedName name="_xlnm.Print_Titles" localSheetId="1">Inventory!$1:$4</definedName>` +
        `</definedNames>`;
    return packageWorkbook(meta, opts.sheetName ?? "Tracker Inventory", [
        { name: "Summary", xml: buildSummarySheetXml(meta, categories, formulaGuard) },
        { name: "Inventory", xml: buildInventorySheetXml(meta, items, formulaGuard) },
        { name: "Staging_Diff", xml: buildStagingDiffSheetXml(meta, stagingRows, formulaGuard) },
        { name: "Lists", xml: (0, xlsxTemplates_1.buildListsSheetXml)(meta, zones, categories, formulaGuard) },
        { name: "_META", xml: (0, xlsxTemplates_1.buildMetaSheetXml)(meta, opts.legendRows ?? DEFAULT_LEGEND_ROWS, formulaGuard), state: "veryHidden" },
    ], printAreas);
}
/** Optional Seed B Print-First Field Count Sheet B&W OOXML workbook export. */
function buildFieldCountXlsxBytes(opts) {
    const formulaGuard = opts.formulaGuard ?? true;
    const meta = resolveMeta(opts);
    const items = extractInventoryRows(opts);
    const itemZones = Array.from(new Set(items.map((i) => i.zone).filter(Boolean))).slice(0, 18);
    const zones = itemZones.length > 0 ? itemZones : ["Unassigned"];
    const itemCats = Array.from(new Set(items.map((i) => i.category).filter(Boolean))).slice(0, 8);
    const categories = itemCats.length > 0 ? itemCats : DEFAULT_CATEGORIES;
    const fcEnd = Math.max(6, items.length + 6);
    const printTitles = `<definedNames>` +
        `<definedName name="_xlnm.Print_Area" localSheetId="0">Field_Count!$A$1:$G$${fcEnd}</definedName>` +
        `<definedName name="_xlnm.Print_Titles" localSheetId="0">Field_Count!$1:$4</definedName>` +
        `</definedNames>`;
    return packageWorkbook(meta, opts.sheetName ?? "Field Count Sheet (Seed B)", [
        { name: "Field_Count", xml: buildFieldCountSheetXml(meta, items, formulaGuard) },
        { name: "Lists", xml: (0, xlsxTemplates_1.buildListsSheetXml)(meta, zones, categories, formulaGuard) },
        { name: "_META", xml: (0, xlsxTemplates_1.buildMetaSheetXml)(meta, opts.legendRows ?? DEFAULT_LEGEND_ROWS, formulaGuard), state: "veryHidden" },
    ], printTitles);
}
function downloadBytes(filename, bytes) {
    (0, download_1.downloadBlob)(bytes, filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
}
function triggerXlsxDownload(filename, opts) {
    downloadBytes(filename, buildXlsxBytes(opts));
}
function triggerFieldCountXlsxDownload(filename, opts) {
    downloadBytes(filename, buildFieldCountXlsxBytes(opts));
}
