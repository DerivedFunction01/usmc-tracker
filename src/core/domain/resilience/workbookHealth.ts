/**
 * EAFG-B06: broken upstream Excel workbooks. An upstream workbook
 * is assessed before import: sheets with no rows, sheets missing
 * a required column (with the standing alias map applied first),
 * and cells carrying broken formula results are named per sheet
 * with the repair the importer takes, so a broken workbook
 * degrades to named repairs instead of a failed or silent import.
 */
export interface WorkbookSheet {
  readonly name: string;
  readonly header: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export interface SheetHealth {
  readonly sheet: string;
  readonly usable: boolean;
  readonly problems: readonly string[];
  readonly repairs: readonly string[];
}

const BROKEN_FORMULA = /^#(REF|VALUE|NAME|DIV\/0|N\/A)!?$/;
export const COLUMN_ALIASES: Readonly<Record<string, string>> = {
  "NSN/NIN": "NSN",
  "PART NO": "PART",
  "QTY OH": "QTY",
  "LOC": "LOCATION",
};

export function assessWorkbook(
  sheets: readonly WorkbookSheet[],
  requiredColumns: readonly string[],
): readonly SheetHealth[] {
  return sheets.map((sheet) => {
    const problems: string[] = [];
    const repairs: string[] = [];
    const mappedHeader = sheet.header.map((h) => COLUMN_ALIASES[h.trim().toUpperCase()] ?? h.trim());
    for (const column of requiredColumns) {
      if (!mappedHeader.includes(column)) problems.push(`missing required column: ${column}`);
    }
    if (mappedHeader.some((h, i) => h !== sheet.header[i].trim())) {
      repairs.push("column aliases applied to header");
    }
    if (sheet.rows.length === 0) problems.push("sheet carries no data rows");
    let brokenCells = 0;
    for (const row of sheet.rows) {
      for (const cell of row) {
        if (BROKEN_FORMULA.test(cell.trim())) brokenCells += 1;
      }
    }
    if (brokenCells > 0) {
      problems.push(`${brokenCells} broken formula result cell(s)`);
      repairs.push("broken formula cells import as empty with the count named on the import face");
    }
    const usable = sheet.rows.length > 0 && requiredColumns.every((c) => mappedHeader.includes(c));
    return { sheet: sheet.name, usable, problems, repairs };
  });
}
