# Steam Power v2 Employee Shell: Pattern Sheet

Extraction source: the Steam Power v2 employee console
(steampowernj repo, `packages/employee-ui/src/`, consumed by
`apps/web/app/employee-tools/`). Behaviors only. The shell is
a service-business employee console, not an inventory or
supply product; every pattern below is stated as behavior
and mapped onto the tracker's objects, and the domain
content stays behind.

**Census correction, with evidence.** A prior census on this
side (2026-12-14) found the Emp* component kit with zero
consumers in the console. That finding holds in the tree it
was taken on (steampower-v1-only: 0 of 30 non-kit .tsx files
under `packages/employee-ui/src/` import from `kit/`). It
does not hold in the v2 tree: 83 of 122 non-kit .tsx files
import from `kit/` (jobs 17 of 21, admin 34 of 50,
admin-settings 20 of 27, settings 2 of 2, day-board 5 of
10). The v2 shell and manage surfaces are built on the kit
forms as consumed, so this extraction reads the kit forms
and the shell, board, and admin modules together, as the
console actually runs them.

## Patterns that transfer

**P1. One destination model, two navigation forms.**
Where: `shell/nav-model.ts` composes one grouped
destination model (Work, Mine, Records, Manage, App) from
single-sourced lists; `shell/chrome.tsx` renders it as the
desktop rail and as the phone context bar plus bottom dock;
`shell/more.tsx` renders the same groups as the phone More
index page. Current location is computed once from the
pathname against the model and shared by every form.
Rule: navigation is one data model rendered in whatever
forms the surfaces need; the forms cannot drift because
they render the same model, and a destination exists in
every form or in none.
Tracker mapping: the tracker shell carries one
persona-grouped destination model (Work: hold board,
sessions; Mine: the operator's counts and holds; Records:
register, plates, places; Manage: material control and
programme surfaces), rendered as rail and as index, with
current location computed once.

**P2. Role-tiered visibility, served not assumed.**
Where: `buildShellNavGroups` in `shell/nav-model.ts` takes
`canAdmin` and `canOwner` from the session's served tier;
the Manage group is manager-class only in both navigation
forms; the guarded layout redirects sessions that may not
stand on a surface before any chrome renders.
Rule: what a role cannot act on does not appear in its
navigation; the tier that decides visibility is a served
fact, not a client-side inference.
Tracker mapping: destination groups are persona-scoped from
the tracker's role record. A deciding persona (Section
Chief) sees decision surfaces and no entry surfaces, which
is the integrity floor's role-truth rule expressed as
navigation, not as disabled controls.

**P3. Navigation rows carry served values, and fail soft.**
Where: `NavDestination` in `shell/nav-model.ts` carries an
optional served `value` (a count, a schedule label) and an
attention `badge` rendered only when positive;
`ShellNavValues` types the queue total and failed total as
nullable, and an unserved value leaves its row standing
without one.
Rule: a navigation row states the live fact that makes its
destination worth opening, computed by the backend; when
the fact cannot be served, the row stands bare. An absent
value is never rendered as zero.
Tracker mapping: shell rows carry served counts (awaiting
order total, open holds, location queue count, nomenclature
queue count). A count the backend cannot compute leaves
the row bare, which is the non-computable-never-zero rule
at the navigation layer.

**P4. The attention badge is the shell's exception channel.**
Where: the queue total rides the Work destinations as a
badge in both navigation forms (`shell/nav-model.ts`,
`shell/chrome.tsx`), rendered only when positive.
Rule: exceptions surface as a count on the destination that
owns them, visible from every surface, without a separate
alerts apparatus.
Tracker mapping: shortfall and blocked-hold counts badge
the hold board destination; the location queue count
badges the places destination. No toast or banner system.

