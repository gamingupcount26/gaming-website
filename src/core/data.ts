/**
 * CORE DATA LAYER — "What does the website DO?"
 *
 * All Supabase access for public pages lives here. Templates never import
 * this file; routes/hooks call it and pass plain data to templates.
 */
import { supabase, contentDb } from "@/lib/supabase";
import { unpackBlogTheme } from "@/lib/blog-theme-storage";
import { slugify, BUSINESS_CATEGORIES } from "@/lib/utils";
import type { Author, Category, Post } from "./contracts";

import { samplePosts, filterSamplePosts, isSamplePost } from "./gaming-samples";
import { siteConfig } from "@/config/site";

const useGamingSamples = () => siteConfig.template === "gamerspinas";

const LIST_FIELDS =
  "id, title, slug, excerpt, featured_image, category, city, published_at, status, tags, author_name, author_role, author_avatar";

function asPosts(rows: any[] | null | undefined): Post[] {
  return (rows || []).map((row) => {
    const stored = unpackBlogTheme(row.tags);
    return {
      ...row,
      views: row.views ?? row.view_count ?? 0,
      featured: row.featured ?? row.is_featured ?? false,
      tags: stored.visibleTags,
      theme: row.theme ?? stored.theme,
      custom_css: row.custom_css ?? stored.customCss,
    };
  }) as Post[];
}

export function toCategories(posts: Post[]): Category[] {
  const counts = new Map<string, number>();
  for (const p of posts) {
    if (!p.category) continue;
    counts.set(p.category, (counts.get(p.category) || 0) + 1);
  }
  for (const name of (useGamingSamples() ? ["Game Releases", "Updates", "Esports", "Industry", "Reviews", "Guides", "Features"] : BUSINESS_CATEGORIES)) {
    if (!counts.has(name)) counts.set(name, 0);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function toAuthors(posts: Post[]): Author[] {
  const map = new Map<string, Author>();
  for (const p of posts) {
    if (!p.author_name) continue;
    const slug = slugify(p.author_name);
    const existing = map.get(slug);
    if (existing) existing.postCount += 1;
    else
      map.set(slug, {
        name: p.author_name,
        slug,
        role: p.author_role ?? null,
        avatar: p.author_avatar ?? null,
        postCount: 1,
      });
  }
  return Array.from(map.values()).sort((a, b) => b.postCount - a.postCount);
}

export async function getPublishedPosts(limit = 50): Promise<Post[]> {
  const { data } = await contentDb
    .from("blogs")
    .select(useGamingSamples() ? "*" : LIST_FIELDS)
    .eq("status", "published").eq("section", "news")
    .order("published_at", { ascending: false })
    .limit(limit);
  return asPosts(data).length ? asPosts(data) : useGamingSamples() ? samplePosts.slice(0, limit) : [];
}

export async function getHomepageData() {
  const posts = await getPublishedPosts(12);
  const categories = toCategories(posts);
  return {
    featuredPost: posts[0] ?? null,
    latestPosts: posts,
    featuredPosts: posts.slice(0, 8),
    categories,
    stats: {
      articles: posts.length,
      categories: categories.filter((c) => c.count > 0).length,
      authors: toAuthors(posts).length,
    },
  };
}

export async function getBlogListing(params: {
  query?: string;
  category?: string;
  limit?: number;
}) {
  let q = contentDb
    .from("blogs")
    .select(useGamingSamples() ? "*" : LIST_FIELDS)
    .eq("status", "published").eq("section", "news")
    .order("published_at", { ascending: false });

  if (params.category) q = q.eq("category", params.category);
  if (params.query) q = q.or(`title.ilike.%${params.query}%,excerpt.ilike.%${params.query}%`);

  const { data } = await q.limit(params.limit ?? 50);
  if (asPosts(data).length || !useGamingSamples()) return asPosts(data);
  const existing = await getPublishedPosts(1);
  return existing.some(isSamplePost) ? filterSamplePosts(params.query, params.category).slice(0, params.limit ?? 50) : [];
}

export async function getArticle(slug: string): Promise<Post | null> {
  if (useGamingSamples() && slug.startsWith("demo-")) return samplePosts.find(p => p.slug === slug) ?? null;
  const { data } = await contentDb
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published").eq("section", "news")
    .single();
  return asPosts(data ? [data] : [])[0] ?? null;
}

export async function incrementViewCount(blogId: string) {
  if (blogId.startsWith("demo-")) return;
  try {
    await supabase.rpc("increment_view_count", { blog_id: blogId });
  } catch {
    /* view counting is best-effort */
  }
}

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  if (isSamplePost(post)) return samplePosts.filter(p => p.id !== post.id).slice(0, limit);
  const { data: related } = await contentDb
    .from("blogs")
    .select(useGamingSamples() ? "*" : LIST_FIELDS)
    .eq("status", "published").eq("section", "news")
    .eq("category", post.category)
    .neq("id", post.id)
    .limit(limit);

  let suggestions = asPosts(related);
  if (suggestions.length < limit) {
    const { data: latest } = await contentDb
    .from("blogs")
      .select(useGamingSamples() ? "*" : LIST_FIELDS)
      .eq("status", "published").eq("section", "news")
      .neq("id", post.id)
      .order("published_at", { ascending: false })
      .limit(limit * 2);
    const seen = new Set(suggestions.map((b) => b.id));
    for (const b of asPosts(latest)) {
      if (suggestions.length >= limit) break;
      if (!seen.has(b.id)) {
        suggestions = [...suggestions, b];
        seen.add(b.id);
      }
    }
  }
  return suggestions;
}

export async function getCategoryData(categorySlug: string) {
  const all = await getPublishedPosts(200);
  const categories = toCategories(all);
  const category = categories.find((c) => c.slug === categorySlug) ?? null;
  const posts = category ? all.filter((p) => p.category === category.name) : [];
  return { category, posts, categories };
}

export async function getAuthorData(authorSlug: string) {
  const all = await getPublishedPosts(200);
  const author = toAuthors(all).find((a) => a.slug === authorSlug) ?? null;
  const posts = author ? all.filter((p) => slugify(p.author_name || "") === authorSlug) : [];
  return { author, posts };
}

export async function searchPosts(query: string): Promise<Post[]> {
  if (!query.trim()) return [];
  return getBlogListing({ query: query.trim(), limit: 50 });
}

/** Extract a table of contents from rendered article HTML. */
export function extractHeadings(html: string) {
  if (typeof window === "undefined" || !html) return [];
  const doc = new DOMParser().parseFromString(html, "text/html");
  return Array.from(doc.querySelectorAll("h2, h3, h4")).map((el, index) => ({
    id: el.id || `section-${index}`,
    text: el.textContent || "",
    level: Number(el.tagName[1]),
  }));
}
