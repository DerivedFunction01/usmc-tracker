# Iteration 3 — Scoped 3D

## HMMWV leg — free community asset; segmentation fails at this tier

**Purchase: NOT taken.** The census's marketplace candidate
(CGTrader HMMWV class, ~$10–$199) is an owner act per the plan;
it stands as the priced option not taken.

Free route taken: poly.pizza (no account, no key) — "Humvee"
by madtrollstudio, CC-BY 3.0, GLB 556,944 bytes
(`hmmwv-community.glb`). Three further search results checked
were other vehicles (a generic military truck, a tank, an
M939), not HMMWVs.

Measured on the asset: **one fused mesh** — a single geometry
("humvee.001", 8,148 triangles, one scene node), bounds
4.68 × 2.00 × 2.70 units. There are no part nodes to name:
wheels, body, and suspension are one skin. Segmenting it to
the Figure 144 group would mean cutting regions out of a fused
stylized mesh and calling the chunks control arms — the chunks
would not be the parts, so the segmentation would be
manufactured. **Verdict: navigable whole-vehicle orientation
mode YES (8,148 triangles, inside the plan's web budget);
segmentable to the Figure 144 assembly group NO at the free
tier.** This is the plan's anticipated negative in its
asset-form: the cost that blows the bound here is not
segmentation labor but the purchase itself, which is the
owner's call. Priced path, for the record: asset $10–$199
(marketplace class) + segmentation of an already-parted model
to the 11-callout group, estimated 0.5–1 day of model work —
not authorized, not taken.

## BAK-12 leg — bounded builds from the illustrations

**Cap set before work: 1.5 agent-hours. Actual: ~0.6.**
Tooling substitution, stated plainly: Blender is absent on
this machine; the builds are scripted primitives via trimesh
in a venv (`build_3d.py`), which is the same deliberately crude
class the plan scopes.

Two GLBs, proportions **measured from the Iteration 1 plate
images** (the exploded drawings are internally consistent;
diameters and stack positions read off in pixels at one scale)
— illustration-derived geometry, graded asset-visual, no
dimension claimed for any part:

| Model | Nodes | Callouts covered | Triangles | Size |
|---|---|---|---|---|
| bak12-fig13.glb | 9 named nodes | 7 (callouts 3 and 4 carry their second drawn instances, matching MPL quantity 2) | 1,008 | 12.7 KB |
| bak12-fig10.glb | 10 named nodes | 9 (callout 7 = both sheave rollers) | 920 | 13.3 KB |

Node names carry the callout and part number
(`C5_152-A-1709-1_SHEAVE`), so the scene graph is the register
link. Load-back verification (trimesh): both files parse, all
expected nodes present, triangle counts as above.

## Selection parity and degradation

`viewer.html` (three.js): one selection variable drives the
3D highlight (emissive), the node list, the readout line, and
— on **Degrade to 2D plate** — the Iteration 1 plate surface,
which opens with the same callout selected; returning to 3D
keeps it. The HMMWV model in the same viewer states its own
limit in the node panel (no segmentable nodes; callout work
degrades to the Fig. 144 plate).

Verification level, stated honestly: the GLBs' structure is
verified programmatically (above). The viewer's behavior is
verified by construction — one selection state, standard
loader/picker code — but **not** by a live browser run from
this seat; opening `viewer.html` over HTTP is the remaining
check, and the report carries it as unverified-here rather
than claiming it.

## Rung verdicts this iteration supports

- BAK-12: Rung 3 form exists and is selectable for both smoke
  assemblies at trivial size cost. Whether it should be USED
  is Iteration 4's question (its tasks are locate tasks, which
  Rung 1 already answers).
- HMMWV: Rung 3 stands only as an unsegmented orientation
  mode at the free tier; the segmentable rung is behind the
  purchase decision.

## Cost line — Iteration 3

HMMWV leg ~0.4 agent-hours; BAK-12 build leg ~0.6 (cap 1.5);
viewer ~0.3. Spend: **$0** (community asset CC-BY, no purchase).