**P5. The staged-edit sheet.**
Where: `kit/overlays/emp-sheet.tsx` is the one overlay
form: bottom sheet on phone, side drawer on desktop, one
component. Its doc states the idiom: dismissal (scrim,
Escape, close) reports through `onOpenChange`, and an
editor's staged state is the consumer's to discard on
close; the kit's field editors stage the same way
(EmpSelect's staging, EmpField's draft). Save commits from
inside the sheet.
Rule: editing happens in a sheet over the surface, never
on a separate page and never inline in the list. Values
are staged in the sheet; dismissal discards the staging;
only the sheet's own save act commits.
Tracker mapping: count-line corrections, record edits,
receipt entries, and decision recording all open as sheets
over the list or board that owns the record. Dismissing a
count sheet mid-count discards the staged lines, not the
session; saving commits and the underlying list re-serves.

**P6. The editor never lengthens or displaces the surface.**
Where: the queue's Assign editor (`day-board/queue.tsx`)
moved from an in-card fold to the kit sheet because the
fold lengthened the page by 532px on phone; the sheet hosts
the editor and the page beneath never changes size. The
sheet's title is the record's own card title.
Rule: opening an editor is an overlay act with zero layout
cost to the surface beneath; the operator's place in the
list is the return point, kept exactly.
Tracker mapping: every singular act from an aggregate
surface opens over it and closes back onto the same scroll
and selection state, which is the locked grammar's path
back, kept as a behavior instead of a link.

**P7. The singular record is segmented, and history is a
segment.**
Where: `jobs/job-segment-shell.tsx` switches one record
across four segments (Job, Work, Money, History) in place;
URL hashes naming a section activate that section's segment
and scroll it into view, so deep links land inside the
right segment.
Rule: a record's facets are segments of one surface,
switched in place; the record's history is one of its
segments, not a separate destination; a deep link names a
segment, not a page.
Tracker mapping: the item and kit singular carries
segments (Record, Containment, Lifecycle, History);
plate and place surfaces deep-link into the segment that
owns the callout or location, and return to the same
segment.

**P8. Lifecycle state organizes the board.**
Where: the day board (`day-board/day-board.tsx`,
`day-board-model.ts`) renders the served board with a
pinned needs-attention set and hour groups; a row's status
tone derives from the served status alone. The queue
(`day-board/queue.tsx`) groups every unassigned job by
date with its served requirement summary and its Assign
editor. The attempt log (`day-board/attempts.tsx`) records
every submission, booked or not, and failure stages read
in plain language; raw reason codes never render.
Rule: a board is grouped by the lifecycle fact that orders
the work (day, state, attention), the blocked and failed
set is pinned where the operator lands, and a failure is
stated as a stage a person can act on.
Tracker mapping: the hold board pins blocked events first
and groups by maintenance state; the requisition pipeline
renders its states as board groups; a refused or partial
receipt states its stage in plain language on the record.

**P9. Honest absence while loading; refresh never blanks;
identity change drops held data.**
Where: `admin/admin-page-module.tsx` (`useAdminPage`): a
module renders its frame with no content until its
page-grain read lands; a refresh re-runs the read and the
on-screen data stands until the fresh data arrives; a
surface-identity change (`resetKey`) drops the held data
before the new read lands, so one day's composition never
renders under another day's URL.
Rule: unloaded is an empty frame, not placeholder content;
a refresh is a swap on arrival, never a blank; data held
for one identity is never displayed under another.
Tracker mapping: importing or switching a population drops
the held population before the new one serves, so EAF data
never renders under a Motor Transport heading; a pack
re-import refreshes surfaces on arrival without blanking
the working state mid-act.

**P10. One frame per surface family; the shell owns
navigation inside it.**
Where: `admin/admin-frame.tsx`: every admin section
renders inside the one frame (title, description line,
alert slot, content); section navigation is the shell's,
and no admin page renders its own section list.
Rule: a family of surfaces shares one frame and one
measure; pages supply content only; in-page navigation
stacks are forbidden because the shell already carries
navigation.
Tracker mapping: register, manage, and programme surfaces
each stand in one family frame; no surface renders its own
tab stack under the shell's.

