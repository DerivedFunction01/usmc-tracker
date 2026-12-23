# Adapter Audit — The Workarounds Under No Restriction

Owner commission 2026-12-20 16:56 EST: that was the point of
the adapter; if there are no government restrictions, what
would it be like for the workarounds right now. Get that
audited, and move it to Drive.

Question: the current design's workarounds exist because a
hosted, authenticated, synced backend is restricted out
(government data, gated systems, offline field use). The
adapter boundary was supposed to isolate exactly those
workarounds behind one seam, so that lifting the restriction
changes one side of the seam only. This audit censuses the
workarounds in the current build and the registers, grades
each against the seam as it actually stands in the rebased
tree (`rebase-worktree`, promoted base `0c4e69e`), and states
for each what its unrestricted form is.

## Findings first

1. **The boundary is real, and one leg of it works as
   designed.** Four interfaces stand in `src/adapters/types.ts`
   (Storage, Assets, Sync & Auth, AI Assist), selected at
   build time by the `__BUILD_TARGET__` define with the
   unselected side dead-code eliminated, enforced by the
   scanner (`scripts/scan_eaf_constraints.py`, standing at
   0 errors on the current tree). The hosted-web
   implementations are real client code, not stubs: storage
   with ETag/If-Match writes and a 409 staging-diff conflict
   form, HTTP asset fetch, an ETag sync adapter, a BYOK AI
   proxy client. The hosted target builds (re-run in this
   census: `node build.mjs --target=hosted-web`, exit 0,
   artifact 3,161,528 bytes). Per-surface snapshot
   persistence through `saveThroughAdapter` /
   `loadThroughAdapter`, the restore cure included, is
   isolated behind the StorageAdapter exactly as the
   boundary promises (W2).

2. **The seam carries the light half of the design. The
   register itself stands outside it.** Only the
   StorageAdapter is live in the app, and it carries
   per-surface snapshots and the waveA record sets. The
   register, the thing the programme is about, flows through
   `TrackerStore`, `packio`, and the working-state composite
   in `src/core/`, none of which is behind any adapter
   interface: the store is hard-wired to pack files and
   browser substrates in both build targets. In a hosted-web
   build of this tree the Register still opens on "Import a
   records pack to continue." The two largest workarounds
   (pack transport, W1; the working-state composite, W4)
   are therefore not behind the seam at all, and lifting the
   restriction inside this tree changes nothing for them.

3. **Two of the four boundary interfaces are dead in the
   app, and the third is bypassed.** `createAdapters` is
   called in `main.tsx` (published as `window.TrackerAdapters`)
   and by the ports, which take `.storage` only. No code
   outside `src/adapters/` calls `syncAuth`, `aiAssist`, or
   `assets` on the bundle; the Sync & Auth adapter's
   `syncState` and `getIdentityLabel` have no caller anywhere
   in `src/`. The media the app actually shows flows through
   the store's own asset cache and the pack import, not the
   AssetsAdapter. The boundary's table claims four thin edge
   interfaces; the app walks through one of them.

4. **The hosted side of the seam has no server in the
   tree.** `package.json` names `build:server` and
   `start:server` against a `server/` directory that is
   absent from the published tree. The hosted adapters call
   `/api/state`, `/api/assets`, and `/api/ai`; nothing in
   the tree serves them, and no `dist-hosted` artifact
   stands in the release set. The swap the boundary
   promises is buildable and not runnable from this tree
   (W10). Checkpoint-008's line carries the server form
   (server, api, migrations, per the Gemini critic's row
   17) and is the executed evidence the unrestricted form
   can be built; its served face stood unverifiable from
   the published set, so it is evidence of buildability,
   not of a standing deployment.

