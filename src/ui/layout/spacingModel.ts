/**
 * The auto-gap kit's scale, as a pure model: the Stack and Flow
 * members render this module's decisions. The steps are the spacing
 * scale of record (the values RP-372 measures the face against),
 * carried as the `--space-*` tokens in tokens.css; this module is
 * the one place the step names and their order stand in code, and
 * the unit suite pins the tokens in the sheet against it.
 */

export type SpaceStep = "0" | "1" | "2" | "3" | "4" | "5" | "6";

export const SPACE_STEPS: readonly SpaceStep[] = ["0", "1", "2", "3", "4", "5", "6"];

/** The step's size in px, matching the `--space-*` token of its name. */
export const SPACE_STEP_PX: Readonly<Record<SpaceStep, number>> = {
  "0": 0,
  "1": 4,
  "2": 8,
  "3": 12,
  "4": 16,
  "5": 24,
  "6": 32,
};

/** The step a Stack or Flow stands at when its gap prop names none. */
export const DEFAULT_SPACE_STEP: SpaceStep = "2";

/**
 * The modifier class a container carries for a gap step. The base
 * class already stands at the default step, so the default names no
 * modifier; every other step names its `ui-gap-*` class, whose rule
 * sets the gap from the step's token.
 */
export function gapClassName(step: SpaceStep | undefined): string {
  const s = step ?? DEFAULT_SPACE_STEP;
  return s === DEFAULT_SPACE_STEP ? "" : `ui-gap-${s}`;
}
