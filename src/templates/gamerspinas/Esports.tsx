import { RichBody } from "./RichBody";
import { ArticleByline, ArticleLayout, type TrendingStory } from "./ArticleLayout";
import { SampleNote } from "./SampleNote";
import { Link, getRouteApi } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Clock3, Crown, Search, Trophy, Zap, Minus, Triangle } from "lucide-react";
import { articlesForTeam, articlesForTournament, coverageArticles, discoverEsports, esportsArticles, esportsCategories, esportsRegions, findTeam, matchesFor, rankedTeams, tournamentsFor, tournaments, SAMPLE_ESPORTS_NOTE, type EsportsArticle, type Team, type Tournament } from "@/core/esports";
import { paginationItems } from "@/core/news-discovery";
import hero from "@/assets/esports-hero.webp.asset.json";
import "./reviews.css";
import "./features.css";
import "./esports.css";

const route = getRouteApi("/esports/");
const fmt = (iso: string) => new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(Date.parse(iso));
const mon = (iso: string) => new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(Date.parse(iso)).toUpperCase();
const day = (iso: string) => new Date(iso).getUTCDate();

function Meta({ a }: { a: EsportsArticle }) { return <p className="gp-feature-meta"><CalendarDays size={13} />{fmt(a.publishedAt)}<span aria-hidden="true">|</span><Clock3 size={13} />{a.readTime} min read</p>; }
export function TeamLogo({ team }: { team?: Team }) { return <span className="gp-team-logo" aria-hidden="true">{team?.logo.slice(0, 2) ?? "?"}</span>; }

