/** Zero-dependency OOXML XML helpers, styles (Seed A tactical slate + Seed B B&W print),
 * pure docProps/core.xml + docProps/custom.xml metadata (no VBA/.xlsm), and Lists/_META tabs.
 * All text cells pass through sanitizeText(..., formulaGuard) + escXml() (closes v2.2 P2-6). */

export const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

export interface XlsxMeta {
  register_ver: string;
  labeling_ver: string;
  assets_ver: string;
  records_base_hash: string;
  mos_id: string;
  export_ts: string;
  schema_ver: string;
  ref_date: string;
  unit_label?: string;
  cal_warn_days?: number;
  large_delta_pct?: number;
  readiness_target_pct?: number;
}

export function stripXmlCtrl(raw: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const c = raw.charCodeAt(i);
    if (c === 9 || c === 10 || c === 13 || c >= 32) out += raw[i];
  }
  return out;
}

export function sanitizeText(value: string, formulaGuard: boolean): string {
  const stripped = stripXmlCtrl(value);
  if (formulaGuard && FORMULA_PREFIX_RE.test(stripped)) {
    return `'${stripped}`;
  }
  return stripped;
}

export function escXml(raw: string): string {
  return stripXmlCtrl(raw)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function safeXmlText(value: string, formulaGuard = true): string {
  return escXml(sanitizeText(value, formulaGuard));
}

export function sanitizeSheetName(name: string): string {
  const cleaned = name.replace(/[\\/*?:[\]]/g, " ").trim();
  return (cleaned || "Export").slice(0, 31);
}

export function colLetters(zeroBasedIdx: number): string {
  let n = zeroBasedIdx + 1;
  let out = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    out = String.fromCharCode(65 + rem) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

export function looksLeadingZeroCode(value: string): boolean {
  return /^0\d+$/.test(value.trim());
}

export function strCell(ref: string, value: string, styleIdx: number, formulaGuard = true): string {
  return `<c r="${ref}" s="${styleIdx}" t="inlineStr"><is><t xml:space="preserve">${safeXmlText(value, formulaGuard)}</t></is></c>`;
}

export function numCell(ref: string, value: number, styleIdx: number): string {
  return `<c r="${ref}" s="${styleIdx}"><v>${Number.isFinite(value) ? value : 0}</v></c>`;
}

export function formulaCell(ref: string, formula: string, styleIdx: number, cached?: string | number): string {
  const f = escXml(formula);
  if (cached === undefined) return `<c r="${ref}" s="${styleIdx}"><f>${f}</f></c>`;
  if (typeof cached === "number") return `<c r="${ref}" s="${styleIdx}"><f>${f}</f><v>${cached}</v></c>`;
  return `<c r="${ref}" s="${styleIdx}" t="str"><f>${f}</f><v>${escXml(cached)}</v></c>`;
}

export function emptyCell(ref: string, styleIdx: number): string {
  return `<c r="${ref}" s="${styleIdx}"/>`;
}

export function buildCorePropsXml(meta: XlsxMeta, title: string): string {
  const ts = escXml(meta.export_ts);
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" ` +
    `xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" ` +
    `xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">` +
    `<dc:title>${safeXmlText(title, false)}</dc:title>` +
    `<dc:subject>${safeXmlText(meta.schema_ver, false)}</dc:subject>` +
    `<dc:creator>EAF Tracker G-C4 v2.4 (zero-dep OOXML)</dc:creator>` +
    `<dcterms:created xsi:type="dcterms:W3CDTF">${ts}</dcterms:created>` +
    `<dcterms:modified xsi:type="dcterms:W3CDTF">${ts}</dcterms:modified>` +
    `</cp:coreProperties>`
  );
}

export function buildCustomPropsXml(meta: XlsxMeta): string {
  const pairs: Array<[string, string]> = [
    ["register_ver", meta.register_ver],
    ["labeling_ver", meta.labeling_ver],
    ["assets_ver", meta.assets_ver],
    ["records_base_hash", meta.records_base_hash],
    ["mos_id", meta.mos_id],
    ["export_ts", meta.export_ts],
    ["schema_ver", meta.schema_ver],
    ["ref_date", meta.ref_date],
  ];
  const props = pairs
    .map(
      ([k, v], i) =>
        `<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="${i + 2}" name="${escXml(k)}">` +
        `<vt:lpwstr>${safeXmlText(v, false)}</vt:lpwstr></property>`,
    )
    .join("");
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/custom-properties" ` +
    `xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">` +
    props +
    `</Properties>`
  );
}

/**
 * Cell style indices (cellXfs):
 * 0  = default hairline data cell (Calibri 9.5, #0F172A)
 * 1  = primary navy header (Calibri 9.5 bold white on #0F172A)
 * 2  = mono text (@) wrap (Consolas 9, #0F172A)
 * 3  = mono integer (#,##0, right)
 * 4  = secondary slate banner (#1E3A5F, white bold 11pt)
 * 5  = primary navy title banner (#0F172A, white bold 13pt)
 * 6  = soft panel / KPI label (#F1F5F9, #334155 bold 8.5pt)
 * 7  = KPI value mono (#F8FAFC, Consolas 14pt bold #0F172A)
 * 8  = KPI value percent (0.0%, Consolas 14pt bold #0F172A)
 * 9  = editable yellow input tint (#FFFBEB, #0F172A)
 * 10 = zebra text (Calibri 9.5 on #F8FAFC)
 * 11 = mono variance (+#,##0;-#,##0;0, right)
 * 12 = mono date (YYYY-MM-DD, @, center)
 * 13 = percent data (0.0%, right)
 * 14 = B&W print header (bold #000000 on #E5E7EB, thick bottom border)
 * 15 = B&W print write-in cell (white, thin black border, center, 10pt)
 * 16 = B&W print text cell (white, thin black border, wrap, 9.5pt)
 * 17 = B&W print title (bold #000000 13pt, no fill)
 * 18 = slate sub-header (#334155, white bold 9.5pt)
 * 19 = KPI unit label / muted note (#F8FAFC, #475569 8.5pt)
 *
 * Differential formats (dxfId for <cfRule>):
 * 0 = FMC / GREEN / APPLY (#D1E7DD / #0F5132)
 * 1 = NMCM / RED / REJECT / OVERDUE / DUP (#F8D7DA / #842029)
 * 2 = MISSING / AMBER / REVIEW / DUE_SOON (#FFF3CD / #664D03)
 * 3 = HOLD (#E2E3E5 / #383D41)
 * 4 = SKIP (#CFE2FF / #084298)
 * 5 = BLANK_UNCNT (#FEF9C3 / #854D0E)
 * 6 = VARIANCE < 0 (#FEE2E2 / #991B1B)
 * 7 = VARIANCE = 0 (#DCFCE7 / #166534)
 * 8 = VARIANCE > 0 (#DBEAFE / #1E40AF)
 */
export const STYLES_XML =
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
  `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
  `<numFmts count="2">` +
  `<numFmt numFmtId="164" formatCode="+#,##0;-#,##0;0"/>` +
  `<numFmt numFmtId="165" formatCode="0.0%"/>` +
  `</numFmts>` +
  `<fonts count="9">` +
  `<font><sz val="9.5"/><color rgb="FF0F172A"/><name val="Calibri"/></font>` +
  `<font><b/><sz val="9.5"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>` +
  `<font><sz val="9"/><color rgb="FF0F172A"/><name val="Consolas"/></font>` +
  `<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>` +
  `<font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>` +
  `<font><b/><sz val="8.5"/><color rgb="FF334155"/><name val="Calibri"/></font>` +
  `<font><b/><sz val="14"/><color rgb="FF0F172A"/><name val="Consolas"/></font>` +
  `<font><b/><sz val="9.5"/><color rgb="FF000000"/><name val="Calibri"/></font>` +
  `<font><b/><sz val="13"/><color rgb="FF000000"/><name val="Calibri"/></font>` +
  `</fonts>` +
  `<fills count="9">` +
  `<fill><patternFill patternType="none"/></fill>` +
  `<fill><patternFill patternType="gray125"/></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FF0F172A"/><bgColor indexed="64"/></patternFill></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FF1E3A5F"/><bgColor indexed="64"/></patternFill></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/><bgColor indexed="64"/></patternFill></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FFF8FAFC"/><bgColor indexed="64"/></patternFill></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FFFFFBEB"/><bgColor indexed="64"/></patternFill></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FFE5E7EB"/><bgColor indexed="64"/></patternFill></fill>` +
  `<fill><patternFill patternType="solid"><fgColor rgb="FF334155"/><bgColor indexed="64"/></patternFill></fill>` +
  `</fills>` +
  `<borders count="4">` +
  `<border><left/><right/><top/><bottom/><diagonal/></border>` +
  `<border><left style="thin"><color rgb="FFCBD5E1"/></left><right style="thin"><color rgb="FFCBD5E1"/></right><top style="thin"><color rgb="FFCBD5E1"/></top><bottom style="thin"><color rgb="FFCBD5E1"/></bottom><diagonal/></border>` +
  `<border><left style="thin"><color rgb="FF000000"/></left><right style="thin"><color rgb="FF000000"/></right><top style="thin"><color rgb="FF000000"/></top><bottom style="medium"><color rgb="FF000000"/></bottom><diagonal/></border>` +
  `<border><left style="thin"><color rgb="FF333333"/></left><right style="thin"><color rgb="FF333333"/></right><top style="thin"><color rgb="FF333333"/></top><bottom style="thin"><color rgb="FF333333"/></bottom><diagonal/></border>` +
  `</borders>` +
  `<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>` +
  `<cellXfs count="20">` +
  `<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"><alignment vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="49" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="49" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyNumberFormat="1"><alignment vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="3" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="right" vertical="center"/></xf>` +
  `<xf numFmtId="0" fontId="3" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"><alignment horizontal="left" vertical="center"/></xf>` +
  `<xf numFmtId="0" fontId="4" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"><alignment horizontal="left" vertical="center"/></xf>` +
  `<xf numFmtId="0" fontId="5" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"><alignment horizontal="center" vertical="center"/></xf>` +
  `<xf numFmtId="3" fontId="6" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center"/></xf>` +
  `<xf numFmtId="165" fontId="6" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center"/></xf>` +
  `<xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFill="1" applyBorder="1"><alignment vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="0" fontId="0" fillId="5" borderId="1" xfId="0" applyFill="1" applyBorder="1"><alignment vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="164" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="right" vertical="center"/></xf>` +
  `<xf numFmtId="49" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center"/></xf>` +
  `<xf numFmtId="165" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="right" vertical="center"/></xf>` +
  `<xf numFmtId="49" fontId="7" fillId="7" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="49" fontId="0" fillId="0" borderId="3" xfId="0" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center"/></xf>` +
  `<xf numFmtId="49" fontId="0" fillId="0" borderId="3" xfId="0" applyBorder="1" applyNumberFormat="1"><alignment vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="0" fontId="8" fillId="0" borderId="0" xfId="0" applyFont="1"><alignment horizontal="left" vertical="center"/></xf>` +
  `<xf numFmtId="49" fontId="1" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyNumberFormat="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>` +
  `<xf numFmtId="0" fontId="5" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>` +
  `</cellXfs>` +
  `<dxfs count="9">` +
  `<dxf><font><b/><color rgb="FF0F5132"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFD1E7DD"/><bgColor rgb="FFD1E7DD"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF842029"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFF8D7DA"/><bgColor rgb="FFF8D7DA"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF664D03"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFFFF3CD"/><bgColor rgb="FFFFF3CD"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF383D41"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFE2E3E5"/><bgColor rgb="FFE2E3E5"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF084298"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFCFE2FF"/><bgColor rgb="FFCFE2FF"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF854D0E"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFFEF9C3"/><bgColor rgb="FFFEF9C3"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF991B1B"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor rgb="FFFEE2E2"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF166534"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/><bgColor rgb="FFDCFCE7"/></patternFill></fill></dxf>` +
  `<dxf><font><b/><color rgb="FF1E40AF"/></font><fill><patternFill patternType="solid"><fgColor rgb="FFDBEAFE"/><bgColor rgb="FFDBEAFE"/></patternFill></fill></dxf>` +
  `</dxfs>` +
  `</styleSheet>`;

export function buildListsSheetXml(meta: XlsxMeta, zones: string[], categories: string[], formulaGuard = true): string {
  const statuses = ["FMC", "NMCM", "MISSING", "HOLD", "SKIP", "GREEN", "AMBER", "RED"];
  const confidences = ["HIGH", "MED", "LOW", "MANUAL"];
  const actions = ["APPLY", "REVIEW", "REJECT"];
  const safeZones = zones.length > 0 ? zones : ["Tool Room", "CPTL Trio", "M-31 #1", "YARD-06", "Bay A"];
  const safeCats = categories.length > 0 ? categories : ["Tools", "Gauges", "Hardware", "Matting", "Safety"];
  const params: Array<[string, string | number]> = [
    ["unit_label", meta.unit_label ?? "GENERIC UNIT / MOS-AGNOSTIC"],
    ["mos_id", meta.mos_id],
    ["cal_warn_days", meta.cal_warn_days ?? 30],
    ["large_delta_pct", meta.large_delta_pct ?? 20],
    ["readiness_target_pct", meta.readiness_target_pct ?? 90],
  ];

  const rows: string[] = [
    `<row r="1" ht="22" customHeight="1">` +
      strCell("A1", "STATUS", 1, formulaGuard) +
      strCell("B1", "LOCATION_ZONE", 1, formulaGuard) +
      strCell("C1", "CATEGORY", 1, formulaGuard) +
      strCell("D1", "CONFIDENCE", 1, formulaGuard) +
      strCell("E1", "ACTION", 1, formulaGuard) +
      emptyCell("F1", 0) +
      strCell("G1", "UNIT_PARAMETER", 4, formulaGuard) +
      strCell("H1", "VALUE", 4, formulaGuard) +
      `</row>`,
  ];
  const maxRows = Math.max(statuses.length, safeZones.length, safeCats.length, confidences.length, actions.length, params.length);
  for (let i = 0; i < maxRows; i++) {
    const r = i + 2;
    const cells: string[] = [];
    cells.push(statuses[i] ? strCell(`A${r}`, statuses[i], 9, formulaGuard) : emptyCell(`A${r}`, 9));
    cells.push(safeZones[i] ? strCell(`B${r}`, safeZones[i], 9, formulaGuard) : emptyCell(`B${r}`, 9));
    cells.push(safeCats[i] ? strCell(`C${r}`, safeCats[i], 9, formulaGuard) : emptyCell(`C${r}`, 9));
    cells.push(confidences[i] ? strCell(`D${r}`, confidences[i], 9, formulaGuard) : emptyCell(`D${r}`, 9));
    cells.push(actions[i] ? strCell(`E${r}`, actions[i], 9, formulaGuard) : emptyCell(`E${r}`, 9));
    cells.push(emptyCell(`F${r}`, 0));
    if (params[i]) {
      cells.push(strCell(`G${r}`, params[i][0], 2, formulaGuard));
      const pv = params[i][1];
      cells.push(typeof pv === "number" ? numCell(`H${r}`, pv, 9) : strCell(`H${r}`, pv, 9, formulaGuard));
    }
    rows.push(`<row r="${r}" ht="22" customHeight="1">${cells.join("")}</row>`);
  }
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<dimension ref="A1:H${maxRows + 1}"/>` +
    `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` +
    `<cols>` +
    `<col min="1" max="1" width="14" customWidth="1"/>` +
    `<col min="2" max="2" width="18" customWidth="1"/>` +
    `<col min="3" max="3" width="16" customWidth="1"/>` +
    `<col min="4" max="4" width="14" customWidth="1"/>` +
    `<col min="5" max="5" width="14" customWidth="1"/>` +
    `<col min="6" max="6" width="4" customWidth="1"/>` +
    `<col min="7" max="7" width="24" customWidth="1"/>` +
    `<col min="8" max="8" width="32" customWidth="1"/>` +
    `</cols>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>` +
    `</worksheet>`
  );
}

/** Protected veryHidden _META sheet mirroring docProps/custom.xml.
 * ref_date lives at _META!$B$9 for non-volatile CAL_FLAG formulas. */
export function buildMetaSheetXml(meta: XlsxMeta, legendRows: Array<[string, string]>, formulaGuard = true): string {
  const entries: Array<[string, string]> = [
    ["register_ver", meta.register_ver],
    ["labeling_ver", meta.labeling_ver],
    ["assets_ver", meta.assets_ver],
    ["records_base_hash", meta.records_base_hash],
    ["mos_id", meta.mos_id],
    ["export_ts", meta.export_ts],
    ["schema_ver", meta.schema_ver],
    ["ref_date", meta.ref_date],
  ];
  const rows: string[] = [
    `<row r="1" ht="20" customHeight="1">` +
      strCell("A1", "META_KEY", 1, formulaGuard) +
      strCell("B1", "META_VALUE", 1, formulaGuard) +
      `</row>`,
  ];
  entries.forEach(([k, v], i) => {
    const r = i + 2;
    rows.push(`<row r="${r}">${strCell(`A${r}`, k, 2, formulaGuard)}${strCell(`B${r}`, v, 2, formulaGuard)}</row>`);
  });
  let rNext = entries.length + 3;
  rows.push(
    `<row r="${rNext}" ht="20" customHeight="1">` +
      strCell(`A${rNext}`, "FIELD / RULE", 18, formulaGuard) +
      strCell(`B${rNext}`, "DESCRIPTION", 18, formulaGuard) +
      `</row>`,
  );
  legendRows.forEach(([k, v]) => {
    rNext += 1;
    rows.push(`<row r="${rNext}">${strCell(`A${rNext}`, k, 2, formulaGuard)}${strCell(`B${rNext}`, v, 2, formulaGuard)}</row>`);
  });
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<dimension ref="A1:B${rNext}"/>` +
    `<sheetViews><sheetView workbookViewId="0"/></sheetViews>` +
    `<cols><col min="1" max="1" width="28" customWidth="1"/><col min="2" max="2" width="68" customWidth="1"/></cols>` +
    `<sheetData>${rows.join("")}</sheetData>` +
    `<sheetProtection sheet="1" objects="1" scenarios="1"/>` +
    `<pageSetup orientation="landscape" fitToWidth="1" fitToHeight="0"/>` +
    `</worksheet>`
  );
}
