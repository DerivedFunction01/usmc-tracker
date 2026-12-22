# Release Promotion & Tarball Stamping (`DV-034` Cure)

Every finalized, immutable release tarball must contain a matching in-tree `RELEASE-MANIFEST.json` with:
- `status: "FINALIZED_IMMUTABLE"`
- `immutable: true`
- `staging_status: "finalized"`
- `candidate_revision: null`
- `critic_verdict`, `critic_report_id`, `critic_reference`
- Exact SHA-256 digests and byte sizes for built HTML and router artifacts

## Usage

Dry-run check on a candidate worktree (leaves manifest untouched as `CANDIDATE_READY_FOR_EVAL`):

```bash
python3 scripts/promote_release.py \
  --repo . \
  --release-id EAF-RELEASE-YYYYMMDD-RXX-checkpoint-XXX \
  --critic-ref "DEVILS-ADVOCATE-CRITIC-CPXXX.md (<drive_id>)" \
  --critic-verdict PASS_WITH_P2_NOTES \
  --critic-report-id <drive_id> \
  --screenshots-dir ./screenshots \
  --gate-report ./evidence/unified_gate_report.json \
  --check
```

Promote and repackage cleanly (omitting `node_modules`, `.git`, `__pycache__`, `.pyc`, and symlinks):

```bash
python3 scripts/promote_release.py \
  --repo . \
  --release-id EAF-RELEASE-YYYYMMDD-RXX-checkpoint-XXX \
  --critic-ref "DEVILS-ADVOCATE-CRITIC-CPXXX.md (<drive_id>)" \
  --critic-verdict PASS_WITH_P2_NOTES \
  --critic-report-id <drive_id> \
  --screenshots-dir ./screenshots \
  --gate-report ./evidence/unified_gate_report.json \
  --package-tarball ./out/eaf-checkpoint-XXX-repo-layout.tar.gz
```
