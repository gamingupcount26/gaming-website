# TEMPLATE_SPEC.md — specification for generating a new UI template

Give this file to an LLM together with your design description. It must return
only presentation-layer files for `src/templates/<id>/`.

## Stack

React 19 + TypeScript, TanStack Router (`@tanstack/react-router`), Tailwind CSS v4,
lucide-react icons. Navigation uses `<Link to="..." params={{...}}>`, never `<a href>`
for internal routes.

## Required export

`src/templates/<id>/index.tsx` must default-export an object of this type
(imported from `@/core/contracts`):

```ts
interface BlogTemplate {
  id: string;
  name: string;
  description: string;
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

## Available data (from `@/core/contracts`)

```ts
interface Post {
  id: string; title: string; slug: string; excerpt: string;
  content?: string | null;          // article page only, HTML
  featured_image: string | null; category: string; city?: string | null;
  tags?: string[] | null; status: string; published_at: string; views?: number | null;
  author_name?: string | null; author_role?: string | null; author_avatar?: string | null;
  faqs?: { question: string; answer: string }[] | null;
}
interface Category { name: string; slug: string; count: number }
interface Author { name: string; slug: string; role: string | null; avatar: string | null; postCount: number }
interface Heading { id: string; text: string; level: number }

interface HomePageData     { loading: boolean; featuredPost: Post | null; latestPosts: Post[]; featuredPosts: Post[]; categories: Category[]; stats: { articles: number; categories: number; authors: number } }
interface BlogPageData     { loading: boolean; posts: Post[]; categories: Category[]; query: string; activeCategory: string; onQueryChange(q: string): void; onCategoryChange(c: string): void; onClearFilters(): void }
interface ArticlePageData  { loading: boolean; post: Post | null; relatedPosts: Post[]; headings: Heading[]; contentRef(node: HTMLElement | null): void; onContentClick(e: React.MouseEvent<HTMLElement>): void; onCopyLink(): void; onJumpToHeading(id: string): void }
interface CategoryPageData { loading: boolean; category: Category | null; posts: Post[]; categories: Category[] }
interface AuthorPageData   { loading: boolean; author: Author | null; posts: Post[] }
interface SearchPageData   { loading: boolean; query: string; results: Post[]; onQueryChange(q: string): void }
```

## Branding (from `@/config/site`)

`siteConfig.name`, `.tagline`, `.description`, `.logo`, `.favicon`,
`.contactEmail`, `.socialLinks`, `.navigation`, `.footerNavigation`, `.theme`.
Never hardcode the client name or logo path.

## Routes a template may link to

`/`, `/blogs`, `/blogs/$slug`, `/category/$slug`, `/author/$slug`, `/search`,
`/about`, `/contact`.

## Expected files

```
src/templates/<id>/
  index.tsx      (required, default export BlogTemplate)
  styles.css     (optional, scoped under .tpl-<id>)
  any additional presentational components
```

## Styling conventions

- Tailwind utility classes plus design tokens: `var(--color-primary)`,
  `var(--font-heading)`, `var(--radius-card)`, `var(--container-width)`,
  `var(--spacing-section)`.
- Use semantic classes already present: `bg-background`, `text-foreground`,
  `text-muted-foreground`, `border-border`, `bg-muted`.
- No hardcoded hex colors, no `text-white` / `bg-black`.
- Scope custom CSS under a single wrapper class.

## Article HTML rules

Render `post.content` with `dangerouslySetInnerHTML`, add
`ref={data.contentRef}` and `onClickCapture={data.onContentClick}`, and keep the
`prose-editor` class so editor styles (images, videos, FAQ blocks, TOC) apply.

## Responsive requirements

Must work at 360px, 768px and 1440px. Mobile navigation must be reachable.

## Accessibility requirements

Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page,
correct heading order, `alt` text, labelled inputs, visible focus states,
keyboard-operable buttons, sufficient contrast.

## Restrictions — do NOT

- fetch data, import `@/lib/supabase`, `@/core/data`, or any `*.server` module
- define routes, `createFileRoute`, `head()` metadata, or auth logic
- modify `src/core/*`, `src/routes/*`, `src/config/site.ts` structure, admin
  components, or the database
- add heavy dependencies
- store or execute code from the database
