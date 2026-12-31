# UI Rebuild Plan

The current frontend is discarded and rebuilt. The backend, the data packs, and the unified UI kit survive. Many register rows stand to be superseded by the discard.

## 1. Promotion (landed)

Dev was promoted to main; the promoted line stands on origin/main. Origin/main was merged into dev under the coordinator ruling on the `src/core/store.ts` conflict: RP-367 governs, the standing database is the loaded pack's own records only, and the mounts composition (`composeMounts`) does not return. RP-407 part 2's composition mechanism is superseded; its performance concern re-prices against the no-composition form. The latest main tip was folded into the merge, and main fast-forwarded to the merged dev tip.

## 2. Strip and frame (landed)

The UI implementation was removed on dev: `src/views/**` and the shell's mounting wiring. The unified UI kit (`src/ui/**`) stays untouched and is not reimplemented; the rebuild extends it. The blank-slate frame stands in the locked VS Code layout (SPEC.md) with every region empty.

## 3. Fundamentals (landed)

- The qty stepper kit and the auto-gap layout kit are built as additions to the unified UI kit.
- The explanatory-prose cut lands on the surviving layers: SVG renderings and backend-served content.
- The register supersession enumeration covers the discarded frontend's rows, the mobile class, and the RP-407 partial supersession. The carriage follows the enumeration.

## 4. Rebuild

Features are added one at a time, in the owner's reorder, each against the spec he locks for it. Features land as displays under the hybrid model in SPEC.md. Behavior verification in Playwright runs is deferred until the tablet/desktop view is good enough; the mobile critic does not run. Unit tests and the code gate are not deferred.
