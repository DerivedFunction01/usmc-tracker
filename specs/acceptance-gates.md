# Acceptance Gates & Cold-Agent Change Workflow

## 1. Single Runnable Verification Entrypoint

From the repo root:

```bash
npm ci
npm run verify
```

`npm run verify` executes `scripts/verify-dual-target.mjs` and must exit `0` across all checks:

| Gate | Command / Check | Pass Criterion |
| --- | --- | --- |
| `typecheck` | `tsc --noEmit` | `0` TypeScript errors |
| `lint` | `eslint src tools build.mjs eslint.config.mjs` (auto-uses `-f unix` on Node `< 20`) | `0` errors, `0` warnings |
| `build:offline` | `node build.mjs --target=offline-file` | `dist/tracker-app.html` generated, `< 10,485,760` bytes |
| `offline-tree-shake-scan` | Static scan of `dist/tracker-app.html` | `0` CDN URLs, `0` `serviceWorker`, `0` wildcard CORS, `0` held photo IDs, `0` `hosted-web` adapter strings |
| `build:hosted` | `node build.mjs --target=hosted-web` | `dist-hosted/tracker-app.html` + `dist-hosted/index.html` generated |
| `build:server` | `tsc -p server/tsconfig.json` | `0` TypeScript errors; `server/dist/` emitted |
| `node-api-smoke-12` | Ephemeral HTTP server smoke against `server/dist/server/src/index.js` | `12/12` checks PASS (health, auth/401, CORS no-wildcard, CRUD, canonical hash key-order invariance, BYOK 503 disabled, etc.) |
| `test:workstate` | `node tools/test-workstate.mjs` | Exit `0`, all assertions PASS |
| `svg-strict-xml-79` | Python `xml.etree.ElementTree.parse()` on all `.svg` in `packs/eaf/` | `79/79` valid XML, `0` PAR-12 `.obj` files, `62` `.obj` assets verified |

Optional external constraint scanner (when `scan_eaf_constraints.py` is available):

```bash
python3 scripts/scan_eaf_constraints.py --root . --output out/scan_report.json
```

Pass criterion: **`0` errors**.

## 2. Cold-Agent Change Workflow

Every change - whether made by a human or a cold autonomous agent with zero prior context - follows this 5-step loop:

1. **Spec Update**: Update `SPEC.md`, `specs/contract.json`, `specs/invariants.md`, or `ADAPTER-BOUNDARY.md` if any contract, target, port, or invariant changes.
2. **Implement**: Make minimal, modular changes inside the proper boundary (`src/core/` for domain logic, `src/core/ports/` for hooks, `src/views/`, `src/shell/`, or `src/ui/` for zero-SQL UI, `src/adapters/` for edge I/O, `server/` or `api/` for hosted API, `packs/` for assets).
3. **Verify**: Run `npm run verify` (and `scan_eaf_constraints.py` if available). Fix every failure before proceeding.
4. **Blind Critic**: Perform an independent read-only review checking spec compliance, offline isolation, accessibility/polarity, security, and visual hygiene. Fix all `P0` / `P1` issues.
5. **Checkpoint**: Cut an immutable `checkpoint-NNN` release only on qualifying major changes (schema/API/adapter contract changes, major feature modules, finalized asset milestones, or P0/P1 fixes) with SHA-256 manifest, reproducible tarball, and cold-start verification. Never overwrite prior checkpoints or frozen baselines.
