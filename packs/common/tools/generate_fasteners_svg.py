#!/usr/bin/env python3
"""SVG views for the common pack fastener asset class.
The plan and elevation renderers for generate_fasteners.py, with the Torx star outline polygon they share with the mesh builders.
Split into their own module for the line cap; rendering behavior is unchanged.
The generator's outputs are byte-identical to the single-file form.

Emission carries the SVG zoom form (SPEC.md, section "SVG zoom
form"): strokes are screen-priced under non-scaling-stroke, and each
view's texts stand in its text-layer companion (pdf-text-layer-v1),
returned beside the SVG bytes: the header's three lines as furniture
spans, the dimension line's text as a label span.
"""

import json
import math
import re

CANVAS_W = 460.0
CANVAS_H = 428.0


def _price_width(w):
    if w >= 5:
        return None  # drawn mass: geometry, no effect
    if w >= 3.5:
        return 2.5
    if w > 2.25:
        return 2.0
    if w > 1.65:
        return 1.5
    if w > 1.2:
        return 1.25
    return 1.0


def _fmt_w(v):
    return "%g" % v


_SHAPE_TAGS = {"rect", "line", "path", "polyline", "polygon", "circle", "ellipse"}


def _price_own_width(attrs):
    wm = re.search(r'stroke-width="([\d.]+)"', attrs)
    if not wm:
        return attrs, False
    priced = _price_width(float(wm.group(1)))
    if priced is None:
        return attrs, True
    return attrs.replace(wm.group(0), 'stroke-width="%s"' % _fmt_w(priced), 1), False


def apply_stroke_form(svg_text):
    # Mirror of packs/motor-t/scripts/svg_zoom_form.mjs applyStrokeForm:
    # a shape takes the effect when a stroke is in effect for it, its
    # own or inherited from an ancestor group; a width is priced
    # wherever it stands; mass widths (>= 5) stand and take no effect.
    stack = []

    def repl(m):
        close, tag, attrs, slash = m.group(1), m.group(2), m.group(3), m.group(4)
        if tag == "g":
            if close:
                if stack:
                    stack.pop()
                return m.group(0)
            attrs, _mass = _price_own_width(attrs)
            if not slash:
                sm = re.search(r'stroke="([^"]*)"', attrs)
                stack.append(sm.group(1) if sm else None)
            return "<g%s%s>" % (attrs, slash)
        if close or tag not in _SHAPE_TAGS:
            return m.group(0)
        sm = re.search(r'stroke="([^"]*)"', attrs)
        effective = sm.group(1) if sm else None
        if effective is None:
            for inherited in reversed(stack):
                if inherited is not None:
                    effective = inherited
                    break
        if effective is None or effective == "none" or "vector-effect=" in attrs:
            return m.group(0)
        attrs, mass = _price_own_width(attrs)
        if mass:
            return m.group(0)
        return '<%s%s vector-effect="non-scaling-stroke"%s>' % (tag, attrs, slash)

    return re.sub(r'<(/?)([a-zA-Z][\w:-]*)\b((?:\s+[^<>]*?)?)(/?)>', repl, svg_text)


def _span(text, x, y, size, weight, anchor, fill, kind):
    est_w = len(text) * size * 0.5
    if anchor == "middle":
        x0 = x - est_w / 2.0
    elif anchor == "end":
        x0 = x - est_w
    else:
        x0 = x
    return {
        "str": text,
        "x": round(x0 / CANVAS_W, 4),
        "y": round((y - size) / CANVAS_H, 4),
        "w": round(est_w / CANVAS_W, 4),
        "h": round(size / CANVAS_H, 4),
        "kind": kind,
        "size": size,
        "weight": weight,
        "anchor": anchor,
        "fill": fill,
        "mono": False,
    }


def finish(lines, spans, doc_id, slug):
    svg_text = apply_stroke_form("\n".join(lines) + "\n")
    envelope = {
        "schema": "pdf-text-layer-v1",
        "doc_id": doc_id,
        "plate_id": slug,
        "page_num": 1,
        "width_pt": CANVAS_W,
        "height_pt": CANVAS_H,
        "has_text_layer": len(spans) > 0,
        "full_text": " ".join(s["str"] for s in spans),
        "spans": spans,
    }
    return svg_text.encode("utf-8"), envelope


def write_inventory(path, envelope):
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(json.dumps(envelope, indent=2) + "\n")


def star_polygon(r_out, r_in):
    poly = []
    for k in range(12):
        r = r_out if k % 2 == 0 else r_in
        a = k * math.pi / 6.0
        poly.append((r * math.cos(a), r * math.sin(a)))
    return poly


# ---------------------------------------------------------------- svg out

def svg_header(family_id, label, dims_text, finish_id, kind):
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460.0 428.0" width="460" height="428" role="img" aria-label="%s %s">' % (family_id, kind),
        '  <title>%s %s</title>' % (family_id, kind),
        '  <rect x="0" y="0" width="460.0" height="428.0" fill="#F8FAFC"/>',
        '  <rect x="12" y="12" width="436.0" height="46" rx="4" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>',
    ]
    spans = [
        _span("%s %s" % (family_id, kind.upper()), 24, 33, 13, "700", "start", "#0F172A", "furniture"),
        _span("%s (%s)" % (label, dims_text), 24, 49, 10.5, "400", "start", "#334155", "furniture"),
        _span(finish_id, 436.0, 33, 10, "600", "end", "#475569", "furniture"),
    ]
    return lines, spans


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
    out, spans = svg_header(fid, param["label"], dims_text, finish_id, "Top-Down Plan")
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
    spans.append(_span("HEAD %.1f mm" % (head_r * 2), cx, y + 14, 10, "600", "middle", "#0F172A", "label"))
    out.append('  </g>')
    out.append('</svg>')
    return finish(out, spans, "%s Top-Down Plan" % fid, slug)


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
    out, spans = svg_header(fid, param["label"], dims_text, finish_id, "Front Elevation")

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
    spans.append(_span("H = %.1f mm" % total_h, x + 5, base_y - total_h * scale / 2.0, 10, "600", "start", "#0F172A", "label"))
    out.append('    <line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#0F172A" stroke-width="1"/>' % (cx - 100.0, base_y + 10, cx + 100.0, base_y + 10))
    out.append('  </g>')
    out.append('</svg>')
    return finish(out, spans, "%s Front Elevation" % fid, slug)
