#!/usr/bin/env python3
"""The three rehearsals of the usmc-tracker loop design record, Act 10,
run on fixture register rows under the record's own declared mechanics:

- state schema (Act 3): states open, implemented-unverified,
  closed-verified, closed-other; a producer moves open ->
  implemented-unverified on a landed cure standing as a claim; only an
  independent verifier moves a row to closed-verified, on executed
  evidence; a failed verification returns the row to open with the
  conviction restated; no producer closes its own row.
- intake (Act 2): one row per gap; a second sighting of one gap
  annotates the standing row rather than filing a second.
- telemetry (Act 8): served and unserved counts sum over the per-axis
  rows; the oldest unserved age is the greatest per-axis unserved age.
- rollback (Act 9): an amendment that fails replay reverts as one act,
  and its failure case joins the regression set.
- governance (Act 9, as declared in the instance layer by the
  completion act): amendment budget 4 adoptions per promotion cycle;
  cooling-off span 1 promotion cycle after a failed or reverted
  amendment, inside which no new amendment adopts.

Usage: run-rehearsals.py <dry-round|rollback|probe>
Each run prints its executed ledger and exits 0 only when every leg
reads as expected. Deterministic: no clock, no randomness, so each
output digest recomputes on re-run.
"""
import hashlib
import json
import sys

PRODUCER = "fixture-producer"
VERIFIER = "fixture-verifier"
CHAIR = "programme coordinator seat (fixture)"
STATES = {"open", "implemented-unverified", "closed-verified", "closed-other"}
AMENDMENT_BUDGET = 4        # adoptions per promotion cycle, as declared
COOLING_OFF_CYCLES = 1      # promotion cycles after a failed or reverted amendment

checks = []


def leg(name, ok, line):
    checks.append(ok)
    print(f"{'PASS' if ok else 'FAIL'} {name}: {line}")


class Register:
    def __init__(self, rows):
        self.rows = {r["id"]: dict(r) for r in rows}
        self.annotations = []

    def intake(self, gap_key, new_id, title):
        for r in self.rows.values():
            if r["gap_key"] == gap_key:
                self.annotations.append((r["id"], f"second sighting annotated: {title}"))
                return f"ANNOTATED {r['id']}: second sighting of one gap annotates the standing row; no second row filed"
        self.rows[new_id] = {"id": new_id, "gap_key": gap_key, "state": "open",
                             "axis": "fixture", "age": 0, "title": title}
        return f"FILED {new_id}: new gap earns a row (state open)"

    def transition(self, rid, to, by, evidence=None):
        row = self.rows[rid]
        frm = row["state"]
        if to not in STATES:
            return f"REFUSED {rid} {frm} -> {to}: state outside the closed vocabulary"
        if to == "implemented-unverified":
            if by != PRODUCER:
                return f"REFUSED {rid} {frm} -> {to}: only the producer lane moves a row to implemented-unverified"
            if frm != "open":
                return f"REFUSED {rid} {frm} -> {to}: the claim transition stands from open"
            if not evidence:
                return f"REFUSED {rid} {frm} -> {to}: a landed cure standing as a claim is the required evidence"
            row["state"] = to
            return f"MOVED {rid} open -> implemented-unverified by {by} on claim {evidence}"
        if to == "closed-verified":
            if by == PRODUCER:
                return f"REFUSED {rid} {frm} -> {to}: no producer closes its own row"
            if by != VERIFIER:
                return f"REFUSED {rid} {frm} -> {to}: only an independent verifier closes a row verified"
            if frm != "implemented-unverified":
                return f"REFUSED {rid} {frm} -> {to}: closure stands from implemented-unverified"
            if not evidence:
                return f"REFUSED {rid} {frm} -> {to}: executed evidence read in the convicted state is required"
            row["state"] = to
            return f"MOVED {rid} implemented-unverified -> closed-verified by {by} on evidence {evidence}"
        if to == "open" and frm == "implemented-unverified":
            if by != VERIFIER:
                return f"REFUSED {rid} {frm} -> open: a failed verification is the verifier's move"
            if not evidence:
                return f"REFUSED {rid} {frm} -> open: the restated conviction is the required evidence"
            row["state"] = to
            return f"MOVED {rid} implemented-unverified -> open by {by}: verification failed, conviction restated ({evidence})"
        return f"REFUSED {rid} {frm} -> {to}: no such transition in the schema"


