# Reload drive — T23 Blocked Closeout (#/closeout)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Act record: closed incomplete: CO-FIX-EAF-A :: notice: Session CO-FIX-EAF-A closed incomplete by Custodian with its reason; its remainder stands as a new owned follow-on session

Steps:
- [ok] navigate #/closeout
- [ok] waitText Blocked Closeout — found
- [ok] act: close a blocked session incomplete and spawn its follow-on — closed incomplete: CO-FIX-EAF-A :: notice: Session CO-FIX-EAF-A closed incomplete by Custodian with its reason; its remainder stands as a new owned follow-on session
- [ok] assert: the follow-on stands with the reason before reload — reason stands on the face
- [ok] reload
- [ok] waitText Blocked Closeout — found
- [ok] assert: after reload the follow-on and its reason still stand (restored snapshot) — reason stands after reload
