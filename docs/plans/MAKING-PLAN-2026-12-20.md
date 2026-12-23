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
   `docs/governance/ADAPTER-BOUNDARY.md` and `docs/REPO-LAYOUT.md`. It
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
  fixture pack, is addable with zero code change,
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
  proxy, or synthetic value stands where its face carries
  its nature in the data's own provenance terms; the
  defect class is presentation, a stand-in presented as the
  measured or real thing. This is the owner's stand-in rule
  as the correction plan states it, carried here as build
  law because the pack contract (§5.3) is where provenance
  fields are defined. Enforcement: the stand-in carriage
  scanner in §2.5 (field presence and face citation), with
  the presentation judgement itself graded in the
  correction plan's passes. Amendment (2026-12-22): the
  fixture-label ruling (loop plan §5D) strikes
  "synthetic" from this rule's provenance terms; a
  stand-in's nature is carried in the data's structural
  provenance classes, and no value presents itself under
  synthetic, fictional, or fake.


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
  a `--self-test` run against a fixture tree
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
| PACK-SYNTHETIC | pack-synthetic | No synthetic rows in a pack of record |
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
misclick-audit form), the comment-prose review (§2.6:
whether a standing comment carries what the code cannot
say), and every entailment judgement. The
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
  the false in-tree self-entry the first Gemini-critic pass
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
- **comment-prose.** Rule: a comment carries only what
  the code cannot say (a contract, a provenance, a
  non-obvious constraint); a comment that restates the
  code, narrates the architecture, names a dropped form,
  or records history is a finding. prose-length caps a
  comment's length; this scanner convicts its content
  classes, and the two are distinct legs. Mechanized
  subset: comments naming a dropped form, checked
  against the dropped-form name set the registry
  document (§5.2) carries as data (surfaces, modes, and
  classes that no longer render, as the register
  records them); comments standing in or heading a
  stylesheet rule block whose selectors are dead, read
  jointly with dead-classes; prose markers (version
  and build-generation strings, phase and lane tags,
  dated and checkpoint references); and a per-file
  comment-share census at notice severity. The
  judgement remainder (whether a standing comment
  carries a contract, a provenance, or a constraint,
  against restating the code or narrating the
  architecture) is not mechanized: it is a manual leg,
  comment-prose review, recorded in the registry
  beside this scanner in §2.4's manual form, and the
  correction plan's class CC-1 carries its verdict
  form. Origin: new; its marker mechanics are adapted
  from the starter's prose_length scanner and Steam's
  prose-length leg, read at the source, neither of
  which convicts content classes. Type specimens: the
  three stylesheet comments the home-defect fold
  struck for naming dropped forms, and the comment the
  Lane E critic found standing over the dead
  navigation class.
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

Fifty-six named scanners and rendered legs: 17 by
decomposition of the standing scanner (§2.1), 5
specificity (§2.2), 7 contract (§2.3), 12 shell and
apparatus (§2.4: 5 mechanized census scanners and 7
rendered legs), 5 data and provenance (§2.5), and 10
hygiene (§2.6), plus the denylist leg specified in §3,
which stands in the registry as the suite's backstop
member. By origin: 17 existing in decomposed form, 26
adapted from a named starter, Steam, or critic source, 13
new, and the denylist leg adapted from Steam's leg over
the starter's provisioning form. Manual legs are recorded
in the registry beside the scanners (§2.4), outside the
count.

## 3. The denylist

The denylist is the suite's mechanical backstop: the
classes shapes cannot carry, convicted by literal, under
provisioning that keeps the literals out of the tree.

**Classes.** The list carries literals in three classes,
named here as classes only, with no literal appearing in
this plan or in any tracked file:

1. Personal-identifying literals: names, mailboxes, and
   issued personal identifiers of the people the programme
   touches.
2. Instance specifics: the live unit's and the live
   programme's own identifiers, handles, and record
   specimens drawn from actual work.
