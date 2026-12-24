# Agnosticism Rules (R1 to R7)

This document is the operative build law for the population-agnostic inventory application carried by this repository. It implements `docs/MAKING-PLAN.md` §1 and §5.1. Where a rule references a scanner, the machine registry in `tools/gate/registry.mjs` and the human index in `docs/SCANNERS.md` carry its current status.

A population is a body of inventory data with its own register, locations, and provenance. It enters the product as a pack and as data, and in no other form.

## R1. Populations enter as packs and data only

No code path, component, derivation, or tracked product document names a population, a population's facilities, a population's register, or a population's personnel as a literal, a branch, a default, or a special case.

- **Enforcement:** the pack-leakage instrument (`no-hardcoded-pack-names.mjs`, which derives its terms from the standing pack manifests), the portability and policy instruments, and the provisioned denylist backstop for literal classes that shapes cannot carry; `tools/gate/registry.mjs` owns the current leg set.

## R2. The two-population proof is the standing test

Population-shaped behavior is proven against every pack standing in the tree. Any change to population-shaped machinery must pass the third-population test: a further population carried as a standalone test fixture pack is addable with zero code change, touching only pack data and the pack registry.

- **Enforcement:** the pack-isolation and pack-completeness legs in the gate registry, run over every pack standing in the tree; no separate pack-contract document stands in the tree, the test's form is the rule above.

## R3. Naming carries the generic name

The repository is `usmc-tracker`. The product's name in its shell, its documents, and its releases is the generic product name carried as data. A population's name appears only inside that population's own pack (data, manifest, provenance) and in dated records whose subject is that pack. Historical checkpoint identifiers stand unrenamed as dated evidence.

- **Enforcement:** the pack-leakage and portability instruments over tracked content, in the forms the gate registry stands up.

## R4. Neither pack is privileged

Each population pack stands on the same footing. No pack's content, counts, or vocabulary appears in application code, in scanner instruments, or in generic documentation examples, except inside its own pack and in records reporting on that pack as their subject.

- **Enforcement:** the pack-leakage instrument, whose vocabulary is derived dynamically from the standing pack manifests under R6.

## R5. A default is data

Where the application opens on a population, the choice is a stated default-pack value in configuration or the pack registry, changeable without a code change. No code branch selects behavior by population identity, and the rendered surface states the loaded pack as served state.

- **Enforcement:** the default is a registry value, derived from the pack manifests by `build.mjs` and `server/src/packRegistry.ts` (`getDefaultPackId`), and the `provenance-diff` leg in the gate's data family.

## R6. Instruments derive their populations

A scanner that checks pack discipline reads the packs standing in the tree and their manifests. It carries no hardcoded population table and no hardcoded excluded-identifier list in instrument code. Excluded-identifier sets are provisioned externally as data.

- **Enforcement:** suite form review, `tools/gate/common.mjs` dynamic discovery (`discoverPackDirs`, `resolveProvisionedList`), and running the pack-leakage instrument over `tools/gate/` itself.

## R7. Stand-ins carry their nature

A stand-in or proxy value carries its nature explicitly in its provenance fields (the pack manifest and record forms that carry the value). The defect class is presentation: a stand-in presented as measured or real.

- **Enforcement:** `stand-in-carriage` for field presence and `provenance-diff` for face-vs-payload verification, both in the gate's data family.
