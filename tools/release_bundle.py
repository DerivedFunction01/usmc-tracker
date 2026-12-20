#!/usr/bin/env python3
"""Gemini release channel for this repo.

Publishes a named, committed state of this repo to Google Drive as
a git bundle, for the one collaborator whose only reach is Drive
(Gemini; the GitHub repo is private and Gemini has no GitHub or SSH
access). Design: eaf-inventory-research/webapp-loop/
gemini-release-channel.md.

A release is one bundle carrying `main` and the current fold
branch at full history. The bundle never travels as one file:
Gemini's side caps Drive downloads at 10 MB (measured on the
consumer side, 2026-12-20, against the first release's singular
19,149,156-byte bundle), so the release unit is a part set — the
bundle split into sequential parts of PART_SIZE bytes, each
strictly under the cap, in the venue system's partitioned form
(a stated channel ceiling, parts sized under it, per-part SHA-256
with the whole-file SHA-256 gating assembly: payload-check.py's
PARTITIONED/SINGULAR discipline and sync/transfer.py's chunking
in the workhorse repo, implemented here in this tool's own idiom).
The parts stand in the channel folder in EAF & M31 beside one
rolling manifest (release-manifest.json) that is updated in place
by file ID and outlives every release. The manifest names the
current release and records, per release, the whole bundle's
SHA-256 and size and every part's name, size, and SHA-256 in
order, so Gemini verifies each part as it lands and the whole
after merge. Gemini merges with merge_release.py, a standalone
stdlib script published in the folder beside the manifest (and
split_release.py, its pair, for the return path); the release run
refreshes the folder copies when the scripts change.

Retention: the channel folder carries at most RETENTION releases
(the current release plus one predecessor), counted in part sets:
retiring a release retires all its parts. The run that publishes
a successor trashes the superseded files past the bound, in the
same run, recording each retirement (file ID, name, SHA-256) in
the manifest and the run record. This trash power is an
owner-directed exception to the Drive sync's never-delete rule,
scoped to this channel's own recorded release files only: the
tool refuses to trash any file not recorded in the manifest as
one of its release files, and never touches the manifest, the
published scripts, Gemini's return files, or anything else on
Drive.

Verification, every run, in this order: the bundle is built and
split; each part's Drive record after upload (size and MD5,
Drive's own checksum of the stored object) is matched against
the local part; the published merge script then reassembles the
bundle from the parts against the manifest facts and the merged
bundle is scratch-fetched, its tips compared against the
manifest; only then does the manifest's current pointer move.
The merge proof runs on the local part bytes, which stand in for
Drive's bytes on the strength of the per-part Drive-record MD5
matches: read-back by content download is not a provisioned
route in this environment (the CLI's files download returns an
operation stub — a zero-byte output file and an auth-gated
download URI, probed 403 without the connector's own auth), so
the Drive record's MD5 is the read-back, the same discipline the
Drive sync verifies its uploads with. Gemini's own pull is
unaffected: it downloads the parts through Drive natively, each
under its cap, and merges with the published script.

Failure form: any failed leg exits nonzero and is written into
the channel state's run record with the leg named; because the
current pointer moves last, a failed run publishes nothing as
current. A re-run of the same release id is idempotent: standing
parts whose Drive records still verify are reused, not
re-uploaded, the manifest section is not duplicated, and a
superseded singular bundle left standing by an interrupted run
is retired by the re-run's retirement leg.

Modes: default publish run; --dry-run builds and splits locally
and reports without Drive writes; --status prints the channel
state, the folder's standing files, and any Gemini return files
standing in the folder. State: var/release-channel-state.json,
with the manifest's local mirror at var/releases/release-manifest
.json. Drive access is through the Drive connector CLI only.
"""

import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

GWS = "/opt/hatch/bin/hatch_gws_cli"
EAF_FOLDER_ID = "1qbqIsO-f7ZDezcPvAaN0-LNfTGLSNykX"  # "EAF & M31"
FOLDER_NAME = "usmc-tracker releases"
MANIFEST_NAME = "release-manifest.json"
BUNDLE_PREFIX = "usmc-tracker--"
RETURN_PREFIX = "gemini-return--"
RETENTION = 2  # current release + one predecessor; design §Retention