3. Population-of-record specifics: real register content
   specific enough to fingerprint live work, beyond what
   the packs of record themselves carry as data of record.

**Provisioning.** The list is a plain-text file, one
literal per line, untracked, planted per repo through the
standing mechanism: the file named by
`STARTER_DENYLIST_FILE` wins and never falls back; absent
that variable, `var/config/denylist.txt` under the repo
root applies when present. Venue gate jobs plant the list
into the clone and export the variable. The list file
itself is never scanned, and no tracked file, fixture,
test, or document carries a literal, reconstructs one by
string work, or names the file's contents.

**The leg.** The denylist leg is a member of the suite
under §2.0's form, with Steam's refusal rule adopted: when
no list resolves, when the named file cannot be read, or
when the resolved list carries no literals, the leg
refuses loudly and the gate fails. For this repo, absence
is a gate error, never a silent green. The leg states its
population in its own log (list source and literal count,
files and lines scanned), and its findings print the rule,
the path, the line, and the category only.

**The cure form for a hit.** A hit is cured by class, not
by the literal: the content is re-homed to untracked state
where it is a source of record, and the tracked copy is
regenerated from the fixed fixture set, never
snapshotted from the running system. A tracked file whose
content derives from live state is the defect, whatever
its filename. History is rewritten once, against the
class, after the inflow stops; the denylist remains the
mechanical backstop for the literal classes only, and no
literal list bounds the class the cure names.


## 4. The Python removal

The end state is removal (D3): no Python file tracked in
the repo, and no Python interpreter in any gate, build, or
release path. The census at `da4523b` is 13 files, all
tooling, in three classes.

**Class 1, port to JavaScript, the function is needed:**

- `scripts/scan_eaf_constraints.py`, the contract scanner.
  Ported as the decomposition in §2.1, never as a
  transliteration: 17 named scanners whose total reconciles
  to its 1,214 checks over the same tree. Acceptance is the
  reconciliation, run over `da4523b` or its successor at
  proof time, with the Python form retiring only when the
  suite stands at count parity and 0 errors on the same
  tree the Python form passes.
- `tools/release_bundle.py`, `tools/merge_release.py`,
  `tools/split_release.py`, the release channel. The
  checkpoint form depends on this channel: partitioned
  bundle parts under the channel's ceiling, per-part and
  whole-bundle SHA-256, the rolling manifest updated in
  place, retirement in the standing form. Ported to
  JavaScript at that contract; acceptance is a checkpoint
  published end to end through the JavaScript form and
  verified against the manifest discipline the Python form
  established, after which the Python trio retires.

**Class 2, retire outright, the function was assembly
heritage:** the five GC4 v1.1 scripts,
`scripts/patch_gc4_v1_1.py`,
`scripts/patch_register_inspector.py`,
`scripts/package_gc4_v1_1_bundle.py`,
`scripts/run_static_gates_gc4_v1_1.py`, and
`scripts/setup_gc4_v1_1.py`. These are one-build assembly
instruments from the GC4 v1.1 construction (their gate
runner carries a hardcoded working directory from that
build). They are deleted, not ported; nothing in the
standing build, gate, or release path calls them, and
their evidentiary content stands in the records that
consumed them.

**Class 3, priced individually on their evidence:**

