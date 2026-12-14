import samurai from "@/assets/review-samurai.webp.asset.json";
import wukong from "@/assets/review-wukong.webp.asset.json";
import controller from "@/assets/review-controller.webp.asset.json";
import keyboard from "@/assets/review-keyboard.webp.asset.json";
import dragon from "@/assets/gaming-dragon.webp.asset.json";
import character from "@/assets/gaming-character.webp.asset.json";
import consoleImage from "@/assets/gaming-console.webp.asset.json";
import arena from "@/assets/gaming-arena.webp.asset.json";
import gamer from "@/assets/news-gamer.webp.asset.json";

export const reviewCategories = ["Games", "Hardware", "Accessories", "Peripherals"] as const;
export type ReviewCategory = (typeof reviewCategories)[number];
export const reviewSorts = [
  ["latest", "Latest"], ["oldest", "Oldest"], ["highest", "Highest Rated"], ["lowest", "Lowest Rated"], ["popular", "Most Popular"],
] as const;
export const scoreTiers = [
  { min: 9.5, max: 10, label: "Masterpiece", range: "9.5–10" },
  { min: 9.0, max: 9.4, label: "Outstanding", range: "9.0–9.4" },
  { min: 8.0, max: 8.9, label: "Great", range: "8.0–8.9" },
  { min: 7.0, max: 7.9, label: "Good", range: "7.0–7.9" },
  { min: 6.0, max: 6.9, label: "Fair", range: "6.0–6.9" },
  { min: 0, max: 5.9, label: "Not Recommended", range: "Below 6.0" },
] as const;
export function scoreLabel(score: number) {
  return (scoreTiers.find((t) => score >= t.min) ?? scoreTiers[scoreTiers.length - 1]).label;
}

export interface Review {
  id: string; slug: string; title: string; excerpt: string; featuredImage: string | null;
  category: ReviewCategory; platform: string; author: string; publishedAt: string; updatedAt: string;
  score: number; verdict: string; pros: string[]; cons: string[]; content: string[]; /** Formatted HTML from the admin editor; shown instead of `content` when present. */ contentHtml?: string;
  readTime: number; featured: boolean; status: "published" | "draft"; views: number;
}

type Seed = [slug: string, title: string, category: ReviewCategory, platform: string, image: string, score: number, date: string, read: number, views: number, excerpt: string, pros: string[], cons: string[]];
const seeds: Seed[] = [
  ["black-myth-wukong", "Black Myth: Wukong Review: A Stunning Action Epic Rooted in Chinese Mythology", "Games", "PC, PS5", wukong.url, 9.6, "2024-12-10", 16, 9800, "A visually spectacular and fiercely challenging action RPG that lives up to the hype, with undeniable style and substance.", ["Breathtaking boss design", "Fluid, weighty combat", "Gorgeous mythological world"], ["Uneven difficulty spikes", "Invisible walls in early chapters"]],
  ["ghost-of-tsushima-directors-cut-pc", "Ghost of Tsushima Director's Cut (PC) Review", "Games", "PC", samurai.url, 9.5, "2024-12-08", 12, 8400, "An already beautiful samurai epic finds an excellent new home on PC.", ["Superb PC port", "Striking art direction", "Iki Island expansion included"], ["Familiar open-world structure"]],
  ["final-fantasy-vii-rebirth", "Final Fantasy VII Rebirth Review", "Games", "PS5", arena.url, 9.4, "2024-12-05", 14, 7900, "A sprawling, heartfelt middle chapter that expands the world without losing its characters.", ["Huge, lively open zones", "Excellent party combat", "Memorable character moments"], ["Some padded side content", "Mini-game overload"]],
  ["razer-huntsman-v3-pro", "Razer Huntsman V3 Pro Review", "Peripherals", "PC", keyboard.url, 9.2, "2024-12-03", 9, 5600, "Adjustable analog switches make this one of the fastest competitive keyboards around.", ["Adjustable actuation", "Premium build", "Rapid-trigger mode"], ["Expensive", "Bulky wrist rest"]],
  ["logitech-g-pro-x-superlight-2", "Logitech G Pro X Superlight 2 Review", "Peripherals", "PC", keyboard.url, 9.1, "2024-11-26", 8, 5100, "A featherweight esports mouse that refines a proven formula.", ["Extremely light", "Excellent sensor", "Long battery life"], ["No onboard profiles button", "Pricey"]],
  ["monster-hunter-wilds", "Monster Hunter Wilds Review", "Games", "PC, PS5, Xbox", dragon.url, 9.0, "2024-11-30", 13, 9200, "The series' most seamless hunts yet, with a living world built for co-op.", ["Seamless open environments", "Satisfying weapon variety", "Great co-op flow"], ["Demanding PC requirements"]],
  ["ps5-dualsense-edge", "PS5 DualSense Edge Review", "Accessories", "PS5", controller.url, 8.8, "2024-11-28", 10, 6100, "A genuinely pro-grade controller held back mainly by its battery life.", ["Swappable sticks", "Back paddles", "On-the-fly profiles"], ["Short battery life", "High price"]],
  ["zenless-zone-zero", "Zenless Zone Zero Review", "Games", "PC, PS5, Mobile", character.url, 8.7, "2024-11-24", 11, 6900, "Stylish, fast combat and a strong urban vibe make this a standout free-to-play action game.", ["Slick combat", "Great character style", "Runs well on mobile"], ["Gacha monetisation", "Slow story pacing"]],
  ["rog-zephyrus-g16", "ROG Zephyrus G16 Review", "Hardware", "PC", consoleImage.url, 8.5, "2024-11-20", 10, 4200, "A slim gaming laptop with a superb OLED display and plenty of power.", ["Excellent OLED screen", "Thin and light", "Strong performance"], ["Runs warm", "Limited ports"]],
  ["steelseries-arctis-nova-pro", "SteelSeries Arctis Nova Pro Wireless Review", "Accessories", "PC, PS5", gamer.url, 8.3, "2024-11-15", 9, 3900, "Rich sound and hot-swappable batteries make for a premium all-day headset.", ["Hot-swap batteries", "Detailed audio", "Comfortable"], ["Expensive", "Software is busy"]],
  ["ps5-pro", "PS5 Pro Review", "Hardware", "PS5", consoleImage.url, 7.8, "2024-11-10", 12, 7300, "A noticeable visual upgrade that's best for players who care most about fidelity.", ["Sharper image quality", "Better performance modes"], ["High price", "No disc drive included"]],
  ["skull-and-bones", "Skull and Bones Review", "Games", "PC, PS5, Xbox", arena.url, 5.9, "2024-11-02", 9, 2600, "Ship combat is fun in bursts, but the rest of the pirate fantasy feels thin.", ["Fun naval battles", "Good ship customisation"], ["Repetitive missions", "Little to do on land"]],
];