**P11. Change sets are staged with preview, and a moved
base is named.**
Where: `shared/staged-changes.ts` is the one instrument
behind two doors (catalog staging, minimum-charge
settings): the flow is preview, arm, stage, withdraw,
re-confirm, against one route; the preview carries
`stale_base` and `blocked_by_base_moved`, so a set staged
against a base that has since moved is blocked and named,
never silently applied.
Rule: a consequential change is composed as a set, its
net effect previewed before it commits, and a base that
moved under the staging blocks the commit with the reason
on the surface.
Tracker mapping: count-close adjustments and bulk record
corrections compose as staged sets with a served preview
of the net effect; a records pack imported after the set
was staged moves the base, and the commit is blocked with
the divergence named, which is pack lineage expressed as
an editing behavior.

**P12. In-progress form work is journaled and visible to
the shell.**
Where: `form-journal.tsx` (DirtyForm) registers dirty
state in the one registry the shell reads, and journals
typed entries under the form's surface in the session
employee's partition, so unsubmitted work survives and
its unsaved state is a shell-level fact.
Rule: an uncommitted edit is recorded as it is typed,
scoped to its owner, and the shell can state that unsaved
work exists.
Tracker mapping: an act in progress (a count session's
unclosed lines, a staged receipt) is journaled per
population; the storage surface's standing state, working
state newer than last export, is this pattern's shell-level
fact, and the export prompt at an act's close reads it.

**P13. The row is the open action; paging is served.**
Where: the attempt log (`day-board/attempts.tsx`): each
form pages through its own served window and nothing is
sliced client-side; the row itself opens its record.
Rule: a list row is not a display with buttons beside it;
the row opens its singular, and paging moves through
served windows at stated sizes (10 phone; 25, 50, 100
desktop).
Tracker mapping: register and board rows open their
singular on the row itself; register paging is a served
window at stated sizes, which prices the console theme's
density commitment below.

**P14. No destination without a surface behind it.**
Where: `shell/nav-model.ts` records a named exception: a
History row drawn in the study is omitted from Records
because no destination exists in the product, and a dead
row would violate the real-controls rule; the row joins
when a destination exists.
Rule: navigation admits only destinations that stand
behind it; a planned surface earns its row when it exists,
not when it is drawn.
Tracker mapping: the shell model names no plate, place, or
programme destination until the surface stands served
behind it; an unbuilt surface is a catalog item, not a nav
row.

## What does not transfer

- **The domain objects and their flows.** Jobs, bookings,
  crews and pairing, customers, vehicles as fleet assets,
  pricing and promotions, availability calendars. The
  staged-changes instrument's flow transfers (P11); its
  pricing content does not. The day board's grouping
  behavior transfers (P8); its subject, a day of booked
  service work, does not.
- **Authentication and session machinery.** Sign-in,
  first-login code change, sign-out partitions. The tracker
  is an offline single-file application with no accounts;
  role is a persona the operator works as, not an
  authenticated tier. The tiered-visibility behavior
  transfers as persona scoping (P2); the auth machinery
  does not.
- **The platform axis.** The shell resolves a desktop or
  phone idiom from the session and user agent and renders
  it on the shell root. The two-forms-one-model behavior
  transfers (P1); the detection machinery does not, because
  the tracker's forms answer to its own deployment
  constraints, not to a served platform fact.
- **The demo inbox.** Demo mode adds a mock inbox
  destination so demo sends can be read as the recipient
  would see them. Demo apparatus is meta-surface content
  on the tracker (anti-slop class S1) and does not
  transfer.
- **The server transport.** The shell reads a session API
  and composes server-side. The fail-soft, refresh, and
  identity behaviors transfer (P3, P9); the transport does
  not, because the tracker serves from its local store and
  packs, with no server to read.
- **The component kit as a look.** The Emp* components are
  Steam's idiom, in Steam's visual language. The behaviors
  the components carry (P5, P6, P7) transfer; the
  components and their styling do not, and a tracker build
  that renders Steam's kit has imported a look, not a
  behavior.
