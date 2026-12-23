# Reload drive — T13 Scan-to-Run (#/scan)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Steps:
- [ok] navigate #/scan
- [ok] waitText Open item — found
- [ok] act: open ITM-00606, run the procedure, complete the work — notice: Work on ITM-00606 completed and closed by Maintainer; the closed work stands in the item's history at its next opening
- [ok] assert: closed work stands before reload — closed work on the item face
- [ok] reload
- [ok] waitText Open item — found
- [ok] assert: after reload the closed work stands on the item's record (restored snapshot) — closed work rendered after reload
