#!/usr/bin/env python3
"""Strict CI-ready Playwright loaded-state E2E gate suite for EAF Tracker (checkpoint-016+)."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from typing import Any

from playwright.sync_api import sync_playwright

SCREAMING_ENUM_RE = re.compile(
    r"\b(?:MECH_LEAD|SUPPLY_CLK|TOOL_CUST|PLTSGT|TURN_IN|HOLD_PARTS|THIS_DRILL|"
    r"IN_PROGRESS|DONE_VERIFIED|EAF_OPS_LEAD|PART_SHORT|CAL_EXPIRED|CAL_EXPIRING|"
    r"IN_STOCK)\b"
)
SNAKE_CASE_RE = re.compile(r"\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b")
SNAKE_ALLOWLIST = {
    "meta_id",
}
NOT_SET_RE = re.compile(r"\bNot set\b", re.IGNORECASE)
BLANK_SOURCE_RE = re.compile(r"Source:\s*(?:\n|$)")
TRUNCATED_SETTLED_RE = re.compile(r"settled by(?:\s*[\n.,;)]|\s*$)", re.IGNORECASE)
MOTOR_T_LEAK_RE = re.compile(
    r"\b(?:M-31|WP-FARP-BASE|WP-L204-MOD|SE-PRES-L204|KIT-DCP-F83|EAF INTERNAL|EAF-01200|ITM-01200|EAF-01058|EAF_OPS_LEAD)\b"
)

PRIMARY_ROUTES: tuple[tuple[str, str], ...] = (
    ("home", "#/home"),
    ("triage", "#/triage"),
    ("audit", "#/audit"),
    ("register", "#/register"),
    ("place", "#/place"),
    ("plates", "#/plates"),
    ("identify", "#/identify"),
    ("sessions", "#/sessions"),
    ("custody", "#/custody"),
    ("mmp", "#/mmp"),
    ("wp", "#/wp"),
    ("io", "#/io"),
    ("media", "#/media"),
    ("print-studio", "#/print-studio"),
)

OPS_SUBTABS: tuple[str, ...] = (
    "Pivot Matrix",
    "Bay Heat-Map",
    "Horizon",
    "Spatial Graph",
    "Media Mappings",
)

KEY_COPY_ROUTES = {"home", "register", "place", "mmp", "wp", "audit", "print-studio", "bi"}


def get_visible_text(page: Any) -> str:
    return page.evaluate(
        """() => {
            const clone = document.body.cloneNode(true);
            for (const el of clone.querySelectorAll('script,style,noscript')) el.remove();
            for (const det of clone.querySelectorAll('details:not([open])')) {
              const summary = det.querySelector('summary');
              const sText = summary ? summary.innerText : '';
              det.textContent = sText;
            }
            return (clone.innerText || '').trim();
        }"""
    )


def get_overflow_x(page: Any) -> float:
    return float(
        page.evaluate(
            "() => Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth)"
        )
    )


def check_text_defects(text: str, check_mt_leak: bool = False) -> list[dict[str, str]]:
    issues: list[dict[str, str]] = []
    sc_hits = sorted(set(SCREAMING_ENUM_RE.findall(text)))
    if sc_hits:
        issues.append({"rule": "raw_screaming_enum", "detail": ", ".join(sc_hits[:12])})
    sn_hits = sorted({h for h in SNAKE_CASE_RE.findall(text) if h not in SNAKE_ALLOWLIST})
    if sn_hits:
        issues.append({"rule": "raw_snake_case", "detail": ", ".join(sn_hits[:12])})
    if NOT_SET_RE.search(text):
        issues.append({"rule": "placeholder_not_set", "detail": "Visible 'Not set' token"})
    if BLANK_SOURCE_RE.search(text):
        issues.append({"rule": "blank_source_field", "detail": "Visible blank 'Source:' row"})
    if TRUNCATED_SETTLED_RE.search(text):
        issues.append({"rule": "truncated_settled_by", "detail": "Visible truncated 'settled by ' prefix"})
    if check_mt_leak:
        leaks = sorted(set(MOTOR_T_LEAK_RE.findall(text)))
        if leaks:
            issues.append({"rule": "motor_t_cross_pack_leak", "detail": ", ".join(leaks[:12])})
    return issues


def load_pack(page: Any, zip_path: Path) -> None:
    packs_btn = page.locator("button", has_text="Packs").first
    packs_btn.click()
    page.wait_for_timeout(200)
    inp = page.locator('input[type="file"]').first
    inp.set_input_files(str(zip_path))
    page.wait_for_timeout(900)


def recover_after_blank(page: Any, html_url: str, zip_path: Path) -> None:
    page.goto(html_url + "#/home", wait_until="domcontentloaded")
    page.reload(wait_until="domcontentloaded")
    page.wait_for_timeout(600)
    load_pack(page, zip_path)
    page.wait_for_timeout(500)


def run_suite(html_path: Path, eaf_zip: Path, mt_zip: Path, out_dir: Path) -> dict[str, Any]:
    out_dir.mkdir(parents=True, exist_ok=True)
    html_url = html_path.resolve().as_uri()
    results: list[dict[str, Any]] = []
    console_errors: list[str] = []
    page_errors: list[str] = []

    def record(leg: str, status: str, detail: str, issues: list[dict[str, str]] | None = None, screenshot: str | None = None) -> None:
        results.append(
            {
                "leg": leg,
                "status": status,
                "detail": detail,
                "issues": issues or [],
                "screenshot": screenshot,
            }
        )

    with sync_playwright() as p:
        import os, shutil
        exec_path = os.environ.get("CHROMIUM_PATH") or shutil.which("chromium") or shutil.which("google-chrome")
        launch_kwargs = {
            "headless": True,
            "args": ["--no-sandbox", "--allow-file-access-from-files", "--disable-dev-shm-usage"],
        }
        if exec_path:
            launch_kwargs["executable_path"] = exec_path
        browser = p.chromium.launch(**launch_kwargs)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        page.on(
            "console",
            lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
        )
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        # L-00: Unloaded Shell
        page.goto(html_url, wait_until="domcontentloaded")
        page.wait_for_timeout(600)
        pill_text = page.locator('[data-testid="pack-status-pill"]').inner_text()
        ov = get_overflow_x(page)
        if "No pack loaded" in pill_text and ov == 0:
            record("L-00:unloaded-shell", "PASS", f"pill='{pill_text.strip()}', overflowX={ov}")
        else:
            record("L-00:unloaded-shell", "FAIL", f"pill='{pill_text.strip()}', overflowX={ov}")

        # L-01: Packs Drawer & Load EAF + Storage: Healthy height
        load_pack(page, eaf_zip)
        pill_after = page.locator('[data-testid="pack-status-pill"]').inner_text().strip()
        storage_h = None
        storage_txt = ""
        st_loc = page.locator('[data-testid="storage-status-line"]')
        if st_loc.count() > 0:
            box = st_loc.first.bounding_box()
            storage_h = round(box["height"], 2) if box else None
            storage_txt = st_loc.first.inner_text().strip()
        l01_issues: list[dict[str, str]] = []
        if "eaf" not in pill_after.lower():
            l01_issues.append({"rule": "pack_load_failed", "detail": f"pill='{pill_after}'"})
        if storage_h is not None and storage_h > 36:
            l01_issues.append({"rule": "storage_line_wrapped", "detail": f"height={storage_h}px > 36px"})
        record(
            "L-01:load-eaf-and-storage-line",
            "PASS" if not l01_issues else "FAIL",
            f"pill='{pill_after}', storage='{storage_txt}' ({storage_h}px)",
            l01_issues,
        )

        # Rich-client check: Packs drawer Escape & outside-click
        drawer_open_esc_ok = False
        drawer_open_outside_ok = False
        drawer_loc = page.locator(".bi-drawer")
        if drawer_loc.count() > 0 and drawer_loc.first.is_visible():
            page.keyboard.press("Escape")
            page.wait_for_timeout(150)
            drawer_open_esc_ok = not drawer_loc.first.is_visible()
            if not drawer_open_esc_ok:
                page.mouse.click(720, 700)
                page.wait_for_timeout(150)
                drawer_open_outside_ok = not drawer_loc.first.is_visible()
            else:
                page.locator("button", has_text="Packs").first.click()
                page.wait_for_timeout(150)
                page.mouse.click(720, 700)
                page.wait_for_timeout(150)
                drawer_open_outside_ok = not drawer_loc.first.is_visible()
            # Ensure closed before route legs
            if drawer_loc.first.is_visible():
                page.locator("button", has_text="Packs").first.click()
                page.wait_for_timeout(150)
        rc_issues: list[dict[str, str]] = []
        if not drawer_open_esc_ok:
            rc_issues.append({"rule": "packs_drawer_escape_noop", "detail": "Packs drawer stayed open on Escape"})
        if not drawer_open_outside_ok:
            rc_issues.append({"rule": "packs_drawer_outside_click_noop", "detail": "Packs drawer stayed open on outside click"})
        record(
            "RC-01:packs-drawer-dismiss",
            "PASS" if not rc_issues else "FAIL",
            f"escape={drawer_open_esc_ok}, outside_click={drawer_open_outside_ok}",
            rc_issues,
        )

        # Rich-client check: HelpPopover accessible role (open Packs drawer first since it unmounts on close)
        help_role_ok = False
        drawer_was_open = drawer_loc.count() > 0 and drawer_loc.first.is_visible()
        if not drawer_was_open:
            page.locator("button", has_text="Packs").first.click()
            page.wait_for_timeout(150)
        help_loc = page.locator('[data-testid="help-storage"]')
        if help_loc.count() > 0:
            help_loc.first.click()
            page.wait_for_timeout(150)
            panel_id = help_loc.first.get_attribute("aria-controls")
            if panel_id:
                panel_role = page.locator(f'[id="{panel_id}"]').first.get_attribute("role")
                help_role_ok = panel_role in ("tooltip", "dialog")
            else:
                help_role_ok = page.locator('.help-pop-panel[role="tooltip"], .help-pop-panel[role="dialog"]').count() > 0
            page.keyboard.press("Escape")
            page.wait_for_timeout(120)
        if not drawer_was_open and drawer_loc.count() > 0 and drawer_loc.first.is_visible():
            page.locator("button", has_text="Packs").first.click()
            page.wait_for_timeout(150)
        record(
            "RC-02:help-popover-role",
            "PASS" if help_role_ok else "FAIL",
            f"accessible_role_found={help_role_ok}",
            [] if help_role_ok else [{"rule": "help_popover_missing_role", "detail": "No [role='tooltip']/[role='dialog'] opened"}],
        )

        # Rich-client check: CommandPalette focus return (not BODY)
        cmd_btn = page.locator('button[aria-label*="command palette" i], button[title*="command palette" i], button:has-text("⌘K")').first
        pal_focus_ok = False
        pal_active = "NONE"
        if cmd_btn.count() > 0:
            cmd_btn.focus()
            cmd_btn.click()
            page.wait_for_timeout(200)
            page.keyboard.press("Escape")
            page.wait_for_timeout(200)
            pal_active = page.evaluate("() => document.activeElement ? document.activeElement.tagName : 'NONE'")
            pal_focus_ok = pal_active != "BODY" and pal_active != "NONE"
        record(
            "RC-03:command-palette-focus-return",
            "PASS" if pal_focus_ok else "FAIL",
            f"activeElement_after_escape={pal_active}",
            [] if pal_focus_ok else [{"rule": "palette_focus_dropped_to_body", "detail": f"Focus returned to {pal_active}, not trigger button"}],
        )

        # L-02..L-20: All 14 primary EAF routes
        for name, h in PRIMARY_ROUTES:
            errs_before = len(page_errors)
            page.evaluate(f"() => {{ window.location.hash = '{h}'; }}")
            page.wait_for_timeout(500)
            text = get_visible_text(page)
            ov = get_overflow_x(page)
            new_pe = page_errors[errs_before:]
            issues: list[dict[str, str]] = []
            shot_path = None
            if len(text) == 0:
                issues.append({"rule": "blank_screen_crash", "detail": f"Empty body on {h}"})
                shot_file = out_dir / f"fail_eaf_{name}.png"
                page.screenshot(path=str(shot_file))
                shot_path = shot_file.name
            if new_pe:
                issues.append({"rule": "pageerror", "detail": " | ".join(new_pe[:2])})
            if ov > 0:
                issues.append({"rule": "horizontal_overflow", "detail": f"overflowX={ov}px"})
            if text and name in KEY_COPY_ROUTES:
                issues.extend(check_text_defects(text, check_mt_leak=False))
            record(
                f"ROUTE-EAF:{name}",
                "PASS" if not issues else "FAIL",
                f"len={len(text)}, overflowX={ov}, new_pageerrors={len(new_pe)}",
                issues,
                shot_path,
            )
            if len(text) == 0:
                recover_after_blank(page, html_url, eaf_zip)

            # On #/mmp also check Calendar sub-tab
            if name == "mmp" and len(text) > 0:
                cal_btn = page.locator('[data-testid="mmp-tab-calendar"]')
                if cal_btn.count() > 0:
                    cal_btn.click()
                    page.wait_for_timeout(300)
                    cal_text = get_visible_text(page)
                    cal_issues = check_text_defects(cal_text, check_mt_leak=False)
                    record(
                        "SUBTAB-EAF:mmp-calendar",
                        "PASS" if not cal_issues else "FAIL",
                        f"len={len(cal_text)}",
                        cal_issues,
                    )

            # On #/home check all Readiness Ops sub-tabs
            if name == "home" and len(text) > 0:
                for tab_label in OPS_SUBTABS:
                    tab = page.locator('[role="tab"]', has_text=tab_label)
                    if tab.count() > 0:
                        tab.first.click()
                        page.wait_for_timeout(300)
                        t_text = get_visible_text(page)
                        t_ov = get_overflow_x(page)
                        t_issues = check_text_defects(t_text, check_mt_leak=False)
                        if t_ov > 0:
                            t_issues.append({"rule": "horizontal_overflow", "detail": f"overflowX={t_ov}px"})
                        record(
                            f"SUBTAB-EAF:home-{tab_label.lower().replace(' ', '-')}",
                            "PASS" if not t_issues else "FAIL",
                            f"len={len(t_text)}, overflowX={t_ov}",
                            t_issues,
                        )

        # RC-04: Rapid route clicking (12 clicks)
        errs_before_rc = len(page_errors)
        nav_btns = page.locator(".gc4-nav-rail a, .gc4-nav-rail button")
        n_btns = min(nav_btns.count(), 12)
        rapid_ok = True
        rapid_detail = f"clicked={n_btns}"
        try:
            for i in range(n_btns):
                nav_btns.nth(i).click(timeout=1500)
                page.wait_for_timeout(60)
            after_text = get_visible_text(page)
            if len(after_text) == 0 or len(page_errors) > errs_before_rc:
                rapid_ok = False
                rapid_detail += f", empty={len(after_text) == 0}, new_pe={len(page_errors) - errs_before_rc}"
        except Exception as exc:
            rapid_ok = False
            rapid_detail += f", exception={str(exc)[:120]}"
        record(
            "RC-04:rapid-route-clicks",
            "PASS" if rapid_ok else "FAIL",
            rapid_detail,
            [] if rapid_ok else [{"rule": "rapid_click_failure", "detail": rapid_detail}],
        )

        # L-21: Switch to Motor T 612-row pack & assert zero EAF leakage
        recover_after_blank(page, html_url, mt_zip)
        for mt_route in ("home", "register", "place", "wp", "mmp"):
            page.evaluate(f"() => {{ window.location.hash = '#/{mt_route}'; }}")
            page.wait_for_timeout(450)
            mt_text = get_visible_text(page)
            mt_issues = check_text_defects(mt_text, check_mt_leak=True)
            if len(mt_text) == 0:
                mt_issues.append({"rule": "blank_screen_crash", "detail": f"Empty body on motor-t #/{mt_route}"})
            record(
                f"ROUTE-MT:{mt_route}",
                "PASS" if not mt_issues else "FAIL",
                f"len={len(mt_text)}",
                mt_issues,
            )

        # L-23: Mobile 390x844 layout & collapsed rail sliver invariants
        page.set_viewport_size({"width": 390, "height": 844})
        page.evaluate("() => { window.location.hash = '#/home'; }")
        page.wait_for_timeout(400)
        mob_ov = get_overflow_x(page)
        rail_state = page.evaluate(
            """() => {
                const el = document.querySelector('.gc4-nav-rail');
                if (!el) return { present: false, hidden: true, width: 0, right: 0, display: 'none' };
                const cs = getComputedStyle(el);
                const r = el.getBoundingClientRect();
                const hidden = cs.display === 'none' || cs.visibility === 'hidden' || r.width === 0 || r.right <= 0;
                return { present: true, hidden, width: r.width, right: r.right, display: cs.display };
            }"""
        )
        mob_issues: list[dict[str, str]] = []
        if mob_ov > 0:
            mob_issues.append({"rule": "mobile_horizontal_overflow", "detail": f"overflowX={mob_ov}px"})
        if not rail_state["hidden"]:
            mob_issues.append({"rule": "mobile_nav_rail_sliver", "detail": f"rail visible when collapsed: {rail_state}"})
        mob_shot = out_dir / "mobile_390_home_collapsed.png"
        page.screenshot(path=str(mob_shot))
        record(
            "L-23:mobile-390x844-invariants",
            "PASS" if not mob_issues else "FAIL",
            f"overflowX={mob_ov}, rail={rail_state}",
            mob_issues,
            mob_shot.name,
        )

        browser.close()

    failed = [r for r in results if r["status"] == "FAIL"]
    overall = "PASS" if (not failed and not page_errors and not console_errors) else "FAIL"
    return {
        "schema": "eaf-cp016-playwright-gate-v1.0",
        "captured_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "html_target": str(html_path),
        "overall": overall,
        "summary": {
            "legs_total": len(results),
            "legs_passed": len(results) - len(failed),
            "legs_failed": len(failed),
            "page_errors": len(page_errors),
            "console_errors": len(console_errors),
        },
        "page_errors": page_errors[:25],
        "console_errors": console_errors[:25],
        "results": results,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Strict Playwright loaded-state gate suite (EAF + Motor T).")
    p.add_argument("--html", required=True, help="Path to dist/tracker-app.html")
    p.add_argument("--eaf-zip", required=True, help="Path to eaf-records.zip")
    p.add_argument("--mt-zip", required=True, help="Path to motor-t-records.zip")
    p.add_argument("--out-dir", required=True, help="Directory for JSON report and failure screenshots")
    args = p.parse_args()

    out_dir = Path(args.out_dir)
    report = run_suite(Path(args.html), Path(args.eaf_zip), Path(args.mt_zip), out_dir)
    out_json = out_dir / "cp015-playwright-gate-report.json"
    out_json.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    s = report["summary"]
    print(
        f"[{report['overall']}] legs={s['legs_passed']}/{s['legs_total']} PASS | "
        f"page_errors={s['page_errors']} console_errors={s['console_errors']}"
    )
    for r in report["results"]:
        if r["status"] == "FAIL":
            print(f"  [FAIL] {r['leg']}: {r['detail']} -> {r['issues']}")
    return 0 if report["overall"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
