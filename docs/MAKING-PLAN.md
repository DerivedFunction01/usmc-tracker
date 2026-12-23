# Making Plan: Agnosticism Rules, the Scanner Suite, the Denylist, and the Build Sequence

## Findings first

1. **The product's name and the programme's name have been
   conflated, and the conflation is a defect class, not a
   wording preference.** The repository is usmc-tracker. The
   application it carries is a population-agnostic inventory
   application. Programme documents, checkpoint names this
   side has issued, and working vocabulary across the
   programme repeatedly name the product for one population
   it serves. Every such naming teaches the next builder,
   human or agent, that the machinery belongs to that
   population, and machinery built under that belief comes
   out specific: a title hardcoded to one population's
   operations name stood in the shell of both lines until it
   was cured by hand (correction plan CP-02). Naming is
   therefore build law in this plan, enforced mechanically,
   not a style note.

2. **The second population is the generality device, and it
   is already built.** The Motor T pack was built to force
   the application not to be specific: a second population
   standing in the product, in the same forms as the first,
   makes population-specific machinery fail visibly instead
   of passing silently. This is the same discipline that
   made the workhorse machinery and the spec-driven starter
   agnostic: the machinery carries no instance's specifics,
   and an instance enters only as data. The EAF pack and the
   Motor T pack stand in the same standing under this plan:
   each is a pack, neither is privileged in code, in docs,
   or in defaults beyond a default-pack choice carried as
   data. A plan that priced the two packs differently would
   reintroduce the specificity the second pack exists to
   prevent.

3. **The enforcement instrument this programme has is the
   wrong shape, on read evidence.** The tracker's scanner,
   `scripts/scan_eaf_constraints.py`, is one file of 266
   lines carrying 16 rule codes and standing at 1,214 checks
   on the current tree. It grew by accretion: boundary rules,
   artifact rules, persistence rules, and pack discipline
   share one script, one verdict, and one count, so a
   failure names a monolith, not a class, and a class cannot
   be adopted, retired, or priced on its own. The reference
   form, read at the source in both reference repos, is a
   suite: many small single-purpose scanners, each named for
   the one class it convicts, each reporting its own verdict
   and its own population, composed under one gate runner
   whose verdict is the conjunction of its legs. The starter
   carries 26 registered scanners behind one registry and
   one runner (`backend/foundation/scanners/registry.py`,
   `backend/foundation/checks/runner.py`); Steam's gate
   carries 20 scan legs of the same form under one entry
   (`tools/gate/check.mjs` in steampower-v1-only), each leg a
   standalone file in `tools/gate/` with its rule, its
   population, and its limits stated in its own header. The
   monolith is not what either reference builds, and it is
   not what this plan builds.

4. **The monolith also hardcodes the populations it
   protects.** Inside `scan_eaf_constraints.py`, the pack
   discipline section carries a literal table of the two
   populations and their expected identifiers, and a literal
   list of excluded photo identifiers. An instrument for
   agnosticism that names the populations in its own code
   teaches the same lesson as the hardcoded title, one level
   down. Under this plan the suite derives its populations
   from the packs standing in the tree and from the pack
   registry, and the excluded-identifier set is provisioned
   data, never instrument code.

5. **Python stands in the repo only as tooling, and the end
   state is its removal.** The tracked tree at `da4523b`
   carries 13 Python files, all tooling: the contract
   scanner, the three release-channel tools, two pack
   utilities, one verification script, one pack-build prep
   script, and five heritage scripts from the GC4 v1.1
   assembly. The application, its build, its check, and all
   fifteen harnesses already run on Node. One leg is worse
   than the count suggests: `tools/prep.py` builds a pack's
   base database by importing the retired repository's
   Python importer and derivation package, so the pack build
   path stands on a Python interpreter and on a cross-repo
   dependency at once. Removal is therefore a priced end
   state of this plan, in three classes (port, retire,
   individually priced), closed by a census proof and held
   thereafter by a scanner in the suite itself.

