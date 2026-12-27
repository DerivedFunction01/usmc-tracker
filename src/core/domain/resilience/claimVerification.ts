/**
 * EAFG-B14, EAFG-B11, EAFG-014: the verification gate over
 * machine- and loop-produced claims. A claim (a row state, a
 * cure, a count) stands only with named evidence a reader can
 * open: a commit, a file, a run id, or a rendered reading. A
 * claim with no evidence, or evidence that does not resolve, is
 * quarantined as unverified and never promoted. The regression
 * check registry below is the named set the constraint scanner
 * promotes from: every resilience row carries a check id, and
 * the registry refuses a row with no check (EAFG-014's missing
 * gates and EAFG-B11's promotion set are this registry's legs).
 */
export interface Claim {
  readonly claimId: string;
  readonly statement: string;
  readonly evidence: readonly string[];
}

export interface ClaimVerdict {
  readonly claimId: string;
  readonly verdict: "verified-form" | "quarantined";
  readonly reasons: readonly string[];
}

const EVIDENCE_FORM = /^(commit:[0-9a-f]{7,40}|file:\S+|run:\S+|reading:\S+)$/;

export function verifyClaims(claims: readonly Claim[]): readonly ClaimVerdict[] {
  return claims.map((claim) => {
    const reasons: string[] = [];
    if (!claim.statement.trim()) reasons.push("claim carries no statement");
    if (claim.evidence.length === 0) reasons.push("claim carries no evidence");
    for (const evidence of claim.evidence) {
      if (!EVIDENCE_FORM.test(evidence)) {
        reasons.push(`evidence does not resolve to a readable form: ${evidence}`);
      }
    }
    return {
      claimId: claim.claimId,
      verdict: reasons.length === 0 ? "verified-form" : "quarantined",
      reasons,
    };
  });
}

export const RESILIENCE_REGRESSION_CHECKS: Readonly<Record<string, string>> = {
  "EAFG-003": "resilience.reference-pack-determinism",
  "EAFG-004": "resilience.chrome-direction-standing",
  "EAFG-007": "resilience.intake-holding-queue",
  "EAFG-008": "resilience.io-roundtrip-canonical-scan",
  "EAFG-009": "resilience.ai-policy-zero-default",
  "EAFG-013": "resilience.superseded-build-disposition",
  "EAFG-014": "resilience.regression-registry-complete",
  "EAFG-B01": "resilience.storage-export-reminder",
  "EAFG-B02": "resilience.archive-import-rollback",
  "EAFG-B03": "resilience.offline-merge-conflicts",
  "EAFG-B04": "resilience.label-drift-reconciliation",
  "EAFG-B05": "resilience.turnover-packet-completeness",
  "EAFG-B06": "resilience.workbook-health-repairs",
  "EAFG-B07": "resilience.field-conditions-profile",
  "EAFG-B09": "resilience.data-hygiene-scan",
  "EAFG-B10": "resilience.packout-manifest-completeness",
  "EAFG-B11": "resilience.regression-registry-complete",
  "EAFG-B12": "resilience.clock-skew-tolerance",
  "EAFG-B13": "resilience.lockdown-degraded-form",
  "EAFG-B14": "resilience.claim-evidence-gate",
};

export function regressionRegistryGaps(rowIds: readonly string[]): readonly string[] {
  return rowIds.filter((id) => !(id in RESILIENCE_REGRESSION_CHECKS));
}
