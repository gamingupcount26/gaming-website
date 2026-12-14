import league from "@/assets/esports-league.webp.asset.json";
import champs from "@/assets/esports-champs.webp.asset.json";
import tactical from "@/assets/esports-tactical.webp.asset.json";
import moba from "@/assets/esports-moba.webp.asset.json";
import cafe from "@/assets/esports-cafe.webp.asset.json";
import fans from "@/assets/esports-fans.webp.asset.json";
import pro from "@/assets/esports-pro.webp.asset.json";
import team from "@/assets/esports-team.webp.asset.json";

export const esportsCategories = ["News", "Match Results", "Teams", "Tournaments", "Coverage", "Features"] as const;
export type EsportsCategory = (typeof esportsCategories)[number];
export const esportsRegions = ["Philippines", "Southeast Asia", "International"] as const;
export type EsportsRegion = (typeof esportsRegions)[number];
export let SAMPLE_ESPORTS_NOTE = "Sample esports coverage · placeholder stories, scores, schedules and rankings — not verified results";
/** Hide the sample label once real published content replaces the samples. */
export function markLiveESPORTS() { SAMPLE_ESPORTS_NOTE = ""; }

export interface EsportsArticle {
  id: string; slug: string; title: string; excerpt: string; featuredImage: string; category: EsportsCategory; badge: string;
  game: string; region: EsportsRegion; author: string; publishedAt: string; readTime: number; content: string[]; /** Formatted HTML from the admin editor; shown instead of `content` when present. */ contentHtml?: string;
  featured: boolean; coverage: boolean; status: "published" | "draft"; tournament?: string;
}
export interface Team { id: string; name: string; short: string; slug: string; logo: string; region: EsportsRegion; ranking: number; rankingMovement: number; games: string[] }
export interface Match { id: string; tournament: string; game: string; teamA: string; teamB: string; scoreA: number; scoreB: number; status: "live" | "upcoming" | "final"; scheduledAt: string; region: EsportsRegion }
export interface Tournament { id: string; name: string; slug: string; game: string; logo: string; banner: string; startDate: string; endDate: string; region: EsportsRegion; status: "live" | "ongoing" | "upcoming" | "completed"; description: string; stage: string }

