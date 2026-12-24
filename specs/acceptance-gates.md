# Acceptance Gates & Cold-Agent Change Workflow

## 1. Single Runnable Verification Entrypoint

From the repo root:

```bash
npm ci
npm run verify
```

`npm run verify` runs the canonical gate (`node tools/gate/check.mjs --target .`; `scripts/gates/check.py` is the delegator to the same runner) and must exit `0` across every leg the registry stands up. The gate's organization and per-family forms stand in `docs/SCANNERS.md`; `tools/gate/registry.mjs` owns the current leg set.

Typecheck, the three builds, and the test runners are separate standard scripts, named in `package.json` and `AGENTS.md`:

| Script | Pass Criterion |
| --- | --- |
| `npm run typecheck` | `0` TypeScript errors |
| `npm run build` | `dist/tracker-app.html` generated, under the contract's offline size cap |
| `npm run build:hosted` | `dist-hosted/tracker-app.html` + `dist-hosted/index.html` generated |
| `npm run build:server` | `0` TypeScript errors; `server/dist/` emitted |
| `npm run test:workstate` | Exit `0`, all assertions PASS |
| `npm run test:db` | Exit `0`, all assertions PASS |
| `npm run test:roundtrip` | Exit `0`, the round-trip stands closed |

Standing counts (pack asset counts, scanner populations, gate leg counts) are owned by the pack manifests and the gate's own modules, never restated here.

## 2. Cold-Agent Change Workflow

Every change - whether made by a human or a cold autonomous agent with zero prior context - follows this 5-step loop:

1. **Spec Update**: Update `SPEC.md`, `specs/contract.json`, `specs/invariants.md`, or `ADAPTER-BOUNDARY.md` if any contract, target, port, or invariant changes.
2. **Implement**: Make minimal, modular changes inside the proper boundary (`src/core/` for domain logic, `src/core/ports/` for hooks, `src/views/`, `src/shell/`, or `src/ui/` for zero-SQL UI, `src/adapters/` for edge I/O, `server/` or `api/` for hosted API, `packs/` for assets).
3. **Verify**: Run `npm run verify`. Fix every failure before proceeding.
4. **Blind Critic**: Perform an independent read-only review checking spec compliance, offline isolation, accessibility/polarity, security, and visual hygiene. Fix all `P0` / `P1` issues.
5. **Checkpoint**: Cut an immutable `checkpoint-NNN` release only on qualifying major changes (schema/API/adapter contract changes, major feature modules, finalized asset milestones, or P0/P1 fixes) with SHA-256 manifest, reproducible tarball, and cold-start verification. Never overwrite prior checkpoints or frozen baselines.
