// MO-01: the single owner for identifier recognition and
// normalization. Every recognizer and normalizer in this concern
// stands here exactly once; consumers import the form they use and
// carry no local copy. The forms are not interchangeable: each one
// below is the preserved behavior of the standing it replaced, and
// where two standings disagreed the disagreement is carried as a
// distinct named form, never silently unified.

/** The digits of an NSN, every non-digit removed. Null and undefined
 * read as the empty string. */
export function nsnDigits(nsn: unknown): string {
  return String(nsn ?? "").replace(/[^0-9]/g, "");
}

/** The FSC group an NSN belongs to: its first four digits. An NSN
 * with fewer than four digits falls back to the caller's fallback;
 * the served ports carry "Unassigned" (the default) and the Register
 * view carries the empty string, a standing disagreement between the
 * two surfaces that this parameter keeps explicit. */
export function fscOfNsn(nsn: unknown, fallback = "Unassigned"): string {
  const digits = nsnDigits(nsn);
  return digits.length >= 4 ? digits.slice(0, 4) : fallback;
}

/** The io matcher's comparison key: case folded up, every character
 * outside A-Z and 0-9 removed. */
export function normalizeKey(s: string): string {
  return s.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/** The general identity comparison key: case folded down, separators
 * and spacing removed. Distinct from normalizeKey in the case it
 * folds to; the two standings are carried as two forms. */
export function normalizeIdentityKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

/** The xlsx header-name normalization for column matching. Its
 * standing form is the same transformation as normalizeIdentityKey,
 * so it delegates to that form rather than restating the pattern. */
export function normalizeHeaderKey(header: string): string {
  return normalizeIdentityKey(header);
}

/** An identifier token standing inside messy text: an ITM id, a
 * prefixed id of two to six letters and four to six digits, or an
 * anchor token. */
export const INLINE_IDENTIFIER_PATTERN =
  /\b(ITM-\d{4,6}|[A-Z]{2,6}-\d{4,6}|A\d{2,3})\b/i;

/** The identifier token a line of messy text carries, uppercased,
 * or null where the line carries none. */
export function matchInlineIdentifier(text: string): string | null {
  const match = text.match(INLINE_IDENTIFIER_PATTERN);
  return match ? match[1].toUpperCase() : null;
}

/** A notes line opening with an identifier token (an ITM id or an
 * anchor token), followed by its quantity token and note text in
 * capture groups 2 and 3. */
export const NOTES_IDENTIFIER_LINE_PATTERN =
  /^(ITM-\d+|A\d{2,3})\s+([^\s]+)\s*(.*)$/i;

/** The print studio's population prefix: the population name folded
 * to its alphanumeric characters, uppercased, at most four long,
 * reading "INV" where the population or its folded form is empty. */
export function populationPrefix(population: string): string {
  return population
    ? population.toUpperCase().replace(/[^A-Z0-9]+/g, "").slice(0, 4) || "INV"
    : "INV";
}
