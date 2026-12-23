#!/usr/bin/env python3
"""Generate the common pack fastener asset class from its parametric sources.

One parametric source (.param.json, the generic-structures form) per fastener
class. Classes are distinguished by head and drive form, never by size: sizes
and thread variants live in the source's parameters block and produce no
files. Each class yields exactly one canonical mesh (.obj) and the standard
views (top/plan and front elevation SVGs), all generated here so the
dynamic-generation ruling has its script from the start.

Axis convention: Y-up, fastener axis on Y, tip (or nut bottom face) at y=0,
head top at y=h. Dimensions in the sources are millimetres; the mesh is
written in metres, matching the standing pack form.

Usage: python3 generate_fasteners.py [--pack-root PATH]
Deterministic: two runs over the same sources produce byte-identical files.
"""

import argparse
import hashlib
import json
import math
import os
import sys
from collections import Counter, defaultdict

SEG = 72  # radial segments for round sections (matches hex sampling so
# rings at the same angles can be strip-joined across sections)
HEX_SEG = 72  # angular samples for hex boundary rings


# ---------------------------------------------------------------- mesh core

class Mesh:
    def __init__(self):
        self.verts = []
        self.vmap = {}
        self.faces = []  # (group, [indices])

    def v(self, x, y, z):
        key = (round(x, 6), round(y, 6), round(z, 6))
        idx = self.vmap.get(key)
        if idx is None:
            idx = len(self.verts)
            self.vmap[key] = idx
            self.verts.append((x, y, z))
        return idx

    def face(self, group, pts):
        for i in range(1, len(pts) - 1):
            self.faces.append((group, [pts[0], pts[i], pts[i + 1]]))

    def quad(self, group, a, b, c, d):
        self.faces.append((group, [a, b, c]))
        self.faces.append((group, [a, c, d]))


def ring_pts(mesh, radius, y, n=SEG, phase=0.0):
    return [
        mesh.v(radius * math.cos(phase + 2 * math.pi * i / n), y,
               radius * math.sin(phase + 2 * math.pi * i / n))
        for i in range(n)
    ]


def lathe(mesh, profile, group, n=SEG):
    """Profile: list of (radius, y) bottom to top. Returns ring index lists.
    Quad order winds outward (away from the axis)."""
    rings = [ring_pts(mesh, r, y, n) for (r, y) in profile]
    for k in range(len(rings) - 1):
        for i in range(n):
            j = (i + 1) % n
            mesh.quad(group, rings[k][i], rings[k + 1][i], rings[k + 1][j], rings[k][j])
    return rings


def fan(mesh, center, ring, group, flip=False):
    n = len(ring)
    for i in range(n):
        j = (i + 1) % n
        if flip:
            mesh.face(group, [center, ring[j], ring[i]])
        else:
            mesh.face(group, [center, ring[i], ring[j]])


def hex_radius(theta, r_corner):
    """Boundary radius of a hexagon (corner on +X axis) at angle theta."""
    sector = math.pi / 3.0
    local = (theta % sector) - sector / 2.0
    return r_corner * math.cos(sector / 2.0) / math.cos(local)


def hex_ring_pts(mesh, r_corner, y, n=HEX_SEG, scale=1.0):
    pts = []
    for i in range(n):
        theta = 2 * math.pi * i / n
        r = hex_radius(theta, r_corner) * scale
        pts.append(mesh.v(r * math.cos(theta), y, r * math.sin(theta)))
    return pts


def strip(mesh, outer, inner, group):
    """Quad strip between two equal-length rings, wound as a lathe section
    from the first ring to the second (outward for a wall running
    first-ring -> second-ring in the build direction)."""
    n = len(outer)
    for i in range(n):
        j = (i + 1) % n
        mesh.quad(group, outer[i], inner[i], inner[j], outer[j])



def star_polygon(r_out, r_in):
    poly = []
    for k in range(12):
        r = r_out if k % 2 == 0 else r_in
        a = k * math.pi / 6.0
        poly.append((r * math.cos(a), r * math.sin(a)))
    return poly



def cap_with_recess(mesh, cap_radius, top_y, polygon, depth,
                    group_top, group_recess):
    """Exact prismatic drive recess in a flat circular cap.

    polygon: (x, z) points of the recess outline, ordered by increasing
    atan2(z, x). Walls are exact polygon prisms, the floor a fan at
    top_y - depth, and the top face a zipper annulus between the outer
    circle (SEG samples) and the polygon ring, so the drive outline reads
    with straight edges in top view. The cap's outer ring dedupes onto the
    head lathe's top ring at the same radius and height.
    """
    pts3d = [(x, top_y, z) for (x, z) in polygon]
    outer = ring_pts(mesh, cap_radius, top_y)
    _recess_core(mesh, outer, pts3d, top_y - depth, group_top, group_recess)


