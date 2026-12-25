/* Maintenance-manual anchoring for the Motor T pack: restate the
 * pack manifest's source_manuals anchors for the five maintenance
 * books from the sources that name the bindings, and print the
 * census. Recomputed whole on every run; a second run reproduces
 * the manifest byte for byte.
 *
 * A paragraph is an anchorable task only in the books' own task
 * form: its text carries "This task covers", and its title does
 * not name it a task summary (the summary paragraphs open with
 * the same form sentence and are not tasks). The general and
 * descriptive paragraphs the books also carry (scope, system
 * operation, circuit description, assembly notes) are not tasks
 * and are never anchored; TM 9-2320-280-20-1, the general volume,
 * carries no paragraph in the task form and anchors none.
 *
 * The binding rule, stated once: a task binds a register figure
 * when the figure's own title, or one single callout description
 * standing on it in the figure decomposition, names the task's
 * whole subject (the task title minus its form words: replacement,
 * maintenance, inspection, removal, installation, summary,
 * general, task), and at least one subject token discriminates:
 * it stands on no more than a tenth of the fleet's figures, where
 * a token standing on more names a class of hardware, not the
 * task's assembly. Token match is exact, or prefix in either
 * direction for tokens of four or more characters, which is the
 * parts books' own truncation form (BALL JOIN for BALL JOINT).
 * A task binds a register item when the item stands on a bound
 * figure and the item's own callout descriptions name the task's
 * subject minus its position words (upper, lower): a position
 * word discriminates figures, and the register's lines on a figure
 * are the lines the task's parts list covers. Fleet discipline is
 * the books' own: the -280 maintenance books bind figures
 * decomposed from the -280 parts books, the -387 book binds the
 * -387 parts book's figures. A task whose subject no figure names
 * under this rule stands unbound, counted in the census, never
 * anchored by invention.
 *
 * The named bindings stand asserted ahead of the derivation, on
 * the closing act's own terms: the Figure 144 ball joint lines
 * (CL9-F144-11, CL9-F144-14) bind TM 9-2320-280-20-2 paras 6-26
 * and 6-27 and TM 9-2320-387-24-1 paras 6-23 and 6-24. The script
 * refuses to write when an assertion fails. */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PACK_DIR = join(dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST_PATH = join(PACK_DIR, "pack-manifest.json");

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
const decomposition = JSON.parse(readFileSync(join(PACK_DIR, "data", "figure-decomposition.json"), "utf8"));
const seed = JSON.parse(readFileSync(join(PACK_DIR, "inventory_seed.json"), "utf8"));

const FORM_WORDS = new Set([
  "replacement",
  "maintenance",
  "inspection",
  "removal",
  "installation",
  "summary",
  "general",
  "task",
  "tasks",
]);
const POSITION_WORDS = new Set(["upper", "lower"]);

function tokensOf(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function tokenMatches(needed, evidence) {
  if (needed === evidence) return true;
  if (needed.length < 4 || evidence.length < 4) return false;
  return needed.startsWith(evidence) || evidence.startsWith(needed);
}

function subjectMatches(subject, evidenceTokens) {
  const evidence = [...evidenceTokens];
  return subject.every((n) => evidence.some((h) => tokenMatches(n, h)));
}

/** A token's prefix keys, for the frequency estimate: two tokens
 * share a key exactly where one can prefix-match the other. */
function tokenKeys(token) {
  const keys = [token];
  for (let len = 4; len < token.length; len += 1) keys.push(token.slice(0, len));
  return keys;
}

const PARA_HEADING = /^(\d+)-(\d+)\.\s+(\S.*)$/;

function cleanTitle(raw) {
  const title = raw.trim().replace(/\.$/, "").trim();
  return title.replace(/[^A-Za-z]/g, "").length >= 3 ? title : null;
}

/** A book's paragraphs in its own order, continuations merged onto
 * the paragraph they continue: the same heading rule the documents
 * corpus segments by, carrying each paragraph's text so the task
 * form can be read from it. */
function paragraphsOf(text) {
  const out = [];
  const byPara = new Map();
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    const m = PARA_HEADING.exec(line);
    const title = m ? cleanTitle(m[3]) : null;
    if (m && title) {
      const para = `${m[1]}-${m[2]}`;
      const standing = byPara.get(para);
      if (standing) {
        current = standing;
        current.text += `\n${line}`;
        continue;
      }
      current = { para, title, text: line };
      byPara.set(para, current);
      out.push(current);
      continue;
    }
    if (current) current.text += `\n${line}`;
  }
  return out;
}

/* Figure evidence, indexed once: per figure, the token set of its
 * title and, per callout item, the token sets of its descriptions;
 * and a token index over the whole evidence so a task's candidate
 * figures are the figures any of its subject tokens touch. */
const figures = decomposition.figures.map((f) => {
  const calloutsByItem = new Map();
  for (const row of f.rows || []) {
    const key = Number(row.item);
    if (!calloutsByItem.has(key)) calloutsByItem.set(key, []);
    calloutsByItem.get(key).push(new Set(tokensOf(row.description || "")));
  }
  const allTokens = new Set(tokensOf(f.title || ""));
  for (const sets of calloutsByItem.values()) for (const s of sets) for (const t of s) allTokens.add(t);
  return {
    plateId: f.plate_id,
    book: f.book,
    figure: String(f.figure),
    titleTokens: new Set(tokensOf(f.title || "")),
    calloutsByItem,
    allTokens,
    keySet: new Set([...allTokens].flatMap((t) => tokenKeys(t))),
  };
});
const figureByPlate = new Map(figures.map((f) => [f.plateId, f]));

/* Register items by (figure, item), from the composed seed: the
 * register's own lines. */
const seedItems = new Map();
for (const row of seed.rows || []) {
  if (row.figure == null || row.item == null) continue;
  seedItems.set(`${row.figure}:${row.item}`, row);
}

const FLEET_BOOKS = {
  "tm-9-2320-280-20-1": ["tm-9-2320-280-24p-1", "tm-9-2320-280-24p-2"],
  "tm-9-2320-280-20-2": ["tm-9-2320-280-24p-1", "tm-9-2320-280-24p-2"],
  "tm-9-2320-280-20-3": ["tm-9-2320-280-24p-1", "tm-9-2320-280-24p-2"],
  "tm-9-2320-280-34": ["tm-9-2320-280-24p-1", "tm-9-2320-280-24p-2"],
  "tm-9-2320-387-24-1": ["tm-9-2320-387-24p"],
};

/** Per fleet: the figure list, and the discrimination bound (a
 * tenth of the fleet's figures, at least two). */
function fleetIndex(books) {
  const fleetFigures = figures.filter((f) => books.includes(f.book));
  return { fleetFigures, bound: Math.max(2, Math.floor(fleetFigures.length / 10)) };
}

const NAMED_BINDINGS = [
  { tm: "TM 9-2320-280-20-2", paras: ["6-26", "6-27"] },
  { tm: "TM 9-2320-387-24-1", paras: ["6-23", "6-24"] },
];
const NAMED_FIGURE = "PLT-MT-F144";
const NAMED_ITEMS = ["CL9-F144-11", "CL9-F144-14"];

function assertNamedBindings(manualsByTm, paragraphsByTm) {
  if (!figureByPlate.has(NAMED_FIGURE)) throw new Error(`named figure ${NAMED_FIGURE} not in the decomposition`);
  for (const uid of NAMED_ITEMS) {
    const row = (seed.rows || []).find((r) => r.uid === uid);
    if (!row) throw new Error(`named item ${uid} not in the seed`);
    if (String(row.figure) !== "144") throw new Error(`named item ${uid} does not stand on figure 144`);
    if (!/ball joint/i.test(String(row.label || ""))) throw new Error(`named item ${uid} is not a ball joint line`);
  }
  for (const binding of NAMED_BINDINGS) {
    if (!manualsByTm.has(binding.tm)) throw new Error(`named book ${binding.tm} not in the catalogue`);
    const paragraphs = paragraphsByTm.get(binding.tm) || [];
    for (const para of binding.paras) {
      const paragraph = paragraphs.find((h) => h.para === para);
      if (!paragraph) throw new Error(`named task ${binding.tm} para ${para} not in the book`);
      if (!/BALL JOINT/.test(paragraph.title)) {
        throw new Error(`named task ${binding.tm} para ${para} is titled ${paragraph.title}, not a ball joint task`);
      }
      if (!/This task covers/.test(paragraph.text)) {
        throw new Error(`named task ${binding.tm} para ${para} does not carry the task form`);
      }
    }
  }
}

const manuals = manifest.source_manuals || [];
const manualsByTm = new Map(manuals.map((m) => [m.tm, m]));
const maintenance = manuals.filter((m) => m.kind === "maintenance");

const paragraphsByTm = new Map();
for (const manual of maintenance) {
  const text = readFileSync(join(PACK_DIR, manual.file.path), "utf8");
  paragraphsByTm.set(manual.tm, paragraphsOf(text));
}
assertNamedBindings(manualsByTm, paragraphsByTm);

let totalTasks = 0;
let totalBound = 0;
let totalUnbound = 0;
let totalNonTasks = 0;
let totalItems = 0;

for (const manual of maintenance) {
  const bookKey = manual.file.path.split("/").pop().replace(/\.txt$/, "");
  const { fleetFigures, bound } = fleetIndex(FLEET_BOOKS[bookKey] || []);
  const discriminates = (token) => {
    const keys = tokenKeys(token);
    let df = 0;
    for (const figure of fleetFigures) {
      if (keys.some((k) => figure.keySet.has(k))) df += 1;
    }
    return df <= bound;
  };
  const named = NAMED_BINDINGS.find((b) => b.tm === manual.tm);
  const tasks = [];
  const bookFigures = [];
  const bookItems = [];
  let boundCount = 0;
  let unboundCount = 0;
  let nonTasks = 0;
  for (const paragraph of paragraphsByTm.get(manual.tm)) {
    if (!/This task covers/.test(paragraph.text) || /task summary/i.test(paragraph.title)) {
      nonTasks += 1;
      continue;
    }
    totalTasks += 1;
    const subject = tokensOf(paragraph.title).filter((t) => !FORM_WORDS.has(t));
    const baseSubject = subject.filter((t) => !POSITION_WORDS.has(t));
    const boundFigures = [];
    const boundItems = [];
    if (subject.length > 0 && subject.some(discriminates)) {
      for (const figure of fleetFigures) {
        const figureHit =
          subjectMatches(subject, figure.titleTokens) ||
          [...figure.calloutsByItem.values()].some((sets) => sets.some((s) => subjectMatches(subject, s)));
        if (!figureHit) continue;
        boundFigures.push(figure.plateId);
        if (figure.book.startsWith("tm-9-2320-280-24p")) {
          for (const [itemNo, sets] of figure.calloutsByItem) {
            if (!sets.some((s) => subjectMatches(baseSubject, s))) continue;
            const row = seedItems.get(`${figure.figure}:${itemNo}`);
            if (row && typeof row.uid === "string") boundItems.push(row.uid);
          }
        }
      }
    }
    if (named && named.paras.includes(paragraph.para)) {
      if (!boundFigures.includes(NAMED_FIGURE)) boundFigures.push(NAMED_FIGURE);
      for (const uid of NAMED_ITEMS) if (!boundItems.includes(uid)) boundItems.push(uid);
    }
    if (boundFigures.length === 0) {
      unboundCount += 1;
      continue;
    }
    boundCount += 1;
    const task = { para: paragraph.para, title: paragraph.title, register_figures: boundFigures };
    if (boundItems.length > 0) task.register_items = [...new Set(boundItems)];
    tasks.push(task);
    for (const p of boundFigures) if (!bookFigures.includes(p)) bookFigures.push(p);
    for (const uid of task.register_items || []) if (!bookItems.includes(uid)) bookItems.push(uid);
  }
  totalBound += boundCount;
  totalUnbound += unboundCount;
  totalNonTasks += nonTasks;
  totalItems += bookItems.length;
  /* The catalogue's standing form: a collection stands only where
   * it carries entries; a book nothing binds keeps the empty
   * anchors record it stands with. */
  manual.anchors = { ...(manual.anchors || {}) };
  if (bookFigures.length > 0) manual.anchors.register_figures = bookFigures;
  else delete manual.anchors.register_figures;
  if (bookItems.length > 0) manual.anchors.register_items = bookItems;
  else delete manual.anchors.register_items;
  if (tasks.length > 0) manual.anchors.tasks = tasks;
  else delete manual.anchors.tasks;
  console.log(
    `${manual.tm}: tasks ${boundCount + unboundCount}, bound ${boundCount}, unbound ${unboundCount}, non-task paragraphs ${nonTasks} not anchored, figures ${bookFigures.length}, items ${bookItems.length}`,
  );
}

writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `maintenance anchoring: ${totalTasks} tasks in the task form, ${totalBound} bound, ${totalUnbound} unbound, ${totalNonTasks} non-task paragraphs not anchored, ${totalItems} register items bound across the five books`,
);
