"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readConfiguredDefaultPackId = readConfiguredDefaultPackId;
function readConfiguredDefaultPackId() {
    return (process.env.DEFAULT_PACK_ID ?? "").trim().toLowerCase();
}
