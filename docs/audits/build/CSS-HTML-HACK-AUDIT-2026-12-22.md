# CSS and HTML Hack Audit — 2026-12-22

Owner direction (Denny, 2026-12-22 ~18:56 EST): if the codebase is not
discarded, census the recent hacks for CSS and HTML, "much like having
browser native components and then adding in direct styling. And
similar." Extension the same minute: count duplication across every
class, instances and distinct places both, the repeated form named
with every place it stands, so a cure prices as one kit-form
replacement per group rather than per instance.

## Basis and instruments

Two trees, measured separately and named on every count:

- **Promoted**: checkpoint-023 on origin main `969a7b1` (G-C4
  v3.15.0), read at `main-advance-023/repo`.
- **Candidate**: the OH-01-W2-WRAPUP candidate the reconciliation
  used (G-C4 v3.17.0-oh01-w2), read at `reconciliation-watch/tree`.

The census builds on the reconciliation's leg 2
(register-reconciliation-2026-12-22.md) rather than recounting it:
its instrument read **116 selectors defined in more than one
stylesheet** on the candidate. This census extends that count with
three further instruments over the same trees, and the numbers are
kept distinct by instrument wherever they stand near each other:
full selector texts defined in more than one file, single-class
selectors defined in more than one file, and selector chains ordered
by the theme entry's import order. Markup counts come from a
brace-aware opening-tag scan over every `.tsx`/`.jsx`/`.html` file
outside built output (`dist/`, `dist-hosted/`, `node_modules/`
excluded). The kit's own implementation files under `src/ui/` are
counted separately throughout: a native element inside the kit
primitive that wraps it is the kit's proper form, not a hack, and no
count below mixes the two populations.

The kit of record, identical in both trees: primitives Button,
IconButton, Input, Select, Checkbox, Badge, StatusDot, Tooltip, Kbd,
Icon; layout AppShell, SectionTabs, PaginationBar, Toolbar,
SplitPane, Drawer, Card; overlays Modal, HelpPopover, ToastHost,
EmptyStrip, RadialQuickMenu; media MediaViewer; styling through
`src/ui/ui.css` and the theme's token sheets.

The two trees' markup is identical in every count this census takes;
the candidate's delta over the promoted tree is confined to CSS, and
it runs in the stacking direction (Class 3).

## Class 1 — Browser-native components carrying direct styling

Native elements used as the component and styled directly, where the
kit carries a component for the same act. Counts exclude `src/ui/`
(the kit's own internals: 9 buttons, 2 selects, 2 inputs, 1 dialog,
1 details/summary pair, all of them the primitives' own rendered
elements).

| Element | Instances (app surfaces) | Styled directly | Places (files) | Kit counterpart |
|---|---|---|---|---|
| button | 195 | 181 | 39 | Button / IconButton |
| input | 37 | 11 | 19 | Input / Checkbox |
| select | 19 | 10 | 11 | Select |
| table | 21 | 17 | 15 | none in kit |
| details | 4 | 4 | 4 | none in kit |
| summary | 4 | 3 | 4 | none in kit |
| textarea | 3 | 3 | 3 | none in kit |

The table family beneath the 21 tables adds 340 further native
elements (thead 17, tbody 21, tr 62, td 122, th 117, tfoot 1) across
the same 15 files. Of the 37 app inputs, 6 are hidden file inputs,
the standard trigger pattern, not a styling case; the styled-input
count of 11 stands on the text, search, date, range, and checkbox
inputs the surfaces render visibly.

Kit consumption against the same acts, whole tree: Button 28 uses,
Select 5, Input 9, Checkbox 1, Modal 1; Card, Toolbar, SectionTabs,
Tooltip, and StatusDot stand at **0 uses anywhere**. In app surfaces
the kit Button appears in only four files (HorizonTimelineTab,
MediaMappingsTab, AuditPacketView, CustodyTurnoverView). The
tracker's controls are, by count, native elements with theme classes
on them: 204 native buttons stand in the tree against 28 kit Button
uses, and the theme directory holds 228 of the 283 app-surface
control natives, 204 of them styled. `src/views/` is lighter (55
natives, 25 styled) but of the same form.

