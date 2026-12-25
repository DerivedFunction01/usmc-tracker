/* Unit suite: the documents corpus (src/core/domain/documents) and
 * the source_manuals catalogue projection (src/core/packio
 * parseSourceManuals). Fixtures are invented manuals in the carried
 * books' forms: numbered paragraph headings, a continuation head
 * repeating its paragraph, a Figure heading in the parts-book form,
 * and a contents line against dotted leaders that is not a heading.
 * No standing pack, manual, or register record appears. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { documents, packio } = await loadCore();
const { segmentDocumentText, buildDocumentsCorpus, searchDocuments, proceduresForItem, proceduresForFigure } =
  documents;
const { parseSourceManuals } = packio;

const MAINTENANCE_TEXT = [
  "TECHNICAL MANUAL",
  "UNIT MAINTENANCE",
  "4-2 . . . . . . . . . . . . . . . . . . 12",
  "4-1. GENERAL",
  "This volume covers the widget carrier.",
  "4-2. SPROCKET REPLACEMENT",
  "This task covers:",
  "a. Removal",
  "b. Installation",
  "Remove the sprocket (3) from the widget housing.",
  "4-2. SPROCKET REPLACEMENT (Cont'd)",
  "Install the sprocket (3) with four capscrews.",
  "4-3. HOUSING INSPECTION",
  "This task covers:",
  "a. Inspection",
  "Inspect the widget housing for cracks.",
].join("\n");

const PARTS_TEXT = [
  "REPAIR PARTS AND SPECIAL TOOLS LIST",
  "Figure 7. Sprocket and Housing Group.",
  "Item 1: sprocket, widget.",
  "Item 2: housing, widget.",
].join("\n");

test("documents: segmentation opens a section per paragraph and per figure", () => {
  const sections = segmentDocumentText(MAINTENANCE_TEXT, "Unit Maintenance");
  const paras = sections.map((s) => s.para);
  assert.deepEqual(paras, [null, "4-1", "4-2", "4-3"]);
  const parts = segmentDocumentText(PARTS_TEXT, "Repair Parts");
  assert.deepEqual(parts.map((s) => s.para), [null, "Figure 7"]);
  assert.equal(parts[1].title, "Sprocket and Housing Group");
});

test("documents: a continuation head continues its paragraph's section whole", () => {
  const sections = segmentDocumentText(MAINTENANCE_TEXT, "Unit Maintenance");
  const task = sections.find((s) => s.para === "4-2");
  assert.ok(task.text.includes("Remove the sprocket (3) from the widget housing."));
  assert.ok(task.text.includes("Install the sprocket (3) with four capscrews."));
  assert.equal(task.title, "SPROCKET REPLACEMENT");
});

test("documents: a contents line against dotted leaders is not a heading", () => {
  const sections = segmentDocumentText(MAINTENANCE_TEXT, "Unit Maintenance");
  const front = sections[0];
  assert.equal(front.para, null);
  assert.ok(front.text.includes("4-2 . . ."));
  assert.equal(sections.filter((s) => s.para === "4-2").length, 1);
});

function fixtureCorpus() {
  const manuals = parseSourceManuals([
    {
      tm: "TM 9-0000-00-20",
      title: "Unit Maintenance, Widget Carrier",
      kind: "maintenance",
      file: { path: "documents/tm-9-0000-00-20.txt", bytes: 100, sha256: "a".repeat(64) },
      anchors: {
        tasks: [
          {
            para: "4-2",
            title: "SPROCKET REPLACEMENT",
            register_figures: ["PLT-T-F7"],
            register_items: ["IT-T-0007"],
          },
        ],
      },
    },
    {
      tm: "TM 9-0000-00-24P",
      title: "Repair Parts List, Widget Carrier",
      kind: "rpstl",
      file: { path: "documents/tm-9-0000-00-24p.txt", bytes: 90, sha256: "b".repeat(64) },
    },
  ]);
  return buildDocumentsCorpus(manuals, {
    "documents/tm-9-0000-00-20.txt": MAINTENANCE_TEXT,
    "documents/tm-9-0000-00-24p.txt": PARTS_TEXT,
  });
}

test("documents: search ranks the task named for the assembly above a mention", () => {
  const hits = searchDocuments(fixtureCorpus(), "sprocket");
  assert.ok(hits.length >= 2);
  assert.equal(hits[0].para, "4-2");
  assert.equal(hits[0].tm, "TM 9-0000-00-20");
  assert.ok(hits[0].text.includes("This task covers:"));
});

test("documents: search requires every query token to stand", () => {
  const hits = searchDocuments(fixtureCorpus(), "sprocket housing");
  assert.ok(hits.every((h) => h.title !== "GENERAL"));
  assert.equal(searchDocuments(fixtureCorpus(), "sprocket carburetor").length, 0);
});

test("documents: anchored procedures resolve by item and by figure, text whole", () => {
  const corpus = fixtureCorpus();
  const byItem = proceduresForItem(corpus, "IT-T-0007");
  assert.equal(byItem.length, 1);
  assert.equal(byItem[0].para, "4-2");
  assert.ok(byItem[0].text.includes("Install the sprocket (3) with four capscrews."));
  const byFigure = proceduresForFigure(corpus, "PLT-T-F7");
  assert.equal(byFigure.length, 1);
  assert.equal(proceduresForItem(corpus, "IT-T-9999").length, 0);
});

test("documents: parseSourceManuals projects the catalogue and drops entries without a file", () => {
  const manuals = parseSourceManuals([
    {
      tm: "TM 9-0000-00-20",
      title: "Unit Maintenance, Widget Carrier",
      kind: "maintenance",
      edition: "2001",
      file: { path: "documents/x.txt", bytes: 5, sha256: "c".repeat(64) },
      anchors: {},
    },
    { tm: "TM 9-0000-00-99", title: "No File", kind: "maintenance" },
    "not a record",
  ]);
  assert.equal(manuals.length, 1);
  assert.equal(manuals[0].tm, "TM 9-0000-00-20");
  assert.deepEqual(manuals[0].anchors, {});
  assert.equal(parseSourceManuals("nope").length, 0);
});