6. **The architecture the rules protect is already
   written.** The adapter audit's corrected boundary
   (C1 to C6) states the form: the register behind one store
   port with two implementations, identity stamped by the
   port and never typed into an act, the snapshot contract
   standing as proven, the staging diff as the one conflict
   currency, a tree that ships a hosted client shipping its
   server in the same tree, and build-time selection stated
   as artifact substitution. What the boundary lacks is
   mechanical enforcement for most of its clauses: C3's
   snapshot contract and the offline prohibition set are
   scanner-enforced today through the monolith; C1, C2, C5,
   and C6 stand as prose. The suite in this plan carries a
   contract class whose scanners are those clauses made
   checkable.

7. **The denylist discipline is settled and the tracker
   repo does not yet carry it.** The standing form, from the
   starter's checks documentation and Steam's gate leg read
   at the source: personal and instance literals live in an
   untracked plain-text file, provisioned per repo through
   `STARTER_DENYLIST_FILE` or the default
   `var/config/denylist.txt`; findings print the rule, the
   path, the line, and the category, never the literal and
   never the line's content; the list file itself is never
   scanned. Steam's leg adds the form this plan adopts: the
   leg refuses loudly when no list resolves, because a
   silent green over an unprovisioned list is the defect the
   leg exists to close. For this repo the absence of a
   provisioned list is a gate error, stated in the plan as
   law, not as a configuration default.

8. **The docs the repo carries do not yet include the
   rules' home or the suite's index.** The tree carries
   `docs/ADAPTER-BOUNDARY.md` and `docs/REPO-LAYOUT.md`. It
   carries no agnosticism rules document, no scanner
   registry, and no pack contract. The starter's form puts
   the registry in the checks documentation as a table (one
   line per scanner: the rule in one line), and a scanner
   lands as a quartet: the module, its registry entry, its
   mirror test, and its registry line. This plan adopts that
   form for the tracker's docs set.

## Decisions

- **D1. Agnosticism is build law, stated as rules R1 to
  R7 in §1, and enforced by the scanner suite in §2.** A
  rule with no scanner and no named manual leg is not
  adopted into the rules set; each rule names its
  enforcement at the point it is stated.
- **D2. The suite replaces the monolith by
  decomposition.** The monolith's check families are
  redistributed into named per-class JavaScript scanners in
  the reference form (one scanner, one class, its own
  verdict, its own population statement, its own
  self-test), composed under one gate runner in the repo's
  Node toolchain. No single JavaScript file recreates the
  monolith, and where the monolith mixed classes inside one
  check the decomposition names the split. The port's
  acceptance is arithmetic: the suite's check total over
  the same tree reconciles to the monolith's 1,214, family
  by family, before the Python form retires.
- **D3. The implementation language of the repo's
  machinery is JavaScript on the repo's own Node
  toolchain, and Python's end state in the repo is
  removal.** No Python interpreter stands in any gate,
  build, or release path this plan describes. The removal
  is specified in §4 in three classes with every file
  named, and its terminal step is a census proof (zero
  Python files in the tracked tree) held by a scanner in
  the suite. The scope is the repo's own machinery:
  scanners, build, harnesses, release and channel tools,
  and pack tooling the repo carries. Research-side tooling
  that lives outside the repo (the Drive sync, census, and
  publication scripts in the research home and the retired
  repository) is out of this plan's scope and keeps its own
  standing; the plan claims no wider migration than it
  prices.
- **D4. The denylist is the mechanical backstop, in the
  form §3 states.** Classes, provisioning, the
  refuse-loudly absence rule, and the cure form are law
  under this plan; literals appear nowhere in the plan, in
  the registry, or in any tracked file.
- **D5. The docs set in §5 is the repo's documentation
  contract.** Each document owns one subject; a fact a
  module owns is pointed at, never restated.
- **D6. This plan and the correction plan divide the work
  by kind.** The correction plan grades flagged components
  and sequences their correction; this plan makes the
  rules, the instruments, and the docs that grading and
  correction consume. The interface is stated in §6: which
  correction passes wait on which scanners, and which
  proceed without them.

