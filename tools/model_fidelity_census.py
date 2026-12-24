#!/usr/bin/env python3
"""Model-fidelity census — the §5G detection set's fourth duty instrument.

Per named model in a pack: vertex, face, and group counts with group names;
template-reuse detection across unlike names (exact signature and
normalized-geometry signature); configuration facts for the named vehicle
archetypes checked against the type's public reference form (axle and
wheel counts read from the mesh's own wheel groups); the SVG view
skeleton census; and the pack's basis declarations read as printed.

A census reports; the grading pass grades. Exit is 0 unless the census
itself could not run.

Usage: model_fidelity_census.py <pack_root> [<pack_root> ...]
LOD rendition copies (under lod1/lod2/lod3) are renditions of a canonical
model and are counted with it, not as separate models.
"""
import sys, os, re, json, hashlib
from collections import defaultdict

# Public configuration facts for the named vehicle archetypes, the same
# basis the pack's own archetype records cite: (axles, wheels). Matched
# against the file's own name, most specific first.
REFERENCE = [
    ("wrecker", (3, 6)), ("m1102", (1, 2)), ("trailer", (1, 2)),
    ("mtvr", (3, 6)), ("hmmwv", (2, 4)), ("m998", (2, 4)), ("jltv", (2, 4)),
]

def parse_obj(path):
    verts, faces, groups = [], 0, {}
    cur = "(root)"
    for line in open(path, errors="replace"):
        if line.startswith("v "):
            p = line.split()
            verts.append((float(p[1]), float(p[2]), float(p[3])))
        elif line.startswith("o ") or line.startswith("g "):
            cur = line[2:].strip()
            groups.setdefault(cur, set())
        elif line.startswith("f "):
            faces += 1
            for tok in line.split()[1:]:
                groups.setdefault(cur, set()).add(int(tok.split("/")[0]) - 1)
    return verts, faces, groups

def wheel_facts(verts, groups):
    """Axles and wheel positions read from the mesh's wheel groups. Wheel
    vertices first cluster into wheel blobs (x-proximity within a group,
    split by side); a wheel position is one blob, with blobs whose centers
    agree in x and side merged (dual tires at one position count once);
    axles are the distinct x-centers of the positions, tandem axles
    separating at their centers even where their spans nearly touch."""
    blobs = []
    for name, idx in groups.items():
        if "wheel" not in name.lower():
            continue
        pts = [verts[i] for i in idx]
        for side in (1, -1):
            side_pts = [p for p in pts if (p[2] > 0.15 if side > 0 else p[2] < -0.15)]
            side_pts.sort(key=lambda p: p[0])
            cur = []
            for p in side_pts:
                if cur and p[0] - cur[-1][0] > 0.6:
                    blobs.append(cur)
                    cur = []
                cur.append(p)
            if cur:
                blobs.append(cur)
    if not blobs:
        return None
    centers = []
    for b in blobs:
        cx = sum(p[0] for p in b) / len(b)
        cz = sum(p[2] for p in b) / len(b)
        centers.append((cx, 1 if cz > 0 else -1))
    positions = []
    for c in sorted(centers):
        if not any(abs(c[0] - q[0]) <= 0.5 and c[1] == q[1] for q in positions):
            positions.append(c)
    axle_xs = []
    for c in sorted(p[0] for p in positions):
        if not axle_xs or c - axle_xs[-1] > 0.8:
            axle_xs.append(c)
    return len(axle_xs), len(positions)

def svg_skeleton(path):
    t = open(path, errors="replace").read()
    t = re.sub(r"<title>.*?</title>", "", t, flags=re.S)
    t = re.sub(r"<text[^>]*>.*?</text>", "", t, flags=re.S)
    t = re.sub(r'fill="[^"]*"', 'fill=""', t)
    t = re.sub(r"\s+", " ", t)
    return hashlib.md5(t.encode()).hexdigest()[:10]

def census_pack(root):
    models, svgs = {}, []
    for dirpath, dirs, files in os.walk(root):
        dirs.sort()
        if re.search(r"/lod[123]$", dirpath):
            continue
        for fn in sorted(files):
            p = os.path.join(dirpath, fn)
            rel = os.path.relpath(p, root)
            if fn.endswith(".obj"):
                verts, faces, groups = parse_obj(p)
                gnames = sorted(groups)
                sig = (len(verts), faces, tuple(gnames))
                nsig = tuple(sorted(len(s) for s in groups.values()))
                models[rel] = dict(v=len(verts), f=faces, groups=gnames,
                                   sig=sig, nsig=nsig,
                                   wheels=wheel_facts(verts, groups))
            elif fn.endswith(".svg"):
                svgs.append((rel, svg_skeleton(p)))
    exact, norm = defaultdict(list), defaultdict(list)
    for rel, m in models.items():
        exact[m["sig"]].append(rel)
        norm[m["nsig"]].append(rel)
    reuse_exact = {str(k): v for k, v in exact.items() if len(v) > 1}
    reuse_norm = {str(k): v for k, v in norm.items() if len(v) > 1}
    sk = defaultdict(list)
    for rel, h in svgs:
        sk[h].append(rel)
    svg_shared = {h: v for h, v in sk.items() if len(v) > 1}
    singles = [r for r, m in models.items() if m["v"] <= 8 and len(m["groups"]) <= 1]
    config = {}
    for rel, m in models.items():
        base = os.path.basename(rel).lower()
        for key, ref in REFERENCE:
            if key in base and m["wheels"]:
                config[rel] = dict(reference=ref, measured=m["wheels"],
                                   agree=tuple(m["wheels"]) == ref)
                break
    basis = {}
    for mf in ("pack-manifest.json", "manifest.json"):
        p = os.path.join(root, mf)
        if os.path.exists(p):
            d = json.load(open(p))
            basis[mf] = dict(basis=d.get("basis"), dimensional_claim=d.get("dimensional_claim"))
    return dict(models={r: dict(v=m["v"], f=m["f"], groups=m["groups"], wheels=m["wheels"])
                        for r, m in models.items()},
                model_count=len(models), svg_count=len(svgs),
                template_reuse_exact=reuse_exact, template_reuse_normalized=reuse_norm,
                svg_shared_skeletons=svg_shared, single_object_models=singles,
                configuration_checks=config, basis_declarations=basis)

out = {}
for root in sys.argv[1:]:
    out[root] = census_pack(root)
print(json.dumps(out, indent=1))
for root, c in out.items():
    print(f"== {root}: models {c['model_count']}, svgs {c['svg_count']}, "
          f"exact-template-reuse {len(c['template_reuse_exact'])}, "
          f"normalized-reuse groups {len(c['template_reuse_normalized'])}, "
          f"shared svg skeletons {len(c['svg_shared_skeletons'])}, "
          f"single-object models {len(c['single_object_models'])}, "
          f"config disagreements {sum(1 for v in c['configuration_checks'].values() if not v['agree'])}",
          file=sys.stderr)