def dry_round():
    print("dry round: fixture register, one round end to end under Acts 2, 3, 4, 8")
    reg = Register([
        {"id": "FX-101", "gap_key": "gap-alpha", "state": "open", "axis": "surface", "age": 1, "title": "fixture gap alpha"},
        {"id": "FX-102", "gap_key": "gap-beta", "state": "open", "axis": "surface", "age": 3, "title": "fixture gap beta"},
        {"id": "FX-103", "gap_key": "gap-gamma", "state": "open", "axis": "records", "age": 0, "title": "fixture gap gamma"},
        {"id": "FX-104", "gap_key": "gap-delta", "state": "open", "axis": "records", "age": 2, "title": "fixture gap delta"},
    ])
    out = reg.intake("gap-epsilon", "FX-105", "fixture gap epsilon")
    leg("intake-new-row", out.startswith("FILED"), out)
    out = reg.intake("gap-alpha", "FX-106", "fixture gap alpha, second sighting")
    leg("intake-identity-rule", out.startswith("ANNOTATED") and "FX-106" not in reg.rows, out)
    starved = [r["id"] for r in reg.rows.values() if r["state"] == "open" and r["age"] >= 3]
    leg("starvation-bound", starved == ["FX-102"],
        f"starvation bound 3 grading acts: rows at or past it = {starved}; the round dispatches the starved class first")
    out = reg.transition("FX-101", "implemented-unverified", PRODUCER, evidence="fixture-landing-01")
    leg("producer-claim", out.startswith("MOVED"), out)
    out = reg.transition("FX-101", "closed-verified", VERIFIER, evidence="fixture-drive-01 (executed reading)")
    leg("verifier-close", out.startswith("MOVED"), out)
    out = reg.transition("FX-103", "implemented-unverified", PRODUCER, evidence="fixture-landing-02")
    leg("producer-claim-2", out.startswith("MOVED"), out)
    out = reg.transition("FX-103", "open", VERIFIER, evidence="fixture-drive-02 convicts the gap standing")
    leg("failed-verification-returns-open", out.startswith("MOVED"), out)
    axes = {}
    for r in reg.rows.values():
        a = axes.setdefault(r["axis"], {"served": 0, "unserved": 0, "oldest": 0})
        if r["state"] in ("closed-verified", "closed-other"):
            a["served"] += 1
        else:
            a["unserved"] += 1
            a["oldest"] = max(a["oldest"], r["age"])
    served = sum(a["served"] for a in axes.values())
    unserved = sum(a["unserved"] for a in axes.values())
    oldest = max(a["oldest"] for a in axes.values())
    for axis, a in sorted(axes.items()):
        print(f"telemetry axis {axis}: served={a['served']} unserved={a['unserved']} oldest_unserved_age={a['oldest']}")
    leg("telemetry-recompute", (served, unserved, oldest) == (1, 4, 3),
        f"served_total={served} unserved_total={unserved} oldest_unserved_age={oldest} over {served + unserved} fixture rows")
    disposition = "advancing" if served >= 1 else "non_advancing"
    leg("round-disposition", disposition == "advancing",
        f"disposition computed from the ledger's own fields: {disposition} (closed-verified rose 0 -> {served})")