# The channel ceiling and part size (design §Partitioned form).
# The cap is Gemini's measured consumer-side download limit,
# reported as "10 MB" without decimal/binary precision; the
# stricter reading is 10,000,000 bytes. Parts are 8,000,000
# bytes: strictly under either reading, 20% headroom under the
# stricter one, and few parts per release (3 for the first).
DOWNLOAD_CAP = 10_000_000
PART_SIZE = 8_000_000

# The published standalone scripts (tools/ in this repo; folder
# copies in the channel folder, refreshed by the release run).
SCRIPT_NAMES = ("merge_release.py", "split_release.py")

REPO = Path(__file__).resolve().parent.parent
VAR = REPO / "var"
STATE_PATH = VAR / "release-channel-state.json"
RELEASE_DIR = VAR / "releases"


def sha256_of(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def md5_of(path: Path) -> str:
    h = hashlib.md5()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def gws(*args: str) -> dict:
    out = subprocess.run(
        [GWS, "drive", *args, "--format", "json"],
        capture_output=True, text=True)
    if out.returncode != 0:
        raise RuntimeError(
            f"gws {' '.join(args[:3])} failed ({out.returncode}): "
            f"{out.stderr.strip()[:300] or out.stdout.strip()[:300]}")
    return json.loads(out.stdout) if out.stdout.strip() else {}


def list_folder(folder_id: str) -> dict:
    q = f"'{folder_id}' in parents and trashed = false"
    fields = "files(id,name,size,md5Checksum,modifiedTime,mimeType)"
    data = gws("files", "list", "--params",
               json.dumps({"q": q, "fields": fields, "pageSize": 1000}))
    return {f["name"]: f for f in data.get("files", [])}


def get_file(file_id: str) -> dict:
    return gws("files", "get", "--params",
               json.dumps({"fileId": file_id,
                           "fields": "id,name,size,md5Checksum,modifiedTime,parents"}))


def upload_new(path: Path, name: str, folder_id: str) -> dict:
    import mimetypes
    mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    if path.suffix == ".json":
        mime = "application/json"
    if path.suffix == ".py":
        mime = "text/x-python"
    return gws("files", "create", "--json",
               json.dumps({"name": name, "mimeType": mime,
                           "parents": [folder_id]}),
               "--upload", str(path))


def upload_update(file_id: str, path: Path) -> dict:
    return gws("files", "update", "--params",
               json.dumps({"fileId": file_id}), "--upload", str(path))


def trash_file(file_id: str) -> dict:
    return gws("files", "update", "--params",
               json.dumps({"fileId": file_id}),
               "--json", json.dumps({"trashed": True}))


def git(*args: str, cwd: Path = REPO) -> str:
    out = subprocess.run(["git", "-C", str(cwd), *args],
                         capture_output=True, text=True)
    if out.returncode != 0:
        raise RuntimeError(
            f"git {' '.join(args[:3])} failed: {out.stderr.strip()[:300]}")
    return out.stdout.strip()


def load_state() -> dict:
    if STATE_PATH.exists():
        state = json.loads(STATE_PATH.read_text())
    else:
        state = {"folder_id": None, "manifest_id": None,
                 "releases": [], "runs": []}
    state.setdefault("scripts", {})
    return state


def save_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(state, indent=2, sort_keys=True) + "\n")


def load_sections(state: dict) -> list:
    """Manifest sections: channel state first, then the local
    mirror of the manifest (content download from Drive is not a
    provisioned route; see the module docstring)."""
    if state.get("releases"):
        return state["releases"]
    mirror = RELEASE_DIR / MANIFEST_NAME
    if mirror.exists():
        return json.loads(mirror.read_text()).get("releases", [])
    return []


def ensure_folder(state: dict) -> str:
    if state.get("folder_id"):
        return state["folder_id"]
    existing = list_folder(EAF_FOLDER_ID)
    found = existing.get(FOLDER_NAME)
    if found and found.get("mimeType") == "application/vnd.google-apps.folder":
        state["folder_id"] = found["id"]
        return found["id"]
    created = gws("files", "create", "--json",
                  json.dumps({"name": FOLDER_NAME,
                              "mimeType": "application/vnd.google-apps.folder",
                              "parents": [EAF_FOLDER_ID]}))
    state["folder_id"] = created["id"]
    return created["id"]


def current_fold_branch() -> str:
    branches = git("branch", "--format=%(refname:short)").splitlines()
    folds = []
    for b in branches:
        m = re.fullmatch(r"r(\d+)-fold", b.strip())
        if m:
            folds.append((int(m.group(1)), b.strip()))
    if not folds:
        raise RuntimeError("no rN-fold branch stands to release")
    return max(folds)[1]