export function EsportsArticleCard({ a, lead = false }: { a: EsportsArticle; lead?: boolean }) {
  return <Link to="/esports/$slug" params={{ slug: a.slug }} className={lead ? "gp-feature-card gp-feature-lead" : "gp-feature-card"}>
    <div className="gp-feature-img"><img src={a.featuredImage} alt="" width={lead ? 1280 : 800} height={lead ? 720 : 450} loading={lead ? undefined : "lazy"} /></div>
    <div className="gp-feature-copy"><span className="gp-badge">{a.badge}</span>{lead ? <h2>{a.title}</h2> : <h3>{a.title}</h3>}{lead && <p>{a.excerpt}</p>}<Meta a={a} /></div>
  </Link>;
}
function Panel({ icon, title, extra, children }: { icon: ReactNode; title: ReactNode; extra?: ReactNode; children: ReactNode }) {
  return <div className="gp-aside-panel gp-es-panel"><h2 className="gp-aside-title">{icon}{title}{extra}</h2>{children}</div>;
}
export function LiveMatches({ region }: { region?: string }) {
  const list = matchesFor(region);
  return <Panel icon={<Zap size={22} />} title="LIVE MATCHES" extra={<span className="gp-live">LIVE</span>}>
    {list.length === 0 ? <p className="gp-es-empty">No sample matches for this region.</p> : <ul className="gp-matches">{list.map((m) => { const a = findTeam(m.teamA), b = findTeam(m.teamB); return <li key={m.id}>
      <small>{m.tournament}{m.status === "final" && " · Final"}</small>
      <div className="gp-match-row"><Link to="/esports/teams/$slug" params={{ slug: m.teamA }}><TeamLogo team={a} />{a?.short}</Link><b className="gp-score">{m.scoreA} – {m.scoreB}</b><Link to="/esports/teams/$slug" params={{ slug: m.teamB }}>{b?.short}<TeamLogo team={b} /></Link></div>
    </li>; })}</ul>}
    <p className="gp-es-note">Demonstration scores — not live data.</p>
  </Panel>;
}
export function TournamentCalendar({ region }: { region?: string }) {
  const list = tournamentsFor(region);
  return <Panel icon={<CalendarDays size={22} />} title="TOURNAMENT CALENDAR">
    {list.length === 0 ? <p className="gp-es-empty">No sample events for this region.</p> : <ul className="gp-calendar">{list.map((t) => <li key={t.id}><Link to="/esports/tournaments/$slug" params={{ slug: t.slug }}>
      <span className="gp-cal-date"><b>{mon(t.startDate)}</b>{day(t.startDate)} – {mon(t.endDate) === mon(t.startDate) ? "" : mon(t.endDate) + " "}{day(t.endDate)}</span>
      <span className="gp-cal-name">{t.name}<small>{t.stage} · {t.region}</small></span><ChevronRight size={18} />
    </Link></li>)}</ul>}
  </Panel>;
}
export function TeamRankings() {
  return <Panel icon={<Trophy size={22} />} title={<span>PH TEAM RANKINGS<small>(Overall · illustrative)</small></span>}>
    <ol className="gp-rankings">{rankedTeams().map((t) => <li key={t.id}><Link to="/esports/teams/$slug" params={{ slug: t.slug }}>
      <span className="gp-rank-num">{t.ranking}</span><TeamLogo team={t} /><span className="gp-rank-name">{t.name}</span>
      <span className={t.rankingMovement > 0 ? "gp-move up" : t.rankingMovement < 0 ? "gp-move down" : "gp-move"} aria-label={t.rankingMovement ? `${t.rankingMovement > 0 ? "Up" : "Down"} ${Math.abs(t.rankingMovement)}` : "No change"}>
        {t.rankingMovement === 0 ? <Minus size={14} /> : <><Triangle size={10} fill="currentColor" />{t.rankingMovement > 0 ? "+" : ""}{t.rankingMovement}</>}</span>
    </Link></li>)}</ol>
  </Panel>;
}
const statusLabel: Record<Tournament["status"], string> = { live: "LIVE NOW", ongoing: "ONGOING", upcoming: "UPCOMING", completed: "COMPLETED" };
export function TournamentCard({ t }: { t: Tournament }) {
  return <Link to="/esports/tournaments/$slug" params={{ slug: t.slug }} className="gp-tourney-card">
    <div className="gp-tourney-art"><img src={t.banner} alt="" width={800} height={450} loading="lazy" /><span className="gp-tourney-logo">{t.logo}</span></div>
    <div className="gp-tourney-foot"><h3>{t.name}</h3><span className={`gp-status gp-status-${t.status}`}>{statusLabel[t.status]}</span><span className="gp-round-arrow"><ArrowRight size={16} /></span></div>
  </Link>;
}
function CoverageCard({ a }: { a: EsportsArticle }) {
  return <Link to="/esports/$slug" params={{ slug: a.slug }} className="gp-coverage-card">
    <div className="gp-tourney-art"><img src={a.featuredImage} alt="" width={800} height={450} loading="lazy" /></div>
    <div className="gp-coverage-copy"><span className="gp-badge">{a.badge}</span><h3>{a.title}</h3><span className="gp-round-arrow"><ArrowRight size={16} /></span></div>
  </Link>;
}
function SectionTitle({ children }: { children: ReactNode }) { return <h2 className="gp-display gp-es-title"><Crown aria-hidden="true" />{children}</h2>; }