def zipper_annulus(mesh, outer, outer_ang, inner, inner_ang, group):
    """Triangulate the band between two angle-ordered rings (outer and
    inner boundary loops around the same centre, angles in [0, 2*pi),
    increasing). Triangle order winds +Y for a horizontal band; for a
    sloped band (cone side) it follows the lathe convention."""
    n, m = len(outer), len(inner)
    o_ext = outer + [outer[0]]
    oa_ext = outer_ang + [outer_ang[0] + 2 * math.pi]
    i_ext = inner + [inner[0]]
    ia_ext = inner_ang + [inner_ang[0] + 2 * math.pi]
    oi = ii = 0
    while oi < n or ii < m:
        if ii == m or (oi < n and oa_ext[oi + 1] <= ia_ext[ii + 1]):
            mesh.face(group, [o_ext[oi], i_ext[ii], o_ext[oi + 1]])
            oi += 1
        else:
            mesh.face(group, [o_ext[oi], i_ext[ii], i_ext[ii + 1]])
            ii += 1


def zipper_open(mesh, first, first_ang, second, second_ang, group):
    """Triangulate the open strip between two angle-ordered polylines
    (no wrap). Triangle forms are the lathe forms: first ring is the
    lower boundary, second the upper, winding outward."""
    n, m = len(first), len(second)
    oi = ii = 0
    while oi < n - 1 or ii < m - 1:
        if ii == m - 1 or (oi < n - 1 and first_ang[oi + 1] <= second_ang[ii + 1]):
            mesh.face(group, [first[oi], second[ii], first[oi + 1]])
            oi += 1
        else:
            mesh.face(group, [first[oi], second[ii], second[ii + 1]])
            ii += 1


def _recess_core(mesh, outer, pts3d, floor_y, group_top, group_recess):
    """Shared recess construction: polygon top ring at per-vertex heights
    (flat cap or curved dome surface), prismatic walls, flat floor fan,
    zipper annulus from the outer ring to the polygon ring."""
    polygon = [(x, z) for (x, _y, z) in pts3d]
    top_ring = [mesh.v(x, y, z) for (x, y, z) in pts3d]
    floor_ring = [mesh.v(x, floor_y, z) for (x, z) in polygon]
    strip(mesh, top_ring, floor_ring, group_recess)
    center = mesh.v(0.0, floor_y, 0.0)
    fan(mesh, center, floor_ring, group_recess, flip=True)
    outer_ang = [2 * math.pi * i / SEG for i in range(SEG)]
    inner_ang = [math.atan2(z, x) % (2 * math.pi) for (x, z) in polygon]
    zipper_annulus(mesh, outer, outer_ang, top_ring, inner_ang, group_top)
    return outer


def face_checked(mesh, group, pts, want):
    """Emit a fan over pts (index list, planar polygon) as triangles from
    pts[0], flipping each triangle if its normal opposes the wanted
    direction (a unit-ish vector compared by dot product sign)."""
    p0 = mesh.verts[pts[0]]
    for i in range(1, len(pts) - 1):
        tri = [pts[0], pts[i], pts[i + 1]]
        a, b, c = (mesh.verts[tri[0]], mesh.verts[tri[1]], mesh.verts[tri[2]])
        ab = [b[k] - a[k] for k in range(3)]
        ac = [c[k] - a[k] for k in range(3)]
        n = (ab[1] * ac[2] - ab[2] * ac[1],
             ab[2] * ac[0] - ab[0] * ac[2],
             ab[0] * ac[1] - ab[1] * ac[0])
        if n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0:
            tri = [tri[0], tri[2], tri[1]]
        mesh.faces.append((group, tri))


# ---------------------------------------------------------------- builders
# All geometry_mm values come from the parametric source. Units: mm in,
# metres out (scale 0.001 applied at build).

def screw_base(mesh, g, n=SEG):
    """Tip + shank lathe at n sectors; returns length_m."""
    rs = g["shank_diameter"] / 2.0 * 0.001
    length = g["length_under_head"] * 0.001
    cham = g.get("tip_chamfer", 0.8) * 0.001
    rings = lathe(mesh, [(rs * 0.6, 0.0), (rs, cham), (rs, length)], "shank", n=n)
    bottom_center = mesh.v(0.0, 0.0, 0.0)
    fan(mesh, bottom_center, rings[0], "shank")  # default order winds -Y (outward)
    return length



