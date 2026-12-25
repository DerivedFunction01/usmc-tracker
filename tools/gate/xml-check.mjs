// Strict XML well-formedness check standing in for ElementTree.fromstring
// (used by the pack suite's svg_xml_validity check): elements, quoted
// attributes (no duplicates), comments, CDATA, processing instructions,
// doctype, and entity references are validated; mismatched or unclosed
// tags, stray text outside the root, and undefined entities fail.
// Helper module: lives outside scanners/ so the registry does not
// discover it as a leg.
export function xmlWellFormedError(txt) {
  const n = txt.length;
  let i = 0;
  const stack = [];
  let rootSeen = false;
  let rootClosed = false;
  const NAME_START = new RegExp("[A-Za-z_:]|[^" + String.fromCharCode(0) + "-" + String.fromCharCode(0x7f) + "]");
  const NAME_CHAR = new RegExp("[A-Za-z0-9_.:-]|[^" + String.fromCharCode(0) + "-" + String.fromCharCode(0x7f) + "]");
  const readName = (pos) => {
    if (pos >= n || !NAME_START.test(txt[pos])) return null;
    let j = pos + 1;
    while (j < n && NAME_CHAR.test(txt[j])) j += 1;
    return [txt.slice(pos, j), j];
  };
  const checkEntities = (s) => {
    let k = 0;
    for (;;) {
      const a = s.indexOf("&", k);
      if (a < 0) return null;
      const m = /^&(amp|lt|gt|quot|apos|#[0-9]+|#x[0-9a-fA-F]+);/.exec(s.slice(a, a + 32));
      if (!m) return "undefined entity reference";
      k = a + m[0].length;
    }
  };
  while (i < n) {
    if (txt[i] === "<") {
      if (txt.startsWith("<!--", i)) {
        const end = txt.indexOf("-->", i + 4);
        if (end < 0) return "unclosed comment";
        if (txt.slice(i + 4, end).includes("--")) return "comment containing --";
        i = end + 3;
        continue;
      }
      if (txt.startsWith("<![CDATA[", i)) {
        if (stack.length === 0) return "CDATA outside root element";
        const end = txt.indexOf("]]>", i + 9);
        if (end < 0) return "unclosed CDATA";
        i = end + 3;
        continue;
      }
      if (txt.startsWith("<!", i)) {
        // DOCTYPE or other declaration: scan to '>' honoring quotes and [].
        let j = i + 2;
        let depth = 0;
        let quote = null;
        let closed = false;
        while (j < n) {
          const c = txt[j];
          if (quote) { if (c === quote) quote = null; }
          else if (c === '"' || c === "'") quote = c;
          else if (c === "[") depth += 1;
          else if (c === "]") depth -= 1;
          else if (c === ">" && depth <= 0) { closed = true; break; }
          j += 1;
        }
        if (!closed) return "unclosed declaration";
        i = j + 1;
        continue;
      }
      if (txt.startsWith("<?", i)) {
        const end = txt.indexOf("?>", i + 2);
        if (end < 0) return "unclosed processing instruction";
        i = end + 2;
        continue;
      }
      if (txt.startsWith("</", i)) {
        const nm = readName(i + 2);
        if (!nm) return "malformed end tag";
        let j = nm[1];
        while (j < n && /\s/.test(txt[j])) j += 1;
        if (txt[j] !== ">") return "malformed end tag";
        if (stack.length === 0 || stack[stack.length - 1] !== nm[0]) return `mismatched end tag ${nm[0]}`;
        stack.pop();
        if (stack.length === 0) rootClosed = true;
        i = j + 1;
        continue;
      }
      const nm = readName(i + 1);
      if (!nm) return "malformed start tag";
      if (rootClosed) return "content after root element";
      let j = nm[1];
      const attrs = new Set();
      let selfClose = false;
      let tagDone = false;
      while (j < n) {
        while (j < n && /\s/.test(txt[j])) j += 1;
        if (txt.startsWith("/>", j)) { selfClose = true; tagDone = true; j += 2; break; }
        if (txt[j] === ">") { tagDone = true; j += 1; break; }
        const an = readName(j);
        if (!an) return "malformed attribute";
        if (attrs.has(an[0])) return `duplicate attribute ${an[0]}`;
        attrs.add(an[0]);
        j = an[1];
        while (j < n && /\s/.test(txt[j])) j += 1;
        if (txt[j] !== "=") return "attribute without value";
        j += 1;
        while (j < n && /\s/.test(txt[j])) j += 1;
        const q = txt[j];
        if (q !== '"' && q !== "'") return "unquoted attribute value";
        const vend = txt.indexOf(q, j + 1);
        if (vend < 0) return "unclosed attribute value";
        const val = txt.slice(j + 1, vend);
        if (val.includes("<")) return "< in attribute value";
        const eerr = checkEntities(val);
        if (eerr) return eerr;
        j = vend + 1;
      }
      if (!tagDone) return "unclosed start tag";
      if (stack.length === 0) rootSeen = true;
      if (!selfClose) stack.push(nm[0]);
      else if (stack.length === 0) rootClosed = true;
      i = j;
      continue;
    }
    const next = txt.indexOf("<", i);
    const end = next < 0 ? n : next;
    const text = txt.slice(i, end);
    if (stack.length === 0 && text.trim() !== "") return "text outside root element";
    if (text.includes("]]>")) return "]]> in text";
    const eerr = checkEntities(text);
    if (eerr) return eerr;
    i = end;
  }
  if (stack.length > 0) return `unclosed element ${stack[stack.length - 1]}`;
  if (!rootSeen) return "no root element";
  return null;
}
