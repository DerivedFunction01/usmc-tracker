# UI Kit Fundamentals — Qty Stepper Kit, Auto-Gap Kit, and the Rebuild Rules

The unified UI kit stands (`src/ui/`: primitives, layout, media,
overlays; `tokens.css`; the five family sheets). The frontend rebuild
composes from it; nothing in this record reimplements a member the kit
already carries. This record prices the two members the kit is
missing, states the census they answer, and records the two rebuild
fundamentals the prose and data-path censuses produced. Census base:
the dev tree at 86c27e09, read whole.

## 1. Census — what the kit carries, what is missing

The kit already carries: Button (primary, secondary, danger, ghost;
compact, default, touch), IconButton (borderless rest state), Input,
Field, Select, Checkbox, SearchField, Textarea, FileInput, Badge,
StatusDot, StatusBanner, Kbd, Tooltip; the layout molecules FilterBar,
DataTable, KeyValueTable, PaginationBar, SectionTabs,
SegmentedControl, Toolbar, SplitPane, Card, StatCard, DestinationNav;
the overlay family on one primitive; a radius scale, a type scale,
row-height tokens, and a z scale in `tokens.css`.

Missing, and supplied by this act:

- **No quantity stepper member.** Quantity is edited at nine ad-hoc
  sites in the standing views, in three unlike forms (see §2).
- **No spacing scale and no stack primitive.** `tokens.css` carries
  no `--space-*` token. The five sheets declare `gap:` 222 times, all
  raw literals (8px 125 times, 4px 64, 12px 20, a one-off tail
  including 2px, 10px, 24px and compound pairs). Vertical rhythm in
  block flow rests on per-child margins (17 margin-top and
  margin-bottom declarations across the sheets, each a local
  decision). Seven column-flex rules declare no gap at all
  (`.ui-shell`, `.ui-nav-panel-acts`, `.ui-destnav`, `.ui-drawer`,
  `.ui-palette`, `.ui-mv-route`, `.amv-fullscreen-backdrop .amv-wrap`).
  `.ui-btn` carries no margin, so a button standing in block flow
  under a preceding sibling stands flush against it: the no-gap
  defect the owner named is the standing form's default outcome, not
  an exception. RP-372 measures the same class on the rendered face:
  252 off-scale separations across 204 containers.

## 2. The qty stepper kit

Home: `src/ui/primitives/form/QtyStepper.tsx`, with its value law in
`src/ui/primitives/form/qtyStepperModel.ts` (a pure model, in the form of
`src/ui/overlays/paletteModel.ts`: the component renders the model's
decisions). Exported from `src/ui/index.ts` with the primitives.

Variant provenance: the two standing specimens. WorkPackagesPanel's
hand-rolled scale stepper (a minus button, a value, a plus button;
clamped to a range) is the triad's form; CountGrid's count cell is
its entry law (digits-only parse, a +1 tally act, and the count
discipline's tri-state of blank, zero, and a quantity, where blank
means not counted and is never zero). The kit member unifies the two.
The zoom pairs on the media surfaces are the same triad over a
multiplicative law with a readout; they stay in the media family and
are not absorbed: the stepper's law is additive over integers, and a
member that carried both laws would carry neither cleanly.

The nine standing call sites the member replaces at the rebuild:
CountGrid's count cell (input plus tally button), CountWorkspace's
counted-quantity and provisional-quantity fields, Sessions' receipt
quantity, DowntimePanel's proposal quantity,
TranscriptionConfirmPanel's corrected quantity (the standing tree's
one native `type="number"` input), RegisterInspector's on-hand edit,
Register's quick-add quantity, and the WorkPackagesPanel scale
stepper itself. Their standing behaviors diverge in every dimension
the member fixes: clamping exists only in the scale stepper (1 to 6);
the count cell has no decrement and no ceiling; the rest are bare
text fields whose validation is re-derived per call site at submit.

Priced form, element by element:

- **Composition.** One inline-flex row: decrement IconButton, value
  Input, increment IconButton. The row's internal separation is the
  gap kit's `--space-1` (4px); the member consumes the gap kit, it
  does not restate a literal.
