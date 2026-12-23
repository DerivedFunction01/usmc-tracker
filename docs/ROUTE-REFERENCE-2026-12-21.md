# Route Reference — Checkpoint-013's Loaded Face

The durable route reference for the representation
alternatives act, 2026-12-21. Every route of the
checkpoint-013 build (G-C4 v3.5.0), the states reachable on
it, the interactions the census exercised, and the evidence
standing behind each state. The census rows in
representation-alternatives.md cite routes by the names
here; later automated legs build from this reference.

Routes are hash routes from src/core/routing.ts: fourteen
routes, each `#/<route>` with an optional parameter.
Evidence classes, named per state: **capture** — the
owner's four phone captures of the deployed face,
2026-12-21 07:00 to 07:04 EST (loaded state, phone width);
**drive** — the loaded-state drive of the deployed face
recorded at §8 of the representation verdicts (loaded
state, desktop width); **source** — the graded tree's
rendered states traversed in source form. A state standing
on source evidence alone is named as such; no state is
recorded as rendered evidence that the captures and the
drive did not reach.

## Shell (all routes)

States: navigation rail (desktop, grouped list-rail) /
compact bar + drawer (phone); Packs panel closed / open;
polarity (Settings surface). Interactions: route change,
drawer open/close, Packs panel open, pack load, Settings
open. Evidence: capture (Packs panel open, phone rail
sliver — the captures' navigation state), drive (rail,
identity line, loaded population), source (drawer states,
Settings surface, empty state before any pack loads: the
face boots at no-pack-loaded, DV-023).

## #/home — Home

States: no-pack (storage line, empty hero); loaded
(population hero, FOD ring, readiness rings, shortfall
strip, location chart, severity bars, activity feed,
checklist card, footer). Interactions: ring and chart
render, feed scroll, checklist render. Evidence: drive
(loaded desktop face in full), source (no-pack state,
phone-width states).

## #/register — Register (optional param: item)

States: list (grouped by family, filters, sort); item
detail (identity card, condition record, custody and
location cards, photo card); empty filter result.
Interactions: filter, sort, row select, detail open/close.
Evidence: capture (detail card: basis line, IN_STOCK state
vocabulary, truncated settled-by line), drive (list and
detail), source (empty states, phone states).

## #/place — Place (optional param: node)

States: tree (463 nodes, collapsed/expanded), node detail,
unlocated strip. Interactions: expand/collapse, node
select. Evidence: capture (tree as raw bullet lists),
drive (tree and detail), source (deep-expansion states).

## #/plates — Plates

States: plate grid, plate detail, completion states.
Interactions: plate select. Evidence: source; the drive
did not reach this route's detail states.

## #/sessions — Sessions (count sessions)

States: session list; active session (blind and book
modes, count entry, variance); committed session.
Interactions: session start, cell entry, commit. Evidence:
source; the loaded-state drive did not exercise a live
count session.

## #/identify — Identify

States: query entry, candidate list, match states.
Interactions: query, candidate select. Evidence: source.

## #/triage — Triage

States: not-loaded; loaded (status strip, windowed queue,
context rail, sibling bays, action grid, note field);
filter views (all / unassigned / triaged); item selected.
Interactions: keyboard model (j/k move, b assign, u
unverified, d damaged, x duplicate, s skip, z undo), bay
assign, filter switch. Evidence: source; the captures and
the drive did not reach this route.

## #/audit — Audit Packet

States: loaded packet (§1 pack integrity, §2 shortfall
classes, §3 KSD gaps, §4 damaged log, paginated);
print emulation. Interactions: pagination, print.
Evidence: source, including the print face.

## #/custody — Custody

States: not-loaded; loaners tab (unreturned / all events,
quick check-out form, CAL-overdue lockout); turnover tab
(snapshot form, previous turnover, current state, live
diff, print hand-receipt). Interactions: checkout, return,
flag, snapshot capture, tab switch. Evidence: source.

## #/print-studio — Print Studio

States: not-loaded; shadow-board layout (location picker,
print header, board table, footnote); QR label grid.
Interactions: layout switch, location select, print.
Evidence: source, including print emulation.

## #/media — Media

States: media grid, item states. Interactions: select.
Evidence: source.

## #/io — I/O Workspace

States: tabs (Import CSV, Export, Paste, Grid, Print,
Audit); export profile states; grid (blind/book modes,
paste notice); smart paste staging (clean, flagged,
ambiguous with candidate picker); printable count sheet
(screen and print faces); audit log (empty, populated).
Interactions: tab switch, profile select, paste, grid
entry, commit, print. Evidence: source, including print
emulation.

## #/mmp — MMP

States: kanban (columns, cards, quick-add form, sign-off
dialog, empty columns); calendar (month cells, agenda,
layer filters, export/import bar, import error state).
Interactions: card move (keyboard and select), quick-add,
sign-off, layer toggle, export, import. Evidence: source.

## #/wp — Work Packages

States: panel (toolbar, status/error bars); compose form;
save-selection form; intake form; package rows (collapsed,
expanded drawer with contention, requirements, archetype
strip, actions). Interactions: compose, save, intake,
expand, pull. Evidence: source.

## Coverage statement

Rendered evidence (capture or drive) stands behind the
shell, Home, Register, and Place states named above. All
other states stand on source evidence: the graded tree's
own rendered states, traversed whole. No route and no
interaction state was left untraversed in source; the
Playwright legs named on the census rows are the form in
which an automated traversal re-checks each state, and
this reference is the map those legs run against.
