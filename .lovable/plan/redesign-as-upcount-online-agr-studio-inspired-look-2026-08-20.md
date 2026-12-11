# Redesign as "Upcount Online" — AGR Studio-inspired look

Keep every existing function (blog list, blog detail, admin auth, dashboard, blog editor/create/edit, Supabase queries). Change only presentation, branding, and copy.

## Visual direction (taken from the reference source)

- Palette: near-black `#0a0a0a` ink, off-white `#f5f5f5` surface, pure white cards, muted slate `rgba(90,98,113,.2)` borders. High-contrast, minimal, no warm/terracotta tones.
- Typography: Inter + Inter Display (loaded via a `<link>` in the root route), tight negative letter-spacing on large headings, small uppercase eyebrow labels with wide tracking.
- Layout language: generous vertical rhythm, max-width ~1200px container, large hero with oversized display heading, pill buttons, thin hairline dividers, subtle hover lifts, rounded-2xl media.
- Accent: keep it monochrome; the logo's blue gradient becomes the single accent color for links/CTAs.

## Branding

- Site name everywhere: **Upcount Online** (header, footer, titles, meta, admin shell).
- Uploaded arrow mark uploaded as a CDN asset, used as the header/footer logo lockup and as `public/favicon.png`.

## Files to change

- `src/styles.css` — replace the cream/terracotta token set with the new monochrome tokens; keep all existing token names so nothing breaks; update `.prose-editor` styles to match.
- `src/routes/__root.tsx` — Inter font `<link>`, new favicon, default meta.
- `src/components/Header.tsx`, `Footer.tsx` — new logo lockup, minimal nav, new brand name.
- `src/routes/index.tsx` — new hero, featured post block, latest-posts grid, CTA band.
- `src/routes/blogs.index.tsx` — editorial index: filter row + clean card grid.
- `src/routes/blogs.$slug.tsx` — article layout: large title, meta row, wide cover, readable measure, related posts.
- `src/components/BlogCard.tsx` — restyled card variants (default / featured / compact) with same props.
- `src/routes/about.tsx`, `contact.tsx`, `auth.tsx` — restyled to match.
- `src/components/AdminShell.tsx` — dark sidebar/topbar admin chrome, new brand.
- `src/routes/admin.dashboard.tsx` — cleaner table/cards, status pills, same data + actions.
- `src/components/BlogEditor.tsx` — restyled form (grouped panels, sticky save bar). Fields, validation, and save logic unchanged.

## Not changing

- Supabase schema, queries, auth/admin role checks, routing structure, slugs.
