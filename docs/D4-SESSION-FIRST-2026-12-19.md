# Direction D4 — Session-First: "Work the Act"

Probe: `probes/d4-session.html` (labelled probe, both populations).

## Architecture

- **Organizing object:** the session (the count session and the
  receiving session — the lifecycle's act records).
- **Home act:** count this container; receive this arrival — line
  by line, in the order the work walks (Custodian, persona 2;
  Material Control, persona 4).
- **Navigation model:** the walk — a generated scope's lines in
  position order; session close is the posting moment.
- **Components:** session generator (scope by container / kit /
  shelf), line states in the audit vocabulary (Found / Not
  scanned / Unexpected while the session runs; Missing computed
  only at close), blind mode (expected quantities hidden where
  the count verifies), receiving lines proposed from the order
  (identity, quantity owed, home location) with human
  confirmation, outstanding remainder computed at close,
  close-out posting list (variances, receipts, verifications —
  what the close created, shown as records).

## What it optimizes / sacrifices

Optimizes the register's freshness and identity integrity at the
two moments they are actually decided: counting and receiving.
Shortfalls are born from count variances; items are born from
order lines with near-duplicate interception; a partial receipt
leaves a computed outstanding, never a corrected total.
Sacrifices the standing-state view: between sessions this
direction has less to show, and finding (tasks a, c) is not its
act — a count walk finds instances only inside its scope.

## Persona coverage

- 2 Custodian: primary for count; his shortage list is a session
  output here, which matches how the list is actually produced.
- 4 Material Control: primary for receiving; pipeline truth is
  created in his sessions.
- 1 Maintainer: counts before issue (his pre-task joint
  inventory); served in count mode.
- 3 Supervisor: his receipt verification at the container is the
  receiving session's closing step; served.
- 6 QA: session reports are the audit record; served.
- 5, 7: consume session outputs (variances, holds released);
  not native.

## Speculative elements

None. Every element traces to the lifecycle record set
(count_sessions, count_lines, count_adjustments, receipts) the
backend already carries; the samples' session tables stand
unpopulated by design, so the probe's lines are generated from
register rows (counted values are the register's physical-count
records for case 5301) and its postings are the derivation's
form, shown on close.

## Synthetic plates

None. A not-found line in a full build asks for a photo of the
empty place; the probe does not manufacture one.

## Web-only behaviors and degradation questions

- Line-state marking is the interaction; it is also the print
  flavor's native form — the count sheet IS this surface on
  paper, with the close transcribed. Degradation question is
  therefore inverted here: the web form must prove it is faster
  than the paper it replaces (persona 1's pressure), and the
  record names that as this direction's standing risk.

## At scale

Sessions are generated per scope (container, kit, shelf, fleet
section), never wall-to-wall by default; the session list rolls
up by scope and fleet with variance counts aggregated; a counter
opens one session's lines, not the population. Expected arrivals
roll up per fleet and day; outstanding remainders aggregate per
fleet before any line opens.