5. **Identity is the widest leak.** The seam's identity
   member is dead code (finding 3). The live identity is a
   free-text field typed on the home page ("Operator /
   EDIPI", `src/views/PacksPanel.tsx`), threaded as the
   `counter`, `author`, `receiver`, and `exporter` string
   parameters of the act layer (`src/api.ts`,
   `src/core/sessions.ts`), and baked into pack manifests
   and printed forms (the count sheet's COUNTER / EDIPI
   line). It leaks to surfaces, to contracts, and to data
   shapes at once: every record carries an unverifiable
   typed name where the unrestricted form carries an
   account.

**Counts.** Twelve inventory entries (W1 to W12). Isolated
behind the seam: W2 (snapshot persistence), W12 (the
offline prohibition set); W8 (AI assist) isolated at the
interface but dormant, no surface consuming either side;
W3 (the side store) isolated after its cure landed, with a
residual riding W1. Leaked: W1 (pack transport), W4 (the
working-state composite), W7 (operator identity), W9 (the
asset path's main line), and the procedure half of W5
(manual sync; its diff contract half is isolated). Not
seam failures: W6 (print-and-transcribe) stands on its own
as behavior, with only its held landing legs priced under
the standing SF filings; W10 is the seam's missing server
half; W11 (the Drive bundle channel) stands outside the
seam by construction.

## The inventory

Each entry states: the restriction it answers; its
unrestricted form (a hosted Postgres backend, accounts,
live sync); the seam verdict; and the price of the swap
where isolated, or the cure where it leaks.

### W1. Pack import and export as the register's transport

**Restriction.** No served store is reachable from the
artifact, and the `file://` form cannot fetch a sibling
file (the scanner allows zero `fetch(` in the offline
artifact). The register database therefore travels as a
user-carried zip: a records pack (SQLite bytes plus a
hash-verified `records-manifest.json`) imported through a
file picker, exported as the save act, with asset packs
and asset-delta packs carrying media the same way
(`src/core/store.ts`, `src/core/packio.ts`,
`src/views/PacksPanel.tsx`). No records-pack zip stands
in the published tree; packs stand only from the package
build (rebase record, deployment entry).

**Unrestricted form.** The register is served from
Postgres and the app opens on the served state; import and
export demote to what they are in the ERP class, an
interchange and backup form (staged import with row-level
rejection, IO-27; scoped export, IO-28), not the transport
of record. Checkpoint-008's line demonstrates the shape:
a Postgres store behind an API with pack-isolated writes
(critic row 17, code form confirmed, served face
unverifiable from the published set).

**Verdict: leaks, the widest in the build.** The
StorageAdapter seam never touches the register. Around
the file transport the design has grown load-bearing
apparatus that presumes it: the sentinel and lineage
machinery (each export mints a new pack identity with a
parent pointer and a lineage array), divergence detection
between pack lines, pack-gated surfaces (Register, Place,
and the sibling register surfaces open only on a pack;
the re-landed surfaces hydrate from fixtures and do not
read the pack at all), and the persistence contract's own
satisfaction form, which is a pack round trip (export,
cold rebuild, record present). Swapping the adapter
changes none of this.

**Cure.** The register-door cure, shared with W4: draw a
store port around the register's working state (corrected
boundary, §C1 below) whose offline implementation is the
pack and composite machinery as it stands, and whose
hosted implementation is the served API. Priced as a
programme of three to four lanes: the port and the offline
re-pointing; the hosted store leg against the `/state`
contract; a surface pass that de-gates the register
surfaces (pack standing becomes a state the offline form
reports, not the register's door).

### W2. Browser-local snapshot persistence and the restore leg

**Restriction.** A surface's acts (a tribunal count, a
matrix change, a closed scan run) have nowhere to persist
except the browser, because no server holds state.

**Unrestricted form.** Identical calls, hosted side:
`saveThroughAdapter` lands the same envelope on the
hosted adapter, the server holds it, and the load-on-mount
restore leg (`useSnapshotRestore`, reading through
`loadThroughAdapter`) restores from the served store. A
reload on any machine shows the same standing, which is
the point of the form.

**Verdict: isolated.** This is the seam working as
designed, and the restore cure proved it in the offline
direction: eleven ports persist and restore through the
one sanctioned path, the side store is deleted, and the
contract names the violation form in code
(`src/core/contracts/persistence.ts`). One data-shape
note, not a leak: the snapshot is a whole-surface state
envelope keyed per surface, a local-state shape. On a
server it works as written; it carries no per-record
granularity, so server-side query over surface acts waits
on those acts becoming records (W3's residual, W1's
cure), not on any change to this leg.

**Price of the swap.** The `/state` server leg (W10's
cure, shared) plus the hosted target admitted to the
release set. Surfaces unchanged; the price stands at one
backend act already priced at W10.

### W3. The side store (`eaf-wave-a-v1`) and its cure

**Restriction.** Doubly born: no served layer to write
to, and the pack could not carry the records, because
the decision and custody acts had no served form (the
SF2 wall). GC4's waveA behaviors (triage decisions,
custody events, turnover snapshots) were written to a
browser-local IndexedDB beside the records pack,
portable only as a separate JSON delta, invisible to
pack export.