## 1. The agnosticism rules

The product is a population-agnostic inventory
application. A population is a body of inventory data with
its own register, locations, and provenance: it enters the
product as a pack and as data, and in no other form.

- **R1. Populations enter as packs and data only.** No
  code path, component, derivation, or document in the
  tracked tree names a population, a population's
  facilities, a population's register, or a population's
  personnel as a literal, a branch, a default, or a special
  case. Enforcement: the specificity scanners in §2.2, and
  the denylist backstop in §3 for the identifier classes
  shapes cannot carry.
- **R2. The two-population proof is the standing test.**
  The application is proven against the packs standing in
  the tree, both of them, in every gate that exercises
  population-shaped behavior. The acceptance form for any
  change to population-shaped machinery is the third-
  population test: a further population, carried as a
  reference fixture pack, is addable with zero code change,
  its addition touching pack data and the pack registry
  only. A change that cannot pass the third-population test
  is specific by construction, whatever its other merits.
  Enforcement: the two-population gate leg in §6.3, with
  the fixture pack standing as test data under the
  programme's fixture discipline.
- **R3. Naming carries the generic name.** The repository
  is usmc-tracker; the product's name in its shell, its
  documents, and its releases is the generic product name
  the pack registry carries. A population's name appears
  only inside that population's own pack: in its data, its
  manifest, and its provenance statements. A document that
  names the product for one population is an instance of
  the specificity defect, in programme documents as in
  tracked ones. Enforcement: the naming scanner in §2.2
  over tracked content, and the priced naming correction
  in §5.5 over programme documents and this side's release
  form.
- **R4. Neither pack is privileged.** The Motor T pack's
  role is the forcing device: its standing in the product
  is what makes specificity fail loudly. The EAF pack
  stands in the same standing. Neither pack's content,
  counts, or vocabulary appears in code, in the suite's
  instruments, or in documentation examples, except inside
  its own pack and in records that report on that pack as
  their subject. Enforcement: the specificity scanners,
  whose own populations are derived under R6.
- **R5. A default is data.** Where the product opens on a
  population, the choice is a stated default-pack value in
  the pack registry or the serving configuration, changeable
  without a code change, and the face that opens states the
  loaded pack as served state. No code branch selects
  behavior by population identity. Enforcement: the
  default-as-data scanner in §2.2 (population-identity
  comparisons and population-keyed branches in source) and
  the identity provenance leg in §2.5.
- **R6. Instruments derive their populations.** A scanner
  that checks pack discipline reads the packs standing in
  the tree and the pack registry; it carries no population
  table of its own. An instrument that must name a
  population to check it is itself a finding under R1.
  Enforcement: the suite's form rules in §2.0, checked at
  each scanner's adoption review and by the specificity
  suite run over the suite's own tree.
- **R7. Stand-ins carry their nature.** A stand-in,
  proxy, or stand-in value stands where its face carries
  its nature in the data's own provenance terms; the
  defect class is presentation, a stand-in presented as the
  measured or real thing. This is the owner's stand-in rule
  as the correction plan states it, carried here as build
  law because the pack contract (§5.3) is where provenance
  fields are defined. Enforcement: the stand-in carriage
  scanner in §2.5 (field presence and face citation), with
  the presentation judgement itself graded in the
  correction plan's passes.


## 2. The scanner suite

### 2.0 The suite's form

The suite follows the reference form read at the source,
in both repos, without variation in its load-bearing
parts:

- **One scanner, one class.** Each scanner is a standalone
  JavaScript file under `tools/gate/`, named for the class
  it convicts, exposed as a `scan:<name>` script. Its
  header states its rule, the population it reads, and what
  it cannot prove, in the form Steam's gate files carry.
  A scanner that grows a second class is decomposed, not
  extended; the file-length discipline in §2.6 binds the
  gate's own files first.
