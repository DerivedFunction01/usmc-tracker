/**
 * The qty stepper's value law, as a pure model in the palette model's
 * form: the QtyStepper member renders this module's decisions and
 * carries no law of its own. The law unifies the two standing
 * specimens the census found: the work-packages scale stepper's
 * clamped triad (minus, value, plus over a range) and the count
 * grid's entry discipline (digits only, blank is a state of its own
 * and never zero).
 */

export interface QtyBounds {
  /** Lowest standing value. Defaults to 0. */
  min?: number;
  /** Highest standing value. No ceiling stands when unset. */
  max?: number;
  /** Step size for the step acts. Defaults to 1. */
  step?: number;
  /** Whether the empty field commits the unset state. Defaults to true. */
  allowEmpty?: boolean;
}

export function qtyMin(bounds: QtyBounds): number {
  return bounds.min ?? 0;
}

export function qtyStep(bounds: QtyBounds): number {
  return bounds.step ?? 1;
}

export function qtyAllowEmpty(bounds: QtyBounds): boolean {
  return bounds.allowEmpty ?? true;
}

/** An integer held inside the bounds: fractional input truncates. */
export function clampQty(value: number, bounds: QtyBounds): number {
  const min = qtyMin(bounds);
  let v = Math.trunc(value);
  if (v < min) v = min;
  if (bounds.max !== undefined && v > bounds.max) v = bounds.max;
  return v;
}

/**
 * One step act. From the unset state a step lands on the minimum, in
 * either direction; from a standing value it moves by the step and
 * clamps to the bounds.
 */
export function stepQty(value: number | null, direction: 1 | -1, bounds: QtyBounds): number {
  if (value === null) return clampQty(qtyMin(bounds), bounds);
  return clampQty(value + direction * qtyStep(bounds), bounds);
}

/** Whether a step act in the direction can move the value. */
export function canStepQty(value: number | null, direction: 1 | -1, bounds: QtyBounds): boolean {
  if (direction < 0) {
    return value !== null && value > qtyMin(bounds);
  }
  if (value === null) return true;
  return bounds.max === undefined || value < bounds.max;
}

export type QtyParse =
  | { kind: "value"; value: number }
  | { kind: "empty" }
  | { kind: "invalid" };

/**
 * The entry law: a digit string parses to its integer as typed (the
 * bounds bind the step acts and the settle, not the keystroke, so a
 * multi-digit value can be typed past an intermediate reading);
 * empty text is its own kind; anything else is invalid and is
 * refused at the keystroke, never carried.
 */
export function parseQtyText(text: string): QtyParse {
  const t = text.trim();
  if (t === "") return { kind: "empty" };
  if (!/^\d+$/.test(t)) return { kind: "invalid" };
  return { kind: "value", value: parseInt(t, 10) };
}

/**
 * The settle law, applied on blur and on Enter: empty text settles
 * to the unset state where the empty state stands, and to the
 * standing value where it does not; a parsed value settles clamped
 * to the bounds; invalid text settles back to the standing value.
 */
export function settleQtyText(text: string, bounds: QtyBounds, current: number | null): number | null {
  const parsed = parseQtyText(text);
  if (parsed.kind === "empty") return qtyAllowEmpty(bounds) ? null : current;
  if (parsed.kind === "invalid") return current;
  return clampQty(parsed.value, bounds);
}