Duplication: 18 (element, class) groups stand in two or more files.
The repeated forms, with their places:

- Native `button.amv-mini-btn`: 31 instances in 10 files — one
  control re-authored per surface instead of the kit IconButton or
  Button it duplicates.
- Native `button` carrying `ui-btn ui-btn-primary`: 7 instances in
  7 files — the kit Button's own classes hand-applied to native
  buttons, the kit's form reproduced without the kit component.
- Native `button.linklike`: 16 instances in 6 files.
- Native `button.bi-nav-btn` in its static and template forms: 13
  instances across 7 files.
- Native `button.cad-eye-btn`: 7 in 5 files; `button.amv-link-btn`:
  2 in 2; native `select.amv-select`: 4 instances in 3 files
  (SlicerBar, AssetModelViewer, and the io panels among the nine
  files holding raw selects: SlicerBar.tsx, IoWorkspacePanel.tsx,
  SmartPasteImporter.tsx, MmpKanbanBoard.tsx, AssetModelViewer.tsx,
  PrintStudioView.tsx, WorkPackagesPanel.tsx, Register.tsx,
  Sessions.tsx).

Coexistence, the owner's specimen in its exact form: surfaces where
the native element and the kit component for the same act stand side
by side. Four instances in two files — MediaMappingsTab.tsx (native
styled buttons at lines 280 and 318, kit Button in the same file)
and the kit's own MediaViewer.tsx (lines 672/698 and 702/728 by
tree). The dialog case is clean: the tree's one `dialog` element is
the kit Modal's own (src/ui/overlays/Modal.tsx:21).

Kit's proper form: the src/ui primitives (Button and IconButton for
the button population, Select, Input, Checkbox), with appearance
carried by variant and size props and the ui.css/token definitions,
one implementation per act. For table, details, and textarea the kit
carries no counterpart; those populations are recorded as natives
without a kit form, and their styling is not convicted on the
missing-component ground — the convicted population is the one where
the kit form exists and the native stands in its place (button,
select, input: 253 instances, 203 of them styled).

Severity: **high**. This is the app's dominant control form, not an
edge habit: the surfaces an operator touches are built from styled
natives while the kit built for those acts stands nearly unused
(Select at 5 uses against 19 native selects; Checkbox at 1 against
6 native checkbox inputs). Filed as RP-240, price 3, the cure priced
per duplication group: each repeated (element, class) form replaced
once by its kit primitive, the single-place remainder following the
same form.

## Class 2 — Direct styling in markup and components

| Form | Promoted | Candidate | Places |
|---|---|---|---|
| Inline style objects (`style={{...}}`) | 9 | 9 | 6 files |
| Style by reference (`style={expr}`) | 3 | 3 | 1 file |
| HTML `style="..."` attributes | 0 | 0 | — |
| Embedded `<style>` blocks in app code | 0 | 0 | — |
| CSS-in-JS (`styled.`, css``) | 0 | 0 | — |

Every one of the 9 literal objects carries a value no static class
can hold: the media viewer's pan/zoom transform and region-overlay
positions (4 in MediaViewer.tsx), chart bar widths and a data color
(charts.tsx, TriageInboxView.tsx), a tree-indent depth
(Place.tsx:41), a radial-menu position (RadialQuickMenu.tsx:78), and
StatusDot's size prop. Duplication: no literal form repeats; one
near-identical signature group stands — the left/top/width/height
positioning object in three forms, all inside MediaViewer's overlay
rendering, one component's own geometry rather than a form copied
across surfaces. The 3 by-reference styles are MediaViewer's
data-carried `docStyle` values. The candidate's single `<style>`
string stands inside a tooling script (scripts/typographic-
separators.mjs:264), not a served surface.

