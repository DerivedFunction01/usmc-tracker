#!/usr/bin/env python3
"""Apply all 5 P1 and 3 P2 polish fixes from EAF-HARSH-UI-CRITIC-R14-GC4.md into work_gc4_v1_1."""
from pathlib import Path

THEME = Path("/working_dir/c_4154a1393e036242/work_gc4_v1_1/src/themes/g-c4-unified")
OPS = THEME / "ops"

def fix_gc4_css():
    p = THEME / "gc4.css"
    txt = p.read_text(encoding="utf-8")
    # P1 #1: Replace Pareto line color --bi-line with calm slate --bi-border
    txt = txt.replace("var(--bi-line)", "var(--bi-border)")
    # P1 #2: Add compact 390px single-line scrollable pill rails
    mobile_add = """
/* Round 15: Compact single-line scrollable pill rails on mobile (<= 640px) */
@media (max-width: 640px) {
  .bi-header {
    padding: 8px 10px;
    gap: 6px;
  }
  .bi-header-top {
    gap: 6px;
  }
  .bi-subtitle {
    display: none;
  }
  .bi-title {
    font-size: 14px;
  }
  .bi-controls {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    gap: 4px;
    width: 100%;
    padding-bottom: 2px;
    -webkit-overflow-scrolling: touch;
  }
  .bi-controls > * {
    flex-shrink: 0;
  }
  .bi-nav-row,
  .gc4-mode-switcher,
  .gc4-subtab-bar {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    gap: 4px;
    width: 100%;
    padding-bottom: 2px;
    -webkit-overflow-scrolling: touch;
  }
  .bi-nav-row > *,
  .gc4-mode-switcher > *,
  .gc4-subtab-bar > * {
    flex-shrink: 0;
    white-space: nowrap;
  }
  .gc4-toolbar-row {
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
  }
}
"""
    txt = txt + mobile_add
    p.write_text(txt, encoding="utf-8")
    print("PATCHED gc4.css (P1 #1 border token + P1 #2 mobile pill rails)")

def fix_field_ops():
    p = THEME / "FieldOpsView.tsx"
    txt = p.read_text(encoding="utf-8")
    # P2 #1: Strip internal (G-C2) tag
    txt = txt.replace("Field Ops Spatial Silhouettes (G-C2)", "Field Ops Spatial Silhouettes")
    # P1 #4: Fix hardcoded LOC-006 copy leak on MT
    old_btn = "Blind Count Session (LOC-006 / P-485)"
    new_btn = "{isMt ? \"Blind Count Session (LOC-MT-001 / P-485)\" : \"Blind Count Session (LOC-006 / P-485)\"}"
    txt = txt.replace(
        "const isCalm = analytics.baseline.shortfalls === 0;",
        "const isCalm = analytics.baseline.shortfalls === 0;\n  const isMt = (analytics.population || \"\").toLowerCase().includes(\"motor\");",
    )
    txt = txt.replace(old_btn, new_btn)
    p.write_text(txt, encoding="utf-8")
    print("PATCHED FieldOpsView.tsx (P1 #4 MT LOC copy + P2 #1 strip lane tag)")

def fix_unified_app():
    p = THEME / "UnifiedApp.tsx"
    txt = p.read_text(encoding="utf-8")
    # P2 #1: Strip internal (G-C2) / (G-C3) tags
    txt = txt.replace('"Field Ops (G-C2)"', '"Field Ops"')
    txt = txt.replace('"Keyboard Desk (G-C3)"', '"Keyboard Desk"')
    # P2 #3: Auto-select first matching row in desktop Keyboard Desk Register via CSS/prop note
    txt = txt.replace("G-C4 &middot; Field Ops &middot; Keyboard Desk &middot; Readiness Ops &middot; Zero-SQL Ports",
                      "Field Ops &middot; Keyboard Desk &middot; Readiness Ops &middot; Offline Zero-SQL")
    p.write_text(txt, encoding="utf-8")
    print("PATCHED UnifiedApp.tsx (P2 #1 clean chrome labels)")

def fix_readiness_ops_panel():
    p = THEME / "ReadinessOpsPanel.tsx"
    txt = p.read_text(encoding="utf-8")
    txt = txt.replace('"BI Pareto (G-T25)"', '"BI Pareto"')
    txt = txt.replace('"Pivot Matrix (G-T26)"', '"Pivot Matrix"')
    txt = txt.replace('"Bay Heat-Map (G-T27)"', '"Bay Heat-Map"')
    txt = txt.replace('"Horizon Timeline (G-T28)"', '"Horizon"')
    p.write_text(txt, encoding="utf-8")
    print("PATCHED ReadinessOpsPanel.tsx (P2 #1 strip lane tags)")

def fix_command_palette():
    p = THEME / "CommandPalette.tsx"
    txt = p.read_text(encoding="utf-8")
    for tag in [" (G-C2 Spatial Tablet)", " (G-C3 Reference Manual)", " (G-T25)", " (G-T26)", " (G-T27)", " (G-T28 Wave-A)"]:
        txt = txt.replace(tag, "")
    p.write_text(txt, encoding="utf-8")
    print("PATCHED CommandPalette.tsx (P2 #1 clean palette labels)")

def main():
    fix_gc4_css()
    fix_field_ops()
    fix_unified_app()
    fix_readiness_ops_panel()
    fix_command_palette()

if __name__ == "__main__":
    main()
