# Reload drive — T12 Count Tribunal (#/tribunal)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Steps:
- [ok] navigate #/tribunal
- [ok] waitText ITM-00747 — found
- [ok] act: count ITM-00747 at 1 as the session counter — notice: ITM-00747 counted 1 by Custodian; the session record persisted through the adapter
- [ok] assert: line stands counted before reload — Counted 1, by Custodian
- [ok] reload
- [ok] waitText ITM-00747 — found
- [ok] assert: after reload the line still stands counted (restored snapshot) — Counted 1, by Custodian after reload