Severity: **negligible on this evidence; no row filed.** The class
the owner named exists in the codebase's CSS (Class 3) and its
controls (Class 1), not here: direct styling in markup stands at 12
instances, each of the accepted dynamic form. The census records the
class at its counts so a later growth is measurable against them.

## Class 3 — Override stacking

The reconciliation's ground, extended. Selector-definition counts by
instrument:

| Instrument | Promoted | Candidate |
|---|---|---|
| Selectors in >1 stylesheet (reconciliation instrument) | — | 116 |
| Single-class selectors in >1 file | 135 | 135 |
| Full selector texts in >1 file | 217 | 221 |
| Selectors defined more than once anywhere | 338 | 343 |
| Total distinct selector texts | 1,503 | 1,522 |

Chains (a selector's definitions ordered by gc4.css import order;
the chain is the duplication group, the repeated form being the
selector itself redefined rather than edited at its home):

- Chain-length distribution, promoted: 178 selectors in exactly 2
  files, 20 in 3, 11 in 4, 5 in 5, 2 in 6, 1 in 7. Candidate: 181,
  21, 10, 6, 2, 1.
- Longest chain: `.bi-header`, 11 definitions across 7 files
  (tokens-layout-01, tokens-layout-02, gc4-02, gc4-03, gc4-09,
  gc4-11, gc4-12-r7-stabilization). `.bi-header-top`: 8 definitions,
  6 files. `.bi-controls`: 7 definitions, 5 files. `.bi-nav-btn`:
  6 definitions, 6 files.
- **Counteract definitions**: 63 selectors on the promoted tree and
  68 on the candidate have their latest definition standing in a
  polish or stabilization sheet — the definition exists to
  counteract an earlier one, in the stack's own ordering.
- The polish stack itself: the theme entry's last seven imports
  (gc4-12-r7-stabilization, gc4-13-cp017-polish, gc4-14-r6-polish,
  gc4-15-r7-polish, gc4-16-r8-polish, gc4-17-cp019-media,
  gc4-18-cp020-polish) carry 2,665 of the theme's 7,260 CSS lines on
  the promoted tree (37 percent) and 2,846 of 7,441 on the candidate
  (38 percent). The six name-matched polish/stabilization sheets
  alone: 1,918 lines promoted, 2,099 candidate — the candidate grew
  gc4-18-cp020-polish.css by 181 lines rather than folding any of it
  back.

Specificity escalation: `!important` declarations stand at **0** in
both trees (the reconciliation's count, confirmed). The escalation
runs through a different channel: **`html body`-prefixed selector
definitions, 384 on the promoted tree and 423 on the candidate**,
a prefix whose only function is to raise specificity above the
unprefixed definition it counteracts. The form concentrates in the
polish sheets: the chains for `html body .amv-stage` (7 definitions,
5 files, every one a polish or media sheet), `html body
.bi-header-top` (9 definitions promoted, 11 candidate, across
gc4-14 through gc4-18), `html body .bi-header
.gc4-mobile-nav-toggle` and `.gc4-util-btn` (6–7 definitions each,
the same five sheets) exist only in the prefixed form. ID selectors
in the theme CSS: 0. Doubled-class selectors (`.a.a`): 1.

Duplication in the second form, the same declaration block
re-authored under different selectors: 20 groups. The largest: one
block (the nvg-theme text color pair) standing under 20 selectors;
the 44px touch-target block under 19 selectors (`.amv-mini-btn`,
`.bi-nav-btn`, and bare `button` among them, in their fullscreen and
stage-zoom variants); the flex-row block (display flex, wrap,
align center, gap 6px) under 14 selectors (`.bi-controls`,
`.bi-chip-row`, `.io-actions` among them); the single-column grid
block under 15. Each group is one rule the kit form would state
once, as a token or a shared component class.

Concentration: one directory, `src/themes/g-c4-unified/styles/`,
and within it the gc4-13…gc4-18 sheets plus tokens-layout-01/02.
`src/ui/ui.css` (615 lines) carries no part of the pattern beyond
its share of four chains (`.ui-mv-rail` among them).

Kit's proper form: one definition per selector, in the sheet that
owns the surface (gc4-01…gc4-11 by surface, ui.css for the kit),
tokens in the token sheets, corrections edited in place at the
owning definition, and the cascade layers gc4.css declares doing
the ordering — no correction layers stacked over finished sheets,
and no specificity prefixes.

Severity: **the highest in this census**, on three grounds: the
scale (a third of the theme's CSS is correction layers over the
rest), the mechanism's self-concealment (a reader cannot learn any
selector's effective form from any one file; `.bi-header` requires
reading seven), and the direction of travel (every delta between
the promoted tree and the candidate is growth: +4 multi-file
selector texts, +39 `html body` definitions, +5 counteract chains,
+181 lines in the newest polish sheet). Filed as RP-241, price 2.5:
the polish stack folded back into the owning sheets, one definition
per selector, the prefixed forms retired with it — one cure per
chain and per shared block, not per definition.

