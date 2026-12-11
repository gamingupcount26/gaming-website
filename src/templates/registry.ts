/**
 * TEMPLATE REGISTRY
 *
 * Add a new template in two steps:
 *   1. Create src/templates/<id>/index.tsx exporting a `BlogTemplate`.
 *   2. Import it here and add it to `templates`.
 *
 * Nothing else in the core application needs to change.
 */
import type { BlogTemplate } from "@/core/contracts";
import { siteConfig } from "@/config/site";
import defaultTemplate from "./default";
import gamerspinasTemplate from "./gamerspinas";
import editorialTemplate from "./editorial";
import modernTemplate from "./modern";
import auroraTemplate from "./aurora";
import noirTemplate from "./noir";
import journalTemplate from "./journal";
import {
  atlasTemplate,
  lumenTemplate,
  harborTemplate,
  slateTemplate,
  monolithTemplate,
} from "./pro";

export const templates: Record<string, BlogTemplate> = {
  default: defaultTemplate,
  gamerspinas: gamerspinasTemplate,
  editorial: editorialTemplate,
  modern: modernTemplate,
  aurora: auroraTemplate,
  noir: noirTemplate,
  journal: journalTemplate,
  atlas: atlasTemplate,
  lumen: lumenTemplate,
  harbor: harborTemplate,
  slate: slateTemplate,
  monolith: monolithTemplate,
};

export const DEFAULT_TEMPLATE_ID = "default";

/** Resolve a template id, always falling back to the default template. */
export function resolveTemplate(id?: string | null): BlogTemplate {
  if (id && templates[id]) return templates[id];
  if (id)
    console.warn(
      `[templates] Unknown template "${id}" — falling back to "${DEFAULT_TEMPLATE_ID}".`,
    );
  return templates[DEFAULT_TEMPLATE_ID];
}

/** The template selected in src/config/site.ts (or ?template= override). */
export function getActiveTemplate(override?: string | null): BlogTemplate {
  return resolveTemplate(override || siteConfig.template);
}

export function listTemplates(): BlogTemplate[] {
  return Object.values(templates);
}
