# Reload drive — T25 Transcription Intake (#/intake)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Act record: P-EAF-9 :: acted: Reject verbatim :: Item | ITM-00838 O-RING / Sheave Shim (as read) | Register part | MS29513-344 | NSN | 5331-00-390-7910 | Reading | merge under 3595AS635-1 | Confidence | 0.22 | Standing | Rejected

Steps:
- [ok] navigate #/intake
- [ok] waitText Open — found
- [ok] act: open the first proposal and land its act — P-EAF-9 :: acted: Reject verbatim :: Item | ITM-00838 O-RING / Sheave Shim (as read) | Register part | MS29513-344 | NSN | 5331-00-390-7910 | Reading | merge under 3595AS635-1 | Confidence | 0.22 | Standing | Rejected
- [ok] reload
- [ok] waitText Open — found
- [ok] assert: after reload the proposal's standing stands as landed (restored snapshot) — P-EAF-9 standing after reload: Rejected
