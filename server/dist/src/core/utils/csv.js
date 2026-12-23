"use strict";
/** Shared RFC-4180 quote-aware CSV/TSV parsing and formula-injection guard helpers. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.splitDelimitedLine = splitDelimitedLine;
exports.formulaGuardCell = formulaGuardCell;
exports.csvEscape = csvEscape;
const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;
function splitDelimitedLine(line, delim) {
    if (delim === "\t") {
        return line.split("\t").map((c) => c.trim());
    }
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
            if (inQuotes && line[i + 1] === '"') {
                cur += '"';
                i++;
            }
            else {
                inQuotes = !inQuotes;
            }
        }
        else if (ch === delim && !inQuotes) {
            out.push(cur.trim());
            cur = "";
        }
        else {
            cur += ch;
        }
    }
    out.push(cur.trim());
    return out;
}
function formulaGuardCell(val) {
    return FORMULA_PREFIX_RE.test(val) ? `'${val}` : val;
}
function csvEscape(val) {
    const safe = formulaGuardCell(val);
    if (/[",\r\n]/.test(safe)) {
        return `"${safe.replace(/"/g, '""')}"`;
    }
    return safe;
}
