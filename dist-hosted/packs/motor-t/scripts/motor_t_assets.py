"""Geometry and SVG asset builders for packs/motor-t/ (split from generate-motor-t-pack.py)."""
from __future__ import annotations

import json
import math
import os
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(os.environ.get("EAF_REPO_ROOT", ".")).resolve()
OUT = ROOT / "packs" / "motor-t"
REF_DATE = "2026-12-20"


def ensure_dir(p: Path) -> Path:
    p.mkdir(parents=True, exist_ok=True)
    return p


def write_json(path: Path, data: object) -> None:
    ensure_dir(path.parent)
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def xml_esc(s: str) -> str:
    return (
        s.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
        .replace("'", "&apos;")
    )


class ObjBuilder:
    def __init__(self, header: str) -> None:
        self.lines = [f"# {header}", "# LOD 0-1 proxy silhouette (fastener-free, dimensional_claim: false)"]
        self.v_count = 0

    def add_box(self, name: str, cx: float, cy: float, cz: float, sx: float, sy: float, sz: float) -> None:
        hx, hy, hz = sx / 2.0, sy / 2.0, sz / 2.0
        self.lines.append(f"o {name}")
        pts = [
            (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
            (cx + hx, cy + hy, cz - hz), (cx - hx, cy + hy, cz - hz),
            (cx - hx, cy - hy, cz + hz), (cx + hx, cy - hy, cz + hz),
            (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
        ]
        base = self.v_count + 1
        for x, y, z in pts:
            self.lines.append(f"v {x:.3f} {y:.3f} {z:.3f}")
        self.v_count += 8
        for a, b, c, d in [(0,1,2,3),(4,7,6,5),(0,4,5,1),(2,6,7,3),(1,5,6,2),(0,3,7,4)]:
            self.lines.append(f"f {base+a} {base+b} {base+c} {base+d}")

    def add_cyl_x(self, name: str, cx: float, cy: float, cz: float, radius: float, width: float, segs: int = 8) -> None:
        self.lines.append(f"o {name}")
        hx = width / 2.0
        base = self.v_count + 1
        for side in (-hx, hx):
            for i in range(segs):
                ang = 2.0 * math.pi * i / segs
                self.lines.append(f"v {cx + side:.3f} {cy + radius * math.cos(ang):.3f} {cz + radius * math.sin(ang):.3f}")
        self.v_count += 2 * segs
        for i in range(segs):
            nxt = (i + 1) % segs
            self.lines.append(f"f {base+i} {base+nxt} {base+segs+nxt} {base+segs+i}")
        self.lines.append("f " + " ".join(str(base + i) for i in range(segs - 1, -1, -1)))
        self.lines.append("f " + " ".join(str(base + segs + i) for i in range(segs)))

    def write(self, path: Path) -> None:
        ensure_dir(path.parent)
        path.write_text("\n".join(self.lines) + "\n", encoding="utf-8")


def write_svg(path: Path, width: int, height: int, body: str, title: str, data_attrs: str = "") -> None:
    ensure_dir(path.parent)
    extra = f" {data_attrs}" if data_attrs else ""
    svg = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}"{extra}>\n'
        f"  <title>{xml_esc(title)}</title>\n"
        f"{body}\n"
        "</svg>\n"
    )
    ET.fromstring(svg)
    path.write_text(svg, encoding="utf-8")



def _obj_subdir(name: str) -> str:
    if name.startswith("hmmwv_"):
        return "hmmwv"
    if name.startswith("m1102_"):
        return "trailers"
    return "mtvr-jltv"


def _tool_subdir(name: str) -> str:
    m = re.match(r"MT-TOOL-(\d+)-", name)
    idx = int(m.group(1)) if m else 1
    if idx <= 7:
        return "set-01-07"
    if idx <= 14:
        return "set-08-14"
    if idx <= 21:
        return "set-15-21"
    if idx <= 28:
        return "set-22-28"
    if idx <= 35:
        return "set-29-35"
    if idx <= 42:
        return "set-36-42"
    return "set-43-48"


