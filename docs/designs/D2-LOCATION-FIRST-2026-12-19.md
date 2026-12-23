# Direction D2 — Location-First: "Go to the Place"

Probe: `probes/d2-place.html` (labelled probe, both populations).

## Architecture

- **Organizing object:** the location (a node of the finite
  location tree).
- **Home act:** go to the place, on the drawing, and see what is
  true of it (Custodian, persona 2; Maintainer read-only).
- **Navigation model:** spatial — one drawing per site, the tree as
  its exact form; search moves the drawing.
- **Components:** plan of tree nodes (geometry carries register
  location IDs), switchable lenses (contents count, shortfall
  presence, last-verified), node contents panel (the backend
  roll-up), permanent no-location tray with the unlocated count as
  a headline.

## What it optimizes / sacrifices

Optimizes the physical questions — where is it, what is in this
container, what has never been placed — and the burn-down of the
unlocated population (680 of 1,727 EAF rows; 60 of 80 MT rows),
which stands in the tray as a countable queue instead of a blank.
Sacrifices cross-location item questions: one search away, never
the home. The blocked-event question (task a) is its weakest act.

## Persona coverage

- 2 Custodian: primary; the shortage list and container discipline
  are place-shaped in his work.
- 1 Maintainer: "where is it" read-only, as his persona states.
- 3 Supervisor: place-level shortfall lens serves his container
  verification; the event question strains.
- 7 Section Chief: the tray headline and lens counts are exception
  information in spatial form; partially served.
- 4, 5: not native. 6 QA: last-verified lens is his vocabulary
  (recorded / verified / not found there); served where sessions
  exist. 8: geometry derives from the tree the package serves;
  served.

## Speculative elements

None. The last-verified lens renders the honest sample state —
"not verified — no count session recorded" — because the backend
serves last-verified from closed count sessions and the samples
contain none. That is a served state, not a speculative element;
it is recorded here so the distinction is on the record.

## Synthetic plates

None. The plan geometry is schematic by design (an index, not a
floor-plan drawing exercise); every shape names a tree node.

## Web-only behaviors and degradation questions

- Node selection and lens recoloring are web interactions; the
  underlying acts (choose a node, choose a state lens) are not
  web-only in kind. Degradation question: print renders the plan
  as the count sheet per node (the print flavor's existing form);
  the workbook renders the roll-up as its location sheet. The
  tray survives every flavor as a list with its count.

## At scale

The drawing is per fleet or site, never one plan of everything;
lenses aggregate counts per zone before any zone opens; the tray
is a scoped queue with counts per fleet, worked fleet by fleet.
A direction instance that drew every node of a 100× population on
one canvas would fail the scale check; this architecture's rule
(per-site drawing, aggregate-first lenses) is the scale answer,
and the record states it as a rule of the direction, not a hope.