def render_manifest(state: dict, releases: list | None = None) -> dict:
    releases = state["releases"] if releases is None else releases
    current = next((r for r in releases if r["status"] == "current"), None)
    return {
        "channel": "usmc-tracker releases",
        "repo": "eaf-inventory-tracker (GitHub: DerivedFunction01/usmc-tracker, private)",
        "retention_bundles": RETENTION,
        "partition": {"download_cap_bytes": DOWNLOAD_CAP,
                      "part_size_bytes": PART_SIZE},
        "scripts": state.get("scripts", {}),
        "current": current["release_id"] if current else None,
        "releases": releases,
    }


def write_manifest(state: dict, folder_id: str,
                   releases: list | None = None) -> dict:
    manifest = render_manifest(state, releases)
    local = RELEASE_DIR / MANIFEST_NAME
    local.parent.mkdir(parents=True, exist_ok=True)
    local.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")
    if state.get("manifest_id"):
        return upload_update(state["manifest_id"], local)
    rec = upload_new(local, MANIFEST_NAME, folder_id)
    state["manifest_id"] = rec["id"]
    return rec


def drive_record_matches(file_id: str, size: int, md5: str) -> bool:
    rec = get_file(file_id)
    return (int(rec.get("size", -1)) == size
            and rec.get("md5Checksum") == md5)


def split_bundle(bundle_path: Path, parts_dir: Path) -> list:
    """Split the bundle into PART_SIZE parts under parts_dir
    (cleared first); returns the part facts in order, each with
    its local path under "path". The split form mirrors
    tools/split_release.py, the published half Gemini holds."""
    if parts_dir.exists():
        shutil.rmtree(parts_dir)
    parts_dir.mkdir(parents=True)
    parts = []
    with bundle_path.open("rb") as f:
        index = 0
        while True:
            data = f.read(PART_SIZE)
            if not data:
                break
            name = f"{bundle_path.name}.part-{index:03d}"
            path = parts_dir / name
            path.write_bytes(data)
            parts.append({
                "index": index,
                "name": name,
                "size": len(data),
                "sha256": hashlib.sha256(data).hexdigest(),
                "md5": hashlib.md5(data).hexdigest(),
                "path": path,
            })
            index += 1
    return parts


def sync_scripts(state: dict, folder_id: str, record: dict) -> None:
    """Publish the standalone merge/split scripts into the
    channel folder: create-or-update-in-place by recorded file
    ID, verified against the Drive record (size + MD5). A folder
    copy whose record already matches the local file is reused."""
    listing = list_folder(folder_id)
    for name in SCRIPT_NAMES:
        local = REPO / "tools" / name
        facts = {"size": local.stat().st_size,
                 "md5": md5_of(local), "sha256": sha256_of(local)}
        known = state["scripts"].get(name, {})
        drive_id = known.get("drive_id")
        if drive_id and drive_record_matches(
                drive_id, facts["size"], facts["md5"]):
            record["steps"].append(f"script standing verified: {name}")
        else:
            if not drive_id and name in listing:
                drive_id = listing[name]["id"]  # adopt the standing copy
            if drive_id:
                upload_update(drive_id, local)
                how = "updated in place"
            else:
                drive_id = upload_new(local, name, folder_id)["id"]
                how = "uploaded"
            if not drive_record_matches(
                    drive_id, facts["size"], facts["md5"]):
                raise RuntimeError(f"Drive record mismatch for script {name}")
            record["steps"].append(f"script {how} and verified: {name}")
        state["scripts"][name] = {"drive_id": drive_id, **facts}