def generate_vehicle_assets():
    obj_dir = OUT / "assets" / "obj"
    vehicles = [
        ("hmmwv_m1152_iter-1", "AM General M1152A1 Cargo", 4.93, 2.31, 1.91, 0.47, "#5c6b4d"),
        ("hmmwv_m1151_iter-1", "AM General M1151A1 B1", 4.93, 2.31, 1.99, 0.47, "#4f5e42"),
        ("hmmwv_m1165_iter-1", "AM General M1165A1 Cmd", 4.93, 2.21, 1.91, 0.47, "#647254"),
        ("mtvr_mk23_iter-1", "Oshkosh MTVR MK23", 7.99, 2.49, 3.59, 0.65, "#4a563d"),
        ("jltv_m1279_iter-1", "Oshkosh JLTV M1279", 6.22, 2.49, 2.60, 0.56, "#6b6e52"),
        ("m1102_trailer_iter-1", "M1102 Trailer", 3.35, 2.13, 1.32, 0.44, "#58624b"),
        ("mtvr_mk36_wrecker_iter-1", "Oshkosh MK36 Wrecker", 9.40, 2.49, 3.65, 0.65, "#444d38"),
    ]
    for slug, label, length, width, height, wr, color in vehicles:
        ob = ObjBuilder(f"{label} (LOD 0 reference proxy)")
        ob.add_box("chassis", 0, 0, wr + 0.25, width, length * 0.92, 0.38)
        ob.add_box("cab", 0, length * 0.14, wr + 0.78, width * 0.90, length * 0.42, height - wr - 0.35)
        if "trailer" not in slug:
            ob.add_box("hood", 0, length * 0.34, wr + 0.55, width * 0.80, length * 0.24, 0.48)
        if "wrecker" in slug:
            ob.add_box("boom", 0, -length * 0.18, height * 0.85, 0.70, length * 0.52, 0.62)
        for sx in (-width * 0.46, width * 0.46):
            for sy in (-length * 0.32, length * 0.30):
                ob.add_cyl_x(f"wheel_{sx:.1f}_{sy:.1f}", sx, sy, wr, wr, 0.30, segs=8)
        ob.write(obj_dir / f"{slug}.obj")
        base_name = slug.replace("_iter-1", "")
        write_svg(obj_dir / f"{base_name}_top_iter-1.svg", 240, 140,
                  f'  <rect x="20" y="25" width="200" height="90" rx="6" fill="{color}" stroke="#1f2920" stroke-width="2"/>\n'
                  f'  <rect x="130" y="34" width="62" height="72" rx="4" fill="#3a4533" stroke="#1f2920" stroke-width="1.5"/>\n'
                  f'  <text x="120" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">{xml_esc(label)} TOP ({length:.2f}x{width:.2f}m)</text>',
                  f"{label} Top Ortho")
        write_svg(obj_dir / f"{base_name}_side_iter-1.svg", 240, 140,
                  f'  <rect x="22" y="42" width="196" height="56" rx="4" fill="{color}" stroke="#1f2920" stroke-width="2"/>\n'
                  f'  <rect x="122" y="26" width="64" height="32" rx="3" fill="#3a4533" stroke="#1f2920" stroke-width="1.5"/>\n'
                  f'  <circle cx="66" cy="98" r="18" fill="#22252a" stroke="#111" stroke-width="2"/>\n'
                  f'  <circle cx="176" cy="98" r="18" fill="#22252a" stroke="#111" stroke-width="2"/>\n'
                  f'  <text x="120" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">{xml_esc(label)} SIDE (H={height:.2f}m)</text>',
                  f"{label} Side Ortho")
        write_svg(obj_dir / f"{base_name}_front_iter-1.svg", 160, 140,
                  f'  <rect x="30" y="28" width="100" height="68" rx="5" fill="{color}" stroke="#1f2920" stroke-width="2"/>\n'
                  f'  <rect x="42" y="38" width="76" height="24" rx="2" fill="#89a3b2" stroke="#1f2920" stroke-width="1.5"/>\n'
                  f'  <rect x="28" y="88" width="22" height="26" rx="3" fill="#22252a"/>\n'
                  f'  <rect x="110" y="88" width="22" height="26" rx="3" fill="#22252a"/>\n'
                  f'  <text x="80" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">{xml_esc(label)} FRONT</text>',
                  f"{label} Front Ortho")


