import type { Post } from "@/core/contracts";
import { reviews } from "@/core/reviews";
import { features } from "@/core/features";
import { guides, guideSeries } from "@/core/guides";
import { esportsArticles, teams, tournaments } from "@/core/esports";

export const searchSections = ["News", "Reviews", "Features", "Esports", "Guides"] as const;
export type SearchSection = (typeof searchSections)[number];
export type SearchTo =
  | { to: "/news/$slug"; slug: string } | { to: "/reviews/$slug"; slug: string } | { to: "/features/$slug"; slug: string }
  | { to: "/esports/$slug"; slug: string } | { to: "/esports/teams/$slug"; slug: string } | { to: "/esports/tournaments/$slug"; slug: string }
  | { to: "/guides/$slug"; slug: string } | { to: "/guides/series/$slug"; slug: string };
export interface SearchHit { id: string; section: SearchSection; kind: string; title: string; excerpt: string; image: string | null; link: SearchTo; text: string }

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
export const searchTerms = (q: string) => norm(q).split(" ").filter(Boolean);

function catalog(posts: Post[]): SearchHit[] {
  return [
    ...posts.map((p): SearchHit => ({ id: `n-${p.id}`, section: "News", kind: p.category || "News", title: p.title, excerpt: p.excerpt || "", image: p.featured_image || null, link: { to: "/news/$slug", slug: p.slug }, text: `${p.title} ${p.excerpt} ${p.category} ${(p.tags || []).join(" ")}` })),
    ...reviews.map((r): SearchHit => ({ id: `r-${r.id}`, section: "Reviews", kind: `Review · ${r.score.toFixed(1)}`, title: r.title, excerpt: r.excerpt, image: r.featuredImage, link: { to: "/reviews/$slug", slug: r.slug }, text: `${r.title} ${r.excerpt} ${r.platform} ${r.category}` })),
    ...features.map((f): SearchHit => ({ id: `f-${f.id}`, section: "Features", kind: f.category, title: f.title, excerpt: f.excerpt, image: f.featuredImage, link: { to: "/features/$slug", slug: f.slug }, text: `${f.title} ${f.excerpt} ${f.category}` })),
    ...esportsArticles.map((a): SearchHit => ({ id: `e-${a.id}`, section: "Esports", kind: a.category, title: a.title, excerpt: a.excerpt, image: a.featuredImage, link: { to: "/esports/$slug", slug: a.slug }, text: `${a.title} ${a.excerpt} ${a.game} ${a.region} ${a.category}` })),
    ...tournaments.map((t): SearchHit => ({ id: `t-${t.id}`, section: "Esports", kind: "Tournament", title: t.name, excerpt: t.description, image: t.banner, link: { to: "/esports/tournaments/$slug", slug: t.slug }, text: `${t.name} ${t.game} ${t.region} ${t.description}` })),
    ...teams.map((t): SearchHit => ({ id: `tm-${t.id}`, section: "Esports", kind: "Team", title: t.name, excerpt: `${t.region} · Rank #${t.ranking} · ${t.games.join(", ")}`, image: null, link: { to: "/esports/teams/$slug", slug: t.slug }, text: `${t.name} ${t.short} ${t.region} ${t.games.join(" ")}` })),
    ...guides.map((g): SearchHit => ({ id: `g-${g.id}`, section: "Guides", kind: g.category, title: g.title, excerpt: g.excerpt, image: g.featuredImage, link: { to: "/guides/$slug", slug: g.slug }, text: `${g.title} ${g.excerpt} ${g.game} ${g.category}` })),
    ...guideSeries.map((s): SearchHit => ({ id: `gs-${s.slug}`, section: "Guides", kind: "Guide Series", title: `${s.name} Guide Series`, excerpt: s.description, image: s.image, link: { to: "/guides/series/$slug", slug: s.slug }, text: `${s.name} ${s.description}` })),
  ];
}

/** Every search word must start a word in the item (any order); title matches rank first. */
export function searchSite(query: string, posts: Post[]): SearchHit[] {
  const terms = searchTerms(query);
  if (!terms.length) return [];
  return catalog(posts)
    .map((h) => ({ h, title: norm(h.title).split(" "), all: norm(`${h.title} ${h.text}`).split(" ") }))
    .filter((x) => terms.every((t) => x.all.some((w) => w.startsWith(t))))
    .map((x) => ({ h: x.h, score: terms.filter((t) => x.title.some((w) => w.startsWith(t))).length * 10 + (x.title[0]?.startsWith(terms[0]) ? 5 : 0) }))
    .sort((a, b) => b.score - a.score)
    .map((x) => x.h);
}
