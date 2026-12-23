# Reload drive — T22 Guardrails (#/guardrails)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Act record: ITM-00750 :: notice: Entry committed from review by Custodian; it stands open in the operational record

Steps:
- [ok] navigate #/guardrails
- [ok] waitText Select line — found
- [ok] act: enter a guarded entry whole and commit it — ITM-00750 :: notice: Entry committed from review by Custodian; it stands open in the operational record
- [ok] assert: operational record carries the entry before reload — Operational record |  | ITM-00001 · Receipt 1 · by Material Control · standing open · Unbanded |  | ITM-00750 · Issue 3 · by Custodian · standing open · In band
- [ok] reload
- [ok] waitText Select line — found
- [ok] assert: after reload the committed entry still stands (restored snapshot) — Operational record |  | ITM-00001 · Receipt 1 · by Material Control · standing open · Unbanded |  | ITM-00750 · Issue 3 · by Custodian · standing open · In band