- **One runner, a conjunction verdict.** `tools/gate/
  check.mjs` is the gate of record: a parse guard over the
  gate modules first (a gate module that does not parse
  refuses the gate, in Steam's form), then every leg runs
  (typecheck, lint, the scanner suite, the harnesses, both
  build targets), each leg reporting its own verdict line,
  and the gate's exit is the conjunction. No leg's green is
  blended into another's, and a partial run is a scoped
  leg named as such, never the gate.
- **Per-scanner verdicts with populations.** Each scanner
  prints its name, the population it scanned (files, lines,
  checks, as its class counts them), its findings as rule,
  path, and line, and its own verdict. Severities are the
  starter's two: error fails the gate; notice prints and
  never fails, and never passes silently.
- **Populations are derived, never declared.** A scanner's
  population comes from the tree (tracked files where git
  answers, the pack registry where packs are its subject),
  never from a list a folder or package maintains. A
  scanner whose population cannot be derived does not
  stand.
- **Every scanner carries a self-test.** In Steam's form:
  a `--self-test` run against a seeded negative fixture tree
  seeded with its defect class, asserting the class is
  flagged and a clean tree is empty. A scanner that cannot
  produce its measurement has not run.
- **A scanner lands as a quartet.** The module, its entry
  in the runner's ordered registry, its self-test, and its
  line in the registry document (§5.2), in one change, in
  the starter's quartet form. The registry document is the
  suite's index: scanner, class convicted, origin, and
  count where the class counts checks.
- **Findings never print what they convict.** Where a
  scanner's class is a literal class (the denylist,
  identifier shapes), findings print the rule, the path,
  the line, and the category only.

### 2.1 The decomposition of the standing scanner

The monolith's 16 rule codes redistribute as follows.
Counts are established scanner by scanner at the port's
proof run and recorded in the registry; the suite's total
over the tree at `da4523b` reconciles to the monolith's
1,214 as the port's acceptance (D2). Two splits are named
where the monolith mixed classes inside one check.

| Monolith rule | Scanner | Note |
| --- | --- | --- |
| OFFLINE-FETCH | offline-fetch | Source level, outside the hosted adapter |
| HOSTED-SDK | hosted-sdk | Source level |
| OFFLINE-SW | service-worker | Source level |
| EMBEDDED-KEY | embedded-key | Source level |
| RUNTIME-SNIFF | runtime-sniff | Adapter tree; build-time selection only |
| ARTIFACT-FETCH | artifact-fetch | Artifact level |
| ARTIFACT-SW | artifact-service-worker | Artifact level |
| ARTIFACT-URL | artifact-url | Artifact level, documentation hosts excepted |
| ARTIFACT-KEY | artifact-key | Artifact level |
| PERSIST-SIDESTORE | persist-sidestore | C3's enforcement; the sanctioned path only |
| PACK-MANIFEST | pack-manifest | Presence and schema of each standing pack's manifest |
| PACK-MOS | pack-namespace | Per-namespace isolation; populations derived under R6 |
| PACK-INDEX | pack-index | Asset-index integrity: bytes and hash per entry |
| PACK-INDEX (count half) | manifest-count | Split: entry_count against the pack's files is a distinct class from index integrity |
| PACK-PAR12 | pack-form | Layout prohibitions on pack content; PAR-12 is the standing member |
| PACK-PROVENANCE-CLEAN | pack-provenance-clean | No unverified placeholder rows in a pack of record |
| PACK-PRIVACY | pack-privacy | Excluded identifiers nowhere in source, packs, or artifact; the identifier set is provisioned under R6, not coded in the scanner |

Seventeen scanners from sixteen rule codes. The
decomposition also cures finding 4 inside the instrument:
the monolith's literal population table does not survive
into any successor; pack-namespace and pack-manifest read
the packs standing in the tree.

### 2.2 Specificity scanners

The class this plan exists for. All five are new except
where an origin is named; all five run over tracked
content, with populations stated per scanner.

- **population-literals.** Rule: no population's name,
  facility names, register identifiers, or unit vocabulary
  as literals in source or tracked documents, outside the
  population's own pack and records whose stated subject is
  that pack. Evidence: tracked text and source; the
  vocabulary is derived from the pack registry and the
  packs' manifests at run time (R6), so a third population
  extends the scanner by arriving, not by an edit.
  Verdict: per-line findings. Origin: new.