def generate_bay_assets():
    bay_dir = OUT / "assets" / "bay"
    shell = ObjBuilder("Motor T Main Garage Shell 53.0 x 22.5 x 7.5 m (basis: proxy, dimensional_claim: false)")
    shell.add_box("floor_slab", 0, 0, -0.15, 53.0, 22.5, 0.30)
    shell.add_box("north_wall", 0, 11.15, 3.75, 53.0, 0.25, 7.50)
    shell.add_box("west_wall", -26.375, 0, 3.75, 0.25, 22.5, 7.50)
    shell.add_box("east_wall", 26.375, 0, 3.75, 0.25, 22.5, 7.50)
    shell.add_box("south_lintel", 0, -11.15, 6.20, 53.0, 0.25, 2.60)
    shell.write(bay_dir / "mt_garage_shell_iter-1.obj")

    bay_items = [
        ("mt_bay_lift_pit_iter-1", "Stertil-Koni ST 1075 Lift & Pit", 6.5, 12.2, 4.2),
        ("mt_pol_berm_rack_iter-1", "New Pig Berm & Shell Drum Rack", 5.0, 6.5, 2.2),
        ("mt_parts_cage_iter-1", "Vidmar Class IX Parts Cage", 11.0, 6.5, 3.0),
        ("mt_tool_crib_iter-1", "Snap-on / Fluke Tool Crib", 10.0, 6.5, 2.6),
        ("mt_battery_hazmat_iter-1", "Justrite 894500 & NOCO Charging", 9.0, 6.5, 2.4),
        ("mt_dispatch_desk_iter-1", "Admin / MMO / Dispatch Desk", 12.0, 6.5, 2.4),
    ]
    for slug, title, w, d, h in bay_items:
        ob = ObjBuilder(f"{title} (proxy, fastener-free)")
        ob.add_box(slug, 0, 0, h / 2, w * 0.85, d * 0.85, h * 0.75)
        ob.write(bay_dir / f"{slug}.obj")

    bays = [
        ("MT-BAY-01", "BAY 1 (PIT)", 6.0, "#dce5ee"), ("MT-BAY-02", "BAY 2 (LIFT)", 6.0, "#dce5ee"),
        ("MT-BAY-03", "BAY 3 (HMMWV)", 6.0, "#e2ece2"), ("MT-BAY-04", "BAY 4 (HMMWV)", 6.0, "#e2ece2"),
        ("MT-BAY-05", "BAY 5 (MTVR)", 7.0, "#e9e5d8"), ("MT-BAY-06", "BAY 6 (JLTV)", 7.0, "#e9e5d8"),
        ("MT-BAY-07", "BAY 7 (WRECKER)", 8.0, "#eadcd8"), ("MT-BAY-08W", "WELD / TIRE", 7.0, "#e6dde8"),
    ]
    north_core = [
        ("MT-BAY-10", "CORE / ADMIN / MMO", 12.0, "#f1f3f5"),
        ("MT-BAY-07P", "VIDMAR PARTS CAGE", 11.0, "#eef3ec"),
        ("MT-BAY-08", "TOOL CRIB & TMDE", 10.0, "#edf2f7"),
        ("MT-BAY-09", "BATTERY / NOCO", 9.0, "#fdf2df"),
        ("MT-BAY-06P", "JUSTRITE POL", 11.0, "#fae6e3"),
    ]
    elems = ['  <rect x="25" y="25" width="530" height="225" fill="#fafbfc" stroke="#22303c" stroke-width="2.5"/>']
    x = 25.0
    for zid, lbl, wm, fill in north_core:
        pw = wm * 10
        elems.append(f'  <g data-zone="{zid}"><rect x="{x:.0f}" y="25" width="{pw:.0f}" height="65" fill="{fill}" stroke="#445666" stroke-width="1"/>'
                     f'<text x="{x+pw/2:.0f}" y="61" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="600" fill="#1e2a34">{xml_esc(lbl)}</text></g>')
        x += pw
    elems.append('  <g data-zone="MT-BAY-LANE"><rect x="25" y="90" width="530" height="30" fill="#fff6d6" stroke="#b59410" stroke-width="1" stroke-dasharray="4,2"/>'
                 '<text x="290" y="108" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#6b5605">EAST-WEST INTERIOR CIRCULATION &amp; EGRESS CORRIDOR (3.0 m)</text></g>')
    x = 25.0
    for zid, lbl, wm, fill in bays:
        pw = wm * 10
        elems.append(f'  <g data-zone="{zid}"><rect x="{x:.0f}" y="120" width="{pw:.0f}" height="130" fill="{fill}" stroke="#445666" stroke-width="1"/>'
                     f'<text x="{x+pw/2:.0f}" y="182" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="600" fill="#1e2a34">{xml_esc(lbl)}</text>'
                     f'<text x="{x+pw/2:.0f}" y="196" text-anchor="middle" font-family="sans-serif" font-size="7.5" fill="#516170">{wm:.1f}x13.0 m</text>'
                     f'<line x1="{x+8:.0f}" y1="250" x2="{x+pw-8:.0f}" y2="250" stroke="#c87d1a" stroke-width="3"/></g>')
        x += pw
    elems.append('  <text x="290" y="272" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#33414e">MOTOR T GARAGE BAY - 53.0 x 22.5 m (1,192.5 m²) · basis: proxy · dimensional_claim: false · Zero Real Addresses/GPS</text>')
    write_svg(bay_dir / "mt_garage_floorplan_iter-1.svg", 580, 285, "\n".join(elems), "Motor T Garage Bay Floorplan", 'data-basis="proxy" data-dimensional-claim="false"')
    write_svg(bay_dir / "mt_garage_elevation_iter-1.svg", 580, 180,
              '  <rect x="25" y="40" width="530" height="90" fill="#eef2f5" stroke="#22303c" stroke-width="2"/>\n'
              '  <rect x="45" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n'
              '  <rect x="105" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n'
              '  <rect x="165" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n'
              '  <rect x="225" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n'
              '  <rect x="285" y="55" width="54" height="75" fill="#cbd5df" stroke="#475569"/>\n'
              '  <rect x="355" y="55" width="54" height="75" fill="#cbd5df" stroke="#475569"/>\n'
              '  <rect x="425" y="50" width="64" height="80" fill="#cbd5df" stroke="#475569"/>\n'
              '  <text x="290" y="156" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#33414e">SOUTH ELEVATION - 7 OH Doors + Weld/Tire Bay · Clear H=7.5 m Proxy</text>',
              "Motor T Garage Elevation")
    for slug, title, w, d, h in bay_items:
        base = slug.replace("_iter-1", "")
        write_svg(bay_dir / f"{base}_ortho_iter-1.svg", 180, 120,
                  f'  <rect x="20" y="20" width="140" height="72" rx="4" fill="#dfe7ee" stroke="#2f4050" stroke-width="2"/>\n'
                  f'  <text x="90" y="60" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="600" fill="#1e2a34">{xml_esc(title[:28])}</text>\n'
                  f'  <text x="90" y="108" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#516170">{w:.1f} x {d:.1f} x {h:.1f} m</text>',
                  f"{title} Ortho")


