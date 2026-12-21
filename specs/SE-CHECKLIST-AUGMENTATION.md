# SE Checklist Augmentation Spec (`checkpoint-011` Additive Patch)

**Status:** Proposed additive spec patch (does not modify locked `checkpoint-001..010`).  
**Baseline:** `eaf-tracker-static-app` `v3.3.0` (`checkpoint-010`).  
**Source:** `se-checklist-generator` v1.11.0 (Python 3.10+ stdlib only + headless LibreOffice for PDF).

## 1. Scope & Non-Negotiables

- **Single-Implementation Rule:** All SE checklist schema, registry merge, TPMTE 3-list derivation, validation codes, readiness roll-ups, print-map parity, `RECORD.md` formatting, and OOXML/HTML-print builders live in `src/core/seChecklist/` with **zero Node-only or DOM-only imports**.
- **Invariants Preserved:** All `specs/invariants.md` rules apply unchanged (`__BUILD_TARGET__` isolation, `< 10 MiB` `offline-file` bundle, `0` runtime `fetch(`, zero CDN, zero VBA, zero `navigator.serviceWorker`, zero held photos `230200|230217|230220`, zero `PAR-12` `.obj`, zero GPS/addresses, zero PII/EDIPIs, G1 zero-SQL layering via `src/core/ports/`).

## 2. Target Module Layout (`src/core/seChecklist/`)

- `index.ts`, `schema.ts`, `registry.ts`, `model.ts`, `validator.ts`, `rollup.ts`, `printMap.ts`, `docxTemplates.ts`, `docxExporter.ts`, `xlsxExporter.ts`, `htmlPrintRenderer.ts`, `recordForm.ts`.
- Zero new runtime npm packages: reuse `fflate` (`src/core/domain/xlsxWriter.ts` pattern), `src/core/utils/dates.ts`, and `src/core/waveA/qrSvg.ts`.

## 3. Client (`offline-file`) vs. Server (`hosted-web`) Boundary

- **Client-Side:** Offline execution, instant `validator.ts` diagnostics, single line-through corrections (paragraph 8.5.17.2), `GO`/`AT-RISK`/`NO-GO` pre-use checks, local drafts (`IndexedDB`/`sql.js`), QR placards, and `fflate` `.docx`/`.xlsx`/`.zip` + `@media print` PDF export.
- **Server-Side:** Authoritative NAMP Ch. 7 sign-off audit trail, CAS `version`+`base_hash` **`409 Conflict`**, cross-shop CAL/qualification/`stop_work` lockouts (`003_namp_tcp.sql`), 1-year retention enforcement, scheduled roll-ups, and sealed archive storage (Vercel Blob).

## 4. `checkpoint-010` Integration Hooks

- `src/core/ports/waveAPort.ts` — add `useSeChecklists()` hook.
- `src/core/domain/workPackageSchema.ts` & `src/core/domain/workPackageRollup.ts` — add `'se_checklist'` prerequisite kind (`WP_MAX_DAG_DEPTH = 6` unchanged).
- `src/themes/g-c4-unified/wp/WorkPackagesPanel.tsx` — show SE pre-use status badges.
- `src/themes/g-c4-unified/waveA/CustodyTurnoverView.tsx` — enforce qual/CAL/`NO-GO` checkout lockouts.
- `src/themes/g-c4-unified/waveA/AuditPacketView.tsx` — include Appendix A sign-off & 8-section `RECORD.md` summary.
- `src/themes/g-c4-unified/waveA/PrintStudioView.tsx` — duplex/simplex print parity & standalone Placard view.
- `src/ui/media/MediaViewer.tsx` — link step `ref:`/`src:`/`fig:` IDs via `002_media_manual_pages.sql` (`media_mappings`).
- `db/migrations/004_se_checklist.sql` (Phase 2, additive only): `se_checklists`, `se_checklist_runs`, `se_checklist_deficiencies`.
- `server/src/router.ts` (Phase 2): `GET /api/se-checklists`, `GET /api/se-checklists/:id`, `POST /api/se-checklists/validate`, `GET /api/se-checklists/runs`, `PUT /api/se-checklists/runs/:runId` (`409 Conflict`), `GET /api/se-checklists/:id/export/:fmt`.

## 5. Phased Rollout Gates

1. **Phase 1:** Pure-TS `src/core/seChecklist/` + parity verifier (`scripts/verify-se-checklists.mjs`) + offline runner/print view.
2. **Phase 2:** Additive `004_se_checklist.sql` + API endpoints + `WorkPackages` DAG prerequisite hook.
3. **Phase 3:** `MediaViewer`, `CustodyTurnoverView`, and `AuditPacketView` NAMP QA/audit packet integration.
