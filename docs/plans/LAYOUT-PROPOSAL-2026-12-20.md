# Layout Proposal: A Target Tree for usmc-tracker, Based on Checkpoint-012

## Findings first

1. **Checkpoint-012 is established and verified as this
   proposal's base.** The checkpoint stands in Drive as
   folder `EAF-RELEASE-20261220-R12-checkpoint-012`
   (`1EYnRPyOPN_T8ATd5z6wYGrc1-Wf4uKIO`) at the shared
   Drive root, beside checkpoints 010 and 011, not in the
   Releases folder where 001 to 009 stand. Its folder
   manifest (`RELEASE-MANIFEST.json`, Drive ID
   `1yh4p6IR_5n5TmmGoM8JgkGHH7F-lmJNp`) names release
   `EAF-RELEASE-20261220-R12-checkpoint-012`, version
   3.4.1, base checkpoint-011. Verification in the
   standing form: the repo tarball
   `eaf-checkpoint-012-repo-layout.tar.gz` (4,047,278 B)
   matches the Drive record's MD5
   (`bd33bb392ecca022ec355c33ed7faad0`) and the folder
   manifest's SHA-256 for the tarball
   (`857bdbb177af9133b65cdcc6c2f0ecedde856dd8a16b8d239cdc98dd6c68945d`);
   the two built artifacts inside the tree match the
   manifest's artifact hashes (`dist/tracker-app.html`
   `15807dbe...`, the hosted artifact `29ee5ccc...`).
   Two face discrepancies stand on the record, neither
   blocking: the in-tree `RELEASE-MANIFEST.json` (4,209 B)
   is a differently serialized copy of the folder
   manifest, not a byte-identical one; and the release
   report names `src/ui/tokens.css` as a 1,021-line file,
   a path that does not stand in the tree (the 1,021-line
   tokens sheet stands at
   `src/themes/g-c4-unified/tokens.css`). The tree was
   extracted and censused as it stands; every layout
   statement below about checkpoint-012 is from that
   census, not from the checkpoint's own report.

