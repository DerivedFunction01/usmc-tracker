# Browser Storage Research: What a Browser Can and Cannot Store Persistently

Scope: a single self-contained HTML file, opened from disk (`file://`) in Edge or Chrome on a managed machine, with no server, no hosting, and no network at runtime. The app must hold a working records database (KBs to low MBs), a cached asset set (rendition payloads about 2.4 MB today; manuals are the growth case, to tens of MB), and in-session working state, across sessions, with zip export as the save act. Every load-bearing claim below is sourced from primary documentation (WHATWG, MDN, Chromium, SQLite.org, Microsoft Learn, Chrome Enterprise). Where documentation does not settle a question, this file says so and names the test that settles it.

## Findings first

1. **Capacity is not the constraint.** In Chromium browsers (Chrome and Edge), an origin's storage (IndexedDB, Cache Storage, OPFS combined) may grow to 60% of total disk space. At the tracker's sizes (records in low MBs, assets at 2.4 MB today, tens of MB in the manuals growth case), quota is three to four orders of magnitude above need. No design decision in this deployment turns on capacity.
2. **Durability is the constraint.** Browser storage is best-effort by default: under storage pressure the browser evicts whole origins, least-recently-used first, deleting all of an origin's data at once. Persistent storage (`navigator.storage.persist()`) removes an origin from automatic eviction, but the grant is heuristic, silent, and revocable in effect by user action (clear browsing data, profile deletion) and by administrator policy (clear-on-exit, ephemeral profiles, data-lifetime policies). No browser mechanism available to a `file://` page makes browser storage a record. The exported pack is the record; browser storage is working state and cache.
3. **The `file://` origin is undocumented at the level this deployment needs.** The HTML Standard leaves the origin of a `file:` URL implementation-defined. MDN states that `localStorage` behavior on `file:` URLs is undefined. No primary source found states, for current Chrome or Edge, whether `file://` storage is shared across all local files, keyed per file path, or keyed per directory; whether moving the HTML file orphans its storage; or whether two copies of the artifact share state. These are the deployment's designing questions and they are settled only by the named settling test in section 2.4, run on the target browser builds. The design must not depend on any answer the test has not produced.
4. **The plain SQLite OPFS VFS is unavailable on this route.** SQLite WASM's `opfs` VFS requires `SharedArrayBuffer`, which requires COOP/COEP HTTP response headers. A page opened from disk has no server and cannot emit response headers, so `crossOriginIsolated` is false and the `opfs` VFS does not load. The candidate that remains is the `opfs-sahpool` VFS (SyncAccessHandle Pool, SQLite 3.43+), which does not require those headers. It is Worker-only, admits no client-transparent concurrency (a second tab initializing the same VFS directory fails), and orphans its databases if the VFS directory or name changes. Its availability on `file://` is itself a settling-test item, not an assumption.
5. **IndexedDB is the floor mechanism.** It is asynchronous, transactional, stores structured records and blobs, is quota-managed with the other origin storage, and has no header or Worker requirement. Whatever the settling test shows for OPFS, the design must run with records and asset payloads in IndexedDB alone: records as structured data or as a database file held as a blob and opened in memory, assets as blobs keyed by hash. OPFS/SAHPool is an optimization adopted only where the test proves it.
6. **A hostile storage environment is detectable, and must be displayed.** `navigator.storage.persisted()`, `navigator.storage.estimate()`, per-mechanism feature probes, and a sentinel value written in one session and read back in the next together distinguish "storage survived" from "storage was wiped." One caveat is load-bearing: since Chrome 138, `estimate()` reports a synthetic quota (usage plus the smaller of 10 GiB or the disk size rounded up to the nearest 1 GiB) for origins without unlimited storage, so `estimate().quota` is not the enforceable limit and must never be presented as headroom truth. Usage is real; quota is indicative only.
7. **Multiple copies of the artifact are a split-brain risk, not a convenience.** Because the `file://` origin model is undocumented, two copies may share one store (and collide) or hold two stores (and diverge silently). The packs carry lineage (parent pack, exporter) precisely so divergence is detectable at import. Browser storage never arbitrates between copies; pack lineage does.

## 1. The mechanisms

### 1.1 Summary table

| Mechanism | Data form | Access | Capacity model | Fit for this deployment |
|---|---|---|---|---|
| localStorage | Strings only, key/value | Synchronous, main thread only | 10 MiB per origin total for Web Storage (5 MiB local + 5 MiB session) per MDN; Edge documents about 5 MB each for local and session storage | Small state only (settings, sentinel, last-pack lineage). Never records, never assets. On `file://` its behavior is undefined (section 2). |
| IndexedDB | Structured-clone records, including File/Blob values; indexes | Asynchronous, transactional; main thread and Workers | Shares the origin quota (60% of disk in Chromium) | (a) Records: yes, as structured tables or as a held database blob. (b) Assets: yes, blobs keyed by hash. (c) Small state: yes. The floor mechanism. |
| Cache Storage | Request/Response pairs | Asynchronous; secure contexts only | Shares the origin quota | Not a general asset store: it models network resources for service-worker fetch handling. Service workers do not register from `file://` pages in any documented form. Rejected for records and assets. |
| OPFS (Origin Private File System) | Real files and directories, origin-private | Asynchronous on the main thread; synchronous access handles in Workers only | Shares the origin quota | (a) Records: the SQLite file home, via a Worker (section 1.3). (b) Assets: usable as files, but IndexedDB blobs are simpler at this scale. (c) Small state: overkill. |
| File System Access API | Handles to real user-chosen files/directories | Asynchronous; permission-gated | The user's disk, outside quota | Enhancement only: a handle to a chosen file can be stored in IndexedDB and, since Chrome 122, can hold persistent permission ("Allow on every visit") restorable after reload with a user gesture. Never the baseline: Edge/Chrome policy can block it (section 4), and the baseline round trip is file-picker-in, download-out. |