export let SAMPLE_REVIEW_NOTE = "Sample review · scores and text are placeholders, not a verified SavePHoint verdict";
/** Hide the sample label once real published content replaces the samples. */
export function markLiveREVIEW() { SAMPLE_REVIEW_NOTE = ""; }
export const reviews: Review[] = seeds.map(([slug, title, category, platform, image, score, date, read, views, excerpt, pros, cons], i) => ({
  id: `review-${i + 1}`, slug, title, excerpt, featuredImage: image, category, platform, author: "SavePHoint Staff",
  publishedAt: `${date}T09:00:00Z`, updatedAt: `${date}T09:00:00Z`, score, readTime: read, views,
  verdict: `${scoreLabel(score)}. ${excerpt}`, pros, cons, featured: i === 0, status: "published",
  content: [
    `${title.replace(/ Review.*$/, "")} arrives with plenty of expectations, and this sample review walks through what matters most to Filipino players on ${platform}.`,
    "We look at moment-to-moment play, performance, value for money in the Philippines, and how well it holds up after many hours.",
    "This is placeholder copy for the SavePHoint Reviews system. Replace it with your editor's full review once published.",
  ],
}));

export function publishedReviews(list: Review[] = reviews) { return list.filter((r) => r.status === "published"); }
export function findReview(slug: string, list: Review[] = reviews) { return publishedReviews(list).find((r) => r.slug === slug); }
export function featuredReview(list: Review[] = reviews) { const p = publishedReviews(list); return p.find((r) => r.featured) ?? p[0]; }
export function relatedReviews(review: Review, n = 3, list: Review[] = reviews) {
  const others = publishedReviews(list).filter((r) => r.id !== review.id);
  return [...others.filter((r) => r.category === review.category), ...others.filter((r) => r.category !== review.category)].slice(0, n);
}

export interface ReviewQuery { category?: string; sort?: string; q?: string; min?: number; page?: number; perPage?: number }
export function discoverReviews(list: Review[], query: ReviewQuery = {}) {
  const q = (query.q ?? "").trim().toLowerCase();
  const perPage = query.perPage ?? 6;
  let all = publishedReviews(list).filter((r) =>
    (!query.category || r.category === query.category) &&
    (query.min === undefined || r.score >= query.min) &&
    (!q || `${r.title} ${r.excerpt} ${r.platform} ${r.category}`.toLowerCase().includes(q)));
  const time = (r: Review) => Date.parse(r.publishedAt);
  const sorters: Record<string, (a: Review, b: Review) => number> = {
    latest: (a, b) => time(b) - time(a), oldest: (a, b) => time(a) - time(b),
    highest: (a, b) => b.score - a.score, lowest: (a, b) => a.score - b.score, popular: (a, b) => b.views - a.views,
  };
  all = [...all].sort(sorters[query.sort ?? "latest"] ?? sorters.latest);
  const pages = Math.max(1, Math.ceil(all.length / perPage));
  const page = Math.min(Math.max(1, Math.floor(query.page ?? 1)), pages);
  return { all, total: all.length, pages, page, reviews: all.slice((page - 1) * perPage, page * perPage) };
}