def build_flat_slot(g):
    """True frustum with a milled slot channel. The head is the exact cone
    frustum; the channel cuts it with two vertical wall planes at
    z = +/-half, a flat floor at floor_y clipped to the cone (rectangle
    plus the two exit segments out to the floor-level cone radius), and
    cone patches above floor level whose lower edges are the F-level arcs
    and whose side edges are the wall/cone intersection segments. In side
    elevation the projected notch is therefore a rectangle: parallel
    walls, uniform width (the CRIT-P2-1 cure)."""
    mesh = Mesh()
    rs = g["shank_diameter"] / 2.0 * 0.001
    length = g["length_under_head"] * 0.001
    cham = g.get("tip_chamfer", 0.8) * 0.001
    rings = lathe(mesh, [(rs * 0.6, 0.0), (rs, cham), (rs, length)], "shank")
    bottom_center = mesh.v(0.0, 0.0, 0.0)
    fan(mesh, bottom_center, rings[0], "shank")

    rh = g["head_diameter"] / 2.0 * 0.001
    hh = g["head_height"] * 0.001
    top_y = length + hh
    floor_y = top_y - g["drive_depth"] * 0.001
    half = g["drive_width"] / 2.0 * 0.001
    # cone radius at floor level, and the wall/floor intersection abscissa
    r_f = rs + (rh - rs) * (floor_y - length) / hh
    xf = math.sqrt(r_f * r_f - half * half)
    xc = math.sqrt(rh * rh - half * half)
    tc = math.asin(half / rh)          # rim chord endpoint angle
    ph0 = math.asin(half / r_f)        # floor-level chord endpoint angle
    two_pi = 2 * math.pi

    def pt(x, y, z):
        return mesh.v(x, y, z)

    # corners: rim (top) and floor chord endpoints
    c_t_p = pt(xc, top_y, half)
    c_t_n = pt(-xc, top_y, half)
    c_t_nn = pt(-xc, top_y, -half)
    c_t_pn = pt(xc, top_y, -half)
    d_f_p = pt(xf, floor_y, half)
    d_f_n = pt(-xf, floor_y, half)
    d_f_nn = pt(-xf, floor_y, -half)
    d_f_pn = pt(xf, floor_y, -half)

    # The floor-level boundary is one loop shared by every surface that
    # meets it: circle samples plus the four chord corners (at radius xf,
    # inside the circle), angle-sorted. The lower cone band, the upper
    # patches, and the floor exit fans all take their edges from this
    # loop, so each of its edges carries exactly two faces.
    band_pts = [(two_pi * k / SEG, pt(r_f * math.cos(two_pi * k / SEG), floor_y,
                                      r_f * math.sin(two_pi * k / SEG)))
                for k in range(SEG)]
    band_pts += [(ph0, d_f_p), (math.pi - ph0, d_f_n),
                 (math.pi + ph0, d_f_nn), (two_pi - ph0, d_f_pn)]
    band_pts.sort(key=lambda t: t[0])
    f_loop = [idx for (_a, idx) in band_pts]
    f_loop_ang = [a for (a, _idx) in band_pts]
    base = rings[-1]
    base_ang = [two_pi * i / SEG for i in range(SEG)]
    zipper_annulus(mesh, base, base_ang, f_loop, f_loop_ang, "head")

    def loop_range(lo, hi):
        """F-loop points with unwrapped angles in (lo, hi), in order."""
        out = []
        for (a, idx) in band_pts:
            au = a + two_pi if a < ph0 else a
            if lo < au < hi:
                out.append((au, idx))
        return [idx for (_au, idx) in sorted(out)]

    # rim samples at top level, outside the band only (the notch
    # interrupts the rim inside the band), skipping any within 2.5
    # degrees of a chord angle
    chord_angles = [tc, math.pi - tc, math.pi + tc, two_pi - tc]
    rim = []  # (angle, index)
    for k in range(SEG):
        a = two_pi * k / SEG
        if abs(math.sin(a)) <= half / rh:
            continue
        if any(min(abs(a - ca), two_pi - abs(a - ca)) < math.radians(2.5)
               for ca in chord_angles):
            continue
        rim.append((a, pt(rh * math.cos(a), top_y, rh * math.sin(a))))

    def arc(pts, lo, hi):
        return [(a, idx) for (a, idx) in pts if lo < a < hi]

    # upper cone patches above floor level: zipper between the F-loop arc
    # (lower) and the rim arc (upper); the side edges are the wall/cone
    # intersection segments between the corner pairs
    rim_up = [(tc, c_t_p)] + arc(rim, tc, math.pi - tc) + [(math.pi - tc, c_t_n)]
    f_up = [d_f_p] + loop_range(ph0, math.pi - ph0) + [d_f_n]
    f_up_ang = [ph0] + [a for (a, _i) in sorted(
        [(a, idx) for (a, idx) in band_pts if ph0 < a < math.pi - ph0])] + [math.pi - ph0]
    zipper_open(mesh, f_up, f_up_ang,
                [i for (_a, i) in rim_up], [a for (a, _i) in rim_up], "head")
    rim_dn = [(math.pi + tc, c_t_nn)] + arc(rim, math.pi + tc, two_pi - tc) + [(two_pi - tc, c_t_pn)]
    f_dn = [d_f_nn] + loop_range(math.pi + ph0, two_pi - ph0) + [d_f_pn]
    f_dn_ang = [math.pi + ph0] + [a for (a, _i) in sorted(
        [(a, idx) for (a, idx) in band_pts if math.pi + ph0 < a < two_pi - ph0])] + [two_pi - ph0]
    zipper_open(mesh, f_dn, f_dn_ang,
                [i for (_a, i) in rim_dn], [a for (a, _i) in rim_dn], "head")

    # top faces: the two circular segments either side of the slot band
    seg_1 = [c_t_p] + [i for (_a, i) in arc(rim, tc, math.pi - tc)] + [c_t_n]
    seg_2 = [c_t_nn] + [i for (_a, i) in arc(rim, math.pi + tc, two_pi - tc)] + [c_t_pn]
    face_checked(mesh, "head_top", seg_1, (0.0, 1.0, 0.0))
    face_checked(mesh, "head_top", seg_2, (0.0, 1.0, 0.0))
    # slot walls: planar trapezoids in z = +/-half (wider at the rim in
    # their own plane; edge-on and parallel in side elevation)
    face_checked(mesh, "drive_recess", [c_t_p, c_t_n, d_f_n, d_f_p], (0.0, 0.0, -1.0))
    face_checked(mesh, "drive_recess", [c_t_nn, c_t_pn, d_f_pn, d_f_nn], (0.0, 0.0, 1.0))
    # floor: rectangle plus the two exit segments out to the F-level ring
    face_checked(mesh, "drive_recess", [d_f_n, d_f_p, d_f_pn, d_f_nn], (0.0, 1.0, 0.0))
    exit_1 = [d_f_pn] + loop_range(two_pi - ph0, two_pi + ph0) + [d_f_p]
    exit_2 = [d_f_n] + loop_range(math.pi - ph0, math.pi + ph0) + [d_f_nn]
    face_checked(mesh, "drive_recess", exit_1, (0.0, 1.0, 0.0))
    face_checked(mesh, "drive_recess", exit_2, (0.0, 1.0, 0.0))
    return mesh