Sources: MDN, Storage quotas and eviction criteria (https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria); MDN, IndexedDB API (https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API); MDN, Cache (https://developer.mozilla.org/en-US/docs/Web/API/Cache); MDN, File System API / Origin private file system (https://developer.mozilla.org/en-US/docs/Web/API/File_System_API); Microsoft Edge developer documentation, Store data on the device (https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/offline); Chrome for Developers, Persistent permissions for the File System Access API (https://developer.chrome.com/blog/persistent-permissions-for-the-file-system-access-api).

### 1.2 Per-mechanism notes

**localStorage.** Synchronous and string-only; it blocks the main thread and is inaccessible from Workers. web.dev's storage guidance reserves it for small amounts of data. Its only roles here are the durability sentinel and small settings, and even those must tolerate its `file://` behavior being undefined (section 2.2): any value kept in localStorage must also be kept in IndexedDB, with localStorage treated as a probe surface, not a store.

**IndexedDB.** The general-purpose store: object stores with indexes, transactions with durability guarantees at the transaction level, and values that may be blobs (asset payloads stored byte-exact under their hash as the key). It has no COOP/COEP requirement, no Worker requirement, and no per-file size ceiling relevant at tens of MB. Its costs are API verbosity and asynchronous access throughout. For the records database it supports two forms: (i) records held as structured rows in object stores, queried by index; (ii) the tracker's SQLite database file held as a single blob, loaded into an in-memory SQLite WASM database at open, and written back as a blob at defined save points. Form (ii) keeps one database format across the Python backend, the records pack, and the app; form (i) avoids whole-database write-back. The choice between them is the deployment plan's, priced there; both are IndexedDB-feasible.

**Cache Storage.** Stores Request/Response pairs for service-worker offline patterns. It is secure-context only. MDN classifies `file:///` URLs as potentially trustworthy (secure), so the secure-context gate alone does not settle whether Cache Storage functions on `file://`; but its data model (HTTP requests and responses) fits neither records nor hash-keyed asset payloads, and no surface in the locked design needs it. Rejected on fit, not only on availability.

**OPFS.** An origin-private file system: files and directories invisible to the user and to other origins, quota-managed with the rest of origin storage, deleted when the origin's site data is cleared. The main thread gets asynchronous file handles; `createSyncAccessHandle()` (getSize/read/write/truncate/flush) is available only in Workers, and a sync access handle exclusively locks its file for as long as it is held. OPFS is the only browser file system that can host a live SQLite database file, and only from a Worker.

**File System Access API.** `showOpenFilePicker` / `showSaveFilePicker` give real open and save-overwrite flows against user-chosen files. Handles are structured-cloneable and can be stored in IndexedDB; since Chrome 122 the permission prompt offers "Allow on every visit," and a stored handle's permission can be re-queried and re-requested after reload (`queryPermission()` / `requestPermission()`, inside a user gesture). Where available and permitted, this upgrades export from "download a new file each time" to "save back to the pack file the operator chose." It is an enhancement path only: administrator policy can deny file-system access outright (section 4.2), and the app must be fully functional on picker-in / download-out alone.

### 1.3 The records database as an opened SQLite file

SQLite's own WASM documentation (SQLite.org, Persistent Storage Options, https://sqlite.org/wasm/doc/5f55ad4f38/persistence.md) offers three persistence forms; their standing on this route:

- **kvvfs** (database pages stored in localStorage/sessionStorage): whole database encoded page-by-page as ASCII in Web Storage; typically about 5 MB ceiling before encoding overhead, main thread only, one database per storage object. Rejected: too small, too fragile, and localStorage on `file://` is undefined.
- **OPFS VFS (`opfs`)**: requires `SharedArrayBuffer` for its synchronous/asynchronous proxy coordination; `SharedArrayBuffer` requires the COOP header `Cross-Origin-Opener-Policy: same-origin` and the COEP header `Cross-Origin-Embedder-Policy: require-corp` on the delivering response. A `file://` page has no response and no headers. Expected unavailable on this route; the settling test confirms (probe: `crossOriginIsolated === true` and `typeof SharedArrayBuffer === 'function'`).
- **OPFS SyncAccessHandle Pool VFS (`opfs-sahpool`)**: added in SQLite 3.43; does not require COOP/COEP headers; SQLite's documentation directs clients that cannot set those headers to this VFS. Properties that bind the design:
  - Worker-only (the OPFS sync APIs are Worker-only).
  - No client-transparent concurrency: the pool pre-allocates and locks its sync access handles; initializing the same VFS directory from a second tab or context fails. A second open of the artifact while the first is open is therefore a displayed state ("database held by another copy or tab: close it, or open read-only from packs"), never a silent retry loop. (SQLite 3.50 adds a cooperative pause/unpause capability; the design does not depend on it.)
  - Pool capacity is client-sized at first creation: default 6 files; it must be at least twice the number of expected database files to leave room for journals. Size it explicitly for the records database plus its journal and a snapshot slot.
  - The VFS `directory`/`name` pair is the database's address: changing either orphans the databases stored under the previous name. The artifact must fix its VFS name and directory as constants for all versions; a version that changes them abandons the working database. This is a second, independent reason the exported pack, not browser storage, is the record.
  - `PoolUtil.importDb(name, bytes)` and `PoolUtil.exportFile(name)` are the zip round-trip hooks: import a records pack's database into the pool; export the working database's bytes into an exported pack. An imported database in WAL mode is forced out of WAL mode; WAL in OPFS requires exclusive locking and buys no concurrency here, so the working database runs in the default journal mode.
  - SQLite's documentation names the disappearance class directly: OPFS databases are sometimes reported gone for environment reasons outside the library's control (virus scanners, cleaner software, browser storage permissions, browser-internal cleanup). This is vendor-documented behavior, and it is the strongest single source for Finding 2: the browser copy is a working copy.

Fallback if the settling test fails SAHPool on `file://`: the records database lives as a blob in IndexedDB, opened in memory by SQLite WASM at session start (in-memory databases need no VFS), and written back to IndexedDB as a blob at each save point and at session close of any act that mutates records. Reads and writes inside the session are real SQLite; persistence is blob write-back. This form has no locking, no pool, and no orphaning-by-name failure mode, at the cost of whole-database write-back (trivial at low-MB size).

## 2. The file:// case

### 2.1 What the standards say

The HTML Standard's origin algorithm makes the origin of a `file:` URL implementation-defined ("when in doubt, return a new opaque origin"): https://html.spec.whatwg.org/multipage/browsers.html. An opaque origin is unique per context and shares storage with nothing.

Chromium's own URL library carries the tension in a comment: at the browser-process layer a file URL parses as the tuple origin `("file", "", 0)`, while a TODO in the same header notes this "is not consistent with Blink's notion of file URLs, which always creates an opaque origin" (https://chromium.googlesource.com/chromium/src.git/+/70.0.3538.11/url/origin.h). A tuple origin shared by all file URLs and an opaque origin per file imply opposite storage behavior, and the source itself records that the two layers disagreed. Edge is Chromium-based and inherits this layer; no Edge-specific primary documentation on `file://` origin storage was found.

### 2.2 What MDN says about localStorage on file:

MDN's `Window.localStorage` documentation states that the specification requires a SecurityError when the origin is not a scheme/host/port tuple (naming `file:` as the example), that behavior for `file:` URLs is undefined, that in current browsers localStorage appears to return a different object for each `file:` URL, and that this has changed before and carries no guarantees (https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

### 2.3 What is undocumented (stated exactly)

For current Chrome and current Edge, no primary source found settles any of the following:

1. Whether IndexedDB, OPFS, and Cache Storage on `file://` are keyed to (a) one shared file origin for all local files, (b) the individual file's path, or (c) the containing directory.
2. Whether storage written by the artifact at one path survives the file being moved or renamed, and if keyed by path, whether the old store is orphaned (still consuming quota, unreachable) rather than deleted.
3. Whether two copies of the artifact in different directories share one store or hold separate stores.
4. Whether `navigator.storage.persist()` can ever return true for a `file://` origin in either browser (the documented grant heuristics in section 3.2 are engagement, installation, and notification permission; a local file has no install state and no engagement history in the usual sense).
5. Whether the SAHPool VFS installs successfully from a Worker on a `file://` page in either browser.
6. Whether storage written from `file://` is visible to, or wiped by, the same clear-browsing-data and policy actions that govern http(s) origins, in the same way.

Design consequence: the app is built to be correct under every answer. It treats browser storage as a per-copy working cache whose loss, orphaning, or separation is a normal event surfaced on the storage-status surface, and it keys all recovery to the packs, which are files the operator holds. Any answer the settling test produces may improve the experience (for example, storage that survives a move); no answer is load-bearing.

### 2.4 The settling test: FILE-ORIGIN-SETTLING-TEST

A named, runnable check. Run once per browser (Chrome, Edge), in a normal (non-private) profile, no flags, on the target machine class. The probe is a single HTML file; it writes uniquely valued sentinels to each mechanism and reports per-mechanism read-back. The probe ships with the build's first step and its results are recorded per browser and version.

Probe behavior (the probe page, saved as `file-origin-probe.html`):

```html
<!DOCTYPE html>
<meta charset="utf-8">
<title>FILE-ORIGIN-SETTLING-TEST probe</title>
<pre id="out">running...</pre>
<script>
const RUN = new URLSearchParams(location.search).get('run') || 'A';
const SENT = 'sentinel-' + RUN;
const lines = [];
const log = (k, v) => { lines.push(k + ': ' + v); document.getElementById('out').textContent = lines.join('\n'); };

(async () => {
  log('origin', location.origin);
  log('crossOriginIsolated', String(self.crossOriginIsolated));
  log('SharedArrayBuffer', typeof SharedArrayBuffer);
  // localStorage
  try {
    const prev = localStorage.getItem('fos-sentinel');
    localStorage.setItem('fos-sentinel', SENT);
    log('localStorage.previous', prev);
    log('localStorage.wrote', SENT);
  } catch (e) { log('localStorage', 'ERROR ' + e.name); }
  // IndexedDB
  try {
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('fos-probe', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    const prev = await new Promise((res, rej) => {
      const q = db.transaction('kv').objectStore('kv').get('sentinel');
      q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
    });
    await new Promise((res, rej) => {
      const t = db.transaction('kv', 'readwrite');
      t.objectStore('kv').put(SENT, 'sentinel');
      t.oncomplete = res; t.onerror = () => rej(t.error);
    });
    log('indexedDB.previous', prev);
    log('indexedDB.wrote', SENT);
  } catch (e) { log('indexedDB', 'ERROR ' + e.name); }
  // OPFS (main-thread async surface; sync handles are Worker-only)
  try {
    const root = await navigator.storage.getDirectory();
    const fh = await root.getFileHandle('fos-sentinel.txt', { create: true });
    let prev = '';
    try { prev = await (await fh.getFile()).text(); } catch (e) { /* new file */ }
    const w = await fh.createWritable();
    await w.write(SENT); await w.close();
    log('opfs.previous', prev);
    log('opfs.wrote', SENT);
  } catch (e) { log('opfs', 'ERROR ' + e.name); }
  // Cache Storage
  try {
    const c = await caches.open('fos-probe');
    await c.put('/fos-sentinel', new Response(SENT));
    const got = await (await c.match('/fos-sentinel')).text();
    log('cacheStorage.roundtrip', got);
  } catch (e) { log('cacheStorage', 'ERROR ' + e.name); }
  // Storage manager
  try {
    log('storage.persisted', String(await navigator.storage.persisted()));
    const est = await navigator.storage.estimate();
    log('storage.estimate', 'usage=' + est.usage + ' quota=' + est.quota);
    log('storage.persist.request', String(await navigator.storage.persist()));
    log('storage.persisted.after', String(await navigator.storage.persisted()));
  } catch (e) { log('storage', 'ERROR ' + e.name); }
  log('done', RUN);
})();
</script>
```

SAHPool sub-probe: a Worker created from a Blob URL inside the probe attempts `sqlite3.installOpfsSAHPoolVfs()` (with the artifact's fixed VFS name and directory), imports a minimal database via `importDb`, reads a row back, and posts PASS/FAIL plus the error name to the page, which logs it as `sahpool: ...`. This sub-probe's code ships with the SQLite WASM build in the build's first step; its result is recorded with the rest.

Procedure and pass/fail, per browser:

| Step | Action | PASS condition | What a FAIL establishes |
|---|---|---|---|
| T1 | Open the probe at its original path with `?run=A`. Record all lines. | All mechanisms report a write (errors recorded, not fatal to the test). | A mechanism erroring at T1 is unavailable on `file://` in this browser; the design's fallback for it applies. |
| T2 | Close the browser completely (all windows). Reopen the same file with `?run=B`. | Each mechanism's `previous` reads `sentinel-A`. | Storage does not survive a session in this browser/profile: browser storage is session-only here; export is the only save act and the app must say so at open. |
| T3 | Move (not copy) the probe file to a different directory. Open with `?run=C`. | Each mechanism's `previous` reads `sentinel-B`. | Storage is keyed by path or directory: moving the artifact orphans its store. The artifact's instructions must fix its location, and the storage-status surface must detect the fresh store and offer pack re-import as the recovery. |
| T4 | Copy the probe back to the original path (the original file from T1/T2 still exists there as a second copy is not required; use the moved file's copy). Open the copy at the original path with `?run=D`. | `previous` reads the sentinel from the store that path held at T2 (`sentinel-B` line of descent). | The store did not follow the path back: storage identity is not path-stable in the expected direction; record the observed behavior verbatim. |
| T5 | Place a second copy in a different directory. Open copy 1 with `?run=E`, then copy 2 with `?run=F`, then copy 1 again with `?run=G`. | Copy 2's `previous` and copy 1's second `previous` together show exactly one of: shared store (copy 2 reads `sentinel-E`) or separate stores (copy 2 reads its own earlier value or nothing, and copy 1 at G reads `sentinel-E`). Either outcome PASSes if consistent. | Inconsistent reads (values appearing and disappearing across the three opens) establish unstable storage identity: the app must treat every open as a potential fresh store and lean entirely on pack lineage. |
| T6 | With the artifact's own build: open the artifact, import the starter packs, perform one records act, export. Note the SAHPool sub-probe result from T1. | SAHPool result recorded as PASS or FAIL with its error. | FAIL routes the records database to the IndexedDB-blob form (section 1.3) for this browser; the design carries both forms for exactly this reason. |
| T7 | Open the probe in a private window (InPrivate / Incognito), `?run=H`; close all private windows; open again in a private window, `?run=I`. | `previous` at I is empty/absent (private storage discarded). | If private storage survives, record it; the app still refuses to treat a private session as a working session (section 3.4). |
| T8 | Note `storage.persist.request` and `persisted.after` from T1. | Values recorded (true or false). | A false that stays false across T1 to T5 establishes that this browser never grants persistence to `file://` origins: the app runs best-effort and prices eviction risk accordingly (section 3). |

Results are recorded per browser and version in the build record. The test is re-run when the target browser's major version changes.

## 3. Persistence and eviction

### 3.1 Best-effort and persistent: the two modes

The Storage Standard's model, as documented by MDN (Storage quotas and eviction criteria, URL in section 1.1): storage is per-origin. By default an origin's storage is best-effort: it persists across sessions but may be evicted under storage pressure. An origin granted persistent storage is evicted only by explicit user action. IndexedDB, Cache Storage, and OPFS all sit inside this one model and this one quota; eviction and clearing act on the origin's data as a whole, not per mechanism.

### 3.2 persist() and persisted(): availability and grant criteria

`navigator.storage.persist()` requests persistent storage; `navigator.storage.persisted()` reports whether the origin already holds it. Chromium's behavior (web.dev, Persistent storage, https://web.dev/articles/persistent-storage): the request is decided silently, with no prompt, from heuristics: the site's engagement level, whether it is installed or bookmarked, and whether notification permission is granted. A denied request may succeed if asked again later after the heuristics change. The documented usage guidance is to request at the moment of saving critical data, inside a user gesture, not at page load.

On `file://`: none of the documented grant factors maps cleanly onto a local file (no install, no notification permission flow in the usual sense, engagement measured against an origin whose form is itself undocumented). Whether persist() can return true for a file origin is undocumented; settling test step T8 records it. The design assumes best-effort: it requests persistence at the first records-mutating act (the documented moment), displays the result on the storage-status surface, and behaves identically whether the answer is true or false, except that a false answer raises the export prompts (section 5).

### 3.3 Quota and eviction numbers

Chromium (Chrome and Edge), per MDN's quota documentation and Edge's own developer documentation:

- An origin may use up to 60% of total disk space across IndexedDB, Cache Storage, and OPFS. Edge's documentation gives the worked example: on a 64 GB disk the origin quota is about 38 GB, bounded in practice by actual free space.
- Chrome's overall storage use is capped at 80% of disk.
- Web Storage (localStorage/sessionStorage) is separately capped at 10 MiB per origin (5 MiB each).
- Under storage pressure, eviction is least-recently-used by origin and removes all of an origin's best-effort data at once. There is no per-mechanism or per-file partial eviction to design around: the working database and the asset cache stand or fall together.
- Writes past quota fail with `QuotaExceededError`; the app catches it and surfaces it (an asset import that cannot complete is a named state, not a thrown page).

At this deployment's sizes the numbers are not close: records at low MBs plus assets at tens of MB against a quota measured in tens of GB on any plausible machine. The realistic loss paths are not quota exhaustion; they are eviction after long disuse on a pressured disk, user clearing, private browsing, and administrator policy (section 4). The design defends against those, not against quota.

One measurement caveat, load-bearing for the status surface: since Chrome 138, for origins without unlimited storage, `navigator.storage.estimate()` reports an artificial quota equal to current usage plus the smaller of 10 GiB or the total disk size rounded up to the nearest 1 GiB, in all browsing modes, to prevent incognito detection; the enforced quota is unaffected (Chrome for Developers, Chrome 138 beta notes, https://developer.chrome.com/blog/chrome-138-beta; the same behavior is policy-controllable via StaticStorageQuotaEnabled: Chrome, https://chromeenterprise.google/policies/static-storage-quota-enabled/; Edge, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/staticstoragequotaenabled). Consequence: `estimate().usage` is a real measurement and may be displayed; `estimate().quota` is a synthetic figure and must be displayed, if at all, as indicative only, never as "space available."

### 3.4 Clearing, private modes, and profile deletion

- **Clear browsing data** (user action): clearing "cookies and other site data" / "hosted app data" for the origin deletes its IndexedDB, Cache Storage, OPFS, and Web Storage together. Persistent-storage origins are protected from automatic eviction, not from the user clearing site data. For a `file://` origin, whether the clear UI reaches file-origin data in the same way is part of undocumented item 6 in section 2.3; the design assumes it does.
- **InPrivate (Edge) / Incognito (Chrome)**: private sessions hold their own storage, and Edge documents that InPrivate history, cookies and site data, cached files, and hosted app data are deleted when all InPrivate windows close (Microsoft Support, Browse InPrivate in Microsoft Edge, https://support.microsoft.com/en-US/edge/browse-inprivate-in-microsoft-edge). SQLite's documentation adds that private and guest modes may reduce quotas or remove persistence entirely, and that browsers deliberately make these modes hard to detect. Consequence: the app cannot reliably detect a private session in advance; it detects the aftermath (sentinel absent at next open) and it never treats work done in a session whose storage did not survive as saved. The storage-status surface instructs operators not to work in private windows, stated as a constraint of the form, not a preference.
- **Profile deletion / profile reset**: all origin storage lives inside the browser profile. Deleting the profile deletes everything, with no per-origin recovery. Storage also does not follow the operator to another machine or another profile: it is bound to (browser, profile, origin), none of which is the artifact file. Policies that relocate the profile (Edge UserDataDir, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/UserDataDir; RoamingProfileLocation, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/roamingprofilelocation) change where the store physically sits, not this binding.

## 4. The managed-machine case

### 4.1 Policies that silently defeat in-browser persistence

Each policy below, if set by an administrator, defeats or time-limits browser storage without any signal to the page beyond the storage being gone at next open. These are the named risks the detection surface in section 4.3 exists for.

| Policy | Browser | Effect on this deployment |
|---|---|---|
| ClearBrowsingDataOnExit | Edge (78+) | When enabled, all browsing data is deleted each time Edge closes. Every session starts from empty storage; only the packs survive. Takes precedence over cookie settings; the SaveCookiesOnExit exemption covers listed cookies only, not origin storage. Source: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/clearbrowsingdataonexit |
| ClearBrowsingDataOnExitList | Chrome | The Chrome counterpart: named data types are deleted when Chrome closes. Source: Google Chrome Enterprise admin guide, https://support.google.com/chrome/a/answer/10686330 |
| ForceEphemeralProfiles | Edge and Chrome | Profiles run ephemeral: created at session start, deleted at session end; cookies and web databases are not saved after the browser closes. Manual downloads to disk are unaffected, so the pack round trip still works; in-browser persistence is wholly defeated. Sources: Edge, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/forceephemeralprofiles; Chrome, https://chromeenterprise.google/policies/force-ephemeral-profiles/ |
| BrowsingDataLifetime | Edge (89+) and Chrome | Named data types (including `cookies_and_other_site_data` and `hosted_app_data`) are deleted once older than a configured lifetime (minimum 1 hour in Chrome's form); Edge deletes expired data shortly after startup and hourly while running. Storage survives sessions but not the configured lifetime: a drill-weekend pattern (weekly use) can outlive a short lifetime between sessions. Sources: Edge, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/browsingdatalifetime; Chrome, https://support.google.com/chrome/a/answer/10686330 |
| DefaultCookiesSetting = SessionOnly (4); CookiesSessionOnlyForUrls | Edge and Chrome | Cookies are cleared at session end. These policies name cookies, not IndexedDB/OPFS; by themselves they do not wipe origin storage. They matter as a signal of a session-only administrative posture and because any app state kept in cookies (this design keeps none) would be session-bound. Sources: Edge, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/defaultcookiessetting and https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/cookiessessiononlyforurls; Chrome, https://chromeenterprise.google/intl/en_au/policies/cookies-session-only-for-urls/ |

### 4.2 Policies that bear on the round trip and the enhancement paths

- **Downloads (the export act)**: Edge DefaultAutomaticDownloadsSetting set to block automatic downloads (2) prevents multiple successive downloads even after a user gesture, which can break a two-file export (records pack plus asset-delta pack) issued as two downloads (https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultautomaticdownloadssetting); AutomaticDownloadsBlockedForUrls can name sites. DownloadRestrictions set to 3 (BlockAllDownloads) in either browser blocks downloads outright (Edge, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/DownloadRestrictions; Chrome, https://chromeenterprise.google/policies/download-restrictions/). Design consequence: export is one zip per export act, never two downloads; and export failure is a displayed state with a retry, because a blocked download is indistinguishable from a lost one unless the surface says the act did not complete.
- **File System Access (the enhancement path)**: Edge DefaultFileSystemReadGuardSetting / DefaultFileSystemWriteGuardSetting at value 2 deny all sites from even asking for file-system access (https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultfilesystemreadguardsetting; https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultfilesystemwriteguardsetting), with per-URL forms FileSystemReadBlockedForUrls / FileSystemWriteBlockedForUrls (https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/FileSystemReadBlockedForUrls; https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/FileSystemWriteBlockedForUrls); Chrome carries FileSystemWriteBlockedForUrls and FileSystemWriteAskForUrls (https://chromeenterprise.google/policies/file-system-write-blocked-for-urls/; https://chromeenterprise.google/intl/en_uk/policies/file-system-write-ask-for-urls/). These defeat only the save-back enhancement, never the baseline.
- **URLBlocklist and file://**: Edge's URLBlocklist documentation notes the policy does not work as expected with `file://*` wildcards (https://learn.microsoft.com/cs-cz/deployedge/microsoft-edge-policies/URLBlocklist; filter format: https://learn.microsoft.com/en-us/DeployEdge/edge-learnmmore-url-list-filter-format). An administrator cannot trivially block (or allowlist) the artifact by a file:// pattern; the artifact's availability does not depend on an allowlist entry.
- **DiskCacheSize / DiskCacheDir**: these govern the HTTP disk cache, not origin storage quotas; they do not size IndexedDB/OPFS. Recorded here because they are the policies an administrator is most likely to mistake for a storage-quota control (Edge, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/DiskCacheSize). No enterprise policy in either browser sets a per-origin storage quota for normal origins; StaticStorageQuotaEnabled (section 3.3) changes only what the quota API reports, not what is enforced.

### 4.3 Runtime detection: the storage-status surface

The app cannot read enterprise policy directly. It detects its storage situation from behavior, at every open and after every mutating act:

1. **Sentinel read-back.** At first import the app writes a sentinel record (pack lineage: records-pack id, parent id, exporter, timestamp) into IndexedDB (and localStorage as a secondary probe). At every open it reads the sentinel back. Sentinel present and matching the last exported or imported lineage: storage survived. Sentinel absent at an open that is not the first: storage was wiped, evicted, orphaned by a move, or never shared with this copy. The surface names this state ("No saved working state found in this browser. Import a records pack to continue.") rather than presenting an empty register as if it were the state of the inventory.
2. **persisted() check.** `navigator.storage.persisted()` at open; result displayed as one of two stated values: "Persistent storage: granted (protected from automatic eviction; still removable by clearing browser data or by administrator policy)" or "Persistent storage: not granted (best-effort; the browser may evict this data under storage pressure)." The request itself is made at the first records-mutating act, in the user gesture, per the documented guidance.
3. **estimate() usage.** `navigator.storage.estimate()` usage displayed in bytes/MB as measured. Quota displayed only with the synthetic-quota caveat of section 3.3, or omitted. A usage figure that drops to near zero between sessions while the sentinel is present is itself an eviction signal and is treated as one.
4. **Feature probes.** At open: IndexedDB open test; OPFS root open test; SAHPool install test (in the Worker) if the build uses it; File System Access presence (`showSaveFilePicker` in window) for the enhancement path. Each probe's result is a line on the surface, so a machine where OPFS fails reads as such before any act depends on it.
5. **Export ledger.** The surface carries the last export's pack id and time, read from the sentinel, beside the current working lineage. "Working state newer than last export" is a standing displayed state from the first mutation until the next export; closing a count session or a receipt act raises the export prompt at that moment (the save-act teaching the deployment plan specifies).

The surface's rule: a hostile storage environment (ephemeral profile, clear-on-exit, short data lifetime, private session) is indistinguishable in advance and identical in aftermath: storage that did not survive. The app therefore never claims durability it has not observed; it reports observed survival, observed persistence status, and unexported-work state, and those three are the whole of its durability claim.

## 5. The floor and the design rules

### 5.1 What the app may rely on

- IndexedDB and OPFS exist and function in current Chrome and Edge for ordinary origins, with quota far above this deployment's needs (sections 1, 3.3).
- Storage written in a normal profile, in a normal session, on an unmanaged or lightly managed machine, survives across sessions in practice; best-effort storage is a working cache with a long expected life, not a session store.
- The file picker (input of packs) and browser downloads (output of packs) work from a `file://` page; downloads land as real files the operator holds.
- Hash verification on ingest (SubtleCrypto SHA-256 against the pack manifest) makes every cached payload checkable: a cached asset is either byte-identical to its manifest entry or detected.

### 5.2 What must be treated as cache-only

- **Asset payloads**: pure cache by hash. Any payload may be absent at any open (evicted, never imported, wiped) and is re-obtained only from an asset pack. Absence renders as the named not-carried state, never as a broken surface.
- **The working records database**: a working copy of the last imported records pack plus the session's acts. It is reconstructible exactly to the last export, and to nothing later. Its loss between export and loss is bounded by the export discipline, and the bound is displayed (section 4.3, item 5).
- **All derived/render state**: recomputed from records at open; never stored as truth.

### 5.3 What must never live only in the browser

- Any records act the operator considers done: a count-session close, a receipt, an issue/return, an intake. Until it is inside an exported records pack that the operator has carried to its destination, it exists in exactly one fragile place.
- The only copy of any asset payload created in-session (for example a photograph taken into the app). It travels in the asset-delta pack named by the records export's manifest delta; until that delta pack is exported and carried, the payload is unexported work of the same standing as an unexported records act.
- Pack lineage itself: lineage lives inside the packs (each records pack names its parent and exporter). The browser's sentinel is a copy for display; the packs are the lineage of record, so divergence between two operators' copies is detectable at import even if every browser store involved is gone.

### 5.4 Design rules (liftable verbatim into the deployment plan)

- **R1.** The exported records pack is the record. Browser storage holds a working copy only; no surface may describe browser-held state as saved. The save act is export, and the app names it as such.
- **R2.** Asset payloads are a pure cache keyed by content hash. A payload absent from the cache is a named state (not carried), re-filled only by importing an asset pack or asset-delta pack whose manifest names that hash. The app never fetches payloads from a network.
- **R3.** Records storage has two forms and the build carries both: SQLite in OPFS via the `opfs-sahpool` VFS where the settling test proves it, and the database-as-blob in IndexedDB (opened in memory, written back at save points) everywhere else. The plain `opfs` VFS is not used: it requires COOP/COEP headers a local file cannot emit. kvvfs is not used.
- **R4.** The SAHPool VFS name and directory are constants fixed for all artifact versions. No version changes them; a change orphans the working database and is a defect on its face.
- **R5.** One open copy at a time holds the working database. A second copy or tab that cannot acquire it sees a displayed state naming the conflict; there is no silent retry and no second writer.
- **R6.** Every open runs the storage detection sequence (sentinel read-back, `persisted()`, `estimate()` usage, feature probes) and renders the storage-status surface from its results before any act is offered. A fresh or wiped store opens to the import act, not to an empty register.
- **R7.** The app requests persistent storage at the first records-mutating act, inside the user gesture, and displays the standing result. Granted or not, behavior is identical except for export prompt weight: not granted means every mutating act's close raises the export prompt.
- **R8.** `estimate().quota` is never displayed as available space. Usage may be displayed as measured. (Chrome 138 and later report a synthetic quota to origins without unlimited storage.)
- **R9.** Export is a single zip per export act (records pack; plus at most one asset-delta pack for payloads created in-session, itself a single download, sequenced after the records export completes and confirmed on the surface). No export depends on multiple automatic downloads, which administrator policy can block after the first.
- **R10.** Nothing irreplaceable is created in the browser without an export path offered at the moment of creation: closing a count session, posting a receipt, or attaching a new photograph each end at the export prompt for the pack that carries the act.
- **R11.** Moving the artifact file, copying it, or opening a second copy must each be survivable without data loss beyond the last export: recovery is always re-import of packs, and pack lineage (parent pack, exporter) is checked at import so divergence between copies is detected and displayed, never merged silently.
- **R12.** Private browsing (InPrivate/Incognito) is not a working mode. If the sentinel and probes indicate storage that will not survive (or a prior session's sentinel is absent without an intervening export), the surface states that work done here will not persist and directs the operator to a normal window.
- **R13.** The File System Access API, where present and permitted, is an enhancement for save-back to a chosen pack file. Its absence or policy denial changes no behavior: picker-in and download-out remain the complete round trip.
- **R14.** The FILE-ORIGIN-SETTLING-TEST (section 2.4) is run per target browser at the build's first step and re-run on major browser version change. Any design statement about `file://` storage behavior cites a test result, not documentation, because the documentation does not settle it.

## Sources

Primary documentation relied on, by section:

- Storage model, quotas, eviction: MDN, Storage quotas and eviction criteria, https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria; MDN, Storage API, https://developer.mozilla.org/en-US/docs/Web/API/Storage_API; Microsoft Edge developer documentation, Store data on the device, https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/offline
- Persistent storage grants: web.dev, Persistent storage, https://web.dev/articles/persistent-storage
- Mechanisms: MDN, Window.localStorage, https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage; MDN, IndexedDB API, https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API and Using IndexedDB, https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB; MDN, Cache, https://developer.mozilla.org/en-US/docs/Web/API/Cache; MDN, Secure contexts, https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts; MDN, File System API (OPFS), https://developer.mozilla.org/en-US/docs/Web/API/File_System_API; web.dev, Origin Private File System, https://web.dev/articles/origin-private-file-system; Chrome for Developers, Persistent permissions for the File System Access API, https://developer.chrome.com/blog/persistent-permissions-for-the-file-system-access-api
- SQLite WASM persistence: SQLite.org, Persistent Storage Options, https://sqlite.org/wasm/doc/5f55ad4f38/persistence.md
- file:// origin: HTML Standard, Origins, https://html.spec.whatwg.org/multipage/browsers.html; Chromium source, url/origin.h, https://chromium.googlesource.com/chromium/src.git/+/70.0.3538.11/url/origin.h
- estimate() synthetic quota: Chrome for Developers, Chrome 138 beta, https://developer.chrome.com/blog/chrome-138-beta; Chrome Enterprise, StaticStorageQuotaEnabled, https://chromeenterprise.google/policies/static-storage-quota-enabled/; Microsoft Learn, Edge StaticStorageQuotaEnabled, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/staticstoragequotaenabled
- Private browsing: Microsoft Support, Browse InPrivate in Microsoft Edge, https://support.microsoft.com/en-US/edge/browse-inprivate-in-microsoft-edge
- Enterprise policy: Microsoft Learn, Edge ClearBrowsingDataOnExit, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/clearbrowsingdataonexit; Edge ForceEphemeralProfiles, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/forceephemeralprofiles; Chrome Enterprise, ForceEphemeralProfiles, https://chromeenterprise.google/policies/force-ephemeral-profiles/; Microsoft Learn, Edge BrowsingDataLifetime, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/browsingdatalifetime; Google Chrome Enterprise, BrowsingDataLifetime and ClearBrowsingDataOnExitList admin guide, https://support.google.com/chrome/a/answer/10686330; Microsoft Learn, Edge DefaultCookiesSetting, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/defaultcookiessetting; Edge CookiesSessionOnlyForUrls, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/cookiessessiononlyforurls; Chrome Enterprise, CookiesSessionOnlyForUrls, https://chromeenterprise.google/intl/en_au/policies/cookies-session-only-for-urls/; Microsoft Learn, Edge DefaultAutomaticDownloadsSetting, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultautomaticdownloadssetting; Edge DownloadRestrictions, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/DownloadRestrictions; Chrome Enterprise, DownloadRestrictions, https://chromeenterprise.google/policies/download-restrictions/; Microsoft Learn, Edge DefaultFileSystemReadGuardSetting, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultfilesystemreadguardsetting; Edge DefaultFileSystemWriteGuardSetting, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/defaultfilesystemwriteguardsetting; Edge FileSystemReadBlockedForUrls, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/FileSystemReadBlockedForUrls; Edge FileSystemWriteBlockedForUrls, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/FileSystemWriteBlockedForUrls; Chrome Enterprise, FileSystemWriteBlockedForUrls, https://chromeenterprise.google/policies/file-system-write-blocked-for-urls/; FileSystemWriteAskForUrls, https://chromeenterprise.google/intl/en_uk/policies/file-system-write-ask-for-urls/; Microsoft Learn, Edge URLBlocklist, https://learn.microsoft.com/cs-cz/deployedge/microsoft-edge-policies/URLBlocklist; Edge URL list filter format, https://learn.microsoft.com/en-us/DeployEdge/edge-learnmmore-url-list-filter-format; Edge UserDataDir, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/UserDataDir; Edge RoamingProfileLocation, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/roamingprofilelocation; Edge DiskCacheSize, https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/DiskCacheSize
