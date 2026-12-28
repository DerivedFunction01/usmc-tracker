# Release Promotion & Tarball Stamping (`DV-034` Cure)

The promotion sequence stands in `docs/loop-flow.md` (Checkpoint promotion), which governs the order; this document carries the rules, invariants, and machinery forms the sequence runs under.

Every finalized, immutable release tarball must contain a matching in-tree `RELEASE-MANIFEST.json` with:
- `status: "FINALIZED_IMMUTABLE"`
- `immutable: true`
- `staging_status: "finalized"`
- `candidate_revision: null`
- `critic_verdict`, `critic_report_id`, `critic_reference`
- Exact SHA-256 digests and byte sizes for built HTML and router artifacts

The machinery is `scripts/promote-release.mjs` (with `scripts/derive-manifest-evidence.mjs` as its evidence derive). Two class cures are built into it:

- **Manifest identity at candidate close (DV-050 class).** The artifact table is generated from the candidate's own build at candidate close, in the candidate's own tree, and promotion verifies that table - it never refreshes it. A candidate whose table does not match its own files is refused at promotion, naming the stale artifacts. The gate carries the same check as a leg (`tools/gate/scanners/data/candidate-manifest-identity.mjs`): the hash leg over the candidate tree, plus a provenance leg - a close-form manifest's `built_from_commit` must stand in the tree's ancestry.
- **Cure survival at promotion (DV-051/RP-252 class).** At close, the candidate records `descent_claims` (`{id, commit}` per cure it claims to carry). Promotion verifies every claimed cure's commit stands in the ancestry of `built_from_commit`, and that commit in the ancestry of the tree being promoted; a candidate cut from a pre-cure tree fails the promotion with the missing cures named. `--verify-descent` runs the same check standalone.

## Usage

Close a candidate in its own tree (generates the artifact table from its own build, stamps `built_from_commit`, records descent claims):

```bash
node scripts/promote-release.mjs \
  --repo . \
  --close-candidate \
  --candidate-revision cpXXX-r1 \
  --claims ./descent-claims.json
```

Dry-run check on a candidate worktree (leaves the manifest untouched):

```bash
node scripts/promote-release.mjs \
  --repo . \
  --release-id RELEASE-YYYYMMDD-RXX-checkpoint-XXX \
  --critic-ref "DEVILS-ADVOCATE-CRITIC-CPXXX.md (<drive_id>)" \
  --critic-verdict PASS_WITH_P2_NOTES \
  --critic-report-id <drive_id> \
  --screenshots-dir ./screenshots \
  --gate-report ./evidence/unified_gate_report.json \
  --check
```

Promote and repackage cleanly (omitting `node_modules`, `.git`, `__pycache__`, `.pyc`, and symlinks):

```bash
node scripts/promote-release.mjs \
  --repo . \
  --release-id RELEASE-YYYYMMDD-RXX-checkpoint-XXX \
  --critic-ref "DEVILS-ADVOCATE-CRITIC-CPXXX.md (<drive_id>)" \
  --critic-verdict PASS_WITH_P2_NOTES \
  --critic-report-id <drive_id> \
  --screenshots-dir ./screenshots \
  --gate-report ./evidence/unified_gate_report.json \
  --package-tarball ./out/checkpoint-XXX-repo-layout.tar.gz
```

Standalone immutability and tarball parity inspection (no promotion flags), the descent check, and the release-index entry derivation:

```bash
node scripts/promote-release.mjs --repo . --check --package-tarball ./out/checkpoint-XXX-repo-layout.tar.gz
node scripts/promote-release.mjs --repo . --verify-descent
node scripts/promote-release.mjs --repo . --emit-index-entry \
  --package-tarball ./out/checkpoint-XXX-repo-layout.tar.gz \
  --seq <next> --checkpoint-id RELEASE-YYYYMMDD-HHMM-<lineage>-NNN \
  --drive-folder-id <drive_id> --lineage adopted --disposition-note "<authored note>"
```

`--now <ISO timestamp>` pins the stamp clock; rehearsals against a published release use it to reproduce the published stamp byte for byte.

## Standing-face census at promotion (cadence leg)

A promotion does not close on its claim-set critic alone. The closing act carries a standing-face census over the promoted face as deployed, in both pack states and the no-pack state, at the contract widths and appearances, under the cadence the critic instance declares (docs/qa/harsh-ui-critic/instances/inventory-tracker.md, Standing census cadence and state). The promotion's record names the census state it closes under: the census's identifier and date, or the leg outstanding with its ground. A promotion closing over a stale or absent census without the leg named on its face is a defect of the promotion, recorded on register row RP-302's class.
