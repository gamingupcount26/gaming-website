/**
 * TEMPLATE CONTRACT — the stable interface between the CORE APPLICATION
 * (data, auth, routing, business logic) and the UI TEMPLATES.
 *
 * Templates receive these structures as props. They must never fetch data,
 * talk to the database, or contain business logic.
 *
 * These types are derived from the existing `blogs` table.
 */
import type { ComponentType } from "react";

/* ------------------------------------------------------------------ */
/* Domain models                                                       */
/* ------------------------------------------------------------------ */

export interface Faq {
  question: string;
  answer: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  /** HTML string produced by the admin rich-text editor. Article page only. */
  content?: string | null;
  featured_image: string | null;
  category: string;
  city?: string | null;
  tags?: string[] | null;
  status: string;
  published_at: string;
  views?: number | null;
  platforms?: string[];
  updated_at?: string | null;
  read_time?: number;
  featured?: boolean;
  author_name?: string | null;
  author_role?: string | null;
  author_avatar?: string | null;
  faqs?: Faq[] | null;
  /** Per-post template id. Empty/null = use the site-wide template. */
  theme?: string | null;
  /** Raw CSS pasted in the editor, injected when this post renders. */
  custom_css?: string | null;
}

export interface Category {
  /** Display name, e.g. "Operations" — also the value stored on a post. */
  name: string;
  /** URL-safe form used by /category/$slug. */
  slug: string;
  /** Number of published posts in the category (0 when unknown). */
  count: number;
}

export interface Author {
  name: string;
  slug: string;
  role: string | null;
  avatar: string | null;
  postCount: number;
}

export interface Heading {
  id: string;
  text: string;
  level: number;
}

/* ------------------------------------------------------------------ */
/* Page data contracts                                                 */
/* ------------------------------------------------------------------ */

export interface AsyncState {
  loading: boolean;
  error?: string | null;
}

export interface HomePageData extends AsyncState {
  featuredPost: Post | null;
  latestPosts: Post[];
  featuredPosts: Post[];
  categories: Category[];
  stats: { articles: number; categories: number; authors: number };
}

export interface BlogPageData extends AsyncState {
  posts: Post[];
  categories: Category[];
  /** Current search query from the URL. */
  query: string;
  /** Current category filter from the URL (display name, "" = all). */
  activeCategory: string;
  /** Core-provided handlers — templates only call them. */
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onClearFilters: () => void;
}

export interface ArticlePageData extends AsyncState {
  post: Post | null;
  relatedPosts: Post[];
  headings: Heading[];
  /** Attach to the element that renders `post.content` (ids + safe links). */
  contentRef: (node: HTMLElement | null) => void;
  /** Click handler for the rendered article body (external links → new tab). */
  onContentClick: (event: React.MouseEvent<HTMLElement>) => void;
  onCopyLink: () => void;
  onJumpToHeading: (id: string) => void;
}

export interface CategoryPageData extends AsyncState {
  category: Category | null;
  posts: Post[];
  categories: Category[];
}

export interface AuthorPageData extends AsyncState {
  author: Author | null;
  posts: Post[];
}

export interface SearchPageData extends AsyncState {
  query: string;
  results: Post[];
  onQueryChange: (query: string) => void;
}

/* ------------------------------------------------------------------ */
/* Template shape                                                      */
/* ------------------------------------------------------------------ */

export interface BlogTemplate {
  id: string;
  name: string;
  description: string;
  Header: ComponentType;
  Footer: ComponentType;
  Home: ComponentType<{ data: HomePageData }>;
  Blog: ComponentType<{ data: BlogPageData }>;
  Article: ComponentType<{ data: ArticlePageData }>;
  Category: ComponentType<{ data: CategoryPageData }>;
  Author: ComponentType<{ data: AuthorPageData }>;
  Search: ComponentType<{ data: SearchPageData }>;
}
