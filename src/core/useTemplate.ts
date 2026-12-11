import { useEffect, useState } from "react";
import type { BlogTemplate } from "./contracts";
import { getActiveTemplate, resolveTemplate } from "@/templates/registry";

/**
 * Returns the template to render with.
 *
 * Precedence (highest first):
 *   1. `?template=<id>` URL override (admin/dev preview, client only)
 *   2. `preferredId` — e.g. the per-post theme saved on a blog post
 *   3. The site default from src/config/site.ts
 *
 * Overrides are applied after hydration so SSR output stays stable.
 */
export function useTemplate(preferredId?: string | null): BlogTemplate {
  const [template, setTemplate] = useState<BlogTemplate>(() => getActiveTemplate());

  useEffect(() => {
    const override = new URLSearchParams(window.location.search).get("template");
    setTemplate(override || preferredId ? resolveTemplate(override || preferredId) : getActiveTemplate());
  }, [preferredId]);

  return template;
}