**Unrestricted form.** The records are served records:
written by acts, read by any surface, carried by the
store of record. Checkpoint-009's tree carries the
record forms; its closures claim the satisfaction form
one proof higher than its published evidence stands
(critic rows 2, 4, 6, 7, 8, 10).

**Verdict: was the leak specimen; isolated after its
cure.** The rebase's wave 1 deleted the store and
re-based the records on `saveThroughAdapter`
(`src/core/waveA/packRecords.ts`); the persistence
contract names the database a violation on sight, and
the scanner enforces it (PERSIST-SIDESTORE). The
residual: waveA records ride adapter snapshots, not the
records pack, so the pack round trip still does not
carry them; their full unrestricted form rides W1's
cure, under which snapshots of record sets are a cache
form, not the record.

**Price.** Paid (wave 1, plus the contract and scanner
legs at step 4). Residual rides W1.

### W4. The working-state composite and sentinel discipline

**Restriction.** Browser storage is evictable,
substrate-variable, and on `file://` partly undefined,
and the working copy of the register database has
nowhere else to live. The design answers with a
composite store that probes OPFS, falls to IndexedDB,
falls to session memory, each member proven by a real
round trip at open (`src/core/workstate.ts`); a sentinel
written after the database bytes as the commit marker;
a `navigator.storage.persist()` request at the first
mutating act; and a storage-status surface that displays
the selected member, the declined members' reasons,
persisted standing, usage, and the guidance to avoid
private browsing (`src/core/store.ts`,
`src/views/PacksPanel.tsx`).

**Unrestricted form.** Dissolves. There is no working
copy to protect: the working state is a server session
against Postgres, the composite and the sentinel have no
object, and the storage-status surface has nothing to
report. Checkpoint-008's form (a served store with CAS
writes) carries no analog of any of it.

**Verdict: leaks, by standing outside the seam.** The
composite is a second, parallel seam, built for the main
store because the boundary's StorageAdapter was never
given the register. The store's restore, persist, and
divergence logic is written against the composite
directly, and a surface displays the composite's
internals to the operator as standing procedure. None
of it is reachable by swapping an adapter.

**Cure.** The same register-door cure as W1 (§C1): the
composite becomes the offline implementation's internal
machinery, invisible to surfaces; the storage-status
surface survives only as an offline-form state report
inside the Packs panel's successor, not as a standing
surface of the app.

### W5. Export-then-import as sync; the manual staging diff

**Restriction.** No shared served state: two machines'
work meets only as files, so sync is a person carrying an
export to another machine and a person merging the
difference. The offline sync adapter states it on its
face: `syncState` returns `MANUAL_REVIEW` unconditionally,
"export staging diff JSON/XLSX for manual merge"
(`src/adapters/offline-file/syncAuth.ts`). The apparatus
around it: the staging-diff workbook sheet
(`src/themes/g-c4-unified/io/xlsxWriter.ts`), the store's
divergence detection on import, and the Packs panel's
standing instruction that "the register's custodian
reconciles the two lines before either is built on."

**Unrestricted form.** The hosted sync adapter already
written: ETag compare-and-swap on save, and on conflict
the server returns its own staging diff for review
(`src/adapters/hosted-web/syncAuth.ts`,
`src/adapters/hosted-web/storage.ts`). Conflict becomes
a review of a field-level diff against one served state,
not a fork of two whole-database lineages.

