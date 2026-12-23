"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_http_1 = require("node:http");
const pgStore_1 = require("./pgStore");
const router_1 = require("./router");
const store_1 = require("./store");
const PORT = Number(process.env.PORT || "8787");
const HOST = process.env.HOST || "127.0.0.1";
const store = process.env.DATABASE_URL
    ? new pgStore_1.PostgresStateStore(process.env.DATABASE_URL)
    : new store_1.FileStateStore(process.env.STATE_STORE_PATH);
const server = (0, node_http_1.createServer)((req, res) => {
    void (0, router_1.handleApiRequest)(req, res, store);
});
server.listen(PORT, HOST, () => {
    console.log(`G-C4 Workspace v${router_1.VERSION} backend (${store.backendName}) listening at http://${HOST}:${PORT}`);
});
for (const sig of ["SIGINT", "SIGTERM"]) {
    process.on(sig, () => {
        server.close(() => process.exit(0));
    });
}
