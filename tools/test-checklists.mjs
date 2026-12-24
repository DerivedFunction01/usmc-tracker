/* OH-08 checklist module suite: the served SE checklist templates
 * (validation, content-hash binding, appendix coverage), the
 * template/execution rules of contract C10 driven whole on a fixture
 * template (issue, hold release, dual sign-off, failed check raising
 * its finding, close), a served-template act, and the execution
 * storage round trip through the compile-time adapter boundary. */
import { build } from "esbuild";
import { createHash, webcrypto } from "node:crypto";
if (!globalThis.crypto?.subtle) { Object.defineProperty(globalThis, "crypto", { value: webcrypto, configurable: true }); }
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "tracker-checklist-test-"));

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " - " + detail : ""}`);
  if (!ok) failures += 1;
};
const throws = (fn) => {
  try {
    fn();
    return false;
  } catch {
    return true;
  }
};

const entry = join(outDir, "entry.ts");
writeFileSync(
  entry,
  `export * from ${JSON.stringify(join(ROOT, "src/core/domain/plan/checklistSchema.ts"))};
export { CHECKLIST_TEMPLATES } from ${JSON.stringify(join(ROOT, "src/core/domain/plan/checklistTemplates.ts"))};
export * as checklistStore from ${JSON.stringify(join(ROOT, "src/core/waveA/checklistStateAdapter.ts"))};
import { createAdapters as __createAdapters } from ${JSON.stringify(join(ROOT, "src/adapters/index.ts"))};
import { registerWaveABundleFactory as __registerWaveABundleFactory } from ${JSON.stringify(join(ROOT, "src/core/ports/waveA/waveABundle.ts"))};
__registerWaveABundleFactory((packSha256) => __createAdapters(packSha256));
`,
);
const bundled = join(outDir, "bundle.mjs");
await build({
  entryPoints: [entry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: bundled,
  define: { __BUILD_TARGET__: JSON.stringify("offline-file") },
});
const m = await import(bundled);

// 1. The served templates stand valid, hash-bound, appendix counted.
const expectedCoverage = { "TPL-DCP-F83": [17, 20], "TPL-VIPIR-L204": [2, 33], "TPL-NAN-4": [3, 15] };
check("three served templates stand", m.CHECKLIST_TEMPLATES.length === 3);
for (const t of m.CHECKLIST_TEMPLATES) {
  const v = m.validateChecklistTemplate(t);
  check(`${t.template_id} validates`, v.ok, v.errors.join("; "));
  const digest = createHash("sha256").update(m.canonicalChecklistContent(t), "utf8").digest("hex");
  check(`${t.template_id} content hash binds`, digest === t.content_hash);
  const cov = m.checklistAppendixCoverage(t);
  const [bound, rows] = expectedCoverage[t.template_id];
  check(
    `${t.template_id} appendix coverage`,
    cov.bound === bound && cov.rows === rows,
    `${cov.bound} of ${cov.rows} bound`,
  );
}

// 2. A fixture template in the module's form.
const fixtureBody = {
  template_id: "TPL-FIXTURE",
  title: "Fixture Preservation Checklist",
  asset_title: "FIXTURE ASSET",
  version: "2026-01-01",
  performer_role: "E4-6",
  sections: [
    { key: "work", title: "Work" },
    { key: "inventory", title: "Inventory Appendix" },
  ],
  steps: [
    { step_uid: "TPL-FIXTURE-S001", section_key: "work", kind: "check", role: "E4-6", text: "Gate step", warning_keys: [], refs: [] },
    { step_uid: "TPL-FIXTURE-S002", section_key: "work", kind: "measurement", role: "E4-6", text: "Record the reading", warning_keys: ["warn:fixture"], refs: [] },
    { step_uid: "TPL-FIXTURE-S003", section_key: "work", kind: "choice", role: "E4-6", text: "Pick the configuration", choices: ["A", "B"], warning_keys: [], refs: [] },
  ],
  hold_gates: [
    {
      gate_uid: "hp-fixture",
      section_key: "work",
      after_step_uid: "TPL-FIXTURE-S001",
      gate_type: "hold",
      title: "FIXTURE HOLD",
      criteria: ["Criterion stands"],
      qualifications: [{ key: "qual:cdi", title: "Collateral Duty Inspector (CDI)" }],
    },
  ],
  warnings: [{ key: "warn:fixture", kind: "caution", title: "CAUTION: FIXTURE", body: "Fixture caution body." }],
  appendix: [
    { row_uid: "TPL-FIXTURE-APP-01", name: "Fixture part", part_no: "FX-1", qty_req: 2, bound_ref: "part:fixture" },
    { row_uid: "TPL-FIXTURE-APP-02", name: "Unbound part", part_no: "FX-2", qty_req: 1, bound_ref: null },
  ],
};
const fixture = {
  ...fixtureBody,
  content_hash: createHash("sha256").update(m.canonicalChecklistContent({ ...fixtureBody, content_hash: "" }), "utf8").digest("hex"),
};
check("fixture template validates", m.validateChecklistTemplate(fixture).ok);
check(
  "fixture appendix coverage counts the unbound row",
  m.checklistAppendixCoverage(fixture).bound === 1 &&
    m.checklistAppendixCoverage(fixture).unbound_row_uids.join() === "TPL-FIXTURE-APP-02",
);

// 3. Issue binds the version at issue; a later template edit does not reach it.
let exec = m.issueChecklistExecution({
  executionUid: "CEX-FIXTURE-1",
  packSha256: "pack-fixture",
  template: fixture,
  targetRef: "Fixture asset 1",
  issuedBy: "AB",
  issuedAt: "2026-01-02T10:00:00.000Z",
});
const editedTemplate = {
  ...fixture,
  version: "2026-02-01",
  steps: fixture.steps.map((s) => ({ ...s, text: `${s.text} (edited)` })),
};
check(
  "execution runs the version it was issued under",
  exec.template_version === "2026-01-01" &&
    exec.content_hash === fixture.content_hash &&
    exec.steps[0].text === "Gate step" &&
    editedTemplate.version === "2026-02-01",
);

// 4. The hold gate binds: steps behind it cannot start until release.
check(
  "step behind the gate cannot start",
  throws(() => m.startChecklistStep(exec, "TPL-FIXTURE-S002")),
);
exec = m.startChecklistStep(exec, "TPL-FIXTURE-S001");
exec = m.completeChecklistStep(exec, { stepUid: "TPL-FIXTURE-S001", outcome: "complete", by: "AB", at: "2026-01-02T10:05:00.000Z" });
check(
  "release under a wrong qualification is refused",
  throws(() =>
    m.releaseChecklistHold(exec, { gateUid: "hp-fixture", by: "CD", qualificationKey: "qual:qar", at: "2026-01-02T10:06:00.000Z" }),
  ),
);
check(
  "release by the gated step's performer is refused",
  throws(() =>
    m.releaseChecklistHold(exec, { gateUid: "hp-fixture", by: "AB", qualificationKey: "qual:cdi", at: "2026-01-02T10:06:00.000Z" }),
  ),
);
exec = m.releaseChecklistHold(exec, { gateUid: "hp-fixture", by: "CD", qualificationKey: "qual:cdi", at: "2026-01-02T10:07:00.000Z" });
check("qualified release by another hand stands", exec.hold_releases.length === 1);

// 5. Typed steps close only in their form.
exec = m.startChecklistStep(exec, "TPL-FIXTURE-S002");
check(
  "measurement without its recorded value is refused",
  throws(() =>
    m.completeChecklistStep(exec, { stepUid: "TPL-FIXTURE-S002", outcome: "complete", by: "AB", at: "2026-01-02T10:08:00.000Z" }),
  ),
);
exec = m.completeChecklistStep(exec, {
  stepUid: "TPL-FIXTURE-S002",
  outcome: "complete",
  by: "AB",
  at: "2026-01-02T10:08:00.000Z",
  recordedValue: "42 psi",
});
check("measurement closes with its recorded value", exec.step_states["TPL-FIXTURE-S002"].recorded_value === "42 psi");
exec = m.startChecklistStep(exec, "TPL-FIXTURE-S003");
check(
  "choice without its selection is refused",
  throws(() =>
    m.completeChecklistStep(exec, { stepUid: "TPL-FIXTURE-S003", outcome: "complete", by: "AB", at: "2026-01-02T10:09:00.000Z" }),
  ),
);

// 6. A failed check creates its finding; the step re-performs to complete.
check(
  "failure without a finding text is refused",
  throws(() =>
    m.completeChecklistStep(exec, { stepUid: "TPL-FIXTURE-S003", outcome: "failed", by: "AB", at: "2026-01-02T10:09:00.000Z" }),
  ),
);
exec = m.completeChecklistStep(exec, {
  stepUid: "TPL-FIXTURE-S003",
  outcome: "failed",
  by: "AB",
  at: "2026-01-02T10:09:00.000Z",
  findingText: "Configuration B hardware missing.",
  findingUid: "FND-FIXTURE-1",
});
check(
  "failed check raises its linked finding",
  exec.findings.length === 1 && exec.findings[0].step_uid === "TPL-FIXTURE-S003" && exec.step_states["TPL-FIXTURE-S003"].status === "failed",
);
exec = m.startChecklistStep(exec, "TPL-FIXTURE-S003");
exec = m.completeChecklistStep(exec, {
  stepUid: "TPL-FIXTURE-S003",
  outcome: "complete",
  by: "AB",
  at: "2026-01-02T10:10:00.000Z",
  selectedChoices: ["A"],
});
check("failed step re-performs to complete, finding stands", exec.step_states["TPL-FIXTURE-S003"].status === "complete" && exec.findings.length === 1);

// 7. Dual sign-off: the inspecting sign-off is a second hand; close binds all of it.
check(
  "performer's own inspecting sign-off is refused",
  throws(() => m.inspectChecklistStep(exec, { stepUid: "TPL-FIXTURE-S001", by: "AB", at: "2026-01-02T10:11:00.000Z" })),
);
check(
  "close before inspection completes is refused",
  throws(() => m.closeChecklistExecution(exec, { by: "CD", at: "2026-01-02T10:12:00.000Z" })),
);
for (const uid of ["TPL-FIXTURE-S001", "TPL-FIXTURE-S002", "TPL-FIXTURE-S003"]) {
  exec = m.inspectChecklistStep(exec, { stepUid: uid, by: "CD", at: "2026-01-02T10:11:00.000Z" });
}
exec = m.closeChecklistExecution(exec, { by: "CD", at: "2026-01-02T10:12:00.000Z" });
check(
  "execution closes under the Inspected By act",
  exec.state === "closed" && exec.inspected_by_block?.by === "CD",
);
check(
  "acts on a closed execution are refused",
  throws(() => m.startChecklistStep(exec, "TPL-FIXTURE-S001")),
);

// 8. A served template drives: NAN-4's measurement step takes its value.
const nan4 = m.CHECKLIST_TEMPLATES.find((t) => t.template_id === "TPL-NAN-4");
let served = m.issueChecklistExecution({
  executionUid: "CEX-SERVED-1",
  packSha256: "pack-fixture",
  template: nan4,
  targetRef: "NAN-4 cart 1",
  issuedBy: "AB",
  issuedAt: "2026-01-02T11:00:00.000Z",
});
const measureStep = served.steps.find((s) => s.kind === "measurement");
served = m.startChecklistStep(served, measureStep.step_uid);
served = m.completeChecklistStep(served, {
  stepUid: measureStep.step_uid,
  outcome: "complete",
  by: "AB",
  at: "2026-01-02T11:05:00.000Z",
  recordedValue: "Cylinder 1: 1800 psi",
});
check(
  "served NAN-4 measurement step records its value",
  served.step_states[measureStep.step_uid].status === "complete",
);

// 9. Storage round trip through the compile-time adapter boundary.
await m.checklistStore.putChecklistExecution(served);
const loaded = await m.checklistStore.listChecklistExecutions("pack-fixture");
check(
  "execution storage round trip closes",
  loaded.length === 1 && loaded[0].execution_uid === "CEX-SERVED-1" && loaded[0].step_states[measureStep.step_uid].status === "complete",
);

console.log(failures === 0 ? "ALL CHECKLIST CHECKS PASS" : `${failures} CHECKLIST CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
