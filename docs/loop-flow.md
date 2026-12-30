# Loop flow

Two standing flows stand in this repo: the programme loop and checkpoint promotion. Their governing surfaces are named in each section; each diagram is the only statement of its sequence.

## The programme loop

Governing surfaces: `skills/review/autonomous_improvement_loop/SKILL.md` (the loop's operating form); the loop's design record, which stands on the dev line at `docs/qa/loop-design/DESIGN-RECORD.md`; the census declaration at `docs/instances/harsh_ui_critic.json`; the roles place `docs/roles.md`; the register on the records branch (`gap-register-2026-12-20`).

```mermaid
flowchart TD
    A[Commission: owner direction, register row, or census finding] --> B[Armed as a workbench todo, doing at the 15-minute cadence]
    B --> C[Coordinator briefs lanes under the lane-brief form]
    C --> D[Lanes work in their own worktrees, light checks inside the iteration]
    D --> E[Union point: the delta set stands on one tree]
    E --> F[One canonical gate over the united tree]
    F --> G{Critic grading: claim-set verdict}
    G -- defects --> H[Findings fold back as register rows and follow-on commissions]
    H --> A
    G -- clean --> I[Register carriage; landing to main]
    I --> J{Promotion point}
    J -- no --> A
    J -- yes --> K[Checkpoint promotion]
    K --> L[Standing-face census over the promoted face as deployed]
    L --> H
```

## Checkpoint promotion

Governing surface: `docs/RELEASE-PROMOTION.md` carries the rules, invariants, and machinery forms; this diagram governs the order.

```mermaid
flowchart TD
    A[Candidate cut from the gated union tree] --> B[Builds run: offline-file and hosted-web]
    B --> C[Candidate close: manifest table generated from the candidate's own build, descent claims recorded]
    C --> D[Canonical gate over the candidate tree]
    D --> E[Claim-set critic grading]
    E --> F[Challenger falsification at the promotion verdict]
    F --> G{Promotion verifies: manifest identity and cure descent}
    G -- mismatch --> H[Refused at promotion, stale artifacts or missing cures named]
    H --> A
    G -- verified --> I[Package and stamp FINALIZED_IMMUTABLE]
    I --> J[Drive publication and release index entry]
    J --> K[Deploy the promoted face]
    K --> L[Promotion record names the census state it closes under]
```
