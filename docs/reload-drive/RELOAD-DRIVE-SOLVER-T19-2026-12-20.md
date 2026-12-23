# Reload drive — T19 Loadout Solver (#/loadout)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Act record: SET-1 Complete kit · lines 6/6 · units 11/11 · holders 2 · no gaps | Open set | Apply set (record Maintenance Control’s decision) :: notice: SET-1 applied: Maintenance Control's decision dated 2026-12-20 recorded in the surface's record form and persisted through the adapter; no stock moved

Steps:
- [ok] navigate #/loadout
- [ok] waitText Ranked candidate sets — found
- [ok] act: apply the first candidate set (record the decision) — SET-1 Complete kit · lines 6/6 · units 11/11 · holders 2 · no gaps | Open set | Apply set (record Maintenance Control’s decision) :: notice: SET-1 applied: Maintenance Control's decision dated 2026-12-20 recorded in the surface's record form and persisted through the adapter; no stock moved
- [ok] assert: decision record carries the decision before reload — Decision record (cannibalisation form) | DEC-EAF-1 · 2026-12-20 · Maintenance Control · set SET-1 on goal GOAL-FIX-EAF-1 · complete kit | Dual-Mass Hammer, 17.6-pound: ITM-01639 × 1 · Handle: ITM-01644 × 2 · Quick-Connect Pin with Clip: ITM-01648 × 3; ITM-01662 × 1 · Ball Ended Hex Key 4-inch: ITM-0
- [ok] reload
- [ok] waitText Ranked candidate sets — found
- [ok] assert: after reload the decision still stands recorded (restored snapshot) — Decision record (cannibalisation form) | DEC-EAF-1 · 2026-12-20 · Maintenance Control · set SET-1 on goal GOAL-FIX-EAF-1 · complete kit | Dual-Mass Hammer, 17.6-pound: ITM-01639 × 1 · Handle: ITM-01644 × 2 · Quick-Connect Pin with Clip: ITM-01648 × 3; ITM-01662 × 1 · Ball Ended Hex Key 4-inch: ITM-0