def generate_yard_assets():
    yard_dir = OUT / "assets" / "yard"
    yf = ObjBuilder("Motor Pool Yard Frame 95 x 55 m (privacy-clean schematic)")
    yf.add_box("yard_apron", 0, 0, -0.10, 95.0, 55.0, 0.20)
    yf.add_box("wash_pad", -32.0, -18.0, 0.15, 16.0, 10.0, 0.30)
    yf.write(yard_dir / "mt_yard_frame_iter-1.obj")
    wf = ObjBuilder("Wash Rack & Fuel Dispensing Island (proxy)")
    wf.add_box("fuel_island", 0, 0, 0.6, 8.0, 3.0, 1.2)
    wf.write(yard_dir / "mt_wash_fuel_island_iter-1.obj")

    yard_svg = "\n".join([
        '  <rect x="20" y="20" width="560" height="310" fill="#f3f4f2" stroke="#2f3a32" stroke-width="2"/>',
        '  <g data-zone="MT-LOT-READY"><rect x="40" y="40" width="220" height="110" fill="#e1eee0" stroke="#3c6e47" stroke-width="1.5"/>'
        '<text x="150" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#23442a">MT-LOT-READY (Dispatch Line)</text>'
        '<text x="150" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#2f5a38">Cluster Badge: 36 FMC Platforms</text></g>',
        '  <g data-zone="MT-LOT-DEADLINE"><rect x="280" y="40" width="140" height="110" fill="#fae5e3" stroke="#9e2f24" stroke-width="1.5"/>'
        '<text x="350" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="600" fill="#701c14">MT-LOT-DEADLINE</text>'
        '<text x="350" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#8b281f">NMCM / NMCS / HOLD</text></g>',
        '  <g data-zone="MT-LOT-PMCS"><rect x="440" y="40" width="120" height="110" fill="#fff5d6" stroke="#a67c00" stroke-width="1.5"/>'
        '<text x="500" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="600" fill="#6b5100">MT-LOT-PMCS</text>'
        '<text x="500" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#856500">Operator PMCS Line</text></g>',
        '  <g data-zone="MT-YD-WASH"><rect x="40" y="210" width="110" height="90" fill="#dfecf5" stroke="#2d6387" stroke-width="1.5"/>'
        '<text x="95" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#1e445e">MT-YD-WASH</text>'
        '<text x="95" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#2d6387">UFC 4-214-03</text></g>',
        '  <g data-zone="MT-YD-FUEL"><rect x="170" y="210" width="110" height="90" fill="#fdebd4" stroke="#b35c00" stroke-width="1.5"/>'
        '<text x="225" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#7a3e00">MT-YD-FUEL</text>'
        '<text x="225" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#994e00">&gt;=50ft Standoff</text></g>',
        '  <g data-zone="MT-YD-STAGE"><rect x="300" y="210" width="140" height="90" fill="#eaeef2" stroke="#475569" stroke-width="1.5"/>'
        '<text x="370" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#27323f">MT-YD-STAGE</text>'
        '<text x="370" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#475569">Convoy Marshaling</text></g>',
        '  <g data-zone="MT-YD-TRAILER"><rect x="460" y="210" width="100" height="90" fill="#e9e4ef" stroke="#5b4573" stroke-width="1.5"/>'
        '<text x="510" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#3d2b52">MT-YD-TRAILER</text>'
        '<text x="510" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#5b4573">M1102 / M105</text></g>',
        '  <text x="300" y="346" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#33414e">OUTSIDE MOTOR POOL SCHEMATIC (95x55 m proxy · Zero Satellite / Zero GPS / Zero Street Labels)</text>',
    ])
    write_svg(yard_dir / "mt_yard_layout_top_iter-1.svg", 600, 355, yard_svg, "Outside Motor Pool Layout", 'data-privacy="clean" data-dimensional-claim="false"')
    for fn, title, fill in [
        ("mt_yard_wash_fuel_detail_iter-1.svg", "Wash Rack & Fuel Point Detail", "#dfecf5"),
        ("mt_lot_ready_detail_iter-1.svg", "MT-LOT-READY Stall Spacing (3ft side / 2ft end)", "#e1eee0"),
        ("mt_lot_deadline_detail_iter-1.svg", "MT-LOT-DEADLINE 12x30ft Stalls", "#fae5e3"),
        ("mt_yd_stage_detail_iter-1.svg", "Convoy Staging Lane Detail", "#eaeef2"),
        ("mt_yd_trailer_detail_iter-1.svg", "Trailer Row Back-In Detail", "#e9e4ef"),
    ]:
        write_svg(yard_dir / fn, 240, 120,
                  f'  <rect x="16" y="16" width="208" height="76" rx="4" fill="{fill}" stroke="#33414e" stroke-width="1.5"/>\n'
                  f'  <text x="120" y="58" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="600" fill="#1e2a34">{xml_esc(title)}</text>\n'
                  f'  <text x="120" y="108" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#516170">basis: proxy · privacy-clean</text>', title)


