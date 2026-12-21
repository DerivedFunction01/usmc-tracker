/* SHA-256 over bytes, via SubtleCrypto. A file:// page is a */

export function subtleAvailable(): boolean {
  return typeof crypto !== "undefined" && !!crypto.subtle;
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  if (!subtleAvailable()) {
    throw new Error(
      "SHA-256 (crypto.subtle) is unavailable in this browser context; pack integrity cannot be verified, so the pack is not imported."
    );
  }
  const digest = await crypto.subtle.digest("SHA-256", bytes as BufferSource);
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
