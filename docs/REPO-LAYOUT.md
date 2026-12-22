# EAF / M31 Clean Repository Layout (`checkpoint-023`, G-C4 v3.15.0)

## Tracked in Git (IN)
- `src/`: pure TypeScript/React/CSS/JSON core source + `src/adapters/` build-time edge stubs
- `scripts/`: standalone `.py` automation, constraint scanner (`scan_eaf_constraints.py`), loop scheduler (`eaf_loop_schedule.py`)
- `packs/eaf/`: finalized plain-text spatial assets (`.obj`, `.svg`, `.json`) + `manifest.json` (`mos_id: "EAF-7011"`)
- `packs/motor-t/`: isolated Motor T MOS-agnostic proof pack + `manifest.json` (`mos_id: "MOTOR-T"`)
- `docs/`: `ADAPTER-BOUNDARY.md`, `REPO-LAYOUT.md`
- `register.lock.json`: pinned pointer to compressed register snapshot on replaceable single-commit orphan branch
- `RELEASE-MANIFEST.json`: immutable checkpoint manifest & SHA-256 index

## Excluded from Git (OUT)
- Compiled HTML (`dist/`, `*.html`, `*.raw.html`)
- Release `.zip` archives (`*.zip`) and tarballs (`*.tar.gz`)
- QA screenshots (`evidence/`, `*.png`) and raw field photos (`*.jpg`, `*.jpeg`)
- Binary workbooks/databases (`*.xlsx`, `*.xls`, `*.db`, `*.sqlite`)
- Build/runtime caches (`node_modules/`, `__pycache__/`, `.eslintcache`)
- Forbidden assets: `PAR-12` `.obj` files (`0` allowed) and excluded photos `#18`, `#33`, `#36`

## Plan Status Reconciliation (Plans Index)
- **`IP-8` status:** **Superseded** by `OVERHAUL-PLAN-2026-12-22.md` (not an active standalone plan). Directory layout references in this file remain descriptive for `checkpoint-023` (`G-C4 v3.15.0`).
