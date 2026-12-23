# Reload drive — T20 Bench (#/bench)

Form: headless Chromium, fresh profile, the cured build's artifact
(dist/tracker-app.html, 3,156,092 bytes) served over HTTP. A priced act
is performed on the surface, the page is reloaded whole, and the act's
standing is asserted on the reloaded face, which can only render it
from the snapshot restored through the adapter on mount.

Verdict: PASS

Act record: ITM-00748 :: left the returns list: true :: notice: ITM-00748 returned by Custodian in condition "Serviceable"; both axes re-stated, and the record persisted through the adapter

Steps:
- [ok] navigate #/bench
- [ok] waitText Custody returns — found
- [ok] act: return the first absent item in serviceable condition — ITM-00748 :: left the returns list: true :: notice: ITM-00748 returned by Custodian in condition "Serviceable"; both axes re-stated, and the record persisted through the adapter
- [ok] reload
- [ok] waitText Custody returns — found
- [ok] assert: after reload the returned item stands returned (restored snapshot) — ITM-00748 absent from returns after reload: true ;; history: not opened

Note: the returned item (ITM-00748) stands as a custody row and a kit
member, not as a bench entry, so no Item standing face opens for it;
the return's rendered standing after reload is its absence from the
Custody returns list, asserted above. A second drive repeating the
act confirmed the same standing; its history-face leg is recorded as
not reachable for this item, not as passed.