**Verdict: mixed.** The diff contract is isolated:
`StagingDiffEnvelope` (`eaf-staging-diff-v1`) is shared
by both adapters unchanged, and survives the swap
intact; it is the boundary's best-designed member. The
procedure leaks: lineage forking, divergence warnings,
and custodian reconciliation are user-visible manual-merge
procedure written into the store and the Packs panel,
and they retire only when a served target is actually
built and the app is wired to the seam. Compounding it,
the SyncAuthAdapter interface is unconsumed (finding 3):
the contract stands ready and nothing calls it.

**Cure.** One lane, riding W1's cure: on hosted builds,
wire save paths through `syncState` so conflict arrives
as the server diff; retire the divergence procedure on
the hosted form (it remains the offline form's honest
standing, where two lines genuinely can fork).

### W6. Print-and-transcribe capture; the paper period

**Restriction, separated.** Two different things stand
here and the audit separates them. The governed paper
period is behavior, not workaround: the incumbent's own
hosted system carries a contingency paper procedure
(declaration, reserved identifier block, segregated
back-fit, closing reconciliation; downtime feature plan
D-1 to D-5), so a hosted tracker keeps it. What is
restriction-born is print-and-transcribe as the *only*
path: the count packet is printed because no served
system can be reached at the point of work (IO-23), the
handwriting is photographed and transcribed because
capture could not be live (IO-01, IO-13), and the
back-fit burden priced in D-4 is the cost of that
detour.

