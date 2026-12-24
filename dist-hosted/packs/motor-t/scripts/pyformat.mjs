/* Python-format helpers for the JS tooling ports.
 *
 * The Python generators this module serves format numbers and JSON with
 * CPython semantics: fixed-point formatting rounds half-even on the exact
 * binary value, and json.dumps (ensure_ascii) escapes non-ASCII and prints
 * integral floats with a trailing .0. These helpers reproduce those forms
 * exactly so ported output stays byte-identical to the Python form.
 */

// Exact decimal rounding of a double at a power-of-ten scale, half-even,
// computed on the double's exact binary value via BigInt rational arithmetic.
function scaledRoundedInt(x, digits) {
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, x);
  const hi = view.getUint32(0);
  const lo = view.getUint32(4);
  const negative = (hi >>> 31) !== 0;
  const expBits = (hi >>> 20) & 0x7ff;
  let mantissa = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
  let exp;
  if (expBits === 0) {
    exp = -1074;
  } else {
    mantissa |= 1n << 52n;
    exp = expBits - 1075;
  }
  let num = mantissa * 10n ** BigInt(digits);
  let q;
  if (exp >= 0) {
    q = num << BigInt(exp);
  } else {
    const den = 1n << BigInt(-exp);
    q = num / den;
    const r = num % den;
    const twice = r * 2n;
    if (twice > den || (twice === den && (q & 1n) === 1n)) q += 1n;
  }
  return { negative, q };
}

// Python f"{x:.Nf}" for N in 0..6 over the values these tools format.
export function pyFixed(x, digits) {
  const { negative, q } = scaledRoundedInt(x, digits);
  let s = q.toString();
  if (digits > 0) {
    s = s.padStart(digits + 1, "0");
    s = `${s.slice(0, -digits)}.${s.slice(-digits)}`;
  }
  return (negative ? "-" : "") + s;
}

// Python round(x, digits) (half-even on the exact binary value).
export function pyRound(x, digits) {
  const { negative, q } = scaledRoundedInt(x, digits);
  const v = Number(q) / 10 ** digits;
  return negative ? -v : v;
}

// Python repr/str of a float: shortest round-trip, integral floats keep .0.
export function pyFloatStr(x) {
  if (Number.isInteger(x) && Math.abs(x) < 1e16) return `${x}.0`;
  return String(x);
}

// Marker for a value that is a float in the Python source (a literal or an
// arithmetic result), so the JSON writer prints it in Python float form
// even when its value is integral.
export class PyFloat {
  constructor(v) {
    this.v = v;
  }
}
export const F = (v) => new PyFloat(v);

function pyEscapeString(s) {
  let out = '"';
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 0x22) out += '\\"';
    else if (c === 0x5c) out += "\\\\";
    else if (c === 0x0a) out += "\\n";
    else if (c === 0x0d) out += "\\r";
    else if (c === 0x09) out += "\\t";
    else if (c === 0x08) out += "\\b";
    else if (c === 0x0c) out += "\\f";
    else if (c >= 0x20 && c <= 0x7e) out += s[i];
    else out += `\\u${c.toString(16).padStart(4, "0")}`;
  }
  return `${out}"`;
}

function writeValue(v, level, indent) {
  if (v === null || v === undefined) return "null";
  if (v instanceof PyFloat) return pyFloatStr(v.v);
  if (typeof v === "boolean") return v ? "true" : "false";
  // Plain numbers are ints in the Python sources (or non-integral floats,
  // whose shortest form String() matches); integral floats ride PyFloat.
  if (typeof v === "number") return String(v);
  if (typeof v === "string") return pyEscapeString(v);
  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    const parts = v.map((e) => writeValue(e, level + 1, indent));
    if (indent === null) return `[${parts.join(", ")}]`;
    const pad = " ".repeat(indent * (level + 1));
    const closePad = " ".repeat(indent * level);
    return `[\n${parts.map((p) => pad + p).join(",\n")}\n${closePad}]`;
  }
  const keys = Object.keys(v);
  if (keys.length === 0) return "{}";
  if (indent === null) {
    return `{${keys.map((k) => `${pyEscapeString(k)}: ${writeValue(v[k], level + 1, indent)}`).join(", ")}}`;
  }
  const pad = " ".repeat(indent * (level + 1));
  const closePad = " ".repeat(indent * level);
  const parts = keys.map((k) => `${pad}${pyEscapeString(k)}: ${writeValue(v[k], level + 1, indent)}`);
  return `{\n${parts.join(",\n")}\n${closePad}}`;
}

// Python json.dumps(data) with default separators (", ", ": ").
export function pyDumps(data) {
  return writeValue(data, 0, null);
}

// Python json.dumps(data, indent=2).
export function pyDumpsIndent2(data) {
  return writeValue(data, 0, 2);
}