def generate_tool_assets():
    tool_dir = OUT / "assets" / "tools"
    families = [
        ("GMTK", "GMTK Case", 0.65, 0.45, 0.35), ("TW50", "Snap-on ATECH3FR250B", 0.58, 0.05, 0.04),
        ("TW38", "Snap-on ATECH2FM100", 0.42, 0.04, 0.03), ("NXQ", "Nexiq USB-Link 3", 0.24, 0.14, 0.06),
        ("FLK", "Fluke 88V DMM", 0.19, 0.09, 0.05), ("JACK", "Hein-Werner HW93652", 0.18, 0.18, 0.28),
        ("STND", "ESCO 10498 Stand", 0.28, 0.28, 0.42), ("DRUM", "Shell Rotella 55-Gal", 0.58, 0.58, 0.88),
        ("CAB", "Justrite 894500", 1.09, 0.46, 1.65), ("PIG", "New Pig KIT211", 0.58, 0.58, 0.48),
        ("LIFT", "Stertil-Koni ST1075", 1.25, 1.15, 2.46), ("MIG", "Lincoln 210 MP", 0.27, 0.48, 0.36),
    ]
    idx = 0
    for code, label, sx, sy, sz in families:
        for v in range(1, 5):
            idx += 1
            slug = f"MT-TOOL-{idx:02d}-{code}-v{v}"
            ob = ObjBuilder(f"{label} Variant {v} (parametric LOD 0)")
            ob.add_box(slug, 0, 0, sz / 2, sx * (0.95 + 0.04 * v), sy, sz)
            ob.write(tool_dir / f"{slug}.obj")
            write_svg(tool_dir / f"{slug}.svg", 96, 96,
                      f'  <rect x="14" y="14" width="68" height="68" rx="8" fill="#eef2f6" stroke="#3b4d5e" stroke-width="2"/>\n'
                      f'  <rect x="26" y="34" width="44" height="24" rx="3" fill="#526576"/>\n'
                      f'  <text x="48" y="76" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#1e2a34">{code} v{v}</text>',
                      f"{label} v{v}")


