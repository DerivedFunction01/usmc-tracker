"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnknownPackError = void 0;
exports.getDefaultPackId = getDefaultPackId;
exports.resolvePackId = resolvePackId;
exports.getPackSummaryIfExists = getPackSummaryIfExists;
exports.getPackBundle = getPackBundle;
exports.listPackSummaries = listPackSummaries;
const node_fs_1 = require("node:fs");
const packEnv_1 = require("./packEnv");
const node_path_1 = require("node:path");
const mmpSchema_1 = require("../../src/core/domain/mmpSchema");
const workPackageSchema_1 = require("../../src/core/domain/workPackageSchema");
class UnknownPackError extends Error {
    statusCode = 404;
    code = "UNKNOWN_PACK";
    requested;
    constructor(requested) {
        super(`Unknown pack_id or mos_id: "${requested}"`);
        this.name = "UnknownPackError";
        this.requested = requested;
    }
}
exports.UnknownPackError = UnknownPackError;
function findPacksDir() {
    const candidates = [
        (0, node_path_1.join)(process.cwd(), "packs"),
        (0, node_path_1.resolve)(__dirname, "../../../../packs"),
        (0, node_path_1.resolve)(__dirname, "../../../packs"),
    ];
    for (const c of candidates) {
        if ((0, node_fs_1.existsSync)(c))
            return c;
    }
    return (0, node_path_1.join)(process.cwd(), "packs");
}
function readJsonFile(filePath) {
    try {
        if (!(0, node_fs_1.existsSync)(filePath))
            return null;
        return JSON.parse((0, node_fs_1.readFileSync)(filePath, "utf-8"));
    }
    catch {
        return null;
    }
}
let cachedEntries = null;
const cachedBundles = new Map();
const cachedOwnBundles = new Map();
function discoverPacks() {
    if (cachedEntries)
        return cachedEntries;
    const map = new Map();
    const packsDir = findPacksDir();
    if (!(0, node_fs_1.existsSync)(packsDir)) {
        cachedEntries = map;
        return map;
    }
    const dirs = (0, node_fs_1.readdirSync)(packsDir, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort();
    for (const dirName of dirs) {
        const dirPath = (0, node_path_1.join)(packsDir, dirName);
        const manifestPath = (0, node_path_1.join)(dirPath, "pack-manifest.json");
        const legacyManifestPath = (0, node_path_1.join)(dirPath, "manifest.json");
        const raw = readJsonFile(manifestPath) ??
            readJsonFile(legacyManifestPath);
        if (!raw)
            continue;
        const packId = (raw.pack_id || dirName).trim().toLowerCase();
        const aliases = new Set([packId, dirName.toLowerCase()]);
        if (raw.mos_id) {
            const m = raw.mos_id.trim().toLowerCase();
            aliases.add(m);
            const numericSuffix = m.match(/(\d{3,5})$/);
            if (numericSuffix)
                aliases.add(numericSuffix[1]);
        }
        if (raw.short_label) {
            aliases.add(raw.short_label.trim().toLowerCase());
        }
        if (Array.isArray(raw.aliases)) {
            for (const a of raw.aliases) {
                if (typeof a === "string" && a.trim())
                    aliases.add(a.trim().toLowerCase());
            }
        }
        map.set(packId, { packId, dirName, dirPath, manifest: raw, aliases });
    }
    cachedEntries = map;
    return map;
}
function matchSupportedPack(value) {
    const norm = value.trim().toLowerCase();
    if (!norm)
        return null;
    for (const [packId, entry] of discoverPacks().entries()) {
        if (entry.aliases.has(norm))
            return packId;
    }
    return null;
}
function getDefaultPackId() {
    const envDefault = (0, packEnv_1.readConfiguredDefaultPackId)();
    if (envDefault) {
        const matched = matchSupportedPack(envDefault);
        if (matched)
            return matched;
    }
    const entries = discoverPacks();
    // A pack named as another pack's extends/mounts target exists to be
    // composed into a working pack; it is never the default population.
    const mountTargets = new Set();
    for (const entry of entries.values()) {
        for (const ref of [...(entry.manifest.extends ?? []), ...(entry.manifest.mounts ?? [])]) {
            const matched = matchSupportedPack(ref);
            if (matched)
                mountTargets.add(matched);
        }
    }
    const standalone = [...entries.keys()].filter((id) => !mountTargets.has(id)).sort();
    const sorted = standalone.length > 0 ? standalone : [...entries.keys()].sort();
    if (sorted.length === 0) {
        return "default";
    }
    // Prefer a pack with inventory_seed.json when multiple starter packs exist.
    for (const id of sorted) {
        const entry = entries.get(id);
        if ((0, node_fs_1.existsSync)((0, node_path_1.join)(entry.dirPath, "inventory_seed.json")))
            return id;
    }
    return sorted[0];
}
function resolvePackId(rawPackId, rawMosId) {
    const p = (rawPackId ?? "").trim().toLowerCase();
    if (p) {
        const matched = matchSupportedPack(p);
        if (!matched) {
            throw new UnknownPackError((rawPackId ?? "").trim());
        }
        return matched;
    }
    const m = (rawMosId ?? "").trim().toLowerCase();
    if (m) {
        const matched = matchSupportedPack(m);
        if (!matched) {
            throw new UnknownPackError((rawMosId ?? "").trim());
        }
        return matched;
    }
    return getDefaultPackId();
}
function getPackSummaryIfExists(packId) {
    const matched = matchSupportedPack(packId);
    if (!matched)
        return null;
    return getPackBundle(matched).summary;
}
function loadOwnPack(entry) {
    const { packId, dirName, dirPath, manifest } = entry;
    const legacy = readJsonFile((0, node_path_1.join)(dirPath, "manifest.json"));
    const wpFile = readJsonFile((0, node_path_1.join)(dirPath, "work_packages.json"));
    const invFile = readJsonFile((0, node_path_1.join)(dirPath, "inventory_seed.json"));
    const mmpFile = readJsonFile((0, node_path_1.join)(dirPath, "mmp_tasks.json"));
    const triageFile = readJsonFile((0, node_path_1.join)(dirPath, "triage_holds.json"));
    const vehicleStateFile = readJsonFile((0, node_path_1.join)(dirPath, "vehicle_state.json"));
    const mosId = (manifest.mos_id || legacy?.mos_id || packId.toUpperCase()).trim();
    const shortPrefix = (manifest.short_label || mosId).trim().toUpperCase().replace(/[^A-Z0-9]+/g, "-");
    const defaultEquipParent = manifest.default_parent_sys || `${shortPrefix}-SYS-01`;
    const defaultSupParent = manifest.default_support_sys || `${shortPrefix}-SUP-01`;
    const wps = wpFile?.work_packages ?? workPackageSchema_1.INITIAL_WORK_PACKAGES;
    const reqs = wpFile?.requirements ?? workPackageSchema_1.INITIAL_WP_REQUIREMENTS;
    const catalog = wpFile?.catalog ?? workPackageSchema_1.INITIAL_WP_CATALOG;
    const tasks = mmpFile?.tasks ?? mmpSchema_1.INITIAL_MMP_TASKS;
    const invRows = invFile?.rows ??
        catalog.map((c) => ({
            uid: c.uid,
            parent_sys: c.kind === "equipment" ? defaultEquipParent : defaultSupParent,
            archetype_uid: c.archetype_uid ?? null,
            item_kind: c.kind,
            nsn_pn: c.uid,
            label: c.label,
            category: c.kind === "consumable" ? "Hardware" : c.kind === "tool_family" ? "Tools" : "Gauges",
            location_zone: c.location,
            auth_qty: Math.max(1, c.on_hand),
            on_hand_qty: c.on_hand,
            status: c.status === "FMC" || c.status === "OK" ? "FMC" : "NMCM",
            cal_due_date: c.cal_due_date ?? null,
            meter_type: c.meter_type ?? "none",
            meter_current: c.meter_current ?? null,
            meter_due: c.meter_due ?? null,
            ero_sr: c.ero_sr ?? null,
            nmcs_eta: c.nmcs_eta ?? null,
            sl3_waiver: c.sl3_waiver ?? null,
        }));
    const bundle = {
        summary: {
            pack_id: packId,
            mos_id: mosId,
            display_name: manifest.display_name || legacy?.display_name || `${mosId} Pack`,
            register_ver: manifest.register_ver || legacy?.register_ver || "reg-unversioned",
            labeling_ver: manifest.labeling_ver || legacy?.labeling_ver || "lbl-unversioned",
            assets_ver: manifest.assets_ver || legacy?.assets_ver || "assets-unversioned",
            asset_base_url: `/packs/${dirName}`,
            inventory_count: invRows.length,
            work_package_count: wps.length,
            mmp_task_count: tasks.length,
            dimensional_claim: Boolean(manifest.dimensional_claim),
        },
        work_packages: wps,
        requirements: reqs,
        catalog,
        archetypes: wpFile?.archetypes ?? [],
        mmp_tasks: tasks,
        inventory_rows: invRows,
        vehicle_state: vehicleStateFile ?? null,
        seed_triage_holds: triageFile?.holds ?? [],
    };
    return {
        bundle,
        declared: {
            inventory: invFile != null,
            workPackages: wpFile != null,
            mmpTasks: mmpFile != null,
        },
    };
}
function getOwnPack(packId) {
    const existing = cachedOwnBundles.get(packId);
    if (existing)
        return existing;
    const entry = discoverPacks().get(packId);
    const own = loadOwnPack(entry);
    cachedOwnBundles.set(packId, own);
    return own;
}
function unionByIdentity(own, mounted, keyOf) {
    const seen = new Set(own.map(keyOf));
    const out = [...own];
    for (const item of mounted) {
        const key = keyOf(item);
        if (!seen.has(key)) {
            seen.add(key);
            out.push(item);
        }
    }
    return out;
}
/** The pack's declared extends/mounts closure, itself first, in
 * declaration order, cycle-safe and depth-capped, mirroring the
 * client's closure rule. Undeclared packs never enter the closure. */
function resolveComposedEntries(entry) {
    const entries = discoverPacks();
    const out = [];
    const seen = new Set();
    const visit = (e, depth) => {
        if (seen.has(e.packId))
            return;
        seen.add(e.packId);
        out.push(e);
        if (depth >= 4)
            return;
        for (const ref of [...(e.manifest.extends ?? []), ...(e.manifest.mounts ?? [])]) {
            const matched = matchSupportedPack(ref);
            if (matched && entries.has(matched))
                visit(entries.get(matched), depth + 1);
        }
    };
    visit(entry, 0);
    return out;
}
function getPackBundle(packId) {
    const matched = matchSupportedPack(packId);
    if (!matched) {
        throw new UnknownPackError(packId);
    }
    const existing = cachedBundles.get(matched);
    if (existing)
        return existing;
    const entry = discoverPacks().get(matched);
    const own = getOwnPack(matched);
    const closure = resolveComposedEntries(entry);
    if (closure.length <= 1) {
        cachedBundles.set(matched, own.bundle);
        return own.bundle;
    }
    // Compose the mounted slices into the working pack's bundle: rows
    // union by identity, the working pack's own rows winning collisions.
    // Read-time composition over the declared closure, never import-time.
    let inventoryRows = own.bundle.inventory_rows;
    let catalog = own.bundle.catalog;
    let archetypes = own.bundle.archetypes;
    let workPackages = own.bundle.work_packages;
    let requirements = own.bundle.requirements;
    let mmpTasks = own.bundle.mmp_tasks;
    for (const mountedEntry of closure.slice(1)) {
        const mounted = getOwnPack(mountedEntry.packId);
        if (mounted.declared.inventory) {
            inventoryRows = unionByIdentity(inventoryRows, mounted.bundle.inventory_rows, (r) => r.uid);
        }
        if (mounted.declared.workPackages) {
            catalog = unionByIdentity(catalog, mounted.bundle.catalog, (c) => c.uid);
            archetypes = unionByIdentity(archetypes, mounted.bundle.archetypes, (a) => a.archetype_uid);
            workPackages = unionByIdentity(workPackages, mounted.bundle.work_packages, (w) => w.wp_uid);
            requirements = unionByIdentity(requirements, mounted.bundle.requirements, (r) => r.req_uid);
        }
        if (mounted.declared.mmpTasks) {
            mmpTasks = unionByIdentity(mmpTasks, mounted.bundle.mmp_tasks, (t) => t.task_uid);
        }
    }
    const bundle = {
        ...own.bundle,
        summary: {
            ...own.bundle.summary,
            inventory_count: inventoryRows.length,
            work_package_count: workPackages.length,
            mmp_task_count: mmpTasks.length,
        },
        work_packages: workPackages,
        requirements,
        catalog,
        archetypes,
        mmp_tasks: mmpTasks,
        inventory_rows: inventoryRows,
    };
    cachedBundles.set(matched, bundle);
    return bundle;
}
function listPackSummaries() {
    const summaries = [];
    const sorted = [...discoverPacks().keys()].sort();
    for (const id of sorted) {
        summaries.push(getPackBundle(id).summary);
    }
    return summaries;
}
