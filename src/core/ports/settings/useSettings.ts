/** Headless port for the scoped settings record (design section
 * 3.6): the consuming surfaces read the effective standing and
 * edit the operator and population records through this port
 * alone. The records stand in the browser's local store, the
 * operator record under one global key and the population record
 * under the loaded pack's scoped key, so a setting's standing
 * survives a cold opening and reads back as a served fact. */
import { useCallback, useMemo, useState } from "react";
import {
  applySettingsEdit,
  parseSettingsRecord,
  resolveEffectiveSettings,
  type EffectiveSettings,
  type SettingsRecord,
  type SettingsScope,
} from "../../domain/settings";
import type { ThemePolarity } from "../../domain/themeTypes";
import { normalizePackKey, packStorageKey } from "../facades/packScope";

export const OPERATOR_SETTINGS_KEY = "tracker-settings-operator-v1";

export interface SettingsPort {
  operatorRecord: SettingsRecord;
  populationRecord: SettingsRecord;
  effective: EffectiveSettings;
  populationKey: string | null;
  edit: (
    scope: SettingsScope,
    patch: Partial<Record<keyof SettingsRecord, string | null>>,
  ) => void;
}

function readRecord(scope: SettingsScope, populationKey: string | null): SettingsRecord {
  if (typeof window === "undefined") return {};
  const key = scope === "operator" ? OPERATOR_SETTINGS_KEY : populationKey;
  if (!key) return {};
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? parseSettingsRecord(scope, JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function writeRecord(scope: SettingsScope, populationKey: string | null, record: SettingsRecord): void {
  if (typeof window === "undefined") return;
  const key = scope === "operator" ? OPERATOR_SETTINGS_KEY : populationKey;
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(record));
  } catch {
    // ignore storage errors on restricted file:// origins
  }
}

export function settingsSeed(): { polarity: ThemePolarity; motionEnabled: boolean } {
  if (typeof window === "undefined") return { polarity: "light", motionEnabled: true };
  const sp = new URLSearchParams(window.location.search);
  const p = (sp.get("polarity") || sp.get("theme") || "").toLowerCase();
  const polarity: ThemePolarity =
    p === "dusk" || p === "dark" ? "dark" : p === "nvg" || p === "red" ? "nvg" : "light";
  const motionEnabled =
    sp.get("motion") === "off"
      ? false
      : !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return { polarity, motionEnabled };
}

export function useSettings(packKey: string | null | undefined): SettingsPort {
  const populationKey = useMemo(() => {
    const norm = normalizePackKey(packKey);
    return norm && norm !== "none" && norm !== "unloaded"
      ? packStorageKey(norm, "settings-population-v1")
      : null;
  }, [packKey]);
  const [operatorRecord, setOperatorRecord] = useState<SettingsRecord>(() =>
    readRecord("operator", null),
  );
  const [populationRecords, setPopulationRecords] = useState<Record<string, SettingsRecord>>({});
  const populationRecord = populationKey
    ? (populationRecords[populationKey] ?? readRecord("population", populationKey))
    : {};
  const seed = useMemo(settingsSeed, []);
  const effective = useMemo(
    () => resolveEffectiveSettings(operatorRecord, populationRecord, seed),
    [operatorRecord, populationRecord, seed],
  );
  const edit = useCallback(
    (scope: SettingsScope, patch: Partial<Record<keyof SettingsRecord, string | null>>) => {
      if (scope === "operator") {
        setOperatorRecord((standing) => {
          const next = applySettingsEdit(scope, standing, patch);
          writeRecord("operator", null, next);
          return next;
        });
        return;
      }
      if (!populationKey) return;
      setPopulationRecords((standing) => {
        const current = standing[populationKey] ?? readRecord("population", populationKey);
        const next = applySettingsEdit(scope, current, patch);
        writeRecord("population", populationKey, next);
        return { ...standing, [populationKey]: next };
      });
    },
    [populationKey],
  );
  return { operatorRecord, populationRecord, effective, populationKey, edit };
}
