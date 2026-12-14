import hunter from "@/assets/guide-hunter.webp.asset.json";
import anime from "@/assets/guide-anime.webp.asset.json";
import tactical from "@/assets/guide-tactical.webp.asset.json";
import ruin from "@/assets/guide-ruin.webp.asset.json";
import gpu from "@/assets/guide-gpu.webp.asset.json";
import soldier from "@/assets/guide-soldier.webp.asset.json";
import character from "@/assets/gaming-character.webp.asset.json";
import consoleImage from "@/assets/gaming-console.webp.asset.json";

export const guideCategories = ["Game Guides", "Walkthroughs", "Builds", "Tips & Tricks", "Hardware Guides"] as const;
export type GuideCategory = (typeof guideCategories)[number];
export const guideCategoryText: Record<GuideCategory, string> = {
  "Game Guides": "In-depth guides for popular games.", Walkthroughs: "Step-by-step progress and story guides.",
  Builds: "Optimal setups, loadouts, and characters.", "Tips & Tricks": "Quick tips to improve your gameplay.", "Hardware Guides": "Buying guides, setup tips, and more.",
};
export const guideSorts = [["latest", "Latest"], ["oldest", "Oldest"], ["popular", "Most Popular"], ["viewed", "Most Viewed"]] as const;
export let SAMPLE_GUIDE_NOTE = "Sample guide · placeholder content, not a verified walkthrough";
/** Hide the sample label once real published content replaces the samples. */
export function markLiveGUIDE() { SAMPLE_GUIDE_NOTE = ""; }

export interface Guide {
  id: string; slug: string; title: string; excerpt: string; featuredImage: string; category: GuideCategory; game: string;
  series?: string; author: string; publishedAt: string; readTime: number; content: string[]; /** Formatted HTML from the admin editor; shown instead of `content` when present. */ contentHtml?: string; featured: boolean;
  status: "published" | "draft"; views: number; likes: number;
}
export interface GuideSeries { slug: string; name: string; image: string; description: string }
export const guideSeries: GuideSeries[] = [
  { slug: "monster-hunter-wilds", name: "Monster Hunter Wilds", image: hunter.url, description: "Weapons, monsters and progression — sample guide series." },
  { slug: "valorant", name: "Valorant", image: tactical.url, description: "Agents, maps and ranked tips — sample guide series." },
  { slug: "genshin-impact", name: "Genshin Impact", image: anime.url, description: "Characters, teams and builds — sample guide series." },
];

