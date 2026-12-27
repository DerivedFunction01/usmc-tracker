/* Scoped settings record (flow and navigation design, section
 * 3.6): a settings record in scopes (operator, population),
 * editable as a record, so a setting's standing is a served fact
 * and not a control's residue. The operator scope carries the
 * operator stamp and the defaults; the population scope carries
 * overrides for the loaded population alone and never the
 * operator stamp. The effective standing resolves population
 * over operator over the session seed. Pure domain form: every
 * derivation the surfaces consume stands here, served ready. */
import type { ThemePolarity } from "./themeTypes";

export type SettingsScope = "operator" | "population";
export type SettingsMotion = "on" | "off";

export interface SettingsRecord {
  polarity?: ThemePolarity;
  motion?: SettingsMotion;
  operatorName?: string;
}

export interface EffectiveSettings {
  polarity: ThemePolarity;
  motionEnabled: boolean;
  operatorName: string;
  polarityScope: SettingsScope | "seed";
  motionScope: SettingsScope | "seed";
  operatorNameScope: SettingsScope | "seed";
}

const POLARITIES: readonly ThemePolarity[] = ["light", "dark", "nvg"];

export function isThemePolarity(value: unknown): value is ThemePolarity {
  return typeof value === "string" && (POLARITIES as readonly string[]).includes(value);
}

/** Parse an untrusted value into a settings record for a scope:
 * unknown keys and invalid values drop, and a population record
 * never carries the operator stamp. */
export function parseSettingsRecord(scope: SettingsScope, raw: unknown): SettingsRecord {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const src = raw as Record<string, unknown>;
  const out: SettingsRecord = {};
  if (isThemePolarity(src.polarity)) out.polarity = src.polarity;
  if (src.motion === "on" || src.motion === "off") out.motion = src.motion;
  if (scope === "operator" && typeof src.operatorName === "string") {
    const name = src.operatorName.trim();
    if (name) out.operatorName = name;
  }
  return out;
}

/** Apply an edit to a scope record as a record edit: an edit
 * naming no field is refused, a population edit naming the
 * operator stamp is refused, and a null value clears its field
 * so the next scope down stands again. */
export function applySettingsEdit(
  scope: SettingsScope,
  standing: SettingsRecord,
  patch: Partial<Record<keyof SettingsRecord, string | null>>,
): SettingsRecord {
  const keys = Object.keys(patch);
  if (keys.length === 0) throw new Error("a settings edit names at least one field");
  if (scope === "population" && "operatorName" in patch) {
    throw new Error("the population scope does not carry the operator stamp");
  }
  const next: SettingsRecord = { ...standing };
  if ("polarity" in patch) {
    if (patch.polarity === null) delete next.polarity;
    else if (isThemePolarity(patch.polarity)) next.polarity = patch.polarity;
    else throw new Error("a settings edit names a valid polarity");
  }
  if ("motion" in patch) {
    if (patch.motion === null) delete next.motion;
    else if (patch.motion === "on" || patch.motion === "off") next.motion = patch.motion;
    else throw new Error("a settings edit names a valid motion setting");
  }
  if ("operatorName" in patch) {
    const name = patch.operatorName?.trim() ?? "";
    if (name) next.operatorName = name;
    else delete next.operatorName;
  }
  return next;
}

/** The effective standing: population over operator over the
 * session seed (the deep link and OS derivation the shell seeds
 * before any record stands). */
export function resolveEffectiveSettings(
  operatorRecord: SettingsRecord,
  populationRecord: SettingsRecord,
  seed: { polarity: ThemePolarity; motionEnabled: boolean },
): EffectiveSettings {
  const polarity = populationRecord.polarity ?? operatorRecord.polarity ?? seed.polarity;
  const motion = populationRecord.motion ?? operatorRecord.motion;
  return {
    polarity,
    motionEnabled: motion ? motion === "on" : seed.motionEnabled,
    operatorName: operatorRecord.operatorName ?? "",
    polarityScope: populationRecord.polarity ? "population" : operatorRecord.polarity ? "operator" : "seed",
    motionScope: populationRecord.motion ? "population" : operatorRecord.motion ? "operator" : "seed",
    operatorNameScope: operatorRecord.operatorName ? "operator" : "seed",
  };
}
