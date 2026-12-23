export function readConfiguredDefaultPackId(): string {
  return (process.env.DEFAULT_PACK_ID ?? "").trim().toLowerCase();
}