2. **On both tracker lines, the stylesheet organization
   is the layout's largest standing cost, and the two
   lines carry it in different shapes.** The fold line
   (this side's tree at `da4523b`) carries three sheets:
   `src/styles.css` (27 lines, a legacy base sheet whose
   classes serve the older simple shell), and inside the
   single theme, `gc4.css` at 3,700 lines and
   `tokens.css` at 902 lines, imported as text by
   `src/main.tsx` and injected at boot. Checkpoint-012
   carries no `styles.css` at all; its three sheets are
   `src/themes/g-c4-unified/gc4.css` at 4,179 lines,
   `src/themes/g-c4-unified/tokens.css` at 1,021 lines,
   and `src/ui/ui.css` at 527 lines. In both lines one
   file holds nearly all of the application's dress, and
   checkpoint-012's own manifest records the consequence
   in its open items: both large sheets exceed 800 lines
   while its structure-hygiene check scans only code
   extensions, so the stylesheet monolith stands outside
   the gate that convicts the same shape in code. A
   stylesheet that cannot be gated by class cannot be
   corrected by class either; every surface's styles are
   edited inside every other surface's file.

3. **The themes folder, on both lines, holds exactly one
   theme, and that theme is not a theme.** `src/themes/`
   contains one entry, `g-c4-unified`, on both lines.
   What stands inside it is the application itself: the
   shell (`UnifiedApp.tsx`), the command palette, and
   most of the surfaces (on checkpoint-012, subfolders
   `ops` at 14 files, `io` at 6, `waveA` at 4, `mmp` at
   2, `wp` at 1; on the fold line, one named subfolder
   per re-landed surface). No second theme has ever
   stood in either tree. What varies at runtime is
   polarity (DAY, DUSK, NVG), which is one token set read
   under three attribute states, not a second theme. The
   folder name therefore teaches the next builder a
   false axis: a theme axis with one member is not an
   axis, it is a shell with a speculative name, and the
   name is where the surfaces' real home should be
   stated.

4. **The fold line carries two shells and two style
   systems; checkpoint-012 carries the beginnings of the
   cure for the same split.** The fold line's `src/`
   holds both `src/app/App.tsx` (the simple shell the
   legacy `styles.css` serves) and the theme's
   `UnifiedApp.tsx`, plus a separate `src/views/` of
   eight files beside the theme's own surface folders,
   so a surface's home depends on which generation built
   it. Checkpoint-012 has consolidated further in one
   direction and less far in another: it grew a
   `src/ui/` kit layer the fold line lacks (primitives,
   layout, overlays, media, 26 files with `ui.css`), and
   its `src/core/` is domain-organized (data, domain,
   ports, utils), but its `src/views/` shrank to six
   files while most surfaces still live inside the
   theme folder, so the split between views and theme
   stands on that line too, with the weight reversed.

5. **Instruments, docs, and the server half stand in a
   different place on every line, and one line lacks the
   server half entirely.** Checkpoint-012: the scanner
   stands at `scripts/` (its monolith now split into
   `scripts/scanner/` modules under a thin entry, still
   Python), beside pack generators and verify scripts;
   `tools/` mixes JS harnesses with two Python
   utilities; docs stand in three places at once (root
   documents including `ADAPTER-BOUNDARY.md` and
   `SPEC.md`, `docs/` at two files, `specs/` at four);
   the server half stands in the tree (`server/src` at
   six TypeScript files, `api/` as the hosted entry,
   `db/migrations` at three), and built output and
   evidence stand inside the source tree (`dist/`,
   `dist-hosted/`, `evidence/`). The fold line:
   `scripts/` is five heritage Python assembly scripts
   plus the scanner monolith; `tools/` holds fifteen JS
   harnesses, the release channel, and pack utilities in
   two languages; `docs/` holds the boundary and layout
   documents only; and no `server/` stands at all (the
   adapter audit's W10). Neither line places the gate
   where the making plan's suite form puts it, and the
   two lines' pack naming already diverges
   (`packs/motor_t` on the fold line, `packs/motor-t`
   on checkpoint-012).

6. **Steam's v2 layout, read at its source, proves the
   shapes this proposal adopts.** The tree read is
   `~/workspace/steampowernj` (the team's v2 build, a
   pnpm monorepo at its current main). Its organization:
   domain packages under `packages/` (963 tracked files
   across eleven packages, `ui` and `employee-ui` among
   them) and one application under `apps/web` (690
   files) whose routes, components grouped by audience
   and domain, and `lib/` grouped by domain mirror the
   packages' split. Three of its forms are load-bearing
   here. First, styles: there is no stylesheet monolith
   anywhere in the tree. The UI package's
   `packages/ui/src/styles.css` is a thin entry that
   imports 46 per-component sheets organized under
   `styles/` folders (foundation, controls, display,
   themes, operator), each sheet one component's dress;
   application styles live beside their routes
   (`apps/web/app/(public)/styles/`, no file over 737
   lines; `globals.css` at 61 lines), and file-length
   and directory-density gate legs
   (`tools/gate/file-length.mjs`,
   `tools/gate/directory-density.mjs`) enforce the
   decomposition, CSS not exempt. Second, themes: the
   theme axis is real and earns its folders, because two
   genuinely different component sets stand in it
   (`components/themes/classic` and
   `components/themes/modern`, each with its own hero,
   service card, and services composition), backed by
   theme sheets in the UI package
   (`styles/themes/classic-theme.css`,
   `dark-theme.css`) and selection machinery in
   `lib/theme`. Third, surfaces: the employee shell's
   package (`packages/employee-ui`) organizes each
   surface as a feature folder carrying its client,
   model, module, and tests together, so a surface is
   one folder with one name in every layer it touches.
   What v2 proves is not the monorepo, which this
   product does not need; it is that a shell-and-surfaces
   application of this size stays correctable when
   styles are per-component under a thin entry, a theme
   folder exists only where themes exist, and a surface
   has exactly one home.

## The three layouts as censused

### Checkpoint-012 (the base)

852 files in the extracted tree, 212 excluding built
output, evidence, and pack asset payloads. Root: 16
files (build entry `build.mjs`, `package.json`,
`checks.json`, `register.lock.json`,
`RELEASE-MANIFEST.json`, `vercel.json`, `.env.example`,
and root documents). `src/`: `adapters/` (hosted-web,
offline-file), `core/` (10 files at its root plus data,
domain, ports with spatial and waveA subfolders,
utils, waveA), `themes/g-c4-unified/` (13 files plus
io, mmp, ops, waveA, wp), `ui/` (layout, media,
overlays, primitives, `ui.css`), `views/` (6 files),
`main.tsx`, `api.ts`. `server/` with `src/` at six
files and a committed `dist/`; `api/index.ts`;
`db/migrations/` at three. `packs/eaf/` and
`packs/motor-t/`, asset payloads under semantic
subfolders (checkpoint-012's own reorganization, at
most 14 files per folder). `scripts/` at eight files
plus the `scanner/` package; `tools/` at seven;
`docs/` at two; `specs/` at four; `fixtures/synthetic/`
at two; `evidence/` at 13 files inside the tree.
Styles: three sheets, 5,727 lines in total, 4,179 of
them in the one theme file.

### The fold line at da4523b

347 tracked files. Root: 12 entries (build entry,
package files, `register.lock.json`, `docs/`,
`packs/`, `scripts/`, `src/`, `tools/`, `var/` with
the release channel's standing state). `src/`:
`adapters/` (13 files), `app/App.tsx`, `core/` (65
files, organized by act and surface module with
`contracts/` and `ports/`), `themes/g-c4-unified/`
(57 files: the shell components at its root and one
named subfolder per re-landed surface), `views/` (8
files), `main.tsx`, `api.ts`, `styles.css`. Styles:
three sheets, 4,629 lines in total, 3,700 of them in
the one theme file, plus the 27-line legacy sheet
serving the second shell. `tools/`: fifteen JS
harnesses, the JS round-trip tools, and the Python
release channel and pack utilities. `scripts/`: the
Python scanner monolith and five heritage scripts. No
`server/`, no `api/`, no `db/`. Packs at `packs/eaf/`
(144 files) and `packs/motor_t/` (5 files).

### Steam v2 (the reference)

A pnpm monorepo: `packages/` (eleven domain packages,
963 tracked files) and `apps/web` (690 files), with
`tools/gate/` carrying per-leg JS scanners under one
runner, `tests/` at the root, and `docs/`, `spec/`,
`fixtures/`, `assets/` at the root. Styles as finding
6 states: 46 per-component sheets under the UI
package's `styles/` folders behind a thin
`styles.css` entry, per-route sheets in the
application, no sheet a monolith, the decomposition
enforced by gate legs over file length and directory
density with CSS in scope. Themes as finding 6
states: two real component sets, theme sheets, and
selection machinery. Surfaces as feature folders
carrying client, model, module, and tests together,
in the employee package and in the application's
component groups alike.

## Comparison

**Styles.** Steam v2 makes a style change local: a
component's dress is one file, reviewable alone,
gated by length like any code. Both tracker lines
make a style change global in practice: one file
holds every surface's dress, so every style edit
reviews against thousands of unrelated lines, two
surfaces cannot be styled in parallel without sharing
one file, and the gate cannot convict a stylesheet by
class. Checkpoint-012 adds a third sheet for its kit
layer, which is the decomposition beginning in the
wrong order: the kit's styles split off while the
shell's and surfaces' styles, the larger mass, stay
merged. The fold line adds the legacy sheet, which
makes a second problem: two style systems standing
means a face can be dressed by either, and which one
governs is a fact about its generation, not its
place.

**The theme axis.** Steam v2's themes folder is a
real axis with two members that differ in composition,
not only in tokens. The tracker's folder has one
member that differs from nothing, and the member is
the whole application. The cost is not the name
alone: because the shell and most surfaces live
"inside a theme," no surface has a home that states
what it is, the kit layer and the views folder compete
with the theme folder as surface homes (both tracker
lines show the split, with opposite weights), and a
second shell, when one is ever warranted (the
External Custody Holder's read shell stands in the
I/O register as IO-34), would have no honest place to
stand: it is not a theme either.

**Surfaces.** Steam v2 gives a surface one folder
carrying everything the surface is. Checkpoint-012
spreads a surface across up to four homes (core port,
theme subfolder, views file, kit primitives), and the
fold line across three (core module, theme subfolder,
views file). Both lines' core organizations are
sound in themselves; the cost is at the surface
layer, where the theme folder's catch-all subfolders
(`ops` at 14 files is a category, not a surface) hide
which files belong to which surface.

**Instruments and docs.** Steam v2's gate legs live
in one home (`tools/gate/`) as per-class files under
one runner, the form the making plan adopts for this
repo's suite. The tracker lines scatter instruments
across `scripts/` and `tools/` in two languages, with
generators, harnesses, channel tools, and heritage
scripts sharing folders by accident of arrival.
Docs on checkpoint-012 stand in three places; on the
fold line in one place with two files; Steam v2
carries `docs/` and `spec/` as separate, named
homes. A builder who cannot find the rule, the
scanner, or the contract from the tree's shape will
re-derive it, and re-derivation is how the two lines
diverged in the first place.

**The server half and built output.** Checkpoint-012
proves the hosted form stands in-tree, which the fold
line cannot yet say; the fold line proves the
opposite discipline in one place, carrying no built
output in its tracked tree, where checkpoint-012's
tarball carries `dist/`, `dist-hosted/`, a committed
`server/dist/`, and `evidence/` inside the source
layout, so the layout a reader censuses mixes source
with product. A target layout has to state which
folders are source and which are generated, or every
later census re-litigates the question.

## The proposal: the target tree

The target is one tree that both lines migrate to.
Every element below is either carried from a censused
layout with its ground stated, or argued from the
making plan's rules. The tree:

```
usmc-tracker/
  README.md                  the product in one page
  AGENTS.md                  repo-local build law
  package.json               one package, Node toolchain only
  tsconfig.json
  eslint.config.mjs
  build.mjs                  the build entry, both targets
  vercel.json                the hosted deployment's form
  register.lock.json         the register snapshot pointer
  docs/
    AGNOSTICISM.md           the making plan's rules, operative form
    SCANNERS.md              the gate registry (the making plan's docs set)
    PACK-CONTRACT.md         the pack contract, fields stated, values never
    ADAPTER-BOUNDARY.md      the corrected boundary, C1 to C6 in contract form
    REPO-LAYOUT.md           this layout, stated as the tree's own law
    CORRECTION-PLAN.md       the correction plan, as published
    MAKING-PLAN.md           the making plan, as published
    LAYOUT-PROPOSAL.md       this proposal, as published
  src/
    main.tsx                 boot: adapters, style entry, shell mount
    api.ts                   the programmatic surface
    shell/
      Shell.tsx              the one application shell (UnifiedApp's successor)
      CommandPalette.tsx
      ...                    shell furniture only, one file per piece
    surfaces/
      <surface>/             one folder per surface, named for the surface
        <Surface>View.tsx    the surface's face
        model.ts             the surface's own derivations, where it has them
        styles.css           the surface's own dress, where it has any
    ui/
      primitives/            the governed component kit, one file per component
      layout/
      overlays/
      media/
    core/
      contracts/             the persistence contract and its kin, as code
      ports/                 one port per surface or act family
      domain/                derivations and rules with no surface allegiance
      data/                  standing data the code carries
      utils/
    adapters/
      hosted-web/            the served implementation of the store port
      offline-file/          the pack implementation of the store port
    styles/
      styles.css             the single entry, imports only, cascade order stated
      foundation/
        tokens.css           the token set; polarity as attribute-scoped blocks
        base.css             element and page ground rules
      shell.css              the shell's dress
      ui.css                 the kit's entry, importing per-component sheets
      ui/<component>.css     one sheet per kit component
  server/
    src/                     the served half, TypeScript (checkpoint-012's form)
    tsconfig.json
  api/
    index.ts                 the hosted entry over server/
  db/
    migrations/              the server's schema history (checkpoint-012's form)
  packs/
    <pack-id>/               hyphenated pack ids, one naming convention
      manifest.json
      assets/                semantic subfolders, at most 14 files each
  tools/
    gate/                    the scanner suite: one file per scanner, one runner
      check.mjs              the runner; its verdict is the conjunction of its legs
      contract.json          the scanner contract data the suite reads
      ...                    per-class scanners in the making plan's registry
    harness/                 the behaviour harnesses, one file per harness
    packs/                   pack build and comparison tools
    release/                 the release channel (bundle, merge, split)
  tests/                     end-to-end and rendered-drive suites (Steam v2's home)
  fixtures/
    synthetic/               the fixed fictional fixture set
  var/                       untracked standing state (channel state, denylist
                             provisioning, snapshots); never source
```

### The decisions, with their grounds

**D1. Styles decompose per component and per surface,
behind one thin entry named `styles.css`.** Carried
from Steam v2's UI package, whose `styles.css` is an
import-only entry over per-component sheets, and whose
gate enforces the decomposition over CSS as over
code. In the target, the entry stands at
`src/styles/styles.css`; foundation sheets carry
tokens and base rules; the shell's dress is one sheet;
each kit component's dress stands in `ui/` beside its
component class; each surface's dress stands in the
surface's own folder as its `styles.css`, imported by
the entry in a stated cascade order. The monoliths
(`gc4.css` at 3,700 lines on the fold line and 4,179
on checkpoint-012, `tokens.css` at 902 and 1,021)
decompose along the seams the files already carry:
their own section structure names the surfaces and
components the rules belong to. The fold line's
27-line `src/styles.css` does not carry into the
target as content: it is the legacy second shell's
sheet, and it retires with that shell under D3; the
name survives because the entry is what the name
should have meant. The making plan's file-length and
directory-density legs (adapted from Steam's gate)
apply to `.css` in the target, closing the blind spot
checkpoint-012's own manifest records. Comment prose
in the decomposed sheets is graded as the correction
plan's cross-cutting class CC-1 inside the component
each sheet belongs to; decomposition is the moment
the stylesheet comments are read anyway, and the
layout act does not price a separate comment pass.

**D2. The themes folder is removed; the shell is
named the shell.** Argued from finding 3 and from
Steam v2 by contrast: a theme folder is earned by
themes, and this product has one shell with three
polarities. `src/themes/g-c4-unified/` becomes
`src/shell/` for the shell's own furniture and
`src/surfaces/` for everything that is a surface.
Polarity stands where it belongs, as attribute-scoped
token blocks inside `foundation/tokens.css` (the fold
line's Lane E form already treats polarity as one
token set under three states). If a second genuine
shell ever stands, the External Custody Holder's read
shell (IO-34) being the named candidate, it enters as
a second folder under a `shells/` plural that its
arrival earns, beside the first, sharing `core/`,
`ui/`, and `adapters/`; the proposal does not build
the plural speculatively. The theme name `g-c4-unified`
does not survive as a folder anywhere: it names a
build generation, which is provenance, and provenance
lives in manifests, not in the source tree's shape.

**D3. One shell, one home per surface.** Carried from
Steam v2's feature-folder form and from the fold
line's own better instinct (its theme subfolders are
one per surface already). The fold line's second
shell (`src/app/App.tsx` and its legacy sheet) is a
layout defect, not a surface: the target carries one
shell, and the simple shell's retirement or merger is
a layout move, priced below, its surfaces (the eight
`src/views/` files) landing in `src/surfaces/` beside
the theme's. Checkpoint-012's split (six views files
against the theme's five catch-all subfolders) lands
in the same place: `ops`, `io`, `mmp`, `waveA`, and
`wp` dissolve into named surface folders, and a file's
surface is stated by its folder, never by a category.
What a surface consumes from `core/ports/` and `ui/`
is unchanged by the move; the move is placement, not
internals.

**D4. The kit stands at `src/ui/` as the governed
component home.** Carried from checkpoint-012, which
grew the layer (primitives, layout, overlays, media),
and aligned with Steam v2's UI package in miniature:
the kit is where governed components live, its styles
stand per component under D1, and the shell and
surfaces consume it rather than re-deriving components
in place. This is the layout half of the standing
finding SF12 (a governed token and component system);
the governance gate itself is the making plan's, not
this proposal's. The fold line, which has no kit
layer, gains one by the same moves that decompose its
styles: components already shared across its surfaces
(the badge, the panel, the drawer forms) are the
kit's first members, identified by the correction
plan's P-02 census, not invented by the layout act.

**D5. Core keeps the shape both lines converged on.**
`src/core/` with `contracts/`, `ports/`, `domain/`,
`data/`, and `utils/` is checkpoint-012's organization
and the fold line's in substance (its per-act modules
stand as `domain/` content under their act names).
No reorganization is proposed inside core beyond the
ports' surface naming following D3. The adapter seam
keeps its two implementations as folders
(`adapters/hosted-web`, `adapters/offline-file`), the
form both lines already carry and the corrected
boundary C1 to C6 describes.

**D6. The server half stands in the tree, in
checkpoint-012's placement.** `server/`, `api/`, and
`db/migrations/` carry into the target as they stand
on checkpoint-012, satisfying the boundary's C6 (a
tree that ships a hosted client ships its server).
Built server output (`server/dist/`) does not stand
in the source tree; it is generated, and the layout
states it so. The fold line's missing server half is
not a layout move but the standing merge work the
owner has already directed and paused; the target
reserves its home so that work lands in its final
place when it resumes, and no layout move on either
line waits for it.

**D7. Instruments live at `tools/gate/`, harnesses at
`tools/harness/`, pack tools at `tools/packs/`, the
channel at `tools/release/`.** Carried from Steam
v2's `tools/gate/` and from the making plan's suite
form (one scanner per class under one runner, the
registry at `docs/SCANNERS.md`). `scripts/` retires
as a category on both lines: checkpoint-012's scanner
package and generators and the fold line's scanner
monolith are instruments or pack tools under the new
homes, and the fold line's five heritage assembly
scripts retire under the making plan's Python-removal
classes rather than moving. The scanner contract data
checkpoint-012 carries at `specs/contract.json` moves
to `tools/gate/contract.json`, beside the suite that
reads it. End-to-end and rendered-drive suites take
Steam v2's root home, `tests/`; the per-surface
harnesses both lines carry as `tools/test-*.mjs`
become `tools/harness/` files under their surface
names. Placement only: which scanners exist and what
they convict is the making plan's registry, and this
proposal moves no scanner's rule.

**D8. Docs stand in one home; generated output stands
in none.** `docs/` carries the making plan's docs set
and the programme's published plans, in the target
tree above. Checkpoint-012's three doc homes (root,
`docs/`, `specs/`) consolidate into it; its root
documents (`SPEC.md`, `ADAPTER-BOUNDARY.md`,
`behavioral_manifest.md`) land in `docs/` under the
set's names, their content untouched by the move. The
root keeps only the two documents a repository reader
needs before any folder (`README.md`, `AGENTS.md`)
and the release machinery's standing files
(`register.lock.json`; `RELEASE-MANIFEST.json` is a
release artifact, written at checkpoint time, not a
source file, and the layout states it so). Built
output (`dist/`, `dist-hosted/`) and release evidence
(`evidence/`) are generated or release-attached,
never source: they leave the tracked layout, and a
checkpoint carries them as its artifacts, as the
checkpoint-layout form already provides. `var/` is
named in the tree as untracked standing state, so
the denylist's provisioning home and the channel's
state have a stated place that no census mistakes
for source.

**D9. Pack naming is one convention.** Hyphenated
pack ids (`packs/motor-t`), checkpoint-012's form;
the fold line's `packs/motor_t` renames in its
migration. Inside a pack, checkpoint-012's semantic
asset subfolders (at most 14 files per folder, its
own structure-hygiene cure) carry as the standing
form on both lines. A pack's internal layout is the
pack contract's subject (the making plan's
`docs/PACK-CONTRACT.md`); this proposal fixes only
the pack's place and name form.

