# Reload drive — T10 Events (#/events)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Act record: ITM-00747 :: staged after act: 3 :: notice: ITM-00747 counted 3 on the event's staging session by Maintainer; the requirement and the event's standing re-stated, and the record persisted through the adapter

Steps:
- [ok] navigate #/events
- [ok] waitText Open — found
- [ok] act: open an event with a scoped staging line and count it at 3 — ITM-00747 :: staged after act: 3 :: notice: ITM-00747 counted 3 on the event's staging session by Maintainer; the requirement and the event's standing re-stated, and the record persisted through the adapter
- [ok] reload
- [ok] waitText Open — found
- [ok] assert: after reload the staged count stands (restored snapshot) — ITM-00747 staged 3 after reload