- **hardcoded-identity.** Rule: an identity string the
  shell or a surface renders (product title, surface
  titles, population statements) is derived from the loaded
  pack or the product name record, never a literal in a
  component. Evidence: source census over shell and surface
  components for identity-bearing literals, read against
  the derivation points the pack contract names. The type
  specimen is the shell title literal the correction plan
  convicts at CP-02 and the divergence register at DV-023.
  Verdict: per-occurrence findings. Origin: new.
- **programme-vocabulary.** Rule: the product tree names
  no programme machinery: no other repository's name, no
  lineage, checkpoint, round, or lane vocabulary, no
  programme document names. Evidence: tracked code, with
  documents and data outside the leg's population except
  where a tracked doc is a product doc. Origin: adapted
  from the starter's portability scanner and its
  repository-set provisioning (`STARTER_REPO_SET_FILE`,
  the declared-carrier exception carried in the same form).
- **identifier-shapes.** Rule: no credential-shaped,
  token-shaped, or person-identifier-shaped literals in
  tracked content, the personnel-identifier shape the
  programme's own record classes carry included as a
  shape. Evidence: tracked text. Origin: adapted from the
  starter's literal scanner, extended by the programme's
  shapes. Findings print the shape class only.
- **default-as-data.** Rule: no comparison, map key, or
  branch in source selects behavior by population identity;
  a default population is a registry or configuration
  value. Evidence: source census over population-identity
  expressions, the population set derived under R6.
  Verdict: per-occurrence findings. Origin: new. Its first
  convicted instance is the monolith's own population
  table, cured by the decomposition in §2.1 rather than by
  this scanner, and recorded here so the class carries its
  specimen.

### 2.3 Contract scanners

The corrected boundary's clauses (adapter audit, C1 to
C6) made checkable. C3 stands enforced through
persist-sidestore (§2.1); the staging diff's form (C4) and
the remaining clauses take the scanners below.

- **store-port-boundary** (C1). Rule: surfaces and acts
  address the register only through the store port;
  substrate vocabulary and machinery (pack file machinery,
  browser storage, database drivers) appear only inside
  the port's two implementations. Evidence: import and
  identifier census over source, the port's homes declared
  in the boundary document. Origin: adapted from the
  starter's port_boundary and layers scanners and Steam's
  port-boundary leg, re-pointed at this seam.
- **identity-stamp** (C2). Rule: no act signature carries
  a free-text author, counter, receiver, or exporter
  parameter; authorship on a record traces to the port's
  stamp. Evidence: source census over the act layer and
  the record constructors. Origin: new. The typed operator
  field the audit names as the widest leak is its type
  specimen.
- **server-presence** (C5). Rule: a tree whose build names
  a hosted target carries, in the same tree, the server
  implementing the boundary's contracts, and both
  artifacts stand in the release set. Evidence: the tree,
  the build's target set, and the release manifest.
  Origin: new.
- **target-assumption** (C6). Rule: no surface is written
  against one target's assumptions in a form the other
  target inherits; the standing specimen class is a surface
  that cannot open without a pack in a build whose port
  serves the register. Evidence: mechanical in part (the
  import-gate component census, substrate reads outside
  the port), with the residual judgement named manual and
  graded in the correction plan's P-10. Origin: new,
  partially mechanized.
- **adapter-mirror.** Rule: every implementation of a
  boundary interface defines the interface's whole method
  set, read from the interface itself. Evidence: the
  adapter tree against the interface definitions. Origin:
  adapted from Steam's adapter-mirror leg and the
  starter's adapter_mirror scanner, re-pointed at the
  boundary's interfaces.
- **adapter-call-census.** Rule: none; this is a census,
  notice severity. It reports which boundary interfaces
  have callers outside the adapter tree, per build, so a
  dead interface is a standing fact in every gate run
  rather than an audit discovery. Its output feeds the
  correction plan's P-10. Origin: new.