## Migration, priced as sequences of moves

Prices are lane-equivalents in the correction plan's
terms. A layout move is placement and naming only:
no move below includes a component's internal
redesign, a scanner's rule, or a surface's behaviour
change, and any move that discovers it cannot be
made without one stops and files the discovery to
the owning correction component instead. Moves are
claimed under the correction plan's claim protocol
(one claim per move, in `docs/CORRECTION-CLAIMS.md`
and its GitHub issue), because a layout move touches
files that components' corrections also touch, and
the claim board is what keeps the two sides, and the
two kinds of work, from colliding. The two migrations
converge on the same target: whichever line's tree
moves first, the other line rebases onto the moved
layout rather than repeating the moves, and the
second line's price is the rebase, not the sequence.

### From checkpoint-012's layout

| Move | Content | Price |
|---|---|---|
| M-G1 | Styles decomposition: `gc4.css` (4,179) and `tokens.css` (1,021) split into foundation, shell, kit, and per-surface sheets behind the `styles.css` entry; `ui.css` (527) splits into its per-component sheets in the same pass | 2 to 3 |
| M-G2 | Theme removal: `themes/g-c4-unified/` dissolves into `shell/` and `surfaces/`; the five catch-all subfolders and the six `views/` files land as named surface folders | 1.5 to 2 |
| M-G3 | Docs consolidation: root documents and `specs/` land in `docs/` under the set's names; `specs/contract.json` to `tools/gate/contract.json` | 0.25 |
| M-G4 | Instruments rehome: `scripts/scanner/` and the verify scripts to `tools/gate/` forms as the making plan's port lands them; generators to `tools/packs/`; harnesses to `tools/harness/` (placement rides the making plan's S2 port; the layout allowance is for the moves the port does not itself make) | 0.5 |
| M-G5 | Generated output out: `dist/`, `dist-hosted/`, `server/dist/`, and `evidence/` leave the tracked layout; the checkpoint form carries them as artifacts | 0.25 |
| M-G6 | Kit alignment: `src/ui/` stands; its styles per component under D1 (inside M-G1's count); the kit's registry entry in `docs/SCANNERS.md`'s component census | 0.25 |

Total from checkpoint-012: **4.75 to 6 lane-equivalents.**

### From the fold line's layout (da4523b)

| Move | Content | Price |
|---|---|---|
| M-F1 | Styles decomposition: `gc4.css` (3,700) and `tokens.css` (902) split as M-G1 | 2 to 3 |
| M-F2 | Theme removal and surface consolidation: `themes/g-c4-unified/` dissolves into `shell/` and `surfaces/`; the eight `views/` files land as surface folders | 1.5 to 2 |
| M-F3 | Second-shell retirement: `src/app/App.tsx` and the legacy `src/styles.css` retire or merge into the one shell, the act graded as a layout move only where no surface behaviour changes; any behaviour question files to its correction component | 1 |
| M-F4 | Kit founding: the shared components the P-02 census names land at `src/ui/` with per-component sheets (inside M-F1's style count for their dress) | 1 to 2 |
| M-F5 | Instruments and channel rehome: `scripts/` retires (the scanner to the making plan's port, the five heritage scripts to its retirement class); `tools/` splits into `gate/`, `harness/`, `packs/`, and `release/` | 1 |
| M-F6 | Pack rename: `packs/motor_t` to `packs/motor-t`, manifests and references carried | 0.25 |
| M-F7 | Server home reserved: `server/`, `api/`, `db/` stand empty of invention, their content arriving with the directed merge work when the pause lifts for it | 0 |

Total from the fold line: **6.75 to 9.25 lane-equivalents**,
plus the rebase allowance if checkpoint-012's tree
moves first (the second line's moves collapse to a
rebase and a delta census, priced at 1 to 2 in place
of its sequence).

### Sequence and dependencies

The moves order the same on either line: styles and
theme removal first (M-G1 with M-G2, M-F1 with M-F2),
because every later move is cheaper once surfaces
have one home and styles have per-surface files; the
kit move with them (M-G6, M-F4); docs, instruments,
and generated-output moves at any point, being
independent; the pack rename last on the fold line,
because references to it stand in the channel's
standing state. No layout move waits on the making
plan's scanners landing, except M-G4 and M-F5, whose
instrument placement rides the suite's port (S2) so
the instruments move once, into their final form,
not twice. No layout move waits on a correction
verdict, and no correction pass waits on a layout
move; where a pass and a move would touch the same
files in the same window, the claim board sequences
them, which is a scheduling fact, not a dependency.

## What this proposal does not settle

Component internals: no component is redesigned,
split internally, or re-derived here; where a
component's size or shape is itself flagged, that is
its correction component's question (CP-06 for the
component system, the surface components for theirs),
graded by the correction plan's passes. The
correction passes' verdicts: a verdict of redesign
on a component does not change its target folder,
and a verdict of stands does not exempt its files
from their layout move. Scanner rules and counts:
the making plan's registry governs; this proposal
fixes only the suite's home and the contract data's
place beside it. Pack contents and the register: the
pack contract governs; this proposal fixes naming
and placement only. The deployed face: the layout
moves land in trees and checkpoints, and the
deployment follows the programme's standing sequence,
not this proposal.

## Interface with the standing plans

With the correction plan: layout moves are claimed
work under its protocol (D4, claim before code; D5,
one owner per claim), each move above is one
claimable unit, and the moves' discoveries file to
CP entries rather than opening new work. The styles
decomposition (M-G1, M-F1) is the layout act that
P-02's CC-1 comment-prose census and CP-06's
component-system grading both touch; the claim board
orders them. The pause stands over every move as it
stands over every component: a move is a code edit
in the owner's ruling's terms, and it lifts per move
under the same conditions as a component's
correction, claimed and graded, not by this
proposal's publication.

With the making plan: the target tree is the layout
the making plan's docs set and scanner suite already
assume (`docs/AGNOSTICISM.md`, `docs/SCANNERS.md`,
`docs/PACK-CONTRACT.md`, the boundary in contract
form, the gate at one home under one runner, the
denylist provisioned under `var/`). Where the making
plan's sequence lands a scanner or a doc, it lands
in this tree's place for it. The making plan's
agnosticism rules are this proposal's naming law:
the tree carries no population's name outside a
pack, no build generation's name as a folder, and no
surface's category as its home.

## Publication

This proposal is published in the standing form:
Drive Docs & Specs and Reports & Audits as
LAYOUT-PROPOSAL-2026-12-20.md, byte-identical to this
home copy, read-back verified, and recorded in
webapp-loop/drive-publication-inventory.md; and in
the public repository as docs/LAYOUT-PROPOSAL.md on
the plan-branch form beside the correction and
making plans. Sources read for this proposal:
checkpoint-012 as censused above (folder
`1EYnRPyOPN_T8ATd5z6wYGrc1-Wf4uKIO`, manifest and
tarball verified as finding 1 states); the fold line
at `da4523b` in the rebase working tree; Steam's v2
layout at `~/workspace/steampowernj` (the team's v2
build, its current main), read at the source for
finding 6 and the comparison; the making plan and
the correction plan entire. No source named in the
commission could not be read.
