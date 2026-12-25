/** Served SE checklist templates (OH-08, MA-12): the SE preservation
 * checklists for DCP-F83, VIPIR-L204, and NAN-4, imported as served
 * work-package content in the generator's own data form (sections,
 * typed steps, hold points gated by qualification, warning and
 * caution keys, the inventory appendix). Generated from the
 * se-checklist-generator's data of record; regenerate, never
 * hand-edit. Content hashes are sha256 over the canonical content
 * form checklistSchema.ts produces.
 * The set stands split by template under checklistTemplates/ (one
 * module per template); this module composes it in the standing
 * order. */
import type { ChecklistTemplate } from "./checklistSchema";
import { DCP_F83_TEMPLATE } from "./checklistTemplates/dcpF83";
import { VIPIR_L204_TEMPLATE } from "./checklistTemplates/vipirL204";
import { NAN_4_TEMPLATE } from "./checklistTemplates/nan4";

export const CHECKLIST_TEMPLATES: readonly ChecklistTemplate[] = [
  DCP_F83_TEMPLATE,
  VIPIR_L204_TEMPLATE,
  NAN_4_TEMPLATE,
];
