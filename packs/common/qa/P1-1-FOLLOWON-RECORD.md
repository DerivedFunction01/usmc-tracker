# Checkpoint-25 P1-1 follow-on record: plan-view front wheels

This record accompanies the landing of the checkpoint-25 cure set (the record
supplement stands beside this file as `PILOT-ROUND-RECORD-SUPPLEMENT.md`). It
carries the one item the cure delivery left stopped: P1-1, the plan-view
front wheels of the sibling HMMWV variants, discharged under the owner's
ruling.

## The ruling and the rule

The cure delivery's §8.3 stated the generator's basis: the sibling hoods
(`MT-M998-HOOD` lateral ±1.112 m) overhang the front tires (outer faces
±1.104 m), so an occlusion projection draws no front-wheel shapes in the
M1151, M1152, and M1165 plan renditions. The builder fabricated no geometry
and stopped the item for a ruling.

The owner ruled on 2027-01-02 (tracker side chat): the occlusion basis is
declined. A plan view is a diagram of the vehicle's stations, not a
photograph of its occlusion; the front wheels stand drawn at their stations
in plan view on every variant, owned by their FL/FR groups, hood coverage
notwithstanding.

The rule stands operatively in the rendition standard the renditions answer
to, as rule A9 in §2 of the click-first packet's instructions: plan view
draws every wheel at its station, front and rear, on every variant, each
under its own instance group; occlusion by bodywork does not remove a
station from a plan view; a plan rendition in which a wheel group stands
empty or absent while the mesh carries the wheel fails on that measure
alone. Scope: plan views of the vehicles in this pack family. Elevation and
front renditions are line-of-sight projections and stand outside the rule:
a group there carries the surfaces its viewpoint reaches and may stand
empty where it reaches none (the delivered form already stands so, e.g.
`MT-M998-PINTLE-REAR`).

## The re-derivation

The three sibling plan SVGs were re-derived from the delivered meshes
(CP25 OBJs, landed with this set) under the rule:

- Projection: each file's own fitted plan transform (the cure record §9.2
  five-parameter form), fitted by the original builder and adopted here.
- Visible surface: a painter's-algorithm hidden-surface computation over
  the mesh, with occluders restricted to the wheel group itself. Under
  the station rule, bodywork does not occlude a plan-view wheel; the
  wheel's own far side still does. Calibration against the delivered M998
  plan, where the same computation with full occlusion reproduces the
  delivered wheel polygon counts exactly (FL 42, FR 42, RL 33, RR 33) and
  the delivered unions within 0.16 px² symmetric difference.
- Shading: each fragment carries the fill the generator's own shading
  assigns its (material, unit normal) class, attributed from the eight
  delivered wheel groups of the cured set (502 polygons, 52 classes, zero
  conflicts). Every class the re-derived fragments need stands in that
  table; none was extrapolated.
- Form: fragments emitted in mesh face order, in the files' standing
  polygon form (fill equal to stroke, stroke-width 1, stroke-linejoin
  round, vector-effect non-scaling-stroke, coordinates at 0.1 precision),
  groups inserted in the files' alphabetical group order.

Result per file: `MT-M998-WHEEL-FL` and `MT-M998-WHEEL-FR` stand drawn with
66 polygons each. All four wheel meshes are congruent, and the fragments
are each file's own derivation under its own transform.

## Verification (intake measures, re-run)

- Geometry multisets on the intake's basis (geometry-bearing elements
  keyed by tag and geometry attributes): M1151 plan 1231 → 1363, M1152
  plan 1015 → 1147, M1165 plan 1029 → 1161; added 132 per file, removed 0;
  the only group deltas are FL +66 and FR +66 per file. Every other cured
  standing holds: the remaining nine SVGs land byte-identical to the cure
  delivery, and the M998 plan lands as delivered.
- Station containment: every added point lies inside its wheel's
  projected spec footprint (station_x [+1.180, +2.120], lateral_z FL
  [−1.104, −0.786] / FR [+0.786, +1.104]); worst excess 0.014 px against
  the record's 0.5 px bound.
- Identity contract: FL/FR stand in both sources (spec
  `required_subassemblies` and mesh groups) for every variant; no group id
  outside the two-source intersection stands in any landed file.
- Form: all twelve files parse as strict XML; no text, script, image, or
  style elements; non-scaling-stroke stands throughout.
- Diagnostics: the three sibling wheel-split plan diagnostics were
  re-dressed at 1500×1230, before (cure delivery) and after (this
  follow-on) at one scale, wheel groups keyed FL #e63946 / FR #2563eb /
  RL #16a34a / RR #d97706, counts matching the files (after: FL:66 FR:66,
  RL/RR as delivered per variant). The diagnostics are evidence and stay
  out of the tree, held with the intake work.
- Gate: the repo's canonical gate (`node tools/gate/check.mjs --target .`)
  ran over a pristine origin/main tree and over the landing tree. Leg
  outcomes are identical (runners 68/88, checks 84/104 on both; the red
  face is the tree's standing face at origin/main, unchanged by this
  delta) except the portability denylist leg, whose three new findings
  were the supplement's vendor-name references, cured as recorded in the
  landing set below; the leg then reads at its baseline count.
- Critic: a fresh clean-context critic pass over the re-derived files,
  the rule statement, and the diagnostics, scoped to this follow-on's
  claims, returned PASS on all eight claims with no findings at any
  severity (P0 0, P1 0, P2 0, P3 0). Its hidden-surface recomputation
  under the published transforms reproduced the delivered fragment sets
  exactly (66/66 per group, symmetric difference 0.000 px²).

## The landing set

Landed on the dev line of this repo (the Round 1-era route for pack
material) over a3d8f7fd:

- The CP25 meshes and specs (4 OBJ + 4 spec JSON) at their pack paths:
  the cured SVGs answer to the split identities these carry; the meshes
  are geometry-identical to the tree's (vertex sequences identical, face
  multisets equal), a pure regrouping.
- The 12 cured SVGs at their pack paths, the three sibling plans
  substituted with the re-derived files above.
- The delivery record supplement at `packs/common/qa/`, landed verbatim
  except three vendor-name references in its iteration log restated to
  the repo's tracked-content form (the denylist class); the verbatim
  delivery stands in the intake home.
- `packs/common/assets/vehicle-manifest.json` restamped from disk: the
  four HMMWV families' file bindings (20 entries) and mesh group counts
  (33 / 36 / 33 / 36) restated, `total_obj_bytes` 1,657,248 → 1,658,761;
  two pre-existing stale bindings of the bus family in the same manifest
  restamped in the same act. The manifest verifies 44/44 against disk
  after the landing.

Named follow-on, not in this landing: the Motor T embedded archetypes
(`packs/motor-t/assets/embedded/arch-hmmwv-*.json`) still carry the
pre-split group lists (group_count 18–19, the aggregate `MT-M998-WHEELS`).
Re-embedding rides the Motor T pack generator
(`packs/motor-t/scripts/generate-motor-t-pack.mjs`) against the landed
meshes, a full-pack regeneration with its own gate; it is owed as its own
act and blocks nothing in the common pack, whose specs, meshes, and
renditions stand consistent after this landing.
