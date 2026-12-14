/**
 * Content managed from the admin dashboard. Every section (News, Reviews,
 * Features, Esports, Guides) is a row in the `blogs` table with a `section`
 * value; section-only fields live in `details`.
 *
 * ensureCms() loads published rows and, for each section that has any,
 * replaces that section's sample list in place so every existing page helper
 * keeps working unchanged.
 */
import { supabase, contentDb } from "@/lib/supabase";
import { reviews, markLiveREVIEW, type Review, type ReviewCategory } from "@/core/reviews";
import { features, markLiveFEATURE, type Feature, type FeatureCategory } from "@/core/features";
import { esportsArticles, markLiveESPORTS, type EsportsArticle, type EsportsCategory, type EsportsRegion } from "@/core/esports";
import { guides, markLiveGUIDE, type Guide, type GuideCategory } from "@/core/guides";
import type { Post } from "@/core/contracts";
import fallbackImage from "@/assets/gaming-arena.webp.asset.json";

export const cmsSections = [
  { id: "news", label: "News", path: "/news" },
  { id: "reviews", label: "Reviews", path: "/reviews" },
  { id: "features", label: "Features", path: "/features" },
  { id: "esports", label: "Esports", path: "/esports" },
  { id: "guides", label: "Guides", path: "/guides" },
] as const;
export type CmsSection = (typeof cmsSections)[number]["id"];

export interface CmsDetails {
  platform?: string; score?: number; verdict?: string; pros?: string[]; cons?: string[];
  game?: string; region?: string; badge?: string; series?: string; tournament?: string;
  coverage?: boolean; seriesFeature?: boolean; interview?: boolean; readTime?: number; likes?: number; platforms?: string[];
}
export interface CmsRow {
  id: string; section: CmsSection; title: string; slug: string; excerpt: string | null; content: string | null;
  featured_image: string | null; category: string; tags: string[] | null; status: string; is_featured: boolean | null;
  view_count: number | null; author_name: string | null; published_at: string | null; created_at: string | null;
  updated_at: string | null; details: CmsDetails | null;
}

/** Turn stored HTML into plain paragraphs for the sections that render paragraph lists. */
export function htmlToParagraphs(html: string | null): string[] {
  if (!html) return [];
  return html
    .replace(/<\/(p|h[1-6]|li|blockquote)>/gi, "\n\n").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .split(/\n{2,}/).map((s) => s.trim()).filter(Boolean);
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Editor text → HTML: blank lines split paragraphs, "## " starts a heading, "![alt](url)" is an image. */
export function textToHtml(text: string): string {
  return text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const img = b.match(/^!\[(.*?)\]\((https?:\/\/\S+)\)$/);
    if (img) return `<figure><img src="${esc(img[2])}" alt="${esc(img[1])}" loading="lazy"/></figure>`;
    if (b.startsWith("## ")) return `<h2>${esc(b.slice(3))}</h2>`;
    return `<p>${esc(b).replace(/\n/g, "<br/>")}</p>`;
  }).join("\n");
}
export function htmlToText(html: string | null): string {
  if (!html) return "";
  return html
    .replace(/>\s*\n\s*</g, "><")
    .replace(/<figure><img src="([^"]+)" alt="([^"]*)"[^>]*\/?><\/figure>/g, (_m, src, alt) => `![${alt}](${src})\n\n`)
    .replace(/<h2>(.*?)<\/h2>/g, "## $1\n\n").replace(/<br\s*\/?>/g, "\n").replace(/<\/p>\s*/g, "\n\n").replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\n{3,}/g, "\n\n").trim();
}

const readTime = (r: CmsRow) => r.details?.readTime || Math.max(1, Math.ceil((r.content || "").replace(/<[^>]*>/g, " ").split(/\s+/).length / 200));
const date = (r: CmsRow) => r.published_at || r.created_at || new Date().toISOString();
const currentBrand = (text: string) => text.replaceAll("GamersPinas", "SavePHoint");
const common = (r: CmsRow, defaultAuthor = "SavePHoint Staff") => ({
  id: r.id, slug: r.slug, title: currentBrand(r.title), excerpt: currentBrand(r.excerpt || ""), author: !r.author_name || r.author_name === "GamersPinas Staff" ? defaultAuthor : r.author_name,
  publishedAt: date(r), updatedAt: r.updated_at || date(r), readTime: readTime(r), content: htmlToParagraphs(currentBrand(r.content || "")), contentHtml: currentBrand(r.content || ""),
  featured: !!r.is_featured, status: "published" as const, views: r.view_count || 0,
});

