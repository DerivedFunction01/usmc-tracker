# Making Plan - Part 2 (Denylist & Migration Waves)

Continuation of [MAKING-PLAN.md](MAKING-PLAN.md).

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
regenerated from the fixed reference fixture set, never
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
  requires), the provenance-cleanliness prohibition, the asset index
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
- **S5. The hygiene suite** (1). The nine of §2.6 except
  python-absence, which lands at S8.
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
| P-02 Navigation, palette, search, component system | nav-form, component-roles, duplicate-labels, header-actions (S7) | Proceeds on manual legs; scanner cells wait for S7 |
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
   registry names, not per change: a reference fixture pack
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
  and in Reports
  & Audits,
  byte-identical to the home copy and verified by
  read-back, with the act recorded in
  `webapp-loop/drive-publication-inventory.md`;
- the public repository,
  `github.com/DerivedFunction01/usmc-tracker`, as
  `docs/MAKING-PLAN.md` on the branch
  `making-plan-2026-12-20`, a documentation commit off the
  correction plan's branch that touches no code, so the
  two plans stand beside each other in the working directory.

No `tools/drive_sync.py` change is made in this act: the
code-edit pause covers it, and the dated Drive
publications above are this plan's Drive form.
