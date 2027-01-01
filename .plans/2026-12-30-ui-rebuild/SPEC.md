# UI Rebuild Spec (index)

This file is the index of the rebuild's spec doc. It carries no
track content of its own; it maps the track files under `spec/`,
states the rules for reading and amending them, and records where
everything came from. The build sequence stands in
`MASTER-PLAN.md`, not here.

## Source and conversion

Mode: conversion. The pre-conversion plan set (nine documents on
this branch at tip 6e5b25b6) stands converted under the
owner's ruling (tracker side chat, by option tap): a spec doc in
this index-and-tracks form, one master plan, and an archive. The
conversion map and its derivation stand in `archive/CONVERSION.md`;
the conversion's own record, including its verification verdict,
stands in `MASTER-PLAN.md` (Conversion record). The archived
documents stand unchanged in `archive/` as evidence; they are
cited, never edited. Where an archived text and this spec
disagree, this spec governs: it is the challenged and cured
restatement, and the master plan's conversion record names each
place the challenged record overrode the map. Where surfaces
differ, the spec text governs behavior, the canonical mockup
governs the composed look, and a competition winner governs its
own surface; the archive is evidence only.

The owner's rulings carried into this spec, each stated once in
its track: the hybrid layout lock; the pack model adoption (form
B, the interim engine, the per-publication documents split
carried, 57 to 90 h); the composition model in its bounded form
(the winning mockup as the default view and the reproduced form;
composition as a bounded leg, priced separately in the master
plan); the sheet model (one record with its kind set, three
membership forms, four claim strengths; its display as the tile
family, `COMPETITIONS.md` section 22; and the named-sheet
export standing as a second export scope beside the whole
pack); and the standing face rules (text defaults to cut, no
explanatory prose, one state vocabulary, no AI assist).

## Scope

The current frontend is discarded and rebuilt. The backend, the
data packs, and the unified UI kit survive. Features are added
one at a time, in the owner's reorder, each against the spec he
locks for it (the retired plan's section 4 rule, restated here
and in the master plan's head). The target is desktop or tablet
only; there is no mobile or below-desktop form. Behavior
verification in Playwright runs is deferred until the
tablet/desktop view is good enough; the mobile critic does not
run. Unit tests and the code gate are not deferred.

## Layout and reading order

Read in this order:

1. This index.
2. `spec/frontend.md`: the frontend track. Shell layout, content
   model, the default view, the bounded composition form, the
   tile contract and link law, the sheet displays and the filter
   facet set, saved views, charts, the focus viewer, the
   displays' priced forms, responsive row, the SVG zoom form,
   input and navigation, text discipline, fundamentals.
3. `spec/backend.md`: the backend track. The pack model in its
   adopted form, the sheet model, the adoption invariants, the
   backend contract's standing states, the data classes, the
   scene contract, named obligations.
4. `docs/UI-KIT-FUNDAMENTALS.md` (on dev and main, in place): the
   UI track foundation. The kit's standing members, the qty
   stepper and auto-gap kits, the scrollbar form, and the
   fundamentals record the frontend track points at. It is a
   track file in place, not copied here. The kit of record is
   main's tree at the build's start commit, read fresh at build
   start; dev is the landing path, not the reference. The
   fundamentals file and the kit of record stand on main and dev
   and are read there; this branch's `src/ui` is a stale
   snapshot and is never built from.
5. `MASTER-PLAN.md`: the build as numbered units, the backlog,
   the open decisions, and the conversion record.

Terminology, one name each (the review's renaming cure): **the
Panel** is the selection strip only, the fixed chrome under the
editor carrying the selected item's datasheet. The composition
class the rulings called a panel is a **tile** in this spec: a
tile is the implementation of one design portion, standing in a
pane. The panel contract of the rulings stands as the tile
contract.

## Amendment rules

- Living spec text is updated in place, in the same act as the
  landing that changes it. No dates, no append-only correction
  logs, no history in the track files; history stands in the
  archive and in git.
- Every operative statement stands exactly once, in its track.
  A second document that needs it points; it does not restate.
- A track file approaching its size cap splits by section into
  a folder of the same name; the index's file map is updated in
  the same act.
- Owner decisions are recorded as open items in the master plan
  until ruled; a ruling amends the spec text it governs and
  closes the item in the same act.

## File map

| File | Contents |
| --- | --- |
| `SPEC.md` | This index: source, scope, reading order, amendment rules |
| `spec/frontend.md` | Frontend track: shell, content model, default view, bounded composition, tile contract, sheet displays, filter facet set, saved views, charts, viewer, displays, responsive row, SVG zoom form, input, text discipline, fundamentals |
| `spec/backend.md` | Backend track: pack model (form B), sheet model, invariants, contract standing states, data classes, scene contract, toggle layout, obligations |
| `MASTER-PLAN.md` | The build: numbered units in build order, backlog units, open decisions, standing instructions, conversion record |
| `COMPETITIONS.md` | The chrome, refinement, Settings page, sheet surface, and viewer competitions: candidates, rounds, grades, winners ratified, toggle homes, exclusions |
| `archive/` | The pre-conversion documents, unchanged: PLAN, SPEC sources (MOCKUP, COVERAGE, CONVERSION), the pack studies, the adoption spec, the scene plan, the SVG study; and the sheet model study, the derivation record for the sheet spec in both tracks |
| `.plans/2026-12-30-ui-rebuild/mockup-hybrid-final.html` | The canonical mockup: normative for the composed look, pointed at from the frontend track. The variants (v1 to v4) and the same-stem derivatives (stress, stress-3d, fold) stand as the graded field and test copies, non-canonical |
