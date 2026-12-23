# GitHub Publication — usmc-tracker

Findings first: the GitHub repo `DerivedFunction01/usmc-tracker` now carries Gemini's build as its base, exactly as Gemini put it out. `main` is a single first commit holding checkpoint-002's IN MAIN set (271 files, verified file-for-file against the checkpoint index from a fresh remote clone); the prescribed orphan branch `register-snapshots/eaf-7011` stands with its single register.lock.json commit. This side's local repo was not touched by the publication and stands as the pre-rebase base.

## What was published

- **Source checkpoint:** checkpoint-002, folder `EAF-RELEASE-20261220-R2-checkpoint-002` (Drive `1uVcUmNYPHUJF82rNYB4sNi52D_0u2n7p`), base release G-C4 v2.5.1, created 2026-12-20T16:09:55Z.
- **Manifest:** `RELEASE-MANIFEST.json`, SHA-256 `6d727616b8018d0bceb3b5a1a3fcc3ad359e481084f38dee71a8217cd50be2aa`. Layout tarball `eaf-checkpoint-002-repo-layout.tar.gz`, 631,138 bytes, SHA-256 `efb0348d4d29f673a019ed98112c09310bd0792a4c2b4c7508cd3926178f71ab` (downloaded copy matched the Drive MD5 and the manifest hash before any use; no execution-risk flag was raised on this artifact).
- **Privacy gate, as the checkpoint's own records state it:** the manifest's reconciliation policy records `raw_excluded_photo_ids_count = 0`; its offline tree-shake gate records 0 occurrences of the excluded photo IDs 230200 / 230217 / 230220; the cited scan report stands PASS 16/16 with 0 errors. The manifest schema carries no separate PII counter field (checkpoint-001's schema did not either; its violation stood in its photo-ID hits list). Independent check on this side: the 271-file publish set contains no occurrence of the three excluded IDs in raw or filename form and no photo files at all; the one photo filename present is `IMG_20261219_230219.heic` (photo #35, not an excluded photo), standing as a provenance note in a read-only status overlay in `src/core/data/spatial-models-v2.1.json`.
- **Layout verification:** all 286 tarball entries verified against `CHECKPOINT-002-INDEX.json` (size + SHA-256 each), 0 missing, 0 mismatched, 0 extra.

## The publication set

Checkpoint-002's own IN MAIN contract (the reconciliation table governing checkpoint-002 onward) was applied, not checkpoint-001's set: `src/**`, root build/config files (build.mjs, package.json, package-lock.json, tsconfig.json, eslint.config.mjs), `tools/*.mjs` and `tools/*.py`, `scripts/*.py`, `docs/*.md`, `packs/eaf/manifest.json`, `packs/eaf/assets/**`, `register.lock.json`, `.gitignore` — 271 files.

Not published, each outside that contract: the root copies of `ADAPTER-BOUNDARY.md` and `RELEASE-MANIFEST.json` (release records; the boundary doc's `docs/` copy is published), `api/index.ts` and `server/**` (hosted/server targets), `behavioral_manifest.md`, `checks.json`, `vercel.json`, `fixtures/synthetic/**` (synthetic fixtures, separated by policy), and `tools/file-origin-probe.html` (outside the contract's `tools/*.mjs|*.py` globs; the published `.gitignore` carries an exception line for it, recorded here as the one judgment call in the set). Checkpoint-002's layout contains no `packs/motor_t/` tree at all (the motor_t proof file moved to `fixtures/synthetic/` under the reconciliation), so checkpoint-001's `packs/motor_t/` line has no counterpart in this checkpoint.

## Remote state (verified from the remote side)

- `main` at `2bc3961f6b16621c59ecd6dc068acd160ff4a9c1` — first commit, "Base: Gemini checkpoint-002 (EAF-RELEASE-20261220-R2-checkpoint-002, G-C4 v2.5.1)", naming the manifest and tarball hashes.
- `register-snapshots/eaf-7011` as published at `f3140d6aded38fb815ee7931276f3ab0155b4464` — one orphan commit carrying `register.lock.json` only; the file's SHA-256 (`84d8e768eb08710622f07a6ca3fe4a449b34b556876c43855e97caf03d219fd9`) matches the value the manifest records for it. The lock's status stood as Gemini left it (`pinned_to_drive_baseline_pending_first_orphan_commit` in its text); its three register CSVs remained Drive references, not branch content. **Superseded by the register-snapshot refresh** (rebase record Act 6): the branch now stands at `a0c5f2a9709d4ccd29dd857f25bfbf5cac3e1bbf` carrying the refreshed lock (SHA-256 `d547067af339e0d4b8209dd38d0f472febbd76b53f5040b967c4c0daf6ef0a8f`, no `sha256: null`, status advanced) and the EAF register snapshot, and `register-snapshots/motor-t-3521-3531` stands at `33583869a5733e035f3b98a33ba6d83a211d94b4` with the same lock and the MT snapshot; `main` is unchanged.
- Fresh-clone verification: 271/271 published files present in a clean clone of the remote, each size- and SHA-256-identical to the checkpoint index; no extra files.

## Standing note

This side's local repo (`~/workspace/eaf-inventory-tracker`, main `3c74845` and its fold branches through `r12-fold`) is untouched by this act. It stands as this side's pre-rebase base; the rebase of this side's work onto the published Gemini base is a separate, later act under its own plan. The Gemini release channel (Drive bundles of this side's repo) is unaffected by this publication.
