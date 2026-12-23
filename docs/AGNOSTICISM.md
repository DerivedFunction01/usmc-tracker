# Agnosticism Rules (R1 to R7)

This document is the operative build law for the population-agnostic inventory application carried by this repository. It implements `docs/MAKING-PLAN.md` §1 and §5.1. Where a rule references a scanner, the machine registry in `tools/gate/registry.mjs` and the human index in `docs/SCANNERS.md` carry its current status.

A population is a body of inventory data with its own register, locations, and provenance. It enters the product as a pack and as data, and in no other form.

## R1. Populations enter as packs and data only

No code path, component, derivation, or tracked product document names a population, a population's facilities, a population's register, or a population's personnel as a literal, a branch, a default, or a special case.

- **Enforcement:** specificity scanners (`population-literals`, `hardcoded-identity`, `programme-vocabulary`, `identifier-shapes`, `default-as-data`) and the denylist backstop (`denylist`) for literal classes that shapes cannot carry.

## R2. The two-population proof is the standing test

Population-shaped behavior is proven against every pack standing in the tree. Any change to population-shaped machinery must pass the third-population test: a further population carried as a standalone test fixture pack is addable with zero code change, touching only pack data and the pack registry.

- **Enforcement:** the two-population gate leg (queued in S7) and the third-population fixture procedure in `docs/PACK-CONTRACT.md`.

## R3. Naming carries the generic name

The repository is `usmc-tracker`. The product's name in its shell, its documents, and its releases is the generic product name carried as data. A population's name appears only inside that population's own pack (data, manifest, provenance) and in dated records whose subject is that pack. Historical checkpoint identifiers stand unrenamed as dated evidence.

- **Enforcement:** `population-literals` and `programme-vocabulary` over tracked content (queued in S3), plus the naming correction scope in `docs/MAKING-PLAN.md` §5.5.

## R4. Neither pack is privileged

Each population pack stands on the same footing. No pack's content, counts, or vocabulary appears in application code, in scanner instruments, or in generic documentation examples, except inside its own pack and in records reporting on that pack as their subject.

- **Enforcement:** specificity scanners (`population-literals`, `default-as-data`), whose own vocabularies are derived dynamically under R6.

## R5. A default is data

Where the application opens on a population, the choice is a stated default-pack value in configuration or the pack registry, changeable without a code change. No code branch selects behavior by population identity, and the rendered surface states the loaded pack as served state.

- **Enforcement:** `default-as-data` (queued in S3) and `provenance-diff` (queued in S6).

## R6. Instruments derive their populations

A scanner that checks pack discipline reads the packs standing in the tree and their manifests. It carries no hardcoded population table and no hardcoded excluded-identifier list in instrument code. Excluded-identifier sets are provisioned externally as data.

- **Enforcement:** suite form review, `tools/gate/common.mjs` dynamic discovery (`discoverPacks`, `resolveExcludedIds`), and running the specificity suite over `tools/gate/` itself.

## R7. Stand-ins carry their nature

A stand-in or proxy value carries its nature explicitly in its provenance fields (`docs/PACK-CONTRACT.md`). The defect class is presentation: a stand-in presented as measured or real.

- **Enforcement:** `stand-in-carriage` (queued in S6) for field presence and `provenance-diff` (queued in S6) for face-vs-payload verification.