- **staging-diff-form** (C4). Rule: the one conflict
  envelope form is the only conflict form any code
  produces or consumes; a second form, under any name, is
  a finding. Evidence: source census over the envelope's
  producers and consumers on both targets. Origin: new.


### 2.4 Shell and apparatus scanners

The adopted harsh UI critic's census legs, in mechanical
form where a leg can be mechanized, in the starter's
rendered-leg form: the legs read the built, served page,
run through one committed shard invocation against a route
census, and each carries a capability test (a page seeded
with its defect class flagged; a clean page empty). A leg
that cannot produce its measurement has not run, and a
drive that reaches no rendered surface reports a drive
failure, never a pass.

Mechanized census scanners, each adapted from the named
critic leg:

- **nav-form** (navigation architecture). One primary
  navigation region per rendered mode; the nav container
  carries no horizontal scroll at the contract widths
  (390, 768, 1440); item counts against the published bars
  for the form in use. This is the mechanical form of the
  owner's navigation rulings as the home-defect register
  records them: no chip strip, wrapped or scrolling, at
  any width.
- **chrome-membership** (chrome membership). The
  persistent chrome inventory classifies against the fixed
  global set (identity, primary navigation, search, one
  create act, the utility set); no settings control renders
  before a settings surface opens; the chrome is identical
  across two sections modulo the active indicator and the
  title. The mode-switch leg's mechanical subset (the
  chrome tree identical across modes) rides this scanner;
  the mode's purpose judgement stays manual.
- **component-roles** (component roles, partial). The
  DOM-checkable subset: a chip or tab serving as primary
  navigation; a badge taking an interaction; a pill
  standing outside the closed badge set. The role
  classification of chips inside content, which requires
  exercising each one, stays with the critic's rendered
  review and is named manual here.
- **duplicate-labels** (duplicate labels). Identical
  accessible names naming different destinations or
  actions within one menu, sheet, or page, listed whole,
  not sampled.
- **header-actions** (header actions). No full-size button
  sharing a line with a section or page header, measured
  geometrically at the contract widths.

Rendered sweep legs, adapted from the starter's rendered
set in `docs/checks.md`: **axe** (WCAG 2.2 AA over the
route census, zero critical or serious per route, width,
and appearance), **geometry** (no horizontal overflow, no
obscured element, target floors), **truncation**
(rendered text against its full text under ellipsis, clip,
and line-clamp, per viewport class, never pooled),
**block-separation** (sibling block gaps against the
section-gap token), **page-growth** (document height
before and after a covered control opens, the overlay
form asserted positively), **dead-click** (every visible
enabled control in the declared landmarks clicked for real,
an observable effect required), and **parity** (where an
approved design reference exists, pixel-diffed against it,
references never auto-updated).

Named manual, and not mechanized under this plan: the
anchor legs (a surface's anchor is named from the project
record or its class's governor; UNANCHORED and DIVERGENT
are filings for a ruling, not scanner verdicts), persona
journeys and interaction cost, the irreversibility audit
(adopted as a periodic manual practice in the starter's
misclick-audit form), and every entailment judgement. The
registry (§5.2) records these as manual legs beside the
scanners, so a gate green is never read as covering them:
each instrument's enumeration boundary stands on the
registry's face.

### 2.5 Data and provenance scanners

- **register-drift.** Rule: pack contents and the counts
  the application serves agree with the register of
  record (the register lock and the register-snapshot
  branches), by class and in total; a divergence is an
  error, cured at the source of record, never by editing
  the derived side. Evidence: the lock, the packs, the
  snapshot tips. Origin: adapted from Steam's
  catalog-drift leg. The register's counts live in the
  lock; the plan points at the lock and states no count of
  its own.
- **stand-in-carriage** (R7). Rule: every row class and
  asset class that carries stand-in values carries the
  provenance fields the pack contract (§5.3) defines, and
  no pack of record stands with its provenance fields
  unpopulated. Evidence: pack data against the contract's
  field set. The presentation half (a face claiming
  measured standing for a stand-in) is graded by
  provenance-diff below and by the correction plan's P-09;
  this scanner convicts the missing carriage, not the
  claim. Origin: new.