def build_pan_phillips(g):
    mesh = Mesh()
    length = screw_base(mesh, g)
    rh = g["head_diameter"] / 2.0 * 0.001
    hh = g["head_height"] * 0.001
    rs = g["shank_diameter"] / 2.0 * 0.001
    # flat bearing underside (a short fillet step out from the shank), then
    # the rim rise and the chamfered top edge of the pan form
    rings = lathe(mesh, [(rs, length), (rh * 0.97, length),
                         (rh, length + 0.35 * hh), (rh * 0.97, length + 0.8 * hh),
                         (rh * 0.93, length + hh)], "head")
    top_y = length + hh
    w = g["drive_width"] / 2.0 * 0.001
    reach = 2.3 * 0.001  # cross extent 4.6 mm overall, inside the rim
    plus = [(reach, w), (w, w), (w, reach), (-w, reach), (-w, w), (-reach, w),
            (-reach, -w), (-w, -w), (-w, -reach), (w, -reach), (w, -w),
            (reach, -w)]
    cap_with_recess(mesh, rh * 0.93, top_y, plus, g["drive_depth"] * 0.001,
                    "head_top", "drive_recess")
    return mesh


def build_socket_cap(g):
    mesh = Mesh()
    length = screw_base(mesh, g)
    rh = g["head_diameter"] / 2.0 * 0.001
    hh = g["head_height"] * 0.001
    rs = g["shank_diameter"] / 2.0 * 0.001
    rings = lathe(mesh, [(rs, length), (rh, length + 0.06 * hh),
                         (rh, length + 0.94 * hh), (rh * 0.94, length + hh)], "head")
    top_y = length + hh
    r_corner = (g["drive_across_flats"] / math.sqrt(3.0)) * 0.001
    hexagon = [(r_corner * math.cos(k * math.pi / 3.0),
                r_corner * math.sin(k * math.pi / 3.0)) for k in range(6)]
    cap_with_recess(mesh, rh * 0.94, top_y, hexagon, g["drive_depth"] * 0.001,
                    "head_top", "drive_recess")
    return mesh


def build_button_torx(g):
    mesh = Mesh()
    length = screw_base(mesh, g)
    rh_mm = g["head_diameter"] / 2.0
    hh_mm = g["head_height"]
    rs = g["shank_diameter"] / 2.0 * 0.001
    # Spherical dome over a flat bearing underside. Sphere through the rim
    # (r = rh at t = 0) and the apex (t = hh at r = 0); centre at t = hh - R.
    # The Torx mouth follows the dome surface, so the modelled maximum
    # material height is the dome height at the star's inner vertices; the
    # source's dimensions_m states that measured height.
    big_r = (rh_mm * rh_mm + hh_mm * hh_mm) / (2.0 * hh_mm)
    centre = hh_mm - big_r

    def t_of_r(r_mm):
        return centre + math.sqrt(max(big_r * big_r - r_mm * r_mm, 0.0))

    profile = [(rs, length), (rh_mm * 0.001, length)]
    for r_mm in (4.6, 4.2, 3.8, 3.4, 3.0):
        profile.append((r_mm * 0.001, length + t_of_r(r_mm) * 0.001))
    rings = lathe(mesh, profile, "head")
    r_out = g["drive_outer_diameter"] / 2.0 * 0.001
    star = star_polygon(r_out, r_out * 0.78)
    pts3d = [(x, length + t_of_r(math.hypot(x, z) * 1000.0) * 0.001, z)
             for (x, z) in star]
    floor_y = length + (hh_mm - g["drive_depth"]) * 0.001
    _recess_core(mesh, rings[-1], pts3d, floor_y, "head_top", "drive_recess")
    return mesh


def build_hex_bolt(g):
    mesh = Mesh()
    length = screw_base(mesh, g)
    af = g["head_across_flats"] * 0.001
    hh = g["head_height"] * 0.001
    wf_t = g["washer_face_thickness"] * 0.001
    wf_r = af * 0.475
    rs = g["shank_diameter"] / 2.0 * 0.001
    wf_rings = lathe(mesh, [(rs, length), (wf_r, length), (wf_r, length + wf_t)], "washer_face")
    r_corner = af / math.sqrt(3.0)
    y0 = length + wf_t
    low = hex_ring_pts(mesh, r_corner, y0)
    strip(mesh, wf_rings[-1], low, "washer_face")
    high = hex_ring_pts(mesh, r_corner, y0 + hh * 0.82)
    cham = hex_ring_pts(mesh, r_corner, y0 + hh, scale=0.9)
    strip(mesh, low, high, "head")
    strip(mesh, high, cham, "head")
    center = mesh.v(0.0, y0 + hh, 0.0)
    fan(mesh, center, cham, "head", flip=True)  # top face winds +Y (outward)
    return mesh


