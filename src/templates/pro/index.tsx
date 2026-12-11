/**
 * PRO THEME FAMILY — five professional article designs sharing one layout
 * engine (src/templates/pro/Article.tsx) with distinct palettes and structures.
 * Non-article pages reuse the default template.
 */
import defaultTemplate from "@/templates/default";
import type { BlogTemplate } from "@/core/contracts";
import { makeProArticle } from "./Article";

export const atlasTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "atlas",
  name: "Atlas",
  description: "Corporate editorial — split hero, navy/azure palette and a clean reading column.",
  Article: makeProArticle("atlas", "split"),
};

export const lumenTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "lumen",
  name: "Lumen",
  description: "Airy serif essay on warm paper, centered headline and drop-cap opening.",
  Article: makeProArticle("lumen", "centered"),
};

export const harborTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "harbor",
  name: "Harbor",
  description: "Coastal travel look — teal gradient hero, rounded imagery and soft tag pills.",
  Article: makeProArticle("harbor", "centered"),
};

export const slateTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "slate",
  name: "Slate",
  description: "Dense professional report with a sticky contents rail and tight typography.",
  Article: makeProArticle("slate", "sidebar"),
};

export const monolithTemplate: BlogTemplate = {
  ...defaultTemplate,
  id: "monolith",
  name: "Monolith",
  description: "Bold monochrome statement — full-bleed dark cover and uppercase display title.",
  Article: makeProArticle("monolith", "cover"),
};