- **Step buttons.** The kit's IconButton member, no new button form:
  borderless rest state, square hit area by rank (28px compact, 36px
  default, 44px touch, from the member's own size forms). Glyphs are
  the lucide Minus and Plus at Icon size 14, on the kit's closed
  icon scale. Each carries its label (`Decrement <label>`,
  `Increment <label>` unless the caller names them).
- **Value field.** The kit's Input member in its mono form (tabular
  numerals), text-entry form with a numeric input mode — the count
  cell's standing form; the native number input's own spinner is
  not carried, as it would duplicate the step acts. Text centered.
  Width by rank: 52px compact, 64px default, 72px touch — five
  digits plus the member's padding at the body type step, no wider:
  the member never stretches across a column.
- **Height.** The rank's row token: `--row-h-compact` (28px),
  `--row-h-default` (36px), `--row-h-touch` (44px). The size prop
  takes the kit's three rank names (`compact`, `default`, `touch`),
  the same names Button and IconButton take.
- **Value law** (the model's whole contract). `value: number | null`;
  `null` is the unset state and renders as an empty field. `min`
  defaults to 0, `max` is optional with no default ceiling, `step`
  defaults to 1. A step act clamps to the range; decrement disables
  at `min`, increment at `max`. Stepping from unset lands on `min`.
- **Direct entry.** Digits only; a valid digit string commits per
  keystroke (the count cell's standing law). Emptying the field
  commits `null` where `allowEmpty` stands (the default, carrying
  the count discipline's blank state); where it does not, emptying
  reverts to the standing value on blur. Text that parses to no
  value is refused at the keystroke, never carried. Escape reverts
  an in-progress edit; blur settles it.
- **States.** Disabled stands on the whole member (both buttons and
  the field). Invalid stands on the field through the Input member's
  `invalid` prop (`aria-invalid`, the kit's bad border). No read-only
  variant stands: a quantity that cannot be edited is a served
  value, not a control, and renders as one.
- **What it does not carry.** No unit suffix, no label of its own
  (a Field wraps it where a label stands, as with every control),
  no tally-above-step form (the count cell's +1 is the increment
  act itself once the member stands), no fractional step (counts
  are integers; a fractional need names its own member rather than
  widening this one's law).

## 3. The auto-gap kit

Home: `src/ui/layout/Stack.tsx` and `src/ui/layout/Flow.tsx`, with
the scale in `src/ui/layout/spacingModel.ts` and the tokens in
`tokens.css`. Exported from `src/ui/index.ts` with the layout family.

- **The scale.** Seven steps in `tokens.css`, in the token file's
  named-step form beside the radius and type scales: `--space-0`
  0, `--space-1` 4px, `--space-2` 8px, `--space-3` 12px,
  `--space-4` 16px, `--space-5` 24px, `--space-6` 32px. The six
  non-zero steps are the declared scale of record RP-372 already
  measures the face against (4, 8, 12, 16, 24, 32); the zero step
  names the deliberate flush form so a flush join is a choice on
  the scale, never an accident off it.
- **Stack.** A flex-column container whose children are separated
  by its gap step and nothing else: no child margins are consulted
  or required. `gap` prop names a step (default `2`, the 8px the
  sheets already reach for most); `align` names the cross-axis
  alignment (`stretch` default, `start`, `center`, `end`).
- **Flow.** The row form: flex row, wrapping, `align` defaulting to
  `center`, same gap prop and scale.
- **The guarantee.** Inside either primitive, sibling separation is
  a property of the container, set once from the scale; a button
  composed under a preceding sibling in a Stack stands separated
  by construction, and the flush class cannot recur without
  leaving the primitives. The primitives carry no padding and no
  margin of their own: they separate siblings, they do not inset.
- **What stands unchanged.** The 222 standing literal gaps in the
  family sheets are not migrated by this act; they are the kit's
  own internal composition, already on the scale's values in all
  but the one-off tail. The primitives are the form the rebuild
  composes surfaces from, and per-component margin spacing is the
  form it retires.

## 4. Rebuild fundamental — explanatory prose

No explanatory prose ships, in any layer. Served content, state,
and honest absence stand; text whose work is to explain the
surface, narrate the apparatus, or restate a rule stands nowhere.
The rule binds per component, and it binds the repeats: a sentence
authored once per component is the defect's standing form (the
standing tree's specimens: the no-pack sentence copied onto seven
surfaces, five of them naming the register whatever surface they
stand on — register row IC-01; validation copy written as doctrine
sentences at five count surfaces; the export instruction line under
the export buttons, RP-02; the help-popover explainers and standing
rule paragraphs of RP-319). Under the rule:

- An empty state states the absence and nothing else.
- A validation state names the field and the want, never the rule
  the want comes from.
- A label names the thing; a hint that explains the mechanism is
  prose and does not stand. Field keeps its `hint` slot for a
  value's form (a date's shape, a code's length); mechanism
  explanation has no slot.
- SVG renderings carry identity, data, and the drawing: the item's
  name, its dimensions, its finish, its callouts. Provenance and
  generation talk (how the file was made, what produced it, what
  pack it rides in) is prose and does not stand in a rendering, in
  its visible text or in its metadata elements.
- Basis declarations on a drawing (a proxy basis, a non-metric
  standing) are the drawing's own state and stand as short labels;
  the apparatus sentences around them (privacy and claim
  bookkeeping spelled as prose) do not.

## 5. Rebuild fundamental — no population in the root

The invariant: the shell and navigation hold no population state
and derive nothing from the whole population; data sits behind a
narrow boundary, and each view pulls its own slice on demand.
Mounted is not the defect — coupling is. The owner's specimen:
online SQLite viewer sites run the same sql.js engine in the
browser and stay responsive, because the shell never subscribes
to the data, each view runs one query for its own paginated
slice, and nothing derives over the whole population in the
render path.

The standing tracker couples the two: the browser receives pack
payloads, unzips them (fflate, the zip hydrator), loads them into
an in-browser SQLite, and mounts pack databases into the root
before a surface can open, and the shell's state and derivations
stand on the mounted population from then on. That path prices
the tracker's open/close latency — RP-407's mount evidence reads
mountTasks at 79, 3680, and 1840 ms, and RP-308 measures the same
mass at the bundle face (about 25 MB of embedded base64 decoded
on the main thread before any face stands).

What does not return is the population-in-the-root coupling:
whole-population arrays in shell state, chrome derived from
them, and views reading the standing population instead of a
slice. On the hosted face a view's slice is served per-surface
data, derived, parsed, and paged on the backend (the shape of
the owner's reference, the Steam Power customer side: a
build-time-generated catalog, per-page server-served data,
assets loaded only for what renders). Where the offline form
needs a local store, the store stands bounded behind the same
boundary and is queried in slices; it is never mounted into the
root as the price of opening a surface.

## 6. Rebuild fundamental — data-free navigation

The shell renders and navigates independently of the data standing.
The standing composition root (`src/shell/App.tsx`, 731 lines)
holds the data hooks itself — usePacks, useAnalytics,
useLocationTree, usePlateDetail, useCountSession, all
unconditional — so navigation state and data state live in one
component and every navigation re-renders the whole shell; the
shell's memos are keyed on whole-population arrays (the analytics
items, the plate detail's plates, the flattened location tree, the
session lists), the palette providers are built eagerly from
those arrays even while the palette stands closed, a destination's
mount reads the standing population through the ports against the
in-browser database, and a locate navigation can trigger a pack
switch. Navigation is slow because the architecture has no
data-free navigation: there is no act of moving that does not also
move the data apparatus. Under the rule:

- Chrome values (counts, badges, the destination index's figures)
  are served ready, never derived in the shell from the whole
  population.
- A destination's data arrives with that destination only; the
  shell mounts no data for a destination the operator has not
  opened, and holds none for one they have left beyond what the
  destination itself keeps.
- No navigation path mounts, queries, or switches the data
  apparatus: moving changes what renders, and nothing else. A
  closed palette builds no providers; a locate act lands where it
  names without re-standing the population under it.

## 7. Rebuild rule — a name stands in exactly one place

A chrome component never repeats the standing title's text. A
bordered status component carries the status the title does not
say; any name stands in exactly one place on the face. This is
the standing title/summary separation rule, with its specimen
named: the standing topbar's bordered pack-status pill repeats
the shell title's pack name verbatim beside it, so the pack is
named twice in one row and the pill's border and ground are spent
carrying no fact the title has not already stated. Under the
rule the pill carries the pack's status (its load standing, its
population's freshness) or does not stand; the title carries the
name, once.

## 8. Rebuild rule — no keyboard shortcuts; the search bar carries finding

Keyboard shortcuts are dropped from the rebuild. The search bar
carries finding and navigating in their place: it is the one
entry for reaching a record, a place, and a destination. Its
providers pull slices on demand, per §5's invariant — the old
shell's eager whole-population palette providers, built from the
mounted population even while the palette stands closed, are the
counter-specimen and do not return. The kit's Kbd member and the
chord apparatus of the standing shell have no successor in the
rebuild.

## 9. Kit element, priced — the scrollbar form

The default scrollbar is not an acceptable form. The kit carries
one scrollbar treatment, declared once at the kit level in
`primitives.css` over the standard scrollbar properties and the
webkit pseudo-elements, and every scrolling region in the
rebuild wears it by standing in the kit, not by per-component
declaration:

- **Width.** Thin: 5px on both axes, against the platform
  default's 15 to 17px. The bar overlays the content edge and
  consumes no layout width.
- **Thumb.** The kit's border token on a transparent track;
  radius `--radius-pill`; the thumb strengthens to the
  border-strong token on hover and to the ink token while
  active. No buttons, no track piece, no corner square of
  its own.
- **Presence.** Quiet at rest, present while scrolling or on
  hover: the border tone against its surface is the standing
  rest state, readable on every scrolling region, never
  undiscoverable.
- **Theme.** Every value is a token, so the form follows the
  polarity (day, dusk, nvg) with no per-theme rule.
- **Where it serves.** It is the form of the sidebar's
  self-contained scrolling (the standing spec's form: the
  sidebar scrolls its own column, the shell does not scroll for
  it), of the editor area's overflow, and of any panel whose
  content exceeds its standing — one treatment, named once.

This element is priced here and built with the shell's rebuild;
it is not built in this act.

## 10. Form decision — the activity bar, desktop and tablet only

The rebuild goes the VS Code route: the left side panel becomes
a thin vertical activity bar, and the main area takes the room
the panel gives back. Settings stand on the bar's bottom edge.
Mobile is out of the equation: the rebuild's forms are desktop
and tablet forms, and no phone-width form is designed, built, or
graded for it.

## 11. Sequencing — behavior drives deferred behind the form work

Behavior verification by Playwright drive is deferred until the
tablet/desktop view is good enough; that standing is the
deferral's end condition. In its concrete form: the mobile
critic does not run while the deferral stands — no mobile critic
passes and no mobile screenshots — and the standing
mobile-included critic coverage is suspended for this programme's
rebuild under this ruling, mobile itself being out of the
rebuild's scope per §10. The deferral covers performed behavior
drives and critic behavior grading. It does not cover the kits'
deterministic offline unit tests or the code gate, which stand
as they stand.

## 12. Layout lock — the workbench shell

The rebuilt shell takes the VS Code workbench layout, locked in
the owner's own diagram:

- **Title Bar** across the top: menu, Command Center, layout
  controls, window buttons. The Command Center is the search bar
  of §8.
- **Activity Bar** down the left (§10), settings on its bottom
  edge.
- **Primary Side Bar** beside it.
- **Editor Area**: tabs, breadcrumbs, content.
- **Panel** under the editor, where VS Code carries Problems,
  Output, and Terminal. The panel is the selection strip: the
  selected item's datasheet and parameters, persistent across
  views, standing whichever display is in front.
- **Secondary Side Bar** at the right.
- **Status Bar** across the bottom.

The frame is VS Code's; the content model is Eos's. The regions
hold live views onto the one population of items, not
destinations. The Editor Area's tabs are displays of the
population, each a format of the same data: a dashboard display
carrying the population's standing state at a glance, live;
the table format; the spatial sheet, items laid out as
they physically sit with live status on each object and
selection made from the sheet; and the 3D view, the population
and its setting in 3D, live-linked to the same data, a display
among displays and never a separate picture or a separate data
path. The grid does not stand as a display; its re-entry
conditions stand in the rebuild spec's frontend track.

The Panel's selection strip is the Eos CIA role. The command and
search function does not move into it: search stays in the Title
Bar's Command Center (§8). Density is a display's own control:
how much of the population a display shows is set on the
display, so a surface never has to show everything at once.

