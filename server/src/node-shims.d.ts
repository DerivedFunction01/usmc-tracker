declare module "node:http" {
  export interface IncomingMessage {
    method?: string;
    url?: string;
    headers: Record<string, string | string[] | undefined>;
    on(event: "data", listener: (chunk: Uint8Array) => void): this;
    on(event: "end", listener: () => void): this;
    on(event: "error", listener: (err: Error) => void): this;
  }
  export interface ServerResponse {
    statusCode: number;
    setHeader(name: string, value: string | number | readonly string[]): void;
    end(chunk?: string | Uint8Array): void;
  }
  export interface Server {
    listen(port: number, host?: string, cb?: () => void): this;
    close(cb?: (err?: Error) => void): this;
  }
  export function createServer(handler: (req: IncomingMessage, res: ServerResponse) => void): Server;
}

declare module "node:fs" {
  export function existsSync(path: string): boolean;
  export function mkdirSync(path: string, opts?: { recursive?: boolean }): void;
  export function readFileSync(path: string, encoding: "utf-8"): string;
  export function writeFileSync(path: string, data: string, encoding: "utf-8"): void;
  export function renameSync(oldPath: string, newPath: string): void;
}

declare module "node:path" {
  export function dirname(p: string): string;
  export function join(...paths: string[]): string;
  export function resolve(...paths: string[]): string;
}

declare module "node:crypto" {
  export interface Hash {
    update(data: string): this;
    digest(encoding: "hex"): string;
  }
  export function createHash(algo: string): Hash;
}

declare const process: {
  env: Record<string, string | undefined>;
  cwd(): string;
  on(event: string, listener: () => void): void;
  exit(code?: number): void;
};
