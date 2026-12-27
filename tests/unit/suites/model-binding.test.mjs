/* Unit suite: the item-to-model binding (RP-397).
 * Covers src/core/domain/spatial/modelBinding.ts: the served-join
 * resolution the Register inspector's Model standing arms on, in
 * place of id identity between the register and the mesh
 * catalogue. Fixtures are fictional and fixed, in the shapes the
 * served payloads carry. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCore } from "../harness.mjs";

const { modelBinding } = await loadCore();
const { vehicleStateModelJoin, resolveItemModelBinding } = modelBinding;

const CATALOGUE = ["MDL-ALPHA", "MDL-BETA-9", "ARCH-CARGO", "ARCH-ARMORED", "ARCH-COMMAND"];

const JOIN = vehicleStateModelJoin({
  register_join: [
    { register_id: "ITM-END-1", archetypes: ["ARCH-CARGO", "ARCH-ARMORED", "ARCH-COMMAND"] },
    { register_id: "ITM-END-2", archetypes: ["ARCH-UNMODELED"] },
  ],
  vehicles: [
    { uid: "VEH-001", archetype_uid: "ARCH-CARGO" },
    { uid: "VEH-002", archetype_uid: "ARCH-UNMODELED" },
  ],
});

test("binding: an end item binds through its archetype join, first standing archetype", () => {
  const binding = resolveItemModelBinding(
    { id: "ITM-END-1", systemOrKit: "Carrier series (end item)", name: "TRUCK, CARGO" },
    JOIN,
    CATALOGUE,
  );
  assert.deepEqual(binding, { modelId: "ARCH-CARGO", via: "archetype_join" });
});

test("binding: an end item whose joined archetypes stand outside the catalogue binds nothing", () => {
  const binding = resolveItemModelBinding(
    { id: "ITM-END-2", systemOrKit: "Hauler series (end item)", name: "TRUCK, HEAVY" },
    JOIN,
    CATALOGUE,
  );
  assert.equal(binding, null);
});

test("binding: a vehicle row binds to its own served archetype", () => {
  const binding = resolveItemModelBinding(
    { id: "VEH-001", systemOrKit: "", name: "Cargo carrier 01" },
    JOIN,
    CATALOGUE,
  );
  assert.deepEqual(binding, { modelId: "ARCH-CARGO", via: "vehicle_archetype" });
});

test("binding: a modeled asset binds through the catalogue token in its served system", () => {
  const binding = resolveItemModelBinding(
    { id: "ITM-PART-7", systemOrKit: "MDL-ALPHA Arresting Gear", name: "MDL-ALPHA Rotary Brake" },
    JOIN,
    CATALOGUE,
  );
  assert.deepEqual(binding, { modelId: "MDL-ALPHA", via: "catalogue" });
});

test("binding: id identity alone binds nothing", () => {
  const binding = resolveItemModelBinding(
    { id: "MDL-BETA-9", systemOrKit: "Support and Calibration", name: "Torque Wrench" },
    JOIN,
    CATALOGUE,
  );
  assert.equal(binding, null);
});

test("binding: a partial token binds nothing", () => {
  const binding = resolveItemModelBinding(
    { id: "ITM-PART-9", systemOrKit: "MDL-ALPHABET System", name: "Alphabet part" },
    JOIN,
    CATALOGUE,
  );
  assert.equal(binding, null);
});

test("binding: a prefixed instrument model binds by its unique short name (MA-11)", () => {
  const catalogue = [...CATALOGUE, "INS-01-PROBE-X9"];
  const binding = resolveItemModelBinding(
    { id: "ITM-INST-1", systemOrKit: "PROBE-X9 survey kit", name: "Survey probe case" },
    JOIN,
    catalogue,
  );
  assert.deepEqual(binding, { modelId: "INS-01-PROBE-X9", via: "catalogue" });
});

test("binding: an ambiguous short name binds nothing (MA-11)", () => {
  const catalogue = [...CATALOGUE, "INS-01-PROBE-X9", "INS-02-PROBE-X9"];
  const binding = resolveItemModelBinding(
    { id: "ITM-INST-2", systemOrKit: "PROBE-X9 survey kit", name: "Survey probe case" },
    JOIN,
    catalogue,
  );
  assert.equal(binding, null);
});

test("binding: an unjoined, unmodeled item stands unbound", () => {
  const binding = resolveItemModelBinding(
    { id: "ITM-PLAIN-1", systemOrKit: "Field Matting", name: "Landing Mat Panel" },
    JOIN,
    CATALOGUE,
  );
  assert.equal(binding, null);
});

test("binding: a payload carrying no join reads as the empty join", () => {
  const join = vehicleStateModelJoin(null);
  assert.equal(join.archetypesByRegisterId.size, 0);
  assert.equal(join.archetypeByVehicleUid.size, 0);
  const binding = resolveItemModelBinding(
    { id: "ITM-END-1", systemOrKit: "Carrier series (end item)", name: "TRUCK, CARGO" },
    join,
    CATALOGUE,
  );
  assert.equal(binding, null);
});