## Class 4 — Presentational markup

The named mechanical forms stand at **zero in both trees**: no
utility or spacing class tokens (the spacer, clearfix, float,
text-align, and margin/padding utility patterns match nothing), no
layout tables (all 15 table files carry `th`; no
role="presentation" table), no spacer elements (`<br>` 0, `<hr>` 0).
The theme's class vocabulary is component-named throughout (bi-*,
amv-*, gc4-*, io-*, ui-*), not appearance-named.

Composition counts, recorded as context rather than conviction:
647 `div` and 357 `span` against 176 semantic elements (header,
nav, main, section, article, aside, footer, list, heading, label
families) across 63 markup files; the deepest div nesting the crude
instrument reads is 7, in SpatialGraphTab.tsx. Wrapper nesting
beyond the kit's forms is not separately convicted on this
evidence: the kit's layout components that would carry the wrappers
(Card, Toolbar, SectionTabs at 0 uses) are the same fact as Class
1's kit non-consumption and are carried on that row, not double
filed here.

Severity: **none on the named forms; no row filed.** The class is
recorded at zero on the census's evidence, with the composition
counts standing as the baseline a later census reads against.

## Class 5 — Direct DOM styling from code

2 instances in 2 places, identical in both trees, no duplication
group:

- `src/core/utils/download.ts:16` — a programmatically created
  anchor's `style.display` set to "none" before its click, the
  standard form of the download act.
- `src/themes/g-c4-unified/UnifiedApp.tsx:296` (candidate: 297) —
  the document root's `style.colorScheme` set from the polarity
  state, the platform property that carries the theme state to
  native chrome; the tree has no CSS-only route for it.

Severity: **none on this evidence; no row filed.** Both instances
are the accepted form of their act, and the class is recorded so
its growth, if it comes, is measured against a standing count
of 2.

## Cross-tree statement and filings

The candidate does not cure any class in this census and extends
one: markup counts are identical tree to tree, and Class 3 grows on
every instrument between the promoted tree and the candidate. The
hack population is therefore a property of the line, not of one
checkpoint, and the two filed rows are stated against both trees
(Lines: B).

Filed in the gap register §9 in this act:

- **RP-240** — styled native controls standing in place of the kit
  primitives (Class 1): 283 app-surface control natives, 229 of
  them styled directly, 18 duplication groups, the kit's Select,
  Input, and Checkbox at 5, 9, and 1 uses. Price 3.
- **RP-241** — the override stack (Class 3): 217 full selector
  texts defined in more than one file on the promoted tree (221 on
  the candidate), 63 counteract chains (68), 384 `html body`
  escalation definitions (423), a polish stack at 37–38 percent of
  the theme's CSS. Price 2.5.

Classes 2, 4, and 5 stand recorded in this audit at their counts
with no row filed, each for its stated ground; a class recorded at
zero or at its accepted form is a census result, not an omission.
