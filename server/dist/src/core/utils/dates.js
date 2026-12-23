"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidIsoDate = isValidIsoDate;
exports.addDaysIso = addDaysIso;
exports.diffDaysIso = diffDaysIso;
exports.icsEscape = icsEscape;
exports.formatIcsDtStamp = formatIcsDtStamp;
/** Shared ISO date math and RFC 5545 ICS calendar helpers (single canonical implementation). */
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function isValidIsoDate(s) {
    if (!ISO_DATE_RE.test(s))
        return false;
    const [y, m, d] = s.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}
function addDaysIso(iso, days) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return dt.toISOString().slice(0, 10);
}
function diffDaysIso(targetIso, refIso) {
    const [ty, tm, td] = targetIso.split("-").map(Number);
    const [ry, rm, rd] = refIso.split("-").map(Number);
    return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(ry, rm - 1, rd)) / 86_400_000);
}
function icsEscape(s) {
    return s
        .replace(/\\/g, "\\\\")
        .replace(/;/g, "\\;")
        .replace(/,/g, "\\,")
        .replace(/\r?\n/g, "\\n");
}
function formatIcsDtStamp(stampIso) {
    return stampIso.replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
}
