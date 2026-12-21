/** Shared RFC-4180 quote-aware CSV/TSV parsing and formula-injection guard helpers. */

const FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

export function splitDelimitedLine(line: string, delim: "\t" | ","): string[] {
  if (delim === "\t") {
    return line.split("\t").map((c) => c.trim());
  }
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delim && !inQuotes) {
      out.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

export function formulaGuardCell(val: string): string {
  return FORMULA_PREFIX_RE.test(val) ? `'${val}` : val;
}

export function csvEscape(val: string): string {
  const safe = formulaGuardCell(val);
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}