**Unrestricted form.** Capture is live at the point of
work: the phone capture surface against the served
register (IO-03's priced form), counts posting as they
are taken. Print demotes to the downtime instrument it
is in the incumbent: generated on a period's opening
(D-2), and transcription intake remains as the period's
back-fit door (D-4), narrower, not gone. The printable
count sheet already in the build
(`src/themes/g-c4-unified/io/PrintableCountSheet.tsx`)
is the D-2 artifact's ancestor in both worlds.

**Verdict: stands on its own; no seam cure.** The
behavior is not behind the adapter and should not be.
Its landing legs that wait (confirmed proposals held
where SF2, SF6, or SF8 acts do not exist, per D-4) price
under those standing filings, not under this boundary.

### W7. Operator identity as a typed field

**Restriction.** No accounts and no SSO on a government
PC; a signature needs a name and the system cannot know
it, so the operator types it.

**Unrestricted form.** Identity comes from the account
session (the boundary's own table names SSO for the
hosted side); every act is stamped from the session, the
typed field is gone, and the printed forms' signature
blocks stay, because a wet signature is behavior, not
workaround.

**Verdict: leaks to surfaces, contracts, and data
shapes.** The surface leak is the home-page field
itself. The contract leak is structural: the act layer's
signatures take the author as a free-text parameter
(`openCountSession(scope, counter)`,
`closeCountSession(sessionId, author, reason)`,
`recordReceipt(requisitionId, qty, receiver)`), so
authorship is an argument any caller supplies, in both
build targets. The data-shape leak is the deepest: the
typed string is written into records, pack manifests
(the `exporter` field), and print, unverifiable and
unrevocable, where the unrestricted form carries an
account reference a session can be held to. The seam's
own answer exists and is unused: `getIdentityLabel()`
stands on the SyncAuthAdapter with no caller (finding
3), returning a constant `"local-operator (EAF)"` on
the offline side, which names the gap exactly: the
offline form has no identity to label, so the app
invented one as a text field.

**Cure.** Route authorship through the identity port
(§C2): acts take no author argument; the store stamps
each act from the port at write time. Hosted builds
supply the session account; offline builds supply an
explicit local operator standing, marked local in the
record, so a typed name never again poses as a verified
one. Priced at one to two lanes: every act signature,
the manifest form, and the print forms change together,
which is what makes this the most expensive leak per
line in the inventory.

### W8. AI assist by copyable prompt and refpack

**Restriction.** The government artifact makes zero
network calls (scanner rule 2) and no approved in-app AI
service exists, so assistance is a prompt the operator
copies into an approved external chat session, with the
context carried out as an exported refpack zip
(`src/adapters/offline-file/aiAssist.ts`; boundary
table: `eaf-refpack-*.zip`).

**Unrestricted form.** The hosted adapter as written: a
BYOK proxy endpoint (`POST /ai`, server-gated by
`ENABLE_BYOK_AI`), `enabledByDefault: false` on both
sides (`src/adapters/hosted-web/aiAssist.ts`).

**Verdict: isolated at the interface, dormant in the
app.** The seam member is correctly drawn and the swap
needs nothing from it. But no surface consumes either
side: `requestAssist` has no caller outside the adapter,
so the workaround's live form today is a user procedure
with no app surface at all, and the unrestricted form
would arrive the same way unless a surface is built.

**Price of the swap.** The `/ai` leg of W10's server,
plus one consuming surface: one lane.

### W9. Asset delivery as user-carried zip packs

**Restriction.** The `file://` artifact cannot fetch
sibling files, so media travels as zips the user
carries: the asset pack and the asset-delta pack,
unpacked in memory against a manifest with per-entry
hashes (`src/adapters/offline-file/assets.ts`,
`store.loadAssetPack`).

**Unrestricted form.** HTTP or CDN fetch per asset path
against the same manifest (`HostedHttpAssetsAdapter`,
written and building).

**Verdict: isolated at the interface; leaks on the main
path.** The adapter's own leg swaps cleanly. But the
app's media does not flow through it: it flows through
`TrackerStore`'s asset cache fed by pack import, and
`loadZip` has no caller outside the adapter. As with W5
and W7, the boundary names the right port and the app's
main line walks around it. The manifest-and-hash form
itself is integrity discipline and stands on its own as
an interchange form in both worlds; what dissolves in
the unrestricted form is the user-carried transport,
not the manifest.

**Cure.** One lane: point the store's asset path at the
AssetsAdapter port, so the offline implementation is
the zip loader and the hosted implementation is the
fetch leg, and the pack import becomes the offline
form's intake rather than the app's only road.

### W10. The hosted side has no server in the tree

**Restriction.** None: this entry is not a workaround.
It is the seam's missing half, recorded here because
every "isolated" verdict above is conditional on it.

**State as found.** The hosted client contracts are
written as the adapters' expectations: `GET` and `PUT`
on `/state` with MOS and key parameters, `If-Match`
compare-and-swap, a 409 carrying a staging diff; an
assets manifest and byte routes under `/assets`; a
gated `/ai`. `package.json` promises the other half
(`build:server`, `start:server`) against a `server/`
directory the published tree does not contain, the same
absence form as checkpoint-002's named scanner (the
critic's historical section). No hosted artifact stands
in the release set, and the owner's Vercel deployment
of record is the offline artifact, which is why it
showed a pack-gated Register (rebase record, deployment
entry).

**Unrestricted form.** This entry is the unrestricted
form's price list: checkpoint-008's line demonstrates
it with a Postgres store, CAS writes, and pack-isolated
API routes (critic row 17), and stands as the existence
proof, with its served face unverifiable from the
published set as graded there.

**Verdict: the boundary as published is a one-sided
seam.** Client half isolated; server half absent.

**Cure.** Land the server in this tree implementing the
three contracts as the adapters already specify them,
over Postgres, with the pack-isolation and CAS semantics
the contracts carry. One backend act set. Until it
lands, the corrected boundary (§C5) makes the server
half a boundary obligation, so a future tree cannot
again ship the promise without the other half.

### W11. File and bundle channels as publication transport

**Restriction.** No shared served repo face between the
two build lines: the collaborator's only reach is
Google Drive, whose downloads cap at 10 MB (measured;
`gemini-release-channel.md`). Releases therefore travel
as git bundles partitioned at 8,000,000 bytes with
merge and split tools, a rolling manifest, and a
retention rule; the checkpoint folders and the handoff
zip are the same restriction in adjacent forms
(checkpoint-layout redesign, D9).

**Unrestricted form.** A served git remote both sides
clone and push: this side's own line already stands
there (the GitHub publication), and the channel persists
only for the Drive-only consumer. When the consumer's
reach changes, the channel dissolves without any build
act.

**Verdict: outside the seam by construction.** The
adapter boundary governs the app artifact, not programme
transport, and nothing in the app changes when this
dissolves. It stands in the inventory because it is the
same restriction in programme-level form, and because
its dissolution condition (a consumer-side reach change)
is the one entry no lane on this side can execute. No
cure priced; the checkpoint-layout redesign already
prices its consolidation into one checkpoint form.

### W12. The offline prohibition set, and build-time selection itself

**Restriction.** The government artifact must be
provably network-inert: ADAPTER-BOUNDARY rule 2 allows
the offline output zero `fetch(` calls, zero hosted
endpoint URLs or SDK imports, zero service worker
registrations, zero embedded keys, and the scanner
enforces it at source and artifact level.

**Evidence the seam leaked in reverse.** At step 4 the
inherited inline sql.js build carried `fetch(` text into
the offline artifact (the ARTIFACT-FETCH conviction):
hosted-side machinery bleeding into the offline artifact,
the opposite direction from every other entry. Cured at
wave 2 by the pinned inline build and the two Node
builtins marked external in `build.mjs`, ground stated
in the build file; CB-0 closed on the finalized build at
0 errors.

**Unrestricted form.** The prohibitions bind the offline
artifact only. The hosted artifact is a separate build
that must carry `fetch(`; its rule set is a different
one (authenticated endpoints, no embedded secrets beyond
the session's own). Nothing about lifting the
restriction relaxes the offline artifact, which is
correct: government copies in the field stay inert.

**Verdict: isolated, and the one leg with a gate that
has teeth.** Stated plainly because the corrected
boundary depends on it: selection is build-time, so
lifting the restriction never converts an artifact. It
substitutes a different artifact, at a different URL,
built for the other world. Any plan that prices a "mode
switch" on a deployed copy is priced on a form that
does not exist.

## The corrected boundary

The seam as it should be drawn, in contract form, so the
next build lands the workarounds behind it the first
time.

**C1. The register stands behind a store port.** The
register's working state (the database, its records, its
asset metadata) is addressed only through one store
port with two implementations: offline-file (the pack
import and export machinery and the working-state
composite, as they stand, as internal machinery of that
implementation) and hosted-web (the served API over
Postgres). Surfaces and acts take the store from the
port and name no substrate. Pack standing is a state the
offline implementation reports, never the register's
door: a surface that cannot open without a pack is a
defect against this clause in any build target.

**C2. Identity is supplied by the port, never typed into
an act.** Every act's author, counter, and receiver is
stamped by the store from an identity port at write
time: the session account on the hosted side; an
explicit local operator standing on the offline side,
marked local in the record. No act signature takes a
free-text author, and no manifest or record carries an
unmarked typed name as its authorship.

**C3. The snapshot contract stands as is.**
`saveThroughAdapter` and `loadThroughAdapter`, the
envelope form, and the side-store prohibition are the
boundary's proven members and carry forward unchanged;
snapshots of record sets are a cache form, and the
record itself lives behind C1's port.

**C4. The staging diff remains the conflict currency on
both sides.** `eaf-staging-diff-v1` is the one conflict
form: produced by a person merging files on the offline
side, returned by the server on a compare-and-swap
failure on the hosted side. Whole-lineage divergence is
an offline-form state; it cannot arise on the hosted
side, and no hosted surface carries a reconciliation
procedure for it.

**C5. A tree that ships a hosted client ships its
server.** The `/state`, `/assets`, and `/ai` contracts
the adapters specify are boundary obligations: the
server implementing them stands in the same tree, the
hosted artifact stands in the release set beside the
offline one, and the boundary gate checks both halves.
A boundary whose hosted side is client-only is a
finding, not a form.

**C6. Selection stays build-time, stated as artifact
substitution.** The offline artifact's prohibition set
is unchanged and scanner-enforced. No surface is written
against one target's assumptions (a pack gate, a typed
identity, a substrate name) in a way the other target
inherits; where the two forms genuinely differ, the
difference is an implementation fact reported as state,
in C1's and C2's forms.

*Publication: ADAPTER-AUDIT-2026-12-20.md, Drive Docs &
Specs and Reports & Audits, byte-identical to this home
copy, IDs recorded in
`webapp-loop/drive-publication-inventory.md`. Home copy:
`webapp-loop/adapter-audit.md`, registered in the tracker
repo's `tools/drive_sync.py` CORPUS_SET.*