def publish(args) -> dict:
    state = load_state()
    record = {"at": now(), "mode": "publish", "dry_run": args.dry_run,
              "steps": [], "result": None}
    try:
        if args.refs:
            # Adapted invocation for the rebased base (rebase-record,
            # publication step): the new base carries no rN-fold
            # branch; its fold lands on main. The caller names the
            # standing refs explicitly; main stands first and is
            # the release's base ref. Form unchanged from here on.
            refs = [r.strip() for r in args.refs.split(",") if r.strip()]
            base_ref = "main"
        else:
            fold = args.fold or current_fold_branch()
            refs = ["main", fold]
            base_ref = fold
        tips = {r: git("rev-parse", r) for r in refs}
        if args.refs:
            release_id = args.release_id
            if not release_id:
                raise RuntimeError("--refs requires --release-id")
        else:
            round_no = re.fullmatch(r"r(\d+)-fold", fold).group(1)
            release_id = args.release_id or f"F{round_no}-{tips[fold][:7]}"
        bundle_name = f"{BUNDLE_PREFIX}{release_id}.bundle"
        record["release_id"] = release_id
        record["steps"].append(f"refs: {refs} tips recorded")

        state["releases"] = load_sections(state)
        if not args.dry_run:
            folder_id = ensure_folder(state)
            record["steps"].append(f"channel folder: {folder_id}")
        else:
            folder_id = None

        existing = next((r for r in state["releases"]
                         if r["release_id"] == release_id), None)

        # Build the bundle (full history, both refs). A standing
        # local bundle whose hash matches the recorded section is
        # reused as the proof artifact, so a re-run proves the same
        # bytes Drive holds.
        RELEASE_DIR.mkdir(parents=True, exist_ok=True)
        bundle_path = RELEASE_DIR / bundle_name
        recorded_sha = (existing or {}).get("bundle", {}).get("sha256")
        if (existing and bundle_path.exists()
                and sha256_of(bundle_path) == recorded_sha):
            record["steps"].append("standing local bundle reused (hash matches section)")
        else:
            if bundle_path.exists():
                bundle_path.unlink()
            git("bundle", "create", str(bundle_path), *refs)
            record["steps"].append("bundle built from refs")
        bundle_sha = sha256_of(bundle_path)
        bundle_md5 = md5_of(bundle_path)
        bundle_size = bundle_path.stat().st_size
        if existing and recorded_sha and bundle_sha != recorded_sha:
            raise RuntimeError(
                "local bundle bytes differ from the standing release's "
                "recorded hash; refusing to re-point the release")
        record["steps"].append(
            f"bundle: {bundle_name} {bundle_size} bytes sha256 {bundle_sha}")

        # Split into the part set: the release unit from here on.
        parts = split_bundle(bundle_path, RELEASE_DIR / f"{bundle_name}.parts")
        for p in parts:
            if p["size"] > DOWNLOAD_CAP:
                raise RuntimeError(
                    f"part {p['index']} is {p['size']} bytes, over the "
                    f"{DOWNLOAD_CAP}-byte channel cap (SINGULAR leg)")
        record["steps"].append(
            f"split into {len(parts)} part(s) of at most {PART_SIZE} "
            f"bytes (cap {DOWNLOAD_CAP})")

        if args.dry_run:
            record["result"] = "dry-run: bundle built and split locally only"
            record["parts"] = [{k: p[k] for k in
                                ("index", "name", "size", "sha256")}
                               for p in parts]
            state["runs"].append(record)
            save_state(state)
            return record

        # Publish the standalone scripts beside the manifest.
        sync_scripts(state, folder_id, record)

        # Upload the parts, reusing standing parts whose Drive
        # records still verify against this run's part facts.
        recorded_parts = {}
        if existing and existing["bundle"].get("form") == "partitioned":
            recorded_parts = {p["index"]: p
                              for p in existing["bundle"].get("parts", [])}
        part_records = []
        for p in parts:
            old = recorded_parts.get(p["index"])
            if old and old.get("sha256") == p["sha256"] \
                    and old.get("drive_id") and drive_record_matches(
                        old["drive_id"], p["size"], p["md5"]):
                drive_id = old["drive_id"]
                record["steps"].append(
                    f"part {p['index']} standing, record verified: {drive_id}")
            else:
                if old and old.get("sha256") != p["sha256"]:
                    raise RuntimeError(
                        f"part {p['index']} bytes differ from the standing "
                        "release's recorded hash; refusing to re-point")
                drive_id = upload_new(p["path"], p["name"], folder_id)["id"]
                if not drive_record_matches(drive_id, p["size"], p["md5"]):
                    raise RuntimeError(
                        f"Drive record mismatch for part {p['index']}")
                record["steps"].append(
                    f"part {p['index']} uploaded and record-verified: {drive_id}")
            part_records.append({
                "index": p["index"], "name": p["name"],
                "drive_id": drive_id, "size": p["size"],
                "sha256": p["sha256"], "md5": p["md5"]})
        bundle_record = {
            "name": bundle_name, "form": "partitioned",
            "sha256": bundle_sha, "md5": bundle_md5, "size": bundle_size,
            "part_size": PART_SIZE, "part_count": len(part_records),
            "parts": part_records}

        # Candidate sections: this release partitioned and
        # current, the old current demoted. Committed to state
        # only after the proof passes, so a failed run publishes
        # nothing as current.
        candidate = json.loads(json.dumps(state["releases"]))
        for r in candidate:
            if r["status"] == "current" and r["release_id"] != release_id:
                r["status"] = "predecessor"
        section = next((r for r in candidate
                        if r["release_id"] == release_id), None)
        if section is None:
            section = {"release_id": release_id, "date_utc": now(),
                       "note": args.note or "", "status": "current"}
            candidate.insert(0, section)
        section["status"] = "current"
        section["bundle"] = bundle_record
        section["refs"] = tips
        section["rebase_base"] = {"branch": base_ref, "tip": tips[base_ref]}
        if args.note:
            section["note"] = args.note

        # End-to-end proof in Gemini's form: the published merge
        # script reassembles the bundle from the parts against
        # the candidate manifest, then the merged bundle is
        # scratch-fetched and its tips compared. The local part
        # bytes stand in for Drive's on the per-part MD5 matches
        # above (module docstring).
        scratch = RELEASE_DIR / "proof-scratch"
        if scratch.exists():
            shutil.rmtree(scratch)
        scratch.mkdir(parents=True)
        try:
            proof_manifest = scratch / MANIFEST_NAME
            proof_doc = render_manifest(state, candidate)
            proof_manifest.write_text(
                json.dumps(proof_doc, indent=2, sort_keys=True) + "\n")
            for p in parts:
                shutil.copy2(p["path"], scratch / p["name"])
            merged = subprocess.run(
                [sys.executable, str(REPO / "tools" / "merge_release.py"),
                 str(proof_manifest)],
                capture_output=True, text=True)
            if merged.returncode != 0:
                raise RuntimeError(
                    f"merge proof failed: {merged.stderr.strip()[:300] or merged.stdout.strip()[:300]}")
            merged_bundle = scratch / bundle_name
            if sha256_of(merged_bundle) != bundle_sha:
                raise RuntimeError("merged bundle hash != bundle hash")
            probe = scratch / "probe"
            git("init", "-q", str(probe), cwd=scratch)
            git("fetch", "-q", str(merged_bundle),
                "+refs/heads/*:refs/release/*", cwd=probe)
            for ref, tip in tips.items():
                got = git("rev-parse", f"refs/release/{ref}", cwd=probe)
                if got != tip:
                    raise RuntimeError(
                        f"proof tip mismatch for {ref}: {got} != {tip}")
            record["steps"].append(
                "end-to-end proof: parts merged by the published "
                "merge_release.py against the manifest (whole-bundle "
                "sha256 verified), scratch fetch from the merged "
                "bundle; tips match for all refs")
        finally:
            shutil.rmtree(scratch, ignore_errors=True)

        # Only now move the manifest's current pointer.
        state["releases"] = candidate
        write_manifest(state, folder_id)
        record["steps"].append(f"manifest updated in place: {state['manifest_id']}")

        # Retirement leg: (a) a superseded singular bundle of any
        # live release still standing (the partitioned form
        # supersedes it; an interrupted earlier run may have left
        # one), and (b) releases past the retention bound, retired
        # as whole part sets, every file recorded.
        listing = list_folder(folder_id)
        retired_any = False
        for r in state["releases"]:
            if r["status"] == "retired":
                continue
            bname = r["bundle"]["name"]
            if r["bundle"].get("form") == "partitioned" \
                    and bname in listing:
                fid = listing[bname]["id"]
                trash_file(fid)
                r["superseded_singular"] = {
                    "drive_id": fid, "name": bname,
                    "sha256": r["bundle"]["sha256"],
                    "retired_at": now()}
                retired_any = True
                record["steps"].append(
                    f"superseded singular bundle retired: {bname} ({fid})")
        live = [r for r in state["releases"] if r["status"] != "retired"]
        for old in live[RETENTION:]:
            files = []
            for p in old["bundle"].get("parts", []):
                if p.get("drive_id"):
                    trash_file(p["drive_id"])
                    files.append({"drive_id": p["drive_id"],
                                  "name": p["name"],
                                  "sha256": p["sha256"]})
            if old["bundle"].get("drive_id"):
                trash_file(old["bundle"]["drive_id"])
                files.append({"drive_id": old["bundle"]["drive_id"],
                              "name": old["bundle"]["name"],
                              "sha256": old["bundle"]["sha256"]})
            old["status"] = "retired"
            old["retired"] = {"at": now(), "files": files}
            retired_any = True
            record["steps"].append(
                f"retired past retention: {old['release_id']} "
                f"({len(files)} file(s))")
        if retired_any:
            write_manifest(state, folder_id)
            record["steps"].append("manifest rewritten with retirements")

        # Prove the folder's standing contents: exactly the live
        # releases' part sets, the manifest, the published
        # scripts, and any Gemini returns — no singular bundle.
        listing = list_folder(folder_id)
        expected_parts = {p["name"] for r in state["releases"]
                          if r["status"] != "retired"
                          for p in r["bundle"].get("parts", [])}
        standing_parts = {n for n in listing if ".part-" in n}
        singular = sorted(n for n in listing
                          if n.startswith(BUNDLE_PREFIX)
                          and n.endswith(".bundle"))
        if singular:
            raise RuntimeError(
                f"singular bundle(s) still standing: {singular}")
        if standing_parts != expected_parts:
            raise RuntimeError(
                f"folder part set mismatch: standing "
                f"{sorted(standing_parts)} != live sections "
                f"{sorted(expected_parts)}")
        for name in SCRIPT_NAMES:
            if name not in listing:
                raise RuntimeError(f"published script missing: {name}")
        live_count = len([r for r in state["releases"]
                          if r["status"] != "retired"])
        if live_count > RETENTION:
            raise RuntimeError(
                f"retention bound violated: {live_count} releases stand")
        record["releases_standing"] = live_count
        record["parts_standing"] = len(standing_parts)
        returns = sorted(n for n in listing if n.startswith(RETURN_PREFIX))
        record["gemini_returns_standing"] = returns
        record["folder_files"] = sorted(listing)
        record["steps"].append(
            f"folder verified: {live_count} release(s) standing as "
            f"{len(standing_parts)} part(s), manifest and "
            f"{len(SCRIPT_NAMES)} script(s) beside them, no singular "
            f"bundle, {len(returns)} return file(s)")
        record["result"] = "published and verified"
        state["runs"].append(record)
        save_state(state)
        return record
    except Exception as exc:  # failure form: recorded, nonzero exit
        record["result"] = f"FAILED: {exc}"
        state["runs"].append(record)
        save_state(state)
        print(json.dumps(record, indent=2))
        sys.exit(1)


