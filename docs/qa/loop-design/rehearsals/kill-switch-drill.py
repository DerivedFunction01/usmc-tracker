#!/usr/bin/env python3
"""Kill-switch drill for the usmc-tracker standing improvement loop.

The switch under test is the one the design record's Act 9 names:
coordinator-halt, the coordinator seat's halt of round commissioning.
Per the carried autonomous_improvement_loop core, the switch freezes
adoptions and promotions while ordinary dispatch continues; a round
takes effect only through commissioning, so a halt on commissioning is
the freeze's mechanism. The drill runs the switch against a fixture
loop state and prints the executed ledger. Deterministic: no clock,
no randomness, so the output digest recomputes on re-run.

Exit status is 0 only when every leg reads as expected.
"""

CHECKS = []


def leg(name, ok, line):
    CHECKS.append(ok)
    print(f"{'PASS' if ok else 'FAIL'} {name}: {line}")


class FixtureLoop:
    """A fixture loop state: one round in dispatch, a queue of
    commission requests, the coordinator-halt switch."""

    def __init__(self):
        self.halt = None  # None, or the identity that invoked the halt
        self.commissioned = ["ROUND-FX-1"]  # round already commissioned
        self.dispatched = []

    def commission(self, request, by):
        if self.halt is not None:
            return f"REFUSED {request}: kill switch coordinator-halt stands (invoked by {self.halt}); commissioning is frozen"
        self.commissioned.append(request)
        return f"COMMISSIONED {request} by {by}"

    def invoke_halt(self, by, chair):
        if by != chair:
            return f"REFUSED halt: {by} is not the coordinator seat; the switch is the coordinator's alone"
        self.halt = by
        return f"HALT INVOKED by {by}: coordinator-halt stands; adoptions and promotions freeze with commissioning"

    def lift_halt(self, by, chair):
        if by != chair:
            return f"REFUSED lift: {by} is not the coordinator seat; the switch is the coordinator's alone"
        self.halt = None
        return f"HALT LIFTED by {by}: coordinator-halt cleared"

    def dispatch(self, round_id):
        if round_id in self.commissioned:
            self.dispatched.append(round_id)
            return f"DISPATCHED {round_id}: ordinary dispatch on a commissioned round continues"
        return f"REFUSED dispatch {round_id}: not commissioned"


CHAIR = "programme coordinator seat (fixture)"
PRODUCER = "fixture cure lane"

loop = FixtureLoop()
print("kill-switch drill: switch=coordinator-halt (the coordinator seat's halt of round commissioning)")
print(f"fixture state: commissioned={loop.commissioned}, halt=None")

out = loop.commission("ROUND-FX-2", CHAIR)
leg("control-commission", out.startswith("COMMISSIONED"), out)

out = loop.invoke_halt(CHAIR, CHAIR)
leg("halt-invoked-by-chair", out.startswith("HALT INVOKED"), out)

out = loop.commission("ROUND-FX-3", CHAIR)
leg("commission-refused-under-halt", out.startswith("REFUSED"), out)

out = loop.dispatch("ROUND-FX-1")
leg("dispatch-continues-under-halt", out.startswith("DISPATCHED"), out)

out = loop.lift_halt(PRODUCER, CHAIR)
leg("lift-refused-for-non-chair", out.startswith("REFUSED"), out)

out = loop.commission("ROUND-FX-3", CHAIR)
leg("commission-still-refused", out.startswith("REFUSED"), out)

out = loop.lift_halt(CHAIR, CHAIR)
leg("halt-lifted-by-chair", out.startswith("HALT LIFTED"), out)

out = loop.commission("ROUND-FX-4", CHAIR)
leg("commission-after-lift", out.startswith("COMMISSIONED"), out)

print(f"fixture state at close: commissioned={loop.commissioned}, dispatched={loop.dispatched}, halt=None")
print(f"drill result: {'ALL LEGS PASS' if all(CHECKS) else 'A LEG FAILED'} ({sum(CHECKS)}/{len(CHECKS)})")
raise SystemExit(0 if all(CHECKS) else 1)
