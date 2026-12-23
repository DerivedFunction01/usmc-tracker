import { createServer } from "node:http";
import { PostgresStateStore } from "./pgStore";
import { handleApiRequest, VERSION } from "./router";
import { FileStateStore, type StateStore } from "./store";

const PORT = Number(process.env.PORT || "8787");
const HOST = process.env.HOST || "127.0.0.1";

const store: StateStore = process.env.DATABASE_URL
  ? new PostgresStateStore(process.env.DATABASE_URL)
  : new FileStateStore(process.env.STATE_STORE_PATH);

const server = createServer((req, res) => {
  void handleApiRequest(req, res, store);
});

server.listen(PORT, HOST, () => {
  console.log(`G-C4 Workspace v${VERSION} backend (${store.backendName}) listening at http://${HOST}:${PORT}`);
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    server.close(() => process.exit(0));
  });
}
