# Project architecture

- Mount the shared article newsletter dialog in the root layout, keyed by pathname and history entry; every article visit starts a fresh timer without persistent suppression, including back/forward navigation.

- Keep publication visuals in `src/templates/gamerspinas` using the existing BlogTemplate contract so the CMS and routes remain independent.
- Define gaming colors as semantic tokens in `src/styles.css`; scope publication styles with the `gp-` prefix to avoid affecting admin and other templates.
- Keep banner title and crown motion shared in `src/styles.css`, using additive translate/rotate under no-preference reduced-motion rules; this preserves angled lettering, artwork framing and admin isolation.
- Keep demo articles centralized in `src/core/gaming-samples.ts`; only use them for the gaming template when no published content is available, and visibly identify them as samples.
- Resolve the configured site template when no explicit template override exists so hydration preserves the active publication design.
- Preserve the external content client for articles and subscriptions; newsletter RPC returns no subscriber information and requires the owner's SQL setup.
- Keep artwork as CDN asset pointers and never embed the visual reference as a webpage.
- Keep News discovery in the client-safe core/news-discovery module; category choices combine with OR and platform choices combine with OR, with AND between groups, so every article path uses the same rule.
- Preserve applied News search, category/platform selections, sort, and page in /news URL state (old /blogs paths 301-redirect to /news); local checkbox drafts apply only on explicit submission so back/forward restores discoveries.
- Map external CMS view_count/is_featured to publication fields and read platform labels from article tags when no explicit platforms exist, avoiding an unnecessary external schema migration.

- Render the homepage collage at its intrinsic aspect ratio with contain sizing and no negative offsets; keep the desktop hero height tied to the wide artwork, with compact text and a decorative crown, anchoring desktop artwork to the hero section’s right edge independently of the centered text container; stack artwork on mobile so the full composition remains visible.
- Keep review data, score tiers and review discovery in the client-safe `src/core/reviews.ts`; /reviews keeps category, score, search, sort and page in URL state, and the global AutoReveal skips /reviews like /blogs so listing sections never fade out.
- Keep feature stories and their discovery in client-safe `src/core/features.ts`; /features keeps category, search, sort and page in URL state and is skipped by AutoReveal like /reviews.
- Keep esports articles, matches, teams and tournaments in client-safe `src/core/esports.ts`; /esports keeps category, region, search and page in URL state, an empty region means all regions, and AutoReveal skips /esports.
- Keep guides, guide series and their discovery in client-safe `src/core/guides.ts`; /guides keeps category, search, sort and page in URL state ("popular" = likes, "viewed" = views), and AutoReveal reveals sections and cards once on scroll (never fading them back out), so listing pages no longer need exclusions.
- About, Privacy and Terms pages live in `src/templates/gamerspinas/Info.tsx` (styles in `info.css`); the GamersPinas footer About column has no Contact or Write for Us links.
- Site-wide search lives in client-safe `src/core/site-search.ts` and covers News, Reviews, Features, Esports (articles, teams, tournaments) and Guides (guides, series); every search word must start a word in the item.
- Admin CMS: every section is a row in the content database's `blogs` table with `section` (news/reviews/features/esports/guides) and section-only fields in `details` jsonb; `src/core/cms.ts` swaps published rows into each section's sample array in place (root beforeLoad, 60s cache, forced after admin saves) so page helpers stay unchanged. Schema/policies/media bucket live in `gamerspinas_cms_setup.sql`, run by the owner; only `admin` role can write. Use `contentDb` (untyped) for content queries because generated types describe the Cloud schema.

- Keep the SavePHoint wordmark in the shared Brand component, with only PH highlighted; retain existing publication template IDs and gp- styling so rebranding never changes content routing or storage.

- Mount exactly one route-aware Newsletter in the publication Footer, with section-specific copy, so listing and article pages never duplicate forms.
- Preserve Home and News artwork with separate original lettering/crown image layers in BannerLettering; animate layers rather than entire backgrounds so supplied typography stays intact.
- Keep scroll-linked banner motion in the root-mounted HeroScroll, which only writes `--gp-shift` on banner sections; CSS applies it through the `translate` property on wrappers so it never fights the transform-based entrance and float animations.
- The publication header is sticky at the top; anchor targets need a scroll margin at least the header height.
- Keep publication-wide spacing (container width, section padding, grid gaps, card padding) in `src/templates/gamerspinas/spacing.css`, with selectors prefixed by `body` so they win regardless of per-page stylesheet order; page stylesheets share class names (e.g. `gp-features-grid`), so scope layout overrides by parent.
- Keep Features, Esports and Guides article cards tall with two desktop columns and a compact sidebar; secondary tournament, coverage and guide-series grids also use two desktop columns to preserve large artwork.
- Article bodies are stored as HTML written by the Tiptap-based `ArticleBodyEditor`; paste rules (Markdown detection, h1→h2 demotion) live in client-safe `src/core/paste-format.ts`, and public pages render that HTML through `RichBody` / the `gp-rich` class so formatting styles never leak into other article blocks.
- Article pages share ArticleLayout.tsx/article.css: byline, readable gp-rich body and four same-section Trending links.
