/**
 * The audit's record projection, generated from the registers
 * of record (EAF: the register of record the loop's harnesses
 * use; Motor Transport: the in-tree pack register) — every
 * item row's provenance fields as served (id, name, basis
 * class, source, verification status, settled-by, system or
 * kit), no row cut or coerced. Regeneration is a register
 * re-grounding act; the trace harness asserts every standing
 * computed from this projection against the registers whole.
 */
import type { AuditRecord } from "./audit";

export const AUDIT_RECORDS: Record<"eaf" | "motor_t", readonly AuditRecord[]> = {
  eaf: [
 {
  "id": "ITM-00001",
  "name": "BOLT, ROLLER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 1",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00002",
  "name": "ROLLER ASSY, ENERGY ABS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 2",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00003",
  "name": "ROLLER, ALUM, ENERGY ABSORBER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 3",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00004",
  "name": "ROLLER ASSY, ALUM, STABZR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 4",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00005",
  "name": "CLIP, TOP ROLLER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 5",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00006",
  "name": "RING, STABILIZER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 6",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00007",
  "name": "LANYARD ASSY, LOCKOUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 7",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00008",
  "name": "LANYARD ASSY, STORAGE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 8",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00009",
  "name": "ROLLER ASSY, ENERGY ABSBR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 9",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00010",
  "name": "PENDANT REEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 10",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00011",
  "name": "BOX, STORAGE, FRONT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 11",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00012",
  "name": "CLAMP, TOP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 12",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00013",
  "name": "HOLDER, REEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 13",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00014",
  "name": "SHAFT, REEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 14",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00015",
  "name": "SUPPORT, CONTROL PANEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 15",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00016",
  "name": "PAD, JERRY CAN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 16",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00017",
  "name": "STORAGE, PIN ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 17",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00018",
  "name": "PIN, PLATFORM",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 18",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00019",
  "name": "SHIM",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 19",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00020",
  "name": "BRACKET, EXHAUST PIPE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 20",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00021",
  "name": "STANCHION, BRK MANIFOLD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 21",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00022",
  "name": "STANCHION, SPOTLIGHT, RH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00023",
  "name": "STANCHION, DUAL-PURP.",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 23",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00024",
  "name": "POUCH, SPOTLIGHT ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 24",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00025",
  "name": "POUCH, HYDRAULIC DRILL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 25",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00026",
  "name": "POUCH, SWIVEL LIFT RINGS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 26",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00027",
  "name": "POUCH, KIT, BRAKE BLEED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 27",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00028",
  "name": "POUCH, CHAIN HOLDER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 28",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00029",
  "name": "POUCH, PENDANT SUPPORT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 29",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00030",
  "name": "GUARD, RETRACT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 30",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00031",
  "name": "CHANNEL, GUARD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 31",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00032",
  "name": "TACHOMETER/HOURMETER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 32",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00033",
  "name": "CABLE, PUSH-PULL, THROTTLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 33",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00034",
  "name": "CIRCUIT BREAKER, 2P, 10A",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 34",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00035",
  "name": "CIRCUIT BREAKER, 2P, 40A",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 35",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00036",
  "name": "LIGHT, INDICATOR, RED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 36",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00037",
  "name": "LIGHT, INDICATOR, GREEN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 37",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00038",
  "name": "LIGHT, INDICATOR, YELLOW",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 38",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00039",
  "name": "JUNCTION BOX, SLAVE RCPT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 39",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00040",
  "name": "ENCLOSURE, JB, REAR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 40",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00041",
  "name": "PANEL, JB, REAR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 41",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00042",
  "name": "CABLE ASSY., REAR JB, RH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 42",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00043",
  "name": "CABLE ASSY., REAR JB, LH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 43",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00044",
  "name": "PULLEY, SPEED REDUCER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 44",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00045",
  "name": "SPROCKET, TAPER BORE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 45",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00046",
  "name": "COVER, PUMP DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 46",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00047",
  "name": "BUSHING, LOCKING, HYD PUMP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 47",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00048",
  "name": "BRACKET, AIR CLEANER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 48",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00049",
  "name": "RHEOSTAT, 100 W",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 49",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00050",
  "name": "BLOCK, RELAY MTG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 50",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00051",
  "name": "BRACKET, RHEOSTAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 51",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00052",
  "name": "FUSE HOLDER, DBL POLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 52",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00053",
  "name": "CABLE ASSEMBLY, STARTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 53",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00054",
  "name": "CABLE ASSEMBLY, J3",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 54",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00055",
  "name": "CABLE ASSEMBLY, J4",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 55",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00056",
  "name": "CABLE ASSY, MOTOR OIL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 56, 57",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00057",
  "name": "CABLE ASSEMBLY, FR MOB",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 58",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00058",
  "name": "CABLE ASSY, REAR MOB SOL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 59",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00059",
  "name": "CABLE ASSY BRK RELS SOL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 60",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00060",
  "name": "CABLE ASSY PRETENSION SOL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 61",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00061",
  "name": "CABLE ASSY, CLNT TEMP SNDR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 62",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00062",
  "name": "CABLE ASSY, GLOW PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 63",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00063",
  "name": "CABLE ASSY, FAN, REAR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 64",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00064",
  "name": "CABLE ASSY, HYDR PRESS SW",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 65",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00065",
  "name": "PUMP, WATER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 66",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00066",
  "name": "SPRING, VALVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 67",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00067",
  "name": "VALVE, CONTROL, AUTOMATIC",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 68",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00068",
  "name": "GAUGE, FILTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 69",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00069",
  "name": "ACCUMULATOR, MODIFIED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 70",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00070",
  "name": "ACCUMULATOR, MODIFIED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 71",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00071",
  "name": "GAUGE, 1000 PSI PRESSURE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 72",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00072",
  "name": "BRACKET, MANIFOLD LH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 73",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00073",
  "name": "BRACKET, MANIFOLD RH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 74",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00074",
  "name": "BASE, BRACKET, VALVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 75",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00075",
  "name": "SIGHT GLASS, THRD, MALE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 76",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00076",
  "name": "EXPANSION TANK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 77",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00077",
  "name": "PUMP, HYDRAULIC",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 78",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00078",
  "name": "VALVE, BRAKE RELEASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 79",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00079",
  "name": "VALVE, CHECK, MOTOR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 80",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00080",
  "name": "STRAPS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 81",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00081",
  "name": "STRAP W/STOP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 82",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00082",
  "name": "VALVE, PRESSURE REDUCING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 83",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00083",
  "name": "RETAINER, FLANGE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 84",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00084",
  "name": "RETAINER, SPACER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 85",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00085",
  "name": "RETAINER, FLANGE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 86",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00086",
  "name": "PLATE, RETAINER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 87",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00087",
  "name": "COVER, SHAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 88",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00088",
  "name": "DISC, SHEAVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 89",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00089",
  "name": "SPACER, SHEAVE BRG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 90",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00090",
  "name": "BASE MOUNT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 91",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00091",
  "name": "ARM, PRESSURE ROLLER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 92",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00092",
  "name": "BEARING, BALL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 93",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00093",
  "name": "BRACKET, RISER HOSE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 94",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00094",
  "name": "BRACKET, EYE, CYLINDER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 95",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00095",
  "name": "SHIM, BASE MOUNT, SM",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 96",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00096",
  "name": "SHIM, BASE MOUNT, LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 97",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00097",
  "name": "SHIM, ROLLER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 98; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1016"
 },
 {
  "id": "ITM-00098",
  "name": "CABLE, 8 COND, 12 AWG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 1",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00099",
  "name": "NUT, SELF-LKG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 2",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00100",
  "name": "NUT, PLAIN, CLINCH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 3",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00101",
  "name": "NUT, PLAIN, CLINCH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 4",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00102",
  "name": "NUT, PLAIN, CLINCH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 5",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00103",
  "name": "TERMINAL, LUG, INSULATED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 6",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00104",
  "name": "TERMINAL, LUG, INSULATED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 7",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00105",
  "name": "TERMINAL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 8",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00106",
  "name": "TERMINAL LUG INSULATED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 9",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00107",
  "name": "TERMINAL LUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 10",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00108",
  "name": "LUG, TERMINAL, INSULATED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 11",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00109",
  "name": "TERMINAL, LUG, INSULATED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 12",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00110",
  "name": "BACKSHELL, STR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 13",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00111",
  "name": "BACKSHELL, 90 DEG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 14",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00112",
  "name": "BACKSHELL, 90 DEG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 15",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00113",
  "name": "GREASE FITTING (SAGINAW)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 16",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00114",
  "name": "FITTING, LUBRICATION",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 17",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00115",
  "name": "RING, RETAINING, EXTERNAL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 18",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00116",
  "name": "RING, RETAINING, EXTERNAL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 19",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00117",
  "name": "SCREW,CAP,SOCHD, SLF-LKG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 20; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00118",
  "name": "SCREW,CAP, SOCHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 21; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00119",
  "name": "SCREW,CAP,SOCHD, SLF-LKG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00120",
  "name": "SPRING PIN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 23; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00121",
  "name": "PIN, SPRING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 24",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00122",
  "name": "NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 25",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00123",
  "name": "NUT, HEX LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 26",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00124",
  "name": "NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 27",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00125",
  "name": "NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 28",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00126",
  "name": "NUT, SELF-LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 29, 30",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00127",
  "name": "NUT, SELF-LKG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 31",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00128",
  "name": "NUT, SELF-LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 32",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00129",
  "name": "NUT, SELF-LKG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 33",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00130",
  "name": "NUT, HEX, SELF-LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 34",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00131",
  "name": "PIN, QUICK RELEASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 35",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00132",
  "name": "KEY MACH,SQ 1.0 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 36",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00133",
  "name": "KEY, MACHINE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 37",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00134",
  "name": "PIN, STRAIGHT, HEADED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 38",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00135",
  "name": "RIVET, COUNTER SUNK HD,SS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 39, 40",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00136",
  "name": "RIVET, CSKΗ",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 41",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00137",
  "name": "LOCKING NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 42",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00138",
  "name": "NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 43",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00139",
  "name": "HEX NUT SELF LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 44",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00140",
  "name": "NUT LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 45, 46; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00141",
  "name": "NUT, SELF-LKG, PLATE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 47",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00142",
  "name": "NUT, SELF-LKG, PLATE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 48",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00143",
  "name": "NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 49; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00144",
  "name": "NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 50",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00145",
  "name": "CLAMP, CUSHIONED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 51",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00146",
  "name": "CLAMP, CUSHIONED 372 ID",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 52",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00147",
  "name": "CLAMP, LOOP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 53",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00148",
  "name": "CLAMP LOOP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 54",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00149",
  "name": "CLAMP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 55",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00150",
  "name": "CLAMP, LOOP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 56",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00151",
  "name": "TUBE CLAMP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 57; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00152",
  "name": "SLEEVE, COUPLING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 58",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00153",
  "name": "SWITCH GUARD (9D00024)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 59",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00154",
  "name": "SWITCH TOGGLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 60",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00155",
  "name": "COTTER PIN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 61",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00156",
  "name": "SCREW,CAP,SOCHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 62",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00157",
  "name": "SCREW,CAP,SOCHD,DRLD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 63",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00158",
  "name": "SCREW,CAP, SOCHD,DRLD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 64",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00159",
  "name": "SCREW,CAP,SOCHD,DRLD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 65",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00160",
  "name": "SCREW, MACH,FLTHD,XREC",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 66",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00161",
  "name": "CONNECTOR PLUG, PIN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 67",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00162",
  "name": "WASHER FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 68",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00163",
  "name": "WASHER FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 69",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00164",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 70",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00165",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 71",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00166",
  "name": "WASHER FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 72",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00167",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 73; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00168",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 74",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00169",
  "name": "BACK-UP RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 75",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00170",
  "name": "FUSE, 10 AMP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 76",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00171",
  "name": "SCREW MACH, PANHD, 4-40X.38",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 77",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00172",
  "name": "STRAP TIE DOWN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 78",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00173",
  "name": "STRAP, TIEDOWN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 79",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00174",
  "name": "CONNECTOR, PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 80",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00175",
  "name": "CONNECTOR, PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 81",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00176",
  "name": "CONNECTOR, PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 82",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00177",
  "name": "CONNECTOR, PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 83",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00178",
  "name": "CONNECTOR, PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 84",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00179",
  "name": "SCREW MACH, PANHD, XREC",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 85",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00180",
  "name": "LOCKWASHER INTERNAL TOOTH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 86",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00181",
  "name": "WASHER, LOCK, INT TOOTH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 87",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00182",
  "name": "WASHER LOCK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 88",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00183",
  "name": "LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 89",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00184",
  "name": "LOCK WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 90; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00185",
  "name": "REGULAR LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 91",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00186",
  "name": "WASHER, LOCK 312 ID CRES",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 92",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00187",
  "name": "WASHER LOCK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 93",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00188",
  "name": "LOCKWASHER 1/4",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 94",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00189",
  "name": "LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 95; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00190",
  "name": "LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 96",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00191",
  "name": "LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 97",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00192",
  "name": "LOCKWASHER 5/8",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 98",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00193",
  "name": "LOCKWASHER 3/4",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1017.xlsx line(s) 99",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1017"
 },
 {
  "id": "ITM-00194",
  "name": "WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 1, 2; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00195",
  "name": "GROMMET, .312 ID",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 3",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00196",
  "name": "NUT, HEX, .25-20X.19",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 4",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00197",
  "name": "NUT, HEX, 10-32",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 5",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00198",
  "name": "NUT, HEX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 6",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00199",
  "name": "TEE, TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 7",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00200",
  "name": "TEE, TUBE TO BOSS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 8",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00201",
  "name": "NUT, TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 9",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00202",
  "name": "NUT, TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 10",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00203",
  "name": "SLEEEVE, TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 11",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00204",
  "name": "SLEEVE, TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 12",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00205",
  "name": "REDUCER, TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 13",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00206",
  "name": "ADAPTER, O-RING TO TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 14",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00207",
  "name": "SCREW, MACH, HEXHD, SLTD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 15; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00208",
  "name": "SCREW,MACH, HEXHD, SLTD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 16",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00209",
  "name": "1.50 NPT X 1.75 LG NIPPLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 17",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00210",
  "name": "PIPE, NIPPLE, TBE, 2.00 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 18",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00211",
  "name": "PIPE, NIPPLE, TBE, 6.00 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 19",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00212",
  "name": "PIPE, NIPPLE, TBE, 1.62 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 20",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00213",
  "name": "PIPE, NIPPLE,TBE, 1.75 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 21",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00214",
  "name": "PIPE, NIPPLE, 5.00 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00215",
  "name": "SCREW, MACH, PANHD, 10-24X1.13",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 23",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00216",
  "name": "SCREW, MACH, PANHD, 4-40X.50",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 24; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00217",
  "name": "SCREW,MACH, PANHD, 6-32X.25",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 25",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00218",
  "name": "SCREW,MACH, PANHD, 6-32X.50",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 26",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00219",
  "name": "SCREW,MACH, PANHD, 8-32X.44",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 27",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00220",
  "name": "SCREW, MACH, PANHD, 8-32X.88",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 28",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00221",
  "name": "SCREW, MACH, PANHD, 10-24Χ.50",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 29",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00222",
  "name": "SCREW, MACH, PANHD, 10-24X.63",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 30",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00223",
  "name": "SCREW,MACH, PANHD, 10-24Χ.75",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 31",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00224",
  "name": "SCREW,MACH, PANHD, 10-24Χ.88",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 32",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00225",
  "name": "SCREW,MACH, PANHD, 10-24X1.00",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 33",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00226",
  "name": "SCREW,MACH, PANHD, 25-20X.38",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 34",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00227",
  "name": "SCREW,MACH, PANHD, 25-20X.63",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 35",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00228",
  "name": "SCREW,MACH, PANHD, 25-20X.75",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 36",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00229",
  "name": "SCREW, MACH, PANHD, 25-20X1.00",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 37",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00230",
  "name": "SCREW,MACH, PANHD, 10-32X.38",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 38",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00231",
  "name": "SCREW,MACH, PANHD, 10-32X.88",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 39",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00232",
  "name": "SCREW,MACH, PANHD, 25-28X.63",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 40",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00233",
  "name": "SCREW, FLAT HEAD, 82\" 1 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 41",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00234",
  "name": "SCREW,SET,SOC, .25-20X.50",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 42",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00235",
  "name": "HEX NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 43; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00236",
  "name": "HEX NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 44",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00237",
  "name": "HEX NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 45",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00238",
  "name": "HEX NUT .375-16UNC-2B",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 46",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00239",
  "name": "SOCKET",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 47",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00240",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 48",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00241",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 49",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00242",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 50; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00243",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 51",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00244",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 52",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00245",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 53",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00246",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 54; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00247",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 55",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00248",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 56",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00249",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 57",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00250",
  "name": "SCREW, CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 58",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00251",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 59",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00252",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 60",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00253",
  "name": "SCREW,CAP,HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 61",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00254",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 62",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00255",
  "name": "SCREW,CAP,HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 63; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00256",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 64",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00257",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 65; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00258",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 66",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00259",
  "name": "SCREW,CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 67",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00260",
  "name": "SCREW, CAP, HEXHD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 68",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00261",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 69; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00262",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 70",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00263",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 71",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00264",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 72, 73",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00265",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 74; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00266",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 75",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00267",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 76; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00268",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 77; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00269",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 78",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00270",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 79",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00271",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 80",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00272",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1018.xlsx line(s) 81",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1018"
 },
 {
  "id": "ITM-00273",
  "name": "NIPPLE, 26 LONG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 1",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00274",
  "name": "SHIM, BRACKET",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 2",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00275",
  "name": "FLOW RESTRICTOR ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 3",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00276",
  "name": "SPACER, ROLLER MOUNT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 4",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00277",
  "name": "NAMEPLATE, ENGY ABSORBER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 5",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00278",
  "name": "LABEL, EXTERNAL STORAGE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 6",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00279",
  "name": "LABEL, £4 BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 7",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00280",
  "name": "LABEL, £6 BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 8",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00281",
  "name": "LABEL, £8 BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 9",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00282",
  "name": "LABEL, £9 BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 10",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00283",
  "name": "LABEL, £10 BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 11",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00284",
  "name": "LABEL, £10 BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 12",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00285",
  "name": "LABEL, TAPE REEVING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 13",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00286",
  "name": "LABEL, MOBILITY SLING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 14",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00287",
  "name": "LABEL, LIFT POINTS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 15",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00288",
  "name": "LABEL, REAR STORAGE BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 16",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00289",
  "name": "LAY/O TOOL ASSY 100FT &150FT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 17",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00290",
  "name": "PLATE, LINK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 18",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00291",
  "name": "WRENCH, PACKING GLAND",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 19",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00292",
  "name": "TURNBUCKLE, .75 X 12",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 20",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00293",
  "name": "TURNBUCKLE, 1 X 6",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 21",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00294",
  "name": "TURNBUCKLE, 1 X 18",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00295",
  "name": "BIT, AUGER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 23",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00296",
  "name": "CUTTER, ASPHALT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 24",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00297",
  "name": "BIT, CONCRETE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 25",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00298",
  "name": "BIT, ROCK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 26",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00299",
  "name": "BOX, STORAGE, REAR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 27",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00300",
  "name": "MOIL POINT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 28",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00301",
  "name": "FRAME, STAND",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 29",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00302",
  "name": "LEG, STAND, LEVELING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 30",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00303",
  "name": "BAG, BUBBLE WRAP, OUTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 31",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00304",
  "name": "BAG, BUBBLE WRAP, INNER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 32",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00305",
  "name": "TEMPLATE, ANCHORING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 33",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00306",
  "name": "STAKE COLLAR, DOUBLE SIDED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 34",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00307",
  "name": "NUT, ADJUSTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 35",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00308",
  "name": "PIN, ADJUSTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 36",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00309",
  "name": "PLATE, BACKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 37",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00310",
  "name": "BEARING, CLUTCH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 38",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00311",
  "name": "BEARING, SWIVEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 39",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00312",
  "name": "KEY, BRAKE/CLUTCH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 40",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00313",
  "name": "SUPPORT RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 41",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00314",
  "name": "TEE, INVERTED SEAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 42",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00315",
  "name": "ADJUSTABLE RETAINER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 43",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00316",
  "name": "DECALS, ADH BACKED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 44, 45",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00317",
  "name": "DECALS, ADH BACKED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 46",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00318",
  "name": "DECALS, ADH BACKED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 47",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00319",
  "name": "TERMINAL BOARD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 48",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00320",
  "name": "SPINDLE WASHER (SAGINAW)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 49; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00321",
  "name": "SUPPORT ASSEMBLY, PENDANT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 50",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00322",
  "name": "HEX LOCK NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 51",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00323",
  "name": "PIPE NIPPLE, 2.50 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 52",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00324",
  "name": "NIPPLE, PIPE, 5.00 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 53",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00325",
  "name": "REFLECTOR, RED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 54",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00326",
  "name": "REFLECTOR, AMBER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 55",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00327",
  "name": "LAMP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 56",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00328",
  "name": "TERMINAL BOARD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 57",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00329",
  "name": "JUMPER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 58",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00330",
  "name": "JUMPER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 59",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00331",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 60",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00332",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 61",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00333",
  "name": "BOLT, MACH AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 62",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00334",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 63",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00335",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 64",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00336",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 65",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00337",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 66",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00338",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 67",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00339",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 68",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00340",
  "name": "BOLT, MACH,AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 69",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00341",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 70",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00342",
  "name": "BOLT, MACH, AIRCRAFT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 71",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00343",
  "name": "NUT HX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 72",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00344",
  "name": "WASHER, FLAT, .203 ID",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 73",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00345",
  "name": "WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 74",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00346",
  "name": "TERMINAL, LUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 75",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00347",
  "name": "TERMINAL, LUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 76",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00348",
  "name": "TERMINAL, LUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 77",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00349",
  "name": "SCREW, CAP, .75 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 78",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00350",
  "name": "SCREW, CAP, 1.75 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 79",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00351",
  "name": "SCREW, CAP, 2 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 80",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00352",
  "name": "SCREW, CAP, HXHD, .625-11X6.0",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 81",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00353",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 82, 83; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00354",
  "name": "WASHER, FLAT M14",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 84",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00355",
  "name": "WASHER, FLAT, M6",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 85",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00356",
  "name": "LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 86",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00357",
  "name": "LOCKWASHER, HIGH COLLAR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 87",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00358",
  "name": "HIGH COLLAR LOCKWASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 88",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00359",
  "name": "SOCKET HEAD CAP SCREW",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 89",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00360",
  "name": "SCREW, HEX HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 90",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00361",
  "name": "SCREW, HEX HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 91",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00362",
  "name": "SCREW, HEX HD, M6X20",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 92",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00363",
  "name": "HEX HEAD SCREW M8 X 20",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 93",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00364",
  "name": "WIRE BLK M13486/1",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 94",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00365",
  "name": "STUFFING TUBE, SIZE 1",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 95",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00366",
  "name": "STUFFING TUBE, SIZE 2",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 96",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00367",
  "name": "STUFFING TUBE, SIZE 4T",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 97",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00368",
  "name": "PACKING ASSY, SIZE 2",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 98",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00369",
  "name": "WIRE, WHITE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 99",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00370",
  "name": "CABLE, 2 COND",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1019.xlsx line(s) 100",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1019"
 },
 {
  "id": "ITM-00371",
  "name": "LANYARD WITH SAFETY PIN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 1",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00372",
  "name": "SCREW, CAP 6.50 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 2",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00373",
  "name": "CLAMP, CUSHIONED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 3",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00374",
  "name": "PIN, LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 4",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00375",
  "name": "LANYARD WITH SAFETY PIN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 5",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00376",
  "name": "HARPIN COTTER, .0120\"",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 6",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00377",
  "name": "KEY, 1/2 IN X 1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 7",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00378",
  "name": "SCREW,CAP,SOCHD, 10-24X3.75",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 8",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00379",
  "name": "ELBOW, 90 DEG., MALE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 9",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00380",
  "name": "TEE, FLARE MALE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 10",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00381",
  "name": "STARTER CABLE BLACK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 11",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00382",
  "name": "STARTER CABLE RED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 12",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00383",
  "name": "TERMINAL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 13",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00384",
  "name": "TERMINAL, RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 14",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00385",
  "name": "TERMINAL, RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 15",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00386",
  "name": "TERMINAL, RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 16",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00387",
  "name": "TERMINAL, RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 17",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00388",
  "name": "CLAMP, 1-1/2\" HOSE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 18",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00389",
  "name": "RESISTOR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 19, 20",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00390",
  "name": "2-PC CLAMPING UNIT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 21",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00391",
  "name": "BOLT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00392",
  "name": "ELBOW",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 23; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00393",
  "name": "ADAPTER, CYLINDER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 24",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00394",
  "name": "SCREW, CAP, HEX HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 25; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00395",
  "name": "GREASE FITTING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 26",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00396",
  "name": "STOWAGE CLIP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 27",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00397",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 28; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00398",
  "name": "SCREW,CAP,HEX HEAD, 31-18X.88",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 29, 30",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00399",
  "name": "ELBOW, STREET, 90 DEG.",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 31",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00400",
  "name": "LAMP, INCANDESENT, 28V",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 32",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00401",
  "name": "BUMPER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 33",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00402",
  "name": "TEE, MALE BULKHEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 34",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00403",
  "name": "CAP, PROTECTIVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 35",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00404",
  "name": "PLUG, PROTECTIVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 36",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00405",
  "name": "RESISTOR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 37",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00406",
  "name": "KIT, GLOW COIL, 24V",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 38",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00407",
  "name": "GLOW COIL, 24V",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 39",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00408",
  "name": "RELAY, SLAVE, 24V",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 40",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00409",
  "name": "NIPPLE, 3/4NPT X 2",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 41",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00410",
  "name": "UNTHREADED ROUND SPACER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 42",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00411",
  "name": "WAVE SPRING, STAINLESS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 43",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00412",
  "name": "DUBL-BARB FITTING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 44",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00413",
  "name": "OIL DRAIN VALVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 45",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00414",
  "name": "HEX HEAD CAP SCREW",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 46",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00415",
  "name": "OIL DRAIN VALVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 47",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00416",
  "name": "TEE, MALE RUN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 48",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00417",
  "name": "FLEXIBLE TUBING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 49",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00418",
  "name": "8IN. STRUT CHANNEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 50",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00419",
  "name": "FITTING, SGHT THRD SWIVEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 51",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00420",
  "name": "PACKING PERFORMED",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 52",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00421",
  "name": "T-BOLT CLAMP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 53",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00422",
  "name": "SCREW, BTN HD, 1.75 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 54",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00423",
  "name": "OIL DRAIN VALVE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 55",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00424",
  "name": "CONNECTOR, FEMALE, SWIVEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 56",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00425",
  "name": "SCREW,CAP,HEX HEAD,.25-20X1.25",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 57, 58",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00426",
  "name": "BUSHING, OUTER, LF SPRING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 59",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00427",
  "name": "BUSHING, INNER, LF SPRING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 60",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00428",
  "name": "U-BOLT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 61",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00429",
  "name": "NUT, HEX, LOCK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 62",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00430",
  "name": "FITTING, GREASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 63",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00431",
  "name": "PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 64",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00432",
  "name": "TUBING, HEAT SHRINK",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 65",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00433",
  "name": "SCREW, CAP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 66",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00434",
  "name": "INTAKE PIPE, 2.75 DIA",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 67",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00435",
  "name": "FITTING, METAL TUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 68",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00436",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 69",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00437",
  "name": "TERMINAL, LUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 70",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00438",
  "name": "TERMINAL, LUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 71",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00439",
  "name": "CAPACITOR, ALUMINUM",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 72",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00440",
  "name": "COUPLING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 73",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00441",
  "name": "NUT, HEX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 74",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00442",
  "name": "SLEEVING, HOSE, NYLON",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 75",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00443",
  "name": "WIRE ROPE & EYE BOLT ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 76",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00444",
  "name": "MANTA RAY MR2 ANCHOR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 77",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00445",
  "name": "FUSE HOLDER, BLOCK TYPE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 78",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00446",
  "name": "OIL TEMP TRANS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 79",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00447",
  "name": "FITTING, BRASS, REUSABLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 80",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00448",
  "name": "FITTING, BRASS, HOSE, BARB",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 81",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00449",
  "name": "SCREW,CAP, SOCKET HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 82",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00450",
  "name": "HOSE MENDER, BRASS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 83",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00451",
  "name": "VALVE COVER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 84",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00452",
  "name": "BREATHER PIPE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 85",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00453",
  "name": "HEX BOLT (BREATHER PIPE)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 86",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00454",
  "name": "NIPPLE, 2 IN PIPE, 3.50LG GAL.",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 87",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00455",
  "name": "NIPPLE, 2 IN PIPE, 2 IN LG,GAL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 88",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00456",
  "name": "NIPPLE, 3/4 NPT X 2.50 LONG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 89",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00457",
  "name": "RETAINING WASHER & ROLL PIN KIT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 90",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00458",
  "name": "CAP SCREW, SOCKET HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 91",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00459",
  "name": "HEX HEAD CAP SCREW, NYLON",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 92",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00460",
  "name": "SPACER, ROLLER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1020.xlsx line(s) 93",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1020"
 },
 {
  "id": "ITM-00461",
  "name": "1/2-20 NUT (SAGINAW)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 1",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00462",
  "name": "NUT, BRAKE MOUNTING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 2",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00463",
  "name": "BOLT, HOLDDOWN LEVER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 3",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00464",
  "name": "HEX HD BOLT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 4",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00465",
  "name": "NUT, HEX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 5",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00466",
  "name": "O-RING (DEUTZ)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 6",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00467",
  "name": "SENSOR, OIL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 7",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00468",
  "name": "CLIP, HOSE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 8",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00469",
  "name": "BOLT, TORX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 9",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00470",
  "name": "BOLT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 10",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00471",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 11",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00472",
  "name": "AIR CLEANER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 12",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00473",
  "name": "OUTER BEARING CONE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 13",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00474",
  "name": "BEARING, INNER CONE (CIG)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 14",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00475",
  "name": "SPIDER ASSEMBLY RH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 15",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00476",
  "name": "CAM, PARKING RH",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 16",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00477",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 17",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00478",
  "name": "WASHER (DEUTZ)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 18",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00479",
  "name": "SPRING ADJUSTER (SAGINAW)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 19",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00480",
  "name": "SPRING ADJ LEVER RH (SAG)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 20",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00481",
  "name": "SPRING, HOLD DOWN LEVER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 21, 22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00482",
  "name": "LEVEL, PARKING LH (SAG)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 23",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00483",
  "name": "LEVER, RH PARKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 24",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00484",
  "name": "RETAINER (SAGINAW)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 25",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00485",
  "name": "CABLE, ADJUSTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 26",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00486",
  "name": "CABLE, ADJUSTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 27",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00487",
  "name": "FITTING, LUBE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 28",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00488",
  "name": "DIODE(CR1)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 29",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00489",
  "name": "FACING PLATE, SEGMENT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 30",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00490",
  "name": "KEY, CLUTHC (DEUTZ)",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 31",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00491",
  "name": "KEY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 32",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00492",
  "name": "COVER, ACCESS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 33",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00493",
  "name": "BEARING, PILOT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 34",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00494",
  "name": "FITTING, GREASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 35",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00495",
  "name": "FITTING, GREASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 36",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00496",
  "name": "FITTING, GREASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 37",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00497",
  "name": "FITTING, GREASE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 38",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00498",
  "name": "BLEED FITTING ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 39",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00499",
  "name": "REDUCER, O-RING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 40",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00500",
  "name": "FEMALE PIPE ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 41",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00501",
  "name": "OIL LEVEL SIGHT PLUG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 42",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00502",
  "name": "TAPER BOLT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 43, 44",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00503",
  "name": "SOCKET SET SCREW",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 45, 46",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00504",
  "name": "STREET ELBOW, 1.25 NPT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 47",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00505",
  "name": "TEE, 1-1/4\" NPT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 48",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00506",
  "name": "ADAPTER, STRAIGHT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 49",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00507",
  "name": "CAP NUT, HOSE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 50",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00508",
  "name": "FITTING, LUBRICATION",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 51",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00509",
  "name": "ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 52",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00510",
  "name": "ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 53",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00511",
  "name": "BOLT, MACHINE, HX HD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 54",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00512",
  "name": "CAP, SNAP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 55",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00513",
  "name": "JUMPER, BRASS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 56",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00514",
  "name": "SPIRAL WRAP, NYLON",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 57, 58",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00515",
  "name": "HOOK-J BOLT W/NUT & WASHR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 59",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00516",
  "name": "SOCKET, HYD QUICK DISCONN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 60",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00517",
  "name": "STOP/TAIL LAMP ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 61",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00518",
  "name": "HX HD CAP SCREW, 18-8 SS",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 62",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00519",
  "name": "UTILITY LAMP, 24V",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 63",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00520",
  "name": "HOSE CLIP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 64",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00521",
  "name": "COVER ASSY, RECEPTACLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 65",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00522",
  "name": "BRACKET, CIRCUIT BREAKER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 66",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00523",
  "name": "FITTING, BULKHEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 67",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00524",
  "name": "PLUG, HOLLOW HEX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 68",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00525",
  "name": "PAD, LEVELING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 69",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00526",
  "name": "LANYARD ASSEMBLY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 70",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00527",
  "name": "FITTING, ST THD CONNECTOR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 71",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00528",
  "name": "SCREW,CAP, SOCHD, 10-24X2.00",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 72",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00529",
  "name": "PLUG, QUICK DISCONNECT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 73",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00530",
  "name": "SCREW,SHLDR. 63-11X.88",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 74",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00531",
  "name": "NUT, CHNL CLAMPING 2-PC",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 75; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00532",
  "name": "CLAMP, PIPE, STRAP",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 76",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00533",
  "name": "VEHICLE RECEPTACLE ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 77",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00534",
  "name": "LAMP, HEADLIGHT, 24V",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 78",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00535",
  "name": "ELBOW, 90 DEG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 79",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00536",
  "name": "TEE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 80",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00537",
  "name": "FITTING, ST THD CONNECTOR",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 81",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00538",
  "name": "WASHER, BEVEL",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 82",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00539",
  "name": "FUSE, 30 AMP, 600 VOLT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 83",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00540",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 84",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00541",
  "name": "FLAT WASHER",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 85",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00542",
  "name": "BOOT, HT-SHRK, CABLE-ENTRY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 86",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00543",
  "name": "BOOT, HT-SHRK, CABLE-ENTRY",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 87",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00544",
  "name": "FLT HD SOC SCR 3/8-24UNRF",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 88",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00545",
  "name": "TEE, SWIVEL NUT RUN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 89",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00546",
  "name": "CONNECTOR, STR. THD.",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 90",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00547",
  "name": "ELBOW, 90 DEGREEE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 91",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00548",
  "name": "ELBOW, 90 DEG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 92",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00549",
  "name": "SPOUT, JERRY CAN",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 93",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00550",
  "name": "SCREW PIN ANCHOR SHACKLE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 94",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00551",
  "name": "ELBOW, 45 DEG MALE FLARE",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 95",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00552",
  "name": "TOOLBOX",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 96",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00553",
  "name": "BUSHING, SPLIT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 97; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00554",
  "name": "BUSHING, SPLIT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 98; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00555",
  "name": "2-PC CLAMPING UNIT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 99; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00556",
  "name": "2-PC CLAMPING UNIT",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 100; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00557",
  "name": "NUT, SOCKET-HEAD STACKING",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 101; MISC.xlsx (Lane F §3/§6)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00558",
  "name": "ELBOW, STREET, 90 DEG",
  "basisClass": "held",
  "sourceRef": "Lane F §1.1/§1.5; ship-1032.xlsx line(s) 102",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — shipping document 1032"
 },
 {
  "id": "ITM-00559",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00560",
  "name": "SOCKET, HEX",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00561",
  "name": "SCREW, HEXAGON HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00562",
  "name": "SWIVEL JOINT, HYD, STL",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00563",
  "name": "SCREW, PAN HEAD, CROSS",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00564",
  "name": "BOLT, HEXAGON HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00565",
  "name": "ADHESIVE, CONTACT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00566",
  "name": "PURCHASE TAPE ASSY.",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00567",
  "name": "EXPANSION BOLT ANCHOR",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00568",
  "name": "UNIT LAYOUT TOOL",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00569",
  "name": "UNIT LAYOUT TOOL",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00570",
  "name": "SEALANT, PIPE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00571",
  "name": "HYDRAULIC RESERVOIR",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00572",
  "name": "SCREW, CAP, HD, HEX",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00573",
  "name": "SEALANT, SILICONE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00574",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00575",
  "name": "BRACKET, HOSE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00576",
  "name": "PACKING ASSEMBLY",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00577",
  "name": "PACKING ASSEMBLY",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00578",
  "name": "TEE, BRANCH",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00579",
  "name": "PACKING ASSEMBLY",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00580",
  "name": "HOSE CLAMP 1\" ID HOSE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00581",
  "name": "PLATE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00582",
  "name": "NUT, SELF-LOCKING, HEXAGON",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00583",
  "name": "POUCH, CHAIN HOLDER",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00584",
  "name": "CARTRIDGE, SAFETY",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00585",
  "name": "IMPACT WRENCH ASSY",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00586",
  "name": "POUCH, ENGINE OIL DRAIN",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00587",
  "name": "SCREW, CAP, HEXAGON HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00588",
  "name": "SPINDLE NUT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00589",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00590",
  "name": "SCREW, CAP, HEXAGON HEAD",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00591",
  "name": "O-RING",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00592",
  "name": "BOLT, MACH 5.172 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00593",
  "name": "BOOT, DUST/WATER SEAL",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00594",
  "name": "2 PC CLAMPING UNIT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00595",
  "name": "PACKING ASSEMBLY",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00596",
  "name": "NUT, PLAIN, CLINCH",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00597",
  "name": "THREAD LOCKING, COMPOUND",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00598",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00599",
  "name": "SCREW, HEX HD, 0.63 LG",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00600",
  "name": "SEALANT, ADHESIVE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00601",
  "name": "STUD",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00602",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00603",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00604",
  "name": "WASHER, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00605",
  "name": "DRIVING, HEAD STAKE",
  "basisClass": "held",
  "sourceRef": "Lane F §3; MISC.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "MISC list (system not stated)"
 },
 {
  "id": "ITM-00606",
  "name": "HOSE ASSEMBLY, HYDRAULIC, F70 AM2 TOOL KIT (SPEC A2.6.70)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00607",
  "name": "AUGER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet2",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00608",
  "name": "Manta Ray Drive Steel Coupler",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00609",
  "name": "RESEARCH OHIO BLASTER BOX",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00610",
  "name": "FUNNEL, F70 AM2 TOOL KIT (SPEC A2.6.58)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00611",
  "name": "HAMMER DRILL",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00612",
  "name": "CARTRIDGE SOCKET GREEN",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00613",
  "name": "METABO DRILL CHUCK ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00614",
  "name": "TORQUE TUBE RED ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00615",
  "name": "HOSE ASSEMBLY, PNEUMATIC, F70 AM2 TOOL KIT (SPEC A2.6.1)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00616",
  "name": "AUGER FLIGHT RED ADAPTER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00617",
  "name": "AUGER BITS 2\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00618",
  "name": "AUGER BITS 3\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00619",
  "name": "DRILL DEPTH GUAGE",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00620",
  "name": "WASHER & SPRING",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00621",
  "name": "HAMMER DRILL HANDLES",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet3",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00622",
  "name": "TOOL, EDGE, BREAKER STEEL, F70 AM2 TOOL KIT (SPEC A2.6.28)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00623",
  "name": "MOIL POINT 18\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00624",
  "name": "STEEL, DRILL, BREAKER, F70 AM2 TOOL KIT (SPEC A2.6.28)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00625",
  "name": "BLADES, SAW, RECIPROCATING, WOOD, F70 AM2 TOOL KIT (SPEC A2.6.27)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00626",
  "name": "BLADES, SAW, RECIPROCATING, METAL, F70 AM2 TOOL KIT (SPEC A2.6.26)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00627",
  "name": "MILWAUKEE DRILL 1/2\" KIT",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00628",
  "name": "PROTO, DIGITAL CRANE SCALE",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00629",
  "name": "CABLES, JUMPER, F70 AM2 TOOL KIT (SPEC A2.6.72)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00630",
  "name": "CORD, EXTENSION, F70 AM2 TOOL KIT (SPEC A2.6.41)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00631",
  "name": "OILER, PUMP",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00632",
  "name": "SHACKLE 26MM",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet4",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00633",
  "name": "CRAFTSMAN 1/8\" FLAT HEAD, RED",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00634",
  "name": "CRAFTSMAN 3/8\" FLAT HEAD, RED",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00635",
  "name": "CRAFTSMAN 9/16\" FLAT HEAD, RED",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00636",
  "name": "Armstrong Acetate Slotted Screwdriver 1/4in",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00637",
  "name": "Armstrong Acetate Slotted Screwdriver 3/8in",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00638",
  "name": "SCREWDRIVER, PHILLIPS #1 X 3 IN, CRAFTSMAN 41294",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00639",
  "name": "SCREWDRIVER, PHILLIPS #2 X 4 IN, CRAFTSMAN 41295",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00640",
  "name": "SCREWDRIVER, PHILLIPS #3 X 6 IN, CRAFTSMAN 41297",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00641",
  "name": "SCREWDRIVER, PHILLIPS #4 X 8 IN, CRAFTSMAN 41298",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00642",
  "name": "CHANNEL LOCK PLIERS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00643",
  "name": "PLIERS, SLIP JOINT, KAL 278",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00644",
  "name": "CHANNEL LOCK ADJ WRENCH",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00645",
  "name": "VISE GRIP LOCKING PLIERS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00646",
  "name": "BALL PEEN HAMMER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet5",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00647",
  "name": "COLD CHISEL",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00648",
  "name": "PUNCH PIN",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00649",
  "name": "PUNCH CENTER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00650",
  "name": "STARRETT THICKNESS GUAGE",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00651",
  "name": "Armstrong Adapter, Female/Male, 22-957",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00652",
  "name": "DEEP SOCKETS 5/16\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00653",
  "name": "DEEP SOCKETS 11/32\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00654",
  "name": "DEEP SOCKETS 1/4\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00655",
  "name": "DEEP SOCKETS 7/16\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00656",
  "name": "SPARK PLUG SOCKET 5/8\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00657",
  "name": "PIPE WRENCH",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00658",
  "name": "SOCKET SET, 1/2 IN DRIVE, 12 POINT, 3/8 IN TO 1-1/8 IN, 13 PC, ARMSTRONG 12-112 THROUGH 12-136",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00659",
  "name": "PULL TEST ROD GREEN",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00660",
  "name": "EYE NUT / PULL TEST, GREEN",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00661",
  "name": "EYE NUT, GREY",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00662",
  "name": "SDS 62512 5/8\" DRILL BITS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00663",
  "name": "HSS BLACK BRIGHT 5/8\" BITS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00664",
  "name": "ARMSTRONG SOCKET TOOL SET, 10MM - 24MM (15PCS)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00665",
  "name": "METRIC SHORT ARM HEX KEY SET, 12PCS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00666",
  "name": "METRIC WRENCH SET, WHITE BAG",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00667",
  "name": "IMPERIAL/ENGLISH WRENCH SET, BLACK BAG",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00668",
  "name": "ROUND FILE HANDLE",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00669",
  "name": "ENGINEER STEEL HAMMER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00670",
  "name": "STANLEY ZIPPER BAG",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00671",
  "name": "DIE HANDLE 1.5\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet6",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00672",
  "name": "DRIVING ROD",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet7",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00673",
  "name": "PAR TAP & DIE WRENCH",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet7",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00674",
  "name": "HSS 3/4-10 DIES",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet7",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00675",
  "name": "HSS 5/8-11 DIES",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet7",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00676",
  "name": "Greenfield HSS Plug Tap 5/8-11",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet7",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00677",
  "name": "Greenfield HSS Plug Tap 3/4-10",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet7",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00678",
  "name": "PULLER, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.44)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet8",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00679",
  "name": "PULLER, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.44)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet8",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00680",
  "name": "PULLER, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.44)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet8",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00681",
  "name": "SINGLE LEG CHAIN ASSY, TYPE 1",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet8",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00682",
  "name": "SINGLE LEG CHAIN ASSY, TYPE 2",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet8",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00683",
  "name": "SHACKLE, KIT, F70 AM2 TOOL KIT (SPEC A2.6.101)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet8",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00684",
  "name": "BASE, PULL TESTER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet9",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00685",
  "name": "SINKER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet9",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00686",
  "name": "SHANK, DETACHABLE, F70 AM2 TOOL KIT (SPEC A2.6.102)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet9",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00687",
  "name": "TAMPER, DIRT, F70 AM2 TOOL KIT (SPEC A2.6.112)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet9",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00688",
  "name": "ABRASIVE CUT OFF WHEELS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet10",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00689",
  "name": "PULL START CORD",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet10",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00690",
  "name": "HARD EARTH BITS 3\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00691",
  "name": "HARD EARTH BITS 2\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00692",
  "name": "SOFT EARTH BITS 3\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00693",
  "name": "SOFT EARTH BITS 2\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00694",
  "name": "COUPLERS, QUADCON CONNECTING, F70 AM2 TOOL KIT (SPEC A2.4.10)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00695",
  "name": "CONNECTOR, QUICK DISCONNECT, AIR, F70 AM2 TOOL KIT (SPEC A2.6.1)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00696",
  "name": "CONNECTOR, QUICK DISCONNECT, HYDRAULIC, F70 AM2 TOOL KIT (SPEC A2.6.70)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00697",
  "name": "HOLE SAW 2-3/8\"",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00698",
  "name": "BRUSHING REDUCER",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00699",
  "name": "SPARE PARTS SET, 626442-3",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00700",
  "name": "SPARE PARTS KIT, 627220-2",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet11",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00701",
  "name": "DRIVER ASSEMBLY, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.42)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00702",
  "name": "HEAD, DRIVING, MANUAL, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.43)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00703",
  "name": "HEAD, DRIVING, MANUAL, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.43)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00704",
  "name": "HOLE SAW ARBORS",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00705",
  "name": "BIT, ROCK DRILL, DETACHABLE, TUNGSTEN CARBIDE, CARSET TYPE, 1 5/8 IN DIA",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00706",
  "name": "BIT, ROCK DRILL, DETACHABLE, TUNGSTEN CARBIDE, CARSET TYPE, 2 1/4 IN DIA",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00707",
  "name": "BIT, ROCK DRILL, DETACHABLE, TUNGSTEN CARBIDE, CARSET TYPE, 3 IN DIA",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet12",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00708",
  "name": "SPADE, ASPHALT, F70 AM2 TOOL KIT (SPEC A2.6.15)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet13",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00709",
  "name": "HEAD, DRIVING, MANUAL, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.43)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet13",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00710",
  "name": "DRIVER ASSEMBLY, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.42)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet13",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00711",
  "name": "DRIVER ASSEMBLY, CRUCIFORM STAKE, F70 AM2 TOOL KIT (SPEC A2.6.42)",
  "basisClass": "held",
  "sourceRef": "Lane F §2; F70.xlsx Sheet13",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "F70 container population (system tie provisional — Lane A cluster 4)"
 },
 {
  "id": "ITM-00712",
  "name": "FAUN Trackway PSA Flat Top N Trackway Full Panel Assembly",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00713",
  "name": "PSA Flat Top N Full Panel (Reflective) Assembly",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00714",
  "name": "Bundle Packaging Assembly",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00715",
  "name": "20ft ISO Container",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00716",
  "name": "Transverse Strap",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00717",
  "name": "Longitudinal Strap",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00718",
  "name": "Lashing Beam Long Fabrication",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00719",
  "name": "Lashing Beam Short Fabrication",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00720",
  "name": "FAUN Trackway PSA Flat Top N Trackway Edge Panel Kit",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00721",
  "name": "Pallet Box - Low Height",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00722",
  "name": "FAUN Trackway PSA Flat Top N Trackway Edge Panel Assembly",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00723",
  "name": "PSA Flat Top N Trackway 36\" Auger/Cruciform Anchor Panel",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00724",
  "name": "Pallet Box - Low Height",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00725",
  "name": "PSA Flat Top N Trackway Auger/Cruciform Anchor Panel",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00726",
  "name": "Auger Interface Washer",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00727",
  "name": "PSA Flat Top N Trackway 36\" Auger Anchor Kit",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00728",
  "name": "Pallet Box - Low Height",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00729",
  "name": "36\" AEA Auger Anchor",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00730",
  "name": "Pallet Box - Low Height",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00731",
  "name": "PSA Flat Top N Trackway Auger Installation and Removal Kit",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00732",
  "name": "Pallet Box - Full Height",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00733",
  "name": "Makita TW100D Cordless Impact Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00734",
  "name": "Makita HR5212C AVT Rotary Hammer (SDS-MAX)",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00735",
  "name": "Generator",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00736",
  "name": "Extension Cable",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00737",
  "name": "2\" Socket",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00738",
  "name": "Heat Protective Gloves",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00739",
  "name": "SDS-MAX Extension Adapter",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00740",
  "name": "SDS-MAX Extension Shaft",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00741",
  "name": "1\" Extension Bar",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00742",
  "name": "Fuel Can",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00743",
  "name": "1\" Drive Sliding Tee Tommy Bar",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00744",
  "name": "2\" Masonry Drill Bit",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00745",
  "name": "Makita Box",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00746",
  "name": "Anchor Pull Test Kit",
  "basisClass": "held",
  "sourceRef": "Lane F §6A; F-95_inventory.xlsx",
  "verificationStatus": "provisional",
  "settledBy": "Owner's provenance for the sheet (what Qty counts) and the gated unit inventory (§1B)",
  "systemOrKit": "PSA Flat Top matting (F-95)"
 },
 {
  "id": "ITM-00747",
  "name": "Dual-Mass Hammer, 17.6-pound",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00748",
  "name": "Handle",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00749",
  "name": "Upper Rod",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00750",
  "name": "Drive Rod",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00751",
  "name": "Ball Ended Hex Key 4-inch",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00752",
  "name": "Wrench, 9/16-inch Open End, Black",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00753",
  "name": "3-IN-ONE Oil",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00754",
  "name": "Permanent Marker",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00755",
  "name": "Quick-Connect Pin with Clip",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00756",
  "name": "Drive Rod - Marking Tape",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00757",
  "name": "Vertical Scale, 40-inch",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00758",
  "name": "Vertical Scale Foot",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00759",
  "name": "Vertical Scale Upper Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00760",
  "name": "Hardened Point with Flats",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00761",
  "name": "Cone Adapters with Flats",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00762",
  "name": "Thread-Locking Compound",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00763",
  "name": "Disposable Cones (Pack of 25)",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00764",
  "name": "Manufacturer's User's Manual and CD",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00765",
  "name": "NAVAIR Operation and Maintenance for the DCP",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00766",
  "name": "Pelican 1720 Case with Custom Foam",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "DCP-F83 soil testing kit (Kessler K-100 family)"
 },
 {
  "id": "ITM-00767",
  "name": "ILBE Pack",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00768",
  "name": "POUCH 1",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00769",
  "name": "VIPIR Lights",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00770",
  "name": "POUCH 2",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00771",
  "name": "Remote Control Receiver (Includes 10 spares)",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00772",
  "name": "Remote Control Transmitter",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00773",
  "name": "Antennas (Includes 8 spares)",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00774",
  "name": "POUCH 3",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00775",
  "name": "Universal Mounting Bases (Includes 10 spares)",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00776",
  "name": "8-in. Cable Ties",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00777",
  "name": "14-in. Cable Ties",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00778",
  "name": "POUCH 4",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00779",
  "name": "Type 123 Batteries",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00780",
  "name": "Type AA Batteries",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00781",
  "name": "POUCH 5",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00782",
  "name": "Safety Wire Rolls",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00783",
  "name": "Spikes",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00784",
  "name": "Concrete Anchors",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00785",
  "name": "POUCH 6",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00786",
  "name": "Masonry Drill Bits",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00787",
  "name": "Hammers",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00788",
  "name": "Phillips Screwdrivers",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00789",
  "name": "Flat Screwdrivers",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00790",
  "name": "Diagonal Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00791",
  "name": "Safety Wire Twister",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00792",
  "name": "Hand-Held Rock Drill",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00793",
  "name": "CARRIED WITH THE KIT",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00794",
  "name": "Day Marker Panel (VS-17/GVX)",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00795",
  "name": "Chem Lights, Red",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00796",
  "name": "Chem Lights, Green",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00797",
  "name": "Chem Lights, Yellow",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00798",
  "name": "Sandbags",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00799",
  "name": "Entrenching Tool, Tri-Fold (E-Tool)",
  "basisClass": "held",
  "sourceRef": "Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json",
  "verificationStatus": "provisional",
  "settledBy": "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)",
  "systemOrKit": "VIPIR-L204 airfield lighting package"
 },
 {
  "id": "ITM-00800",
  "name": "Hydraulic Fluid Royco 782",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00801",
  "name": "Degreaser (Grisolve PEG-2/Impact)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00802",
  "name": "Solid Film Lubricant",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00803",
  "name": "Grease (MOBILE Grease 28)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00804",
  "name": "Thread Sealant, Pneumatic/Hydraulic Loctite",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00805",
  "name": "Nitrogen (Pressurized bottle)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00806",
  "name": "Automatic Transmission ATF (GM CORP Dextron III)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00807",
  "name": "Antifreeze Type 1, Concentration B",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00808",
  "name": "Green retaining Compound Locklite 609-31000-503",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00809",
  "name": "Packing Preform MS29513-344",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00810",
  "name": "Lubricating Oil OEA-10",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00811",
  "name": "Gear Oil",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00812",
  "name": "Rapid Curing Compound (Adhesive)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00813",
  "name": "Engine Oil 10W-30",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00814",
  "name": "Hydraulic fluid",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00815",
  "name": "Epoxy Polyamide Primer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00816",
  "name": "DOT 3 Brake Fluid",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00817",
  "name": "FUEL CANS (20L)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00818",
  "name": "Drum (55 Gal)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00819",
  "name": "O-RING",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00820",
  "name": "GREASE GUN, PISTOL GRIP (Legacy Manufacturing Workforce L1320)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00821",
  "name": "HAND OILER",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00822",
  "name": "DRIP PAN, OIL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00823",
  "name": "PLAIN ENCASED SEAL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00824",
  "name": "JACK, BOTTLE, 8 TON (U.S. Jack D-51124)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00825",
  "name": "HYDRAULIC CYLINDER",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00826",
  "name": "BATTERY, AIRCRAFT (Concorde RG-390E)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.1; HAZMAT_ORDER_TRACKER.xlsx Sheet1",
  "verificationStatus": "provisional",
  "settledBy": "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)",
  "systemOrKit": "HAZMAT / tool-room consumables (order tracker)"
 },
 {
  "id": "ITM-00827",
  "name": "O-RING",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00828",
  "name": "GREASE GUN, PISTOL GRIP (Legacy Manufacturing Workforce L1320)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00829",
  "name": "OILER, HAND",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00830",
  "name": "DRIP PAN, OIL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00831",
  "name": "PLAIN ENCASED SEAL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00832",
  "name": "JACK, BOTTLE, 8 TON (U.S. Jack D-51124)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00833",
  "name": "HYDRAULIC CYLINDER",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00834",
  "name": "BATTERY, AIRCRAFT (Concorde RG-390E)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00835",
  "name": "FUNNEL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00836",
  "name": "CAN, MILITARY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §1.2; HAZMAT_ORDER_TRACKER.xlsx iNVENTORY",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room stock (reorder-point list)"
 },
 {
  "id": "ITM-00837",
  "name": "GREASE GUN, PISTOL GRIP (Legacy Manufacturing Workforce L1320)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00838",
  "name": "O-RING",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00839",
  "name": "Plain Encased Seal/Annular Bearing Ball",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00840",
  "name": "DRIP PAN, OIL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00841",
  "name": "OILER, HAND",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00842",
  "name": "Green Hydraulic Cylinder",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00843",
  "name": "CAN, MILITARY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00844",
  "name": "Deutz Air Cleaner Filter, used",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00845",
  "name": "Sheave Installation Tool",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 2 (Not there anymore (discrepancy record))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00846",
  "name": "Sheave Shim",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 2 (Not there anymore (discrepancy record))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-00847",
  "name": "SOCKET, 3/8 IN DRIVE, 1 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00848",
  "name": "SOCKET, 3/8 IN DRIVE, 15/16 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00849",
  "name": "SOCKET, 3/8 IN DRIVE, 7/8 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00850",
  "name": "SOCKET, 3/8 IN DRIVE, 13/16 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00851",
  "name": "SOCKET, 3/8 IN DRIVE, 3/4 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00852",
  "name": "SOCKET, 3/8 IN DRIVE, 11/16 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00853",
  "name": "SOCKET, 3/8 IN DRIVE, 5/8 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00854",
  "name": "SOCKET, 3/8 IN DRIVE, 9/16 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00855",
  "name": "SOCKET, 3/8 IN DRIVE, 1/2 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00856",
  "name": "SOCKET, 3/8 IN DRIVE, 7/16 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00857",
  "name": "SOCKET, 3/8 IN DRIVE, 3/8 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00858",
  "name": "SOCKET, 3/8 IN DRIVE, 5/16 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00859",
  "name": "SOCKET, 3/8 IN DRIVE, 1/4 IN, 12 POINT, DEEP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00860",
  "name": "SOCKET, 3/8 IN DRIVE, 1 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00861",
  "name": "SOCKET, 3/8 IN DRIVE, 15/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00862",
  "name": "SOCKET, 3/8 IN DRIVE, 7/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00863",
  "name": "SOCKET, 3/8 IN DRIVE, 13/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00864",
  "name": "SOCKET, 3/8 IN DRIVE, 3/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00865",
  "name": "SOCKET, 3/8 IN DRIVE, 11/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00866",
  "name": "SOCKET, 3/8 IN DRIVE, 5/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00867",
  "name": "SOCKET, 3/8 IN DRIVE, 9/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00868",
  "name": "SOCKET, 3/8 IN DRIVE, 1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00869",
  "name": "SOCKET, 3/8 IN DRIVE, 1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00870",
  "name": "SOCKET, 3/8 IN DRIVE, 7/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00871",
  "name": "SOCKET, 3/8 IN DRIVE, 3/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00872",
  "name": "SOCKET, 3/8 IN DRIVE, 5/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00873",
  "name": "SOCKET, 3/8 IN DRIVE, 5/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00874",
  "name": "SOCKET, 3/8 IN DRIVE, 1/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00875",
  "name": "SOCKET, 3/8 IN DRIVE, 1/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00876",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 3/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00877",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00878",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00879",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 7/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00880",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 3/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00881",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 5/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00882",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 1/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00883",
  "name": "SOCKET, HEX BIT, 3/8 IN DRIVE, 1/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00884",
  "name": "BIT, SCREWDRIVER, CROSS TIP (PHILLIPS), 3/8 IN DRIVE, POINTED",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00885",
  "name": "3/8” Drive Square Phillips",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00886",
  "name": "BIT, SCREWDRIVER, FLAT TIP, 3/8 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00887",
  "name": "3/8” Drive Square Phillips",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00888",
  "name": "Drive Swivel Socket Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00889",
  "name": "Drive Swivel Socket Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00890",
  "name": "SOCKET, 3/8 IN DRIVE, 3/4 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00891",
  "name": "SOCKET, 3/8 IN DRIVE, 11/16 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00892",
  "name": "SOCKET, 3/8 IN DRIVE, 5/8 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00893",
  "name": "SOCKET, 3/8 IN DRIVE, 9/16 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00894",
  "name": "SOCKET, 3/8 IN DRIVE, 1/2 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00895",
  "name": "SOCKET, 3/8 IN DRIVE, 7/16 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00896",
  "name": "SOCKET, 3/8 IN DRIVE, 3/8 IN, 12 POINT, UNIVERSAL (SWIVEL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00897",
  "name": "EXTENSION, SOCKET WRENCH, 1/2 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00898",
  "name": "EXTENSION, SOCKET WRENCH, 1/2 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00899",
  "name": "EXTENSION, SOCKET WRENCH, 1/2 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00900",
  "name": "EXTENSION, SOCKET WRENCH, 1/2 IN DRIVE, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00901",
  "name": "EXTENSION, SOCKET WRENCH, 1/2 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00902",
  "name": "EXTENSION, SOCKET WRENCH, 3/8 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00903",
  "name": "EXTENSION, SOCKET WRENCH, 3/8 IN DRIVE, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00904",
  "name": "EXTENSION, SOCKET WRENCH, 3/8 IN DRIVE, 3 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00905",
  "name": "EXTENSION, SOCKET WRENCH, 1/4 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00906",
  "name": "WRENCH, RATCHET, 3/8 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00907",
  "name": "WRENCH, RATCHET",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00908",
  "name": "SPEED HANDLE, SOCKET WRENCH, 3/8 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00909",
  "name": "BREAKER BAR, 3/8 IN DRIVE, 6 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00910",
  "name": "BREAKER BAR, 1/2 IN DRIVE, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00911",
  "name": "T-Handle Socket Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00912",
  "name": "NUTDRIVER, 3/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00913",
  "name": "NUTDRIVER, 11/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00914",
  "name": "NUTDRIVER, 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00915",
  "name": "NUTDRIVER, 9/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00916",
  "name": "NUTDRIVER, 1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00917",
  "name": "NUTDRIVER, 7/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00918",
  "name": "NUTDRIVER, 1/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00919",
  "name": "NUTDRIVER, 7/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00920",
  "name": "NUTDRIVER, 11/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00921",
  "name": "NUTDRIVER, 1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00922",
  "name": "NUTDRIVER, 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00923",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00924",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00925",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00926",
  "name": "SCREWDRIVER, FLAT TIP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00927",
  "name": "SCREWDRIVER, FLAT TIP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00928",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00929",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 9/64 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00930",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 7/64 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00931",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 5/64 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00932",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 5/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00933",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 3/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00934",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 7/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00935",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 3/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00936",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 3/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00937",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00938",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00939",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 1/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00940",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00941",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00942",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 1/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00943",
  "name": "KEY, SOCKET HEAD SCREW, T-HANDLE, 1/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00944",
  "name": "Black Spreader",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00945",
  "name": "STRIPPER, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00946",
  "name": "PLIERS, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00947",
  "name": "PLIERS, LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00948",
  "name": "PLIERS, LOCKING",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00949",
  "name": "Crescent Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00950",
  "name": "PLIERS",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00951",
  "name": "PLIERS",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00952",
  "name": "PLIERS, SAFETY WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00953",
  "name": "WRENCH, 1-1/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00954",
  "name": "WRENCH, 1-1/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00955",
  "name": "WRENCH, DOUBLE END, 3/8 IN X 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00956",
  "name": "WRENCH, DOUBLE END, 7/16 IN X 7/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00957",
  "name": "WRENCH, DOUBLE END, 1/2 IN X 1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00958",
  "name": "WRENCH, 14 MM",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00959",
  "name": "WRENCH, 3/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00960",
  "name": "STRAP, TIE DOWN, KINEDYNE 803",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00961",
  "name": "STRAP, TIE DOWN, KINEDYNE 803",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00962",
  "name": "STRAP, TIE DOWN, KINEDYNE 803",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00963",
  "name": "STRAP, TIE DOWN, KINEDYNE 803",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00964",
  "name": "STRAP, TIE DOWN, KINEDYNE 31000",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00965",
  "name": "STRAP, TIE DOWN, KINEDYNE 31000",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00966",
  "name": "STRAP, TIE DOWN, KINEDYNE 31000",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00967",
  "name": "STRAP, TIE DOWN, KINEDYNE 31000",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00968",
  "name": "STRAP, TIE DOWN, KINEDYNE 31000",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00969",
  "name": "STRAP, TIE DOWN, KINEDYNE 802",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00970",
  "name": "STRAP, TIE DOWN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00971",
  "name": "STRAP, TIE DOWN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00972",
  "name": "WRENCH, STRAP, 5 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00973",
  "name": "STRAP, TIE DOWN, BUNDLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00974",
  "name": "STRAP, TIE DOWN, BUNDLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00975",
  "name": "TUBING, FLEXIBLE, SMALL (TYGON)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00976",
  "name": "TUBING, FLEXIBLE, MEDIUM",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00977",
  "name": "TUBING, FLEXIBLE, LARGE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00978",
  "name": "SUPPORT, PENDANT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00979",
  "name": "SUPPORT, PENDANT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00980",
  "name": "REFRACTOMETER, PORTABLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00981",
  "name": "REFRACTOMETER, PORTABLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00982",
  "name": "TEST STRIPS, 6-WAY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00983",
  "name": "TOOL, ETCHING",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00984",
  "name": "WIRE, SAFETY, COIL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00985",
  "name": "WIRE, SAFETY, COIL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00986",
  "name": "LITTER, DISPOSABLE, MULTIUSE (QUIKLITTER)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00987",
  "name": "Proto Socket Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00988",
  "name": "SOCKET, 3/4 IN DRIVE, 2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00989",
  "name": "SOCKET, 3/4 IN DRIVE, 1-7/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00990",
  "name": "SOCKET, 3/4 IN DRIVE, 1-11/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00991",
  "name": "SOCKET, 3/4 IN DRIVE, 1-5/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00992",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00993",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00994",
  "name": "SOCKET, 3/4 IN DRIVE, 1-7/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00995",
  "name": "SOCKET, 3/4 IN DRIVE, 1-3/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00996",
  "name": "SOCKET, 3/4 IN DRIVE, 1-5/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00997",
  "name": "SOCKET, 3/4 IN DRIVE, 1-5/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00998",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-00999",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01000",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01001",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01002",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/4 IN, 6 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01003",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/2 IN, 6 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01004",
  "name": "SOCKET, 3/4 IN DRIVE, 2-1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01005",
  "name": "SOCKET, 3/4 IN DRIVE, 2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01006",
  "name": "SOCKET, 3/4 IN DRIVE, 1-13/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01007",
  "name": "SOCKET, 3/4 IN DRIVE, 1-11/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01008",
  "name": "SOCKET, 3/4 IN DRIVE, 1-5/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01009",
  "name": "SOCKET, 3/4 IN DRIVE, 1-1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01010",
  "name": "SOCKET, 3/4 IN DRIVE, 1-7/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01011",
  "name": "SOCKET, 3/4 IN DRIVE, 1-3/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01012",
  "name": "HANDLE, SLIDING T, SOCKET WRENCH, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01013",
  "name": "HANDLE, SLIDING T, SOCKET WRENCH, 3/4 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01014",
  "name": "HANDLE, SLIDING T, SOCKET WRENCH, 3/4 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01015",
  "name": "HANDLE, SLIDING T, SOCKET WRENCH, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01016",
  "name": "SOCKET, 1 IN DRIVE, 3-1/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01017",
  "name": "SOCKET, 1 IN DRIVE, 3 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01018",
  "name": "SOCKET, 1 IN DRIVE, 2-15/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01019",
  "name": "SOCKET, 1 IN DRIVE, 2-13/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01020",
  "name": "SOCKET, 1 IN DRIVE, 2-3/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01021",
  "name": "SOCKET, 1 IN DRIVE, 2-5/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01022",
  "name": "SOCKET, 1 IN DRIVE, 2-9/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01023",
  "name": "SOCKET, 1 IN DRIVE, 2-1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01024",
  "name": "SOCKET, 1 IN DRIVE, 2-7/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01025",
  "name": "SOCKET, 1 IN DRIVE, 2-3/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01026",
  "name": "SOCKET, 1 IN DRIVE, 2-5/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01027",
  "name": "SOCKET, 1 IN DRIVE, 2-1/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01028",
  "name": "SOCKET, 1 IN DRIVE, 2-3/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01029",
  "name": "SOCKET, 1 IN DRIVE, 2-1/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01030",
  "name": "SOCKET, 1 IN DRIVE, 1-15/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01031",
  "name": "SOCKET, 1 IN DRIVE, 1-7/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01032",
  "name": "SOCKET, 1 IN DRIVE, 1-3/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01033",
  "name": "BRUSH, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01034",
  "name": "BRUSH, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01035",
  "name": "BRUSH, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01036",
  "name": "BRUSH, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01037",
  "name": "VEST, SAFETY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01038",
  "name": "VEST, SAFETY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01039",
  "name": "VEST, SAFETY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01040",
  "name": "HELMET, FLIGHT DECK CREWMAN (CRANIAL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01041",
  "name": "HELMET, FLIGHT DECK CREWMAN (CRANIAL)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01042",
  "name": "Red",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01043",
  "name": "VEST, SAFETY",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01044",
  "name": "WAND, SIGNAL (MARSHALLING)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01045",
  "name": "WRENCH, 1 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01046",
  "name": "WRENCH, 1 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01047",
  "name": "WRENCH, 15/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01048",
  "name": "WRENCH, 7/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01049",
  "name": "WRENCH, ADJUSTABLE, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01050",
  "name": "WRENCH, ADJUSTABLE, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01051",
  "name": "WRENCH, 1-1/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01052",
  "name": "WRENCH, 1-7/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01053",
  "name": "WRENCH, 1-1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01054",
  "name": "BREAKER BAR, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01055",
  "name": "BREAKER BAR, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01056",
  "name": "BREAKER BAR, 3/4 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01057",
  "name": "EXTENSION, SOCKET WRENCH, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01058",
  "name": "WRENCH, RATCHET, 3/4 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01059",
  "name": "WRENCH, RATCHET, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01060",
  "name": "EXTENSION, SOCKET WRENCH, 3/4 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01061",
  "name": "EXTENSION, SOCKET WRENCH, 1 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01062",
  "name": "CLAMP, C, 5-1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01063",
  "name": "CLAMP, C, 9 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01064",
  "name": "CLAMP, C, 9 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01065",
  "name": "CLAMP, C, 10 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01066",
  "name": "WRENCH, LUG, CROSS",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01067",
  "name": "MALLET, WOODEN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01068",
  "name": "MALLET, RUBBER",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01069",
  "name": "HAMMER, HAND",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01070",
  "name": "HAMMER, HAND",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01071",
  "name": "HAMMER, BALL PEEN, 11 IN HANDLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01072",
  "name": "HAMMER, BALL PEEN, 12 IN HANDLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01073",
  "name": "HAMMER, BALL PEEN, 14 IN HANDLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01074",
  "name": "SOCKET, 1/2 IN DRIVE, 1-1/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01075",
  "name": "SOCKET, 1/2 IN DRIVE, 1-1/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01076",
  "name": "SOCKET, 1/2 IN DRIVE, 1-1/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01077",
  "name": "SOCKET, 1/2 IN DRIVE, 1 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01078",
  "name": "SOCKET, 1/2 IN DRIVE, 15/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01079",
  "name": "SOCKET, 3/8 IN DRIVE, 7/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01080",
  "name": "SOCKET, 3/8 IN DRIVE, 13/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01081",
  "name": "SOCKET, 3/8 IN DRIVE, 3/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01082",
  "name": "SOCKET, 1/2 IN DRIVE, 21 MM, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01083",
  "name": "SOCKET, 3/8 IN DRIVE, 17 MM, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01084",
  "name": "SOCKET, 3/8 IN DRIVE, 3/4 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01085",
  "name": "SOCKET, 3/8 IN DRIVE, 13/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01086",
  "name": "SOCKET, 1/2 IN DRIVE, 11/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01087",
  "name": "SOCKET, 3/8 IN DRIVE, 11/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01088",
  "name": "SOCKET, 3/8 IN DRIVE, 5/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01089",
  "name": "SOCKET, 1/2 IN DRIVE, 9/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01090",
  "name": "SOCKET, 3/8 IN DRIVE, 9/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01091",
  "name": "SOCKET, 3/8 IN DRIVE, 1/2 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01092",
  "name": "SOCKET, 3/8 IN DRIVE, 7/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01093",
  "name": "SOCKET, 3/8 IN DRIVE, 7/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01094",
  "name": "SOCKET, 3/8 IN DRIVE, 3/8 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01095",
  "name": "SOCKET, 1/4 IN DRIVE, 5/16 IN, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01096",
  "name": "SOCKET, 3/8 IN DRIVE, 16 MM, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01097",
  "name": "SOCKET, 3/8 IN DRIVE, 14 MM, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01098",
  "name": "SOCKET, 3/8 IN DRIVE, 13 MM, 12 POINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01099",
  "name": "EXTENSION, SOCKET WRENCH, 3/8 IN DRIVE, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01100",
  "name": "EXTENSION, SOCKET WRENCH, 3/8 IN DRIVE, 3 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01101",
  "name": "EXTENSION, SOCKET WRENCH, 3/8 IN DRIVE, 3 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01102",
  "name": "TAPE, THREAD SEAL (TEFLON)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01103",
  "name": "1/2” Drive JS Swivel Socket Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01104",
  "name": "ADAPTER, SOCKET WRENCH, 3/4 IN DRIVE TO 1/2 IN DRIVE (STEPDOWN)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01105",
  "name": "ADAPTER, SOCKET WRENCH, 3/4 IN DRIVE TO 1/2 IN DRIVE (STEPDOWN)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01106",
  "name": "EXTENSION, SOCKET WRENCH, 1/4 IN DRIVE, 1-1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01107",
  "name": "EXTENSION, SOCKET WRENCH, 1/2 IN DRIVE, 2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01108",
  "name": "SOCKET, 1/2 IN DRIVE, 11/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01109",
  "name": "EXTENSION, SOCKET WRENCH, 3/4 IN DRIVE, 3 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01110",
  "name": "KNIFE, UTILITY (BOX CUTTER)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01111",
  "name": "SCRAPER, PAINT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01112",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS), OFFSET (L-SHAPED)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01113",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS), OFFSET (L-SHAPED)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01114",
  "name": "KEY, SOCKET HEAD SCREW, 3/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01115",
  "name": "KEY, SOCKET HEAD SCREW, 7/32 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01116",
  "name": "SCREWDRIVER, FLAT TIP, OFFSET (L-SHAPED)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01117",
  "name": "SCREWDRIVER, FLAT TIP, OFFSET (L-SHAPED)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01118",
  "name": "SCREWDRIVER, FLAT TIP, OFFSET (L-SHAPED)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01119",
  "name": "WRENCH, RATCHET, 1/4 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01120",
  "name": "WRENCH, RATCHET, 3/8 IN DRIVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01121",
  "name": "SCREWDRIVER, FLAT TIP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01122",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01123",
  "name": "SCREWDRIVER, FLAT TIP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01124",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01125",
  "name": "KEY, SOCKET HEAD SCREW, 1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01126",
  "name": "SCREWDRIVER, FLAT TIP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01127",
  "name": "SCREWDRIVER, FLAT TIP",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01128",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS), SMALL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01129",
  "name": "WRENCH, ADJUSTABLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01130",
  "name": "SCREWDRIVER, CROSS TIP (PHILLIPS)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01131",
  "name": "KEY, SOCKET HEAD SCREW, 17 MM",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01132",
  "name": "WRENCH, BENT, 9/16 IN X 9/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01133",
  "name": "WRENCH, DOUBLE END, 5/16 IN X 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01134",
  "name": "WRENCH, DOUBLE END, 3/8 IN X 3/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01135",
  "name": "WRENCH, DOUBLE END, 3/8 IN X 5/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01136",
  "name": "WRENCH, 12 MM",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01137",
  "name": "WRENCH, DOUBLE END, 7/16 IN X 7/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01138",
  "name": "WRENCH, DOUBLE END, 9/16 IN X 9/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01139",
  "name": "WRENCH, DOUBLE END, 5/8 IN X 5/8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01140",
  "name": "WRENCH, DOUBLE END, 11/16 IN X 11/16 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01141",
  "name": "WRENCH, DOUBLE END, 3/4 IN X 3/4 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01142",
  "name": "PUNCH SET, LETTER, A-Z (26)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01143",
  "name": "PUNCH SET, NUMBER, 0-9 (9, 6 SERVES AS 9)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01144",
  "name": "FILE, HAND",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01145",
  "name": "FILE, HAND, TRIANGULAR",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01146",
  "name": "FILE, HAND, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01147",
  "name": "FILE, HAND, CURVED",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01148",
  "name": "FILE, HAND, FLAT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01149",
  "name": "PUNCH, BRASS, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01150",
  "name": "PUNCH, BRASS, 12 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01151",
  "name": "PUNCH, BRASS, 10 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01152",
  "name": "PUNCH, STEEL, POINTED",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01153",
  "name": "CHISEL, COLD, 7 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01154",
  "name": "CHISEL, COLD, 8 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01155",
  "name": "PLIERS, TONGUE AND GROOVE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01156",
  "name": "PLIERS, WIRE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01157",
  "name": "PLIERS, NEEDLE NOSE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01158",
  "name": "PULLER, MECHANICAL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01159",
  "name": "GAUGE, THICKNESS (FEELER)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01160",
  "name": "GAUGE, THICKNESS (FEELER)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01161",
  "name": "GAUGE, THICKNESS (FEELER), LONG",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01162",
  "name": "TOOL, MAGNETIC RETRIEVER, EXTENDIBLE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01163",
  "name": "CUTTER, DIAGONAL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01164",
  "name": "PLIERS, RETAINING RING (O-RING)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01165",
  "name": "BAR, PRY, MINI S, 7-1/2 IN",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01166",
  "name": "FLASHLIGHT",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01167",
  "name": "PLIERS, NEEDLE NOSE",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01168",
  "name": "PLIERS, TONGUE AND GROOVE (ADJUSTABLE)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01169",
  "name": "CUTTER, DIAGONAL",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01170",
  "name": "PANEL, DAY MARKER",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §3; Toolbox_Inventory_950_TB1-TB3.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Tool Control population (etched tools)"
 },
 {
  "id": "ITM-01171",
  "name": "Blue Tanker Bars",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01172",
  "name": "Long Metal Ax",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01173",
  "name": "Long Red Levelers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01174",
  "name": "Pickax",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01175",
  "name": "Flat Shovel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01176",
  "name": "Long Spade",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01177",
  "name": "Short Spade",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01178",
  "name": "2 lb sledgehammer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01179",
  "name": "8 lb sledgehammer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01180",
  "name": "10 lb sledgehammer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01181",
  "name": "14 lb sledgehammer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01182",
  "name": "Great Neck Saw",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01183",
  "name": "Nicholson Saw",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01184",
  "name": "Grey Edge Repair Tool",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01185",
  "name": "Crowbar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01186",
  "name": "Marvin Spike",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01187",
  "name": "Pry bar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01188",
  "name": "Crowbar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01189",
  "name": "Adjustable Pipe/Monkey Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01190",
  "name": "Metal Angle Ruler",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01191",
  "name": "US Army Large Calibrated Instrument",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01192",
  "name": "US Army Calibrated Instrument",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01193",
  "name": "US Army Calibrated Instrument",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01194",
  "name": "US Army Calibrated Instrument",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01195",
  "name": "Armstrong Long Torque Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01196",
  "name": "US Army X-Large Calibrated Instrument",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01197",
  "name": "Armstrong  - US Army XX-Large Calibrated Instrument",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01198",
  "name": "Black Decker Electrical Saw",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01199",
  "name": "Wen Reciprocating Saw",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01200",
  "name": "Snap-On Multimeter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01201",
  "name": "JACK, BOTTLE, 8 TON (U.S. Jack D-51124)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01202",
  "name": "Two Metal Tubes",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01203",
  "name": "Green T-Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01204",
  "name": "Anco Bung Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01205",
  "name": "Blue Grease Gun",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01206",
  "name": "Leaf Blower",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01207",
  "name": "NicoPress Bolt Cutter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01208",
  "name": "Rusted Long Metal Tubes",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01209",
  "name": "1/2” Drive Socket Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01210",
  "name": "Red Long Box",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01211",
  "name": "TCI Vacuum",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01212",
  "name": "Dillon Dynamometer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01213",
  "name": "Green Taillight",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01214",
  "name": "Green Attachment with Wheel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01215",
  "name": "Tape Connector",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01216",
  "name": "Black Cord",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01217",
  "name": "Green Rectangular Trays",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01218",
  "name": "Green U-shaped tray",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01219",
  "name": "Green Plastic Casing",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01220",
  "name": "Walking Wheel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01221",
  "name": "Sheave Shim",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01222",
  "name": "Black Extended Hose",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01223",
  "name": "L300 Package Assembly Toolbox",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01224",
  "name": "Black Milkcrate",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01225",
  "name": "Green Large Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01226",
  "name": "Sea bag of Sandbags",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01227",
  "name": "Sea bag of Day-Marker Panels",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01228",
  "name": "Black roll of cloth",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01229",
  "name": "Ear Pro, Red",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01230",
  "name": "Ear Pro, Tan",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01231",
  "name": "Large Shaded Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01232",
  "name": "Large Clear Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01233",
  "name": "Yellow Clear Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01234",
  "name": "Blue Clear Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01235",
  "name": "Yellow Shaded Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01236",
  "name": "Blue Shaded Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01237",
  "name": "Clear Goggles",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01238",
  "name": "Yellow-marked Black Gloves",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01239",
  "name": "Blue-marked Black Gloves",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01240",
  "name": "Unmarked Black Gloves",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01241",
  "name": "Unpaired Tan Gloves",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §4; Grey_Shelf_Table_Inventory_Count.docx",
  "verificationStatus": "provisional",
  "settledBy": "Physical re-inspection and the nomenclature-resolution pass (plan §6); M31-family candidates check against the WSDC ARN listing first",
  "systemOrKit": "Grey Shelf legacy stock (system unstated per row)"
 },
 {
  "id": "ITM-01242",
  "name": "Crescent H.K. Porter 2690GP Heavy-Duty Steel Strap Cutter, 24 in, 2 in capacity",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01243",
  "name": "Bar-res Metal Band/Strap-cutter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01244",
  "name": "Shipping Room Products Model SSN Steel Strapping Sealer/Crimper, 1-1/4 in",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01245",
  "name": "1-1/4” Signode Strapping Sealer/Crimper",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01246",
  "name": "Acme (Samuel-Acme) C3A6 Steel Strapping Sealer/Crimper, 3/4 in",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01247",
  "name": "3/4” Signode Standard Steel Strapping Sealer/Crimper",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01248",
  "name": "Snell SSE-13 Steel Strap Sealer, Front Action, 1/2 in (13 mm)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01249",
  "name": "5/8” Steel Strap Sealer/Crimper",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01250",
  "name": "YBICO S290 Steel Strapping Tensioner (feedwheel, flat packages)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01251",
  "name": "Signode Model T Feedwheel Tensioner for Steel Strapping",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01252",
  "name": "Midwest Industrial Packaging MIP-1200 Manual Steel Strapping Tensioner (feedwheel, standard duty)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01253",
  "name": "YBICO S291 Steel Strapping Tensioner (feedwheel, nickel-plated)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01254",
  "name": "Steel Strap Tensioner",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01255",
  "name": "Shipping Room Products WT-2 Windlass Steel Banding Tensioner",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §5; Grey_Banding_Tools_Container.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "Banding tools (Grey Banding Tools Container)"
 },
 {
  "id": "ITM-01256",
  "name": "6” Phillips Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01257",
  "name": "9-1/2” Screwdriver Attachment (Phillips, Flathead)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01258",
  "name": "Blue-Point Tan Cleaning Brush",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01259",
  "name": "Red 8” Flathead Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01260",
  "name": "Red 8” Phillips Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01261",
  "name": "Red 10” Flathead Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01262",
  "name": "Red 10” Phillips Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01263",
  "name": "1/2” Drive Socket Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01264",
  "name": "Red 13-1/2” Flathead Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01265",
  "name": "Red Multimeter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01266",
  "name": "Black Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01267",
  "name": "Blue Blue-Point Mini Socket Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01268",
  "name": "Brass 1/4” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01269",
  "name": "Brass 1/2” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01270",
  "name": "Brass 3/4” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01271",
  "name": "Williams 10” 3/16” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01272",
  "name": "8-1/2” 5/16” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01273",
  "name": "7” 3/4” Chisel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01274",
  "name": "Williams 6” 5/16” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01275",
  "name": "Williams 5-3/4” 1/4” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01276",
  "name": "Williams 4-3/4” 1/8” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01277",
  "name": "Williams 5” 3/8” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01278",
  "name": "9-3/4” 1/32” File Rod",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01279",
  "name": "12” 1” Flat File",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01280",
  "name": "12” 5/8” Triangular File",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01281",
  "name": "6” Ruler",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01282",
  "name": "Leatherman Case with Multi-tool",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01283",
  "name": "(Heavy, Fine, Metal) Sawblades and Red Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01284",
  "name": "Tan Blue-Point File Handles",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01285",
  "name": "Tan Blue-Point File Handles",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01286",
  "name": "Blue-Point Steel Gauge",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01287",
  "name": "Blue-Point Adjustable Hook Spanner Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01288",
  "name": "Blue-Point Mirror",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01289",
  "name": "Blue Blue-Point Putty Scrapper",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01290",
  "name": "Red Blue-Point Magnetic Extendible Grabber",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01291",
  "name": "12-count Mini File Set with Red Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01292",
  "name": "16” Prybar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01293",
  "name": "Red 6” Adjustable Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01294",
  "name": "Blue-Point Red Soft-Jaw Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01295",
  "name": "9” Red Adjustable Channel Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01296",
  "name": "8” Red Long-Nose Pliers with Cutter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01297",
  "name": "8” Red Combination Joint Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01298",
  "name": "12” Red Adjustable Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01299",
  "name": "7” Red Diagonal Cutter, Dyke",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01300",
  "name": "10” Curved Jaw Cutter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01301",
  "name": "3/8” 7/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01302",
  "name": "1/2” 9/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01303",
  "name": "5/8” 11/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01304",
  "name": "3/8” 7/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01305",
  "name": "1/2” 9/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01306",
  "name": "5/8” 11/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01307",
  "name": "3/4” 7/8” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01308",
  "name": "Black Stream light",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01309",
  "name": "3/4” 3/4” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01310",
  "name": "11/16” 11/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01311",
  "name": "5/8” 5/8” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01312",
  "name": "9/16” 9/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01313",
  "name": "1/2” 1/2” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01314",
  "name": "7/16” 7/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01315",
  "name": "3/8” 3/8” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01316",
  "name": "Blue-Point 5/16” 5/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01317",
  "name": "9/16” 9/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01318",
  "name": "1/2” 1/2” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01319",
  "name": "7/16” 7/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01320",
  "name": "3/8” 3/8” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01321",
  "name": "11/32” 11/32” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01322",
  "name": "5/16” 5/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01323",
  "name": "1” 1” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01324",
  "name": "15/16” 15/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01325",
  "name": "7/8” 7/8” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01326",
  "name": "13/16” 13/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01327",
  "name": "3/4” 3/4” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01328",
  "name": "11/16” 11/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01329",
  "name": "7mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01330",
  "name": "8mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01331",
  "name": "9mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01332",
  "name": "10mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01333",
  "name": "11mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01334",
  "name": "12mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01335",
  "name": "13mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01336",
  "name": "14mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01337",
  "name": "15mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01338",
  "name": "1/2” 1/2” Half-Moon Box Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01339",
  "name": "5/8” 5/8” Half-Moon Box Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01340",
  "name": "22mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01341",
  "name": "21mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01342",
  "name": "19mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01343",
  "name": "18mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01344",
  "name": "17mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01345",
  "name": "16mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01346",
  "name": "1/2” Drive 15” Breaker Bar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01347",
  "name": "1/2” Drive 11” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01348",
  "name": "1/2” Drive 2-11/16” Ball Universal Joint",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01349",
  "name": "1/2” Drive 5” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01350",
  "name": "1/2” Drive 3-1/2” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01351",
  "name": "1/2” Drive 18-7/8” Speeder Drive Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01352",
  "name": "Blue-Point 16 oz Ball Peen Fiberglass Hammer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01353",
  "name": "1/4” Socket Driver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01354",
  "name": "1/4” Drive 6” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01355",
  "name": "3/8” Drive Swivel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01356",
  "name": "3/8” Drive 3” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01357",
  "name": "1/2” Drive 6” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01358",
  "name": "3/8” Drive Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01359",
  "name": "3/8” Drive 10” Long Handle Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01360",
  "name": "1/4” Drive 2” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01361",
  "name": "1/4” Drive Universal Joint",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01362",
  "name": "1/4” Drive Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01363",
  "name": "1/2” Drive 9/16” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01364",
  "name": "1/2” Drive 1/2” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01365",
  "name": "3/8” Drive 3/8” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01366",
  "name": "3/8” Drive 5/16” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01367",
  "name": "3/8” Drive 7/32” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01368",
  "name": "3/8” Drive 7/32” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01369",
  "name": "3/8” Drive 3/16” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01370",
  "name": "3/8” Drive 5/32” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01371",
  "name": "3/8” Drive T40 Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01372",
  "name": "1/4” Drive T25 Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01373",
  "name": "1/4” Drive T15 Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01374",
  "name": "1/4” Drive 1/2” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01375",
  "name": "1/4” Drive 7/16” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01376",
  "name": "1/4” Drive 3/8” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01377",
  "name": "1/4” Drive 11/32” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01378",
  "name": "1/4” Drive 5/16” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01379",
  "name": "1/4” Drive 9/32” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01380",
  "name": "1/4” Drive 1/4” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01381",
  "name": "1/4” Drive 7/32” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01382",
  "name": "1/4” Drive 3/16” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01383",
  "name": "1/4” Drive Metric 10mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01384",
  "name": "1/4” Drive Metric 8mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01385",
  "name": "1/4” Drive Metric 7mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01386",
  "name": "1/4” Drive Metric 6mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01387",
  "name": "1/4” Drive Metric 5mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01388",
  "name": "1/2” Drive 12-Point 1-1/4” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01389",
  "name": "1/2” Drive 12-Point 1-1/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01390",
  "name": "1/2” Drive 12-Point 1-1/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01391",
  "name": "1/2” Drive 12-Point 1” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01392",
  "name": "1/2” Drive 12-Point 15/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01393",
  "name": "1/2” Drive 12-Point 7/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01394",
  "name": "1/2” Drive 12-Point 13/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01395",
  "name": "1/2” Drive 12-Point 3/4” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01396",
  "name": "1/2” Drive 12-Point 11/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01397",
  "name": "1/2” Drive 12-Point 5/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01398",
  "name": "1/2” Drive 12-Point 9/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01399",
  "name": "1/2” Drive 12-Point 1/2” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01400",
  "name": "1/2” Drive 12-Point 7/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01401",
  "name": "1/2” Drive 12-Point 3/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01402",
  "name": "1/2” Drive 12-Point 10mm Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01403",
  "name": "1/2” Drive 12-Point 3/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01404",
  "name": "1/2” Drive 12-Point 7/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01405",
  "name": "1/2” Drive 12-Point 1/2” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01406",
  "name": "1/2” Drive 12-Point 9/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01407",
  "name": "1/2” Drive 12-Point 5/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01408",
  "name": "1/2” Drive 12-Point 11/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01409",
  "name": "1/2” Drive 12-Point 3/4” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01410",
  "name": "1/2” Drive 12-Point 13/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01411",
  "name": "1/2” Drive 12-Point 7/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01412",
  "name": "1/2” Drive 12-Point 15/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01413",
  "name": "1/2” Drive 12-Point 1” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01414",
  "name": "1/2” Drive 12-Point 1-1/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01415",
  "name": "1/2” Drive 12-Point 1-1/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01416",
  "name": "1/2” Drive 12-Point 1-1/4” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01417",
  "name": "1/2” Drive 12-Point 1-3/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01418",
  "name": "1/2” Drive 12-Point 1-3/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01419",
  "name": "1/2” Drive 12-Point 3/4” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01420",
  "name": "1/2” Drive 12-Point 11/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01421",
  "name": "1/2” Drive 12-Point 5/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01422",
  "name": "1/2” Drive 12-Point 9/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01423",
  "name": "1/2” Drive 12-Point 1/2” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01424",
  "name": "1/2” Drive 12-Point 7/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01425",
  "name": "1/2” Drive 12-Point 24mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01426",
  "name": "1/2” Drive 12-Point 22mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01427",
  "name": "1/2” Drive 12-Point 21mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01428",
  "name": "1/2” Drive 12-Point 19mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01429",
  "name": "1/2” Drive 12-Point 18mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01430",
  "name": "1/2” Drive 12-Point 17mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01431",
  "name": "1/2” Drive 12-Point 16mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01432",
  "name": "1/2” Drive 12-Point 15mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01433",
  "name": "1/2” Drive 12-Point 14mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01434",
  "name": "1/2” Drive 12-Point 13mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01435",
  "name": "1/2” Drive 12-Point 12mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01436",
  "name": "3/8” Drive 12-Point 5/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01437",
  "name": "3/8” Drive 12-Point 3/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01438",
  "name": "3/8” Drive 12-Point 7/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01439",
  "name": "3/8” Drive 12-Point 1/2” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01440",
  "name": "3/8” Drive 12-Point 9/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01441",
  "name": "3/8” Drive 12-Point 5/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01442",
  "name": "3/8” Drive 12-Point 11/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01443",
  "name": "3/8” Drive 12-Point 3/4” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01444",
  "name": "3/8” Drive 12-Point 13/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01445",
  "name": "3/8” Drive 12-Point 7/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01446",
  "name": "3/8” Drive 12-Point 10mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01447",
  "name": "6” Phillips Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01448",
  "name": "9-1/2” Screwdriver Attachment (Phillips, Flathead)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01449",
  "name": "Blue-Point Tan Cleaning Brush",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01450",
  "name": "Red 8” Flathead Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01451",
  "name": "Red 8” Phillips Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01452",
  "name": "Red 10” Flathead Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01453",
  "name": "Red 10” Phillips Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01454",
  "name": "1/2” Drive Socket Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01455",
  "name": "Red 13-1/2” Flathead Screwdriver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01456",
  "name": "Red Multimeter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01457",
  "name": "Black Eye-Pro",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01458",
  "name": "Blue Blue-Point Mini Socket Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01459",
  "name": "Brass 1/4” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01460",
  "name": "Brass 1/2” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01461",
  "name": "Brass 3/4” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01462",
  "name": "Williams 10” 3/16” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01463",
  "name": "8-1/2” 5/16” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01464",
  "name": "7” 3/4” Chisel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01465",
  "name": "Williams 6” 5/16” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01466",
  "name": "Williams 5-3/4” 1/4” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01467",
  "name": "Williams 4-3/4” 1/8” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01468",
  "name": "Williams 5” 3/8” Punch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01469",
  "name": "9-3/4” 1/32” File Rod",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01470",
  "name": "12” 1” Flat File",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01471",
  "name": "12” 5/8” Triangular File",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01472",
  "name": "6” Ruler",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01473",
  "name": "Leatherman Case with Multi-tool",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01474",
  "name": "(Fine, Heavy) Sawblades and Red Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01475",
  "name": "Tan Blue-Point File Handles",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01476",
  "name": "Tan Blue-Point File Handles",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01477",
  "name": "Blue-Point Steel Gauge",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01478",
  "name": "Blue-Point Adjustable Hook Spanner Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01479",
  "name": "Blue-Point Mirror",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01480",
  "name": "Blue Blue-Point Putty Scrapper",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01481",
  "name": "Red Blue-Point Magnetic Extendible Grabber",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01482",
  "name": "12-count Mini File Set with Red Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01483",
  "name": "16” Prybar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01484",
  "name": "Red 6” Adjustable Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01485",
  "name": "Blue-Point Red Soft-Jaw Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01486",
  "name": "9” Red Adjustable Channel Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01487",
  "name": "8” Red Long-Nose Pliers with Cutter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01488",
  "name": "8” Red Combination Joint Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01489",
  "name": "12” Red Adjustable Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01490",
  "name": "7” Red Diagonal Cutter, Dyke",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01491",
  "name": "10” Curved Jaw Cutter",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01492",
  "name": "3/8” 7/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01493",
  "name": "1/2” 9/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01494",
  "name": "5/8” 11/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01495",
  "name": "3/8” 7/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01496",
  "name": "1/2” 9/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01497",
  "name": "5/8” 11/16” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01498",
  "name": "3/4” 7/8” Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01499",
  "name": "Black Stream light",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01500",
  "name": "3/4” 3/4” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01501",
  "name": "11/16” 11/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01502",
  "name": "5/8” 5/8” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01503",
  "name": "9/16” 9/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01504",
  "name": "1/2” 1/2” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01505",
  "name": "7/16” 7/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01506",
  "name": "3/8” 3/8” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01507",
  "name": "Blue-Point 5/16” 5/16” Combo Ratchet Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01508",
  "name": "9/16” 9/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01509",
  "name": "1/2” 1/2” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01510",
  "name": "7/16” 7/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01511",
  "name": "3/8” 3/8” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01512",
  "name": "11/32” 11/32” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01513",
  "name": "5/16” 5/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01514",
  "name": "1” 1” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01515",
  "name": "15/16” 15/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01516",
  "name": "7/8” 7/8” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01517",
  "name": "13/16” 13/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01518",
  "name": "3/4” 3/4” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01519",
  "name": "11/16” 11/16” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01520",
  "name": "7mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01521",
  "name": "8mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01522",
  "name": "9mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01523",
  "name": "10mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01524",
  "name": "11mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01525",
  "name": "12mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01526",
  "name": "13mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01527",
  "name": "14mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01528",
  "name": "15mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01529",
  "name": "1/2” 1/2” Half-Moon Box Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01530",
  "name": "5/8” 5/8” Half-Moon Box Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01531",
  "name": "22mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01532",
  "name": "21mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01533",
  "name": "19mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01534",
  "name": "18mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01535",
  "name": "17mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01536",
  "name": "16mm Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01537",
  "name": "1/2” Drive 15” Breaker Bar",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01538",
  "name": "1/2” Drive 11” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01539",
  "name": "1/2” Drive 2-11/16” Ball Universal Joint",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01540",
  "name": "1/2” Drive 5” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01541",
  "name": "1/2” Drive 3-1/2” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01542",
  "name": "1/2” Drive 18-7/8” Speeder Drive Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01543",
  "name": "Blue-Point 16 oz Ball Peen Fiberglass Hammer",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01544",
  "name": "1/4” Socket Driver",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01545",
  "name": "1/4” Drive 6” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01546",
  "name": "3/8” Drive Swivel",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01547",
  "name": "3/8” Drive 3” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01548",
  "name": "1/2” Drive 6” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01549",
  "name": "3/8” Drive Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01550",
  "name": "3/8” Drive 10” Long Handle Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01551",
  "name": "1/4” Drive 2” Extension",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01552",
  "name": "1/4” Drive Universal Joint",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01553",
  "name": "1/4” Drive Ratchet",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01554",
  "name": "1/2” Drive 9/16” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01555",
  "name": "1/2” Drive 1/2” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01556",
  "name": "3/8” Drive 3/8” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01557",
  "name": "3/8” Drive 5/16” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01558",
  "name": "3/8” Drive 7/32” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01559",
  "name": "3/8” Drive 7/32” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01560",
  "name": "3/8” Drive 3/16” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01561",
  "name": "3/8” Drive 5/32” Hex Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01562",
  "name": "3/8” Drive T40 Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01563",
  "name": "1/4” Drive T25 Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01564",
  "name": "1/4” Drive T15 Bit Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01565",
  "name": "1/4” Drive 1/2” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01566",
  "name": "1/4” Drive 7/16” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01567",
  "name": "1/4” Drive 3/8” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01568",
  "name": "1/4” Drive 11/32” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01569",
  "name": "1/4” Drive 5/16” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01570",
  "name": "1/4” Drive 9/32” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01571",
  "name": "1/4” Drive 1/4” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01572",
  "name": "1/4” Drive 7/32” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01573",
  "name": "1/4” Drive 3/16” 6-Point Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01574",
  "name": "1/4” Drive Metric 10mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01575",
  "name": "1/4” Drive Metric 8mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01576",
  "name": "1/4” Drive Metric 7mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01577",
  "name": "1/4” Drive Metric 6mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01578",
  "name": "1/4” Drive Metric 5mm Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01579",
  "name": "1/2” Drive 12-Point 1-1/4” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01580",
  "name": "1/2” Drive 12-Point 1-1/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01581",
  "name": "1/2” Drive 12-Point 1-1/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01582",
  "name": "1/2” Drive 12-Point 1” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01583",
  "name": "1/2” Drive 12-Point 15/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01584",
  "name": "1/2” Drive 12-Point 7/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01585",
  "name": "1/2” Drive 12-Point 13/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01586",
  "name": "1/2” Drive 12-Point 3/4” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01587",
  "name": "1/2” Drive 12-Point 11/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01588",
  "name": "1/2” Drive 12-Point 5/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01589",
  "name": "1/2” Drive 12-Point 9/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01590",
  "name": "1/2” Drive 12-Point 1/2” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01591",
  "name": "1/2” Drive 12-Point 7/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01592",
  "name": "1/2” Drive 12-Point 3/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01593",
  "name": "1/2” Drive 12-Point 10mm Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01594",
  "name": "1/2” Drive 12-Point 3/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01595",
  "name": "1/2” Drive 12-Point 7/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01596",
  "name": "1/2” Drive 12-Point 1/2” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01597",
  "name": "1/2” Drive 12-Point 9/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01598",
  "name": "1/2” Drive 12-Point 5/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01599",
  "name": "1/2” Drive 12-Point 11/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01600",
  "name": "1/2” Drive 12-Point 3/4” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01601",
  "name": "1/2” Drive 12-Point 13/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01602",
  "name": "1/2” Drive 12-Point 7/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01603",
  "name": "1/2” Drive 12-Point 15/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01604",
  "name": "1/2” Drive 12-Point 1” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01605",
  "name": "1/2” Drive 12-Point 1-1/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01606",
  "name": "1/2” Drive 12-Point 1-1/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01607",
  "name": "1/2” Drive 12-Point 1-1/4” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01608",
  "name": "1/2” Drive 12-Point 1-3/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01609",
  "name": "1/2” Drive 12-Point 1-3/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01610",
  "name": "1/2” Drive 12-Point 3/4” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01611",
  "name": "1/2” Drive 12-Point 11/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01612",
  "name": "1/2” Drive 12-Point 5/8” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01613",
  "name": "1/2” Drive 12-Point 9/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01614",
  "name": "1/2” Drive 12-Point 1/2” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01615",
  "name": "1/2” Drive 12-Point 7/16” Deep Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01616",
  "name": "1/2” Drive 12-Point 24mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01617",
  "name": "1/2” Drive 12-Point 22mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01618",
  "name": "1/2” Drive 12-Point 21mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01619",
  "name": "1/2” Drive 12-Point 19mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01620",
  "name": "1/2” Drive 12-Point 18mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01621",
  "name": "1/2” Drive 12-Point 17mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01622",
  "name": "1/2” Drive 12-Point 16mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01623",
  "name": "1/2” Drive 12-Point 15mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01624",
  "name": "1/2” Drive 12-Point 14mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01625",
  "name": "1/2” Drive 12-Point 13mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01626",
  "name": "1/2” Drive 12-Point 12mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01627",
  "name": "3/8” Drive 12-Point 5/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01628",
  "name": "3/8” Drive 12-Point 3/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01629",
  "name": "3/8” Drive 12-Point 7/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01630",
  "name": "3/8” Drive 12-Point 1/2” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01631",
  "name": "3/8” Drive 12-Point 9/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01632",
  "name": "3/8” Drive 12-Point 5/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01633",
  "name": "3/8” Drive 12-Point 11/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01634",
  "name": "3/8” Drive 12-Point 3/4” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01635",
  "name": "3/8” Drive 12-Point 13/16” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01636",
  "name": "3/8” Drive 12-Point 7/8” Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01637",
  "name": "3/8” Drive 12-Point 10mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01638",
  "name": "Manufacturer's User's Manual and CD",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01639",
  "name": "Dual-Mass Hammer, 17.6-pound",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01640",
  "name": "Vertical Scale, 40-inch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01641",
  "name": "Vertical Scale Upper Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01642",
  "name": "Vertical Scale Foot",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01643",
  "name": "Drive Rods",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01644",
  "name": "Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01645",
  "name": "Wrench, 9/16-inch Open End, Black",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01646",
  "name": "Ball Ended Hex Key 4-inch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01647",
  "name": "L-Shape Screwdriver Flathead, Phillip",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01648",
  "name": "Quick-Connect Pin with Clip",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01649",
  "name": "Hardened Point with Flats",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01650",
  "name": "Cone Adapters with Flats",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01651",
  "name": "3-IN-ONE Oil",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01652",
  "name": "Disposable Cones (Pack of 25)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5301"
 },
 {
  "id": "ITM-01653",
  "name": "Manufacturer's User's Manual and CD",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01654",
  "name": "Dual-Mass Hammer, 17.6-pound",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01655",
  "name": "Vertical Scale, 40-inch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01656",
  "name": "Vertical Scale Upper Attachment",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01657",
  "name": "Vertical Scale Foot",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01658",
  "name": "Drive Rods",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01659",
  "name": "Handle",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01660",
  "name": "Wrench, 9/16-inch Open End, Black",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01661",
  "name": "Ball Ended Hex Key 4-inch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01662",
  "name": "Quick-Connect Pin with Clip",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01663",
  "name": "Hardened Point with Flats",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01664",
  "name": "Cone Adapters with Flats",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01665",
  "name": "3-IN-ONE Oil",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01666",
  "name": "Disposable Cones (Pack of 25)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01667",
  "name": "Blue Masking Tape",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 },
 {
  "id": "ITM-01668",
  "name": "M31 MCEAGS (Marine Corps Expeditionary Arresting Gear System)",
  "basisClass": "documented",
  "sourceRef": "Lane A §1; NAMPSOP 10.31; unit Required Publications list #20-22",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "Arresting gear and aircraft recovery (Lane A cluster 1)"
 },
 {
  "id": "ITM-01670",
  "name": "Fuel filter, Deutz 0117 4696",
  "basisClass": "held",
  "sourceRef": "Lane G §2.9; M31 cross-check register (memory/topics/eaf-m31.md)",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — engine service parts"
 },
 {
  "id": "ITM-01671",
  "name": "Oil filter, Deutz 0117 4416 / 0117 4417",
  "basisClass": "held",
  "sourceRef": "Lane G §2.9; M31 cross-check register",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — engine service parts"
 },
 {
  "id": "ITM-01672",
  "name": "RFD power take-off (Twin Disc)",
  "basisClass": "held",
  "sourceRef": "Lane G §2.12; M31 cross-check register",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — power unit"
 },
 {
  "id": "ITM-01673",
  "name": "Energy absorber, ESCO Water Twister (Model 34/44 family)",
  "basisClass": "held",
  "sourceRef": "Lane G §2.18; M31 cross-check register",
  "verificationStatus": "provisional",
  "settledBy": "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)",
  "systemOrKit": "M31 MCEAGS — energy absorber"
 },
 {
  "id": "ITM-01674",
  "name": "AM-2 airfield landing mat system",
  "basisClass": "documented",
  "sourceRef": "Lane A §2; unit list #24, #2, #3, #7, #11, #13",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 (TMAPS) and 06-IS-0003 EAF Configurations (§1B)",
  "systemOrKit": "AM-2 matting, subgrade, ADR (Lane A cluster 2)"
 },
 {
  "id": "ITM-01675",
  "name": "AM-2 panel, 2 ft x 12 ft",
  "basisClass": "documented",
  "sourceRef": "Lane A §2 / Lane C §1.3; online pass §1.2 (DLA Troop Support, verdict A)",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 (§1B)",
  "systemOrKit": "AM-2 matting — DLA package definition"
 },
 {
  "id": "ITM-01676",
  "name": "AM-2 end frame",
  "basisClass": "documented",
  "sourceRef": "Lane A §2; online pass §1.2 (DLA Troop Support)",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 (§1B)",
  "systemOrKit": "AM-2 matting — DLA package definition"
 },
 {
  "id": "ITM-01677",
  "name": "AM-2 locking bar",
  "basisClass": "documented",
  "sourceRef": "Lane A §2; online pass §1.2 (DLA Troop Support)",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 (§1B)",
  "systemOrKit": "AM-2 matting — DLA package definition"
 },
 {
  "id": "ITM-01678",
  "name": "AM2 matting package F71",
  "basisClass": "documented",
  "sourceRef": "Online pass §1.2 (SAM.gov N6833525R0008, index-grade); Lane C §1.3",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 and the Lakehurst Technical Data Package (§1B)",
  "systemOrKit": "AM-2 matting — Lakehurst packages"
 },
 {
  "id": "ITM-01679",
  "name": "AM2 matting package F72",
  "basisClass": "documented",
  "sourceRef": "Online pass §1.2 (SAM.gov N6833525R0008, index-grade); Lane C §1.3",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 and the Lakehurst Technical Data Package (§1B)",
  "systemOrKit": "AM-2 matting — Lakehurst packages"
 },
 {
  "id": "ITM-01680",
  "name": "AM2 matting package F73",
  "basisClass": "documented",
  "sourceRef": "Online pass §1.2 (SAM.gov N6833525R0008, index-grade); Lane C §1.3",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 and the Lakehurst Technical Data Package (§1B)",
  "systemOrKit": "AM-2 matting — Lakehurst packages"
 },
 {
  "id": "ITM-01681",
  "name": "AM2 matting package F78",
  "basisClass": "documented",
  "sourceRef": "Online pass §1.2 (SAM.gov N6833525R0008, index-grade); Lane C §1.3",
  "verificationStatus": "provisional",
  "settledBy": "51-60A-1 and the Lakehurst Technical Data Package (§1B)",
  "systemOrKit": "AM-2 matting — Lakehurst packages"
 },
 {
  "id": "ITM-01682",
  "name": "Geoprobe direct-push rig (track- or truck-mounted)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01683",
  "name": "Geoprobe Probe Rods (Direct Push Tooling)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01684",
  "name": "Geoprobe Drive Caps and Drive Points (Direct Push Tooling)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01685",
  "name": "Casing (tooling string)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01686",
  "name": "Geoprobe Macro-Core Soil Sampling System",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01687",
  "name": "Geoprobe Sample Liners (Direct Push Tooling)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01688",
  "name": "Geoprobe Cone Penetration Testing (CPT) Tooling",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01689",
  "name": "Hydraulic hoses and seals (wear items)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01690",
  "name": "Engine and hydraulic filters",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01691",
  "name": "Sample caps and containers",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01692",
  "name": "Geoprobe Rod Racks (rig tooling storage)",
  "basisClass": "proxy",
  "sourceRef": "Lane G §2.20 (commercial product family, Geoprobe Systems)",
  "verificationStatus": "provisional",
  "settledBy": "The Geoprobe record: model, configuration, serial from unit inventory or nameplate (§1B)",
  "systemOrKit": "Geoprobe (owner-attested holding, matting/subgrade)"
 },
 {
  "id": "ITM-01693",
  "name": "Expeditionary airfield lighting and marking systems (51-40ABA / 51-50AAA families)",
  "basisClass": "documented",
  "sourceRef": "Lane A §3; unit list #16-19, #28, #30",
  "verificationStatus": "provisional",
  "settledBy": "The lighting-set manuals and the current Required Publications list (§1B)",
  "systemOrKit": "Expeditionary lighting, marking, optical aids (Lane A cluster 3)"
 },
 {
  "id": "ITM-01694",
  "name": "Portable Lighting Set, Heliport",
  "basisClass": "documented",
  "sourceRef": "Lane A §3 (unit list)",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets (§1B)",
  "systemOrKit": "Expeditionary lighting, marking, optical aids (Lane A cluster 3)"
 },
 {
  "id": "ITM-01695",
  "name": "FLOLS (Fresnel Lens Optical Landing System)",
  "basisClass": "documented",
  "sourceRef": "Lane A §3; NAMPSOP 10.31.3.8a",
  "verificationStatus": "provisional",
  "settledBy": "The current Required Publications list and the activity's AESR holdings (§1B)",
  "systemOrKit": "Expeditionary lighting, marking, optical aids (Lane A cluster 3)"
 },
 {
  "id": "ITM-01696",
  "name": "F70 system (NAWCADLKE-DDR-4… maintenance document)",
  "basisClass": "documented",
  "sourceRef": "Lane A §4; unit list #25",
  "verificationStatus": "provisional",
  "settledBy": "The full DDR number and document (unit folder / gated) and the workbook's provenance from the owner (§1B)",
  "systemOrKit": "Soil testing and earthworks (Lane A cluster 4)"
 },
 {
  "id": "ITM-01697",
  "name": "FOD prevention programme equipment (walk-down gear, receptacles, collection)",
  "basisClass": "documented",
  "sourceRef": "Lane A §7; NAMPSOP 10.11",
  "verificationStatus": "provisional",
  "settledBy": "The unit's FOD programme file and walk-down records (§1B)",
  "systemOrKit": "FOD prevention (Lane A cluster 7)"
 },
 {
  "id": "ITM-01698",
  "name": "Runway sweeper (SE, not AMMRL-managed)",
  "basisClass": "documented",
  "sourceRef": "Lane A §7; NAMPSOP 10.17.2.2",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets (§1B)",
  "systemOrKit": "FOD prevention (Lane A cluster 7)"
 },
 {
  "id": "ITM-01699",
  "name": "MATCALS equipment sets",
  "basisClass": "documented",
  "sourceRef": "Lane A §9; NAMPSOP 10.30",
  "verificationStatus": "provisional",
  "settledBy": "Not applicable — another work centre's population",
  "systemOrKit": "MATCALS (Lane A cluster 9 — BOUNDARY)"
 },
 {
  "id": "ITM-01700",
  "name": "F2ME — Family of Foreign Object Damage Mitigation Equipment (SBIR N192-049)",
  "basisClass": "documented",
  "sourceRef": "Lane A (F2ME resolved); online pass §3.6 (Navy SBIR topic N192-049, read in full)",
  "verificationStatus": "provisional",
  "settledBy": "The unit's F2ME programme file or fielding record, if any (§1B)",
  "systemOrKit": "FOD prevention — boundary/acquisition (Lane A, F2ME section)"
 },
 {
  "id": "ITM-01701",
  "name": "Loading, shoring, and configuration-managed EAF asset sets",
  "basisClass": "documented",
  "sourceRef": "Lane A §11; unit list #1, #8, #9, #10, #13",
  "verificationStatus": "provisional",
  "settledBy": "The documents themselves (unit folder only, all Tier D) (§1B)",
  "systemOrKit": "Loading, transport, configuration (Lane A cluster 11)"
 },
 {
  "id": "ITM-01702",
  "name": "BAK-12 arresting gear (analogue system)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §1.1/§2.1 (TO 35E8-2-5-4 IPB verdict A; TO 35E8-2-5-3 verdict A)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue; M31 rows settle from 51-5FAA (§1B)",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01703",
  "name": "E-28 arresting gear (analogue system)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §1.1/§2.2 (NAVAIR 51-5-31 verdict A, NAVAIR Safety page)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01704",
  "name": "MAAS / PortArrest P-IV (analogue system)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §1.1 (Curtiss-Wright / Runway Safe; SAM.gov)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01705",
  "name": "FFM/FRP folded fiberglass matting kit (ADR analogue)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §1.2 (TSPWG manuals verdict A; commercial kit contents, analogue)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue (ADR cluster proxy family, Lane C §4)",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01706",
  "name": "Deutz fuel filter 01174482 (2011-series analogue)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §2.3 (Diesel Parts Direct, read in full)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue; M31 engine identity is publicly unconfirmed (online pass §2.3 caution)",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01707",
  "name": "Deutz air filter 02934587 (2011-series analogue)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §2.3 (Diesel Parts Direct, read in full)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue; M31 engine identity is publicly unconfirmed",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01708",
  "name": "Kessler K-100A Standard Kit (commercial DCP analogue)",
  "basisClass": "proxy",
  "sourceRef": "Online pass §2.4 (kesslerdcp.com, verdict A product PDF)",
  "verificationStatus": "provisional",
  "settledBy": "n/a — analogue; the held DCP population is the SE package + batch-2 counts",
  "systemOrKit": "ANALOGUE (proxy family — never a target-system part)"
 },
 {
  "id": "ITM-01709",
  "name": "Black US-Tape 3.5m Measuring Tape",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01710",
  "name": "Red Saw Blade Pouch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01711",
  "name": "6” Long Nose Locking Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01712",
  "name": "Pro-Hold 13-Count Allen Keys Set",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01713",
  "name": "5/8” 5/8” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01714",
  "name": "9-Count Metric Allen Keys Set",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01715",
  "name": "1/4” Drive To 3/8” Drive Adaptor",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01716",
  "name": "3/8” Drive 12-Point 11mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-2 kit (General Maintenance Toolkit, 'Full Integrity')"
 },
 {
  "id": "ITM-01717",
  "name": "Black US-Tape 3.5m Measuring Tape",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01718",
  "name": "Red Saw Blade Pouch",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01719",
  "name": "6” Long Nose Locking Pliers",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01720",
  "name": "Pro-Hold 13-Count Allen Keys Set",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01721",
  "name": "5/8” 5/8” Combo Wrench",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01722",
  "name": "9-Count Metric Allen Keys Set",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01723",
  "name": "1/4” Drive To 3/8” Drive Adaptor",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01724",
  "name": "3/8” Drive 12-Point 11mm Shallow Socket",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
  "verificationStatus": "provisional",
  "settledBy": "Work-centre Tool Control Manual and container inventories (§1B)",
  "systemOrKit": "GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized')"
 },
 {
  "id": "ITM-01725",
  "name": "Tan Ear-Pro in Cardboard Box",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-01726",
  "name": "Banding Clips in Cardboard Box",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-01727",
  "name": "Sheave Installation Tool",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §2; Supply.docx table 1 (On the Table (spot count))",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "Tool-room loose stock (Supply spot count)"
 },
 {
  "id": "ITM-01728",
  "name": "(blank row at the letter I position)",
  "basisClass": "held",
  "sourceRef": "Lane F batch 2 §7; DCP_Inventory_Sheet.docx (5103 table, blank row between H and J)",
  "verificationStatus": "provisional",
  "settledBy": "Unit inventory sheets and AESR 4790/27A records (§1B)",
  "systemOrKit": "DCP-F83 — physical count, DCP kit 5103"
 }
],
  motor_t: [
 {
  "id": "MT-00001",
  "name": "TRUCK, UTILITY: CARGO/TROOP CARRIER, 1-1/4 TON, 4X4, M998",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10-HR title block (public, May 1999)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series (end item)"
 },
 {
  "id": "MT-00002",
  "name": "TRUCK, CARGO, 7-TON, MK23 (MTVR)",
  "basisClass": "documented",
  "sourceRef": "TM 11240-OD, Section II medium fleet data sheet (public)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 (end item)"
 },
 {
  "id": "MT-00003",
  "name": "SCREW,CAP,HEXAGON HEAD",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00004",
  "name": "WASHER,FLAT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00005",
  "name": "NUT,SELF-LOCKING,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00006",
  "name": "NUT,SELF-LOCKING,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00007",
  "name": "NUT,SELF-LOCKING,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00008",
  "name": "WASHER,FLAT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00009",
  "name": "WASHER,FLAT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00010",
  "name": "ARM,CONTROL,VEHICULAR",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00011",
  "name": "ARM,CONTROL,VEHICULAR",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00012",
  "name": "BUSHING,SLEEVE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00013",
  "name": "PARTS KIT,BALL JOINT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00014",
  "name": "FITTING,LUBRICATION",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00015",
  "name": "NUT,PLAIN,SLOTTED,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00016",
  "name": "RETAINER,BALL JOINT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00017",
  "name": "NUT,SELF-LOCKING,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00018",
  "name": "WASHER,LOCK",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00019",
  "name": "WASHER,KEY",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00020",
  "name": "PIN,STRAIGHT,THREADED",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00021",
  "name": "STEERING WHEEL",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00022",
  "name": "NUT,PLAIN,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00023",
  "name": "HOUSING,STEERING COLUMN",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00024",
  "name": "SUPPORT,STEERING COLUMN",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00025",
  "name": "WASHER,FLAT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00026",
  "name": "SUPPORT,STEERING COLUMN",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00027",
  "name": "NUT,SELF-LOCKING,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00028",
  "name": "FITTING,LUBRICATION",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00029",
  "name": "PROPELLER SHAFT WITH UNIVERSAL JOINT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 169",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00030",
  "name": "RESISTOR,FIXED,WIRE WOUND",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00031",
  "name": "NUT,PLAIN,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00032",
  "name": "CLAMP,HOSE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00033",
  "name": "TUBE,BENT,METALLIC",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00034",
  "name": "SCREW,CAP,HEXAGON HEAD",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00035",
  "name": "GROMMET,NONMETALLIC",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00036",
  "name": "HEATER,VEHICULAR,COMPARTMENT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00037",
  "name": "MOTOR,DIRECT CURRENT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00038",
  "name": "PLATE,MOUNTING",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00039",
  "name": "WASHER,LOCK",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00040",
  "name": "NUT,PLAIN,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00041",
  "name": "IMPELLER,FAN,AXIAL",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00042",
  "name": "NUT,SELF-LOCKING,HEXAGON",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00043",
  "name": "WASHER,FLAT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 333",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00044",
  "name": "GLOW PLUG",
  "basisClass": "documented",
  "sourceRef": "SECO Parts NSN page for 2920-01-188-3863 (FLIS data; cites TM 9-2320-280-24P Fig. 20 item 1)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00045",
  "name": "HUB ASSEMBLY,VEHICULAR",
  "basisClass": "documented",
  "sourceRef": "ABS Defence HMMWV spare parts reference table (federal catalog data)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00046",
  "name": "GENERATOR,ENGINE ACCESSORY",
  "basisClass": "documented",
  "sourceRef": "ABS Defence HMMWV spare parts reference table (federal catalog data)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00047",
  "name": "Support Assembly, B",
  "basisClass": "documented",
  "sourceRef": "ABS Defence HMMWV spare parts reference table (federal catalog data)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — TM 9-2320-280-24P"
 },
 {
  "id": "MT-00048",
  "name": "BEARING,SLEEVE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00049",
  "name": "SETSCREW",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00050",
  "name": "BAG,ASSEMBLY,PAMPHLET",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00051",
  "name": "BAG,TOOL,ENVELOPE TYPE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00052",
  "name": "BINDER,LOOSE-LEAF",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00053",
  "name": "EXTINGUISHER,FIRE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00054",
  "name": "FIRST AID KIT,GENERAL PURPOSE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00055",
  "name": "FOLDER,FILE",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00056",
  "name": "HANDLE,JACK",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00057",
  "name": "JACK,SCISSORS,HAND",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00058",
  "name": "MAX TOOL KIT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00059",
  "name": "CASE,CARRYING",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00060",
  "name": "AX,HAND",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00061",
  "name": "SHOVEL ATTACHMENT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00062",
  "name": "PLIERS,SLIP JOINT",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00063",
  "name": "SCREWDRIVER,CROSS TIP",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00064",
  "name": "SCREWDRIVER,FLAT TIP",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00065",
  "name": "SPREADER BAR ASSEMBLY",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00066",
  "name": "TM 9-2320-280-10 (OPERATOR'S MANUAL, IN PAMPHLET BAG)",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00067",
  "name": "HOSE ASSEMBLY,AIR BREATHING, 6 FT (BII assembly)",
  "basisClass": "documented",
  "sourceRef": "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)"
 },
 {
  "id": "MT-00068",
  "name": "WASHER,FLAT",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00069",
  "name": "SEAL,PLAIN ENCASED",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00070",
  "name": "ADAPTER ASSEMBLY,VALVE",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00071",
  "name": "HOSE ASSEMBLY,NONMETALLIC",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00072",
  "name": "BELT,SAFETY,VEHICULAR",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00073",
  "name": "PROPELLER SHAFT WITH UNIVERSAL JOINT",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00074",
  "name": "ADAPTER,AIR INTAKE",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00075",
  "name": "SPRING,TORSION,SPIRAL",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00076",
  "name": "BALL JOINT",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00077",
  "name": "SPRING,HELICAL,COMPRESSION",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00078",
  "name": "KIT,PARTS,DOOR,VEHICULAR",
  "basisClass": "documented",
  "sourceRef": "SECO Parts MTVR platform listing (NSN + part number pairs; vendor stock not carried)",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00079",
  "name": "DIFFERENTIAL,DRIVING AXLE (REAR LOWER)",
  "basisClass": "proxy",
  "sourceRef": "Marketplace listing aggregate (PicClick) for Oshkosh MK23 parts",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 },
 {
  "id": "MT-00080",
  "name": "KIT,FENDER,INSIDE,VEHICULAR",
  "basisClass": "proxy",
  "sourceRef": "Marketplace listing aggregate (PicClick) for Oshkosh MK23 parts",
  "verificationStatus": "provisional",
  "settledBy": "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
  "systemOrKit": "MTVR MK23/MK25 — repair parts"
 }
],
};