export function toReview(r: CmsRow): Review {
  const d = r.details || {}; const score = Number(d.score) || 0;
  return { ...common(r), featuredImage: r.featured_image, category: r.category as ReviewCategory, platform: d.platform || "", score, verdict: d.verdict || r.excerpt || "", pros: d.pros || [], cons: d.cons || [] };
}
export function toFeature(r: CmsRow): Feature {
  const d = r.details || {};
  return { ...common(r), featuredImage: r.featured_image, category: r.category as FeatureCategory, series: !!d.seriesFeature, interview: !!d.interview };
}
export function toEsports(r: CmsRow): EsportsArticle {
  const d = r.details || {};
  return { ...common(r, "SavePHoint Esports Desk"), featuredImage: r.featured_image || fallbackImage.url, category: r.category as EsportsCategory, badge: d.badge || r.category, game: d.game || "", region: (d.region || "Philippines") as EsportsRegion, coverage: !!d.coverage, tournament: d.tournament || undefined };
}
export function toGuide(r: CmsRow): Guide {
  const d = r.details || {};
  return { ...common(r, "SavePHoint Guides Team"), featuredImage: r.featured_image || fallbackImage.url, category: r.category as GuideCategory, game: d.game || "", series: d.series || undefined, likes: d.likes || 0 };
}

/* ---------------- Sample import ---------------- */
// Snapshot the built-in samples at module load, before ensureCms can swap live rows in.
const snap = { reviews: [...reviews], features: [...features], esports: [...esportsArticles], guides: [...guides] };
const paras = (c: string[]) => c.map((t) => `<p>${esc(t)}</p>`).join("\n");
export function sampleRows(news: Post[]) {
  const base = (x: { slug: string; title: string; excerpt: string; featuredImage: string | null; category: string; publishedAt: string; featured: boolean; content: string[]; readTime: number }, section: CmsSection, views: number, details: CmsDetails) => ({
    section, slug: x.slug, title: x.title, excerpt: x.excerpt, content: paras(x.content), featured_image: x.featuredImage, category: x.category,
    status: "published", is_featured: x.featured, view_count: views, author_name: "SavePHoint Staff", published_at: x.publishedAt, details: { ...details, readTime: x.readTime },
  });
  return [
    ...news.map((p) => ({ section: "news", slug: p.slug, title: p.title, excerpt: p.excerpt, content: p.content ?? null, featured_image: p.featured_image, category: p.category, tags: p.tags ?? [],
      status: "published", is_featured: !!p.featured, view_count: p.views ?? 0, author_name: p.author_name || "SavePHoint Staff", published_at: p.published_at, details: { platforms: p.platforms ?? [], readTime: p.read_time } })),
    ...snap.reviews.map((r) => base(r, "reviews", r.views, { platform: r.platform, score: r.score, verdict: r.verdict, pros: r.pros, cons: r.cons })),
    ...snap.features.map((f) => base(f, "features", f.views, { seriesFeature: !!f.series, interview: !!f.interview })),
    ...snap.esports.map((a) => base(a, "esports", 0, { game: a.game, region: a.region, badge: a.badge, tournament: a.tournament, coverage: a.coverage })),
    ...snap.guides.map((g) => base(g, "guides", g.views, { game: g.game, series: g.series, likes: g.likes })),
  ];
}
/** Copy every sample into the content database as editable posts; existing addresses are left untouched. */
export async function importSamples(news: Post[]): Promise<number> {
  const rows = sampleRows(news);
  const { data, error } = await contentDb.from("blogs").upsert(rows, { onConflict: "slug", ignoreDuplicates: true }).select("id");
  if (error) throw new Error(error.message);
  return data?.length ?? 0;
}

let loadedAt = 0;
let pending: Promise<void> | null = null;
const TTL = 60_000;

/** Load published section content once (refreshed every minute, or on demand after an admin save). */
export function ensureCms(force = false): Promise<void> {
  if (!force && Date.now() - loadedAt < TTL) return Promise.resolve();
  if (pending && !force) return pending;
  pending = (async () => {
    try {
      const { data, error } = await contentDb.from("blogs").select("*").eq("status", "published").neq("section", "news").order("published_at", { ascending: false }).limit(500);
      if (error || !data) return;
      const rows = data as unknown as CmsRow[];
      const pick = (s: CmsSection) => rows.filter((r) => r.section === s);
      const swap = <T,>(target: T[], items: T[], live: () => void) => { if (items.length) { target.splice(0, target.length, ...items); live(); } };
      swap(reviews, pick("reviews").map(toReview), markLiveREVIEW);
      swap(features, pick("features").map(toFeature), markLiveFEATURE);
      swap(esportsArticles, pick("esports").map(toEsports), markLiveESPORTS);
      swap(guides, pick("guides").map(toGuide), markLiveGUIDE);
    } catch { /* keep samples when the content service is unreachable */ }
    finally { loadedAt = Date.now(); pending = null; }
  })();
  return pending;
}

/* ---------------- Admin helpers ---------------- */
export const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90);

export async function uploadMedia(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Images must be 10 MB or smaller.");
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(error.message.includes("row-level security") ? "Upload blocked: your account needs admin access." : error.message);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}