type Seed = [slug: string, title: string, category: EsportsCategory, badge: string, image: string, date: string, read: number, game: string, region: EsportsRegion, excerpt: string, extra?: Partial<EsportsArticle>];
const seeds: Seed[] = [
  ["mpl-ph-season-15-kicks-off", "MPL Philippines Season 15 Kicks Off: New Teams, Big Rivalries, and Higher Stakes", "News", "Esports Coverage", league.url, "2025-01-26", 6, "Mobile Legends: Bang Bang", "Philippines", "The country's biggest mobile esports league returns with a stacked lineup, roster shakeups, and championship aspirations on the line.", { featured: true, tournament: "mpl-ph-s15" }],
  ["falcons-ph-crowned-pgl-manila", "Team Falcons PH Crowned Champions at PGL Manila 2025", "Match Results", "Tournament Recap", champs.url, "2025-01-22", 8, "Dota 2", "Philippines", "A sample recap of a hard-fought grand final in front of a home crowd.", { tournament: "pgl-manila-2025" }],
  ["vct-pacific-adds-manila", "VCT Pacific 2025 Adds Manila as Official Regular Season Stop", "News", "News", tactical.url, "2025-01-20", 5, "Valorant", "Southeast Asia", "What a Manila stop could mean for local Valorant fans and teams.", { tournament: "vct-pacific-2025" }],
  ["state-of-dota-2-ph", "The State of Dota 2 in the Philippines: A Resilient and Passionate Scene", "Features", "Analysis", moba.url, "2025-01-18", 10, "Dota 2", "Philippines", "Why one of the country's oldest esports communities refuses to slow down."],
  ["internet-cafes-to-main-stage", "From Internet Cafes to the Main Stage: The Evolution of PH Esports", "Features", "Feature", cafe.url, "2025-01-15", 12, "Multi-game", "Philippines", "Tracing the road from neighbourhood computer shops to sold-out arenas."],
  ["rise-of-filipino-esports-fans", "The Rise of Filipino Esports Fans: A Community Like No Other", "Coverage", "Feature", fans.url, "2025-01-13", 9, "Multi-game", "Philippines", "Flags, chants and watch parties: the fan culture behind PH esports.", { coverage: true }],
  ["inside-the-grind-pro-player", "Inside the Grind: A Day in the Life of a Pro Player in the Philippines", "Coverage", "Interview", pro.url, "2025-01-11", 11, "Mobile Legends: Bang Bang", "Philippines", "Scrims, reviews and very little sleep — a sample look at bootcamp life.", { coverage: true }],
  ["whats-next-ph-esports-2025", "What's Next for Philippine Esports in 2025 and Beyond?", "Coverage", "Opinion", team.url, "2025-01-09", 7, "Multi-game", "International", "Leagues, sponsors and global ambitions: where the scene could head next.", { coverage: true }],
  ["apbren-roster-update", "AP.Bren Confirms Roster Ahead of the New Season", "Teams", "Team News", team.url, "2025-01-08", 4, "Mobile Legends: Bang Bang", "Philippines", "A sample team update on lineup changes before the regular season."],
  ["onic-ph-week-one-results", "ONIC Philippines Opens the Season With a Clean Sweep", "Match Results", "Match Result", champs.url, "2025-01-06", 4, "Mobile Legends: Bang Bang", "Philippines", "Sample week-one result from the regular season opener.", { tournament: "mpl-ph-s15" }],
  ["sea-games-esports-lineup", "Southeast Asian Esports Events to Watch This Year", "Tournaments", "Tournaments", tactical.url, "2025-01-04", 6, "Multi-game", "Southeast Asia", "A regional calendar of competitions with Filipino teams in contention."],
  ["global-qualifiers-ph-teams", "PH Teams Eye International Qualifiers After Strong Regional Run", "Tournaments", "Tournaments", league.url, "2025-01-02", 5, "Valorant", "International", "Which Filipino squads could make the jump to international stages."],
  ["casters-of-ph-esports", "The Voices of PH Esports: Meet the Local Casters", "Features", "Feature", pro.url, "2024-12-28", 8, "Multi-game", "Philippines", "The people behind the mic who make every clutch moment louder."],
  ["echo-new-coach", "Echo Names a New Head Coach for the Upcoming Split", "Teams", "Team News", team.url, "2024-12-22", 3, "Mobile Legends: Bang Bang", "Philippines", "A sample coaching change and what it might mean for the roster."],
];
const body = (t: string) => [`${t} This is sample coverage written to show how SavePHoint esports articles will look; it does not report real events.`, "Once real articles are published from the content dashboard, they will replace these samples with verified reporting, quotes and results.", "Until then, treat every score, schedule and ranking on this page as an illustration of the layout."];
export const esportsArticles: EsportsArticle[] = seeds.map(([slug, title, category, badge, featuredImage, date, readTime, game, region, excerpt, extra], i) => ({
  id: `es-${i + 1}`, slug, title, excerpt, featuredImage, category, badge, game, region, author: "SavePHoint Esports Desk",
  publishedAt: `${date}T08:00:00Z`, readTime, content: body(excerpt), featured: false, coverage: false, status: "published", ...extra,
}));

export const teams: Team[] = [
  ["AP.Bren", "APBR", "apbren", "Philippines", 1, 1], ["ONIC Philippines", "ONIC", "onic-philippines", "Philippines", 2, -1], ["Team Liquid PH", "TLPH", "team-liquid-ph", "Philippines", 3, 0], ["Echo", "ECHO", "echo", "Philippines", 4, 0], ["RSG Philippines", "RSG", "rsg-philippines", "Philippines", 5, 2], ["DRX", "DRX", "drx", "International", 6, 0], ["Paper Rex", "PRX", "paper-rex", "Southeast Asia", 7, 0],
].map(([name, short, slug, region, ranking, rankingMovement]) => ({ id: slug as string, name: name as string, short: short as string, slug: slug as string, logo: short as string, region: region as EsportsRegion, ranking: ranking as number, rankingMovement: rankingMovement as number, games: (slug === "drx" || slug === "paper-rex") ? ["Valorant"] : ["Mobile Legends: Bang Bang"] }));

