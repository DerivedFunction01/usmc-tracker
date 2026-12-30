# UI Rebuild Plan

The current frontend is discarded and rebuilt. The backend, the data packs, and the unified UI kit survive. Many register rows stand to be superseded by the discard.

## 1. Promotion (in flight)

Dev becomes main. Origin/main is merged into dev under the coordinator ruling on the `src/core/store.ts` conflict: RP-367 governs, the standing database is the loaded pack's own records only, and the mounts composition (`composeMounts`) does not return. RP-407 part 2's composition mechanism is superseded; its performance concern re-prices against the no-composition form. The latest main tip is folded into the merge, and main fast-forwards to the merged dev tip.

## 2. Strip and frame (in flight)

The UI implementation is removed on dev: `src/views/**` and the shell's mounting wiring. The unified UI kit (`src/ui/**`) stays untouched and is not reimplemented; the rebuild extends it. The blank-slate frame stands in the locked VS Code layout (SPEC.md) with every region empty.

## 3. Fundamentals (in flight)

- The qty stepper kit and the auto-gap layout kit are built as additions to the unified UI kit.
- The explanatory-prose cut lands on the surviving layers: SVG renderings and backend-served content.
- The register supersession enumeration covers the discarded frontend's rows, the mobile class, and the RP-407 partial supersession. The carriage follows the enumeration.

## 4. Rebuild

Features are added one at a time, in the owner's reorder, each against the spec he locks for it. Features land as displays under the hybrid model in SPEC.md. Behavior verification in Playwright runs is deferred until the tablet/desktop view is good enough; the mobile critic does not run. Unit tests and the code gate are not deferred.
