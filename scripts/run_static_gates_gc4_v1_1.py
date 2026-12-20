"""Run Round 15 static gates for G-C4 v1.1 in isolated work_gc4_v1_1."""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path("/working_dir/c_4154a1393e036242/work_gc4_v1_1")
THEME_DIR = ROOT / "src" / "themes" / "g-c4-unified"
DIST_HTML = ROOT / "dist" / "tracker-app.html"


def run(cmd, cwd=ROOT, save_stdout=None):
    print("RUN:", " ".join(cmd))
    res = subprocess.run(cmd, cwd=str(cwd), capture_output=True, text=True)
    if save_stdout is not None:
        save_stdout.write_text(res.stdout, encoding="utf-8")
    else:
        if res.stdout:
            print(res.stdout.rstrip())
    if res.stderr:
        print(res.stderr.rstrip(), file=sys.stderr)
    return res.returncode, res.stdout, res.stderr


def main():
    failures = []

    # 1. TypeScript type-check
    rc, _, _ = run(["npx", "tsc", "--noEmit"])
    if rc != 0:
        failures.append(f"tsc failed with exit {rc}")

    # 2. ESLint JSON report
    eslint_report = ROOT / "eslint-report.json"
    rc, out, _ = run(
        ["npx", "eslint", "src", "-f", "json"],
        save_stdout=eslint_report,
    )
    try:
        data = json.loads(out)
        err_count = sum(f.get("errorCount", 0) for f in data)
        warn_count = sum(f.get("warningCount", 0) for f in data)
        print(f"ESLint summary: errors={err_count}, warnings={warn_count}, files={len(data)}")
        if err_count != 0 or warn_count != 0:
            for f in data:
                if f.get("messages"):
                    print(" ", f["filePath"], len(f["messages"]))
                    for m in f["messages"][:10]:
                        print(f"    L{m.get('line')}: {m.get('severity')} {m.get('ruleId')} {m.get('message')}")
            failures.append(f"eslint errors={err_count}, warnings={warn_count}")
    except Exception as exc:
        failures.append(f"eslint JSON parse failed: {exc}")

    # 3. Single-file offline build
    rc, _, _ = run(["node", "build.mjs"])
    if rc != 0:
        failures.append(f"build.mjs failed with exit {rc}")
    elif DIST_HTML.exists():
        size = DIST_HTML.stat().st_size
        print(f"dist/tracker-app.html size: {size:,} bytes ({size / (1024 * 1024):.2f} MiB)")
        if size >= 10 * 1024 * 1024:
            failures.append(f"dist/tracker-app.html exceeds 10 MiB: {size}")
    else:
        failures.append("dist/tracker-app.html missing after build")

    # 4. Workstate test
    rc, _, _ = run(["npm", "run", "test:workstate"])
    if rc != 0:
        failures.append(f"test:workstate failed with exit {rc}")

    # 5. Zero-SQL check inside src/themes/g-c4-unified/
    sql_pat = re.compile(r"\b(SELECT\s+.+\s+FROM|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+TABLE|sql\.js|db\.exec)\b", re.I)
    sql_hits = []
    for p in sorted(THEME_DIR.rglob("*")):
        if p.suffix in {".ts", ".tsx", ".js", ".jsx"}:
            txt = p.read_text(encoding="utf-8")
            for idx, line in enumerate(txt.splitlines(), 1):
                if line.strip().startswith("//") or line.strip().startswith("*") or line.strip().startswith("/*"):
                    continue
                if sql_pat.search(line):
                    sql_hits.append(f"{p.relative_to(ROOT)}:{idx}: {line.strip()}")
    print(f"Zero-SQL hits in src/themes/g-c4-unified/: {len(sql_hits)}")
    for h in sql_hits:
        print(" ", h)
    if sql_hits:
        failures.append(f"SQL found in theme: {len(sql_hits)} hits")

    # 6. Check for internal lane codes leaked into user-facing UI strings
    lane_pat = re.compile(r"\((G-C[23]|G-T2[5-8])\)")
    lane_hits = []
    for p in sorted(THEME_DIR.rglob("*.tsx")):
        txt = p.read_text(encoding="utf-8")
        for idx, line in enumerate(txt.splitlines(), 1):
            if lane_pat.search(line):
                lane_hits.append(f"{p.relative_to(ROOT)}:{idx}: {line.strip()}")
    print(f"Internal lane-code tag hits in theme TSX: {len(lane_hits)}")
    for h in lane_hits:
        print(" ", h)
    if lane_hits:
        failures.append(f"Internal lane-code tags found in UI: {len(lane_hits)}")

    # 7. Zero external CDN check in built HTML (script/link href/src)
    if DIST_HTML.exists():
        html = DIST_HTML.read_text(encoding="utf-8")
        cdn_hits = re.findall(r'(?:src|href)\s*=\s*["\']https?://[^"\']+["\']', html, re.I)
        print(f"External src/href hits in dist/tracker-app.html: {len(cdn_hits)}")
        if cdn_hits:
            failures.append(f"External CDN refs found: {cdn_hits[:5]}")

    if failures:
        print("STATIC GATES FAILED:")
        for f in failures:
            print(" -", f)
        sys.exit(1)
    print("ALL STATIC GATES PASSED")


if __name__ == "__main__":
    main()