def build_hex_nut(g):
    mesh = Mesh()
    af = g["head_across_flats"] * 0.001
    hn = g["head_height"] * 0.001
    rb = g["bore_diameter"] / 2.0 * 0.001
    r_corner = af / math.sqrt(3.0)
    # outer hex wall with chamfer rings at both faces; the chamfer ring's
    # across-flats equals chamfer_diameter, so its corner radius is
    # chamfer_diameter / sqrt(3)
    y_ch = hn * 0.14
    r_cham_corner = (g["chamfer_diameter"] * 0.001) / math.sqrt(3.0)
    b_full = hex_ring_pts(mesh, r_corner, y_ch)
    b_cham = hex_ring_pts(mesh, r_cham_corner, 0.0)
    t_cham = hex_ring_pts(mesh, r_cham_corner, hn)
    t_full = hex_ring_pts(mesh, r_corner, hn - y_ch)
    strip(mesh, b_cham, b_full, "head")
    strip(mesh, b_full, t_full, "head")
    strip(mesh, t_full, t_cham, "head")
    # bore wall (normals face the axis: build direction top -> bottom, so
    # its boundary edges agree with the face annuli on both rings)
    bore_b = ring_pts(mesh, rb, 0.0, HEX_SEG)
    bore_t = ring_pts(mesh, rb, hn, HEX_SEG)
    strip(mesh, bore_t, bore_b, "bore")
    # face annuli: hex ring -> bore ring
    strip(mesh, bore_b, b_cham, "head")
    strip(mesh, t_cham, bore_t, "head")
    return mesh


BUILDERS = {
    "FST-FLAT-SLOT": build_flat_slot,
    "FST-PAN-PHIL": build_pan_phillips,
    "FST-HEX-BOLT": build_hex_bolt,
    "FST-SOCK-CAP": build_socket_cap,
    "FST-BUTN-TORX": build_button_torx,
    "FST-HEX-NUT": build_hex_nut,
}


# ---------------------------------------------------------------- verify

def verify(mesh):
    verts, faces = mesh.verts, [f for (_g, f) in mesh.faces]
    edge_counts = Counter()
    directed = Counter()
    degenerate = 0
    volume = 0.0
    for f in faces:
        a, b, c = (verts[f[0]], verts[f[1]], verts[f[2]])
        ab = [b[i] - a[i] for i in range(3)]
        ac = [c[i] - a[i] for i in range(3)]
        cx = ab[1] * ac[2] - ab[2] * ac[1]
        cy = ab[2] * ac[0] - ab[0] * ac[2]
        cz = ab[0] * ac[1] - ab[1] * ac[0]
        if math.sqrt(cx * cx + cy * cy + cz * cz) < 1e-12:
            degenerate += 1
        volume += (a[0] * (b[1] * c[2] - b[2] * c[1])
                   - a[1] * (b[0] * c[2] - b[2] * c[0])
                   + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6.0
        for (p, q) in ((f[0], f[1]), (f[1], f[2]), (f[2], f[0])):
            edge_counts[tuple(sorted((p, q)))] += 1
            directed[(p, q)] += 1
    non_manifold = sum(1 for v in edge_counts.values() if v != 2)
    winding = sum(1 for v in directed.values() if v > 1)
    used = set()
    for f in faces:
        used.update(f)
    xs = [v[0] for v in verts]
    ys = [v[1] for v in verts]
    zs = [v[2] for v in verts]
    return {
        "vertices": len(verts),
        "faces": len(faces),
        "groups": len(set(g for (g, _f) in mesh.faces)),
        "edges": len(edge_counts),
        "degenerate_faces": degenerate,
        "non_manifold_edges": non_manifold,
        "inconsistent_winding_edges": winding,
        "orphan_vertices": len(verts) - len(used),
        "signed_volume_m3": volume,
        "bbox_m": {
            "w": round(max(xs) - min(xs), 5),
            "d": round(max(zs) - min(zs), 5),
            "h": round(max(ys) - min(ys), 5),
            "y_min": round(min(ys), 5),
            "y_max": round(max(ys), 5),
        },
    }


def flip_faces(mesh):
    mesh.faces = [(g, [f[0], f[2], f[1]]) for (g, f) in mesh.faces]


# ---------------------------------------------------------------- obj out

def write_obj(mesh, path, family_id, label):
    lines = [
        "# Common Pack Fastener Asset: %s" % family_id,
        "# Label: %s" % label,
        "# Basis: proxy | dimensional_claim: false | sync_mode: offline-only",
        "# Generated by packs/common/tools/generate_fasteners.py from the .param.json source; do not hand-edit.",
        "o %s" % family_id,
    ]
    for (x, y, z) in mesh.verts:
        lines.append("v %.5f %.5f %.5f" % (x, y, z))
    current = None
    for (group, f) in mesh.faces:
        if group != current:
            lines.append("g %s" % group)
            current = group
        lines.append("f %d %d %d" % (f[0] + 1, f[1] + 1, f[2] + 1))
    data = ("\n".join(lines) + "\n").encode("utf-8")
    with open(path, "wb") as fh:
        fh.write(data)
    return data


# ---------------------------------------------------------------- svg out

def svg_header(family_id, label, dims_text, finish_id, kind):
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460.0 428.0" width="460" height="428" role="img" aria-label="%s %s">' % (family_id, kind),
        '  <title>%s %s</title>' % (family_id, kind),
        '  <desc>Parametric %s for %s (%s), generated from the .param.json source.</desc>' % (kind.lower(), label, dims_text),
        '  <rect x="0" y="0" width="460.0" height="428.0" fill="#F8FAFC"/>',
        '  <rect x="12" y="12" width="436.0" height="46" rx="4" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>',
        '  <text x="24" y="33" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#0F172A">%s %s</text>' % (family_id, kind.upper()),
        '  <text x="24" y="49" font-family="Arial, sans-serif" font-size="10.5" fill="#334155">%s (%s)</text>' % (label, dims_text),
        '  <text x="436.0" y="33" text-anchor="end" font-family="Arial, sans-serif" font-size="10" font-weight="600" fill="#475569">%s</text>' % finish_id,
        '  <text x="436.0" y="49" text-anchor="end" font-family="Arial, sans-serif" font-size="9.5" fill="#64748B">common pack, mounts reference</text>',
    ]