- **provenance-diff.** Rule: a rendered identity string or
  served record with no served counterpart is a finding;
  the product title, surface titles, and population
  statements are compared against the served payload and
  the pack record. Evidence: the payload diff, in the
  critic's provenance form, since a hardcoded string and a
  served string render identically. Origin: adapted from
  the critic's provenance census leg, mechanized as a
  rendered leg.
- **manifest-identity.** Rule: a release's in-tree
  manifest, its folder manifest, and its artifact set
  agree: self-entries recomputed, artifact hashes
  re-derived, the supersedes chain intact. Evidence: the
  release set itself. Origin: new. Its type specimens are
  the false in-tree self-entry the first blind-critic pass
  convicted and the unmatched archive digest standing at
  DV-024.
- **privacy-gate-counted.** Rule: a checkpoint's manifest
  carries the privacy gate as counted fields (excluded-
  identifier hits by identifier, PII hits by class, photo
  bytes, the layout-prohibition count), each with its
  scanner and report pointer, and the pass rule is
  arithmetic: any counted field above zero fails
  publication, whatever any other section says. Evidence:
  the release tree, counted by pack-privacy and the
  identifier and shape scanners, in the manifest schema v2
  form the checkpoint-layout redesign specifies. Origin:
  new, as a release-scoped composition of standing
  scanners.

### 2.6 Hygiene scanners

Adapted from the reference gates, binding the repo's own
growth in the forms the references proved:

- **file-length.** No tracked source file over the cap
  the scanner's constant sets; the creep band below the
  cap lists every run, and a band file grown past its
  recorded count is a finding. Origin: Steam's file-length
  leg, itself the starter's length scanner in gate form.
  The gate's own scanner files are in its first
  population.
- **folder-density.** No directory over the direct-child
  file cap (15, with the creep band at 10, in Steam's
  adopted numbers); band entries recorded in a register
  that can only shrink. Origin: Steam's directory-density
  leg, the starter's folder_density in the same form.
- **dead-classes.** A class name referenced but undefined,
  or defined but unreferenced, is a finding. Origin:
  Steam's dead-classes leg. Its first test case is the
  dead navigation class the Lane E fold struck by hand.
- **prose-length.** Docstring and comment caps. Origin:
  the starter's prose_length scanner, in the form of
  Steam's prose-length leg.
- **time-ownership.** Date and time derivations live in
  the one home module the registry names; foreign calendar
  machinery outside it is a finding. Origin: Steam's
  time-ownership leg and the starter's time_ownership
  scanner, giving the programme's one-date-helper rule its
  mechanical form.
- **tracking.** No tracked files under `var/`; runtime
  state is untracked by construction. Origin: the
  starter's tracking scanner. Its adoption census names
  the release channel's state files explicitly, since the
  channel's state of record currently stands in `var/`.
- **restatement** and **value-source.** No rule restated
  across tracked documents, and no document restating a
  fact a module owns; the docs set in §5 is their first
  population. Origin: the starter's scanners of those
  names.
- **python-absence.** A tracked Python file is an error.
  This scanner lands with §4's terminal step and holds the
  removal thereafter. Origin: new.

### 2.7 The suite as counted

Fifty-five named scanners and rendered legs: 17 by
decomposition of the standing scanner (§2.1), 5
specificity (§2.2), 7 contract (§2.3), 12 shell and
apparatus (§2.4: 5 mechanized census scanners and 7
rendered legs), 5 data and provenance (§2.5), and 9
hygiene (§2.6), plus the denylist leg specified in §3,
which stands in the registry as the suite's backstop
member. By origin: 17 existing in decomposed form, 26
adapted from a named starter, Steam, or critic source, 12
new, and the denylist leg adapted from Steam's leg over
the starter's provisioning form. Manual legs are recorded
in the registry beside the scanners (§2.4), outside the
count.


Continued in [MAKING-PLAN-PART2.md](MAKING-PLAN-PART2.md) (Sections 3 onward).
