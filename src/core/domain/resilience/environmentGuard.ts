/**
 * Environment resilience for government-PC field use, three legs
 * over one assessment:
 * - EAFG-B01: browser storage wipe and quota eviction. When the
 *   standing data's share of quota passes the reminder threshold,
 *   the assessment names an export reminder before any wipe or
 *   eviction can lose work silently.
 * - EAFG-B12: clock skew and timezone drift across offline
 *   devices. A device timestamp is graded against the reference
 *   clock; skew past the tolerance is named with its correction.
 * - EAFG-B13: browser policy lockdown. When a capability the app
 *   needs (storage, file download, clipboard) is denied by
 *   policy, the assessment names the degraded form the face
 *   takes instead of failing at first use.
 */
export const EXPORT_REMINDER_THRESHOLD = 0.8;
export const CLOCK_SKEW_TOLERANCE_MINUTES = 5;

export interface StorageAssessment {
  readonly usageRatio: number;
  readonly exportReminderDue: boolean;
  readonly state: "ample" | "remind" | "critical";
}

export function assessStorage(usageBytes: number, quotaBytes: number): StorageAssessment {
  if (quotaBytes <= 0) {
    return { usageRatio: 1, exportReminderDue: true, state: "critical" };
  }
  const usageRatio = usageBytes / quotaBytes;
  return {
    usageRatio,
    exportReminderDue: usageRatio >= EXPORT_REMINDER_THRESHOLD,
    state: usageRatio >= 0.95 ? "critical" : usageRatio >= EXPORT_REMINDER_THRESHOLD ? "remind" : "ample",
  };
}

export interface ClockAssessment {
  readonly skewMinutes: number;
  readonly withinTolerance: boolean;
  readonly correctedIso: string;
}

export function assessClock(deviceIso: string, referenceIso: string): ClockAssessment {
  const deviceMs = Date.parse(deviceIso);
  const referenceMs = Date.parse(referenceIso);
  if (Number.isNaN(deviceMs) || Number.isNaN(referenceMs)) {
    throw new Error("Clock assessment failed: both timestamps must parse.");
  }
  const skewMinutes = Math.round((deviceMs - referenceMs) / 60_000);
  return {
    skewMinutes,
    withinTolerance: Math.abs(skewMinutes) <= CLOCK_SKEW_TOLERANCE_MINUTES,
    correctedIso: new Date(deviceMs - skewMinutes * 60_000).toISOString(),
  };
}

export interface CapabilityProbe {
  readonly storage: boolean;
  readonly download: boolean;
  readonly clipboard: boolean;
}

export interface LockdownAssessment {
  readonly degraded: boolean;
  readonly denied: readonly string[];
  readonly form: "full" | "degraded";
}

export function assessLockdown(probe: CapabilityProbe): LockdownAssessment {
  const denied = (Object.entries(probe) as [string, boolean][])
    .filter(([, ok]) => !ok)
    .map(([name]) => name);
  return { degraded: denied.length > 0, denied, form: denied.length > 0 ? "degraded" : "full" };
}
