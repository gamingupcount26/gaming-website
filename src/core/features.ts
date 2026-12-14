import hero from "@/assets/feature-rise.webp.asset.json";
import developer from "@/assets/feature-developer.webp.asset.json";
import series from "@/assets/feature-series.webp.asset.json";
import cafe from "@/assets/feature-cafe.webp.asset.json";
import controller from "@/assets/review-controller.webp.asset.json";
import dragon from "@/assets/gaming-dragon.webp.asset.json";
import character from "@/assets/gaming-character.webp.asset.json";
import arena from "@/assets/gaming-arena.webp.asset.json";
import consoleImage from "@/assets/gaming-console.webp.asset.json";

export const featureCategories = ["Industry", "Culture", "Interviews", "Opinion", "Analysis"] as const;
export type FeatureCategory = (typeof featureCategories)[number];
export const featureSorts = [["latest", "Latest"], ["oldest", "Oldest"], ["popular", "Most Popular"]] as const;
export let SAMPLE_FEATURE_NOTE = "Sample feature · placeholder story, not verified reporting";
/** Hide the sample label once real published content replaces the samples. */
export function markLiveFEATURE() { SAMPLE_FEATURE_NOTE = ""; }

export interface Feature {
  id: string; slug: string; title: string; excerpt: string; featuredImage: string | null; category: FeatureCategory;
  author: string; publishedAt: string; updatedAt: string; readTime: number; content: string[]; /** Formatted HTML from the admin editor; shown instead of `content` when present. */ contentHtml?: string;
  featured: boolean; status: "published" | "draft"; views: number; series?: boolean; interview?: boolean;
}
type Seed = [slug: string, title: string, category: FeatureCategory, image: string, date: string, read: number, views: number, excerpt: string, flags?: Partial<Pick<Feature, "featured" | "series" | "interview">>];
const seeds: Seed[] = [
  ["rise-of-the-filipino-gamer", "The Rise of the Filipino Gamer: How Gaming Culture Evolved in the Philippines", "Culture", hero.url, "2025-01-25", 18, 9900, "From internet cafes to global esports stages, we trace the journey of Filipino gamers and the culture that continues to grow.", { featured: true }],
  ["monster-hunter-in-the-philippines", "Monster Hunter in the Philippines: A Lasting Legacy", "Analysis", dragon.url, "2025-01-20", 14, 6200, "Why the hunting series built one of the most loyal co-op communities in the country."],
  ["business-of-esports-in-the-ph", "The Business of Esports in the PH: Growth, Challenges, and What's Next", "Industry", arena.url, "2025-01-18", 16, 7100, "Sponsors, salaries and leagues: a look at what keeps local esports running."],
  ["gaming-and-community", "Gaming and Community: How Online Games Bring Filipinos Together", "Culture", character.url, "2025-01-16", 11, 5800, "Guilds, group chats and barkada nights — the social side of online play."],
  ["are-games-getting-too-expensive", "Are Games Getting Too Expensive? A Filipino Gamer's Take", "Opinion", controller.url, "2025-01-09", 9, 6600, "Rising prices meet local wallets. One writer weighs what's still worth it."],
  ["behind-the-game-filipino-developer", "Behind the Game: A Conversation with a Filipino Game Developer", "Interviews", developer.url, "2025-01-15", 20, 7400, "We sit down with a local developer to talk about their creative process, challenges, and what it takes to build games in the Philippines.", { interview: true }],
  ["the-filipino-esports-story", "The Filipino Esports Story", "Industry", series.url, "2025-01-12", 15, 8100, "A multi-part series on the players, teams and fans who put Philippine esports on the world map.", { series: true }],
  ["why-filipino-gamers-are-going-indie", "Why More Filipino Gamers Are Going Indie", "Culture", cafe.url, "2025-01-07", 12, 4300, "Smaller games, bigger ideas: why indie titles are finding a home here."],
  ["state-of-pc-gaming-ph-2025", "The State of PC Gaming in the Philippines (2025)", "Analysis", consoleImage.url, "2025-01-05", 15, 5200, "Parts prices, internet speeds and what builds Filipino players are choosing."],
  ["inside-local-game-dev-scene", "Inside the Local Game Dev Scene: Studios to Watch", "Industry", cafe.url, "2025-01-03", 14, 4700, "A tour of small studios building the next wave of Filipino-made games."],
  ["mobile-legends-and-the-barkada", "Mobile Legends and the Barkada: Why Mobile Rules Here", "Culture", character.url, "2024-12-28", 10, 6900, "How mobile gaming became the country's shared language."],
  ["talking-shop-with-a-pro-caster", "Talking Shop with a Pro Caster", "Interviews", arena.url, "2024-12-20", 13, 3600, "The voice behind big local matches on preparation, nerves and hype."],
  ["the-case-for-shorter-games", "The Case for Shorter Games", "Opinion", controller.url, "2024-12-15", 8, 3100, "Not every adventure needs to last a hundred hours."],
  ["what-game-prices-tell-us", "What Regional Pricing Tells Us About the Market", "Analysis", consoleImage.url, "2024-12-10", 12, 2900, "A closer look at how publishers price games for Southeast Asia."],
];
export const features: Feature[] = seeds.map(([slug, title, category, image, date, read, views, excerpt, flags], i) => ({
  id: `feature-${i + 1}`, slug, title, excerpt, featuredImage: image, category, author: "SavePHoint Staff",
  publishedAt: `${date}T09:00:00Z`, updatedAt: `${date}T09:00:00Z`, readTime: read, views, status: "published",
  featured: !!flags?.featured, series: !!flags?.series, interview: !!flags?.interview,
  content: [excerpt, "This is a sample long-form feature for the SavePHoint Features section. It shows how introductions, body text and related stories will appear once your editors publish real pieces.", "Replace this placeholder with reported, verified writing before presenting it to readers as fact."],
}));

const published = () => features.filter((f) => f.status === "published");
export const findFeature = (slug: string) => published().find((f) => f.slug === slug);
export const leadFeature = () => published().find((f) => f.featured) ?? published()[0];
export const seriesFeature = () => published().find((f) => f.series);
export const interviewFeature = () => published().find((f) => f.interview);
export const editorsPicks = () => published().filter((f) => !f.featured && !f.series && !f.interview).sort((a, b) => b.views - a.views).slice(0, 3);
export function relatedFeatures(f: Feature, n = 3) {
  const o = published().filter((x) => x.id !== f.id);
  return [...o.filter((x) => x.category === f.category), ...o.filter((x) => x.category !== f.category)].slice(0, n);
}
export function discoverFeatures(list: Feature[], query: { category?: string; sort?: string; q?: string; page?: number; perPage?: number } = {}) {
  const q = (query.q ?? "").trim().toLowerCase(), perPage = query.perPage ?? 5;
  const t = (f: Feature) => Date.parse(f.publishedAt);
  const sorters: Record<string, (a: Feature, b: Feature) => number> = { latest: (a, b) => t(b) - t(a), oldest: (a, b) => t(a) - t(b), popular: (a, b) => b.views - a.views };
  const all = list.filter((f) => f.status === "published" && (!query.category || f.category === query.category) && (!q || `${f.title} ${f.excerpt} ${f.category}`.toLowerCase().includes(q)))
    .sort(sorters[query.sort ?? "latest"] ?? sorters.latest);
  const pages = Math.max(1, Math.ceil(all.length / perPage)), page = Math.min(Math.max(1, Math.floor(query.page ?? 1)), pages);
  return { all, total: all.length, pages, page, items: all.slice((page - 1) * perPage, page * perPage) };
}