def poly_pts(pts):
    return " ".join("%.1f,%.1f" % (x, y) for (x, y) in pts)


def plan_svg(param, slug):
    g = param["geometry_mm"]
    tok = param["finish_variants"][0]["color_tokens"]
    fid = param["family_id"]
    finish_id = param["finish_variants"][0]["finish_id"]
    cx, cy, scale = 230.0, 243.0, 17.0  # px per mm; head Ø10mm -> 170px
    head_r = (g.get("head_diameter") or g["head_across_flats"]) / 2.0
    dims_text = "head %.1f mm" % (head_r * 2)
    out = svg_header(fid, param["label"], dims_text, finish_id, "Top-Down Plan")
    out.append('  <g id="layer-hero">')
    drive = param["drive_form"]
    head_form = param["head_form"]
    if head_form.startswith("hex"):
        r_corner = head_r / math.cos(math.pi / 6.0)
        pts = [(cx + scale * r_corner * math.cos(k * math.pi / 3.0),
                cy + scale * r_corner * math.sin(k * math.pi / 3.0)) for k in range(6)]
        out.append('    <polygon points="%s" fill="%s" stroke="%s" stroke-width="1.6"/>' % (poly_pts(pts), tok["primary"], tok["stroke"]))
    else:
        out.append('    <circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" stroke="%s" stroke-width="1.6"/>' % (cx, cy, scale * head_r, tok["primary"], tok["stroke"]))
    if "bore_diameter" in g:
        out.append('    <circle cx="%.1f" cy="%.1f" r="%.1f" fill="#F8FAFC" stroke="%s" stroke-width="1.4"/>' % (cx, cy, scale * g["bore_diameter"] / 2.0, tok["stroke"]))
    if drive == "slotted":
        w = g["drive_width"] * scale
        out.append('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - scale * head_r, cy - w / 2.0, 2 * scale * head_r, w, tok["stroke"]))
    elif drive == "phillips_cross":
        w = g["drive_width"] * scale
        r = scale * head_r * 0.82
        out.append('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - r, cy - w / 2.0, 2 * r, w, tok["stroke"]))
        out.append('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - w / 2.0, cy - r, w, 2 * r, tok["stroke"]))
    elif drive == "hex_socket":
        rc = (g["drive_across_flats"] / math.sqrt(3.0)) * scale
        pts = [(cx + rc * math.cos(k * math.pi / 3.0), cy + rc * math.sin(k * math.pi / 3.0)) for k in range(6)]
        out.append('    <polygon points="%s" fill="%s"/>' % (poly_pts(pts), tok["stroke"]))
    elif drive == "torx_six_lobe":
        star = star_polygon(g["drive_outer_diameter"] / 2.0 * scale,
                            g["drive_outer_diameter"] / 2.0 * scale * 0.78)
        pts = [(cx + x, cy + z) for (x, z) in star]
        out.append('    <polygon points="%s" fill="%s"/>' % (poly_pts(pts), tok["stroke"]))
    out.append('  </g>')
    out.append('  <g id="layer-dims">')
    y = cy + scale * head_r + 18
    out.append('    <line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#0F172A" stroke-width="1"/>' % (cx - scale * head_r, y, cx + scale * head_r, y))
    out.append('    <text x="%.1f" y="%.1f" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="600" fill="#0F172A">HEAD %.1f mm</text>' % (cx, y + 14, head_r * 2))
    out.append('  </g>')
    out.append('</svg>')
    return ("\n".join(out) + "\n").encode("utf-8")


def elev_svg(param, slug):
    g = param["geometry_mm"]
    tok = param["finish_variants"][0]["color_tokens"]
    fid = param["family_id"]
    finish_id = param["finish_variants"][0]["finish_id"]
    scale = 9.0  # px per mm
    base_y = 372.0
    cx = 210.0
    total_h = param["dimensions_m"]["h"] * 1000.0
    dims_text = "overall %.1f mm" % total_h
    out = svg_header(fid, param["label"], dims_text, finish_id, "Front Elevation")

    def rect(x_mm, y0_mm, w_mm, h_mm, fill, stroke_w=1.4):
        return ('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" stroke="%s" stroke-width="%.1f"/>'
                % (cx + x_mm * scale, base_y - (y0_mm + h_mm) * scale, w_mm * scale, h_mm * scale, fill, tok["stroke"], stroke_w))

    out.append('  <g id="layer-hero">')
    if fid == "FST-HEX-NUT":
        af = g["head_across_flats"]
        hn = g["head_height"]
        out.append('    ' + rect(-af / 2.0, 0, af, hn, tok["primary"]).strip())
        bore = g["bore_diameter"]
        out.append('    ' + rect(-bore / 2.0, 0, bore, hn, "#F8FAFC").strip())
    else:
        rs = g["shank_diameter"] / 2.0
        length = g["length_under_head"]
        out.append('    ' + rect(-rs, 0, 2 * rs, length, tok["secondary"]).strip())
        hh = g["head_height"]
        if fid == "FST-FLAT-SLOT":
            rh = g["head_diameter"] / 2.0
            pts = [(cx - rs * scale, base_y - length * scale),
                   (cx + rs * scale, base_y - length * scale),
                   (cx + rh * scale, base_y - (length + hh) * scale),
                   (cx - rh * scale, base_y - (length + hh) * scale)]
            out.append('    <polygon points="%s" fill="%s" stroke="%s" stroke-width="1.4"/>' % (poly_pts(pts), tok["primary"], tok["stroke"]))
            w = g["drive_width"] * scale
            out.append('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - w / 2.0, base_y - (length + hh) * scale, w, g["drive_depth"] * scale, "#F8FAFC"))
        elif fid == "FST-HEX-BOLT":
            af = g["head_across_flats"]
            wf = g["washer_face_thickness"]
            out.append('    ' + rect(-af * 0.475, length, af * 0.95, wf, tok["primary"]).strip())
            out.append('    ' + rect(-af / 2.0, length + wf, af, hh, tok["primary"]).strip())
        elif fid == "FST-BUTN-TORX":
            # spherical dome silhouette with the socket notch at the crown;
            # the mouth follows the dome, the floor sits at hh - depth
            rh = g["head_diameter"] / 2.0
            big_r = (rh * rh + hh * hh) / (2.0 * hh)
            centre = hh - big_r

            def t_of_r(r_mm):
                return centre + math.sqrt(max(big_r * big_r - r_mm * r_mm, 0.0))

            mouth = g["drive_outer_diameter"] / 2.0
            pts = []
            xs = [rh * k / 8.0 for k in range(8, -1, -1)]
            for x in xs:
                if abs(x) >= mouth:
                    pts.append((cx + x * scale, base_y - (length + t_of_r(abs(x))) * scale))
            pts.append((cx + mouth * scale, base_y - (length + hh - g["drive_depth"]) * scale))
            pts.append((cx - mouth * scale, base_y - (length + hh - g["drive_depth"]) * scale))
            for x in [-v for v in xs]:
                if abs(x) >= mouth:
                    pts.append((cx + x * scale, base_y - (length + t_of_r(abs(x))) * scale))
            pts.append((cx - rh * scale, base_y - length * scale))
            pts.append((cx + rh * scale, base_y - length * scale))
            out.append('    <polygon points="%s" fill="%s" stroke="%s" stroke-width="1.4"/>' % (poly_pts(pts), tok["primary"], tok["stroke"]))
        else:
            rh = g["head_diameter"] / 2.0
            out.append('    ' + rect(-rh, length, 2 * rh, hh, tok["primary"]).strip())
            if fid == "FST-SOCK-CAP":
                w = g["drive_across_flats"] * scale
                out.append('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - w / 2.0, base_y - (length + hh) * scale, w, g["drive_depth"] * scale, "#F8FAFC"))
            elif fid == "FST-PAN-PHIL":
                w = g["drive_width"] * scale
                out.append('    <rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s"/>' % (cx - w / 2.0, base_y - (length + hh) * scale, w, g["drive_depth"] * scale, "#F8FAFC"))
    out.append('  </g>')
    out.append('  <g id="layer-dims">')
    x = cx + 120.0
    out.append('    <line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#0F172A" stroke-width="1"/>' % (x, base_y, x, base_y - total_h * scale))
    out.append('    <text x="%.1f" y="%.1f" font-family="Arial, sans-serif" font-size="10" font-weight="600" fill="#0F172A">H = %.1f mm</text>' % (x + 5, base_y - total_h * scale / 2.0, total_h))
    out.append('    <line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#0F172A" stroke-width="1"/>' % (cx - 100.0, base_y + 10, cx + 100.0, base_y + 10))
    out.append('  </g>')
    out.append('</svg>')
    return ("\n".join(out) + "\n").encode("utf-8")


# ---------------------------------------------------------------- main

SLUGS = {
    "FST-FLAT-SLOT": "fst-flat-slot",
    "FST-PAN-PHIL": "fst-pan-phillips",
    "FST-HEX-BOLT": "fst-hex-bolt",
    "FST-SOCK-CAP": "fst-socket-cap",
    "FST-BUTN-TORX": "fst-button-torx",
    "FST-HEX-NUT": "fst-hex-nut",
}


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pack-root", default=os.path.join(
        os.path.dirname(os.path.abspath(__file__)), ".."))
    args = ap.parse_args()
    root = os.path.abspath(args.pack_root)
    assets = os.path.join(root, "assets")
    geom_dir = os.path.join(assets, "geometry")
    families = []
    problems = []

    for fid in sorted(SLUGS):
        slug = SLUGS[fid]
        param_path = os.path.join(geom_dir, slug + ".param.json")
        with open(param_path, "r", encoding="utf-8") as fh:
            param = json.load(fh)
        g = param["geometry_mm"]
        mesh = BUILDERS[fid](g)
        stats = verify(mesh)
        if stats["signed_volume_m3"] < 0:
            flip_faces(mesh)
            stats = verify(mesh)
        for key in ("degenerate_faces", "non_manifold_edges",
                    "inconsistent_winding_edges", "orphan_vertices"):
            if stats[key] != 0:
                problems.append("%s: %s=%d" % (fid, key, stats[key]))
        if stats["signed_volume_m3"] <= 0:
            problems.append("%s: non-positive signed volume" % fid)
        dims = param["dimensions_m"]
        bb = stats["bbox_m"]
        delta = {
            "dw": round(bb["w"] - dims["w"], 5),
            "dd": round(bb["d"] - dims["d"], 5),
            "dh": round(bb["h"] - dims["h"], 5),
        }
        if any(abs(v) > 0.0002 for v in delta.values()):
            problems.append("%s: bbox delta %s" % (fid, delta))

        obj_rel = "obj/%s.obj" % slug
        obj_path = os.path.join(assets, obj_rel)
        obj_data = write_obj(mesh, obj_path, fid, param["label"])
        stats["bytes"] = len(obj_data)
        stats_out = {k: stats[k] for k in (
            "vertices", "faces", "groups", "bytes", "edges", "degenerate_faces",
            "non_manifold_edges", "inconsistent_winding_edges", "bbox_m")}
        stats_out["bbox_delta_m"] = delta

        top_data = plan_svg(param, slug)
        elev_data = elev_svg(param, slug)
        top_rel = "svg/plan/%s-top.svg" % slug
        elev_rel = "svg/elev/%s-elev.svg" % slug
        with open(os.path.join(assets, top_rel), "wb") as fh:
            fh.write(top_data)
        with open(os.path.join(assets, elev_rel), "wb") as fh:
            fh.write(elev_data)

        param["geometry_ref"] = {
            "obj_path": obj_rel,
            "obj_sha256": sha256(obj_data),
            "reusable_single_mesh": True,
            "reference_form": "common:<pack>/assets/obj path resolved through the mounts closure; never copied into a working pack",
            "mesh_verification": stats_out,
        }
        param["svg_refs"] = {"top_down": top_rel, "front_elevation": elev_rel}
        param_data = (json.dumps(param, indent=2) + "\n").encode("utf-8")
        with open(param_path, "wb") as fh:
            fh.write(param_data)

        families.append({
            "family_id": fid,
            "group": param["group"],
            "label": param["label"],
            "head_form": param["head_form"],
            "drive_form": param["drive_form"],
            "standard_ref": param["standard_ref"],
            "dimensions_m": dims,
            "files": {
                "obj": {"path": obj_rel, "bytes": len(obj_data), "sha256": sha256(obj_data)},
                "param_json": {"path": "geometry/%s.param.json" % slug,
                               "bytes": len(param_data), "sha256": sha256(param_data)},
                "svg_top": {"path": top_rel, "bytes": len(top_data), "sha256": sha256(top_data)},
                "svg_elev": {"path": elev_rel, "bytes": len(elev_data), "sha256": sha256(elev_data)},
            },
            "mesh_verification": stats_out,
        })
        print("%s verts=%d faces=%d groups=%d degen=%d nonmanifold=%d winding=%d vol=%.3e"
              % (fid, stats["vertices"], stats["faces"], stats["groups"],
                 stats["degenerate_faces"], stats["non_manifold_edges"],
                 stats["inconsistent_winding_edges"], stats["signed_volume_m3"]))

    manifest = {
        "schema": "fastener-assets-manifest",
        "pack_id": "common",
        "class": "fasteners",
        "generator": "tools/generate_fasteners.py",
        "summary": {
            "classes": len(families),
            "obj_files": len(families),
            "param_json_files": len(families),
            "svg_files": 2 * len(families),
            "total_vertices": sum(f["mesh_verification"]["vertices"] for f in families),
            "total_faces": sum(f["mesh_verification"]["faces"] for f in families),
            "degenerate_faces_total": sum(f["mesh_verification"]["degenerate_faces"] for f in families),
            "non_manifold_edges_total": sum(f["mesh_verification"]["non_manifold_edges"] for f in families),
            "inconsistent_winding_edges_total": sum(f["mesh_verification"]["inconsistent_winding_edges"] for f in families),
            "total_obj_bytes": sum(f["files"]["obj"]["bytes"] for f in families),
        },
        "families": families,
        "basis": "proxy",
        "dimensional_claim": False,
    }
    with open(os.path.join(assets, "fastener-manifest.json"), "wb") as fh:
        fh.write((json.dumps(manifest, indent=2) + "\n").encode("utf-8"))

    if problems:
        print("PROBLEMS:")
        for p in problems:
            print(" -", p)
        return 1
    print("OK: %d fastener classes generated" % len(families))
    return 0


if __name__ == "__main__":
    sys.exit(main())
