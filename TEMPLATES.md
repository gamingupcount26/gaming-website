# Templates — developer guide

This app is split into three independent concerns:

| Layer | Question it answers | Location |
| --- | --- | --- |
| **Core** | What does the site *do*? | `src/core/`, `src/lib/`, `src/routes/`, `src/components/` (admin + shared) |
| **Template** | How does the site *look*? | `src/templates/<id>/` |
| **Config** | Who does the site *belong to*? | `src/config/site.ts` |

## 1. How the template contract works

`src/core/contracts.ts` defines the stable interface. A template is a plain
object of React components:

```ts
interface BlogTemplate {
  id: string; name: string; description: string;
  Header: ComponentType;
  Footer: ComponentType;
  Home:     ComponentType<{ data: HomePageData }>;
  Blog:     ComponentType<{ data: BlogPageData }>;
  Article:  ComponentType<{ data: ArticlePageData }>;
  Category: ComponentType<{ data: CategoryPageData }>;
  Author:   ComponentType<{ data: AuthorPageData }>;
  Search:   ComponentType<{ data: SearchPageData }>;
}
```

Routes fetch the data (via `src/core/hooks.ts` → `src/core/data.ts`) and pass it
in. Templates never call Supabase, never handle auth, never define routes.

## 2. Where templates live

```
src/templates/
  registry.ts          <- template registry (edit when adding a template)
  default/             <- current Upcount Online design (fallback)
  editorial/           <- magazine style example
  modern/              <- card-based example
```

## 3. Creating a new template

1. `mkdir src/templates/luxury`
2. Add `index.tsx` exporting a `BlogTemplate` (default export). You may split it
   into `Home.tsx`, `Article.tsx`, etc. — the folder is a self-contained UI package.
3. Optional `styles.css` imported from `index.tsx`; scope rules under a wrapper
   class (`.tpl-luxury`) so templates never collide.

## 4. Interfaces to implement

All eight components above. Page data types are exported from
`@/core/contracts`. Consume the provided handlers (`onQueryChange`,
`onCategoryChange`, `onClearFilters`, `onCopyLink`, `onJumpToHeading`,
`contentRef`, `onContentClick`) rather than reimplementing behaviour.

## 5. Registering a template

`src/templates/registry.ts`:

```ts
import luxuryTemplate from "./luxury";
export const templates = { default: defaultTemplate, editorial: editorialTemplate, modern: modernTemplate, luxury: luxuryTemplate };
```

## 6. Using existing data

Article HTML comes from the admin rich-text editor — render it with
`dangerouslySetInnerHTML` and attach `ref={data.contentRef}` plus
`onClickCapture={data.onContentClick}`; this adds heading ids and forces
external links to open in a new tab.

## 7. Template-specific CSS

Import a local `styles.css` inside the template entry file. Tailwind utilities
are available everywhere; custom CSS should be namespaced.

## 8. Design tokens

`src/config/site.ts → theme` is rendered into CSS variables by
`src/core/theme.tsx` (`--color-primary`, `--font-heading`, `--radius-card`,
`--container-width`, `--spacing-section`, …). Prefer tokens over hardcoded
colors so a client change is a config edit.

## 9. Previewing a template

Visit `/admin/templates` (admin only), or append `?template=<id>` to any public
URL, e.g. `/blogs?template=modern`.

## 10. Switching the active template

Change one value in `src/config/site.ts`:

```ts
template: "editorial",
```

Unknown ids fall back safely to `default`.

## 11. Generating a template with ChatGPT

Paste `TEMPLATE_SPEC.md` plus your design description into ChatGPT and ask for
the template files. Drop them into `src/templates/<id>/` and register them.

## 12. Files a template must NOT modify

`src/core/*`, `src/routes/*`, `src/lib/supabase.ts`, `src/hooks/use-admin.ts`,
`src/components/BlogEditor.tsx`, `src/components/RichTextEditor.tsx`,
`src/components/AdminShell.tsx`, `src/integrations/*`, database SQL.
