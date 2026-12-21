/** Shared browser Blob download helper (single canonical implementation). */
export function downloadBlob(
  data: Uint8Array | string,
  filename: string,
  mime: string,
): void {
  const part: BlobPart =
    typeof data === "string"
      ? data
      : new Uint8Array(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer);
  const blob = new Blob([part], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