export function EsportsPage() {
  const search = route.useSearch(), navigate = route.useNavigate();
  const [q, setQ] = useState(search.q ?? "");
  const category = search.category ?? "", region = search.region ?? "";
  const result = discoverEsports(esportsArticles, { category, region, q: search.q, page: search.page, perPage: 5 });
  const [lead, ...smalls] = result.items;
  const go = (patch: Record<string, unknown>) => navigate({ to: ".", search: (prev) => ({ ...prev, page: undefined, ...patch }), resetScroll: false });
  const goPage = (page: number) => { navigate({ to: ".", search: (prev) => ({ ...prev, page }), resetScroll: false }); document.getElementById("esports-grid")?.scrollIntoView({ behavior: "smooth" }); };

  return <div className="gp-page gp-reviews-page gp-features-page gp-esports-page">
    <section className="gp-features-hero gp-es-hero">
      <img src={hero.url} alt="Esports arena stage with a trophy on giant screens beside a gamer wearing headphones" width={2160} height={720} fetchPriority="high" />
      <div className="gp-checkers gp-features-checkers" aria-hidden="true" />
      <div className="gp-wrap gp-features-hero-copy">
        <h1 className="gp-display"><span className="gp-highlight">ESPORTS</span><Crown className="gp-features-crown" aria-hidden="true" /></h1>
        <p>The home of Philippine esports — news, coverage, match results, team updates, and stories from the local and global competitive scene.</p>
      </div>
    </section>

    <section className="gp-reviews-bar" aria-label="Esports filters"><div className="gp-wrap gp-reviews-bar-inner">
      <nav className="gp-reviews-tabs gp-features-tabs" aria-label="Esports categories">
        {["", ...esportsCategories].map((c) => <button key={c || "all"} className={category === c ? "is-active" : ""} aria-pressed={category === c} onClick={() => go({ category: c || undefined })}>{c || "All Esports"}</button>)}
      </nav>
      <div className="gp-reviews-tools">
        <form role="search" onSubmit={(e) => { e.preventDefault(); go({ q: q.trim() || undefined }); }}>
          <label className="sr-only" htmlFor="gp-es-search">Search esports</label>
          <input id="gp-es-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search esports…" />
          <button aria-label="Search esports"><Search size={15} /></button>
        </form>
        <label>Region<select value={region} onChange={(e) => go({ region: e.target.value || undefined })}><option value="">All regions</option>{esportsRegions.map((r) => <option key={r} value={r}>{r}</option>)}</select></label>
      </div>
    </div></section>

    <section className="gp-reviews-main"><div className="gp-wrap gp-features-layout gp-es-layout">
      <div id="esports-grid">
        <SampleNote note={SAMPLE_ESPORTS_NOTE} className="gp-review-sample" />
        {!lead ? <div className="gp-news-empty"><h2 className="gp-display">NO STORIES FOUND</h2><p>Try another category, region or search.</p><button className="gp-button" onClick={() => { setQ(""); navigate({ to: ".", search: {} }); }}>Clear filters</button></div> : <>
          <EsportsArticleCard a={lead} lead />
          <div className="gp-features-grid">{smalls.map((a) => <EsportsArticleCard key={a.id} a={a} />)}</div>
        </>}
        {result.pages > 1 && <nav className="gp-news-pagination" aria-label="Esports pagination">
          <button aria-label="Previous page" disabled={result.page === 1} onClick={() => goPage(result.page - 1)}><ChevronLeft size={16} /></button>
          {paginationItems(result.page, result.pages).map((it, i) => it === "…" ? <span key={`e${i}`}>…</span> : <button key={it} className={it === result.page ? "is-active" : ""} aria-current={it === result.page ? "page" : undefined} onClick={() => goPage(it)}>{it}</button>)}
          <button aria-label="Next page" disabled={result.page === result.pages} onClick={() => goPage(result.page + 1)}><ChevronRight size={16} /></button>
        </nav>}
      </div>
      <aside className="gp-reviews-aside"><LiveMatches region={region || undefined} /><TournamentCalendar region={region || undefined} /><TeamRankings /></aside>
    </div></section>

    <section className="gp-wrap gp-es-section"><SectionTitle>ONGOING TOURNAMENTS</SectionTitle>
      <div className="gp-es-three">{tournaments.map((t) => <TournamentCard key={t.id} t={t} />)}</div></section>
    <section className="gp-wrap gp-es-section"><SectionTitle>FEATURED ESPORTS COVERAGE</SectionTitle>
      <div className="gp-es-three">{coverageArticles().map((a) => <CoverageCard key={a.id} a={a} />)}</div></section>

  </div>;
}