def status() -> dict:
    state = load_state()
    out = {"folder_id": state.get("folder_id"),
           "manifest_id": state.get("manifest_id"),
           "scripts_recorded": state.get("scripts", {}),
           "releases_recorded": len(state.get("releases", [])),
           "runs": len(state.get("runs", []))}
    if state.get("folder_id"):
        listing = list_folder(state["folder_id"])
        out["folder_files"] = sorted(listing)
        out["release_parts_standing"] = sorted(
            n for n in listing if ".part-" in n)
        out["singular_bundles_standing"] = sorted(
            n for n in listing
            if n.startswith(BUNDLE_PREFIX) and n.endswith(".bundle"))
        out["gemini_returns_standing"] = sorted(
            n for n in listing if n.startswith(RETURN_PREFIX))
    current = next((r for r in state.get("releases", [])
                    if r["status"] == "current"), None)
    out["current"] = current["release_id"] if current else None
    return out


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--note", default="",
                    help="human release note recorded in the manifest")
    ap.add_argument("--release-id", default=None,
                    help="override the derived release id (F<round>-<short tip>)")
    ap.add_argument("--fold", default=None,
                    help="fold branch to release (default: highest rN-fold)")
    ap.add_argument("--refs", default=None,
                    help="comma-separated standing refs to bundle, main "
                         "first (rebased-base form; requires --release-id)")
    ap.add_argument("--dry-run", action="store_true",
                    help="build and split bundle locally, no Drive writes")
    ap.add_argument("--status", action="store_true",
                    help="print channel state and folder contents")
    args = ap.parse_args()
    if args.status:
        print(json.dumps(status(), indent=2))
        return
    record = publish(args)
    print(json.dumps(record, indent=2))


if __name__ == "__main__":
    main()
