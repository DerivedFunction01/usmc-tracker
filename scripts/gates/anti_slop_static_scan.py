#!/usr/bin/env python3
"""anti_slop_static_scan.py - Strict static UI-slop enforcement scanner for Unified Tracker."""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

HEX_RE = re.compile(r"#[0-9a-fA-F]{3,8}\b")
RGB_RE = re.compile(r"\brgba?\s*\(")
INLINE_STYLE_RE = re.compile(r"style=\{\{")
IMPORTANT_RE = re.compile(r"!important\b")
RAW_UL_RE = re.compile(r"<ul[\s>]")
BI_NAV_BTN_RE = re.compile(r"\bbi-nav-btn\b")
BORDER_RADIUS_7_RE = re.compile(r"border-radius\s*:\s*7px\b")
COMMENT_LINE_RE = re.compile(r"^\s*(//|\*|/\*)")
ACTION_BTN_HINT_RE = re.compile(
    r"(type=\"submit\"|Copy TSV|Download|Print|Stage|Add</button>|Export|Save view)", re.I
)
NON_NAV_TOKEN_EXEMPT = ("xlsxTemplates.ts",)  # Excel binary export style constants


def load_contract(contract_path: Path) -> dict:
    with contract_path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def scan_repo(repo_root: Path, contract: dict) -> dict:
    src_dir = repo_root / "src"
    if not src_dir.is_dir():
        raise FileNotFoundError(f"Missing src/ directory under {repo_root}")

    token_files = {str(Path(p)) for p in contract.get("token_files", [])}
    ceilings = contract["ceilings"]
    bad_enums = contract["forbidden_dom_enums"]
    bad_snakes = contract["forbidden_dom_snake_case"]
    bad_jargon = contract["forbidden_internal_jargon"]

    findings: list[dict] = []
    inline_by_file: Counter[str] = Counter()
    metrics = defaultdict(int)

    for dirpath, _, filenames in os.walk(src_dir):
        for fname in sorted(filenames):
            if not fname.endswith((".ts", ".tsx", ".css")):
                continue
            fpath = Path(dirpath) / fname
            rel = str(fpath.relative_to(repo_root))
            is_token_file = rel in token_files
            is_css = fname.endswith(".css")
            is_tsx = fname.endswith(".tsx")
            is_ts = fname.endswith(".ts")
            is_view_or_panel = (
                "/views/" in rel
                or "/ops/" in rel
                or "/waveA/" in rel
                or "/mmp/" in rel
                or "/wp/" in rel
                or "/io/" in rel
                or "BiDashboard" in rel
                or "SlicerBar" in rel
                or "ReadinessOpsPanel" in rel
            )

            try:
                lines = fpath.read_text(encoding="utf-8", errors="replace").splitlines()
            except OSError:
                continue

            in_block_comment = False
            for idx, line in enumerate(lines, 1):
                stripped = line.strip()
                if "/*" in stripped and "*/" not in stripped:
                    in_block_comment = True
                    continue
                if "*/" in stripped and in_block_comment:
                    in_block_comment = False
                    continue
                if in_block_comment or COMMENT_LINE_RE.match(stripped):
                    continue

                # 1. Hardcoded hex colors outside token files
                if not is_token_file and not fname.endswith(NON_NAV_TOKEN_EXEMPT):
                    for m in HEX_RE.finditer(line):
                        # Ignore URL anchors like href="#/register" or CSS IDs where preceded by href=/to=/hash
                        val = m.group(0)
                        if len(val) in (4, 5, 7, 9):
                            metrics["hardcoded_hex_outside_tokens"] += 1
                            if len([f for f in findings if f["rule"] == "HEX_OUTSIDE_TOKENS"]) < 40:
                                findings.append({
                                    "rule": "HEX_OUTSIDE_TOKENS",
                                    "severity": "FAIL",
                                    "file": rel,
                                    "line": idx,
                                    "detail": f"Hardcoded hex {val} outside token files",
                                    "snippet": stripped[:140],
                                })

                # 2. Hardcoded rgb()/rgba() outside token files
                if not is_token_file and not fname.endswith(NON_NAV_TOKEN_EXEMPT):
                    for m in RGB_RE.finditer(line):
                        metrics["hardcoded_rgb_outside_tokens"] += 1
                        if len([f for f in findings if f["rule"] == "RGB_OUTSIDE_TOKENS"]) < 30:
                            findings.append({
                                "rule": "RGB_OUTSIDE_TOKENS",
                                "severity": "FAIL",
                                "file": rel,
                                "line": idx,
                                "detail": "Hardcoded rgb()/rgba() outside token files",
                                "snippet": stripped[:140],
                            })

                # 3. CSS !important overrides
                if is_css and not is_token_file and IMPORTANT_RE.search(line):
                    metrics["important_overrides"] += 1
                    if len([f for f in findings if f["rule"] == "IMPORTANT_SPAM"]) < 30:
                        findings.append({
                            "rule": "IMPORTANT_SPAM",
                            "severity": "FAIL",
                            "file": rel,
                            "line": idx,
                            "detail": "CSS !important override breaks token cascade",
                            "snippet": stripped[:140],
                        })

                # 4. Goodhart threshold-evasion pill radius (border-radius: 7px on bordered buttons)
                if is_css and BORDER_RADIUS_7_RE.search(line):
                    metrics["threshold_evasion_radius_7px"] += 1
                    findings.append({
                        "rule": "GOODHART_RADIUS_EVASION",
                        "severity": "WARN",
                        "file": rel,
                        "line": idx,
                        "detail": "border-radius: 7px sits 1px below old >=8px pill detector; use hairline 0/2/4px or true tab underline",
                        "snippet": stripped[:140],
                    })

                # 5. Ad-hoc inline style={{}} in TSX
                if is_tsx and INLINE_STYLE_RE.search(line):
                    metrics["inline_style_total"] += 1
                    inline_by_file[rel] += 1
                    if len([f for f in findings if f["rule"] == "INLINE_STYLE_ADHOC"]) < 40:
                        findings.append({
                            "rule": "INLINE_STYLE_ADHOC",
                            "severity": "FAIL",
                            "file": rel,
                            "line": idx,
                            "detail": "Ad-hoc inline style={{...}} bypasses stylesheet tokens",
                            "snippet": stripped[:140],
                        })

                # 6. Raw <ul> in operational views/panels
                if is_tsx and is_view_or_panel and RAW_UL_RE.search(line):
                    metrics["raw_ul_in_views"] += 1
                    findings.append({
                        "rule": "RAW_UL_IN_VIEW",
                        "severity": "FAIL",
                        "file": rel,
                        "line": idx,
                        "detail": "Raw <ul> list in operational view; use src/ui/ TreeList or DataGrid primitive",
                        "snippet": stripped[:140],
                    })

                # 7. .bi-nav-btn reused for non-nav action buttons
                if is_tsx and BI_NAV_BTN_RE.search(line):
                    metrics["bi_nav_btn_tsx_uses"] += 1
                    if ACTION_BTN_HINT_RE.search(line):
                        metrics["bi_nav_btn_action_reuse"] += 1
                        findings.append({
                            "rule": "BI_NAV_BTN_MISUSE",
                            "severity": "FAIL",
                            "file": rel,
                            "line": idx,
                            "detail": "Nav tab class .bi-nav-btn reused on action/submit button; split primary/secondary/tab variants",
                            "snippet": stripped[:140],
                        })

                # 8. Disconnected green 'Clean' badge in MiniClassBar / charts
                if is_tsx and "bi-badge ok" in line:
                    window = " ".join(lines[max(0, idx - 4) : min(len(lines), idx + 3)])
                    if "Clean" in window or "total <= 0" in window:
                        metrics["semantic_clean_badge_risk"] += 1
                        findings.append({
                            "rule": "SEMANTIC_BADGE_TRUTH",
                            "severity": "FAIL",
                            "file": rel,
                            "line": idx,
                            "detail": "Green 'Clean' badge derived from segment array total <= 0 instead of authoritative shortfall count",
                            "snippet": window.strip()[:160],
                        })

                # 9. Raw SCREAMING_CASE / snake_case strings in JSX/TSX
                if is_tsx:
                    for tok in bad_enums:
                        if re.search(rf"\b{re.escape(tok)}\b", line) and not line.strip().startswith("import "):
                            metrics["raw_enum_literals_tsx"] += 1
                            if len([f for f in findings if f["rule"] == "RAW_ENUM_LEAK_STATIC"]) < 30:
                                findings.append({
                                    "rule": "RAW_ENUM_LEAK_STATIC",
                                    "severity": "FAIL",
                                    "file": rel,
                                    "line": idx,
                                    "detail": f"Raw enum literal '{tok}' in TSX; map through humanLabels.ts",
                                    "snippet": stripped[:140],
                                })
                    for tok in bad_snakes:
                        if tok in line and not any(k in line for k in ("import ", "SELECT ", "FROM ", "WHERE ", "slicers.", "item.", "it.", "row.", "d.", "props.", "const ", "let ", "type ", "interface ", "onDrill", "updateSlicer")):
                            # Flag quoted string literals containing snake_case
                            if re.search(rf'["\'].*{re.escape(tok)}.*["\']', line):
                                metrics["raw_snake_literals_tsx"] += 1
                                if len([f for f in findings if f["rule"] == "RAW_SNAKE_LEAK_STATIC"]) < 30:
                                    findings.append({
                                        "rule": "RAW_SNAKE_LEAK_STATIC",
                                        "severity": "FAIL",
                                        "file": rel,
                                        "line": idx,
                                        "detail": f"Raw snake_case string '{tok}' in TSX literal; humanize for operator DOM",
                                        "snippet": stripped[:140],
                                    })

                # 10. Internal jargon in UI strings
                if is_tsx and "src/adapters/" not in rel:
                    for j in bad_jargon:
                        if re.search(rf'(?<!\.){re.escape(j)}', line) and re.search(r'["\']', line):
                            metrics["internal_jargon_hits"] += 1
                            findings.append({
                                "rule": "INTERNAL_JARGON_IN_UI",
                                "severity": "FAIL",
                                "file": rel,
                                "line": idx,
                                "detail": f"Internal implementation jargon '{j}' found in UI source string",
                                "snippet": stripped[:140],
                            })

    # 11. Internal jargon & raw excluded photo/camera tokens in rendered JSON data
    json_targets: list[Path] = []
    data_dir = repo_root / "src" / "core" / "data"
    if data_dir.is_dir():
        json_targets.extend(sorted(data_dir.glob("*.json")))
    for emb_file in sorted((repo_root / "packs").glob("*/assets/packs/embedded-meshes-v2.1.json")):
        if emb_file.is_file():
            json_targets.append(emb_file)

    def _walk_json_strings(obj, rel_path: str, path_key: str = ""):
        if isinstance(obj, str):
            for j in bad_jargon:
                if j in obj:
                    metrics["internal_jargon_hits"] += 1
                    if len([f for f in findings if f["rule"] == "INTERNAL_JARGON_IN_UI"]) < 60:
                        findings.append({
                            "rule": "INTERNAL_JARGON_IN_UI",
                            "severity": "FAIL",
                            "file": rel_path,
                            "line": 0,
                            "detail": f"Internal jargon '{j}' in rendered JSON ({path_key})",
                            "snippet": obj[:140],
                        })
        elif isinstance(obj, list):
            for i, v in enumerate(obj):
                _walk_json_strings(v, rel_path, f"{path_key}[{i}]")
        elif isinstance(obj, dict):
            for k, v in obj.items():
                if k in ("v", "f", "vertices", "faces", "normals"):
                    continue
                _walk_json_strings(v, rel_path, f"{path_key}.{k}" if path_key else k)

    for jp in json_targets:
        rel_j = str(jp.relative_to(repo_root))
        try:
            jdata = json.loads(jp.read_text(encoding="utf-8", errors="replace"))
        except Exception:
            continue
        _walk_json_strings(jdata, rel_j)

    # File-level inline style ceiling breaches
    hot_inline_files = [
        {"file": f, "count": c}
        for f, c in inline_by_file.most_common()
        if c > ceilings["inline_style_attr_per_tsx_file_max"]
    ]

    # Gate checks
    gates = [
        {
            "gate": "hardcoded_hex_outside_tokens",
            "actual": metrics["hardcoded_hex_outside_tokens"],
            "ceiling": ceilings["hardcoded_hex_outside_tokens_max"],
            "pass": metrics["hardcoded_hex_outside_tokens"] <= ceilings["hardcoded_hex_outside_tokens_max"],
        },
        {
            "gate": "hardcoded_rgb_outside_tokens",
            "actual": metrics["hardcoded_rgb_outside_tokens"],
            "ceiling": ceilings["hardcoded_rgb_outside_tokens_max"],
            "pass": metrics["hardcoded_rgb_outside_tokens"] <= ceilings["hardcoded_rgb_outside_tokens_max"],
        },
        {
            "gate": "important_overrides_outside_tokens",
            "actual": metrics["important_overrides"],
            "ceiling": ceilings["important_overrides_outside_media_max"],
            "pass": metrics["important_overrides"] <= ceilings["important_overrides_outside_media_max"],
        },
        {
            "gate": "inline_style_attr_repo_total",
            "actual": metrics["inline_style_total"],
            "ceiling": ceilings["inline_style_attr_repo_total_max"],
            "pass": metrics["inline_style_total"] <= ceilings["inline_style_attr_repo_total_max"],
        },
        {
            "gate": "raw_ul_in_operational_views",
            "actual": metrics["raw_ul_in_views"],
            "ceiling": ceilings["raw_ul_in_operational_views_max"],
            "pass": metrics["raw_ul_in_views"] <= ceilings["raw_ul_in_operational_views_max"],
        },
        {
            "gate": "bi_nav_btn_action_reuse",
            "actual": metrics["bi_nav_btn_action_reuse"],
            "ceiling": ceilings["bi_nav_btn_action_reuse_max"],
            "pass": metrics["bi_nav_btn_action_reuse"] <= ceilings["bi_nav_btn_action_reuse_max"],
        },
        {
            "gate": "semantic_clean_badge_truth",
            "actual": metrics["semantic_clean_badge_risk"],
            "ceiling": 0,
            "pass": metrics["semantic_clean_badge_risk"] == 0,
        },
        {
            "gate": "raw_enum_literals_tsx",
            "actual": metrics["raw_enum_literals_tsx"],
            "ceiling": 0,
            "pass": metrics["raw_enum_literals_tsx"] == 0,
        },
        {
            "gate": "raw_snake_literals_tsx",
            "actual": metrics["raw_snake_literals_tsx"],
            "ceiling": 0,
            "pass": metrics["raw_snake_literals_tsx"] == 0,
        },
        {
            "gate": "internal_jargon_in_ui",
            "actual": metrics["internal_jargon_hits"],
            "ceiling": 0,
            "pass": metrics["internal_jargon_hits"] == 0,
        },
    ]

    overall_pass = all(g["pass"] for g in gates)
    return {
        "scanner": "anti_slop_static_scan.py",
        "contract_version": contract["contract_version"],
        "repo_root": str(repo_root),
        "verdict": "PASS" if overall_pass else "FAIL",
        "gates_passed": sum(1 for g in gates if g["pass"]),
        "gates_total": len(gates),
        "gates": gates,
        "metrics": dict(metrics),
        "hot_inline_style_files": hot_inline_files[:10],
        "findings_count_sampled": len(findings),
        "findings": findings,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Tracker Anti-Slop Static Scanner")
    parser.add_argument("repo_root", help="Path to repository root containing src/")
    parser.add_argument(
        "--contract",
        default=str(Path(__file__).with_name("tokens.contract.json")),
        help="Path to tokens.contract.json",
    )
    parser.add_argument("--json", dest="json_out", help="Write full JSON report to path")
    args = parser.parse_args()

    contract = load_contract(Path(args.contract))
    report = scan_repo(Path(args.repo_root), contract)

    print(f"=== Anti-Slop Static Scan: {report['verdict']} ({report['gates_passed']}/{report['gates_total']} gates passed) ===")
    for g in report["gates"]:
        status = "PASS" if g["pass"] else "FAIL"
        print(f"  [{status}] {g['gate']}: actual={g['actual']} (ceiling={g['ceiling']})")

    if report["hot_inline_style_files"]:
        print("\nTop inline style={{}} files:")
        for item in report["hot_inline_style_files"][:5]:
            print(f"  - {item['file']}: {item['count']} hits")

    if args.json_out:
        out_path = Path(args.json_out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(report, indent=2), encoding="utf-8")
        print(f"\nSaved JSON report -> {out_path}")

    return 0 if report["verdict"] == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