export const tournaments: Tournament[] = [
  { id: "t1", slug: "mpl-ph-s15", name: "MPL Philippines Season 15", game: "Mobile Legends: Bang Bang", logo: "MPL", banner: league.url, startDate: "2025-01-26", endDate: "2025-03-09", region: "Philippines", status: "live", stage: "Regular Season", description: "The Philippines' premier Mobile Legends league. Sample schedule and status for layout purposes." },
  { id: "t2", slug: "vct-pacific-2025", name: "VCT Pacific 2025", game: "Valorant", logo: "VCT", banner: tactical.url, startDate: "2025-02-14", endDate: "2025-02-23", region: "Southeast Asia", status: "ongoing", stage: "Manila Stop", description: "Pacific's top Valorant league. Sample Manila stop dates for layout purposes." },
  { id: "t3", slug: "pgl-manila-2025", name: "PGL Manila 2025", game: "Dota 2", logo: "PGL", banner: moba.url, startDate: "2025-03-01", endDate: "2025-03-09", region: "International", status: "ongoing", stage: "Dota 2", description: "An international Dota 2 event in Manila. Sample dates and status for layout purposes." },
];
export const matches: Match[] = [
  { id: "m1", tournament: "MPL PH S15 – Regular Season", game: "Mobile Legends: Bang Bang", teamA: "apbren", teamB: "rsg-philippines", scoreA: 1, scoreB: 0, status: "live", scheduledAt: "2025-01-26T10:00:00Z", region: "Philippines" },
  { id: "m2", tournament: "VCT Pacific – Group Stage", game: "Valorant", teamA: "drx", teamB: "paper-rex", scoreA: 0, scoreB: 1, status: "live", scheduledAt: "2025-02-14T10:00:00Z", region: "Southeast Asia" },
  { id: "m3", tournament: "MPL PH S15 – Regular Season", game: "Mobile Legends: Bang Bang", teamA: "onic-philippines", teamB: "echo", scoreA: 2, scoreB: 1, status: "final", scheduledAt: "2025-01-25T10:00:00Z", region: "Philippines" },
];

export const findTeam = (slug: string) => teams.find((t) => t.slug === slug);
export const findTournament = (slug: string) => tournaments.find((t) => t.slug === slug);
export const findEsportsArticle = (slug: string) => esportsArticles.find((a) => a.slug === slug);
export const rankedTeams = () => teams.filter((t) => t.region === "Philippines").sort((a, b) => a.ranking - b.ranking).slice(0, 5);
export const coverageArticles = () => esportsArticles.filter((a) => a.coverage).slice(0, 3);
export const matchesFor = (region?: string) => matches.filter((m) => !region || m.region === region);
export const tournamentsFor = (region?: string) => tournaments.filter((t) => !region || t.region === region);
export const articlesForTournament = (slug: string) => esportsArticles.filter((a) => a.tournament === slug);
export const articlesForTeam = (t: Team) => esportsArticles.filter((a) => a.title.includes(t.name) || a.title.includes(t.short));

/** Region filter: "Philippines" is the default view and shows everything; other regions narrow to that region. */
export function discoverEsports(list: EsportsArticle[], o: { category?: string; region?: string; q?: string; page?: number; perPage?: number }) {
  const q = (o.q ?? "").trim().toLowerCase(), per = o.perPage ?? 5;
  const all = list.filter((a) => a.status === "published"
    && (!o.category || a.category === o.category)
    && (!o.region || a.region === o.region)
    && (!q || `${a.title} ${a.excerpt} ${a.game}`.toLowerCase().includes(q)))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const pages = Math.max(1, Math.ceil(all.length / per)), page = Math.min(Math.max(1, Math.floor(o.page ?? 1)), pages);
  return { all, total: all.length, pages, page, items: all.slice((page - 1) * per, page * per) };
}