- `tools/prep.py`: **port, and it is the removal's largest
  single item.** On its own header's evidence, prep builds
  a population's base database with the Python importer and
  dumps the derivations the static app serves, importing
  the importer and derivation package from the retired
  repository's tree. Its port is therefore the importer and
  derivation translation to JavaScript, a step the
  programme already names in its own right, and it cures
  two defects in one act: the interpreter in the pack build
  path, and a cross-repo run dependency, which is foreign
  content in dependency form. Until the port lands, the
  plan states the standing plainly: the pack build is the
  one build path still standing on Python, and the
  removal's terminal census cannot be claimed before it.
  Priced as a programme step (2 to 4 lane-equivalents in
  the correction plan's price terms).
- `tools/compare_packs.py`: **retire on the importer
  port's landing.** Its function is a parity proof between
  two pack-building paths (the JavaScript bundle builder's
  pack against the Python importer's base database, table
  hashes compared). When one builder stands, the comparison
  has no second side; its evidence function is absorbed by
  register-drift (§2.5), which checks the surviving
  builder's output against the register of record directly.
  No separate port is priced; if a second builder ever
  stands again, the comparison is re-derived under the
  quartet, not resurrected.
- `tools/g1-playwright-verify.py`: **retire as a file, its
  proof re-homed.** Its function (a fresh-context round
  trip on the offline artifact for both populations, counts
  verified) is the ancestor of the two-population gate leg
  in §6.3. The proof is re-derived in JavaScript as that
  leg, inside the sequence's price for the leg; the
  Python script itself is deleted with the heritage class's
  form, its historical verdicts standing in the records
  that consumed them.

**Terminal step and standing enforcement.** The removal
closes with a census proof over the tracked tree: zero
Python files, by extension and by shebang, the census
printed in the landing record. From that landing,
python-absence (§2.6) stands in the suite: a Python file
landing in the repo is a gate error, so removal is a
standing state, not an event. No step in §6's sequence
after the removal's landing names a Python interpreter in
any command it describes.


## 5. The docs set

The repo carries four documents as its documentation
contract, each owning one subject, each pointer-only where
a module owns the fact (enforced by restatement and
value-source, §2.6). Two stand already in earlier forms;
two are new under this plan.

- **§5.1 The rules' home: `docs/AGNOSTICISM.md` (new).**
  Rules R1 to R7 in build-law form, each with its
  enforcement named beside it. The rules live in the repo
  because the repo is where both sides build; this plan is
  the programme record of their adoption, and the repo
  document is the operative copy a builder reads. Where
  the two disagree, the repo document governs the build
  and the disagreement is a defect against whichever side
  drifted.
- **§5.2 The scanner registry: `docs/SCANNERS.md`
  (new).** The starter's checks-document form: the gate
  and its legs, the registry table (scanner, class
  convicted, origin, count where the class counts checks),
  the quartet a scanner lands as, each scanner's
  enumeration boundary summarized from its header, and the
  manual legs recorded beside the scanners so no green is
  read past its boundary. The runner's ordered list is the
  machine registry; this document is its human index, and
  the registry test form (a scanner in the runner with no
  registry line fails adoption) keeps the two from
  drifting.
- **§5.3 The pack contract: `docs/PACK-CONTRACT.md`
  (new).** The pack schema as contract: manifest fields
  and their meanings, namespace isolation, the provenance
  field set (including the stand-in carriage fields R7
  requires), the synthetic prohibition, the asset index
  form, the register lock and the register-snapshot form,
  the default-pack-as-data statement (R5), and the
  third-population addition procedure stated as data only
  (R2's acceptance in operational form). Counts and
  population facts live in the packs and the lock; the
  contract states the fields, never the values.
- **§5.4 The architecture boundary: `docs/
  ADAPTER-BOUNDARY.md` (standing, amended).** Its current
  form carries the core rule and the release-gate rules;
  the corrected boundary's clauses C1 to C6 join it in
  contract form, so the contract scanners in §2.3 cite one
  home. `docs/REPO-LAYOUT.md` stands as is; the layout
  prohibitions pack-form enforces are stated there and
  pointed at, not restated.

### 5.5 The naming correction, priced

The correction of product naming to the generic form
(R3), in three populations, priced together at 1
lane-equivalent:

1. **Tracked in-repo content.** The specificity scanners'
   first full run is the census; every hit is cured in
   place or re-homed under §3's cure form where the hit is
   a denylist class. This population rides step S3 in §6.1
   (build sequence) and is not priced twice.
2. **This side's release form.** The fold lineage's
   checkpoint naming carries the population's name in its
   identifier form; from the next checkpoint forward, this
   side's checkpoint identifiers carry the generic product
   name. Historical checkpoint identifiers stand as dated
   records, unrenamed: a record's name is its evidence, and
   the correction binds the form, not the past.
3. **Programme documents.** A census of the research
   home's programme documents and their Drive names where
   they name the product for one population, corrected to
   the generic form in the documents' own next revisions.
   The programme's name for its subject is not the
   product's name: a document about the population the
   programme serves names its subject freely, and only
   references to the product, its repo, and its releases
   are in this correction's scope. The census states its
   boundary on its face, item by item, rather than by a
   blanket rename.

## 6. The build sequence and the correction plan interface

### 6.1 Landing order, priced

Prices are lane-equivalents in the correction plan's price
terms. The order is dependency order, stated with its
reasons; independent steps parallelize under separate
claims in the correction plan's claim form.

- **S1. The denylist planted and its leg standing**
  (0.5). First, because every later step writes tracked
  content the backstop exists to protect, and because its
  absence refuses the gate from this landing forward.
- **S2. The suite runner, the registry, and the
  decomposition at count parity** (2). Second, so the
  standing verdict never lapses: the gate of record stands
  in JavaScript form with the 17 decomposed scanners at
  their reconciled count before the Python scanner
  retires (§4, class 1).
- **S3. The specificity suite** (1.5). The five scanners of
  §2.2, with the naming correction's tracked-tree
  population (§5.5, item 1) cured against their first run.
  Before the census legs of S7, which read a tree the
  specificity suite has already cleared.
- **S4. The contract scanners** (2). The seven of §2.3.
  Their landing makes the correction plan's P-10 evidence;
  it cures no leak itself. The leaks the scanners convict
  (the audit's W1, W4, W7 class) are correction work,
  claimed under the correction plan, graded by its P-10.
- **S5. The hygiene suite** (1). The ten of §2.6 except
  python-absence, which lands at S8; the comment-prose
  scanner lands inside this step's standing price.
- **S6. The data and provenance scanners** (1.5). The five
  of §2.5.
- **S7. The rendered legs and the mechanized census
  scanners** (2). The shard runner, the route census, the
  seven rendered legs, and the five census scanners of
  §2.4, each with its capability test.
- **S8. The Python removal completed.** The channel trio's
  port (1.5, §4 class 1, on its own acceptance); the
  heritage class retired (0.25); compare_packs retired on
  the importer port (0, §4 class 3); the verify script's
  proof re-homed into §6.3's two-population leg (inside
  S7's price); the importer port (2 to 4, §4 class 3) on
  its own schedule, since it is a programme step in its
  own right; and the terminal census with python-absence
  activated (0.25), which waits on every preceding item in
  this step and on nothing else.

Total: 12.5 to 13 lane-equivalents for the suite, the
docs, and the removal's machinery, plus the importer
port's 2 to 4. No step edits application code; the
suite's convictions enter the correction plan's queue,
they do not fix themselves here.

### 6.2 The interface with the correction plan

A correction pass never waits whole on a scanner. The
cells of a pass that rest on a not-yet-landed scanner are
recorded unexercised in that pass's contract, in the
critic's standing form, and the pass's verdict is capped
accordingly; the pass proceeds on every other leg. The
named dependencies:

| Correction pass | Consumes | Standing |
| --- | --- | --- |
| P-01 Shell, identity, settings, first run | nav-form, chrome-membership (S7) | Proceeds on manual legs; its scanner cells wait for S7 |
| P-02 Navigation, palette, search, component system | nav-form, component-roles, duplicate-labels, header-actions (S7); comment-prose (S5), for CC-1's mechanical census | Proceeds on manual legs; scanner cells wait for S7, and CC-1's mechanical census waits for S5 |
| P-03 Home, readiness, events | register-drift, provenance-diff (S6) | Proceeds on drives; the drift verdict waits for S6 |
| P-04 Register, queues, levels | provenance-diff, register-drift (S6) | Payload legs proceed manually; the scanner form waits for S6 |
| P-05 Count sessions and close | The gate's 0-error form only | Proceeds |
| P-06 Capture, transcription, intake | The gate's 0-error form only | Proceeds |
| P-07 Decision, lifecycle, custody, hand-off acts | staging-diff-form (S4), where a conflict form is exercised | Proceeds on harness legs |
| P-08 Served derivations and audit reads | register-drift (S6) | Proceeds; the drift census waits for S6 |
| P-09 Spatial, media, assets | stand-in-carriage, provenance-diff (S6) | Presentation grading proceeds; the carriage verdict waits for S6 |
| P-10 Persistence, adapter, sync, identity | The contract suite (S4), persist-sidestore (S2) | Waits per clause: a clause's verdict rests on its scanner's run |
| P-11 Server, instruments, packs, release identity | The suite itself (S2), server-presence (S4), manifest-identity and privacy-gate-counted (S6) | Waits in the named parts; the instruments are its subject |
| P-12 Print, export, downtime forms | register-drift (S6), for export provenance legs | Proceeds |

The claim board the correction plan establishes is the
one board for both plans: a step in this sequence is
claimed in the same registry, so the two sides never land
the same scanner or the same cure twice.

### 6.3 Made under this plan

A build is made under this plan when all of the following
stand, each named rather than blended:

1. The gate of record is green: typecheck, lint, the
   scanner suite at 0 errors with the denylist provisioned
   (its absence refusing, per §3), the harness suite, and
   both build targets built.
2. The artifact legs are green on the offline artifact,
   and server-presence is green wherever the build names a
   hosted target.
3. The two-population leg stands: both packs standing in
   the tree load, and the counts they serve agree with the
   register of record under register-drift. The
   third-population test (R2) runs on the cadence the
   registry names, not per change: a fixture pack
   added with zero code change, exercised, and removed,
   its run recorded in the registry document.
4. For a checkpoint to be called made: manifest-identity
   green over its release set, and the privacy gate's
   counted fields arithmetic-pass under
   privacy-gate-counted.

A build passing a subset is named by the subset it passes.
No build is called made on a summary line.

## 7. What this plan deliberately does not do

- It specifies no scanner past its rule, its evidence, and
  its verdict form. Implementation is build work, taken
  under the correction plan's claim form when the pause
  lifts per component; this plan is the instrument design,
  not the instruments.
- It grades no component and cures no conviction. The
  correction plan is the grading instrument; this plan's
  scanners feed it evidence and take no verdicts of their
  own beyond their classes.
- It touches no research-side tooling (D3's scope) and
  asserts no verdict over the checkpoint line's tree. The
  suite stands in the public repo for both lines to adopt;
  adoption on the other line is that line's act, and the
  divergence register's scanner-form rows are answered by
  the suite's standing, not by this plan's assertion.
- It renames no historical record (§5.5, item 2).

## 8. Publication

This plan is published in three places, in the same act,
so both sides work from one text:

- the research home copy, `webapp-loop/making-plan.md`;
- Drive, as `MAKING-PLAN-2026-12-20.md`, in Docs & Specs
  (ID `18wdZeNSAcyFjmsFS3pszsceke2ptLriB`) and in Reports
  & Audits (ID `1tQFV0Lw2-qHv-Fb4VKopoR-Xz8t1pDf2`),
  byte-identical to the home copy and verified by
  read-back, with the act recorded in
  `webapp-loop/drive-publication-inventory.md`;
- the public repository,
  `github.com/DerivedFunction01/usmc-tracker`, as
  `docs/MAKING-PLAN.md` on the branch
  `making-plan-2026-12-20`, a documentation commit off the
  correction plan's branch that touches no code, so the
  two plans stand beside each other where Gemini works.

No `tools/drive_sync.py` change is made in this act: the
code-edit pause covers it, and the dated Drive
publications above are this plan's Drive form.
