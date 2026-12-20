/** Pure offline TypeScript QR code SVG generator (Zero CDN, Zero external APIs).
 * Implements Byte-mode QR Code Version 1–4, ECC Level L with GF(256) Reed-Solomon
 * error correction, finder/alignment/timing patterns, format info, and mask 0. */

// GF(256) tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGenerator(degree: number): number[] {
  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data: number[], ecLen: number): number[] {
  const gen = rsGenerator(ecLen);
  const rem = new Array<number>(ecLen).fill(0);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.shift();
    rem.push(0);
    for (let i = 0; i < ecLen; i++) {
      rem[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return rem;
}

interface VersionSpec {
  version: number;
  size: number;
  dataBytes: number;
  ecBytes: number;
  align: number[];
}

const VERSIONS: VersionSpec[] = [
  { version: 1, size: 21, dataBytes: 19, ecBytes: 7, align: [] },
  { version: 2, size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
  { version: 3, size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
  { version: 4, size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
];

// Precomputed BCH(15,5) format string for ECC Level L (01) and Mask 0 (000) -> 0x77C4
const FORMAT_BITS_L_M0 = 0x77c4;

function encodeBytes(payload: string): { spec: VersionSpec; codewords: number[] } {
  const utf8 = Array.from(new TextEncoder().encode(payload));
  const spec = VERSIONS.find((v) => utf8.length + 2 <= v.dataBytes) ?? VERSIONS[VERSIONS.length - 1];
  const maxBytes = spec.dataBytes - 2;
  const bytes = utf8.slice(0, maxBytes);

  const bits: number[] = [];
  const push = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };

  push(0b0100, 4); // Byte mode indicator
  push(bytes.length, 8);
  for (const b of bytes) push(b, 8);

  const totalDataBits = spec.dataBytes * 8;
  const term = Math.min(4, totalDataBits - bits.length);
  for (let i = 0; i < term; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
    data.push(v);
  }
  let padIdx = 0;
  while (data.length < spec.dataBytes) {
    data.push(padIdx % 2 === 0 ? 0xec : 0x11);
    padIdx++;
  }
  const ec = rsEncode(data, spec.ecBytes);
  return { spec, codewords: data.concat(ec) };
}

function buildMatrix(spec: VersionSpec, codewords: number[]): boolean[][] {
  const n = spec.size;
  const mod: boolean[][] = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));
  const res: boolean[][] = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));

  const setFunc = (r: number, c: number, dark: boolean) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      mod[r][c] = dark;
      res[r][c] = true;
    }
  };

  const drawFinder = (tr: number, tc: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inBox &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(tr + dr, tc + dc, dark);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  // Alignment patterns
  if (spec.align.length >= 2) {
    for (const ar of spec.align) {
      for (const ac of spec.align) {
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === n - 7) || (ar === n - 7 && ac === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(ar + dr, ac + dc, dark);
          }
        }
      }
    }
  }

  // Timing patterns
  for (let i = 8; i < n - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Dark module
  setFunc(4 * spec.version + 9, 8, true);

  // Reserve format info cells
  for (let i = 0; i <= 8; i++) {
    if (!res[8][i]) setFunc(8, i, false);
    if (!res[i][8]) setFunc(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    setFunc(8, n - 1 - i, false);
    if (i < 7) setFunc(n - 1 - i, 8, false);
  }

  // Place data bits in upward/downward zig-zag columns
  const bitStream: number[] = [];
  for (const cw of codewords) {
    for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);
  }
  let bi = 0;
  let upward = true;
  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const r = upward ? n - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!res[r][c]) {
          const rawBit = bi < bitStream.length ? bitStream[bi++] : 0;
          const masked = (r + c) % 2 === 0 ? rawBit ^ 1 : rawBit;
          mod[r][c] = masked === 1;
        }
      }
    }
    upward = !upward;
  }

  // Write format info (Mask 0, ECC L)
  for (let i = 0; i < 15; i++) {
    const bit = ((FORMAT_BITS_L_M0 >> i) & 1) === 1;
    // Top-left horizontal & vertical
    if (i < 6) mod[8][i] = bit;
    else if (i < 8) mod[8][i + 1] = bit;
    else if (i === 8) mod[7][8] = bit;
    else mod[14 - i][8] = bit;

    // Top-right & bottom-left mirrors
    if (i < 8) mod[n - 1 - i][8] = bit;
    else mod[8][n - 15 + i] = bit;
  }

  return mod;
}

export function generateQrSvg(payload: string, opts?: { sizePx?: number }): string {
  const sizePx = opts?.sizePx ?? 96;
  const { spec, codewords } = encodeBytes(payload || "EAF:EMPTY");
  const mod = buildMatrix(spec, codewords);
  const quiet = 2;
  const vb = spec.size + quiet * 2;
  const rects: string[] = [];
  for (let r = 0; r < spec.size; r++) {
    for (let c = 0; c < spec.size; c++) {
      if (mod[r][c]) {
        rects.push(`<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges" role="img" aria-label="QR code for ${payload.replace(/["<>]/g, "")}"><rect width="${vb}" height="${vb}" fill="#ffffff"/><g fill="#000000">${rects.join("")}</g></svg>`;
}
