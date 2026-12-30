// Shared workflow validation helpers: the one home for the text and
// timestamp requirements every workflow contract builder applies.
import { isValidIsoTimestamp } from "../../utils/dates";

export function requireText(value: string | null | undefined, fieldName: string): string {
  const trimmed = typeof value === "string" ? value.trim() : "";
  if (!trimmed) {
    throw new Error(`Workflow validation failed: ${fieldName} is required.`);
  }
  return trimmed;
}

export function requireIso(value: string | undefined, fieldName: string): string {
  const raw = (value ?? new Date().toISOString()).trim();
  if (!raw || !isValidIsoTimestamp(raw)) {
    throw new Error(`Workflow validation failed: ${fieldName} must be a valid ISO-8601 string.`);
  }
  return raw;
}
