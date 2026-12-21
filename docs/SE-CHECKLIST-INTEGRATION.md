# SE Checklist Integration (`checkpoint-011` Planning)

This document points to the additive Support Equipment (SE) checklist integration specification for `eaf-tracker-static-app` (`checkpoint-010` baseline, `v3.3.0`).

- **Canonical Repo Spec Patch:** [`../specs/SE-CHECKLIST-AUGMENTATION.md`](../specs/SE-CHECKLIST-AUGMENTATION.md)
- **Full Engineering Spec (Drive):** `SE-CHECKLIST-JS-INTEGRATION-SPEC-2026-12-20.md` (saved in `Docs & Specs/` and `Reports & Audits/`)
- **Source Generator:** `se-checklist-generator` v1.11.0 (Python 3.10+ stdlib only + headless LibreOffice for PDF)

## Quick Summary

- Port logic once into pure TypeScript at `src/core/seChecklist/` (zero Node/DOM imports).
- Keep `offline-file` flightline execution, validation, local drafts, and `.docx`/`.xlsx`/print-CSS exports zero-network (`0` `fetch(`, `< 10 MiB`).
- Route authoritative sign-off audit trails, CAS `409 Conflict` sync, cross-shop CAL/`stop_work` lockouts, and 1-year retention through `hosted-web` (`db/migrations/004_se_checklist.sql` + `server/src/router.ts`).
