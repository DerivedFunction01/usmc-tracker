"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidIsoDate = isValidIsoDate;
exports.isValidIsoTimestamp = isValidIsoTimestamp;
exports.todayIso = todayIso;
exports.addDaysIso = addDaysIso;
exports.diffDaysIso = diffDaysIso;
exports.icsEscape = icsEscape;
exports.formatIcsDtStamp = formatIcsDtStamp;
exports.formatDisplayDateTime = formatDisplayDateTime;
exports.formatDisplayDateTimeWithZone = formatDisplayDateTimeWithZone;
/** Shared ISO date math and RFC 5545 ICS calendar helpers (single canonical implementation). */
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function isValidIsoDate(s) {
    if (!ISO_DATE_RE.test(s))
        return false;
    const [y, m, d] = s.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}
/** Timestamp-validity guard: the string parses as a date. The one guard
 * form for timestamp fields; date-only fields use isValidIsoDate. */
function isValidIsoTimestamp(value) {
    return !Number.isNaN(Date.parse(value));
}
/** Today as an ISO calendar date (UTC): the one today form. */
function todayIso() {
    return new Date().toISOString().slice(0, 10);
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
/** Display-ready form of an ISO timestamp for served faces and produced
 * documents: a raw ISO string never stands on a face (RP-179). */
function formatDisplayDateTime(iso) {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime()))
        return iso;
    return dt.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}
/** The display form with its zone named: a generated line reads in
 * the reader's local time, and the named zone keeps the reading
 * from standing as a bare UTC-based timestamp (RP-373). */
function formatDisplayDateTimeWithZone(iso) {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime()))
        return iso;
    return dt.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
    });
}