function DetailShell({ children }: { children: ReactNode }) {
  return <article className="gp-page gp-paper gp-review-article"><div className="gp-wrap gp-article">
    <Link to="/esports" className="gp-text-link"><ArrowLeft size={16} /> Back to esports</Link>{children}
  </div></article>;
}
export function EsportsArticleView({ a }: { a: EsportsArticle }) {
  const [copied, setCopied] = useState(false);
  const related = esportsArticles.filter((x) => x.id !== a.id && (x.game === a.game || x.category === a.category)).slice(0, 4);
  const trending: TrendingStory[] = esportsArticles.filter((x) => x.status === "published" && x.id !== a.id).sort((x, y) => Date.parse(y.publishedAt) - Date.parse(x.publishedAt)).slice(0, 4).map((x) => ({
    id: x.id, title: x.title, meta: `${fmt(x.publishedAt)} · ${x.author}`, link: { to: "/esports/$slug", slug: x.slug },
  }));
  const t = a.tournament ? tournaments.find((x) => x.slug === a.tournament) : undefined;
  return <DetailShell>
    <ArticleLayout section="Esports" trending={trending}>
      <div className="gp-article-meta"><span className="gp-badge">{a.badge}</span></div>
      <h1 className="gp-display">{a.title}</h1><p className="gp-article-deck">{a.excerpt}</p>
      <SampleNote note={SAMPLE_ESPORTS_NOTE} />
      <ArticleByline author={a.author} meta={`${fmt(a.publishedAt)} · ${a.readTime} min read · ${a.game}`} />
      <img className="gp-article-cover" src={a.featuredImage} alt={a.title} width={1280} height={720} fetchPriority="high" />
      <div className="gp-article-body"><RichBody html={a.contentHtml} paragraphs={a.content} />
        {t && <p>Part of <Link to="/esports/tournaments/$slug" params={{ slug: t.slug }}>{t.name}</Link>.</p>}</div>
      <div className="gp-article-sharing"><button className="gp-button" onClick={() => { navigator.clipboard?.writeText(window.location.href); setCopied(true); }}>{copied ? "Link copied" : "Copy article link"}</button></div>
      <h2 className="gp-display gp-related-title">RELATED STORIES</h2>
      <div className="gp-features-grid">{related.map((x) => <EsportsArticleCard key={x.id} a={x} />)}</div>
    </ArticleLayout>
  </DetailShell>;
}
export function TournamentView({ t }: { t: Tournament }) {
  const list = articlesForTournament(t.slug);
  return <DetailShell>
    <div className="gp-article-meta"><span className={`gp-status gp-status-${t.status}`}>{statusLabel[t.status]}</span><span className="gp-meta">{t.game} · {t.region} · {fmt(t.startDate)} – {fmt(t.endDate)}</span></div>
    <h1 className="gp-display">{t.name}</h1><p className="gp-article-deck">{t.stage}</p>
    <SampleNote note={SAMPLE_ESPORTS_NOTE} />
    <img className="gp-article-cover" src={t.banner} alt="" width={1280} height={720} fetchPriority="high" />
    <div className="gp-article-body"><p>{t.description}</p></div>
    {list.length > 0 && <><h2 className="gp-display gp-related-title">TOURNAMENT STORIES</h2><div className="gp-features-grid">{list.map((x) => <EsportsArticleCard key={x.id} a={x} />)}</div></>}
  </DetailShell>;
}
export function TeamView({ team }: { team: Team }) {
  const list = articlesForTeam(team);
  return <DetailShell>
    <div className="gp-team-head"><TeamLogo team={team} /><div><h1 className="gp-display">{team.name}</h1><p className="gp-meta">{team.region} · {team.games.join(", ")}</p></div></div>
    <SampleNote note={SAMPLE_ESPORTS_NOTE} />
    <div className="gp-article-body"><p>Illustrative ranking: #{team.ranking} ({team.rankingMovement === 0 ? "no change" : `${team.rankingMovement > 0 ? "+" : ""}${team.rankingMovement}`}). Verified rosters, results and rankings will appear here once connected to a trusted source.</p></div>
    {list.length > 0 && <><h2 className="gp-display gp-related-title">TEAM STORIES</h2><div className="gp-features-grid">{list.map((x) => <EsportsArticleCard key={x.id} a={x} />)}</div></>}
  </DetailShell>;
}