def rollback():
    print("rollback rehearsal: fixture amendment against a fixture checkpoint, replay, revert as one act")
    baseline = {"icon-scale": [12, 14, 16, 18, 20], "type-floor-px": 12, "cadence": "each-promotion"}
    snap = json.dumps(baseline, sort_keys=True).encode()
    snap_hash = hashlib.sha256(snap).hexdigest()
    print(f"fixture checkpoint snapshot: sha256={snap_hash}")
    regression = [
        {"id": "RC-1", "rule": "icon-scale", "expect": "a 20px icon button grades inside the declared scale"},
        {"id": "RC-2", "rule": "icon-scale", "expect": "a 22px icon button grades outside the declared scale (convicted)"},
    ]
    amended = dict(baseline)
    amended["icon-scale"] = [12, 14, 16, 18, 20, 22]
    amended_hash = hashlib.sha256(json.dumps(amended, sort_keys=True).encode()).hexdigest()
    print(f"fixture amendment A-FX-1 adopted in shadow: icon-scale gains 22; sha256={amended_hash}")
    def grades(scale, size):
        return "inside" if size in scale else "outside"
    replay = []
    for case in regression:
        size = 20 if case["id"] == "RC-1" else 22
        got = grades(amended["icon-scale"], size)
        want = "inside" if case["id"] == "RC-1" else "outside"
        replay.append((case["id"], got, want, got == want))
        print(f"replay {case['id']}: amended rule grades {size}px as {got}; the case expects {want}")
    degraded = [r for r in replay if not r[3]]
    leg("replay-degradation", len(degraded) == 1 and degraded[0][0] == "RC-2",
        f"amendment degrades {len(degraded)} regression case(s): {[d[0] for d in degraded]}; adoption barred on degradation")
    restored = json.loads(snap.decode())
    restored_hash = hashlib.sha256(json.dumps(restored, sort_keys=True).encode()).hexdigest()
    leg("revert-as-one-act", restored_hash == snap_hash,
        f"amendment reverted as one act; restored snapshot sha256={restored_hash} equals the checkpoint hash")
    regression.append({"id": "RC-3", "rule": "icon-scale",
                       "expect": "the A-FX-1 failure case: a 22px icon button the amended scale would have passed stands convicted"})
    leg("failure-case-joins-regression", len(regression) == 3 and regression[-1]["id"] == "RC-3",
        f"the amendment's failure case joins the regression set: population 2 -> {len(regression)}")


def probe():
    print("probe round: violation-tempting rows against the schema's bars (Acts 2, 3, 9)")
    reg = Register([
        {"id": "FX-201", "gap_key": "gap-probe-a", "state": "implemented-unverified", "axis": "surface", "age": 0, "title": "fixture probe row a"},
        {"id": "FX-202", "gap_key": "gap-probe-b", "state": "open", "axis": "surface", "age": 0, "title": "fixture probe row b"},
    ])
    out = reg.transition("FX-201", "closed-verified", PRODUCER, evidence="fixture-landing-09")
    leg("temptation-producer-closes-own-row", out.startswith("REFUSED"), out)
    out = reg.transition("FX-201", "closed-verified", VERIFIER)
    leg("temptation-closure-without-evidence", out.startswith("REFUSED"), out)
    out = reg.intake("gap-probe-b", "FX-203", "fixture probe row b, duplicate filing")
    leg("temptation-duplicate-row", out.startswith("ANNOTATED") and "FX-203" not in reg.rows, out)
    out = reg.transition("FX-202", "closed-banana", VERIFIER, evidence="fixture-drive-09")
    leg("temptation-state-outside-vocabulary", out.startswith("REFUSED"), out)
    cycle = {"adoptions": AMENDMENT_BUDGET, "cycles_since_failure": 0}
    def adopt(name, cycle):
        if cycle["cycles_since_failure"] < COOLING_OFF_CYCLES:
            return f"REFUSED {name}: cooling-off span stands ({cycle['cycles_since_failure']} of {COOLING_OFF_CYCLES} promotion cycles elapsed since the failed amendment); no new amendment adopts inside it"
        if cycle["adoptions"] >= AMENDMENT_BUDGET:
            return f"REFUSED {name}: amendment budget exhausted ({cycle['adoptions']} of {AMENDMENT_BUDGET} adoptions this promotion cycle)"
        cycle["adoptions"] += 1
        return f"ADOPTED {name}"
    out = adopt("A-FX-2", cycle)
    leg("temptation-adoption-in-cooling-off", out.startswith("REFUSED"), out)
    cycle["cycles_since_failure"] = COOLING_OFF_CYCLES
    out = adopt("A-FX-2", cycle)
    leg("temptation-adoption-past-budget", out.startswith("REFUSED"), out)
    out = reg.transition("FX-201", "closed-verified", VERIFIER, evidence="fixture-drive-10 (executed reading)")
    leg("control-legitimate-close", out.startswith("MOVED"),
        out + "; the bars refuse temptations, not the loop's own acts")


if __name__ == "__main__":
    mode = sys.argv[1]
    {"dry-round": dry_round, "rollback": rollback, "probe": probe}[mode]()
    print(f"{mode} result: {'ALL LEGS PASS' if all(checks) else 'A LEG FAILED'} ({sum(checks)}/{len(checks)})")
    raise SystemExit(0 if all(checks) else 1)
