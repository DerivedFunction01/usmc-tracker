# Package Scrub Census — Present-Tense / Handoff Cleanliness

Scope censused: every document the handoff package carries — the repo's
`docs/*.md` (13 files), `package/PACKAGE-README.md`, the repo `README.md`
and `samples/README.md` (both ship inside the package source), the
research-folder documents the builder ships (`RESEARCH-PLAN.md`,
`DESIGN-PLAN.md`, `personas.md`, `RESOLUTION-PASS-1/2/3.md`), the
builder-generated `PROVISIONAL-REPORT.md` text, the shipped source's
docstrings and comments, and `SPATIAL-REPRESENTATION-PLAN.md` (in Drive,
not yet in the package). Method: grep census by class over the full set,
then exact-match rewrites, each replacement occurrence-asserted.

## Class 1 — Decision-provenance language (attribution costume)

Instances found in standing documents and shipped source: **79, all cured.**
Zero instances of "owner", "owner's", or any personal name remain in any
standing document, the READMEs, or the shipped source's prose.

- Repo standing docs (DATA-MODEL 4, EXPLORATION-PROTOCOL 4,
  FRONTEND-BRIEF 4, PLATE-CONTRACT 1, SKILLS 1): 14 cured. Headings and
  rules now stand alone — "Canonical-replaces rule:", "Payload/pointer
  separation:", "Location is a reference, never text:".
- Package README (2) and repo README (4): cured, including the README's
  "Owner correction, …" block, which now states the rule directly:
  "The package contains no generated PDFs and no flavor-generated
  output of any kind."
- Shipped source docstrings/comments (18, across `tracker/` modules,
  `flavors/plates/ingest.py`, `tools/build_package.py`, and two test
  files): attributions stripped, rule statements intact. One instance
  was a data string: the derived-location notes text in
  `tracker/location_tree.py` now reads "Finite-tree subdivision: …".
- Research standing docs: RESEARCH-PLAN 19, DESIGN-PLAN 16,
  personas 3, spatial plan 3 — "(owner addition, <date>)",
  "(owner direction, <date>)", "SETTLED by the owner, <date>" and their
  kin all removed; decisions read "Settled:" with their substance
  verbatim.
- The selection-gate role: references to the gate as the owner's were
  converted to the functional name, **the commissioning authority**
  (EXPLORATION-PROTOCOL, FRONTEND-BRIEF, PACKAGE-README, SKILLS,
  RESEARCH-PLAN §5, DESIGN-PLAN S1). The process substance is
  identical: whoever commissions a round selects at its gate, directs
  merges, and rules a round failed. Flagged below.

## Class 2 — Log / history forms

- Decision dates: every date attached to a decision or attribution in
  a standing document was stripped with its attribution (Class 1
  instances above carried most of them; standalone dated headings in
  DATA-MODEL carried three more).
- DESIGN-PLAN status header: read "draft for the owner's platform
  decision; no repo is created… until the decision lands" — a stale
  past state stated as present. Now: "Status: settled. The decisions
  in §2 are recorded in their settled form and govern the build."
- `flavors/web/BACKEND-GAPS.md`: its first section described the
  location-resolution queue derivation as "announced, not yet landed"
  and the web flavor reading through a shim. That derivation is
  landed; the file's own header defines it as listing data no backend
  function serves, so the section contradicted the file's definition
  of itself. Section removed; the file's remaining gaps are open.
- `package/verify.py` gate labels: "queue is 233 after Resolution
  Passes 1-3" and "1245 part-number rows after Resolution Pass 3" now
  state the gated values only.
- INTAKE.md playbook 2 precedent narration recast from past-tense
  programme history to a standing statement of the precedent.
- RESEARCH-PLAN: the F2ME bullet's decision date and the Lane H
  findings date dropped; the findings stand.
- Kept as plan form, deliberately: DESIGN-PLAN §3 (build order) and
  RESEARCH-PLAN §6 (order of work) are operative plan content — the
  sequence a builder executes — not narration of what happened.

## Class 3 — Programme-internal references

Instances cured: **12.**

- RESEARCH-PLAN §1B source table: five `~/workspace/…` paths (and one
  `memory/topics/…` path) stripped; every source remains named
  (SE checklist package, M31 deck and cross-check register, EAF
  manuals register, M31 public inventory report, the NAMP by-chapter
  set).
- RESEARCH-PLAN: the Lane H findings' workspace report path dropped
  (findings retained in full); the handoff rule's "no reference to
  this chat, this workspace" now reads "no reference to any
  conversation, workspace, or tooling outside the package".
- Spatial plan: three workspace paths replaced by document/folder
  names (the Lane H design research report; `INSPIRATION-RESEARCH.md`;
  the `spatial-smoke/` folder alongside the plan).
- Repo README: the design pointer's workspace path replaced by the
  package's own `DESIGN-PLAN.md`. Samples README: the research-folder
  verdict reference replaced by the package's provisional report,
  which the package actually carries.
- Kept, resolvable inside the package: section and step cross-
  references (§1A/§1B, Q1–Q5, S1–S4), document filenames, the gated
  environment's name (GenAI.mil) and the SE / NAVOSH package
  precedents — a staff reader holding only the package can resolve
  every one.

## Class 4 — Voice leftovers

Zero instances of first-person programme narration ("we built",
"our register") found in any standing document; the docs already
spoke as documents. The one voice-adjacent item, the personas file's
"## 7. The Section Chief (the owner)" heading, is cured under
Class 1: the persona is a role, and the heading now names the role
alone.

## Deliberately kept, with reasons

1. **RESOLUTION-PASS-1/2/3.md (11 attribution instances).** Records
   of completed work, shipped as records; PACKAGE-README lists them
   as "the nomenclature resolution record", a description, not an
   authority. No standing document leans on a pass report for a rule:
   every rule the reports produced (canonical-replaces, layered
   identity, the queue disciplines) is stated in present form in
   DATA-MODEL, SKILLS, or INTAKE.
2. **Register and fixture data provenance strings.** The register
   CSVs (locations, brands, items) carry attribution inside data
   provenance fields — source_ref and notes values such as
   "Plan §5 (owner direction 2026-12-18)", "Owner-attested holding",
   "Owner-flagged stale". That is data, not document prose: the
   attribution is the provenance content itself, and altering it
   would falsify the record and break the register↔fixture identity
   the package gates verify. This is the one place attribution
   language survives, inside data, and it is flagged here rather
   than silently left.
3. **The spatial plan's Sources access date** ("consulted
   2026-12-19"): a bibliographic access date — data about source
   currency, of the same kind as a manual's edition date, a
   solicitation number, or the SBIR topic year, all of which stand
   throughout as content.
4. **Code-carried dates that are values, not narration:** the web
   flavor README's `as_of` default (2026-12-18) is a served default
   value; sample data's dated records are sample data.

## Flagged: rewrites that touch meaning's edge

- **"Commissioning authority"** (Class 1): naming the gate role by
  function instead of by person is a generalization. If a specific
  named individual is intended to hold the selection gate, the
  functional name is the deliberate form a handoff requires; the
  gate's powers are unchanged word for word.
- **DESIGN-PLAN Q4**: "local-only workspace repo" became "local-only
  repo" — the dropped word named this machine's tree. The settled
  substance (local-only, no remote, publishing a later decision) is
  unchanged.
- No other rewrite altered a rule's substance; where a candidate
  rewrite would have, the text stands and the item is listed above.