type Seed = [slug: string, title: string, category: GuideCategory, image: string, date: string, read: number, views: number, likes: number, game: string, excerpt: string, extra?: Partial<Guide>];
const seeds: Seed[] = [
  ["monster-hunter-wilds-beginners-guide", "Monster Hunter Wilds Beginner's Guide: Tips, Systems, and Early Progression", "Game Guides", hunter.url, "2025-01-24", 15, 12400, 880, "Monster Hunter Wilds", "Everything you need to know to get started in Monster Hunter Wilds, from core mechanics to early game tips and hunting strategies.", { featured: true, series: "monster-hunter-wilds" }],
  ["genshin-best-characters-5-3", "Genshin Impact: Best Characters to Build in Version 5.3", "Builds", anime.url, "2025-01-20", 12, 9800, 760, "Genshin Impact", "Who to invest your resources in this version.", { series: "genshin-impact" }],
  ["valorant-10-tips-rank-up", "Valorant: 10 Essential Tips to Rank Up Faster in 2025", "Tips & Tricks", tactical.url, "2025-01-18", 9, 11200, 690, "Valorant", "Small habits that add up to better ranked results.", { series: "valorant" }],
  ["elden-ring-erdtree-walkthrough", "Elden Ring: Shadow of the Erdtree Walkthrough and Key Locations", "Walkthroughs", ruin.url, "2025-01-16", 20, 8700, 640, "Elden Ring", "A route through the expansion's major areas."],
  ["ultimate-gpu-buying-guide-2025", "The Ultimate GPU Buying Guide (2025): Best Picks for Gamers", "Hardware Guides", gpu.url, "2025-01-14", 11, 10300, 580, "PC Hardware", "How to choose a graphics card for your budget and screen."],
  ["ff7-rebirth-builds-materia", "Final Fantasy VII Rebirth: Best Builds and Materia Setups", "Builds", character.url, "2025-01-12", 14, 15800, 1200, "Final Fantasy VII Rebirth", "Party setups that make the toughest fights easier."],
  ["valorant-agent-guide-beginners", "Valorant: Complete Agent Guide for Beginners", "Game Guides", tactical.url, "2025-01-10", 16, 14900, 1100, "Valorant", "Every role explained, with picks for new players.", { series: "valorant" }],
  ["genshin-best-teams-5-3", "Genshin Impact: Best Teams for Version 5.3", "Builds", anime.url, "2025-01-08", 10, 14100, 1050, "Genshin Impact", "Team compositions for exploration and the Abyss.", { series: "genshin-impact" }],
  ["helldivers-2-tips-new-recruits", "Helldivers 2: Essential Tips for New Recruits", "Tips & Tricks", soldier.url, "2025-01-06", 8, 13600, 980, "Helldivers 2", "Stratagems, teamwork and staying alive on your first drops."],
  ["pc-building-guide-2025", "PC Building Guide (2025): Best Parts for Every Budget", "Hardware Guides", consoleImage.url, "2025-01-04", 18, 13200, 940, "PC Hardware", "Parts lists from entry level to high end."],
  ["mh-wilds-weapon-tier-list", "Monster Hunter Wilds: Weapon Guide for Every Playstyle", "Game Guides", hunter.url, "2025-01-02", 13, 7600, 520, "Monster Hunter Wilds", "Which weapon fits how you like to hunt.", { series: "monster-hunter-wilds" }],
  ["mh-wilds-story-walkthrough", "Monster Hunter Wilds: Story Walkthrough Chapter 1", "Walkthroughs", hunter.url, "2024-12-30", 17, 6400, 430, "Monster Hunter Wilds", "Step-by-step through the opening chapter.", { series: "monster-hunter-wilds" }],
  ["valorant-map-callouts", "Valorant: Map Callouts Every Player Should Know", "Tips & Tricks", tactical.url, "2024-12-27", 7, 6900, 410, "Valorant", "Talk to your team like a pro.", { series: "valorant" }],
  ["genshin-exploration-walkthrough", "Genshin Impact: Natlan Exploration Walkthrough", "Walkthroughs", anime.url, "2024-12-24", 19, 5900, 380, "Genshin Impact", "Chests, puzzles and waypoints region by region.", { series: "genshin-impact" }],
  ["best-gaming-headsets-budget", "Best Budget Gaming Headsets in the Philippines", "Hardware Guides", consoleImage.url, "2024-12-20", 9, 5200, 300, "PC Hardware", "Comfortable, clear headsets that won't break the bank."],
  ["elden-ring-beginner-builds", "Elden Ring: Beginner Builds That Carry You Through", "Builds", ruin.url, "2024-12-18", 12, 7100, 470, "Elden Ring", "Simple, strong builds for your first playthrough."],
];
const body = (t: string) => [`${t} This is a sample guide written to show how SavePHoint guides will look; it is not a verified walkthrough.`, "Real guides published from the content dashboard will replace these samples with tested steps, screenshots and tips.", "Until then, treat the advice on this page as placeholder text."];
export const guides: Guide[] = seeds.map(([slug, title, category, featuredImage, date, readTime, views, likes, game, excerpt, extra], i) => ({
  id: `g-${i + 1}`, slug, title, excerpt, featuredImage, category, game, author: "SavePHoint Guides Team", publishedAt: `${date}T08:00:00Z`,
  readTime, content: body(excerpt), featured: false, status: "published", views, likes, ...extra,
}));

export const findGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const findSeries = (slug: string) => guideSeries.find((s) => s.slug === slug);
export const featuredGuide = () => guides.find((g) => g.featured);
export const popularGuides = () => [...guides].sort((a, b) => b.likes - a.likes).slice(0, 5);
export const guidesInSeries = (slug: string) => guides.filter((g) => g.series === slug);

/** "popular" ranks by likes, "viewed" by views. */
export function discoverGuides(list: Guide[], o: { category?: string; sort?: string; q?: string; page?: number; perPage?: number }) {
  const q = (o.q ?? "").trim().toLowerCase(), per = o.perPage ?? 5;
  const all = list.filter((g) => g.status === "published" && (!o.category || g.category === o.category) && (!q || `${g.title} ${g.excerpt} ${g.game}`.toLowerCase().includes(q)))
    .sort((a, b) => o.sort === "oldest" ? Date.parse(a.publishedAt) - Date.parse(b.publishedAt) : o.sort === "popular" ? b.likes - a.likes : o.sort === "viewed" ? b.views - a.views : Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const pages = Math.max(1, Math.ceil(all.length / per)), page = Math.min(Math.max(1, Math.floor(o.page ?? 1)), pages);
  return { all, total: all.length, pages, page, items: all.slice((page - 1) * per, page * per) };
}
