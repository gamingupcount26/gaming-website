# Project architecture

- Keep publication visuals in `src/templates/gamerspinas` using the existing BlogTemplate contract so the CMS and routes remain independent.
- Define gaming colors as semantic tokens in `src/styles.css`; scope publication styles with the `gp-` prefix to avoid affecting admin and other templates.
- Keep demo articles centralized in `src/core/gaming-samples.ts`; only use them for the gaming template when no published content is available, and visibly identify them as samples.
- Resolve the configured site template when no explicit template override exists so hydration preserves the active publication design.
- Preserve the external content client for articles and subscriptions; newsletter RPC returns no subscriber information and requires the owner's SQL setup.
- Keep artwork as CDN asset pointers and never embed the visual reference as a webpage.
